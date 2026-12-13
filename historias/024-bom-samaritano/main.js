// 021 · O bom samaritano — estilo Cartoon 3D. Sem texto, letras ou números. Deus não aparece (nem como luz).
// Para todas as idades: o assalto é um empurrão com estrelinhas de tontura; o ferido tem só um hematoma suave e um arranhão, sem sangue.
// Linha do tempo = narração (021_bom-samaritano.mp3); cada evento cai no segundo da palavra dele.
// Lugares: a estrada de Jerusalém a Jericó, entre pedras (x ≈ 0), e a hospedaria ao entardecer (x = 200).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 53.76;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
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
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
// nuvenzinhas brancas e opacas, paradas no céu
for (let i = 0; i < 9; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = i < 5 ? 0 : 200;
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false })), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + (i % 5 - 2) * 45 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#7a8a4a', '#6a7a40', '#8a9a5a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function palmeira(x, z, h, y0 = 0) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor, y0 = 0) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
}

// ——— A ESTRADA (x ≈ 0): de Jerusalém (no alto, ao fundo à esquerda) descendo para Jericó, entre pedras ———
const A = 2.8;                    // onde o viajante é assaltado
const ML = { x: 3.3, z: 0.95 };   // o ferido caído: os pés aqui, a cabeça para a esquerda (x ≈ 1,85)
{
  add(scene, new THREE.Mesh(box(300, 0.06, 200), toon('#ffffff', { map: chaoTx('#d8b984', 40) })), 0, 0.0, -40, 0);
  add(scene, new THREE.Mesh(box(120, 0.07, 3.0), toon('#ffffff', { map: chaoTx('#e6cfa0', 20) })), 0, 0.012, 0, 0);
  for (const s of [-1, 1]) for (let i = 0; i < 60; i++) add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.06 + rnd(i * 7 + s) * 0.07, 0), pedraMat[i % 4]), -40 + i * 1.4 + rnd(i * 3 + s) * 0.8, 0.05, s * (1.55 + rnd(i * 5 + s) * 0.3), 0.012);
  // a estrada vira e sobe ao fundo, à esquerda, até Jerusalém
  const sobe = new THREE.Mesh(box(3.0, 0.07, 60), toon('#ffffff', { map: chaoTx('#e6cfa0', 10) })); sobe.position.set(-26, 0.02, -31); sobe.rotation.y = 0.5; scene.add(sobe);
  // pedras grandes dos dois lados (do lado de cá, só pequenas e longe da lente)
  const FUNDO = [[-12, -4.5, 1.6], [-8, -3.8, 1.1], [-4.5, -4.2, 1.4], [-1.2, -3.6, 0.9], [4.4, -3.1, 1.0], [7.5, -4.6, 1.7], [10.5, -3.6, 1.0], [16.5, -4.0, 1.4], [19.5, -3.4, 1.0], [23, -4.4, 1.6], [27, -3.8, 1.2]];
  FUNDO.forEach(([x, z, r], i) => rocha(x, z, r, i));
  for (const [x, z, r] of [[-9, 3.2, 0.5], [-5.5, 2.6, 0.35], [8.5, 2.6, 0.35], [12.5, 3.0, 0.5], [21.5, 2.7, 0.4], [26, 3.0, 0.5]]) rocha(x, z, r, Math.round(x));
  for (const [x, z, s] of [[-6.8, -2.4, 0.9], [0.4, -3.3, 0.8], [6.2, -3.4, 1.0], [12.0, -2.5, 0.8], [18, -2.3, 0.9], [-2.8, 2.3, 0.6], [6.4, 2.3, 0.6]]) arbusto(x, z, s);
  // a pedra grande de onde saem os ladrões
  rocha(A + 1.9, -3.9, 1.15, 2, 0.95);
  // o paredão de morros secos (o "vale" da estrada)
  for (let i = 0; i < 14; i++) { const x = -60 + i * 9.5, z = -16 - rnd(i * 5) * 8, r = 7 + rnd(i) * 5; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#c8a478', '#bc986c', '#d0ae80'][i % 3])), x, -r * 0.45, z, 0.06).scale.set(1.3, 0.9, 1); }
  for (let i = 0; i < 6; i++) { const x = -30 + i * 14, r = 9 + rnd(i * 4) * 5; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon('#c4a47c')), x, -r * 0.55, 22 + rnd(i) * 6, 0.06).scale.set(1.3, 0.9, 1); }
  // longe, morros azulados
  for (const [x, z, r] of [[-80, -90, 30], [-20, -110, 36], [40, -100, 32], [90, -95, 28]]) add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#c8b498')), x, -r * 0.6, z, 0.0).scale.set(1.8, 1, 1);
  // JERUSALÉM no alto do morro: muralha com torres, casinhas e o templo com teto dourado
  const JX = -40, JZ = -60, JY = 9;
  add(scene, new THREE.Mesh(esfera(22, 28, 14), toon('#c0a070')), JX, JY - 20, JZ, 0.08).scale.set(1.5, 1, 1);
  for (let i = 0; i < 9; i++) { const x = JX - 16 + i * 4, z = JZ + 8 - Math.abs(i - 4) * 0.8; add(scene, new THREE.Mesh(box(4.2, 2.2, 0.8), toon('#e0c89c')), x, JY + 1.1, z, 0.05); }
  for (const dx of [-17, -6, 6, 17]) add(scene, new THREE.Mesh(box(1.8, 3.4, 1.8), toon('#d8bc8c')), JX + dx, JY + 1.7, JZ + 7.5 - Math.abs(dx) * 0.05, 0.05);
  for (let i = 0; i < 16; i++) { const x = JX - 14 + rnd(i * 3) * 28, z = JZ + 4 - rnd(i * 7) * 8, w = 1.8 + rnd(i) * 1.5, h = 1.6 + rnd(i * 5) * 2; casa(x, z, w, h, w, ['#efe4cc', '#e6dcc4', '#f2e8d4'][i % 3], JY); }
  add(scene, new THREE.Mesh(box(6, 4.2, 4), toon('#f4eee0')), JX + 2, JY + 2.1, JZ - 0.5, 0.06);
  add(scene, new THREE.Mesh(box(6.4, 0.6, 4.4), toon('#f2c230', { emissive: new THREE.Color('#5a4010'), emissiveIntensity: 0.3 })), JX + 2, JY + 4.5, JZ - 0.5, 0.05);
  // o poço e a casinha à beira da estrada (onde estão os que "olham torto")
  add(scene, new THREE.Mesh(cil(0.55, 0.6, 0.7, 16), toon('#b8a080')), 14.9, 0.35, -2.4, 0.03);
  add(scene, new THREE.Mesh(cil(0.42, 0.42, 0.05, 16), toon('#4a6a8a')), 14.9, 0.71, -2.4, 0);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.08, 1.2, 0.08), toon('#6a4628')), 14.9 + s * 0.5, 1.2, -2.4, 0.015);
  add(scene, new THREE.Mesh(box(1.2, 0.08, 0.08), toon('#6a4628')), 14.9, 1.8, -2.4, 0.015);
  casa(12.2, -4.6, 3.0, 2.4, 2.4, '#e6d2a8'); palmeira(9.6, -4.4, 3.6);
}

// ——— A HOSPEDARIA (x = 200), ao entardecer ———
const IX = 200;
let LAMP_H;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#d2b07a', 30) })), IX, 0.0, -20, 0);
  const rua = new THREE.Mesh(box(40, 0.07, 2.6), toon('#ffffff', { map: chaoTx('#e2c898', 10) })); rua.position.set(IX - 20, 0.012, 1.2); scene.add(rua);
  const barro = textura('#e2c89a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(9, 3.4, 4), toon('#ffffff', { map: barro })), IX + 0.5, 1.7, -3.4, 0.05);
  add(scene, new THREE.Mesh(box(9.4, 0.25, 4.4), toon('#a8784a')), IX + 0.5, 3.5, -3.4, 0.03);
  add(scene, new THREE.Mesh(box(3.6, 1.2, 3), toon('#ffffff', { map: barro })), IX - 2.2, 4.2, -3.6, 0.04);
  for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(cil(0.07, 0.07, 0.5, 6), toon('#6a4628')), IX - 3.3 + i * 1.1, 3.25, -1.3, 0.012).rotation.x = Math.PI / 2;
  // a porta em arco, com luz quente lá dentro
  const porta = new THREE.Shape(); porta.moveTo(-0.65, 0); porta.lineTo(-0.65, 1.6); porta.absarc(0, 1.6, 0.65, Math.PI, 0, true); porta.lineTo(0.65, 0); porta.closePath();
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta), new THREE.MeshBasicMaterial({ color: '#7a4a24' })), IX, 0.01, -1.38, 0);
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta).scale(0.8, 0.88, 1), new THREE.MeshBasicMaterial({ color: '#c8843a' })), IX, 0.01, -1.37, 0);
  // janelinhas acesas
  for (const dx of [-2.8, 2.9]) { add(scene, new THREE.Mesh(box(0.8, 0.7, 0.06), new THREE.MeshBasicMaterial({ color: '#ffc870' })), IX + dx, 2.0, -1.38, 0.02); add(scene, new THREE.Mesh(box(0.06, 0.7, 0.08), toon('#5a3a22')), IX + dx, 2.0, -1.35, 0); }
  // lampião ao lado da porta
  add(scene, new THREE.Mesh(box(0.06, 0.06, 0.4), toon('#3a2a20')), IX + 0.95, 2.35, -1.2, 0);
  add(scene, new THREE.Mesh(box(0.2, 0.26, 0.2), new THREE.MeshBasicMaterial({ color: '#ffd27a' })), IX + 0.95, 2.15, -1.0, 0.015);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.14, 4), toon('#3a2a20')), IX + 0.95, 2.35, -1.0, 0.012).rotation.y = Math.PI / 4;
  add(scene, new THREE.Mesh(box(0.24, 0.05, 0.24), toon('#3a2a20')), IX + 0.95, 2.01, -1.0, 0.01);
  LAMP_H = new THREE.PointLight('#ffb860', 0, 7, 1.4); LAMP_H.position.set(IX + 0.95, 2.0, -0.6); scene.add(LAMP_H);
  // banco de madeira junto à parede, à direita da porta; cocho e jarros
  add(scene, new THREE.Mesh(box(1.7, 0.1, 0.5), toon('#8a5a30')), IX + 1.95, 0.42, -0.95, 0.02);
  for (const dx of [-0.7, 0.7]) add(scene, new THREE.Mesh(box(0.1, 0.42, 0.42), toon('#6a4022')), IX + 1.95 + dx, 0.21, -0.95, 0.015);
  add(scene, new THREE.Mesh(box(1.4, 0.45, 0.5), toon('#7a5232')), IX - 2.6, 0.23, -0.9, 0.02);
  for (const [dx, c] of [[3.6, '#c8683a'], [4.0, '#b85a30']]) add(scene, new THREE.Mesh(esfera(0.26, 14, 10), toon(c)), IX + dx, 0.3, -1.0, 0.02).scale.y = 1.25;
  palmeira(IX - 5.2, -2.0, 4.4); palmeira(IX + 5.6, -2.4, 4.0);
  for (const [x, z, r] of [[-30, -40, 12], [0, -48, 15], [30, -42, 12], [-55, -30, 10], [55, -32, 11]]) add(scene, new THREE.Mesh(esfera(r, 18, 10), toon('#b8906a')), IX + x, -r * 0.55, z, 0.06).scale.set(1.6, 1, 1);
  for (const [x, z, r] of [[-4.5, 2.8, 0.35], [4.8, 3.0, 0.4], [-7, -1.5, 0.6]]) rocha(IX + x, z, r, 1);
}
const GLOWS = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 196, 110))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }

// ——— o burrinho do samaritano (3D toon, de frente para +x) ———
function animal() {
  const G = new THREE.Group(); scene.add(G);
  const T = { rx: 0.62, ry: 0.32, rz: 0.29, legH: 0.6, legR: 0.08, cor: '#8e8a96', claro: '#e2dee6', escuro: '#4a4452' };
  const cor = toon(T.cor), claro = toon(T.claro), escuro = toon(T.escuro);
  const by = T.legH + T.ry * 0.75;
  const corpo = new THREE.Group(); corpo.position.y = by; G.add(corpo);
  add(corpo, new THREE.Mesh(esfera(1, 22, 14), cor), 0, 0, 0, 0.04).scale.set(T.rx, T.ry, T.rz);
  add(corpo, new THREE.Mesh(esfera(1, 18, 10), claro), 0, -T.ry * 0.35, 0, 0).scale.set(T.rx * 0.85, T.ry * 0.7, T.rz * 0.92);
  // manta vermelha e alforjes no lombo (do samaritano)
  add(corpo, new THREE.Mesh(box(0.62, 0.05, 0.64), toon('#c0402a')), -0.02, T.ry * 0.92, 0, 0.02);
  add(corpo, new THREE.Mesh(box(0.66, 0.06, 0.66), toon('#f2c230')), -0.02, T.ry * 0.86, 0, 0.0).scale.set(1, 1, 1.02);
  for (const s of [-1, 1]) add(corpo, new THREE.Mesh(box(0.3, 0.3, 0.1), toon('#9a6a3a')), -0.18, 0.02, s * 0.33, 0.02);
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
    add(Hd, new THREE.Mesh(esfera(r * 0.6, 10, 8), new THREE.MeshBasicMaterial({ color: INK })), x + r * 0.35, y, z + Math.sign(z) * r * 0.45, 0);
    add(Hd, new THREE.Mesh(esfera(r * 0.2, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), x + r * 0.55, y + r * 0.25, z + Math.sign(z) * r * 0.7, 0); };
  const pes = add(Hd, new THREE.Mesh(cil(0.14, 0.18, 0.62, 10), cor), 0.12, 0.22, 0, 0.025); pes.rotation.z = -0.6;
  add(Hd, new THREE.Mesh(box(0.5, 0.1, 0.06), escuro), 0.1, 0.42, 0, 0).rotation.z = -0.6;
  add(Hd, new THREE.Mesh(esfera(1, 16, 12), cor), 0.38, 0.5, 0, 0.03).scale.set(0.3, 0.2, 0.18);
  add(Hd, new THREE.Mesh(esfera(1, 14, 10), claro), 0.62, 0.43, 0, 0.025).scale.set(0.16, 0.14, 0.15);
  for (const s of [-1, 1]) { const o = add(Hd, new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.42, 8), cor), 0.3, 0.84, s * 0.1, 0.02); o.rotation.set(s * 0.35, 0, 0.25); o.scale.z = 0.6;
    const oi = add(Hd, new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.3, 6), escuro), 0.315, 0.82, s * 0.12, 0); oi.rotation.set(s * 0.35, 0, 0.25); }
  for (const s of [-1, 1]) olho(0.42, 0.58, s * 0.14, 0.055);
  const focinho = new THREE.Object3D(); focinho.position.set(0.66, 0.4, 0); Hd.add(focinho);
  return { G, H: Hd, pernas, rabo, corpo, focinho };
}
function bicho(a, x, z, ry, t, q = {}) {
  const { walk = null, cab = 0 } = q;
  a.G.visible = true; a.G.position.set(x, 0, z); a.G.rotation.set(0, ry, 0);
  a.pernas.forEach(({ p, fase }) => p.rotation.z = walk === null ? 0 : Math.sin(walk + fase) * 0.45);
  a.corpo.position.y = 0.6 + 0.32 * 0.75 + (walk === null ? 0 : Math.abs(Math.sin(walk)) * 0.02);
  a.H.rotation.set(0, 0, -0.75 * cab + (walk === null ? Math.sin(t * 1.3 + x) * 0.04 : Math.sin(walk * 2) * 0.05));
  a.rabo.rotation.x = Math.sin(t * 2.2 + x) * 0.3;
  a.G.updateMatrixWorld(true);
}
const BURRO = animal();
const CORDA = new THREE.Mesh(cil(0.014, 0.014, 1, 5), toon('#c8a060')); scene.add(CORDA);
function corda(a, b) { const d = b.clone().sub(a); CORDA.visible = true; CORDA.position.copy(a).add(b).multiplyScalar(0.5); CORDA.scale.set(1, d.length(), 1); CORDA.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); }
const focinho = () => BURRO.focinho.getWorldPosition(new THREE.Vector3());

// ——— personagens ———
const VIAJ = { pele: '#d9a87e', manto: '#efe4c8', faixa: '#8a5a2a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' };
const ELENCO = {
  viajante: { ...VIAJ, capa: '#3a6ac0' },               // com o manto azul e a bolsinha
  ferido: { ...VIAJ },                                    // o mesmo homem, sem o manto
  l1: { pele: '#b98a62', manto: '#4a4250', faixa: '#2a2228', cabelo: '#1a1416', estilo: 'curto', barba: '#1a1416', capuz: '#3a3240' },
  l2: { pele: '#c99a72', manto: '#5a4a3a', faixa: '#2a2228', cabelo: '#2a1d16', estilo: 'curto', capuz: '#4a3c2e' },
  sacerdote: { pele: '#e2b98f', manto: '#fbfaf4', barra: '#e8b830', faixa: '#e8b830', cabelo: '#9a9690', estilo: 'curto', barba: '#c8c4bc', turbante: '#ffffff', turbante2: '#e8b830', turbanteAlto: true },
  levita: { pele: '#d9a87e', manto: '#8a6ab0', barra: '#f2e6c8', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', capuz: '#5a4a8a' },
  sam: { pele: '#b07a50', manto: '#2a8a6a', barra: '#f2c230', faixa: '#c0402a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#e8902a', turbante2: '#c0402a', alforje: true },
  hosp: { pele: '#e2b98f', manto: '#b07a4a', faixa: '#f2e6c8', barra: '#7a4a2a', cabelo: '#6b4a30', estilo: 'careca', barba: '#8a6a4a' },
  v1: { pele: '#c99a72', manto: '#c0703a', barra: '#5a3a22', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#e6d3b0', turbante2: '#8a6a3a' },
  v2: { pele: '#e2b48c', manto: '#a83a5a', barra: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#d8a040', cilios: true },
};
const HD = { viajante: 2, ferido: 2, sam: 2, sacerdote: 1.6, levita: 1.6, hosp: 1.6 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.3, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q, roll: 0 };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
function pessoa(k, x, z, p, luzc, y = 0, roll = 0) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.roll = roll;
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
// mundo → desenho do cartão (u, v) e de volta (cartões em pé, de frente para a câmera)
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / 0.002, 1000 - (Wp.y - m.position.y) / 0.002]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), r = (u - 300) * 0.002; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const RUN = { armL: 1.0, bendL: -1.4, armR: 1.0, bendR: -1.4 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const PEITO = { ...ik(1, 318, 560) };           // mão direita no peito
const PEITO_S = { ...ik(1, 318, 710, 150) };    // idem, sentado
// mão (u, v) de um cartão até um ponto do mundo
const maoAte = (k, side, Wp, dy = 0) => { const [u, v] = paraCartao(k, Wp); return ik(side, u, v, dy); };

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); }
function camMove(t, a, b, p0, p1, l0, l1, fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }

const AMB = {
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0' },
  tarde: { top: '#5a64b8', hor: '#f6a878', hs: '#ffd8b4', hg: '#6a4a48', hi: 2.1, kc: '#ffb070', ki: 1.8, luz: '#ffe8d4', fog: '#e8b898' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki; scene.fog.color.set(a.fog);
  return a.luz;
}

// trajetos simples: lista de [t, x, z]; interpolação suave entre pontos
function rota(t, K) {
  if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], anda: false };
  for (let i = 0; i < K.length - 1; i++) { const [a, x0, z0] = K[i], [b, x1, z1] = K[i + 1]; if (t < b) { const k = (t - a) / (b - a), kk = sm(k); const anda = Math.hypot(x1 - x0, z1 - z0) > 0.05; return { x: lerp(x0, x1, anda ? lerp(k, kk, 0.35) : kk), z: lerp(z0, z1, anda ? lerp(k, kk, 0.35) : kk), anda }; } }
  const e = K[K.length - 1]; return { x: e[1], z: e[2], anda: false };
}
// o viajante a caminho (0 → 6,24 s): anda para a direita e, em "do nada", para
const xv = t => lerp(-2.4, A, ease(t, 0, 6.0) * 0.4 + clamp(t / 6.0) * 0.6);
// sacerdote e levita: entram pela esquerda, param ao ver o ferido, atravessam para o outro lado e seguem
// o sacerdote: depois de ver, faz um arco largo pelo outro lado da estrada (para trás, contorna e segue)
const SAC = [[11.84, 5.3, 0.7], [13.2, 4.0, 0.7], [16.04, 4.0, 0.7], [16.6, 4.1, -0.6], [17.2, 3.6, -2.4], [18.3, 2.2, -2.7], [19.28, 0.2, -2.6]];   // entra pela direita na faixa do ferido, olha, e contorna pela outra margem
const LEV = [[19.28, 0.75, -0.05], [21.55, 1.15, -0.05], [22.44, 1.15, -0.05], [23.3, 1.9, -2.1], [26.6, 6.3, -2.15]];
// o samaritano (anda para a esquerda, vindo de Jericó), puxando o burrinho
const SAM = [[26.56, 19.2, 0.3], [28.96, 16.6, 0.3], [28.961, 16.25, 0.45], [31.48, 15.1, 0.45], [31.481, 4.0, 0.4], [32.32, 3.65, 0.4], [32.96, 3.65, 0.4], [33.75, 2.55, 0.3]];

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.roll = 0; c.m.renderOrder = 0; }
  BURRO.G.visible = false; CORDA.visible = false; GLOWS.forEach(m => m.visible = false); _gi = 0; LAMP_H.intensity = 0;
  const naHosp = t >= 37.3;
  const L = ambiente(naHosp ? AMB.tarde : AMB.dia);
  scene.fog.near = 60; scene.fog.far = 260;
  const chave = (t >= 6.24 && t < 11.84) || (t >= 13.3 && t < 14.4) || (t >= 21.5 && t < 22.5) || (t >= 32.2 && t < 35.2) || t >= 37.3;   // na hospedaria, ninguém pisca
  const B = s => !chave && blinkAt(t, s);
  const FER_Y = 0.3;   // altura do cartão deitado (as costas encostam no chão)
  const feridoDeitado = (p) => pessoa('ferido', ML.x, ML.z, { semSombra: true, ...SOLTO, armL: 0.25, bendL: -0.2, ...p }, L, FER_Y, Math.PI / 2);

  if (t < 6.24) {
    // ——— 1 · "essa é uma das melhores": a estrada descendo de Jerusalém, entre pedras; a câmera chega no viajante ———
    // ——— 2 · "um cara tava indo pela estrada": anda feliz, com o manto azul e a bolsinha; "do nada": para, desconfiado ———
    const x = xv(t), para = t >= 5.76;
    if (t < 3.0) camMove(t, 0, 3.0, [x + 2.5, 3.0, 11], [x + 0.4, 1.7, 5.4], [x - 5, 2.2, -16], [x + 0.3, 1.2, 0], 48);
    else camAt([x + 0.35, 1.55, 4.7], [x + 0.35, 1.15, 0], 46);
    pessoa('viajante', x, 0.2, para ? { e: 'confuso', blink: false, look: 0.9, ...SOLTO, bolsaCinto: true } : { e: 'happy', blink: B(1), look: 0.6, armL: 0.35, bendL: -0.3, armR: 0.3, bendR: -0.3, ...passo(t, 7), bolsaCinto: true }, L);
  } else if (t < 8.24) {
    // ——— 3 · "foi assaltado": os dois ladrões pulam de trás da pedra; um agarra a bolsinha, o outro o manto
    //       "espancado": um empurrão — ele cambaleia, tonto (estrelinhas); eles ficam com a bolsa e o manto ———
    camAt([A - 0.1, 1.5, 6.4], [A - 0.1, 1.1, 0], 46);
    const pula = ease(t, 6.24, 6.42), emp = t >= 7.4, k = ease(t, 7.4, 7.62);
    const x1 = lerp(A + 1.35, A + 0.78, pula), x2 = lerp(A - 1.35, A - 0.8, pula), y1 = Math.sin(Math.PI * pula) * 0.18;
    // o viajante
    const vx = A - 0.25 * k, lean = emp ? -10 * k + Math.sin((t - 7.4) * 10) * 3 * (1 - ease(t, 7.6, 8.2)) : 0;
    const PV = emp ? { e: 'tonto', blink: false, look: 0, lean, ...ABRE, estrelas: t * 0.9 }
      : { e: 'medo', blink: false, look: 0.6, armL: 0.9, bendL: -0.5, armR: 0.6, bendR: -1.2, bolsaCinto: true };
    pessoa(emp ? 'ferido' : 'viajante', vx, 0.2, PV, L);
    // ladrão 1 (direita, na frente): a mão esquerda na bolsinha; depois foge com ela
    const bolsaW = doCartao(emp ? 'ferido' : 'viajante', 392, 676);
    cards.l1.m.position.set(x1, y1, 0.42); cards.l2.m.position.set(x2, y1, 0.38);
    const empurra = t >= 7.4 && t < 7.75, peitoV = doCartao(emp ? 'ferido' : 'viajante', 360, 560);
    pessoa('l1', x1, 0.42, { e: 'angry', blink: false, look: -0.8, ...(emp ? { armR: 1.0, bendR: -1.2, bolsa: 'd' } : { armR: 0.5, bendR: -0.6 }),
      ...(empurra ? { ...maoAte('l1', -1, peitoV), lean: -6 } : emp ? { armL: 0.5, bendL: -0.6, lean: 4 } : t >= 6.4 ? maoAte('l1', -1, bolsaW) : { armL: 1.6, bendL: -0.3 }) }, L, y1);
    // ladrão 2 (esquerda, na frente): puxa o manto pelo ombro; depois fica com ele dobrado nos braços
    if (!emp) { const omb = doCartao('viajante', 222, 432); pessoa('l2', x2, 0.38, { e: 'angry', blink: false, look: 0.8, armL: 0.5, bendL: -0.6, ...(t >= 6.4 ? maoAte('l2', 1, omb) : { armR: 1.6, bendR: -0.3 }) }, L, y1); }
    else pessoa('l2', x2 - 0.15 * k, 0.38, { e: 'angry', blink: false, look: 0.8, armL: 0.7, bendL: -1.3, armR: 0.7, bendR: -1.3, tunica: true, tunicaCores: ['#3a6ac0', '#2f5aa8'], lean: -5 * k }, L);
  } else if (t < 11.84) {
    // ——— 4 · "largado quase morto no chão, sozinho mesmo": caído na beira da estrada; os ladrões fogem; a câmera sobe ———
    if (t < 10.3) camAt([ML.x - 0.75, 1.3, 6.0], [ML.x - 0.75, 0.75, 0.2], 46);
    else camMove(t, 10.3, 11.84, [ML.x - 0.75, 1.3, 6.0], [ML.x - 0.75, 5.2, 11.5], [ML.x - 0.75, 0.75, 0.2], [ML.x - 0.75, 0.3, -0.6], 48);
    feridoDeitado({ e: t < 9.9 ? 'tonto' : 'sleep', blink: false, look: 0, machucado: ease(t, 8.24, 8.6), estrelas: t < 10.4 ? t * 0.9 : undefined });
    if (t < 10.0) { // fogem para a direita, ao fundo, com a bolsa e o manto
      const f = (t - 8.24) * 2.2;
      pessoa('l1', ML.x - 0.6 + f, -1.9 - f * 0.8, { e: 'angry', blink: false, look: 1, bolsa: 'd', armL: 1.0, bendL: -1.4, armR: 1.0, bendR: -0.8, walk: t * 17, bob: -Math.abs(Math.sin(t * 17)) * 0.03, lean: 10 }, L);
      pessoa('l2', ML.x - 1.3 + f, -2.3 - f * 0.8, { e: 'angry', blink: false, look: 1, tunica: true, tunicaCores: ['#3a6ac0', '#2f5aa8'], armL: 0.7, bendL: -1.3, armR: 0.7, bendR: -1.3, walk: t * 17 + 1.5, bob: -Math.abs(Math.sin(t * 17 + 1.5)) * 0.03, lean: 10 }, L);
    }
  } else if (t < 19.28) {
    // ——— 5 · "passa um sacerdote, vê a cena": entra, para e olha o ferido ———
    // ——— 6 · "e simplesmente atravessa pro outro lado, como se não fosse com ele": vai para a beira de lá, de nariz empinado ———
    const s = rota(t, SAC), viu = t >= 13.36, atravessa = t >= 16.04;
    camAt([3.2, 5.2, 7.4], [3.2, 0.3, -0.9], 48);   // plano alto e fixo, de lado da estrada: o ferido à esquerda, o arco inteiro no quadro
    const ps = !viu ? { e: 'neutral', blink: B(3), look: 0.4, ...SOLTO, ...passo(t, 6) }
      : t < 16.04 ? { e: t < 14.2 ? 'surprised' : 'confuso', blink: false, look: -1, ...(t < 14.2 ? SOLTO : ik(1, 340, 380)), armL: 0.3, bendL: -0.3 }
      : { e: 'disfarca', blink: false, look: 1, ...(atravessa ? passo(t, 9) : {}), armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75, lean: atravessa ? -4 : 0 };
    pessoa('sacerdote', s.x, s.z, ps, L);
    feridoDeitado({ e: t >= 12.6 ? 'sad' : 'sleep', blink: false, look: 0, machucado: 1 });
  } else if (t < 23.04) {
    // ——— 7 · "depois vem um levita e faz igual, olha e segue": mesma coisa; olha (para) e vai para o outro lado ———
    const s = rota(t, LEV), olha = t >= 21.6, segue = t >= 22.44;
    if (t >= 21.6 && t < 22.44) camAt([1.75, 1.3, 5.6], [1.75, 0.9, 0], 42);   // "olha": mais perto
    else camMove(t, 22.3, 23.04, [2.1, 1.4, 7.0], [2.6, 1.6, 7.8], [2.1, 0.95, 0], [2.6, 0.9, -0.8], 44);
    const pl = !olha ? { e: 'neutral', blink: B(4), look: 0.4, armL: 0.3, bendL: -0.3, ...ik(1, 420, 640), pergaminho: 1, ...passo(t, 6) }
      : !segue ? { e: 'surprised', blink: false, look: 1, armL: 0.3, bendL: -0.3, ...ik(1, 420, 640), pergaminho: 1 }
      : { e: 'disfarca', blink: false, look: -0.4, armL: 0.3, bendL: -0.3, ...ik(1, 420, 640), pergaminho: 1, ...passo(t, 6) };
    pessoa('levita', s.x, s.z, pl, L);
    feridoDeitado({ e: 'sad', blink: false, look: 0, machucado: 1 });
  } else if (t < 26.56) {
    // ——— 8 · "e eu fico tipo: não, para, sério isso?": perto do ferido, triste, com uma lágrima; os dois indo embora lá atrás ———
    camMove(t, 23.04, 26.56, [2.12, 0.95, 3.6], [2.12, 0.92, 3.35], [2.12, 0.5, 0.9], [2.12, 0.5, 0.9], 40);
    feridoDeitado({ e: 'sad', blink: false, look: 0, machucado: 1, lagrima: ease(t, 23.6, 24.2) });
  } else if (t < 31.48) {
    // ——— 9 · "aí entra um samaritano": roupa verde, turbante laranja, puxando o burrinho (vem de Jericó, da direita) ———
    // ——— 10 · "quem todo mundo costumava olhar torto": dois do lugar, junto ao poço, olham feio e apontam; ele segue ———
    const s = rota(t, SAM), torto = t >= 28.96;
    if (!torto) camAt([s.x + 0.55, 1.5, 6.2], [s.x + 0.55, 1.1, 0], 46);
    else camAt([14.95, 1.65, 7.6], [14.95, 1.05, -0.6], 46);
    pessoa('sam', s.x, s.z, { e: torto && t >= 29.6 ? 'sad' : 'happy', blink: B(6), look: torto && t >= 29.4 ? 0.6 : -0.5, armL: 0.3, bendL: -0.3, armR: 1.05, bendR: -0.4, ...passo(t, 7) }, L);
    bicho(BURRO, s.x + 1.62, s.z - 0.2, Math.PI, t, { walk: t * 7, cab: 0.15 });
    corda(doCartao('sam', 386 + Math.sin(1.05) * 120 + Math.sin(0.65) * 120, 455 + Math.cos(1.05) * 120 + Math.cos(0.65) * 120), focinho());
    if (torto) {
      const ap = ease(t, 29.28, 29.6);
      pessoa('v1', 13.55, -1.0, { e: 'angry', blink: false, look: 1, armL: 0.3, bendL: -0.3, armR: lerp(0.3, 1.75, ap), bendR: lerp(-0.3, -0.05, ap) }, L);
      pessoa('v2', 14.35, -1.3, { e: 'angry', blink: false, look: 1, ...MAOS, lean: 4 }, L);
    }
  } else if (t < 33.96) {
    // ——— 11 · "e ele para, chega perto": vê o ferido, para (com dó), solta a corda e vai até ele ———
    camAt([2.85, 1.45, 6.8], [2.85, 0.8, 0], 44);
    const s = rota(t, SAM), viu = t >= 32.32, chegou = t >= 33.75;
    const pp = !viu ? { e: 'neutral', blink: B(6), look: -0.6, armL: 0.3, bendL: -0.3, armR: 1.05, bendR: -0.4, ...passo(t, 7) }
      : t < 32.96 ? { e: 'sad', blink: false, look: -1, armL: 0.3, bendL: -0.3, armR: 1.05, bendR: -0.4 }
      : !chegou ? { e: 'sad', blink: false, look: -1, armL: 0.9, bendL: -0.6, armR: 0.5, bendR: -0.4, ...passo(t, 8) }
      : { e: 'sad', blink: false, look: -1, ajoelhado: true, armL: 1.0, bendL: -0.6, armR: 0.8, bendR: -0.8 };
    pessoa('sam', s.x, s.z, pp, L);
    bicho(BURRO, 5.95, 0.2, Math.PI, t, { walk: t < 32.32 ? t * 7 : null, cab: 0.3 });
    if (t < 32.96) corda(doCartao('sam', 386 + Math.sin(1.05) * 120 + Math.sin(0.65) * 120, 455 + Math.cos(1.05) * 120 + Math.cos(0.65) * 120), focinho());
    feridoDeitado({ e: t >= 33.0 ? 'surprised' : 'sad', blink: false, look: 0, machucado: 1 });
  } else if (t < 35.2) {
    // ——— 12 · "trata as feridas": derrama o óleo do frasquinho e enfaixa a cabeça ———
    camAt([2.2, 1.2, 4.4], [2.2, 0.65, 0.4], 42);
    const enfaixa = t >= 34.5;
    const sx = 2.01, sz = 0.3;
    cards.sam.m.position.set(sx, 0, sz); cam.updateMatrixWorld();
    let ps;
    if (!enfaixa) { // braço direito erguido sobre o peito do ferido; o frasco vira e o óleo escorre até ele
      const inc = lerp(0.2, 1.9, ease(t, 33.96, 34.12));
      ps = { e: 'focus', blink: false, look: 0.6, ajoelhado: true, armR: 2.0, bendR: 0.2, armL: 0.9, bendL: -1.0, frasco: inc, oleo: ease(t, 34.06, 34.16), oleoY: 1000 - 0.64 / 0.002 - 210, fase: t }; }
    else { const cab = V3(1.78, 0.55, ML.z); const [u, v] = paraCartao('sam', cab);
      const gira = Math.sin((t - 34.5) * 11) * 30;
      ps = { e: 'focus', blink: false, look: -0.4, ajoelhado: true, ...ik(-1, u + gira, v - 60, 210), ...ik(1, u + 150, v - 40, 210), rolo: 'e', roloAte: [u + 60, v + 30] }; }
    pessoa('sam', sx, sz, ps, L);
    feridoDeitado({ e: 'sad', blink: false, look: 0, machucado: 1, curativo: ease(t, 34.55, 35.1) });
  } else if (t < 37.3) {
    // ——— 13 · "coloca a pessoa no próprio animal": sentado no burrinho, com o samaritano segurando ———
    const xb = 3.2;
    bicho(BURRO, xb, 0, Math.PI, t, { cab: 0.15 });
    if (t < 36.3) { // primeiro ~1 s: ele sobe, empurrado pelas costas, com as mãos no lombo do burrinho
      camAt([xb + 0.25, 1.5, 6.0], [xb + 0.25, 1.1, 0], 44);
      const sobe = ease(t, 35.5, 36.2), fy = 0.32 * sobe;
      pessoa('ferido', xb + 0.05, lerp(0.72, 0.42, sobe), { e: 'tired', blink: false, look: 0.6, armL: 1.25, bendL: -0.9, armR: 1.1, bendR: -1.0, lean: 6 - 4 * sobe, machucado: 1, curativo: 1, walk: 1.2 * sobe, semSombra: sobe > 0.1 }, L, fy);
      cards.sam.m.position.set(xb + 0.72, 0, 0.55);
      const a = doCartao('ferido', 410, 640), b = doCartao('ferido', 400, 470);
      pessoa('sam', xb + 0.72, 0.55, { e: 'focus', blink: false, look: -0.8, ...maoAte('sam', -1, a), ...maoAte('sam', 1, b), lean: -4 }, L);
    } else {
    camAt([xb + 0.2, 1.55, 5.6], [xb + 0.2, 1.15, 0], 44);
    pessoa('ferido', xb + 0.1, 0.35, { e: t < 36.2 ? 'tired' : 'happy', blink: false, look: 0.8, sentado: true, ...SOLTO, armL: 0.4, bendL: -1.1, armR: 0.5, bendR: -1.4, machucado: 1, curativo: 1 }, L, 0.62);
    // o samaritano ao lado: as duas mãos nas costas e no braço dele
    cards.sam.m.position.set(xb + 0.85, 0, 0.55);
    const a = doCartao('ferido', 440, 640), b = doCartao('ferido', 430, 470);
    pessoa('sam', xb + 0.85, 0.55, { e: t < 36.2 ? 'focus' : 'happy', blink: false, look: -0.8, ...maoAte('sam', -1, a), ...maoAte('sam', 1, b) }, L);
    }
  } else if (t < 40.16) {
    // ——— 14 · "e leva pra um lugar seguro": chegam à hospedaria ao entardecer; "e o mais doido?": o dono aparece na porta ———
    LAMP_H.intensity = 3; glow(IX + 0.95, 2.15, -0.95, 0.7, 0.35);
    camMove(t, 37.3, 38.9, [IX - 1.9, 1.6, 11.5], [IX - 2.15, 1.5, 7.2], [IX - 1.7, 1.5, -1], [IX - 2.15, 1.15, -0.3], 54);   // push-in até o samaritano e o burrinho
    const xb = lerp(IX - 3.6, IX - 2.95, ease(t, 37.3, 39.4) * 0.5 + clamp((t - 37.3) / 2.1) * 0.5), anda = t < 39.3;
    bicho(BURRO, xb, 0.9, 0, t, { walk: anda ? t * 7 : null, cab: 0.15 });
    pessoa('ferido', xb - 0.08, 1.25, { e: 'tired', blink: B(2), look: 0.4, sentado: true, ...SOLTO, armL: 0.4, bendL: -1.1, armR: 0.4, bendR: -1.1, machucado: 1, curativo: 1 }, L, 0.62 + (anda ? Math.abs(Math.sin(t * 7)) * 0.02 : 0));
    const xs = xb + 1.6;
    pessoa('sam', xs, 1.05, { e: 'happy', blink: B(6), look: 0.6, armL: 1.05, bendL: -0.4, armR: 0.3, bendR: -0.3, ...(anda ? passo(t, 7, 1) : {}) }, L);
    corda(doCartao('sam', 214 - Math.sin(1.05) * 120 - Math.sin(0.65) * 120, 455 + Math.cos(1.05) * 120 + Math.cos(0.65) * 120), focinho());
    const sai = ease(t, 39.36, 39.95);
    pessoa('hosp', lerp(IX + 0.05, IX - 0.52, sai), lerp(-1.25, 0.3, sai), { e: t >= 39.36 ? 'surprised' : 'neutral', blink: B(7), look: -0.7, ...(t >= 39.5 ? { armL: 1.6, bendL: -0.3, armR: 0.3, bendR: -0.3 } : SOLTO) }, L);
  } else if (t < 42.08) {
    // ——— 15 · "ele ainda paga pro dono da hospedaria": as moedas passam de mão em mão ———
    LAMP_H.intensity = 3; glow(IX + 0.95, 2.15, -0.95, 0.7, 0.35);
    camAt([IX + 0.05, 1.5, 5.4], [IX + 0.05, 1.2, 0], 40);
    const xs = IX - 0.62, xh = IX + 0.62;
    cards.sam.m.position.set(xs, 0, 0.1); cards.hosp.m.position.set(xh, 0, -0.1);
    const meio = V3(IX + 0.02, 1.08, 0.0);
    const estende = ease(t, 40.5, 40.75), pega = t >= 41.15, recua = ease(t, 41.3, 41.6);
    const mS = estende < 1 ? doCartao('sam', lerp(430, 400, 0), lerp(640, 600, 0)).lerp(meio, estende) : meio.clone().lerp(doCartao('sam', 420, 640), recua);
    const mH = t < 40.85 ? doCartao('hosp', 200, 640) : doCartao('hosp', 200, 640).lerp(meio.clone().add(V3(0.04, -0.03, 0)), ease(t, 40.85, 41.1) * (1 - 0.0 * recua));
    pessoa('sam', xs, 0.1, { e: talk(t, 40.2, 40.9) ? 'talk' : 'happy', blink: false, look: 0.9, armL: 0.3, bendL: -0.3, ...maoAte('sam', 1, mS), moedas: pega ? undefined : 'd', bolsaCinto: false }, L);
    pessoa('hosp', xh, -0.1, { e: pega ? 'happy' : 'surprised', blink: false, look: -0.9, armR: 0.3, bendR: -0.3, ...maoAte('hosp', -1, mH), moedas: pega ? 'e' : undefined }, L);
  } else if (t < 43.16) {
    // ——— 16 · "cuidar de tudo": o dono põe a mão no ombro do ferido, sentado no banco, e assente ———
    LAMP_H.intensity = 3; glow(IX + 0.95, 2.15, -0.95, 0.7, 0.35);
    camAt([IX + 1.55, 1.35, 4.4], [IX + 1.55, 1.0, -0.6], 42);
    pessoa('ferido', IX + 1.3, -0.45, { e: 'happy', blink: false, look: 0.7, sentado: true, ...SOLTO, armL: 0.4, bendL: -1.1, armR: 0.4, bendR: -1.1, machucado: 0.7, curativo: 1 }, L);
    pessoa('hosp', IX + 2.05, -0.7, { e: 'happy', blink: false, look: -0.8, armR: 0.3, bendR: -0.3, aceno: Math.max(0, Math.sin((t - 42.3) * 8)) * 12 }, L);
    pessoa('hosp', IX + 2.05, -0.7, { e: 'happy', blink: false, look: -0.8, armR: 0.3, bendR: -0.3, ...maoAte('hosp', -1, doCartao('ferido', 420, 590)), aceno: Math.max(0, Math.sin((t - 42.3) * 8)) * 12 }, L);
  } else if (t < 46.64) {
    // ——— 17 · "e diz que, se gastar mais, ele volta e acerta": mãos abertas; aponta a estrada ("volta"); mão no peito ("acerta"); o dono assente ———
    LAMP_H.intensity = 3; glow(IX + 0.95, 2.15, -0.95, 0.7, 0.35);
    camAt([IX - 0.35, 1.5, 5.7], [IX - 0.35, 1.2, 0], 40);
    const fala = talk(t, 43.3, 44.6) || talk(t, 44.96, 45.95);
    let pa;
    if (t < 43.9) pa = { ...SOLTO };
    else if (t < 45.2) pa = { ...ABRE };
    else if (t < 45.6) pa = { armL: lerp(0.3, 1.75, ease(t, 45.2, 45.35)), bendL: -0.05, armR: 0.3, bendR: -0.3 };
    else pa = { ...PEITO, armL: 0.3, bendL: -0.3 };
    pessoa('sam', IX - 0.6, 0.2, { e: fala ? 'talk' : 'neutral', blink: B(6), look: t >= 45.2 && t < 45.6 ? -0.8 : 0.9, ...pa }, L);
    pessoa('hosp', IX + 0.42, -0.15, { e: 'neutral', blink: B(7), look: -0.9, armL: 0.35, bendL: -1.2, armR: 0.35, bendR: -1.2, moedas: 'e', aceno: t >= 45.6 ? Math.max(0, Math.sin((t - 45.6) * 8)) * 12 : 0 }, L);
  } else if (t < 49.76) {
    // ——— 18 · "juro, tem coisa que desmonta a gente por dentro": o ferido, comovido, mão no peito, olhando o samaritano ———
    LAMP_H.intensity = 3;
    camMove(t, 46.64, 49.76, [IX + 1.45, 1.25, 3.2], [IX + 1.45, 1.22, 2.9], [IX + 1.45, 1.0, -0.6], [IX + 1.45, 1.0, -0.6], 40);
    pessoa('ferido', IX + 1.45, -0.6, { e: t < 48.2 ? 'sad' : 'happy', blink: false, look: -0.6, sentado: true, ...PEITO_S, armL: 0.4, bendL: -1.1, machucado: 0.6, curativo: 1, lagrima: ease(t, 47.0, 47.6) }, L);
  } else {
    // ——— 19 · "porque no fim quem teve coragem de amar foi quem ninguém esperava": as mãos dadas; os dois sorrindo ———
    LAMP_H.intensity = 3; glow(IX + 0.95, 2.15, -0.95, 0.7, 0.35);
    camMove(t, 49.76, 53.76, [IX + 1.0, 1.3, 4.6], [IX + 1.0, 1.28, 4.2], [IX + 1.0, 0.95, -0.5], [IX + 1.0, 0.95, -0.5], 42);
    const xf = IX + 1.55, xs = IX + 0.72;
    cards.ferido.m.position.set(xf, 0, -0.6); cards.sam.m.position.set(xs, 0, -0.25);
    const maos = V3((xf + xs) / 2 + 0.04, 0.8, -0.42);
    pessoa('ferido', xf, -0.6, { e: 'happy', blink: false, look: -0.8, sentado: true, ...maoAte('ferido', -1, maos, 150), ...maoAte('ferido', 1, maos.clone().add(V3(0.06, -0.04, 0)), 150), machucado: 0.6, curativo: 1, lagrima: 1 }, L);
    pessoa('sam', xs, -0.25, { e: 'happy', blink: false, look: 0.8, ...maoAte('sam', 1, maos.clone().add(V3(-0.02, 0.02, 0))), ...maoAte('sam', -1, maos.clone().add(V3(-0.08, -0.05, 0))) }, L);   // de pé, de mãos dadas
  }

  for (const c of Object.values(cards)) if (c.m.visible) { c.m.rotation.set(0, yawDe(c.m), 0); c.m.rotation.z = c.roll; }
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
