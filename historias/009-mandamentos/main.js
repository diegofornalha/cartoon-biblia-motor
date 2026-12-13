// 006 · Os Dez Mandamentos — estilo Cartoon 3D. Deus aparece só como nuvem, fogo, luz e trovão no monte.
// Linha do tempo = narração (006_dez-mandamentos.mp3); cada evento cai no segundo da palavra dele.
// Lugares distantes no mundo: acampamento ao pé do Sinai (x = 0), a trilha do monte (x = -200),
// o cume (x = 200) e o plano de detalhe das tábuas (x = 400). As tábuas só têm sulcos, sem letras nem números.
import * as THREE from './vendor/three.module.js';
import { drawRobed, desenhaTabuas, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 65.12;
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
const sprite = (cv, w, h, extra = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, ...extra }));
const encara = m => { m.rotation.y = Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z); };
const textura = (cor, pinta, rep) => { const c = canvas(512, 512), g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 512, 512); pinta(g); const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t; };
const areia = (rep, base) => textura(base, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '150,100,60'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const brilhoCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, `rgba(${r},${g2},${b},1)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };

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
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const luzFogo = new THREE.PointLight('#ffc070', 0, 14, 1.2); scene.add(luzFogo);

// ——— peças ———
function tenda(x, z, r, cor1, cor2, rot = 0) {
  const t = textura(cor1, g => { g.fillStyle = cor2; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 26, 512); }, 1);
  const m = add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, r * 1.45, 4), toon('#ffffff', { map: t })), x, r * 0.72, z, 0.05); m.rotation.y = Math.PI / 4 + rot;
  const porta = new THREE.Mesh(new THREE.PlaneGeometry(r * 0.55, r * 0.8), new THREE.MeshBasicMaterial({ color: '#2a1d22' }));
  porta.position.set(x + Math.sin(rot) * r * 0.74, r * 0.4, z + Math.cos(rot) * r * 0.74); porta.rotation.y = rot; porta.rotation.x = -0.32; scene.add(porta);
}
const pedra = (g, x, y, z, s, c = '#8a7a68') => add(g, new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), toon(c)), x, y + s * 0.45, z, 0.02);
const nuvemMat = [toon('#6a6680'), toon('#575470'), toon('#7a7690')];
function nuvem(g, x, y, z, s, n = 9, seed = 1) {
  const o = new THREE.Group(); o.position.set(x, y, z); g.add(o);
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + rnd(seed + i), r = s * (0.5 + rnd(seed * 3 + i) * 0.6); add(o, new THREE.Mesh(new THREE.IcosahedronGeometry(s * (0.55 + rnd(seed + i * 7) * 0.4), 1), nuvemMat[i % 3]), Math.cos(a) * r * 1.4, (rnd(seed * 5 + i) - 0.3) * s * 0.6, Math.sin(a) * r * 0.6, 0.05).scale.set(1.3, 0.8, 1); }
  return o;
}

// ——— ACAMPAMENTO ao pé do Sinai (x = 0) ———
const CA = 0, MZ = -90, MH = 40;
const monteNuvem = new THREE.Group(); scene.add(monteNuvem);
const brilhoMonte = sprite(brilhoCv(255, 200, 110), 26, 26, { blending: THREE.AdditiveBlending, depthWrite: false, alphaTest: 0, opacity: 0 }); scene.add(brilhoMonte);
{
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(260, 220), toon('#ffffff', { map: areia(50, '#d2a46e') })), CA, 0, -60, 0).rotation.x = -Math.PI / 2;
  const montanha = (r, h, cor, seed) => { const geo = new THREE.ConeGeometry(r, h, 18, 8), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), k = (y + h / 2) / h;
      const f = 1 + 0.14 * Math.sin(3 * a + seed) + 0.08 * Math.sin(7 * a + seed * 2) + 0.06 * Math.sin(5 * a + k * 6);
      p.setXYZ(i, x * f, k > 0.92 ? h / 2 - (1 - k) * h * 1.6 : y + Math.sin(a * 4 + seed) * 0.6 * (1 - k), z * f); }
    geo.computeVertexNormals(); return new THREE.Mesh(geo, toon(cor)); };
  add(scene, montanha(46, MH, '#8f7866', 1), CA, MH / 2, MZ, 0.4);
  add(scene, montanha(30, 24, '#a08770', 4), CA - 42, 12, MZ - 25, 0.3);
  add(scene, montanha(32, 26, '#a88d74', 7), CA + 44, 13, MZ - 20, 0.3);
  monteNuvem.position.set(CA, MH - 1, MZ + 2);
  nuvem(monteNuvem, 0, 0, 0, 7, 11, 3); nuvem(monteNuvem, -9, 2, -3, 6, 7, 9); nuvem(monteNuvem, 9, 1.5, -2, 6, 7, 17);
  brilhoMonte.position.set(CA, MH - 2, MZ + 8);
  tenda(CA - 4.2, -7, 1.6, '#e6d3b0', '#8a5a34', 0.2); tenda(CA + 4.6, -8.5, 1.5, '#d8c49a', '#a8423a', -0.3); tenda(CA - 8.5, -12, 1.5, '#e6d3b0', '#5e7fa8', 0.4);
  tenda(CA + 9, -13, 1.6, '#e6d3b0', '#7a8a4a', -0.4); tenda(CA - 1.0, -15, 1.4, '#d8c49a', '#8a6a9a'); tenda(CA + 3.5, -19, 1.5, '#e6d3b0', '#c98a3a', -0.2); tenda(CA - 6, -21, 1.4, '#d8c49a', '#a85e5e', 0.3);
  for (const [x, z, s] of [[-3.2, -3.2, .35], [3.6, -4.0, .4], [-6.5, 2.5, .5], [5.8, 3.4, .45], [9, -5, .7]]) pedra(scene, CA + x, 0, z, s, '#9a7a5a');
}
// fumaça e raios do monte
const fumCv = brilhoCv(70, 66, 84);
const fumaca = Array.from({ length: 12 }, () => { const m = sprite(fumCv, 16, 16, { alphaTest: 0, depthWrite: false }); scene.add(m); return m; });
const raioCv = canvas(256, 768); { const g = raioCv.getContext('2d'); const P = [[150, 0], [96, 300], [146, 300], [80, 560], [126, 560], [70, 768], [196, 470], [148, 470], [210, 250], [158, 250], [206, 0]];
  g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fillStyle = '#fff4a0'; g.fill(); g.lineWidth = 12; g.strokeStyle = '#ffcf3a'; g.stroke(); }
const raios = [0, 1].map(() => { const m = sprite(raioCv, 6, 18, { alphaTest: 0, depthWrite: false, blending: THREE.AdditiveBlending }); scene.add(m); return m; });

// ——— TRILHA do monte (x = -200): encosta inclinada, Moisés sobe e desce ———
const TX = -200, INC = 0.2, py = x => (x - TX) * Math.tan(INC);
{
  const g = new THREE.Group(); g.position.set(TX, 0, 0); g.rotation.z = INC; scene.add(g);
  const estr = textura('#a88a6c', g2 => { g2.strokeStyle = 'rgba(80,55,40,.35)'; g2.lineWidth = 9; for (let i = 0; i < 12; i++) { g2.beginPath(); g2.moveTo(0, i * 44 + 8); g2.lineTo(512, i * 44 + 8); g2.stroke(); } }, 4);
  add(g, new THREE.Mesh(new THREE.BoxGeometry(60, 40, 4), toon('#ffffff', { map: estr })), 0, -20, -1.0, 0.04);
  add(g, new THREE.Mesh(new THREE.BoxGeometry(60, 0.08, 2.6), toon('#c9a47a')), 0, 0.02, -0.2, 0);
  for (let i = 0; i < 16; i++) { const lx = -14 + i * 1.9 + rnd(i) * 0.8; pedra(g, lx, 0, -1.7 - rnd(i * 3) * 0.6, 0.25 + rnd(i * 5) * 0.3, i % 2 ? '#8a7462' : '#7a6656'); }
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(38, 46, 9), toon('#9a7f66')), TX + 22, 12, -34, 0.3);
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(26, 30, 8), toon('#8a7058')), TX - 30, 2, -40, 0.25);
  const nt = new THREE.Group(); scene.add(nt); nuvem(nt, TX + 18, 33, -30, 7, 11, 5); nuvem(nt, TX + 8, 30, -26, 5, 8, 21);
}
// ——— CUME (x = 200): platô de pedra sob a nuvem; o feixe de luz desce ———
const CU = 200;
const feixe = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.7, 10, 32, 1, true), somar('#fff0b0', 0)); feixe.geometry.translate(0, 5, 0); feixe.position.set(CU, 0, -0.2); scene.add(feixe);
const halo = sprite(brilhoCv(255, 215, 140), 7, 7, { blending: THREE.AdditiveBlending, depthWrite: false, alphaTest: 0, opacity: 0 }); scene.add(halo);
const nuvemCume = new THREE.Group(); scene.add(nuvemCume);
const cajadoChao = new THREE.Group(); scene.add(cajadoChao);
{
  const rocha = textura('#8f7c6a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '200,180,160' : '60,45,40'},.15)`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 6 + rnd(i) * 14, 4 + rnd(i + 1) * 8, 0, 0, 7); g.fill(); } }, 6);
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(9, 40, 40, 14), toon('#ffffff', { map: rocha })), CU, -20, -2, 0.1);
  for (const [x, z, s] of [[-2.4, -1.6, .5], [2.6, -2.2, .6], [-3.8, -4.2, .9], [3.6, -5.0, 1.0], [-1.2, -5.4, .7], [1.8, 1.8, .3], [-2.0, 2.4, .35]]) pedra(scene, CU + x, 0, z, s);
  nuvemCume.position.set(CU, 7.4, -3);
  nuvem(nuvemCume, 0, 0, 0, 4.0, 12, 31); nuvem(nuvemCume, -5.5, -0.4, -1, 3.2, 8, 41); nuvem(nuvemCume, 5.5, -0.3, -1, 3.2, 8, 51);
  const mar = new THREE.Group(); scene.add(mar); for (let i = 0; i < 8; i++) nuvem(mar, CU + (i - 3.5) * 9, -6, -24 - (i % 2) * 6, 5, 7, 60 + i);
  const c = add(cajadoChao, new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.9, 8), toon('#8a6a44')), 0, 0.95, 0, 0.012); c.rotation.z = -0.08;
  pedra(cajadoChao, 0.05, 0, 0.02, 0.16);
}
// ——— DETALHE das tábuas (x = 400): pedra lisa, brilho atrás ———
const IN = 400;
const tabCv = canvas(1024, 768), tabG = tabCv.getContext('2d');
const tabMat = new THREE.MeshBasicMaterial({ map: tex(tabCv), transparent: true, alphaTest: 0.02, side: THREE.DoubleSide });
const tabGrande = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.4), tabMat); tabGrande.position.set(IN, 1.6, 0); scene.add(tabGrande);
const tabMini = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.525), tabMat); scene.add(tabMini);
const luzTab = sprite(brilhoCv(255, 210, 120), 6.5, 6.5, { blending: THREE.AdditiveBlending, depthWrite: false, alphaTest: 0, opacity: 0.5 }); luzTab.position.set(IN, 1.9, -1.2); scene.add(luzTab);
{
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(80, 80), toon('#8a7562')), IN, 0, -20, 0).rotation.x = -Math.PI / 2;
  add(scene, new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.5, 1.0), toon('#7e6a58')), IN, 0.25, -0.2, 0.04);
  for (const [x, z, s] of [[-2.2, -0.8, .5], [2.3, -1.0, .6], [-3.4, -3, .9], [3.5, -3.6, 1.0]]) pedra(scene, IN + x, 0, z, s);
  const g = new THREE.Group(); scene.add(g); nuvem(g, IN - 6, 7, -14, 4, 9, 71); nuvem(g, IN + 6, 7.5, -15, 4, 9, 81); nuvem(g, IN, 9, -18, 5, 10, 91);
}
const raiosLuz = Array.from({ length: 7 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 14), somar('#ffe0a0', 0.08)); m.geometry.translate(0, 7, 0); m.position.set(IN, 1.9, -2.5); m.rotation.z = (i - 3) * 0.36; scene.add(m); return m; });
let tabEstado = '';
function tabuasTx(luz) { const k = luz.map(v => v.toFixed(2)).join(','); if (k === tabEstado) return; tabEstado = k; tabG.clearRect(0, 0, 1024, 768); desenhaTabuas(tabG, 512, 420, 3, luz); tabMat.map.needsUpdate = true; }

// ——— faíscas douradas (acima das cabeças) ———
const faiscas = Array.from({ length: 26 }, (_, i) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.03, 0), new THREE.MeshBasicMaterial({ color: ['#ffc800', '#ffe070', '#ff9a30', '#fff2a0'][i % 4] })); scene.add(m); return m; });

// ——— personagens ———
const ELENCO = {
  moises: { pele: '#c9946a', manto: '#8a6440', faixa: '#4a2c18', cabelo: '#4a3020', estilo: 'curto', barba: '#4a3020' },
  pai: { pele: '#b98a62', manto: '#5e7fa8', barra: '#e6d3b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  mae: { pele: '#d9a87e', manto: '#a85e5e', barra: '#e6d3b0', capuz: '#c98a3a' },
  vizinho: { pele: '#a87850', manto: '#c98a3a', barra: '#5a3a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  filho: { pele: '#c99a72', manto: '#7a8a4a', faixa: '#b5603c', cabelo: '#3a2418', estilo: 'curto' },
};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const c = canvas(800, 1000), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx };
}
function pessoa(k, x, z, p, luz, y = 0, s = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(s);
  c.m.material.color.set(luz); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800, 1000); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const andar = (t, a, b, x0, x1, f = 9) => ({ x: lerp(x0, x1, ease(t, a, b)), walk: t > a && t < b ? (t - a) * f : 0, bob: t > a && t < b ? -Math.abs(Math.sin((t - a) * f)) * 0.012 : 0 });
const FRENTE = { armL: 0.5, bendL: -0.9, armR: 0.5, bendR: -0.9 };
const ORA = { armL: 0.12, bendL: -2.53, armR: 0.12, bendR: -2.53 };
const PEITO = { armR: 0.75, bendR: -2.2 };

// o povo: figurantes com desenhos prontos
const ROUPAS = ['#5e7fa8', '#a85e5e', '#7a8a4a', '#8a6a9a', '#c98a3a', '#4a6a8a', '#9a5a3a', '#6a8a7a'];
const CAB = ['#2a1d16', '#3a2418', '#1e1612', '#6b4a30', '#4a3020'];
const PELES = ['#d9a87e', '#c99a72', '#b98a62', '#e2b98f', '#a87850'];
const mkTx = (p, D) => { const cv = canvas(400, 500), g = cv.getContext('2d'); g.scale(0.5, 0.5); g.translate(100, 0); drawRobed(g, p, D); return tex(cv); };
const mkCard = () => { const geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return m; };
const povo = Array.from({ length: 14 }, (_, i) => {
  const D = { pele: PELES[i % 5], manto: ROUPAS[(i + 3) % 8], barra: i % 2 ? '#e6d3b0' : null, faixa: i % 3 === 0 ? '#b5603c' : null, cabelo: CAB[i % 5], estilo: i % 3 === 1 ? 'longo' : 'curto', barba: i % 4 === 0 ? CAB[(i + 2) % 5] : null, capuz: i % 5 === 2 ? ROUPAS[(i + 5) % 8] : null };
  const lk = i % 2 ? -0.6 : 0.6;
  const tx = {
    calmo: mkTx({ e: 'happy', look: lk }, D), acena: mkTx({ e: 'happy', look: lk, armR: 2.3, bendR: 0.4 }, D),
    medo: mkTx({ e: 'surprised', look: lk, armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 }, D),
    a: mkTx({ e: 'surprised', walk: 1.4, look: lk }, D), b: mkTx({ e: 'surprised', walk: -1.4, look: lk }, D),
    ora: mkTx({ e: 'focus', blink: true, lean: 4, ...ORA }, D),
    cansado: mkTx({ e: 'tired', look: lk }, D), alivio: mkTx({ e: 'happy', armL: 0.75, bendL: 0.3, armR: 0.75, bendR: 0.3 }, D),
    sente: mkTx({ e: 'happy', brilho: 0.8 }, D), peito: mkTx({ e: 'happy', brilho: 0.6, ...PEITO }, D),
  };
  return { m: mkCard(), tx, i };
});
function figurante(o, x, z, map, luz, y = 0) { o.m.visible = true; o.m.position.set(x, y, z); o.m.material.map = map; o.m.material.needsUpdate = true; o.m.material.color.set(luz); encara(o.m); }

// ——— câmera ———
let treme = 0;
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a)), sx = treme ? Math.sin(t * 61) * treme : 0, sy = treme ? Math.sin(t * 47 + 1) * treme : 0;
  cam.position.set(lerp(p0[0], p1[0], k) + sx, lerp(p0[1], p1[1], k) + sy, lerp(p0[2], p1[2], k));
  cam.lookAt(lerp(l0[0], l1[0], k) + sx, lerp(l0[1], l1[1], k) + sy, lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1, l0, l1 || l0, fov]);
const tr = (x, y, z) => [TX + x, y, z], cu = (x, y, z) => [CU + x, y, z], ins = (x, y, z) => [IN + x, y, z];
const TL = 0.5625; // meia distância entre as duas tábuas no plano de detalhe
// 1 · o acampamento ao pé do Sinai; Moisés
P(0, 2.79, [0, 3.4, 15], [0, 3.0, 13], [0, 7.5, -20], null, 46);
P(2.79, 4.15, [0.2, 1.05, 6.4], [0.2, 1.05, 6.0], [0, 4.6, -20], null, 46);
// 2 · subiu o monte
P(4.15, 6.66, tr(-2.6, 1.6, 6.2), tr(-0.9, 2.0, 5.8), tr(-1.9, 1.5, 0), tr(-0.3, 2.0, 0), 46);
// 3 · o monte vira caos: trovão, fumaça
P(6.66, 10.27, [0, 1.0, 11], [0, 1.0, 10], [0, 26, MZ], null, 46);
// 4 · lá embaixo: corre ou ora?
P(10.27, 14.16, [0, 1.75, 7.6], [0, 1.7, 7.0], [0, 3.0, -12], null, 44);
// 5 · no cume, no meio do clima pesado
P(14.16, 17.61, cu(0.2, 1.4, 5.6), cu(0.2, 1.4, 5.0), cu(0, 2.4, -3), null, 46);
// 6 · as duas tábuas descem na luz e chegam às mãos
P(17.61, 19.39, cu(0.1, 1.3, 4.6), cu(0.1, 1.3, 4.3), cu(0, 2.3, -3), null, 46);
P(19.39, 21.71, cu(0.25, 1.25, 3.9), cu(0.25, 1.25, 3.6), cu(0.25, 1.1, -1), null, 42);
// 7 · detalhe: a primeira tábua, um sulco por regra
P(21.71, 29.98, ins(-TL * 0.7, 1.7, 5.0), ins(-TL * 0.7, 1.7, 4.5), ins(-TL * 0.7, 1.68, 0), null, 40);
// 8 · a convivência; o filho abraça pai e mãe
P(29.98, 33.03, [0, 1.85, 8.0], [0, 1.8, 7.2], [0, 1.4, -1.5], null, 44);
P(33.03, 34.1, [0, 1.3, 6.0], [0, 1.3, 5.7], [0, 1.05, 0], null, 42);
// 9 · detalhe: a segunda tábua
P(34.1, 35.2, ins(0, 1.62, 6.4), ins(0, 1.62, 6.2), ins(0, 1.62, 0), null, 42);
P(35.2, 36.1, [0, 1.3, 5.0], [0, 1.3, 4.8], [0, 1.1, 0], null, 42);
P(36.1, 37.0, [0.05, 1.2, 4.6], [0.05, 1.2, 4.4], [0.05, 1.0, 0], null, 42);
P(37.0, 38.1, [0, 1.3, 5.0], [0, 1.3, 4.8], [0, 1.1, 0], null, 42);
P(38.1, 40.61, ins(0, 1.62, 6.4), ins(0, 1.62, 5.9), ins(0, 1.62, 0), null, 42);
// 10 · o povo com medo; 11 · a presença na pele
P(40.61, 44.53, [0, 1.7, 7.2], [0, 1.7, 6.6], [0, 3.0, -12], null, 44);
P(44.53, 47.07, [0, 1.3, 4.6], [0, 1.3, 4.2], [0, 1.25, 0], null, 44);
// 12 · Moisés desce com as tábuas
P(47.07, 50.06, tr(1.4, 2.2, 4.6), tr(-0.4, 1.8, 4.4), tr(1.4, 1.75, 0), tr(-0.4, 1.4, 0), 44);
// 13 · chega ao povo e ergue as tábuas
P(50.06, 52.17, [0.25, 1.7, 4.8], [0.25, 1.7, 4.5], [0.25, 1.6, 0], null, 44);
P(52.17, 54.54, [0, 1.75, 7.0], [0, 1.7, 6.4], [0, 1.55, -1.0], null, 44);
// 14 · pensando, ao entardecer
P(54.54, 57.24, [0.15, 1.45, 3.2], [0.15, 1.42, 2.9], [0, 1.22, 0], null, 42);
// 15 · não é o trovão
P(57.24, 59.9, [0, 1.0, 10.5], [0, 1.0, 9.5], [0, 25, MZ], null, 46);
// 16 · encarar essas linhas simples
P(59.9, 62.11, ins(0, 1.62, 6.6), ins(0, 1.62, 6.0), ins(0, 1.62, 0), null, 42);
// 17 · mexem com tudo por dentro
P(62.11, DUR, [0, 1.75, 7.8], [0, 1.7, 7.2], [0, 1.4, -0.8], null, 44);

const AMB = {
  dia: { top: '#4a86d0', hor: '#f2dcb0', sol: 0, sd: [0, .3, 1], hs: '#fff2e0', hg: '#a08460', hi: 2.4, kc: '#ffe8c8', ki: 2.1, luz: '#fff4e6' },
  tenso: { top: '#4a5a88', hor: '#d8c4a8', sol: 0, sd: [0, .3, 1], hs: '#ece4e0', hg: '#8a7460', hi: 2.1, kc: '#ece0d8', ki: 1.7, luz: '#f2ece8' },
  tempestade: { top: '#2a2440', hor: '#6e6070', sol: 0, sd: [0, .3, 1], hs: '#cfc6dc', hg: '#4a4048', hi: 1.8, kc: '#c8bfe4', ki: 1.3, luz: '#e0d8ea' },
  cume: { top: '#221d36', hor: '#6a5a6a', sol: 0, sd: [0, .3, 1], hs: '#f0dcc4', hg: '#4a4048', hi: 1.9, kc: '#ffd8a0', ki: 1.6, luz: '#fff0d8' },
  detalhe: { top: '#2e2444', hor: '#c89058', sol: 0, sd: [0, .3, 1], hs: '#fff0dc', hg: '#6a5448', hi: 2.3, kc: '#ffe0b0', ki: 1.8, luz: '#ffffff' },
  presenca: { top: '#2a2440', hor: '#8a6a60', sol: 0, sd: [0, .3, 1], hs: '#ffe8c8', hg: '#6a5040', hi: 2.1, kc: '#ffd8a0', ki: 1.6, luz: '#ffe8c4' },
  tarde: { top: '#4a3f80', hor: '#f2a066', sol: 1, sd: [-.35, .07, -1], hs: '#ffd0a8', hg: '#7a5a48', hi: 2.1, kc: '#ffb080', ki: 1.9, luz: '#ffe2cc' },
};
function ambiente(a, b = a, k = 0) {
  const c = (x, y) => mixc(x, y, k);
  skyMat.uniforms.top.value.set(c(a.top, b.top)); skyMat.uniforms.hor.value.set(c(a.hor, b.hor)); skyMat.uniforms.sol.value = lerp(a.sol, b.sol, k);
  skyMat.uniforms.sd.value.set(...(k < .5 ? a.sd : b.sd));
  hemi.color.set(c(a.hs, b.hs)); hemi.groundColor.set(c(a.hg, b.hg)); hemi.intensity = lerp(a.hi, b.hi, k); key.color.set(c(a.kc, b.kc)); key.intensity = lerp(a.ki, b.ki, k);
  return c(a.luz, b.luz);
}
const veu = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0, depthTest: false, depthWrite: false }));
veu.position.z = -0.3; veu.renderOrder = 999; cam.add(veu);

// o monte: nuvem escura, fogo por dentro, raios e fumaça
function monte(t, furia, raioT = [], fumT = null) {
  monteNuvem.scale.setScalar(1 + 0.35 * furia); nuvemMat[0].color.set(mixc('#9a96aa', '#5a566e', furia)); nuvemMat[1].color.set(mixc('#8a86a0', '#4a4660', furia)); nuvemMat[2].color.set(mixc('#aaa6ba', '#6a6680', furia));
  brilhoMonte.visible = furia > 0.01; brilhoMonte.material.opacity = 0.55 * furia * (1 + 0.15 * Math.sin(t * 11)); encara(brilhoMonte);
  let flash = 0;
  raios.forEach((r, i) => {
    const t0 = raioT[i]; const on = t0 !== undefined && t >= t0 && t < t0 + 0.42 && Math.floor((t - t0) * 14) % 3 !== 1;
    r.visible = on; if (on) { r.position.set(CA + (i ? 9 : -7), MH - 9, MZ + 14); r.rotation.z = i ? -0.15 : 0.12; r.rotation.y = 0; encara(r); flash = Math.max(flash, 1 - (t - t0) / 0.42); }
  });
  fumaca.forEach((f, i) => {
    if (fumT === null || t < fumT) { f.visible = false; return; }
    const k = clamp((t - fumT) / 3.2 + rnd(i) * 0.15), a = i / 12 * Math.PI * 2;
    f.visible = true; f.position.set(CA + Math.cos(a) * (5 + k * 16), MH - 6 + k * 12 + rnd(i * 3) * 4, MZ + 22 + Math.sin(a) * 3);
    f.scale.setScalar(0.7 + k * 1.3); f.material.opacity = 0.95 * ease(t, fumT, fumT + 0.4); encara(f);
  });
  return flash;
}

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  treme = t > 41.9 && t < 42.9 ? 0.03 * (1 - ease(t, 42.2, 42.9)) : t > 8.78 && t < 9.3 ? 0.04 : 0;
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  ceu.position.copy(cam.position);
  let L;
  if (t < 4.15) L = ambiente(AMB.dia);
  else if (t < 6.66) L = ambiente(AMB.tenso);
  else if (t < 10.27) L = ambiente(AMB.tenso, AMB.tempestade, ease(t, 7.06, 7.7));
  else if (t < 14.16) L = ambiente(AMB.tempestade);
  else if (t < 21.71) L = ambiente(AMB.cume);
  else if (t < 29.98) L = ambiente(AMB.detalhe);
  else if (t < 34.1) L = ambiente(AMB.dia);
  else if (t < 40.61) L = t >= 35.2 && t < 38.1 ? ambiente(AMB.dia) : ambiente(AMB.detalhe);
  else if (t < 44.53) L = ambiente(AMB.tempestade);
  else if (t < 47.07) L = ambiente(AMB.presenca);
  else if (t < 54.54) L = ambiente(AMB.dia);
  else L = ambiente(AMB.tarde);
  const chave = [[2.79, 4.15], [17.84, 21.71], [33.03, 34.1], [50.06, 51.6], [63.0, DUR]].some(([a, b]) => t >= a && t < b);
  const B = s => !chave && blinkAt(t, s);
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const o of povo) o.m.visible = false;
  faiscas.forEach(f => f.visible = false); fumaca.forEach(f => f.visible = false); raios.forEach(r => r.visible = false);
  tabMini.visible = false; feixe.material.opacity = 0; halo.visible = false; luzFogo.intensity = 0; brilhoMonte.visible = false;
  cajadoChao.visible = false;
  let flash = 0;
  const luzTodas = v => Array(10).fill(v);

  if (t < 4.15) {
    // ——— 1 · o acampamento; Moisés com o cajado ———
    monte(t, 0.15);
    const close = t >= 2.79;
    pessoa('moises', 0, 1.2, { e: close ? 'focus' : 'neutral', blink: B(1), look: close ? 0.3 : 0, cajado: true, armL: 0.35, bendL: 0.5 }, L);
    const pos = [[-1.9, -1.6], [1.9, -1.8], [-3.0, -3.2], [3.1, -3.6], [-1.0, -4.4], [1.2, -4.8], [-2.4, -6.0], [2.6, -6.4]];
    pos.forEach(([x, z], i) => { if (close) return; figurante(povo[i], x, z, i % 3 === 0 ? povo[i].tx.acena : povo[i].tx.calmo, L); });
  } else if (t < 6.66) {
    // ——— 2 · Moisés sobe o monte ———
    const w = andar(t, 4.15, 6.66, TX - 2.4, TX - 0.2, 8);
    pessoa('moises', w.x, 0.3, { e: 'focus', blink: B(1), look: 0.6, walk: w.walk, bob: w.bob, cajado: true, armL: 0.35, bendL: 0.5, lean: 4 }, L, py(w.x) - 0.02);
  } else if (t < 10.27) {
    // ——— 3 · o monte: nuvem, fogo, trovão, fumaça ———
    flash = monte(t, ease(t, 7.06, 7.9), [8.78, 9.0], 9.46);
    luzFogo.color.set('#ffc070'); luzFogo.position.set(CA, MH - 3, MZ + 12); luzFogo.intensity = 0;
  } else if (t < 14.16) {
    // ——— 4 · lá embaixo: correr ou orar ———
    monte(t, 1, [], 9.46);
    const corre = t >= 12.5 && t < 13.32, ora = t >= 13.32;
    const pos = [[-1.05, 0.4], [-0.35, 0.5], [0.35, 0.45], [1.05, 0.4], [-1.25, -0.7], [-0.42, -0.65], [0.42, -0.7], [1.25, -0.7], [-0.8, -1.8], [0, -1.85], [0.8, -1.8]];
    pos.forEach(([x, z], i) => {
      const o = povo[i], dir = x < 0 ? -1 : 1, dx = corre ? dir * 0.28 * ease(t, 12.5, 13.2) : ora ? dir * 0.28 : 0;
      const map = ora ? o.tx.ora : corre ? (Math.floor(t * 5 + i) % 2 ? o.tx.a : o.tx.b) : o.tx.medo;
      figurante(o, x + dx * (Math.abs(x) > 0.5 ? 1 : 0.4), z, map, L, corre ? -Math.abs(Math.sin(t * 9 + i)) * 0.02 : 0);
    });
  } else if (t < 21.71) {
    // ——— 5 e 6 · no cume: a luz; as duas tábuas descem e chegam às mãos ———
    cajadoChao.visible = true; cajadoChao.position.set(CU + 0.62, 0, -0.15);
    const doido = t > 14.4, desce = ease(t, 17.84, 18.9), recebe = t >= 18.9;
    feixe.material.opacity = t >= 19.39 ? 0 : (0.26 + 0.16 * ease(t, 15.6, 16.6)) * (1 + 0.08 * Math.sin(t * 5));
    halo.visible = true; if (t >= 19.39) halo.position.set(CU, 3.4, -2.5); else halo.position.set(CU, 6.2, -2.0); halo.material.opacity = 0.5 + 0.3 * ease(t, 15.6, 16.6); encara(halo);
    luzFogo.color.set('#ffd8a0'); luzFogo.position.set(CU, 4.5, 1.2); luzFogo.intensity = 4;
    const regras = t >= 20.03 ? 0.6 + 0.25 * Math.sin((t - 20.03) * 5) : 0;
    const braco = t > 17.84 ? FRENTE : { armL: 1.2, bendL: 0.4, armR: 1.2, bendR: 0.4 };
    pessoa('moises', CU, 0, { e: recebe ? (t > 19.3 ? 'happy' : 'surprised') : doido ? 'surprised' : 'focus', blink: B(1), look: 0, ...(t > 15.0 ? braco : {}), tabuas: recebe ? 'frente' : 0, tabuasLuz: luzTodas(regras) }, L);
    if (t > 17.84 && !recebe) {
      tabuasTx(luzTodas(0.35)); tabMini.visible = true;
      tabMini.position.set(CU, lerp(4.6, 0.8, desce), 0.12); tabMini.quaternion.copy(cam.quaternion);
    }
  } else if (t < 29.98) {
    // ——— 7 · detalhe: primeira tábua (4 sulcos acendem nas palavras) ———
    const L4 = [22.19, 23.74, 24.94, 27.7].map(a => ease(t, a, a + 0.35));
    tabuasTx([...L4, 0, 0, 0, 0, 0, 0]); tabGrande.quaternion.set(0, 0, 0, 1);
    raiosLuz.forEach((r, i) => r.material.opacity = 0.07 + 0.03 * Math.sin(t * 1.5 + i));
  } else if (t < 34.1) {
    // ——— 8 · a convivência no acampamento; o filho abraça pai e mãe ———
    monte(t, 0.2);
    const abraco = t >= 33.03;
    const fw = andar(t, 30.2, 32.6, -1.5, -0.15, 9);
    if (!abraco) {
      pessoa('pai', -0.5, 0.75, { e: 'happy', blink: B(2), look: -1, armR: 0.9, bendR: 0.3 }, L);
      pessoa('mae', 0.5, 0.7, { e: 'happy', blink: B(3), look: -1, armL: 0.9, bendL: 0.3 }, L);
      pessoa('filho', fw.x, 1.05, { e: 'happy', blink: B(4), look: 1, walk: fw.walk, bob: fw.bob, armL: 1.0, bendL: 0.3, armR: 1.0, bendR: 0.3 }, L, 0, 0.62);
      const pos = [[-1.6, -1.2, 'acena'], [-0.85, -1.6, 'acena'], [0.85, -1.5, 'calmo'], [1.6, -1.1, 'acena'], [-0.3, -2.6, 'calmo'], [0.6, -2.7, 'acena']];
      pos.forEach(([x, z, k], i) => figurante(povo[i + 2], x, z, povo[i + 2].tx[k], L));
    } else {
      pessoa('pai', -0.42, 0.85, { e: 'happy', blink: false, look: 1, lean: -4, armR: 0.55, bendR: -0.55 }, L);
      pessoa('mae', 0.42, 0.85, { e: 'happy', blink: false, look: -1, lean: 4, armL: 0.55, bendL: -0.55 }, L);
      pessoa('filho', 0, 0.6, { e: 'happy', blink: false, armL: 1.35, bendL: 0.2, armR: 1.35, bendR: 0.2 }, L, 0, 0.62);
    }
  } else if (t < 40.61) {
    // ——— 9 · segunda tábua, intercalada com reações no acampamento ———
    const R6 = [33.03, 34.23, 35.35, 36.21, 37.11, 38.23].map(a => ease(t, a, a + 0.35));
    if (t < 35.2 || t >= 38.1) {
      tabuasTx([1, 1, 1, 1, ...R6]); tabGrande.quaternion.set(0, 0, 0, 1);
      raiosLuz.forEach((r, i) => r.material.opacity = 0.07 + 0.03 * Math.sin(t * 1.5 + i));
    } else if (t < 36.1) { // não trai: o casal de mãos dadas, olhando um para o outro
      monte(t, 0.1);
      pessoa('pai', -0.44, 0, { e: 'happy', blink: B(2), look: 1, armR: 0.75, bendR: -0.3 }, L);
      pessoa('mae', 0.44, 0, { e: 'happy', blink: B(3), look: -1, armL: 0.75, bendL: -0.3, rubor: 0.6 }, L);
    } else if (t < 37.0) { // não rouba: o filho devolve a fruta ao vizinho
      monte(t, 0.1);
      const devolve = t >= 36.21;
      pessoa('filho', -0.3, 0.2, { e: devolve ? 'happy' : 'neutral', blink: B(4), look: 1, fruta: devolve ? 'd' : 0, armR: devolve ? 1.25 : 0.2, bendR: devolve ? 0.15 : 0.12 }, L, 0, 0.62);
      pessoa('vizinho', 0.42, 0, { e: devolve ? 'surprised' : 'neutral', blink: B(5), look: -1, armL: devolve ? 0.95 : 0.2, bendL: devolve ? 0.3 : 0.12 }, L);
    } else { // não mente: aperto de mão sincero, olho no olho
      monte(t, 0.1);
      const aperta = t >= 37.11;
      pessoa('pai', -0.44, 0, { e: aperta ? 'happy' : 'neutral', blink: B(2), look: 1, armR: aperta ? 0.75 : 0.2, bendR: aperta ? -0.3 + Math.sin(t * 12) * 0.08 : 0.12 }, L);
      pessoa('vizinho', 0.44, 0, { e: aperta ? 'happy' : 'neutral', blink: B(5), look: -1, armL: aperta ? 0.75 : 0.2, bendL: aperta ? -0.3 + Math.sin(t * 12) * 0.08 : 0.12 }, L);
    }
  } else if (t < 44.53) {
    // ——— 10 · o povo fica com medo de verdade ———
    flash = monte(t, 1, [41.85], null) * 0.5;
    const pos = [[-1.0, 0.4], [-0.33, 0.5], [0.33, 0.45], [1.0, 0.4], [-1.2, -0.6], [-0.4, -0.55], [0.4, -0.6], [1.2, -0.6], [-0.75, -1.6], [0.05, -1.65], [0.8, -1.6]];
    const medo = t >= 41.91;
    pos.forEach(([x, z], i) => { const o = povo[(i + 3) % 14], sh = medo ? (1 - Math.abs(x) * 0.12) : 1; figurante(o, x * (medo ? 0.9 : 1), z, medo ? o.tx.medo : o.tx.cansado, L); });
  } else if (t < 47.07) {
    // ——— 11 · presença que dava para sentir na pele ———
    const k = ease(t, 44.6, 45.8), Lq = mixc(L, '#ffd890', 0.35 * k);
    luzFogo.color.set('#ffd090'); luzFogo.position.set(0, 3.2, 2.0); luzFogo.intensity = 5 * k;
    pessoa('pai', -0.55, 0, { e: t > 45.82 ? 'focus' : 'surprised', blink: t > 45.82 || B(2), look: 0, brilho: 0.7 * k, lean: t > 45.82 ? 4 : 0, ...(t > 45.82 ? ORA : {}) }, Lq);
    pessoa('mae', 0.55, -0.05, { e: t > 45.82 ? 'focus' : 'surprised', blink: t > 45.82 || B(3), look: 0, brilho: 0.7 * k, lean: t > 45.82 ? -4 : 0, ...(t > 45.82 ? ORA : {}) }, Lq);
    pessoa('filho', 0.0, 0.25, { e: 'surprised', blink: B(4), look: 0, brilho: 0.7 * k, ...(t > 45.82 ? ORA : { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 }) }, Lq, 0, 0.62);
    faiscas.forEach((f, i) => { if (t < 44.8) return; const kk = ((t - 44.8) * 0.35 + rnd(i)) % 1; f.visible = true; f.position.set((rnd(i * 3) - 0.5) * 2.0, 2.25 + kk * 1.1, -0.6 + rnd(i * 7) * 0.5); f.rotation.set(t * 3 + i, t * 2, 0); f.scale.setScalar(1 - kk * 0.6); });
  } else if (t < 50.06) {
    // ——— 12 · Moisés desce com as tábuas nas mãos ———
    const w = andar(t, 47.9, 50.06, TX + 1.6, TX - 0.5, 7);
    pessoa('moises', w.x, 0.3, { e: 'happy', blink: B(1), look: -0.5, walk: w.walk, bob: w.bob, ...FRENTE, tabuas: 'frente', tabuasLuz: luzTodas(0.45), lean: -3 }, L, py(w.x) - 0.02);
  } else if (t < 54.54) {
    // ——— 13 · ergue as tábuas diante do povo cansado ———
    monte(t, 0.2);
    const alivio = t >= 53.48;
    pessoa('moises', 0, 1.5, { e: talk(t, 50.2, 51.3) ? 'talk' : 'happy', blink: B(1), look: 0, ...(t < 52.17 ? { armL: 0.2, bendL: 0.12, armR: 2.4, bendR: 0.3, tabuas: 'alto' } : { ...FRENTE, tabuas: 'frente' }), tabuasLuz: luzTodas(0.6) }, L);
    const pos = [[-1.15, 0.1], [1.15, 0.15], [-1.55, -0.8], [1.55, -0.8], [-0.75, -0.9], [0.75, -0.95], [-1.1, -2.0], [-0.35, -2.1], [0.4, -2.05], [1.15, -2.0]];
    pos.forEach(([x, z], i) => { const o = povo[i]; if ((i === 5 || i === 8 || i === 9) && t < 52.17) return; figurante(o, x, z, alivio ? (i % 3 ? o.tx.alivio : o.tx.calmo) : o.tx.calmo, L); });
  } else if (t < 57.24) {
    // ——— 14 · pensando ———
    monte(t, 0.1);
    pessoa('moises', 0, 0, { e: t > 55.67 ? 'focus' : 'neutral', blink: B(1), look: t > 55.67 ? -0.3 : 0.2, ...FRENTE, tabuas: 'frente', tabuasLuz: luzTodas(0.5) }, L);
  } else if (t < 59.9) {
    // ——— 15 · o trovão ao longe ———
    flash = monte(t, 0.55, [58.76], null) * 0.25;
  } else if (t < 62.11) {
    // ——— 16 · as linhas simples ———
    tabuasTx(luzTodas(0.45 + 0.55 * ease(t, 60.82, 61.4))); tabGrande.quaternion.set(0, 0, 0, 1);
    raiosLuz.forEach((r, i) => r.material.opacity = 0.07 + 0.05 * ease(t, 60.82, 61.4) + 0.02 * Math.sin(t * 1.5 + i));
  } else {
    // ——— 17 · mexem com tudo por dentro ———
    monte(t, 0.1);
    const mexe = t >= 63.01, k = ease(t, 63.73, 64.3);
    pessoa('moises', 0.15, 0.9, { e: 'happy', blink: B(1), look: 0, ...FRENTE, tabuas: 'frente', tabuasLuz: luzTodas(0.6 + 0.4 * k), brilho: 0.5 * k }, L);
    pessoa('pai', -1.05, 0.35, { e: 'happy', blink: B(2), look: 1, ...(mexe ? PEITO : {}), brilho: 0.6 * k }, L);
    pessoa('mae', 1.05, 0.3, { e: 'happy', blink: B(3), look: -1, ...(mexe ? PEITO : {}), brilho: 0.6 * k }, L);
    pessoa('filho', -0.62, 1.1, { e: 'happy', blink: B(4), look: 1, ...(mexe ? PEITO : {}) }, L, 0, 0.62);
    const pos = [[-1.5, -0.7], [-0.6, -0.8], [0.6, -0.85], [1.5, -0.7], [-1.0, -1.8], [0, -1.9], [1.0, -1.8]];
    pos.forEach(([x, z], i) => { const o = povo[i + 4]; figurante(o, x, z, mexe ? (k > 0.5 ? o.tx.peito : o.tx.peito) : o.tx.calmo, L); });
  }
  for (const c of Object.values(cards)) if (c.m.visible) encara(c.m);
  // clarão do raio (curto) e escurecer no fim
  veu.material.color.set(t > 64 ? '#000000' : '#ffffff');
  veu.material.opacity = t > 64 ? ease(t, 64.5, 65.1) : flash * 0.55;
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
