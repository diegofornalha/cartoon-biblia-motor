// 011 · Elias no Monte Carmelo — estilo Cartoon 3D. Sem texto, letras ou números. Deus aparece só como LUZ e FOGO.
// "se cortando" não é mostrado: os profetas só pulam, gritam e imploram. Fogo sem pisca-pisca (brilho sobe uma vez e fica).
// Linha do tempo = narração (011_elias.mp3); cada evento cai no segundo da palavra dele.
// Lugares: Monte Carmelo, topo (x = 0), terra seca (x = -200), a subida do monte (x = 200).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 57.44;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), k).getHexString();

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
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
const sprite = (cv, w, h, extra = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, ...extra }));
const encara = m => { m.rotation.set(0, Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z), 0); };
const textura = (cor, pinta, rep) => { const c = canvas(512, 512), g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 512, 512); pinta(g); const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t; };
const brilhoCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, `rgba(${r},${g2},${b},1)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };
const glowMat = (cv, o = 0) => new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false });

// ——— céu com sol (segue a câmera) ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sol: { value: 0 }, sd: { value: new THREE.Vector3(0, 0.3, -1) } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sd; uniform float sol; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); vec3 c = mix(hor, top, pow(y, .55));
      float d = dot(v, normalize(sd));
      c += vec3(1.,.6,.25)*smoothstep(.94,.9985,d)*sol*.45;
      c = mix(c, vec3(1.,.96,.7), smoothstep(.9976,.9984,d)*sol);
      gl_FragColor = vec4(c,1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const _f = new THREE.Vector3(), _r = new THREE.Vector3();
function solNoQuadro(dx, dy) { cam.getWorldDirection(_f); _r.crossVectors(_f, cam.up).normalize(); skyMat.uniforms.sd.value.copy(_f).addScaledVector(_r, dx).addScaledVector(cam.up, dy); skyMat.uniforms.sol.value = 1; }

// chão geral: terra seca do monte
const terraTx = textura('#c4a46c', g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '240,220,170' : '120,90,50'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 0.2);
{ const chao = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1000), toon('#ffffff', { map: terraTx })); chao.rotation.x = -Math.PI / 2; scene.add(chao); }
function arvoreSeca(x, z, s = 1, rot = 0) { // árvore sem folhas, galhos secos
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g);
  add(g, new THREE.Mesh(new THREE.CylinderGeometry(0.14 * s, 0.26 * s, 2.6 * s, 7), toon('#6a4a30')), 0, 1.3 * s, 0, 0.03);
  for (const [a, h, l] of [[0.7, 2.2, 1.2], [-0.8, 1.9, 1.1], [0.3, 2.6, 0.9], [-0.4, 2.5, 0.8]]) { const b = add(g, new THREE.Mesh(new THREE.CylinderGeometry(0.04 * s, 0.09 * s, l * s, 6), toon('#6a4a30')), Math.sin(a) * l * s * 0.45, h * s + Math.cos(a) * l * s * 0.4, 0, 0.025); b.rotation.z = -a; }
}
function pedra(x, z, s, cor = '#9a9286') { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), toon(cor)), x, s * 0.45, z, 0.03); m.scale.y = 0.65; m.rotation.y = rnd(x * 3 + z) * 3; return m; }
function tufo(x, z, cor = '#b8a050') { for (let k = 0; k < 4; k++) { const c = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.35, 4), toon(cor)), x + (k - 1.5) * 0.06, 0.15, z, 0.01); c.rotation.z = (k - 1.5) * 0.3; } }
function morro(x, z, r, h, cor) { const m = add(scene, new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon(cor)), x, 0, z, 0); m.scale.y = h / r; return m; }

// ——— TERRA SECA (x = -200) ———
let ARV_C;
const SX = -200;
{
  const rach = textura('#c8945a', g => {
    g.strokeStyle = '#6a4024'; g.lineCap = 'round';
    for (let i = 0; i < 70; i++) { let x = rnd(i) * 512, y = rnd(i * 5) * 512; g.lineWidth = 3 + rnd(i * 2) * 4; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (rnd(i * 9 + k) - 0.5) * 90; y += (rnd(i * 11 + k) - 0.5) * 90; g.lineTo(x, y); } g.stroke(); }
    for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,230,180,${.08 + rnd(i * 3) * .1})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 13) * 512, 6, 3); }
  }, 1); rach.repeat.set(10, 10);
  const m = new THREE.Mesh(new THREE.CircleGeometry(60, 48), toon('#ffffff', { map: rach })); m.rotation.x = -Math.PI / 2; add(scene, m, SX, 0.012, 0, 0);
  // leito de riacho seco: faixa mais escura com pedras
  const leito = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 40), toon('#a8784a')); leito.rotation.x = -Math.PI / 2; leito.rotation.z = 0.5; add(scene, leito, SX + 3.5, 0.02, -8, 0);
  for (let i = 0; i < 14; i++) pedra(SX + 3.5 + (rnd(i) - 0.5) * 2 - (i - 7) * 0.55, -8 + (i - 7) * 1.1, 0.14 + rnd(i * 2) * 0.12, '#a89c8a');
  arvoreSeca(SX - 2.8, -5, 1.1, 0.3); arvoreSeca(SX + 1.2, -6.5, 1.15, 0.9); ARV_C = scene.children[scene.children.length - 1]; arvoreSeca(SX + 4.2, -11, 0.9, 1.2); arvoreSeca(SX - 7, -14, 1.2, 2);
  for (let i = 0; i < 10; i++) pedra(SX + (rnd(i * 4) - 0.5) * 16, -3 - rnd(i * 6) * 14, 0.2 + rnd(i) * 0.25, '#b0a08a');
  for (let i = 0; i < 12; i++) tufo(SX + (rnd(i * 8) - 0.5) * 12, -1 - rnd(i * 9) * 12, '#a8904a');
  for (const [x, z, r, h, c] of [[-30, -70, 30, 10, '#c09a6a'], [10, -80, 40, 14, '#b89064'], [40, -65, 25, 8, '#c8a476'], [-60, -60, 22, 7, '#c8a070']]) morro(SX + x, z, r, h, c);
}
// planta murcha no primeiro plano da seca
const murcha = new THREE.Group(); murcha.position.set(SX + 0.3, 0, -0.4); scene.add(murcha);
add(murcha, new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.5, 6), toon('#8a7a3a')), 0, 0.25, 0, 0.012);
for (const s of [-1, 1]) { const f = add(murcha, new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 6), toon('#a89040')), s * 0.12, 0.33, 0, 0.012); f.scale.set(1, 0.25, 0.5); f.rotation.z = s * -0.9; }

// ——— A SUBIDA (x = 200): uma trilha de pedra subindo para a direita, o pico ao fundo ———
const UX = 200, UA = 0.26;
const rampaY = x => (x - UX) * Math.tan(UA);
{
  const g = new THREE.Group(); g.position.set(UX, 0, 0); g.rotation.z = UA; scene.add(g);
  add(g, new THREE.Mesh(new THREE.BoxGeometry(40, 6, 4.5), toon('#b89a64')), 0, -3, -0.6, 0.05);
  const r = new THREE.Mesh(new THREE.PlaneGeometry(40, 4.5), toon('#ffffff', { map: terraTx })); r.rotation.x = -Math.PI / 2; add(g, r, 0, 0.005, -0.6, 0);
  for (let i = 0; i < 16; i++) { const x = -6 + i * 0.9 + (rnd(i) - 0.5) * 0.4, z = -2.4 + rnd(i * 7) * 0.5; const m = add(g, new THREE.Mesh(new THREE.DodecahedronGeometry(0.16 + rnd(i) * 0.14, 0), toon('#9a9286')), x, 0.08, z, 0.03); m.scale.y = 0.6; }
  for (let i = 0; i < 5; i++) { const x = -5 + i * 2.6, z = 1.3; const m = add(g, new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), toon('#9a9286')), x, 0.08, z, 0.03); m.scale.y = 0.6; }
  { const pts = [[15, 0], [11, 2], [7.2, 5], [4.6, 8], [2.6, 10.6], [1.1, 12.2], [0, 12.6]].map(([r, y]) => new THREE.Vector2(r, y));
    add(scene, new THREE.Mesh(new THREE.LatheGeometry(pts, 40), toon('#a89464')), UX + 3.5, 0, -18, 0.08);
    for (let i = 0; i < 9; i++) { const a = -1.2 + i * 0.3, r = 9 + rnd(i) * 2; arvoreSeca(UX + 3.5 + Math.sin(a) * r, -18 + Math.cos(a) * r, 0.9, i); } }
  morro(UX - 14, -40, 20, 6, '#b8a476');
  for (let i = 0; i < 3; i++) { const x = UX - 2.5 + i * 3.0; arvoreSeca(x, -2.7, 0.6, i); scene.children[scene.children.length - 1].position.y = rampaY(x) - 0.05; }
}

// ——— TOPO DO CARMELO (x = 0) ———
for (let i = 0; i < 16; i++) { const x = (rnd(i * 4 + 1) - 0.5) * 22, z = -4 - rnd(i * 6 + 2) * 14; if (Math.abs(x) < 7 && z > -13) continue; pedra(x, z, 0.25 + rnd(i) * 0.35); }
for (let i = 0; i < 20; i++) { const x = (rnd(i * 8 + 3) - 0.5) * 16, z = 3 - rnd(i * 9 + 4) * 16; if (Math.abs(x) < 5 && z > -12) continue; tufo(x, z); }
for (const [x, z, r, h, c] of [[-40, -90, 40, 12, '#9aa070'], [30, -100, 50, 16, '#a8a478'], [70, -80, 30, 9, '#b0a070'], [-80, -70, 30, 8, '#b4a476']]) morro(x, z, r, h, c);
{ // o mar lá embaixo, no horizonte (faixa azul)
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(600, 120), toon('#4a8ac0')); mar.rotation.x = -Math.PI / 2; add(scene, mar, 0, -0.4, -170, 0);
}
arvoreSeca(-6.5, -9, 1.0, 0.4); arvoreSeca(7.5, -13, 0.9, 1.4);
// a pedra onde Elias se senta para as ironias
const PEDRA_SENTA = pedra(-0.3, 0.95, 0.42, '#a09888'); PEDRA_SENTA.scale.set(1.4, 0.75, 0.7);

// ——— os dois altares ———
const EAX = -1.2, EAZ = -1.0;   // altar de Elias (12 pedras, valeta em volta)
const BAX = 2.1, BAZ = -2.8;    // altar de Baal (bloco vermelho enfeitado)
function lenha(g, y) { const L = []; for (let i = 0; i < 5; i++) { const m = add(g, new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.0, 8), toon(i % 2 ? '#8a5a30' : '#7a4a26')), -0.32 + i * 0.16, y + 0.07 + (i % 2) * 0.04, 0, 0.02); m.rotation.x = Math.PI / 2; L.push(m); } for (let i = 0; i < 2; i++) { const m = add(g, new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.9, 8), toon('#6a4022')), 0, y + 0.2, -0.18 + i * 0.36, 0.02); m.rotation.z = Math.PI / 2; L.push(m); } return L; }
function oferta(g, y) { // a oferta: um fardo de pano amarrado (saco com nó em cima)
  const o = new THREE.Group(); o.position.set(0, y, 0); g.add(o);
  const b = add(o, new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), toon('#e2d2aa')), 0, 0.17, 0, 0.025); b.scale.set(1.4, 0.72, 0.95);
  const c = add(o, new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 6, 20), toon('#8a3a2a')), 0, 0.17, 0, 0); c.rotation.y = Math.PI / 2; c.scale.set(0.9, 0.86, 1);
  
  return o;
}
const ALT_E = (() => {
  const g = new THREE.Group(); g.position.set(EAX, 0, EAZ); scene.add(g);
  const valeta = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.12, 40), toon('#7a5a3a')); valeta.rotation.x = -Math.PI / 2; add(g, valeta, 0, 0.018, 0, 0); valeta.scale.set(1.15, 0.85, 1);
  const agua = new THREE.Mesh(new THREE.RingGeometry(0.88, 1.09, 40), new THREE.MeshToonMaterial({ color: '#4aa0e0', gradientMap: grad3, transparent: true, opacity: 0.95 })); agua.rotation.x = -Math.PI / 2; add(g, agua, 0, 0.024, 0, 0); agua.scale.set(1.15, 0.85, 1);
  const pedras = [], mats = [];
  for (let L = 0; L < 2; L++) for (let i = 0; i < 6; i++) {
    const x = -0.37 + (i % 3) * 0.37, z = -0.18 + Math.floor(i / 3) * 0.36, cor = ['#a8a49a', '#9a968c', '#b4aea2'][(i + L) % 3];
    const mt = toon(cor); mats.push([mt, new THREE.Color(cor)]);
    const m = add(g, new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.3, 0.35), mt), x, 0.15 + L * 0.3, z, 0.025); m.rotation.y = (rnd(i + L * 6) - 0.5) * 0.2; pedras.push(m);
  }
  const lenhaL = lenha(g, 0.6), of = oferta(g, 0.84);
  const cinza = add(g, new THREE.Mesh(new THREE.SphereGeometry(0.5, 18, 10), toon('#5a5250')), 0, 0, 0, 0.025); cinza.scale.set(1.2, 0.22, 0.85);
  return { g, pedras, mats, lenhaL, of, agua, cinza };
})();
const ALT_B = (() => {
  const g = new THREE.Group(); g.position.set(BAX, 0, BAZ); scene.add(g);
  add(g, new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.6, 0.74), toon('#b8584a')), 0, 0.3, 0, 0.03);
  add(g, new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.1, 0.8), toon('#e8b030')), 0, 0.56, 0, 0.02);
  add(g, new THREE.Mesh(new THREE.CircleGeometry(0.12, 20), toon('#ffd040')), 0, 0.3, 0.375, 0.015);
  lenha(g, 0.6); oferta(g, 0.84);
  return { g };
})();

// ——— nuvens e fogo do céu ———
const NUVENS = new THREE.Group(); scene.add(NUVENS);
for (let i = 0; i < 9; i++) {
  const cx = (i - 4) * 3.2 + (rnd(i) - 0.5) * 1.5, cz = -7 - rnd(i * 3) * 6; if (Math.abs(cx - EAX) < 1.8 && cz < -6) continue;
  for (let k = 0; k < 4; k++) { const c = add(NUVENS, new THREE.Mesh(new THREE.SphereGeometry(1.0 + rnd(i * 5 + k) * 0.8, 14, 10), toon(k % 2 ? '#fff6f0' : '#f4ece6', { emissive: '#b8a8a8' })), cx + (k - 1.5) * 1.1, 11 + rnd(i * 7 + k) * 0.8, cz, 0); c.scale.y = 0.55; }
}
NUVENS.visible = false;
const raiosCv = (() => { const c = canvas(512, 512), g = c.getContext('2d');
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; g.save(); g.translate(256, 256); g.rotate(a); const gr = g.createLinearGradient(0, 0, 250, 0); gr.addColorStop(0, 'rgba(255,236,170,.7)'); gr.addColorStop(1, 'rgba(255,236,170,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(250, -22); g.lineTo(250, 22); g.closePath(); g.fill(); g.restore(); }
  return c; })();
const LUZ = { halo: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 150))), nucleo: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 255, 235))), raios: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(raiosCv)) };
Object.values(LUZ).forEach(m => scene.add(m));
function luz(t, x, y, z, s, o) { // a luz divina: halo, núcleo e raios girando devagar
  for (const [k, f, a] of [['raios', 1.7, 0.4], ['halo', 1.2, 0.75], ['nucleo', 0.45, 1.0]]) {
    const m = LUZ[k]; m.visible = o > 0; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); if (k === 'raios') m.rotateZ(t * 0.12); m.scale.setScalar(s * f); m.material.opacity = o * a;
  }
}
// coluna de fogo que desce do céu (cartão vertical virado para a câmera, base no topo do altar)
const colunaCv = (() => { const c = canvas(256, 1024), g = c.getContext('2d');
  const lin = (x0, c0, c1) => { const gr = g.createLinearGradient(0, 0, 256, 0); gr.addColorStop(0, c0); gr.addColorStop(0.5, c1); gr.addColorStop(1, c0); return gr; };
  g.fillStyle = lin(0, 'rgba(255,120,30,0)', 'rgba(255,150,40,.95)'); g.fillRect(0, 0, 256, 1024);
  g.fillStyle = lin(0, 'rgba(255,210,80,0)', 'rgba(255,230,120,1)'); g.fillRect(48, 0, 160, 1024);
  g.fillStyle = lin(0, 'rgba(255,250,220,0)', 'rgba(255,252,230,1)'); g.fillRect(92, 0, 72, 1024);
  const fade = g.createLinearGradient(0, 0, 0, 1024); fade.addColorStop(0, 'rgba(0,0,0,1)'); fade.addColorStop(0.18, 'rgba(0,0,0,0)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = fade; g.fillRect(0, 0, 256, 1024);
  return c; })();
const colGeo = new THREE.PlaneGeometry(1, 1); colGeo.translate(0, 0.5, 0);
const COLUNA = new THREE.Mesh(colGeo, new THREE.MeshBasicMaterial({ map: tex(colunaCv), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })); COLUNA.renderOrder = 5; scene.add(COLUNA);
// labaredas de desenho (contorno ameixa)
const chamaCv = (() => { const c = canvas(256, 384), g = c.getContext('2d'); g.lineJoin = 'round';
  const gota = (cx, by, w, h, cor, lw) => { g.beginPath(); g.moveTo(cx, by - h); g.bezierCurveTo(cx + w * 0.9, by - h * 0.55, cx + w, by - h * 0.12, cx, by); g.bezierCurveTo(cx - w, by - h * 0.12, cx - w * 0.9, by - h * 0.55, cx, by - h); g.closePath(); g.fillStyle = cor; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
  gota(128, 372, 118, 360, '#ff7a22', 12); gota(128, 366, 78, 250, '#ffb030', 0); gota(128, 360, 44, 150, '#fff0a0', 0);
  return c; })();
const chGeo = new THREE.PlaneGeometry(1, 1.5); chGeo.translate(0, 0.75, 0);
const CHAMAS = Array.from({ length: 7 }, () => { const m = new THREE.Mesh(chGeo, new THREE.MeshBasicMaterial({ map: tex(chamaCv), transparent: true, alphaTest: 0.02, depthWrite: false, side: THREE.DoubleSide })); m.renderOrder = 7; scene.add(m); return m; });
const brasa = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 160, 60))); scene.add(brasa);
const vaporCv = (() => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(0.6, 'rgba(250,250,255,.6)'); gr.addColorStop(1, 'rgba(250,250,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; })();
const VAPOR = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(vaporCv), transparent: true, opacity: 0, depthWrite: false })); scene.add(m); return m; });
const POEIRA = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(brilhoCv(220, 190, 140)), transparent: true, opacity: 0, depthWrite: false })); scene.add(m); return m; });
// gotas de água pingando do altar
const GOTAS = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: '#7ac8f4' })); scene.add(m); return m; });
// folha seca que passa pelo altar frio ("nada acontece")
const folhaCv = (() => { const c = canvas(128, 128), g = c.getContext('2d'); g.beginPath(); g.moveTo(64, 10); g.quadraticCurveTo(116, 60, 64, 118); g.quadraticCurveTo(12, 60, 64, 10); g.closePath(); g.fillStyle = '#c89040'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.moveTo(64, 20); g.lineTo(64, 110); g.lineWidth = 4; g.stroke(); return c; })();
const FOLHA = sprite(folhaCv, 0.14, 0.14); scene.add(FOLHA);

// ——— personagens ———
const ELENCO = {
  elias: { pele: '#d9a47a', manto: '#8a6038', pelos: true, faixa: '#4a2e1a', cabelo: '#d8d2c8', estilo: 'longo', barba: '#e6e2da' },
};
const HD = { elias: 2 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
function pessoa(k, x, z, p, luzc, y = 0, s = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(s);
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const ERGUE = { armL: 2.5, bendL: 0.3, armR: 2.5, bendR: 0.3 };
const CAJ = { cajado: true, armL: 0.35, bendL: -0.9 };

// figurantes com desenhos prontos
const mkTx = (p, D) => { const cv = canvas(400, 500), g = cv.getContext('2d'); g.scale(0.5, 0.5); g.translate(100, 0); drawRobed(g, p, D); return tex(cv); };
const mkCard = () => { const geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return m; };
function figurante(m, x, z, map, luzc, y = 0, s = 1) { m.visible = true; m.position.set(x, y, z); m.scale.setScalar(s); m.material.map = map; m.material.needsUpdate = true; m.material.color.set(luzc); encara(m); }
const PELES = ['#d9a87e', '#c99a72', '#b98a62', '#e2b98f', '#a87850'];
const CAB = ['#2a1d16', '#3a2418', '#1e1612', '#6b4a30', '#4a3020'];
// os profetas de Baal: túnica vermelha, chapéu alto pontudo com disco de sol
const PROF = Array.from({ length: 8 }, (_, i) => {
  const D = { pele: PELES[i % 5], manto: ['#a8302a', '#8a2a4a', '#b84a2a', '#9a3a3a'][i % 4], barra: '#e8b030', faixa: i % 2 ? '#e8b030' : '#5a2a2a', cabelo: CAB[i % 5], estilo: 'curto', barba: i % 3 !== 2 ? CAB[(i + 1) % 5] : null, chapeu: ['#c8402a', '#7a2a5a', '#d06a2a', '#a83a3a'][(i + 1) % 4] };
  const lk = i % 2 ? -0.5 : 0.5;
  return {
    calmo: mkTx({ e: 'neutral', look: lk }, D), bravo: mkTx({ e: 'angry', look: lk, armL: 0.3, bendL: -1.6, armR: 0.3, bendR: -1.6 }, D),
    anda: [0, 1, 2, 3].map(f => mkTx({ e: 'focus', look: lk * 0.5, walk: f * Math.PI / 2 }, D)),
    lenha: mkTx({ e: 'focus', look: lk, armL: 0.9, bendL: -1.0, armR: 0.9, bendR: -1.0, lean: lk * 6 }, D),
    grita: mkTx({ e: 'grita', look: 0, ...ERGUE }, D), grita2: mkTx({ e: 'talk', look: lk, armL: 2.2, bendL: 0.6, armR: 2.7, bendR: -0.2 }, D),
    implora: mkTx({ e: 'sad', look: 0, sentado: true, armL: 2.4, bendL: 0.25, armR: 2.4, bendR: 0.25 }, D),
    cansado: mkTx({ e: 'tired', look: lk, sentado: true, armL: 0.3, bendL: -0.6, armR: 0.3, bendR: -0.6, suor: true }, D),
    espanto: mkTx({ e: 'panico', look: 0, armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 }, D),
    espanto2: mkTx({ e: 'surprised', look: lk * 0.4, armL: 1.3, bendL: 0.1, armR: 1.3, bendR: 0.1 }, D),
    curva: mkTx({ e: 'surprised', look: 0, lean: lk > 0 ? -12 : 12, armL: 0.3, bendL: -1.3, armR: 0.3, bendR: -1.3 }, D),
    ajoelhaD: mkTx({ e: 'sereno', look: 0, sentado: true, lean: 16, ...ORA }, D), ajoelhaE: mkTx({ e: 'sereno', look: 0, sentado: true, lean: -16, ...ORA }, D),
  };
});
const NPROF = 34;
const PROF_POS = Array.from({ length: NPROF }, (_, i) => { // atrás e à direita do altar de Baal, em fileiras soltas
  const row = Math.floor(i / 6), col = i % 6;
  return [0.9 + col * 1.0 + (row % 2) * 0.5 + (rnd(i) - 0.5) * 0.3 + row * 0.35, -3.9 - row * 1.25 - rnd(i * 3) * 0.4];
});
const PROF_M = PROF_POS.map(() => mkCard());
// o povo de Israel olhando, do outro lado
const ROUPAS = ['#5e7fa8', '#7a8a4a', '#8a6a9a', '#6a8a7a', '#a87a3a', '#4a7a6a'];
const POVO = Array.from({ length: 6 }, (_, i) => {
  const mulher = i % 3 === 0, D = { pele: PELES[(i + 2) % 5], manto: ROUPAS[i], barra: i % 2 ? '#e6d3b0' : null, cabelo: i === 4 ? '#e8e4dc' : CAB[(i + 1) % 5], estilo: 'curto', barba: !mulher && i % 2 ? CAB[i % 5] : null, capuz: mulher ? ['#e6d3b0', '#c98a6a'][i % 2] : null, cilios: mulher };
  return { calmo: mkTx({ e: 'neutral', look: 0.4 }, D), espanto: mkTx({ e: 'surprised', look: 0, armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 }, D), ajoelha: mkTx({ e: 'sereno', look: 0, sentado: true, lean: 16, armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 }, D), curva: mkTx({ e: 'sereno', look: 0, lean: -10, ...{ armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 } }, D) };
});
const POVO_POS = Array.from({ length: 14 }, (_, i) => [-2.6 - (i % 5) * 0.95 - Math.floor(i / 5) * 0.4 + (rnd(i * 2) - 0.5) * 0.3, -4.2 - Math.floor(i / 5) * 1.2 - rnd(i * 4) * 0.4]);
const POVO_M = POVO_POS.map(() => mkCard());

// ——— câmera ———
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a));
  cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k));
  cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k), lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1, l0, l1 || l0, fov]);
const EX = EAX - 0.86; // Elias em pé ao lado do altar dele (o jato do jarro cai no altar)
// 1 · a seca
P(0, 4.48, [SX + 0.6, 1.0, 4.2], [SX + 0.4, 1.5, 2.8], [SX + 0.4, 1.2, -4], [SX + 0.2, 1.3, -4], 50);
P(4.48, 7.44, [SX, 1.5, 6.4], [SX, 1.45, 5.6], [SX, 1.15, 0], null, 44);
P(7.44, 11.52, [SX, 1.5, 3.3], [SX, 1.5, 3.0], [SX, 1.35, 0.6], null, 40);
// 2 · sobe o Carmelo; chama os profetas de Baal
P(11.52, 13.24, [UX - 0.3, 1.2, 4.2], [UX + 1.0, 1.5, 4.2], [UX + 0.2, 3.4, -6], [UX + 1.4, 3.7, -6], 50);
P(13.24, 17.24, [-0.6, 3.0, 8.4], [-0.4, 2.8, 7.8], [0.8, 0.9, -2.8], null, 46);
// 3 · cada lado prepara um altar; fogo do céu decide
P(17.24, 19.6, [0.3, 4.6, 9.6], [0.3, 4.4, 9.2], [0.3, 0.7, -2.0], null, 46);
P(19.6, 22.16, [EX + 0.2, 0.85, 2.7], [EX + 0.2, 0.9, 2.4], [EX + 0.2, 2.5, EAZ - 1], [EX + 0.2, 2.4, EAZ - 1], 52); // um plano só: Elias de braço erguido, nuvens claras no céu acima
// 4 · gritam por horas; nada acontece
P(22.16, 26.48, [BAX, 2.9, 3.9], [BAX - 0.3, 2.8, 3.5], [BAX, 1.2, BAZ - 0.6], null, 46);
P(26.48, 29.52, [BAX, 1.3, 2.2], [BAX, 1.25, 1.8], [BAX, 0.9, BAZ - 0.5], null, 46);
// 5 · as ironias de Elias
P(29.52, 34.4, [0.15, 1.35, 5.9], [0.15, 1.35, 5.6], [0.35, 1.1, 0.0], null, 44);
// 6 · arruma o altar, joga água, ora
P(34.4, 36.8, [EAX - 0.3, 1.7, 4.0], [EAX - 0.3, 1.65, 3.7], [EAX - 0.3, 0.9, EAZ], null, 44);
P(36.8, 38.76, [EAX - 0.4, 1.4, 3.0], [EAX - 0.4, 1.4, 2.8], [EAX - 0.4, 0.95, EAZ], null, 44);
P(38.76, 42.68, [EAX - 0.3, 0.6, 3.6], [EAX - 0.3, 0.55, 3.9], [EAX - 0.3, 2.4, EAZ - 2], null, 50);
// 7 · cai fogo do céu
P(42.68, 44.0, [EAX + 0.6, 0.8, 7.6], [EAX + 0.6, 0.8, 7.8], [EAX + 0.4, 4.2, EAZ - 1], null, 56);
P(44.0, 48.4, [EAX - 0.6, 1.4, 4.2], [EAX - 0.6, 1.35, 3.9], [EAX - 0.6, 1.0, EAZ], null, 46);
// 8 · silêncio e choque geral
P(48.4, 51.48, [BAX + 0.2, 1.55, 2.6], [BAX + 0.2, 1.55, 2.3], [BAX + 0.2, 1.35, -1.2], null, 42);
P(51.48, 53.84, [-4.3, 2.3, 1.6], [-4.3, 2.2, 1.2], [-4.3, 1.2, -5.2], null, 46);
// 9 · quando a verdade aparece
P(53.84, DUR, [EAX - 0.2, 1.5, 4.4], [EAX - 0.1, 1.7, 5.4], [EAX - 0.2, 1.4, EAZ], [EAX, 1.6, EAZ - 1], 46);

const AMB = {
  seca: { top: '#8ab0d8', hor: '#fae0a8', hs: '#fff0d0', hg: '#9a7448', hi: 2.4, kc: '#fff0c8', ki: 2.3, luz: '#fff2dc' },
  dia: { top: '#3f80d8', hor: '#f2e0b8', hs: '#fff4e6', hg: '#8a8460', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },
  tarde: { top: '#4a64b0', hor: '#ffc27a', hs: '#ffe6c4', hg: '#8a6a50', hi: 2.2, kc: '#ffcc98', ki: 2.0, luz: '#fff0dc' },
  fogo: { top: '#5a5ca8', hor: '#ffb070', hs: '#ffe0b8', hg: '#8a6048', hi: 2.3, kc: '#ffc890', ki: 2.1, luz: '#fff0dc' },
};
function ambiente(a, b = a, k = 0) {
  const c = (x, y) => mixc(x, y, k);
  skyMat.uniforms.top.value.set(c(a.top, b.top)); skyMat.uniforms.hor.value.set(c(a.hor, b.hor));
  hemi.color.set(c(a.hs, b.hs)); hemi.groundColor.set(c(a.hg, b.hg)); hemi.intensity = lerp(a.hi, b.hi, k); key.color.set(c(a.kc, b.kc)); key.intensity = lerp(a.ki, b.ki, k);
  return c(a.luz, b.luz);
}

// estado dos altares ao longo do tempo
function altarEstado(t) {
  const molha = ease(t, 37.2, 38.6);                          // água encharca
  const q = { of: ease(t, 44.32, 45.0), le: ease(t, 45.36, 46.0), pe: ease(t, 46.3, 47.0), ag: ease(t, 47.2, 47.6) };
  ALT_E.of.visible = q.of < 1; ALT_E.of.scale.set(1 - q.of * 0.9, 1 - q.of * 0.9, 1 - q.of * 0.9);
  ALT_E.lenhaL.forEach(m => { m.visible = q.le < 1; m.scale.set(1 - q.le * 0.6, 1, 1 - q.le * 0.6); });
  const quente = t >= 46.08 ? Math.min(1, (t - 46.08) / 0.25) : 0;
  ALT_E.pedras.forEach((m, i) => { const top = i >= 6, k = clamp(q.pe * 1.15 - (top ? 0 : 0.15)), sc = 1 - k; m.visible = sc > 0.02; m.scale.setScalar(Math.max(sc, 0.01)); m.position.y = (top ? 0.3 * (1 - q.pe) : 0) + 0.15 * sc; });
  ALT_E.cinza.visible = q.pe > 0.3; ALT_E.cinza.scale.set(1.2 * ease(q.pe, 0.3, 1), 0.22, 0.85 * ease(q.pe, 0.3, 1));
  ALT_E.mats.forEach(([mt, base]) => { mt.color.copy(base); if (molha > 0 && q.pe < 0.5) mt.color.lerp(_c1.set('#6a7c90'), molha * 0.55); if (quente > 0) mt.color.lerp(_c1.set('#ff8a3a'), quente * 0.75); if (q.pe > 0) mt.color.lerp(_c1.set('#4a4442'), q.pe); });
  const nivel = t < 37.2 ? 0 : molha * (1 - q.ag);
  ALT_E.agua.visible = nivel > 0.02; ALT_E.agua.material.opacity = 0.95 * Math.min(1, nivel * 1.5); const enc = t >= 47.2 ? 1 - 0.25 * q.ag : 1; ALT_E.agua.scale.set(1.15 * enc, 0.85 * enc, 1);
  return { molha, q, nivel };
}
// pedras do altar de Elias aparecem enquanto ele arruma (a de cima vem nas mãos dele)
function altarMontado(t) { const ult = ALT_E.pedras[9]; ult.visible = t >= 35.9 || t < 34.4; }

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  ceu.position.copy(cam.position); skyMat.uniforms.sol.value = 0;
  let L;
  if (t < 11.52) { L = ambiente(AMB.seca); }
  else if (t < 22.16) L = ambiente(AMB.dia);
  else if (t < 29.52) L = ambiente(AMB.dia, AMB.tarde, ease(t, 22.4, 28.0));   // as horas passam: a luz muda devagar
  else if (t < 42.68) L = ambiente(AMB.tarde);
  else L = ambiente(AMB.tarde, AMB.fogo, ease(t, 42.68, 43.2));
  const chave = t >= 42.68 && t < 53.84;
  const B = s => !chave && blinkAt(t, s);
  for (const c of Object.values(cards)) c.m.visible = false;
  PROF_M.forEach(m => m.visible = false); POVO_M.forEach(m => m.visible = false);
  Object.values(LUZ).forEach(m => m.visible = false); CHAMAS.forEach(m => m.visible = false); VAPOR.forEach(m => m.visible = false); POEIRA.forEach(m => m.visible = false); GOTAS.forEach(m => m.visible = false);
  ARV_C.position.x = t >= 7.44 && t < 11.52 ? SX + 2.6 : SX + 1.2; COLUNA.visible = false; brasa.visible = false; FOLHA.visible = false; NUVENS.visible = false; murcha.visible = false;
  ALT_E.g.visible = t >= 17.24; ALT_B.g.visible = t >= 17.24; PEDRA_SENTA.visible = t >= 29.52 && t < 34.4;
  const est = altarEstado(t); altarMontado(t);
  const EL = { e: 'focus', blink: B(1), look: 0 };
  const profs = (pick, n = NPROF, dz = 0, y = () => 0, cor = L) => PROF_POS.forEach(([x, z], i) => { if (i >= n) return; figurante(PROF_M[i], x, z + dz, pick(PROF[i % 8], i), cor, y(i)); });
  const povo = (pick, n = 14) => POVO_POS.forEach(([x, z], i) => { if (i >= n) return; figurante(POVO_M[i], x, z, pick(POVO[i % 6], i), L); });
  const quente = t >= 42.68 ? mixc(L, '#ffd8b0', 0.5) : L; // luz alaranjada do fogo nos rostos

  if (t < 4.48) {
    // ——— 1 · a terra seca: chão rachado, riacho seco, planta murcha, sol forte ———
    solNoQuadro(0.1, 0.28); murcha.visible = true;
  } else if (t < 7.44) {
    // Elias aparece (já inteiro no quadro), andando no calor; em "seca" o suor
    const k = ease(t, 4.48, 7.0), anda = t < 6.9;
    solNoQuadro(-0.16, 0.36);
    pessoa('elias', SX, lerp(-1.4, 0.2, k), { ...EL, e: t > 6.24 ? 'tired' : 'focus', ...CAJ, ...(anda ? passo(t, 7) : {}), suor: t > 6.24 }, L);
    POEIRA.forEach((m, i) => { const ph = ((t * 1.3 + i / 6) % 1); if (!anda) return; m.visible = true; m.position.set(SX + (i % 2 ? 0.25 : -0.25) + ph * 0.2 * (i % 2 ? 1 : -1), 0.08 + ph * 0.2, lerp(-1.4, 0.2, k) + 0.05); m.scale.setScalar(0.25 + ph * 0.3); m.quaternion.copy(cam.quaternion); m.material.opacity = 0.5 * (1 - ph); });
  } else if (t < 11.52) {
    // "mete o louco": sorri decidido; "duelo": ergue o punho; "palhaçada": balança a cabeça, bravo
    solNoQuadro(-0.3, 0.42);
    const duelo = t >= 9.12, palha = t >= 10.48, bal = palha && t < 11.3 ? Math.sin((t - 10.48) * 10) : 0;
    pessoa('elias', SX, 0.2, { ...EL, blink: B(1) && !duelo, e: palha ? 'angry' : duelo ? (talk(t, 8.67, 10.4) ? 'talk' : 'angry') : t >= 7.64 ? 'happy' : 'focus', look: palha ? bal : 0, lean: bal * 2,
      ...CAJ, ...(duelo ? { armR: 2.75, bendR: -0.15 } : { armR: 0.3, bendR: -0.4 }) }, L);
  } else if (t < 13.24) {
    // ——— 2 · sobe o monte Carmelo ———
    const x = lerp(UX - 0.4, UX + 1.6, ease(t, 11.52, 13.24) * 0.9 + (t - 11.52) / 1.72 * 0.1);
    pessoa('elias', x, 0, { ...EL, e: 'focus', look: 0.6, ...CAJ, ...passo(t, 7), lean: -4 }, L, rampaY(x));
  } else if (t < 17.24) {
    // no topo, chama; os profetas de Baal chegam (já no quadro desde a palavra); "desafio": aponta para eles
    const k = ease(t, 13.24, 16.0), aponta = t >= 16.0;
    profs((T, i) => (t < 16.0 ? T.anda[Math.floor(t * 6 + i) % 4] : T.bravo), NPROF, lerp(-2.2, 0, k));
    povo(T => T.calmo);
    pessoa('elias', -0.55, 1.4, { ...EL, blink: B(1) && !aponta, e: talk(t, 13.24, 16.9) ? 'talk' : 'focus', look: 0.8, ...CAJ,
      ...(aponta ? { armR: 1.45, bendR: 0.05 } : { armR: 2.4 + Math.sin(t * 7) * 0.25, bendR: 0.3 }) }, L);
  } else if (t < 19.6) {
    // ——— 3 · cada lado prepara um altar: Elias põe pedras, os profetas arrumam a lenha ———
    profs((T, i) => (i < 4 ? T.lenha : T.calmo), NPROF);
    PROF_M.slice(0, 4).forEach((m, i) => { m.position.set(BAX + [-0.75, 0.75, -0.35, 0.35][i], 0, BAZ - 0.5 - (i > 1 ? 0.4 : 0)); encara(m); });
    const sobe = t > 18.2 && t < 19.0;
    pessoa('elias', EAX - 0.15, EAZ - 0.75, { ...EL, e: 'focus', look: 0.6, ...(sobe ? { pedraMao: true, armL: 1.1, bendL: -1.2, armR: 1.1, bendR: -1.2, lean: 6 } : { armL: 0.6, bendL: -0.8, armR: 1.25, bendR: -0.4, lean: 4 }) }, L);
  } else if (t < 22.16) {
    // "quem fizer cair fogo do céu": aponta para o céu; "prova quem manda": mãos na cintura, confiante
    NUVENS.visible = true; {
    const manda = t >= 21.6;
    pessoa('elias', EX, EAZ, { ...EL, e: manda || t >= 20.8 ? 'happy' : 'focus', look: manda ? 0 : 0.3, blink: manda && B(1), ...(manda ? { armL: 0.6, bendL: -2.0, armR: 0.6, bendR: -2.0 } : { armR: 2.55, bendR: 0.35, ...CAJ }) }, L); }
  } else if (t < 26.48) {
    // ——— 4 · horas pulando e gritando em volta do altar; "implorando": de joelhos, braços erguidos ———
    solNoQuadro(0.12, lerp(0.42, 0.22, ease(t, 22.16, 29.5)));
    const imp = t >= 25.36;
    PROF_POS.forEach(([x, z], i) => {
      let px = x, pz = z;
      if (i < 7) { const a = -1.35 + 2.7 * i / 6 + Math.sin((imp ? 25.36 : t) * 0.9) * 0.18; px = BAX + Math.sin(a) * 1.45; pz = BAZ - Math.cos(a) * 0.9 + 0.15; }
      const T = PROF[i % 8], pulo = imp ? 0 : Math.abs(Math.sin(t * 5.5 + i * 1.7)) * 0.28;
      figurante(PROF_M[i], px, pz, imp ? T.implora : (Math.floor(t * 4 + i) % 2 ? T.grita : T.grita2), L, pulo);
    });
  } else if (t < 29.52) {
    // nada acontece: lenha fria; os profetas sentados, cansados; uma folha seca passa
    solNoQuadro(0.18, 0.18);
    [[BAX - 0.85, BAZ - 0.6], [BAX + 0.85, BAZ - 0.55], [BAX - 0.35, BAZ - 1.5], [BAX + 0.4, BAZ - 1.7]].forEach(([x, z], i) => figurante(PROF_M[i], x, z, PROF[i].cansado, L, -Math.abs(Math.sin(t * 1.2 + i)) * 0.005));
    const k = clamp((t - 26.6) / 2.6); FOLHA.visible = true; FOLHA.position.set(BAX - 0.9 + k * 1.8, 1.05 + Math.sin(k * 7) * 0.08, BAZ + 0.55); FOLHA.quaternion.copy(cam.quaternion); FOLHA.rotateZ(t * 2.5);
  } else if (t < 34.4) {
    // ——— 5 · as ironias: sentado na pedra; "talvez Baal tá ocupado": mão na orelha; "sei lá": dá de ombros ———
    [[BAX - 0.85, BAZ - 0.6], [BAX + 0.85, BAZ - 0.55], [BAX - 0.35, BAZ - 1.5], [BAX + 0.4, BAZ - 1.7]].forEach(([x, z], i) => figurante(PROF_M[i], x, z, PROF[i].cansado, L));
    const ouvido = t >= 31.84 && t < 33.44, sei = t >= 33.44;
    pessoa('elias', -0.3, 1.25, { ...EL, e: ouvido ? 'disfarca' : sei ? 'confuso' : talk(t, 29.52, 31.6) ? 'talk' : 'happy', look: ouvido ? 0.8 : sei ? 0 : 0.8, sentado: true,
      ...(ouvido ? { orelha: true, armL: 0.35, bendL: -0.6 } : sei ? { armL: 1.25, bendL: -0.9, armR: 1.25, bendR: -0.9 } : { armL: 0.35, bendL: -0.6, armR: 0.35, bendR: -0.6 }) }, L, 0.18);
  } else if (t < 36.8) {
    // ——— 6 · Elias arruma o altar: a última pedra vai das mãos dele para o altar ———
    const tem = t < 35.9;
    pessoa('elias', EX, EAZ, { ...EL, e: 'focus', look: 1, ...(tem ? { pedraMao: true, armL: lerp(0.9, 1.25, ease(t, 35.0, 35.8)), bendL: -1.1, armR: lerp(0.9, 1.25, ease(t, 35.0, 35.8)), bendR: -1.1, lean: lerp(0, 8, ease(t, 35.0, 35.8)) } : { armL: 0.5, bendL: -0.6, armR: 0.9, bendR: -0.5, lean: 3 }) }, L);
  } else if (t < 38.76) {
    // joga água: o jarro derrama, as pedras escurecem, a valeta enche
    const inc = ease(t, 36.8, 37.2), jato = t >= 37.2 && t < 38.6 ? 1 : 0;
    pessoa('elias', EX, EAZ, { ...EL, e: 'focus', look: 1, jarroAgua: lerp(0.3, 1.95, inc), derrama: jato, aguaY: 640, fase: t, lean: 3 }, L);
    if (est.molha > 0) GOTAS.forEach((m, i) => { const k = (t * 1.4 + i / 10) % 1; m.visible = true; m.position.set(EAX - 0.5 + (i / 9) * 1.0, 0.6 * (1 - k), EAZ + 0.38); });
  } else if (t < 42.68) {
    // ora bem simples: de joelhos, mãos juntas, olhando para cima; "do nada" a luz junta nas nuvens
    NUVENS.visible = true;
    const k = ease(t, 41.68, 42.68);
    if (k > 0) luz(t, EAX + 0.2, 10.5, EAZ - 3, 4.0 * (0.6 + 0.4 * k), k);
    pessoa('elias', EX, EAZ + 0.1, { ...EL, e: 'sereno', blink: false, look: 0, sentado: true, ...ORA, lean: -3, brilho: 0.25 * k }, L);
    GOTAS.forEach((m, i) => { if (i > 4) return; const kk = (t * 1.1 + i / 5) % 1; m.visible = true; m.position.set(EAX - 0.4 + i * 0.2, 0.6 * (1 - kk), EAZ + 0.38); });
  } else if (t < 48.4) {
    // ——— 7 · cai fogo do céu e consome tudo ———
    NUVENS.visible = true;
    luz(t, EAX + 0.2, 10.5, EAZ - 3, 4.0, 1);
    const desce = ease(t, 42.68, 43.1), fica = 1 - ease(t, 47.6, 48.4) * 0.65;
    const topo = 0.75, alto = 10.3, base = lerp(alto, topo, desce);
    COLUNA.visible = true; COLUNA.position.set(EAX, base, EAZ); COLUNA.scale.set(t < 44.0 ? 1.2 : 0.85, alto - base + 0.01 + 0.4, 1); COLUNA.material.opacity = 0.92 * fica; encara(COLUNA);
    fogoAltar(t, desce > 0.95 ? 1 : 0, fica);
    if (t >= 47.2) vapor(t, 47.2);
    const olha = t < 44.0;
    pessoa('elias', EX - 0.15, EAZ + 0.25, { ...EL, e: 'surprised', blink: false, look: olha ? 0.6 : 0.8, sentado: true, armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2, brilho: 0.3 }, quente);
    if (t < 44.0) { profs(T => T.espanto2, 12); povo(T => T.espanto, 8); }
  } else if (t < 51.48) {
    // ——— 8 · silêncio: profetas de boca aberta, parados ———
    [[BAX - 0.75, -1.1], [BAX + 0.25, -1.25], [BAX + 1.15, -1.05]].forEach(([x, z], i) => figurante(PROF_M[i], x, z, PROF[[1, 2, 5][i]].espanto, quente));
    [[BAX - 1.3, -4.0], [BAX + 1.6, -4.1], [BAX - 0.3, -4.3], [BAX + 0.7, -4.4]].forEach(([x, z], i) => figurante(PROF_M[3 + i], x, z, PROF[[3, 4, 6, 7][i]].espanto2, quente));
  } else if (t < 53.84) {
    // choque geral: o povo se curva, os profetas de boca aberta
    const rev = t >= 51.9;
    povo((T, i) => (rev ? T.ajoelha : T.espanto));
    [[-4.5, -2.9], [-3.75, -3.1], [-5.2, -3.2]].forEach(([x, z], i) => figurante(PROF_M[i], x, z, rev ? PROF[i + 2].ajoelhaD : PROF[i + 2].espanto2, L));
  } else {
    // ——— 9 · quando a verdade aparece: Elias em pé ao lado do altar queimado; a luz no alto ———
    NUVENS.visible = true;
    luz(t, EAX + 0.2, 5.2, EAZ - 6, 2.8, 0.7);
    fogoAltar(t, 1, 0.3);
    [[-0.25, -3.6], [0.3, -3.9]].forEach(([x, z], i) => figurante(PROF_M[i], x, z, PROF[i + 1].ajoelhaE, quente));
    pessoa('elias', EX, EAZ + 0.1, { ...EL, e: 'sereno', blink: false, look: 0, ...CAJ, armR: 0.3, bendR: -0.3, brilho: 0.25 }, quente);
  }
  for (const c of Object.values(cards)) if (c.m.visible) encara(c.m);
  R.render(scene, cam);
}
function fogoAltar(t, on, f) { // labaredas em cima do altar (só balançam, o brilho não muda)
  if (!on) return;
  CHAMAS.forEach((m, i) => { const u = (i - 3) / 3; m.visible = true; m.position.set(EAX + u * 0.45, lerp(0.55, 0.05, ease(t, 46.3, 47.0)), EAZ + 0.05 + Math.abs(u) * 0.06); encara(m);
    const s = (0.75 - Math.abs(u) * 0.3) * (0.35 + 0.65 * f), w = 1 + Math.sin(t * 4.2 + i * 1.9) * 0.08; m.scale.set(s * (2 - w), s * w, 1); m.rotation.z = Math.sin(t * 2.6 + i) * 0.08; });
  brasa.visible = true; brasa.position.set(EAX + 0.15, 0.6, EAZ - 0.5); brasa.scale.setScalar(1.6 * (0.5 + 0.5 * f)); brasa.quaternion.copy(cam.quaternion); brasa.material.opacity = 0.4;
}
function vapor(t, t0, f = 1) { // vapor branco subindo da valeta (só atrás e à direita do altar, nunca na frente do rosto de Elias)
  VAPOR.forEach((m, i) => { const k = ((t - t0) * 0.9 + rnd(i)) % 1, a = -Math.PI * 0.95 + (i / 13) * Math.PI * 1.35; m.visible = true;
    m.position.set(EAX + Math.cos(a) * 1.05, 0.1 + k * 1.3, EAZ + Math.sin(a) * 0.8 - 0.1); m.scale.setScalar(0.6 + k * 0.8); m.quaternion.copy(cam.quaternion);
    m.material.opacity = f * 0.9 * Math.sin(Math.PI * k) * Math.min(1, (t - t0) * 5) * (1 - ease(t, 47.9, 48.3)); });
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
