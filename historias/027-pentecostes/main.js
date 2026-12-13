// 024 · Pentecostes — estilo Cartoon 3D. Sem texto, letras ou números. O Espírito só como vento visível e chaminhas suaves sobre as cabeças (sem flash).
// Para todas as idades: as chamas não queimam ninguém; a zombaria é leve (rindo e apontando).
// Linha do tempo = narração (024_pentecostes.mp3); cada evento cai no segundo da palavra dele.
// Lugares: a sala de cima, por dentro (x = 0); a rua de Jerusalém diante da casa (x = 200).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 57.84;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b, ph = 0) => t >= a && t < b && Math.floor(t * 7.5 + ph) % 3 !== 2;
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
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const esfera = (r, ws = 18, hs = 12) => new THREE.SphereGeometry(r, ws, hs);
const cil = (r0, r1, h, n = 12) => new THREE.CylinderGeometry(r0, r1, h, n);
const encara = m => { m.quaternion.copy(cam.quaternion); };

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
for (let i = 0; i < 10; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, 200][i % 2];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false })), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 2 | 0) - 2) * 40 + rnd(i) * 10, 42 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const barro = textura('#e2c89a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
const pedraTx = textura('#d8c8a8', g => { g.strokeStyle = 'rgba(120,95,70,.45)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let c = 0; c < 5; c++) { const x = c * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } } }, 1);
function palmeira(x, z, h, y0 = 0) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function oliveira(x, z, s = 1) {
  add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, 0.8 * s, z, 0.025).rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), x + dx * s, dy * s, z, 0.03).scale.set(1.2, 0.8, 1);
}
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor, y0 = 0) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
}
const arco = (w, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, Math.PI, 0, true); s.lineTo(w / 2, 0); s.closePath(); return s; };

// ——— cortinas que o vento empurra (plano subdividido, deformado a cada quadro) ———
const CORTINAS = [];
function cortina(parent, x, y, z, w, h, cor) {
  const geo = new THREE.PlaneGeometry(w, h, 12, 14); geo.translate(0, -h / 2, 0);
  const cv = canvas(128, 256), g = cv.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.18)' : 'rgba(60,30,20,.16)'; g.fillRect(i * 22, 0, 12, 256); }
  g.fillStyle = 'rgba(60,30,20,.35)'; g.fillRect(0, 226, 128, 14);
  const m = new THREE.Mesh(geo, toon('#ffffff', { map: tex(cv), side: THREE.DoubleSide })); m.position.set(x, y, z); parent.add(m);
  CORTINAS.push({ m, base: Float32Array.from(geo.attributes.position.array), w, h, ph: CORTINAS.length * 1.7 });
}
function ventoCortinas(t, v) {
  for (const c of CORTINAS) {
    const p = c.m.geometry.attributes.position.array, b = c.base;
    for (let i = 0; i < p.length; i += 3) {
      const u = -b[i + 1] / c.h, x = b[i];   // u: 0 no varão, 1 na barra
      const onda = Math.sin(t * (3 + v * 9) + x * 5 + u * 4 + c.ph) * (0.03 + v * 0.16) * u;
      p[i] = x + v * 0.25 * u * u * Math.sin(t * 5 + c.ph) + onda * 1.6;
      p[i + 1] = b[i + 1] + v * 0.75 * u * u + Math.abs(onda) * 0.5;
      p[i + 2] = v * 1.1 * u * u + onda + Math.sin(t * 1.3 + c.ph + x * 3) * 0.02 * u;
    }
    c.m.geometry.attributes.position.needsUpdate = true; c.m.geometry.computeVertexNormals();
  }
}

// ——— A SALA DE CIMA (x = 0): chão de tábuas, parede de pedra caiada com duas janelas em arco e cortinas, vigas, banco baixo ———
const JARROS = [];
{
  const tabuas = textura('#b88a5a', g => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? 'rgba(90,55,25,.18)' : 'rgba(255,230,190,.10)'; g.fillRect(0, i * 32, 512, 30); g.fillStyle = 'rgba(70,40,20,.5)'; g.fillRect(0, i * 32 + 30, 512, 2); } }, 3);
  add(scene, new THREE.Mesh(box(16, 0.06, 12), toon('#ffffff', { map: tabuas })), 0, 0, 0, 0);
  const parede = toon('#ffffff', { map: barro });
  // parede do fundo em peças, deixando duas janelas em arco abertas para o céu
  const ZW = -2.8, JW = 1.3, JH = 1.7, JY = 1.3;
  for (const [x, w] of [[-5.6, 5.2], [0, 2.8], [5.6, 5.2]]) add(scene, new THREE.Mesh(box(w, 4.6, 0.3), parede), x, 2.3, ZW, 0.03);
  for (const s of [-1, 1]) {
    add(scene, new THREE.Mesh(box(JW, JY, 0.3), parede), s * 2.05, JY / 2, ZW, 0.0);
    add(scene, new THREE.Mesh(box(JW, 4.6 - JY - JH, 0.3), parede), s * 2.05, JY + JH + (4.6 - JY - JH) / 2, ZW, 0.0);
    // vão da janela: céu azul com uma colina e o telhado vizinho
    const vista = canvas(256, 384), g = vista.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, '#5aa0e8'); gr.addColorStop(1, '#cfe6f6'); g.fillStyle = gr; g.fillRect(0, 0, 256, 384);
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(80 + s * 30, 110, 60, 22, 0, 0, 7); g.ellipse(120 + s * 30, 96, 40, 22, 0, 0, 7); g.fill();
    g.fillStyle = '#c8a878'; g.beginPath(); g.ellipse(128, 420, 220, 120, 0, 0, 7); g.fill(); g.fillStyle = '#e8d8b8'; g.fillRect(20 + s * 40, 300, 90, 90); g.fillRect(140, 320, 80, 70);
    add(scene, new THREE.Mesh(new THREE.ShapeGeometry(arco(JW, JH)), new THREE.MeshBasicMaterial({ map: tex(vista), fog: false })), s * 2.05, JY, ZW - 0.12, 0);
    // moldura de madeira em arco
    const mold = new THREE.Shape(); mold.moveTo(-JW / 2 - 0.14, -0.1); mold.lineTo(-JW / 2 - 0.14, JH - JW / 2); mold.absarc(0, JH - JW / 2, JW / 2 + 0.14, Math.PI, 0, true); mold.lineTo(JW / 2 + 0.14, -0.1); mold.closePath();
    mold.holes.push(new THREE.Path(arco(JW, JH).getPoints(24)));
    add(scene, new THREE.Mesh(new THREE.ShapeGeometry(mold), toon('#7a5232')), s * 2.05, JY, ZW + 0.17, 0);
    add(scene, new THREE.Mesh(box(JW + 0.5, 0.12, 0.4), toon('#8a6040')), s * 2.05, JY - 0.06, ZW + 0.2, 0.02);
    // varão e duas cortinas que o vento sopra para dentro da sala
    add(scene, new THREE.Mesh(cil(0.03, 0.03, JW + 0.6, 8), toon('#5a3a22')), s * 2.05, JY + JH + 0.12, ZW + 0.3, 0.01).rotation.z = Math.PI / 2;
    cortina(scene, s * 2.05 - 0.36, JY + JH + 0.1, ZW + 0.32, 0.62, 1.75, s < 0 ? '#c0503a' : '#3a7ab0');
    cortina(scene, s * 2.05 + 0.36, JY + JH + 0.1, ZW + 0.32, 0.62, 1.75, s < 0 ? '#c0503a' : '#3a7ab0');
  }
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 4.6, 9), parede), s * 5.2, 2.3, 1.5, 0.03);
  add(scene, new THREE.Mesh(box(11, 0.25, 9), toon('#8a6a48')), 0, 4.6, 1.5, 0);
  for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(box(0.22, 0.22, 9), toon('#6a4a30')), -4 + i * 2, 4.4, 1.5, 0.02);
  // banco baixo (onde a fila da frente se senta) e estrado de madeira para a fileira de trás
  add(scene, new THREE.Mesh(box(4.4, 0.35, 0.8), toon('#9a6a3a')), 0, 0.175, -0.6, 0.03);
  add(scene, new THREE.Mesh(box(3.2, 0.3, 0.4), toon('#8a5a30')), 0, 0.15, 0.05, 0.03);
  // jarros e uma mesinha junto às paredes (tremem com o vento)
  for (const [x, z, c, s] of [[-3.6, -2.2, '#c8683a', 1], [-3.1, -2.3, '#b85a30', 0.8], [3.5, -2.2, '#c8683a', 0.9], [4.0, -1.6, '#a85028', 1.1]]) {
    const j = add(scene, new THREE.Mesh(esfera(0.24 * s, 14, 10), toon(c)), x, 0.3 * s, z, 0.02); j.scale.y = 1.3; JARROS.push({ m: j, x, y: 0.3 * s, z, ph: x });
  }
  add(scene, new THREE.Mesh(box(1.2, 0.4, 0.6), toon('#7a5232')), -3.8, 0.2, -0.6, 0.02);
  for (let i = 0; i < 3; i++) add(scene, new THREE.Mesh(esfera(0.12, 12, 8), toon('#d89a4a')), -4.15 + i * 0.32, 0.46, -0.6, 0.015).scale.y = 0.6;   // pães na mesinha
  // tapete
  const tap = textura('#a8402a', g => { g.fillStyle = '#e8b040'; for (let i = 0; i < 8; i++) g.fillRect(0, 30 + i * 60, 512, 12); g.fillStyle = '#2a5a8a'; g.fillRect(0, 0, 512, 22); g.fillRect(0, 490, 512, 22); }, 1);
  add(scene, new THREE.Mesh(box(4.2, 0.02, 2.4), toon('#ffffff', { map: tap })), 0, 0.035, -0.4, 0);
}

// ——— A RUA DE JERUSALÉM (x = 200): a casa de dois andares com a janela da sala, alpendre de pedra na frente, casas vizinhas, multidão ———
const SX = 200, PZ = -2.3, PH = 0.45;    // alpendre: centro em z = PZ, altura PH
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#d8c094', 40) })), SX, 0, -20, 0);
  const lajes = textura('#e0caa0', g => { g.strokeStyle = 'rgba(130,100,70,.4)'; g.lineWidth = 4; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); g.beginPath(); g.moveTo(i * 64 + (i % 2) * 30, 0); g.lineTo(i * 64 + (i % 2) * 30, 512); g.stroke(); } }, 6);
  add(scene, new THREE.Mesh(box(26, 0.07, 12), toon('#ffffff', { map: lajes })), SX, 0.01, 1.0, 0);
  // a casa da sala de cima
  const pm = toon('#ffffff', { map: pedraTx });
  add(scene, new THREE.Mesh(box(7, 5.6, 4), pm), SX, 2.8, -5.3, 0.05);
  add(scene, new THREE.Mesh(box(7.4, 0.25, 4.4), toon('#a8784a')), SX, 5.72, -5.3, 0.03);
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(cil(0.07, 0.07, 0.5, 6), toon('#6a4628')), SX - 3 + i * 1.0, 5.3, -3.2, 0.012).rotation.x = Math.PI / 2;
  // porta em arco
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(arco(1.3, 2.3)), new THREE.MeshBasicMaterial({ color: '#7a4a24' })), SX - 1.6, 0.0, -3.28, 0);
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(arco(1.05, 2.15)), new THREE.MeshBasicMaterial({ color: '#3a2414' })), SX - 1.6, 0.0, -3.27, 0);
  // a janela da sala de cima, com cortina
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(arco(1.2, 1.5)), new THREE.MeshBasicMaterial({ color: '#7a4a24' })), SX + 1.4, 3.3, -3.28, 0);
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(arco(1.0, 1.35)), new THREE.MeshBasicMaterial({ color: '#ffd890', fog: false })), SX + 1.4, 3.35, -3.27, 0);
  add(scene, new THREE.Mesh(box(1.6, 0.12, 0.35), toon('#8a6040')), SX + 1.4, 3.28, -3.15, 0.02);
  // janelinha de baixo
  add(scene, new THREE.Mesh(box(0.7, 0.8, 0.05), new THREE.MeshBasicMaterial({ color: '#4a2e1a' })), SX + 1.4, 1.5, -3.28, 0.02);
  // alpendre de pedra com dois degraus
  add(scene, new THREE.Mesh(box(7, PH, 2.0), pm), SX, PH / 2, PZ, 0.04);
  add(scene, new THREE.Mesh(box(7, PH / 2, 0.45), pm), SX, PH / 4, PZ + 1.2, 0.03);
  // pedra quadrada onde Pedro sobe para falar
  add(scene, new THREE.Mesh(box(0.9, 0.32, 0.7), toon('#c8b490')), SX + 0.3, PH + 0.16, PZ - 0.1, 0.03);
  // vasos e plantas no alpendre
  for (const [x, c] of [[-3.1, '#c8683a'], [3.1, '#b85a30']]) { add(scene, new THREE.Mesh(cil(0.2, 0.14, 0.4, 12), toon(c)), SX + x, PH + 0.2, PZ - 0.4, 0.02); add(scene, new THREE.Mesh(esfera(0.3, 12, 8), toon('#5a8a3a')), SX + x, PH + 0.55, PZ - 0.4, 0.02); }
  // vizinhança: casas, palmeiras, oliveiras, muralha e colinas
  for (const [x, z, w, h, c] of [[-7.2, -5.6, 4.6, 4.2, '#efe4cc'], [7.4, -5.8, 5, 4.8, '#e6dcc4'], [-12.5, -7, 4.4, 3.4, '#f2e8d4'], [12.8, -7.5, 4.4, 3.8, '#efe4cc'], [-4.5, -10, 4, 6.5, '#e6dcc4'], [4.8, -10.5, 4.6, 7.0, '#f2e8d4'], [-17, -6, 4, 3, '#e6dcc4'], [17.5, -6.5, 4, 3.2, '#e6dcc4']]) casa(SX + x, z, w, h, w * 0.8, c);
  palmeira(SX - 5.9, -3.4, 4.4); palmeira(SX + 4.8, -3.4, 4.0); oliveira(SX - 9.5, -2.8, 1.1); oliveira(SX + 9.8, -3.0, 1.2);
  add(scene, new THREE.Mesh(box(80, 5, 1.5), toon('#d2b888', { map: pedraTx })), SX, 2.5, -24, 0.06);
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(box(1.2, 0.9, 1.6), toon('#c8ac7c')), SX - 36 + i * 9, 5.45, -24, 0.03);
  for (let i = 0; i < 8; i++) { const x = -60 + i * 16, r = 12 + rnd(i * 4) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#c8a478', '#bc986c', '#d0ae80'][i % 3])), SX + x, -r * 0.55, -45 - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); }
  // toldos coloridos de mercado nas laterais
  for (const [x, z, c] of [[-6.2, -2.6, '#d8a030'], [6.4, -2.8, '#3a8a7a'], [-10, -3.5, '#c0503a']]) {
    add(scene, new THREE.Mesh(box(2.4, 0.08, 1.6), toon(c)), SX + x, 2.2, z, 0.02).rotation.x = 0.25;
    for (const dx of [-1.1, 1.1]) add(scene, new THREE.Mesh(cil(0.04, 0.04, 2.2, 6), toon('#6a4628')), SX + x + dx, 1.1, z + 0.7, 0.01);
    add(scene, new THREE.Mesh(box(2.0, 0.6, 0.8), toon('#9a6a3a')), SX + x, 0.3, z, 0.02);
    for (let k = 0; k < 4; k++) add(scene, new THREE.Mesh(esfera(0.14, 10, 8), toon(['#e8a030', '#c0402a', '#7aa040', '#f2d040'][k])), SX + x - 0.6 + k * 0.4, 0.68, z, 0.015);
  }
}

// ——— chaminha 3D só para a janela do plano de abertura ———

// ——— rajadas de vento: traços claros curvos que atravessam a sala; poeira rente ao chão ———
const tracoCv = (r, g2, b, a) => { const c = canvas(512, 64), g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 512, 0); gr.addColorStop(0, `rgba(${r},${g2},${b},0)`); gr.addColorStop(0.5, `rgba(${r},${g2},${b},${a})`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`);
  g.strokeStyle = gr; g.lineCap = 'round'; g.lineWidth = 13; g.beginPath(); g.moveTo(10, 40); g.bezierCurveTo(160, 10, 330, 60, 500, 22); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(80, 54); g.bezierCurveTo(200, 36, 360, 56, 470, 44); g.stroke(); return c; };
const tracoTx = tex(tracoCv(255, 255, 255, 0.95)), poeiraTx = tex(tracoCv(200, 160, 110, 0.8));
const TRACOS = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.125), new THREE.MeshBasicMaterial({ map: i < 14 ? tracoTx : poeiraTx, transparent: true, depthWrite: false, opacity: 0, fog: false })); scene.add(m); return m; });
function rajadas(t, v, ox = 0) {
  TRACOS.forEach((m, i) => {
    const poeira = i >= 14, per = 1.1 + rnd(i * 3) * 0.6, k = ((t + rnd(i) * per) / per) % 1;
    const y = poeira ? 0.12 + rnd(i * 5) * 0.35 : (i % 2 ? 2.35 + rnd(i * 7) * 1.4 : 0.55 + rnd(i * 7) * 0.35);
    const z = poeira ? -0.9 + rnd(i * 11) * 2.2 : (i % 2 ? -2.0 + rnd(i * 11) * 0.6 : 1.0 + rnd(i * 13) * 0.6);
    m.visible = v > 0.02; m.position.set(ox - 5 + k * 10, y + Math.sin(k * 6 + i) * 0.08, z); encara(m);
    const L = poeira ? 1.4 : 2.2 + rnd(i) * 1.2; m.scale.set(L, poeira ? 2.2 : 1.6, 1);
    m.material.opacity = v * Math.sin(k * Math.PI) * (poeira ? 0.85 : 0.95); m.renderOrder = 3;
  });
}

// ——— balões de fala com desenhos (sem letras): estrela, onda, montanha, sol, lua, flor ———
const ICONES = ['estrela', 'onda', 'montanha', 'sol', 'lua', 'flor'];
function balaoCv(icone) {
  const c = canvas(256, 256), g = c.getContext('2d'); g.lineJoin = 'round'; g.lineCap = 'round';
  g.beginPath(); g.ellipse(128, 112, 108, 90, 0, 0, 7); g.moveTo(70, 180); g.lineTo(36, 246); g.lineTo(112, 196); g.closePath();
  g.fillStyle = '#fffdf6'; g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.fill();
  g.beginPath(); g.moveTo(66, 176); g.lineTo(40, 238); g.lineTo(112, 190); g.lineTo(66, 176); g.fill();
  const cx = 128, cy = 112, fs = (cor) => { g.fillStyle = cor; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); };
  if (icone === 'estrela') { g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 24 : 56; g.lineTo(cx + Math.cos(a) * r, cy + 4 + Math.sin(a) * r); } g.closePath(); fs('#ffd23a'); }
  if (icone === 'onda') { for (let j = 0; j < 2; j++) { g.beginPath(); g.moveTo(58, cy - 6 + j * 34); for (let k = 0; k <= 4; k++) g.quadraticCurveTo(58 + k * 35 - 17, cy - 30 + j * 34, 58 + k * 35, cy - 6 + j * 34); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#3a9ae0'; g.stroke(); } }
  if (icone === 'montanha') { g.beginPath(); g.moveTo(50, cy + 40); g.lineTo(110, cy - 46); g.lineTo(150, cy + 4); g.lineTo(172, cy - 22); g.lineTo(208, cy + 40); g.closePath(); fs('#6aa04a');
    g.beginPath(); g.moveTo(96, cy - 26); g.lineTo(110, cy - 46); g.lineTo(124, cy - 26); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); }
  if (icone === 'sol') { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.beginPath(); g.moveTo(cx + Math.cos(a) * 38, cy + Math.sin(a) * 38); g.lineTo(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62); g.lineWidth = 14; g.strokeStyle = INK; g.stroke(); g.lineWidth = 7; g.strokeStyle = '#ff9a2a'; g.stroke(); }
    g.beginPath(); g.arc(cx, cy, 32, 0, 7); fs('#ffb83a'); }
  if (icone === 'lua') { g.beginPath(); g.arc(cx, cy, 52, 0.75, 5.53); g.arc(cx + 24, cy - 8, 40, 4.9, 1.2, true); g.closePath(); fs('#f2e070'); }
  if (icone === 'flor') { for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 - Math.PI / 2; g.beginPath(); g.ellipse(cx + Math.cos(a) * 30, cy + Math.sin(a) * 30, 24, 18, a, 0, 7); fs('#f07aa8'); } g.beginPath(); g.arc(cx, cy, 18, 0, 7); fs('#ffd23a'); }
  return c;
}
const BAL_TX = Object.fromEntries(ICONES.map(k => [k, tex(balaoCv(k))]));
const BALOES = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false, fog: false, alphaTest: 0.01 })); m.renderOrder = 6; scene.add(m); return m; });
let _bi = 0;
// balão: centro (x, y, z), tamanho s, opacidade o; espelho = rabicho para a direita
function balao(icone, x, y, z, s, o, espelho = false) {
  const m = BALOES[_bi++]; if (!m || o <= 0.01) return; m.visible = true; m.material.map = BAL_TX[icone]; m.material.opacity = clamp(o); m.material.needsUpdate = true;
  m.position.set(x, y, z); encara(m); m.scale.set(espelho ? -s : s, s, 1);
}

// ——— brilhos suaves ———
const brilhoCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, `rgba(${r},${g2},${b},1)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };
const GLOWS = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(brilhoCv(255, 220, 150)), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); encara(m); m.scale.setScalar(s); m.material.opacity = o; }

// ——— personagens ———
const ELENCO = {
  // os discípulos (mesmos rostos e cores de 019 · Tempestade) e Maria
  pedro: { pele: '#c9946a', manto: '#5a6a8a', faixa: '#3a2a20', cabelo: '#9a9690', estilo: 'curto', barba: '#9a9690' },
  joao: { pele: '#e2b48c', manto: '#a8503a', barra: '#e6d3b0', cabelo: '#3a2418', estilo: 'longo' },
  andre: { pele: '#d9a87e', manto: '#4f8a5a', faixa: '#e6d3b0', cabelo: '#5a3a22', estilo: 'curto', barba: '#5a3a22' },
  tiago: { pele: '#c99a72', manto: '#c0703a', barra: '#5a3a22', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  mateus: { pele: '#e2b98f', manto: '#7a4a8a', faixa: '#f2c230', cabelo: '#6b4a30', estilo: 'curto' },
  tome: { pele: '#d0a078', manto: '#8a7a3a', faixa: '#4a3a20', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  maria: { pele: '#e2b48c', manto: '#3a6ab0', barra: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#f2e6c8', cilios: true },
  // gente de muitos povos
  parto: { pele: '#c9946a', manto: '#2a8a8a', faixa: '#f2c230', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', turbante: '#8a3aa0', turbante2: '#f2c230' },
  romano: { pele: '#ebc29c', manto: '#f4efe2', barra: '#b8302a', faixa: '#b8302a', cabelo: '#6b4a30', estilo: 'curto' },
  egipcia: { pele: '#b98a62', manto: '#f2e6c8', faixa: '#2a8ac0', cabelo: '#1e1612', estilo: 'longo', capuz: '#2a6ab0', cilios: true, colar: '#f2c230' },
  africano: { pele: '#7a5038', manto: '#e8a030', listras: ['#e8a030', '#c0402a', '#2a7a4a', '#f2d070'], cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  arabe: { pele: '#c99a72', manto: '#c8a878', faixa: '#3a2a20', cabelo: '#1e1612', estilo: 'curto', barba: '#2a1d16', capuz: '#f6f1e4' },
  asiatica: { pele: '#e8c09a', manto: '#e8b830', barra: '#c0402a', cabelo: '#1e1612', estilo: 'longo', capuz: '#e86e8a', cilios: true },
  cretense: { pele: '#e2b48c', manto: '#3a8ad0', faixa: '#f2c230', cabelo: '#a0502a', estilo: 'curto' },
  zomb1: { pele: '#d0a078', manto: '#8a6a3a', faixa: '#5a3a22', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  grego: { pele: '#e8c09a', manto: '#7ab86a', barra: '#f2e6c8', cabelo: '#c8a060', estilo: 'curto' },
  velho: { pele: '#c99a72', manto: '#8a5a8a', faixa: '#e6d3b0', cabelo: '#e8e4dc', estilo: 'curto', barba: '#e8e4dc', turbante: '#3a6ab0', turbante2: '#e8e4dc' },
  mulher2: { pele: '#a87a52', manto: '#c0503a', barra: '#f2d070', cabelo: '#1e1612', estilo: 'longo', capuz: '#f2a040', cilios: true },
  zomb2: { pele: '#c99a72', manto: '#6a7a3a', faixa: '#3a3a20', cabelo: '#2a1d16', estilo: 'careca', barba: '#5a4a3a' },
};
const MULTIDAO = [['romano', -1.5, 0.0], ['grego', -0.5, 0.0], ['velho', 0.9, 0.0], ['cretense', 1.7, 0.0],
  ['parto', -1.0, 1.0], ['egipcia', 0.0, 1.0], ['africano', 1.0, 1.0], ['zomb1', -1.8, 1.1],
  ['arabe', -1.45, 2.0], ['mulher2', -0.45, 2.0], ['asiatica', 0.55, 2.0], ['zomb2', 1.55, 2.0]];
const DISC = ['pedro', 'joao', 'andre', 'tiago', 'mateus', 'tome', 'maria'];
const HD = { pedro: 2, joao: 1.6, maria: 1.5, arabe: 1.6, asiatica: 1.6, egipcia: 1.5, parto: 1.5, zomb1: 1.5, zomb2: 1.5 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.3, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
let _t = 0, _lingua = 0;
function pessoa(k, x, z, p, luzc, y = 0) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z);
  // as chaminhas acompanham os discípulos desde que aparecem
  if (DISC.includes(k) && _lingua > 0 && p.lingua === undefined) { p = { ...p, lingua: _lingua, linguaFase: _t * 1.6 + DISC.indexOf(k) * 1.3 }; }
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
// ponto do mundo de um ponto do desenho (u, v) do cartão (cartão já posicionado e câmera atualizada)
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), r = (u - 300) * 0.002; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const COLO = { armL: 0.35, bendL: -1.2, armR: 0.35, bendR: -1.2 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const ERGUE = { armL: 2.3, bendL: 0.2, armR: 2.3, bendR: 0.2 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const PEITO = { ...ik(1, 318, 560) };
const PEITO_E = { ...ik(-1, 282, 560) };
const AMBAS_PEITO = { ...PEITO, ...PEITO_E };
const ROSTO = { ...ik(-1, 240, 380), ...ik(1, 360, 380) };     // mãos nas bochechas (espanto)
// altura do alto da cabeça (m) para a pose
const topo = p => (p.sentado ? 0.3 : p.ajoelhado ? 0.42 : 0);

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }
function tremor(t, a) { if (a <= 0) return; cam.position.x += (Math.sin(t * 37) * 0.6 + Math.sin(t * 23 + 1) * 0.4) * 0.035 * a; cam.position.y += Math.sin(t * 41 + 2) * 0.025 * a; cam.rotation.z += Math.sin(t * 29) * 0.006 * a; cam.updateMatrixWorld(); }

const AMB = {
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0' },
  sala: { top: '#3a2818', hor: '#6a4a30', hs: '#fff4e4', hg: '#9a8a70', hi: 2.4, kc: '#fff2dc', ki: 1.7, luz: '#fdf4e8', fog: '#6a4a30' },
  ouro: { top: '#4a7ad0', hor: '#ffd8a0', hs: '#fff0d8', hg: '#8a6a48', hi: 2.3, kc: '#ffd8a0', ki: 2.0, luz: '#fff2e0', fog: '#f0d0a8' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  return m(a.luz, b?.luz);
}

// ——— a sala: posições (fila da frente sentada no banco, fila de trás em pé, entre as cabeças da frente) ———
const SALA = { andre: [-0.85, 0.3, 1], pedro: [0, 0.3, 1], joao: [0.85, 0.3, 1], tome: [-1.2, -0.6, 0], tiago: [-0.4, -0.6, 0], maria: [0.4, -0.6, 0], mateus: [1.2, -0.6, 0] };
const ORDEM_FOGO = ['pedro', 'joao', 'andre', 'maria', 'tiago', 'mateus', 'tome'];   // a ordem em que as chaminhas pousam
function sala(k, p, L) { const [x, z, s] = SALA[k]; pessoa(k, x, z, { ...p, sentado: !!s }, L, s ? 0 : 0.35); }

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.renderOrder = 0; }
  GLOWS.forEach(m => m.visible = false); _gi = 0; BALOES.forEach(m => m.visible = false); _bi = 0; TRACOS.forEach(m => m.visible = false);
  _lingua = t >= 13.76 ? 1 : 0;
  const naSala = t >= 2.7 && t < 24.44;
  // vento: começa em "do nada", forte em "barulho de vento", acalma antes das chamas
  const v = ease(t, 7.0, 8.3) * (1 - ease(t, 12.2, 13.5));
  ventoCortinas(t, naSala ? v : 0);
  for (const j of JARROS) { const a = (naSala ? ease(t, 10.4, 10.7) * (1 - ease(t, 12.0, 12.6)) : 0); j.m.position.set(j.x + Math.sin(t * 31 + j.ph) * 0.02 * a, j.y + Math.abs(Math.sin(t * 27 + j.ph)) * 0.03 * a, j.z); j.m.rotation.z = Math.sin(t * 23 + j.ph) * 0.12 * a; }
  const fim = t >= 50.48;
  const L = naSala ? ambiente(AMB.sala) : fim ? ambiente(AMB.dia, AMB.ouro, ease(t, 50.5, 55.5)) : ambiente(AMB.dia);
  // momentos-chave sem piscada
  const chave = (t >= 13.6 && t < 22.4) || (t >= 35.25 && t < 39.6) || (t >= 29.6 && t < 31.92) || t >= 48.0;
  const B = s => !chave && blinkAt(t, s);

  if (t < 2.7) {
    // ——— 1 · "essa eu nunca vou esquecer… eles tavam lá": Jerusalém de manhã; a câmera sobe até a janela acesa da sala de cima ———
    camMove(t, 0, 2.7, [SX + 0.6, 2.0, 16], [SX + 1.3, 3.3, 5.2], [SX + 0.3, 3.0, -5], [SX + 1.4, 3.9, -3.3], 44);
    glow(SX + 1.4, 3.9, -3.2, 1.6, 0.35);
    // na rua ainda vazia, dois passantes tranquilos
    pessoa('romano', SX - 1.7 + t * 0.3, 1.2, { e: 'neutral', blink: B(20), look: 1, ...SOLTO, ...passo(t, 6) }, L);
  } else if (t < 8.05) {
    // ——— 2 · "juntes, de boa, meio na expectativa": a sala; juntos orando, calmos; em "expectativa" erguem o olhar; em "do nada" a cortina se mexe ———
    camMove(t, 2.7, 8.05, [0, 1.5, 8.2], [0, 1.48, 7.8], [0, 1.2, -0.5], [0, 1.2, -0.5], 42);
    const esp = t >= 5.52, nada = t >= 7.2;
    for (const [k, i] of [['andre', 1], ['pedro', 2], ['joao', 3], ['tome', 4], ['tiago', 5], ['maria', 6], ['mateus', 7]]) {
      const ora = SALA[k][2] ? MAOS : { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
      const e = nada ? 'focus' : esp ? 'neutral' : 'sereno';
      const look = nada ? (SALA[k][0] < 0 ? -0.6 : 0.6) : esp ? (i % 2 ? 0.4 : -0.4) : 0;
      sala(k, { e, blink: esp && !nada ? B(i) : false, look, cima: esp ? 0.6 : 0, ...ora }, L);
    }
  } else if (t < 12.4) {
    // ——— 3 · "vem um barulho de vento absurdo… casa inteira tremendo": cortinas voando para dentro, rajadas e poeira; todos espantados; a sala treme ———
    camMove(t, 8.05, 12.4, [0, 1.6, 8.3], [0, 1.6, 8.0], [0, 1.35, -0.5], [0, 1.35, -0.5], 44);
    tremor(t, ease(t, 10.4, 10.7) * (1 - ease(t, 11.9, 12.3)));
    rajadas(t, v);
    for (const [k, i] of [['andre', 1], ['pedro', 2], ['joao', 3], ['tome', 4], ['tiago', 5], ['maria', 6], ['mateus', 7]]) {
      const ag = Math.sin(t * 11 + i) * 0.12;
      const bracos = SALA[k][2] ? { armL: 1.2 + ag, bendL: -1.6, armR: 1.2 - ag, bendR: -1.6 } : { armL: 1.5 + ag, bendL: -0.6, armR: 1.5 - ag, bendR: -0.6 };
      sala(k, { e: k === 'maria' || k === 'tiago' ? 'medo' : 'surprised', blink: false, look: i % 2 ? -0.7 : 0.7, cima: 0.8, ...bracos, vento: v * (0.8 + Math.sin(t * 9 + i) * 0.25) }, L);
    }
  } else if (t < 18.44) {
    // ——— 4 · "e o mais doido? apareceram umas línguas de fogo… pairando em cima de cada pessoa": o vento cessa; uma chaminha suave pousa sobre cada cabeça, uma a uma ———
    camMove(t, 12.4, 18.44, [0, 1.6, 8.2], [0, 1.7, 7.4], [0, 1.35, -0.5], [0, 1.45, -0.3], 42);
    rajadas(t, v);
    for (const k of Object.keys(SALA)) {
      const i = ORDEM_FOGO.indexOf(k), k0 = 13.76 + i * 0.42, f = ease(t, k0, k0 + 0.6);
      const viu = t >= k0 + 0.2;
      sala(k, { e: t < 13.76 ? 'confuso' : viu ? 'surprised' : 'focus', blink: false, look: t < 13.76 ? (i % 2 ? -0.5 : 0.5) : 0, cima: viu ? 1.2 : 0.5, ...(SALA[k][2] ? COLO : SOLTO), lingua: f, linguaFase: t * 1.6 + i * 1.3, vento: v * 0.5 }, L);
    }
  } else if (t < 22.4) {
    // ——— 5 · "e ninguém tava se queimando": Pedro e João, sentados, olham para cima e sorriem; Pedro passa a mão por cima da cabeça, sem dor ———
    camMove(t, 18.44, 22.4, [0.4, 1.35, 5.1], [0.4, 1.33, 4.7], [0.4, 1.0, 0], [0.4, 1.0, 0], 40);
    const mao = t >= 18.8 && t < 20.6, k = mao ? sm((t - 18.8) / 0.6) * (1 - sm((t - 20.0) / 0.6)) : 0;
    cards.pedro.m.position.set(0, 0.3, 0.3); cam.updateMatrixWorld();
    pessoa('pedro', 0, 0.3, { e: t < 19.36 ? 'surprised' : t >= 20.48 ? 'ri' : 'happy', blink: false, look: t >= 20.48 ? 0.8 : 0, cima: t < 20.48 ? 1 : 0, sentado: true, armR: lerp(0.35, 2.75, k), bendR: lerp(-1.2, 0.35, k), armL: 0.35, bendL: -1.2 }, L);
    pessoa('joao', 0.8, 0.3, { e: t < 19.0 ? 'surprised' : 'happy', blink: false, look: t >= 20.48 ? -0.8 : 0, cima: t < 20.48 ? 1 : 0, sentado: true, ...(t >= 20.48 ? { ...PEITO, armL: 0.35, bendL: -1.2 } : COLO) }, L);
  } else if (t < 24.44) {
    // ——— 6 · "começaram a falar em outras línguas": todos falando de pé, alegres; um balão com um desenho diferente sai de cada um ———
    camAt([0, 2.0, 8.3], [0, 1.72, -0.5], 42);
    const P = { andre: [-1.0, 0.25], pedro: [0, 0.35], joao: [1.0, 0.25], tome: [-1.5, -0.55], tiago: [-0.5, -0.65], maria: [0.5, -0.65], mateus: [1.5, -0.55] };
    const ic = { pedro: 'estrela', joao: 'onda', andre: 'montanha', tiago: 'sol', maria: 'flor', mateus: 'lua', tome: 'sol' };
    let i = 0;
    for (const [k, [x, z]] of Object.entries(P)) {
      i++; const f = talk(t, 22.4, 24.44, i * 0.7);
      pessoa(k, x, z, { e: f ? 'talk' : 'happy', blink: B(i), look: x < 0 ? 0.3 : -0.3, ...(i % 2 ? ABRE : { armL: 0.6, bendL: -1.4, armR: 1.1, bendR: -0.4 }), aceno: Math.sin(t * 6 + i) * 3 }, L, z < 0 ? 0.35 : 0);
      if (k === 'tome') continue;
      const t0 = 22.5 + ['pedro', 'joao', 'andre', 'tiago', 'maria', 'mateus'].indexOf(k) * 0.22;
      const hTop = (z > 0 ? 2.15 : 2.72), dir = x >= 0 ? 1 : -1;
      balao(ic[k], x + dir * 0.18, hTop + (i % 2 ? 0.12 : 0) + 0.06 * ease(t, t0, t0 + 0.3), z + 0.1, 0.48, ease(t, t0, t0 + 0.25), dir < 0);
    }
  } else if (t < 27.0) {
    // ——— 7 · "fluindo como se sempre tivessem sabido": saem pela porta para a rua, andando e falando, com os balões ———
    const k = (t - 24.44) / 2.56;
    camAt([SX - 0.2, 2.0, 6.7], [SX - 0.2, 1.65, PZ], 42);
    const fila = [['pedro', 'estrela'], ['joao', 'onda'], ['maria', 'flor'], ['andre', 'montanha']];
    fila.forEach(([kk, ic], i) => {
      const x = SX + 1.05 - i * 0.85 - (1 - sm(clamp(k * 1.15))) * 1.3, z = PZ + 0.05 + (i % 2) * 0.3;
      pessoa(kk, x, z, { e: talk(t, 24.44, 27, i) ? 'talk' : 'happy', blink: B(i + 1), look: 0.8, ...SOLTO, armR: 1.0 + Math.sin(t * 5 + i) * 0.15, bendR: -0.5, ...passo(t, 7, i) }, L, PH);
      balao(ic, x + 0.3, PH + 2.2 + (i % 2) * 0.14, z + 0.1, 0.38, 1, true);
    });
  } else if (t < 29.64) {
    // ——— 8 · "e a galera de fora ouvia cada um": gente de muitos povos diante do alpendre; um balão vai de cada discípulo até uma pessoa ———
    camAt([SX, 3.4, 9.6], [SX, 1.4, -0.6], 42);
    const D = [['andre', SX - 0.95, 'montanha'], ['pedro', SX, 'estrela'], ['joao', SX + 0.95, 'onda']];
    const C = [['parto', SX - 1.1, 1.3], ['egipcia', SX - 0.05, 1.7], ['africano', SX + 1.05, 1.3]];
    D.forEach(([k, x], i) => pessoa(k, x, PZ + 0.2, { e: talk(t, 27, 29.64, i) ? 'talk' : 'happy', blink: B(i + 1), look: 0, ...ABRE }, L, PH));
    C.forEach(([k, x, z], i) => {
      const ouve = t >= 28.2 + i * 0.3;
      pessoa(k, x, z, { e: ouve ? 'surprised' : 'confuso', blink: false, look: x < SX - 0.5 ? 0.5 : x > SX + 0.5 ? -0.5 : 0, ...(ouve ? { orelha: true, armL: 0.3, bendL: -0.3 } : SOLTO) }, L);
    });
    // os balões viajam do discípulo até o ouvinte (o mesmo desenho), e ficam junto ao ouvido dele
    D.forEach(([k, x, ic], i) => {
      const [, cx, cz] = C[i], t0 = 27.1 + i * 0.3, u = ease(t, t0, t0 + 1.1), sd = cx < SX - 0.5 ? -1 : 1;
      const bx = lerp(x + 0.3 * sd, cx + 0.42 * sd, u), by = lerp(PH + 2.3, 2.1, u) + Math.sin(u * Math.PI) * 0.3, bz = lerp(PZ + 0.4, cz + 0.1, u);
      balao(ic, bx, by, bz, 0.46, 1, sd > 0);
    });
  } else if (t < 31.92) {
    // ——— 9 · "no próprio idioma e ficava em choque": de perto, dois estrangeiros com o balão do seu desenho junto ao ouvido; espanto, mãos no rosto ———
    camMove(t, 29.64, 31.92, [SX - 0.2, 1.55, 6.2], [SX - 0.2, 1.55, 5.8], [SX - 0.2, 1.3, 0.8], [SX - 0.2, 1.3, 0.8], 40);
    const choque = t >= 30.88;
    pessoa('parto', SX - 0.72, 0.8, { e: choque ? 'surprised' : 'surprised', blink: false, look: 0.3, ...(choque ? ROSTO : { orelha: true, armL: 0.3, bendL: -0.3 }) }, L);
    pessoa('africano', SX + 0.3, 0.8, { e: 'surprised', blink: false, look: -0.3, ...(choque ? ROSTO : { orelha: true, armL: 0.3, bendL: -0.3 }) }, L);
    balao('montanha', SX - 0.3, 2.22, 0.9, 0.36, 1, true);
    balao('onda', SX + 0.6, 2.25, 0.9, 0.34, 1, true);
  } else if (t < 35.25) {
    // ——— 10 · "teve quem zoou, dizendo que era exagero": dois homens rindo e apontando para os discípulos no alpendre ———
    camAt([SX - 0.6, 2.6, 7.6], [SX - 0.6, 1.55, -0.8], 42);
    pessoa('pedro', SX - 0.2, PZ + 0.2, { e: 'happy', blink: B(1), look: -0.6, ...ABRE }, L, PH);
    pessoa('joao', SX + 0.6, PZ + 0.2, { e: talk(t, 32, 35, 1) ? 'talk' : 'happy', blink: B(2), look: -0.6, ...ABRE }, L, PH);
    const ri = Math.abs(Math.sin(t * 9)) * 6;
    pessoa('zomb1', SX - 1.55, 1.3, { e: 'ri', blink: false, look: 1, armL: 0.3, bendL: -1.9, armR: 1.55, bendR: -0.15, aceno: ri, lean: -3 }, L);
    pessoa('zomb2', SX - 0.75, 0.9, { e: 'ri', blink: false, look: 1, ...ik(-1, 282, 640), armR: 1.4 + Math.sin(t * 7) * 0.35, bendR: -1.1, aceno: Math.abs(Math.sin(t * 9 + 1)) * 6 }, L);
  } else if (t < 39.6) {
    // ——— 11 · "mas aí Pedro se levantou e falou com uma força…": Pedro sobe na pedra do alpendre e fala firme, de braço erguido ———
    camMove(t, 35.25, 39.6, [SX + 0.15, 1.35, 3.6], [SX + 0.2, 1.45, 2.9], [SX + 0.15, 1.95, PZ], [SX + 0.2, 2.05, PZ], 42);
    const k = clamp((t - 35.6) / 0.45), anda = false;
    const px = lerp(SX - 0.5, SX + 0.3, k * k), py = PH + 0.32 * Math.min(1, k * 2.2) + Math.sin(Math.PI * k) * 0.14;
    const fala = t >= 36.48;
    pessoa('pedro', px, PZ - 0.05, { e: fala ? (talk(t, 36.48, 39.6) ? 'chama' : 'focus') : 'focus', blink: false, look: fala ? 0 : 0.8,
      ...(fala ? { armL: 0.45, bendL: -0.4, armR: 2.5 + Math.sin(t * 3) * 0.08, bendR: 0.25 } : SOLTO), ...(k > 0 && k < 1 ? { armL: 1.2, bendL: -0.6, armR: 1.2, bendR: -0.6 } : {}), lean: fala ? -2 : 0 }, L, py);
    pessoa('joao', SX + 1.15, PZ - 0.5, { e: 'happy', blink: false, look: -0.8, ...MAOS }, L, PH);
  } else if (t < 42.6) {
    // ——— 12 · "explicando tudo e chamando geral pra perto": de lado, Pedro explica de mãos abertas e acena; a multidão vem chegando ———
    camAt([SX - 0.45, 3.1, 9.6], [SX - 0.45, 1.5, -0.5], 42);
    const chama = t >= 40.64;
    pessoa('pedro', SX + 0.3, PZ - 0.1, { e: talk(t, 39.6, 42.6) ? 'talk' : 'happy', blink: false, look: -0.9,
      ...(chama ? { armR: 0.4, bendR: -0.3, armL: 1.5, bendL: -0.3 - (0.5 + 0.5 * Math.sin(t * 7)) * 1.4 } : ABRE) }, L, PH + 0.32);
    pessoa('joao', SX + 1.15, PZ - 0.5, { e: 'happy', blink: B(2), look: -0.8, ...MAOS }, L, PH);
    const G = [['parto', -1.4, 0.4], ['egipcia', -0.5, 0.35], ['romano', 0.4, 0.45], ['cretense', -0.95, 1.45], ['arabe', -0.05, 1.5], ['asiatica', 0.8, 1.4]];
    G.forEach(([k, xf, z], i) => {
      const k0 = 39.6 + i * 0.12, u = ease(t, k0, k0 + 2.4), x = lerp(SX + xf - 0.25, SX + xf, u), anda = u > 0.02 && u < 0.98;
      pessoa(k, x, z, { e: i % 2 ? 'confuso' : 'focus', blink: B(10 + i), look: 1, ...SOLTO, ...(anda ? passo(t, 7, i) : {}) }, L);
    });
  } else if (t < 44.72) {
    // ——— 13a · "e a multidão, que tava confusa": plano aberto; doze pessoas de muitos povos diante do alpendre, confusas; Pedro fala de cima da pedra ———
    camMove(t, 42.6, 44.72, [SX, 4.8, 12.2], [SX, 4.7, 11.8], [SX, 1.55, -0.5], [SX, 1.55, -0.5], 42);
    pessoa('pedro', SX + 0.3, PZ - 0.1, { e: talk(t, 42.6, 44.72) ? 'talk' : 'happy', blink: false, look: 0, ...ABRE }, L, PH + 0.32);
    pessoa('joao', SX + 1.15, PZ - 0.5, { e: 'happy', blink: B(2), look: -0.8, ...MAOS }, L, PH);
    MULTIDAO.forEach(([k, x, z], i) => pessoa(k, SX + x, z, { e: i % 3 === 1 ? 'focus' : 'confuso', blink: blinkAt(t, 40 + i), look: x < 0.3 ? 0.6 : -0.6, cima: 0.4,
      ...(i % 4 === 0 ? { ...SOLTO, armR: 0.9, bendR: -2.2 } : i % 4 === 2 ? { ...SOLTO, armL: 0.9, bendL: -2.2 } : SOLTO), nega: Math.sin(t * 2.5 + i) * 5 }, L));
  } else if (t < 46.72) {
    // ——— 13b · "começou a virar atenção de verdade": plano médio; os rostos confusos viram atenção, inclinando-se para ouvir ———
    camAt([SX - 3.3, 1.72, 7.3], [SX - 3.3, 1.32, 0.4], 42);
    const at = t >= 45.12;
    const G = [['parto', SX - 4.1, 1.0], ['egipcia', SX - 3.3, 1.1], ['romano', SX - 2.5, 1.0]];
    G.forEach(([k, x, z], i) => {
      const a = ease(t, 45.12 + i * 0.12, 45.6 + i * 0.12);
      pessoa(k, x, z, { e: at ? (a > 0.5 ? 'surprised' : 'focus') : 'confuso', blink: !at && blinkAt(t, 30 + i), look: at ? 0.9 : (i % 2 ? -0.5 : 0.4), lean: 5 * a,
        ...(at ? (i % 2 ? { orelha: true, armL: 0.3, bendL: -0.3 } : PEITO_E) : { ...SOLTO, armR: 0.9, bendR: -2.2 }), nega: at ? 0 : Math.sin(t * 2.5 + i) * 6 }, L);
    });
  } else if (t < 50.48) {
    // ——— 14 · "como se finalmente tivesse entendido": de perto, os rostos se acendem; assentem, mão no peito ———
    camMove(t, 46.72, 50.48, [SX - 0.2, 1.55, 5.6], [SX - 0.2, 1.55, 5.2], [SX - 0.2, 1.3, 0.5], [SX - 0.2, 1.3, 0.5], 40);
    const ent = t >= 48.35;
    const as = ent ? Math.max(0, Math.sin((t - 48.35) * 7)) * 9 : 0;
    pessoa('arabe', SX - 0.75, 0.5, { e: ent ? 'happy' : 'focus', blink: false, look: 0.6, ...(ent ? AMBAS_PEITO : { orelha: true, armL: 0.3, bendL: -0.3 }), aceno: as }, L);
    pessoa('asiatica', SX + 0.35, 0.55, { e: ent ? 'happy' : 'surprised', blink: false, look: -0.6, ...(ent ? PEITO : { ...SOLTO, armR: 0.9, bendR: -2.2 }), ...(ent ? PEITO_E : {}), aceno: ent ? Math.max(0, Math.sin((t - 48.5) * 7)) * 9 : 0 }, L);
  } else if (t < 53.84) {
    // ——— 15 · "no fim, ficou aquele silêncio interno": juntos, quietos, olhos fechados, mão no peito; a luz vai ficando dourada ———
    camMove(t, 50.48, 53.84, [SX - 0.02, 1.7, 7.3], [SX - 0.02, 1.62, 6.7], [SX - 0.02, 1.3, 0.2], [SX - 0.02, 1.3, 0.2], 42);
    const P = [['parto', SX - 1.1, 0.1], ['pedro', SX - 0.38, 0.35], ['egipcia', SX + 0.34, 0.3], ['joao', SX + 1.06, 0.1]];
    P.forEach(([k, x, z]) => pessoa(k, x, z, { e: 'sereno', blink: false, look: 0, ...AMBAS_PEITO }, L));
  } else {
    // ——— 16 · "como se algo tivesse acendido dentro e nada mais fosse igual": uma luz quente se acende no peito de cada um; abrem os olhos, alegres ———
    if (t < 56.5) camAt([SX - 0.02, 1.62, 6.7], [SX - 0.02, 1.3, 0.2], 42);
    else camMove(t, 56.5, DUR, [SX - 0.02, 1.62, 6.7], [SX - 0.02, 1.66, 7.1], [SX - 0.02, 1.3, 0.2], [SX - 0.02, 1.31, 0.2], 42);
    const P = [['parto', SX - 1.1, 0.1], ['pedro', SX - 0.38, 0.35], ['egipcia', SX + 0.34, 0.3], ['joao', SX + 1.06, 0.1]];
    P.forEach(([k, x, z], i) => {
      const luz = ease(t, 54.8 + i * 0.15, 55.9 + i * 0.15), abre = t >= 56.51;
      pessoa(k, x, z, { e: abre ? 'happy' : 'sereno', blink: false, look: 0, ...AMBAS_PEITO, brilhoPeito: luz }, L);
    });
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
