// 060 · Provérbios 8 — a Sabedoria junto de Deus (narração 057_proverbios-8-sabedoria.mp3, 60,32 s; a última palavra termina em 60,40) — estilo Cartoon 3D.
// Ensino em quadros (modelo: 048-pedras-vivas e 056-romanos8). Sem texto, letras ou números. Sem clarão: toda luz sobe em rampa (brilho médio ≤ 30 em 0,5 s).
// A Sabedoria fala em primeira pessoa: uma mulher simpática de túnica clara e luminosa (bordado de ouro, guirlanda de flores) — personagem, não Deus.
// Deus só como LUZ (brilho no céu, sempre atrás e acima). O brilho da túnica é um glow 3D ATRÁS do cartão (lições 045/046).
// Base: 058-visao-jope (pessoa, poseCartao, AUDIT) + 056-romanos8 (luzCeu). A AUDIT de partículas foi refeita em NDC (lição 054).
// Lugares: a praça do portão da cidade (x = 0), o vazio do começo (x = 200), o mar e a praia (x = 400/440), os montes (x = 600), a luz do começo (x = -200).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 60.5;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
// fala: A e B SEMPRE com os mesmos olhos e sobrancelhas (falaFirme↔firme, falaFeliz↔alegre, falaConfuso↔confuso, falaFocus↔focus, falaMedo↔medo)
const fala = (t, a, b, A, B) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#dce8f0', 60, 260);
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
const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const lajeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(70,55,40,.4)'; g.lineWidth = 5; for (let y = 0; y <= 512; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 128 % 2) * 64; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 128); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,220' : '120,100,80'},${.06 + rnd(i * 3) * .08})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 11) * 512, 6 + rnd(i) * 14, 4 + rnd(i + 2) * 8); } }, rep);
const paredeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(80,60,40,.3)'; g.lineWidth = 4; for (let y = 0; y <= 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 64 % 2) * 64; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } } }, rep);

// ——— brilhos aditivos: quentes (GLOWS) e brancos (GLOWS_B) ———
const GLOWS = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 200, 120))); scene.add(m); return m; });
const GLOWS_B = Array.from({ length: 20 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 244, 210))); scene.add(m); return m; });
let _gi = 0, _gb = 0;
function glow(x, y, z, s, o, sy) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = o; }
function glowB(x, y, z, s, o) { const m = GLOWS_B[_gb++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
function palmeira(x, z, h = 3.4) {
  add(scene, new THREE.Mesh(cil(0.12, 0.18, h, 8), toon('#8a6a3a')), x, h / 2, z, 0.02).rotation.z = 0.08;
  for (let k = 0; k < 7; k++) { const f = add(scene, new THREE.Mesh(box(1.7, 0.06, 0.38), toon(k % 2 ? '#4a9a3a' : '#5aa848')), x + Math.cos(k * 0.9) * 0.62, h - 0.1, z + Math.sin(k * 0.9) * 0.32, 0.015); f.rotation.set(0, k * 0.9, -0.42); }
}
const bichoCv = (pinta) => { const c = canvas(256, 256), g = c.getContext('2d'); g.lineJoin = 'round'; g.lineCap = 'round'; pinta(g); return c; };
const elp = (g, x, y, rx, ry, cor, lw = 6, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); if (cor) { g.fillStyle = cor; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
const olho = (g, x, y, r = 7) => { elp(g, x, y, r, r * 1.2, INK, 0); elp(g, x - r * 0.35, y - r * 0.45, r * 0.35, r * 0.35, '#ffffff', 0); };
const BICHOS_DEF = {
  coelho: { w: 0.75, h: 0.9, cv: bichoCv(g => {
    for (const [x, r] of [[106, -0.15], [140, 0.15]]) { elp(g, x, 66, 15, 50, '#d8cabc', 6, r); elp(g, x, 70, 7, 36, '#f4b8c0', 0, r); }
    elp(g, 128, 190, 56, 50, '#d8cabc'); elp(g, 180, 200, 16, 14, '#ffffff'); elp(g, 124, 130, 44, 40, '#e2d6ca');
    olho(g, 108, 124); olho(g, 142, 124); elp(g, 125, 142, 7, 5, '#f08aa0', 4);
    g.beginPath(); g.moveTo(125, 147); g.lineTo(125, 154); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(118, 154, 7, 0.2, 2.6); g.stroke(); g.beginPath(); g.arc(132, 154, 7, 0.5, 2.9); g.stroke();
    elp(g, 104, 230, 20, 10, '#e2d6ca'); elp(g, 150, 230, 20, 10, '#e2d6ca'); }) },
  ave1: { w: 0.6, h: 0.6, cv: bichoCv(g => {
    g.beginPath(); g.moveTo(180, 150); g.lineTo(232, 130); g.lineTo(226, 170); g.closePath(); g.fillStyle = '#3a78c8'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    for (const x of [116, 140]) { g.beginPath(); g.moveTo(x, 200); g.lineTo(x, 236); g.lineWidth = 6; g.strokeStyle = '#e8a030'; g.stroke(); }
    elp(g, 132, 150, 66, 56, '#5aaaf0'); elp(g, 150, 160, 40, 26, '#3a88d8', 6, -0.3); elp(g, 104, 168, 30, 22, '#f4f0e0', 0);
    g.beginPath(); g.moveTo(68, 128); g.lineTo(36, 140); g.lineTo(68, 150); g.closePath(); g.fillStyle = '#f0a830'; g.fill(); g.lineWidth = 5; g.stroke(); olho(g, 92, 126, 8); }) },
  ave2: { w: 0.6, h: 0.6, cv: bichoCv(g => {
    g.beginPath(); g.moveTo(80, 150); g.lineTo(26, 128); g.lineTo(32, 172); g.closePath(); g.fillStyle = '#e09a20'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    for (const x of [116, 140]) { g.beginPath(); g.moveTo(x, 200); g.lineTo(x, 236); g.lineWidth = 6; g.strokeStyle = '#e07020'; g.stroke(); }
    elp(g, 124, 150, 64, 56, '#ffd040'); elp(g, 108, 160, 38, 25, '#f0b020', 6, 0.3);
    g.beginPath(); g.moveTo(186, 128); g.lineTo(220, 140); g.lineTo(186, 152); g.closePath(); g.fillStyle = '#f07a30'; g.fill(); g.lineWidth = 5; g.stroke(); olho(g, 162, 126, 8);
    g.beginPath(); g.moveTo(150, 96); g.quadraticCurveTo(160, 70, 172, 92); g.lineWidth = 6; g.stroke(); }) },
  tartaruga: { w: 0.8, h: 0.5, cv: bichoCv(g => {
    for (const x of [86, 170]) elp(g, x, 178, 18, 14, '#8acc6a');
    elp(g, 206, 140, 30, 24, '#8acc6a'); olho(g, 214, 132, 6); g.beginPath(); g.arc(222, 146, 8, 0.2, 2.2); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(50, 170); g.quadraticCurveTo(60, 70, 128, 66); g.quadraticCurveTo(196, 70, 200, 170); g.closePath(); g.fillStyle = '#c0884a'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
    for (const [x, y] of [[100, 120], [150, 118], [126, 92], [126, 148]]) elp(g, x, y, 16, 13, '#a86e38', 4); }) },
};

// ——— nuvens de enfeite (só nos lugares de dia; somem no vazio) ———
const nuvemMat = toon('#ffffff', { fog: false });
const NUV_DECOR = new THREE.Group(); scene.add(NUV_DECOR);
for (let i = 0; i < 16; i++) { const g = new THREE.Group(); NUV_DECOR.add(g); g.position.set(-300 + i * 70 + rnd(i) * 30, 34 + rnd(i * 3) * 18, -160 - rnd(i * 7) * 40);
  for (let k = 0; k < 4; k++) add(g, new THREE.Mesh(esfera(4 + rnd(i * 9 + k) * 3, 14, 10), nuvemMat), (k - 1.5) * 5, rnd(i + k) * 2, 0, 0.3).scale.y = 0.62; }
// estrelinhas do vazio (seguem a câmera, como o céu)
const ESTR = (() => { const n = 260, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = rnd(i * 3.1) * Math.PI * 2, y = 0.05 + rnd(i * 7.7) * 0.95, r = Math.sqrt(1 - y * y);
  pos.set([Math.cos(a) * r * 500, y * 500, Math.sin(a) * r * 500], i * 3); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const p = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#fff4d8', size: 3.2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false })); scene.add(p); return p; })();

// ——— luz de Deus (só luz): brilho no céu, coluna de luz opcional, mancha no chão (de 056) ———
const SOL = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 244, 205))), 0, 0, 0, 0);
const SOL2 = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 140))), 0, 0, 0, 0);
const feixeCv = (() => { const c = canvas(128, 512), g = c.getContext('2d'), im = g.createImageData(128, 512);
  for (let y = 0; y < 512; y++) for (let x = 0; x < 128; x++) { const u = (x - 63.5) / 64, v = y / 511, a = Math.max(0, Math.exp(-u * u * 4.5) - 0.02) / 0.98 * (1 - Math.pow(Math.max(0, v - 0.82) / 0.18, 1.5)) * (0.55 + 0.45 * (1 - v)); const i = (y * 128 + x) * 4; im.data[i] = 255; im.data[i + 1] = 238; im.data[i + 2] = 180; im.data[i + 3] = Math.round(255 * clamp(a)); }
  g.putImageData(im, 0, 0); return c; })();
const FEIXE = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ map: tex(feixeCv), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })); scene.add(FEIXE);
const LUZES = [SOL, SOL2, FEIXE];
// k = força; src = brilho no céu; feixe = coluna de luz até (fx, fz), SEMPRE atrás de quem a recebe
// [quadro estourado no corte] a luz é orientada pela câmera: luzCeu só guarda o pedido e luzCeuAgora roda no fim do render, com a câmera do plano já posta
let _luzPed = null;
const luzCeu = (...a) => { _luzPed = a; };
function luzCeuAgora(k, src, feixe = 0, fx = 0, fz = 0, tam = 1, larg = 1) {
  if (k <= 0.001) return;
  SOL.visible = SOL2.visible = true; SOL.position.copy(src); SOL2.position.copy(src); SOL.quaternion.copy(cam.quaternion); SOL2.quaternion.copy(cam.quaternion);
  const dd = cam.position.distanceTo(src) / 14 * tam; SOL.scale.setScalar((2.5 + 4.5 * k) * dd); SOL.material.opacity = 0; SOL.visible = false; SOL2.scale.setScalar((5 + 8 * k) * dd); SOL2.material.opacity = 0.45 * k;
  // [060 revisão] sem disco (parecia o sol): só o halo SOL2 e a coluna FEIXE
  if (feixe > 0.001) { FEIXE.visible = true; FEIXE.position.set(fx, 0, fz); FEIXE.rotation.set(0, Math.atan2(cam.position.x - fx, cam.position.z - fz), 0); FEIXE.scale.set((1.4 + 1.6 * k) * larg, src.y + 4, 1); FEIXE.material.opacity = 0.6 * k * feixe; }
}
// disco de luz no chão (onde a Sabedoria pisa no vazio)
const DISCO = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 236, 180))); DISCO.rotation.x = -Math.PI / 2; scene.add(DISCO);
function disco(x, z, s, o) { DISCO.visible = o > 0.001; DISCO.position.set(x, 0.03, z); DISCO.scale.set(s, s, 1); DISCO.material.opacity = o; }

const arvore = (parent, x, z, h = 2.4, cor = '#4f9a3a') => { const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
  add(g, new THREE.Mesh(cil(0.1, 0.16, h * 0.55, 8), toon('#7a5a34')), 0, h * 0.275, 0, 0.02);
  for (const [dx, dy, r] of [[0, 0.72, 0.62], [-0.38, 0.58, 0.42], [0.4, 0.6, 0.44], [0.05, 0.95, 0.4]]) add(g, new THREE.Mesh(esfera(r * h / 2.4, 14, 10), toon(cor)), dx * h / 2.4, dy * h, 0, 0.03);
  return g; };

// ═════════ A CIDADE (x = 0): a praça com o portão da muralha (torres, arco), casas, uma barraca, palmeiras; lá fora, a estrada e os morros ═════════
const CID = 0;
{
  add(scene, new THREE.Mesh(box(120, 0.06, 100), toon('#ffffff', { map: lajeTx('#d8c6a2', 26) })), CID, 0.0, -20, 0);
  const muro = toon('#ffffff', { map: paredeTx('#d6c09a', 3) }), torre = toon('#ffffff', { map: paredeTx('#cbb28a', 1) });
  for (const s of [-1, 1]) {
    add(scene, new THREE.Mesh(box(15, 4.2, 1.0), muro), CID + s * 9.1, 2.1, -7.5, 0.04);
    for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(box(0.7, 0.5, 1.0), muro), CID + s * (3.6 + i * 1.5), 4.45, -7.5, 0.02);
    add(scene, new THREE.Mesh(box(1.8, 5.6, 1.9), torre), CID + s * 2.5, 2.8, -7.5, 0.04);
    for (const dz of [-0.6, 0.6]) add(scene, new THREE.Mesh(box(0.55, 0.5, 0.55), torre), CID + s * 2.5 + s * 0.6, 5.85, -7.5 + dz, 0.02);
    // as folhas do portão, abertas para dentro da muralha
    const f = add(scene, new THREE.Mesh(box(1.5, 3.3, 0.14), toon('#8a5a32')), CID + s * 1.45, 1.65, -8.4, 0.02); f.rotation.y = s * -1.25;
  }
  add(scene, new THREE.Mesh(box(3.4, 1.3, 1.9), torre), CID, 4.55, -7.5, 0.04);
  add(scene, new THREE.Mesh(box(3.2, 0.25, 1.95), toon('#a88a5c')), CID, 3.85, -7.5, 0.02);
  // a estrada lá fora e os morros
  add(scene, new THREE.Mesh(box(3.0, 0.03, 60), toon('#c8b088')), CID, 0.04, -40, 0);
  for (const [x, z, r] of [[-14, -46, 10], [12, -52, 12], [-2, -62, 9]]) add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#8ab860')), CID + x, -r * 0.55, z, 0.1);
  // casas da praça (esquinas) e telhados
  for (const [x, z, w, h, d, c] of [[-6.6, -3.4, 3.4, 3.0, 3.4, '#e6d6b6'], [6.8, -3.8, 3.6, 3.4, 3.4, '#ecdcbc'], [-8.8, 1.6, 3.4, 2.8, 3.2, '#dcc8a4'], [9.2, 1.2, 3.4, 3.0, 3.2, '#e2d0ae']]) {
    add(scene, new THREE.Mesh(box(w, h, d), toon('#ffffff', { map: paredeTx(c, 2) })), CID + x, h / 2, z, 0.04);
    add(scene, new THREE.Mesh(box(w + 0.2, 0.18, d + 0.2), toon('#b89a70')), CID + x, h + 0.09, z, 0.02);
    add(scene, new THREE.Mesh(box(0.9, 1.8, 0.08), toon('#6a4a2e')), CID + x + (x < 0 ? 1.0 : -1.0), 0.9, z + d / 2 + 0.03, 0.015); }
  // a barraca de frutas (toldo listrado)
  for (const [dx, dz] of [[-1, -0.5], [1, -0.5], [-1, 0.5], [1, 0.5]]) add(scene, new THREE.Mesh(cil(0.04, 0.04, 2.1, 6), toon('#6a4a2a')), CID - 4.5 + dx, 1.05, -5.4 + dz, 0.01);
  const toldoC = canvas(128, 128), tg = toldoC.getContext('2d'); for (let i = 0; i < 8; i++) { tg.fillStyle = i % 2 ? '#f4ead2' : '#d0583a'; tg.fillRect(i * 16, 0, 16, 128); }
  add(scene, new THREE.Mesh(box(2.4, 0.06, 1.4), toon('#ffffff', { map: tex(toldoC) })), CID - 4.5, 2.12, -5.4, 0.02).rotation.x = 0.12;
  add(scene, new THREE.Mesh(box(2.0, 0.7, 0.9), toon('#9a6a3e')), CID - 4.5, 0.35, -5.4, 0.02);
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(esfera(0.11, 8, 6), toon(['#e85a3a', '#f2c230', '#7ab840'][i % 3])), CID - 5.2 + (i % 5) * 0.32, 0.78, -5.6 + Math.floor(i / 5) * 0.35, 0.01);
  // jarros junto do muro
  for (const [x, z] of [[4.0, -6.6], [4.6, -6.7], [-3.4, -6.6]]) add(scene, new THREE.Mesh(cil(0.22, 0.16, 0.6, 10), toon('#c07a4a')), CID + x, 0.3, z, 0.02);
  palmeira(CID + 4.6, -5.4, 3.8); palmeira(CID - 6.2, -6.0, 3.4);
}

// ═════════ O VAZIO DO COMEÇO (x = 200): sem chão; depois o chão cresce dos pés dela, o pó, o abismo, as fontes, as águas fundas, a linha do horizonte, as nuvens ═════════
const VAZ = 200;
const CHAO_V = add(scene, new THREE.Mesh(new THREE.CircleGeometry(18, 64), toon('#ffffff', { map: chaoTx('#b89a68', 12) })), VAZ, 0.0, 0, 0); CHAO_V.rotation.x = -Math.PI / 2;
const FUNDO = add(scene, new THREE.Mesh(box(700, 0.05, 420), toon('#26346e')), VAZ, -0.45, -170, 0);           // as águas fundas (depois do horizonte)
const LINHA = add(scene, new THREE.Mesh(box(1, 2.5, 0.5), new THREE.MeshBasicMaterial({ color: '#ffd86a', fog: false })), VAZ, 0, -150, 0);   // a linha do horizonte (riscada)
const HOLE = (() => { const c = canvas(512, 256), g = c.getContext('2d');
  const gr = g.createRadialGradient(256, 128, 10, 256, 128, 250); gr.addColorStop(0, '#0c0618'); gr.addColorStop(0.55, '#1c1230'); gr.addColorStop(0.8, '#3a2a3a'); gr.addColorStop(0.92, '#6a5038'); gr.addColorStop(1, 'rgba(106,80,56,0)');
  g.fillStyle = gr; g.save(); g.scale(1, 0.5); g.beginPath(); g.arc(256, 256, 250, 0, 7); g.restore(); g.fill();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.6), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; scene.add(m); return m; })();
const HOLE_P = V3(VAZ - 1.55, 0.02, -0.6);   // o abismo inteiro fica DENTRO do chão já espalhado (raio ≥ 3,7 m em 9,3 s)
const BORDA = Array.from({ length: 9 }, (_, i) => { const a = i / 9 * Math.PI * 2, m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), toon('#8a7258')), 0, 0, 0, 0.02); m.userData.a = a; return m; });
function abismo(k) { HOLE.visible = k > 0.01; HOLE.position.copy(HOLE_P); HOLE.scale.set(Math.max(0.01, k), Math.max(0.01, 0.35 + 0.65 * k), 1);
  BORDA.forEach(m => { m.visible = k > 0.01; m.position.set(HOLE_P.x + Math.cos(m.userData.a) * 1.55 * k, 0.08, HOLE_P.z + Math.sin(m.userData.a) * 0.75 * (0.35 + 0.65 * k)); m.scale.setScalar(0.5 + 0.5 * k); }); }
// as fontes de água: coluna que sobe do chão, poça e gotas em volta do alto
const FONTES = [[VAZ + 1.9, -1.9, 0], [VAZ - 0.6, -3.2, 0.25], [VAZ + 3.4, -3.6, 0.5]].map(([x, z, d]) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  const col = add(g, new THREE.Mesh(cil(0.1, 0.16, 1, 12).translate(0, 0.5, 0), toon('#a8e2ff')), 0, 0, 0, 0.015);
  const coroa = new THREE.Group(); g.add(coroa);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(coroa, new THREE.Mesh(esfera(0.11, 10, 8), toon('#eefaff')), Math.cos(a) * 0.14, 0.02, Math.sin(a) * 0.14, 0.012); }
  add(coroa, new THREE.Mesh(esfera(0.13, 10, 8), toon('#ffffff')), 0, 0.12, 0, 0.012);
  const poca = add(g, new THREE.Mesh(new THREE.CircleGeometry(0.75, 28), toon('#5ab0e8')), 0, 0.02, 0, 0); poca.rotation.x = -Math.PI / 2;
  const gotas = Array.from({ length: 10 }, () => add(scene, new THREE.Mesh(esfera(0.055, 8, 6), toon('#d8f2ff')), 0, 0, 0, 0));
  return { g, col, coroa, poca, gotas, x, z, d }; });
function fontes(t, kf) { FONTES.forEach(F => { const k = clamp(kf(F.d)); F.g.visible = k > 0.01; const h = Math.max(0.01, 1.15 * sm(k) * (1 + 0.05 * Math.sin(t * 9 + F.d * 7)));
  F.col.scale.set(1, h, 1); F.poca.scale.setScalar(Math.max(0.01, sm(k))); F.coroa.position.y = h; F.coroa.scale.setScalar(Math.max(0.01, sm(k)));
  F.gotas.forEach((m, i) => { m.visible = k > 0.3; const f = (t * 1.1 + i / 10) % 1, a = i / 10 * Math.PI * 2 + F.d;   // gotas em arco: sobem da coroa e caem na poça
    m.position.set(F.x + Math.cos(a) * 0.6 * f, h * (1 - f * f) + 0.35 * Math.sin(Math.PI * f) + 0.05, F.z + Math.sin(a) * 0.35 * f); }); }); }
// o pó (grãozinhos dourados que giram em volta dos pés e assentam no chão)
const PO = Array.from({ length: 30 }, () => add(scene, new THREE.Mesh(esfera(0.042, 8, 6), toon('#f2c868', { emissive: new THREE.Color('#a87020'), emissiveIntensity: 0.4 })), 0, 0, 0, 0));
function po(t, x, z, k, assenta) { PO.forEach((m, i) => { m.visible = k > 0.01; const a = i / 30 * Math.PI * 2 + t * (1.1 + rnd(i) * 0.6), r = 0.42 + rnd(i * 3) * 0.75;
  const y = lerp(0.12 + 0.45 * rnd(i * 5) + 0.06 * Math.sin(t * 3 + i), 0.03, assenta); m.position.set(x + Math.cos(a) * r, y, z + Math.sin(a) * r * 0.6 + 0.2); m.scale.setScalar(Math.max(0.01, k)); }); }
// as nuvens que Deus vai pondo no alto (crescem, nunca fade)
const NUV_V = [[VAZ - 5.5, 8.6, -20, 1.0], [VAZ + 1.5, 10.6, -24, 1.25], [VAZ + 7.5, 8.2, -19, 0.9]].map(([x, y, z, s]) => { const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  for (const [dx, dy, r] of [[0, 0, 1.6], [1.5, -0.25, 1.2], [-1.5, -0.3, 1.15], [0.5, 0.75, 1.1], [-0.6, 0.6, 1.0]]) add(g, new THREE.Mesh(esfera(r * s, 16, 12), toon('#ffffff', { fog: false })), dx * s, dy * s, 0, 0.1).scale.set(1.2, 0.75, 0.8);
  return g; });
function nuvensV(kf) { NUV_V.forEach((g, i) => { const k = clamp(kf(i)); g.visible = k > 0.01; g.scale.setScalar(Math.max(0.01, 0.15 + 0.85 * sm(k))); }); }

// ═════════ O MAR (x = 400): o penhasco com as rochas que sobem da água; a praia (x = 440) com a linha dourada na areia e a onda que para ═════════
const MAR = 400, BEA = 460;
const ROCHAS = [];
{
  add(scene, new THREE.Mesh(box(56, 0.05, 80), toon('#3a8ac8')), MAR, 0.0, 30, 0);
  for (let i = 0; i < 14; i++) add(scene, new THREE.Mesh(box(0.06, 0.02, 1.5 + rnd(i) * 2), new THREE.MeshBasicMaterial({ color: '#e8f6ff' })), MAR - 14 + i * 2.1, 0.04, 6 + rnd(i * 5) * 14, 0).rotation.y = Math.PI / 2;
  add(scene, new THREE.Mesh(box(16, 3, 8), toon('#a8906e')), MAR, 1.5, -4, 0.05);
  add(scene, new THREE.Mesh(box(16.2, 0.12, 8.2), toon('#7ab850')), MAR, 3.04, -4, 0.02);
  add(scene, new THREE.Mesh(box(60, 0.06, 40), toon('#7ab850')), MAR, 3.0, -28, 0);
  for (const [x, z] of [[-5, -5], [5.5, -6], [-2.5, -7]]) arvore(scene, MAR + x, z, 2.2).position.y = 3.05;
  for (const [x, z, s] of [[-2.3, 1.3, 1.0], [-1.2, 2.5, 0.8], [0.0, 1.25, 0.95], [1.2, 2.45, 0.85], [2.3, 1.3, 1.0], [-2.1, 3.6, 0.7], [2.1, 3.7, 0.7]]) {
    const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 0).translate(0, 0.75, 0), toon('#9a8268')), MAR + x, 0, z, 0.04); m.userData.s = s; ROCHAS.push(m);
    const e = add(scene, new THREE.Mesh(new THREE.RingGeometry(0.62 * s, 0.85 * s, 20), new THREE.MeshBasicMaterial({ color: '#f2fbff' })), MAR + x, 0.05, z, 0); e.rotation.x = -Math.PI / 2; m.userData.espuma = e; }
}
function rochas(kf) { ROCHAS.forEach((m, i) => { const k = clamp(kf(i)), s = m.userData.s; m.visible = k > 0.01; m.userData.espuma.visible = k > 0.01; m.scale.set(s * 0.85, Math.max(0.01, 0.8 * s * sm(k)), s * 0.85); }); }
const ONDA = new THREE.Group(); scene.add(ONDA);
let ONDA_FOLHA, ONDA_ESP, LINHA_AREIA;
{
  add(scene, new THREE.Mesh(box(50, 0.1, 22), toon('#ffffff', { map: chaoTx('#ecd8a4', 14) })), BEA, -0.05, 10.5, 0);
  add(scene, new THREE.Mesh(box(80, 0.05, 90), toon('#3a8ac8')), BEA, -0.01, -45, 0);
  for (let i = 0; i < 10; i++) add(scene, new THREE.Mesh(box(1.8 + rnd(i) * 2, 0.02, 0.07), new THREE.MeshBasicMaterial({ color: '#e8f6ff' })), BEA - 12 + i * 2.7, 0.03, -4 - rnd(i * 5) * 12, 0);
  ONDA_FOLHA = add(ONDA, new THREE.Mesh(new THREE.PlaneGeometry(10, 1).translate(0, 0.5, 0), toon('#6cc6f2', { side: THREE.DoubleSide })), 0, 0.04, 0, 0); ONDA_FOLHA.rotation.x = Math.PI / 2;   // +y local → +z: do mar até a frente da onda
  ONDA_ESP = new THREE.Group(); ONDA.add(ONDA_ESP);   // a frente da onda: crista azul arredondada com a espuma branca na ponta (não um bloco)
  add(ONDA_ESP, new THREE.Mesh(cil(0.2, 0.2, 10, 14), toon('#4aa8e0')), 0, 0.12, -0.2, 0.015).rotation.z = Math.PI / 2;
  add(ONDA_ESP, new THREE.Mesh(cil(0.15, 0.15, 10, 14), toon('#ffffff')), 0, 0.14, 0.05, 0.015).rotation.z = Math.PI / 2;
  ONDA_ESP.scale.y = 0.4;   // rolo achatado (lâmina de água, não cano)
  for (let i = 0; i < 20; i++) add(ONDA_ESP, new THREE.Mesh(esfera(0.09 + rnd(i) * 0.05, 8, 6), toon('#ffffff')), -4.8 + i * 0.5, 0.26, 0.04 + rnd(i * 3) * 0.06, 0.01);
  ONDA.position.set(BEA + 1.5, 0.012, -0.5);   // de BEA−3,5 (sai pela borda de baixo do quadro lateral) até BEA+6,5
  LINHA_AREIA = add(scene, new THREE.Mesh(box(1, 0.03, 0.16), new THREE.MeshBasicMaterial({ color: '#ffcc30', fog: false })), BEA, 0.02, 1.75, 0);
  for (const [x, z] of [[-6, 6], [8, 7.5], [-9, 9]]) palmeira(BEA + x, z, 3.4);
}
const PEDRA_FLOR = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.34, 0).translate(0, 0.3, 0), toon('#a8a098')), BEA + 2.35, 0, 3.0, 0.02);
PEDRA_FLOR.scale.set(1, 1.05, 0.9);
// a onda: frente em z = -0,5 + len; a linha dourada é riscada da esquerda para a direita (k)
// o respingo quando a onda bate na linha e para: gotas sobem da linha e caem (sempre longe do rosto dela)
const RESP = Array.from({ length: 12 }, () => add(scene, new THREE.Mesh(esfera(0.05, 8, 6), toon('#f2fbff')), 0, 0, 0, 0));
function respingo(t, t0) { const f = (t - t0) / 0.7; RESP.forEach((m, i) => { m.visible = f > 0 && f < 1; if (!m.visible) return; const x = BEA - 0.8 + i * 0.55 + rnd(i) * 0.2;
  m.position.set(x, 0.15 + 0.7 * (0.6 + 0.4 * rnd(i * 3)) * Math.sin(Math.PI * f), 1.62 + 0.1 * f); }); }
function onda(len) { ONDA.visible = true; ONDA_FOLHA.scale.set(1, Math.max(0.01, len), 1); ONDA_ESP.position.z = len; }
function linhaAreia(k) { LINHA_AREIA.visible = k > 0.01; LINHA_AREIA.scale.set(Math.max(0.01, 7 * k), 1, 1); LINHA_AREIA.position.x = BEA - 1 + 3.5 * k; }

// ═════════ OS MONTES (x = 600): campo que vai ganhando o monte, as colinas, as árvores, o rio, as flores, os bichos e a família ═════════
const MON = 600;
const MONTANHA = new THREE.Group(); MONTANHA.position.set(MON - 2.5, 0, -19); scene.add(MONTANHA);
add(MONTANHA, new THREE.Mesh(new THREE.ConeGeometry(8, 11, 8).translate(0, 5.5, 0), toon('#8a80a8')), 0, 0, 0, 0.1);
add(MONTANHA, new THREE.Mesh(new THREE.ConeGeometry(2.6, 3.6, 8).translate(0, 1.8, 0), toon('#ffffff')), 0, 7.45, 0, 0.06);
const COLINAS = [[MON - 10, -11, 4.6], [MON + 9.5, -12, 5.2], [MON + 3.2, -7, 2.2], [MON - 3.2, -7, 2.2]].map(([x, z, r]) => {
  const m = add(scene, new THREE.Mesh(new THREE.SphereGeometry(r, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon('#68ac48')), x, 0, z, 0.05); return m; });
const ARVORES = [[-4.6, -3.8, 2.4], [-5.8, -9.0, 2.6], [3.6, -3.2, 2.3], [6.4, -4.8, 2.7], [-7.2, -1.4, 2.4], [7.6, -1.2, 2.2], [-1.2, -10.5, 2.8], [0.4, -9.6, 2.5], [-9.2, -5.6, 2.6], [10.2, -6.8, 2.6]]
  .map(([x, z, h], i) => arvore(scene, MON + x, z, h, ['#4f9a3a', '#5aa844', '#468a34'][i % 3]));
const FRUTAS = [];
for (const i of [0, 2, 3]) for (let k = 0; k < 4; k++) { const A = ARVORES[i], h = 2.4; const m = add(scene, new THREE.Mesh(esfera(0.11, 8, 6), toon('#e84a3a')), A.position.x + (k - 1.5) * 0.32, h * 0.62 + (k % 2) * 0.32, A.position.z + 0.55, 0.015); FRUTAS.push(m); }
const RIO = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1).translate(0, -0.5, 0), toon('#4aa0dc')), MON + 6.8, 0.04, -3.2, 0); RIO.rotation.set(-Math.PI / 2, 0, 0.35);
const FLORES = [];
for (let i = 0; i < 46; i++) { const x = MON + (rnd(i * 3.3) - 0.5) * 18, z = -9 + rnd(i * 7.1) * 11;
  if (Math.abs(x - MON) < 1.4 && z > -1.2) continue;
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  add(g, new THREE.Mesh(cil(0.012, 0.012, 0.22, 4), toon('#3a8a2a')), 0, 0.11, 0, 0);
  add(g, new THREE.Mesh(esfera(0.08, 8, 6), toon(['#ffffff', '#f2d040', '#e88aa8', '#b8a0e8'][i % 4])), 0, 0.24, 0, 0.012); g.userData.s = rnd(i * 5.5); FLORES.push(g); }
add(scene, new THREE.Mesh(box(160, 0.06, 120), toon('#ffffff', { map: chaoTx('#86c05a', 30) })), MON, 0.0, -20, 0);
add(scene, new THREE.Mesh(box(1.6, 0.03, 40), toon('#d8c08c')), MON - 1.0, 0.035, 2.0, 0).rotation.y = Math.PI / 2;   // a trilha (atravessa da esquerda para a direita)
// a vilazinha (para onde a família vai)
for (const [x, z] of [[5.5, 2.6], [7.8, 1.2]]) { add(scene, new THREE.Mesh(box(2.2, 1.9, 2.0), toon('#ffffff', { map: paredeTx('#ecdcbc', 1) })), MON + x, 0.95, z - 4.2, 0.04); add(scene, new THREE.Mesh(box(2.4, 0.15, 2.2), toon('#b89a70')), MON + x, 1.97, z - 4.2, 0.02); }
// os bichos (cartões de bicho, de 041/058)
const BICHOS = [['coelho', 0], ['coelho', 1], ['ave1', 2], ['ave2', 3], ['tartaruga', 4]].map(([k, i]) => {
  const d = BICHOS_DEF[k], geo = new THREE.PlaneGeometry(d.w * 1.1, d.h * 1.1); geo.translate(0, d.h * 0.55, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex(d.cv), transparent: true, alphaTest: 0.05, side: THREE.DoubleSide })); scene.add(m); return { k, i, m }; });
function bicho(i, x, y, z, flip = false, hop = 0) { const b = BICHOS[i]; b.m.visible = true; b.m.position.set(x, y + hop, z); b.m.rotation.set(0, Math.atan2(cam.position.x - x, cam.position.z - z), 0); b.m.scale.set(flip ? -1 : 1, 1, 1); }
// estado do lugar (puro de t): monte, colinas, árvores, rio, flores, frutas
function montes(t) {
  const km = ease(t, 33.5, 34.45); MONTANHA.visible = km > 0.01; MONTANHA.scale.set(lerp(0.35, 1, km), Math.max(0.01, km), lerp(0.35, 1, km));
  COLINAS.forEach((m, i) => { const k = ease(t, 34.75 + i * 0.12, 35.3 + i * 0.12); m.visible = k > 0.01; m.scale.set(lerp(0.5, 1, k), Math.max(0.01, k), lerp(0.5, 1, k)); });
  ARVORES.forEach((g, i) => { const k = ease(t, 35.9 + i * 0.11, 36.4 + i * 0.11); g.visible = k > 0.01; g.scale.setScalar(Math.max(0.01, k)); });
  const kr = ease(t, 36.3, 37.3); RIO.visible = kr > 0.01; RIO.scale.set(1, Math.max(0.01, 16 * kr), 1);
  FLORES.forEach(g => { const k = ease(t, 37.2 + g.userData.s * 0.7, 37.5 + g.userData.s * 0.7); g.visible = k > 0.01; g.scale.setScalar(Math.max(0.01, k)); });
  FRUTAS.forEach((m, i) => { const k = ease(t, 48.6 + i * 0.06, 49.0 + i * 0.06); m.visible = k > 0.01; m.scale.setScalar(Math.max(0.01, k)); });
}

// ═════════ A LUZ DO COMEÇO (x = -200): vazio estrelado com a luz de Deus no alto; a semente de luz que vira flor ═════════
const LUZ = -200;
// a semente e a flor (o "primeiro sinal de vida"): base em P (o ponto entre as mãos); kb = broto (caule + folhas), kf = flor aberta
const FLOR = new THREE.Group(); scene.add(FLOR);
const SEMENTE = add(FLOR, new THREE.Mesh(esfera(0.025, 12, 8), toon('#b8dc70', { emissive: new THREE.Color('#6a9a20'), emissiveIntensity: 0.5 })), 0, 0.03, 0, 0.008);
const CAULE = add(FLOR, new THREE.Mesh(cil(0.011, 0.014, 0.17, 6).translate(0, 0.085, 0), toon('#4a9a34')), 0, 0.03, 0, 0.006);
const FOLHAS = [-1, 1].map(s => { const m = add(FLOR, new THREE.Mesh(esfera(0.045, 10, 6), toon('#5ab040')), s * 0.04, 0.1, 0, 0.006); m.scale.set(1.3, 0.45, 0.6); m.rotation.z = s * 0.5; return m; });
const BOTAO = new THREE.Group(); BOTAO.position.set(0, 0.2, 0.01); FLOR.add(BOTAO);
for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const m = add(BOTAO, new THREE.Mesh(esfera(0.04, 10, 8), toon('#ffffff')), Math.cos(a) * 0.045, Math.sin(a) * 0.045, 0, 0.006); m.scale.set(1.1, 0.75, 0.4); m.rotation.z = a; }
add(BOTAO, new THREE.Mesh(esfera(0.03, 10, 8), toon('#ffcc30')), 0, 0, 0.012, 0.006);
function flor(P, kb, kf, s = 1) { FLOR.visible = true; FLOR.position.copy(P); FLOR.quaternion.copy(cam.quaternion); FLOR.scale.setScalar(s);
  CAULE.scale.set(1, Math.max(0.01, kb), 1); FOLHAS.forEach(m => { m.visible = kb > 0.5; });
  BOTAO.position.y = 0.03 + 0.17 * kb; BOTAO.scale.setScalar(Math.max(0.01, 0.35 + 0.65 * kf)); BOTAO.visible = kb > 0.2; SEMENTE.visible = kb < 0.25; }
const florTopo = () => FLOR.localToWorld(V3(0, BOTAO.position.y, 0));

// ——— personagens ———
const ELENCO = {
  sab: { pele: '#e8bc94', manto: '#fbf4e2', bordado: '#e2b444', faixa: '#ecc860', cabelo: '#6a4228', estilo: 'longo', cilios: true, guirlanda: true },   // a Sabedoria (personagem, não Deus)
  h1: { pele: '#c99a72', manto: '#8a6a44', faixa: '#5a3a22', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  h2: { pele: '#e2b98f', manto: '#6a7a8a', faixa: '#3a3a3a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a', turbante: '#d8c8a0', turbante2: '#8a6a44' },
  m1: { pele: '#e2b48c', manto: '#3f8a86', barra: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#a8d0c8', cilios: true },
  m2: { pele: '#c99a72', manto: '#c0483a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#efe0bc', cilios: true },
  velho: { pele: '#d9a87e', manto: '#7a6a5a', faixa: '#4a3a2a', cabelo: '#d8d4cc', estilo: 'careca', barba: '#ece8e0', rugas: true },
  velha: { pele: '#e2b98f', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#d8d4cc', estilo: 'longo', capuz: '#d8d0e0', cilios: true, rugas: true },
  menino: { pele: '#d9a87e', manto: '#5aa84a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto' },
  menina: { pele: '#e2b48c', manto: '#e8803a', barra: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', cilios: true },
  menino2: { pele: '#c99a72', manto: '#3a7ac8', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto' },
  menina2: { pele: '#d9a87e', manto: '#9a5ac0', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
  pai: { pele: '#d0a07a', manto: '#b0703a', faixa: '#5a3a22', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  mae: { pele: '#e8c09a', manto: '#5a7ac0', barra: '#f2e6c8', cabelo: '#3a2418', estilo: 'longo', capuz: '#f0e4c4', cilios: true },
  fil1: { pele: '#d0a07a', manto: '#e0c040', faixa: '#7a5a2a', cabelo: '#3a2418', estilo: 'curto' },
  fil2: { pele: '#e8c09a', manto: '#e07090', barra: '#f2e6c8', cabelo: '#3a2418', estilo: 'longo', cilios: true },
};
const HD = { sab: 2.4, menina: 1.8, menino: 1.5, menina2: 1.5 };
const ESC = { menino: 0.72, menina: 0.72, menino2: 0.72, menina2: 0.72, fil1: 0.7, fil2: 0.66 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.3, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function pessoa(k, x, z, p, luzc, y = 0) {
  if (window.TESTE_MAO && k === 'sab') p = { ...p, ...ik(1, window.TESTE_MAO.u, window.TESTE_MAO.v) };   // [teste da AUDIT] mão forçada
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, ch: 0, e: p.e, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0, p };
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
const maoAte = (k, side, Wp, desc = 0) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v - desc); };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };                 // mãos juntas na frente
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };                     // mãos postas
const PEITO2 = { ...ik(-1, 272, 560), ...ik(1, 328, 560) };                          // as duas mãos no peito
const PEITO = { armL: 0.3, bendL: -0.3, ...ik(1, 322, 540) };                        // mão direita no peito
const PEITO_ALTO = { armL: 0.3, bendL: -0.3, ...ik(1, 322, 490) };                   // [rev 7] mão no alto do peito (v ≈ 490)
const BARRIGA = { ...ik(-1, 262, 650), ...ik(1, 338, 650) };                         // mãos na barriga (fome)
const NAO = { ...ik(-1, 236, 545), ...ik(1, 364, 545), palmas: true };              // [038] "não": as duas palmas à frente do peito, abaixo do ombro
const PEDE = { ...ik(-1, 200, 520), ...ik(1, 400, 520), palmas: true };              // [rev 11] palmas abertas à frente do peito (não parece mão na cintura)
const ESPANTO = { ...ik(-1, 200, 520), ...ik(1, 400, 520), palmas: true };          // [rev 11] maravilha: palmas abertas à frente do peito (longe da cabeça)
const CONVIDA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 480, 600), palmas: 'd' };      // palma direita aberta apontando o caminho (convite)
const respira = (t, s) => ({ bob: Math.sin(t * 1.6 + s) * 0.004 });
const nega = (t, a, b, amp = 15) => (t > a && t < b) ? Math.sin((t - a) * 17) * amp * Math.sin(Math.PI * (t - a) / (b - a)) : 0;
const B = (t, s) => blinkAt(t, s);
// luz quente ATRÁS do peito de alguém (lições 045/046): sai pelas bordas do corpo, nunca por cima do rosto
function glowPeito(k, o, s = 1.6, v = 600) { if (o <= 0.001) return; const P = poseCartao(k, 300, v), sc = cards[k].m.scale.x, back = V3(0, 0, -1).applyQuaternion(cam.quaternion);
  glow(P.x + back.x * 0.12, P.y, P.z + back.z * 0.12, s * sc, o, s * sc * 1.05); }

// ——— câmera e luz ———
let _alvo = V3(0, 0, 0);
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }

const AMB = {
  vazio: { top: '#1a1636', hor: '#352a58', hs: '#ece4ff', hg: '#4a4068', hi: 1.45, kc: '#fff2e0', ki: 1.2, luz: '#ffffff', fog: '#2a2448' },
  dia: { top: '#4a8ee0', hor: '#d8eaf6', hs: '#fff6e8', hg: '#8a7a60', hi: 2.0, kc: '#fff2dc', ki: 1.4, luz: '#ffffff', fog: '#dce8f0' },
  alva: { top: '#8a86d8', hor: '#ffd8e6', hs: '#fff0d8', hg: '#8a7058', hi: 2.0, kc: '#ffd8a0', ki: 1.4, luz: '#fff4e6', fog: '#f4d4b0' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  return m(a.luz, b?.luz);
}

// ——— poses próprias ———
const CONCHA = { ...ik(-1, 272, 610), ...ik(1, 328, 610) };                          // mãos em concha na frente (segurando a semente)
const MAOS_PEITO = { ...ik(-1, 284, 565), ...ik(1, 316, 565) };                      // mãos juntas no peito (encantada)
const BRACOS = { ...ik(-1, 30, 360), ...ik(1, 570, 360), palmas: true };            // braços erguidos de alegria (mãos LONGE da cabeça)
const ABERTOS = { ...ik(-1, 80, 640), ...ik(1, 520, 640), palmas: true };           // braços abertos (acolhe, "qualquer coisa")
const APONTA_E = { ...ik(-1, 50, 560), armR: 0.3, bendR: -0.3, dedoE: true };          // aponta para a esquerda (horizonte)
const APONTA_CIMA_E = { ...ik(-1, 40, 470), armR: 0.3, bendR: -0.3, dedoE: true };    // aponta para o alto, à esquerda (nuvens)
const APONTA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 500, 470), dedo: true };           // aponta para a direita (colinas)
const palmasBate = (t, a, f = 2.6) => { const s = t > a ? Math.abs(Math.sin((t - a) * Math.PI * f)) : 1; return { ...ik(-1, 300 - 14 - 40 * s, 560), ...ik(1, 300 + 14 + 40 * s, 560) }; };   // bater palmas
// [lição 039] alvo do ik com o cartão inclinado: leva o ponto desenhado (já girado pelo lean) de volta para o desenho sem lean
const semLean = ([u, v], lean) => { const a = -lean * Math.PI / 180, du = u - 300, dv = v - 975; return [300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)]; };
const maoAteL = (k, side, Wp, lean = 0) => { const [u, v] = semLean(paraCartao(k, Wp), lean); return ik(side, u, v); };
// a túnica clara e luminosa: brilho quente ATRÁS do corpo (nunca no cartão, nunca sobre o rosto)
const luzSab = (o = 0.35, s = 1.8) => glowPeito('sab', o, s, 640);

// ——— a praça: o povo (antes do chamado: espalhado; depois: perto dela) ———
const PRACA = { velho: [-2.5, -4.2], m2: [-1.4, -4.2], h2: [1.3, -4.2], velha: [2.5, -4.2], h1: [-2.0, -2.6], menino2: [-1.1, -2.6], menina2: [1.2, -2.6], m1: [2.1, -2.6], menino: [-1.7, -1.2], menina: [1.7, -1.2] };
const JUNTOS = { velho: [-1.5, -3.0], m2: [-1.05, -3.6], h2: [0.55, -3.2], velha: [2.6, -3.0], menino2: [-1.2, -1.6], menina2: [1.25, -1.6] };
const RODA = { h1: [-1.6, -5.0], h2: [1.6, -5.0], m2: [-1.15, -3.0], m1: [1.15, -3.0], menina2: [-0.95, -1.5], menino2: [0.95, -1.5] };   // [060 revisão] a roda cabe inteira no quadro final do plano 26
// op.amostras(u): põe a câmera do plano no ponto u (0..1) do movimento — quem ficaria cortado na borda em QUALQUER ponto, ou cruzaria a borda, sai do plano inteiro;
// op.tapa + op.sabPos: quem ficaria parcialmente atrás da Sabedoria (meia figura) também sai do plano
function povo(t, L, POS, sabX, modo = 'ouve', op = {}) {
  const us = op.amostras ? [0, 0.25, 0.5, 0.75, 1] : [null], fora = new Set();
  for (const u of us) { if (u !== null) op.amostras(u);
    let sl = null, sr = null, sd = 0;
    if (op.tapa) { const [sx, sz] = op.sabPos, a = Math.atan2(cam.position.x - sx, cam.position.z - sz), ax = Math.cos(a), az = -Math.sin(a);
      sl = proj(sx - 0.35 * ax, 1.2, sz - 0.35 * az)[0]; sr = proj(sx + 0.35 * ax, 1.2, sz + 0.35 * az)[0]; [sl, sr] = [Math.min(sl, sr), Math.max(sl, sr)]; sd = cam.position.distanceTo(V3(sx, 0, sz)); }
    for (const [k, [x, z]] of Object.entries(POS)) { const sc = ESC[k] || 1, a = Math.atan2(cam.position.x - x, cam.position.z - z), ax = Math.cos(a), az = -Math.sin(a);
      const xs = [-1, 1].map(sd2 => proj(x + sd2 * 0.45 * sc * ax, 1.0 * sc, z + sd2 * 0.45 * sc * az)[0]), lo = Math.min(...xs), hi = Math.max(...xs);
      const dentro = lo > -1 && hi < 1, foraQ = hi < -1 || lo > 1;
      if (!dentro && !foraQ) fora.add(k);
      if (us.length > 1) { const tag = dentro ? 'd' : 'f'; (povo._v ||= {}); if (u === 0) povo._v[k] = tag; else if (povo._v[k] !== tag) fora.add(k); }
      if (sl !== null && cam.position.distanceTo(V3(x, 0, z)) > sd) { const fs = [-1, 1].map(q => proj(x + q * 0.25 * sc * ax, 1.45 * sc, z + q * 0.25 * sc * az)[0]); if (Math.max(...fs) > sl && Math.min(...fs) < sr) fora.add(k); } } }
  Object.entries(POS).forEach(([k, [x, z]], i) => { if (fora.has(k)) return; const olha = clamp((sabX - x) * 0.9, -0.9, 0.9);
    const e = modo === 'conversa' ? (i % 3 === 0 ? fala(t, 0, 99, 'falaFeliz', 'alegre') : 'alegre') : modo === 'espanto' ? (i % 2 ? 'surprised' : 'alegre') : 'alegre';
    pessoa(k, x, z, { e, blink: B(t, i + 20), look: modo === 'conversa' ? (i % 2 ? 0.7 : -0.7) : olha, ...(i % 4 === 1 ? MAOS : SOLTO), ...respira(t, i) }, L); });
}

// ——— frases e quem cada uma cita ([052] quem a frase cita entra no _foco) ———
const CITA = [
  [1.04, 3.05, ['sab']],      // "a Sabedoria chega e solta:"
  [3.12, 12.70, ['sab']],     // "eu existo desde antes de qualquer coisa, juro… antes do chão, do pó, dos abismos e das fontes de água"
  [12.76, 15.22, ['sab']],    // "ela fala que, quando Deus tava montando o céu"
  [17.68, 20.25, ['sab']],    // "ela já tava lá, assistindo de pertinho"
  [28.96, 33.30, ['sab']],    // "ela tava junto, tipo arquiteta, acompanhando cada detalhe"
  [38.16, 43.05, ['sab']],    // "ela já tinha sido gerada, como se fosse a primeira ideia viva de tudo"
  [43.12, 49.75, ['sab']],    // "aí ela descreve que era a alegria diária de Deus, sempre ali, celebrando…"
  [52.56, 56.40, ['sab']],    // "ela diz que achou prazer justamente ali, no meio de pessoas"
];

// ═════════ conferência (AUDIT de 058-visao-jope) + [054] regra de partículas REFEITA em NDC (o y cresce PARA CIMA) ═════════
let _luzPermitida = false;
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _parts = [], _t = 0;
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const projV = P => proj(P.x, P.y, P.z);
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function altObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z)[1]; y0 = Math.min(y0, p); y1 = Math.max(y1, p); } return (y1 - y0) / 2; }
// [054] caixa do rosto em NDC: do alto da cabeça (v 150) até ABAIXO da boca e da barba (v 480), largura da cabeça (u 150..450), com a pose real (lean, ajoelhado)
// Em NDC o y CRESCE PARA CIMA: y1 = topo (o maior), y0 = queixo/barba (o menor).
function caixaRosto(k) { const c = [[150, 150], [450, 150], [150, 480], [450, 480]].map(([u, v]) => projV(poseCartao(k, u, v)));
  return { x0: Math.min(...c.map(p => p[0])), x1: Math.max(...c.map(p => p[0])), y0: Math.min(...c.map(p => p[1])), y1: Math.max(...c.map(p => p[1])) }; }
// teste da regra: window.TESTE_PART = { k, u, v } põe uma bolinha no ponto (u, v) do cartão de k, 5 cm à frente dele
const TESTE = add(scene, new THREE.Mesh(esfera(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: '#ff00ff' })), 0, 0, 0, 0); TESTE.visible = false;
function auditoria() {
  const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora'];
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, prot: _prot || _foco[0] || null, elenco: vis.map(([k]) => k).sort().join(','),
    fechados: vis.filter(([k]) => FECHA.includes((_pose[k] || {}).e)).map(([k]) => k),
    andando: Object.fromEntries(vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => [k, c.m.position.x])),
    cima: Object.fromEntries(_cima.map(k => [k, cards[k].m.visible ? (_pose[k] || {}).cima || 0 : -1])), caixas: [], particulas: [] };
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
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, op: m.material.opacity, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    // [054] partículas em NDC: dentro da caixa do rosto (topo → abaixo da barba) e na frente do cartão = ERRO; acima do topo (até +0,5 m) = ERRO
    const R0 = caixaRosto(k), yAcima = projV(V3(T.x, T.y + 0.5 * s, T.z))[1];
    for (const [nome, o] of _parts) { if (!visivel(o) || (o.material && o.material.opacity < 0.05)) continue;
      const Q = o.getWorldPosition(new THREE.Vector3()), q = projV(Q), dq = cam.position.distanceTo(Q);
      if (q[2] > 1 || q[0] < R0.x0 || q[0] > R0.x1) continue;
      if (q[1] > R0.y0 && q[1] < R0.y1 && dq < dF + 0.05) res.particulas.push(`partícula (${nome}) no rosto de ${k}`);
      else if (q[1] >= R0.y1 && q[1] < yAcima && dq < dF + 0.5) res.particulas.push(`partícula (${nome}) acima da cabeça de ${k}`); }
  }
  res.particulas = [...new Set(res.particulas)];
  if (_obj) { res.objChave = { nome: _obj[0], alt: altObj(_obj[1]) }; if (_objMin && res.objChave.alt < _objMin) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} com ${(res.objChave.alt * 100).toFixed(0)}% < ${(_objMin * 100).toFixed(0)}% da altura`); }
  // [052] pose no chão sem ângulo de cima: ajoelhado > 0,5 com câmera y − alvo.y < 1,2 = ERRO
  for (const [k] of vis) { const aj = (_pose[k] || {}).aj || 0, dy = cam.position.y - _alvo.y;
    if (aj > 0.5 && dy < 1.2) res.caixas.push(`${k} AJOELHADO (${aj.toFixed(2)}) com câmera baixa: y − alvo.y = ${dy.toFixed(2)} < 1,2`); }
  // [060 revisão · nova] disco de luz (SOL) visível e projetado DENTRO do quadro com céu de dia = ERRO (parece o sol);
  // a fonte do halo dentro do quadro também é ERRO, salvo quando o plano permite (_luzPermitida: luz ao lado e atrás da cabeça, sem disco)
  { const top = skyMat.uniforms.top.value.clone().convertLinearToSRGB(), dia = 0.299 * top.r + 0.587 * top.g + 0.114 * top.b > 0.3;   // a cor do céu fica em espaço LINEAR: converter antes de medir
    const noQuadro = o => { const q = projV(o.position); return q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1; };
    if (dia && SOL.visible && SOL.material.opacity > 0.05 && noQuadro(SOL)) res.caixas.push('DISCO DE LUZ no quadro com céu de dia (parece o sol)');
    if (dia && SOL2.visible && SOL2.material.opacity > 0.05 && noQuadro(SOL2) && !_luzPermitida) res.caixas.push('fonte da luz de Deus dentro do quadro com céu de dia'); }
  // [060 revisão · nova] mão a menos de 80 px da cabeça (no desenho 600×1000) = ERRO (parece tchau ou coceira); exceto mão no peito ou na boca/queixo
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.p) continue; const p = po.p;
    if (p.maoBoca || p.maoQueixo || p.cheira || p.silencio || p.cochicha || p.orelha || p.cruza || p.maosChao || p.decreto || p.frutaBoca || p.beber || p.shofar) continue;
    const mao = (sx, side, a, b) => { const a1 = a * side, ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, a2 = a1 + b * side; return [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120]; };
    for (const [nome, [u, v]] of [['esquerda', mao(214, -1, p.armL ?? 0.2, p.bendL ?? 0.12)], ['direita', mao(386, 1, p.armR ?? 0.2, p.bendR ?? 0.12)]]) {
      if (v >= 470 && Math.abs(u - 300) <= 110) continue;   // mão no peito
      const d = (Math.hypot((u - 300) / 150, (v - 275) / 140) - 1) * 145;
      if (d < 80) res.caixas.push(`mão ${nome} de ${k} a ${Math.max(0, d).toFixed(0)} px da cabeça (< 80)`); } }
  // [052] quem a frase cita entra no _foco
  for (const [a, b, nomes] of CITA) if (_t >= a && _t < b) for (const k of nomes) if (!_foco.includes(k)) res.caixas.push(`${k} é citado na frase (${a.toFixed(2)}–${b.toFixed(2)}) e está fora do _foco`);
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

// ——— estado do vazio (puro de t): o chão, o abismo, as fontes, as águas fundas, a linha do horizonte, as nuvens ———
// o chão: o raio cresce em ritmo constante enquanto a borda está perto da câmera (0,3 → 6 m em 3,2 s) e depois corre até 18 m (brilho médio ≤ 30 em 0,5 s)
const kChao = t => (t < 7.4 ? 0 : t < 10.6 ? lerp(0.3, 6, (t - 7.4) / 3.2) : lerp(6, 18, ease(t, 10.6, 11.1))) / 18;
function vazio(t) {
  const kc = kChao(t); CHAO_V.visible = kc > 0.01; CHAO_V.scale.setScalar(Math.max(0.01, kc)); CHAO_V.material.color.set(mixc('#5a4a3a', '#ffffff', clamp((t - 7.4) / 5.3)));   // clareia devagar, em ritmo constante (brilho ≤ 30 em 0,5 s)
  abismo(ease(t, 9.5, 10.4));
  fontes(t, d => ease(t, 11.15 + d, 11.65 + d));
  FUNDO.visible = t >= 15.22;
  const kl = ease(t, 15.32, 16.4), Lh = 110 * kl; LINHA.visible = kl > 0.01; LINHA.scale.set(Math.max(0.01, Lh), 1, 1); LINHA.position.x = VAZ - 58 + Lh / 2;
  if (kl > 0.01 && kl < 0.999 && t < 17.65) glowB(VAZ - 58 + Lh, 0.2, -149, 9, 0.85);   // a ponta que risca
  nuvensV(i => ease(t, [22.08, 22.7, 23.25][i], [22.58, 23.2, 23.75][i]));
}
const kCeu = t => ease(t, 13.9, 17.4);           // o céu se monta devagar (brilho médio sobe ≤ 30 em 0,5 s)
const SRC_V = V3(VAZ - 1.5, 24, -10);             // [060 revisão] a luz de Deus no vazio: fonte ACIMA do quadro; desce numa coluna atrás dela

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.scale.setScalar(1); }
  for (const k in _pose) delete _pose[k];
  GLOWS.forEach(m => m.visible = false); GLOWS_B.forEach(m => m.visible = false); _gi = 0; _gb = 0;
  for (const o of [SOL, SOL2, FEIXE, DISCO, CHAO_V, FUNDO, LINHA, HOLE, FLOR, ONDA, LINHA_AREIA]) o.visible = false;
  BORDA.forEach(m => m.visible = false); FONTES.forEach(F => { F.g.visible = false; F.gotas.forEach(m => m.visible = false); }); PO.forEach(m => m.visible = false); NUV_V.forEach(g => g.visible = false);
  BICHOS.forEach(b => b.m.visible = false); RESP.forEach(m => m.visible = false); PEDRA_FLOR.visible = true;
  NUV_DECOR.visible = true; ESTR.material.opacity = 0; ESTR.visible = false;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _luzPed = null; _luzPermitida = false;
  _parts = [...RESP.map(m => ['respingo', m]), ...PO.map(m => ['pó', m]), ...FONTES.flatMap(F => F.gotas.map(m => ['gota', m]))];
  montes(t); rochas(i => ease(t, 24.0 + i * 0.17, 24.55 + i * 0.17));
  let L = ambiente(AMB.dia);
  const estrelas = k => { ESTR.visible = k > 0.01; ESTR.material.opacity = k; NUV_DECOR.visible = false; };

  if (t < 2.10) {
    // ——— 01 · "tipo assim, a Sabedoria chega": a praça diante do portão da cidade, o povo espalhado conversando; câmera fixa;
    //          a Sabedoria (túnica clara bordada de ouro, guirlanda de flores) entra andando pela esquerda e para no meio, em "chega" ———
    _cena = '01 chega'; _foco = ['sab']; _alt = 0.22;
    camAt([0.0, 2.3, 7.6], [0.0, 1.35, -2.5], 50);
    povo(t, L, PRACA, 9, 'conversa');
    const k = clamp((t - 0.15) / 1.7), x = lerp(-1.3, 0.35, k), anda = t > 0.15 && t < 1.85;
    pessoa('sab', x, 0.6, { e: 'alegre', blink: false, look: anda ? 0.6 : 0, ...SOLTO, lean: anda ? 4 : 0, ...(anda ? passo(t, 7.5) : respira(t, 1)) }, L);
    luzSab();
  } else if (t < 3.05) {
    // ——— 02 · "e solta:": plano médio; ela chama o povo com a palma acenando para si e fala alegre ———
    _cena = '02 chama'; _foco = ['sab']; _alt = 0.4;
    camAt([0.0, 1.55, 4.6], [0.1, 1.2, 0.6], 42);
    povo(t, L, PRACA, 0.35, 'ouve', { tapa: ['sab'], sabPos: [0.35, 0.6] });
    const ch = ease(t, 2.12, 2.4);
    pessoa('sab', 0.35, 0.6, { e: fala(t, 2.16, 3.0, 'falaAlegre', 'alegre'), blink: false, look: 0,
      ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, 430 + 30 * Math.sin((t - 2.1) * 10), 610), palmas: 'd' }, ch), ...respira(t, 1) }, L);
    luzSab();
  } else if (t < 6.10) {
    // ——— 03 · "'eu existo desde antes de qualquer coisa,": o povo chegou perto; um homem e um menino ouvem de frente para ela;
    //          em "eu" ela põe a mão no peito; em "qualquer coisa" abre os braços ———
    _cena = '03 existo'; _foco = ['sab']; _alt = 0.3;
    camAt([0.0, 1.6, 7.3], [0.0, 1.05, 0.4], 42);
    povo(t, L, JUNTOS, 0.55, 'ouve', { tapa: ['sab'], sabPos: [0.55, 0.6] });
    pessoa('h1', -1.0, 0.35, { e: t < 4.9 ? 'focus' : 'surprised', blink: B(t, 3), look: 0.8, ...SOLTO, ...respira(t, 2) }, L);
    pessoa('menino', -0.25, 0.45, { e: t < 4.9 ? 'alegre' : 'surprised', blink: B(t, 4), look: 0.8, ...SOLTO, ...respira(t, 3) }, L);
    const pe = ease(t, 3.1, 3.38), ab = ease(t, 4.8, 5.2);
    pessoa('sab', 0.55, 0.6, { e: fala(t, 3.12, 6.0, 'falaAlegre', 'alegre'), blink: false, look: -0.4 * (1 - ab), ...misturaPose(misturaPose(SOLTO, PEITO, pe), ABERTOS, ab), ...respira(t, 1) }, L);
    luzSab();
  } else if (t < 6.95) {
    // ——— 04 · "juro…": close; a mão no peito e um aceno pequeno de cabeça, sorrindo ———
    _cena = '04 juro'; _foco = ['sab']; _alt = 0.45;
    camAt([0.75, 1.5, 3.3], [0.6, 1.32, 0.6], 40);
    povo(t, L, JUNTOS, 0.55, 'ouve', { tapa: ['sab'], sabPos: [0.55, 0.6] });
    pessoa('sab', 0.55, 0.6, { e: 'alegre', blink: false, look: 0, aceno: 14 * Math.sin(Math.PI * clamp((t - 6.18) / 0.5)), ...PEITO, ...respira(t, 1) }, L);
    luzSab();
  } else if (t < 12.70) {
    // ——— 05–08 · o VAZIO do começo ———
    L = ambiente(AMB.vazio); estrelas(1); vazio(t);
    luzCeu(0.35, SRC_V, 0.5, VAZ + 0.3, -2, 0.35);
    if (t < 8.05) {
      // ——— 05 · "antes do chão,": no vazio estrelado, ela de pé sobre um disco de luz; em "chão" o chão cresce a partir dos pés dela ———
      _cena = '05 chão'; _foco = ['sab']; _alt = 0.25;
      camAt([VAZ + 2.6, 2.9, 5.6], [VAZ, 0.75, 0], 44);
      disco(VAZ, 0, 2.6, 0.75 * (1 - ease(t, 7.5, 8.4)));
      pessoa('sab', VAZ, 0, { e: 'alegre', blink: false, look: 0.2, ...misturaPose(MAOS_PEITO, ESPANTO, ease(t, 7.45, 7.8)), ...respira(t, 1) }, L);
    } else if (t < 9.27) {
      // ——— 06 · "antes do pó,": mais perto; um pó dourado gira em volta dos pés dela e assenta no chão (sempre abaixo da cintura) ———
      _cena = '06 pó'; _foco = ['sab']; _alt = 0.35;
      camAt([VAZ + 1.1, 1.15, 4.0], [VAZ + 0.15, 0.8, 0], 46);
      po(t, VAZ, 0, ease(t, 8.1, 8.4), ease(t, 8.75, 9.2));
      pessoa('sab', VAZ, 0, { e: 'alegre', blink: false, look: 0.3, ...ik(-1, 190, 650), ...ik(1, 410, 650), palmas: true, ...respira(t, 1) }, L);
    } else if (t < 10.85) {
      // ——— 07 · "antes até daqueles abismos": câmera alta; um abismo escuro se abre no chão à esquerda dela; ela recua dois passos, espantada ———
      _cena = '07 abismo'; _foco = ['sab']; _alt = 0.18;
      camAt([VAZ + 2.7, 5.0, 4.8], [VAZ - 0.55, 0.2, -0.5], 50);
      const k = clamp((t - 9.9) / 0.55), x = lerp(VAZ + 0.3, VAZ + 0.85, k), anda = t > 9.9 && t < 10.45;
      pessoa('sab', x, 0.3, { e: t < 9.6 ? 'alegre' : 'surprised', blink: false, look: -0.8, ...misturaPose(SOLTO, ESPANTO, ease(t, 9.55, 9.85)), lean: anda ? -4 : 0, ...(anda ? passo(t, 9) : respira(t, 1)) }, L);
      if (t > 10.2) { _obj = ['abismo', [HOLE]]; _objMin = 0.10; }
    } else {
      // ——— 08 · "e das fontes de água'.": três fontes sobem do chão atrás dela, uma a uma; ela bate palmas, rindo ———
      _cena = '08 fontes'; _foco = ['sab']; _alt = 0.3;
      camAt([VAZ + 1.3, 1.7, 5.8], [VAZ + 1.4, 1.05, -1.5], 48);
      pessoa('sab', VAZ + 0.85, 0.3, { e: 'alegre', blink: false, look: 0.2, ...misturaPose(SOLTO, palmasBate(t, 11.3), ease(t, 11.1, 11.35)), ...respira(t, 1) }, L);
    }
    luzSab();
  } else if (t < 23.92) {
    // ——— 09–13 · o céu se monta sobre o vazio (o chão, o abismo e as fontes continuam lá) ———
    const kc = kCeu(t); L = ambiente(AMB.vazio, AMB.dia, kc); estrelas(1 - kc); NUV_DECOR.visible = false; vazio(t);
    if (t < 15.22) {
      // ——— 09 · "ela fala que, quando Deus tava montando o céu": câmera baixa olhando para o alto; ela conta, sorrindo;
      //          em "Deus" a luz cresce lá no alto; em "montando o céu" o céu escuro vai ficando azul, devagar; ela olha para cima ———
      _cena = '09 céu'; _foco = ['sab']; _alt = 0.3;
      camAt([VAZ + 1.6, 0.85, 4.6], [VAZ + 0.4, 3.0, -6], 54);
      luzCeu(0.35 + 0.65 * ease(t, 13.8, 14.8), SRC_V, 0.5, VAZ + 0.3, -2, 0.35);
      const ol = ease(t, 13.85, 14.2);
      pessoa('sab', VAZ + 0.85, 0.3, { e: t < 13.85 ? fala(t, 12.76, 13.8, 'falaAlegre', 'alegre') : 'alegre', blink: false, look: 0, cima: 1.2 * ol, ...misturaPose(SOLTO, ESPANTO, ol), ...respira(t, 1) }, L);
      if (t > 14.2) _cima = ['sab'];
    } else if (t < 17.65) {
      // ——— 10 · "e riscando o horizonte no meio do nada,": aberto; uma linha dourada é riscada da esquerda para a direita no fim das águas fundas;
      //          ela, à direita, acompanha a ponta da linha com o dedo ———
      _cena = '10 horizonte'; _foco = ['sab']; _alt = 0.2;
      camAt([VAZ + 0.5, 2.0, 8.6], [VAZ + 0.2, 1.0, -30], 50);
      luzCeu(1, SRC_V, 0.5, VAZ + 0.3, -2, 0.35);
      const kl = ease(t, 15.32, 16.4);
      pessoa('sab', VAZ + 1.1, 2.6, { e: 'alegre', blink: false, look: lerp(-0.9, 0.2, kl), ...misturaPose(SOLTO, APONTA_E, ease(t, 15.25, 15.5) * (1 - ease(t, 16.6, 17.0))), ...respira(t, 1) }, L);
    } else if (t < 20.25) {
      // ——— 11 · "ela já tava lá, assistindo de pertinho.": close; mãos juntas no peito, encantada, olhando o horizonte; em "de pertinho" a câmera chega mais perto ———
      _cena = '11 pertinho'; _foco = ['sab']; _alt = 0.45;
      camMove(t, 18.9, 20.2, [VAZ + 0.6, 1.5, 6.4], [VAZ + 0.85, 1.46, 5.1], [VAZ + 1.1, 1.25, 2.6], [VAZ + 1.1, 1.27, 2.6], 40);
      luzCeu(1, SRC_V, 0.5, VAZ + 0.3, -2, 0.35);
      pessoa('sab', VAZ + 1.1, 2.6, { e: 'alegre', blink: false, look: -0.6, ...MAOS_PEITO, lean: -3 * ease(t, 19.2, 19.8), ...respira(t, 1) }, L);
    } else if (t < 21.55) {
      // ——— 12 · "e o mais doido?": ela se vira para nós, espantada e alegre, com as palmas abertas ———
      _cena = '12 doido'; _foco = ['sab']; _alt = 0.45;
      camAt([VAZ + 0.3, 1.45, 5.8], [VAZ + 1.1, 1.2, 2.6], 40);
      luzCeu(1, SRC_V, 0.5, VAZ + 0.3, -2, 0.35);
      pessoa('sab', VAZ + 1.1, 2.6, { e: fala(t, 20.32, 21.2, 'falaAlegre', 'alegre'), blink: false, look: 0, ...misturaPose(SOLTO, PEDE, ease(t, 20.3, 20.6)), ...respira(t, 1) }, L);
    } else {
      // ——— 13 · "quando ele foi colocando nuvem no alto,": câmera baixa; as nuvens aparecem no céu uma a uma (crescem); ela aponta para cada uma ———
      _cena = '13 nuvens'; _foco = ['sab']; _alt = 0.25;
      camAt([VAZ + 2.0, 1.2, 6.6], [VAZ + 0.1, 3.4, -10], 54);
      luzCeu(1, SRC_V, 0.5, VAZ + 0.3, -2, 0.35);
      pessoa('sab', VAZ + 1.1, 2.6, { e: 'alegre', blink: false, look: -0.4, cima: 1.2, ...misturaPose(SOLTO, APONTA_CIMA_E, ease(t, 21.7, 22.05)), ...respira(t, 1) }, L);
      _cima = ['sab']; if (t > 23.3) { _obj = ['nuvens', NUV_V]; _objMin = 0.10; }
    }
    luzSab();
  } else if (t < 25.72) {
    // ——— 14 · "reforçando as águas lá embaixo,": o penhasco sobre o mar; rochas firmes sobem da água em volta da baía, uma a uma; ela olha lá de cima ———
    _cena = '14 reforçando'; _foco = ['sab']; _alt = 0.07;
    camAt([MAR + 0.3, 6.6, 11.5], [MAR + 0.2, 1.4, 0.5], 50);
    luzCeu(0.8, V3(MAR - 4, 30, -12), 0, 0, 0, 0.35);
    pessoa('sab', MAR + 0.5, -0.9, { e: t < 24.3 ? 'surprised' : 'alegre', blink: false, look: 0, ...ESPANTO, ...respira(t, 1) }, L, 3.06);
    luzSab(0.22, 1.6);
  } else if (t < 33.32) {
    // ——— 15–17 · a praia ———
    const SRC_P = V3(BEA - 2, 30, -10);
    luzCeu(0.75, SRC_P, 0, 0, 0, 0.35);
    linhaAreia(ease(t, 25.85, 26.6));
    const len = t < 26.7 ? 0.35 + 0.12 * Math.sin(t * 2) : t < 27.85 ? lerp(0.35 + 0.12 * Math.sin(26.7 * 2), 1.88, ease(t, 26.7, 27.85)) : t < 28.3 ? 1.88 + 0.02 * Math.sin((t - 27.85) * 12) : lerp(1.88, 0.4, ease(t, 28.3, 28.95));   // a frente da espuma para em z 1,60, encostada na linha (1,67)
    onda(t < 28.95 ? len : 0.4 + 0.12 * Math.sin(t * 2));
    if (t < 28.95) {
      // ——— 15 · "e dizendo pro mar 'daqui você não passa',": a luz no alto; uma linha dourada é riscada na areia; a onda vem, para EXATAMENTE na linha em "não passa"
      //          e volta; ela, na areia seca, mostra a palma ("daqui") e depois bate palmas, rindo ———
      _cena = '15 não passa'; _foco = ['sab']; _alt = 0.25;
      camAt([BEA - 5.1, 1.3, 1.5], [BEA + 0.9, 0.5, 1.5], 44);   // baixa e de lado, olhando ao longo da orla: o mar à esquerda, a linha e ela à direita
      PEDRA_FLOR.visible = false; respingo(t, 27.85);
      const pa = ease(t, 26.9, 27.2) * (1 - ease(t, 27.75, 28.0));
      pessoa('sab', BEA + 0.9, 2.3, { e: t < 27.9 ? 'surprised' : 'alegre', blink: false, look: -0.7,
        ...misturaPose(misturaPose(SOLTO, { ...ik(-1, 150, 700), armR: 0.3, bendR: -0.3, palmas: 'e' }, pa), palmasBate(t, 28.05), ease(t, 27.9, 28.1)), ...respira(t, 1) }, L);
    } else if (t < 31.15) {
      // ——— 16 · "ela tava junto, tipo arquiteta,": plano médio; ela desenrola uma planta (só desenhos: o monte, as águas, a nuvem) e, em "arquiteta", mostra para nós ———
      _cena = '16 arquiteta'; _foco = ['sab']; _alt = 0.4;
      camAt([BEA + 1.6, 1.45, 6.9], [BEA + 1.5, 1.15, 3.4], 40);
      const ab = ease(t, 29.15, 29.9), mostra = ease(t, 30.3, 30.7);
      pessoa('sab', BEA + 1.5, 3.4, { e: 'alegre', blink: false, look: mostra > 0.5 ? 0 : -0.2, planta: ab,
        ...misturaPose({ ...ik(-1, 286, 610), ...ik(1, 314, 610) }, { ...ik(-1, lerp(190, 196, mostra), 610), ...ik(1, lerp(410, 404, mostra), 610) }, ab), aceno: 6 * mostra * Math.sin(Math.PI * clamp((t - 30.5) / 0.5)), ...respira(t, 1) }, L);
    } else {
      // ——— 17 · "acompanhando cada detalhe.": ela se inclina para uma florzinha sobre a pedra e aponta; em "detalhe" a flor se abre ———
      _cena = '17 detalhe'; _foco = ['sab']; _alt = 0.4;
      camAt([BEA + 1.82, 1.05, 7.9], [BEA + 1.82, 0.85, 3.2], 40);
      const ln = 10 * ease(t, 31.3, 31.8), P0 = V3(BEA + 2.35, 0.62, 3.0 + 0.36);
      poe('sab', BEA + 1.5, 3.4); _pose.sab = { lean: ln };
      flor(P0, 1, ease(t, 32.24, 32.7), 1.6); florCor('#f4a0c0');
      const ponta = florTopo(), al = ease(t, 31.5, 31.95);
      pessoa('sab', BEA + 1.5, 3.4, { e: 'alegre', blink: false, look: 0.8, lean: ln, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...maoAteL('sab', 1, V3(ponta.x - 0.16, ponta.y + 0.02, ponta.z), ln), dedo: true }, al), ...respira(t, 1) }, L);
      if (t > 32.3) { _obj = ['florzinha', [FLOR]]; _objMin = 0.10; }
    }
    luzSab(0.22, 1.6);
  } else if (t < 38.15) {
    // ——— 18–20 · os montes ———
    if (t < 34.64) {
      // ——— 18 · "antes de montanha,": ela pequena na frente, olhando para o alto; o monte enorme cresce do chão atrás dela ———
      _cena = '18 montanha'; _foco = ['sab']; _alt = 0.15;
      camAt([MON + 0.6, 1.5, 9.5], [MON - 1.2, 4.0, -12], 54);
      pessoa('sab', MON - 1.2, 2.2, { e: t < 33.9 ? 'surprised' : 'alegre', blink: false, look: -0.3, cima: 1.2, ...ESPANTO, ...respira(t, 1) }, L);
      _cima = ['sab']; if (t > 34.3) { _obj = ['monte', [MONTANHA]]; _objMin = 0.10; }
    } else if (t < 35.78) {
      // ——— 19 · "antes de colina,": outro ângulo; colinas verdes crescem dos lados; ela aponta ———
      _cena = '19 colina'; _foco = ['sab']; _alt = 0.2;
      camAt([MON - 0.2, 1.5, 8.6], [MON - 0.2, 1.8, -6], 56);
      pessoa('sab', MON - 1.2, 2.2, { e: 'alegre', blink: false, look: 0.8, ...misturaPose(ESPANTO, APONTA_D, ease(t, 34.7, 35.0)), ...respira(t, 1) }, L);
    } else {
      // ——— 20 · "antes de qualquer paisagem existir,": a câmera sobe e abre; árvores crescem, o rio corre, flores nascem; ela gira de braços abertos ———
      _cena = '20 paisagem'; _foco = ['sab']; _alt = 0.12;
      camMove(t, 35.78, 38.15, [MON + 0.5, 1.6, 6.8], [MON + 0.5, 3.4, 9.6], [MON, 1.3, 0], [MON, 1.0, -3], 48);
      pessoa('sab', MON, 1.5, { e: 'alegre', blink: false, look: Math.sin((t - 35.8) * 2.6) * 0.9, ...misturaPose(SOLTO, ABERTOS, ease(t, 35.85, 36.2)), bob: -Math.abs(Math.sin((t - 35.8) * 5.2)) * 0.012 }, L);
    }
    luzSab(0.22, 1.6);
  } else if (t < 43.08) {
    // ——— 21–22 · a luz do começo ———
    L = ambiente(AMB.vazio); estrelas(1);
    disco(LUZ, 0, 2.4, 0.6);
    if (t < 40.08) {
      // ——— 21 · "ela já tinha sido 'gerada',": diante da grande luz quente (Deus só como luz), as duas mãos no peito; a luz atrás dela cresce; em "gerada" ela sorri de olhos fechados ———
      _cena = '21 gerada'; _foco = ['sab']; _alt = 0.4;
      camAt([LUZ + 0.3, 1.6, 4.6], [LUZ, 1.3, 0], 42);
      luzCeu(0.6 + 0.4 * ease(t, 38.5, 39.6), V3(LUZ + 0.2, 24, -10), 0.6, LUZ + 0.1, -1.6, 0.4);
      pessoa('sab', LUZ, 0, { e: t > 39.25 && t < 39.95 ? 'serenoSorri' : 'alegre', blink: false, look: 0, ...misturaPose(SOLTO, PEITO2, ease(t, 38.2, 38.55)), ...respira(t, 1) }, L);
      luzSab(0.45 + 0.4 * ease(t, 38.9, 39.8));
    } else {
      // ——— 22 · "como se fosse a primeira ideia viva de tudo.": close nas mãos em concha: uma semente de luz; em "viva" nasce um broto; em "tudo" a flor se abre ———
      _cena = '22 ideia viva'; _foco = ['sab']; _alt = 0.45;
      camAt([LUZ + 0.1, 1.2, 2.75], [LUZ, 1.02, 0], 38);
      luzCeu(1, V3(LUZ + 0.2, 24, -10), 0.6, LUZ + 0.1, -1.6, 0.4);
      const P0 = (poe('sab', LUZ, 0), doCartao('sab', 300, 598)); P0.z += 0.09;
      const kb = ease(t, 41.6, 42.2), kf = ease(t, 42.15, 42.75);
      flor(P0, kb, kf, 1.3); florCor('#ffffff');
      glowB(P0.x, P0.y + 0.04 + 0.2 * kb * 1.3, P0.z + 0.02, 0.22 + 0.12 * kf, 0.55 * ease(t, 40.2, 40.6));
      pessoa('sab', LUZ, 0, { e: 'alegre', blink: false, look: 0, ...CONCHA, ...respira(t, 1) }, L);
      luzSab(0.6);
      if (t > 42.3) { _obj = ['flor', [FLOR]]; _objMin = 0.10; }
    }
  } else if (t < 52.55) {
    // ——— 23–25 · o mundo vai ficando habitável ———
    if (t < 46.22) {
      // ——— 23 · "aí ela descreve que era a alegria diária de Deus,": no campo; ela conta com a mão no peito; em "alegria" ergue os braços e dá um pulinho;
      //          em "diária" a luz do dia muda devagar (da manhã rosada para o dia); em "Deus" a luz quente cresce atrás e acima dela ———
      _cena = '23 alegria'; _foco = ['sab']; _alt = 0.45;
      L = ambiente(AMB.alva, AMB.dia, ease(t, 44.8, 46.2));
      camAt([MON + 0.2, 1.5, 5.6], [MON + 0.2, 1.2, 1.5], 42);
      luzCeu(0.75 * ease(t, 45.35, 46.1), V3(MON + 0.8, 14, -6), 0.5, MON + 0.8, -1.5, 0.35, 0.4);   // coluna estreita atrás e ao lado dela, nunca sobre a cabeça   // [060 revisão] ao lado e atrás da cabeça, sem disco
      const al = ease(t, 44.35, 44.6), pulo = t > 44.4 && t < 44.9 ? -Math.sin(Math.PI * (t - 44.4) / 0.5) * 0.06 : 0;
      pessoa('sab', MON + 0.2, 1.5, { e: t < 44.35 ? fala(t, 43.12, 44.3, 'falaAlegre', 'alegre') : 'alegre', blink: false, look: 0, ...misturaPose(PEITO, BRACOS, al), bob: pulo, ...respira(t, 1) }, L);
    } else if (t < 49.78) {
      // ——— 24 · "sempre ali, celebrando enquanto o mundo ia ficando habitável.": aberto; ela dança e bate palmas; coelhos chegam pulando,
      //          os passarinhos pousam, a tartaruga passeia; em "habitável" as árvores dão frutos ———
      _cena = '24 celebrando'; _foco = ['sab']; _alt = 0.2;
      camAt([MON + 0.4, 1.7, 8.8], [MON + 0.4, 1.3, 0], 48);
      const ph = (t - 46.2) * 2.2, braco = 0.5 + 0.5 * Math.sin(ph * Math.PI);
      pessoa('sab', MON + 0.2, 1.5, { e: 'alegre', blink: false, look: Math.sin(ph * 1.6) * 0.7, ...(t < 47.9 ? misturaPose(ABERTOS, BRACOS, braco) : misturaPose(BRACOS, palmasBate(t, 48.0), ease(t, 47.9, 48.1))), bob: -Math.abs(Math.sin(ph * Math.PI)) * 0.015 }, L);
      const k1 = clamp((t - 46.3) / 1.9), k2 = clamp((t - 46.6) / 1.8);
      bicho(0, lerp(MON - 3.3, MON - 1.3, k1), 0, lerp(0.7, 0.9, k1), true, Math.abs(Math.sin(t * 7)) * 0.14 * (k1 < 1 ? 1 : 0.3));
      bicho(1, lerp(MON + 3.5, MON + 1.7, k2), 0, lerp(0.3, 0.7, k2), false, Math.abs(Math.sin(t * 7 + 1)) * 0.14 * (k2 < 1 ? 1 : 0.3));
      const kp = ease(t, 46.9, 47.8);
      bicho(2, MON + 2.6, lerp(3.4, 1.62, kp), -3.0, false, kp >= 1 ? Math.abs(Math.sin(t * 5)) * 0.03 : 0);
      bicho(3, MON - 2.2, lerp(3.6, 0, ease(t, 47.3, 48.2)), -0.6, true, 0);
      bicho(4, lerp(MON - 0.9, MON - 0.2, clamp((t - 46.2) / 3.5)), 0, 3.0, false, 0);
    } else {
      // ——— 25 · "e quando finalmente tinha gente no mundo,": câmera fixa; uma família (pai, mãe e filha) chega pela trilha, atravessando o quadro;
      //          ela, à direita, recebe com a palma aberta ———
      _cena = '25 gente'; _foco = ['sab']; _alt = 0;
      camAt([MON - 0.2, 1.45, 10.6], [MON - 0.2, 1.5, 0], 54);
      const x = lerp(MON - 1.0, MON + 1.2, clamp((t - 49.85) / 2.6)), anda = t > 49.85 && t < 52.45;
      [['pai', 0, 2.0], ['fil2', -0.62, 2.15], ['mae', -1.1, 1.95]].forEach(([k, dx, z], i) =>
        pessoa(k, x + dx, z, { e: 'alegre', blink: B(t, i + 40), look: 1, ...(k === 'fil2' ? SOLTO : MAOS), ...(anda ? passo(t, 7, i) : respira(t, i)) }, L));
      pessoa('sab', MON + 2.2, 0.0, { e: 'alegre', blink: false, look: -0.9, ...misturaPose(SOLTO, { ...ik(-1, 150, 600), armR: 0.3, bendR: -0.3, palmas: 'e' }, ease(t, 50.0, 50.4)), ...respira(t, 1) }, L);
      bicho(0, MON - 1.3, 0, 0.9, true, 0); bicho(4, MON - 0.2, 0, 3.0, false, 0);
    }
    luzSab(0.22, 1.6);
  } else if (t < 56.42) {
    // ——— 26 · "ela diz que achou prazer justamente ali, no meio de pessoas": de volta à praça, no meio do povo; ela ri de braços abertos;
    //          em "no meio de pessoas" um menino e uma menina correm até ela e ela segura as mãos dos dois ———
    _cena = '26 no meio'; _foco = ['sab', 'menino', 'menina']; _alt = 0.17; _prot = 'sab';
    const cam26 = u => camMove(52.55 + u * 2.75, 52.55, 55.3, [0, 1.9, 6.4], [0, 1.6, 4.4], [0, 1.2, -0.8], [0, 1.2, -0.4], 44);
    povo(t, L, RODA, 0, 'conversa', { amostras: cam26, tapa: ['sab'], sabPos: [0, 0] });
    camMove(t, 52.55, 55.3, [0, 1.9, 6.4], [0, 1.6, 4.4], [0, 1.2, -0.8], [0, 1.2, -0.4], 44);
    const kc = clamp((t - 54.9) / 0.8), anda = t > 54.9 && t < 55.7, xm = lerp(-2.1, -0.55, kc), xa = lerp(2.1, 0.55, kc), mao = ease(t, 55.75, 56.15);
    if (t < 55.72) _foco = ['sab'];   // as crianças entram de fora do quadro; conferidas quando chegam
    poe('sab', 0, 0);
    const Mm = V3(-0.4, 0.74, 0.2), Ma = V3(0.4, 0.74, 0.2);
    pessoa('sab', 0, 0, { e: 'alegre', blink: false, look: 0, ...misturaPose(misturaPose(SOLTO, ABERTOS, ease(t, 53.0, 53.35)), { ...maoAte('sab', -1, Mm), ...maoAte('sab', 1, Ma) }, mao), ...respira(t, 1) }, L);
    poe('menino', xm, 0.4); poe('menina', xa, 0.4);
    pessoa('menino', xm, 0.4, { e: 'alegre', blink: false, look: 0.8, ...misturaPose(SOLTO, maoAte('menino', 1, Mm), mao), ...(anda ? passo(t, 10) : respira(t, 2)), lean: anda ? 8 : 0 }, L);
    pessoa('menina', xa, 0.4, { e: 'alegre', blink: false, look: -0.8, ...misturaPose(SOLTO, maoAte('menina', -1, Ma), mao), ...(anda ? passo(t, 10, 1) : respira(t, 3)), lean: anda ? -8 : 0 }, L);
    luzSab(0.3);
  } else {
    // ——— 27 · "como se o começo de tudo já tivesse um carinho escondido pela vida.": a menina; a Sabedoria se inclina com as mãos fechadas (só o brilho escapa);
    //          em "carinho" abre as mãos: a florzinha de luz; em "escondido" a entrega nas mãos da menina; em "vida" a menina sorri com a flor ———
    _cena = '27 carinho'; _foco = ['sab', 'menina']; _alt = 0.3; _prot = 'sab';
    camAt([0.35, 1.3, 4.7], [0.35, 1.0, 0], 42);
    const { h2: _semH2, ...RODA27 } = RODA; povo(t, L, RODA27, 0, 'ouve', { tapa: ['sab'], sabPos: [0, 0] });
    pessoa('menino', -0.35, -0.2, { e: 'alegre', blink: B(t, 5), look: 0.8, ...SOLTO, ...respira(t, 2) }, L);
    luzCeu(0.55 * ease(t, 59.3, 60.3), V3(0.6, 24, -10), 0, 0, 0, 0.35);
    const ln = 7 * ease(t, 56.5, 57.0);
    poe('sab', 0, 0); _pose.sab = { lean: ln }; poe('menina', 0.62, -0.12);
    const baixa = ease(t, 59.6, 60.0), M = V3(lerp(0.5, 0.56, baixa), lerp(0.7, 0.52, baixa), 0.05), M0 = V3(0.5, 0.7, 0.05), H0 = V3(0.15, 0.84, 0.12);
    const abre = ease(t, 58.5, 58.85), leva = ease(t, 58.95, 59.45), volta = ease(t, 59.75, 60.2);
    const fechadas = { ...maoAteL('sab', -1, V3(H0.x - 0.04, H0.y, H0.z), ln), ...maoAteL('sab', 1, V3(H0.x + 0.04, H0.y, H0.z), ln) };
    const palma = { armL: 0.3, bendL: -0.3, ...maoAteL('sab', 1, V3(H0.x + 0.06, H0.y + 0.02, H0.z), ln) };
    const entrega = { armL: 0.3, bendL: -0.3, ...maoAteL('sab', 1, V3(M0.x - 0.03, M0.y + 0.02, M0.z), ln) };
    const sabPose = misturaPose(misturaPose(misturaPose(misturaPose(SOLTO, fechadas, ease(t, 56.5, 57.0)), palma, abre), entrega, leva), PEITO, volta);
    pessoa('sab', 0, 0, { e: 'alegre', blink: false, look: 0.7, lean: ln, ...sabPose, ...respira(t, 1) }, L);
    // a mão direita (ponto real do desenho, com o lean) carrega a flor até pousar nas mãos da menina
    const recebe = ease(t, 58.9, 59.35);
    pessoa('menina', 0.62, -0.12, { e: t < 58.6 ? 'surprised' : 'alegre', blink: false, look: -0.8, ...misturaPose(SOLTO, { ...maoAte('menina', -1, V3(M.x - 0.03, M.y, M.z)), ...maoAte('menina', 1, V3(M.x + 0.06, M.y, M.z)), palmas: true }, recebe), ...respira(t, 3) }, L);
    const hr = poseCartao('sab', ...sabMaoD(sabPose)); hr.z += 0.1;   // poseCartao aplica o lean guardado em _pose
    const naMenina = t > 59.5, base = naMenina ? V3(M.x + 0.01, M.y + 0.03, M.z + 0.1) : V3(hr.x, hr.y + 0.02, hr.z);
    if (t < 58.5) glowB(H0.x, H0.y + 0.03, H0.z + 0.12, 0.32, 0.8 * ease(t, 56.6, 57.0));    // escondido: só o brilho escapa entre os dedos
    else { flor(base, 1, ease(t, 58.55, 58.95), 1.1); florCor('#ffffff'); glowB(florTopo().x, florTopo().y, florTopo().z + 0.02, 0.3, 0.45); }
    luzSab(0.25);
  }

  // [teste da AUDIT] bolinha posta à força num ponto do cartão
  const TP = window.TESTE_PART; TESTE.visible = false;
  if (TP && cards[TP.k] && cards[TP.k].m.visible) { const Q = poseCartao(TP.k, TP.u, TP.v), d = cam.position.clone().sub(Q).normalize().multiplyScalar(0.05); TESTE.position.copy(Q.add(d)); TESTE.visible = true; _parts.push(['TESTE', TESTE]); }

  if (_luzPed) luzCeuAgora(..._luzPed);
  if (window.TESTE_SOL && _luzPed) { SOL.visible = true; SOL.material.opacity = 0.9; if (window.TESTE_SOL.src) { SOL.position.copy(window.TESTE_SOL.src); SOL2.position.copy(window.TESTE_SOL.src); } }   // [teste da AUDIT] disco forçado
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position); ESTR.position.copy(cam.position);
  if (_semBrilho) { GLOWS.forEach(m => m.visible = false); GLOWS_B.forEach(m => m.visible = false); for (const o of LUZES) o.visible = false; DISCO.visible = false; }
  R.render(scene, cam);
}
// a mão direita no desenho (sem lean) a partir dos ângulos do braço (a mesma conta do arm() do toon2)
function sabMaoD(p) { const a1 = p.armR ?? 0.2, ex = 386 + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, a2 = a1 + (p.bendR ?? 0.12); return [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120]; }
function florCor(c) { BOTAO.children.forEach((m, i) => { if (i < 6) m.material.color.set(c); }); }

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro(); r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards; window._luzes = { SOL, SOL2, cam };
render(0);
window.READY = true;
