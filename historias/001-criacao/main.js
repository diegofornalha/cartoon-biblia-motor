// 001 · A Criação — estilo Cartoon 3D (personagens 2D num mundo 3D toon). Deus aparece só como luz.
// Linha do tempo = narração (001_criacao.mp3); cada evento cai no segundo da palavra dele.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 63.12;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const mixc = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), clamp(k)).getHexString();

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
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sol: { value: 0 }, estrelas: { value: 0 }, t: { value: 0 } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; uniform float sol, estrelas, t; varying vec3 vd;
    float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
    void main(){ float y = clamp(vd.y,-.2,1.); vec3 c = mix(hor, top, pow(max(y,0.), .55));
      vec3 q = floor(vd*380.); float tw = .6 + .4 * sin(t * 3. + h(q) * 40.);
      c += vec3(step(.9958, h(q)) * smoothstep(.02,.25,vd.y)) * estrelas * tw;
      vec3 sd = normalize(vec3(.3,.06,-1.)); float d = dot(vd, sd);
      c = mix(c, vec3(1.,.9,.6), smoothstep(.9975,.998,d)*sol); c += vec3(1.,.55,.25)*smoothstep(.93,.998,d)*sol*.45;
      gl_FragColor = vec4(c,1.); }`,
});
scene.add(new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat));
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);

// ——— o vazio: névoa escura que gira devagar ———
const nevoa = Array.from({ length: 60 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.6 + rnd(i) * 1.4, 12, 8), new THREE.MeshBasicMaterial({ color: '#1a1830', transparent: true, opacity: 0.35, depthWrite: false })); scene.add(m); return m; });
// a luz: um ponto que cresce e explode
const luzBola = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), somar('#fff6d8', 0)); scene.add(luzBola);
const luzHalo = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), somar('#ffe6a0', 0)); scene.add(luzHalo);

// ——— o mar ———
const mar = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), toon('#3a8ad0', { emissive: new THREE.Color('#164a80'), emissiveIntensity: 0.45 }));
mar.rotation.x = -Math.PI / 2; scene.add(mar);
const brilhos = Array.from({ length: 70 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.05), somar('#d8f0ff', 0.5)); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
const nuvens = [];
for (const [x, y, z, s] of [[-14, 9, -40, 3], [10, 11, -50, 4], [26, 8, -60, 3.5], [-30, 12, -70, 4.5], [2, 14, -80, 5]]) {
  const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  const m = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.35 });
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(new THREE.SphereGeometry(s * .5 * k, 14, 10), m), dx * s * .6, dy * s * .6, 0, 0.05).scale.set(1.3, .8, .8);
  nuvens.push(g);
}

// ——— a terra: uma ilha que emerge, com o jardim ———
const ilha = new THREE.Group(); scene.add(ilha);
const IZ = -4;
{
  add(ilha, new THREE.Mesh(new THREE.CylinderGeometry(9.5, 10.5, 3, 40), toon('#d8b878')), 0, -1.55, IZ, 0.06);
  add(ilha, new THREE.Mesh(new THREE.CylinderGeometry(8.8, 9.5, 0.2, 40), toon('#6fb05a')), 0, -0.1, IZ, 0.04);
  for (const [x, z, r, h, c] of [[-5, -10, 3.2, 1.6, '#5f9a4e'], [4.5, -11, 3.8, 2.0, '#6aa85a'], [0, -12.5, 4.5, 2.6, '#579048']]) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon(c)); m.scale.set(r, h, r * .6); add(ilha, m, x, -0.05, z, 0.03);
  }
  // rio do jardim
  const rio = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 9), toon('#4a9ae0', { emissive: new THREE.Color('#1c5a90'), emissiveIntensity: 0.5 })); rio.rotation.x = -Math.PI / 2; rio.rotation.z = 0.35; add(ilha, rio, 3.2, 0.02, IZ - 1.5, 0);
}
// o que brota: grama, flores, árvores com frutos (cada um com o instante em que nasce)
const brota = [];
{
  const g1 = toon('#4f9a3e'), g2 = toon('#7ac45a');
  for (let i = 0; i < 70; i++) { const a = rnd(i) * 6.28, r = Math.sqrt(rnd(i * 3)) * 8; const m = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.35, 4), i % 2 ? g1 : g2); add(ilha, m, Math.cos(a) * r, 0.17, IZ + Math.sin(a) * r * .9, 0.008); brota.push([m, 17.4 + rnd(i * 5) * 1.2]); }
  const cores = ['#f2c230', '#e86e78', '#ffffff', '#b88ae0'];
  for (let i = 0; i < 50; i++) { const a = rnd(i + 99) * 6.28, r = 1.5 + Math.sqrt(rnd(i * 7 + 1)) * 6.8; const m = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), toon(cores[i % 4])); add(ilha, m, Math.cos(a) * r, 0.12, IZ + Math.sin(a) * r * .9, 0.01); brota.push([m, 18.6 + rnd(i * 11) * 1.4]); }
  for (const [x, z, s, i] of [[-3.8, -4.5, 1.2, 0], [4.2, -6, 1.4, 1], [-6.2, -8.5, 1.5, 2], [1.0, -9.5, 1.3, 3], [6.5, -1.5, 1.0, 4], [-6.6, -1.0, 1.0, 5]]) {
    const g = new THREE.Group(); g.position.set(x, 0, z + IZ + 4); ilha.add(g);
    add(g, new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.2 * s, 1.6 * s, 8), toon('#6b4a30')), 0, 0.8 * s, 0);
    for (let k = 0; k < 4; k++) add(g, new THREE.Mesh(new THREE.IcosahedronGeometry(0.65 * s, 0), toon(['#4f9a3e', '#6ab04e'][k % 2])), Math.cos(k * 1.7) * .45 * s, (1.85 + (k % 2) * .35) * s, Math.sin(k * 1.7) * .3 * s);
    for (let k = 0; k < 5; k++) add(g, new THREE.Mesh(new THREE.SphereGeometry(0.09 * s, 8, 6), toon(i % 2 ? '#e0453c' : '#f2a030')), Math.cos(k * 2.3) * .6 * s, (1.7 + (k % 3) * .25) * s, Math.sin(k * 2.3) * .5 * s + .3 * s, 0.01);
    brota.push([g, 17.8 + i * 0.25]);
  }
}

{ // canteiro na frente da câmera das plantas
  const g1 = toon('#4f9a3e'), g2 = toon('#7ac45a'), cores = ['#f2c230', '#e86e78', '#ffffff', '#b88ae0'];
  for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.32, 4), i % 2 ? g1 : g2); add(ilha, m, -0.8 + rnd(i * 13) * 2.6, 0.16, IZ + 2.4 + rnd(i * 17) * 3.4, 0.008); brota.push([m, 17.35 + rnd(i * 19) * 0.5]); }
  for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), toon(cores[i % 4])); add(ilha, m, -0.6 + rnd(i * 23) * 2.4, 0.12, IZ + 2.6 + rnd(i * 29) * 3, 0.01); brota.push([m, 17.8 + rnd(i * 31) * 0.6]); }
  const g = new THREE.Group(); g.position.set(0.1, 0, -1.6); ilha.add(g);
  add(g, new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 1.0, 8), toon('#6b4a30')), 0, 0.5, 0);
  for (let k = 0; k < 3; k++) add(g, new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), toon(['#4f9a3e', '#6ab04e'][k % 2])), Math.cos(k * 2.1) * .3, 1.15 + (k % 2) * .2, Math.sin(k * 2.1) * .2);
  brota.push([g, 17.5]);
}

// ——— os bichos ———
const bichos = new THREE.Group(); scene.add(bichos);
function ovelha() { const g = new THREE.Group(); const l = toon('#f4f0e6'), p = toon('#3a2e2a');
  for (const [x, y, z] of [[0, .55, 0], [.22, .6, .1], [-.22, .6, -.1], [0, .7, 0]]) add(g, new THREE.Mesh(new THREE.SphereGeometry(.28, 12, 8), l), x, y, z, .02);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.15, 10, 8), p), .42, .7, 0, .015).scale.set(1.2, 1, .9);
  for (const [x, z] of [[.18, .12], [.18, -.12], [-.18, .12], [-.18, -.12]]) add(g, new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .4, 6), p), x, .2, z, .01);
  return g; }
function leao() { const g = new THREE.Group(); const c = toon('#e0a050'), j = toon('#a8602a');
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.4, 14, 10), c), 0, .65, 0, .02).scale.set(1.5, .9, .9);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.36, 14, 10), j), .55, .95, 0, .02);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.24, 12, 8), c), .68, .95, 0, .015);
  for (const [x, z] of [[.35, .18], [.35, -.18], [-.35, .18], [-.35, -.18]]) add(g, new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .5, 6), c), x, .25, z, .015);
  return g; }
function coelho() { const g = new THREE.Group(); const c = toon('#c9a07a'), rosa = toon('#f0a0b0'), preto = new THREE.MeshBasicMaterial({ color: '#241726' });
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.2, 12, 10), c), 0, .2, 0, .014).scale.set(1.25, 1, 1);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), toon('#ffffff')), -.25, .24, 0, .01);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 10), c), .2, .36, 0, .014);
  for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), c); o.scale.set(1, 3.6, .55); add(g, o, .17, .6, s * .06, .01); const i = new THREE.Mesh(new THREE.SphereGeometry(.03, 8, 6), rosa); i.scale.set(1, 3.2, .4); add(g, i, .19, .6, s * .06, 0); }
  for (const s of [-1, 1]) add(g, new THREE.Mesh(new THREE.SphereGeometry(.02, 6, 4), preto), .3, .39, s * .06, 0);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.022, 6, 4), rosa), .33, .34, 0, 0);
  return g; }
function peixe(cor) { const g = new THREE.Group(); const c = toon(cor);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.22, 12, 8), c), 0, 0, 0, .015).scale.set(1.5, .8, .5);
  const r = new THREE.Mesh(new THREE.ConeGeometry(.16, .25, 4), c); r.rotation.z = Math.PI / 2; add(g, r, -.38, 0, 0, .012);
  return g; }
const BICHOS = [
  ...[[-1.4, 0.9, -2.3, -1.6], [-0.5, 0.1, -3.1, -2.6], [1.5, 0.8, 2.5, -2.4]].map(([x, z, x2, z2], i) => ({ m: ovelha(), x, z, x2, z2, t0: 27.5 + i * 0.2, vai: 0.4 })),
  { m: leao(), x: 0.5, z: -0.7, x2: 3.2, z2: -2.2, t0: 27.9, vai: 0.3 },
  ...[[-1.0, 1.5, -1.9, -0.9], [0.5, 1.6, 2.0, -1.0]].map(([x, z, x2, z2], i) => ({ m: coelho(), x, z, x2, z2, t0: 28.1 + i * 0.15, vai: 0.8 })),
];
BICHOS.forEach(b => bichos.add(b.m));
const PEIXES = [['#f29a3a', -0.2, 10.2, 25.9], ['#4ac0e0', 0.8, 10.8, 26.3], ['#e8c040', 0.5, 10.4, 26.7], ['#f29a3a', 1.0, 10.5, 27.1]].map(([c, x, z, t0]) => { const m = peixe(c); m.scale.setScalar(0.55); scene.add(m); return { m, x, z, t0 }; });

// pássaros: desenho 2D no traço dos personagens
function passaro(cor) {
  const cv = canvas(320, 240), tx = tex(cv), g = cv.getContext('2d');
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.45), new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m);
  m.userData.draw = bate => {
    g.clearRect(0, 0, 320, 240); g.lineJoin = 'round'; g.lineWidth = 8; g.strokeStyle = INK;
    const asa = s => { g.beginPath(); g.moveTo(160, 130); g.quadraticCurveTo(130, 130 - 90 * bate * s, 60, 130 - 70 * bate * s + 20); g.quadraticCurveTo(110, 150, 160, 140); g.closePath(); g.fillStyle = cor; g.fill(); g.stroke(); };
    asa(1);
    g.beginPath(); g.ellipse(160, 140, 62, 34, -0.1, 0, 7); g.fillStyle = cor; g.fill(); g.stroke();
    g.beginPath(); g.arc(222, 116, 28, 0, 7); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(246, 112); g.lineTo(272, 120); g.lineTo(246, 128); g.closePath(); g.fillStyle = '#f2a030'; g.fill(); g.lineWidth = 6; g.stroke();
    g.beginPath(); g.arc(230, 110, 5, 0, 7); g.fillStyle = INK; g.fill();
    tx.needsUpdate = true;
  };
  return m;
}
const PASSAROS = ['#5ab0e8', '#f2c230', '#e86e78', '#ffffff', '#7ac45a'].map((c, i) => ({ m: passaro(c), i }));

// ——— Adão e Eva ———
const ELENCO = {
  adao: { pele: '#c9946a', manto: '#6a8a4a', barra: '#b5603c', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  eva: { pele: '#e2b98f', manto: '#c98a5a', barra: '#6a8a4a', cabelo: '#6b3a20', estilo: 'longo' },
};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const c = canvas(600, 1000), tx = tex(c), geo = new THREE.PlaneGeometry(1.2, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx };
}
function pessoa(k, x, z, p, luz, s = 1) {
  const c = cards[k]; c.m.visible = s > 0.01; c.m.position.set(x, 0, z); c.m.material.opacity = s;
  c.m.material.color.set(luz); drawRobed(c.g, p, ELENCO[k]); c.tx.needsUpdate = true;
}
const AX = -0.7, EX = 0.7;

// faíscas (nascimento de Adão e Eva, a luz)
const pontos = Array.from({ length: 60 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), somar('#ffe08a', 1)); scene.add(m); return m; });
const BURSTS = [[9.27, [0, 4, -10], '#fff6d8', 6], [36.92, [AX, 2.45, -0.2], '#ffe9a8', 1.4], [38.08, [EX, 2.45, -0.2], '#ffe9a8', 1.4]];
function estouros(t) {
  let b = null; for (const x of BURSTS) if (t >= x[0] && t < x[0] + 1.3) b = x;
  pontos.forEach((m, i) => {
    if (!b) { m.visible = false; return; }
    const k = (t - b[0]) / 1.3, a = rnd(i * 3.1) * 6.28, e = rnd(i * 7.7) * 2 - 1, sp = (0.5 + rnd(i * 1.3)) * b[3];
    m.visible = true; m.material.color.set(b[2]); m.material.opacity = 1 - k;
    m.position.set(b[1][0] + Math.cos(a) * sp * k, b[1][1] + e * sp * k * .7 + k * .5, b[1][2] + Math.sin(a) * sp * k * .5);
    m.scale.setScalar((0.6 + 0.8 * (1 - k)) * (b[3] > 2 ? 3 : 1));
  });
}
const veu = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthTest: false, depthWrite: false }));
veu.position.z = -0.3; veu.renderOrder = 999; cam.add(veu);

// ——— câmera ———
function plano(t, a, b, p0, p1, l0, l1, fov = 42) { const k = sm((t - a) / (b - a)); cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k)); cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k), lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix(); }
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1, l0, l1 || l0, fov]);
P(0, 8.2, [0, 2, 12], [0, 2.2, 8], [0, 2.5, -10], null, 48);                 // o vazio
P(8.2, 12.2, [0, 2.2, 8], [0, 2.4, 6.5], [0, 3.8, -10], [0, 3.0, -10], 50);  // haja luz
P(12.2, 15.0, [0, 0.7, 14], [0, 0.8, 12.5], [0, 1.2, -20], null, 46);        // o céu e as águas
P(15.0, 17.3, [0, 3.4, 16], [0, 3.0, 14], [0, 0.4, -4], null, 46);           // a terra surge
P(17.3, 21.3, [1.6, 1.1, 4.0], [1.1, 1.0, 3.2], [0, 0.6, -2], null, 46);      // as plantas brotam
P(21.3, 24.1, [0, 4.0, 15], [0, 3.6, 13.5], [0, 1.0, -4], null, 46);         // a vida vem
P(24.1, 27.4, [0.5, 0.45, 13.6], [0.4, 0.5, 12.9], [0.5, 0.75, 6], null, 48);       // peixes e pássaros
P(27.4, 32.9, [0.1, 1.9, 9.6], [0.0, 1.8, 8.6], [0.1, 0.5, -0.2], null, 46);    // os bichos da terra
P(32.9, 36.0, [0, 3.0, 11], [0, 2.6, 9.6], [0, 1.0, -3], null, 44);           // quase perfeito
P(36.0, 38.0, [AX + 0.4, 1.5, 3.3], [AX + 0.38, 1.48, 3.0], [AX, 1.35, 0], null, 40); // Adão
P(38.0, 39.7, [EX - 0.4, 1.5, 3.3], [EX - 0.38, 1.48, 3.0], [EX, 1.35, 0], null, 40); // Eva
P(39.7, 44.2, [0, 1.6, 7.2], [0, 1.55, 6.4], [0, 1.3, -1], null, 42);         // o jardim
P(44.2, 48.0, [-1.2, 1.2, 7.5], [-1.0, 1.2, 6.8], [0.6, 1.4, -6], null, 44);  // o sétimo dia
P(48.0, 52.3, [0, 1.55, 6.4], [0, 1.5, 5.8], [0, 1.25, 0], null, 40);          // descansa
P(52.3, 57.6, [0, 4.5, 12], [0, 5.5, 14], [0, 1.0, -4], null, 46);            // criar…
P(57.6, 60.7, [0, 3.0, 10], [0, 3.2, 10.5], [0, 7.0, -30], null, 50);        // …se maravilhar
P(60.7, DUR, [0, 6, 16], [0, 9, 24], [0, 1.0, -6], null, 46);                // silêncio

const AMB = {
  vazio: { top: '#030308', hor: '#07070f', sol: 0, est: 0, hs: '#202030', hg: '#101018', hi: 0.3, kc: '#404060', ki: 0.2 },
  dia: { top: '#3f86d8', hor: '#cfeaff', sol: 0, est: 0, hs: '#fff6e6', hg: '#7a9a6a', hi: 2.4, kc: '#fff0d8', ki: 2.2 },
  tarde: { top: '#5a5ab0', hor: '#ffb070', sol: 1, est: 0, hs: '#ffd9b0', hg: '#8a6a50', hi: 2.0, kc: '#ffb070', ki: 2.0 },
  noite: { top: '#0a1030', hor: '#2a3a70', sol: 0, est: 1, hs: '#7a86c8', hg: '#2a2c3a', hi: 1.2, kc: '#b8c4ff', ki: 1.0 },
};
function ambiente(a, b, k = 0) {
  const c = (x, y) => mixc(x, y, k);
  skyMat.uniforms.top.value.set(c(a.top, b.top)); skyMat.uniforms.hor.value.set(c(a.hor, b.hor)); skyMat.uniforms.sol.value = lerp(a.sol, b.sol, k); skyMat.uniforms.estrelas.value = lerp(a.est, b.est, k);
  hemi.color.set(c(a.hs, b.hs)); hemi.groundColor.set(c(a.hg, b.hg)); hemi.intensity = lerp(a.hi, b.hi, k); key.color.set(c(a.kc, b.kc)); key.intensity = lerp(a.ki, b.ki, k);
}

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  skyMat.uniforms.t.value = t;
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  // céu e luz
  if (t < 9.27) ambiente(AMB.vazio, AMB.vazio);
  else if (t < 44.2) ambiente(AMB.vazio, AMB.dia, ease(t, 9.27, 9.55));
  else if (t < 52.3) ambiente(AMB.dia, AMB.tarde, ease(t, 44.3, 46.5));
  else ambiente(AMB.tarde, AMB.noite, ease(t, 52.4, 57.0));
  const L = '#' + hemi.color.getHexString();
  // vazio
  const escuro = t < 9.27 ? 1 : 0;
  nevoa.forEach((m, i) => { m.visible = escuro > 0.02; const a = rnd(i) * 6.28 + t * (0.05 + rnd(i * 2) * .06); const r = 3 + rnd(i * 5) * 9; m.position.set(Math.cos(a) * r, 0.5 + rnd(i * 3) * 7, -6 + Math.sin(a) * r * .6); m.material.opacity = 0.35 * escuro * (0.6 + 0.4 * Math.sin(t * .7 + i)); });
  const kl = ease(t, 8.2, 9.2), boom = t > 9.27 ? 1 - ease(t, 9.27, 10.6) : 1;
  luzBola.visible = t > 8.1 && t < 10.6; luzBola.position.set(0, 4, -10); luzBola.scale.setScalar(0.05 + kl * 0.6 + (t > 9.27 ? ease(t, 9.27, 10.2) * 6 : 0)); luzBola.material.opacity = 0.9 * boom;
  luzHalo.visible = luzBola.visible; luzHalo.position.copy(luzBola.position); luzHalo.scale.setScalar(luzBola.scale.x * 2.4 + 0.3); luzHalo.material.opacity = 0.35 * kl * boom;
  // mar e céu separados
  const kMar = ease(t, 12.8, 14.2);
  mar.visible = t > 12.6; mar.position.y = lerp(-6, -0.3, kMar);
  brilhos.forEach((m, i) => { m.visible = mar.visible; m.position.set((rnd(i) - .5) * 40, mar.position.y + 0.02, -rnd(i * 3) * 50 + 12 + ((t * .6 + i) % 4)); m.material.opacity = (0.3 + 0.25 * Math.sin(t * 3 + i)) * kMar; });
  nuvens.forEach((g, i) => { const k = ease(t, 13.3 + i * 0.15, 14.3 + i * .15); g.visible = k > 0.01; g.scale.setScalar(Math.max(.001, k)); g.position.x += 0; });
  // terra e plantas
  const kTerra = ease(t, 15.0, 16.4);
  ilha.visible = t > 14.9; ilha.position.y = lerp(-3.4, 0, kTerra);
  for (const [m, t0] of brota) { const k = ease(t, t0, t0 + 0.7); m.visible = k > 0.01; m.scale.setScalar(Math.max(.001, k)); }
  // peixes saltando
  PEIXES.forEach(p => { const k = (t - p.t0) / 1.1; p.m.visible = k > 0 && k < 1 && t < 33; if (p.m.visible) { p.m.position.set(p.x + k * 0.6, -0.3 + Math.sin(k * Math.PI) * 0.75, p.z); p.m.rotation.z = Math.cos(k * Math.PI) * 0.9; } });
  // pássaros voando
  PASSAROS.forEach(({ m, i }) => { const k = t - 26.4 - i * 0.18; m.visible = k > 0 && t < 52.3; if (!m.visible) return; if (t < 27.4) m.position.set(-1.6 + ((k * 1.5 + i * 0.75) % 4.2), 1.35 + i * 0.22 + Math.sin(k * 2 + i) * 0.12, 9.6 - i * 0.3); else m.position.set(-8 + ((k * 2.2 + i * 3) % 16), 3.0 + i * 0.5 + Math.sin(k * 2 + i) * 0.3, 2 - i * 1.6); m.lookAt(cam.position); m.userData.draw(0.5 + 0.5 * Math.sin(t * 14 + i)); });
  // bichos da terra
  BICHOS.forEach(b => { const k = ease(t, b.t0, b.t0 + 0.5); b.m.visible = k > 0.01; b.m.scale.setScalar(Math.max(.001, k)); const anda = t > b.t0 + 0.6 && t < 44 ? Math.sin((t - b.t0) * 0.6) * b.vai : 0; const depois = t >= 36.0; b.m.position.set((depois ? b.x2 : b.x) + anda, Math.abs(Math.sin(t * 6 + b.x)) * (t < 44 && b.vai > .5 ? .06 : 0), depois ? b.z2 : b.z); b.m.rotation.y = Math.cos((t - b.t0) * 0.6) > 0 ? 0 : Math.PI; });
  // Adão e Eva
  const B = s => blinkAt(t, s);
  for (const c of Object.values(cards)) c.m.visible = false;
  if (t > 36.6) {
    const ka = ease(t, 36.8, 37.5), ke = ease(t, 38.0, 38.7), descansa = t > 46.6;
    const brA = t < 38.5 ? 1 - ease(t, 37.6, 38.5) : 0, brE = t < 39.6 ? 1 - ease(t, 38.8, 39.6) : 0;
    pessoa('adao', AX, 0, { e: descansa ? 'happy' : t > 37.4 ? 'surprised' : 'happy', blink: descansa ? t > 47.5 : B(1), look: t > 38.3 ? 1 : 0, brilho: brA, armR: t > 39.7 && t < 44 ? 0.6 : 0.2, bendR: t > 39.7 && t < 44 ? -1.2 : 0.12 }, L, ka);
    if (t > 37.9) pessoa('eva', EX, 0, { e: t > 38.9 ? 'happy' : 'surprised', blink: descansa ? t > 47.5 : B(2), look: -1, brilho: brE, armL: t > 39.7 && t < 44 ? 0.6 : 0.2, bendL: t > 39.7 && t < 44 ? -1.2 : 0.12 }, L, ke);
    for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.y = Math.atan2(cam.position.x - c.m.position.x, cam.position.z - c.m.position.z);
  }
  estouros(t);
  veu.material.color.set(t > 60 ? '#000000' : '#fff6dc');
  veu.material.opacity = t > 60 ? ease(t, 61.6, 63.1) : t >= 9.27 && t < 10.8 ? (t < 9.6 ? 1 : Math.pow(1 - (t - 9.6) / 1.2, 1.5)) : 0;
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
