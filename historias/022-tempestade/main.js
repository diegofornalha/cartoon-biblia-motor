// 019 · Jesus acalma a tempestade — estilo Cartoon 3D. Sem texto, letras ou números. Deus só como luz (aqui não aparece).
// Jesus e os dois discípulos com o visual do 021-sermao-monte (Pedro e João) + André, Tiago e Mateus.
// Linha do tempo = narração (019_acalmando-tempestade.mp3); cada evento cai no segundo da palavra dele.
// Um lugar só: o barco no mar da Galileia (x = 0). A água segue a câmera; o barco boia nela.
// Sem pisca-pisca: céu e luz mudam de forma contínua; relâmpagos raros e lá no fundo (um a cada >2 s), subida e descida suaves.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 56.48;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#e8b890', 60, 300);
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
const cil = (r0, r1, h, n = 12) => new THREE.CylinderGeometry(r0, r1, h, n);

// ——— céu (segue a câmera) ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); gl_FragColor = vec4(mix(hor, top, pow(y, .55)),1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); ceu.renderOrder = -10; scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const lampLuz = new THREE.PointLight('#ffb45a', 0, 7, 1.4); scene.add(lampLuz);

// estrelas (no céu, seguem a câmera) e a lua; o sol baixo do fim de tarde
const ESTRELAS = (() => {
  const v = []; for (let i = 0; i < 700; i++) { const a = rnd(i * 3.1) * Math.PI * 2, y = 0.12 + rnd(i * 7.7) * 0.88, r = Math.sqrt(1 - y * y); v.push(Math.cos(a) * r * 480, y * 480, Math.sin(a) * r * 480); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  const m = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#fff8e0', size: 2.6, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false })); m.renderOrder = -9; scene.add(m); return m;
})();
const LUA = new THREE.Group(); scene.add(LUA);
{
  const d = new THREE.Mesh(new THREE.CircleGeometry(9, 40), new THREE.MeshBasicMaterial({ color: '#fff6dc', transparent: true, opacity: 1, fog: false, depthWrite: false })); LUA.add(d);
  const c1 = new THREE.Mesh(new THREE.CircleGeometry(2.2, 20), new THREE.MeshBasicMaterial({ color: '#e8dcb8', transparent: true, opacity: 1, fog: false, depthWrite: false })); c1.position.set(-3, 2, 0.1); LUA.add(c1);
  const c2 = new THREE.Mesh(new THREE.CircleGeometry(1.4, 20), c1.material); c2.position.set(2.6, -2.8, 0.1); LUA.add(c2);
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), glowMat(brilhoCv(255, 244, 210), 0.5)); gl.position.z = -0.1; LUA.add(gl);
}
const SOL = new THREE.Group(); scene.add(SOL);
{
  const d = new THREE.Mesh(new THREE.CircleGeometry(14, 40), new THREE.MeshBasicMaterial({ color: '#ffd890', transparent: true, fog: false, depthWrite: false })); SOL.add(d);
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(110, 110), glowMat(brilhoCv(255, 190, 120), 0.6)); gl.position.z = -0.1; SOL.add(gl);
}
function astro(G, dirx, diry, dirz, dist, o) { // posição fixa no céu (em relação à câmera), virada para ela
  G.visible = o > 0.01; if (!G.visible) return;
  G.position.set(cam.position.x + dirx * dist, cam.position.y + diry * dist, cam.position.z + dirz * dist); G.lookAt(cam.position);
  G.children.forEach(m => { const mt = m.material; mt.userData.o ??= mt.opacity; mt.opacity = mt.userData.o * o; });
}

// nuvens de tempestade: chegam do horizonte (o céu fecha) e depois se abrem para os lados
const nuvemMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.2 });
const NUVENS = [];
for (let i = 0; i < 16; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 16 + rnd(i * 5) * 12;
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7], [-.4, .25, .6]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvemMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .75, .8);
  const x = (i % 8 - 3.5) * 26 + (rnd(i) - 0.5) * 14, z = -40 - Math.floor(i / 8) * 40 - rnd(i * 3) * 20, y = 26 + rnd(i * 7) * 10;
  NUVENS.push({ g, x, y, z, sd: x < 0 ? -1 : 1 });
}
function nuvens(t, fecha, abre, cor) {
  nuvemMat.color.set(cor);  nuvemMat.emissiveIntensity = 0.05;
  NUVENS.forEach((n, i) => {
    n.g.visible = fecha > 0.01 && abre < 0.99; if (!n.g.visible) return;
    const k = clamp(fecha * 1.4 - (i % 8) * 0.05), z0 = -260;
    n.g.position.set(n.x + n.sd * abre * 260 + Math.sin(t * 0.3 + i) * 2, lerp(8, n.y, k) + abre * 60, lerp(z0, n.z, k));
  });
}

// ——— ÁGUA: uma malha só, que segue a câmera; a altura vem de uma função do mundo (o barco boia nela) ———
const AG = new THREE.PlaneGeometry(200, 200, 130, 130); AG.rotateX(-Math.PI / 2);
const agBase = Float32Array.from(AG.attributes.position.array);
const aguaMat = toon('#3a86c8', { emissive: new THREE.Color('#14467a'), emissiveIntensity: 0.4 });
const AGUA = new THREE.Mesh(AG, aguaMat); scene.add(AGUA);
let AMP = 0.1, TT = 0;
const onda = (x, z) => AMP * (Math.sin(x * 0.42 + TT * 1.7) * 0.6 + Math.sin(z * 0.5 - TT * 1.35) * 0.5 + Math.sin((x + z) * 1.0 + TT * 2.5) * 0.18);
function agua(t, amp, cor, em) {
  AMP = amp; TT = t; AGUA.visible = true; aguaMat.color.set(cor); aguaMat.emissive.set(em);
  const ox = Math.round(cam.position.x), oz = Math.round(cam.position.z) - 70; AGUA.position.set(ox, 0, oz);
  const p = AG.attributes.position.array; for (let i = 0; i < p.length; i += 3) p[i + 1] = onda(agBase[i] + ox, agBase[i + 2] + oz);
  AG.attributes.position.needsUpdate = true; AG.computeVertexNormals();
}
const BRILHOS = Array.from({ length: 60 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.06), somar('#fff0d0', 0.4)); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
function brilhos(t, o, cx = 0, larg = 30) { BRILHOS.forEach((m, i) => { m.visible = o > 0.01; if (!m.visible) return; const x = cam.position.x + cx + (rnd(i) - .5) * larg, z = cam.position.z - 6 - rnd(i * 3) * 60; m.position.set(x, onda(x, z) + 0.05, z); m.material.opacity = o * (0.3 + 0.2 * Math.sin(t * 1.6 + i)); }); }
// a margem ao longe (montes) — some na névoa da tempestade
for (const [x, z, r, c] of [[-120, -230, 40, '#7a8a58'], [-40, -260, 55, '#8a9a64'], [60, -240, 45, '#7a9060'], [150, -250, 50, '#8a9468']]) add(scene, new THREE.Mesh(esfera(r, 20, 10), toon(c)), x, -r * 0.72, z, 0.0).scale.set(1.8, 1, 1);

// ——— chuva (segue a câmera) ———
const CHUVA_N = 1500;
const chuva = new THREE.InstancedMesh(new THREE.BoxGeometry(0.016, 0.7, 0.016), new THREE.MeshBasicMaterial({ color: '#d6e4ff', transparent: true, opacity: 0.5, depthWrite: false, fog: false }), CHUVA_N); scene.add(chuva);
const dummy = new THREE.Object3D(), dirv = new THREE.Vector3();
function chover(t, dens) {
  chuva.visible = dens > 0.01; if (!chuva.visible) return;
  cam.getWorldDirection(dirv); dirv.y = 0; dirv.normalize(); const rt = new THREE.Vector3(-dirv.z, 0, dirv.x);
  const n = Math.floor(CHUVA_N * dens);
  for (let i = 0; i < CHUVA_N; i++) {
    if (i >= n) { dummy.position.set(0, -999, 0); dummy.scale.setScalar(0.001); dummy.updateMatrix(); chuva.setMatrixAt(i, dummy.matrix); continue; }
    const fall = (t * 14 + rnd(i * 3.3) * 22) % 22;
    const d = 2.8 + rnd(i * 7.1) * 22, s = (rnd(i) - .5) * d * 0.75;
    dummy.position.set(cam.position.x + dirv.x * d + rt.x * s - fall * 0.16, cam.position.y + 11 - fall, cam.position.z + dirv.z * d + rt.z * s);
    dummy.rotation.set(0, 0, -0.16); dummy.scale.setScalar(1); dummy.updateMatrix(); chuva.setMatrixAt(i, dummy.matrix);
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
const flash = (t, t0) => t < t0 ? 0 : t < t0 + 0.15 ? sm((t - t0) / 0.15) : t < t0 + 0.3 ? 1 : 1 - ease(t, t0 + 0.3, t0 + 0.95);
// [tempo, raio, posição relativa à câmera (lado, fundo)]
const RELAMPAGOS = [[10.05, 0, -16, -90], [12.75, 1, 18, -90], [18.3, 0, -20, -90], [22.75, 1, 16, -90], [33.0, 0, 20, -90]];
// respingos
const SPLASH = Array.from({ length: 24 }, () => { const m = new THREE.Mesh(esfera(0.055, 8, 6), new THREE.MeshBasicMaterial({ color: '#cfe6f6', fog: false })); scene.add(m); return m; });
function respingo(x, y, z, k, s = 1, base = 0, n = 12) {
  if (k <= 0 || k >= 1) return;
  for (let i = 0; i < n; i++) { const m = SPLASH[base + i]; m.visible = true; const a = i / n * Math.PI * 2 + rnd(i) * 0.4, r = (0.5 + rnd(i * 3) * 0.9) * s * k;
    m.position.set(x + Math.cos(a) * r, y + Math.sin(Math.PI * k) * (1.0 + rnd(i * 5) * 1.2) * s, z + Math.abs(Math.sin(a)) * r * 0.5); m.scale.setScalar(s * (1.3 - k * 0.6)); }
}

// ——— O BARCO de pesca (popa à esquerda, x < 0; proa à direita) ———
const BARCO = new THREE.Group(); scene.add(BARCO);
const DECK = 0.5, POPA = 0.85;   // piso do barco e o tablado da popa (onde Jesus dorme)
let MASTRO, VELA, FLAMULA, AGUA_IN, LANTERNA;
{
  const sh = new THREE.Shape(); sh.moveTo(-3.5, DECK); sh.lineTo(-4.3, 1.45); sh.quadraticCurveTo(-3.9, -0.4, -2.5, -0.5); sh.lineTo(2.3, -0.5); sh.quadraticCurveTo(3.9, -0.4, 4.5, 1.55); sh.lineTo(3.6, DECK); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 2.1, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2, curveSegments: 16 }); geo.translate(0, 0, -1.05);
  const tabua = textura('#8a5a32', g => { g.strokeStyle = 'rgba(50,25,10,.5)'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, i * 128 + 5); g.lineTo(512, i * 128 + 5); g.stroke(); } }, 1);
  add(BARCO, new THREE.Mesh(geo, [toon('#ffffff', { map: tabua }), toon('#6a4022')]), 0, 0, 0, 0.05);
  add(BARCO, new THREE.Mesh(box(7.6, 0.1, 0.06), toon('#2f6a8a')), 0, 0.15, 1.1, 0.02);   // faixa azul pintada no casco
  const piso = textura('#b8844e', g => { g.strokeStyle = 'rgba(80,45,20,.5)'; g.lineWidth = 5; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } }, 1); piso.repeat.set(3, 1);
  add(BARCO, new THREE.Mesh(box(7.0, 0.06, 2.0), toon('#ffffff', { map: piso })), 0.05, DECK, 0, 0.02);
  const borda = toon('#7a4a28'), corr = toon('#5a3418');
  for (const s of [-1, 1]) { add(BARCO, new THREE.Mesh(box(7.2, 0.5, 0.1), borda), 0.05, DECK + 0.25, s * 1.05, 0.025); add(BARCO, new THREE.Mesh(box(7.2, 0.07, 0.18), corr), 0.05, DECK + 0.52, s * 1.05, 0.015); }
  // tablado da popa
  add(BARCO, new THREE.Mesh(box(1.9, POPA - DECK, 2.0), toon('#a8743e')), -2.72, (POPA + DECK) / 2, 0, 0.03);
  add(BARCO, new THREE.Mesh(box(0.7, 0.3, 0.45), toon('#7a5030')), -2.55, POPA + 0.15, -0.62, 0.025);   // banquinho da popa
  // remos deitados ao longo da borda de trás e um cesto com a rede na proa
  for (const dx of [-0.6, 1.6]) { const r = add(BARCO, new THREE.Mesh(cil(0.05, 0.05, 3.0, 8), toon('#9a6a3a')), dx, DECK + 0.6, -0.95, 0.02); r.rotation.z = Math.PI / 2; add(BARCO, new THREE.Mesh(box(0.55, 0.05, 0.18), toon('#9a6a3a')), dx + 1.6, DECK + 0.6, -0.95, 0.02); }
  add(BARCO, new THREE.Mesh(cil(0.32, 0.26, 0.42, 14), toon('#b08a4a')), 3.25, DECK + 0.21, -0.45, 0.03);
  add(BARCO, new THREE.Mesh(esfera(0.3, 12, 8), toon('#9a9a7a')), 3.25, DECK + 0.42, -0.45, 0.02).scale.set(1, 0.4, 1);
  // mastro, verga, vela e a flâmula no alto
  MASTRO = new THREE.Group(); MASTRO.position.set(0.45, DECK, -0.6); BARCO.add(MASTRO);
  add(MASTRO, new THREE.Mesh(cil(0.08, 0.11, 4.6, 10), toon('#6a4428')), 0, 2.3, 0, 0.025);
  const verga = add(MASTRO, new THREE.Mesh(cil(0.06, 0.06, 3.4, 8), toon('#6a4428')), 0, 4.1, 0.1, 0.02); verga.rotation.z = Math.PI / 2;
  const vgeo = new THREE.PlaneGeometry(3.1, 2.5, 12, 6);
  const velaTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'); g.fillStyle = '#efe4c8'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#c0703a'; g.fillRect(0, 168, 256, 26); g.strokeStyle = 'rgba(120,90,50,.35)'; g.lineWidth = 3; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(i * 43, 0); g.lineTo(i * 43, 256); g.stroke(); } return tex(c); })();
  VELA = add(MASTRO, new THREE.Mesh(vgeo, toon('#ffffff', { map: velaTx, side: THREE.DoubleSide })), 0, 2.8, 0.18, 0.03);
  VELA.userData.base = Float32Array.from(vgeo.attributes.position.array);
  const fl = new THREE.PlaneGeometry(0.9, 0.3, 8, 1); fl.translate(0.45, 0, 0);
  FLAMULA = add(MASTRO, new THREE.Mesh(fl, toon('#c0402a', { side: THREE.DoubleSide })), 0, 4.55, 0, 0.0);
  FLAMULA.userData.base = Float32Array.from(fl.attributes.position.array);
  // lanterna pendurada no mastro (acende de verdade à noite)
  LANTERNA = new THREE.Group(); LANTERNA.position.set(0.0, 2.25, 0.16); MASTRO.add(LANTERNA);
  add(LANTERNA, new THREE.Mesh(box(0.18, 0.24, 0.18), toon('#4a3a2a')), 0, 0, 0, 0.015);
  const vid = new THREE.Mesh(box(0.13, 0.17, 0.19), new THREE.MeshBasicMaterial({ color: '#ffcf70' })); LANTERNA.add(vid);
  const lg = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), glowMat(brilhoCv(255, 200, 110), 0)); lg.name = 'glow'; LANTERNA.add(lg);
  // água dentro do barco (sobe com a tempestade)
  AGUA_IN = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 2.0), new THREE.MeshBasicMaterial({ color: '#4a88b8', transparent: true, opacity: 0.82, depthWrite: true }));
  AGUA_IN.rotation.x = -Math.PI / 2; AGUA_IN.position.set(0.75, DECK + 0.04, 0); BARCO.add(AGUA_IN);
}
function vela(t, vento, calma, recolhe = 0) {
  const sy = lerp(1, 0.16, recolhe); VELA.scale.y = sy; VELA.position.y = 4.05 - 1.25 * sy; // a vela enfunada que tremula com o vento; quando o vento obedece, ela murcha
  const p = VELA.geometry.attributes.position.array, b = VELA.userData.base;
  for (let i = 0; i < p.length; i += 3) { const x = b[i], y = b[i + 1], f = 1 - Math.abs(y) / 2.5;
    p[i + 2] = 0.24 * Math.cos(x / 3.1 * Math.PI) * f + vento * 0.14 * Math.sin(t * 9 + x * 2.2 + y) * f;
    p[i + 1] = y; }
  VELA.geometry.attributes.position.needsUpdate = true; VELA.geometry.computeVertexNormals();
  const q = FLAMULA.geometry.attributes.position.array, c = FLAMULA.userData.base;
  for (let i = 0; i < q.length; i += 3) { const x = c[i], u = x / 0.9;
    q[i + 2] = (0.06 + vento * 0.22) * Math.sin(t * (4 + vento * 8) - x * 6) * u * (1 - calma);
    q[i] = lerp(x, x * 0.25, calma); q[i + 1] = c[i + 1] - calma * x * 0.95; }
  FLAMULA.geometry.attributes.position.needsUpdate = true;
}
const _v = new THREE.Vector3();
let TOMBO = 0;
function barco(t, k = 1, extra = 0) {
  const y = onda(0, 0), pz = Math.atan((onda(3, 0) - onda(-3, 0)) / 6), px = Math.atan((onda(0, 1.2) - onda(0, -1.2)) / 2.4);
  BARCO.position.set(0, y, 0);
  BARCO.rotation.set(-px * 0.6 * k + Math.sin(t * 1.4 + 1) * 0.06 * extra + TOMBO, 0, pz * 0.7 * k + Math.sin(t * 1.8) * 0.08 * extra);
  MASTRO.rotation.z = Math.sin(t * 2.6) * 0.03 * extra;
  BARCO.updateMatrixWorld(true);
}
const noBarco = (lx, lz, y = DECK) => BARCO.localToWorld(_v.set(lx, y, lz)).clone();

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#c9946a', manto: '#5a6a8a', faixa: '#3a2a20', cabelo: '#9a9690', estilo: 'curto', barba: '#9a9690' },
  joao: { pele: '#e2b48c', manto: '#a8503a', barra: '#e6d3b0', cabelo: '#3a2418', estilo: 'longo' },
  andre: { pele: '#d9a87e', manto: '#4f8a5a', faixa: '#e6d3b0', cabelo: '#5a3a22', estilo: 'curto', barba: '#5a3a22' },
  tiago: { pele: '#c99a72', manto: '#c0703a', barra: '#5a3a22', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#e6d3b0', turbante2: '#8a6a3a' },
  mateus: { pele: '#e2b98f', manto: '#7a4a8a', faixa: '#f2c230', cabelo: '#6b4a30', estilo: 'curto' },
};
const HD = { jesus: 2, pedro: 1.6, joao: 1.5 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.3, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q, roll: 0, yawMax: null };
}
// pessoa num ponto do barco (lx, lz) com os pés em y local; roll = deitar (+90° = cabeça para a esquerda)
function pessoa(k, lx, lz, p, luzc, y = DECK, roll = 0, yawMax = null) {
  const c = cards[k], w = noBarco(lx, lz, y); c.m.visible = true; c.m.position.copy(w); c.m.scale.setScalar(1); c.roll = roll; c.yawMax = yawMax;
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const ERGUE = { armL: 2.5, bendL: 0.3, armR: 2.5, bendR: 0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const COLO = { armL: 0.35, bendL: -1.2, armR: 0.35, bendR: -1.2 };
const BARRIGA = { armL: 0.3, bendL: -1.9, armR: 0.3, bendR: -1.9 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// tirar água com o balde: abaixa e enche (0–0,45), sobe até o peito (0,45–0,65), vira para fora (0,65–1)
function balde(t, ph, per = 1.15) {
  const u = ((t / per) + ph) % 1;
  if (u < 0.45) { const k = Math.sin(u / 0.45 * Math.PI); return { ...ik(-1, 262, 640 + 60 * k), ...ik(1, 338, 640 + 60 * k), balde: 0, lean: 6 * k }; }
  if (u < 0.65) { const k = sm((u - 0.45) / 0.2); return { ...ik(-1, 262, lerp(640, 470, k)), ...ik(1, 338, lerp(640, 470, k)), balde: 0 }; }
  const k = sm((u - 0.65) / 0.25); return { ...ik(-1, lerp(262, 300, k), 470 - 30 * k), ...ik(1, lerp(338, 380, k), 470 - 30 * k), balde: 1.0 * k, lean: -4 * k };
}
// pânico: corre de um lado para o outro, braços para cima
const panico = (t, i, look = 0) => ({ e: 'medo', blink: false, look, ...ERGUE, armL: 2.4 + Math.sin(t * 9 + i) * 0.15, armR: 2.4 + Math.sin(t * 9 + i + 1) * 0.15, ...passo(t, 11, i) });

// ——— câmera (relativa ao barco: sobe e desce com ele, um pouco) ———
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov, k = 0.6) => PL.push([a, b, p0, p1 || p0, l0, l1 || l0, fov, k]);
function plano(t, a, b, p0, p1, l0, l1, fov = 42, kk = 0.6) {
  const k = sm((t - a) / (b - a)), by = BARCO.position.y * kk;
  cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k) + by, lerp(p0[2], p1[2], k));
  cam.up.set(Math.sin(BARCO.rotation.z * 0.25), 1, 0).normalize();
  cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k) + by, lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
// 1 · "olha, isso aqui muda tua perspectiva": o mar no fim de tarde; a câmera chega no barco e em Jesus (até "Jesus", 3,36)
P(0, 3.36, [7, 4.6, 24], [-1.2, 2.5, 7.6], [0, 1.8, 0], [-1.9, 1.5, 0], 46, 0.3);
// 2 · "Jesus tava no barco com geral" (todos) · "atravessando de boa": Jesus boceja e deita no travesseiro
P(3.36, 5.32, [6.8, 3.9, 9.6], [6.5, 3.8, 9.2], [0.15, 1.2, 0], null, 48);
P(5.32, 5.95, [-2.65, 2.7, 4.0], [-2.65, 2.68, 3.9], [-2.65, 1.45, 0], null, 46);
P(5.95, 6.88, [-2.5, 3.4, 3.6], [-2.5, 3.35, 3.4], [-2.6, 1.05, -0.1], null, 48);   // corte: já deitado no travesseiro
// 3 · "e do nada o céu fecha": câmera baixa, o céu ocupa o quadro
P(6.88, 9.28, [2.6, 1.7, 7.4], [2.4, 1.6, 7.0], [0.2, 4.0, -8], [0.2, 4.4, -8], 50);
// 4 · "vem uma tempestade violenta": de longe, ondas, chuva e relâmpago
P(9.28, 11.44, [3.5, 4.2, 15.5], [2.6, 3.6, 13.5], [0, 1.6, 0], null, 50, 0.3);
// 5 · "água entrando e o barco virando, um caos": no convés
P(11.44, 14.32, [3.6, 3.6, 5.4], [3.4, 3.5, 5.1], [0.8, 1.0, 0], null, 50);
// 6 · "e o mais doido?": Pedro se vira para trás, espantado
P(14.32, 15.68, [-1.0, 2.1, 3.6], [-1.05, 2.05, 3.4], [-1.0, 1.7, 0], null, 40);
// 7 · "Jesus simplesmente tava dormindo, largado num canto": close dele dormindo no travesseiro
P(15.68, 19.12, [-2.6, 3.6, 3.5], [-2.6, 3.5, 3.2], [-2.6, 1.0, -0.2], null, 46);
// 8 · "como se nada estivesse acontecendo": da proa, os discípulos tirando água e Jesus dormindo lá atrás
P(19.12, 21.44, [3.8, 3.5, 4.4], [3.6, 3.4, 4.1], [-1.4, 0.9, 0], null, 50);
// 9 · "os discípulos entram em pânico real"
P(21.44, 23.68, [1.8, 2.6, 6.0], [1.8, 2.55, 5.7], [1.8, 1.35, 0], null, 50);
// 10 · "e sacodem ele": "não, para, a gente vai morrer!"
P(23.68, 27.33, [-2.65, 2.5, 4.3], [-2.65, 2.45, 4.1], [-2.65, 1.3, 0], null, 50);
// 11 · "como se ele tivesse esquecido que tava todo mundo ali": da popa, todos no quadro
P(27.33, 30.48, [-5.9, 3.6, 6.6], [-5.9, 3.6, 6.6], [-1.15, 1.3, 0], null, 60);
// 12 · "aí Jesus levanta com uma calma…"
P(30.48, 31.24, [-2.5, 3.4, 3.6], [-2.5, 3.38, 3.5], [-2.6, 1.05, -0.1], null, 48);
P(31.24, 34.40, [-2.6, 2.3, 5.0], [-2.6, 2.3, 4.6], [-2.6, 1.75, 0], null, 46);   // corte: já de pé
// 13 · "e manda a tempestade parar": câmera baixa, a mão estendida para o mar; em "parar" (35,36) tudo começa a acalmar
P(34.40, 36.96, [-1.0, 1.5, 4.9], [-1.1, 1.5, 4.7], [-2.5, 2.4, 0], null, 50);
// 14 · "e na mesma hora tudo fica quieto, um silêncio pesado": de longe, o mar liso, o céu abre, estrelas e lua
P(36.96, 41.04, [4.5, 3.0, 17], [3.6, 2.6, 15.0], [0, 2.4, 0], [0, 2.8, 0], 50, 0.3);
// 15 · "e aí o clima muda total: em vez de alívio, bate aquele medo diferente"
P(41.04, 44.52, [-0.05, 2.5, 6.0], [-0.05, 2.45, 5.6], [-0.05, 1.5, 0], null, 50);
// 16 · "porque perceberam…": eles cochicham, olhando para Jesus lá atrás
P(44.52, 46.40, [-0.02, 2.25, 3.5], [-0.02, 2.22, 3.3], [-0.02, 1.6, 0], null, 40);
P(46.40, 48.24, [0.6, 2.25, 3.5], [0.6, 2.22, 3.3], [0.6, 1.6, 0], null, 40);
// 17 · "não era só uma ventania que tinha obedecido": Jesus calmo; a vela murcha e a flâmula cai
P(48.24, 51.12, [-1.4, 1.9, 4.6], [-1.45, 1.95, 4.3], [-2.55, 2.3, 0], null, 46);
// 18 · "tem momentos… é o silêncio depois dela": rostos em plano médio e depois o barco no mar parado, sob as estrelas
P(51.12, 53.60, [-6.0, 2.9, 3.6], [-5.9, 2.9, 3.5], [-1.2, 1.55, 0], null, 50);
P(53.60, 60, [-5.9, 2.9, 3.5], [-6.5, 5.2, 9.5], [-1.2, 1.55, 0], [-0.8, 1.8, 0], 50, 0.3);

const AMB = {
  tarde: { top: '#4a58a8', hor: '#ffb87a', hs: '#ffe2c4', hg: '#6a5a58', hi: 2.3, kc: '#ffc890', ki: 2.0, luz: '#ffeadc', fog: '#eab48c' },
  escuro: { top: '#3a3a52', hor: '#8a7a80', hs: '#c8c0c8', hg: '#4a4450', hi: 2.0, kc: '#c8c0c8', ki: 1.3, luz: '#e2dce2', fog: '#6a6470' },
  tempest: { top: '#232a38', hor: '#56606e', hs: '#b8c0d0', hg: '#3a4048', hi: 2.2, kc: '#c8d0e0', ki: 1.2, luz: '#d8dce8', fog: '#4a5462' },
  raio: { top: '#5a6488', hor: '#a8b0c8', hs: '#e0e4ff', hg: '#5a6070', hi: 2.5, kc: '#e8ecff', ki: 1.8, luz: '#eef0fa', fog: '#7a8498' },
  noite: { top: '#0c1430', hor: '#34406e', hs: '#d8d0e0', hg: '#4a4250', hi: 2.2, kc: '#c8d4ff', ki: 0.9, luz: '#f2e8e4', fog: '#2a3460' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki; scene.fog.color.set(a.fog);
  return a.luz;
}
const ambMix = (a, b, k) => { const o = {}; for (const c of Object.keys(a)) o[c] = typeof a[c] === 'number' ? lerp(a[c], b[c], k) : mixc(a[c], b[c], k); return o; };

// posições no barco (x local, z local)
const POS = { pedro: [-1.25, 0.35], joao: [-0.35, -0.3], andre: [0.95, 0.3], tiago: [1.85, -0.25], mateus: [2.75, 0.2] };
const JS = [-2.55, -0.1];          // Jesus sentado no tablado da popa
const JD = [-1.85, 0.0];          // Jesus deitado: os pés aqui, a cabeça para a popa
const JD_Y = POPA + 0.3;

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  // ——— clima ———
  const fecha = ease(t, 7.3, 9.0);                                   // "do nada o céu fecha"
  const calma = ease(t, 35.36, 36.3);                                // "parar": a calmaria começa na palavra
  const tormenta = ease(t, 8.6, 10.0) * (1 - calma);
  const amp = lerp(0.05, 0.42, ease(t, 9.28, 10.3)) * (1 - calma) + 0.012 * calma;
  const noite = ease(t, 35.36, 36.9);
  let A = ambMix(AMB.tarde, AMB.escuro, fecha);
  A = ambMix(A, AMB.tempest, tormenta);
  if (calma > 0) A = ambMix(A, AMB.noite, noite);
  let f = 0; for (const [t0] of RELAMPAGOS) f = Math.max(f, flash(t, t0));
  if (f > 0) A = ambMix(A, AMB.raio, 0.35 * f);
  const L = ambiente(A);
  scene.fog.near = lerp(60, 14, tormenta) + 40 * noite * 0; scene.fog.far = lerp(320, 90, tormenta);

  // ——— câmera e mar ———
  TT = t; AMP = amp;
  const vento = Math.max(tormenta, 0.12) * (1 - ease(t, 35.36, 35.66));
  TOMBO = 0.2 * Math.sin(clamp((t - 12.56) / 1.1) * Math.PI) + 0.12 * Math.sin(clamp((t - 11.5) / 0.9) * Math.PI);   // "virando": o barco aderna para o lado da câmera
  barco(t, 1 + tormenta * 0.4, tormenta);
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  agua(t, amp, mixc(mixc('#3a7ab8', '#2a4a68', tormenta), '#1c3460', noite), mixc(mixc('#1c4a7a', '#0e2238', tormenta), '#0a1838', noite));
  vela(t, vento * (1 - ease(t, 8.7, 9.6)), ease(t, 48.4, 50.2), ease(t, 8.7, 9.6));
  chover(t, ease(t, 9.0, 9.9) * (1 - ease(t, 35.36, 35.66)));
  nuvens(t, fecha, ease(t, 35.36, 36.7), mixc(mixc('#7a7486', '#3a3e4c', tormenta), '#2a3050', noite));
  // sol baixo à esquerda (some quando o céu fecha); lua e estrelas quando o céu abre
  astro(SOL, -0.55, 0.06, -0.83, 400, 1 - ease(t, 7.2, 8.6));
  astro(LUA, -0.22, 0.2, -0.95, 380, ease(t, 35.6, 36.8));
  ESTRELAS.position.copy(cam.position); ESTRELAS.material.opacity = 0.9 * ease(t, 35.8, 36.9);
  ESTRELAS.visible = ESTRELAS.material.opacity > 0.01;
  // brilhos na água: o sol de fim de tarde; depois o luar
  BRILHOS.forEach(m => m.visible = false);
  if (t < 8.6) brilhos(t, 1 - ease(t, 7.4, 8.6), -10, 30); else if (t > 37) brilhos(t, ease(t, 37.5, 40), 8, 26);
  // lanterna: fraca no fim de tarde, apagada na tempestade, acesa à noite
  const lan = t < 8 ? 0.35 : t > 36.5 ? ease(t, 36.5, 38.5) : 0;
  const lg = LANTERNA.getObjectByName('glow'); lg.quaternion.copy(cam.quaternion); lg.material.opacity = 0.8 * lan; LANTERNA.children[1].material.color.set(lan > 0.05 ? '#ffcf70' : '#6a6050');
  LANTERNA.getWorldPosition(_v); lampLuz.position.copy(_v).add(V3(0, -0.2, 0.6)); lampLuz.intensity = 1.6 * lan;
  // relâmpagos lá no fundo
  RAIOS.forEach(r => r.g.visible = false);
  for (const [t0, i, sx, sz] of RELAMPAGOS) { const fl = flash(t, t0); if (fl > 0) { const r = RAIOS[i]; cam.getWorldDirection(dirv); dirv.y = 0; dirv.normalize(); r.g.visible = true; r.g.position.set(cam.position.x + dirv.x * -sz + -dirv.z * sx, 32, cam.position.z + dirv.z * -sz + dirv.x * sx); r.g.quaternion.copy(cam.quaternion); r.g.scale.setScalar(1.15); r.mat.opacity = 0.9 * fl; } }
  // água dentro do barco: entra em "água entrando" (11,44) e sobe; depois da calmaria fica um pouco
  const nivel = 0.05 + 0.2 * ease(t, 11.5, 13.6) + 0.06 * ease(t, 16, 30) - 0.1 * ease(t, 38, 46);
  AGUA_IN.position.y = DECK + nivel; AGUA_IN.visible = t >= 11.4;
  SPLASH.forEach(m => m.visible = false);
  for (const [t0, lx, b] of [[11.5, 3.3, 0], [12.35, 2.9, 12]]) { const k = (t - t0) / 0.8; if (k > 0 && k < 1) { const p = noBarco(lx, 1.15, 1.0); respingo(p.x, p.y, p.z, k, 0.8, b); } }
  // onda batendo durante a tempestade, nos planos de fora
  if (t >= 9.28 && t < 11.44) { const k = (t - 10.4) / 0.9; const p = noBarco(4.6, 1.3, 0.2); respingo(p.x, p.y, p.z, k, 0.9, 0); }

  // ——— personagens ———
  for (const c of Object.values(cards)) { c.m.visible = false; c.roll = 0; c.yawMax = null; }
  const chave = (t >= 15.68 && t < 19.12) || (t >= 30.48 && t < 41.04);
  const BL = s => !chave && blinkAt(t, s);
  const molhado = tormenta > 0.5 ? (t * 1.3) % 1 : undefined;

  // JESUS
  {
    const deita = t >= 5.95 ? 1 : 0, dePe = t >= 31.24;   // deitar e levantar acontecem no corte (nunca girar o cartão à vista)
    let deitado = t >= 5.95 && t < 31.24 + 0.56;
    if (t < 5.95) { // sentado no tablado da popa, conversando; em "de boa" boceja
      const boc = t >= 5.35;
      pessoa('jesus', JS[0], JS[1], { e: boc ? 'boceja' : (talk(t, 3.6, 4.6) ? 'talk' : 'happy'), blink: BL(1), look: 0.7, sentado: true, ...(boc ? { armL: 2.4, bendL: 0.5, armR: 0.35, bendR: -1.2 } : COLO) }, L, POPA);
    } else if (!dePe) { // deitado: dorme; é sacudido; acorda
      const k = deita, sacode = t >= 23.75 && t < 26.4 ? Math.sin(t * 17) * 0.035 : 0, acordou = t >= 26.45;
      const x = lerp(JS[0], JD[0], k) + sacode, z = lerp(JS[1], JD[1], k), y = lerp(POPA, JD_Y, k);
      const p = k < 1 ? { e: 'sleep', blink: false, look: 0, sentado: k < 0.5, semSombra: k > 0.3, travesseiro: k > 0.6 ? '#d8c49a' : undefined, ...BARRIGA }
        : { e: acordou ? 'neutral' : 'sleep', blink: acordou && t > 27.5 ? BL(1) : false, look: acordou ? 0.6 : 0, semSombra: true, travesseiro: '#d8c49a', aceno: sacode * 200, ...BARRIGA, maosOutro: t >= 23.68 && t < 26.45 ? [{ de: [478, 400 + sacode * 300], ate: [392, 450 + sacode * 300], manga: '#a8503a', pele: '#e2b48c' }, { de: [478, 540 + sacode * 300], ate: [396, 580 + sacode * 300], manga: '#a8503a', pele: '#e2b48c' }] : undefined, ...(t >= 28.6 ? { look: 0.9 } : {}) };
      pessoa('jesus', x, z, p, L, y, Math.PI / 2 * k, 0.5);
    } else if (t < 34.4) { // de pé, com calma
      pessoa('jesus', JS[0], JS[1], { e: t >= 32.1 ? 'sereno' : 'neutral', blink: false, look: 0.3, armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 }, L, POPA);
    } else if (t < 41.04) { // fala ao vento e ao mar com a mão estendida; depois baixa a mão
      const ergue = ease(t, 34.4, 34.75), baixa = ease(t, 37.6, 38.4);
      pessoa('jesus', JS[0], JS[1], { e: talk(t, 34.45, 35.95) ? 'talk' : 'sereno', blink: false, look: 0.8, armL: 0.3, bendL: -0.3, armR: lerp(0.3, lerp(2.05, 0.3, baixa), ergue), bendR: lerp(-0.3, -0.05, ergue * (1 - baixa)), brilho: 0 }, L, POPA);
    } else if (t < 51.12) { // de pé, sereno, olhando o mar
      pessoa('jesus', JS[0], JS[1], { e: 'sereno', blink: false, look: t < 48.24 ? 0.4 : 0.6, armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 }, L, POPA);
    } else {
      pessoa('jesus', JS[0], JS[1], { e: 'sereno', blink: false, look: 0.5, armL: 0.35, bendL: -1.2, armR: 0.35, bendR: -1.2 }, L, POPA);
    }
  }

  // DISCÍPULOS
  const D = (k, dx = 0, dz = 0) => [POS[k][0] + dx, POS[k][1] + dz];
  const pos = (k, p, dx = 0, dz = 0, y = DECK) => { const [x, z] = D(k, dx, dz); pessoa(k, x, z, p, L, y); };
  if (t < 6.88) { // de boa: sentados, conversando, rindo
    pos('pedro', { e: talk(t, 1.0, 2.2) ? 'talk' : 'happy', blink: BL(2), look: -0.7, sentado: true, ...COLO });
    pos('joao', { e: 'happy', blink: BL(3), look: -0.6, sentado: true, ...COLO });
    pos('andre', { e: talk(t, 4.4, 5.2) ? 'talk' : 'happy', blink: BL(4), look: 0.6, sentado: true, armL: 0.35, bendL: -1.2, armR: 1.0, bendR: -0.5 });
    pos('tiago', { e: 'ri', blink: false, look: -0.6, sentado: true, ...COLO });
    pos('mateus', { e: 'happy', blink: BL(6), look: -0.7, sentado: true, ...COLO });
  } else if (t < 9.28) { // "o céu fecha": olham para cima, espantados, e se levantam
    const sobe = t >= 8.5;
    for (const [k, i] of [['pedro', 2], ['joao', 3], ['andre', 4], ['tiago', 5], ['mateus', 6]]) pos(k, { e: t >= 7.9 + i * 0.05 ? 'surprised' : 'focus', cima: 1.6, blink: false, look: i % 2 ? 0.3 : -0.3, sentado: !sobe, ...(sobe ? MAOS : COLO) });
  } else if (t < 15.68) { // tempestade: pânico, seguram-se, correm
    const ag = t >= 11.44;
    pos('pedro', t >= 14.32 ? { e: 'medo', blink: false, look: -1, pingos: molhado, armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 } : { ...panico(t, 0, 0.4), pingos: molhado }, t >= 14.32 ? -0.1 : t >= 11.44 ? -0.35 + Math.sin(t * 2.1) * 0.1 : Math.sin(t * 2.1) * 0.15);
    pos('joao', ag ? { ...balde(t, 0.2), e: 'medo', blink: false, look: 0.4, pingos: molhado } : { e: 'medo', blink: false, look: -0.4, ...MAOS, pingos: molhado }, t >= 14.32 ? 0.6 : 0);
    pos('andre', ag ? { ...balde(t, 0.6), e: 'medo', blink: false, look: 0.5, pingos: molhado } : { ...panico(t, 2, 0.5), pingos: molhado }, Math.sin(t * 2.4 + 1) * 0.12);
    pos('tiago', { e: 'medo', blink: false, look: -0.5, armL: 1.6, bendL: -0.3, armR: 2.3, bendR: 0.2, pingos: molhado }, -0.55, -0.15);   // agarrado ao mastro
    pos('mateus', { ...panico(t, 4, -0.6), pingos: molhado }, t >= 11.44 ? 0.75 : Math.sin(t * 2.0 + 2) * 0.15);
  } else if (t < 23.68) { // tirando água com os baldes, desesperados
    pos('pedro', { ...balde(t, 0.1), e: 'medo', blink: false, look: 0.3, pingos: molhado });
    pos('joao', { ...balde(t, 0.45), e: 'medo', blink: false, look: -0.4, pingos: molhado });
    pos('andre', { ...balde(t, 0.75), e: 'medo', blink: false, look: 0.5, pingos: molhado });
    pos('tiago', { e: 'medo', blink: false, look: -0.5, armL: 1.6, bendL: -0.3, armR: 2.3, bendR: 0.2, pingos: molhado }, -0.55, -0.15);
    pos('mateus', t >= 21.44 ? { ...panico(t, 4, -0.6), pingos: molhado } : { ...balde(t, 0.3), e: 'medo', blink: false, look: -0.4, pingos: molhado }, t >= 21.44 ? Math.sin(t * 2.0 + 2) * 0.15 : 0);
  } else if (t < 27.33) { // Pedro e João sacodem Jesus; Pedro grita
    const grita = t >= 25.0 && t < 26.5;
    const sh = t < 26.45 ? Math.sin(t * 17) * 14 : 0;
    // Pedro, na frente, debruçado sobre as pernas de Jesus, as duas mãos no braço dele
    pessoa('pedro', -2.0, 0.35, { e: 'medo', blink: false, look: -1, pingos: molhado, lean: -8, aceno: grita ? Math.sin(t * 14) * 4 : 0, ...ik(-1, 125 + sh, 650), ...ik(1, 200 + sh, 592) }, L);
    // João, ajoelhado atrás, debruçado; as mãos dele aparecem no ombro de Jesus (desenhadas no cartão de Jesus)
    pessoa('joao', -2.85, -0.55, { e: 'medo', blink: false, look: 0.3, pingos: molhado, ajoelhado: true, lean: 8, ...ik(-1, 250 + sh, 700, 210), ...ik(1, 370 + sh, 700, 210) }, L, POPA);
    pos('andre', { ...balde(t, 0.75), e: 'medo', blink: false, look: -0.6, pingos: molhado });
    pos('tiago', { e: 'medo', blink: false, look: -0.5, armL: 1.6, bendL: -0.3, armR: 2.3, bendR: 0.2, pingos: molhado }, -0.55, -0.15);
    pos('mateus', { ...balde(t, 0.3), e: 'medo', blink: false, look: -0.4, pingos: molhado });
  } else if (t < 30.48) { // "como se ele tivesse esquecido que tava todo mundo ali": Pedro mostra todos com o braço; os outros olham
    pos('pedro', { e: 'medo', blink: false, look: -1, pingos: molhado, armL: 0.55, bendL: -1.4, armR: 1.35, bendR: -0.1 }, -0.25, 0.0);
    pessoa('joao', -3.05, -0.75, { e: 'medo', blink: false, look: 0.6, pingos: molhado, ...MAOS }, L, POPA);
    pos('andre', { e: 'medo', blink: false, look: -0.8, pingos: molhado, ...MAOS });
    pos('tiago', { e: 'medo', blink: false, look: -0.8, armL: 1.6, bendL: -0.3, armR: 2.3, bendR: 0.2, pingos: molhado }, -0.55, -0.15);
    pos('mateus', { e: 'medo', blink: false, look: -0.8, pingos: molhado, ...MAOS }, -1.0, -0.3);
  } else { // depois que Jesus se levanta: o grupo junto no meio do barco (João fica na popa, ao lado de Jesus)
    const Q = { pedro: [-1.0, 0.3], andre: [-0.35, -0.25], tiago: [0.3, 0.3], mateus: [0.9, -0.2] };
    const q = (k, p, dx = 0) => pessoa(k, Q[k][0] + dx, Q[k][1], p, L);
    const ok = t >= 37.0, molha = calma < 0.5 ? molhado : undefined;
    const alivio = false;
    const pAl = lk => ({ e: 'happy', blink: false, look: lk, armL: 0.7, bendL: -0.3, armR: 0.7, bendR: -0.3 });
    const pMe = lk => ({ e: t < 49.4 ? 'medo' : 'surprised', blink: false, look: lk, ...MAOS, lean: t >= 41.04 && t < 44.52 ? -4 : 0 });
    const fase = (lk, i) => t < 41.04 ? (ok ? pMe(lk) : { e: 'medo', blink: false, look: lk, pingos: molha, ...(i === 2 ? { armL: 1.6, bendL: -0.3, armR: 2.3, bendR: 0.2 } : MAOS) })
      : t < 44.52 ? (alivio ? pAl(lk) : pMe(lk))
      : t < 51.12 ? pMe(lk) : { e: i % 2 ? 'focus' : 'sereno', blink: false, look: lk, ...(i % 2 ? MAOS : { armL: 0.35, bendL: -1.2, armR: 0.35, bendR: -2.5 }) };
    const c1 = t >= 44.75 && t < 46.4, c2 = t >= 46.6 && t < 48.24;   // cochichos: André → Tiago; Tiago → Mateus
    const s1 = t >= 44.52 && t < 46.4, s2 = t >= 46.4 && t < 48.24;
    q('pedro', fase(-1, 0), s1 ? -0.2 : t < 41.04 ? 0.5 : 0);
    pessoa('joao', -3.35, -0.85, t < 31.24 ? { ...fase(0.6, 1), ajoelhado: true } : fase(0.6, 1), L, POPA);
    q('andre', c1 ? { e: 'medo', blink: false, look: 0.9, cochicha: true, armL: 0.35, bendL: -1.2 } : fase(-1, 3), s2 ? -0.35 : 0);
    q('tiago', c1 ? { e: 'medo', blink: false, look: -0.9, ...MAOS, aceno: Math.max(0, Math.sin((t - 45.2) * 7)) * 8 } : c2 ? { e: 'medo', blink: false, look: 0.9, cochicha: true, armL: 0.35, bendL: -1.2 } : fase(-1, 2));
    q('mateus', c2 ? { e: 'medo', blink: false, look: -0.9, ...MAOS, aceno: Math.max(0, Math.sin((t - 46.9) * 7)) * 8 } : fase(-1, 5), s1 ? 0.35 : 0);
  }

  for (const c of Object.values(cards)) if (c.m.visible) {
    encara(c.m);
    if (c.yawMax !== null && c.roll > 0.01) c.m.rotation.y = clamp(c.m.rotation.y, -c.yawMax, c.yawMax);
    c.m.rotation.z = c.roll;
  }
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
