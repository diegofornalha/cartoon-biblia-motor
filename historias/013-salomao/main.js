// 010 · Salomão e a sabedoria — estilo Cartoon 3D. Sem texto, letras ou números. Deus aparece só como LUZ.
// A espada só aparece erguida pelo guarda, sozinho no quadro e longe do bebê; nunca há ameaça ao bebê.
// Linha do tempo = narração (010_salomao-sabedoria.mp3); cada evento cai no segundo da palavra dele.
// Lugares: salão do trono (x = 0), quarto de dormir (x = -200), praça da cidade (x = 200), o sonho (x = 400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 63.52;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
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
const sprite = (cv, w, h, extra = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, ...extra }));
const encara = m => { m.rotation.set(0, Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z), 0); };
const textura = (cor, pinta, rep) => { const c = canvas(512, 512), g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 512, 512); pinta(g); const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t; };
const brilhoCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, `rgba(${r},${g2},${b},1)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };
const glowMat = (cv, o = 0) => new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false });

// ——— céu (segue a câmera) ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); gl_FragColor = vec4(mix(hor, top, pow(y, .55)),1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);

const chaoTx = textura('#c9b47e', g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '110,120,60'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 0.2);
{ const chao = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1000), toon('#ffffff', { map: chaoTx })); chao.rotation.x = -Math.PI / 2; scene.add(chao); }
function arvore(x, z, s = 1) {
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.22 * s, 0.34 * s, 3.2 * s, 8), toon('#7a5432')), x, 1.6 * s, z, 0.035);
  for (const [u, v, w, r] of [[0, 3.6, 0, 1.5], [-1.0, 3.2, 0.3, 1.1], [1.0, 3.3, -0.2, 1.15], [0.2, 4.3, -0.3, 1.0]]) add(scene, new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), toon('#5a8a3a')), x + u * s, v * s, z + w * s, 0.05);
}
function palmeira(x, z, h) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}

// ——— SALÃO DO TRONO (x = 0) ———
const pisoTx = textura('#efe4c8', g => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { if ((i + j) % 2) { g.fillStyle = '#e2d2ae'; g.fillRect(i * 64, j * 64, 64, 64); } } g.strokeStyle = 'rgba(150,120,80,.35)'; g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } }, 1);
pisoTx.repeat.set(4, 3.5);
add(scene, new THREE.Mesh(new THREE.BoxGeometry(18, 0.06, 16), toon('#ffffff', { map: pisoTx })), 0, 0.03, 0, 0);
const paredeTx = textura('#e8d4a8', g => { for (const [y, c] of [[30, '#3a6ac0'], [58, '#c0402a'], [86, '#3a8a7a'], [430, '#3a6ac0'], [458, '#c0402a']]) { g.fillStyle = c; g.fillRect(0, y, 512, 16); } g.fillStyle = '#c9a441'; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(32 + i * 64, 230); g.lineTo(50 + i * 64, 260); g.lineTo(32 + i * 64, 290); g.lineTo(14 + i * 64, 260); g.closePath(); g.fill(); } }, 1);
paredeTx.repeat.set(3, 1);
add(scene, new THREE.Mesh(new THREE.BoxGeometry(18, 8, 0.4), toon('#ffffff', { map: paredeTx })), 0, 4, -6.2, 0.05);
for (const s of [-1, 1]) add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.4, 8, 16), toon('#e2cc9c')), s * 9, 4, 0, 0.05);
{ // teto escuro de cedro (para os planos de baixo não mostrarem céu)
  const teto = add(scene, new THREE.Mesh(new THREE.BoxGeometry(18, 0.3, 16), toon('#7a5432')), 0, 8, 0, 0);
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(new THREE.BoxGeometry(18, 0.35, 0.4), toon('#5a3a22')), 0, 7.7, -6 + i * 2, 0.02);
}
const coluna = (x, z, h = 5.5) => { add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, h, 14), toon('#efe4c8')), x, h / 2, z, 0.04);
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.3, 0.45, 14), toon('#d8a83a')), x, h + 0.22, z, 0.03); add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.2, 14), toon('#c9a441')), x, 0.1, z, 0.03); add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 14), toon('#3a6ac0')), x, h * 0.72, z, 0.02); };
for (const x of [-2.6, 2.6, -4.6, 4.6]) coluna(x, -5.2);
for (const z of [-2.4, 0.8, 4.0]) { coluna(-5.8, z); coluna(5.8, z); }
{ // cortina roxa atrás do trono
  const ct = textura('#6a3a8a', g => { for (let i = 0; i < 8; i++) { const gr = g.createLinearGradient(i * 64, 0, i * 64 + 64, 0); gr.addColorStop(0, 'rgba(30,10,50,.35)'); gr.addColorStop(0.5, 'rgba(255,255,255,.08)'); gr.addColorStop(1, 'rgba(30,10,50,.35)'); g.fillStyle = gr; g.fillRect(i * 64, 0, 64, 512); } g.fillStyle = '#d8a83a'; g.fillRect(0, 0, 512, 26); }, 1);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(4.2, 5.4), new THREE.MeshBasicMaterial({ map: ct })), 0, 2.9, -5.98, 0);
}
// estrado com degrau e o trono de ouro
const ES = 0.35;
add(scene, new THREE.Mesh(new THREE.BoxGeometry(3.4, ES, 2.6), toon('#d8c49a')), 0, ES / 2, -3.9, 0.03);
add(scene, new THREE.Mesh(new THREE.BoxGeometry(3.4, ES / 2, 0.45), toon('#e2d2ae')), 0, ES / 4, -2.38, 0.02);
const ouro = toon('#f2c230'), ouroE = toon('#c9a441');
add(scene, new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.36, 0.8), ouro), 0, ES + 0.18, -3.85, 0.03);
add(scene, new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.0, 0.18), ouro), 0, ES + 1.0, -4.3, 0.03);
add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 0.06), toon('#3a6ac0')), 0, ES + 1.25, -4.19, 0.02);
add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), toon('#c0402a')), 0, ES + 1.25, -4.14, 0.02).scale.z = 0.4;
for (const s of [-1, 1]) {
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.8), ouroE), s * 0.74, ES + 0.52, -3.85, 0.02);
  add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), ouroE), s * 0.74, ES + 0.75, -3.5, 0.02);
}
{ // tapete vermelho
  const tp = textura('#b8323a', g => { g.fillStyle = '#e6b84a'; g.fillRect(0, 0, 40, 512); g.fillRect(472, 0, 40, 512); }, 1); tp.repeat.set(1, 4);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 8.5), toon('#ffffff', { map: tp })); m.rotation.x = -Math.PI / 2; add(scene, m, 0, 0.065, 2.0, 0);
}
// lamparinas de pé (bacia com chama)
for (const [x, z] of [[-2.1, -2.9], [2.1, -2.9]]) {
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.12, 1.3, 8), toon('#8a6a3a')), x, 0.65, z, 0.02);
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.12, 0.2, 12), toon('#c9a441')), x, 1.38, z, 0.02);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.36, 8), new THREE.MeshBasicMaterial({ color: '#ffb040' })), x, 1.62, z, 0.015);
}
palmeira(-7.6, -4.4, 3.2); palmeira(7.6, -4.4, 3.2);
// baús de ouro (riqueza), surgem em fade na fala "riqueza"
const bauMats = [];
function bau(x, z, rot) {
  const g = new THREE.Group(), mk = c => { const m = toon(c, { transparent: true, opacity: 0 }); bauMats.push(m); return m; };
  const ink = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide, transparent: true, opacity: 0 }); bauMats.push(ink);
  const ad = (geo, cor, px, py, pz, th = 0.025) => { const m = new THREE.Mesh(geo, mk(cor)); m.position.set(px, py, pz); g.add(m); contorno(m, th, ink); return m; };
  ad(new THREE.BoxGeometry(0.8, 0.45, 0.5), '#8a5a2a', 0, 0.225, 0);
  for (const s of [-1, 1]) ad(new THREE.BoxGeometry(0.08, 0.47, 0.52), '#d8a83a', s * 0.26, 0.225, 0, 0.01);
  ad(new THREE.BoxGeometry(0.8, 0.42, 0.08), '#7a4a22', 0, 0.62, -0.3).rotation.x = -0.35;
  ad(new THREE.SphereGeometry(0.36, 16, 10), '#f2c230', 0, 0.45, 0).scale.set(1.05, 0.42, 0.65);
  for (let i = 0; i < 5; i++) ad(new THREE.CylinderGeometry(0.07, 0.07, 0.025, 12), '#ffd84a', -0.3 + i * 0.15, 0.03 + (i % 2) * 0.01, 0.38 + (i % 3) * 0.05, 0.01).rotation.x = 0.2 * (i - 2);
  ad(new THREE.SphereGeometry(0.06, 8, 6), '#c0402a', -0.12, 0.6, 0.08, 0.01); ad(new THREE.SphereGeometry(0.06, 8, 6), '#3a6ac0', 0.14, 0.58, 0.1, 0.01);
  g.position.set(x, ES, z); g.rotation.y = rot; g.visible = false; scene.add(g); return g;
}
const BAUS = [bau(-1.08, -2.95, 0.25), bau(1.08, -2.95, -0.25)];

// ——— QUARTO (x = -200), de noite ———
const BX = -200;
{
  const mad = textura('#9a6a42', g => { g.strokeStyle = 'rgba(60,30,20,.35)'; g.lineWidth = 4; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } }, 1); mad.repeat.set(3, 3);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(10, 0.06, 8), toon('#ffffff', { map: mad })), BX, 0.03, 0, 0);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(10, 5, 0.3), toon('#d8c49a')), BX, 2.5, -3.2, 0.04);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.3, 5, 8), toon('#ccb88e')), BX - 4.2, 2.5, 0, 0.04);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(10, 0.3, 8), toon('#6a4a2a')), BX, 5, 0, 0);
  // janela com a lua
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 0.1), new THREE.MeshBasicMaterial({ color: '#1a2a5a' })), BX + 2.0, 2.6, -3.02, 0.06);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), new THREE.MeshBasicMaterial({ color: '#fff2c0' })), BX + 2.25, 2.9, -2.96, 0);
  for (const [u, v] of [[-0.4, 0.4], [-0.2, -0.3], [0.35, -0.45]]) add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.03, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), BX + 2.0 + u, 2.6 + v, -2.96, 0);
  // cama
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.42, 2.6), toon('#7a4a2a')), BX, 0.21, -1.5, 0.03);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.16, 2.5), toon('#f4ecdc')), BX, 0.5, -1.5, 0.02);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.1, 0.16), toon('#7a4a2a')), BX, 0.55, -2.85, 0.03);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.04, 0.5), toon('#ffffff')), BX, 0.58, -2.3, 0.02);
}
// a coberta (fica na frente do cartão do Salomão deitado)
const coberta = add(scene, new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 1.05), toon('#ffffff', { map: textura('#7a6ac0', g => { g.fillStyle = '#f2c230'; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if ((i + j) % 2) { g.beginPath(); g.arc(42 + i * 86, 42 + j * 86, 12, 0, 7); g.fill(); } g.fillStyle = '#5a4aa0'; g.fillRect(0, 0, 512, 40); }, 1) })), BX, 0.67, -0.72, 0.03);

// ——— PRAÇA DA CIDADE (x = 200) ———
const CX = 200;
{
  const pd = textura('#d8c49a', g => { g.strokeStyle = 'rgba(120,90,60,.3)'; g.lineWidth = 4; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) g.strokeRect(i * 64 + (j % 2) * 32, j * 64, 64, 64); }, 1); pd.repeat.set(6, 6);
  const m = new THREE.Mesh(new THREE.CircleGeometry(30, 48), toon('#ffffff', { map: pd })); m.rotation.x = -Math.PI / 2; add(scene, m, CX, 0.012, 0, 0);
  const cores = ['#e8d4a8', '#dcc49a', '#e2cc9c', '#d8bc8c'];
  for (let i = 0; i < 9; i++) {
    const x = CX - 10 + i * 2.5, z = -8 - (i % 2) * 1.6, h = 2.6 + rnd(i) * 1.8, w = 2.2;
    add(scene, new THREE.Mesh(new THREE.BoxGeometry(w, h, 2), toon(cores[i % 4])), x, h / 2, z, 0.05);
    add(scene, new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, 0.18, 2.2), toon('#b8946a')), x, h + 0.09, z, 0.03);
    add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.1, 0.05), toon('#5a3a28')), x - 0.4, 0.55, z + 1.01, 0);
    add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.05), toon('#3a2a22')), x + 0.5, h - 0.8, z + 1.01, 0);
  }
  arvore(CX - 8, -5, 0.9); arvore(CX + 8.5, -5.5, 1.0); palmeira(CX - 5, -6, 3.4); palmeira(CX + 5, -6.2, 3.6);
}

// ——— O SONHO (x = 400): chão de nuvens, a LUZ ———
const DX = 400;
{
  const m = new THREE.Mesh(new THREE.CircleGeometry(60, 48), toon('#d8ccf0')); m.rotation.x = -Math.PI / 2; add(scene, m, DX, 0.015, 0, 0);
  for (let i = 0; i < 60; i++) {
    const a = rnd(i) * Math.PI * 2, r = 2.2 + rnd(i * 3) * 18, s = 0.6 + rnd(i * 5) * 1.4;
    if (Math.cos(a) * r * 0.8 - 2 > -2.6 && Math.abs(Math.sin(a) * r) < 4) continue;
    const c = add(scene, new THREE.Mesh(new THREE.SphereGeometry(s, 14, 10), toon(['#f4f0ff', '#e6dcfa', '#fff4e8'][i % 3])), DX + Math.sin(a) * r, 0, Math.cos(a) * r * 0.8 - 2, 0); c.scale.y = 0.45;
  }
}
const raiosCv = (() => { const c = canvas(512, 512), g = c.getContext('2d');
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; g.save(); g.translate(256, 256); g.rotate(a); const gr = g.createLinearGradient(0, 0, 250, 0); gr.addColorStop(0, 'rgba(255,236,170,.7)'); gr.addColorStop(1, 'rgba(255,236,170,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(250, -22); g.lineTo(250, 22); g.closePath(); g.fill(); g.restore(); }
  return c; })();
const LUZ = { halo: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 236, 170))), nucleo: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 255, 235))), raios: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(raiosCv)) };
Object.values(LUZ).forEach(m => scene.add(m));
function luz(t, x, y, z, s, o) { // a luz divina: halo, núcleo e raios girando devagar
  for (const [k, f, a] of [['raios', 1.7, 0.4], ['halo', 1.2, 0.75], ['nucleo', 0.45, 1.0]]) {
    const m = LUZ[k]; m.visible = o > 0; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); if (k === 'raios') m.rotateZ(t * 0.12); m.scale.setScalar(s * f); m.material.opacity = o * a;
  }
}
const facho = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.45, 1, 24, 1, true), new THREE.MeshBasicMaterial({ map: tex((() => { const c = canvas(64, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,240,180,0)'); gr.addColorStop(0.3, 'rgba(255,240,180,1)'); gr.addColorStop(1, 'rgba(255,240,180,.2)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256); return c; })()), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
scene.add(facho);
// as três ofertas que ele recusa: ouro, cetro de poder, ampulheta (vida longa)
function icone(pinta) { const c = canvas(256, 256), g = c.getContext('2d'); g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = 10; g.strokeStyle = INK; pinta(g); return sprite(c, 0.44, 0.44, { opacity: 0, alphaTest: 0.01, depthWrite: false }); }
const bolhaCv = g => { g.fillStyle = 'rgba(255,250,235,.92)'; g.beginPath(); g.arc(128, 128, 118, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#e8c060'; g.stroke(); g.lineWidth = 10; g.strokeStyle = INK; };
const ICONES = [
  icone(g => { bolhaCv(g); for (const [x, y] of [[90, 170], [128, 176], [166, 170], [108, 140], [148, 140], [128, 108]]) { g.fillStyle = '#f2c230'; g.beginPath(); g.ellipse(x, y, 30, 15, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#ffe680'; g.beginPath(); g.ellipse(x - 6, y - 4, 12, 5, 0, 0, 7); g.fill(); } }),
  icone(g => { bolhaCv(g); g.fillStyle = '#d8a83a'; g.beginPath(); g.roundRect(118, 90, 20, 130, 8); g.fill(); g.stroke(); g.fillStyle = '#f2c230'; g.beginPath(); g.arc(128, 76, 32, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#c0402a'; g.beginPath(); g.arc(128, 76, 14, 0, 7); g.fill(); g.lineWidth = 6; g.stroke(); }),
  icone(g => { bolhaCv(g); g.fillStyle = '#8a5a2a'; g.fillRect(70, 48, 116, 22); g.strokeRect(70, 48, 116, 22); g.fillRect(70, 188, 116, 22); g.strokeRect(70, 188, 116, 22);
    g.fillStyle = '#e8f4ff'; g.beginPath(); g.moveTo(88, 70); g.lineTo(168, 70); g.quadraticCurveTo(168, 110, 134, 129); g.quadraticCurveTo(168, 148, 168, 188); g.lineTo(88, 188); g.quadraticCurveTo(88, 148, 122, 129); g.quadraticCurveTo(88, 110, 88, 70); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#e8b84a'; g.beginPath(); g.moveTo(100, 184); g.quadraticCurveTo(128, 150, 156, 184); g.closePath(); g.fill(); g.beginPath(); g.moveTo(104, 84); g.lineTo(152, 84); g.quadraticCurveTo(140, 104, 128, 108); g.quadraticCurveTo(116, 104, 104, 84); g.fill(); }),
];
ICONES.forEach(m => scene.add(m));
// estrelinhas coloridas (confetes de luz)
const estrelaCv = (() => { const c = canvas(64, 64), g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.beginPath(); for (let k = 0; k < 10; k++) { const b = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 11 : 30; g.lineTo(32 + Math.cos(b) * r, 32 + Math.sin(b) * r); } g.closePath(); g.fill(); return c; })();
const COR_EST = ['#ffd23a', '#ff8ad0', '#7ad0ff', '#ffffff', '#ffa030', '#8af07a'];
const ESTRELAS = Array.from({ length: 46 }, (_, i) => { const m = sprite(estrelaCv, 0.12, 0.12, { color: COR_EST[i % 6], depthWrite: false }); scene.add(m); return m; });
const solHalo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 150))); scene.add(solHalo);

// ——— personagens ———
const ELENCO = {
  salomao: { pele: '#eec4a0', manto: '#3a5aa8', barra: '#f2c230', faixa: '#f2c230', coroa: '#f2c230', cabelo: '#4a2c1a', estilo: 'curto' },
  maeA: { pele: '#e2b98f', manto: '#4a8ab0', barra: '#f2e6c8', capuz: '#f2e6c8', cilios: true },
  maeB: { pele: '#c99a72', manto: '#b0603a', faixa: '#6a3a4a', capuz: '#7a3a5a', cilios: true },
  guarda: { pele: '#b98a62', manto: '#6a2a3a', barra: '#d8a83a', capacete: '#d0a24e', penacho: '#c0402a', barba: '#2a1d16', cabelo: '#2a1d16', estilo: 'curto' },
};
const HD = { salomao: 2, maeA: 2 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const TOMBO = {}; let DEITA = false;
function pessoa(k, x, z, p, luzc, y = 0, s = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(s);
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const COLO = { bebe: 'colo', armL: 0.6, bendL: -1.9, armR: 0.6, bendR: -1.9 };
const PARA_DIR = { armR: 1.2, bendR: -0.6, armL: -0.5, bendL: -0.6 };   // braços estendidos para a direita (entregar/receber)
const PARA_ESQ = { armL: 1.2, bendL: -0.6, armR: -0.5, bendR: -0.6 };   // braços estendidos para a esquerda
const PEITO_D = { armR: 0.75, bendR: -2.2 }; // mão no peito ("sou eu")
const ERGUE = { armL: 2.5, bendL: 0.3, armR: 2.5, bendR: 0.3 };

// figurantes com desenhos prontos
const ROUPAS = ['#5e7fa8', '#7a8a4a', '#8a4a6a', '#6a8a7a', '#8a6a9a', '#a87a3a', '#4a7a6a'];
const CAB = ['#2a1d16', '#3a2418', '#1e1612', '#6b4a30', '#4a3020'];
const PELES = ['#d9a87e', '#c99a72', '#b98a62', '#e2b98f', '#a87850'];
const mkTx = (p, D) => { const cv = canvas(400, 500), g = cv.getContext('2d'); g.scale(0.5, 0.5); g.translate(100, 0); drawRobed(g, p, D); return tex(cv); };
const mkCard = () => { const geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return m; };
// a corte: conselheiros e servos do palácio
const CORTE = Array.from({ length: 8 }, (_, i) => {
  const D = { pele: PELES[i % 5], manto: ROUPAS[i % 7], barra: i % 2 ? '#e6d3b0' : '#d8a83a', faixa: i % 3 === 0 ? '#c99a4a' : null, cabelo: CAB[i % 5], estilo: i % 4 === 3 ? 'careca' : 'curto', barba: i % 3 !== 1 ? (i % 4 === 0 ? '#e8e4dc' : CAB[(i + 2) % 5]) : null, turbante: i % 2 === 0 ? ['#e6d3b0', '#c9a46a', '#8aa8c8'][i % 3] : null };
  const lk = i % 2 ? -0.6 : 0.6;
  return {
    calmo: mkTx({ e: 'neutral', look: lk }, D), curva1: mkTx({ e: 'focus', look: 0, lean: lk > 0 ? -5 : 5, armL: 0.25, bendL: -0.5, armR: 0.25, bendR: -0.5 }, D),
    curva: mkTx({ e: 'happy', look: 0, lean: lk > 0 ? -12 : 12, armL: 0.3, bendL: -1.3, armR: 0.3, bendR: -1.3 }, D),
    cochicha: mkTx({ e: 'talk', look: lk, armR: 0.75, bendR: -2.0 }, D), espanto: mkTx({ e: 'surprised', look: 0, armL: 0.75, bendL: -2.2 }, D),
    espanto2: mkTx({ e: 'surprised', look: lk * 0.5, armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 }, D),
    feliz: mkTx({ e: 'happy', look: lk * 0.5 }, D), festa: mkTx({ e: 'happy', ...ERGUE }, D),
  };
});
const CORTE_POS = [[-1.4, -1.3], [-3.5, -0.6], [-3.5, 0.6], [-3.5, -2.8], [1.4, -1.3], [3.5, -0.6], [3.5, 0.6], [3.5, -2.8]]; // só os dois primeiros entram nos planos abertos
const CORTE_M = CORTE_POS.map(() => mkCard());
function figurante(m, x, z, map, luzc, y = 0, s = 1) { m.visible = true; m.position.set(x, y, z); m.scale.setScalar(s); m.material.map = map; m.material.needsUpdate = true; m.material.color.set(luzc); encara(m); }
function corte(L, pick, idx, pos) { CORTE_POS.forEach(([x, z], i) => { if (idx && !idx.includes(i)) return; if (pos) [x, z] = pos[idx.indexOf(i)]; figurante(CORTE_M[i], x, z, pick(CORTE[i], i), L); }); }
// o povo da cidade (adultos, crianças, uma idosa, um idoso)
const POVO = Array.from({ length: 13 }, (_, i) => {
  const crianca = i % 4 === 1, idoso = i === 6 || i === 10, mulher = i % 3 === 0;
  const D = { pele: PELES[(i + 1) % 5], manto: ROUPAS[(i + 3) % 7], barra: i % 2 ? '#e6d3b0' : null, cabelo: idoso ? '#e8e4dc' : CAB[i % 5], estilo: 'curto', barba: !crianca && !mulher && i % 2 ? (idoso ? '#e8e4dc' : CAB[i % 5]) : null, capuz: mulher && !crianca ? ['#e6d3b0', '#c98a6a', '#8aa8c8'][i % 3] : null, cilios: mulher };
  const p = { e: 'happy', look: (rnd(i) - 0.5) * 1.4, ...(crianca ? { armL: 2.4, bendL: 0.3 } : idoso ? { cajado: true, armL: 0.25, bendL: 0.1 } : i % 5 === 2 ? { jarro: true, armR: 2.6, bendR: 0.6 } : {}) };
  return { tx: mkTx(p, D), tx2: mkTx({ ...p, e: 'talk' }, D), s: crianca ? 0.62 : 1 };
});
const POVO_POS = [[-1.9, -2.6], [-0.7, -2.9], [0.6, -2.7], [1.8, -2.9], [-2.4, -4.2], [-1.2, -4.4], [0.0, -4.1], [1.2, -4.4], [2.4, -4.1], [-1.2, -1.4], [0.3, -1.5], [1.4, -1.3], [-0.1, -5.4]];
const POVO_M = POVO_POS.map(() => mkCard());

// ——— câmera ———
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a));
  cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k));
  cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k), lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1, l0, l1 || l0, fov]);
const SZ = -3.28;           // Salomão sentado no trono (z), sobre o estrado
const GZ = -1.2, GXX = -4.2; // o guarda, do lado esquerdo do salão (longe da mulher com o bebê, que fica à direita)
// 1 · o jovem rei no trono
P(0, 2.44, [0, 3.0, 9.2], [0, 2.2, 6.9], [0, 1.6, -3.2], [0, 1.3, -3.2], 46);
P(2.44, 5.92, [0.35, 1.45, -0.5], [0.3, 1.45, -0.9], [0, 1.25, SZ], null, 40);
// 2 · o sonho: a luz aparece; "pede qualquer coisa"
P(5.92, 8.15, [BX, 5.0, 0.5], [BX, 4.8, 0.3], [BX, 0.6, -1.45], null, 44);
P(8.15, 11.41, [DX, 1.4, 4.8], [DX, 1.45, 4.2], [DX, 1.75, 0], null, 44);
// 3 · recusa ouro, poder e vida longa; pede sabedoria para cuidar do povo
P(11.41, 17.72, [DX, 1.65, 4.4], [DX, 1.55, 3.7], [DX, 1.85, 0], [DX, 1.7, 0], 44);
P(17.72, 19.32, [CX, 2.7, 6.6], [CX, 2.6, 6.1], [CX, 1.0, -2.6], null, 44);
P(19.32, 22.64, [DX - 0.7, 1.5, 3.3], [DX + 0.5, 1.5, 3.1], [DX, 1.45, 0], null, 42);
// 4 · a luz se alegra, entrega a sabedoria; riqueza e honra
P(22.64, 27.48, [DX, 1.3, 5.2], [DX, 1.35, 5.8], [DX, 2.3, -0.6], null, 46);
P(27.48, 29.16, [DX, 1.4, 4.6], [DX, 1.4, 4.3], [DX, 1.8, 0], null, 44);
P(29.16, 32.93, [0, 2.1, 6.9], [0, 2.0, 6.6], [0, 1.2, -2.4], null, 46);
// 5 · as duas mulheres e o bebê
P(32.93, 35.33, [-0.4, 1.45, -0.6], [-0.4, 1.45, -0.95], [0, 1.25, SZ], null, 40);
P(35.33, 38.62, [0.3, 1.8, 7.4], [0.2, 1.7, 5.4], [0.2, 1.2, -1.2], [0, 1.2, -1.2], 44);
P(38.62, 40.82, [0.05, 1.4, 5.1], [0.05, 1.4, 4.8], [0.05, 1.15, 0.2], null, 40);
// 6 · o bebê vai para o colo do rei; o guarda traz a espada (sozinho, longe); a ordem; tudo congela
P(40.82, 42.21, [0, 1.45, 5.5], [0, 1.45, 5.3], [0, 1.15, -1.2], null, 40);
P(42.21, 43.56, [GXX + 0.1, 1.6, GZ + 4.4], [GXX + 0.1, 1.6, GZ + 4.1], [GXX + 0.1, 1.55, GZ], null, 42);
P(43.56, 45.76, [-0.05, 1.4, 1.3], [-0.05, 1.4, 1.05], [0, 1.25, -1.6], null, 40);
P(45.76, 48.99, [0, 2.0, 2.7], [0, 2.0, 2.5], [0, 1.5, -1.2], null, 42);
// 7 · a mãe verdadeira implora; Salomão entende; devolve o bebê
P(48.99, 52.96, [0.08, 1.45, 2.45], [0.08, 1.45, 2.2], [0.08, 1.3, -1.2], null, 40);
P(52.96, 56.88, [-1.15, 1.35, 1.35], [-1.15, 1.35, 1.1], [-1.05, 1.25, -1.4], null, 40);
P(56.88, 59.4, [-0.15, 1.4, 4.9], [-0.15, 1.4, 4.7], [-0.15, 1.15, -1.3], null, 40);
// 8 · um coração lúcido muda tudo
P(59.4, DUR, [0, 1.35, 3.6], [0, 1.9, 6.6], [0, 1.15, -1.3], [0, 1.2, -1.7], 42);

const AMB = {
  salao: { top: '#f2dcae', hor: '#f6e8c8', hs: '#fff4e6', hg: '#8a7458', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff6ea' },
  noite: { top: '#0c1634', hor: '#24345e', hs: '#9aaee0', hg: '#2a2440', hi: 1.3, kc: '#b0c0ff', ki: 0.9, luz: '#c8d0f0' },
  sonho: { top: '#4a2e8a', hor: '#f6c890', hs: '#fff0e0', hg: '#8a78b0', hi: 2.2, kc: '#ffe6c0', ki: 1.8, luz: '#fff4ec' },
  dia: { top: '#3f80d8', hor: '#f2e0b8', hs: '#fff4e6', hg: '#8a8460', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki;
  return a.luz;
}
const veu = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0, depthTest: false, depthWrite: false }));
veu.position.z = -0.3; veu.renderOrder = 999; cam.add(veu);

function estrelas(t, t0, cx, cy, cz, larg, alt, n = 46) { // caem devagar ao redor (acima da cabeça e dos lados, nunca no rosto)
  ESTRELAS.forEach((m, i) => { if (i >= n) return; const k = ((t - t0) * 0.28 + rnd(i)) % 1; let x = (rnd(i * 3) - 0.5) * larg; if (Math.abs(x) < 0.45) x += Math.sign(x || 1) * 0.45;
    m.visible = true; m.position.set(cx + x, cy + alt * (1 - k), cz + (rnd(i * 5) - 0.5) * 0.8 - 0.3); m.quaternion.copy(cam.quaternion); m.rotateZ(t * 2 + i); m.material.opacity = Math.min(1, (t - t0) * 3) * (k < 0.85 ? 1 : (1 - k) / 0.15); });
}

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  ceu.position.copy(cam.position);
  const lugar = t < 5.92 ? 'salao' : t < 8.15 ? 'noite' : t < 17.72 ? 'sonho' : t < 19.32 ? 'dia' : t < 29.16 ? 'sonho' : 'salao';
  const L = ambiente(AMB[lugar]);
  const chave = [[14.62, 17.72], [27.48, 29.16], [42.21, 52.96], [56.88, 59.4]].some(([a, b]) => t >= a && t < b);
  const B = s => !chave && blinkAt(t, s);
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in TOMBO) delete TOMBO[k]; DEITA = false;
  CORTE_M.forEach(m => m.visible = false); POVO_M.forEach(m => m.visible = false);
  Object.values(LUZ).forEach(m => m.visible = false); ICONES.forEach(m => m.visible = false); ESTRELAS.forEach((m, i) => { m.visible = false; m.material.color.set(COR_EST[i % 6]); });
  facho.visible = false; solHalo.visible = false; coberta.visible = false;
  const riq = ease(t, 30.92, 31.5); BAUS.forEach(b => b.visible = t >= 30.92 && lugar === 'salao'); bauMats.forEach(m => { m.opacity = riq; m.transparent = riq < 1; m.depthWrite = riq >= 1; });
  const SAL = { e: 'neutral', blink: false, look: 0 };

  if (t < 2.44) {
    // ——— 1 · o salão do trono; o jovem rei ———
    corte(L, (T, i) => T.calmo, [0, 4]);
    pessoa('salomao', 0, SZ, { ...SAL, e: 'focus', blink: B(1), sentado: true, armL: 0.35, bendL: -0.6, armR: 0.35, bendR: -0.6 }, L, ES);
  } else if (t < 5.92) {
    // recém-coroado: meio tímido, depois sorri
    corte(L, (T, i) => (i % 2 ? T.cochicha : T.calmo), [0, 4]);
    const sorri = t > 4.6;
    pessoa('salomao', 0, SZ, { e: sorri ? 'happy' : 'surprised', blink: B(1), look: sorri ? 0 : 0.5, sentado: true, rubor: sorri ? 0.8 : 0.4, armL: 0.35, bendL: -0.6, armR: sorri ? 0.8 : 0.35, bendR: sorri ? -2.1 : -0.6 }, L, ES);
  } else if (t < 8.15) {
    // ——— 2 · dormindo; a luz aparece no quarto ———
    const k = ease(t, 6.77, 7.4);
    coberta.visible = true; DEITA = true;
    pessoa('salomao', BX, -0.3, { e: 'sleep', blink: false, armL: 0.3, bendL: 0.1, armR: 0.3, bendR: 0.1 }, L, 0.62);
    luz(t, BX, 1.5, -3.0, 1.6, k * 0.9);
  } else if (t < 11.41) {
    // no sonho: de pé diante da luz, surpreso; "pede qualquer coisa"
    const pulsa = t > 9.68 ? 0.08 * Math.sin((t - 9.68) * 3.2) : 0;
    luz(t, DX, 3.3, -2.6, 2.6 + pulsa * 3, 0.95);
    pessoa('salomao', DX, 0, { e: t > 9.6 ? 'happy' : 'surprised', blink: B(1), look: 0, armL: 0.5, bendL: 0.2, armR: 0.5, bendR: 0.2, brilho: 0.25 }, L);
  } else if (t < 16.28) {
    // ——— 3 · ouro, poder, vida longa aparecem; ele olha cada um; depois balança a cabeça e afasta com a mão, e eles se apagam ———
    luz(t, DX, 3.5, -2.6, 2.4, 0.85);
    const ap = [12.53, 13.29, 13.65], some = ease(t, 15.3, 15.95);
    ICONES.forEach((m, i) => { const k = ease(t, ap[i], ap[i] + 0.22); if (k <= 0) return; m.visible = true; m.position.set(DX + (i - 1) * 0.5, 2.35 + (i === 1 ? 0.16 : 0) + Math.sin(t * 2 + i) * 0.03, 0.2); m.quaternion.copy(cam.quaternion); m.material.opacity = k * (1 - some); });
    const olha = t < 12.53 ? 0 : t < 13.29 ? -0.8 : t < 13.65 ? 0 : 0.8;
    const nao = t > 14.62 && t < 15.95, d = t - 14.62, balanca = nao ? Math.sin(d * 9) : 0, empurra = nao ? Math.sin(d * 5.5) : 0;
    pessoa('salomao', DX, 0, { e: nao ? 'sad' : t > 12.53 ? 'surprised' : 'neutral', blink: nao ? false : B(1), look: nao ? balanca : olha, lean: balanca * 2,
      ...(nao ? { armR: 1.75 + empurra * 0.35, bendR: -0.2 - empurra * 0.25, armL: 1.75 - empurra * 0.35, bendL: -0.2 + empurra * 0.25 } : { armL: 0.3, bendL: 0.1, armR: 0.3, bendR: 0.1 }) }, L);
  } else if (t < 17.72) {
    // pede sabedoria: mãos juntas; em "sabedoria" um brilho dourado acende em volta da cabeça
    luz(t, DX, 3.4, -2.6, 2.4, 0.9);
    const sb = ease(t, 16.96, 17.4);
    if (sb > 0) { solHalo.visible = true; solHalo.position.set(DX, 1.45, -0.2); solHalo.scale.set(1.5, 1.5, 1); solHalo.material.opacity = 0.95 * sb; solHalo.quaternion.copy(cam.quaternion);
      ESTRELAS.forEach((m, i) => { if (i >= 10) return; const a = t * 1.6 + i / 10 * Math.PI * 2; m.visible = true; m.position.set(DX + Math.cos(a) * 0.62, 1.45 + Math.sin(a) * 0.5 + 0.15, 0.05); m.quaternion.copy(cam.quaternion); m.rotateZ(t * 2 + i); m.material.color.set(i % 2 ? '#ffd23a' : '#fff2a0'); m.material.opacity = sb; }); }
    pessoa('salomao', DX, 0, { e: talk(t, 16.28, 17.7) ? 'talk' : 'focus', blink: false, look: 0, ...ORA, lean: -2, brilho: 0.3 + 0.7 * sb }, L);
  } else if (t < 19.32) {
    // "pra cuidar desse povo": o povo na praça
    POVO_POS.forEach(([x, z], i) => figurante(POVO_M[i], CX + x, z, Math.floor(t * 3 + i) % 4 === 0 ? POVO[i].tx2 : POVO[i].tx, L, -Math.abs(Math.sin(t * 4 + i)) * 0.02, POVO[i].s));
  } else if (t < 22.64) {
    // a calma dele: sereno, de olhos fechados, mãos juntas
    luz(t, DX, 3.4, -2.6, 2.4, 0.85);
    pessoa('salomao', DX, 0, { e: 'sereno', blink: false, look: 0, ...ORA, brilho: 0.35, bob: Math.sin(t * 1.5) * 0.004 }, L);
  } else if (t < 27.48) {
    // ——— 4 · a luz cresce, alegre; estrelinhas coloridas caem ———
    const k = ease(t, 23.3, 24.8);
    luz(t, DX, 3.5, -2.6, 2.4 + k * 1.0, 0.9 + k * 0.1);
    if (t > 24.0) estrelas(t, 24.0, DX, 2.1, 0, 3.0, 2.6);
    pessoa('salomao', DX, 0, { e: t > 26.3 ? 'happy' : 'surprised', blink: B(1), look: 0, ...(t > 26.3 ? { armL: 1.0, bendL: -0.4, armR: 1.0, bendR: -0.4 } : ORA), brilho: 0.35 }, L);
  } else if (t < 29.16) {
    // entrega a sabedoria: um facho de luz desce sobre ele (atrás do corpo)
    const k = ease(t, 27.6, 28.31), b = ease(t, 28.31, 28.9);
    luz(t, DX, 3.5, -2.6, 3.2, 1.0);
    facho.visible = true; facho.position.set(DX, 3.3 - 2.3 * k * 0.5, -0.6); facho.scale.set(1, 2.3 * k + 0.01, 1); facho.material.opacity = 0.28 * k;
    pessoa('salomao', DX, 0, { e: b > 0.5 ? 'happy' : 'sereno', blink: false, look: 0, armL: lerp(0.75, 1.0, b), bendL: lerp(-2.2, -0.4, b), armR: lerp(0.75, 1.0, b), bendR: lerp(-2.2, -0.4, b), brilho: 0.35 + b * 0.65 }, L);
  } else if (t < 32.93) {
    // de volta ao salão: riqueza (baús de ouro) e honra (a corte se curva)
    const cv = (t - 31.82) / 0.35;
    corte(L, (T, i) => (cv < 0 ? T.calmo : cv < 1 ? T.curva1 : T.curva), [0, 4]);
    if (t > 30.92 && t < 32.4) { solHalo.visible = true; solHalo.position.set(0, ES + 0.8, -3.0); solHalo.scale.set(4.4, 2.2, 1); solHalo.material.opacity = 0.35 * Math.sin(Math.PI * clamp((t - 30.92) / 1.48)); solHalo.quaternion.copy(cam.quaternion); }
    pessoa('salomao', 0, SZ, { e: 'happy', blink: B(1), look: 0, sentado: true, armL: 0.35, bendL: -0.6, armR: 0.35, bendR: -0.6 }, L, ES);
  } else if (t < 35.33) {
    // ——— 5 · "o mais doido vem depois": o rei ouve um barulho e olha ———
    corte(L, (T, i) => T.cochicha, [0, 4]);
    pessoa('salomao', 0, SZ, { e: t > 34.0 ? 'confuso' : 'neutral', blink: B(1), look: t > 34.0 ? 0.8 : 0, sentado: true, armL: 0.35, bendL: -0.6, armR: 0.35, bendR: -0.6 }, L, ES);
  } else if (t < 38.62) {
    // as duas entram discutindo; uma segura o bebê, a outra estica os braços para ele
    const k = ease(t, 35.33, 36.6), anda = t < 36.5;
    corte(L, (T, i) => (t > 37.3 ? T.espanto : T.calmo), [0, 4]);
    pessoa('salomao', 0, SZ, { e: 'surprised', blink: B(1), look: 0, sentado: true, armL: 0.35, bendL: -0.6, armR: 0.35, bendR: -0.6 }, L, ES);
    const bri = t > 37.34, gr = Math.floor(t * 4) % 2;
    pessoa('maeA', lerp(0.95, -0.55, k), -0.2, { e: bri ? (gr ? 'grita' : 'angry') : 'sad', blink: B(2), look: 1, ...(anda ? passo(t, 8) : {}), ...(bri ? { armR: 1.2, bendR: -0.4, armL: 0.3, bendL: 0.1, lean: 3 } : {}) }, L);
    pessoa('maeB', lerp(1.65, 0.65, k), -0.1, { e: bri ? (gr ? 'angry' : 'grita') : 'focus', blink: B(3), look: -1, ...COLO, bebeAcordado: t > 38.08, ...(anda ? passo(t, 8, 1) : {}), lean: bri ? -3 : 0 }, L);
  } else if (t < 40.82) {
    // "cada uma jurando que é a mãe": mão no peito, uma depois da outra
    const a = t < 39.58, gr = Math.floor(t * 4) % 2;
    pessoa('maeA', -0.55, -0.2, { e: a ? (gr ? 'grita' : 'talk') : 'angry', blink: false, look: a ? 0 : 1, ...(a ? { ...PEITO_D, armL: 0.3, bendL: 0.1, lean: -2 } : { armR: 1.2, bendR: -0.4 }) }, L);
    pessoa('maeB', 0.65, -0.1, { e: !a ? (gr ? 'grita' : 'talk') : 'angry', blink: false, look: !a ? 0 : -1, ...COLO, bebeAcordado: true, lean: !a ? 3 : 0 }, L);
  } else if (t < 42.21) {
    // ——— 6 · o rei desce do trono e manda trazer a espada: aponta para a esquerda, para longe da mulher com o bebê ———
    const aponta = t >= 41.7;
    pessoa('salomao', -1.0, -1.4, { e: talk(t, 41.9, 42.2) ? 'talk' : 'focus', blink: false, look: aponta ? -1 : 0.5, ...(aponta ? { armL: 1.5, bendL: 0.05, armR: 0.3, bendR: 0.1 } : { armL: 0.3, bendL: 0.1, armR: 0.3, bendR: 0.1 }) }, L);
    pessoa('maeA', 0.05, -1.0, { e: 'sad', blink: false, look: -1, ...ORA }, L);
    pessoa('maeB', 1.05, -1.4, { e: 'focus', blink: false, look: -1, ...COLO }, L);
  } else if (t < 43.56) {
    // o guarda chega com a espada erguida, sozinho e longe de todos; hesita
    const k = ease(t, 42.21, 42.9), anda = t < 42.85;
    pessoa('guarda', lerp(GXX - 0.2, GXX + 0.25, k), GZ, { e: t > 42.95 ? 'sad' : 'surprised', blink: false, look: 1, suor: t > 42.95, armR: 2.3, bendR: 0.2, espada: 0.3, armL: 0.75, bendL: -2.2, lean: t > 42.95 ? 4 : 0, ...(anda ? passo(t, 8) : {}) }, L);
  } else if (t < 45.76) {
    // a ordem: o rei fala, calmo (o bebê continua com a mulher, longe daqui)
    pessoa('salomao', -0.05, -1.6, { e: talk(t, 43.56, 45.5) ? 'talk' : 'focus', blink: false, look: 0.6, armR: 1.0, bendR: -1.9, armL: 0.3, bendL: 0.1 }, L);
  } else if (t < 48.99) {
    // tudo congela: todos de boca aberta, ninguém se mexe
    pessoa('salomao', 0, -2.75, { e: 'focus', blink: false, look: 0, armL: 0.3, bendL: 0.1, armR: 0.3, bendR: 0.1 }, L, ES);
    pessoa('maeA', -0.4, -0.9, { e: 'panico', blink: false, look: 0, ...ORA, lean: 2 }, L);
    pessoa('maeB', 0.4, -0.9, { e: 'surprised', blink: false, look: 0, ...COLO }, L);
  } else if (t < 52.96) {
    // ——— 7 · a mãe verdadeira implora; "entrega pra outra" (aponta para a outra) ———
    const ent = t >= 50.68, gr = talk(t, 49.5, 52.6);
    pessoa('maeA', -0.2, -1.0, { e: gr && Math.floor(t * 3) % 2 ? 'grita' : 'sad', blink: false, look: ent && t < 51.6 ? 1 : -1, lagrima: ease(t, 49.3, 49.8), ...(ent && t < 52.2 ? { armR: 1.35, bendR: -0.15, armL: 0.75, bendL: -2.2, lean: -2 } : { ...ORA, lean: -6 }) }, L);
    pessoa('maeB', 0.55, -1.4, { e: 'focus', blink: false, look: -1, ...COLO }, L);
  } else if (t < 56.88) {
    // Salomão entende quem ama de verdade
    const ent = t >= 54.2, fel = t >= 54.8;
    pessoa('salomao', -1.0, -1.4, { e: fel ? 'happy' : ent ? 'surprised' : 'focus', blink: false, look: fel ? 1 : 0.3, armL: 0.3, bendL: 0.1, ...(fel ? { armR: 0.9, bendR: -2.0 } : { armR: 0.3, bendR: 0.1 }), brilho: fel ? 0.35 : 0 }, L);
  } else if (t < 59.4) {
    // devolve o bebê para a mãe certa, de mão em mão
    // o rei aponta a mãe verdadeira; a mulher de marrom entrega o bebê direto a ela, de mão em mão (57,6)
    const passa = t >= 57.6, v = ease(t, 57.75, 58.15), aponta = t >= 56.95;
    pessoa('salomao', -1.05, -1.6, { e: 'happy', blink: false, look: 1, armL: 0.3, bendL: 0.1, ...(aponta ? { armR: 1.55, bendR: 0.05 } : { armR: 0.3, bendR: 0.1 }) }, L);
    pessoa('maeB', 0.75, -1.3, { e: 'sad', blink: false, look: -1, ...(passa ? { armL: 0.3, bendL: 0.1, armR: 0.3, bendR: 0.1 } : t > 57.0 ? { ...PARA_ESQ, bebe: 'maos', bebeAcordado: true } : { ...COLO, bebeAcordado: true }), lean: passa ? 0 : -4 * ease(t, 57.0, 57.4) }, L);
    pessoa('maeA', -0.1, -1.3, { e: passa ? 'happy' : 'surprised', blink: false, look: 1, lagrima: 1, ...(passa ? (v < 1 ? { ...PARA_DIR, bebe: 'maos', bebeAcordado: true } : { ...COLO, bebeAcordado: true }) : t > 57.0 ? PARA_DIR : ORA), lean: passa ? 4 * (1 - v) : 4 * ease(t, 57.0, 57.4) }, L);
  } else {
    // ——— 8 · a mãe com o filho, o rei sorrindo, a corte feliz ———
    const k = ease(t, 59.6, 60.8);
    corte(L, (T, i) => (i % 2 ? T.feliz : T.festa), [0, 4, 1, 5], [[-1.2, -2.3], [1.2, -2.3], [-0.95, -3.0], [0.95, -3.0]]);
    solHalo.visible = true; solHalo.position.set(0, 1.3, -1.8); solHalo.scale.set(3.6, 3.6, 1); solHalo.material.opacity = 0.35 * k; solHalo.quaternion.copy(cam.quaternion);
    pessoa('salomao', -0.55, -1.4, { e: 'happy', blink: B(1), look: 1, armL: 0.3, bendL: 0.1, armR: 0.3, bendR: 0.1, brilho: 0.3 * k }, L);
    pessoa('maeA', 0.42, -1.3, { e: 'happy', blink: B(2), look: 0, ...COLO, bebeAcordado: true, lagrima: 1 - ease(t, 61.5, 62.3), bob: Math.sin(t * 3) * 0.004 }, L);
  }
  for (const c of Object.values(cards)) if (c.m.visible) encara(c.m);
  for (const k in TOMBO) { const m = cards[k].m; m.rotation.z = -TOMBO[k]; }
  if (DEITA) cards.salomao.m.rotation.set(-Math.PI / 2, 0, 0); // deitado de costas na cama, visto de cima
  veu.material.opacity = 0; // sem escurecer: a última palavra termina no fim do áudio
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
