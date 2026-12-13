// 045 · A conversão de Zaqueu (Lucas 19.1-10) — estilo Cartoon 3D. Sem texto, letras ou números (as moedas são discos lisos).
// Linha do tempo = narração (042_conversao-zaqueu.mp3, 64,56 s; a última palavra termina em 64,64 s).
// Base: 031-domingo-ramos (rua com multidão, terraço, palmeiras), 030-traicao-judas (bolsinha, moedas, mesa), 042-mago-simao (helpers, corre, fala).
// Lugares (longe uns dos outros): a rua de Jericó com o sicômoro (x = 0), a banca de impostos junto à porta da cidade (x = -200),
// a casa de Zaqueu (x = 200). Zaqueu é baixinho: cartão com escala 0,75 e rosto de adulto (barba curta).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 64.9;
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
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const esfera = (r, ws = 18, hs = 12) => new THREE.SphereGeometry(r, ws, hs);
const cil = (r0, r1, h, n = 12) => new THREE.CylinderGeometry(r0, r1, h, n);

// ——— céu (segue a câmera) e nuvens ———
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
const nuvMat = new THREE.MeshToonMaterial({ color: '#ffffff', gradientMap: grad3, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
for (let i = 0; i < 24; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [-200, 0, 200][i % 3];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  const lado = i % 2 ? 1 : -1;   // nuvens dos dois lados (a rua também é filmada de costas)
  g.position.set(base + ((i / 3 | 0) - 3.5) * 22 + rnd(i) * 10, 40 + rnd(i * 7) * 14, lado * (120 + rnd(i * 3) * 40));
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const terraTx = () => { const t = textura('#e0c898', g => { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,235,200' : '140,110,70'},${.1 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 10, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 1); t.repeat.set(30, 1); return t; };
const pedraTx = r => textura('#d8c8a8', g => { g.strokeStyle = 'rgba(120,95,70,.45)'; g.lineWidth = 5; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); for (let c = 0; c < 5; c++) { const x = c * 128 + (i % 2) * 64; g.beginPath(); g.moveTo(x, i * 64); g.lineTo(x, i * 64 + 64); g.stroke(); } } }, r);
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03);
}
function palmeira(x, z, h, pai = scene) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(pai, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(pai, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
const arco = (w, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, Math.PI, 0, true); s.lineTo(w / 2, 0); s.closePath(); return s; };
function colinas(cx, zc, cores) { for (let i = 0; i < 7; i++) { const x = -70 + i * 24, r = 14 + rnd(i * 4 + cx) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(cores[i % 3])), cx + x, -r * 0.55, zc - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); } }

// ——— RUA DE JERICÓ (x = 0): estrada ao longo de x, terraço baixo atrás (fileira de trás), casas dos dois lados, palmeiras e o sicômoro ———
const TZ = -2.8, TH = 0.45;          // terraço: centro em z = TZ (face da frente em z = -2.3), altura TH
const FX = 4.5, FZ = -1.4;           // o sicômoro (tronco)
const ZZ = FZ + 0.45, HB = 2.0;      // plano do cartão de Zaqueu junto ao tronco e a altura dos pés no galho
const JS = [FX - 1.4, 0.5];          // onde Jesus para, embaixo da árvore
const xJ = t => -6.6 + 0.45 * t;     // Jesus andando pela rua (planos 1, 2 e 5)
const PALM_RUA = new THREE.Group(); scene.add(PALM_RUA);
{
  add(scene, new THREE.Mesh(box(200, 0.06, 160), toon('#ffffff', { map: chaoTx('#d2bc8c', 40) })), 0, 0, -10, 0);
  add(scene, new THREE.Mesh(box(100, 0.07, 2.6), toon('#ffffff', { map: terraTx() })), -20, 0.005, 0, 0);
  add(scene, new THREE.Mesh(box(16.3, TH, 1.0), toon('#ffffff', { map: pedraTx(4) })), -5.85, TH / 2, TZ, 0.03);
  for (const [x, z, w, h, c] of [[-13, -6.5, 4, 3.4, '#efe4cc'], [-8.6, -6.2, 4.2, 3.0, '#e6dcc4'], [-4.2, -6.8, 4, 3.8, '#f2e8d4'], [0.2, -6.3, 4.4, 3.2, '#efe4cc'], [8.8, -6.6, 4, 3.6, '#e6dcc4'], [-10.8, -10, 4.4, 4.4, '#f2e8d4'], [-2, -10.4, 4, 4.6, '#e6dcc4'], [6, -10.6, 4.4, 4.0, '#efe4cc']]) casa(x, z, w, h, w * 0.8, c);
  // do outro lado da rua (aparecem quando a câmera filma o povo de costas)
  for (const [x, z, w, h, c] of [[-46, 6.4, 4, 3.4, '#efe4cc'], [-41.6, 6.8, 4.2, 3.8, '#e6dcc4'], [-37.4, 6.3, 4, 3.0, '#f2e8d4'], [-33, 6.6, 4.2, 3.6, '#efe4cc'], [-44, 10.5, 4.4, 4.6, '#f2e8d4'], [-39.6, 10.8, 4, 4.2, '#e6dcc4']]) casa(x, z, w, h, w * 0.8, c);
  for (const x of [-45, -40.2, -36.4, -32.2]) palmeira(x, 4.8, 4.0 + rnd(x) * 0.8);
  for (const x of [-12.2, -9.4, -6.8, -3.6, -0.6]) palmeira(x, -4.4, 4.2 + rnd(x) * 0.8, PALM_RUA);
  palmeira(9.6, -4.6, 4.6); palmeira(12.4, -3.8, 4.0);
  for (const x of [-11, -7.8, -4.8, -2.0, 1.0]) arbusto(x, -3.7, 0.6);
  // a muralha de Jericó ao fundo e os montes
  add(scene, new THREE.Mesh(box(70, 4.5, 2), toon('#ffffff', { map: pedraTx(0.25) })), 0, 2.25, -26, 0.08);
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(box(3, 6.5, 3), toon('#dcc498')), -32 + i * 8, 3.25, -25.6, 0.07);
  colinas(0, -55, ['#c8a478', '#bc986c', '#d0ae80']);
}
// o sicômoro (figueira brava): tronco grosso e curto, um galho baixo e horizontal para a esquerda, copa larga e baixa atrás
const ARV = new THREE.Group(); scene.add(ARV);
{
  const casca = toon('#9a8a66'), casca2 = toon('#8a7a58');
  add(ARV, new THREE.Mesh(cil(0.3, 0.38, 2.2, 14), casca), FX, 1.1, FZ, 0.03);
  for (const [dx, a, h] of [[-0.25, 0.45, 1.7], [0.28, -0.4, 1.8], [0.0, 0.05, 1.6]]) { const m = add(ARV, new THREE.Mesh(cil(0.1, 0.22, h, 10), casca2), FX + dx + Math.sin(-a) * h * 0.45, 2.1 + Math.cos(a) * h * 0.45, FZ - 0.15, 0.025); m.rotation.z = a;
    add(ARV, new THREE.Mesh(esfera(0.42, 12, 10), toon('#6f9f48')), FX + dx + Math.sin(-a) * h * 0.95, 2.1 + Math.cos(a) * h * 0.95, FZ - 0.15, 0.03).scale.set(1.15, 0.8, 1); }   // a ponta de cada galho some dentro de um tufo
  // o galho do Zaqueu (atrás do cartão): curva suave que afina de 0,13 até 0,05, em segmentos com juntas redondas, e um tufo de folhas na ponta
  const PG = [[FX + 0.05, 1.95, 0.13], [FX - 0.7, 1.95, 0.115], [FX - 1.3, 1.99, 0.09], [FX - 1.75, 2.07, 0.07], [FX - 2.1, 2.18, 0.05]];
  for (let i = 0; i < PG.length - 1; i++) { const [x0, y0, r0] = PG[i], [x1, y1, r1] = PG[i + 1], a = V3(x0, y0, FZ + 0.3), b = V3(x1, y1, FZ + 0.3), d = b.clone().sub(a);
    const m = add(ARV, new THREE.Mesh(cil(r1, r0, d.length(), 10), casca), (x0 + x1) / 2, (y0 + y1) / 2, FZ + 0.3, 0.02); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize());
    if (i) add(ARV, new THREE.Mesh(esfera(r0, 10, 8), casca), x0, y0, FZ + 0.3, 0); }
  add(ARV, new THREE.Mesh(esfera(0.3, 12, 10), toon('#5f8f3e')), FX - 2.2, 2.3, FZ + 0.25, 0.03).scale.set(1.2, 0.8, 1);
  add(ARV, new THREE.Mesh(esfera(0.16, 10, 8), casca), FX + 0.22, 1.9, FZ + 0.2, 0.02);
  const folha = [toon('#5f8f3e'), toon('#6f9f48'), toon('#4f7f36')];
  for (const [dx, y, dz, r, c] of [[-1.5, 3.55, -0.75, 0.95, 0], [-0.35, 4.25, -0.9, 1.15, 1], [0.95, 3.7, -0.7, 1.0, 2], [0.2, 3.3, -1.3, 1.05, 0], [-0.85, 4.75, -1.1, 0.9, 2], [1.6, 3.05, -0.55, 0.7, 1], [-2.25, 2.85, -0.55, 0.62, 1], [1.2, 4.5, -1.2, 0.85, 0]])
    add(ARV, new THREE.Mesh(esfera(r, 16, 12), folha[c]), FX + dx, y, FZ + dz, 0.035).scale.set(1.15, 0.78, 1);
  // os frutinhos (figos) na copa
  for (let i = 0; i < 14; i++) add(ARV, new THREE.Mesh(esfera(0.06, 8, 6), toon('#c86a5a')), FX - 1.8 + rnd(i) * 3.6, 3.0 + rnd(i * 3) * 1.4, FZ + 0.05 + rnd(i * 5) * 0.1, 0.01);
}

// ——— BANCA DOS IMPOSTOS (x = -200): a porta da cidade em arco atrás, toldo listrado, mesa baixa com pilhas de moedas ———
const B = -200, MESA = { x: B, z: 0.5, y: 0.54 };
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#d6bd84', 40) })), B, 0, -20, 0);
  const sh = new THREE.Shape(); sh.moveTo(-14, 0); sh.lineTo(14, 0); sh.lineTo(14, 5.2); sh.lineTo(-14, 5.2); sh.closePath();
  sh.holes.push(new THREE.Path(arco(2.6, 3.6).getPoints(30).map(p => new THREE.Vector2(p.x + 2.6, p.y))));
  add(scene, new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: false }), toon('#ffffff', { map: pedraTx(0.25) })), B, 0, -4.2, 0);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(2.6, 6.8, 2.0), toon('#dcc498', { map: pedraTx(1) })), B + 2.6 + s * 2.4, 3.4, -3.6, 0.05);
  palmeira(B + 2.2, -9, 4.2); palmeira(B + 4.0, -11, 4.6);
  for (const [x, z, w, h, c] of [[-6.2, -1.6, 3.4, 3.0, '#efe4cc'], [6.8, -1.4, 3.6, 3.2, '#e6dcc4']]) casa(B + x, z, w, h, w * 0.8, c);
  // o toldo listrado da banca, em dois postes
  const listra = (() => { const c = canvas(128, 128), g = c.getContext('2d'); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f2e6c8' : '#c0402a'; g.fillRect(i * 16, 0, 16, 128); } return tex(c); })();
  const toldo = add(scene, new THREE.Mesh(box(4.3, 0.06, 1.9), toon('#ffffff', { map: listra })), B, 2.45, -0.2, 0.02); toldo.rotation.x = 0.12;
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(cil(0.05, 0.06, 2.45, 8), toon('#7a5232')), B + s * 2.05, 1.22, 0.65, 0.015);
  // a mesa baixa da banca (tampo a 0,54 m)
  add(scene, new THREE.Mesh(box(1.7, 0.08, 0.6), toon('#a8784a')), MESA.x, MESA.y - 0.04, MESA.z, 0.02);
  for (const [dx, dz] of [[-0.75, -0.22], [0.75, -0.22], [-0.75, 0.22], [0.75, 0.22]]) add(scene, new THREE.Mesh(box(0.08, MESA.y - 0.08, 0.08), toon('#7a5232')), MESA.x + dx, (MESA.y - 0.08) / 2, MESA.z + dz, 0.012);
  add(scene, new THREE.Mesh(box(1.6, 0.04, 0.04), toon('#7a5232')), MESA.x, 0.16, MESA.z + 0.22, 0.01);
  // um baú de moedas no chão, atrás, ao lado
  add(scene, new THREE.Mesh(box(0.6, 0.4, 0.4), toon('#8a5a2a')), B - 1.25, 0.2, -0.9, 0.02);
  add(scene, new THREE.Mesh(box(0.64, 0.06, 0.44), toon('#f2c230')), B - 1.25, 0.42, -0.9, 0.015);
  colinas(B, -50, ['#c8a478', '#bc986c', '#d0ae80']);
}

// ——— A CASA DE ZAQUEU (x = 200): fachada de pedra com porta de madeira que abre para dentro, luz quente lá de dentro, pátio com mesa ———
const CX = 200, CZ = -1.25;   // face da fachada
const PORTA = new THREE.Group(); scene.add(PORTA);
const dentroMat = new THREE.MeshBasicMaterial({ color: '#3a2414' });
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: textura('#e0caa0', g => { g.strokeStyle = 'rgba(130,100,70,.4)'; g.lineWidth = 4; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); g.beginPath(); g.moveTo(i * 64 + (i % 2) * 30, 0); g.lineTo(i * 64 + (i % 2) * 30, 512); g.stroke(); } }, 30) })), CX, 0, -20, 0);
  // fachada com o vão da porta (forma extrudada com buraco) e o lado de dentro escuro (que esquenta quando a porta abre)
  const sh = new THREE.Shape(); sh.moveTo(-4.5, 0); sh.lineTo(4.5, 0); sh.lineTo(4.5, 3.6); sh.lineTo(-4.5, 3.6); sh.closePath();
  sh.holes.push(new THREE.Path(arco(1.2, 2.2).getPoints(30)));
  for (const wx of [-2.6, 2.6]) { const j = new THREE.Path(); j.moveTo(wx - 0.4, 1.4); j.lineTo(wx + 0.4, 1.4); j.lineTo(wx + 0.4, 2.2); j.lineTo(wx - 0.4, 2.2); j.closePath(); sh.holes.push(j); }
  add(scene, new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.4, bevelEnabled: false }), toon('#ffffff', { map: pedraTx(0.4) })), CX, 0, CZ - 0.4, 0);
  add(scene, new THREE.Mesh(box(9.4, 0.25, 0.7), toon('#b8925a')), CX, 3.7, CZ - 0.2, 0.03);
  const fundo = new THREE.Mesh(new THREE.PlaneGeometry(9, 3.6), dentroMat); fundo.position.set(CX, 1.8, CZ - 1.4); scene.add(fundo);
  add(scene, new THREE.Mesh(box(9, 3.6, 0.1), toon('#c8b088')), CX, 1.8, CZ - 1.5, 0);
  // moldura da porta
  const mold = new THREE.Shape(); mold.moveTo(-0.78, 0); mold.lineTo(-0.78, 2.2 - 0.6); mold.absarc(0, 2.2 - 0.6, 0.78, Math.PI, 0, true); mold.lineTo(0.78, 0); mold.closePath();
  mold.holes.push(new THREE.Path(arco(1.2, 2.2).getPoints(30)));
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(mold), toon('#a88a60')), CX, 0, CZ + 0.01, 0);
  // a porta: dobradiça à esquerda; gira para dentro
  const tabua = textura('#8a5a2e', g => { g.strokeStyle = 'rgba(50,30,15,.6)'; g.lineWidth = 6; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(i * 102, 0); g.lineTo(i * 102, 512); g.stroke(); } }, 1);
  const pg = new THREE.ExtrudeGeometry(arco(1.16, 2.16), { depth: 0.06, bevelEnabled: false }); pg.translate(0.58, 0, -0.03);
  const p = add(PORTA, new THREE.Mesh(pg, toon('#ffffff', { map: tabua })), 0, 0, 0, 0.015);
  add(p, new THREE.Mesh(esfera(0.04, 8, 6), toon('#f2c230')), 1.0, 1.05, 0.05, 0.01);
  PORTA.position.set(CX - 0.58, 0, CZ - 0.2);
  // vasos e uma palmeira no pátio
  palmeira(CX - 4.0, CZ - 0.2, 3.8); palmeira(CX + 4.4, CZ - 0.6, 4.2);
  for (const [x, c] of [[-1.75, '#c8683a'], [1.75, '#b85a30']]) { const j = add(scene, new THREE.Mesh(esfera(0.24, 14, 10), toon(c)), CX + x, 0.3, CZ + 0.35, 0.02); j.scale.y = 1.3; }
  // a mesa do pátio (à direita), com pães, frutas e jarros
  add(scene, new THREE.Mesh(box(2.2, 0.08, 0.8), toon('#a8784a')), CX + 2.3, 0.7, CZ + 0.75, 0.02);
  for (const [dx, dz] of [[-1.0, -0.32], [1.0, -0.32], [-1.0, 0.32], [1.0, 0.32]]) add(scene, new THREE.Mesh(box(0.08, 0.66, 0.08), toon('#7a5232')), CX + 2.5 + dx, 0.33, CZ + 1.05 + dz, 0.012);
  for (let i = 0; i < 5; i++) { const pa = add(scene, new THREE.Mesh(esfera(0.11, 12, 8), toon('#d8a058')), CX + 1.7 + i * 0.4, 0.8, CZ + 1.0 + (i % 2) * 0.15, 0.012); pa.scale.y = 0.6; }
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(esfera(0.06, 8, 6), toon(['#8a3a8a', '#e8a030', '#c0402a'][i % 3])), CX + 1.9 + i * 0.25, 0.79, CZ + 0.8, 0.01);
  for (const dx of [-0.6, 0.9]) add(scene, new THREE.Mesh(cil(0.07, 0.09, 0.26, 10), toon('#c8683a')), CX + 2.5 + dx, 0.87, CZ + 1.25, 0.012);
  for (const [x, z, w, h, c] of [[-8, -3.5, 4, 4.4, '#e6dcc4'], [8.5, -3.2, 4.2, 4.8, '#f2e8d4']]) casa(CX + x, z, w, h, w * 0.8, c);
  colinas(CX, -45, ['#c8a478', '#bc986c', '#d0ae80']);
}

// ——— moedas 3D (discos lisos, sem números) ———
const ouroMat = toon('#f2c230', { emissive: new THREE.Color('#6a4a00'), emissiveIntensity: 0.25 });
const COINS = Array.from({ length: 90 }, () => { const m = new THREE.Mesh(cil(0.045, 0.045, 0.014, 18), ouroMat); scene.add(m); contorno(m, 0.006); return m; });
let _mi = 0;
function moeda(p, rx = 0, rz = 0, s = 1) { const m = COINS[_mi++]; if (!m) return; m.visible = true; m.position.copy(p); m.rotation.set(rx, 0, rz); m.scale.setScalar(s); }
function pilha(x, y, z, n) { for (let i = 0; i < n; i++) moeda(V3(x + (i % 2 ? 0.004 : -0.004), y + 0.008 + i * 0.016, z)); }
// as pilhas da banca: [dx, dz, quantas]; as cinco da direita são "a metade" que vai para os pobres
const PILHAS = [[-0.62, 0.02, 5], [-0.48, -0.08, 4], [-0.35, 0.04, 6], [-0.22, -0.06, 4], [-0.1, 0.05, 5], [0.1, -0.05, 5], [0.22, 0.05, 4], [0.35, -0.06, 6], [0.48, 0.04, 4], [0.6, -0.04, 5]];
function banca(t, desl = () => 0) {
  PILHAS.forEach(([dx, dz, n], i) => { const d = desl(i); if (d === null) return; pilha(MESA.x + dx + d, MESA.y, MESA.z + dz, n); });
}

// ——— brilho suave (luz quente) ———
const GLOWS = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(brilhoCv(255, 214, 140)), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  joao: { pele: '#e2b98f', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  // Zaqueu: baixinho (escala 0,75), adulto de barba curta, rico: manto roxo com barra e faixa douradas, turbante branco com joia de ouro
  zaqueu: { pele: '#d9a87e', manto: '#7a3a8a', barra: '#f2c230', faixa: '#f2c230', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', barbaCurta: true, turbante: '#f6efe0', turbante2: '#e0a820' },
  aj1: { pele: '#c99a72', manto: '#6a5a4a', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#8a6a44', turbante2: '#5a4430' },
  aj2: { pele: '#d0a078', manto: '#5a6a5a', faixa: '#c8a060', cabelo: '#1e1612', estilo: 'curto', barba: '#3a2a20', turbante: '#7a6a52', turbante2: '#4a3a2a' },
  lesado: { pele: '#c99a72', manto: '#4a7a9a', faixa: '#2a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#b8b4ac' },        // o homem que Zaqueu tinha roubado
  fariseu: { pele: '#d9a87e', manto: '#3a4a8a', barra: '#e8e0c8', faixa: '#e8c060', cabelo: '#8a8680', estilo: 'curto', barba: '#c8c4bc', turbante: '#f2ecdc', turbante2: '#3a4a8a', turbanteAlto: true },
  pobre1: { pele: '#c99a72', manto: '#9a8a70', cabelo: '#4a3a2a', estilo: 'longo', capuz: '#7a6a58', cilios: true, saco: true },
  pobre2: { pele: '#d0a078', manto: '#a89070', cabelo: '#2a1d16', estilo: 'curto', saco: true },
  povo1: { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo2: { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  povo3: { pele: '#b98a62', manto: '#3a8ad0', faixa: '#f2c230', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  povo4: { pele: '#e2b98f', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  povo5: { pele: '#d0a07a', manto: '#3a7a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#8a5a8a', cilios: true },
  povo6: { pele: '#c99a72', manto: '#9a4a4a', faixa: '#3a2a20', cabelo: '#2a1d16', estilo: 'careca', barba: '#6a5a4a' },
  povo7: { pele: '#7a5038', manto: '#c8a878', faixa: '#c0402a', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  povo8: { pele: '#d0a07a', manto: '#5a8a5a', barra: '#f2e6c8', faixa: '#2a5a3a', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b040', cilios: true },
  povo9: { pele: '#e2b98f', manto: '#c0603a', barra: '#f2e6c8', faixa: '#7a3a22', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#e8d8b0', cilios: true },
  povo10: { pele: '#c99a72', manto: '#8a5a8a', faixa: '#e6d3b0', cabelo: '#e8e4dc', estilo: 'curto', barba: '#e8e4dc', turbante: '#3a6ab0', turbante2: '#e8e4dc' },
  povo11: { pele: '#e8c09a', manto: '#7ab86a', barra: '#f2e6c8', cabelo: '#6b4a30', estilo: 'curto' },
  povo12: { pele: '#a87a52', manto: '#e8a030', barra: '#c0402a', cabelo: '#1e1612', estilo: 'longo', capuz: '#2a6ab0', cilios: true },
  kid1: { pele: '#e2b98f', manto: '#f2c230', faixa: '#c0402a', cabelo: '#4a2c1a', estilo: 'curto' },
  kid2: { pele: '#c99a72', manto: '#e86e8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
};
const NOMEADOS = ['jesus', 'zaqueu'];
const HD = { jesus: 2.0, zaqueu: 2.3, lesado: 1.6, fariseu: 1.6, pobre1: 1.5, pedro: 1.4, joao: 1.4 };
const ESCALA = { zaqueu: 0.75, pobre2: 0.62, kid1: 0.62, kid2: 0.62 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.15, c = canvas(800 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
function pessoa(k, x, z, p, luzc, y = 0) {
  _pose[k] = { e: p.e, aj: p.ajoelhado === true ? 1 : (+p.ajoelhado || 0), sd: p.sentado ? 1 : 0 };
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(ESCALA[k] || 1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc);
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESCALA[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
// ponto do desenho que gira junto com o lean (pivô no pé, 300,975) — para contatos em cartões inclinados
const giraLean = (u, v, lean) => { const a = lean * Math.PI / 180, dx = u - 300, dy = v - 975; return [300 + dx * Math.cos(a) - dy * Math.sin(a), 975 + dx * Math.sin(a) + dy * Math.cos(a)]; };
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
// correr: braços em oposição (±0,8), cotovelo dobrado, tronco inclinado (dir = 1 para a direita)
const corre = (t, ph = 0, dir = 1) => { const s = Math.sin(t * 13 + ph); return { walk: t * 13 + ph, bob: -Math.abs(s) * 0.03, lean: 12 * dir, armL: 0.9 + 0.8 * s, bendL: -1.1, armR: 0.9 - 0.8 * s, bendR: -1.1 }; };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const misturaPose = (A, Bp, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), Bp[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); return o; };
const PEITO = { armL: 0.3, bendL: -0.3, ...ik(1, 318, 560) };
const PEITO2 = { ...ik(-1, 282, 560), ...ik(1, 318, 560) };
const APONTA_D = { armL: 0.3, bendL: -0.3, armR: 1.45, bendR: -0.08 };
const APONTA_E = { armR: 0.3, bendR: -0.3, armL: 1.45, bendL: -0.08 };
const NAO = { armL: 0.3, bendL: -0.3, ...ik(1, 470, 560) };                 // "não": a palma à frente do peito, nunca acima do ombro
const CINTURA = { ...ik(-1, 196, 640), ...ik(1, 404, 640) };                // mãos na cintura (dono da banca)
const ESPANTO = { ...ik(-1, 150, 470), ...ik(1, 450, 470) };                 // mãos abertas à altura do ombro, longe da cabeça
const ALTO = { ...ik(-1, 175, 430), ...ik(1, 425, 430) };
// fala: os dois estados têm SEMPRE os mesmos olhos e sobrancelhas (falaFeliz↔alegre, falaFirme↔firme, falaCalmo↔calmo)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const nega = (t, a, b, amp = 14) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
const pula = (t, a, f = 6, amp = 0.1, s = 0) => t > a ? Math.abs(Math.sin((t - a) * f + s)) * amp * ease(t, a, a + 0.2) : 0;
const Bk = (t, s) => blinkAt(t, s);
// subir/descer o tronco: altura que avança em 4 "puxadas" (sempre monótona) e as mãos alternando no tronco
const subida = k => { k = clamp(k); return k - Math.sin(2 * Math.PI * 4 * k) / (2 * Math.PI * 4); };
const escala = (k, n = 4) => { const s = Math.sin(2 * Math.PI * n * k); return { ...ik(-1, 118, 420 - 80 * s), ...ik(1, 482, 420 + 80 * s), walk: 2 * Math.PI * n * k, bob: 0 }; };

// ——— câmera e ambiente ———
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }
const AMB = {
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  ouro: { top: '#4a72c8', hor: '#ffd49a', hs: '#fff0d8', hg: '#8a6a48', hi: 2.3, kc: '#ffd8a0', ki: 2.0, luz: '#fff2e0', fog: '#f0d0a8', nuv: '#fff0dc' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}

// ——— a multidão da rua (relativa a um centro X): fileira de trás no terraço, fileira do meio atrás da estrada ———
const TERR = ['povo6', 'povo10', 'povo12', 'povo11', 'povo7'];
// o povo parado junto da árvore (planos 9 e 12): [quem, x, z, altura do chão]
const POVO9 = [['povo3', FX - 3.05, -1.05, 0], ['povo2', FX - 2.25, -1.3, 0], ['povo8', FX - 1.35, -1.25, 0], ['povo1', FX - 0.2, -0.3, 0], ['povo4', FX + 0.4, -0.4, 0], ['povo6', FX - 3.2, TZ + 0.05, TH], ['povo10', FX - 2.45, TZ + 0.05, TH]];
const MEIO = ['povo3', 'povo2', 'povo1', 'povo8', 'povo4'];

// ——— conferência (AUDIT, adaptada de 047-diaconos): pessoas nomeadas no plano (_foco), inteiras, sem bloqueio e com altura mínima (_alt) ———
let _foco = [], _alt = {};
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
function auditoria() {
  const res = { plano: _plano, foco: [], alt: _alt };
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position, po = _pose[k] || { aj: 0, sd: 0 };
    const topo = (1.8 - 0.42 * po.aj - 0.3 * po.sd) * s + (ELENCO[k].turbante ? 0.1 * s : 0), rosto = (1.45 - 0.42 * po.aj - 0.3 * po.sd) * s;
    // largura: o cartão inteiro (±0,8·s), como pede a regra da meia-largura
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.8 * s * ax, P.y + h, P.z + sd * 0.8 * s * az)[0]));
    const yTopo = proj(P.x, P.y + topo, P.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(P.x, P.y + rosto, P.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    for (const [o, oc] of vis) { if (o === k) continue; const om = oc.m, d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), opo = _pose[o] || { aj: 0, sd: 0 }, oQ = om.position;
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oQ.x, oQ.y + (1.8 - 0.42 * opo.aj - 0.3 * opo.sd) * os, oQ.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, min: _alt[k] || 0, xmin: +Math.min(...xs).toFixed(3), xmax: +Math.max(...xs).toFixed(3), alt: +((yTopo - yPe) / 2).toFixed(3), bloq });
  }
  return res;
}

// o elenco da árvore: o povo parado e os discípulos; quem ficaria cortado pela borda do quadro não entra
function dentro(x, z, y = 0, s = 1) { for (const d of [-0.42, 0.42]) { const p = V3(x + d * s, y + 0.9 * s, z).project(cam); if (p.x < -0.99 || p.x > 0.99 || p.z > 1) return false; } return true; }
function elencoArvore(t, L, f = () => ({})) {
  POVO9.forEach(([kk, xx, z, y], i) => { if (f(kk, i) !== null && dentro(xx, z, y)) pessoa(kk, xx, z, { e: 'alegre', blink: Bk(t, i + 5), look: 0.4, ...(i % 2 ? ESPANTO : SOLTO), ...f(kk, i) }, L, y); });
  for (const [kk, dx, z] of [['pedro', -0.85, -0.45], ['joao', 0.75, -0.3]]) if (f(kk, 9) !== null && dentro(JS[0] + dx, z)) pessoa(kk, JS[0] + dx, z, { e: 'alegre', blink: Bk(t, kk.length), look: dx < 0 ? 0.5 : -0.3, ...SOLTO, ...f(kk, 9) }, L);
}

// ——— render ———
let _plano = '';
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  _foco = []; _alt = {};
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.scale.setScalar(1); }
  GLOWS.forEach(m => m.visible = false); _gi = 0; COINS.forEach(m => { m.visible = false; m.scale.setScalar(1); }); _mi = 0;
  PORTA.rotation.y = 0; dentroMat.color.set('#3a2414'); PALM_RUA.visible = true;
  const L = t < 52.5 ? ambiente(AMB.dia) : ambiente(AMB.dia, AMB.ouro, ease(t, 52.5, 60.0));

  if (t < 2.2) {
    // ——— 1 · "Jesus tava atravessando Jericó": a rua de Jericó, palmeiras e casas; Jesus anda com Pedro e João (câmera quase fixa) ———
    _plano = '1'; _foco = ['jesus']; _alt = {};
    camMove(t, 0, 2.2, [-6.1, 2.4, 10.6], [-6.1, 2.3, 10.0], [-6.1, 1.5, -1], [-6.1, 1.45, -1]);
    const x = xJ(t);
    pessoa('jesus', x, 0.3, { e: 'alegre', blink: Bk(t, 1), look: 0.4, ...SOLTO, ...passo(t, 6) }, L);
    pessoa('pedro', x - 0.7, -0.6, { e: 'happy', blink: Bk(t, 2), look: 0.5, ...SOLTO, ...passo(t, 6, 1) }, L);
    pessoa('joao', x + 0.75, -0.5, { e: 'alegre', blink: Bk(t, 3), look: 0.3, ...SOLTO, ...passo(t, 6, 2) }, L);
  } else if (t < 6.2) {
    // ——— 2 · "a cidade virou um caos, todo mundo espremido pra ver de perto": o povo cerca Jesus; em "espremido" todos se apertam para perto dele ———
    _plano = '2'; _foco = ['jesus']; _alt = {};
    const X = -4.7;
    camAt([X, 4.4, 12.6], [X, 1.25, -1]);
    const x = xJ(t), ap = ease(t, 4.3, 5.0), vem = ease(t, 2.2, 3.2);
    pessoa('jesus', x, 0.3, { e: 'alegre', blink: Bk(t, 1), look: 0.2, ...SOLTO, ...passo(t, 6) }, L);
    pessoa('pedro', x - 0.75, -0.55, { e: 'surprised', blink: false, look: 0.5, ...SOLTO, ...passo(t, 6, 1) }, L);
    pessoa('joao', x + 0.8, -0.5, { e: 'surprised', blink: false, look: -0.4, ...SOLTO, ...passo(t, 6, 2) }, L);
    TERR.forEach((k, i) => { const dx = (i - 2) * 1.0, xx = X + dx * (1 - 0.18 * ap);
      pessoa(k, xx, TZ + 0.05, { e: i % 2 ? 'surprised' : 'alegre', blink: false, look: clamp((x - xx) * 0.5, -1, 1), ...(i % 2 ? ALTO : ESPANTO), lean: clamp((x - xx) * 4, -8, 8) * ap }, L, TH + pula(t, 2.3 + i * 0.1, 7, 0.06 * (0.4 + ap), i)); });
    MEIO.forEach((k, i) => { const dx = (i - 2) * 1.15, xx = X + dx * (1 - 0.22 * ap), z = lerp(-1.9, -1.45, vem) + 0.35 * ap;
      pessoa(k, xx, z, { e: i % 2 ? 'alegre' : 'surprised', blink: false, look: clamp((x - xx) * 0.6, -1, 1), ...(i % 2 ? ESPANTO : ALTO), lean: clamp((x - xx) * 5, -9, 9) * ap, ...(vem < 1 ? passo(t, 8, i) : {}) }, L, pula(t, 4.5 + i * 0.07, 8, 0.05 * ap, i)); });
    // nas pontas da frente (nunca entre a lente e Jesus): duas crianças pulando
    [['kid1', X - 2.25, 1.3], ['kid2', X + 2.3, 1.25]].forEach(([k, xx, z], i) => pessoa(k, xx + (i ? -0.35 : 0.35) * ap, z, { e: 'alegre', blink: false, look: i ? -0.8 : 0.8, ...ALTO }, L, pula(t, 2.4, 7, 0.1, i)));
  } else if (t < 8.6) {
    // ——— 3 · "e aí tinha o Zaqueu, chefe dos cobradores de imposto": a banca junto à porta da cidade; Zaqueu, baixinho e rico, conta moedas; em "chefe" ele aponta e os dois ajudantes se curvam ———
    _plano = '3'; _foco = ['zaqueu']; _alt = { zaqueu: 0.25 };
    camMove(t, 6.2, 8.6, [B, 1.45, 5.8], [B, 1.42, 5.45], [B, 1.35, -0.2], [B, 1.33, -0.2]);
    banca(t);
    const manda = ease(t, 7.45, 7.8), curva = ease(t, 7.75, 8.15);
    // a mão direita passa uma moeda de uma pilha para outra (conta), até "chefe"
    const fase = (t * 1.6) % 1, a = V3(MESA.x + 0.22, MESA.y + 0.09, MESA.z), b = V3(MESA.x + 0.48, MESA.y + 0.09, MESA.z);
    const pm = a.clone().lerp(b, sm(fase)); pm.y += Math.sin(Math.PI * fase) * 0.08;
    poe('zaqueu', B, -0.05);
    const [u, v] = paraCartao('zaqueu', pm);
    const conta = misturaPose({ armL: 0.3, bendL: -0.3, ...ik(1, u, v) }, APONTA_E, manda);
    pessoa('zaqueu', B, -0.05, { e: t < 7.45 ? 'happy' : 'alegre', blink: false, look: lerp(0.3, -0.8, manda), ...ik(-1, 230, 640), ...conta, bolsaCinto: true }, L);
    if (manda < 0.3) moeda(pm);
    pessoa('aj1', B - 0.85, -0.75, { e: 'neutral', blink: Bk(t, 4), look: 0.6, ...MAOS, lean: 6 * curva, aceno: 10 * curva }, L);
    pessoa('aj2', B + 0.85, -0.75, { e: 'neutral', blink: Bk(t, 5), look: -0.6, ...MAOS, lean: -6 * curva, aceno: 10 * curva }, L);
  } else if (t < 11.3) {
    // ——— 4 · "rico e super malvisto": de outro ângulo, Zaqueu mostra as moedas na palma, satisfeito; dois que passam olham feio, um aponta e o outro balança a cabeça ———
    _plano = '4'; _foco = ['zaqueu']; _alt = { zaqueu: 0.25 };
    camAt([B + 1.6, 1.3, 3.4], [B - 0.2, 1.2, -0.6], 38);
    banca(t);
    pessoa('aj1', B - 0.85, -0.75, { e: t >= 10.4 ? 'disfarca' : 'neutral', blink: Bk(t, 4), look: 0.6, ...MAOS }, L);
    pessoa('aj2', B + 0.2, -1.45, { e: t >= 10.4 ? 'disfarca' : 'neutral', blink: Bk(t, 5), look: -0.6, ...MAOS }, L);
    const mostra = ease(t, 9.0, 9.4);
    pessoa('zaqueu', B, -0.05, { e: t < 10.6 ? 'happy' : 'disfarca', blink: false, look: 0.4, ...misturaPose({ armL: 0.3, bendL: -0.3, ...ik(1, 392, 650) }, { armL: 0.3, bendL: -0.3, ...ik(1, 420, 560) }, mostra), ...(mostra > 0.02 ? { moedas: 'd' } : {}), bolsaCinto: true }, L);
    const anda = 1 - ease(t, 9.6, 10.2), xs = lerp(-0.08, 0, ease(t, 8.6, 10.2));
    pessoa('lesado', B - 0.55 + xs, -2.4, { e: t >= 10.3 ? 'firme' : 'neutral', blink: false, look: 0.8, ...(t >= 10.35 ? misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, armR: 1.35, bendR: -0.45 }, ease(t, 10.35, 10.65)) : SOLTO), ...(anda > 0.02 ? passo(t, 7) : {}) }, L);
    pessoa('povo9', B - 1.15 - xs, -2.0, { e: t >= 10.3 ? 'firme' : 'neutral', blink: false, look: 0.8, ...SOLTO, nega: nega(t, 10.5, 11.3, 10), ...(anda > 0.02 ? passo(t, 7, 1) : {}) }, L);
  } else if (t < 13.7) {
    // ——— 5 · "só que ele queria ver Jesus de qualquer jeito": no meio do povo (todos olhando para a esquerda, para onde Jesus passa),
    //      Zaqueu, na MESMA fileira dos adultos e bem mais baixo, pula sem parar para ver ———
    _plano = '5'; _foco = ['zaqueu']; _alt = { zaqueu: 0.25 };
    const X = -1.0;
    camAt([X, 1.3, 5.2], [X, 1.22, -1.2]);
    [['povo1', -0.68, -1.25], ['povo8', 0.66, -1.25]].forEach(([k, dx, z], i) => pessoa(k, X + dx, z, { e: i ? 'alegre' : 'surprised', blink: false, look: -0.9, ...SOLTO, lean: -3 }, L, pula(t, 11.6 + i * 0.4, 4, 0.03, i)));
    [['povo10', -1.05], ['povo2', -0.35], ['povo11', 0.35], ['povo12', 1.05]].forEach(([k, dx], i) => pessoa(k, X + dx, -2.1, { e: 'alegre', blink: false, look: -0.9, ...(i % 2 ? ESPANTO : SOLTO) }, L));
    const ch = Math.abs(Math.sin((t - 11.45) * 7.5));
    pessoa('zaqueu', X, -1.17, { e: t < 13.1 ? 'alegre' : 'firme', blink: false, look: -0.9, cima: 0.4, ...misturaPose(SOLTO, ALTO, ch), bolsaCinto: true }, L, pula(t, 11.45, 7.5, 0.22));
  } else if (t < 16.85) {
    // ——— 6 · "mas era baixinho e não enxergava nada no meio da multidão": o povo visto de COSTAS; Zaqueu na mesma fileira dos adultos, com a cabeça na altura dos ombros deles, pula e não vê nada ———
    _plano = '6'; _foco = ['zaqueu']; _alt = { zaqueu: 0.25 };
    const X = -40;
    camAt([X, 1.3, -6.6], [X, 1.15, 0]);
    // fileira de Zaqueu (z = -1.0) e a fileira da frente deles (z = -0.2), todos olhando para a rua (de costas para nós)
    [['povo4', -0.78], ['povo1', 0.8]].forEach(([k, dx], i) => pessoa(k, X + dx, -1.0, { costas: true, ...SOLTO, lean: i ? -3 : 3 }, L, pula(t, 14.0 + i * 0.3, 5, 0.03, i)));
    [['povo11', -0.95], ['povo3', -0.32], ['povo6', 0.32], ['povo7', 0.95]].forEach(([k, dx], i) => pessoa(k, X + dx, -0.2, { costas: true, ...(i % 2 ? ALTO : SOLTO) }, L, pula(t, 13.8 + i * 0.2, 6, 0.04, i)));
    [['povo10', -1.1], ['povo12', -0.38], ['povo9', 0.38], ['povo5', 1.1]].forEach(([k, dx], i) => pessoa(k, X + dx, 0.55, { costas: true, ...SOLTO }, L));
    const pul = pula(t, 13.85, 6.5, 0.2);
    pessoa('zaqueu', X, -1.06, { costas: true, ...ALTO, walk: t * 4, bolsaCinto: false }, L, pul);
  } else if (t < 18.35) {
    // ——— 7a · "então correu pra frente": câmera FIXA na altura dele; Zaqueu atravessa o quadro correndo até o tronco ———
    _plano = '7a'; _foco = ['zaqueu']; _alt = { zaqueu: 0.25 };
    camAt([FX - 0.65, 1.1, ZZ + 6.0], [FX - 0.65, 1.45, ZZ]);
    const kc = ease(t, 16.9, 18.3), xr = lerp(FX - 1.3, FX, kc), freia = ease(t, 18.05, 18.33);
    const cr = corre(t, 0, 1);   // da corrida para a pose de agarrar o tronco, misturando (sem troca por limiar)
    pessoa('zaqueu', xr, ZZ, { e: 'alegre', blink: false, look: 0.8, ...cr, ...misturaPose(cr, escala(0), freia), lean: 12 * (1 - freia), bob: cr.bob * (1 - freia), bolsaCinto: true }, L);
  } else if (t < 19.95) {
    // ——— 7b · "e subiu numa figueira brava": câmera FIXA; ele SOBE o tronco puxada por puxada até o galho e dá dois passos para o lado, em cima do galho ———
    _plano = '7b'; _foco = ['zaqueu']; _alt = { zaqueu: 0.25 };
    camAt([FX - 0.25, 1.9, ZZ + 5.6], [FX - 0.25, 1.85, ZZ]);
    if (t < 19.5) {
      const k = clamp((t - 18.4) / 1.1);
      pessoa('zaqueu', FX, ZZ, { e: 'alegre', blink: false, look: 0.2, cima: 0.6, ...escala(k), semSombra: k > 0.05, bolsaCinto: true }, L, HB * subida(k));
    } else {
      const k = ease(t, 19.5, 19.9);
      pessoa('zaqueu', lerp(FX, FX - 0.5, k), ZZ, { e: 'alegre', blink: false, look: -0.3, ...misturaPose(escala(1), { ...ik(1, 470, 520), armL: 0.9, bendL: -0.3 }, k), walk: k * 6, semSombra: true, bolsaCinto: true }, L, HB);
    }
  } else if (t < 21.8) {
    // ——— 8 · "tipo assim, zero vergonha": Zaqueu de pé no galho, todo orgulhoso, roupa chique no meio das folhas ———
    _plano = '8'; _foco = ['zaqueu']; _alt = { zaqueu: 0.25 };
    camAt([FX - 0.3, 2.9, ZZ + 3.4], [FX - 0.5, 2.75, ZZ]);
    pessoa('zaqueu', FX - 0.5, ZZ, { e: t > 20.5 && t < 21.3 ? 'happy' : 'alegre', blink: false, look: 0, armL: 1.0, bendL: -0.3, ...ik(1, 404, 640), semSombra: true, bolsaCinto: true, aceno: 4 * Math.max(0, Math.sin((t - 20.5) * 6)) * (t > 20.5 && t < 21.3 ? 1 : 0) }, L, HB);
  } else if (t < 25.0) {
    // ——— 9 · "e o mais doido? Jesus chega bem embaixo": Jesus vem andando com o povo e para embaixo da árvore; Zaqueu lá em cima, espiando ———
    _plano = '9'; _foco = ['jesus', 'zaqueu']; _alt = { jesus: 0.25 };
    camAt([FX - 1.3, 2.2, 9.3], [FX - 1.3, 2.1, -0.5]);
    const k = ease(t, 21.9, 24.4), x = lerp(FX - 2.3, JS[0], k), anda = t < 24.3;
    pessoa('jesus', x, JS[1], { e: 'alegre', blink: Bk(t, 1), look: 0.3, ...SOLTO, ...(anda ? passo(t, 6) : {}) }, L);
    elencoArvore(t, L, (kk, i) => ({ look: clamp((x - (POVO9[i] ? POVO9[i][1] : x)) * 0.8, -1, 1) }));
    pessoa('zaqueu', FX - 0.5, ZZ, { e: 'alegre', blink: false, look: -0.6, cima: -0.6, ...ik(1, 470, 520), armL: 0.3, bendL: -0.3, semSombra: true, bolsaCinto: true }, L, HB);
  } else if (t < 28.4) {
    // ——— 10 · "olha pra cima e solta: Zaqueu, desce depressa": Jesus de baixo para cima, para, ergue os olhos e chama; a mão chama "desce" na frente do peito ———
    _plano = '10'; _foco = ['jesus']; _alt = { jesus: 0.25 };
    camAt([JS[0] + 0.25, 0.85, JS[1] + 4.5], [JS[0], 1.5, JS[1]]);
    const cima = ease(t, 25.12, 25.5), chama = ease(t, 27.4, 27.6);
    const desce = Math.sin((t - 27.55) * 9);
    pessoa('jesus', JS[0], JS[1], { e: fala(t, 26.85, 28.4, 'falaFeliz', 'alegre'), blink: false, look: -0.3 * cima, cima, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, armR: 0.62 + 0.1 * desce, bendR: -0.05 }, chama), dedo: chama > 0.5 }, L);
  } else if (t < 30.4) {
    // ——— 11 · "hoje eu vou ficar na sua casa": Zaqueu no galho, de perto: espanto, e na palavra "casa" a mão vai ao peito (eu?) e ele se alegra ———
    _plano = '11'; _foco = ['zaqueu']; _alt = { zaqueu: 0.25 };
    camAt([FX - 0.75, 2.45, ZZ + 3.3], [FX - 0.5, 2.85, ZZ]);
    const peito = ease(t, 29.4, 29.8);
    pessoa('zaqueu', FX - 0.5, ZZ, { e: t < 29.55 ? 'choque' : 'alegre', blink: false, look: -0.5, cima: -0.5, ...misturaPose({ ...ik(1, 470, 520), armL: 0.3, bendL: -0.3 }, { ...ik(1, 318, 570), armL: 0.3, bendL: -0.3 }, peito), semSombra: true, bolsaCinto: true }, L, HB);
  } else if (t < 32.5) {
    // ——— 12 · "juro, chamou pelo nome": o povo em volta fica de boca aberta; Jesus sorri olhando para cima; Zaqueu com a mão no peito ———
    _plano = '12'; _foco = ['jesus', 'zaqueu']; _alt = {};
    camAt([FX - 1.3, 3.3, 10.4], [FX - 1.3, 2.05, -0.6]);
    pessoa('jesus', JS[0], JS[1], { e: 'alegre', blink: false, look: 0.35, cima: 1, ...ABRE }, L);
    const vira = ease(t, 30.6, 31.0);
    elencoArvore(t, L, () => ({ e: 'choque', blink: false, look: 0.5, cima: 0.5, ...misturaPose(SOLTO, ESPANTO, vira) }));
    pessoa('zaqueu', FX - 0.5, ZZ, { e: 'alegre', blink: false, look: -0.6, cima: -0.6, ...ik(1, 318, 570), armL: 0.3, bendL: -0.3, semSombra: true, bolsaCinto: true }, L, HB);
  } else if (t < 34.85) {
    // ——— 13 · "Zaqueu desceu na hora, todo feliz": câmera fixa; ele volta ao tronco, DESCE puxada por puxada, pula do último trecho e vai saltitando até Jesus, que o espera de braços abertos ———
    _plano = '13';
    _foco = ['zaqueu', 'jesus']; _alt = { zaqueu: 0.25 };
    camAt([FX - 0.8, 1.85, ZZ + 6.8], [FX - 0.8, 1.85, ZZ]);
    const JX = FX - 1.3, JZ = -0.35, ZP = [JX + 0.6, JZ + 0.12];   // Jesus chegou mais perto do tronco para receber Zaqueu
    pessoa('jesus', JX, JZ, { e: 'alegre', blink: false, look: 0.6, cima: lerp(0.8, 0, ease(t, 33.6, 34.1)), ...misturaPose(SOLTO, ABRE, ease(t, 33.7, 34.2)) }, L);
    // o povo da árvore atrás de Jesus e ao lado do tronco (ninguém entre a lente e o tronco)
    [['povo3', FX - 1.95, -1.7], ['povo8', FX - 0.85, -2.0], ['povo12', FX - 1.45, -2.6]].forEach(([kk, xx, z], i) => pessoa(kk, xx, z, { e: 'alegre', blink: Bk(t, i + 5), look: 0.6, cima: 0.4, ...(i % 2 ? ESPANTO : SOLTO) }, L));
    if (t < 33.25) {
      const k = ease(t, 32.96, 33.25);
      pessoa('zaqueu', lerp(FX - 0.5, FX, k), ZZ, { e: 'alegre', blink: false, look: 0.3, ...misturaPose({ ...ik(1, 318, 570), armL: 0.3, bendL: -0.3 }, escala(1), k), walk: k * 6, semSombra: true, bolsaCinto: true }, L, HB);
    } else if (t < 33.95) {
      const k = clamp((t - 33.25) / 0.7);
      pessoa('zaqueu', FX, ZZ, { e: 'alegre', blink: false, look: -0.3, ...escala(1 - k), semSombra: true, bolsaCinto: true }, L, 0.35 + (HB - 0.35) * subida(1 - k));
    } else if (t < 34.18) {
      const k = clamp((t - 33.95) / 0.23);   // solta do tronco: pulinho em arco até o chão
      pessoa('zaqueu', lerp(FX, FX - 0.15, k), ZZ, { e: 'happy', blink: false, look: -0.5, ...misturaPose(escala(0), ABRE, sm(k)), semSombra: k < 0.9 }, L, lerp(0.35, 0, k) + Math.sin(Math.PI * k) * 0.12);
    } else {
      const k = ease(t, 34.18, 34.8);
      pessoa('zaqueu', lerp(FX - 0.15, ZP[0], k), lerp(ZZ, ZP[1], k), { e: 'alegre', blink: false, look: -0.8, ...ABRE, ...passo(t, 9), bolsaCinto: true }, L, pula(t, 34.18, 9, 0.08));
    }
  } else if (t < 37.1) {
    // ——— 14 · "e a galera começou a cochichar pesado": de cara fechada, o povo cochicha de dois em dois e olha de lado ———
    _plano = '14'; _foco = []; _alt = {};
    const X = 0.9;
    camAt([X, 1.95, 6.9], [X, 1.3, -1.2]);
    // pares: quem cochicha (mão em concha, cotovelo abaixo do ombro) e quem ouve, inclinado
    [['povo1', -1.15, 'fala'], ['povo2', -0.42, 'ouve'], ['povo4', 0.42, 'fala'], ['povo9', 1.15, 'ouve']].forEach(([k, dx, papel], i) => {
      const ph = i * 0.3;
      pessoa(k, X + dx, -0.6, papel === 'fala' ? { e: fala(t, 35.0 + ph, 37.1, 'falaFirme', 'firme'), blink: false, look: 0.9, cochicha: true, armL: 0.3, bendL: -0.3, lean: 5 } : { e: 'firme', blink: false, look: -0.7, ...SOLTO, lean: -4, aceno: 5 * Math.max(0, Math.sin((t - 35.4) * 7)) * (t > 35.4 ? 1 : 0) }, L);
    });
    [['povo3', -1.45], ['povo7', -0.5], ['povo6', 0.45], ['povo12', 1.4]].forEach(([k, dx], i) => pessoa(k, X + dx, -1.55, i % 2 ? { e: 'firme', blink: false, look: 0.8, ...SOLTO } : { e: fala(t, 35.3 + i * 0.2, 37.1, 'falaFirme', 'firme'), blink: false, look: 0.9, cochicha: true, armL: 0.3, bendL: -0.3, lean: 4 }, L));
    [['povo10', -1.0], ['povo11', 0.0], ['povo5', 1.0]].forEach(([k, dx], i) => pessoa(k, X + dx, TZ + 0.05, { e: 'firme', blink: false, look: 0.8, ...(i === 1 ? { cochicha: true, armL: 0.3, bendL: -0.3 } : SOLTO) }, L, TH));
  } else if (t < 40.1) {
    // ——— 15 · "como assim ele vai se hospedar na casa desse pecador?": o fariseu, de cara fechada, fala e aponta para Jesus e Zaqueu; Zaqueu baixa os olhos ———
    _plano = '15'; _foco = ['jesus', 'zaqueu']; _alt = {};
    camAt([FX - 2.05, 1.6, 8.0], [FX - 2.05, 1.6, 0]);
    const ap = ease(t, 37.15, 37.5);
    pessoa('fariseu', FX - 2.9, 1.45, { e: fala(t, 37.17, 39.9, 'falaFirme', 'firme'), blink: false, look: 0.9, ...misturaPose(SOLTO, APONTA_D, ap) }, L);
    pessoa('povo6', FX - 3.1, 0.6, { e: 'firme', blink: false, look: 0.8, cochicha: true, armL: 0.3, bendL: -0.3, lean: 4 }, L);
    pessoa('jesus', FX - 1.8, -0.25, { e: 'calmo', blink: false, look: 0.6, ...SOLTO }, L);
    pessoa('zaqueu', FX - 0.98, -0.1, { e: 'sad', blink: false, look: -0.6, ...MAOS, bolsaCinto: true }, L);
  } else if (t < 43.7) {
    // ——— 16 · "aí Zaqueu, bem na frente de todo mundo, respira fundo": ele dá uns passos à frente do povo; em "respira fundo" o peito sobe e os olhos fecham ———
    _plano = '16'; _foco = ['zaqueu', 'jesus']; _alt = { zaqueu: 0.25 };
    const X = 0.6;
    camAt([X + 0.25, 1.55, 6.6], [X + 0.25, 1.45, -0.5]);
    const k = ease(t, 40.3, 41.4), zz = lerp(-0.55, 0.55, k), anda = t > 40.3 && t < 41.4;
    const resp = ease(t, 42.84, 43.25) * (1 - ease(t, 43.4, 43.7));
    pessoa('zaqueu', X, zz, { e: t >= 42.84 && t < 43.55 ? 'sereno' : 'firme', blink: false, look: 0, ...misturaPose(SOLTO, { armL: 0.55, bendL: -0.2, armR: 0.55, bendR: -0.2 }, resp), bob: -0.02 * resp, ...(anda ? passo(t, 7) : {}), bolsaCinto: true }, L);
    pessoa('jesus', X + 0.85, -0.4, { e: 'calmo', blink: false, look: -0.5, ...SOLTO }, L);
    [['povo1', -1.0, -1.3], ['povo2', -0.4, -1.45], ['povo4', 0.4, -1.55], ['fariseu', 1.3, -1.4]].forEach(([kk, dx, z], i) => pessoa(kk, X + dx, z, { e: kk === 'fariseu' ? 'firme' : 'surprised', blink: false, look: dx < 0 ? 0.5 : -0.5, ...SOLTO }, L));
    TERR.slice(0, 4).forEach((kk, i) => pessoa(kk, X - 1.25 + i * 0.85, TZ + 0.05, { e: 'surprised', blink: false, look: i < 2 ? 0.5 : -0.5, ...SOLTO }, L, TH));
  } else if (t < 44.6) {
    // ——— 17a · "e manda": Zaqueu de perto, decidido e feliz, a mão no peito e a outra aberta ———
    _plano = '17a'; _foco = ['zaqueu']; _alt = { zaqueu: 0.25 };
    camAt([0.72, 1.0, 0.55 + 3.1], [0.6, 0.98, 0.55]);
    pessoa('zaqueu', 0.6, 0.55, { e: fala(t, 43.76, 44.6, 'falaFeliz', 'alegre'), blink: false, look: 0.2, ...PEITO, armL: 0.95, bendL: -0.35, bolsaCinto: true }, L);
  } else if (t < 46.5) {
    // ——— 17b · "vai dar metade do que tem pros pobres": na banca, ele empurra METADE das pilhas até a ponta da mesa, onde a viúva e o menino pobres estão com as mãos abertas ———
    _plano = '17b'; _foco = ['zaqueu', 'pobre1']; _alt = { zaqueu: 0.25, pobre1: 0.25 };
    camAt([B + 0.6, 1.1, 5.45], [B + 0.6, 1.05, 0.0]);
    const ZX = B + 0.3, VX = B + 0.9, VZ = 0.1;
    const k1 = ease(t, 44.72, 45.35), k2 = ease(t, 45.5, 45.85), k3 = ease(t, 45.85, 46.3);
    poe('pobre1', VX, VZ);
    const maoV = doCartao('pobre1', 260, 590);   // as mãos em concha da viúva, à frente do peito
    banca(t, i => i < 5 ? 0 : (k3 > 0 ? null : 0.18 * k1 + (0.78 - PILHAS[i][0] - 0.18) * k2));
    if (k3 > 0 && k3 < 1) for (let i = 0; i < 6; i++) { const p = V3(MESA.x + 0.8, MESA.y + 0.03, MESA.z).lerp(maoV, k3).add(V3((i % 3 - 1) * 0.03, i * 0.012, 0.02)); p.y += Math.sin(Math.PI * k3) * 0.12; moeda(p); }
    poe('zaqueu', ZX, -0.05);
    const alvoX = MESA.x + 0.05 + 0.18 * k1 + 0.45 * k2, mm = V3(alvoX, MESA.y + 0.06, MESA.z);
    const [u, v] = paraCartao('zaqueu', mm);
    const empurra = ease(t, 44.6, 44.8) * (1 - ease(t, 45.9, 46.3));
    pessoa('zaqueu', ZX, -0.05, { e: 'alegre', blink: false, look: 0.6, ...misturaPose(CINTURA, { ...ik(-1, u - 50, v), ...ik(1, u + 20, v) }, empurra), bolsaCinto: true }, L);
    const recebeu = t >= 46.25;
    pessoa('pobre1', VX, VZ, { e: recebeu ? 'alegre' : 'sad', blink: false, look: -0.6, ...ik(-1, 230, 600), ...ik(1, 290, 605), ...(recebeu ? { moedas: 'e' } : {}) }, L);
    pessoa('pobre2', B + 1.45, -0.35, { e: recebeu ? 'alegre' : 'surprised', blink: false, look: -0.7, ...(recebeu ? ALTO : SOLTO) }, L, recebeu ? pula(t, 46.25, 9, 0.08) : 0);
  } else if (t < 49.6) {
    // ——— 18 · "e, se roubou alguém, vai devolver quatro vezes mais": o homem roubado (o que olhava feio) estende as mãos; Zaqueu, na ponta dos pés, põe as moedas UMA A UMA — quatro ———
    _plano = '18'; _foco = ['zaqueu']; _alt = { zaqueu: 0.25 };
    const X = -2.2;
    PALM_RUA.visible = false;
    camAt([X + 0.5, 1.2, 3.25], [X + 0.5, 1.18, -0.9]);
    const LND = [47.84, 48.36, 48.72, 49.12];
    const abre = ease(t, 46.9, 47.3);
    const n = LND.filter(x => t >= x).length;
    pessoa('lesado', X + 0.85, -0.95, { e: n >= 3 ? 'alegre' : n >= 1 ? 'surprised' : 'firme', blink: false, look: -0.8, ...misturaPose({ ...ik(-1, 372, 575), ...ik(1, 228, 580) }, { ...ik(-1, 225, 590), ...ik(1, 280, 595) }, abre), lean: -5 * abre }, L);   // de braços cruzados na frente do peito até as mãos em concha, misturando
    const palma = doCartao('lesado', ...giraLean(252, 580, -5 * abre));
    for (let i = 0; i < n; i++) moeda(palma.clone().add(V3(0, 0.02 + i * 0.026, 0.02)), 0.25, 0, 1.6);
    // a mão direita de Zaqueu: da bolsa (cintura) até a palma do homem, uma vez para cada moeda
    const ZX = X + 0.3;
    poe('zaqueu', ZX, -0.8);
    const [pu, pv] = paraCartao('zaqueu', palma.clone().add(V3(0, 0.09 + n * 0.026, 0.02)));
    let kk = 0, carrega = false;
    for (let i = 0; i < 4; i++) { const a = (i ? LND[i - 1] : 47.45) + 0.04, b = LND[i]; if (t >= a - 0.2 && t < b) { kk = ease(t, a, b); carrega = true; } }
    if (t >= LND[3]) kk = 1 - ease(t, LND[3] + 0.1, LND[3] + 0.5);
    const bolsa = [400, 640];
    const hu = lerp(bolsa[0], pu, kk), hv = lerp(bolsa[1], pv, kk) - Math.sin(Math.PI * kk) * 70;
    const ponta = t > 47.4 && t < 49.3 ? 0.06 * Math.sin(Math.PI * kk) : 0;
    pessoa('zaqueu', ZX, -0.8, { e: 'alegre', blink: false, look: 0.8, cima: 0.3, bolsa: 'e', armL: 0.35, bendL: -1.2, ...(t < 47.4 ? ik(1, 400, 640) : ik(1, hu, hv)) }, L, ponta);
    if (carrega && kk > 0.15) moeda(doCartao('zaqueu', hu, hv - 22).add(V3(0, 0, 0.03)), 0.5, 0, 1.6);
  } else if (t < 52.5) {
    // ——— 19 · "Jesus só olha e declara": Jesus olha Zaqueu com carinho; em "declara" põe a mão no ombro dele e fala ———
    _plano = '19'; _foco = ['jesus', 'zaqueu']; _alt = { jesus: 0.25, zaqueu: 0.25 };
    camAt([0.11, 1.4, 5.0], [0.11, 1.28, -0.5]);
    const zx = -0.2, zz = -0.42, jx = 0.42, jz = zz + 0.04;
    poe('zaqueu', zx, zz);
    const ombro = doCartao('zaqueu', 395, 560);
    poe('jesus', jx, jz);
    const [u, v] = paraCartao('jesus', ombro);
    const poeMao = ease(t, 50.9, 51.3);
    pessoa('jesus', jx, jz, { e: fala(t, 51.24, 52.5, 'falaCalmo', 'calmo'), blink: false, look: -0.7, ...misturaPose(SOLTO, { ...ik(-1, u, v), armR: 0.3, bendR: -0.3 }, poeMao) }, L);
    pessoa('zaqueu', zx, zz, { e: 'alegre', blink: false, look: 0.8, cima: 0.5, bolsaCinto: true, ...SOLTO }, L);
  } else if (t < 55.4) {
    // ——— 20 · MOMENTO-TÍTULO "a vida daquela casa tinha virado do avesso": Zaqueu na porta aberta da casa dele; em "vida" a casa se acende por dentro
    //      (luz quente subindo devagar, atrás dele) e em "casa" ele abre os braços, recebendo todo mundo ———
    _plano = '20'; _foco = ['zaqueu']; _alt = { zaqueu: 0.40 };
    camAt([CX - 0.2, 1.12, CZ + 0.5 + 4.05], [CX - 0.2, 1.12, CZ + 0.5]);
    const luz = ease(t, 52.85, 53.9), braco = ease(t, 53.45, 53.95);
    PORTA.rotation.y = 1.45 * ease(t, 52.6, 53.3);
    dentroMat.color.set(mixc('#5a3a22', '#ffc878', luz));
    glow(CX + 0.05, 1.3, CZ + 0.25, 2.8, 0.18 + 0.3 * luz);
    pessoa('zaqueu', CX - 0.45, CZ + 0.5, { e: 'alegre', blink: false, look: lerp(0.5, 0, braco), ...misturaPose(PEITO2, ABRE, braco), bolsaCinto: true, aceno: 4 * Math.max(0, Math.sin((t - 54.6) * 7)) * (t > 54.6 && t < 55.05 ? 1 : 0) }, L);
  } else if (t < 58.5) {
    // ——— 21 · "porque ele veio justamente atrás de quem tava perdido": Jesus se AJOELHA (descida contínua) na altura de Zaqueu e põe a mão no ombro dele ———
    _plano = '21'; _foco = ['jesus', 'zaqueu']; _alt = { jesus: 0.25, zaqueu: 0.25 };
    camAt([CX + 0.2, 2.25, CZ + 0.55 + 5.75], [CX + 0.2, 1.75, CZ + 0.55]);
    PORTA.rotation.y = 1.45; dentroMat.color.set('#ffc878');
    glow(CX - 0.3, 1.3, CZ + 0.2, 2.4, 0.32);
    const aj = ease(t, 55.84, 56.45), zx = CX - 0.22, zz = CZ + 0.6, jx = CX + 0.58, jz = CZ + 0.5;
    poe('zaqueu', zx, zz);
    const ombro = doCartao('zaqueu', 392, 470);
    poe('jesus', jx, jz);
    const [u, v] = paraCartao('jesus', ombro);
    // o desenho gira pelo lean (pivô no pé) e o corpo desce 210·ajoelhado: o alvo do ik é levado de volta ao referencial do tronco
    const AJ = 0.55 * aj, LE = -10 * aj, [u0, v0] = giraLean(u, v, -LE), vAj = v0 - 210 * AJ;
    const poeMao = ease(t, 56.5, 56.9);
    pessoa('jesus', jx, jz, { e: 'alegre', blink: false, look: -0.7, ajoelhado: AJ, lean: LE, ...misturaPose({ ...SOLTO }, { ...ik(-1, u0, vAj), armR: 0.3, bendR: -0.3 }, poeMao) }, L);
    pessoa('zaqueu', zx, zz, { e: t < 57.8 ? 'alegre' : 'serenoSorri', blink: false, look: 0.7, ...PEITO2, bolsaCinto: true }, L);
  } else if (t < 61.9) {
    // ——— 22 · "no fim, fica aquela sensação estranha e bonita": no pátio da casa, à tardinha, todo mundo junto — os pobres, o homem roubado, os discípulos; Zaqueu reparte o pão ———
    _plano = '22'; _foco = ['jesus', 'zaqueu']; _alt = {};
    camMove(t, 58.5, 61.9, [CX + 0.05, 2.0, CZ + 1.5 + 7.1], [CX + 0.05, 1.95, CZ + 1.5 + 6.95], [CX + 0.05, 1.55, CZ + 1.0], [CX + 0.05, 1.55, CZ + 1.0]);
    PORTA.rotation.y = 1.45; dentroMat.color.set('#ffc878');
    glow(CX, 1.3, CZ + 0.25, 2.4, 0.28);
    // frente: o menino, Zaqueu (dando o pão ao menino), Jesus e a viúva; atrás: João, Pedro, o homem das moedas e uma vizinha
    const da = ease(t, 59.0, 59.6);
    pessoa('pobre2', CX - 0.85, CZ + 1.5, { e: 'alegre', blink: false, look: 0.7, armL: 0.3, bendL: -0.3, ...ik(1, lerp(360, 470, da), lerp(600, 540, da)) }, L, pula(t, 59.7, 5, 0.05));
    pessoa('zaqueu', CX - 0.3, CZ + 1.5, { e: 'happy', blink: false, look: -0.6, pao: 'metadeE', ...ik(-1, lerp(250, 120, da), lerp(600, 560, da)), ...ik(1, 350, 600), bolsaCinto: true }, L);
    pessoa('jesus', CX + 0.4, CZ + 1.45, { e: 'alegre', blink: Bk(t, 1), look: -0.6, ...SOLTO }, L);
    pessoa('pobre1', CX + 1.1, CZ + 1.45, { e: 'alegre', blink: Bk(t, 4), look: -0.6, ...PEITO2 }, L);
    pessoa('joao', CX - 1.2, CZ + 0.7, { e: 'alegre', blink: Bk(t, 3), look: 0.5, ...MAOS }, L);
    pessoa('pedro', CX - 0.75, CZ + 0.65, { e: 'happy', blink: Bk(t, 2), look: 0.5, ...SOLTO }, L);
    pessoa('lesado', CX + 0.8, CZ + 0.7, { e: 'happy', blink: false, look: -0.4, ...SOLTO }, L);
    pessoa('povo8', CX + 1.25, CZ + 0.65, { e: 'alegre', blink: Bk(t, 6), look: -0.4, ...PEITO2 }, L);
  } else {
    // ——— 23 · "de que ser visto de verdade muda tudo": Jesus e Zaqueu se olham, sorrindo; a câmera chega devagar e segura os rostos ———
    _plano = '23'; _foco = ['jesus', 'zaqueu']; _alt = { jesus: 0.25, zaqueu: 0.25 };
    camMove(t, 61.9, 64.6, [CX + 0.12, 1.45, CZ + 0.6 + 5.9], [CX + 0.12, 1.42, CZ + 0.6 + 5.5], [CX + 0.12, 1.3, CZ + 0.6], [CX + 0.12, 1.28, CZ + 0.6]);
    PORTA.rotation.y = 1.45; dentroMat.color.set('#ffc878');
    glow(CX - 0.1, 1.3, CZ + 0.25, 2.4, 0.3);
    const olha = ease(t, 62.2, 62.6);
    pessoa('jesus', CX + 0.45, CZ + 0.55, { e: 'alegre', blink: false, look: -0.8, ...misturaPose(SOLTO, PEITO, ease(t, 63.7, 64.1)) }, L);
    pessoa('zaqueu', CX - 0.2, CZ + 0.65, { e: t >= 63.72 ? 'serenoSorri' : 'alegre', blink: false, look: 0.8 * olha, cima: 0.5 * olha, ...PEITO2, bolsaCinto: true }, L);
  }

  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

// ——— conferência: caixas na tela de cada cartão visível (cartão inteiro e corpo desenhado), em pixels ———
window.caixas = t => {
  render(t);
  const out = [];
  for (const [k, c] of Object.entries(cards)) {
    if (!c.m.visible) continue;
    const s = c.m.scale.x, pts = (u0, u1, v0, v1) => {
      const P = [[u0, v0], [u1, v0], [u0, v1], [u1, v1]].map(([u, v]) => doCartao(k, u, v).project(cam));
      return { x0: Math.round((Math.min(...P.map(p => p.x)) + 1) / 2 * W), x1: Math.round((Math.max(...P.map(p => p.x)) + 1) / 2 * W), y0: Math.round((1 - Math.max(...P.map(p => p.y))) / 2 * H), y1: Math.round((1 - Math.min(...P.map(p => p.y))) / 2 * H) };
    };
    out.push({ k, d: +c.m.position.distanceTo(cam.position).toFixed(2), card: pts(-100, 700, 0, 1000), corpo: pts(130, 470, ELENCO[k].turbante ? 60 : 130, 980) });
  }
  return { plano: _plano, out };
};
window.AUDIT = t => { render(t); return auditoria(); };
window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
