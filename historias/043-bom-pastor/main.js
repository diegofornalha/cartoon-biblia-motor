// 043 · Jesus, o Bom Pastor — estilo Cartoon 3D. Sem texto, letras ou números. Deus só como luz (glow quente acima, contra o céu).
// "Dou a vida pelas ovelhas" com delicadeza: só uma cruz vazia em silhueta, bem longe, no pôr do sol, e depois o sol nascendo atrás dela.
// O lobo só se aproxima e vai embora; o pastor fica na frente. Sem pisca-pisca. Linha do tempo = narração (040_jesus-bom-pastor.mp3, 57,28 s).
// Lugares: o campo do pastor (x = 0), o campo do mercenário (x = -200), o aprisco (x = 200) e o morro da cruz ao longe (x = -400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 57.3;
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
scene.fog = new THREE.Fog('#dfeef0', 60, 260);
const cam = new THREE.PerspectiveCamera(42, W / H, 0.05, 900); scene.add(cam);
const grad3 = (() => { const d = new Uint8Array([95, 95, 95, 255, 175, 175, 175, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const TOONS = [];
const toon = (color, extra = {}) => { const m = new THREE.MeshToonMaterial({ color, gradientMap: grad3, ...extra }); TOONS.push([m, m.color.clone()]); return m; };
const _tc = new THREE.Color();
function tingir(k, cor = '#5a5a90') { _tc.set(mixc('#ffffff', cor, k)); for (const [m, c] of TOONS) m.color.copy(c).multiply(_tc); }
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
const nuvem = r => new THREE.IcosahedronGeometry(r, 1);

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
for (let i = 0; i < 25; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, -200, 200, 400, -400][i % 5];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 5 | 0) - 2) * 45 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}
const ESTRELAS = new THREE.Group(); scene.add(ESTRELAS);
const ESTR_MAT = new THREE.MeshBasicMaterial({ color: '#fff8e0', fog: false, transparent: true, opacity: 0 });
for (let i = 0; i < 60; i++) add(ESTRELAS, new THREE.Mesh(new THREE.CircleGeometry(0.35 + rnd(i * 3) * 0.35, 6), ESTR_MAT), (rnd(i) - 0.5) * 220, 30 + rnd(i * 7) * 60, -140 - rnd(i * 5) * 20, 0);
// o sol (pôr do sol e nascer, no morro da cruz)
const SOL = add(scene, new THREE.Mesh(new THREE.CircleGeometry(5, 40), new THREE.MeshBasicMaterial({ color: '#ffe4a0', fog: false })), 0, 0, 0, 0);

const graTx = (cor, rep) => textura(cor, g => { for (let i = 0; i < 1100; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,250,190' : '60,110,40'},${.08 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraTx = textura('#d2c2a2', g => { g.strokeStyle = 'rgba(110,90,66,.5)'; g.lineWidth = 6; for (let r = 0; r < 6; r++) { g.beginPath(); g.moveTo(0, r * 86); g.lineTo(512, r * 86); g.stroke(); for (let c = 0; c < 4; c++) { const x = c * 128 + (r % 2) * 64 + rnd(r * 7 + c) * 30; g.beginPath(); g.moveTo(x, r * 86); g.lineTo(x, r * 86 + 86); g.stroke(); } } }, 1);
const pedraMat = [toon('#b8a68a'), toon('#a8967a'), toon('#c4b496'), toon('#9c8c74')];
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1, cores = ['#5a8a3a', '#4a7a34', '#6a9a4a']) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(cores[k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function oliveira(x, z, s = 1) {
  add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, 0.8 * s, z, 0.025).rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), x + dx * s, dy * s, z, 0.03).scale.set(1.2, 0.8, 1);
}
function flores(cx, cz, n, w, d, seed = 0) { for (let i = 0; i < n; i++) { const x = cx + (rnd(i * 3 + seed) - 0.5) * w, z = cz + (rnd(i * 7 + seed) - 0.5) * d; add(scene, new THREE.Mesh(esfera(0.05, 6, 5), toon(['#ffffff', '#f2d040', '#e88aa8', '#b8a0e8'][i % 4])), x, 0.06, z, 0); } }
function morros(cx, z0, n, cores, rmin = 12, rv = 8) { for (let i = 0; i < n; i++) { const x = -90 + i * (180 / n), r = rmin + rnd(i * 4 + cx) * rv; add(scene, new THREE.Mesh(esfera(r, 20, 10), toon(cores[i % cores.length])), cx + x, -r * 0.55, z0 - rnd(i + cx) * 14, 0.06).scale.set(1.5, 0.9, 1); } }

// ——— O CAMPO DO PASTOR (x = 0): pasto verde, morrinhos, oliveiras, flores ———
const PX = 0;
{
  add(scene, new THREE.Mesh(box(200, 0.06, 240), toon('#ffffff', { map: graTx('#8cc460', 60) })), PX, 0, -40, 0);
  for (let i = 0; i < 14; i++) oliveira(PX - 30 + i * 4.6 + rnd(i) * 2, -10 - rnd(i * 3) * 8, 0.9 + rnd(i * 5) * 0.4);
  for (let i = 0; i < 16; i++) arbusto(PX - 24 + i * 3 + rnd(i * 2) * 2, -6.5 - rnd(i) * 2, 0.6 + rnd(i * 4) * 0.3);
  for (let i = 0; i < 10; i++) rocha(PX - 16 + i * 3.6 + rnd(i) * 2, -5.5 - rnd(i * 9) * 1.5, 0.25 + rnd(i * 5) * 0.2, i, 0.6);
  flores(PX, -1, 90, 14, 10, 1);
  morros(PX, -45, 9, ['#7ab454', '#6aa44a', '#8abf5e']);
  morros(PX + 7, -80, 7, ['#9ac070', '#a8c880'], 20, 10);
}
// ——— O CAMPO DO MERCENÁRIO (x = -200): pasto mais seco, pedras, uma cerca baixa caída ———
const MX = -200;
{
  add(scene, new THREE.Mesh(box(200, 0.06, 240), toon('#ffffff', { map: graTx('#b4bc6a', 60) })), MX, 0, -40, 0);
  for (let i = 0; i < 12; i++) arbusto(MX - 22 + i * 4 + rnd(i * 2) * 2, -9 - rnd(i) * 3, 0.7 + rnd(i * 4) * 0.3, ['#8a9a4a', '#7a8a40', '#9aa858']);
  for (let i = 0; i < 12; i++) rocha(MX - 18 + i * 3.4 + rnd(i) * 2, -4.5 - rnd(i * 9) * 3, 0.25 + rnd(i * 5) * 0.3, i, 0.6);
  for (let i = 0; i < 7; i++) oliveira(MX - 22 + i * 7 + rnd(i) * 3, -14 - rnd(i * 5) * 4, 1.0);
  // o morro por onde o lobo desce (à direita, ao fundo) e por onde o mercenário foge (à esquerda, ao fundo)
  morros(MX, -40, 9, ['#a8b064', '#9aa258', '#b4b870']);
}
// ——— O APRISCO (x = 200): muro baixo de pedra em roda, a abertura (a porta) virada para a câmera, espinheiro em cima ———
const AX = 200, AZ = -4.2, AR = 3.2, AH = 0.62, PORTA = 0.95;   // porta = meia-largura da abertura (ângulo pequeno em torno de +z)
{
  add(scene, new THREE.Mesh(box(200, 0.06, 240), toon('#ffffff', { map: graTx('#94c464', 60) })), AX, 0, -40, 0);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(AR - 0.2, 40), toon('#b8b47a')), AX, 0.035, AZ, 0).rotation.x = -Math.PI / 2;   // chão de terra batida dentro
  const muro = toon('#ffffff', { map: pedraTx });
  const a0 = Math.asin(PORTA / AR) + 0.06, n = 34;
  for (let i = 0; i < n; i++) {
    const a = a0 + (Math.PI * 2 - 2 * a0) * (i + 0.5) / n, seg = (Math.PI * 2 - 2 * a0) * AR / n + 0.06;
    const m = add(scene, new THREE.Mesh(box(seg, AH, 0.42), muro), AX + Math.sin(a) * AR, AH / 2, AZ + Math.cos(a) * AR, 0.02); m.rotation.y = a;
    if (i % 2 === 0) add(scene, new THREE.Mesh(esfera(0.2, 8, 6), toon('#4a6a34')), AX + Math.sin(a) * AR, AH + 0.08, AZ + Math.cos(a) * AR, 0.015).scale.set(1.4, 0.6, 1);
  }
  for (const s of [-1, 1]) { const x = AX + s * (PORTA + 0.22), z = AZ + Math.sqrt(AR * AR - (PORTA + 0.22) ** 2);
    add(scene, new THREE.Mesh(cil(0.3, 0.34, AH + 0.5, 10), toon('#c8b896', { map: pedraTx })), x, (AH + 0.5) / 2, z, 0.025);
    add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.26, 0), pedraMat[2]), x, AH + 0.5 + 0.1, z, 0.02).scale.set(1.2, 0.6, 1.1); }
  for (let i = 0; i < 9; i++) rocha(AX - 12 + i * 3 + rnd(i) * 1.5, -10 - rnd(i * 9) * 3, 0.3 + rnd(i * 5) * 0.3, i, 0.6);
  for (let i = 0; i < 10; i++) arbusto(AX - 14 + i * 3.4 + rnd(i * 2) * 2, -9.5 - rnd(i) * 2, 0.7);
  oliveira(AX - 5.6, -6.5, 1.1); oliveira(AX + 11.5, -12, 1.2); oliveira(AX - 9, -11, 1.0);
  flores(AX + 6, -6, 60, 10, 8, 5);
  morros(AX, -45, 9, ['#7ab454', '#6aa44a', '#8abf5e']);
}
const PORTA_Z = AZ + Math.sqrt(AR * AR - PORTA * PORTA);   // z da linha do muro na porta
// ——— O MORRO DA CRUZ, longe (x = -400): só a cruz vazia em silhueta no alto, contra o céu ———
const CRX = -400, CRZ = -62, CRH = 11;
{
  add(scene, new THREE.Mesh(box(200, 0.06, 240), toon('#ffffff', { map: graTx('#8cbc60', 60) })), CRX, 0, -40, 0);
  const monte = add(scene, new THREE.Mesh(esfera(30, 40, 20), toon('#7a9a5a')), CRX - 8, -30 + CRH + 0.0, CRZ, 0.0); monte.scale.set(1.7, 1, 0.9);
  morros(CRX, -40, 8, ['#7ab454', '#6aa44a']);
  const sil = new THREE.MeshBasicMaterial({ color: '#2a2030', fog: false });
  add(scene, new THREE.Mesh(box(0.42, 5.2, 0.42), sil), CRX - 8, CRH + 2.4, CRZ + 2, 0);
  add(scene, new THREE.Mesh(box(3.0, 0.38, 0.38), sil), CRX - 8, CRH + 3.6, CRZ + 2, 0);
  for (let i = 0; i < 10; i++) arbusto(CRX - 8 + i * 1.8, -3 - rnd(i) * 3, 0.7);
  for (let i = 0; i < 6; i++) rocha(CRX - 6 + i * 2.6, -5 - rnd(i * 3) * 2, 0.3 + rnd(i) * 0.3, i, 0.6);
  flores(CRX, -1.5, 40, 8, 4, 9);
}

// ——— ovelhas (3D toon, de frente para +x): lã em nuvem, cara escura com orelhas de lado, olhos grandes, patinhas escuras ———
const SOMBRA_MAT = new THREE.MeshBasicMaterial({ color: '#1a1420', transparent: true, opacity: 0.22, depthWrite: false });
function ovelha(la = '#fbf8f0', cara = '#3a3036', manchas = null) {
  const G = new THREE.Group(); scene.add(G);
  const L = toon(la), C = toon(cara), M = manchas ? toon(manchas) : null;
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), SOMBRA_MAT); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.1, 0.6, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  const tufos = [[0, .56, 0, .3], [-.24, .58, .1, .24], [.22, .6, -.08, .24], [-.08, .76, 0, .25], [.14, .74, .1, .22], [-.3, .54, -.1, .22], [.28, .55, .12, .2], [0, .52, -.16, .22], [-.04, .5, .16, .22]];
  tufos.forEach(([dx, dy, dz, r], i) => add(corpo, new THREE.Mesh(nuvem(r), M && (i === 2 || i === 5) ? M : L), dx, dy, dz, 0.018));
  const pernas = [];
  for (const [dx, dz] of [[-.22, .12], [-.22, -.12], [.22, .12], [.22, -.12]]) { const p = new THREE.Group(); p.position.set(dx, 0.38, dz); G.add(p);
    add(p, new THREE.Mesh(cil(.045, .04, .34, 7), C), 0, -0.17, 0, 0.012); add(p, new THREE.Mesh(cil(.05, .055, .06, 8), toon('#1e1820')), 0, -0.34, 0, 0.008); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.36, 0.74, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.15, 14, 10), C), 0.08, 0, 0, 0.014).scale.set(1.25, 1.05, .95);
  add(Hd, new THREE.Mesh(nuvem(.11), L), -0.02, 0.14, 0, 0.012);   // topete de lã
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 10, 8), C), 0.0, 0.04, s * 0.19, 0.012); o.scale.set(0.05, 0.035, 0.11); o.rotation.x = s * 0.35;
    add(Hd, new THREE.Mesh(esfera(.048, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.16, 0.04, s * 0.085, 0.008);
    add(Hd, new THREE.Mesh(esfera(.028, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.195, 0.04, s * 0.1, 0);
    add(Hd, new THREE.Mesh(esfera(.009, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.215, 0.055, s * 0.105, 0);
  }
  add(Hd, new THREE.Mesh(esfera(.03, 8, 6), toon('#d89a9a')), 0.255, -0.06, 0, 0).scale.set(0.6, 0.5, 1.4);   // focinho rosado
  const rabo = add(G, new THREE.Mesh(nuvem(.08), L), -0.4, 0.62, 0, 0.01);
  return { G, H: Hd, pernas, corpo, rabo, sombra };
}
// pose: walk = fase do passo (ou null), cab = pastando (0..1), vira = cabeça de lado (rad), s = escala, deitada (0..1)
function bicho(a, x, z, ry, t, q = {}) {
  const { walk = null, cab = 0, vira = 0, s = 1, deitada = 0, treme = 0 } = q;
  a.G.visible = true; a.G.position.set(x + treme * 0.012 * Math.sin(t * 40 + x), 0, z); a.G.rotation.set(0, ry, 0); a.G.scale.setScalar(s);
  const pul = walk === null ? 0 : Math.abs(Math.sin(walk)) * 0.03;
  a.pernas.forEach((p, i) => { p.rotation.z = walk === null ? 0 : Math.sin(walk + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.5; p.visible = deitada < 0.5; });
  const dy = -0.3 * deitada;
  a.corpo.position.y = dy + pul;
  a.H.position.set(0.36, 0.74 + dy * 0.9 + pul - 0.18 * cab, 0);
  a.H.rotation.set(0, vira, -0.9 * cab + (walk === null ? Math.sin(t * 1.3 + x * 3) * 0.05 : Math.sin(walk * 2) * 0.05));
  a.rabo.position.y = 0.62 + dy + Math.sin(t * 7 + x) * 0.015;
}
const OV = [
  ...['#fbf8f0', '#f6f0e2', '#fffaf2', '#f2ead8', '#fbf6ea', '#f6f0e2', '#fffaf2', '#f2ead8', '#fbf8f0', '#f6f0e2'].map(c => ovelha(c)),
  // as "outras ovelhas", de fora: marrom, preta, malhada, caramelo
  ovelha('#b8885a', '#3a2a22'), ovelha('#5a525e', '#221c24'), ovelha('#fbf6ea', '#3a3036', '#6a5a50'), ovelha('#d8b888', '#3a3036'), ovelha('#8a6a4a', '#2a2026'), ovelha('#f2ead8', '#4a3a30', '#b8885a'),
];
const OUTRAS = OV.slice(10);
// o lobo (3D toon, de frente para +x): cinza, focinho comprido, orelhas pontudas, rabo peludo; olhar desconfiado mas simpático, sem dentes
const LOBO = (() => {
  const G = new THREE.Group(); scene.add(G);
  const cinza = toon('#8a8c9e'), claro = toon('#dcdae4'), esc = toon('#3a3846');
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.6, 20), SOMBRA_MAT); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.2, 0.5, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  add(corpo, new THREE.Mesh(esfera(1, 20, 14), cinza), 0, 0.66, 0, 0.03).scale.set(0.52, 0.25, 0.22);
  add(corpo, new THREE.Mesh(esfera(1, 16, 10), claro), 0.04, 0.58, 0, 0).scale.set(0.42, 0.16, 0.2);
  add(corpo, new THREE.Mesh(esfera(1, 16, 12), cinza), 0.36, 0.74, 0, 0.025).scale.set(0.24, 0.24, 0.21);   // peito
  add(corpo, new THREE.Mesh(esfera(1, 14, 10), claro), 0.48, 0.66, 0, 0.015).scale.set(0.12, 0.16, 0.15);   // gola clara
  const pernas = [];
  for (const [dx, dz] of [[-.32, .1], [-.32, -.1], [.3, .1], [.3, -.1]]) { const p = new THREE.Group(); p.position.set(dx, 0.58, dz); G.add(p);
    add(p, new THREE.Mesh(cil(.055, .045, .54, 8), cinza), 0, -0.27, 0, 0.012); add(p, new THREE.Mesh(esfera(.065, 8, 6), esc), 0.03, -0.54, 0, 0.008).scale.set(1.3, 0.6, 1); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.56, 0.9, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.19, 16, 12), cinza), 0, 0, 0, 0.016).scale.set(1.05, 0.95, 1);
  const foc = add(Hd, new THREE.Mesh(cil(0.07, 0.12, 0.28, 12), claro), 0.2, -0.05, 0, 0.012); foc.rotation.z = -Math.PI / 2;
  add(Hd, new THREE.Mesh(esfera(.045, 8, 6), esc), 0.35, -0.035, 0, 0.008);   // nariz
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 8), cinza), -0.04, 0.2, s * 0.1, 0.012); o.rotation.x = s * 0.25;
    const oi = add(Hd, new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.13, 6), toon('#d8a0a8')), -0.01, 0.19, s * 0.115, 0); oi.rotation.x = s * 0.25;
    add(Hd, new THREE.Mesh(esfera(.042, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff6d0' })), 0.13, 0.06, s * 0.095, 0.008);
    add(Hd, new THREE.Mesh(esfera(.024, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.16, 0.055, s * 0.105, 0);
    const sob = add(Hd, new THREE.Mesh(box(0.1, 0.022, 0.03), esc), 0.13, 0.115, s * 0.1, 0); sob.rotation.z = -0.35;   // sobrancelha franzida (desconfiado)
  }
  const rabo = new THREE.Group(); rabo.position.set(-0.48, 0.74, 0); G.add(rabo);
  const pts = [V3(0, 0, 0), V3(-0.18, -0.08, 0), V3(-0.34, -0.2, 0), V3(-0.44, -0.34, 0)];
  add(rabo, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.085, 10, false), cinza), 0, 0, 0, 0.015);
  add(rabo, new THREE.Mesh(esfera(.1, 10, 8), claro), -0.44, -0.36, 0, 0.012).scale.set(0.9, 1.2, 0.9);
  return { G, H: Hd, pernas, corpo, rabo };
})();
// lobo: walk = fase do passo, baixo = agachado espreitando (0..1), recua = orelhas para trás e cabeça baixa
function lobo(x, z, ry, t, q = {}) {
  const { walk = null, baixo = 0, recua = 0 } = q;
  LOBO.G.visible = true; LOBO.G.position.set(x, 0, z); LOBO.G.rotation.set(0, ry, 0);
  LOBO.pernas.forEach((p, i) => p.rotation.z = walk === null ? 0 : Math.sin(walk + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.45);
  LOBO.corpo.position.y = -0.08 * baixo + (walk === null ? 0 : Math.abs(Math.sin(walk)) * 0.02);
  LOBO.H.position.set(0.56, 0.9 - 0.16 * baixo - 0.08 * recua, 0);
  LOBO.H.rotation.set(0, 0, -0.25 * baixo - 0.2 * recua);
  LOBO.rabo.rotation.z = -0.3 * recua + Math.sin(t * 3) * 0.08;
}

const GLOWS = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 200, 120))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
// a luz do Pai: um facho quente que desce do céu (plano com degradê aditivo), só contra o céu
const FACHO = (() => { const c = canvas(128, 512), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, 'rgba(255,236,180,0.9)'); gr.addColorStop(1, 'rgba(255,236,180,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 512); const g2 = g.createLinearGradient(0, 0, 128, 0); g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(0.5, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(0,0,0,1)');
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = g2; g.fillRect(0, 0, 128, 512);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(c)); scene.add(m); return m; })();
function facho(x, y, z, w, h, o) { FACHO.visible = true; FACHO.position.set(x, y, z); FACHO.quaternion.copy(cam.quaternion); FACHO.scale.set(w, h, 1); FACHO.material.opacity = o; }

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', faixa: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  merc: { pele: '#d6a67e', manto: '#8a6a4a', faixa: '#5a3a22', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', capuz: '#a8a070' },
};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = 2, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
function pessoa(k, x, z, p, luzc, y = 0) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z);
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
// ponto do mundo visto da câmera, levado ao plano do cartão (o que a lente vê alinhado): para a mão tocar o que está na frente ou atrás do cartão
function paraCartaoTela(k, Wp) { const m = cards[k].m, a = yawDe(m), nrm = V3(Math.sin(a), 0, Math.cos(a)), pl = new THREE.Plane().setFromNormalAndCoplanarPoint(nrm, m.position);
  const ray = new THREE.Ray(cam.position.clone(), Wp.clone().sub(cam.position).normalize()), hit = new THREE.Vector3(); return paraCartao(k, ray.intersectPlane(pl, hit) || Wp); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), u = 0.002 * m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / u, 1000 - (Wp.y - m.position.y) / u]; }
const passo = (t, f = 6, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
// [036] correr: braços balançando em oposição (±0,8), cotovelos dobrados, tronco inclinado; dir = -1 correndo para a esquerda
const corre = (t, ph = 0, dir = -1) => { const s = Math.sin(t * 13 + ph); return { walk: t * 13 + ph, bob: -Math.abs(s) * 0.03, lean: 12 * dir, armL: 0.35 + 0.8 * s, bendL: -1.1, armR: 0.35 - 0.8 * s, bendR: -1.1 }; };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const CAJ = { armL: 0.32, bendL: -0.55 };                      // a mão esquerda no cajado
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const PEITO = { ...ik(1, 322, 560) };
// [039] ik com o cartão inclinado: o alvo gira junto (pivô no pé, 300,975) antes do ik
function ikLean(side, u, v, leanDeg) { const a = -leanDeg * Math.PI / 180, dx = u - 300, dy = v - 975; return ik(side, 300 + dx * Math.cos(a) - dy * Math.sin(a), 975 + dx * Math.sin(a) + dy * Math.cos(a)); }
const PALMA_D = { armR: 1.15, bendR: -0.9 }, PALMA_E = { armL: 1.15, bendL: -0.9 };
const OFERTA = { armL: 1.45, bendL: -0.6, armR: 1.45, bendR: -0.6 };   // palmas abertas na altura do peito (ik perto do corpo vira "mão na cintura")   // as duas palmas abertas à frente do peito (entregar)
const ABRE = { armL: 1.25, bendL: -0.35, armR: 1.25, bendR: -0.35 };
const COLO = { armL: 0.6, bendL: -1.9, armR: 0.6, bendR: -1.9 };     // o cordeirinho no colo
const CHAMA = { ...ik(1, 335, 345) };                                  // a mão em concha à frente do queixo (chamando), cotovelo baixo
const APONTA = { armR: 2.0, bendR: -0.12 };                            // braço direito para fora e para o alto
const CIMA = { armR: 2.85, bendR: 0.0 };                              // a mão direita para o alto (o Pai)
const MEDO = { ...ik(-1, 250, 520), ...ik(1, 350, 520) };              // as duas mãos no peito, com medo
const BOCEJO = { armL: 2.6, bendL: -0.7, armR: 2.6, bendR: -0.7 };     // espreguiçando
// mistura de poses (braços) com ease: nada muda de pose por limiar
const KEYS = ['armL', 'bendL', 'armR', 'bendR'];
const BASE = { armL: 0.2, bendL: 0.12, armR: 0.2, bendR: 0.12 };
function mixa(A, B, k) { const o = {}; for (const q of KEYS) o[q] = lerp(A[q] ?? BASE[q], B[q] ?? BASE[q], k); return o; }
// sequência de poses: [[t, pose], ...] com transição de d segundos
function poses(t, seq, d = 0.35) { let cur = seq[0][1]; for (let i = 1; i < seq.length; i++) { const [ti, pi] = seq[i]; if (t >= ti) cur = mixa(cur, pi, ease(t, ti, ti + d)); } return { ...BASE, ...cur }; }
// fala: boca abrindo e fechando; e1 e e0 SEMPRE com os mesmos olhos (falaCalmo/calmo, falaFeliz/alegre, falaMedo/medo)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
const estrelas = o => { ESTRELAS.visible = o > 0; ESTR_MAT.opacity = 0.85 * o; ESTRELAS.position.set(cam.position.x, 0, cam.position.z); };

const AMB = {
  dia: { top: '#3a86d8', hor: '#cfeaf2', hs: '#ffffff', hg: '#6a8a50', hi: 2.2, kc: '#fff4e0', ki: 1.9, luz: '#ffffff', fog: '#d8ecf0', nuv: '#ffffff' },
  manha: { top: '#4a90e0', hor: '#f2f4dc', hs: '#fff8ec', hg: '#6a8a50', hi: 2.2, kc: '#ffe8c8', ki: 1.9, luz: '#fffaf2', fog: '#f0e8d8', nuv: '#fff6ea' },
  tarde: { top: '#4a74c8', hor: '#fad29a', hs: '#fff2e0', hg: '#7a7a50', hi: 2.2, kc: '#ffdcb0', ki: 1.9, luz: '#fff6ea', fog: '#f2d2a8', nuv: '#fff0dc' },
  por: { top: '#3a3a7a', hor: '#f4a070', hs: '#f8e0d0', hg: '#5a4a50', hi: 2.0, kc: '#ffb890', ki: 1.5, luz: '#fbeae0', fog: '#c08070', nuv: '#f0b0a0' },
  crepusc: { top: '#232a5e', hor: '#c87a70', hs: '#e8d4d4', hg: '#4a4050', hi: 1.85, kc: '#e8a890', ki: 1.2, luz: '#f2e2e0', fog: '#8a6070', nuv: '#a07888' },
  aurora: { top: '#5a7ac8', hor: '#ffd8a0', hs: '#fff4e4', hg: '#7a7a58', hi: 2.2, kc: '#ffd8a8', ki: 1.9, luz: '#fff6ea', fog: '#f4d8b8', nuv: '#fff2e2' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}

// o rebanho do pastor pastando (posições relativas); ry de frente para +x
const REBANHO = [[-1.5, -1.0, -0.5], [1.4, -1.2, 3.6], [-0.9, -2.4, 0.3], [2.3, -2.8, 3.3], [-2.4, -2.6, -0.2], [0.7, -3.6, 2.9], [-1.8, -4.4, 0.6], [3.0, -4.2, 3.4], [0.2, -5.2, -0.4], [-3.2, -4.0, 0.2]];
function pastando(t, cx, cz, n = 10, cab = 0.8) { for (let i = 0; i < n; i++) { const [x, z, ry] = REBANHO[i]; bicho(OV[i], cx + x, cz + z, ry, t, { cab: cab * (0.6 + 0.4 * Math.sin(t * 0.9 + i * 1.7)) }); } }

// ——— a trilha do plano 18 (35,68–37,20): reta em frente ao muro, de A até B; Jesus chega em B em 37,2 ———
const TR_A = [AX + 6.0, PORTA_Z + 1.0], TR_B = [AX + 1.0, PORTA_Z + 1.0];
const FILA = [OV[0], OUTRAS[0], OV[1], OUTRAS[1], OUTRAS[2], OV[2], OUTRAS[3], OV[3], OUTRAS[4], OV[4], OUTRAS[5]];
function TRILHA(t) { const dx = TR_B[0] - TR_A[0], dz = TR_B[1] - TR_A[1], len = Math.hypot(dx, dz), ux = dx / len, uz = dz / len;
  return [TR_A, TR_B, len - 0.4 - 1.1 * (37.2 - t), ux, uz, Math.atan2(-uz, ux)]; }   // Jesus para em AX+1.4 (inteiro no quadro)
// [040] verificação ponto a ponto: Jesus e cada ovelha da fila ficam a mais de AR + 0,6 do centro do aprisco, e o cartão a ≥0,9 m dos postes
{ const POSTES = [-1, 1].map(s => [AX + s * (PORTA + 0.22), AZ + Math.sqrt(AR * AR - (PORTA + 0.22) ** 2)]); let minM = 99, minP = 99;
  for (let t = 35.68; t <= 37.2; t += 0.01) { const [A, , sj, ux, uz] = TRILHA(t), pts = [[A[0] + ux * sj, A[1] + uz * sj]];
    POSTES.forEach(p => minP = Math.min(minP, Math.hypot(pts[0][0] - p[0], pts[0][1] - p[1])));
    FILA.forEach((o, i) => { const s = sj - 1.1 - 0.95 * i, lat = (i % 2 ? 0.3 : -0.3); pts.push([A[0] + ux * s - uz * lat, A[1] + uz * s + ux * lat]); });
    pts.forEach(([x, z]) => minM = Math.min(minM, Math.hypot(x - AX, z - AZ))); }
  window.CHECK_TRILHA = { minMuro: +minM.toFixed(3), limite: AR + 0.6, minPoste: +minP.toFixed(3) };
  if (minM <= AR + 0.6 || minP < 0.9) console.error('TRILHA ATRAVESSA O MURO', window.CHECK_TRILHA); }

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.scale.setScalar(1); }
  GLOWS.forEach(m => m.visible = false); _gi = 0; FACHO.visible = false;
  OV.forEach(o => o.G.visible = false); LOBO.G.visible = false; SOL.visible = false;
  estrelas(0); tingir(0);
  scene.fog.near = 60; scene.fog.far = 260;
  const B = s => blinkAt(t, s);
  let L;

  if (t < 2.68) {
    // ——— 1 · "tipo assim, Jesus virou e soltou:": o pastor no meio do rebanho; a câmera desce até ele; na palavra "virou", ele vira o olhar para nós ———
    L = ambiente(AMB.manha);
    camMove(t, 0, 2.3, [PX + 0.2, 3.4, 10.5], [PX + 0.2, 1.55, 6.0], [PX + 0.2, 1.4, -1.5], [PX + 0.2, 1.0, 0], 42);
    pastando(t, PX, 0.3);
    const vira = ease(t, 1.44, 1.9);
    pessoa('jesus', PX + 0.2, 0, { e: 'calmo', blink: B(1), look: lerp(-0.9, 0.1, vira), lean: -3 * (1 - vira), cajado: true, ...CAJ, armR: 0.3, bendR: -0.3 }, L);
  } else if (t < 4.40) {
    // ——— 2 · TÍTULO "eu sou o bom pastor": plano próprio, Jesus grande (≥40% da altura), cajado de gancho; mão no peito em "eu sou", palma para as ovelhas em "pastor" ———
    L = ambiente(AMB.manha);
    camMove(t, 2.68, 4.4, [PX + 0.05, 1.25, 3.9], [PX + 0.05, 1.25, 3.6], [PX + 0.05, 1.12, 0], [PX + 0.05, 1.12, 0], 46);
    bicho(OV[0], PX - 0.75, -1.3, -0.4, t, { cab: 0.2 }); bicho(OV[1], PX + 0.85, -1.6, Math.PI + 0.5, t, { cab: 0.6 + 0.3 * Math.sin(t) });
    bicho(OV[2], PX - 0.2, -3.2, 0.2, t, { cab: 0.7 }); bicho(OV[3], PX + 1.5, -3.6, 3.4, t, { cab: 0.5 });
    const ar = poses(t, [[0, { armR: 0.3, bendR: -0.3 }], [2.72, PEITO], [3.52, PALMA_D]], 0.3);
    pessoa('jesus', PX, 0, { e: fala(t, 2.68, 4.25, 'falaFeliz', 'alegre'), blink: false, look: 0, cajado: true, ...ar, ...CAJ, brilho: 0.25 }, L);
  } else if (t < 6.11) {
    // ——— 3 · "e não foi papo bonito": Jesus atravessa o pasto, sério, e as ovelhas vêm atrás dele ———
    L = ambiente(AMB.manha);
    const xj = PX - 0.7 + 0.95 * (t - 4.4);
    camAt([PX + lerp(-0.1, 0.25, ease(t, 4.4, 6.1)), 1.6, 8.4], [PX + lerp(-0.1, 0.25, ease(t, 4.4, 6.1)), 0.95, 0], 42);
    pessoa('jesus', xj, 0.3, { e: 'calmo', blink: B(1), look: 0.6, cajado: true, ...CAJ, armR: 0.3, bendR: -0.3, ...passo(t, 6) }, L);
    for (let i = 0; i < 5; i++) bicho(OV[i], xj - 1.05 - 0.75 * i + (i % 2) * 0.3, -0.35 - (i % 2) * 0.9 - (i > 2 ? 0.4 : 0), 0, t, { walk: t * 10 + i * 1.3 });
    for (let i = 5; i < 9; i++) { const [x, z, ry] = REBANHO[i]; bicho(OV[i], PX + x, z - 1, ry, t, { cab: 0.7 }); }
  } else if (t < 10.48) {
    // ——— 4 · "o pastor de verdade dá a própria vida pelas ovelhas": mão no peito em "dá a própria vida", braços abertos na frente do rebanho em "pelas ovelhas"; luz quente suave atrás ———
    L = ambiente(AMB.manha, AMB.tarde, ease(t, 7.9, 9.6) * 0.6);
    camMove(t, 6.11, 10.48, [PX, 1.2, 5.4], [PX, 1.15, 4.3], [PX, 1.12, 0], [PX, 1.12, 0], 42);
    bicho(OV[0], PX - 0.85, -1.4, -0.3, t, { cab: 0.3 }); bicho(OV[1], PX + 0.9, -1.5, Math.PI + 0.3, t, { cab: 0.2 });
    bicho(OV[2], PX - 0.3, -2.6, 0.1, t, { cab: 0.6 }); bicho(OV[3], PX + 1.4, -3.0, Math.PI - 0.2, t, { cab: 0.4 }); bicho(OV[4], PX - 1.5, -3.2, 0.3, t, { cab: 0.5 });
    const ar = poses(t, [[0, { ...CAJ, armR: 0.3, bendR: -0.3 }], [6.3, { ...CAJ, ...PALMA_D }], [7.4, { ...CAJ, armR: 0.3, bendR: -0.3 }], [7.92, { ...CAJ, ...PEITO }], [9.12, { armL: 0.9, bendL: -0.4, armR: 1.25, bendR: -0.35 }]], 0.4);
    glow(PX, 2.6, -5, 6, 0.5 * ease(t, 8.8, 9.8));
    pessoa('jesus', PX, 0, { e: fala(t, 6.2, 10.3, 'falaCalmo', 'calmo'), blink: false, look: 0, cajado: true, ...ar }, L);
  } else if (t < 11.48) {
    // ——— 5 · "aí ele comparou com o…": Jesus de perto, em outro ângulo, a palma aberta para o lado ———
    L = ambiente(AMB.manha);
    camAt([PX + 0.85, 1.5, 3.3], [PX + 0.05, 1.2, 0], 42);
    bicho(OV[2], PX - 1.0, -2.8, 0.1, t, { cab: 0.6 });
    const ar = poses(t, [[0, { armR: 0.3, bendR: -0.3 }], [10.88, PALMA_D]], 0.3);
    pessoa('jesus', PX, 0, { e: fala(t, 10.5, 11.45, 'falaCalmo', 'calmo'), blink: false, look: 0.7, cajado: true, ...CAJ, ...ar }, L);
  } else if (t < 13.84) {
    // ——— 6 · "mercenário, que é só funcionário": outro pasto, mais seco; o empregado pago (bolsinha de moedas), entediado, de olho no nada; boceja e se espreguiça ———
    L = ambiente(AMB.dia);
    camMove(t, 11.48, 13.84, [MX + 0.15, 1.45, 4.9], [MX + 0.15, 1.4, 4.5], [MX + 0.15, 1.08, 0], [MX + 0.15, 1.08, 0], 42);
    bicho(OV[0], MX - 0.9, -1.6, 0.4, t, { cab: 0.8 }); bicho(OV[1], MX + 1.0, -1.9, 3.5, t, { cab: 0.9 }); bicho(OV[2], MX + 0.1, -3.4, 0.2, t, { cab: 0.7 });
    const ar = poses(t, [[0, SOLTO], [12.5, BOCEJO], [13.4, SOLTO]], 0.4);
    pessoa('merc', MX, 0, { e: t >= 12.55 && t < 13.45 ? 'boceja' : 'tired', blink: false, look: -0.9, bolsaCinto: true, lean: 3, ...ar }, L);
  } else if (t < 15.64) {
    // ——— 7 · "vê o lobo chegando e, juro,": câmera baixa; o lobo surge à direita, AO LADO do grupo (não atrás), e vem devagar; o mercenário vira o olhar (olhos abertos) e, numa piscada, passa ao medo ———
    L = ambiente(AMB.dia);
    camMove(t, 13.84, 15.64, [MX + 1.15, 1.3, 7.6], [MX + 1.15, 1.28, 7.2], [MX + 1.15, 0.9, -1], [MX + 1.15, 0.9, -1], 46);
    const kv = ease(t, 13.84, 14.25), km = ease(t, 14.08, 14.55);
    pessoa('merc', MX + 0.2, 0.3, { e: t < 14.06 ? 'neutral' : 'medo', blink: t >= 14.0 && t < 14.12, look: lerp(-0.9, 0.9, kv), bolsaCinto: true, ...mixa(SOLTO, MEDO, km) }, L);
    bicho(OV[0], MX + 1.05, -1.0, 0.4, t, { cab: 0.8 * (1 - km) }); bicho(OV[1], MX + 1.9, -1.7, 3.5, t, { cab: 0.9 * (1 - km) }); bicho(OV[2], MX + 1.2, -2.6, 0.2, t, { cab: 0.7 * (1 - km) });
    lobo(MX + 3.5 - 0.15 * (t - 13.84), -6.5 + 0.2 * (t - 13.84), Math.PI + 0.35, t, { walk: t * 5, baixo: 0.6 });
  } else if (t < 18.28) {
    // ——— 8 · "larga todo mundo pra trás e sai correndo": câmera FIXA; ele recua de costas a partir de MX+0.2, deixando as ovelhas, e em 16,9 vira e corre (~1,3 m/s) até MX-1.6, inteiro no quadro ———
    L = ambiente(AMB.dia);
    camAt([MX - 0.9, 1.5, 7.2], [MX - 0.9, 1.0, 0], 46);
    const rec = ease(t, 15.64, 16.9), arr = ease(t, 16.75, 17.1);
    const xm = MX + 0.2 - 0.3 * rec - 1.15 * Math.max(0, t - 16.9) * arr;
    const pr = { ...MEDO, walk: rec > 0 && rec < 1 ? t * 5 : 0 }, pc = corre(t, 0, -1);
    const pm = { ...mixa(pr, pc, arr), walk: arr > 0 ? pc.walk : pr.walk, bob: arr * pc.bob, lean: arr * pc.lean };
    pessoa('merc', xm, 0.3, { e: fala(t, 16.0, 16.75, 'falaMedo', 'medo'), blink: false, look: lerp(0.9, -0.9, ease(t, 16.75, 17.0)), bolsaCinto: true, ...pm }, L);
    bicho(OV[0], MX + 0.4, -1.4, 0.6, t, { vira: 0.4 }); bicho(OV[1], MX + 1.1, -2.2, 3.6, t, { vira: -0.3 }); bicho(OV[2], MX + 0.05, -2.7, 0.2, t, { vira: 0.3 });
  } else if (t < 20.44) {
    // ——— 9 · "porque no fundo nem se importa.": câmera baixa; as ovelhas sozinhas, juntinhas e tremendo; o lobo vem pelo lado e PARA a 1,5 m delas; o mercenário, lá longe, some morro acima ———
    L = ambiente(AMB.dia); scene.fog.far = 300;
    camMove(t, 18.28, 20.44, [MX + 0.5, 1.35, 8.6], [MX + 0.5, 1.3, 8.1], [MX + 0.5, 0.95, -2.5], [MX + 0.5, 0.95, -2.5], 46);
    const ovs = [[0, 0], [0.65, -0.3], [-0.55, -0.4], [0.3, -0.9], [-0.2, -1.2]];
    for (let i = 0; i < 5; i++) bicho(OV[i], MX - 0.6 + ovs[i][0], -1.0 + ovs[i][1], [0.3, 2.8, 0.5, 3.0, 0.1][i], t, { treme: 1, vira: 0.3 * Math.sin(t * 2 + i) });
    const xme = MX - 1.2 - 1.0 * (t - 18.28);
    pessoa('merc', xme, -12, { e: 'medo', blink: false, look: -0.9, bolsaCinto: true, ...corre(t, 0, -1) }, L);
    const pa = ease(t, 18.28, 19.6);
    lobo(MX + 2.3 - 0.7 * pa, -1.4, Math.PI + 0.2, t, { walk: pa < 1 ? t * 5 : null, baixo: 0.6 });   // para em MX+1.6: 1,5 m da ovelha mais próxima (MX+0.05)
  } else if (t < 22.48) {
    // ——— 10 · "Jesus falou que com ele é diferente,": o lobo chega por trás, à direita; Jesus vem andando da esquerda e para na frente do rebanho, firme, a palma de "pare" na altura do peito; o lobo para longe, baixa as orelhas e vai embora ———
    L = ambiente(AMB.manha);
    camMove(t, 20.44, 21.6, [PX + 0.35, 1.5, 7.4], [PX + 0.8, 1.4, 4.6], [PX + 0.35, 1.0, -0.6], [PX + 0.85, 1.05, -0.6], 46);
    const kj = ease(t, 20.44, 21.35), xj = lerp(PX - 0.75, PX + 0.35, kj);
    const pare = ease(t, 21.2, 21.6);
    pessoa('jesus', xj, 0.15, { e: 'firme', blink: false, look: 0.9, cajado: true, ...CAJ, ...mixa({ armR: 0.3, bendR: -0.3 }, ik(1, 500, 560), pare), ...(kj < 1 ? passo(t, 6) : {}) }, L);
    [[-0.55, -1.5, 0.4], [0.15, -1.8, 3.0], [-0.35, -2.5, 0.6], [0.35, -2.8, 2.9], [-0.95, -2.9, 0.2]].forEach(([x, z, r], i) => bicho(OV[i], PX + x, z, r, t, { vira: 0.3 * Math.sin(t * 1.5 + i) }));
    const para = ease(t, 20.44, 21.2), volta = ease(t, 21.6, 22.0), sai = ease(t, 21.95, 22.48);
    lobo(PX + 2.25 - 0.3 * para + 0.25 * sai, -3.6 - 1.4 * sai, lerp(Math.PI + 0.35, -0.35, volta), t, { walk: (para < 1 || t > 21.95) ? t * 6 : null, baixo: 0.6 - 0.3 * para, recua: ease(t, 21.3, 21.7) });
  } else if (t < 25.16) {
    // ——— 11 · "porque ele conhece cada ovelha pelo que ela é,": Jesus se inclina e faz carinho na cabeça de uma ovelha, depois na do cordeirinho (mesma profundidade, escala 0,6, atrás do cartão: a mão fica por cima) ———
    L = ambiente(AMB.manha);
    camMove(t, 22.48, 25.16, [PX + 0.4, 1.3, 3.9], [PX + 0.4, 1.28, 3.6], [PX + 0.4, 0.95, 0], [PX + 0.4, 0.95, 0], 46);
    bicho(OV[0], PX + 1.15, -0.25, Math.PI + 0.6, t, { vira: 0.25, cab: -0.2 });
    bicho(OV[2], PX + 0.55, -0.25, Math.PI + 0.45, t, { s: 0.6, vira: 0.3, cab: -0.4 });
    bicho(OV[1], PX - 0.75, -1.5, 0.3, t, { cab: 0.5 }); bicho(OV[3], PX + 0.2, -2.9, 0.1, t, { cab: 0.7 });
    cards.jesus.m.position.set(PX, 0, 0);
    const lean = lerp(10, 20, ease(t, 23.7, 24.2));
    const alvo = (o, dy) => { o.H.updateMatrixWorld(true); const v = o.H.getWorldPosition(new THREE.Vector3()); v.y += dy; return v; };
    const A = ikLean(1, ...paraCartao('jesus', alvo(OV[0], 0.14)), lean), Bm = ikLean(1, ...paraCartao('jesus', alvo(OV[2], 0.08)), lean);
    const ar = poses(t, [[0, { armR: 0.3, bendR: -0.3 }], [22.6, A], [23.75, Bm]], 0.45);
    const afaga = (t > 22.95 && t < 23.7) || t > 24.3 ? Math.sin(t * 9) * 0.05 : 0;
    pessoa('jesus', PX, 0, { e: 'alegre', blink: B(1), look: 0.8, lean, cajado: true, ...CAJ, ...ar, armR: ar.armR + afaga }, L);
  } else if (t < 27.28) {
    // ——— 12 · "e elas reconhecem a voz dele na hora,": Jesus chama com a mão em concha à frente do queixo; as ovelhas, pastando, erguem a cabeça na palavra "voz", viram e vêm até ele ———
    L = ambiente(AMB.manha);
    camAt([PX + 0.4, 1.75, 6.4], [PX + 0.4, 0.9, -2.0], 46);
    const ch = ease(t, 25.3, 25.6) * (1 - ease(t, 26.75, 27.05));
    pessoa('jesus', PX, 0.6, { e: fala(t, 25.48, 26.85, 'falaFeliz', 'alegre'), blink: false, look: 0.9, cajado: true, ...CAJ, ...mixa({ armR: 0.3, bendR: -0.3 }, CHAMA, ch) }, L);
    const sobe = ease(t, 26.08, 26.35), vira = ease(t, 26.3, 26.7), vem = Math.max(0, t - 26.72);
    const pos = [[0.9, -2.6, 0.3], [1.6, -3.2, -0.4], [0.3, -3.9, 0.6], [2.0, -4.4, 0.2], [1.0, -4.9, -0.3], [-0.5, -5.4, 0.4], [2.4, -5.8, 0.1]];
    pos.forEach(([x, z, r0], i) => { const ox = PX + x, oz = z, dx = PX - ox, dz = 0.6 - oz, d = Math.hypot(dx, dz), alvoR = Math.atan2(-dz, dx);
      const sx = ox + dx / d * 0.75 * vem, sz = oz + dz / d * 0.75 * vem;
      bicho(OV[i], sx, sz, lerp(r0, alvoR, vira), t, { cab: 0.9 * (1 - sobe), walk: vem > 0 ? t * 9 + i : null }); });
  } else if (t < 29.56) {
    // ——— 13 · "uma conexão bem pessoal mesmo.": de perto, Jesus com o cordeirinho no colo, sorrindo para ele ———
    L = ambiente(AMB.manha);
    camMove(t, 27.28, 29.56, [PX + 0.05, 1.32, 2.95], [PX + 0.05, 1.32, 2.7], [PX + 0.05, 1.15, 0], [PX + 0.05, 1.15, 0], 42);
    bicho(OV[1], PX - 0.95, -1.6, 0.3, t, { cab: 0.4 }); bicho(OV[3], PX + 0.9, -1.9, 3.3, t, { cab: 0.6 });
    pessoa('jesus', PX, 0, { e: 'alegre', blink: B(1), look: -0.6, cordeiro: true, ...COLO, bob: -0.006 * Math.sin(t * 2.4) }, L);
  } else if (t < 30.96) {
    // ——— 14 · "e o mais doido?": o aprisco (muro baixo de pedra em roda); Jesus parado na porta, com as ovelhas lá dentro; ele olha para longe ———
    L = ambiente(AMB.dia);
    camMove(t, 29.56, 30.96, [AX + 0.4, 2.6, 5.2], [AX + 0.35, 2.5, 4.8], [AX + 0.1, 0.7, -1.8], [AX + 0.1, 0.7, -1.8], 46);
    pessoa('jesus', AX, PORTA_Z, { e: 'alegre', blink: false, look: lerp(0, 0.95, ease(t, 29.9, 30.4)), cajado: true, ...CAJ, armR: 0.3, bendR: -0.3 }, L);
    const dentro = [[-1.2, -0.8, 0.3], [0.9, -1.2, 3.4], [-0.3, -2.0, 0.6], [1.5, -2.6, 3.0], [-1.6, -2.7, 0.1], [0.4, -3.4, 2.8], [-0.8, -4.0, 0.2]];
    dentro.forEach(([x, z, r], i) => bicho(OV[i], AX + x, AZ + 1.6 + z, r, t, { cab: 0.5 + 0.3 * Math.sin(t + i) }));
  } else if (t < 32.16) {
    // ——— 15 · "ele disse que ainda tem…": Jesus de perto, na porta do aprisco, apontando para longe, para fora ———
    L = ambiente(AMB.dia);
    camAt([AX - 0.45, 1.45, PORTA_Z + 3.3], [AX + 0.05, 1.25, PORTA_Z], 42);
    bicho(OV[1], AX - 0.3, AZ - 0.4, 0.3, t, { cab: 0.6 });
    const ar = poses(t, [[0, { armR: 0.3, bendR: -0.3 }], [31.0, APONTA]], 0.4);
    pessoa('jesus', AX, PORTA_Z, { e: fala(t, 30.96, 32.1, 'falaFeliz', 'alegre'), blink: false, look: 0.9, cajado: true, ...CAJ, ...ar }, L);
  } else if (t < 33.96) {
    // ——— 16 · "outras ovelhas 'de fora'": do lado de fora do muro, longe, ovelhas diferentes (marrom, preta, malhada) soltas no campo ———
    L = ambiente(AMB.dia);
    camMove(t, 32.16, 33.96, [AX + 2.6, 1.7, 1.6], [AX + 2.9, 1.6, 0.6], [AX + 6.6, 0.6, -7.5], [AX + 6.6, 0.6, -7.5], 42);
    const fora = [[4.8, -6.4, -0.6], [6.4, -7.0, 0.5], [7.6, -6.0, 3.2], [5.6, -8.6, 0.2], [7.4, -9.0, 2.8], [8.3, -8.2, 3.5]];
    fora.forEach(([x, z, r], i) => bicho(OUTRAS[i], AX + x, z, r, t, { cab: i === 1 || i === 4 ? 0.1 : 0.7 * (0.6 + 0.4 * Math.sin(t * 1.1 + i)), vira: (i === 1 || i === 4) ? -0.6 * ease(t, 33.2, 33.6) : 0 }));
  } else if (t < 35.68) {
    // ——— 17 · "que ele também vai buscar,": Jesus atravessa o quadro, andando para fora, na direção das outras ovelhas ———
    L = ambiente(AMB.dia);
    const xj = AX + 3.65 + 1.05 * (t - 33.96);
    camAt([AX + 4.6, 1.6, 5.0], [AX + 4.6, 0.95, -2.5], 44);
    pessoa('jesus', xj, -1.6, { e: 'alegre', blink: B(1), look: 0.8, cajado: true, ...CAJ, armR: 0.3, bendR: -0.3, ...passo(t, 6) }, L);
    const fora = [[4.0, -6.6, -0.6], [5.6, -7.0, 0.5], [6.8, -6.0, 3.2], [4.8, -8.4, 0.2], [6.6, -8.9, 2.8], [7.6, -7.6, 3.5]];
    fora.forEach(([x, z, r], i) => bicho(OUTRAS[i], AX + x, z, r, t, { cab: t > 35.0 ? 0 : 0.6, vira: t > 35.0 ? -0.4 * ease(t, 35.0, 35.4) : 0 }));
  } else if (t < 37.20) {
    // ——— 18 · "pra virar um rebanho só,": Jesus volta para a porta pela frente do muro (trajeto reto, sempre a > raio+0,6 m do aprisco), e atrás vem a fila misturada ———
    L = ambiente(AMB.dia);
    camAt([AX - 1.2, 1.6, 1.8], [AX + 3.4, 0.7, -1.0], 50);
    const [A, Bp, sj, ux, uz, ry] = TRILHA(t);
    pessoa('jesus', A[0] + ux * sj, A[1] + uz * sj, { e: 'alegre', blink: B(1), look: -0.7, cajado: true, ...CAJ, armR: 0.3, bendR: -0.3, ...passo(t, 6) }, L);
    FILA.forEach((o, i) => { const s = sj - 1.1 - 0.95 * i, lat = (i % 2 ? 0.3 : -0.3); bicho(o, A[0] + ux * s - uz * lat, A[1] + uz * s + ux * lat, ry, t, { walk: t * 9 + i * 1.1 }); });
  } else if (t < 38.80) {
    // ——— 19 · "com um pastor só.": na porta do aprisco, Jesus ao lado da entrada (a ≥0,9 m do poste); o rebanho misturado entra, uma ovelha atrás da outra ———
    L = ambiente(AMB.dia, AMB.tarde, 0.3);
    camMove(t, 37.2, 38.8, [AX - 0.6, 2.4, PORTA_Z + 6.8], [AX - 0.6, 2.3, PORTA_Z + 6.4], [AX - 0.55, 0.75, PORTA_Z - 0.8], [AX - 0.55, 0.75, PORTA_Z - 0.8], 50);
    pessoa('jesus', AX - 1.25, PORTA_Z + 0.95, { e: 'alegre', blink: B(1), look: 0.8, cajado: true, ...CAJ, ...mixa({ armR: 0.3, bendR: -0.3 }, PALMA_D, ease(t, 37.44, 37.8)) }, L);
    const fila = [OUTRAS[0], OV[1], OUTRAS[1], OV[2], OUTRAS[2], OV[3], OUTRAS[3]];
    fila.forEach((o, i) => { const s = 1.0 * (t - 37.2) - 0.95 * i + 1.6; // s > 0: já passou da porta
      const x = AX + (s < 0 ? -s * 0.8 : 0) + 0.15, z = PORTA_Z + 0.6 - Math.max(s, 0) - (s < 0 ? -s * 0.3 : 0);
      bicho(o, x, z, s < 0 ? Math.atan2(-0.3, -0.8) : Math.PI / 2, t, { walk: t * 9 + i }); });
    [[-1.0, -1.6, 0.4], [0.8, -2.4, 3.0], [-0.4, -3.2, 0.3]].forEach(([x, z, r], i) => bicho(OV[5 + i], AX + x, AZ + 1.4 + z, r, t, { cab: 0.5 }));
  } else if (t < 40.32) {
    // ——— 20 · "aí ele mandou a real:": Jesus de perto, sério, no fim da tarde ———
    L = ambiente(AMB.tarde);
    camMove(t, 38.8, 40.32, [PX - 0.25, 1.48, 3.2], [PX - 0.25, 1.46, 2.9], [PX + 0.05, 1.22, 0], [PX + 0.05, 1.22, 0], 42);
    bicho(OV[1], PX + 1.0, -2.4, 3.3, t, { cab: 0.5 });
    pessoa('jesus', PX, 0, { e: fala(t, 39.0, 40.2, 'falaCalmo', 'calmo'), blink: false, look: -0.3, cajado: true, ...CAJ, armR: 0.3, bendR: -0.3 }, L);
  } else if (t < 45.08) {
    // ——— 21 · "ninguém tira a vida dele — ele entrega por vontade própria e depois retoma,": ao pôr do sol, Jesus em primeiro plano, mão no peito;
    //      bem longe, no alto do morro, só a cruz vazia em silhueta. Em "entrega" ele abre as palmas; a luz cai devagar e em "depois retoma" o sol nasce atrás do morro ———
    const noite = ease(t, 42.4, 43.7), dia = ease(t, 43.85, 44.95);
    L = dia > 0 ? ambiente(AMB.crepusc, AMB.aurora, dia) : ambiente(AMB.por, AMB.crepusc, noite);
    scene.fog.far = 400;
    camMove(t, 40.32, 45.08, [CRX + 0.15, 1.25, 4.9], [CRX + 0.2, 1.2, 4.4], [CRX - 0.5, 1.75, -8], [CRX - 0.5, 1.8, -8], 46);
    estrelas(0.6 * noite * (1 - dia)); tingir(0.55 * noite * (1 - dia));
    // o sol: se põe atrás do morro e depois nasce de novo atrás dele
    const sy = dia > 0 ? lerp(CRH - 7, CRH + 6, dia) : lerp(CRH + 1.5, CRH - 7, noite);
    SOL.visible = true; SOL.position.set(CRX - 8 - 1.2, sy, CRZ - 30); SOL.material.color.set(dia > 0 ? '#ffe8b0' : '#ffc890');
    glow(CRX - 8 - 1.0, sy, CRZ - 28, 34, 0.55 * (dia > 0 ? dia : 1 - noite));
    const ar = poses(t, [[0, { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 }], [40.4, { armL: 0.3, bendL: -0.3, ...PEITO }], [42.2, OFERTA], [44.28, ABRE]], 0.5);
    const e = t < 44.28 ? fala(t, 40.4, 43.7, 'falaCalmo', 'calmo') : 'alegre';
    pessoa('jesus', CRX + 0.55, 0, { e, blink: false, look: -0.4, ...ar, brilho: 0.4 * dia }, L);
  } else if (t < 47.76) {
    // ——— 22 · "e ninguém consegue arrancar as ovelhas da mão dele": Jesus com o cordeirinho no colo, as ovelhas em volta; o lobo, lá atrás, olha e desiste ———
    L = ambiente(AMB.aurora, AMB.manha, ease(t, 45.08, 47.7));
    camMove(t, 45.08, 47.76, [PX + 0.3, 1.6, 4.6], [PX + 0.3, 1.55, 4.3], [PX + 0.45, 1.05, -1], [PX + 0.45, 1.05, -1], 44);
    pessoa('jesus', PX, 0, { e: 'alegre', blink: B(1), look: -0.4, cordeiro: true, ...COLO, bob: -0.006 * Math.sin(t * 2.4) }, L);
    bicho(OV[0], PX - 0.95, -0.9, -0.3, t, { vira: 0.2 }); bicho(OV[1], PX + 0.8, -0.6, Math.PI + 0.4, t, { vira: -0.2 }); bicho(OV[2], PX - 0.5, -2.2, 0.2, t, { cab: 0.4 });
    const vai = ease(t, 46.2, 46.7);
    lobo(PX + 1.9 + 0.1 * Math.max(0, t - 46.6), -4.5 - 0.6 * Math.max(0, t - 46.6), lerp(Math.PI + 0.6, 1.2, vai), t, { walk: t > 46.2 ? t * 5 : null, recua: vai });
  } else if (t < 49.24) {
    // ——— 23 · "nem da mão do pai.": Jesus com o cordeirinho olha para o alto; a luz quente do Pai desce do céu, por trás e acima dele ———
    L = ambiente(AMB.manha);
    camMove(t, 47.76, 49.24, [PX, 0.95, 3.1], [PX, 0.95, 2.9], [PX, 1.6, 0], [PX, 1.62, 0], 46);
    const luz = ease(t, 47.8, 48.45);
    facho(PX, 7.5, -2.5, 3.2, 10, 0.45 * luz); glow(PX, 3.6, -2.2, 4.5, 0.5 * luz);
    pessoa('jesus', PX, 0, { e: 'alegre', blink: false, look: 0, cima: 1.7 * ease(t, 47.8, 48.2), cordeiro: true, ...COLO }, L);
  } else if (t < 52.32) {
    // ——— 24 · "quando ele termina com 'eu e o pai somos um',": Jesus no alto do pasto, a luz acima dele; mão no peito em "eu", para o alto em "pai", de volta ao peito em "um" ———
    L = ambiente(AMB.manha, AMB.tarde, 0.3);
    camMove(t, 49.24, 52.32, [PX + 0.3, 1.05, 3.9], [PX + 0.3, 1.05, 3.5], [PX + 0.1, 1.55, 0], [PX + 0.1, 1.6, 0], 46);
    facho(PX, 7.8, -2.6, 3.2, 10, 0.45); glow(PX, 3.7, -2.4, 4.5, 0.5);
    bicho(OV[0], PX - 0.85, -1.3, -0.3, t, { cab: 0.3 }); bicho(OV[2], PX + 0.62, 0.05, Math.PI + 0.5, t, { s: 0.6, cab: -0.3 });   // o cordeirinho, agora aos pés dele
    const ar = poses(t, [[0, { armR: 0.3, bendR: -0.3 }], [50.56, PEITO], [51.0, CIMA], [51.72, PEITO]], 0.3);
    pessoa('jesus', PX, 0, { e: t < 50.5 ? 'alegre' : fala(t, 50.56, 52.2, 'falaFeliz', 'alegre'), blink: false, look: 0, cima: 1.4 * (1 - ease(t, 50.3, 50.6)), cajado: true, ...CAJ, ...ar, dedo: t > 51.0 && t < 51.75 }, L);
  } else {
    // ——— 25 · "dá aquela sensação de estar seguro… chorar de alívio.": UM movimento só: no aprisco ao entardecer, o rebanho deitado em paz, Jesus de pé na porta; a câmera sobe e se afasta devagar ———
    L = ambiente(AMB.tarde, AMB.por, ease(t, 52.3, 57.3));
    camMove(t, 52.32, 57.3, [AX + 0.3, 2.7, PORTA_Z + 4.6], [AX + 0.5, 4.6, PORTA_Z + 9.5], [AX + 0.05, 0.7, PORTA_Z - 1.6], [AX, 0.6, AZ], 46);
    pessoa('jesus', AX, PORTA_Z, { e: 'alegre', blink: B(1), look: -0.5, cajado: true, ...CAJ, armR: 0.3, bendR: -0.3 }, L);
    const dentro = [[-1.2, -0.7, 0.3], [0.9, -1.0, 3.4], [-0.3, -1.9, 0.6], [1.5, -2.4, 3.0], [-1.6, -2.6, 0.1], [0.4, -3.2, 2.8], [-0.8, -3.9, 0.2], [1.2, -4.0, 3.3], [-1.9, -1.5, 0.5], [2.0, -1.4, 3.1]];
    dentro.forEach(([x, z, r], i) => bicho(i < 4 ? OV[i] : i < 8 ? OUTRAS[i - 4] : OV[i - 4], AX + x, AZ + 1.6 + z, r, t, { deitada: 1, cab: 0.2 }));

  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
