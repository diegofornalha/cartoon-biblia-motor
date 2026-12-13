// 002 · Adão e Eva (o fruto, a vergonha, a expulsão) — estilo Cartoon 3D. Deus aparece só como luz.
// Linha do tempo = narração (002_adao-eva.mp3); cada evento cai no segundo da palavra dele.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 52.72;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mixc = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), clamp(k)).getHexString();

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
      vec3 sd = normalize(vec3(-.35,.05,1.)); float d = dot(vd, sd);
      c = mix(c, vec3(1.,.85,.6), smoothstep(.9975,.998,d)*sol); c += vec3(1.,.5,.25)*smoothstep(.93,.998,d)*sol*.45;
      gl_FragColor = vec4(c,1.); }`,
});
scene.add(new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat));
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const luzCone = new THREE.PointLight('#fff2d0', 0, 10, 1.3); scene.add(luzCone);

// ——— o mundo: o jardim (z < -6) atrás do muro de sebe com o portão; fora (z > -6) a terra seca ———
const MURO = -6;
{
  const grama = new THREE.Mesh(new THREE.PlaneGeometry(120, 80), toon('#6fb05a')); grama.rotation.x = -Math.PI / 2; add(scene, grama, 0, 0, MURO - 40, 0);
  const seca = new THREE.Mesh(new THREE.PlaneGeometry(120, 80), toon('#c4a27a')); seca.rotation.x = -Math.PI / 2; add(scene, seca, 0, 0.005, MURO + 40, 0);
  // sebe do muro com o vão do portão
  const sebe = toon('#3f7a34');
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(30, 3.2, 1.0), sebe), -16.6, 1.6, MURO, 0.06);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(30, 3.2, 1.0), sebe), 16.6, 1.6, MURO, 0.06);
  for (const x of [-1.9, 1.9]) { add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.7, 4.6, 1.2), toon('#cfc2a8')), x, 2.3, MURO, 0.05); add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.3, 1.4), toon('#bfb090')), x, 4.75, MURO, 0.04); }
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.5, 1.2), toon('#cfc2a8')), 0, 4.9, MURO, 0.05);
  // fora: pedras e uma árvore seca, morros
  for (const [x, z, s] of [[-3.2, -2.4, .4], [3.6, -1.5, .5], [-5, 2, .6], [5.6, 3, .7], [2.0, 1.0, .3]]) add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), toon('#9a8466')), x, s * .45, z);
  for (const [x, z, r, h, c] of [[-14, 30, 12, 7, '#b8946a'], [16, 34, 14, 9, '#a88660'], [0, 46, 20, 12, '#b8946a']]) add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), toon(c)), x, h / 2, z, 0.15);
  // dentro: morros verdes, árvores com frutos, flores
  for (const [x, z, r, h, c] of [[-12, -40, 12, 5, '#5f9a4e'], [12, -44, 14, 6, '#6aa85a'], [0, -56, 20, 9, '#579048']]) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon(c)); m.scale.set(r, h, r * .6); add(scene, m, x, 0, z, 0.06); }
  const arvore = (x, z, s, fruto) => {
    add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.13 * s, 0.22 * s, 1.7 * s, 8), toon('#6b4a30')), x, 0.85 * s, z);
    for (let k = 0; k < 4; k++) add(scene, new THREE.Mesh(new THREE.IcosahedronGeometry(0.68 * s, 0), toon(['#4f9a3e', '#6ab04e'][k % 2])), x + Math.cos(k * 1.7) * .45 * s, (1.95 + (k % 2) * .35) * s, z + Math.sin(k * 1.7) * .3 * s);
    for (let k = 0; k < 5; k++) add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.09 * s, 8, 6), toon(fruto)), x + Math.cos(k * 2.3) * .6 * s, (1.8 + (k % 3) * .25) * s, z + Math.sin(k * 2.3) * .5 * s + .3 * s, 0.01);
  };
  for (const [x, z, s, f] of [[-4.5, -12, 1.2, '#f2a030'], [-6.5, -18, 1.4, '#e0453c'], [4.6, -19, 1.3, '#f2a030'], [6.2, -11.5, 1.1, '#e0453c'], [-2, -24, 1.5, '#f2a030'], [3.0, -26, 1.4, '#e0453c']]) arvore(x, z, s, f);
  const cores = ['#f2c230', '#e86e78', '#ffffff', '#b88ae0'];
  for (let i = 0; i < 120; i++) add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), toon(cores[i % 4])), (rnd(i) - .5) * 16, 0.07, MURO - 1.2 - rnd(i * 3) * 18, 0.01);
}
// a árvore do fruto proibido (maior, frutos vermelhos brilhantes)
const AX0 = 1.1, AZ0 = -15.6;
const frutosArvore = [];
{
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.34, 2.4, 10), toon('#5a3a26')), AX0, 1.2, AZ0);
  for (let k = 0; k < 6; k++) add(scene, new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 0), toon(['#2f7a3a', '#3f8a44'][k % 2])), AX0 + Math.cos(k * 1.05) * .75, 2.8 + (k % 2) * .45, AZ0 + Math.sin(k * 1.05) * .45);
  const fr = toon('#e0303a', { emissive: new THREE.Color('#701018'), emissiveIntensity: 0.6 });
  for (let k = 0; k < 7; k++) frutosArvore.push(add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), fr), AX0 + Math.cos(k * 0.9) * .95, 2.4 + (k % 3) * .3, AZ0 + Math.sin(k * .9) * .55 + .45, 0.012));
}
// arbusto onde se escondem
const ARB = [-2.6, -17.2];
{ const m = toon('#3f8a3a'); for (const [dx, dy, r] of [[0, .8, 1.0], [-.8, .6, .8], [.8, .65, .8], [0, 1.4, .8], [-.4, 1.2, .7], [.5, 1.25, .7]]) add(scene, new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), m), ARB[0] + dx, dy, ARB[1] + .6, 0.03); }
// as portas do portão (giram nas colunas)
const portas = [-1, 1].map(s => { const piv = new THREE.Group(); piv.position.set(s * 1.55, 0, MURO); scene.add(piv); const d = new THREE.Mesh(new THREE.BoxGeometry(1.55, 4.2, 0.22), toon('#8a5a34')); d.geometry.translate(-s * 0.775, 2.1, 0); piv.add(d); contorno(d, 0.04);
  for (const y of [1.0, 3.2]) { const f = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 0.26), toon('#4a3a2a')); f.geometry.translate(-s * 0.775, y, 0); piv.add(f); }
  return { piv, s }; });

// ——— a serpente (tubo que se refaz a cada quadro) ———
const serpMat = toon('#5aa040'), barriga = toon('#e8d070');
let serpMesh = null, serpTinta = null;
const serpCab = new THREE.Group(); scene.add(serpCab);
{
  add(serpCab, new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 10), serpMat), 0, 0, 0, 0.015).scale.set(1.5, 0.9, 1);
  for (const s of [-1, 1]) { add(serpCab, new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), toon('#ffffff')), 0.07, 0.07, s * 0.06, 0.006); add(serpCab, new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 4), new THREE.MeshBasicMaterial({ color: '#241726' })), 0.095, 0.075, s * 0.07, 0); }
  const lingua = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.012, 0.025), toon('#d8323a')); lingua.position.set(0.22, -0.02, 0); serpCab.add(lingua); serpCab.userData.lingua = lingua;
}
function serpente(t, base, alvo, k, balanco) {
  // do tronco (enrolada) até a cabeça no alvo, com k de 0 a 1 = quanto já desceu
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const f = i / 40, a = f * Math.PI * 3.2 + t * 0.6;
    const enrolada = v3(base[0] + Math.cos(a) * 0.28, base[1] + 2.4 - f * 1.6, base[2] + Math.sin(a) * 0.28);
    const solta = v3(lerp(base[0], alvo[0], f) + Math.sin(f * 9 + t * 4) * 0.08 * balanco, lerp(base[1] + 1.6, alvo[1], f) + Math.sin(f * 6 + t * 3) * 0.06, lerp(base[2], alvo[2], f));
    pts.push(enrolada.lerp(solta, clamp(k * 1.4 - f * 0.4)));
  }
  if (serpMesh) { scene.remove(serpMesh); serpMesh.geometry.dispose(); }
  serpMesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 100, 0.065, 10), serpMat); scene.add(serpMesh);
  if (serpTinta) scene.remove(serpTinta);
  serpTinta = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 100, 0.082, 10), inkMat); scene.add(serpTinta);
  const fim = pts[pts.length - 1], antes = pts[pts.length - 3];
  serpCab.position.copy(fim); serpCab.lookAt(fim.clone().add(fim.clone().sub(antes))); serpCab.rotateY(-Math.PI / 2);
  serpCab.userData.lingua.visible = Math.floor(t * 4) % 3 === 0;
}

// ——— personagens ———
const ELENCO = {
  eva: { pele: '#e2b98f', manto: '#c98a5a', barra: '#6a8a4a', cabelo: '#6b3a20', estilo: 'longo' },
  adao: { pele: '#c9946a', manto: '#6a8a4a', barra: '#b5603c', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const c = canvas(600, 1000), tx = tex(c), geo = new THREE.PlaneGeometry(1.2, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx };
}
function pessoa(k, x, z, p, luz, op = 1) {
  const c = cards[k]; c.m.visible = op > 0.01; c.m.position.set(x, 0, z); c.m.material.opacity = op;
  c.m.material.color.set(luz); drawRobed(c.g, p, ELENCO[k]); c.tx.needsUpdate = true;
}
const andar = (t, a, b, x0, x1) => ({ x: lerp(x0, x1, ease(t, a, b)), walk: t > a && t < b ? (t - a) * 10 : 0, bob: t > a && t < b ? -Math.abs(Math.sin((t - a) * 10)) * 0.012 : 0 });
// o fruto que passa da mão de Eva para a de Adão
const frutoVoa = add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), toon('#e0303a', { emissive: new THREE.Color('#701018'), emissiveIntensity: 0.6 })), 0, 0, 0, 0.012);

// ——— efeitos ———
const cone = new THREE.Group(); scene.add(cone);
const coneMat = somar('#fff0c0', 0.0), discoMat = somar('#fff2d0', 0.0);
{ const cm = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 1.4, 12, 32, 1, true), coneMat); cm.position.set(0, 6, 0); cone.add(cm);
  const d = new THREE.Mesh(new THREE.CircleGeometry(1.6, 32), discoMat); d.rotation.x = -Math.PI / 2; d.position.y = 0.03; cone.add(d); }
const veu = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0, depthTest: false, depthWrite: false }));
veu.position.z = -0.3; veu.renderOrder = 999; cam.add(veu);

// ——— câmera ———
let treme = 0;
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a)), sx = treme ? Math.sin(t * 61) * treme : 0, sy = treme ? Math.sin(t * 47 + 1) * treme : 0;
  cam.position.set(lerp(p0[0], p1[0], k) + sx, lerp(p0[1], p1[1], k) + sy, lerp(p0[2], p1[2], k));
  cam.lookAt(lerp(l0[0], l1[0], k) + sx, lerp(l0[1], l1[1], k) + sy, lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1, l0, l1 || l0, fov]);
const EV = [-0.55, -14.2], AD = [-1.75, -14.0];
// 1 · Eva no jardim; a serpente chega
P(0, 3.9, [-0.2, 2.4, -6.8], [-0.3, 2.1, -7.8], [-0.4, 1.3, -16], null, 46);
P(3.9, 7.2, [AX0 + 0.6, 2.0, AZ0 + 4.6], [AX0 + 0.5, 1.95, AZ0 + 4.0], [AX0 - 0.2, 1.9, AZ0 + 0.4], null, 44);
// 2 · a conversa; o fruto mordido
P(7.2, 10.3, [(EV[0] + AX0) / 2 - 0.1, 1.6, AZ0 + 6.6], [(EV[0] + AX0) / 2 - 0.1, 1.55, AZ0 + 6.0], [(EV[0] + AX0) / 2 - 0.1, 1.45, AZ0 + 1.0], null, 44);
P(10.3, 12.4, [0.15, 1.75, AZ0 + 6.0], [0.15, 1.75, AZ0 + 5.4], [0.15, 1.6, AZ0 + 0.8], null, 42);
P(12.4, 15.3, [EV[0] + 0.45, 1.5, EV[1] + 3.2], [EV[0] + 0.42, 1.48, EV[1] + 2.8], [EV[0], 1.35, EV[1]], null, 40);
// 3 · Eva entrega; "não, para"; Adão come
P(15.3, 17.4, [(EV[0] + AD[0]) / 2, 1.5, EV[1] + 6.4], [(EV[0] + AD[0]) / 2, 1.48, EV[1] + 5.9], [(EV[0] + AD[0]) / 2, 1.25, EV[1]], null, 40);
P(17.4, 18.5, [AD[0] + 0.4, 1.5, AD[1] + 4.0], [AD[0] + 0.4, 1.5, AD[1] + 2.6], [AD[0], 1.4, AD[1]], null, 40);
P(18.5, 21.0, [AD[0] + 0.45, 1.5, AD[1] + 2.9], [AD[0] + 0.42, 1.48, AD[1] + 2.6], [AD[0], 1.35, AD[1]], null, 40);
// 4 · acordam; vergonha; correm; folhas; escondem-se
P(21.0, 25.4, [(EV[0] + AD[0]) / 2, 1.5, EV[1] + 6.4], [(EV[0] + AD[0]) / 2, 1.48, EV[1] + 5.6], [(EV[0] + AD[0]) / 2, 1.25, EV[1]], null, 40);
P(25.4, 27.4, [(EV[0] + AD[0]) / 2, 1.5, EV[1] + 6.2], [(EV[0] + AD[0]) / 2, 1.48, EV[1] + 5.8], [(EV[0] + AD[0]) / 2, 1.25, EV[1]], null, 40);
P(27.4, 29.6, [-0.2, 1.7, -7.6], [-0.8, 1.7, -8.2], [-1.6, 1.15, -15.6], null, 48);
P(29.6, 31.2, [-1.4, 1.8, -10.6], [-1.6, 1.75, -11.2], [-2.6, 1.3, -17.2], null, 42);
// 5 · Deus chama (luz); confissão; a culpa
P(31.2, 33.2, [0.2, 0.7, -8.4], [0.1, 0.8, -9.0], [-0.8, 3.4, -16], null, 50);
P(33.2, 34.6, [AD[0] - 0.05, 1.5, AD[1] + 3.0], [AD[0] - 0.1, 1.48, AD[1] + 2.7], [AD[0] - 0.25, 1.35, AD[1]], null, 42);
P(34.6, 36.0, [(EV[0] + AD[0]) / 2, 1.5, EV[1] + 6.2], [(EV[0] + AD[0]) / 2, 1.48, EV[1] + 5.8], [(EV[0] + AD[0]) / 2, 1.25, EV[1]], null, 40);
P(36.0, 38.9, [(EV[0] + AX0) / 2, 1.7, AZ0 + 6.8], [(EV[0] + AX0) / 2, 1.7, AZ0 + 6.2], [(EV[0] + AX0) / 2, 1.6, AZ0 + 0.8], null, 44);
// 6 · expulsos; o portão gigante se fecha (vista de fora)
P(38.9, 41.8, [0, 1.8, 6.5], [0, 1.9, 5.8], [0, 2.0, MURO], null, 46);
P(41.8, 45.9, [0.4, 1.2, 4.2], [0.3, 1.3, 3.6], [0, 2.4, MURO], null, 52);
// 7 · do lado de fora, ao entardecer
P(45.9, 50.2, [0.6, 1.6, 6.6], [0.5, 1.55, 6.0], [0, 1.3, 0.8], null, 42);
P(50.2, DUR, [0, 2.4, 9.5], [0, 3.2, 12], [0, 1.6, MURO], null, 46);

const AMB = {
  dia: { top: '#3f86d8', hor: '#cfeaff', sol: 0, hs: '#fff6e6', hg: '#7a9a6a', hi: 2.4, kc: '#fff0d8', ki: 2.2 },
  tenso: { top: '#5a6a90', hor: '#c8d0d8', sol: 0, hs: '#d8dce8', hg: '#5a6a5a', hi: 1.8, kc: '#d8dcf0', ki: 1.4 },
  tarde: { top: '#4a3f80', hor: '#e8905a', sol: 1, hs: '#ffc8a0', hg: '#6a5040', hi: 1.9, kc: '#ffa070', ki: 1.8 },
};
function ambiente(a, b, k = 0) {
  const c = (x, y) => mixc(x, y, k);
  skyMat.uniforms.top.value.set(c(a.top, b.top)); skyMat.uniforms.hor.value.set(c(a.hor, b.hor)); skyMat.uniforms.sol.value = lerp(a.sol, b.sol, k);
  hemi.color.set(c(a.hs, b.hs)); hemi.groundColor.set(c(a.hg, b.hg)); hemi.intensity = lerp(a.hi, b.hi, k); key.color.set(c(a.kc, b.kc)); key.intensity = lerp(a.ki, b.ki, k);
}

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  treme = t > 44.24 && t < 45.0 ? 0.06 * (1 - ease(t, 44.24, 45.0)) : 0;
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  if (t < 21.0) ambiente(AMB.dia, AMB.dia);
  else if (t < 38.9) ambiente(AMB.dia, AMB.tenso, ease(t, 22.5, 24.0));
  else ambiente(AMB.tenso, AMB.tarde, ease(t, 40.0, 46.5));
  const L = '#' + hemi.color.getHexString(), B = s => blinkAt(t, s);
  for (const c of Object.values(cards)) c.m.visible = false;
  cone.visible = false; luzCone.intensity = 0; frutoVoa.visible = false;

  // serpente: chega (4,1 s), fala (7,2–14), some na hora da culpa (36,3)
  const desce = ease(t, 4.0, 5.8), foge = ease(t, 36.3, 37.2);
  const serpAlvo = [lerp(AX0 - 0.3, AX0 + 0.4, foge), lerp(1.7, 2.9, foge), AZ0 + lerp(0.9, 0.1, foge)];
  const mostraSerp = t > 3.9 && t < 38.9;
  if (mostraSerp) serpente(t, [AX0, 0, AZ0], serpAlvo, desce * (1 - foge * 0.8), t > 7.2 && t < 14.3 ? 1.6 : 0.6);
  if (serpMesh) serpMesh.visible = mostraSerp; if (serpTinta) serpTinta.visible = mostraSerp; serpCab.visible = mostraSerp;
  frutosArvore[3].visible = t < 13.2;

  // as portas: abertas no jardim; se fecham no "fechado"
  const fecha = ease(t, 43.2, 44.24);
  portas.forEach(({ piv, s }) => piv.rotation.y = s * lerp(-1.45, 0, fecha) * (t > 38.9 ? 1 : 1));

  if (t < 38.9) {
    // Eva
    const colhe = t > 12.9, naBoca = t > 13.3 && t < 14.0, mordeu = t > 13.6, entrega = t > 15.9 && t < 16.4, deu = t > 16.4;
    const assusta = t > 22.56, verg = t > 25.6, corre = t > 27.6, folha = t > 28.8, esconde = t > 29.6, sai = t > 31.9;
    let ex = EV[0], ez = EV[1];
    const we = andar(t, 0.3, 3.6, 2.8, EV[0]);
    if (t < 3.6) ex = we.x;
    if (corre) { const k = ease(t, 27.6, 28.7); ex = lerp(EV[0], ARB[0] + 1.6, k); ez = lerp(EV[1], ARB[1] + 1.9, k); }
    if (sai) { const k = ease(t, 31.9, 33.1); ex = lerp(ARB[0] + 1.6, EV[0], k); ez = lerp(ARB[1] + 1.9, EV[1], k); }
    const correndo = (t > 27.6 && t < 28.7) || (t > 31.9 && t < 33.1) || t < 3.6;
    const culpaEva = t > 36.0 && t < 38.0;
    pessoa('eva', ex, ez, {
      e: talk(t, 9.0, 12.4) && t > 11.9 ? 'talk' : culpaEva ? 'angry' : sai ? 'sad' : verg ? 'sad' : assusta ? 'surprised' : mordeu ? 'happy' : t > 7.2 ? 'focus' : 'happy',
      blink: (t > 26.0 && t < 27.3) || B(2), look: culpaEva ? 1 : t > 4.2 && t < 15.3 ? 1 : t > 15.3 && t < 21 ? -1 : 0,
      walk: correndo ? t * 10 : 0, bob: correndo ? -Math.abs(Math.sin(t * 10)) * .012 : 0,
      fruta: colhe && !deu && !naBoca ? (entrega ? 'e' : 1) : 0, frutaBoca: naBoca, mordida: mordeu ? 1 : 0, rubor: verg && t < 31.9 ? 1 : 0,
      armR: culpaEva ? 1.6 : verg && !corre ? 0.75 : colhe && !deu ? 0.9 : t > 12.4 && t < 12.9 ? 2.0 : 0.2, bendR: culpaEva ? 0.05 : verg && !corre ? -2.2 : colhe && !deu ? 1.2 : 0.2,
      armL: entrega ? 1.35 : verg && !corre ? 0.75 : 0.2, bendL: entrega ? 0.1 : verg && !corre ? -2.2 : 0.12, folha: folha && t < 38.9 ? 1 : 0,
    }, L, esconde && !sai ? 0 : 1);
    // Adão
    const come = t > 18.72, aponta = t > 34.7 && t < 36.0;
    let ax = AD[0], az = AD[1];
    if (corre) { const k = ease(t, 27.6, 28.7); ax = lerp(AD[0], ARB[0] + 0.4, k); az = lerp(AD[1], ARB[1] + 2.1, k); }
    if (sai) { const k = ease(t, 31.8, 33.0); ax = lerp(ARB[0] + 0.4, AD[0], k); az = lerp(ARB[1] + 2.1, AD[1], k); }
    pessoa('adao', ax, az, {
      e: aponta ? 'angry' : talk(t, 33.3, 34.8) ? 'talk' : sai ? 'sad' : verg ? 'sad' : assusta ? 'surprised' : t > 17.4 && t < 18.5 ? 'surprised' : come ? 'happy' : 'neutral',
      blink: (t > 26.0 && t < 27.3) || B(1), look: aponta ? 1 : t > 15.3 && t < 21 ? 1 : 0.5,
      walk: correndo && t > 3.6 ? t * 10 : 0, bob: correndo && t > 3.6 ? -Math.abs(Math.sin(t * 10)) * .012 : 0,
      fruta: t > 16.4 && t < 25 && !(t > 18.6 && t < 19.3) ? 1 : 0, frutaBoca: t > 18.6 && t < 19.3, mordida: t > 18.9 ? 1 : 0, rubor: verg && t < 31.9 ? 1 : 0,
      armR: aponta ? 1.6 : verg && !corre ? 0.75 : t > 15.9 && t < 16.4 ? 1.35 : t > 16.4 && t < 25 ? 0.9 : 0.2, bendR: aponta ? 0.05 : verg && !corre ? -2.2 : t > 15.9 && t < 16.4 ? 0.1 : t > 16.4 && t < 25 ? 1.2 : 0.12,
      armL: verg && !corre ? 0.75 : 0.2, bendL: verg && !corre ? -2.2 : 0.12, folha: folha && t < 38.9 ? 1 : 0,
    }, L, t > 3.0 ? (esconde && !sai ? 0 : 1) : 0);
    // o fruto voando de uma mão para a outra (15,9 → 16,7)
    if (false) { const k = 0; frutoVoa.visible = true; frutoVoa.position.set(lerp(EV[0] + 0.2, AD[0] + 0.3, k), 0.95 + Math.sin(k * Math.PI) * 0.35, EV[1] + 0.1); }
    // as cabeças espiando por cima do arbusto
    if (esconde && !sai) { pessoa('eva', ARB[0] + 0.45, ARB[1] - 0.1, { e: 'sad', blink: B(2), look: 0.5, rubor: 1 }, L); cards.eva.m.position.y = 0.95; pessoa('adao', ARB[0] - 0.45, ARB[1] - 0.1, { e: 'sad', blink: B(1), look: 0.5, rubor: 1 }, L); cards.adao.m.position.y = 0.95; }
    // a luz que chama
    if (t > 31.84) { const k = ease(t, 31.84, 32.4); cone.visible = true; cone.position.set(-0.9, 0, -16.6); coneMat.opacity = 0.2 * k; discoMat.opacity = 0.3 * k; luzCone.position.set(-0.9, 3, -15.6); luzCone.intensity = 9 * k; }
  } else {
    // expulsos: saem pelo portão em direção à câmera; ao fim olham para trás
    const k = ease(t, 40.2, 43.0);
    const ez = lerp(MURO - 1.2, MURO + 3.6, k), walking = t > 40.2 && t < 43.0;
    const olha = t > 46.3;
    pessoa('adao', -0.55, ez, { e: olha ? 'sad' : 'sad', blink: B(1), look: olha ? 0.3 : 0, walk: walking ? t * 9 : 0, bob: walking ? -Math.abs(Math.sin(t * 9)) * .012 : 0, armR: t > 50.7 ? 0.55 : 0.2, bendR: t > 50.7 ? -1.9 : 0.12 }, L);
    pessoa('eva', 0.55, ez + 0.1, { e: 'sad', blink: t > 51.2 || B(2), look: olha ? -0.3 : 0, walk: walking ? t * 9 + 1 : 0, bob: walking ? -Math.abs(Math.sin(t * 9 + 1)) * .012 : 0, armL: t > 50.7 ? 0.55 : 0.2, bendL: t > 50.7 ? -1.9 : 0.12 }, L);
  }
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.y = Math.atan2(cam.position.x - c.m.position.x, cam.position.z - c.m.position.z);
  veu.material.opacity = ease(t, 51.6, 52.7);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
