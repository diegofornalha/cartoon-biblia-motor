// 007 · Jericó — estilo Cartoon 3D. Deus aparece só como luz.
// Linha do tempo = narração (007_jerico.mp3); cada evento cai no segundo da palavra dele.
// Lugares no mesmo chão: a cidade murada no centro (muralha redonda, raio 11, portão virado para +z),
// o caminho da marcha em volta (raio 15) e o acampamento de Israel em z = 55..75, com a cidade ao fundo.
// Sem texto, letras ou números. A muralha cai sem ninguém em cima nem perto.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 66.08;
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
const encara = m => { m.rotation.set(0, Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z), 0); };
const textura = (cor, pinta, rep) => { const c = canvas(512, 512), g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 512, 512); pinta(g); const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t; };
const areia = (rep, base) => textura(base, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '150,100,60'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const brilhoCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, `rgba(${r},${g2},${b},1)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };

// coordenadas em volta da cidade: ângulo th (0 = portão, +z), u ao longo da volta, d = distância do centro
const loc = (th, u, d, y = 0) => [Math.sin(th) * d + Math.cos(th) * u, y, Math.cos(th) * d - Math.sin(th) * u];
// ponto no chão à frente da câmera c (olhando para l), a dist metros, deslocado lat metros para a direita
function frente(c, l, dist, lat) { const fx = l[0] - c[0], fz = l[2] - c[2], n = Math.hypot(fx, fz), f = [fx / n, fz / n]; return [c[0] + f[0] * dist - f[1] * lat, c[2] + f[1] * dist + f[0] * lat]; }

// ——— céu (segue a câmera): sol que anda e estrelas à noite ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sol: { value: 0 }, estrelas: { value: 0 }, sd: { value: new THREE.Vector3(0, 0.1, -1) } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sd; uniform float sol, estrelas; varying vec3 vd;
    float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); vec3 c = mix(hor, top, pow(y, .55));
      vec3 q = floor(v*300.); c += vec3(step(.9955, h(q)) * smoothstep(.03,.25,v.y)) * estrelas;
      float d = dot(v, normalize(sd));
      c += vec3(1.,.55,.25)*smoothstep(.95,.9985,d)*sol*.5;
      c = mix(c, vec3(1.,.93,.6), smoothstep(.9982,.9988,d)*sol);
      gl_FragColor = vec4(c,1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const luzP = new THREE.PointLight('#ffd8a0', 0, 14, 1.2); scene.add(luzP);

// ——— chão, colinas, palmeiras ———
const chaoCor = '#d8b078';
add(scene, new THREE.Mesh(new THREE.PlaneGeometry(500, 500), toon('#ffffff', { map: areia(90, chaoCor) })), 0, 0, 0, 0).rotation.x = -Math.PI / 2;
const trilhaMat = toon(chaoCor);
const trilha = new THREE.Mesh(new THREE.RingGeometry(14.0, 16.0, 120), trilhaMat); trilha.rotation.x = -Math.PI / 2; trilha.position.y = 0.015; scene.add(trilha);
for (let i = 0; i < 16; i++) {
  const a = -1.5 + i / 15 * 3.0 + Math.PI, r = 130 + rnd(i) * 60, h = 14 + rnd(i * 3) * 16;
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(28 + rnd(i * 5) * 18, h, 8), toon(['#b8946c', '#a8845e', '#c4a078'][i % 3])), Math.sin(a) * r, h / 2 - 1, Math.cos(a) * r, 0.4);
}
for (let i = 0; i < 10; i++) { // colinas dos lados e atrás do acampamento
  const a = (i % 2 ? 1 : -1) * (0.7 + rnd(i) * 0.6) + (i > 5 ? Math.PI * 0 : 0), r = 110 + rnd(i * 7) * 50, h = 10 + rnd(i * 9) * 10;
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(26 + rnd(i * 2) * 14, h, 8), toon(['#c0a27a', '#b09070'][i % 2])), Math.sin(a) * r, h / 2 - 1, Math.cos(a) * r, 0.4);
}
function palmeira(x, z, s = 1, seed = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  const tr = add(g, new THREE.Mesh(new THREE.CylinderGeometry(0.16 * s, 0.26 * s, 6.5 * s, 8), toon('#8a6440')), 0, 3.25 * s, 0, 0.03); tr.rotation.z = (rnd(seed) - 0.5) * 0.15;
  for (let k = 0; k < 7; k++) {
    const a = k / 7 * Math.PI * 2 + rnd(seed + k), f = new THREE.Group(); f.position.set(Math.sin(tr.rotation.z) * -3.25 * s, 6.5 * s, 0); f.rotation.y = a; g.add(f);
    const fo = add(f, new THREE.Mesh(new THREE.ConeGeometry(0.42 * s, 2.8 * s, 4), toon(k % 2 ? '#4f8a3a' : '#5f9a44')), 0, 0, 1.25 * s, 0.03);
    fo.rotation.x = Math.PI / 2 + 0.45; fo.scale.set(1, 1, 0.25);
  }
}
[[-20, 8, 1], [21, 2, 1.1], [-26, -12, 1], [25, -18, 1.1], [-17, -24, 0.9], [14, -27, 1], [-34, 20, 1.1], [33, 18, 1], [-24, 42, 1], [26, 48, 1.1], [-40, 58, 1], [36, 64, 1], [-14, 88, 1], [12, 90, 1.1], [-46, -6, 1.2], [44, -4, 1.1]].forEach(([x, z, s], i) => palmeira(x, z, s, i + 3));

// ——— a cidade de Jericó: casas, torre e a muralha em blocos ———
const RW = 11, HW = 6, NS = 40, STEP = Math.PI * 2 / NS, RH = 1.5, RP = 15, SP = 1.3, TA = 0.186;
const pedraTx = textura('#ffffff', g => {
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,215' : '150,110,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 10, 3 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(110,75,45,.8)'; g.lineWidth = 10;
  for (let r = 0; r < 2; r++) { g.beginPath(); g.moveTo(0, r * 256 + 5); g.lineTo(512, r * 256 + 5); g.stroke(); for (let c = 0; c < 3; c++) { const x = (c * 171 + (r % 2) * 85) % 512 + 5; g.beginPath(); g.moveTo(x, r * 256); g.lineTo(x, r * 256 + 256); g.stroke(); } }
}, 1);
const pedraMats = ['#e2bf88', '#d6b07a', '#cfa772'].map(c => toon(c, { map: pedraTx }));
const cidade = new THREE.Group(); scene.add(cidade);
{
  const cores = ['#e6cfa4', '#dcc094', '#d2b084', '#ecd8b0', '#c9a47a'];
  for (let i = 0; i < 46; i++) {
    const a = rnd(i * 3) * Math.PI * 2, r = 2.6 + rnd(i * 5) * 5.6, w = 1.4 + rnd(i * 7) * 1.4, h = 2.2 + rnd(i * 11) * 2.6;
    const m = add(cidade, new THREE.Mesh(new THREE.BoxGeometry(w, h, w * (0.8 + rnd(i) * 0.4)), toon(cores[i % 5])), Math.sin(a) * r, h / 2, Math.cos(a) * r, 0.04); m.rotation.y = a;
    const porta = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.8), new THREE.MeshBasicMaterial({ color: '#4a3024' })); porta.position.set(0, -h / 2 + 0.4, w * (0.4 + rnd(i) * 0.2) + 0.01); m.add(porta);
    const jan = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), new THREE.MeshBasicMaterial({ color: '#4a3024' })); jan.position.set(w * 0.25, h / 2 - 0.7, w * (0.4 + rnd(i) * 0.2) + 0.01); m.add(jan);
  }
  add(cidade, new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.1, 9, 12), pedraMats[0]), 0, 4.5, 0, 0.05);
  for (let k = 0; k < 8; k++) add(cidade, new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.6, 0.55), pedraMats[1]), Math.sin(k / 8 * 6.283) * 1.75, 9.3, Math.cos(k / 8 * 6.283) * 1.75, 0.03);
  add(cidade, new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 0.1, 24), toon('#c9a47a')), 0, 0.05, 0, 0);
}
// blocos que caem: cada um guarda onde está e para onde cai
const blocos = [];
function bloco(geo, mat, th, d, y, tipo, row, seed) {
  const m = new THREE.Mesh(geo, mat); m.rotation.order = 'YXZ'; contorno(m, 0.03); scene.add(m);
  const p = loc(th, 0, d, y);
  const torre = tipo === 'torre' || tipo === 'lintel';
  const t0 = torre ? 56.96 + (4 - row) * 0.1 + rnd(seed) * 0.25 : 54.32 + (3 - row) * 0.09 + rnd(seed) * 0.5;
  const base = row === 0 && !torre;
  const df = base ? d + 0.3 + rnd(seed + 1) * 0.4 : Math.min(14.6, RW + 1.0 + row * 0.7 + rnd(seed + 1) * 0.9);
  const thf = th + (rnd(seed + 2) - 0.5) * (base ? 0.01 : 0.06);
  blocos.push({ m, th, d, y, thf, df, yf: base ? 0.5 + rnd(seed + 3) * 0.1 : 0.55 + rnd(seed + 3) * 0.35, rx: base ? 0.25 + rnd(seed + 4) * 0.2 : 1.1 + rnd(seed + 4) * 0.6, rz: (rnd(seed + 5) - 0.5) * 0.9, ry: (rnd(seed + 6) - 0.5) * 0.8, t0, i: seed });
}
{
  const geoB = new THREE.BoxGeometry(1.84, RH, 1.4), geoA = new THREE.BoxGeometry(0.85, 0.8, 0.5);
  for (let k = 0; k < NS; k++) {
    if (k === 1 || k === NS - 1) continue;
    const th = k * STEP;
    for (let r = 0; r < 4; r++) { if (k === 0 && r < 2) continue; bloco(geoB, pedraMats[(k + r) % 3], th, RW, RH * r + RH / 2, k === 0 ? 'lintel' : 'muro', r, k * 13 + r); }
    bloco(geoA, pedraMats[(k + 1) % 3], th, RW + 0.45, HW + 0.4, k === 0 ? 'lintel' : 'muro', 3, k * 13 + 7);
  }
  // as duas torres do portão
  const geoT = new THREE.BoxGeometry(2.4, 1.6, 2.4), geoTA = new THREE.BoxGeometry(0.6, 0.7, 0.6);
  for (const s of [-1, 1]) {
    for (let r = 0; r < 5; r++) bloco(geoT, pedraMats[(r + (s > 0 ? 1 : 0)) % 3], s * TA, RW + 0.25, 1.6 * r + 0.8, 'torre', r, 500 + s * 50 + r);
    for (const [u, v] of [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]]) bloco(geoTA, pedraMats[2], s * TA + u / RW, RW + 0.25 + v, 8.35, 'torre', 4, 600 + s * 40 + (u > 0 ? 3 : 0) + (v > 0 ? 1 : 0));
  }
}
// portão: duas folhas de madeira que se fecham
const portas = [-1, 1].map(s => {
  const piv = new THREE.Group(); piv.position.set(s * 0.86, 0, RW + 0.45); scene.add(piv);
  const tx = textura('#8a5a34', g => { g.strokeStyle = 'rgba(50,30,20,.7)'; g.lineWidth = 12; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(i * 102 + 50, 0); g.lineTo(i * 102 + 50, 512); g.stroke(); } g.fillStyle = '#3a2a22'; g.fillRect(0, 120, 512, 30); g.fillRect(0, 360, 512, 30); }, 1);
  const m = add(piv, new THREE.Mesh(new THREE.BoxGeometry(0.86, 3.0, 0.15), toon('#ffffff', { map: tx })), -s * 0.43, 1.5, 0, 0.025);
  return { piv, m, s };
});
// poeira
const poCv = (() => { const c = canvas(256, 256), g = c.getContext('2d'); for (let i = 0; i < 7; i++) { const x = 70 + rnd(i) * 116, y = 80 + rnd(i * 3) * 100, r = 50 + rnd(i * 5) * 40, gr = g.createRadialGradient(x, y, 4, x, y, r); gr.addColorStop(0, 'rgba(226,192,140,0.95)'); gr.addColorStop(0.6, 'rgba(214,178,128,0.6)'); gr.addColorStop(1, 'rgba(214,178,128,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); } return c; })();
const poeiras = Array.from({ length: 80 }, (_, i) => {
  const m = sprite(poCv, 1, 1, { alphaTest: 0, depthWrite: false, opacity: 0 }); scene.add(m);
  const gate = i >= 58, pre = i >= 70;
  const th = gate ? (rnd(i * 3) - 0.5) * 0.6 : rnd(i * 3) * Math.PI * 2;
  return { m, th, d: RW + 0.6 + rnd(i * 5) * 2.4, t0: pre ? 52.96 + rnd(i) * 0.9 : gate ? 57.75 + rnd(i) * 0.3 : 55.5 + rnd(i) * 0.5, pre, gate, s: rnd(i * 7) };
});

// ——— a arca ———
const arca = new THREE.Group(); scene.add(arca);
{
  const ouro = toon('#e8b83a', { emissive: new THREE.Color('#5a3a00'), emissiveIntensity: 0.25 });
  add(arca, new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.6, 0.66), ouro), 0, 1.28, 0, 0.025);
  add(arca, new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 0.74), toon('#f2cc52')), 0, 1.62, 0, 0.02);
  for (const z of [-0.42, 0.42]) add(arca, new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.07, 0.07), toon('#b8862e')), 0, 1.12, z, 0.015);
  for (const s of [-1, 1]) { // querubins simples, de asas abertas para o centro
    add(arca, new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.32, 8), ouro), s * 0.4, 1.82, 0, 0.015);
    add(arca, new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), ouro), s * 0.4, 2.02, 0, 0.012);
    const asa = add(arca, new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.5), toon('#f6d660')), s * 0.24, 2.02, 0, 0.015); asa.rotation.z = s * 0.55;
  }
  for (const [x, z] of [[-0.48, -0.26], [0.48, -0.26], [-0.48, 0.26], [0.48, 0.26]]) add(arca, new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), ouro), x, 0.94, z, 0.01);
}

// ——— acampamento (z = 55..75) ———
const CZ = 62;
function tenda(x, z, r, cor1, cor2, rot = 0) {
  const t = textura(cor1, g => { g.fillStyle = cor2; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 26, 512); }, 1);
  const m = add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, r * 1.45, 4), toon('#ffffff', { map: t })), x, r * 0.72, z, 0.05); m.rotation.y = Math.PI / 4 + rot;
  const porta = new THREE.Mesh(new THREE.PlaneGeometry(r * 0.55, r * 0.8), new THREE.MeshBasicMaterial({ color: '#2a1d22' }));
  porta.position.set(x + Math.sin(rot) * r * 0.74, r * 0.4, z + Math.cos(rot) * r * 0.74); porta.rotation.y = rot; porta.rotation.x = -0.32; scene.add(porta);
}
[[-4.2, 57, 1.6, '#e6d3b0', '#8a5a34', 0.2], [4.6, 56, 1.5, '#d8c49a', '#a8423a', -0.3], [-8.5, 60, 1.5, '#e6d3b0', '#5e7fa8', 0.4], [8.8, 60, 1.6, '#e6d3b0', '#7a8a4a', -0.4],
  [-1.0, 52.5, 1.4, '#d8c49a', '#8a6a9a', 0], [-6.5, 66.5, 1.5, '#e6d3b0', '#c98a3a', 0.3], [6.5, 67, 1.5, '#d8c49a', '#a85e5e', -0.3], [-11, 70, 1.6, '#e6d3b0', '#4a6a8a', 0.5], [11, 71, 1.6, '#d8c49a', '#9a5a3a', -0.5],
  [-14, 63, 1.5, '#e6d3b0', '#6a8a7a', 0.6], [14, 64, 1.5, '#d8c49a', '#8a5a34', -0.6]].forEach(a => tenda(...a));

// ——— escada (cena "nada de escada") ———
const escada = new THREE.Group(); scene.add(escada);
{
  const mad = toon('#9a6a3a');
  for (const x of [-0.28, 0.28]) add(escada, new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.8, 0.08), mad), x, 1.9, 0, 0.015);
  for (let i = 0; i < 9; i++) add(escada, new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 0.06), mad), 0, 0.3 + i * 0.4, 0, 0.012);
}

// ——— luz (Deus só como luz) ———
const feixe = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.6, 14, 32, 1, true), somar('#fff0b0', 0)); feixe.geometry.translate(0, 7, 0); scene.add(feixe);
const halo = sprite(brilhoCv(255, 215, 140), 1, 1, { blending: THREE.AdditiveBlending, depthWrite: false, alphaTest: 0, opacity: 0 }); scene.add(halo);
const raiosLuz = Array.from({ length: 7 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 26), somar('#ffe0a0', 0)); m.geometry.translate(0, 13, 0); scene.add(m); return m; });
const faiscas = Array.from({ length: 24 }, (_, i) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.035, 0), new THREE.MeshBasicMaterial({ color: ['#ffc800', '#ffe070', '#ff9a30', '#fff2a0'][i % 4] })); scene.add(m); return m; });

// ——— personagens ———
const SAC = { pele: '#c9946a', manto: '#efe8d8', barra: '#3a5aa8', faixa: '#3a5aa8', capuz: '#f6f1e6' };
const ELENCO = {
  josue: { pele: '#c9946a', manto: '#3f7a6a', barra: '#e6c46a', faixa: '#8a5a2a', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  sold1: { pele: '#b98a62', manto: '#8a6a44', faixa: '#5a3a22', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  sold2: { pele: '#d9a87e', manto: '#5e7fa8', barra: '#e6d3b0', faixa: '#7a4a2a', cabelo: '#4a3020', estilo: 'curto' },
  esc1: { pele: '#c99a72', manto: '#a85e5e', barra: '#e6d3b0', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  esc2: { pele: '#e2b98f', manto: '#7a8a4a', faixa: '#b5603c', cabelo: '#6b4a30', estilo: 'longo' },
  sac1: { ...SAC, barba: '#4a3020' }, sac2: { ...SAC, pele: '#b98a62', barba: '#d8d0c0' }, sac3: { ...SAC, pele: '#d9a87e', barba: '#2a1d16' }, sac4: { ...SAC, pele: '#a87850', barba: '#3a2418' },
  guarda1: { pele: '#c99a72', manto: '#8a3a4a', barra: '#c99a4a', faixa: '#c99a4a', capacete: '#d0a24e', barba: '#2a1d16', estilo: 'curto' },
  guarda2: { pele: '#e2b98f', manto: '#6a3a6a', barra: '#c99a4a', capacete: '#d0a24e', cabelo: '#3a2418', estilo: 'curto' },
  pov1: { pele: '#d9a87e', manto: '#c98a3a', barra: '#5a3a22', capuz: '#a85e5e' },
  pov2: { pele: '#b98a62', manto: '#4a6a8a', faixa: '#e6c46a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  pov3: { pele: '#e2b98f', manto: '#8a6a9a', barra: '#e6d3b0', capuz: '#6a8a7a' },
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
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const CARREGA = { armL: 1.1, bendL: 1.6, armR: 1.1, bendR: 1.6 };
const PEITO = { armR: 0.75, bendR: -2.2 };
const ERGUE = { armL: 2.5, bendL: 0.3, armR: 2.5, bendR: 0.3 };
const LANCA_PRONTA = { armR: 1.0, bendR: 0.9, lanca: -0.45 };
const LANCA_DESCANSA = { armR: 0.3, bendR: 0.15, lanca: 0.06 };

// figurantes com desenhos prontos
const ROUPAS = ['#5e7fa8', '#a85e5e', '#7a8a4a', '#8a6a9a', '#c98a3a', '#4a6a8a', '#9a5a3a', '#6a8a7a'];
const CAB = ['#2a1d16', '#3a2418', '#1e1612', '#6b4a30', '#4a3020'];
const PELES = ['#d9a87e', '#c99a72', '#b98a62', '#e2b98f', '#a87850'];
const mkTx = (p, D) => { const cv = canvas(400, 500), g = cv.getContext('2d'); g.scale(0.5, 0.5); g.translate(100, 0); drawRobed(g, p, D); return tex(cv); };
const mkCard = () => { const geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return m; };
const ISR = Array.from({ length: 10 }, (_, i) => {
  const D = { pele: PELES[i % 5], manto: ROUPAS[(i + 3) % 8], barra: i % 2 ? '#e6d3b0' : null, faixa: i % 3 === 0 ? '#b5603c' : null, cabelo: CAB[i % 5], estilo: i % 3 === 1 ? 'longo' : 'curto', barba: i % 4 === 0 ? CAB[(i + 2) % 5] : null, capuz: i % 5 === 2 ? ROUPAS[(i + 5) % 8] : null };
  const lk = i % 2 ? -0.6 : 0.6;
  return {
    a: mkTx({ e: 'neutral', walk: 1.4, look: lk }, D), b: mkTx({ e: 'neutral', walk: -1.4, look: lk }, D),
    silA: mkTx({ e: 'focus', walk: 1.4, silencio: true }, D), silB: mkTx({ e: 'focus', walk: -1.4, silencio: true }, D),
    calmo: mkTx({ e: 'happy', look: lk }, D), foco: mkTx({ e: 'focus', look: 0 }, D), espanto: mkTx({ e: 'surprised', look: lk }, D),
    grita: mkTx({ e: 'grita', ...ERGUE }, D), acorda: mkTx({ e: 'boceja', armL: 2.7, bendL: 0.5, armR: 2.7, bendR: 0.5 }, D),
    paz: mkTx({ e: 'happy', brilho: 0.7, ...PEITO }, D),
  };
});
const SOLD = Array.from({ length: 3 }, (_, i) => {
  const D = { pele: PELES[(i + 2) % 5], manto: ['#8a6a44', '#5e7fa8', '#7a5a3a'][i], faixa: '#5a3a22', cabelo: CAB[i], estilo: 'curto', barba: i % 2 ? null : CAB[i + 1] };
  return { a: mkTx({ e: 'focus', walk: 1.4, ...LANCA_DESCANSA }, D), b: mkTx({ e: 'focus', walk: -1.4, ...LANCA_DESCANSA }, D), calmo: mkTx({ e: 'focus', ...LANCA_DESCANSA }, D), grita: mkTx({ e: 'grita', ...LANCA_DESCANSA, armL: 2.5, bendL: 0.3 }, D), espanto: mkTx({ e: 'surprised', ...LANCA_DESCANSA }, D) };
});
const SACS = Array.from({ length: 4 }, (_, i) => {
  const D = { ...SAC, pele: PELES[(i + 1) % 5], barba: ['#4a3020', '#d8d0c0', '#2a1d16', '#3a2418'][i] };
  return { a: mkTx({ e: 'focus', walk: 1.4, shofar: true }, D), b: mkTx({ e: 'focus', walk: -1.4, shofar: true }, D), sopra: mkTx({ e: 'focus', blink: true, shofar: true, sopra: 1 }, D),
    ca: mkTx({ e: 'focus', walk: 1.4, ...CARREGA }, D), cb: mkTx({ e: 'focus', walk: -1.4, ...CARREGA }, D), carrega: mkTx({ e: 'focus', ...CARREGA }, D), pronto: mkTx({ e: 'focus', shofar: true }, D) };
});
// a coluna da marcha: soldados, sacerdotes com chifres, a arca, o povo (dois lado a lado)
const FILA = [];
for (let k = 0; k < 26; k++) for (const j of [-1, 1]) {
  const tipo = k < 4 ? 'sold' : k < 8 ? 'sac' : k < 10 ? 'arca' : 'isr', n = FILA.length;
  const T = tipo === 'sold' ? SOLD[n % 3] : tipo === 'sac' || tipo === 'arca' ? SACS[n % 4] : ISR[n % 10];
  FILA.push({ k, j, tipo, T, m: mkCard(), n });
}
function figurante(o, x, z, map, luz, y = 0) { o.m.visible = true; o.m.position.set(x, y, z); o.m.material.map = map; o.m.material.needsUpdate = true; o.m.material.color.set(luz); encara(o.m); }
// s = metros percorridos pela frente da coluna (0 = no portão); anda = 0 parado, 1 andando
function marcha(t, s, L, anda = 1, sil = false) {
  for (const f of FILA) {
    const th = (s - f.k * SP) / RP, d = RP + f.j * 0.5, p = loc(th, 0, d);
    const fr = anda && Math.floor(t * 4 + f.k * 0.5 + (f.j > 0 ? 1 : 0)) % 2;
    let map;
    if (f.tipo === 'arca') map = anda ? (fr ? f.T.ca : f.T.cb) : f.T.carrega;
    else if (f.tipo === 'isr' && sil) map = anda ? (fr ? f.T.silA : f.T.silB) : f.T.foco;
    else map = anda ? (fr ? f.T.a : f.T.b) : (f.T.calmo || f.T.pronto);
    figurante(f, p[0], p[2], map, L, anda ? -Math.abs(Math.sin(t * 8 + f.n)) * 0.02 : 0);
  }
  const th = (s - 8.5 * SP) / RP, p = loc(th, 0, RP); arca.visible = true; arca.position.set(p[0], 0, p[2]); arca.rotation.set(0, th, 0);
}
// o povo reunido na frente da cidade (para o grito e depois)
function multidao(L, pick) {
  FILA.forEach((f, i) => {
    const row = Math.floor(i / 13), col = i % 13, th = (col - 6) * 0.085 + (row % 2) * 0.04, d = 18 + row * 1.0 + rnd(i) * 0.3;
    const p = loc(th, 0, d); figurante(f, p[0], p[2], pick(f), L);
  });
}

// ——— câmera ———
let treme = 0;
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a)), sx = treme ? Math.sin(t * 61) * treme : 0, sy = treme ? Math.sin(t * 47 + 1) * treme : 0;
  cam.position.set(lerp(p0[0], p1[0], k) + sx, lerp(p0[1], p1[1], k) + sy, lerp(p0[2], p1[2], k));
  cam.lookAt(lerp(l0[0], l1[0], k) + sx, lerp(l0[1], l1[1], k) + sy, lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1, l0, l1 || l0, fov]);
const thGap = k => (k + 0.5) * STEP; // vão entre duas ameias
const TG1 = thGap(-4), TG2 = thGap(-7), TS = 0.55, TAR = 0.8, TM = 1.05;
// Josué olhando a muralha (cena 4)
const C4 = [7.5, 1.8, 41.5], L4 = [-1, 3.6, 22];
const J4 = frente(C4, L4, 6.2, 0.35);
const C4b = [J4[0] + 0.62, 1.5, J4[1] + 3.1], L4b = [J4[0] + 0.05, 1.38, J4[1]];
// 1 · Jericó de longe; o portão se fecha; a muralha gigante
P(0, 2.68, [-10, 15, 50], [-7, 10.5, 38], [0, 3.5, 0], null, 50);
P(2.68, 5.35, [0, 1.8, 27], [0, 1.8, 25], [0, 4.0, 11], null, 50);
P(5.35, 7.0, loc(-0.3, -2.6, 20.5, 0.6), loc(-0.3, -2.2, 20.0, 0.6), loc(-0.3, -0.6, 11.4, 4.6), null, 60);
// 2 · os de dentro achando que estão seguros
P(7.0, 9.32, loc(TG1, 0, 16.6, 7.4), loc(TG1, 0, 16.0, 7.35), loc(TG1, 0, 10.9, 7.0), null, 46);
// 3 · Josué e a galera do lado de fora; "e agora?"
P(9.32, 12.9, C4, [7.0, 1.8, 40.5], L4, null, 46);
P(12.9, 14.52, C4b, [C4b[0] - 0.05, 1.5, C4b[2] - 0.3], L4b, null, 40);
// 4 · a ordem (luz); nada de ataque; nada de escada
P(14.52, 16.45, [0.3, 1.55, CZ + 4.6], [0.3, 1.55, CZ + 4.1], [0, 2.1, CZ], null, 46);
P(16.45, 17.6, [0.15, 1.5, CZ + 6.2], [0.15, 1.5, CZ + 5.9], [0.15, 1.35, CZ], null, 46);
P(17.6, 19.04, [0, 1.8, CZ + 6.2], [0, 1.8, CZ + 5.9], [0, 1.75, CZ], null, 46);
// 5 · marchar em volta, um dia de cada vez, seis dias; em silêncio
P(19.04, 21.2, [0, 15, 50], [0, 15, 48], [0, 3, 0], null, 55);
P(21.2, 23.84, [0, 15, 48], [0, 15, 46], [0, 3, 0], null, 55);
P(23.84, 24.92, loc(TS, 0, 21.8, 1.5), loc(TS, 0.8, 21.8, 1.5), loc(TS, 0, 15, 1.35), loc(TS, 0.8, 15, 1.35), 44);
// 6 · os sacerdotes com a arca; as trombetas de chifre
P(24.92, 26.85, loc(TAR, -0.9, 23.5, 1.7), loc(TAR, 0.6, 23.5, 1.7), loc(TAR, -0.9, 15, 1.5), loc(TAR, 0.6, 15, 1.5), 46);
P(26.85, 28.94, loc(TAR, 2.0, 20.6, 1.6), loc(TAR, 2.5, 20.6, 1.6), loc(TAR, 2.0, 15, 1.5), loc(TAR, 2.5, 15, 1.5), 44);
// 7 · dando volta; os de cima encarando; parece que nada acontece
P(28.94, 32.3, loc(TM, -2, 28, 3.4), loc(TM, 1, 28, 3.4), loc(TM, -2, 13, 1.8), loc(TM, 1, 13, 1.8), 50);
P(32.3, 34.24, loc(TG2, 0, 17.4, 5.8), loc(TG2, 0, 17.0, 5.7), loc(TG2, 0, 10.9, 7.3), null, 46);
P(34.24, 36.6, [-24, 17, 36], [-22, 16, 34], [0, 2, 0], null, 50);
P(36.6, 38.88, loc(TG2 + STEP, 0, 14.6, 7.6), loc(TG2 + STEP, 0, 14.3, 7.55), loc(TG2 + STEP, 0, 10.9, 7.3), null, 42);
// 8 · sétimo dia: acordam cedo; sete voltas; Josué segura todo mundo
P(38.88, 40.8, [0, 1.7, CZ + 13], [0, 1.7, CZ + 12], [0, 3.2, 20], null, 50);
const ORB = t => { const a = lerp(-0.5, 0.5, ease(t, 40.8, 43.0)); return [Math.sin(a) * 44, 19, Math.cos(a) * 44]; };
const JF = [-1.4, 19.6]; // Josué na frente da cidade
P(43.0, 45.2, [JF[0] + 0.5, 1.5, JF[1] + 3.3], [JF[0] + 0.45, 1.5, JF[1] + 3.0], [JF[0] + 0.05, 1.45, JF[1]], null, 42);
P(45.2, 47.49, [0.4, 2.6, 27.5], [0.4, 2.5, 26.8], [0.4, 2.2, 14], null, 46);
// 9 · a hora: as trombetas estouram, o povo grita
P(47.49, 48.9, [JF[0] + 0.5, 1.5, JF[1] + 3.0], [JF[0] + 0.5, 1.5, JF[1] + 2.8], [JF[0] + 0.05, 1.45, JF[1]], null, 42);
P(48.9, 50.3, [0.52, 1.6, 24.0], [0.52, 1.6, 23.6], [0.52, 1.55, 19.5], null, 44);
P(50.3, 51.92, [0, 2.0, 27.5], [0, 2.0, 27.0], [0, 2.6, 12], null, 46);
// 10 · as muralhas caem sozinhas; as torres cedem de uma vez
P(51.92, 55.7, [10, 8.5, 45], [8.5, 7.8, 42], [0, 3.5, 0], null, 50);
P(55.7, 58.64, [-6.5, 3.4, 27], [-6.2, 3.4, 28], [0.2, 4.2, 10.5], null, 52);
// 11 · o silêncio depois; não foi força, foi presença
P(58.64, 61.6, [0, 9, 47], [0, 8.4, 44], [0, 1.5, 0], null, 48);
P(61.6, DUR, [0.05, 1.6, 26.6], [0.05, 1.6, 26.0], [0, 1.9, 19], null, 46);

const AMB = {
  manha: { top: '#4a7ac8', hor: '#f6d29a', sol: 0, est: 0, sd: [0.3, 0.2, -1], hs: '#fff0d8', hg: '#a08460', hi: 2.3, kc: '#ffe2b8', ki: 2.1, luz: '#fff2e0' },
  dia: { top: '#3f80d8', hor: '#f2e0b8', sol: 0, est: 0, sd: [0, .3, 1], hs: '#fff4e6', hg: '#a08460', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },
  tenso: { top: '#4a6aa8', hor: '#e8c89a', sol: 0, est: 0, sd: [0, .3, 1], hs: '#f2e8dc', hg: '#8a7460', hi: 2.2, kc: '#f2e0c8', ki: 1.9, luz: '#f6eee4' },
  tarde: { top: '#4a5aa0', hor: '#f4a868', sol: 0, est: 0, sd: [0, .3, 1], hs: '#ffd8b0', hg: '#7a5a48', hi: 2.2, kc: '#ffc090', ki: 2.0, luz: '#ffe6d0' },
  noite: { top: '#0e1638', hor: '#2c3a6a', sol: 0, est: 1, sd: [0, -.3, -1], hs: '#8a9ad0', hg: '#2a2a40', hi: 1.4, kc: '#a8b8e8', ki: 0.7, luz: '#a8b4d8' },
  alvorada: { top: '#3a4a90', hor: '#ffb070', sol: 1, est: 0, sd: [0, 0.03, -1], hs: '#ffd8b8', hg: '#6a5050', hi: 2.0, kc: '#ffb888', ki: 1.7, luz: '#ffe0cc' },
  poeira: { top: '#7a90b8', hor: '#e8c898', sol: 0, est: 0, sd: [0, .3, 1], hs: '#fff0dc', hg: '#a08460', hi: 2.3, kc: '#ffe8c8', ki: 2.0, luz: '#fff2e2' },
  presenca: { top: '#4a5aa8', hor: '#ffd090', sol: 0, est: 0, sd: [0, .3, 1], hs: '#fff0d0', hg: '#9a7a58', hi: 2.4, kc: '#ffd8a0', ki: 2.0, luz: '#fff0dc' },
};
function ambiente(a, b = a, k = 0) {
  const c = (x, y) => mixc(x, y, k);
  skyMat.uniforms.top.value.set(c(a.top, b.top)); skyMat.uniforms.hor.value.set(c(a.hor, b.hor)); skyMat.uniforms.sol.value = lerp(a.sol, b.sol, k); skyMat.uniforms.estrelas.value = lerp(a.est, b.est, k);
  skyMat.uniforms.sd.value.set(...(k < .5 ? a.sd : b.sd));
  hemi.color.set(c(a.hs, b.hs)); hemi.groundColor.set(c(a.hg, b.hg)); hemi.intensity = lerp(a.hi, b.hi, k); key.color.set(c(a.kc, b.kc)); key.intensity = lerp(a.ki, b.ki, k);
  key.position.set(-5, 9, 9);
  return c(a.luz, b.luz);
}
// um dia passando: fase 0..1 (0 nascer, 0.7 pôr, depois noite até o próximo nascer); o sol cruza o alto do quadro
function ciclo(f) { // luz contínua: dia claro e noite azul suave, sem cortes
  const luz = 0.4 + 0.6 * (0.5 + 0.5 * Math.cos(2 * Math.PI * (f - 0.35))); // 1 ao meio-dia; a noite fica num crepúsculo azul, sem escuro total
  const N = { ...AMB.noite, hi: 1.8, ki: 1.0 };
  const L = luz > 0.5 ? ambiente(AMB.tarde, AMB.dia, (luz - 0.5) * 2) : ambiente(N, AMB.tarde, luz * 2);
  skyMat.uniforms.estrelas.value = clamp(1 - luz * 2.5) * 0.7;
  const k = clamp(f / 0.7), el = Math.sin(Math.PI * k) * 0.2, az = lerp(-0.3, 0.3, k);
  skyMat.uniforms.sol.value = clamp(Math.sin(Math.PI * k) * 3) * (f < 0.7 ? 1 : 0); skyMat.uniforms.sd.value.set(Math.sin(az), Math.sin(el), -Math.cos(az));
  return mixc(L, '#ffffff', 0);
}
function cicloAntigo(f) {
  let L;
  if (f < 0.7) {
    const k = f / 0.7;
    L = k < 0.18 ? ambiente(AMB.alvorada, AMB.dia, k / 0.18) : k > 0.82 ? ambiente(AMB.dia, AMB.tarde, (k - 0.82) / 0.18) : ambiente(AMB.dia);
    const el = 0.02 + Math.sin(Math.PI * k) * 0.2, az = lerp(-0.3, 0.3, k);
    skyMat.uniforms.sol.value = 1; skyMat.uniforms.sd.value.set(Math.sin(az), Math.sin(el), -Math.cos(az));
    key.position.set(Math.sin(az) * 20, 4 + Math.sin(el) * 30, -Math.cos(az) * 10 + 12);
  } else {
    const k = (f - 0.7) / 0.3;
    L = k < 0.35 ? ambiente(AMB.tarde, AMB.noite, k / 0.35) : k > 0.7 ? ambiente(AMB.noite, AMB.alvorada, (k - 0.7) / 0.3) : ambiente(AMB.noite);
    skyMat.uniforms.sol.value = 0;
  }
  return L;
}
const veu = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0, depthTest: false, depthWrite: false }));
veu.position.z = -0.3; veu.renderOrder = 999; cam.add(veu);

// voltas da marcha: a trilha fica marcada a cada volta
const DIAS1 = [21.2, 22.44], DIAS = 6;
function diaLapso(t) { // dias que já passaram (contínuo): seis ciclos iguais de 0,44 s
  if (t < DIAS1[0]) return 0;
  return Math.min(DIAS, (t - DIAS1[0]) / ((23.84 - DIAS1[0]) / DIAS));
}
function sMarcha(t) { // metros andados pela frente da coluna
  const s0 = 3;
  if (t < 19.64) return s0;
  if (t < 21.2) return s0 + (t - 19.64) * 1.4;
  return s0 + 2.2 + (t - 21.2) * 6.5; // anda sempre, 0,2 m por quadro: a coluna fica na frente da cidade
}
function quedas(t) {
  const shake = t > 52.96 && t < 54.6 ? 0.04 : 0;
  for (const b of blocos) {
    const k = clamp((t - b.t0) / 0.95);
    const th = lerp(b.th, b.thf, k), d = lerp(b.d, b.df, sm(k)), y = lerp(b.y, b.yf, k * k);
    const p = loc(th, 0, d, y);
    const j = shake && k === 0 ? Math.sin(t * 70 + b.i) * shake : 0;
    b.m.position.set(p[0] + j, p[1] + Math.abs(j) * 0.5, p[2] - j);
    b.m.rotation.set(lerp(0, b.rx, sm(k)), th + lerp(0, b.ry, k), lerp(0, b.rz, k));
  }
  const fecha = ease(t, 4.40, 4.92);
  for (const pt of portas) {
    const ab = (1 - fecha) * pt.s * Math.PI / 2 * -1;
    const cai = clamp((t - 57.1) / 0.9);
    pt.piv.rotation.set(cai * cai * 1.45, ab, 0);
  }
}
function poeira(t, maxS = 99) {
  for (const p of poeiras) {
    const vida = p.pre ? 1.2 : p.gate ? 1.1 : 1.8, k = clamp((t - p.t0) / vida);
    if (t < p.t0 || k >= 1) { p.m.visible = false; continue; }
    const pos = loc(p.th, 0, p.d + k * 1.2, (p.pre ? 0.3 : 0.4) + k * (p.pre ? 0.6 : 0.8 + p.s * 0.6));
    p.m.visible = true; p.m.position.set(...pos); p.m.quaternion.copy(cam.quaternion);
    const sc = Math.min(maxS, p.pre ? 1.0 + k * 1.2 : 1.6 + k * (1.6 + p.s * 1.2)); p.m.scale.set(sc, sc * 0.6, 1);
    p.m.material.opacity = (p.pre ? Math.sin(k * Math.PI) * 0.8 : Math.sin(k * Math.PI) * (p.gate ? 0.3 : 0.42));
  }
}
function luzDivina(x, y, z, k, tam = 7, comFeixe = false) {
  halo.visible = k > 0.01; halo.position.set(x, y, z); halo.scale.set(tam, tam, 1); halo.material.opacity = 0.75 * k; halo.quaternion.copy(cam.quaternion);
  if (comFeixe) { feixe.position.set(x, 0, z); feixe.material.opacity = 0.22 * k; }
}

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  treme = t > 4.9 && t < 5.15 ? 0.02 : t > 50.6 && t < 51.92 ? 0.025 : t > 52.96 && t < 55.7 ? (t < 54.32 ? 0.05 : 0.09 * (1 - ease(t, 54.9, 55.7)) + 0.02) : t > 56.96 && t < 58.3 ? 0.07 * (1 - ease(t, 57.7, 58.3)) : 0;
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  if (t >= 40.8 && t < 43.0) { const p = ORB(t); cam.position.set(...p); cam.lookAt(0, 2, 0); cam.fov = 52; cam.updateProjectionMatrix(); }
  ceu.position.copy(cam.position);
  // luz e céu
  let L;
  if (t < 7.0) L = ambiente(AMB.manha);
  else if (t < 19.04) L = ambiente(AMB.dia);
  else if (t < 21.2) L = ambiente(AMB.dia);
  else if (t < 23.84) L = ciclo((diaLapso(t) + 0.35) % 1); // começa e termina no meio-dia: sem salto na entrada nem na saída
  else if (t < 38.88) L = ambiente(AMB.dia);
  else if (t < 40.8) { L = ambiente(AMB.alvorada); skyMat.uniforms.sd.value.set(0, lerp(0.1, 0.2, ease(t, 38.9, 40.8)), -1); }
  else if (t < 43.0) L = ambiente(AMB.alvorada, AMB.dia, ease(t, 40.8, 42.2));
  else if (t < 51.92) L = ambiente(AMB.tenso);
  else if (t < 61.6) L = ambiente(AMB.poeira);
  else L = ambiente(AMB.poeira, AMB.presenca, ease(t, 64.4, 65.4));
  const chave = [[13.2, 14.52], [43.4, 45.2], [47.9, 48.9], [64.9, DUR]].some(([a, b]) => t >= a && t < b);
  const B = s => !chave && blinkAt(t, s);
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const f of FILA) f.m.visible = false;
  arca.visible = false; escada.visible = false; halo.visible = false; feixe.material.opacity = 0; luzP.intensity = 0;
  raiosLuz.forEach(r => r.material.opacity = 0); faiscas.forEach(f => f.visible = false);
  quedas(t);
  const dl = t < 40.8 ? diaLapso(t) : DIAS + 7 * ease(t, 40.8, 43.0);
  trilhaMat.color.set(mixc(chaoCor, '#a87448', Math.min(1, dl / 13) * 0.85));
  poeira(t, 99);

  if (t < 7.0) {
    // ——— 1 · Jericó, toda fechada; a muralha gigante (duas pessoas pequenas ao pé dela dão a escala) ———
    if (t >= 5.35) for (const [i, u, d] of [[20, -1.3, 12.7], [21, -0.4, 12.9]]) { const p = loc(-0.3, u, d), f = FILA[i]; figurante(f, p[0], p[2], f.T.espanto, L); }
  } else if (t < 9.32) {
    // ——— 2 · os de Jericó, no alto, tranquilos ———
    const a = loc(TG1, -0.5, 10.75, HW), b = loc(TG1, 0.55, 10.75, HW);
    pessoa('guarda1', a[0], a[2], { e: 'happy', blink: B(11), look: 0.6, armL: 0.9, bendL: -2.4, ...LANCA_DESCANSA, lean: -4 }, L, HW);
    pessoa('guarda2', b[0], b[2], { e: t > 8.0 ? 'happy' : 'neutral', blink: B(12), look: -0.6, armR: t > 8.0 ? 2.2 + Math.sin(t * 9) * 0.25 : 0.3, bendR: 0.5, armL: 0.9, bendL: -2.4 }, L, HW);
  } else if (t < 12.9) {
    // ——— 3 · Josué e a galera olhando a muralha ———
    const galera = t >= 11.0;
    pessoa('josue', J4[0], J4[1], { e: 'focus', blink: B(1), look: 0.8 }, L);
    const pos = [[7.2, 2.2], [7.6, 0.4], [8.6, 1.6], [8.4, -0.4], [9.4, 0.8], [9.8, 2.4], [10.2, -0.2], [10.8, 1.2]];
    pos.forEach(([dd, lat], i) => { const p = frente(C4, L4, dd, lat); const f = FILA[20 + i]; figurante(f, p[0], p[1], galera ? f.T.espanto : f.T.foco, L); });
  } else if (t < 14.52) {
    pessoa('josue', J4[0], J4[1], { e: t > 13.2 ? 'confuso' : 'focus', blink: B(1), look: -0.6, armR: t > 13.25 ? 2.75 : 0.2, bendR: t > 13.25 ? 1.2 : 0.12 }, L);
  } else if (t < 16.45) {
    // ——— 4 · a ordem chega como luz ———
    const k = ease(t, 14.96, 15.5);
    luzDivina(0, 3.2, CZ - 1.2, k * 0.7, 3.4, false);
    luzP.position.set(0, 3.2, CZ + 1.2); luzP.intensity = 1.5 * k;
    pessoa('josue', 0, CZ, { e: t > 15.9 ? 'focus' : t > 14.96 ? 'surprised' : 'neutral', blink: B(1), look: 0, brilho: 0.6 * k, ...(t > 15.9 ? PEITO : {}) }, mixc(L, '#fff2d0', 0.4 * k));
  } else if (t < 17.6) {
    // nada de ataque: Josué faz sinal; as lanças descansam
    const baixa = ease(t, 16.56, 16.9);
    pessoa('josue', -0.75, CZ, { e: talk(t, 16.5, 17.3) ? 'talk' : 'focus', blink: B(1), look: 1, armR: 1.6, bendR: -0.2 }, L);
    for (const [k, x, z] of [['sold1', 0.2, CZ - 0.1], ['sold2', 1.0, CZ - 0.35]]) pessoa(k, x, z, { e: baixa > 0.5 ? 'surprised' : 'focus', blink: B(x * 10), look: -1, armR: lerp(1.0, 0.3, baixa), bendR: lerp(0.9, 0.15, baixa), lanca: lerp(-0.45, 0.06, baixa) }, L);
  } else if (t < 19.04) {
    // nada de escada: deitam a escada no chão
    const k = ease(t, 17.72, 18.4);
    escada.visible = true; escada.position.set(0, 0, CZ - 0.25); escada.rotation.set(-1.5 * k * k, 0, 0);
    pessoa('esc1', -0.62, CZ, { e: k > 0.3 ? 'surprised' : 'focus', blink: B(5), look: 1, armR: lerp(1.2, 0.3, k), bendR: lerp(0.4, 0.12, k) }, L);
    pessoa('esc2', 0.62, CZ, { e: k > 0.3 ? 'confuso' : 'focus', blink: B(6), look: -1, armL: lerp(1.2, 0.3, k), bendL: lerp(0.4, 0.12, k) }, L);
  } else if (t < 23.84) {
    // ——— 5 · a marcha em volta da cidade, dia após dia ———
    marcha(t, sMarcha(t), L, t > 19.64 ? 1 : 0, true);
  } else if (t < 24.92) {
    // em silêncio: dedo nos lábios, andando
    for (const [k, u, dd, ph] of [['pov1', -0.85, 15.25, 0], ['pov2', 0, 14.7, 1.6], ['pov3', 0.85, 15.25, 3.1]]) {
      const uu = u + (t - 23.84) * 0.75, p = loc(TS, uu, dd), w = passo(t, 7, ph);
      pessoa(k, p[0], p[2], { e: 'focus', blink: B(u * 7 + 3), look: 1, silencio: true, walk: w.walk, bob: w.bob }, L);
    }
  } else if (t < 26.85) {
    // ——— 6 · os sacerdotes levando a arca ———
    const uc = -1.2 + (t - 24.92) * 1.0, w = passo(t, 7);
    const pa = loc(TAR, uc, RP); arca.visible = true; arca.position.set(pa[0], 0, pa[2]); arca.rotation.set(0, TAR, 0);
    const p1 = loc(TAR, uc - 1.2, RP), p2 = loc(TAR, uc + 1.2, RP);
    pessoa('sac1', p1[0], p1[2], { e: 'focus', blink: B(21), look: 1, ...CARREGA, walk: w.walk, bob: w.bob }, L);
    pessoa('sac2', p2[0], p2[2], { e: t > 26.3 ? 'happy' : 'focus', blink: B(22), look: 1, ...CARREGA, walk: w.walk + 1.5, bob: w.bob }, L);
  } else if (t < 28.94) {
    // tocando os chifres de vez em quando
    const sopra = Math.max(ease(t, 27.2, 27.35) * (1 - ease(t, 27.75, 27.95)), ease(t, 28.0, 28.15) * (1 - ease(t, 28.6, 28.8)));
    const uc = 2.0 + (t - 26.85) * 0.3, w = passo(t, 5);
    const p1 = loc(TAR, uc - 0.45, RP + 0.25), p2 = loc(TAR, uc + 0.45, RP - 0.2);
    pessoa('sac3', p1[0], p1[2], { e: 'focus', blink: sopra > 0.2 || B(23), shofar: true, sopra, walk: w.walk, bob: w.bob }, L);
    pessoa('sac4', p2[0], p2[2], { e: 'focus', blink: sopra > 0.2 || B(24), shofar: true, sopra, walk: w.walk + 1.4, bob: w.bob }, L);
  } else if (t < 32.3) {
    // ——— 7 · todo mundo dando volta ———
    marcha(t, TM * RP + 14 + (t - 28.94) * 1.3, L, 1, false);
  } else if (t < 34.24) {
    // os de Jericó encarando de cima
    const a = loc(TG2, -0.45, 11.0, HW), b = loc(TG2, 0.5, 11.0, HW);
    pessoa('guarda1', a[0], a[2], { e: 'focus', blink: B(11), look: 0.4, armL: 0.9, bendL: -2.4, ...LANCA_DESCANSA, lean: 5 }, L, HW);
    pessoa('guarda2', b[0], b[2], { e: t > 33.4 ? 'angry' : 'focus', blink: B(12), look: -0.4, armL: 0.9, bendL: -2.4, armR: 0.9, bendR: -2.4, lean: -5 }, L, HW);
  } else if (t < 36.6) {
    // parece que nada acontece
    marcha(t, 8 + (t - 34.24) * 1.3, L, 1, false);
  } else if (t < 38.88) {
    // o guarda boceja
    const g = loc(TG2 + STEP, 0, 10.9, HW);
    pessoa('guarda2', g[0], g[2], { e: t > 37.0 && t < 38.3 ? 'boceja' : 'tired', blink: B(12), look: 0.5, armL: t > 37.0 && t < 38.3 ? 2.6 : 0.9, bendL: t > 37.0 && t < 38.3 ? 0.9 : -2.4, armR: 0.3 }, L, HW);
  } else if (t < 40.8) {
    // ——— 8 · sétimo dia: o sol nasce atrás de Jericó; acordam cedo ———
    const acorda = t >= 40.16;
    const pos = [[-1.3, CZ + 6.2], [1.3, CZ + 6.0], [-2.2, CZ + 4.8], [2.2, CZ + 4.6], [-0.5, CZ + 4.2], [0.6, CZ + 3.8], [-2.9, CZ + 3.0], [3.0, CZ + 3.2]];
    pos.forEach(([x, z], i) => { const f = FILA[20 + i]; figurante(f, x, z, acorda ? f.T.acorda : f.T.foco, L); });
    pessoa('josue', 0.0, CZ + 7.2, { e: acorda ? 'happy' : 'focus', blink: B(1), look: 0, ...(acorda ? { armL: 2.7, bendL: 0.5, armR: 2.7, bendR: 0.5 } : {}) }, L);
  } else if (t < 43.0) {
    // sete voltas
    marcha(t, 5 + (t - 40.8) * 16, L, 1, false);
  } else if (t < 45.2) {
    // Josué manda segurar até a hora certa
    const ergue = t >= 43.52;
    pessoa('josue', JF[0], JF[1], { e: talk(t, 43.5, 44.8) ? 'talk' : 'focus', blink: B(1), look: 0, armR: ergue ? 2.55 : 0.2, bendR: ergue ? 0.15 : 0.12 }, L);
  } else if (t < 47.49) {
    // todos esperando: chifres prontos na boca
    const sacs = [[-1.05, 20.6], [-0.25, 20.8], [0.55, 20.7], [1.35, 20.6]];
    sacs.forEach(([x, z], i) => { const f = FILA[8 + i * 2]; figurante(f, x + 0.4, z, f.T.pronto, L); });
    const pos = [[-2.2, 19.4], [-1.4, 19.2], [-0.6, 19.3], [0.2, 19.2], [1.0, 19.3], [1.8, 19.2], [2.7, 19.4], [-1.8, 18.2], [-0.9, 18.1], [0, 18.0], [0.9, 18.1], [1.8, 18.2], [2.6, 18.3]];
    pos.forEach(([x, z], i) => { const f = FILA[20 + i]; figurante(f, x + 0.4, z, f.T.foco, L); });
  } else if (t < 48.9) {
    // ——— 9 · chegou o momento: Josué baixa o braço ———
    const vai = t >= 48.24;
    pessoa('josue', JF[0], JF[1], { e: vai ? 'grita' : 'focus', blink: false, look: 0, armR: vai ? lerp(2.55, 1.35, ease(t, 48.24, 48.4)) : 2.55, bendR: vai ? 0.0 : 0.15, armL: vai ? 0.6 : 0.2, bendL: vai ? 0.4 : 0.12 }, L);
  } else if (t < 50.3) {
    // as trombetas estouram
    const sopra = ease(t, 48.96, 49.1) * (0.8 + 0.2 * Math.sin(t * 30));
    pessoa('sac1', 0.1, 19.5, { e: 'focus', blink: true, shofar: true, sopra }, L);
    pessoa('sac3', 0.95, 19.4, { e: 'focus', blink: true, shofar: true, sopra }, L);
  } else if (t < 51.92) {
    // o povo grita junto
    const grita = t >= 50.32;
    const pos = [[-1.05, 21.4], [-0.35, 21.5], [0.35, 21.45], [1.05, 21.4], [-1.25, 20.3], [-0.42, 20.35], [0.42, 20.3], [1.25, 20.3], [-0.8, 19.2], [0, 19.15], [0.8, 19.2]];
    pos.forEach(([x, z], i) => { const f = FILA[(i < 4 ? 0 : 20) + i]; figurante(f, x, z, grita ? f.T.grita : f.T.foco, L); });
  } else if (t < 55.7) {
    // ——— 10 · as muralhas caem sozinhas ———
    multidao(L, f => t < 54.0 ? (f.T.grita || f.T.pronto) : (f.T.espanto || f.T.pronto));
  } else if (t < 58.64) {
    // as torres do portão cedem de uma vez (sem ninguém por perto)
  } else if (t < 61.6) {
    // ——— 11 · o silêncio depois ———
    multidao(L, f => f.T.espanto || f.T.pronto);
  } else {
    // não foi força; foi presença
    const pres = ease(t, 64.96, 65.5), forca = t >= 63.64;
    luzDivina(0, 5.4, 15.5, pres, 9);
    raiosLuz.forEach((r, i) => { r.position.set(0, 5.4, 15.2); r.lookAt(cam.position); r.rotateZ((i - 3) * 0.32 + Math.PI); r.material.opacity = 0.09 * pres; });
    const Lq = mixc(L, '#ffe2b0', 0.3 * pres);
    pessoa('sold1', -0.9, 19.2, { e: forca ? 'focus' : 'surprised', blink: B(7), look: forca ? 0.3 : 0, armR: forca ? 0.3 : 1.0, bendR: forca ? 0.15 : 0.9, lanca: forca ? lerp(-0.45, 0.06, ease(t, 63.64, 64.0)) : -0.45, brilho: 0.6 * pres }, Lq);
    pessoa('josue', 0, 19.4, { e: pres > 0.3 ? 'happy' : 'surprised', blink: B(1), look: 0, ...(t > 64.9 ? PEITO : {}), brilho: 0.7 * pres }, Lq);
    pessoa('pov3', 0.9, 19.2, { e: pres > 0.3 ? 'happy' : 'surprised', blink: B(3), look: -0.3, ...(t > 65.0 ? PEITO : {}), brilho: 0.6 * pres }, Lq);
    faiscas.forEach((f, i) => { if (t < 65.1) return; const kk = ((t - 65.1) * 0.35 + rnd(i)) % 1; f.visible = true; f.position.set((rnd(i * 3) - 0.5) * 3.0, 2.3 + kk * 1.4, 18.6 + rnd(i * 7) * 0.4); f.rotation.set(t * 3 + i, t * 2, 0); f.scale.setScalar(1 - kk * 0.6); });
  }
  for (const c of Object.values(cards)) if (c.m.visible) encara(c.m);
  veu.material.color.set('#000000');
  veu.material.opacity = ease(t, 65.55, 66.05);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
