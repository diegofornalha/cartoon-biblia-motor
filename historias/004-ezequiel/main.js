// Ezequiel 37 · o vale de ossos secos — v4 no estilo Cartoon 3D (personagens 2D num mundo 3D toon).
// Linha do tempo = narração (ezequiel_ossos_secos_batepapo.mp3); cada evento cai no segundo da palavra dele.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 79.6;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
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
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sol: { value: 0 }, estrelas: { value: 0 } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; uniform float sol, estrelas; varying vec3 vd;
    float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
    void main(){ float y = clamp(vd.y,0.,1.); vec3 c = mix(hor, top, pow(y, .55));
      vec3 q = floor(vd*380.); c += vec3(step(.9962, h(q)) * smoothstep(.04,.3,vd.y)) * estrelas;
      vec3 sd = normalize(vec3(.3,.05,-1.)); float d = dot(vd, sd);
      c = mix(c, vec3(1.,.93,.7), smoothstep(.9975,.998,d)*sol); c += vec3(1.,.62,.3)*smoothstep(.95,.998,d)*sol*.4;
      gl_FragColor = vec4(c,1.); }`,
});
scene.add(new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat));
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const luzCone = new THREE.PointLight('#fff2d0', 0, 9, 1.3); scene.add(luzCone);

// ——— lugares: a casa (x = -200), o vale (x = 0), a terra (x = 200) ———
const casa = new THREE.Group(); scene.add(casa); casa.position.x = -200;
{
  add(casa, new THREE.Mesh(new THREE.PlaneGeometry(60, 60), toon('#a8957a')), 0, 0, -10, 0).rotation.x = -Math.PI / 2;
  const parede = toon('#d9c9a8');
  add(casa, new THREE.Mesh(new THREE.BoxGeometry(9, 3.6, 0.5), parede), 0, 1.8, -3.2, 0.05);
  add(casa, new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.1, 0.1), toon('#5a3a28')), -1.8, 1.05, -2.92, 0.03);
  for (const x of [1.2, 3.0]) add(casa, new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.9, 0.1), toon('#2a3150', { emissive: new THREE.Color('#ffb860'), emissiveIntensity: 0.8 })), x, 2.2, -2.92, 0.03);
  add(casa, new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.3, 0.7), toon('#bfa98a')), 0, 3.7, -3.2, 0.04);
  add(casa, new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.28, 0.6, 12), toon('#b5603c')), 2.4, 0.3, -1.6);
  add(casa, new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.2, 0.45, 12), toon('#c9714f')), 2.9, 0.23, -1.9);
  for (let k = 0; k < 4; k++) add(casa, new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 0), toon(['#5e7a4e', '#6f8a5a'][k % 2])), -3.6 + Math.cos(k * 1.7) * .45, 1.9 + (k % 2) * .35, -1.8 + Math.sin(k * 1.7) * .3);
  add(casa, new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 1.6, 8), toon('#5a3e2e')), -3.6, 0.8, -1.8);
}
const vale = new THREE.Group(); scene.add(vale);
const chaoVale = toon('#b8a588');
{
  add(vale, new THREE.Mesh(new THREE.PlaneGeometry(120, 120), chaoVale), 0, 0, -30, 0).rotation.x = -Math.PI / 2;
  for (const [x, z, r, h, c] of [[-14, -16, 9, 7, '#9a8a70'], [15, -18, 10, 8, '#a59278'], [-6, -34, 14, 10, '#8f7f66'], [10, -38, 14, 12, '#9a8a70'], [-24, -26, 10, 8, '#a59278'], [26, -26, 10, 9, '#8f7f66']]) {
    add(vale, new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), toon(c)), x, h / 2, z, 0.15);
  }
  // árvores secas
  const seco = toon('#5a4636');
  for (const [x, z, s] of [[-5.5, -4, 1], [6.2, -6, 1.2], [-8, -12, 1.3]]) {
    add(vale, new THREE.Mesh(new THREE.CylinderGeometry(0.06 * s, 0.14 * s, 1.8 * s, 6), seco), x, 0.9 * s, z, 0.02);
    for (const [a, l] of [[0.7, 0.8], [-0.6, 0.7], [0.3, 0.6]]) { const g = new THREE.Mesh(new THREE.CylinderGeometry(0.03 * s, 0.05 * s, l * s, 5), seco); g.rotation.z = a; add(vale, g, x + Math.sin(a) * -0.3 * s, (1.3 + l * .3) * s, z, 0.015); }
  }
  for (const [x, z, s] of [[3.2, 1.0, .3], [-3.4, 0.4, .35], [4.5, -3, .5], [-5, -7, .6], [7, -10, .7]]) add(vale, new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), toon('#8a7a66')), x, s * .45, z);
}
const terra = new THREE.Group(); scene.add(terra); terra.position.x = 200;
{
  add(terra, new THREE.Mesh(new THREE.PlaneGeometry(120, 120), toon('#7fb069')), 0, 0, -30, 0).rotation.x = -Math.PI / 2;
  for (const [x, z, r, sy, c] of [[-14, -22, 12, 4, '#6fa05a'], [12, -26, 14, 5, '#7fb069'], [0, -45, 22, 8, '#5f9050']]) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon(c)); m.scale.set(r, sy, r * .5); add(terra, m, x, 0, z, 0);
  }
  for (const [x, z, s] of [[-4, -5, 1.1], [4.6, -7, 1.3], [-7, -12, 1.4], [8, -14, 1.2]]) {
    add(terra, new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.2 * s, 1.6 * s, 8), toon('#5a3e2e')), x, 0.8 * s, z);
    for (let k = 0; k < 4; k++) add(terra, new THREE.Mesh(new THREE.IcosahedronGeometry(0.62 * s, 0), toon(['#4f8a3a', '#6aa04a'][k % 2])), x + Math.cos(k * 1.7) * .45 * s, (1.8 + (k % 2) * .35) * s, z + Math.sin(k * 1.7) * .3 * s);
  }
  const flor = ['#f2c230', '#e86e78', '#ffffff'];
  for (let i = 0; i < 60; i++) add(terra, new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), toon(flor[i % 3])), (rnd(i) - .5) * 14, 0.05, -rnd(i * 3) * 14 + 2, 0.01);
}

// ——— os ossos ———
const ossoMat = toon('#efe6d2', { emissive: new THREE.Color('#fff2c0'), emissiveIntensity: 0 });
function osso(len) {
  const g = new THREE.Group();
  add(g, new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, len, 8), ossoMat), 0, 0, 0, 0.012).rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) for (const d of [-1, 1]) add(g, new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), ossoMat), s * len / 2, 0, d * 0.04, 0.012);
  return g;
}
function cranio() {
  const g = new THREE.Group();
  add(g, new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), ossoMat), 0, 0.05, 0, 0.015);
  add(g, new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.14), ossoMat), 0, -0.1, 0.05, 0.012);
  const olho = new THREE.MeshBasicMaterial({ color: '#2a2030' });
  for (const s of [-1, 1]) add(g, new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), olho), s * 0.065, 0.05, 0.14, 0);
  return g;
}
// cada corpo: [x, z, giro]; os ossos têm lugar no esqueleto deitado (cabeça para -z) e um lugar espalhado
const CORPOS = [];
{
  const perto = [[-1.4, -0.6], [1.3, -1.0], [-0.2, -2.6], [2.6, -3.2], [-2.7, -2.8], [0.9, -4.8], [-1.6, -5.2], [3.2, -6.0], [-3.6, -6.4], [0.2, -7.4]];
  for (let i = 0; i < 26; i++) {
    const [x, z] = i < perto.length ? perto[i] : [(rnd(i * 3) - .5) * 14, -8 - rnd(i * 5) * 10];
    CORPOS.push({ x, z, ry: (rnd(i * 7) - .5) * 0.6, i });
  }
}
// peças do esqueleto deitado: [tipo, x, z (no chão, cabeça em -z), rot no chão]
const PECAS = [['c', 0, -0.75, 0], ['o', 0, -0.35, Math.PI / 2, 0.45], ['o', 0, 0.05, Math.PI / 2, 0.35], ['o', -0.22, -0.4, Math.PI / 2.4, 0.42], ['o', 0.22, -0.4, -Math.PI / 2.4 + Math.PI, 0.42],
  ['o', -0.12, 0.45, Math.PI / 2, 0.5], ['o', 0.12, 0.45, Math.PI / 2, 0.5], ['o', -0.1, 0.0, 0, 0.3], ['o', 0.1, -0.2, 0, 0.32]];
const ossos = [];
for (const c of CORPOS) {
  const grupo = new THREE.Group(); grupo.position.set(c.x, 0, c.z); grupo.rotation.y = c.ry; vale.add(grupo); c.ossos = grupo;
  PECAS.forEach((p, k) => {
    const m = p[0] === 'c' ? cranio() : osso(p[4]); grupo.add(m);
    const s = c.i * 31 + k * 7;
    const solto = [p[1] * 2.2 + (rnd(s) - .5) * 2.4, p[2] * 1.8 + (rnd(s + 1) - .5) * 2.4, rnd(s + 2) * 6.28];
    ossos.push({ m, c, k, lugar: [p[1], p[2], p[3]], solto, atraso: rnd(s + 3) * 0.9, cranio: p[0] === 'c' });
  });
}
function posarOssos(t) {
  const tremor = t > 36.16 && t < 37.4 ? 0.03 : 0;
  for (const o of ossos) {
    const k = ease(t, 37.36 + o.atraso, 38.6 + o.atraso);
    const [lx, lz, lr] = o.lugar, [sx, sz, sr] = o.solto;
    const pulo = Math.sin(k * Math.PI) * 0.6;
    o.m.position.set(lerp(sx, lx, k) + (tremor ? Math.sin(t * 70 + o.k) * tremor : 0), (o.cranio ? 0.17 : 0.06) + pulo, lerp(sz, lz, k));
    o.m.rotation.set(0, lerp(sr, lr, k), o.cranio ? 0 : 0);
  }
}

// sepulturas (cena final no vale)
const sepulturas = [];
{
  const pedra = toon('#8a7a66'), tampa = toon('#a89880');
  for (const [x, z] of [[-1.8, -2.0], [1.6, -2.4], [0, -4.6], [-3.4, -5.2], [3.4, -5.6]]) {
    const g = new THREE.Group(); g.position.set(x, 0, z); vale.add(g);
    add(g, new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.35, 1.9), pedra), 0, 0.17, 0, 0.03);
    const tp = add(g, new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.14, 2.0), tampa), 0, 0.42, 0, 0.03);
    const raio = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 6, 20, 1, true), somar('#fff2c0', 0)); raio.position.y = 3.2; g.add(raio);
    sepulturas.push({ g, tp, raio, x, z }); g.visible = false;
  }
}

// ——— efeitos ———
const cone = new THREE.Group(); scene.add(cone);
const coneMat = somar('#fff0c0', 0.0), discoMat = somar('#fff2d0', 0.0);
{ const cm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.85, 10, 32, 1, true), coneMat); cm.position.set(0, 5, 0); cone.add(cm);
  const d = new THREE.Mesh(new THREE.CircleGeometry(1.0, 32), discoMat); d.rotation.x = -Math.PI / 2; d.position.y = 0.03; cone.add(d); }
const pontos = Array.from({ length: 70 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), somar('#ffe08a', 1)); scene.add(m); return m; });
const BURSTS = [[2.48, [-200, 2.2, 0.4], '#fff0b0'], [26.32, [0, 0.6, -3], '#ffe08a'], [55.52, [0, 0.6, -3], '#e8f6ff']];
function estouros(t) {
  let b = null; for (const x of BURSTS) if (t >= x[0] && t < x[0] + 1.4) b = x;
  pontos.forEach((m, i) => {
    if (!b) { m.visible = false; return; }
    const k = (t - b[0]) / 1.4, a = rnd(i * 3.1) * 6.28, wide = b[1][1] < 1 ? 4 : 1, up = rnd(i * 7.7) * 2.2, sp = (0.6 + rnd(i * 1.3)) * wide;
    m.visible = true; m.material.color.set(b[2]); m.material.opacity = (1 - k);
    m.position.set(b[1][0] + Math.cos(a) * sp * (wide > 1 ? 1 : k), b[1][1] + up * k, b[1][2] + Math.sin(a) * sp * (wide > 1 ? 0.8 : k * .6));
    m.scale.setScalar(0.6 + 0.8 * (1 - k));
  });
}
// os quatro ventos: correntes de pontos de luz que vêm dos cantos e se juntam sobre o vale
const ventos = Array.from({ length: 120 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 4), somar(['#cfe8ff', '#ffffff', '#e8f4ff'][i % 3], 0.9)); scene.add(m); return m; });
function quatroVentos(t) {
  const on = ease(t, 49.9, 50.4) * (1 - ease(t, 54.0, 54.6));
  ventos.forEach((m, i) => {
    m.visible = on > 0.02; if (!m.visible) return;
    const lado = i % 4, ang = lado * Math.PI / 2 + Math.PI / 4, f = ((t - 50 + rnd(i) * 2.2) / 2.2) % 1;
    const r = lerp(12, 0.5, f), y = lerp(4.5, 1.2, f) + Math.sin(t * 4 + i) * 0.2;
    const tw = (rnd(i * 5) - .5) * 1.2;
    m.position.set(Math.cos(ang + tw * (1 - f)) * r, y, -3 + Math.sin(ang + tw * (1 - f)) * r * 0.6);
    m.material.opacity = 0.9 * on * Math.sin(f * Math.PI); m.scale.setScalar(1 + f);
  });
}
const veu = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthTest: false, depthWrite: false }));
veu.position.z = -0.3; veu.renderOrder = 999; cam.add(veu);
const clarao = t => Math.max(t >= 5.2 && t < 5.9 ? 0.9 * Math.pow(1 - Math.abs(t - 5.6) / 0.4, 1) : 0, t >= 56.8 && t < 57.3 ? .35 * (1 - (t - 56.8) / .5) : 0,
  t >= 77.2 ? ease(t, 77.2, 78.4) * (1 - ease(t, 78.4, 79.5)) * 0.0 : 0);
const fimPreto = t => ease(t, 78.9, 79.6);

// ——— personagens ———
const EZE = { pele: '#d9a87e', manto: '#3f7a6a', barra: '#e6c46a', capuz: '#2f5a50', barba: '#5a3a22' };
const ezeCv = canvas(600, 1000), ezeTx = tex(ezeCv);
const ezeGeo = new THREE.PlaneGeometry(1.2, 2.0); ezeGeo.translate(0, 1.0, 0);
const eze = new THREE.Mesh(ezeGeo, new THREE.MeshBasicMaterial({ map: ezeTx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(eze);
const ROUPAS = ['#5e7fa8', '#a85e5e', '#7a8a4a', '#8a6a9a', '#c98a3a', '#4a6a8a', '#9a5a3a', '#6a8a7a'];
const CAB = ['#2a1d16', '#3a2418', '#1e1612', '#6b4a30', '#4a3020'];
const PELES = ['#d9a87e', '#c99a72', '#b98a62', '#e2b98f', '#a87850'];
// o povo: cada pessoa tem dois desenhos prontos (sem fôlego, de olhos fechados; e viva)
const povo = CORPOS.map((c, i) => {
  const D = { pele: PELES[i % 5], manto: ROUPAS[i % 8], barra: i % 2 ? '#e6d3b0' : null, faixa: i % 3 === 0 ? '#b5603c' : null, cabelo: CAB[i % 5], estilo: i % 3 === 1 ? 'longo' : 'curto', barba: i % 4 === 0 ? CAB[i % 5] : null };
  const mk = p => { const cv = canvas(300, 500), g = cv.getContext('2d'); g.scale(0.5, 0.5); drawRobed(g, p, D); return tex(cv); };
  const tx = { dorme: mk({ e: 'sleep' }), vivo: mk({ e: 'happy' }), triste: mk({ e: 'sad' }), olha: mk({ e: 'neutral', look: rnd(i) > .5 ? 1 : -1 }) };
  const geo = new THREE.PlaneGeometry(1.2, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx.dorme, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  m.rotation.order = 'YXZ'; scene.add(m); return { m, tx, c, i };
});
function pessoa(x, y, z, p, luz) {
  eze.visible = true; eze.position.set(x, y, z); eze.material.color.set(luz); drawRobed(ezeCv.getContext('2d'), p, EZE); ezeTx.needsUpdate = true;
}

// ——— câmera ———
let treme = 0;
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a)), sx = treme ? Math.sin(t * 61) * treme : 0, sy = treme ? Math.sin(t * 47 + 1) * treme : 0;
  cam.position.set(lerp(p0[0], p1[0], k) + sx, lerp(p0[1], p1[1], k) + sy, lerp(p0[2], p1[2], k));
  cam.lookAt(lerp(l0[0], l1[0], k) + sx, lerp(l0[1], l1[1], k) + sy, lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1, l0, l1 || l0, fov]);
const EX = 0, EZ = 2.2;   // Ezequiel no vale, de frente para a câmera, com os ossos atrás dele
// 1 · a casa; a mão do Senhor; o Espírito leva
P(0, 2.4, [-199.6, 1.6, 6.5], [-199.7, 1.55, 5.8], [-200, 1.3, 0], null, 42);
P(2.4, 5.6, [-199.5, 0.7, 5.2], [-199.6, 0.8, 4.6], [-200, 2.6, 0], [-200, 3.4, 0], 48);
// 2 · o vale de ossos
P(5.6, 9.6, [0, 7.5, 13], [0, 6.2, 11], [0, 0, -4], null, 46);
// 3 · andar entre os ossos; a pergunta; "tu que sabe"
P(9.6, 13.4, [2.6, 1.3, 4.2], [1.6, 1.3, 4.6], [0.6, 0.8, -1], [-0.4, 0.8, -1], 46);
P(13.4, 17.9, [EX + 0.4, 1.5, EZ + 3.2], [EX + 0.42, 1.48, EZ + 2.8], [EX, 1.35, EZ], null, 40);
P(17.9, 20.1, [EX - 0.5, 1.5, EZ + 3.4], [EX - 0.45, 1.48, EZ + 3.0], [EX, 1.35, EZ], null, 40);
// 4 · profetiza aos ossos
P(20.1, 24.2, [EX + 1.6, 1.0, EZ + 4.2], [EX + 1.2, 1.1, EZ + 3.8], [EX - 0.3, 1.3, EZ - 2], null, 46);
P(24.2, 28.0, [0, 3.2, 6.5], [0, 2.8, 5.8], [0, 0.3, -3], null, 46);
P(28.0, 31.8, [EX + 0.4, 1.5, EZ + 3.2], [EX + 0.38, 1.48, EZ + 2.8], [EX, 1.4, EZ], null, 40);
// 5 · barulho, tremor, os ossos se juntam
P(31.8, 35.4, [EX + 0.4, 1.5, EZ + 3.0], [EX + 0.4, 1.48, EZ + 2.7], [EX, 1.4, EZ], null, 40);
P(35.4, 40.1, [2.9, 2.6, 0.8], [2.3, 2.3, 0.3], [-0.4, 0.2, -2.8], null, 50);
// 6 · nervos, carne, pele — mas sem fôlego
P(40.1, 45.8, [0, 4.6, 6.0], [0, 4.0, 5.0], [0, 0.2, -3], null, 48);
// 7 · os quatro ventos
P(45.8, 50.0, [EX + 0.4, 1.5, EZ + 3.2], [EX + 0.38, 1.48, EZ + 2.8], [EX, 1.4, EZ], null, 40);
P(50.0, 54.4, [0, 5.5, 9.5], [0, 5.0, 8.5], [0, 0.6, -3.5], null, 50);
// 8 · o Espírito entra, eles vivem, levantam, um exército
P(54.4, 57.3, [1.4, 3.4, 4.8], [1.2, 3.1, 4.2], [-0.6, 0.1, -2.2], null, 46);
P(57.3, 60.7, [0, 1.8, 9.0], [0, 2.4, 11], [0, 1.2, -5], null, 44);
// 9 · a casa de Israel sem esperança; as sepulturas se abrem; a terra; o recomeço
P(60.7, 67.6, [0.6, 1.6, 5.0], [0.3, 1.55, 4.2], [-0.2, 1.3, -2], null, 44);
P(67.6, 70.9, [0, 3.4, 7.5], [0, 3.0, 6.8], [0, 0.6, -3.5], null, 48);
P(70.9, DUR, [200.4, 1.8, 9.5], [200.2, 2.2, 11], [200, 1.6, -4], null, 46);

const AMB = {
  casa: { top: '#2a3a78', hor: '#f2a06a', sol: 0, est: 0.4, hs: '#ffd9b0', hg: '#5a4a5a', hi: 1.7, kc: '#ffc890', ki: 1.8, luz: '#ffe6cc' },
  seco: { top: '#6a7088', hor: '#e2c8a0', sol: 0, est: 0, hs: '#f2e6d0', hg: '#8a7a60', hi: 2.1, kc: '#ffe8c8', ki: 2.0, luz: '#fff2e2' },
  vida: { top: '#4f86d0', hor: '#ffe6bf', sol: 0, est: 0, hs: '#fff4e0', hg: '#9a8a60', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },
  triste: { top: '#3a3f5a', hor: '#a08a7a', sol: 0, est: 0.2, hs: '#b8b8c8', hg: '#5a4e48', hi: 1.5, kc: '#c8c8e0', ki: 1.3, luz: '#c8c8d8' },
  aurora: { top: '#5a72c0', hor: '#ffc27a', sol: 1, est: 0, hs: '#ffe8d0', hg: '#7a8a50', hi: 2.3, kc: '#ffc890', ki: 2.2, luz: '#fff0e0' },
};
function ambiente(a, b, k = 0) {
  const c = (x, y) => mixc(x, y, k);
  skyMat.uniforms.top.value.set(c(a.top, b.top)); skyMat.uniforms.hor.value.set(c(a.hor, b.hor)); skyMat.uniforms.sol.value = lerp(a.sol, b.sol, k); skyMat.uniforms.estrelas.value = lerp(a.est, b.est, k);
  hemi.color.set(c(a.hs, b.hs)); hemi.groundColor.set(c(a.hg, b.hg)); hemi.intensity = lerp(a.hi, b.hi, k); key.color.set(c(a.kc, b.kc)); key.intensity = lerp(a.ki, b.ki, k);
  return c(a.luz, b.luz);
}

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  treme = t > 36.16 && t < 37.8 ? 0.05 * (1 - ease(t, 37.0, 37.8)) : 0;
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  eze.visible = false; cone.visible = false; luzCone.intensity = 0; coneMat.opacity = 0; discoMat.opacity = 0;
  const B = s => blinkAt(t, s);
  const acender = (x, z, t0, t1 = 999, f = 1) => { const k = ease(t, t0, t0 + 0.4) * (1 - ease(t, t1, t1 + 0.4)) * f; cone.visible = k > 0; cone.position.set(x, 0, z); coneMat.opacity = 0.2 * k; discoMat.opacity = 0.35 * k; luzCone.position.set(x, 2.4, z + 0.6); luzCone.intensity = 8 * k; return k; };

  let L;
  if (t < 5.6) L = ambiente(AMB.casa, AMB.casa);
  else if (t < 54.4) L = ambiente(AMB.seco, AMB.seco);
  else if (t < 60.7) L = ambiente(AMB.seco, AMB.vida, ease(t, 56.6, 57.6));
  else if (t < 70.9) L = ambiente(AMB.triste, AMB.vida, ease(t, 67.8, 69.0));
  else L = ambiente(AMB.aurora, AMB.aurora);
  ossoMat.emissiveIntensity = 0.5 * (ease(t, 24.2, 24.6) * (1 - ease(t, 25.4, 26.0)) + ease(t, 26.3, 26.6) * (1 - ease(t, 27.2, 27.8)) + [28.04, 28.8, 29.44].reduce((s, a) => s + (t > a && t < a + 0.5 ? 1 - (t - a) / 0.5 : 0), 0));

  // ossos e povo
  const ossosVisiveis = t >= 5.6 && t < 42.6;
  for (const c of CORPOS) { c.ossos.visible = ossosVisiveis; if (ossosVisiveis) c.ossos.scale.setScalar(1 - ease(t, 41.9, 42.6)); }
  if (ossosVisiveis) posarOssos(t);
  for (const p of povo) {
    const { m, c, i } = p;
    let vis = false;
    if (t >= 41.9 && t < 70.9) { // corpos no vale
      vis = true;
      const surge = ease(t, 41.9 + (i % 5) * 0.1, 42.7 + (i % 5) * 0.1), levanta = ease(t, 57.36 + (i % 6) * 0.12, 58.3 + (i % 6) * 0.12);
      m.position.set(c.x, 0.02, c.z + 0.9 * (1 - levanta));
      m.rotation.y = Math.atan2(cam.position.x - c.x, cam.position.z - c.z) * levanta;
      m.rotation.x = -Math.PI / 2 * (1 - levanta);
      m.scale.setScalar(Math.max(0.001, surge));
      const vivo = t > 56.8;
      m.material.map = t > 60.7 && t < 66.0 ? p.tx.olha : t > 60.7 && t < 68.0 ? p.tx.triste : vivo ? p.tx.vivo : p.tx.dorme;
      m.material.color.set(vivo ? L : mixc('#9aa0a8', L, 0));
    }
    if (t >= 70.9) { // caminhando na terra
      vis = i < 14;
      if (vis) { const k = (t - 70.9); const x = 200 + (rnd(i * 3) - .5) * 7, z = -2 - rnd(i * 5) * 9 + k * 0.35; m.position.set(x, -Math.abs(Math.sin(k * 8 + i)) * 0.03, z); m.rotation.set(0, Math.atan2(cam.position.x - x, cam.position.z - z), 0); m.scale.setScalar(1); m.material.map = p.tx.vivo; m.material.color.set(L); }
    }
    m.visible = vis; m.material.needsUpdate = true;
  }
  // sepulturas
  const abre = t >= 60.7 && t < 70.9;
  for (const s of sepulturas) {
    s.g.visible = abre;
    if (abre) { const k = ease(t, 67.84, 68.6); s.tp.position.x = 1.2 * k; s.tp.rotation.z = -0.25 * k; s.raio.material.opacity = 0.22 * k * (1 - ease(t, 70.2, 70.9)); }
  }

  // Ezequiel
  if (t < 5.6) {
    const k = acender(-200, 0, 2.48), sobe = ease(t, 4.8, 5.6);
    pessoa(-200, sobe * 2.2, 0, { e: t > 2.6 ? 'surprised' : 'happy', blink: B(1), look: 0, armL: t > 3.2 ? 2.4 : 0.2, armR: t > 3.2 ? 2.4 : 0.2, bendL: .3, bendR: .3, brilho: k }, mixc(L, '#fff6e0', k));
  } else if (t < 9.6) {
    pessoa(0, lerp(2.0, 0, ease(t, 5.6, 6.6)), 4.6, { e: 'surprised', blink: B(1), look: 0 }, L);
  } else if (t < 20.1) {
    const w = { x: lerp(1.8, EX, ease(t, 9.9, 13.2)), walk: t > 9.9 && t < 13.2 ? (t - 9.9) * 9 : 0 };
    const pergunta = acender(EX, EZ, 11.84, 17.9, 0.7);
    const resp = t > 17.97;
    pessoa(w.x, 0, lerp(0.6, EZ, ease(t, 9.9, 13.2)), { e: resp ? (talk(t, 17.97, 20.0) ? 'talk' : 'neutral') : t > 11.9 ? 'surprised' : 'focus', blink: B(1), look: t < 11.8 ? -1 : 0, walk: w.walk, bob: w.walk ? -Math.abs(Math.sin(w.walk)) * 0.012 : 0, armL: resp ? 1.0 : 0.2, bendL: resp ? 1.3 : 0.12, armR: resp ? 1.0 : 0.2, bendR: resp ? 1.3 : 0.12, brilho: pergunta * 0.6 }, mixc(L, '#fff6e0', pergunta * .6));
  } else if (t < 45.8) {
    const fala = talk(t, 21.2, 31.8), ergue = t > 21.2 && t < 31.9, espanto = t > 35.4;
    pessoa(EX, 0, EZ, { e: fala ? 'talk' : espanto ? 'surprised' : t > 40.2 ? 'focus' : 'neutral', blink: B(1), look: t > 40.2 ? -1 : 0, lean: treme ? Math.sin(t * 50) * 2 : 0, armL: ergue ? 2.5 : 0.2, armR: ergue ? 2.5 : 0.2, bendL: .3, bendR: .3 }, L);
  } else if (t < 60.7) {
    const fala = talk(t, 47.6, 54.0), ergue = t > 47.6 && t < 54.2, feliz = t > 56.8;
    pessoa(EX, 0, EZ, { e: fala ? 'talk' : feliz ? 'happy' : 'neutral', blink: B(1), look: -1, armL: ergue || (feliz && t > 58.5) ? 2.5 : 0.2, armR: ergue || (feliz && t > 58.5) ? 2.5 : 0.2, bendL: .3, bendR: .3 }, L);
  } else if (t < 70.9) {
    pessoa(EX + 0.6, 0, EZ, { e: t > 68.0 ? 'happy' : 'sad', blink: B(1), look: -1, armR: t > 68.3 ? 1.9 : 0.2, bendR: t > 68.3 ? 0.05 : 0.12 }, L);
  } else {
    const k = t - 70.9;
    pessoa(200.8, 0, 3.2 + k * 0.35, { e: 'happy', blink: B(1), look: -1, walk: k * 8, bob: -Math.abs(Math.sin(k * 8)) * .012 }, L);
  }
  if (eze.visible) eze.rotation.y = Math.atan2(cam.position.x - eze.position.x, cam.position.z - eze.position.z);
  estouros(t); quatroVentos(t);
  veu.material.color.set(t > 78 ? '#000000' : '#ffffff');
  veu.material.opacity = t > 78 ? fimPreto(t) : clarao(t);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
