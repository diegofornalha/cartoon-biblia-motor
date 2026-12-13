// 054 · A vocação dos primeiros discípulos (Lucas 5:1-11) — estilo Cartoon 3D. Sem texto, letras ou números. Sem clarão.
// Linha do tempo = narração (051_vocacao-primeiros-discipulos.mp3, 70,72 s; a última palavra termina em 70,80); cada evento cai no segundo da palavra dele.
// Base: 052-ascensao (AUDIT completa, ik, pessoa, glow, lágrimas), 022-tempestade (casco do barco, água que segue a câmera, respingos),
// 044-pedro-pastor (peixe, rede cheia, praia) e 051-paes-peixes (figurino de André e da multidão).
// Um lugar só: a beira do lago de Genesaré (praia em z > -2, água em z < -2). Barco A (Simão) e barco B (Tiago e João).
// Planos da praia olham para o lago (-z); planos dentro do barco olham para a praia (+z), com a multidão lá atrás; a ordem na tela fica fixa
// (no barco: Simão à esquerda, Jesus à direita). A parte funda fica em z ≈ -22 (a praia, pequena, ao fundo).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';
const W = 1080, H = 1920, DUR = 70.85;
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
scene.fog = new THREE.Fog('#d8e6f0', 70, 300);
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
for (let i = 0; i < 20; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, lado = i % 2 ? 1 : -1;
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(((i / 2 | 0) - 5) * 36 + rnd(i) * 10, 40 + rnd(i * 7) * 16, lado * (170 + rnd(i * 3) * 40));
}
const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
const OBST = [];   // [lição 045] objetos sólidos do chão: {x, z, r}
function rocha(x, z, r, i = 0, sy = 0.7) { OBST.push({ x, z, r: r * 1.25, o: 'rocha' }); const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function oliveira(x, z, s = 1) {
  OBST.push({ x, z, r: 0.24 * s, o: 'oliveira' });
  const tr = add(scene, new THREE.Mesh(cil(0.13 * s, 0.24 * s, 1.5 * s, 8), toon('#7a5a3a')), x, 0.75 * s, z, 0.025); tr.rotation.z = 0.15 * (rnd(x + z) > 0.5 ? 1 : -1);
  for (const [dx, dy, r] of [[0, 1.9, 0.85], [-0.7, 1.65, 0.6], [0.72, 1.7, 0.65], [0.1, 2.4, 0.55]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon(['#8a9a6a', '#7a8c5e', '#94a476'][Math.abs(Math.round(dx * 3)) % 3])), x + dx * s, dy * s, z, 0.03).scale.set(1.25, 0.75, 1);
}
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor, y0 = 0) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.05);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
}
function peixe(cor, cauda) { const g = new THREE.Group(); const c = toon(cor);
  add(g, new THREE.Mesh(esfera(.22, 12, 8), c), 0, 0, 0, .015).scale.set(1.5, .8, .5);
  const r = new THREE.Mesh(new THREE.ConeGeometry(.16, .25, 4), toon(cauda || cor)); r.rotation.z = Math.PI / 2; add(g, r, -.38, 0, 0, .012);
  add(g, new THREE.Mesh(esfera(.035, 8, 6), new THREE.MeshBasicMaterial({ color: '#241726' })), .2, .05, .1, 0);
  return g; }
const CORES_PEIXE = [['#a8bccc', '#7a90a4'], ['#8aa4b8', '#5a7488'], ['#c8c0a0', '#9a8a6a'], ['#b8c8d4', '#8aa0b4']];

// ——— ÁGUA: uma malha só que segue a câmera; a altura vem de uma função do mundo (os barcos boiam nela) ———
const AG = new THREE.PlaneGeometry(320, 320, 160, 160); AG.rotateX(-Math.PI / 2);
const agBase = Float32Array.from(AG.attributes.position.array);
const aguaMat = toon('#4a86c0', { emissive: new THREE.Color('#1a3a60'), emissiveIntensity: 0.35 });
const AGUA = new THREE.Mesh(AG, aguaMat); scene.add(AGUA);
let AMP = 0.04, TT = 0;
const onda = (x, z) => -0.075 + AMP * (Math.sin(x * 0.42 + TT * 1.2) * 0.6 + Math.sin(z * 0.5 - TT * 0.9) * 0.5 + Math.sin((x + z) * 1.0 + TT * 1.6) * 0.18);
function aguaMalha() {
  const ox = Math.round(cam.position.x / 2) * 2, oz = Math.round(cam.position.z / 2) * 2; AGUA.position.set(ox, 0, oz);
  const p = AG.attributes.position.array; for (let i = 0; i < p.length; i += 3) p[i + 1] = onda(agBase[i] + ox, agBase[i + 2] + oz);
  AG.attributes.position.needsUpdate = true; AG.computeVertexNormals();
}
const BRILHOS = Array.from({ length: 50 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.07), new THREE.MeshBasicMaterial({ color: '#fff0d0', transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
function brilhos(t, o) { cam.getWorldDirection(_dir); _dir.y = 0; _dir.normalize();
  BRILHOS.forEach((m, i) => { const d = 6 + rnd(i * 3) * 60, s = (rnd(i) - .5) * d * 0.5, x = cam.position.x + _dir.x * d - _dir.z * s, z = cam.position.z + _dir.z * d + _dir.x * s;
    m.visible = o > 0.01 && z < -2.3; if (!m.visible) return; m.position.set(x, onda(x, z) + 0.03, z); m.material.opacity = o * (0.3 + 0.12 * Math.sin(t * 1.2 + i)); }); }
const _dir = new THREE.Vector3();
// respingos (bolinhas de água que sobem e caem)
const SPLASH = Array.from({ length: 60 }, () => { const m = new THREE.Mesh(esfera(0.045, 8, 6), new THREE.MeshBasicMaterial({ color: '#d6ecf8', fog: false })); scene.add(m); return m; });
let _si = 0;
function respingo(x, y, z, k, s = 1, n = 8) {
  if (k <= 0 || k >= 1) return;
  for (let i = 0; i < n; i++) { const m = SPLASH[_si++]; if (!m) return; m.visible = true; const a = i / n * Math.PI * 2 + rnd(i + x) * 0.4, r = (0.35 + rnd(i * 3) * 0.6) * s * k;
    m.position.set(x + Math.cos(a) * r, y + Math.sin(Math.PI * k) * (0.35 + rnd(i * 5) * 0.45) * s, z + Math.sin(a) * r * 0.6); m.scale.setScalar(s * (1.2 - k * 0.6)); }
}
// anéis na água (onde algo caiu)
const ANEIS = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 32), new THREE.MeshBasicMaterial({ color: '#e8f4fc', transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
let _ai = 0;
function anel(x, z, k, s = 1) { if (k <= 0 || k >= 1) return; const m = ANEIS[_ai++]; if (!m) return; m.visible = true; m.position.set(x, onda(x, z) + 0.02, z); m.scale.setScalar(s * (0.2 + 1.3 * k)); m.material.opacity = 0.8 * (1 - k); }

// ——— A PRAIA DE GENESARÉ (z > -2) e o que fica atrás dela ———
const SHORE = -2;
{
  add(scene, new THREE.Mesh(box(260, 0.2, 90), toon('#ffffff', { map: chaoTx('#e2cfa0', 60) })), 0, -0.1, SHORE + 45, 0);
  const molhada = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(260, 1.4), toon('#cdb68a')), 0, 0.004, SHORE + 0.7, 0); molhada.rotation.x = -Math.PI / 2;
  for (let i = 0; i < 3; i++) { const m = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(260, 0.07 + i * 0.02), new THREE.MeshBasicMaterial({ color: '#f4f8fc', transparent: true, opacity: 0.75, depthWrite: false })), 0, 0.006 + i * 0.001, SHORE + 0.08 - i * 0.5, 0); m.rotation.x = -Math.PI / 2; }
  // capim e oliveiras atrás da areia; casinhas de pescadores no morro; montes verdes atrás
  add(scene, new THREE.Mesh(box(260, 0.2, 60), toon('#ffffff', { map: chaoTx('#a8a86a', 50) })), 0, -0.02, 40, 0);
  for (const [x, z, s] of [[-14, 9, 1.1], [-6, 11, 1.2], [4, 10, 1.15], [12, 12, 1.25], [20, 9, 1.1], [-22, 12, 1.2], [28, 11, 1.2]]) oliveira(x, z, s);
  for (let i = 0; i < 16; i++) arbusto(-24 + i * 3.4 + rnd(i) * 1.5, 7.5 + rnd(i * 2) * 2.5, 0.7 + rnd(i * 4) * 0.3);
  for (let i = 0; i < 18; i++) casa(-30 + i * 3.8 + rnd(i) * 1.6, 22 + rnd(i * 3) * 9, 2.4 + rnd(i) * 1.4, 2 + rnd(i * 5) * 1.6, 2.4 + rnd(i * 2), ['#efe4cc', '#e6dcc4', '#f2e8d4', '#e8d4b0'][i % 4], rnd(i * 7) * 1.5);
  for (let i = 0; i < 8; i++) { const m = add(scene, new THREE.Mesh(esfera(1, 24, 12), toon(['#8a9a70', '#7e906a', '#96a47a'][i % 3])), -110 + i * 32, -3, 70 + rnd(i) * 30, 0.0); m.scale.set(26, 14 + rnd(i * 3) * 8, 14); }
  // a outra margem, longe (montes azulados)
  for (const [x, z, r, c] of [[-120, -230, 40, '#8a98b0'], [-40, -260, 55, '#97a4ba'], [60, -240, 45, '#8a98b0'], [150, -250, 50, '#97a4ba']]) add(scene, new THREE.Mesh(esfera(r, 20, 10), toon(c)), x, -r * 0.72, z, 0.0).scale.set(1.8, 1, 1);
  for (const [x, z, r] of [[-13.5, 0.8, 0.45], [-4.5, 4.5, 0.4], [6.0, 3.5, 0.5], [15.5, 1.0, 0.45], [-17, 3, 0.55]]) rocha(x, z, r, Math.round(x * 7), 0.55);
}

// ——— OS BARCOS (o casco da 022, menor): proa em +x, popa em -x. Sem mastro (nada na frente dos rostos) ———
const S_B = 0.72, DECK = 0.5, BANCOS = [-1.4, 3.0];   // [revisão 054] o banco da proa foi para 3,0 (ninguém em pé dentro dele)
const tabua = textura('#8a5a32', g => { g.strokeStyle = 'rgba(50,25,10,.5)'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, i * 128 + 5); g.lineTo(512, i * 128 + 5); g.stroke(); } }, 1);
const piso = textura('#b8844e', g => { g.strokeStyle = 'rgba(80,45,20,.5)'; g.lineWidth = 5; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } }, 1); piso.repeat.set(3, 1);
function fazBarco(faixa) {
  const B = new THREE.Group(); scene.add(B); const I = new THREE.Group(); I.scale.setScalar(S_B); B.add(I);
  const sh = new THREE.Shape(); sh.moveTo(-3.5, DECK); sh.lineTo(-4.3, 1.45); sh.quadraticCurveTo(-3.9, -0.4, -2.5, -0.5); sh.lineTo(2.3, -0.5); sh.quadraticCurveTo(3.9, -0.4, 4.5, 1.55); sh.lineTo(3.6, DECK); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 2.1, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2, curveSegments: 16 }); geo.translate(0, 0, -1.05);
  add(I, new THREE.Mesh(geo, [toon('#ffffff', { map: tabua }), toon('#6a4022')]), 0, 0, 0, 0.05);
  for (const s of [-1, 1]) add(I, new THREE.Mesh(box(7.6, 0.1, 0.06), toon(faixa)), 0, 0.15, s * 1.1, 0.02);
  add(I, new THREE.Mesh(box(7.0, 0.06, 2.0), toon('#ffffff', { map: piso })), 0.05, DECK, 0, 0.02);
  const borda = toon('#7a4a28'), corr = toon('#5a3418');
  for (const s of [-1, 1]) { add(I, new THREE.Mesh(box(7.2, 0.5, 0.1), borda), 0.05, DECK + 0.25, s * 1.05, 0.025); add(I, new THREE.Mesh(box(7.2, 0.07, 0.18), corr), 0.05, DECK + 0.52, s * 1.05, 0.015); }
  for (const lx of BANCOS) add(I, new THREE.Mesh(box(0.4, 0.08, 2.0), toon('#a8743e')), lx, DECK + 0.3, 0, 0.02);   // os bancos
  // o monte de peixes (cresce do piso: escala em y de ~0 a 1)
  const P = new THREE.Group(); I.add(P); P.position.set(0.9, DECK + 0.02, 0);
  for (let i = 0; i < 80; i++) { const [c, k] = CORES_PEIXE[i % 4], f = peixe(c, k); f.scale.setScalar(0.42); const r = Math.sqrt(rnd(i * 1.3 + 7)), a = rnd(i * 7.7 + 3) * 6.28;
    f.position.set(Math.cos(a) * r * 2.1, 0.05 + (1 - r * r) * 0.62 + rnd(i * 2) * 0.05, Math.sin(a) * r * 0.85); f.rotation.set((rnd(i) - .5) * 0.8, rnd(i * 9) * 6.28, (rnd(i * 4) - .5) * 0.6); P.add(f); }
  return { B, I, P, praia: 0 };
}
const BA = fazBarco('#2f6a8a'), BB = fazBarco('#a84a3a');
const BARCOS = [BA, BB];
// poe o barco: na água (boia e balança com a onda) ou encalhado na areia (praia = 1); afunda = quanto desce (m)
function poeBarco(b, x, z, { praia = 0, afunda = 0, peixes = 0, balanco = 1, roll = 0, pitch = 0 } = {}) {
  const yA = onda(x, z) - afunda, pz = Math.atan((onda(x + 3, z) - onda(x - 3, z)) / 6), px = Math.atan((onda(x, z + 1.2) - onda(x, z - 1.2)) / 2.4);
  b.B.visible = true; b.praia = praia;
  b.B.position.set(x, lerp(yA, 0.12, praia), z);
  b.B.rotation.set((-px * 0.6 * balanco + roll) * (1 - praia), 0, (pz * 0.7 * balanco + pitch) * (1 - praia) + 0.02 * praia);
  b.P.visible = peixes > 0.01; b.P.scale.set(1, Math.max(0.02, peixes), 1);
  b.B.updateMatrixWorld(true);
}
const noBarco = (b, lx, lz, y = DECK) => b.I.localToWorld(V3(lx, y, lz));

// ——— as redes 3D ———
const redeTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'); g.strokeStyle = '#7a5a32'; g.lineWidth = 6; for (let i = 0; i <= 256; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); } const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
const redeMat = rep => { const t = redeTx.clone(); t.needsUpdate = true; t.repeat.set(rep, rep * 0.6); return new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }); };
// rede lançada: um disco de malha com bóias na borda (voa abrindo e pousa na água)
const DISCO = new THREE.Group(); scene.add(DISCO);
{ const d = new THREE.Mesh(new THREE.CircleGeometry(1, 40), redeMat(6)); d.rotation.x = -Math.PI / 2; DISCO.add(d);
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; add(DISCO, new THREE.Mesh(esfera(0.06, 8, 6), toon('#e0a040')), Math.cos(a), 0.02, Math.sin(a), 0.012); } }
// a rede cheia: um saco de malha estufado, cheio de peixes, saindo da água
const SACO = new THREE.Group(); scene.add(SACO);
const SACO_IN = new THREE.Group(); SACO.add(SACO_IN);
{ for (let i = 0; i < 46; i++) { const [c, k] = CORES_PEIXE[i % 4], f = peixe(c, k); f.scale.setScalar(0.5); const r = Math.sqrt(rnd(i * 1.7)), a = rnd(i * 5.3) * 6.28;
    f.position.set(Math.cos(a) * r * 1.05, 0.04 + (1 - r * r) * 0.85 + rnd(i * 2) * 0.05, Math.sin(a) * r * 0.75); f.rotation.set((rnd(i) - .5) * 0.8, rnd(i * 9) * 6.28, (rnd(i * 4) - .5) * 0.7); SACO_IN.add(f); }
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), redeMat(5)); dome.scale.set(1.25, 1.0, 0.95); SACO.add(dome);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; add(SACO, new THREE.Mesh(esfera(0.07, 8, 6), toon('#e0a040')), Math.cos(a) * 1.25, 0.03, Math.sin(a) * 0.95, 0.012); } }
// o rasgo: fios arrebentados na frente do saco (linhas soltas que se abrem)
const RASGO = new THREE.Group(); SACO.add(RASGO);
const FIOS = [];
for (let i = 0; i < 6; i++) { const m = add(RASGO, new THREE.Mesh(cil(0.02, 0.02, 0.36, 6), toon('#6a4a22')), 0, 0, 0, 0); FIOS.push(m); }   // [revisão 054] fios de 0,04 m
// o buraco: um disco escuro (a água vista pelo rasgo) que cresce na frente do saco
const BURACO = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({ color: '#2c4c6c', side: THREE.DoubleSide })); RASGO.add(BURACO);
// a corda do barco até o saco
const CORDA = add(scene, new THREE.Mesh(cil(0.025, 0.025, 1, 6), toon('#c8a060')), 0, 0, 0, 0.0);
function corda(A, Bp) { CORDA.visible = true; const d = Bp.clone().sub(A), L = d.length(); CORDA.position.copy(A).addScaledVector(d, 0.5); CORDA.scale.set(1, L, 1); CORDA.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); }
// os montes de rede largados na areia (um por barco)
function fazMonte() { const g = new THREE.Group(); scene.add(g);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ map: (() => { const t = redeTx.clone(); t.needsUpdate = true; t.repeat.set(4, 2); return t; })(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide }));
  dome.scale.set(0.55, 0.28, 0.4); g.add(dome);
  const dentro = add(g, new THREE.Mesh(esfera(1, 18, 10), toon('#c4a870')), 0, 0, 0, 0.0); dentro.scale.set(0.5, 0.22, 0.36);
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; add(g, new THREE.Mesh(esfera(0.05, 8, 6), toon('#e0a040')), Math.cos(a) * 0.5, 0.04 + (i % 2) * 0.1, Math.sin(a) * 0.36, 0.01); }
  return g; }
const MONTE_A = fazMonte(), MONTE_B = fazMonte();
// peixes que saltam da água
const SALTA = Array.from({ length: 12 }, (_, i) => { const f = peixe(CORES_PEIXE[i % 4][0], CORES_PEIXE[i % 4][1]); f.scale.setScalar(0.55); scene.add(f); return f; });

// ——— brilhos (pulso do coração, atrás do cartão) e lágrimas ———
const GLOWS = Array.from({ length: 40 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 196, 150))); m.renderOrder = 4; scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o, sy) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = o; }
const gotaCv = (() => { const c = canvas(64, 96), g = c.getContext('2d'); g.beginPath(); g.moveTo(32, 6); g.quadraticCurveTo(58, 56, 32, 88); g.quadraticCurveTo(6, 56, 32, 6); g.fillStyle = '#8fd4f6'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(25, 52, 6, 12, 0.2, 0, 7); g.fill(); return c; })();
const GOTAS = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.105), new THREE.MeshBasicMaterial({ map: tex(gotaCv), transparent: true, alphaTest: 0.05, depthWrite: false, fog: false })); m.renderOrder = 5; scene.add(m); return m; });
let _go = 0;
function gota(P, s = 1, k = null) { const m = GOTAS[_go++]; if (!m) return; m.visible = true; m.userData.k = k; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); }

// ——— personagens (mesmo figurino da série: Jesus, Pedro/Simão de 052, André de 051, Tiago e João de 036) ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  andre: { pele: '#d0a07a', manto: '#b8843a', faixa: '#5a3a1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  tiago: { pele: '#d0a07a', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  joao: { pele: '#e2b98f', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  f0: { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  f1: { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  f2: { pele: '#b98a62', manto: '#6a5a4a', faixa: '#3a2e26', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  f3: { pele: '#e2b98f', manto: '#c87a5a', faixa: '#5a3a1a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  f4: { pele: '#d0a07a', manto: '#3a7a6a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#a85a5a', cilios: true },
  f5: { pele: '#c99a72', manto: '#9a6a3a', faixa: '#4a3a2a', cabelo: '#4a2c1a', estilo: 'curto', turbante: '#e8dcc0', turbante2: '#9a6a3a' },
  f6: { pele: '#e2b48c', manto: '#7a7aa8', faixa: '#3a3a5a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  f7: { pele: '#b98a62', manto: '#b8a060', barra: '#6a4a2a', cabelo: '#1e1612', estilo: 'longo', capuz: '#5a7aa8', cilios: true },
  f8: { pele: '#d9a87e', manto: '#a84a4a', faixa: '#f2e6c8', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  f9: { pele: '#e8bf94', manto: '#5a8a4a', faixa: '#e0b84a', cabelo: '#5a3418', estilo: 'curto' },
};
const HD = { jesus: 2.5, pedro: 2.5, andre: 1.8, tiago: 1.9, joao: 1.9 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.1, c = canvas(800 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}
const MULT = ['f0', 'f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'f9'];
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
const _bordo = new Set();
function pessoa(k, x, z, p, luzc, y = 0, op = 1) {
  if (op <= 0.001) return;
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc); c.m.material.opacity = op; c.m.material.alphaTest = op < 1 ? 0.002 : 0.02;
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, ch: p.chao ? 1 : 0, e: p.e, blink: !!p.blink, anda: p.walk !== undefined, x, z, cima: p.cima || 0, lean: p.lean || 0, bob: p.bob || 0, b: null, lx: 0 };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
// pessoa dentro de um barco (lx, lz no casco); dy = altura extra (pulo)
function pessoaB(k, b, lx, lz, p, L, dy = 0) { const w = noBarco(b, lx, lz); _bordo.add(k); pessoa(k, w.x, w.z, p, L, w.y + dy); _pose[k].b = b; _pose[k].lx = lx; }
// [revisão 054] ponto do DESENHO (u, v na pose em pé) levado para onde ele fica de fato no cartão: soma a descida de quem se ajoelha/senta
// (210·aj, 150·sd, 330 no chão) e gira pelo lean em volta do pé (300, 975), como o toon2.js desenha. Use em tudo que se prende ao corpo.
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0) + 330 * (po.ch || 0) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
  return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
const rostoCartao = (k, du = 0, dv = 0) => poseCartao(k, 300 + du, 292 + dv);   // o centro dos olhos
const topoCartao = k => poseCartao(k, 300, 150);                                 // o alto da cabeça
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * m.scale.y)]; }
const passo = (t, f = 6.5, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };   // mãos postas no peito (022)
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }   // [032] cotovelo para fora, nunca acima do ombro
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; if (P.dedo) o.dedo = P.dedo; if (P.dedoE) o.dedoE = P.dedoE; return o; };
const PEITO = { armL: 0.3, bendL: -0.3, ...ik(1, 322, 505) };
const PEITO_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 278, 505) };
const PALMA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 445, 715), palmas: 'd' };
const PALMA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 155, 715), palmas: 'e' };
const PARA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 425, 680), palmas: 'd' };          // a palma em pé à frente do peito ("afasta", "corta")
const PARA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 175, 680), palmas: 'e' };
const PALMAS_S = { ...ik(-1, 170, 620), ...ik(1, 430, 620), palmas: true };
const DOMBRO = { ...ik(-1, 120, 560), ...ik(1, 480, 560), palmas: true };
const CHAMA = { ...ik(-1, 140, 540), ...ik(1, 460, 540), palmas: true };
const APONTA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 510, 470), dedo: true };
const APONTA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 90, 470), dedoE: true };
const CINTURA = { ...ik(-1, 250, 640), ...ik(1, 350, 640) };                          // as duas mãos juntas na cintura (segura a rede)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const B = (t, s) => blinkAt(t, s);
// lavar a rede: as mãos descem e sobem (a barra da rede entra na água e sai)
const lavar = (t, ph, per = 1.3, amp = 1) => { const u = Math.sin((t / per + ph) * Math.PI * 2); return { ...ik(-1, 240, 640 + 70 * amp * u), ...ik(1, 360, 640 + 70 * amp * u), lean: 6 + 5 * amp * u, rede: true, redeFundo: 330 }; };
// remar: as mãos vão e voltam, o cabo inclina
const remar = (t, ph, per = 1.0, amp = 1) => { const u = Math.sin((t / per + ph) * Math.PI * 2); const a = 0.55 + 0.25 * u * amp; return { ...ik(1, 380 - 60 * u * amp, 560), ...ik(-1, 380 - 60 * u * amp + Math.sin(a) * 150, 560 + Math.cos(a) * 150), remo: a, lean: 6 * u * amp }; };

// ——— lugares ———
const JP = [-9, -0.9];   // Jesus na beira, no começo
const PA = [0, -2.7], PB = [9.5, -2.7];   // os barcos encalhados
const NA = [1.6, -4.4], NB = [1.3, -8.0];  // o barco A empurrado (fim do empurrão) e depois parado um pouco mais longe da margem
const DA = [-3, -22], DB = [-10.2, -22.4]; // a parte funda: A e, à direita na tela (lado da popa), B
// a multidão: em volta de Jesus (P1), ouvindo na areia de frente para o barco (P2), e no fim afastada para a esquerda (P3)
const P1 = [[-1.3, -0.2], [1.3, -0.1], [-2.2, 0.6], [2.2, 0.7], [-0.95, 1.2], [1.05, 1.3], [-1.9, -0.75], [1.9, -0.7], [-3.0, -0.3], [3.0, -0.25]];
const P2 = [[0.3, -0.7, 1], [1.3, -0.6, 1], [2.3, -0.7, 1], [-0.2, 0.6, 1], [0.8, 0.7, 1], [1.8, 0.6, 1], [2.8, 0.7, 1], [0.3, 1.9, 0], [1.3, 2.0, 0], [2.3, 1.9, 0]];
const P3 = [[-9, 0.5], [-8, 1.2], [-10, 1.6], [-7.2, 0.2], [-11, 0.4], [-8.6, 2.4], [-9.6, -0.5], [-7.6, 2.2], [-10.4, 2.6], [-6.8, 1.5]];
function multidao(t, L, f = () => ({})) {
  MULT.forEach((k, i) => { const o = f(k, i) || {}; if (o.skip) return;
    let x, z, ch = 0;
    if (t < 18.4) { x = JP[0] + P1[i][0]; z = JP[1] + P1[i][1]; } else if (t < 63) { x = P2[i][0]; z = P2[i][1]; ch = P2[i][2]; } else { x = P3[i][0]; z = P3[i][1]; }
    const { dx = 0, dz = 0, ...resto } = o;
    pessoa(k, x + dx, z + dz, { e: 'focus', blink: B(t, i + 30), look: 0, ...SOLTO, ...(ch ? { chao: true } : {}), ...resto }, L); });
}

// ——— câmera ———
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }

const AMB = {
  manha: { top: '#4a8ad8', hor: '#eaeee6', hs: '#fff4e4', hg: '#8a7a5a', hi: 2.2, kc: '#ffe2bc', ki: 1.8, luz: '#fff6ea', fog: '#eadcc8', nuv: '#fff4e8', ag: '#4a86c0', age: '#1a3a60' },
  dia: { top: '#3c78d0', hor: '#cfe4f4', hs: '#fffaf0', hg: '#8a7a5a', hi: 2.2, kc: '#fff2dc', ki: 1.9, luz: '#fffaf4', fog: '#d4e4f0', nuv: '#ffffff', ag: '#3f82c4', age: '#163a64' },
  pesado: { top: '#5a7cb0', hor: '#c8d0dc', hs: '#eef0f4', hg: '#7a7468', hi: 1.9, kc: '#e8ecf4', ki: 1.4, luz: '#f2f2f4', fog: '#c4ccd8', nuv: '#e8eaf0', ag: '#45789e', age: '#163452' },
  lembra: { top: '#5a86cc', hor: '#f8dcb0', hs: '#fff0d8', hg: '#8a7458', hi: 2.2, kc: '#ffd8a0', ki: 1.8, luz: '#fff2e0', fog: '#f2d8b4', nuv: '#fff0dc', ag: '#4f86b4', age: '#22406a' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  aguaMat.color.set(m(a.ag, b?.ag)); aguaMat.emissive.set(m(a.age, b?.age));
  return m(a.luz, b?.luz);
}
let P_CHAO = 0.06;
function lagrimas(t, k, ts, chaoY = 0.06) {
  for (const [i, t0] of ts.entries()) { const a = t - t0; if (a < 0 || a > 1.3) continue; const s = i % 2 ? 1 : -1;
    let u = 300 + s * 95, v = 292, cai = 0;
    if (a > 0.3) { const f = Math.min(1, (a - 0.3) / 0.22); u += s * 170 * sm(f); v -= 10 * Math.sin(f * Math.PI); }
    const P = poseCartao(k, u, v);   // [revisão 054] considera o ajoelhado e o lean: a gota nasce no olho, nunca acima da cabeça
    if (a > 0.52) { cai = a - 0.52; P.y -= 4.9 * cai * cai; P.addScaledVector(V3(1, 0, 0).applyQuaternion(cam.quaternion), s * 0.05 * cai); }
    if (P.y < chaoY) continue;
    P.addScaledVector(V3(0, 0, 1).applyQuaternion(cam.quaternion), 0.04);
    gota(P, a < 0.3 ? 0.55 + 0.45 * a / 0.3 : 1, k); }
}
// coração batendo: brilho quente ATRÁS do cartão, na altura do peito (lição 045), ~1,2 batida/s, só ±25%
function coracao(t, k, o = 1, t0 = 0) { const P = poseCartao(k, 300, 600), pulso = 0.75 + 0.25 * Math.max(0, Math.sin((t - t0) * 2 * Math.PI * 1.2));
  const back = V3(0, 0, -1).applyQuaternion(cam.quaternion); glow(P.x + back.x * 0.25, P.y, P.z + back.z * 0.25, 0.9, 0.5 * o * pulso, 0.8); }
// os peixes saltando em volta do saco (arcos curtos e baixos, longe dos rostos); começam e terminam com respingo
function saltos(t, C, t0, t1) {
  SALTA.forEach((f, i) => { const per = 0.62, ph = rnd(i * 3.1) * 1.4, tt = t - t0 - ph; if (tt < 0 || t > t1) return; const u = (tt % 1.4) / per; if (u > 1) return;
    const a = rnd(i * 7.3) * 6.28, r0 = 1.4 + rnd(i * 2.2) * 0.6, r1 = r0 + 0.5, cx = C.x + Math.cos(a) * lerp(r0, r1, u), cz = C.z + Math.sin(a) * lerp(r0, r1, u) * 0.7;
    f.visible = true; f.scale.setScalar(0.55); f.position.set(cx, onda(cx, cz) + Math.sin(u * Math.PI) * 0.7, cz); f.rotation.set(0, -a, (0.5 - u) * 0.8);   // [revisão 054] quase deitado, nunca em pé
    respingo(cx, onda(cx, cz), cz, clamp(u / 0.3), 0.5, 4); anel(cx, cz, clamp(u), 0.6); });
}

// ——— conferência (AUDIT, copiada de 052-ascensao): pessoas nomeadas no plano (_foco), inteiras, sem bloqueio, altura mínima (_alt), olhos fechados;
// passo ativo (r.andando), protagonista do plano (r.prot), olhar para o alto (r.cima), cartão dentro de objeto (r.dentro: rochas, árvores e o casco dos barcos), rosto clareado (r.clareia) ———
let _cascos = [], _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [];
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
function auditoria() {
  const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora'];
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, prot: _prot || _foco[0] || null,
    fechados: vis.filter(([k]) => FECHA.includes((_pose[k] || {}).e)).map(([k]) => k),
    andando: Object.fromEntries(vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => [k, c.m.position.x])),
    cima: Object.fromEntries(_cima.map(k => [k, cards[k].m.visible ? (_pose[k] || {}).cima || 0 : -1])) };
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position, po = _pose[k] || { aj: 0, sd: 0 };
    const topo = (1.8 - 0.42 * po.aj - 0.3 * po.sd - 0.66 * (po.ch || 0)) * s, rosto = (1.45 - 0.42 * po.aj - 0.3 * po.sd - 0.66 * (po.ch || 0)) * s;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]));
    const yTopo = proj(P.x, P.y + topo, P.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(P.x, P.y + rosto, P.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    for (const [o, oc] of vis) { if (o === k) continue; const om = oc.m, d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), opo = _pose[o] || { aj: 0, sd: 0 }, oQ = om.position;
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oQ.x, oQ.y + (1.8 - 0.42 * opo.aj - 0.3 * opo.sd - 0.66 * (opo.ch || 0)) * os, oQ.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
  }
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position;
    if (P.y < 0.3) for (const o of OBST) if (Math.hypot(P.x - o.x, P.z - o.z) < o.r + 0.15) res.dentro.push(`${k} dentro de ${o.o}`);
    // [054] o casco: quem não está a bordo fica fora da planta do barco (+0,15 m)
    if (!_bordo.has(k)) for (const [i, b] of BARCOS.entries()) { if (!b.B.visible) continue; const l = b.I.worldToLocal(P.clone());
      if (l.x > -4.4 && l.x < 4.6 && Math.abs(l.z) < 1.13 + 0.15 / S_B) res.dentro.push(`${k} dentro do barco ${'AB'[i]}`); }
  }
  // [revisão 054] bancos do barco: quem não está sentado não fica com o cartão dentro de um banco (meia-largura 0,2 + 0,15 m)
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.b || po.sd > 0) continue;
    for (const bx of BANCOS) if (Math.abs(po.lx - bx) < 0.2 + 0.15 / S_B) res.dentro.push(`${k} dentro do banco ${bx}`); }
  // [revisão 054] partícula presa ao rosto (lágrima) acima do topo da cabeça de quem a solta = ERRO (vai em r.caixas, que o audit.mjs conta)
  res.caixas = [];
  // [revisão 054] cascos que o plano exige inteiros (_cascos): os 4 cantos da borda projetados com |x| ≤ 1
  for (const b of _cascos) { if (!b.B.visible) continue; for (const [lx, lz] of [[-4.3, -1.13], [-4.3, 1.13], [4.5, -1.13], [4.5, 1.13]]) { const P = noBarco(b, lx, lz, DECK + 0.55), q = proj(P.x, P.y, P.z);
    if (Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) { res.caixas.push(`casco ${b === BA ? 'A' : 'B'} cortado (${q[0].toFixed(2)}, ${q[1].toFixed(2)})`); break; } } }
  for (const g of GOTAS) { if (!g.visible || !g.userData.k) continue; const T = topoCartao(g.userData.k); if (g.position.y > T.y - 0.05) res.caixas.push(`partícula acima da cabeça de ${g.userData.k} (${g.position.y.toFixed(2)} > ${T.y.toFixed(2)})`); }
  return res;
}
let _semBrilho = false;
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
  _bordo.clear();
  GLOWS.forEach(m => m.visible = false); _gi = 0; GOTAS.forEach(m => m.visible = false); _go = 0;
  SPLASH.forEach(m => m.visible = false); _si = 0; ANEIS.forEach(m => m.visible = false); _ai = 0;
  SALTA.forEach(f => f.visible = false); DISCO.visible = false; SACO.visible = false; CORDA.visible = false; RASGO.visible = false;
  MONTE_A.visible = false; MONTE_B.visible = false;
  BARCOS.forEach(b => { b.B.visible = false; b.P.visible = false; });
  scene.fog.near = 70; scene.fog.far = 300;
  _cascos = []; _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = [];
  TT = t; AMP = 0.04;
  let L, brilhoAgua = 0.7;
  // os barcos encalhados (antes de sair e depois de voltar)
  const encalhados = (pA = true, pB = true, peixes = 0) => { if (pA) poeBarco(BA, ...PA, { praia: 1, peixes }); if (pB) poeBarco(BB, ...PB, { praia: 1, peixes }); };
  // Tiago e João no barco B encalhado, consertando a rede
  const tjPraia = () => { pessoaB('tiago', BB, -0.6, 0, { e: 'tired', blink: B(t, 5), look: 0.4, ...CINTURA, rede: true, redeFundo: 170, lean: 8 }, L); pessoaB('joao', BB, 0.6, 0, { e: 'tired', blink: B(t, 6), look: -0.4, ...CINTURA, rede: true, redeFundo: 170, lean: 8 }, L); };

  if (t < 4.1) {
    // ——— 01 · "tipo assim: Jesus tava na beira do lago de Genesaré": a beira do lago de manhã; Jesus na areia, o lago azul atrás; a câmera sobe e mostra o lago ———
    _cena = '01 beira do lago'; _foco = ['jesus']; _alt = 0.25; _prot = 'jesus';
    L = ambiente(AMB.manha);
    camMove(t, 0, 4.1, [JP[0] + 0.2, 1.45, 4.4], [JP[0] + 0.2, 1.9, 5.6], [JP[0], 1.15, JP[1]], [JP[0], 1.05, JP[1] - 1.5], 42);
    pessoa('jesus', JP[0], JP[1], { e: fala(t, 1.1, 3.4, 'falaFeliz', 'alegre'), blink: B(t, 1), look: t < 2.6 ? -0.3 : 0.3, ...misturaPose(SOLTO, PALMA_D, ease(t, 2.7, 3.1)) }, L);
    multidao(t, L, (k, i) => i > 3 ? { skip: true } : { look: P1[i][0] > 0 ? -0.6 : 0.6, e: 'alegre' });
  } else if (t < 6.5) {
    // ——— 02 · "e tinha uma multidão colada nele": de cima, a multidão em volta dele; em "colada" todos chegam mais perto e Jesus recua até a água ———
    _cena = '02 multidao colada'; _foco = ['jesus']; _alt = 0.15; _prot = 'jesus';
    L = ambiente(AMB.manha);
    camMove(t, 4.1, 6.5, [JP[0], 4.6, 5.2], [JP[0], 4.4, 4.8], [JP[0], 0.9, JP[1] - 0.2], [JP[0], 0.9, JP[1] - 0.3], 46);
    const ap = ease(t, 5.16, 5.75), anda = t > 5.16 && t < 5.75;
    pessoa('jesus', JP[0], JP[1] - 0.35 * ap, { e: ap > 0.3 ? 'surprised' : 'alegre', blink: false, look: 0, lean: -4 * ap, ...misturaPose(SOLTO, PALMAS_S, ap) }, L);
    multidao(t, L, (k, i) => { const [dx, dz] = P1[i], apL = clamp((t - 5.16) / 0.59), f = -0.32 * apL, vx = Math.abs(dx * 0.32) / 0.59;
      return { dx: dx * f, dz: dz * f - 0.15 * apL, e: 'alegre', look: dx > 0 ? -0.6 : 0.6, lean: (dx > 0 ? -1 : 1) * 6 * ap, ...(anda && vx >= 1.2 ? passo(t, 8, i) : {}), ...(i === 2 || i === 7 ? misturaPose(SOLTO, CHAMA, ap) : {}) }; });
  } else if (t < 7.4) {
    // ——— 03 · "e aí ele olha": Jesus de perto vira o olhar para a direita (os barcos) ———
    _cena = '03 olha'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = ambiente(AMB.manha);
    camAt([JP[0] - 0.15, 1.5, JP[1] - 0.35 + 3.0], [JP[0], 1.3, JP[1] - 0.35], 40);
    const o = ease(t, 6.72, 7.0);
    pessoa('jesus', JP[0], JP[1] - 0.35, { e: 'focus', blink: false, look: lerp(0, 0.9, o), lean: -3 * o }, L);
  } else if (t < 9.3) {
    // ——— 04 · "dois barcos parados": os dois barcos encalhados na beira, vazios de peixe; Tiago e João sentados no B, Simão e André na água rasa ———
    _cena = '04 dois barcos';
    L = ambiente(AMB.manha);
    camMove(t, 7.4, 9.3, [-4.4, 3.3, 5.6], [-4.0, 3.2, 5.3], [4.6, 1.3, -2.6], [4.8, 1.3, -2.6], 40);
    encalhados();
    tjPraia();
    pessoa('pedro', 3.9, -2.45, { e: 'tired', blink: B(t, 3), look: 0, ...lavar(t, 0) }, L);
    pessoa('andre', 5.2, -2.6, { e: 'tired', blink: B(t, 4), look: 0, ...lavar(t, 0.4) }, L);
  } else if (t < 11.3) {
    // ——— 05 · "e a galera da pesca lavando as redes": Simão e André de perto, na água rasa, mergulhando a rede e tirando ———
    _cena = '05 lavando'; _foco = ['pedro', 'andre']; _alt = 0.25; _prot = 'pedro';
    L = ambiente(AMB.manha);
    camMove(t, 9.3, 11.3, [4.6, 1.3, 3.3], [4.6, 1.3, 3.1], [4.6, 0.9, -2.5], [4.6, 0.9, -2.5], 42);
    encalhados();
    const lp = lavar(t, 0), la = lavar(t, 0.4);
    pessoa('pedro', 3.9, -2.45, { e: 'tired', blink: B(t, 3), look: 0.2, ...lp }, L);
    pessoa('andre', 5.25, -2.6, { e: 'tired', blink: B(t, 4), look: -0.2, ...la }, L);
    for (const [k, ph, x, z] of [['pedro', 0, 3.9, -2.3], ['andre', 0.4, 5.25, -2.45]]) { const u = ((t / 1.3 + ph + 0.25) % 1); respingo(x, -0.05, z, u / 0.35, 0.5, 6); }
  } else if (t < 13.8) {
    // ——— 06 · "com aquela cara de 'noite inteira e nada'": Simão de perto, cansado; em "nada" deixa a rede pendurar, os ombros caem e balança a cabeça ———
    _cena = '06 noite e nada'; _foco = ['pedro']; _alt = 0.4; _prot = 'pedro';
    L = ambiente(AMB.manha);
    camAt([3.9 + 0.12, 1.4, -2.45 + 3.1], [3.9, 1.22, -2.45], 40);
    encalhados();
    const cai = ease(t, 12.8, 13.25), lp = lavar(t, 0, 1.6, 1 - cai);
    const nega = Math.sin((t - 13.0) * 11) * 9 * ease(t, 13.0, 13.1) * (1 - ease(t, 13.55, 13.75));
    pessoa('pedro', 3.9, -2.45, { e: cai > 0.3 ? 'sad' : 'tired', blink: false, look: 0.1, nega, ...misturaPose(lp, { ...ik(-1, 235, 700), ...ik(1, 365, 700) }, cai), rede: true, redeFundo: 330, lean: lerp(lp.lean, 10, cai), bob: -0.02 * cai }, L);
    pessoa('andre', 5.25, -2.6, { e: 'tired', blink: B(t, 4), look: -0.2, ...lavar(t, 0.4, 1.6) }, L);
  } else if (t < 15.5) {
    // ——— 07 · "ele simplesmente entra no barco": Jesus vem andando pela areia e, em "entra", sobe no barco de Simão (pulo por cima da borda) ———
    _cena = '07 entra'; _foco = ['jesus']; _alt = 0.25; _prot = 'jesus';
    L = ambiente(AMB.manha);
    camAt([-1.45, 1.6, 5.2], [-1.45, 0.95, -2.0], 42);
    encalhados(true, false);
    const k = clamp((t - 13.85) / 0.9), sobe = ease(t, 14.8, 15.3), anda = t > 13.85 && t < 14.75;
    if (t < 14.8) pessoa('jesus', lerp(-2.2, -1.0, k), -1.3, { e: 'alegre', blink: B(t, 1), look: 0.6, ...SOLTO, ...(anda ? passo(t, 8) : {}) }, L);
    else { const W0 = V3(-1.0, 0, -1.3), W1 = noBarco(BA, -1.85, 0); _bordo.add('jesus');
      pessoa('jesus', lerp(W0.x, W1.x, sobe), lerp(W0.z, W1.z, sobe), { e: 'alegre', blink: false, look: 0.6, ...misturaPose(SOLTO, ABRE, Math.sin(sobe * Math.PI)), lean: 6 * Math.sin(sobe * Math.PI) }, L, lerp(0, W1.y, sobe) + Math.sin(sobe * Math.PI) * 0.55); }
  } else if (t < 18.4) {
    // ——— 08 · "de Simão, e pede pra afastar um pouco da margem": 08a Simão, na areia ao lado do barco, olha para Jesus, que mostra a água com a palma;
    //     08b em "afastar" (16,68) Simão põe as mãos na borda, empurra o barco para dentro do lago andando atrás dele e pula para dentro (17,92–18,35) ———
    const b8 = t >= 16.85;
    _cena = b8 ? '08b empurra' : '08a pede'; _foco = ['pedro', 'jesus']; _alt = 0.25; _prot = 'pedro';
    L = ambiente(AMB.manha);
    poeBarco(BB, ...PB, { praia: 1 });
    const k = clamp((t - 16.85) / 1.05), bx = lerp(PA[0], NA[0], k), bz = lerp(PA[1], NA[1], k);   // linear: velocidade constante (o passo nunca fica parado)
    poeBarco(BA, bx, bz, { praia: 1 - clamp(k * 1.6) });
    // [revisão 054] câmera 3/4 por trás de Simão: ele na popa, o barco entre ele e o lago
    if (!b8) camAt([-5.3, 1.6, 4.4], [-2.6, 1.15, -2.7], 42);
    else camMove(t, 16.85, 18.4, [-6.0, 1.85, 2.7], [-5.3, 1.85, 1.7], [-2.0, 1.0, -3.4], [-1.4, 1.0, -3.9], 42);
    pessoaB('jesus', BA, -1.85, 0, { e: fala(t, 16.3, 17.3, 'falaFeliz', 'alegre'), blink: false, look: -0.6, ...misturaPose(SOLTO, PALMA_D, ease(t, 16.32, 16.6) * (1 - ease(t, 17.6, 17.9))) }, L);
    const pula = ease(t, 17.92, 18.35), POPA = -4.75;   // Simão logo atrás da popa (fora da planta do casco)
    if (pula <= 0) { const W = noBarco(BA, POPA, 0, 0), x = W.x, z = W.z, anda = t > 16.85 && t < 17.9;
      const mao = ease(t, 16.68, 16.85), B1 = noBarco(BA, -3.4, -0.9, DECK + 0.3), B2 = noBarco(BA, -3.4, 0.9, DECK + 0.3);
      pessoa('pedro', x, z, { e: 'focus', look: 0.6 }, L, -0.12);   // posiciona o cartão antes de medir as mãos
      const pc = proj(bx, 0.5, bz)[0] - proj(x, 0.5, z)[0], sg = pc >= 0 ? 1 : -1;   // inclina NA DIREÇÃO do barco na tela
      const [u1, v1] = paraCartao('pedro', B1), [u2, v2] = paraCartao('pedro', B2), A = u1 < u2 ? [u1, v1, u2, v2] : [u2, v2, u1, v1];
      pessoa('pedro', x, z, { e: t < 15.6 ? 'tired' : mao > 0 ? 'focus' : 'surprised', blink: false, look: 0.6 * sg, lean: 17 * mao * sg, ...misturaPose(SOLTO, { ...ik(-1, A[0], A[1]), ...ik(1, A[2], A[3]) }, mao), ...(anda ? passo(t, 8) : {}) }, L, -0.12); }
    else { const W0 = noBarco(BA, POPA, 0, 0), W1 = noBarco(BA, -3.0, 0); _bordo.add('pedro');
      pessoa('pedro', lerp(W0.x, W1.x, pula), lerp(W0.z, W1.z, pula), { e: 'focus', blink: false, look: 0.6, ...misturaPose(SOLTO, ABRE, Math.sin(pula * Math.PI)) }, L, lerp(-0.12, W1.y, pula) + Math.sin(pula * Math.PI) * 0.6); }
  } else if (t < 20.55) {
    // ——— 09 · "senta ali mesmo e começa a falar": do lago, olhando para a praia: Jesus senta no banco do barco; em "falar" fala com a palma aberta; a multidão na areia lá atrás ———
    _cena = '09 senta fala'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = ambiente(AMB.manha);
    poeBarco(BA, ...NB);
    const sd = Math.max(0.02, ease(t, 18.4, 18.95)), J = noBarco(BA, lerp(-1.85, -1.4, sd), 0);
    camMove(t, 18.4, 20.55, [J.x + 0.1, J.y + 1.35, J.z - 3.5], [J.x + 0.1, J.y + 1.3, J.z - 3.3], [J.x, J.y + 1.2, J.z], [J.x, J.y + 1.15, J.z], 40);
    pessoaB('jesus', BA, lerp(-1.85, -1.4, sd), 0, { e: fala(t, 19.84, 20.5, 'falaFeliz', 'alegre'), blink: false, look: 0, sentado: sd, ...misturaPose(SOLTO, PALMA_E, ease(t, 19.84, 20.2)) }, L);
    pessoaB('pedro', BA, 0.6, 0, { e: 'focus', blink: B(t, 3), look: -0.6 }, L);
    pessoaB('andre', BA, 2.4, 0, { e: 'focus', blink: B(t, 4), look: -0.6 }, L);
    multidao(t, L, () => ({ look: 0 }));
  } else if (t < 23.8) {
    // ——— 10 · "e todo mundo na praia, quietinho, ouvindo": o que Jesus vê do barco — a multidão sentada na areia, olhando para ele; em "quietinho" alguém faz "psiu"; em "ouvindo" outro põe a mão na orelha ———
    _cena = '10 praia ouvindo';
    L = ambiente(AMB.manha);
    camMove(t, 20.55, 23.8, [1.3, 1.75, -5.0], [1.3, 1.7, -4.5], [1.3, 0.75, 0.8], [1.3, 0.75, 0.8], 44);
    poeBarco(BB, ...PB, { praia: 1 });
    multidao(t, L, (k, i) => ({ e: 'calmo', look: 0, blink: B(t, i + 40), ...(i === 4 ? { silencio: ease(t, 22.16, 22.4) > 0.5, e: 'calmo' } : {}), ...(i === 6 && t > 22.72 ? { orelha: true } : {}) }));
  } else if (t < 26.4) {
    // ——— 11 · "quando termina, ele vira pra Simão e manda:": Jesus termina, levanta e vira para Simão; em "manda" estende a mão para ele ———
    _cena = '11 vira manda'; _foco = ['jesus', 'pedro']; _alt = 0.25; _prot = 'jesus';
    L = ambiente(AMB.manha);
    poeBarco(BA, ...NB);
    const J = noBarco(BA, -1.65, 0), Pd = noBarco(BA, 0.6, 0), cx = (J.x + Pd.x) / 2;
    camMove(t, 23.8, 26.4, [cx, J.y + 1.7, J.z - 7.5], [cx, J.y + 1.7, J.z - 7.3], [cx, J.y + 1.3, J.z], [cx, J.y + 1.3, J.z], 40);
    const lev = ease(t, 24.92, 25.45), vira = ease(t, 24.92, 25.2);
    pessoaB('jesus', BA, lerp(-1.4, -1.85, lev), 0, { e: t < 24.1 ? fala(t, 23.8, 24.1, 'falaFeliz', 'alegre') : 'calmo', blink: false, look: lerp(0, 0.8, vira), sentado: lev >= 1 ? 0 : Math.max(0.02, 1 - lev), ...misturaPose(SOLTO, PALMA_E, ease(t, 26.04, 26.35)) }, L);
    pessoaB('pedro', BA, 0.6, 0, { e: 'focus', blink: false, look: lerp(0, -0.7, vira) }, L);
    pessoaB('andre', BA, 2.4, 0, { e: 'focus', blink: B(t, 4), look: -0.6 }, L);
  } else if (t < 28.9) {
    // ——— 12 · "vai pra parte funda e joga as redes": Jesus de perto, de lado (o lago aberto à direita da tela); em "funda" aponta para lá; em "joga" faz o gesto de lançar ———
    _cena = '12 funda joga'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = ambiente(AMB.manha);
    poeBarco(BA, ...NB);
    const J = noBarco(BA, -1.85, 0);
    camAt([J.x + 3.2, J.y + 1.4, J.z + 0.25], [J.x, J.y + 1.25, J.z - 0.15], 40);
    const ap = ease(t, 27.0, 27.3), jg = ease(t, 27.68, 28.1);
    const lanca = { ...ik(-1, 150 + 360 * jg, 600 - 120 * jg), ...ik(1, 300 + 220 * jg, 620 - 150 * jg), palmas: jg > 0.5 };
    pessoaB('jesus', BA, -1.85, 0, { e: fala(t, 26.45, 28.8, 'falaFirme', 'firme'), blink: false, look: 0.7, ...misturaPose(misturaPose(SOLTO, APONTA_D, ap), lanca, jg) }, L);
  } else if (t < 31.0) {
    // ——— 13 · "e Simão solta tipo: 'mestre,'": Simão de perto (olhando para Jesus, à direita da tela), cansado; em "mestre" a mão no peito ———
    _cena = '13 mestre'; _foco = ['pedro']; _alt = 0.4; _prot = 'pedro';
    L = ambiente(AMB.manha);
    poeBarco(BA, ...NB);
    const Pd = noBarco(BA, 0.6, 0);
    camMove(t, 28.9, 31.0, [Pd.x - 0.1, Pd.y + 1.4, Pd.z - 3.1], [Pd.x - 0.1, Pd.y + 1.4, Pd.z - 2.95], [Pd.x, Pd.y + 1.25, Pd.z], [Pd.x, Pd.y + 1.25, Pd.z], 40);
    pessoaB('pedro', BA, 0.6, 0, { e: fala(t, 30.28, 31.0, 'falaTriste', 'sad'), blink: false, look: -0.8, ...misturaPose(SOLTO, PEITO_E, ease(t, 30.28, 30.6)) }, L);
  } else if (t < 33.7) {
    // ——— 14 · "a gente ralou a noite toda e deu zero…": Simão mostra a rede vazia (a malha sem nada) e, em "zero", balança a cabeça ———
    _cena = '14 rede vazia'; _foco = ['pedro']; _alt = 0.4; _prot = 'pedro';
    L = ambiente(AMB.manha);
    poeBarco(BA, ...NB);
    const Pd = noBarco(BA, 0.6, 0);
    camMove(t, 31.0, 33.7, [Pd.x + 0.2, Pd.y + 1.3, Pd.z - 3.4], [Pd.x + 0.2, Pd.y + 1.3, Pd.z - 3.2], [Pd.x + 0.1, Pd.y + 1.15, Pd.z], [Pd.x + 0.1, Pd.y + 1.15, Pd.z], 40);
    const er = ease(t, 31.1, 31.6), nega = Math.sin((t - 32.88) * 11) * 10 * ease(t, 32.88, 33.0) * (1 - ease(t, 33.45, 33.65));
    pessoaB('pedro', BA, 0.6, 0, { e: fala(t, 31.09, 33.6, 'falaTriste', 'sad'), blink: false, look: -0.5, nega, ...misturaPose(CINTURA, { ...ik(-1, 175, 470), ...ik(1, 425, 470) }, er), rede: true, redeFundo: lerp(170, 300, er) }, L);
  } else if (t < 34.9) {
    // ——— 15 · "mas tá, pela tua palavra": Simão e André remando para o fundo; a praia fica para trás (câmera fixa, o barco atravessa) ———
    _cena = '15 remando'; _foco = ['pedro']; _alt = 0.15; _prot = 'pedro';
    L = ambiente(AMB.dia);
    const k = clamp((t - 33.7) / 1.2), bx = lerp(-1.2, -3.0, k), bz = -12;
    poeBarco(BA, bx, bz);
    camAt([-2.0, 2.0, bz - 10.5], [-2.0, 0.9, bz], 42);
    pessoaB('jesus', BA, -1.4, 0, { e: 'calmo', blink: false, look: 0.6, sentado: 1 }, L);
    pessoaB('pedro', BA, 0.6, 0, { e: 'focus', blink: false, look: -0.4, ...remar(t, 0, 0.9) }, L);
    pessoaB('andre', BA, 2.4, 0, { e: 'focus', blink: false, look: -0.4, ...remar(t, 0.1, 0.9) }, L);
    for (let i = 0; i < 3; i++) respingo(bx + 1.5 * S_B, onda(bx, bz - 1.2), bz - 1.2, ((t / 0.9 + i / 3) % 1) / 0.5, 0.6, 5);
  } else if (t < 36.2) {
    // ——— 16 · "eu vou": na parte funda, Simão prepara o corpo e lança a rede: ela voa abrindo e pousa na água ———
    _cena = '16 lanca rede'; _foco = ['pedro']; _alt = 0.25; _prot = 'pedro';
    L = ambiente(AMB.dia);
    poeBarco(BA, ...DA);
    const Pd = noBarco(BA, 2.2, -0.2);
    camAt([Pd.x + 1.1, Pd.y + 2.3, Pd.z - 9.0], [Pd.x + 1.1, Pd.y + 0.7, Pd.z - 0.6], 36);
    const prep = ease(t, 34.95, 35.38), solta = 35.4, voo = clamp((t - solta) / 0.55);
    pessoaB('jesus', BA, -2.4, 0, { e: 'calmo', blink: false, look: 0.6 }, L);
    if (t < solta) pessoaB('pedro', BA, 2.2, -0.2, { e: 'focus', blink: false, look: 0.5, lean: -10 * prep, ...misturaPose(CINTURA, { ...ik(-1, 380, 520), ...ik(1, 470, 560) }, prep), rede: true, redeFundo: lerp(200, 140, prep) }, L);
    else pessoaB('pedro', BA, 2.2, -0.2, { e: 'focus', blink: false, look: 0.8, lean: lerp(8, 0, ease(t, 35.7, 36.1)), ...misturaPose({ ...ik(-1, 120, 480), ...ik(1, 150, 520) }, SOLTO, ease(t, 35.75, 36.15)) }, L);
    const C = V3(Pd.x + 0.3, 0, Pd.z - 2.1);   // [revisão 054] o mesmo C da 17 e da 18
    if (t >= solta) { const P0 = doCartao('pedro', 150, 500); DISCO.visible = true;
      const x = lerp(P0.x, C.x, voo), z = lerp(P0.z, C.z, voo), y = lerp(P0.y, onda(C.x, C.z) + 0.02, voo) + Math.sin(voo * Math.PI) * 0.7;
      DISCO.position.set(x, y, z); DISCO.scale.setScalar(lerp(0.25, 1.05, sm(voo))); DISCO.rotation.set(0, voo * 0.8, 0);
      if (voo >= 1) { respingo(C.x, onda(C.x, C.z), C.z, (t - solta - 0.55) / 0.5, 1.0, 12); anel(C.x, C.z, (t - solta - 0.55) / 0.7, 1.4); } }
  } else if (t < 37.3) {
    // ——— 17 · "não, para:": a rede boia, parada, na frente do barco; Simão e André debruçados na borda, esperando ———
    _cena = '17 espera'; _foco = ['pedro', 'andre']; _alt = 0.25; _prot = 'pedro';
    L = ambiente(AMB.dia);
    poeBarco(BA, ...DA);
    const Pd = noBarco(BA, 2.2, -0.2), C = V3(Pd.x + 0.3, 0, Pd.z - 2.1);
    camAt([Pd.x - 0.3, Pd.y + 2.4, Pd.z - 9.0], [Pd.x - 0.3, Pd.y + 0.75, (Pd.z + C.z) / 2], 36);
    DISCO.visible = true; DISCO.position.set(C.x, onda(C.x, C.z) + 0.02, C.z); DISCO.scale.setScalar(1.05); DISCO.rotation.set(0, 0.8 + 0.05 * Math.sin(t * 2), 0);
    pessoaB('pedro', BA, 2.2, -0.2, { e: 'focus', blink: false, look: 0.3, lean: 8, ...ik(-1, 220, 640), ...ik(1, 380, 640) }, L);
    pessoaB('andre', BA, 0.9, -0.1, { e: 'focus', blink: B(t, 4), look: 0.6, lean: 8, ...ik(-1, 220, 640), ...ik(1, 380, 640) }, L);
    const tre = ease(t, 36.9, 37.3); for (let i = 0; i < 3; i++) anel(C.x + (i - 1) * 0.5, C.z + 0.2 * i, ((t - 36.95 - i * 0.12) / 0.5), 0.5 * tre);
  } else if (t < 40.4) {
    // ——— 18a · "vem peixe de um jeito que as redes": o saco da rede sobe cheio de peixes na frente do barco, peixes saltando; Simão e André puxam a corda ———
    // ——— 18b · "começam a rasgar" (39,68): plano próprio, baixo e perto, o saco no centro; os fios grossos arrebentam, o buraco abre e os peixes escapam por ele ———
    const b18 = t >= 39.4;
    _cena = b18 ? '18b rasgar' : '18a peixe'; _foco = ['pedro', 'andre']; _alt = b18 ? 0.2 : 0.25; _prot = 'pedro';
    L = ambiente(AMB.dia);
    AMP = 0.06;
    poeBarco(BA, ...DA, { pitch: -0.03 * ease(t, 37.7, 38.5) });
    const Pd = noBarco(BA, 2.2, -0.2), C = V3(Pd.x + 0.3, 0, Pd.z - 2.1);
    if (!b18) camAt([Pd.x - 0.3, 1.25, Pd.z - 9.6], [Pd.x - 0.3, 1.1, (Pd.z + C.z) / 2], 36);
    else camAt([C.x - 0.3, 1.0, C.z - 5.3], [C.x - 0.3, 0.95, C.z + 1.0], 40);
    const ench = ease(t, 37.5, 39.0), rasga = ease(t, 39.68, 40.0);
    SACO.visible = true; SACO.position.set(C.x, onda(C.x, C.z) - 0.05, C.z); SACO.scale.set(0.85 + 0.15 * ench, 0.15 + 0.6 * ench, 0.85 + 0.15 * ench); SACO.rotation.set(0, 0, 0.04 * Math.sin(t * 5));
    SACO_IN.visible = ench > 0.05;
    // o rasgo, na frente do saco (lado da câmera): o buraco escuro cresce e os fios (0,04 m) se abrem para os lados, à frente do domo (z -1,0)
    if (rasga > 0) { RASGO.visible = true; BURACO.position.set(0, 0.42, -0.93); BURACO.scale.set(0.04 + 0.2 * rasga, 0.04 + 0.22 * rasga, 1);
      FIOS.forEach((f, i) => { const sd = i % 2 ? 1 : -1, r = 0.06 + 0.34 * rasga; f.position.set(sd * r, 0.42 + (Math.floor(i / 2) - 1) * 0.16, -1.0); f.rotation.set(0, 0, sd * (0.3 + 1.0 * rasga)); }); }
    // peixes escapando pelo buraco: saem de frente para a câmera, quase deitados, e caem na água
    for (let i = 0; i < 6; i++) { const a = t - 39.8 - i * 0.09; if (a < 0 || a > 0.6) continue; const f = SALTA[6 + i], u = a / 0.6, x = C.x + (i - 2.5) * 0.12 * (1 + u), z = C.z - 0.95 - 0.9 * u;
      f.visible = true; f.position.set(x, onda(x, z) + 0.32 * SACO.scale.y / 0.75 + Math.sin(u * Math.PI) * 0.3 - 0.35 * u, z); f.rotation.set(0, 0, 0.5 * (u - 0.5)); f.scale.setScalar(0.42); /* de perfil para a câmera (que olha em +z), quase deitado */ if (u > 0.85) respingo(x, onda(x, z), z, (u - 0.85) / 0.15, 0.4, 4); }
    saltos(t, C, 37.68, 39.7);
    const A1 = noBarco(BA, 2.6, -1.05, DECK + 0.55); corda(A1, V3(C.x - 0.4, onda(C.x, C.z) + 0.4 * ench + 0.05, C.z + 0.6));
    const puxa = Math.sin((t - 37.6) * 2 * Math.PI / 0.9) * ench;
    for (const [k, lx, lz] of [['pedro', 2.2, -0.2], ['andre', 0.9, -0.1]]) { const H1 = noBarco(BA, lx + 0.5, -1.0, DECK + 0.6);
      pessoaB(k, BA, lx, lz, { e: 'surprised', look: 0.3 }, L);   // posiciona o cartão antes de medir a mão
      const [u, v] = paraCartao(k, H1); pessoaB(k, BA, lx, lz, { e: rasga > 0.3 ? 'choque' : 'surprised', blink: false, look: 0.3, lean: -8 - 6 * puxa, ...ik(-1, u - 40, v + 10), ...ik(1, u + 10, v) }, L); }
  } else if (t < 41.4) {
    // ——— 19 · "eles chamam o outro barco": Simão, de perto, acena com os dois braços bem abertos e grita para o outro barco (à direita da tela) ———
    _cena = '19 chamam'; _foco = ['pedro']; _alt = 0.4; _prot = 'pedro';
    L = ambiente(AMB.dia);
    poeBarco(BA, ...DA, { pitch: -0.03 });
    const Pd = noBarco(BA, 2.2, -0.2);
    camAt([Pd.x - 0.1, Pd.y + 1.45, Pd.z - 4.3], [Pd.x - 0.1, Pd.y + 1.35, Pd.z], 42);
    const w = Math.sin((t - 40.5) * 2 * Math.PI * 1.6), ab = ease(t, 40.45, 40.7);
    pessoaB('pedro', BA, 2.2, -0.2, { e: 'choque', blink: false, look: -0.8, armL: lerp(0.3, 2.3 + 0.45 * w, ab), bendL: -0.2, armR: lerp(0.3, 2.3 - 0.45 * w, ab), bendR: -0.2 }, L);
  } else if (t < 42.4) {
    // ——— 20 · "correndo": o barco de Tiago e João vem remando depressa na direção deles (câmera fixa), espuma na proa ———
    _cena = '20 correndo'; _foco = ['tiago', 'joao']; _alt = 0.22; _prot = 'tiago';
    L = ambiente(AMB.dia);
    const k = clamp((t - 41.4) / 1.0), bx = DB[0] + 1.0 * (1 - k), bz = DB[1] + 2.5 * (1 - k);
    poeBarco(BB, bx, bz, { pitch: 0.04 });
    camAt([DB[0] + 1.05, 1.9, DB[1] - 8.6], [DB[0] + 0.65, 0.9, DB[1] + 2.0], 38);
    pessoaB('tiago', BB, -0.6, 0, { e: 'surprised', blink: false, look: 0.3, ...remar(t, 0, 0.55) }, L);
    pessoaB('joao', BB, 1.3, 0, { e: 'surprised', blink: false, look: 0.3, ...remar(t, 0.5, 0.55) }, L);
    const proa = noBarco(BB, 4.2, 0, 0.0); for (let i = 0; i < 3; i++) respingo(proa.x, onda(proa.x, proa.z), proa.z - 0.6, ((t / 0.5 + i / 3) % 1) / 0.6, 0.8, 6);
  } else if (t < 45.4) {
    // ——— 21 · "e os dois ficam tão cheios que quase afundam": de cima, os dois barcos lado a lado; os montes de peixe sobem em "cheios"; em "afundam" os dois descem até a água quase entrar pela borda ———
    _cena = '21 quase afundam'; _foco = ['pedro', 'tiago', 'joao']; _alt = 0; _prot = 'pedro';
    L = ambiente(AMB.dia);
    const pe = ease(t, 43.0, 44.1), af = ease(t, 44.2, 44.95), bal = 1 + 2 * af;
    poeBarco(BA, ...DA, { peixes: pe, afunda: 0.5 * af, balanco: bal, roll: 0.03 * Math.sin(t * 3.1) * af });
    poeBarco(BB, ...DB, { peixes: pe, afunda: 0.5 * af, balanco: bal, roll: 0.03 * Math.sin(t * 2.7 + 1) * af });
    camMove(t, 42.4, 45.4, [10.0, 9.6, -29.0], [9.8, 9.5, -28.8], [-5.0, 0.3, -22.6], [-5.0, 0.3, -22.6], 48);   // [revisão 054] os dois cascos inteiros
    _cascos = [BA, BB];
    const e = af > 0.2 ? 'medo' : pe > 0.3 ? 'surprised' : 'focus';
    pessoaB('jesus', BA, -2.4, 0, { e: 'calmo', blink: false, look: 0.5 }, L);
    pessoaB('pedro', BA, 2.2, -0.2, { e, blink: false, look: -0.5, ...misturaPose(SOLTO, PALMAS_S, af) }, L);
    pessoaB('andre', BA, 0.4, 0, { e, blink: false, look: 0.5, ...misturaPose(SOLTO, PALMAS_S, af) }, L);
    pessoaB('tiago', BB, -0.6, 0, { e, blink: false, look: 0.6, ...misturaPose(SOLTO, PALMAS_S, af) }, L);
    pessoaB('joao', BB, 1.3, 0, { e, blink: false, look: 0.6, ...misturaPose(SOLTO, PALMAS_S, af) }, L);
    if (af > 0) for (const b of [BA, BB]) for (const lx of [-2.5, 0, 2.5]) { const P = noBarco(b, lx, -1.1, DECK + 0.5); respingo(P.x, P.y, P.z - 0.1, ((t - 44.3 + lx * 0.07) % 0.7) / 0.7, 0.6, 4); }
  } else if (t < 46.8) {
    // ——— 22 · "Simão fica em choque": Simão de perto, olhos arregalados, as mãos abertas recuando ———
    _cena = '22 choque'; _foco = ['pedro']; _alt = 0.4; _prot = 'pedro';
    L = ambiente(AMB.dia);
    poeBarco(BA, ...DA, { peixes: 1, afunda: 0.3 });
    const Pd = noBarco(BA, 2.2, -0.2);
    camMove(t, 45.4, 46.8, [Pd.x - 0.1, 1.35, Pd.z - 2.9], [Pd.x - 0.1, 1.35, Pd.z - 2.65], [Pd.x, 1.15, Pd.z], [Pd.x, 1.15, Pd.z], 40);
    const c = ease(t, 45.9, 46.25);
    pessoaB('pedro', BA, 2.2, -0.2, { e: 'choque', blink: false, look: -0.6, lean: 6 * c, ...misturaPose(SOLTO, PALMAS_S, c) }, L);
  } else if (t < 50.8) {
    // ——— 23/24 · "cai de joelhos e solta: 'se afasta de mim, porque eu sou pecador'": de cima, no barco: Simão desce de joelhos diante de Jesus (46,80–47,30);
    //     em "afasta" a palma em pé à frente do peito; em "eu sou" a mão no peito e a cabeça baixa; lágrimas em "pecador" ———
    const fase2 = t >= 48.3;
    _cena = fase2 ? '24 sou pecador' : '23 cai de joelhos'; _foco = ['pedro', 'jesus']; _alt = 0.2; _prot = 'pedro';
    L = ambiente(AMB.dia);
    poeBarco(BA, ...DA, { peixes: 1, afunda: 0.3 });
    const J = noBarco(BA, -2.5, 0), Pd = noBarco(BA, -0.95, -0.25), cx = (J.x + Pd.x) / 2;
    if (!fase2) camMove(t, 46.8, 48.3, [cx, J.y + 4.6, J.z - 4.4], [cx, J.y + 4.5, J.z - 4.2], [cx, J.y + 0.95, J.z], [cx, J.y + 0.9, J.z], 42);
    else camMove(t, 48.3, 50.8, [cx, J.y + 2.9, J.z - 5.4], [cx, J.y + 2.85, J.z - 5.25], [cx, J.y + 0.95, J.z], [cx, J.y + 0.95, J.z], 40);
    const aj = ease(t, 46.8, 47.3), afasta = ease(t, 48.56, 48.85), peito = ease(t, 49.6, 49.9);
    pessoaB('jesus', BA, -2.5, 0, { e: 'calmo', blink: false, look: 0.6 }, L);
    const poseP = fase2 ? misturaPose(misturaPose(MAOS, PARA_E, afasta), PEITO_E, peito) : misturaPose(SOLTO, MAOS, ease(t, 47.1, 47.5));
    pessoaB('pedro', BA, -0.95, -0.25, { e: fase2 ? fala(t, 48.35, 50.7, 'falaTriste', 'sad') : 'choque', blink: false, look: -0.8, ajoelhado: aj, lean: 10 * aj + 6 * peito, ...poseP }, L);
    if (fase2) lagrimas(t, 'pedro', [49.95, 50.2], Pd.y + 0.05);
  } else if (t < 53.0) {
    // ——— 25 · "dá pra sentir o silêncio pesado": os dois barcos cheios, parados; ninguém se mexe; a luz esfria um pouco, devagar ———
    _cena = '25 silencio';
    L = ambiente(AMB.dia, AMB.pesado, ease(t, 51.0, 52.6));
    AMP = 0.025; brilhoAgua = 0.4;
    poeBarco(BA, ...DA, { peixes: 1, afunda: 0.3 }); poeBarco(BB, ...DB, { peixes: 1, afunda: 0.3 });
    camMove(t, 50.8, 53.0, [6.0, 3.8, -27.6], [5.4, 3.7, -27.3], [-5.0, 0.6, -22.4], [-5.0, 0.6, -22.4], 42);
    pessoaB('jesus', BA, -2.5, 0, { e: 'calmo', blink: false, look: 0.6 }, L);
    pessoaB('pedro', BA, -0.95, -0.25, { e: 'sad', blink: false, look: -0.8, ajoelhado: 1, lean: 16, ...PEITO_E }, L);
    pessoaB('andre', BA, 0.6, 0, { e: 'surprised', blink: false, look: 0.6 }, L);
    pessoaB('tiago', BB, -0.6, 0, { e: 'surprised', blink: false, look: 0.6 }, L);
    pessoaB('joao', BB, 1.3, 0, { e: 'surprised', blink: false, look: 0.6 }, L);
  } else if (t < 55.4) {
    // ——— 26 · "e o coração batendo em todo mundo": André de perto, a mão no peito; atrás do peito, uma luz quente que pulsa devagar ———
    _cena = '26 coracao'; _foco = ['andre']; _alt = 0.4; _prot = 'andre';
    L = ambiente(AMB.pesado);
    AMP = 0.025; brilhoAgua = 0.4;
    poeBarco(BA, ...DA, { peixes: 1, afunda: 0.3 });
    const A = noBarco(BA, 0.6, 0);
    camMove(t, 53.0, 55.4, [A.x - 0.1, A.y + 1.2, A.z - 3.0], [A.x - 0.1, A.y + 1.2, A.z - 2.8], [A.x, A.y + 1.0, A.z], [A.x, A.y + 1.0, A.z], 40);
    const m = ease(t, 53.12, 53.5);
    pessoaB('andre', BA, 0.6, 0, { e: 'surprised', blink: false, look: 0.5, ...misturaPose(SOLTO, PEITO_E, m) }, L);
    coracao(t, 'andre', ease(t, 53.5, 53.9), 53.56);
  } else if (t < 57.0) {
    // ——— 27 · "inclusive Tiago e João": os dois no outro barco, de perto, a mão no peito, o coração pulsando ———
    _cena = '27 tiago joao'; _foco = ['tiago', 'joao']; _alt = 0.3; _prot = 'tiago';
    L = ambiente(AMB.pesado);
    AMP = 0.025; brilhoAgua = 0.4;
    poeBarco(BB, ...DB, { peixes: 1, afunda: 0.3 });
    const T = noBarco(BB, -0.6, 0), Jo = noBarco(BB, 0.6, 0), cx = (T.x + Jo.x) / 2;
    camMove(t, 55.4, 57.0, [cx, T.y + 1.2, T.z - 4.9], [cx, T.y + 1.2, T.z - 4.7], [cx, T.y + 0.95, T.z], [cx, T.y + 0.95, T.z], 40);
    pessoaB('tiago', BB, -0.6, 0, { e: 'surprised', blink: false, look: 0.3, ...misturaPose(SOLTO, PEITO_E, ease(t, 55.76, 56.0)) }, L);
    pessoaB('joao', BB, 0.6, 0, { e: 'surprised', blink: false, look: -0.3, ...misturaPose(SOLTO, PEITO_E, ease(t, 56.16, 56.4)) }, L);
    coracao(t, 'tiago', 1, 55.5); coracao(t, 'joao', ease(t, 56.2, 56.5), 55.8);
  } else if (t < 59.0) {
    // ——— 28 · "aí Jesus só olha e diz": Jesus de perto; em "olha" baixa o olhar para Simão (à esquerda da tela), sereno ———
    _cena = '28 jesus olha'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = ambiente(AMB.pesado, AMB.dia, ease(t, 57.3, 58.6));
    poeBarco(BA, ...DA, { peixes: 1, afunda: 0.3 });
    const J = noBarco(BA, -2.5, 0);
    camMove(t, 57.0, 59.0, [J.x + 0.1, J.y + 1.4, J.z - 3.0], [J.x + 0.1, J.y + 1.4, J.z - 2.8], [J.x, J.y + 1.2, J.z], [J.x, J.y + 1.2, J.z], 40);
    const o = ease(t, 57.92, 58.2);
    pessoaB('jesus', BA, -2.5, 0, { e: fala(t, 58.32, 58.9, 'falaCalmo', 'calmo'), blink: false, look: lerp(0, -0.8, o), lean: 5 * o }, L);
  } else if (t < 61.3) {
    // ——— 29/30 · "'não tenha medo…' agora você": de cima em 3/4: Jesus põe a mão no ombro de Simão, que olha para ele; em "agora" Simão se levanta, ajudado ———
    _cena = '29-30 medo levanta';   // [revisão 054] um movimento contínuo (sem jump cut)
    _foco = ['pedro', 'jesus']; _alt = 0.25; _prot = 'pedro';
    L = ambiente(AMB.dia);
    poeBarco(BA, ...DA, { peixes: 1, afunda: 0.3 });
    const J = noBarco(BA, -1.85, -0.45), Pd = noBarco(BA, -0.95, -0.25), cx = (J.x + Pd.x) / 2;
    camMove(t, 59.0, 61.3, [cx, J.y + 2.6, J.z - 5.0], [cx, J.y + 1.8, J.z - 4.9], [cx, J.y + 0.95, J.z], [cx, J.y + 1.15, J.z], 42);
    const lev = ease(t, 60.5, 61.15), aj = 1 - lev;
    pessoaB('pedro', BA, -0.95, -0.25, { e: lev > 0.3 ? 'surprised' : 'sad', blink: false, look: -0.8, cima: 0.5 * aj, ajoelhado: aj, lean: lerp(8, 0, lev), ...misturaPose(PEITO_E, SOLTO, lev) }, L);
    // a mão de Jesus no ombro de Simão (cartão de Jesus 0,05 m à frente, lição 042; alvo abaixo da barba)
    pessoaB('jesus', BA, -1.85, -0.45, { e: 'calmo', blink: false, look: -0.7 }, L);
    const Om = poseCartao('pedro', 360, 540),   // [revisão 054] o ombro de verdade (ajoelhado e lean incluídos), abaixo da barba
          [u, v] = paraCartao('jesus', Om), m = ease(t, 59.1, 59.45);
    pessoaB('jesus', BA, -1.85, -0.45, { e: fala(t, 59.08, 60.3, 'falaCalmo', 'calmo'), blink: false, look: -0.7, lean: lerp(0, 6, aj) * m, ...misturaPose(SOLTO, { armR: 0.3, bendR: -0.3, ...ik(-1, u, v) }, m) }, L);
  } else if (t < 62.85) {
    // ——— 31 · "vai pescar gente": Jesus e Simão de pé, a praia com a multidão lá atrás; em "pescar" Jesus mostra a multidão com a palma aberta; em "gente" Simão olha para lá ———
    _cena = '31 pescar gente'; _foco = ['jesus', 'pedro']; _alt = 0.2; _prot = 'jesus';
    L = ambiente(AMB.dia);
    poeBarco(BA, ...DA, { peixes: 1, afunda: 0.3 });
    const J = noBarco(BA, -2.45, -0.45), Pd = noBarco(BA, -0.95, -0.25), cx = (J.x + Pd.x) / 2;
    camMove(t, 61.3, 62.85, [cx - 0.15, J.y + 1.3, J.z - 6.6], [cx - 0.15, J.y + 1.35, J.z - 6.4], [cx + 0.7, J.y + 1.15, J.z + 8], [cx + 0.7, J.y + 1.15, J.z + 8], 40);
    const ap = ease(t, 61.36, 61.75), olha = ease(t, 61.92, 62.2);
    pessoaB('jesus', BA, -2.45, -0.45, { e: fala(t, 61.3, 62.7, 'falaFeliz', 'alegre'), blink: false, look: -0.6, ...misturaPose(SOLTO, { ...ik(-1, 20, 380), dedoE: true }, ap) }, L);
    pessoaB('pedro', BA, -0.95, -0.25, { e: olha > 0.5 ? 'alegre' : 'surprised', blink: false, look: lerp(-0.7, 0.2, olha), cima: 0.3 * olha }, L);
    multidao(t, L, (k, i) => ({ e: 'alegre', ...(i % 3 === 0 && t > 61.9 ? { ...ik(1, 470, 380 + 40 * Math.sin(t * 9 + i)), armL: 0.3, bendL: -0.3 } : {}) }));
  } else if (t < 64.1) {
    // ——— 32 · "e o mais doido é que": Simão e André de perto; o rosto de Simão muda de espanto para decisão: um aceno de cabeça e um sorriso ———
    _cena = '32 mais doido'; _foco = ['pedro', 'andre']; _alt = 0.3; _prot = 'pedro';
    L = ambiente(AMB.dia);
    poeBarco(BA, ...DA, { peixes: 1, afunda: 0.3 });
    const Pd = noBarco(BA, -0.95, -0.25), A = noBarco(BA, 0.1, -0.1), cx = (A.x + Pd.x) / 2;
    camMove(t, 62.85, 64.1, [cx, Pd.y + 1.25, Pd.z - 5.2], [cx, Pd.y + 1.25, Pd.z - 5.0], [cx, Pd.y + 1.0, Pd.z], [cx, Pd.y + 1.0, Pd.z], 40);
    const d = ease(t, 63.3, 63.6);
    pessoaB('pedro', BA, -0.95, -0.25, { e: d > 0.5 ? 'corajoso' : 'surprised', blink: false, look: lerp(-0.6, 0.6, d), lean: 4 * Math.sin(clamp((t - 63.6) / 0.35) * Math.PI) }, L);
    pessoaB('andre', BA, 0.1, -0.1, { e: d > 0.5 ? 'alegre' : 'surprised', blink: false, look: -0.6 }, L);
  } else if (t < 65.2) {
    // ——— 33 · "eles voltam pra terra": da praia, os dois barcos chegam e encostam na areia em "terra" (câmera fixa) ———
    _cena = '33 voltam terra'; _foco = ['pedro', 'jesus']; _alt = 0; _prot = 'pedro';
    L = ambiente(AMB.dia);
    camAt([-4, 3.2, 11], [4.5, 0.6, -5], 50);
    const k = ease(t, 64.1, 64.9), enc = ease(t, 64.78, 65.0);
    poeBarco(BA, lerp(1.0, PA[0], k), lerp(-9, PA[1], k), { peixes: 1, afunda: 0.3 * (1 - enc), praia: enc });
    poeBarco(BB, lerp(10.5, PB[0], k), lerp(-9.5, PB[1], k), { peixes: 1, afunda: 0.3 * (1 - enc), praia: enc });
    // [revisão 054] a mesma ordem do plano 34: André à esquerda, Simão no meio, Jesus à direita (na proa)
    pessoaB('andre', BA, -1.9, 0, { e: 'alegre', blink: false, look: 0.5, lean: 6 * enc }, L);
    pessoaB('pedro', BA, 0.4, 0, { e: 'corajoso', blink: false, look: 0.5, lean: 6 * enc }, L);
    pessoaB('jesus', BA, 2.4, 0, { e: 'calmo', blink: false, look: -0.4 }, L);
    pessoaB('tiago', BB, -0.6, 0, { e: 'alegre', blink: false, look: -0.5 }, L);
    pessoaB('joao', BB, 1.3, 0, { e: 'alegre', blink: false, look: -0.5 }, L);
    if (enc > 0) for (const b of [BA, BB]) { const P = noBarco(b, 4.2, 0, 0); respingo(P.x, 0, P.z + 0.9, (t - 64.85) / 0.4, 0.8, 8); }
  } else if (t < 67.3) {
    // ——— 34 · "largam barco, rede, tudo": na areia, ao lado do barco cheio de peixe: em "barco" Simão solta a borda; em "rede" a rede cai na areia; em "tudo" ele e André se viram para Jesus, que chama ———
    _cena = '34 largam'; _foco = ['pedro', 'andre', 'jesus']; _alt = 0.25; _prot = 'pedro';
    L = ambiente(AMB.dia);
    encalhados(true, true, 1);
    camAt([1.25, 1.3, 7.0], [1.25, 1.15, -1.6], 42);
    const solta = ease(t, 65.76, 66.0), redeK = clamp((t - 66.16) / 0.38), vira = ease(t, 66.64, 66.95);
    const Bd = noBarco(BA, 1.65, 1.05, DECK + 0.55);
    pessoa('andre', 0.2, -1.4, { e: vira > 0.5 ? 'alegre' : 'focus', blink: false, look: lerp(0.3, 0.8, vira), ...misturaPose(SOLTO, PALMA_D, ease(t, 65.3, 65.6) * (1 - vira)) }, L);
    pessoa('pedro', 1.2, -1.4, { e: vira > 0.5 ? 'corajoso' : 'focus', blink: false, look: lerp(-0.4, 0.8, vira) }, L);
    const [u, v] = paraCartao('pedro', Bd);
    const poseMao = misturaPose({ ...ik(-1, u, v), ...ik(1, 400, 620) }, { ...ik(-1, 230, 640), ...ik(1, 400, 620) }, solta);
    pessoa('pedro', 1.2, -1.4, { e: vira > 0.5 ? 'corajoso' : 'focus', blink: false, look: lerp(-0.4, 0.8, vira), ...(redeK <= 0 ? { ...poseMao, rede: 'd', redeFundo: 220 } : misturaPose(poseMao, SOLTO, ease(t, 66.2, 66.6))) }, L);
    pessoa('jesus', 2.35, -0.9, { e: 'alegre', blink: false, look: -0.6, ...misturaPose(SOLTO, CHAMA, ease(t, 66.64, 66.95)) }, L);
    // a rede cai da mão direita até a areia (destino físico, lição 035) e fica lá
    if (redeK > 0) { const P0 = doCartao('pedro', 420, 700), P1 = V3(1.35, 0, -0.95); MONTE_A.visible = true;
      MONTE_A.position.set(lerp(P0.x, P1.x, redeK), lerp(P0.y - 0.15, 0.02, redeK * redeK), lerp(P0.z + 0.05, P1.z, redeK)); MONTE_A.scale.set(lerp(0.5, 1, redeK), lerp(1.8, 1, redeK), lerp(0.5, 1, redeK)); }
  } else if (t < 69.3) {
    // ——— 35 · "e seguem": câmera fixa; Jesus vai na frente e Simão e André atravessam o quadro andando atrás dele; o barco e a rede largada ficam para trás ———
    _cena = '35 seguem'; _foco = ['pedro', 'jesus']; _alt = 0.25; _prot = 'pedro';
    L = ambiente(AMB.dia, AMB.lembra, ease(t, 68.0, 69.3) * 0.5);
    encalhados(true, true, 1);
    camAt([2.55, 1.6, 7.3], [2.55, 0.85, -1.0], 45);
    MONTE_A.visible = true; MONTE_A.position.set(1.35, 0.02, -0.95); MONTE_A.scale.set(1, 1, 1);
    const anda = t > 67.52, s = Math.max(0, t - 67.52), v = 0.86;
    pessoa('jesus', 2.6 + 0.62 * Math.max(0, t - 67.3), -0.7, { e: 'alegre', blink: B(t, 1), look: 0.4, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('pedro', 1.2 + v * s, -1.3, { e: 'corajoso', blink: B(t, 3), look: 0.6, ...SOLTO, ...(anda ? passo(t, 6.5, 1) : {}) }, L);
    pessoa('andre', 0.9 + v * s, -1.72, { e: 'alegre', blink: B(t, 4), look: 0.6, ...SOLTO, ...(anda ? passo(t, 6.5, 2.5) : {}) }, L);
  } else {
    // ——— 36 · "como se a vida antiga tivesse virado só lembrança": plano aberto e fixo; os barcos cheios e as redes largadas na areia, em primeiro plano;
    //     Jesus e os quatro vão embora pela praia; a luz fica dourada ———
    _cena = '36 lembranca';
    L = ambiente(AMB.dia, AMB.lembra, 0.5 + 0.5 * ease(t, 69.3, 70.6));
    brilhoAgua = 0.9;
    encalhados(true, true, 1);
    camAt([-3.2, 3.4, 8.6], [5.5, 0.4, -1.8], 44);
    MONTE_A.visible = true; MONTE_A.position.set(1.35, 0.02, -0.95); MONTE_A.scale.set(1, 1, 1);
    MONTE_B.visible = true; MONTE_B.position.set(9.0, 0.02, -1.1); MONTE_B.scale.set(1.1, 1, 1.1);
    const s = t - 67.52, v = 0.86;
    pessoa('jesus', 2.6 + 0.62 * Math.max(0, t - 67.3), -0.7, { e: 'alegre', blink: B(t, 1), look: 0.4, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('pedro', 1.2 + v * s, -1.3, { e: 'corajoso', blink: B(t, 3), look: 0.6, ...SOLTO, ...passo(t, 6.5, 1) }, L);
    pessoa('andre', 0.9 + v * s, -1.72, { e: 'alegre', blink: B(t, 4), look: 0.6, ...SOLTO, ...passo(t, 6.5, 2.5) }, L);
    pessoa('tiago', 4.2 + v * s, 0.1, { e: 'alegre', blink: B(t, 5), look: 0.6, ...SOLTO, ...passo(t, 6.5, 0.7) }, L);
    pessoa('joao', 4.9 + v * s, -1.0, { e: 'alegre', blink: B(t, 6), look: 0.6, ...SOLTO, ...passo(t, 6.5, 3.1) }, L);
    multidao(t, L, () => ({ look: 0.6, e: 'alegre' }));
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  aguaMalha(); brilhos(t, brilhoAgua);
  if (_semBrilho) GLOWS.forEach(m => m.visible = false);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
