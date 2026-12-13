// 041 · Pedro e Cornélio (Atos 10) — estilo Cartoon 3D. Sem texto, letras ou números. Base: 037-prisao-pedro (Pedro, casas, a porta, a igreja)
// e 034-emaus (glow de luz). Deus só como luz; o anjo é uma silhueta de luz (D.luz), sem rosto, do tamanho de um homem. Nada de flash: toda luz sobe em rampa.
// Linha do tempo = narração (038_pedro-e-cornelio.mp3, 86,72 s; última palavra termina em 86,80 s).
// Lugares (longe uns dos outros): a casa de Cornélio com o átrio e o tanque (x = 0), a rua de Cesareia (x = -200),
// Jope: a casa do curtidor com o terraço, a rua e o mar (x = 300), a estrada da costa (x = 500), o monte e o túmulo (x = 700).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 86.85;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rotCard = (u, v, leanDeg) => { const a = leanDeg * Math.PI / 180, x = u - 300, y = v - 975; return [300 + x * Math.cos(a) - y * Math.sin(a), 975 + x * Math.sin(a) + y * Math.cos(a)]; };   // ponto do desenho depois do p.lean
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
// nuvens brancas de desenho (bolas com contorno), longe
const NUVENS = new THREE.Group(); scene.add(NUVENS);
const nuvemMat = toon('#ffffff', { fog: false });
for (let i = 0; i < 14; i++) { const g = new THREE.Group(); NUVENS.add(g); g.position.set(-260 + i * 75 + rnd(i) * 30, 34 + rnd(i * 3) * 18, -160 - rnd(i * 7) * 40);
  for (let k = 0; k < 4; k++) add(g, new THREE.Mesh(esfera(4 + rnd(i * 9 + k) * 3, 14, 10), nuvemMat), (k - 1.5) * 5, rnd(i + k) * 2, 0, 0.3).scale.y = 0.62; }

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const lajeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(70,55,40,.4)'; g.lineWidth = 5; for (let y = 0; y <= 512; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 128 % 2) * 64; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 128); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,220' : '120,100,80'},${.06 + rnd(i * 3) * .08})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 11) * 512, 6 + rnd(i) * 14, 4 + rnd(i + 2) * 8); } }, rep);
const paredeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(80,60,40,.3)'; g.lineWidth = 4; for (let y = 0; y <= 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 64 % 2) * 64; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } } }, rep);
const mosaicoTx = () => textura('#e8dcc4', g => { for (let y = 0; y < 512; y += 32) for (let x = 0; x < 512; x += 32) { g.fillStyle = ((x + y) / 32) % 2 ? '#d8c4a0' : '#efe4cc'; g.fillRect(x + 1, y + 1, 30, 30); }
  g.strokeStyle = '#a8483a'; g.lineWidth = 14; g.strokeRect(40, 40, 432, 432); g.strokeStyle = '#3a6a8a'; g.lineWidth = 8; g.strokeRect(70, 70, 372, 372); }, 3);
// parede romana pintada: rodapé vermelho-ocre com painéis, faixa escura, parte de cima clara
const pintadaTx = (rep) => { const c = canvas(512, 512), g = c.getContext('2d'); g.fillStyle = '#efe0c0'; g.fillRect(0, 0, 512, 512);
  g.fillStyle = '#b8483a'; g.fillRect(0, 300, 512, 212); g.fillStyle = '#5a3a3a'; g.fillRect(0, 290, 512, 14); g.fillRect(0, 498, 512, 14);
  for (let x = 20; x < 512; x += 128) { g.strokeStyle = '#e8c070'; g.lineWidth = 6; g.strokeRect(x, 330, 90, 140); }
  g.strokeStyle = 'rgba(120,90,60,.25)'; g.lineWidth = 3; for (let y = 40; y < 280; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, 1); return t; };

// ——— brilhos aditivos: quentes e brancos (a luz de Deus, o anjo) ———
const GLOWS = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 190, 110))); scene.add(m); return m; });
const GLOWS_B = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 244, 210))); scene.add(m); return m; });
let _gi = 0, _gb = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
function glowB(x, y, z, s, o) { const m = GLOWS_B[_gb++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
const CHAMAS = [];
function chama(x, y, z, s = 1) {
  const a = new THREE.Mesh(new THREE.ConeGeometry(0.2 * s, 0.6 * s, 10), new THREE.MeshBasicMaterial({ color: '#ff8a2a', fog: false })); a.position.set(x, y + 0.3 * s, z); scene.add(a);
  const b = new THREE.Mesh(new THREE.ConeGeometry(0.13 * s, 0.42 * s, 10), new THREE.MeshBasicMaterial({ color: '#ffc040', fog: false })); b.position.set(x, y + 0.21 * s, z + 0.03); scene.add(b);
  const c = new THREE.Mesh(new THREE.ConeGeometry(0.07 * s, 0.24 * s, 8), new THREE.MeshBasicMaterial({ color: '#fff0a0', fog: false })); c.position.set(x, y + 0.12 * s, z + 0.06); scene.add(c);
  const o = { a, b, c, x, y, z, s }; CHAMAS.push(o); return o;
}
function chamasVivas(t) { for (const f of CHAMAS) { const w = 1 + Math.sin(t * 6.5 + f.x * 3 + f.z) * 0.08; for (const [m, ph] of [[f.a, 0], [f.b, 1.3], [f.c, 2.1]]) { const ww = 1 + Math.sin(t * 7 + ph + f.x) * 0.07; m.scale.set(2 - ww, w * ww, 2 - ww); } } }

// ——— porta de madeira (dobradiça à esquerda; abre girando) ———
function porta(parent, x, y, z, w = 1.2, h = 2.3, cor = '#9a6a3e') {
  const piv = new THREE.Group(); piv.position.set(x - w / 2, y, z); parent.add(piv);
  const pd = add(piv, new THREE.Mesh(box(w, h, 0.1), toon(cor)), w / 2, h / 2, 0, 0.02);
  for (const dx of [-0.3, 0, 0.3]) add(pd, new THREE.Mesh(box(0.05, h - 0.1, 0.02), toon('#7a5030')), dx * w / 1.2, 0, 0.06, 0);
  add(pd, new THREE.Mesh(esfera(0.05, 10, 8), toon('#3a3030')), w / 2 - 0.15, 0.0, 0.08, 0.01);
  return piv;
}
// palmeira
function palmeira(x, z, h = 3.4) {
  add(scene, new THREE.Mesh(cil(0.12, 0.18, h, 8), toon('#8a6a3a')), x, h / 2, z, 0.02).rotation.z = 0.08;
  for (let k = 0; k < 7; k++) { const f = add(scene, new THREE.Mesh(box(1.7, 0.06, 0.38), toon(k % 2 ? '#4a9a3a' : '#5aa848')), x + Math.cos(k * 0.9) * 0.62, h - 0.1, z + Math.sin(k * 0.9) * 0.32, 0.015); f.rotation.set(0, k * 0.9, -0.42); }
}

// ═════════ A CASA DE CORNÉLIO (x = 0): átrio romano aberto para o céu, mosaico, colunas, o tanque de água (impluvium), porta de entrada no fundo à esquerda ═════════
const DOM = 0;
const POOL = { x: DOM + 2.6, z: -1.6, w: 2.8, d: 1.8, agua: 0.33 };   // o tanque: x 1,2..4,0; z -2,5..-0,7
const ENTRADA = V3(DOM - 4.6, 0, -8.0);                                  // vão da porta (parede do fundo)
let PORTA_DOM;
const ANEIS = [];   // anéis na água (batismo)
{
  add(scene, new THREE.Mesh(box(16, 0.06, 16), toon('#ffffff', { map: mosaicoTx() })), DOM, 0, -2, 0);
  const pint = toon('#ffffff', { map: pintadaTx(3) });
  // parede do fundo (z = -8) com o vão da porta
  add(scene, new THREE.Mesh(box(1.7, 4.0, 0.5), pint), DOM - 6.15, 2.0, -8.25, 0.04);
  add(scene, new THREE.Mesh(box(10.9, 4.0, 0.5), toon('#ffffff', { map: pintadaTx(6) })), DOM + 1.55, 2.0, -8.25, 0.04);
  add(scene, new THREE.Mesh(box(1.4, 1.5, 0.5), toon('#efe0c0')), ENTRADA.x, 3.25, -8.25, 0.04);
  // lá fora, atrás da porta: a rua clara de Cesareia (chão de areia e um muro branco)
  add(scene, new THREE.Mesh(box(5, 0.05, 6), toon('#e0c890')), ENTRADA.x, 0.0, -11.5, 0);
  add(scene, new THREE.Mesh(box(6, 3.2, 0.4), toon('#f4ecdc')), ENTRADA.x, 1.6, -13.5, 0.03);
  PORTA_DOM = porta(scene, ENTRADA.x, 0, -8.3, 1.4, 2.5);
  // paredes dos lados
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.5, 4.0, 14), toon('#ffffff', { map: pintadaTx(4) })), DOM + s * 7.25, 2.0, -1.5, 0.04);
  // telhado em volta (beiral de telhas inclinado para dentro), o céu aberto no meio
  const telha = toon('#c0603a');
  add(scene, new THREE.Mesh(box(15, 0.25, 2.2), telha), DOM, 4.2, -7.3, 0.04).rotation.x = 0.28;
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(2.2, 0.25, 14), telha), DOM + s * 6.3, 4.2, -1.5, 0.04).rotation.z = -s * 0.28;
  // colunas brancas junto das paredes
  for (const [x, z] of [[-5.8, -6.8], [5.8, -6.8], [-5.8, 2.0], [5.8, 2.0]]) { add(scene, new THREE.Mesh(cil(0.22, 0.26, 4.0, 14), toon('#f4efe4')), DOM + x, 2.0, z, 0.03); add(scene, new THREE.Mesh(box(0.7, 0.2, 0.7), toon('#e4dccc')), DOM + x, 4.05, z, 0.02); }
  // o tanque: borda de pedra clara, água azul (opaca: esconde as pernas de quem está dentro)
  const P = POOL, borda = toon('#ece4d4');
  for (const s of [-1, 1]) { add(scene, new THREE.Mesh(box(P.w + 0.4, 0.4, 0.2), borda), P.x, 0.2, P.z + s * (P.d / 2 + 0.1), 0.025); add(scene, new THREE.Mesh(box(0.2, 0.4, P.d), borda), P.x + s * (P.w / 2 + 0.1), 0.2, P.z, 0.025); }
  add(scene, new THREE.Mesh(box(P.w, 0.02, P.d), toon('#4aa8d8')), P.x, P.agua, P.z, 0);
  for (let i = 0; i < 2; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.36, 40), new THREE.MeshBasicMaterial({ color: '#e8f6ff', transparent: true, opacity: 0, depthWrite: false })); r.rotation.x = -Math.PI / 2; scene.add(r); ANEIS.push(r); }
  // vasos com plantas nos cantos do fundo e um banco de pedra
  for (const x of [-2.4, 5.0]) { add(scene, new THREE.Mesh(cil(0.3, 0.22, 0.6, 12), toon('#b8683a')), DOM + x, 0.3, -7.5, 0.02); add(scene, new THREE.Mesh(esfera(0.45, 12, 10), toon('#5a9a48')), DOM + x, 0.95, -7.5, 0.025); }
  add(scene, new THREE.Mesh(box(2.0, 0.45, 0.6), toon('#e4dccc')), DOM + 2.6, 0.22, -7.6, 0.025);
}

// ═════════ A RUA DE CESAREIA (x = -200): casas brancas, a fachada da casa de Cornélio com colunas, o porto e o mar ao fundo ═════════
const RUA = -200;
const PORTA_C_X = RUA;   // a porta da casa de Cornélio (face em z = -4)
let PORTA_RUA;
{
  add(scene, new THREE.Mesh(box(200, 0.06, 120), toon('#ffffff', { map: chaoTx('#dcc49a', 40) })), RUA, 0.0, -20, 0);
  // o mar (à direita e ao fundo) e o porto com um farol
  add(scene, new THREE.Mesh(box(100, 0.05, 320), toon('#3a8ac8')), RUA + 58, 0.03, -140, 0);   // o mar: só na faixa de Cesareia (x -192..-92)
  add(scene, new THREE.Mesh(box(90, 0.05, 260), toon('#3a8ac8')), RUA - 37, 0.03, -165, 0);
  add(scene, new THREE.Mesh(box(12, 1.0, 3), toon('#e8e0d0')), RUA + 14, 0.5, -48, 0.05);
  add(scene, new THREE.Mesh(cil(1.2, 1.5, 7, 10), toon('#f4efe4')), RUA + 19, 3.5, -48, 0.06);
  add(scene, new THREE.Mesh(cil(0.9, 0.9, 1.2, 10), toon('#e8b040')), RUA + 19, 7.6, -48, 0.05);
  // fachada da casa de Cornélio: parede branca com faixa vermelha, duas colunas, porta
  add(scene, new THREE.Mesh(box(8, 4.2, 4), toon('#ffffff', { map: paredeTx('#f2ebdc', 2) })), RUA, 2.1, -6.0, 0.05);
  add(scene, new THREE.Mesh(box(8.2, 0.35, 4.2), toon('#b8483a')), RUA, 4.0, -6.0, 0.03);
  add(scene, new THREE.Mesh(box(8.6, 0.3, 4.6), toon('#c0603a')), RUA, 4.35, -6.0, 0.03);
  for (const s of [-1, 1]) { add(scene, new THREE.Mesh(cil(0.17, 0.2, 3.0, 12), toon('#f4efe4')), RUA + s * 1.05, 1.5, -3.8, 0.02); add(scene, new THREE.Mesh(box(0.5, 0.15, 0.5), toon('#e4dccc')), RUA + s * 1.05, 3.05, -3.8, 0.015); }
  add(scene, new THREE.Mesh(box(2.6, 0.25, 0.6), toon('#e4dccc')), RUA, 3.2, -3.85, 0.02);
  add(scene, new THREE.Mesh(box(1.5, 2.55, 0.1), toon('#6a4a32')), RUA, 1.27, -3.97, 0.02);
  PORTA_RUA = porta(scene, RUA, 0, -3.92, 1.2, 2.3);
  // outras casas (à esquerda) e um muro baixo do lado do mar
  for (let i = 0; i < 7; i++) { const x = RUA - 7.5 - i * 4.2, h = 3 + rnd(i * 5) * 1.6;
    add(scene, new THREE.Mesh(box(3.8, h, 3.5), toon('#ffffff', { map: paredeTx(['#f2ebdc', '#ece0c8', '#f6f0e4'][i % 3], 2) })), x, h / 2, -6.2 - rnd(i) * 0.8, 0.04);
    add(scene, new THREE.Mesh(box(4.0, 0.2, 3.7), toon(['#c0603a', '#b0583a'][i % 2])), x, h + 0.1, -6.2 - rnd(i) * 0.8, 0.03);
    add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.6), new THREE.MeshBasicMaterial({ color: '#5a4030' })), x - 0.7, 0.8, -4.43 - rnd(i) * 0.8, 0); }
  add(scene, new THREE.Mesh(box(40, 0.6, 0.4), toon('#e8dcc4')), RUA + 26, 0.3, -9, 0.03);
  palmeira(RUA + 5.6, -6.5, 3.8); palmeira(RUA - 5.2, -2.2, 3.4);
}

// couro esticado (forma de pele de bicho: corpo com quatro pontas e cordinhas até a armação)
const PELE_TX = tex(bichoPele());
function bichoPele() { const c = canvas(256, 232), g = c.getContext('2d'); g.lineJoin = 'round';
  g.strokeStyle = '#4a3020'; g.lineWidth = 4; for (const [a, b, x, y] of [[30, 18, 64, 52], [226, 18, 192, 52], [30, 214, 64, 182], [226, 214, 192, 182]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(x, y); g.stroke(); }
  g.beginPath(); g.moveTo(128, 40); g.bezierCurveTo(170, 36, 176, 60, 196, 52); g.bezierCurveTo(206, 80, 186, 96, 200, 116); g.bezierCurveTo(186, 140, 206, 156, 196, 182);
  g.bezierCurveTo(176, 174, 170, 196, 128, 192); g.bezierCurveTo(86, 196, 80, 174, 60, 182); g.bezierCurveTo(50, 156, 70, 140, 56, 116); g.bezierCurveTo(70, 96, 50, 80, 60, 52); g.bezierCurveTo(80, 60, 86, 36, 128, 40); g.closePath();
  g.fillStyle = '#a8743e'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,230,180,.25)'; g.beginPath(); g.ellipse(118, 100, 40, 26, -0.3, 0, 7); g.fill(); return c; }
// ═════════ JOPE (x = 300): a casa do curtidor (com o terraço no telhado), peles secando, vizinhos, a praia e o mar à direita ═════════
const JOP = 300, TETO = 3.2;
let PORTA_JOPE;
const PANELA = V3(JOP + 2.4, 0, -0.6);
const VAPOR = [];
{
  add(scene, new THREE.Mesh(box(120, 0.06, 100), toon('#ffffff', { map: chaoTx('#d8c08c', 30) })), JOP - 30, 0.0, -20, 0);
  add(scene, new THREE.Mesh(box(6, 0.05, 100), toon('#ecd8a4')), JOP + 5.5, 0.01, -20, 0);                 // a areia da praia
  add(scene, new THREE.Mesh(box(100, 0.05, 300), toon('#3a8ac8')), JOP + 58.5, 0.03, -100, 0);              // o mar (x 308..408)
  for (let i = 0; i < 12; i++) add(scene, new THREE.Mesh(box(0.06, 0.02, 3 + rnd(i) * 3), new THREE.MeshBasicMaterial({ color: '#e8f6ff' })), JOP + 10 + i * 3.1, 0.06, -6 - rnd(i * 5) * 30, 0);   // espuma
  // a casa do curtidor: caixa de 6 × 3,2 × 6 (frente em z = -2), telhado plano = terraço, com mureta
  add(scene, new THREE.Mesh(box(6, TETO, 6), toon('#ffffff', { map: paredeTx('#e2d2b2', 2) })), JOP, TETO / 2, -5, 0.05);
  add(scene, new THREE.Mesh(box(6.2, 0.06, 6.2), toon('#ffffff', { map: lajeTx('#c8b088', 3) })), JOP, TETO + 0.03, -5, 0.02);
  const mur = toon('#d8c8a8');
  add(scene, new THREE.Mesh(box(6.2, 0.55, 0.25), mur), JOP, TETO + 0.28, -7.95, 0.025);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.25, 0.55, 6.0), mur), JOP + s * 2.98, TETO + 0.28, -5, 0.025);
  add(scene, new THREE.Mesh(box(6.2, 0.3, 0.25), mur), JOP, TETO + 0.15, -2.05, 0.025);
  // toldo de pano no terraço e uma esteira
  for (const [x, z] of [[-2.6, -7.6], [-0.6, -7.6]]) add(scene, new THREE.Mesh(cil(0.04, 0.04, 2.0, 6), toon('#6a4a2a')), JOP + x, TETO + 1.0, z, 0.012);
  add(scene, new THREE.Mesh(box(2.3, 0.05, 1.0), toon('#e8d8b0')), JOP - 1.6, TETO + 2.0, -7.3, 0.02).rotation.x = 0.2;
  add(scene, new THREE.Mesh(box(1.4, 0.02, 0.9), toon('#b8603a')), JOP, TETO + 0.07, -4.3, 0);
  // as peles secando em armações de madeira (no terraço e na rua)
  const pele = (x, y, z, s = 1) => { for (const dx of [-0.55, 0.55]) add(scene, new THREE.Mesh(cil(0.035, 0.035, 1.5 * s, 6), toon('#6a4a2a')), x + dx * s, y + 0.75 * s, z, 0.01);
    add(scene, new THREE.Mesh(box(1.2 * s, 0.06, 0.06), toon('#6a4a2a')), x, y + 1.45 * s, z, 0.01);
    const p = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.1 * s, 1.0 * s), new THREE.MeshBasicMaterial({ map: PELE_TX, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide })), x, y + 0.85 * s, z + 0.04, 0); };
  pele(JOP + 1.7, TETO, -7.5); pele(JOP - 3.8, 0, -1.4, 1.1); pele(JOP - 5.3, 0, -1.6, 1.0);
  // a porta da rua
  add(scene, new THREE.Mesh(box(1.5, 2.45, 0.12), toon('#6a4a32')), JOP - 0.8, 1.22, -1.97, 0.02);
  PORTA_JOPE = porta(scene, JOP - 0.8, 0, -1.9, 1.2, 2.2);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.6), new THREE.MeshBasicMaterial({ color: '#3a2a20' })), JOP + 1.5, 2.2, -1.98, 0);
  // casas vizinhas (à esquerda), mais baixas e mais altas
  for (let i = 0; i < 6; i++) { const x = JOP - 6.4 - i * 4.0, h = 2.4 + rnd(i * 3) * 1.8;
    add(scene, new THREE.Mesh(box(3.8, h, 5), toon('#ffffff', { map: paredeTx(['#e2d2b2', '#d8c49c', '#ece0c4'][i % 3], 2) })), x, h / 2, -6.5 - rnd(i) * 0.6, 0.04);
    add(scene, new THREE.Mesh(box(3.9, 0.12, 5.1), toon('#c8b088')), x, h + 0.06, -6.5 - rnd(i) * 0.6, 0.02); }
  for (let i = 0; i < 5; i++) { const x = JOP - 4 + i * 3.5, h = 2.2 + rnd(i * 7) * 1.5; add(scene, new THREE.Mesh(box(3.2, h, 3.4), toon('#ffffff', { map: paredeTx('#e2d2b2', 2) })), x, h / 2, -12 - rnd(i) * 2, 0.04); }
  palmeira(JOP + 4.6, -4.5, 4.2); palmeira(JOP + 6.4, -9, 3.6);
  // barquinhos no mar
  for (const [x, z] of [[JOP + 20, -26], [JOP + 31, -40]]) { add(scene, new THREE.Mesh(box(2.6, 0.5, 0.9), toon('#9a6a3e')), x, 0.3, z, 0.04); add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.9, 2.2, 3), toon('#f4efe4')), x, 1.6, z, 0.04); }
  // a panela da cozinheira: fogareiro de pedras, fogo, panela de barro e vapor
  for (let k = 0; k < 6; k++) add(scene, new THREE.Mesh(esfera(0.12, 8, 6), toon('#8a8478')), PANELA.x + Math.cos(k) * 0.3, 0.08, PANELA.z + Math.sin(k) * 0.3, 0.01);
  chama(PANELA.x, 0.05, PANELA.z + 0.05, 0.5);
  add(scene, new THREE.Mesh(cil(0.32, 0.26, 0.4, 14), toon('#b8683a')), PANELA.x, 0.42, PANELA.z, 0.02);
  add(scene, new THREE.Mesh(cil(0.3, 0.3, 0.02, 14), toon('#c89a4a')), PANELA.x, 0.62, PANELA.z, 0);
  for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(esfera(0.12, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); scene.add(m); VAPOR.push(m); }
}

// ═════════ A ESTRADA DA COSTA (x = 500): areia, o mar ao fundo, palmeiras ═════════
const EST = 500;
{
  add(scene, new THREE.Mesh(box(120, 0.06, 80), toon('#ffffff', { map: chaoTx('#dcc28e', 30) })), EST, 0, -10, 0);
  add(scene, new THREE.Mesh(box(120, 0.05, 2.4), toon('#c8a874')), EST, 0.02, 0.2, 0);
  add(scene, new THREE.Mesh(box(160, 0.05, 200), toon('#3a8ac8')), EST, 0.03, -130, 0);
  for (const [x, z, h] of [[EST - 9, -6, 3.6], [EST - 2, -8, 4.2], [EST + 5, -5.5, 3.4], [EST + 12, -7.5, 3.9], [EST - 15, -5, 3.5], [EST + 19, -6, 3.6]]) palmeira(x, z, h);
  for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(esfera(0.3 + rnd(i) * 0.3, 8, 6), toon('#a89878')), EST - 18 + i * 5.3, 0.15, -2.4 - rnd(i * 3) * 1.5, 0.02);
}

// ═════════ O MONTE E O TÚMULO (x = 700): no fim da tarde, três cruzes em silhueta bem longe; o túmulo na rocha com a pedra redonda ═════════
const MON = 700;
let PEDRA;
{
  add(scene, new THREE.Mesh(box(120, 0.06, 80), toon('#8a7a5a')), MON, 0, -10, 0);
  const monte = add(scene, new THREE.Mesh(esfera(14, 24, 12), toon('#6a5a48')), MON - 6, -6, -46, 0.1); monte.scale.set(1.6, 1, 1);
  for (const dx of [-3.2, 0, 3.2]) { const cz = -44, cy = 7.6, s = dx === 0 ? 1.15 : 0.95;
    add(scene, new THREE.Mesh(box(0.3 * s, 3.4 * s, 0.3), toon('#2a2028')), MON - 6 + dx, cy + 1.7 * s, cz, 0);
    add(scene, new THREE.Mesh(box(1.6 * s, 0.28 * s, 0.3), toon('#2a2028')), MON - 6 + dx, cy + 2.55 * s, cz, 0); }
  // a rocha do túmulo, com a entrada escura
  const rocha = add(scene, new THREE.Mesh(esfera(2.6, 20, 12), toon('#a8987c')), MON + 1.0, 0.2, -6.5, 0.05); rocha.scale.set(1.3, 1.0, 0.8);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.75, 24), new THREE.MeshBasicMaterial({ color: '#1e1814' })), MON + 0.4, 0.85, -4.42, 0);
  PEDRA = add(scene, new THREE.Mesh(cil(0.95, 0.95, 0.3, 28), toon('#b8ac94')), MON + 0.4, 0.95, -4.2, 0.03); PEDRA.rotation.x = Math.PI / 2;
  for (const [x, z] of [[MON - 3, -3], [MON + 4, -3.5], [MON - 1.5, -2]]) add(scene, new THREE.Mesh(esfera(0.35, 8, 6), toon('#5a8a3a')), x, 0.2, z, 0.02);
}

// ═════════ A VISÃO: o lençol grande (pano branco com barra azul) preso pelas quatro pontas, com bichos simpáticos dentro ═════════
const LW = 4.4, LD = 3.2, S1 = 0.85, S2 = 0.22;
const surf = (x, z) => { const u = x / (LW / 2), v = z / (LD / 2); return -S1 * (1 - u * u) * (1 - v * v) - 0.5 * S2 * ((1 - u * u) + (1 - v * v)); };
const LENCOL = new THREE.Group(); scene.add(LENCOL);
const CORDAS = [];
{
  const geo = new THREE.PlaneGeometry(LW, LD, 24, 18); geo.rotateX(-Math.PI / 2);
  const pa = geo.attributes.position; for (let i = 0; i < pa.count; i++) pa.setY(i, surf(pa.getX(i), pa.getZ(i))); geo.computeVertexNormals();
  const c = canvas(512, 512), g = c.getContext('2d'); g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = '#5a8ad0'; g.lineWidth = 18; g.strokeRect(22, 22, 468, 468); g.strokeStyle = '#e8c060'; g.lineWidth = 6; g.strokeRect(50, 50, 412, 412);
  g.strokeStyle = 'rgba(160,150,130,.25)'; g.lineWidth = 3; for (let k = 90; k < 430; k += 46) { g.beginPath(); g.moveTo(70, k); g.quadraticCurveTo(256, k + 14, 442, k); g.stroke(); }
  add(LENCOL, new THREE.Mesh(geo, toon('#ffffff', { map: tex(c), side: THREE.DoubleSide })), 0, 0, 0, 0);
  // contorno da borda (tubo de tinta)
  const pts = []; const N = 24;
  for (let i = 0; i <= N; i++) pts.push(V3(-LW / 2 + LW * i / N, 0, -LD / 2));
  for (let i = 1; i <= N; i++) pts.push(V3(LW / 2, 0, -LD / 2 + LD * i / N));
  for (let i = 1; i <= N; i++) pts.push(V3(LW / 2 - LW * i / N, 0, LD / 2));
  for (let i = 1; i < N; i++) pts.push(V3(-LW / 2, 0, LD / 2 - LD * i / N));
  for (const p of pts) p.y = surf(p.x, p.z);
  add(LENCOL, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 200, 0.035, 6, true), new THREE.MeshBasicMaterial({ color: INK })), 0, 0, 0, 0);
  // nós nas quatro pontas
  for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) add(LENCOL, new THREE.Mesh(esfera(0.1, 10, 8), toon('#f4efe4')), x * LW / 2, 0.02, z * LD / 2, 0.02);
  // as cordas de luz que sobem das pontas até o céu
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(cil(0.03, 0.03, 40, 6), new THREE.MeshBasicMaterial({ color: '#fff2b8', fog: false })); scene.add(m); CORDAS.push(m); }
}
// bichos (cartões desenhados, de frente para a câmera): porco, lagarto, coelho, duas aves, tartaruga
const bichoCv = (pinta) => { const c = canvas(256, 256), g = c.getContext('2d'); g.lineJoin = 'round'; g.lineCap = 'round'; pinta(g); return c; };
const elp = (g, x, y, rx, ry, cor, lw = 6, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); if (cor) { g.fillStyle = cor; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
const olho = (g, x, y, r = 7) => { elp(g, x, y, r, r * 1.2, INK, 0); elp(g, x - r * 0.35, y - r * 0.45, r * 0.35, r * 0.35, '#ffffff', 0); };
const BICHOS_DEF = {
  porco: { w: 1.0, h: 0.85, cv: bichoCv(g => {
    for (const x of [92, 120, 160, 186]) { g.fillStyle = '#f0a0b0'; g.fillRect(x - 10, 168, 20, 40); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(x - 10, 168, 20, 40); }
    g.beginPath(); g.moveTo(206, 128); g.bezierCurveTo(232, 110, 236, 146, 216, 140); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    elp(g, 140, 140, 74, 50, '#f6b4c2'); elp(g, 72, 118, 44, 42, '#f6b4c2');
    for (const [x, r] of [[52, -0.5], [92, 0.4]]) { g.beginPath(); g.moveTo(x - 14, 86); g.lineTo(x, 58); g.lineTo(x + 14, 86); g.closePath(); g.fillStyle = '#f09aac'; g.fill(); g.lineWidth = 6; g.stroke(); }
    elp(g, 48, 132, 20, 15, '#f08aa0'); elp(g, 42, 132, 4, 5, INK, 0); elp(g, 54, 132, 4, 5, INK, 0);
    olho(g, 64, 108); olho(g, 92, 108); g.beginPath(); g.arc(78, 146, 12, 0.3, 2.8); g.lineWidth = 5; g.stroke();
    elp(g, 52, 122, 8, 5, 'rgba(240,120,140,.5)', 0); elp(g, 104, 124, 8, 5, 'rgba(240,120,140,.5)', 0); }) },
  lagarto: { w: 1.1, h: 0.55, cv: bichoCv(g => {
    g.beginPath(); g.moveTo(170, 150); g.bezierCurveTo(215, 150, 240, 128, 236, 104); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.lineWidth = 12; g.strokeStyle = '#7ac850'; g.stroke();
    for (const [x, y, d] of [[90, 170, -1], [150, 172, 1], [100, 120, -1], [160, 122, 1]]) { g.beginPath(); g.moveTo(x, (y + 145) / 2); g.lineTo(x + d * 14, y); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#6ab840'; g.stroke(); }
    elp(g, 125, 146, 62, 26, '#86d45a'); elp(g, 52, 140, 34, 24, '#86d45a');
    for (const [x, y] of [[110, 138], [135, 152], [150, 136]]) elp(g, x, y, 7, 5, '#5aa83a', 0);
    olho(g, 46, 132, 6); g.beginPath(); g.arc(34, 146, 10, 0.2, 1.8); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }) },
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
// posição de cada bicho no lençol (x, z locais)
const BICHOS = [['porco', -0.85, -0.2], ['lagarto', 0.85, 0.35], ['coelho', 0.05, -0.55], ['ave1', -1.2, 0.5], ['ave2', 1.25, -0.4], ['tartaruga', -0.3, 0.6]].map(([k, x, z]) => {
  const d = BICHOS_DEF[k], geo = new THREE.PlaneGeometry(d.w * 1.35, d.h * 1.35); geo.translate(0, d.h / 2, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex(d.cv), transparent: true, alphaTest: 0.05, side: THREE.DoubleSide })); scene.add(m);
  return { k, x, z, m };
});
// o lençol: centro (cx, cy, cz), inclinação para a câmera, balanço suave
function lencol(t, cx, cy, cz, incl = 0.5, op = 1, puro = 0) {
  LENCOL.visible = true; LENCOL.position.set(cx, cy, cz); LENCOL.rotation.set(incl, 0, Math.sin(t * 1.3) * 0.03); LENCOL.updateMatrixWorld(true);
  const cantos = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  cantos.forEach(([a, b], i) => { const P = LENCOL.localToWorld(V3(a * LW / 2, 0.02, b * LD / 2)); const m = CORDAS[i]; m.visible = true; m.position.set(P.x, P.y + 20, P.z); });
  BICHOS.forEach((b, i) => { const P = LENCOL.localToWorld(V3(b.x, surf(b.x, b.z) + 0.02, b.z)); const hop = b.k === 'coelho' ? Math.abs(Math.sin(t * 4.2)) * 0.1 : b.k.startsWith('ave') ? Math.abs(Math.sin(t * 5 + i)) * 0.06 : Math.sin(t * 2 + i) * 0.015;
    b.m.visible = true; b.m.position.set(P.x, P.y - 0.05 + hop, P.z + 0.05); b.m.rotation.set(0, Math.atan2(cam.position.x - P.x, cam.position.z - P.z), Math.sin(t * 2.4 + i * 1.7) * 0.06);
    if (puro > 0.01) { const s = 0.9 * b.m.geometry.parameters.height + 0.3, d = P.clone().sub(cam.position).normalize().multiplyScalar(0.35); glowB(P.x + d.x, P.y + 0.3 + d.y, P.z + d.z, s * (1 + 0.3 * puro), 0.55 * puro * (0.85 + 0.15 * Math.sin(t * 3 + i))); } });   // [revisão] brilho ATRÁS do bicho: o contorno fica limpo
}

// ——— personagens ———
const SOLD = { armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' };
const ELENCO = {
  cornelio: { pele: '#e2b48c', manto: '#b8402e', armadura: '#c9cdd6', capa: '#b0202a', capacete: '#e0b040', crista: '#d8302a', cabelo: '#3a2618', estilo: 'curto' },
  cornelioSem: { pele: '#e2b48c', manto: '#b8402e', armadura: '#c9cdd6', capa: '#b0202a', cabelo: '#3a2618', estilo: 'curto' },   // [revisão] sem o capacete, do batismo em diante
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  anjo: { luz: true },
  // os enviados: dois servos e um soldado piedoso
  s1: { pele: '#c08a60', manto: '#8a7a5a', faixa: '#4a3a2a', cabelo: '#2a1d16', estilo: 'curto' },
  s2: { pele: '#d0a07a', manto: '#5a7a8a', faixa: '#e6d3b0', cabelo: '#5a3a22', estilo: 'curto' },
  sold: { pele: '#d9a87e', manto: '#a83a2a', ...SOLD },
  // em Cesareia: o pobre e o menino
  pobre: { pele: '#c99a72', manto: '#9a8a70', faixa: '#6a5a40', cabelo: '#8a8680', estilo: 'careca', barba: '#a8a49c' },
  menino: { pele: '#d9a87e', manto: '#c89a5a', faixa: '#7a5a3a', cabelo: '#3a2618', estilo: 'curto' },
  // em Jope: a cozinheira e os irmãos que vão com Pedro
  coz: { pele: '#e2b48c', manto: '#c86a4a', faixa: '#f2e6c8', capuz: '#e8d8b0', cilios: true },
  j1: { pele: '#c99a72', manto: '#3f7a6a', faixa: '#e6d3b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  j2: { pele: '#d0a07a', manto: '#7a5a8a', faixa: '#3a2a4a', capuz: '#d8ccb0', barba: '#6a4a2a' },
  j3: { pele: '#b98a62', manto: '#9a7a4a', faixa: '#4a3a22', cabelo: '#5a3a22', estilo: 'careca', barba: '#5a3a22' },
  // a família e os amigos de Cornélio (gentios, roupas romanas coloridas)
  esposa: { pele: '#ecc29c', manto: '#d07a9a', barra: '#f2e6c8', faixa: '#8a3a5a', cabelo: '#5a3a22', estilo: 'longo', cilios: true },
  filho: { pele: '#e2b48c', manto: '#e8b040', faixa: '#b8402e', cabelo: '#3a2618', estilo: 'curto' },
  filha: { pele: '#ecc29c', manto: '#7ab0d8', faixa: '#f2e6c8', cabelo: '#5a3a22', estilo: 'longo', cilios: true },
  avo: { pele: '#e2b48c', manto: '#f0ead8', barra: '#7a3a8a', faixa: '#7a3a8a', cabelo: '#e8e4dc', estilo: 'careca', barba: '#e8e4dc' },
  amigo1: { pele: '#c99a72', manto: '#f0ead8', barra: '#b8402e', faixa: '#b8402e', cabelo: '#1e1612', estilo: 'curto' },
  amiga1: { pele: '#d9a87e', manto: '#6ab07a', barra: '#f2e6c8', faixa: '#2a5a3a', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
  amigo2: { pele: '#e2b98f', manto: '#4a6ab0', barra: '#e8c060', faixa: '#e8c060', cabelo: '#8a5a2a', estilo: 'curto', barba: '#8a5a2a' },
  amiga2: { pele: '#c08a60', manto: '#e08a4a', barra: '#f2e6c8', faixa: '#8a4a2a', capuz: '#f2e6c8', cilios: true },
  sold2: { pele: '#c99a72', manto: '#a83a2a', ...SOLD },
  tio: { pele: '#d0a07a', manto: '#8a5a3a', barra: '#e8c060', faixa: '#e8c060', cabelo: '#4a3020', estilo: 'curto', barba: '#4a3020' },
};
const HD = { cornelio: 2.2, cornelioSem: 2.2, pedro: 2.2, anjo: 1.6, esposa: 1.6, j1: 1.6, j2: 1.6, j3: 1.6, filho: 1.5 };
const ESCALA = { filho: 0.72, filha: 0.84, menino: 0.7 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.3, c = canvas(800 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
let _lingua = 0, _brilhoP = 0, _t = 0;   // chaminhas e luz no peito para quem recebeu o Espírito
const GENTIOS = ['cornelio', 'cornelioSem', 'esposa', 'filho', 'filha', 'avo', 'amigo1', 'amiga1', 'amigo2', 'amiga2', 'sold2', 'tio', 's1', 's2', 'sold'];
function pessoa(k, x, z, p, luzc, y = 0, op = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(ESCALA[k] || 1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(k === 'anjo' ? '#ffffff' : luzc); c.m.material.opacity = op; c.m.material.depthWrite = op > 0.98;
  if (GENTIOS.includes(k) && _lingua > 0 && p.lingua === undefined) p = { ...p, lingua: _lingua, linguaFase: _t * 1.6 + GENTIOS.indexOf(k) * 1.3, brilhoPeito: _brilhoP };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESCALA[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * m.scale.y)]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * m.scale.y, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
function ikLean(side, u, v, leanDeg, dv = 0) { const a = -leanDeg * Math.PI / 180, x = u - 300, y = v - 975; return ik(side, 300 + x * Math.cos(a) - y * Math.sin(a), 975 + x * Math.sin(a) + y * Math.cos(a) - dv); }
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); return o; };
const PEITO = { armL: 0.3, bendL: -0.3, ...ik(1, 318, 560) };              // mão direita no peito
const PEITO2 = { ...ik(-1, 282, 560), ...ik(1, 318, 560) };                // as duas mãos no peito
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };         // mãos postas
const BARRIGA = { ...ik(-1, 262, 640), ...ik(1, 338, 640) };               // mãos na barriga (fome)
const QUEIXO = { ...ik(-1, 250, 600), ...ik(1, 322, 446) };                // mão no queixo (pensando)
const APONTA_D = { armL: 0.3, bendL: -0.3, armR: 1.45, bendR: -0.08 };
const APONTA_E = { armR: 0.3, bendR: -0.3, armL: 1.45, bendL: -0.08 };
const ALTO = { ...ik(-1, 175, 430), ...ik(1, 425, 430) };                  // as duas mãos para cima (alegria)
const PALMAS = { ...ik(-1, 128, 650), ...ik(1, 472, 650) };   // [revisão] alvo mais longe e mais baixo: cotovelo nunca em "^"                // palmas abertas para cima
const AFASTA = { armL: 0.3, bendL: -0.3, ...ik(1, 470, 560) };   // [revisão] palma à frente do peito             // mão de palma para fora ("não!")
const CIMA_D = { armL: 0.3, bendL: -0.3, armR: 2.75, bendR: 0.05 };       // braço direito esticado para o alto
const ESPANTO = { ...ik(-1, 140, 440), ...ik(1, 460, 440) };              // mãos abertas no alto dos lados (maravilha)
const respira = (t, s) => ({ bob: Math.sin(t * 1.6 + s) * 0.004 });
// fala: os dois estados têm SEMPRE os mesmos olhos e sobrancelhas (falaFeliz↔alegre, falaFocus↔focus, falaMedo↔medo, falaCalmo↔calmo)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const nega = (t, a, b, amp = 14) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
const bate = (t, a, b) => t >= a && t < b ? Math.max(0, Math.sin((t - a) * 2 * Math.PI * 2.6)) : 0;
const pula = (t, a, f = 6, amp = 0.1, s = 0) => t > a ? Math.abs(Math.sin((t - a) * f + s)) * amp * ease(t, a, a + 0.2) : 0;

// ——— câmera e ambiente ———
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
const AMB = {
  dia: { top: '#4a8ee0', hor: '#d8eaf6', hs: '#fff6e8', hg: '#8a7a60', hi: 2.0, kc: '#fff2dc', ki: 1.4, luz: '#ffffff', fog: '#dce8f0' },
  tarde: { top: '#5a8ad0', hor: '#f4dcb4', hs: '#fff0d8', hg: '#8a6a50', hi: 2.0, kc: '#ffe4b8', ki: 1.5, luz: '#fff6ea', fog: '#f0dcc0' },
  visao: { top: '#e8b860', hor: '#fff4d8', hs: '#fff4dc', hg: '#9a8060', hi: 2.2, kc: '#fff0c8', ki: 1.5, luz: '#fffaf0', fog: '#fff0d8' },
  anjo: { top: '#6a86c0', hor: '#fff0d4', hs: '#fff6e0', hg: '#9a8068', hi: 2.3, kc: '#fff4d8', ki: 1.5, luz: '#fffaf2', fog: '#f4e4cc' },
  ocaso: { top: '#3a3a6a', hor: '#e08a5a', hs: '#f0c8b0', hg: '#5a4a48', hi: 1.8, kc: '#ffb890', ki: 1.1, luz: '#f8e0d0', fog: '#a87a70' },
  alva: { top: '#6a9ad8', hor: '#ffe0a8', hs: '#fff0d8', hg: '#8a7058', hi: 2.1, kc: '#ffe0a8', ki: 1.5, luz: '#fff8ec', fog: '#f4dcb0' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  return m(a.luz, b?.luz);
}

// ——— lugares fixos no átrio ———
const ORA_C = V3(DOM + 2.0, 0, -6.2), ANJO_P = V3(DOM + 3.0, 0, -6.8);   // canto de oração de Cornélio e onde o anjo aparece
// a família reunida (10 pessoas) atrás da área livre, entre a entrada e o tanque
const FAMILIA = [ // [k, x, z]
  ['avo', DOM - 1.1, -6.6], ['amigo1', DOM - 0.25, -6.7], ['amigo2', DOM + 0.6, -6.7], ['sold2', DOM + 1.45, -6.6], ['tio', DOM + 2.3, -6.5],
  ['esposa', DOM - 0.85, -5.5], ['amiga1', DOM + 0.0, -5.6], ['amiga2', DOM + 0.85, -5.6], ['filha', DOM + 1.7, -5.3], ['filho', DOM - 0.35, -4.6],
];
const ENVIADOS = [['s1', DOM + 3.4, -4.7], ['s2', DOM + 4.1, -5.4], ['sold', DOM + 3.7, -6.3]];
function familia(t, L, f = () => ({}), lista = FAMILIA) {
  lista.forEach(([k, x, z], i) => pessoa(k, x, z, { e: 'alegre', blink: blinkAt(t, i + 3), look: 0, ...MAOS, ...respira(t, i), ...f(k, i, x, z) }, L));
}

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  GLOWS.forEach(m => m.visible = false); GLOWS_B.forEach(m => m.visible = false); _gi = 0; _gb = 0;
  LENCOL.visible = false; CORDAS.forEach(m => m.visible = false); BICHOS.forEach(b => b.m.visible = false);
  ANEIS.forEach(r => r.material.opacity = 0); VAPOR.forEach(v => v.material.opacity = 0);
  PORTA_DOM.rotation.y = 0; PORTA_RUA.rotation.y = 0; PORTA_JOPE.rotation.y = 0;
  PEDRA.position.set(MON + 0.4, 0.95, -4.2); PEDRA.rotation.set(Math.PI / 2, 0, 0);
  NUVENS.visible = true; scene.fog.near = 40; scene.fog.far = 220;
  _lingua = 0; _brilhoP = 0;
  chamasVivas(t);
  const B = s => blinkAt(t, s);
  let L;

  if (t < 3.36) {
    // ——— 1 · "tipo assim: Cornélio, um centurião lá em Cesareia": na porta da casa, o centurião de capa vermelha e penacho sorri; atrás, a cidade branca e o mar ———
    L = ambiente(AMB.dia);
    camMove(t, 0, 3.36, [RUA + 0.75, 1.6, 4.2], [RUA + 0.65, 1.5, 2.9], [RUA + 0.75, 1.3, -1.0], [RUA + 0.65, 1.25, -1.0], 44);
    const cumpr = ease(t, 1.9, 2.3) * (1 - ease(t, 2.9, 3.3));
    pessoa('cornelio', RUA + 0.5, -2.2, { e: 'alegre', blink: false, look: 0.2, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, 440, 330) }, cumpr), aceno: 4 * cumpr }, L);
  } else if (t < 5.82) {
    // ——— 2 · "que era super dedicado e vivia orando": no canto do átrio, ele olha para o alto e se ajoelha para orar (descida de ~0,5 s em "orando") ———
    L = ambiente(AMB.tarde);
    camMove(t, 3.36, 5.82, [ORA_C.x + 0.15, 2.6, ORA_C.z + 3.8], [ORA_C.x + 0.15, 2.45, ORA_C.z + 3.3], [ORA_C.x + 0.15, 0.75, ORA_C.z], [ORA_C.x + 0.15, 0.6, ORA_C.z], 46);
    const aj = ease(t, 5.25, 5.75), maos = ease(t, 4.1, 4.5);
    pessoa('cornelio', ORA_C.x, ORA_C.z, { e: 'calmo', blink: false, look: 0, cima: 0.6 * (1 - aj), ajoelhado: aj, ...misturaPose(SOLTO, ORA, maos), ...respira(t, 1) }, L);
  } else if (t < 7.12) {
    // ——— 3 · "e ajudando geral": na rua, ele entrega um pão redondo, de mão em mão, ao homem pobre; o menino sorri ———
    L = ambiente(AMB.dia);
    camAt([RUA + 1.0, 1.5, 3.2], [RUA + 1.0, 1.1, -1.6], 46);
    const X = RUA + 0.35, PX = RUA + 1.65;
    poe('cornelio', X, -1.5); poe('pobre', PX, -1.6);
    const meio = V3((X + PX) / 2, 1.05, -1.55);
    const estC = ease(t, 5.84, 6.25), troca = t >= 6.45, recolhe = ease(t, 6.55, 6.95);
    const mc = paraCartao('cornelio', meio), mp = paraCartao('pobre', meio);
    const poseC = misturaPose(SOLTO, { ...ik(-1, mc[0] - 50, mc[1] + 10), ...ik(1, mc[0] + 10, mc[1] + 10) }, troca ? 1 - recolhe : estC);
    const estP = ease(t, 6.05, 6.4), poseP = troca ? misturaPose({ ...ik(-1, mp[0] - 10, mp[1] + 10), ...ik(1, mp[0] + 50, mp[1] + 10) }, { ...ik(-1, 240, 600), ...ik(1, 360, 600) }, recolhe) : misturaPose(SOLTO, { ...ik(-1, mp[0] - 10, mp[1] + 10), ...ik(1, mp[0] + 50, mp[1] + 10) }, estP);
    pessoa('cornelio', X, -1.5, { e: 'alegre', blink: false, look: 1, ...poseC, pao: troca ? undefined : 'inteiro', lean: 4 * (troca ? 1 - recolhe : estC) }, L);
    pessoa('pobre', PX, -1.6, { e: troca ? 'alegre' : 'sad', blink: false, look: -1, ...poseP, pao: troca ? 'inteiro' : undefined }, L);
    pessoa('menino', PX + 0.75, -1.1, { e: 'alegre', blink: false, look: -1, ...MAOS, ...(troca ? { bob: -pula(t, 6.5, 9, 0.05) } : {}) }, L);
  } else if (t < 10.62) {
    // ——— 4 · "do nada vê um anjo chamando pelo nome e dizendo": ele ora de joelhos; uma luz cresce em rampa e o anjo de luz aparece ao lado; ele ergue o rosto, com medo ———
    const kl = ease(t, 7.36, 8.3);
    L = ambiente(AMB.tarde, AMB.anjo, kl);
    camAt([ORA_C.x + 0.4, 2.5, ORA_C.z + 4.1], [ORA_C.x + 0.4, 0.65, ORA_C.z - 0.3], 52);
    glowB(ANJO_P.x, 1.3, ANJO_P.z - 0.3, 4.2 * (0.6 + 0.4 * kl), 0.8 * kl);
    const ka = ease(t, 7.8, 8.45), viu = t >= 7.76;
    const tremor = viu ? Math.sin(t * 40) * 0.006 : 0;
    pessoa('cornelio', ORA_C.x + tremor, ORA_C.z, { e: viu ? 'medo' : 'sereno', blink: false, look: viu ? 0.7 : 0, cima: viu ? 0.5 : 0, ajoelhado: 1, ...(viu ? misturaPose(ORA, PEITO2, ease(t, 7.8, 8.2)) : ORA), ...respira(t, 1) }, L);
    poe('anjo', ANJO_P.x, ANJO_P.z);
    const alvo = paraCartao('anjo', doCartao('cornelio', 330, 520)), chama = ease(t, 8.36, 8.7), aponta = ease(t, 10.16, 10.45);
    const bA = aponta > 0 ? misturaPose({ ...ik(-1, alvo[0], alvo[1]) }, { armL: 1.6, bendL: -0.4 }, aponta) : misturaPose(SOLTO, ik(-1, alvo[0], alvo[1]), chama);
    if (ka > 0.01) pessoa('anjo', ANJO_P.x, ANJO_P.z, { ...SOLTO, ...bA, armR: 0.3, bendR: -0.3, ...respira(t, 4) }, '#ffffff', 0, ka);
  } else if (t < 14.0) {
    // ——— 5 · "manda buscar Pedro em Jope, na casa do curtidor, perto do mar": Pedro no terraço da casa do curtidor; a câmera recua e mostra a casa, as peles secando e o mar ———
    L = ambiente(AMB.dia);
    camMove(t, 10.62, 13.6, [JOP + 0.3, TETO + 1.5, -1.4], [JOP + 2.4, 3.6, 9.0], [JOP, TETO + 1.0, -5.2], [JOP + 2.2, 2.6, -4.6], 44, 46);
    pessoa('pedro', JOP, -4.6, { e: 'calmo', blink: B(2), look: 0.5, ...MAOS, ...respira(t, 2) }, L, TETO);
    pessoa('coz', PANELA.x - 0.7, -0.9, { e: 'happy', blink: false, look: 1, ...ik(-1, 240, 640), ...ik(1, 420, 610 + Math.sin(t * 5) * 20) }, L);
  } else if (t < 15.95) {
    // ——— 6 · "Cornélio fica tremendo, mas…": de joelhos, ele treme de medo; o anjo já se foi e a luz baixa devagar; em "mas" ele se levanta ———
    const kl = 1 - ease(t, 14.0, 14.9);
    L = ambiente(AMB.tarde, AMB.anjo, kl);
    camAt([ORA_C.x + 0.1, 2.4, ORA_C.z + 2.9], [ORA_C.x + 0.1, 0.6, ORA_C.z], 46);
    glowB(ANJO_P.x, 1.3, ANJO_P.z - 0.3, 3.4, 0.6 * kl);
    const lev = ease(t, 15.36, 15.85), tremor = Math.sin(t * 38) * 0.008 * (1 - lev);
    pessoa('cornelio', ORA_C.x + tremor, ORA_C.z, { e: 'medo', blink: false, look: 0.4, ajoelhado: 1 - lev, ...PEITO2, lean: 3 * lev, ...respira(t, 1) }, L);
  } else if (t < 18.15) {
    // ——— 7 · "já organiza tudo e manda gente na hora": ele chama dois servos e um soldado, explica e aponta a porta; eles assentem e saem ———
    L = ambiente(AMB.tarde);
    camAt([DOM - 1.5, 1.7, 1.3], [DOM - 1.5, 1.05, -4.8], 50);
    const ap = ease(t, 16.72, 17.0), vai = ease(t, 17.3, 18.15);
    pessoa('cornelio', DOM - 0.6, -4.6, { e: fala(t, 15.95, 17.6, 'falaFocus', 'focus'), blink: false, look: -1, ...misturaPose({ armL: 0.3, bendL: -0.3, ...ik(1, 420, 560) }, { ...APONTA_E }, ap) }, L);
    // os três ouvem (olhando para Cornélio), assentem e andam para a porta (à esquerda, para fora do quadro)
    [['s1', -2.0, -4.0], ['sold', -2.65, -4.8], ['s2', -1.6, -5.4]].forEach(([k, dx, z], i) => {
      const ac = t > 16.9 && t < 17.4 ? Math.max(0, Math.sin((t - 16.9) * 12 + i)) * 7 : 0, x = DOM + dx - 3.2 * vai;
      pessoa(k, x, z, { e: 'focus', blink: false, look: vai > 0.05 ? -1 : 1, ...(k === 'sold' ? MAOS : SOLTO), aceno: ac, ...(vai > 0.01 ? passo(t, 9, i) : {}) }, L); });
  } else if (t < 20.5) {
    // ——— 8 · "porque parecia sério demais pra ignorar": na estrada da costa, os três andam depressa, atravessando o quadro ———
    L = ambiente(AMB.tarde);
    const k = (t - 18.15) / (20.5 - 18.15), gx = lerp(EST + 2.4, EST - 1.6, k), cx = gx + 0.85;
    camAt([cx, 1.6, 6.4], [cx, 1.15, -0.4], 48);
    pessoa('sold', gx, 0.2, { e: 'focus', blink: false, look: -1, ...MAOS, ...passo(t, 10, 0), lean: -5 }, L);
    pessoa('s1', gx + 0.85, 0.5, { e: 'focus', blink: false, look: -1, armL: 0.5 + Math.sin(t * 10) * 0.3, bendL: -0.6, armR: 0.5 - Math.sin(t * 10) * 0.3, bendR: -0.6, ...passo(t, 10, 1), lean: -5 }, L);
    pessoa('s2', gx + 1.7, 0.1, { e: 'focus', blink: false, look: -1, armL: 0.5 - Math.sin(t * 10) * 0.3, bendL: -0.6, armR: 0.5 + Math.sin(t * 10) * 0.3, bendR: -0.6, ...passo(t, 10, 2), lean: -5 }, L);
  } else if (t < 22.66) {
    // ——— 9 · "no dia seguinte, Pedro tá no terraço": o terraço do telhado ao meio-dia, os telhados vizinhos e o mar; Pedro sobe e para no meio ———
    L = ambiente(AMB.dia);
    camMove(t, 20.5, 22.66, [JOP + 1.0, TETO + 3.4, 2.6], [JOP + 0.8, TETO + 2.6, 1.6], [JOP - 0.2, TETO + 0.6, -4.6], [JOP - 0.2, TETO + 0.8, -4.6], 46);
    const k = ease(t, 20.5, 21.6), px = lerp(JOP - 1.3, JOP - 0.3, k);
    pessoa('pedro', px, -4.4, { e: 'calmo', blink: B(2), look: 0.4, ...SOLTO, ...(k < 1 ? passo(t, 7) : {}) }, L, TETO);
  } else if (t < 23.90) {
    // ——— 10 · "com fome esperando a comida": close; Pedro leva as mãos à barriga, sobrancelhas para cima e boca de cantos para baixo; o vapor da panela sobe pela mureta ———
    L = ambiente(AMB.dia);
    camAt([JOP - 0.3, TETO + 1.35, -2.0], [JOP - 0.3, TETO + 1.05, -4.4], 42);
    const bar = ease(t, 22.7, 23.0);
    for (let i = 0; i < VAPOR.length; i++) { const f = ((t * 0.55 + i / VAPOR.length) % 1), v = VAPOR[i]; v.position.set(JOP + 0.45 + Math.sin(f * 6 + i) * 0.1, TETO + 0.1 + f * 1.6, -3.6); v.scale.setScalar(0.35 + f * 0.7); v.material.opacity = 0.7 * Math.sin(Math.PI * f) * ease(t, 23.2, 23.6); }
    pessoa('pedro', JOP - 0.3, -4.4, { e: 'angustia', blink: false, look: t > 23.5 ? 0.6 : -0.3, ...misturaPose(SOLTO, BARRIGA, bar), lean: 3 * bar }, L, TETO);
  } else if (t < 24.75) {
    // ——— 11 · "esperando a comida": lá embaixo, a cozinheira mexe a panela que solta vapor ———
    L = ambiente(AMB.dia);
    camAt([PANELA.x - 0.35, 1.25, 2.2], [PANELA.x - 0.35, 0.8, -0.8], 44);
    for (let i = 0; i < VAPOR.length; i++) { const f = ((t * 0.55 + i / VAPOR.length) % 1), v = VAPOR[i]; v.position.set(PANELA.x + Math.sin(f * 6 + i) * 0.12, 0.75 + f * 1.4, PANELA.z); v.scale.setScalar(0.5 + f * 1.0); v.material.opacity = 0.75 * Math.sin(Math.PI * f); }
    pessoa('coz', PANELA.x - 0.75, -0.9, { e: 'happy', blink: false, look: 1, ...ik(-1, 240, 640), ...ik(1, 430 + Math.sin(t * 5) * 18, 640 + Math.cos(t * 5) * 10) }, L);
  } else if (t < 26.50) {
    // ——— 12 · "numa visão muito doida": Pedro se ajoelha para orar (de cima), fecha os olhos; o céu fica dourado em rampa ———
    const kv = ease(t, 24.85, 25.9);
    L = ambiente(AMB.dia, AMB.visao, kv);
    camMove(t, 24.75, 26.5, [JOP - 0.3, TETO + 2.4, -1.4], [JOP - 0.3, TETO + 2.3, -1.7], [JOP - 0.3, TETO + 0.75, -4.4], [JOP - 0.3, TETO + 0.7, -4.4], 46);
    glowB(JOP - 0.3, TETO + 2.0, -5.9, 5.0, 0.55 * kv);
    const aj = ease(t, 24.78, 25.28);
    pessoa('pedro', JOP - 0.3, -4.4, { e: t < 25.25 ? 'calmo' : 'sereno', blink: false, look: 0, ajoelhado: aj, ...misturaPose(BARRIGA, ORA, ease(t, 24.75, 25.1)), ...respira(t, 2) }, L, TETO);
  } else if (t < 28.40) {
    // ——— 13 · "desce um lençol do céu": de baixo, Pedro de joelhos olha para o alto; o lençol grande desce do céu preso pelas pontas ———
    L = ambiente(AMB.visao);
    camAt([JOP + 0.3, TETO + 1.3, 3.2], [JOP - 0.1, TETO + 2.9, -4.6], 56);
    const d = ease(t, 26.5, 28.3);
    lencol(t, JOP - 0.1, TETO + lerp(13, 3.9, d), -6.2, 0.5);
    glowB(JOP - 0.1, TETO + 9, -9, 9, 0.5);
    pessoa('pedro', JOP - 0.3, -3.2, { e: 'surprised', blink: false, look: 0, cima: 1.2, ajoelhado: 1, ...misturaPose(ORA, ESPANTO, ease(t, 27.0, 27.5)) }, L, TETO);
  } else if (t < 29.80) {
    // ——— 14 · "cheio de bicho 'impuro'": de perto, dentro do lençol: porco, lagarto, coelho, aves e tartaruga, simpáticos e mexendo ———
    L = ambiente(AMB.visao);
    camMove(t, 28.4, 29.8, [JOP - 0.1, TETO + 5.9, -1.7], [JOP - 0.1, TETO + 5.8, -2.1], [JOP - 0.1, TETO + 3.4, -6.4], [JOP - 0.1, TETO + 3.4, -6.4], 50);
    lencol(t, JOP - 0.1, TETO + 3.9, -6.2, 0.5);
    glowB(JOP - 0.1, TETO + 9, -10, 9, 0.5);
  } else if (t < 33.62) {
    // ——— 15 · "e uma voz manda ele comer, e ele 'não, para, jamais'": a voz é só luz no alto (sobe em rampa e respira devagar); Pedro balança a cabeça e afasta com a mão ———
    L = ambiente(AMB.visao);
    camAt([JOP - 0.1, TETO + 0.95, -0.2], [JOP - 0.3, TETO + 2.0, -4.4], 54);
    const kv = ease(t, 30.08, 30.6), resp = 1 + 0.12 * Math.sin((t - 30.08) * 3.0) * ease(t, 30.4, 30.7) * (1 - ease(t, 31.2, 31.5));
    glowB(JOP - 1.2, TETO + 6.2, -8.5, 6 * resp, 0.35 + 0.5 * kv);
    lencol(t, JOP - 0.1, TETO + 3.9, -6.2, 0.5);
    const nao = ease(t, 31.8, 32.05);
    pessoa('pedro', JOP - 0.3, -4.4, { e: fala(t, 31.88, 33.3, 'falaMedo', 'choque'), blink: false, look: 0, cima: 0.8 * (1 - nao) + 0.3 * nao, ajoelhado: 1, nega: nega(t, 31.88, 33.2, 13), ...misturaPose(ESPANTO, AFASTA, nao) }, L, TETO);
  } else if (t < 37.85) {
    // ——— 16 · "até a voz soltar 'não chama de impuro o que foi purificado'": a luz no alto cresce em rampa; em "purificado" os bichos ganham um brilho dourado e limpo ———
    const kv = ease(t, 34.0, 34.6), pu = ease(t, 36.8, 37.4);
    L = ambiente(AMB.visao);
    camMove(t, 33.62, 37.85, [JOP - 0.1, TETO + 6.0, -0.6], [JOP - 0.1, TETO + 5.9, -1.3], [JOP - 0.1, TETO + 3.7, -6.4], [JOP - 0.1, TETO + 3.5, -6.4], 48);
    glowB(JOP - 0.1, TETO + 7.5, -8.5, 6 + 2 * kv, 0.35 + 0.4 * kv);
    lencol(t, JOP - 0.1, TETO + 3.9, -6.2, 0.5, 1, pu);
  } else if (t < 39.20) {
    // ——— 17 · "três vezes": de longe, o lençol desce até perto de Pedro e sobe, três vezes ———
    L = ambiente(AMB.visao);
    camAt([JOP + 0.7, TETO + 2.5, 0.4], [JOP - 0.1, TETO + 2.3, -6.2], 44);
    const u = clamp((t - 37.92) / 1.2), dip = Math.sin(Math.PI * ((u * 3) % 1)) * (u < 1 ? 1 : 0);
    lencol(t, JOP - 0.1, TETO + 4.4 - 1.8 * dip, -6.2, 0.5);   // [revisão] amplitude ~30% menor
    glowB(JOP - 0.1, TETO + 9, -10, 9, 0.6);
    pessoa('pedro', JOP - 0.9, -3.0, { e: 'choque', blink: false, look: 0.5, cima: 0.9, ajoelhado: 1, ...AFASTA }, L, TETO);
  } else if (t < 42.12) {
    // ——— 18 · "e o mais doido é que, quando ele ainda tá tentando entender": o lençol sobe e some no céu; o céu volta ao normal; Pedro, mão no queixo, se levanta pensando ———
    const kv = 1 - ease(t, 39.5, 40.6);
    L = ambiente(AMB.dia, AMB.visao, kv);
    camAt([JOP + 0.1, TETO + 1.35, -1.6], [JOP - 0.3, TETO + 1.6, -4.4], 46);
    const sobe = ease(t, 39.2, 40.1);
    if (sobe < 1) lencol(t, JOP - 0.1, TETO + lerp(3.9, 13, sobe), -6.2, 0.5);
    glowB(JOP - 0.3, TETO + 5, -7, 6, 0.5 * kv);
    const lev = ease(t, 41.0, 41.5);
    pessoa('pedro', JOP - 0.3, -4.4, { e: 'confuso', blink: false, look: lev > 0 ? -0.4 : 0, cima: 0.8 * (1 - ease(t, 39.9, 40.4)), ajoelhado: 1 - lev, ...(t < 39.9 ? misturaPose(AFASTA, QUEIXO, ease(t, 39.4, 39.9)) : { armL: 0.3, bendL: -0.3, maoQueixo: true }) }, L, TETO);
  } else if (t < 44.35) {
    // ——— 19 · "batem na porta: são os enviados de Cornélio": na rua de Jope, o servo bate na porta; a câmera recua e mostra os três ———
    L = ambiente(AMB.dia);
    camMove(t, 42.12, 44.35, [JOP - 1.1, 1.5, 2.2], [JOP - 1.0, 1.6, 5.0], [JOP - 1.1, 1.25, -2.0], [JOP - 1.0, 1.15, -1.4], 50, 54);
    poe('s1', JOP - 1.2, -1.15);
    const pt = paraCartao('s1', V3(JOP - 0.55, 1.3, -1.86)), b = bate(t, 42.4, 43.4);
    pessoa('s1', JOP - 1.2, -1.15, { e: 'focus', blink: false, look: 1, ...ik(1, pt[0] - 40 * b, pt[1]), armL: 0.3, bendL: -0.3 }, L);
    pessoa('sold', JOP - 1.95, -0.75, { e: 'focus', blink: false, look: 1, ...MAOS }, L);
    pessoa('s2', JOP + 0.1, -0.55, { e: 'focus', blink: B(4), look: -1, ...MAOS }, L);
  } else if (t < 45.35) {
    // ——— 20 · "de Cornélio": em casa, Cornélio espera de mãos juntas, olhando a porta ———
    L = ambiente(AMB.tarde);
    camAt([DOM - 2.6, 1.5, -1.6], [DOM - 2.6, 1.1, -5.0], 44);
    pessoa('cornelio', DOM - 2.6, -4.8, { e: 'calmo', blink: false, look: -0.8, ...MAOS, ...respira(t, 1) }, L);
  } else if (t < 47.0) {
    // ——— 21 · "e Pedro sente no coração": Pedro no terraço, mão no peito; uma luz quente e suave acende no peito ———
    L = ambiente(AMB.dia);
    camAt([JOP - 0.3, TETO + 1.4, -2.2], [JOP - 0.3, TETO + 1.1, -4.4], 42);
    const mp = ease(t, 45.5, 45.95), br = ease(t, 46.2, 46.8);
    pessoa('pedro', JOP - 0.3, -4.4, { e: 'calmo', blink: false, look: 0.2, ...misturaPose(SOLTO, PEITO, mp), brilhoPeito: br, ...respira(t, 2) }, L, TETO);
  } else if (t < 48.40) {
    // ——— 22 · "pra ir sem hesitar": na estrada, Pedro vai na frente, decidido; os enviados e dois irmãos vão atrás ———
    L = ambiente(AMB.dia);
    const k = (t - 47.0) / 1.4, px = lerp(EST - 2.2, EST + 0.8, k), cx = lerp(EST - 1.3, EST + 0.4, k);
    camAt([cx, 1.65, 7.2], [cx, 1.15, -0.6], 44);
    pessoa('pedro', px, 0.7, { e: 'alegre', blink: false, look: 1, armL: 0.5 + Math.sin(t * 9) * 0.3, bendL: -0.6, armR: 0.5 - Math.sin(t * 9) * 0.3, bendR: -0.6, ...passo(t, 9), lean: 5 }, L);
    [['s1', -1.0, 0.1], ['j1', -1.8, 0.5], ['sold', -2.6, -0.1]].forEach(([kk, dx, z], i) => pessoa(kk, px + dx, z, { e: kk === 'j1' ? 'calmo' : 'focus', blink: false, look: 1, ...(kk === 'sold' ? MAOS : SOLTO), ...passo(t, 9, i + 1), lean: 4 }, L));
  } else if (t < 49.30) {
    // ——— 23 · "chegando lá": em Cesareia, a porta da casa de Cornélio se abre e Pedro chega com o grupo ———
    L = ambiente(AMB.dia);
    camAt([RUA - 1.0, 1.6, 5.3], [RUA - 0.6, 1.2, -2.0], 46);
    PORTA_RUA.rotation.y = -1.4 * ease(t, 48.5, 49.1);
    const k = ease(t, 48.4, 49.3, 0), px = lerp(RUA - 2.0, RUA - 1.1, k);
    pessoa('s1', px + 0.75, -2.4, { e: 'alegre', blink: false, look: 1, ...SOLTO, ...passo(t, 7, 1) }, L);
    pessoa('pedro', px, -1.6, { e: 'calmo', blink: false, look: 1, ...SOLTO, ...passo(t, 7) }, L);
    pessoa('j1', px - 1.0, -1.2, { e: 'calmo', blink: false, look: 1, ...SOLTO, ...passo(t, 7, 2) }, L);
  } else if (t < 52.10) {
    // ——— 24 · "Cornélio já tinha juntado parentes e gente próxima": o átrio cheio: família e amigos esperando; Cornélio na frente, perto da entrada ———
    L = ambiente(AMB.tarde);
    camMove(t, 49.3, 52.1, [DOM + 0.2, 2.6, 4.6], [DOM + 0.1, 2.4, 3.8], [DOM + 0.2, 0.95, -5.2], [DOM + 0.1, 0.95, -5.2], 50);
    familia(t, L, (k, i, x) => ({ look: -0.7, e: i % 3 ? 'alegre' : 'calmo' }));
    ENVIADOS.forEach(([k, x, z], i) => pessoa(k, x, z, { e: 'alegre', blink: B(i + 9), look: -0.8, ...MAOS }, L));
    pessoa('cornelio', DOM - 1.45, -3.7, { e: 'alegre', blink: false, look: -0.9, ...MAOS, ...respira(t, 1) }, L);
  } else if (t < 57.15) {
    // ——— 25 · (título) "se joga aos pés dele, e Pedro levanta na hora: 'ei, eu sou gente também'": Cornélio cai de joelhos com as mãos no chão; Pedro o ergue pelas mãos e põe a mão no peito ———
    L = ambiente(AMB.tarde);
    camAt([DOM - 3.95, 2.8, -0.8], [DOM - 3.95, 0.55, -4.85], 52);
    PORTA_DOM.rotation.y = -1.45;
    // Cornélio ajoelha À FRENTE de Pedro (mais perto da câmera) e um pouco à direita: a cabeça curvada fica na altura dos pés de Pedro, sem cobrir o rosto dele
    const PX = DOM - 4.5, PZ = -5.15, CX = PX + 1.1, CZ = PZ + 0.8;
    const desce = ease(t, 52.4, 52.7), sobe = ease(t, 54.4, 55.05);
    const aj = desce * (1 - sobe);
    const kChao = ease(t, 52.5, 52.75) * (1 - ease(t, 54.15, 54.45));   // mãos no chão; de 54,15 a 54,45 passam aos poucos para a mão de Pedro
    const est = ease(t, 54.15, 54.45) * (1 - ease(t, 55.2, 55.45)), peito = ease(t, 55.35, 55.6);
    const ALCANCA = { armL: 2.2, bendL: -0.2, armR: 0.5, bendR: -0.3 };        // Cornélio estende a mão esquerda (lado de Pedro) para cima
    const baseC = t < 54.0 ? MAOS : misturaPose(MAOS, ALCANCA, ease(t, 54.15, 54.45));
    const inc = -8 * aj;   // inclinação pequena na direção de Pedro (esquerda da tela); a reverência vem da cabeça baixa e das mãos no chão
    pessoa('cornelio', CX, CZ, { e: t < 52.4 || sobe > 0.5 ? 'alegre' : 'serenoSorri', blink: false, look: -1, ajoelhado: aj, lean: inc, aceno: 24 * aj + 80 * kChao, rostoChao: kChao > 0.6, ...baseC, maosChao: kChao, maosChaoY: 762 }, L);   // curvado: a cabeça desce até o peito e mostra o alto (rosto para o chão)
    poe('pedro', PX, PZ);
    // a mão esquerda de Cornélio no desenho (depois da descida e da inclinação) → alvo da mão de Pedro
    const a1 = -baseC.armL, ex = 214 + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, a2 = a1 - baseC.bendL, hx = ex + Math.sin(a2) * 120, hy = ey + Math.cos(a2) * 120 + 210 * aj;
    const alvoP = paraCartao('pedro', doCartao('cornelio', ...rotCard(hx, hy, inc)));
    const poseP = peito > 0 ? misturaPose(ik(1, alvoP[0], alvoP[1]), PEITO, peito) : misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, alvoP[0], alvoP[1]) }, est);
    pessoa('pedro', PX, PZ, { e: t < 52.5 ? 'alegre' : t < 55.45 ? 'surprised' : fala(t, 55.52, 56.6, 'falaFeliz', 'alegre'), blink: false, look: 0.8, ...poseP, lean: 7 * est }, L);
  } else if (t < 59.45) {
    // ——— 26 · "e entra falando que aprendeu": Pedro entra no meio do átrio, falando; a família olha para ele ———
    L = ambiente(AMB.tarde);
    camAt([DOM - 0.8, 2.6, 5.8], [DOM - 0.8, 0.95, -5.0], 56);
    const k = ease(t, 57.36, 58.6), px = lerp(DOM - 3.0, DOM - 1.7, k), pz = lerp(-4.9, -3.4, k);
    familia(t, L, (kk, i, x) => ({ look: x > px ? -0.8 : 0.8 }));
    pessoa('cornelio', px - 0.85, pz - 0.5, { e: 'alegre', blink: false, look: 0.7, ...MAOS, ...(k > 0 && k < 1 ? passo(t, 7, 1) : {}) }, L);   // vai atrás de Pedro, sem tapá-lo
    pessoa('pedro', px, pz, { e: fala(t, 57.68, 59.3, 'falaFeliz', 'alegre'), blink: false, look: 0.7, ...(k > 0 && k < 1 ? passo(t, 7) : {}), ...misturaPose(SOLTO, PALMAS, ease(t, 58.4, 58.8)) }, L);
  } else if (t < 61.75) {
    // ——— 27 · "não dá pra tratar ninguém como 'de fora'": um servo tímido fica afastado; Pedro estende a mão, ele vem, e os dois se dão as mãos ———
    L = ambiente(AMB.tarde);
    camAt([DOM - 1.3, 1.5, 0.4], [DOM - 1.3, 1.05, -3.6], 50);
    const vem = ease(t, 60.3, 61.0), sx = lerp(DOM + 0.35, DOM - 0.85, vem);
    poe('pedro', DOM - 1.75, -3.4); poe('s2', sx, -3.3);
    const meio = V3((DOM - 1.75 + sx) / 2, 1.0, -3.35), mP = paraCartao('pedro', meio), mS = paraCartao('s2', meio);
    const estP = ease(t, 59.6, 60.0), estS = ease(t, 60.6, 61.0);
    pessoa('pedro', DOM - 1.75, -3.4, { e: fala(t, 59.45, 60.95, 'falaFeliz', 'alegre'), blink: false, look: 1, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, mP[0] - 10, mP[1]) }, estP) }, L);
    pessoa('s2', sx, -3.3, { e: vem > 0.4 ? 'alegre' : 'sad', blink: false, look: -1, ...misturaPose(MAOS, { armR: 0.3, bendR: -0.3, ...ik(-1, mS[0] + 10, mS[1]) }, estS), ...(vem > 0 && vem < 1 ? passo(t, 7) : {}) }, L);
    pessoa('filho', DOM - 0.15, -5.2, { e: 'alegre', blink: false, look: -0.6, ...MAOS }, L);
  } else if (t < 63.50) {
    // ——— 28 · "Pedro começa a contar de Jesus": Pedro fala para a família; em "Jesus" aponta para o alto ———
    L = ambiente(AMB.tarde);
    camAt([DOM - 1.4, 1.75, 1.6], [DOM - 1.4, 1.05, -4.4], 50);
    const cima = ease(t, 62.85, 63.15);
    pessoa('pedro', DOM - 1.9, -3.4, { e: fala(t, 61.76, 63.45, 'falaFeliz', 'alegre'), blink: false, look: 0.8, cima: 0.6 * cima, ...misturaPose(PALMAS, CIMA_D, cima) }, L);
    familia(t, L, (k, i, x) => ({ look: -0.8, e: 'calmo' }), FAMILIA.filter(([k]) => ['esposa', 'filho', 'amigo1', 'avo'].includes(k)));
    pessoa('cornelio', DOM - 0.5, -5.0, { e: 'calmo', blink: false, look: -1, ...MAOS }, L);
  } else if (t < 65.35) {
    // ——— 29 · "da morte e da ressurreição": fim da tarde, três cruzes em silhueta bem longe; em "ressurreição" a pedra do túmulo rola e sai uma luz quente; o céu amanhece ———
    const kr = ease(t, 64.3, 65.2);
    L = ambiente(AMB.ocaso, AMB.alva, kr);
    camMove(t, 63.5, 65.35, [MON + 0.4, 1.4, 5.6], [MON + 1.1, 1.3, 5.0], [MON - 0.6, 2.6, -8], [MON + 1.1, 1.3, -6], 48);
    const rola = ease(t, 64.32, 64.95);
    PEDRA.position.set(MON + 0.4 + 1.85 * rola, 0.95, -4.05); PEDRA.rotation.set(Math.PI / 2, 0, -rola * 1.95);
    glow(MON + 0.4, 0.9, -4.3, 2.2, 0.9 * rola); glowB(MON + 0.4, 0.9, -4.35, 1.2, 0.6 * rola);
    glowB(MON - 6, 4, -50, 40, 0.35 * kr);
  } else if (t < 69.10) {
    // ——— 30 · "e antes de terminar, o Espírito desce sobre todo mundo ali": uma luz quente desce do céu aberto do átrio; chaminhas pequenas aparecem acima das cabeças e uma luz suave no peito ———
    const kd = ease(t, 66.48, 67.5), ch = ease(t, 67.12, 68.1);
    L = ambiente(AMB.tarde, AMB.anjo, kd * 0.6);
    _lingua = ch; _brilhoP = 0.5 * ch;
    const olhar = { e: ch > 0.2 ? 'surprised' : 'calmo', cima: ch > 0.2 ? 0.8 : 0.6 * kd };
    if (t < 67.0) { // plano geral: a luz começa a descer do céu aberto do átrio sobre todos
      camAt([DOM - 0.3, 2.3, 4.4], [DOM - 0.3, 1.3, -4.8], 54);
      glowB(DOM - 0.6, lerp(11, 4.4, kd), -5.6, 4 + 2 * kd, 0.55 * ease(t, 66.48, 66.9));
      familia(t, L, (k, i, x) => ({ look: x > DOM - 1.9 ? -0.6 : 0.6, ...olhar }));
      pessoa('cornelio', DOM - 1.9, -4.4, { blink: false, look: 0.8, ...MAOS, ...olhar }, L);
      pessoa('pedro', DOM - 2.7, -3.1, { e: t < 66.4 ? fala(t, 65.35, 66.4, 'falaFeliz', 'alegre') : 'alegre', blink: false, look: 0.8, cima: 0.5 * kd, ...misturaPose(PALMAS, SOLTO, kd) }, L);
      ENVIADOS.forEach(([k, x, z], i) => pessoa(k, x, z, { blink: false, look: -0.8, ...MAOS, ...olhar }, L));
    } else { // plano médio: Cornélio e a família; as chaminhas aparecem acima das cabeças e acende uma luz suave no peito
      camAt([DOM - 1.3, 1.65, 0.6], [DOM - 1.3, 1.2, -4.8], 44);
      glowB(DOM - 1.2, lerp(5.2, 4.3, kd), -6.6, 4.5, 0.5 * (1 - 0.5 * ch));
      familia(t, L, (k, i, x) => ({ look: x > DOM - 1.9 ? -0.4 : 0.4, ...olhar }), FAMILIA.filter(([k]) => ['avo', 'amigo1', 'esposa', 'filho'].includes(k)));
      pessoa('cornelio', DOM - 1.9, -4.4, { blink: false, look: 0.3, ...MAOS, ...olhar }, L);
    }
  } else if (t < 71.40) {
    // ——— 31 · "e quem veio com Pedro fica em choque": os três irmãos de Jope, olhos arregalados; um leva a mão à boca ———
    L = ambiente(AMB.tarde);
    camAt([DOM - 4.2, 1.5, -0.4], [DOM - 4.2, 1.1, -4.6], 46);
    const mb = ease(t, 70.4, 70.7);
    pessoa('j2', DOM - 4.95, -4.75, { e: t < 70.5 ? 'medo' : 'choque', blink: false, look: 1, ...MAOS }, L);
    pessoa('j1', DOM - 4.2, -4.35, { e: t < 70.5 ? 'medo' : 'choque', blink: false, look: 1, ...(mb > 0.9 ? { maoBoca: true, armL: 0.3, bendL: -0.3 } : misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, 330, 400) }, mb)) }, L);
    pessoa('j3', DOM - 3.45, -4.7, { e: t < 70.5 ? 'medo' : 'choque', blink: false, look: 1, ...misturaPose(SOLTO, PALMAS, ease(t, 70.5, 70.8)) }, L);
  } else if (t < 75.0) {
    // ——— 32 · "porque até quem não era judeu começa a falar em línguas e celebrar": Cornélio e a família, com as chaminhas, falam felizes e depois pulam de braços para cima ———
    L = ambiente(AMB.tarde);
    camAt([DOM + 0.35, 1.5, -0.1], [DOM + 0.35, 1.05, -4.6], 48);
    _lingua = 1; _brilhoP = 0.5;
    const fe = ease(t, 74.08, 74.4);
    const G = [['esposa', DOM - 0.55, -5.0], ['cornelio', DOM + 0.35, -4.5], ['filho', DOM - 0.15, -3.9], ['amigo2', DOM + 1.25, -5.0]];
    G.forEach(([k, x, z], i) => pessoa(k, x, z, { e: fala(t, 72.76 + i * 0.1, 74.05, 'falaFeliz', 'alegre'), blink: false, look: (i % 2 ? -0.4 : 0.4), cima: 0.3, ...misturaPose(k === 'cornelio' ? PEITO2 : MAOS, ALTO, fe), bob: -pula(t, 74.15, 7, 0.06, i) }, L));
  } else if (t < 77.50) {
    // ——— 33 · "aí Pedro só olha e manda a real": close em Pedro, olhando o grupo, sorrindo e assentindo ———
    L = ambiente(AMB.tarde);
    camAt([DOM - 1.9, 1.5, -1.0], [DOM - 1.9, 1.15, -3.4], 42);
    const ac = t > 75.6 ? Math.max(0, Math.sin((t - 75.6) * 6)) * 6 * (1 - ease(t, 76.9, 77.3)) : 0;
    pessoa('pedro', DOM - 1.9, -3.4, { e: fala(t, 76.6, 77.45, 'falaFeliz', 'alegre'), blink: false, look: 0.7, aceno: ac, ...misturaPose(SOLTO, PALMAS, ease(t, 76.6, 77.0)) }, L);
  } else if (t < 80.92) {
    // ——— 34 · "se receberam do mesmo jeito, quem vai impedir a água?": Pedro fala com os irmãos; em "água" aponta para o tanque ———
    L = ambiente(AMB.tarde);
    camAt([DOM + 0.9, 1.6, 1.9], [DOM + 0.9, 0.95, -2.6], 52);
    const ap = ease(t, 80.1, 80.4);
    pessoa('pedro', DOM + 0.3, -2.9, { e: fala(t, 77.57, 80.85, 'falaFeliz', 'alegre'), blink: false, look: ap > 0.5 ? 1 : -1, ...misturaPose(PALMAS, { armL: 0.3, bendL: -0.3, armR: 0.95, bendR: -0.05 }, ap) }, L);
    pessoa('j1', DOM - 0.15, -4.2, { e: 'calmo', blink: false, look: 1, ...MAOS, aceno: t > 79.6 ? Math.max(0, Math.sin((t - 79.6) * 7)) * 5 : 0 }, L);
    pessoa('cornelio', DOM + 1.45, -4.0, { e: 'alegre', blink: false, look: -0.8, ...MAOS }, L);
  } else if (t < 83.0) {
    // ——— 35 · "batiza geral": no tanque, Pedro põe a mão nas costas de Cornélio; ele se inclina para trás até a água e sobe; anéis na água ———
    L = ambiente(AMB.tarde);
    camAt([POOL.x + 0.05, 2.0, 2.3], [POOL.x + 0.05, 0.75, -1.6], 52);
    const des = ease(t, 81.0, 81.5) * (1 - ease(t, 81.75, 82.25));
    const CX = POOL.x - 0.2, PX = POOL.x + 0.35, inc = -24 * des;
    pessoa('cornelioSem', CX, -1.65, { e: des > 0.3 ? 'sereno' : 'alegre', blink: false, look: 0.6, ...PEITO2, lean: inc }, L, -0.25 - 0.40 * des);
    poe('pedro', PX, -1.75, -0.25);
    const costas = paraCartao('pedro', doCartao('cornelioSem', ...rotCard(392, 540, inc)));   // a mão de Pedro acompanha as costas dele na descida
    pessoa('pedro', PX, -1.75, { e: 'alegre', blink: false, look: -1, ...ik(-1, costas[0], costas[1]), armR: 2.6, bendR: 0.05, lean: -6 * des }, L, -0.25);
    for (let i = 0; i < 2; i++) { const tt = t - 81.45 - i * 0.3; if (tt > 0 && tt < 1.4) { const r = ANEIS[i]; r.position.set(CX - 0.4, POOL.agua + 0.02, -1.55); r.scale.setScalar(0.6 + tt * 1.6); r.material.opacity = 0.9 * (1 - tt / 1.4); } }
  } else if (t < 85.30) {
    // ——— 36 · "e ainda fica uns dias com eles": sentados no chão, Pedro e a família repartem o pão; a luz passa devagar do dia para o fim da tarde e volta ———
    const ciclo = 0.5 - 0.5 * Math.cos((t - 83.0) / 2.3 * Math.PI * 2);
    L = ambiente(AMB.dia, AMB.ocaso, ciclo * 0.75);
    camAt([DOM - 0.6, 1.7, 1.9], [DOM - 0.6, 0.6, -3.9], 50);
    const S = [['pedro', DOM - 1.4, -3.7, 'metades'], ['cornelioSem', DOM - 0.45, -3.9, 'metade'], ['esposa', DOM + 0.45, -3.8, undefined], ['filha', DOM - 0.9, -2.9, undefined], ['avo', DOM + 0.3, -4.7, undefined], ['amiga1', DOM - 1.8, -4.8, undefined]];
    S.forEach(([k, x, z, pao], i) => pessoa(k, x, z, { e: i < 2 ? fala(t, 83.1 + i * 0.6, 83.9 + i * 0.6, 'falaFeliz', 'alegre') : 'alegre', blink: B(i + 20), look: k === 'pedro' ? 0.8 : -0.5, chao: true, ...(pao ? { ...ik(-1, 232, 600), ...ik(1, 368, 600), pao } : MAOS), ...respira(t, i) }, L));
  } else {
    // ——— 37 · "porque depois de um negócio desses, ninguém sai igual": todos juntos e felizes, Pedro e Cornélio no meio, de braços para cima ———
    L = ambiente(AMB.tarde);
    camMove(t, 85.3, DUR, [DOM - 0.2, 1.8, 2.7], [DOM - 0.2, 1.75, 2.4], [DOM - 0.2, 1.0, -4.8], [DOM - 0.2, 1.0, -4.8], 50);
    const up = ease(t, 85.4, 85.9);
    const G = [['avo', DOM - 1.3, -6.1], ['amigo1', DOM - 0.55, -6.2], ['amiga2', DOM + 0.2, -6.2], ['sold2', DOM + 0.95, -6.1],
      ['esposa', DOM - 1.2, -5.2], ['j1', DOM + 0.8, -5.1], ['filha', DOM - 1.45, -4.3], ['filho', DOM + 1.05, -4.3]];
    G.forEach(([k, x, z], i) => pessoa(k, x, z, { e: 'alegre', blink: false, look: x < DOM - 0.2 ? 0.5 : -0.5, ...misturaPose(MAOS, ALTO, i % 2 ? up : up * 0.7) }, L));
    pessoa('pedro', DOM - 0.75, -4.4, { e: 'alegre', blink: false, look: 0.4, ...misturaPose(SOLTO, ALTO, up) }, L);
    pessoa('cornelioSem', DOM + 0.35, -4.4, { e: 'alegre', blink: false, look: -0.4, ...misturaPose(SOLTO, ALTO, up) }, L);
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
