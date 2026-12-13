// 061 · Romanos 5 — a esperança não decepciona (narração 058_romanos-5-esperanca.mp3, 58,56 s; a última palavra termina em 58,64) — estilo Cartoon 3D.
// Ensino em quadros (modelo: 056-romanos8 e 048-pedras-vivas): cada ideia vira um quadrinho com personagens, sem texto, letras ou números. Sem clarão.
// Deus só como LUZ (brilho no céu, coluna de luz que desce, luz no peito ATRÁS do cartão, luzinha nas mãos). Jesus aparece como pessoa. Sem cruz, sem sangue.
// O "a gente"/"você" da narração é o menino de verde (menino). Paulo conta (pátio). A AUDIT é a de 058-visao-jope, com regras novas (ver auditoria()).
// Lugares: campo do menino (x = 0), campo da treta (x = 200), pátio de Paulo (x = 400), campo da chuva e da árvore (x = 600), a pedra (x = 800),
// a porta da graça (x = 1000), o riacho (x = -200), o morro do amanhecer (x = -400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 58.7;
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
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); gl_FragColor = vec4(mix(hor, top, smoothstep(0., .3, y)),1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); ceu.renderOrder = -10; scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
const LUGARES = [0, 200, 400, 600, 800, 1000, -200];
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


// ——— A PORTA DA GRAÇA (x = 1000): um muro de pedra no campo com uma porta grande de madeira (dobradiça à DIREITA, abre para DENTRO) ———
const DX = 1000;
const PW = 1.4, PH = 2.5, PZ = -0.9;                  // folha 1,4 × 2,5; a dobradiça fica em (DX + 0,7, PZ); face da frente do muro em z = -0,85
const HINGE = V3(DX + PW / 2, 0, PZ);
const PHI_MAX = 1.2;                                   // ângulo final da folha (rad), para dentro
let PORTA;
{ campo(DX, '#c4c482');
  oliveira(DX - 5.5, -5.5, 1.0); oliveira(DX + 6.5, -6.5, 1.1); palmeira(DX - 9, -9, 4.2);
  for (const [x, z, s] of [[-3.4, 0.6, 0.6], [3.8, 0.9, 0.5], [5.6, -2.0, 0.6]]) arbusto(DX + x, z, s);
  const muroTx = textura('#d8c8a8', g => { g.strokeStyle = 'rgba(90,70,50,.35)'; g.lineWidth = 5; for (let y = 0; y <= 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 64) % 2 ? 0 : 64; x < 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } } }, 2);
  const muro = toon('#ffffff', { map: muroTx });
  for (const s of [-1, 1]) OBST.push({ m: add(scene, new THREE.Mesh(box(4, 3.2, 0.3), muro), DX + s * (PW / 2 + 2), 1.6, -1.0, 0.04), o: 'muro' });
  OBST.push({ m: add(scene, new THREE.Mesh(box(PW + 0.02, 0.7, 0.3), muro), DX, PH + 0.35, -1.0, 0.04), o: 'verga' });
  add(scene, new THREE.Mesh(box(PW + 8.3, 0.22, 0.42), toon('#c8945a')), DX, 3.3, -1.0, 0.03);
  // a folha: pivô na dobradiça (direita); a folha vai para -x no local; rotation.y = -φ abre para dentro (-z)
  PORTA = new THREE.Group(); PORTA.position.copy(HINGE); scene.add(PORTA);
  const folha = add(PORTA, new THREE.Mesh(box(PW, PH, 0.1), toon('#9a6a3e')), -PW / 2, PH / 2, 0, 0.02);
  for (const dx of [-0.42, 0, 0.42]) add(folha, new THREE.Mesh(box(0.06, PH - 0.12, 0.02), toon('#7a5030')), dx, 0, 0.06, 0);
  for (const dy of [-0.8, 0.8]) add(folha, new THREE.Mesh(box(PW - 0.1, 0.08, 0.02), toon('#7a5030')), 0, dy, 0.065, 0);
  add(folha, new THREE.Mesh(esfera(0.055, 10, 8), toon('#e0b040')), -PW / 2 + 0.16, -0.2, 0.09, 0.012);
}
const PORTA_LUZ = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 226, 160))); scene.add(m); return m; });   // a luz do lado de dentro (só aparece pelo vão)
const FRESTA = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 150))); FRESTA.rotation.x = -Math.PI / 2; scene.add(FRESTA);   // luz no chão, saindo por baixo da porta
// a folha: ponto (r da dobradiça, altura y) na face da frente, em coordenadas do mundo
// [regra 16/24] o ponto da folha visto pela câmera, levado para o plano do cartão de k (raio câmera→ponto ∩ plano do cartão): a mão desenhada cai em cima da folha na tela
function noPlano(k, P) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), d = P.clone().sub(cam.position), s = m.position.clone().sub(cam.position).dot(n) / d.dot(n); return cam.position.clone().addScaledVector(d, s); }
const pontoFolha = (r, y) => { PORTA.updateMatrixWorld(true); return PORTA.localToWorld(V3(-r, y, 0.06)); };

// ——— A PEDRA (x = 800): a pedra grande que o menino empurra ———
const RX = 800;
const PEDRA_R = 0.42;
let PEDRA;
{ campo(RX, '#c8be86');
  oliveira(RX - 5, -5.2, 1.0); oliveira(RX + 7, -7, 1.1); palmeira(RX + 10, -10, 4.2);
  for (const [x, z, s] of [[-3.2, -2.2, 0.6], [4.4, -3.0, 0.6], [-5.5, 1.2, 0.5]]) arbusto(RX + x, z, s);
  PEDRA = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(PEDRA_R, 1), toon('#a8957a')), RX + 0.74, PEDRA_R * 0.96, 0, 0.03);
  OBST.push({ m: PEDRA, o: 'pedra' });
  for (let i = 0; i < 6; i++) { const a = i * 2.1, b = i * 1.7, dv = V3(Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)).normalize(); add(PEDRA, new THREE.Mesh(esfera(0.05 + rnd(i) * 0.03, 8, 6), toon('#958268')), dv.x * 0.28, dv.y * 0.28, dv.z * 0.28, 0); }   // manchinhas (dão para ver a pedra rolar)
}

// ——— A ÁRVORE (no campo da chuva, x = 600 + 3,0): muda que cresce, enverga no vento e dá o fruto dourado ———
const ARV = new THREE.Group(); scene.add(ARV); ARV.position.set(AX + 3.0, 0, -0.1);
const TRONCO = add(ARV, new THREE.Mesh(cil(0.06, 0.09, 1.2, 10), toon('#8a6038')), 0, 0.6, 0, 0.02);
const COPA = new THREE.Group(); COPA.position.y = 1.25; ARV.add(COPA);
for (const [dx, dy, r, c] of [[0, 0.22, 0.42, '#5aa848'], [-0.32, 0.02, 0.3, '#4f9a40'], [0.32, 0.04, 0.32, '#62b050'], [0.0, 0.5, 0.3, '#6abc58']]) add(COPA, new THREE.Mesh(esfera(r, 14, 10), toon(c)), dx, dy, 0, 0.025).scale.set(1.1, 0.85, 0.8);
const FRUTO = add(scene, new THREE.Mesh(esfera(0.12, 16, 12), toon('#f2c230', { emissive: new THREE.Color('#7a5a10'), emissiveIntensity: 0.55 })), 0, 0, 0, 0.014);
const CABINHO = add(FRUTO, new THREE.Mesh(cil(0.012, 0.012, 0.08, 6), toon('#6a4a2a')), 0, 0.14, 0, 0.005);
const FOLHINHA = add(FRUTO, new THREE.Mesh(esfera(0.04, 8, 6), toon('#5aa848')), 0.05, 0.15, 0, 0.005); FOLHINHA.scale.set(1.6, 0.5, 0.6);
OBST.push({ x: AX + 3.0, z: -0.1, r: 0.1, o: 'árvore' });
// tamanho (0,45 muda → 1 árvore) e envergada (rad, base fixa)
function arvore(cresce, enverga) { ARV.visible = true; ARV.scale.setScalar(cresce); ARV.rotation.z = enverga; ARV.updateMatrixWorld(true); }
const naArvore = (x, y) => ARV.localToWorld(V3(x, y, 0.1));   // um ponto do tronco/galho, na frente do tronco

// ——— O RIACHO (x = -200): faixa de água que o menino pula ———
const RIO = -200;
{ campo(RIO, '#c0c47e');
  add(scene, new THREE.Mesh(box(0.7, 0.04, 60), toon('#4a9ad8')), RIO, 0.03, -20, 0);
  for (let i = 0; i < 16; i++) add(scene, new THREE.Mesh(box(0.12, 0.01, 0.05), new THREE.MeshBasicMaterial({ color: '#9ccff0' })), RIO - 0.22 + rnd(i * 3) * 0.44, 0.055, 1.8 - i * 1.4 - rnd(i) * 0.6, 0);   // marolinhas (não parecem faixa de estrada)
  for (const s of [-1, 1]) for (let i = 0; i < 14; i++) add(scene, new THREE.Mesh(esfera(0.08 + rnd(i * 5 + s) * 0.06, 8, 6), pedraMat[i % 4]), RIO + s * (0.4 + rnd(i) * 0.06), 0.04, 2.4 - i * 1.3, 0.012).scale.y = 0.5;
  oliveira(RIO - 4.8, -5, 1.0); oliveira(RIO + 5.5, -6.5, 1.1); palmeira(RIO + 9, -9, 4.4);
  for (const [x, z, s] of [[-3, -2.4, 0.6], [3.2, -1.8, 0.5]]) arbusto(RIO + x, z, s);
}

// ——— O MORRO DO AMANHECER (x = -400) ———
const KX = -400;
{ campo(KX, '#c8c088');
  oliveira(KX - 4.4, -4.8, 1.0); oliveira(KX + 6.8, -6.2, 1.1);
  for (const [x, z, s] of [[-2.8, -2.0, 0.6], [3.6, -1.6, 0.5]]) arbusto(KX + x, z, s);
}

// ——— nuvem cinza ("carne") e chuva ———
const NUVEM = new THREE.Group(); scene.add(NUVEM);
const NUV_MAT = toon('#8a8c98');
for (const [dx, dy, r] of [[0, 0, 0.42], [-0.45, -0.06, 0.32], [0.46, -0.05, 0.34], [0.18, 0.2, 0.3], [-0.2, 0.18, 0.28]]) add(NUVEM, new THREE.Mesh(esfera(r, 16, 10), NUV_MAT), dx, dy, 0, 0.02).scale.set(1.2, 0.85, 0.9);
const CHUVA = Array.from({ length: 18 }, () => { const m = new THREE.Mesh(cil(0.008, 0.008, 0.16, 4), new THREE.MeshBasicMaterial({ color: '#a8c4e8' })); scene.add(m); return m; });
function chuva(t, base, k, s = 1) { // gotas caindo da nuvem, ATRÁS do cartão (z da nuvem − 0,3); k = 0..1 quanto chove
  CHUVA.forEach((m, i) => { const per = 0.55, ph = (t / per + rnd(i * 3.1)) % 1; m.visible = rnd(i * 9.7) < k;
    m.position.set(base.x + (rnd(i * 7.3) - 0.5) * 1.1 * s, base.y - 0.25 - ph * base.y, base.z - 0.3 + (rnd(i * 5.1) - 0.5) * 0.1); }); }
function nuvem(P, s, cinza = 0) { NUVEM.visible = true; NUVEM.position.copy(P); NUVEM.scale.setScalar(s); NUV_MAT.color.set(mixc('#7a84a8', '#4a5478', cinza)); }   // [revisão 061] nuvem de chuva azulada (nunca cinza neutro no topo do quadro)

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
function glow(x, y, z, s, o, sy) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return null; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = o; m.userData = {}; return m; }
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
  filho: { pele: '#c99a72', manto: '#3a7ac8', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto' },
  irma: { pele: '#d9a87e', manto: '#9a5ac0', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
};
const HD = { paulo: 2.4, menino: 2.2, jesus: 2.0, filho: 1.8, irma: 1.8 };
const ESC = { menino: 0.72, filho: 0.72, irma: 0.72 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.2, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
const _maos = {};   // [revisão 061] onde estão as mãos de cada um (mundo), para a AUDIT: mão alheia no rosto = ERRO
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function pessoa(k, x, z, p, luzc, y = 0) {
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, ch: 0, e: p.e, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0 };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 }, sd).mao; return poseCartao(k, u, v); });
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
const PEDE = { ...ik(-1, 220, 560), ...ik(1, 380, 560), palmas: true };      // [revisão 061] mãos abertas mais altas e juntas (v 560, u ±80)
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
  const m = glow(P.x + back.x * 0.12, P.y, P.z + back.z * 0.12, s * sc, o, s * sc * 1.05); if (m) m.userData.dono = k; }   // [055] o glow sabe de quem é (AUDIT: nunca passa do topo da cabeça)


const TESTE_URL = new URLSearchParams(location.search).get('teste') || '';

// ——— poses e gestos desta história ———
const MAO_SOLTA = s => bracoPos(SOLTO, s).mao;
// [lição 054] interpola o ALVO da mão (u, v), nunca os ângulos
const alvo = (side, A, B, k) => ik(side, lerp(A[0], B[0], k), lerp(A[1], B[1], k));
const CRUZA_E = [372, 566], CRUZA_D = [226, 574];                       // braços cruzados (como o p.cruza do toon2), feitos com o ik para poder descruzar animado
const CONCHA = { ...ik(-1, 246, 612), ...ik(1, 354, 612), palmas: true };   // as duas mãos abertas à frente do peito, recebendo
const RECEBE = { ...ik(-1, 268, 620), ...ik(1, 332, 620) };              // [revisão 061] as mãos juntas em concha, para cima, à frente da barriga (sem palmas: não parece "não")
const APONTA_E = { armR: 0.3, bendR: -0.3, ...ikBaixo(-1, 60, 260), dedoE: true };   // [reconferência] aponta para CIMA e para fora, à esquerda, longe da cabeça (cotovelo o mais baixo possível)
// [revisão 061] ik com o cotovelo ABAIXO (das duas soluções, a de cotovelo mais baixo): mão no ombro de alguém sem o cotovelo em "^"
function ikBaixo(side, u, v) {
  const sx = OMBRO[side], sy = 455, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, ey = Math.cos(a1); if (!best || ey > best.ey) best = { ey, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const uvNoCartao = (k, Wp) => { const [u, v] = paraCartao(k, noPlano(k, Wp)); return desgira(k, u, v); };
const APONTA = { armL: 0.3, bendL: -0.3, ...ik(1, 560, 400), dedo: true };   // aponta para o alto à direita, longe da cabeça (cotovelo abaixo do ombro)
// luz que "derrama": a coluna desce do céu até o chão (desce 0..1), sempre ATRÁS de quem a recebe
function luzDerrama(k, src, fx, fz, desce = 1, larg = 1, topo = null) {
  luzCeu(k, src, fx, fz, 0, 0.8, larg);
  if (k <= 0.001) return;
  const base = lerp(topo ?? src.y - 1, 0, desce); FEIXE.position.y = base; FEIXE.scale.y = src.y + 4 - base; FEIXE.material.opacity = Math.min(1, 0.95 * k);   // [revisão 061] mais opaca; topo = de onde a coluna começa a descer (já visível)
  CHAOLUZ.material.opacity = 0.25 * k * desce;
}

// ——— câmera e luz ———
let _alvo = V3(0, 0, 0);
function camAt(p, l, fov = 40) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 40, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
const AMB = {
  dia: { top: '#3a86e0', hor: '#cfe2f4', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0' },
  tarde: { top: '#4a7ac8', hor: '#cfe2f4', hs: '#fff0da', hg: '#8a7458', hi: 2.2, kc: '#ffe2b8', ki: 1.9, luz: '#fff2e0', fog: '#f4d6b0' },
  amanhecer: { top: '#5a7ac8', hor: '#f8c898', hs: '#fff0e0', hg: '#8a7458', hi: 2.15, kc: '#ffd4a8', ki: 1.7, luz: '#fff2e6', fog: '#f0c8a0' },
  // chuva: céu azul-acinzentado, mas AZUL (max−min na tela ≥ 25: nunca cinza puro, regra 23)
  chuva: { top: '#4a5e94', hor: '#a0aed0', hs: '#e0e4f0', hg: '#5a5a66', hi: 1.9, kc: '#d8dcec', ki: 1.1, luz: '#e4e6f0', fog: '#a8b0c8' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  // [regra 23] chuva → tarde: o horizonte fica azul (#cfe2f4 na tarde) (a mistura direta acinzenta o céu)
  const CT = a === AMB.chuva && b === AMB.tarde;
  const mc = (x, y, PAR) => { if (!b) return x; const P = [x, ...PAR, y], n = P.length - 1, i = Math.min(Math.floor(k * n), n - 1); return mixc(P[i], P[i + 1], k * n - i); };
  skyMat.uniforms.top.value.set(mc(a.top, b?.top, CT ? ['#4a70c0'] : [])); skyMat.uniforms.hor.value.set(mc(a.hor, b?.hor, CT ? ['#b8cae8'] : []));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  return m(a.luz, b?.luz);
}

// ——— frases e quem cada uma cita ([052] quem a frase cita entra no _foco) ———
const CITA = [
  [1.04, 2.45, ['paulo']],             // "Paulo chega falando que"
  [2.48, 3.9, ['jesus']],              // "pela fé em Jesus"
  [13.82, 16.2, ['jesus']],            // "por Jesus a gente ganha acesso a essa graça"
  [23.04, 24.05, ['paulo']],           // "aí Paulo manda que"
];

// ——— conferência (AUDIT, copiada de 058-visao-jope: rosto REAL da pose [051], ajoelhado com câmera baixa e quem a frase cita [052]) ———
// + [056] brilho médio > 215 · [055] glow preso a alguém passando do topo da cabeça · [regra 23] céu cinza · [regra 24] folha de porta: ninguém no caminho
//   da folha e uma mão na folha enquanto ela abre · [053] passos com deslocamento real em x e z (r.passos) · chuva atrás do cartão não conta como partícula no rosto
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _parts = [], _t = 0, _porta = null, _transf = null;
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
    passos: vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => ({ k, x: c.m.position.x, z: c.m.position.z })),
    cima: Object.fromEntries(_cima.map(k => [k, cards[k].m.visible ? (_pose[k] || {}).cima || 0 : -1])), caixas: [], particulas: [] };
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position;
    const T = topoCartao(k), Fw = rostoCartao(k), topo = T.y - P.y;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]))
      .concat([75, 525].flatMap(u => [925, 150].map(v => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z)[0]; })));   // [reconferência 061] os mesmos cantos com a inclinação REAL (lean) da pose
    const yTopo = proj(T.x, T.y, T.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(Fw.x, Fw.y, Fw.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    for (const [o, oc] of vis) { if (o === k) continue; const om = oc.m, d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = topoCartao(o);
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    const fr = 0.24 * s;
    // [revisão 061] mão de OUTRO personagem dentro da caixa do rosto (na tela) = ERRO
    { const cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * fr * ax, Fw.y + sy * fr, Fw.z + sx * fr * az)));
      const bx0 = Math.min(...cs.map(c => c[0])), bx1 = Math.max(...cs.map(c => c[0])), by0 = Math.min(...cs.map(c => c[1])), by1 = Math.max(...cs.map(c => c[1]));
      for (const [o, hs] of Object.entries(_maos)) { if (o === k || !cards[o].m.visible) continue;
        for (const Hm of hs) { const q = proj(Hm.x, Hm.y, Hm.z); if (q[0] > bx0 && q[0] < bx1 && q[1] > by0 && q[1] < by1) res.caixas.push(`mão de ${o} no rosto de ${k}`); } } }
    for (const [nome, o] of _parts) { if (!visivel(o) || (o.material && o.material.opacity < 0.05)) continue; const Q = o.getWorldPosition(new THREE.Vector3()), dq = cam.position.distanceTo(Q);
      const lx = (Q.x - Fw.x) * ax + (Q.z - Fw.z) * az, ly = Q.y - Fw.y;
      if (dq < dF && Math.abs(lx) < fr && Math.abs(ly) < fr) res.particulas.push(`partícula (${nome}) no rosto de ${k}`);
      else if (Math.abs(lx) < fr && Q.y > T.y && Q.y < T.y + 0.5 && dq < dF + 0.5 && !(nome === 'chuva' && dq > dF + 0.1)) res.particulas.push(`partícula (${nome}) acima da cabeça de ${k}`); }
    // [055] glow preso a esta pessoa (glowPeito, luz nas mãos): a parte visível (70% do raio) não passa do topo da cabeça na projeção
    for (const g of GLOWS) { if (!g.visible || g.userData.dono !== k) continue; const hs = 0.7 * g.scale.y / 2, gy = proj(g.position.x, g.position.y + hs, g.position.z)[1];
      const gx0 = proj(g.position.x - 0.7 * g.scale.x / 2 * ax, g.position.y, g.position.z - 0.7 * g.scale.x / 2 * az)[0], gx1 = proj(g.position.x + 0.7 * g.scale.x / 2 * ax, g.position.y, g.position.z + 0.7 * g.scale.x / 2 * az)[0];
      const hx0 = proj(T.x - fr * ax, T.y, T.z - fr * az)[0], hx1 = proj(T.x + fr * ax, T.y, T.z + fr * az)[0];
      if (gy > yTopo - 0.005 && Math.max(gx0, gx1) > Math.min(hx0, hx1) && Math.min(gx0, gx1) < Math.max(hx0, hx1)) res.caixas.push(`glow de ${k} passa do topo da cabeça (auréola)`); }
  }
  res.particulas = [...new Set(res.particulas)];
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
    for (const o of OBST) {
      if (o.m) { if (!visivel(o.m)) continue; const b = new THREE.Box3().setFromObject(o.m, true);
        for (const u of [-0.2, 0, 0.2]) for (const h of [0.08, 0.5]) if (b.containsPoint(V3(P.x + u * sc * ax, P.y + h * sc, P.z + u * sc * az))) { res.dentro.push(`${k} dentro de ${o.o}`); break; } }
      else if (P.y < 0.3 && Math.hypot(P.x - o.x, P.z - o.z) < o.r + 0.15) res.dentro.push(`${k} dentro de ${o.o}`); } }
  res.dentro = [...new Set(res.dentro)];
  if (_obj) { res.objChave = { nome: _obj[0], alt: altObj(_obj[1]) }; if (_objMin && res.objChave.alt < _objMin) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} com ${(res.objChave.alt * 100).toFixed(0)}% < ${(_objMin * 100).toFixed(0)}% da altura`); }
  // [052] pose no chão sem ângulo de cima não existe: ajoelhado > 0,5 com câmera y − alvo.y < 1,2 = ERRO
  for (const [k] of vis) { const aj = (_pose[k] || {}).aj || 0, dy = cam.position.y - _alvo.y;
    if (aj > 0.5 && dy < 1.2) res.caixas.push(`${k} AJOELHADO (${aj.toFixed(2)}) com câmera baixa: y − alvo.y = ${dy.toFixed(2)} < 1,2`); }
  // [052] quem a frase cita entra no _foco
  for (const [a, b, nomes] of CITA) if (_t >= a && _t < b) for (const k of nomes) if (!_foco.includes(k)) res.caixas.push(`${k} é citado na frase (${a.toFixed(2)}–${b.toFixed(2)}) e está fora do _foco`);
  // [regra 23] céu cinza: max−min RGB < 25 com luminância < 230 (o shader do céu escreve a cor linear direto na tela)
  if (visivel(ceu)) for (const [nome, c] of [['alto', skyMat.uniforms.top.value], ['horizonte', skyMat.uniforms.hor.value]]) { const r = c.r * 255, g = c.g * 255, b = c.b * 255, lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (Math.max(r, g, b) - Math.min(r, g, b) < 25 && lum < 230) res.caixas.push(`céu cinza no ${nome} (max−min ${(Math.max(r, g, b) - Math.min(r, g, b)).toFixed(0)}, lum ${lum.toFixed(0)})`); }
  // [regra 24] folha de porta: ninguém no caminho que a folha ainda vai varrer; enquanto ela se move, a mão de quem abre fica na folha (≤ 0,06 na tela)
  if (_porta) { const { phi, movendo, mao, folha } = _porta;
    for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
      for (const u of [-0.2, 0, 0.2]) { const px = P.x + u * sc * ax, pz = P.z + u * sc * az, dx = px - HINGE.x, dz = pz - HINGE.z, d = Math.hypot(dx, dz), ang = Math.atan2(-dz, -dx);
        if (d < PW + 0.1 && ang > phi - 0.02 && ang < PHI_MAX + 0.15) { res.caixas.push(`${k} no caminho da folha da porta (d ${d.toFixed(2)}, ângulo ${ang.toFixed(2)})`); break; } } }
    if (movendo) { if (!mao) res.caixas.push('porta se move sem mão na folha'); else { const A = proj(mao.x, mao.y, mao.z), Bp = proj(folha.x, folha.y, folha.z), dd = Math.hypot(A[0] - Bp[0], (A[1] - Bp[1]) * H / W);
      if (dd > 0.06) res.caixas.push(`porta se move com a mão longe da folha (${dd.toFixed(3)})`); } } }
  // [regra 29] o que o versículo transforma: ≥ 15% do quadro na palavra e, no fim do plano, deslocado ≥ 15% da altura na tela
  if (_transf) { const { nome, objs, P0, P, naPalavra, fim } = _transf, al = altObj(objs);
    if (naPalavra && al < 0.15) res.caixas.push(`TRANSFORMADO ${nome} com ${(al * 100).toFixed(0)}% < 15% do quadro`);
    if (fim) { const a = proj(P0.x, P0.y, P0.z), b = proj(P.x, P.y, P.z), d = Math.hypot((a[0] - b[0]) * W / H, a[1] - b[1]) / 2;
      res.transfMov = +d.toFixed(3); if (d < 0.15) res.caixas.push(`TRANSFORMADO ${nome} se moveu só ${(d * 100).toFixed(0)}% da altura (< 15%)`); } }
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
// [revisão 061, item 8] cor média das 80 linhas do TOPO do quadro renderizado (o céu que aparece de fato)
function topoQuadro() { const gl = R.getContext(), n = 80, b = new Uint8Array(W * n * 4); gl.readPixels(0, H - n, W, n, gl.RGBA, gl.UNSIGNED_BYTE, b); const c = [0, 0, 0]; let m = 0;
  for (let i = 0; i < b.length; i += 4 * 13) { c[0] += b[i]; c[1] += b[i + 1]; c[2] += b[i + 2]; m++; } return c.map(v => v / m); }
function brilhoQuadro() { const gl = R.getContext(); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _buf); let s = 0, n = 0;
  for (let i = 0; i < _buf.length; i += 4 * 97) { s += 0.299 * _buf[i] + 0.587 * _buf[i + 1] + 0.114 * _buf[i + 2]; n++; } return s / n; }

// ——— a porta: ângulo no tempo (abre em "abre", 17,76) ———
const phiPorta = t => PHI_MAX * ease(t, 17.4, 18.3);
// Jesus segura a porta pela folha (r = 0,5 da dobradiça, altura 1,0 m) com a mão ESQUERDA
const FOLHA_R = 0.5, FOLHA_Y = 0.85;
// lugar de cada um diante da porta
const JX = DX + 0.75, JZ = -0.35, MZ0 = 0.0, MX = DX - 0.15;
// de mãos dadas: a mão ESQUERDA de Jesus (x jx) e a DIREITA do menino (x mx, à esquerda dele), no meio dos dois ombros
const maosDadas = (jx, mx) => V3((jx - 0.172 + mx + 0.124) / 2, 0.74, (JZ + MZ0) / 2);
// o elenco da porta (lição 042): Jesus fica no lugar dele em todos os planos dali
function portaCena(t) {
  const phi = phiPorta(t); PORTA.rotation.y = -phi; PORTA.updateMatrixWorld(true);
  const ab = phi / PHI_MAX;
  // a luz do lado de dentro: grande, ATRÁS do muro (só aparece pelo vão); cresce com a abertura, devagar
  PORTA_LUZ.forEach((m, i) => { m.visible = true; m.position.set(DX + [0, -0.2, 0.3][i], [1.3, 1.0, 1.8][i], [-1.6, -2.4, -3.2][i]); m.quaternion.copy(cam.quaternion); m.scale.setScalar([2.6, 3.6, 4.4][i]); m.material.opacity = [0.62, 0.42, 0.3][i] * (0.08 + 0.92 * ab); });
  return phi;
}

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k];
  for (const k in _maos) delete _maos[k];
  GLOWS.forEach(m => { m.visible = false; m.userData = {}; }); _gi = 0; GOTAS.forEach(m => { m.visible = false; m.userData = {}; }); _go = 0; POEIRA.forEach(m => m.visible = false); _pi = 0;
  LUZES.forEach(m => m.visible = false); ESTRELAS.forEach(m => m.visible = false); CHUVA.forEach(m => m.visible = false); NUVEM.visible = false;
  FEIXE.position.y = 0; FEIXE.material.color.set('#ffffff'); SOL.material.color.set('#ffffff'); PORTA_LUZ.forEach(m => m.visible = false); FRESTA.visible = false; PORTA.rotation.y = 0;
  ARV.visible = false; FRUTO.visible = false; PEDRA.position.set(RX + 0.74, PEDRA_R * 0.96, 0); PEDRA.rotation.set(0, 0, 0);
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _porta = null; _transf = null;
  _parts = [...CHUVA.map(m => ['chuva', m]), ...ESTRELAS.map(m => ['estrela', m]), ...POEIRA.map(m => ['poeira', m])];
  let L = ambiente(AMB.dia);
  const T = window.TESTE || TESTE_URL;   // casos que PRECISAM falhar (teste das regras da AUDIT)

  if (t < 2.45) {
    // ——— 01 · "tipo assim, Paulo chega falando que,": Paulo entra andando pelo pátio (câmera fixa) e para; em "falando" fala, animado, e ergue o dedo ———
    _cena = '01 Paulo chega'; _foco = ['paulo']; _alt = 0.4;
    camAt([PX + 0.42, 1.3, 5.25], [PX + 0.42, 0.98, 0], 38);
    const k = clamp((t - 0.25) / 1.05), x = lerp(PX + 0.95, PX - 0.1, k), anda = t > 0.25 && t < 1.3, dd = ease(t, 1.8, 2.2);
    pessoa('paulo', x, 0, { e: t < 1.6 ? 'alegre' : fala(t, 1.68, 2.44, 'falaAlegre', 'alegre'), blink: false, look: anda ? -0.6 : 0, ...sobeDedo(dd), ...(anda ? passo(t, 7) : {}) }, L);
  } else if (t < 6.4) {
    // ——— 02 · "pela fé em Jesus,": no campo, Jesus estende a mão aberta; em "fé" o menino põe a mão na mão dele (confia) ———
    // ——— 03 · "a gente já tá 'acertado' com Deus e,": de mãos dadas; em "acertado" a luz de Deus desce atrás dos dois (rampa lenta); em "Deus" os dois olham para o alto ———
    const b = t >= 3.9;
    _cena = b ? '03 acertado' : '02 fé em Jesus'; _foco = ['menino', 'jesus']; _alt = 0.3; _prot = 'menino';
    const lz = ease(t, 4.6, 5.8);
    L = mixc(ambiente(AMB.dia), '#ffe8c0', 0.35 * lz);
    if (!b) camAt([CX - 0.02, 1.15, 4.0], [CX - 0.02, 0.92, 0], 38);
    else camMove(t, 3.9, 6.4, [CX - 0.02, 1.0, 4.9], [CX - 0.02, 1.0, 4.6], [CX - 0.02, 1.2, 0], [CX - 0.02, 1.2, 0], 40);
    FEIXE.material.color.set('#ffdc96'); SOL.material.color.set('#ffe0a0');   // [revisão 061] luz quente (255, 220, 150)
    luzCeu(0.9 * lz, V3(CX - 0.02, 11, -9), CX - 0.02, -1.1, 0, 0.8, 0.5);
    const mx = CX - 0.25, mz = 0.12, jx = CX + 0.22, jz = 0.05;
    poe('menino', mx, mz); poe('jesus', jx, jz);
    const meio = V3(CX + 0.0, 0.68, 0.09), pega = ease(t, 2.75, 3.15), olha = ease(t, 5.6, 5.95);
    const pJ = { armR: 0.3, bendR: -0.3, ...maoAte('jesus', -1, meio.clone().add(V3(0, -0.02, 0))) };
    const pM = { armL: 0.3, bendL: -0.3, ...alvo(1, MAO_SOLTA(1), paraCartao('menino', meio.clone().add(V3(0, 0.02, 0))), pega) };
    pessoa('jesus', jx, jz, { e: 'alegre', blink: false, look: lerp(-0.6, 0, olha), cima: olha, ...pJ }, L);
    pessoa('menino', mx, mz, { e: t < 2.85 ? 'calmo' : 'alegre', blink: false, look: lerp(0.6, 0, olha), cima: lerp(0.3, 1.0, olha), ...pM }, L);
    _cima = t > 5.95 ? ['menino', 'jesus'] : [];
    if (T === 'aureola') glowPeito('menino', 0.8, 2.6);   // TESTE: glow grande demais = auréola (precisa falhar)
  } else if (t < 8.95) {
    // ——— 04 · "do nada, vem uma paz real,": os dois, mais perto; o menino esfrega as mãos, tenso; em "paz" ele solta os ombros, fecha os olhos e sorri;
    //          uma luz quente acende ATRÁS do peito dele; Jesus continua segurando a outra mão ———
    _cena = '04 paz'; _foco = ['menino', 'jesus']; _alt = 0.45; _prot = 'menino';
    L = mixc(ambiente(AMB.dia), '#ffe8c0', 0.35);
    camMove(t, 6.4, 8.95, [CX + 0.05, 0.98, 3.85], [CX + 0.05, 0.98, 3.7], [CX + 0.05, 0.92, 0], [CX + 0.05, 0.92, 0], 38);
    FEIXE.material.color.set('#ffdc96'); SOL.material.color.set('#ffe0a0');   // [revisão 061] luz quente (255, 220, 150)
    luzCeu(0.9, V3(CX - 0.02, 11, -9), CX - 0.02, -1.1, 0, 0.8, 0.5);
    const mx = CX - 0.25, mz = 0.12, jx = CX + 0.22, jz = 0.05;
    poe('menino', mx, mz); poe('jesus', jx, jz);
    const meio = V3(CX + 0.0, 0.68, 0.09), paz = ease(t, 7.85, 8.35);
    const pJ = { armR: 0.3, bendR: -0.3, ...maoAte('jesus', -1, meio.clone().add(V3(0, -0.02, 0))) };
    const esfrega = [262 + 10 * Math.sin(t * 8) * (1 - paz), 640];
    const pM = { ...alvo(-1, esfrega, MAO_SOLTA(-1), paz), ...ik(1, ...paraCartao('menino', meio.clone().add(V3(0, 0.02, 0)))) };
    pessoa('jesus', jx, jz, { e: 'alegre', blink: B(t, 7), look: -0.6, ...pJ }, L);
    pessoa('menino', mx, mz, { e: t < 7.9 ? 'abatido' : t < 8.6 ? 'serenoSorri' : 'alegre', blink: false, look: 0, bob: -0.012 * paz, ...pM }, L);
    glowPeito('menino', 0.7 * ease(t, 7.85, 8.7), 1.3);
  } else if (t < 12.35) {
    // ——— 05 · "como se uma treta antiga finalmente tivesse acabado.": dois meninos de costas um para o outro, braços cruzados, emburrados;
    //          em "finalmente" se olham; em "acabado" descruzam os braços e apertam as mãos, sorrindo ———
    _cena = '05 treta acabou'; _foco = ['menino', 'filho']; _alt = 0.4;
    L = ambiente(AMB.dia);
    camAt([GX, 1.0, 3.6], [GX, 0.8, 0], 38);
    const ax0 = GX - 0.33, bx0 = GX + 0.33; poe('menino', ax0, 0.1); poe('filho', bx0, 0.12);
    const olham = ease(t, 10.45, 10.8), solta = ease(t, 10.95, 11.45), sacode = t > 11.5 && t < 12.15 ? 0.022 * Math.sin((t - 11.5) * 15) : 0;
    const meio = V3(GX, 0.64 + sacode, 0.11);   // [revisão 061] mãos mais altas (v ≈ 560)
    const pA = { ...alvo(-1, CRUZA_E, MAO_SOLTA(-1), solta), ...alvo(1, CRUZA_D, paraCartao('menino', meio), solta) };
    const pB = { ...alvo(-1, CRUZA_E, paraCartao('filho', meio), solta), ...alvo(1, CRUZA_D, MAO_SOLTA(1), solta) };
    const bufa = (s) => t < 10.4 ? -Math.abs(Math.sin((t - 9.4 + s) * 3.2)) * 0.008 : 0;
    pessoa('menino', ax0, 0.1, { e: t < 10.5 ? 'angry' : t < 11.05 ? 'confuso' : 'alegre', blink: false, look: lerp(-0.85, 0.8, olham), bob: bufa(0), ...pA }, L);
    pessoa('filho', bx0, 0.12, { e: t < 10.55 ? 'angry' : t < 11.1 ? 'confuso' : 'alegre', blink: false, look: lerp(0.85, -0.8, olham), bob: bufa(0.5), ...pB }, L);
  } else if (t < 13.75) {
    // ——— 06 · "e o mais doido?": Paulo, perto, espantado, com as palmas abertas ———
    _cena = '06 o mais doido'; _foco = ['paulo']; _alt = 0.4;
    camAt([PX - 0.2, 1.5, 2.95], [PX - 0.2, 1.35, 0], 38);
    pessoa('paulo', PX - 0.25, 0, { e: fala(t, 12.44, 13.4, 'falaSurpreso', 'surprised'), blink: false, look: 0, lean: 3 * ease(t, 12.4, 12.7), ...misturaPose(SOLTO, PEDE, ease(t, 12.4, 12.7)) }, L);
  } else if (t < 22.65) {
    // ——— a porta da graça (lugar DX) ———
    const phi = portaCena(t);
    L = mixc(ambiente(AMB.tarde), '#fff0d8', 0.15);
    if (t < 16.45) {
      // ——— 07 · "por Jesus a gente ganha acesso a essa graça,": câmera fixa de 3/4; Jesus leva o menino pela mão até a porta grande (atravessam o quadro);
      //          em "acesso" param diante dela; em "graça" uma luz quente sai por baixo da porta ———
      _cena = '07 acesso'; _foco = ['jesus', 'menino']; _alt = 0.2; _prot = 'jesus';
      camAt([DX + 1.35, 1.7, 7.6], [DX + 0.9, 1.05, -0.5], 40);
      // [revisão 061] o menino vem à ESQUERDA de Jesus (de mãos dadas: a esquerda de Jesus na direita dele) e para em x = DX − 0,15, na frente do vão
      const k = clamp((t - 13.9) / 0.95), anda = t > 13.9 && t < 14.85, d = 0.65 * (1 - k);
      const jx = JX + d, mx = MX + d; poe('jesus', jx, JZ); poe('menino', mx, MZ0);
      const meio = maosDadas(jx, mx);
      const fr = ease(t, 15.4, 16.3); FRESTA.visible = fr > 0.001; FRESTA.position.set(DX, 0.04, -0.7); FRESTA.scale.set(1.5, 0.5 + 0.3 * fr, 1); FRESTA.material.opacity = 0.75 * fr;
      pessoa('jesus', jx, JZ, { e: 'alegre', blink: B(t, 3), look: t < 14.9 ? -0.7 : lerp(-0.7, -0.3, ease(t, 15.0, 15.3)), armR: 0.3, bendR: -0.3, ...maoAte('jesus', -1, meio), ...(anda ? passo(t, 7) : {}) }, L);
      pessoa('menino', mx, MZ0, { e: t < 15.6 ? 'calmo' : 'surprised', blink: false, look: -0.6, armL: 0.3, bendL: -0.3, ...ik(1, ...paraCartao('menino', meio.clone().add(V3(0, 0.02, 0)))), ...(anda ? passo(t, 9, 1) : {}) }, L);
    } else if (t < 18.35) {
      // ——— 08 · "tipo uma porta que abre": de frente; Jesus põe a mão ESQUERDA na folha e, em "abre", empurra: a porta gira para dentro com a mão nela;
      //          a luz quente do outro lado aparece pelo vão (cresce com a abertura); o menino olha, maravilhado ———
      _cena = '08 porta abre'; _foco = ['jesus', 'menino']; _alt = 0.25; _prot = 'jesus';
      camAt([DX + 0.62, 1.35, 5.9], [DX + 0.62, 1.2, -0.9], 40);
      poe('jesus', JX, JZ); poe('menino', MX, MZ0);
      const F = pontoFolha(FOLHA_R, FOLHA_Y), poe1 = ease(t, 16.75, 17.3), meio = maosDadas(JX, MX);
      const pose = { armR: 0.3, bendR: -0.3, ...alvo(-1, paraCartao('jesus', meio), paraCartao('jesus', noPlano('jesus', T === 'portaSemMao' ? F.clone().add(V3(0.3, 0.3, 0)) : F)), poe1) };
      pessoa('jesus', JX, JZ, { e: 'alegre', blink: B(t, 3), look: t < 17.9 ? -0.6 : -0.3, ...pose }, L);
      const pM = misturaPose({ armL: 0.3, bendL: -0.3, ...alvo(1, paraCartao('menino', meio.clone().add(V3(0, 0.02, 0))), MAO_SOLTA(1), ease(t, 16.5, 16.85)) }, RECEBE, ease(t, 18.0, 18.3));
      pessoa('menino', MX, MZ0, { e: t < 17.9 ? 'calmo' : 'surprised', blink: false, look: 0.4, cima: 0.3, ...pM }, L);
      FRESTA.visible = true; FRESTA.position.set(DX, 0.04, -0.7); FRESTA.scale.set(1.5, 0.8, 1); FRESTA.material.opacity = 0.75 * (1 - ease(t, 17.5, 18.2));
      _porta = { phi, movendo: phiPorta(t + 0.05) - phi > 0.001, mao: doCartao('jesus', ...bracoPos(pose, -1).mao), folha: F };
      _obj = ['porta', [PORTA]]; _objMin = t > 17.5 ? 0.25 : 0;
      _transf = { nome: 'porta', objs: [PORTA], P0: V3(DX - PW / 2, 1.25, PZ + 0.06), P: pontoFolha(PW, 1.25), naPalavra: t > 17.76, fim: t > 18.3 };
    } else {
      // ——— 09 · "e você percebe que agora dá pra ficar firme ali, sem ser expulso.": a porta aberta, a luz saindo; o menino entra na luz, na frente do vão,
      //          e em "firme" finca os pés e leva as mãos ao peito, sorrindo; em "sem ser expulso" Jesus solta a porta e põe a mão no ombro dele ———
      _cena = '09 firme ali'; _foco = ['menino', 'jesus']; _alt = 0.25; _prot = 'menino';
      camMove(t, 18.35, 22.65, [DX + 0.5, 1.2, 6.0], [DX + 0.35, 1.15, 5.4], [DX + 0.5, 1.05, -0.9], [DX + 0.35, 1.05, -0.9], 40);
      // [revisão 061] o menino só RECUA em z até o vão (x fixo, à esquerda de Jesus: nunca o atravessa); Jesus solta a folha em 18,4–18,8;
      //   em "sem ser expulso" dá um passo para o menino e pousa a mão no ombro dele (v 500, cotovelo baixo)
      const km = clamp((t - 18.6) / 0.7), mz = lerp(MZ0, -0.6, km), anda = t > 18.6 && t < 19.3;
      const kj = clamp((t - 20.9) / 0.45), jx = lerp(JX, DX + 0.38, kj), andaJ = t > 20.9 && t < 21.35;
      poe('jesus', jx, JZ); poe('menino', MX, mz);
      const F = pontoFolha(FOLHA_R, FOLHA_Y), solta = ease(t, 18.4, 18.8), ombro = ease(t, 21.3, 21.75);
      const om = T === 'maoRosto' ? rostoCartao('menino') : doCartao('menino', 386, 500);
      const uvF = paraCartao('jesus', noPlano('jesus', F)), uvS = MAO_SOLTA(-1), uvO = uvNoCartao('jesus', om);
      const uv = t < 21.0 ? [lerp(uvF[0], uvS[0], solta), lerp(uvF[1], uvS[1], solta)] : [lerp(uvS[0], uvO[0], ombro), lerp(uvS[1], uvO[1], ombro)];
      const pJ = { armR: 0.3, bendR: -0.3, ...ikBaixo(-1, ...uv) };
      const firme = ease(t, 20.2, 20.6);
      pessoa('jesus', jx, JZ, { e: 'alegre', blink: B(t, 3), look: -0.6, ...pJ, ...(andaJ ? passo(t, 7) : {}) }, L);
      pessoa('menino', MX, mz, { e: t < 20.3 ? 'surprised' : 'alegre', blink: false, look: t < 21.4 ? 0 : 0.6, cima: t < 21.4 ? 0 : 0.35, bob: firme > 0 && firme < 1 ? -0.015 * Math.sin(Math.PI * firme) : 0, ...misturaPose(misturaPose(RECEBE, SOLTO, ease(t, 18.4, 18.6)), PEITO2, firme), ...(anda ? passo(t, 8) : {}) }, mixc(L, '#fff0d0', 0.35 * km));
      glowPeito('menino', 0.55 * firme, 1.3);
      CHAOLUZ.visible = true; CHAOLUZ.position.set(DX - 0.1, 0.045, -0.35); CHAOLUZ.scale.set(2.2, 1.6, 1); CHAOLUZ.material.opacity = 0.3;
      _porta = { phi, movendo: false };
      if (T === 'portaCaminho') { PORTA.rotation.y = -0.3; PORTA.updateMatrixWorld(true); _porta = { phi: 0.3, movendo: false }; poe('menino', DX + 0.2, -1.4); cards.menino.m.visible = true; }   // TESTE: alguém atrás da folha que ainda vai abrir
    }
  } else if (t < 24.05) {
    // ——— 10 · "aí Paulo manda que": Paulo, firme, ergue o dedo ———
    _cena = '10 Paulo manda'; _foco = ['paulo']; _alt = 0.4;
    camAt([PX - 0.05, 1.45, 3.4], [PX - 0.05, 1.28, 0], 38);
    pessoa('paulo', PX - 0.1, 0, { e: fala(t, 23.04, 24.0, 'falaFirme', 'firme'), blink: false, look: 0, ...sobeDedo(ease(t, 22.8, 23.3)) }, L);
  } else if (t < 27.55) {
    // ——— 11 · "a gente pode se alegrar na esperança do que Deus ainda vai revelar,": no morro, ao amanhecer, o menino e a irmã; em "alegrar" agacham e pulam
    //          de braços para cima; em "esperança" olham para a luz que nasce à direita; em "Deus ainda vai revelar" a luz cresce devagar e o menino aponta ———
    _cena = '11 alegrar'; _foco = ['menino', 'irma']; _alt = 0.4;
    L = ambiente(AMB.amanhecer);
    if (T === 'ceuCinza') skyMat.uniforms.top.value.setRGB(0.3, 0.3, 0.31);   // TESTE: céu cinza (precisa falhar)
    camAt([KX + 0.05, 1.0, 3.8], [KX + 0.05, 1.05, 0], 38);
    const sol = 0.35 + 0.5 * ease(t, 25.8, 27.4);
    glow(KX - 4.6, 8.2, -14, 14 * sol, 0.8 * sol); glow(KX - 4.6, 8.2, -14.2, 7 * sol, 0.8 * sol);   // [regra 28] a luz nasce FORA do quadro (alto à ESQUERDA, revisão 061): só o halo entra, nunca um disco
    const agacha = ease(t, 24.2, 24.38) * (1 - ease(t, 24.38, 24.5)), pulo = 0.2 * Math.max(0, Math.sin(Math.PI * clamp((t - 24.45) / 0.5)));
    const bracos = ease(t, 24.3, 24.6) * (1 - ease(t, 25.0, 25.4)), olha = ease(t, 25.0, 25.35), aponta = ease(t, 26.0, 26.4) * (1 - ease(t, 27.15, 27.5));
    const pM = misturaPose(misturaPose(SOLTO, LOUVA, bracos), APONTA_E, aponta); if (aponta > 0.5) pM.dedoE = true;   // [revisão 061] o menino (à esquerda) aponta para FORA, para a luz
    pessoa('menino', KX - 0.21, 0.1, { e: t < 24.35 ? 'calmo' : t < 26.85 ? 'alegre' : 'surprised', blink: false, look: lerp(0.3, -0.75, olha), cima: 0.5 * olha, bob: -0.03 * agacha, ...pM }, L, pulo);
    pessoa('irma', KX + 0.42, 0.14, { e: t < 24.35 ? 'calmo' : 'alegre', blink: false, look: lerp(-0.3, -0.75, olha), cima: 0.5 * olha, bob: -0.03 * agacha, ...misturaPose(misturaPose(SOLTO, { ...ik(-1, 100, 250), ...ik(1, 560, 280) }, bracos), PEITO2, ease(t, 26.6, 27.0)) }, L, pulo);   // [reconferência] a mão esquerda dela sobe mais fechada (longe do rosto do irmão)
  } else if (t < 28.9) {
    // ——— 12 · "mas não só nisso:": Paulo, de 3/4, nega de leve com a cabeça e abre as palmas ———
    _cena = '12 não só nisso'; _foco = ['paulo']; _alt = 0.4;
    camAt([PX + 0.45, 1.4, 2.95], [PX - 0.1, 1.3, 0], 38);
    pessoa('paulo', PX - 0.1, 0, { e: fala(t, 27.64, 28.5, 'falaCorajoso', 'corajoso'), blink: false, look: 0.3, nega: nega(t, 27.8, 28.35, 10), ...misturaPose(SOLTO, PEDE, ease(t, 27.6, 27.95)) }, L);
  } else if (t < 32.1) {
    // ——— 13 · "até nas tribulações. porque, segundo ele,": campo de chuva; o menino debaixo de uma nuvem cinza; em "tribulações" a chuva engrossa e o vento
    //          o faz inclinar e apertar os olhos; em "porque" ele ergue o rosto, firme, e uma luz quente acende atrás do peito ———
    _cena = '13 tribulações'; _foco = ['menino']; _alt = 0.45;
    L = ambiente(AMB.chuva);
    const kx = AX, kz = 0.15;
    camMove(t, 28.9, 32.1, [kx, 1.0, 2.85], [kx, 1.0, 2.6], [kx, 0.95, 0], [kx, 0.95, 0], 38);
    const forte = ease(t, 29.3, 29.8), ergue = ease(t, 30.8, 31.3);
    nuvem(V3(kx + 0.05, 2.15, -0.35), 0.9, 0.5); chuva(t, NUVEM.position, 0.45 + 0.55 * forte, 0.9);
    pessoa('menino', kx, kz, { e: t < 29.5 ? 'calmo' : t < 30.9 ? 'tired' : t < 31.4 ? 'firme' : 'alegre', blink: false, look: 0, lean: -6 * forte * (1 - 0.6 * ergue), ...misturaPose(SOLTO, { ...ik(-1, 262, 560), ...ik(1, 338, 560) }, forte * (1 - ergue)) }, L);
    glowPeito('menino', 0.6 * ergue, 1.3);
  } else if (t < 36.4) {
    // ——— a pedra (lugar RX) ———
    L = ambiente(AMB.tarde);
    if (t < 34.45) {
      // ——— 14 · "a pressão não vem só pra esmagar": o menino empurra a pedra grande; em "pressão" a pedra vem para cima dele e ele escorrega um pouco;
      //          em "esmagar" fica mais inclinado e mais baixo, fazendo força, mas não cai ———
      _cena = '14 pressão'; _foco = ['menino']; _alt = 0.3;
      camMove(t, 32.1, 34.45, [RX + 0.3, 1.0, 5.7], [RX + 0.3, 1.0, 5.5], [RX + 0.3, 0.72, 0], [RX + 0.3, 0.72, 0], 38);   // [revisão 061] a pedra inteira
      const pr = ease(t, 32.2, 32.7), es = ease(t, 33.4, 33.9), rec = 0.15 * pr + 0.10 * es;   // a pedra empurra ~0,25 m e o menino escorrega junto
      PEDRA.position.x = RX + 0.74 - rec; PEDRA.rotation.z = rec / PEDRA_R;
      const mx = RX - rec, mz = 0.3; poe('menino', mx, mz);
      _pose.menino = { lean: 6 + 6 * pr + 9 * es, bob: -0.035 * es };
      const fx = PEDRA.position.x - 0.42;
      const pose = { ...maoAtePose('menino', -1, V3(fx - 0.02, 0.52, mz)), ...maoAtePose('menino', 1, V3(fx, 0.66, mz)) };
      pessoa('menino', mx, mz, { e: t < 32.3 ? 'firme' : t < 33.5 ? 'angustia' : 'tired', blink: false, look: 0.6, lean: 6 + 6 * pr + 9 * es, bob: -0.035 * es, ...pose }, L);
      _obj = ['pedra', [PEDRA]];
    } else {
      // ——— 15 · "ela vai gerando perseverança,": câmera fixa; passo a passo, o menino empurra e a pedra rola, os dois atravessam o quadro ———
      _cena = '15 perseverança'; _foco = ['menino']; _alt = 0.25;
      camAt([RX + 0.45, 1.15, 6.0], [RX + 0.45, 0.75, 0], 40);
      const k = clamp((t - 34.6) / 1.35), d = 0.75 * k, anda = t > 34.6 && t < 35.95, rec = 0.25;   // [revisão 061] 0,75 m a 0,56 m/s
      PEDRA.position.x = RX + 0.74 - rec + d; PEDRA.rotation.z = -(d - rec) / PEDRA_R;
      const mx = RX - rec + d, mz = 0.3; poe('menino', mx, mz);
      _pose.menino = { lean: 12 };
      const fx = PEDRA.position.x - 0.42;
      const pose = { ...maoAtePose('menino', -1, V3(fx - 0.02, 0.52, mz)), ...maoAtePose('menino', 1, V3(fx, 0.66, mz)) };
      pessoa('menino', mx, mz, { e: t < 35.1 ? 'firme' : 'corajoso', blink: false, look: 0.6, lean: 12, ...pose, ...(anda ? passo(t, 8) : {}) }, L);
      _transf = { nome: 'pedra', objs: [PEDRA], P0: V3(RX + 0.49, PEDRA_R * 0.96, 0), P: PEDRA.position.clone(), naPalavra: t > 35.12, fim: t > 36.35 };
      if (T === 'passoParado') { cards.menino.m.position.x = RX; _pose.menino.anda = true; }   // TESTE: passo sem sair do lugar (precisa falhar)
      _obj = ['pedra', [PEDRA]];
    }
  } else if (t < 41.95) {
    // ——— a árvore no campo da chuva (lugar AX + 3) ———
    const kx = AX + 2.68, kz = 0.25;
    if (t < 39.3) {
      // ——— 16 · "a perseverança vai formando um caráter testado,": vento e chuva; o menino segura o tronco de uma muda; em "formando" ela cresce e engrossa;
      //          em "testado" uma rajada enverga a árvore, ela volta e fica de pé; o menino fica firme, inclinado contra o vento ———
      _cena = '16 caráter testado'; _foco = ['menino']; _alt = 0.4;
      L = ambiente(AMB.chuva);
      camAt([AX + 2.74, 1.15, 3.4], [AX + 2.74, 1.02, 0], 38);
      const cresce = lerp(0.5, 1.0, ease(t, 37.3, 38.0)), raj = t > 38.3 && t < 39.2 ? Math.sin(Math.PI * (t - 38.3) / 0.9) : 0;
      arvore(cresce, 0.22 * raj + 0.02 * Math.sin(t * 5));
      nuvem(V3(AX + 2.85, 2.55, -0.55), 0.95, 0.5); chuva(t, NUVEM.position, 0.8, 0.95);
      poe('menino', kx, kz);
      const P = naArvore(0, 0.62 / cresce * 0.9);
      pessoa('menino', kx, kz, { e: raj > 0.2 ? 'firme' : t < 37.4 ? 'tired' : 'calmo', blink: false, look: 0.4, lean: -5 - 4 * raj, armL: 0.3, bendL: -0.3, ...maoAtePose('menino', 1, V3(P.x, P.y, kz)) }, L);
      _obj = ['árvore', [ARV]];
      _transf = { nome: 'árvore', objs: [ARV], P0: ARV.position.clone().add(V3(0, 0.985, 0)), P: ARV.localToWorld(V3(0, 1.97, 0)), naPalavra: t > 37.44, fim: t > 39.25 };
    } else {
      // ——— 17 · "e esse caráter vai parindo esperança.": a nuvem vai embora (para o alto), o céu abre; em "parindo" nasce um fruto dourado no galho, com luz atrás;
      //          em "esperança" o menino olha para ele, maravilhado, e abre as mãos ———
      _cena = '17 esperança'; _foco = ['menino']; _alt = 0.45;
      const abre = ease(t, 39.4, 40.9);
      L = ambiente(AMB.chuva, AMB.tarde, abre);
      camAt([AX + 2.84, 1.2, 2.85], [AX + 2.84, 1.12, 0], 38);
      arvore(1, 0.02 * Math.sin(t * 5) * (1 - abre));
      nuvem(V3(lerp(AX + 2.85, AX + 1.2, abre), lerp(2.55, 4.4, abre), -0.55), 0.95 * (1 - 0.5 * abre), 0.5 * (1 - abre)); chuva(t, NUVEM.position, 0.8 * (1 - ease(t, 39.4, 39.9)), 0.95);
      const fr = ease(t, 40.45, 41.0), F = naArvore(0.1, 1.3), G = V3(F.x, F.y - 0.06, F.z + 0.05);
      poe('menino', kx, kz);
      // [regra 29 + revisão 061] o fruto (escala 0,75) nasce no galho, DESCE rente ao tronco até a altura do peito (passando para a frente do plano do cartão
      //   ainda fora do corpo) e depois vai para as mãos em concha; fica pousado sobre as palmas (logo À FRENTE do cartão: atrás, o corpo o esconderia)
      const frente = V3(0, 0, 1).applyQuaternion(cam.quaternion);
      const Hm = doCartao('menino', 300, 620).add(V3(0, 0.075, 0)).addScaledVector(frente, 0.03);
      const c1 = T === 'transfParado' ? 0 : ease(t, 41.2, 41.55), c2 = T === 'transfParado' ? 0 : ease(t, 41.55, 41.85), cai = c1;
      const Fp = V3(lerp(G.x, Hm.x, c2), lerp(G.y, Hm.y, c1), lerp(G.z, Hm.z, c1));
      FRUTO.visible = fr > 0.001; FRUTO.position.copy(Fp); FRUTO.scale.setScalar(Math.max(0.001, fr) * 0.75); FRUTO.rotation.z = 0.1 * Math.sin(t * 2) * (1 - cai);
      glow(Fp.x, Fp.y, Fp.z - 0.3, 0.6 * fr + 0.05, 0.7 * fr * (1 - 0.5 * c2));
      _transf = { nome: 'fruto', objs: [ARV, FRUTO], P0: G, P: Fp, naPalavra: t > 40.96, fim: t > 41.9 };   // o que se transforma é a árvore que dá o fruto; o deslocamento medido é o do fruto
      const P = naArvore(0, 0.56), solta = ease(t, 39.5, 39.9);
      const pose = misturaPose(misturaPose({ armL: 0.3, bendL: -0.3, ...maoAtePose('menino', 1, V3(P.x, P.y, kz)) }, SOLTO, solta), RECEBE, ease(t, 41.15, 41.55));
      pessoa('menino', kx, kz, { e: t < 40.9 ? 'calmo' : t < 41.4 ? 'surprised' : 'alegre', blink: false, look: lerp(0.4, 0.7, ease(t, 40.9, 41.2)) * (1 - ease(t, 41.3, 41.7)), cima: 0.5 * ease(t, 40.9, 41.2) * (1 - ease(t, 41.3, 41.7)), lean: 0, ...pose }, L);
      if (t > 40.9) { _obj = ['fruto', [FRUTO]]; _objMin = 0.10; }
    }
  } else if (t < 43.8) {
    // ——— 18 · "e essa esperança, juro,": Paulo, perto; em "juro" leva a mão ao peito ———
    _cena = '18 juro'; _foco = ['paulo']; _alt = 0.4;
    L = ambiente(AMB.tarde);
    camMove(t, 41.95, 43.8, [PX - 0.05, 1.5, 2.55], [PX - 0.05, 1.5, 2.4], [PX - 0.05, 1.36, 0], [PX - 0.05, 1.36, 0], 38);
    pessoa('paulo', PX - 0.05, 0, { e: fala(t, 42.2, 43.75, 'falaFirme', 'firme'), blink: false, look: 0, ...misturaPose(SOLTO, PEITO, ease(t, 43.0, 43.4)) }, L);
  } else if (t < 46.95) {
    // ——— 19 · "não faz a gente passar vergonha nem quebrar a cara.": câmera fixa; o menino corre e pula o riacho; em "vergonha" aterrissa balançando,
    //          de braços abertos; em "quebrar a cara" se equilibra, não cai, e abre os braços, sorrindo ———
    _cena = '19 não cai'; _foco = ['menino']; _alt = 0.25;
    L = ambiente(AMB.tarde);
    camAt([RIO + 0.1, 1.15, 6.0], [RIO + 0.1, 0.85, 0], 40);   // [reconferência] cabe a corrida (43,8) e o balanço da aterrissagem   // [revisão 061] mais perto (≥ 25%)
    // corre de x = −0,7 a −0,42 (44,15–44,45), voa por cima da água até +0,8 (44,45–45,0, pulo de 0,32 m), aterrissa balançando
    const mx = t < 44.45 ? lerp(RIO - 0.7, RIO - 0.42, clamp((t - 44.15) / 0.3)) : lerp(RIO - 0.42, RIO + 0.8, clamp((t - 44.45) / 0.55)), corre_ = t > 44.15 && t < 45.0;
    const voo = clamp((t - 44.45) / 0.55), pulo = t > 44.45 && t < 45.0 ? 0.32 * Math.sin(Math.PI * voo) : 0;
    const bal = t > 45.0 ? Math.sin((t - 45.0) * 11) * (1 - ease(t, 45.0, 45.95)) : 0;
    const abre = ease(t, 44.35, 44.6), festa = ease(t, 46.1, 46.5);
    const pose = t < 44.15 ? SOLTO : t < 44.35 ? corre(t, 11) : misturaPose(t < 44.6 ? corre(t, 11) : ABRE, ABRE, abre);
    pessoa('menino', mx, 0.2, { e: t < 44.4 ? 'corajoso' : t < 45.85 ? 'surprised' : 'alegre', blink: false, look: t < 45.9 ? 0.6 : 0, lean: corre_ && t < 44.45 ? 8 : 6 * bal, ...pose, ...(corre_ ? { walk: t * 11, bob: t < 44.45 ? -Math.abs(Math.sin(t * 11)) * 0.02 : 0 } : {}), ...(festa > 0 ? misturaPose(ABRE, LOUVA, festa) : {}) }, L, pulo);
    glowPeito('menino', 0.45 * ease(t, 46.1, 46.5), 1.2);   // [revisão 061] a luz só depois que ele se firma
  } else if (t < 50.85) {
    // ——— 20 · "porque o amor de Deus é derramado por dentro,": o menino no campo; em "amor de Deus" acende a luz no céu; em "derramado" a coluna de luz
    //          desce do céu até o chão, atrás dele; em "por dentro" ele leva as mãos ao peito e a luz acende ali ———
    // ——— 21 · "no coração mesmo,": close; as mãos no peito, a luz do peito cresce; ele fecha os olhos, em paz ———
    const b = t >= 49.45;
    _cena = b ? '21 coração' : '20 derramado'; _foco = ['menino']; _alt = b ? 0.45 : 0.3;
    const lz = ease(t, 46.95, 47.4), desce = ease(t, 47.5, 48.6), peito = ease(t, 48.85, 49.3);
    L = mixc(ambiente(AMB.tarde), '#fff2d8', 0.3 * lz);
    if (!b) camAt([CX + 0.1, 0.85, 4.1], [CX + 0.1, 1.35, 0], 40);
    else camMove(t, 49.45, 50.85, [CX - 0.15, 1.0, 2.45], [CX - 0.15, 1.0, 2.3], [CX - 0.15, 0.86, 0], [CX - 0.15, 0.86, 0], 38);
    FEIXE.material.color.set('#ffdc96'); SOL.material.color.set('#ffe0a0');   // [revisão 061] feixe quente (255, 220, 150)
    luzDerrama(0.9 * lz, V3(CX - 0.15, 11, -8), CX - 0.15, -0.9, desce, 0.8, 0.9);   // a ponta da coluna (com o esmaecimento de baixo da textura) começa visível no alto do quadro e desce até o chão
    const olha = ease(t, 47.35, 47.7) * (1 - ease(t, 48.75, 49.1));
    pessoa('menino', CX - 0.15, 0.12, { e: t < 49.55 ? 'alegre' : t < 50.5 ? 'serenoSorri' : 'alegre', blink: false, look: 0, cima: olha, ...misturaPose(SOLTO, PEITO2, peito) }, L);
    _cima = t > 47.7 && t < 48.75 ? ['menino'] : [];
    glowPeito('menino', 0.45 * peito + 0.35 * ease(t, 49.5, 50.6), 1.2 + 0.2 * ease(t, 49.5, 50.6));
  } else if (t < 53.1) {
    // ——— 22 · "pelo Espírito Santo que foi dado —": o menino abre as mãos à frente do peito; uma luzinha quente desce do alto pela direita (longe da cabeça)
    //          e pousa nas mãos dele em "dado" (a luz fica ATRÁS do cartão: as mãos por cima) ———
    _cena = '22 dado'; _foco = ['menino']; _alt = 0.45;
    L = mixc(ambiente(AMB.tarde), '#fff2d8', 0.2);
    camAt([CX + 0.05, 1.02, 2.9], [CX + 0.05, 0.92, 0], 38);
    FEIXE.material.color.set('#ffdc96'); SOL.material.color.set('#ffe0a0');
    luzDerrama(0.5, V3(CX - 0.15, 11, -8), CX - 0.15, -0.9, 1, 0.6);
    poe('menino', CX - 0.15, 0.12);
    // [revisão 061] a luzinha (glow + estrelinhas) entra de FORA do quadro pelo alto à direita (50,95), desce pelo lado de fora (longe da cabeça)
    //   e pousa entre as mãos em concha em "dado" (52,4); à frente do cartão só na altura das mãos, longe do rosto
    const a = ease(t, 50.95, 51.9), b2 = ease(t, 51.95, 52.4), frente = V3(0, 0, 1).applyQuaternion(cam.quaternion);
    const maos = doCartao('menino', 300, 600).addScaledVector(frente, 0.05);
    const Pq = V3(lerp(CX + 0.85, CX + 0.38, a), lerp(2.35, 0.9, a), 0.15).lerp(maos, b2);
    const o = glow(Pq.x, Pq.y, Pq.z, 0.22, 0.6 * ease(t, 50.95, 51.2));   // núcleo pequeno e suave (não vira um sol) if (o) o.userData.dono = 'menino';
    const o2 = glow(Pq.x, Pq.y, Pq.z - 0.01, 0.55, 0.35 * ease(t, 50.95, 51.2)); if (o2) o2.userData.dono = 'menino';
    estrelas(Pq, ease(t, 50.95, 51.2), t, 0.12, 0.1);
    pessoa('menino', CX - 0.15, 0.12, { e: t < 52.4 ? 'surprised' : 'alegre', blink: false, look: lerp(0.6, 0, b2) * a, cima: lerp(0.8, 0, b2) * a, ...misturaPose(SOLTO, RECEBE, ease(t, 51.3, 51.75)) }, L);
    glowPeito('menino', 0.45 * ease(t, 52.5, 53.0), 1.1);
  } else {
    // ——— 23 · "e quando isso te alcança, você entende": no campo, de tarde e com chuva; o menino sozinho, cabisbaixo; em "alcança" uma luz quente
    //          chega por trás (à esquerda) e ele ergue o rosto ———
    // ——— 24 · "que não tá sozinho nem nos dias mais pesados.": câmera fixa, mais aberta; Jesus chega andando, para ao lado dele e, em "sozinho",
    //          põe a mão no ombro dele; a chuva continua; em "pesados" os dois se olham e sorriem ———
    const b = t >= 55.3;
    _cena = b ? '24 não tá sozinho' : '23 alcança'; _foco = b ? ['menino', 'jesus'] : ['menino']; _alt = b ? 0.25 : 0.45; _prot = 'menino';
    const lz = ease(t, 53.7, 54.6);
    L = mixc(ambiente(AMB.chuva), '#ffe2b8', 0.35 * lz);
    const mx = AX - 2.5, mz = 0.12, jz = 0.2;
    if (!b) camMove(t, 53.1, 55.3, [mx, 1.0, 2.75], [mx, 1.0, 2.55], [mx, 0.92, 0], [mx, 0.92, 0], 38);
    else camAt([AX - 2.95, 1.25, 6.1], [AX - 2.95, 0.95, 0], 40);
    nuvem(V3(AX - 2.75, b ? 2.55 : 2.2, -0.45), b ? 1.1 : 0.9, 0.5); chuva(t, NUVEM.position, 0.85, b ? 1.3 : 0.9);
    glow(AX - 3.1, 1.0, -0.7, 1.6 + 1.0 * lz, 0.5 * lz, 2.0 + 0.6 * lz);
    poe('menino', mx, mz);
    const k = clamp((t - 55.35) / 0.65), jx = lerp(AX - 3.5, AX - 2.85, k), anda = t > 55.35 && t < 56.0;
    const om = doCartao('menino', 214, 500), mao = ease(t, 55.95, 56.4), olhar = ease(t, 56.3, 56.7);
    if (b) { poe('jesus', jx, jz);
      // [revisão 061] mão no ombro (v 500), mirada no plano do cartão (noPlano) e com o cotovelo ABAIXO do ombro (ikBaixo); interpola o ALVO
      const uvS = MAO_SOLTA(1), uvO = uvNoCartao('jesus', om), uv = [lerp(uvS[0], uvO[0], mao), lerp(uvS[1], uvO[1], mao)];
      pessoa('jesus', jx, jz, { e: 'alegre', blink: B(t, 9), look: anda ? 0.6 : 0.5, armL: 0.3, bendL: -0.3, ...ikBaixo(1, ...uv), ...(anda ? passo(t, 7) : {}) }, L); }
    pessoa('menino', mx, mz, { e: t < 53.9 ? 'abatido' : t < 54.75 ? 'surprised' : t < 56.4 ? 'calmo' : 'alegre', blink: false, look: b ? lerp(0, -0.7, olhar) : lerp(0, -0.4, ease(t, 53.9, 54.3)), cima: b ? 0.35 * olhar : 0,
      bob: -0.012 * (1 - ease(t, 53.9, 54.4)), lean: 3 * (1 - ease(t, 53.9, 54.4)), ...misturaPose({ ...ik(-1, 270, 650), ...ik(1, 330, 650) }, SOLTO, ease(t, 54.0, 54.5)) }, L);
  }

  if (T) testeQuebra(T, t);   // só nos testes da AUDIT (?teste=…): cada caso PRECISA falhar
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) { GLOWS.forEach(m => m.visible = false); LUZES.forEach(m => m.visible = false); ESTRELAS.forEach(m => m.visible = false); PORTA_LUZ.forEach(m => m.visible = false); FRESTA.visible = false; }
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra da AUDIT (rodados com motor/audit.mjs numa cópia que aceita ?teste=… e um trecho de tempo)
function testeQuebra(T, t) {
  const c = k => cards[k].m;
  if (T === 'cortado' && _cena.startsWith('06')) c('paulo').position.x += 0.6;
  if (T === 'bloqueado' && _cena.startsWith('24')) { c('jesus').position.x = AX - 2.5; c('jesus').position.z = 0.4; }
  if (T === 'pequeno' && _cena.startsWith('06')) camAt([PX - 0.25, 1.5, 6.5], [PX - 0.25, 1.35, 0], 38);
  if (T === 'cabecaBaixa' && _cena.startsWith('06')) camAt([PX - 0.25, 1.5, 2.7], [PX - 0.25, 2.6, 0], 38);
  if (T === 'clareia' && _cena.startsWith('04')) { const F = rostoCartao('menino'); glow(F.x, F.y, F.z + 0.1, 0.5, 0.9); }
  if (T === 'brilho' && _cena.startsWith('04')) { const k = ease(t, 7.0, 7.3); glow(cam.position.x, cam.position.y, cam.position.z - 1, 6, k); glow(cam.position.x, cam.position.y, cam.position.z - 1.01, 6, k); }
  if (T === 'cima' && _cena.startsWith('03') && t > 5.95) _pose.menino.cima = 0.5;
  if (T === 'dentro' && _cena.startsWith('14')) c('menino').position.x = PEDRA.position.x;
  if (T === 'objPequeno' && _cena.startsWith('17')) FRUTO.scale.setScalar(0.3);
  if (T === 'citado' && _cena.startsWith('02')) _foco = ['menino'];
  if (T === 'fechados' && _cena.startsWith('04')) _pose.menino.e = 'serenoSorri';
  if (T === 'planoCurto' && _cena.startsWith('06') && t > 13.0 && t < 13.3) _cena = '06b curto';
  if (T === 'particula' && _cena.startsWith('13')) { const F = rostoCartao('menino'); CHUVA[0].visible = true; CHUVA[0].position.set(F.x, F.y, F.z + 0.15); }
  if (T === 'ajoelhado' && _cena.startsWith('06')) _pose.paulo.aj = 1;
  if (T === 'leanCortado' && _cena.startsWith('19') && t > 45.0) _pose.menino.lean = 35;   // a inclinação leva o topo para fora do quadro
}
window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro(); { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); } if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`); r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
