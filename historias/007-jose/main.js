// 004 · José e os irmãos — estilo Cartoon 3D. Linha do tempo = narração (004_jose-irmaos.mp3);
// cada evento cai no segundo da palavra dele. Lugares distantes no mundo: Canaã (x=0), campo (60), Egito
// (palácio 200, celeiros 170, casa de Potifar 230), prisão (400), terra seca (-200), Gósen (600).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 67.68;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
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
const chao = (x, z, w, d, mat) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat); m.rotation.x = -Math.PI / 2; add(scene, m, x, 0, z, 0); return m; };
const textura = (cor, pinta, rep) => { const c = canvas(512, 512), g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 512, 512); pinta(g); const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t; };

// ——— céu (segue a câmera) ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sol: { value: 0 }, sd: { value: new THREE.Vector3(0, 0.1, -1) } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sd; uniform float sol; varying vec3 vd;
    void main(){ float y = clamp(vd.y,0.,1.); vec3 c = mix(hor, top, pow(y, .55));
      float d = dot(vd, normalize(sd));
      c = mix(c, vec3(1.,.9,.65), smoothstep(.9975,.998,d)*sol); c += vec3(1.,.55,.25)*smoothstep(.93,.998,d)*sol*.45;
      gl_FragColor = vec4(c,1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), skyMat); scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);

// ——— peças ———
function tenda(x, z, r, cor1, cor2, rot = 0) {
  const t = textura(cor1, g => { g.fillStyle = cor2; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 26, 512); }, 1);
  const m = add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, r * 1.45, 4), toon('#ffffff', { map: t })), x, r * 0.72, z, 0.05); m.rotation.y = Math.PI / 4 + rot;
  const porta = new THREE.Mesh(new THREE.PlaneGeometry(r * 0.55, r * 0.8), new THREE.MeshBasicMaterial({ color: '#2a1d22' }));
  porta.position.set(x + Math.sin(rot) * r * 0.74, r * 0.4, z + Math.cos(rot) * r * 0.74); porta.rotation.y = rot; porta.rotation.x = -0.32; scene.add(porta);
}
function ovelha(x, z, ry = 0, s = 1) {
  const o = new THREE.Group(); o.position.set(x, 0, z); o.rotation.y = ry; o.scale.setScalar(s); scene.add(o);
  const la = toon('#f6f2ea'), esc = toon('#3a3036');
  for (const [dx, dy, dz, r] of [[0, .5, 0, .26], [-.2, .52, .08, .2], [.18, .54, -.06, .2], [-.08, .66, 0, .2], [.12, .64, .08, .18], [-.26, .48, -.08, .18]]) add(o, new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), la), dx, dy, dz, 0.015);
  add(o, new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8), esc), .4, .62, 0, 0.012).scale.set(1.3, 1, .9);
  for (const s2 of [-1, 1]) add(o, new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), esc), .34, .72, s2 * .12, 0.008).scale.set(.6, 1, 1.8);
  for (const [dx, dz] of [[-.2, .1], [-.2, -.1], [.2, .1], [.2, -.1]]) add(o, new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .36, 6), esc), dx, .18, dz, 0.01);
  return o;
}
function camelo(x, z, ry) {
  const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry; scene.add(c);
  const pelo = toon('#c99a62'), esc = toon('#a87a48');
  add(c, new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 10), pelo), 0, 1.55, 0).scale.set(1.5, 0.8, 0.75);
  add(c, new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 8), pelo), -0.05, 2.0, 0).scale.set(1, 0.9, 0.9);
  const pesc = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, 1.0, 8), pelo); add(c, pesc, 0.95, 2.1, 0); pesc.rotation.z = -0.6;
  add(c, new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), pelo), 1.35, 2.5, 0).scale.set(1.5, 0.8, 0.8);
  for (const s of [-1, 1]) add(c, new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 1.45, 2.58, s * 0.13, 0);
  add(c, new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 1.0), toon('#c0402a')), 0.35, 1.95, 0, 0.02).rotation.z = -0.1;
  for (const s of [-1, 1]) add(c, new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), toon('#8a5a34')), 0.45, 1.6, s * 0.5, 0.02).scale.set(1, 1.2, 0.6);
  c.userData.pernas = [[-0.55, .25], [-0.4, -.25], [0.45, .25], [0.6, -.25]].map(([px, pz]) => { const p = new THREE.Group(); p.position.set(px, 1.3, pz); c.add(p); add(p, new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 1.3, 8), esc), 0, -0.65, 0, 0.025); return p; });
  return c;
}
const patas = (c, t, anda) => c.userData.pernas.forEach((p, i) => p.rotation.z = anda ? Math.sin(t * 7 + i * Math.PI / 2) * 0.35 : 0);
function palmeira(x, z, h) {
  const tr = toon('#7a5236');
  for (let k = 0; k < 6; k++) add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.16 - k * .012, 0.19 - k * .012, h / 6, 8), tr), x + Math.sin(k * .4) * .12, h / 12 + k * h / 6, z, 0.02);
  for (let k = 0; k < 7; k++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon(k % 2 ? '#4f8a3a' : '#6aa04a')); f.scale.set(1, 1, 0.25); const a = k * 0.9; add(scene, f, x + Math.cos(a) * .8, h + 0.1, z + Math.sin(a) * .8, 0.02); f.lookAt(x + Math.cos(a) * 3, h - 1.2, z + Math.sin(a) * 3); f.rotateX(Math.PI / 2); }
}
function oliveira(x, z, s) {
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.2 * s, 1.4 * s, 7), toon('#6b5040')), x, 0.7 * s, z);
  for (let k = 0; k < 4; k++) add(scene, new THREE.Mesh(new THREE.IcosahedronGeometry(0.6 * s, 0), toon(['#7a9a5a', '#8aaa66'][k % 2])), x + Math.cos(k * 1.7) * .4 * s, (1.6 + (k % 2) * .3) * s, z + Math.sin(k * 1.7) * .3 * s);
}
const piramide = (x, z, r) => { const m = add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, r * 1.25, 4), toon('#e0b878')), x, r * 0.625, z, 0.25); m.rotation.y = Math.PI / 4 + 0.3; };
const jarro = (x, z, s = 1) => { add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.3 * s, 14, 10), toon('#c8683a')), x, 0.32 * s, z, 0.02).scale.set(1, 1.15, 1); add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.14 * s, 0.25 * s, 10), toon('#b85a30')), x, 0.72 * s, z, 0.015); };
const coluna = (x, z, h = 3.6) => { add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, h, 12), toon('#efe4c8')), x, h / 2, z, 0.04);
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.26, 0.4, 12), toon('#3a8a7a')), x, h + 0.2, z, 0.03); add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.14, 12), toon('#3a6ac0')), x, h * 0.75, z, 0.02); };
const saco = (x, z, s = 1) => { add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.28 * s, 12, 8), toon('#e2c890')), x, 0.26 * s, z, 0.02).scale.set(1, 1.1, 0.9); add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.15 * s, 10, 6), toon('#f2c230')), x, 0.52 * s, z, 0.015).scale.set(1, 0.4, 1); };

// ——— CANAÃ (x = 0) e o CAMPO (x = 60) ———
const TX = 0, FX = 60;
{
  const gr = textura('#8dbb5e', g => { for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '200,230,140' : '70,120,50'},.18)`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 8, 2 + rnd(i + 1) * 3, 0, 0, 7); g.fill(); } }, 30);
  chao(30, -60, 160, 220, toon('#ffffff', { map: gr }));
  for (const [x, z, r, h, c] of [[-20, -70, 22, 10, '#7aa05a'], [25, -90, 30, 13, '#6a9450'], [60, -75, 26, 11, '#7aa05a'], [95, -85, 24, 10, '#6a9450'], [-45, -60, 20, 8, '#86ab62']]) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon(c)); m.scale.set(r, h, r * .6); add(scene, m, x, 0, z, 0.08); }
  tenda(-2.7, -3.6, 1.7, '#e6d3b0', '#8a5a34'); tenda(3.4, -7.5, 1.4, '#d8c49a', '#a8423a', -0.3); tenda(-6.5, -9, 1.5, '#e6d3b0', '#5e7fa8', 0.4);
  for (const [x, z, r, s] of [[2.6, -2.8, -0.4, .9], [3.6, -4.2, 2.6, .85], [1.6, -5.4, 0.3, .8], [-4.2, -5.6, 2.9, .85], [4.8, -1.6, -0.9, .9]]) ovelha(TX + x, z, r, s);
  oliveira(-5.0, -2.5, 1.2); oliveira(6.5, -5, 1.4);
  // o campo: o poço seco e a estrada da caravana
  for (const [x, z, r, s] of [[-3.2, -3.5, 0.4, .9], [-4.4, -5.5, 2.4, .85], [3.6, -4.8, 3.0, .9], [4.4, -2.6, -0.5, .85], [-2.4, -7, 0.2, .8], [2.4, -8, 2.8, .8]]) ovelha(FX + x, z, r, s);
  oliveira(FX - 13, -10, 1.3); oliveira(FX + 6.5, -6, 1.2);
  const estrada = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 140), toon('#d8bf8a')); estrada.rotation.x = -Math.PI / 2; estrada.rotation.z = -0.12; add(scene, estrada, FX - 5.5, 0.01, -40, 0);
}
const POCO = [FX, -1.2];
{
  const pedra = toon('#a89a86');
  const anel = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.6, 20, 1, true), toon('#a89a86', { side: THREE.DoubleSide })); add(scene, anel, POCO[0], 0.3, POCO[1], 0.04);
  const buraco = new THREE.Mesh(new THREE.CircleGeometry(0.94, 24), new THREE.MeshBasicMaterial({ color: '#1e1418' })); buraco.rotation.x = -Math.PI / 2; add(scene, buraco, POCO[0], 0.02, POCO[1], 0);
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.16, 0), pedra), POCO[0] + Math.cos(a) * 1.0, 0.62, POCO[1] + Math.sin(a) * 1.0, 0.02); }
}
const camelos = [camelo(FX - 3, -3, 0), camelo(FX - 5, -5, 0)];
const corda = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 6), toon('#6b4a2a')); scene.add(corda);
function cordaEntre(a, b) { const d = b.clone().sub(a); corda.visible = true; corda.position.copy(a).add(b).multiplyScalar(0.5); corda.scale.set(1, d.length(), 1); corda.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }

// ——— EGITO: palácio (200), celeiros (170), casa de Potifar (230) ———
const EX = 200, GX = 170, PX = 230;
{
  const ar = textura('#e2c48a', g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '150,100,60'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 40);
  chao(200, -60, 140, 220, toon('#ffffff', { map: ar }));
  piramide(185, -120, 30); piramide(240, -140, 38); piramide(150, -150, 22);
  // palácio: piso, colunas, parede pintada, trono
  const piso = textura('#efe4c8', g => { g.strokeStyle = 'rgba(150,120,80,.35)'; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } }, 4);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(12, 0.06, 9), toon('#ffffff', { map: piso })), EX, 0.03, -1.5, 0);
  const parede = textura('#e8d4a8', g => { for (const [y, c] of [[40, '#3a6ac0'], [70, '#c0402a'], [100, '#3a8a7a'], [420, '#3a6ac0'], [450, '#c0402a']]) { g.fillStyle = c; g.fillRect(0, y, 512, 18); } g.fillStyle = '#c9a441'; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(32 + i * 64, 260, 18, 0, 7); g.fill(); } }, 1);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(12, 5, 0.4), toon('#ffffff', { map: parede })), EX, 2.5, -5.2, 0.05);
  for (const x of [-4.2, -2.6, 2.6, 4.2]) coluna(EX + x, -3.6);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.3, 1.6), toon('#d8c49a')), EX - 0.8, 0.15, -3.4, 0.04);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.55, 0.8), toon('#f2c230')), EX - 0.8, 0.58, -3.4, 0.03);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.9, 0.18), toon('#f2c230')), EX - 0.8, 1.25, -3.85, 0.03);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.2), toon('#3a6ac0')), EX - 0.8, 1.55, -3.74, 0.02);
  palmeira(EX - 5.6, -1.5, 3.8); palmeira(EX + 5.8, -2.2, 4.2);
  // casa de Potifar: pátio com colunas, jarros e um espelho d'água
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(14, 3.4, 0.4), toon('#e8d4a8')), PX, 1.7, -5.5, 0.05);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.6, 0.2), toon('#3a2a22')), PX + 3.2, 1.3, -5.25, 0);
  for (const x of [-4.4, -2.4, 2.0, 5.0]) coluna(PX + x, -3.4, 3.2);
  for (const [x, z, s] of [[-3.4, -2.2, 1.1], [-3.0, -1.7, 0.8], [4.2, -2.0, 1.0], [3.4, -1.2, 0.75]]) jarro(PX + x, z, s);
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.2), toon('#4aa0d0', { emissive: new THREE.Color('#1c5a8a'), emissiveIntensity: 0.4 })); agua.rotation.x = -Math.PI / 2; add(scene, agua, PX - 0.6, 0.02, -3.0, 0);
  palmeira(PX - 6, -2.5, 4.0); palmeira(PX + 6.5, -3.5, 4.4);
  // celeiros
  for (const [x, z, r] of [[-1.8, -4.8, 1.1], [1.4, -5.2, 1.2], [4.2, -6.4, 1.0], [-4.4, -6.2, 1.0]]) {
    add(scene, new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.08, 2.2, 18), toon('#d8b07a')), GX + x, 1.1, z, 0.05);
    add(scene, new THREE.Mesh(new THREE.SphereGeometry(r, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon('#c89a62')), GX + x, 2.2, z, 0.05);
    add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.9, 0.1), new THREE.MeshBasicMaterial({ color: '#2a1d22' })), GX + x, 0.45, z + r + 0.02, 0);
  }
  for (const [x, z] of [[0.9, -2.0], [1.4, -2.2], [1.15, -1.8], [1.15, -2.1], [2.6, -2.6], [-1.2, -2.8], [-1.6, -3.0], [-1.4, -2.6]]) saco(GX + x, z, 1);
  saco(GX + 1.15, -2.05, 0.9); add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 8), toon('#e2c890')), GX + 1.15, 0.62, -2.0, 0.02);
  palmeira(GX - 6, -3, 4.0);
}

// ——— PRISÃO (x = 400) ———
const CX = 400;
const grades = new THREE.Group(); scene.add(grades);
const janelaLuz = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 4.2), somar('#fff0c0', 0.14));
{
  const blocos = textura('#8a8496', g => { g.strokeStyle = 'rgba(40,30,50,.45)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let i = 0; i < 4; i++) { const x = i * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } } }, 2);
  chao(CX, 0, 12, 10, toon('#6a6474'));
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(7, 4.6, 0.4), toon('#ffffff', { map: blocos })), CX, 2.3, -2.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.6, 5), toon('#ffffff', { map: blocos })), CX + s * 3.3, 2.3, -0.4, 0.04);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.7), new THREE.MeshBasicMaterial({ color: '#9ad0f0' })), CX + 1.2, 3.2, -2.38, 0);
  for (let i = -1; i <= 1; i++) add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.7, 0.06), new THREE.MeshBasicMaterial({ color: INK })), CX + 1.2 + i * 0.25, 3.2, -2.34, 0);
  janelaLuz.position.set(CX + 0.9, 1.9, -1.6); janelaLuz.rotation.set(-0.5, 0, 0.35); scene.add(janelaLuz);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.4, 0.6), toon('#7a6a5a')), CX - 2.2, 0.2, -2.0, 0.03);
  const ferro = toon('#3a3040');
  for (let i = -6; i <= 5; i++) add(grades, new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.6, 8), ferro), CX + 0.35 + 0.6 * i, 1.8, 1.0, 0.012);
  for (const y of [0.3, 3.4]) add(grades, new THREE.Mesh(new THREE.BoxGeometry(7, 0.12, 0.12), ferro), CX, y, 1.0, 0.015);
}

// ——— TERRA SECA (x = -200) e GÓSEN (x = 600) ———
const SX = -200, GO = 600;
{
  const seca = textura('#d4a46a', g => { g.strokeStyle = 'rgba(110,60,30,.6)'; g.lineWidth = 3; for (let i = 0; i < 60; i++) { let x = rnd(i) * 512, y = rnd(i * 3) * 512; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (rnd(i * 9 + k) - .5) * 90; y += (rnd(i * 5 + k) - .5) * 90; g.lineTo(x, y); } g.stroke(); } }, 24);
  chao(SX, -60, 140, 220, toon('#ffffff', { map: seca }));
  const tronco = toon('#6b4a30');
  const arvoreSeca = (x, z, s) => { add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.1 * s, 0.18 * s, 2.0 * s, 7), tronco), x, s, z);
    for (const [a, h, l] of [[0.7, 1.5, 1.0], [-0.8, 1.7, 0.9], [0.3, 1.9, 0.7], [-0.4, 1.2, 0.8]]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.04 * s, 0.07 * s, l * s, 6), tronco); b.position.set(x + Math.sin(a) * l * s * 0.45, h * s + Math.cos(a) * l * s * 0.4, z); b.rotation.z = -a; scene.add(b); contorno(b, 0.02); } };
  arvoreSeca(SX - 2.4, -4, 1.3); arvoreSeca(SX + 3.2, -9, 1.1); arvoreSeca(SX - 5, -16, 1.4);
  for (const [x, z, s] of [[1.6, -2.4, .3], [-1.2, -7, .45], [3.4, -14, .6], [-3.6, -11, .5]]) add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), toon('#a87a50')), SX + x, s * .45, z);
  for (let i = 0; i < 18; i++) add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.35, 4), toon('#9a7a40')), SX + (rnd(i) - .5) * 8, 0.16, -1 - rnd(i * 3) * 14, 0.008).rotation.z = (rnd(i * 5) - .5) * 1.2;
  for (const [x, z, r, h] of [[-30, -90, 24, 10], [20, -110, 30, 14], [50, -95, 22, 9]]) add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), toon('#c08a58')), SX + x, h / 2, z, 0.2);
  // Gósen: pasto verde no Egito, tendas da família, ovelhas, palmeiras, pirâmide ao longe
  const gr = textura('#7fb458', g => { for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '200,230,140' : '70,120,50'},.18)`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 8, 2 + rnd(i + 1) * 3, 0, 0, 7); g.fill(); } }, 30);
  chao(GO, -60, 140, 220, toon('#ffffff', { map: gr }));
  tenda(GO - 3.4, -4.6, 1.6, '#e6d3b0', '#8a5a34', 0.3); tenda(GO + 3.6, -5.4, 1.5, '#d8c49a', '#a8423a', -0.3); tenda(GO - 0.2, -8.5, 1.4, '#e6d3b0', '#5e7fa8');
  for (const [x, z, r, s] of [[-2.6, -2.0, 0.4, .9], [2.8, -2.4, 2.6, .85], [-4.8, -3.0, 0.2, .85], [4.9, -2.2, 2.9, .9], [1.6, -3.6, 0.3, .8]]) ovelha(GO + x, z, r, s);
  palmeira(GO - 6.5, -3.5, 4.2); palmeira(GO + 6.2, -4.2, 3.8);
  piramide(GO + 38, -150, 20); piramide(GO - 34, -160, 14);
}

// ——— o pano listrado (a túnica dobrada que passa de mão em mão) ———
const CORES = ['#d8323a', '#f2d040', '#3a7ad0', '#f2a030', '#4aa050', '#f4ecd8', '#8a50b0'];
const pano = (() => { const c = canvas(240, 160), g = c.getContext('2d'); CORES.forEach((cor, i) => { g.fillStyle = cor; g.fillRect(0, i * 160 / 6, 240, 160 / 6 + 1); }); g.lineWidth = 12; g.strokeStyle = INK; g.strokeRect(6, 6, 228, 148);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.28), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true })); scene.add(m); return m; })();

// ——— balão de sonho (nuvem 2D com o sonho dentro) ———
const sonhoCv = canvas(800, 800), sonhoG = sonhoCv.getContext('2d'), sonhoTx = tex(sonhoCv);
const sonho = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: sonhoTx, transparent: true, depthWrite: false })); scene.add(sonho);
function feixe(g, x, y, s, r) {
  g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s);
  g.beginPath(); g.moveTo(-22, 0); g.lineTo(22, 0); g.lineTo(34, -110); g.quadraticCurveTo(0, -150, -34, -110); g.closePath();
  g.fillStyle = '#e8c050'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  for (const dx of [-16, 0, 16]) { g.beginPath(); g.ellipse(dx, -122, 9, 22, dx * 0.02, 0, 7); g.fillStyle = '#f2d470'; g.fill(); g.lineWidth = 5; g.stroke(); }
  g.fillStyle = '#a8742a'; g.fillRect(-26, -58, 52, 14); g.lineWidth = 5; g.strokeRect(-26, -58, 52, 14);
  g.restore();
}
function desenhaSonho(tipo, k) {
  const g = sonhoG; g.clearRect(0, 0, 800, 800);
  const nuvem = [[400, 300, 230], [230, 320, 150], [570, 320, 150], [310, 190, 150], [490, 190, 150], [300, 430, 140], [500, 430, 140]];
  g.fillStyle = INK; for (const [x, y, r] of nuvem) { g.beginPath(); g.arc(x, y, r + 9, 0, 7); g.fill(); }
  g.beginPath(); g.arc(400, 640, 44, 0, 7); g.fill(); g.beginPath(); g.arc(400, 740, 26, 0, 7); g.fill();
  g.fillStyle = '#fffaf0'; for (const [x, y, r] of nuvem) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.beginPath(); g.arc(400, 640, 36, 0, 7); g.fill(); g.beginPath(); g.arc(400, 740, 19, 0, 7); g.fill();
  g.save(); g.beginPath(); g.ellipse(400, 320, 330, 210, 0, 0, 7); g.clip();
  if (tipo === 'feixes') {
    g.fillStyle = '#b8d890'; g.fillRect(0, 400, 800, 200);
    feixe(g, 400, 440, 1.25, 0);
    for (const [x, y, s] of [[170, 470, .8], [250, 430, .75], [320, 480, .8], [480, 480, .8], [550, 430, .75], [630, 470, .8]]) feixe(g, x, y, s, (x < 400 ? 1 : -1) * 0.55 * k);
  } else if (tipo === 'uvas') {
    g.strokeStyle = '#6b4a30'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(130, 470); g.bezierCurveTo(250, 200, 380, 420, 480, 170); g.stroke();
    for (const [x, y] of [[220, 330], [350, 360], [440, 250]]) { for (let i = 0; i < 9; i++) { const cx = x + ((i % 3) - 1) * 26 + (Math.floor(i / 3) % 2) * 13, cy = y + Math.floor(i / 3) * 24; g.beginPath(); g.arc(cx, cy, 16, 0, 7); g.fillStyle = '#7a3a9a'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
      g.beginPath(); g.ellipse(x + 30, y - 24, 30, 14, -0.5, 0, 7); g.fillStyle = '#5aa040'; g.fill(); g.lineWidth = 5; g.stroke(); }
    g.beginPath(); g.moveTo(530, 300); g.lineTo(650, 300); g.quadraticCurveTo(640, 400, 590, 410); g.quadraticCurveTo(540, 400, 530, 300); g.closePath(); g.fillStyle = '#f2c230'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    g.fillRect(582, 410, 16, 50); g.strokeRect(582, 410, 16, 50); g.beginPath(); g.ellipse(590, 470, 46, 12, 0, 0, 7); g.fill(); g.stroke();
  } else if (tipo === 'espigas') {
    for (let i = 0; i < 7; i++) { const x = 150 + i * 36, y = 470; g.strokeStyle = '#6a8a3a'; g.lineWidth = 7; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 170); g.stroke();
      g.beginPath(); g.ellipse(x, y - 210, 17, 48, 0, 0, 7); g.fillStyle = '#f2c230'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
    for (let i = 0; i < 7; i++) { const x = 440 + i * 36, y = 470; g.strokeStyle = '#8a6a40'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y - 120, x + 34, y - 140); g.stroke();
      g.beginPath(); g.ellipse(x + 40, y - 146, 7, 22, 0.9, 0, 7); g.fillStyle = '#a08a5a'; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
  }
  g.restore(); sonhoTx.needsUpdate = true;
}

// ——— personagens ———
const IR = ['ruben', 'juda', 'simeao', 'levi', 'da', 'gade'];
const ELENCO = {
  joseS: { pele: '#e2b08a', manto: '#e8dcc0', faixa: '#8a6a44', cabelo: '#8a3a1a', estilo: 'curto' },
  jose: { pele: '#e2b08a', manto: '#d8323a', listras: CORES, cabelo: '#8a3a1a', estilo: 'curto' },
  joseServo: { pele: '#e2b08a', manto: '#e8dcc0', faixa: CORES, cabelo: '#8a3a1a', estilo: 'curto' },
  joseGov: { pele: '#e2b08a', manto: '#f6f2e6', barra: '#3a7ad0', faixa: CORES, colar: '#f2c230', cabelo: '#8a3a1a', estilo: 'curto' },
  jaco: { pele: '#d9a87e', manto: '#6a5a8a', barra: '#c9a441', capuz: '#4a3f6a', barba: '#f0ece4' },
  ruben: { pele: '#c9946a', manto: '#3f6aa8', barra: '#e6d3b0', cabelo: '#2a1a10', estilo: 'curto', barba: '#2a1a10' },
  juda: { pele: '#b98a62', manto: '#a8423a', faixa: '#f2c230', cabelo: '#1e1612', estilo: 'longo', barba: '#1e1612' },
  simeao: { pele: '#d9a87e', manto: '#5e7a3a', capuz: '#7a5a3a', barba: '#3a2418' },
  levi: { pele: '#a87850', manto: '#7a4a8a', barra: '#e6c46a', cabelo: '#4a3020', estilo: 'curto', barba: '#4a3020' },
  da: { pele: '#e0b48c', manto: '#c98a3a', faixa: '#5a3a22', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  gade: { pele: '#c99a72', manto: '#3a7a7a', capuz: '#2a5050', barba: '#6b4a30' },
  mercador: { pele: '#a87850', manto: '#e8e0cc', barra: '#3a5aa0', capuz: '#d8c49a', barba: '#1e1612' },
  egipcia: { pele: '#c8905e', manto: '#f4f0e6', barra: '#3a8a7a', cabelo: '#141018', estilo: 'longo', colar: '#f2c230' },
  guarda: { pele: '#b07a4e', manto: '#e8dcc0', faixa: '#c0402a', nemes: ['#e8dcc0', '#3a6ac0'] },
  copeiro: { pele: '#c8905e', manto: '#9a96a0', estilo: 'careca' },
  padeiro: { pele: '#b98a62', manto: '#8a8676', cabelo: '#141018', estilo: 'curto' },
  farao: { pele: '#c8905e', manto: '#f6f2e6', barra: '#3a6ac0', faixa: '#f2c230', nemes: ['#f2c230', '#3a6ac0'], colar: '#f2c230' },
  trab1: { pele: '#b07a4e', manto: '#e8dcc0', faixa: '#3a6ac0', estilo: 'careca' },
  trab2: { pele: '#c8905e', manto: '#e0d4b4', faixa: '#c0402a', cabelo: '#141018', estilo: 'curto' },
};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const c = canvas(800, 1000), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx };
}
function pessoa(k, x, z, p, luz, op = 1, y = 0) {
  const c = cards[k]; c.m.visible = op > 0.01; c.m.position.set(x, y + (Math.abs(x - EX) < 6 && z > -6 && z < 3 ? 0.06 : 0), z); c.m.material.opacity = op;
  c.m.material.color.set(luz); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800, 1000); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const mover = (t, a, b, p0, p1, vel = 10) => { const k = ease(t, a, b), anda = t > a && t < b; return { x: lerp(p0[0], p1[0], k), z: lerp(p0[1], p1[1], k), walk: anda ? (t - a) * vel : 0, bob: anda ? -Math.abs(Math.sin((t - a) * vel)) * 0.012 : 0 }; };

// ——— brilhos (faíscas douradas acima das cabeças) ———
const faiscas = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.035, 0), new THREE.MeshBasicMaterial({ color: ['#ffc800', '#ff5a3a', '#3aa0ff', '#3ac060'][i % 4] })); scene.add(m); return m; });
const BURSTS = [[40.85, [EX + 0.4, 2.0, -0.45]]];
function estouros(t) {
  let b = null; for (const x of BURSTS) if (t >= x[0] && t < x[0] + 1.2) b = x;
  faiscas.forEach((m, i) => {
    if (!b) { m.visible = false; return; }
    const k = (t - b[0]) / 1.2, a = rnd(i * 3.1) * 6.28, sp = 0.35 + rnd(i * 1.3) * 0.3;
    m.visible = k < 0.85;
    m.position.set(b[1][0] + Math.cos(a) * sp * k, b[1][1] + Math.abs(Math.sin(a)) * sp * k * 0.6 + 0.2 * k, b[1][2] + 0.1);
    m.scale.setScalar(0.4 + 0.9 * (1 - k)); m.rotation.set(t * 3 + i, t * 2, 0);
  });
}
const veu = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0, depthTest: false, depthWrite: false }));
veu.position.z = -0.3; veu.renderOrder = 999; cam.add(veu);

// ——— câmera ———
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a));
  cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k));
  cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k), lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1, l0, l1 || l0, fov]);
const JA = [TX - 0.55, 0], JO = [TX + 0.55, 0];
// 1 · José, o favorito de Jacó; a roupa chique
P(0, 1.9, [0.2, 2.4, 9.4], [0.1, 2.2, 8.4], [0, 1.25, -1.5], null, 46);
P(1.9, 3.89, [0, 1.5, 6.0], [0, 1.48, 5.5], [0, 1.22, 0], null, 40);
P(3.89, 5.0, [0, 1.42, 5.3], [0, 1.4, 5.0], [0, 1.15, 0], null, 40);
P(5.0, 6.12, [JO[0] + 0.12, 1.5, 3.4], [JO[0] + 0.12, 1.48, 3.05], [JO[0] + 0.05, 1.3, 0], null, 40);
// 2 · os irmãos engasgados de inveja
P(6.12, 7.9, [0.2, 3.0, 9.6], [0.15, 2.8, 8.8], [0.1, 1.2, -1.2], null, 44);
P(7.9, 9.92, [-0.45, 1.6, 3.6], [-0.45, 1.55, 3.1], [-0.45, 1.35, -1.6], null, 42);
// 3 · os sonhos: todos se curvando
P(9.92, 11.4, [0.25, 1.9, 8.6], [0.2, 1.85, 8.1], [0.25, 1.6, 0], null, 42);
P(11.4, 14.8, [0.0, 2.2, 8.8], [0.0, 2.3, 9.2], [0.0, 2.1, 0], null, 42);
// 4 · no campo: pegam José; Rúben: "não, para"; o poço
P(14.8, 16.4, [FX + 0.2, 2.4, 9.4], [FX, 2.2, 8.4], [FX, 1.1, -1], null, 44);
P(16.4, 18.8, [FX + 0.3, 1.7, 6.6], [FX + 0.3, 1.65, 6.1], [FX + 0.3, 1.3, 0], null, 42);
P(18.8, 20.8, [FX + 0.05, 2.7, 5.6], [FX + 0.05, 2.6, 5.2], [FX, 0.95, -1.8], null, 46);
// 5 · vendido à caravana
P(20.8, 22.7, [FX - 1.0, 1.7, 7.2], [FX - 1.0, 1.65, 6.8], [FX - 1.0, 1.25, -0.5], null, 42);
P(22.7, 24.4, [FX - 4.0, 1.85, 6.0], [FX - 7.35, 1.85, 4.95], [FX - 4.0, 1.25, -3.4], [FX - 7.35, 1.25, -4.45], 44);
// 6 · voltam para casa com a túnica rasgada
P(24.4, 25.7, [0.4, 2.0, 8.4], [0.3, 1.95, 7.8], [0.1, 1.2, -1], null, 44);
P(25.7, 27.48, [-0.45, 1.5, 5.6], [-0.45, 1.48, 5.2], [-0.45, 1.2, 0], null, 40);
// 7 · Egito: trabalha; acusado; cadeia
P(27.48, 29.7, [PX + 1.8, 2.0, 7.4], [PX + 0.5, 1.75, 5.6], [PX + 1.6, 1.4, -4], [PX + 0.4, 1.4, -4], 46);
P(29.7, 32.24, [PX + 0.1, 1.65, 8.2], [PX + 0.1, 1.6, 7.6], [PX + 0.1, 1.25, 0], null, 44);
P(32.24, 33.56, [CX + 0.1, 1.5, 4.8], [CX + 0.1, 1.5, 4.5], [CX, 1.3, -0.6], null, 42);
// 8 · interpreta sonhos; a notícia corre até o faraó
P(33.56, 36.2, [CX, 2.05, 7.2], [CX, 2.0, 6.8], [CX, 1.7, -0.6], null, 44);
P(36.2, 38.3, [EX - 0.1, 1.8, 7.4], [EX - 0.1, 1.75, 6.9], [EX - 0.1, 1.3, -1], null, 44);
P(38.3, 39.32, [EX - 0.8, 1.5, 1.7], [EX - 0.8, 1.48, 1.45], [EX - 0.8, 1.35, -1.5], null, 40);
// 9 · acerta tudo; governador; celeiros
P(39.32, 40.8, [EX - 0.2, 2.05, 7.0], [EX - 0.2, 2.0, 6.7], [EX - 0.2, 1.75, -1], null, 44);
P(40.8, 42.6, [EX - 0.2, 1.6, 5.2], [EX - 0.2, 1.55, 4.7], [EX - 0.2, 1.3, -1], null, 42);
P(42.6, 43.8, [GX + 0.3, 2.0, 7.4], [GX + 0.2, 1.95, 7.0], [GX + 0.2, 1.4, -2], null, 44);
// 10 · a fome; os irmãos aparecem
P(43.8, 46.4, [SX, 1.4, 8.2], [SX, 1.5, 7.2], [SX, 1.7, -8], null, 46);
// 11 · curvam-se diante dele (o sonho se cumpre)
P(46.4, 47.8, [EX + 0.05, 2.1, 7.6], [EX + 0.05, 2.0, 7.2], [EX + 0.05, 1.0, -0.4], null, 44);
P(47.8, 49.36, [EX - 0.3, 1.45, 6.3], [EX - 0.3, 1.42, 6.0], [EX - 0.3, 1.15, -0.4], null, 42);
// 12 · segura a emoção; testa; "sou eu"
P(49.36, 51.2, [EX - 1.2, 1.5, 2.7], [EX - 1.2, 1.48, 2.45], [EX - 1.15, 1.35, -0.4], null, 40);
P(51.2, 52.6, [EX - 0.05, 1.8, 8.2], [EX - 0.05, 1.75, 7.8], [EX - 0.05, 1.3, -0.4], null, 44);
P(52.6, 55.72, [EX - 0.07, 1.85, 8.9], [EX - 0.07, 1.78, 8.4], [EX - 0.07, 1.3, -0.4], null, 44);
// 13 · em vez de vingança, abraço; chama a família
P(55.72, 58.4, [EX - 0.1, 1.8, 7.8], [EX - 0.35, 1.65, 6.4], [EX - 0.1, 1.3, -0.5], [EX - 0.35, 1.3, -0.5], 44);
P(58.4, 60.92, [EX - 0.1, 1.85, 8.0], [EX - 0.05, 1.7, 7.0], [EX - 0.1, 1.3, -0.8], null, 44);

const AMB = {
  dia: { top: '#3f86d8', hor: '#d8efff', sol: 0, sd: [0, .3, 1], hs: '#fff6e6', hg: '#7a9a6a', hi: 2.4, kc: '#fff0d8', ki: 2.2 },
  tarde: { top: '#5a4a90', hor: '#f0a070', sol: 1, sd: [-.5, .06, -1], hs: '#ffc8a0', hg: '#6a5040', hi: 1.9, kc: '#ffa070', ki: 1.8 },
  egito: { top: '#3a8ad8', hor: '#d4ecff', sol: 0, sd: [0, .3, 1], hs: '#fff4e0', hg: '#b08a5a', hi: 2.4, kc: '#fff0d8', ki: 2.2 },
  prisao: { top: '#2a2f4a', hor: '#5a5a78', sol: 0, sd: [0, .3, 1], hs: '#c8c8e0', hg: '#4a4258', hi: 1.9, kc: '#d8dcf0', ki: 1.3 },
  seca: { top: '#c86a3a', hor: '#ffd08a', sol: 1, sd: [.15, .28, -1], hs: '#ffe0b0', hg: '#9a6a3a', hi: 2.2, kc: '#ffb070', ki: 2.0 },
  ouro: { top: '#4a3f90', hor: '#ffa868', sol: 1, sd: [.25, .07, -1], hs: '#ffd8b0', hg: '#6a6040', hi: 2.1, kc: '#ffb080', ki: 1.9 },
};
function ambiente(a, b = a, k = 0) {
  const c = (x, y) => mixc(x, y, k);
  skyMat.uniforms.top.value.set(c(a.top, b.top)); skyMat.uniforms.hor.value.set(c(a.hor, b.hor)); skyMat.uniforms.sol.value = lerp(a.sol, b.sol, k);
  skyMat.uniforms.sd.value.set(...(k < .5 ? a.sd : b.sd));
  hemi.color.set(c(a.hs, b.hs)); hemi.groundColor.set(c(a.hg, b.hg)); hemi.intensity = lerp(a.hi, b.hi, k); key.color.set(c(a.kc, b.kc)); key.intensity = lerp(a.ki, b.ki, k);
}

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  let pl = PL.find(p => t >= p[0] && t < p[1]);
  if (pl) plano(t, ...pl);
  else { // 14 · Gósen ao pôr do sol: a câmera dá uma volta lenta em torno da família
    const k = ease(t, 60.92, DUR), a = lerp(-0.3, 0.28, k), r = lerp(9.8, 11.4, k);
    cam.position.set(GO + Math.sin(a) * r, lerp(1.9, 3.0, k), -0.5 + Math.cos(a) * r); cam.lookAt(GO, lerp(1.35, 1.2, k), -0.5); cam.fov = 44; cam.updateProjectionMatrix();
  }
  ceu.position.copy(cam.position);
  if (t < 24.4) ambiente(AMB.dia);
  else if (t < 27.48) ambiente(AMB.dia, AMB.tarde, ease(t, 24.4, 24.9));
  else if (t < 32.24) ambiente(AMB.egito);
  else if (t < 36.2) ambiente(AMB.prisao);
  else if (t < 43.8) ambiente(AMB.egito);
  else if (t < 46.4) ambiente(AMB.seca);
  else if (t < 60.92) ambiente(AMB.egito);
  else ambiente(AMB.ouro);
  const L = '#' + hemi.color.getHexString(), B = s => blinkAt(t, s);
  for (const c of Object.values(cards)) c.m.visible = false;
  sonho.visible = false; pano.visible = false; corda.visible = false; grades.visible = false; janelaLuz.visible = false;
  camelos.forEach(c => { c.visible = t > 20.8 && t < 24.4; patas(c, t, false); });
  const bal = (tipo, x, y, z, op, k = 0, s = 1.6) => { sonho.scale.setScalar(s); sonho.visible = op > 0.01; sonho.material.opacity = op; sonho.position.set(x, y, z); sonho.quaternion.copy(cam.quaternion); desenhaSonho(tipo, k); };
  const irmaos = (pos, f) => IR.forEach((k, i) => { if (pos[i]) { const r = f(k, i, pos[i]); pessoa(k, r.x ?? pos[i][0], r.z ?? pos[i][1], r, r.luz || L, r.op ?? 1, r.y || 0); } });

  if (t < 6.12) {
    // ——— 1 · Jacó e José; a túnica de muitas cores ———
    const segura = t > 3.89 && t < 4.4, estende = t > 4.4 && t < 4.84, joseSegura = t > 4.84 && t < 5.0, veste = t >= 5.0 ? 1 : 0;
    const gesto = t > 2.59 && t < 3.89;
    pessoa('jaco', JA[0], JA[1], {
      e: talk(t, 3.5, 3.9) ? 'talk' : 'happy', blink: B(9), look: 1, cajado: !segura && !estende,
      armR: estende ? 0.85 : segura ? 0.3 : gesto ? 0.9 : 0.2, bendR: estende ? 0.25 : segura ? -1.3 : gesto ? -0.3 : 0.12,
      armL: segura ? 0.3 : 0.2, bendL: segura ? -1.3 : 0.12,
    }, L);
    const pJ = { e: t > 4.84 ? 'happy' : t > 3.9 ? 'surprised' : 'happy', blink: B(1), look: t < 5.0 ? -1 : 0,
      armL: estende ? 0.85 : joseSegura ? 0.3 : t > 5.0 ? 0.75 : 0.2, bendL: estende ? 0.25 : joseSegura ? -1.3 : t > 5.0 ? 0.3 : 0.12,
      armR: joseSegura ? 0.3 : t > 5.0 ? 0.75 : 0.2, bendR: joseSegura ? -1.3 : t > 5.0 ? 0.3 : 0.12 };
    pessoa(veste ? 'jose' : 'joseS', JO[0], JO[1], pJ, L);
    if (segura) { pano.visible = true; pano.position.set(JA[0], 0.8, 0.12); }
    if (estende) { pano.visible = true; pano.position.set((JA[0] + JO[0]) / 2, 0.86, 0.12); }
    if (joseSegura) { pano.visible = true; pano.position.set(JO[0], 0.8, 0.14); }
    pano.quaternion.copy(cam.quaternion);
  } else if (t < 9.92) {
    // ——— 2 · inveja ———
    const BP = [[-1.0, -1.6], [0.0, -1.7], [1.0, -1.6], [-0.5, -2.7], [0.5, -2.8], [1.5, -2.6]];
    const raiva = t > 7.96;
    if (t < 7.9) pessoa('jose', -0.6, 1.8, { e: 'happy', blink: B(1), look: -0.5, armL: 0.75, bendL: 0.3, armR: 0.75, bendR: 0.3, walk: Math.sin(t * 3) * 0.4 }, L);
    irmaos(BP, (k, i) => ({ e: raiva ? (i === 1 ? 'surprised' : 'angry') : 'neutral', blink: B(i + 2), look: t < 7.9 ? -0.6 : 0,
      armL: i === 1 && raiva ? 0.75 : 0.75, bendL: i === 1 && raiva ? -2.0 : -2.2, armR: i === 1 && raiva ? 0.6 : 0.75, bendR: i === 1 && raiva ? -2.4 : -2.2,
      }));
  } else if (t < 14.8) {
    // ——— 3 · os sonhos ———
    const conta = t > 10.6;
    pessoa('jose', -1.0, 0.6, { e: talk(t, 10.7, 14.2) ? 'talk' : 'happy', blink: B(1), look: 1, armL: conta ? 2.4 : 0.2, bendL: conta ? 0.4 : 0.12, armR: 0.2 }, L);
    const BP = [[0.3, -0.4], [1.0, -1.1], [1.6, -0.3], [0.55, -2.0], null, [1.45, -2.2]];
    const bravo = t > 13.5;
    irmaos(BP, (k, i) => ({ e: bravo ? 'angry' : t > 11.6 ? 'surprised' : 'neutral', blink: B(i + 2), look: -1,
      armL: bravo ? 0.75 : 0.2, bendL: bravo ? -2.2 : 0.12, armR: bravo ? 0.75 : 0.2, bendR: bravo ? -2.2 : 0.12 }));
    const op = ease(t, 11.48, 11.9);
    if (op > 0) bal('feixes', -0.7, 2.85, 0.7, op, ease(t, 13.24, 13.8), 2.2);
  } else if (t < 20.8) {
    // ——— 4 · no campo ———
    if (t < 16.4) {
      const w = mover(t, 14.8, 15.75, [FX - 1.7, 0.6], [FX - 0.4, 0.4]);
      pessoa('jose', w.x, w.z, { e: t > 15.8 ? 'surprised' : 'happy', blink: B(1), look: t > 15.8 ? 1 : 0.3, walk: w.walk, bob: w.bob }, L);
      const de = [[FX + 4.2, -3.2], [FX + 3.6, 0.6], [FX + 4.0, -1.6], [FX - 3.8, -1.8], [FX - 4.2, -3.4], [FX + 4.4, -4.2]];
      const para = [[FX + 1.5, -1.6], [FX + 0.6, -0.2], [FX + 1.3, -0.9], [FX - 1.3, -1.0], [FX - 0.6, -2.1], [FX + 0.4, -2.4]];
      irmaos(para, (k, i) => { const m = mover(t, 15.2 + i * 0.08, 16.2, de[i], para[i]); return { x: m.x, z: m.z, walk: m.walk, bob: m.bob, e: 'angry', blink: B(i + 2), look: m.x > FX ? -1 : 1 }; });
    } else if (t < 18.8) {
      pessoa('jose', FX - 0.45, 0.4, { e: 'surprised', blink: B(1), look: 1, armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 }, L);
      const para = t > 17.6;
      irmaos([[FX + 1.15, 0.7], [FX + 0.45, -0.5], [FX - 0.05, -1.4]], (k, i) => i === 0
        ? { e: para ? (talk(t, 17.6, 18.5) ? 'talk' : 'surprised') : 'sad', blink: B(2), look: -1, armL: para ? 2.3 : 0.2, bendL: para ? 0.5 : 0.12, armR: para ? 2.3 : 0.2, bendR: para ? 0.5 : 0.12 }
        : { e: para ? 'surprised' : 'angry', blink: B(i + 2), look: para && i === 1 ? 1 : -1, armL: 0.2, armR: i === 1 && !para ? 0.9 : 0.2, bendR: i === 1 && !para ? -0.4 : 0.12 });
    } else {
      pessoa('joseS', POCO[0], POCO[1], { e: 'sad', blink: B(1), look: 0.3, armL: 2.6, bendL: 0.4, armR: 2.6, bendR: 0.4 }, L, 1, -0.42);
      irmaos([[FX - 1.05, -2.2], [FX + 1.05, -2.0], [FX + 0.05, -3.3]], (k, i) => i === 1
        ? { e: 'focus', blink: B(3), look: t > 19.9 ? 1 : -1, tunica: 'dobrada', tunicaCores: CORES, armL: 0.3, bendL: -1.3, armR: 0.3, bendR: -1.3 }
        : { e: i === 0 ? 'sad' : 'angry', blink: B(i + 2), look: i === 0 ? 1 : 0 });
    }
  } else if (t < 24.4) {
    // ——— 5 · vendido ———
    if (t < 22.7) {
      const deu = t > 21.24;
      pessoa('mercador', FX - 1.3, 0, { e: 'happy', blink: B(7), look: 1, bolsa: deu ? 0 : 'd', armR: deu ? 0.2 : 0.85, bendR: deu ? 0.12 : 0.25, armL: 0.2 }, L);
      pessoa('juda', FX - 0.2, 0, { e: deu ? 'focus' : 'neutral', blink: B(3), look: -1, bolsa: deu ? 'e' : 0, armL: t > 20.85 ? (deu ? 0.6 : 0.85) : 0.2, bendL: deu ? 0.2 : 0.25 }, L);
      pessoa('joseS', FX - 2.0, -1.3, { e: 'sad', blink: B(1), look: 0.6 }, L);
      camelos[0].position.set(FX - 1.4, 0, -4.4); camelos[0].rotation.y = 0.35;
      camelos[1].position.set(FX + 2.5, 0, -6.5); camelos[1].rotation.y = 0.35;
    } else {
      const k = ease(t, 22.7, 24.4), anda = t > 22.7;
      const cm = camelos[0]; camelos[1].visible = false; cm.position.set(lerp(FX - 4.0, FX - 7.0, k), 0, lerp(-3.2, -4.25, k)); cm.rotation.y = Math.atan2(0.35, -1); patas(cm, t, anda);
      const jx = cm.position.x + 1.2, jz = cm.position.z + 0.8;
      pessoa('joseS', jx, jz, { e: 'sad', blink: B(1), look: -0.6, armL: 0.3, bendL: -1.3, armR: 0.3, bendR: -1.3, walk: anda ? t * 8 : 0, bob: anda ? -Math.abs(Math.sin(t * 8)) * .012 : 0 }, L);
      cm.updateMatrixWorld(true); cordaEntre(cm.localToWorld(new THREE.Vector3(-0.75, 1.55, 0)), new THREE.Vector3(jx, 0.74, jz + 0.06));
    }
  } else if (t < 27.48) {
    // ——— 6 · a história horrível ———
    if (t < 25.7) {
      pessoa('jaco', -1.1, -0.2, { e: 'happy', blink: B(9), look: 1, cajado: true }, L);
      const de = [[3.6, 0.2], [3.9, -0.8], [4.4, 0.6], [4.6, -1.6]], para = [[0.1, 0.1], [0.7, -0.7], [1.2, 0.3], [0.45, -1.6]];
      irmaos(para, (k, i) => { const m = mover(t, 24.4, 25.5, de[i], para[i]); return { x: m.x, z: m.z, walk: m.walk, bob: m.bob, e: 'sad', blink: B(i + 2), look: -1, tunica: i === 1 ? 'rasgada' : 0, tunicaCores: CORES, armL: i === 1 ? 0.3 : 0.2, bendL: i === 1 ? -1.3 : 0.12, armR: i === 1 ? 0.3 : 0.2, bendR: i === 1 ? -1.3 : 0.12 }; });
    } else {
      const chora = t > 26.16;
      pessoa('jaco', -1.0, -0.2, { e: chora ? 'sad' : 'surprised', blink: B(9), look: 1, lagrima: ease(t, 26.16, 26.5), armL: chora ? 0.75 : 0.2, bendL: chora ? -2.2 : 0.12, armR: chora ? 0.75 : 0.2, bendR: chora ? -2.2 : 0.12 }, L);
      pessoa('juda', 0.1, 0.0, { e: talk(t, 25.7, 26.7) ? 'talk' : 'sad', blink: B(3), look: -1, tunica: 'rasgada', tunicaCores: CORES, armL: 1.6, bendL: -0.3, armR: -0.6, bendR: -0.9 }, L);
    }
  } else if (t < 33.56) {
    // ——— 7 · Egito: trabalha, acusado, cadeia ———
    if (t < 29.7) {
      const w = mover(t, 27.6, 29.6, [PX + 2.4, 0.2], [PX + 0.4, 0], 7);
      pessoa('joseServo', w.x, w.z, { e: 'tired', blink: B(1), look: -0.5, jarro: 1, armR: 2.75, bendR: 0.5, walk: w.walk, bob: w.bob }, L);
    } else if (t < 32.24) {
      const acusa = t > 30.64, g = mover(t, 30.9, 31.7, [PX + 3.2, -0.4], [PX + 1.45, -0.3], 9);
      pessoa('egipcia', PX - 1.15, -0.2, { e: acusa ? 'angry' : 'neutral', blink: B(6), look: 1, armR: acusa ? 1.6 : 0.2, bendR: acusa ? 0.05 : 0.12 }, L);
      pessoa('joseServo', PX + 0.3, 0, { e: t > 31.2 ? 'sad' : acusa ? 'surprised' : 'tired', blink: B(1), look: acusa ? -1 : 0, jarro: 1, armR: 2.75, bendR: 0.5, armL: acusa ? 0.75 : 0.2, bendL: acusa ? -2.2 : 0.12 }, L);
      if (t > 30.9) pessoa('guarda', g.x, g.z, { e: 'angry', blink: B(5), look: -1, cajado: true, walk: g.walk, bob: g.bob }, L);
    } else {
      grades.visible = true;
      pessoa('joseServo', CX, -0.6, { e: 'sad', blink: B(1), look: 0 }, L);
    }
  } else if (t < 39.32) {
    // ——— 8 · interpreta sonhos; a notícia chega ao faraó ———
    if (t < 36.2) {
      janelaLuz.visible = true;
      pessoa('copeiro', CX - 1.1, -0.4, { e: t > 35.6 ? 'happy' : 'surprised', blink: B(4), look: 1 }, L);
      pessoa('joseServo', CX + 0.05, -0.7, { e: talk(t, 34.3, 36.0) ? 'talk' : 'focus', blink: B(1), look: -1, armL: t > 34.3 ? 1.2 : 0.2, bendL: t > 34.3 ? 0.6 : 0.12 }, L);
      pessoa('padeiro', CX + 1.15, -0.5, { e: 'neutral', blink: B(8), look: -1 }, L);
      const op = ease(t, 35.36, 35.7);
      if (op > 0) bal('uvas', CX - 0.95, 2.65, -0.3, op, 0, 1.8);
    } else if (t < 38.3) {
      const w = mover(t, 36.3, 37.4, [EX + 2.8, -0.4], [EX + 0.45, -0.7], 12);
      pessoa('farao', EX - 0.8, -1.5, { e: t > 37.6 ? 'surprised' : 'neutral', blink: B(10), look: 1 }, L);
      pessoa('copeiro', w.x, w.z, { e: t > 37.4 ? 'talk' : 'happy', blink: B(4), look: -1, walk: w.walk, bob: w.bob, armL: t > 37.4 ? 2.3 : 0.2, bendL: t > 37.4 ? 0.4 : 0.12 }, L);
    } else {
      pessoa('farao', EX - 0.8, -1.5, { e: 'focus', blink: B(10), look: 0.6 }, L);
      pessoa('copeiro', EX + 0.45, -0.7, { e: 'happy', blink: B(4), look: -1 }, L);
    }
  } else if (t < 43.8) {
    // ——— 9 · governador; comida guardada ———
    if (t < 40.8) {
      pessoa('farao', EX - 0.8, -1.5, { e: t > 40.24 ? 'happy' : t > 39.68 ? 'surprised' : 'focus', blink: B(10), look: 1 }, L);
      pessoa('joseServo', EX + 0.45, -0.6, { e: talk(t, 39.4, 40.6) ? 'talk' : 'happy', blink: B(1), look: -1, armL: 1.2, bendL: 0.6 }, L);
      const op = ease(t, 39.32, 39.6) * (1 - ease(t, 40.55, 40.8));
      if (op > 0) bal('espigas', EX - 0.75, 2.75, -1.3, op, 0, 2.0);
    } else if (t < 42.6) {
      const k = t >= 40.85 ? 1 : 0, pp = { e: 'happy', blink: B(1), look: -0.6, armL: t > 41.3 ? 0.75 : 0.2, bendL: t > 41.3 ? 0.3 : 0.12, armR: t > 41.3 ? 0.75 : 0.2, bendR: t > 41.3 ? 0.3 : 0.12 };
      pessoa('farao', EX - 0.8, -1.5, { e: 'happy', blink: B(10), look: 1, armR: 0.9, bendR: -0.3 }, L);
      pessoa(k ? 'joseGov' : 'joseServo', EX + 0.4, -0.6, pp, L);
    } else {
      pessoa('joseGov', GX - 0.9, 0.4, { e: talk(t, 42.6, 43.5) ? 'talk' : 'happy', blink: B(1), look: 1, armR: 1.6, bendR: 0.05 }, L);
      const w1 = mover(t, 42.4, 44.0, [GX + 2.4, 0.2], [GX + 0.6, -1.2], 8), w2 = mover(t, 42.4, 44.0, [GX + 2.6, -1.6], [GX + 1.5, -2.7], 8);
      pessoa('trab1', w1.x, w1.z, { e: 'happy', blink: B(11), look: -1, saco: 1, armL: 0.3, bendL: -1.3, armR: 0.3, bendR: -1.3, walk: w1.walk, bob: w1.bob }, L);
      pessoa('trab2', w2.x, w2.z, { e: 'neutral', blink: B(12), look: -1, saco: 1, armL: 0.3, bendL: -1.3, armR: 0.3, bendR: -1.3, walk: w2.walk, bob: w2.bob }, L);
    }
  } else if (t < 46.4) {
    // ——— 10 · a fome; os irmãos aparecem ao longe ———
    const xs = [-0.9, 0.0, 0.9, -0.45, 0.45, 1.35];
    irmaos(xs.map((x, i) => [SX + x, 0]), (k, i) => { const m = mover(t, 44.5, 46.4, [SX + xs[i] * 1.2, -15 - (i > 2 ? 1.2 : 0)], [SX + xs[i], -4.2 - (i > 2 ? 1.0 : 0)], 8); return { x: m.x, z: m.z, walk: m.walk, bob: m.bob, e: 'tired', blink: B(i + 2), op: ease(t, 44.4, 44.9) }; });
  } else if (t < 60.92) {
    // ——— 11–13 · no palácio: curvam-se; José se revela; abraço; Jacó chega ———
    const GOV = [EX - 1.1, -0.4];
    const KP = [[EX - 0.3, -0.1], [EX + 0.3, -0.9], [EX + 0.5, 0.1], [EX + 0.95, -0.85], [EX + 1.15, 0.15], [EX - 0.05, -1.3]];
    if (t < 49.36) {
      const desce = ease(t, 46.4, 46.85), ergue = t > 48.4;
      pessoa('joseGov', GOV[0], GOV[1], { e: 'focus', blink: B(1), look: 1 }, L);
      const perto = t > 47.8; irmaos(KP.map((p, i) => perto && (i === 3 || i === 4) ? null : p), (k, i) => ({ e: 'sad', blink: !ergue || B(i + 2), look: -1, lean: -12 * desce * (ergue ? 0.55 : 1), armL: 0.2 + 0.1 * desce, bendL: 0.12 - 1.42 * desce, armR: 0.2 + 0.1 * desce, bendR: 0.12 - 1.42 * desce }));
    } else if (t < 51.2) {
      pessoa('joseGov', GOV[0], GOV[1], { e: 'sad', blink: t > 50.2 && t < 50.6, look: -1, lagrima: ease(t, 49.9, 50.3) }, L);
      irmaos(KP.map((p, i) => i === 0 ? [p[0] + 0.35, p[1]] : i === 5 ? null : p), (k, i) => ({ e: 'sad', blink: B(i + 2), look: -1, lean: -5, armL: 0.3, bendL: -1.3, armR: 0.3, bendR: -1.3 }));
    } else if (t < 55.72) {
      const testa = t < 52.6, abre = t > 53.68, peito = t > 54.68;
      const BP = [[EX - 0.1, -0.2], [EX + 0.5, -0.95], [EX + 0.8, 0.15], [EX + 1.15, -0.9], [EX + 1.3, 0.1], [EX + 0.2, -1.6]];
      pessoa('joseGov', GOV[0], GOV[1], { e: testa ? (talk(t, 51.2, 52.3) ? 'talk' : 'focus') : abre ? (talk(t, 54.68, 55.3) ? 'talk' : 'happy') : 'sad', blink: B(1), look: 1, lagrima: abre ? 1 : 0,
        armR: testa ? 1.6 : peito ? 0.75 : abre ? 1.9 : 0.2, bendR: testa ? 0.05 : peito ? -2.2 : abre ? -0.2 : 0.12, armL: abre ? 1.9 : 0.2, bendL: abre ? -0.2 : 0.12 }, L);
      irmaos(BP, (k, i) => ({ e: testa ? 'surprised' : abre ? 'surprised' : 'sad', blink: B(i + 2), look: -1 }));
    } else if (t < 58.4) {
      const abraca = ease(t, 57.0, 57.5), medo = t > 56.2 && t < 57.2;
      const BP = [[EX - 0.1, -0.2], [EX + 0.5, -0.95], [EX + 0.8, 0.15], [EX + 1.15, -0.9], [EX + 1.3, 0.1], [EX + 0.2, -1.6]];
      const HP = [[EX - 1.13, -0.02], [EX + 0.23, -0.02], [EX - 0.75, -0.75], [EX - 1.5, -0.5], [EX - 0.15, -0.8], [EX + 0.6, -0.55]];
      const J = [lerp(GOV[0], EX - 0.45, abraca), lerp(GOV[1], -0.15, abraca)];
      pessoa('joseGov', J[0], J[1], { e: 'happy', blink: abraca > 0.5, look: 1, lagrima: 1, armL: lerp(1.9, 1.25, abraca), bendL: lerp(-0.2, 0.35, abraca), armR: lerp(1.9, 1.25, abraca), bendR: lerp(-0.2, 0.35, abraca) }, L);
      irmaos(BP, (k, i) => { const x = lerp(BP[i][0], HP[i][0], abraca), z = lerp(BP[i][1], HP[i][1], abraca) + (i === 0 ? 0.5 * Math.sin(abraca * Math.PI) : 0), esq = HP[i][0] < EX - 0.45;
        return { x, z, e: abraca > 0.5 ? 'happy' : medo ? 'sad' : 'surprised', blink: abraca > 0.5 ? i % 2 === 0 : B(i + 2), look: esq ? 1 : -1, walk: t > 57.0 && t < 57.5 ? t * 10 : 0,
          lean: (esq ? 6 : -6) * abraca }; });
    } else {
      const HP = [[EX - 1.13, -0.02], [EX + 0.23, -0.02], [EX - 0.75, -0.75], [EX - 1.5, -0.5], [EX - 0.15, -0.8], [EX + 0.6, -0.55]];
      const HP2 = HP.map(([x, z], i) => i === 3 ? null : [x - 0.3, z - 0.3]);
      const chama = t > 58.56 && t < 59.5, jw = mover(t, 59.1, 59.85, [EX - 0.42, -0.15], [EX + 0.35, -0.3], 10), cw = mover(t, 58.7, 59.85, [EX + 3.4, -2.6], [EX + 1.0, -0.4], 7);
      const junto = t > 59.84;
      irmaos(HP2, (k, i) => ({ e: 'happy', blink: B(i + 2), look: 1 }));
      pessoa('joseGov', jw.x, jw.z, { e: 'happy', blink: B(1) && !junto, look: 1, walk: jw.walk, bob: jw.bob, lagrima: 1, armR: chama ? 2.8 + Math.sin(t * 14) * 0.2 : junto ? 1.4 : 0.2, bendR: chama ? 0.2 : junto ? 0.5 : 0.12 }, L);
      pessoa('jaco', cw.x, cw.z, { e: 'happy', blink: junto ? true : B(9), look: -1, walk: cw.walk, bob: cw.bob, cajado: true, lagrima: ease(t, 59.9, 60.2), armR: 0.2 }, L);
    }
  } else {
    // ——— 14 · todos juntos em Gósen ———
    pessoa('jaco', GO - 0.4, 0, { e: 'happy', blink: B(9), look: 1, cajado: true, armR: 1.0, bendR: 0.4 }, L);
    pessoa('joseGov', GO + 0.4, 0.05, { e: t > 61.0 && t < 62.4 ? 'talk' : 'happy', blink: B(1), look: -1, armL: 1.0, bendL: 0.4 }, L);
    const BP = [[GO - 1.1, -0.7], [GO + 1.1, -0.75], [GO - 0.55, -1.5], [GO + 0.55, -1.55], [GO - 1.5, -0.1], [GO + 1.5, -0.05]];
    irmaos(BP, (k, i) => ({ e: 'happy', blink: B(i + 2), look: BP[i][0] < GO ? 1 : -1 }));
  }
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.y = Math.atan2(cam.position.x - c.m.position.x, cam.position.z - c.m.position.z);
  estouros(t);
  veu.material.opacity = ease(t, 66.95, 67.65);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
