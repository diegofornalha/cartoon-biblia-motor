// 026 · Abraão e Isaque — estilo Cartoon 3D. Sem texto, letras ou números. Deus só como luz; o anjo = silhueta de luz sem rosto.
// Para todas as idades: Isaque é um MENINO. NUNCA faca, amarras ou ameaça. No alto do monte, Isaque fica sentado tranquilo numa pedra
// ao lado do altar; Abraão hesita de olhos fechados, mão no peito, e ergue o rosto ao céu orando. A luz do anjo aparece e o detém com a mão aberta.
// O carneiro aparece preso pelos chifres no mato; depois só o altar com fogo e fumaça subindo (nada do animal sendo oferecido).
// Sem pisca-pisca: céu e luz mudam de forma contínua. Linha do tempo = narração (026_abraao-e-isaque.mp3).
// Lugares: acampamento (x = 0), estrada e o monte Moriá ao longe (x = -200), o alto do Moriá (x = 200), a descida (x = 400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 56.32;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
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
// estrelas (seguem a câmera, acendem devagar no fim; nunca piscam)
const ESTRELAS = (() => {
  const n = 700, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const a = rnd(i * 3.1) * Math.PI * 2, y = 0.12 + rnd(i * 7.7) * 0.85, r = Math.sqrt(1 - y * y) * 500; pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = y * 500; pos[i * 3 + 2] = Math.sin(a) * r; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#fff6d8', size: 5, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
  m.renderOrder = -9; scene.add(m); return m;
})();
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
for (let i = 0; i < 20; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, -200, 200, 400][i % 4];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 4 | 0) - 2) * 45 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}
const LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.2, 32), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), -14, 24, -130, 0);

const NOTURNO = []; // [material, cor base] do chão e dos morros, escurecidos à noite
const noturno = m => { NOTURNO.push([m, m.color.clone()]); return m; };
const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1, y0 = 0) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, y0 + 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function palmeira(x, z, h, y0 = 0) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function oliveira(x, z, s = 1, y0 = 0) {
  add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, y0 + 0.8 * s, z, 0.025).rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), x + dx * s, y0 + dy * s, z, 0.03).scale.set(1.2, 0.8, 1);
}
function tenda(x, z, r, cor1, cor2, rot = 0) {
  const t = textura(cor1, g => { g.fillStyle = cor2; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 26, 512); }, 1);
  const m = add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, r * 1.45, 4), toon('#ffffff', { map: t })), x, r * 0.72, z, 0.05); m.rotation.y = Math.PI / 4 + rot;
  const porta = new THREE.Mesh(new THREE.PlaneGeometry(r * 0.55, r * 0.8), new THREE.MeshBasicMaterial({ color: '#2a1d22' }));
  porta.position.set(x + Math.sin(rot) * r * 0.74, r * 0.4, z + Math.cos(rot) * r * 0.74); porta.rotation.y = rot; porta.rotation.x = -0.32; scene.add(porta);
}
function ovelha(x, z, ry = 0, s = 1) {
  const o = new THREE.Group(); o.position.set(x, 0, z); o.rotation.y = ry; o.scale.setScalar(s); scene.add(o);
  const la = toon('#f6f2ea'), esc = toon('#3a3036');
  for (const [dx, dy, dz, r] of [[0, .5, 0, .26], [-.2, .52, .08, .2], [.18, .54, -.06, .2], [-.08, .66, 0, .2], [.12, .64, .08, .18], [-.26, .48, -.08, .18]]) add(o, new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), la), dx, dy, dz, 0.015);
  add(o, new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8), esc), .4, .62, 0, 0.012).scale.set(1.3, 1, .9);
  for (const s2 of [-1, 1]) add(o, new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), esc), .34, .72, s2 * .12, 0.008).scale.set(.6, 1, 1.8);
  for (const [dx, dz] of [[-.2, .1], [-.2, -.1], [.2, .1], [.2, -.1]]) add(o, new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .36, 6), esc), dx, .18, dz, 0.01);
  return o;
}
// feixe de lenha 3D (gravetos deitados + duas cordas)
function feixeLenha(parent, x, y, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g);
  for (let i = 0; i < 7; i++) { const row = i < 4 ? 0 : 1, j = row ? i - 4 : i, m = add(g, new THREE.Mesh(cil(0.055, 0.055, 0.9, 8), toon(['#8a5a30', '#7a4a26', '#9a6a3a'][i % 3])), (rnd(i) - 0.5) * 0.08, row * 0.095, (j - (row ? 1 : 1.5)) * 0.11, 0.018); m.rotation.z = Math.PI / 2; }
  for (const u of [-0.25, 0.25]) { const c = add(g, new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.018, 6, 16), toon('#d8b878')), u, 0.05, 0, 0); c.rotation.y = Math.PI / 2; c.scale.set(1.15, 0.6, 1); }
  return g;
}

// ——— ACAMPAMENTO (x = 0): tendas listradas, palmeiras, ovelhas, o toco de cortar lenha ———
const TOCO = V3(0.75, 0, -0.5);
const LENHA_A = new THREE.Group(), LENHA_B = new THREE.Group();
let LAMP_C;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), noturno(toon('#ffffff', { map: chaoTx('#d6bd84', 40) }))), 0, 0.0, -20, 0);
  tenda(-2.2, -2.6, 1.8, '#efe2c4', '#a8583a', 0);
  tenda(3.6, -6.5, 1.6, '#e6d8b8', '#5a6a9a', -0.4);
  tenda(-7.5, -7.5, 1.7, '#efe2c4', '#6a8a4a', 0.3);
  tenda(8, -11, 1.8, '#e6d8b8', '#a8583a', -0.2);
  for (const [x, z, h] of [[-5.2, -4, 4.4], [6.2, -4.5, 4.8], [-11, -9, 5], [12, -8, 4.6]]) palmeira(x, z, h);
  for (const [x, z, r, s] of [[4.0, -2.8, -0.4, .85], [5.0, -3.6, 2.6, .8], [3.2, -4.2, 0.3, .8], [6.6, -2.4, 2.9, .85]]) ovelha(x, z, r, s);
  for (const [x, z] of [[-4, 0.6], [2.5, 1.2], [-6, -1]]) arbusto(x, z, 0.7);
  // o toco com a lenha empilhada do lado
  add(scene, new THREE.Mesh(cil(0.3, 0.34, 0.42, 14), toon('#8a6a44')), TOCO.x, 0.21, TOCO.z, 0.03);
  add(scene, new THREE.Mesh(cil(0.29, 0.29, 0.02, 14), toon('#d8b880')), TOCO.x, 0.43, TOCO.z, 0);
  for (let i = 0; i < 6; i++) { const m = add(scene, new THREE.Mesh(cil(0.06, 0.06, 0.7, 7), toon(i % 2 ? '#8a5a30' : '#9a6a3a')), TOCO.x + 0.7 + (i % 3) * 0.13, 0.07 + Math.floor(i / 3) * 0.12, TOCO.z - 0.2, 0.015); m.rotation.x = Math.PI / 2; }
  // a tora em pé no toco: duas metades que se separam no golpe
  for (const [G2, s] of [[LENHA_A, -1], [LENHA_B, 1]]) {
    const geo = new THREE.CylinderGeometry(0.13, 0.13, 0.42, 12, 1, false, s < 0 ? Math.PI : 0, Math.PI);
    add(G2, new THREE.Mesh(geo, toon('#9a6a3a')), 0, 0.21, 0, 0.02);
    const corte = add(G2, new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.42), toon('#e8c890', { side: THREE.DoubleSide })), 0, 0.21, 0, 0); corte.rotation.y = Math.PI / 2;
    scene.add(G2);
  }
  LAMP_C = new THREE.PointLight('#ffb860', 0, 9, 1.2); LAMP_C.position.set(-0.6, 1.4, 0.8); scene.add(LAMP_C);
  // morros ao longe
  for (let i = 0; i < 8; i++) { const x = -50 + i * 14, r = 10 + rnd(i * 4) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), noturno(toon(['#c8a478', '#bc986c'][i % 2]))), x, -r * 0.55, -45 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
}

// ——— ESTRADA (x = -200): caminho de terra, pedras, arbustos; o monte Moriá ao longe (alto, arredondado, com árvores no topo) ———
const EX = -200, MZ = -150;
{
  add(scene, new THREE.Mesh(box(200, 0.06, 140), noturno(toon('#ffffff', { map: chaoTx('#cdb07a', 40) }))), EX, 0, -20, 0);
  add(scene, new THREE.Mesh(box(200, 0.02, 1.8), toon('#e2c896')), EX, 0.04, 0.3, 0);
  for (let i = 0; i < 26; i++) rocha(EX - 40 + i * 3.3 + rnd(i) * 1.5, -2.5 - rnd(i * 3) * 4, 0.3 + rnd(i * 5) * 0.4, i, 0.6);
  for (let i = 0; i < 18; i++) arbusto(EX - 36 + i * 4.4 + rnd(i * 2), -1.8 - rnd(i) * 3, 0.7 + rnd(i * 9) * 0.3);
  for (let i = 0; i < 12; i++) rocha(EX - 36 + i * 6 + rnd(i * 4) * 2, 2.6 + rnd(i * 6) * 1.5, 0.25 + rnd(i * 2) * 0.2, i + 3, 0.6);
  // o Moriá
  const mor = add(scene, new THREE.Mesh(esfera(20, 40, 20), noturno(toon('#a8906a'))), EX + 8, -2, MZ, 0.08); mor.scale.set(1.7, 1.0, 0.9);
  for (const [dx, dz] of [[-4, 2], [0, 4], [4, 2], [-1.5, -1], [2.5, 0]]) { add(scene, new THREE.Mesh(esfera(2.0, 12, 8), toon('#6a8a44')), EX + 8 + dx, 19.4, MZ + dz, 0.06).scale.set(1, 1.3, 1); add(scene, new THREE.Mesh(cil(0.3, 0.4, 2, 6), toon('#6a4a2a')), EX + 8 + dx, 18.0, MZ + dz, 0.04); }
  for (const [dx, r] of [[-34, 12], [-20, 9], [30, 11], [46, 14]]) add(scene, new THREE.Mesh(esfera(r, 18, 10), noturno(toon('#bca07a'))), EX + 8 + dx, -r * 0.4, MZ - 8, 0.06).scale.set(1.6, 0.8, 1);
}

// ——— ALTO DO MORIÁ (x = 200): platô de pedra, o altar de pedras, o arbusto de espinhos; morros lá embaixo ———
const MX = 200, AX = MX + 0.35, AZ = -0.9;
const ALT = { pedras: [], lenha: null };
const MATO = new THREE.Group();
let ROCHA_ANJO;   // a pedra onde a luz aparece: só no plano do anjo (nos outros planos a ponta dela entrava pela borda)
{
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(22, 26, 0.6, 40), noturno(toon('#ffffff', { map: chaoTx('#c2a678', 12) }))), MX, -0.3, -6, 0.05);
  for (let i = 0; i < 14; i++) { const a = -2.6 + i * 0.37; if (-6 + Math.sin(a) * 11 > -3.5) continue; rocha(MX + Math.cos(a) * (9 + rnd(i) * 4), -6 + Math.sin(a) * (9 + rnd(i) * 4), 0.6 + rnd(i * 5) * 0.8, i, 0.6); }
  for (const [x, z, s] of [[-3.8, -3.5, 1.0], [4.6, -4.2, 0.9], [-6, -1.5, 0.8], [6.5, -1.2, 0.8]]) arbusto(MX + x, z, s);
  oliveira(MX - 4.6, -5.2, 1.0); oliveira(MX + 5.2, -6.4, 1.1);
  // a pedra grande onde a luz aparece (atrás, à esquerda do altar)
  ROCHA_ANJO = rocha(MX - 1.7, -2.0, 0.55, 7, 0.75);
  // a pedra baixa onde Isaque senta (à direita do altar)
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.24, 9), pedraMat[2]), AX + 0.98, 0.12, AZ + 0.22, 0.03);
  // morros lá embaixo (bem mais baixos que o platô)
  for (let i = 0; i < 12; i++) { const x = -90 + i * 16, r = 14 + rnd(i * 4) * 8; add(scene, new THREE.Mesh(esfera(r, 18, 10), noturno(toon(['#b8a478', '#a8986c', '#c0ac80'][i % 3]))), MX + x, -r * 0.75 - 6, -70 - rnd(i) * 20, 0.06).scale.set(1.6, 0.8, 1); }
  // o altar: 12 pedras em duas camadas
  for (let L = 0; L < 2; L++) for (let i = 0; i < 6; i++) {
    const x = -0.37 + (i % 3) * 0.37, z = -0.18 + Math.floor(i / 3) * 0.36, cor = ['#a8a49a', '#9a968c', '#b4aea2'][(i + L) % 3];
    const m = add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.3, 0.35), toon(cor)), AX + x, 0.15 + L * 0.3, AZ + z, 0.025); m.rotation.y = (rnd(i + L * 6) - 0.5) * 0.2; ALT.pedras.push(m);
  }
  ALT.lenha = feixeLenha(scene, AX, 0.68, AZ + 0.05, 1.0);
  // o mato de espinhos (o carneiro fica preso nele)
  MATO.position.set(MX + 3.4, 0, -2.6); scene.add(MATO);
  for (const [dx, dy, dz, r] of [[0, 0.45, 0, 0.5], [0.45, 0.35, 0.1, 0.4], [-0.4, 0.38, -0.05, 0.42], [0.1, 0.8, -0.1, 0.38], [0.5, 0.75, -0.15, 0.3]]) add(MATO, new THREE.Mesh(esfera(r, 12, 9), toon(['#5a7a34', '#4a6a2e', '#6a8a3a'][Math.round(dx * 10 + 5) % 3])), dx, dy, dz, 0.025);
}
// o carneiro (3D toon simpático: lã branca, cara escura, chifres enrolados) — de frente para -x, a cabeça entra no mato
const CARN = (() => {
  const G = new THREE.Group(); scene.add(G);
  const la = toon('#f6f2ea'), esc = toon('#3a3036'), chifre = toon('#d8c098');
  const corpo = new THREE.Group(); G.add(corpo);
  for (const [dx, dy, dz, r] of [[0, .62, 0, .34], [-.28, .64, .1, .26], [.26, .66, -.08, .26], [-.1, .84, 0, .26], [.16, .82, .1, .24], [-.36, .6, -.1, .24], [.3, .6, .12, .22]]) add(corpo, new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), la), dx, dy, dz, 0.018);
  const pernas = [];
  for (const [dx, dz] of [[-.26, .13], [-.26, -.13], [.26, .13], [.26, -.13]]) { const p = new THREE.Group(); p.position.set(dx, 0.4, dz); G.add(p); add(p, new THREE.Mesh(cil(.045, .045, .4, 7), esc), 0, -0.2, 0, 0.012); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(-0.46, 0.84, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.16, 14, 10), esc), -0.06, 0, 0, 0.014).scale.set(1.35, 1, .9);
  add(Hd, new THREE.Mesh(new THREE.IcosahedronGeometry(.11, 1), la), 0.06, 0.12, 0, 0.012);
  for (const s of [-1, 1]) {
    add(Hd, new THREE.Mesh(esfera(.045, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), -0.14, 0.04, s * 0.11, 0.008);
    add(Hd, new THREE.Mesh(esfera(.026, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), -0.165, 0.04, s * 0.135, 0);
    add(Hd, new THREE.Mesh(esfera(.05, 8, 6), esc), 0.04, 0.0, s * 0.17, 0.008).scale.set(.6, .5, 1.8);
    // chifre em espiral (para trás, para baixo e para a frente, enrolando em volta da orelha), grosso
    const pts = []; for (let i = 0; i <= 24; i++) { const th = i / 24 * Math.PI * 1.75, r = 0.2 * (1 - 0.55 * i / 24); pts.push(V3(0.08 + r * Math.sin(th), 0.0 + r * Math.cos(th), s * (0.2 + 0.1 * i / 24))); }
    add(Hd, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.062, 10, false), chifre), 0, 0.02, 0, 0.012);
    for (let i = 4; i < 22; i += 4) { const th = i / 24 * Math.PI * 1.75, r = 0.2 * (1 - 0.55 * i / 24); const a2 = add(Hd, new THREE.Mesh(new THREE.TorusGeometry(0.064, 0.009, 5, 14), toon('#b89a70')), 0.08 + r * Math.sin(th), 0.02 + r * Math.cos(th), s * (0.2 + 0.1 * i / 24), 0); a2.rotation.z = -th; a2.rotation.y = Math.PI / 2; }
  }
  const rabo = add(G, new THREE.Mesh(new THREE.IcosahedronGeometry(.09, 1), la), 0.5, 0.72, 0, 0.01);
  return { G, H: Hd, pernas, rabo };
})();
// galhos secos do mato cruzando os chifres (por cima)
const GALHOS = new THREE.Group(); scene.add(GALHOS);
for (const [th, L, dy] of [[0.62, 0.62, 0.0], [0.85, 0.66, 0.03], [1.05, 0.55, -0.02]]) { const m = add(GALHOS, new THREE.Mesh(cil(0.013, 0.02, L, 6), toon('#6a4a2a')), -Math.sin(th) * L * 0.42, Math.cos(th) * L * 0.42 + dy, 0, 0.01); m.rotation.z = th; }   // do vão da espiral do chifre para cima e para trás, até o alto do mato (longe do olho)

// ——— DESCIDA (x = 400): encosta suave descendo para a direita, ao pôr do sol ———
const DX = 400, INC = 0.16;
const hD = x => -(x - DX) * Math.tan(INC);
{
  const enc = add(scene, new THREE.Mesh(box(60, 0.6, 30), noturno(toon('#ffffff', { map: chaoTx('#c8a878', 14) }))), DX, -0.3, -6, 0.0); enc.rotation.z = -INC;
  add(scene, new THREE.Mesh(box(60, 0.02, 1.4), toon('#ddc292')), DX, 0.005, 0.4, 0).rotation.z = -INC;
  for (let i = 0; i < 14; i++) { const x = DX - 14 + i * 2.2 + rnd(i) * 1.2, z = -2.2 - rnd(i * 3) * 3; rocha(x, z, 0.3 + rnd(i * 5) * 0.4, i, 0.6, hD(x) - 0.05); }
  for (let i = 0; i < 10; i++) { const x = DX - 12 + i * 2.6, z = -1.6 - rnd(i * 7) * 2.5; arbusto(x, z, 0.7, hD(x)); }
  for (const [x, z] of [[-5, -5], [4, -6], [9, -4.5]]) oliveira(DX + x, z, 1.0, hD(DX + x));
  for (let i = 0; i < 10; i++) { const x = -60 + i * 14, r = 12 + rnd(i * 4) * 7; add(scene, new THREE.Mesh(esfera(r, 18, 10), noturno(toon(['#b89878', '#a8886c'][i % 2]))), DX + x, -r * 0.6 - 6, -60 - rnd(i) * 15, 0.06).scale.set(1.6, 0.8, 1); }
}

const GLOWS = Array.from({ length: 5 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
const FACHO = (() => { const c = canvas(64, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,226,160,1)'); gr.addColorStop(1, 'rgba(255,226,160,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
  const h = g.getImageData(0, 0, 64, 256); for (let y = 0; y < 256; y++) for (let x = 0; x < 64; x++) { const k = 1 - Math.abs(x - 31.5) / 32; h.data[(y * 64 + x) * 4 + 3] *= k * k; } g.putImageData(h, 0, 0);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); scene.add(m); return m; })();
// labaredas de desenho no altar e fumaça subindo
const chamaCv = (() => { const c = canvas(256, 384), g = c.getContext('2d'); g.lineJoin = 'round';
  const gota = (cx, by, w, h, cor, lw) => { g.beginPath(); g.moveTo(cx, by - h); g.bezierCurveTo(cx + w * 0.9, by - h * 0.55, cx + w, by - h * 0.12, cx, by); g.bezierCurveTo(cx - w, by - h * 0.12, cx - w * 0.9, by - h * 0.55, cx, by - h); g.closePath(); g.fillStyle = cor; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
  gota(128, 372, 118, 360, '#ff7a22', 12); gota(128, 366, 78, 250, '#ffb030', 0); gota(128, 360, 44, 150, '#fff0a0', 0);
  return c; })();
const chGeo = new THREE.PlaneGeometry(1, 1.5); chGeo.translate(0, 0.75, 0);
const CHAMAS = Array.from({ length: 5 }, () => { const m = new THREE.Mesh(chGeo, new THREE.MeshBasicMaterial({ map: tex(chamaCv), transparent: true, alphaTest: 0.02, depthWrite: false, side: THREE.DoubleSide })); m.renderOrder = 7; scene.add(m); return m; });
const fumacaCv = (() => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(236,232,236,.95)'); gr.addColorStop(0.6, 'rgba(226,222,230,.6)'); gr.addColorStop(1, 'rgba(226,222,230,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; })();
const FUMACA = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(fumacaCv), transparent: true, opacity: 0, depthWrite: false })); m.renderOrder = 6; scene.add(m); return m; });
const LUZ_FOGO = new THREE.PointLight('#ffa050', 0, 6, 1.2); scene.add(LUZ_FOGO);
function fogoAltar(t, f) { // f 0..1 = tamanho do fogo (cresce devagar, o brilho não pisca)
  CHAMAS.forEach((m, i) => { const u = (i - 2) / 2; m.visible = f > 0; m.position.set(AX + u * 0.32, 0.72, AZ + 0.1 + Math.abs(u) * 0.05); m.quaternion.copy(cam.quaternion);
    const s = (0.62 - Math.abs(u) * 0.22) * f, w = 1 + Math.sin(t * 4.2 + i * 1.9) * 0.08; m.scale.set(s * (2 - w), s * w, 1); m.rotateZ(Math.sin(t * 2.6 + i) * 0.08); });
  LUZ_FOGO.position.set(AX, 1.2, AZ + 0.5); LUZ_FOGO.intensity = 1.6 * f;
  FUMACA.forEach((m, i) => { const k = ((t * 0.32 + rnd(i * 3)) % 1); m.visible = f > 0; m.position.set(AX + 0.1 + k * 0.7 + Math.sin(t + i) * 0.08, 1.35 + k * 3.2, AZ - 0.25 - k * 1.2); m.quaternion.copy(cam.quaternion); m.scale.setScalar(0.45 + k * 1.1);
    m.material.opacity = 0.7 * f * Math.sin(Math.PI * k); });
}

// ——— personagens ———
const ELENCO = {
  abraao: { pele: '#d9a47a', manto: '#5e7fa8', barra: '#e8c060', faixa: '#c87a3a', cabelo: '#e6e2da', estilo: 'longo', barba: '#efece6' },
  isaque: { pele: '#e8bd94', manto: '#e8a040', barra: '#f6ecd0', faixa: '#8a4a2a', cabelo: '#4a2c1a', estilo: 'curto' },
  servo1: { pele: '#c99a72', manto: '#8a7a5a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#e8dcc0', turbante2: '#a8583a' },
  servo2: { pele: '#b98a62', manto: '#6a8a6a', faixa: '#3a4a2a', cabelo: '#1e1612', estilo: 'curto', turbante: '#e8dcc0', turbante2: '#5a6a9a' },
  anjo: { luz: true, pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
};
const HD = { abraao: 2.2, isaque: 1.8, anjo: 2.3 };
const ESC = { isaque: 0.68, anjo: 1.08 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.3, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  m.scale.setScalar(ESC[k] || 1);
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q, s: ESC[k] || 1 };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
function pessoa(k, x, z, p, luzc, y = 0, op = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z);
  c.m.material.opacity = op; c.m.material.alphaTest = op < 1 ? 0.002 : 0.02;
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const pos = (k, x, y, z) => { cards[k].m.position.set(x, y, z); cam.updateMatrixWorld(); };
function paraCartao(k, Wp) { const c = cards[k], m = c.m, a = yawDe(m), dx = Wp.x - m.position.x, dz = Wp.z - m.position.z, u = 0.002 * c.s; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / u, 1000 - (Wp.y - m.position.y) / u]; }
function doCartao(k, u, v) { const c = cards[k], m = c.m, a = yawDe(m), r = (u - 300) * 0.002 * c.s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * c.s, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const CEU = { armL: 2.2, bendL: -0.2, armR: 2.2, bendR: -0.2 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const PEITO = { ...ik(1, 318, 560) };
const PEITO_E = { ...ik(-1, 282, 560) };
const maoAte = (k, side, Wp, dy = 0) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v, dy); };
const LENHA_MAOS = { ...ik(-1, 240, 640), ...ik(1, 360, 640) };
const CAJ = { cajado: true, armL: 0.25, bendL: -0.5 };

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); }
function camMove(t, a, b, p0, p1, l0, l1, fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }

const AMB = {
  noiteLeve: { top: '#1c2a5a', hor: '#56669a', hs: '#c8d0f0', hg: '#3a3650', hi: 1.6, kc: '#ffd8a8', ki: 1.1, luz: '#f2ebe6', fog: '#3a4470', nuv: '#6a7498' },
  noite: { top: '#14204a', hor: '#40508a', hs: '#c0c8ec', hg: '#2a2840', hi: 1.1, kc: '#ffd8a8', ki: 0.8, luz: '#f2ebe6', fog: '#2a3460', nuv: '#5a6488' },
  aurora: { top: '#5a6ac0', hor: '#ffc89a', hs: '#fff0e4', hg: '#8a7068', hi: 2.3, kc: '#ffd0a0', ki: 1.9, luz: '#fff4ea', fog: '#f0c8b0', nuv: '#fff0e8' },
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  azul: { top: '#2a6ad0', hor: '#a8d0f0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#c8dcec', nuv: '#ffffff' },
  tarde: { top: '#5a64b8', hor: '#f6a878', hs: '#ffd8b4', hg: '#6a4a48', hi: 2.1, kc: '#ffb070', ki: 1.8, luz: '#ffe8d4', fog: '#e8b898', nuv: '#ffe0d0' },
  crepusc: { top: '#232a66', hor: '#e8906a', hs: '#f0dcd8', hg: '#5a4a50', hi: 2.0, kc: '#ffb888', ki: 1.4, luz: '#f6e6e0', fog: '#8a6a78', nuv: '#c89a9a' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  const wN = o => o === AMB.noite ? 1 : o === AMB.noiteLeve ? 0.45 : 0, kN = b ? lerp(wN(a), wN(b), k) : wN(a);
  _c1.set(mixc('#ffffff', '#7a84b0', kN)); NOTURNO.forEach(([mt, c0]) => mt.color.copy(c0).multiply(_c1));
  return m(a.luz, b?.luz);
}
// os três dias de caminhada: dia → tarde → noite → aurora → dia, sem saltos
function tresDias(t, a, b) {
  const seq = [AMB.dia, AMB.tarde, AMB.noiteLeve, AMB.aurora, AMB.dia], k = clamp((t - a) / (b - a)) * (seq.length - 1), i = Math.min(seq.length - 2, Math.floor(k));
  return ambiente(seq[i], seq[i + 1], sm(k - i));
}
// o carneiro preso: puxa a cabeça presa nos chifres
function carneiro(t, x, z, ry, puxa = 1) {
  CARN.G.visible = true; CARN.G.position.set(x, 0, z); CARN.G.rotation.set(0, ry, 0);
  const w = Math.sin(t * 5.5) * puxa, tug = Math.max(0, Math.sin(t * 4.2)) ** 2 * puxa;   // puxões fortes para trás, com a cabeça presa
  CARN.H.position.set(-0.46 + 0.08 * tug, 0.84 - 0.03 * tug, 0);
  CARN.H.rotation.set(0.1 * w, 0, 0.1 + 0.3 * tug);
  CARN.pernas.forEach((p, i) => p.rotation.z = (i < 2 ? -0.25 : 0.15) * tug + 0.05 * w);
  CARN.rabo.position.y = 0.72 + 0.02 * Math.sin(t * 9);
  CARN.G.updateMatrixWorld(true);
  const h = CARN.H.getWorldPosition(new THREE.Vector3());
  if (puxa > 0) { GALHOS.visible = true; GALHOS.position.set(h.x + 0.1, h.y + 0.03, h.z + 0.42); GALHOS.quaternion.copy(cam.quaternion); }
}
const CORDA = new THREE.Mesh(cil(0.012, 0.012, 1, 5), toon('#c8a060')); scene.add(CORDA);
function corda(a, b) { const d = b.clone().sub(a); CORDA.visible = true; CORDA.position.copy(a).add(b).multiplyScalar(0.5); CORDA.scale.set(1, d.length(), 1); CORDA.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); }

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.renderOrder = 0; }
  GLOWS.forEach(m => m.visible = false); _gi = 0; LAMP_C.intensity = 0; FACHO.material.opacity = 0;
  LUA.visible = false; ESTRELAS.material.opacity = 0; CORDA.visible = false; ROCHA_ANJO.visible = false; CARN.G.visible = false; GALHOS.visible = false;
  CHAMAS.forEach(m => m.visible = false); FUMACA.forEach(m => m.visible = false); LUZ_FOGO.intensity = 0;
  LENHA_A.position.copy(TOCO).setY(0.44); LENHA_B.position.copy(TOCO).setY(0.44); LENHA_A.rotation.set(0, 0, 0); LENHA_B.rotation.set(0, 0, 0);
  ALT.pedras.forEach(m => m.visible = true); ALT.lenha.visible = true;
  const B = s => blinkAt(t, s);
  let L;

  if (t < 5.16) {
    // ——— 1 · "do nada Deus chama Abraão e manda a coisa mais absurda": noite no acampamento; a câmera chega em Abraão; uma luz suave
    //     desce do céu atrás dele; ele ergue os olhos, espantado, e leva a mão ao peito ———
    L = ambiente(AMB.noite); LUA.visible = true; LUA.position.set(-14, 26, -130); ESTRELAS.material.opacity = 0.8; LAMP_C.intensity = 1.4;
    camMove(t, 0, 2.3, [-0.2, 2.6, 10.5], [-0.25, 1.5, 4.6], [-0.2, 1.6, -1.0], [-0.25, 1.35, -0.2], 42);
    const luz = ease(t, 1.84, 2.9);
    glow(0.2, 5.2, -3.5, 5.5, 0.55 * luz);
    FACHO.material.opacity = 0.3 * luz; FACHO.position.set(0.1, 3.4, -2.2); FACHO.quaternion.copy(cam.quaternion); FACHO.scale.set(2.2, 6.5, 1);
    const ouve = t >= 2.16, absurda = t >= 4.24;
    pessoa('abraao', -0.25, 0, { e: absurda ? 'sad' : ouve ? 'surprised' : 'neutral', blink: ouve ? false : B(2), look: ouve ? 0.2 : 0, cima: ouve ? 0.8 : 0, lanterna: 0.8, armL: 0.25, bendL: -0.6, ...(absurda ? PEITO : { armR: 0.3, bendR: -0.3 }) }, L);
  } else if (t < 7.89) {
    // ——— 2 · "pegar Isaque, o filho único que ele ama": o menino vem correndo até o pai; Abraão põe a mão no ombro dele, com amor ———
    L = ambiente(AMB.noite); LUA.visible = true; LUA.position.set(10, 22, -130); ESTRELAS.material.opacity = 0.8; LAMP_C.intensity = 1.6;
    camAt([0.05, 1.3, 4.9], [0.05, 1.05, 0], 42);
    const xa = -0.4, chega = ease(t, 5.2, 6.0), xi = lerp(1.0, 0.25, chega);
    pos('abraao', xa, 0, 0); pos('isaque', xi, 0, 0.15);
    const mao = t >= 6.24;
    pessoa('isaque', xi, 0.15, { e: 'happy', blink: false, look: -0.8, cima: 0.5, ...(chega < 1 ? { armL: 0.9, bendL: -0.6, armR: 0.9, bendR: -0.6, ...passo(t, 11) } : SOLTO) }, L);
    pessoa('abraao', xa, 0, { e: 'sereno', blink: false, look: 0.8, lean: mao ? 4 : 0, armL: 0.3, bendL: -0.3, ...(mao ? maoAte('abraao', 1, doCartao('isaque', 360, 460)) : { armR: 0.3, bendR: -0.3 }) }, L);
    cards.abraao.m.renderOrder = 2;
  } else if (t < 9.4) {
    // ——— 3 · "e levar pro monte Moriá": o monte, alto e arredondado, ao luar; uma luz suave no topo ———
    L = ambiente(AMB.noite); LUA.visible = true; LUA.position.set(EX - 26, 34, MZ - 40); ESTRELAS.material.opacity = 0.8;
    camMove(t, 7.89, 9.4, [EX + 8, 4.0, 20], [EX + 8, 4.5, 6], [EX + 8, 11, MZ], [EX + 8, 11.8, MZ], 42);
    const luz = ease(t, 8.4, 9.1);
    glow(EX + 8, 22, MZ + 2, 16, 0.45 * luz);
  } else if (t < 11.2) {
    // ——— 4 · "pra oferecer em sacrifício": Abraão de olhos fechados, mão no peito, coração apertado ———
    L = ambiente(AMB.noite); LUA.visible = true; LUA.position.set(-14, 26, -130); ESTRELAS.material.opacity = 0.8; LAMP_C.intensity = 1.4;
    camMove(t, 9.4, 11.2, [-0.25, 1.62, 3.3], [-0.25, 1.62, 2.9], [-0.25, 1.5, 0], [-0.25, 1.52, 0], 40);
    pessoa('abraao', -0.25, 0, { e: 'sad', blink: t >= 9.7, look: 0, ...PEITO, ...PEITO_E, lagrima: ease(t, 9.96, 10.5) }, L);
  } else if (t < 14.52) {
    // ——— 5 · "e Abraão não debate, só levanta cedo, corta lenha": na porta da tenda ele assente; o dia nasce; vai até o toco e racha a lenha ———
    L = ambiente(AMB.noite, AMB.aurora, ease(t, 12.44, 13.6));
    LUA.visible = t < 13.4; LUA.position.set(-14, 26, -130); ESTRELAS.material.opacity = 0.8 * (1 - ease(t, 12.44, 13.3)); LAMP_C.intensity = 1.2 * (1 - ease(t, 12.44, 13.4));
    if (t < 12.44) camMove(t, 11.2, 12.44, [-0.4, 1.55, 7.2], [-1.0, 1.5, 4.3], [-0.4, 1.0, -0.6], [-1.15, 1.2, -0.3], 42);
    else camMove(t, 12.44, 13.4, [-1.0, 1.5, 4.3], [-0.4, 1.55, 7.2], [-1.15, 1.2, -0.3], [-0.4, 1.0, -0.6], 42);
    const anda = ease(t, 12.56, 13.45), xa = lerp(-1.25, TOCO.x - 0.72, anda);
    const golpe = t >= 13.45 ? ((t - 13.45) % 0.62) / 0.62 : -1; // ergue (0..0.6) e desce (0.6..0.78)
    let br;
    if (golpe < 0) br = { armR: 0.3, bendR: -0.3, machado: 0.4 };
    else { const up = golpe < 0.55 ? sm(golpe / 0.55) : 1 - sm((golpe - 0.55) / 0.2); br = { armR: lerp(0.9, 2.7, up), bendR: lerp(-0.4, 0.1, up), machado: lerp(1.7, -0.3, up) }; }
    const acerto = t >= 13.86;
    if (acerto) { const k = ease(t, 13.86, 14.2); LENHA_A.position.x = TOCO.x - 0.25 * k; LENHA_B.position.x = TOCO.x + 0.25 * k; LENHA_A.rotation.z = 0.9 * k; LENHA_B.rotation.z = -0.9 * k; LENHA_A.position.y = LENHA_B.position.y = 0.44 - 0.3 * k; }
    pessoa('abraao', xa, -0.3, { e: t < 12.44 ? 'focus' : 'focus', blink: false, look: anda < 1 ? 0.6 : 0.8, aceno: t > 11.6 && t < 12.3 ? 14 * Math.sin(Math.PI * (t - 11.6) / 0.35) ** 2 : 0, armL: 0.3, bendL: -0.3, ...br, ...(anda > 0 && anda < 1 ? passo(t, 7) : {}) }, L);
  } else if (t < 18.08) {
    // ——— 6 · "pega dois servos e vai caminhando três dias com Isaque": na estrada, os dois servos (um puxando o burrinho com lenha), Abraão e Isaque;
    //     o céu passa por dia, tarde, noite, aurora e dia de novo, devagar ———
    L = tresDias(t, 14.6, 17.9);
    ESTRELAS.material.opacity = 0.8 * Math.max(0, 1 - Math.abs((t - 16.25) / 0.8));
    const k = t - 14.52, x0 = EX - 3 + k * 0.9;
    camAt([x0 + 0.32, 1.05, 10.6], [x0 + 0.32, 1.05, -1], 37);
    const G = [['servo1', 2.1, -1.3, 3], ['servo2', -1.45, -1.2, 2], ['abraao', 0.3, 0.6, 0], ['isaque', -0.5, 0.75, 1]];
    for (const [nm, dx, z, i] of G) {
      const x = x0 + dx, extra = nm === 'abraao' ? CAJ : nm === 'servo1' ? { armL: 0.9, bendL: -0.5 } : nm === 'isaque' ? { armR: 0.9, bendR: -0.5 } : {};
      pessoa(nm, x, z, { e: nm === 'isaque' ? 'neutral' : 'focus', blink: B(i + 3), look: 1, armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3, ...extra, ...passo(t, 7, i * 1.3) }, L);
    }
    // o burrinho com a lenha (entre o servo e Abraão)
    BURRO.G.visible = true;
    const bx = x0 + 0.75; burro(t, bx, -1.45);
  } else if (t < 20.48) {
    // ——— 7 · "aquele silêncio pesado no ar": pai e filho andando lado a lado; Abraão pensativo, o menino olha para ele ———
    L = ambiente(AMB.dia);
    const k = t - 18.08, xa = EX + 12 + k * 0.55;
    camAt([EX + 12.55 + k * 0.4, 1.4, 4.6], [EX + 12.55 + k * 0.4, 1.1, 0], 42);
    pos('abraao', xa, 0, 0); pos('isaque', xa + 0.9, 0, 0.2);
    pessoa('abraao', xa, 0, { e: 'sad', blink: B(2), look: 0.3, ...CAJ, armR: 0.3, bendR: -0.3, ...passo(t, 5) }, L);
    pessoa('isaque', xa + 0.9, 0.2, { e: 'focus', blink: B(5), look: -0.9, cima: 0.6, ...SOLTO, ...passo(t, 6, 1.5) }, L);
  } else if (t < 24.84) {
    // ——— 8 · "no caminho, Isaque olha o fogo e a lenha e solta: tá…": ao pé do monte, Abraão com a tocha, Isaque com o feixe de lenha nos braços ———
    L = ambiente(AMB.dia, AMB.tarde, 0.3);
    const xa = EX + 7.4, xi = xa + 0.95;
    camMove(t, 20.48, 24.84, [xa + 0.45, 1.35, 5.2], [xa + 0.5, 1.3, 4.7], [xa + 0.45, 1.15, 0], [xa + 0.5, 1.1, 0], 42);
    const olhaFogo = t >= 21.68 && t < 22.5, olhaLenha = t >= 22.5 && t < 23.08, falando = t >= 23.08;
    pessoa('abraao', xa, 0, { e: 'sad', blink: B(2), look: 0.4, tochaL: true, armL: 0.35, bendL: -0.95, armR: 0.3, bendR: -0.3 }, L);
    pessoa('isaque', xi, 0.15, { e: falando ? fala(t, 23.08, 24.3, 'falaConfuso', 'confuso') : 'neutral', blink: false, look: olhaFogo ? -1 : olhaLenha ? 0 : falando ? -0.8 : -0.3, cima: olhaFogo ? 0.7 : olhaLenha ? -0.7 : falando ? 0.6 : 0, lenha: true, ...LENHA_MAOS }, L);
  } else if (t < 26.6) {
    // ——— 9 · "mas cadê o cordeiro?": close do menino, intrigado, olhando para o pai ———
    L = ambiente(AMB.dia, AMB.tarde, 0.3);
    const xi = EX + 8.35;
    camMove(t, 24.84, 26.6, [xi + 0.05, 1.05, 2.5], [xi + 0.05, 1.05, 2.25], [xi + 0.05, 0.95, 0.15], [xi + 0.05, 0.95, 0.15], 40);
    pessoa('isaque', xi, 0.15, { e: fala(t, 25.0, 26.3, 'falaConfuso', 'confuso'), blink: false, look: -0.8, cima: 0.6, lean: -4, lenha: true, ...LENHA_MAOS }, L);
    pessoa('abraao', EX + 7.4, 0, { e: 'sad', blink: B(2), look: 0.4, tochaL: true, armL: 0.35, bendL: -0.95, armR: 0.3, bendR: -0.3 }, L);
  } else if (t < 30.24) {
    // ——— 10 · "e Abraão respira fundo e fala que Deus vai dar um jeito": mão no ombro do filho, aponta para o céu, confiante; o menino sorri ———
    L = ambiente(AMB.dia, AMB.tarde, 0.3);
    const xa = EX + 7.4, xi = xa + 0.95;
    camAt([xa + 0.45, 1.4, 4.9], [xa + 0.45, 1.15, 0], 42);
    pos('abraao', xa, 0, 0); pos('isaque', xi, 0, 0.15);
    const respira = t < 28.21, aponta = t >= 28.64;
    pessoa('abraao', xa, 0, { e: respira ? 'sereno' : fala(t, 28.21, 29.3, 'falaSereno', 'sereno'), blink: false, look: aponta ? 0.3 : 0.7, cima: aponta ? 0.5 : 0, bob: respira ? -0.012 * Math.sin(Math.PI * ease(t, 27.0, 28.0)) : 0,
      ...(aponta ? { armL: lerp(0.3, 2.75, ease(t, 28.64, 28.95)), bendL: lerp(-0.3, 0.05, ease(t, 28.64, 28.95)) } : { armL: 0.3, bendL: -0.3 }), ...maoAte('abraao', 1, doCartao('isaque', 360, 510)), lean: 4, tochaL: !aponta }, L);
    pessoa('isaque', xi, 0.15, { e: t >= 29.28 ? 'happy' : 'neutral', blink: false, look: -0.8, cima: 0.6, lenha: true, ...LENHA_MAOS }, L);
    cards.abraao.m.renderOrder = 2;
  } else if (t < 33.32) {
    // ——— 11 · "chegando lá, ele monta o altar, arruma tudo": no alto do monte, Abraão põe a última pedra; Isaque põe a lenha em cima ———
    L = ambiente(AMB.azul);
    camAt([AX - 0.05, 1.3, AZ + 6.3], [AX - 0.05, 0.95, AZ], 42);
    ALT.pedras[10].visible = t >= 31.55; ALT.lenha.visible = t >= 32.5;
    // Abraão chega com a pedra e a assenta
    const chega = ease(t, 30.24, 31.0), xa = lerp(AX - 0.88, AX - 0.75, chega);
    pos('abraao', xa, 0, AZ + 0.45);
    const desce = ease(t, 31.0, 31.55), alvoA = V3(AX - 0.18, lerp(1.05, 0.78, desce), AZ + 0.3);
    const pa = t < 31.55 ? { pedraMao: true, ...maoAte('abraao', -1, alvoA.clone().add(V3(-0.17, 0, 0))), ...maoAte('abraao', 1, alvoA.clone().add(V3(0.17, 0, 0))), lean: 8 * desce } : { ...SOLTO };
    pessoa('abraao', xa, AZ + 0.45, { e: 'focus', blink: false, look: 0.7, ...pa, ...(chega > 0 && chega < 1 ? passo(t, 7) : {}) }, L);
    // Isaque vem com a lenha e a deposita sobre o altar
    const vem = ease(t, 30.4, 31.6), xi = lerp(AX + 0.9, AX + 0.7, vem);
    pos('isaque', xi, 0, AZ + 0.5);
    const poe = ease(t, 32.0, 32.5), alvoI = V3(AX + 0.25, lerp(0.95, 0.78, poe), AZ + 0.35);
    const pi = t < 32.5 ? (t < 32.0 ? { lenha: true, ...LENHA_MAOS } : { lenha: true, ...maoAte('isaque', -1, alvoI.clone().add(V3(-0.12, 0, 0))), ...maoAte('isaque', 1, alvoI.clone().add(V3(0.12, 0, 0))) }) : { ...SOLTO };
    pessoa('isaque', xi, AZ + 0.5, { e: 'happy', blink: B(5), look: -0.8, lean: -6 * poe, ...pi, ...(vem > 0 && vem < 1 ? passo(t, 9, 1) : {}) }, L);
  } else if (t < 35.84) {
    // ——— 12 · "amarra Isaque e quando levanta…": NADA de amarra ou faca. Isaque sentado tranquilo na pedra ao lado do altar;
    //     Abraão de olhos fechados, mão no peito, coração apertado; depois ergue o rosto para o céu, de mãos postas ———
    L = ambiente(AMB.azul);
    camMove(t, 33.32, 35.84, [AX + 0.15, 1.45, AZ + 7.0], [AX + 0.15, 1.5, AZ + 6.4], [AX + 0.15, 1.15, AZ], [AX + 0.15, 1.2, AZ], 42);
    pessoa('isaque', AX + 0.98, AZ + 0.47, { e: 'sereno', blink: false, look: -1, cima: 0.4, sentado: true, ...MAOS }, L);
    const ergue = t >= 34.68;
    pessoa('abraao', AX - 0.62, AZ + 1.3, { e: 'sad', blink: true, look: 0, cima: ergue ? 0.8 * ease(t, 34.68, 35.1) : 0, ...(ergue ? (() => { const k = ease(t, 34.68, 35.15); return { armL: lerp(PEITO_E.armL, 2.75, k), bendL: lerp(PEITO_E.bendL, -0.55, k), armR: lerp(PEITO.armR, 2.75, k), bendR: lerp(PEITO.bendR, -0.55, k) }; })() : { ...PEITO, ...PEITO_E }), lagrima: 0.8, aceno: ergue ? -10 * ease(t, 34.68, 35.1) : 6 }, L);
  } else if (t < 38.88) {
    // ——— 13 · "o céu grita chamando o nome dele pra parar na hora": a luz do anjo — silhueta de luz sem rosto — aparece sobre a pedra
    //     e ergue a mão aberta; Abraão olha para ela, espantado; Isaque, sentado, olha também ———
    L = ambiente(AMB.azul);
    camAt([MX - 0.25, 1.2, AZ + 9.8], [MX - 0.25, 1.4, AZ - 0.5], 42);
    const ap = ease(t, 36.5, 37.2); ROCHA_ANJO.visible = true;
    glow(MX - 1.7, 2.2, -2.3, 3.6, 0.45 * ap);
    pessoa('anjo', MX - 1.7, -2.0, { look: 0, armL: 0.35, bendL: -0.3, armR: 2.35, bendR: 0.55, palma: true }, '#ffffff', 0.62, ap);
    cards.anjo.m.renderOrder = 3;
    const ve = t >= 37.0;
    pessoa('abraao', AX - 0.45, AZ + 1.2, { e: ve ? 'surprised' : 'sad', blink: !ve, look: ve ? -0.8 : 0, cima: 0.7, ...(ve ? { ...PEITO, armL: 0.3, bendL: -0.3 } : ORA), lagrima: ve ? 0 : 0.8 }, L);
    pessoa('isaque', AX + 0.98, AZ + 0.47, { e: ve ? 'surprised' : 'neutral', blink: false, look: -1, cima: 0.5, sentado: true, ...MAOS }, L);
  } else if (t < 41.4) {
    // ——— 14 · abraço: Isaque corre para os braços do pai, que se ajoelha e o abraça, aliviado e feliz; depois Abraão olha para o lado ———
    L = ambiente(AMB.azul);
    const xa = AX - 0.5, za = AZ + 1.2;
    camAt([xa + 0.3, 1.25, za + 4.6], [xa + 0.3, 1.0, za], 40);
    const corre = ease(t, 38.88, 39.5), xi = lerp(xa + 0.95, xa + 0.4, corre), junto = corre >= 1;
    pos('abraao', xa, 0, za); pos('isaque', xi, 0, za + 0.12);
    const olha = t >= 40.52;
    pessoa('abraao', xa, za, { e: olha ? (t >= 40.9 ? 'surprised' : 'happy') : 'happy', blink: !olha && junto, look: olha ? 1 : 0.6, lean: 10 * ease(t, 38.9, 39.5), lagrima: olha ? 0 : 0.8,
      ...(junto ? { ...maoAte('abraao', -1, doCartao('isaque', 200, 500)), ...maoAte('abraao', 1, doCartao('isaque', 440, 500)) } : ABRE) }, L);
    pessoa('isaque', xi, za + 0.12, { e: 'happy', blink: junto, look: -0.6, cima: 0.3, ...(junto ? { ...maoAte('isaque', -1, doCartao('abraao', 330, 560)), armR: 0.3, bendR: -0.3 } : { armL: 1.4, bendL: -0.4, armR: 1.4, bendR: -0.4, ...passo(t, 12) }) }, L);
    cards.isaque.m.renderOrder = 2;
  } else if (t < 44.03) {
    // ——— 15 · "e vê um carneiro preso no mato pelos chifres": o carneiro, com os chifres enroscados no mato, puxando a cabeça ———
    L = ambiente(AMB.azul);
    const cx = MATO.position.x - 0.45, cz = MATO.position.z;
    carneiro(t, MATO.position.x + 1.05, cz + 0.25, 0.3);
    const mx = MATO.position.x + 0.5;
    if (t < 42.96) camMove(t, 41.4, 42.96, [mx, 1.3, cz + 6.2], [mx, 1.25, cz + 5.6], [mx, 0.6, cz], [mx, 0.6, cz], 40);
    else camMove(t, 42.96, 44.03, [mx, 1.25, cz + 5.6], [mx - 0.1, 1.15, cz + 4.3], [mx, 0.6, cz], [mx - 0.1, 0.7, cz], 40);
  } else if (t < 46.12) {
    // ——— 16 · "e oferece o carneiro no lugar de Isaque": o altar com fogo, a fumaça subindo; pai e filho lado a lado, de mãos postas, felizes ———
    L = ambiente(AMB.azul, AMB.tarde, 0.2);
    if (t < 45.15) {
      // ~1 s: Abraão leva o carneiro por uma corda até o altar (nada de abate); Isaque espera ao lado do altar, feliz
      ALT.lenha.visible = true;
      camAt([AX + 1.1, 1.3, AZ + 6.6], [AX + 1.1, 1.0, AZ], 52);
      const k = ease(t, 44.03, 45.15), xa = lerp(AX + 1.05, AX + 0.8, k), xc = lerp(AX + 2.45, AX + 2.2, k);
      carneiro(t, xc, AZ + 0.35, 0, 0);
      CARN.pernas.forEach((p, i) => p.rotation.z = Math.sin(t * 9 + (i % 2) * Math.PI) * 0.35);
      pos('abraao', xa, 0, AZ + 0.65);
      const P = V3(xa + 0.38, 0.9, AZ + 0.65), cab = CARN.H.getWorldPosition(new THREE.Vector3());
      corda(P, cab.clone().add(V3(0.0, -0.08, 0.05)));
      pessoa('abraao', xa, AZ + 0.65, { e: 'happy', blink: false, look: 0.8, armL: 0.3, bendL: -0.3, ...maoAte('abraao', 1, P), ...passo(t, 6) }, L);
      pessoa('isaque', AX - 0.05, AZ + 0.8, { e: 'happy', blink: B(5), look: 1, ...ORA }, L);
    } else {
    camAt([AX, 1.35, AZ + 6.4], [AX, 1.15, AZ], 42);
    fogoAltar(t, ease(t, 45.15, 45.9));
    pessoa('abraao', AX - 0.8, AZ + 0.6, { e: 'sereno', blink: false, look: 0.5, ...ORA }, L);
    pessoa('isaque', AX + 0.8, AZ + 0.6, { e: 'happy', blink: B(5), look: -0.6, ...ORA }, L);
    }
  } else if (t < 49.08) {
    // ——— 17 · "chamando aquele lugar de 'o Senhor provê'": braços abertos para o céu, felizes; luz suave do alto; fumaça subindo atrás ———
    L = ambiente(AMB.azul, AMB.tarde, 0.3);
    camMove(t, 46.12, 49.08, [AX - 0.2, 0.95, AZ + 6.4], [AX - 0.2, 1.0, AZ + 5.9], [AX - 0.2, 1.55, AZ], [AX - 0.2, 1.6, AZ], 42);
    fogoAltar(t, 1);
    const luz = ease(t, 46.5, 47.6);
    glow(AX - 0.2, 5.2, AZ - 4, 6, 0.4 * luz);
    pessoa('abraao', AX - 0.75, AZ + 0.9, { e: 'happy', blink: false, look: 0, cima: 0.8, ...(t >= 46.3 ? { armL: lerp(0.3, 2.2, ease(t, 46.3, 46.8)), bendL: -0.2, armR: lerp(0.3, 2.2, ease(t, 46.3, 46.8)), bendR: -0.2 } : ORA) }, L);
    pessoa('isaque', AX + 0.45, AZ + 1.0, { e: 'happy', blink: false, look: -0.3, cima: 0.8, ...(t >= 46.5 ? { armL: lerp(0.3, 2.2, ease(t, 46.5, 47.0)), bendL: -0.2, armR: lerp(0.3, 2.2, ease(t, 46.5, 47.0)), bendR: -0.2 } : ORA) }, L);
  } else if (t < 52.12) {
    // ——— 18 · "e eles descem juntos, como quem voltou de um abismo": descendo a encosta de mãos dadas, ao pôr do sol ———
    L = ambiente(AMB.tarde, AMB.crepusc, ease(t, 49.08, 52.1) * 0.4);
    const k = t - 49.08, xa = DX - 3.2 + k * 0.75, xi = xa + 0.72;
    const cxp = DX - 2.6 + k * 0.5;
    camAt([cxp, hD(cxp) + 1.5, 5.6], [cxp, hD(cxp) + 1.0, 0], 42);
    pos('abraao', xa, hD(xa), 0); pos('isaque', xi, hD(xi), 0.15);
    const M = V3((xa + xi) / 2 + 0.05, hD((xa + xi) / 2) + 0.72, 0.1);
    pessoa('abraao', xa, 0, { e: 'happy', blink: B(2), look: 0.7, ...CAJ, ...maoAte('abraao', 1, M), ...passo(t, 6) }, L, hD(xa));
    pessoa('isaque', xi, 0.15, { e: 'happy', blink: B(5), look: -0.7, cima: 0.4, armR: 0.3, bendR: -0.3, ...maoAte('isaque', -1, M), ...passo(t, 7, 1.2) }, L, hD(xi));
  } else {
    // ——— 19 · "com a sensação de que tem momentos que mudam a gente por dentro pra sempre": anoitecendo, as estrelas acendem devagar;
    //     Abraão com a mão no peito, sorrindo de olhos fechados; Isaque abraçado à cintura do pai, olhando para ele ———
    L = ambiente(AMB.crepusc, AMB.noite, ease(t, 52.2, 56.0) * 0.8);
    ESTRELAS.material.opacity = 0.85 * ease(t, 52.6, 55.4);
    const xa = DX + 0.6, xi = xa + 0.55;
    camMove(t, 52.12, 56.32, [xa + 0.3, hD(xa + 0.3) + 1.35, 4.2], [xa + 0.3, hD(xa + 0.3) + 1.5, 5.0], [xa + 0.3, hD(xa) + 1.3, 0], [xa + 0.3, hD(xa) + 1.45, 0], 42);
    pos('abraao', xa, hD(xa), 0); pos('isaque', xi, hD(xi), 0.12);
    pessoa('abraao', xa, 0, { e: t >= 52.8 ? 'sereno' : 'happy', blink: false, look: 0.4, ...PEITO, armL: 0.3, bendL: -0.3 }, L, hD(xa));
    pessoa('isaque', xi, 0.12, { e: 'happy', blink: false, look: -0.8, cima: 0.6, ...maoAte('isaque', -1, doCartao('abraao', 380, 640)), armR: 0.3, bendR: -0.3 }, L, hD(xi));
    cards.isaque.m.renderOrder = 2;
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position); ESTRELAS.position.copy(cam.position);
  R.render(scene, cam);
}

// ——— o burrinho (3D toon, de frente para +x), com o feixe de lenha no lombo ———
function animal() {
  const G = new THREE.Group(); scene.add(G);
  const T = { rx: 0.62, ry: 0.32, rz: 0.29, legH: 0.6, legR: 0.08, cor: '#8e8a96', claro: '#e2dee6', escuro: '#4a4452' };
  const cor = toon(T.cor), claro = toon(T.claro), escuro = toon(T.escuro);
  const by = T.legH + T.ry * 0.75;
  const corpo = new THREE.Group(); corpo.position.y = by; G.add(corpo);
  add(corpo, new THREE.Mesh(esfera(1, 22, 14), cor), 0, 0, 0, 0.04).scale.set(T.rx, T.ry, T.rz);
  add(corpo, new THREE.Mesh(esfera(1, 18, 10), claro), 0, -T.ry * 0.35, 0, 0).scale.set(T.rx * 0.85, T.ry * 0.7, T.rz * 0.92);
  add(corpo, new THREE.Mesh(box(0.62, 0.05, 0.64), toon('#c0402a')), -0.02, T.ry * 0.92, 0, 0.02);
  feixeLenha(corpo, -0.02, T.ry * 0.92 + 0.1, 0, 0.85);
  const pernas = [];
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const p = new THREE.Group(); p.position.set(sx * T.rx * 0.6, T.legH + 0.05, sz * T.rz * 0.55); G.add(p);
    add(p, new THREE.Mesh(cil(T.legR, T.legR * 0.9, T.legH, 10), cor), 0, -T.legH / 2, 0, 0.025);
    add(p, new THREE.Mesh(cil(T.legR * 1.15, T.legR * 1.2, 0.08, 10), escuro), 0, -T.legH + 0.04, 0, 0.02);
    pernas.push({ p, fase: (sx > 0) === (sz > 0) ? 0 : Math.PI });
  }
  const rabo = new THREE.Group(); rabo.position.set(-T.rx * 0.95, by + T.ry * 0.3, 0); G.add(rabo);
  add(rabo, new THREE.Mesh(cil(0.025, 0.03, 0.55, 6), cor), 0, -0.28, 0, 0.015); add(rabo, new THREE.Mesh(esfera(0.07, 8, 6), escuro), 0, -0.56, 0, 0.015).scale.y = 1.6; rabo.rotation.z = -0.25;
  const Hd = new THREE.Group(); Hd.position.set(T.rx * 0.78, by + T.ry * 0.35, 0); G.add(Hd);
  const olho = (x, y, z, r) => { add(Hd, new THREE.Mesh(esfera(r, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffffff' })), x, y, z, 0.012);
    add(Hd, new THREE.Mesh(esfera(r * 0.6, 10, 8), new THREE.MeshBasicMaterial({ color: INK })), x + r * 0.35, y, z + Math.sign(z) * r * 0.45, 0); };
  const pes = add(Hd, new THREE.Mesh(cil(0.14, 0.18, 0.62, 10), cor), 0.12, 0.22, 0, 0.025); pes.rotation.z = -0.6;
  add(Hd, new THREE.Mesh(box(0.5, 0.1, 0.06), escuro), 0.1, 0.42, 0, 0).rotation.z = -0.6;
  add(Hd, new THREE.Mesh(esfera(1, 16, 12), cor), 0.38, 0.5, 0, 0.03).scale.set(0.3, 0.2, 0.18);
  add(Hd, new THREE.Mesh(esfera(1, 14, 10), claro), 0.62, 0.43, 0, 0.025).scale.set(0.16, 0.14, 0.15);
  for (const s of [-1, 1]) { const o = add(Hd, new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.42, 8), cor), 0.3, 0.84, s * 0.1, 0.02); o.rotation.set(s * 0.35, 0, 0.25); o.scale.z = 0.6; }
  for (const s of [-1, 1]) olho(0.42, 0.58, s * 0.14, 0.055);
  return { G, H: Hd, pernas, rabo, corpo };
}
const BURRO = animal();
function burro(t, x, z) {
  BURRO.G.visible = true; BURRO.G.position.set(x, 0, z); BURRO.G.rotation.set(0, 0, 0);
  const walk = t * 7;
  BURRO.pernas.forEach(({ p, fase }) => p.rotation.z = Math.sin(walk + fase) * 0.45);
  BURRO.corpo.position.y = 0.6 + 0.32 * 0.75 + Math.abs(Math.sin(walk)) * 0.02;
  BURRO.H.rotation.set(0, 0, Math.sin(walk * 2) * 0.05);
  BURRO.rabo.rotation.x = Math.sin(t * 2.2 + x) * 0.3;
}

window.DUR = DUR;
window.render = (t) => { BURRO.G.visible = false; render(t); };
render(0);
window.READY = true;
