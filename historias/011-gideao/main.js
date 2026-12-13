// 008 · Gideão — estilo Cartoon 3D. O anjo do Senhor aparece só como luz (uma figura de luz sem rosto).
// Linha do tempo = narração (008_gideao.mp3); cada evento cai no segundo da palavra dele.
// Lugares distantes: o lagar de Gideão em (0,0,0) e a eira em (0,0,-60); o campo do exército e o riacho em x = 200;
// o acampamento dos midianitas em x = -200 (os 300 em volta, no raio 19). Sem texto, letras ou números. Sem mortes visíveis.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 67.44;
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

// ——— céu (segue a câmera): sol e lua ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sol: { value: 0 }, estrelas: { value: 0 }, sd: { value: new THREE.Vector3(0, 0.1, -1) }, lua: { value: 0 }, ld: { value: new THREE.Vector3(0, 0.4, -1) } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, sd, ld; uniform float sol, estrelas, lua; varying vec3 vd;
    float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); vec3 c = mix(hor, top, pow(y, .55));
      vec3 q = floor(v*300.); c += vec3(step(.9955, h(q)) * smoothstep(.03,.25,v.y)) * estrelas;
      float d = dot(v, normalize(sd));
      c += vec3(1.,.55,.25)*smoothstep(.95,.9985,d)*sol*.5;
      c = mix(c, vec3(1.,.93,.6), smoothstep(.9982,.9988,d)*sol);
      float md = dot(v, normalize(ld));
      c += vec3(.25,.3,.45)*smoothstep(.985,.9993,md)*lua*.45;
      c = mix(c, vec3(1.,.97,.86), smoothstep(.9991,.9994,md)*lua);
      gl_FragColor = vec4(c,1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const luzP = new THREE.PointLight('#ffb870', 0, 16, 1.2); scene.add(luzP);
const luzP2 = new THREE.PointLight('#ffb870', 0, 30, 1.0); scene.add(luzP2);

// ——— chão (com o buraco do lagar), colinas ———
const chaoCor = '#c9b47e';
const chaoTx = textura(chaoCor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '110,120,60'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 0.2);
{
  const sh = new THREE.Shape(); sh.moveTo(-500, -500); sh.lineTo(500, -500); sh.lineTo(500, 500); sh.lineTo(-500, 500); sh.closePath();
  const hole = new THREE.Path(); hole.moveTo(-1.3, -1.3); hole.lineTo(-1.3, 1.3); hole.lineTo(1.3, 1.3); hole.lineTo(1.3, -1.3); hole.closePath(); sh.holes.push(hole);
  const chao = new THREE.Mesh(new THREE.ShapeGeometry(sh), toon('#ffffff', { map: chaoTx })); chao.rotation.x = -Math.PI / 2; scene.add(chao);
}
function colinas(cx, cz, seed) {
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2 + rnd(seed + i), r = 75 + rnd(seed + i * 7) * 40, h = 10 + rnd(seed + i * 9) * 14;
    add(scene, new THREE.Mesh(new THREE.ConeGeometry(24 + rnd(seed + i * 2) * 16, h, 8), toon(['#9aa86a', '#8a9a5e', '#b0a070'][i % 3])), cx + Math.sin(a) * r, h / 2 - 1, cz + Math.cos(a) * r, 0.4);
  }
}
colinas(0, -20, 1); colinas(200, 0, 40); colinas(-200, 0, 80);
function arbusto(x, z, s = 1, seed = 1) { const m = add(scene, new THREE.Mesh(new THREE.IcosahedronGeometry(0.55 * s, 0), toon(['#5f8a3a', '#6e9a44', '#4f7a34'][seed % 3])), x, 0.35 * s, z, 0.03); m.scale.y = 0.7; m.rotation.y = seed; }
function arvore(x, z, s = 1) {
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.22 * s, 0.34 * s, 3.2 * s, 8), toon('#7a5432')), x, 1.6 * s, z, 0.035);
  for (const [u, v, w, r] of [[0, 3.6, 0, 1.5], [-1.0, 3.2, 0.3, 1.1], [1.0, 3.3, -0.2, 1.15], [0.2, 4.3, -0.3, 1.0]]) add(scene, new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), toon('#5a8a3a')), x + u * s, v * s, z + w * s, 0.05);
}

// ——— o lagar de Gideão: um buraco de pedra no chão ———
const pedraTx = textura('#ffffff', g => {
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,215' : '150,110,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 10, 3 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(110,75,45,.7)'; g.lineWidth = 8;
  for (let r = 0; r < 3; r++) { g.beginPath(); g.moveTo(0, r * 170 + 5); g.lineTo(512, r * 170 + 5); g.stroke(); for (let c = 0; c < 3; c++) { const x = (c * 171 + (r % 2) * 85) % 512 + 5; g.beginPath(); g.moveTo(x, r * 170); g.lineTo(x, r * 170 + 170); g.stroke(); } }
}, 1);
const pedraMats = ['#cdb48a', '#c2a87e', '#d6be96'].map(c => toon(c, { map: pedraTx }));
const FUNDO = -0.45;
{
  for (const [x, z, w, d, k] of [[0, 1.55, 3.6, 0.5, 0], [0, -1.55, 3.6, 0.5, 1], [-1.55, 0, 0.5, 2.6, 2], [1.55, 0, 0.5, 2.6, 1]]) add(scene, new THREE.Mesh(new THREE.BoxGeometry(w, 1.45, d), pedraMats[k]), x, FUNDO + 0.725, z, 0.04);
  const fundo = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), toon('#a88e66')); fundo.rotation.x = -Math.PI / 2; fundo.position.y = FUNDO + 0.01; scene.add(fundo);
  const ouro = toon('#e8c050');
  for (const [x, z, r] of [[0.75, -0.7, 0.55], [0.35, -0.85, 0.45], [-0.75, -0.75, 0.5]]) { const m = add(scene, new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), ouro), x, FUNDO, z, 0.03); m.scale.y = 0.55; }
  for (const [x, z, a] of [[-0.95, 0.85, 0.25], [-0.7, 0.95, -0.2], [0.95, 0.8, -0.3]]) { // feixes de trigo encostados
    const f = new THREE.Group(); f.position.set(x, FUNDO, z); f.rotation.z = a; scene.add(f);
    add(f, new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.9, 10), toon('#d8b048')), 0, 0.45, 0, 0.02);
    add(f, new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.4, 10), toon('#f0cc60')), 0, 1.05, 0, 0.02);
    add(f, new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 6, 12), toon('#8a5a2a')), 0, 0.55, 0, 0).rotation.x = Math.PI / 2;
  }
}
arvore(-3.6, -2.8, 1.1);
for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { // parreiras ao fundo
  const x = -8 + c * 2, z = -8 - r * 2.6;
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.3, 6), toon('#7a5432')), x, 0.65, z, 0.02);
  const m = add(scene, new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 0), toon(c % 2 ? '#5f8a3a' : '#6e9a44')), x, 1.25, z, 0.03); m.scale.set(1.4, 0.7, 0.8);
}
[[3.4, -2.2, 1.1, 1], [4.6, 1.5, 0.9, 2], [-4.4, 1.8, 1, 3], [-6, -4, 1.2, 4], [6.5, -5, 1.1, 5], [2.6, 3.8, 0.7, 6]].forEach(a => arbusto(...a));

// ——— a eira e a lã (os sinais) ———
const EZ = -60;
const eiraMat = toon('#d6bc8e', { map: pedraTx });
const eiraG = new THREE.Group(); scene.add(eiraG);
add(eiraG, new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.2, 0.12, 40), eiraMat), 0, 0.06, EZ, 0.03);
for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; add(eiraG, new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), pedraMats[i % 3]), Math.sin(a) * 3.3, 0.12, EZ + Math.cos(a) * 3.3, 0.02); }
const molhado = new THREE.Mesh(new THREE.RingGeometry(3.15, 40, 64), toon('#6e6458')); molhado.rotation.x = -Math.PI / 2; molhado.position.set(0, 0.014, EZ); scene.add(molhado);
const laMat = toon('#fbf8ee');
const la = new THREE.Group(); la.position.set(-0.4, 0.12, EZ + 0.3); scene.add(la);
for (let i = 0; i < 11; i++) { const m = add(la, new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 8), laMat), (rnd(i * 3) - 0.5) * 0.95, 0.06, (rnd(i * 5) - 0.5) * 0.6, 0.03); m.scale.y = 0.5; }
const gotas = Array.from({ length: 26 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), new THREE.MeshBasicMaterial({ color: '#d8f0ff' })); m.scale.y = 1.8; scene.add(m); return m; });
const orvalho = Array.from({ length: 160 }, (_, i) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.05, 0), new THREE.MeshBasicMaterial({ color: '#f0faff' })); const a = rnd(i * 3) * Math.PI * 2, r = 1.0 + Math.sqrt(rnd(i * 7)) * 7.5; m.position.set(Math.sin(a) * r, 0.14 + (r < 3.2 ? 0.0 : -0.1), EZ + Math.cos(a) * r); scene.add(m); return m; });
const brilhoLa = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(200, 230, 255))); scene.add(brilhoLa);

// ——— campo do exército e o riacho (x = 200) ———
const AX = 200;
const rocha = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.8, 0), toon('#a89a86')), AX, 0.2, 5.6, 0.04); rocha.scale.set(1.3, 0.55, 1.0);
const aguaTx = textura('#4a90c8', g => { g.strokeStyle = 'rgba(220,240,255,.55)'; g.lineWidth = 6; for (let i = 0; i < 14; i++) { const y = rnd(i) * 512, x = rnd(i * 3) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y - 10, x + 90, y); g.stroke(); } }, 1);
aguaTx.repeat.set(16, 1);
const agua = new THREE.Mesh(new THREE.PlaneGeometry(90, 2.2), new THREE.MeshBasicMaterial({ map: aguaTx, color: '#ffffff' })); agua.rotation.x = -Math.PI / 2; agua.position.set(AX, 0.03, -14); scene.add(agua);
for (let i = 0; i < 40; i++) { const x = AX - 30 + i * 1.5 + rnd(i) * 0.6, z = -14 + (i % 2 ? 1.25 : -1.25) + (rnd(i * 3) - 0.5) * 0.3; if (Math.abs(x - AX) < 9) continue; const m = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.7 + rnd(i) * 0.5, 5), toon('#6e9a44')), x, 0.35, z, 0.015); m.rotation.z = (rnd(i * 5) - 0.5) * 0.3; }
for (let i = 0; i < 16; i++) { const x = AX - 22 + i * 3 + rnd(i * 2) * 2, z = -14 + (i % 2 ? 1.25 : -1.25); if (Math.abs(x - AX) < 9) continue; add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.22 + rnd(i) * 0.15, 0), toon('#a89a86')), x, 0.08, z, 0.02); }
[[AX - 9, -4, 1.1, 1], [AX + 9, -6, 1.2, 2], [AX - 11, 6, 1, 3], [AX + 10, 7, 1, 4], [AX - 6, -20, 1.3, 5], [AX + 7, -21, 1.1, 6]].forEach(a => arbusto(...a));
arvore(AX - 12, -18, 1.2); arvore(AX + 13, -17, 1.0);

// ——— acampamento dos midianitas (x = -200) ———
const MX = -200, RA = 19;
function tenda(x, z, r, cor1, cor2, rot = 0) {
  const t = textura(cor1, g => { g.fillStyle = cor2; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 26, 512); }, 1);
  const m = add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, r * 1.3, 4), toon('#ffffff', { map: t })), x, r * 0.65, z, 0.05); m.rotation.y = Math.PI / 4 + rot;
  const porta = new THREE.Mesh(new THREE.PlaneGeometry(r * 0.5, r * 0.7), new THREE.MeshBasicMaterial({ color: '#1a1218' }));
  porta.position.set(x + Math.sin(rot) * r * 0.72, r * 0.35, z + Math.cos(rot) * r * 0.72); porta.rotation.y = rot; porta.rotation.x = -0.3; scene.add(porta);
}
const TENDAS = [];
for (let i = 0; i < 40; i++) {
  const a = rnd(i * 3 + 900) * Math.PI * 2, r = 2.5 + Math.sqrt(rnd(i * 5 + 900)) * 11.5, x = MX + Math.sin(a) * r, z = Math.cos(a) * r;
  if (Math.abs(x - MX) < 2.6 && z > -1 && z < 11) continue; // corredor livre na frente (cenas de perto)
  TENDAS.push([x, z]);
  const c = [['#5a3030', '#a8423a'], ['#3a3a4a', '#d8a83a'], ['#6a4a30', '#e6d3b0'], ['#4a2a3a', '#c98a3a']][i % 4];
  tenda(x, z, 1.2 + rnd(i) * 0.5, c[0], c[1], Math.atan2(x - MX, z) + (rnd(i * 7) - 0.5));
}
const fogos = [];
function fogueira(x, z, s = 1) {
  for (const a of [0.5, -0.5]) { const l = add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.06 * s, 0.06 * s, 0.7 * s, 6), toon('#5a3a28')), x, 0.06, z, 0.015); l.rotation.set(Math.PI / 2, a, 0); }
  const ch = new THREE.Mesh(new THREE.ConeGeometry(0.2 * s, 0.55 * s, 8), new THREE.MeshBasicMaterial({ color: '#ffa030' })); ch.position.set(x, 0.3 * s, z); scene.add(ch);
  const ch2 = new THREE.Mesh(new THREE.ConeGeometry(0.1 * s, 0.32 * s, 8), new THREE.MeshBasicMaterial({ color: '#ffe070' })); ch2.position.set(x, 0.22 * s, z + 0.05); scene.add(ch2);
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 170, 80))); gl.position.set(x, 0.5 * s, z); scene.add(gl);
  fogos.push({ ch, ch2, gl, s, x, z });
}
[[MX - 4, -3], [MX + 5, 2.5], [MX - 6, 6], [MX + 2, -8], [MX + 8, -5], [MX - 2, -12], [MX + 1.4, 14.5]].forEach(([x, z]) => fogueira(x, z, 1));
fogueira(MX + 1.7, 33.6, 0.8); // fogueira pequena dos 300 (reunião)
[[MX - 24, 6, 1.2, 1], [MX + 24, -2, 1.1, 2], [MX - 20, 24, 1, 3], [MX + 22, 26, 1.2, 4]].forEach(a => arbusto(...a));

// ——— luz (o anjo do Senhor só como luz) ———
const figuraCv = (() => { const c = canvas(256, 512), g = c.getContext('2d'); g.filter = 'blur(10px)'; g.fillStyle = 'rgba(255,244,200,1)';
  g.beginPath(); g.ellipse(128, 120, 46, 54, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(92, 170); g.quadraticCurveTo(128, 150, 164, 170); g.lineTo(206, 480); g.quadraticCurveTo(128, 500, 50, 480); g.closePath(); g.fill(); return c; })();
const anjo = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 2.3), glowMat(figuraCv)); scene.add(anjo);
const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 215, 140))); scene.add(halo);
const raios = Array.from({ length: 7 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 7), new THREE.MeshBasicMaterial({ color: '#ffe8b0', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); m.geometry.translate(0, 3.5, 0); scene.add(m); return m; });
function luzAnjo(x, y, z, k, tam = 4, comFigura = true, fs = 1) {
  halo.visible = k > 0.01; halo.position.set(x, y + 0.3, z - 0.05); halo.scale.set(tam, tam, 1); halo.material.opacity = 0.7 * k; halo.quaternion.copy(cam.quaternion);
  anjo.visible = comFigura && k > 0.01; anjo.position.set(x, y, z); anjo.material.opacity = 0.95 * k; anjo.quaternion.copy(cam.quaternion); anjo.scale.set(fs, fs, 1);
}
// brilhos de tocha (3D) e palha voando
const brilhos = Array.from({ length: 44 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 180, 90))); scene.add(m); return m; });
let nb = 0;
function brilho(x, y, z, s, o) { const m = brilhos[nb++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.scale.set(s, s, 1); m.material.opacity = o; m.quaternion.copy(cam.quaternion); }
const palhas = Array.from({ length: 30 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.03), new THREE.MeshBasicMaterial({ color: ['#f2cc52', '#e8b83a', '#fff0a0'][i % 3], side: THREE.DoubleSide })); scene.add(m); return m; });
const poCv = (() => { const c = canvas(256, 256), g = c.getContext('2d'); for (let i = 0; i < 7; i++) { const x = 70 + rnd(i) * 116, y = 80 + rnd(i * 3) * 100, r = 50 + rnd(i * 5) * 40, gr = g.createRadialGradient(x, y, 4, x, y, r); gr.addColorStop(0, 'rgba(200,170,130,0.9)'); gr.addColorStop(1, 'rgba(200,170,130,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); } return c; })();
const poeiras = Array.from({ length: 24 }, () => { const m = sprite(poCv, 1, 1, { alphaTest: 0, depthWrite: false, opacity: 0 }); scene.add(m); return m; });

// ——— personagens ———
const ELENCO = {
  gideao: { pele: '#c9946a', manto: '#7a8a4a', barra: '#e6c46a', faixa: '#8a5a2a', cabelo: '#4a3020', estilo: 'curto', barba: '#4a3020' },
  comp1: { pele: '#b98a62', manto: '#5e7fa8', faixa: '#e6c46a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  comp2: { pele: '#e2b98f', manto: '#a85e5e', barra: '#e6d3b0', cabelo: '#6b4a30', estilo: 'longo' },
  comp3: { pele: '#d9a87e', manto: '#8a6a9a', barra: '#e6d3b0', capuz: '#6a8a7a' },
  mid1: { pele: '#b98a62', manto: '#6a2a3a', barra: '#d8a83a', turbante: '#e8d8b0', turbante2: '#a83a2a', barba: '#1e1612', estilo: 'careca' },
  mid2: { pele: '#c99a72', manto: '#2a4a6a', faixa: '#d8a83a', turbante: '#d8a83a', turbante2: '#6a2a3a', barba: '#3a2418', estilo: 'careca' },
};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const c = canvas(800, 1000), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx };
}
const GIRO = {};
function pessoa(k, x, z, p, luz, y = 0, s = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(s); if (GIRO[k] !== undefined) c.m.scale.x = s * GIRO[k];
  c.m.material.color.set(luz); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800, 1000); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const PEITO = { armR: 0.75, bendR: -2.2 };
const ERGUE = { armL: 2.5, bendL: 0.3, armR: 2.5, bendR: 0.3 };
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const JARRO = { tochaL: true, armL: 0.3, bendL: -1.2 };           // tocha com o jarro na frente do peito
const JARRO_ALTO = { tochaL: true, armL: 2.5, bendL: 0.3 };        // erguido
const SEGURA = { armL: 0.9, bendL: -1.7, armR: 0.9, bendR: -1.7 }; // segurando a lã com as duas mãos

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
    calmo: mkTx({ e: i % 3 ? 'focus' : 'happy', look: lk * 0.5 }, D), espanto: mkTx({ e: 'surprised', look: lk, suor: true, ...ORA }, D),
    medoA: mkTx({ e: 'sad', walk: 1.4, look: lk }, D), medoB: mkTx({ e: 'sad', walk: -1.4, look: lk }, D),
    beber: mkTx({ e: 'focus', beber: 0.3, look: lk }, D),
    triste: mkTx({ e: 'focus', look: lk }, D),
    jarro: mkTx({ e: 'focus', look: lk, ...JARRO, cobre: 1 }, D),
    jarroAlto: mkTx({ e: 'focus', look: lk * 0.5, ...JARRO_ALTO, cobre: 1 }, D),
    grita: mkTx({ e: 'grita', ...ERGUE, tochaL: true, cacos: 1 }, D),
    sopra: mkTx({ e: 'focus', blink: true, ...JARRO_ALTO, cacos: 1, shofar: true, sopra: 1 }, D),
    festa: mkTx({ e: 'happy', ...ERGUE }, D),
    tochaFesta: mkTx({ e: 'happy', ...ERGUE, tochaL: true, cacos: 1 }, D),
  };
});
const MID = Array.from({ length: 8 }, (_, i) => {
  const D = { pele: PELES[(i + 2) % 5], manto: ['#6a2a3a', '#2a4a6a', '#5a3a2a', '#3a3a4a'][i % 4], barra: i % 2 ? '#d8a83a' : null, faixa: i % 3 === 0 ? '#c98a3a' : null, turbante: ['#e8d8b0', '#d8a83a', '#c8c0b0', '#a83a2a'][i % 4], turbante2: ['#a83a2a', '#6a2a3a', '#4a6a8a', '#e8d8b0'][i % 4], barba: i % 3 === 2 ? null : CAB[i % 5], estilo: 'careca' };
  const lk = i % 2 ? -0.7 : 0.7;
  return {
    a: mkTx({ e: 'neutral', walk: 1.4, look: lk }, D), b: mkTx({ e: 'neutral', walk: -1.4, look: lk }, D),
    corA: mkTx({ e: 'panico', walk: 1.6, look: lk, armL: 2.6, bendL: 0.5, armR: 2.6, bendR: 0.5 }, D), corB: mkTx({ e: 'panico', walk: -1.6, look: -lk, armL: 2.4, bendL: 0.7, armR: 2.7, bendR: 0.4 }, D),
    espanto: mkTx({ e: 'surprised', look: lk, ...ERGUE }, D), confuso: mkTx({ e: 'confuso', look: lk }, D),
  };
});
const EXC = Array.from({ length: 110 }, (_, i) => {
  const col = i % 11, row = Math.floor(i / 11);
  const x = AX + (col - 5) * 1.05 + (rnd(i * 3) - 0.5) * 0.35 + (row % 2) * 0.3, z = -8 + row * 1.0 + (rnd(i * 5) - 0.5) * 0.3;
  const fica = row >= 8 && col >= 3 && col <= 8, grupo = fica ? 0 : rnd(i * 11) < 0.3 ? 1 : 2;
  const lado = x < AX ? -1 : 1, pronto = rnd(i * 7) < 0.22 || fica;
  return { m: mkCard(), T: ISR[i % 10], x, z, grupo, lado, tA: pronto ? 0 : 24.0 + rnd(i * 7) * 2.4, tL: grupo === 2 ? 30.15 + rnd(i * 13) * 0.35 : grupo === 1 ? 34.6 + rnd(i * 13) * 0.35 : 99, n: i, k0: 0 };
});
EXC.filter(e => e.grupo === 0).forEach((e, k) => { e.k0 = k; });
const MIDC = Array.from({ length: 34 }, (_, i) => ({ m: mkCard(), T: MID[i % 8], n: i }));
function figurante(o, x, z, map, luz, y = 0, s = 1) { o.m.visible = true; o.m.position.set(x, y, z); o.m.scale.setScalar(s); o.m.material.map = map; o.m.material.needsUpdate = true; o.m.material.color.set(luz); encara(o.m); }
// a mão esquerda erguida (onde fica a chama da tocha), no mundo, para um cartão virado para a câmera
function maoAlta(o, s = 1) { const ry = o.m.rotation.y; return [o.m.position.x - Math.cos(ry) * 0.6 * s, o.m.position.y + 1.85 * s, o.m.position.z + Math.sin(ry) * 0.6 * s]; }

// ——— câmera ———
let treme = 0;
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a)), sx = treme ? Math.sin(t * 61) * treme : 0, sy = treme ? Math.sin(t * 47 + 1) * treme : 0;
  cam.position.set(lerp(p0[0], p1[0], k) + sx, lerp(p0[1], p1[1], k) + sy, lerp(p0[2], p1[2], k));
  cam.lookAt(lerp(l0[0], l1[0], k) + sx, lerp(l0[1], l1[1], k) + sy, lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1, l0, l1 || l0, fov]);
const GX = 200, GZ = 5.6, GY = 0.55; // Gideão em cima da rocha
const NZ = 32, FZ = 19;               // reunião dos 300 à noite; ponto do anel na frente da câmera
// 1 · o lagar; Gideão escondido, inseguro, malhando trigo
P(0, 3.52, [7.2, 4.8, 13.5], [5.2, 3.7, 10.2], [-0.6, 0.6, 0], [-0.3, 0.7, 0], 46);
P(3.52, 5.88, [0.4, 2.05, 3.1], [0.36, 2.0, 2.8], [0.04, 0.88, 0], null, 42);
P(5.88, 8.6, [1.7, 3.0, 4.5], [1.35, 2.8, 4.0], [0.05, 0.2, 0], null, 44);
// 2 · a luz aparece; os midianitas; "eu?"
P(8.6, 12.4, [0.1, 2.9, 5.2], [0.05, 2.85, 4.7], [-0.25, 1.15, -0.8], null, 46);
P(12.4, 13.88, [MX, 10, 34], [MX, 9, 30.5], [MX, 1, 0], null, 50);
P(13.88, 17.44, [0.22, 2.0, 3.0], [0.2, 1.95, 2.7], [0.02, 0.85, 0], null, 40);
// 3 · os sinais da lã
P(17.44, 19.0, [0.9, 2.5, EZ + 6.4], [0.8, 2.3, EZ + 5.8], [0.35, 0.6, EZ], null, 44);
P(19.0, 20.72, [0.3, 1.35, EZ + 3.4], [0.28, 1.3, EZ + 3.0], [0.04, 1.0, EZ - 0.2], null, 42);
P(20.72, 23.76, [1.0, 2.9, EZ + 6.6], [0.9, 2.6, EZ + 5.9], [0.35, 0.5, EZ], null, 46);
// 4 · 32 mil; vão embora os com medo; o riacho; sobram 300
P(23.76, 27.96, [AX, 8.6, 23], [AX, 8.1, 21], [AX, 0.6, -3], null, 50);
P(27.96, 29.9, [GX + 0.25, 1.95, GZ + 3.4], [GX + 0.22, 1.95, GZ + 3.0], [GX + 0.02, 1.9, GZ], null, 40);
P(29.9, 32.36, [AX, 8.6, 22], [AX, 8.4, 21.4], [AX, 0.6, -3], null, 50);
P(32.36, 34.52, [AX + 0.1, 2.4, -5.6], [AX + 0.05, 2.35, -6.0], [AX - 0.15, 0.95, -16.2], null, 50);
P(34.52, 36.72, [AX, 7.9, 20.4], [AX, 6.4, 17.2], [AX, 0.6, -3], [AX, 0.7, 0], 50);
P(36.72, 38.3, [AX + 1.9, 2.0, 11.6], [AX + 1.7, 2.0, 11.0], [AX + 0.2, 1.4, 3.6], null, 44);
P(38.3, 40.24, [GX + 0.25, 1.95, GZ + 3.2], [GX + 0.22, 1.95, GZ + 2.9], [GX + 0.02, 1.88, GZ], null, 40);
// 5 · à noite: a estratégia; tocha escondida, jarro, trombeta; os 300 em volta
P(40.24, 42.64, [MX, 1.7, NZ + 6.2], [MX, 1.7, NZ + 5.7], [MX, 1.35, NZ], null, 44);
P(42.64, 43.92, [MX + 0.15, 1.4, NZ + 3.0], [MX + 0.15, 1.4, NZ + 2.8], [MX, 1.2, NZ], null, 40);
P(43.92, 45.44, [MX + 0.15, 1.7, NZ + 7.2], [MX + 0.15, 1.7, NZ + 6.8], [MX + 0.15, 1.35, NZ], null, 44);
P(45.44, 47.28, [MX, 9.5, 31], [MX, 8.8, 28.5], [MX, 0, 3], null, 52);
// 6 · quebram os jarros; a luz explode; pânico; fogem
P(47.28, 47.7, [MX, 1.75, FZ + 5.6], [MX, 1.75, FZ + 5.45], [MX, 1.5, FZ], null, 44);
P(47.7, 48.4, [MX - 0.55, 1.8, FZ + 1.0], [MX - 0.55, 1.8, FZ + 0.93], [MX - 0.55, 1.76, FZ], null, 40);
P(48.4, 48.96, [MX, 1.75, FZ + 5.4], [MX, 1.75, FZ + 5.2], [MX, 1.5, FZ], null, 44);
P(48.96, 50.16, [MX, 13.5, 33], [MX, 12.8, 31], [MX, 0, 0], null, 52);
P(50.16, 53.0, [MX, 1.8, 10.5], [MX, 1.75, 9.8], [MX, 1.3, 1], null, 48);
P(53.0, 55.12, [MX, 1.6, 8.8], [MX, 1.6, 8.5], [MX, 1.25, 0], null, 44);
P(55.12, 56.88, [MX, 10, 28], [MX, 9.6, 26.5], [MX, 0, -7], null, 52);
// 7 · de madrugada: com 300 venceram uma multidão
P(56.88, 59.36, [MX, 1.85, FZ + 9.4], [MX, 1.85, FZ + 8.7], [MX, 1.45, FZ + 1.2], null, 44);
P(59.36, 60.8, [MX + 0.6, 3.4, FZ + 8.4], [MX + 0.5, 3.3, FZ + 7.9], [MX, 0.9, FZ - 14], null, 46);
// 8 · de volta ao lagar: a coragem nasce onde a gente se sente pequeno
P(60.8, 64.6, [0.3, 1.55, 8.4], [0.25, 1.5, 7.2], [0, 1.35, 2.6], null, 42);
P(64.6, DUR, [0.25, 1.5, 7.2], [0.4, 4.8, 16], [0, 1.35, 2.6], [0, 1.6, 0], 46);

const AMB = {
  dia: { top: '#3f80d8', hor: '#f2e0b8', hs: '#fff4e6', hg: '#8a8460', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },
  noite: { top: '#0e1638', hor: '#2c3a6a', hs: '#8a9ad0', hg: '#2a2a40', hi: 1.5, kc: '#a8b8e8', ki: 0.8, luz: '#b4c0e8' },
  manha: { top: '#5a8ad0', hor: '#ffe0b0', hs: '#fff0dc', hg: '#8a7a60', hi: 2.3, kc: '#ffe8c8', ki: 2.0, luz: '#fff2e2' },
  alvorada: { top: '#3a4a90', hor: '#ffb070', hs: '#ffd8b8', hg: '#6a5050', hi: 2.0, kc: '#ffb888', ki: 1.7, luz: '#ffe4d0' },
  nascer: { top: '#4a6ab8', hor: '#ffc070', hs: '#ffe8c8', hg: '#8a7058', hi: 2.3, kc: '#ffd0a0', ki: 2.0, luz: '#fff0dc' },
};
function ambiente(a, b = a, k = 0) {
  const c = (x, y) => mixc(x, y, k);
  skyMat.uniforms.top.value.set(c(a.top, b.top)); skyMat.uniforms.hor.value.set(c(a.hor, b.hor));
  hemi.color.set(c(a.hs, b.hs)); hemi.groundColor.set(c(a.hg, b.hg)); hemi.intensity = lerp(a.hi, b.hi, k); key.color.set(c(a.kc, b.kc)); key.intensity = lerp(a.ki, b.ki, k);
  return c(a.luz, b.luz);
}
const veu = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0, depthTest: false, depthWrite: false }));
veu.position.z = -0.3; veu.renderOrder = 999; cam.add(veu);
const _f = new THREE.Vector3(), _r = new THREE.Vector3();
function luaNoQuadro(dx = 0.12, dy = 0.3) { cam.getWorldDirection(_f); _r.crossVectors(_f, cam.up).normalize(); skyMat.uniforms.ld.value.copy(_f).addScaledVector(_r, dx).addScaledVector(cam.up, dy); }

// o anel dos 300 em volta do acampamento
const ANEL = Array.from({ length: 30 }, (_, i) => { const a = (i + 0.5) / 30 * Math.PI * 2; return [MX + Math.sin(a) * RA, Math.cos(a) * RA]; });
function anel(t, L, pick, glow = 0) {
  ANEL.forEach(([x, z], i) => {
    const e = EXC[i]; figurante(e, x, z, pick(e, i), L);
    if (glow) { const h = maoAlta(e), d = Math.hypot(x - cam.position.x, z - cam.position.z); const g = glow(i); if (g > 0) brilho(h[0], h[1], h[2], (0.9 + 0.05 * d) * g, 0.85 * g); }
  });
}
// o exército no campo (x = 200)
function exercito(t, L) {
  for (const e of EXC) {
    let x = e.x, z = e.z, map = e.grupo === 2 && t > 27.9 ? e.T.espanto : e.T.calmo;
    const fr = Math.floor(t * 4 + e.n * 0.5) % 2;
    if (t < e.tA) continue;
    const dA = 1.6, xs = e.x + e.lado * (9.5 - Math.abs(e.x - AX));
    if (t < e.tA + dA) { x = lerp(xs, e.x, (t - e.tA) / dA); map = fr ? e.T.a : e.T.b; }
    if (t >= e.tL) { const v = e.grupo === 2 ? 5.6 : 5.2; x = e.x + e.lado * (t - e.tL) * v; z = e.z - (t - e.tL) * 0.8; map = fr ? e.T.medoA : e.T.medoB; if (Math.abs(x - AX) > 10.5) continue; }
    if (e.grupo === 0 && t > 35.1) { // os que ficam se juntam atrás de Gideão
      const k = ease(t, 35.1, 36.1), tx = AX - 2.4 + (e.k0 % 6) * 0.95 + (e.k0 >= 6 ? 0.45 : 0), tz = e.k0 >= 6 ? 2.6 : 3.7;
      x = lerp(e.x, tx, k); z = lerp(e.z, tz, k); if (k > 0 && k < 1) map = fr ? e.T.a : e.T.b;
    }
    figurante(e, x, z, map, L, x === e.x && t > e.tA + dA && t < e.tL ? 0 : -Math.abs(Math.sin(t * 9 + e.n)) * 0.02);
  }
}

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  treme = t > 50.3 && t < 51.0 ? 0.015 : 0;
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  ceu.position.copy(cam.position);
  // luz e céu
  let L; skyMat.uniforms.sol.value = 0; skyMat.uniforms.lua.value = 0; skyMat.uniforms.estrelas.value = 0;
  if (t < 17.44) L = ambiente(AMB.dia);
  else if (t < 19.0) { L = ambiente(AMB.noite); skyMat.uniforms.estrelas.value = 0.7; skyMat.uniforms.lua.value = 1; luaNoQuadro(0.14, 0.28); }
  else if (t < 23.76) { L = ambiente(AMB.manha); skyMat.uniforms.sol.value = 1; skyMat.uniforms.sd.value.set(0.25, 0.1, -1); }
  else if (t < 40.24) L = ambiente(AMB.dia);
  else if (t < 56.88) {
    L = ambiente(AMB.noite); skyMat.uniforms.estrelas.value = 0.7; skyMat.uniforms.lua.value = 1; luaNoQuadro(0.1, 0.3);
    if (t >= 48.96 && t < 56.88) { const k = t < 50.16 ? ease(t, 49.0, 49.8) : 1; hemi.color.set(mixc('#8a9ad0', '#e0b0a0', 0.5 * k)); hemi.intensity = lerp(1.5, 1.9, k); }
  } else if (t < 60.8) { L = ambiente(AMB.alvorada); skyMat.uniforms.sol.value = 1; skyMat.uniforms.sd.value.set(0.35, 0.03, -1); }
  else { const k = ease(t, 64.6, 66.0); L = ambiente(AMB.nascer, AMB.manha, k * 0.6); skyMat.uniforms.sol.value = 1; skyMat.uniforms.sd.value.set(0.2, lerp(0.02, 0.09, ease(t, 60.8, 66.5)), -1); }
  const chave = [[42.64, 43.92], [13.88, 17.44], [38.3, 40.24], [47.28, 48.96], [60.8, DUR]].some(([a, b]) => t >= a && t < b);
  const B = s => !chave && blinkAt(t, s);
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in GIRO) delete GIRO[k];
  for (const e of EXC) e.m.visible = false;
  for (const e of MIDC) e.m.visible = false;
  halo.visible = false; anjo.visible = false; raios.forEach(r => r.material.opacity = 0);
  brilhos.forEach(b => b.visible = false); nb = 0; palhas.forEach(p => p.visible = false); poeiras.forEach(p => p.visible = false);
  gotas.forEach(g => g.visible = false); orvalho.forEach(o => o.visible = false); brilhoLa.visible = false; molhado.visible = false;
  luzP.intensity = 0; luzP2.intensity = 0;
  aguaTx.offset.x = t * 0.08;
  for (const f of fogos) { const fl = 1 + Math.sin(t * 7 + f.x) * 0.06; f.ch.scale.set(1, fl, 1); f.ch2.scale.set(1, 2 - fl, 1); const s = 2.2 * f.s; f.gl.scale.set(s, s, 1); f.gl.material.opacity = t >= 40.24 && t < 56.88 ? 0.7 : 0.35; f.gl.quaternion.copy(cam.quaternion); f.gl.visible = !(f.z > 30 && t >= 43.92 && t < 45.44); }
  la.visible = t >= 17.44 && t < 23.76; eiraG.visible = la.visible; laMat.color.set('#fbf8ee'); eiraMat.color.set('#d6bc8e');

  if (t < 3.52) {
    // ——— 1 · o lagar: Gideão espiando por cima da borda ———
    pessoa('gideao', 0.15, -0.1, { e: 'focus', blink: B(1), look: Math.sin(t * 1.6) }, L, FUNDO);
  } else if (t < 5.88) {
    // todo inseguro: olha para os lados, mãos no peito
    pessoa('gideao', 0, 0, { e: t > 4.9 ? 'surprised' : 'sad', blink: B(1), look: Math.sin((t - 3.52) * 2.4), suor: t > 4.92, ...ORA }, L, FUNDO);
  } else if (t < 8.6) {
    // malhando trigo escondido; em "guardar comida" abraça o saco
    if (t < 7.44) {
      const f = (t - 5.88) * 2.2 % 1, k = f < 0.35 ? f / 0.35 : 1 - (f - 0.35) / 0.65; // golpe rápido para baixo, sobe devagar
      pessoa('gideao', 0.1, 0.1, { e: 'focus', blink: B(1), look: -0.7, armR: lerp(2.6, 1.0, k), bendR: lerp(0.3, 0.4, k), vara: lerp(-0.5, 2.2, k), armL: 0.5, bendL: 0.4 }, L, FUNDO);
      palhas.forEach((p, i) => { const kk = ((t - 5.88) * 1.1 + rnd(i)) % 1; p.visible = true; p.position.set(0.55 + (rnd(i * 3) - 0.3) * 0.9 + kk * 0.3, FUNDO + 0.1 + kk * 0.9 * (0.5 + rnd(i * 5)), -0.45 + (rnd(i * 7) - 0.5) * 0.7); p.rotation.set(t * 4 + i, t * 3 + i, 0); });
    } else pessoa('gideao', 0.1, 0.1, { e: 'surprised', blink: B(1), look: Math.sin((t - 7.44) * 3) * 0.8, saco: true, armL: 0.9, bendL: -1.6, armR: 0.9, bendR: -1.6, suor: true }, L, FUNDO);
  } else if (t < 12.4) {
    // ——— 2 · a luz aparece debaixo da árvore e fala ———
    const k = ease(t, 9.55, 10.2), pulsa = 1 + 0.06 * Math.sin((t - 9.6) * 2.4);
    luzAnjo(-1.05, 2.05, -2.4, k * pulsa * 0.6, 3.0, true, 1.3);
    pessoa('gideao', 0.45, 0.1, { e: t > 9.75 ? 'surprised' : 'focus', blink: B(1), look: t > 9.7 ? -1 : 0.4, ...(t > 9.75 ? { armL: 1.55, bendL: 0.05, armR: 0.75, bendR: -2.2, lean: -3 } : { armR: 1.0, bendR: 0.4, vara: 1.6 }) }, mixc(L, '#fff2d0', 0.25 * k), FUNDO);
  } else if (t < 13.88) {
    // os midianitas: o acampamento enorme, de dia
    MIDC.forEach((e, i) => { const [tx, tz] = TENDAS[(i * 3) % TENDAS.length], dir = rnd(i) > 0.5 ? 1 : -1, x = tx + 1.4 + dir * ((t - 12.4) * 0.8), fr = Math.floor(t * 4 + i * 0.5) % 2; figurante(e, x, tz + 1.2, fr ? e.T.a : e.T.b, L); });
  } else if (t < 17.44) {
    // "não, para, eu?"
    const nao = t >= 15.36 && t < 16.0, para = t >= 16.0 && t < 16.48, eu = t >= 16.48;
    const pose = eu ? { e: 'surprised', ...PEITO, look: 0 } : para ? { e: 'surprised', armL: 1.9, bendL: -0.9, armR: 1.9, bendR: -0.9 } : nao ? { e: 'sad', look: Math.sin((t - 15.36) * 16), armL: 1.4, bendL: -0.6, armR: 1.4, bendR: -0.6, lean: Math.sin((t - 15.36) * 16) * 2 } : { e: 'confuso', look: -0.4 };
    luzAnjo(-1.05, 2.05, -2.4, 0.5, 3.0, false);
    pessoa('gideao', 0, 0, { blink: false, ...pose }, mixc(L, '#fff2d0', 0.2), FUNDO);
  } else if (t < 19.0) {
    // ——— 3 · 1º sinal (noite): o orvalho cai só sobre a lã ———
    laMat.color.set(mixc('#fbf8ee', '#8ea4c4', ease(t, 17.6, 18.8)));
    gotas.forEach((g, i) => { const kk = ((t - 17.44) * 1.3 + rnd(i)) % 1; g.visible = true; g.position.set(la.position.x + (rnd(i * 3) - 0.5) * 0.9, 3.0 - kk * 2.85, la.position.z + (rnd(i * 5) - 0.5) * 0.5); });
    brilhoLa.visible = true; brilhoLa.position.set(la.position.x, 0.6, la.position.z); brilhoLa.scale.set(1.8, 1.8, 1); brilhoLa.material.opacity = 0.35; brilhoLa.quaternion.copy(cam.quaternion);
    pessoa('gideao', 0.95, EZ - 0.4, { e: 'focus', blink: B(1), look: -0.8, ...ORA }, '#c4cef0');
  } else if (t < 20.72) {
    // de manhã: torce a lã encharcada e enche a tigela
    la.visible = false;
    pessoa('gideao', 0, EZ - 0.2, { e: t > 19.9 ? 'surprised' : 'focus', blink: B(1), look: 0, ...SEGURA, la: 'molhada', pinga: (t * 1.6) % 1, tigela: lerp(0.15, 0.9, ease(t, 19.0, 20.6)) }, L);
  } else if (t < 23.76) {
    // 2º sinal: a lã seca e o chão todo molhado, brilhando; Gideão tremendo
    eiraMat.color.set('#8a7e6e'); molhado.visible = true;
    orvalho.forEach((o, i) => { o.visible = true; o.scale.setScalar(0.7 + 0.5 * Math.sin(t * 2.2 + i * 1.7)); });
    const tr = t > 21.9 ? 0.03 : 0.015;
    pessoa('gideao', 0.95 + Math.sin(t * 43) * tr, EZ - 0.5, { e: 'surprised', blink: B(1), look: -0.9, suor: true, ...ORA, lean: Math.sin(t * 37) * (t > 21.9 ? 1.5 : 0.7) }, L);
  } else if (t < 27.96) {
    // ——— 4 · o povo se junta: 32 mil ———
    exercito(t, L);
    pessoa('gideao', GX, GZ, { e: t > 27.2 ? 'grita' : 'happy', blink: B(1), look: 0, ...(t > 27.2 ? { armR: 2.6, bendR: 0.2 } : {}) }, L, GY);
  } else if (t < 29.9) {
    // a luz manda; Gideão escuta, espantado
    const k = ease(t, 29.1, 29.6);
    luzAnjo(GX - 0.5, GY + 2.6, GZ - 2.2, k * 0.8, 2.4, false);
    pessoa('gideao', GX, GZ, { e: k > 0.2 ? 'surprised' : 'confuso', blink: B(1), look: k > 0.2 ? -0.5 : 0.3, ...(k > 0.2 ? PEITO : {}) }, mixc(L, '#fff2d0', 0.2 * k), GY);
  } else if (t < 32.36) {
    // os que estavam com medo vão embora
    exercito(t, L);
    pessoa('gideao', GX, GZ, { e: 'sad', blink: B(1), look: 0.8, armR: 1.5, bendR: 0.1 }, L, GY);
  } else if (t < 34.52) {
    // o riacho: os que bebem com a mão ficam; os outros vão embora
    const bebe = [1, 3];
    for (let k = 0; k < 5; k++) {
      const e = EXC[60 + k], x = AX - 2.6 + k * 0.95, z = -16.0 - (k % 2) * 0.35, sai = !bebe.includes(k) && t >= 33.12 + k * 0.05;
      const fr = Math.floor(t * 4 + k) % 2, ts = sai ? t - 33.12 - k * 0.05 : 0, xx = x - ts * 0.6 * (k < 2 ? 1 : -1), zz = z - ts * 2.6;
      figurante(e, xx, zz, bebe.includes(k) ? e.T.beber : sai ? (fr ? e.T.medoA : e.T.medoB) : e.T.triste, L);
    }
    pessoa('gideao', AX + 2.2, -16.4, { e: 'focus', blink: B(1), look: -1, ...(t > 33.12 ? { armL: 1.5, bendL: 0.1 } : {}) }, L);
  } else if (t < 36.72) {
    // sobram só 300
    exercito(t, L);
    pessoa('gideao', GX, GZ, { e: t > 35.36 ? 'surprised' : 'focus', blink: B(1), look: 0 }, L, GY);
  } else if (t < 38.3) {
    exercito(t, L);
    pessoa('gideao', GX, GZ, { e: 'sad', blink: B(1), look: -0.9 }, L, GY);
  } else if (t < 40.24) {
    // "acabou"
    const cai = t > 39.1;
    pessoa('gideao', GX, GZ, { e: 'sad', blink: false, look: -0.3, ...(cai ? { armR: 2.1, bendR: 1.9, armL: 0.15, bendL: 0.05, lean: -3 } : {}) }, L, GY);
  } else if (t < 42.64) {
    // ——— 5 · à noite, perto da fogueira: a estratégia ———
    const Lf = '#ffe0c0';
    pessoa('gideao', MX, NZ, { e: talk(t, 41.4, 42.5) ? 'talk' : 'happy', blink: B(1), look: 0, armR: 2.6, bendR: 0.5, armL: 0.3, bendL: 0.2 }, Lf);
    pessoa('comp1', MX - 1.05, NZ - 0.4, { e: t > 41.6 ? 'surprised' : 'focus', blink: B(2), look: 1 }, Lf);
    pessoa('comp2', MX + 1.05, NZ - 0.4, { e: t > 41.6 ? 'confuso' : 'focus', blink: B(3), look: -1 }, Lf);
    luzP.position.set(MX + 1.7, 1.0, NZ + 1.6); luzP.intensity = 2.0;
  } else if (t < 43.92) {
    // tocha escondida: o jarro desce sobre a chama
    pessoa('gideao', MX, NZ, { e: 'focus', blink: B(1), look: 0, ...JARRO, cobre: 1, armR: 0.9, bendR: -1.4 }, '#e8dcd4');
    luzP.position.set(MX + 1.7, 1.0, NZ + 1.6); luzP.intensity = 1.5;
  } else if (t < 45.44) {
    // jarro; trombeta
    const tromb = t >= 44.59;
    [['comp1', -0.95, 2], ['gideao', 0, 1], ['comp3', 0.9, 4]].forEach(([k, dx, s]) => pessoa(k, MX + dx, NZ - (dx ? 0.35 : 0), { e: 'focus', blink: B(s), look: -dx * 0.6, ...JARRO, cobre: 1, ...(tromb ? { shofar: true } : {}) }, '#d4d8f4'));
  } else if (t < 47.28) {
    // os 300 em volta do acampamento, no escuro, com os jarros
    anel(t, '#a8b4dc', e => e.T.jarro);
  } else if (t < 48.96) {
    // ——— 6 · quebram os jarros ———
    const k = ease(t, 47.92, 48.45), Lq = mixc('#c4cceb', '#ffe2c0', k), quebrou = t >= 47.92;
    const cac = clamp((t - 47.92) / 0.75);
    const close = t >= 47.7 && t < 48.4;
    if (!close) pessoa('comp1', MX - 0.95, FZ - 0.3, { e: quebrou ? 'grita' : 'focus', blink: false, look: 0.5, ...JARRO_ALTO, ...(quebrou ? { cacos: cac, armR: 2.5, bendR: 0.3 } : { cobre: 1 }) }, Lq);
    pessoa('gideao', MX, FZ, { e: 'focus', blink: quebrou, look: 0, ...JARRO_ALTO, ...(close ? { armL: 2.3, bendL: 0.1 } : {}), shofar: true, sopra: quebrou ? ease(t, 48.3, 48.5) : 0, ...(quebrou ? { cacos: cac } : { cobre: 1 }) }, Lq);
    if (!close) pessoa('comp2', MX + 0.95, FZ - 0.3, { e: quebrou ? 'grita' : 'focus', blink: false, look: -0.5, ...JARRO_ALTO, ...(quebrou ? { cacos: cac, armR: 2.5, bendR: 0.3 } : { cobre: 1 }) }, Lq);
    luzP.position.set(MX, 2.6, FZ + 1.2); luzP.intensity = 3 * k;
  } else if (t < 50.16) {
    // a luz explode: as tochas acendem em volta do acampamento, uma depois da outra
    anel(t, '#ffd8b4', (e, i) => i % 3 === 1 ? e.T.sopra : e.T.grita, i => { const d = Math.abs(((i + 15) % 30) - 15); return ease(t, 48.98 + (15 - d) * 0.03, 49.3 + (15 - d) * 0.03) * (1 + 0.25 * ease(t, 49.48, 49.9)); });
    luzP2.position.set(MX, 3, 12); luzP2.intensity = 2 * ease(t, 49.0, 49.8);
  } else if (t < 53.0) {
    // o acampamento em pânico: saem das tendas correndo
    anel(t, '#ffd8b4', (e, i) => i % 3 === 1 ? e.T.sopra : e.T.grita, () => 1);
    MIDC.slice(0, 12).forEach((e, i) => {
      const cx = MX + (rnd(i * 3 + 7) - 0.5) * 9, cz = -6 + rnd(i * 5 + 7) * 8, ph = rnd(i) * 6;
      const x = cx + Math.sin(t * 1.4 + ph) * 2.2, z = cz + Math.cos(t * 1.1 + ph) * 1.2;
      figurante(e, x, z, Math.floor(t * 6 + i) % 2 ? e.T.corA : e.T.corB, '#ffd0b0', -Math.abs(Math.sin(t * 10 + i)) * 0.04);
    });
    const s1 = ease(t, 50.3, 51.1), s2 = ease(t, 50.7, 51.5);
    const gira = (ph) => Math.cos(Math.max(0, t - 51.1) * 5 + ph); // corpo girando sem rumo
    GIRO.mid1 = s1 >= 1 ? gira(0) : 1; GIRO.mid2 = s2 >= 1 ? gira(2) : 1;
    const ag = (ph) => ({ armL: 2.3 + Math.sin(t * 11 + ph) * 0.5, bendL: 0.6, armR: 2.0 + Math.sin(t * 13 + ph) * 0.6, bendR: 0.8 });
    pessoa('mid1', lerp(MX - 3.0, MX - 0.9, s1) + Math.sin(t * 3) * 0.25 * (s1 >= 1), lerp(-1.0, 2.6, s1), { e: 'panico', blink: false, look: Math.sin(t * 6), ...ag(0), ...passo(t, 10) }, '#ffe0c4');
    pessoa('mid2', lerp(MX + 3.2, MX + 1.0, s2) + Math.sin(t * 3 + 1) * 0.25 * (s2 >= 1), lerp(-0.5, 2.2, s2), { e: 'panico', blink: false, look: Math.sin(t * 5 + 2), ...ag(2), ...passo(t, 10, 1) }, '#ffe0c4');
    luzP.position.set(MX, 2.5, 4); luzP.intensity = 2.4;
  } else if (t < 55.12) {
    // se confundem: dão um encontrão e ficam sem entender
    const k = clamp((t - 53.0) / 0.96), bateu = t >= 53.96, rec = ease(t, 53.96, 54.2);
    const x1 = bateu ? MX - 0.42 - rec * 0.25 + Math.sin(Math.max(0, t - 54.3) * 3) * 0.15 : lerp(MX - 2.6, MX - 0.42, k), x2 = bateu ? MX + 0.42 + rec * 0.25 - Math.sin(Math.max(0, t - 54.3) * 3.4) * 0.15 : lerp(MX + 2.6, MX + 0.42, k);
    const w = passo(t, 11), tont = Math.max(0, t - 54.3);
    if (tont > 0) { GIRO.mid1 = Math.cos(tont * 6); GIRO.mid2 = Math.cos(tont * 5.2 + 0.6); }
    const ag = (ph) => ({ armL: 2.3 + Math.sin(t * 11 + ph) * 0.5, bendL: 0.6, armR: 2.0 + Math.sin(t * 13 + ph) * 0.6, bendR: 0.8 });
    pessoa('mid1', x1, 0, { e: 'panico', blink: false, look: bateu ? Math.sin(t * 7) : 1, ...ag(0), ...(bateu ? { lean: -12 * (1 - ease(t, 54.2, 54.6)), ...passo(t, 9) } : { walk: w.walk, bob: w.bob }) }, '#ffe0c4');
    pessoa('mid2', x2, 0.05, { e: 'panico', blink: false, look: bateu ? Math.sin(t * 6 + 1) : -1, ...ag(2), ...(bateu ? { lean: 12 * (1 - ease(t, 54.2, 54.6)), ...passo(t, 9, 1.5) } : { walk: w.walk + 1.5, bob: w.bob }) }, '#ffe0c4');
    luzP.position.set(MX, 2.4, 3); luzP.intensity = 2.4;
  } else if (t < 56.88) {
    // fogem para longe, trombando uns nos outros
    anel(t, '#ffd8b4', (e, i) => i % 3 === 1 ? e.T.sopra : e.T.grita, () => 1);
    MIDC.forEach((e, i) => {
      const x0 = MX + (rnd(i * 3 + 7) - 0.5) * 14, z0 = 4 - rnd(i * 5 + 7) * 10, v = 4 + rnd(i * 9) * 2.5;
      const z = z0 - (t - 55.12) * v, x = x0 + Math.sin(t * 3 + i) * 0.35;
      figurante(e, x, z, Math.floor(t * 6 + i) % 2 ? e.T.corA : e.T.corB, '#ffd0b0', -Math.abs(Math.sin(t * 10 + i)) * 0.04);
    });
    poeiras.forEach((p, i) => { const kk = ((t - 55.12) * 0.7 + rnd(i)) % 1; p.visible = true; p.position.set(MX + (rnd(i * 3) - 0.5) * 16, 0.4 + kk * 0.6, -4 - (t - 55.12) * 4 - rnd(i * 5) * 8); p.quaternion.copy(cam.quaternion); const s = 1.6 + kk * 1.6; p.scale.set(s, s * 0.6, 1); p.material.opacity = Math.sin(kk * Math.PI) * 0.35; });
  } else if (t < 59.36) {
    // ——— 7 · de madrugada: Gideão e os 300 comemoram ———
    const vence = t >= 58.96;
    const pos = [[-1.9, -1.6], [-0.95, -1.75], [0.95, -1.75], [1.9, -1.6], [-1.45, -2.6], [-0.5, -2.7], [0.5, -2.7], [1.45, -2.6], [-2.3, -3.4], [-1.2, -3.6], [0, -3.7], [1.2, -3.6], [2.3, -3.4]];
    pos.forEach(([dx, dz], i) => { const e = EXC[40 + i]; figurante(e, MX + dx, FZ + dz, vence ? (i % 2 ? e.T.festa : e.T.tochaFesta) : e.T.calmo, L); });
    pessoa('gideao', MX, FZ, { e: 'happy', blink: B(1), look: 0, ...(vence ? ERGUE : {}) }, L);
  } else if (t < 60.8) {
    // o grupo de Gideão comemorando na frente; o acampamento vazio atrás
    const pos = [[-1.5, -1.3], [1.5, -1.3], [-0.75, -1.5], [0.75, -1.5], [-2.1, -2.3], [-1.05, -2.5], [0, -2.6], [1.05, -2.5], [2.1, -2.3]];
    pos.forEach(([dx, dz], i) => { const e = EXC[40 + i]; figurante(e, MX + dx, FZ + dz, i % 2 ? e.T.festa : e.T.tochaFesta, L, -Math.abs(Math.sin(t * 7 + i)) * 0.06); });
    pessoa('gideao', MX, FZ, { e: 'happy', blink: B(1), look: 0, ...ERGUE, bob: -Math.abs(Math.sin(t * 6)) * 0.02 }, L);
  } else {
    // ——— 8 · de volta ao lagar, ao nascer do sol ———
    const nasce = ease(t, 64.6, 65.6);
    luzAnjo(0.9, 2.9, 0.2, 0.35 * nasce, 6, false);
    pessoa('gideao', 0, 2.6, { e: 'happy', blink: false, look: 0, ...(t > 64.68 ? PEITO : {}), brilho: 0.5 * nasce }, mixc(L, '#fff0d0', 0.2 * nasce));
  }
  for (const c of Object.values(cards)) if (c.m.visible) encara(c.m);
  veu.material.opacity = ease(t, 66.9, 67.42);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
