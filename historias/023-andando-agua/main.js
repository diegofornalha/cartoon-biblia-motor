// 020 · Jesus anda sobre a água — estilo Cartoon 3D. Sem texto, letras ou números. Deus só como luz (aqui não aparece).
// Continuidade com 022-tempestade: o mesmo barco, o mesmo mar da Galileia, Jesus, Pedro, João, André, Tiago e Mateus.
// Linha do tempo = narração (020_andando-agua.mp3); cada evento cai no segundo da palavra dele.
// Tudo acontece à noite, com vento contrário: a lua e as estrelas já aparecem acesas desde o primeiro quadro.
// Sem pisca-pisca: a luz muda de forma contínua; nada de relâmpagos.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 49.44;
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
scene.fog = new THREE.Fog('#222c50', 40, 220);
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

// estrelas e lua (seguem a câmera) — acesas desde o primeiro quadro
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
function astro(G, dirx, diry, dirz, dist, o) {
  G.visible = o > 0.01; if (!G.visible) return;
  G.position.set(cam.position.x + dirx * dist, cam.position.y + diry * dist, cam.position.z + dirz * dist); G.lookAt(cam.position);
  G.children.forEach(m => { const mt = m.material; mt.userData.o ??= mt.opacity; mt.opacity = mt.userData.o * o; });
}

// nuvens escuras e opacas (sem transparência): no fim saem inteiras pelos lados do quadro
const nuvemMat = toon('#2a3050', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.04 });
const NUVENS = [];
for (let i = 0; i < 10; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 16 + rnd(i * 5) * 10;
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7], [-.4, .25, .6]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvemMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .75, .8);
  const x = (i % 5 - 2) * 40 - 30 + (rnd(i) - 0.5) * 14, z = -70 - Math.floor(i / 5) * 40 - rnd(i * 3) * 20, y = 34 + rnd(i * 7) * 10;
  NUVENS.push({ g, x, y, z, sd: x < 0 ? -1 : 1 });
}
function nuvens(t, abre) {
  NUVENS.forEach((n, i) => { n.g.visible = abre < 0.99; if (!n.g.visible) return; n.g.position.set(n.x + n.sd * abre * 300 + Math.sin(t * 0.3 + i) * 2, n.y + abre * 40, n.z); });
}

// ——— ÁGUA (segue a câmera); a altura vem de uma função do mundo: o barco boia nela e Jesus pisa nela ———
const AG = new THREE.PlaneGeometry(200, 200, 160, 160); AG.rotateX(-Math.PI / 2);
const agBase = Float32Array.from(AG.attributes.position.array);
const aguaMat = toon('#2a4a78', { emissive: new THREE.Color('#0e2240'), emissiveIntensity: 0.4 });
const AGUA = new THREE.Mesh(AG, aguaMat); scene.add(AGUA);
let AMP = 0.1, TT = 0;
const LOC = { x: 0, z: 0, a: 0 };   // ondas que sobem em volta de Pedro no "caos"
const onda = (x, z) => { let h = AMP * (Math.sin(x * 0.42 + TT * 1.7) * 0.6 + Math.sin(z * 0.5 - TT * 1.35) * 0.5 + Math.sin((x + z) * 1.0 + TT * 2.5) * 0.18);
  if (LOC.a > 0) { const d2 = (x - LOC.x) ** 2 + (z - LOC.z) ** 2; h += LOC.a * Math.exp(-d2 / 6) * Math.sin(Math.sqrt(d2) * 1.5 - TT * 4.5); } return h; };
function agua(t, amp, cor, em) {
  AMP = amp; TT = t; aguaMat.color.set(cor); aguaMat.emissive.set(em);
  const ox = Math.round(cam.position.x), oz = Math.round(cam.position.z) - 70; AGUA.position.set(ox, 0, oz);
  const p = AG.attributes.position.array; for (let i = 0; i < p.length; i += 3) p[i + 1] = onda(agBase[i] + ox, agBase[i + 2] + oz);
  AG.attributes.position.needsUpdate = true; AG.computeVertexNormals();
}
// cristas de espuma (o vento levanta carneirinhos) e o brilho do luar na água
const ESPUMA = Array.from({ length: 70 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.09), new THREE.MeshBasicMaterial({ color: '#c8d8ec', transparent: true, opacity: 0.5, depthWrite: false })); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
function espuma(t, o) { ESPUMA.forEach((m, i) => { m.visible = o > 0.01; if (!m.visible) return; const x = cam.position.x + (rnd(i * 1.7) - .5) * 50 - ((t * 1.5 + rnd(i) * 40) % 40) + 20, z = cam.position.z - 4 - rnd(i * 3.3) * 50; m.position.set(x, onda(x, z) + 0.06, z); m.material.opacity = o * (0.35 + 0.15 * Math.sin(t * 1.3 + i)); }); }
const BRILHOS = Array.from({ length: 60 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.06), somar('#fff0d0', 0.4)); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
function brilhos(t, o, cx = 0, larg = 30) { BRILHOS.forEach((m, i) => { m.visible = o > 0.01; if (!m.visible) return; const x = cam.position.x + cx + (rnd(i) - .5) * larg, z = cam.position.z - 6 - rnd(i * 3) * 60; m.position.set(x, onda(x, z) + 0.05, z); m.material.opacity = o * (0.3 + 0.2 * Math.sin(t * 1.6 + i)); }); }
// a margem ao longe (montes escuros)
for (const [x, z, r, c] of [[-120, -230, 40, '#3a4a48'], [-40, -260, 55, '#425250'], [60, -240, 45, '#3a4a4a'], [150, -250, 50, '#425050']]) add(scene, new THREE.Mesh(esfera(r, 20, 10), toon(c)), x, -r * 0.72, z, 0.0).scale.set(1.8, 1, 1);

// ——— vento: riscos finos e claros passando de lado (sem piscar) ———
const VN = 90;
const riscos = new THREE.InstancedMesh(new THREE.BoxGeometry(1.4, 0.014, 0.014), new THREE.MeshBasicMaterial({ color: '#dce6ff', transparent: true, opacity: 0.32, depthWrite: false, fog: false }), VN); scene.add(riscos);
const dummy = new THREE.Object3D(), dirv = new THREE.Vector3();
function vento(t, dens) {
  riscos.visible = dens > 0.01; if (!riscos.visible) return;
  riscos.material.opacity = 0.32 * dens;
  cam.getWorldDirection(dirv); dirv.y = 0; dirv.normalize(); const rt = new THREE.Vector3(-dirv.z, 0, dirv.x);
  for (let i = 0; i < VN; i++) {
    const d = 3 + rnd(i * 7.1) * 16, s = (rnd(i) - .5) * d * 0.7, run = ((t * 15 + rnd(i * 3.3) * 30) % 30) - 15;
    dummy.position.set(cam.position.x + dirv.x * d + rt.x * s - run, cam.position.y + (rnd(i * 5.5) - 0.55) * d * 0.9, cam.position.z + dirv.z * d + rt.z * s);
    dummy.rotation.set(0, 0, 0.06); dummy.scale.setScalar(1); dummy.updateMatrix(); riscos.setMatrixAt(i, dummy.matrix);
  }
  riscos.instanceMatrix.needsUpdate = true;
}
// respingos
const SPLASH = Array.from({ length: 36 }, () => { const m = new THREE.Mesh(esfera(0.055, 8, 6), new THREE.MeshBasicMaterial({ color: '#cfe6f6', fog: false })); scene.add(m); return m; });
function respingo(x, y, z, k, s = 1, base = 0, n = 12) {
  if (k <= 0 || k >= 1) return;
  for (let i = 0; i < n; i++) { const m = SPLASH[base + i]; m.visible = true; const a = i / n * Math.PI * 2 + rnd(i) * 0.4, r = (0.5 + rnd(i * 3) * 0.9) * s * k;
    m.position.set(x + Math.cos(a) * r, y + Math.sin(Math.PI * k) * (1.0 + rnd(i * 5) * 1.2) * s, z + Math.abs(Math.sin(a)) * r * 0.5); m.scale.setScalar(s * (1.3 - k * 0.6)); }
}
// anel de espuma em volta de quem está dentro da água (Pedro afundando)
const ANEL = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.46, 28), new THREE.MeshBasicMaterial({ color: '#dceaf6', transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }));
ANEL.rotation.x = -Math.PI / 2; ANEL.scale.set(1.1, 0.7, 1); scene.add(ANEL);

// rajada: gotas de spray varrendo de lado, na altura do corpo de Pedro (na frente e atrás dele)
const SPN = 90;
const spray = new THREE.InstancedMesh(esfera(0.024, 6, 4), new THREE.MeshBasicMaterial({ color: '#e4f0fa', fog: false }), SPN); scene.add(spray);
function rajada(t, k) {
  spray.visible = k > 0.01; if (!spray.visible) return;
  const n = Math.floor(SPN * k);
  for (let i = 0; i < SPN; i++) {
    if (i >= n) { dummy.position.set(0, -999, 0); dummy.scale.setScalar(0.001); dummy.updateMatrix(); spray.setMatrixAt(i, dummy.matrix); continue; }
    const per = 0.7 + rnd(i * 2.3) * 0.5, u = ((t / per) + rnd(i * 4.1)) % 1;
    const frente = i % 4 === 0, x = PED_AG[0] + 2.6 - u * 5.2, z = frente ? PED_AG[1] + 1.0 + rnd(i * 6.7) * 0.8 : PED_AG[1] - 0.45 - rnd(i * 6.7) * 1.6;
    dummy.position.set(x, onda(x, z) + 0.08 + rnd(i * 8.9) * (frente ? 0.3 : 0.75) + Math.sin(u * Math.PI) * 0.25, z);
    dummy.rotation.set(0, 0, 0); dummy.scale.set(2.6, 0.8, 0.8); dummy.updateMatrix(); spray.setMatrixAt(i, dummy.matrix);
  }
  spray.instanceMatrix.needsUpdate = true;
}
// pegadas: a cada passo sobre a água, um anel que se abre e some; e o reflexo claro embaixo de Jesus
const ANEIS = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.8, 1.0, 32), new THREE.MeshBasicMaterial({ color: '#e4eefa', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
const REFLEXO = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 1.6), new THREE.MeshBasicMaterial({ map: tex(brilhoCv(255, 246, 220)), transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
REFLEXO.rotation.x = -Math.PI / 2; scene.add(REFLEXO);
let PASSOS = [];   // [K (trilha), freq, t0, t1] de quem anda sobre a água
function pegadas(t) {
  ANEIS.forEach(m => m.visible = false); let a = 0;
  for (const [K, f, t0, t1] of PASSOS) {
    const n0 = Math.floor(t * f / Math.PI);
    for (let j = 0; j < 4 && a < ANEIS.length; j++) {
      const n = n0 - j, ts = n * Math.PI / f, age = t - ts;
      if (ts < t0 || ts > t1 || age > 1.3 || !andando(ts, K)) continue;
      const P0 = trilha(ts, K), sd = n % 2 ? 1 : -1, m = ANEIS[a++];
      const x = P0.x + sd * 0.12, z = P0.z + 0.05;
      m.visible = true; m.position.set(x, onda(x, z) + 0.03, z); const r = 0.18 + age * 0.55; m.scale.set(r, r * 0.6, 1); m.material.opacity = 0.75 * (1 - age / 1.3);
    }
  }
}

// ——— O BARCO (o mesmo da tempestade: popa à esquerda, x < 0; proa à direita) ———
const BARCO = new THREE.Group(); scene.add(BARCO);
const DECK = 0.5, POPA = 0.85, BORDA = DECK + 0.56;
let MASTRO, VELA, FLAMULA, LANTERNA;
{
  const sh = new THREE.Shape(); sh.moveTo(-3.5, DECK); sh.lineTo(-4.3, 1.45); sh.quadraticCurveTo(-3.9, -0.4, -2.5, -0.5); sh.lineTo(2.3, -0.5); sh.quadraticCurveTo(3.9, -0.4, 4.5, 1.55); sh.lineTo(3.6, DECK); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 2.1, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2, curveSegments: 16 }); geo.translate(0, 0, -1.05);
  const tabua = textura('#8a5a32', g => { g.strokeStyle = 'rgba(50,25,10,.5)'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, i * 128 + 5); g.lineTo(512, i * 128 + 5); g.stroke(); } }, 1);
  add(BARCO, new THREE.Mesh(geo, [toon('#ffffff', { map: tabua }), toon('#6a4022')]), 0, 0, 0, 0.05);
  add(BARCO, new THREE.Mesh(box(7.6, 0.1, 0.06), toon('#2f6a8a')), 0, 0.15, 1.1, 0.02);
  const piso = textura('#b8844e', g => { g.strokeStyle = 'rgba(80,45,20,.5)'; g.lineWidth = 5; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } }, 1); piso.repeat.set(3, 1);
  add(BARCO, new THREE.Mesh(box(7.0, 0.06, 2.0), toon('#ffffff', { map: piso })), 0.05, DECK, 0, 0.02);
  const borda = toon('#7a4a28'), corr = toon('#5a3418');
  for (const s of [-1, 1]) { add(BARCO, new THREE.Mesh(box(7.2, 0.5, 0.1), borda), 0.05, DECK + 0.25, s * 1.05, 0.025); add(BARCO, new THREE.Mesh(box(7.2, 0.07, 0.18), corr), 0.05, DECK + 0.52, s * 1.05, 0.015); }
  add(BARCO, new THREE.Mesh(box(1.9, POPA - DECK, 2.0), toon('#a8743e')), -2.72, (POPA + DECK) / 2, 0, 0.03);
  add(BARCO, new THREE.Mesh(box(0.7, 0.3, 0.45), toon('#7a5030')), -2.55, POPA + 0.15, -0.62, 0.025);
  add(BARCO, new THREE.Mesh(cil(0.32, 0.26, 0.42, 14), toon('#b08a4a')), 3.25, DECK + 0.21, -0.45, 0.03);
  add(BARCO, new THREE.Mesh(esfera(0.3, 12, 8), toon('#9a9a7a')), 3.25, DECK + 0.42, -0.45, 0.02).scale.set(1, 0.4, 1);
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
  LANTERNA = new THREE.Group(); LANTERNA.position.set(0.0, 2.25, 0.16); MASTRO.add(LANTERNA);
  add(LANTERNA, new THREE.Mesh(box(0.18, 0.24, 0.18), toon('#4a3a2a')), 0, 0, 0, 0.015);
  const vid = new THREE.Mesh(box(0.13, 0.17, 0.19), new THREE.MeshBasicMaterial({ color: '#ffcf70' })); LANTERNA.add(vid);
  const lg = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), glowMat(brilhoCv(255, 200, 110), 0)); lg.name = 'glow'; LANTERNA.add(lg);
}
// vela recolhida (vento contrário: eles remam); a flâmula aponta o vento e cai na calmaria
function vela(t, vento, calma) {
  const sy = 0.16; VELA.scale.y = sy; VELA.position.y = 4.05 - 1.25 * sy;
  const p = VELA.geometry.attributes.position.array, b = VELA.userData.base;
  for (let i = 0; i < p.length; i += 3) { const x = b[i], y = b[i + 1], f = 1 - Math.abs(y) / 2.5; p[i + 2] = 0.24 * Math.cos(x / 3.1 * Math.PI) * f + vento * 0.1 * Math.sin(t * 9 + x * 2.2 + y) * f; p[i + 1] = y; }
  VELA.geometry.attributes.position.needsUpdate = true; VELA.geometry.computeVertexNormals();
  // o vento vem da proa: a flâmula voa para trás (para a esquerda)
  const q = FLAMULA.geometry.attributes.position.array, c = FLAMULA.userData.base;
  for (let i = 0; i < q.length; i += 3) { const x = c[i], u = x / 0.9;
    q[i + 2] = (0.06 + vento * 0.22) * Math.sin(t * (4 + vento * 8) - x * 6) * u * (1 - calma);
    q[i] = lerp(-x, x * 0.25, calma); q[i + 1] = c[i + 1] - calma * x * 0.95; }
  FLAMULA.geometry.attributes.position.needsUpdate = true;
}
const _v = new THREE.Vector3();
function barco(t, k = 1, extra = 0) {
  const y = onda(0, 0), pz = Math.atan((onda(3, 0) - onda(-3, 0)) / 6), px = Math.atan((onda(0, 1.2) - onda(0, -1.2)) / 2.4);
  BARCO.position.set(0, y, 0);
  BARCO.rotation.set(-px * 0.6 * k + Math.sin(t * 1.4 + 1) * 0.03 * extra, 0, pz * 0.7 * k + Math.sin(t * 1.8) * 0.04 * extra);
  MASTRO.rotation.z = Math.sin(t * 2.6) * 0.02 * extra;
  BARCO.updateMatrixWorld(true);
}
const noBarco = (lx, lz, y = DECK) => BARCO.localToWorld(_v.set(lx, y, lz)).clone();
const naAgua = (x, z) => V3(x, onda(x, z) + 0.04, z);

// ——— remos: cabo nas mãos de quem rema, apoiado na borda, pá dentro da água ———
const REMOS = Array.from({ length: 5 }, () => {
  const g = new THREE.Group(); scene.add(g);
  const cabo = add(g, new THREE.Mesh(cil(0.035, 0.035, 1, 8).translate(0, 0.5, 0), toon('#9a6a3a')), 0, 0, 0, 0.012);
  const pa = add(g, new THREE.Mesh(box(0.2, 0.6, 0.04), toon('#9a6a3a')), 0, 0, 0, 0.012);
  return { g, cabo, pa };
});
const _up = V3(0, 1, 0), _d = new THREE.Vector3(), _q = new THREE.Quaternion();
function remo(r, Hd, O) { // Hd = mãos (mundo), O = ponto de apoio na borda (mundo)
  r.g.visible = true; r.g.position.set(0, 0, 0);
  _d.copy(O).sub(Hd); const drop = Math.max(Hd.y - O.y, 0.08), wy = onda(O.x, O.z) - 0.05, k = clamp((O.y - wy) / drop, 1.5, 4.5);
  const B = O.clone().add(_d.clone().multiplyScalar(k)); _d.copy(B).sub(Hd); const L = _d.length(); _d.normalize();
  _q.setFromUnitVectors(_up, _d);
  r.cabo.position.copy(Hd); r.cabo.quaternion.copy(_q); r.cabo.scale.set(1, L, 1);
  r.pa.position.copy(B).addScaledVector(_d, -0.25); r.pa.quaternion.copy(_q);
}
function remoDeitado(r, lx, side) { // remo recolhido, deitado ao longo da borda
  const A = noBarco(lx - 1.3, side * 0.92, DECK + 0.62), B = noBarco(lx + 1.3, side * 0.92, DECK + 0.62);
  r.g.visible = true; _d.copy(B).sub(A); const L = _d.length(); _d.normalize(); _q.setFromUnitVectors(_up, _d);
  r.cabo.position.copy(A); r.cabo.quaternion.copy(_q); r.cabo.scale.set(1, L, 1); r.pa.position.copy(B).addScaledVector(_d, -0.25); r.pa.quaternion.copy(_q);
}

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#c9946a', manto: '#5a6a8a', faixa: '#3a2a20', cabelo: '#9a9690', estilo: 'curto', barba: '#9a9690' },
  joao: { pele: '#e2b48c', manto: '#a8503a', barra: '#e6d3b0', cabelo: '#3a2418', estilo: 'longo' },
  andre: { pele: '#d9a87e', manto: '#4f8a5a', faixa: '#e6d3b0', cabelo: '#5a3a22', estilo: 'curto', barba: '#5a3a22' },
  tiago: { pele: '#c99a72', manto: '#c0703a', barra: '#5a3a22', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#e6d3b0', turbante2: '#8a6a3a' },
  mateus: { pele: '#e2b98f', manto: '#7a4a8a', faixa: '#f2c230', cabelo: '#6b4a30', estilo: 'curto' },
};
const HD = { jesus: 2, pedro: 1.6, joao: 1.4 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.3, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
// mundo → desenho do cartão (u, v) e de volta
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / 0.002, 1000 - (Wp.y - m.position.y) / 0.002]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), r = (u - 300) * 0.002; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002, m.position.z - r * Math.sin(a)); }
function pessoaW(k, Wp, p, luzc) {
  const c = cards[k]; c.m.visible = true; c.m.position.copy(Wp); c.m.scale.setScalar(1);
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const pessoa = (k, lx, lz, p, luzc, y = DECK) => pessoaW(k, noBarco(lx, lz, y), p, luzc);
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const ERGUE = { armL: 2.5, bendL: 0.3, armR: 2.5, bendR: 0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const PEITO = { ...ik(1, 318, 560) };   // mão direita no peito
const PEITO_AJ = { ...ik(1, 318, 770, 210) };   // idem, ajoelhado
// remar sentado: as mãos juntas no cabo vão e voltam (puxada), o corpo acompanha
function remada(t, ph, per = 1.7) {
  const u = ((t / per) + ph) % 1, a = u * Math.PI * 2, hx = 305 + 75 * Math.cos(a), hy = 612 - 22 * Math.sin(a), lean = 7 * Math.cos(a);
  return { p: { ...ik(-1, hx - 32, hy + 4, 150), ...ik(1, hx + 32, hy, 150), lean, sentado: true }, hx, hy, lean };
}
// ponto da mão no desenho, já com a inclinação (lean gira em volta dos pés: 300, 975)
const comLean = (u, v, lean) => { const a = lean * Math.PI / 180, x = u - 300, y = v - 975; return [300 + x * Math.cos(a) - y * Math.sin(a), 975 + x * Math.sin(a) + y * Math.cos(a)]; };

// ——— câmera (relativa ao barco: sobe e desce com ele, um pouco) ———
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov, k = 0.6) => PL.push([a, b, p0, p1 || p0, l0, l1 || l0, fov, k]);
function plano(t, a, b, p0, p1, l0, l1, fov = 42, kk = 0.6) {
  const k = sm((t - a) / (b - a)), by = BARCO.position.y * kk;
  cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k) + by, lerp(p0[2], p1[2], k));
  cam.up.set(Math.sin(BARCO.rotation.z * 0.25), 1, 0).normalize();
  cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k) + by, lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
// 1 · "calma que eu vou te contar direito…": o mar à noite, com vento; a câmera chega no barco
P(0, 3.20, [9, 6.0, 26], [3.5, 3.4, 13.5], [0, 1.6, 0], null, 46, 0.3);
// 2 · "os discípulos tavam no barco de noite": os cinco remando
P(3.20, 5.60, [-3.6, 4.4, 9.8], [-3.3, 4.2, 9.3], [0.3, 1.0, 0], null, 50);
// 3 · "vento pesado, tudo escuro": perto, o esforço; espirro de onda na proa
P(5.60, 8.08, [0.1, 2.5, 7.1], [0.1, 2.45, 6.8], [0.1, 1.35, 0], null, 56);
// 4 · "e do nada viram": Pedro para de remar e aponta para a frente
P(8.08, 9.76, [1.6, 2.0, 3.9], [1.6, 2.0, 3.7], [1.7, 1.35, 0], null, 46);
// 5 · "uma pessoa andando em cima da água vindo na direção deles": do barco, ao longe
P(9.76, 12.96, [4.9, 2.2, 0.9], [5.1, 2.15, 0.85], [16.4, 1.0, -6.1], [13.9, 1.0, -4.3], 21);
// 6 · "na hora deu aquele pânico… quem faz isso?": todos com medo, e a figura lá no fundo
P(12.96, 15.40, [1.45, 2.45, 6.9], [1.45, 2.4, 6.6], [1.45, 1.45, 0], null, 54);
// 6b · "quem faz isso?": de novo a figura, mais perto, andando por cima das ondas
P(15.40, 16.96, [8.4, 0.95, 1.4], [8.4, 0.95, 1.2], [12.0, 0.75, -2.9], [11.2, 0.75, -2.4], 40);
// 7 · "mas era Jesus, de boa, falando pra não terem medo"
P(16.96, 20.68, [6.0, 1.9, 2.6], [6.2, 1.85, 2.2], [10.2, 1.4, -1.8], [9.6, 1.5, -1.3], 42);
// 8 · "aí Pedro, todo na coragem, solta um 'se for você mesmo'"
P(20.68, 25.68, [3.05, 2.1, 3.9], [3.05, 2.05, 3.5], [3.05, 1.55, 0.4], null, 44);
// 9 · "manda eu ir" · "e Jesus: vem": os dois no quadro
P(25.68, 27.59, [8.4, 1.9, 5.8], [8.3, 1.85, 5.3], [7.4, 1.45, 1.6], null, 42);
// 10 · "e o mais doido?": os outros, espantados
P(27.59, 29.40, [1.1, 2.3, 5.0], [1.1, 2.28, 4.8], [1.1, 1.45, 0], null, 50);
// 11 · "Pedro desce do barco e, juro,"
P(29.40, 31.20, [4.3, 2.2, 7.4], [4.35, 2.15, 7.2], [4.0, 1.2, 0.9], null, 48);
// 12 · "começa a andar na água também": acompanha Pedro de lado
P(31.20, 33.20, [4.2, 1.9, 7.4], [6.6, 1.9, 7.3], [4.0, 1.1, 1.8], [6.7, 1.1, 1.8], 48);
// 13 · "só que ele olha pro vento, pro caos, o medo bate forte e ele começa a afundar"
P(33.20, 37.84, [6.9, 1.8, 6.8], [6.9, 1.65, 6.0], [6.9, 1.15, 1.8], [6.9, 0.95, 1.8], 46);
// 14 · "tipo em segundos. ele grita pedindo ajuda e Jesus puxa ele na hora"
P(37.84, 42.88, [7.0, 1.6, 5.7], [7.0, 1.65, 5.4], [7.0, 0.95, 1.8], [7.0, 1.1, 1.8], 46);
// 15 · "e quando os dois entram no barco"
P(42.88, 44.64, [4.3, 2.4, 8.6], [4.2, 2.4, 8.4], [4.2, 1.1, 0.8], null, 48);
// 16 · "tudo acalma…": de longe, o mar fica liso, a flâmula cai, as nuvens saem
P(44.64, 46.40, [5.0, 4.0, 15], [4.2, 3.6, 13.5], [1.2, 1.6, 0], [1.2, 1.8, 0], 48, 0.3);
// 17 · "e fica aquele silêncio que parece que entra direto no peito": o grupo, em plano médio
P(46.40, 60, [1.9, 3.3, 6.5], [1.9, 3.1, 6.0], [1.9, 1.95, 0], [1.9, 1.95, 0], 52);

const AMB = {
  vento: { top: '#0a1230', hor: '#2c3864', hs: '#c4c8e4', hg: '#3a3a52', hi: 2.1, kc: '#b8c8ff', ki: 0.9, luz: '#e8e4f0', fog: '#1e2850' },
  calma: { top: '#0c1638', hor: '#3a4a7e', hs: '#d8d4e8', hg: '#4a4458', hi: 2.3, kc: '#c8d4ff', ki: 1.0, luz: '#f2ece8', fog: '#2a3866' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki; scene.fog.color.set(a.fog);
  return a.luz;
}
const ambMix = (a, b, k) => { const o = {}; for (const c of Object.keys(a)) o[c] = typeof a[c] === 'number' ? lerp(a[c], b[c], k) : mixc(a[c], b[c], k); return o; };

// trajetos: lista de [t, ponto(t) no mundo]; entre dois pontos, interpolação suave (+ arco de subida opcional)
function trilha(t, K) {
  if (t <= K[0][0]) return K[0][1](t);
  for (let i = 0; i < K.length - 1; i++) { const [a, f0] = K[i], [b, f1, arco] = K[i + 1]; if (t < b) { const k = sm((t - a) / (b - a)), A = f0(t), B = f1(t); const P = A.lerp(B, k); if (arco) P.y += Math.sin(Math.PI * k) * arco; return P; } }
  return K[K.length - 1][1](t);
}
const andando = (t, K) => K.some((k, i) => i > 0 && t > K[i - 1][0] && t < k[0] && !k[3]);
const bw = (lx, lz, y = DECK) => () => noBarco(lx, lz, y);
const ww = (x, z) => () => naAgua(x, z);

// remadores (x local, z local, lado do remo)
const ROW = { mateus: [-1.3, 0.3, 1], tiago: [-0.6, -0.25, -1], andre: [0.1, 0.3, 1], joao: [0.8, -0.25, -1], pedro: [1.5, 0.32, 1] };   // remos todos pela borda de trás (nada na frente da lente)
// em pé, juntos perto da proa (depois de verem a figura)
const PE = { pedro: [2.95, 0.45], joao: [2.15, -0.2], andre: [1.45, 0.42], tiago: [0.7, -0.22], mateus: [-0.05, 0.38] };

// Pedro fora do barco
const PED_AG = [6.5, 2.0];   // onde ele para e afunda
const PK = [
  [29.40, bw(3.35, 0.45)],
  [29.95, bw(3.45, 1.05, BORDA), 0.25],            // sobe na borda
  [30.55, ww(3.7, 1.8), 0.15],                   // desce na água
  [31.20, ww(3.7, 1.8), 0, true],
  [33.20, ww(PED_AG[0], PED_AG[1])],                // anda sobre a água
  [42.88, ww(PED_AG[0], PED_AG[1]), 0, true],
  [42.881, ww(4.9, 1.85), 0, true],                  // corte: já perto do barco
  [43.45, ww(4.0, 1.78)],                           // volta até o barco
  [43.85, bw(3.0, 1.05, BORDA), 0.25, true],         // sobe na borda
  [44.30, bw(2.6, 0.5), 0.12, true],                // desce para dentro
];
const JK = [
  [9.0, ww(17, -6.5)],
  [16.0, ww(11.5, -2.6)],
  [18.2, ww(9.5, -1.2)],
  [21.0, ww(9.5, -1.2), 0, true],
  [24.6, ww(7.6, 1.6)],
  [40.95, ww(7.6, 1.6), 0, true],
  [41.40, ww(PED_AG[0] + 0.86, PED_AG[1] + 0.14)],
  [42.88, ww(PED_AG[0] + 0.86, PED_AG[1] + 0.14), 0, true],
  [42.881, ww(5.75, 1.9), 0, true],
  [43.70, ww(4.75, 1.82)],
  [44.15, bw(3.85, 1.05, BORDA), 0.25, true],
  [44.60, bw(3.5, 0.15), 0.12, true],
];

PASSOS = [[JK, 6, 9.0, 43.7], [PK, 6, 30.6, 43.45]];

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  // ——— clima ———
  const calma = ease(t, 44.92, 46.0);                     // "acalma": começa na palavra
  const caos = ease(t, 33.6, 34.9) * (1 - ease(t, 42.4, 44.9)) * 1.6;
  const amp = (0.26 + 0.12 * caos) * (1 - calma) + 0.014 * calma;
  const L = ambiente(ambMix(AMB.vento, AMB.calma, calma));
  scene.fog.near = lerp(40, 70, calma); scene.fog.far = lerp(200, 320, calma);

  // ——— câmera e mar ———
  TT = t; AMP = amp; LOC.x = PED_AG[0]; LOC.z = PED_AG[1]; LOC.a = 0.32 * ease(t, 33.6, 34.9) * (1 - ease(t, 41.6, 42.8));
  const vt = (1 - calma) * (0.75 + 0.25 * caos);
  barco(t, 1, 1 - calma);
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  agua(t, amp, mixc('#24426e', '#1c3460', calma), mixc('#0c1e3c', '#0a1838', calma));
  vela(t, vt, ease(t, 44.92, 46.2));
  vento(t, vt);
  nuvens(t, ease(t, 44.92, 46.4));
  astro(LUA, -0.15, 0.12, -0.98, 380, 1);
  ESTRELAS.position.copy(cam.position); ESTRELAS.material.opacity = lerp(0.45, 0.9, calma); ESTRELAS.visible = true;
  BRILHOS.forEach(m => m.visible = false); brilhos(t, lerp(0.5, 1, calma), 12, 30);
  espuma(t, 1 - calma);
  const lg = LANTERNA.getObjectByName('glow'); lg.quaternion.copy(cam.quaternion); lg.material.opacity = 0.8;
  LANTERNA.getWorldPosition(_v); lampLuz.position.copy(_v).add(V3(0, -0.2, 0.6)); lampLuz.intensity = 1.6;
  SPLASH.forEach(m => m.visible = false); ANEL.visible = false;
  // ondas batendo na proa no vento (plano 3) e no "caos" (atrás de Pedro)
  for (const [t0, lx, b] of [[5.9, 4.2, 0], [7.05, 3.9, 12]]) { const k = (t - t0) / 0.8; if (k > 0 && k < 1) { const p = noBarco(lx, 1.2, 0.9); respingo(p.x, p.y, p.z, k, 0.8, b); } }
  rajada(t, ease(t, 33.56, 33.95) * (1 - ease(t, 38.0, 38.8)));
  pegadas(t);

  // ——— personagens ———
  for (const c of Object.values(cards)) c.m.visible = false;
  REMOS.forEach(r => r.g.visible = false);
  const chave = t >= 16.96 && t < 49.5;
  const BL = s => !chave && blinkAt(t, s);

  // JESUS: anda sobre a água (os pés na superfície da onda, sem afundar)
  REFLEXO.visible = false;
  if (t >= 9.0) {
    const W0 = trilha(t, JK), anda = andando(t, JK);
    const noBarcoJ = t >= 44.6;
    let p;
    if (t < 16.96) p = { e: 'neutral', blink: false, look: -0.4, ...SOLTO, ...(anda ? passo(t, 6) : {}) };
    else if (t < 18.2) p = { e: 'neutral', blink: false, look: -0.6, ...SOLTO, ...passo(t, 6) };
    else if (t < 21.0) { // "falando pra não terem medo": mão erguida, palma para eles
      const ergue = ease(t, 18.3, 18.75);
      p = { e: talk(t, 18.8, 19.85) ? 'talk' : 'neutral', blink: false, look: -0.7, armL: lerp(0.3, 1.5, ergue), bendL: lerp(-0.3, 0.9, ergue), armR: 0.3, bendR: -0.3 };
    } else if (t < 24.6) p = { e: 'neutral', blink: false, look: -0.7, ...SOLTO, ...passo(t, 6) };
    else if (t < 33.2) { // "vem": chama Pedro com a mão
      const chama = ease(t, 26.6, 26.95) * (1 - ease(t, 28.5, 29.2));
      p = { e: talk(t, 26.8, 27.25) ? 'talk' : 'neutral', blink: false, look: -0.9, armL: lerp(0.3, 1.45, chama), bendL: lerp(-0.3, -0.25 - 0.35 * Math.max(0, Math.sin((t - 26.9) * 6)), chama), armR: 0.3, bendR: -0.3 };
      if (t >= 29.2) p = { e: 'neutral', blink: false, look: -0.9, armL: 0.45, bendL: -0.3, armR: 0.45, bendR: -0.3 };
    } else if (t < 40.95) p = { e: 'neutral', blink: false, look: -0.9, armL: 0.45, bendL: -0.3, armR: 0.45, bendR: -0.3 };
    else p = null; // estende a mão: calculado junto com Pedro
    if (p && !noBarcoJ) pessoaW('jesus', W0, p, L);
    if (p === null || noBarcoJ) {
      if (noBarcoJ) pessoaW('jesus', W0, { e: 'neutral', blink: false, look: -0.6, armL: 0.35, bendL: -0.6, armR: 0.3, bendR: -0.3 }, L);
      else cards.jesus.m.position.copy(W0), cards.jesus.m.userData.p = { anda };
    }
  }

  // PEDRO e os outros
  if (t < 12.96) {
    // remando (sentados) — até "viram", quando Pedro para e aponta
    const para = t >= 8.6;
    for (const [i, k] of ['mateus', 'tiago', 'andre', 'joao', 'pedro'].entries()) {
      const [lx, lz, sd] = ROW[k], R0 = REMOS[i];
      const parou = para && (k === 'pedro' || t >= 9.0 + i * 0.12);
      if (!parou) {
        const rm = remada(t, i * 0.13);
        pessoa(k, lx, lz, { e: i % 2 ? 'tired' : 'focus', blink: BL(i + 2), look: i % 2 ? -0.2 : 0.2, ...rm.p, aceno: 0 }, L);
        const [hu, hv] = comLean(rm.hx, rm.hy, rm.lean);
        remo(R0, doCartao(k, hu, hv), noBarco(lx, (t < 5.6 ? sd : -1) * 1.08, BORDA + 0.02));
      } else {
        // soltaram o remo (fica apoiado) e olham para a frente, espantados
        const hold = remada(8.6, i * 0.13);
        const [hu, hv] = comLean(hold.hx, hold.hy, 0);
        if (k === 'pedro') { // aponta para a frente (direita do quadro)
          const ap = ease(t, 8.9, 9.2);
          pessoa(k, lx, lz, { e: t >= 8.96 ? 'medo' : 'focus', blink: false, look: 1, sentado: true, ...ik(-1, 262, 640, 150), armR: lerp(0.4, 1.95, ap), bendR: lerp(-1.2, -0.05, ap) }, L);
          cards.pedro.m.position.copy(noBarco(lx, lz)); remo(R0, doCartao(k, hu, hv), noBarco(lx, (t < 5.6 ? sd : -1) * 1.08, BORDA + 0.02));
        } else {
          pessoa(k, lx, lz, { e: 'surprised', blink: false, look: 1, sentado: true, ...ik(-1, hu - 32, hv + 4, 150), ...ik(1, hu + 32, hv, 150) }, L);
          remo(R0, doCartao(k, hu, hv), noBarco(lx, (t < 5.6 ? sd : -1) * 1.08, BORDA + 0.02));
        }
      }
    }
  } else {
    ['mateus', 'tiago', 'andre', 'joao', 'pedro'].forEach((k, i) => remoDeitado(REMOS[i], ROW[k][0], i % 2 ? -1 : 1));
    const q = (k, p, dx = 0) => pessoa(k, PE[k][0] + dx, PE[k][1], p, L);
    if (t < 16.96) { // pânico: olhos arregalados, braços para cima, se agarrando
      const quem = t >= 15.48;
      q('pedro', quem ? { e: 'medo', blink: false, look: 1, armL: 1.0, bendL: -0.3, armR: 1.55, bendR: -0.05 } : { e: 'medo', blink: false, look: 1, armL: 0.55, bendL: -2.75, armR: 1.75, bendR: -0.05 });
      q('joao', { e: 'panico', blink: false, look: 0.8, ...ERGUE, armL: 2.4 + Math.sin(t * 9) * 0.12, armR: 2.4 + Math.sin(t * 9 + 1) * 0.12 }, Math.sin(t * 3.1) * 0.08);
      q('andre', { e: 'medo', blink: false, look: 0.8, ...MAOS }, -0.05);
      q('tiago', { e: 'medo', blink: false, look: 0.9, armL: 0.55, bendL: -2.75, armR: 1.35, bendR: -0.4 }, Math.sin(t * 2.7 + 1) * 0.06);
      q('mateus', { e: 'panico', blink: false, look: 0.9, ...ERGUE, armL: 2.3 + Math.sin(t * 8 + 2) * 0.12, armR: 2.3 + Math.sin(t * 8 + 3) * 0.12 }, Math.sin(t * 2.3 + 2) * 0.08);
    } else if (t < 29.40) {
      const vem = t >= 24.7;
      // Pedro na proa: coragem (mão no peito), depois fala com Jesus, mão aberta para ele
      let pp;
      if (t < 22.0) pp = { e: 'focus', blink: false, look: 1, ...SOLTO };
      else if (t < 23.4) pp = { e: 'focus', blink: false, look: 1, ...PEITO, armL: 0.3, bendL: -0.3, lean: -3 };
      else if (t < 27.59) pp = { e: talk(t, 23.44, 24.5) || talk(t, 24.76, 25.45) ? 'talk' : 'focus', blink: false, look: 1, armL: 0.3, bendL: -0.3, armR: 1.25, bendR: -0.5 };
      else pp = { e: 'focus', blink: false, look: 1, ...SOLTO, lean: 3 };
      q('pedro', pp, t >= 24.7 ? 0.4 : 0);
      const olha = t >= 27.59 ? 'surprised' : 'medo';
      q('joao', { e: vem ? olha : 'medo', blink: false, look: 1, ...MAOS }, t < 24.7 ? -0.35 : 0);
      q('andre', { e: vem ? olha : 'medo', blink: false, look: 1, ...(t >= 27.59 ? { armL: 0.55, bendL: -2.75, armR: 1.5, bendR: -0.1 } : MAOS) });
      q('tiago', { e: vem ? olha : 'medo', blink: false, look: 1, ...MAOS });
      q('mateus', { e: vem ? olha : 'medo', blink: false, look: 1, ...(t >= 27.59 ? ik(1, 340, 380) : MAOS), ...(t >= 27.59 ? { armL: 0.55, bendL: -2.75 } : {}) });
    } else if (t < 44.64) { // os outros na borda, olhando Pedro (com medo quando ele afunda)
      const aflito = t >= 35.4;
      for (const k of ['joao', 'andre', 'tiago', 'mateus']) q(k, { e: aflito && t < 42.4 ? 'medo' : 'surprised', blink: false, look: 1, ...MAOS });
    } else if (t < 46.40) { // calmaria: de pé, sossegados
      for (const k of ['joao', 'andre', 'tiago', 'mateus']) q(k, { e: 'surprised', blink: false, look: 1, ...SOLTO });
    } else { // silêncio: ajoelhados em volta de Jesus, cabeça baixa (inclinados para ele)
      pessoa('tiago', 1.0, -0.25, { e: 'sereno', blink: false, look: 1, ajoelhado: true, ...MAOS, lean: 5 }, L);
      pessoa('joao', 1.35, 0.45, { e: 'sereno', blink: false, look: 1, ajoelhado: true, ...MAOS, lean: 5 }, L);
      pessoa('andre', 0.55, 0.3, { e: 'sereno', blink: false, look: 1, ajoelhado: true, ...MAOS, lean: 5 }, L);
      pessoa('mateus', 3.2, 0.3, { e: 'sereno', blink: false, look: -1, ajoelhado: true, ...PEITO_AJ, armL: 0.3, bendL: -0.3, lean: -5 }, L);
    }

    // Pedro fora do barco e de volta
    if (t >= 29.40) {
      const W0 = trilha(t, PK), anda = andando(t, PK) || (t > 42.88 && t < 44.3);
      const afunda = 0.74 * ease(t, 37.0, 38.0) * (1 - ease(t, 41.44, 42.3));
      const wob = afunda > 0.05 ? Math.sin(t * 5) * 0.04 : 0;
      const Pw = W0.clone(); Pw.y -= afunda;
      let pp;
      if (t < 30.55) pp = { e: 'focus', blink: false, look: 1, armL: 0.9, bendL: -0.4, armR: 0.6, bendR: -0.3, ...passo(t, 7) };
      else if (t < 31.2) pp = { e: 'surprised', blink: false, look: 0.6, ...ABRE };
      else if (t < 33.2) pp = { e: 'surprised', blink: false, look: 1, ...ABRE, ...passo(t, 6) };
      else if (t < 35.4) { const v = ease(t, 33.5, 33.8); pp = { e: 'medo', blink: false, look: lerp(1, -1, v), armL: 1.2, bendL: -1.6, armR: 0.8, bendR: -0.4, lean: -3 * v, pingos: t > 33.8 ? (t * 1.3) % 1 : undefined }; }
      else if (t < 37.84) pp = { e: 'medo', blink: false, look: -0.6, ...ERGUE, armL: 2.2 + Math.sin(t * 7) * 0.2, armR: 2.2 + Math.sin(t * 7 + 1) * 0.2, pingos: (t * 1.3) % 1 };
      else if (t < 44.64) pp = null; // estende a mão para Jesus (calculado abaixo)
      else if (t < 46.40) pp = { e: 'surprised', blink: false, look: 1, ...SOLTO, pingos: (t * 1.1) % 1 };
      else pp = { e: 'sereno', blink: false, look: -1, ajoelhado: true, ...PEITO_AJ, armL: 0.3, bendL: -0.3, pingos: (t * 0.9) % 1, lean: -5 };
      if (pp) {
        if (t >= 46.40) pessoa('pedro', 2.65, 0.45, pp, L);
        else pessoaW('pedro', Pw, pp, L);
      } else {
        // mão com mão: Pedro estende a direita para o alto; Jesus estende a esquerda e segura
        Pw.y += wob; cards.pedro.m.position.copy(Pw);
        const segura = t >= 41.36, puxa = t >= 41.44 && t < 42.3;
        let mao;
        if (segura) { // ponto de encontro: entre os dois, na altura dos ombros de Pedro
          const J = cards.jesus.m.position; mao = V3((Pw.x + J.x) / 2 + 0.02, J.y + 0.78 + (Pw.y - J.y) * 0.25, (Pw.z + J.z) / 2);
        } else mao = doCartao('pedro', 470 + Math.sin(t * 6) * 12, 250 + Math.sin(t * 4) * 10);
        const [pu, pv] = paraCartao('pedro', mao);
        const grita = t >= 39.6 && t < 41.0;
        const naBorda = t >= 42.88;
        const pP = naBorda ? { e: 'surprised', blink: false, look: 1, ...ik(1, pu, pv), armL: 0.6, bendL: -0.3, pingos: (t * 1.2) % 1, ...(anda ? passo(t, 7) : {}) }
          : { e: t >= 42.3 ? 'surprised' : 'medo', blink: false, look: 1, ...ik(1, pu, pv), armL: segura ? 0.5 : 2.1 + Math.sin(t * 6) * 0.2, bendL: segura ? -0.4 : 0.2, pingos: (t * 1.3) % 1 };
        if (t >= 43.45) { pessoaW('pedro', Pw, { e: 'surprised', blink: false, look: 1, armL: 0.9, bendL: -0.4, armR: 0.9, bendR: -0.4, pingos: (t * 1.1) % 1, ...(t < 44.3 ? passo(t, 7) : {}) }, L); }
        else pessoaW('pedro', Pw, pP, L);
        if (t < 44.6) { // Jesus
          const J = cards.jesus.m.position.clone(); const anda = cards.jesus.m.userData.p?.anda;
          let pj;
          if (t < 40.95) pj = null;
          if (t >= 40.95) {
            const alvo = segura && t < 43.45 ? mao : doCartao('jesus', lerp(260, 120, ease(t, 40.95, 41.35)), lerp(560, 420, ease(t, 40.95, 41.35)));
            const [ju, jv] = paraCartao('jesus', alvo);
            pj = { e: 'neutral', blink: false, look: -1, ...ik(-1, ju, jv), armR: 0.3, bendR: -0.3, lean: puxa ? -3 : 0, ...(anda ? passo(t, 6) : {}) };
            if (t >= 43.45) pj = { e: 'neutral', blink: false, look: -1, armL: 0.6, bendL: -0.3, armR: 0.3, bendR: -0.3, ...passo(t, 7) };
            pessoaW('jesus', J, pj, L);
          }
        }
      }
      // na água: anel de espuma em volta de Pedro enquanto está afundado
      if (afunda > 0.05 && t < 42.88) { ANEL.visible = true; ANEL.position.set(Pw.x, onda(Pw.x, Pw.z) + 0.03, Pw.z + 0.05); }
      if (t >= 37.0 && t < 38.0) respingo(Pw.x, onda(Pw.x, Pw.z), Pw.z, (t - 37.0) / 1.0, 0.45, 0, 10);
      if (t >= 30.45 && t < 31.2) respingo(W0.x, onda(W0.x, W0.z), W0.z, (t - 30.45) / 0.75, 0.35, 12, 8);
    } else if (t >= 16.96) {
      // (Pedro já desenhado no grupo)
    }
  }
  // Jesus de pé no barco, no fim
  if (t >= 46.40) pessoa('jesus', 2.0, -0.35, { e: 'neutral', blink: false, look: 0, armL: 0.7, bendL: -0.4, armR: 0.7, bendR: -0.4 }, L);

  if (cards.jesus.m.visible && t < 43.7) { const J = cards.jesus.m.position; REFLEXO.visible = true; REFLEXO.position.set(J.x, onda(J.x, J.z + 0.8) + 0.02, J.z + 0.8); REFLEXO.material.opacity = 0.2 * (1 - calma); if (t > 33.3) REFLEXO.visible = false; }
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
