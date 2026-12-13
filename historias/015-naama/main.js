// 012 · Naamã no rio Jordão — estilo Cartoon 3D. Sem texto, letras ou números. Deus aparece só como LUZ.
// A doença de pele aparece leve: manchas claras nas bochechas e nas mãos, que somem na última subida do rio.
// Linha do tempo = narração (012_naama.mp3); cada evento cai no segundo da palavra dele.
// Lugares: pátio do palácio na Síria (x = 0), sala da casa de Naamã (x = -200), estrada e casa de Eliseu em Israel (x = 200),
// o rio Jordão (x = 400), a sala de Eliseu (x = 600).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 55.12;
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
const encara = m => { m.rotation.set(0, Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z), 0); };
const textura = (cor, pinta, rep) => { const c = canvas(512, 512), g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 512, 512); pinta(g); const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t; };
const brilhoCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, `rgba(${r},${g2},${b},1)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };
const glowMat = (cv, o = 0) => new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false });
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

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
{ const chao = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1000), toon('#ffffff', { map: chaoTx })); chao.rotation.x = -Math.PI / 2; scene.add(chao); }
function arvore(x, z, s = 1, cor = '#6a9a4a') { // oliveira: tronco curto e copa redonda
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.16 * s, 0.26 * s, 1.8 * s, 8), toon('#7a5a3a')), x, 0.9 * s, z, 0.03);
  for (const [u, v, w, r] of [[0, 2.2, 0, 1.0], [-0.7, 1.9, 0.2, 0.75], [0.7, 2.0, -0.2, 0.8], [0.1, 2.7, -0.2, 0.7]]) add(scene, new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), toon(cor)), x + u * s, v * s, z + w * s, 0.045);
}
function palmeira(x, z, h) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function morro(x, z, r, h, cor) { const m = add(scene, new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon(cor)), x, 0, z, 0); m.scale.y = h / r; return m; }
function junco(x, z, s = 1) { for (let k = 0; k < 5; k++) { const c = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.04 * s, (0.9 + rnd(x * 7 + z * 3 + k) * 0.6) * s, 4), toon(k % 2 ? '#5a9a3e' : '#7ab04a')), x + (k - 2) * 0.09 * s, 0.45 * s, z + rnd(k + x) * 0.1, 0.01); c.rotation.z = (k - 2) * 0.12; } }
function lamparina(x, z, h = 1.3) { // lamparina de pé (chama parada, sem pisca)
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.12, h, 8), toon('#8a6a3a')), x, h / 2, z, 0.02);
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.12, 0.18, 12), toon('#c9a441')), x, h + 0.08, z, 0.02);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.32, 8), new THREE.MeshBasicMaterial({ color: '#ffb040' })), x, h + 0.33, z, 0.015);
}

// ——— PÁTIO DO PALÁCIO NA SÍRIA (x = 0) ———
{
  const piso = textura('#e6d6b2', g => { g.strokeStyle = 'rgba(140,110,70,.4)'; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,250,230,${.1 + rnd(i) * .1})`; g.fillRect(rnd(i * 3) * 512, rnd(i * 5) * 512, 8, 4); } }, 1); piso.repeat.set(6, 6);
  add(scene, new THREE.Mesh(box(26, 0.06, 26), toon('#ffffff', { map: piso })), 0, 0.03, -2, 0);
  const tp = textura('#a8323a', g => { g.fillStyle = '#e6b84a'; g.fillRect(0, 0, 44, 512); g.fillRect(468, 0, 44, 512); }, 1); tp.repeat.set(1, 4);
  const tap = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 16), toon('#ffffff', { map: tp })); tap.rotation.x = -Math.PI / 2; add(scene, tap, 0, 0.065, -3, 0);
  // fachada do palácio com portão e duas torres
  const muro = textura('#e2c89a', g => { for (const [y, c] of [[40, '#3a6ac0'], [66, '#c9a441'], [440, '#3a6ac0']]) { g.fillStyle = c; g.fillRect(0, y, 512, 16); } g.strokeStyle = 'rgba(150,110,60,.3)'; g.lineWidth = 3; for (let y = 120; y < 420; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); } }, 1); muro.repeat.set(3, 1);
  add(scene, new THREE.Mesh(box(26, 7, 0.8), toon('#ffffff', { map: muro })), 0, 3.5, -11, 0.05);
  add(scene, new THREE.Mesh(box(3.4, 4.4, 0.3), toon('#5a3a22')), 0, 2.2, -10.5, 0.04);
  for (const s of [-1, 1]) {
    add(scene, new THREE.Mesh(box(3, 9, 3), toon('#d8b886')), s * 5, 4.5, -11, 0.05);
    for (let i = 0; i < 4; i++) add(scene, new THREE.Mesh(box(0.55, 0.6, 3.1), toon('#d8b886')), s * 5 - 1.2 + i * 0.8, 9.3, -11, 0.03);
    // estandartes lisos (sem símbolos)
    add(scene, new THREE.Mesh(box(1.1, 3.4, 0.06), toon('#b8323a')), s * 5, 5.5, -9.45, 0.03);
    add(scene, new THREE.Mesh(box(1.1, 0.3, 0.07), toon('#e6b84a')), s * 5, 4.0, -9.43, 0.02);
    palmeira(s * 9, -9, 4.2); palmeira(s * 12, -7, 3.6);
  }
}
// ——— SALA DA CASA DE NAAMÃ (x = -200) ———
const CX = -200;
{
  const pisoTx = textura('#efe4c8', g => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { if ((i + j) % 2) { g.fillStyle = '#d8c49a'; g.fillRect(i * 64, j * 64, 64, 64); } } }, 1); pisoTx.repeat.set(3, 3);
  add(scene, new THREE.Mesh(box(11, 0.06, 12), toon('#ffffff', { map: pisoTx })), CX, 0.03, 1, 0);
  const par = textura('#e8d0a4', g => { for (const [y, c] of [[40, '#3a8a7a'], [64, '#c0402a'], [430, '#3a8a7a']]) { g.fillStyle = c; g.fillRect(0, y, 512, 14); } g.fillStyle = '#c9a441'; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(32 + i * 64, 250, 12, 0, 7); g.fill(); } }, 1); par.repeat.set(2, 1);
  add(scene, new THREE.Mesh(box(11, 5, 0.3), toon('#ffffff', { map: par })), CX, 2.5, -4, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 5, 12), toon('#dcc496')), CX + s * 5.5, 2.5, 1, 0.04);
  add(scene, new THREE.Mesh(box(11, 0.3, 12), toon('#7a5432')), CX, 5, 1, 0);
  // janela com o céu da tarde e cortinas
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.7), new THREE.MeshBasicMaterial({ color: '#f6b878' })), CX + 2.6, 2.4, -3.84, 0);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.6), new THREE.MeshBasicMaterial({ color: '#c9a0c0' })), CX + 2.6, 2.95, -3.83, 0);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.35, 2.0, 0.08), toon('#8a3a5a')), CX + 2.6 + s * 0.85, 2.4, -3.78, 0.02);
  add(scene, new THREE.Mesh(box(2.0, 0.14, 0.2), toon('#7a5432')), CX + 2.6, 3.35, -3.78, 0.02);
  // banco baixo com almofadas
  add(scene, new THREE.Mesh(box(3.4, 0.4, 0.8), toon('#8a5a2a')), CX - 1.6, 0.2, -3.3, 0.03);
  for (let i = 0; i < 3; i++) add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 10), toon(['#c0402a', '#3a6ac0', '#e6b84a'][i])), CX - 2.7 + i * 1.1, 0.55, -3.45, 0.025).scale.set(1.2, 0.6, 0.7);
  lamparina(CX - 4, -3.2); lamparina(CX + 4.2, -3.2);
  // tapete redondo
  const tr = new THREE.Mesh(new THREE.CircleGeometry(1.6, 40), toon('#a8323a')); tr.rotation.x = -Math.PI / 2; add(scene, tr, CX, 0.07, 0, 0);
  const tr2 = new THREE.Mesh(new THREE.RingGeometry(1.35, 1.5, 40), toon('#e6b84a')); tr2.rotation.x = -Math.PI / 2; add(scene, tr2, CX, 0.075, 0, 0);
}
// almofada da senhora (ela fica sentada sobre ela)
const ALMOF = add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 10), toon('#6a3a8a')), CX - 0.6, 0.1, -0.95, 0.025); ALMOF.scale.set(1.3, 0.32, 0.9);
const JARRO_CHAO = (() => { const g = new THREE.Group(); scene.add(g); add(g, new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), toon('#c8683a')), 0, 0.17, 0, 0.02); add(g, new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.12, 10), toon('#c8683a')), 0, 0.36, 0, 0.015); return g; })();

// ——— ISRAEL: estrada e a casa de Eliseu (x = 200) ———
const IX = 200;
let PORTA;
{
  const est = new THREE.Mesh(new THREE.PlaneGeometry(40, 2.4), toon('#dcc89a')); est.rotation.x = -Math.PI / 2; add(scene, est, IX - 6, 0.01, 0.3, 0);
  for (let i = 0; i < 40; i++) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.06 + rnd(i) * 0.08, 0), toon('#a89c8a')), IX - 20 + i, 0.03, rnd(i * 3) > .5 ? 1.6 + rnd(i) * 0.3 : -1.0 - rnd(i) * 0.3, 0.015); m.scale.y = 0.6; }
  // a casa: barro claro, teto plano com mureta, porta de madeira, janelinha
  const H = new THREE.Group(); H.position.set(IX + 2.6, 0, -2.7); scene.add(H);
  const barro = textura('#dcb47a', g => { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,230,190' : '150,110,60'},${.1 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 6 + rnd(i) * 10, 3 + rnd(i) * 5, 0, 0, 7); g.fill(); } }, 1);
  add(H, new THREE.Mesh(box(3.8, 2.8, 3.0), toon('#ffffff', { map: barro })), 0, 1.4, 0, 0.05);
  add(H, new THREE.Mesh(box(4.0, 0.25, 3.2), toon('#b8905a')), 0, 2.9, 0, 0.04);
  add(H, new THREE.Mesh(box(4.0, 0.35, 0.15), toon('#dcb47a')), 0, 3.2, 1.52, 0.03);
  add(H, new THREE.Mesh(box(1.18, 2.12, 0.06), toon('#2a1a14')), 0, 1.06, 1.49, 0);       // vão escuro da porta
  add(H, new THREE.Mesh(box(1.3, 0.16, 0.2), toon('#6a4022')), 0, 2.16, 1.52, 0.02);
  const pg = new THREE.Group(); pg.position.set(-0.56, 0, 1.53); H.add(pg);
  add(pg, new THREE.Mesh(box(1.1, 2.05, 0.08), toon('#8a5a30')), 0.55, 1.03, 0, 0.03);
  for (let i = 0; i < 4; i++) add(pg, new THREE.Mesh(box(0.03, 2.0, 0.09), toon('#6a4022')), 0.14 + i * 0.27, 1.03, 0.005, 0);
  add(pg, new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), toon('#c9a441')), 0.95, 1.05, 0.07, 0.01);
  PORTA = pg;
  add(H, new THREE.Mesh(box(0.6, 0.5, 0.06), toon('#2a1a14')), 1.2, 1.9, 1.49, 0.02);
  for (const [x, z] of [[-3.2, 0.6], [-1.9, 1.4]]) add(H, new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 8), toon('#c8683a')), x + 1, 0.26, z, 0.02).scale.y = 1.1;
  arvore(IX + 6.0, -3.5, 1.1); arvore(IX - 1.4, -5.5, 1.0); arvore(IX - 6, -4.0, 1.2); arvore(IX + 9, -7, 1.0);
  for (const [x, z, r, h, c] of [[-20, -60, 30, 10, '#a8b070'], [20, -70, 40, 14, '#98a868'], [55, -55, 25, 9, '#b0b478'], [-55, -50, 22, 8, '#a8a870']]) morro(IX + x, z, r, h, c);
}
// ——— O RIO JORDÃO (x = 400) ———
const WX = 400, MARGEM = 3.0;
const aguaTx = textura('#3f8fc8', g => { for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(200,236,255,${.25 + rnd(i) * .3})`; g.beginPath(); g.ellipse(rnd(i * 3) * 512, rnd(i * 7) * 512, 30 + rnd(i) * 40, 3, 0, 0, 7); g.fill(); } }, 1); aguaTx.repeat.set(10, 3);
{
  const areia = new THREE.Mesh(new THREE.PlaneGeometry(80, 14), toon('#e2cc96')); areia.rotation.x = -Math.PI / 2; add(scene, areia, WX, 0.012, MARGEM + 7, 0);
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(80, 14), toon('#ffffff', { map: aguaTx, emissive: new THREE.Color('#1c5a8a'), emissiveIntensity: 0.45 })); agua.rotation.x = -Math.PI / 2; add(scene, agua, WX, 0.02, MARGEM - 7, 0);
  const outra = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), toon('#c8b47a')); outra.rotation.x = -Math.PI / 2; add(scene, outra, WX, 0.015, MARGEM - 14 - 15, 0);
  for (let i = 0; i < 26; i++) junco(WX - 14 + i * 1.1 + rnd(i) * 0.5, MARGEM - 14.3 - rnd(i * 2) * 0.6, 1.2);
  for (let i = 0; i < 10; i++) { const x = WX - 9 + i * 2 + rnd(i) * 0.8; if (Math.abs(x - WX) < 2.2) continue; junco(x, MARGEM + 0.25 + rnd(i * 3) * 0.3, 0.9); }
  for (const [x, z, h] of [[-6, -13.5, 4.2], [-3.2, -15.5, 3.6], [3.5, -14, 4.6], [6.5, -16, 3.8], [10, -13.5, 4.0], [-10, -15, 4.4], [0.8, -18, 3.4]]) palmeira(WX + x, MARGEM + z + 0.5, h);
  for (const [x, z, r, h, c] of [[-30, -60, 30, 11, '#a8a870'], [15, -70, 42, 15, '#98a468'], [50, -50, 25, 9, '#b0a874']]) morro(WX + x, z, r, h, c);
  palmeira(WX - 5.5, MARGEM + 3.5, 3.8); palmeira(WX + 6, MARGEM + 4.5, 4.0);
}
const AGUA = scene.children.find(m => m.material && m.material.map === aguaTx);
// ondas (anéis) e gotas na água
const ANEIS = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 40), new THREE.MeshBasicMaterial({ color: '#e8f8ff', transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
const GOTAS = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: '#9ad8ff' })); scene.add(m); return m; });
// ——— SALA DE ELISEU (x = 600): simples, paredes de barro ———
const EX0 = 600;
{
  const barro = textura('#d8b07a', g => { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,230,190' : '150,110,60'},${.1 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 6 + rnd(i) * 10, 3 + rnd(i) * 5, 0, 0, 7); g.fill(); } }, 1);
  add(scene, new THREE.Mesh(box(8, 0.06, 8), toon('#b89a6a')), EX0, 0.03, 0, 0);
  add(scene, new THREE.Mesh(box(8, 4, 0.3), toon('#ffffff', { map: barro })), EX0, 2, -2.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 4, 8), toon('#d0a870')), EX0 + s * 3.5, 2, 0, 0.04);
  add(scene, new THREE.Mesh(box(8, 0.3, 8), toon('#6a4a2a')), EX0, 4, 0, 0);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ color: '#bfe0f6' })), EX0 - 1.6, 2.2, -2.44, 0);
  add(scene, new THREE.Mesh(box(1.1, 0.1, 0.15), toon('#6a4a2a')), EX0 - 1.6, 1.72, -2.4, 0.02);
  const tap = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.4), toon('#8a9a6a')); tap.rotation.x = -Math.PI / 2; add(scene, tap, EX0, 0.07, -0.8, 0);
  // mesinha com pão e uma lamparina de barro
  add(scene, new THREE.Mesh(box(0.9, 0.35, 0.5), toon('#7a5432')), EX0 + 1.5, 0.18, -1.7, 0.03);
  add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), toon('#d8a85a')), EX0 + 1.3, 0.42, -1.7, 0.02).scale.set(1.3, 0.6, 1);
  add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), toon('#c8683a')), EX0 + 1.75, 0.42, -1.7, 0.02).scale.set(1.4, 0.6, 1);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 6), new THREE.MeshBasicMaterial({ color: '#ffb040' })), EX0 + 1.86, 0.52, -1.7, 0.01);
  for (const [x, c] of [[-2.8, '#c8683a'], [-2.4, '#b8583a'], [2.8, '#c8683a']]) add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 8), toon(c)), EX0 + x, 0.24, -2.1, 0.02).scale.y = 1.15;
}

// ——— a luz (Deus só como luz) ———
const raiosCv = (() => { const c = canvas(512, 512), g = c.getContext('2d');
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; g.save(); g.translate(256, 256); g.rotate(a); const gr = g.createLinearGradient(0, 0, 250, 0); gr.addColorStop(0, 'rgba(255,236,170,.7)'); gr.addColorStop(1, 'rgba(255,236,170,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(250, -22); g.lineTo(250, 22); g.closePath(); g.fill(); g.restore(); }
  return c; })();
const LUZ = { halo: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 150))), nucleo: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 255, 235))), raios: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(raiosCv)) };
Object.values(LUZ).forEach(m => scene.add(m));
function luz(t, x, y, z, s, o) {
  for (const [k, f, a] of [['raios', 1.7, 0.4], ['halo', 1.2, 0.75], ['nucleo', 0.45, 1.0]]) {
    const m = LUZ[k]; m.visible = o > 0; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); if (k === 'raios') m.rotateZ(t * 0.12); m.scale.setScalar(s * f); m.material.opacity = o * a;
  }
}
// estrelinhas de brilho (cores vivas) quando a pele fica limpa
const estrelaCv = cor => { const c = canvas(128, 128), g = c.getContext('2d'); g.translate(64, 64); g.beginPath(); for (let k = 0; k < 8; k++) { const a = -Math.PI / 2 + k * Math.PI / 4, r = k % 2 ? 16 : 56; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fillStyle = cor; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); return c; };
const COR_EST = ['#ffe14a', '#ffffff', '#7ad8ff', '#ffb0d8', '#b8ff8a'];
const ESTRELAS = Array.from({ length: 14 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(estrelaCv(COR_EST[i % 5])), transparent: true, opacity: 0, alphaTest: 0.02, depthWrite: false })); m.renderOrder = 6; scene.add(m); return m; });

// ——— personagens ———
const ELENCO = {
  naama: { pele: '#c99a72', manto: '#7a2a3a', armadura: '#c9a441', capacete: '#d0a24e', penacho: '#c0402a', capa: '#b8323a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  naamaRio: { pele: '#c99a72', manto: '#f2ead8', faixa: '#b8323a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  menina: { pele: '#d9a87e', manto: '#7a9a5a', barra: '#e6d3b0', capuz: '#c98a6a', cilios: true },
  senhora: { pele: '#e2b98f', manto: '#6a3a8a', barra: '#d8a83a', capuz: '#e6c8e6', colar: '#f2c230', cilios: true },
  eliseu: { pele: '#d9a47a', manto: '#4a6a9a', faixa: '#c9a441', estilo: 'careca', barba: '#8a8078' },
  geazi: { pele: '#c08a5e', manto: '#a8885a', faixa: '#5a3a22', cabelo: '#2a1d16', estilo: 'curto' },
};
const HD = { naama: 2, naamaRio: 2, menina: 2, senhora: 2, eliseu: 2, geazi: 2 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
function pessoa(k, x, z, p, luzc, y = 0, s = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(s);
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const ERGUE = { armL: 2.5, bendL: 0.3, armR: 2.5, bendR: 0.3 };
const CINTURA = { armL: 0.6, bendL: -2.0, armR: 0.6, bendR: -2.0 };   // mãos na cintura
const CRUZA = { armL: 0.45, bendL: -2.55, armR: 0.45, bendR: -2.55 };  // braços cruzados
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };   // mãos erguidas na frente do peito (olha as mãos)
const SEILA = { armL: 1.25, bendL: -0.9, armR: 1.25, bendR: -0.9 };    // dá de ombros, palmas para cima

// figurantes com desenhos prontos (meia resolução)
const mkTx = (p, D) => { const cv = canvas(400, 500), g = cv.getContext('2d'); g.scale(0.5, 0.5); g.translate(100, 0); drawRobed(g, p, D); return tex(cv); };
const mkCard = () => { const geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return m; };
function figurante(m, x, z, map, luzc, y = 0, s = 1) { m.visible = true; m.position.set(x, y, z); m.scale.setScalar(s); m.material.map = map; m.material.needsUpdate = true; m.material.color.set(luzc); encara(m); }
const PELES = ['#d9a87e', '#c99a72', '#b98a62', '#e2b98f', '#a87850'];
const CAB = ['#2a1d16', '#3a2418', '#1e1612', '#6b4a30', '#4a3020'];
// soldados sírios: couraça, capacete com penacho, lança
const SOLD = Array.from({ length: 6 }, (_, i) => {
  const D = { pele: PELES[i % 5], manto: ['#6a3a3a', '#5a4a3a', '#7a3a2a'][i % 3], armadura: '#b08a4a', capacete: '#b8924e', penacho: ['#c0402a', '#3a6ac0', '#c0402a'][i % 3], cabelo: CAB[i % 5], estilo: 'curto', barba: i % 2 ? CAB[(i + 1) % 5] : null };
  const lado = i % 2 ? -1 : 1;
  return { firme: mkTx({ e: 'focus', look: 0, lanca: 0.05, armR: 0.35, bendR: -0.9 }, D), curva: mkTx({ e: 'sereno', look: 0, lean: lado * 13, lanca: 0.05, armR: 0.35, bendR: -0.9, armL: 0.75, bendL: -2.2 }, D) };
});
const SOLD_POS = []; for (let r = 0; r < 4; r++) for (const s of [-1, 1]) SOLD_POS.push([s * (1.5 + r * 0.12), -1.2 - r * 1.7]);
for (let r = 0; r < 3; r++) for (const s of [-1, 1]) SOLD_POS.push([s * 2.9, -2.0 - r * 1.9]);
const SOLD_M = SOLD_POS.map(() => mkCard());
// servos de Naamã com os presentes (baú, saco, roupas finas)
const ITENS = [{ bau: true, armL: 0.5, bendL: -1.5, armR: 0.5, bendR: -1.5 }, { saco: true, armL: 0.45, bendL: -1.6, armR: 0.45, bendR: -1.6 }, { tunica: true, tunicaCores: ['#f2ead8', '#b8323a', '#e6b84a'], armL: 0.5, bendL: -1.5, armR: 0.5, bendR: -1.5 }];
const SERVO = Array.from({ length: 3 }, (_, i) => {
  const D = { pele: PELES[(i + 2) % 5], manto: ['#c8b48a', '#8a9ab0', '#b89a6a'][i], faixa: ['#6a4a2a', '#3a4a6a', '#7a3a2a'][i], turbante: ['#e6d3b0', '#c9a46a', '#f2ead8'][i], turbante2: ['#b8323a', '#3a6ac0', '#c9a441'][i], cabelo: CAB[i], estilo: 'curto', barba: i === 1 ? CAB[2] : null };
  const it = ITENS[i];
  return { anda: [0, 1, 2, 3].map(f => mkTx({ e: 'focus', look: 0.3, walk: f * Math.PI / 2, ...it }, D)), parado: mkTx({ e: 'neutral', look: 0.5, ...it }, D),
    preocupa: mkTx({ e: 'sad', look: 0.6, ...it }, D), ajoelha: mkTx({ e: 'sereno', look: 0, sentado: true, lean: i % 2 ? 14 : -14, ...ORA }, D), feliz: mkTx({ e: 'happy', look: 0.4, ...it }, D),
    aponta: mkTx({ e: 'talk', look: -0.7, armL: 0.35, bendL: -0.5, armR: 2.0, bendR: 0.3 }, D), aponta2: mkTx({ e: 'happy', look: -0.7, armL: 0.35, bendL: -0.5, armR: 2.3, bendR: 0.05 }, D) };
});
const SERVO_M = [0, 1, 2].map(() => mkCard());

// ——— câmera ———
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a));
  cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k));
  cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k), lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1, l0, l1 || l0, fov]);
// posições fixas
const NZ = 0;                         // Naamã no pátio
const SEN = [CX - 0.42, -0.9];        // a senhora sentada na almofada
const MEN = [CX + 0.4, -0.55];       // onde a menina para
const NI = [IX + 1.2, 0.1];           // Naamã diante da casa de Eliseu
const GZ = [IX + 2.55, -1.0];         // Geazi na porta
// 1 · o general respeitado
P(0, 2.96, [0, 5.6, 13], [0, 3.4, 10], [0, 2.4, -6], [0, 1.8, -6], 46);
P(2.96, 5.04, [0.2, 1.3, 4.3], [0.15, 1.3, 3.9], [0, 1.12, NZ], null, 42);
P(5.04, 7.36, [0, 3.0, 9.0], [0, 2.9, 8.4], [0, 1.0, -2.6], null, 44);
// 2 · a doença por baixo da armadura
P(7.36, 9.52, [CX + 0.2, 1.3, 4.1], [CX + 0.15, 1.3, 3.6], [CX, 1.1, 0.3], null, 42);
P(9.52, 12.4, [CX + 0.05, 1.3, 2.25], [CX + 0.05, 1.3, 1.95], [CX, 1.2, 0.3], null, 42);
// 3 · a menina de Israel; o recado; Eliseu
P(12.4, 17.04, [CX + 0.4, 1.3, 6.2], [CX + 0.1, 1.2, 5.2], [CX + 0.4, 0.85, -0.6], [CX + 0.05, 0.85, -0.6], 42);
P(17.04, 19.0, [CX + 0.1, 1.1, 4.3], [CX + 0.1, 1.1, 4.05], [CX + 0.1, 0.85, -0.7], null, 42);
P(19.0, 20.88, [EX0 + 0.1, 1.05, 2.9], [EX0 + 0.1, 1.05, 2.6], [EX0, 0.85, -0.85], null, 42);
P(20.88, 23.12, [CX + 0.05, 1.1, 4.2], [CX + 0.05, 1.1, 4.0], [CX + 0.05, 0.85, -0.7], null, 42);
// 4 · a viagem toda importante; a chegada
P(23.12, 25.09, [IX + 0.2, 1.6, 6.4], [IX + 0.6, 1.55, 6.0], [IX - 1.2, 1.0, -1.2], [IX - 0.4, 1.0, -1.0], 46);
P(25.09, 26.8, [IX + 1.3, 1.6, 7.6], [IX + 1.4, 1.55, 7.2], [IX + 1.4, 1.2, -1.0], null, 46);
// 5 · Eliseu nem levanta; manda o recado pela porta; o rio Jordão
P(26.8, 28.72, [EX0 + 0.45, 1.1, 3.9], [EX0 + 0.45, 1.1, 3.6], [EX0 + 0.45, 0.9, -0.8], null, 42);
P(28.72, 30.8, [IX + 1.9, 1.4, 5.7], [IX + 1.9, 1.4, 5.4], [IX + 1.9, 1.0, -0.4], null, 40);
P(30.8, 31.76, [WX - 1.6, 2.6, 10.5], [WX - 1.2, 2.5, 10.0], [WX, 0.9, -6], null, 50);
// 6 · ofendido; "sério que é só isso?"; quase desiste
P(31.76, 34.48, [NI[0] + 0.05, 1.45, 2.5], [NI[0] + 0.05, 1.45, 2.25], [NI[0], 1.3, NI[1]], null, 42);
P(34.48, 37.44, [NI[0] + 0.3, 1.4, 4.6], [NI[0] + 0.3, 1.4, 4.3], [NI[0] + 0.3, 1.1, -0.6], null, 44);
P(37.44, 39.2, [IX + 0.3, 1.6, 6.6], [IX - 0.2, 1.6, 6.4], [IX + 0.3, 1.0, -0.6], [IX - 0.4, 1.0, -0.6], 46);
P(39.2, 41.44, [IX - 0.02, 1.35, 5.5], [IX - 0.02, 1.35, 5.2], [IX - 0.02, 1.1, 0.2], null, 42);
// 7 · entra no rio; mergulha várias vezes; sai com a pele limpa
P(41.44, 46.0, [WX + 0.1, 0.85, 4.3], [WX + 0.1, 0.8, 4.0], [WX, 0.7, -1], [WX, 0.62, -1], 42);
P(46.0, 49.6, [WX + 0.08, 0.82, 2.35], [WX + 0.08, 0.86, 2.6], [WX, 0.74, 0], [WX, 0.8, 0], 42);
// 8 · gratidão
P(49.6, 52.9, [WX + 0.1, 1.05, 7.3], [WX + 0.1, 1.05, 7.0], [WX + 0.1, 1.0, 4.0], null, 42);
P(52.9, DUR, [WX, 1.3, 8.6], [WX, 1.45, 9.4], [WX, 1.15, 3.0], [WX, 1.3, 1.5], 44);

const AMB = {
  dia: { top: '#3a86e0', hor: '#d8ecf4', hs: '#fff4e6', hg: '#8a8460', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },
  casa: { top: '#4a64b0', hor: '#ffc27a', hs: '#ffe6c4', hg: '#8a6a50', hi: 2.1, kc: '#ffd8a8', ki: 1.8, luz: '#fff0dc' },
  rio: { top: '#3a86e0', hor: '#d8ecf4', hs: '#fff8ee', hg: '#7a8a70', hi: 2.4, kc: '#fff4e0', ki: 2.2, luz: '#fffaf0' },
  tarde: { top: '#4a6ab8', hor: '#ffcc88', hs: '#ffeacc', hg: '#8a7058', hi: 2.3, kc: '#ffd8a0', ki: 2.1, luz: '#fff2e0' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki;
  return a.luz;
}

// mergulhos: [começa a descer, dura, começa a subir, dura]. "uma vez", "duas…" (e mais uma), "sete"
const MERG = [[42.56, 0.24, 42.9, 0.24], [43.76, 0.15, 43.95, 0.15], [44.22, 0.13, 44.38, 0.13], [44.62, 0.12, 44.76, 0.12], [44.98, 0.12, 45.11, 0.12], [45.3, 0.11, 45.42, 0.11], [45.62, 0.14, 46.12, 0.24]];
const afunda = t => MERG.reduce((m, [a, d, b, u]) => Math.max(m, ease(t, a, a + d) * (1 - ease(t, b, b + u))), 0);
const descendo = t => MERG.some(([a, d, b]) => t >= a && t < b);
function aneis(t, x, z) { // um anel por mergulho e um por subida
  const ev = []; MERG.forEach(([a, d, b, u]) => { ev.push(a + d * 0.6); ev.push(b + u * 0.5); });
  ANEIS.forEach((m, i) => { const t0 = ev[i]; m.visible = false; if (t0 === undefined || t < t0 || t > t0 + 1.3) return; const k = (t - t0) / 1.3;
    m.visible = true; m.position.set(x, 0.035, z); m.scale.setScalar(0.7 + k * 2.4); m.material.opacity = 0.85 * (1 - k); });
}
function respingo(t, x, z, ts) { // gotas que pulam na subida
  GOTAS.forEach((m, i) => { const t0 = ts.find(s => t >= s && t < s + 0.6); if (t0 === undefined) return; const k = (t - t0) / 0.6, a = i / 16 * Math.PI * 2;
    const sd = Math.cos(a) >= 0 ? 1 : -1; m.visible = true; m.position.set(x + sd * (0.42 + Math.abs(Math.cos(a)) * 0.15 + k * 0.35), 0.25 + k * 0.55 - k * k * 0.9 + (i % 3) * 0.06, z + Math.sin(a) * 0.2 + 0.15); });
}

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  ceu.position.copy(cam.position);
  const lugar = t < 7.36 ? 'dia' : t < 23.12 ? 'casa' : t < 41.44 ? 'dia' : t < 49.6 ? 'rio' : 'tarde';
  const L = ambiente(AMB[lugar]);
  aguaTx.offset.x = t * 0.03;
  const chave = (t >= 2.96 && t < 5.04) || (t >= 9.52 && t < 12.4) || (t >= 45.0);
  const B = s => !chave && blinkAt(t, s);
  for (const c of Object.values(cards)) c.m.visible = false;
  SOLD_M.forEach(m => m.visible = false); SERVO_M.forEach(m => m.visible = false);
  Object.values(LUZ).forEach(m => m.visible = false); ESTRELAS.forEach(m => m.visible = false); ANEIS.forEach(m => m.visible = false); GOTAS.forEach(m => m.visible = false);
  JARRO_CHAO.visible = false; ALMOF.visible = t >= 12.4 && t < 23.12;
  PORTA.rotation.y = t >= 28.72 && t < 31.76 ? -1.45 * ease(t, 28.4, 28.72) : 0;
  const NA = { e: 'focus', blink: B(1), look: 0 };
  const servos = (pick, pos, cor = L) => pos.forEach(([x, z], i) => figurante(SERVO_M[i], x, z, pick(SERVO[i], i), cor));

  if (t < 2.96) {
    // ——— 1 · pátio do palácio: os soldados em fila dos dois lados do tapete ———
    SOLD_POS.forEach(([x, z], i) => figurante(SOLD_M[i], x, z, SOLD[i % 6].firme, L));
  } else if (t < 5.04) {
    // "general": Naamã inteiro, couraça e capa; "brabíssimo": ergue a espada, cara firme
    SOLD_POS.forEach(([x, z], i) => figurante(SOLD_M[i], x, z, SOLD[i % 6].firme, L));
    const ergue = t >= 3.84;
    pessoa('naama', 0, NZ, { ...NA, blink: false, e: ergue ? 'angry' : 'focus', espada: ergue ? 0.12 : 0.55, armR: ergue ? 2.6 : 0.5, bendR: ergue ? 0.2 : -0.4, armL: 0.6, bendL: -2.0 }, L);
  } else if (t < 7.36) {
    // "respeitado por todo mundo": os soldados se curvam, um par de cada vez, até todos
    SOLD_POS.forEach(([x, z], i) => { const r = i < 8 ? Math.floor(i / 2) : 4 + Math.floor((i - 8) / 2); const tc = 5.28 + r * 0.2; figurante(SOLD_M[i], x, z, t >= tc ? SOLD[i % 6].curva : SOLD[i % 6].firme, L); });
    pessoa('naama', 0, 0.6, { ...NA, e: 'happy', ...CINTURA }, L);
  } else if (t < 12.4) {
    // ——— 2 · em casa: olha as mãos; "lepra": manchas claras nas mãos e no rosto; "sem saída": abaixa a cabeça, triste ———
    // "armadura": puxa a braçadeira do braço esquerdo e olha de lado, como quem esconde: manchas no antebraço;
    // "lepra": no close as manchas aparecem também no rosto e nas mãos; "sem saída": abaixa a cabeça, triste
    const puxa = t >= 8.24, triste = t >= 10.72;
    pessoa('naama', CX, 0.3, { ...NA, blink: B(1) && t < 9.52, e: triste ? 'sad' : puxa ? (t < 9.52 ? 'sad' : 'surprised') : 'focus', look: puxa && t < 9.52 ? -0.9 : 0,
      manchas: ease(t, 9.6, 10.3), bracoNu: puxa ? ease(t, 8.24, 8.6) : 0,
      ...(puxa && !triste ? { armL: 0.5, bendL: -2.0, armR: 0.4, bendR: -2.45 } : triste ? { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3, lean: 4 * ease(t, 10.72, 11.4), bracoNu: 1 } : { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 }) }, L);
  } else if (t < 23.12 && !(t >= 19.0 && t < 20.88)) {
    // ——— 3 · a menina israelita (pequena, jarro na cabeça) e a senhora da casa ———
    const anda = t < 15.6, x = anda ? lerp(CX + 1.45, MEN[0], ease(t, 12.4, 15.6) * 0.85 + (t - 12.4) / 3.2 * 0.15) : MEN[0];
    const fala = t >= 17.04 && t < 21.1, ombro = t >= 21.47;
    const pm = t < 17.04 ? { e: t >= 15.84 ? 'sereno' : 'neutral', blink: B(3), look: -0.4, jarro: true, armR: 2.6, bendR: 0.6, ...(anda ? passo(t, 7) : {}) }
      : ombro ? { e: 'disfarca', look: 0, ...SEILA }
      : { e: talk(t, 18.0, 21.1) ? 'talk' : 'happy', blink: B(3), look: -0.6, armL: 0.25, bendL: -0.2, ...(t >= 18.4 && t < 21.1 ? { armR: 1.75, bendR: 0.35 } : { armR: 0.3, bendR: -0.3 }) };
    pessoa('menina', x, MEN[1], pm, L, 0, 0.8);
    if (t >= 17.04) JARRO_CHAO.visible = true, JARRO_CHAO.position.set(MEN[0] + 0.42, 0.06, MEN[1] - 0.25);
    pessoa('senhora', SEN[0], SEN[1], { e: t >= 18.4 && t < 21.47 ? 'surprised' : ombro ? 'surprised' : 'neutral', blink: B(4) && !fala, look: t >= 15.0 ? 0.7 : 0.3, sentado: true,
      ...(ombro ? { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 } : { armL: 0.35, bendL: -0.6, armR: 0.35, bendR: -0.6 }) }, L, 0.08);
  } else if (t < 23.12) {
    // "profeta Eliseu": o profeta em Israel, sentado tranquilo na casa simples dele
    pessoa('eliseu', EX0, -0.85, { e: 'happy', blink: B(5), look: 0, sentado: true, armL: 0.35, bendL: -0.6, armR: 0.35, bendR: -0.6 }, L, 0.02);
  } else if (t < 25.09) {
    // ——— 4 · "vai todo importante": Naamã na frente, peito estufado; os servos com os presentes atrás ———
    const k = (t - 23.12) / 1.97;
    pessoa('naama', IX - 0.9 + k * 1.0, 0.35 + k * 0.35, { ...NA, e: 'happy', look: 0.3, lean: -3, ...passo(t, 6), ...CINTURA }, L);
    servos((S, i) => S.anda[Math.floor(t * 6 + i) % 4], [[IX - 1.9 + k * 1.0, -0.9 + k * 0.35], [IX - 2.7 + k * 1.0, -2.1 + k * 0.35], [IX - 3.4 + k * 1.0, -3.3 + k * 0.35]]);
  } else if (t < 26.8) {
    // "esperando um ritual chique": diante da porta, braços cruzados, sorriso de quem espera festa
    pessoa('naama', NI[0], NI[1], { ...NA, e: 'happy', look: 0.6, lean: -2, ...CINTURA }, L);
    servos(S => S.parado, [[IX - 0.2, -0.7], [IX - 0.95, -1.5], [IX - 0.05, -2.2]]);
  } else if (t < 28.72) {
    // ——— 5 · Eliseu nem levanta: sentado, faz um gesto simples e o servo dele vai à porta ———
    const gesto = t >= 27.48;
    pessoa('eliseu', EX0, -0.85, { e: talk(t, 26.9, 27.9) ? 'talk' : 'happy', blink: B(5), look: 0.8, sentado: true, armL: 0.35, bendL: -0.6, ...(gesto ? { armR: 1.4 + Math.sin((t - 27.48) * 7) * 0.15, bendR: -0.2 } : { armR: 0.35, bendR: -0.6 }) }, L, 0.02);
    pessoa('geazi', EX0 + 0.95, -0.6, { e: 'focus', blink: B(6), look: -0.8, armL: 0.2, bendL: -0.2, armR: 0.2, bendR: -0.2 }, L);
  } else if (t < 30.8) {
    // "manda": Geazi na porta dá o recado; "lavar": esfrega os braços; "sete vezes": mão sobe e desce; aponta para o rio
    const lav = t >= 29.55 && t < 29.92, sete = t >= 29.92 && t < 30.5, aponta = t >= 30.5;
    const gp = lav ? { armL: 0.75 + Math.sin(t * 22) * 0.25, bendL: -2.3, armR: 0.75 - Math.sin(t * 22) * 0.25, bendR: -2.3 }
      : sete ? { armL: 0.2, bendL: -0.2, armR: 1.2 + Math.sin((t - 29.92) * 16) * 0.45, bendR: -0.5 }
      : aponta ? { armL: 0.2, bendL: -0.2, armR: 1.5, bendR: 0.0 } : { armL: 0.2, bendL: -0.2, armR: 1.0, bendR: -0.8 };
    pessoa('geazi', GZ[0], GZ[1], { e: talk(t, 28.72, 30.7) ? 'talk' : 'focus', blink: B(6), look: -0.8, ...gp }, L);
    pessoa('naama', NI[0], NI[1], { ...NA, e: 'surprised', look: 0.8, armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3, manchas: 1 }, L);
  } else if (t < 31.76) {
    // "Jordão": o rio, com juncos e palmeiras (sem ninguém)
  } else if (t < 34.48) {
    // ——— 6 · "ofendido": cara brava, braços cruzados, rosto vermelho; "ridículo": balança a cabeça ———
    const bal = t >= 33.68 && t < 34.4 ? Math.sin((t - 33.68) * 11) : 0;
    pessoa('naama', NI[0], NI[1], { ...NA, blink: false, e: 'angry', look: bal, lean: bal * 2, rubor: ease(t, 32.48, 33.0), manchas: 1, ...(t >= 32.48 ? CRUZA : { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 }) }, L);
  } else if (t < 37.44) {
    // "sério que é só isso?": abre os braços, palmas para cima, falando
    pessoa('naama', NI[0], NI[1], { ...NA, e: talk(t, 35.04, 36.4) ? 'talk' : 'confuso', look: 0, rubor: 0.6, manchas: 1, ...SEILA }, L);
    servos(S => S.preocupa, [[IX - 0.4, -0.8], [IX - 1.15, -1.5], [IX - 0.2, -2.3]]);
  } else if (t < 39.2) {
    // "quase desiste": vira e vai embora andando, bravo; os servos preocupados
    const k = ease(t, 37.5, 39.1), anda = t < 39.05;
    pessoa('naama', lerp(NI[0], IX - 0.55, k), lerp(NI[1], 0.2, k), { ...NA, e: 'angry', look: -0.9, rubor: 0.5, manchas: 1, ...(anda ? passo(t, 8) : {}), armL: 0.25, bendL: -0.2, armR: 0.25, bendR: -0.2 }, L);
    servos(S => S.preocupa, [[IX - 1.4, -0.9], [IX - 2.1, -1.6], [IX - 0.9, -2.2]]);
  } else if (t < 41.44) {
    // "engole o orgulho": para, suspira, baixa a cabeça; aceita
    const eng = t >= 40.2, org = t >= 40.64;
    // um servo, inteiro no quadro, insiste apontando para o rio; Naamã escuta, suspira e assente com a cabeça
    const aceno = org ? Math.max(0, Math.sin((t - 40.7) * 9)) * 16 * (t < 41.4 ? 1 : 0) : 0;
    pessoa('naama', IX - 0.55, 0.2, { ...NA, e: org ? 'sereno' : eng ? 'tired' : 'sad', look: org ? 0 : 0.8, aceno, rubor: 0.4 * (1 - ease(t, 39.6, 40.6)), manchas: 1,
      ...(org ? { armL: 0.3, bendL: -0.3, armR: 0.75, bendR: -2.2 } : { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 }) }, L);
    figurante(SERVO_M[1], IX + 0.45, 0.0, Math.floor(t * 2.8) % 2 ? SERVO[1].aponta2 : SERVO[1].aponta, L);
  } else if (t < 46.0) {
    // ——— 7 · entra no rio e mergulha: some na água e volta, várias vezes, com anéis na água ———
    const z = lerp(1.6, 0, ease(t, 41.44, 42.4)), base = -lerp(0.45, 0.85, ease(t, 41.44, 42.4)), sub = afunda(t);
    const dentro = descendo(t);
    pessoa('naamaRio', WX, z, { e: dentro ? 'sereno' : 'focus', blink: false, look: 0, manchas: 1, ...(dentro ? ORA : { armL: 0.45, bendL: -0.4, armR: 0.45, bendR: -0.4 }), ...(t < 42.4 ? passo(t, 6) : {}) }, L, base - sub * 1.25);
    aneis(t, WX, z);
    respingo(t, WX, z, MERG.slice(0, 6).map(([a, d, b, u]) => b + u * 0.4));
  } else if (t < 49.6) {
    // sai: a última subida; olha as mãos; as manchas somem; "limpa"; "como nova": ergue os braços e ri
    const sub = afunda(t), y = -0.85 + 0.15 * ease(t, 46.4, 47.0) - sub * 1.7;
    const limpa = 1 - ease(t, 46.9, 47.68), feliz = t >= 47.68, nova = t >= 48.44;
    const pose = nova ? { e: 'ri', ...ERGUE } : feliz ? { e: 'happy', ...MAOS } : t >= 46.55 ? { e: 'surprised', ...MAOS } : { e: 'sereno', ...ORA };
    pessoa('naamaRio', WX, 0, { blink: false, look: 0, manchas: limpa, ...pose }, L, y);
    aneis(t, WX, 0); respingo(t, WX, 0, [46.25]);
    // estrelinhas coloridas em volta (nos lados e acima da cabeça, nunca no rosto) enquanto a pele limpa
    const o = ease(t, 46.85, 47.2) * (1 - ease(t, 48.9, 49.5));
    if (o > 0) ESTRELAS.forEach((m, i) => { const a = i / 14 * Math.PI * 2 + t * 0.6, r = 0.48 + (i % 3) * 0.06; m.visible = true;
      m.position.set(WX + Math.cos(a) * r, y + 1.3 + Math.sin(a) * 0.42 + (Math.sin(a) > 0 ? 0.12 : 0), 0.12); m.quaternion.copy(cam.quaternion); m.rotateZ(t * 1.5 + i); m.scale.setScalar(0.09 + (i % 2) * 0.03); m.material.opacity = o; });
    if (nova) luz(t, WX, 2.6, -3.5, 2.2, ease(t, 48.44, 49.2) * 0.85);
  }
  if (t >= 49.6) {
    // ——— 8 · gratidão: na margem, de joelhos e curvado diante da luz; os servos também ———
    luz(t, WX, t < 52.9 ? 3.0 : 4.0, -6, 3.4, ease(t, 49.6, 50.4) * 0.9);
    const rev = t >= 50.28;
    pessoa('naamaRio', WX, 4.0, { e: rev ? 'sereno' : 'happy', blink: false, look: 0, sentado: true, ...ORA, lean: rev ? 8 * ease(t, 50.28, 50.9) : 0, brilho: 0.25 }, L);
    if (t >= 52.9) servos(S => S.ajoelha, [[WX - 0.68, 3.1], [WX + 0.68, 3.1]]);
  }
  for (const c of Object.values(cards)) if (c.m.visible) encara(c.m);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
