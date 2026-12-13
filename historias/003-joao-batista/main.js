// Marcos 1:1–8 · João Batista prepara o caminho — v3 no estilo Cartoon 3D (personagens 2D num mundo 3D toon).
// A linha do tempo é a da narração (joao_batista_prepara_caminho.mp3): cada evento cai no segundo da palavra dele.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 44.72;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

const CENAS = [[0, 5.8], [5.8, 9.2], [9.2, 15.9], [15.9, 20.9], [20.9, 27.5], [27.5, 35.7], [35.7, 41.0], [41.0, DUR]];
const cenaDe = t => { for (let i = CENAS.length - 1; i >= 0; i--) if (t >= CENAS[i][0]) return i + 1; return 1; };

// ——— renderer ———
const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(42, W / H, 0.05, 900); scene.add(cam);
const grad3 = (() => { const d = new Uint8Array([95, 95, 95, 255, 175, 175, 175, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: grad3, ...extra });
const inkMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
function contorno(m, th = 0.035) {
  m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox, s = new THREE.Vector3(); b.getSize(s);
  const o = new THREE.Mesh(m.geometry, inkMat); o.scale.set(1 + 2 * th / Math.max(s.x, .01), 1 + 2 * th / Math.max(s.y, .01), 1 + 2 * th / Math.max(s.z, .01)); m.add(o); return m;
}
const add = (parent, m, x, y, z, th) => { m.position.set(x, y, z); parent.add(m); if (th !== 0) contorno(m, th ?? 0.035); return m; };
const tex = cv => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const somar = (c, o = 0.3) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false });

// ——— céu ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sol: { value: 0 } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; uniform float sol; varying vec3 vd;
    void main(){ float y = clamp(vd.y,0.,1.); vec3 c = mix(hor, top, pow(y, .55));
      vec3 sd = normalize(vec3(.42,.07,-1.)); float d = dot(vd, sd);
      c = mix(c, vec3(1.,.93,.7), smoothstep(.9975,.998,d)*sol); c += vec3(1.,.62,.3)*smoothstep(.95,.998,d)*sol*.35;
      gl_FragColor = vec4(c,1.); }`,
});
scene.add(new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat));
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const luzCone = new THREE.PointLight('#fff2d0', 0, 9, 1.3); scene.add(luzCone);

// ——— terra: deserto com o rio Jordão correndo para o fundo, à esquerda ———
const mundo = new THREE.Group(); scene.add(mundo);
const RIO_X = [-7.5, -2.5];
{
  const sc = canvas(512, 512), g = sc.getContext('2d');
  g.fillStyle = '#d8b07a'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '150,100,60'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); }
  const t = tex(sc); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(40, 40);
  add(mundo, new THREE.Mesh(new THREE.PlaneGeometry(260, 260), toon('#ffffff', { map: t })), 10, 0, -60, 0).rotation.x = -Math.PI / 2;
  // montanhas ao fundo
  for (const [x, z, s, h, c] of [[-40, -110, 30, 14, '#b98a62'], [-5, -130, 40, 20, '#a97a56'], [35, -115, 34, 16, '#c4925f'], [70, -120, 30, 12, '#b98a62'], [-80, -120, 30, 16, '#a97a56']]) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(s, h, 7), toon(c)); add(mundo, m, x, h / 2, z, 0.2);
  }
  // o rio
  const rio = new THREE.Mesh(new THREE.PlaneGeometry(RIO_X[1] - RIO_X[0], 120), toon('#3f8fc8', { emissive: new THREE.Color('#1c5a8a'), emissiveIntensity: 0.5 }));
  rio.rotation.x = -Math.PI / 2; add(mundo, rio, (RIO_X[0] + RIO_X[1]) / 2, 0.02, -50, 0);
  for (const x of RIO_X) add(mundo, new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.12, 120), toon('#b08a5a')), x, 0.06, -50, 0);
  // brilhos na água
  const brilhoAgua = somar('#bfe6ff', 0.5);
  mundo.userData.brilhos = Array.from({ length: 40 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.04), brilhoAgua); m.rotation.x = -Math.PI / 2; mundo.add(m); m.userData.p = [lerp(RIO_X[0], RIO_X[1], rnd(i)), -rnd(i * 3) * 40]; return m; });
  // juncos na margem
  const verde = toon('#5f8a3a'), verde2 = toon('#7aa04a');
  for (let i = 0; i < 26; i++) { const z = 0.2 - i * 2.2 - rnd(i) * 1.5, x = RIO_X[1] + 0.15 + rnd(i * 5) * 0.4; for (let k = 0; k < 3; k++) add(mundo, new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.9 + rnd(i * 9 + k) * 0.6, 5), k % 2 ? verde : verde2), x + k * 0.12, 0.5, z + k * 0.1, 0.01); }
  // palmeiras
  const palmeira = (x, z, h) => {
    const tr = toon('#7a5236');
    for (let k = 0; k < 6; k++) add(mundo, new THREE.Mesh(new THREE.CylinderGeometry(0.16 - k * .012, 0.19 - k * .012, h / 6, 8), tr), x + Math.sin(k * .4) * .12, h / 12 + k * h / 6, z, 0.02);
    for (let k = 0; k < 7; k++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon(k % 2 ? '#4f8a3a' : '#6aa04a')); f.scale.set(1, 1, 0.25); f.rotation.set(0, k * 0.9, 1.9); const a = k * 0.9; add(mundo, f, x + Math.cos(a) * .8, h + 0.1, z + Math.sin(a) * .8, 0.02); f.lookAt(x + Math.cos(a) * 3, h - 1.2, z + Math.sin(a) * 3); f.rotateX(Math.PI / 2); }
  };
  palmeira(-1.0, -6, 4.2); palmeira(3.6, -3.2, 3.6); palmeira(-9.5, -9, 4.6); palmeira(5.8, -12, 4.0);
  // rochas
  for (const [x, z, s] of [[2.4, 1.2, .3], [4.6, 1.6, .5], [2.9, 3.2, .32], [-1.6, -7, .6], [6, -2, .8], [28, -1, .9], [32.5, -2.5, 1.2], [27, -6, 1.4], [33.5, 1.0, .4]]) add(mundo, new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), toon('#a9805a')), x, s * .45, z);
}
// os caminhos (o anunciado, ao lado do profeta; e o que chega ao Jordão)
function caminho(x0, z0, x1, z1, largura) {
  const g = new THREE.Group(); scene.add(g);
  const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz);
  g.position.set(x0, 0.03, z0); g.rotation.y = Math.atan2(-dx, -dz);
  const mat = toon('#f2dfb0', { emissive: new THREE.Color('#ffd27a'), emissiveIntensity: 0 });
  const faixa = new THREE.Mesh(new THREE.PlaneGeometry(largura, L), mat); faixa.rotation.x = -Math.PI / 2; faixa.geometry.translate(0, L / 2, 0); g.add(faixa);
  const pedras = [];
  for (let i = 0; i < 40; i++) for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16, 0), toon('#e8e0cc')); m.position.set(s * (largura / 2 + 0.15), 0.08, -i * L / 40); g.add(m); contorno(m, 0.02); pedras.push([m, i / 40]); }
  return {
    g, mat, mostrar(k, brilho = 0) {
      g.visible = k > 0.001; faixa.scale.y = Math.max(0.001, k); mat.emissiveIntensity = brilho;
      for (const [m, f] of pedras) { const v = clamp((k - f) * 8); m.visible = v > 0.01; m.scale.setScalar(Math.max(0.001, v)); }
    },
  };
}
const caminhoProfeta = caminho(30.6, 1.5, 44, -90, 1.6);
const caminhoJordao = caminho(1.6, 2.5, 14, -90, 1.8);

// camelo (só formas simples)
const camelo = new THREE.Group(); scene.add(camelo);
{
  const pelo = toon('#c99a62'), esc = toon('#a87a48');
  add(camelo, new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 10), pelo), 0, 1.55, 0).scale.set(1.5, 0.8, 0.75);
  add(camelo, new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 8), pelo), 0, 2.0, 0).scale.set(1, 0.9, 0.9);
  const pesc = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, 1.0, 8), pelo); add(camelo, pesc, 0.95, 2.1, 0); pesc.rotation.z = -0.6;
  add(camelo, new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), pelo), 1.35, 2.5, 0).scale.set(1.5, 0.8, 0.8);
  camelo.userData.pernas = [[-0.55, .25], [-0.4, -.25], [0.45, .25], [0.6, -.25]].map(([x, z]) => { const p = new THREE.Group(); p.position.set(x, 1.3, z); camelo.add(p); add(p, new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 1.3, 6), esc), 0, -0.65, 0, 0.02); return p; });
}
// favo de mel e abelhas
const favo = new THREE.Group(); scene.add(favo);
{
  add(favo, new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 0), toon('#a9805a')), 0, 0.2, 0);
  const mel = toon('#f2b233', { emissive: new THREE.Color('#8a5a08'), emissiveIntensity: 0.5 });
  for (let i = 0; i < 7; i++) { const a = i / 6 * Math.PI * 2, r = i ? 0.12 : 0; add(favo, new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.06, 6), mel), Math.cos(a) * r, 0.62, Math.sin(a) * r, 0.01); }
  favo.userData.abelhas = Array.from({ length: 5 }, () => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), toon('#f2c230')); favo.add(b); contorno(b, 0.008); return b; });
}
// pomba: desenho 2D no traço dos personagens, num cartão virado para a câmera
const pombaCv = canvas(480, 360), pombaTx = tex(pombaCv), pg = pombaCv.getContext('2d');
const pomba = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.6), new THREE.MeshBasicMaterial({ map: pombaTx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(pomba);
function desenhaPomba(bate) {
  const g = pg; g.clearRect(0, 0, 480, 360); g.lineJoin = 'round'; g.lineCap = 'round';
  const glow = g.createRadialGradient(240, 190, 30, 240, 190, 230); glow.addColorStop(0, 'rgba(255,248,210,.55)'); glow.addColorStop(1, 'rgba(255,248,210,0)'); g.fillStyle = glow; g.fillRect(0, 0, 480, 360);
  const asa = (s) => { g.beginPath(); g.moveTo(240, 190); const y = 190 - 150 * bate * s; g.quadraticCurveTo(240 + s * 0 - 20, y, 240 - 150, 190 - 120 * bate + 40 * (1 - bate)); g.quadraticCurveTo(160, 220, 240, 210); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); };
  // cauda
  g.beginPath(); g.moveTo(150, 205); g.lineTo(80, 180); g.lineTo(85, 240); g.closePath(); g.fillStyle = '#f2f2f2'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  asa(1);
  g.beginPath(); g.ellipse(230, 210, 100, 52, -0.1, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(330, 170, 42, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(366, 166); g.lineTo(402, 178); g.lineTo(366, 190); g.closePath(); g.fillStyle = '#f29a3a'; g.fill(); g.lineWidth = 8; g.stroke();
  g.beginPath(); g.arc(342, 162, 8, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
  g.globalAlpha = 0.9; asa(0.6); g.globalAlpha = 1;
  pombaTx.needsUpdate = true;
}
const halo = new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 12), somar('#fff2c0', 0.0)); scene.add(halo);

// ——— efeitos ———
const cone = new THREE.Group(); scene.add(cone);
const coneMat = somar('#fff0c0', 0.0), discoMat = somar('#fff2d0', 0.0);
{ const cm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.85, 10, 32, 1, true), coneMat); cm.position.set(0, 5, 0); cone.add(cm);
  const d = new THREE.Mesh(new THREE.CircleGeometry(1.0, 32), discoMat); d.rotation.x = -Math.PI / 2; d.position.y = 0.03; cone.add(d); }
const gotas = Array.from({ length: 50 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), somar('#ffe08a', 1)); scene.add(m); return m; });
// estouros: [t, posição, cor, água?]
const BURSTS = [[4.88, [30.3, 1.15, 0.25], '#ffe08a', 0], [14.16, [-3.2, 0.3, -1.0], '#bfe6ff', 1], [19.76, [-0.2, 2.6, 0.4], '#bfe6ff', 1],
  [36.72, [-1.0, 1.5, 0.4], '#bfe6ff', 1], [40.16, [-1.4, 2.9, 0.2], '#fff2c0', 0], [43.6, [3.0, 1.6, -6], '#ffe08a', 0]];
function estouros(t) {
  let b = null; for (const x of BURSTS) if (t >= x[0] && t < x[0] + 1.3) b = x;
  gotas.forEach((m, i) => {
    if (!b) { m.visible = false; return; }
    const k = (t - b[0]) / 1.3, a = rnd(i * 3.1) * 6.28, up = b[3] ? 1.2 + rnd(i * 7.7) * 1.4 : rnd(i * 7.7) * 2 - .6, sp = (b[3] ? 0.5 : 0.9) + rnd(i * 1.3) * 1.0;
    m.visible = true; m.material.color.set(b[2]); m.material.opacity = (1 - k) * (b[3] ? 1 : (1 - k));
    const gy = b[3] ? 4.5 : 0.6;
    m.position.set(b[1][0] + Math.cos(a) * sp * k * .8, b[1][1] + up * k - gy * k * k, b[1][2] + Math.sin(a) * sp * k * .5);
    m.scale.setScalar(b[3] ? 1.3 : 0.5 + 0.7 * (1 - k));
  });
}
const aneis = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.38, 32), somar('#e0f4ff', 0)); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
function ondas(t) {
  const ev = [[14.16, -3.2, -1.0], [36.72, -2.7, 0.2]].find(e => t >= e[0] && t < e[0] + 1.6);
  aneis.forEach((m, i) => { if (!ev) { m.visible = false; return; } const k = clamp((t - ev[0] - i * 0.25) / 1.3); m.visible = k > 0 && k < 1; m.position.set(ev[1], 0.05, ev[2]); m.scale.setScalar(0.5 + k * 3); m.material.opacity = 0.7 * (1 - k); });
}

// ——— personagens ———
const ELENCO = {
  joao: { pele: '#c9946a', manto: '#8a6440', pelos: true, faixa: '#4a2c18', cabelo: '#2a1a10', estilo: 'longo', barba: '#2a1a10' },
  profeta: { pele: '#e0b48c', manto: '#6a6a8a', barra: '#c9a441', capuz: '#4a4a6a', barba: '#f0ece4' },
  povo1: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#b5603c', cabelo: '#3a2418', estilo: 'curto' },
  povo2: { pele: '#b98a62', manto: '#a85e5e', barra: '#e6d3b0', cabelo: '#1e1612', estilo: 'longo' },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const c = canvas(600, 1000), tx = tex(c), geo = new THREE.PlaneGeometry(1.2, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx };
}
function pessoa(k, x, z, p, luz, y = 0, s = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(s);
  c.m.material.color.set(luz); drawRobed(c.g, p, ELENCO[k]); c.tx.needsUpdate = true;
}
const andar = (t, a, b, x0, x1) => ({ x: lerp(x0, x1, ease(t, a, b)), walk: t > a && t < b ? (t - a) * 9 : 0, bob: t > a && t < b ? -Math.abs(Math.sin((t - a) * 9)) * 0.012 : 0 });
const tremer = (t, a, b) => t > a && t < b ? Math.sin(t * 60) * 2.5 : 0;

// ——— câmera ———
function plano(t, a, b, p0, p1, l0, l1, fov = 42) { const k = sm((t - a) / (b - a)); cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k)); cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k), lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix(); }
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1, l0, l1 || l0, fov]);
const PX = 30, JX = -1.4, P1X = -0.15, P2X = 1.15;
// 1 · o profeta
P(0, 2.9, [PX + 0.4, 2.6, 11], [PX + 0.2, 2.3, 9.6], [PX, 1.7, -2], null, 46);
P(2.9, 5.8, [PX + 0.35, 1.5, 3.4], [PX + 0.38, 1.48, 3.0], [PX + 0.1, 1.4, 0], null, 40);
// 2 · o caminho
P(5.8, 9.2, [PX - 1.8, 3.4, 6.5], [PX - 1.6, 3.0, 5.6], [PX + 5, 0.6, -22], null, 44);
// 3 · João no deserto, junto ao Jordão
P(9.2, 11.4, [JX + 1.0, 1.6, 5.2], [JX + 0.8, 1.55, 4.6], [JX + 0.7, 1.3, 0], [JX + 0.2, 1.3, 0], 42);
P(11.4, 14.0, [0.8, 2.7, 10.5], [0.6, 2.5, 9.6], [-1.5, 1.2, -6], null, 46);
P(14.0, 15.9, [-1.6, 0.8, 4.6], [-1.7, 0.85, 4.1], [-3.0, 0.7, -2.5], null, 46);
// 4 · o povo chega e confessa
P(15.9, 18.6, [0.6, 2.2, 9.5], [0.5, 2.1, 8.8], [0.2, 1.2, -1], null, 44);
P(18.6, 20.9, [(JX + P1X) / 2, 1.45, 5.0], [(JX + P1X) / 2, 1.42, 4.6], [(JX + P1X) / 2, 1.3, 0], null, 40);
// 5 · a vida simples
P(20.9, 23.3, [JX + 0.45, 1.5, 3.4], [JX + 0.42, 1.48, 3.0], [JX, 1.35, 0], null, 40);
P(23.3, 24.9, [0.2, 2.0, 9.0], [0.0, 1.9, 8.3], [0.2, 1.4, -2], null, 44);
P(24.9, 26.0, [JX + 0.2, 0.95, 2.1], [JX + 0.15, 0.92, 1.8], [JX, 0.78, 0], null, 38);
P(26.0, 27.5, [-0.15, 0.85, 2.3], [-0.2, 0.8, 2.0], [-0.45, 0.5, 0.8], null, 38);
// 6 · alguém mais forte vem depois
P(27.5, 30.0, [JX + 0.45, 1.5, 3.6], [JX + 0.4, 1.48, 3.2], [JX, 1.35, 0], null, 40);
P(30.0, 32.6, [JX + 0.9, 1.5, 1.6], [JX + 1.0, 1.45, 1.0], [6.2, 1.1, -26], [5.4, 1.1, -22], 30);
P(32.6, 35.7, [JX + 0.45, 1.4, 3.4], [JX + 0.42, 1.36, 3.0], [JX, 1.25, 0], null, 40);
// 7 · água e Espírito
P(35.7, 38.4, [JX + 0.55, 1.4, 4.0], [JX + 0.5, 1.38, 3.6], [JX - 0.2, 1.25, 0], null, 40);
P(38.4, 41.0, [JX + 0.8, 0.55, 5.6], [JX + 0.7, 0.6, 5.0], [JX, 2.7, 0], null, 50);
// 8 · o caminho certo chega
P(41.0, DUR, [0.9, 2.1, 9.5], [0.8, 2.0, 8.6], [1.4, 1.3, -8], null, 46);

const AMB = {
  tarde: { top: '#3a2f7a', hor: '#f2a65a', sol: 1, hs: '#ffd9b0', hg: '#8a5a3a', hi: 2.2, kc: '#ffb070', ki: 2.0, luz: '#ffe6c8' },
  dia: { top: '#3f7fd0', hor: '#ffe6bf', sol: 0, hs: '#fff4e0', hg: '#b08a5a', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff4e6' },
  ouro: { top: '#5a6fc0', hor: '#ffc27a', sol: 1, hs: '#ffe6c8', hg: '#a07a50', hi: 2.3, kc: '#ffc890', ki: 2.1, luz: '#fff0dc' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor); skyMat.uniforms.sol.value = a.sol;
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki;
}

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  const n = cenaDe(t);
  for (const c of Object.values(cards)) c.m.visible = false;
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  const amb = n <= 2 ? AMB.tarde : n === 8 ? AMB.ouro : AMB.dia; ambiente(amb);
  const L = amb.luz, B = s => blinkAt(t, s);
  cone.visible = false; luzCone.intensity = 0; camelo.visible = false; favo.visible = false; pomba.visible = false; halo.material.opacity = 0;
  mundo.userData.brilhos.forEach((m, i) => { const [x, z] = m.userData.p; m.position.set(x + Math.sin(t * 1.3 + i) * .15, 0.04, z + ((t * 0.9 + i * 2) % 8) - 4); m.material.opacity = 0.35 + 0.25 * Math.sin(t * 3 + i); });
  caminhoProfeta.mostrar(n === 2 ? ease(t, 7.6, 8.9) : 0, n === 2 ? 0.5 * ease(t, 8.3, 8.9) : 0);
  caminhoJordao.mostrar(n >= 3 ? 1 : 0, n === 6 ? 0.25 * ease(t, 30.0, 31.0) : n === 8 ? 0.6 * ease(t, 43.2, 44.0) : 0);
  const acender = (x, z, t0) => { const k = ease(t, t0, t0 + 0.4); cone.visible = k > 0; cone.position.set(x, 0, z); coneMat.opacity = 0.2 * k; discoMat.opacity = 0.35 * k; luzCone.position.set(x, 2.4, z + 0.6); luzCone.intensity = 8 * k; return k; };

  if (n <= 2) {
    const brilha = n === 1 ? 1 + ease(t, 4.7, 5.1) : 2;
    const aponta = n === 2 && t > 6.0;
    pessoa('profeta', PX, 0, { e: talk(t, 6.0, 9.0) && n === 2 ? 'talk' : t > 4.9 ? 'happy' : 'focus', blink: B(7), look: aponta ? 1 : 0.3, pergaminho: aponta ? 0 : brilha, armR: aponta ? 0.2 : 1.1, bendR: aponta ? 0.12 : 1.4, armL: aponta ? 1.9 : 0.2, bendL: aponta ? 0.05 : 0.12 }, L);
    if (aponta) cards.profeta.g && 0;
  } else if (n === 3) {
    const w = andar(t, 9.3, 10.6, 0.8, JX);
    const prega = t > 12.5 && t < 14.0, batiza = t > 14.0;
    pessoa('joao', w.x, 0, { e: talk(t, 12.5, 15.8) ? 'talk' : 'focus', blink: B(1), look: batiza ? -1 : 0, walk: w.walk, bob: w.bob, armL: prega ? 2.5 : batiza ? 1.4 : 0.2, bendL: prega ? 0.35 : 0.2, armR: prega ? 2.5 : 0.2, bendR: prega ? 0.35 : 0.12 }, L);
  } else if (n === 4) {
    const w1 = andar(t, 16.0, 18.4, 4.0, P1X), w2 = andar(t, 16.3, 18.8, 5.4, P2X);
    const confessa = t > 19.1 && t < 19.8, limpo = t > 20.2;
    pessoa('joao', JX, 0, { e: talk(t, 18.8, 19.6) ? 'talk' : 'focus', blink: B(1), look: 1, armR: t > 19.5 ? 1.6 : 0.2, bendR: t > 19.5 ? 0.5 : 0.12 }, L);
    pessoa('povo1', w1.x, 0.3, { e: limpo ? 'happy' : confessa || t > 18.8 ? 'sad' : 'neutral', blink: confessa || B(3), look: -1, walk: w1.walk, bob: w1.bob, lean: t > 18.9 && t < 20.0 ? -14 : 0 }, L);
    pessoa('povo2', w2.x, 0.1, { e: limpo ? 'happy' : 'neutral', blink: B(4), look: -1, walk: w2.walk, bob: w2.bob }, L);
  } else if (n === 5) {
    camelo.visible = t > 22.8 && t < 25.2;
    if (camelo.visible) { const k = ease(t, 22.9, 25.1); camelo.position.set(lerp(6.5, -2.0, k), 0, -2.4); camelo.rotation.y = Math.PI; camelo.userData.pernas.forEach((p, i) => p.rotation.z = Math.sin(t * 8 + i * Math.PI / 2) * 0.35); }
    favo.visible = t > 25.9; favo.position.set(-0.45, 0, 0.8);
    favo.userData.abelhas.forEach((b, i) => { const a = t * (3 + i * .6) + i * 2; b.position.set(Math.cos(a) * (.25 + i * .05), 0.75 + Math.sin(a * 1.7) * .12, Math.sin(a) * (.2 + i * .04)); });
    pessoa('joao', JX, 0, { e: t > 26.0 ? 'happy' : 'focus', blink: B(1), look: t > 23.3 && t < 24.9 ? 1 : 0, armR: t > 26.0 ? 1.0 : 0.2, bendR: t > 26 ? 0.6 : 0.12 }, L);
  } else if (n === 6) {
    const vem = ease(t, 30.4, 35.6);
    if (t > 30.4) pessoa('jesus', lerp(7.4, 4.6, vem), lerp(-30, -18, vem), { e: 'happy', blink: B(2), walk: (t - 30.4) * 7, brilho: 1 }, '#fffaf0', 0, 1.0);
    halo.visible = t > 30.4; halo.material.opacity = 0.18 * ease(t, 30.4, 31.0) * (1 + 0.3 * ease(t, 32.0, 32.6)); halo.position.set(lerp(7.4, 4.6, vem), 1.1, lerp(-30, -18, vem)); halo.scale.setScalar(1.4);
    const aponta = t > 29.3 && t < 33.8, curva = t > 34.2;
    pessoa('joao', JX, 0, { e: talk(t, 27.5, 30.0) ? 'talk' : curva ? 'neutral' : 'focus', blink: curva || B(1), look: aponta ? 1 : 0, lean: curva ? 4 : 0, bob: curva ? 0.03 * ease(t, 34.2, 34.8) : 0, armR: aponta ? 1.9 : curva ? 0.55 : 0.2, bendR: aponta ? 0.05 : curva ? -1.9 : 0.12, armL: curva ? 0.55 : 0.2, bendL: curva ? -1.9 : 0.12 }, L);
  } else if (n === 7) {
    const k = acender(JX, 0, 39.5);
    pomba.visible = t > 38.6;
    if (pomba.visible) { const d = ease(t, 38.6, 40.3); pomba.position.set(lerp(JX - 2.2, JX + 0.05, d), lerp(7.0, 3.0, d) + Math.sin(t * 6) * 0.04, lerp(-2.5, 0.25, d)); pomba.lookAt(cam.position); desenhaPomba(0.5 + 0.5 * Math.sin(t * 16)); }
    const agua = t > 36.4 && t < 37.6;
    pessoa('joao', JX, 0, { e: t > 39.8 ? 'happy' : talk(t, 35.7, 38.5) ? 'talk' : 'focus', blink: B(1), look: -0.4, armL: agua ? 0.9 : t > 39.8 ? 2.5 : 0.2, bendL: agua ? 1.2 : 0.3, armR: agua ? 0.9 : t > 39.8 ? 2.5 : 0.2, bendR: agua ? 1.2 : 0.3, brilho: k }, k > 0 ? '#fffaf0' : L);
  } else {
    const vem = ease(t, 41.0, DUR);
    pessoa('jesus', lerp(4.6, 3.4, vem), lerp(-14, -8, vem), { e: 'happy', blink: B(2), walk: (t - 41) * 7, brilho: 1 }, '#fffaf0');
    halo.visible = true; halo.material.opacity = 0.2; halo.position.set(lerp(4.6, 3.4, vem), 1.1, lerp(-14, -8, vem)); halo.scale.setScalar(1.3);
    pessoa('joao', -0.55, 0, { e: 'happy', blink: B(1), look: 1, armR: t > 43.3 ? 1.9 : 0.2, bendR: t > 43.3 ? 0.05 : 0.12 }, L);
    pessoa('povo1', 0.6, 0.3, { e: t > 42.3 ? 'happy' : 'neutral', blink: B(3), look: 1 }, L);
  }
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.y = Math.atan2(cam.position.x - c.m.position.x, cam.position.z - c.m.position.z);
  estouros(t); ondas(t);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
