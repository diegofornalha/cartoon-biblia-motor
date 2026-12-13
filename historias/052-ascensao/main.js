// 052 · A ascensão de Jesus (Atos 1:3-11) — estilo Cartoon 3D. Sem texto, letras ou números. Linha do tempo = narração (049_ascensao-de-jesus.mp3, 78,48 s).
// Base: 050-mulher-unge (AUDIT, ik, pessoa, glow), 036-transfiguracao (monte, nuvem luminosa, luz) e 038-jesus-aparece (os onze discípulos, mesmo figurino).
// Deus só como luz. A nuvem que recebe Jesus é luminosa e suave. Os dois homens de branco = anjos: silhuetas de luz sem rosto, do tamanho de um humano
// (cartão opaco sem halo, p.luzHalo = false; o brilho é um glow 3D separado). Sem pisca-pisca: a subida é uma rampa contínua (velocidade com ease, sem saltos).
// Lugares: o lago da Galileia (x = -200, os quarenta dias), o Monte das Oliveiras (x = 0, Jerusalém do outro lado do vale, em z ≈ -80)
// e o mapa vivo (a mesma região vista do alto: Judeia, Samaria e o resto do mundo acendendo).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';
const W = 1080, H = 1920, DUR = 78.9;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#f0dcc0', 60, 260);
const cam = new THREE.PerspectiveCamera(42, W / H, 0.05, 1400); scene.add(cam);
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
const ceu = new THREE.Mesh(new THREE.SphereGeometry(1000, 32, 16), skyMat); ceu.renderOrder = -10; scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
for (let i = 0; i < 16; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [-200, 0][i % 2];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 2 | 0) - 4) * 40 + rnd(i) * 10, 42 + rnd(i * 7) * 14, -150 - rnd(i * 3) * 40);
}
const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
const OBST = [];   // [lição 045] objetos sólidos do chão: {x, z, r}
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { if (y0 > -1) OBST.push({ x, z, r: r * 1.25, o: 'rocha' }); const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1, y0 = 0) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, y0 + 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
// oliveira: tronco torto e copa cinza-esverdeada (a árvore do monte, reconhecível)
function oliveira(x, z, s = 1, y0 = 0) {
  OBST.push({ x, z, r: 0.24 * s, o: 'oliveira' });
  const tr = add(scene, new THREE.Mesh(cil(0.13 * s, 0.24 * s, 1.5 * s, 8), toon('#7a5a3a')), x, y0 + 0.75 * s, z, 0.025); tr.rotation.z = 0.15 * (rnd(x + z) > 0.5 ? 1 : -1);
  for (const [dx, dy, r] of [[0, 1.9, 0.85], [-0.7, 1.65, 0.6], [0.72, 1.7, 0.65], [0.1, 2.4, 0.55]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon(['#8a9a6a', '#7a8c5e', '#94a476'][Math.abs(Math.round(dx * 3)) % 3])), x + dx * s, y0 + dy * s, z, 0.03).scale.set(1.25, 0.75, 1);
}
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor, y0 = 0, th = 0.04) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, th);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, th ? 0.03 : 0);
}

// ——— O LAGO DA GALILEIA (x = -200): margem de areia e capim, o lago azul atrás, morros do outro lado ———
const LX = -200;
const AGUA = [];
{
  add(scene, new THREE.Mesh(box(160, 0.06, 40), toon('#ffffff', { map: chaoTx('#c8b67e', 30) })), LX, 0, 12, 0);
  const agua = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(180, 200), toon('#4f8fc4')), LX, 0.01, -108, 0); agua.rotation.x = -Math.PI / 2;
  for (let i = 0; i < 26; i++) { const o = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.4 + rnd(i) * 1.6, 0.08), new THREE.MeshBasicMaterial({ color: '#cfe8f6' })), LX - 22 + rnd(i * 3) * 44, 0.03, -10 - rnd(i * 7) * 40, 0); o.rotation.x = -Math.PI / 2; AGUA.push(o); }
  for (let i = 0; i < 7; i++) { const m = add(scene, new THREE.Mesh(esfera(1, 24, 12), toon(['#8a9a70', '#7e906a', '#96a47a'][i % 3])), LX - 90 + i * 30, -2, -150 - rnd(i) * 20, 0.0); m.scale.set(26, 12 + rnd(i * 3) * 8, 10); }
  for (const [x, z, s] of [[-7, -4.5, 1.0], [6.5, -5, 1.1], [-10, 1.0, 0.9], [9.5, 0.5, 1.0]]) oliveira(LX + x, z, s);
  for (let i = 0; i < 10; i++) arbusto(LX - 12 + i * 2.6 + rnd(i) * 1.2, -3.8 - rnd(i * 2) * 0.8, 0.6 + rnd(i * 4) * 0.3);
  for (let i = 0; i < 6; i++) rocha(LX - 9 + i * 3.5 + rnd(i) * 1.5, -4.6 - rnd(i * 9), 0.3 + rnd(i * 5) * 0.2, i, 0.6);
  // um barquinho parado na beira (a pesca, a Galileia)
  const barco = new THREE.Group(); scene.add(barco); barco.position.set(LX + 4.2, 0.05, -7.5);
  add(barco, new THREE.Mesh(box(2.6, 0.45, 0.9), toon('#8a5a34')), 0, 0.22, 0, 0.03);
  add(barco, new THREE.Mesh(cil(0.05, 0.05, 2.2, 6), toon('#6a4228')), 0.2, 1.3, 0, 0.02);
}

// ——— O MONTE DAS OLIVEIRAS (x = 0): o alto do monte (chão em y = 0), oliveiras dos lados; o vale lá embaixo e JERUSALÉM do outro lado ———
const MX = 0;
const CID = V3(MX - 6, -1, -82);   // o centro de Jerusalém (sobre o seu morro)
const LUZES_CID = [];
{
  add(scene, new THREE.Mesh(box(80, 1, 62), toon('#ffffff', { map: chaoTx('#b8ae74', 40) })), MX, -0.5, 5, 0);
  // a borda do monte desce para o vale (talude) e o vale do Cedrom lá embaixo
  const talude = add(scene, new THREE.Mesh(box(80, 1, 14), toon('#ffffff', { map: chaoTx('#a89e68', 30) })), MX, -3.6, -31.5, 0); talude.rotation.x = -0.5;
  add(scene, new THREE.Mesh(box(3000, 1, 3000), toon('#ffffff', { map: chaoTx('#a8a46c', 300) })), MX, -8.5, -200, 0);
  // o morro de Jerusalém, as muralhas, as casas e o templo (branco e dourado)
  add(scene, new THREE.Mesh(cil(22, 30, 8, 32), toon('#ffffff', { map: chaoTx('#c0a878', 20) })), CID.x, CID.y - 4, CID.z, 0.0);
  const muro = toon('#d8c098');
  for (const [w, d, x, z] of [[34, 1.2, 0, 15], [34, 1.2, 0, -15], [1.2, 30, -17, 0], [1.2, 30, 17, 0]]) add(scene, new THREE.Mesh(box(w, 4, d), muro), CID.x + x, CID.y + 2, CID.z + z, 0.08);
  for (const [x, z] of [[-17, 15], [17, 15], [-17, -15], [17, -15], [0, 15], [-8.5, 15], [8.5, 15]]) add(scene, new THREE.Mesh(box(2.8, 5.6, 2.8), toon('#cdb48a')), CID.x + x, CID.y + 2.8, CID.z + z, 0.08);
  for (let i = 0; i < 46; i++) { const x = (rnd(i * 3) - 0.5) * 30, z = (rnd(i * 7) - 0.5) * 26; if (Math.abs(x - 4) < 6 && Math.abs(z + 2) < 6) continue;
    casa(CID.x + x, CID.z + z, 2.2 + rnd(i) * 1.6, 2 + rnd(i * 5) * 2.4, 2.2 + rnd(i * 2) * 1.4, ['#efe4cc', '#e6dcc4', '#f2e8d4', '#e8d4b0'][i % 4], CID.y, 0.06); }
  add(scene, new THREE.Mesh(box(9, 1.2, 12), toon('#e8dcc4')), CID.x + 4, CID.y + 0.6, CID.z - 2, 0.08);
  add(scene, new THREE.Mesh(box(5, 6.5, 7), toon('#f6f0e2')), CID.x + 4, CID.y + 4.4, CID.z - 2, 0.08);
  add(scene, new THREE.Mesh(box(5.4, 0.7, 7.4), toon('#e8b830', { emissive: new THREE.Color('#ffcf60'), emissiveIntensity: 0.2 })), CID.x + 4, CID.y + 8, CID.z - 2, 0.06);
  // oliveiras do monte (nunca entre a câmera e a cidade: |x| ≥ 3,8 para z < -3)
  for (const [x, z, s] of [[-5.2, -3.5, 1.15], [5.6, -4.2, 1.2], [-7.5, -7.5, 1.1], [8.0, -8.5, 1.25], [-4.6, 3.2, 1.0], [5.2, 4.0, 1.05], [-9.5, -1.0, 1.2], [10, 0.5, 1.1], [-12, -12, 1.3], [12.5, -13, 1.2], [-6.5, 8.5, 1.0], [7.5, 9.5, 1.1], [3.9, -14, 1.2], [-4.4, -16, 1.15]]) oliveira(MX + x, z, s);
  for (let i = 0; i < 12; i++) { const x = MX - 14 + i * 2.5 + rnd(i) * 1.2, z = -6 - rnd(i * 2) * 4; if (Math.abs(x) > 3.6) arbusto(x, z, 0.6 + rnd(i * 4) * 0.3); }
  for (let i = 0; i < 8; i++) { const x = MX - 11 + i * 3.1 + rnd(i) * 1.5; if (Math.abs(x) > 3.4) rocha(x, -5.5 - rnd(i * 9) * 2, 0.3 + rnd(i * 5) * 0.25, i, 0.6); }
  for (const [x, z] of [[-3.6, 3.6], [3.8, 3.0], [-4.2, 6.5], [4.4, 7.0]]) rocha(MX + x, z, 0.35, Math.round(x * 3), 0.6);
}

// ——— O MAPA VIVO: a região inteira vista do alto, com morros (Judeia), aldeias (Samaria) e terras até o horizonte ———
const ALDEIAS = [];
{
  for (let i = 0; i < 70; i++) { const a = rnd(i * 3) * Math.PI * 2, r = 60 + rnd(i * 5) * 520, x = CID.x + Math.cos(a) * r, z = CID.z + Math.sin(a) * r * 0.9;
    if (z > 40) continue; const m = add(scene, new THREE.Mesh(esfera(1, 18, 10), toon(['#9aa070', '#a8a478', '#8e9868', '#b0a070'][i % 4])), x, -10, z, 0); m.scale.set(14 + rnd(i) * 18, 5 + rnd(i * 7) * 7, 12 + rnd(i * 2) * 14); }
  // aldeias: Judeia (perto, em volta), Samaria (ao norte, mais longe) e o resto do mundo (até o horizonte)
  const anel = (n, r0, r1, a0, a1, s) => { for (let i = 0; i < n; i++) { const a = lerp(a0, a1, (i + rnd(i * 13 + r0)) / n), r = lerp(r0, r1, rnd(i * 17 + r0)), x = CID.x + Math.cos(a) * r, z = CID.z + Math.sin(a) * r;
    for (let j = 0; j < 5; j++) casa(x + (rnd(i * 5 + j) - 0.5) * 9, z + (rnd(i * 9 + j) - 0.5) * 9, 2.6, 2.4, 2.6, ['#efe4cc', '#e6dcc4', '#f2e8d4'][j % 3], -8, 0);
    ALDEIAS.push({ x, z, r: Math.hypot(x - CID.x, z - CID.z), s }); } };
  anel(9, 45, 85, 0, Math.PI * 2, 1);                    // Judeia
  anel(7, 120, 170, -Math.PI * 0.85, -Math.PI * 0.15, 1.4); // Samaria (ao norte = -z)
  anel(14, 230, 420, -Math.PI * 0.95, -Math.PI * 0.05, 2.2); // até o fim do mundo
}
// o anel de luz que se espalha pelo chão (aditivo, suave; cresce sem saltos)
const ANEL = (() => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, 'rgba(255,214,130,0.0)'); gr.addColorStop(0.78, 'rgba(255,214,130,0.15)'); gr.addColorStop(0.93, 'rgba(255,226,160,0.9)'); gr.addColorStop(1, 'rgba(255,214,130,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256); const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), glowMat(c, 0)); m.rotation.x = -Math.PI / 2; scene.add(m); return m; })();

// ——— a nuvem luminosa que recebe Jesus (suave, quente, por inteiro; entra pelos lados e o cobre pela frente) ———
const NUVEM = new THREE.Group(); scene.add(NUVEM);
const nuvBril = toon('#fff4e0', { emissive: new THREE.Color('#ffe8c0'), emissiveIntensity: 0.55, fog: false });
const NPARTS = [];
for (let i = 0; i < 34; i++) { const a = rnd(i * 3) * Math.PI * 2, r = 0.4 + rnd(i * 7) * 1.7, s = 0.45 + rnd(i) * 0.5;
  const m = add(NUVEM, new THREE.Mesh(esfera(s, 16, 12), nuvBril), 0, 0, 0, 0); m.scale.set(1.5, 0.85, 1.1);
  NPARTS.push({ m, x: Math.cos(a) * r * 1.2, y: (rnd(i * 11) - 0.5) * 1.1, z: 0.35 + Math.sin(a) * r * 0.35, sd: Math.cos(a) >= 0 ? 1 : -1 }); }
// kn: 0 = longe, dos lados; 1 = fechada sobre o centro (na frente do cartão)
function nuvem(kn, P, s = 1) { NUVEM.visible = true; NUVEM.position.copy(P); NUVEM.scale.setScalar(s); NUVEM.quaternion.copy(cam.quaternion);
  for (const n of NPARTS) n.m.position.set(n.x + n.sd * (1 - kn) * 3.2, n.y - (1 - kn) * 0.6, n.z); }

// ——— o sol que cruza o céu nos "quarenta dias" (disco sem raios) e a sombra de contato de Jesus na subida ———
const SOL = add(scene, new THREE.Mesh(new THREE.CircleGeometry(3.2, 32), new THREE.MeshBasicMaterial({ color: '#fff0c0', fog: false })), 0, 0, 0, 0);
const SOMBRA_J = (() => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.5, 32), new THREE.MeshBasicMaterial({ color: '#1e1428', transparent: true, opacity: 0.25, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 1; scene.add(m); return m; })();
// ——— brilhos ———
const GLOWS = Array.from({ length: 80 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 150))); m.renderOrder = 4; scene.add(m); return m; });
const GLOWS_F = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(235, 240, 255))); m.renderOrder = 4; scene.add(m); return m; });   // [rev] luz fria e branca dos anjos
let _gf = 0;
function glowF(x, y, z, s, o, sy) { const m = GLOWS_F[_gf++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = o; }
// glow ATRÁS de um ponto, no eixo da câmera (lição 045: nunca na frente do rosto, de qualquer ângulo)
function glowAtras(x, y, z, d, s, o, sy) { const v = V3(x - cam.position.x, 0, z - cam.position.z).normalize(); glow(x + v.x * d, y, z + v.z * d, s, o, sy); }
let _gi = 0;
function glow(x, y, z, s, o, sy) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = o; }
// lágrimas (lição 043): gota azul com contorno, em 3D na frente do cartão
const gotaCv = (() => { const c = canvas(64, 96), g = c.getContext('2d'); g.beginPath(); g.moveTo(32, 6); g.quadraticCurveTo(58, 56, 32, 88); g.quadraticCurveTo(6, 56, 32, 6); g.fillStyle = '#8fd4f6'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(25, 52, 6, 12, 0.2, 0, 7); g.fill(); return c; })();
const GOTAS = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.105), new THREE.MeshBasicMaterial({ map: tex(gotaCv), transparent: true, alphaTest: 0.05, depthWrite: false, fog: false })); m.renderOrder = 5; scene.add(m); return m; });
let _go = 0;
function gota(P, s = 1) { const m = GOTAS[_go++]; if (!m) return; m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); }

// ——— personagens (o mesmo figurino de 038-jesus-aparece) ———
const ANJO = { luz: true, luzHalo: false, luzFria: true, pele: '#ffffff', manto: '#ffffff', estilo: 'careca' };
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  joao: { pele: '#e2b98f', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  tome: { pele: '#c99a72', manto: '#d08a2a', faixa: '#5a3a1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d1: { pele: '#c99a72', manto: '#6a8a4a', faixa: '#3a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d2: { pele: '#e2b48c', manto: '#8a5a3a', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d3: { pele: '#b98a62', manto: '#4a7a9a', faixa: '#2a3a4a', cabelo: '#1e1612', estilo: 'careca', barba: '#5a4a3a' },
  d4: { pele: '#d9a87e', manto: '#9a8a6a', faixa: '#5a4a32', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  d5: { pele: '#d0a07a', manto: '#6a4a7a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d6: { pele: '#e2b98f', manto: '#5a8a7a', faixa: '#2a4a3a', cabelo: '#8a5a2a', estilo: 'curto' },
  d7: { pele: '#c99a72', manto: '#a85a7a', faixa: '#5a2a3a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d8: { pele: '#d9a87e', manto: '#7a8ab0', faixa: '#3a4a6a', cabelo: '#4a3a2a', estilo: 'careca', barba: '#8a8680' },
  anjo1: { ...ANJO }, anjo2: { ...ANJO },
};
const HD = { jesus: 2.5, pedro: 2.3, joao: 2.2, tome: 2.0, d1: 1.8, d2: 1.6, d3: 1.6, anjo1: 1.8, anjo2: 1.8 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.3, c = canvas(800 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
function pessoa(k, x, z, p, luzc, y = 0, op = 1) {
  if (op <= 0.001) return;
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc); c.m.material.opacity = op; c.m.material.alphaTest = op < 1 ? 0.002 : 0.02;
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e, blink: !!p.blink, anda: p.walk !== undefined, x, z, cima: p.cima || 0 };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * m.scale.y)]; }
const passo = (t, f = 6.5, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }   // [032] cotovelo para fora, nunca acima do ombro
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; if (P.dedo) o.dedo = P.dedo; if (P.dedoE) o.dedoE = P.dedoE; return o; };
const PEITO = { armL: 0.3, bendL: -0.3, ...ik(1, 322, 505) };                       // a mão no peito
const PEITO_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 278, 505) };
const QUEIXO = { ...ik(-1, 250, 640), ...ik(1, 330, 452) };                          // pensando: a mão sob o queixo, cotovelo abaixo do ombro
const PALMA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 445, 715), palmas: 'd' };          // a palma aberta à frente do peito, para o lado direito da tela (nunca acima do ombro)
const PALMA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 155, 715), palmas: 'e' };
const PARA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 425, 680), palmas: 'd' };          // "corta": a palma em pé à frente do peito
const PALMAS_S = { ...ik(-1, 170, 620), ...ik(1, 430, 620), palmas: true };          // as duas palmas abertas na altura da cintura (pergunta, "e aí?")
const DOMBRO = { ...ik(-1, 120, 560), ...ik(1, 480, 560), palmas: true };            // dar de ombros, palmas para cima e para fora
const BENCAO = { ...ik(-1, 110, 420), ...ik(1, 490, 420), palmas: true };            // os braços erguidos abençoando (mãos na altura do ombro, cotovelos abaixo)
const CHAMA = { ...ik(-1, 140, 540), ...ik(1, 460, 540), palmas: true };              // "venham": braços abertos, palmas para quem chega
const APONTA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 510, 470), dedo: true };          // apontar para a direita da tela, na altura do ombro
const APONTA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 90, 470), dedoE: true };
const APONTA_CIMA = { armL: 0.3, bendL: -0.3, armR: 2.7, bendR: -0.15 };              // o braço do anjo apontando para o céu (sem mão perto da cabeça)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const B = (t, s) => blinkAt(t, s);

// ——— lugares no monte: Jesus no fundo do "U"; os onze nos dois braços do U (abertos para a câmera) ———
const JP = [MX, -1.2];
const POS = { d4: [1.75, -1.3], tome: [1.95, -0.3], pedro: [2.05, 0.75], d6: [1.1, -2.6], d8: [2.6, -2.0], d2: [2.95, -0.9],
  d5: [-1.75, -1.3], joao: [-1.95, -0.3], d1: [-2.05, 0.75], d7: [-1.1, -2.6], d3: [-2.95, -0.9] };   // ninguém na frente da fileira de dentro (z > 0,75)
const DISC = Object.keys(POS);
const ANJOS = { anjo1: [-0.62, -1.0], anjo2: [0.62, -1.0] };
// a subida: velocidade com rampa suave até V (integral do smoothstep: sem tranco, sem salto)
const T_SOBE = 46.36, V_SOBE = 1.2, T_RAMPA = 1.1;
function ySobe(t) { const s = t - T_SOBE; if (s <= 0) return 0; const u = s / T_RAMPA; return V_SOBE * (u < 1 ? T_RAMPA * (u * u * u - u * u * u * u / 2) : T_RAMPA / 2 + (s - T_RAMPA)); }
// o elenco do monte em cada quadro (continuidade, lição 042): todos nos seus lugares, com a pose base f(k) e as exceções
// [rev 12] quem ficaria cortado na borda do quadro (fatia) não é desenhado: ou cabe inteiro, ou fica fora
function fatia(x, z) { const a = yawDe({ position: V3(x, 0, z) }), ax = Math.cos(a), az = -Math.sign(1) * Math.sin(a);
  const xs = [-1, 1].flatMap(sd => [0.15, 1.85].map(h => proj(x + sd * 0.5 * ax, h, z + sd * 0.5 * az)));
  if (xs.some(p => p[2] > 1)) return false; const dentro = xs.filter(p => Math.abs(p[0]) < 1).length; return dentro > 0 && dentro < xs.length; }
function monte(t, L, f = () => ({}), so = null) {
  DISC.forEach((k, i) => { if (so && !so.includes(k)) return; const [x, z] = POS[k], o = f(k, i) || {};
    if (o.skip || (!_foco.includes(k) && fatia(MX + x + (o.dx || 0), z + (o.dz || 0)))) return;   // os nomeados nunca somem: a AUDIT confere se cabem
    pessoa(k, MX + x + (o.dx || 0), z + (o.dz || 0), { e: 'focus', blink: B(t, i + 20), look: x > 0 ? -0.6 : 0.6, ...SOLTO, ...o }, L); });
}
// k: 0..1 = surgimento (o glow cresce primeiro; o cartão, opaco, escala de 0,85 a 1 — nunca translúcido)
function anjos(t, L, k, f = () => ({})) {
  const g = clamp(k * 1.6), c = clamp((k - 0.25) / 0.75);
  for (const [n, [x, z]] of Object.entries(ANJOS)) { const o = f(n) || {};
    glowF(MX + x, 1.15, z - 0.45, 2.2, 0.32 * g + 0.2 * g * (1 - c), 2.8);
    if (c <= 0) continue;
    pessoa(n, MX + x, z, { look: 0, ...SOLTO, luzHalo: false, ...o }, '#f4f6ff', 0, 1);
    cards[n].m.scale.setScalar(lerp(0.85, 1, sm(c))); cards[n].m.renderOrder = 3; }
}

// ——— câmera ———
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }

const AMB = {
  dia: { top: '#3c78d0', hor: '#cfe4f4', hs: '#fffaf0', hg: '#8a7a5a', hi: 2.2, kc: '#fff2dc', ki: 1.9, luz: '#fffaf4', fog: '#d4e4f0', nuv: '#ffffff' },
  tarde: { top: '#3c78d0', hor: '#e2e8e4', hs: '#fff2e0', hg: '#8a7458', hi: 2.1, kc: '#ffdcb0', ki: 1.7, luz: '#fff2e2', fog: '#f2d2a8', nuv: '#fff0dc' },
  noite: { top: '#1c2650', hor: '#4a5890', hs: '#c8d0f0', hg: '#40405a', hi: 1.6, kc: '#d0d8ff', ki: 0.8, luz: '#e8e4f4', fog: '#3a4470', nuv: '#9aa4c8' },
  quente: { top: '#3c78d0', hor: '#d8e8f2', hs: '#fff4e0', hg: '#9a8460', hi: 2.3, kc: '#ffe4b8', ki: 2.0, luz: '#fff6e8', fog: '#f0dcbc', nuv: '#fff4e4' },
  alto: { top: '#3a76d0', hor: '#d8ecf8', hs: '#fffaf0', hg: '#8a7a5a', hi: 2.2, kc: '#fff2dc', ki: 1.9, luz: '#fffaf4', fog: '#cfe0ee', nuv: '#ffffff' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}

// lágrimas que nascem no olho (lição 043): ~0,3 s presas no canto de fora do olho, depois se afastam PARA FORA do rosto e só então caem
function lagrimas(t, k, ts, chaoY = 0.06) {
  for (const [i, t0] of ts.entries()) { const a = t - t0; if (a < 0 || a > 1.3) continue; const s = i % 2 ? 1 : -1;
    let u = 300 + s * 55, v = 292, cai = 0;   // [rev 10] nasce no canto do olho, sai 60 px para fora e cai a partir de 0,35 s
    if (a > 0.2) { const f = Math.min(1, (a - 0.2) / 0.15); u += s * 60 * sm(f); }
    const P = doCartao(k, u, v);
    if (a > 0.35) { cai = a - 0.35; P.y -= 4.9 * cai * cai; P.addScaledVector(V3(1, 0, 0).applyQuaternion(cam.quaternion), s * 0.05 * cai); }
    if (P.y < chaoY) continue;
    P.addScaledVector(V3(0, 0, 1).applyQuaternion(cam.quaternion), 0.04);
    gota(P, a < 0.3 ? 0.55 + 0.45 * a / 0.3 : 1); }
}

// ——— conferência (AUDIT, copiada de 050-mulher-unge): pessoas nomeadas no plano (_foco), inteiras, sem bloqueio, altura mínima (_alt), olhos fechados;
// [052] + quem está com passo ativo (posição por quadro, para medir |Δx/Δt|), o protagonista do plano (_prot, para a regra da cabeça ≥ 60% da altura)
// e quem precisa estar olhando para o alto (_cima: cima ≥ 1) ———
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _titulo = false;
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
function auditoria() {
  const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora'];
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  const res = { elenco: DISC.filter(k => cards[k].m.visible).join(','), cena: _cena, foco: [], alt: _alt, ora: _ora, prot: _prot || _foco[0] || null, titulo: _titulo,
    fechados: vis.filter(([k]) => FECHA.includes((_pose[k] || {}).e)).map(([k]) => k),
    andando: Object.fromEntries(vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => [k, c.m.position.x])),   // formato do motor/audit.mjs: |Δx/Δt| < 0,5 = ERRO
    cima: Object.fromEntries(_cima.map(k => [k, cards[k].m.visible ? (_pose[k] || {}).cima || 0 : -1])) };
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position, po = _pose[k] || { aj: 0, sd: 0 };
    const topo = (1.8 - 0.42 * po.aj - 0.3 * po.sd) * s, rosto = (1.45 - 0.42 * po.aj - 0.3 * po.sd) * s;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]));
    const yTopo = proj(P.x, P.y + topo, P.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(P.x, P.y + rosto, P.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    for (const [o, oc] of vis) { if (o === k) continue; const om = oc.m, d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), opo = _pose[o] || { aj: 0, sd: 0 }, oQ = om.position;
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oQ.x, oQ.y + (1.8 - 0.42 * opo.aj - 0.3 * opo.sd) * os, oQ.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, op: m.material.opacity, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
  }
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position; if (P.y > 0.3) continue; for (const o of OBST) if (Math.hypot(P.x - o.x, P.z - o.z) < o.r + 0.15) res.dentro.push(`${k} dentro de ${o.o}`); }
  return res;
}
// [lição 045] brilho do rosto: luminância média num quadradinho no rosto de cada nomeado, com e sem os efeitos de luz (glows)
let _semBrilho = false;
function brilhoQuadro() { const gl = R.getContext(), b = new Uint8Array(4 * 270 * 480); let s = 0, n = 0;   // média de uma grade de 270×480 blocos (1 pixel a cada 4)
  for (let j = 0; j < 4; j++) { gl.readPixels(0, j * 480, 1080, 480, gl.RGBA, gl.UNSIGNED_BYTE, _bq); for (let i = 0; i < _bq.length; i += 16) { s += 0.299 * _bq[i] + 0.587 * _bq[i + 1] + 0.114 * _bq[i + 2]; n++; } }
  return s / n; }
const _bq = new Uint8Array(4 * 1080 * 480);
function lumRosto(fs) { const gl = R.getContext(), out = {};
  for (const q of fs) { if (q.invisivel || !q.F) continue; const px = Math.round((q.F[0] + 1) / 2 * W), py = Math.round((q.F[1] + 1) / 2 * H), h = Math.max(4, Math.round(q.rr * H / 2 * 0.5));
    if (px - h < 0 || px + h >= W || py - h < 0 || py + h >= H) continue;
    const b = new Uint8Array(4 * (2 * h) * (2 * h)); gl.readPixels(px - h, py - h, 2 * h, 2 * h, gl.RGBA, gl.UNSIGNED_BYTE, b);
    let sAc = 0; for (let i = 0; i < b.length; i += 4) sAc += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; out[q.k] = sAc / (b.length / 4); }
  return out; }

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.renderOrder = 0; }
  for (const k in _pose) delete _pose[k];
  GLOWS.forEach(m => m.visible = false); _gi = 0; GLOWS_F.forEach(m => m.visible = false); _gf = 0; SOL.visible = false; SOMBRA_J.visible = false; GOTAS.forEach(m => m.visible = false); _go = 0;
  NUVEM.visible = false; ANEL.visible = false;
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _titulo = false;
  let L;
  // Jesus no monte, de pé no seu lugar (y = subida)
  const jesusM = (p, y = 0) => pessoa('jesus', JP[0], JP[1], { e: 'calmo', blink: false, look: 0, ...SOLTO, ...p }, L, y, 1);

  if (t < 3.64) {
    // ——— 01 · "depois de quarenta dias aparecendo do nada": a margem do lago; os dias passam (a luz desce e sobe devagar, um ciclo); em "aparecendo" Jesus surge numa luz suave no meio deles ———
    _cena = '01 quarenta dias'; _foco = t > 2.72 ? ['jesus', 'pedro'] : ['pedro']; _alt = 0.25; _prot = t > 2.72 ? 'jesus' : 'pedro';
    // [rev 5] dois dias passando: a luz vai do dia à tarde e volta, em ondas suaves (queda pequena de brilho), e o sol cruza o céu em cada dia
    const u = clamp((t - 0.2) / 2.3), fase = 0.5 - 0.5 * Math.cos(u * 2 * Math.PI * 2);
    L = ambiente(AMB.dia, AMB.tarde, 0.85 * fase);
    if (u > 0 && u < 1) { const d = (u * 2) % 1; SOL.visible = true; SOL.position.set(LX - 30 + 60 * d, 14 + 16 * Math.sin(d * Math.PI), -120); SOL.quaternion.copy(cam.quaternion); }
    camMove(t, 0, 3.64, [LX, 1.6, 7.6], [LX, 1.55, 7.2], [LX, 1.0, -0.5], [LX, 1.0, -0.5], 44);
    const ap = ease(t, 2.48, 3.0), viu = t > 2.62;
    glow(LX, 1.1, -1.0, 3.2, 0.55 * ease(t, 2.33, 2.85), 3.6);   // [rev] a luz acende ~0,15 s antes
    if (ap >= 0.02) { // [rev, lição 033] Jesus surge OPACO, por escala (0,85 → 1) dentro da luz; nunca translúcido
      pessoa('jesus', LX, -0.7, { e: 'alegre', blink: false, look: 0, ...misturaPose(SOLTO, CHAMA, ease(t, 2.7, 3.1)) }, L, 0, 1);
      cards.jesus.m.scale.setScalar(0.85 + 0.15 * ap); }
    for (const [k, x, z, lk, s] of [['pedro', 0.92, 0.6, -0.6, 1], ['joao', -0.92, 0.6, 0.6, 2], ['tome', 2.4, -0.4, -0.7, 3], ['d1', -2.4, -0.4, 0.7, 4]])
      pessoa(k, LX + x, z, { e: viu ? 'surprised' : 'focus', blink: false, look: viu ? lk : lk * 0.3, ...SOLTO, lean: viu ? -3 * Math.sign(x) * ease(t, 2.62, 2.9) : 0 }, L);
  } else if (t < 6.5) {
    // ——— 02 · "e conversando com geral sobre o reino de Deus": Jesus fala no meio deles; em "reino de Deus" abre os braços; eles escutam sorrindo ———
    _cena = '02 conversando'; _foco = ['jesus', 'pedro', 'joao']; _alt = 0.25; _prot = 'jesus';
    L = ambiente(AMB.dia);
    camMove(t, 3.64, 6.5, [LX + 1.5, 1.5, 5.6], [LX + 1.45, 1.5, 5.45], [LX - 0.12, 1.15, -0.5], [LX - 0.12, 1.15, -0.5], 50);
    const abre = ease(t, 5.2, 5.6);
    pessoa('jesus', LX, -0.7, { e: fala(t, 3.76, 6.3, 'falaFeliz', 'alegre'), blink: false, look: t < 4.8 ? 0.5 : -0.4, ...misturaPose(PALMA_D, ABRE, abre) }, L);
    pessoa('pedro', LX + 0.78, 0.5, { e: 'alegre', blink: B(t, 1), look: -0.7, ...SOLTO }, L);
    pessoa('joao', LX - 0.78, 0.5, { e: 'alegre', blink: B(t, 2), look: 0.7, ...SOLTO }, L);
  } else if (t < 9.2) {
    // ——— 03 · "Jesus juntou a galera no monte das Oliveiras": o alto do monte, oliveiras, Jerusalém lá longe; os onze vêm andando até ele, que chama de braços abertos ———
    _cena = '03 juntou'; _foco = ['jesus']; _alt = 0; _prot = 'jesus';
    L = ambiente(AMB.dia);
    camMove(t, 6.5, 9.2, [MX, 2.7, 12.0], [MX, 2.5, 11.6], [MX, 1.15, -1.0], [MX, 1.2, -1.0], 56);   // os onze cabem inteiros até o fim (a borda não corta ninguém)
    jesusM({ e: 'alegre', look: 0, ...misturaPose(SOLTO, CHAMA, ease(t, 6.6, 7.0)) });
    const a = 6.62, b = 8.3;
    monte(t, L, (k, i) => { const [x, z] = POS[k], k2 = clamp((t - a) / (b - a)), anda = t > a && t < b;   // linear: velocidade constante (~0,9 m/s), passo só enquanto anda
      const fora = -1;   // todos vêm de trás e de dentro do quadro e se abrem até o seu lugar (nunca entram pela borda)
      return { dx: fora * Math.sign(x) * 1.0 * (1 - k2), dz: -1.2 * (1 - k2), e: 'alegre', look: -Math.sign(x) * 0.6, ...(anda ? passo(t, 6.5, i) : {}) }; });
  } else if (t < 11.7) {
    // ——— 04 · "e ainda mandou: 'não saiam de Jerusalém'": Jesus de perto, a cidade atrás dele; em "não saiam" a palma; em "Jerusalém" aponta a cidade ———
    _cena = '04 nao saiam'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = ambiente(AMB.dia);
    camMove(t, 9.2, 11.7, [MX - 0.6, 1.62, 3.75], [MX - 0.6, 1.6, 3.55], [MX - 0.3, 1.3, -10], [MX - 0.3, 1.3, -10], 42);
    const ap = ease(t, 10.75, 11.1);
    jesusM({ e: fala(t, 9.96, 11.5, 'falaCalmo', 'calmo'), look: ap > 0.5 ? -0.6 : 0, ...misturaPose(t < 10.75 ? misturaPose(SOLTO, PALMA_D, ease(t, 9.9, 10.2)) : PALMA_D, APONTA_E, ap) });
    monte(t, L, () => ({ look: 0.6 }));
    if (ap > 0) glow(CID.x + 4, CID.y + 6, CID.z, 26, 0.18 * ap);
  } else if (t < 15.3) {
    // ——— 05 · "espera a promessa… vocês vão ser batizados com o Espírito Santo": Jesus com Pedro e João; em "promessa" a palma para cima com uma luzinha quente; em "Espírito Santo" uma luz suave desce do céu sobre eles ———
    _cena = '05 promessa'; _foco = ['jesus', 'pedro', 'joao']; _alt = 0.25; _prot = 'jesus';
    L = ambiente(AMB.dia);
    camMove(t, 11.7, 15.3, [MX + 0.1, 1.6, 5.0], [MX + 0.1, 1.58, 4.7], [MX, 1.25, -0.6], [MX, 1.25, -0.6], 50);
    const pal = ease(t, 12.1, 12.5), luz = ease(t, 14.35, 15.2);
    jesusM({ e: fala(t, 11.8, 15.2, 'falaCalmo', 'calmo'), look: 0, ...misturaPose(SOLTO, { ...PALMA_D }, pal) });
    const P = doCartao('jesus', 430, 545);
    glow(P.x, P.y + 0.06, P.z + 0.05, 0.28, 0.6 * pal);
    monte(t, L, (k) => ({ look: Math.sign(POS[k][0]) * -0.6, e: luz > 0.5 ? 'alegre' : 'focus', cima: 0 }), ['pedro', 'joao', 'd4', 'd5', 'tome']);
    pessoa('pedro', MX + 0.75, -0.9, { e: luz > 0.4 ? 'alegre' : 'focus', blink: false, look: -0.6, cima: 1.2 * luz, ...SOLTO }, L);
    pessoa('joao', MX - 0.75, -0.9, { e: luz > 0.4 ? 'alegre' : 'focus', blink: false, look: 0.6, cima: 1.2 * luz, ...SOLTO }, L);
    glow(MX, lerp(5.2, 3.4, luz), -2.2, 4.2, 0.38 * luz, 3.0);
  } else if (t < 17.28) {
    // ——— 06 · "não é água igual João": Jesus de perto, sorrindo, balança a cabeça ("não") e mostra o céu com a palma aberta ———
    _cena = '06 nao e agua'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = ambiente(AMB.dia);
    camMove(t, 15.3, 17.28, [MX - 0.35, 1.55, 2.6], [MX - 0.35, 1.55, 2.45], [MX, 1.35, JP[1]], [MX, 1.35, JP[1]], 40);
    const nega = Math.sin((t - 15.48) * 12) * 12 * ease(t, 15.48, 15.6) * (1 - ease(t, 16.1, 16.3));
    jesusM({ e: fala(t, 15.48, 17.1, 'falaFeliz', 'alegre'), look: 0, nega, ...misturaPose(SOLTO, { ...ik(-1, 140, 680), ...ik(1, 460, 680), palmas: true }, ease(t, 16.3, 16.7)) });
  } else if (t < 20.0) {
    // ——— 07 · "aí alguém solta a pergunta que tava engasgada": Pedro pensa, a mão no queixo; em "solta" ergue a mão para perguntar; em "engasgada" leva a mão ao peito e engole ———
    _cena = '07 engasgada'; _foco = ['pedro']; _alt = 0.4; _prot = 'pedro';
    L = ambiente(AMB.dia);
    const [px, pz] = POS.pedro;
    camMove(t, 17.28, 20.0, [MX + px - 0.15, 1.5, pz + 3.2], [MX + px - 0.15, 1.5, pz + 3.0], [MX + px - 0.02, 1.2, pz], [MX + px - 0.02, 1.2, pz], 40);
    const ergue = ease(t, 17.92, 18.25), engole = ease(t, 18.85, 19.2);
    const MAO_UP = { armL: 0.3, bendL: -0.3, ...ik(1, 495, 320) };   // [rev 11] mão erguida ao lado da cabeça (fora do contorno dela, não por trás)
    const pose = t < 18.6 ? misturaPose(QUEIXO, MAO_UP, ergue) : misturaPose(MAO_UP, PEITO, engole);
    monte(t, L, () => ({ e: 'focus', look: -0.5 }), ['tome', 'd4', 'd2']);
    pessoa('pedro', MX + px, pz, { e: t < 18.85 ? 'confuso' : 'sad', blink: false, look: -0.6, aceno: 8 * Math.sin(clamp((t - 19.0) / 0.5) * Math.PI), ...pose }, L);
  } else if (t < 23.0) {
    // ——— 08 · "'tá, e o reino de Israel, vai rolar agora?'": Pedro pergunta, as palmas abertas; Tomé, atrás, ansioso pela resposta ———
    _cena = '08 agora'; _foco = ['pedro']; _alt = 0.25; _prot = 'pedro';
    L = ambiente(AMB.dia);
    const [px, pz] = POS.pedro;
    camMove(t, 20.0, 23.0, [MX + px - 0.9, 1.55, pz + 4.2], [MX + px - 0.9, 1.55, pz + 4.0], [MX + px - 0.2, 1.2, pz - 0.5], [MX + px - 0.2, 1.2, pz - 0.5], 40);
    monte(t, L, (k) => ({ e: 'alegre', look: -0.6 }), ['d4', 'd2', 'd6', 'd8']);
    pessoa('tome', MX + POS.tome[0], POS.tome[1], { e: 'alegre', blink: false, look: -0.7, ...misturaPose(SOLTO, PEITO_E, ease(t, 21.0, 21.4)) }, L);
    pessoa('pedro', MX + px, pz, { e: fala(t, 20.08, 22.8, 'falaConfuso', 'confuso'), blink: false, look: -0.7, ...misturaPose(SOLTO, PALMAS_S, ease(t, 20.1, 20.45)) }, L);
  } else if (t < 25.4) {
    // ——— 09 · "e Jesus, bem direto, corta:": Jesus de frente; em "corta" a palma em pé à frente do peito ———
    _cena = '09 corta'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = ambiente(AMB.dia);
    camMove(t, 23.0, 25.4, [MX + 0.25, 1.55, 3.4], [MX + 0.25, 1.55, 3.15], [MX, 1.25, JP[1]], [MX, 1.25, JP[1]], 40);
    jesusM({ e: 'firme', look: 0.4, ...misturaPose(SOLTO, PARA_D, ease(t, 24.7, 25.0)) });
  } else if (t < 28.6) {
    // ——— 10 · "'isso aí não é pra vocês saberem data nem hora'": os dois — Jesus fala firme e manso, balançando a cabeça de leve; Pedro escuta, desapontado ———
    _cena = '10 data hora'; _foco = ['jesus', 'pedro']; _alt = 0.25; _prot = 'jesus';
    L = ambiente(AMB.dia);
    const cx = MX + 1.1;
    camMove(t, 25.4, 28.6, [cx + 0.1, 1.6, 7.2], [cx + 0.1, 1.6, 6.9], [cx, 1.2, -0.4], [cx, 1.2, -0.4], 45);
    const nega = Math.sin((t - 26.08) * 10) * 9 * ease(t, 26.08, 26.2) * (1 - ease(t, 26.8, 27.0));
    jesusM({ e: fala(t, 25.49, 28.4, 'falaFirme', 'firme'), look: 0.6, nega, ...PARA_D });
    monte(t, L, (k) => ({ e: k === 'pedro' ? 'sad' : 'focus', look: -0.7, blink: false }), ['pedro', 'tome', 'd4', 'd2']);
  } else if (t < 31.2) {
    // ——— 11 · "só que ele já vira a chave na mesma hora": Jesus sorri e abre os braços; a luz do dia esquenta ———
    _cena = '11 vira chave'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = ambiente(AMB.dia, AMB.quente, ease(t, 29.3, 30.3));
    camMove(t, 28.6, 31.2, [MX - 0.2, 1.5, 4.6], [MX - 0.2, 1.5, 4.3], [MX, 1.15, JP[1]], [MX, 1.15, JP[1]], 40);
    const abre = ease(t, 29.36, 29.8);
    jesusM({ e: t < 29.3 ? 'firme' : fala(t, 30.0, 31.0, 'falaFeliz', 'alegre'), look: 0, ...misturaPose(PARA_D, ABRE, abre) });
    monte(t, L, () => ({ look: 0.6 }), ['d5', 'd4']);
  } else if (t < 34.2) {
    // ——— 12 · "vocês vão receber poder quando o Espírito Santo descer": os discípulos de frente; em "descer" uma luz quente desce do céu sobre eles e eles olham para o alto ———
    _cena = '12 descer'; _foco = ['pedro', 'tome']; _alt = 0.25; _prot = 'pedro';
    L = ambiente(AMB.quente);
    const cx = MX + 1.75, cz = 0.4;
    camMove(t, 31.2, 34.2, [cx - 1.7, 1.45, cz + 5.0], [cx - 1.6, 1.45, cz + 4.7], [cx, 1.3, cz - 0.4], [cx, 1.3, cz - 0.4], 44);
    const luz = ease(t, 33.4, 34.15), olha = ease(t, 33.7, 33.95);
    if (olha >= 1) _cima = ['pedro', 'tome', 'd2'];
    monte(t, L, (k) => ({ e: olha > 0.5 ? 'alegre' : 'focus', blink: false, look: -0.7, cima: 1.2 * olha }), ['pedro', 'tome', 'd2', 'd4', 'd8', 'd6']);
    glow(cx - 0.1, lerp(5.0, 2.6, luz), -1.9, 4.5, 0.42 * luz, 5.2);
  } else if (t < 36.0) {
    // ——— 13 · "e vão ser minhas testemunhas…": Jesus; em "minhas" a mão no peito; em "testemunhas" a palma aberta para eles ———
    _cena = '13 testemunhas'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = ambiente(AMB.quente);
    camMove(t, 34.2, 36.0, [MX + 0.5, 1.55, 3.0], [MX + 0.45, 1.55, 2.85], [MX, 1.3, JP[1]], [MX, 1.3, JP[1]], 40);
    const peito = ease(t, 34.5, 34.8), abre = ease(t, 35.0, 35.35);
    jesusM({ e: fala(t, 34.27, 35.9, 'falaFeliz', 'alegre'), look: 0.3, ...misturaPose(misturaPose(SOLTO, PEITO, peito), PALMA_D, abre) });
  } else if (t < 37.4) {
    // ——— 14a · "começando em Jerusalém": a cidade, do alto do monte; em "Jerusalém" uma luz quente acende no meio dela ———
    _cena = '14a jerusalem';
    L = ambiente(AMB.quente);
    camMove(t, 36.0, 37.4, [CID.x + 2, 24, CID.z + 100], [CID.x + 2, 22, CID.z + 92], [CID.x + 2, CID.y + 2, CID.z - 2], [CID.x + 2, CID.y + 2, CID.z - 2], 34);
    const k = ease(t, 36.64, 37.2);
    glow(CID.x + 4, CID.y + 5, CID.z - 6, 26, 0.22 * k); glow(CID.x + 4, CID.y + 9, CID.z - 4, 10, 0.25 * k);
  } else if (t < 41.4) {
    // ——— 14b · "passando por Judeia e Samaria, e indo até o fim do mundo": a região vista do alto; um anel de luz se espalha de Jerusalém e as aldeias acendem quando ele passa ———
    _cena = '14b fim do mundo';
    L = ambiente(AMB.alto);
    scene.fog.near = 250; scene.fog.far = 1100;
    const k = ease(t, 37.4, 41.3);
    camAt([CID.x + 30 * (1 - k), lerp(60, 170, k), CID.z + lerp(120, 260, k)], [CID.x, -8, CID.z - lerp(20, 200, k)], 50);
    // o raio do anel: Jerusalém → Judeia (38,0) → Samaria (38,64) → até o horizonte (40,32), sempre crescendo
    const rA = t < 38.0 ? lerp(8, 50, ease(t, 37.4, 38.0)) : t < 38.64 ? lerp(50, 120, ease(t, 38.0, 38.64)) : t < 40.32 ? lerp(120, 240, ease(t, 38.64, 40.32)) : lerp(240, 520, ease(t, 40.32, 41.3));
    ANEL.visible = true; ANEL.position.set(CID.x, -7.5, CID.z); ANEL.scale.set(rA, rA, 1); ANEL.material.opacity = 0.75;
    glow(CID.x + 4, 4, CID.z, 40, 0.5);
    for (const a of ALDEIAS) { const on = clamp((rA - a.r) / 25); if (on > 0) glow(a.x, -2 + 4 * a.s, a.z, 20 * a.s, 0.4 * on); }
  } else if (t < 42.72) {
    // ——— 15 · "e o mais doido?": de volta ao monte — todos em volta de Jesus, quietos ———
    _cena = '15 mais doido'; _foco = ['jesus']; _alt = 0; _prot = 'jesus';
    L = ambiente(AMB.quente);
    camAt([MX - 0.4, 2.6, 10.4], [MX, 1.0, -0.8], 46);
    jesusM({ e: 'calmo', look: 0 });
    monte(t, L, (k) => ({ look: -Math.sign(POS[k][0]) * 0.6 }));
  } else if (t < 45.28) {
    // ——— 16 · "enquanto todo mundo ainda tava processando": João, Tomé e Pedro pensando, a mão no queixo, olhando um para o outro ———
    _cena = '16 processando'; _foco = ['joao', 'd1']; _alt = 0.25; _prot = 'joao';
    L = ambiente(AMB.quente);
    camMove(t, 42.72, 45.28, [MX + 0.3, 1.5, 4.1], [MX + 0.3, 1.5, 3.9], [MX - 2.0, 1.2, 0.25], [MX - 2.0, 1.2, 0.25], 40);
    const q = ease(t, 43.0, 43.4);
    monte(t, L, (k) => ({ e: k === 'joao' || k === 'd1' ? 'confuso' : 'focus', blink: false, look: k === 'd1' ? 0.7 : 0.4, ...(k === 'joao' ? misturaPose(SOLTO, QUEIXO, q) : {}) }), ['joao', 'd1', 'd3']);
  } else if (t < 48.3) {
    // ——— 17 · (TÍTULO) "Jesus simplesmente começou a subir": plano próprio, Jesus grande (≥40% da altura); ergue os braços abençoando e sobe numa rampa contínua; a câmera acompanha a subida (um pouco atrás dele) ———
    _cena = '17 SOBE (titulo)'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = ambiente(AMB.quente);
    _titulo = true;
    const y = ySobe(t), cy = 0.35 * y;   // [rev 3] a câmera acompanha só 35%: Jesus sobe ≥20% da altura NO QUADRO
    camAt([MX, 1.45 + cy, 4.6], [MX, 1.3 + cy, JP[1]], 38);
    { const k = clamp(y / 1.6); SOMBRA_J.visible = k < 1; SOMBRA_J.position.set(MX, 0.01, JP[1] + 0.05); SOMBRA_J.scale.set(1.4 * (1 - 0.6 * k), 0.55 * (1 - 0.6 * k), 1); SOMBRA_J.material.opacity = 0.25 * (1 - k); }
    const ben = ease(t, 45.72, 46.25);
    jesusM({ e: 'alegre', look: 0, semSombra: true, ...misturaPose(SOLTO, BENCAO, ben) }, y);
    glowAtras(MX, 1.3 + y, JP[1], 0.5, 3.0, 0.3 * ease(t, 45.9, 46.8), 3.6);
    monte(t, L, (k) => ({ look: -Math.sign(POS[k][0]) * 0.6, e: 'surprised', blink: false, cima: 1.0 * clamp(y / 0.6) }));
  } else if (t < 49.8) {
    // ——— 17b · "sendo elevado ali na frente deles": de baixo, na frente do grupo — os onze olhando para cima (cima ≥ 1) e Jesus subindo acima deles ———
    _cena = '17b na frente deles'; _foco = ['jesus', 'pedro', 'tome']; _alt = 0; _prot = 'jesus';
    L = ambiente(AMB.quente);
    const y = ySobe(t);
    // [rev 4] câmera baixa ao lado da fileira de Pedro e Tomé (olhando para -x): os dois grandes embaixo, de rosto para cima, e Jesus subindo acima deles
    camAt([MX + 5.9, 0.85, 0.2], [MX, 3.0, 0.05], 62);   // câmera fixa (com ela parada, ninguém entra ou sai pela borda no meio do plano)
    _cima = ['pedro', 'tome'];
    jesusM({ e: 'alegre', look: 0, semSombra: true, ...BENCAO }, y);
    glowAtras(MX, 1.3 + y, JP[1], 0.5, 3.4, 0.45, 4.0);
    monte(t, L, (k) => ({ e: 'surprised', blink: false, look: -Math.sign(POS[k][0]) * 0.5, cima: 1.2 }));
  } else if (t < 53.3) {
    // ——— 18 · "e uma nuvem foi e cobriu, sumiu da vista": o que eles veem — Jesus no céu; em "nuvem" a nuvem luminosa chega pelos lados, em "cobriu" fecha na frente dele; em "sumiu" sobe e se afasta ———
    _cena = '18 nuvem'; _foco = t < 51.0 ? ['jesus'] : []; _alt = 0; _prot = 'jesus';
    L = ambiente(AMB.quente);
    const y = ySobe(t), Pj = V3(MX, y, JP[1]);
    const sobeCam = ease(t, 49.8, 51.6);
    camAt([MX, 1.6, 7.2], [MX, lerp(5.0, y + 1.0, sobeCam), JP[1]], 44);
    jesusM({ e: 'alegre', look: 0, semSombra: true, ...BENCAO }, y);
    const kn = ease(t, 50.08, 51.3), afasta = ease(t, 51.84, 53.25);
    glowAtras(MX, y + 1.1, JP[1], 0.6, lerp(3.4, 4.6, kn), 0.45 * (1 - ease(t, 51.3, 51.8)), 4.0);   // [rev 2] o glow apaga quando a nuvem fecha
    const P = V3(MX, y + 0.75 + afasta * 1.5, JP[1] + 0.55);   // [rev 1] a nuvem fica presa acima dele (sobe junto com ele)
    nuvem(kn, P, lerp(1.0, 0.8, afasta));
    cards.jesus.m.visible = kn < 0.98;   // [rev 1] escondido quando a nuvem fecha; nunca reaparece
  } else if (t < 57.2) {
    // ——— 19 · "ficaram parados, olhando pro céu, aquele silêncio pesado": os discípulos parados, todos olhando para o alto; a luz no céu se apaga devagar ———
    _cena = '19 parados'; _foco = ['pedro', 'tome']; _alt = 0.25; _prot = 'pedro';
    L = ambiente(AMB.quente, AMB.dia, ease(t, 53.4, 56.0));
    const cx = MX + 1.8, cz = 0.3;
    camMove(t, 53.3, 57.2, [cx - 1.4, 0.95, cz + 5.0], [cx - 1.35, 0.95, cz + 4.8], [cx, 1.75, cz - 0.6], [cx, 1.75, cz - 0.6], 44);
    _cima = ['pedro', 'tome', 'd2', 'd4'];
    const pesado = t > 55.9;
    monte(t, L, (k) => ({ e: pesado ? 'sad' : 'surprised', blink: false, look: -0.4, cima: 1.2 }), ['pedro', 'tome', 'd2', 'd4', 'd8', 'd6']);
  } else if (t < 58.55) {
    // ——— 20a · "sem entender se chorava": João de perto, olhando para o alto; as lágrimas nascem nos olhos e caem ———
    _cena = '20a chorava'; _foco = ['joao']; _alt = 0.4; _prot = 'joao'; _cima = ['joao'];
    L = ambiente(AMB.dia);
    const [jx, jz] = POS.joao;
    camAt([MX + jx + 0.15, 1.45, jz + 2.75], [MX + jx + 0.1, 1.35, jz], 40);
    monte(t, L, () => ({ e: 'sad', blink: false, look: 0.3, cima: 1.2 }), ['joao']);
    lagrimas(t, 'joao', [57.75, 58.0]);
  } else if (t < 59.45) {
    // ——— 20b · "se corria": Pedro dá dois passos rápidos para a frente (câmera fixa) e para ———
    _cena = '20b corria'; _foco = ['pedro']; _alt = 0.25; _prot = 'pedro';
    L = ambiente(AMB.dia);
    const [px, pz] = POS.pedro;
    camAt([MX + px - 0.2, 1.4, pz + 4.6], [MX + px - 0.2, 1.05, pz], 40);
    const k = clamp((t - 58.6) / 0.5), anda = t > 58.6 && t < 59.1;
    monte(t, L, () => ({ e: 'surprised', blink: false, look: -0.5, cima: 1.0 }), ['tome', 'd2']);
    pessoa('pedro', MX + px - 0.65 * k, pz + 0.05 * k, { e: 'medo', blink: false, look: -0.9, lean: 9 * Math.sin(k * Math.PI), armL: 0.3 + 0.8 * Math.sin(k * 6), bendL: -1.1, armR: 0.3 - 0.8 * Math.sin(k * 6), bendR: -1.1, ...(anda ? passo(t, 11) : {}) }, L);
  } else if (t < 60.92) {
    // ——— 20c · "se fazia o quê": Tomé e outro discípulo dão de ombros, palmas abertas, perdidos ———
    _cena = '20c fazia o que'; _foco = ['tome', 'd4']; _alt = 0.25; _prot = 'tome';
    L = ambiente(AMB.dia);
    const cx = MX + 1.75, cz = -0.8;
    camAt([cx - 0.5, 1.5, cz + 4.4], [cx, 1.15, cz], 42);
    const d = ease(t, 59.6, 59.95);
    monte(t, L, (k) => ({ e: 'confuso', blink: false, look: k === 'tome' ? 0.6 : -0.6, ...misturaPose(SOLTO, DOMBRO, d), bob: -0.012 * d }), ['tome', 'd4', 'd8', 'd6']);
  } else if (t < 64.1) {
    // ——— 21 · "aí do nada aparecem dois caras de branco e soltam:": o grupo de frente; em "aparecem" dois homens de luz (sem rosto) surgem no meio, do tamanho deles; todos se viram, espantados ———
    _cena = '21 aparecem dois'; _prot = 'anjo1';
    L = ambiente(AMB.dia);
    camAt([MX, 1.6, 6.25], [MX, 1.1, -0.8], 42);   // fixa: ninguém entra ou sai pela borda no meio do plano
    const ap = clamp((t - 61.68) / 0.6), vira = ease(t, 62.0, 62.35);
    _foco = t < 61.85 ? [] : ['anjo1', 'anjo2']; _alt = 0.25;
    if (t < 61.95) _cima = ['d6', 'd7'];
    anjos(t, L, ap);
    monte(t, L, (k) => ({ e: vira > 0.5 ? 'choque' : 'sad', blink: false, look: vira > 0.5 ? -Math.sign(POS[k][0]) * 0.8 : -Math.sign(POS[k][0]) * 0.3, cima: 1.2 * (1 - vira), lean: -Math.sign(POS[k][0]) * -3 * vira }));
  } else if (t < 66.1) {
    // ——— 22 · "'por que vocês tão encarando o céu?'": os dois de luz, mais perto; um mostra o céu com a palma, o outro estende a mão para o grupo ———
    _cena = '22 encarando'; _foco = ['anjo1', 'anjo2']; _alt = 0.25; _prot = 'anjo1';
    L = ambiente(AMB.dia);
    camMove(t, 64.1, 66.1, [MX, 1.5, 4.6], [MX, 1.5, 4.35], [MX, 1.05, -1.0], [MX, 1.05, -1.0], 42);
    const g1 = ease(t, 65.2, 65.5), g2 = ease(t, 64.3, 64.7);   // [rev 7] em "céu" (65,44) um aponta para o alto; o outro chama o grupo
    anjos(t, L, 1, (k) => k === 'anjo1' ? { ...misturaPose(SOLTO, APONTA_CIMA, g1) } : { ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, 500, 590), palmas: 'd' }, g2) });   // anjo2: um braço estendido, a palma aberta para o grupo
    monte(t, L, (k) => ({ e: 'choque', blink: false, look: -Math.sign(POS[k][0]) * 0.8 }), ['d6', 'd7']);
  } else if (t < 67.9) {
    // ——— 23a · "'esse Jesus vai voltar'": um dos dois aponta para o céu; Pedro e João, na frente, olham dele para o alto ———
    _cena = '23a voltar'; _foco = ['anjo1', 'anjo2']; _alt = 0.25; _prot = 'anjo1';
    L = ambiente(AMB.dia);
    camAt([MX, 1.5, 5.5], [MX, 1.47, -1.0], 48);
    const ap = ease(t, 66.3, 66.75), sobe = ease(t, 66.85, 67.2);
    if (sobe >= 1) _cima = ['d4', 'd5'];
    anjos(t, L, 1, (k) => k === 'anjo1' ? misturaPose(SOLTO, APONTA_CIMA, ap) : SOLTO);
    monte(t, L, (k) => ({ e: sobe > 0.5 ? 'surprised' : 'choque', blink: false, look: -Math.sign(POS[k][0]) * 0.7, cima: 1.2 * sobe }), ['pedro', 'tome', 'd4', 'd5', 'joao', 'd6', 'd7']);
  } else if (t < 69.85) {
    // ——— 23b · "'do mesmo jeito que vocês viram ele subir'": Pedro e Tomé de perto, olhando para o céu, com esperança; a luz suave volta no alto ———
    _cena = '23b esperanca'; _foco = ['pedro']; _alt = 0.25; _prot = 'pedro'; _cima = ['pedro', 'tome'];
    L = ambiente(AMB.dia, AMB.quente, ease(t, 68.0, 69.5));
    const cx = MX + 1.98, cz = 0.1;
    camMove(t, 67.9, 69.85, [cx - 0.3, 1.0, cz + 3.6], [cx - 0.3, 1.0, cz + 3.4], [cx + 0.15, 1.75, cz - 0.4], [cx + 0.15, 1.75, cz - 0.4], 42);
    monte(t, L, (k) => ({ e: 'alegre', blink: false, look: -0.3, cima: 1.2 }), ['pedro', 'tome', 'd2']);
    glow(cx - 0.4, 4.4, cz - 2.0, 3.5, 0.3 * ease(t, 68.3, 69.3));
  } else if (t < 75.0) {
    // ——— 24 · "e eu fico pensando como deve ter sido sentir o chão sumir por um segundo…": Pedro e João, quietos, olhando o céu vazio; em "chão sumir" Pedro balança e se segura no amigo ———
    _cena = '24 chao sumir'; _foco = ['pedro', 'joao']; _alt = 0.25; _prot = 'pedro';
    L = ambiente(AMB.tarde);
    const xp = MX + 0.45, xj = MX - 0.3, z = 2.6;
    camMove(t, 69.85, 75.0, [MX + 0.08, 1.5, z + 4.6], [MX + 0.08, 1.5, z + 4.15], [MX + 0.08, 1.15, z], [MX + 0.08, 1.15, z], 40);
    const sway = ease(t, 72.7, 73.1) * (1 - ease(t, 73.9, 74.4)), olha = t < 72.6;
    if (olha) _cima = ['pedro', 'joao'];
    pessoa('joao', xj, z - 0.05, { e: 'sad', blink: false, look: olha ? 0.2 : 0.7, cima: olha ? 1.1 : 0, ...SOLTO }, L);
    pessoa('pedro', xp, z + 0.05, { e: sway > 0.3 ? 'medo' : 'sad', blink: false, look: olha ? -0.2 : -0.6, cima: olha ? 1.1 : 0, lean: -6 * sway, ...misturaPose(SOLTO, { armR: 0.3, bendR: -0.3, ...ik(-1, 40, 545) }, sway) }, L);
  } else {
    // ——— 25 · "e ainda assim ficar com essa promessa latejando no peito": Pedro de perto, a mão no peito; em "latejando" uma luz quente e mansa pulsa devagar no peito; ele sorri com esperança ———
    _cena = '25 promessa peito'; _foco = ['pedro']; _alt = 0.4; _prot = 'pedro';
    L = ambiente(AMB.tarde);
    const xp = MX + 0.45, z = 2.65;
    camMove(t, 75.0, DUR, [xp - 0.05, 1.5, z + 2.9], [xp - 0.05, 1.5, z + 2.7], [xp, 1.28, z], [xp, 1.28, z], 40);
    const mao = ease(t, 76.3, 76.7), luz = ease(t, 76.55, 77.2);
    pessoa('pedro', xp, z, { e: t < 76.9 ? 'sad' : 'alegre', blink: false, look: 0.05, ...misturaPose(SOLTO, PEITO, mao) }, L);
    // [lição 045] o brilho fica ATRÁS do cartão (aura em volta do peito) e longe da cabeça; na frente, só um pontinho quente na mão
    const P = doCartao('pedro', 300, 610), M = doCartao('pedro', 322, 505);
    const pulso = 0.8 + 0.2 * Math.sin((t - 77.08) * 2 * Math.PI * 0.9);   // 0,9 batida por segundo, só ±20% (nada de pisca-pisca)
    glow(P.x, P.y, P.z - 0.2, 1.1 * luz, 0.5 * luz * pulso, 0.9 * luz);
    glow(M.x, M.y, M.z + 0.05, 0.16 * luz, 0.6 * luz * pulso);
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) GLOWS.forEach(m => m.visible = false);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.brilho = brilhoQuadro(); r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
