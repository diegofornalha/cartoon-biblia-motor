// 036 · A Transfiguração — estilo Cartoon 3D. Sem texto, letras ou números. Deus só como luz: a voz da nuvem é só nuvem e luz, sem figura.
// Jesus brilha num cartão OPACO e claro (rosto e roupa clareados só dentro do contorno, p.radiante) com um glow() SEPARADO atrás (nunca halo no cartão).
// Moisés e Elias = dois homens de roupas diferentes, com uma luz suave em volta (glow atrás deles), não silhuetas.
// Sem pisca-pisca: todo brilho sobe e desce em rampa (≥1 s). Linha do tempo = narração (033_transfiguracao-jesus.mp3, 71,04 s; o vídeo vai até 71,84 s).
// Lugares: o pé do monte (x = 0, o monte alto ao fundo), a subida (x = 200, encosta subindo para +x), o alto do monte (x = 400, mar de nuvens embaixo)
// e a descida (x = 600, encosta descendo para +x, fim de tarde).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 71.84;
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
const TOONS = [];
const toon = (color, extra = {}) => { const m = new THREE.MeshToonMaterial({ color, gradientMap: grad3, ...extra }); TOONS.push([m, m.color.clone()]); return m; };
const _tc = new THREE.Color();
function tingir(cor, k) { _tc.set(mixc('#ffffff', cor, k)); for (const [m, c] of TOONS) m.color.copy(c).multiply(_tc); }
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
const nuvMat = new THREE.MeshToonMaterial({ color: '#ffffff', gradientMap: grad3, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
for (let i = 0; i < 24; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, 200, 400, 600][i % 4];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 4 | 0) - 2.5) * 40 + rnd(i) * 10, 45 + rnd(i * 7) * 16, -130 - rnd(i * 3) * 40);
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1, y0 = 0) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, y0 + 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function oliveira(x, z, s = 1, y0 = 0) {
  add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, y0 + 0.8 * s, z, 0.025).rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), x + dx * s, y0 + dy * s, z, 0.03).scale.set(1.2, 0.8, 1);
}
// o monte alto: cone de pedra com faixas de mato, o cume mais claro e uma nuvenzinha passando perto do topo
function monte(x, z, r, h, i = 0) {
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, h, 9, 1), toon('#9c8a6c')), x, h / 2 - 0.5, z, 0.12).rotation.y = rnd(i) * 2;
  add(scene, new THREE.Mesh(new THREE.ConeGeometry(r * 0.32, h * 0.32, 9, 1), toon('#d8ccb4')), x, h - h * 0.16 - 0.45, z, 0.08).rotation.y = rnd(i) * 2;
}

// ——— O PÉ DO MONTE (x = 0): planície com trilha; o monte alto ao fundo ———
const MX = 0;
{
  add(scene, new THREE.Mesh(box(200, 0.06, 240), toon('#ffffff', { map: chaoTx('#b8b070', 60) })), MX, 0, -40, 0);
  for (let i = 0; i < 40; i++) { const d = add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.75, 20), toon('#c8aa78')), MX - 16 + i * 0.8, 0.035 + i * 0.0001, 0.2 + Math.sin(i * 0.5) * 0.15, 0); d.rotation.x = -Math.PI / 2; }
  monte(MX + 14, -58, 30, 46, 1);
  monte(MX - 30, -75, 22, 26, 2); monte(MX + 52, -80, 24, 30, 3);
  for (const [x, z, s] of [[-6, -4, 1.1], [-9.5, -6, 1.2], [5.5, -5, 1.1], [9, -7, 1.3], [-13, -3.5, 1.0], [13, -4, 1.1]]) oliveira(MX + x, z, s);
  for (let i = 0; i < 14; i++) arbusto(MX - 14 + i * 2.1 + rnd(i) * 1.2, -2.0 - rnd(i * 2) * 1.4, 0.6 + rnd(i * 4) * 0.3);
  for (let i = 0; i < 8; i++) rocha(MX - 12 + i * 3.3 + rnd(i) * 1.5, -2.6 - rnd(i * 9) * 2, 0.3 + rnd(i * 5) * 0.25, i, 0.6);
  for (let i = 0; i < 6; i++) arbusto(MX - 10 + i * 4 + rnd(i * 6) * 2, 3.2 + rnd(i) * 2, 0.7);
}

// ——— encostas (subida em x = 200, descida em x = 600): um plano inclinado com pedras, mato e trilha ———
const S = 0.3;
const yRampa = (X0, dir) => x => (x - X0) * S * dir;
function rampa(X0, dir) {
  const a = Math.atan(S) * dir, yR = yRampa(X0, dir);
  const m = add(scene, new THREE.Mesh(box(120, 1, 160), toon('#ffffff', { map: chaoTx('#b0a26c', 50) })), X0, -0.5 / Math.cos(a), -50, 0); m.rotation.z = a;
  const trilha = add(scene, new THREE.Mesh(box(120, 0.04, 1.6), toon('#c8aa78')), X0, 0.03 / Math.cos(a), 0.15, 0); trilha.rotation.z = a;
  for (let i = 0; i < 40; i++) { const x = X0 - 30 + i * 1.6 + rnd(i * 3) * 1, z = -1.6 - rnd(i) * 4; rocha(x, z, 0.25 + rnd(i * 5) * 0.4, i, 0.6, yR(x) - 0.05); }
  for (let i = 0; i < 30; i++) { const x = X0 - 30 + i * 2.1 + rnd(i * 7), z = -2.0 - rnd(i * 2) * 6; arbusto(x, z, 0.6 + rnd(i * 4) * 0.4, yR(x)); }
  for (let i = 0; i < 14; i++) { const x = X0 - 30 + i * 4.4 + rnd(i * 11) * 2, z = -6 - rnd(i * 5) * 6; oliveira(x, z, 0.9 + rnd(i) * 0.3, yR(x)); }
  for (let i = 0; i < 16; i++) { const x = X0 - 30 + i * 3.8 + rnd(i * 13) * 2, z = 2.4 + rnd(i * 3) * 2.5; rocha(x, z, 0.2 + rnd(i * 2) * 0.25, i + 5, 0.6, yR(x) - 0.04); }
  // o vale lá embaixo, do lado de baixo da encosta
  for (let i = 0; i < 6; i++) { const r = 14 + rnd(i * 4) * 8; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(['#9aa070', '#a8a478', '#8e9868'][i % 3])), X0 - dir * (50 + i * 16), -24 - rnd(i) * 6, -60 - i * 12, 0.06).scale.set(1.5, 0.8, 1); }
}
const XB = 200, yB = yRampa(XB, 1); rampa(XB, 1);
const XD = 600, yD = yRampa(XD, -1); rampa(XD, -1);

// ——— O ALTO DO MONTE (x = 400): o cume plano de pedra, o mar de nuvens lá embaixo e outros picos ———
const SX = 400;
const MAR = new THREE.Group(); scene.add(MAR);
const marMat = new THREE.MeshToonMaterial({ color: '#ffffff', gradientMap: grad3, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.35, fog: false });
{
  add(scene, new THREE.Mesh(cil(10, 13, 6, 28), toon('#ffffff', { map: chaoTx('#bcae84', 10) })), SX, -3, -1, 0.06);
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, r = 9.4 + rnd(i) * 0.8; rocha(SX + Math.cos(a) * r, -1 + Math.sin(a) * r, 0.5 + rnd(i * 3) * 0.5, i, 0.7, -0.15); }
  for (const [x, z, r] of [[-4.2, -3.6, 0.55], [3.9, -4.0, 0.6], [-5.6, 0.8, 0.45], [5.8, 1.6, 0.5], [-2.5, -6.2, 0.7], [2.0, -6.6, 0.6]]) rocha(SX + x, z, r, Math.round(x * 3), 0.7);
  for (const [x, z] of [[-6.4, -2.0], [6.6, -2.2], [-3.4, -7.0], [4.8, -6.6], [-7.0, 3.0]]) arbusto(SX + x, z, 0.65);
  // o mar de nuvens, abaixo do cume
  for (let i = 0; i < 70; i++) { const a = rnd(i * 5) * Math.PI * 2, r = 16 + rnd(i * 7) * 70, s = 3 + rnd(i) * 5;
    add(MAR, new THREE.Mesh(esfera(s, 14, 10), marMat), SX + Math.cos(a) * r, -7 - rnd(i * 3) * 2.5, -1 + Math.sin(a) * r, 0).scale.set(1.6, 0.55, 1.2); }
  // outros picos saindo das nuvens, longe
  for (let i = 0; i < 9; i++) { const a = -Math.PI * 0.05 - i / 8 * Math.PI * 0.9, r = 70 + rnd(i * 3) * 40, h = 26 + rnd(i * 5) * 16;
    add(scene, new THREE.Mesh(new THREE.ConeGeometry(14 + rnd(i) * 8, h, 8, 1), toon(['#8a8aa8', '#9a98b4', '#7e80a0'][i % 3])), SX + Math.cos(a) * r, -30 + h / 2, -1 + Math.sin(a) * r, 0.0); }
}
// as três tendas (aparecem quando Pedro aponta, cada uma no seu lugar, no tamanho final)
const TENDAS = [];
const TPOS = [[1.7, -3.0], [2.4, -3.2], [3.1, -3.0]];
for (const [i, [x, z]] of TPOS.entries()) {
  const G = new THREE.Group(); scene.add(G); G.position.set(SX + x, 0, z);
  const pano = toon(['#e8d8b0', '#d8b880', '#e8c8a0'][i]);
  const t = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.05, 4, 1), pano), 0, 0.52, 0, 0.03); t.rotation.y = Math.PI / 4; t.scale.set(1.0, 0.95, 0.8);
  const porta = new THREE.MeshBasicMaterial({ color: '#5a3a24' });
  const p = add(G, new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.5), porta), 0, 0.26, 0.42, 0);
  const pauMat = toon('#7a5232');
  add(G, new THREE.Mesh(cil(0.025, 0.025, 0.35, 6), pauMat), 0, 1.15, 0, 0.01);
  TENDAS.push({ G, mats: [pano, porta, pauMat] });
}
// k = 0..1 de cada tenda: cresce do chão (scale.y) com um leve exagero no fim, sem transparência
const sobe = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2);
function tendas(k3) { TENDAS.forEach((T, i) => { const k = k3[i]; T.G.visible = k > 0; T.G.scale.set(1.4, 1.4 * Math.max(0.02, sobe(k)), 1.4); }); }

// ——— a nuvem luminosa (cobre o cume) e a luz da voz (só luz e nuvem, sem figura) ———
const NUVEM = new THREE.Group(); scene.add(NUVEM);
const nuvBril = new THREE.MeshToonMaterial({ color: '#f2dcaa', gradientMap: grad3, emissive: new THREE.Color('#e8c888'), emissiveIntensity: 0.45, fog: false });
for (let i = 0; i < 46; i++) { const a = Math.PI * (1.05 + rnd(i * 3) * 0.9), r = 5 + rnd(i * 7) * 6, s = 1.6 + rnd(i) * 2.2;   // um arco atrás e dos lados (z <= 0)
  add(NUVEM, new THREE.Mesh(esfera(s, 14, 10), nuvBril), Math.cos(a) * r * 1.2, rnd(i * 11) * 3.5, Math.sin(a) * r - 2.5, 0).scale.set(1.4, 0.8, 1.1); }
for (let i = 0; i < 14; i++) add(NUVEM, new THREE.Mesh(esfera(2.4 + rnd(i) * 1.4, 14, 10), nuvBril), (rnd(i * 5) - 0.5) * 12, 6.5 + rnd(i * 2) * 2, (rnd(i * 9) - 0.5) * 8 - 2, 0).scale.set(1.5, 0.6, 1.2);
NUVEM.visible = false;
// [revisão] a nuvem também chega pela frente: esferas nas laterais do quadro (z 2–4), que entram pelas bordas com o mesmo kn
const NUV_F = [];
for (let i = 0; i < 10; i++) { const sd = i % 2 ? 1 : -1, m = add(scene, new THREE.Mesh(esfera(0.4 + rnd(i * 7) * 0.3, 14, 10), nuvBril), 0, 0, 0, 0); m.scale.set(1.5, 0.9, 1.1);
  NUV_F.push({ m, sd, x1: 1.45 + rnd(i * 3) * 0.5, y: 0.3 + rnd(i * 5) * 2.6, z: 2 + rnd(i * 11) * 2 }); }
function nuvemFrente(kn, cx) { for (const n of NUV_F) { n.m.visible = kn > 0.01; n.m.position.set(cx + n.sd * lerp(n.x1 + 4.5, n.x1, kn), n.y, n.z); } }
const FACHO = (() => { const c = canvas(64, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,214,130,0)'); gr.addColorStop(0.35, 'rgba(255,214,130,.8)'); gr.addColorStop(1, 'rgba(255,214,130,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 256); const h = g.createLinearGradient(0, 0, 64, 0); h.addColorStop(0, 'rgba(0,0,0,1)'); h.addColorStop(0.5, 'rgba(0,0,0,0)'); h.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = h; g.fillRect(0, 0, 64, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(c, 0)); scene.add(m); return m; })();

const GLOWS = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 205, 110))); m.renderOrder = 5; scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o, sy) { const m = GLOWS[_gi++]; if (!m || o <= 0) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = o; }

// ——— personagens ———
const JESUS0 = { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' };
const ELENCO = {
  jesus: { ...JESUS0 },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  tiago: { pele: '#d0a07a', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  joao: { pele: '#e2b98f', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  // Moisés: manto azul com barra clara, capuz vermelho-terra, barba branca longa e o cajado; Elias: roupa de pelos com cinto de couro, cabelo e barba brancos
  moises: { pele: '#d9ae85', manto: '#3e6a9e', barra: '#efe2c0', faixa: '#c8a040', capuz: '#b4553a', barba: '#f2eee6' },
  elias: { pele: '#d9a47a', manto: '#8a6038', pelos: true, faixa: '#4a2e1a', cabelo: '#e0dad0', estilo: 'longo', barba: '#eeeae2' },
};
const HD = { jesus: 2.4, pedro: 2.2, tiago: 1.8, joao: 1.8, moises: 1.8, elias: 1.8 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.3, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
function pessoa(k, x, z, p, luzc, y = 0, op = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z);
  c.m.material.opacity = op; c.m.material.alphaTest = op < 1 ? 0.002 : 0.02;
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
// Jesus transfigurado: k 0..1 clareia as cores do figurino (roupa branca de luz, rosto claro) e o cartão deixa de ser tingido pelo ambiente
function jesusLuz(k) {
  const J = ELENCO.jesus;
  J.manto = mixc(JESUS0.manto, '#ffffff', k); J.barra = mixc(JESUS0.barra, '#ffe08a', k); J.pele = mixc(JESUS0.pele, '#ffe9b0', k);
  J.cabelo = JESUS0.cabelo; J.barba = JESUS0.barba;
}
// Jesus brilhando, com o glow separado atrás do cartão (e um segundo glow alto, atrás da cabeça)
function jesus(x, z, p, L, k, y = 0, gs = 1, go = 1) {
  jesusLuz(k);
  pessoa('jesus', x, z, { ...p, radiante: k }, mixc(L, '#ffffff', k), y);
  if (k > 0) {
    const d = V3(cam.position.x - x, 0, cam.position.z - z).normalize();
    glow(x - d.x * 0.25, y + 1.3, z - d.z * 0.25, 3.6 * gs, 0.65 * k * go, 3.8 * gs);
    glow(x - d.x * 0.2, y + 1.6, z - d.z * 0.2, 2.4 * gs, 0.6 * k * go);
  }
}
// Moisés e Elias: a luz suave em volta (glow atrás), cartões opacos; a = entrada (fade no tamanho final)
function visitante(k, x, z, p, L, a, y = 0) {
  if (a <= 0) return;
  pessoa(k, x, z, p, mixc(L, '#fffaf0', 0.5), y, a);
  const d = V3(cam.position.x - x, 0, cam.position.z - z).normalize();
  glow(x - d.x * 0.2, y + 1.05, z - d.z * 0.2, 2.6, 0.32 * a, 3.4);
}
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / 0.002, 1000 - (Wp.y - m.position.y) / 0.002]; }
const passo = (t, f = 6, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const PEITO = { ...ik(1, 318, 560) };
const PEITO_E = { ...ik(-1, 282, 560) };
const ROSTO = { ...ik(-1, 250, 400), ...ik(1, 350, 400) };
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const PALMA_D = { armR: 1.15, bendR: -0.9 }, PALMA_E = { armL: 1.15, bendL: -0.9 };   // palma aberta, para cima, de lado
const SL = { armL: 0.3, bendL: -0.3 }, SR = { armR: 0.3, bendR: -0.3 };
// fala: boca abrindo e fechando; A e B SEMPRE com os mesmos olhos e sobrancelhas (checklist 031)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
// ajoelhado e prostrado (rosto no chão): k = 0 de joelhos olhando para cima, 1 com o rosto no chão e as palmas espalmadas (de 033)
const prostra = (k, extra = {}, d = 1) => ({ ajoelhado: d, aceno: 95 * k,
  ...(k >= 0.75 ? { maosChao: true, rostoChao: true } : k > 0 ? { ...ik(-1, 205, lerp(560, 690, k / 0.75)), ...ik(1, 395, lerp(560, 690, k / 0.75)) } : ORA), ...extra });

// ——— câmera ———
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }

const AMB = {
  dia: { top: '#3c78d0', hor: '#cfe4f4', hs: '#fffaf0', hg: '#8a7a5a', hi: 2.2, kc: '#fff2dc', ki: 1.9, luz: '#fffaf4', fog: '#d4e4f0', nuv: '#ffffff' },
  topo: { top: '#2e66c8', hor: '#dcecf8', hs: '#fffaf2', hg: '#8a8070', hi: 2.25, kc: '#fff4e0', ki: 1.9, luz: '#fffaf4', fog: '#dce8f4', nuv: '#ffffff' },
  nuvem: { top: '#f4d48c', hor: '#f8e2a8', hs: '#ffeccc', hg: '#a89068', hi: 1.75, kc: '#ffe0a8', ki: 0.95, luz: '#f8ecd8', fog: '#e4c890', nuv: '#f8e2a8' },
  tarde: { top: '#4a74c8', hor: '#fad29a', hs: '#fff2e0', hg: '#8a7458', hi: 2.25, kc: '#ffdcb0', ki: 1.95, luz: '#fff6ea', fog: '#f2d2a8', nuv: '#fff0dc' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}

// ——— o alto do monte: lugares de cada um (da esquerda para a direita: João, Tiago | Moisés, Jesus, Elias | Pedro) ———
const P = { jesus: [0, -0.9], moises: [-1.5, -1.3], elias: [1.5, -1.3], joao: [-1.0, 1.35], tiago: [-0.2, 1.65], pedro: [0.7, 1.45] };
const at = k => [SX + P[k][0], P[k][1]];
const tombar = (k, ang) => { cards[k].tilt = ang; };   // inclina o cartão para a frente (aplicado no fim do render)
// a fileira dos três a partir da nuvem (espaçamento 0,75): onde caem, se ajoelham e se levantam
const K = { joao: [SX - 0.75, 1.4], tiago: [SX, 1.55], pedro: [SX + 0.75, 1.4] };
// brilho de Jesus ao longo do tempo: começa em "muda" (12,72), o rosto em "brilhando" (14,76), a roupa em "branca" (17,16); some no fim da voz
const kBrilho = t => t < 48.3 ? 0.55 * ease(t, 12.72, 14.6) + 0.25 * ease(t, 14.7, 16.0) + 0.2 * ease(t, 16.5, 17.6) : 0;
// Moisés e Elias aparecem em "aparecem" (23,28) e somem dentro da nuvem
const kSome = t => 1 - ease(t, 41.9, 42.4);
const kMo = t => ease(t, 23.84, 24.35) * kSome(t), kEl = t => ease(t, 24.59, 25.1) * kSome(t);

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.renderOrder = 0; c.tilt = 0; }
  GLOWS.forEach(m => m.visible = false); _gi = 0;
  NUVEM.visible = false; FACHO.visible = false; MAR.visible = true; nuvemFrente(0, SX);
  tendas([0, 0, 0]); jesusLuz(0); tingir('#ffffff', 0);
  scene.fog.near = 60; scene.fog.far = 260;
  const B = s => blinkAt(t, s);
  let L;

  if (t < 4.4) {
    // ——— 1 · "seis dias depois, Jesus pega Pedro, Tiago e João": o monte alto ao fundo; a câmera desce até Jesus, que chama os três; cada um vem no seu nome ———
    L = ambiente(AMB.dia);
    camMove(t, 0, 2.2, [MX - 0.8, 3.0, 12.5], [MX + 0.05, 1.6, 7.6], [MX + 1.0, 7.0, -20], [MX + 0.05, 1.15, 0], 42);
    const chama = t >= 2.5, acena = chama ? Math.max(0, Math.sin((t - 2.6) * 6)) * (1 - ease(t, 4.1, 4.3)) : 0;
    pessoa('jesus', MX + 0.8, 0.25, { e: chama ? fala(t, 2.6, 3.1, 'falaCalmo', 'calmo') : 'calmo', blink: false, look: chama ? -0.8 : 0, ...SL, ...(chama ? { armR: 1.2, bendR: -1.0 - 0.6 * acena } : SR) }, L);
    for (const [k, t0, x0, z0, x1, z1, s] of [['pedro', 2.96, 0.0, -0.9, 0.05, 0.35, 2], ['tiago', 3.44, -0.55, -1.2, -0.55, 0.1, 3], ['joao', 3.92, -1.1, -0.8, -1.12, 0.4, 4]]) {
      const k2 = ease(t, t0, t0 + 0.7), anda = t >= t0 && t < t0 + 0.7;
      pessoa(k, MX + lerp(x0, x1, k2), lerp(z0, z1, k2), { e: t >= t0 ? 'alegre' : 'neutral', blink: B(s), look: t >= t0 - 0.1 ? 0.8 : 0.2, ...SOLTO, ...(anda ? passo(t, 7, s) : {}) }, L);
    }
  } else if (t < 6.48) {
    // ——— 2 · "e leva geral pra um monte alto": os quatro andando pela planície rumo ao monte; em "monte" a câmera sobe com o monte ———
    L = ambiente(AMB.dia);
    const g = (t - 4.4) * 0.8, x0 = MX + 2.2 + g;
    camMove(t, 5.4, 6.48, [MX + 3.4, 1.5, 9.5], [MX + 3.4, 2.2, 10.5], [MX + 4.6, 1.6, 0], [MX + 6.5, 6.0, -20], 46);
    [['jesus', 1.6, 0.1], ['pedro', 0.75, 0.4], ['tiago', 0.0, 0.0], ['joao', -0.8, 0.35]].forEach(([k, dx, z], i) =>
      pessoa(k, x0 + dx, z, { e: k === 'jesus' ? 'calmo' : 'neutral', blink: B(i + 2), look: 0.6, ...SOLTO, ...passo(t, 6, i) }, L));
  } else if (t < 10.4) {
    // ——— 3 · "bem no particular, como quem vai contar um segredo absurdo": a subida, só os quatro na trilha; em "segredo" Jesus olha para trás com o dedo nos lábios ———
    L = ambiente(AMB.dia, AMB.topo, ease(t, 6.5, 10.4));
    const g = (t - 6.48) * 0.55, xj = XB + 1.2 + g, para = t >= 8.5;
    const xs = para ? XB + 1.2 + (8.5 - 6.48) * 0.55 : xj, xc = xs - 0.6;
    camAt([xc, yB(xc) + 1.6, 7.4], [xc, yB(xc) + 1.1, 0], 42);
    const anda = !para;
    pessoa('jesus', xs + 0.45, -0.05, { e: para ? 'calmo' : 'calmo', blink: false, look: para ? -0.9 : 0.6, ...SL, ...(para && t >= 8.64 ? { silencio: true } : SR), ...(anda ? passo(t, 5.5) : {}) }, L, yB(xs + 0.45));
    const vem = 0;
    [['pedro', -0.35, 0.35], ['tiago', -1.05, -0.05], ['joao', -1.75, 0.3]].forEach(([k, dx, z], i) => {
      const x = xs + dx + vem, olha = t >= 8.7;
      pessoa(k, x, z, { e: olha ? (k === 'pedro' ? 'alegre' : 'confuso') : 'neutral', blink: olha ? false : B(i + 2), look: 0.8, ...SOLTO, ...(!para || t < 9.2 ? passo(t, 5.5, i + 1) : {}) }, L, yB(x));
    });
  } else if (t < 12.16) {
    // ——— 4 · "lá em cima, do nada": o cume, o mar de nuvens lá embaixo; os quatro chegam ———
    L = ambiente(AMB.topo);
    camMove(t, 10.4, 12.16, [SX - 2.0, 4.6, 10.5], [SX - 1.2, 4.0, 9.6], [SX, 0.2, -1.5], [SX, 0.5, -0.5], 46);
    const k = ease(t, 10.4, 11.9), anda = t < 11.9;
    for (const [kk, i] of [['jesus', 0], ['pedro', 1], ['tiago', 2], ['joao', 3]]) {
      const [x1, z1] = at(kk), x0 = x1 - 2.4, z0 = z1 + 0.3;
      pessoa(kk, lerp(x0, x1, k), lerp(z0, z1, k), { e: kk === 'jesus' ? 'calmo' : 'alegre', blink: B(i + 2), look: kk === 'jesus' ? 0 : 0.6, ...SOLTO, ...(anda ? passo(t, 6, i) : {}) }, L);
    }
  } else if (t < 14.32) {
    // ——— 5 · "Jesus muda na frente deles": Jesus grande no quadro; a luz cresce nele em rampa desde "muda"; João e Pedro nos cantos de baixo ———
    L = ambiente(AMB.topo);
    const [jx, jz] = at('jesus');
    camMove(t, 12.16, 14.32, [SX, 2.4, 3.4], [SX, 2.35, 3.2], [SX, 1.1, jz], [SX, 1.15, jz], 46);
    const k = kBrilho(t), espanto = t >= 13.1;
    jesus(jx, jz, { e: 'calmo', blink: false, look: 0, cima: 0.5 * ease(t, 12.6, 13.2), ...SOLTO }, L, k, 0, 0.9);
    pessoa('joao', SX - 0.32, 2.05, { e: espanto ? 'surprised' : 'neutral', blink: false, look: 0.6, ...SOLTO }, L);
    pessoa('pedro', SX + 0.32, 2.05, { e: espanto ? 'surprised' : 'neutral', blink: false, look: -0.6, ...SOLTO }, L);
  } else if (t < 16.32) {
    // ——— 6 · "o rosto brilhando tipo sol": close do rosto de Jesus, claro como o sol, com o brilho atrás da cabeça ———
    L = ambiente(AMB.topo);
    const [jx, jz] = at('jesus');
    camMove(t, 14.32, 16.32, [jx, 1.55, jz + 2.7], [jx, 1.55, jz + 2.4], [jx, 1.45, jz], [jx, 1.45, jz], 40);
    jesus(jx, jz, { e: 'calmo', blink: false, look: 0, cima: 0.5, ...SOLTO }, L, kBrilho(t), 0, 0.8);
  } else if (t < 18.52) {
    // ——— 7 · "e a roupa ficando branca como luz": Jesus de corpo inteiro; a túnica clareia até virar luz branca ———
    L = ambiente(AMB.topo);
    const [jx, jz] = at('jesus');
    camMove(t, 16.32, 18.52, [jx, 1.3, jz + 4.6], [jx, 1.2, jz + 4.9], [jx, 1.1, jz], [jx, 1.05, jz], 42);
    jesus(jx, jz, { e: 'calmo', blink: false, look: 0, cima: 0.5, ...ABRE }, L, kBrilho(t));
  } else if (t < 22.04) {
    // ——— 8 · "eu juro que deve ter dado um bug total na cabeça": os três de perto, de boca aberta; em "bug" o Pedro fica tonto ———
    L = ambiente(AMB.topo);
    const cx = SX - 0.2, cz = 1.5;
    camMove(t, 18.52, 22.0, [cx, 1.55, cz + 6.7], [cx, 1.55, cz + 6.5], [cx, 1.15, cz], [cx, 1.15, cz], 42);
    const Lq = mixc(L, '#fff0c8', 0.5), bug = t >= 20.08 && t < 21.7;
    glow(cx, 1.6, cz - 2.2, 5, 0.3);   // a luz de Jesus, atrás deles, chegando até eles
    pessoa('joao', cx - 0.75, cz - 0.1, { e: 'surprised', blink: false, look: 0.2, ...ROSTO }, Lq);
    pessoa('tiago', cx, cz + 0.1, { e: 'surprised', blink: false, look: 0, ...SOLTO, lean: -3 }, Lq);
    pessoa('pedro', cx + 0.75, cz - 0.1, { e: bug ? 'tonto' : 'surprised', blink: false, look: -0.2, ...(bug ? ROSTO : SOLTO), bob: bug ? Math.sin(t * 9) * 0.004 : 0 }, Lq);
  } else if (t < 25.52) {
    // ——— 9 · "e o mais doido? aparecem Moisés e Elias": o cume aberto; os dois aparecem dos lados de Jesus, com luz suave em volta ———
    L = ambiente(AMB.topo);
    camMove(t, 22.04, 25.52, [SX, 4.6, 9.4], [SX, 4.5, 8.6], [SX, 0.7, -0.5], [SX, 0.75, -0.5], 44);
    jesus(...at('jesus'), { e: 'calmo', blink: false, look: 0, ...SOLTO }, L, kBrilho(t));
    visitante('moises', ...at('moises'), { e: 'calmo', blink: false, look: 0.8, cajado: true, armL: 0.25, bendL: -0.9, ...SR }, L, kMo(t));
    visitante('elias', ...at('elias'), { e: 'calmo', blink: false, look: -0.8, ...SOLTO }, L, kEl(t));
    const ve = t >= 23.5;
    pessoa('joao', ...at('joao'), { e: ve ? 'surprised' : 'neutral', blink: false, look: 0.5, ...(ve ? ROSTO : SOLTO) }, L);
    pessoa('tiago', ...at('tiago'), { e: 'surprised', blink: false, look: 0.2, ...SOLTO }, L);
    pessoa('pedro', ...at('pedro'), { e: 'surprised', blink: false, look: -0.6, ...(ve ? PEITO : SR), ...SL }, L);
  } else if (t < 29.4) {
    // ——— 10 · "conversando com Jesus como se fosse a coisa mais normal do mundo": os três de luz conversando, cada um fala na sua vez ———
    L = ambiente(AMB.topo);
    camMove(t, 25.52, 29.4, [SX, 1.6, 6.0], [SX, 1.6, 5.7], [SX, 1.2, -1.1], [SX, 1.2, -1.1], 50);
    jesus(...at('jesus'), { e: fala(t, 26.6, 27.6, 'falaCalmo', 'calmo'), blink: false, look: t < 27.6 ? -0.7 : 0.7, ...SL, ...(t >= 26.6 && t < 27.6 ? PALMA_D : SR) }, L, kBrilho(t), 0, 0.9);
    visitante('moises', ...at('moises'), { e: fala(t, 25.6, 26.5, 'falaFeliz', 'alegre'), blink: false, look: 0.9, cajado: true, armL: 0.25, bendL: -0.9, ...(t < 26.6 ? PALMA_D : SR) }, L, kMo(t));
    visitante('elias', ...at('elias'), { e: fala(t, 27.7, 29.0, 'falaFeliz', 'alegre'), blink: false, look: -0.9, ...SR, ...(t >= 27.6 ? PALMA_E : SL) }, L, kEl(t));
  } else if (t < 33.2) {
    // ——— 11 · "Pedro fica tão elétrico e com medo ao mesmo tempo que já solta": close do Pedro, agitado e assustado; em "solta" ergue a mão para falar ———
    L = ambiente(AMB.topo);
    const [px, pz] = at('pedro');
    camMove(t, 29.4, 33.2, [px - 0.1, 1.55, pz + 2.9], [px - 0.1, 1.55, pz + 2.6], [px - 0.1, 1.35, pz], [px - 0.1, 1.35, pz], 40);
    const Lq = mixc(L, '#fff0c8', 0.35), solta = t >= 32.3;
    glow(px - 1.6, 1.7, pz - 2.2, 3.5, 0.35);
    const eletrico = t >= 30.05 && t < 32.3 ? Math.sin(t * 20) * 0.005 : 0;
    pessoa('pedro', px, pz, { e: solta ? 'alegre' : t >= 31.1 ? 'medo' : 'surprised', blink: false, look: -0.7, bob: eletrico, lean: eletrico * 300,
      ...(solta ? { ...SL, armR: 2.6, bendR: -0.3 } : t >= 31.1 ? ROSTO : { ...SL, armR: 0.6, bendR: -1.8 }) }, Lq);
  } else if (t < 35.12) {
    // ——— 12 · "'é bom demais estar aqui'": Pedro fala para Jesus, braços abertos; Jesus brilhando ao lado ———
    L = ambiente(AMB.topo);
    const [px, pz] = at('pedro'), [jx, jz] = at('jesus');
    camAt([SX + 0.7, 1.6, 5.4], [SX + 0.5, 1.25, 0.2], 42);
    jesus(jx, jz, { e: 'calmo', blink: false, look: 0.8, ...SOLTO }, L, kBrilho(t), 0, 0.9);
    pessoa('pedro', px, pz, { e: fala(t, 33.2, 35.0, 'falaFeliz', 'alegre'), blink: false, look: -0.9, ...ABRE }, mixc(L, '#fff0c8', 0.3));
  } else if (t < 39.48) {
    // ——— 13 · "e começa a falar de montar três tendas, tentando segurar aquele momento": Pedro aponta três lugares e as três tendas aparecem, uma a cada gesto ———
    L = ambiente(AMB.topo);
    camMove(t, 35.12, 39.48, [SX + 0.9, 2.6, 10.6], [SX + 0.9, 2.5, 10.1], [SX + 0.9, 0.9, -1.2], [SX + 0.9, 0.95, -1.2], 46);
    const tA = [36.40, 36.62, 36.84];
    tendas(tA.map(a => clamp((t - a) / 0.35)));
    const [jx, jz] = at('jesus');
    jesus(jx, jz, { e: 'calmo', blink: false, look: 0.7, ...SOLTO }, L, kBrilho(t), 0, 0.9);
    visitante('elias', ...at('elias'), { e: 'calmo', blink: false, look: 0.7, ...SOLTO }, L, kEl(t));
    visitante('moises', ...at('moises'), { e: 'calmo', blink: false, look: 0.7, cajado: true, armL: 0.25, bendL: -0.9, ...SR }, L, kMo(t));
    const [px, pz] = at('pedro');
    // aponta para cada tenda (ik até o lugar dela); depois abre os braços, como quem quer guardar o momento
    let braco = { ...SL, ...PALMA_D };
    const iT = t >= 36.84 ? 2 : t >= 36.62 ? 1 : t >= 36.08 ? 0 : -1;
    if (iT >= 0 && t < 37.28) { const [u, v] = paraCartao('pedro', V3(SX + TPOS[iT][0], 0.9, TPOS[iT][1])); braco = { ...SL, ...ik(1, u, Math.max(v, 330)) }; }
    if (t >= 37.28) braco = { armL: 1.25, bendL: -1.0, armR: 1.25, bendR: -1.0 };
    cards.pedro.m.position.set(px, 0, pz);
    pessoa('pedro', px, pz, { e: fala(t, 35.2, 39.3, 'falaFeliz', 'alegre'), blink: false, look: t >= 37.28 ? -0.8 : 0.6, ...braco }, mixc(L, '#fff0c8', 0.2));
  } else if (t < 40.72) {
    // ——— 14a · "só que ele nem termina": Pedro ainda falando, e para no meio, olhando para cima ———
    L = ambiente(AMB.topo, AMB.nuvem, ease(t, 40.0, 40.72) * 0.25);
    tendas([1, 1, 1]);
    const [px, pz] = at('pedro');
    camAt([px - 0.1, 1.6, pz + 2.9], [px - 0.1, 1.4, pz], 40);
    const para = t >= 40.3;
    pessoa('pedro', px, pz, { e: para ? 'surprised' : fala(t, 39.48, 40.3, 'falaFeliz', 'alegre'), blink: false, look: para ? 0 : -0.6, cima: para ? 0.7 : 0, ...(para ? SOLTO : { armL: 1.25, bendL: -1.0, armR: 1.25, bendR: -1.0 }) }, mixc(L, '#fff0c8', 0.2));
  } else if (t < 42.48) {
    // ——— 14b · "uma nuvem brilhante engole tudo": a nuvem desce sobre o cume e cobre todos devagar (a luz sobe em rampa, sem clarão) ———
    const kn = ease(t, 40.8, 42.45);
    L = ambiente(AMB.topo, AMB.nuvem, 0.25 + 0.75 * kn);
    camAt([SX + 0.6, 3.6, 10.5], [SX + 0.6, 1.4, -1.0], 46);
    tendas([1, 1, 1]);
    NUVEM.visible = true; NUVEM.position.set(SX, lerp(9, 0.2, ease(t, 40.8, 42.3)), -0.5); NUVEM.scale.setScalar(lerp(0.8, 1.05, kn));
    scene.fog.near = lerp(30, 3, kn); scene.fog.far = lerp(120, 25, kn); nuvemFrente(kn, SX + 0.6);
    jesus(...at('jesus'), { e: 'calmo', blink: false, look: 0, cima: 0.6, ...SOLTO }, L, kBrilho(t));
    visitante('moises', ...at('moises'), { e: 'calmo', blink: false, look: 0.6, cajado: true, armL: 0.25, bendL: -0.9, ...SR }, L, kMo(t));
    visitante('elias', ...at('elias'), { e: 'calmo', blink: false, look: -0.6, ...SOLTO }, L, kEl(t));
    for (const [k, lk] of [['joao', 0.3], ['tiago', 0], ['pedro', -0.3]]) pessoa(k, ...at(k), { e: 'medo', blink: false, look: lk, cima: 0.7, ...SOLTO }, L);
  } else if (t < 45.76) {
    // ——— 15 · "e vem uma voz dizendo 'esse é…'": dentro da nuvem dourada; a voz é só luz: um facho desce suave sobre Jesus; os três olham para o alto com medo ———
    L = ambiente(AMB.nuvem);
    MAR.visible = false;
    const cx = SX - 0.1;
    camMove(t, 42.48, 45.76, [cx, 2.9, 8.1], [cx, 2.9, 7.7], [cx, 1.1, -0.5], [cx, 1.2, -0.5], 44);
    NUVEM.visible = true; NUVEM.position.set(SX, 0.2, -0.5); NUVEM.scale.setScalar(1.05); nuvemFrente(1, cx);
    scene.fog.near = 3; scene.fog.far = 25;
    const v = ease(t, 43.24, 44.6);
    const [jx, jz] = at('jesus');
    FACHO.visible = true; FACHO.position.set(jx, 4.0, jz - 0.6); FACHO.quaternion.copy(cam.quaternion); FACHO.scale.set(2.2, 7.5, 1); FACHO.material.opacity = 0.7 * v;
    glow(jx, 4.6, jz - 0.8, 5.5, 0.3 * v);
    jesus(jx, jz, { e: 'calmo', blink: false, look: 0, cima: 0.6, ...SOLTO }, L, kBrilho(t));
    pessoa('joao', SX - 0.85, 1.35, { e: 'medo', blink: false, look: 0.3, cima: 0.8, ...ROSTO }, L);
    pessoa('tiago', SX - 0.35, 1.7, { e: 'medo', blink: false, look: 0, cima: 0.8, ...SOLTO }, L);
    pessoa('pedro', SX + 0.6, 1.5, { e: 'medo', blink: false, look: -0.3, cima: 0.8, ...PEITO, ...SL }, L);
  } else if (t < 46.96) {
    // ——— 16a · "'meu filho amado…'": Jesus de perto, sereno, dentro da luz que desce ———
    L = ambiente(AMB.nuvem);
    MAR.visible = false;
    const [jx, jz] = at('jesus');
    camMove(t, 45.76, 46.96, [jx, 1.5, jz + 3.4], [jx, 1.5, jz + 3.1], [jx, 1.45, jz], [jx, 1.45, jz], 40);
    NUVEM.visible = true; NUVEM.position.set(SX, 0.2, -0.5); NUVEM.scale.setScalar(1.05);
    scene.fog.near = 3; scene.fog.far = 25;
    FACHO.visible = true; FACHO.position.set(jx, 3.6, jz - 0.6); FACHO.quaternion.copy(cam.quaternion); FACHO.scale.set(1.8, 6, 1); FACHO.material.opacity = 0.7;
    jesus(jx, jz, { e: 'calmo', blink: false, look: 0, cima: 0.4, ...SOLTO }, L, kBrilho(t), 0, 0.85, 0.55);
  } else if (t < 48.24) {
    // ——— 16b · "'escutem ele'": os três, olhando para cima na luz dourada, com medo ———
    L = ambiente(AMB.nuvem);
    MAR.visible = false;
    const cx = SX, cz = 1.45;
    camAt([cx, 1.45, cz + 6.5], [cx, 1.3, cz], 42);
    NUVEM.visible = true; NUVEM.position.set(SX, 0.2, -0.5); NUVEM.scale.setScalar(1.05); nuvemFrente(1, cx);
    scene.fog.near = 3; scene.fog.far = 25;
    glow(cx, 3.4, cz - 1.5, 5, 0.3);
    pessoa('joao', ...K.joao, { e: 'medo', blink: false, look: 0.2, cima: 0.9, ...ROSTO }, L);
    pessoa('tiago', ...K.tiago, { e: 'medo', blink: false, look: 0, cima: 0.9, ...ORA }, L);
    pessoa('pedro', ...K.pedro, { e: 'medo', blink: false, look: -0.2, cima: 0.9, ...PEITO, ...SL }, L);
  } else if (t < 52.09) {
    // ——— 17 · "e aí os três desabam no chão, apavorados": câmera de 3/4, do lado; em pé até "desabam", descem de joelhos (49,12–49,6) e se estendem com o rosto no chão ———
    const kn = 1 - ease(t, 49.4, 52.0);
    L = ambiente(AMB.topo, AMB.nuvem, kn);
    const cx = SX, cz = 1.45;
    camMove(t, 48.24, 52.09, [cx - 2.5, 2.4, cz + 5.4], [cx - 2.5, 2.7, cz + 5.6], [cx + 0.2, 0.7, cz], [cx + 0.2, 0.55, cz], 44);
    NUVEM.visible = kn > 0.02; NUVEM.position.set(SX, lerp(9, 0.2, kn), -0.5); NUVEM.scale.setScalar(1.05); 
    scene.fog.near = lerp(30, 3, kn); scene.fog.far = lerp(140, 25, kn);
    MAR.visible = kn < 0.5;
    tendas([1, 1, 1]);
    const treme = t >= 50.28 ? Math.sin(t * 22) * 0.004 : 0;
    for (const [k, s, lk] of [['joao', 0.06, 0.4], ['tiago', 0, 0.4], ['pedro', 0.12, 0.4]]) {
      const d = ease(t, 49.12 + s, 49.6 + s), kf = ease(t, 49.6 + s, 50.0 + s);
      tombar(k, -0.5 * kf);
      pessoa(k, K[k][0] + treme * (k === 'tiago' ? -1 : 1), K[k][1], { e: 'medo', blink: false, look: lk, cima: 0.8 * (1 - d), ...prostra(0.25 * d + 0.75 * kf, d > 0 ? {} : ROSTO, d) }, L);
    }
  } else if (t < 55.2) {
    // ——— 18 · "Jesus chega perto, toca neles e manda levantar": Jesus (já sem o brilho) vem e põe a mão no ombro do Pedro; em "levantar" eles erguem o corpo e o Pedro fica de pé ———
    L = ambiente(AMB.topo);
    tendas([1, 1, 1]);
    const cx = SX + 0.35, cz = 1.4;
    camAt([cx, 2.7, cz + 6.6], [cx, 0.8, cz - 0.1], 44);
    const kf = s => 1 - ease(t, 54.64 + s, 55.1 + s);
    const toca = t >= 53.32, peEmPe = 1 - ease(t, 55.0, 55.5);
    const k = ease(t, 52.09, 53.1), anda = t < 53.1;
    const jx = lerp(SX + 1.6, SX + 1.4, k), jz = 1.25;
    for (const [k2, s] of [['joao', 0.1], ['tiago', 0]]) { tombar(k2, -0.5 * kf(s)); pessoa(k2, ...K[k2], { e: 'medo', blink: false, look: 0.5, cima: 0.4 * (1 - kf(s)), ...prostra(0.75 * kf(s)) }, L); }
    const mao = toca && kf(0.05) > 0.5 ? { maoAlheia: { de: [560, 470], ate: [400, 640], pele: JESUS0.pele, manga: JESUS0.manto } } : {};
    tombar('pedro', -0.5 * kf(0.05));
    pessoa('pedro', ...K.pedro, { e: toca ? 'surprised' : 'medo', blink: false, look: 0.6, cima: 0.4 * (1 - kf(0.05)), ...prostra(0.25 * peEmPe + 0.75 * kf(0.05), peEmPe < 1 ? SOLTO : {}, peEmPe), ...mao }, L);
    pessoa('jesus', jx, jz, { e: fala(t, 54.4, 55.15, 'falaCalmo', 'calmo'), blink: false, look: -0.9, lean: toca ? -14 * kf(0.05) : 0, ...SL,
      ...(anda ? { ...SR, ...passo(t, 5.5) } : toca && kf(0.05) > 0.5 ? { armR: 0.3, bendR: -0.3, armL: 0.9, bendL: -0.2 } : PALMA_E) }, L);
  } else if (t < 56.2) {
    // ——— 19 · "sem medo": close de Jesus, calmo, a mão aberta para eles ———
    L = ambiente(AMB.topo);
    const jx = SX + 1.4, jz = 1.25;
    camAt([jx - 0.2, 1.5, jz + 2.6], [jx - 0.2, 1.4, jz], 40);
    pessoa('jesus', jx, jz, { e: fala(t, 55.2, 55.95, 'falaCalmo', 'calmo'), blink: false, look: -0.7, ...SR, ...PALMA_E }, L);
  } else if (t < 58.08) {
    // ——— 20 · "e quando eles olham de novo…": Pedro de pé, João e Tiago de joelhos, olhando em volta ———
    L = ambiente(AMB.topo);
    tendas([1, 1, 1]);
    const cx = SX, cz = 1.45;
    camAt([cx, 2.6, cz + 5.5], [cx, 0.8, cz], 42);
    const olha = s => Math.sin((t - 56.4) * 3.2 + s) * ease(t, 56.4, 56.8);
    pessoa('joao', ...K.joao, { e: 'surprised', blink: false, look: olha(0), ...prostra(0, ORA) }, L);
    pessoa('tiago', ...K.tiago, { e: 'surprised', blink: false, look: olha(1.2), ...prostra(0, SOLTO) }, L);
    pessoa('pedro', ...K.pedro, { e: 'surprised', blink: false, look: olha(2.1), ...PEITO_E, ...SR }, L);
  } else if (t < 60.64) {
    // ——— 21 · "só tem Jesus, mais ninguém": o cume limpo: só Jesus, sem o brilho; as tendas vazias; os três na frente ———
    L = ambiente(AMB.topo);
    tendas([1, 1, 1]);
    camMove(t, 58.08, 60.64, [SX + 0.1, 3.6, 9.4], [SX + 0.5, 3.6, 9.2], [SX, 0.7, -0.5], [SX + 0.4, 0.7, -0.6], 46);
    pessoa('jesus', SX - 0.35, -0.6, { e: 'calmo', blink: false, look: 0, ...SR, ...PALMA_E }, L);
    pessoa('joao', ...K.joao, { e: 'surprised', blink: false, look: 0.6, ...prostra(0, SOLTO) }, L);
    pessoa('tiago', ...K.tiago, { e: 'surprised', blink: false, look: 0.3, ...prostra(0, SOLTO) }, L);
    pessoa('pedro', ...K.pedro, { e: t >= 59.36 ? 'confuso' : 'surprised', blink: false, look: t >= 59.36 ? 0.9 : -0.3, ...SOLTO }, L);
  } else if (t < 62.4) {
    // ——— 22 · "descendo do monte": a descida, fim de tarde; os quatro descem a trilha ———
    L = ambiente(AMB.topo, AMB.tarde, ease(t, 60.64, 62.4) * 0.6);
    const g = (t - 60.64) * 0.65, x0 = XD - 3.4 + g;
    const xq = x0 + 0.5; camAt([xq, yD(xq) + 2.2, 8.4], [xq, yD(xq) + 0.6, 0], 44);
    [['jesus', 1.6, 0.1], ['pedro', 0.8, 0.45], ['tiago', 0.05, 0.0], ['joao', -0.7, 0.35]].forEach(([k, dx, z], i) =>
      pessoa(k, x0 + dx, z, { e: k === 'jesus' ? 'calmo' : 'neutral', blink: B(i + 2), look: k === 'jesus' ? 0.4 : 0.7, ...SOLTO, ...passo(t, 5.5, i) }, L, yD(x0 + dx)));
  } else if (t < 64.32) {
    // ——— 23 · "Jesus ainda pede pra não contarem pra ninguém": andando, Jesus olha para trás com o dedo nos lábios ———
    L = ambiente(AMB.topo, AMB.tarde, 0.6 + 0.2 * ease(t, 62.4, 64.3));
    const g = (t - 60.64) * 0.65, x0 = XD - 3.4 + g, xc = x0 + 0.5;
    camAt([xc, yD(xc) + 1.6, 7.5], [xc, yD(xc) + 1.1, 0], 42);
    const pede = t >= 62.4;
    pessoa('jesus', x0 + 1.6, 0.1, { e: fala(t, 62.4, 64.2, 'falaCalmo', 'calmo'), blink: false, look: -0.9, ...SL, ...(t >= 62.88 ? { silencio: true } : SR), ...passo(t, 5.5) }, L, yD(x0 + 1.6));
    pessoa('pedro', x0 + 0.8, 0.45, { e: 'neutral', blink: B(3), look: 0.8, ...SOLTO, ...passo(t, 5.5, 1), aceno: t >= 63.8 ? 8 * Math.max(0, Math.sin((t - 63.8) * 8)) : 0 }, L, yD(x0 + 0.8));
    pessoa('tiago', x0 + 0.05, 0.0, { e: 'neutral', blink: B(4), look: 0.8, ...SOLTO, ...passo(t, 5.5, 2) }, L, yD(x0 + 0.05));
    pessoa('joao', x0 - 0.7, 0.35, { e: 'neutral', blink: B(5), look: 0.8, ...SOLTO, ...passo(t, 5.5, 3) }, L, yD(x0 - 0.7));
  } else if (t < 66.28) {
    // ——— 24 · "até depois da ressurreição": Jesus para e aponta para o céu, sereno; os três olham para cima ———
    L = ambiente(AMB.topo, AMB.tarde, 0.8 + 0.2 * ease(t, 64.3, 66.2));
    const xs = XD - 3.4 + (64.32 - 60.64) * 0.65, xc = xs + 0.6;
    camMove(t, 64.32, 66.28, [xc, yD(xc) + 1.6, 7.8], [xc, yD(xc) + 1.7, 8.1], [xc, yD(xc) + 1.3, 0], [xc, yD(xc) + 1.35, 0], 42);
    const aponta = t >= 64.9;
    pessoa('jesus', xs + 1.6, 0.1, { e: fala(t, 64.32, 66.1, 'falaCalmo', 'calmo'), blink: false, look: -0.6, cima: aponta ? 0.5 : 0, ...SL, ...(aponta ? { armR: 2.3, bendR: 0.05 } : SR) }, L, yD(xs + 1.6));
    for (const [k, dx, z, s] of [['pedro', 0.8, 0.45, 3], ['tiago', 0.05, 0.0, 4], ['joao', -0.7, 0.35, 5]])
      pessoa(k, xs + dx, z, { e: t >= 65.2 ? 'confuso' : 'neutral', blink: false, look: 0.6, cima: aponta ? 0.6 : 0, ...SOLTO }, L, yD(xs + dx));
  } else {
    // ——— 25 · "e imagina guardar uma cena dessas no peito sem nem entender direito": os três descendo; Pedro com a mão no peito, uma luz quente acesa dentro; no fim a câmera abre ———
    L = ambiente(AMB.tarde);
    const g = (t - 66.28) * 0.6, x0 = XD + 0.2 + g, xc = x0 + 0.45;
    const abre = ease(t, 69.4, 71.8);
    camAt([xc + 0.3 * abre, yD(xc) + lerp(1.6, 2.6, abre), lerp(7.4, 10.0, abre)], [xc + 0.6 * abre, yD(xc) + lerp(1.15, 0.6, abre), 0], 42);
    const bp = 0.6 * ease(t, 67.7, 68.6), entende = t >= 69.12;
    pessoa('jesus', x0 + 1.6, 0.1, { e: 'calmo', blink: false, look: -0.5, ...SOLTO, ...passo(t, 5) }, L, yD(x0 + 1.6));
    pessoa('pedro', x0 + 0.8, 0.45, { e: entende ? 'confuso' : 'neutral', blink: false, look: 0.6, ...SL, ...(t >= 67.4 ? PEITO : SR), brilhoPeito: bp, ...passo(t, 5, 1) }, L, yD(x0 + 0.8));
    pessoa('tiago', x0 + 0.05, 0.0, { e: entende ? 'confuso' : 'neutral', blink: B(4), look: 0.6, ...SOLTO, ...passo(t, 5, 2) }, L, yD(x0 + 0.05));
    pessoa('joao', x0 - 0.7, 0.35, { e: 'neutral', blink: B(5), look: 0.6, ...SL, ...PEITO, brilhoPeito: 0.4 * ease(t, 68.0, 68.8), ...passo(t, 5, 3) }, L, yD(x0 - 0.7));
  }

  for (const c of Object.values(cards)) if (c.m.visible) { c.m.rotation.order = 'YXZ'; c.m.rotation.set(c.tilt, yawDe(c.m), 0); }   // tilt < 0: o corpo se estende para a frente (prostrado)
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
