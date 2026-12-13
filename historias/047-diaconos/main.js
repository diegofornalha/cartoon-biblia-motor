// 047 · A escolha dos sete diáconos (Atos 6.1-7) — estilo Cartoon 3D. Sem texto, letras ou números.
// Base: 042-mago-simao (céu, cidade, multidão, imposição de mãos com maoAlheia.topo e aproximação contínua) e 041-cornelio.
// Deus e o Espírito só como luz (brilho quente atrás e acima, em rampa, sem flash). As viúvas tristes, nunca bravas. Comida = cestas de pão.
// Estêvão: cheio de graça, o rosto brilha suave (p.rostoLuz) em todos os planos. A narração NÃO chega ao apedrejamento.
// Linha do tempo = narração (044_atos-6-sete-diaconos.mp3, 72,88 s; a última palavra termina em 72,878 s).
// Lugares (longe uns dos outros): a praça de Jerusalém com a mesa dos pães (x = 0), o pátio do templo com a colunata (x = 200), a estrada (x = 400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 72.95;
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
for (let i = 0; i < 18; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, 200, 400][i % 3];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 3 | 0) - 3) * 30 + rnd(i) * 10, 42 + rnd(i * 7) * 14, -130 - rnd(i * 3) * 40);
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const lajeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(120,100,70,.35)'; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); for (let c = 0; c < 4; c++) { const x = c * 128 + (i % 2) * 64; g.beginPath(); g.moveTo(x, i * 64); g.lineTo(x, i * 64 + 64); g.stroke(); } } }, rep);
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
// cesta de pães 3D (na mesa)
function cesta3D(x, y, z, s = 1) {
  add(scene, new THREE.Mesh(cil(0.26 * s, 0.2 * s, 0.22 * s, 14), toon('#b07838')), x, y + 0.11 * s, z, 0.015);
  for (const [dx, dz] of [[-0.1, 0], [0.1, 0.02], [0, -0.08], [0.02, 0.09]]) add(scene, new THREE.Mesh(esfera(0.1 * s, 12, 8), toon('#d89a4a')), x + dx * s, y + 0.25 * s, z + dz * s, 0.012).scale.y = 0.7;
}

// ═════════ A PRAÇA DE JERUSALÉM (x = 0): casas de pedra, palmeiras, a mesa dos pães com as cestas (atrás), o templo lá longe ═════════
const PR = 0;
const MESA = { x: PR + 0.9, z: -5.0 };
{
  add(scene, new THREE.Mesh(box(140, 0.06, 120), toon('#ffffff', { map: chaoTx('#d4bf92', 36) })), PR, 0, -20, 0);
  for (let i = 0; i < 9; i++) { const h = 2.6 + rnd(i * 3) * 1.2; casaPedra(PR - 18 + i * 4.5, -9.0 - rnd(i) * 1.2, 4.0, h, 3.4); }
  for (let i = 0; i < 6; i++) { const h = 3 + rnd(i * 7) * 1.6; casa(PR - 13 + i * 5.2, -15 - rnd(i * 5) * 2, 4.2, h, 3.4, ['#efe4cc', '#e6dcc4', '#f2e8d4'][i % 3]); }
  palmeira(PR - 4.6, -7.2, 4.2); palmeira(PR + 5.2, -7.0, 4.4); palmeira(PR + 12, -7.4, 4.0);
  // a mesa dos pães (tampo e pernas) com três cestas
  add(scene, new THREE.Mesh(box(3.0, 0.1, 0.9), toon('#a8743e')), MESA.x, 0.82, MESA.z, 0.03);
  for (const [dx, dz] of [[-1.35, -0.35], [1.35, -0.35], [-1.35, 0.35], [1.35, 0.35]]) add(scene, new THREE.Mesh(box(0.1, 0.8, 0.1), toon('#7a5030')), MESA.x + dx, 0.4, MESA.z + dz, 0.015);
  cesta3D(MESA.x - 0.9, 0.87, MESA.z); cesta3D(MESA.x, 0.87, MESA.z + 0.05); cesta3D(MESA.x + 0.9, 0.87, MESA.z);
  // jarros ao lado da mesa
  for (const dx of [-1.9, 1.9]) add(scene, new THREE.Mesh(esfera(0.24, 14, 10), toon('#c8683a')), MESA.x + dx, 0.24, MESA.z - 0.1, 0.02).scale.y = 1.2;
  const G = new THREE.Group(); scene.add(G); jerusalemLonge(G, 0.9); G.position.set(PR + 4, 0, -62);
}

// ═════════ O PÁTIO DO TEMPLO (x = 200): lajes, a colunata (Pórtico de Salomão) e a fachada do templo atrás ═════════
const PT = 200;
{
  add(scene, new THREE.Mesh(box(120, 0.06, 100), toon('#ffffff', { map: lajeTx('#e2d4b4', 40) })), PT, 0, -20, 0);
  for (let i = 0; i < 13; i++) { const x = PT - 9.6 + i * 1.6;
    add(scene, new THREE.Mesh(cil(0.24, 0.27, 4.2, 14), toon('#f4ecd8')), x, 2.1 + 0.25, -7.0, 0.03);
    add(scene, new THREE.Mesh(box(0.7, 0.25, 0.7), toon('#e2d4b4')), x, 0.125, -7.0, 0.025);
    add(scene, new THREE.Mesh(box(0.66, 0.2, 0.66), toon('#e2d4b4')), x, 4.55, -7.0, 0.025); }
  add(scene, new THREE.Mesh(box(21.4, 0.6, 1.2), toon('#ece0c4')), PT, 4.95, -7.0, 0.04);
  // a fachada do templo, alta, atrás da colunata
  add(scene, new THREE.Mesh(box(12, 13, 4), toon('#fbf6ea')), PT + 1, 6.5, -20, 0.06);
  add(scene, new THREE.Mesh(box(12.6, 1.0, 4.6), toon('#f2c040', { emissive: new THREE.Color('#a07010'), emissiveIntensity: 0.3 })), PT + 1, 13.5, -20, 0.05);
  add(scene, new THREE.Mesh(box(3.2, 6.5, 0.2), toon('#e8b840')), PT + 1, 3.25, -17.9, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(6, 9, 4), toon('#efe6d0')), PT + 1 + s * 9, 4.5, -19, 0.05);
}

// o degrau do pórtico onde fica a fileira de trás dos Doze (trecho x = PT - 6; nenhum outro plano usa este trecho)
const DZ = PT - 6, DEGRAU = 0.4;
add(scene, new THREE.Mesh(box(4.6, DEGRAU, 1.3), toon('#ffffff', { map: lajeTx('#d6c6a2', 2) })), DZ, DEGRAU / 2 - 0.001, -4.55, 0);
add(scene, new THREE.Mesh(box(4.6, 0.04, 0.04), toon('#b8a47e')), DZ, DEGRAU, -3.9, 0);

// ═════════ A ESTRADA (x = 400): estrada ao longo de x, acácias, uma cidade pequena lá longe à esquerda (de onde Nicolau vem) ═════════
const EST = 400;
{
  add(scene, new THREE.Mesh(box(140, 0.06, 100), toon('#ffffff', { map: chaoTx('#d8c28e', 30) })), EST, 0, -20, 0);
  add(scene, new THREE.Mesh(box(80, 0.07, 2.4), toon('#ffffff', { map: terraTx() })), EST, 0.005, 0, 0);
  for (const [x, z, s] of [[EST - 4, -6, 1.1], [EST + 3, -7, 0.9], [EST + 8, -6, 1.0], [EST - 9, -8, 1.0]]) acacia(x, z, s);
  for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.22 + rnd(i) * 0.2, 0), toon('#b09c7a')), EST - 10 + i * 3.1, 0.1, -1.7 - rnd(i * 3) * 1.2, 0.02);
  for (let i = 0; i < 9; i++) { const h = 1.8 + rnd(i * 5) * 1.6; casa(EST - 26 + i * 2.7 + rnd(i) * 1.2, -30 - rnd(i * 7) * 6, 2.4, h, 2, ['#efe4cc', '#e6dcc4', '#f2e8d4'][i % 3]); }
  palmeira(EST - 20, -27, 3.6); palmeira(EST - 13, -29, 3.8);
}

// ——— brilhos aditivos (luz quente: o Espírito, a graça) ———
const GLOWS = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
// aura de Estêvão: brilho quente e pequeno atrás da cabeça dele (separado do cartão, lição 031)
function aura(o = 0.3, s = 1.5) { const m = cards.estevao.m; if (!m.visible) return; const P = m.position, a = yawDe(m), aj = (_pose.estevao || {}).aj || 0; glow(P.x - 0.12 * Math.sin(a), P.y + (1.45 - 0.42 * aj) * m.scale.y, P.z - 0.12 * Math.cos(a), s, o); }

// ——— personagens ———
const AP = (pele, manto, faixa, cabelo, barba, estilo = 'curto') => ({ pele, manto, faixa, cabelo, estilo, barba });
const VIUVA_G = (pele, manto, capuz) => ({ pele, manto, barra: '#ffffff', faixa: '#ffffff', capuz, cilios: true, rugas: true });   // viúvas de língua grega: véu azul e barra branca
const VIUVA_H = (pele, manto, capuz) => ({ pele, manto, faixa: '#6a4a2a', capuz, cilios: true, rugas: true });                     // viúvas de língua hebraica: véu marrom
const SAC = (pele, barba, extra = {}) => ({ pele, manto: '#f6f2e6', barra: '#3a5aa8', faixa: '#3a5aa8', turbante: '#ffffff', turbante2: '#3a5aa8', turbanteAlto: true, cabelo: barba, estilo: 'curto', barba, ...extra });
const ELENCO = {
  // os Doze
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  joao: { pele: '#e2b48c', manto: '#a8503a', barra: '#e6d3b0', cabelo: '#3a2418', estilo: 'longo' },
  ap3: AP('#c99a72', '#8a6a4a', '#4a3a2a', '#3a2618', '#3a2618'), ap4: AP('#e2b48c', '#6a7a5a', '#3a4a2a', '#5a3a22', '#5a3a22'),
  ap5: AP('#d0a07a', '#9a5a4a', '#e6d3b0', '#2a1d16', '#2a1d16'), ap6: AP('#b98a62', '#5a6a8a', '#e6d3b0', '#1e1612', '#1e1612', 'careca'),
  ap7: AP('#e2b98f', '#a8884a', '#5a4a2a', '#8a5a2a', '#8a5a2a'), ap8: AP('#c99a72', '#7a5a7a', '#e6d3b0', '#3a2418', '#3a2418'),
  ap9: AP('#d9a87e', '#4a7a6a', '#e6d3b0', '#6a6660', '#8a8680'), ap10: AP('#d0a07a', '#9a7a5a', '#3a2a1a', '#2a1d16', '#2a1d16', 'longo'),
  ap11: AP('#e2b48c', '#6a5a4a', '#c8b48a', '#4a2c1a', '#4a2c1a'), ap12: AP('#c08a60', '#8a8a6a', '#4a4a3a', '#2a1d16', '#2a1d16', 'careca'),
  // os sete
  estevao: { pele: '#e8b890', manto: '#f4ead2', barra: '#d8a030', faixa: '#d8a030', cabelo: '#3a2418', estilo: 'curto' },
  filipe: { pele: '#e2b48c', manto: '#4a7ab0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  procoro: { pele: '#c99a72', manto: '#5a9a5a', faixa: '#2a5a3a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  nicanor: { pele: '#d9a87e', manto: '#8a5aa0', faixa: '#e6d3b0', cabelo: '#9a9690', estilo: 'careca', barba: '#c8c4bc' },
  timao: { pele: '#e2b98f', manto: '#d07a3a', faixa: '#7a3a1a', cabelo: '#5a3a22', estilo: 'longo' },
  parmenas: { pele: '#b98a62', manto: '#3a8a9a', faixa: '#e6d3b0', cabelo: '#1e1612', estilo: 'careca', barba: '#1e1612' },
  nicolau: { pele: '#ecc29c', manto: '#b8903a', faixa: '#6a4a2a', cabelo: '#8a5a2a', estilo: 'curto', barba: '#8a5a2a', alforje: true },
  // a reclamação
  grego: { pele: '#d9a87e', manto: '#5aa0c8', barra: '#ffffff', faixa: '#ffffff', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  g2: { pele: '#e2b48c', manto: '#7ab0d0', barra: '#ffffff', faixa: '#ffffff', cabelo: '#5a3a22', estilo: 'curto' },
  g3: { pele: '#c99a72', manto: '#4a8ab0', barra: '#ffffff', faixa: '#ffffff', cabelo: '#3a2618', estilo: 'curto', barba: '#3a2618' },
  servo: { pele: '#d0a07a', manto: '#c8a070', faixa: '#7a5a3a', cabelo: '#3a2618', estilo: 'curto', barba: '#3a2618' },
  vg1: VIUVA_G('#e2b48c', '#7aa6c8', '#2f4f78'), vg2: VIUVA_G('#c99a72', '#6a8ab8', '#3a5a8a'), vg3: VIUVA_G('#d9a87e', '#8ab0c0', '#2a4a6a'),
  vh1: VIUVA_H('#d0a07a', '#a87a5a', '#6a4a3a'), vh2: VIUVA_H('#e2b98f', '#9a6a4a', '#5a3a2a'),
  // o povo
  v1: { pele: '#d9a87e', manto: '#d07a4a', faixa: '#7a3a22', cabelo: '#3a2618', estilo: 'curto', barba: '#3a2618' },
  v2: { pele: '#ecc29c', manto: '#d07a9a', barra: '#f2e6c8', faixa: '#8a3a5a', cabelo: '#5a3a22', estilo: 'longo', cilios: true },
  v3: { pele: '#c08a60', manto: '#5a8ab0', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto' },
  v4: { pele: '#d9a87e', manto: '#6ab07a', barra: '#f2e6c8', faixa: '#2a5a3a', capuz: '#e8dcc0', cilios: true },
  v5: { pele: '#e2b98f', manto: '#b8903a', faixa: '#6a4a2a', cabelo: '#8a5a2a', estilo: 'curto', barba: '#8a5a2a' },
  v6: { pele: '#c99a72', manto: '#e08a4a', barra: '#f2e6c8', faixa: '#8a4a2a', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
  v7: { pele: '#b98a62', manto: '#8a5a3a', faixa: '#e8c060', cabelo: '#5a3a22', estilo: 'careca', barba: '#5a3a22' },
  v8: { pele: '#ecc29c', manto: '#7ab0d8', faixa: '#f2e6c8', capuz: '#f2e6c8', cilios: true },
  v9: { pele: '#d0a07a', manto: '#a05a6a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  v10: { pele: '#e2b48c', manto: '#c8b050', barra: '#f2e6c8', faixa: '#6a5a2a', capuz: '#f0e4c8', cilios: true },
  k1: { pele: '#e2b48c', manto: '#e8b040', faixa: '#b8402e', cabelo: '#3a2618', estilo: 'curto' },
  k2: { pele: '#c99a72', manto: '#e87a8a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
  // os sacerdotes (túnica branca, turbante alto, barra azul)
  s1: SAC('#d9a87e', '#9a9690'), s2: SAC('#e2b48c', '#3a2618'), s3: SAC('#c99a72', '#c8c4bc'), s4: SAC('#d0a07a', '#2a1d16'), s5: SAC('#e2b98f', '#6a4a2a'),
};
const HD = { pedro: 2.0, joao: 1.6, estevao: 2.0, vg1: 2.0, grego: 1.8, servo: 1.6, vh1: 1.6, filipe: 1.5, nicolau: 1.6, nicanor: 1.4, procoro: 1.3, timao: 1.3, parmenas: 1.3, vg2: 1.3, vh2: 1.3, k1: 1.2 };
const ESCALA = { k1: 0.72, k2: 0.7 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.0, c = canvas(800 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
let _rl = 0.35;   // rostoLuz de Estêvão no plano (suave, sempre)
function pessoa(k, x, z, p, luzc, y = 0) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(ESCALA[k] || 1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc);
  if (k === 'estevao' && p.rostoLuz === undefined) p = { ...p, rostoLuz: _rl };
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESCALA[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * m.scale.y)]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * m.scale.y, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const corre = (t, ph = 0, dir = 1) => { const s = Math.sin(t * 13 + ph); return { walk: t * 13 + ph, bob: -Math.abs(s) * 0.03, lean: 12 * dir, armL: 0.9 + 0.8 * s, bendL: -1.1, armR: 0.9 - 0.8 * s, bendR: -1.1 }; };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); if ((k > 0.5 ? B : A).palmas) o.palmas = (k > 0.5 ? B : A).palmas; return o; };
const PEITO2 = { ...ik(-1, 282, 560), ...ik(1, 318, 560) };
const PEITO_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 282, 560) };
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const APONTA_D = { armL: 0.3, bendL: -0.3, armR: 1.45, bendR: -0.08 };
const APONTA_E = { armR: 0.3, bendR: -0.3, armL: 1.45, bendL: -0.08 };
const ALTO = { ...ik(-1, 175, 430), ...ik(1, 425, 430) };
const PALMAS = { ...ik(-1, 120, 600), ...ik(1, 480, 600), palmas: true };
const PALMA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 500, 560), palmas: 'd' };   // a mão direita aberta, estendida para quem está à direita
const PALMA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 100, 560), palmas: 'e' };
const NAO = { armL: 0.3, bendL: -0.3, ...ik(1, 370, 520), palmas: 'd' };                 // "não": a palma à frente do peito, nunca acima do ombro
const CESTA = { ...ik(-1, 236, 650) };                                       // o braço esquerdo dobrado, segurando a cesta pela alça
const ACENO_PEITO = (t) => ({ ...ik(1, 470 + Math.sin(t * 10) * 14, 480), palmas: 'd' });  // cumprimento: a palma aberta virada para quem vê, à altura do ombro, ao lado e longe da cabeça
const respira = (t, s) => ({ bob: Math.sin(t * 1.6 + s) * 0.004 });
// fala: os dois estados têm SEMPRE os mesmos olhos e sobrancelhas (falaFeliz↔alegre, falaFirme↔firme, falaTriste↔sad, falaCalmo↔calmo)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const nega = (t, a, b, amp = 14) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
const pula = (t, a, f = 6, amp = 0.1, s = 0) => t > a ? Math.abs(Math.sin((t - a) * f + s)) * amp * ease(t, a, a + 0.2) : 0;
const B = (t, s) => blinkAt(t, s);

// ——— câmera e ambiente ———
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
// [lição 041] plano de dois: a câmera fica no eixo do centro dos dois (cx, z), e a distância é corrigida para que a meia-largura
// (dist×tan(fov/2)×0,5625) seja ≥ meia-distância entre eles + 0,45 — no 1º e no último quadro (e em todos os do meio, porque a distância é monotônica).
function dois(t, a, b, xA, xB, z, d0, d1, fov = 42, cy = 1.6, ly = 1.25) {
  const cx = (xA + xB) / 2, meia = Math.abs(xA - xB) / 2 + 0.55,   // 0,45 do cartão + 0,10 de respiro
  dmin = meia / (Math.tan(fov * Math.PI / 360) * 0.5625);
  const D0 = Math.max(d0, dmin), D1 = Math.max(d1, dmin);
  camMove(t, a, b, [cx, cy, z + D0], [cx, cy, z + D1], [cx, ly, z], [cx, ly, z], fov);
}
const AMB = {
  dia: { top: '#3f86d8', hor: '#f6e2b8', hs: '#fff4e4', hg: '#9a8058', hi: 2.2, kc: '#fff0d6', ki: 1.8, luz: '#fff8ee', fog: '#f2dcb4', nuv: '#ffffff' },
  tarde: { top: '#4a74c8', hor: '#fad29a', hs: '#fff2e0', hg: '#8a7458', hi: 2.15, kc: '#ffdcb0', ki: 1.8, luz: '#fff4e4', fog: '#f2d2a8', nuv: '#fff0dc' },
  tenso: { top: '#5a72a0', hor: '#d8c8b0', hs: '#f0e8e0', hg: '#7a6a58', hi: 2.0, kc: '#f0e0d0', ki: 1.5, luz: '#f8f0ea', fog: '#d8ccbc', nuv: '#e8e4e8' },
  espirito: { top: '#7a8ad0', hor: '#fff0d0', hs: '#fff6e0', hg: '#9a8068', hi: 2.35, kc: '#fff4d8', ki: 1.7, luz: '#fffaf2', fog: '#f4e4cc', nuv: '#fff8ec' },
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
// entrega de mão em mão de um pão: quem dá (dador, mão direita com paoMao) estende até o ponto P (mundo) entre os dois; quem recebe leva as duas mãos a P;
// em tT o pão passa para quem recebe (p.pao 'inteiro', desenhado no meio das mãos dela) e depois ela recolhe ao peito.
function entregaPao(t, dador, dx, dz, recebe, rx, rz, t0, tT, L, eD, eR, extraD = {}, extraR = {}) {
  poe(dador, dx, dz); poe(recebe, rx, rz);
  const P = V3((dx + rx) / 2, 1.12 * (ESCALA[recebe] ? 0.86 : 1), (dz + rz) / 2 + 0.05);
  const est = ease(t, t0, t0 + 0.45), rec = ease(t, t0 + 0.25, tT - 0.02), volta = ease(t, tT + 0.12, tT + 0.55);
  const aD = paraCartao(dador, P), aR = paraCartao(recebe, P);
  const dirD = rx > dx ? 1 : -1;
  const maoD = misturaPose(dirD > 0 ? { armR: 0.3, bendR: -0.3 } : { armL: 0.3, bendL: -0.3 }, dirD > 0 ? ik(1, aD[0], aD[1] + 22) : ik(-1, aD[0], aD[1] + 22), est * (1 - volta));
  const temPao = t < tT;
  pessoa(dador, dx, dz, { e: eD, blink: false, look: dirD, ...CESTA, cestaE: 3, ...maoD, paoMao: temPao && est > 0.05 ? (dirD > 0 ? 'd' : 'e') : undefined, ...extraD }, L);
  const sR = ESCALA[recebe] || 1;
  const maosP = { ...ik(-1, aR[0] - 40, aR[1] + 24), ...ik(1, aR[0] + 40, aR[1] + 24) };
  const poseR = volta > 0 ? misturaPose(maosP, PEITO2, volta) : misturaPose(SOLTO, maosP, rec);
  pessoa(recebe, rx, rz, { e: eR, blink: false, look: -dirD, ...poseR, pao: !temPao ? 'inteiro' : undefined, ...extraR }, L);
}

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
  return res;
}

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) c.m.visible = false;
  GLOWS.forEach(m => m.visible = false); _gi = 0;
  scene.fog.near = 50; scene.fog.far = 240;
  _rl = 0.35; _foco = []; _alt = 0; _ora = false;
  let L;

  if (t < 4.04) {
    // ——— 1 · "a comunidade tava crescendo num ritmo absurdo": a praça; Pedro fala no meio de um grupo; a câmera recua e revela mais gente; em "crescendo" chegam outros pelas ruas do fundo ———
    _cena = '01 comunidade'; L = ambiente(AMB.dia);
    camMove(t, 0, 4.04, [PR, 1.9, 4.0], [PR, 2.9, 10.5], [PR, 1.45, -3.0], [PR, 1.35, -3.0], 50);
    pessoa('pedro', PR, -3.0, { e: fala(t, 0.3, 3.8, 'falaFeliz', 'alegre'), blink: false, look: 0, ...PALMAS }, L);
    const G = [['v1', -0.75, -2.5], ['v2', 0.75, -2.5], ['v3', -1.25, -3.5], ['v4', 1.25, -3.5], ['k1', -0.55, -1.7], ['k2', 0.6, -1.7],
      ['v5', -2.2, -2.7], ['v6', 2.2, -2.7], ['v7', -1.8, -4.3], ['v8', 1.8, -4.3], ['vh1', -2.7, -3.8], ['vh2', 2.7, -3.8]];
    G.forEach(([k, dx, z], i) => pessoa(k, PR + dx, z, { e: 'alegre', blink: B(t, i + 3), look: dx < 0 ? 0.7 : -0.7, ...MAOS, ...respira(t, i) }, L));
    // os que chegam pelo fundo (já inteiros no quadro), andando até a roda
    const ch = ease(t, 1.9, 3.9);
    [['v9', -0.9, -7.6, -5.2], ['v10', 0.95, -7.8, -5.3], ['g2', -2.4, -7.4, -5.4], ['g3', 2.5, -7.5, -5.5]].forEach(([k, x, z0, z1], i) =>
      pessoa(k, PR + x, lerp(z0, z1, ch), { e: 'alegre', blink: B(t, i + 9), look: x < 0 ? 0.5 : -0.5, ...SOLTO, ...(ch > 0.01 && ch < 0.99 ? passo(t, 7, i) : {}) }, L));
  } else if (t < 6.28) {
    // ——— 2 · "e aí estourou uma treta real": junto da mesa dos pães, o grego (de barra branca) e o servidor se encaram; em "treta" o grego abre as mãos, sério; o servidor cruza os braços, confuso ———
    _cena = '02 treta'; _foco = ['grego'];
    L = ambiente(AMB.dia, AMB.tenso, ease(t, 4.5, 5.3));
    dois(t, 4.04, 6.28, PR - 0.45, PR + 0.45, -3.0, 5.4, 5.0, 46);
    const ab = ease(t, 5.0, 5.35);
    pessoa('grego', PR - 0.45, -3.0, { e: ab > 0.5 ? 'firme' : 'focus', blink: false, look: 1, ...misturaPose(SOLTO, PALMAS, ab) }, L);
    pessoa('servo', PR + 0.45, -3.0, { e: ab > 0.5 ? 'confuso' : 'calmo', blink: false, look: -1, ...(ab > 0.5 ? { cruza: true } : SOLTO) }, L);
    pessoa('g2', PR - 1.0, -3.9, { e: 'focus', blink: false, look: 1, ...MAOS }, L);
    pessoa('v1', PR + 1.0, -3.9, { e: 'confuso', blink: false, look: -1, ...MAOS }, L);
  } else if (t < 8.29) {
    // ——— 3 · "o pessoal de língua grega reclamou": o grego (com outros de barra branca atrás) fala com Pedro, triste, com a mão aberta para ele; Pedro escuta ———
    _cena = '03 reclamou'; _foco = ['grego', 'pedro'];
    L = ambiente(AMB.tenso, AMB.dia, 0.3);
    dois(t, 6.28, 8.29, PR + 5.55, PR + 6.45, -3.0, 4.6, 4.3, 44);
    const ab = ease(t, 7.5, 7.85);
    pessoa('g2', PR + 5.2, -4.0, { e: 'sad', blink: false, look: 1, ...MAOS }, L);
    pessoa('g3', PR + 5.85, -4.3, { e: 'sad', blink: false, look: 1, ...MAOS }, L);
    pessoa('grego', PR + 5.55, -3.0, { e: fala(t, 6.4, 8.25, 'falaTriste', 'sad'), blink: false, look: 1, ...misturaPose({ armR: 0.3, bendR: -0.3, ...ik(-1, 262, 610) }, { ...ik(-1, 262, 610), ...PALMA_D, armL: undefined, bendL: undefined, ...ik(-1, 262, 610) }, ab) }, L);
    pessoa('pedro', PR + 6.45, -3.0, { e: 'calmo', blink: false, look: -1, ...MAOS }, L);
  } else if (t < 11.14) {
    // ——— 4 · "que as viúvas deles tavam sendo deixadas de lado": diante da mesa, as viúvas de véu azul (à esquerda) esperam de mãos vazias; o servidor com a cesta passa por elas
    //     sem olhar e vai até as viúvas de véu marrom (à direita); em "lado" as de véu azul baixam as mãos, tristes ———
    _cena = '04 deixadas'; _foco = ['vg1', 'servo'];
    L = ambiente(AMB.dia);
    camAt([PR, 2.0, 5.0], [PR, 1.15, -3.2], 50);
    const anda = ease(t, 9.6, 10.6), baixa = ease(t, 10.35, 10.75);
    const G = [['vg3', -1.7, -3.0], ['vg2', -1.35, -3.7], ['vg1', -1.1, -2.7]];
    G.forEach(([k, dx, z], i) => pessoa(k, PR + dx, z, { e: 'sad', blink: false, look: lerp(0.3, 1, ease(t, 9.7, 10.2)), ...misturaPose({ ...ik(-1, 250, 600), ...ik(1, 350, 600), palmas: true }, MAOS, baixa), aceno: 6 * baixa }, L));
    pessoa('vh1', PR + 1.15, -2.8, { e: 'alegre', blink: B(t, 4), look: -1, ...MAOS }, L);
    pessoa('vh2', PR + 1.6, -3.5, { e: 'alegre', blink: B(t, 5), look: -1, ...MAOS }, L);
    const sx = lerp(PR - 0.45, PR + 0.55, anda);
    pessoa('servo', sx, -2.4, { e: 'alegre', blink: B(t, 6), look: 1, ...CESTA, cestaE: 3, armR: 0.3, bendR: -0.3, ...(anda > 0.01 && anda < 0.99 ? passo(t, 7) : {}) }, L);
  } else if (t < 13.48) {
    // ——— 5 · "na hora de distribuir comida todo dia": o servidor entrega um pão de mão em mão a uma viúva de véu marrom; atrás, à esquerda, uma viúva de véu azul de mãos vazias;
    //     em "todo dia" a luz vai do dia para a tarde, devagar ———
    _cena = '05 distribuir'; _foco = ['servo', 'vh1'];
    L = ambiente(AMB.dia, AMB.tarde, ease(t, 12.4, 13.45));
    dois(t, 11.14, 13.48, PR + 0.15, PR + 1.05, -2.8, 4.6, 4.3, 44);
    pessoa('vg1', PR - 0.5, -4.9, { e: 'sad', blink: false, look: 1, ...MAOS }, L);
    entregaPao(t, 'servo', PR + 0.15, -2.8, 'vh1', PR + 1.05, -2.8, 11.3, 11.95, L, 'alegre', 'alegre');
  } else if (t < 16.12) {
    // ——— 6 · "não, para, imagina a sensação": a viúva de véu azul de perto, triste; em "imagina" junta as mãos no peito ———
    _cena = '06 viuva close'; _foco = ['vg1'];
    L = ambiente(AMB.tarde);
    camMove(t, 13.48, 16.12, [PR - 1.1, 1.5, 1.0], [PR - 1.1, 1.45, 0.35], [PR - 1.1, 1.3, -2.8], [PR - 1.1, 1.3, -2.8], 40);
    const pe = ease(t, 15.0, 15.4);
    pessoa('vg1', PR - 1.1, -2.8, { e: 'sad', blink: false, look: 0.6, ...misturaPose(MAOS, PEITO2, pe), aceno: 5 * pe, ...respira(t, 1) }, L);
  } else if (t < 17.60) {
    // ——— 7 · "de ver geral sendo cuidado": o que ela vê — o servidor entrega um pão a um menino, e as viúvas de véu marrom sorriem com os pães nas mãos ———
    _cena = '07 cuidado'; _foco = ['servo'];
    L = ambiente(AMB.tarde);
    camAt([PR + 1.1, 1.55, 2.2], [PR + 1.1, 1.15, -3.0], 46);
    pessoa('vh1', PR + 1.75, -3.6, { e: 'alegre', blink: B(t, 2), look: -1, ...PEITO2, pao: 'inteiro' }, L);
    pessoa('vh2', PR + 0.45, -3.8, { e: 'alegre', blink: B(t, 3), look: 1, ...PEITO2, pao: 'inteiro' }, L);
    entregaPao(t, 'servo', PR + 0.75, -2.9, 'k1', PR + 1.5, -2.7, 16.2, 16.85, L, 'alegre', 'alegre');
  } else if (t < 19.78) {
    // ——— 8 · "e você ficando invisível": ela sozinha à esquerda; à direita o grupo feliz com os pães, ninguém olha para ela; em "invisível" a luz dela esfria e ela baixa a cabeça; a câmera recua ———
    _cena = '08 invisivel'; _foco = ['vg1'];
    L = ambiente(AMB.tarde);
    camMove(t, 17.6, 19.78, [PR + 0.1, 1.9, 5.3], [PR + 0.1, 2.0, 6.0], [PR + 0.1, 1.2, -3.0], [PR + 0.1, 1.2, -3.0], 50);
    const fr = ease(t, 18.4, 19.2);
    pessoa('vg1', PR - 1.3, -2.8, { e: 'sad', blink: false, look: 1, ...PEITO2, aceno: 10 * fr }, mixc(L, '#a8b2c8', 0.45 * fr));
    pessoa('servo', PR + 0.55, -3.0, { e: 'alegre', blink: B(t, 1), look: 1, ...CESTA, cestaE: 2, ...ik(1, 470, 560) }, L);
    pessoa('vh1', PR + 1.2, -3.1, { e: 'alegre', blink: B(t, 2), look: -1, ...PEITO2, pao: 'inteiro' }, L);
    pessoa('vh2', PR + 1.65, -3.7, { e: 'alegre', blink: B(t, 3), look: -1, ...PEITO2, pao: 'inteiro' }, L);
    pessoa('k1', PR + 0.95, -2.3, { e: 'alegre', blink: B(t, 4), look: -1, ...PEITO2, pao: 'inteiro' }, L);
  } else if (t < 22.29) {
    // ——— 9 · "aí os Doze juntaram todo mundo": no pátio do templo, os Doze em duas fileiras diante da colunata; em "juntaram" o povo vem dos dois lados ———
    _cena = '09 doze'; _foco = ['ap5', 'ap3', 'pedro', 'joao', 'ap4', 'ap6', 'ap7', 'ap8', 'ap9', 'ap10', 'ap11', 'ap12']; _alt = 0.18;   // as 12 cabeças visíveis
    L = ambiente(AMB.dia);
    camAt([DZ, 2.5, 3.8], [DZ, 1.3, -3.6], 50);
    // a fileira de trás está no degrau (0,4 m), nos vãos da da frente: os rostos dela passam por cima das cabeças da frente
    const FR = ['ap5', 'ap3', 'pedro', 'joao', 'ap4', 'ap6'], TR = ['ap7', 'ap8', 'ap9', 'ap10', 'ap11', 'ap12'];
    const ab = ease(t, 20.9, 21.3);
    FR.forEach((k, i) => pessoa(k, DZ - 1.375 + i * 0.55, -3.3, { e: 'alegre', blink: k === 'pedro' ? false : B(t, i), look: 0, ...(k === 'pedro' || k === 'joao' ? misturaPose(SOLTO, PALMAS, ab) : MAOS) }, L));
    TR.forEach((k, i) => pessoa(k, DZ - 1.65 + i * 0.55 + 0.275, -4.5, { e: 'alegre', blink: B(t, i + 7), look: 0, ...MAOS }, L, DEGRAU));
    // (sem o povo neste plano: nas pontas ele tapava os apóstolos das pontas; o chamado está no gesto de Pedro e João, e o povo reunido aparece nos planos 13 e 16)
  } else if (t < 25.34) {
    // ——— 10 · "e foram bem diretos: 'não dá pra largar a missão'": Pedro dá um passo à frente, firme; em "não dá" a palma à frente do peito e balança a cabeça ———
    _cena = '10 pedro firme'; _foco = ['pedro'];
    L = ambiente(AMB.dia);
    camMove(t, 22.29, 25.34, [PT - 0.3, 1.62, 1.1], [PT - 0.3, 1.6, 0.8], [PT - 0.3, 1.3, -2.6], [PT - 0.3, 1.3, -2.6], 42);
    const pz = lerp(-3.3, -2.6, ease(t, 22.35, 22.95)), nao = ease(t, 23.8, 24.1);
    pessoa('pedro', PT - 0.3, pz, { e: fala(t, 22.9, 25.3, 'falaFirme', 'firme'), blink: false, look: 0, ...misturaPose(SOLTO, NAO, nao), nega: nega(t, 23.95, 24.7, 12), ...(t > 22.35 && t < 22.95 ? passo(t, 8) : {}) }, L);
  } else if (t < 26.85) {
    // ——— 11 · "de ensinar e orar": João ensina, de mãos abertas, a duas pessoas; em "orar" junta as mãos e olha para o alto ———
    _cena = '11 ensinar orar'; _foco = ['joao'];
    L = ambiente(AMB.dia);
    dois(t, 25.34, 26.85, PT + 2.45, PT + 3.35, -3.0, 4.6, 4.4, 44);
    const ora = ease(t, 25.95, 26.3);
    pessoa('joao', PT + 3.35, -3.0, { e: ora > 0.5 ? 'sereno' : fala(t, 25.35, 25.95, 'falaFeliz', 'alegre'), blink: false, look: -1, cima: 0.5 * ora, ...misturaPose(PALMAS, ORA, ora) }, L);
    pessoa('v3', PT + 2.45, -3.1, { e: ora > 0.5 ? 'sereno' : 'alegre', blink: false, look: 1, cima: 0.4 * ora, ...misturaPose(MAOS, ORA, ora) }, L);
    pessoa('k2', PT + 2.85, -2.5, { e: ora > 0.5 ? 'sereno' : 'alegre', blink: false, look: 1, cima: 0.4 * ora, ...misturaPose(MAOS, ORA, ora) }, L);
  } else if (t < 28.77) {
    // ——— 12 · "só pra resolver isso na correria": na praça, câmera fixa — Pedro atravessa correndo com uma cesta, suando; outro apóstolo corre ao contrário atrás dele ———
    _cena = '12 correria'; _foco = ['pedro'];
    L = ambiente(AMB.dia);
    camAt([PR + 8, 1.5, 3.8], [PR + 8, 1.35, -2.6], 48);
    const k = clamp((t - 26.85) / 1.92);
    pessoa('ap3', PR + 8 + lerp(1.3, -1.3, k), -4.0, { e: 'confuso', blink: false, look: -1, ...corre(t, 1.5, -1), ...CESTA, cestaE: 3, suor: true }, L);
    pessoa('pedro', PR + 8 + lerp(-1.05, 1.05, k), -2.4, { e: 'confuso', blink: false, look: 1, ...corre(t, 0, 1), ...CESTA, cestaE: 3, suor: true }, L);
  } else if (t < 31.07) {
    // ——— 13 · "escolham sete pessoas de confiança": no pátio, o povo; em "sete" sete pessoas dão um passo à frente, uma depois da outra ———
    _cena = '13 sete'; _foco = ['timao', 'estevao', 'procoro', 'nicanor', 'filipe', 'parmenas', 'nicolau']; _alt = 0.17;   // começam pequenos, na fila de trás do povo (estado de antes)   // os 7 rostos visíveis
    L = ambiente(AMB.dia);
    camAt([PT, 2.4, 5.6], [PT, 1.1, -2.6], 52);   // fila final ±1,68 + 0,45 dentro do quadro
    // os sete começam misturados ao povo na fila de trás (z -4,7) e saem, um depois do outro (atraso ORD·0,22), até a frente (z -2,4 e -2,95)
    const SETE = ['timao', 'estevao', 'procoro', 'nicanor', 'filipe', 'parmenas', 'nicolau'];
    const X0 = [-1.5, -1.125, -0.375, 0, 0.375, 1.125, 1.5];
    const FIM = [-1.68, -1.12, -0.56, 0, 0.56, 1.12, 1.68].map(x => [x, -2.6]);   // uma fila só: com cabeças de 0,6 m, duas filas escondem os rostos de trás
    const ORD = [0, 2, 4, 6, 5, 3, 1];   // os de fora saem primeiro: quem já está na frente nunca tapa quem ainda vai sair
    SETE.forEach((k, i) => { const a = 28.95 + ORD[i] * 0.22, fr = ease(t, a, a + 0.8);
      pessoa(k, PT + lerp(X0[i], FIM[i][0], fr), lerp(-4.7, FIM[i][1], fr), { e: fr > 0.02 ? 'alegre' : 'calmo', blink: false, look: 0, ...(k === 'nicanor' ? { armL: 0.3, bendL: -0.3, armR: 0.5, bendR: -1.2, pergaminho: 1 } : MAOS), ...(fr > 0.01 && fr < 0.99 ? passo(t, 8, i) : {}) }, L); });
    [['v1', -0.75, -4.7], ['v2', 0.75, -4.7], ['v4', -1.6, -5.3], ['v6', -1.2, -5.3], ['v5', -0.8, -5.3], ['v8', -0.4, -5.3], ['v9', 0.4, -5.3], ['v10', 0.8, -5.3], ['v3', 1.2, -5.3], ['v7', 1.6, -5.3], ['g2', 0, -5.3]].forEach(([k, x, z], i) =>
      pessoa(k, PT + x, z, { e: 'calmo', blink: B(t, i), look: 0, ...MAOS }, L));
  } else if (t < 33.45) {
    // ——— 14 · "cheias do Espírito e com sabedoria": Filipe, Estêvão e Nicanor; em "Espírito" uma luz quente desce atrás e acima deles e acende no peito; em "sabedoria" Nicanor ergue o pergaminho, que brilha ———
    _cena = '14 espirito'; _foco = ['estevao', 'filipe', 'nicanor'];
    const kd = ease(t, 31.6, 32.4);
    L = ambiente(AMB.dia, AMB.espirito, 0.6 * kd);
    camAt([PT, 1.45, 2.3], [PT, 1.45, -3.0], 44);
    glow(PT, lerp(6.5, 4.6, kd), -6.5, 5 + 2 * kd, 0.34 * ease(t, 31.7, 32.3));
    _rl = 0.35 + 0.3 * kd;
    const sab = ease(t, 32.55, 32.95);
    pessoa('filipe', PT - 0.72, -3.0, { e: 'calmo', blink: false, look: 0.4, cima: 0.5 * kd, ...PEITO2, brilhoPeito: 0.45 * kd }, L);
    pessoa('estevao', PT, -3.05, { e: 'calmo', blink: false, look: 0, cima: 0.5 * kd, ...PEITO2, brilhoPeito: 0.45 * kd }, L);
    pessoa('nicanor', PT + 0.72, -3.0, { e: 'calmo', blink: false, look: -0.4, cima: 0.5 * kd, armL: 0.3, bendL: -0.3, ...misturaPose({ armR: 0.5, bendR: -1.2 }, { ...ik(1, 400, 520) }, sab), pergaminho: 1 + 0.6 * sab, brilhoPeito: 0.45 * kd, aceno: sab > 0.9 && t < 33.3 ? Math.max(0, Math.sin((t - 32.95) * 10)) * 6 : 0 }, L);
  } else if (t < 35.51) {
    // ——— 15 · "pra cuidar desse serviço": Pedro estende a mão aberta para a mesa dos pães, onde as viúvas de véu azul esperam ———
    _cena = '15 servico'; _foco = ['pedro', 'vg1'];
    L = ambiente(AMB.dia);
    camAt([PR + 0.2, 1.75, 3.2], [PR + 0.2, 1.15, -3.4], 48);
    const ap = ease(t, 33.75, 34.15);
    pessoa('pedro', PR - 0.75, -2.7, { e: fala(t, 33.5, 35.3, 'falaCalmo', 'calmo'), blink: false, look: 1, ...misturaPose(SOLTO, PALMA_D, ap) }, L);
    pessoa('vg1', PR + 0.6, -3.5, { e: 'sad', blink: false, look: -1, ...MAOS }, L);
    pessoa('vg2', PR + 1.25, -3.9, { e: 'sad', blink: false, look: -1, ...MAOS }, L);
  } else if (t < 37.89) {
    // ——— 16 · "a comunidade curtiu a ideia": o povo no pátio; em "curtiu" todos erguem os braços e pulam ———
    _cena = '16 curtiu';
    L = ambiente(AMB.dia);
    camAt([PT + 0.4, 1.9, 5.8], [PT + 0.4, 1.6, -3.4], 50);
    const up = ease(t, 36.55, 36.9);
    const G = [['estevao', -0.9, -3.0], ['filipe', -0.3, -3.1], ['procoro', 0.3, -3.0], ['nicanor', 0.9, -3.1], ['timao', -1.5, -3.2], ['parmenas', 1.5, -3.2], ['nicolau', 2.1, -3.4],
      ['v1', -1.2, -2.2], ['v2', 1.2, -2.2], ['k1', 0.0, -2.0], ['v3', -2.0, -2.6], ['v6', 2.6, -2.7], ['v4', -0.6, -4.0], ['v5', 0.6, -4.0], ['pedro', -1.8, -4.2], ['joao', 1.9, -4.3]];
    G.forEach(([k, x, z], i) => pessoa(k, PT + 0.4 + x, z, { e: 'alegre', blink: false, look: x < 0 ? 0.4 : -0.4, ...(k === 'nicanor' ? { armL: 0.3, bendL: -0.3, ...misturaPose({ armR: 0.5, bendR: -1.2 }, { ...ik(1, 400, 520) }, up), pergaminho: 1 } : misturaPose(MAOS, ALTO, i % 2 ? up : up * 0.85)), bob: -pula(t, 36.6 + (i % 3) * 0.08, 7, 0.05, i) }, L));
  } else if (t < 39.15) {
    // ——— 17 · "e escolheu Estêvão": os dois do lado apontam para ele; Estêvão dá um passo à frente, com a mão no peito (humilde) ———
    _cena = '17 escolheu'; _foco = ['estevao'];
    L = ambiente(AMB.dia);
    camAt([PT + 0.4, 1.6, 2.3], [PT + 0.4, 1.3, -3.1], 46);
    const ap = ease(t, 37.95, 38.3), fr = ease(t, 38.35, 38.85);
    pessoa('v1', PT - 0.45, -3.6, { e: 'alegre', blink: false, look: 1, ...misturaPose(MAOS, APONTA_D, ap) }, L);
    pessoa('v2', PT + 1.25, -3.6, { e: 'alegre', blink: false, look: -1, ...misturaPose(MAOS, APONTA_E, ap) }, L);
    pessoa('estevao', PT + 0.4, lerp(-3.4, -2.9, fr), { e: fr > 0.5 ? 'alegre' : 'surprised', blink: false, look: 0, ...misturaPose(MAOS, { armL: 0.3, bendL: -0.3, ...ik(1, 318, 560) }, ease(t, 38.1, 38.45)), ...(fr > 0.01 && fr < 0.99 ? passo(t, 8) : {}) }, L); aura(0.18, 1.3);
  } else if (t < 40.94) {
    // ——— 18 · "(que era muito firme na fé)": Estêvão de perto, câmera um pouco baixa; em "firme" o rosto brilha suave (luz quente atrás da cabeça), as mãos no peito, olhando para o alto ———
    _cena = '18 estevao fe'; _foco = ['estevao']; _alt = 0.40;
    L = ambiente(AMB.dia, AMB.espirito, 0.35);
    camMove(t, 39.15, 40.94, [PT + 0.4, 1.3, 0.55], [PT + 0.4, 1.32, 0.25], [PT + 0.4, 1.45, -2.9], [PT + 0.4, 1.45, -2.9], 42);
    const fe = ease(t, 39.7, 40.35);
    _rl = 0.35 + 0.5 * fe;
    pessoa('estevao', PT + 0.4, -2.9, { e: 'serenoSorri', blink: false, look: 0, cima: 0.35 * fe, ...PEITO2 }, L); aura(0.22 + 0.25 * fe, 1.7);
  } else if (t < 46.10) {
    // ——— 19 · "Filipe, Prócoro, Nicanor, Timão, Pármenas e Nicolau": a fila dos sete; a câmera passa por ela e cada um dá um passo à frente no seu nome e cumprimenta ———
    // espaçamento 0,9 e meia-largura 1,35: com a câmera parada num nome, ficam três inteiros (o do nome no centro) e nenhum vizinho fatiado
    _cena = '19 nomes'; L = ambiente(AMB.dia);
    const SETE = ['estevao', 'filipe', 'procoro', 'nicanor', 'timao', 'parmenas', 'nicolau'], NOME = [0, 40.94, 42.0, 42.72, 43.79, 44.48, 45.42];
    const X = i => PT - 2.25 + i * 0.75;
    let cx = X(1); for (let i = 2; i < 7; i++) cx = lerp(cx, X(i), ease(t, NOME[i] - 0.42, NOME[i] - 0.02));
    camAt([cx, 1.55, -3.0 + 5.3], [cx, 1.2, -3.0], 44);   // meia-largura 1,2: o do nome e os dois vizinhos (±0,75) inteiros
    let atual = 1; for (let i = 1; i < 7; i++) if (t >= NOME[i] - 0.05) atual = i;
    _foco = [SETE[atual]];
    SETE.forEach((k, i) => { const fr = i === 0 ? 1 : ease(t, NOME[i] - 0.05, NOME[i] + 0.35), ac = i === 0 ? 0 : ease(t, NOME[i] + 0.1, NOME[i] + 0.35) * (1 - ease(t, NOME[i] + 0.9, NOME[i] + 1.2));
      const base = k === 'nicanor' ? { armL: 0.3, bendL: -0.3, armR: 0.5, bendR: -1.2, pergaminho: 1 } : MAOS;
      const pose = k === 'nicanor' ? base : misturaPose(base, { armL: 0.55, bendL: -2.75, ...ACENO_PEITO(t + i) }, ac);
      pessoa(k, X(i), lerp(-3.5, -3.0, fr), { e: fr > 0.5 ? 'alegre' : 'calmo', blink: false, look: 0, ...pose, aceno: k === 'nicanor' ? 7 * ac : 0, ...(fr > 0.01 && fr < 0.99 ? passo(t, 9, i) : {}) }, L); });
  } else if (t < 48.06) {
    // ——— 20 · "que tinha vindo de Antioquia": na estrada, Nicolau anda com o cajado e a bolsa de viagem, atravessando o quadro; a cidade de onde veio fica lá atrás, à esquerda ———
    _cena = '20 antioquia'; _foco = ['nicolau'];
    L = ambiente(AMB.dia);
    camAt([EST, 1.55, 5.4], [EST, 1.2, 0], 46);
    const k = clamp((t - 46.1) / 1.96);
    pessoa('nicolau', EST + lerp(-0.78, 0.72, k), 0.0, { e: 'alegre', blink: B(t, 3), look: 1, armL: 0.5 + Math.sin(t * 8) * 0.25, bendL: -0.6, armR: 0.5, bendR: -0.6, cajado: true, ...passo(t, 8) }, L);
  } else if (t < 51.24) {
    // ——— 21 · "levaram essas sete pessoas pros apóstolos": os sete andam em duas fileiras até Pedro e João, que os recebem de mãos abertas ———
    _cena = '21 levaram'; _foco = ['pedro', 'estevao'];
    L = ambiente(AMB.dia);
    camAt([PT + 0.15, 1.75, 5.6], [PT + 0.15, 1.45, -3.0], 50);
    const k = ease(t, 48.15, 50.7), dx = lerp(0, 0.95, k), andando = k > 0.01 && k < 0.99;
    [['estevao', -0.2, -2.6], ['filipe', -0.75, -2.6], ['procoro', -1.3, -2.6], ['timao', -1.85, -2.6], ['nicanor', -0.5, -3.3], ['parmenas', -1.05, -3.3], ['nicolau', -1.6, -3.3]].forEach(([kk, x, z], i) =>
      pessoa(kk, PT + x + dx, z, { e: 'alegre', blink: B(t, i), look: 1, ...(kk === 'nicanor' ? { armL: 0.3, bendL: -0.3, armR: 0.5, bendR: -1.2, pergaminho: 1 } : SOLTO), ...(andando ? passo(t, 7, i) : {}) }, L));
    const rec = ease(t, 49.6, 50.0);
    pessoa('pedro', PT + 1.55, -2.9, { e: 'alegre', blink: false, look: -1, ...misturaPose(SOLTO, PALMAS, rec) }, L);
    pessoa('joao', PT + 2.0, -3.6, { e: 'alegre', blink: false, look: -1, ...misturaPose(SOLTO, PALMAS, rec) }, L);
  } else if (t < 52.72) {
    // ——— 22 · "rolaram oração": vistos de cima, os sete se ajoelham (descida contínua) de mãos postas; atrás, os apóstolos oram olhando para o alto ———
    _cena = '22 oracao'; _foco = ['estevao', 'filipe']; _alt = 0.25; _ora = true;
    L = ambiente(AMB.dia);
    camAt([PT, 2.7, 1.6], [PT, 0.75, -2.8], 46);   // de cima e perto: a descida até os joelhos se lê
    const aj = ease(t, 51.45, 52.0);
    const SETE = ['timao', 'procoro', 'estevao', 'filipe', 'nicanor', 'parmenas', 'nicolau'];
    SETE.forEach((k, i) => pessoa(k, PT + (i - 2.5) * 0.55, -2.8, { e: 'sereno', blink: false, look: 0, ajoelhado: aj, ...ORA, pergaminho: k === 'nicanor' ? 1 : undefined }, L));
    [['pedro', -0.55], ['joao', 0.55]].forEach(([k, x], i) => pessoa(k, PT + x, -4.2, { e: 'sereno', blink: false, look: 0, cima: 0.5, ...ORA }, L));
  } else if (t < 54.27) {
    // ——— 23 · "e imposição de mãos": de cima, Pedro e João, de pé, levam a mão aberta (inteira, à vista) da posição de oração até o alto da cabeça de Estêvão e de Filipe, ajoelhados;
    //     uma luz quente e suave sobe atrás deles ———
    _cena = '23 imposicao'; _foco = ['pedro', 'joao', 'estevao', 'filipe']; _alt = 0.25; _ora = true;
    const lz = ease(t, 52.9, 53.8);
    L = ambiente(AMB.dia, AMB.espirito, 0.4 * lz);
    const X0 = PT + 4;
    const PZ = -3.8;
    camAt([X0, 2.5, PZ + 5.9], [X0, 1.05, PZ], 42);   // meia-largura 1,31 ≥ 0,80 + 0,45
    glow(X0, 2.9, PZ - 2.0, 3.2, 0.35 * lz);
    _rl = 0.35 + 0.15 * lz;
    const PX = X0 - 0.8, JX = X0 + 0.8, PZa = PZ - 0.35;   // ±0,80: o punho (acima e por fora da cabeça de quem está de joelhos) fica fora do rosto de quem impõe   // Pedro e João um pouco atrás: o braço vem de trás e de cima
    const A1 = [X0 - 0.3, PZ + 0.06], A2 = [X0 + 0.3, PZ + 0.07];
    poe('pedro', PX, PZa); poe('joao', JX, PZa); poe('estevao', A1[0], A1[1]); poe('filipe', A2[0], A2[1]);
    const im = ease(t, 52.82, 53.45);
    const cab1 = doCartao('estevao', 300, 352), cab2 = doCartao('filipe', 300, 352);
    const impoe = im > 0;
    // o braço é desenhado no cartão de quem impõe (que está atrás: a cabeça de quem está de joelhos o esconde onde se cruzam); a mão vai,
    // de forma contínua, da posição de oração até um pouco acima do alto da cabeça; ali a palma grande, cor de pele, é desenhada por cima do cabelo
    // E = o punho, acima e por fora da cabeça de quem está de joelhos (no lado de quem impõe); a palma fica no alto da cabeça (topo)
    const topo = (k, cab) => { const a = paraCartao(k, cab); a[1] -= 210; return a; };
    const pontoE = (k, cab, lado) => { const a = paraCartao(k, cab); return doCartao(k, a[0] + lado * 120, a[1] - 30); };
    const EP = pontoE('estevao', cab1, -1), EJ = pontoE('filipe', cab2, 1);
    const alvo = (quem, E) => doCartao(quem, quem === 'pedro' ? 330 : 270, 610).lerp(E, ease(im, 0, 0.75));
    const aP = paraCartao('pedro', alvo('pedro', EP)), aJ = paraCartao('joao', alvo('joao', EJ));
    pessoa('pedro', PX, PZa, { e: 'sereno', blink: false, look: 0, cima: 0.5 * (1 - im), ...(impoe ? { armL: lerp(ORA.armL, 0.3, im), bendL: lerp(ORA.bendL, -0.3, im), ...ik(1, aP[0], aP[1]) } : ORA) }, L);
    pessoa('joao', JX, PZa, { e: 'sereno', blink: false, look: 0, cima: 0.5 * (1 - im), ...(impoe ? { armR: lerp(ORA.armR, 0.3, im), bendR: lerp(ORA.bendR, -0.3, im), ...ik(-1, aJ[0], aJ[1]) } : ORA) }, L);
    // no cartão de quem está de joelhos: o antebraço sai do punho E e vai descendo (contínuo) até a palma no alto da cabeça
    const mao = (k, cab, E, quem) => { const kk = ease(im, 0.7, 1.0); if (kk <= 0) return undefined; const e = paraCartao(k, E); e[1] -= 210; const tp = topo(k, cab);
      return { de: e, ate: [lerp(e[0], tp[0], kk), lerp(e[1], tp[1], kk)], pele: ELENCO[quem].pele, manga: ELENCO[quem].manto, topo: true, soPalma: true, k: kk }; };
    pessoa('estevao', A1[0], A1[1], { e: 'sereno', blink: false, look: 0, ajoelhado: 1, ...ORA, maoAlheia: mao('estevao', cab1, EP, 'pedro') }, L);
    pessoa('filipe', A2[0], A2[1], { e: 'sereno', blink: false, look: 0, ajoelhado: 1, ...ORA, maoAlheia: mao('filipe', cab2, EJ, 'joao') }, L);
  } else if (t < 55.60) {
    // ——— 24 · "tipo um 'ok,": os sete se levantam (subida contínua) e sorriem; o povo atrás bate palmas ———
    _cena = '24 levantam'; _foco = ['estevao']; _ora = t < 54.5;
    L = ambiente(AMB.espirito, AMB.dia, 0.6);
    camAt([PT, 2.0, 5.2], [PT, 1.2, -3.2], 50);
    const lev = ease(t, 54.35, 54.9), pal = t > 54.9 ? Math.abs(Math.sin((t - 54.9) * 9)) : 0;
    const SETE = ['timao', 'procoro', 'estevao', 'filipe', 'nicanor', 'parmenas', 'nicolau'];
    SETE.forEach((k, i) => pessoa(k, PT - 1.56 + i * 0.52, -2.8, { e: t < 54.42 ? 'sereno' : 'alegre', blink: t >= 54.36 && t < 54.5, look: 0, ajoelhado: 1 - lev, ...(k === 'nicanor' ? misturaPose(ORA, { armL: 0.3, bendL: -0.3, armR: 0.5, bendR: -1.2 }, lev) : misturaPose(ORA, MAOS, lev)), pergaminho: k === 'nicanor' ? 1 : undefined }, L));   // troca sereno→alegre escondida na piscada
    [['ap3', -1.3], ['pedro', -0.78], ['joao', 0.78], ['ap4', 1.3]].forEach(([k, x], i) => pessoa(k, PT + x, -4.5, { e: 'alegre', blink: false, look: 0, ...misturaPose(ORA, PALMAS, ease(t, 54.5, 54.9)) }, L));
    [['v1', -2.0], ['v2', -1.5], ['v6', 1.6], ['v5', 2.0]].forEach(([k, x], i) => pessoa(k, PT + x, -4.4, { e: 'alegre', blink: false, look: x < 0 ? 0.5 : -0.5, ...misturaPose({ ...ik(-1, 240, 560), ...ik(1, 360, 560) }, { ...ik(-1, 280, 560), ...ik(1, 320, 560) }, pal) }, L));
  } else if (t < 57.16) {
    // ——— 25 · "agora é oficial": Pedro entrega a cesta de pães a Estêvão, de mão em mão (as quatro mãos na cesta); Estêvão a traz ao peito e sorri ———
    _cena = '25 oficial'; _foco = ['pedro', 'estevao'];
    L = ambiente(AMB.dia);
    dois(t, 55.6, 57.16, PT - 0.4, PT + 0.4, -3.0, 4.4, 4.2, 42);
    poe('pedro', PT - 0.4, -3.0); poe('estevao', PT + 0.4, -2.95);
    const est = ease(t, 55.65, 56.0), pega = ease(t, 55.85, 56.12), troca = t >= 56.2, traz = ease(t, 56.3, 56.8);
    const P0 = doCartao('pedro', 300, 600), PM = V3(PT, 1.0, -2.95), PE = doCartao('estevao', 300, 610);
    const P = troca ? PM.clone().lerp(PE, traz) : P0.clone().lerp(PM, est);
    const aP = paraCartao('pedro', P), aE = paraCartao('estevao', P);
    const maosP = { ...ik(-1, aP[0] - 85, aP[1] + 10), ...ik(1, aP[0] + 85, aP[1] + 10) };
    const maosE = { ...ik(-1, aE[0] - 85, aE[1] + 10), ...ik(1, aE[0] + 85, aE[1] + 10) };
    const solta = ease(t, 56.25, 56.6);
    pessoa('pedro', PT - 0.4, -3.0, { e: 'alegre', blink: false, look: 1, ...(troca ? misturaPose(maosP, PALMA_D, solta) : maosP), cesto: troca ? undefined : 'pao' }, L);
    pessoa('estevao', PT + 0.4, -2.95, { e: 'alegre', blink: false, look: -1, ...(troca ? maosE : misturaPose(SOLTO, maosE, pega)), cesto: troca ? 'pao' : undefined }, L); aura(0.2, 1.4);
  } else if (t < 59.33) {
    // ——— 26 · "e o mais doido? com essa organização": na mesa dos pães, Estêvão (com a cesta no braço) entrega um pão de mão em mão à viúva de véu azul; ela leva ao peito e sorri ———
    _cena = '26 estevao viuva'; _foco = ['estevao', 'vg1']; _alt = 0.25;
    L = ambiente(AMB.dia);
    dois(t, 57.16, 59.33, PR - 0.42, PR + 0.42, -2.9, 4.3, 4.1, 42);
    entregaPao(t, 'estevao', PR - 0.42, -2.9, 'vg1', PR + 0.42, -2.9, 57.35, 58.05, L, 'alegre', t > 58.2 ? 'alegre' : 'surprised'); aura(0.2, 1.4);
  } else if (t < 60.36) {
    // ——— 27 · "organização": a fila em ordem — três dos sete, cada um com a sua cesta, entregam pão às viúvas de véu azul e de véu marrom ———
    _cena = '27 organizacao'; _foco = ['estevao'];
    L = ambiente(AMB.dia);
    camAt([PR, 1.6, 3.0], [PR, 1.15, -3.0], 44);   // meia-largura 1,36: duas duplas (até ±0,85) inteiras
    entregaPao(t, 'estevao', PR - 0.85, -3.0, 'vh1', PR - 0.3, -3.0, 59.4, 59.85, L, 'alegre', 'alegre');
    entregaPao(t, 'procoro', PR + 0.3, -3.0, 'vg3', PR + 0.85, -3.0, 59.45, 59.9, L, 'alegre', 'alegre');
    pessoa('vg1', PR - 0.55, -4.1, { e: 'alegre', blink: false, look: 0.5, ...PEITO2, pao: 'inteiro' }, L);
    pessoa('vh2', PR + 0.55, -4.1, { e: 'alegre', blink: false, look: -0.5, ...PEITO2, pao: 'inteiro' }, L);
  } else if (t < 62.68) {
    // ——— 28 · "a mensagem continuou se espalhando": Pedro fala a um homem; em "espalhando" esse homem se vira e conta a outra pessoa, que se alegra ———
    _cena = '28 espalhando'; _foco = ['pedro'];
    L = ambiente(AMB.dia);
    camAt([PR + 8.0, 1.65, 2.5], [PR + 8.0, 1.2, -3.0], 48);
    const vira = ease(t, 61.75, 62.05);
    pessoa('pedro', PR + 7.2, -3.0, { e: fala(t, 60.4, 61.8, 'falaFeliz', 'alegre'), blink: false, look: 1, ...PALMA_D }, L);
    pessoa('v9', PR + 8.0, -3.0, { e: fala(t, 62.0, 62.65, 'falaFeliz', 'alegre'), blink: false, look: lerp(-1, 1, vira), ...misturaPose(MAOS, PALMA_D, vira) }, L);
    pessoa('v10', PR + 8.8, -3.1, { e: vira > 0.5 && t > 62.25 ? 'alegre' : 'calmo', blink: false, look: -1, ...misturaPose(MAOS, PEITO2, ease(t, 62.25, 62.55)) }, L);
  } else if (t < 65.40) {
    // ——— 29 · "e a galera só aumentava em Jerusalém": a praça cheia; mais gente chega pelas ruas; a câmera recua e sobe até a cidade e o templo, em "Jerusalém" ———
    _cena = '29 jerusalem';
    L = ambiente(AMB.dia);
    camMove(t, 62.68, 65.4, [PR, 2.2, 5.0], [PR, 5.0, 14.0], [PR, 1.45, -3.0], [PR, 3.6, -30], 50);
    const G = [['pedro', 0, -3.0], ['v1', -0.75, -2.5], ['v2', 0.75, -2.5], ['v3', -1.3, -3.4], ['v4', 1.3, -3.4], ['k1', -0.5, -1.8], ['k2', 0.55, -1.8],
      ['v5', -2.1, -2.8], ['v6', 2.1, -2.8], ['estevao', -0.6, -4.1], ['filipe', 0.6, -4.1], ['vg1', -1.8, -4.4], ['vh1', 1.8, -4.4], ['vg2', -2.6, -3.6], ['vh2', 2.6, -3.6]];
    G.forEach(([k, dx, z], i) => pessoa(k, PR + dx, z, { e: 'alegre', blink: B(t, i + 3), look: dx < 0 ? 0.6 : -0.6, ...(k === 'pedro' ? PALMAS : MAOS), ...respira(t, i) }, L));
    const ch = ease(t, 62.8, 65.0);
    [['v7', -1.0, -8.0, -5.4], ['v8', 1.0, -8.2, -5.5], ['v9', -2.6, -8.0, -5.6], ['v10', 2.6, -8.1, -5.6], ['g2', -0.2, -9.0, -6.2], ['g3', 3.4, -8.5, -6.0]].forEach(([k, x, z0, z1], i) =>
      pessoa(k, PR + x, lerp(z0, z1, ch), { e: 'alegre', blink: B(t, i + 20), look: x < 0 ? 0.5 : -0.5, ...SOLTO, ...(ch > 0.01 && ch < 0.99 ? passo(t, 7, i) : {}) }, L));
  } else if (t < 68.52) {
    // ——— 30 · "até um monte de sacerdotes entrando junto": cinco sacerdotes (túnica branca, turbante alto) vêm do templo até os cristãos, que os recebem de mãos abertas ———
    _cena = '30 sacerdotes'; _foco = ['pedro'];
    L = ambiente(AMB.dia);
    camAt([PT + 0.3, 2.0, 5.2], [PT + 0.3, 1.3, -3.2], 50);
    const k = ease(t, 65.45, 67.4), andando = k > 0.01 && k < 0.99;
    [['s1', -0.95, -5.6, -0.55, -3.0], ['s2', -1.6, -6.0, -1.2, -3.3], ['s3', -0.3, -6.2, 0.05, -3.6], ['s4', -2.1, -6.6, -1.75, -3.9], ['s5', -1.0, -6.9, -0.7, -4.1]].forEach(([kk, x0, z0, x1, z1], i) =>
      pessoa(kk, PT + lerp(x0, x1, k), lerp(z0, z1, k), { e: 'alegre', blink: B(t, i + 2), look: 1, ...(kk === 's1' ? misturaPose(SOLTO, PALMA_D, ease(t, 67.5, 67.85)) : SOLTO), ...(andando ? passo(t, 7, i) : {}) }, L));
    const rec = ease(t, 66.3, 66.7);
    pessoa('pedro', PT + 0.75, -2.9, { e: 'alegre', blink: false, look: -1, ...misturaPose(SOLTO, PALMAS, rec) }, L);
    pessoa('estevao', PT + 1.35, -3.3, { e: 'alegre', blink: false, look: -1, ...misturaPose(SOLTO, PALMA_E, rec) }, L);
    pessoa('v1', PT + 1.9, -3.7, { e: 'alegre', blink: B(t, 9), look: -1, ...MAOS }, L);
    pessoa('v4', PT + 1.1, -4.2, { e: 'alegre', blink: B(t, 10), look: -1, ...MAOS }, L);
  } else if (t < 71.28) {
    // ——— 31 · "e fica aquela sensação de que ninguém deveria precisar": a viúva de véu azul, com o pão no peito, sorri serena; Estêvão, ao lado, pousa a mão no ombro dela ———
    _cena = '31 notada'; _foco = ['vg1', 'estevao']; _alt = 0.25;
    L = ambiente(AMB.tarde);
    dois(t, 68.52, 71.28, PR - 0.30, PR + 0.30, -2.9, 4.2, 3.9, 42);
    poe('estevao', PR - 0.30, -2.95); poe('vg1', PR + 0.30, -2.9);
    const m = ease(t, 68.7, 69.3);
    // o braço direito de Estêvão (desenhado no cartão dela): ombro → cotovelo ABAIXO do ombro → mão pousada no ombro dela (250, 480)
    const S = doCartao('estevao', 386, 455), M0 = doCartao('estevao', 396, 690), O = doCartao('vg1', 250, 480);
    const de = paraCartao('vg1', S), ate = paraCartao('vg1', M0.clone().lerp(O, m));
    const dd = Math.hypot(ate[0] - de[0], ate[1] - de[1]), cai = Math.sqrt(Math.max(0, 120 * 120 - (dd / 2) ** 2));
    const nx = (ate[1] - de[1]) / dd, ny = -(ate[0] - de[0]) / dd, sg = ny > 0 ? 1 : -1;   // a normal que aponta para baixo
    const cot = [(de[0] + ate[0]) / 2 + sg * nx * cai, (de[1] + ate[1]) / 2 + sg * ny * cai];
    pessoa('estevao', PR - 0.30, -2.95, { e: 'alegre', blink: false, look: 1, armL: 0.3, bendL: -0.3, semBraco: 'd' }, L); aura(0.2, 1.4);
    pessoa('vg1', PR + 0.30, -2.9, { e: 'alegre', blink: false, look: -0.6, ...PEITO2, pao: 'inteiro', maoAlheia: { de, cot, ate, pele: ELENCO.estevao.pele, manga: ELENCO.estevao.manto } }, L);
  } else {
    // ——— 32 · "gritar pra ser notado": todos juntos à mesa dos pães, ao entardecer; a viúva no meio, com o pão, e todos olham para ela, sorrindo calmos ———
    _cena = '32 final'; _foco = ['vg1', 'estevao'];
    L = ambiente(AMB.tarde);
    camMove(t, 71.28, DUR, [PR + 0.9, 1.7, 3.4], [PR + 0.9, 1.7, 3.1], [PR + 0.9, 1.3, -3.2], [PR + 0.9, 1.3, -3.2], 46);
    const X = PR + 0.9;
    pessoa('vg1', X, -2.7, { e: 'alegre', blink: false, look: 0, ...PEITO2, pao: 'inteiro' }, L);
    const G = [['estevao', -0.62, -2.95, 'alegre'], ['vh1', 0.62, -2.95, 'alegre'], ['vg2', -1.05, -3.45, 'alegre'], ['vh2', 1.05, -3.45, 'alegre'],
      ['filipe', -0.35, -3.9, 'alegre'], ['pedro', 0.35, -3.95, 'alegre'], ['vg3', -1.25, -4.3, 'alegre'], ['k1', 0.85, -2.5, 'alegre']];
    G.forEach(([k, dx, z, e], i) => pessoa(k, X + dx, z, { e, blink: false, look: dx < 0 ? 0.7 : -0.7, ...(k === 'estevao' ? { ...CESTA, cestaE: 2, armR: 0.3, bendR: -0.3 } : k === 'pedro' ? PALMAS : { ...PEITO2, pao: 'inteiro' }) }, L));
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { render(t); return auditoria(); };
window._cards = cards;
render(0);
window.READY = true;
