// 009 · Davi e Golias — estilo Cartoon 3D. Sem texto, letras ou números. Sem sangue nem ferimento: o gigante só cai, tonto.
// Linha do tempo = narração (009_davi-golias.mp3); cada evento cai no segundo da palavra dele.
// O vale em (0,0,0): o morro de Israel em z = +14 e o dos filisteus em z = -14 (troncos de cone alongados em x), o riacho em z = 0.
// O pasto da lembrança (leão e urso) fica longe, em x = 200.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 61.68;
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
const sprite = (cv, w, h, extra = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, alphaTest: 0.02, side: THREE.DoubleSide, ...extra }));
const encara = m => { m.rotation.set(0, Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z), 0); };
const textura = (cor, pinta, rep) => { const c = canvas(512, 512), g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 512, 512); pinta(g); const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t; };
const brilhoCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, `rgba(${r},${g2},${b},1)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };
const glowMat = (cv, o = 0) => new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false });

// ——— céu (segue a câmera) ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sol: { value: 0 }, sd: { value: new THREE.Vector3(0, 0.1, -1) } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sd; uniform float sol; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); vec3 c = mix(hor, top, pow(y, .55));
      float d = dot(v, normalize(sd));
      c += vec3(1.,.55,.25)*smoothstep(.95,.9985,d)*sol*.5;
      c = mix(c, vec3(1.,.93,.6), smoothstep(.9982,.9988,d)*sol);
      gl_FragColor = vec4(c,1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);

// ——— chão, morros, riacho ———
const chaoTx = textura('#c9b47e', g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '110,120,60'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 0.2);
{ const chao = new THREE.Mesh(new THREE.PlaneGeometry(1000, 1000), toon('#ffffff', { map: chaoTx })); chao.rotation.x = -Math.PI / 2; scene.add(chao); }
const HZ = 14, RT = 5.5, RB = 7, HH = 2.6, SX = 2.6;
const alt = (x, z) => { if (Math.abs(x) > 60) return 0; let h = 0; for (const zc of [HZ, -HZ]) { const r = Math.hypot(x / SX, z - zc); h = Math.max(h, r < RT ? HH : r < RB ? HH * (RB - r) / (RB - RT) : 0); } return h; };
for (const [zc, cor] of [[HZ, '#9aa860'], [-HZ, '#b49a6a']]) {
  const m = add(scene, new THREE.Mesh(new THREE.CylinderGeometry(RT, RB, HH, 56), toon(cor)), 0, HH / 2, zc, 0.02); m.scale.x = SX;
  const topo = new THREE.Mesh(new THREE.CircleGeometry(RT - 0.05, 56), toon(zc > 0 ? '#c8c890' : '#d8bc8c', { map: chaoTx })); topo.rotation.x = -Math.PI / 2; topo.scale.x = SX; topo.position.set(0, HH + 0.01, zc); scene.add(topo);
}
function colinas(cx, cz, seed, r0 = 70) {
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2 + rnd(seed + i), r = r0 + rnd(seed + i * 7) * 40, h = 10 + rnd(seed + i * 9) * 14;
    add(scene, new THREE.Mesh(new THREE.ConeGeometry(24 + rnd(seed + i * 2) * 16, h, 8), toon(['#9aa86a', '#8a9a5e', '#b0a070'][i % 3])), cx + Math.sin(a) * r, h / 2 - 1, cz + Math.cos(a) * r, 0.4);
  }
}
colinas(0, 0, 1); colinas(200, 0, 40);
function arbusto(x, z, s = 1, seed = 1) { const m = add(scene, new THREE.Mesh(new THREE.IcosahedronGeometry(0.55 * s, 0), toon(['#5f8a3a', '#6e9a44', '#4f7a34'][seed % 3])), x, alt(x, z) + 0.35 * s, z, 0.03); m.scale.y = 0.7; m.rotation.y = seed; }
function arvore(x, z, s = 1) {
  const y = alt(x, z);
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.22 * s, 0.34 * s, 3.2 * s, 8), toon('#7a5432')), x, y + 1.6 * s, z, 0.035);
  for (const [u, v, w, r] of [[0, 3.6, 0, 1.5], [-1.0, 3.2, 0.3, 1.1], [1.0, 3.3, -0.2, 1.15], [0.2, 4.3, -0.3, 1.0]]) add(scene, new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), toon('#5a8a3a')), x + u * s, y + v * s, z + w * s, 0.05);
}
const aguaTx = textura('#4a90c8', g => { g.strokeStyle = 'rgba(220,240,255,.55)'; g.lineWidth = 6; for (let i = 0; i < 14; i++) { const y = rnd(i) * 512, x = rnd(i * 3) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y - 10, x + 90, y); g.stroke(); } }, 1);
aguaTx.repeat.set(24, 1);
const agua = new THREE.Mesh(new THREE.PlaneGeometry(130, 1.4), new THREE.MeshBasicMaterial({ map: aguaTx, color: '#ffffff' })); agua.rotation.x = -Math.PI / 2; agua.position.set(0, 0.03, 0); scene.add(agua);
const pedraMat = toon('#a8a296');
for (let i = 0; i < 60; i++) { const x = -40 + i * 1.4 + rnd(i) * 0.6, z = (i % 2 ? 0.85 : -0.85) + (rnd(i * 3) - 0.5) * 0.3; if (Math.abs(x - 1) < 3 || Math.abs(x + 9) < 2.5) continue; add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.14 + rnd(i) * 0.12, 0), pedraMat), x, 0.06, z, 0.02); }
// as pedras lisas do riacho, onde Davi escolhe as cinco
const LX = -9;
for (let i = 0; i < 9; i++) { const m = add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), toon(['#b4b8bc', '#9aa4a8', '#aab2b0'][i % 3])), LX - 1.2 + i * 0.3, 0.05, 0.85 + (i % 3) * 0.12, 0.02); m.scale.y = 0.55; }
for (let i = 0; i < 30; i++) { const x = -30 + i * 2.1 + rnd(i * 4), z = (i % 2 ? 1.0 : -1.0); if (Math.abs(x - 1) < 4 || Math.abs(x - LX) < 3) continue; const m = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.7 + rnd(i) * 0.5, 5), toon('#6e9a44')), x, 0.35, z, 0.015); m.rotation.z = (rnd(i * 5) - 0.5) * 0.3; }
[[-14, 3, 1.1, 1], [-12, -3.4, 1.2, 2], [16, 3.2, 1, 3], [-17, -3.5, 1, 4], [-6, -3.6, 0.9, 5], [7, 3.6, 0.8, 6]].forEach(a => arbusto(...a));
arvore(-20, 2.5, 1.1); arvore(26, -7, 1.2);
// tendas dos dois acampamentos, atrás dos exércitos
function tenda(x, z, r, cor1, cor2, rot = 0) {
  const t = textura(cor1, g => { g.fillStyle = cor2; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 26, 512); }, 1);
  const y = alt(x, z);
  const m = add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, r * 1.3, 4), toon('#ffffff', { map: t })), x, y + r * 0.65, z, 0.05); m.rotation.y = Math.PI / 4 + rot;
}
for (let i = 0; i < 16; i++) {
  const x = -12 + (i % 8) * 3.3 + rnd(i) * 1.2, z = HZ + 2.2 + Math.floor(i / 8) * 2.6 + rnd(i * 3);
  if (Math.abs(x) < 6.5) continue; // espaço livre para a chegada de Davi
  const c = [['#e6d3b0', '#a85e5e'], ['#d8c8a0', '#5e7fa8'], ['#e6d3b0', '#7a8a4a']][i % 3]; tenda(x, z, 1.2 + rnd(i) * 0.4, c[0], c[1], rnd(i * 5));
}
for (let i = 0; i < 16; i++) {
  const x = -12 + (i % 8) * 3.3 + rnd(i + 40) * 1.2, z = -HZ - 2.2 - Math.floor(i / 8) * 2.6 - rnd(i * 3 + 40);
  const c = [['#5a3030', '#a8423a'], ['#3a3a4a', '#d8a83a'], ['#6a4a30', '#c98a3a']][i % 3]; tenda(x, z, 1.2 + rnd(i + 40) * 0.4, c[0], c[1], rnd(i * 5 + 40));
}

// ——— o pasto da lembrança (x = 200) ———
const PX = 200;
{ const m = new THREE.Mesh(new THREE.CircleGeometry(30, 48), toon('#9ab860')); m.rotation.x = -Math.PI / 2; m.position.set(PX, 0.012, 0); scene.add(m); }
[[PX - 6, -6, 1.2, 1], [PX + 6, -7, 1.1, 2], [PX - 8, 3, 1, 3], [PX + 8, 2, 1, 4]].forEach(a => arbusto(...a));
arvore(PX - 9, -10, 1.2); arvore(PX + 10, -11, 1.0);
const preto = new THREE.MeshBasicMaterial({ color: '#241726' });
function ovelha() { const g = new THREE.Group(); const l = toon('#f4f0e6'), p = toon('#3a2e2a');
  for (const [x, y, z] of [[0, .55, 0], [.22, .6, .1], [-.22, .6, -.1], [0, .7, 0], [.15, .62, -.12], [-.15, .6, .12]]) add(g, new THREE.Mesh(new THREE.SphereGeometry(.28, 12, 8), l), x, y, z, .02);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.15, 10, 8), p), .45, .72, 0, .015).scale.set(1.2, 1, .9);
  for (const s of [-1, 1]) add(g, new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), p), .4, .8, s * .13, .01).scale.set(.6, .5, 1.6);
  for (const [x, z] of [[.18, .12], [.18, -.12], [-.18, .12], [-.18, -.12]]) add(g, new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .4, 6), p), x, .2, z, .01);
  scene.add(g); return g; }
function leao() { const g = new THREE.Group(); const c = toon('#e0a050'), j = toon('#a8602a');
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.4, 14, 10), c), 0, .65, 0, .02).scale.set(1.5, .9, .9);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.42, 14, 10), j), .55, .98, 0, .02);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.25, 12, 8), c), .74, .98, 0, .015);
  for (const s of [-1, 1]) { add(g, new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), c), .62, 1.26, s * .16, .01); add(g, new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 4), preto), .94, 1.03, s * .09, 0); }
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.05, 6, 4), preto), .99, .94, 0, 0);
  const cauda = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .6, 6), c); cauda.rotation.z = 0.9; add(g, cauda, -.75, .75, 0, .01);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.08, 8, 6), j), -1.0, .92, 0, .01);
  const pernas = []; for (const [x, z] of [[.35, .18], [.35, -.18], [-.35, .18], [-.35, -.18]]) { const p = add(g, new THREE.Mesh(new THREE.CylinderGeometry(.08, .08, .5, 6), c), x, .25, z, .015); pernas.push(p); }
  g.userData.pernas = pernas; scene.add(g); return g; }
function urso() { const g = new THREE.Group(); const c = toon('#7a4e2e'), cl = toon('#b07a4e');
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.5, 14, 10), c), 0, .75, 0, .02).scale.set(1.5, 1.0, 1.0);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.34, 12, 10), c), .75, 1.05, 0, .02);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.16, 10, 8), cl), 1.04, .98, 0, .015).scale.set(1.2, .85, 1);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(.06, 6, 4), preto), 1.22, 1.02, 0, 0);
  for (const s of [-1, 1]) { add(g, new THREE.Mesh(new THREE.SphereGeometry(.11, 8, 6), c), .66, 1.36, s * .2, .012); add(g, new THREE.Mesh(new THREE.SphereGeometry(.035, 6, 4), preto), .98, 1.14, s * .12, 0); }
  const pernas = []; for (const [x, z] of [[.42, .24], [.42, -.24], [-.42, .24], [-.42, -.24]]) pernas.push(add(g, new THREE.Mesh(new THREE.CylinderGeometry(.13, .12, .55, 8), c), x, .28, z, .015));
  g.userData.pernas = pernas; scene.add(g); return g; }
const OVELHAS = [[-0.8, -1.6], [0.2, -1.9], [1.1, -1.5], [-0.3, -2.7], [0.8, -2.8], [-1.4, -2.6], [1.7, -2.4]].map(([x, z], i) => { const o = ovelha(); o.position.set(PX + x, 0, z); o.rotation.y = Math.PI / 2 + (rnd(i) - 0.5) * 1.2; o.scale.setScalar(1.05); return o; });
const LEAO = leao(), URSO = urso(); LEAO.scale.setScalar(1.15); URSO.scale.setScalar(1.1);
function corre(b, t, f = 14) { b.userData.pernas.forEach((p, i) => { p.rotation.z = Math.sin(t * f + (i % 2 ? Math.PI : 0) + (i > 1 ? 0.6 : 0)) * 0.5; }); }

// ——— efeitos: pedra voando, poeira ———
const pedraCv = (() => { const c = canvas(512, 128), g = c.getContext('2d'); g.lineCap = 'round';
  for (let i = 0; i < 4; i++) { g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 10 - i; g.beginPath(); g.moveTo(40 + i * 30, 40 + i * 16); g.lineTo(340, 40 + i * 16); g.stroke(); }
  g.fillStyle = '#a8b0b8'; g.beginPath(); g.ellipse(420, 64, 52, 40, 0, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(404, 48, 18, 9, -0.4, 0, 7); g.fill(); return c; })();
const pedraVoa = sprite(pedraCv, 1, 0.25, { depthWrite: false }); scene.add(pedraVoa);
const pedraSo = (() => { const c = canvas(128, 128), g = c.getContext('2d'); g.fillStyle = '#a8b0b8'; g.beginPath(); g.ellipse(64, 64, 52, 40, 0, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); return sprite(c, 0.25, 0.25); })(); scene.add(pedraSo);
const poCv = (() => { const c = canvas(256, 256), g = c.getContext('2d'); for (let i = 0; i < 7; i++) { const x = 70 + rnd(i) * 116, y = 80 + rnd(i * 3) * 100, r = 50 + rnd(i * 5) * 40, gr = g.createRadialGradient(x, y, 4, x, y, r); gr.addColorStop(0, 'rgba(210,180,135,0.95)'); gr.addColorStop(1, 'rgba(210,180,135,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); } return c; })();
const poeiras = Array.from({ length: 22 }, () => { const m = sprite(poCv, 1, 1, { alphaTest: 0, depthWrite: false, opacity: 0 }); scene.add(m); return m; });
const sombraCv = (() => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, 'rgba(40,25,30,.55)'); gr.addColorStop(0.7, 'rgba(40,25,30,.35)'); gr.addColorStop(1, 'rgba(40,25,30,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; })();
const sombra = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(sombraCv), transparent: true, depthWrite: false })); sombra.rotation.x = -Math.PI / 2; scene.add(sombra);
function sombraGolias(ang) { sombra.visible = true; const L = 2 * GS * 0.9; sombra.position.set(GX, 0.04, GZ - Math.sin(ang) * L * 0.5); sombra.scale.set(1.5, 0.9 + Math.sin(ang) * L * 1.05, 1); }
const solHalo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 150))); scene.add(solHalo);
const confetes = Array.from({ length: 60 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.05), new THREE.MeshBasicMaterial({ color: ['#ff4a5a', '#ffd23a', '#3ab0ff', '#5ad06a', '#ff8ad0', '#ffa030'][i % 6], side: THREE.DoubleSide })); scene.add(m); return m; });

// ——— personagens ———
const ELENCO = {
  golias: { pele: '#c99a72', manto: '#5a3a2a', armadura: '#c89a48', capacete: '#b88a3a', penacho: '#c0402a', barba: '#2a1d16', cabelo: '#2a1d16', estilo: 'curto' },
  escudeiro: { pele: '#b98a62', manto: '#6a2a3a', barra: '#d8a83a', capacete: '#a8aeb8', penacho: '#e8d8b0', estilo: 'curto', cabelo: '#2a1d16' },
  davi: { pele: '#eec4a0', manto: '#c9a46a', barra: '#e6d3b0', faixa: '#8a5a2a', cabelo: '#b0542a', estilo: 'curto', alforje: true },
  eliabe: { pele: '#d9a87e', manto: '#4a6a8a', faixa: '#c99a4a', capacete: '#d0a24e', penacho: '#5e7fa8', barba: '#4a3020', cabelo: '#4a3020', estilo: 'curto' },
  irmao2: { pele: '#e2b98f', manto: '#7a8a4a', barra: '#e6d3b0', capacete: '#d0a24e', penacho: '#5e7fa8', cabelo: '#6b4a30', estilo: 'curto' },
  saul: { pele: '#d9a87e', manto: '#6a3a8a', barra: '#e6c46a', faixa: '#e6c46a', coroa: '#f2c230', barba: '#3a2418', cabelo: '#3a2418', estilo: 'longo' },
};
const HD = { golias: 2, davi: 2 }; // cartões em alta resolução (closes)
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const GIRO = {}, TOMBO = {};
function pessoa(k, x, z, p, luz, y, s = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y ?? alt(x, z), z); c.m.scale.setScalar(s); if (GIRO[k] !== undefined) c.m.scale.x = s * GIRO[k];
  c.m.material.color.set(luz); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const ERGUE = { armL: 2.5, bendL: 0.3, armR: 2.5, bendR: 0.3 };
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const SEGURA = { armL: 0.9, bendL: -1.7, armR: 0.9, bendR: -1.7 };
const LANCA = { armR: 0.3, bendR: 0.15, lanca: 0.06 };
const LANCA_ALTA = { armR: 2.4, bendR: 0.4, lanca: 0.5 };

// figurantes com desenhos prontos
const ROUPAS = ['#5e7fa8', '#7a8a4a', '#4a6a8a', '#6a8a7a', '#8a6a9a', '#a87a3a'];
const CAB = ['#2a1d16', '#3a2418', '#1e1612', '#6b4a30', '#4a3020'];
const PELES = ['#d9a87e', '#c99a72', '#b98a62', '#e2b98f', '#a87850'];
const mkTx = (p, D) => { const cv = canvas(400, 500), g = cv.getContext('2d'); g.scale(0.5, 0.5); g.translate(100, 0); drawRobed(g, p, D); return tex(cv); };
const mkCard = () => { const geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return m; };
const ISR = Array.from({ length: 10 }, (_, i) => {
  const D = { pele: PELES[i % 5], manto: ROUPAS[i % 6], barra: i % 2 ? '#e6d3b0' : null, faixa: i % 3 === 0 ? '#c99a4a' : null, cabelo: CAB[i % 5], estilo: 'curto', barba: i % 3 !== 1 ? CAB[(i + 2) % 5] : null, capacete: '#d0a24e', penacho: '#5e7fa8' };
  const lk = i % 2 ? -0.5 : 0.5;
  return {
    calmo: mkTx({ e: 'focus', look: lk, ...LANCA }, D), medo: mkTx({ e: 'surprised', look: -0.2, suor: true, ...LANCA, armL: 0.75, bendL: -2.2 }, D),
    medo2: mkTx({ e: 'sad', look: 0.3, suor: i % 2 === 0, ...LANCA, armL: 0.75, bendL: -2.2 }, D),
    disfarca: mkTx({ e: 'disfarca', ...LANCA, armL: 0.1, bendL: 0.1 }, D),
    espanto: mkTx({ e: 'surprised', look: 0, ...LANCA }, D),
    festa: mkTx({ e: 'happy', ...ERGUE }, D), festa2: mkTx({ e: 'grita', ...ERGUE }, D),
    corA: mkTx({ e: 'happy', walk: 1.5, ...ERGUE }, D), corB: mkTx({ e: 'happy', walk: -1.5, ...ERGUE }, D),
  };
});
const FIL = Array.from({ length: 8 }, (_, i) => {
  const D = { pele: PELES[(i + 2) % 5], manto: ['#6a2a3a', '#8a3a2a', '#5a3a2a', '#7a4a5a'][i % 4], barra: i % 2 ? '#d8a83a' : null, faixa: i % 3 === 0 ? '#c98a3a' : null, cabelo: CAB[i % 5], estilo: 'curto', barba: i % 3 === 2 ? null : CAB[i % 5], capacete: '#a8aeb8', penacho: '#e8d8b0' };
  const lk = i % 2 ? -0.6 : 0.6;
  return {
    calmo: mkTx({ e: 'focus', look: lk, ...LANCA }, D), ri: mkTx({ e: 'ri', ...LANCA, armL: 0.75, bendL: -2.2 }, D),
    espanto: mkTx({ e: 'surprised', look: 0, ...LANCA }, D),
    corA: mkTx({ e: 'panico', walk: 1.6, look: lk, armL: 2.6, bendL: 0.5, armR: 2.6, bendR: 0.5 }, D), corB: mkTx({ e: 'panico', walk: -1.6, look: -lk, armL: 2.4, bendL: 0.7, armR: 2.7, bendR: 0.4 }, D),
  };
});
// exércitos no alto dos morros (fileiras de frente para o vale)
const ISRA = [], FILA = [];
for (let r = 0; r < 3; r++) for (let c = 0; c < 13; c++) {
  const n = r * 13 + c, x = -7.2 + c * 1.2 + (r % 2) * 0.6 + (rnd(n) - 0.5) * 0.25;
  ISRA.push({ m: mkCard(), T: ISR[n % 10], x, z: HZ - RT + 0.6 + r * 1.1 + (rnd(n * 3) - 0.5) * 0.2, n });
  FILA.push({ m: mkCard(), T: FIL[n % 8], x: x + 0.3, z: -HZ + RT - 0.6 - r * 1.1 + (rnd(n * 5) - 0.5) * 0.2, n });
}
function figurante(o, x, z, map, luz, y, s = 1) { o.m.visible = true; o.m.position.set(x, y ?? alt(x, z), z); o.m.scale.setScalar(s); o.m.material.map = map; o.m.material.needsUpdate = true; o.m.material.color.set(luz); encara(o.m); }
function exercitos(t, L, pickI, pickF, filtro = () => true) {
  if (pickI) for (const e of ISRA) if (filtro(e)) figurante(e, e.x, e.z, pickI(e), L);
  if (pickF) for (const e of FILA) if (filtro(e)) figurante(e, e.x, e.z, pickF(e), L);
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
const GX = 1.0, GZ = -2.4, GS = 2.5;   // Golias no vale (escala 2,5: cerca de 3 vezes Davi)
const DS = 0.88;                      // Davi menor que os adultos
const DZ = 1.5;                       // Davi diante de Golias, do lado de Israel do riacho
const CZ = HZ + 1.0;                  // acampamento de Israel (atrás das fileiras)
// 1 · o vale e o gigante
P(0, 3.2, [0, 13, 38], [0, 12, 34], [0, 1.0, -4], [0, 1.0, -4], 48);
P(3.2, 7.6, [7.5, 4.2, 1.5], [7.8, 2.6, 6.0], [1.4, 3.4, -6.5], [1.0, 2.5, -1.5], 50);
P(7.6, 9.8, [3.3, 3.0, -8.4], [3.2, 3.0, -8.1], [-1.6, 3.2, 5.0], null, 56);
P(9.8, 13.04, [4.6, 1.4, GZ + 2.9], [4.4, 1.35, GZ + 2.5], [GX, 3.95, GZ], [GX, 4.05, GZ], 46);
// 2 · todo mundo com medo; o rei; fingem que não ouviram
P(13.04, 16.32, [0, 4.3, 3.2], [0, 4.2, 3.9], [0, 3.4, 10.0], null, 46);
P(16.32, 20.0, [0.1, 4.2, 5.4], [0.1, 4.15, 5.8], [0, 3.6, 9.4], null, 44);
// 3 · Davi chega com comida para os irmãos; vê a cena
P(20.0, 22.72, [-1.9, 4.1, CZ + 5.2], [0.2, 4.0, CZ + 5.0], [-1.9, 3.4, CZ], [0.2, 3.4, CZ], 44);
P(22.72, 24.32, [0.3, 3.9, CZ + 4.6], [0.3, 3.9, CZ + 4.3], [0.3, 3.55, CZ], null, 42);
P(24.32, 26.4, [0.4, 4.6, HZ - RT - 0.2], [0.35, 4.5, HZ - RT - 0.6], [GX, 2.6, GZ], null, 44);
P(26.4, 28.88, [0.1, 3.55, CZ + 3.2], [0.1, 3.55, CZ + 2.9], [0.1, 3.4, CZ], null, 42);
// 4 · "senta lá, tu é pequeno"; o leão e o urso; "aquele cara"
P(28.88, 31.76, [0.45, 3.75, CZ + 4.7], [0.45, 3.75, CZ + 4.5], [0.45, 3.45, CZ], null, 42);
P(31.76, 33.92, [PX - 0.95, 1.6, 8.6], [PX - 0.95, 1.6, 8.3], [PX - 0.95, 1.0, 0], null, 46);
P(33.92, 35.52, [PX + 0.95, 1.6, 8.6], [PX + 0.95, 1.6, 8.3], [PX + 0.95, 1.0, 0], null, 46);
P(35.52, 38.24, [-4.5, 4.2, 12.6], [-4.5, 4.2, 12.3], [0, 2.0, -2.4], null, 46);
// 5 · a funda, as cinco pedras, o caminho, o riso
P(38.24, 39.6, [0.1, 3.55, CZ + 3.0], [0.1, 3.55, CZ + 2.8], [0.1, 3.45, CZ], null, 42);
P(39.6, 41.64, [LX, 1.25, 3.2], [LX, 1.2, 2.95], [LX, 0.95, 1.4], null, 42);
P(41.64, 43.64, [18, 2.6, -0.1], [17.6, 2.6, -0.3], [1, 2.1, -0.1], [1, 2.1, -0.3], 50);
P(43.64, 46.16, [14.0, 2.4, -0.9], [13.4, 2.4, -0.9], [GX, 2.3, -0.9], null, 48);
// 6 · a funda gira, a pedra voa, acerta, o gigante cai
P(46.16, 47.96, [4.6, 1.6, DZ - 0.3], [4.4, 1.6, DZ - 0.3], [1.0, 1.45, DZ - 0.3], null, 44);
P(47.96, 48.4, [2.8, 2.7, 0.9], [2.8, 3.45, -0.6], [1.0, 2.75, 0.9], [1.0, 3.5, -0.6], 42);
P(48.4, 50.04, [4.7, 3.8, GZ + 0.1], [4.5, 3.8, GZ + 0.1], [GX, 3.8, GZ], null, 44);
P(50.04, 51.8, [19.5, 2.6, -2.9], [19.5, 2.6, -2.9], [GX, 1.9, -2.9], null, 46);
// 7 · silêncio; grito geral; Davi vence
P(51.8, 53.04, [0, 4.3, 3.6], [0, 4.25, 3.9], [0, 3.3, 10.0], null, 46);
P(53.04, 55.12, [3, 9.5, 17], [3, 9.0, 15.5], [0.6, 0.8, -3.5], null, 50);
P(55.12, 58.24, [0.6, 1.4, DZ + 4.6], [0.6, 1.45, DZ + 4.2], [0.6, 1.35, DZ], null, 42);
// 8 · a coragem de quem ninguém levava a sério
P(58.24, DUR, [0.6, 1.4, DZ + 4.2], [0.6, 2.0, DZ + 6.6], [0.6, 1.3, DZ], [0.6, 1.4, DZ], 44);

const AMB = {
  dia: { top: '#3f80d8', hor: '#f2e0b8', hs: '#fff4e6', hg: '#8a8460', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },
  tarde: { top: '#4a70c0', hor: '#ffd090', hs: '#ffe8c8', hg: '#8a7058', hi: 2.3, kc: '#ffd0a0', ki: 2.0, luz: '#fff0dc' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki;
  return a.luz;
}
const veu = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0, depthTest: false, depthWrite: false }));
veu.position.z = -0.3; veu.renderOrder = 999; cam.add(veu);

// caminhada de Golias descendo o morro até o vale
const goliasPos = t => { const k = ease(t, 3.3, 7.3); return [lerp(1.8, GX, k), lerp(-8.6, GZ, k)]; };

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  treme = t > 51.0 && t < 51.5 ? 0.03 * (1 - (t - 51.0) / 0.5) : 0;
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  ceu.position.copy(cam.position);
  let L = ambiente(t >= 31.76 && t < 35.52 ? AMB.tarde : t >= 58.24 ? AMB.tarde : AMB.dia);
  skyMat.uniforms.sol.value = 0;
  const chave = [[9.8, 13.04], [46.16, 50.04], [55.12, DUR], [35.52, 39.6]].some(([a, b]) => t >= a && t < b);
  const B = s => !chave && blinkAt(t, s);
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in GIRO) delete GIRO[k];
  for (const k in TOMBO) delete TOMBO[k];
  for (const e of ISRA) e.m.visible = false;
  for (const e of FILA) e.m.visible = false;
  poeiras.forEach(p => p.visible = false); confetes.forEach(c => c.visible = false);
  pedraVoa.visible = false; pedraSo.visible = false; solHalo.visible = false; sombra.visible = false;
  OVELHAS.forEach(o => o.visible = false); LEAO.visible = false; URSO.visible = false;
  aguaTx.offset.x = t * 0.08;

  if (t < 3.2) {
    // ——— 1 · dois exércitos em morros opostos, o vale no meio ———
    exercitos(t, L, e => e.T.calmo, e => e.T.calmo);
  } else if (t < 7.6) {
    // o gigante desce para o vale, com o escudeiro na frente
    const [x, z] = goliasPos(t), anda = t > 3.3 && t < 7.3;
    exercitos(t, L, null, e => e.T.calmo);
    pessoa('escudeiro', x - 1.9, z + 0.5, { e: 'focus', blink: B(3), look: 0, escudo: true, ...(anda ? passo(t, 8, 1) : {}) }, L);
    pessoa('golias', x, z, { e: 'angry', blink: B(1), look: -0.3, ...LANCA, ...(anda ? passo(t, 6) : {}) }, L, undefined, GS);
  } else if (t < 9.8) {
    // desafia Israel: grita para o morro de lá (os soldados pequenos lá no alto)
    exercitos(t, L, e => e.T.medo2, null, e => e.n % 13 > 2 && e.n % 13 < 10);
    pessoa('escudeiro', GX - 1.6, GZ - 0.4, { e: 'focus', blink: B(3), look: 0.8, escudo: true }, L);
    pessoa('golias', GX, GZ, { e: 'grita', blink: false, ...LANCA_ALTA, armL: 1.9, bendL: -0.2 }, L, 0, GS);
  } else if (t < 13.04) {
    // "manda alguém pra me enfrentar": chama com a mão, bate no peito
    const chama = t < 11.6 ? Math.sin((t - 9.8) * 9) * 0.35 : 0, peito = t >= 11.6;
    pessoa('golias', GX, GZ, { e: peito ? 'angry' : talk(t, 9.8, 11.0) ? 'grita' : 'angry', blink: false, look: 0, ...LANCA_ALTA, ...(peito ? { armL: 0.75, bendL: -2.2 + Math.abs(Math.sin((t - 11.6) * 7)) * 0.4 } : { armL: 1.6 + chama, bendL: -1.0 - chama }) }, L, 0, GS);
  } else if (t < 16.32) {
    // ——— 2 · geral travou: soldados com medo ———
    const tr = Math.sin(t * 40) * 0.012;
    exercitos(t, L, e => (e.n % 2 ? e.T.medo : e.T.medo2), null);
    for (const e of ISRA) e.m.position.x += tr * (e.n % 3 - 1);
  } else if (t < 20.0) {
    // o rei também; depois todos fingem que não ouviram
    const finge = t >= 18.16;
    exercitos(t, L, e => (finge ? e.T.disfarca : e.T.medo), null, e => !(e.z < HZ - RT + 1.0 && Math.abs(e.x) < 1.6));
    pessoa('saul', 0, HZ - RT + 0.9, { e: finge ? 'disfarca' : 'surprised', blink: false, look: 0, suor: !finge, ...(finge ? { armL: 0.1, bendL: 0.1, armR: 0.1, bendR: 0.1 } : ORA) }, L);
  } else if (t < 22.72) {
    // ——— 3 · Davi chega com o cesto de comida ———
    const k = ease(t, 20.0, 22.5), x = lerp(-2.4, -0.1, k), anda = t < 22.4;
    exercitos(t, L, e => e.T.medo2, null);
    pessoa('eliabe', 0.9, CZ - 0.2, { e: 'focus', blink: B(2), look: -0.6, ...LANCA }, L);
    pessoa('irmao2', 1.95, CZ - 0.5, { e: 'focus', blink: B(4), look: -0.8 }, L);
    pessoa('davi', x, CZ + 0.3, { e: 'happy', blink: B(1), look: 0.6, cesto: true, ...SEGURA, ...(anda ? passo(t, 9) : {}) }, L, undefined, DS);
  } else if (t < 24.32) {
    // entrega de mão em mão para os irmãos
    const d = ease(t, 22.9, 23.6);
    exercitos(t, L, e => e.T.medo2, null);
    pessoa('eliabe', 0.95, CZ - 0.2, { e: d > 0.8 ? 'happy' : 'focus', blink: B(2), look: -0.8, armL: lerp(0.3, 1.25, d), bendL: lerp(0.1, -0.5, d) }, L);
    pessoa('irmao2', 2.0, CZ - 0.5, { e: 'happy', blink: B(4), look: -0.8 }, L);
    pessoa('davi', -0.1, CZ + 0.3, { e: 'happy', blink: B(1), look: 0.6, cesto: true, armL: lerp(0.9, 1.4, d), bendL: lerp(-1.7, -1.2, d), armR: lerp(0.9, 1.4, d), bendR: lerp(-1.7, -1.2, d) }, L, undefined, DS);
  } else if (t < 26.4) {
    // o que Davi vê: o gigante gritando lá embaixo
    exercitos(t, L, null, e => e.T.ri);
    pessoa('escudeiro', GX - 1.6, GZ - 0.4, { e: 'ri', blink: false, look: 0, escudo: true }, L);
    pessoa('golias', GX, GZ, { e: talk(t, 24.4, 26.3) ? 'grita' : 'angry', blink: false, ...LANCA_ALTA, armL: 1.6 + Math.sin(t * 8) * 0.3, bendL: -1.0 }, L, 0, GS);
  } else if (t < 28.88) {
    // "como assim ninguém vai responder isso?"
    exercitos(t, L, e => e.T.medo2, null);
    pessoa('davi', 0.1, CZ, { e: talk(t, 26.4, 28.2) ? 'talk' : 'confuso', blink: B(1), look: 0, armL: 1.25, bendL: -0.5, armR: 1.25, bendR: -0.5, lean: Math.sin(t * 2) * 2 }, L, undefined, DS);
  } else if (t < 31.76) {
    // ——— 4 · o irmão: "senta lá, tu é pequeno" ———
    const senta = t >= 29.84 && t < 30.8, peq = t >= 30.8;
    exercitos(t, L, e => e.T.medo2, null);
    pessoa('eliabe', 1.0, CZ - 0.1, { e: 'angry', blink: false, look: -0.8, lean: -3, ...(senta ? { armR: 1.1, bendR: -0.45, armL: 0.75, bendL: -2.0 } : peq ? { armL: 1.5, bendL: 0.1, armR: 0.75, bendR: -2.0 } : { armL: 0.75, bendL: -2.0, armR: 0.75, bendR: -2.0 }) }, L);
    pessoa('davi', -0.15, CZ + 0.2, { e: peq ? 'sad' : 'surprised', blink: B(1), look: 0.8 }, L, undefined, DS);
  } else if (t < 35.52) {
    // a lembrança: o pastorzinho defende o rebanho do leão e do urso
    OVELHAS.forEach(o => o.visible = true);
    const ERGUIDO = { e: 'angry', cajado: true, armL: 0.25, bendL: 0.1, armR: 2.6, bendR: 0.3 };
    let pose = { e: 'focus', look: 0, cajado: true, armL: 0.25, bendL: 0.1 };
    if (t < 33.92) { // o leão chega pela esquerda, fica inteiro no quadro; Davi ergue o cajado e o leão foge
      const ch = ease(t, 31.9, 32.4), fo = clamp((t - 33.45) / 0.45);
      LEAO.visible = true; LEAO.position.set(PX - 3.8 + ch * 2.15 - fo * fo * 3.2, 0, 0.1); LEAO.rotation.y = fo > 0 ? Math.PI : 0;
      if (ch < 1 || fo > 0) corre(LEAO, t); else corre(LEAO, 0);
      if (t > 32.75) pose = { ...ERGUIDO, look: -1 };
    } else { // o urso chega pela direita, inteiro no quadro; Davi ergue o cajado e o urso foge
      const ch = ease(t, 33.92, 34.3), fo = clamp((t - 35.0) / 0.5);
      URSO.visible = true; URSO.position.set(PX + 4.2 - ch * 2.1 + fo * fo * 3.2, 0, 0.0); URSO.rotation.y = fo > 0 ? 0 : Math.PI;
      if (ch < 1 || fo > 0) corre(URSO, t, 12); else corre(URSO, 0);
      if (t > 34.2) pose = { ...ERGUIDO, look: 1 };
      if (t > 35.25) pose = { e: 'happy', look: 0, cajado: true, armL: 0.25, bendL: 0.1 };
    }
    pessoa('davi', PX, 0.9, { blink: false, ...pose }, L, undefined, DS);
  } else if (t < 38.24) {
    // "não ia deixar aquele cara falar o que quer": aponta para o gigante lá embaixo
    pessoa('golias', GX, GZ, { e: talk(t, 35.5, 37.8) ? 'grita' : 'angry', blink: false, ...LANCA_ALTA, armL: 1.6, bendL: -1.0 }, L, 0, GS);
    pessoa('davi', -3.9, 9.0, { e: 'angry', blink: false, look: 1, armR: 1.55, bendR: 0.05, armL: 0.6, bendL: -1.9 }, L, undefined, DS);
  } else if (t < 39.6) {
    // ——— 5 · pega a funda ———
    const k = ease(t, 38.5, 38.9);
    exercitos(t, L, e => e.T.espanto, null);
    pessoa('davi', 0.1, CZ, { e: 'focus', blink: false, look: 0, armR: lerp(0.3, 2.3, k), bendR: lerp(0.2, 0.5, k), funda: k > 0.05 ? 'mao' : undefined }, L, undefined, DS);
  } else if (t < 41.64) {
    // escolhe cinco pedras lisas no riacho (mostra nas mãos)
    const n = t < 39.75 ? 0 : 1 + Math.floor((t - 39.75) / 0.2);
    pessoa('davi', LX, 1.6, { e: n >= 5 ? 'happy' : 'focus', blink: B(1), look: 0, ...SEGURA, pedras: n }, L, undefined, DS);
  } else if (t < 43.64) {
    // vai andando, tranquilo, na direção do gigante
    const k = clamp((t - 41.64) / 2.0), z = lerp(3.6, DZ + 0.3, k);
    pessoa('golias', GX, GZ, { e: 'angry', blink: B(5), look: 0.8, ...LANCA }, L, 0, GS);
    pessoa('davi', GX, z, { e: 'happy', blink: B(1), look: -0.5, funda: 'mao', armR: 0.25, bendR: 0.1, ...passo(t, 7) }, L, undefined, DS);
  } else if (t < 46.16) {
    // o gigante ri da cara dele (Davi pequeno do lado: escala)
    const ri = t >= 44.5, sac = ri ? Math.abs(Math.sin((t - 44.5) * 9)) : 0;
    pessoa('golias', GX, GZ, { e: ri ? 'ri' : 'angry', blink: false, look: 0.8, ...LANCA, ...(t >= 44.9 ? { armL: 1.3, bendL: 0.35 } : { armL: 0.75, bendL: -2.2 }), lean: ri ? -2 + sac * 3 : 0, bob: -sac * 0.006 }, L, 0, GS);
    pessoa('davi', GX, DZ, { e: 'focus', blink: B(1), look: -1, funda: 'mao', armR: 0.25, bendR: 0.1 }, L, undefined, DS);
  } else if (t < 47.96) {
    // ——— 6 · a funda gira ———
    const d = t - 46.16, A = d * (7 + d * 7), solta = t >= 47.55;
    if (t < 46.45) { // um passo à frente, erguendo o braço
      pessoa('davi', GX, DZ + 0.25 - ease(t, 46.16, 46.45) * 0.25, { e: 'focus', blink: false, look: -1, armR: lerp(0.3, 2.6, ease(t, 46.16, 46.45)), bendR: 0.3, funda: 'mao', ...passo(t, 9) }, L, undefined, DS);
    } else if (!solta) { // gira cada vez mais rápido; o corpo balança junto
      pessoa('davi', GX, DZ, { e: 'focus', blink: false, look: -1, funda: 'gira', fundaA: A, lean: Math.sin(A) * (2 + d * 2), bob: -Math.abs(Math.sin(A)) * 0.008 }, L, undefined, DS);
    } else { // arremesso: o braço desce para a frente e a pedra sai voando
      const k = ease(t, 47.55, 47.75);
      pessoa('davi', GX, DZ, { e: 'grita', blink: false, look: -1, funda: 'solta', armR: lerp(2.9, 1.3, k), bendR: lerp(0.1, -0.2, k), armL: lerp(0.2, 0.7, k), bendL: 0.2, lean: 9 * k }, L, undefined, DS);
      if (t > 47.62) { const q = (t - 47.62) / 0.34; pedraSo.visible = true; pedraSo.position.set(GX + 0.15, lerp(1.0, 1.9, q), lerp(DZ - 0.45, DZ - 2.9, q)); encara(pedraSo); }
    }
  } else if (t < 48.4) {
    // a pedra voando (close, acompanhando)
    const k = (t - 47.96) / 0.44;
    pedraVoa.visible = true; pedraVoa.position.set(1.0, lerp(2.6, 3.5, k), lerp(1.2, -0.6, k));
    pedraVoa.rotation.set(0, Math.PI / 2, Math.atan2(0.9, 1.8)); pedraVoa.scale.setScalar(0.9);
  } else if (t < 50.04) {
    // acerta bem na testa: o gigante fica tonto (sem ferimento)
    const hit = 48.46, bateu = t >= hit;
    if (!bateu) { pedraSo.visible = true; const k = (t - 48.4) / 0.06; pedraSo.position.set(GX + 0.05, lerp(3.85, 4.05, k), lerp(GZ + 1.1, GZ + 0.12, k)); }
    else if (t < 48.9) { pedraSo.visible = true; const k = (t - hit) / 0.44; pedraSo.position.set(GX + 0.3, 4.05 + k * 0.4 - k * k * 2.2, GZ + 0.15 + k * 0.6); }
    if (pedraSo.visible) encara(pedraSo);
    const w = bateu ? Math.sin((t - hit) * 5) * 4 : 0;
    pessoa('golias', GX, GZ, { e: bateu ? (t < 48.65 ? 'surprised' : 'tonto') : 'ri', blink: false, look: 0, ...LANCA, armL: 0.2, bendL: 0.1, lean: w, ...(t >= 48.6 ? { estrelas: (t - 48.6) * 0.9 } : {}) }, L, 0, GS);
  } else if (t < 51.8) {
    // o gigante cai para trás, com tudo; a poeira vem depois
    const t0 = 50.4, t1 = 51.0, k = clamp((t - t0) / (t1 - t0));
    let ang = t < t0 ? 0.06 * Math.sin((t - 50.04) * 9) : (Math.PI / 2) * k * k, yb = 0;
    if (t >= t1) { const d = t - t1, b = Math.abs(Math.sin(d * 11)) * Math.exp(-d * 5); ang = Math.PI / 2 - 0.22 * b; yb = 0.3 * b; }
    TOMBO.golias = ang; sombraGolias(Math.max(0, ang));
    const voa = t >= t0 && t < t1 + 0.4;
    pessoa('golias', GX, GZ, { e: 'tonto', blink: false, look: 0, armL: 1.0 + 1.3 * k + (voa ? Math.sin(t * 22) * 0.35 : 0), bendL: 0.4, armR: 1.0 + 1.3 * k + (voa ? Math.sin(t * 19 + 1) * 0.35 : 0), bendR: 0.4, walk: voa ? t * 14 : 0, estrelas: (t - 48.6) * 0.9 }, L, 0.3 * GS * Math.sin(Math.max(0, ang)) + yb, GS);
    pessoa('davi', GX, DZ - 0.5, { e: t > 51.0 ? 'surprised' : 'focus', blink: false, look: -1, funda: 'solta', armR: 1.5, bendR: 0.1 }, L, undefined, DS);
    if (t > 51.0) poeira(t, 51.0, GX, GZ - 2.4, 4.4);
  } else if (t < 53.04) {
    // ——— 7 · silêncio: todos de boca aberta ———
    exercitos(t, L, e => e.T.espanto, null);
  } else if (t < 55.12) {
    // grito geral: Israel desce comemorando, os filisteus fogem
    const k = t - 53.04;
    for (const e of ISRA) { const z = e.z - k * (2.2 + rnd(e.n) * 0.8); figurante(e, e.x, z, Math.floor(t * 6 + e.n) % 2 ? e.T.corA : e.T.corB, L, alt(e.x, z) - Math.abs(Math.sin(t * 9 + e.n)) * 0.05); }
    for (const e of FILA) { const z = e.z - k * (2.6 + rnd(e.n) * 0.9), x = e.x + Math.sin(t * 3 + e.n) * 0.3; figurante(e, x, z, Math.floor(t * 6 + e.n) % 2 ? e.T.corA : e.T.corB, L, alt(x, z) - Math.abs(Math.sin(t * 10 + e.n)) * 0.05); }
    TOMBO.golias = Math.PI / 2; sombraGolias(Math.PI / 2); pessoa('golias', GX, GZ, { e: 'tonto', blink: false, look: 0, armL: 2.3, bendL: 0.4, armR: 2.3, bendR: 0.4 }, L, 0.3 * GS, GS);
    pessoa('davi', GX, DZ - 0.5, { e: 'happy', blink: false, look: 0, ...ERGUE }, L, undefined, DS);
  } else {
    // ——— 8 · Davi comemora na frente; depois a coragem de quem ninguém levava a sério ———
    const fim = t >= 58.24, sorte = Math.abs(Math.sin(t * 6));
    const pos = [[-1.25, -1.0], [1.25, -1.0], [-0.6, -1.7], [0.6, -1.7], [-1.8, -1.9], [1.8, -1.9]];
    pos.forEach(([dx, dz], i) => { if (fim && i === 0) return; const e = ISRA[i * 3 + 1]; figurante(e, 0.6 + dx, DZ + dz, i % 2 ? e.T.festa : e.T.festa2, L, -Math.abs(Math.sin(t * 7 + i)) * 0.05); });
    if (fim) {
      const k = ease(t, 58.4, 59.4);
      solHalo.visible = true; solHalo.position.set(0.6, 1.6, DZ - 0.6); solHalo.scale.set(3.6, 3.6, 1); solHalo.material.opacity = 0.4 * k; solHalo.quaternion.copy(cam.quaternion);
      pessoa('eliabe', -0.5, DZ + 0.1, { e: t > 59.36 ? 'happy' : 'surprised', blink: false, look: 0.8, armR: 1.0, bendR: -0.4 }, L);
      pessoa('davi', 0.6, DZ, { e: 'happy', blink: false, look: 0, armL: 0.75, bendL: -2.2, funda: 'mao', armR: 0.25, bendR: 0.1, brilho: 0.4 * k }, L, undefined, DS);
    } else {
      pessoa('davi', 0.6, DZ, { e: 'happy', blink: false, look: 0, ...ERGUE, funda: 'mao', bob: -sorte * 0.02 }, L, undefined, DS);
      confetes.forEach((c, i) => { const kk = ((t - 55.12) * 0.35 + rnd(i)) % 1; c.visible = true; c.position.set(0.6 + (rnd(i * 3) - 0.5) * 3.2, 3.0 - kk * 3.0, DZ - 0.6 + (rnd(i * 5) - 0.5) * 1.2); c.rotation.set(t * 3 + i, t * 2 + i, 0); });
    }
  }
  for (const c of Object.values(cards)) if (c.m.visible) encara(c.m);
  for (const k in TOMBO) { const m = cards[k].m; m.rotation.z = -TOMBO[k]; }
  veu.material.opacity = 0; // sem escurecer: a fala vai até o fim do áudio
  R.render(scene, cam);
}
function poeira(t, t0, x, z, larg) {
  poeiras.forEach((p, i) => {
    const age = t - t0 - rnd(i * 7) * 0.15; if (age < 0) return;
    const kk = clamp(age / 1.6); p.visible = true;
    p.position.set(x + (rnd(i * 3) - 0.5) * 1.2, 0.25 + kk * 0.6 + rnd(i) * 0.2, z + (rnd(i * 5) - 0.5) * larg - 0.2);
    p.quaternion.copy(cam.quaternion); const s = 1.0 + kk * 1.4; p.scale.set(s, s * 0.6, 1); p.material.opacity = (1 - kk) * 0.6;
  });
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
