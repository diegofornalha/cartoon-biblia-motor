// 035 · Pedro nega Jesus — estilo Cartoon 3D. Sem texto, letras ou números. Base: 033-getsemani (noite, soldados, tochas).
// Para todas as idades: Jesus aparece preso (pulsos amarrados, um guarda segurando a corda), ninguém bate nele.
// Sem pisca-pisca: o fogo só balança a forma das chamas; o brilho dele fica constante. Linha do tempo = narração (032_pedro-nega-jesus.mp3, 62,80 s).
// Lugares: a rua da cidade à noite (x = -200), o pátio da casa do sumo sacerdote com a fogueira (x = 0), a lembrança da ceia (x = 200).
// Ordem na tela: Pedro fica SEMPRE à esquerda de quem o acusa; Jesus, na varanda do fundo, fica à direita (Pedro olha para a direita, Jesus para a esquerda).
import * as THREE from './vendor/three.module.js';
import { drawRobed, drawGalo, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 62.80;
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
for (let i = 0; i < 16; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, -200][i % 2];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 2 | 0) - 4) * 40 + rnd(i) * 10, 48 + rnd(i * 7) * 14, -140 - rnd(i * 3) * 40);
}
const LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.2, 32), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), -14, 24, -130, 0);
const ESTRELAS = [];
for (let i = 0; i < 140; i++) ESTRELAS.push(add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.35 + rnd(i * 9) * 0.45, 8), new THREE.MeshBasicMaterial({ color: '#f4f0ff', fog: false })), -420 + rnd(i * 3) * 600, 40 + rnd(i * 5) * 200, -330, 0));
const LUA_HALO = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(190, 210, 255), 0)); scene.add(LUA_HALO);

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const lajeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(70,55,40,.45)'; g.lineWidth = 5; for (let y = 0; y <= 512; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 128 % 2) * 64; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 128); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,220' : '120,100,80'},${.06 + rnd(i * 3) * .08})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 11) * 512, 6 + rnd(i) * 14, 4 + rnd(i + 2) * 8); } }, rep);
const paredeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(80,60,40,.35)'; g.lineWidth = 4; for (let y = 0; y <= 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 64 % 2) * 64; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } } }, rep);

// ——— brilhos aditivos (fogo, tochas, janelas) ———
const GLOWS = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 180, 100))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
// chamas de tocha de parede / de fogueira (cones de cor fixa; só a forma balança devagar)
const CHAMAS = [];
function chama(x, y, z, s = 1, base = 0) {
  const a = new THREE.Mesh(new THREE.ConeGeometry(0.2 * s, 0.6 * s, 10), new THREE.MeshBasicMaterial({ color: '#ff8a2a', fog: false })); a.position.set(x, y + 0.3 * s, z); scene.add(a);
  const b = new THREE.Mesh(new THREE.ConeGeometry(0.13 * s, 0.42 * s, 10), new THREE.MeshBasicMaterial({ color: '#ffc040', fog: false })); b.position.set(x, y + 0.21 * s, z + 0.03); scene.add(b);
  const c = new THREE.Mesh(new THREE.ConeGeometry(0.07 * s, 0.24 * s, 8), new THREE.MeshBasicMaterial({ color: '#fff0a0', fog: false })); c.position.set(x, y + 0.12 * s, z + 0.06); scene.add(c);
  const o = { a, b, c, x, y, z, s, base, k: 1 }; CHAMAS.push(o); return o;
}
function chamasVivas(t) { for (const f of CHAMAS) { const w = 1 + Math.sin(t * 6.5 + f.x * 3 + f.z) * 0.08, k = f.k; for (const [m, ph] of [[f.a, 0], [f.b, 1.3], [f.c, 2.1]]) { const ww = 1 + Math.sin(t * 7 + ph + f.x) * 0.07; m.scale.set(k * (2 - ww), Math.max(0.001, k * w * ww), k * (2 - ww)); } f.a.position.y = f.y + 0.3 * f.s * k; f.b.position.y = f.y + 0.21 * f.s * k; f.c.position.y = f.y + 0.12 * f.s * k; } }
function tochaParede(x, y, z, dx) { // suporte + tocha presa na parede (dx = para que lado a parede fica)
  add(scene, new THREE.Mesh(box(0.12, 0.12, 0.12), toon('#4a3a2a')), x + dx * 0.12, y - 0.25, z, 0.015);
  add(scene, new THREE.Mesh(cil(0.05, 0.035, 0.55, 8), toon('#6a4a2a')), x, y - 0.1, z, 0.015);
  return chama(x, y + 0.12, z, 0.45);
}

// ——— A RUA DA CIDADE À NOITE (x = -200) ———
const RUA = -200;
const PORTAO_X = -180;  // portão da casa do sumo sacerdote
const COLUNA = [-192.5, 0.95];
const TOCHAS_RUA = [];
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#b49a72', 40) })), RUA, 0.0, -20, 0);
  // casas do fundo (z ≈ -4.5), com portas escuras e janelinhas acesas (paradas)
  for (let i = 0; i < 16; i++) { const x = RUA - 40 + i * 3.6; if (x > PORTAO_X - 6 && x < PORTAO_X + 6) continue;
    const h = 2.6 + rnd(i * 5) * 1.2, w = 3.3, c = ['#c8b490', '#bca880', '#d0bc98'][i % 3];
    add(scene, new THREE.Mesh(box(w, h, 3), toon('#ffffff', { map: paredeTx(c, 2) })), x, h / 2, -5.6 - rnd(i) * 0.6, 0.04);
    add(scene, new THREE.Mesh(box(w + 0.2, 0.18, 3.2), toon(['#8a6a48', '#7a5a3a'][i % 2])), x, h + 0.09, -5.6 - rnd(i) * 0.6, 0.03);
    add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.5), new THREE.MeshBasicMaterial({ color: '#2a2030' })), x - 0.6, 0.75, -4.08 - rnd(i) * 0.6, 0);
    if (i % 2) add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.55), new THREE.MeshBasicMaterial({ color: '#ffc870', fog: false })), x + 0.7, h - 0.9, -4.08 - rnd(i) * 0.6, 0);
  }
  // a casa do sumo sacerdote: muro alto com portão em arco, duas tochas e o casarão atrás
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(4.0, 4.2, 0.8), toon('#ffffff', { map: paredeTx('#d8c49c', 2) })), PORTAO_X + s * 3.2, 2.1, -3.6, 0.05);
  add(scene, new THREE.Mesh(box(2.6, 1.0, 0.8), toon('#ffffff', { map: paredeTx('#d8c49c', 1) })), PORTAO_X, 3.7, -3.6, 0.05);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.2), new THREE.MeshBasicMaterial({ color: '#6a4a3a' })), PORTAO_X, 1.6, -3.7, 0);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.9), new THREE.MeshBasicMaterial({ color: '#ffb860', fog: false })), PORTAO_X, 1.45, -3.68, 0); // pátio aceso lá dentro
  add(scene, new THREE.Mesh(box(11, 6.5, 6), toon('#ffffff', { map: paredeTx('#c8b088', 3) })), PORTAO_X, 3.25, -8.2, 0.06);
  add(scene, new THREE.Mesh(box(11.4, 0.3, 6.4), toon('#8a6a48')), PORTAO_X, 6.6, -8.2, 0.04);
  for (let i = 0; i < 4; i++) add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.9), new THREE.MeshBasicMaterial({ color: '#ffc870', fog: false })), PORTAO_X - 3.6 + i * 2.4, 5.2, -5.18, 0);
  for (const s of [-1, 1]) TOCHAS_RUA.push(tochaParede(PORTAO_X + s * 1.75, 2.6, -3.05, 0));
  // a coluna (Pedro se esconde atrás dela)
  add(scene, new THREE.Mesh(cil(0.32, 0.36, 2.8, 14), toon('#d2c0a0')), COLUNA[0], 1.4, COLUNA[1], 0.035);
  add(scene, new THREE.Mesh(box(0.9, 0.25, 0.9), toon('#bca880')), COLUNA[0], 0.12, COLUNA[1], 0.03);
  add(scene, new THREE.Mesh(box(0.9, 0.22, 0.9), toon('#bca880')), COLUNA[0], 2.9, COLUNA[1], 0.03);
  // umas oliveiras longe das tochas (onde Jesus é preso, na saída da cidade)
  for (const [x, z, s] of [[-230, -3.5, 1.2], [-226.5, -5.5, 1.3], [-221.5, -4.0, 1.1], [-233.5, -6.5, 1.2]]) {
    add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, 0.8 * s, z, 0.025).rotation.z = 0.12;
    for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), x + dx * s, dy * s, z, 0.03).scale.set(1.2, 0.8, 1);
  }
  // um muro baixo onde Pedro chora (fora da casa, mais adiante na rua)
  add(scene, new THREE.Mesh(box(7, 1.8, 0.6), toon('#ffffff', { map: paredeTx('#c4b08c', 2) })), RUA - 12, 0.9, -1.6, 0.04);
  add(scene, new THREE.Mesh(box(3.4, 3.0, 3), toon('#ffffff', { map: paredeTx('#bca880', 2) })), RUA - 7.2, 1.5, -3.2, 0.04);
  add(scene, new THREE.Mesh(box(3.6, 0.18, 3.2), toon('#7a5a3a')), RUA - 7.2, 3.09, -3.2, 0.03);
}

// ——— O PÁTIO DA CASA DO SUMO SACERDOTE (x = 0): muros, portão à esquerda, varanda iluminada ao fundo à direita, fogueira no meio ———
const GX = 3.0, GZ = -7.1, GY = 0.9;      // onde Jesus fica na varanda
const PX = -7.95;                          // muro da esquerda (com o portão)
const FOGO = { x: 0, z: 0 };
let FOGO_CH = null, FOGO_L = null;
const TOCHAS_PATIO = [];
{
  add(scene, new THREE.Mesh(box(60, 0.06, 50), toon('#ffffff', { map: lajeTx('#a8987e', 14) })), 0, 0.0, -4, 0);
  add(scene, new THREE.Mesh(box(18, 3.4, 0.6), toon('#ffffff', { map: paredeTx('#c8b490', 4) })), 0, 1.7, -9.0, 0.05);
  add(scene, new THREE.Mesh(box(0.6, 3.4, 7.6), toon('#ffffff', { map: paredeTx('#c8b490', 3) })), PX - 0.3 + 0.3, 1.7, -5.2, 0.05);
  add(scene, new THREE.Mesh(box(0.6, 3.4, 5.0), toon('#ffffff', { map: paredeTx('#c8b490', 2) })), PX, 1.7, 2.9, 0.05);
  add(scene, new THREE.Mesh(box(0.6, 0.9, 1.8), toon('#ffffff', { map: paredeTx('#c8b490', 1) })), PX, 2.95, -0.5, 0.04);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ color: '#141a34' })), PX - 0.9, 1.4, -0.5, 0).rotation.y = Math.PI / 2;
  add(scene, new THREE.Mesh(box(0.6, 3.4, 14), toon('#ffffff', { map: paredeTx('#c8b490', 4) })), 8.0, 1.7, -2, 0.05);
  // o casarão atrás do muro do fundo, com janelas acesas
  add(scene, new THREE.Mesh(box(22, 7, 5), toon('#ffffff', { map: paredeTx('#bca47e', 5) })), 0, 3.5, -12.0, 0.06);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.9), new THREE.MeshBasicMaterial({ color: '#ffc870', fog: false })), -7.5 + i * 3, 5.3, -9.48, 0);
  // a varanda (onde Jesus está preso, diante dos chefes): plataforma, degraus, colunas, teto e a porta acesa
  add(scene, new THREE.Mesh(box(4.8, GY, 2.4), toon('#ffffff', { map: lajeTx('#b8a688', 2) })), GX, GY / 2, -7.6, 0.04);
  add(scene, new THREE.Mesh(box(2.0, 0.3, 0.5), toon('#b0a084')), GX, 0.15, -6.15, 0.03);
  add(scene, new THREE.Mesh(box(2.0, 0.6, 0.5), toon('#b0a084')), GX, 0.3, -6.6, 0.03);
  for (const dx of [-2.1, 2.1]) add(scene, new THREE.Mesh(cil(0.18, 0.2, 2.6, 12), toon('#dccaa8')), GX + dx, GY + 1.3, -6.6, 0.03);
  add(scene, new THREE.Mesh(box(5.2, 0.3, 2.8), toon('#8a6a48')), GX, GY + 2.75, -7.6, 0.04);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.3), new THREE.MeshBasicMaterial({ color: '#ffcf7a', fog: false })), GX, GY + 1.15, -8.68, 0);
  // tochas de parede: duas na varanda (longe do rosto de Jesus) e duas junto ao portão
  TOCHAS_PATIO.push(tochaParede(GX - 2.1, GY + 1.75, -6.38, 0), tochaParede(GX + 2.1, GY + 1.75, -6.38, 0));
  TOCHAS_PATIO.push(tochaParede(PX + 0.38, 2.5, -2.2, -1), tochaParede(PX + 0.38, 2.5, 1.2, -1));
  // a fogueira: roda de pedras, lenha e chama (a chama cresce quando acendem)
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.13, 0), toon('#6a6458')), FOGO.x + Math.cos(a) * 0.42, 0.08, FOGO.z + Math.sin(a) * 0.42, 0.015); }
  for (const r of [0.6, -0.6, 1.6]) add(scene, new THREE.Mesh(cil(0.05, 0.05, 0.62, 6), toon('#5a3a22')), FOGO.x, 0.1, FOGO.z, 0.015).rotation.set(Math.PI / 2, r, 0);
  FOGO_CH = chama(FOGO.x, 0.1, FOGO.z, 1.15);
  FOGO_L = new THREE.PointLight('#ff9a40', 0, 7, 1.4); FOGO_L.position.set(FOGO.x, 0.9, FOGO.z + 0.4); scene.add(FOGO_L);
  // umas jarras e um banco de pedra encostados no muro da direita (o pátio é de uma casa rica)
  for (const [x, z] of [[7.0, -3.5], [7.1, -2.6], [6.9, 1.5]]) add(scene, new THREE.Mesh(esfera(0.32, 12, 10), toon('#b8683a')), x, 0.32, z, 0.025).scale.set(1, 1.3, 1);
}

// ——— A LEMBRANÇA DA CEIA (x = 200): sala quente, mesa, lamparina (não leva o tom azul da noite) ———
const CX = 200;
const LAMPARINA = V3(CX, 0.86, 0.15);
{
  const quente = [];
  quente.push(add(scene, new THREE.Mesh(box(30, 0.06, 20), toon('#ffffff', { map: lajeTx('#b08a60', 8) })), CX, 0, -3, 0));
  quente.push(add(scene, new THREE.Mesh(box(14, 4.5, 0.5), toon('#ffffff', { map: paredeTx('#d8b888', 3) })), CX, 2.25, -3.2, 0.05));
  for (const dx of [-3.2, 3.2]) quente.push(add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.6), toon('#6a4a3a')), CX + dx, 2.1, -2.94, 0));
  quente.push(add(scene, new THREE.Mesh(box(3.4, 0.14, 1.2), toon('#9a6a40')), CX, 0.75, 0.1, 0.03));
  quente.push(add(scene, new THREE.Mesh(box(3.2, 0.68, 1.0), toon('#7a5030')), CX, 0.34, 0.1, 0.03));
  quente.push(add(scene, new THREE.Mesh(esfera(0.11, 12, 8), toon('#b8683a')), LAMPARINA.x, 0.84, LAMPARINA.z, 0.015));
  quente.push(add(scene, new THREE.Mesh(cil(0.12, 0.09, 0.08, 10), toon('#d8b060')), CX - 0.9, 0.86, 0.2, 0.015));
  quente.push(add(scene, new THREE.Mesh(esfera(0.16, 12, 8), toon('#d8a860')), CX + 0.8, 0.86, 0.25, 0.015));
  for (const m of quente) m.material.userData.noite = true;
}
chama(LAMPARINA.x, 0.9, LAMPARINA.z, 0.22);

// ——— a corda de Jesus (3D: dos pulsos até a mão do guarda) ———
const CORDA = (() => {
  const g = new THREE.Group(); scene.add(g); const segs = [];
  for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(cil(0.013, 0.013, 1, 6), new THREE.MeshBasicMaterial({ color: '#6a4a2a' })); const o = new THREE.Mesh(cil(0.022, 0.022, 1, 6), new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide })); m.add(o); g.add(m); segs.push(m); }
  return { g, segs };
})();
const _up = V3(0, 1, 0);
function corda(a, b, cor = '#6a4a2a') { // [revisão] corda fina e escura em curva: 6 segmentos, flecha de ~0,1 m no meio
  CORDA.g.visible = true; const n = CORDA.segs.length, P = [];
  for (let i = 0; i <= n; i++) { const k = i / n, p = a.clone().lerp(b, k); p.y -= 0.4 * k * (1 - k); P.push(p); }
  for (let i = 0; i < n; i++) { const s = CORDA.segs[i], d = P[i + 1].clone().sub(P[i]); s.position.copy(P[i]).addScaledVector(d, 0.5); s.scale.set(1, d.length() + 0.01, 1); s.quaternion.setFromUnitVectors(_up, d.normalize()); s.material.color.set(cor); }
}

// ——— vinheta quente da lembrança (presa à câmera) ———
const VINHETA = (() => {
  const c = canvas(256, 456), g = c.getContext('2d'), gr = g.createRadialGradient(128, 228, 60, 128, 228, 260);
  gr.addColorStop(0, 'rgba(120,70,20,0)'); gr.addColorStop(0.55, 'rgba(110,60,20,.25)'); gr.addColorStop(1, 'rgba(70,35,10,.85)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 456);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.44), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthTest: false, depthWrite: false, fog: false }));
  m.position.set(0, 0, -0.5); m.renderOrder = 999; cam.add(m); return m;
})();

// ——— o galo (cartão desenhado, sem letras) ———
const GALO = (() => {
  const c = canvas(600, 600), geo = new THREE.PlaneGeometry(1.1, 1.1); geo.translate(0, 0.55 - 0.07, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m);
  return { m, g: c.getContext('2d') };
})();
function galo(x, y, z, canta, t, luzc, s = 1) {
  const G = GALO; G.m.visible = true; G.m.position.set(x, y, z); G.m.scale.setScalar(s); G.m.material.color.set(luzc);
  G.m.rotation.set(0, Math.atan2(cam.position.x - x, cam.position.z - z), 0);
  G.g.setTransform(1, 0, 0, 1, 0, 0); G.g.clearRect(0, 0, 600, 600); G.g.translate(0, 20 - 14 * canta); drawGalo(G.g, canta, t * 3); G.m.material.map.needsUpdate = true;
}

// ——— personagens ———
const GUARDA = { armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' };
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  g1: { pele: '#d9a87e', manto: '#a83a2a', ...GUARDA }, g2: { pele: '#c99a72', manto: '#a83a2a', ...GUARDA }, g3: { pele: '#b98a62', manto: '#a83a2a', ...GUARDA },
  g4: { pele: '#e2b48c', manto: '#a83a2a', ...GUARDA }, g5: { pele: '#d0a07a', manto: '#a83a2a', ...GUARDA },
  // a criada que acusa primeiro (no meio da roda da fogueira)
  criada: { pele: '#e2b48c', manto: '#c0603a', barra: '#f2e6c8', faixa: '#6a3a4a', capuz: '#efe0bc', cilios: true },
  // o segundo acusador, no portão, e o companheiro dele
  h2: { pele: '#c99a72', manto: '#3f7a6a', faixa: '#e6d3b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  h2b: { pele: '#d9a87e', manto: '#8a7a5a', faixa: '#4a3a2a', cabelo: '#5a3a22', estilo: 'careca', barba: '#5a3a22' },
  // o terceiro acusador (parente do servo do sumo sacerdote) e dois que vêm com ele
  h3: { pele: '#b98a62', manto: '#7a3a5a', faixa: '#f2c860', cabelo: '#1e1612', estilo: 'careca', barba: '#1e1612' },
  h3a: { pele: '#e2b98f', manto: '#5a6a9a', faixa: '#2a3a5a', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  h3b: { pele: '#d0a07a', manto: '#9a8a4a', faixa: '#5a4a22', cabelo: '#2a1d16', estilo: 'curto' },
  // a roda da fogueira (servos e servas)
  c1: { pele: '#c99a72', manto: '#6a8a4a', faixa: '#3a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  c2: { pele: '#e2b48c', manto: '#8a5a3a', faixa: '#f2e6c8', capuz: '#c98a6a', cilios: true },
  c3: { pele: '#b98a62', manto: '#4a7a9a', faixa: '#2a3a4a', cabelo: '#1e1612', estilo: 'careca', barba: '#5a4a3a' },
  c4: { pele: '#d9a87e', manto: '#9a8a6a', faixa: '#5a4a32', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  c5: { pele: '#d0a07a', manto: '#6a4a7a', faixa: '#f2e6c8', capuz: '#8aa8c8', cilios: true },
  c6: { pele: '#e2b98f', manto: '#5a8a7a', faixa: '#2a4a3a', cabelo: '#8a5a2a', estilo: 'curto' },
  c7: { pele: '#c99a72', manto: '#a85a7a', faixa: '#5a2a3a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  c8: { pele: '#d9a87e', manto: '#7a8ab0', faixa: '#3a4a6a', cabelo: '#4a3a2a', estilo: 'careca', barba: '#8a8680' },
};
const HD = { jesus: 2.2, pedro: 2.2, criada: 1.8, h2: 1.6, h3: 1.6, g1: 1.5 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.3, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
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
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const maoXY = (side, a, b) => { const sx = OMBRO[side], a1 = a * side, ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, a2 = a1 + b * side; return [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120]; };
const PEITO = { ...ik(1, 318, 560) };
const ROSTO = { ...ik(-1, 246, 410), ...ik(1, 354, 410) };
const CHORO = { ...ik(-1, 258, 448), ...ik(1, 342, 448) };              // mãos juntas debaixo do queixo (chorando)
const ATADO = { ...ik(-1, 282, 668), ...ik(1, 318, 668) };              // pulsos juntos na frente (amarrados)
const COLO = { ...ik(-1, 232, 650), ...ik(1, 368, 650) };
const AQUECE = { ...ik(-1, 236, 585), ...ik(1, 364, 585) };              // mãos abertas na frente, esquentando no fogo
const APONTA_D = { armR: 1.45, bendR: -0.08 };                         // braço direito esticado apontando para a direita da tela... (lado de fora)
const APONTA_E = { armL: 1.45, bendL: -0.08 };                         // braço esquerdo apontando para a esquerda da tela (onde Pedro está)
// IK com o cotovelo para BAIXO (o mais baixo das duas soluções): para mãos perto do rosto ou do peito
function ikBaixo(side, u, v) {
  const sx = OMBRO[side], sy = 455, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, ey = Math.cos(a1); if (!best || ey > best.ey) best = { ey, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const AFASTA = { ...ikBaixo(-1, 232, 525), ...ikBaixo(1, 368, 525) };     // [revisão] as duas palmas à frente do peito ("não!")
const DESESPERO = { ...ik(-1, 175, 430), ...ik(1, 425, 430) };          // as duas mãos para cima, abertas, na altura dos ombros
const TOCHA = { tochaL: true, armL: 0.6, bendL: -1.6 };
const CHAMA = (() => { const [u, v] = maoXY(-1, TOCHA.armL, TOCHA.bendL); return [u, v - 115]; })();
const respira = (t, s) => ({ bob: Math.sin(t * 1.6 + s) * 0.004 });
// fala: os dois estados têm SEMPRE os mesmos olhos (falaMedo↔medo, falaFocus↔focus, falaTriste↔sad, falaChora↔chora, falaCalmo↔calmo)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const nega = (t, a, b, amp = 14) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;

// ——— câmera ———
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }
function lua(u, v, s = 1) {
  const d = V3(u, v, 0.5).unproject(cam).sub(cam.position).normalize(), p = cam.position.clone().addScaledVector(d, 170);
  LUA.visible = true; LUA.position.copy(p); LUA.quaternion.copy(cam.quaternion); LUA.scale.setScalar(s);
  LUA_HALO.visible = true; LUA_HALO.position.copy(cam.position.clone().addScaledVector(d, 172)); LUA_HALO.quaternion.copy(cam.quaternion); LUA_HALO.scale.setScalar(30 * s); LUA_HALO.material.opacity = 0.45;
}
const AMB = {
  noite: { top: '#0b1640', hor: '#2e4278', hs: '#b4c4f4', hg: '#2c3450', hi: 2.0, kc: '#c8d6ff', ki: 1.3, luz: '#e6eaf8', fog: '#1c2a5a', nuv: '#45588c' },
  alva: { top: '#141c48', hor: '#5a5a88', hs: '#c4c4ec', hg: '#3a3650', hi: 2.0, kc: '#d6d0f0', ki: 1.3, luz: '#ece8f4', fog: '#2a3060', nuv: '#5a6090' },
  ceia: { top: '#3a2a20', hor: '#6a4a30', hs: '#ffe0b0', hg: '#6a4a30', hi: 2.2, kc: '#ffd8a0', ki: 1.1, luz: '#ffe6c0', fog: '#3a2a20', nuv: '#45588c' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}
// noite: chão, muros e casas puxados para o azul (kNoite 0,6); cartões (MeshBasic) e a sala da lembrança ficam intactos
const kNoite = 0.6, AZUL = new THREE.Color('#7f94d0');
scene.traverse(o => { const m = o.material; if (o.isMesh && m && m.isMeshToonMaterial && m !== nuvMat && !m.userData.noite) { m.userData.noite = true; m.color.lerp(_c1.copy(m.color).multiply(AZUL), kNoite); } });
const quente = (L, k) => mixc(L, '#ffc488', k);   // gente perto do fogo: só um pouco mais quente

// ——— a roda da fogueira ———
const PEDRO_RODA = [-1.45, -0.5];   // [revisão] no meio: entre o homem de verde (c1) e a criada
const CRIADA = [-0.65, -1.05];
const RODA = [ // [k, x, z, de pé?, seed]
  ['criada', CRIADA[0], CRIADA[1], false], ['c1', -2.25, -1.0, false], ['c2', 0.05, -1.45, false], ['c3', 0.95, -1.2, false], ['c4', 1.7, -0.5, false], ['c5', 1.95, 0.55, false], ['c8', 0.8, 0.65, false],
  ['g4', -0.45, -2.55, true], ['g5', 1.35, -2.45, true], ['c6', 2.75, -1.5, true], ['c7', -2.55, -2.3, true],
];
// sentar: troca para a pose no chão e desce 0,66 m em 0,45 s (nunca encolhe)
// [revisão] 0,3 s agachando ainda em pé (corpo desce e inclina) e então a pose no chão termina de descer em 0,3 s
function senta(t, t0) {
  if (t < t0 - 0.3) return { chao: false, y: 0 };
  if (t < t0) { const k = ease(t, t0 - 0.3, t0); return { chao: false, y: 0, bob: 0.07 * k, aceno: 6 * k }; }
  return { chao: true, y: 0.3 * (1 - ease(t, t0, t0 + 0.3)) };
}
function roda(t, L, o = {}) {
  const { sentados = 1, tSenta = 12.08, olham = null, exc = [], cochila = false, fogoK = 1 } = o;
  RODA.forEach(([k, x, z, pe], i) => {
    if (exc.includes(k)) return;
    const s = pe ? { chao: false, y: 0 } : sentados === 1 ? { chao: true, y: 0 } : senta(t, tSenta + i * 0.09);
    const Lk = quente(L, (pe ? 0.2 : 0.38) * fogoK);
    const olhar = olham ? olham(k) : (x < 0 ? 0.7 : -0.7);
    const dorme = cochila && (k === 'c3' || k === 'c5');
    const maos = s.chao ? (i % 2 ? AQUECE : COLO) : (pe ? (k[0] === 'g' ? MAOS : SOLTO) : SOLTO);
    pessoa(k, x, z, { e: dorme ? 'sleep' : (o.expr?.(k) ?? 'neutral'), blink: dorme || blinkAt(t, i + 20), look: olhar, chao: s.chao, ...maos, ...respira(t, i), aceno: dorme ? 10 : (s.aceno || 0), ...(s.bob ? { bob: s.bob } : {}), ...(o.extra?.(k) || {}) }, Lk, s.y);
  });
}
function fogueira(k, glowK = 1) {
  FOGO_CH.k = Math.max(0.001, k);
  if (k > 0.02) glow(FOGO.x, 0.45 * k, FOGO.z + 0.1, 1.5 * k, 0.55 * glowK);
  FOGO_L.intensity = 2.6 * k;
}
function tochasDoPatio(o = 0.5) { for (const f of TOCHAS_PATIO) glow(f.x, f.y + 0.28, f.z + 0.05, 0.75, o); }

// Jesus preso: pulsos amarrados; a corda vai até a mão de um guarda (ou fica pendurada)
const JESUS_PULSO = [300, 640];

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) c.m.visible = false;
  GLOWS.forEach(m => m.visible = false); _gi = 0;
  LUA.visible = false; LUA_HALO.visible = false; CORDA.g.visible = false; GALO.m.visible = false; VINHETA.visible = false;
  FOGO_L.intensity = 0; FOGO_CH.k = 1;
  scene.fog.near = 25; scene.fog.far = 140;
  chamasVivas(t);
  const B = s => blinkAt(t, s);
  let L;

  if (t < 2.15) {
    // ——— 1 · "prenderam Jesus": na saída da cidade, à noite, um guarda amarra os pulsos de Jesus (sem violência); Jesus calmo; tochas ———
    L = ambiente(AMB.noite);
    const X = RUA - 25;
    camAt([X - 0.05, 1.5, 6.4], [X - 0.05, 1.3, 0.1], 42);
    lua(-0.55, 0.66);
    const amarra = ease(t, 0.96, 1.75);
    pessoa('jesus', X, 0.3, { e: 'calmo', blink: false, look: 0.5, ...ATADO, maosAtadas: amarra > 0.02 ? amarra : 0 }, L);
    const pulso = doCartao('jesus', ...JESUS_PULSO);
    // g1 à direita de Jesus: as mãos dele vão até os pulsos e dão as voltas; depois ele segura a ponta
    poe('g1', X + 0.5, 0.45);
    const alvo = paraCartao('g1', pulso), gira = t >= 0.96 && t < 1.75 ? Math.sin((t - 0.96) * 16) * 12 : 0;
    const maoG1 = t < 0.85 ? { ...SOLTO } : t < 1.8 ? { ...ik(-1, alvo[0] + 6, alvo[1] - 10 + gira), ...ik(1, 440, 700) } : { ...ik(-1, 160, 690), ...ik(1, 440, 700) };
    pessoa('g1', X + 0.5, 0.45, { e: 'focus', blink: false, look: -0.8, ...maoG1 }, L);
    if (t >= 1.75) { const [u, v] = maoXY(-1, maoG1.armL, maoG1.bendL); corda(pulso, doCartao('g1', u, v)); }
    pessoa('g2', X - 0.75, -0.5, { e: 'focus', blink: false, look: 0.6, ...TOCHA, armR: 0.3, bendR: -0.3 }, L);
    const f = doCartao('g2', ...CHAMA); glow(f.x, f.y, f.z + 0.05, 1.0, 0.5);
  } else if (t < 4.96) {
    // ——— 2 · "e levaram direto pra casa do sumo sacerdote": a escolta leva Jesus pela rua até o portão do casarão ———
    L = ambiente(AMB.noite);
    const k = (t - 2.15) / (4.96 - 2.15), px = lerp(PORTAO_X - 8.2, PORTAO_X - 4.6, k);
    camAt([px - 1.4, 2.0, 8.6], [px + 1.4, 1.75, -2.0], 42);
    lua(-0.5, 0.75);
    for (const f of TOCHAS_RUA) glow(f.x, f.y + 0.28, f.z + 0.05, 0.9, 0.55);
    const G = [['g2', 0.9, 0.0, true], ['jesus', 0, 0.55, false], ['g1', -0.65, 0.3, false], ['g3', -1.45, -0.1, true]];
    G.forEach(([kk, dx, z, tem], i) => {
      const p = kk === 'jesus' ? { e: 'calmo', blink: false, look: 0.6, ...ATADO, maosAtadas: 1 } : { e: 'focus', blink: false, look: 0.6, ...(tem ? { ...TOCHA, armR: 0.3, bendR: -0.3 } : { ...ik(-1, 180, 690), ...ik(1, 420, 690) }) };
      pessoa(kk, px + dx, z, { ...p, ...passo(t, 6, i) }, L);
      if (tem) { const f = doCartao(kk, ...CHAMA); glow(f.x, f.y, f.z + 0.05, 1.0, 0.5); }
    });
    const pulso = doCartao('jesus', ...JESUS_PULSO), m = maoXY(1, ...Object.values(ik(1, 420, 690))); corda(pulso, doCartao('g1', ...m));
  } else if (t < 7.0) {
    // ——— 3 · "e Pedro foi atrás": Pedro anda pela rua, preocupado, olhando para a frente (para onde levaram Jesus); a câmera anda junto ———
    L = ambiente(AMB.noite);
    const px = lerp(RUA - 9.0, RUA - 6.6, (t - 4.96) / (7.0 - 4.96));
    camAt([px - 5.0, 1.6, 2.2], [px + 4.74, 1.25, -0.05], 42);
    lua(0.4, 0.72, 0.7);
    pessoa('pedro', px, 0.5, { e: 'sad', blink: false, look: 1, ...SOLTO, ...passo(t, 6.5) }, L);
    // a escolta lá na frente, pequena, com tochas, andando para o mesmo lado
    [['g2', 0.55, -0.1, true], ['jesus', 0, 0.6, false], ['g1', -0.6, 0.15, false], ['g3', -1.1, -0.2, true]].forEach(([kk, dx, z, tem], i) => {
      pessoa(kk, px + 10 + dx, z, { e: kk === 'jesus' ? 'calmo' : 'focus', blink: false, look: 0.5, ...(kk === 'jesus' ? { ...ATADO, maosAtadas: 1 } : tem ? { ...TOCHA, armR: 0.3, bendR: -0.3 } : SOLTO), ...passo(t, 6, i) }, L);
      if (tem) { const f = doCartao(kk, ...CHAMA); glow(f.x, f.y, f.z + 0.05, 1.0, 0.5); }
    });
  } else if (t < 9.52) {
    // ——— 4 · "mas bem de longe, tentando não dar bandeira": rua comprida; a escolta já pequena lá no portão; Pedro para à vista e encosta atrás da coluna, espiando ———
    L = ambiente(AMB.noite);
    { const dx = COLUNA[0] - (PORTAO_X - 0.5), dz = COLUNA[1] + 2.6, n = Math.hypot(dx, dz), ux = dx / n, uz = dz / n;
      camAt([COLUNA[0] + ux * 7.8 - uz * 1.4, 1.6, COLUNA[1] + uz * 7.8 + ux * 1.4], [COLUNA[0] + (PORTAO_X - COLUNA[0]) * 0.3, 1.25, COLUNA[1] + (-2.6 - COLUNA[1]) * 0.3], 42); }
    lua(0.35, 0.72, 0.8);
    for (const f of TOCHAS_RUA) glow(f.x, f.y + 0.28, f.z + 0.05, 0.9, 0.55);
    const ke = ease(t, 7.0, 9.5);
    [['g2', 0.4, -1.4], ['jesus', -0.5, -2.5], ['g1', -1.4, -1.6], ['g3', 0.4, -2.5]].forEach(([kk, dx, z], i) => {
      pessoa(kk, PORTAO_X - 1.6 + dx + 0.5 * ke, z - 0.35 * ke, { e: kk === 'jesus' ? 'calmo' : 'focus', blink: false, look: 0.5, ...(kk === 'jesus' ? { ...ATADO, maosAtadas: 1 } : kk === 'g1' ? SOLTO : { ...TOCHA, armR: 0.3, bendR: -0.3 }), ...passo(t, 5, i) }, L);
      if (kk === 'g2' || kk === 'g3') { const f = doCartao(kk, ...CHAMA); glow(f.x, f.y, f.z + 0.05, 1.0, 0.5); }
    });
    // base da câmera: Pedro termina ATRÁS da coluna (mais longe da lente) e um pouco à esquerda, com metade do corpo escondida
    const fw = V3(0, 0, -1).applyQuaternion(cam.quaternion); fw.y = 0; fw.normalize(); const rt = V3(-fw.z, 0, fw.x);
    const fim = V3(COLUNA[0], 0, COLUNA[1]).addScaledVector(fw, 0.7).addScaledVector(rt, -0.42), ini = fim.clone().addScaledVector(rt, -1.05).addScaledVector(fw, -0.6);
    const k = ease(t, 7.0, 8.05), esc = ease(t, 8.05, 8.5);
    pessoa('pedro', lerp(ini.x, fim.x, k), lerp(ini.z, fim.z, k), { e: t < 8.0 ? 'sad' : 'medo', blink: false, look: lerp(1, -0.9, ease(t, 7.6, 8.1)), lean: 5 * esc, ...(k < 1 ? { ...SOLTO, ...passo(t, 6) } : { ...ik(1, 430, 600), armL: 0.3, bendL: -0.3 }) }, L);
  } else if (t < 13.6) {
    // ——— 5 · "no pátio, acenderam uma fogueira e geral sentou pra se aquecer": o pátio à noite; um servo acende o fogo; a roda se senta ———
    L = ambiente(AMB.noite);
    camMove(t, 9.52, 13.5, [0.2, 5.4, 14.5], [0.0, 3.3, 8.6], [0.4, 1.0, -3.2], [0.0, 0.75, -0.9], 42);
    lua(-0.5, 0.8, 0.8);
    tochasDoPatio(0.5);
    const kf = ease(t, 10.24, 11.0);
    fogueira(kf);
    roda(t, L, { sentados: 0, tSenta: 12.08, exc: ['c8'], fogoK: kf });
    // o servo que acende: de joelhos ao lado do fogo, mãos no fogo; depois senta ali mesmo
    const c8s = senta(t, 12.5);
    pessoa('c8', 0.8, 0.65, t < 12.5 ? { e: 'focus', blink: false, look: -0.9, ajoelhado: true, ...ik(-1, 120, 760), armR: 0.3, bendR: -0.3 } : { e: 'neutral', blink: B(5), look: -0.6, chao: c8s.chao, ...AQUECE }, quente(L, 0.4 * kf), t < 12.5 ? 0 : c8s.y);
    // Jesus lá em cima na varanda, entre dois guardas (já está na casa)
    pessoa('jesus', GX, GZ, { e: 'calmo', blink: false, look: 0, ...ATADO, maosAtadas: 1 }, L, GY);
    pessoa('g1', GX - 0.95, GZ - 0.2, { e: 'focus', blink: false, look: 0.6, ...SOLTO }, L, GY);
    pessoa('g2', GX + 0.95, GZ - 0.2, { e: 'focus', blink: false, look: -0.6, ...SOLTO }, L, GY);
  } else if (t < 16.36) {
    // ——— 6 · "e Pedro se enfiou no meio como quem não quer nada": Pedro chega, se ajeita na roda e disfarça ———
    L = ambiente(AMB.noite);
    camAt([-1.45, 2.25, 6.0], [-1.35, 0.75, -0.6], 42);
    lua(-0.45, 0.78, 0.7);
    fogueira(1); tochasDoPatio(0.5);
    roda(t, L, { exc: ['c7'], olham: k => (k === 'criada' ? -0.3 : null) ?? (RODA.find(r => r[0] === k)[1] < 0 ? 0.6 : -0.6) });
    const k = ease(t, 13.6, 14.3), s = senta(t, 14.6);
    const P = s.chao ? { e: t < 15.0 ? 'neutral' : 'disfarca', blink: false, look: 0.4, chao: true, ...AQUECE } : { e: 'neutral', blink: false, look: 0.8, ...SOLTO, ...(k < 1 ? passo(t, 6) : {}), ...(s.bob ? { bob: s.bob, aceno: s.aceno } : {}) };
    pessoa('pedro', lerp(-2.3, PEDRO_RODA[0], k), lerp(0.6, PEDRO_RODA[1], k), P, quente(L, 0.38), s.y);
  } else if (t < 17.9) {
    // ——— 7 · "aí uma pessoa que trabalhava lá": a criada, do outro lado do fogo, repara em Pedro ———
    L = ambiente(AMB.noite);
    camAt([CRIADA[0] + 0.15, 1.2, 2.15], [CRIADA[0] + 0.05, 0.85, -1.05], 40);
    lua(0.5, 0.8, 0.6);
    fogueira(1);
    pessoa('criada', ...CRIADA, { e: 'confuso', blink: false, look: -1, chao: true, ...AQUECE }, quente(L, 0.38));
    pessoa('g4', -0.45, -2.55, { e: 'neutral', blink: B(4), look: 0.3, ...MAOS }, quente(L, 0.2));
  } else if (t < 21.0) {
    // ——— 8 · "encarou Pedro e soltou: 'você tava com ele'": a criada encara e aponta para Pedro (os dois no quadro) ———
    L = ambiente(AMB.noite);
    const cx8 = (PEDRO_RODA[0] + CRIADA[0]) / 2;
    camMove(t, 17.9, 21.0, [cx8, 1.3, 3.6], [cx8, 1.25, 3.35], [cx8, 0.78, -0.8], [cx8, 0.78, -0.8], 42);
    lua(0.55, 0.8, 0.6);
    fogueira(1);
    const aponta = ease(t, 19.25, 19.55);
    pessoa('criada', ...CRIADA, { e: fala(t, 19.6, 20.75, 'falaFocus', 'focus'), blink: false, look: -1, chao: true, lean: -4 * ease(t, 17.95, 18.4), ...(aponta > 0 ? { armL: lerp(0.4, 1.35, aponta), bendL: lerp(-1.2, -0.1, aponta), ...ik(1, 364, 585) } : AQUECE) }, quente(L, 0.38));
    pessoa('pedro', ...PEDRO_RODA, { e: t < 18.2 ? 'disfarca' : 'medo', blink: false, look: 0.8, chao: true, ...(t < 19.7 ? AQUECE : { ...PEITO, armL: 0.3, bendL: -0.3 }) }, quente(L, 0.38));
  } else if (t < 24.92) {
    // ——— 9 · "e Pedro, com o coração na garganta, meteu: 'não conheço'": close de Pedro com medo, mão no peito; nega balançando a cabeça ———
    L = ambiente(AMB.noite);
    { const [x, z] = PEDRO_RODA; camMove(t, 21.0, 24.9, [x, 1.05, z + 2.6], [x, 1.0, z + 2.3], [x, 0.82, z], [x, 0.8, z], 40); }
    lua(-0.6, 0.8, 0.6);
    const gole = t > 22.2 && t < 22.6 ? -Math.sin((t - 22.2) / 0.4 * Math.PI) * 0.006 : 0;
    const no = t >= 23.6;
    pessoa('pedro', ...PEDRO_RODA, { e: fala(t, 23.71, 24.35, 'falaMedo', 'medo'), blink: false, look: 0.8, chao: true, nega: nega(t, 23.65, 24.75), bob: gole,
      ...(no ? AFASTA : { ...PEITO, ...ik(-1, 282, 560) }) }, quente(L, 0.38));
  } else if (t < 26.88) {
    // ——— 10 · "não, para: pouco depois": Pedro já em pé, sai da roda e vai para perto do portão; a roda fica olhando ———
    L = ambiente(AMB.noite);
    camAt([-3.0, 2.6, 7.6], [-3.3, 0.95, -0.5], 42);
    lua(-0.5, 0.78, 0.7);
    fogueira(1); tochasDoPatio(0.5);
    roda(t, L, { olham: () => -1, expr: k => k === 'criada' ? 'focus' : 'neutral' });
    const k = ease(t, 24.92, 26.88, 0);
    pessoa('pedro', lerp(-2.6, -4.9, (t - 24.92) / 1.96), lerp(0.55, 0.4, k), { e: 'medo', blink: false, look: -0.6, ...SOLTO, ...passo(t, 7), aceno: 5 }, L);
  } else if (t < 29.75) {
    // ——— 11 · "outra pessoa insistiu: 'você é um deles'": no portão, outro homem segura Pedro com o dedo apontado; o companheiro concorda ———
    L = ambiente(AMB.noite);
    camAt([-5.2, 1.6, 6.6], [-5.2, 1.05, -0.4], 42);
    lua(0.55, 0.78, 0.6);
    tochasDoPatio(0.5);
    const kp = ease(t, 26.88, 27.5);
    pessoa('pedro', lerp(-5.4, -6.0, kp), 0.35, { e: 'medo', blink: false, look: 0.8, ...SOLTO, ...(kp < 1 ? passo(t, 7) : {}) }, L);
    const cut = t >= 27.52 ? Math.max(0, Math.sin((t - 27.52) * 9)) * (t < 29.4 ? 1 : 0) : 0;
    pessoa('h2', -4.75, -0.25, { e: fala(t, 28.4, 29.3, 'falaFocus', 'focus'), blink: false, look: -1, ...(t >= 27.45 ? { armL: 1.35 - 0.12 * cut, bendL: -0.1 - 0.35 * cut, armR: 0.3, bendR: -0.3 } : SOLTO) }, L);
    pessoa('h2b', -4.1, -1.05, { e: 'focus', blink: false, look: -1, ...MAOS, aceno: 6 * Math.max(0, Math.sin((t - 28.9) * 8)) * (t > 28.9 && t < 29.7 ? 1 : 0) }, L);
  } else if (t < 31.75) {
    // ——— 12 · "e ele negou de novo, seco": close de Pedro, firme e fechado; corta o ar com a mão ———
    L = ambiente(AMB.noite);
    camAt([-6.0, 1.42, 2.75], [-6.0, 1.3, 0.35], 40);
    lua(-0.6, 0.78, 0.6);
    tochasDoPatio(0.45);
    const corta = ease(t, 31.15, 31.35);
    pessoa('pedro', -6.0, 0.35, { e: fala(t, 30.0, 31.5, 'falaMedo', 'medo'), blink: false, look: 0.8, nega: nega(t, 30.1, 31.0, 18),
      ...(t < 31.15 ? { armL: 0.3, bendL: -0.3, ...ik(1, 430, 560) } : { armL: 0.3, bendL: -0.3, ...ik(1, lerp(430, 520, corta), lerp(560, 600, corta)) }) }, L);
  } else if (t < 33.72) {
    // ——— 13 · "como se isso fosse apagar tudo": Pedro dá as costas aos dois e volta para perto do fogo, de cabeça baixa ———
    L = ambiente(AMB.noite);
    const k = (t - 31.75) / (33.72 - 31.75), px = lerp(-5.4, -4.35, k);
    camAt([px + 0.55, 1.6, 5.0], [px + 0.55, 1.05, 0.5], 42);
    lua(0.55, 0.75, 0.6);
    tochasDoPatio(0.5);
    pessoa('h2', -6.3, -0.6, { e: 'focus', blink: false, look: 1, ...SOLTO }, L);
    pessoa('pedro', px, 0.85, { e: 'sad', blink: false, look: -0.2, ...MAOS, ...passo(t, 5), aceno: 9 }, L);
  } else if (t < 36.6) {
    // ——— 14 · "mais ou menos uma hora depois, veio a terceira": o pátio visto do alto; a lua anda, o fogo baixa; três homens vêm até Pedro ———
    L = ambiente(AMB.noite);
    camAt([-2.6, 7.2, 14.2], [-2.6, 0.6, -2.0], 42);
    const kh = ease(t, 33.72, 35.3);
    lua(lerp(-0.6, -0.15, kh), lerp(0.85, 0.72, kh), 0.8);
    const kf = 1 - 0.35 * kh; fogueira(kf); tochasDoPatio(0.45);
    roda(t, L, { olham: k => k === 'criada' ? -0.8 : null ?? 0, cochila: kh > 0.5, fogoK: kf });
    pessoa('pedro', -4.4, 1.15, { e: 'sad', blink: B(2), look: 0.5, ...MAOS, aceno: 6 }, L);
    const kw = ease(t, 35.3, 36.6), anda = t >= 35.3 && t < 36.55;
    for (const [k, x0, z0, x1, z1, s] of [['h3', -3.4, -4.6, -3.25, 0.95, 1], ['h3a', -3.0, -5.2, -3.0, 0.2, 2], ['h3b', -4.1, -5.3, -3.95, 0.15, 3]])
      pessoa(k, lerp(x0, x1, kw), lerp(z0, z1, kw), { e: 'focus', blink: false, look: -0.6, ...SOLTO, ...(anda ? passo(t, 7, s) : {}) }, L);
    pessoa('jesus', GX, GZ, { e: 'calmo', blink: false, look: 0, ...ATADO, maosAtadas: 1 }, L, GY);
    pessoa('g1', GX - 0.95, GZ - 0.2, { e: 'focus', blink: false, look: 0.6, ...SOLTO }, L, GY);
    pessoa('g2', GX + 0.95, GZ - 0.2, { e: 'focus', blink: false, look: -0.6, ...SOLTO }, L, GY);
  } else if (t < 40.0) {
    // ——— 15 · "'certeza que tava com ele, dá pra ver que é da Galileia'": o terceiro aponta para Pedro; os dois que vieram com ele concordam ———
    L = ambiente(AMB.noite);
    camMove(t, 36.6, 40.0, [-3.85, 1.55, 6.5], [-3.85, 1.5, 6.4], [-3.85, 1.02, 0.3], [-3.85, 1.0, 0.3], 42);
    lua(0.55, 0.78, 0.6);
    tochasDoPatio(0.45);
    const ap = ease(t, 36.55, 36.85), jab = t >= 38.95 && t < 39.5 ? Math.sin((t - 38.95) / 0.55 * Math.PI) : 0;
    pessoa('h3b', -3.95, 0.15, { e: 'focus', blink: false, look: -1, ...MAOS, aceno: t >= 39.0 && t < 39.8 ? 7 * Math.max(0, Math.sin((t - 39.0) * 8)) : 0 }, L);
    pessoa('h3a', -3.0, 0.2, { e: 'focus', blink: false, look: -1, ...SOLTO, aceno: t >= 39.1 && t < 39.9 ? 7 * Math.max(0, Math.sin((t - 39.1) * 8)) : 0 }, L);
    pessoa('h3', -3.25, 0.95, { e: fala(t, 36.69, 39.4, 'falaFocus', 'focus'), blink: false, look: -1, armR: 0.3, bendR: -0.3, armL: lerp(0.3, 1.4 - 0.15 * jab, ap), bendL: lerp(-0.3, -0.08 - 0.3 * jab, ap) }, L);
    pessoa('pedro', -4.4, 1.15, { e: 'medo', blink: false, look: 0.8, ...PEITO, armL: 0.3, bendL: -0.3 }, L);
  } else if (t < 44.9) {
    // ——— 16 · "e Pedro já desesperado: 'não sei do que você tá falando'… e na mesma hora": close de Pedro, mãos para cima, negando; congela ———
    L = ambiente(AMB.noite);
    camMove(t, 40.0, 44.9, [-4.4, 1.45, 3.35], [-4.4, 1.45, 2.95], [-4.4, 1.32, 1.15], [-4.4, 1.32, 1.15], 40);
    lua(-0.6, 0.78, 0.6);
    const para = t >= 43.95;
    pessoa('pedro', -4.4, 1.15, { e: para ? 'choque' : fala(t, 41.87, 43.55, 'falaMedo', 'medo'), blink: false, look: para ? 0 : 0.8, cima: para ? 0.35 : 0,
      nega: para ? 0 : nega(t, 41.8, 43.6, 16), ...(t < 40.7 ? { ...PEITO, armL: 0.3, bendL: -0.3 } : DESESPERO) }, L);
  } else if (t < 46.3) {
    // ——— 17 · "o galo cantou": o galo em cima do muro, contra o céu da noite, estica o pescoço e canta ———
    L = ambiente(AMB.noite, AMB.alva, 0.25);
    camAt([-5.55, 2.85, -2.3], [-7.85, 3.85, -4.1], 42);
    lua(0.45, 0.62, 0.9);
    const canta = ease(t, 44.98, 45.22) * (1 - ease(t, 46.05, 46.28));
    galo(-7.9, 3.4, -4.1, canta, t, '#f2ecf4', 1);
  } else if (t < 47.8) {
    // ——— 18 · "e o mais doido?": Pedro paralisado vira a cabeça para a varanda (à direita) ———
    L = ambiente(AMB.noite, AMB.alva, 0.25);
    camAt([-4.15, 1.5, 4.6], [-4.15, 1.1, 1.15], 42);
    lua(-0.55, 0.78, 0.6);
    tochasDoPatio(0.45);
    pessoa('pedro', -4.4, 1.15, { e: 'choque', blink: false, look: lerp(0, 1, ease(t, 46.7, 47.2)), ...SOLTO }, L);
  } else if (t < 49.4) {
    // ——— 19 · "Jesus virou lá de dentro": Pedro na frente, à esquerda; ao fundo, na varanda acesa, Jesus preso se vira para ele ———
    L = ambiente(AMB.noite, AMB.alva, 0.25);
    camAt([-7.0, 2.1, 8.6], [-2.64, 1.35, -0.4], 42);
    lua(0.4, 0.82, 0.6);
    fogueira(0.65); tochasDoPatio(0.45);
    roda(t, L, { cochila: true, fogoK: 0.65, exc: ['c7'] });
    pessoa('pedro', -4.4, 1.15, { e: 'choque', blink: false, look: 1, ...SOLTO }, L);
    pessoa('jesus', GX, GZ, { e: 'sad', blink: false, look: lerp(1, -1, ease(t, 48.08, 48.75)), ...ATADO, maosAtadas: 1 }, L, GY);
    pessoa('g1', GX - 0.95, GZ - 0.2, { e: 'focus', blink: false, look: 0.6, ...SOLTO }, L, GY);
    pessoa('g2', GX + 0.95, GZ - 0.2, { e: 'focus', blink: false, look: -0.6, ...SOLTO }, L, GY);
  } else if (t < 51.6) {
    // ——— 20 · "e olhou bem na direção dele": close de Jesus na varanda, triste e manso, olhando para Pedro ———
    L = ambiente(AMB.noite, AMB.alva, 0.25);
    camMove(t, 49.4, 51.6, [GX - 0.3, GY + 1.48, GZ + 3.0], [GX - 0.3, GY + 1.46, GZ + 2.65], [GX - 0.05, GY + 1.3, GZ], [GX - 0.05, GY + 1.3, GZ], 40);
    pessoa('jesus', GX, GZ, { e: 'sad', blink: false, look: -0.9, ...ATADO, maosAtadas: 1 }, '#fff0dc', GY);
  } else if (t < 52.7) {
    // ——— 21 · "e Pedro lembrou na hora": close de Pedro, os olhos se arregalam; a mão vai à boca ———
    L = ambiente(AMB.noite, AMB.alva, 0.25);
    camAt([-4.25, 1.45, 3.4], [-4.35, 1.32, 1.15], 40);
    lua(-0.6, 0.8, 0.6);
    pessoa('pedro', -4.4, 1.15, { e: 'choque', blink: false, look: 0.9, ...(t >= 52.05 ? { maoBoca: true, armL: 0.3, bendL: -0.3 } : SOLTO) }, L);
  } else if (t < 54.8) {
    // ——— 22 · "do que tinha ouvido antes" (lembrança): na ceia, à luz da lamparina, Jesus fala com Pedro ———
    L = ambiente(AMB.ceia); VINHETA.visible = true;
    camAt([CX, 1.6, 3.3], [CX, 1.5, -0.75], 40);
    glow(LAMPARINA.x, 1.05, LAMPARINA.z + 0.05, 0.7, 0.55);
    pessoa('jesus', CX + 0.5, -0.75, { e: fala(t, 52.75, 54.6, 'falaTriste', 'sad'), blink: false, look: -1, ...ik(-1, 150, 560), ...ik(1, 400, 660) }, '#ffe6c4');
    pessoa('pedro', CX - 0.5, -0.75, { e: 'confuso', blink: false, look: 1, ...ik(-1, 220, 660), ...ik(1, 380, 660) }, '#ffe6c4');
  } else if (t < 56.5) {
    // ——— 23 · "Pedro saiu dali quebrado": de cabeça baixa, ele sai pelo portão para a rua escura ———
    L = ambiente(AMB.noite, AMB.alva, 0.3);
    camAt([-4.3, 1.75, 4.4], [-6.9, 1.15, -0.4], 42);
    lua(0.5, 0.8, 0.6);
    tochasDoPatio(0.45);
    const k = (t - 54.8) / 1.7;
    pessoa('pedro', lerp(-5.6, -8.9, k), lerp(0.55, -0.55, k), { e: 'sad', blink: false, look: -0.6, ...MAOS, ...passo(t, 5), aceno: 12, lean: 4 }, L);
  } else if (t < 57.84) {
    // ——— 24 · "chorando amargo": lá fora, encostado no muro baixo, Pedro de joelhos chora (as lágrimas descem) ———
    L = ambiente(AMB.noite, AMB.alva, 0.35);
    const X = RUA - 12, Z = -0.75;
    camAt([X + 0.05, 2.05, Z + 2.9], [X, 0.82, Z], 40);
    galo(X + 1.55, 1.8, -1.6, 0, t, '#c8cce8', 0.85);
    pessoa('pedro', X, Z, { e: 'chora', blink: false, look: 0, ajoelhado: true, ...CHORO, choro: ease(t, 56.5, 57.2), choroFase: t * 1.3, aceno: 6 }, L);
  } else if (t < 59.28) {
    // ——— 25 · "porque a promessa de coragem" (lembrança): na ceia, Pedro de mão no peito, cheio de si, prometendo ———
    L = ambiente(AMB.ceia); VINHETA.visible = true;
    camMove(t, 57.84, 59.28, [CX - 0.5, 1.6, 2.05], [CX - 0.5, 1.58, 1.85], [CX - 0.5, 1.3, -0.75], [CX - 0.5, 1.3, -0.75], 40);
    glow(LAMPARINA.x, 1.05, LAMPARINA.z + 0.05, 0.55, 0.45);
    pessoa('pedro', CX - 0.5, -0.75, { e: 'chama', blink: false, look: 0.6, ...PEITO, ...ik(-1, 150, 470), cima: 0.15 }, '#ffe6c4');
  } else {
    // ——— 26 · "desmoronou… no instante em que o medo encostou de verdade": Pedro de joelhos, curvado, chorando; a câmera sobe e se afasta; o galo no telhado ———
    L = ambiente(AMB.noite, AMB.alva, lerp(0.35, 0.6, ease(t, 59.3, 62.8)));
    const X = RUA - 12, Z = -0.75;
    camMove(t, 59.28, 62.7, [X + 0.05, 2.0, Z + 2.85], [X + 0.7, 3.0, Z + 7.2], [X, 0.82, Z], [X + 0.7, 1.25, Z - 1.0], 40);
    lua(-0.45, 0.78, 0.7);
    const cai = ease(t, 59.28, 59.85);
    pessoa('pedro', X, Z, { e: 'chora', blink: false, look: 0, ajoelhado: true, ...CHORO, choro: 1, choroFase: t * 1.3, aceno: 6 + 10 * cai, lean: 8 * cai }, L);
    galo(X + 1.55, 1.8, -1.6, 0, t, '#c8cce8', 0.85);
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
