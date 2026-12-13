// 042 · Filipe e o mago Simão (Atos 8.1-25) — estilo Cartoon 3D. Sem texto, letras ou números.
// Base: 041-cornelio (céu, brilhos, multidão, Espírito com as chaminhas, batismo) e 039-eunuco-filipe (Filipe, aldeia, correr).
// Deus e o Espírito só como luz (brilho quente que desce em rampa + chaminhas). Nada de flash. A "mágica" de Simão é truque de palco:
// faíscas coloridas, um pombo saindo da manga e fumacinha lilás. O dinheiro é uma bolsinha de moedas.
// Linha do tempo = narração (039_felipe-e-o-mago-simao.mp3, 81,20 s; a última palavra termina em 81,28 s).
// Lugares (longe uns dos outros): a praça de Samaria com o palco de Simão (x = -400), o riacho dos batismos (x = -200),
// a rua de Jerusalém (x = 200), a estrada e o morro (x = 400), as aldeias (x = 600 e 800).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 81.35;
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
const nuvMat = new THREE.MeshToonMaterial({ color: '#ffffff', gradientMap: grad3, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
for (let i = 0; i < 30; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [-400, -200, 200, 400, 600, 800][i % 6];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 6 | 0) - 2) * 40 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const terraTx = () => { const t = textura('#d2b27c', g => { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,235,200' : '140,110,70'},${.1 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 10, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 1); t.repeat.set(30, 1); return t; };
const pedraTx = textura('#d8c8a8', g => { g.strokeStyle = 'rgba(120,95,70,.45)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let c = 0; c < 5; c++) { const x = c * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } } }, 1);
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03);
}
function casaPedra(x, z, w, h, d) {
  add(scene, new THREE.Mesh(box(w, h, d), toon('#ffffff', { map: pedraTx })), x, h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#a8906a')), x, h + 0.1, z, 0.03);
}
function palmeira(x, z, h, y0 = 0) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon(i % 2 ? '#4f8a3a' : '#6aa04a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#8a9a4a', '#7a8a3a', '#9aaa5a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function junco(x, z, s = 1, y0 = 0) { for (let k = 0; k < 5; k++) { const c = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.04 * s, (0.9 + rnd(x * 7 + z * 3 + k) * 0.6) * s, 4), toon(k % 2 ? '#5a9a3e' : '#7ab04a')), x + (k - 2) * 0.09 * s, y0 + 0.45 * s, z + rnd(k + x) * 0.1, 0.01); c.rotation.z = (k - 2) * 0.12; } }
function acacia(x, z, s = 1) {
  add(scene, new THREE.Mesh(cil(0.09 * s, 0.15 * s, 1.8 * s, 8), toon('#7a5a3a')), x, 0.9 * s, z, 0.025).rotation.z = 0.15;
  for (const [dx, dy, r] of [[0.1, 1.95, 1.0], [-0.6, 1.85, 0.65], [0.8, 1.9, 0.7]]) add(scene, new THREE.Mesh(esfera(r * s, 16, 10), toon('#8a9a48')), x + dx * s, dy * s, z, 0.03).scale.set(1.3, 0.32, 1.0);
}
// Jerusalém ao longe (muralha, casas e o templo)
function jerusalemLonge(G, s = 1) {
  const a = (m, x, y, z, th) => add(G, m, x, y, z, th);
  a(new THREE.Mesh(box(56 * s, 6 * s, 2 * s), toon('#d8bf90', { map: pedraTx })), 0, 3 * s, 0, 0.08);
  for (let i = 0; i < 8; i++) a(new THREE.Mesh(box(3.4 * s, 9 * s, 3.4 * s), toon('#dcc498')), -26 * s + i * 7.4 * s, 4.5 * s, 0.4 * s, 0.08);
  for (let i = 0; i < 18; i++) { const x = -26 * s + i * 3.1 * s + rnd(i) * s, h = (3 + rnd(i * 5) * 4) * s, z = -(4 + rnd(i * 3) * 6) * s;
    a(new THREE.Mesh(box(2.8 * s, h, 2.8 * s), toon(['#f2e8d4', '#e6dcc4', '#efe4cc'][i % 3])), x, 5 * s + h / 2, z, 0.06); }
  a(new THREE.Mesh(box(22 * s, 4 * s, 12 * s), toon('#e8dcc0')), 6 * s, 7 * s, -8 * s, 0.07);
  a(new THREE.Mesh(box(9 * s, 12 * s, 8 * s), toon('#fbf6ea')), 6 * s, 15 * s, -9 * s, 0.08);
  a(new THREE.Mesh(box(9.6 * s, 1.0 * s, 8.6 * s), toon('#f2c040', { emissive: new THREE.Color('#a07010'), emissiveIntensity: 0.3 })), 6 * s, 21.5 * s, -9 * s, 0.06);
}

// ═════════ A PRAÇA DE SAMARIA (x = -400): chão de terra, casas claras em volta, palmeiras, o poço, e o palco de Simão (à esquerda) ═════════
const SAM = -400;
const PALCO = { x: SAM - 3.4, z: -5.0, h: 0.45 };
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#d8c090', 40) })), SAM, 0, -20, 0);
  for (const [x, z, w, h, c] of [[-8.5, -9.5, 4, 3.6, '#efe4cc'], [-4.2, -10.2, 4.2, 3.2, '#e6dcc4'], [0.2, -10.0, 4.2, 3.8, '#f2e8d4'], [4.6, -9.8, 4.2, 3.2, '#efe4cc'], [9.0, -9.6, 4.4, 3.6, '#e6dcc4'],
    [-12.5, -6, 4, 3.4, '#f2e8d4'], [12.5, -6, 4, 3.4, '#efe4cc'], [-2, -16, 5, 4.4, '#efe4cc'], [6, -16, 5, 4.0, '#f2e8d4']]) casa(SAM + x, z, w, h, w * 0.8, c);
  palmeira(SAM - 6.6, -7.2, 4.4); palmeira(SAM + 6.8, -7.0, 4.2); palmeira(SAM + 2.6, -7.8, 3.8);
  arbusto(SAM - 5.6, -6.4, 0.8); arbusto(SAM + 5.4, -6.6, 0.7);
  // o poço (no fundo, à direita)
  add(scene, new THREE.Mesh(cil(0.65, 0.7, 0.75, 16), toon('#ffffff', { map: pedraTx })), SAM + 4.2, 0.38, -6.8, 0.03);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.1, 1.3, 0.1), toon('#7a5a3a')), SAM + 4.2 + s * 0.55, 1.1, -6.8, 0.015);
  add(scene, new THREE.Mesh(box(1.3, 0.1, 0.1), toon('#7a5a3a')), SAM + 4.2, 1.75, -6.8, 0.015);
  // o palco de Simão: tablado de madeira, dois postes e cortinas listradas (vermelho e amarelo)
  const P = PALCO;
  add(scene, new THREE.Mesh(box(2.6, P.h, 1.5), toon('#a8743e')), P.x, P.h / 2, P.z, 0.03);
  for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(box(0.03, P.h - 0.06, 0.02), toon('#7a5030')), P.x - 1.04 + i * 0.52, P.h / 2, P.z + 0.76, 0);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(cil(0.07, 0.07, 3.2, 8), toon('#7a5030')), P.x + s * 1.25, P.h + 1.6, P.z - 0.65, 0.02);
  add(scene, new THREE.Mesh(box(2.7, 0.12, 0.12), toon('#7a5030')), P.x, P.h + 3.2, P.z - 0.65, 0.02);
  const cortina = (() => { const c = canvas(256, 512), g = c.getContext('2d'); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f2c230' : '#c8303a'; g.fillRect(i * 32, 0, 32, 512); } g.fillStyle = 'rgba(0,0,0,.15)'; for (let i = 0; i < 8; i++) g.fillRect(i * 32 + 24, 0, 8, 512); return tex(c); })();
  add(scene, new THREE.Mesh(box(2.4, 2.9, 0.04), toon('#ffffff', { map: cortina })), P.x, P.h + 1.72, P.z - 0.7, 0.02);
  const sanefa = add(scene, new THREE.Mesh(box(2.7, 0.45, 0.06), toon('#6a3a9a')), P.x, P.h + 2.95, P.z - 0.6, 0.02);
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(esfera(0.06, 8, 6), toon('#f2c230')), P.x - 1.2 + i * 0.3, P.h + 2.72, P.z - 0.55, 0.01);
}
add(scene, new THREE.Mesh(box(1.4, 0.3, 1.0), toon('#ffffff', { map: pedraTx })), SAM + 0.6, 0.15, -4.4, 0.03);
const POSTE_TOPO = V3(PALCO.x + 1.25, PALCO.h + 3.3, PALCO.z - 0.65);   // onde o pombo pousa

// ═════════ O RIACHO DOS BATISMOS (x = -200): margem da frente, água azul opaca (esconde as pernas), margem de trás com juncos e palmeiras ═════════
const RIO = -200, AGUA_Y = -0.08, RZ = -2.8;
const ANEIS = [];
{
  add(scene, new THREE.Mesh(box(60, 0.8, 20), toon('#ffffff', { map: chaoTx('#c8b47a', 12) })), RIO, -0.4, 8.8, 0);
  add(scene, new THREE.Mesh(box(60, 0.8, 60), toon('#ffffff', { map: chaoTx('#b8b070', 20) })), RIO, -0.4, -34.4, 0);
  const aguaTx = textura('#3e9ad0', g => { g.strokeStyle = 'rgba(220,245,255,.35)'; g.lineWidth = 5; for (let i = 0; i < 14; i++) { const y = rnd(i) * 512, x = rnd(i * 3) * 400; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y - 8, x + 90, y); g.stroke(); } }, 1); aguaTx.repeat.set(8, 1);
  add(scene, new THREE.Mesh(box(60, 0.05, 3.3), toon('#ffffff', { map: aguaTx })), RIO, AGUA_Y, RZ, 0);
  for (let i = 0; i < 14; i++) add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.18 + rnd(i) * 0.12, 0), toon(['#a89878', '#b8a888'][i % 2])), RIO - 7 + i * 1.05, 0.02, -1.18 - rnd(i * 3) * 0.1, 0.02).scale.y = 0.5;
  for (const x of [-4.5, -3.1, 3.3, 4.6, 6.0]) junco(RIO + x, -4.7, 1.0);
  palmeira(RIO - 4.2, -6.5, 4.0); palmeira(RIO + 4.8, -7.0, 4.4); arbusto(RIO + 2.6, -6.0, 0.8); arbusto(RIO - 2.4, -6.4, 0.7);
  for (let i = 0; i < 5; i++) { const x = -10 + i * 5, h = 2.4 + rnd(i * 3) * 1.2; casa(RIO + x, -16 - rnd(i) * 3, 3.6, h, 3, ['#efe4cc', '#e6dcc4', '#f2e8d4'][i % 3]); }
  for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.4, 40), new THREE.MeshBasicMaterial({ color: '#e8f6ff', transparent: true, opacity: 0, depthWrite: false })); r.rotation.x = -Math.PI / 2; scene.add(r); ANEIS.push(r); }
}
function aneis(t, t0, x, z) { for (let i = 0; i < 3; i++) { const tt = t - t0 - i * 0.3; if (tt > 0 && tt < 1.3) { const r = ANEIS[i]; r.position.set(x, AGUA_Y + 0.04, z + 0.25); r.scale.setScalar(0.7 + tt * 1.6); r.material.opacity = Math.max(r.material.opacity, 0.85 * (1 - tt / 1.3)); } } }

// ═════════ A RUA DE JERUSALÉM (x = 200): casas de pedra dos lados, a muralha e o templo lá atrás ═════════
const JER = 200;
{
  add(scene, new THREE.Mesh(box(120, 0.06, 100), toon('#ffffff', { map: chaoTx('#d0bc94', 30) })), JER, 0, -20, 0);
  for (let i = 0; i < 6; i++) { const h = 2.3 + rnd(i * 3) * 0.7; casaPedra(JER - 11 + i * 4.4, -7.0 - rnd(i) * 0.8, 4.0, h, 3.5); }
  const G = new THREE.Group(); scene.add(G); jerusalemLonge(G, 0.9); G.position.set(JER + 4, 0, -60);
}

// ═════════ A ESTRADA (x = 400): estrada ao longo de x, o morro à esquerda (Filipe desce), acácias, Samaria pequena lá embaixo à direita ═════════
const EST = 400;
const MORRO = { x: EST - 9, y: -6.6, z: -1.0, a: 11, b: 9.0, c: 5.0 };
const morroY = (x, z) => { const M = MORRO, q = 1 - ((x - M.x) / M.a) ** 2 - ((z - M.z) / M.c) ** 2; return q > 0 ? Math.max(0, M.y + M.b * Math.sqrt(q)) : 0; };
{
  add(scene, new THREE.Mesh(box(140, 0.06, 100), toon('#ffffff', { map: chaoTx('#d8c28e', 30) })), EST, 0, -20, 0);
  add(scene, new THREE.Mesh(box(80, 0.07, 2.4), toon('#ffffff', { map: terraTx() })), EST + 10, 0.005, 0, 0);
  const gm = new THREE.SphereGeometry(1, 48, 24); gm.scale(MORRO.a, MORRO.b, MORRO.c); add(scene, new THREE.Mesh(gm, toon('#c8b078')), MORRO.x, MORRO.y, MORRO.z, 0.03);   // geometria no tamanho real: o contorno fica fino
  for (const [x, z, s] of [[EST + 4, -6, 1.1], [EST + 10, -7, 0.9], [EST - 3, -9, 1.0], [EST + 16, -5, 1.0], [EST + 24, -8, 1.1]]) acacia(x, z, s);
  for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.22 + rnd(i) * 0.2, 0), toon('#b09c7a')), EST - 2 + i * 3.3, 0.1, 1.8 + rnd(i * 3) * 1.2, 0.02);
  // Samaria lá embaixo, pequena (à direita, longe)
  for (let i = 0; i < 10; i++) { const h = 1.8 + rnd(i * 5) * 1.4; casa(EST + 1 + i * 2.7 + rnd(i) * 1.2, -32 - rnd(i * 7) * 6, 2.4, h, 2, ['#efe4cc', '#e6dcc4', '#f2e8d4'][i % 3]); }
  palmeira(EST + 6, -29, 3.6); palmeira(EST + 18, -31, 3.8);
}
// as aldeias (x = 600 e 800)
const ALD1 = 600, ALD2 = 800;
for (const [A, cor, i0] of [[ALD1, '#d8c090', 1], [ALD2, '#cdb684', 7]]) {
  add(scene, new THREE.Mesh(box(100, 0.06, 80), toon('#ffffff', { map: chaoTx(cor, 24) })), A, 0, -15, 0);
  for (let i = 0; i < 5; i++) { const h = 2.6 + rnd(i * 5 + i0) * 1.4; casa(A - 7 + i * 3.8, -6.5 - rnd(i + i0) * 1.4, 3.4, h, 3, ['#efe4cc', '#e2d4b4', '#f2e8d4'][(i + i0) % 3]); }
  palmeira(A - 3.2, -4.6, 3.8); palmeira(A + 4.0, -5.0, 4.0); arbusto(A + 1.8, -4.2, 0.7);
}

// ——— brilhos aditivos (luz quente: o Espírito, os sinais) ———
const GLOWS = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }

// ——— o truque de Simão: faíscas coloridas, fumacinha lilás, o pombo ———
const CORES = ['#ff4a6a', '#ffd23a', '#4ad0ff', '#7ae85a', '#c46aff', '#ff9a2a'];
const FAISCAS = Array.from({ length: 60 }, (_, i) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 0), new THREE.MeshBasicMaterial({ color: CORES[i % CORES.length], fog: false })); m.visible = false; scene.add(m); return m; });
let _fi = 0;
// estouro de faíscas em (x,y,z), começando em t0; n faíscas, força f, vida dur
function faiscas(t, t0, x, y, z, n = 16, f = 1, dur = 1.1, seed = 0, lado = 0) {
  const tt = t - t0; if (tt < 0 || tt > dur) return;
  for (let i = 0; i < n; i++) { const m = FAISCAS[_fi++]; if (!m) return; const a = (i / n) * Math.PI * 2 + rnd(i + seed) * 0.4, up = 0.6 + rnd(i * 3 + seed) * 0.8, sp = (0.8 + rnd(i * 7 + seed) * 0.6) * f;
    m.visible = true; m.position.set(x + (Math.cos(a) * (1 - 0.5 * Math.abs(lado)) + lado) * sp * tt, y + up * f * 1.6 * tt - 1.4 * tt * tt, z + Math.sin(a) * sp * 0.4 * tt);
    m.rotation.set(tt * 6 + i, tt * 4, 0); m.scale.setScalar((1 - tt / dur) * (0.8 + rnd(i) * 0.6)); }
}
const FUMACA = Array.from({ length: 10 }, (_, i) => { const m = new THREE.Mesh(esfera(0.2, 14, 10), new THREE.MeshToonMaterial({ color: ['#e6d8ff', '#ffd8ec', '#d8ecff'][i % 3], gradientMap: grad3, transparent: true, opacity: 0, depthWrite: false })); m.visible = false; scene.add(m); return m; });
let _mi = 0;
function fumaca(t, t0, x, y, z, s = 1, dur = 1.4, n = 6) {
  const tt = t - t0; if (tt < 0 || tt > dur) return; const k = tt / dur;
  for (let i = 0; i < n; i++) { const m = FUMACA[_mi++]; if (!m) return; const a = i / n * Math.PI * 2 + 0.3;
    m.visible = true; m.position.set(x + Math.cos(a) * (0.15 + 0.5 * k) * s, y + (0.1 + 0.6 * k) * s + Math.sin(a) * 0.12 * s, z + Math.sin(a) * 0.1);
    m.scale.setScalar(s * (0.7 + 1.4 * Math.sqrt(k))); m.material.opacity = 0.85 * Math.min(1, tt / 0.15) * (1 - k); }
}
// o pombo: cartão 2D branco (asas para cima e para baixo, alterna para bater as asas)
const pomboCv = (asaCima) => { const c = canvas(256, 256), g = c.getContext('2d'); g.lineJoin = 'round'; g.lineCap = 'round';
  const e = (x, y, rx, ry, cor, lw = 7, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); if (cor) { g.fillStyle = cor; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
  g.beginPath(); g.moveTo(70, 140); g.lineTo(22, 120); g.lineTo(28, 166); g.closePath(); g.fillStyle = '#f4f4fa'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();   // rabo
  if (!asaCima) e(118, 168, 56, 26, '#e8ecf6', 7, 0.5);
  e(128, 140, 66, 42, '#ffffff'); e(186, 104, 34, 32, '#ffffff');
  g.beginPath(); g.moveTo(214, 100); g.lineTo(244, 110); g.lineTo(214, 118); g.closePath(); g.fillStyle = '#f0a830'; g.fill(); g.lineWidth = 5; g.stroke();
  e(194, 96, 7, 8, INK, 0); e(191, 93, 2.5, 2.5, '#ffffff', 0); e(176, 116, 8, 5, 'rgba(255,150,170,.6)', 0);
  if (asaCima) { g.beginPath(); g.moveTo(100, 128); g.quadraticCurveTo(70, 40, 120, 18); g.quadraticCurveTo(150, 70, 150, 126); g.closePath(); g.fillStyle = '#eef0f8'; g.fill(); g.lineWidth = 7; g.stroke(); }
  for (const x of [118, 140]) { g.beginPath(); g.moveTo(x, 178); g.lineTo(x, 200); g.lineWidth = 6; g.strokeStyle = '#e07a50'; g.stroke(); }
  return c; };
const POMBO = [true, false].map(a => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: tex(pomboCv(a)), transparent: true, alphaTest: 0.05, side: THREE.DoubleSide })); m.visible = false; scene.add(m); return m; });
function pombo(t, P, voa = true, dir = 1) { const up = voa ? Math.sin(t * 22) > 0 : false, m = POMBO[up ? 0 : 1]; m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.scale.set(dir, 1, 1); }
// a nuvenzinha cinza (a aflição do homem): bolinhas cinza com contorno, sem rosto
const NUVEM_C = new THREE.Group(); scene.add(NUVEM_C);
for (let k = 0; k < 5; k++) add(NUVEM_C, new THREE.Mesh(esfera(0.13 + (k % 2) * 0.04, 12, 8), toon(['#a8a4b4', '#b8b4c4', '#9c98a8'][k % 3])), (k - 2) * 0.13, (k % 2) * 0.07, 0, 0.015);
// a muleta (3D): pé no chão, apoio debaixo do braço; gira em torno do pé quando cai
const MULETA = new THREE.Group(); scene.add(MULETA);
{ const mad = toon('#a8743e'); add(MULETA, new THREE.Mesh(cil(0.022, 0.022, 1.0, 8), mad), 0, 0.5, 0, 0.012); add(MULETA, new THREE.Mesh(box(0.26, 0.06, 0.07), mad), 0, 1.0, 0, 0.012); add(MULETA, new THREE.Mesh(box(0.05, 0.05, 0.12), mad), 0, 0.62, 0, 0.01); }
const _q = new THREE.Quaternion();
// muleta do pé F até o topo T (ou caída: ang = 0 em pé … π/2 deitada para o lado sd)
function muleta(F, T) { MULETA.visible = true; MULETA.position.copy(F); const d = T.clone().sub(F); MULETA.scale.setScalar(d.length()); MULETA.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); }

// ——— personagens ———
const SOLD = { armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' };
const ELENCO = {
  filipe: { pele: '#e2b48c', manto: '#4a7ab0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  // Simão: mágico de palco — manto roxo com barra dourada, capa azul-noite, turbante roxo com joia dourada, barba preta
  simao: { pele: '#d9a87e', manto: '#7a3aa8', barra: '#f2c230', faixa: '#f2c230', capa: '#2a3a7a', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', turbante: '#8a4ab8', turbante2: '#f2c230' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  joao: { pele: '#e2b48c', manto: '#a8503a', barra: '#e6d3b0', cabelo: '#3a2418', estilo: 'longo' },
  // os curados
  aleijado: { pele: '#c99a72', manto: '#9a7a52', faixa: '#5a4a30', cabelo: '#8a8680', estilo: 'careca', barba: '#a8a49c' },
  aflito: { pele: '#d0a07a', manto: '#6a8a6a', faixa: '#3a4a3a', cabelo: '#3a2618', estilo: 'curto' },
  velho: { pele: '#e2b48c', manto: '#c8b89a', faixa: '#7a5a3a', cabelo: '#e8e4dc', estilo: 'careca', barba: '#e8e4dc' },
  // Jerusalém: os guardas e os cristãos
  sold1: { pele: '#d9a87e', manto: '#a83a2a', ...SOLD },
  sold2: { pele: '#c99a72', manto: '#a83a2a', ...SOLD },
  c1: { pele: '#e2b48c', manto: '#c86a4a', faixa: '#f2e6c8', capuz: '#e8d8b0', cilios: true },
  c2: { pele: '#c99a72', manto: '#3f7a6a', faixa: '#e6d3b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  c3: { pele: '#d0a07a', manto: '#7a5a8a', faixa: '#3a2a4a', capuz: '#d8ccb0', barba: '#6a4a2a' },
  // o povo de Samaria
  v1: { pele: '#d9a87e', manto: '#d07a4a', faixa: '#7a3a22', cabelo: '#3a2618', estilo: 'curto', barba: '#3a2618' },
  v2: { pele: '#ecc29c', manto: '#d07a9a', barra: '#f2e6c8', faixa: '#8a3a5a', cabelo: '#5a3a22', estilo: 'longo', cilios: true },
  v3: { pele: '#c08a60', manto: '#5a8ab0', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto' },
  v4: { pele: '#d9a87e', manto: '#6ab07a', barra: '#f2e6c8', faixa: '#2a5a3a', capuz: '#e8dcc0', cilios: true },
  v5: { pele: '#e2b98f', manto: '#b8903a', faixa: '#6a4a2a', cabelo: '#8a5a2a', estilo: 'curto', barba: '#8a5a2a' },
  v6: { pele: '#c99a72', manto: '#e08a4a', barra: '#f2e6c8', faixa: '#8a4a2a', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
  v7: { pele: '#b98a62', manto: '#8a5a3a', faixa: '#e8c060', cabelo: '#5a3a22', estilo: 'careca', barba: '#5a3a22' },
  v8: { pele: '#ecc29c', manto: '#7ab0d8', faixa: '#f2e6c8', capuz: '#f2e6c8', cilios: true },
  k1: { pele: '#e2b48c', manto: '#e8b040', faixa: '#b8402e', cabelo: '#3a2618', estilo: 'curto' },
  k2: { pele: '#c99a72', manto: '#e87a8a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
  // as aldeias
  a1: { pele: '#c99a72', manto: '#9a6a8a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  a2: { pele: '#e2b48c', manto: '#4a9a8a', barra: '#f2e6c8', faixa: '#2a5a4a', capuz: '#efe4cc', cilios: true },
  a3: { pele: '#d0a07a', manto: '#c89a5a', faixa: '#7a5a3a', cabelo: '#3a2618', estilo: 'curto' },
  a4: { pele: '#b98a62', manto: '#a85a4a', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'longo', cilios: true },
};
const HD = { filipe: 2.0, simao: 2.2, pedro: 2.0, joao: 1.8, aleijado: 1.7, aflito: 1.7, velho: 1.6, sold1: 1.5 };
const ESCALA = { k1: 0.72, k2: 0.7 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.3, c = canvas(800 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
let _lingua = 0, _brilhoP = 0, _t = 0;   // chaminhas e luz no peito para quem recebe o Espírito
const CRENTES = ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8', 'k1', 'k2', 'aleijado', 'aflito', 'velho'];
function pessoa(k, x, z, p, luzc, y = 0) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(ESCALA[k] || 1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc);
  if (CRENTES.includes(k) && _lingua > 0 && p.lingua === undefined) p = { ...p, lingua: _lingua, linguaFase: _t * 1.6 + CRENTES.indexOf(k) * 1.3, brilhoPeito: _brilhoP };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESCALA[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * m.scale.y)]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * m.scale.y, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
// correr: braços em oposição (±0,8), cotovelo dobrado, tronco inclinado (dir = 1 para a direita)
const corre = (t, ph = 0, dir = 1) => { const s = Math.sin(t * 13 + ph); return { walk: t * 13 + ph, bob: -Math.abs(s) * 0.03, lean: 12 * dir, armL: 0.9 + 0.8 * s, bendL: -1.1, armR: 0.9 - 0.8 * s, bendR: -1.1 }; };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); if ((k > 0.5 ? B : A).palmas) o.palmas = true; return o; };
const PEITO = { armL: 0.3, bendL: -0.3, ...ik(1, 318, 560) };
const PEITO_R = { ...ik(1, 330, 570) };
const PEITO_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 282, 560) };
const PEITO2 = { ...ik(-1, 282, 560), ...ik(1, 318, 560) };
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const QUEIXO = { ...ik(-1, 250, 600), ...ik(1, 318, 432) };
const APONTA_D = { armL: 0.3, bendL: -0.3, armR: 1.45, bendR: -0.08 };
const APONTA_E = { armR: 0.3, bendR: -0.3, armL: 1.45, bendL: -0.08 };
const ALTO = { ...ik(-1, 175, 430), ...ik(1, 425, 430) };
const BRACOS_CIMA = { armL: 2.25, bendL: -0.25, armR: 2.25, bendR: -0.25 };   // os dois braços esticados para o alto
const PALMAS = { ...ik(-1, 120, 600), ...ik(1, 480, 600), palmas: true };
const NAO = { armL: 0.3, bendL: -0.3, ...ik(1, 370, 520) };                 // "não": a palma à frente do peito, nunca acima do ombro
const CIMA_D = { armL: 0.3, bendL: -0.3, armR: 2.75, bendR: 0.05 };
const ESTALO = { armL: 0.3, bendL: -0.3, ...ik(1, 470, 470) };   // estalar os dedos: a mão direita na altura do ombro, ao lado e longe do rosto
const DEDOS = ['simao', 482, 455];   // a ponta dos dedos do ESTALO (as faíscas e a fumaça saem daqui)
const ESPANTO = { ...ik(-1, 140, 440), ...ik(1, 460, 440) };
const CABECA = { ...ik(-1, 200, 290), ...ik(1, 400, 290) };                  // mãos na cabeça (aflição)
const BENCAO_D = { armL: 0.3, bendL: -0.3, armR: 1.35, bendR: -0.55 };      // a mão direita estendida para a frente, abençoando
const respira = (t, s) => ({ bob: Math.sin(t * 1.6 + s) * 0.004 });
// fala: os dois estados têm SEMPRE os mesmos olhos e sobrancelhas (falaFeliz↔alegre, falaFocus↔focus, falaMedo↔medo)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const nega = (t, a, b, amp = 14) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
const pula = (t, a, f = 6, amp = 0.1, s = 0) => t > a ? Math.abs(Math.sin((t - a) * f + s)) * amp * ease(t, a, a + 0.2) : 0;
const B = (t, s) => blinkAt(t, s);

// ——— câmera e ambiente ———
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
const AMB = {
  dia: { top: '#3f86d8', hor: '#f6e2b8', hs: '#fff4e4', hg: '#9a8058', hi: 2.2, kc: '#fff0d6', ki: 1.8, luz: '#fff8ee', fog: '#f2dcb4', nuv: '#ffffff' },
  tarde: { top: '#4a74c8', hor: '#fad29a', hs: '#fff2e0', hg: '#8a7458', hi: 2.15, kc: '#ffdcb0', ki: 1.8, luz: '#fff6ea', fog: '#f2d2a8', nuv: '#fff0dc' },
  manha: { top: '#6a9ad8', hor: '#ffe0a8', hs: '#fff0d8', hg: '#8a7058', hi: 2.1, kc: '#ffe0a8', ki: 1.6, luz: '#fff8ec', fog: '#f4dcb0', nuv: '#fff4e4' },
  tenso: { top: '#5a72a0', hor: '#d8c8b0', hs: '#f0e8e0', hg: '#7a6a58', hi: 2.0, kc: '#f0e0d0', ki: 1.5, luz: '#f8f0ea', fog: '#d8ccbc', nuv: '#e8e4e8' },
  espirito: { top: '#7a8ad0', hor: '#fff0d0', hs: '#fff6e0', hg: '#9a8068', hi: 2.35, kc: '#fff4d8', ki: 1.7, luz: '#fffaf2', fog: '#f4e4cc', nuv: '#fff8ec' },
  ocaso: { top: '#4a4a8a', hor: '#f0a070', hs: '#f8d8c0', hg: '#6a5050', hi: 1.95, kc: '#ffc8a0', ki: 1.4, luz: '#fbeadc', fog: '#c8987a', nuv: '#f8d0b8' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}

// ——— peças repetidas ———
// Simão no palco (y = altura do tablado)
const SX = PALCO.x, SZ = PALCO.z + 0.15;
// batismo no riacho: quem batiza à direita, com a mão nas costas o tempo todo; quem é batizado à esquerda inclina em direção a ele (lean ≤ 20)
// e desce no máximo 0,4 — os olhos ficam sempre acima da linha da água.
function batismo(t, quem, t0, L, x0 = RIO, e1 = 'alegre') {
  const des = ease(t, t0, t0 + 0.35) * (1 - ease(t, t0 + 0.55, t0 + 0.9));
  // em pé os dois ficam a 0,9 m (a mão alcança o ombro); na descida se afastam até 1,35 m, para a cabeça inclinada não encostar em Filipe.
  // Quem é batizado inclina até 20° em direção a Filipe e desce 0,5 (os olhos ficam acima da água: a cabeça para em y ≈ +0,35)
  const CX = x0 - 0.45 - 0.3 * des, FX = x0 + 0.45 + 0.15 * des, y0 = -0.5, lean = 6 + 14 * des;
  pessoa(quem, CX, RZ + 0.05, { e: des > 0.25 ? 'sereno' : e1, blink: false, look: 0.6, ...ORA, lean }, L, y0 - 0.5 * des);
  // Filipe se inclina 8° na direção da pessoa (para a esquerda do desenho = lean negativo) e dobra os joelhos debaixo d'água (desce 0,35) para a mão alcançar o ombro
  const leanF = -5 - 3 * des, fy = y0 - 0.35 * des;
  poe('filipe', FX, RZ - 0.05, fy);
  // a mão no ombro/costas: o ponto (386, 460) girado pelo lean de quem é batizado (pivô no pé, 300·975) ...
  const a = lean * Math.PI / 180, dx = 386 - 300, dy = 460 - 975;
  const alvo = paraCartao('filipe', doCartao(quem, 300 + dx * Math.cos(a) - dy * Math.sin(a), 975 + dx * Math.sin(a) + dy * Math.cos(a)));
  // ... levado para o desenho de Filipe sem a inclinação dele (gira de volta por -leanF), para o ik acertar o ponto
  const b = -leanF * Math.PI / 180, ux = alvo[0] - 300, uy = alvo[1] - 975;
  const costas = [300 + ux * Math.cos(b) - uy * Math.sin(b), 975 + ux * Math.sin(b) + uy * Math.cos(b)];
  // a outra mão erguida ao lado da cabeça, de palma aberta (bênção)
  pessoa('filipe', FX, RZ - 0.05, { e: 'alegre', blink: false, look: -1, ...ik(-1, costas[0], costas[1]), ...ik(1, 485, 320), palmas: 'd', lean: leanF }, L, fy);
  aneis(t, t0 + 0.3, CX - 0.1, RZ);
  return des;
}

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  GLOWS.forEach(m => m.visible = false); _gi = 0;
  FAISCAS.forEach(m => m.visible = false); _fi = 0; FUMACA.forEach(m => m.visible = false); _mi = 0;
  POMBO.forEach(m => m.visible = false); NUVEM_C.visible = false; MULETA.visible = false;
  ANEIS.forEach(r => r.material.opacity = 0);
  scene.fog.near = 50; scene.fog.far = 240;
  _lingua = 0; _brilhoP = 0;
  let L;

  if (t < 3.68) {
    // ——— 1 · "começou uma perseguição pesada em Jerusalém": numa rua de Jerusalém (o templo lá atrás), dois guardas bravos apontam e mandam embora; os cristãos recuam com medo ———
    L = ambiente(AMB.tenso);
    camMove(t, 0, 3.68, [JER - 0.1, 1.6, 6.6], [JER - 0.1, 1.5, 5.6], [JER - 0.1, 1.75, -1.5], [JER - 0.1, 1.7, -1.5], 48);
    const rec = ease(t, 1.5, 3.6);
    pessoa('c2', JER - 1.15 - 0.3 * rec, -2.7, { e: 'medo', blink: false, look: 1, ...PEITO2, ...(rec > 0.02 && rec < 0.98 ? passo(t, 6, 1) : {}) }, L);
    pessoa('c1', JER - 1.55 - 0.35 * rec, -1.5, { e: 'medo', blink: false, look: 1, ...PEITO2, ...(rec > 0.02 && rec < 0.98 ? passo(t, 6, 2) : {}) }, L);
    pessoa('filipe', JER - 0.55 - 0.4 * rec, -1.0, { e: 'medo', blink: false, look: 1, ...misturaPose(SOLTO, PEITO_E, ease(t, 0.6, 1.0)), ...(rec > 0.02 && rec < 0.98 ? passo(t, 6) : {}) }, L);
    const ap = ease(t, 1.4, 1.75);
    pessoa('sold1', JER + 0.75, -1.4, { e: 'angry', blink: false, look: -1, ...misturaPose(SOLTO, APONTA_E, ap), lean: -4 * ap }, L);
    pessoa('sold2', JER + 1.55, -2.5, { e: 'angry', blink: false, look: -1, armL: 0.3, bendL: -0.3, ...ik(1, 400, 600), lanca: 0 }, L);
  } else if (t < 5.28) {
    // ——— 2 · "e geral se espalhou": fora da cidade, na estrada, os cristãos correm cada um para um lado; Filipe corre para a direita ———
    L = ambiente(AMB.dia);
    camAt([EST + 6, 2.4, 8.0], [EST + 6, 1.0, -1.0], 50);
    const k = t - 3.68;
    pessoa('c3', EST + 5.9 - 1.5 * k, -3.0, { e: 'medo', blink: false, look: -1, ...corre(t, 2, -1) }, L);
    pessoa('c1', EST + 5.6 - 1.7 * k, -1.2, { e: 'medo', blink: false, look: -1, ...corre(t, 0.6, -1) }, L);
    pessoa('c2', EST + 6.2 + 1.5 * k, -2.4, { e: 'medo', blink: false, look: 1, ...corre(t, 1.3, 1) }, L);
    pessoa('filipe', EST + 6.4 + 1.7 * k, 0.0, { e: 'focus', blink: false, look: 1, ...corre(t, 0, 1) }, L);
  } else if (t < 7.88) {
    // ——— 3 · "e no meio disso, Felipe desceu pra Samaria": Filipe desce o morro andando, da esquerda para a direita; lá embaixo, ao fundo, as casinhas de Samaria ———
    L = ambiente(AMB.dia);
    const fx = lerp(EST - 6.0, EST - 0.2, (t - 5.28) / 2.6), fz = 0.4, fy = morroY(fx, fz);
    const cx = lerp(EST - 5.6, EST - 1.0, ease(t, 5.28, 7.88)), cy = morroY(cx + 0.3, fz);
    camAt([cx, 2.3 + 0.8 * cy, 8.0], [cx + 0.3, 1.4 + 0.9 * cy, -2.0], 50);
    pessoa('filipe', fx, fz, { e: 'alegre', blink: B(t, 2), look: 1, armL: 0.5 + Math.sin(t * 9) * 0.3, bendL: -0.6, armR: 0.5 - Math.sin(t * 9) * 0.3, bendR: -0.6, ...passo(t, 9), lean: 4 }, L, fy);
  } else if (t < 9.44) {
    // ——— 4 · "e começou a falar de Jesus": a praça de Samaria; Filipe fala para o povo reunido dos dois lados; em "Jesus" aponta para o alto ———
    L = ambiente(AMB.dia);
    camAt([SAM + 0.6, 3.0, 8.6], [SAM + 0.6, 1.75, -2.4], 50);
    const cima = ease(t, 8.55, 8.85);
    pessoa('filipe', SAM + 0.6, -4.4, { e: fala(t, 8.2, 9.4, 'falaFeliz', 'alegre'), blink: false, look: 0, cima: 0.6 * cima, ...misturaPose(PALMAS, CIMA_D, cima) }, L, 0.3);
    const G = [['v1', -0.9, -3.4], ['v2', -1.6, -2.9], ['aleijado', -2.3, -3.5], ['v3', -1.2, -1.9], ['aflito', -2.1, -1.6], ['k1', -0.7, -0.9],
      ['v4', 0.9, -3.4], ['v5', 1.6, -2.9], ['v7', 2.3, -3.5], ['v6', 1.2, -1.9], ['v8', 2.1, -1.6], ['k2', 0.7, -0.9]];
    G.forEach(([k, dx, z], i) => pessoa(k, SAM + 0.6 + dx, z, { e: 'calmo', blink: B(t, i + 3), look: dx < 0 ? 0.8 : -0.8, ...MAOS, ...respira(t, i) }, L));
  } else if (t < 10.70) {
    // ——— 5 · "só que não era papo vazio": Filipe de perto, falando com as mãos abertas; o homem de muleta ouve ao lado ———
    L = ambiente(AMB.dia);
    camAt([SAM + 0.45, 1.6, 2.6], [SAM + 0.45, 1.2, -3.0], 44);
    pessoa('filipe', SAM - 0.1, -3.2, { e: fala(t, 9.44, 10.6, 'falaFeliz', 'alegre'), blink: false, look: 0.6, ...misturaPose(SOLTO, PALMAS, ease(t, 9.5, 9.8)) }, L);
    poe('aleijado', SAM + 1.05, -3.0);
    const F = doCartao('aleijado', 440, 1000).add(V3(0, 0, 0.06)), T = doCartao('aleijado', 408, 480).add(V3(0, 0, 0.06));
    muleta(F, T);
    pessoa('aleijado', SAM + 1.05, -3.0, { e: 'sad', blink: B(t, 7), look: -0.7, armL: 0.3, bendL: -0.3, ...ik(1, 420, 670), lean: 3 }, L);
  } else if (t < 12.70) {
    // ——— 6 · "porque rolava cura": (outro ângulo, de baixo e pela esquerda) Filipe estende a mão; uma luz quente e suave; em "cura" o homem se endireita, larga a muleta (que tomba no chão) e pula de alegria ———
    L = ambiente(AMB.dia);
    camAt([SAM - 0.6, 1.05, 2.6], [SAM + 0.5, 1.2, -3.0], 42);
    const ben = ease(t, 10.85, 11.2);
    pessoa('filipe', SAM - 0.15, -3.2, { e: 'alegre', blink: false, look: 1, ...misturaPose(SOLTO, BENCAO_D, ben), lean: 3 * ben }, L);
    const AX = SAM + 1.05, AZ = -3.0;
    glow(AX, 1.0, AZ - 0.5, 2.0, 0.32 * ease(t, 11.15, 11.6) * (1 - ease(t, 12.0, 12.6)));
    poe('aleijado', AX, AZ);
    const solta = t >= 11.68, cai = ease(t, 11.7, 12.15), F = doCartao('aleijado', 440, 1000).add(V3(0, 0, 0.06)), T0 = doCartao('aleijado', 408, 480).add(V3(0, 0, 0.06));
    // a muleta gira em torno do pé até deitar no chão (para a frente, à frente dele), com um quique leve
    const len = T0.distanceTo(F), u0 = T0.clone().sub(F).normalize(), hd = V3(-0.97, 0, 0.25).normalize();   // deita de lado (atravessando o quadro), entre os dois
    const kq = cai * cai, dirM = u0.clone().multiplyScalar(1 - kq).add(hd.clone().multiplyScalar(kq)).normalize();
    dirM.y += Math.sin(Math.PI * ease(t, 12.15, 12.35)) * 0.08; dirM.normalize();
    const F2 = F.clone().add(V3(0, 0.07 * kq, 0));   // deitada, fica apoiada por cima do chão (não afunda)
    muleta(F2, F2.clone().add(dirM.multiplyScalar(len)));
    const up = ease(t, 12.0, 12.25);
    const pose = solta ? misturaPose({ armL: 0.3, bendL: -0.3, ...ik(1, 420, 670) }, ALTO, up) : { armL: 0.3, bendL: -0.3, ...ik(1, 420, 670) };
    pessoa('aleijado', AX, AZ, { e: solta ? 'alegre' : 'surprised', blink: false, look: -0.6, ...pose, lean: solta ? 0 : 3, bob: -pula(t, 12.05, 8, 0.07) }, L);
  } else if (t < 15.20) {
    // ——— 7 · "libertação, uns gritos de espíritos saindo": um homem aflito, mãos na cabeça e uma nuvenzinha cinza em cima; Filipe estende a mão; em "gritos" o homem solta um grito e a nuvenzinha sai voando para longe; ele fica em paz ———
    L = ambiente(AMB.dia);
    camAt([SAM - 0.4, 1.4, 0.6], [SAM - 0.4, 1.3, -3.2], 46);   // meia-largura 0,91: os dois cabem a ±0,55
    const ben = ease(t, 12.9, 13.25);
    pessoa('filipe', SAM + 0.15, -3.3, { e: 'focus', blink: false, look: -1, ...misturaPose(SOLTO, { armR: 0.3, bendR: -0.3, armL: 1.35, bendL: -0.55 }, ben) }, L);
    const sai = ease(t, 13.6, 14.85), paz = ease(t, 14.55, 14.9);
    const NX = SAM - 0.95, NZ = -3.05;
    pessoa('aflito', NX, NZ, { e: t < 13.5 ? 'angustia' : t < 14.4 ? 'choque' : 'alegre', blink: false, look: 0.5, cima: t >= 13.5 && t < 14.4 ? 0.6 : 0, ...misturaPose(CABECA, SOLTO, paz), nega: t < 13.5 ? Math.sin(t * 9) * 5 : 0 }, L);
    NUVEM_C.visible = sai < 1; NUVEM_C.position.set(NX + 0.2 - 2.2 * sai * sai, 2.15 + Math.sin(t * 7) * 0.03 + 2.6 * sai, NZ + 0.1); NUVEM_C.rotation.z = t * 1.5;
  } else if (t < 18.00) {
    // ——— 8 · "e a cidade ficou numa alegria surreal": a praça em festa: todos pulam de braços para cima; Filipe na frente, e o homem que usava muleta dança ao lado dele ———
    L = ambiente(AMB.dia);
    camAt([SAM + 0.4, 2.4, 7.0], [SAM + 0.4, 1.7, -2.6], 50);
    const up = ease(t, 15.9, 16.25);
    const G = [['v1', -1.9, -3.4], ['v2', -1.1, -3.9], ['v3', 0.9, -3.9], ['v4', 1.8, -3.4], ['v5', -2.6, -2.4], ['v6', 2.6, -2.4],
      ['k1', -2.0, -1.5], ['k2', 2.2, -1.5], ['v7', -3.3, -3.8], ['v8', 3.3, -3.8], ['aflito', -0.4, -2.7], ['velho', 0.9, -2.6]];
    G.forEach(([k, dx, z], i) => pessoa(k, SAM + 0.4 + dx * 0.68, z, { e: 'alegre', blink: false, look: dx < 0 ? 0.4 : -0.4, ...misturaPose(MAOS, ALTO, i % 2 ? up : up * 0.8), bob: -pula(t, 15.95 + (i % 3) * 0.1, 7, 0.06, i) }, L));
    pessoa('filipe', SAM + 0.4, -0.9, { e: 'alegre', blink: false, look: -0.4, ...misturaPose(SOLTO, PALMAS, up) }, L);
    pessoa('aleijado', SAM - 0.5, -1.0, { e: 'alegre', blink: false, look: 0.4, ...ALTO, bob: -pula(t, 15.2, 9, 0.1), walk: t * 9, lean: Math.sin(t * 4.5) * 6 }, L);
  } else if (t < 21.16) {
    // ——— 9 · (título) "aí tinha o Simão, um cara famoso por 'magia'": Simão no palco, grande no quadro; abre os braços e se curva; em "magia" estala os dedos ao lado do ombro e saem faíscas coloridas da ponta dos dedos ———
    L = ambiente(AMB.dia);
    camMove(t, 18.0, 21.16, [SX, 1.75, -0.4], [SX, 1.75, -1.0], [SX, 1.45, -5.0], [SX, 1.5, -5.0], 44);
    const abre = ease(t, 18.45, 18.8), cur = ease(t, 19.0, 19.3) * (1 - ease(t, 19.6, 19.9)), mg = ease(t, 20.0, 20.3);
    const pose = mg > 0 ? misturaPose(ESPANTO, ESTALO, mg) : misturaPose(SOLTO, ESPANTO, abre);
    pessoa('simao', SX, SZ, { e: 'alegre', blink: false, look: 0, ...pose, lean: 6 * cur, aceno: 14 * cur, bolsaCinto: true }, L, PALCO.h);
    fumaca(t, 18.4, SX - 0.75, PALCO.h + 0.2, SZ - 0.25, 0.9, 1.3, 5); fumaca(t, 18.5, SX + 0.75, PALCO.h + 0.2, SZ - 0.25, 0.9, 1.3, 5);
    if (t >= 20.29) { const D = doCartao(...DEDOS); faiscas(t, 20.29, D.x, D.y, D.z + 0.06, 18, 1.0, 1.0, 3, 0.7); }
  } else if (t < 23.60) {
    if (t < 22.70) {
      // ——— 10a · "que há anos deixava": close de Simão (outro ângulo, pela direita): sacode a manga e sai um pombo branco, que voa para o alto ———
      L = ambiente(AMB.dia);
      camAt([SX + 1.0, 1.9, -2.0], [SX + 0.2, 2.0, -4.85], 46);
      const sac = ease(t, 21.3, 21.55), sacode = t > 21.3 && t < 21.8 ? Math.sin((t - 21.3) * 30) * 0.15 : 0;
      pessoa('simao', SX, SZ, { e: 'alegre', blink: false, look: 0.6, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, armR: 1.6 + sacode, bendR: -0.2 }, sac), bolsaCinto: true }, L, PALCO.h);
      // o pombo sai da manga em 21,76 e sobe em arco para o poste do palco (onde aparece pousado no plano 11)
      const M0 = doCartao('simao', 610, 460).add(V3(0, 0, 0.1)), k = ease(t, 21.76, 22.9);
      if (t >= 21.76) { const P = new THREE.Vector3().lerpVectors(M0, POSTE_TOPO.clone().add(V3(0, 0.2, 0.2)), k); P.y += Math.sin(Math.PI * k) * 0.6; pombo(t, P, true); }
    } else {
      // ——— 10b · "hipnotizado": close do povo — olhos de espiral (em "hipnotizado", 22,8), balançando devagar ———
      L = ambiente(AMB.dia);
      camAt([SAM + 0.5, 1.45, 1.4], [SAM + 0.5, 1.3, -2.0], 48);
      const hip = ease(t, 22.72, 22.85);
      [['v2', SAM + 0.1, -2.0], ['v6', SAM + 0.9, -2.0], ['k1', SAM + 0.5, -1.5]].forEach(([kk, x, z], i) => pessoa(kk, x, z, { e: hip > 0.5 ? 'tonto' : 'surprised', blink: false, look: -1, ...MAOS, nega: hip > 0.5 ? Math.sin(t * 3 + i) * 6 : 0 }, L));
    }
  } else if (t < 25.84) {
    // ——— 11 · "achando que ele era tipo o grande poder": de baixo, Simão de braços para o alto, orgulhoso, com faíscas dos dois lados ———
    L = ambiente(AMB.dia);
    camAt([SX + 0.1, 1.1, -0.2], [SX + 0.1, 1.95, -5.0], 50);
    const up = ease(t, 24.3, 24.7);
    pessoa('simao', SX, SZ, { e: 'alegre', blink: false, look: 0, cima: 0.3, ...misturaPose(ESPANTO, BRACOS_CIMA, up), bolsaCinto: true }, L, PALCO.h);
    pombo(t, POSTE_TOPO.clone().add(V3(0, 0.2, 0.2)), false);
    for (const [s, t0] of [[-1, 24.64], [1, 24.8], [-1, 25.2], [1, 25.35]]) faiscas(t, t0, SX + s * 0.9, PALCO.h + 2.3, SZ + 0.1, 12, 0.8, 0.9, t0);
  } else if (t < 27.31) {
    // ——— 12 · "mas quando Felipe chegou": Filipe entra na praça andando, sorrindo (já inteiro no quadro) ———
    L = ambiente(AMB.dia);
    const fx = lerp(SAM + 2.45, SAM + 1.7, ease(t, 25.84, 27.0));   // meia-largura a d = 4,0: 0,91 → quadro de SAM+1,19 a SAM+3,01; Filipe ±0,35 cabe do 1º ao último quadro
    camAt([SAM + 2.1, 1.6, 0.6], [SAM + 2.1, 1.2, -3.6], 44);
    pessoa('filipe', fx, -3.4, { e: 'alegre', blink: false, look: -1, ...(t < 27.0 ? passo(t, 7) : {}), ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, armR: 1.2, bendR: -0.4 }, ease(t, 26.6, 26.9)) }, L);
  } else if (t < 29.60) {
    // ——— 13 · "o povo virou a chave e começou a crer": Simão no palco (esquerda), o povo no meio, Filipe à direita; em "virou" o povo vira para Filipe; em "crer" as mãos no peito ———
    L = ambiente(AMB.dia);
    camAt([SAM - 0.75, 2.4, 9.5], [SAM - 0.75, 1.8, -3.2], 50);   // meia-largura ≈ 3,3: de SAM-4,1 a SAM+2,6
    const vira = ease(t, 27.75, 28.05), crer = ease(t, 29.2, 29.5);
    pessoa('simao', SX, SZ, { e: vira > 0.5 ? 'confuso' : 'alegre', blink: false, look: 0.6, ...misturaPose(ESTALO, SOLTO, vira), bolsaCinto: true }, L, PALCO.h);
    { const D = doCartao(...DEDOS); faiscas(t, 27.35, D.x, D.y, D.z + 0.06, 8, 0.5, 0.7, 9, 0.7); }
    pombo(t, POSTE_TOPO.clone().add(V3(0, 0.2, 0.2)), false);
    pessoa('filipe', SAM + 1.9, -3.4, { e: fala(t, 28.3, 29.5, 'falaFeliz', 'alegre'), blink: false, look: -1, ...misturaPose(SOLTO, PALMAS, ease(t, 28.2, 28.5)) }, L);
    const G = [['v1', -1.3, -2.6], ['v2', -0.5, -3.1], ['v3', 0.3, -2.5], ['v4', -0.9, -1.5], ['k1', -0.1, -1.2], ['v5', 1.1, -3.3], ['v6', 1.0, -1.7], ['v7', -1.6, -3.7], ['k2', 0.65, -0.7], ['v8', 0.3, -4.0]];
    G.forEach(([kk, dx, z], i) => pessoa(kk, SAM + dx, z, { e: vira > 0.5 ? 'alegre' : 'tonto', blink: false, look: lerp(-1, 1, vira), ...misturaPose(MAOS, PEITO2, crer), bob: -Math.sin(Math.PI * ease(t, 27.8 + i * 0.03, 28.1 + i * 0.03)) * 0.03 }, L));
  } else if (t < 31.01) {
    // ——— 14 · "e se batizar": no riacho, Filipe batiza um homem (mão nas costas, inclina para trás até a água e sobe); outros esperam na margem ———
    L = ambiente(AMB.dia);
    camAt([RIO - 0.1, 1.6, 3.0], [RIO - 0.1, 0.55, -2.8], 46);
    batismo(t, 'v1', 29.9, L);
    [['v2', -1.25, -5.0], ['k1', -0.6, -5.3], ['v3', 1.35, -5.1]].forEach(([k, dx, z], i) => pessoa(k, RIO + dx, z, { e: 'alegre', blink: B(t, i + 4), look: dx < 0 ? 0.6 : -0.6, ...MAOS, ...respira(t, i) }, L));
  } else if (t < 34.16) {
    // ——— 15 · "o mais doido? Simão também acreditou": na margem, Simão olha, pensativo (mão no queixo); em "acreditou" põe as mãos no peito e sorri, assentindo ———
    L = ambiente(AMB.dia);
    camAt([RIO - 1.4, 1.55, 1.6], [RIO - 1.4, 1.3, -5.0], 42);
    const cr = ease(t, 33.05, 33.4), ac = t > 33.4 && t < 34.1 ? Math.max(0, Math.sin((t - 33.4) * 9)) * 8 : 0;
    pessoa('simao', RIO - 1.4, -5.0, { e: cr > 0.5 ? 'alegre' : 'confuso', blink: false, look: 0.7, ...misturaPose(QUEIXO, PEITO2, cr), aceno: ac, bolsaCinto: true }, L);
  } else if (t < 35.50) {
    // ——— 16 · "foi batizado": Filipe batiza Simão no riacho ———
    L = ambiente(AMB.dia);
    camAt([RIO - 0.1, 1.55, 2.6], [RIO - 0.1, 0.6, -2.8], 46);
    batismo(t, 'simao', 34.3, L);
  } else if (t < 37.20) {
    // ——— 17 · "e colou em Felipe o tempo todo": na rua de Samaria, Filipe anda e Simão vai logo atrás, olhando para ele, de mãos juntas ———
    L = ambiente(AMB.dia);
    const k = (t - 35.5) / 1.7, fx = lerp(SAM - 1.0, SAM + 1.8, k);
    const cx = lerp(SAM - 0.9, SAM + 0.6, k);
    camAt([cx, 1.65, 4.6], [cx, 1.15, -2.0], 44);
    pessoa('filipe', fx, -2.1, { e: 'alegre', blink: B(t, 1), look: 1, armL: 0.5 + Math.sin(t * 8) * 0.25, bendL: -0.6, armR: 0.5 - Math.sin(t * 8) * 0.25, bendR: -0.6, ...passo(t, 8) }, L);
    pessoa('simao', fx - 1.05, -1.9, { e: 'alegre', blink: false, look: 1, ...MAOS, ...passo(t, 8, 1.3), lean: 5, bolsaCinto: true }, L);
  } else if (t < 39.57) {
    // ——— 18 · "meio fascinado com os sinais": Filipe abençoa um velho curvado; uma luz quente; em "sinais" o velho se endireita e ergue os braços; Simão, ao lado, olha fascinado ———
    L = ambiente(AMB.dia);
    camAt([SAM + 0.25, 1.7, 4.2], [SAM + 0.25, 1.15, -3.0], 48);
    const ben = ease(t, 37.4, 37.75), dir = ease(t, 38.4, 38.9), up = ease(t, 38.9, 39.2);
    pessoa('simao', SAM - 0.9, -2.9, { e: 'surprised', blink: false, look: 1, ...misturaPose(MAOS, PEITO2, ease(t, 38.5, 38.8)), bolsaCinto: true }, L);
    pessoa('filipe', SAM + 0.25, -3.3, { e: 'alegre', blink: false, look: 1, ...misturaPose(SOLTO, BENCAO_D, ben) }, L);
    glow(SAM + 1.4, 1.2, -3.6, 2.0, 0.3 * ease(t, 37.9, 38.4) * (1 - ease(t, 39.0, 39.5)));
    pessoa('velho', SAM + 1.4, -3.0, { e: dir > 0.5 ? 'alegre' : 'tired', blink: false, look: -0.6, ...misturaPose({ armL: 0.3, bendL: -0.3, ...ik(1, 400, 700) }, ALTO, up), lean: -16 * (1 - dir), bob: -pula(t, 39.0, 8, 0.05) }, L);
  } else if (t < 41.81) {
    // ——— 19 · "quando Pedro e João chegam de Jerusalém": na entrada da aldeia, Pedro e João chegam andando lado a lado e atravessam um terço do quadro; Filipe acena (mão ao lado, longe da cabeça) e vai ao encontro ———
    L = ambiente(AMB.dia);
    camAt([SAM, 1.7, 4.5], [SAM, 1.8, -2.0], 54);   // meia-largura: 1,83 em z -1,9 e 1,98 em z -2,4
    const k = ease(t, 39.57, 41.4), px = lerp(SAM - 0.95, SAM + 0.3, k);
    pessoa('joao', px - 0.65, -2.4, { e: 'alegre', blink: B(t, 5), look: 1, ...SOLTO, ...(k < 1 ? passo(t, 7, 1) : {}) }, L);
    pessoa('pedro', px, -1.9, { e: 'alegre', blink: false, look: 1, ...SOLTO, cajado: true, ...(k < 1 ? passo(t, 7) : {}) }, L);
    const ac = ease(t, 40.1, 40.4) * (1 - ease(t, 41.2, 41.5));
    pessoa('filipe', lerp(SAM + 1.3, SAM + 1.0, ease(t, 40.8, 41.6)), -2.4, { e: 'alegre', blink: false, look: -1, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, 540 + Math.sin(t * 11) * 40, 380) }, ac), ...(t > 40.8 && t < 41.6 ? passo(t, 7) : {}) }, L);
  } else if (t < 44.00) {
    // ——— 20 · "eles oram, impõem as mãos": visto de cima, Pedro e João oram de mãos postas; diante deles, dois cristãos de joelhos; em "impõem" eles põem a mão na cabeça de cada um ———
    L = ambiente(AMB.dia);
    camAt([SAM + 0.06, 2.6, 2.1], [SAM + 0.06, 1.5, -3.6], 48);
    const PX = SAM - 0.98, JX = SAM + 1.1, PZ = -3.8;
    const A1 = [SAM - 0.3, -3.74], A2 = [SAM + 0.42, -3.73];
    poe('pedro', PX, PZ); poe('joao', JX, PZ); poe('v2', A1[0], A1[1]); poe('v3', A2[0], A2[1]);
    const im = ease(t, 42.77, 43.2);
    const cab1 = doCartao('v2', 300, 352), cab2 = doCartao('v3', 300, 352);
    const impoe = im > 0;
    pessoa('pedro', PX, PZ, { e: 'sereno', blink: false, look: 0, cima: 0.5 * (1 - im), ...(impoe ? { ...misturaPose(ORA, SOLTO, im), semBraco: 'd' } : ORA) }, L);
    pessoa('joao', JX, PZ, { e: 'sereno', blink: false, look: 0, cima: 0.5 * (1 - im), ...(impoe ? { ...misturaPose(ORA, SOLTO, im), semBraco: 'e' } : ORA) }, L);
    // o braço de quem impõe é desenhado no cartão de quem está de joelhos (por cima da cabeça, topo): do ombro até a mão,
    // que sai da posição de oração e chega ao alto da cabeça (ate = lerp(mão em oração, cabeça, im)); o cartão de joelhos está deslocado 210 para baixo
    const mao = (k, quem, cab) => { if (!impoe) return undefined; const S = doCartao(quem, quem === 'pedro' ? 386 : 214, 455), M = doCartao(quem, quem === 'pedro' ? 330 : 270, 610);
      const de = paraCartao(k, S), ate = paraCartao(k, M.lerp(cab, im)); de[1] -= 210; ate[1] -= 210; return { de, ate, pele: ELENCO[quem].pele, manga: ELENCO[quem].manto, topo: true }; };
    pessoa('v2', A1[0], A1[1], { e: 'sereno', blink: false, look: 0, ajoelhado: 1, ...ORA, maoAlheia: mao('v2', 'pedro', cab1) }, L);
    pessoa('v3', A2[0], A2[1], { e: 'sereno', blink: false, look: 0, ajoelhado: 1, ...ORA, maoAlheia: mao('v3', 'joao', cab2) }, L);
  } else if (t < 46.35) {
    // ——— 21 · "e a galera recebe o Espírito Santo ali na hora": uma luz quente desce do céu sobre o grupo; chaminhas acima das cabeças, luz no peito; todos se alegram ———
    const kd = ease(t, 44.0, 44.8), ch = ease(t, 44.3, 45.0);
    L = ambiente(AMB.dia, AMB.espirito, kd * 0.7);
    camAt([SAM + 0.2, 2.5, 7.0], [SAM + 0.2, 1.7, -3.0], 46);
    glow(SAM + 0.2, lerp(9, 4.6, kd), -4.6, 4 + 3 * kd, 0.6 * ease(t, 44.0, 44.5));
    _lingua = ch; _brilhoP = 0.5 * ch;
    const up = ease(t, 45.4, 45.8);
    const G = [['v2', -0.6, -2.6, 1], ['v3', 0.9, -2.6, 1], ['v1', -1.6, -3.3, 0], ['v4', 1.8, -3.3, 0], ['v5', -2.4, -2.4, 0], ['v6', 2.6, -2.3, 0], ['k1', -1.3, -1.6, 0], ['k2', 1.6, -1.6, 0], ['v7', -0.2, -4.2, 0], ['v8', 0.9, -4.3, 0]];
    G.forEach(([k, dx, z, aj], i) => pessoa(k, SAM + 0.2 + dx, z, { e: ch > 0.3 ? 'alegre' : 'calmo', blink: false, look: dx < 0 ? 0.4 : -0.4, cima: ch > 0.3 ? 0.6 : 0, ajoelhado: aj ? 1 - up : 0, ...misturaPose(aj ? ORA : MAOS, ALTO, up) }, L));
    pessoa('pedro', SAM - 0.9, -3.6, { e: 'alegre', blink: false, look: 0.4, cima: 0.5 * kd, ...misturaPose(SOLTO, PALMAS, kd) }, L);
    pessoa('joao', SAM + 1.3, -3.7, { e: 'alegre', blink: false, look: -0.4, cima: 0.5 * kd, ...misturaPose(SOLTO, PALMAS, kd) }, L);
  } else if (t < 48.08) {
    // ——— 22 · "na frente de todo mundo": de trás do povo que assiste: no canto da direita, Simão e outros olham o grupo iluminado lá no meio ———
    L = ambiente(AMB.espirito, AMB.dia, 0.3);
    camAt([SAM + 2.6, 2.1, 4.6], [SAM + 1.2, 1.2, -3.4], 46);
    glow(SAM + 0.2, 4.6, -4.6, 7, 0.55);
    _lingua = 1; _brilhoP = 0.5;
    [['v2', -0.6, -3.0], ['v3', 0.6, -3.3], ['v1', -1.4, -3.8], ['k1', 0.0, -2.4], ['v4', 1.3, -4.1]].forEach(([k, dx, z], i) => pessoa(k, SAM + 0.2 + dx, z, { e: 'alegre', blink: false, look: 0, ...ALTO, bob: -pula(t, 46.35, 6, 0.04, i) }, L));
    pessoa('pedro', SAM - 0.9, -4.2, { e: 'alegre', blink: false, look: 0.5, ...PALMAS }, L);
    _lingua = 0; _brilhoP = 0;
    pessoa('simao', SAM + 2.45, -1.6, { e: 'surprised', blink: false, look: -1, ...MAOS, bolsaCinto: true }, L);
    pessoa('a1', SAM + 1.85, -2.7, { e: 'surprised', blink: false, look: -1, ...MAOS }, L);
  } else if (t < 51.36) {
    // ——— 23 · "Simão vê aquilo e manda a frase mais sem noção": Simão de perto, de olhos arregalados para a luz; depois esfrega as mãos com um sorriso e pega a bolsinha da cintura ———
    L = ambiente(AMB.dia);
    camAt([SAM + 2.6, 1.6, 1.2], [SAM + 2.6, 1.35, -2.0], 42);
    glow(SAM + 1.0, 2.6, -6.5, 3, 0.35);
    const ideia = t >= 49.3, pega = ease(t, 50.2, 50.6);
    const esfrega = ideia && pega < 0.01 ? { ...ik(-1, 282 + Math.sin(t * 16) * 14, 590), ...ik(1, 318 - Math.sin(t * 16) * 14, 590) } : MAOS;
    const sobe = ease(t, 50.65, 51.0), PEGA = { armL: 0.3, bendL: -0.3, ...ik(1, 392, 650) };
    const pose = sobe > 0 ? misturaPose(PEGA, { armL: 0.3, bendL: -0.3, ...ik(1, 400, 560) }, sobe) : pega > 0 ? misturaPose(esfrega, PEGA, pega) : esfrega;
    pessoa('simao', SAM + 2.6, -2.0, { e: ideia ? 'alegre' : 'surprised', blink: false, look: ideia ? 0.3 : -0.8, ...pose, bolsaCinto: pega < 0.98, bolsa: pega >= 0.98 ? true : undefined }, L);
  } else if (t < 53.00) {
    // ——— 24 · "oferece dinheiro": Simão (esquerda) estende a bolsinha de moedas com as duas mãos para Pedro (direita); em "dinheiro" a sacode; Pedro olha, sério ———
    L = ambiente(AMB.dia);
    camAt([SAM + 0.28, 1.6, 2.1], [SAM + 0.28, 1.25, -2.6], 44);
    poe('simao', SAM - 0.25, -2.6);
    const est = ease(t, 51.36, 51.75), mex = t > 51.9 && t < 52.5 ? Math.sin((t - 51.9) * 30) * 12 : 0;
    const alvo = paraCartao('simao', V3(SAM + 0.3, 1.15, -2.5));
    pessoa('simao', SAM - 0.25, -2.6, { e: 'alegre', blink: false, look: 1, ...misturaPose({ armL: 0.3, bendL: -0.3, ...ik(1, 400, 560) }, { ...ik(-1, alvo[0] - 60, alvo[1] + 30), ...ik(1, alvo[0], alvo[1] + mex) }, est), bolsa: true, lean: 6 * est }, L);
    pessoa('pedro', SAM + 0.88, -2.7, { e: 'focus', blink: false, look: -1, ...SOLTO }, L);
  } else if (t < 56.04) {
    // ——— 25 · "'me dá esse poder também, pra eu passar pra quem eu quiser'": Simão de perto, falando animado: estende a bolsinha para Pedro, põe a mão no peito ("eu") e abre o braço ("quem eu quiser") ———
    L = ambiente(AMB.dia);
    camAt([SAM - 0.25, 1.6, 0.4], [SAM - 0.25, 1.3, -2.6], 42);
    const k1 = ease(t, 53.05, 53.35), k2 = ease(t, 54.2, 54.45), k3 = ease(t, 54.7, 55.0);
    const dirD = { ...ik(1, 520, 540) };
    let esq = misturaPose({ armL: 0.3, bendL: -0.3 }, PEITO_E, k2); if (k3 > 0) esq = misturaPose(PEITO_E, { armL: 1.5, bendL: -0.1 }, k3);
    pessoa('simao', SAM - 0.4, -2.6, { e: fala(t, 53.0, 55.4, 'falaFeliz', 'alegre'), blink: false, look: 0.6, ...misturaPose({ armR: 0.3, bendR: -0.3 }, dirD, 0.6 + 0.4 * k1), armL: esq.armL, bendL: esq.bendL, bolsa: true }, L);
  } else if (t < 58.32) {
    // ——— 26 · "Pedro corta na hora, bem firme": Pedro de perto, firme (sobrancelhas baixas): a palma à frente do peito ("não!") e balança a cabeça ———
    L = ambiente(AMB.dia, AMB.tenso, 0.4);
    camAt([SAM + 1.05, 1.62, 0.5], [SAM + 1.05, 1.32, -2.7], 42);
    const nao = ease(t, 56.25, 56.5);
    pessoa('pedro', SAM + 1.05, -2.7, { e: fala(t, 56.5, 58.2, 'falaFirme', 'firme'), blink: false, look: -0.7, ...misturaPose(SOLTO, NAO, nao), nega: nega(t, 56.4, 57.4, 12) }, L);
  } else if (t < 60.64) {
    // ——— 27 · "não dá pra comprar dom de Deus": Pedro empurra a bolsinha de volta (mão encostada nela) e Simão recolhe para o peito; em "Deus" Pedro aponta para o alto ———
    L = ambiente(AMB.dia, AMB.tenso, 0.4);
    camAt([SAM + 0.28, 1.6, 2.1], [SAM + 0.28, 1.25, -2.6], 44);
    poe('simao', SAM - 0.25, -2.6); poe('pedro', SAM + 0.88, -2.7);
    const volta = ease(t, 59.35, 59.9), cima = ease(t, 59.95, 60.25);
    const P = new THREE.Vector3().lerpVectors(V3(SAM + 0.3, 1.15, -2.5), doCartao('simao', 330, 600), volta);
    const aS = paraCartao('simao', P), aP = paraCartao('pedro', P.clone().add(V3(0.12, 0.05, 0)));
    pessoa('simao', SAM - 0.25, -2.6, { e: volta > 0.3 ? 'medo' : 'alegre', blink: false, look: 1, rubor: volta, ...ik(-1, aS[0] - 60 * (1 - volta), aS[1] + 30), ...ik(1, aS[0], aS[1]), bolsa: true, lean: 6 * (1 - volta) }, L);
    const empurra = ease(t, 59.0, 59.35);
    const poseP = cima > 0 ? misturaPose({ armL: 0.3, bendL: -0.3, ...ik(-1, aP[0], aP[1]) }, { armL: 0.3, bendL: -0.3, armR: 2.75, bendR: 0.05 }, cima)
      : misturaPose(SOLTO, { armR: 0.3, bendR: -0.3, ...ik(-1, aP[0], aP[1]) }, empurra);
    pessoa('pedro', SAM + 0.88, -2.7, { e: fala(t, 58.32, 60.6, 'falaFirme', 'firme'), blink: false, look: cima > 0.5 ? 0 : -1, cima: 0.6 * cima, ...poseP }, L);
  } else if (t < 63.64) {
    // ——— 28 · "que o coração dele tava torto, cheio de amargura": Pedro aponta o peito de Simão; um coraçãozinho aparece no peito dele: em "torto" ele entorta e amassa, em "amargura" murcha num cinza-esverdeado; Simão fica envergonhado ———
    L = ambiente(AMB.tenso);
    camAt([SAM + 0.1, 1.5, 1.3], [SAM + 0.1, 1.2, -2.6], 48);
    const kc = ease(t, 60.8, 61.1), to = ease(t, 61.7, 62.15), am = ease(t, 62.75, 63.3);
    pessoa('simao', SAM - 0.4, -2.6, { e: 'sad', blink: false, look: 0.4, rubor: 1, ...SOLTO, bolsa: true, coracao: { k: kc, torto: to, amargo: am } }, L);
    pessoa('pedro', SAM + 0.68, -2.75, { e: fala(t, 60.64, 63.5, 'falaFirme', 'firme'), blink: false, look: -1, ...misturaPose(SOLTO, APONTA_E, ease(t, 60.7, 61.0)), armR: 0.3, bendR: -0.3 }, L);
  } else if (t < 66.08) {
    // ——— 29 · "e que ele precisava mudar por dentro": Pedro de perto, firme mas sereno; em "mudar por dentro" põe a mão no próprio peito ———
    L = ambiente(AMB.tenso, AMB.dia, 0.4);
    camAt([SAM + 0.95, 1.62, 0.6], [SAM + 0.95, 1.32, -2.75], 42);
    pessoa('pedro', SAM + 0.95, -2.75, { e: fala(t, 63.64, 65.4, 'falaFirme', 'firme'), blink: false, look: -0.6, ...misturaPose(SOLTO, PEITO, ease(t, 64.35, 64.65)) }, L);
  } else if (t < 67.90) {
    // ——— 30 · "Simão fica com medo real": Simão de perto, com medo, as mãos no peito, tremendo e vermelho de vergonha ———
    L = ambiente(AMB.tenso);
    camAt([SAM - 0.4, 1.6, 0.4], [SAM - 0.4, 1.3, -2.6], 42);
    pessoa('simao', SAM - 0.4 + Math.sin(t * 38) * 0.006, -2.6, { e: 'medo', blink: false, look: 0.4, rubor: 1, ...PEITO2 }, L);
  } else if (t < 69.71) {
    // ——— 31 · "e pede pra eles orarem por ele": visto de cima, Simão cai de joelhos de mãos postas e pede (com medo); Pedro e João olham para ele e juntam as mãos para orar ———
    L = ambiente(AMB.tenso, AMB.dia, ease(t, 68.8, 69.7) * 0.6);
    camAt([SAM + 0.25, 3.0, 1.8], [SAM + 0.25, 0.9, -2.9], 48);
    const aj = ease(t, 67.95, 68.35);
    pessoa('simao', SAM - 0.35, -2.5, { e: fala(t, 68.4, 69.6, 'falaMedo', 'medo'), blink: false, look: 0.6, cima: 0.4 * aj, rubor: 1, ajoelhado: aj, ...misturaPose(PEITO2, ORA, aj) }, L);
    const ora = ease(t, 69.05, 69.4);
    pessoa('pedro', SAM + 0.55, -3.0, { e: 'calmo', blink: false, look: -1, ...misturaPose(SOLTO, ORA, ora) }, L);
    pessoa('joao', SAM + 1.2, -3.3, { e: 'calmo', blink: false, look: -1, ...misturaPose(MAOS, ORA, ora), aceno: t > 68.6 && t < 69.2 ? Math.max(0, Math.sin((t - 68.6) * 10)) * 6 : 0 }, L);
  } else if (t < 71.44) {
    // ——— 32 · "e Pedro e João seguem viagem": na estrada, os dois andam para a direita, atravessando o quadro ———
    L = ambiente(AMB.dia);
    const k = (t - 69.71) / 1.73, px = lerp(EST + 11.45, EST + 12.9, k), cx = EST + 11.7;
    camAt([cx, 1.6, 6.4], [cx, 1.1, -0.2], 50);   // câmera fixa; meia-largura ≈ 1,7 (EST+10,0 a EST+13,4)
    pessoa('pedro', px, 0.3, { e: 'alegre', blink: B(t, 2), look: 1, armR: 0.5 - Math.sin(t * 8) * 0.25, bendR: -0.6, cajado: true, ...passo(t, 8) }, L);
    pessoa('joao', px - 1.0, -0.3, { e: 'alegre', blink: B(t, 3), look: 1, armL: 0.5 + Math.sin(t * 8) * 0.25, bendL: -0.6, armR: 0.5 - Math.sin(t * 8) * 0.25, bendR: -0.6, ...passo(t, 8, 1) }, L);
  } else if (t < 72.44) {
    // ——— 33 · "anunciando em várias aldeias" (1): de manhã, Pedro fala para o povo de uma aldeia ———
    L = ambiente(AMB.manha);
    camAt([ALD1 + 0.2, 1.8, 4.6], [ALD1 + 0.2, 1.1, -2.0], 46);
    pessoa('pedro', ALD1 - 0.6, -2.6, { e: fala(t, 71.44, 72.4, 'falaFeliz', 'alegre'), blink: false, look: 1, ...PALMAS }, L);
    [['a1', 0.6, -2.4], ['a2', 1.3, -3.0], ['a3', 0.9, -1.6]].forEach(([k, dx, z], i) => pessoa(k, ALD1 + dx, z, { e: 'alegre', blink: B(t, i), look: -1, ...MAOS }, L));
  } else if (t < 73.39) {
    // ——— 34 · "anunciando em várias aldeias" (2): no fim da tarde, outra aldeia; João fala e o povo escuta ———
    L = ambiente(AMB.ocaso);
    camAt([ALD2 - 0.1, 1.8, 4.6], [ALD2 - 0.1, 1.1, -2.0], 46);
    pessoa('joao', ALD2 + 0.6, -2.6, { e: fala(t, 72.44, 73.3, 'falaFeliz', 'alegre'), blink: false, look: -1, ...PALMAS }, L);
    pessoa('pedro', ALD2 + 1.4, -3.3, { e: 'alegre', blink: false, look: -1, ...MAOS }, L);
    [['a4', -0.6, -2.4], ['k2', -0.9, -1.4], ['a3', -1.3, -3.1]].forEach(([k, dx, z], i) => pessoa(k, ALD2 + dx, z, { e: 'alegre', blink: B(t, i + 4), look: 1, ...MAOS }, L));
  } else if (t < 75.20) {
    // ——— 35 · "e fica aquele gosto de choque": na praça vazia, ao entardecer, Simão sozinho olha a bolsinha na mão, em choque ———
    L = ambiente(AMB.ocaso);
    camMove(t, 73.39, 75.2, [SAM - 0.3, 1.7, 2.8], [SAM - 0.3, 1.6, 1.6], [SAM - 0.3, 1.25, -2.6], [SAM - 0.3, 1.3, -2.6], 44);
    pessoa('simao', SAM - 0.3, -2.6, { e: t < 74.55 ? 'sad' : 'choque', blink: false, look: 0.3, ...ik(1, 380, 560), armL: 0.3, bendL: -0.3, bolsa: true, rubor: 0.6 }, L);
  } else if (t < 78.08) {
    // ——— 36 · "tipo… tem coisas que parecem poder": no palco vazio, ao entardecer, Simão estala os dedos: saem só umas faisquinhas e uma fumacinha que se desfaz; ele olha a mão vazia ———
    L = ambiente(AMB.ocaso);
    camAt([SX, 1.75, -0.6], [SX, 1.5, -5.0], 44);
    const ergue = ease(t, 75.9, 76.2), baixa = ease(t, 77.35, 77.75);
    const pose = baixa > 0 ? misturaPose(ESTALO, { armL: 0.3, bendL: -0.3, ...ik(1, 400, 560) }, baixa) : misturaPose(SOLTO, ESTALO, ergue);
    pessoa('simao', SX, SZ, { e: baixa > 0.5 ? 'sad' : 'confuso', blink: false, look: baixa > 0.5 ? 0.3 : 0.2, cima: 0.5 * ergue * (1 - baixa), ...pose }, L, PALCO.h);
    { const D = doCartao(...DEDOS); faiscas(t, 76.3, D.x, D.y, D.z + 0.06, 7, 0.45, 0.7, 21, 0.7); fumaca(t, 76.6, D.x + 0.12, D.y + 0.05, D.z + 0.06, 0.6, 1.0, 5); }
  } else {
    // ——— 37 · "mas só o que é de verdade não dá pra colocar preço": a praça ao sol, uma luz quente lá no alto; Filipe, Pedro e João no meio do povo feliz (o homem da muleta pulando atrás); Simão de mãos postas, à direita, sem ninguém na frente ———
    // câmera fixa (só sobe um pouco): meia-largura 2,26 em z -3,2 → de SAM-2,06 a SAM+2,46; nenhuma fatia nas bordas
    const kd = ease(t, 78.1, 79.0);
    L = ambiente(AMB.dia, AMB.espirito, 0.5 * kd);
    camMove(t, 78.08, DUR, [SAM + 0.2, 2.1, 5.4], [SAM + 0.2, 2.25, 5.4], [SAM + 0.2, 1.55, -3.2], [SAM + 0.2, 1.6, -3.2], 50);
    glow(SAM + 0.2, 6.0, -7.5, 7, 0.5 * kd);
    const G = [['v1', -1.9, -4.6], ['v2', -1.3, -4.5], ['v6', 0.6, -4.5], ['v4', 1.4, -4.5], ['v5', 2.2, -4.7],
      ['aflito', -1.5, -3.4], ['k1', -0.95, -2.3], ['k2', 0.75, -2.3]];
    G.forEach(([k, x, z], i) => pessoa(k, SAM + x, z, { e: 'alegre', blink: false, look: x < 0.2 ? 0.4 : -0.4, ...misturaPose(MAOS, ALTO, i % 2 ? kd : 0.6 * kd) }, L));
    pessoa('aleijado', SAM - 0.4, -4.5, { e: 'alegre', blink: false, look: 0.4, ...ALTO, bob: -pula(t, 78.1, 8, 0.08) }, L);
    pessoa('pedro', SAM - 0.55, -3.4, { e: 'alegre', blink: false, look: 0.4, ...misturaPose(SOLTO, PALMAS, kd) }, L);
    pessoa('filipe', SAM + 0.25, -3.3, { e: 'alegre', blink: false, look: 0, ...misturaPose(SOLTO, ALTO, kd) }, L);
    pessoa('joao', SAM + 1.0, -3.4, { e: 'alegre', blink: false, look: -0.4, ...misturaPose(SOLTO, PALMAS, kd) }, L);
    pessoa('simao', SAM + 1.95, -3.2, { e: 'calmo', blink: false, look: -0.6, ...ORA }, L);
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
