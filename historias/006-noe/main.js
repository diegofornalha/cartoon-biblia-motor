// 003 · Noé e o dilúvio — estilo Cartoon 3D. Deus aparece só como luz. Ninguém se afoga: só chuva, água subindo e a arca.
// Linha do tempo = narração (003_noe-diluvio.mp3); cada evento cai no segundo da palavra dele.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 62.56;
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
const somar = (c, o = 0.3) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });

// ——— céu (acompanha a câmera) ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sol: { value: 0 } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; uniform float sol; varying vec3 vd;
    void main(){ float y = clamp(vd.y,0.,1.); vec3 c = mix(hor, top, pow(y, .55));
      vec3 sd = normalize(vec3(.55,.08,1.)); float d = dot(vd, sd);
      c = mix(c, vec3(1.,.88,.62), smoothstep(.9975,.998,d)*sol); c += vec3(1.,.55,.28)*smoothstep(.93,.998,d)*sol*.45;
      gl_FragColor = vec4(c,1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const luzCone = new THREE.PointLight('#fff2d0', 0, 12, 1.3); scene.add(luzCone);

// ——— lugar 1 (x ≈ 0): a cidade (x ≈ -24) e o canteiro da arca (x ≈ 4) ———
const TC = [-24, 0], ARK = [4, -6];
{
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), toon('#b9a479')); chao.rotation.x = -Math.PI / 2; add(scene, chao, 0, 0, 0, 0);
  const grama = new THREE.Mesh(new THREE.CircleGeometry(14, 32), toon('#8fa860')); grama.rotation.x = -Math.PI / 2; add(scene, grama, ARK[0] + 2, 0.01, ARK[1] + 2, 0);
  for (const [x, z, r, h, c] of [[-60, -70, 26, 14, '#a08a68'], [30, -80, 30, 18, '#93805f'], [-10, -100, 40, 22, '#a08a68'], [70, -60, 22, 12, '#8d7a58']]) add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), toon(c)), x, h / 2, z, 0.15);
}
// casas de barro (vazias)
const casa = (x, z, w, h, d, c) => {
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(w, h, d), toon(c)), x, h / 2, z, 0.05);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, 0.22, d + 0.2), toon('#9a7a58')), x, h + 0.11, z, 0.03);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.4, 0.06), toon('#4a3326')), x - w * 0.18, 0.7, z + d / 2 + 0.02, 0);
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.5, 0.06), toon('#4a3326')), x + w * 0.25, h * 0.62, z + d / 2 + 0.02, 0);
};
for (const [x, z, w, h, d, c] of [[-30, -6, 3.4, 2.8, 3, '#d8b88a'], [-24.5, -8, 3, 3.4, 3, '#cfa878'], [-18.5, -6.5, 3.2, 2.6, 3, '#dcc09a'], [-34, 0.5, 3, 2.6, 3, '#cfa878'],
  [-14.5, -2.5, 2.8, 2.4, 2.8, '#d8b88a'], [-31, 7, 3.2, 3, 3, '#dcc09a'], [-38, -9, 3.6, 3.6, 3, '#d8b88a'], [-27, -14, 3.6, 3.2, 3, '#cfa878'], [-20, -14, 3, 2.8, 3, '#d8b88a']]) casa(x, z, w, h, d, c);
// palmeiras e árvores
const palmeira = (x, z, s) => {
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.1 * s, 0.16 * s, 3 * s, 7), toon('#7a5a3a')); tr.rotation.z = 0.08; add(scene, tr, x, 1.5 * s, z, 0.02);
  for (let k = 0; k < 6; k++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.9 * s, 8, 6), toon(k % 2 ? '#4f8a3a' : '#5f9a44')); f.scale.set(1, 0.18, 0.35); f.rotation.y = k * 1.05; f.rotation.z = -0.35; add(scene, f, x + Math.cos(k * 1.05) * 0.6 * s, 3.05 * s, z - Math.sin(k * 1.05) * 0.6 * s, 0.01); }
};
for (const [x, z, s] of [[-31.5, 3.5, 1], [-17, 4, 0.9], [-36, -4, 1.1], [-12, -9, 1], [14, -12, 1.1], [-6, -14, 1]]) palmeira(x, z, s);
// banca do mercado
const FRUTAS = [];
{ add(scene, new THREE.Mesh(new THREE.BoxGeometry(2, 0.9, 0.9), toon('#8a5a34')), -27.4, 0.45, -2.2, 0.03);
  for (let k = 0; k < 6; k++) FRUTAS.push(add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), toon(['#e0453c', '#f2a030', '#7ac45a'][k % 3])), -28.1 + k * 0.28, 1.0, -2.1, 0.01));
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.08, 1.3), toon('#c85a4a')), -27.4, 2.0, -2.2, 0.02);
  for (const dx of [-1, 1]) add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.1, 6), toon('#6a4a2a')), -27.4 + dx, 1.45, -1.7, 0.01); }

// ——— a arca (o mesmo grupo vai do canteiro para a água e para o monte) ———
const arca = new THREE.Group(); scene.add(arca);
const AL = 12, Y0 = 0.4, HH = 2.6, WB = 1.4, WT = 2.1, TILT = Math.atan((WT - WB) / HH);
const wAt = h => WB + (WT - WB) * h / HH;
const madeira = toon('#a8743e'), madeira2 = toon('#93622f'), escura = toon('#5a3a22');
const blocos = [];
for (const x of [-4.5, -1.5, 1.5, 4.5]) blocos.push(add(arca, new THREE.Mesh(new THREE.BoxGeometry(0.7, Y0, 2.2), toon('#8a8478')), x, Y0 / 2, 0, 0.02));
const quilha = add(arca, new THREE.Mesh(new THREE.BoxGeometry(AL + 0.4, 0.28, 2.8), escura), 0, Y0 + 0.14, 0, 0.03);
// costelas: dois postes inclinados por posição (crescem de baixo para cima)
const costelas = [];
for (let i = 0; i < 9; i++) {
  const x = -AL / 2 + 0.3 + i * (AL - 0.6) / 8, par = [];
  for (const s of [-1, 1]) {
    const piv = new THREE.Group(); piv.position.set(x, Y0 + 0.2, s * WB); piv.rotation.x = s * TILT; arca.add(piv);
    const g = new THREE.BoxGeometry(0.22, HH + 0.3, 0.22); g.translate(0, (HH + 0.3) / 2, 0);
    contorno(add(piv, new THREE.Mesh(g, escura), 0, 0, 0, 0), 0.03); par.push(piv);
  }
  const viga = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 2 * WT + 0.6), escura); add(arca, viga, x, Y0 + 0.4 + HH, 0, 0.03); par.viga = viga;
  costelas.push(par);
}
// tábuas: 7 fileiras, cada uma com os dois costados e as duas pontas
const fileiras = [];
for (let k = 0; k < 7; k++) {
  const h = (k + 0.5) * HH / 7, y = Y0 + 0.28 + h, w = wAt(h), row = { lados: [], pontas: [] };
  for (const s of [-1, 1]) {
    const m = add(arca, new THREE.Mesh(new THREE.BoxGeometry(AL, HH / 7 - 0.03, 0.14), k % 2 ? madeira : madeira2), 0, y, s * (w + 0.05), 0.025); m.rotation.x = s * TILT; row.lados.push(m);
    const p = add(arca, new THREE.Mesh(new THREE.BoxGeometry(0.14, HH / 7 - 0.03, 2 * w + 0.2), k % 2 ? madeira : madeira2), s * (AL / 2 + 0.02), y, 0, 0.025); row.pontas.push(p);
  }
  fileiras.push(row);
}
// convés, cabine com telhado e janelinhas
const topo = new THREE.Group(); arca.add(topo);
{
  const yT = Y0 + 0.28 + HH;
  add(topo, new THREE.Mesh(new THREE.BoxGeometry(AL + 0.2, 0.16, 2 * WT + 0.3), madeira2), 0, yT, 0, 0.03);
  add(topo, new THREE.Mesh(new THREE.BoxGeometry(AL * 0.66, 1.5, 2.8), toon('#b8844a')), 0, yT + 0.83, 0, 0.04);
  const tel = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, AL * 0.72, 3), toon('#7a4a2a')); tel.rotation.z = Math.PI / 2; tel.rotation.x = Math.PI / 2; tel.scale.set(1, 1, 0.6);
  add(topo, tel, 0, yT + 1.58 + 0.5, 0, 0.04);
  for (let i = 0; i < 5; i++) add(topo, new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.4, 0.05), toon('#3a2618')), -3.2 + i * 1.6, yT + 1.0, 1.42, 0);
}
// a porta (escura) e a rampa que gira na base da porta
const DOORX = 2.4, PH = 0.55;
const portaVao = add(arca, new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.9, 0.06), toon('#2e1e14')), DOORX, Y0 + 0.28 + PH + 0.95, wAt(PH + 0.95) + 0.14, 0); portaVao.rotation.x = TILT;
const rampa = new THREE.Group(); rampa.position.set(DOORX, Y0 + 0.28 + PH, wAt(PH) + 0.2); arca.add(rampa);
{ const g = new THREE.BoxGeometry(2.5, 0.12, 2.1); g.translate(0, 0, 1.05); contorno(add(rampa, new THREE.Mesh(g, madeira), 0, 0, 0, 0), 0.03);
  for (let k = 0; k < 4; k++) { const r = new THREE.BoxGeometry(2.5, 0.05, 0.08); r.translate(0, 0.08, 0.3 + k * 0.5); rampa.add(new THREE.Mesh(r, escura)); } }
const RAMPA_ABERTA = 0.42, RAMPA_FECHADA = -(Math.PI / 2 - TILT);
const peRampa = () => { const a = RAMPA_ABERTA; return [DOORX, Y0 + 0.28 + PH - Math.sin(a) * 2.1, wAt(PH) + 0.2 + Math.cos(a) * 2.1]; };
// pilha de tábuas no canteiro
const pilha = new THREE.Group(); scene.add(pilha);
for (let k = 0; k < 6; k++) add(pilha, new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 0.3), k % 2 ? madeira : madeira2), (k % 3) * 0.05, 0.07 + Math.floor(k / 2) * 0.15, (k % 2) * 0.34, 0.02);
pilha.position.set(ARK[0] - 9.0, 0, ARK[1] + 1.2);

// ——— lugar 2 (x = 250): o monte onde a arca pousa ———
const MX = 250, MZ = -3, TOPO = 10;
{
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), toon('#86955e')); chao.rotation.x = -Math.PI / 2; add(scene, chao, MX, 0, 0, 0);
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(9.5, 34, TOPO, 10), toon('#8a7a5e')), MX, TOPO / 2, MZ, 0.12);
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(9.3, 9.5, 0.2, 10), toon('#7f9a58')), MX, TOPO + 0.05, MZ, 0.04);
  for (const [x, z, r, h, c] of [[-40, -30, 22, 7, '#8a7a5e'], [36, -40, 26, 8, '#7f6f55'], [-30, 50, 18, 4, '#8a7a5e'], [45, 40, 20, 5, '#7f6f55'], [0, -90, 40, 14, '#8a7a5e']]) add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), toon(c)), MX + x, h / 2, MZ + z, 0.15);
  for (const [x, z, r] of [[-12, 52, 7], [18, 64, 9], [-30, 80, 11], [8, 95, 6]]) { const l = new THREE.Mesh(new THREE.CircleGeometry(r, 24), toon('#5a9ad0', { emissive: new THREE.Color('#1c5a90'), emissiveIntensity: 0.4 })); l.rotation.x = -Math.PI / 2; l.scale.y = 0.6; add(scene, l, MX + x, 0.03, MZ + z, 0); }
  // tocos secos na planície
  for (let i = 0; i < 14; i++) add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.25, 1.2, 6), toon('#6a5038')), MX - 40 + rnd(i * 5) * 80, 0.6, MZ + 40 + rnd(i * 9) * 60, 0.02);
}
// arco-íris: sete faixas atrás do monte
const arco = new THREE.Group(); scene.add(arco); arco.position.set(MX + 26, -4, MZ - 100);
const ARCO_CORES = ['#ff5a5a', '#ff9a3a', '#ffe14a', '#6ad06a', '#4aa8ff', '#5a6aff', '#a86aff'];
const arcoMats = ARCO_CORES.map((c, i) => { const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false, fog: false }); const tor = new THREE.Mesh(new THREE.TorusGeometry(64 - i * 2.9, 1.5, 8, 120, Math.PI), m); arco.add(tor); return m; });

// ——— água (uma só, mudada de lugar) ———
const AGUA_N = 90;
const aguaGeo = new THREE.PlaneGeometry(320, 320, AGUA_N, AGUA_N);
const agua = new THREE.Mesh(aguaGeo, toon('#3a7ab8', { emissive: new THREE.Color('#123e66'), emissiveIntensity: 0.4 })); agua.rotation.x = -Math.PI / 2; scene.add(agua);
const aguaBase = Float32Array.from(aguaGeo.attributes.position.array);
function ondas(t, amp) {
  const p = aguaGeo.attributes.position.array;
  for (let i = 0; i < p.length; i += 3) { const x = aguaBase[i], y = aguaBase[i + 1]; p[i + 2] = amp * (Math.sin(x * 0.35 + t * 1.6) * 0.6 + Math.sin(y * 0.42 - t * 1.3) * 0.5 + Math.sin((x + y) * 0.9 + t * 2.4) * 0.18); }
  aguaGeo.attributes.position.needsUpdate = true; aguaGeo.computeVertexNormals();
}
const brilhos = Array.from({ length: 60 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.06), somar('#d8f0ff', 0.4)); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });

// ——— nuvens ———
const nuvemMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25 });
const nuvens = [];
function nuvem(x, y, z, s) {
  const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7], [-.4, .25, .6]]) add(g, new THREE.Mesh(new THREE.SphereGeometry(s * .5 * k, 14, 10), nuvemMat), dx * s * .6, dy * s * .6, 0, 0.06).scale.set(1.3, .75, .8);
  nuvens.push(g); return g;
}
// sobre a cidade e o canteiro
for (const [x, y, z, s] of [[-30, 24, -20, 9], [-14, 26, -26, 10], [-24, 27, -6, 8], [-40, 23, -2, 8], [-8, 25, -4, 7], [6, 20, -30, 9], [18, 19, -22, 8], [-4, 18, -34, 10], [26, 21, -40, 10], [10, 22, -14, 7], [-18, 22, -40, 9]]) nuvem(x, y, z, s);
// sobre o monte
for (const [x, y, z, s] of [[-30, 30, -70, 12], [20, 34, -80, 14], [50, 28, -50, 10], [-50, 26, -40, 10]]) nuvem(MX + x, y, MZ + z, s);

// ——— chuva ———
const CHUVA_N = 1600;
const chuva = new THREE.InstancedMesh(new THREE.BoxGeometry(0.016, 0.75, 0.016), new THREE.MeshBasicMaterial({ color: '#d6e4ff', transparent: true, opacity: 0.6, depthWrite: false, fog: false }), CHUVA_N); scene.add(chuva);
const dummy = new THREE.Object3D(), dir = new THREE.Vector3();
function chover(t, dens) {
  chuva.visible = dens > 0.01; if (!chuva.visible) return;
  cam.getWorldDirection(dir); dir.y = 0; dir.normalize(); const rt = new THREE.Vector3(-dir.z, 0, dir.x);
  const n = Math.floor(CHUVA_N * dens);
  for (let i = 0; i < CHUVA_N; i++) {
    if (i >= n) { dummy.position.set(0, -999, 0); dummy.scale.setScalar(0.001); dummy.updateMatrix(); chuva.setMatrixAt(i, dummy.matrix); continue; }
    const fall = (t * 15 + rnd(i * 3.3) * 22) % 22;
    const d = 3.5 + rnd(i * 7.1) * 22, s = (rnd(i) - .5) * d * 0.75;
    dummy.position.set(cam.position.x + dir.x * d + rt.x * s + fall * 0.08, cam.position.y + 11 - fall, cam.position.z + dir.z * d + rt.z * s);
    dummy.rotation.set(0, 0, 0.08); dummy.scale.setScalar(1); dummy.updateMatrix(); chuva.setMatrixAt(i, dummy.matrix);
  }
  chuva.instanceMatrix.needsUpdate = true;
}

// ——— bichos (3D simples, formas que se reconhecem) ———
function ovelha() { const g = new THREE.Group(); const l = toon('#f4f0e6'), p = toon('#3a2e2a');
  for (const [x, y, z] of [[0, .55, 0], [.22, .6, .1], [-.22, .6, -.1], [0, .7, 0], [.15, .62, -.12], [-.15, .6, .12]]) add(g, new THREE.Mesh(new THREE.SphereGeometry(.28, 12, 8), l), x, y, z, .02);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.15, 10, 8), p), .45, .72, 0, .015).scale.set(1.2, 1, .9);
  for (const s of [-1, 1]) add(g, new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), p), .4, .8, s * .13, .01).scale.set(.6, .5, 1.6);
  for (const [x, z] of [[.18, .12], [.18, -.12], [-.18, .12], [-.18, -.12]]) add(g, new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .4, 6), p), x, .2, z, .01);
  return g; }
function leao(juba = true) { const g = new THREE.Group(); const c = toon('#e0a050'), j = toon('#a8602a'), preto = new THREE.MeshBasicMaterial({ color: '#241726' });
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.4, 14, 10), c), 0, .65, 0, .02).scale.set(1.5, .9, .9);
  if (juba) add(g, new THREE.Mesh(new THREE.SphereGeometry(.38, 14, 10), j), .55, .98, 0, .02);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.25, 12, 8), c), .7, .98, 0, .015);
  for (const s of [-1, 1]) { add(g, new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), c), .62, 1.22, s * .14, .01); add(g, new THREE.Mesh(new THREE.SphereGeometry(.03, 6, 4), preto), .9, 1.03, s * .09, 0); }
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 4), preto), .95, .94, 0, 0);
  const cauda = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .6, 6), c); cauda.rotation.z = 0.9; add(g, cauda, -.75, .75, 0, .01);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), j), -1.0, .92, 0, .01);
  for (const [x, z] of [[.35, .18], [.35, -.18], [-.35, .18], [-.35, -.18]]) add(g, new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .5, 6), c), x, .25, z, .015);
  return g; }
function coelho() { const g = new THREE.Group(); const c = toon('#c9a07a'), rosa = toon('#f0a0b0'), preto = new THREE.MeshBasicMaterial({ color: '#241726' });
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.2, 12, 10), c), 0, .2, 0, .014).scale.set(1.25, 1, 1);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), toon('#ffffff')), -.25, .24, 0, .01);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 10), c), .2, .36, 0, .014);
  for (const s of [-1, 1]) { const o = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), c); o.scale.set(1, 3.6, .55); add(g, o, .17, .6, s * .06, .01); const i = new THREE.Mesh(new THREE.SphereGeometry(.03, 8, 6), rosa); i.scale.set(1, 3.2, .4); add(g, i, .19, .6, s * .06, 0); }
  for (const s of [-1, 1]) add(g, new THREE.Mesh(new THREE.SphereGeometry(.02, 6, 4), preto), .3, .39, s * .06, 0);
  return g; }
function elefante() { const g = new THREE.Group(); const c = toon('#9aa0ac'), o = toon('#c8a0a8'), b = toon('#f4f0e6'), preto = new THREE.MeshBasicMaterial({ color: '#241726' });
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.8, 16, 12), c), 0, 1.35, 0, .03).scale.set(1.35, 1, .95);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.5, 14, 10), c), 1.05, 1.75, 0, .025);
  for (const s of [-1, 1]) { const e = add(g, new THREE.Mesh(new THREE.SphereGeometry(.5, 12, 8), o), .85, 1.75, s * .45, .025); e.scale.set(.45, 1, .12); e.rotation.y = s * 0.5;
    add(g, new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 4), preto), 1.42, 1.9, s * .2, 0);
    const pr = new THREE.Mesh(new THREE.ConeGeometry(.06, .45, 8), b); pr.rotation.z = -2.0; add(g, pr, 1.5, 1.4, s * .2, .01); }
  const tromba = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(1.45, 1.65, 0), new THREE.Vector3(1.75, 1.2, 0), new THREE.Vector3(1.8, 0.7, 0), new THREE.Vector3(1.95, 0.5, 0)]), 20, 0.12, 8);
  add(g, new THREE.Mesh(tromba, c), 0, 0, 0, .02);
  for (const [x, z] of [[.6, .38], [.6, -.38], [-.6, .38], [-.6, -.38]]) add(g, new THREE.Mesh(new THREE.CylinderGeometry(.22, .24, 1.0, 8), c), x, .5, z, .02);
  const cauda = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .55, 6), c); cauda.rotation.z = -0.3; add(g, cauda, -1.12, 1.1, 0, .01);
  return g; }
function girafa() { const g = new THREE.Group(); const c = toon('#efbd4a'), m = toon('#9a5a26'), preto = new THREE.MeshBasicMaterial({ color: '#241726' });
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.55, 14, 10), c), 0, 1.75, 0, .025).scale.set(1.35, .8, .75);
  const pesc = new THREE.Mesh(new THREE.CylinderGeometry(.14, .22, 1.9, 10), c); pesc.rotation.z = -0.38; add(g, pesc, .75, 2.65, 0, .02);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.22, 12, 8), c), 1.12, 3.55, 0, .02).scale.set(1.6, .9, .9);
  for (const s of [-1, 1]) { add(g, new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .26, 6), m), 1.0, 3.82, s * .08, .01); add(g, new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 4), m), 1.0, 3.96, s * .08, .01);
    add(g, new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 4), preto), 1.28, 3.62, s * .12, 0); }
  for (const [x, z] of [[.45, .22], [.45, -.22], [-.45, .22], [-.45, -.22]]) add(g, new THREE.Mesh(new THREE.CylinderGeometry(.07, .08, 1.45, 6), c), x, .72, z, .015);
  for (let i = 0; i < 16; i++) { const a = rnd(i * 3) * 6.28, y = rnd(i * 5) - .5; const sp = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 6), m); sp.scale.set(1, .8, .25);
    const px = Math.cos(a) * .7, pz = Math.sin(a) * .41; sp.position.set(px, 1.75 + y * .5, pz); sp.lookAt(px * 2, 1.75 + y, pz * 2); g.add(sp); }
  for (let i = 0; i < 5; i++) { const sp = new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), m); sp.scale.set(1, .8, .3); for (const s of [-1, 1]) { const q = sp.clone(); q.position.set(.4 + i * .18, 2.0 + i * .42, s * (.17 - i * .01)); g.add(q); } }
  return g; }
// fila de bichos: pares chegando da direita até perto da rampa
const BICHOS = [
  { m: elefante(), f: 0, s: 0 }, { m: elefante(), f: 0, s: 1 },
  { m: girafa(), f: 1, s: 0 }, { m: girafa(), f: 1, s: 1 },
  { m: leao(true), f: 2, s: 0 }, { m: leao(false), f: 2, s: 1 },
  { m: ovelha(), f: 3, s: 0 }, { m: ovelha(), f: 3, s: 1 },
  { m: coelho(), f: 4, s: 0 }, { m: coelho(), f: 4, s: 1 },
];
BICHOS.forEach(b => { scene.add(b.m); b.m.scale.setScalar(b.f === 4 ? 1.3 : b.f === 0 ? 0.85 : 1); });

// ——— personagens ———
const ELENCO = {
  noe: { pele: '#d9a57a', manto: '#7a5a3a', barra: '#e0d0a8', cabelo: '#ecebe6', estilo: 'curto', barba: '#f2f0ea' },
  esposa: { pele: '#d9a57a', manto: '#5a7aa8', barra: '#e0c070', capuz: '#d8c8a0', cabelo: '#8a8a8a' },
  sem: { pele: '#c9946a', manto: '#a8503a', barra: '#e0c070', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  cam: { pele: '#a8724a', manto: '#4a8a6a', barra: '#d8c8a0', cabelo: '#241818', estilo: 'curto', barba: '#241818' },
  jafe: { pele: '#e2b98f', manto: '#c8963a', barra: '#7a5a3a', cabelo: '#6b3a20', estilo: 'curto' },
  povo1: { pele: '#c9946a', manto: '#7a3a5a', barra: '#3a2a3a', cabelo: '#2a1a14', estilo: 'curto', barba: '#2a1a14' },
  povo2: { pele: '#e2b98f', manto: '#6a5a90', barra: '#c8a040', cabelo: '#4a2a18', estilo: 'longo' },
  povo3: { pele: '#b07a50', manto: '#8a6a3a', barra: '#4a3a2a', cabelo: '#2a1a14', estilo: 'careca', barba: '#555050' },
  povo4: { pele: '#d9a57a', manto: '#3a6a7a', barra: '#d06a4a', cabelo: '#5a3a20', estilo: 'curto' },
  povo5: { pele: '#c9946a', manto: '#b8a040', barra: '#7a3a2a', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418', capuz: '#e0d8c0' },
  povo6: { pele: '#e2b98f', manto: '#4a7a4a', barra: '#e0c070', cabelo: '#2a1a14', estilo: 'curto', barba: '#2a1a14' },
  povo7: { pele: '#a8724a', manto: '#a85a7a', barra: '#3a2a3a', cabelo: '#241818', estilo: 'longo' },
};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const c = canvas(600, 1000), tx = tex(c), geo = new THREE.PlaneGeometry(1.2, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx };
}
function pessoa(k, x, z, p, luz, op = 1, y = 0) {
  const c = cards[k]; c.m.visible = op > 0.01; c.m.position.set(x, y, z); c.m.material.opacity = op;
  c.m.material.color.set(luz); drawRobed(c.g, p, ELENCO[k]); c.tx.needsUpdate = true;
}
const passo = (t, a, b) => t > a && t < b ? { walk: t * 10, bob: -Math.abs(Math.sin(t * 10)) * 0.012 } : { walk: 0, bob: 0 };

// ——— luz de Deus (feixe) ———
const cone = new THREE.Group(); scene.add(cone);
const coneMat = somar('#fff0c0', 0.0), discoMat = somar('#fff2d0', 0.0);
{ const cm = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 1.4, 12, 32, 1, true), coneMat); cm.position.set(0, 6, 0); cone.add(cm);
  const d = new THREE.Mesh(new THREE.CircleGeometry(1.6, 32), discoMat); d.rotation.x = -Math.PI / 2; d.position.y = 0.03; cone.add(d); }
// raios largos do céu (fim)
const raios = Array.from({ length: 5 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(4 + i, 70), somar('#fff0c8', 0)); scene.add(m); return m; });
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
const NOE_C = [-20.5, 3.2];                       // Noé na cidade
const NOE_A = [ARK[0] - 4.5, ARK[1] + 2.9];       // Noé no canteiro
const [AX, AZ] = ARK;
const C6 = [AX + 19, 3.8, AZ + 18], C7 = [AX - 13, 1.7, AZ + 12], T7 = [AX - 4, 1.5, AZ];
// ponto do chão a d metros à frente da câmera C (olhando T) e s metros para a direita da tela
function quadro(C, T, d, s) { let fx = T[0] - C[0], fz = T[2] - C[2]; const n = Math.hypot(fx, fz); fx /= n; fz /= n; return [C[0] + fx * d - fz * s, C[2] + fz * d + fx * s]; }
// a fila dos bichos: do pé da rampa em direção à câmera C6
const PE = (() => { const a = 0.42, h = 0.55, w = 1.4 + 0.7 * h / 2.6; return [AX + 2.4, AZ + w + 0.2 + Math.cos(a) * 2.1]; })();
const FU = (() => { const dx = C6[0] - PE[0], dz = C6[2] - PE[1], n = Math.hypot(dx, dz); return [dx / n, dz / n]; })(), FV = [-FU[1], FU[0]];
const T6 = [PE[0] + FU[0] * 5.5, 1.4, PE[1] + FU[1] * 5.5];
// 1 · o mundo cheio de maldade
P(0, 3.6, [-24, 2.6, 11.5], [-24, 2.3, 9.8], [-24, 1.5, -1], null, 46);
P(3.6, 5.8, [-24.5, 1.6, 6.5], [-24.45, 1.55, 6.0], [-24.45, 1.3, 1.0], null, 42);
P(5.8, 7.68, [-26.0, 2.1, 8.4], [-26.0, 2.0, 7.6], [-26.0, 1.2, -1.8], null, 46);
// 2 · Deus olha (luz) e decide recomeçar
P(7.68, 11.4, [-24, 13, 17], [-24, 14.5, 19], [-24, 0.5, -1], [-24, 1.5, -2], 50);
// 3 · no meio do caos, Noé
P(11.4, 13.68, [-20.4, 1.8, 10.5], [-20.4, 1.55, 7.4], [-20.5, 1.3, 2.0], [-20.5, 1.35, 3.2], 42);
// 4 · a ordem (luz sobre Noé)
P(13.68, 16.84, [-20.3, 1.2, 9.0], [-20.3, 1.2, 8.4], [-20.5, 2.5, 3.2], null, 50);
// 5 · construir uma arca gigante, do zero
P(16.84, 17.92, [AX - 9.5, 2.2, AZ + 11], [AX - 9.8, 2.3, AZ + 11.3], [AX - 2.5, 1.3, AZ + 0.5], null, 46);
P(17.92, 20.52, [AX - 9.8, 2.3, AZ + 11.3], [AX - 15, 5.5, AZ + 17.5], [AX - 2.5, 1.3, AZ + 0.5], [AX - 0.5, 2.0, AZ], 46);
// 6 · a família e os animais
P(20.52, 22.0, [NOE_A[0] - 1.85, 2.2, NOE_A[1] + 13.5], [NOE_A[0] - 1.85, 2.1, NOE_A[1] + 12.8], [NOE_A[0] - 1.85, 1.2, NOE_A[1]], null, 44);
P(22.0, 23.6, C6, [C6[0] - 0.4, C6[1] - 0.1, C6[2] - 0.6], T6, null, 48);
// 7 · todo mundo achando ridículo
P(23.6, 26.72, C7, [C7[0] + 0.3, C7[1], C7[2] - 0.7], T7, null, 48);
// 8 · Noé martelando, a última esperança
P(26.72, 31.2, [NOE_A[0] + 1.4, 1.7, NOE_A[1] + 5.4], [NOE_A[0] + 0.7, 1.55, NOE_A[1] + 3.6], [NOE_A[0] + 0.6, 1.5, NOE_A[1] - 0.6], [NOE_A[0] + 0.3, 1.45, NOE_A[1]], 43);
// 9 · a chuva começa; a porta se fecha; água sem parar
P(31.2, 33.9, [AX + 5.2, 4.6, AZ + 14.0], [AX + 5.0, 4.4, AZ + 13.3], [AX + 2.6, 1.1, AZ + 2.6], null, 50);
P(33.9, 36.8, [AX + 6.5, 0.9, AZ + 15], [AX + 6.0, 1.0, AZ + 14], [AX + 0.5, 2.2, AZ], null, 50);
// 10 · subindo, engolindo tudo; só a arca boiando
P(36.8, 38.8, [-46, 6.5, 4], [-45, 7.5, 4.5], [AX, 1.0, AZ], [AX, 2.5, AZ], 48);
P(38.8, 42.72, [AX + 26, 15, AZ + 30], [AX + 30, 18, AZ + 36], [AX, 6, AZ], null, 44);
// 11 · depois de muito tempo, as águas baixam (o monte)
P(42.72, 45.48, [MX + 10, 16, MZ + 38], [MX + 9, 15, MZ + 34], [MX, 10, MZ], [MX, 8, MZ], 46);
// 12 · eles saem, vendo um mundo vazio
P(45.48, 46.88, [MX + 5.0, 12.0, MZ + 12.0], [MX + 4.8, 11.9, MZ + 11.4], [MX + 2.0, 11.3, MZ + 2.5], null, 46);
P(46.88, 47.92, [MX + 1, 12.2, MZ + 7.4], [MX + 1, 12.2, MZ + 8.4], [MX + 2, 4, MZ + 50], null, 50);
// 13 · o arco-íris; "acabou, não vou fazer de novo"
P(47.92, 51.68, [MX + 4.8, 10.7, MZ + 14.0], [MX + 4.8, 10.6, MZ + 13.2], [MX + 4.4, 13.0, MZ + 2], [MX + 4.4, 16.5, MZ], 60);
P(51.68, 55.76, [MX + 4.7, 11.6, MZ + 15.6], [MX + 4.7, 11.5, MZ + 14.8], [MX + 4.7, 13.4, MZ + 2], null, 54);
// 14 · um sinal tão bonito
P(55.76, DUR, [MX + 16, 16, MZ + 40], [MX + 26, 24, MZ + 60], [MX, 12, MZ - 6], [MX, 16, MZ - 10], 46);

const AMB = {
  cinza: { top: '#5a6078', hor: '#c8b494', sol: 0, hs: '#e8dcc8', hg: '#6a5a4a', hi: 2.1, kc: '#f0dcc0', ki: 1.7, nv: '#9a96a0' },
  dia: { top: '#3f86d8', hor: '#cfeaff', sol: 0, hs: '#fff6e6', hg: '#7a9a6a', hi: 2.4, kc: '#fff0d8', ki: 2.2, nv: '#ffffff' },
  tempestade: { top: '#2e3646', hor: '#78849a', sol: 0, hs: '#b4bed0', hg: '#4a505a', hi: 1.9, kc: '#c0cce0', ki: 1.2, nv: '#5a6070' },
  calmo: { top: '#4a6a98', hor: '#b8c8d4', sol: 0, hs: '#dce4ee', hg: '#5a6a7a', hi: 2.0, kc: '#e8eef8', ki: 1.5, nv: '#c8ccd4' },
  tarde: { top: '#4a6ab8', hor: '#ffd0a0', sol: 1, hs: '#fff0dc', hg: '#7a6a50', hi: 2.3, kc: '#ffd0a0', ki: 2.0, nv: '#fff4ea' },
};
function ambiente(a, b, k = 0) {
  const c = (x, y) => mixc(x, y, k);
  skyMat.uniforms.top.value.set(c(a.top, b.top)); skyMat.uniforms.hor.value.set(c(a.hor, b.hor)); skyMat.uniforms.sol.value = lerp(a.sol, b.sol, k);
  hemi.color.set(c(a.hs, b.hs)); hemi.groundColor.set(c(a.hg, b.hg)); hemi.intensity = lerp(a.hi, b.hi, k); key.color.set(c(a.kc, b.kc)); key.intensity = lerp(a.ki, b.ki, k);
  nuvemMat.color.set(c(a.nv, b.nv)); nuvemMat.emissive.set(c(a.nv, b.nv));
}

// nível da água em cada lugar
function nivel(t) {
  if (t < 42.72) {
    if (t < 34.92) return -5;
    if (t < 36.8) return lerp(0.06, 0.5, ease(t, 34.92, 36.7));
    return lerp(0.35, 8.5, ease(t, 36.8, 39.6));
  }
  return lerp(12.4, -1.5, ease(t, 44.24, 46.8));
}

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  ceu.position.copy(cam.position);
  if (t < 16.84) ambiente(AMB.cinza, AMB.cinza);
  else if (t < 31.2) ambiente(AMB.dia, AMB.dia);
  else if (t < 42.72) ambiente(AMB.tempestade, AMB.calmo, ease(t, 40.6, 42.4));
  else if (t < 47.92) ambiente(AMB.calmo, AMB.dia, ease(t, 43.0, 46.0));
  else ambiente(AMB.dia, AMB.tarde, ease(t, 49.0, 58.0));
  const L = '#' + hemi.color.getHexString(), B = s => blinkAt(t, s);
  for (const c of Object.values(cards)) c.m.visible = false;
  cone.visible = false; luzCone.intensity = 0; raios.forEach(r => r.visible = false);
  const noMonte = t >= 42.72;
  FRUTAS.forEach(f => f.visible = true);

  // ——— água ———
  const nv = nivel(t);
  agua.visible = nv > -1.4;
  agua.position.set(noMonte ? MX : 0, nv, noMonte ? MZ : 0);
  if (agua.visible) ondas(t, t < 41 ? 0.14 + 0.1 * ease(t, 36.8, 38.5) : 0.08);
  brilhos.forEach((m, i) => { m.visible = agua.visible && (t > 41 || t < 36.8); if (!m.visible) return; m.position.set(agua.position.x + (rnd(i) - .5) * 60, nv + 0.25, agua.position.z + (rnd(i * 3) - .5) * 60 + ((t * .6 + i) % 4)); m.material.opacity = 0.35 + 0.25 * Math.sin(t * 3 + i); });
  // ——— chuva ———
  const dens = t > 31.92 && t < 42.72 ? Math.min(ease(t, 31.92, 33.2) * 0.35 + ease(t, 34.6, 35.4) * 0.65, 1 - ease(t, 40.4, 41.6)) : 0;
  chover(t, dens);
  chuva.material.opacity = 0.55;

  // ——— a arca ———
  arca.visible = t > 17.3;
  const construcao = t < 31.2;
  const kQ = ease(t, 17.44, 17.9);
  quilha.visible = arca.visible; quilha.scale.x = Math.max(0.001, construcao ? kQ : 1);
  costelas.forEach((par, i) => { const k = construcao ? ease(t, 17.9 + i * 0.22, 18.3 + i * 0.22) : 1; par.forEach(p => { p.visible = k > 0.01; p.scale.y = Math.max(0.001, k); }); par.viga.visible = k > 0.999; });
  const FT = [23.0, 23.7, 24.4, 27.44, 28.24, 29.12, 30.08];
  fileiras.forEach((r, k) => { const kk = construcao ? ease(t, FT[k], FT[k] + 0.75) : 1; r.lados.forEach(m => { m.visible = kk > 0.01; m.scale.x = Math.max(0.001, kk); }); r.pontas.forEach(m => m.visible = kk > 0.98); });
  topo.visible = !construcao; portaVao.visible = !construcao; rampa.visible = !construcao;
  pilha.visible = t > 16.84 && t < 31.2;
  const fechaRampa = noMonte ? 1 - ease(t, 45.0, 45.7) : ease(t, 33.0, 33.85);
  rampa.rotation.x = lerp(RAMPA_ABERTA, RAMPA_FECHADA, fechaRampa);
  let boia = false;
  if (!noMonte) {
    const yb = Math.max(0, nv - 1.3); boia = yb > 0.01;
    arca.position.set(AX, yb, AZ); arca.rotation.set(0, 0, 0);
    if (boia) { arca.rotation.z = Math.sin(t * 0.9) * 0.025; arca.rotation.x = Math.sin(t * 0.7 + 1) * 0.02; }
    if (t > 38.8) arca.rotation.y = -0.35;
  } else {
    const yb = Math.max(TOPO, nv - 1.3); boia = yb > TOPO + 0.01;
    arca.position.set(MX, yb, MZ); arca.rotation.set(boia ? Math.sin(t * 0.7 + 1) * 0.02 : 0, 0, boia ? Math.sin(t * 0.9) * 0.025 : 0);
  }
  blocos.forEach(b => b.visible = !boia && !noMonte);

  // ——— bichos: chegam pela direita da tela e esperam na fila, de perfil; na chuva os elefantes entram ———
  const ryDe = (hx, hz) => Math.atan2(-hz, hx);
  const ABRE = [1.5, 0.6, 1.1, 0.5, 0.75], HQ = (() => { const hx = FV[0] + FU[0] * 0.7, hz = FV[1] + FU[1] * 0.7, n = Math.hypot(hx, hz); return [hx / n, hz / n]; })();
  BICHOS.forEach((b, i) => {
    const dq = 2.2 + 2.5 * b.f, sv = (b.s ? 1 : -1) * ABRE[b.f];
    const qx = PE[0] + FU[0] * dq + FV[0] * sv, qz = PE[1] + FU[1] * dq + FV[1] * sv;
    const t0 = b.f === 0 ? 20.9 : 22.0 + b.f * 0.1, chega = ease(t, t0, t0 + 1.0);
    let x = lerp(qx - FV[0] * 12, qx, chega), z = lerp(qz - FV[1] * 12, qz, chega), y = 0, ry = ryDe(chega < 1 ? FV[0] : HQ[0], chega < 1 ? FV[1] : HQ[1]);
    let vis = t > t0 && t < 31.2, andando = chega > 0 && chega < 1;
    if (t >= 31.2 && (b.f === 0 || b.f === 2)) { // na chuva: o par de elefantes e o par de leões sobem a rampa lado a lado
      const ta = b.f === 0 ? 31.2 : 31.6, k = ease(t, ta, ta + 1.4), lx = (b.s ? 1 : -1) * (b.f === 0 ? 0.62 : 0.5);
      const pe = [PE[0] + lx, PE[1]], porta = [AX + DOORX + lx, AZ + 1.0];
      const sx = pe[0], sz = pe[1] + (b.f === 0 ? 2.2 : 6.5);
      if (k < 0.45) { const kk = k / 0.45; x = lerp(sx, pe[0], kk); z = lerp(sz, pe[1], kk); ry = ryDe(0, -1); }
      else { const kk = (k - 0.45) / 0.55; x = lerp(pe[0], porta[0], kk); z = lerp(pe[1], porta[1], kk); y = kk * 0.95; ry = ryDe(0, -1); }
      vis = k < 0.999 && (b.f === 0 || t > ta); andando = k > 0 && k < 1;
    }
    b.m.visible = vis; b.m.position.set(x, y + (andando ? Math.abs(Math.sin(t * 9 + i)) * 0.05 : 0), z); b.m.rotation.set(0, ry, 0);
  });

  // ——— cenas com gente ———
  if (t < 16.84) {
    if (t < 11.4) {
      // a cidade: brigas e descaso
      // empurrão leve (4,0 "maldade"): povo1 estende o braço, povo2 tropeça para trás
      const banca = t >= 5.8 && t < 7.68, emp = ease(t, 4.0, 4.35) * (1 - ease(t, 5.0, 5.4)), rec = ease(t, 4.1, 4.6);
      pessoa('povo1', -25.2 + 0.12 * emp, 1.0, { e: t > 3.9 ? 'angry' : talk(t, 0.6, 3.9) ? 'talk' : 'angry', blink: B(1), look: 1, armR: lerp(1.5, 1.35, emp), bendR: 0.05, armL: emp > 0.1 ? 1.2 : 0.2, bendL: emp > 0.1 ? -2.6 : 0.12, lean: 6 * emp }, L, banca ? 0 : 1);
      pessoa('povo2', -24.0 + 0.15 * rec, 1.0, { e: t > 4.1 && t < 5.2 ? 'surprised' : 'angry', blink: B(2), look: -1, armL: 1.5, bendL: 0.05, armR: lerp(0.6, 1.0, emp), bendR: lerp(-1.9, 0.2, emp), lean: -9 * emp }, L, banca ? 0 : 1);
      pessoa('povo3', -22.2, -0.6, { e: 'tired', blink: B(3), look: 0.6, armL: 0.5, bendL: -2.1, armR: 0.5, bendR: -2.1 }, L, banca ? 0 : 1);
      // o dono da banca e o ladrãozinho de fruta (5,9 → foge)
      const pega = t > 6.1, foge = ease(t, 6.35, 7.6);
      FRUTAS.forEach((f, i) => f.visible = !(i === 5 && pega));
      pessoa('povo5', -27.9, -2.75, { e: pega ? 'angry' : 'neutral', blink: B(7), look: 1, armR: pega ? 1.55 : 0.2, bendR: pega ? 0.05 : 0.12, armL: pega ? 2.6 : 0.2, bendL: pega ? 0.2 : 0.12 }, L);
      const w4 = passo(t, 6.35, 7.6);
      pessoa('povo4', lerp(-26.75, -24.9, foge), lerp(-1.25, -0.6, foge), { e: pega ? 'happy' : 'focus', blink: B(4), look: pega ? 1 : -1, armL: pega ? 0.2 : 1.1, bendL: pega ? 0.12 : 0.3, fruta: pega ? 1 : 0, armR: pega ? 0.9 : 0.2, bendR: pega ? 1.2 : 0.12, ...w4 }, L);
      // mais brigas ao fundo
      pessoa('povo6', -25.6, -4.6, { e: talk(t, 0, 11) ? 'talk' : 'angry', blink: B(8), look: 1, armR: 1.5, bendR: 0.05, lean: 4 }, L);
      pessoa('povo7', -24.5, -4.7, { e: 'angry', blink: B(9), look: -1, armL: 1.5, bendL: 0.05, armR: 0.6, bendR: -1.9 }, L);
      if (t < 7.68) { /* Noé ainda não aparece */ }
      else pessoa('noe', NOE_C[0], NOE_C[1], { e: 'sad', blink: B(5), look: 0 }, L);
      if (t > 8.08) { // a luz de Deus olhando a cidade
        const k = ease(t, 8.08, 8.8), forte = ease(t, 10.32, 10.9);
        cone.visible = true; cone.position.set(lerp(-27, -21.5, ease(t, 8.56, 10.2)), 0, lerp(-1.5, 1.0, ease(t, 8.56, 10.2))); cone.scale.set(2.2 + 0.6 * forte, 2.2, 2.2 + 0.6 * forte);
        coneMat.opacity = (0.09 + 0.07 * forte) * k; discoMat.opacity = (0.13 + 0.08 * forte) * k;
      }
    } else if (t < 13.68) {
      pessoa('povo1', -21.65, -1.0, { e: 'angry', blink: B(1), look: -1, armL: 1.5, bendL: 0.05 }, L);
      pessoa('povo2', -19.3, -1.0, { e: 'angry', blink: B(2), look: 1, armR: 1.5, bendR: 0.05 }, L);
      pessoa('povo4', -21.4, -4.6, { e: 'angry', blink: B(4), look: 1, armL: 0.6, bendL: -1.9, armR: 0.6, bendR: -1.9 }, L);
      pessoa('noe', NOE_C[0], NOE_C[1], { e: t > 12.9 ? 'happy' : 'neutral', blink: B(5), look: 0, armR: t > 12.96 ? 0.35 : 0.2 }, L);
    } else {
      const k = ease(t, 14.56, 15.2);
      pessoa('noe', NOE_C[0], NOE_C[1], { e: t > 15.6 ? 'surprised' : t > 14.6 ? 'focus' : 'neutral', blink: B(5), look: 0, brilho: 0.8 * k, armL: t > 15.6 ? 0.9 : 0.2, bendL: t > 15.6 ? -0.6 : 0.12, armR: t > 15.6 ? 0.9 : 0.2, bendR: t > 15.6 ? -0.6 : 0.12 }, L);
      cone.visible = k > 0; cone.position.set(NOE_C[0], 0, NOE_C[1]); cone.scale.set(1, 1, 1);
      coneMat.opacity = 0.22 * k; discoMat.opacity = 0.32 * k; luzCone.position.set(NOE_C[0], 3, NOE_C[1] + 1); luzCone.intensity = 7 * k;
    }
  } else if (t < 31.2) {
    // o canteiro
    const bate = t > 27.44 ? Math.abs(Math.sin((t - 27.44) * Math.PI * 1.8)) : t < 20.52 ? Math.abs(Math.sin((t - 16.84) * Math.PI * 1.4)) : 0;
    const martelando = t < 20.52 || t > 27.44;
    pessoa('noe', NOE_A[0], NOE_A[1], {
      e: t > 29.6 ? 'focus' : t > 23.6 && t < 26.72 ? 'focus' : 'happy', blink: t > 28.8 && t < 31.2 ? false : B(5), look: t > 26.72 ? 0.6 : 0.4,
      martelo: 1, armR: martelando ? 0.9 + 1.5 * bate : 0.5, bendR: martelando ? 0.6 - 0.5 * bate : 0.6, armL: martelando ? 0.7 : 0.2, bendL: martelando ? 0.5 : 0.12,
    }, L);
    if (t > 20.52 && t < 26.72) {
      // a família chega pela esquerda (21,28) e fica junto de Noé
      const fam = [['esposa', -1.0, 0.4], ['sem', -1.9, -0.5], ['cam', -2.8, 0.4], ['jafe', -3.7, -0.4]];
      fam.forEach(([k, dx, dz], i) => {
        const ch = ease(t, 20.6 + i * 0.08, 21.5 + i * 0.08), w = passo(t, 20.6 + i * 0.08, 21.5 + i * 0.08);
        pessoa(k, lerp(NOE_A[0] + dx - 7, NOE_A[0] + dx, ch), NOE_A[1] + dz, { e: t > 23.6 ? 'sad' : 'happy', blink: B(6 + i), look: 1, ...w }, L);
      });
    }
    if (t > 23.6 && t < 26.72) {
      // o povo rindo e apontando para a arca (à direita)
      const ri = t > 25.44;
      [['povo1', 5.6, -1.05], ['povo2', 6.3, 0.1], ['povo3', 8.6, -1.6], ['povo4', 8.0, 0.9]].forEach(([k, d, sq], i) => {
        const [x, z] = quadro(C7, T7, d, sq);
        const aponta = i !== 2;
        pessoa(k, x, z, { e: ri ? (talk(t, 25.44, 26.7) && i % 2 ? 'talk' : 'happy') : i === 2 ? 'surprised' : 'happy', blink: B(10 + i), look: 1,
          armR: aponta ? 1.55 : 0.6, bendR: aponta ? 0.05 : -1.9, armL: 0.55, bendL: -2.0, bob: ri ? -Math.abs(Math.sin(t * 12 + i)) * 0.012 : 0 }, L);
      });
    }
  } else if (t < 42.72) {
    // família já na arca (dentro): ninguém em cena
  } else if (t >= 45.3) {
    // no monte: a família sai e olha o mundo vazio; depois o arco-íris
    const fam = [['noe', 0.5], ['esposa', 1.7], ['sem', -0.7], ['cam', 2.9], ['jafe', -1.9]];
    const p0 = [MX + DOORX, MZ + 1.8];
    fam.forEach(([k, dx], i) => {
      const t0 = 45.84 + i * 0.22, ch = ease(t, t0, t0 + 1.2), w = passo(t, t0, t0 + 1.2);
      const tx = MX + 4.7 + [0, 1, -1, 2, -2][i] * 0.72, tz = MZ + 6.0 + [0, 0.5, 0.5, 0, 0][i];
      const x = lerp(p0[0], tx, ch), z = lerp(p0[1], tz, ch);
      const sobe = ch < 0.5 ? (1 - ch * 2) * 0.6 : 0;
      const arcoK = t > 49.12, aponta = k === 'noe' && t > 49.3 && t < 53.5;
      pessoa(k, x, z, {
        e: arcoK ? (t > 52.72 && t < 55.0 && k === 'noe' ? 'happy' : t > 49.6 ? 'happy' : 'surprised') : t > 46.6 ? 'sad' : 'neutral',
        blink: B(5 + i), look: arcoK ? 0 : 0.3, ...w,
        armR: aponta ? 2.7 : arcoK && i % 2 ? 0.6 : 0.2, bendR: aponta ? 0.1 : arcoK && i % 2 ? -1.9 : 0.12,
        brilho: t > 52.0 ? 0.35 * ease(t, 52.0, 53.0) * (1 - ease(t, 56, 58)) : 0,
      }, L, ease(t, t0 - 0.2, t0 + 0.05), TOPO + sobe);
    });
    // o arco-íris
    const ka = ease(t, 49.12, 50.6);
    arcoMats.forEach(m => m.opacity = 0.62 * ka);
    // a luz que diz "acabou": raios largos do céu
    if (t > 51.68) {
      const kr = ease(t, 51.68, 53.2) * (1 - ease(t, 58, 61));
      raios.forEach((r, i) => { r.visible = true; r.material.opacity = 0.10 * kr * (0.7 + 0.3 * Math.sin(t * 0.8 + i)); r.position.set(MX - 14 + i * 7, 30, MZ - 30 - i * 4); r.rotation.set(0, 0, 0.35 - i * 0.04); });
    }
  }
  if (t < 49.12) arcoMats.forEach(m => m.opacity = 0);
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.y = Math.atan2(cam.position.x - c.m.position.x, cam.position.z - c.m.position.z);
  veu.material.opacity = ease(t, 61.3, 62.5);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
