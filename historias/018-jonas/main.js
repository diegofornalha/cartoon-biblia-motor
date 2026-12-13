// 015 · Jonas — estilo Cartoon 3D. Sem texto, letras ou números. Deus só como luz (um brilho com raios no céu, sem figura).
// Para todas as idades: o peixe é simpático (olhos grandes, bochechas, sorriso, sem dentes); engolir e cuspir sem dor.
// Sem pisca-pisca: céu e luz mudam de forma contínua; relâmpagos raros (um a cada >1,5 s), subida e descida suaves.
// Linha do tempo = narração (015_jonas.mp3); cada evento cai no segundo da palavra dele.
// Lugares: aldeia de Jonas (x = -200), o porto (x = 0), Nínive por fora e o morro (x = 200), o mar aberto (x = 400),
// a praia (x = 600), debaixo d'água (x = 800, y = -60), dentro do peixe (x = 1000), a praça de Nínive (x = -400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 64.16;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), k).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#a0c0e0', 300, 1000);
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
const encara = m => { m.rotation.set(0, Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z), 0); };
const textura = (cor, pinta, rep) => { const c = canvas(512, 512), g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 512, 512); pinta(g); const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t; };
const brilhoCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, `rgba(${r},${g2},${b},1)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };
const glowMat = (cv, o = 0) => new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
const somar = (c, o = 0.3) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const esfera = (r, ws = 18, hs = 12) => new THREE.SphereGeometry(r, ws, hs);

// ——— céu (segue a câmera) ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); gl_FragColor = vec4(mix(hor, top, pow(y, .55)),1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);

const chaoTx = (cor = '#d6bd84') => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 8);
function palmeira(x, z, h, y0 = 0) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
const lajota = (cor, linha, rep) => { const t = textura(cor, g => { g.strokeStyle = linha; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } }, 1); t.repeat.set(rep, rep); return t; };
const janelas = textura('#e0c08a', g => { g.fillStyle = 'rgba(90,60,30,.55)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03);
  add(scene, new THREE.Mesh(box(0.8, 1.5, 0.06), toon('#6a4228')), x + w * 0.2, 0.75, z + d / 2 + 0.02, 0.02);
}
const nuvemMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25 });
function nuvem(x, y, z, s, mat = nuvemMat) {
  const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7], [-.4, .25, .6]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), mat), dx * s * .6, dy * s * .6, 0, 0.06).scale.set(1.3, .75, .8);
  return g;
}

// ——— ÁGUA: uma malha só, que segue a câmera; a altura vem de uma função do mundo (o barco boia nela) ———
const AG = new THREE.PlaneGeometry(170, 170, 120, 120); AG.rotateX(-Math.PI / 2);
const agBase = Float32Array.from(AG.attributes.position.array);
const aguaMat = toon('#3a86c8', { emissive: new THREE.Color('#14467a'), emissiveIntensity: 0.4 });
const AGUA = new THREE.Mesh(AG, aguaMat); scene.add(AGUA);
let AMP = 0.1, TT = 0;
const onda = (x, z) => AMP * (Math.sin(x * 0.35 + TT * 1.6) * 0.6 + Math.sin(z * 0.42 - TT * 1.3) * 0.5 + Math.sin((x + z) * 0.9 + TT * 2.4) * 0.18);
function agua(t, amp, cor = '#3a86c8', em = '#14467a') {
  AMP = amp; TT = t; AGUA.visible = true; aguaMat.color.set(cor); aguaMat.emissive.set(em);
  const ox = Math.round(cam.position.x), oz = Math.round(cam.position.z) - 60; AGUA.position.set(ox, 0, oz);
  const p = AG.attributes.position.array; for (let i = 0; i < p.length; i += 3) p[i + 1] = onda(agBase[i] + ox, agBase[i + 2] + oz);
  AG.attributes.position.needsUpdate = true; AG.computeVertexNormals();
}
const BRILHOS = Array.from({ length: 50 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.06), somar('#e8f6ff', 0.4)); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
function brilhos(t, o) { BRILHOS.forEach((m, i) => { m.visible = o > 0.01; if (!m.visible) return; const x = cam.position.x + (rnd(i) - .5) * 30, z = cam.position.z - 4 - rnd(i * 3) * 40; m.position.set(x, onda(x, z) + 0.06, z); m.material.opacity = o * (0.25 + 0.25 * Math.sin(t * 2.5 + i)); }); }

// ——— chuva (segue a câmera) ———
const CHUVA_N = 1500;
const chuva = new THREE.InstancedMesh(new THREE.BoxGeometry(0.018, 0.8, 0.018), new THREE.MeshBasicMaterial({ color: '#d6e4ff', transparent: true, opacity: 0.55, depthWrite: false, fog: false }), CHUVA_N); scene.add(chuva);
const dummy = new THREE.Object3D(), dirv = new THREE.Vector3();
function chover(t, dens) {
  chuva.visible = dens > 0.01; if (!chuva.visible) return;
  cam.getWorldDirection(dirv); dirv.y = 0; dirv.normalize(); const rt = new THREE.Vector3(-dirv.z, 0, dirv.x);
  const n = Math.floor(CHUVA_N * dens);
  for (let i = 0; i < CHUVA_N; i++) {
    if (i >= n) { dummy.position.set(0, -999, 0); dummy.scale.setScalar(0.001); dummy.updateMatrix(); chuva.setMatrixAt(i, dummy.matrix); continue; }
    const fall = (t * 15 + rnd(i * 3.3) * 22) % 22;
    const d = 2.5 + rnd(i * 7.1) * 22, s = (rnd(i) - .5) * d * 0.75;
    dummy.position.set(cam.position.x + dirv.x * d + rt.x * s - fall * 0.12, cam.position.y + 11 - fall, cam.position.z + dirv.z * d + rt.z * s);
    dummy.rotation.set(0, 0, -0.12); dummy.scale.setScalar(1); dummy.updateMatrix(); chuva.setMatrixAt(i, dummy.matrix);
  }
  chuva.instanceMatrix.needsUpdate = true;
}
// relâmpago: um raio em zigue-zague lá no fundo, que acende e apaga devagar (sem piscar)
const RAIOS = [0, 1].map(seed => {
  const g = new THREE.Group(); scene.add(g); const mat = somar('#fff6c8', 0);
  let x = 0, y = 0;
  for (let i = 0; i < 8; i++) { const nx = x + (rnd(seed * 9 + i) - .5) * 4, ny = y - 3.2; const len = Math.hypot(nx - x, ny - y);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.45, len + 0.2), mat); m.position.set((x + nx) / 2, (y + ny) / 2, 0); m.rotation.z = Math.atan2(nx - x, -(ny - y)); g.add(m); x = nx; y = ny; }
  return { g, mat };
});
const flash = (t, t0) => t < t0 ? 0 : t < t0 + 0.12 ? sm((t - t0) / 0.12) : t < t0 + 0.3 ? 1 : 1 - ease(t, t0 + 0.3, t0 + 0.85);

// ——— a LUZ de Deus: brilho grande com raios lentos, sem figura ———
const LUZ = new THREE.Group(); scene.add(LUZ);
const LUZ_H = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 236, 170))); LUZ.add(LUZ_H);
const LUZ_C = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 252, 235))); LUZ.add(LUZ_C);
const LUZ_R = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 3.4), somar('#fff0c0', 0)); m.geometry.translate(0, 1.9, 0); LUZ.add(m); return m; });
function luzDeus(t, x, y, z, o, s = 1) {
  LUZ.visible = o > 0.01; if (!LUZ.visible) return;
  LUZ.position.set(x, y, z); LUZ.quaternion.copy(cam.quaternion); LUZ.scale.setScalar(s);
  LUZ_H.scale.setScalar(3.6); LUZ_H.material.opacity = 0.7 * o; LUZ_C.scale.setScalar(1.5); LUZ_C.material.opacity = o;
  LUZ_R.forEach((m, i) => { m.rotation.z = i / 12 * Math.PI * 2 + t * 0.12; m.scale.set(0.7, 0.42 + 0.14 * (i % 2), 1); m.material.opacity = 0.16 * o; });
}

// ——— A ALDEIA DE JONAS (x = -200) ———
const VX = -200;
{
  add(scene, new THREE.Mesh(box(90, 0.06, 90), toon('#ffffff', { map: chaoTx('#d2bc84') })), VX, 0.03, -10, 0);
  casa(VX + 2.2, -3.2, 3.4, 2.6, 2.6, '#eedcb4'); casa(VX - 3.6, -5.0, 3.0, 2.4, 3.0, '#e6cc98'); casa(VX + 6.4, -6.5, 3.2, 3.0, 3, '#dcc090'); casa(VX - 7.5, -3, 3, 2.6, 3, '#eed8a8');
  for (const [x, z] of [[4.6, -1.2], [-5.4, -1.8], [-1.2, -9]]) palmeira(VX + x, z, 4.4);
  for (const [x, z, r] of [[-14, -40, 12], [6, -46, 14], [24, -38, 11], [-30, -34, 10]]) add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#9ab060')), VX + x, -r * 0.55, z, 0.06).scale.set(1.4, 1, 1);
  for (const [x, z] of [[-2.2, -2.0], [1.0, -1.6]]) add(scene, new THREE.Mesh(esfera(0.45, 10, 8), toon('#6a9a44')), VX + x, 0.3, z, 0.03).scale.y = 0.7;
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.7, 14), toon('#b8623a')), VX + 0.9, 0.35, -2.0, 0.03);
}

// ——— O PORTO (x = 0): cais de pedra, o navio atracado, o mar ———
const PX = 0;
{
  const pedra = textura('#c8b898', g => { g.strokeStyle = 'rgba(110,90,60,.5)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let c = 0; c < 5; c++) { const x = c * 110 + (r % 2) * 55; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } } }, 1); pedra.repeat.set(8, 1);
  add(scene, new THREE.Mesh(box(60, 3, 40), [toon('#c8b898'), toon('#c8b898'), toon('#ffffff', { map: chaoTx('#cdb890') }), toon('#c8b898'), toon('#ffffff', { map: pedra }), toon('#c8b898')]), PX, -0.6, 20.6, 0.05);
  add(scene, new THREE.Mesh(box(0.8, 0.06, 1.3), toon('#a07040')), PX + 1.8, 0.93, 0.35, 0.02);
  for (const x of [-4, 3.2, 6]) { add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.5, 10), toon('#5a4a3a')), PX + x, 1.15, 1.0, 0.02); }
  for (const [x, z] of [[-5.6, 2.4], [-4.9, 2.9], [4.6, 2.6]]) add(scene, new THREE.Mesh(box(0.8, 0.8, 0.8), toon('#b07838')), PX + x, 1.3, z, 0.03);
  for (const [x, z] of [[-6.4, 1.8], [5.4, 1.8]]) add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.9, 12), toon('#8a5a30')), PX + x, 1.35, z, 0.03);
  for (const [x, z, w, h] of [[-11, 5, 4, 4], [-15, 3, 3.6, 3], [12, 5, 4, 3.4]]) { add(scene, new THREE.Mesh(box(w, h, 3), toon('#e6d2a8', { map: janelas })), PX + x, 0.9 + h / 2, z, 0.04); add(scene, new THREE.Mesh(box(w + 0.2, 0.2, 3.2), toon('#b8925a')), PX + x, 0.9 + h + 0.1, z, 0.03); }
  for (const [x, z, r] of [[-30, -70, 14], [10, -80, 16], [40, -64, 12]]) add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#8aa070')), PX + x, -r * 0.6, z, 0.06).scale.set(1.8, 1, 1);
  for (const [x, y, z, s] of [[-14, 18, -50, 8], [10, 20, -60, 9], [26, 16, -40, 7]]) nuvem(PX + x, y, z, s);
}

// ——— O NAVIO (o mesmo vai do porto para o mar aberto) ———
const NAVIO = new THREE.Group(); scene.add(NAVIO);
const DECK = 0.94;
const CARGA = [];   // caixotes que os marinheiros jogam no mar
let RACHA, MASTRO;
{
  const sh = new THREE.Shape(); sh.moveTo(-3.3, 0.9); sh.lineTo(-4.4, 1.6); sh.quadraticCurveTo(-4.0, -0.5, -2.4, -0.7); sh.lineTo(2.2, -0.7); sh.quadraticCurveTo(3.9, -0.5, 4.6, 1.8); sh.lineTo(3.4, 0.9); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 2.4, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2, curveSegments: 16 }); geo.translate(0, 0, -1.2);
  const tabua = textura('#9a6236', g => { g.strokeStyle = 'rgba(60,30,15,.55)'; g.lineWidth = 6; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(0, i * 170 + 5); g.lineTo(512, i * 170 + 5); g.stroke(); } for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(rnd(i) * 512, (i % 3) * 170 + 5); g.lineTo(rnd(i) * 512, (i % 3) * 170 + 175); g.stroke(); } }, 1);
  add(NAVIO, new THREE.Mesh(geo, [toon('#ffffff', { map: tabua }), toon('#7a4a26')]), 0, 0, 0, 0.05);
  for (const s of [-1, 1]) add(NAVIO, new THREE.Mesh(box(7.6, 0.2, 0.06), toon('#c0402a')), 0, 0.5, s * 1.3, 0.02);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) add(NAVIO, new THREE.Mesh(new THREE.CircleGeometry(0.16, 14), toon('#f2c230')), -2.4 + i * 1.6, 0.5, s * 1.34, 0).rotation.y = s < 0 ? Math.PI : 0;
  const deck = textura('#c8945a', g => { g.strokeStyle = 'rgba(90,50,20,.5)'; g.lineWidth = 5; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } }, 1); deck.repeat.set(3, 1);
  add(NAVIO, new THREE.Mesh(box(7.4, 0.08, 2.36), toon('#ffffff', { map: deck })), -0.3, 0.9, 0, 0.02);
  const borda = toon('#8a5a30'), corr = toon('#6a4022');
  add(NAVIO, new THREE.Mesh(box(7.0, 0.42, 0.1), borda), -0.2, 1.15, -1.17, 0.025);
  add(NAVIO, new THREE.Mesh(box(4.2, 0.42, 0.1), borda), -1.3, 1.15, 1.17, 0.025);
  add(NAVIO, new THREE.Mesh(box(1.6, 0.42, 0.1), borda), 2.6, 1.15, 1.17, 0.025);
  add(NAVIO, new THREE.Mesh(box(7.0, 0.07, 0.16), corr), -0.2, 1.38, -1.17, 0.015);
  add(NAVIO, new THREE.Mesh(box(4.2, 0.07, 0.16), corr), -1.3, 1.38, 1.17, 0.015);
  add(NAVIO, new THREE.Mesh(box(1.6, 0.07, 0.16), corr), 2.6, 1.38, 1.17, 0.015);
  add(NAVIO, new THREE.Mesh(box(1.2, 1.0, 2.3), toon('#b07a44')), -3.5, 1.45, 0, 0.03);
  add(NAVIO, new THREE.Mesh(box(1.4, 0.12, 2.5), toon('#7a4a26')), -3.5, 2.0, 0, 0.02);
  add(NAVIO, new THREE.Mesh(box(0.5, 0.7, 0.05), toon('#4a2a18')), -2.88, 1.3, 0.4, 0.015);
  MASTRO = new THREE.Group(); MASTRO.position.set(0.3, 0.9, -0.35); NAVIO.add(MASTRO);
  add(MASTRO, new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 5.8, 10), toon('#7a5232')), 0, 2.9, 0, 0.025);
  const verga = add(MASTRO, new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 4.4, 8), toon('#7a5232')), 0, 5.2, 0.12, 0.02); verga.rotation.z = Math.PI / 2;
  const vgeo = new THREE.PlaneGeometry(4.0, 3.6, 12, 6); { const p = vgeo.attributes.position.array; for (let i = 0; i < p.length; i += 3) p[i + 2] = 0.45 * Math.cos(p[i] / 4.0 * Math.PI) * (1 - Math.abs(p[i + 1]) / 3.6); vgeo.computeVertexNormals(); }
  const velaTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f2e6c8' : '#d8483a'; g.fillRect(i * 32, 0, 32, 256); } return tex(c); })();
  add(MASTRO, new THREE.Mesh(vgeo, toon('#ffffff', { map: velaTx, side: THREE.DoubleSide })), 0, 3.35, 0.2, 0.03);
  const bandeira = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.45), toon('#f2c230', { side: THREE.DoubleSide })); bandeira.geometry.translate(0.4, 0, 0); add(MASTRO, bandeira, 0, 5.75, 0, 0.02);
  for (const [x, y, z] of [[4.2, 1.7, 0], [-4.2, 1.6, 0]]) { const a = V3(0.3, 6.6, -0.35), b = V3(x, y, z), d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, d.length(), 5), toon('#4a3a2a')); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); NAVIO.add(m); }
  for (const [x, z] of [[-2.2, -0.65], [-1.6, -0.75]]) add(NAVIO, new THREE.Mesh(box(0.6, 0.6, 0.6), toon('#b07838')), x, 1.24, z, 0.03);
  add(NAVIO, new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.7, 12), toon('#8a5a30')), 2.7, 1.29, -0.7, 0.03);
  const caixaTx = textura('#b07838', g => { g.strokeStyle = '#6a4020'; g.lineWidth = 26; g.strokeRect(13, 13, 486, 486); g.beginPath(); g.moveTo(20, 20); g.lineTo(492, 492); g.stroke(); }, 1);
  for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(box(0.55, 0.55, 0.55), toon('#ffffff', { map: caixaTx })); contorno(m, 0.03); scene.add(m); CARGA.push(m); }
  const rc = (() => { const c = canvas(128, 256), g = c.getContext('2d'); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#1a0e08'; g.lineWidth = 14; g.beginPath(); g.moveTo(64, 8); g.lineTo(40, 70); g.lineTo(80, 120); g.lineTo(44, 180); g.lineTo(70, 248); g.stroke(); return tex(c); })();
  RACHA = add(NAVIO, new THREE.Mesh(new THREE.PlaneGeometry(0.5, 1.1), new THREE.MeshBasicMaterial({ map: rc, transparent: true, alphaTest: 0.3 })), 0.9, 0.2, 1.34, 0);
}
const _v = new THREE.Vector3();
function navio(x, z, t, k = 1, extra = 0) {
  NAVIO.visible = true;
  const y = onda(x, z), pz = Math.atan((onda(x + 3, z) - onda(x - 3, z)) / 6), px = Math.atan((onda(x, z + 1.2) - onda(x, z - 1.2)) / 2.4);
  NAVIO.position.set(x, y, z);
  NAVIO.rotation.set(-px * 0.7 * k + Math.sin(t * 1.3 + 1) * 0.05 * extra, 0, pz * 0.8 * k + Math.sin(t * 1.75) * 0.11 * extra);
  MASTRO.rotation.z = Math.sin(t * 2.6) * 0.035 * extra;
  NAVIO.updateMatrixWorld(true);
}
const noConvés = (lx, lz, dy = 0) => NAVIO.localToWorld(_v.set(lx, DECK + dy, lz)).clone();

// ——— NÍNIVE por fora (x = 200): muralha azul com touros dourados, portão, torres, zigurate; o morro de Jonas (z = +30) ———
const NX = 200;
const muroTx = textura('#2a5ab0', g => { g.fillStyle = '#e6b84a'; g.fillRect(0, 40, 512, 18); g.fillRect(0, 454, 512, 18); for (let i = 0; i < 5; i++) { g.fillStyle = '#f2d890'; g.beginPath(); g.ellipse(50 + i * 104, 250, 34, 20, 0, 0, 7); g.fill(); g.fillRect(30 + i * 104, 262, 8, 30); g.fillRect(64 + i * 104, 262, 8, 30); g.beginPath(); g.moveTo(80 + i * 104, 236); g.lineTo(92 + i * 104, 216); g.lineTo(86 + i * 104, 244); g.fill(); } }, 1);
function cidade(cx, cz, alt = 1) {
  const casas = ['#e6cc98', '#dcb884', '#eed8a8', '#d4ac78'];
  for (let i = 0; i < 60; i++) { const x = cx - 34 + rnd(i + cz) * 68, z = cz - 6 - rnd(i * 3 + cz) * 30, w = 2.5 + rnd(i * 5) * 3.5, h = (3 + rnd(i * 7) * 7) * alt;
    add(scene, new THREE.Mesh(box(w, h, w), toon(casas[i % 4], { map: janelas })), x, h / 2, z, 0.05); }
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(box(26 - i * 4.4, 4.2, 26 - i * 4.4), toon(['#d8b884', '#cfae78', '#d8b884', '#cfae78', '#e6c890', '#d8b884'][i])), cx + 12, 2.1 + i * 4.2, cz - 34, 0.08);
  add(scene, new THREE.Mesh(box(3, 3, 3), toon('#2a5ab0')), cx + 12, 26.7, cz - 34, 0.06);
  for (const [x, z] of [[-18, -10], [-8, -20], [20, -12], [28, -22]]) palmeira(cx + x, cz + z, 6);
}
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#d8c08a') })), NX, 0.03, 0, 0);
  const tx2 = muroTx.clone(); tx2.repeat.set(5, 1); tx2.needsUpdate = true;
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(34, 8, 2), toon('#ffffff', { map: tx2 })), NX + s * (1.7 + 17), 4, -9, 0.06);
  add(scene, new THREE.Mesh(box(3.6, 2.6, 2), toon('#2a5ab0')), NX, 6.7, -9, 0.05);
  for (let i = 0; i < 34; i++) add(scene, new THREE.Mesh(box(1, 1, 2), toon('#2a5ab0')), NX - 34 + i * 2.06, 8.5, -9, 0.04);
  for (const s of [-1, 1]) { add(scene, new THREE.Mesh(box(4, 11, 4), toon('#ffffff', { map: muroTx })), NX + s * 3.8, 5.5, -8.6, 0.06); for (let i = 0; i < 3; i++) add(scene, new THREE.Mesh(box(1, 1, 4.2), toon('#2a5ab0')), NX + s * 3.8 - 1.4 + i * 1.4, 11.5, -8.6, 0.04); }
  const arco = add(scene, new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.22, 8, 24, Math.PI), toon('#e6b84a')), NX, 5.4, -7.95, 0.03);
  add(scene, new THREE.Mesh(box(3.4, 5.4, 4), toon('#2a1a12')), NX, 2.7, -11, 0);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(1.7, 24, 0, Math.PI), toon('#2a1a12')), NX, 5.38, -9.0, 0);
  cidade(NX, -10);
  // o morro de Jonas, do lado de fora, olhando a cidade; a planta grande que dá sombra
  add(scene, new THREE.Mesh(esfera(6, 28, 16), toon('#a8b468')), NX + 2, -4.4, 30, 0.05).scale.set(1.3, 0.9, 1.0);
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 2.4, 8), toon('#5a7a2a')), NX + 3.1, 2.1, 29.4, 0.02);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(esfera(1, 14, 8), toon(i % 2 ? '#4f9a3e' : '#5aa848')), NX + 3.1 + Math.cos(a) * 0.95, 3.25 - 0.15 * (i % 2), 29.4 + Math.sin(a) * 0.7, 0.03); f.scale.set(0.95, 0.12, 0.55); f.rotation.y = -a; f.rotation.z = -0.25; }
  for (const [x, z] of [[-1.2, 28], [5.5, 31.5]]) add(scene, new THREE.Mesh(esfera(0.5, 10, 8), toon('#7a9a44')), NX + x, 0.9, z, 0.03).scale.y = 0.6;
}

// ——— A PRAÇA DE NÍNIVE (x = -400): casas em volta, o palácio com escada, o zigurate; a pedra onde Jonas fala ———
const QX = -400;
let PEDRA_Q;
const NUVEM_M = nuvem(QX, 16, -14, 14, toon('#4a4058', { emissive: new THREE.Color('#2a2038'), emissiveIntensity: 0.3 }));
{
  add(scene, new THREE.Mesh(box(80, 0.06, 80), toon('#ffffff', { map: lajota('#e8dcc0', 'rgba(140,110,70,.4)', 12) })), QX, 0.03, -10, 0);
  for (const [x, z, w, h] of [[-9, -7, 4, 4.5], [-5, -9, 3.6, 5.5], [5.5, -9, 4, 4.8], [9.5, -7, 3.6, 5.2], [-11, -1, 3, 4], [11, -1, 3, 4.6]]) add(scene, new THREE.Mesh(box(w, h, 3.4), toon(['#e6cc98', '#dcb884', '#eed8a8', '#d4ac78'][Math.abs(x | 0) % 4], { map: janelas })), QX + x, h / 2, z, 0.05);
  // palácio do rei (fundo à esquerda): escadaria e colunas
  for (let i = 0; i < 4; i++) add(scene, new THREE.Mesh(box(6 - i * 0.6, 0.3, 1.6), toon('#e8dcc0')), QX - 2.2, 0.15 + i * 0.3, -4.0 - i * 0.5, 0.03);
  add(scene, new THREE.Mesh(box(6, 1.2, 3), toon('#e2d2b0')), QX - 2.2, 0.6, -6.6, 0.04);
  for (let i = 0; i < 4; i++) { add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 3.6, 12), toon('#efe4c8')), QX - 4.4 + i * 1.45, 3.0, -5.8, 0.03); add(scene, new THREE.Mesh(box(0.7, 0.3, 0.5), toon('#d8a83a')), QX - 4.4 + i * 1.45, 4.9, -5.8, 0.02); }
  add(scene, new THREE.Mesh(box(6.4, 0.6, 2.4), toon('#2a5ab0', { map: muroTx })), QX - 2.2, 5.3, -6.2, 0.04);
  add(scene, new THREE.Mesh(box(6, 5, 0.3), toon('#d8c4a0')), QX - 2.2, 3.5, -7.4, 0.03);
  PEDRA_Q = add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.0, 0.5, 20), toon('#c8b898')), QX, 0.25, 0, 0.04);
  for (const [x, z] of [[-7, 2], [7.5, 2.5]]) palmeira(QX + x, z, 4.6);
  cidade(QX, -12, 0.9);
  const tx3 = muroTx.clone(); tx3.repeat.set(12, 1); tx3.needsUpdate = true;
  add(scene, new THREE.Mesh(box(120, 7, 2), toon('#ffffff', { map: tx3 })), QX, 3.5, -52, 0.06);
}

// ——— O MAR ABERTO (x = 400): só água, nuvens e, de longe, a terra ficando para trás ———
const SX = 400;
const NUV_MAR = [];
const nuvemMarMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25 });
for (const [x, y, z, s] of [[-30, 18, -50, 12], [-6, 22, -66, 14], [18, 19, -48, 11], [40, 21, -60, 13], [-48, 16, -30, 10], [6, 16, -36, 9], [30, 15, -30, 9], [-20, 15, -28, 8]]) NUV_MAR.push(nuvem(SX + x, y, z, s, nuvemMarMat));
for (const [x, z, r] of [[-60, -70, 10], [-80, -60, 8]]) add(scene, new THREE.Mesh(esfera(r, 18, 10), toon('#8aa070')), SX + x, -r * 0.6, z, 0.06).scale.set(1.8, 1, 1);
const SPLASH = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(esfera(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: '#e8f6ff', fog: false })); scene.add(m); return m; });
const ANEL = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.0, 32), new THREE.MeshBasicMaterial({ color: '#e8f6ff', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
// respingo: gotas brancas num arco a partir de (x, y, z), na fase k (0..1)
function respingo(x, y, z, k, s = 1, base = 0) {
  if (k <= 0 || k >= 1) return;
  for (let i = 0; i < 8; i++) { const m = SPLASH[base + i]; m.visible = true; const a = i / 8 * Math.PI * 2 + rnd(i) * 0.4, r = (0.6 + rnd(i * 3) * 0.8) * s * k;
    m.position.set(x + Math.cos(a) * r, y + Math.sin(Math.PI * k) * (1.2 + rnd(i * 5)) * s, z + Math.sin(a) * r * 0.6); m.scale.setScalar(s * (1 - k * 0.5)); }
}
function aneis(x, z, k, base = 0) { for (let i = 0; i < 3; i++) { const m = ANEL[i]; const kk = k - i * 0.15; if (kk <= 0 || kk >= 1) continue; m.visible = true; m.position.set(x, onda(x, z) + 0.05, z); m.scale.setScalar(0.6 + kk * 2.6); m.material.opacity = 0.7 * (1 - kk); } }

// ——— A PRAIA (x = 600): areia, espuma, palmeiras, pedras na água ———
const BX = 600;
{
  add(scene, new THREE.Mesh(box(90, 3, 42), toon('#ffffff', { map: chaoTx('#ecd8a4') })), BX, -1.35, 19.5, 0.0);
  add(scene, new THREE.Mesh(box(90, 0.06, 0.35), toon('#f4fbff')), BX, 0.1, -1.4, 0);
  for (const [x, z] of [[-6.5, 4.5], [7.0, 3.6], [-11, 7], [12, 6.5]]) palmeira(BX + x, z, 4.6, 0.15);
  for (const [x, z, r] of [[-7, -5, 0.9], [8, -7, 1.2], [9.2, -6, 0.7]]) add(scene, new THREE.Mesh(esfera(r, 12, 10), toon('#9a9488')), BX + x, 0.1, z, 0.04).scale.y = 0.7;
  
}
const SOMB = new THREE.Mesh(new THREE.CircleGeometry(0.6, 24), new THREE.MeshBasicMaterial({ color: '#3a2a20', transparent: true, opacity: 0.35, depthWrite: false })); SOMB.rotation.x = -Math.PI / 2; scene.add(SOMB);

// ——— DEBAIXO D'ÁGUA (x = 800, y = -60): areia, algas, pedras, raios de luz, bolhas, peixinhos ———
const UX = 800, UY = -60;
const ALGAS = [], BOLHAS = [], PEIXINHOS = [];
const RAIOS_SOL = [];
function peixinho(cor) { const g = new THREE.Group(); const c = toon(cor);
  add(g, new THREE.Mesh(esfera(.22, 12, 8), c), 0, 0, 0, .015).scale.set(1.5, .8, .5);
  const r = new THREE.Mesh(new THREE.ConeGeometry(.16, .25, 4), c); r.rotation.z = Math.PI / 2; add(g, r, -.38, 0, 0, .012);
  add(g, new THREE.Mesh(esfera(.05, 6, 4), new THREE.MeshBasicMaterial({ color: INK })), .2, .05, .1, 0);
  scene.add(g); return g; }
{
  add(scene, new THREE.Mesh(box(80, 0.4, 60), toon('#e2c88e', { map: chaoTx('#e2c88e') })), UX, UY - 7.2, -10, 0);
  for (let i = 0; i < 22; i++) { const g = new THREE.Group(); g.position.set(UX - 12 + rnd(i) * 24, UY - 7, -4 - rnd(i * 3) * 14); scene.add(g);
    const h = 3 + rnd(i * 5) * 4; for (let k = 0; k < 5; k++) add(g, new THREE.Mesh(new THREE.ConeGeometry(0.22 - k * 0.03, h / 5 + 0.1, 6), toon(i % 2 ? '#3a9a5a' : '#4ab06a')), 0, h / 5 * (k + 0.5), 0, 0.02);
    ALGAS.push(g); }
  for (const [x, z, r] of [[-5, -3, 1.4], [4.5, -6, 1.8], [-8, -10, 2.2], [9, -12, 2]]) add(scene, new THREE.Mesh(esfera(r, 14, 10), toon('#8a8478')), UX + x, UY - 7, z, 0.04).scale.y = 0.6;
  for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6 + rnd(i) * 1.6, 30), somar('#d8f4ff', 0.1)); m.position.set(UX - 8 + i * 3.4, UY + 6, -8 - rnd(i) * 6); m.rotation.z = 0.25; scene.add(m); RAIOS_SOL.push(m); }
  for (let i = 0; i < 30; i++) { const m = new THREE.Mesh(esfera(0.04 + rnd(i) * 0.05, 8, 6), new THREE.MeshBasicMaterial({ color: '#e8f8ff', transparent: true, opacity: 0.75 })); scene.add(m); BOLHAS.push(m); }
  for (let i = 0; i < 8; i++) PEIXINHOS.push(peixinho(['#f29a3a', '#4ac0e0', '#e8c040', '#f27aa0'][i % 4]));
}

// ——— DENTRO DO PEIXE (x = 1000): túnel rosado e escuro, costelas claras, poça; frestas por onde a luz do dia muda ———
const IX = 1000;
const FRESTAS = [];
let MANCHA_LUZ, BOCA_LUZ;
{
  const tubo = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 22, 36, 1, true), toon('#8a3a5a', { side: THREE.BackSide })); tubo.rotation.x = Math.PI / 2; tubo.position.set(IX, 2.2, -5); scene.add(tubo);
  add(scene, new THREE.Mesh(box(7.2, 0.3, 22), toon('#7a3050')), IX, -0.15, -5, 0);
  for (const [x, z, w, d] of [[-1.2, -2, 3, 2], [1.6, -6, 2.4, 3], [0, -9.5, 3.5, 2]]) add(scene, new THREE.Mesh(new THREE.CircleGeometry(1, 24), toon('#3a6a8a', { emissive: new THREE.Color('#1a3a5a'), emissiveIntensity: 0.3 })), IX + x, 0.02, z, 0).scale.set(w / 2, d / 2, 1), scene.children[scene.children.length - 1].rotation.x = -Math.PI / 2;
  for (let i = 0; i < 9; i++) { const r = add(scene, new THREE.Mesh(new THREE.TorusGeometry(3.95, 0.17, 8, 32, Math.PI), toon('#f2d6c8')), IX, 2.2, -13 + i * 2.1, 0.03); }
  for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 1.6), glowMat(brilhoCv(255, 228, 170), 0)); m.position.set(IX - 3.75, 3.0, -5.6 + i * 0.9); m.rotation.y = Math.PI / 2 - 0.1; m.rotation.x = 0.0; scene.add(m); FRESTAS.push(m); }
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.3, 36), toon('#5a2238')), IX, 2.2, -15.6, 0);
  BOCA_LUZ = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 226, 160), 0)); BOCA_LUZ.position.set(IX, 2.0, -15.4); BOCA_LUZ.scale.set(6.5, 5.5, 1); scene.add(BOCA_LUZ);
  MANCHA_LUZ = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.2), glowMat(brilhoCv(255, 220, 160), 0)); MANCHA_LUZ.rotation.x = -Math.PI / 2; MANCHA_LUZ.position.set(IX - 1.0, 0.05, -4.6); scene.add(MANCHA_LUZ);
  add(scene, new THREE.Mesh(box(0.55, 0.55, 0.55), toon('#b07838')), IX + 2.4, 0.3, -6.5, 0.03).rotation.y = 0.5;
  for (const [x, z] of [[-2.5, -7], [2.2, -9]]) { const g = new THREE.Group(); g.position.set(IX + x, 0, z); scene.add(g); for (let k = 0; k < 3; k++) add(g, new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.5, 5), toon('#4ab06a')), 0, 0.25 + k * 0.45, 0, 0.015); }
}

// ——— O PEIXE GRANDE: 3D toon simpático (olhos grandes, bochechas, boca enorme sem dentes) ———
const PX_ = (() => {
  const G = new THREE.Group(); scene.add(G);
  const azul = toon('#3f8fd8'), barriga = toon('#d8eef6'), fin = toon('#2f6fb8'), rosa = toon('#e0607e', { side: THREE.DoubleSide }), rosa2 = toon('#ec7a94', { side: THREE.DoubleSide });
  add(G, new THREE.Mesh(esfera(1, 32, 20), azul), -0.9, 0.15, 0, 0.04).scale.set(3.4, 2.0, 1.85);
  add(G, new THREE.Mesh(esfera(1, 28, 16), barriga), -0.7, -0.45, 0, 0.03).scale.set(3.0, 1.4, 1.62);
  for (const [x, y, z, r] of [[-1.8, 1.6, 0.9, 0.3], [-2.6, 1.2, 1.2, 0.22], [-1.0, 1.9, 0.6, 0.22], [-1.8, 1.6, -0.9, 0.3], [-2.6, 1.2, -1.2, 0.22]]) add(G, new THREE.Mesh(esfera(r, 10, 8), toon('#7ab8ec')), x, y, z, 0).scale.set(1, 0.5, 1);
  const sup = new THREE.Group(); sup.position.set(1.1, 0, 0); G.add(sup);
  add(sup, new THREE.Mesh(new THREE.SphereGeometry(1, 30, 14, 0, Math.PI * 2, 0, Math.PI / 2), azul), 0.9, 0, 0, 0.04).scale.set(2.4, 1.6, 1.75);
  const tampaS = new THREE.Mesh(new THREE.CircleGeometry(1, 30), rosa); tampaS.rotation.x = Math.PI / 2; tampaS.scale.set(2.4, 1.75, 1); tampaS.position.set(0.9, -0.01, 0); sup.add(tampaS);
  const inf = new THREE.Group(); inf.position.set(1.1, 0, 0); G.add(inf);
  const queixo = add(inf, new THREE.Mesh(new THREE.SphereGeometry(1, 30, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), barriga), 0.85, 0, 0, 0.04); queixo.scale.set(2.3, 1.1, 1.7);
  const tampaI = new THREE.Mesh(new THREE.CircleGeometry(1, 30), rosa2); tampaI.rotation.x = -Math.PI / 2; tampaI.scale.set(2.3, 1.7, 1); tampaI.position.set(0.85, 0.01, 0); inf.add(tampaI);
  add(inf, new THREE.Mesh(esfera(1, 18, 10), toon('#f49ab0')), 0.7, 0.05, 0, 0.02).scale.set(1.1, 0.16, 0.85);
  const boche = []; for (const s of [-1, 1]) boche.push(add(inf, new THREE.Mesh(esfera(0.34, 12, 8), new THREE.MeshBasicMaterial({ color: '#f490a8' })), 0.9, -0.35, s * 1.45, 0));
  // o "fundo da boca": leque vertical escuro entre as mandíbulas (para a boca aberta se ler de lado)
  const N = 12, fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 2) * 3), 3));
  const idx = []; for (let i = 1; i <= N; i++) idx.push(0, i, i + 1); fg.setIndex(idx);
  const fundo = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ color: '#6a1a34', side: THREE.DoubleSide })); fundo.position.set(1.1, 0, 0); G.add(fundo);
  const olhos = [];
  for (const s of [-1, 1]) { const o = new THREE.Group(); o.position.set(1.4, 0.95, s * 1.25); sup.add(o);
    add(o, new THREE.Mesh(esfera(0.5, 18, 12), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0, 0, 0, 0.04).scale.set(1, 1.1, 0.7);
    add(o, new THREE.Mesh(esfera(0.27, 14, 10), new THREE.MeshBasicMaterial({ color: INK })), 0.12, 0.02, s * 0.24, 0);
    add(o, new THREE.Mesh(esfera(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.2, 0.14, s * 0.44, 0);
    olhos.push(o); }
  const cauda = new THREE.Group(); cauda.position.set(-4.1, 0.2, 0); G.add(cauda);
  for (const s of [-1, 1]) { const f = add(cauda, new THREE.Mesh(esfera(1, 16, 10), fin), -0.9, s * 0.75, 0, 0.04); f.scale.set(1.3, 0.48, 0.16); f.rotation.z = s * 0.7; }
  const dorsal = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.6, 4), fin), -1.6, 2.1, 0, 0.04); dorsal.scale.z = 0.18; dorsal.rotation.z = 0.5;
  const nad = []; for (const s of [-1, 1]) { const p = new THREE.Group(); p.position.set(0.2, -0.7, s * 1.6); G.add(p); const f = add(p, new THREE.Mesh(esfera(1, 14, 8), fin), -0.5, -0.2, 0, 0.03); f.scale.set(0.9, 0.4, 0.12); nad.push({ p, s }); }
  return { G, sup, inf, fundo, fg, N, olhos, cauda, nad, boche, queixo };
})();
// pose do peixe: boca 0..1 (aberta), olho 1 aberto / 0.3 feliz (apertado), cheio = bochechas cheias
function peixe(t, q) {
  const { x, y, z, ry = 0, rz = 0, s = 1, boca = 0, olho = 1, cheio = 0 } = q, P = PX_;
  P.G.visible = true; P.G.position.set(x, y, z); P.G.rotation.set(0, ry, rz); P.G.scale.setScalar(s);
  const aS = 0.58 * boca, aI = 0.5 * boca;
  P.sup.rotation.z = aS; P.inf.rotation.z = -aI;
  P.fundo.visible = boca > 0.03;
  if (P.fundo.visible) { const p = P.fg.attributes.position.array; p[0] = -0.3; p[1] = 0; p[2] = 0;
    for (let i = 0; i <= P.N; i++) { const a = lerp(aS, -aI, i / P.N) * 0.92, r = 2.9; p[(i + 1) * 3] = Math.cos(a) * r; p[(i + 1) * 3 + 1] = Math.sin(a) * r; p[(i + 1) * 3 + 2] = 0; }
    P.fg.attributes.position.needsUpdate = true; P.fg.computeBoundingSphere(); }
  P.olhos.forEach(o => o.scale.set(1, olho, 1));
  P.queixo.scale.set(2.3, 1.1 + 0.35 * cheio, 1.7 + 0.25 * cheio); P.boche.forEach(b => b.scale.setScalar(1 + 0.4 * cheio));
  P.cauda.rotation.y = Math.sin(t * 3.2) * 0.35;
  P.nad.forEach(({ p, s: sd }) => p.rotation.x = sd * (0.3 + Math.sin(t * 4) * 0.25));
  P.G.updateMatrixWorld(true);
}
const bocaDoPeixe = (lx = 2.5) => PX_.G.localToWorld(_v.set(lx, 0, 0)).clone();

// ——— personagens ———
const ELENCO = {
  jonas: { pele: '#d9a47a', manto: '#2f8a8a', barra: '#f2c230', faixa: '#e6d3b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  capitao: { pele: '#c99a72', manto: '#6a4a8a', barra: '#f2c230', turbante: '#c0402a', turbante2: '#f2c230', cabelo: '#e8e4dc', estilo: 'curto', barba: '#e8e4dc' },
  rei: { pele: '#d9a87e', manto: '#6a3a9a', barra: '#f2c230', faixa: '#f2c230', coroa: '#f2c230', capa: '#b8323a', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  reiSaco: { pele: '#d9a87e', manto: '#a88a5e', saco: true, cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
};
const HD = { jonas: 2, capitao: 2, rei: 2, reiSaco: 2 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q, roll: 0 };
}
function pessoa(k, x, z, p, luzc, y = 0, s = 1, roll = 0) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(s); c.roll = roll;
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const ERGUE = { armL: 2.5, bendL: 0.3, armR: 2.5, bendR: 0.3 };
const CRUZA = { armL: 0.45, bendL: -2.55, armR: 0.45, bendR: -2.55 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const SEILA = { armL: 1.25, bendL: -0.9, armR: 1.25, bendR: -0.9 };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const PEITO = { armL: 0.3, bendL: -0.3, armR: 0.6, bendR: -2.4 };
const ABRE = { armL: 1.9, bendL: -0.2, armR: 1.9, bendR: -0.2 };
const APONTA_D = { armL: 0.3, bendL: -0.3, armR: 1.6, bendR: 0.05 };   // aponta para a direita da tela
const APONTA_E = { armL: 1.6, bendL: 0.05, armR: 0.3, bendR: -0.3 };   // aponta para a esquerda da tela

// figurantes com desenhos prontos (meia resolução)
const mkTx = (p, D) => { const cv = canvas(400, 500), g = cv.getContext('2d'); g.scale(0.5, 0.5); g.translate(100, 0); drawRobed(g, p, D); return tex(cv); };
const mkCard = () => { const geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return m; };
function figurante(m, x, z, map, luzc, y = 0, s = 1) { m.visible = true; m.position.set(x, y, z); m.scale.setScalar(s); m.material.map = map; m.material.needsUpdate = true; m.material.color.set(luzc); encara(m); }
// marinheiros
const MAR_D = [
  { pele: '#c99a72', manto: '#2a6aa8', barra: '#f2e6c8', turbante: '#e6d3b0', turbante2: '#2a6aa8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  { pele: '#b98a62', manto: '#c0402a', barra: '#f2e6c8', turbante: '#f2c230', turbante2: '#c0402a', cabelo: '#3a2418', estilo: 'curto' },
  { pele: '#e2b98f', manto: '#4a8a3a', barra: '#e6d3b0', cabelo: '#6b4a30', estilo: 'curto', barba: '#6b4a30' },
];
const MAR = MAR_D.map((D, i) => ({
  calmo: mkTx({ e: 'happy', look: 0.3, ...SOLTO }, D),
  panico: [0, 1, 2, 3].map(f => mkTx({ e: 'panico', look: i % 2 ? -0.6 : 0.6, ...ERGUE, walk: f * Math.PI / 2 }, D)),
  caixaPeito: mkTx({ e: 'focus', look: 0.4, armL: 0.6, bendL: -1.9, armR: 0.6, bendR: -1.9, caixa: 1 }, D),
  caixaCima: mkTx({ e: 'panico', look: 0.4, armL: 2.6, bendL: 0.3, armR: 2.6, bendR: 0.3, caixa: 1 }, D),
  solta: mkTx({ e: 'panico', look: 0.4, ...ERGUE }, D),
  palito: mkTx({ e: 'focus', look: i === 1 ? -0.7 : 0.7, armL: 0.3, bendL: -0.3, armR: 1.0, bendR: -1.7, palito: 'longo' }, D),
  palitoE: mkTx({ e: 'surprised', look: i === 1 ? -0.7 : 0.7, armL: 0.3, bendL: -0.3, armR: 1.0, bendR: -1.7, palito: 'longo' }, D),
  apontaD: mkTx({ e: 'surprised', look: 0.7, ...APONTA_D }, D),
  apontaE: mkTx({ e: 'surprised', look: -0.7, ...APONTA_E }, D),
  ergue: mkTx({ e: 'sad', look: 0.3, ...ERGUE }, D),
  espanto: mkTx({ e: 'surprised', look: 0.3, ...MAOS }, D),
  alivio: mkTx({ e: 'happy', look: 0, ...ABRE }, D),
  triste: mkTx({ e: 'sad', look: 0.4, ...SOLTO }, D),
}));
const MAR_M = [0, 1, 2].map(() => mkCard());
const mar = (i, pos, map, L) => figurante(MAR_M[i], pos.x, pos.z, map, L, pos.y);
// povo de Nínive
const POVO_D = [
  { pele: '#d9a87e', manto: '#c0402a', barra: '#f2c230', turbante: '#f2e6c8', turbante2: '#c0402a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  { pele: '#c99a72', manto: '#3a8ad0', cabelo: '#3a2418', estilo: 'longo', capuz: '#f2c230', cilios: true },
  { pele: '#b98a62', manto: '#e0a020', barra: '#7a3a9a', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  { pele: '#e2b98f', manto: '#5aa040', cabelo: '#6b4a30', estilo: 'longo', capuz: '#e85a8a', cilios: true },
  { pele: '#a87850', manto: '#d8602a', barra: '#e6d3b0', turbante: '#3a6ac0', turbante2: '#f2c230', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  { pele: '#d9a87e', manto: '#8a5ac0', cabelo: '#4a3020', estilo: 'longo', capuz: '#e6d3b0', cilios: true },
];
const SACO = '#a88a5e';
const POVO = POVO_D.map((D, i) => {
  const lado = i % 2 ? -1 : 1, Ds = { ...D, manto: SACO, barra: undefined, saco: true, turbante: undefined, capuz: D.capuz ? '#8a7048' : undefined };
  return {
    escuta: mkTx({ e: 'neutral', look: -0.5 * lado, ...SOLTO }, D),
    espanto: mkTx({ e: 'surprised', look: 0, ...MAOS }, D),
    serio: [0, 8, 16].map(a => mkTx({ e: 'sad', look: 0, aceno: a, ...SOLTO }, D)),
    saco: mkTx({ e: 'sad', blink: true, look: 0, sentado: true, lean: 12 * lado, aceno: 34, ...ORA, cinzas: 1 }, Ds),
    festa: mkTx({ e: 'happy', look: 0, ...ERGUE, cinzas: 1 }, Ds),
  };
});
const POVO_M = POVO_D.map(() => mkCard());
const povo = (i, x, z, map, L, y = 0) => figurante(POVO_M[i], x, z, map, L, y);

// ——— câmera ———
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1 || p0, l0, l1 || l0, fov]);
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a));
  cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k));
  cam.up.set(0, 1, 0);
  cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k), lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
// 1 · a aldeia; a luz chama Jonas; Nínive; ele disfarça e corre
P(0, 2.40, [VX + 1.0, 3.2, 13], [VX - 0.1, 2.1, 6.4], [VX - 0.1, 2.2, -1], [VX - 0.45, 2.5, -0.8], 48);
P(2.40, 4.04, [VX - 0.3, 2.0, 5.8], [VX - 0.35, 2.0, 5.4], [VX - 0.5, 2.5, -0.8], null, 48);
P(4.04, 5.36, [NX - 13, 9.0, 34], [NX - 12, 8.4, 31], [NX + 1, 6.5, -14], null, 50);
P(5.36, 9.04, [VX + 0.1, 2.0, 5.9], [VX + 0.3, 2.0, 5.6], [VX - 0.3, 2.4, -0.8], null, 48);
// 2 · o porto: paga a passagem e sobe no navio; o navio parte para longe
P(9.04, 10.72, [PX + 0.3, 2.2, 8.2], [PX + 0.4, 2.2, 7.8], [PX + 1.5, 1.6, 0.3], null, 50);
P(10.72, 12.12, [SX - 1.2, 3.4, 16], [SX + 0.3, 3.0, 15], [SX - 1.4, 2.4, 0], [SX + 0.1, 2.4, 0], 50);
// 3 · a tempestade
P(12.12, 15.28, [SX + 0.5, 3.6, 17], [SX + 0.2, 3.0, 14.5], [SX, 2.4, 0], [SX, 2.6, 0], 50);
P(15.28, 16.84, [SX + 1.4, 2.4, 10.8], [SX + 1.2, 2.4, 10.2], [SX + 0.4, 2.2, 0], null, 50);
// 4 · no convés (câmera presa ao barco, ver render): pânico; sorteio; todos apontam; confissão; jogam Jonas; o mar acalma
const DECKCAM = [
  [16.84, 18.24, [0.4, 2.6, 6.4], [0.3, 1.7, 0], 50],
  [18.24, 19.60, [0.35, 2.5, 7.4], [0.35, 1.6, 0], 48],
  [19.60, 21.28, [0.4, 2.6, 8.0], [0.4, 1.6, 0], 50],
  [21.28, 24.36, [0.75, 2.1, 3.9], [0.75, 1.6, 0], 48],
];
P(24.36, 25.68, [SX + 1.5, 2.6, 10.0], [SX + 1.5, 2.6, 9.6], [SX + 1.0, 1.8, 0], null, 50);
P(25.68, 28.56, [SX + 1.0, 3.0, 13], [SX + 0.6, 2.8, 12], [SX + 0.6, 2.2, 0], null, 50);
// 5 · debaixo d'água: Jonas afunda; o peixe enorme vem e engole
P(28.56, 31.44, [UX + 0.2, UY + 2.6, 5.8], [UX + 0.2, UY + 0.0, 5.4], [UX - 0.1, UY + 3.4, 0], [UX - 0.1, UY + 0.6, 0], 48);
P(31.44, 34.40, [UX + 2.0, UY + 0.9, 11.8], [UX + 1.2, UY + 0.9, 11.0], [UX + 2.0, UY + 0.7, 0], [UX + 0.9, UY + 0.7, 0], 50);
// 6 · dentro do peixe: três dias (a luz das frestas muda), sozinho, orando
P(34.40, 37.56, [IX + 1.2, 2.4, 5.0], [IX + 0.8, 2.2, 4.0], [IX - 0.2, 1.2, -3.5], null, 50);
P(37.56, 39.72, [IX + 0.2, 1.5, 0.2], [IX + 0.2, 1.5, -0.3], [IX, 1.1, -3.5], null, 48);
// 7 · a praia: o peixe cospe Jonas; vivo, todo acabado
P(39.72, 43.20, [BX + 0.6, 1.4, 9.6], [BX + 0.4, 1.4, 9.0], [BX - 0.4, 1.5, -3], [BX - 0.2, 1.4, -2], 50);
P(43.20, 45.44, [BX + 1.4, 1.25, 5.4], [BX + 1.3, 1.2, 5.0], [BX + 0.9, 1.0, 1.0], null, 46);
// 8 · Nínive: entra pelo portão; anuncia na praça; o povo leva a sério; roupa de saco; a destruição não vem

P(47.04, 48.92, [QX + 0.2, 2.2, 10.5], [QX + 0.2, 2.1, 9.8], [QX, 1.8, 0], null, 50);
P(48.92, 51.60, [QX, 1.6, 9.0], [QX, 1.6, 8.6], [QX, 1.2, 1.0], null, 50);
P(51.60, 52.80, [QX, 1.5, 9.0], [QX, 1.5, 8.8], [QX, 1.0, 1.0], null, 50);
P(52.80, 54.64, [QX, 4.0, 17], [QX, 3.6, 15.5], [QX, 4.5, -8], [QX, 5.0, -8], 50);
// 9 · Jonas emburrado no morro, olhando a cidade
P(54.64, 57.76, [NX + 3.2, 2.5, 37], [NX + 2.9, 2.3, 35.6], [NX + 1.6, 2.0, 26], [NX + 1.9, 1.8, 27], 46);

const AMB = {
  dia: { top: '#3a86e0', hor: '#f2e2c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },
  mar: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#6a8aa8', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },
  tempest: { top: '#262c3a', hor: '#5a6472', hs: '#b0b8c8', hg: '#3a4048', hi: 2.0, kc: '#c8d0e0', ki: 1.2, luz: '#d0d4e0' },
  raio: { top: '#5a6488', hor: '#a8b0c8', hs: '#e0e4ff', hg: '#5a6070', hi: 2.4, kc: '#e8ecff', ki: 1.8, luz: '#e8ecf8' },
  fundo: { top: '#6ad0f0', hor: '#0e3e70', hs: '#b8ecff', hg: '#1a4a7a', hi: 2.1, kc: '#c8f0ff', ki: 1.3, luz: '#d4ecf6' },
  barriga: { top: '#2a1020', hor: '#3a1828', hs: '#ffc8d8', hg: '#4a2030', hi: 1.5, kc: '#ffb8a8', ki: 0.8, luz: '#e4c4d0' },
  tarde: { top: '#5a6ab8', hor: '#f6b880', hs: '#ffe0c0', hg: '#7a5a48', hi: 2.2, kc: '#ffc890', ki: 2.0, luz: '#ffe6d0' },
  entardecer: { top: '#3a3a8a', hor: '#f08a60', hs: '#ffcfa8', hg: '#6a4a48', hi: 2.1, kc: '#ffa870', ki: 1.8, luz: '#ffdcc4' },
  ameaca: { top: '#3a3050', hor: '#9a8088', hs: '#d8c8d8', hg: '#5a4a50', hi: 2.0, kc: '#d8c8d8', ki: 1.4, luz: '#e6dce4' },
  ouro: { top: '#3a8ae0', hor: '#ffe0a0', hs: '#fff4dc', hg: '#8a7a58', hi: 2.5, kc: '#fff0c8', ki: 2.3, luz: '#fff8e6' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki;
  return a.luz;
}
const ambMix = (a, b, k) => { const o = {}; for (const c of Object.keys(a)) o[c] = typeof a[c] === 'number' ? lerp(a[c], b[c], k) : mixc(a[c], b[c], k); return o; };

// posição de Jonas no fim (corre pela praia ao entardecer): integra a velocidade
function jonasFinal(t) { let x = BX - 5.0; const dt = 0.01; for (let s = 57.76; s < t; s += dt) { const v = s < 60.32 ? 0.9 : s < 60.6 ? lerp(0.9, 2.6, (s - 60.32) / 0.28) : s < 62.5 ? 2.6 : Math.max(0, 2.6 * (1 - (s - 62.5) / 0.35)); x += v * Math.min(dt, t - s); } return x; }

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  // ——— câmera ———
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  // ——— reset ———
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.renderOrder = 0; c.roll = 0; }
  for (const a of [MAR_M, POVO_M]) a.forEach(m => m.visible = false);
  NAVIO.visible = false; AGUA.visible = false; PX_.G.visible = false; LUZ.visible = false; chuva.visible = false; SOMB.visible = false;
  RAIOS.forEach(r => r.g.visible = false); SPLASH.forEach(m => m.visible = false); ANEL.forEach(m => m.visible = false); CARGA.forEach(m => m.visible = false);
  BRILHOS.forEach(m => m.visible = false); RACHA.visible = false; BOLHAS.forEach(m => m.visible = false); PEIXINHOS.forEach(g => g.visible = false); PEDRA_Q.visible = t >= 47.04 && t < 48.92; NUVEM_M.position.set(QX, 16, -14); NUVEM_M.visible = true;
  scene.fog.color.set('#a0c0e0'); scene.fog.near = 300; scene.fog.far = 1000;
  nuvemMarMat.color.set('#ffffff'); nuvemMarMat.emissiveIntensity = 0.25;
  const noMar = t >= 10.72 && t < 28.56;

  // ——— ambiente (luz e céu) ———
  let A = AMB.dia;
  if (t >= 10.72 && t < 28.56) {
    const tormenta = ease(t, 12.3, 13.7) * (1 - ease(t, 26.68, 27.5));
    A = ambMix(AMB.mar, AMB.tempest, tormenta);
    const f = Math.max(flash(t, 14.16), flash(t, 16.0), flash(t, 20.5) * 0.6);
    if (f > 0) A = ambMix(A, AMB.raio, 0.4 * f);
    nuvemMarMat.color.set(mixc('#ffffff', '#4a5060', tormenta)); nuvemMarMat.emissiveIntensity = 0.25 * (1 - tormenta);
    scene.fog.color.set(A.hor); scene.fog.near = lerp(60, 14, tormenta); scene.fog.far = lerp(220, 90, tormenta);
  } else if (t >= 9.04 && t < 10.72) { A = AMB.mar; scene.fog.color.set(A.hor); scene.fog.near = 60; scene.fog.far = 220; }
  else if (t >= 28.56 && t < 34.40) { A = AMB.fundo; scene.fog.color.set('#1a5a8a'); scene.fog.near = 8; scene.fog.far = 42; }
  else if (t >= 34.40 && t < 39.72) A = AMB.barriga;
  else if (t >= 39.72 && t < 45.44) { A = ambMix(AMB.tarde, AMB.dia, 0.5); scene.fog.color.set(A.hor); scene.fog.near = 60; scene.fog.far = 220; }
  else if (t >= 47.04 && t < 52.80) A = t < 51.60 ? AMB.dia : AMB.ameaca;
  else if (t >= 52.80 && t < 54.64) A = ambMix(AMB.ameaca, AMB.ouro, ease(t, 53.1, 54.3));
  else if (t >= 54.64 && t < 57.76) A = AMB.tarde;
  else if (t >= 57.76) { A = AMB.entardecer; scene.fog.color.set(A.hor); scene.fog.near = 60; scene.fog.far = 220; }
  let L = ambiente(A);
  const chave = (t >= 2.40 && t < 4.04) || (t >= 18.24 && t < 24.36) || (t >= 30.24 && t < 34.4) || (t >= 37.56 && t < 39.72) || t >= 62.44;
  const B = s => !chave && blinkAt(t, s);

  if (t < 4.04) {
    // ——— 1 · a aldeia: Jonas passeando; "Deus virou pra Jonas": a luz acende no céu, perto e grande; ele olha, espantado ———
    const lo = ease(t, 1.68, 2.3), fala = t >= 3.04 ? 1 + 0.05 * Math.sin((t - 3.04) * Math.PI * 2 * 0.9) : 1;
    luzDeus(t, VX - 1.15, 4.3, -1.2, lo, fala);
    const x = lerp(VX + 0.9, VX - 0.2, ease(t, 0, 1.9)), anda = t < 1.9, viu = t >= 2.0;
    pessoa('jonas', x, 0.6, viu ? { e: t < 3.0 ? 'surprised' : 'focus', blink: false, look: -0.7, ...(t < 3.0 ? MAOS : SOLTO) }
      : { e: 'happy', blink: B(1), look: -0.5, ...SOLTO, ...(anda ? passo(t, 6) : {}) }, L);
  } else if (t < 5.36) {
    // ——— "Nínive": a cidade grande, com a muralha azul, o portão e o zigurate ———
  } else if (t < 9.04) {
    // ——— "fingiu que nem ouviu": olha para o lado, disfarçando; "correu": sai correndo para a direita ———
    luzDeus(t, VX - 1.15, 4.3, -1.2, 1, 1 + 0.03 * Math.sin(t * 2));
    const corre = t >= 8.28, x = corre ? lerp(VX - 0.2, VX + 3.6, clamp((t - 8.28) / 0.7)) : VX - 0.2;
    const p = corre ? { e: 'focus', blink: false, look: 0.9, armL: 1.0, bendL: -1.4, armR: 1.0, bendR: -1.4, ...passo(t, 13), lean: 6 }
      : t >= 6.64 ? { e: 'disfarca', blink: false, look: 0.6, armL: 0.12, bendL: 0.2, armR: 0.12, bendR: 0.2, lean: -3 + Math.sin(t * 3) * 2 }
      : { e: 'confuso', blink: B(1), look: -0.3, ...SOLTO };
    pessoa('jonas', x, 0.6, p, L);
  } else if (t < 10.72) {
    // ——— 2 · o porto: Jonas chega correndo, paga a passagem ao capitão e sobe pela prancha para o navio ———
    agua(t, 0.06); navio(PX + 0.5, -1.0, t, 0.5);
    const cheg = ease(t, 9.04, 9.4), paga = t >= 9.4 && t < 9.75, sobe = ease(t, 9.75, 10.6);
    let pos;
    if (t < 9.75) pos = V3(lerp(PX - 0.4, PX + 1.6, cheg), 0.9, lerp(2.2, 1.9, cheg));
    else { const d = noConvés(1.3, 0.5); pos = V3(lerp(PX + 1.6, d.x, sobe), lerp(0.9, d.y, sobe), lerp(1.9, d.z, sobe)); }
    const deuBolsa = t >= 9.62;
    pessoa('jonas', pos.x, pos.z, t < 9.4 ? { e: 'focus', blink: false, look: 0.6, bolsa: true, armL: 0.8, bendL: -1.2, armR: 0.9, bendR: -1.0, ...passo(t, 12) }
      : paga ? { e: 'happy', blink: false, look: 0.7, ...(deuBolsa ? SOLTO : { armL: 0.3, bendL: -0.3, armR: 1.35, bendR: -0.3, bolsa: true }) }
      : { e: 'happy', blink: B(1), look: -0.2, ...SOLTO, ...(t < 10.6 ? passo(t, 8) : {}) }, L, pos.y);
    pessoa('capitao', PX + 2.9, 1.7, { e: deuBolsa ? 'happy' : 'focus', blink: B(2), look: -0.7, ...(deuBolsa ? { armL: 0.6, bendL: -1.4, bolsa: 'e', armR: 0.3, bendR: -0.3 } : { armL: 1.3, bendL: -0.3, armR: 0.3, bendR: -0.3 }) }, L, 0.9);
  } else if (t < 12.12) {
    // ——— "pro outro lado do mundo": o navio navega para longe, vela cheia, sol ———
    agua(t, 0.08); brilhos(t, 1);
    const x = lerp(SX - 2.6, SX, (t - 10.72) / 1.4 * 0.5 + 0.5 * ease(t, 10.72, 12.12));
    navio(x, 0, t, 0.6);
    pessoa('jonas', ...(p => [p.x, p.z])(noConvés(1.3, 0.5)), { e: 'happy', blink: B(1), look: 0.6, ...SOLTO }, L, noConvés(1.3, 0.5).y);
    pessoa('capitao', ...(p => [p.x, p.z])(noConvés(-2.4, 0.4)), { e: 'happy', blink: B(2), look: 0.4, ...SOLTO }, L, noConvés(-2.4, 0.4).y);
  } else if (t < 28.56) {
    // ——— 3 · a tempestade no meio do mar ———
    const amp = lerp(0.08, 0.6, ease(t, 12.9, 14.3)) * (1 - ease(t, 26.68, 27.4) * 0.88);
    agua(t, amp, mixc('#3a86c8', '#2a4a68', ease(t, 12.3, 13.7) * (1 - ease(t, 26.68, 27.5))), mixc('#14467a', '#0e2238', ease(t, 12.3, 13.7) * (1 - ease(t, 26.68, 27.5))));
    if (t < 13.0 || t > 27.3) brilhos(t, t < 13 ? 1 - ease(t, 12.3, 13.0) : ease(t, 27.3, 28.0));
    const balanco = ease(t, 13.0, 14.3) * (1 - ease(t, 26.68, 27.4)) * (t >= 15.28 && t < 16.84 ? 1.5 : 1);
    navio(SX, 0, t, 1 + balanco * 0.6, balanco);
    chover(t, ease(t, 12.9, 13.8) * (1 - ease(t, 26.68, 27.1)));
    for (const [i, t0, x, z] of [[0, 14.16, SX - 9, -60], [1, 16.0, SX + 12, -64], [0, 20.5, SX - 12, -60]]) { const f = flash(t, t0); if (f > 0) { const r = RAIOS[i]; r.g.visible = true; r.g.position.set(x, 34, z); r.g.scale.setScalar(1.6); r.mat.opacity = 0.9 * f; } }
    RACHA.visible = t >= 16.0; if (RACHA.visible) RACHA.scale.set(1, clamp((t - 16.0) / 0.15, 0.05, 1), 1);
    const dc = DECKCAM.find(d => t >= d[0] && t < d[1]);
    if (dc) { // câmera presa ao navio (sobe e desce com ele; um pouco de inclinação)
      const [a, b, po, lo, fov] = dc, k = 0.6;
      cam.position.set(NAVIO.position.x + po[0], NAVIO.position.y * k + po[1], NAVIO.position.z + po[2]);
      cam.up.set(Math.sin(NAVIO.rotation.z * 0.25), 1, 0).normalize();
      cam.lookAt(NAVIO.position.x + lo[0], NAVIO.position.y * k + lo[1], NAVIO.position.z + lo[2]); cam.fov = fov; cam.updateProjectionMatrix();
      if (t >= 16.84 && t < 18.24) {
        // "a tripulação em pânico": correm de um lado para o outro; jogam a carga no mar
        const fr = i => MAR[i].panico[Math.floor(t * 8 + i) % 4];
        mar(0, noConvés(-1.3 + Math.sin(t * 2.2) * 0.5, 0.2), fr(0), L);
        const j1 = 17.3, j2 = 17.9;
        mar(1, noConvés(1.6, 0.3), t < j1 - 0.35 ? MAR[1].caixaPeito : t < j1 ? MAR[1].caixaCima : MAR[1].solta, L);
        mar(2, noConvés(-0.2, -0.2), t < j2 - 0.35 ? MAR[2].caixaPeito : t < j2 ? MAR[2].caixaCima : t < j2 + 0.4 ? MAR[2].solta : fr(2), L);
        for (const [ci, tj, lx] of [[0, j1, 1.6], [1, j2, -0.2]]) if (t >= tj) { const k2 = clamp((t - tj) / 0.9); const p0 = noConvés(lx, 0.25, 2.0);
          const c = CARGA[ci]; c.visible = true; c.position.set(p0.x + k2 * 0.6, p0.y + 1.6 * Math.sin(Math.PI * k2 * 0.8) - k2 * k2 * 3.2, p0.z - k2 * 3.2); c.rotation.set(k2 * 4, k2 * 3, 0); }
      } else if (t < 19.60) {
        // o sorteio: o capitão estende o punho com os palitos; os marinheiros já têm palitos compridos; Jonas (acabou de acordar) tira o curto
        const tira = t >= 18.7, saiu = t >= 19.04;
        pessoa('capitao', ...(p => [p.x, p.z, ])(noConvés(-0.35, 0.45)), { e: saiu ? 'surprised' : 'focus', blink: false, look: 0.7, armL: 0.3, bendL: -0.3, armR: 1.25, bendR: -0.5, palitos: saiu ? 1 : 2 }, L, noConvés(-0.35, 0.45).y);
        pessoa('jonas', ...(p => [p.x, p.z])(noConvés(0.85, 0.45)), saiu ? { e: 'surprised', blink: false, look: -0.4, armL: 2.3, bendL: 0.2, palito: 'curto', palitoMao: 'e', armR: 0.3, bendR: -0.3 }
          : tira ? { e: 'focus', blink: false, look: -0.7, armL: 1.35, bendL: -0.3, armR: 0.3, bendR: -0.3 } : { e: 'boceja', blink: false, look: 0, ...SOLTO }, L, noConvés(0.85, 0.45).y);
        mar(0, noConvés(-1.35, -0.25), saiu ? MAR[0].palitoE : MAR[0].palito, L);
        mar(1, noConvés(1.95, -0.25), saiu ? MAR[1].palitoE : MAR[1].palito, L);
      } else if (t < 21.28) {
        // "quem tinha trazido aquele caos": todos apontam para Jonas, que fica sem graça
        const caos = t >= 20.32;
        pessoa('jonas', ...(p => [p.x, p.z])(noConvés(0.45, 0.5)), caos ? { e: 'sad', blink: false, look: 0, armL: 2.3, bendL: 0.2, palito: 'curto', palitoMao: 'e', armR: 0.6, bendR: -2.4 }
          : { e: 'surprised', blink: false, look: 0, armL: 2.3, bendL: 0.2, palito: 'curto', palitoMao: 'e', armR: 0.3, bendR: -0.3 }, L, noConvés(0.45, 0.5).y);
        pessoa('capitao', ...(p => [p.x, p.z])(noConvés(-0.75, 0.3)), { e: 'angry', blink: false, look: 0.8, ...APONTA_D, rubor: 0.5 }, L, noConvés(-0.75, 0.3).y);
        mar(0, noConvés(-1.7, -0.3), MAR[0].apontaD, L);
        mar(1, noConvés(1.6, 0.25), MAR[1].apontaE, L);
        mar(2, noConvés(2.5, -0.3), MAR[2].apontaE, L);
      } else {
        // "Jonas confessa tudo": mão no peito, triste; "me joga no mar": aponta para o mar, decidido
        const conf = t >= 21.8 && t < 22.64, manda = t >= 23.23;
        pessoa('jonas', ...(p => [p.x, p.z])(noConvés(0.75, 0.5)), manda ? { e: 'focus', blink: false, look: -0.8, ...APONTA_E }
          : conf ? { e: 'sad', blink: false, look: 0, ...PEITO, aceno: 10 * Math.sin(clamp((t - 21.9) * 5, 0, Math.PI)) }
          : { e: talk(t, 22.64, 23.2) || talk(t, 21.3, 21.8) ? 'talk' : 'sad', blink: false, look: 0, ...PEITO }, L, noConvés(0.75, 0.5).y);
      }
    } else if (t < 16.84) {
      // tempestade vista de fora: marinheiros no convés; o capitão no leme
      const pan = t >= 13.4;
      mar(0, noConvés(-1.0 + (pan ? Math.sin(t * 2.4) * 0.6 : 0), 0.3), pan ? MAR[0].panico[Math.floor(t * 8) % 4] : MAR[0].calmo, L);
      mar(1, noConvés(1.9, 0.2), pan ? MAR[1].panico[Math.floor(t * 8 + 2) % 4] : MAR[1].calmo, L);
      pessoa('capitao', ...(p => [p.x, p.z])(noConvés(-2.4, 0.35)), { e: pan ? 'panico' : 'happy', blink: false, look: 0.5, ...(pan ? ERGUE : SOLTO) }, L, noConvés(-2.4, 0.35).y);
      if (t >= 15.28) { for (const [b, t0] of [[0, 15.35], [8, 16.05]]) { const k = (t - t0) / 0.7; if (k > 0 && k < 1) { const p = noConvés(3.6, 1.0, -0.4); respingo(p.x, p.y, p.z + 0.4, k, 1.0, b); } } }
    } else if (t < 25.68) {
      // "quando fazem isso": os marinheiros erguem Jonas, balançam e o soltam; ele cai na água do lado de cá
      const lev = ease(t, 24.4, 24.8), bal = t >= 24.8 && t < 25.16 ? Math.sin((t - 24.8) / 0.36 * Math.PI * 2) * 0.18 : 0, voa = clamp((t - 25.16) / 0.45);
      mar(0, noConvés(0.25, 0.45), MAR[0].ergue, L);
      mar(1, noConvés(1.75, 0.45), MAR[1].ergue, L);
      const p0 = noConvés(1.0 + bal, 0.55, 0.95 * lev);
      if (voa <= 0) pessoa('jonas', p0.x, p0.z, { e: 'sereno', look: 0, ...ERGUE }, L, p0.y);
      else { const x = p0.x + voa * 0.5, z = p0.z + voa * 2.4, y = p0.y + Math.sin(Math.PI * voa * 0.6) * 0.8 - voa * voa * 3.6;
        pessoa('jonas', x, z, { e: 'sereno', look: 0, ...ERGUE, semSombra: true }, L, y); }
      const xe = p0.x + 0.5, ze = p0.z + 2.4, ke = (t - 25.48) / 0.8;
      respingo(xe, onda(xe, ze), ze, ke, 0.9, 0); if (t >= 25.48) aneis(xe, ze, (t - 25.48) / 2.5);
    } else {
      // "na hora o mar acalma": a chuva para, as ondas baixam, o céu abre; os marinheiros aliviados
      const p = noConvés(1.5, 0.55); const xe = p.x, ze = p.z + 2.4; aneis(xe, ze, (t - 25.48) / 2.5);
      const ok = t >= 27.0;
      mar(0, noConvés(0.0, 0.4), ok ? MAR[0].alivio : MAR[0].espanto, L);
      mar(1, noConvés(1.4, 0.4), ok ? MAR[1].alivio : MAR[1].espanto, L);
      mar(2, noConvés(2.6, 0.0), ok ? MAR[2].alivio : MAR[2].triste, L);
      pessoa('capitao', ...(q => [q.x, q.z])(noConvés(-1.3, 0.3)), { e: ok ? 'happy' : 'surprised', blink: B(2), look: 0.6, ...(ok ? ABRE : MAOS) }, L, noConvés(-1.3, 0.3).y);
    }
  } else if (t < 34.40) {
    // ——— 5 · debaixo d'água ———
    const XJ = UX - 0.6;
    ALGAS.forEach((g, i) => g.rotation.z = Math.sin(t * 1.4 + i) * 0.12);
    RAIOS_SOL.forEach((m, i) => { m.material.opacity = 0.07 + 0.04 * Math.sin(t * 0.8 + i); });
    PEIXINHOS.forEach((g, i) => { g.visible = true; const x = UX + 8 - ((t * (1.2 + rnd(i) * 0.6) + rnd(i * 3) * 20) % 20), y = UY - 3 + rnd(i * 5) * 7, z = -5 - rnd(i * 7) * 4; g.position.set(x, y + Math.sin(t * 2 + i) * 0.2, z); g.rotation.y = Math.PI; g.scale.setScalar(0.9); });
    const yJ = t < 31.44 ? lerp(UY + 1.9, UY - 0.9, ease(t, 28.56, 30.8)) : UY - 0.9;
    const bob = Math.sin(t * 2.2) * 0.06;
    BOLHAS.forEach((m, i) => { const k = ((t * 0.5 + rnd(i)) % 1); m.visible = true; m.position.set(XJ + (rnd(i * 3) - .5) * 1.2 + Math.sin(t * 3 + i) * 0.1, yJ + 1.6 + k * 4, 0.3 + (rnd(i * 5) - .5) * 0.6); });
    if (t < 31.44) {
      // "só que ele afunda": desce devagar, bolhas; "não… para": olha para a direita, espantado (lá no fundo, uma sombra grande)
      const nao = t >= 30.24;
      pessoa('jonas', XJ, 0.3, nao ? { e: t < 30.8 ? 'panico' : 'surprised', blink: false, look: 0.8, ...MAOS } : { e: 'surprised', blink: false, look: 0, armL: 2.1 + Math.sin(t * 3) * 0.2, bendL: 0.4, armR: 2.1 - Math.sin(t * 3) * 0.2, bendR: 0.4 }, L, yJ + bob);
      if (t >= 29.8) peixe(t, { x: UX + 6.5 - (t - 29.8) * 0.8, y: UY + 0.4, z: -16, ry: Math.PI, s: 1.15, boca: 0, olho: 1 });
    } else {
      // "um peixe enorme": vem da direita, grande ao lado do Jonas pequeno; "engole Jonas inteiro": a boca abre e fecha em volta dele
      const s = 1.15, FX = XJ + 2.5 * s;
      const fx = t < 32.64 ? lerp(FX + 10, FX + 2.6, ease(t, 31.44, 32.64)) : t < 33.0 ? lerp(FX + 2.6, FX, ease(t, 32.64, 33.0)) : lerp(FX, FX - 1.8, ease(t, 33.0, 34.4));
      const boca = t < 32.0 ? 0.15 * ease(t, 31.6, 31.95) : t < 32.75 ? lerp(0.15, 1, ease(t, 32.0, 32.55)) : 1 - ease(t, 32.75, 33.02);
      const comeu = t >= 33.02;
      peixe(t, { x: fx, y: UY + 0.1, z: 0, ry: Math.PI, s, boca, olho: comeu ? 0.35 : 1, cheio: comeu ? ease(t, 33.1, 33.5) : 0 });
      if (!comeu) { const xj = t < 32.75 ? XJ : bocaDoPeixe(2.3).x; pessoa('jonas', xj, 0.3, { e: 'surprised', blink: false, look: 0.8, armL: 1.9, bendL: -0.2, armR: 1.9, bendR: -0.2 }, L, UY - 0.9 + bob); }
      BOLHAS.forEach((m, i) => { if (comeu) { const k = ((t * 0.6 + rnd(i)) % 1); m.position.set(fx - 3.0 * s + (rnd(i * 3) - .5) * 1.0, UY + 1.8 + k * 4, 1.2 + (rnd(i * 5) - .5) * 0.6); } });
    }
  } else if (t < 39.72) {
    // ——— 6 · dentro do peixe: escuro com brilho suave; a luz das frestas sobe e desce três vezes (três dias) ———
    const dias = t >= 34.56 && t < 39.06 ? 0.5 - 0.5 * Math.cos((t - 34.56) / 1.5 * Math.PI * 2) : t >= 39.06 ? 0.3 * ease(t, 39.06, 39.7) : 0;
    FRESTAS.forEach(m => m.material.opacity = 0.25 + 0.7 * dias);
    MANCHA_LUZ.material.opacity = 0.12 + 0.4 * dias; BOCA_LUZ.material.opacity = 0.15 + 0.75 * dias;
    hemi.intensity = A.hi + 0.25 * dias;
    L = mixc(L, '#ffe8c8', 0.4 * dias);
    if (t < 36.06) {
      pessoa('jonas', IX, -3.5, { e: 'sad', blink: B(1), look: Math.sin(t * 1.3) * 0.7, sentado: true, ...CRUZA }, L);
    } else if (t < 37.56) {
      // deitado no chão, dormindo (o cartão gira em volta dos pés e deita para a esquerda)
      pessoa('jonas', IX + 0.9, -3.5, { e: 'sleep', look: 0, ...SOLTO, semSombra: true }, L, 0.4, 1, Math.PI / 2);
    } else {
      const rep = t >= 38.16;
      pessoa('jonas', IX, -3.5, { e: rep ? (t < 39.0 ? 'focus' : 'sereno') : 'sereno', blink: false, look: rep && t < 39.0 ? -0.3 : 0, sentado: true, ...ORA, brilho: 0.3 + 0.5 * ease(t, 38.4, 39.5) }, L);
    }
  } else if (t < 45.44) {
    // ——— 7 · a praia: o peixe aparece; "cospe ele na praia": Jonas sai voando da boca e cai sentado na areia; "vivo", "todo acabado" ———
    agua(t, 0.07); brilhos(t, 0.8);
    const fy = t < 44.6 ? lerp(-3.2, 0.1, ease(t, 40.3, 41.3)) : lerp(0.1, -3.4, ease(t, 44.6, 45.4));
    const boca = t < 41.7 ? 0.12 : t < 42.08 ? lerp(0.12, 1, ease(t, 41.7, 42.05)) : 1 - ease(t, 42.55, 42.9);
    peixe(t, { x: BX - 2.6, y: fy, z: -6.8, ry: -0.55, s: 1.0, boca, olho: t >= 42.9 ? 0.35 : 1 });
    const aterra = V3(BX + 1.0, 0.15, 1.2);
    if (t >= 42.08) {
      const k = clamp((t - 42.08) / 0.52);
      if (k < 1) { const b = bocaDoPeixe(2.4), x = lerp(b.x, aterra.x, k), z = lerp(b.z, aterra.z, k), y = lerp(b.y - 1.0, aterra.y, k) + 3.0 * 4 * k * (1 - k);
        const th = -k * Math.PI * 2;
        pessoa('jonas', x + Math.sin(th) * 1.0, z, { e: 'surprised', blink: false, look: 0, ...ERGUE, semSombra: true, alga: 1 }, L, y + 1.0 - Math.cos(th) * 1.0, 1, th);
        if (k > 0.45) { SOMB.visible = true; SOMB.position.set(x, 0.17, z); SOMB.scale.setScalar(0.6 + (1 - (y - 0.15) / 3) * 0.6); SOMB.material.opacity = 0.35 * (1 - (y - 0.15) / 4); } }
      else {
        const q = t - 42.6, quica = q < 0.3 ? Math.abs(Math.sin(q / 0.3 * Math.PI)) * 0.14 : 0;
        const vivo = t >= 43.48, acab = t >= 44.2;
        pessoa('jonas', aterra.x, aterra.z, acab ? { e: 'tired', blink: false, look: 0, sentado: true, armL: 0.15, bendL: 0, armR: 0.15, bendR: 0, alga: 1, pingos: t * 0.7 }
          : vivo ? { e: 'surprised', blink: false, look: 0, sentado: true, ...MAOS, alga: 1, pingos: t * 0.7 }
          : { e: 'tonto', blink: false, look: 0, sentado: true, ...SOLTO, alga: 1, estrelas: t * 0.8, pingos: t * 0.7 }, L, aterra.y + quica);
        if (q < 0.5) respingo(aterra.x, 0.2, aterra.z, q / 0.5, 0.5, 8);
      }
    }
    if (t >= 40.3 && t < 41.6) respingo(BX - 1.2, 0.1, -6.0, (t - 40.3) / 1.0, 1.2, 0);
  } else if (t < 47.04) {
    // ——— 8 · "aí Jonas vai pra Nínive": anda até o portão grande e entra ———
    const k = (t - 45.44) / 1.6, x = lerp(NX - 0.9, NX - 0.2, k), z = lerp(0.8, -3.2, k);
    cam.position.set(x + 0.7, 1.6, z + 4.4); cam.up.set(0, 1, 0); cam.lookAt(x + 0.2, 2.3, z - 4); cam.fov = 52; cam.updateProjectionMatrix();
    pessoa('jonas', x, z, { e: 'focus', blink: B(1), look: 0.3, ...SOLTO, ...passo(t, 7) }, L);
  } else if (t < 48.92) {
    // "anuncia que a cidade ia cair": Jonas na pedra, braço para o alto, falando; o povo em volta; o rei na escada do palácio
    const cair = t >= 48.24;
    pessoa('jonas', QX, 0.0, { e: talk(t, 47.04, 48.9) ? 'talk' : 'focus', blink: false, look: 0, ...(cair ? { armL: 1.3, bendL: 0.9, armR: 1.3, bendR: 0.9 } : { armL: 0.3, bendL: -0.3, armR: 2.6, bendR: 0.2 }) }, L, 0.5);
    pessoa('rei', QX - 2.3, -5.7, { e: 'surprised', blink: B(3), look: 0.6, ...SOLTO }, L, 1.2);
    const pos = [[QX - 1.5, 2.2], [QX + 1.5, 2.2], [QX - 2.4, 0.9], [QX + 2.4, 0.9], [QX - 1.7, -1.7], [QX + 1.8, -1.9]];
    pos.forEach(([x, z], i) => povo(i, x, z, POVO[i].escuta, L));
  } else if (t < 51.60) {
    // "geral leva a sério": espanto; depois assentem, sérios; o rei no meio
    const serio = t >= 50.28, ac = serio ? Math.abs(Math.sin((t - 50.28) * Math.PI * 1.3)) : 0, fr = ac < 0.33 ? 0 : ac < 0.66 ? 1 : 2;
    pessoa('rei', QX, 0.9, serio ? { e: 'sad', blink: false, look: 0, ...MAOS, aceno: ac * 16 } : { e: 'surprised', blink: false, look: 0, ...MAOS }, L);
    const pos = [[QX - 1.15, 1.7], [QX + 1.15, 1.7], [QX - 0.6, -0.2], [QX + 0.6, -0.2]];
    pos.forEach(([x, z], i) => povo(i, x, z, serio ? POVO[i].serio[fr] : POVO[i].espanto, L));
  } else if (t < 52.80) {
    // "muda de atitude": roupa de saco, cinza na cabeça, ajoelhados e curvados; o rei tirou a coroa
    pessoa('reiSaco', QX, 0.9, { e: 'sad', blink: true, look: 0, sentado: true, aceno: 34, ...ORA, cinzas: 1, coroaChao: true }, L);
    const pos = [[QX - 1.15, 1.7], [QX + 1.15, 1.7], [QX - 0.6, -0.2], [QX + 0.6, -0.2]];
    pos.forEach(([x, z], i) => povo(i, x, z, POVO[i].saco, L));
  } else if (t < 54.64) {
    // "a destruição não vem": a nuvem escura sobe e vai embora, o céu fica dourado; o povo se levanta, feliz
    const vai = ease(t, 53.0, 54.4);
    NUVEM_M.position.set(QX + vai * 10, 16 + vai * 22, -14 - vai * 30);
    const fest = t >= 53.7;
    pessoa('reiSaco', QX, 1.0, fest ? { e: 'happy', blink: false, look: 0, ...ERGUE, cinzas: 1, coroaChao: true } : { e: 'sad', blink: true, look: 0, sentado: true, aceno: 34, ...ORA, cinzas: 1, coroaChao: true }, L);
    const pos = [[QX - 1.3, 1.9], [QX + 1.3, 1.9], [QX - 2.4, 0.9], [QX + 2.4, 0.9], [QX - 1.5, -0.6], [QX + 1.6, -0.7]];
    pos.forEach(([x, z], i) => povo(i, x, z, fest ? POVO[i].festa : POVO[i].saco, L));
  } else if (t < 57.76) {
    // ——— 9 · "Jonas fica irritado": no morro, de braços cruzados e rosto vermelho; "sentado de mau humor", à sombra da planta ———
    const chega = ease(t, 54.64, 55.2), sent = t >= 56.32;
    const x = lerp(NX + 1.55, NX + 2.1, chega), z = lerp(30.9, 30.4, chega), yM = -4.4 + 5.4 * Math.sqrt(Math.max(0, 1 - ((x - NX - 2) / 7.8) ** 2 - ((z - 30) / 6) ** 2));
    pessoa('jonas', x, z, sent ? { e: 'angry', blink: false, look: 0.2, sentado: true, ...CRUZA, rubor: 1 }
      : t >= 55.2 ? { e: 'angry', blink: false, look: 0.5, ...CRUZA, rubor: 1, bob: t < 55.6 ? -Math.abs(Math.sin((t - 55.2) * 16)) * 0.01 : 0 }
      : { e: 'angry', blink: B(1), look: 0.6, ...SOLTO, ...passo(t, 8) }, L, yM - 0.01);
  } else {
    // ——— 10 · o fim: Jonas sai andando pela praia ao entardecer, pensativo; "fugir parece fácil": dispara correndo;
    //      "até a vida te alcançar": o peixe salta do mar logo atrás dele; Jonas para, espantado, e acaba rindo sem graça ———
    const jx = jonasFinal(t), corre = t >= 60.32 && t < 62.75;
    if (t < 62.44) {
      const cx = jx - 0.2;
      cam.position.set(cx, 1.65, 7.0); cam.up.set(0, 1, 0); cam.lookAt(cx + 0.5, 1.5, -2); cam.fov = 46; cam.updateProjectionMatrix();
    } else {
      const xs = jonasFinal(62.9), k = ease(t, 63.2, 64.1);
      cam.position.set(xs - 0.2, lerp(1.65, 1.5, k), lerp(7.0, 5.4, k)); cam.up.set(0, 1, 0); cam.lookAt(xs + 0.2, lerp(1.6, 1.35, k), -2); cam.fov = 46; cam.updateProjectionMatrix();
    }
    agua(t, 0.07, '#4a7ab0', '#2a3a6a'); brilhos(t, 0.6);
    const pensa = t >= 58.77 && t < 60.32;
    let p;
    if (t < 60.32) p = { e: pensa ? 'confuso' : 'focus', blink: B(1), look: pensa ? -0.7 : 0.4, ...SOLTO, ...passo(t, 6) };
    else if (corre) p = { e: 'happy', blink: false, look: 0.8, armL: 1.0, bendL: -1.4, armR: 1.0, bendR: -1.4, ...passo(t, 13), lean: 5 };
    else p = t < 63.28 ? { e: 'surprised', blink: false, look: 0.7, ...MAOS } : { e: 'focus', blink: false, look: -0.6, armL: 0.3, bendL: -0.3, armR: 2.9, bendR: 0.9 };
    pessoa('jonas', jx, 1.2, p, L, 0.15);
    // o salto do peixe (câmera baixa: água atrás e na frente dele)
    if (t >= 62.44) {
      const xs = jonasFinal(62.9), k = clamp((t - 62.44) / 1.2);
      if (k < 1) { const x = xs + 3.0 + 3.2 * k, y = -2.2 + 4 * 8.4 * k * (1 - k), dy = 4 * 8.4 * (1 - 2 * k) / 3.2;
        peixe(t, { x, y, z: -24, ry: 0, rz: Math.atan(dy) * 0.6, s: 0.65, boca: 0.3, olho: 0.35 }); }
      respingo(xs + 3.4, 0.0, -23.5, (t - 62.55) / 0.8, 1.2, 0);
      respingo(xs + 6.0, 0.0, -23.5, (t - 63.45) / 0.7, 1.2, 8);
    }
  }
  for (const c of Object.values(cards)) if (c.m.visible) { encara(c.m); c.m.rotation.z = c.roll; }
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
