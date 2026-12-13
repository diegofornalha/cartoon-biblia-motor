// 018 · O Sermão do Monte — estilo Cartoon 3D. Sem texto, letras ou números. Deus só como LUZ.
// Jesus com o visual da série (020-batismo). Linha do tempo = narração (018_sermao-monte.mp3); cada evento cai no segundo da palavra.
// Lugares distantes no mundo: o MONTE junto ao mar da Galileia (x = 0), o PÁTIO da vila onde cada ensinamento vira uma ação (x = 200),
// a CASA à noite (x = 400) e a PRAIA das duas casas, na rocha e na areia (x = -200).
// Cada ensinamento citado = um corte curto com uma ação concreta; entre os blocos, volta a Jesus sentado no monte com a multidão na encosta.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 73.76;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#dfe8ec', 90, 380);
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
const esfera = (r, ws = 18, hs = 12) => new THREE.SphereGeometry(r, ws, hs);
const cil = (r0, r1, h, n = 12) => new THREE.CylinderGeometry(r0, r1, h, n);
const caixa = (w, h, d) => new THREE.BoxGeometry(w, h, d);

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
const lampLuz = new THREE.PointLight('#ffb45a', 0, 9, 1.6); scene.add(lampLuz);

const chaoTx = (cor, rep, claro = '255,240,210', escuro = '150,100,60') => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? claro : escuro},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
function oliveira(x, y, z, s = 1) {
  add(scene, new THREE.Mesh(cil(0.13 * s, 0.2 * s, 1.5 * s, 8), toon('#7a5a3a')), x, y + 0.75 * s, z, 0.02);
  for (let k = 0; k < 5; k++) add(scene, new THREE.Mesh(esfera((0.55 + rnd(x + k) * 0.25) * s, 14, 10), toon(k % 2 ? '#6f8f4a' : '#829f58')), x + Math.cos(k * 1.3) * 0.55 * s, y + (1.65 + (k % 2) * 0.3) * s, z + Math.sin(k * 1.3) * 0.4 * s, 0.03);
}

// ——————————————————— MONTE (x = 0): colina verde junto ao mar da Galileia ———————————————————
const hM = (x, z) => 5.5 * Math.exp(-(x * x) / (2 * 11 * 11) - ((z + 11) * (z + 11)) / (2 * 6.5 * 6.5));
{
  const geo = new THREE.PlaneGeometry(140, 140, 140, 140); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position; for (let i = 0; i < pos.count; i++) pos.setY(i, hM(pos.getX(i), pos.getZ(i)));
  geo.computeVertexNormals();
  const grama = textura('#86b35a', g => { for (let i = 0; i < 1400; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '200,230,140' : '60,110,40'},${.18 + rnd(i * 3) * .2})`; g.lineWidth = 2; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 2, y - 8); g.stroke(); } }, 30);
  add(scene, new THREE.Mesh(geo, toon('#ffffff', { map: grama })), 0, 0, 0, 0);
  // o mar da Galileia à esquerda e ao fundo
  const mar = textura('#4a9ad0', g => { for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(210,240,255,${.25 + rnd(i) * .3})`; g.beginPath(); g.ellipse(rnd(i * 3) * 512, rnd(i * 7) * 512, 30 + rnd(i) * 40, 3, 0, 0, 7); g.fill(); } }, 1); mar.repeat.set(10, 10);
  const lago = new THREE.Mesh(new THREE.PlaneGeometry(220, 260), toon('#ffffff', { map: mar, emissive: new THREE.Color('#1c5a8a'), emissiveIntensity: 0.35 })); lago.rotation.x = -Math.PI / 2; add(scene, lago, -136, 0.25, -40, 0);
  // montes ao longe
  for (const [x, z, s, h, c] of [[40, -95, 34, 14, '#8aa860'], [-10, -120, 40, 18, '#7a9a58'], [80, -110, 30, 12, '#94b06a'], [-60, -140, 40, 16, '#8aa0a8']]) add(scene, new THREE.Mesh(new THREE.ConeGeometry(s, h, 9), toon(c)), x, h / 2 - 1, z, 0.2);
  // oliveiras nas laterais da encosta, longe da multidão
  for (const [x, z, s] of [[-7.5, -6.5, 1.1], [7.2, -7.5, 1.2], [-9, -1.5, 1.0], [8.6, -2.5, 1.0], [-4.5, -12, 1.2], [5, -13, 1.1], [11, -10, 1.2], [-12, -9, 1.1]]) oliveira(x, hM(x, z) - 0.1, z, s);
  // flores do campo (lírios) espalhadas
  for (let i = 0; i < 260; i++) { const x = (rnd(i * 3) - 0.5) * 26, z = -14 + rnd(i * 5) * 20; if (Math.abs(x) < 4.5 && z > -6.5) continue;
    const m = new THREE.Mesh(esfera(0.05, 6, 4), new THREE.MeshBasicMaterial({ color: ['#ffffff', '#f2d040', '#c88ad8', '#ffffff'][i % 4] })); m.position.set(x, hM(x, z) + 0.04, z); scene.add(m); }
  // pedras e a pedra onde Jesus se senta
  for (const [x, z, s] of [[-3.8, -5.5, .35], [4.2, -6, .45], [-5.4, -2.8, .3], [5.6, -1.2, .35], [2.0, -7.6, .4]]) add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), toon('#a8a296')), x, hM(x, z) + s * 0.3, z);
}
const JX = 0, JZ = -4.5, JY = hM(JX, JZ);
{ const r = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.5, 1), toon('#b0a898')), JX, JY + 0.12, JZ - 0.42, 0.03); r.scale.set(1.5, 0.95, 0.7); }

// ——————————————————— PÁTIO da vila (x = 200) ———————————————————
const PX = 200, VX = n => PX + (n - 4) * 4.2;
{
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), toon('#ffffff', { map: chaoTx('#d8c09a', 24) })); chao.rotation.x = -Math.PI / 2; add(scene, chao, PX, 0.01, 0, 0);
  // muro e casas ao fundo
  const muro = textura('#e2c9a0', g => { for (let r = 0; r < 16; r++) for (let c = 0; c < 8; c++) { g.strokeStyle = 'rgba(140,100,60,.35)'; g.lineWidth = 3; g.strokeRect(c * 64 + (r % 2) * 32, r * 32, 64, 32); } }, 1); muro.repeat.set(16, 2);
  add(scene, new THREE.Mesh(caixa(60, 3.2, 0.5), toon('#ffffff', { map: muro })), PX, 1.6, -2.4, 0.04);
  for (let i = 0; i < 12; i++) {
    const x = PX - 24 + i * 4.2 + 1.6;
    add(scene, new THREE.Mesh(caixa(0.9, 1.7, 0.1), toon('#7a4a2a')), x, 0.85, -2.12, 0.03);                       // porta
    add(scene, new THREE.Mesh(caixa(0.55, 0.5, 0.1), toon('#4a3a3a')), x - 1.6, 2.1, -2.12, 0.03);                  // janela
    if (i % 2) add(scene, new THREE.Mesh(cil(0.22, 0.16, 0.5, 12), toon('#c8683a')), x + 0.9, 0.25, -1.9, 0.03);   // jarro encostado
  }
  for (let i = 0; i < 6; i++) oliveira(PX - 22 + i * 8.4 + 3.6, 0, -3.6, 1.2);
  // casas mais altas atrás do muro
  for (let i = 0; i < 10; i++) add(scene, new THREE.Mesh(caixa(3.4, 2.2 + rnd(i) * 1.6, 3), toon(i % 2 ? '#d8b88a' : '#e6d0a8')), PX - 22 + i * 5, 3.2, -5.5, 0.05);
  // banco de pedra (humildade, n = 2)
  add(scene, new THREE.Mesh(caixa(0.95, 0.42, 0.42), toon('#b4aa98')), VX(2) - 0.2, 0.21, -0.3, 0.03);
  // mesa com a panela (sal, n = 4)
  add(scene, new THREE.Mesh(caixa(1.3, 0.08, 0.55), toon('#9a6a3a')), VX(4) + 0.1, 0.74, 0.45, 0.025);
  for (const dx of [-0.55, 0.75]) add(scene, new THREE.Mesh(caixa(0.08, 0.7, 0.45), toon('#7a4a2a')), VX(4) + dx, 0.35, 0.45, 0.02);
}
const PANELA = new THREE.Vector3(VX(4) + 0.08, 0.78, 0.45);
add(scene, new THREE.Mesh(cil(0.24, 0.19, 0.26, 18), toon('#b05a30')), PANELA.x, PANELA.y + 0.13, PANELA.z, 0.025);
add(scene, new THREE.Mesh(cil(0.215, 0.215, 0.02, 18), toon('#a8743a')), PANELA.x, PANELA.y + 0.245, PANELA.z, 0);
const VAPOR = Array.from({ length: 5 }, () => { const m = new THREE.Mesh(esfera(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); scene.add(m); return m; });
const SAL = Array.from({ length: 22 }, () => { const m = new THREE.Mesh(esfera(0.011, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })); m.visible = false; scene.add(m); return m; });
// a pedra pesada (refém do ódio, n = 7)
const PEDRA = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.2, 0), toon('#a8a49a')), 0, -5, 0, 0.03);

// ——————————————————— CASA à noite (x = 400) ———————————————————
const CX = 400;
{
  const tab = textura('#a87a4a', g => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? 'rgba(90,50,20,.18)' : 'rgba(255,230,190,.12)'; g.fillRect(0, i * 32, 512, 32); g.fillStyle = 'rgba(60,30,10,.4)'; g.fillRect(0, i * 32, 512, 2); } }, 1); tab.repeat.set(6, 6);
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), toon('#ffffff', { map: tab })); chao.rotation.x = -Math.PI / 2; add(scene, chao, CX + 2.5, 0.01, 2, 0);
  const reboco = textura('#e8d2ac', g => { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},.12)`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10, 6, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(caixa(16, 4, 0.2), toon('#ffffff', { map: reboco })), CX + 2.5, 2, -1.6, 0.03);
  add(scene, new THREE.Mesh(caixa(0.2, 4, 10), toon('#e0c8a0')), CX - 4, 2, 3.4, 0.03);
  add(scene, new THREE.Mesh(caixa(0.2, 4, 10), toon('#e0c8a0')), CX + 9, 2, 3.4, 0.03);
  add(scene, new THREE.Mesh(caixa(16, 0.2, 10), toon('#8a6a4a')), CX + 2.5, 3.6, 3.4, 0.03);
  for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(caixa(0.18, 0.18, 10), toon('#6a4a2a')), CX - 3 + i * 1.7, 3.42, 3.4, 0.02);
  // a mesa e o candelabro (lâmpada no alto)
  add(scene, new THREE.Mesh(caixa(0.7, 0.07, 0.45), toon('#9a6a3a')), CX + 0.55, 0.7, 0.28, 0.025);
  for (const dx of [0.25, 0.85]) add(scene, new THREE.Mesh(caixa(0.06, 0.67, 0.4), toon('#7a4a2a')), CX + dx, 0.335, 0.28, 0.02);
  add(scene, new THREE.Mesh(cil(0.03, 0.035, 1.42, 8), toon('#7a5a3a')), CX + 0.42, 0.71, -0.25, 0.02);
  add(scene, new THREE.Mesh(cil(0.15, 0.2, 0.05, 14), toon('#7a5a3a')), CX + 0.42, 0.025, -0.25, 0.02);
  add(scene, new THREE.Mesh(cil(0.13, 0.08, 0.04, 14), toon('#8a6a44')), CX + 0.42, 1.43, -0.25, 0.02);
  // canto de oração (x = CX + 5): janela, porta fechada, cama baixa
  add(scene, new THREE.Mesh(caixa(1.0, 2.0, 0.12), toon('#7a4a2a')), CX + 6.0, 1.0, -1.45, 0.03);
  for (const dy of [0.5, 1.5]) add(scene, new THREE.Mesh(caixa(1.0, 0.08, 0.04), toon('#5a3418')), CX + 6.0, dy, -1.37, 0);
  add(scene, new THREE.Mesh(caixa(0.8, 0.12, 1.9), toon('#8a6a44')), CX + 5.75, 0.2, -0.45, 0.025);
  add(scene, new THREE.Mesh(caixa(0.8, 0.12, 1.6), toon('#5e7fa8')), CX + 5.75, 0.32, -0.35, 0.02);
  add(scene, new THREE.Mesh(caixa(0.5, 0.12, 0.3), toon('#f2ead8')), CX + 5.75, 0.42, -1.1, 0.02);
}
const JANELA = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.75), new THREE.MeshBasicMaterial({ color: '#203050', fog: false })); JANELA.position.set(CX + 4.2, 1.85, -1.48); scene.add(JANELA); contorno(JANELA, 0.03);
for (const [w, h, dx, dy] of [[0.06, 0.8, 0, 0], [0.8, 0.06, 0, 0]]) add(scene, new THREE.Mesh(caixa(w, h, 0.04), toon('#5a3418')), CX + 4.2 + dx, 1.85 + dy, -1.45, 0);
// a lamparina, o cesto e o brilho
const LAMP = new THREE.Group(); scene.add(LAMP);
{
  const corpo = add(LAMP, new THREE.Mesh(esfera(0.07, 14, 10), toon('#c8683a')), 0, 0.03, 0, 0.012); corpo.scale.set(1.3, 0.55, 1);
  add(LAMP, new THREE.Mesh(cil(0.02, 0.025, 0.05, 8), toon('#c8683a')), 0.08, 0.04, 0, 0.01);
  const ch = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.08, 10), new THREE.MeshBasicMaterial({ color: '#ffd060' })); ch.position.set(0.09, 0.1, 0); LAMP.add(ch);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), glowMat(brilhoCv(255, 200, 110), 0.9)); g.position.set(0.09, 0.1, 0.02); g.name = 'glow'; LAMP.add(g);
}
const CESTO = new THREE.Group(); scene.add(CESTO);
{
  // cesto de palha escuro e opaco, de boca para baixo: tapa a luz por completo
  add(CESTO, new THREE.Mesh(cil(0.2, 0.26, 0.27, 18, 1), toon('#5a3a22')), 0, 0.135, 0, 0.018);
  add(CESTO, new THREE.Mesh(cil(0.27, 0.27, 0.035, 18, 1), toon('#4a2c18')), 0, 0.018, 0, 0.012);
}
const FRESTA = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.35), glowMat(brilhoCv(255, 200, 110), 0)); scene.add(FRESTA);
const PERTO = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), glowMat(brilhoCv(255, 236, 180), 0)); scene.add(PERTO);   // a presença bem perto (só luz)

// ——————————————————— PRAIA das duas casas (x = -200) ———————————————————
const BX = 650;
const MARZ0 = -3.4;
const onda = textura('#3f8fc8', g => { for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(200,236,255,${.25 + rnd(i) * .3})`; g.beginPath(); g.ellipse(rnd(i * 3) * 512, rnd(i * 7) * 512, 30 + rnd(i) * 40, 3, 0, 0, 7); g.fill(); } }, 1); onda.repeat.set(8, 8);
const MAR = new THREE.Mesh(new THREE.PlaneGeometry(80, 1), toon('#ffffff', { map: onda, emissive: new THREE.Color('#1c5a8a'), emissiveIntensity: 0.4 })); MAR.rotation.x = -Math.PI / 2; scene.add(MAR);
const ESPUMA = new THREE.Mesh(caixa(80, 0.04, 0.22), toon('#f2faff')); scene.add(ESPUMA);
function marAte(zf, y = 0.04) { const zb = -80; MAR.scale.y = zf - zb; MAR.position.set(BX, y, (zf + zb) / 2); ESPUMA.position.set(BX, y + 0.005, zf - 0.08); }
{
  const areia = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), toon('#ffffff', { map: chaoTx('#ecd29a', 26) })); areia.rotation.x = -Math.PI / 2; add(scene, areia, BX, 0.01, 10, 0);
  // a rocha grande e a casa em cima dela
  const rocha = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), toon('#8e8a90')), BX - 2.2, 0.75, -1.6, 0.04); rocha.scale.set(1.9, 1.35, 1.7);
  add(scene, new THREE.Mesh(caixa(2.6, 0.3, 2.2), toon('#9a969a')), BX - 2.2, 1.85, -1.6, 0.03);
  const casa = (G, x, y, z) => {
    add(G, new THREE.Mesh(caixa(1.5, 1.25, 1.3), toon('#e8d2a8')), x, y + 0.625, z, 0.03);
    add(G, new THREE.Mesh(caixa(1.7, 0.12, 1.5), toon('#b08a5a')), x, y + 1.31, z, 0.03);
    add(G, new THREE.Mesh(caixa(0.42, 0.75, 0.05), toon('#7a4a2a')), x, y + 0.375, z + 0.66, 0.02);
    add(G, new THREE.Mesh(caixa(0.32, 0.28, 0.05), toon('#4a3a3a')), x + 0.48, y + 0.85, z + 0.66, 0.02);
  };
  casa(scene, BX - 2.2, 2.0, -1.6);
  for (const [x, z, h] of [[BX - 6.5, -2.5, 4.2], [BX + 5.2, -2.8, 4.0], [BX - 8.5, 0.5, 3.8]]) {
    for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.15, 0.19, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, h * k + h / 12, z, 0.02); }
  }
}
const PALMAS = [[BX - 6.5, -2.5, 4.2], [BX + 5.2, -2.8, 4.0], [BX - 8.5, 0.5, 3.8]].map(([x, z, h]) => {
  const G = new THREE.Group(); G.position.set(x + 0.25, h + 0.1, z); scene.add(G);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon(i % 2 ? '#4f8a3a' : '#6aa04a')), Math.cos(a) * 0.8, 0, Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
  return G;
});
// a casa na areia: blocos (para ser construída e depois cair)
const AREIA = { x: BX + 1.7, z: -1.3 };
const BLOCOS = [];
{
  const cores = ['#e6cfa0', '#dcc290', '#e8d4a8'];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const porta = r < 2 && c === 1;
    const m = add(scene, new THREE.Mesh(caixa(0.36, 0.4, 0.3), toon(porta ? '#7a4a2a' : cores[(r + c) % 3])), 0, 0, 0, 0.02);
    BLOCOS.push({ m, x: AREIA.x - 0.54 + c * 0.36, y: 0.2 + r * 0.4, z: AREIA.z + 0.5, r, c, ord: r * 4 + c });
  }
  const lado = add(scene, new THREE.Mesh(caixa(1.44, 1.2, 1.0), toon('#d8bc88')), 0, 0, 0, 0.02);
  BLOCOS.push({ m: lado, x: AREIA.x, y: 0.6, z: AREIA.z - 0.15, r: -1, c: 0, ord: -1 });
  const teto = add(scene, new THREE.Mesh(caixa(1.62, 0.12, 1.45), toon('#b08a5a')), 0, 0, 0, 0.025);
  BLOCOS.push({ m: teto, x: AREIA.x, y: 1.26, z: AREIA.z - 0.05, r: 3, c: 0, ord: 12 });
}
// chuva
const CHUVA = new THREE.Group(); scene.add(CHUVA);
{
  const v = []; for (let i = 0; i < 700; i++) { const x = (rnd(i) - 0.5) * 16, y = rnd(i * 3) * 9, z = -4 + rnd(i * 7) * 13; v.push(x, y, z, x - 0.06, y - 0.45, z); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  const mat = new THREE.LineBasicMaterial({ color: '#dfe8f4', transparent: true, opacity: 0 });
  for (let k = 0; k < 2; k++) { const l = new THREE.LineSegments(geo, mat); l.position.y = k * 9; CHUVA.add(l); }
  CHUVA.position.set(BX, 0, 0);
}
// pétalas no ar (as palavras "ecoando")
const PETALAS = Array.from({ length: 26 }, (_, i) => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.045, 8), new THREE.MeshBasicMaterial({ color: ['#ffffff', '#f2d040', '#f6c8e0'][i % 3], side: THREE.DoubleSide })); m.scale.y = 0.6; m.visible = false; scene.add(m); return m; });

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  homem: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#b5603c', cabelo: '#3a2418', estilo: 'curto' },
  triste: { pele: '#b98a62', manto: '#2a6a6a', barra: '#e6d3b0', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  chorona: { pele: '#e2b48c', manto: '#7a3a6a', barra: '#e6d3b0', cabelo: '#4a2c1a', estilo: 'longo', cilios: true },
  amiga: { pele: '#c99a72', manto: '#d8a83a', faixa: '#7a4a20', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
  velho: { pele: '#c99a72', manto: '#8a7a6a', faixa: '#5a3a22', cabelo: '#e8e4dc', estilo: 'curto', barba: '#e8e4dc' },
  pobre: { pele: '#b98a62', manto: '#a89070', saco: true, cabelo: '#3a2a20', estilo: 'curto', barba: '#3a2a20' },
  mae: { pele: '#d9a87e', manto: '#a85e5e', barra: '#e6d3b0', capuz: '#c98a3a', cilios: true },
  menino: { pele: '#e2b98f', manto: '#7a8a4a', faixa: '#b5603c', cabelo: '#6b4a30', estilo: 'curto' },
  moleque: { pele: '#c99a72', manto: '#c0402a', faixa: '#5a3a22', cabelo: '#1e1612', estilo: 'curto' },
  perseg: { pele: '#a87850', manto: '#5a4a6a', faixa: '#2a1d16', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', turbante: '#7a6a5a', turbante2: '#4a3a30' },
  raivoso: { pele: '#c9946a', manto: '#9a5a3a', faixa: '#4a2c18', cabelo: '#2a1a10', estilo: 'curto', barba: '#2a1a10' },
  critico: { pele: '#e2b98f', manto: '#3a6a5a', barra: '#f2c230', cabelo: '#4a3020', estilo: 'curto', barba: '#4a3020' },
  constr: { pele: '#d9a87e', manto: '#c0703a', faixa: '#5a3a22', cabelo: '#3a2418', estilo: 'curto', turbante: '#e6d3b0', turbante2: '#b08a5a' },
  pedro: { pele: '#c9946a', manto: '#5a6a8a', faixa: '#3a2a20', cabelo: '#9a9690', estilo: 'curto', barba: '#9a9690' },
  joao: { pele: '#e2b48c', manto: '#a8503a', barra: '#e6d3b0', cabelo: '#3a2418', estilo: 'longo' },
  sabio: { pele: '#b98a62', manto: '#4f7a46', barra: '#e6d3b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
};
const DISC = [['pedro', -0.8, 0.05, 0.9], ['joao', 0.8, 0.05, -0.9]];
const PRECE = () => ({ ...ik(-1, 291, 600, 150), ...ik(1, 309, 600, 150) });   // sentado: mãos postas juntas no peito
const HD = { jesus: 2, mae: 1.5, menino: 1.5, homem: 1.5, constr: 1.5 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.25, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
function pessoa(k, x, z, p, luzc, y = 0, s = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(s);
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 0.8, bendL: -0.35, armR: 0.8, bendR: -0.35 };
const QUIETO = { armL: 0.45, bendL: -1.75, armR: 0.45, bendR: -1.75 };
const COLO = { armL: 0.35, bendL: -1.2, armR: 0.35, bendR: -1.2 };   // sentado: mãos no colo
const PEITO_R = { armR: 0.35, bendR: -2.5 };
const PEITO_L = { armL: 0.35, bendL: -2.5 };
// braço de dois segmentos (igual ao arm() do toon2): ik = ângulos para a mão chegar em (u, v) do desenho; fk = onde a mão fica
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const paraU = (cx, s, wx) => 300 + (wx - cx) * 500 / s, paraV = (cy, s, wy) => 1000 - (wy - cy) * 500 / s;
const ikW = (side, cx, cy, s, wx, wy, dy = 0) => ik(side, paraU(cx, s, wx), paraV(cy, s, wy), dy);
function fkW(side, ang, bend, cx, cy, s = 1, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, a1 = ang * side, a2 = a1 + bend * side;
  const u = sx + Math.sin(a1) * 120 + Math.sin(a2) * 120, v = sy + Math.cos(a1) * 120 + Math.cos(a2) * 120;
  return [cx + (u - 300) / 500 * s, cy + (1000 - v) / 500 * s];
}

// ——— a multidão: figurantes com desenhos prontos (cache) ———
const POVO_D = [
  { pele: '#c99a72', manto: '#4f7a46', barra: '#e6d3b0', cabelo: '#2a1d16', barba: '#2a1d16', estilo: 'curto', turbante: '#c8b088', turbante2: '#8a6a3a' },
  { pele: '#e2b48c', manto: '#c0703a', faixa: '#e6d3b0', cabelo: '#6b4a30', estilo: 'longo', capuz: '#8a4a7a', cilios: true },
  { pele: '#b98a62', manto: '#2a6a6a', barra: '#f2c230', cabelo: '#e8e4dc', barba: '#e8e4dc', estilo: 'curto' },
  { pele: '#d9a87e', manto: '#7a3a6a', barra: '#e6d3b0', cabelo: '#3a2418', estilo: 'curto' },
  { pele: '#e2b98f', manto: '#d8a83a', faixa: '#7a4a20', cabelo: '#4a2c1a', estilo: 'longo', cilios: true },
  { pele: '#a87850', manto: '#5e7fa8', faixa: '#b5603c', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  { pele: '#c99a72', manto: '#a85e5e', barra: '#e6d3b0', cabelo: '#2a1d16', estilo: 'longo', capuz: '#4f7a8a', cilios: true },
  { pele: '#e2b98f', manto: '#8a6a9a', faixa: '#e6d3b0', cabelo: '#6b4a30', estilo: 'curto' },
  { pele: '#b98a62', manto: '#9a7a4a', barra: '#5a3a22', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  { pele: '#d9a87e', manto: '#4a6a8a', faixa: '#c98a3a', cabelo: '#2a1d16', estilo: 'longo', cilios: true },
];
const mkTx = (p, D) => { const cv = canvas(400, 500), g = cv.getContext('2d'); g.scale(0.5, 0.5); g.translate(100, 0); drawRobed(g, p, D); return tex(cv); };
const TXC = {};
const POSES = {
  ouve: lk => ({ e: 'happy', look: lk, sentado: true, ...COLO }),
  atento: lk => ({ e: 'focus', look: lk, sentado: true, ...COLO }),
  surpr: lk => ({ e: 'surprised', look: lk, sentado: true, ...MAOS }),
  ora: () => ({ e: 'sereno', look: 0, sentado: true, ...ORA }),
  peito: lk => ({ e: 'sereno', look: lk, sentado: true, armL: 0.35, bendL: -1.2, ...PEITO_R }),
  wa: lk => ({ e: 'happy', look: lk, walk: 1.3, ...SOLTO }), wb: lk => ({ e: 'happy', look: lk, walk: -1.3, ...SOLTO }), w0: lk => ({ e: 'happy', look: lk, walk: 0, bob: -0.012, ...SOLTO }),
  pe: lk => ({ e: 'happy', look: lk, brilho: 0.55, armL: 0.5, bendL: -0.4, ...PEITO_R }),
};
const txPovo = (d, pose, lk) => { const k = `${d}|${pose}|${lk}`; return TXC[k] || (TXC[k] = mkTx(POSES[pose](lk), POVO_D[d])); };
const mkCard = () => { const geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return m; };
function figurante(m, x, y, z, map, luzc) { m.visible = true; m.position.set(x, y, z); m.material.map = map; m.material.needsUpdate = true; m.material.color.set(luzc); encara(m); }
// lugares na encosta, em leque abaixo de Jesus, com um corredor livre no meio
const SEATS = [];
for (const [z, xs] of [[-2.4, [-2.6, -1.5, 1.5, 2.6]], [-1.1, [-3.2, -2.1, -1.05, 1.05, 2.1, 3.2]], [0.3, [-3.7, -2.6, -1.55, 1.55, 2.6, 3.7]], [1.7, [-4.0, -2.75, -1.45, 1.45, 2.75, 4.0]]])
  xs.forEach(x => { const i = SEATS.length, xx = x + (rnd(i * 3) - 0.5) * 0.25, zz = z + (rnd(i * 5) - 0.5) * 0.3; SEATS.push({ x: xx, z: zz, d: (i * 3) % 10, lk: x < 0 ? 0.9 : -0.9, chega: 6.5 + rnd(i * 11) * 1.8, dur: 1.4 + rnd(i * 13) * 0.8 }); });
const POVO_M = SEATS.map(() => mkCard());
// lugares da fileira da frente onde ficam os personagens com cartão próprio (closes da multidão)
const FRENTE_E = SEATS.findIndex(s => s.z > 1.2 && s.x < -2 && s.x > -3.2), FRENTE_E2 = SEATS.findIndex(s => s.z > 1.2 && s.x < -1 && s.x > -2), FRENTE_D = SEATS.findIndex(s => s.z > 1.2 && s.x > 1 && s.x < 2);

// ——— câmera ———
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1 || p0, l0, l1 || l0, fov]);
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a));
  cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k));
  cam.up.set(0, 1, 0);
  cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k), lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
const J = (dx, dy, dz) => [JX + dx, JY + dy, JZ + dz];
const V = (n, dx, y, z) => [VX(n) + dx, y, z];
const C = (dx, y, z) => [CX + dx, y, z];
const B = (dx, y, z) => [BX + dx, y, z];
const F = (i, dx, dy, dz) => [SEATS[i].x + dx, hM(SEATS[i].x, SEATS[i].z) + dy, SEATS[i].z + dz];
// caminho de Jesus subindo o monte (0 → 4,6)
const JW0 = [2.6, 0.9], JW = t => { const k = ease(t, 0, 4.45); const x = lerp(JW0[0], JX, k), z = lerp(JW0[1], JZ + 0.05, k); return [x, hM(x, z), z]; };
// 1 · "eu fiquei chocado…": o monte e o mar; a câmera chega em Jesus subindo até "Jesus" (2,7)
P(0, 2.7, [13, 9.5, 24], [4.0, 4.1, 5.4], [-3, 3, -6], [1.0, 2.9, -2.4], 46);
// 2 · "só sobe um monte" (acompanha a subida)
// (câmera própria, ver render)
// 3 · "senta" (4,6) e "a galera" (5,5)
P(4.6, 6.3, J(0.35, 1.25, 3.6), J(0.3, 1.2, 3.3), J(0, 0.95, 0), null, 42);
// 4 · "começa a se juntar … alguma coisa gigante": a multidão chega e senta; a câmera abre
P(6.3, 9.6, [0.6, 5.6, 10.5], [0.8, 8.6, 15.5], [0, 2.4, -2.2], [0, 2.4, -3.0], 50);
// 5 · "aí ele solta as bem-aventuranças"
P(9.6, 12.6, J(0.0, 1.35, 4.6), J(0.0, 1.3, 4.2), J(0, 0.85, 0), null, 44);
// 6–9 · pátio: quebrado, chora, humilde, fome de justiça
P(12.6, 14.3, V(0, 0.1, 1.0, 4.4), V(0, 0.1, 1.0, 4.1), V(0, 0.1, 0.62, 0), null, 40);
P(14.3, 15.4, V(1, 0, 1.15, 5.4), V(1, 0, 1.15, 5.2), V(1, 0, 0.95, 0), null, 40);
P(15.4, 17.0, V(2, -0.2, 1.15, 6.0), V(2, -0.2, 1.15, 5.8), V(2, -0.2, 0.9, 0), null, 40);
P(17.0, 19.7, V(3, 0.03, 1.05, 4.9), V(3, 0.03, 1.05, 4.6), V(3, 0.03, 0.8, 0), null, 40);
// 10 · "e do nada isso vira 'vocês são…'": Jesus mostra a multidão
P(19.7, 21.3, [0.8, 7.0, 12.0], [0.6, 6.8, 11.4], [-0.2, 2.5, -2.8], null, 46);
// 11 · sal; 12 · luz
P(21.3, 22.6, V(4, 0.15, 1.3, 4.2), V(4, 0.15, 1.28, 3.95), V(4, 0.12, 0.95, 0), null, 42);
P(22.6, 26.9, C(0.08, 1.05, 4.2), C(0.08, 1.05, 3.9), C(0.08, 0.95, 0), null, 44);
// 13 · "e o mais doido?": a fileira da frente se inclina, curiosa
P(26.9, 28.5, F(FRENTE_E, 0.55, 1.0, 4.3), F(FRENTE_E, 0.55, 1.0, 4.0), F(FRENTE_E, 0.55, 0.6, 0), null, 42);
// 14 · amar quem te odeia; 15 · orar por quem te persegue
P(28.5, 30.3, V(5, 0, 0.85, 4.3), V(5, 0, 0.85, 4.1), V(5, 0, 0.62, 0), null, 40);
P(30.3, 32.0, V(6, 0, 1.15, 5.8), V(6, 0, 1.15, 5.5), V(6, 0, 0.92, 0), null, 40);
// 16 · "não é num tom fofo, é direto"
P(32.0, 34.4, J(0.1, 1.35, 3.9), J(0.1, 1.32, 3.6), J(0, 1.0, 0), null, 42);
// 17 · "refém do ódio": a pedra pesada
P(34.4, 37.9, V(7, 0, 1.1, 5.2), V(7, 0, 1.1, 4.9), V(7, 0, 0.9, 0), null, 40);
// 18 · "a parte íntima"
P(37.9, 40.3, J(-0.6, 1.0, 3.6), J(-0.5, 1.0, 3.3), J(-0.2, 0.85, 0.6), null, 42);
// 19 · não julgar; 20 · orar em segredo
P(40.3, 42.1, V(8, -0.08, 1.15, 6.6), V(8, -0.08, 1.15, 6.3), V(8, -0.08, 0.92, 0), null, 40);
P(42.1, 43.4, C(5.0, 1.15, 4.2), C(5.0, 1.12, 4.0), C(5.0, 0.95, 0), null, 42);
// 21 · "ensina o pai nosso": Jesus de mãos juntas, a multidão imita
P(43.4, 46.0, J(0, 1.3, 4.5), J(0, 1.27, 4.25), J(0, 0.9, 0), null, 58);
// 22 · "diária, sem espetáculo"; 23 · "falando com alguém bem perto"
P(46.0, 47.9, C(4.7, 1.25, 3.6), C(4.7, 1.25, 3.4), C(4.7, 1.0, 0), null, 42);
P(47.9, 50.5, C(5.1, 0.85, 2.6), C(5.1, 0.85, 2.35), C(5.1, 0.6, 0), null, 42);
// 24 · "no fim ele fecha com aquela imagem"
P(50.5, 52.4, J(0.2, 1.3, 3.2), J(0.2, 1.3, 2.9), J(0, 1.05, 0), null, 42);
// 25 · a casa na rocha
P(52.4, 54.0, B(-1.9, 2.6, 5.6), B(-2.0, 2.6, 5.2), B(-2.1, 2.2, -1.4), null, 44);
// 26 · "se você só ouve e não vive"
P(54.0, 56.3, F(FRENTE_D, 0.0, 1.05, 3.5), F(FRENTE_D, 0.1, 1.05, 3.3), F(FRENTE_D, 0.15, 0.7, 0), null, 44);
// 27 · construir na areia; 28 · a tempestade; 29 · o silêncio
P(56.3, 58.0, B(2.15, 1.0, 4.6), B(2.1, 1.0, 4.3), B(2.1, 0.8, -1.1), null, 44);
P(58.0, 60.5, B(2.4, 1.3, 5.6), B(2.4, 1.3, 5.6), B(2.4, 0.8, -1.0), null, 50);
P(60.5, 61.7, B(-1.9, 2.75, 6.2), B(-2.0, 2.7, 5.8), B(-2.1, 2.25, -1.4), null, 44);
P(61.7, 62.8, B(0.3, 2.3, 9.0), B(0.3, 2.3, 8.7), B(0.3, 1.3, -1.3), null, 50);
// 30 · "palavras ecoando no ar"
P(62.8, 66.0, [0.6, 6.4, 9.4], [0.5, 6.2, 8.8], [0, 3.0, -3.5], null, 40);
// 31 · "no final, fica aquela sensação estranha"
P(66.0, 68.5, F(FRENTE_E, 0.6, 1.05, 5.0), F(FRENTE_E, 0.6, 1.05, 4.7), F(FRENTE_E, 0.6, 0.62, 0), null, 42);
// 32 · "o monte não era o lugar mais alto": a câmera sobe acima do monte, até o céu
P(68.5, 71.4, [7, 5.5, 20], [5, 10, 24], [0, 3.0, -5], [0, 10.5, -14], 48);
// 33 · "era o que isso levanta dentro da gente": todos se levantam
P(71.4, 80, J(0.0, 1.55, 6.2), J(0.0, 1.5, 5.7), J(0, 0.8, 0.6), null, 46);

const AMB = {
  manha: { top: '#3f88dc', hor: '#d4ecf4', hs: '#fff4e6', hg: '#7a8a58', hi: 2.4, kc: '#fff0d8', ki: 2.1, luz: '#fff6ea', fog: '#dfe8ec' },
  tarde: { top: '#5a7ac8', hor: '#ffd8a0', hs: '#ffe6c8', hg: '#8a7a58', hi: 2.3, kc: '#ffd8a0', ki: 2.1, luz: '#ffeedc', fog: '#f0dcc0' },
  patio: { top: '#3f88dc', hor: '#d8ecf2', hs: '#fff4e6', hg: '#8a7a58', hi: 2.4, kc: '#fff0d8', ki: 2.1, luz: '#fff6ea', fog: '#dfe8ec' },
  noite: { top: '#1a2440', hor: '#3a4060', hs: '#8a7a80', hg: '#3a3040', hi: 1.0, kc: '#8a90b0', ki: 0.25, luz: '#9a8a90', fog: '#2a2a3a' },
  acesa: { top: '#1a2440', hor: '#3a4060', hs: '#ffd8a8', hg: '#6a4a30', hi: 1.9, kc: '#ffd8a8', ki: 0.5, luz: '#fff0dc', fog: '#2a2a3a' },
  praia: { top: '#3f88dc', hor: '#d8eef6', hs: '#fff4e6', hg: '#8a7a58', hi: 2.4, kc: '#fff0d8', ki: 2.1, luz: '#fff6ea', fog: '#dfe8ec' },
  tempest: { top: '#3a4250', hor: '#7a8290', hs: '#b8bcc8', hg: '#4a4a50', hi: 1.7, kc: '#9aa0b0', ki: 0.6, luz: '#c4c8d4', fog: '#6a7280' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki; scene.fog.color.set(a.fog);
  return a.luz;
}
const ambMix = (a, b, k) => { const o = {}; for (const c of Object.keys(a)) o[c] = typeof a[c] === 'number' ? lerp(a[c], b[c], k) : mixc(a[c], b[c], k); return o; };

// a multidão na encosta: sentada (pose = nome ou função do índice), ou chegando (antes de sentar)
function multidao(t, L, pose = 'ouve', pula = []) {
  SEATS.forEach((s, i) => {
    if (pula.includes(i)) return;
    const m = POVO_M[i];
    if (t < s.chega) { // chegando: anda de fora para o lugar, subindo a encosta
      const t0 = s.chega - s.dur; if (t < t0 - 1.6) return;
      const k = clamp((t - t0) / s.dur), sd = s.x < 0 ? -1 : 1, d = (1 - k) * 4.2 + Math.max(0, t0 - t) * 2.6;
      const x = s.x + sd * d * 0.85, z = s.z + d * 0.5, ph = Math.floor((t * 4 + i * 0.5)) % 2;
      figurante(m, x, hM(x, z), z, txPovo(s.d, ph ? 'wa' : 'wb', -sd * 0.8), L);
      return;
    }
    const ps = typeof pose === 'function' ? pose(i, s) : pose;
    figurante(m, s.x, hM(s.x, s.z) - 0.02, s.z, txPovo(s.d, ps, s.lk), L);
  });
}

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  for (const c of Object.values(cards)) c.m.visible = false;
  POVO_M.forEach(m => m.visible = false);
  SAL.forEach(m => m.visible = false); VAPOR.forEach(m => m.visible = false); PETALAS.forEach(m => m.visible = false);
  PEDRA.visible = false; LAMP.visible = false; CESTO.visible = false; FRESTA.visible = false; PERTO.visible = false; CHUVA.visible = false;
  lampLuz.intensity = 0;
  marAte(MARZ0);
  const chave = (t >= 28.5 && t < 32.0) || (t >= 34.4 && t < 37.9) || (t >= 40.3 && t < 42.1) || t >= 71.4;
  const BL = s => !chave && blinkAt(t, s);
  let L;

  const MONTE = (t < 12.6) || (t >= 19.7 && t < 21.3) || (t >= 26.9 && t < 28.5) || (t >= 32.0 && t < 34.4) || (t >= 37.9 && t < 40.3) || (t >= 43.4 && t < 46.0) || (t >= 50.5 && t < 52.4) || (t >= 54.0 && t < 56.3) || (t >= 62.8);
  if (MONTE) {
    L = ambiente(ambMix(AMB.manha, AMB.tarde, clamp((t - 10) / 62)));
    if (t >= 2.7 && t < 4.6) { // acompanha Jesus subindo
      const [x, y, z] = JW(t); cam.position.set(x + 1.5, y + 1.35, z + 4.0); cam.up.set(0, 1, 0); cam.lookAt(x + 0.2, y + 0.95, z - 0.4); cam.fov = 44; cam.updateProjectionMatrix();
    }
    const jesusFala = (a, b) => talk(t, a, b);
    let pj = null, jpos = [JX, JY, JZ], js = 1;
    if (t < 4.6) {
      const [x, y, z] = JW(t); jpos = [x, y, z];
      pj = { e: 'happy', blink: BL(2), look: -0.4, ...SOLTO, ...passo(t, 7), lean: -3 };
    } else if (t < 6.3) {
      const acolhe = t >= 5.45;
      pj = { e: 'happy', blink: BL(2), look: acolhe ? 0.6 : 0, sentado: true, ...(acolhe ? { armL: 0.9 + 0.08 * Math.sin(t * 3), bendL: -0.3, armR: 0.9 + 0.08 * Math.sin(t * 3 + 1), bendR: -0.3 } : COLO) };
    } else if (t < 9.6) {
      pj = { e: 'happy', blink: BL(2), look: Math.sin(t * 0.9) * 0.8, sentado: true, ...ABRE };
    } else if (t < 12.6) {
      const fala = jesusFala(9.7, 12.6);
      pj = { e: fala ? 'talk' : 'happy', blink: BL(2), look: Math.sin(t * 0.8) * 0.6, sentado: true, armL: 0.9 + Math.sin(t * 2.4) * 0.2, bendL: -0.4, armR: 0.9 + Math.sin(t * 2.4 + 1.3) * 0.2, bendR: -0.4 };
    } else if (t < 21.3) { // "vocês são": a mão aberta mostrando a multidão
      const voces = t >= 20.8;
      pj = { e: jesusFala(19.7, 21.3) ? 'talk' : 'happy', blink: BL(2), look: -0.8, sentado: true, armL: voces ? 1.45 : 1.15, bendL: voces ? -0.1 : -0.3, armR: 0.5, bendR: -0.6 };
    } else if (t < 28.5) {
      pj = { e: 'focus', blink: BL(2), look: 0, sentado: true, ...COLO };
    } else if (t < 34.4) { // "não é num tom fofo, é direto"
      const direto = t >= 33.65, nega = t >= 32.7 && t < 33.5 ? Math.sin((t - 32.7) * 15) * 14 * (1 - ease(t, 33.2, 33.5)) : 0;
      pj = { e: jesusFala(32.0, 34.4) ? 'talk' : 'focus', blink: false, look: 0, sentado: true, nega, ...(direto ? { armR: 1.05, bendR: -0.9, armL: 0.35, bendL: -1.2 } : COLO) };
    } else if (t < 40.3) { // "a parte íntima": mão no peito, voz baixa
      pj = { e: jesusFala(37.9, 40.2) ? 'talk' : 'sereno', blink: BL(2), look: -0.5, sentado: true, armL: 0.6, bendL: -0.6, ...PEITO_R };
    } else if (t < 46.0) { // o pai nosso: mãos postas, olhando para o alto
      pj = { e: 'neutral', cima: 1.7, blink: false, look: 0, sentado: true, ...PRECE() };
    } else if (t < 52.4) { // a imagem da casa: as mãos formam um telhado sobre a cabeça
      const k = ease(t, 50.7, 51.4), tL = ik(-1, 292, 545, 150), tR = ik(1, 308, 545, 150);
      pj = { e: jesusFala(50.5, 52.3) ? 'talk' : 'happy', blink: BL(2), look: 0, sentado: true, armL: lerp(0.35, tL.armL, k), bendL: lerp(-1.2, tL.bendL, k), armR: lerp(0.35, tR.armR, k), bendR: lerp(-1.2, tR.bendR, k) };
    } else if (t < 56.3) {
      pj = { e: jesusFala(54.0, 56.2) ? 'talk' : 'focus', blink: BL(2), look: 0.6, sentado: true, armL: 0.9, bendL: -0.3, armR: 0.35, bendR: -1.2 };
    } else if (t < 71.4) {
      pj = { e: t < 66 ? 'sereno' : 'happy', blink: BL(2), look: 0, sentado: true, ...COLO };
    } else { // todos se levantam: Jesus de pé, braços abertos
      const pe = t >= 72.2;
      pj = pe ? { e: 'happy', blink: false, look: 0, ...ABRE } : { e: 'happy', blink: false, look: 0, sentado: true, ...COLO };
    }
    pessoa('jesus', jpos[0], jpos[2], pj, L, jpos[1], js);
    // dois discípulos sentados ao lado de Jesus (fora dos closes dele)
    const closeJ = (t >= 9.6 && t < 12.6) || (t >= 32.0 && t < 34.4) || (t >= 37.9 && t < 40.3) || (t >= 50.5 && t < 52.4);
    if (t >= 9.6 && !closeJ) DISC.forEach(([k, dx, dz, lk], i) => {
      const x = JX + dx, z = JZ + dz, y = hM(x, z) - 0.02;
      if (t >= 71.4) { const pe = t >= 72.2 + i * 0.1, [fx, fz] = [JX + (i ? 0.95 : -0.95), JZ + 0.95]; pessoa(k, fx, fz, pe ? { e: 'happy', blink: false, look: lk, brilho: 0.55, armL: 0.5, bendL: -0.4, ...PEITO_R } : { e: 'focus', blink: false, look: lk, sentado: true, ...COLO }, L, hM(fx, fz) - 0.02); return; }
      const ora = t >= 44.0 + i * 0.25 && t < 46.0;
      pessoa(k, x, z, ora ? { e: 'neutral', cima: 1.7, blink: false, look: 0, sentado: true, ...PRECE() } : { e: 'focus', blink: BL(7 + i), look: lk, sentado: true, ...COLO }, L, y);
    });

    // a multidão
    if (t >= 4.6) {
      const pula = [];
      if (t >= 26.9 && t < 28.5) pula.push(FRENTE_E, FRENTE_E2);
      if (t >= 54.0 && t < 56.3) pula.push(FRENTE_D);
      if (t >= 66.0 && t < 71.4) pula.push(FRENTE_E, FRENTE_E2);
      if (t >= 56.3) pula.push(FRENTE_D);   // o ouvinte foi embora
      let pose = 'ouve';
      if (t >= 26.9 && t < 28.5) pose = 'surpr';
      else if (t >= 32.0 && t < 34.4) pose = 'atento';
      else if (t >= 37.9 && t < 40.3) pose = (i) => i % 3 ? 'atento' : 'peito';
      else if (t >= 43.4 && t < 46.0) pose = (i) => t >= 44.0 + (i % 5) * 0.12 ? 'ora' : 'atento';
      else if (t >= 62.8 && t < 71.4) pose = (i) => i % 3 === 1 ? 'peito' : 'atento';
      else if (t >= 71.4) pose = (i) => t >= 72.2 + (i % 4) * 0.08 ? 'pe' : 'atento';
      if (t >= 71.4) { // o fim: os mais próximos, juntos de Jesus, se levantam
        const PERTOJ = [[-0.95, 0.95], [0.95, 0.95], [-1.75, 0.55], [1.75, 0.55]];
        SEATS.slice(0, 4).forEach((s, i) => { if (i < 2) return; const [dx, dz] = PERTOJ[i], x = JX + dx, z = JZ + dz, ps = pose(i); figurante(POVO_M[i], x, hM(x, z) - 0.02, z, txPovo(s.d, ps, dx < 0 ? 0.9 : -0.9), L); });
      } else multidao(t, L, pose, pula);
    }
    // closes da fileira da frente: "e o mais doido?" e "sensação estranha"
    if (t >= 26.9 && t < 28.5) {
      const a = SEATS[FRENTE_E], b = SEATS[FRENTE_E2], inc = 6 * ease(t, 27.2, 27.6);
      pessoa('mae', a.x, a.z, { e: t >= 27.4 ? 'surprised' : 'focus', blink: BL(3), look: 0.9, sentado: true, lean: inc, ...MAOS }, L, hM(a.x, a.z) - 0.02);
      pessoa('homem', b.x, b.z, { e: t >= 27.5 ? 'surprised' : 'focus', blink: BL(4), look: 0.9, sentado: true, lean: inc, ...COLO }, L, hM(b.x, b.z) - 0.02);
    }
    if (t >= 66.0 && t < 71.4) {
      const a = SEATS[FRENTE_E], b = SEATS[FRENTE_E2];
      pessoa('mae', a.x, a.z, { e: 'sereno', blink: false, look: 0.9, sentado: true, armL: 0.35, bendL: -1.2, ...PEITO_R }, L, hM(a.x, a.z) - 0.02);
      pessoa('homem', b.x, b.z, { e: t >= 67.6 ? 'confuso' : 'focus', blink: BL(4), look: 0.9, sentado: true, ...COLO }, L, hM(b.x, b.z) - 0.02);
    }
    // o ouvinte que "só ouve" e vai embora
    if (t >= 54.0 && t < 56.3) {
      const s = SEATS[FRENTE_D], sai = t >= 55.45, k = ease(t, 55.6, 56.3);
      if (!sai) pessoa('constr', s.x, s.z, { e: 'happy', blink: BL(5), look: -0.9, sentado: true, orelha: true, aceno: t > 54.6 ? Math.max(0, Math.sin((t - 54.6) * 9)) * 12 : 0, armL: 0.35, bendL: -1.2 }, L, hM(s.x, s.z) - 0.02);
      else { const x = s.x + 1.3 * k, z = s.z + 0.3 * k; pessoa('constr', x, z, { e: 'disfarca', blink: false, look: 1, ...(t < 55.6 ? { armL: 0.9, bendL: -1.9, armR: 0.9, bendR: -1.9 } : { ...SOLTO, ...passo(t, 8) }) }, L, hM(x, z)); }
    }
    // pétalas no ar: as palavras "ecoando"
    if (t >= 62.8 && t < 66.0) PETALAS.forEach((m, i) => { const u = ((t - 62.8) * 0.22 + rnd(i)) % 1; m.visible = true; m.position.set(JX - 2.8 + u * 5.6 + Math.sin(t + i) * 0.2, JY - 0.6 + rnd(i * 3) * 2.2 + Math.sin(t * 1.3 + i * 2) * 0.15, JZ + 1.0 + rnd(i * 7) * 3.2); m.quaternion.copy(cam.quaternion); m.rotateZ(t * 2 + i); });
  } else if (t < 21.3 || (t >= 28.5 && t < 32.0) || (t >= 34.4 && t < 37.9) || (t >= 40.3 && t < 42.1)) {
    // ——————— PÁTIO: um ensinamento por corte ———————
    L = ambiente(AMB.patio);
    if (t < 14.3) { // quem tá quebrado por dentro: o vaso quebrado nas mãos; uma luz quente o envolve em "dentro"
      const luz = ease(t, 13.55, 14.1);
      pessoa('triste', VX(0), 0, { e: luz > 0.5 ? 'sereno' : 'sad', blink: false, look: 0, sentado: true, vaso: true, armL: 0.5, bendL: -1.25, armR: 0.5, bendR: -1.25, aceno: 10 * (1 - luz), brilho: 1.1 * luz }, L, -0.3);
    } else if (t < 15.4) { // quem chora: a amiga abraça e consola
      const abraca = ease(t, 14.4, 14.75), sorri = t >= 15.05;
      pessoa('chorona', VX(1) - 0.3, 0, { e: sorri ? 'sereno' : 'sad', blink: false, look: 0.6, lagrima: sorri ? 0.6 : 1, armL: 0.35, bendL: -2.5, armR: 0.35, bendR: -2.5 }, L);
      pessoa('amiga', VX(1) + lerp(0.55, 0.2, abraca), 0.06, { e: 'sereno', blink: false, look: -1, lean: -7 * abraca, armL: lerp(0.4, 1.55, abraca), bendL: lerp(-0.3, -1.1, abraca), armR: 0.4, bendR: -1.8 }, L);
    } else if (t < 17.0) { // quem é humilde: cede o lugar no banco para o velho
      const levanta = t >= 15.75, k = ease(t, 15.75, 16.15), kv = ease(t, 16.05, 16.55), senta = t >= 16.55;
      if (!levanta) pessoa('homem', VX(2) - 0.2, -0.04, { e: 'happy', blink: BL(2), look: 1, sentado: true, ...COLO }, L);
      else pessoa('homem', VX(2) - 0.2 - 0.62 * k, -0.04, { e: 'happy', blink: false, look: 1, armL: 0.35, bendL: -0.5, armR: 0.95, bendR: -0.25, ...(k < 1 ? passo(t, 9) : {}) }, L);
      if (!senta) pessoa('velho', VX(2) + lerp(0.62, -0.15, kv), 0.02, { e: levanta ? 'happy' : 'tired', blink: BL(3), look: -1, cajado: true, armL: 0.25, bendL: -0.6, lean: 4, ...(kv > 0 && kv < 1 ? passo(t, 7) : {}) }, L);
      else pessoa('velho', VX(2) - 0.15, 0.02, { e: 'happy', blink: false, look: -1, sentado: true, cajado: true, armL: 0.25, bendL: -0.6, armR: 0.35, bendR: -1.2 }, L);
    } else if (t < 19.7) { // fome de justiça: o moleque tomou a bolsinha do menino; o homem o faz devolver
      const firme = t >= 17.65, devolve = ease(t, 18.15, 18.55), entregou = t >= 18.6;
      pessoa('homem', VX(3) + 0.62, 0.03, { e: entregou ? 'happy' : 'focus', blink: false, look: -1, aceno: entregou && t < 19.2 ? Math.max(0, Math.sin((t - 18.7) * 9)) * 12 : 0,
        ...(firme && !entregou ? { armL: 1.0, bendL: -0.45 } : entregou ? { armL: 0.75, bendL: -0.5 } : { armL: 0.3, bendL: -0.3 }), armR: 0.3, bendR: -0.3 }, L);
      pessoa('moleque', VX(3) + 0.02, 0.0, devolve <= 0 ? { e: firme ? 'surprised' : 'ri', blink: false, look: firme ? 1 : -1, bolsa: true, armR: firme ? 1.0 : 2.3, bendR: firme ? -1.2 : 0.4, armL: 0.3, bendL: -0.3 }
        : { e: entregou ? 'sad' : 'surprised', blink: false, look: -1, rubor: 0.7, aceno: 8, bolsa: entregou ? undefined : 'e', armL: lerp(0.4, 1.15, devolve), bendL: lerp(-1.0, -0.15, devolve), armR: 0.3, bendR: -0.3 }, L, 0, 0.62);
      pessoa('menino', VX(3) - 0.56, -0.03, { e: entregou ? 'happy' : 'sad', blink: false, look: 1, lagrima: entregou ? 0 : 1, bolsa: entregou ? true : undefined,
        ...(entregou ? { armR: 1.05, bendR: -0.6 } : { armR: lerp(0.5, 1.15, devolve), bendR: lerp(-0.4, -0.15, devolve) }), armL: 0.3, bendL: -0.3 }, L, 0, 0.62);
    } else if (t < 30.3) { // amar quem te odeia: o menino ajuda o moleque que caiu a se levantar
      const estende = ease(t, 28.95, 29.25), levantou = t >= 29.85;
      pessoa('menino', VX(5) - 0.32, 0, { e: 'happy', blink: false, look: 1, armL: 0.3, bendL: -0.3, armR: lerp(0.3, 1.25, estende), bendR: lerp(-0.3, -0.1, estende), lean: levantou ? 0 : -5 * estende }, L, 0, 0.62);
      if (!levantou) pessoa('moleque', VX(5) + 0.3, 0.02, { e: t >= 29.4 ? 'surprised' : 'angry', blink: false, look: -1, rubor: t < 29.4 ? 0.9 : 0.4, sentado: true, armL: t >= 29.3 ? 1.2 : 0.35, bendL: t >= 29.3 ? -0.2 : -1.2, armR: 0.9, bendR: -0.2 }, L, -0.19, 0.62);
      else pessoa('moleque', VX(5) + 0.27, 0.02, { e: 'happy', blink: false, look: -1, rubor: 0.5, armL: 1.25, bendL: -0.1, armR: 0.3, bendR: -0.3 }, L, 0, 0.62);
    } else if (t < 32.0) { // orar por quem te persegue: de joelhos, orando; o perseguidor baixa a vara
      const baixa = ease(t, 31.15, 31.75);
      pessoa('homem', VX(6) - 0.42, 0, { e: 'sereno', blink: false, look: 0, ajoelhado: true, aceno: 10, ...MAOS, brilho: 0.35 }, L);
      const ri = baixa < 0.5 ? Math.max(0, Math.sin(t * 14)) * 6 : 0;   // gargalhada de zombaria, apontando
      pessoa('perseg', VX(6) + 0.48, 0.02, { e: baixa > 0.5 ? 'surprised' : 'ri', blink: false, look: -1, aceno: ri, armL: lerp(1.45, 0.3, baixa), bendL: lerp(0.0, -0.3, baixa), ...(baixa < 1 ? { armR: lerp(0.55, 0.35, baixa), bendR: lerp(-1.9, -2.5, baixa) } : PEITO_R) }, L);
    } else if (t < 37.9) { // refém do ódio: carrega uma pedra pesada, curvado e bravo; em "ódio" larga a pedra e se endireita
      const larga = t >= 37.0, alivio = ease(t, 37.1, 37.6);
      const arms = { armL: 0.45, bendL: -1.6, armR: 0.45, bendR: -1.6 };
      const cx = VX(7) - 0.15;
      if (!larga) pessoa('raivoso', cx, 0, { e: t > 36.5 ? 'angry' : 'tired', blink: BL(4), look: 0, rubor: 0.6, suor: true, lean: 0, aceno: 14, bob: Math.sin(t * 3) * 0.004, ...arms }, L);
      else pessoa('raivoso', cx, 0, { e: alivio > 0.4 ? 'happy' : 'surprised', blink: false, look: 0, ...(alivio > 0.4 ? { armL: lerp(0.45, 0.9, alivio), bendL: lerp(-1.6, -0.3, alivio), armR: lerp(0.45, 0.9, alivio), bendR: lerp(-1.6, -0.3, alivio) } : arms) }, L);
      if (!larga) { const [hx, hy] = fkW(-1, 0.45, -1.6, cx, 0), [hx2] = fkW(1, 0.45, -1.6, cx, 0); PEDRA.visible = true; PEDRA.scale.set(2.0, 1.5, 1.4); PEDRA.rotation.set(0, 0, 0); PEDRA.position.set((hx + hx2) / 2, hy + 0.1 + Math.sin(t * 3) * 0.008, 0.25); }
      if (larga) { // a pedra cai das mãos até o chão, na frente dos pés, e fica lá
        const [hx, hy] = fkW(-1, 0.45, -1.6, cx, 0), [hx2] = fkW(1, 0.45, -1.6, cx, 0), y0 = hy + 0.04, k = clamp((t - 37.0) / 0.3);
        PEDRA.visible = true; PEDRA.scale.set(2.0, 1.5, 1.4); PEDRA.position.set((hx + hx2) / 2 + 0.08 * k, Math.max(0.27, y0 + 0.1 - 4.9 * (t - 37.0) ** 2), 0.25 + 0.1 * k); PEDRA.rotation.z = 0.5 * k;
      }
    } else { // não julgar: o de roupa limpa aponta com desdém para o de roupa remendada, que nem olha; este ajuda o velho a se levantar;
             // o que julgava baixa o dedo, fica vermelho, olha para a própria roupa e coça a nuca (ninguém encosta nele)
      const ajuda = t >= 41.15, estende = ease(t, 41.2, 41.45), levantou = t >= 41.6, sem = ease(t, 41.25, 41.55);
      pessoa('critico', VX(8) - 0.98, 0, !ajuda ? { e: 'angry', blink: false, look: 1, armR: 1.5, bendR: 0.0, armL: 0.3, bendL: -0.3, lean: -3 }
        : { e: sem > 0.5 ? 'sad' : 'surprised', blink: false, look: sem > 0.5 ? 0 : 1, rubor: 0.95 * sem, aceno: 16 * sem, ...(t >= 41.7 ? { orelha: true } : { armR: lerp(1.5, 0.3, sem), bendR: lerp(0, -0.2, sem) }), armL: 0.3, bendL: -0.3 }, L);
      const xp = VX(8) + lerp(0.3, 0.05, ease(t, 40.3, 41.0));
      pessoa('pobre', xp, 0.05, { e: ajuda ? 'happy' : 'neutral', blink: false, look: ajuda ? 1 : 0, ...(ajuda ? { armR: lerp(0.3, 0.95, estende), bendR: lerp(-0.3, -0.35, estende), armL: 0.3, bendL: -0.3 } : { ...SOLTO, ...(t < 41.0 ? passo(t, 8) : {}) }) }, L);
      if (!levantou) pessoa('velho', VX(8) + 0.8, -0.08, { e: ajuda ? 'surprised' : 'tired', blink: false, look: -1, sentado: true, armR: 0.35, bendR: -1.2, armL: t >= 41.4 ? 1.1 : 0.35, bendL: t >= 41.4 ? -0.3 : -1.2 }, L, -0.3);
      else pessoa('velho', VX(8) + 0.8, -0.08, { e: 'happy', blink: false, look: -1, cajado: true, armL: 0.25, bendL: -0.6, armR: 0.35, bendR: -1.2 }, L);
    }
  } else if (t < 22.6) {
    const ts = t + 0.75;
    // ——————— sal: a pitada na panela; o menino se anima ———————
    L = ambiente(AMB.patio);
    const cx = VX(4) - 0.22, alvo = [PANELA.x - 0.02, PANELA.y + 0.55];
    const k = ease(ts, 21.95, 22.25), ikR = ikW(1, cx, 0, 1, alvo[0], alvo[1]);
    const esfrega = ts >= 22.25 && ts < 23.0 ? Math.sin(ts * 30) * 0.04 : 0;
    pessoa('mae', cx, 0, { e: ts >= 23.0 ? 'happy' : 'neutral', blink: false, look: 0.7, armL: 0.35, bendL: -2.3, armR: lerp(0.4, ikR.armR, k) + esfrega, bendR: lerp(-0.4, ikR.bendR, k) }, L);
    pessoa('menino', VX(4) + 0.62, -0.05, { e: ts >= 22.9 ? 'happy' : 'focus', blink: false, look: -1, ...(ts >= 22.9 ? { armL: 2.3, bendL: 0.4, armR: 2.3, bendR: 0.4 } : QUIETO) }, L, 0, 0.62);
    if (ts >= 22.25 && ts < 23.2) SAL.forEach((m, i) => { const u = ((ts - 22.25) * 2.4 + rnd(i)) % 1; m.visible = true; m.position.set(alvo[0] + (rnd(i * 3) - 0.5) * 0.06 + 0.04, alvo[1] - 0.04 - u * 0.24, PANELA.z - 0.3 + rnd(i * 5) * 0.05); });
    VAPOR.forEach((m, i) => { const u = (ts * 0.5 + i / 5) % 1; m.visible = true; m.position.set(PANELA.x + Math.sin(u * 6 + i) * 0.05, PANELA.y + 0.3 + u * 0.5, PANELA.z); m.scale.setScalar(0.8 + u * 1.2); m.material.opacity = 0.35 * Math.sin(u * Math.PI); });
  } else if (t < 26.9) {
    const ts = t + 1.0;
    // ——————— luz: tira o cesto de cima da lamparina e a põe no alto; a casa se ilumina ———————
    const cx = CX - 0.05, MESA = [CX + 0.42, 0.735, 0.2], TOPO = [CX + 0.42, 1.455, -0.22];
    const kCesto = ease(ts, 23.95, 24.35), kSolta = ease(ts, 24.45, 24.65), kPega = ease(ts, 24.75, 24.95), kSobe = ease(ts, 25.0, 25.55), kDesce = ease(ts, 25.55, 25.75);
    const acende = 0.45 * kCesto + 0.55 * ease(ts, 25.0, 25.9); lampLuz.color.set('#ffb45a');
    L = ambiente(ambMix(AMB.noite, AMB.acesa, acende));
    // mão direita: alcança o cesto, ergue, solta para o lado; depois pega a lamparina e sobe até o alto
    const cestoAlto = [CX + 0.5, 1.3];
    let mao;
    if (ts < 24.45) mao = [lerp(cx + 0.35, MESA[0] + 0.02, ease(ts, 23.7, 23.95)), lerp(0.85, 0.98, ease(ts, 23.7, 23.95)) + (cestoAlto[1] - 0.98) * kCesto];
    else if (ts < 24.75) mao = [lerp(MESA[0], cestoAlto[0] + 0.15, kSolta), lerp(cestoAlto[1], 1.0, kSolta)];
    else if (ts < 25.0) mao = [lerp(cestoAlto[0] + 0.15, MESA[0] - 0.05, kPega), lerp(1.0, 0.84, kPega)];
    else mao = [lerp(MESA[0] - 0.05, TOPO[0] - 0.05, kSobe), lerp(0.84, TOPO[1] + 0.1, kSobe) - 0.05 * kDesce * 0];
    if (ts >= 25.75) mao = [lerp(TOPO[0] - 0.05, cx + 0.32, ease(ts, 25.75, 26.1)), lerp(TOPO[1] + 0.1, 0.62, ease(ts, 25.75, 26.1))];
    const ikR = ikW(1, cx, 0, 1, mao[0], mao[1]);
    pessoa('mae', cx, 0, { e: acende > 0.7 ? 'happy' : 'focus', blink: false, look: 0.8, armL: 0.35, bendL: -0.5, ...ikR }, L);
    pessoa('menino', CX - 0.66, -0.05, { e: acende > 0.6 ? 'happy' : 'focus', blink: false, look: 1, ...(ts >= 25.9 ? { armL: 2.3, bendL: 0.4, armR: 2.3, bendR: 0.4 } : QUIETO) }, L, 0, 0.62);
    // o cesto (de boca para baixo) sobre a lamparina; só o brilho escapa pela fresta
    CESTO.visible = true;
    if (ts < 23.95) CESTO.position.set(MESA[0], MESA[1], MESA[2]);
    else if (ts < 24.45) CESTO.position.set(mao[0], mao[1] - 0.23, MESA[2]);
    else { const k = clamp((ts - 24.45) / 0.35); CESTO.position.set(lerp(cestoAlto[0], CX + 0.95, k), Math.max(0.0, lerp(cestoAlto[1] - 0.23, 0, k * k)), lerp(MESA[2], 0.6, k)); }
    CESTO.rotation.z = ts < 24.45 ? 0 : 0.4 * ease(ts, 24.45, 24.8);
    // a lamparina
    LAMP.visible = true; LAMP.scale.setScalar(1.25);
    if (ts < 25.0) LAMP.position.set(MESA[0] - 0.09, MESA[1], MESA[2]);
    else if (ts < 25.55) LAMP.position.set(mao[0] - 0.09, mao[1] - 0.06, lerp(MESA[2], TOPO[2] + 0.05, kSobe));
    else LAMP.position.set(TOPO[0] - 0.09, TOPO[1], TOPO[2] + 0.05);
    const glow = LAMP.getObjectByName('glow'); glow.quaternion.copy(cam.quaternion); glow.visible = ts >= 24.05; glow.material.opacity = 0.75;
    lampLuz.position.set(LAMP.position.x + 0.1, LAMP.position.y + 0.15, LAMP.position.z + 0.3); lampLuz.intensity = 5 * acende;
  } else if (t < 50.5) {
    // ——————— CASA: orar em segredo; diária; falando com alguém bem perto ———————
    if (t < 43.4) {
      L = ambiente(ambMix(AMB.noite, AMB.acesa, 0.35)); JANELA.material.color.set('#283a64');
      lampLuz.position.set(CX + 5.0, 1.8, 1.0); lampLuz.intensity = 1.6;
      const luz = ease(t, 42.4, 43.0);
      PERTO.visible = luz > 0; PERTO.position.set(CX + 5.0, 1.95, 0.2); PERTO.quaternion.copy(cam.quaternion); PERTO.scale.setScalar(1.0); PERTO.material.opacity = 0.45 * luz;
      pessoa('mae', CX + 5.0, 0, { e: 'sereno', blink: false, look: 0, ajoelhado: true, aceno: 10, ...MAOS }, L);
    } else if (t < 47.9) { // diária: a luz da janela passa da manhã à noite, devagar; ela ora de novo
      const k = ease(t, 46.0, 47.85);
      const jan = k < 0.5 ? mixc('#ffb070', '#bfe4ff', k * 2) : mixc('#bfe4ff', '#ff9a60', (k - 0.5) * 2);
      JANELA.material.color.set(jan);
      L = ambiente(ambMix(AMB.acesa, { ...AMB.acesa, hs: '#fff4e6', hi: 2.2, luz: '#fff6ea' }, Math.sin(k * Math.PI)));
      lampLuz.position.set(CX + 4.2, 1.9, 0.2); lampLuz.color.set(jan); lampLuz.intensity = 2.5;
      pessoa('mae', CX + 4.75, 0, { e: 'sereno', blink: false, look: 0, ajoelhado: true, aceno: 8, ...MAOS }, L);
    } else { // o menino ora falando baixinho; ao lado dele, bem perto, uma luz quente
      L = ambiente(ambMix(AMB.noite, AMB.acesa, 0.45)); JANELA.material.color.set('#283a64');
      lampLuz.color.set('#ffb45a'); lampLuz.position.set(CX + 5.1, 1.4, 1.0); lampLuz.intensity = 1.8;
      const k = ease(t, 48.4, 49.5);
      PERTO.visible = true; PERTO.position.set(CX + 5.58, 1.02, 0.15); PERTO.quaternion.copy(cam.quaternion); PERTO.scale.setScalar(0.9 + 0.4 * k); PERTO.material.opacity = 0.55 + 0.45 * k;
      pessoa('menino', CX + 5.0, 0, { e: talk(t, 48.0, 50.2) && t < 49.6 ? 'talk' : 'happy', blink: false, look: 0.6, ajoelhado: true, ...MAOS, brilho: 0.4 * k }, L, 0, 0.62);
    }
    if (t >= 46.0 && t < 47.9) lampLuz.color.set(JANELA.material.color); else lampLuz.color.set('#ffb45a');
  } else {
    // ——————— PRAIA: a casa na rocha e a casa na areia ———————
    const tormenta = ease(t, 58.15, 58.75) * (1 - ease(t, 61.0, 62.4));
    L = ambiente(ambMix(AMB.praia, AMB.tempest, tormenta));
    PALMAS.forEach((G, i) => { G.rotation.z = Math.sin(t * (1 + tormenta * 3) + i) * (0.04 + 0.16 * tormenta) - 0.18 * tormenta; });
    onda.offset.x = t * (0.02 + 0.08 * tormenta);
    // água: em "chegar" (58,8) a água avança pela areia até a casa
    const avanca = ease(t, 58.7, 59.35) * (1 - 0.7 * ease(t, 60.6, 62.0));
    marAte(MARZ0 + 3.3 * avanca + Math.sin(t * 2.4) * 0.12 * (tormenta + 0.2), 0.04 + 0.04 * avanca);
    CHUVA.visible = tormenta > 0.01; CHUVA.children[0].material.opacity = 0.55 * tormenta; CHUVA.position.y = -((t * 11) % 9); CHUVA.rotation.z = 0.12;
    // a casa na areia: sobe bloco por bloco (56,5 → 57,6) e cai com a água (59,2 → 60,4)
    const cai = ease(t, 59.15, 60.3);
    // o último bloco: das mãos dele até o lugar na parede (56,75 → 57,2)
    const CXC = AREIA.x + 0.95, ULT = BLOCOS.find(b => b.ord === 11), kPoe = ease(t, 56.75, 57.2);
    const BLOCO_MAO = t >= 56.3 && t < 57.2 ? [lerp(CXC - 0.05, ULT.x, kPoe), lerp(0.8, ULT.y, kPoe), lerp(-0.5, ULT.z, kPoe)] : null;
    BLOCOS.forEach((b, i) => {
      b.m.visible = true;
      if (b.ord === 11 && t < 57.2) { b.m.visible = t >= 56.3; if (BLOCO_MAO) b.m.position.set(...BLOCO_MAO); b.m.rotation.set(0, 0, 0); return; }
      const ox = (b.c - 1.5) * 0.5 * cai + (rnd(i) - 0.5) * 0.6 * cai, oz = (0.6 + rnd(i * 3) * 0.8) * cai;
      if (b.r === -1) { // miolo da casa (laterais e fundo): cresce junto com as fileiras e depois desaba
        const sy = lerp(1, 0.25, cai); b.m.scale.set(1, sy, 1); b.m.position.set(b.x, 0.6 * sy, b.z); b.m.rotation.set(0, 0, 0.2 * cai); b.m.visible = true; return; }
      const yy = b.ord === 12 ? lerp(b.y, 0.32, cai) : lerp(b.y, 0.2, cai);
      b.m.position.set(b.x + ox, yy, b.z + oz);
      b.m.rotation.set((rnd(i * 5) - 0.5) * 1.6 * cai, (rnd(i * 7) - 0.5) * 0.8 * cai, (b.c - 1.5) * 0.5 * cai + (b.ord === 12 ? 0.35 * cai : 0));
    });
    if (t < 54.0) { // a casa na rocha: o sábio na porta, acenando
      pessoa('sabio', BX - 2.0, -0.75, { e: 'happy', blink: BL(6), look: 0, armL: 0.3, bendL: -0.3, armR: 2.5, bendR: 0.3 + Math.sin(t * 8) * 0.25 }, L, 2.0, 0.85);
    } else if (t < 58.0) { // constrói na areia, todo contente
      const bx = BLOCO_MAO ? BLOCO_MAO[0] : ULT.x, by = BLOCO_MAO ? BLOCO_MAO[1] : ULT.y;
      const iL = ikW(-1, CXC, 0, 1, bx - 0.17, by), iR = ikW(1, CXC, 0, 1, bx + 0.17, by), solta = ease(t, 57.25, 57.6);
      const br = { armL: lerp(iL.armL, ABRE.armL, solta), bendL: lerp(iL.bendL, ABRE.bendL, solta), armR: lerp(iR.armR, ABRE.armR, solta), bendR: lerp(iR.bendR, ABRE.bendR, solta) };
      pessoa('constr', CXC, -0.6, { e: t >= 57.2 ? 'happy' : 'focus', blink: BL(5), look: -1, ...br }, L);
    } else if (t < 61.7) { // a tempestade: assusta-se e sai correndo (sem ninguém se machucar)
      const corre = ease(t, 59.0, 60.6);
      pessoa('constr', CXC + 2.6 * corre, -0.6 + 1.2 * corre, { e: t >= 58.8 ? 'panico' : 'surprised', blink: false, look: t >= 59.0 ? 1 : -1, ...(t >= 59.0 ? { armL: 2.4, bendL: 0.3, armR: 2.4, bendR: 0.3, ...passo(t, 11) } : MAOS) }, L);
      pessoa('sabio', BX - 2.0, -0.75, { e: t >= 60.5 ? 'sereno' : 'surprised', blink: false, look: 0.6, ...(t >= 60.5 ? QUIETO : MAOS) }, L, 2.0, 0.85);
    } else { // o silêncio: a casa da rocha de pé; ele olha os blocos caídos
      pessoa('constr', AREIA.x + 0.2, 0.9, { e: 'sad', blink: false, look: -1, armL: 0.3, bendL: -0.3, ...PEITO_R }, L);
      pessoa('sabio', BX - 2.0, -0.75, { e: 'sereno', blink: false, look: 0.6, ...QUIETO }, L, 2.0, 0.85);
    }
  }
  for (const c of Object.values(cards)) if (c.m.visible) encara(c.m);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
