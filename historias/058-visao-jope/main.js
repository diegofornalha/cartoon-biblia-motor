// 058 · A visão de Pedro em Jope (narração 055_visao-pedro-jope.mp3, 68,88 s; a última palavra termina em 68,96) — estilo Cartoon 3D.
// Sem texto, letras ou números. Sem clarão: toda luz sobe em rampa (brilho médio ≤ 30 em 0,5 s). Deus só como LUZ: a voz é um brilho no céu.
// Base: 041-cornelio (Jope: a casa do curtidor com o terraço, o lençol, os bichos, os enviados, a porta, a rua de Cesareia, a estrada da costa)
// e 056-romanos8 (pessoa com _pose, rostoCartao, glowPeito atrás do cartão, AUDIT com rosto real, brilho, objeto do verbo e partículas).
// Novidades: escada externa na frente da casa (subir e descer à vista), a panela e a cozinheira do lado direito da casa,
// as nuvens que se abrem no céu, e duas regras novas na AUDIT ([052]: ajoelhado com câmera baixa; quem a frase cita entra no _foco).
// Lugares: Jope (x = 0), a rua de Cesareia (x = -200), a estrada da costa (x = 200).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 69.0;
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
const nuvemMat = toon('#ffffff', { fog: false });
const NUVENS = new THREE.Group(); scene.add(NUVENS);
for (let i = 0; i < 14; i++) { const g = new THREE.Group(); NUVENS.add(g); g.position.set(-260 + i * 75 + rnd(i) * 30, 34 + rnd(i * 3) * 18, -160 - rnd(i * 7) * 40);
  for (let k = 0; k < 4; k++) add(g, new THREE.Mesh(esfera(4 + rnd(i * 9 + k) * 3, 14, 10), nuvemMat), (k - 1.5) * 5, rnd(i + k) * 2, 0, 0.3).scale.y = 0.62; }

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
function palmeira(x, z, h = 3.4) {
  add(scene, new THREE.Mesh(cil(0.12, 0.18, h, 8), toon('#8a6a3a')), x, h / 2, z, 0.02).rotation.z = 0.08;
  for (let k = 0; k < 7; k++) { const f = add(scene, new THREE.Mesh(box(1.7, 0.06, 0.38), toon(k % 2 ? '#4a9a3a' : '#5aa848')), x + Math.cos(k * 0.9) * 0.62, h - 0.1, z + Math.sin(k * 0.9) * 0.32, 0.015); f.rotation.set(0, k * 0.9, -0.42); }
}

// couro esticado (de 041): forma de pele de bicho com cordinhas na armação
function bichoPele() { const c = canvas(256, 232), g = c.getContext('2d'); g.lineJoin = 'round';
  g.strokeStyle = '#4a3020'; g.lineWidth = 4; for (const [a, b, x, y] of [[30, 18, 64, 52], [226, 18, 192, 52], [30, 214, 64, 182], [226, 214, 192, 182]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(x, y); g.stroke(); }
  g.beginPath(); g.moveTo(128, 40); g.bezierCurveTo(170, 36, 176, 60, 196, 52); g.bezierCurveTo(206, 80, 186, 96, 200, 116); g.bezierCurveTo(186, 140, 206, 156, 196, 182);
  g.bezierCurveTo(176, 174, 170, 196, 128, 192); g.bezierCurveTo(86, 196, 80, 174, 60, 182); g.bezierCurveTo(50, 156, 70, 140, 56, 116); g.bezierCurveTo(70, 96, 50, 80, 60, 52); g.bezierCurveTo(80, 60, 86, 36, 128, 40); g.closePath();
  g.fillStyle = '#a8743e'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,230,180,.25)'; g.beginPath(); g.ellipse(118, 100, 40, 26, -0.3, 0, 7); g.fill(); return c; }
const PELE_TX = tex(bichoPele());

// ═════════ JOPE (x = 0): a casa do curtidor com o terraço no telhado, a ESCADA externa na frente, a porta à direita da escada,
//           a panela e a cozinheira na quina direita, peles secando, vizinhos, a praia e o mar à direita ═════════
const JOP = 0, TETO = 3.2;
const ESC_B = JOP - 1.2, ESC_T = JOP + 1.5, ESC_Z = -1.08;      // escada: pé em x = -1,2 (chão), topo em x = 1,5 (no nível do terraço); os degraus ocupam z -2,0..-1,15
const yEscada = x => TETO * clamp((x - ESC_B) / (ESC_T - ESC_B));
const PV = V3(JOP + 1.75, TETO, -2.75);                          // o lugar de Pedro no terraço (atrás do vão da mureta)
const PORTA_X = JOP + 2.45;                                      // a porta da rua (1,0 m de largura)
const PANELA = V3(JOP + 3.7, 0, -0.45), COZ = V3(JOP + 4.35, 0, -0.85);
const LC = V3(JOP - 0.7, TETO + 3.7, -5.6);                      // onde o lençol para: sobre o terraço, atrás e à ESQUERDA de Pedro (os dois não se sobrepõem)
const PORTA_ENV = [['s1', JOP + 0.75, -0.85], ['sold', JOP + 1.7, -0.55], ['s2', JOP + 2.45, -0.9]];   // os enviados diante da porta
let PORTA_JOPE;
const VAPOR = [];
{
  add(scene, new THREE.Mesh(box(120, 0.06, 100), toon('#ffffff', { map: chaoTx('#d8c08c', 30) })), JOP - 30, 0.0, -20, 0);
  add(scene, new THREE.Mesh(box(6, 0.05, 100), toon('#ecd8a4')), JOP + 6.5, 0.01, -20, 0);                 // a areia da praia
  add(scene, new THREE.Mesh(box(100, 0.05, 300), toon('#3a8ac8')), JOP + 59.5, 0.03, -100, 0);              // o mar (x 9,5..109,5)
  for (let i = 0; i < 12; i++) add(scene, new THREE.Mesh(box(0.06, 0.02, 3 + rnd(i) * 3), new THREE.MeshBasicMaterial({ color: '#e8f6ff' })), JOP + 11 + i * 3.1, 0.06, -6 - rnd(i * 5) * 30, 0);
  // a casa do curtidor: caixa de 6 × 3,2 × 6 (frente em z = -2), telhado plano = terraço, com mureta
  add(scene, new THREE.Mesh(box(6, TETO, 6), toon('#ffffff', { map: paredeTx('#e2d2b2', 2) })), JOP, TETO / 2, -5, 0.05);
  add(scene, new THREE.Mesh(box(6.2, 0.06, 6.2), toon('#ffffff', { map: lajeTx('#c8b088', 3) })), JOP, TETO + 0.03, -5, 0.02);
  const mur = toon('#d8c8a8');
  add(scene, new THREE.Mesh(box(6.2, 0.55, 0.25), mur), JOP, TETO + 0.28, -7.95, 0.025);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.25, 0.55, 6.0), mur), JOP + s * 2.98, TETO + 0.28, -5, 0.025);
  // mureta da frente com o vão da escada (x 1,45..2,05)
  add(scene, new THREE.Mesh(box(4.55, 0.3, 0.25), mur), JOP - 0.825, TETO + 0.15, -2.05, 0.025);
  add(scene, new THREE.Mesh(box(1.05, 0.3, 0.25), mur), JOP + 2.575, TETO + 0.15, -2.05, 0.025);
  // toldo de pano no fundo do terraço e uma esteira
  for (const [x, z] of [[-2.6, -7.6], [-0.6, -7.6]]) add(scene, new THREE.Mesh(cil(0.04, 0.04, 2.0, 6), toon('#6a4a2a')), JOP + x, TETO + 1.0, z, 0.012);
  add(scene, new THREE.Mesh(box(2.3, 0.05, 1.0), toon('#e8d8b0')), JOP - 1.6, TETO + 2.0, -7.3, 0.02).rotation.x = 0.2;
  add(scene, new THREE.Mesh(box(1.4, 0.02, 0.9), toon('#b8603a')), JOP - 1.2, TETO + 0.07, -4.3, 0);
  // a escada externa: 12 degraus maciços encostados na parede, e o patamar no alto
  const degrau = toon('#cdb896');
  for (let i = 0; i < 12; i++) { const h = (i + 1) * TETO / 12, x0 = ESC_B + (ESC_T - ESC_B) * i / 12, w = (ESC_T - ESC_B) / 12;
    add(scene, new THREE.Mesh(box(w + 0.005, h, 0.85), degrau), x0 + w / 2, h / 2, -1.575, 0.012); }
  add(scene, new THREE.Mesh(box(0.5, TETO, 0.85), degrau), ESC_T + 0.25, TETO / 2, -1.575, 0.015);
  // as peles secando em armações de madeira (no terraço e na rua, à esquerda da escada)
  const pele = (x, y, z, s = 1) => { for (const dx of [-0.55, 0.55]) add(scene, new THREE.Mesh(cil(0.035, 0.035, 1.5 * s, 6), toon('#6a4a2a')), x + dx * s, y + 0.75 * s, z, 0.01);
    add(scene, new THREE.Mesh(box(1.2 * s, 0.06, 0.06), toon('#6a4a2a')), x, y + 1.45 * s, z, 0.01);
    add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.1 * s, 1.0 * s), new THREE.MeshBasicMaterial({ map: PELE_TX, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide })), x, y + 0.85 * s, z + 0.04, 0); };
  pele(JOP - 1.3, TETO, -7.5); pele(JOP - 4.0, 0, -1.4, 1.1); pele(JOP - 5.5, 0, -1.6, 1.0);
  // a porta da rua (à direita do patamar)
  add(scene, new THREE.Mesh(box(1.25, 2.4, 0.12), toon('#5a3a26')), PORTA_X, 1.2, -1.97, 0.02);
  PORTA_JOPE = porta(scene, PORTA_X, 0, -1.9, 1.0, 2.2);
  // casas vizinhas (à esquerda) e ao fundo
  for (let i = 0; i < 6; i++) { const x = JOP - 6.6 - i * 4.0, h = 2.4 + rnd(i * 3) * 1.8;
    add(scene, new THREE.Mesh(box(3.8, h, 5), toon('#ffffff', { map: paredeTx(['#e2d2b2', '#d8c49c', '#ece0c4'][i % 3], 2) })), x, h / 2, -6.5 - rnd(i) * 0.6, 0.04);
    add(scene, new THREE.Mesh(box(3.9, 0.12, 5.1), toon('#c8b088')), x, h + 0.06, -6.5 - rnd(i) * 0.6, 0.02); }
  for (let i = 0; i < 5; i++) { const x = JOP - 4 + i * 3.5, h = 2.2 + rnd(i * 7) * 1.5; add(scene, new THREE.Mesh(box(3.2, h, 3.4), toon('#ffffff', { map: paredeTx('#e2d2b2', 2) })), x, h / 2, -12 - rnd(i) * 2, 0.04); }
  palmeira(JOP + 5.4, -5.0, 4.2); palmeira(JOP + 7.2, -9, 3.6);
  for (const [x, z] of [[JOP + 20, -26], [JOP + 31, -40]]) { add(scene, new THREE.Mesh(box(2.6, 0.5, 0.9), toon('#9a6a3e')), x, 0.3, z, 0.04); add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.9, 2.2, 3), toon('#f4efe4')), x, 1.6, z, 0.04); }
  // a panela da cozinheira: fogareiro de pedras, fogo, panela de barro e vapor
  for (let k = 0; k < 6; k++) add(scene, new THREE.Mesh(esfera(0.12, 8, 6), toon('#8a8478')), PANELA.x + Math.cos(k) * 0.3, 0.08, PANELA.z + Math.sin(k) * 0.3, 0.01);
  chama(PANELA.x, 0.05, PANELA.z + 0.05, 0.5);
  add(scene, new THREE.Mesh(cil(0.32, 0.26, 0.4, 14), toon('#b8683a')), PANELA.x, 0.42, PANELA.z, 0.02);
  add(scene, new THREE.Mesh(cil(0.3, 0.3, 0.02, 14), toon('#c89a4a')), PANELA.x, 0.62, PANELA.z, 0);
  const vapCv = (() => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; })();
  for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(vapCv), transparent: true, opacity: 0, depthWrite: false })); scene.add(m); VAPOR.push(m); }   // [rev 6] fumacinha macia virada para a câmera
}
// o vapor da panela: sobe em espiral; alto = até onde sobe (m)
function vapor(t, k, alto = 3.6, larg = 1, deriva = 0.35) { alto = Math.min(alto, 3.8); VAPOR.forEach((v, i) => { const f = ((t * 0.5 + i / VAPOR.length) % 1); v.visible = true;
  v.position.set(PANELA.x + Math.sin(f * 6 + i) * 0.14 * larg + f * deriva, 0.72 + f * alto, PANELA.z - f * 0.2); v.quaternion.copy(cam.quaternion); v.scale.setScalar((0.3 + f * 0.6) * larg); v.material.opacity = 0.8 * k * Math.sin(Math.PI * f); if (v.position.distanceTo(cam.position) < 2) v.visible = false; }); }   // [rev 6] nenhum a menos de 2 m da câmera

// ——— as nuvens que se abrem no céu da visão (duas metades, sobre o terraço, bem alto) ———
const ABRE_P = V3(JOP - 0.6, TETO + 12.5, -17);
const NUV_AB = [-1, 1].map(s => { const g = new THREE.Group(); scene.add(g);
  for (const [dx, dy, r] of [[0, 0, 2.0], [s * 1.6, -0.3, 1.5], [-s * 1.5, -0.4, 1.4], [s * 0.4, 1.0, 1.4], [s * 2.8, -0.5, 1.1]]) add(g, new THREE.Mesh(esfera(r, 16, 12), toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.2, fog: false })), dx, dy, 0, 0.12).scale.set(1.25, 0.72, 0.8);
  g.userData.s = s; return g; });
function nuvensAbrem(k) { NUV_AB.forEach(g => { g.visible = true; g.position.set(ABRE_P.x + g.userData.s * lerp(1.9, 7.5, k), ABRE_P.y - 0.6 * k, ABRE_P.z + 0.8); }); }

// ═════════ A RUA DE CESAREIA (x = -200): a fachada da casa de Cornélio, casas brancas, o mar ao fundo (de 041) ═════════
const RUA = -200;
let PORTA_RUA;
{
  add(scene, new THREE.Mesh(box(200, 0.06, 120), toon('#ffffff', { map: chaoTx('#dcc49a', 40) })), RUA, 0.0, -20, 0);
  add(scene, new THREE.Mesh(box(100, 0.05, 320), toon('#3a8ac8')), RUA + 58, 0.03, -140, 0);
  add(scene, new THREE.Mesh(box(90, 0.05, 260), toon('#3a8ac8')), RUA - 37, 0.03, -165, 0);
  add(scene, new THREE.Mesh(box(12, 1.0, 3), toon('#e8e0d0')), RUA + 14, 0.5, -48, 0.05);
  add(scene, new THREE.Mesh(cil(1.2, 1.5, 7, 10), toon('#f4efe4')), RUA + 19, 3.5, -48, 0.06);
  add(scene, new THREE.Mesh(cil(0.9, 0.9, 1.2, 10), toon('#e8b040')), RUA + 19, 7.6, -48, 0.05);
  add(scene, new THREE.Mesh(box(8, 4.2, 4), toon('#ffffff', { map: paredeTx('#f2ebdc', 2) })), RUA, 2.1, -6.0, 0.05);
  add(scene, new THREE.Mesh(box(8.2, 0.35, 4.2), toon('#b8483a')), RUA, 4.0, -6.0, 0.03);
  add(scene, new THREE.Mesh(box(8.6, 0.3, 4.6), toon('#c0603a')), RUA, 4.35, -6.0, 0.03);
  for (const s of [-1, 1]) { add(scene, new THREE.Mesh(cil(0.17, 0.2, 3.0, 12), toon('#f4efe4')), RUA + s * 1.05, 1.5, -3.8, 0.02); add(scene, new THREE.Mesh(box(0.5, 0.15, 0.5), toon('#e4dccc')), RUA + s * 1.05, 3.05, -3.8, 0.015); }
  add(scene, new THREE.Mesh(box(2.6, 0.25, 0.6), toon('#e4dccc')), RUA, 3.2, -3.85, 0.02);
  add(scene, new THREE.Mesh(box(1.5, 2.55, 0.1), toon('#4a3222')), RUA, 1.27, -3.97, 0.02);
  PORTA_RUA = porta(scene, RUA, 0, -3.92, 1.2, 2.3);
  for (let i = 0; i < 7; i++) { const x = RUA - 7.5 - i * 4.2, h = 3 + rnd(i * 5) * 1.6;
    add(scene, new THREE.Mesh(box(3.8, h, 3.5), toon('#ffffff', { map: paredeTx(['#f2ebdc', '#ece0c8', '#f6f0e4'][i % 3], 2) })), x, h / 2, -6.2 - rnd(i) * 0.8, 0.04);
    add(scene, new THREE.Mesh(box(4.0, 0.2, 3.7), toon(['#c0603a', '#b0583a'][i % 2])), x, h + 0.1, -6.2 - rnd(i) * 0.8, 0.03); }
  add(scene, new THREE.Mesh(box(40, 0.6, 0.4), toon('#e8dcc4')), RUA + 26, 0.3, -9, 0.03);
  palmeira(RUA + 5.6, -6.5, 3.8); palmeira(RUA - 5.2, -2.6, 3.4);
}

// ═════════ A ESTRADA DA COSTA (x = 200): areia, o mar ao fundo, palmeiras (de 041) ═════════
const EST = 200;
{
  add(scene, new THREE.Mesh(box(120, 0.06, 80), toon('#ffffff', { map: chaoTx('#dcc28e', 30) })), EST, 0, -10, 0);
  add(scene, new THREE.Mesh(box(120, 0.05, 2.6), toon('#c8a874')), EST, 0.02, 0.0, 0);
  add(scene, new THREE.Mesh(box(160, 0.05, 200), toon('#3a8ac8')), EST, 0.03, -130, 0);
  for (const [x, z, h] of [[EST - 9, -6, 3.6], [EST - 2, -8, 4.2], [EST + 5, -5.5, 3.4], [EST + 12, -7.5, 3.9], [EST - 15, -5, 3.5], [EST + 19, -6, 3.6]]) palmeira(x, z, h);
  for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(esfera(0.3 + rnd(i) * 0.3, 8, 6), toon('#a89878')), EST - 18 + i * 5.3, 0.15, -2.6 - rnd(i * 3) * 1.5, 0.02);
}

// ═════════ A VISÃO (de 041): o lençol grande (pano branco com barra azul) preso pelas quatro pontas, com bichos simpáticos dentro ═════════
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
  const pts = []; const N = 24;
  for (let i = 0; i <= N; i++) pts.push(V3(-LW / 2 + LW * i / N, 0, -LD / 2));
  for (let i = 1; i <= N; i++) pts.push(V3(LW / 2, 0, -LD / 2 + LD * i / N));
  for (let i = 1; i <= N; i++) pts.push(V3(LW / 2 - LW * i / N, 0, LD / 2));
  for (let i = 1; i < N; i++) pts.push(V3(-LW / 2, 0, LD / 2 - LD * i / N));
  for (const p of pts) p.y = surf(p.x, p.z);
  add(LENCOL, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 200, 0.035, 6, true), new THREE.MeshBasicMaterial({ color: INK })), 0, 0, 0, 0);
  for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) add(LENCOL, new THREE.Mesh(esfera(0.1, 10, 8), toon('#f4efe4')), x * LW / 2, 0.02, z * LD / 2, 0.02);
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(cil(0.03, 0.03, 40, 6), new THREE.MeshBasicMaterial({ color: '#fff2b8', fog: false })); scene.add(m); CORDAS.push(m); }
}
const bichoCv = (pinta) => { const c = canvas(256, 256), g = c.getContext('2d'); g.lineJoin = 'round'; g.lineCap = 'round'; pinta(g); return c; };
const elp = (g, x, y, rx, ry, cor, lw = 6, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); if (cor) { g.fillStyle = cor; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
const olho = (g, x, y, r = 7) => { elp(g, x, y, r, r * 1.2, INK, 0); elp(g, x - r * 0.35, y - r * 0.45, r * 0.35, r * 0.35, '#ffffff', 0); };
const BICHOS_DEF = {
  porco: { w: 1.0, h: 0.85, cv: bichoCv(g => {
    for (const x of [92, 120, 160, 186]) { g.fillStyle = '#f0a0b0'; g.fillRect(x - 10, 168, 20, 40); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(x - 10, 168, 20, 40); }
    g.beginPath(); g.moveTo(206, 128); g.bezierCurveTo(232, 110, 236, 146, 216, 140); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    elp(g, 140, 140, 74, 50, '#f6b4c2'); elp(g, 72, 118, 44, 42, '#f6b4c2');
    for (const [x] of [[52], [92]]) { g.beginPath(); g.moveTo(x - 14, 86); g.lineTo(x, 58); g.lineTo(x + 14, 86); g.closePath(); g.fillStyle = '#f09aac'; g.fill(); g.lineWidth = 6; g.stroke(); }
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
const BICHOS = [['porco', -0.85, -0.2], ['lagarto', 0.85, 0.35], ['coelho', 0.05, -0.55], ['ave1', -1.2, 0.5], ['ave2', 1.25, -0.4], ['tartaruga', -0.3, 0.6]].map(([k, x, z]) => {
  const d = BICHOS_DEF[k], geo = new THREE.PlaneGeometry(d.w * 1.35, d.h * 1.35); geo.translate(0, d.h / 2, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex(d.cv), transparent: true, alphaTest: 0.05, side: THREE.DoubleSide })); scene.add(m);
  return { k, x, z, m };
});
// o lençol: centro (cx, cy, cz), inclinação para a câmera, balanço suave; puro = brilho dourado ATRÁS de cada bicho; brilhoPontas = estrelinha em cada nó
function lencol(t, cx, cy, cz, incl = 0.5, puro = 0, brilhoPontas = 0) {
  LENCOL.visible = true; LENCOL.position.set(cx, cy, cz); LENCOL.rotation.set(incl, 0, Math.sin(t * 1.3) * 0.03); LENCOL.updateMatrixWorld(true);
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b], i) => { const P = LENCOL.localToWorld(V3(a * LW / 2, 0.02, b * LD / 2)); const m = CORDAS[i]; m.visible = true; m.position.set(P.x, P.y + 20, P.z);
    if (brilhoPontas > 0.01) glowB(P.x, P.y + 0.05, P.z, 0.9 * brilhoPontas, 0.8 * brilhoPontas); });
  BICHOS.forEach((b, i) => { const P = LENCOL.localToWorld(V3(b.x, surf(b.x, b.z) + 0.02, b.z)); const hop = b.k === 'coelho' ? Math.abs(Math.sin(t * 4.2)) * 0.1 : b.k.startsWith('ave') ? Math.abs(Math.sin(t * 5 + i)) * 0.06 : Math.sin(t * 2 + i) * 0.015;
    b.m.visible = true; b.m.position.set(P.x, P.y - 0.05 + hop, P.z + 0.05); b.m.rotation.set(0, Math.atan2(cam.position.x - P.x, cam.position.z - P.z), Math.sin(t * 2.4 + i * 1.7) * 0.06);
    if (puro > 0.01) { const s = 0.9 * b.m.geometry.parameters.height + 0.3, d = P.clone().sub(cam.position).normalize().multiplyScalar(0.35); glow(P.x + d.x, P.y + 0.3 + d.y, P.z + d.z, s * (1 + 0.3 * puro), 0.6 * puro * (0.85 + 0.15 * Math.sin(t * 3 + i))); } });
}
// a voz (só luz): um brilho no céu, atrás e acima do lençol; k = força, resp = respiração lenta (nunca pisca)
const LV = V3(LC.x - 0.3, TETO + 9.6, LC.z - 4.2);   // [rev 4] 2 m mais alta: o lençol não a esconde
function voz(k, s = 1) { if (k <= 0.001) return; glowB(LV.x, LV.y, LV.z, 5.0 * s, 0.5 * k); glow(LV.x, LV.y, LV.z - 0.3, 8 * s, 0.3 * k); glowB(LV.x, LV.y, LV.z + 0.2, 2.2 * s, 0.5 * k); }
const pulso = (t, t0, d = 0.55) => t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0;   // pulso suave da luz na palavra (sem flash: dura ≥0,5 s)

// ——— personagens (de 041) ———
const SOLD = { armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' };
const ELENCO = {
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  cornelio: { pele: '#e2b48c', manto: '#b8402e', armadura: '#c9cdd6', capa: '#b0202a', capacete: '#e0b040', crista: '#d8302a', cabelo: '#3a2618', estilo: 'curto' },
  s1: { pele: '#c08a60', manto: '#8a7a5a', faixa: '#4a3a2a', cabelo: '#2a1d16', estilo: 'curto' },
  s2: { pele: '#d0a07a', manto: '#5a7a8a', faixa: '#e6d3b0', cabelo: '#5a3a22', estilo: 'curto' },
  sold: { pele: '#d9a87e', manto: '#a83a2a', ...SOLD },
  coz: { pele: '#e2b48c', manto: '#c86a4a', faixa: '#f2e6c8', capuz: '#e8d8b0', cilios: true },
  j1: { pele: '#c99a72', manto: '#3f7a6a', faixa: '#e6d3b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  j2: { pele: '#d0a07a', manto: '#7a5a8a', faixa: '#3a2a4a', capuz: '#d8ccb0', barba: '#6a4a2a' },
  j3: { pele: '#b98a62', manto: '#9a7a4a', faixa: '#4a3a22', cabelo: '#5a3a22', estilo: 'careca', barba: '#5a3a22' },
};
const HD = { pedro: 2.4, cornelio: 2.0, s1: 1.6, s2: 1.6, sold: 1.6, coz: 1.5 };
const ESC = {};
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
  dia: { top: '#4a8ee0', hor: '#d8eaf6', hs: '#fff6e8', hg: '#8a7a60', hi: 2.0, kc: '#fff2dc', ki: 1.4, luz: '#ffffff', fog: '#dce8f0' },
  visao: { top: '#eebf72', hor: '#fbeccc', hs: '#fff4dc', hg: '#9a8060', hi: 2.1, kc: '#fff0c8', ki: 1.4, luz: '#fff8ee', fog: '#f8ead0' },
  tarde: { top: '#5a8ad0', hor: '#f4dcb4', hs: '#fff0d8', hg: '#8a6a50', hi: 2.0, kc: '#ffe4b8', ki: 1.5, luz: '#fff6ea', fog: '#f0dcc0' },
  alva: { top: '#6a8ad0', hor: '#ffd2a0', hs: '#fff0d8', hg: '#8a7058', hi: 2.0, kc: '#ffd8a0', ki: 1.4, luz: '#fff4e6', fog: '#f4d4b0' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  // [rev 5 → reconferência] céu dia↔visão em três partes, como uma alvorada: azul → lilás → rosa → dourado. O shader do céu escreve a cor LINEAR na tela,
  //   então as paradas foram escolhidas no valor que aparece na tela: em nenhum ponto da rampa max−min RGB < 25 com luminância < 230 (pior caso: 68 no alto, 30 no horizonte)
  const DV = a === AMB.dia && b === AMB.visao;
  const mc = (x, y, PAR) => { if (!b) return x; const P = [x, ...PAR, y], n = P.length - 1, i = Math.min(Math.floor(k * n), n - 1); return mixc(P[i], P[i + 1], k * n - i); };
  skyMat.uniforms.top.value.set(mc(a.top, b?.top, DV ? ['#afa4ed', '#e8acc4'] : ['#fff0d4'])); skyMat.uniforms.hor.value.set(mc(a.hor, b?.hor, DV ? ['#e5e0f8', '#fbe3e8'] : ['#fff0d4']));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  return m(a.luz, b?.luz);
}

// ——— elenco fixo de Jope (lição 042): a cozinheira está SEMPRE na panela, mexendo; o fogo e o vapor também ———
function elencoJope(t, L, vap = 0.6, alto = 3.6, deriva = 0.35, larg = 1) {
  pessoa('coz', COZ.x, COZ.z, { e: 'alegre', blink: B(t, 31), look: -1, ...ik(-1, 250, 640), ...ik(1, 150 + Math.sin(t * 5) * 18, 660 + Math.cos(t * 5) * 10) }, L);
  vapor(t, vap, alto, larg, deriva);
}

// ——— frases e quem cada uma cita ([052] quem a frase cita entra no _foco) ———
const CITA = [
  [1.04, 2.42, ['pedro']],                                       // "Pedro tava em Jope"
  [2.42, 5.25, ['pedro']],                                       // "subiu no terraço pra orar bem na hora do almoço"
  [5.25, 8.95, ['pedro']],                                       // "bateu aquela fome real enquanto a comida ainda tava saindo" (a fome é dele)
  [8.95, 12.42, ['pedro']],                                      // "ele entra num transe e vê o céu abrindo"
  [21.95, 24.35, ['pedro']],                                     // "levanta, mata e come" (dito a ele)
  [24.35, 29.1, ['pedro']],                                      // "e Pedro na hora: não, para, nunca comi nada impuro, juro"
  [37.95, 42.6, ['pedro']],                                      // "Pedro fica ali, perplexo, tentando entender…"
  [42.6, 43.95, ['s1', 's2', 'sold']],                           // "quando chegam três pessoas"
  [43.95, 45.75, ['s1', 's2', 'sold', 'pedro']],                 // "na porta perguntando por ele"
  [45.75, 48.95, ['pedro']],                                     // "ele sente dentro dele tipo um aviso"
  [48.95, 52.0, ['pedro', 's1', 's2', 'sold']],                  // "vai com eles sem hesitar, fui eu que mandei"
  [52.0, 54.15, ['pedro']],                                      // "então ele desce, ouve que era convite"
  [54.15, 55.65, ['cornelio']],                                  // "do centurião Cornélio"
  [55.65, 58.7, ['pedro', 's1', 's2', 'sold']],                  // "acolhe o pessoal em casa e no outro dia parte com eles"
  [58.7, 60.95, ['pedro', 's1', 's2', 'sold', 'j1', 'j2', 'j3']],   // "acompanhado de mais gente de Jope"
];

// ——— conferência (AUDIT, copiada de 056-romanos8, com o rosto REAL da pose [051]) + [052] ajoelhado com câmera baixa + quem a frase cita no _foco ———
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _parts = [], _t = 0, _amp = null;
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function altObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z)[1]; y0 = Math.min(y0, p); y1 = Math.max(y1, p); } return (y1 - y0) / 2; }
const OBST = [];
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
    const fr = 0.24 * s;
    for (const [nome, o] of _parts) { if (!visivel(o) || (o.material && o.material.opacity < 0.05)) continue; const Q = o.getWorldPosition(new THREE.Vector3()), dq = cam.position.distanceTo(Q);
      const lx = (Q.x - Fw.x) * ax + (Q.z - Fw.z) * az, ly = Q.y - Fw.y;
      if (dq < dF && Math.abs(lx) < fr && Math.abs(ly) < fr) res.particulas.push(`partícula (${nome}) no rosto de ${k}`);
      else if (Math.abs(lx) < fr && Q.y > T.y && Q.y < T.y + 0.5 && dq < dF + 0.5) res.particulas.push(`partícula (${nome}) acima da cabeça de ${k}`); }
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
  // [052 · nova] pose no chão sem ângulo de cima não existe: ajoelhado > 0,5 com câmera y − alvo.y < 1,2 = ERRO
  for (const [k] of vis) { const aj = (_pose[k] || {}).aj || 0, dy = cam.position.y - _alvo.y;
    if (aj > 0.5 && dy < 1.2) res.caixas.push(`${k} AJOELHADO (${aj.toFixed(2)}) com câmera baixa: y − alvo.y = ${dy.toFixed(2)} < 1,2`); }
  // [052 · nova] quem a frase cita entra no _foco
  for (const [a, b, nomes] of CITA) if (_t >= a && _t < b) for (const k of nomes) if (!_foco.includes(k)) res.caixas.push(`${k} é citado na frase (${a.toFixed(2)}–${b.toFixed(2)}) e está fora do _foco`);
  // [038] "três vezes": amplitude do movimento ≥ 1/4 da altura do quadro
  if (_amp !== null && _amp < 0.25) res.caixas.push(`TRÊS VEZES com amplitude ${(_amp * 100).toFixed(0)}% < 25% da altura`);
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

// estado de Pedro na visão: de joelhos de 18,25 a 22,6 (desce em 0,5 s em "galera achava"; sobe em "levanta")
const ajPedro = t => ease(t, 18.25, 18.75) * (1 - ease(t, 22.03, 22.6));

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k];
  GLOWS.forEach(m => m.visible = false); GLOWS_B.forEach(m => m.visible = false); _gi = 0; _gb = 0;
  LENCOL.visible = false; CORDAS.forEach(m => m.visible = false); BICHOS.forEach(b => b.m.visible = false);
  VAPOR.forEach(v => { v.visible = false; v.material.opacity = 0; }); NUV_AB.forEach(g => g.visible = false);
  PORTA_JOPE.rotation.y = 0; PORTA_RUA.rotation.y = 0; NUVENS.position.set(0, 0, 0);
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _amp = null;
  _parts = VAPOR.map(m => ['vapor', m]);
  chamasVivas(t);
  let L = ambiente(AMB.dia);

  if (t < 2.42) {
    // ——— 01 · "tipo assim, Pedro tava em Jope,": Jope de cima (a casa do curtidor com o terraço e a escada, as peles secando, a praia e o mar com barcos);
    //          a câmera desce e chega em Pedro na rua, que sorri e mostra a cidade com a palma aberta ———
    _cena = '01 Jope'; _foco = ['pedro']; _alt = t > 1.6 ? 0.25 : 0;
    camMove(t, 0, 2.3, [4.2, 6.4, 13.5], [0.2, 1.55, 4.6], [2.4, 1.6, -3.5], [0.0, 1.2, 0.2], 50, 42);
    elencoJope(t, L);
    pessoa('pedro', -0.15, 0.7, { e: 'alegre', blink: false, look: 0.3, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, armR: 1.15, bendR: -0.2 }, ease(t, 1.7, 2.1)), ...respira(t, 1) }, L);   // [rev 14] braço estendido e baixo mostrando a cidade (sem palma erguida)
  } else if (t < 3.9) {
    // ——— 02 · "subiu no terraço pra orar": câmera fixa de frente; Pedro sobe a escada externa (atravessa o quadro na diagonal) e no alto junta as mãos ———
    _cena = '02 sobe'; _foco = ['pedro']; _alt = 0.25;
    camAt([0.45, 2.6, 6.2], [0.45, 2.6, -1.1], 48);
    elencoJope(t, L);
    const k = clamp((t - 2.42) / 1.12), x = lerp(ESC_B + 0.35, ESC_T + 0.2, k), anda = t < 3.54;
    pessoa('pedro', x, ESC_Z, { e: 'calmo', blink: false, look: anda ? 0.6 : 0, ...misturaPose(SOLTO, ORA, ease(t, 3.55, 3.85)), lean: anda ? 6 : 0, ...(anda ? passo(t, 9) : respira(t, 1)) }, L, yEscada(Math.min(x, ESC_T)) - 0.05);
  } else if (t < 5.25) {
    // ——— 03 · "bem na hora do almoço": no terraço, de cima em 3/4, Pedro ora de pé (olhos fechados); em "almoço" o vapor da panela sobe lá de baixo e ele abre um olho e espia ———
    _cena = '03 almoço'; _foco = ['pedro']; _alt = 0.25; _ora = true;
    camAt([PV.x + 0.55, TETO + 1.4, 3.8], [PV.x + 0.45, TETO + 0.9, -2.4], 48);   // [rev 6] mais longe: a coluna de fumacinha sobe inteira à direita de Pedro
    elencoJope(t, L, ease(t, 4.1, 4.6), 3.8, -1.3, 1.4);
    const espia = ease(t, 4.55, 4.85);
    pessoa('pedro', PV.x, PV.z, { e: espia > 0.5 ? 'calmo' : 'sereno', blink: false, look: 0.9 * espia, ...ORA, ...respira(t, 1) }, L, TETO);
  } else if (t < 7.1) {
    // ——— 04 · "e bateu aquela fome real": close; em "fome" Pedro leva as mãos à barriga (a barriga ronca: risquinhos dos lados), cara de aflito ———
    _cena = '04 fome'; _foco = ['pedro']; _alt = 0.45;
    camMove(t, 5.25, 7.1, [PV.x, TETO + 1.35, 0.15], [PV.x, TETO + 1.3, -0.15], [PV.x, TETO + 1.0, PV.z], [PV.x, TETO + 0.98, PV.z], 42);
    elencoJope(t, L);
    const bar = ease(t, 5.95, 6.3);
    pessoa('pedro', PV.x, PV.z, { e: t < 5.9 ? 'calmo' : 'angustia', blink: false, look: 0, ...misturaPose(ORA, BARRIGA, bar), lean: 3 * bar, ronco: ease(t, 6.1, 6.3) * (1 - ease(t, 6.9, 7.1)), roncoFase: t }, L, TETO);
  } else if (t < 8.95) {
    // ——— 05 · "enquanto a comida ainda tava saindo": de baixo, na rua: a cozinheira mexe a panela, o vapor sobe; lá em cima, Pedro se debruça na mureta, mão na barriga, cheirando ———
    _cena = '05 comida'; _foco = ['pedro']; _alt = 0.15;
    camAt([2.95, 1.7, 7.8], [2.95, 2.55, -1.5], 48);
    NUVENS.position.set(-45, 0, 0);   // [rev 14] nenhuma nuvem atrás da cabeça de Pedro
    elencoJope(t, L, 1);
    pessoa('pedro', PV.x, -2.45, { e: 'alegre', blink: false, look: 0.9, ...BARRIGA, lean: -4, ...respira(t, 2) }, L, TETO);
  } else if (t < 12.42) {
    // ——— 06 · "do nada ele entra num transe e vê o céu abrindo": de baixo em 3/4, Pedro de pé no terraço volta a orar; em "transe" fecha os olhos e o céu doura em rampa;
    //          em "vê" abre os olhos para o alto; a câmera sobe com o olhar e as nuvens se abrem, com luz no meio ———
    _cena = '06 transe'; _foco = ['pedro']; _alt = 0.25; _ora = t < 11.0;
    const kv = clamp((t - 10.2) / 2.2);   // rampa linear e lenta (brilho ≤ 30 em 0,5 s)
    L = ambiente(AMB.dia, AMB.visao, kv);
    camMove(t, 10.9, 12.3, [PV.x + 0.7, TETO + 0.85, 0.9], [PV.x + 0.5, TETO + 0.6, 1.4], [PV.x + 0.1, TETO + 1.3, PV.z], [PV.x - 0.6, TETO + 3.05, -6.5], 46, 54);
    const ab = ease(t, 11.24, 12.3);
    nuvensAbrem(ab); glowB(ABRE_P.x, ABRE_P.y, ABRE_P.z - 1, 6 + 4 * ab, 0.75 * ab); glow(ABRE_P.x, ABRE_P.y, ABRE_P.z - 1.4, 11, 0.3 * ab);
    elencoJope(t, L);
    const ve = ease(t, 11.0, 11.3);
    pessoa('pedro', PV.x, PV.z, { e: t < 10.5 ? 'calmo' : t < 11.0 ? 'sereno' : 'surprised', blink: false, look: 0, cima: 1.2 * ve, lean: t > 10.5 && t < 11.0 ? 2 * Math.sin((t - 10.5) * 6) : 0, ...misturaPose(ORA, ESPANTO, ease(t, 11.05, 11.45)), ...respira(t, 1) }, L, TETO);
    if (t > 11.3) _cima = ['pedro'];
  } else if (t < 15.5) {
    // ——— 07 · "e descendo um lençol gigante preso nas quatro pontas": de baixo, Pedro pequeno no canto e o lençol enorme descendo da luz, preso por quatro cordas de luz;
    //          em "quatro pontas" acende uma estrelinha em cada nó ———
    _cena = '07 lençol desce'; _foco = ['pedro']; _alt = 0.2;
    L = ambiente(AMB.visao);
    camAt([PV.x - 0.6, TETO + 0.75, 3.9], [LC.x + 1.0, TETO + 2.55, -5.0], 56);
    nuvensAbrem(1); glowB(ABRE_P.x, ABRE_P.y, ABRE_P.z - 1, 10, 0.75); glow(ABRE_P.x, ABRE_P.y, ABRE_P.z - 1.4, 11, 0.3);
    const d = ease(t, 12.42, 14.2);
    lencol(t, lerp(ABRE_P.x, LC.x, d), lerp(ABRE_P.y - 1, LC.y, d), lerp(ABRE_P.z + 2, LC.z, d), lerp(0.1, 0.35, d), 0, pulso(t, 14.45, 0.7));
    elencoJope(t, L);
    pessoa('pedro', PV.x, PV.z, { e: 'surprised', blink: false, look: -0.3, cima: 1.2, ...ESPANTO, ...respira(t, 1) }, L, TETO);
    _cima = ['pedro'];
    _obj = ['lençol', [LENCOL]]; _objMin = t > 13.4 ? 0.10 : 0;
  } else if (t < 18.0) {
    // ——— 08 · "lotado de bicho de todo tipo": de cima, dentro do lençol: porco, lagarto, coelho, aves e tartaruga, simpáticos e mexendo; a câmera passa por eles ———
    _cena = '08 bichos'; _foco = []; _alt = 0;
    L = ambiente(AMB.visao);
    camMove(t, 15.5, 18.0, [LC.x - 0.4, LC.y + 1.6, LC.z + 4.3], [LC.x + 0.4, LC.y + 1.6, LC.z + 4.0], [LC.x - 0.15, LC.y - 0.15, LC.z - 0.2], [LC.x + 0.15, LC.y - 0.15, LC.z - 0.2], 55);
    lencol(t, LC.x, LC.y, LC.z, 0.35);
    voz(0.35);
    elencoJope(t, L);
    pessoa('pedro', PV.x, PV.z, { e: 'surprised', blink: false, look: 0, cima: 1, ...ESPANTO }, L, TETO);
    _obj = ['bichos', BICHOS.map(b => b.m)]; _objMin = 0.25;
  } else if (t < 20.45) {
    // ——— 09 · "até os que a galera achava 'não pode'": câmera alta em 3/4; Pedro cai de joelhos diante do lençol (0,5 s); em "não pode" leva as mãos ao peito, com medo, balançando a cabeça ———
    _cena = '09 não pode'; _foco = ['pedro']; _alt = 0.15;   // [rev 12] plano aberto: o lençol inteiro em cima, Pedro de joelhos embaixo
    L = ambiente(AMB.visao);
    camAt([PV.x - 1.1, TETO + 3.35, 4.6], [PV.x - 1.5, TETO + 1.6, -3.5], 54);
    lencol(t, LC.x, LC.y, LC.z, 0.35);
    voz(0.35);
    elencoJope(t, L);
    const np = ease(t, 19.15, 19.45);
    pessoa('pedro', PV.x, PV.z, { e: t < 18.3 ? 'surprised' : 'medo', blink: false, look: -0.2, cima: 0.6, ajoelhado: ajPedro(t), nega: nega(t, 19.3, 20.2, 9), ...misturaPose(ESPANTO, PEITO2, np) }, L, TETO);
  } else if (t < 21.95) {
    // ——— 10 · "aí vem uma voz:": o que Pedro vê (ponto de vista, de joelhos no terraço, olhando para o alto): o lençol cheio de bichos e, atrás e acima dele,
    //          a luz que cresce devagar e respira (a voz é só luz) ———
    _cena = '10 a voz'; _foco = []; _alt = 0;
    L = ambiente(AMB.visao);
    camMove(t, 20.45, 21.95, [PV.x - 0.2, TETO + 1.2, PV.z + 0.35], [PV.x - 0.25, TETO + 1.15, PV.z + 0.6], [LC.x + 0.1, LC.y + 3.3, LC.z - 1.5], [LC.x, LC.y + 3.5, LC.z - 1.5], 62);
    const kv = ease(t, 20.6, 21.6);
    voz(0.35 + 0.55 * kv, 1 + 0.15 * kv);
    lencol(t, LC.x, LC.y, LC.z, 0.35);
    elencoJope(t, L);
    pessoa('pedro', PV.x, PV.z, { e: 'medo', blink: false, look: -0.4, cima: 1.1, ajoelhado: ajPedro(t), ...PEITO2 }, L, TETO);
    cards.pedro.m.visible = false;   // ponto de vista: a câmera está nos olhos dele
  } else if (t < 24.35) {
    // ——— 11 · "levanta, mata e come": câmera alta em 3/4, mais perto; em "levanta" Pedro se levanta (0,55 s, a cabeça sobe ≥15% do quadro);
    //          a luz pulsa devagar em "mata" e em "come"; ele olha os bichos, confuso, e põe a mão na barriga (ronco) ———
    _cena = '11 levanta'; _foco = ['pedro']; _alt = 0.33;
    L = ambiente(AMB.visao);
    camMove(t, 22.5, 23.25, [PV.x + 0.9, TETO + 2.5, 0.45], [PV.x + 0.9, TETO + 1.45, 2.4], [PV.x + 0.15, TETO + 0.95, PV.z], [0.6, TETO + 2.3, -4.0], 44, 52);
    voz(0.8 + 0.2 * pulso(t, 22.0, 0.6) + 0.2 * pulso(t, 22.9, 0.6) + 0.2 * pulso(t, 23.72, 0.6));
    lencol(t, LC.x, LC.y, LC.z, 0.35);
    elencoJope(t, L);
    const lev = ease(t, 22.03, 22.6), bar = ease(t, 23.7, 24.05);
    pessoa('pedro', PV.x, PV.z, { e: t < 22.7 ? 'surprised' : 'confuso', blink: false, look: t < 22.7 ? 0 : -0.7, cima: 0.9 * (1 - ease(t, 22.6, 23.0)), ajoelhado: ajPedro(t), lean: 4 * lev * (1 - ease(t, 22.6, 22.9)),
      ...misturaPose(PEITO2, misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, 338, 650) }, bar), ease(t, 22.1, 22.5)), ronco: bar, roncoFase: t }, L, TETO);
  } else if (t < 29.1) {
    // ——— 12 · "e Pedro na hora: 'não, para, nunca comi nada impuro', juro.": plano médio de Pedro de pé; em "não" as duas palmas à frente do peito e a cabeça balançando;
    //          fala firme; em "juro" a mão no peito ———
    _cena = '12 não'; _foco = ['pedro']; _alt = 0.45;
    L = ambiente(AMB.visao);
    camMove(t, 24.35, 29.1, [PV.x - 0.15, TETO + 1.3, 0.5], [PV.x - 0.15, TETO + 1.3, 0.15], [PV.x, TETO + 1.08, PV.z], [PV.x, TETO + 1.08, PV.z], 40);
    voz(0.6);
    elencoJope(t, L);
    const n = ease(t, 25.55, 25.85), jura = ease(t, 28.2, 28.5);
    pessoa('pedro', PV.x, PV.z, { e: fala(t, 25.7, 28.9, 'falaFirme', 'firme'), blink: false, look: 0, nega: nega(t, 25.7, 26.9, 34) + nega(t, 27.0, 27.9, 26), ...misturaPose(misturaPose(SOLTO, NAO, n), PEITO, jura), ...respira(t, 1) }, L, TETO);
  } else if (t < 31.35) {
    // ——— 13 · "a voz insiste de novo e solta:": de baixo, aberto: a luz atrás do lençol cresce de novo, devagar; Pedro de pé olha para ela ———
    _cena = '13 insiste'; _foco = ['pedro']; _alt = 0.2;
    L = ambiente(AMB.visao);
    camAt([PV.x + 1.1, TETO + 0.9, 3.4], [LC.x + 1.0, TETO + 2.6, -5.4], 54);
    const kv = ease(t, 29.4, 30.6);
    voz(0.55 + 0.45 * kv, 1 + 0.2 * kv);
    lencol(t, LC.x, LC.y, LC.z, 0.2);
    elencoJope(t, L);
    pessoa('pedro', PV.x, PV.z, { e: 'surprised', blink: false, look: -0.4, cima: 1.1, ...SOLTO, ...respira(t, 1) }, L, TETO);
    _cima = ['pedro'];
  } else if (t < 34.3) {
    // ——— 14 · "'não chama de impuro o que Deus purificou',": de cima, os bichos no lençol; em "Deus" a luz acima cresce; em "purificou" cada bicho ganha um brilho dourado atrás ———
    _cena = '14 purificou'; _foco = []; _alt = 0;
    L = ambiente(AMB.visao);
    camMove(t, 31.35, 34.3, [LC.x + 0.4, LC.y + 1.6, LC.z + 4.4], [LC.x + 0.3, LC.y + 1.6, LC.z + 4.0], [LC.x, LC.y - 0.15, LC.z - 0.3], [LC.x, LC.y - 0.15, LC.z - 0.3], 55);
    const kd = ease(t, 32.8, 33.7), pu = ease(t, 33.2, 34.1);
    voz(0.7 + 0.3 * kd);
    lencol(t, LC.x, LC.y, LC.z, 0.35, pu);
    elencoJope(t, L);
    pessoa('pedro', PV.x, PV.z, { e: 'surprised', blink: false, look: 0, cima: 1, ...SOLTO }, L, TETO);
    _obj = ['bichos', BICHOS.map(b => b.m)]; _objMin = t > 33.2 ? 0.25 : 0;
  } else if (t < 37.95) {
    // ——— 15 · "e isso rola três vezes, até o lençol sumir de volta pro céu.": câmera fixa; o lençol desce até perto de Pedro e sobe, três vezes (amplitude ≥ 1/4 do quadro);
    //          depois sobe de vez e sai pelo alto do quadro; a luz se recolhe devagar ———
    _cena = '15 três vezes'; _foco = ['pedro']; _alt = 0.2;
    const kv = 1 - ease(t, 36.7, 37.9);
    L = ambiente(AMB.dia, AMB.visao, 0.4 + 0.6 * kv);
    camAt([0.25, TETO + 1.9, 6.9], [0.25, TETO + 2.0, -4.0], 44);
    const u = clamp((t - 34.4) / 2.1), dip = u < 1 ? Math.sin(Math.PI * ((u * 3) % 1)) : 0, AMPL = 2.6;
    const sobe = ease(t, 36.6, 37.6);
    if (sobe < 0.999) lencol(t, LC.x, LC.y - AMPL * dip + 14 * sobe, LC.z, 0.35);
    voz(0.6 * kv);
    elencoJope(t, L);
    const p0 = proj(LC.x, LC.y, LC.z)[1], p1 = proj(LC.x, LC.y - AMPL, LC.z)[1]; _amp = Math.abs(p0 - p1) / 2;
    pessoa('pedro', PV.x, PV.z, { e: t < 36.8 ? 'surprised' : 'confuso', blink: false, look: -0.6, cima: 1.0 * (1 - ease(t, 37.4, 37.9)), ...misturaPose(SOLTO, ESPANTO, ease(t, 34.4, 34.8) * (1 - ease(t, 36.9, 37.4))), ...respira(t, 1) }, L, TETO);
    if (t < 36.6) { _obj = ['lençol', [LENCOL]]; _objMin = t > 34.4 ? 0.10 : 0; }
  } else if (t < 42.6) {
    // ——— 16 · "Pedro fica ali, perplexo, tentando entender o que acabou de acontecer,": close; o céu volta ao normal devagar; perplexo (uma sobrancelha erguida);
    //          em "tentando entender" a mão no queixo; em "acontecer" olha para o alto, onde o lençol sumiu ———
    _cena = '16 perplexo'; _foco = ['pedro']; _alt = 0.45;
    L = ambiente(AMB.dia, AMB.visao, 0.4 * (1 - ease(t, 37.95, 39.9)));
    camMove(t, 37.95, 42.6, [PV.x + 0.65, TETO + 1.35, -0.1], [PV.x + 0.55, TETO + 1.33, -0.35], [PV.x, TETO + 1.08, PV.z], [PV.x, TETO + 1.08, PV.z], 40);
    elencoJope(t, L);
    const q = ease(t, 40.2, 40.55);
    pessoa('pedro', PV.x, PV.z, { e: t < 39.35 ? 'surprised' : 'confuso', blink: false, look: t < 41.5 ? -0.3 : 0, cima: 0.7 * ease(t, 41.5, 41.9),
      ...(q < 0.999 ? misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, 322, 472) }, q) : { armL: 0.3, bendL: -0.3, maoQueixo: true }), ...respira(t, 1) }, L, TETO);
  } else if (t < 43.95) {
    // ——— 17 · "quando chegam três pessoas": na rua de Jope, câmera fixa; os três enviados (dois servos e o soldado) chegam andando, atravessando o quadro até a casa ———
    _cena = '17 chegam'; _foco = ['s1', 's2', 'sold']; _alt = 0.25;
    camAt([-1.25, 1.55, 7.1], [-1.25, 1.1, -0.8], 44);
    elencoJope(t, L);
    const k = clamp((t - 42.6) / 1.35), x = lerp(-1.4, 0.0, k);
    [['s1', 0, -0.85], ['sold', -0.55, -0.55], ['s2', -1.1, -0.95]].forEach(([kk, dx, z], i) =>
      pessoa(kk, x + dx, z, { e: 'focus', blink: false, look: 1, ...(kk === 'sold' ? MAOS : SOLTO), ...passo(t, 8, i) }, L));
  } else if (t < 45.75) {
    // ——— 18 · "na porta perguntando por ele.": diante da porta, os três olham para o terraço; o servo pergunta, de palmas abertas; lá em cima, Pedro se debruça na mureta e olha para baixo ———
    _cena = '18 na porta'; _foco = ['s1', 's2', 'sold', 'pedro']; _alt = 0.18; _prot = 'pedro';
    camAt([1.45, 2.1, 7.4], [1.45, 2.6, -1.5], 46);
    elencoJope(t, L);
    const pg = ease(t, 44.4, 44.7);
    PORTA_ENV.forEach(([k, x, z], i) => pessoa(k, x, z, { e: k === 's1' ? fala(t, 44.5, 45.5, 'falaFocus', 'focus') : 'focus', blink: false, look: k === 's1' ? 0.4 : 0, cima: 0.8,
      ...(k === 's1' ? misturaPose(SOLTO, PEDE, pg) : k === 'sold' ? MAOS : SOLTO) }, L));
    pessoa('pedro', PV.x, -2.45, { e: t < 44.9 ? 'confuso' : 'surprised', blink: false, look: -0.5, lean: -3, ...SOLTO, ...respira(t, 2) }, L, TETO);
  } else if (t < 48.95) {
    // ——— 19 · "e bem nessa, ele sente dentro dele tipo um aviso:": close; em "sente" a mão no peito; uma luz quente acende ATRÁS do peito e cresce; em "aviso" ele fecha os olhos, em paz ———
    _cena = '19 aviso'; _foco = ['pedro']; _alt = 0.45;
    camMove(t, 45.75, 48.95, [PV.x - 0.5, TETO + 1.75, 0.0], [PV.x - 0.45, TETO + 1.7, -0.25], [PV.x, TETO + 0.95, PV.z], [PV.x, TETO + 0.95, PV.z], 40);
    elencoJope(t, L);
    const mp = ease(t, 46.8, 47.15), br = clamp((t - 46.9) / 1.6);
    pessoa('pedro', PV.x, PV.z, { e: t < 46.85 ? 'confuso' : t < 48.05 ? 'calmo' : 'serenoSorri', blink: false, look: t < 46.85 ? 0.5 : 0, ...misturaPose(SOLTO, PEITO_ALTO, mp), ...respira(t, 2) }, L, TETO);
    glowPeito('pedro', Math.min(1, br + 0.05 * pulso(t, 48.05, 0.7)), 3.2, 520);   // [rev 7] centro abaixo do queixo
  } else if (t < 52.0) {
    // ——— 20 · "'vai com eles sem hesitar, fui eu que mandei',": câmera alta de frente; Pedro na mureta, com a luz no peito pulsando nas palavras; embaixo, os três olham para ele;
    //          em "sem hesitar" ele assente; em "mandei" sorri e mostra os três com a palma aberta ———
    _cena = '20 vai com eles'; _foco = ['pedro', 's1', 's2', 'sold']; _alt = 0.2; _prot = 'pedro';
    camAt([1.6, 4.4, 4.6], [1.6, 2.35, -1.4], 50);
    elencoJope(t, L);
    const ass = t > 49.75 && t < 50.6 ? Math.sin((t - 49.75) * Math.PI * 2 / 0.42) * 0.014 : 0, mostra = ease(t, 51.1, 51.45);
    pessoa('pedro', PV.x, -2.45, { e: t < 49.6 ? 'calmo' : 'alegre', blink: false, look: -0.3, bob: -Math.abs(ass), lean: -3, ...misturaPose(PEITO, { armL: 0.3, bendL: -0.3, ...ik(1, 470, 640), palmas: 'd' }, mostra) }, L, TETO);
    glowPeito('pedro', Math.min(1, 0.75 + 0.2 * pulso(t, 48.95, 0.6) + 0.2 * pulso(t, 51.15, 0.6)), 1.1, 660);   // [rev 1] pequeno e baixo: nunca vira auréola atrás da cabeça
    PORTA_ENV.forEach(([k, x, z], i) => pessoa(k, x, z, { e: 'alegre', blink: B(t, i + 7), look: 0, cima: 0.8, ...(k === 'sold' ? MAOS : SOLTO), ...respira(t, i) }, L));
  } else if (t < 53.1) {
    // ——— 21 · "então ele desce,": a mesma câmera fixa da subida; Pedro desce a escada depressa, na diagonal; os três esperam na porta ———
    _cena = '21 desce'; _foco = ['pedro']; _alt = 0.18;
    camAt([0.9, 2.5, 8.9], [0.9, 2.4, -1.1], 50);
    elencoJope(t, L);
    const k = clamp((t - 52.0) / 1.05), x = lerp(ESC_T + 0.2, ESC_B + 0.05, k), anda = t < 53.05;   // [rev 2] termina no chão (y ≈ 0)
    pessoa('pedro', x, ESC_Z, { e: 'alegre', blink: false, look: -0.7, ...SOLTO, lean: anda ? -5 : 0, ...(anda ? passo(t, 10) : respira(t, 1)) }, L, Math.max(0, yEscada(Math.min(x, ESC_T)) - 0.05));
    PORTA_ENV.forEach(([kk, xx, z], i) => pessoa(kk, xx + 0.3, z, { e: 'alegre', blink: B(t, i + 7), look: -0.5, ...(kk === 'sold' ? MAOS : SOLTO) }, L));   // [rev 2] abrem espaço para ele chegar ao chão
  } else if (t < 54.15) {
    // ——— 22 · "ouve que era convite": embaixo, plano a dois; o servo fala, de palmas abertas; Pedro escuta inclinado para ele ———
    _cena = '22 ouve'; _foco = ['pedro', 's1']; _alt = 0.4; _prot = 'pedro';
    camAt([0.3, 1.5, 4.3], [0.3, 1.08, -0.7], 40);
    elencoJope(t, L);
    pessoa('pedro', -0.15, -0.55, { e: 'focus', blink: false, look: 0.8, lean: -4, ...SOLTO, ...respira(t, 1) }, L);
    pessoa('s1', 0.75, -0.85, { e: fala(t, 53.12, 54.1, 'falaFeliz', 'alegre'), blink: false, look: -0.8, ...misturaPose(SOLTO, PEDE, ease(t, 53.15, 53.45)) }, L);
    PORTA_ENV.slice(1).forEach(([kk, xx, z], i) => pessoa(kk, xx, z, { e: 'alegre', blink: B(t, i + 8), look: -0.6, ...(kk === 'sold' ? MAOS : SOLTO) }, L));
  } else if (t < 55.65) {
    // ——— 23 · "do centurião Cornélio,": em Cesareia, na frente da casa de colunas, o centurião (capacete com crista, capa vermelha) sorri e chama com a palma, acenando para si ———
    _cena = '23 Cornélio'; _foco = ['cornelio']; _alt = 0.45;
    L = ambiente(AMB.tarde);
    camMove(t, 54.15, 55.65, [RUA + 0.55, 1.45, 1.4], [RUA + 0.5, 1.45, 1.1], [RUA + 0.5, 1.18, -2.2], [RUA + 0.5, 1.18, -2.2], 42);
    const ch = ease(t, 54.4, 54.75);
    pessoa('cornelio', RUA + 0.5, -2.2, { e: 'alegre', blink: false, look: 0, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, armR: 1.15, bendR: -0.2 }, ch), lean: 3 * ch, ...respira(t, 3) }, L);   // convite: o braço estendido e baixo mostrando a porta da casa (mão abaixo do ombro, sem palma erguida)
  } else if (t < 57.0) {
    // ——— 24 · "acolhe o pessoal em casa": em Jope, a porta se abre; Pedro, ao lado dela, convida com a palma aberta; os três sorriem ———
    _cena = '24 acolhe'; _foco = ['pedro', 's1', 's2', 'sold']; _alt = 0.22; _prot = 'pedro';
    camAt([1.55, 1.5, 7.9], [1.55, 1.15, -0.8], 46);
    elencoJope(t, L);
    PORTA_JOPE.rotation.y = -1.0 * ease(t, 55.7, 56.3); PORTA_JOPE.updateMatrixWorld(true);   // [reconferência] abre para FORA, puxada por Pedro: a folha fica à vista, ao lado da mão dele
    poe('pedro', 3.05, -0.75);
    const bordo = maoAte('pedro', -1, PORTA_JOPE.localToWorld(V3(0.85, 1.0, 0.08)));   // [rev 3] a mão esquerda de Pedro empurra o bordo da porta enquanto ela abre
    const CONV = { ...ik(-1, 150, 600), armR: 0.3, bendR: -0.3, palmas: 'e' };
    const poseP = t < 56.3 ? { armR: 0.3, bendR: -0.3, ...misturaPose(SOLTO, bordo, ease(t, 55.65, 55.72)) } : misturaPose({ armR: 0.3, bendR: -0.3, ...bordo }, CONV, ease(t, 56.3, 56.6));
    pessoa('pedro', 3.05, -0.75, { e: fala(t, 55.68, 56.95, 'falaFeliz', 'alegre'), blink: false, look: -0.8, ...poseP }, L);
    [['s1', 0.0, -0.85], ['sold', 0.7, -0.55], ['s2', 1.4, -0.9]].forEach(   // [reconferência] ninguém a menos de 1,0 m da dobradiça: a folha aparece ao lado da mão de Pedro
      ([k, x, z], i) => pessoa(k, x, z, { e: 'alegre', blink: B(t, i + 7), look: 0.8, ...(k === 'sold' ? MAOS : misturaPose(SOLTO, PEITO, ease(t, 56.2, 56.5))) }, L));
  } else if (t < 58.7) {
    // ——— 25 · "e no outro dia parte com eles,": no amanhecer, na estrada da costa; câmera fixa; Pedro e os três atravessam o quadro andando ———
    _cena = '25 parte'; _foco = ['pedro', 's1', 's2', 'sold']; _alt = 0.22; _prot = 'pedro';
    L = ambiente(AMB.alva);
    camAt([EST + 0.4, 1.6, 8.0], [EST + 0.4, 1.1, 0], 46);   // [rev 8] câmera FIXA
    const x = EST + 0.48 + 0.72 * (t - 57.0);   // o grupo atravessa 1,8 m do quadro (todos inteiros do primeiro ao último quadro)
    [['pedro', 0.0, 0.5], ['s1', -0.5, -0.5], ['sold', -1.0, 0.5], ['s2', -1.6, -0.5]].forEach(([k, dx, z], i) =>
      pessoa(k, x + dx, z, { e: 'alegre', blink: B(t, i + 3), look: 1, ...(k === 'sold' ? MAOS : SOLTO), ...passo(t, 7, i) }, L));
  } else if (t < 60.95) {
    // ——— 26 · "acompanhado de mais gente de Jope.": mais aberto; os três irmãos de Jope vão junto, em duas fileiras, todos inteiros ———
    _cena = '26 mais gente'; _foco = ['pedro', 's1', 's2', 'sold', 'j1', 'j2', 'j3']; _alt = 0.15; _prot = 'pedro';
    L = ambiente(AMB.alva, AMB.tarde, 0.3 * ease(t, 58.7, 60.9));
    const cx = EST - 0.07 + 0.75 * (t - 58.7);
    camAt([cx, 1.9, 12.6], [cx, 1.0, 0], 46);   // [rev 9] os sete em fila, os de Jope atrás
    const x = EST + 1.0 + 0.9 * (t - 58.7);
    [['pedro', 0.9, 0.35], ['s1', 0.2, 0.2], ['sold', -0.5, 0.35], ['s2', -1.2, 0.2], ['j1', -2.0, 0.35], ['j2', -2.7, 0.2], ['j3', -3.4, 0.35]].forEach(([k, dx, z], i) =>
      pessoa(k, x + dx, z, { e: 'alegre', blink: B(t, i + 11), look: 1, ...(k === 'sold' ? MAOS : SOLTO), ...passo(t, 6.5, i) }, L));
  } else if (t < 63.95) {
    // ——— 27 · "e fica aquela sensação de que a vida vira num segundo": no caminho, de tarde, close de Pedro parado, olhando para trás (Jope);
    //          em "vira" ele vira o rosto para a frente e sorri ———
    _cena = '27 vira'; _foco = ['pedro']; _alt = 0.45;
    L = ambiente(AMB.tarde);
    camMove(t, 60.95, 63.95, [EST + 6.0, 1.5, 2.9], [EST + 6.0, 1.5, 2.6], [EST + 6.0, 1.18, 0.2], [EST + 6.0, 1.18, 0.2], 40);
    const vira = ease(t, 62.84, 63.2);
    pessoa('pedro', EST + 6.0, 0.2, { e: t < 62.9 ? 'calmo' : 'alegre', blink: false, look: lerp(-0.9, 0.3, vira), ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, 322, 472) }, 1 - vira), ...respira(t, 1) }, L);
  } else if (t < 66.55) {
    // ——— 28 · "quando você percebe que o que parecia 'proibido'": em Cesareia, Pedro diante da porta fechada da casa do centurião (casa de estrangeiro);
    //          ergue a mão para bater e hesita; em "proibido" recolhe a mão ao peito ———
    _cena = '28 proibido'; _foco = ['pedro']; _alt = 0.35;
    L = ambiente(AMB.tarde);
    camAt([RUA - 0.25, 1.45, 2.6], [RUA - 0.25, 1.25, -3.4], 42);
    poe('pedro', RUA - 0.6, -3.5);
    const alvo = paraCartao('pedro', V3(RUA - 0.05, 1.09, -3.82)), ergue = ease(t, 64.3, 64.75), recolhe = ease(t, 65.85, 66.25);   // [rev 10] punho a ~5 cm da folha, na altura do ombro
    const BATE = { armL: 0.3, bendL: -0.3, ...ik(1, alvo[0], alvo[1]) };
    pessoa('pedro', RUA - 0.6, -3.5, { e: t < 64.9 ? 'calmo' : 'confuso', blink: false, look: 0.7, ...misturaPose(misturaPose(SOLTO, BATE, ergue), PEITO, recolhe), lean: 3 * ergue * (1 - recolhe), ...respira(t, 1) }, L);
  } else {
    // ——— 29 · "talvez só fosse desconhecido.": a porta se abre; o centurião sai sorrindo, de palmas abertas; Pedro sorri e os dois se dão as mãos ———
    _cena = '29 desconhecido'; _foco = t < 67.4 ? ['pedro'] : ['pedro', 'cornelio']; _alt = 0.3; _prot = 'pedro';
    L = ambiente(AMB.tarde);
    camMove(t, 66.55, DUR, [RUA - 0.15, 1.45, 2.9], [RUA - 0.15, 1.43, 2.6], [RUA - 0.15, 1.22, -3.4], [RUA - 0.15, 1.22, -3.4], 42);
    PORTA_RUA.rotation.y = 1.4 * ease(t, 66.6, 67.1); PORTA_RUA.updateMatrixWorld(true);
    // [rev 3] Cornélio está no vão desde 66,6 (o cartão logo atrás da face da folha fechada: a folha o esconde e, abrindo para dentro, o revela pelo lado do bordo);
    //          a mão direita dele acompanha o bordo da porta enquanto ela abre; depois ele sai da sombra e vem até Pedro
    const PXp = RUA - 0.6, PZp = -3.3;
    const sai = ease(t, 67.0, 67.55), cz = lerp(-3.91, -3.05, sai), cx = lerp(RUA + 0.05, RUA + 0.35, sai), sombra = 1 - ease(t, 66.8, 67.4);
    poe('pedro', PXp, PZp); poe('cornelio', cx, cz);
    const bordo = maoAte('cornelio', 1, PORTA_RUA.localToWorld(V3(1.05, 1.0, -0.06)));
    const aperto = ease(t, 67.7, 68.15), meio = V3((PXp + cx) / 2, 1.0, (cz + PZp) / 2);
    const mP = paraCartao('pedro', meio), mC = paraCartao('cornelio', meio);
    const baseC = t < 67.1 ? { armL: 0.3, bendL: -0.3, ...bordo } : misturaPose({ armL: 0.3, bendL: -0.3, ...bordo }, PEDE, ease(t, 67.1, 67.4));
    pessoa('cornelio', cx, cz, { e: 'alegre', blink: false, look: -0.8, ...misturaPose(baseC, { ...ik(-1, mC[0] + 15, mC[1]), armR: 0.3, bendR: -0.3 }, aperto), ...(sai > 0.15 && sai < 0.85 ? passo(t, 8) : {}) }, mixc(L, '#3a2a22', 0.85 * sombra));
    pessoa('pedro', PXp, PZp, { e: t < 67.0 ? 'surprised' : 'alegre', blink: false, look: 0.8, ...misturaPose(PEITO, { armL: 0.3, bendL: -0.3, ...ik(1, mP[0] - 15, mP[1]) }, aperto) }, L);
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) { GLOWS.forEach(m => m.visible = false); GLOWS_B.forEach(m => m.visible = false); }
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro(); r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
