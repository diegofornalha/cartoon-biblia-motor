// 005 · Moisés e o Êxodo — estilo Cartoon 3D. Deus aparece só como luz/fogo (a sarça).
// Linha do tempo = narração (005_moises-exodo.mp3); cada evento cai no segundo da palavra dele.
import * as THREE from './vendor/three.module.js';
import { drawRobed, face, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 68.48;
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
const sprite = (cv, w, h, extra = {}) => { const geo = new THREE.PlaneGeometry(w, h); return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, ...extra })); };
const encara = m => { m.rotation.y = Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z); };

// ——— céu (acompanha a câmera) ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sol: { value: 0 } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; uniform float sol; varying vec3 vd;
    void main(){ float y = clamp(vd.y,0.,1.); vec3 c = mix(hor, top, pow(y, .55));
      vec3 sd = normalize(vec3(-.3,.06,1.)); float d = dot(vd, sd);
      c = mix(c, vec3(1.,.85,.6), smoothstep(.9975,.998,d)*sol); c += vec3(1.,.5,.25)*smoothstep(.93,.998,d)*sol*.45;
      gl_FragColor = vec4(c,1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const luzFogo = new THREE.PointLight('#ffb050', 0, 8, 1.3); scene.add(luzFogo);

const piramide = (g, x, z, r, h, c = '#d9b878') => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 4), toon(c)); m.rotation.y = Math.PI / 4; add(g, m, x, h / 2, z, 0.25); };
const palmeira = (g, x, z, h) => {
  const tr = toon('#7a5236');
  for (let k = 0; k < 6; k++) add(g, new THREE.Mesh(new THREE.CylinderGeometry(0.16 - k * .012, 0.19 - k * .012, h / 6, 8), tr), x + Math.sin(k * .4) * .12, h / 12 + k * h / 6, z, 0.02);
  for (let k = 0; k < 7; k++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon(k % 2 ? '#4f8a3a' : '#6aa04a')); f.scale.set(1, 1, 0.25); const a = k * 0.9; add(g, f, x + Math.cos(a) * .8, h + 0.1, z + Math.sin(a) * .8, 0.02); f.lookAt(x + Math.cos(a) * 3, h - 1.2, z + Math.sin(a) * 3); f.rotateX(Math.PI / 2); }
};
const areia = (rep, base = '#d8b07a') => {
  const sc = canvas(512, 512), g = sc.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '150,100,60'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); }
  const t = tex(sc); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t;
};
const juncos = (g, x, z) => { const v = [toon('#5f8a3a'), toon('#7aa04a')]; for (let k = 0; k < 4; k++) add(g, new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.8 + rnd(x * 9 + z + k) * 0.6, 5), v[k % 2]), x + k * 0.1 - 0.15, 0.45, z + (k % 2) * 0.1, 0.01); };

// ——— lugares: palácio (x = -400), o Nilo (x = -200), o deserto (x = 0), o mar (x = 200) ———
const PX = -400, NX = -200, DX = 0, MX = 200;
// o Nilo: o rio corre ao longo de x, em frente (z > 0.6); casa e pirâmides atrás
const nilo = new THREE.Group(); nilo.position.x = NX; scene.add(nilo);
const aguaNilo = toon('#3f8fc8', { emissive: new THREE.Color('#1c5a8a'), emissiveIntensity: 0.5 });
{
  add(nilo, new THREE.Mesh(new THREE.PlaneGeometry(200, 120), toon('#ffffff', { map: areia(40, '#c9b07a') })), 0, 0, -59.4, 0).rotation.x = -Math.PI / 2;
  add(nilo, new THREE.Mesh(new THREE.PlaneGeometry(200, 60), aguaNilo), 0, 0.02, 30.6, 0).rotation.x = -Math.PI / 2;
  add(nilo, new THREE.Mesh(new THREE.BoxGeometry(200, 0.12, 0.3), toon('#8a6a44')), 0, 0.05, 0.6, 0);
  for (let i = 0; i < 18; i++) { const x = -9 + i * 1.05 + rnd(i) * 0.4; if (Math.abs(x) < 1.6) continue; juncos(nilo, x, x > 1.6 && x < 5 ? 0.62 : 0.75 + rnd(i * 3) * 0.3); }
  // casa de tijolos
  add(nilo, new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.4, 2.4), toon('#c9a06a')), -2.6, 1.2, -5, 0.05);
  add(nilo, new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.5, 0.1), toon('#5a3a28')), -2.2, 0.75, -3.78, 0.03);
  add(nilo, new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.2, 2.6), toon('#a8804e')), -2.6, 2.45, -5, 0.04);
  add(nilo, new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.0, 2.2), toon('#d4ae78')), 3.4, 1.0, -7, 0.05);
  add(nilo, new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.3, 0.1), toon('#5a3a28')), 3.0, 0.65, -5.88, 0.03);
  piramide(nilo, -14, -60, 16, 22); piramide(nilo, 10, -70, 20, 26, '#e2c48a'); piramide(nilo, 30, -66, 10, 14);
  for (const [x, z, h] of [[6.8, -3.5, 4.2], [-6.5, -2.5, 3.8], [8, -9, 4.6], [-8, -10, 4.4]]) palmeira(nilo, x, z, h);
}
// o palácio: terraço com colunas, trono no fundo, pirâmides além
const pal = new THREE.Group(); pal.position.x = PX; scene.add(pal);
{
  add(pal, new THREE.Mesh(new THREE.PlaneGeometry(200, 160), toon('#ffffff', { map: areia(40) })), 0, -0.01, -60, 0).rotation.x = -Math.PI / 2;
  const piso = canvas(256, 256), g = piso.getContext('2d'); g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#c4b490'; g.lineWidth = 6; g.strokeRect(0, 0, 256, 256);
  const pt = tex(piso); pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.repeat.set(10, 12);
  add(pal, new THREE.Mesh(new THREE.BoxGeometry(14, 0.2, 18), toon('#ffffff', { map: pt })), 0, -0.1, -3, 0.03);
  for (const x of [-3.4, 3.4]) for (const z of [1.5, -2.5, -6.5]) {
    add(pal, new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.38, 4.6, 14), toon('#efe2c4')), x, 2.3, z, 0.04);
    add(pal, new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.34, 0.5, 14), toon('#4f9a8a')), x, 4.8, z, 0.03);
    add(pal, new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.25, 14), toon('#c9a441')), x, 3.6, z, 0.02);
  }
  for (const x of [-3.4, 3.4]) add(pal, new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 10.2), toon('#d9c9a8')), x, 5.2, -2.5, 0.04);
  // estrado e trono
  add(pal, new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.3, 2.2), toon('#c9a441')), 0, 0.15, -4.4, 0.03);
  add(pal, new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.6, 0.3), toon('#3a6ab0')), 0, 1.6, -5.2, 0.04);
  add(pal, new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.25, 0.4), toon('#e0b040')), 0, 2.95, -5.2, 0.03);
  for (const x of [-1.3, 1.3]) add(pal, new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.0, 10), toon('#e0b040')), x, 0.8, -4.0, 0.03);
  // tijolos e o lugar dos trabalhadores, lá fora
  for (let i = 0; i < 10; i++) add(pal, new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.22, 0.25), toon('#b5603c')), 2.4 + (i % 4) * 0.5, 0.11 + Math.floor(i / 4) * 0.23, -10.5, 0.015);
  piramide(pal, -16, -60, 16, 22); piramide(pal, 12, -72, 22, 28, '#e2c48a'); piramide(pal, 30, -58, 9, 13);
  for (const [x, z, h] of [[-6.5, -9, 4.4], [7.5, -12, 4.8]]) palmeira(pal, x, z, h);
}
// o deserto de Midiã
const des = new THREE.Group(); des.position.x = DX; scene.add(des);
{
  add(des, new THREE.Mesh(new THREE.PlaneGeometry(200, 200), toon('#ffffff', { map: areia(40, '#d2a46e') })), 0, 0, -60, 0).rotation.x = -Math.PI / 2;
  for (const [x, z, s, h, c] of [[-30, -70, 30, 18, '#b5835a'], [0, -90, 40, 30, '#a5744e'], [30, -75, 30, 20, '#c4925f'], [55, -60, 20, 12, '#b5835a']]) add(des, new THREE.Mesh(new THREE.ConeGeometry(s, h, 7), toon(c)), x, h / 2, z, 0.2);
  for (const [x, z, s] of [[-3.5, -3, .5], [3.2, -4.5, .6], [-5.5, -8, .8], [2.6, 1.6, .3], [-2.8, 2.2, .25]]) add(des, new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), toon('#9a7a5a')), x, s * .45, z);
}
// a sarça: moita verde; as chamas dançam em cima sem queimá-la
const SX = DX + 0.55, SZ = -0.7;
const sarca = new THREE.Group(); sarca.position.set(SX, 0, SZ); scene.add(sarca);
const chamas = [];
{
  const v = [toon('#3f8a3a'), toon('#57a044')];
  for (const [dx, dy, dz, r] of [[0, .45, 0, .45], [-.38, .35, .05, .35], [.38, .38, 0, .36], [0, .78, -.05, .36], [-.2, .7, .15, .28], [.22, .68, .15, .28]]) add(sarca, new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), v[(dx > 0) | 0]), dx, dy, dz, 0.025);
  for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(0.13 + rnd(i) * 0.06, 0.7 + rnd(i * 2) * 0.4, 10), somar(i % 3 ? '#ff9a30' : '#ffe070', 0.8)); m.geometry.translate(0, 0.35, 0); sarca.add(m); m.userData.p = [(rnd(i * 5) - .5) * 0.8, 0.55 + rnd(i * 7) * 0.4, (rnd(i * 3) - .5) * 0.4]; chamas.push(m); }
  const brilho = canvas(128, 128), bg = brilho.getContext('2d'), gr = bg.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(255,220,140,1)'); gr.addColorStop(1, 'rgba(255,200,120,0)'); bg.fillStyle = gr; bg.fillRect(0, 0, 128, 128);
  const halo = sprite(brilho, 2.2, 2.2, { blending: THREE.AdditiveBlending, depthWrite: false, alphaTest: 0, opacity: 0 }); halo.position.set(0, 1.1, 0.1); sarca.add(halo); sarca.userData.halo = halo;
}
const aneisVoz = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.6, 40), somar('#ffe6a0', 0)); scene.add(m); return m; });

// ——— o mar: chão de areia; a água são duas metades que sobem e se afastam ———
const mar = new THREE.Group(); mar.position.x = MX; scene.add(mar);
const MAR_Z = [-24, 0];
const metades = [];
const aguaMar = toon('#3a86c8', { emissive: new THREE.Color('#1a5a90'), emissiveIntensity: 0.55 });
const ondaTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#cfe8ff'; g.lineWidth = 10; for (let y = 20; y < 256; y += 48) { g.beginPath(); for (let x = 0; x <= 256; x += 8) g.lineTo(x, y + Math.sin(x / 256 * Math.PI * 4) * 8); g.stroke(); } const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 2); return t; })();
const paredeEnc = toon('#3a86c8', { emissive: new THREE.Color('#1a5a90'), emissiveIntensity: 0.55 });
const paredeMat = toon('#3a86c8', { emissive: new THREE.Color('#1a5a90'), emissiveIntensity: 0.55, map: ondaTx });
{
  add(mar, new THREE.Mesh(new THREE.PlaneGeometry(200, 200), toon('#ffffff', { map: areia(40, '#d8b07a') })), 0, 0, 0, 0).rotation.x = -Math.PI / 2;
  add(mar, new THREE.Mesh(new THREE.PlaneGeometry(10, 24), toon('#b89466')), 0, 0.01, -12, 0).rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); mar.add(g);
    const lisa = new THREE.Mesh(new THREE.BoxGeometry(80, 1, 24), aguaMar); lisa.geometry.translate(s * 42.5, 0.5, -12); g.add(lisa);
    // perfil de encosta: base larga (4 m), topo estreito, face interna em curva côncava como onda
    const perfil = new THREE.Shape(); const P = [[0, 0], [0.35, 0.18], [0.65, 0.45], [0.95, 0.78], [1.4, 1.0], [2.6, 1.0], [3.3, 0.6], [4.0, 0]];
    P.forEach(([x, y], i) => i ? perfil.lineTo(s * x, y) : perfil.moveTo(s * x, y));
    const pg = new THREE.ExtrudeGeometry(perfil, { depth: 24, bevelEnabled: false, curveSegments: 4 }); pg.translate(0, 0, -24);
    const parede = new THREE.Mesh(pg, paredeEnc); g.add(parede); contorno(parede, 0.03);
    const crista = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 24, 20), paredeEnc); crista.rotation.x = Math.PI / 2; crista.position.set(s * 2.0, 0, -12); g.add(crista); contorno(crista, 0.03);
    const espuma = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 24.2, 12), toon('#eef8ff')); espuma.rotation.x = Math.PI / 2; espuma.position.set(s * 1.55, 0, -12); g.add(espuma); contorno(espuma, 0.02);
    metades.push({ s, g, lisa, parede, espuma, crista });
  }
  for (const [x, z, s] of [[-6, 4, .5], [7, 6, .6], [-9, -30, .7], [8, -31, .5]]) add(mar, new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), toon('#9a7a5a')), x, s * .45, z);
  for (const [x, z, h] of [[-8, -34, 4.4], [9, -36, 4.8], [-12, -40, 4.2]]) palmeira(mar, x, z, h);
  piramide(mar, -20, 90, 16, 22); piramide(mar, 14, 100, 20, 26, '#e2c48a');
  for (const [x, z, s, h, c] of [[-40, -80, 30, 16, '#b5835a'], [10, -95, 40, 24, '#a5744e'], [50, -80, 26, 14, '#c4925f']]) add(mar, new THREE.Mesh(new THREE.ConeGeometry(s, h, 7), toon(c)), x, h / 2, z, 0.2);
}
function abrirMar(k, alto) { // k = 0 fechado, 1 aberto; alto = altura das paredes
  const g = 2.6 * k, h = lerp(0.3, alto, k);
  for (const m of metades) { m.parede.visible = true; m.g.position.x = m.s * g; m.lisa.scale.y = h; m.parede.scale.y = h; m.crista.visible = k > 0.05; m.crista.position.y = h - 0.15; m.crista.scale.set(clamp(k * 1.5), 1, clamp(k * 1.5)); m.espuma.position.y = h + 0.35 * clamp(k * 1.5); m.espuma.visible = k > 0.05; }
}
// o rastro dourado do caminho no fim
const trilha = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 24), somar('#ffd890', 0)); trilha.rotation.x = -Math.PI / 2; trilha.position.set(MX, 0.33, -12); scene.add(trilha);

// ——— objetos ———
// o cesto (com ou sem o bebê)
const cestoCv = canvas(300, 220), cestoG = cestoCv.getContext('2d');
function desenhaCesto(bebe) {
  const g = cestoG; g.clearRect(0, 0, 300, 220);
  if (bebe) { g.save(); g.translate(150, 90); g.scale(0.32, 0.32); g.beginPath(); g.ellipse(0, 0, 150, 140, 0, 0, 7); g.fillStyle = '#d9a87e'; g.fill(); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); face(g, 0, -20, 'sleep', false); g.restore();
    g.fillStyle = '#f2ead8'; g.beginPath(); g.ellipse(150, 128, 92, 34, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
  g.beginPath(); g.moveTo(22, 112); g.quadraticCurveTo(150, 140, 278, 112); g.quadraticCurveTo(268, 205, 150, 208); g.quadraticCurveTo(32, 205, 22, 112); g.closePath();
  g.fillStyle = '#c9944a'; g.fill(); g.save(); g.clip(); g.strokeStyle = '#8a5a2a'; g.lineWidth = 6; for (let y = 140; y < 210; y += 18) { g.beginPath(); g.moveTo(10, y); g.quadraticCurveTo(150, y + 18, 290, y); g.stroke(); } for (let x = 40; x < 280; x += 30) { g.beginPath(); g.moveTo(x, 120); g.lineTo(x + 4, 210); g.stroke(); } g.restore();
  g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
}
desenhaCesto(true);
const cesto = sprite(cestoCv, 0.9, 0.66); cesto.geometry.translate(0, 0.33, 0); scene.add(cesto);
const cestoTx = cesto.material.map;
// corações da princesa
const corCv = canvas(128, 128); { const g = corCv.getContext('2d'); g.translate(64, 70); g.beginPath(); g.moveTo(0, 40); g.bezierCurveTo(-70, -10, -30, -60, 0, -25); g.bezierCurveTo(30, -60, 70, -10, 0, 40); g.fillStyle = '#ff7a9a'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
const coracoes = Array.from({ length: 3 }, () => { const m = sprite(corCv, 0.22, 0.22); scene.add(m); return m; });
// rãs
const ras = Array.from({ length: 9 }, (_, i) => {
  const g = new THREE.Group(); scene.add(g);
  const corpo = add(g, new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), toon('#5fb040')), 0, 0.12, 0, 0.012); corpo.scale.set(1.2, 0.75, 1);
  for (const s of [-1, 1]) { add(g, new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), toon('#ffffff')), s * 0.08, 0.24, 0.07, 0.008); add(g, new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: '#241726' })), s * 0.08, 0.25, 0.12, 0); add(g, new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), toon('#4a9a34')), s * 0.15, 0.05, 0.02, 0.008).scale.set(1.4, 0.6, 1.4); }
  return g;
});
// gafanhotos (enxame leve)
const enxame = Array.from({ length: 160 }, () => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.025, 0.025), new THREE.MeshBasicMaterial({ color: '#3a3020' })); scene.add(m); return m; });
// poeira do exército
const poCv = canvas(128, 128); { const g = poCv.getContext('2d'), gr = g.createRadialGradient(64, 64, 6, 64, 64, 64); gr.addColorStop(0, 'rgba(200,170,120,.85)'); gr.addColorStop(1, 'rgba(200,170,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
const poeira = Array.from({ length: 12 }, () => { const m = sprite(poCv, 3, 3, { alphaTest: 0, depthWrite: false }); scene.add(m); return m; });
// tijolos que os trabalhadores carregam
const tijolos = [0, 1].map(() => add(scene, new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.22, 0.28), toon('#b5603c')), 0, 0, 0, 0.015));

// ——— personagens ———
const ELENCO = {
  mae: { pele: '#c99a72', manto: '#7a8a4a', barra: '#e6d3b0', capuz: '#a85e5e' },
  princesa: { pele: '#b98a62', manto: '#f6f0e0', barra: '#e0b040', faixa: '#3a6ab0', cabelo: '#1e1612', estilo: 'longo', tiara: '#e0b040' },
  principe: { pele: '#c9946a', manto: '#f6f0e0', barra: '#e0b040', faixa: '#3a6ab0', cabelo: '#2a1a10', estilo: 'curto', tiara: '#e0b040' },
  moises: { pele: '#c9946a', manto: '#8a6440', faixa: '#4a2c18', cabelo: '#4a3020', estilo: 'curto', barba: '#4a3020' },
  farao: { pele: '#b98a62', manto: '#f6f0e0', barra: '#3a6ab0', faixa: '#e0b040', capuz: '#e0b040', listras: '#3a6ab0' },
  egi1: { pele: '#b98a62', manto: '#e8e0c8', faixa: '#3a6ab0', cabelo: '#1e1612', estilo: 'curto' },
  egi2: { pele: '#a87850', manto: '#d8c8a0', barra: '#b5603c', cabelo: '#1e1612', estilo: 'longo' },
  trab1: { pele: '#c99a72', manto: '#8a7a5a', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  trab2: { pele: '#b98a62', manto: '#7a6a5a', cabelo: '#2a1d16', estilo: 'curto' },
};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const c = canvas(600, 1000), tx = tex(c), geo = new THREE.PlaneGeometry(1.2, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx };
}
function pessoa(k, x, z, p, luz, op = 1, y = 0) {
  const c = cards[k]; c.m.visible = op > 0.01; c.m.position.set(x, y, z); c.m.material.opacity = op; c.m.material.transparent = true;
  c.m.material.color.set(luz); drawRobed(c.g, p, ELENCO[k]); c.tx.needsUpdate = true;
}
const andar = (t, a, b, x0, x1, f = 10) => ({ x: lerp(x0, x1, ease(t, a, b)), walk: t > a && t < b ? (t - a) * f : 0, bob: t > a && t < b ? -Math.abs(Math.sin((t - a) * f)) * 0.012 : 0 });

// multidões com desenhos prontos: o povo hebreu e os soldados
const ROUPAS = ['#5e7fa8', '#a85e5e', '#7a8a4a', '#8a6a9a', '#c98a3a', '#4a6a8a', '#9a5a3a', '#6a8a7a'];
const CAB = ['#2a1d16', '#3a2418', '#1e1612', '#6b4a30', '#4a3020'];
const PELES = ['#d9a87e', '#c99a72', '#b98a62', '#e2b98f', '#a87850'];
const mkTx = (p, D) => { const cv = canvas(300, 500), g = cv.getContext('2d'); g.scale(0.5, 0.5); drawRobed(g, p, D); return tex(cv); };
const mkCard = () => { const geo = new THREE.PlaneGeometry(1.2, 2.0); geo.translate(0, 1.0, 0); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return m; };
const povo = Array.from({ length: 16 }, (_, i) => {
  const D = { pele: PELES[i % 5], manto: ROUPAS[i % 8], barra: i % 2 ? '#e6d3b0' : null, faixa: i % 3 === 0 ? '#b5603c' : null, cabelo: CAB[i % 5], estilo: i % 3 === 1 ? 'longo' : 'curto', barba: i % 4 === 0 ? CAB[(i + 2) % 5] : null, capuz: i % 5 === 2 ? ROUPAS[(i + 3) % 8] : null };
  const tx = { a: mkTx({ e: 'happy', walk: 1.4 }, D), b: mkTx({ e: 'happy', walk: -1.4 }, D), medo: mkTx({ e: 'surprised', look: i % 2 ? 1 : -1 }, D), feliz: mkTx({ e: 'happy', armL: 2.4, armR: 2.4, bendL: .3, bendR: .3 }, D), calmo: mkTx({ e: 'happy', look: i % 2 ? .5 : -.5 }, D) };
  // lugar na multidão: fileiras atrás de Moisés
  const fila = Math.floor(i / 4), col = i % 4;
  return { m: mkCard(), tx, i, dx: (col - 1.5) * 1.15 + (rnd(i) - .5) * .4 + (fila % 2) * .5, dz: 1.3 + fila * 1.1 + rnd(i * 3) * .3 };
});
const soldados = Array.from({ length: 12 }, (_, i) => {
  const D = { pele: PELES[(i + 2) % 5], manto: '#a84a3a', barra: '#e0b040', faixa: '#5a3a28', capuz: '#8a8f9a' };
  const pp = w => ({ e: 'angry', walk: w, cajado: true, lanca: true, armL: 0.35, bendL: 0.5 });
  return { m: mkCard(), tx: { a: mkTx(pp(1.4), D), b: mkTx(pp(-1.4), D), volta: mkTx({ ...pp(0), e: 'surprised' }, D) }, i, dx: ((i % 4) - 1.5) * 1.0, dz: Math.floor(i / 4) * 1.0 };
});
function figurante(o, x, z, map, luz, op = 1, bob = 0) { o.m.visible = op > 0.01; o.m.position.set(x, bob, z); o.m.material.map = map; o.m.material.opacity = op; o.m.material.color.set(luz); o.m.material.needsUpdate = true; encara(o.m); }

// ——— câmera ———
let treme = 0;
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a)), sx = treme ? Math.sin(t * 61) * treme : 0, sy = treme ? Math.sin(t * 47 + 1) * treme : 0;
  cam.position.set(lerp(p0[0], p1[0], k) + sx, lerp(p0[1], p1[1], k) + sy, lerp(p0[2], p1[2], k));
  cam.lookAt(lerp(l0[0], l1[0], k) + sx, lerp(l0[1], l1[1], k) + sy, lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1, l0, l1 || l0, fov]);
const n = (x, y, z) => [NX + x, y, z], pa = (x, y, z) => [PX + x, y, z], d = (x, y, z) => [DX + x, y, z], m = (x, y, z) => [MX + x, y, z];
// 1 · Egito, o Nilo; a mãe com o bebê; soldados passam
P(0, 3.2, n(0, 6.5, 15), n(0, 3.2, 9.5), n(0, 1.8, -20), n(0, 1.4, -6), 46);
P(3.2, 7.2, n(0.45, 1.5, 4.2), n(0.4, 1.48, 3.6), n(0, 1.3, -0.2), null, 42);
// 2 · o desespero; o cesto no rio
P(7.2, 9.2, n(0.4, 1.5, 3.0), n(0.38, 1.48, 2.7), n(0, 1.35, -0.2), null, 40);
P(9.2, 10.6, n(0.7, 1.3, 5.6), n(0.8, 1.35, 6.0), n(0.55, 0.7, 0), n(0.6, 0.72, 0.2), 44);
P(10.6, 12.4, n(0.8, 1.35, 6.0), n(2.7, 1.4, 6.6), n(0.6, 0.72, 0.2), n(2.7, 0.7, 0.8), 44);
// 3 · a filha do faraó acha o cesto
P(12.4, 16.5, n(3.85, 1.4, 5.9), n(3.95, 1.38, 5.3), n(3.95, 0.95, 0.3), null, 42);
// 4 · cresce como príncipe; o peso por dentro
P(16.5, 19.0, pa(0.5, 2.0, 7.5), pa(0.3, 1.8, 5.8), pa(0, 1.3, -1), null, 44);
P(19.0, 22.4, pa(1.0, 1.6, 5.0), pa(0.9, 1.55, 4.6), pa(0.5, 1.2, -3), null, 46);
// 5 · fugido no deserto
P(22.4, 25.6, d(-1.3, 2.4, 8.5), d(-0.9, 2.0, 7.0), d(-1.9, 1.2, -1), d(-1.0, 1.1, -1), 44);
// 6 · a sarça que arde e não se queima; a voz
P(25.6, 28.1, d(-0.4, 1.6, 7.4), d(-0.45, 1.5, 6.6), d(-0.45, 1.05, -0.4), null, 44);
P(28.1, 29.5, d(0.75, 1.15, 2.6), d(0.7, 1.1, 2.3), d(0.55, 0.95, SZ), null, 44);
P(29.5, 31.3, d(-0.3, 1.6, 6.9), d(-0.35, 1.55, 6.4), d(-0.45, 1.2, -0.4), null, 44);
P(31.3, 34.2, d(-1.3, 1.45, 4.1), d(-1.3, 1.43, 3.7), d(-1.45, 1.25, 0), null, 40);
// 7 · encara o faraó; "solta o povo"; o faraó endurece
P(34.2, 36.4, pa(-0.75, 1.9, 4.8), pa(-0.7, 1.8, 4.0), pa(-0.7, 1.25, -3), null, 44);
P(36.4, 38.1, pa(-1.0, 1.5, 2.4), pa(-1.0, 1.48, 2.1), pa(-1.1, 1.3, -1.8), null, 42);
P(38.1, 39.7, pa(0.4, 1.75, -1.0), pa(0.38, 1.72, -1.3), pa(0, 1.62, -4.4), null, 40);
// 8 · as pragas (o rio, as rãs, os gafanhotos, a escuridão)
P(39.7, 43.2, n(0, 1.3, 6.2), n(0, 1.2, 5.4), n(0, 0.75, -0.4), null, 44);
P(43.2, 47.2, n(0, 2.0, 8.0), n(0, 2.3, 9.0), n(0, 1.4, -2), null, 46);
// 9 · finalmente saem
P(47.2, 49.4, m(0.3, 1.9, 13.5), m(0.3, 1.8, 12.6), m(0, 1.2, 22), null, 44);
// 10 · o faraó muda de ideia e persegue
P(49.4, 51.6, pa(0.6, 1.6, 5.2), pa(0.4, 1.6, 4.7), pa(-0.4, 1.2, -4), null, 44);
// 11 · encurralados na beira do mar; levanta a mão
P(51.6, 54.0, m(1.8, 3.6, -8), m(1.4, 3.1, -7), m(0, 1.0, 6), null, 46);
P(54.0, 55.7, m(0.4, 1.35, -2.2), m(0.42, 1.3, -2.5), m(0, 1.5, 0.8), null, 42);
// 12 · o mar se abre; o povo passa
P(55.7, 57.7, m(0, 18, -40), m(0, 16, -37), m(0, 0, -8), null, 48);
P(57.7, 59.0, m(0, 10, -31), m(0, 9.4, -30), m(0, 0.4, -4), null, 36);
// 13 · o exército tenta ir atrás; tudo fecha
P(59.0, 60.6, m(1.4, 4.6, -36.5), m(1.2, 4.4, -35.8), m(0, 0.8, -6), null, 44);
P(60.6, 63.0, m(0, 15, -36), m(0, 15.5, -37), m(0, 0, -4), null, 46);
// 14 · do outro lado, ao entardecer: caminho onde não tinha caminho
P(63.0, 65.4, m(0.4, 1.5, -30.2), m(0.38, 1.48, -30.6), m(0, 1.35, -27.2), null, 40);
P(65.4, DUR, m(-2.5, 2.4, -34), m(-3.5, 4.2, -38), m(0, 0.8, -12), null, 46);

const AMB = {
  dia: { top: '#3f86d8', hor: '#d6eeff', sol: 0, hs: '#fff4e0', hg: '#9a8a60', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff4e6' },
  palacio: { top: '#3f86d8', hor: '#d6eeff', sol: 0, hs: '#fff0d8', hg: '#a08a60', hi: 2.4, kc: '#ffe8c8', ki: 2.1, luz: '#fff2e2' },
  deserto: { top: '#5a7ac8', hor: '#ffd8a0', sol: 0, hs: '#ffecd0', hg: '#a07a50', hi: 2.3, kc: '#ffdcb0', ki: 2.1, luz: '#fff0dc' },
  tenso: { top: '#5a6a90', hor: '#d8c8b0', sol: 0, hs: '#e0dce0', hg: '#6a5e50', hi: 1.9, kc: '#e0dcf0', ki: 1.5, luz: '#e8e4ec' },
  escuro: { top: '#1e2238', hor: '#4a4a5a', sol: 0, hs: '#9a9ab8', hg: '#3a3440', hi: 1.3, kc: '#a8a8d0', ki: 0.9, luz: '#a8a8c0' },
  manha: { top: '#4a86d8', hor: '#ffe8c8', sol: 0, hs: '#fff0dc', hg: '#a08a60', hi: 2.4, kc: '#ffe0c0', ki: 2.1, luz: '#fff2e2' },
  mar: { top: '#4a78b0', hor: '#dde4ea', sol: 0, hs: '#f0e8e0', hg: '#7a6a58', hi: 2.1, kc: '#f0e4d8', ki: 1.8, luz: '#f4ece4' },
  tarde: { top: '#4a3f80', hor: '#f2a066', sol: 1, hs: '#ffd0a8', hg: '#7a5a48', hi: 2.1, kc: '#ffb080', ki: 1.9, luz: '#ffe2cc' },
};
function ambiente(a, b, k = 0) {
  const c = (x, y) => mixc(x, y, k);
  skyMat.uniforms.top.value.set(c(a.top, b.top)); skyMat.uniforms.hor.value.set(c(a.hor, b.hor)); skyMat.uniforms.sol.value = lerp(a.sol, b.sol, k);
  hemi.color.set(c(a.hs, b.hs)); hemi.groundColor.set(c(a.hg, b.hg)); hemi.intensity = lerp(a.hi, b.hi, k); key.color.set(c(a.kc, b.kc)); key.intensity = lerp(a.ki, b.ki, k);
  return c(a.luz, b.luz);
}
const veu = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0, depthTest: false, depthWrite: false }));
veu.position.z = -0.3; veu.renderOrder = 999; cam.add(veu);

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  treme = t > 49.6 && t < 51.6 ? 0.012 : t > 61.28 && t < 62.6 ? 0.04 * (1 - ease(t, 61.6, 62.6)) : 0;
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  ceu.position.copy(cam.position);
  let L;
  if (t < 16.5) L = ambiente(AMB.dia, AMB.dia);
  else if (t < 22.4) L = ambiente(AMB.palacio, AMB.palacio);
  else if (t < 34.2) L = ambiente(AMB.deserto, AMB.deserto);
  else if (t < 39.7) L = ambiente(AMB.palacio, AMB.tenso, ease(t, 38.3, 39.3));
  else if (t < 43.2) L = ambiente(AMB.tenso, AMB.tenso);
  else if (t < 47.2) L = ambiente(AMB.tenso, AMB.escuro, ease(t, 43.3, 44.8));
  else if (t < 49.4) L = ambiente(AMB.manha, AMB.manha);
  else if (t < 51.6) L = ambiente(AMB.tenso, AMB.tenso);
  else if (t < 63.0) L = ambiente(AMB.mar, AMB.mar);
  else L = ambiente(AMB.mar, AMB.tarde, ease(t, 63.0, 64.0));
  const chave = [[34.2, 39.7], [49.4, 51.6], [52.0, 55.7], [63.0, 66.5]].some(([a, b]) => t >= a && t < b);
  const B = s => !chave && blinkAt(t, s);
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const o of povo) o.m.visible = false; for (const o of soldados) o.m.visible = false;
  cesto.visible = false; coracoes.forEach(c => c.visible = false); ras.forEach(r => r.visible = false); enxame.forEach(e => e.visible = false);
  poeira.forEach(p => p.visible = false); tijolos.forEach(b => b.visible = false); aneisVoz.forEach(a => a.visible = false);
  luzFogo.intensity = 0; sarca.userData.halo.material.opacity = 0; chamas.forEach(c => c.visible = false); trilha.material.opacity = 0;
  aguaNilo.color.set(mixc('#3f8fc8', '#a8483a', ease(t, 40.9, 41.6) * (t < 47.2 ? 1 : 0))); aguaNilo.emissive.set(mixc('#1c5a8a', '#5a1c18', ease(t, 40.9, 41.6) * (t < 47.2 ? 1 : 0)));
  abrirMar(t < 55.9 ? 0 : t < 61.28 ? ease(t, 55.9, 57.4) : 1 - ease(t, 61.28, 62.5), 4.6);

  if (t < 12.4) {
    // a mãe com o bebê; soldados passando atrás; o cesto vai para o rio
    const medo = t > 5.8, desespero = t > 8.0, poe = t > 9.6, solta = t > 10.0;
    pessoa('mae', NX, -0.2, {
      e: poe ? (t > 11.3 ? 'sad' : 'focus') : desespero ? 'sad' : medo ? 'surprised' : 'happy', blink: B(1), look: medo && !desespero ? 1 : poe ? 1 : 0,
      bebe: poe ? 0 : 2, armL: poe && !solta ? 0.35 : poe ? 0.2 : 0.6, bendL: poe && !solta ? 0.3 : poe ? 0.12 : -1.9, armR: poe && !solta ? 0.35 : poe ? 0.2 : 0.6, bendR: poe && !solta ? 0.3 : poe ? 0.12 : -1.9, lean: poe && !solta ? 6 : 0,
    }, L);
    if (t > 5.4 && t < 7.2) for (let i = 0; i < 2; i++) { const s = soldados[i], k = (t - 5.4) / 1.8; figurante(s, NX - 3.5 + k * 6.5 - i * 1.4, -6.5, Math.floor(t * 5) % 2 ? s.tx.a : s.tx.b, L, ease(t, 5.4, 5.7)); }
    if (t > 9.2) {
      cesto.visible = true; desenhaCesto(poe); cestoTx.needsUpdate = true;
      const desce = ease(t, 10.0, 10.6), vai = ease(t, 10.6, 12.4);
      cesto.position.set(NX + 0.35 + lerp(0, 0.4, desce) + vai * 2.2, lerp(0.05, 0.0, desce) + Math.sin(t * 3) * 0.015 * desce, lerp(0.35, 1.4, desce));
      cesto.rotation.z = Math.sin(t * 2.4) * 0.05 * desce;
    }
  } else if (t < 16.5) {
    // a princesa chega pela margem e acha o cesto entre os juncos
    const w = andar(t, 12.5, 13.8, 5.6, 4.5, 9), acha = t > 14.8, pega = t > 15.1, mexida = t > 15.56;
    cesto.visible = true; desenhaCesto(!pega); cestoTx.needsUpdate = true;
    cesto.position.set(NX + 2.95 + ease(t, 12.4, 13.8) * 0.5, Math.sin(t * 3) * 0.015, 1.4); cesto.rotation.z = Math.sin(t * 2.4) * 0.05;
    pessoa('princesa', NX + w.x, -0.1, {
      e: mexida ? 'happy' : acha ? 'surprised' : 'neutral', blink: B(3), look: acha && !pega ? -1 : t < 14 ? -0.5 : 0, walk: w.walk, bob: w.bob,
      bebe: pega ? 1 : 0, armL: pega ? 0.6 : t > 14.6 ? 1.3 : 0.2, bendL: pega ? -1.9 : t > 14.6 ? 0.3 : 0.12, armR: pega ? 0.6 : t > 14.6 ? 1.3 : 0.2, bendR: pega ? -1.9 : t > 14.6 ? 0.3 : 0.12, lean: t > 14.6 && !pega ? -8 : 0, rubor: mexida ? 1 : 0,
    }, L);
    if (mexida) coracoes.forEach((c, i) => { const k = ((t - 15.56) * 0.6 + i * 0.33) % 1; c.visible = true; c.position.set(NX + 4.5 + (i - 1) * 0.35 + Math.sin(t * 2 + i) * 0.05, 2.15 + k * 0.5, -0.05); c.material.opacity = Math.sin(k * Math.PI); encara(c); });
  } else if (t < 22.4) {
    // o príncipe no palácio; por dentro, o peso: ele olha os hebreus carregando tijolos
    const triste = t > 19.0;
    const w = andar(t, 16.5, 18.2, -0.9, 0, 8);
    pessoa('principe', PX + w.x, 0, { e: triste ? 'sad' : 'happy', blink: B(2), look: triste ? 1 : 0, walk: w.walk, bob: w.bob, armL: triste ? 0.2 : 0.55, bendL: triste ? 0.12 : -1.9, armR: triste ? 0.75 : 0.55, bendR: triste ? -2.2 : -1.9 }, L);
    for (const [k, x0, z, f] of [['trab1', 1.2, -9.5, 0], ['trab2', 2.3, -10.0, 0.8]]) {
      const x = PX + x0 + ((t * 0.2 + f) % 0.8) - 0.4;
      pessoa(k, x, z, { e: 'tired', blink: B(5 + f), look: 0, walk: t * 6 + f, bob: -Math.abs(Math.sin(t * 6 + f)) * 0.012, lean: 10, armL: 2.6, bendL: 0.6, armR: 2.6, bendR: 0.6 }, L);
      const b = tijolos[f ? 1 : 0]; b.visible = true; b.position.set(x, 2.08, z + 0.1);
    }
  } else if (t < 34.2) {
    // deserto: Moisés fugido, com o cajado; a sarça arde e não se queima; a voz chama
    const w = andar(t, 22.4, 25.4, -2.9, -1.45, 8), parou = t > 25.68, ve = t > 26.7, voz = t > 29.6, rende = t > 32.0;
    pessoa('moises', DX + w.x, 0, {
      e: rende ? 'focus' : voz ? 'surprised' : ve ? 'surprised' : parou ? 'neutral' : 'tired', blink: B(1), look: ve ? 1 : parou ? 0.6 : 0, walk: w.walk, bob: w.bob,
      cajado: true, armL: 0.35, bendL: 0.5, armR: rende ? 0.75 : voz && t < 31.3 ? 0.9 : 0.2, bendR: rende ? -2.2 : voz && t < 31.3 ? 1.6 : 0.12, lean: rende ? 5 : 0, brilho: voz ? 0.4 * ease(t, 29.6, 30.2) : 0,
    }, voz ? mixc(L, '#ffe8c0', 0.5) : L);
    const fogo = ease(t, 26.8, 27.4);
    if (fogo > 0) {
      luzFogo.position.set(SX, 1.3, SZ + 0.8); luzFogo.intensity = 6 * fogo * (1 + 0.15 * Math.sin(t * 17));
      chamas.forEach((c, i) => { c.visible = true; const [x, y, z] = c.userData.p; c.position.set(x + Math.sin(t * 9 + i) * 0.03, y, z); c.scale.set(fogo, fogo * (0.8 + 0.35 * Math.sin(t * 13 + i * 1.7)), fogo); c.material.opacity = 0.75 * fogo; });
      sarca.userData.halo.material.opacity = (t > 31.3 ? 0 : 0.45) * fogo * (1 + 0.5 * ease(t, 29.6, 30.0)); encara(sarca.userData.halo);
    }
    if (voz && t < 33.4) aneisVoz.forEach((a, i) => { const t0 = [29.6, 30.32, 30.72][i], k = clamp((t - t0) / 1.4); a.visible = k > 0 && k < 1; a.position.set(SX, 1.2, SZ + 0.1); a.scale.setScalar(0.6 + k * 2.4); a.material.opacity = 0.55 * (1 - k); encara(a); });
  } else if (t < 39.7) {
    // Moisés encara o faraó
    const w = andar(t, 34.2, 35.3, -1.75, -1.25, 8), pede = t > 36.48 && t < 38.2, endurece = t > 38.88;
    pessoa('moises', PX + w.x, -1.8, { e: talk(t, 36.5, 37.9) ? 'talk' : t > 35.3 ? 'focus' : 'neutral', blink: B(1), look: 1, walk: w.walk, bob: w.bob, cajado: true, cajadoAlto: pede, armL: pede ? 2.5 : 0.35, bendL: pede ? 0.3 : 0.5, armR: pede ? 1.5 : 0.2, bendR: pede ? 0.1 : 0.12 }, L);
    pessoa('farao', PX, -4.4, { e: endurece ? 'angry' : t > 36.5 ? 'focus' : 'neutral', blink: B(4), look: -1, armL: endurece ? 0.75 : 0.25, bendL: endurece ? -2.2 : 0.3, armR: endurece ? 0.75 : 0.25, bendR: endurece ? -2.2 : 0.3, lean: endurece ? Math.sin(t * 9) * 2 : 0 }, L, 1, 0.3);
  } else if (t < 47.2) {
    // as pragas: o rio fica vermelho, as rãs saem, os gafanhotos e a escuridão
    const susto = t > 41.0, cobre = t > 43.4;
    pessoa('egi1', NX - 0.65, -0.3, { e: susto ? 'surprised' : 'neutral', blink: B(2), look: susto && !cobre ? 0.5 : 0, armL: cobre ? 2.7 : susto ? 0.9 : 0.2, bendL: cobre ? 1.3 : susto ? 0.4 : 0.12, armR: cobre ? 2.7 : susto ? 0.9 : 0.2, bendR: cobre ? 1.3 : susto ? 0.4 : 0.12 }, L);
    pessoa('egi2', NX + 0.65, -0.5, { e: susto ? 'surprised' : 'neutral', blink: B(3), look: susto && !cobre ? -0.5 : 0, armL: cobre ? 2.7 : susto ? 0.9 : 0.2, bendL: cobre ? 1.3 : susto ? 0.4 : 0.12, armR: cobre ? 2.7 : susto ? 0.9 : 0.2, bendR: cobre ? 1.3 : susto ? 0.4 : 0.12 }, L);
    ras.forEach((r, i) => {
      const t0 = 41.4 + i * 0.12, k = clamp((t - t0) / 1.6); if (t < t0) return;
      r.visible = true; const x0 = (i - 4) * 0.55, pulos = k * 3, salto = Math.abs(Math.sin(pulos * Math.PI)) * 0.35;
      r.position.set(NX + x0 + Math.sin(i * 2.1) * 0.3 * k, salto - 0.08 * (1 - ease(t, t0, t0 + 0.3)), lerp(1.6, 0.4 + (i % 3) * 0.25, k)); r.rotation.y = Math.sin(i) * 0.4;
    });
    if (t > 43.24) enxame.forEach((e, i) => {
      const k = ease(t, 43.24 + rnd(i) * 0.8, 44.0 + rnd(i) * 0.8), a = t * (1.5 + rnd(i * 3)) + i;
      e.visible = k > 0; e.position.set(NX + lerp(-8, 0, k) + Math.cos(a) * (1.5 + rnd(i * 5) * 3.5), 2.6 + Math.sin(a * 1.3) * 0.8 + rnd(i * 7) * 2.2, -1.5 + Math.sin(a) * 2.2);
      e.rotation.set(a, a * .7, 0);
    });
  } else if (t < 49.4) {
    // finalmente saem: o povo vem pela areia, Moisés na frente
    const k = t - 47.2, z0 = 24.5 - k * 1.1;
    pessoa('moises', MX, z0, { e: 'happy', blink: B(1), walk: k * 8, bob: -Math.abs(Math.sin(k * 8)) * .012, cajado: true, armL: 0.35, bendL: 0.5, armR: t > 48.48 ? 2.4 : 0.2, bendR: t > 48.48 ? 0.3 : 0.12 }, L);
    for (const o of povo) figurante(o, MX + o.dx, z0 + o.dz, Math.floor(t * 4 + o.i) % 2 ? o.tx.a : o.tx.b, L, 1, -Math.abs(Math.sin(k * 8 + o.i)) * 0.02);
  } else if (t < 51.6) {
    // o faraó muda de ideia e aponta; o exército marcha
    const aponta = t > 49.64;
    pessoa('farao', PX + 0.75, -0.6, { e: 'angry', blink: B(4), look: -1, armL: aponta ? 1.6 : 0.25, bendL: aponta ? 0.05 : 0.3, armR: 0.75, bendR: -2.2 }, L);
    for (const s of soldados) { const k = t - 50.2; if (k < 0) continue; figurante(s, PX - 1.6 + s.dx, -9.5 + s.dz + k * 2.0, Math.floor(t * 5 + s.i) % 2 ? s.tx.a : s.tx.b, L, ease(t, 50.2, 50.6)); }
    poeira.forEach((p, i) => { if (t < 50.3) return; p.visible = true; p.position.set(PX - 1.6 + (i % 4 - 1.5) * 1.3, 0.5 + (i % 3) * 0.2, -9.0 + (t - 50.2) * 2.0 + Math.floor(i / 4) * 0.9); p.material.opacity = 0.3 * ease(t, 50.3, 50.9); encara(p); });
  } else if (t < 63.0) {
    // o mar: encurralados; o braço erguido; as águas se abrem; o povo passa; o exército tenta; tudo fecha
    const ergue = t > 54.2, passa = t > 57.1, doOutroLado = t >= 59.0;
    let mz = 0.8;
    if (passa && !doOutroLado) mz = lerp(0.8, -9.5, ease(t, 57.1, 59.0));
    if (doOutroLado) mz = -25.2;
    const fecha = doOutroLado && t > 60.9;
    pessoa('moises', MX + (doOutroLado ? -0.7 : 0), mz, {
      e: t < 54.2 ? (t > 52.4 ? 'surprised' : 'focus') : t > 56.6 && !doOutroLado ? 'happy' : 'focus', blink: B(1), look: 0,
      walk: passa && !doOutroLado ? t * 8 : 0, cajado: true, cajadoAlto: (ergue && t < 57.1) || fecha, armL: (ergue && t < 57.1) || fecha ? 2.5 : 0.35, bendL: (ergue && t < 57.1) || fecha ? 0.3 : 0.5, lean: ergue && t < 56.8 ? Math.sin(t * 6) * 1.5 : 0,
    }, L);
    for (const o of povo) {
      let x = MX + o.dx, z = o.dz + 0.8, map = t > 52.4 ? o.tx.medo : o.tx.calmo;
      if (t > 56.7) map = o.tx.calmo;
      if (passa && !doOutroLado) { z = lerp(o.dz + 0.8, -9.5 + o.dz * 1.2, ease(t, 57.1 + o.i * 0.03, 59.0)); x = MX + o.dx * 0.5; map = Math.floor(t * 4 + o.i) % 2 ? o.tx.a : o.tx.b; }
      if (doOutroLado) { x = MX + (o.i % 2 ? 1 : -1) * (1.3 + (o.i >> 1) % 4 * 0.75) + rnd(o.i) * 0.3; z = -25.6 - (o.i >> 3) * 1.0 - rnd(o.i * 7) * 0.6; map = fecha ? o.tx.feliz : o.tx.medo; }
      figurante(o, x, z, map, L);
    }
    // o exército: poeira ao longe; depois chega à margem, entra no caminho e volta quando as águas fecham
    if (t < 55.7) poeira.forEach((p, i) => { p.visible = true; p.position.set(MX + (i % 6 - 2.5) * 2.2, 1.0 + (i % 3) * 0.5, 32.5 - (t - 51.6) * 0.3 + Math.floor(i / 6) * 1.5); p.scale.setScalar(1.6); p.material.opacity = 0.5; encara(p); });
    if (t < 55.7) for (const s of soldados) figurante(s, MX + s.dx * 1.4, 28.5 + s.dz - (t - 51.6) * 0.3, Math.floor(t * 5 + s.i) % 2 ? s.tx.a : s.tx.b, L);
    if (doOutroLado) {
      const entra = ease(t, 59.92, 60.9), volta = ease(t, 60.95, 61.9);
      for (const s of soldados) { const z = 5 + s.dz - entra * 5.8 + volta * 6.5; figurante(s, MX + s.dx * 0.9, z, t > 60.95 ? s.tx.volta : Math.floor(t * 5 + s.i) % 2 ? s.tx.a : s.tx.b, L); }
      poeira.forEach((p, i) => { p.visible = true; p.position.set(MX + (i % 6 - 2.5) * 1.6, 0.8, 9.5 + Math.floor(i / 6) * 1.5 - entra * 3 + volta * 5); p.scale.setScalar(1.4); p.material.opacity = 0.3; encara(p); });
    }
    if (t > 54.2 && t < 57.6) { luzFogo.color.set('#cfe8ff'); luzFogo.position.set(MX, 3, 0.8); luzFogo.intensity = 3 * ease(t, 54.2, 54.8); }
  } else {
    // do outro lado, ao entardecer
    pessoa('moises', MX, -27.2, { e: t > 63.0 ? 'happy' : 'focus', blink: t > 66.6 || B(1), look: t > 64.4 && t < 66 ? -0.5 : 0, cajado: true, armL: 0.35, bendL: 0.5, armR: t > 66.6 ? 0.75 : 0.2, bendR: t > 66.6 ? -2.2 : 0.12 }, L);
    for (const o of povo) figurante(o, MX + (o.i % 2 ? 1 : -1) * (1.3 + (o.i >> 1) % 4 * 0.8) + rnd(o.i) * 0.3, -27.8 - (o.i >> 3) * 1.1 - rnd(o.i * 7) * 0.5, o.tx.calmo, L);
  }
  if (luzFogo.intensity === 0) luzFogo.color.set('#ffb050'); else if (t < 54) luzFogo.color.set('#ffb050');
  for (const c of Object.values(cards)) if (c.m.visible) encara(c.m);
  veu.material.opacity = ease(t, 67.7, 68.45);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
