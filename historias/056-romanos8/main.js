// 056 · Romanos 8 — a vida no Espírito (narração 053_romanos-8-vida-no-espirito.mp3, 72,48 s; a última palavra termina em 72,56) — estilo Cartoon 3D.
// Ensino em quadros (modelo: 048-pedras-vivas): cada ideia vira um quadrinho com personagens, sem texto, letras ou números. Sem clarão.
// Deus Pai e o Espírito só como LUZ (coluna de luz, brilho no céu, luz no peito ATRÁS do cartão). Jesus aparece como pessoa (Cristo).
// O "você" da narração é um menino de verde (menino). Paulo conta (pátio). A "carne" é uma nuvenzinha cinza que chove em cima do menino.
// Base: 048-pedras-vivas (cenários, luzCeu, nuvem e chuva, estrelas), 054-primeiros-discipulos (pessoa, poseCartao, glow em pool, lágrimas, AUDIT).
// Lugares: campo do menino (x = 0), campo do círculo (x = 200), pátio de Paulo (x = 400), campo do entardecer (x = 600), quintal da família (x = 800),
// jardim do túmulo (x = -200), caminho dourado (x = -400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 72.6;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
// fala: A e B SEMPRE com os mesmos olhos e sobrancelhas (falaFirme↔firme, falaFeliz↔alegre, falaSurpreso↔surprised, falaCalmo↔calmo)
const fala = (t, a, b, A, B) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#f0dcc0', 70, 300);
const cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 900); scene.add(cam);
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
const LUGARES = [0, 200, 400, 600, 800, -200, -400];
for (let i = 0; i < 28; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = LUGARES[i % 7];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 7 | 0) - 1.5) * 45 + rnd(i) * 10, 44 + rnd(i * 7) * 14, -130 - rnd(i * 3) * 40);
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
const OBST = [];    // [045/048] objetos sólidos: { x, z, r } (círculo no chão) ou { m } (caixa do objeto); nenhum cartão dentro
function rocha(x, z, r, i = 0, sy = 0.7) { OBST.push({ x, z, r: r * 1.25, o: 'rocha' }); const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#7a8a4a', '#6a7a40', '#8a9a5a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function palmeira(x, z, h) {
  OBST.push({ x, z, r: 0.25, o: 'palmeira' });
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function oliveira(x, z, s = 1) {
  OBST.push({ x, z, r: 0.24 * s, o: 'oliveira' });
  const tr = add(scene, new THREE.Mesh(cil(0.13 * s, 0.24 * s, 1.5 * s, 8), toon('#7a5a3a')), x, 0.75 * s, z, 0.025); tr.rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 1.9, 0.85], [-0.7, 1.65, 0.6], [0.72, 1.7, 0.65], [0.1, 2.4, 0.55]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon(['#8a9a6a', '#7a8c5e', '#94a476'][Math.abs(Math.round(dx * 3)) % 3])), x + dx * s, dy * s, z, 0.03).scale.set(1.25, 0.75, 1);
}
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor) {
  OBST.push({ m: add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, h / 2, z, 0.04), o: 'casa' });
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03);
}
const porta = new THREE.Shape(); porta.moveTo(-0.6, 0); porta.lineTo(-0.6, 1.5); porta.absarc(0, 1.5, 0.6, Math.PI, 0, true); porta.lineTo(0.6, 0); porta.closePath();
const barro = textura('#e2c89a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
function portaArco(x, y, z, s = 1, cor = '#7a4a24', cor2 = '#4a2e1a', sy = 1) {
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta).scale(s, s * sy, 1), new THREE.MeshBasicMaterial({ color: cor })), x, y, z, 0);
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta).scale(0.8 * s, 0.9 * s * sy, 1), new THREE.MeshBasicMaterial({ color: cor2 })), x, y, z + 0.01, 0);
}
function campo(X, cor, rep = 60) {
  add(scene, new THREE.Mesh(box(190, 0.06, 200), toon('#ffffff', { map: chaoTx(cor, rep) })), X, 0, -30, 0);
  for (const [x, z, r] of [[-16, -20, 7], [0, -26, 8], [16, -21, 7], [-34, -34, 12], [34, -36, 12]]) add(scene, new THREE.Mesh(esfera(r, 24, 12), toon(['#b8bc78', '#aab470', '#c0c07e'][Math.abs(x) % 3])), X + x, -r * 0.72, z, 0).scale.set(1.5, 1, 1);
  for (const [x, z, r] of [[-60, -120, 34], [10, -130, 40], [70, -115, 34]]) add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#b8c09a')), X + x, -r * 0.6, z, 0).scale.set(1.8, 1, 1);
}

// ——— CAMPO DO MENINO (x = 0) ———
const CX = 0;
{ campo(CX, '#c4c482');
  oliveira(CX - 5.2, -5.5, 1.0); oliveira(CX + 7.2, -7, 1.1); palmeira(CX - 9.5, -10, 4.4); oliveira(CX + 13, -13, 1.0);
  for (const [x, z, s] of [[-3.2, -2.6, 0.6], [4.6, -3.2, 0.6], [-6.2, 1.2, 0.6], [6.6, 1.6, 0.5]]) arbusto(CX + x, z, s);
  for (const [x, z, w, h, c] of [[-14, -17, 2.6, 2.2, '#efe4cc'], [-11, -18.5, 2.2, 1.8, '#e6dcc4'], [3, -21, 2.6, 2.2, '#f2e8d4'], [15, -18, 2.4, 2.0, '#efe4cc']]) casa(CX + x, z, w, h, w, c);
}
// a cesta de frutas em cima de uma pedra (o "impulso")
const ROCHA_CESTA = rocha(CX + 0.36, -0.02, 0.3, 5, 0.9);
const CESTA = new THREE.Group(); scene.add(CESTA); CESTA.position.set(CX + 0.36, 0.42, -0.02);
add(CESTA, new THREE.Mesh(cil(0.2, 0.15, 0.15, 16), toon('#b8864a')), 0, 0.075, 0, 0.015);
const FRUTA_MAT = toon('#e0443a', { emissive: new THREE.Color('#5a1010'), emissiveIntensity: 0.25 });
const FRUTAS_C = [[-0.08, 0.17, 0.05], [0.07, 0.18, 0.03], [0.0, 0.2, -0.06], [0.1, 0.17, -0.07], [-0.1, 0.17, -0.06]].map(([x, y, z], i) => add(CESTA, new THREE.Mesh(esfera(0.055, 12, 10), i % 2 ? toon('#f2a33a') : FRUTA_MAT), x, y, z, 0.01));
const FRUTA1 = add(scene, new THREE.Mesh(esfera(0.055, 12, 10), FRUTA_MAT), 0, 0, 0, 0.012), FRUTA2 = add(scene, new THREE.Mesh(esfera(0.055, 12, 10), FRUTA_MAT), 0, 0, 0, 0.012);
// a flor que o menino tenta erguer para a luz
const FLORZ = new THREE.Group(); scene.add(FLORZ);
add(FLORZ, new THREE.Mesh(cil(0.008, 0.008, 0.2, 6), toon('#4a8a3a')), 0, 0.1, 0, 0.006);
for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; add(FLORZ, new THREE.Mesh(esfera(0.03, 10, 8), toon('#ef7fb0')), Math.cos(a) * 0.035, 0.21 + Math.sin(a) * 0.035, 0.01, 0.006); }
add(FLORZ, new THREE.Mesh(esfera(0.022, 10, 8), toon('#f2d04a')), 0, 0.21, 0.03, 0.005);
// as ervas cinzentas de espinhos ("obras do corpo") e as flores que nascem no lugar delas
const ERVA_MAT = toon('#5e5266'), ERVA_MAT2 = toon('#6e6276');
const ERVAS = [[-0.62, 0.55, 1.0], [0.62, 0.5, 1.05], [-0.3, 0.85, 0.8], [0.32, 0.88, 0.85], [-0.85, -0.05, 0.95], [0.85, -0.1, 1.0]].map(([dx, dz, s], i) => {
  const g = new THREE.Group(); scene.add(g); g.userData = { dx, dz, s };
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + i, h = (0.34 + rnd(i * 9 + k) * 0.18) * s; const c = add(g, new THREE.Mesh(new THREE.ConeGeometry(0.045 * s, h, 5), k % 2 ? ERVA_MAT : ERVA_MAT2), Math.cos(a) * 0.08 * s, h / 2, Math.sin(a) * 0.06 * s, 0.012); c.rotation.set(Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45);
    for (let e = 0; e < 2; e++) { const sp = add(c, new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.07, 4), ERVA_MAT), (e ? 1 : -1) * 0.03, (e - 0.3) * h * 0.4, 0, 0.004); sp.rotation.z = (e ? -1 : 1) * 1.2; } }
  return g; });
const FLORES = ERVAS.map((e, i) => { const g = new THREE.Group(); scene.add(g); const cor = ['#ef7fb0', '#f2d04a', '#e8574a', '#9a6ad0', '#f2a33a', '#4aa8e0'][i];
  add(g, new THREE.Mesh(cil(0.012, 0.014, 0.32, 6), toon('#4a9a3a')), 0, 0.16, 0, 0.006);
  for (const s of [-1, 1]) { const f = add(g, new THREE.Mesh(esfera(0.05, 10, 8), toon('#5aaa44')), s * 0.05, 0.12, 0, 0.006); f.scale.set(1.4, 0.5, 0.6); }
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; add(g, new THREE.Mesh(esfera(0.045, 10, 8), toon(cor)), Math.cos(a) * 0.055, 0.34 + Math.sin(a) * 0.055, 0.012, 0.006); }
  add(g, new THREE.Mesh(esfera(0.035, 10, 8), toon('#f8e07a')), 0, 0.34, 0.04, 0.005); return g; });
// o vaso com o galho seco que volta a viver
const VASO = new THREE.Group(); scene.add(VASO);
const ELENCO_PELE_MENINO = '#d9a87e';
const GALHO_MAT = toon('#8a7a6a'), FOLHA_MAT = toon('#8a7a5a');
add(VASO, new THREE.Mesh(cil(0.13, 0.095, 0.17, 18), toon('#c8683a')), 0, 0.085, 0, 0.014);
add(VASO, new THREE.Mesh(cil(0.14, 0.14, 0.03, 18), toon('#b85a30')), 0, 0.17, 0, 0.01);
add(VASO, new THREE.Mesh(cil(0.12, 0.12, 0.012, 18), toon('#5a3a22')), 0, 0.18, 0, 0);
const CAULE = new THREE.Group(); CAULE.position.y = 0.18; VASO.add(CAULE);
add(CAULE, new THREE.Mesh(cil(0.012, 0.016, 0.3, 6), GALHO_MAT), 0, 0.15, 0, 0.008);
const FOLHAS = [[-1, 0.12], [1, 0.18], [-1, 0.24]].map(([s, y]) => { const f = add(CAULE, new THREE.Mesh(esfera(0.06, 10, 8), FOLHA_MAT), s * 0.045, y, 0.01, 0.008); f.scale.set(1.5, 0.55, 0.6); f.rotation.z = s * 0.4; f.userData.s = s; return f; });
const BOTAO = new THREE.Group(); BOTAO.position.set(0, 0.31, 0.01); CAULE.add(BOTAO);
for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; add(BOTAO, new THREE.Mesh(esfera(0.04, 10, 8), toon('#ef6f9a')), Math.cos(a) * 0.05, Math.sin(a) * 0.05, 0, 0.006); }
add(BOTAO, new THREE.Mesh(esfera(0.032, 10, 8), toon('#f8d84a')), 0, 0, 0.03, 0.005);
const MAO_VASO = [0, 1].map(() => add(scene, new THREE.Mesh(esfera(0.034, 12, 10), toon(ELENCO_PELE_MENINO)), 0, 0, 0, 0.012));
function vasoVida(k, kf) { // k = vida do galho (0 seco, 1 verde); kf = flor aberta
  GALHO_MAT.color.set(mixc('#8a7a6a', '#4a9a3a', k)); FOLHA_MAT.color.set(mixc('#8a7a5a', '#5aaa44', k));
  CAULE.rotation.z = lerp(0.75, 0.05, k); FOLHAS.forEach(f => { f.scale.set(1.5 * lerp(0.55, 1.0, k), 0.55 * lerp(0.6, 1.0, k), 0.6); f.position.x = f.userData.s * lerp(0.04, 0.055, k); f.rotation.z = f.userData.s * lerp(-0.9, 0.55, k); });
  BOTAO.scale.setScalar(Math.max(0.001, kf)); BOTAO.visible = kf > 0.01;
}

// ——— CAMPO DO CÍRCULO (x = 200) ———
const GX = 200;
{ campo(GX, '#c8c486');
  oliveira(GX - 6.5, -6, 1.0); oliveira(GX + 7.5, -7, 1.1); palmeira(GX + 11, -11, 4.4);
  for (const [x, z, s] of [[-4.8, -3.0, 0.6], [5.0, -1.5, 0.6], [3.0, -6, 0.5]]) arbusto(GX + x, z, s);
  for (const [x, z, w, h, c] of [[-15, -17, 2.6, 2.2, '#efe4cc'], [2, -22, 2.6, 2.2, '#f2e8d4'], [14, -18, 2.4, 2.0, '#efe4cc']]) casa(GX + x, z, w, h, w, c);
}

// ——— PÁTIO DE PAULO (x = 400) ———
const PX = 400;
{ add(scene, new THREE.Mesh(box(120, 0.06, 120), toon('#ffffff', { map: chaoTx('#d8c094', 30) })), PX, 0, -20, 0);
  add(scene, new THREE.Mesh(box(9, 3.2, 1.2), toon('#ffffff', { map: barro })), PX, 1.6, -3.0, 0.05);
  add(scene, new THREE.Mesh(box(9.3, 0.25, 1.5), toon('#8a6a48')), PX, 3.3, -3.0, 0.03);
  portaArco(PX + 2.2, 0.01, -2.38, 1.0, '#5a7aa0', '#34485e');
  add(scene, new THREE.Mesh(box(0.7, 0.6, 0.06), new THREE.MeshBasicMaterial({ color: '#5a3a22' })), PX - 2.0, 2.0, -2.38, 0.02);
  for (const [dx, c] of [[-3.0, '#c8683a'], [-3.4, '#b85a30']]) add(scene, new THREE.Mesh(esfera(0.24, 14, 10), toon(c)), PX + dx, 0.28, -2.1, 0.02).scale.y = 1.3;
  oliveira(PX + 4.2, -4.6, 1.0); palmeira(PX - 5.2, -4.4, 4.2);
  for (const [x, z, w, h, c] of [[-9, -8, 3.4, 3.0, '#efe4cc'], [8.5, -9, 3.2, 2.8, '#e6dcc4']]) casa(PX + x, z, w, h, w, c);
}

// ——— CAMPO DO ENTARDECER (x = 600): a corrente e a corrida para a luz ———
const AX = 600;
{ campo(AX, '#b8b47a');
  oliveira(AX - 4.6, -4.5, 1.0); oliveira(AX + 6.4, -8.2, 1.1);
  for (const [x, z, s] of [[-2.8, -2.2, 0.5], [3.6, -3.6, 0.6], [-6, 0.8, 0.6]]) arbusto(AX + x, z, s);
}
const ESTACA = add(scene, new THREE.Mesh(cil(0.05, 0.06, 0.34, 8), toon('#7a5a3a')), AX - 0.32, 0.17, 0.5, 0.012); OBST.push({ x: AX - 0.32, z: 0.5, r: 0.08, o: 'estaca' });
const ELO_MAT = toon('#6a6a78', { emissive: new THREE.Color('#1a1a22'), emissiveIntensity: 0.2 });
const ELOS = Array.from({ length: 11 }, (_, i) => { const m = add(scene, new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.011, 6, 12), ELO_MAT), 0, 0, 0, 0.006); return m; });
const ALGEMAS = [0, 1].map(() => add(scene, new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.016, 6, 16), ELO_MAT), 0, 0, 0, 0.008));

// ——— QUINTAL DA FAMÍLIA (x = 800): parede, porta, oliveira; o baú ———
const FX = 800;
{ add(scene, new THREE.Mesh(box(120, 0.06, 120), toon('#ffffff', { map: chaoTx('#d4bc8e', 30) })), FX, 0, -20, 0);
  add(scene, new THREE.Mesh(box(10, 3.0, 1.2), toon('#ffffff', { map: barro })), FX, 1.5, -3.2, 0.05);
  add(scene, new THREE.Mesh(box(10.3, 0.25, 1.5), toon('#8a6a48')), FX, 3.1, -3.2, 0.03);
  portaArco(FX - 1.9, 0.01, -2.58, 1.0, '#7a4a24', '#4a2e1a');
  add(scene, new THREE.Mesh(box(0.7, 0.6, 0.06), new THREE.MeshBasicMaterial({ color: '#5a3a22' })), FX + 3.4, 1.9, -2.58, 0.02);
  oliveira(FX + 3.8, -4.8, 1.0); palmeira(FX + 7.5, -6.0, 4.0);
  for (const [dx, c] of [[2.6, '#c8683a'], [3.0, '#b85a30']]) add(scene, new THREE.Mesh(esfera(0.24, 14, 10), toon(c)), FX + dx, 0.28, -2.2, 0.02).scale.y = 1.3;
}
const BAU = new THREE.Group(); scene.add(BAU); BAU.position.set(FX + 0.55, 0, -0.16);
const BAU_W = 0.72, BAU_H = 0.46, BAU_D = 0.42;
const madeira = textura('#9a6034', g => { g.strokeStyle = 'rgba(60,30,10,.5)'; g.lineWidth = 7; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(0, i * 110 + 20); g.lineTo(512, i * 110 + 20); g.stroke(); } }, 1);
const BAU_CX = add(BAU, new THREE.Mesh(box(BAU_W, BAU_H, BAU_D), toon('#ffffff', { map: madeira })), 0, BAU_H / 2, 0, 0.018);
OBST.push({ m: BAU_CX, o: 'baú' });
for (const dx of [-0.24, 0.24]) add(BAU, new THREE.Mesh(box(0.05, BAU_H + 0.01, BAU_D + 0.01), toon('#d8a830')), dx, BAU_H / 2, 0, 0.01);
const TAMPA = new THREE.Group(); TAMPA.position.set(0, BAU_H, -BAU_D / 2); BAU.add(TAMPA);
add(TAMPA, new THREE.Mesh(box(BAU_W + 0.02, 0.09, BAU_D + 0.02), toon('#ffffff', { map: madeira })), 0, 0.045, BAU_D / 2, 0.018);
add(TAMPA, new THREE.Mesh(box(0.1, 0.1, 0.03), toon('#d8a830')), 0, 0.0, BAU_D + 0.02, 0.008);
const OURO = toon('#f2c230', { emissive: new THREE.Color('#6a4a10'), emissiveIntensity: 0.5 });
for (let i = 0; i < 22; i++) add(BAU, new THREE.Mesh(cil(0.04, 0.04, 0.014, 14), OURO), (rnd(i) - 0.5) * 0.5, BAU_H - 0.03 + rnd(i * 3) * 0.05, (rnd(i * 7) - 0.5) * 0.3, 0.005).rotation.set(rnd(i * 2) * 0.6, 0, rnd(i * 5) * 0.6);

// ——— JARDIM DO TÚMULO (x = -200), amanhecer ———
const TX = -200;
{ campo(TX, '#b8c07e');
  oliveira(TX - 4.6, -3.6, 1.0); oliveira(TX + 4.8, -4.2, 1.1); palmeira(TX + 7.5, -7.5, 4.2);
  for (const [x, z, s] of [[-2.9, 0.6, 0.6], [3.4, 0.9, 0.5], [-5.6, -1.5, 0.6]]) arbusto(TX + x, z, s);
}
const TUMULO = add(scene, new THREE.Mesh(box(4.4, 2.8, 2.5), toon('#a8957a')), TX - 0.2, 1.4, -2.0, 0.05); OBST.push({ m: TUMULO, o: 'túmulo' });
add(scene, new THREE.Mesh(esfera(2.4, 22, 12), toon('#9c8a70')), TX - 0.2, 2.6, -2.3, 0.04).scale.set(1.0, 0.45, 0.6);
portaArco(TX - 0.45, 0.01, -0.735, 1.05, '#4a3a2a', '#1e1612', 1.0);
const PEDRA_T = add(scene, new THREE.Mesh(cil(0.95, 0.95, 0.3, 28), toon('#b8a488')), TX + 1.4, 0.95, -0.45, 0.035); PEDRA_T.rotation.x = Math.PI / 2; OBST.push({ m: PEDRA_T, o: 'pedra do túmulo' });

// ——— CAMINHO DOURADO (x = -400) ———
const KX = -400;
{ campo(KX, '#cfc08a');
  oliveira(KX - 4.2, -4.6, 1.0); oliveira(KX + 7.0, -5.5, 1.1); palmeira(KX + 10, -9, 4.4);
  for (const [x, z, r] of [[-2.6, -1.8, 0.35], [3.8, -1.5, 0.3], [1.0, -3.0, 0.4], [-4.5, 1.6, 0.35]]) rocha(KX + x, z, r, Math.round(x * 3));
  for (const [x, z, s] of [[5.4, 1.2, 0.5], [-1.6, -4.4, 0.6]]) arbusto(KX + x, z, s);
  add(scene, new THREE.Mesh(box(12, 0.02, 1.1), toon('#e0c896')), KX + 1, 0.035, 0.15, 0);   // a trilha
}
const TORA = add(scene, new THREE.Mesh(cil(0.075, 0.075, 1.5, 12), toon('#8a6038')), 0, 0, 0, 0.018);

// ——— nuvem cinza ("carne") e chuva ———
const NUVEM = new THREE.Group(); scene.add(NUVEM);
const NUV_MAT = toon('#8a8c98');
for (const [dx, dy, r] of [[0, 0, 0.42], [-0.45, -0.06, 0.32], [0.46, -0.05, 0.34], [0.18, 0.2, 0.3], [-0.2, 0.18, 0.28]]) add(NUVEM, new THREE.Mesh(esfera(r, 16, 10), NUV_MAT), dx, dy, 0, 0.02).scale.set(1.2, 0.85, 0.9);
const CHUVA = Array.from({ length: 18 }, () => { const m = new THREE.Mesh(cil(0.008, 0.008, 0.16, 4), new THREE.MeshBasicMaterial({ color: '#a8c4e8' })); scene.add(m); return m; });
function chuva(t, base, k, s = 1) { // gotas caindo da nuvem, ATRÁS do cartão (z da nuvem − 0,3); k = 0..1 quanto chove
  CHUVA.forEach((m, i) => { const per = 0.55, ph = (t / per + rnd(i * 3.1)) % 1; m.visible = rnd(i * 9.7) < k;
    m.position.set(base.x + (rnd(i * 7.3) - 0.5) * 1.1 * s, base.y - 0.25 - ph * base.y, base.z - 0.3 + (rnd(i * 5.1) - 0.5) * 0.1); }); }
function nuvem(P, s, cinza = 0) { NUVEM.visible = true; NUVEM.position.copy(P); NUVEM.scale.setScalar(s); NUV_MAT.color.set(mixc('#8a8c98', '#5a5c68', cinza)); }

// ——— luz de Deus (só luz): brilho no céu, coluna de luz, mancha clara no chão ———
const SOL = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 244, 205))), 0, 0, 0, 0);
const SOL2 = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 140))), 0, 0, 0, 0);
const feixeCv = (() => { const c = canvas(128, 512), g = c.getContext('2d'), im = g.createImageData(128, 512);
  for (let y = 0; y < 512; y++) for (let x = 0; x < 128; x++) { const u = (x - 63.5) / 64, v = y / 511, a = Math.max(0, Math.exp(-u * u * 4.5) - 0.02) / 0.98 * (1 - Math.pow(Math.max(0, v - 0.82) / 0.18, 1.5)) * (0.55 + 0.45 * (1 - v)); const i = (y * 128 + x) * 4; im.data[i] = 255; im.data[i + 1] = 238; im.data[i + 2] = 180; im.data[i + 3] = Math.round(255 * clamp(a)); }
  g.putImageData(im, 0, 0); return c; })();
const FEIXE = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ map: tex(feixeCv), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })); scene.add(FEIXE);
const CHAOLUZ = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 236, 170))); CHAOLUZ.rotation.x = -Math.PI / 2; scene.add(CHAOLUZ);
const LUZES = [SOL, SOL2, FEIXE, CHAOLUZ];
// k = força; src = brilho no céu; (fx, fz) = base da coluna (sempre ATRÁS de quem recebe a luz); chao = mancha extra no chão
function luzCeu(k, src, fx, fz, chao = 0, tam = 1, larg = 1) {
  if (k <= 0.001) return;
  SOL.visible = SOL2.visible = true; SOL.position.copy(src); SOL2.position.copy(src); SOL.quaternion.copy(cam.quaternion); SOL2.quaternion.copy(cam.quaternion);
  const dd = cam.position.distanceTo(src) / 14 * tam; SOL.scale.setScalar((2.5 + 4.5 * k) * dd); SOL.material.opacity = 0.95 * k; SOL2.scale.setScalar((5 + 8 * k) * dd); SOL2.material.opacity = 0.45 * k;
  FEIXE.visible = true; FEIXE.position.set(fx, 0, fz); FEIXE.rotation.set(0, Math.atan2(cam.position.x - fx, cam.position.z - fz), 0); FEIXE.scale.set((1.4 + 2.0 * k) * larg, src.y + 4, 1); FEIXE.material.opacity = 0.7 * k;
  CHAOLUZ.visible = true; CHAOLUZ.position.set(fx, 0.04, fz + 1.2); CHAOLUZ.scale.set(3 + 3 * k + chao * 6, 2.4 + 2.4 * k + chao * 5, 1); CHAOLUZ.material.opacity = 0.25 * k;
}
const GLOWS = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o, sy) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = o; }
// brilhinhos (estrelas de 4 pontas)
const estrelaCv = (() => { const c = canvas(128, 128), g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 2, 64, 64, 40); gr.addColorStop(0, 'rgba(255,250,220,1)'); gr.addColorStop(1, 'rgba(255,230,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.fillStyle = 'rgba(255,252,235,1)'; g.beginPath(); g.moveTo(64, 4); g.quadraticCurveTo(68, 60, 124, 64); g.quadraticCurveTo(68, 68, 64, 124); g.quadraticCurveTo(60, 68, 4, 64); g.quadraticCurveTo(60, 60, 64, 4); g.fill(); return c; })();
const ESTRELAS = Array.from({ length: 7 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(estrelaCv)); scene.add(m); return m; });
function estrelas(P, k, t, raio = 0.3, tam = 0.12) {
  ESTRELAS.forEach((m, i) => { const a = i / 7 * Math.PI * 2 + 0.4, tw = 0.75 + 0.25 * Math.sin(t * 3 + i * 1.9);
    m.visible = k > 0.01; m.position.set(P.x + Math.cos(a) * raio, P.y + Math.sin(a) * raio * 0.5 + 0.05 * Math.sin(t * 2 + i), P.z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(tam * k * tw); m.material.opacity = 0.95 * k; });
}
const POEIRA = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(esfera(0.06, 10, 8), toon('#d8ccb0', { transparent: true, opacity: 0 })); scene.add(m); return m; });
let _pi = 0;
function poeira(x, z, t0, t, s = 1) { const f = clamp((t - t0) / 0.7); if (f <= 0 || f >= 1) return; for (let i = 0; i < 4; i++) { const m = POEIRA[_pi++]; if (!m) return; const a = i / 4 * Math.PI * 2 + 0.3; m.visible = true; m.position.set(x + Math.cos(a) * (0.1 + 0.25 * f) * s, 0.05 + 0.08 * f, z + Math.sin(a) * 0.12 * s + 0.1); m.scale.setScalar((0.6 + f) * s); m.material.opacity = 0.7 * (1 - f); } }
const gotaCv = (() => { const c = canvas(64, 96), g = c.getContext('2d'); g.beginPath(); g.moveTo(32, 6); g.quadraticCurveTo(58, 56, 32, 88); g.quadraticCurveTo(6, 56, 32, 6); g.fillStyle = '#8fd4f6'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); return c; })();
const GOTAS = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.075), new THREE.MeshBasicMaterial({ map: tex(gotaCv), transparent: true, alphaTest: 0.05, depthWrite: false, fog: false })); m.renderOrder = 5; scene.add(m); return m; });
let _go = 0;

// ——— personagens ———
const ELENCO = {
  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  menino: { pele: '#d9a87e', manto: '#5aa84a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto' },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', faixa: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  fora: { pele: '#e2b98f', manto: '#6a7a8a', faixa: '#3a3a3a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  pai: { pele: '#c99a72', manto: '#8a6a44', faixa: '#5a3a22', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  mae: { pele: '#e2b48c', manto: '#3f8a86', barra: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#a8d0c8', cilios: true },
  filho: { pele: '#c99a72', manto: '#3a7ac8', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto' },
  irma: { pele: '#d9a87e', manto: '#9a5ac0', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
  h3: { pele: '#d0a07a', manto: '#c8a030', faixa: '#6a4a1a', cabelo: '#3a2418', estilo: 'curto' },
  m2: { pele: '#c99a72', manto: '#c0483a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#efe0bc', cilios: true },
  velho: { pele: '#d9a87e', manto: '#7a6a5a', faixa: '#4a3a2a', cabelo: '#d8d4cc', estilo: 'careca', barba: '#ece8e0', rugas: true },
  menina: { pele: '#e2b48c', manto: '#e8803a', barra: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', cilios: true },
};
const HD = { paulo: 2.4, menino: 2.2, jesus: 2.0, pai: 1.8, filho: 1.8, irma: 1.6, mae: 1.6, fora: 1.6 };
const ESC = { menino: 0.72, filho: 0.72, irma: 0.72, menina: 0.72 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.2, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function pessoa(k, x, z, p, luzc, y = 0) {
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, ch: 0, e: p.e, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0 };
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
const corre = (t, f = 11, ph = 0) => { const s = Math.sin(t * f + ph); return { walk: t * f + ph, bob: -Math.abs(s) * 0.02, armL: 0.5 + 0.8 * s, bendL: -1.1, armR: 0.5 - 0.8 * s, bendR: -1.1 }; };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; if (P.dedo) o.dedo = P.dedo; return o; };
// cotovelo e mão no desenho (u, v), a partir dos ângulos (desc = descida do corpo: 210 ajoelhado)
function bracoPos(p, side, desc = 0) { const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
  const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120; return { sh: [sx, 455 + desc], cot: [ex, ey + desc], mao: [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120 + desc] }; }
// [revisão 056] ponto do cartão sem a rotação do lean (pivô no pé, 300/975): para mirar o ik e a maoAlheia num cartão inclinado
function desgira(k, u, v) { const a = -((_pose[k] || {}).lean || 0) * Math.PI / 180, du = u - 300, dv = v - 975; return [300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)]; }
const maoAtePose = (k, side, Wp) => { const [u, v] = paraCartao(k, Wp); return ik(side, ...desgira(k, u, v)); };
const maoAte = (k, side, Wp, desc = 0) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v - desc); };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const PEITO2 = { ...ik(-1, 272, 500), ...ik(1, 328, 500) };                  // as duas mãos no peito
const PEITO = { armL: 0.3, bendL: -0.3, ...ik(1, 322, 520) };                // mão direita no peito
const PEDE = { ...ik(-1, 165, 595), ...ik(1, 435, 595), palmas: true };      // mãos abertas à frente, palmas à mostra
const NAO = { ...ik(-1, 236, 545), ...ik(1, 364, 545), palmas: true };      // palmas à frente do peito ("não")
const LOUVA = { ...ik(-1, 40, 280), ...ik(1, 560, 280) };                   // braços erguidos (mãos longe da cabeça)
const ALTO = { ...ik(-1, 60, 170), ...ik(1, 540, 170) };                   // braços para o alto ("me pega")
const DEDO = { armL: 0.3, bendL: -0.3, ...ik(1, 486, 400), dedo: true };   // dedo erguido ao lado do rosto, cotovelo abaixo do ombro
const LADO = { armL: 0.3, bendL: -0.3, ...ik(1, 500, 580) };
const sobeDedo = k => k < 0.5 ? misturaPose(SOLTO, LADO, sm(k * 2)) : misturaPose(LADO, DEDO, sm(k * 2 - 1));   // [revisão 056] sobe pelo lado de fora
const MAOS_JUNTAS = { ...ik(-1, 282, 655), ...ik(1, 318, 655) };            // pulsos juntos (presos)
const ESFREGA = t => ({ ...ik(-1, 270 + 12 * Math.sin(t * 9), 600), ...ik(1, 330, 610) });
const nega = (t, a, b) => (t > a && t < b) ? Math.sin((t - a) * 17) * 16 * Math.sin(Math.PI * (t - a) / (b - a)) : 0;
const B = (t, s) => blinkAt(t, s);
// lágrima (só no rosto real da pose: nasce no canto do olho, desce pela bochecha, fica fora do nariz e da boca)
function lagrima(t, k, t0, s = 1) { const a = t - t0; if (a < 0 || a > 1.3) return; const m = GOTAS[_go++]; if (!m) return;
  // [revisão 056] presa ~0,3 s no canto do olho e depois DESCE pela bochecha (du fixo = 90, longe do nariz e da boca), sem sair do rosto
  const du = s * 90, dv = 14 + 120 * sm(clamp((a - 0.3) / 0.9));
  const P = rostoCartao(k, du, dv);
  P.addScaledVector(V3(0, 0, 1).applyQuaternion(cam.quaternion), 0.03); m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.scale.setScalar(a < 0.3 ? 0.55 + 1.5 * a : 1);
  m.userData = { dono: k, bochecha: true }; }   // na bochecha do dono: permitido dentro da caixa do rosto; fora da cabeça = ERRO (AUDIT)
// luz quente ATRÁS do peito de alguém (lição 045/046): sai pelas bordas do corpo, nunca por cima do rosto
function glowPeito(k, o, s = 1.6) { if (o <= 0.001) return; const P = poseCartao(k, 300, 600), sc = cards[k].m.scale.x, back = V3(0, 0, -1).applyQuaternion(cam.quaternion);
  glow(P.x + back.x * 0.12, P.y, P.z + back.z * 0.12, s * sc, o, s * sc * 1.05); }

// ——— câmera e luz ———
function camAt(p, l, fov = 40) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 40, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
const AMB = {
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0' },
  gloria: { top: '#e8c07a', hor: '#f8e4bc', hs: '#fff2d0', hg: '#a8946a', hi: 2.35, kc: '#ffe8b0', ki: 1.8, luz: '#fff6e6', fog: '#fff0d4' },
  nublado: { top: '#7a8494', hor: '#c8c4bc', hs: '#e6e4e0', hg: '#6a6a60', hi: 2.0, kc: '#e4e2dc', ki: 1.2, luz: '#e8e6e2', fog: '#c8c4bc' },
  crepusculo: { top: '#2e3866', hor: '#c88a7a', hs: '#b8b0d0', hg: '#4a4258', hi: 1.6, kc: '#ffc8a0', ki: 0.9, luz: '#e8dce4', fog: '#9a7a88' },
  anoitecer: { top: '#1e2448', hor: '#7a5a70', hs: '#a8a0c8', hg: '#3a3448', hi: 1.55, kc: '#ffc098', ki: 0.85, luz: '#e4dce6', fog: '#5a4a62' },
  tarde: { top: '#4a7ac8', hor: '#f8d8a8', hs: '#fff0da', hg: '#8a7458', hi: 2.2, kc: '#ffe2b8', ki: 1.9, luz: '#fff2e0', fog: '#f4d6b0' },
  amanhecer: { top: '#5a7ac8', hor: '#f8c898', hs: '#fff0e0', hg: '#8a7458', hi: 2.15, kc: '#ffd4a8', ki: 1.7, luz: '#fff2e6', fog: '#f0c8a0' },
  dourado: { top: '#d89a5a', hor: '#f8d8a8', hs: '#fff0d4', hg: '#9a7a58', hi: 2.2, kc: '#ffd8a0', ki: 1.8, luz: '#fff2e0', fog: '#f4d0a0' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  return m(a.luz, b?.luz);
}

// ——— conferência (AUDIT, copiada de 054-primeiros-discipulos, com o rosto REAL da pose [051]) ———
// pessoas nomeadas no plano (_foco), inteiras, sem bloqueio, altura mínima (_alt), protagonista (_prot), olhar para o alto (_cima),
// passos com deslocamento (r.andando), cartão dentro de objeto (r.dentro), rosto clareado (r.clareia), brilho do quadro (r.brilho),
// objeto-chave do verbo (r.objChave; [051] < 25% na janela do verbo = ERRO em r.caixas), partícula no rosto ou acima da cabeça (r.particulas)
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _parts = [];
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function altObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z)[1]; y0 = Math.min(y0, p); y1 = Math.max(y1, p); } return (y1 - y0) / 2; }
function auditoria() {
  const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora'];
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, prot: _prot || _foco[0] || null,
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
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    // [050/051] partícula na frente do rosto (mais perto da câmera) ou acima do topo da cabeça, na faixa do rosto
    const fr = 0.24 * s;
    for (const [nome, o] of _parts) { if (!visivel(o)) continue; const Q = o.getWorldPosition(new THREE.Vector3()), pq = proj(Q.x, Q.y, Q.z), dq = cam.position.distanceTo(Q);
      const lx = (Q.x - Fw.x) * ax + (Q.z - Fw.z) * az, ly = Q.y - Fw.y;
      if (dq < dF && Math.abs(lx) < fr && Math.abs(ly) < fr && !(nome === 'lágrima' && o.userData.bochecha && o.userData.dono === k)) res.particulas.push(`partícula (${nome}) no rosto de ${k}`);
      else if (nome !== 'chuva' && Math.abs(lx) < fr && Q.y > T.y && Q.y < T.y + 0.5) res.particulas.push(`partícula (${nome}) acima da cabeça de ${k}`); }
  }
  // [revisão 056] partícula nascida do rosto (lágrima) fora da caixa da cabeça do dono e longe do chão (> 0,1 m) = ERRO
  for (const m of GOTAS) { if (!m.visible || !m.userData.dono || !cards[m.userData.dono].m.visible) continue; const k = m.userData.dono, sc = cards[k].m.scale.x, Fw = rostoCartao(k), T = topoCartao(k), cm = cards[k].m, a = yawDe(cm);
    const lx = (m.position.x - Fw.x) * Math.cos(a) - (m.position.z - Fw.z) * Math.sin(a);
    if (m.position.y > 0.1 && (Math.abs(lx) > 0.3 * sc || m.position.y > T.y || m.position.y < Fw.y - 0.3 * sc)) res.particulas.push(`partícula (lágrima) fora da cabeça de ${k}`); }
  res.particulas = [...new Set(res.particulas)];
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
    for (const o of OBST) {
      if (o.m) { if (!visivel(o.m)) continue; const b = new THREE.Box3().setFromObject(o.m, true);
        for (const u of [-0.2, 0, 0.2]) for (const h of [0.08, 0.5]) if (b.containsPoint(V3(P.x + u * sc * ax, P.y + h * sc, P.z + u * sc * az))) { res.dentro.push(`${k} dentro de ${o.o}`); break; } }
      else if (P.y < 0.3 && Math.hypot(P.x - o.x, P.z - o.z) < o.r + 0.15) res.dentro.push(`${k} dentro de ${o.o}`); } }
  res.dentro = [...new Set(res.dentro)];
  if (_obj) { res.objChave = { nome: _obj[0], alt: altObj(_obj[1]) }; if (_objMin && res.objChave.alt < _objMin) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} com ${(res.objChave.alt * 100).toFixed(0)}% < ${(_objMin * 100).toFixed(0)}% da altura`); }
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

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k];
  GLOWS.forEach(m => m.visible = false); _gi = 0; GOTAS.forEach(m => { m.visible = false; m.userData = {}; }); _go = 0; POEIRA.forEach(m => m.visible = false); _pi = 0;
  LUZES.forEach(m => m.visible = false); ESTRELAS.forEach(m => m.visible = false); CHUVA.forEach(m => m.visible = false); NUVEM.visible = false;
  FRUTA1.visible = FRUTA2.visible = false; FRUTAS_C[0].visible = FRUTAS_C[1].visible = true; FLORZ.visible = false; VASO.visible = false;
  ERVAS.forEach(e => e.visible = false); FLORES.forEach(f => f.visible = false); ELOS.forEach(m => m.visible = false); ALGEMAS.forEach(m => m.visible = false);
  TAMPA.rotation.x = 0; TORA.visible = false; MAO_VASO.forEach(m => m.visible = false); TORA.scale.set(1, 1, 1);
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0;
  _parts = [...CHUVA.map(m => ['chuva', m]), ...GOTAS.map(m => ['lágrima', m]), ...ESTRELAS.map(m => ['estrela', m]), ...POEIRA.map(m => ['poeira', m]), ...ELOS.map(m => ['elo', m])];
  let L = ambiente(AMB.dia);

  if (t < 3.4) {
    // ——— 01 · "tipo assim, Paulo chega e fala bem na lata:": Paulo entra andando pelo pátio (câmera fixa) e para; em "fala" fala firme; em "lata" ergue o dedo ———
    _cena = '01 Paulo chega'; _foco = ['paulo']; _alt = 0.4;
    camAt([PX + 0.42, 1.3, 5.25], [PX + 0.42, 0.98, 0], 38);
    const k = clamp((t - 0.3) / 1.25), x = lerp(PX + 0.95, PX - 0.1, k), anda = t > 0.3 && t < 1.55, dd = ease(t, 2.55, 2.9);
    pessoa('paulo', x, 0, { e: t < 2.0 ? 'alegre' : fala(t, 2.0, 3.35, 'falaCorajoso', 'corajoso'), blink: false, look: anda ? -0.6 : 0, ...sobeDedo(dd), ...(anda ? passo(t, 7) : {}) }, L);
  } else if (t < 7.0) {
    // ——— 02 · "quem vive só no modo carne, no impulso e no automático": o menino debaixo da nuvenzinha cinza, com chuvisco; em "impulso" agarra uma fruta
    //          da cesta e aperta no peito; em "automático" pega outra sem nem olhar ———
    _cena = '02 impulso'; _foco = ['menino']; _alt = 0.4;
    L = ambiente(AMB.dia, AMB.nublado, 0.45);
    camAt([CX - 0.05, 1.05, 3.7], [CX - 0.05, 1.0, 0], 38);
    const kx = CX - 0.22, kz = 0.16; poe('menino', kx, kz);
    nuvem(V3(kx, 1.72, -0.05), 0.75); chuva(t, NUVEM.position, 0.8, 0.75);
    const F1 = FRUTAS_C[0].getWorldPosition(new THREE.Vector3()), F2 = FRUTAS_C[1].getWorldPosition(new THREE.Vector3());
    const peitoD = { ...ik(1, 335, 585) }, peitoE = { ...ik(-1, 282, 560) };
    // mão direita: 5,32–5,55 vai à cesta; 5,55–5,85 traz a fruta ao peito e passa para a esquerda; 6,0–6,3 volta à cesta; 6,3–6,7 traz a segunda ao queixo
    let pD = { armR: 0.3, bendR: -0.3 }, fr1 = null, fr2 = null;
    const a1 = ease(t, 5.32, 5.55), b1 = ease(t, 5.55, 5.85), a2 = ease(t, 6.0, 6.28), b2 = ease(t, 6.3, 6.7);
    const naCesta1 = maoAte('menino', 1, V3(F1.x, F1.y + 0.03, F1.z + 0.06)), naCesta2 = maoAte('menino', 1, V3(F2.x, F2.y + 0.03, F2.z + 0.06)), queixo = ik(1, 345, 440);
    if (t < 5.55) pD = misturaPose({ armR: 0.3, bendR: -0.3 }, naCesta1, a1);
    else if (t < 6.0) pD = misturaPose(naCesta1, peitoD, b1);
    else if (t < 6.3) pD = misturaPose(peitoD, naCesta2, a2);
    else pD = misturaPose(naCesta2, queixo, b2);
    const pE = misturaPose({ armL: 0.3, bendL: -0.3 }, peitoE, ease(t, 5.6, 5.85));
    const pose = { ...pE, ...pD };
    pessoa('menino', kx, kz, { e: 'abatido', blink: false, look: t < 5.3 ? 0.7 : t < 6.0 ? 0.5 : -0.6, ...pose }, L);
    const maoD = doCartao('menino', ...bracoPos(pose, 1).mao), maoE = doCartao('menino', ...bracoPos(pose, -1).mao);
    if (t >= 5.48) { FRUTAS_C[0].visible = false; FRUTA1.visible = true; FRUTA1.position.copy(t < 5.85 ? maoD : maoE).add(V3(0, 0.02, 0.06)); }
    if (t >= 6.22) { FRUTAS_C[1].visible = false; FRUTA2.visible = true; FRUTA2.position.copy(maoD).add(V3(0, 0.02, 0.06)); }
  } else if (t < 9.84) {
    // ——— 03 · "simplesmente não consegue agradar a Deus": câmera baixa; o menino ergue uma florzinha para a luz lá no alto e pula duas vezes,
    //          mas a nuvem cinza fica no meio; em "Deus" ele baixa os braços, triste ———
    _cena = '03 não alcança'; _foco = ['menino']; _alt = 0.3;
    L = ambiente(AMB.dia, AMB.nublado, 0.45);
    camAt([CX - 0.1, 0.55, 4.5], [CX - 0.1, 1.55, -2], 42);
    const kx = CX - 0.22, kz = 0.16;
    const pulo = [7.85, 8.4].reduce((s, t0) => s + 0.17 * Math.max(0, Math.sin(Math.PI * clamp((t - t0) / 0.42))), 0);
    const ergue = ease(t, 7.25, 7.7) * (1 - ease(t, 8.95, 9.4));
    poe('menino', kx, kz, pulo);
    const pose = { armL: 0.3, bendL: -0.3, ...misturaPose({ armR: 0.3, bendR: -0.3 }, ik(1, 440, 200), ergue) };
    pessoa('menino', kx, kz, { e: t < 8.95 ? 'sad' : 'abatido', blink: false, look: 0.2, cima: t < 8.95 ? 1.0 * ergue : 0, ...pose }, L, pulo);
    _cima = t > 7.7 && t < 8.9 ? ['menino'] : [];
    nuvem(V3(kx + 0.05, 2.05, -0.05), 0.95); chuva(t, NUVEM.position, 0.6, 0.9);
    glow(CX + 0.6, 5.2, -6, 4.2, 0.85); glow(CX + 0.6, 5.2, -6, 8, 0.35);
    FLORZ.visible = true; FLORZ.position.copy(doCartao('menino', ...bracoPos(pose, 1).mao)).add(V3(0, -0.04, 0.05)); FLORZ.rotation.z = -0.2 * (1 - ergue);
  } else if (t < 11.92) {
    // ——— 04 · "aí ele vira o jogo e solta:": Paulo olhava de lado; em "vira" volta-se para nós, sorrindo; em "solta" abre as palmas ———
    _cena = '04 vira o jogo'; _foco = ['paulo']; _alt = 0.4;
    camMove(t, 9.84, 11.92, [PX - 0.25, 1.5, 2.9], [PX - 0.25, 1.5, 2.65], [PX - 0.25, 1.32, 0], [PX - 0.25, 1.32, 0], 38);
    const vira = ease(t, 10.37, 10.7), ab = ease(t, 11.1, 11.4);
    pessoa('paulo', PX - 0.25, 0, { e: t < 10.55 ? 'calmo' : fala(t, 11.2, 11.9, 'falaFeliz', 'alegre'), blink: false, look: lerp(0.8, 0, vira), lean: 2 * (1 - vira), ...misturaPose(SOLTO, PEDE, ab) }, L);
  } else if (t < 14.48) {
    // ——— 05 · "mas se o Espírito de Deus mora em você": close do menino debaixo da nuvem; em "Espírito" a luz desce ATRÁS dele (rampa);
    //          em "mora em você" acende a luz quente no peito (atrás do cartão) e ele leva as mãos ao peito, sorrindo ———
    _cena = '05 Espírito mora'; _foco = ['menino']; _alt = 0.45;
    const lz = ease(t, 12.37, 13.3), pe = ease(t, 13.36, 13.95);
    L = ambiente(AMB.dia, AMB.gloria, 0.35 * lz);
    const kx = CX - 0.22, kz = 0.16;
    camMove(t, 11.92, 14.48, [kx + 0.05, 1.05, 2.75], [kx + 0.05, 1.05, 2.5], [kx + 0.05, 0.92, 0], [kx + 0.05, 0.92, 0], 38);
    nuvem(V3(kx - 0.35, 1.78, -0.05), 0.75); chuva(t, NUVEM.position, 0.6 * (1 - lz), 0.75);
    luzCeu(0.5 * lz, V3(kx + 0.3, 11, -6), kx, -0.9, 0, 0.8, 0.35);
    pessoa('menino', kx, kz, { e: t < 12.6 ? 'abatido' : t < 13.55 ? 'surprised' : 'alegre', blink: false, look: 0, cima: t > 12.6 && t < 13.4 ? 1.0 : 0, ...misturaPose(SOLTO, PEITO2, ease(t, 13.45, 13.85)) }, L);
    _cima = t > 12.75 && t < 13.3 ? ['menino'] : [];
    glowPeito('menino', 0.75 * pe, 1.5);
  } else if (t < 16.4) {
    // ——— 06 · "então você não tá preso nisso": plano aberto (câmera fixa); a luz o acompanha; em "não tá" ele sai andando de debaixo da nuvem,
    //          que fica para trás chovendo; em "preso nisso" já está no sol, sorrindo, e olha para trás ———
    _cena = '06 não tá preso'; _foco = ['menino']; _alt = 0.33;
    L = ambiente(AMB.dia, AMB.gloria, 0.35);
    camAt([CX + 0.33, 1.05, 5.1], [CX + 0.33, 0.8, 0.45], 40);
    const k = clamp((t - 14.95) / 1.2), kx = lerp(CX - 0.22, CX + 0.88, k), anda = t > 14.95 && t < 16.15;
    nuvem(V3(CX - 0.57, 1.78, 0.4), 0.75); chuva(t, NUVEM.position, 0.8, 0.75);
    luzCeu(0.5, V3(kx + 0.3, 11, -6), kx, -0.45, 0, 0.8, 0.35);
    pessoa('menino', kx, 0.62, { e: t < 15.4 ? 'calmo' : 'alegre', blink: false, look: t > 16.0 ? -0.8 : 0.6, ...SOLTO, ...(anda ? passo(t, 8) : {}) }, L);
    glowPeito('menino', 0.6, 1.5);
  } else if (t < 18.36) {
    // ——— 07 · "e se não tem o Espírito de Cristo": um homem sozinho, sem luz, debaixo de uma nuvenzinha cinza, de cabeça baixa ———
    _cena = '07 sem o Espírito'; _foco = ['fora']; _alt = 0.4;
    L = ambiente(AMB.nublado);
    camMove(t, 16.4, 18.36, [GX + 1.6, 1.4, 4.4], [GX + 1.6, 1.4, 4.1], [GX + 1.6, 1.12, 0], [GX + 1.6, 1.12, 0], 38);
    nuvem(V3(GX + 1.6, 2.4, -0.1), 0.72); chuva(t, NUVEM.position, 0.7, 0.72);
    pessoa('fora', GX + 1.6, 0, { e: 'abatido', blink: false, look: -0.2, ...SOLTO, lean: -2 }, L);
  } else if (t < 20.64) {
    // ——— 08 · "é como se nem pertencesse a ele": plano aberto; quatro pessoas de mãos dadas num círculo de luz; o homem sem luz fica de fora, olhando ———
    _cena = '08 não pertence'; _foco = ['fora']; _alt = 0.2;
    L = ambiente(AMB.dia, AMB.nublado, 0.25);
    camMove(t, 18.36, 20.64, [GX + 0.4, 2.7, 11.6], [GX + 0.4, 2.65, 11.2], [GX + 0.4, 1.2, -0.6], [GX + 0.4, 1.2, -0.6], 32);
    luzCeu(0.75, V3(GX - 0.2, 12, -9), GX - 0.2, -2.1, 0.12, 0.8);
    roda(t, GX - 0.2, -0.9, mixc(L, '#fff4e0', 0.4));
    nuvem(V3(GX + 1.65, 2.4, 0.1), 0.6); chuva(t, NUVEM.position, 0.6, 0.6);
    pessoa('fora', GX + 1.65, 0.2, { e: 'sad', blink: false, look: -0.9, ...SOLTO }, L);
  } else if (t < 21.92) {
    // ——— 09 · "e o mais doido?": Paulo, perto, espantado, com as palmas abertas ———
    _cena = '09 o mais doido'; _foco = ['paulo']; _alt = 0.4;
    camAt([PX - 0.25, 1.5, 2.7], [PX - 0.25, 1.35, 0], 38);
    pessoa('paulo', PX - 0.25, 0, { e: fala(t, 20.95, 21.85, 'falaSurpreso', 'surprised'), blink: false, look: 0, lean: 3 * ease(t, 20.7, 21.0), ...misturaPose(SOLTO, PEDE, ease(t, 20.7, 21.0)) }, L);
  } else if (t < 25.92) {
    // ——— 10 · "mesmo com o corpo todo marcado por pecado e fraqueza": o menino olha para si; em "marcado" aparecem manchas na túnica, uma a uma;
    //          em "fraqueza" ele murcha: inclina, os ombros caem, cara cansada ———
    _cena = '10 marcado'; _foco = ['menino']; _alt = 0.4;
    L = ambiente(AMB.dia, AMB.nublado, 0.3);
    const kx = CX + 0.88, kz = 0.16;
    camMove(t, 21.92, 25.92, [kx, 1.0, 3.25], [kx, 0.98, 2.95], [kx, 0.72, 0], [kx, 0.72, 0], 38);
    const fr = ease(t, 24.8, 25.35), olha = ease(t, 22.6, 22.9);
    pessoa('menino', kx, kz, { e: t < 22.7 ? 'calmo' : t < 24.85 ? 'confuso' : 'tired', blink: false, look: lerp(0.2, -0.3, olha), sujo: ease(t, 23.45, 24.4),
      lean: 7 * fr, bob: -0.03 * fr, ...misturaPose(SOLTO, { ...ik(-1, 235, 690), ...ik(1, 365, 690) }, fr) }, L);
  } else if (t < 28.56) {
    // ——— 11 · "por dentro rola vida de verdade": close, outro ângulo; as manchas continuam, mas por dentro acende a luz quente (atrás do cartão);
    //          em "vida" ele endireita, sorri e leva as mãos ao peito ———
    _cena = '11 vida por dentro'; _foco = ['menino']; _alt = 0.45;
    L = ambiente(AMB.dia, AMB.gloria, 0.25 * ease(t, 26.2, 27.2));
    const kx = CX + 0.88, kz = 0.16;
    camMove(t, 25.92, 28.56, [kx + 0.45, 1.05, 2.45], [kx + 0.4, 1.05, 2.25], [kx, 0.9, 0], [kx, 0.9, 0], 38);
    const dentro = ease(t, 26.16, 26.9), ergue = ease(t, 26.9, 27.35);
    pessoa('menino', kx, kz, { e: t < 26.95 ? 'tired' : 'alegre', blink: false, look: 0, sujo: 1, lean: 7 * (1 - ergue), bob: -0.03 * (1 - ergue), ...misturaPose({ ...ik(-1, 235, 690), ...ik(1, 365, 690) }, PEITO2, ergue) }, L);
    glowPeito('menino', 0.8 * dentro, 1.3 + 0.4 * ergue);
  } else if (t < 31.36) {
    // ——— 12 · "porque o mesmo Espírito que ressuscitou Jesus": o túmulo aberto ao amanhecer, a pedra rolada; luz quente lá dentro;
    //          em "ressuscitou" a luz cresce e Jesus sai andando para a luz do dia, sorrindo, e abre os braços ———
    _cena = '12 ressuscitou'; _foco = ['jesus']; _alt = 0.4;
    L = ambiente(AMB.amanhecer);
    camAt([TX + 0.25, 1.25, 5.25], [TX + 0.25, 1.1, 0], 40);
    const lz = ease(t, 29.9, 30.6), k = clamp((t - 30.0) / 1.2), anda = t > 30.0 && t < 31.2, sai = ease(t, 29.9, 30.6);   // até 29,9 fica escuro no fundo do túmulo
    glow(TX - 0.45, 1.0, -0.72, 1.6 + 0.8 * lz, 0.55 + 0.35 * lz, 2.4 + 0.6 * lz);
    luzCeu(0.35 + 0.3 * lz, V3(TX - 0.2, 12, -10), TX - 0.45, -0.85, 0, 0.7, 0.8);
    pessoa('jesus', lerp(TX - 0.45, TX + 0.55, k), lerp(-0.55, 0.5, k), { e: sai > 0.5 ? 'alegre' : 'calmo', blink: false, look: anda ? 0.5 : 0, ...misturaPose(SOLTO, ABRE, ease(t, 30.7, 31.1)), ...(anda ? passo(t, 7) : {}) }, mixc('#2a2026', L, sai));
  } else if (t < 34.8) {
    // ——— 13 · "é capaz de dar vida até pro que parece morto em você": close do menino com um vaso de galho seco (cinza e caído);
    //          em "vida" o galho endireita e fica verde, as folhas crescem; em "morto em você" abre a flor; as manchas da túnica somem ———
    _cena = '13 vaso volta a viver'; _foco = ['menino']; _alt = 0.45;
    L = ambiente(AMB.dia, AMB.gloria, 0.25);
    const kx = CX + 0.88, kz = 0.16;
    camMove(t, 31.36, 34.8, [kx, 0.85, 2.15], [kx, 0.85, 1.98], [kx, 0.72, 0], [kx, 0.72, 0], 38);
    const vida = ease(t, 32.08, 32.75), flor = ease(t, 33.5, 33.95);
    poe('menino', kx, kz);
    const P = doCartao('menino', 300, 720).add(V3(0, 0, 0.18));
    VASO.visible = true; VASO.position.copy(P); VASO.position.y -= 0.09; vasoVida(vida, flor);
    // as mãos (bolinhas de pele com contorno) seguram o vaso pela frente; os braços do cartão vão até elas
    MAO_VASO.forEach((m, i) => { m.visible = true; m.position.set(P.x + (i ? 0.1 : -0.1), P.y + 0.0, P.z + 0.115); m.scale.set(1.1, 0.9, 0.6); });
    const pose = { ...maoAte('menino', -1, V3(P.x - 0.1, P.y, P.z)), ...maoAte('menino', 1, V3(P.x + 0.1, P.y, P.z)) };
    pessoa('menino', kx, kz, { e: t < 32.15 ? 'sad' : t < 33.55 ? 'surprised' : 'alegre', blink: false, look: 0, sujo: 1 - ease(t, 32.2, 33.4), ...pose }, L);
    glowPeito('menino', 0.45 + 0.3 * vida, 1.4);
    if (t > 32.0) { _obj = ['vaso', [VASO]]; _objMin = 0.25; }
  } else if (t < 36.0) {
    // ——— 14 · "então ele manda:": Paulo, firme, ergue o dedo ———
    _cena = '14 ele manda'; _foco = ['paulo']; _alt = 0.4;
    camAt([PX - 0.05, 1.45, 3.4], [PX - 0.05, 1.28, 0], 38);
    pessoa('paulo', PX - 0.1, 0, { e: fala(t, 35.3, 35.95, 'falaFirme', 'firme'), blink: false, look: 0, ...sobeDedo(ease(t, 34.85, 35.3)) }, L);
  } else if (t < 37.92) {
    // ——— 15 · "você não deve nada pra carne": a nuvem cinza volta, escurece e chove em cima do menino; em "não deve nada" ele balança a cabeça com as palmas de "não" ———
    _cena = '15 não deve nada'; _foco = ['menino']; _alt = 0.4;
    L = ambiente(AMB.dia, AMB.nublado, 0.35);
    const kx = CX + 0.88, kz = 0.16;
    camAt([kx - 0.15, 1.05, 3.6], [kx - 0.15, 0.95, 0], 38);
    const ch = ease(t, 36.0, 36.45), n = ease(t, 36.3, 36.6);
    nuvem(V3(lerp(kx - 0.55, kx - 0.05, ch), 1.72, -0.05), 0.75, 0.7); chuva(t, NUVEM.position, 0.9, 0.75);
    pessoa('menino', kx, kz, { e: t < 36.3 ? 'confuso' : 'firme', blink: false, look: -0.2, cima: 0.4, nega: nega(t, 36.35, 37.1), ...misturaPose(SOLTO, NAO, n) }, L);
  } else if (t < 40.32) {
    // ——— 16 · "não precisa obedecer esse chefe antigo": câmera baixa de 3/4 (câmera fixa); em "obedecer" ele dá as costas à nuvem e sai andando para a direita;
    //          em "chefe antigo" a nuvem encolhe e vai embora para o alto (sai do quadro); ele sorri ———
    _cena = '16 chefe antigo'; _foco = ['menino']; _alt = 0.38;
    const vai = ease(t, 39.16, 40.2);
    L = ambiente(AMB.nublado, AMB.dia, 0.65 + 0.35 * vai);
    camAt([CX + 1.3, 0.9, 4.05], [CX + 1.3, 1.05, 0], 40);
    const k = clamp((t - 38.6) / 1.0), kx = lerp(CX + 0.88, CX + 1.7, k), anda = t > 38.6 && t < 39.6;
    nuvem(V3(lerp(CX + 0.83, CX - 1.6, vai), lerp(1.72, 3.6, vai), -0.05), 0.75 * (1 - 0.45 * vai), 0.7); chuva(t, NUVEM.position, 0.8 * (1 - ease(t, 39.1, 39.4)), 0.75);
    pessoa('menino', kx, 0.16, { e: t < 39.6 ? 'firme' : 'alegre', blink: false, look: 0.7, ...misturaPose(NAO, SOLTO, ease(t, 38.0, 38.5)), ...(anda ? passo(t, 8) : {}) }, L);
  } else if (t < 43.4) {
    // ——— 17 · "se você deixa o Espírito matar essas obras do corpo": o menino no meio de ervas cinzentas de espinhos; em "Espírito" a luz desce atrás dele;
    //          em "matar" as ervas murcham e afundam no chão, uma a uma, com poeirinha ———
    _cena = '17 ervas'; _foco = ['menino']; _alt = 0.4;
    const lz = ease(t, 41.16, 41.9);
    L = ambiente(AMB.dia, AMB.gloria, 0.3 * lz);
    const kx = CX + 1.7, kz = 0.16;
    camAt([kx, 1.55, 3.55], [kx, 0.45, 0.35], 40);
    luzCeu(0.5 * lz, V3(kx + 0.3, 11, -6), kx, -0.9, 0, 0.8, 0.35);
    ERVAS.forEach((e, i) => { const t0 = 41.56 + i * 0.16, f = ease(t, t0, t0 + 0.55); e.visible = f < 0.999; e.position.set(kx + e.userData.dx, -0.55 * f, kz + e.userData.dz); e.scale.set(1, Math.max(0.05, 1 - 0.8 * f), 1); poeira(kx + e.userData.dx, kz + e.userData.dz, t0 + 0.1, t, 0.8); });
    pessoa('menino', kx, kz, { e: t < 41.3 ? 'abatido' : t < 42.3 ? 'surprised' : 'alegre', blink: false, look: t < 41.3 ? 0.4 : 0, ...SOLTO }, L);
    glowPeito('menino', 0.6 * lz, 1.4);
    if (t > 41.3 && t < 41.9) { _obj = ['ervas', ERVAS]; _objMin = 0.25; }
  } else if (t < 44.72) {
    // ——— 18 · "você vive.": câmera baixa; no lugar das ervas nascem flores (crescem do chão); o menino pula de alegria com os braços para cima ———
    _cena = '18 você vive'; _foco = ['menino']; _alt = 0.4;
    L = ambiente(AMB.dia, AMB.gloria, 0.3);
    const kx = CX + 1.7, kz = 0.16;
    camAt([kx, 0.62, 3.1], [kx, 0.85, 0], 40);
    luzCeu(0.5, V3(kx + 0.3, 11, -6), kx, -0.9, 0, 0.8, 0.35);
    FLORES.forEach((f, i) => { const g = ease(t, 43.45 + i * 0.07, 43.95 + i * 0.07); f.visible = g > 0.001; f.position.set(kx + ERVAS[i].userData.dx, 0, kz + ERVAS[i].userData.dz); f.scale.setScalar(Math.max(0.001, g) * 1.2); });
    const pulo = 0.16 * Math.max(0, Math.sin(Math.PI * clamp((t - 43.7) / 0.45)));
    pessoa('menino', kx, kz, { e: 'alegre', blink: false, look: 0, cima: 0.4, ...misturaPose(SOLTO, LOUVA, ease(t, 43.45, 43.75)) }, L, pulo);
    glowPeito('menino', 0.5, 1.4);
  } else if (t < 47.6) {
    // ——— 19 · "e aí vem a parte que dá um nó na garganta:": Paulo, perto, leva a mão ao peito, emocionado; em "nó" escorre uma lágrima ———
    _cena = '19 nó na garganta'; _foco = ['paulo']; _alt = 0.4;
    L = ambiente(AMB.tarde);
    camMove(t, 44.72, 47.6, [PX - 0.05, 1.5, 2.55], [PX - 0.05, 1.5, 2.4], [PX - 0.05, 1.36, 0], [PX - 0.05, 1.36, 0], 38);
    pessoa('paulo', PX - 0.05, 0, { e: t < 45.75 ? fala(t, 44.8, 45.7, 'falaCalmo', 'calmo') : fala(t, 45.75, 46.55, 'falaChora', 'chora'), blink: false, look: 0, ...misturaPose(SOLTO, PEITO, ease(t, 45.0, 45.4)) }, L);
    lagrima(t, 'paulo', 46.25, -1);
  } else if (t < 50.4) {
    // ——— 20 · "esse Espírito não te coloca em corrente de medo,": ao entardecer, o menino com os pulsos presos por uma corrente a uma estaca, com medo;
    //          em "não" a luz quente chega; em "corrente" a corrente se solta e os elos caem no chão; em "medo" ele esfrega os pulsos e sorri ———
    _cena = '20 corrente'; _foco = ['menino']; _alt = 0.4;
    const lz = ease(t, 48.4, 50.2);   // rampa lenta (brilho ≤ 30 em 0,5 s)
    L = ambiente(AMB.anoitecer, AMB.crepusculo, 0.6 * lz);
    const kx = AX, kz = 0.16;
    camAt([AX - 0.06, 0.95, 2.8], [AX - 0.06, 0.66, 0.15], 38);
    glow(AX + 0.1, 1.1, -0.6, 2.2 + 1.2 * lz, 0.55 * lz);
    const solta = ease(t, 49.3, 49.75);
    const pose = t < 49.85 ? misturaPose(MAOS_JUNTAS, ABRE, solta) : misturaPose(ABRE, ESFREGA(t), ease(t, 49.85, 50.1));
    pessoa('menino', kx, kz, { e: t < 49.25 ? 'medo' : t < 49.7 ? 'surprised' : 'alegre', blink: false, look: -0.3, ...pose }, L);
    corrente(t, 49.2, pose);
    _obj = ['corrente', [...ELOS, ...ALGEMAS, ESTACA]]; _objMin = t > 48.9 && t < 49.8 ? 0.25 : 0;
  } else if (t < 52.2) {
    // ——— 21 · "ele te adota, e você começa a": plano aberto; o menino sozinho, os elos no chão; em "adota" uma luz quente aparece à direita;
    //          ele levanta o rosto, olha para ela e começa a correr ———
    _cena = '21 adota'; _foco = ['menino']; _alt = 0.25;
    const lz = ease(t, 50.76, 51.6);
    L = ambiente(AMB.anoitecer, AMB.crepusculo, 0.6);
    camAt([AX - 0.9, 0.7, 4.4], [AX + 0.55, 1.05, -0.6], 40);   // baixo, de 3/4 pela esquerda (o 22 é de frente)
    luzCeu(0.95 * lz, V3(AX + 1.45, 12, -10), AX + 1.45, -1.2, 0, 0.8, 0.55);
    corrente(t, 49.2, null);
    const k = Math.max(0, t - 51.75);   // arranca: acelera até ~1 m/s em 0,45 s
    const vx = AX + 0.9 * k;
    pessoa('menino', vx, 0.16, { e: t < 50.95 ? 'sad' : t < 51.35 ? 'surprised' : 'alegre', blink: false, look: lerp(-0.1, 0.8, ease(t, 50.85, 51.2)), cima: 0.3 * lz, ...(t > 51.75 ? corre(t, 11) : SOLTO), lean: 8 * ease(t, 51.75, 52.1) }, L);
  } else if (t < 54.8) {
    // ——— 22 · "chamar Deus de Aba, Pai": câmera fixa; o menino corre até a luz; em "Aba" ergue os braços como quem pede colo;
    //          em "Pai" a luz o envolve (brilho grande atrás dele) e ele sorri de olhos fechados ———
    _cena = '22 Aba Pai'; _foco = ['menino']; _alt = t > 54.3 ? 0.4 : 0.3;
    const pai = ease(t, 53.4, 54.8);   // rampa lenta (brilho ≤ 30 em 0,5 s)
    L = mixc(ambiente(AMB.anoitecer, AMB.crepusculo, 0.6 + 0.3 * pai), '#fff4e0', 0.4 * clamp((t - 52.4) / 1.4));
    camMove(t, 53.3, 54.3, [AX + 0.9, 1.15, 5.0], [AX + 1.45, 0.95, 3.85], [AX + 0.9, 0.95, 0], [AX + 1.45, 0.82, 0], 40);   // fixa na corrida; aproxima depois de "Aba"
    const k = clamp((t - 52.2) / 1.05), kx = lerp(AX + 0.405, AX + 1.45, k), anda = t < 53.25;   // ~1,26 m/s, continua o arranque do plano 21
    luzCeu(0.95, V3(AX + 1.45, 12, -10), AX + 1.45, -1.2, 0.1 * pai, 0.8, 0.55 + 0.25 * pai);
    glow(AX + 1.45, 0.75, -0.35, 1.6 + 1.2 * pai, 0.15 + 0.35 * pai);
    const ab = ease(t, 53.3, 53.6);
    pessoa('menino', kx, 0.16, { e: t < 54.3 ? 'alegre' : 'serenoSorri', blink: false, look: t < 53.3 ? 0.8 : 0.3, cima: t < 54.3 ? 1.0 * ab : 0, ...(anda ? corre(t, 11) : misturaPose(SOLTO, ALTO, ab)), lean: anda ? 8 : 0 }, L);
    _cima = t > 53.6 && t < 54.25 ? ['menino'] : [];
  } else if (t < 57.52) {
    // ——— 23 · "tipo uma intimidade que nem dá pra fingir.": um pai e o filho (gente) no quintal; o pai, de joelhos, de braços abertos; o filho chega,
    //          o pai passa o braço em volta dele e ficam rosto com rosto, sorrindo ———
    _cena = '23 intimidade'; _foco = ['pai', 'filho']; _alt = 0.3;
    L = ambiente(AMB.tarde);
    const QX = FX - 1.2;
    camAt([QX + 0.35, 1.3, 4.55], [QX + 0.35, 0.85, 0], 38);
    // o pai (cartão NA FRENTE, z 0,08) inclina até 14° para o filho e passa os dois braços em volta da cintura dele; o filho (atrás, z 0) põe a mão nas costas do pai, abaixo da barba
    const px = QX, pz = 0.08, k = clamp((t - 54.85) / 0.45), fx = lerp(QX + 0.87, QX + 0.62, k), anda = t > 54.85 && t < 55.3, fz = 0;
    const ab = ease(t, 55.3, 55.9), ln = 14 * ab;
    poe('pai', px, pz); poe('filho', fx, fz);
    _pose.pai = { lean: ln };
    const cintD = doCartao('filho', 410, 650), cintE = doCartao('filho', 196, 600);
    const poseP = misturaPose(ABRE, { ...maoAtePose('pai', 1, cintD), ...maoAtePose('pai', -1, cintE) }, ab);
    const costas = poseCartao('pai', 360, 640);
    const ombroF = doCartao('filho', 214, 455), toP = w => { const [u, v] = paraCartao('pai', w); return desgira('pai', u, v); };
    const ma = ab > 0.05 ? { de: toP(ombroF), cot: toP(ombroF.clone().lerp(costas, 0.5).add(V3(0, -0.06, 0))), ate: toP(costas), pele: ELENCO.filho.pele, manga: ELENCO.filho.manto } : null;
    pessoa('pai', px, pz, { e: t < 56.0 ? 'alegre' : 'serenoSorri', blink: false, look: 0.6, lean: ln, ...poseP, ...(ma ? { maoAlheia: ma } : {}) }, L);
    pessoa('filho', fx, fz, { e: 'alegre', blink: false, look: -0.6, cima: 0.3, ...SOLTO, ...(anda ? passo(t, 9) : {}) }, L);
  } else if (t < 60.4) {
    // ——— 24 · "no fim, o próprio Espírito confirma por dentro": close do menino, mão no peito; em "confirma" a luz no peito pulsa duas vezes, devagar, e ele assente ———
    _cena = '24 confirma'; _foco = ['menino']; _alt = 0.45;
    L = ambiente(AMB.tarde);
    const kx = CX + 1.7, kz = 0.16;
    camMove(t, 57.52, 60.4, [kx, 1.02, 2.45], [kx, 1.02, 2.25], [kx, 0.9, 0], [kx, 0.9, 0], 38);
    const pul = 0.75 + 0.2 * Math.max(0, Math.sin((t - 59.32) * Math.PI * 1.4)) * (t > 59.32 && t < 60.75 ? 1 : 0);
    const assente = t > 59.4 && t < 60.3 ? Math.sin((t - 59.4) * Math.PI * 2 / 0.45) * 0.012 : 0;
    pessoa('menino', kx, kz, { e: t < 58.3 ? 'calmo' : t < 59.3 ? 'serenoSorri' : 'alegre', blink: false, look: 0, bob: -Math.abs(assente), ...misturaPose(SOLTO, PEITO2, ease(t, 57.6, 58.0)) }, L);
    glowPeito('menino', 0.7 * pul * ease(t, 57.6, 58.4), 1.5);
  } else if (t < 62.24) {
    // ——— 25 · "que você é da família —": no quintal, o menino com uma família em volta; em "família" a mãe e o pai põem a mão nos ombros dele e as crianças erguem os braços ———
    _cena = '25 da família'; _foco = ['menino', 'mae', 'pai']; _alt = 0.25;
    L = ambiente(AMB.tarde);
    const QX = FX - 1.2;
    camAt([QX, 1.3, 6.75], [QX, 0.92, 0], 40);
    const mx = QX, mz = 0.15; poe('menino', mx, mz); poe('mae', QX - 0.5, 0.21); poe('pai', QX + 0.5, 0.21);
    const m = ease(t, 61.25, 61.65), o = ease(t, 60.5, 60.9);
    const oE = doCartao('menino', 214, 470), oD = doCartao('menino', 386, 470);
    pessoa('mae', QX - 0.5, 0.21, { e: 'alegre', blink: B(t, 2), look: 0.6 * o, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...maoAte('mae', 1, V3(oE.x, oE.y, 0.21)) }, m) }, L);
    pessoa('pai', QX + 0.5, 0.21, { e: 'alegre', blink: B(t, 3), look: -0.6 * o, ...misturaPose(SOLTO, { armR: 0.3, bendR: -0.3, ...maoAte('pai', -1, V3(oD.x, oD.y, 0.21)) }, m) }, L);
    pessoa('menino', mx, mz, { e: 'alegre', blink: false, look: 0, cima: 0.3 * m }, L);
    pessoa('filho', QX - 0.95, 0.51, { e: 'alegre', blink: B(t, 4), look: 0.5, ...misturaPose(SOLTO, LOUVA, m) }, L);
    pessoa('irma', QX + 0.95, 0.51, { e: 'alegre', blink: B(t, 5), look: -0.5, ...misturaPose(SOLTO, LOUVA, m) }, L);
  } else if (t < 64.72) {
    // ——— 26 · "e se é família, é herança também:": câmera alta de 3/4; o menino e a irmã ao lado de um baú; em "herança" o menino abre a tampa
    //          e o baú brilha cheio de moedas douradas (o brilho fica atrás e abaixo dos rostos) ———
    _cena = '26 herança'; _foco = ['menino', 'irma']; _alt = 0.3;
    L = ambiente(AMB.tarde);
    camAt([FX + 0.55, 1.55, 4.1], [FX + 0.55, 0.55, 0.0], 40);
    poe('menino', FX + 0.12, 0.22); poe('irma', FX + 0.98, 0.22);
    const ab = ease(t, 63.44, 63.95);
    TAMPA.rotation.x = -1.9 * ab;
    const borda = TAMPA.localToWorld(V3(-0.12, 0.05, BAU_D + 0.03));
    const pMen = misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...maoAte('menino', 1, borda) }, ease(t, 62.9, 63.4));
    pessoa('menino', FX + 0.12, 0.22, { e: t < 63.5 ? 'calmo' : t < 64.0 ? 'surprised' : 'alegre', blink: false, look: 0.6, ...pMen, lean: 4 }, L);
    pessoa('irma', FX + 0.98, 0.22, { e: t < 63.6 ? 'calmo' : t < 64.1 ? 'surprised' : 'alegre', blink: false, look: -0.6, ...misturaPose(SOLTO, PEDE, ease(t, 63.7, 64.0)) }, L);
    glow(FX + 0.55, 0.62, -0.3, 0.9 + 0.5 * ab, 0.7 * ab, 0.6 + 0.3 * ab);
    estrelas(V3(FX + 0.55, 0.66, 0.0), ease(t, 63.7, 64.1), t, 0.22, 0.11);
    _obj = ['baú', [BAU]]; _objMin = t > 63.75 ? 0.25 : 0;
  } else if (t < 66.72) {
    // ——— 27 · "dividir a glória com Cristo,": Jesus com a mão no ombro do menino, os dois na luz; em "glória" a luz dourada cresce atrás deles e o céu doura ———
    _cena = '27 glória'; _foco = ['jesus', 'menino']; _alt = 0.4;
    const gl = ease(t, 65.36, 66.3);
    L = ambiente(AMB.tarde, AMB.gloria, 0.15 + 0.6 * gl);
    camAt([KX - 0.02, 1.22, 4.5], [KX - 0.02, 1.05, 0], 38);
    poe('menino', KX + 0.3, 0.15); poe('jesus', KX - 0.25, 0.21);
    luzCeu(0.45 + 0.4 * gl, V3(KX + 0.05, 12, -10), KX + 0.05, -1.6, 0.1 * gl, 0.8, 1.2);
    const om = doCartao('menino', 214, 475);
    pessoa('jesus', KX - 0.25, 0.21, { e: 'alegre', blink: false, look: 0.5, cima: 0.3 * gl, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...maoAte('jesus', 1, V3(om.x, om.y, 0.21)) }, ease(t, 64.8, 65.2)) }, L);
    pessoa('menino', KX + 0.3, 0.15, { e: 'alegre', blink: false, look: -0.5, cima: 0.6 * gl, ...misturaPose(SOLTO, PEITO2, ease(t, 65.5, 65.9)) }, L);
  } else if (t < 69.44) {
    // ——— 28 · "mas passando junto pelo peso do caminho…": Jesus e o menino levam uma tora apoiada nos OMBROS (a tora fica atrás dos cartões; as mãos por cima).
    //          28a (câmera 3/4 fixa): andam juntos. 28b, em "peso" (68,0), plano próximo: a ponta do menino desce, Jesus a levanta e eles seguem ———
    const b = t >= 67.95;
    _cena = b ? '28b peso' : '28a caminho'; _foco = ['jesus', 'menino']; _alt = b ? 0.3 : 0.25;   // [revisão 056] plano próximo do "peso" ≥ 25% (pedido do revisor), com folga
    L = ambiente(AMB.tarde, AMB.dourado, ease(t, 66.8, 69.4) * 0.5);
    const andaA = clamp((t - 66.8) / 1.15), andaB = clamp((t - 68.8) / 0.64), d = 0.85 * (1.15 * andaA + 0.64 * andaB), anda = (t > 66.8 && t < 67.95) || t > 68.8;
    const jx = KX - 0.1 + d, mx = KX + 0.75 + d, verga = ease(t, 68.0, 68.25) * (1 - ease(t, 68.4, 68.8)), ergue = ease(t, 68.2, 68.65);
    if (!b) camAt([KX + 2.2, 1.47, 6.36], [KX + 0.74, 0.75, 0], 40);
    else camMove(t, 68.8, 69.44, [KX + 2.65, 1.26, 4.31], [KX + 3.1, 1.26, 4.31], [KX + 1.29, 0.8, 0], [KX + 1.74, 0.8, 0], 40);
    poe('jesus', jx, 0.12); poe('menino', mx, 0.18);
    _pose.menino = { bob: -0.04 * verga };
    const A = poseCartao('jesus', 408, 452), Bp = poseCartao('menino', 214, 436);   // ponta do ombro de Jesus (abaixo da barba) e ombro do menino
    A.y += 0.05 * ergue; Bp.y += -0.06 * verga + 0.07 * ergue;
    const atras = P => P.add(P.clone().sub(cam.position).normalize().multiplyScalar(0.04));   // 4 cm para trás no raio da câmera: sempre atrás dos cartões na imagem
    atras(A); atras(Bp);
    TORA.visible = true; const dir = Bp.clone().sub(A), u = dir.clone().normalize();
    const a0 = A.clone().addScaledVector(u, -0.3), b0 = Bp.clone().addScaledVector(u, 0.03), dd = b0.clone().sub(a0);
    TORA.position.copy(a0).addScaledVector(dd, 0.5); TORA.quaternion.setFromUnitVectors(V3(0, 1, 0), u); TORA.scale.set(1, dd.length() / 1.5, 1);
    const mJ = A.clone().addScaledVector(u, 0.22).add(V3(0, 0.02, 0)), mM = Bp.clone().addScaledVector(u, -0.12).add(V3(0, 0.02, 0));
    pessoa('jesus', jx, 0.12, { e: 'alegre', blink: false, look: 0.6, ...maoAte('jesus', 1, mJ), armL: 0.3, bendL: -0.3, ...(anda ? passo(t, 7) : {}) }, L);
    pessoa('menino', mx, 0.18, { e: verga > 0.3 ? 'tired' : 'alegre', blink: false, look: -0.5, ...maoAte('menino', -1, mM), armR: 0.3, bendR: -0.3, bob: -0.04 * verga, ...(anda ? passo(t, 8, 1) : {}) }, L);
  } else {
    // ——— 29 · "e isso mexe com a gente num lugar bem profundo.": no fim da trilha, close do menino, mão no peito; a luz no peito cresce em "profundo" ———
    _cena = '29 profundo'; _foco = ['menino']; _alt = 0.45;
    L = ambiente(AMB.dourado);
    const kx = KX + 3.6, kz = 0.18;
    camMove(t, 69.44, DUR, [kx, 1.02, 2.55], [kx, 1.0, 2.25], [kx, 0.9, 0], [kx, 0.88, 0], 38);
    glow(kx + 0.6, 1.6, -6, 5, 0.35);
    pessoa('menino', kx, kz, { e: t < 70.4 ? 'calmo' : t < 71.9 ? 'serenoSorri' : 'alegre', blink: false, look: 0, ...misturaPose(SOLTO, PEITO2, ease(t, 69.6, 70.1)) }, L);
    glowPeito('menino', 0.45 + 0.4 * ease(t, 71.6, 72.4), 1.4 + 0.3 * ease(t, 71.6, 72.4));
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) { GLOWS.forEach(m => m.visible = false); LUZES.forEach(m => m.visible = false); ESTRELAS.forEach(m => m.visible = false); }
  R.render(scene, cam);
}

// a roda de mãos dadas (08): quatro pessoas num arco, cada mão no meio do caminho até a do vizinho
function roda(t, x0, z0, L) {
  const lista = [['h3', -0.85, 0.4], ['m2', -0.35, -0.4], ['velho', 0.35, -0.4], ['menina', 0.85, 0.4]];   // arco fechado em profundidade
  lista.forEach(([k, dx, dz]) => poe(k, x0 + dx, z0 + dz));
  lista.forEach(([k, dx, dz], i) => {
    const viz = (j, side) => { const [k2] = lista[j]; const a = doCartao(k, side > 0 ? 386 : 214, 455), b = doCartao(k2, side > 0 ? 214 : 386, 455); return V3((a.x + b.x) / 2, Math.min(a.y, b.y) - 0.3, z0 + dz + 0.02); };
    const dE = i > 0 ? maoAte(k, -1, viz(i - 1, -1)) : { armL: 0.3, bendL: -0.3 }, dD = i < lista.length - 1 ? maoAte(k, 1, viz(i + 1, 1)) : { armR: 0.3, bendR: -0.3 };
    pessoa(k, x0 + dx, z0 + dz, { e: 'alegre', blink: B(t, i + 3), look: dx < 0 ? 0.3 : -0.3, cima: 0.3, ...dE, ...dD }, L);
  });
}
// a corrente: dos pulsos (quando presos) até a estaca; tb = instante em que se solta (os elos caem no chão e ficam lá)
function corrente(t, tb, pose) {
  const S = V3(AX - 0.32, 0.32, 0.5);
  let Mo;
  if (pose) { const hl = bracoPos(pose, -1).mao, hr = bracoPos(pose, 1).mao; Mo = doCartao('menino', (hl[0] + hr[0]) / 2, (hl[1] + hr[1]) / 2 + 10).add(V3(0, 0, 0.06)); }
  ELOS.forEach((m, i) => { const f = (i + 0.5) / ELOS.length; m.visible = true;
    if (t < tb && Mo) { const P0 = Mo.clone().lerp(S, f); P0.y -= Math.sin(Math.PI * f) * 0.12; m.position.copy(P0); m.rotation.set(0, i % 2 ? Math.PI / 2 : 0, Math.atan2(S.y - Mo.y, S.x - Mo.x)); return; }
    const base = _eloBase(i, Mo, S), a = Math.max(0, t - tb - i * 0.02), y = Math.max(0.02, base.y - 4.9 * a * a);
    m.position.set(base.x + (i - 5) * 0.004 * Math.min(a, 0.3) * 10, y, base.z); m.rotation.set(y <= 0.021 ? Math.PI / 2 : 0, i % 2 ? Math.PI / 2 : 0, 0.3 * i);
  });
  ALGEMAS.forEach((m, j) => { m.visible = true;
    if (t < tb && Mo) { m.position.copy(Mo).add(V3((j ? 1 : -1) * 0.035, 0.01, 0.01)); m.rotation.set(0, Math.PI / 2, 0); return; }
    const a = Math.max(0, t - tb), y = Math.max(0.03, 0.42 - 4.9 * a * a); m.position.set(AX + (j ? 0.12 : -0.1), y, 0.3 + j * 0.05); m.rotation.set(y <= 0.031 ? Math.PI / 2 : 0, 0, 0); });
}
// posição de cada elo no instante da quebra (a corrente presa aos pulsos juntos na pose MAOS_JUNTAS)
function _eloBase(i, Mo, S) { const hl = bracoPos(MAOS_JUNTAS, -1).mao, hr = bracoPos(MAOS_JUNTAS, 1).mao; const M0 = V3(AX + ((hl[0] + hr[0]) / 2 + 0 - 300) * 0.002 * 0.72, (1000 - ((hl[1] + hr[1]) / 2 + 10)) * 0.002 * 0.72, 0.22);   // = doCartao do menino em (AX, 0.16) com o cartão de frente
  const f = (i + 0.5) / ELOS.length, P = M0.clone().lerp(S, f); P.y -= Math.sin(Math.PI * f) * 0.12; return P; }

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro(); if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`); r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
