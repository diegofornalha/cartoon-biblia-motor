// 044 · Pedro, pastor das ovelhas (João 21:15-19) — estilo Cartoon 3D. Sem texto, letras ou números. Sem clarão.
// Linha do tempo = narração (041_pedro-pastor-das-ovelhas.mp3, 66,40 s); cada evento cai no segundo da palavra dele.
// Lugares (longe um do outro): a praia ao amanhecer (x = 0: fogueira com peixe e pão, barco na areia, a rede cheia),
// a lembrança do pátio à noite (x = -200), o pasto à beira do lago (x = 200) e a estrada do futuro ao entardecer (x = 400).
// Referências copiadas para esta pasta: 038 (Jesus, câmera, ik, glow), 023 (água e barco), 035 (fogo, pátio, criada, guarda), 029 (ovelha).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 66.5;   // o áudio tem 66,40 s (última palavra termina em 66,48)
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
// o sol baixo (amanhecer / entardecer): disco liso, sem raios, já aceso no início de cada plano; posto pela posição na tela
const SOL = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: '#ffe9a8', fog: false })); scene.add(SOL);
const SOL_HALO = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 150), 0)); scene.add(SOL_HALO);
function sol(x, y, z, s = 1, cor = '#ffe9a8') {   // posição fixa no mundo (longe, acima do horizonte)
  SOL.visible = true; SOL.position.set(x, y, z); SOL.quaternion.copy(cam.quaternion); SOL.scale.setScalar(9 * s); SOL.material.color.set(cor);
  const d = SOL.position.clone().sub(cam.position).normalize();
  SOL_HALO.visible = true; SOL_HALO.position.copy(SOL.position).addScaledVector(d, 2); SOL_HALO.quaternion.copy(cam.quaternion); SOL_HALO.scale.setScalar(38 * s); SOL_HALO.material.opacity = 0.35;
}
const ESTRELAS = [];
for (let i = 0; i < 90; i++) ESTRELAS.push(add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.35 + rnd(i * 9) * 0.45, 8), new THREE.MeshBasicMaterial({ color: '#f4f0ff', fog: false })), -200 - 160 + rnd(i * 3) * 320, 30 + rnd(i * 5) * 160, -260, 0));

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const gramaTx = (cor, rep) => textura(cor, g => { for (let i = 0; i < 1400; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '200,230,140' : '60,100,40'},${.18 + rnd(i * 3) * .2})`; g.lineWidth = 3; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i) - .5) * 8, y - 10 - rnd(i * 2) * 10); g.stroke(); } }, rep);
const lajeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(40,40,60,.45)'; g.lineWidth = 5; for (let y = 0; y <= 512; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 128 % 2) * 64; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 128); g.stroke(); } } }, rep);
const paredeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(40,40,60,.35)'; g.lineWidth = 4; for (let y = 0; y <= 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 64 % 2) * 64; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } } }, rep);
const pedraMat = [toon('#b8a488'), toon('#a8947a'), toon('#c4b096'), toon('#9c8a72')];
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
function cipreste(x, z, h = 4) { add(scene, new THREE.Mesh(cil(0.08, 0.1, 0.6, 6), toon('#6a4a2a')), x, 0.3, z, 0.02); add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.55, h, 10), toon('#3f6a3a')), x, 0.5 + h / 2, z, 0.03).scale.set(1, 1, 1); }

// ——— brilhos aditivos (fogo, sol) ———
const GLOWS = Array.from({ length: 24 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 180, 100))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
// chamas (cones de cor fixa; só a forma balança devagar — nada pisca)
const CHAMAS = [];
function chama(x, y, z, s = 1) {
  const a = new THREE.Mesh(new THREE.ConeGeometry(0.2 * s, 0.6 * s, 10), new THREE.MeshBasicMaterial({ color: '#ff8a2a', fog: false })); a.position.set(x, y + 0.3 * s, z); scene.add(a);
  const b = new THREE.Mesh(new THREE.ConeGeometry(0.13 * s, 0.42 * s, 10), new THREE.MeshBasicMaterial({ color: '#ffc040', fog: false })); b.position.set(x, y + 0.21 * s, z + 0.03); scene.add(b);
  const c = new THREE.Mesh(new THREE.ConeGeometry(0.07 * s, 0.24 * s, 8), new THREE.MeshBasicMaterial({ color: '#fff0a0', fog: false })); c.position.set(x, y + 0.12 * s, z + 0.06); scene.add(c);
  const o = { a, b, c, x, y, z, s, k: 1 }; CHAMAS.push(o); return o;
}
function chamasVivas(t) { for (const f of CHAMAS) { const w = 1 + Math.sin(t * 6.5 + f.x * 3 + f.z) * 0.08, k = f.k; for (const [m, ph] of [[f.a, 0], [f.b, 1.3], [f.c, 2.1]]) { const ww = 1 + Math.sin(t * 7 + ph + f.x) * 0.07; m.scale.set(k * (2 - ww), Math.max(0.001, k * w * ww), k * (2 - ww)); } f.a.position.y = f.y + 0.3 * f.s * k; f.b.position.y = f.y + 0.21 * f.s * k; f.c.position.y = f.y + 0.12 * f.s * k; } }
function peixe(cor, cauda) { const g = new THREE.Group(); const c = toon(cor);
  add(g, new THREE.Mesh(esfera(.22, 12, 8), c), 0, 0, 0, .015).scale.set(1.5, .8, .5);
  const r = new THREE.Mesh(new THREE.ConeGeometry(.16, .25, 4), toon(cauda || cor)); r.rotation.z = Math.PI / 2; add(g, r, -.38, 0, 0, .012);
  add(g, new THREE.Mesh(esfera(.035, 8, 6), new THREE.MeshBasicMaterial({ color: '#241726' })), .2, .05, .1, 0);
  return g; }

// ——— ÁGUA (segue a câmera, só nos lugares à beira do lago); a areia/grama cobre a parte de terra ———
const AG = new THREE.PlaneGeometry(220, 220, 110, 110); AG.rotateX(-Math.PI / 2);
const agBase = Float32Array.from(AG.attributes.position.array);
const aguaMat = toon('#4a7ab0', { emissive: new THREE.Color('#1a3a60'), emissiveIntensity: 0.35 });
const AGUA = new THREE.Mesh(AG, aguaMat); scene.add(AGUA);
let AMP = 0.035, TT = 0;
const onda = (x, z) => -0.075 + AMP * (Math.sin(x * 0.42 + TT * 1.2) * 0.6 + Math.sin(z * 0.5 - TT * 0.9) * 0.5 + Math.sin((x + z) * 1.0 + TT * 1.6) * 0.18);
function agua(t, cor, em) {
  AGUA.visible = true; TT = t; aguaMat.color.set(cor); aguaMat.emissive.set(em);
  const ox = Math.round(cam.position.x), oz = Math.round(cam.position.z) - 90; AGUA.position.set(ox, 0, oz);
  const p = AG.attributes.position.array; for (let i = 0; i < p.length; i += 3) p[i + 1] = onda(agBase[i] + ox, agBase[i + 2] + oz);
  AG.attributes.position.needsUpdate = true; AG.computeVertexNormals();
}
// o brilho do sol na água (riscos claros deitados, sem piscar)
const BRILHOS = Array.from({ length: 50 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.07), new THREE.MeshBasicMaterial({ color: '#fff0d0', transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
function brilhos(t, o, cx = 0, z0 = -8) { BRILHOS.forEach((m, i) => { m.visible = o > 0.01; if (!m.visible) return; const x = cam.position.x + cx + (rnd(i) - .5) * 16 * (0.4 + rnd(i * 3)), z = z0 - 2 - rnd(i * 3) * 70; m.position.set(x, onda(x, z) + 0.03, z); m.material.opacity = o * (0.3 + 0.12 * Math.sin(t * 1.2 + i)); }); }
// a outra margem, longe (montes azulados de manhã)
const MONTES = [];
for (const base of [0, 200, 400]) for (const [x, z, r, c] of [[-120, -230, 40, '#8a98b0'], [-40, -260, 55, '#97a4ba'], [60, -240, 45, '#8a98b0'], [150, -250, 50, '#97a4ba']]) MONTES.push(add(scene, new THREE.Mesh(esfera(r, 20, 10), toon(c)), base + x, -r * 0.72, z, 0.0).scale.set(1.8, 1, 1));

// ——— A PRAIA (x = 0) ———
const BX = 0, SHORE = -6;
const FOGO = { x: 0, z: 0 };
let FOGO_L;
const ESPUMA = [];
{
  add(scene, new THREE.Mesh(box(90, 0.2, 70), toon('#ffffff', { map: chaoTx('#e6d2a2', 30) })), BX, -0.1, SHORE + 35, 0);
  const molhada = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(90, 1.5), toon('#cdb68a')), BX, 0.004, SHORE + 0.75, 0); molhada.rotation.x = -Math.PI / 2;
  for (let i = 0; i < 3; i++) { const m = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(90, 0.07 + i * 0.02), new THREE.MeshBasicMaterial({ color: '#f4f8fc', transparent: true, opacity: 0.8, depthWrite: false })), BX, 0.006 + i * 0.001, SHORE + 0.08 - i * 0.5, 0); m.rotation.x = -Math.PI / 2; ESPUMA.push(m); }
  // pedras e capim espalhados pela areia; palmeiras atrás, longe do grupo
  for (const [x, z, r] of [[-6.5, -2.5, 0.45], [5.5, -1.8, 0.35], [7.5, 1.5, 0.5], [-8, 2.5, 0.6], [11, -3.5, 0.4], [17, -2.0, 0.5], [9.5, -4.6, 0.3]]) rocha(BX + x, z, r, Math.round(x * 7), 0.55);
  for (const [x, z] of [[-7.5, 4], [8.5, 3.5], [-10, -1], [13, 0.5]]) palmeira(BX + x, z, 4.2);
  for (const [x, z] of [[-5.2, 1.5], [4.6, 2.8], [6.5, -0.5], [-9, 0.5]]) arbusto(BX + x, z, 0.9);
  // a fogueira de brasas: roda de pedras, brasas, chamas baixas, três peixes assando em dois espetos
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 0), toon('#8a8072')), FOGO.x + Math.cos(a) * 0.4, 0.07, FOGO.z + Math.sin(a) * 0.4, 0.015); }
  for (let i = 0; i < 14; i++) { const a = rnd(i * 3.1) * 6.28, r = Math.sqrt(rnd(i * 5.7)) * 0.27; add(scene, new THREE.Mesh(esfera(0.05 + rnd(i) * 0.04, 8, 6), new THREE.MeshBasicMaterial({ color: ['#e0501a', '#ff9a3a', '#8a2a1a'][i % 3] })), FOGO.x + Math.cos(a) * r, 0.04, FOGO.z + Math.sin(a) * r, 0.01); }
  chama(FOGO.x - 0.05, 0.03, FOGO.z - 0.06, 0.48); chama(FOGO.x + 0.14, 0.03, FOGO.z - 0.02, 0.34); chama(FOGO.x - 0.16, 0.03, FOGO.z + 0.04, 0.3);
  for (const dx of [-0.2, 0.2]) add(scene, new THREE.Mesh(cil(0.022, 0.022, 0.95, 6), toon('#7a5a3a')), FOGO.x + dx, 0.2, FOGO.z, 0.01).rotation.x = Math.PI / 2;
  for (const [dz, i] of [[-0.24, 0], [0.02, 1], [0.27, 2]]) { const f = peixe('#c89a5a', '#8a5a2a'); f.scale.setScalar(0.42); f.position.set(FOGO.x + (i - 1) * 0.03, 0.31, FOGO.z + dz); f.rotation.set(0, 0, (i - 1) * 0.08); scene.add(f); }
  // o pão numa pedra chata, do lado da fogueira
  add(scene, new THREE.Mesh(cil(0.3, 0.33, 0.08, 14), toon('#a89a86')), FOGO.x + 0.72, 0.04, FOGO.z + 0.42, 0.015);
  for (const [dx, dz] of [[-0.12, -0.08], [0.12, -0.06], [0.0, 0.12]]) { add(scene, new THREE.Mesh(esfera(0.12, 16, 10), toon('#e0b070')), FOGO.x + 0.72 + dx, 0.11, FOGO.z + 0.42 + dz, 0.012).scale.set(1.25, 0.45, 1); add(scene, new THREE.Mesh(box(0.16, 0.012, 0.03), toon('#f2d8a0')), FOGO.x + 0.72 + dx, 0.165, FOGO.z + 0.42 + dz, 0); }
  FOGO_L = new THREE.PointLight('#ff9a40', 0, 5, 1.4); FOGO_L.position.set(FOGO.x, 0.7, FOGO.z + 0.3); scene.add(FOGO_L);
}
// o barco puxado para a areia (o mesmo casco da 023, menor e inclinado), com a vela enrolada
const BARCO = new THREE.Group(); BARCO.position.set(BX - 5.2, -0.12, SHORE - 0.2); BARCO.rotation.set(0, 0.55, 0.05); BARCO.scale.setScalar(0.62); scene.add(BARCO);
{
  const DECK = 0.5;
  const sh = new THREE.Shape(); sh.moveTo(-3.5, DECK); sh.lineTo(-4.3, 1.45); sh.quadraticCurveTo(-3.9, -0.4, -2.5, -0.5); sh.lineTo(2.3, -0.5); sh.quadraticCurveTo(3.9, -0.4, 4.5, 1.55); sh.lineTo(3.6, DECK); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 2.1, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2, curveSegments: 16 }); geo.translate(0, 0, -1.05);
  const tabua = textura('#8a5a32', g => { g.strokeStyle = 'rgba(50,25,10,.5)'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, i * 128 + 5); g.lineTo(512, i * 128 + 5); g.stroke(); } }, 1);
  add(BARCO, new THREE.Mesh(geo, [toon('#ffffff', { map: tabua }), toon('#6a4022')]), 0, 0, 0, 0.05);
  add(BARCO, new THREE.Mesh(box(7.6, 0.1, 0.06), toon('#2f6a8a')), 0, 0.15, 1.1, 0.02);
  add(BARCO, new THREE.Mesh(box(7.0, 0.06, 2.0), toon('#b8844e')), 0.05, DECK, 0, 0.02);
  for (const s of [-1, 1]) add(BARCO, new THREE.Mesh(box(7.2, 0.5, 0.1), toon('#7a4a28')), 0.05, DECK + 0.25, s * 1.05, 0.025);
  add(BARCO, new THREE.Mesh(cil(0.08, 0.11, 4.6, 10), toon('#6a4428')), 0.45, DECK + 2.3, -0.6, 0.025);
  const verga = add(BARCO, new THREE.Mesh(cil(0.06, 0.06, 3.4, 8), toon('#6a4428')), 0.45, DECK + 4.1, -0.5, 0.02); verga.rotation.z = Math.PI / 2;
  add(BARCO, new THREE.Mesh(cil(0.17, 0.17, 3.1, 10), toon('#efe4c8')), 0.45, DECK + 3.9, -0.5, 0.03).rotation.z = Math.PI / 2;
}
// a rede cheia de peixes, puxada para a areia (à direita do grupo, perto da água)
const REDE = new THREE.Group(); REDE.position.set(BX + 2.9, 0, SHORE + 1.6); REDE.rotation.y = -0.35; scene.add(REDE);
{
  const cores = [['#a8bccc', '#7a90a4'], ['#8aa4b8', '#5a7488'], ['#c8c0a0', '#9a8a6a'], ['#b8c8d4', '#8aa0b4']];
  for (let i = 0; i < 40; i++) { const [c, k] = cores[i % 4], f = peixe(c, k); f.scale.setScalar(0.4); const r = Math.sqrt(rnd(i * 1.3)), a = rnd(i * 7.7) * 6.28;
    f.position.set(Math.cos(a) * r * 1.1, 0.06 + (1 - r * r) * 0.32 + rnd(i * 2) * 0.04, Math.sin(a) * r * 0.62); f.rotation.set((rnd(i) - .5) * 0.8, rnd(i * 9) * 6.28, (rnd(i * 4) - .5) * 0.6); REDE.add(f); }
  const nc = canvas(256, 256), g = nc.getContext('2d'); g.strokeStyle = '#6a4a2a'; g.lineWidth = 5; for (let i = 0; i <= 256; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); }
  const nt = tex(nc); nt.wrapS = nt.wrapT = THREE.RepeatWrapping; nt.repeat.set(5, 3);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ map: nt, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }));
  dome.scale.set(1.28, 0.46, 0.78); REDE.add(dome);
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; add(REDE, new THREE.Mesh(esfera(0.07, 8, 6), toon('#d8a060')), Math.cos(a) * 1.28, 0.05, Math.sin(a) * 0.78, 0.012); }
  for (let i = 0; i < 3; i++) { const f = peixe(cores[i][0], cores[i][1]); f.scale.setScalar(0.4); f.position.set(1.45 + i * 0.25, 0.05, 0.3 - i * 0.2); f.rotation.set(Math.PI / 2, 0, rnd(i) * 3); REDE.add(f); }
}

// ——— O PASTO À BEIRA DO LAGO (x = 200) ———
const PX = 200, PSHORE = -9;
const OVELHAS = [];
function ovelha(x, z, ry = 0, s = 1) {
  const o = new THREE.Group(); o.position.set(x, 0, z); o.rotation.y = ry; o.scale.setScalar(s); scene.add(o);
  const la = toon('#f8f4ea'), esc = toon('#3a3036');
  for (const [dx, dy, dz, r] of [[0, .5, 0, .26], [-.2, .52, .08, .2], [.18, .54, -.06, .2], [-.08, .66, 0, .2], [.12, .64, .08, .18], [-.26, .48, -.08, .18]]) add(o, new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), la), dx, dy, dz, 0.015);
  const cab = new THREE.Group(); cab.position.set(.36, .62, 0); o.add(cab);
  add(cab, new THREE.Mesh(esfera(.13, 12, 8), esc), .06, 0, 0, 0.012).scale.set(1.3, 1, .9);
  for (const s2 of [-1, 1]) add(cab, new THREE.Mesh(esfera(.05, 8, 6), esc), -.02, .1, s2 * .12, 0.008).scale.set(.6, 1, 1.8);
  add(cab, new THREE.Mesh(esfera(.08, 10, 8), la), -.04, .12, 0, 0.01);
  for (const s2 of [-1, 1]) add(cab, new THREE.Mesh(esfera(.026, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' })), .14, .04, s2 * .085, 0);
  for (const [dx, dz] of [[-.2, .1], [-.2, -.1], [.2, .1], [.2, -.1]]) add(o, new THREE.Mesh(cil(.035, .035, .36, 6), esc), dx, .18, dz, 0.01);
  const ov = { o, cab, x, z, ry, s }; OVELHAS.push(ov); return ov;
}
const PASTA = (ov, t, k = 1, ph = 0) => { const g = k * (0.5 + 0.5 * Math.sin(t * 1.3 + ph)); ov.cab.rotation.z = -0.9 * g; ov.cab.position.y = 0.62 - 0.22 * g; };
const OV = {};
let CAPIM;
{
  add(scene, new THREE.Mesh(box(90, 0.2, 70), toon('#ffffff', { map: gramaTx('#8ab45a', 26) })), PX, -0.1, PSHORE + 35, 0);
  const borda = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(90, 0.9), toon('#c8b48a')), PX, 0.004, PSHORE + 0.45, 0); borda.rotation.x = -Math.PI / 2;
  for (const [x, z, r] of [[-4.5, -3.5, 0.5], [3.8, -4.5, 0.4], [6, 1, 0.6], [-6, 2, 0.5], [-2.6, -6.5, 0.35]]) rocha(PX + x, z, r, Math.round(x * 5), 0.6);
  for (const [x, z] of [[-5.5, -1.5], [5.2, -2.5], [-3.5, 3.5], [7, 3]]) arbusto(PX + x, z, 1.1);
  for (const [x, z] of [[-8, -4], [9, -5]]) oliveira(PX + x, z, 1.1);
  // o rebanho em volta de Pedro (PX, -1): ovelhas e dois cordeirinhos
  OV.a = ovelha(PX + 0.95, -1.12, Math.PI, 1);          // a que come da mão de Pedro (cabeça virada para ele)
  OV.b = ovelha(PX - 1.05, -1.6, 0.4, 1); OV.c = ovelha(PX + 2.3, -2.4, 2.6, 1); OV.d = ovelha(PX - 1.9, -0.4, -0.3, 1);
  OV.e = ovelha(PX + 0.2, -3.0, 1.2, 1); OV.f = ovelha(PX - 0.6, -3.6, -2.0, 0.95); OV.g = ovelha(PX + 2.4, -0.2, 3.4, 0.95);
  OV.l1 = ovelha(PX - 1.15, -0.4, 0.2, 0.55); OV.l2 = ovelha(PX + 2.4, -1.6, 2.9, 0.55);   // cordeiros
  CAPIM = new THREE.Group(); scene.add(CAPIM);
  for (let i = 0; i < 6; i++) { const c = add(CAPIM, new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.22, 5), toon(i % 2 ? '#6aa03a' : '#8ac04a')), (rnd(i) - .5) * 0.06, 0.08, (rnd(i * 2) - .5) * 0.04, 0.006); c.rotation.z = (i - 2.5) * 0.18 + Math.PI * 0.5; }
}

// ——— A LEMBRANÇA: O PÁTIO À NOITE (x = -200) ———
const FX = -200;
let FOGO2_L;
{
  const noite = m => { m.userData.noite = true; return m; };
  noite(add(scene, new THREE.Mesh(box(40, 0.06, 30), toon('#ffffff', { map: lajeTx('#7a7a8e', 10) })), FX, 0.0, -2, 0));
  noite(add(scene, new THREE.Mesh(box(16, 3.6, 0.6), toon('#ffffff', { map: paredeTx('#8e8aa0', 4) })), FX, 1.8, -4.2, 0.05));
  noite(add(scene, new THREE.Mesh(box(20, 6, 4), toon('#ffffff', { map: paredeTx('#7e7a92', 5) })), FX, 3.0, -7.0, 0.06));
  for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.9), new THREE.MeshBasicMaterial({ color: '#ffc870', fog: false })), FX - 6 + i * 3, 4.6, -4.98, 0);
  // a fogueira do pátio (atrás, entre Pedro e o homem da direita)
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.13, 0), toon('#5a5650')), FX + 0.55 + Math.cos(a) * 0.42, 0.08, -1.6 + Math.sin(a) * 0.42, 0.015); }
  chama(FX + 0.55, 0.1, -1.6, 1.0);
  FOGO2_L = new THREE.PointLight('#ff9a40', 0, 7, 1.4); FOGO2_L.position.set(FX + 0.55, 0.9, -1.0); scene.add(FOGO2_L);
}

// ——— O FUTURO: A ESTRADA AO ENTARDECER (x = 400) ———
const VX = 400, RAMPA_A = 0.1, RAMPA_Y0 = 0.05;
const naRampa = x => RAMPA_Y0 + (x - (VX + 20)) * Math.tan(RAMPA_A);
{
  add(scene, new THREE.Mesh(box(90, 0.2, 90), toon('#ffffff', { map: chaoTx('#c8a878', 30) })), VX, -0.1, -10, 0);
  // a estrada: sai da frente e sobe em curva até o alto do morro ao fundo
  const est = new THREE.Shape(); est.moveTo(-1.2, -6); est.quadraticCurveTo(-1.4, 4, 2.5, 10); est.quadraticCurveTo(6, 16, 8, 30); est.lineTo(9.2, 30); est.quadraticCurveTo(7.5, 15, 3.6, 9); est.quadraticCurveTo(0.3, 4, 0.9, -6); est.closePath();
  const eg = new THREE.ShapeGeometry(est, 24); eg.rotateX(-Math.PI / 2);
  add(scene, new THREE.Mesh(eg, toon('#e8d4a8')), VX, 0.006, 0, 0);
  add(scene, new THREE.Mesh(esfera(14, 24, 12), toon('#b89a72')), VX + 12, -9, -40, 0.0).scale.set(1.6, 1, 1);
  add(scene, new THREE.Mesh(esfera(18, 24, 12), toon('#a88a66')), VX - 20, -12, -55, 0.0).scale.set(1.8, 1, 1);
  for (const [x, z, h] of [[-3.5, -5, 4], [-4.6, -7.5, 4.6], [4.8, -4, 3.6], [6.5, -12, 4.2], [-2.5, -14, 4.0], [10, -20, 4.2]]) cipreste(VX + x, z, h);
  for (const [x, z, r] of [[-2.4, 0.5, 0.4], [2.8, -1.5, 0.35], [-5, -2, 0.5], [3.5, 2, 0.45]]) rocha(VX + x, z, r, Math.round(x * 9), 0.6);
  oliveira(VX + 6, -6, 1.0);
  // [19] a subida: uma encosta comprida (rampa) com a trilha clara por cima, que sobe para a direita até o sol
  const rampa = new THREE.Group(); rampa.position.set(VX + 20, RAMPA_Y0, -2); rampa.rotation.z = RAMPA_A; scene.add(rampa);
  add(rampa, new THREE.Mesh(box(18, 0.6, 8), toon('#ffffff', { map: chaoTx('#c8a878', 8) })), 0, -0.3, -2.6, 0);   // [revisão] sem contorno (a linha preta cortava o quadro)
  add(rampa, new THREE.Mesh(box(18, 0.02, 1.0), toon('#e8d4a8')), 0, 0.005, 0.2, 0);
  for (const [x, z] of [[5.5, -3.5], [7.5, -4.5]]) add(rampa, new THREE.Mesh(new THREE.ConeGeometry(0.55, 4, 10), toon('#3f6a3a')), x, 2.0, z, 0.03);
}
// a corda (3D, em curva) que vai da mão do soldado até os pulsos de Pedro
const _up = V3(0, 1, 0);
const CAJADO = (() => { const g = new THREE.Group(); scene.add(g); add(g, new THREE.Mesh(cil(0.025, 0.025, 1.55, 6), toon('#8a6a44')), 0, 0.775, 0, 0.012);
  const gancho = add(g, new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.022, 6, 12, Math.PI), toon('#8a6a44')), -0.09, 1.55, 0, 0.012); return g; })();
const CORDA = (() => { const g = new THREE.Group(); scene.add(g); const segs = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(cil(0.016, 0.016, 1, 6), toon('#8a6a3a')); g.add(m); segs.push(m); } return { g, segs }; })();
function corda(a, b) {
  CORDA.g.visible = true; const n = CORDA.segs.length, P = [];
  for (let i = 0; i <= n; i++) { const k = i / n, p = a.clone().lerp(b, k); p.y -= 0.35 * k * (1 - k); P.push(p); }
  for (let i = 0; i < n; i++) { const s = CORDA.segs[i], d = P[i + 1].clone().sub(P[i]); s.position.copy(P[i]).addScaledVector(d, 0.5); s.scale.set(1, d.length() + 0.01, 1); s.quaternion.setFromUnitVectors(_up, d.normalize()); }
}

// ——— vinhetas presas à câmera: fria na lembrança, quente (sépia) no futuro ———
function vinheta(c0, c1) {
  const c = canvas(256, 456), g = c.getContext('2d'), gr = g.createRadialGradient(128, 228, 60, 128, 228, 260);
  gr.addColorStop(0, `rgba(${c0},0)`); gr.addColorStop(0.55, `rgba(${c0},.22)`); gr.addColorStop(1, `rgba(${c1},.85)`); g.fillStyle = gr; g.fillRect(0, 0, 256, 456);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.44), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthTest: false, depthWrite: false, fog: false }));
  m.position.set(0, 0, -0.5); m.renderOrder = 999; cam.add(m); return m;
}
const VIN_FRIA = vinheta('30,40,90', '14,18,50'), VIN_QUENTE = vinheta('120,70,20', '70,35,10');

// ——— personagens ———
const GUARDA = { armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' };
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  pedroV: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#f2f0ec', estilo: 'curto', barba: '#f6f4f0', rugas: true },   // Pedro já velho: cabelo e barba brancos
  joao: { pele: '#e2b98f', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  tome: { pele: '#c99a72', manto: '#d08a2a', faixa: '#5a3a1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  nat: { pele: '#e2b48c', manto: '#6a8a4a', faixa: '#3a4a2a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  tiago: { pele: '#d0a07a', manto: '#6a4a7a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  criada: { pele: '#e2b48c', manto: '#c0603a', barra: '#f2e6c8', faixa: '#6a3a4a', capuz: '#efe0bc', cilios: true },
  homem: { pele: '#c99a72', manto: '#3f7a6a', faixa: '#e6d3b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  guarda: { pele: '#d9a87e', manto: '#a83a2a', ...GUARDA },
};
const HD = { jesus: 2.2, pedro: 2.2, pedroV: 2.0, criada: 1.6, homem: 1.6, guarda: 1.6 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.4, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
function pessoa(k, x, z, p, luzc, y = 0) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / 0.002, 1000 - (Wp.y - m.position.y) / 0.002]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), r = (u - 300) * 0.002; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 7, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const respira = (t, s) => ({ bob: Math.sin(t * 1.6 + s) * 0.004 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// IK com o cotovelo para BAIXO (mãos perto do rosto ou do peito: lição 029/037)
function ikBaixo(side, u, v) {
  const sx = OMBRO[side], sy = 455, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, ey = Math.cos(a1); if (!best || ey > best.ey) best = { ey, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// mistura de poses (só os números: braços, inclinação, olhar…) com ease — nada de troca por limiar
function mixP(A, B, k) {
  const base = { armL: 0.2, bendL: 0.12, armR: 0.2, bendR: 0.12 }, o = { ...A };
  for (const key of Object.keys(B)) { const b = B[key]; if (typeof b === 'number') o[key] = lerp(A[key] ?? base[key] ?? 0, b, k); else if (k >= 1) o[key] = b; }
  return o;
}
const PEITO = { ...ikBaixo(1, 318, 560) };
const PEITO2 = { ...ikBaixo(-1, 286, 566), ...ikBaixo(1, 322, 552) };   // as duas mãos no peito
const COLO = { ...ik(-1, 250, 650), ...ik(1, 350, 650) };               // mãos no colo (sentado)
const CHORO = { ...ikBaixo(-1, 262, 470), ...ikBaixo(1, 338, 470) };    // mãos juntas sob o queixo (choro), cotovelos baixos
const PALMA_D = { armR: 1.15, bendR: -0.9 }, PALMA_E = { armL: 1.15, bendL: -0.9 };
const ABRE = { armL: 1.4, bendL: -0.55, armR: 1.4, bendR: -0.55 };    // braços abertos, palmas para cima ("todo mundo")
const AFASTA = { ...ikBaixo(-1, 232, 525), ...ikBaixo(1, 368, 525) };   // palmas à frente do peito ("não!")
const APONTA_D = { armR: 1.45, bendR: -0.08 }, APONTA_E = { armL: 1.45, bendL: -0.08 };
const ESTENDE = { ...ik(-1, 380, 600), ...ik(1, 470, 610) };            // as duas mãos estendidas para a direita (para o soldado)
const CORDEIRO = { armL: 0.6, bendL: -1.9, armR: 0.6, bendR: -1.9 };
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const nega = (t, a, b, amp = 14) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
const assente = (t, a, d = 0.5, amp = 9) => t >= a && t < a + d ? amp * Math.sin((t - a) / d * Math.PI) : 0;
const quente = (L, k) => mixc(L, '#ffc488', k);

// ——— câmera ———
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
const AMB = {
  manha: { top: '#5a92d8', hor: '#ffd8a8', hs: '#fff0dc', hg: '#9a8060', hi: 2.2, kc: '#ffe2bc', ki: 1.8, luz: '#fff6ea', fog: '#f6dcbc', nuv: '#fff0e2' },
  pasto: { top: '#3a86e0', hor: '#d8eaf4', hs: '#fff4e6', hg: '#7a8a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#e8e4d0', nuv: '#ffffff' },
  noite: { top: '#0b1640', hor: '#2e4278', hs: '#b4c4f4', hg: '#2c3450', hi: 1.9, kc: '#c8d6ff', ki: 1.2, luz: '#e2e6f6', fog: '#1c2a5a', nuv: '#45588c' },
  tarde: { top: '#40387a', hor: '#f2a070', hs: '#f6d8c4', hg: '#6a4a40', hi: 2.0, kc: '#ffb884', ki: 1.5, luz: '#fae6d8', fog: '#d89a80', nuv: '#f0b0a0' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}
// noite: o pátio puxado para o azul; os cartões ficam com a cor deles
const AZUL = new THREE.Color('#7f94d0');
scene.traverse(o => { const m = o.material; if (o.isMesh && m && m.isMeshToonMaterial && o.userData.noite) m.color.lerp(_c1.copy(m.color).multiply(AZUL), 0.6); });

// ——— a roda na praia ———
const J0 = [-0.42, -1.3], P0 = [0.42, -1.3];
const RODA = { tome: [-1.75, -0.3], joao: [-1.12, -1.05], nat: [1.12, -1.05], tiago: [1.75, -0.3] };
for (const [x, z] of [J0, P0, ...Object.values(RODA)]) rocha(x, z - 0.16, 0.27, Math.round(x * 13), 0.5);   // as pedras onde eles se sentam
function praia(t, L, fogoK = 1) {
  AMP = 0.035; agua(t, '#5a8cc0', '#22466e'); brilhos(t, 0.8, -6);
  ESPUMA.forEach((m, i) => { m.position.z = SHORE + 0.08 - i * 0.5 + Math.sin(t * 0.9 + i) * 0.12; m.material.opacity = 0.75 - i * 0.2; });
  FOGO_L.intensity = 1.6 * fogoK;
  glow(FOGO.x, 0.28, FOGO.z + 0.15, 1.1, 0.45 * fogoK);
}
// os outros quatro discípulos sentados (escutam; olham para Jesus)
function outros(t, L, f = () => ({}), so = null) {
  Object.entries(RODA).forEach(([k, [x, z]], i) => {
    if (so && !so.includes(k)) return;
    pessoa(k, x, z, { e: 'neutral', blink: blinkAt(t, i + 30), look: x < 0 ? 0.7 : -0.7, sentado: 1, ...COLO, ...respira(t, i), ...f(k, i) }, quente(L, 0.18));
  });
}
const jesusP = (t, p, L, x = J0[0], z = J0[1]) => pessoa('jesus', x, z, { e: 'calmo', blink: false, look: 0.6, sentado: 1, ...COLO, ...respira(t, 1), ...p }, quente(L, 0.16));
const pedroP = (t, p, L, x = P0[0], z = P0[1]) => pessoa('pedro', x, z, { e: 'neutral', blink: false, look: -0.6, sentado: 1, ...COLO, ...respira(t, 2), ...p }, quente(L, 0.18));
// mão de quem está no cartão k até um ponto do mundo (sd = quanto está sentado: o ombro desce 150·sd)
function maoAte(k, side, Wp, sd = 0, baixo = false, lean = 0) {
  let [u, v] = paraCartao(k, Wp);
  if (lean) { const a = -lean * Math.PI / 180, dx = u - 300, dy = v - 975; u = 300 + dx * Math.cos(a) - dy * Math.sin(a); v = 975 + dx * Math.sin(a) + dy * Math.cos(a); }   // desfaz a inclinação do desenho
  return (baixo ? ikBaixo : ik)(side, u, v - 150 * sd);
}
// enquadramentos da roda
const closeJ = (t, a, b, d0, d1, dx = 0.95, fov = 38) => camMove(t, a, b, [J0[0] + dx, 1.3, J0[1] + d0], [J0[0] + dx * d1 / d0, 1.28, J0[1] + d1], [J0[0] + 0.06, 1.1, J0[1]], [J0[0] + 0.06, 1.1, J0[1]], fov);
const closeP = (t, a, b, d0, d1, dx = -0.95, fov = 38) => camMove(t, a, b, [P0[0] + dx, 1.3, P0[1] + d0], [P0[0] + dx * d1 / d0, 1.28, P0[1] + d1], [P0[0] - 0.06, 1.1, P0[1]], [P0[0] - 0.06, 1.1, P0[1]], fov);
// [044 revisão] plano dos dois: fov 40 e recuo mínimo — a meia-largura (dist×tan(fov/2)×0,5625) no 1º e no ÚLTIMO quadro é ≥ |x da pessoa| + 0,45 (0,42 + 0,45)
const MEIA_MIN = Math.abs(P0[0]) + 0.45;
function recua(p, fov) { const dmin = MEIA_MIN / (Math.tan(fov * Math.PI / 360) * 0.5625), dx = p[0], dz = p[2] + 1.3, d = Math.hypot(dx, dz); return d >= dmin ? p : [dx * dmin / d, p[1], -1.3 + dz * dmin / d]; }
const dois = (t, a, b, p0, p1, fov = 40, ly = 0.95) => camMove(t, a, b, recua(p0, fov), recua(p1, fov), [0, ly, -1.3], [0, ly, -1.3], fov);

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.scale.setScalar(1); }
  GLOWS.forEach(m => m.visible = false); _gi = 0;
  SOL.visible = false; SOL_HALO.visible = false; AGUA.visible = false; BRILHOS.forEach(m => m.visible = false);
  ESTRELAS.forEach(m => m.visible = false); VIN_FRIA.visible = false; VIN_QUENTE.visible = false; CORDA.g.visible = false; CAPIM.visible = false; CAJADO.visible = false;
  FOGO_L.intensity = 0; FOGO2_L.intensity = 0;
  OVELHAS.forEach(ov => { ov.o.visible = true; ov.o.position.set(ov.x, 0, ov.z); ov.cab.rotation.z = 0; ov.cab.position.y = 0.62; });
  scene.fog.near = 60; scene.fog.far = 260;
  chamasVivas(t);
  let L; const POS = [], depois = f => POS.push(f);   // água, brilhos e glow dependem da câmera: rodam depois que o plano a posiciona

  if (t < 3.15) {
    // ——— 1 · "depois de comerem ali na beira do mar": a praia ao amanhecer — o barco na areia, a rede cheia, a fogueira com peixe e pão; a câmera desce até a roda ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    camMove(t, 0, 3.15, [1.2, 5.2, 10.5], [0.1, 3.3, 7.4], [-0.4, 0.2, -3.0], [0, 0.7, -1.0], 46, 50);
    sol(BX - 70, 34, -280, 1.1);
    const come = (s) => { const k = 0.5 - 0.5 * Math.cos(t * 2.6 + s); return { ...mixP(COLO, { ...ikBaixo(1, 344, 430), ...ik(-1, 250, 650) }, k), pao: 'metade' }; };
    outros(t, L, (k, i) => (k === 'tome' || k === 'nat') ? come(i * 2) : {});
    jesusP(t, { look: 0.2, e: 'calmo' }, L);
    pedroP(t, { look: -0.3, e: 'neutral', ...come(1.4) }, L);
  } else if (t < 5.3) {
    // ——— 2 · "Jesus vira pro Pedro e manda": os dois lado a lado; Jesus se volta para Pedro (olhar, inclinação) e abre a mão para ele ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    dois(t, 3.15, 5.3, [0.05, 1.7, 3.1], [0.05, 1.66, 2.9], 40);
    const vira = ease(t, 3.56, 4.0), mao = ease(t, 4.35, 4.75);
    jesusP(t, { look: lerp(0, 0.9, vira), lean: 4 * vira, ...mixP(COLO, PALMA_D, mao) }, L);
    pedroP(t, { look: lerp(-0.2, -0.8, ease(t, 3.8, 4.2)), e: t >= 4.5 ? 'focus' : 'neutral' }, L);
  } else if (t < 7.4) {
    // ——— 3 · "Simão, filho de João…": close de Jesus (de 3/4 pela direita: Pedro fica fora do quadro) ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    closeJ(t, 5.3, 7.4, 2.7, 2.45);
    jesusP(t, { e: fala(t, 5.36, 7.2, 'falaCalmo', 'calmo'), look: 0.7, lean: 3, ...PALMA_D }, L);
  } else if (t < 9.95) {
    // ——— 4 · "tu me ama mais do que todo mundo aqui?": a roda — Jesus abre os braços para todos; os outros olham para ele ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    camMove(t, 7.4, 9.95, [0, 3.6, 7.8], [0, 3.5, 7.5], [0, 0.8, -1.0], [0, 0.8, -1.0], 50);
    const abre = ease(t, 8.6, 9.0);
    jesusP(t, { e: fala(t, 7.44, 9.9, 'falaCalmo', 'calmo'), look: lerp(0.6, 0, abre), ...mixP(PALMA_D, ABRE, abre) }, L);
    pedroP(t, { look: -0.8, e: 'focus' }, L);
    outros(t, L, () => ({ e: 'focus' }));
  } else if (t < 13.25) {
    // ——— 5 · "e Pedro, com aquela mistura de vergonha e saudade": close de Pedro — olha para baixo (vergonha), depois ergue os olhos para Jesus (saudade) ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    closeP(t, 9.95, 13.25, 2.7, 2.35);
    const baixa = ease(t, 10.4, 10.9), ergue = ease(t, 12.6, 13.0), peito = ease(t, 12.7, 13.1);
    const k = baixa * (1 - ergue);
    pedroP(t, { e: 'sad', look: lerp(-0.6, -0.1, k), cima: -1.0 * k, aceno: 10 * k, ...mixP(COLO, PEITO, peito) }, L);
  } else if (t < 16.0) {
    // ——— 6 · "responde 'tu sabe que eu te amo'": os dois, de 3/4 pela direita — Pedro fala com a mão no peito; Jesus escuta ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    dois(t, 13.25, 16.0, [0.75, 1.55, 3.1], [0.65, 1.52, 2.9], 40);
    jesusP(t, { look: 0.7 }, L);
    pedroP(t, { e: fala(t, 14.32, 15.9, 'falaTriste', 'sad'), look: -0.8, ...PEITO }, L);
  } else if (t < 18.55) {
    // ——— 7 · "e Jesus só solta: 'então alimenta meus…'": close de Jesus, mais de frente ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    closeJ(t, 16.0, 18.55, 2.35, 2.2, 0.5, 36);
    const mao = ease(t, 17.6, 18.0);
    jesusP(t, { e: fala(t, 17.52, 18.55, 'falaCalmo', 'calmo'), look: 0.6, ...mixP(COLO, PALMA_D, mao) }, L);
  } else if (t < 19.6) {
    // ——— 7b · "…cordeiros": no pasto à beira do lago, dois cordeirinhos e uma ovelha pastando ———
    L = ambiente(AMB.pasto); depois(() => { AMP = 0.03; agua(t, '#5a90c8', '#22466e'); });
    camMove(t, 18.55, 19.6, [PX - 1.45, 0.95, 3.0], [PX - 1.45, 0.92, 2.8], [PX - 1.45, 0.42, -0.4], [PX - 1.45, 0.42, -0.4], 44);
    PASTA(OV.l1, t, 1, 0); PASTA(OV.l2, t, 1, 2); PASTA(OV.a, t, 1, 1); PASTA(OV.d, t, 1, 3);
  } else if (t < 21.45) {
    // ——— 8 · "aí Jesus pergunta de novo": de 3/4 pela esquerda — Jesus pergunta (mão aberta para Pedro); Pedro responde que sim, com a mão no peito ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    dois(t, 19.6, 21.45, [-0.7, 1.6, 3.1], [-0.6, 1.57, 2.9], 40);
    const mao = ease(t, 20.1, 20.45);
    jesusP(t, { e: fala(t, 20.2, 20.95, 'falaCalmo', 'calmo'), look: 0.8, lean: 3, ...mixP(COLO, PALMA_D, mao) }, L);
    pedroP(t, { e: 'sad', look: -0.8, ...mixP(COLO, PEITO, ease(t, 20.8, 21.1)), aceno: assente(t, 20.9, 0.5, 9) }, L);
  } else if (t < 22.6) {
    // ——— 9 · "e de novo": mais perto, de 3/4 pela direita — Jesus pergunta outra vez, a mão mais aberta ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    dois(t, 21.45, 22.6, [0.6, 1.5, 2.6], [0.55, 1.48, 2.45], 44, 1.0);
    const mao = ease(t, 21.5, 21.85);
    jesusP(t, { e: fala(t, 21.55, 22.45, 'falaCalmo', 'calmo'), look: 0.8, lean: lerp(2, 6, mao), ...mixP(COLO, PALMA_D, mao) }, L);
    pedroP(t, { e: 'sad', look: -0.8, ...PEITO }, L);
  } else if (t < 26.75) {
    // ——— 10 · "e na terceira Pedro já fica triste real… bate na cara": close de frente de Pedro — o rosto se fecha em choro, as mãos sob o queixo; depois cai a ficha ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    camMove(t, 22.6, 26.75, [P0[0] + 0.18, 1.26, P0[1] + 2.45], [P0[0] + 0.14, 1.22, P0[1] + 2.05], [P0[0] + 0.02, 1.1, P0[1]], [P0[0] + 0.02, 1.12, P0[1]], 36);
    const chora = ease(t, 23.95, 24.4), cai = ease(t, 25.55, 25.95);
    let e = 'sad'; if (t >= 23.96 && t < 25.6) e = 'chora';
    const maos = mixP(mixP(COLO, CHORO, chora), PEITO2, cai);
    pedroP(t, { e, look: lerp(-0.6, 0, cai), cima: -0.5 * cai, aceno: 6 * chora * (1 - cai), lagrima: ease(t, 24.2, 24.7), ...maos }, L);
  } else if (t < 28.85) {
    // ——— 11 · "foram três negações lá atrás": a lembrança — o pátio à noite, perto do fogo: a criada e um homem apontam; Pedro diz "não" três vezes ———
    L = ambiente(AMB.noite); VIN_FRIA.visible = true; ESTRELAS.forEach(m => m.visible = true);
    FOGO2_L.intensity = 2.4; depois(() => glow(FX + 0.55, 0.45, -1.5, 1.5, 0.5));
    camMove(t, 26.75, 28.85, [FX, 1.35, 6.4], [FX, 1.35, 6.1], [FX, 1.0, -0.1], [FX, 1.0, -0.1], 40);
    const N = [[26.85, 27.4, -1], [27.52, 28.07, 1], [28.17, 28.75, -1]];   // os três "não" (para a criada, para o homem, para a criada)
    let lado = -1, ng = 0, k = 0; for (const [a, b, s] of N) { if (t >= a - 0.15) lado = s; ng += nega(t, a, b, 16); k = Math.max(k, Math.sin(Math.PI * clamp((t - a) / (b - a)))); }
    const Lk = quente(L, 0.3);
    pessoa('pedro', FX, 0, { e: fala(t, 26.85, 28.75, 'falaMedo', 'medo'), blink: false, look: 0.85 * lado, nega: ng, lean: 10 * lado * k, ...AFASTA, palmas: true }, Lk);
    const aponta1 = t < 27.5 || t >= 28.12, aponta2 = t >= 27.45;
    pessoa('criada', FX - 1.05, -0.25, { e: 'focus', blink: false, look: 0.8, ...(aponta1 ? { armR: 1.3, bendR: -0.6, dedo: true } : { ...SOLTO, armR: 0.3 }), armL: 0.3, bendL: -0.3 }, Lk);
    pessoa('homem', FX + 1.05, -0.25, { e: 'focus', blink: false, look: -0.8, ...(aponta2 ? { armL: 1.3, bendL: -0.6 } : SOLTO), armR: 0.3, bendR: -0.3 }, Lk);
  } else if (t < 32.95) {
    // ——— 12 · "e agora são três chances de falar 'eu te amo' sem fugir": de volta à praia — das brasas com o peixe a câmera sobe até os dois; Pedro fica, com a mão no peito ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    camMove(t, 28.85, 30.2, [0, 1.2, 2.0], [0, 1.6, 3.0], [0, 0.7, -1.3], [0, 0.95, -1.3], 40);
    if (t >= 30.2) dois(t, 30.2, 32.95, [0, 1.6, 3.0], [0, 1.58, 2.9], 40, 0.95);
    const peito = ease(t, 30.95, 31.35);
    jesusP(t, { look: 0.75, e: 'calmo' }, L);
    pedroP(t, { e: t >= 31.0 ? 'serenoSorri' : 'sad', look: -0.8, lagrima: 1, ...mixP(COLO, PEITO, peito) }, L);
  } else if (t < 36.8) {
    // ——— 13 · "Pedro manda 'tu sabe tudo… tu sabe que eu te amo'": close de Pedro de 3/4 — as palmas abertas para Jesus, depois as duas mãos no peito ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    closeP(t, 32.95, 36.8, 2.4, 2.15, -0.8, 36);
    const abre = ease(t, 33.9, 34.3), peito = ease(t, 35.3, 35.7);
    const MOSTRA = { ...ik(-1, 175, 560, 0), ...ik(1, 425, 560, 0) };
    const pose = mixP(mixP(COLO, MOSTRA, abre), PEITO2, peito);
    pedroP(t, { e: fala(t, 33.64, 34.95, 'falaTriste', fala(t, 35.4, 36.7, 'falaTriste', 'sad')), look: -0.75, lagrima: 1, ...pose, palmas: abre > 0.5 && peito < 0.5 ? true : undefined }, L);
  } else if (t < 39.55) {
    // ——— 14 · "e Jesus insiste como quem confia mesmo": de 3/4 pela esquerda — Jesus põe a mão no ombro de Pedro e sorri; Pedro se acalma ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    dois(t, 36.8, 39.55, [-0.6, 1.47, 3.05], [-0.55, 1.45, 2.9], 40, 1.0);
    const poe = ease(t, 37.3, 37.85), confia = t >= 38.3;
    const jx = J0[0], jz = J0[1] + 0.06;   // Jesus um pouco à frente: o braço dele passa por cima do ombro de Pedro
    const lj = 6 * poe, lp = -5 * poe;      // os dois se inclinam um para o outro
    poe_('pedro', P0[0], P0[1]); poe_('jesus', jx, jz);
    // o alto do ombro esquerdo de Pedro (no desenho dele, já inclinado e sentado)
    const a = lp * Math.PI / 180, ou = 246 - 300, ov = 440 + 150 - 975, ombro = doCartao('pedro', 300 + ou * Math.cos(a) - ov * Math.sin(a), 975 + ou * Math.sin(a) + ov * Math.cos(a));
    const braco = maoAte('jesus', 1, ombro, 1, false, lj);
    jesusP(t, { e: confia ? 'alegre' : 'calmo', look: 0.8, lean: lj, ...mixP(COLO, braco, poe) }, L, jx, jz);
    pedroP(t, { e: t >= 38.5 ? 'calmo' : 'sad', look: -0.8, lean: lp, lagrima: 1 - ease(t, 37.6, 38.2), ...PEITO }, L);
  } else if (t < 40.35) {
    // ——— 15a · "cuida das minhas ovelhas": close de Jesus ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    closeJ(t, 39.55, 40.35, 2.5, 2.4, 0.8, 36);
    jesusP(t, { e: fala(t, 39.63, 40.35, 'falaCalmo', 'calmo'), look: 0.6, ...PALMA_D }, L);
  } else if (t < 41.3) {
    // ——— 15b · "…ovelhas": no pasto, Pedro com um cordeirinho no colo, no meio do rebanho ———
    L = ambiente(AMB.pasto); depois(() => { AMP = 0.03; agua(t, '#5a90c8', '#22466e'); });
    camMove(t, 40.35, 41.3, [PX - 0.1, 1.35, 2.6], [PX - 0.1, 1.33, 2.45], [PX, 1.0, -1.0], [PX, 1.0, -1.0], 40);
    PASTA(OV.a, t, 1, 1); PASTA(OV.b, t, 1, 2); PASTA(OV.d, t, 1, 0); PASTA(OV.g, t, 1, 4);
    OV.l1.o.visible = false;   // o cordeirinho está no colo
    pessoa('pedro', PX, -1.0, { e: 'alegre', blink: false, look: -0.3, ...CORDEIRO, cordeiro: true, ...respira(t, 2) }, L);
  } else if (t < 43.15) {
    // ——— 15c · "alimenta minhas ovelhas": Pedro, com o cajado, dá capim na mão para uma ovelha, que come; o cordeirinho aos pés dele ———
    L = ambiente(AMB.pasto); depois(() => { AMP = 0.03; agua(t, '#5a90c8', '#22466e'); });
    camMove(t, 41.3, 43.15, [PX - 0.35, 1.2, 2.75], [PX - 0.3, 1.18, 2.6], [PX + 0.4, 0.85, -0.9], [PX + 0.4, 0.85, -0.9], 40);
    OV.l1.o.visible = true; OV.l1.o.position.set(PX + 0.75, 0, -2.0);   // ao lado da ovelha de trás, na mesma profundidade
    const da = ease(t, 41.36, 41.8);
    poe_('pedro', PX, -1.0);
    const mao = doCartao('pedro', 452, 690);
    pessoa('pedro', PX, -1.0, { e: 'alegre', blink: false, look: 0.6, lean: 5 * da, cajado: true, armL: 0.25, bendL: -0.55, ...mixP({ armR: 0.3, bendR: -0.3 }, ik(1, 452, 690), da), ...respira(t, 2) }, L);
    CAPIM.visible = true; CAPIM.position.copy(mao).add(V3(0.04, -0.02, 0.05));
    const come = ease(t, 41.85, 42.2); OV.a.cab.rotation.z = -0.15 * come + Math.sin(t * 9) * 0.06 * come; OV.a.cab.position.y = 0.62 - 0.04 * come;
    PASTA(OV.b, t, 1, 2); PASTA(OV.d, t, 1, 0); PASTA(OV.g, t, 1, 4); PASTA(OV.l1, t, 1, 1); PASTA(OV.c, t, 1, 3);
  } else if (t < 46.2) {
    // ——— 16 · "e o mais doido é que Jesus ainda avisa que um dia": de volta à roda — Jesus fala sério com Pedro, que escuta ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    if (t < 45.6) dois(t, 43.15, 45.6, [0.35, 1.62, 3.1], [0.3, 1.58, 2.9], 40);
    else camMove(t, 45.6, 46.2, recua([0.3, 1.58, 2.9], 40), [P0[0] + 0.1, 1.22, P0[1] + 1.35], [0, 0.95, -1.3], [P0[0] + 0.02, 1.14, P0[1]], 40);   // [revisão] push-in no rosto de Pedro (o futuro dele)
    jesusP(t, { e: fala(t, 44.4, 46.2, 'falaCalmo', 'calmo'), look: 0.8, lean: 3, ...mixP(COLO, PALMA_D, ease(t, 44.7, 45.1)) }, L);
    pedroP(t, { e: 'focus', look: -0.8 }, L);
  } else if (t < 48.85) {
    // ——— 17 · "Pedro ia perder o controle da própria vida": o futuro, ao entardecer — Pedro, já velho, estende as mãos e um soldado amarra os pulsos dele ———
    L = ambiente(AMB.tarde); VIN_QUENTE.visible = true;
    const PVX = VX - 0.45;
    // [revisão] abre no mesmo close do push-in de Pedro (match cut: rosto no mesmo lugar do quadro) e então recua até o plano dos dois
    camMove(t, 46.2, 46.75, [PVX + 0.1, 1.52, 1.35], [VX + 0.05, 1.3, 5.0], [PVX + 0.02, 1.44, 0], [VX + 0.05, 0.98, 0], 40);
    sol(VX + 60, 32, -280, 1.0, '#ffd890');
    const est = ease(t, 46.95, 47.35), ata = clamp((t - 47.5) / 1.0);
    poe_('pedroV', PVX, 0); poe_('guarda', VX + 0.55, 0.05);
    const SEGURA = { armL: 0.45, bendL: -0.35, armR: 0.3, bendR: -0.3 };   // a mão esquerda no cajado
    const pv = mixP(SEGURA, ESTENDE, est);
    pessoa('pedroV', PVX, 0, { e: 'sad', blink: false, look: 0.7, lean: 6, ...pv, maosAtadas: ata > 0 ? ata : undefined }, L);
    // o cajado (3D): em pé na mão esquerda; quando ele estende as mãos, tomba para o chão ao lado dele (não fica no ar)
    const a1 = -0.45, ex = 214 + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, a2 = a1 + 0.35, hu = ex + Math.sin(a2) * 120, hv = ey + Math.cos(a2) * 120;
    const lr = 6 * Math.PI / 180, mu = 300 + (hu - 300) * Math.cos(lr) - (hv - 975) * Math.sin(lr), mv = 975 + (hu - 300) * Math.sin(lr) + (hv - 975) * Math.cos(lr);
    const mao = doCartao('pedroV', mu, mv), pe = V3(mao.x - 0.02, 0, 0.08), cai = ease(t, 46.95, 47.3);
    CAJADO.visible = true; CAJADO.position.copy(pe); CAJADO.rotation.set(0, 0, lerp(0.02, 1.5, cai));
    const pulso = doCartao('pedroV', 425, 585);
    const pega = ease(t, 47.3, 47.55);
    pessoa('guarda', VX + 0.55, 0.05, { e: 'focus', blink: false, look: -0.7, ...mixP(SOLTO, { ...maoAte('guarda', -1, pulso, 0), ...maoAte('guarda', 1, pulso.clone().add(V3(0.08, -0.05, 0)), 0) }, pega) }, L);
  } else if (t < 50.8) {
    // ——— 18 · "ser levado pra onde não queria": câmera fixa — o soldado puxa Pedro pela corda, os dois atravessam o quadro ———
    L = ambiente(AMB.tarde); VIN_QUENTE.visible = true;
    camAt([VX + 0.0, 1.3, 7.8], [VX + 0.0, 0.95, 0], 40);
    sol(VX + 60, 32, -280, 1.0, '#ffd890');
    const k = (t - 48.85) / 1.95, gx = VX + lerp(0.05, 1.15, k), px = gx - 1.15;
    poe_('pedroV', px, 0); poe_('guarda', gx, 0.05);
    pessoa('guarda', gx, 0.05, { e: 'focus', blink: false, look: -0.6, ...passo(t, 7), armR: 0.35, bendR: -0.3, ...ik(-1, 150, 560) }, L);
    pessoa('pedroV', px, 0, { e: 'sad', blink: false, look: 0.6, lean: 6, ...passo(t, 7, 1.6), ...ik(-1, 360, 600), ...ik(1, 420, 600), maosAtadas: 1 }, L);
    corda(doCartao('guarda', 150, 560), doCartao('pedroV', 392, 580));
  } else if (t < 53.05) {
    // ——— 19 · "tipo um caminho de entrega pesada": plano aberto — a estrada sobe o morro no entardecer; os dois sobem por ela ———
    L = ambiente(AMB.tarde); VIN_QUENTE.visible = true;
    const RX = VX + 19.7;
    camAt([RX, 1.6, 6.0], [RX, 1.4, -1.8], 40);
    sol(RX + 70, 34, -280, 1.0, '#ffd890');
    const k = (t - 50.8) / 2.25, gx = RX + lerp(-0.35, 1.15, k), px = gx - 0.85;
    poe_('guarda', gx, -1.8, naRampa(gx)); poe_('pedroV', px, -1.8, naRampa(px));
    pessoa('guarda', gx, -1.8, { e: 'focus', blink: false, look: -0.4, ...passo(t, 6), armR: 0.35, bendR: -0.3, ...ik(-1, 150, 560) }, L, naRampa(gx));
    pessoa('pedroV', px, -1.8, { e: 'sad', blink: false, look: 0.5, lean: 6, ...passo(t, 6, 1.6), ...ik(-1, 360, 600), ...ik(1, 420, 600), maosAtadas: 1 }, L, naRampa(px));
    corda(doCartao('guarda', 150, 560), doCartao('pedroV', 392, 580));
  } else if (t < 55.4) {
    // ——— 20 · "daí Jesus fecha com um 'segue-me'": de volta à praia — Jesus se levanta (sem corte) e estende a mão para Pedro ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    dois(t, 53.05, 55.4, [-0.05, 1.4, 3.05], [-0.05, 1.4, 2.9], 38, 1.0);
    const lev = ease(t, 53.45, 54.25), mao = ease(t, 54.5, 54.85);
    poe_('jesus', J0[0], J0[1]);
    const OFERECE = maoAte('jesus', 1, V3(-0.02, 0.82, -1.22), 0);
    jesusP(t, { sentado: 1 - lev, lean: 9 * Math.sin(Math.PI * lev), e: fala(t, 54.72, 55.35, 'falaCalmo', 'calmo'), look: lerp(0.6, 0.8, lev), ...mixP(mixP(COLO, SOLTO, lev), OFERECE, mao) }, L);
    pedroP(t, { e: 'focus', look: -0.8, cima: 0.6 * lev }, L);
  } else if (t < 57.35) {
    // ——— 21 · "que não é bronca, é convite": mais baixo, pelo lado de Pedro — Jesus em pé sorri com a mão aberta, Pedro olha para cima ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    camMove(t, 55.4, 57.35, [0.45, 1.55, 2.75], [0.45, 1.55, 2.6], [0.0, 1.0, -1.3], [0.0, 1.0, -1.3], 44);
    poe_('jesus', J0[0], J0[1]); const OFERECE = maoAte('jesus', 1, V3(-0.02, 0.82, -1.22), 0);
    jesusP(t, { sentado: 0, e: 'alegre', look: 0.7, ...SOLTO, ...OFERECE }, L);
    pedroP(t, { e: 'focus', look: -0.8, cima: 1.0 }, L);
  } else if (t < 60.9) {
    // ——— 22 · "como quem diz 'eu não te descarto, eu te chamo'": Pedro pega a mão de Jesus e se levanta (sem corte); os dois sorriem ———
    L = ambiente(AMB.manha); depois(() => praia(t, L));
    dois(t, 57.35, 60.9, [-0.6, 1.75, 3.45], [-0.55, 1.75, 3.3], 38, 1.25);
    const estica = ease(t, 58.2, 58.75), lev = ease(t, 59.0, 59.85);
    poe_('jesus', J0[0], J0[1]); poe_('pedro', P0[0], P0[1]);
    const ponto = V3(0.0, lerp(0.72, 0.92, lev), -1.24);
    const mj = maoAte('jesus', 1, ponto, 0), mp = maoAte('pedro', -1, ponto, 1 - lev);
    const PALMA_ALTA = maoAte('jesus', 1, V3(-0.02, 0.82, -1.22), 0);
    jesusP(t, { sentado: 0, e: t >= 60.0 ? 'alegre' : 'calmo', look: 0.8, armL: 0.3, bendL: -0.3, ...mixP(PALMA_ALTA, mj, estica) }, L);
    pedroP(t, { sentado: 1 - lev, lean: -9 * Math.sin(Math.PI * lev), e: t >= 60.0 ? 'alegre' : (t >= 58.9 ? 'calmo' : 'focus'), look: -0.8, cima: 0.6 * (1 - lev), armR: 0.3, bendR: -0.3, ...mixP(COLO, mp, estica) }, L);
  } else if (t < 63.6) {
    // ——— 23 · "no fim, fica aquela sensação": câmera fixa na beira da água — Jesus vai na frente (à esquerda) e Pedro segue atrás, olhando para ele ———
    L = ambiente(AMB.manha); depois(() => praia(t, L, 0));
    const WX = 15, WZ = -4.7;
    camAt([WX, 1.0, WZ + 7.2], [WX, 1.3, WZ], 40);
    sol(WX - 80, 40, -280, 1.0);
    const k = (t - 60.9) / 2.7, jx = WX + lerp(0.05, -1.05, k), px = jx + 0.95;
    pessoa('jesus', jx, WZ, { e: 'calmo', blink: false, look: 0.7, ...passo(t, 6), ...SOLTO }, L);
    pessoa('pedro', px, WZ + 0.05, { e: 'alegre', blink: false, look: -0.8, ...passo(t, 6, 1.7), ...SOLTO }, L);
  } else {
    // ——— 24 · "até a pior queda não precisa ser o último capítulo": os dois juntos, Jesus com a mão no ombro de Pedro; a câmera abre devagar para o sol sobre o lago ———
    L = ambiente(AMB.manha); depois(() => praia(t, L, 0));
    const WX = 15 - 1.0, WZ = -4.7;
    camMove(t, 63.6, DUR, [WX, 1.42, WZ + 3.7], [WX, 1.75, WZ + 5.2], [WX, 1.2, WZ], [WX, 1.3, WZ], 40);
    sol(WX - 80, 40, -280, 1.0);
    const jx = WX - 0.38, px = WX + 0.38, poeM = ease(t, 63.85, 64.4);
    poe_('pedro', px, WZ); poe_('jesus', jx, WZ + 0.05);
    const ombro = doCartao('pedro', 232, 480), braco = maoAte('jesus', 1, ombro, 0, true);
    pessoa('jesus', jx, WZ + 0.05, { e: 'alegre', blink: false, look: 0.8, lean: 3 * poeM, armL: 0.3, bendL: -0.3, ...mixP({ armR: 0.3, bendR: -0.3 }, braco, poeM), ...respira(t, 1) }, L);
    pessoa('pedro', px, WZ, { e: 'alegre', blink: false, look: -0.8, lean: -2 * poeM, ...SOLTO, ...respira(t, 2) }, L);
  }

  POS.forEach(f => f());
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}
function poe_(k, x, z, y = 0) { poe(k, x, z, y); }

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
