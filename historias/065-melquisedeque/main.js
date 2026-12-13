// 065 · Melquisedeque (Gênesis 14) — narração 062_genesis-14-melquisedeque.mp3 (66,32 s; a última palavra termina em 66,40) — estilo Cartoon 3D.
// Sem texto, letras ou números. Deus aparece SÓ como luz (coluna dourada que desce de FORA do quadro, atrás das pessoas, em rampa; nunca um disco).
// Conteúdo infantil: NADA de batalha. O resgate é só a chegada surpresa à noite: um grupo grande com tochas aparece no alto do morro e os
// inimigos (capacetes, sem armas) fogem assustados; ninguém se fere. O "318" é só um grupo grande, sem número. As tochas NÃO piscam
// (chama desenhada fixa + glow 3D de opacidade constante ATRÁS do cartão). O dízimo = um cesto e duas ovelhas de um monte bem maior, sem números.
// Base: 063-elias-baal (utilitários, pessoa/poseCartao/ik, figurantes, coluna de luz, AUDIT) + 029-abraao-isaque (Abrão, tendas, ovelhas, palmeiras).
// A AUDIT é a da 063, com regras novas: tocha que pisca, rosto atrás de objeto de cenário, objeto solto da mão, entrega que não chega
// às mãos em concha de quem recebe, e toque (mão no ombro) com o cartão de quem toca atrás do tocado.
// Lugares: o vale do Rei com Salém no morro ao fundo (x = 0) e o acampamento dos inimigos, à noite, com o morro por onde chega o grupo (x = -200).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 66.45;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
// fala: A e B SEMPRE com os mesmos olhos e sobrancelhas (falaAlegre↔alegre, falaFirme↔firme, falaCalmo↔calmo)
const fala = (t, a, b, A, B) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#f0dcc0', 70, 280);
const cam = new THREE.PerspectiveCamera(40, W / H, 0.05, 900); scene.add(cam);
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
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const esfera = (r, ws = 18, hs = 12) => new THREE.SphereGeometry(r, ws, hs);
const cil = (r0, r1, h, n = 12) => new THREE.CylinderGeometry(r0, r1, h, n);

// ——— céu (segue a câmera) ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y + 0.08,0.,1.); gl_FragColor = vec4(mix(hor, top, smoothstep(0., .35, y)),1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); ceu.renderOrder = -10; scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
const NUVENS = new THREE.Group(); scene.add(NUVENS);
for (let i = 0; i < 10; i++) {
  const g = new THREE.Group(); NUVENS.add(g); const s = 6 + rnd(i * 5) * 5;
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set((i - 4.5) * 34 + rnd(i) * 10, 44 + rnd(i * 7) * 16, -150 - rnd(i * 3) * 40);
}
// estrelas (só à noite; pontinhos, sem lua — nenhum disco no céu)
const ESTRELAS = new THREE.Group(); scene.add(ESTRELAS);
{ const m = new THREE.MeshBasicMaterial({ color: '#fff6d8', fog: false }); for (let i = 0; i < 120; i++) { const a = rnd(i * 3.1) * Math.PI * 2, e = 0.12 + rnd(i * 5.7) * 1.2, r = 520;
  const s = add(ESTRELAS, new THREE.Mesh(esfera(0.9 + rnd(i) * 1.1, 6, 4), m), Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r, 0); s.renderOrder = -9; } }

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b0a896'), toon('#a09886'), toon('#bcb4a2'), toon('#9a907c')];
const OBST = [];      // [045/048] objetos sólidos: { x, z, r } (círculo no chão) ou { m } (caixa do objeto); nenhum cartão dentro
const SOLIDOS = [];   // [065] o que pode tapar um rosto (pedras grandes, tendas, mesa, caixote): raio câmera → rosto
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0, solido = false) { OBST.push({ x, z, r: r * 1.25, o: 'rocha' }); const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; if (solido) SOLIDOS.push(m); return m; }
function arbusto(x, z, s = 1, y0 = 0) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#7a9a4a', '#6a8a3a', '#8aaa5a'][k])), x + (k - 1) * 0.22 * s, y0 + 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function oliveira(x, z, s = 1, y0 = 0) {
  OBST.push({ x, z, r: 0.24 * s, o: 'oliveira' });
  const tr = add(scene, new THREE.Mesh(cil(0.13 * s, 0.24 * s, 1.5 * s, 8), toon('#7a5a3a')), x, y0 + 0.75 * s, z, 0.025); tr.rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 1.9, 0.85], [-0.7, 1.65, 0.6], [0.72, 1.7, 0.65], [0.1, 2.4, 0.55]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon(['#8a9a6a', '#7a8c5e', '#94a476'][Math.abs(Math.round(dx * 3)) % 3])), x + dx * s, y0 + dy * s, z, 0.03).scale.set(1.25, 0.75, 1);
}
function palmeira(x, z, h, y0 = 0) {   // (da 029)
  OBST.push({ x, z, r: 0.25, o: 'palmeira' });
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function tenda(x, z, r, cor1, cor2, rot = 0, y0 = 0) {   // (da 029) tenda listrada com a porta escura
  const t = textura(cor1, g => { g.fillStyle = cor2; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 26, 512); }, 1);
  const m = add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, r * 1.45, 4), toon('#ffffff', { map: t })), x, y0 + r * 0.72, z, 0.05); m.rotation.y = Math.PI / 4 + rot;
  const porta = new THREE.Mesh(new THREE.PlaneGeometry(r * 0.55, r * 0.8), new THREE.MeshBasicMaterial({ color: '#2a1d22' }));
  porta.position.set(x + Math.sin(rot) * r * 0.74, y0 + r * 0.4, z + Math.cos(rot) * r * 0.74); porta.rotation.y = rot; porta.rotation.x = -0.32; scene.add(porta);
  OBST.push({ x, z, r: r * 0.95, o: 'tenda' }); SOLIDOS.push(m); return m;
}
function ovelha(x, z, ry = 0, s = 1) {   // (da 029)
  const o = new THREE.Group(); o.position.set(x, 0, z); o.rotation.y = ry; o.scale.setScalar(s); scene.add(o);
  const la = toon('#f6f2ea'), esc = toon('#3a3036');
  for (const [dx, dy, dz, r] of [[0, .5, 0, .26], [-.2, .52, .08, .2], [.18, .54, -.06, .2], [-.08, .66, 0, .2], [.12, .64, .08, .18], [-.26, .48, -.08, .18]]) add(o, new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), la), dx, dy, dz, 0.015);
  add(o, new THREE.Mesh(new THREE.SphereGeometry(.13, 12, 8), esc), .4, .62, 0, 0.012).scale.set(1.3, 1, .9);
  for (const s2 of [-1, 1]) add(o, new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), esc), .34, .72, s2 * .12, 0.008).scale.set(.6, 1, 1.8);
  const pernas = [[-.2, .1], [-.2, -.1], [.2, .1], [.2, -.1]].map(([dx, dz]) => add(o, new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .36, 6), esc), dx, .18, dz, 0.01));
  o.userData.pernas = pernas; return o;
}
// ovelha andando: as pernas balançam e o corpo sobe e desce um pouco (deslocamento real ≥ 0,8 m/s)
function andaOvelha(o, t, x, z, ry, anda) { o.visible = true; o.position.set(x, anda ? Math.abs(Math.sin(t * 9)) * 0.03 : 0, z); o.rotation.y = ry; o.userData.pernas.forEach((p, i) => { p.rotation.z = anda ? Math.sin(t * 9 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)) * 0.4 : 0; }); }
function tufo(x, z, cor = '#9aa850') { for (let k = 0; k < 4; k++) { const c = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.35, 4), toon(cor)), x + (k - 1.5) * 0.06, 0.15, z, 0.01); c.rotation.z = (k - 1.5) * 0.3; } }

// ——— objetos 3D: pão, jarra de vinho, cestos, baú, caixote ———
function fazPao(s = 1) { const g = new THREE.Group(); scene.add(g);
  add(g, new THREE.Mesh(esfera(0.13 * s, 20, 14), toon('#d89a4a')), 0, 0, 0, 0.018).scale.set(1.15, 0.62, 1.0);
  add(g, new THREE.Mesh(esfera(0.05 * s, 10, 8), new THREE.MeshBasicMaterial({ color: '#f6e0b0' })), -0.04 * s, 0.05 * s, 0.07 * s, 0).scale.set(1.4, 0.5, 0.6);
  return g; }
function fazJarra(s = 1) { const g = new THREE.Group(); scene.add(g);   // jarra de barro com o vinho escuro aparecendo na boca
  const prof = [[0.0, 0], [0.09, 0.0], [0.13, 0.06], [0.14, 0.13], [0.11, 0.21], [0.055, 0.26], [0.05, 0.31], [0.07, 0.34]].map(([r, y]) => new THREE.Vector2(r * s, (y - 0.17) * s));
  add(g, new THREE.Mesh(new THREE.LatheGeometry(prof, 22), toon('#b8643a', { side: THREE.DoubleSide })), 0, 0, 0, 0.016);
  add(g, new THREE.Mesh(new THREE.CircleGeometry(0.058 * s, 18).rotateX(-Math.PI / 2), toon('#6a1a3a')), 0, 0.15 * s, 0, 0);
  const asa = add(g, new THREE.Mesh(new THREE.TorusGeometry(0.06 * s, 0.014 * s, 6, 14, Math.PI), toon('#a8583a')), 0.1 * s, 0.07 * s, 0, 0.008); asa.rotation.z = -Math.PI / 2;
  add(g, new THREE.Mesh(cil(0.12 * s, 0.12 * s, 0.025 * s, 22), toon('#d89a6a')), 0, 0.0, 0, 0);   // faixa clara na barriga
  return g; }
function fazCopo(s = 1) { const g = new THREE.Group(); scene.add(g);
  add(g, new THREE.Mesh(cil(0.05 * s, 0.035 * s, 0.08 * s, 14), toon('#c8a050')), 0, 0.04 * s, 0, 0.01);
  add(g, new THREE.Mesh(new THREE.CircleGeometry(0.045 * s, 14).rotateX(-Math.PI / 2), toon('#6a1a3a')), 0, 0.081 * s, 0, 0); return g; }
function fazCesto(s = 1, conteudo = 0) { const g = new THREE.Group(); scene.add(g);   // cesto de palha com frutas e grãos por cima (conteudo 0 = romãs, 1 = trigo)
  const prof = [[0.0, 0], [0.15, 0.0], [0.2, 0.08], [0.22, 0.2], [0.23, 0.22]].map(([r, y]) => new THREE.Vector2(r * s, y * s));
  add(g, new THREE.Mesh(new THREE.LatheGeometry(prof, 20), toon('#b07838', { side: THREE.DoubleSide })), 0, 0, 0, 0.02);
  for (let i = 0; i < 3; i++) add(g, new THREE.Mesh(new THREE.TorusGeometry(0.2 * s + i * 0.008 * s, 0.008 * s, 4, 24), toon('#7a4a20')), 0, (0.06 + i * 0.06) * s, 0, 0).rotation.x = Math.PI / 2;
  if (conteudo === 0) for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, r = i ? 0.12 : 0; add(g, new THREE.Mesh(esfera(0.065 * s, 12, 8), toon(['#c8384a', '#d85a3a', '#e8a030'][i % 3])), Math.cos(a) * r * s, (0.22 + (i ? 0 : 0.05)) * s, Math.sin(a) * r * s, 0.01); }
  else add(g, new THREE.Mesh(esfera(0.2 * s, 16, 10), toon('#e8c060')), 0, 0.2 * s, 0, 0.012).scale.set(1, 0.45, 1);
  return g; }
function fazBau(s = 1) { const g = new THREE.Group(); scene.add(g);
  add(g, new THREE.Mesh(box(0.6 * s, 0.34 * s, 0.4 * s), toon('#8a5a30')), 0, 0.17 * s, 0, 0.02);
  for (const dx of [-0.2, 0.2]) add(g, new THREE.Mesh(box(0.05 * s, 0.35 * s, 0.41 * s), toon('#d8a830')), dx * s, 0.17 * s, 0, 0);
  for (let i = 0; i < 9; i++) add(g, new THREE.Mesh(cil(0.045 * s, 0.045 * s, 0.015 * s, 12), toon('#f2c840')), (rnd(i) - 0.5) * 0.42 * s, 0.36 * s + rnd(i * 3) * 0.04 * s, (rnd(i * 5) - 0.5) * 0.26 * s, 0.006);
  return g; }

// ——— VALE DO REI (x = 0): chão, a estrada, Salém no morro ao fundo, oliveiras e palmeiras ———
const SEAT = V3(0, 0, -0.55);       // a pedra onde Abrão senta (o cartão fica À FRENTE da face: z ≥ −0.55 + 0.25 + 0.15)
const MESA = V3(0.95, 0, 0.34);     // a mesa de pedra (tampo a 0,74 m), na frente de Melquisedeque
const CAIXOTE = V3(-0.66, 0, -0.08); // o caixote com o cesto do dízimo, ao lado esquerdo de Abrão
const M0 = V3(0.95, 0, -0.2);       // o lugar de Melquisedeque atrás da mesa
const ROCHAO_P = V3(2.7, 0, -2.6);  // a pedra grande de onde Melquisedeque aparece
const MAP = V3(0.95, 0, -2.3);      // onde Melquisedeque para depois de aparecer
let PEDRA_SEAT, MESA_M, CAIXOTE_M, ROCHAO;
{ add(scene, new THREE.Mesh(box(240, 0.06, 240), toon('#ffffff', { map: chaoTx('#cbbf7e', 60) })), 0, -0.03, -40, 0);
  // a estrada (faixa clara que serpenteia até Salém)
  for (let i = 0; i < 46; i++) { const z = 9 - i * 1.6, x = -0.3 + Math.sin(i * 0.18) * 1.2 - Math.max(0, i - 12) * 0.42;
    const s = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.75).rotateX(-Math.PI / 2), toon('#e2d2a0')), x, 0.006 + i * 0.0001, z, 0); s.rotation.y = 0.18 * Math.cos(i * 0.18) + (i > 12 ? 0.35 : 0); }
  // Salém: um morro com a muralha clara, torres, casas e o portão
  const SX = -17, SZ = -64;
  const mm = add(scene, new THREE.Mesh(new THREE.SphereGeometry(16, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), toon('#a8ac70')), SX, 0, SZ, 0); mm.scale.y = 0.45;
  const muro = toon('#efe0b8'), muro2 = toon('#d8c498');
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, r = 6; const b = add(scene, new THREE.Mesh(box(1.95, 2.4, 0.7), i % 2 ? muro : muro2), SX + Math.cos(a) * r, 7.0 + 1.2, SZ + Math.sin(a) * r, 0.05); b.rotation.y = -a + Math.PI / 2;
    if (i % 2 === 0) { const ad = add(scene, new THREE.Mesh(box(0.6, 0.55, 0.72), muro), SX + Math.cos(a) * r, 9.65, SZ + Math.sin(a) * r, 0.04); ad.rotation.y = -a + Math.PI / 2; } }
  for (const a of [0.6, 1.95, 3.3, 4.7]) { add(scene, new THREE.Mesh(cil(1.0, 1.1, 4.2, 12), toon('#f2e4c0')), SX + Math.cos(a) * 6, 7.0 + 2.1, SZ + Math.sin(a) * 6, 0.05); add(scene, new THREE.Mesh(new THREE.ConeGeometry(1.25, 1.4, 12), toon('#c8683a')), SX + Math.cos(a) * 6, 7.0 + 4.9, SZ + Math.sin(a) * 6, 0.05); }
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(box(1.6 + rnd(i) * 1.2, 1.6 + rnd(i * 2) * 1.6, 1.8), toon(['#f2e6c8', '#e8d4a8', '#f6ecd4'][i % 3])), SX + (rnd(i * 3) - 0.5) * 7, 7.0 + 1.2, SZ + (rnd(i * 7) - 0.5) * 7, 0.05);
  add(scene, new THREE.Mesh(box(1.4, 1.8, 0.2), toon('#5a3a28')), SX + Math.cos(1.25) * 6.05, 7.0 + 0.9, SZ + Math.sin(1.25) * 6.05 + 0.36, 0.03);
  // morros ao fundo
  for (const [x, z, r, h, c] of [[-70, -150, 40, 16, '#a8ac7a'], [50, -170, 50, 20, '#b0ac80'], [120, -120, 30, 12, '#b4a878'], [-130, -110, 34, 12, '#a8a474'], [20, -95, 22, 7, '#b8b07c']]) { const m = add(scene, new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon(c)), x, 0, z, 0); m.scale.y = h / r; }
  for (const [x, z, s] of [[-6.5, -8, 1.1], [7.5, -9, 1.0], [-10, -3, 0.9], [9.5, 0.5, 1.0], [-4.2, -16, 1.0], [5, -18, 1.1]]) oliveira(x, z, s);
  for (const [x, z, h] of [[-8.5, -6, 4.6], [10.5, -5, 4.4], [-13, -12, 5]]) palmeira(x, z, h);
  for (const [x, z, s] of [[-3.4, 2.4, 0.6], [4.4, 2.0, 0.55], [-5.2, -1.2, 0.7], [5.6, -3.2, 0.6]]) arbusto(x, z, s);
  for (let i = 0; i < 30; i++) { const x = (rnd(i * 4 + 1) - 0.5) * 18, z = 3 - rnd(i * 6 + 2) * 14; if (Math.abs(x) < 3.2 && z > -3) continue; tufo(x, z); }
  // a pedra de sentar, a mesa de pedra, o caixote do cesto, a pedra grande
  PEDRA_SEAT = null;   // [rev v66 · 2] sem pedra de sentar: Abrão fica EM PÉ (o assento quase escondido lia como baixinho e cortava a túnica de quem estava atrás)
  MESA_M = add(scene, new THREE.Mesh(cil(0.3, 0.34, 0.72, 16), toon('#a8a08c')), MESA.x, 0.36, MESA.z, 0.03); OBST.push({ m: MESA_M, o: 'mesa de pedra' }); SOLIDOS.push(MESA_M);
  add(scene, new THREE.Mesh(cil(0.36, 0.36, 0.06, 18), toon('#bcb4a0')), MESA.x, 0.75, MESA.z, 0.025);
  CAIXOTE_M = add(scene, new THREE.Mesh(box(0.48, 0.56, 0.44), toon('#9a6a3a')), CAIXOTE.x, 0.28, CAIXOTE.z, 0.025); OBST.push({ m: CAIXOTE_M, o: 'caixote' }); SOLIDOS.push(CAIXOTE_M);
  for (const dy of [0.12, 0.44]) add(scene, new THREE.Mesh(box(0.5, 0.05, 0.46), toon('#7a4a24')), CAIXOTE.x, dy, CAIXOTE.z, 0);
  ROCHAO = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(1.5, 0), pedraMat[1]), ROCHAO_P.x, 0.85, ROCHAO_P.z, 0.035); ROCHAO.scale.set(1.0, 1.05, 0.8); ROCHAO.rotation.y = 0.4;
  OBST.push({ x: ROCHAO_P.x, z: ROCHAO_P.z, r: 1.05, o: 'pedra grande' }); SOLIDOS.push(ROCHAO);
  rocha(ROCHAO_P.x + 1.6, ROCHAO_P.z - 0.2, 0.6, 3, 0.8, 0, true);
}
// o monte de despojos (o "troféu"): cestos, jarras, baú com moedas lisas, ovelhas — o dízimo sai DAQUI (uma parte só)
const DESP = []; const OVELHAS = [];
{ const P = [[-1.55, -1.0], [-2.05, -0.75], [-1.8, -1.45], [-2.45, -1.25], [-1.25, -1.6], [-2.6, -0.5]];
  P.forEach(([x, z], i) => { const c = fazCesto(1, i % 2); c.position.set(x, 0, z); c.rotation.y = i; DESP.push(c); });
  const b = fazBau(1.1); b.position.set(-1.95, 0, -2.05); b.rotation.y = 0.3; DESP.push(b); OBST.push({ x: -1.95, z: -2.05, r: 0.35, o: 'baú' });
  for (const [x, z] of [[-2.75, -1.9], [-1.15, -2.3]]) { const j = fazJarra(1.5); j.position.set(x, 0.25, z); DESP.push(j); }
  for (const [x, z, r] of [[-3.4, -2.6, 0.4], [-4.1, -2.2, 2.8], [-3.7, -3.3, 0.1], [-4.6, -3.0, 2.5], [-3.0, -3.6, -0.3], [-4.9, -1.9, 0.6]]) { OVELHAS.push(ovelha(x, z, r, 0.85)); OBST.push({ x, z, r: 0.35, o: 'ovelha' }); }
  DESP.forEach(d => OBST.push({ x: d.position.x, z: d.position.z, r: 0.2, o: 'despojo' }));
}
const OV_DIZ = [ovelha(0, 0, 0, 0.85), ovelha(0, 0, 0, 0.8)];   // as duas ovelhas do dízimo (andam na entrega)
const CESTO_D = fazCesto(1.3, 0);   // o cesto do dízimo (no caixote até Abrão pegar)
const PAO = fazPao(1.0), JARRA = fazJarra(1.0), COPO = fazCopo(1.2), COPO2 = fazCopo(1.2);

// ——— ACAMPAMENTO DOS INIMIGOS, À NOITE (x = -200): o morro (crista em z = −8) por onde chega o grupo; as tendas escuras ———
const NX = -200;
let CHAO_N = null;
const morroH = z => 1.6 * Math.exp(-(((z + 8) / 2.4) ** 2));   // altura do chão no morro (só depende de z)
{ const g = new THREE.PlaneGeometry(80, 30, 1, 90); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const z = p.getZ(i) - 8; p.setY(i, morroH(z)); } g.computeVertexNormals();
  const txN = textura('#8a7a56', gg => { const P = ['#5a4c34', '#a8966a', '#6a5c40', '#c0ac80', '#4a5a34'];   // [rev v66 · 7] chão da noite com textura forte (pedrinhas, tufos)
    for (let i = 0; i < 1500; i++) { gg.fillStyle = P[i % 5]; gg.globalAlpha = 0.45 + rnd(i * 9) * 0.4; gg.beginPath(); gg.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i * 3) * 12, 2 + rnd(i * 5) * 7, rnd(i) * 3, 0, 7); gg.fill(); }
    gg.globalAlpha = 1; gg.strokeStyle = '#4a5a30'; gg.lineWidth = 2; for (let i = 0; i < 260; i++) { const x = rnd(i * 17) * 512, y = rnd(i * 19) * 512; gg.beginPath(); gg.moveTo(x, y); gg.lineTo(x + 3, y - 9); gg.moveTo(x + 4, y); gg.lineTo(x + 9, y - 7); gg.stroke(); } }, 18);
  CHAO_N = add(scene, new THREE.Mesh(g, toon('#ffffff', { map: txN })), NX, 0, -8, 0);   // o plano vai de z = −23 a 7 (altura = morroH(z))
  add(scene, new THREE.Mesh(box(120, 0.06, 80), toon('#ffffff', { map: txN })), NX, -0.04, -30, 0);
  tenda(NX - 6.2, -2.4, 1.6, '#c8b090', '#7a2a2a', 0.2); tenda(NX + 4.3, -2.6, 1.7, '#c0a888', '#5a2a4a', -0.3); tenda(NX + 7.0, -4.2, 1.5, '#c8b090', '#7a3a2a', 0);   // [v2] fora do eixo da chegada (03): nada grande e cortado no primeiro plano
  for (const [x, z, h] of [[NX - 7, -4, 4.4], [NX + 8, -5, 4.8]]) palmeira(x, z, h);
  for (const [x, z, s] of [[NX - 5, 1.5, 0.6], [NX + 6, 1.0, 0.6]]) arbusto(x, z, s);
  // a fogueira apagada do acampamento (só lenha, sem fogo)
  for (let i = 0; i < 4; i++) { const m = add(scene, new THREE.Mesh(cil(0.05, 0.05, 0.6, 7), toon('#5a3a22')), NX + 1.2, 0.06, -1.0, 0.012); m.rotation.set(Math.PI / 2, i * 0.8, 0); }
}

// ——— luz de Deus: coluna dourada que desce de FORA do quadro, atrás das pessoas (nunca um disco, regra 28) ———
const colunaCv = (() => { const c = canvas(256, 1024), g = c.getContext('2d');
  const lin = (c0, c1) => { const gr = g.createLinearGradient(0, 0, 256, 0); gr.addColorStop(0, c0); gr.addColorStop(0.5, c1); gr.addColorStop(1, c0); return gr; };
  g.fillStyle = lin('rgba(255,170,30,0)', 'rgba(255,176,36,.92)'); g.fillRect(0, 0, 256, 1024);
  g.fillStyle = lin('rgba(255,210,80,0)', 'rgba(255,214,90,.97)'); g.fillRect(64, 0, 128, 1024);
  const fade = g.createLinearGradient(0, 0, 0, 1024); fade.addColorStop(0, 'rgba(0,0,0,0)'); fade.addColorStop(0.85, 'rgba(0,0,0,0)'); fade.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = fade; g.fillRect(0, 0, 256, 1024);
  return c; })();
const colGeo = new THREE.PlaneGeometry(1, 1); colGeo.translate(0, 0.5, 0);
// [rev v66 · 1/8] coluna em shader: DOURADO SATURADO (o miolo quase opaco), a base encosta no chão; o degradê de canvas saía 50% transparente e cinza sobre o céu azul
const colMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
  uniforms: { opacity: { value: 0 }, cor: { value: new THREE.Color('#ffc434') }, miolo: { value: new THREE.Color('#ffe88a') }, color: { value: new THREE.Color('#ffffff') } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform float opacity; uniform vec3 cor, miolo, color; varying vec2 vUv; void main(){ float x = abs(vUv.x*2.-1.); float a = (1.-smoothstep(0.55,1.,x))*0.96; float m = 1.-smoothstep(0.15,0.6,x);
    gl_FragColor = vec4(mix(cor, miolo, m)*color, a*opacity); }` });
Object.defineProperty(colMat, 'opacity', { get() { return this.uniforms.opacity.value; }, set(v) { if (this.uniforms) this.uniforms.opacity.value = v; } });
colMat.color = colMat.uniforms.color.value;
const COLUNA = new THREE.Mesh(colGeo, colMat); COLUNA.renderOrder = -1;   // [rev v66] desenhada ANTES dos cartões (atrás deles): a borda quase transparente do cartão não esconde mais a coluna
 scene.add(COLUNA);
const LUZCHAO = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 150))); LUZCHAO.rotation.x = -Math.PI / 2; scene.add(LUZCHAO);
const LUZ_B = [-0.25, -0.75];   // [rev v66 · 1] a coluna da bênção (planos 18 e 24): atrás de Abrão, no eixo da câmera baixa de 3/4
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
// a coluna fica em (x, z), ATRÁS das pessoas; a base desce de "alto" até y0 em rampa (desce 0..1), opacidade op 0..1
function luzDeus(x, z, op, desce = 1, larg = 1.6, y0 = 0, poca = null) {   // [v2] poca = [x, z] da poça no chão (encostada em quem recebe, regra 61)
  const alto = 30, base = lerp(alto, y0, desce);
  COLUNA.visible = op > 0.01; COLUNA.position.set(x, base, z); COLUNA.scale.set(larg, alto + 10 - base, 1); COLUNA.rotation.set(0, yawDe(COLUNA), 0); COLUNA.material.opacity = 1.0 * op;
  LUZCHAO.visible = op > 0.01 && desce > 0.9; LUZCHAO.position.set(poca ? poca[0] : x, 0.02, poca ? poca[1] : z); LUZCHAO.scale.set(2.6, 2.0, 1); LUZCHAO.material.opacity = 0.45 * op;
}
const GLOWS = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); scene.add(m); return m; });
let _gi = 0;
const cam_q = () => cam.quaternion;
function glow(x, y, z, s, o, sy) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return null; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam_q()); m.scale.set(s, sy ?? s, 1); m.material.opacity = o; m.userData = {}; return m; }
// brilho das tochas: um glow 3D por tocha, ATRÁS do cartão, opacidade e tamanho FIXOS (as tochas não piscam)
const TOCHA_OP = 0.42, TOCHA_S = 0.95;
const TGLOW = Array.from({ length: 44 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 170, 70))); scene.add(m); return m; });
let _ti = 0;
function tochaGlow(P) { const m = TGLOW[_ti++]; if (!m) return; const d = P.clone().sub(cam.position).normalize(); m.visible = true; m.position.copy(P).addScaledVector(d, 0.08); m.quaternion.copy(cam.quaternion); m.scale.setScalar(TOCHA_S); m.material.opacity = TOCHA_OP; }
// [rev v66 · 7] poças de luz das tochas no chão (aditivas, FIXAS: não piscam)
const POCAS = Array.from({ length: 30 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 170, 70))); m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m; });
let _pi = 0;
function pocaTocha(x, z, y = 0) { const m = POCAS[_pi++]; if (!m) return; m.visible = true; m.position.set(x, y + 0.04, z); m.scale.set(3.0, 2.3, 1); m.material.opacity = 0.6; }
// [rev v66 · 7] uma tenda PEQUENA e inteira no primeiro plano da chegada (03), à esquerda, longe do caminho de Abrão
const TENDA_N = new THREE.Group(); scene.add(TENDA_N); TENDA_N.visible = false;
{ const r = 0.42, tx = textura('#c8b090', g => { g.fillStyle = '#7a2a2a'; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 26, 512); }, 1);
  const m = add(TENDA_N, new THREE.Mesh(new THREE.ConeGeometry(r, r * 1.45, 4), toon('#ffffff', { map: tx })), 0, r * 0.72, 0, 0.03); m.rotation.y = Math.PI / 4;
  const pt = new THREE.Mesh(new THREE.PlaneGeometry(r * 0.55, r * 0.8), new THREE.MeshBasicMaterial({ color: '#2a1d22' })); pt.position.set(0, r * 0.4, r * 0.74); pt.rotation.x = -0.32; TENDA_N.add(pt); }
function tendaNoite(on) { TENDA_N.visible = on; TENDA_N.position.set(NX - 1.85, 0, -1.2); TENDA_N.rotation.y = 0.3; }
const EFEITOS = [COLUNA, LUZCHAO, ...GLOWS, ...TGLOW, ...POCAS];

// ——— personagens ———
const ELENCO = {
  abrao: { pele: '#d9a47a', manto: '#5e7fa8', barra: '#e8c060', faixa: '#c87a3a', cabelo: '#e6e2da', estilo: 'longo', barba: '#efece6' },   // (da 029)
  lo: { pele: '#e2b98f', manto: '#a8583a', barra: '#f2e6c8', faixa: '#5a3a28', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  melq: { pele: '#c99a72', manto: '#f4efe2', barra: '#d8a830', faixa: '#7a3a8a', cabelo: '#d6d0c6', estilo: 'longo', barba: '#e6e0d6', coroa: '#f2c230', colar: '#e8c040' },
  rei: { pele: '#e2b98f', manto: '#6a3a5a', barra: '#c8a040', faixa: '#c8a040', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', coroa: '#c8a030' },
};
const HD = { abrao: 2.3, lo: 1.8, melq: 2.3, rei: 1.6 };
const ESC = { melq: 1.05 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.2, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const _pose = {};
const _maos = {};   // onde estão as mãos de cada um (mundo), para a AUDIT
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
const poseDe = p => ({ aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, ch: 0, e: p.e, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0, concha: p.concha });
// prepara(k, …): posiciona o cartão e a pose (sentado, lean, bob) ANTES de calcular alvos de mão no cartão (uvNoCartao)
function prepara(k, x, z, p = {}, y = 0) { poe(k, x, z, y); _pose[k] = poseDe(p); }
function pessoa(k, x, z, p, luzc, y = 0) {
  if (p.blink && semPiscar(_t)) p = { ...p, blink: false };   // [regra 66] nunca piscar a ±0,3 s de uma palavra-chave
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = poseDe(p);
  _pose[k].arms = { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 }; _pose[k].blink = !!p.blink; _pose[k].palmas = p.palmas; _pose[k].nao = !!p.nao;
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 }, sd).mao; return poseCartao(k, u, v); });
}
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
// [lição 051] o ponto REAL da pose (ajoelhado, sentado, bob e a rotação do lean, pivô no pé (300, 975)); todo efeito de rosto usa rostoCartao
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
  return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
const rostoCartao = (k, du = 0, dv = 0) => poseCartao(k, 300 + du, 292 + dv);
const topoCartao = k => poseCartao(k, 300, 150);
const passo = (t, f = 7, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// ik com o cotovelo ABAIXO (das duas soluções, a de cotovelo mais baixo) — regra 3
function ikBaixo(side, u, v) {
  const sx = OMBRO[side], sy = 455, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, ey = Math.cos(a1); if (!best || ey > best.ey) best = { ey, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// [regra 5/48 · v2] ik com o RAMO escolhido (s = ±1) e o ramo de uma pose parada
function ikRamo(side, u, v, s) { const sx = OMBRO[side], dx = u - sx, dv = v - 455, d = Math.min(Math.hypot(dx, dv), 240), phi = Math.atan2(dx, dv), al = Math.acos(d / 240), a1 = phi + s * al, a2 = phi - s * al;
  return side < 0 ? { armL: a1 * side, bendL: (a2 - a1) * side } : { armR: a1 * side, bendR: (a2 - a1) * side }; }
const _cheia = P => ({ armL: P.armL ?? 0.2, bendL: P.bendL ?? 0.12, armR: P.armR ?? 0.2, bendR: P.bendR ?? 0.12 });
function ramoDe(P, side) { P = _cheia(P); const [u, v] = bracoPos(P, side).mao, nA = side < 0 ? 'armL' : 'armR', nB = side < 0 ? 'bendL' : 'bendR';
  return [1, -1].map(s => [s, ikRamo(side, u, v, s)]).sort((x, y) => (Math.abs(x[1][nA] - P[nA]) + Math.abs(x[1][nB] - P[nB])) - (Math.abs(y[1][nA] - P[nA]) + Math.abs(y[1][nB] - P[nB])))[0][0]; }
// [regra 5 · v2] misturaPose interpola o ALVO da mão (linha reta), com o ramo do cotovelo FIXO; se os ramos de A e B diferem, a mão passa pelo braço
//   esticado (onde os dois ramos coincidem) e o cotovelo nunca troca de lado num quadro (regra 48)
const misturaPose = (A, B, k) => { k = clamp(k); const o = {}, pa = _cheia(A), pb = _cheia(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR', a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao;
    if (k <= 0 || Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; } if (k >= 1) { o[nA] = pb[nA]; o[nB] = pb[nB]; continue; }
    const sa = ramoDe(pa, sd), sb = ramoDe(pb, sd);
    if (sa === sb) Object.assign(o, ikRamo(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k), sa));
    else { const sx = OMBRO[sd], ma = Math.atan2(a[0] - sx, a[1] - 455), mb = Math.atan2(b[0] - sx, b[1] - 455), m = (ma + mb) / 2, Wp = [sx + 239 * Math.sin(m), 455 + 239 * Math.cos(m)];
      Object.assign(o, k < 0.5 ? ikRamo(sd, lerp(a[0], Wp[0], k * 2), lerp(a[1], Wp[1], k * 2), sa) : ikRamo(sd, lerp(Wp[0], b[0], k * 2 - 1), lerp(Wp[1], b[1], k * 2 - 1), sb)); } }
  const P = k > 0.5 ? B : A; for (const f of ['palmas', 'dedo', 'dedoE', 'concha', 'nao']) if (P[f]) o[f] = P[f]; return o; };
function bracoPos(p, side, desc = 0) { const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
  const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120; return { sh: [sx, 455 + desc], cot: [ex, ey + desc], mao: [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120 + desc] }; }
function desgira(k, u, v) { const a = -((_pose[k] || {}).lean || 0) * Math.PI / 180, du = u - 300, dv = v - 975; return [300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)]; }
// o ponto visto pela câmera, levado para o plano do cartão de k (raio câmera→ponto ∩ plano do cartão)
function noPlano(k, P) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), d = P.clone().sub(cam.position), s = m.position.clone().sub(cam.position).dot(n) / d.dot(n); return cam.position.clone().addScaledVector(d, s); }
// alvo no cartão já descontando sentado/ajoelhado/bob (o ik trabalha no cartão "em pé")
const uvNoCartao = (k, Wp) => { const [u, v] = paraCartao(k, noPlano(k, Wp)); const [u2, v2] = desgira(k, u, v), po = _pose[k] || {}; return [u2, v2 - 150 * (po.aj ? 0 : po.sd || 0) - 210 * (po.aj || 0) - (po.bob || 0) * 1000]; };
const B = (t, s) => blinkAt(t, s);
// [regra 66] palavras-chave (verbo, chegada de objeto, reação): ninguém pisca a ±0,3 s delas (o pessoa() tira a piscada; a AUDIT confere)
const KEYS = [2.56, 3.12, 4.88, 6.08, 6.56, 10.16, 12.48, 12.96, 14.12, 15.04, 15.84, 17.44, 18.16, 18.64, 20.40, 21.28, 22.56, 25.44, 26.72, 28.04, 28.60,
  30.64, 31.76, 33.04, 34.13, 35.48, 38.36, 39.20, 40.40, 41.60, 42.08, 43.68, 44.48, 45.32, 45.84, 48.40, 51.92, 53.16, 53.68, 54.24, 54.80, 57.36, 58.28, 59.12, 61.80, 64.40, 65.76];
const semPiscar = t => KEYS.some(w => Math.abs(t - w) < 0.3);
// objeto na mão: o objeto vai para onde a MÃO está de fato (média das mãos usadas), um pouco à frente do cartão (para a câmera)
const _naMao = [];
function naMao(obj, k, lados, dy = 0, frente = 0.06, nome = 'objeto') {
  const hs = lados.map(s => _maos[k][s < 0 ? 0 : 1]), P = hs.reduce((a, h) => a.add(h), V3(0, 0, 0)).multiplyScalar(1 / hs.length);
  const d = cam.position.clone().sub(P).setY(0).normalize(); obj.visible = true; obj.position.copy(P).addScaledVector(d, frente); obj.position.y += dy; _naMao.push([nome, obj, k, lados, dy, frente]); return obj; }

// ——— figurantes (os homens de Abrão, os soldados que fogem) ———
const FIGQ = 0.5;
const FIG = Array.from({ length: 64 }, () => { const c = canvas(800 * FIGQ, 1000 * FIGQ), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return { m, g: c.getContext('2d'), tx, key: '' }; });
let _fi = 0;
const r2 = o => JSON.stringify(o, (k, v) => typeof v === 'number' ? Math.round(v * 100) / 100 : v);
function fig(D, p, x, z, luzc, y = 0, s = 1) { const f = FIG[_fi++]; if (!f) return null; f.m.visible = true; f.m.position.set(x, y, z); f.m.scale.setScalar(s); f.m.material.color.set(luzc); f.m.rotation.set(0, yawDe(f.m), 0);
  const k = D.id + r2(p); if (k !== f.key) { f.key = k; f.g.setTransform(1, 0, 0, 1, 0, 0); f.g.clearRect(0, 0, 800 * FIGQ, 1000 * FIGQ); f.g.scale(FIGQ, FIGQ); f.g.translate(100, 0); drawRobed(f.g, p, D); f.tx.needsUpdate = true; }
  return f; }
const figPonto = (f, u, v) => { const m = f.m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); };
const PELES = ['#d9a87e', '#c99a72', '#b98a62', '#e2b98f', '#a87850'];
const CAB = ['#2a1d16', '#3a2418', '#1e1612', '#6b4a30', '#4a3020'];
const ROUPAS = ['#5e7fa8', '#7a8a4a', '#8a6a5a', '#6a8a7a', '#a87a3a', '#4a7a6a', '#9a5a4a', '#5a6a9a'];
const HOMENS_D = Array.from({ length: 10 }, (_, i) => ({ id: 'h' + i, pele: PELES[i % 5], manto: ROUPAS[i % 8], barra: i % 2 ? '#e6d3b0' : null, faixa: ['#4a3020', '#c87a3a', '#3a3040'][i % 3], cabelo: CAB[(i + 1) % 5], estilo: 'curto', barba: i % 3 !== 2 ? CAB[i % 5] : null, turbante: ['#e8dcc0', '#d8c8a0', '#efe2c4'][i % 3], turbante2: ['#a8583a', '#5a6a9a', '#6a8a4a'][i % 3] }));
const INIM_D = Array.from({ length: 6 }, (_, i) => ({ id: 'i' + i, pele: PELES[(i + 2) % 5], manto: ['#7a3a3a', '#6a4a2a', '#5a3a4a'][i % 3], barra: '#3a2a2a', faixa: '#2a1a1a', cabelo: CAB[i % 5], estilo: 'curto', barba: i % 2 ? CAB[(i + 2) % 5] : null, capacete: ['#9a8a6a', '#8a7a5a'][i % 2], penacho: '#7a2a2a' }));
const TOCHA_E = { ...ik(-1, 120, 500), tochaL: true, tochaSemBrilho: true };   // tocha erguida ao lado, longe do rosto
// figurante com tocha: desenha e põe o brilho 3D atrás da chama
function figTocha(D, p, x, z, luzc, y = 0, s = 1) { const f = fig(D, { ...p, ...TOCHA_E }, x, z, luzc, y, s); if (f) { tochaGlow(figPonto(f, 120, 500 - 115)); if (_fi % 2) pocaTocha(x, z + 0.25, y); } return f; }
const HOMENS_POS = Array.from({ length: 34 }, (_, i) => [(i % 9 - 4) * 0.78 + (rnd(i * 2) - 0.5) * 0.3 + (Math.floor(i / 9) % 2) * 0.39, Math.floor(i / 9) * 0.95 + rnd(i * 4) * 0.3]);

// ——— poses ———
const SOLTO = { armL: 0.2, bendL: 0.12, armR: 0.2, bendR: 0.12 };
const NAO = { ...ik(-1, 236, 545), ...ik(1, 364, 545), palmas: true, nao: true };       // palmas à frente do peito ("não")
const LOUVA = { ...ik(-1, 40, 280), ...ik(1, 560, 280) };                    // braços erguidos (mãos longe da cabeça)
const ORA = { ...ikRamo(-1, 290, 508, -1), ...ikRamo(1, 310, 508, 1) };   // [v2 · regra 77] cotovelos para fora: os antebraços nunca em X                     // mãos postas no peito
const PEITO = { armL: 0.2, bendL: 0.12, ...ik(1, 332, 508) };                // mão direita no peito (v ≈ 505)
const PEITO2 = { ...ik(-1, 272, 512), ...ik(1, 332, 500) };                  // as duas mãos no peito
const SEGURA = { ...ikRamo(-1, 150, 640, -1), ...ikRamo(1, 450, 640, 1) };   // [rev v66 · 4] segura o pão (esq.) e a jarra (dir.) com o cotovelo baixo: o antebraço chega ao objeto                  // segura pão (esq.) e jarra (dir.) na frente do corpo
const OFERTA = { ...ikRamo(-1, 110, 345, ramoDe(SEGURA, -1)), ...ikRamo(1, 490, 345, ramoDe(SEGURA, 1)) };   // [v2] o mesmo ramo do SEGURA (o cotovelo não vira no caminho)                  // ergue pão e jarra para o alto, dos lados (longe do rosto)
const CONCHA = { ...ikRamo(-1, 248, 515, -1), ...ikRamo(1, 352, 515, 1), concha: true };   // [rev v66b · regras 4/82] mãos em concha à frente do PEITO (em pé, o "colo" caía na cintura)   // mãos em concha, viradas para cima, na frente do corpo
const ALEGRIA = { ...ik(-1, 60, 300), ...ik(1, 540, 300) };                  // "vitória": braços para o alto
const MUQUE = { armL: 0.2, bendL: 0.12, ...ik(1, 520, 360) };                // "força": braço dobrado erguido de lado
const APONTA_CEU = [548, 205];
const APONTA = { armL: 0.2, bendL: 0.12, ...ik(1, 548, 205), dedo: true };          // apontando o céu (fim do plano 19)
const MAOS_PEITO = { ...ik(-1, 262, 520), ...ik(1, 338, 520) };                    // as duas mãos juntas no peito (alívio, respeito)
const MAO_E = bracoPos(SOLTO, -1).mao, MAO_D = bracoPos(SOLTO, 1).mao;
const alvo = (side, A, Bv, k) => { const s = ramoDe(ik(side, Bv[0], Bv[1]), side); return ikRamo(side, lerp(A[0], Bv[0], k), lerp(A[1], Bv[1], k), s); };   // [v2] ramo FIXO (o do destino)
// [v2] troca de expressão DENTRO do plano (regra 81): A antes de t0, B depois (fora de ±0,3 s das palavras-chave, sem V fechado — regra 72)
const troca = (t, t0, A, Bx) => t < t0 ? A : Bx;
// [v2 · regras 6/7] câmera que ENQUADRA uma lista de pontos: mira no centro da caixa e recua na direção dir até todos caberem (|x| ≤ mx, |y| ≤ my em NDC)
const _fit = {};
function fitCam(pts, dir, fov = 40, mx = 0.86, my = 0.9, dy = 0) { const key = pts.map(p => p.toArray().map(v => v.toFixed(3)).join(',')).join(';') + dir.toArray().join(',') + fov + mx + my + dy;
  if (_fit[key]) return _fit[key]; const c = new THREE.Box3().setFromPoints(pts).getCenter(new THREE.Vector3()); c.y += dy; const d0 = dir.clone().normalize();
  let r = null; for (let d = 0.6; d < 80; d += 0.02) { camAt(c.clone().addScaledVector(d0, d).toArray(), c.toArray(), fov);
    if (pts.every(P => { const q = proj(P.x, P.y, P.z); return q[2] < 1 && Math.abs(q[0]) <= mx && Math.abs(q[1]) <= my; })) { r = [cam.position.toArray(), c.toArray()]; break; } }
  return (_fit[key] = r); }
// os pontos do corpo de quem está em (x, z): largura do desenho ±0,48 m (perpendicular à câmera), do chão ao alto da cabeça
const corpo = (x, z, dir, alto = 1.9, larg = 0.5, y0 = 0) => { const n = V3(dir.z, 0, -dir.x).normalize(); return [-1, 1].flatMap(s => [y0, alto].map(y => V3(x + s * larg * n.x, y, z + s * larg * n.z))); };
const DIR = (x, y, z) => V3(x, y, z).normalize();
function camFit(t, a, b, pts0, pts1, dir0, dir1, fov = 40, mx, my, dy) { const A = fitCam(pts0, dir0, fov, mx, my, dy), Bc = fitCam(pts1 || pts0, dir1 || dir0, fov, mx, my, dy); camMove(t, a, b, A[0], Bc[0], A[1], Bc[1], fov); }

// ——— câmera e luz ———
let _alvo = V3(0, 0, 0);
function camAt(p, l, fov = 40) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 40, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
const AMB = {
  dia: { top: '#3a86e0', hor: '#a8d0f2', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#e8e0cc', noite: false },
  cedo: { top: '#3a86e0', hor: '#d8ecf4', hs: '#fff0e0', hg: '#8a7458', hi: 2.15, kc: '#ffd8b0', ki: 1.8, luz: '#fff2e6', fog: '#f0d4b0', noite: false },
  tarde: { top: '#3a86e0', hor: '#e0f0f0', hs: '#fff0da', hg: '#8a7458', hi: 2.2, kc: '#ffe2b8', ki: 1.9, luz: '#fff2e0', fog: '#f0dcbc', noite: false },
  tarde2: { top: '#6a5ac8', hor: '#ffc080', hs: '#ffe8cc', hg: '#8a6a50', hi: 2.15, kc: '#ffd098', ki: 1.85, luz: '#ffeedc', fog: '#f4d0a4', noite: false },
  por: { top: '#6a4ab8', hor: '#ff9860', hs: '#ffdcbc', hg: '#7a5a48', hi: 2.0, kc: '#ffb878', ki: 1.7, luz: '#ffe4cc', fog: '#f0b890', noite: false },
  noite: { top: '#3448a8', hor: '#6a80c8', hs: '#8a9ad8', hg: '#2a2a40', hi: 1.15, kc: '#a8b4f0', ki: 0.75, luz: '#9aa6dc', fog: '#2a3466', noite: true },
};
let _ambNoite = false;
// [rev v66b · 3] mistura de dois ambientes (crepúsculo): cores e intensidades interpoladas; sem estrelas, com nuvens
const CREP_02 = 0.95, CREP_06 = 0.3;
const ambMix = (a, b, k) => { const o = { noite: false }; for (const n of Object.keys(a)) if (n !== 'noite') o[n] = typeof a[n] === 'number' ? lerp(a[n], b[n], k) : mixc(a[n], b[n], k); return o; };
function ambiente(a) { _ambNoite = !!a.noite;
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki; scene.fog.color.set(a.fog);
  scene.fog.near = a.noite ? 25 : 70; scene.fog.far = a.noite ? 140 : 280; ESTRELAS.visible = a.noite; NUVENS.visible = !a.noite;
  return a.luz;
}
const QUENTE = L => mixc(L, '#ffc890', 0.45);   // luz da tocha em quem a segura (fixa, não pisca)

// ——— frases e quem cada uma cita ([052] quem a frase cita entra no _foco) ———
const CITA = [
  [1.12, 3.1, ['abrao']],          // "abrão tinha acabado de voltar"
  [4.88, 6.05, ['rei']],           // "venceu uns reis"
  [6.56, 7.2, ['lo']],             // "resgatou ló"
  [12.96, 14.05, ['melq']],        // "aparece melquisedeque"
  [14.05, 17.05, ['melq']],        // "rei de salém e sacerdote do deus altíssimo"
  [28.04, 30.25, ['melq', 'abrao']], // "ele abençoa abrão"
  [35.12, 38.0, ['abrao']],        // "abrão escuta aquilo"
  [43.36, 45.2, ['abrao']],        // "aí abrão pega tudo"
  [45.32, 47.4, ['abrao', 'melq']], // "entrega o dízimo pro melquisedeque"
];

// ——— conferência (AUDIT copiada de 063-elias-baal) ———
// + [065] tocha que pisca (opacidade/tamanho do glow muda dentro do plano) · rosto de um nomeado atrás de objeto de cenário (raio câmera→rosto)
//   · objeto solto da mão (_naMao) · entrega que não chega às mãos EM CONCHA de quem recebe (_entrega) · toque com o cartão de quem toca atrás (_toque)
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _parts = [], _t = 0, _porta = null, _transf = null, _entrega = null, _toque = [];
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function altObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z)[1]; y0 = Math.min(y0, p); y1 = Math.max(y1, p); } return Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2; }
const _ray = new THREE.Raycaster();
let _tochaAnt = null;   // [065] tochas do quadro anterior (mesmo plano): [opacidade, escala] por glow
function auditoria() {
  const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora', 'reverente'];
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  const figs = FIG.filter(f => f.m.visible);
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, prot: _prot || _foco[0] || null,
    fechados: vis.filter(([k]) => FECHA.includes((_pose[k] || {}).e)).map(([k]) => k),
    passos: vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => ({ k, x: c.m.position.x, z: c.m.position.z })),
    cima: Object.fromEntries(_cima.map(k => [k, cards[k].m.visible ? (_pose[k] || {}).cima || 0 : -1])), caixas: [], particulas: [],
    elenco: vis.map(([k]) => k).sort().join(',') };   // [regra 26] elenco que pula no meio do plano
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position;
    const T = topoCartao(k), Fw = rostoCartao(k), topo = T.y - P.y;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]))
      .concat([75, 525].flatMap(u => [925, 150].map(v => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z)[0]; })));
    const yTopo = proj(T.x, T.y, T.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(Fw.x, Fw.y, Fw.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    const bloqueadores = [...vis.filter(([o]) => o !== k).map(([o, oc]) => [o, oc.m, topoCartao(o)]), ...figs.map((f, i) => [`figurante ${i}`, f.m, null])];
    for (const [o, om, oT0] of bloqueadores) { const d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = oT0 || V3(oQ.x, oQ.y + 1.7 * os, oQ.z);
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    // [065] rosto atrás de objeto de cenário (pedra grande, tenda, mesa, caixote): raio da câmera até o rosto
    if (!bloq) { const dir = Fw.clone().sub(cam.position), dd = dir.length(); _ray.set(cam.position, dir.normalize()); _ray.far = dd - 0.05;
      const hit = _ray.intersectObjects(SOLIDOS.filter(visivel), false)[0]; if (hit) bloq = 'objeto de cenário'; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    const fr = 0.24 * s;
    const cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * fr * ax, Fw.y + sy * fr, Fw.z + sx * fr * az)));
    const bx0 = Math.min(...cs.map(c => c[0])), bx1 = Math.max(...cs.map(c => c[0])), by0 = Math.min(...cs.map(c => c[1])), by1 = Math.max(...cs.map(c => c[1]));
    // [revisão 061] mão de OUTRO personagem dentro da caixa do rosto (na tela) = ERRO
    for (const [o, hs] of Object.entries(_maos)) { if (o === k || !cards[o].m.visible) continue;
      for (const Hm of hs) { const q = proj(Hm.x, Hm.y, Hm.z); if (q[0] > bx0 && q[0] < bx1 && q[1] > by0 && q[1] < by1) res.caixas.push(`mão de ${o} no rosto de ${k}`); } }
    // [063, regra 13] coluna de luz MAIS PERTO da câmera que o cartão e cruzando a caixa do rosto na tela = ERRO
    if (COLUNA.visible && COLUNA.material.opacity > 0.05) { const cp = COLUNA.position, ca = yawDe(COLUNA), cw = COLUNA.scale.x * 0.5, top = cp.y + COLUNA.scale.y;
      const dC = cam.position.distanceTo(V3(cp.x, Fw.y, cp.z));
      const cx0 = proj(cp.x - cw * Math.cos(ca), Fw.y, cp.z + cw * Math.sin(ca))[0], cx1 = proj(cp.x + cw * Math.cos(ca), Fw.y, cp.z - cw * Math.sin(ca))[0];
      if (dC < cam.position.distanceTo(Fw) && Fw.y > cp.y && Fw.y < top && Math.max(cx0, cx1) > bx0 && Math.min(cx0, cx1) < bx1) res.caixas.push(`coluna de luz NA FRENTE do rosto de ${k}`); }
    for (const [nome, o] of _parts) { if (!visivel(o) || (o.material && o.material.opacity < 0.05)) continue; const Q = o.getWorldPosition(new THREE.Vector3()), dq = cam.position.distanceTo(Q);
      const lx = (Q.x - Fw.x) * ax + (Q.z - Fw.z) * az, ly = Q.y - Fw.y;
      if (dq < dF && Math.abs(lx) < fr && Math.abs(ly) < fr) res.particulas.push(`partícula (${nome}) no rosto de ${k}`);
      else if (Math.abs(lx) < fr && Q.y > T.y && Q.y < T.y + 0.5 && dq < dF + 0.5) res.particulas.push(`partícula (${nome}) acima da cabeça de ${k}`); }
    // [055] glow preso a esta pessoa: a parte visível (70% do raio) não passa do topo da cabeça na projeção
    for (const g of GLOWS) { if (!g.visible || g.userData.dono !== k) continue; const hs = 0.7 * g.scale.y / 2, gy = proj(g.position.x, g.position.y + hs, g.position.z)[1];
      const gx0 = proj(g.position.x - 0.7 * g.scale.x / 2 * ax, g.position.y, g.position.z - 0.7 * g.scale.x / 2 * az)[0], gx1 = proj(g.position.x + 0.7 * g.scale.x / 2 * ax, g.position.y, g.position.z + 0.7 * g.scale.x / 2 * az)[0];
      const hx0 = proj(T.x - fr * ax, T.y, T.z - fr * az)[0], hx1 = proj(T.x + fr * ax, T.y, T.z + fr * az)[0];
      if (gy > yTopo - 0.005 && Math.max(gx0, gx1) > Math.min(hx0, hx1) && Math.min(gx0, gx1) < Math.max(hx0, hx1)) res.caixas.push(`glow de ${k} passa do topo da cabeça (auréola)`); }
  }
  res.particulas = [...new Set(res.particulas)];
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
    for (const o of OBST) {
      if (o.m) { if (!visivel(o.m)) continue; const b = new THREE.Box3().setFromObject(o.m, true);
        for (const u of [-0.2, 0, 0.2]) for (const h of [0.08, 0.5]) if (b.containsPoint(V3(P.x + u * sc * ax, P.y + h * sc, P.z + u * sc * az))) { res.dentro.push(`${k} dentro de ${o.o}`); break; } }
      else if (P.y < 0.3 && Math.hypot(P.x - o.x, P.z - o.z) < o.r + 0.15) res.dentro.push(`${k} dentro de ${o.o}`); } }
  res.dentro = [...new Set(res.dentro)];
  if (_obj) { res.objChave = { nome: _obj[0], alt: altObj(_obj[1]) }; if (_objMin && res.objChave.alt < _objMin) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} com ${(res.objChave.alt * 100).toFixed(0)}% < ${(_objMin * 100).toFixed(0)}% da altura`); }
  // [052] pose no chão sem ângulo de cima não existe: ajoelhado OU sentado > 0,5 com câmera y − alvo.y < 1,2 = ERRO (regra 1)
  for (const [k] of vis) { const po = _pose[k] || {}, aj = Math.max(po.aj || 0, po.sd || 0), dy = cam.position.y - _alvo.y;
    if (aj > 0.5 && dy < 1.2) res.caixas.push(`${k} AJOELHADO/SENTADO (${aj.toFixed(2)}) com câmera baixa: y − alvo.y = ${dy.toFixed(2)} < 1,2`); }
  // [052] quem a frase cita entra no _foco
  for (const [a, b, nomes] of CITA) if (_t >= a && _t < b) for (const k of nomes) if (!_foco.includes(k)) res.caixas.push(`${k} é citado na frase (${a.toFixed(2)}–${b.toFixed(2)}) e está fora do _foco`);
  // [regra 23] céu cinza: max−min RGB < 25 com luminância < 230
  if (visivel(ceu)) for (const [nome, c] of [['alto', skyMat.uniforms.top.value], ['horizonte', skyMat.uniforms.hor.value]]) { const r = c.r * 255, g = c.g * 255, b = c.b * 255, lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (Math.max(r, g, b) - Math.min(r, g, b) < 25 && lum < 230) res.caixas.push(`céu cinza no ${nome} (max−min ${(Math.max(r, g, b) - Math.min(r, g, b)).toFixed(0)}, lum ${lum.toFixed(0)})`); }
  // [regra 24] folha de porta (não há porta nesta história; o bloco fica para o teste)
  if (_porta) { const { phi, movendo, mao, folha } = _porta;
    for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
      for (const u of [-0.2, 0, 0.2]) { const px = P.x + u * sc * ax, pz = P.z + u * sc * az, dx = px - HINGE.x, dz = pz - HINGE.z, d = Math.hypot(dx, dz), ang = Math.atan2(-dz, -dx);
        if (d < PW + 0.1 && ang > phi - 0.02 && ang < PHI_MAX + 0.15) { res.caixas.push(`${k} no caminho da folha da porta (d ${d.toFixed(2)}, ângulo ${ang.toFixed(2)})`); break; } } }
    if (movendo) { if (!mao) res.caixas.push('porta se move sem mão na folha'); else { const A = proj(mao.x, mao.y, mao.z), Bp = proj(folha.x, folha.y, folha.z), dd = Math.hypot(A[0] - Bp[0], (A[1] - Bp[1]) * H / W);
      if (dd > 0.06) res.caixas.push(`porta se move com a mão longe da folha (${dd.toFixed(3)})`); } } }
  // [regra 29] o que se transforma (não há nesta história; o bloco fica)
  if (_transf) { const { nome, objs, P0, P, naPalavra, fim } = _transf, al = altObj(objs);
    if (naPalavra && al < 0.15) res.caixas.push(`TRANSFORMADO ${nome} com ${(al * 100).toFixed(0)}% < 15% do quadro`);
    if (fim) { const a = proj(P0.x, P0.y, P0.z), b = proj(P.x, P.y, P.z), d = Math.hypot((a[0] - b[0]) * W / H, a[1] - b[1]) / 2;
      if (d < 0.15) res.caixas.push(`TRANSFORMADO ${nome} se moveu só ${(d * 100).toFixed(0)}% da altura (< 15%)`); } }
  // [065] tocha que pisca: dentro do mesmo plano, cada glow de tocha mantém opacidade e tamanho
  if (!_semBrilho) { const agora = TGLOW.map(m => m.visible ? [m.material.opacity, m.scale.x] : null);   // [v2] só na passada COM efeitos (antes a passada sem brilho zerava a comparação)
    if (_tochaAnt && _tochaAnt.cena === _cena) agora.forEach((v, i) => { const a = _tochaAnt.v[i]; if (v && a && (Math.abs(v[0] - a[0]) > 0.01 || Math.abs(v[1] - a[1]) > 0.02)) res.caixas.push(`tocha ${i} pisca (opacidade ${a[0].toFixed(2)}→${v[0].toFixed(2)}, tamanho ${a[1].toFixed(2)}→${v[1].toFixed(2)})`); });
    _tochaAnt = { cena: _cena, v: agora }; }
  // [065, regra 16] objeto na mão: o objeto fica a ≤ 0,15 m da mão de quem segura (posição real da mão no mundo)
  for (const [nome, obj, k, lados, dy, frente] of _naMao) { if (!visivel(obj) || !cards[k].m.visible) continue;
    const hs = lados.map(s => _maos[k][s < 0 ? 0 : 1]), P = hs.reduce((a, h) => a.add(h), V3(0, 0, 0)).multiplyScalar(1 / hs.length), d = obj.position.distanceTo(P) - frente - Math.abs(dy);
    if (d > 0.25) res.caixas.push(`${nome} solto da mão de ${k} (${d.toFixed(2)} m)`); }
  // [065, regra 32] entrega: depois da palavra, o objeto está nas mãos de quem recebe (≤ 0,2 m) e essas mãos estão EM CONCHA
  if (_entrega && _t >= _entrega.t) { const { nome, obj, k } = _entrega; if (!visivel(obj) || !cards[k].m.visible) res.caixas.push(`entrega: ${nome} ou ${k} invisível na palavra`);
    else { const P = _maos[k][0].clone().add(_maos[k][1]).multiplyScalar(0.5), d = obj.position.distanceTo(P);
      if (d > 0.2 + (_entrega.folga || 0)) res.caixas.push(`entrega: ${nome} não chegou às mãos de ${k} na palavra (${d.toFixed(2)} m)`);
      if (!(_pose[k] || {}).concha) res.caixas.push(`entrega: ${k} recebe sem as mãos em concha`); } }
  // [065, lição 042] toque (mão no ombro): o cartão de quem toca fica ≥ 0,04 m À FRENTE do tocado (mais perto da câmera, na direção do olhar)
  for (const [quem, tocado] of _toque) { if (!cards[quem].m.visible || !cards[tocado].m.visible) continue; const fw = V3(0, 0, -1).applyQuaternion(cam.quaternion);
    const dq = cards[quem].m.position.clone().sub(cam.position).dot(fw), dt = cards[tocado].m.position.clone().sub(cam.position).dot(fw);
    if (dq > dt - 0.04) res.caixas.push(`toque: ${quem} não está à frente de ${tocado} (${(dt - dq).toFixed(3)} m < 0,04)`); }
  auditoria2(res, vis, figs);
  res.caixas = [...new Set(res.caixas)];
  return res;
}
// ——— [065 v2] regras 43–83 (de 066/069/070/071/073): céu em faixas, cabeça fora, cotovelo, _dar, objeto-chave cortado, piscada na palavra,
//     antebraços em X, fatia na borda, mão na cintura (também no caminho), palma vertical, luz para UM, coluna na borda, corte sem continuidade, jump cut ———
let _dar = null, _objBox = null, _luzPara = null, _ant = null, _partida = null, _altProt = 0, _cabecas = null, _saindo = []; const _apoio = [];
function ramoLado(P, sd) { const b = bracoPos(P, sd), ux = b.mao[0] - b.sh[0], uy = b.mao[1] - b.sh[1], L = Math.hypot(ux, uy), cr = (ux * (b.cot[1] - b.sh[1]) - uy * (b.cot[0] - b.sh[0])) / Math.max(L, 1);
  return L > 40 && Math.abs(cr) > 30 ? Math.sign(cr) : 0; }
function caixaTela(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return null; let x0 = 9, x1 = -9, y0 = 9, y1 = -9, atras = false;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z); if (p[2] > 1) atras = true; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  return { x0, x1, y0, y1, atras }; }
const baseE = e => ({ falaAlegre: 'alegre', falaCalmo: 'calmo', falaFirme: 'firme', falaSereno: 'sereno', talk: 'neutral' }[e] || e);
function auditoria2(res, vis, figs) {
  const C = res.caixas, mesmoT = _ant && Math.abs(_t - _ant.t) <= 0.001;
  if (_altProt && _prot) { const q = res.foco.find(f => f.k === _prot); if (q && !q.invisivel && q.alt < _altProt) C.push(`TÍTULO: ${_prot} com ${(q.alt * 100).toFixed(0)}% < ${(_altProt * 100).toFixed(0)}% da altura`); }
  if (_partida) { res.partida = Object.fromEntries(_partida.filter(k => cards[k].m.visible).map(k => { const P = cards[k].m.position; return [k, proj(P.x, P.y + 0.9, P.z)[0]]; }));
    res.camKey = cam.position.toArray().map(v => v.toFixed(3)).join(',') + '|' + _alvo.toArray().map(v => v.toFixed(3)).join(','); }
  // [regra 54/67/23] o CÉU em faixas de 5% da altura, de cima até o horizonte (a conta do shader: mix(hor, top, smoothstep(0, .35, dy + .08)), saída linear × 255)
  if (visivel(ceu)) { const top = skyMat.uniforms.top.value, hor = skyMat.uniforms.hor.value;
    for (let f = 0.025; f < 1; f += 0.05) { const d = V3(0, 1 - 2 * f, 0.5).unproject(cam).sub(cam.position).normalize(); if (d.y < -0.08) break;   // até um pouco abaixo do horizonte (a faixa logo acima do chão, regra 67)
      const y = clamp(d.y + 0.08), k = sm(y / 0.35), rgb = [lerp(hor.r, top.r, k), lerp(hor.g, top.g, k), lerp(hor.b, top.b, k)].map(v => Math.round(clamp(v) * 255)), lum = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
      if (Math.max(...rgb) - Math.min(...rgb) < 25 && lum < 230) { C.push(`céu cinza na faixa de ${(f * 100).toFixed(0)}% (max−min ${Math.max(...rgb) - Math.min(...rgb)}, lum ${lum.toFixed(0)})`); break; } } }
  // [regra 52] QUALQUER cartão (nomeado ou figurante) com o topo da cabeça acima do quadro e o tronco dentro = corpo sem cabeça
  for (const [k] of vis) { const T = topoCartao(k), Cc = poseCartao(k, 300, 620), qt = proj(T.x, T.y, T.z), qc = proj(Cc.x, Cc.y, Cc.z);
    if (qt[2] < 1 && qt[1] > 1.0 && Math.abs(qc[0]) < 1 && Math.abs(qc[1]) < 1) C.push(`${k}: cabeça fora do quadro (em cima) com o tronco dentro`); }
  figs.forEach((f, i) => { const T = figPonto(f, 300, 150), Cc = figPonto(f, 300, 620), qt = proj(T.x, T.y, T.z), qc = proj(Cc.x, Cc.y, Cc.z);
    if (qt[2] < 1 && qc[2] < 1 && qt[1] > 1.0 && Math.abs(qc[0]) < 1 && Math.abs(qc[1]) < 1) C.push(`figurante ${i}: cabeça fora do quadro (em cima) com o tronco dentro`); });
  // [rev v66 · 2] ninguém sentado: não há assento visível no vídeo (assento escondido pelo próprio cartão = baixinho em pé)
  for (const [k] of vis) if (((_pose[k] || {}).sd || 0) > 0.3) C.push(`${k} SENTADO sem assento visível (rev v66 · 2)`);
  // [rev v66 · 3 · regra 37] cabeças a ≥ 25% da largura uma da outra
  if (_cabecas) for (const [a, b] of _cabecas) { if (!cards[a].m.visible || !cards[b].m.visible) continue; const A = rostoCartao(a), Bq = rostoCartao(b), qa = proj(A.x, A.y, A.z), qb = proj(Bq.x, Bq.y, Bq.z);
    if (Math.abs(qa[0] - qb[0]) / 2 < 0.25) C.push(`CABEÇAS de ${a} e ${b} a ${(Math.abs(qa[0] - qb[0]) / 2 * 100).toFixed(0)}% da largura (< 25%)`); }
  // [rev v66 · 4] a MÃO que segura fica sobre o objeto: distância da mão à silhueta do objeto (caixa na tela) ≤ 2,5% da largura
  for (const [nome, obj, k, lados] of _naMao) { if (!visivel(obj) || !cards[k].m.visible) continue; const c = caixaTela(obj); if (!c) continue;
    for (const sd of lados) { const Hm = _maos[k][sd < 0 ? 0 : 1], q = proj(Hm.x, Hm.y, Hm.z), dx = Math.max(c.x0 - q[0], 0, q[0] - c.x1), dy = Math.max(c.y0 - q[1], 0, q[1] - c.y1), d = Math.hypot(dx, dy * H / W) / 2;
      if (d > 0.025) C.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d * 100).toFixed(1)}% da largura do(a) ${nome}`); } }
  // [rev v66 · 1] ponto ATRÁS de quem recebe a luz (no eixo da coluna, acima da cabeça): o AUDIT mede o contraste (com − sem efeitos ≥ 40)
  if (_luzPara && COLUNA.visible && COLUNA.material.opacity > 0.85 && COLUNA.position.y < 0.5 && cards[_luzPara].m.visible) { const T = topoCartao(_luzPara), qt = proj(T.x, T.y, T.z), q = proj(COLUNA.position.x, T.y, COLUNA.position.z); res.luzPt = [q[0], Math.min(0.97, qt[1] + 0.2)]; if (res.luzPt[1] < qt[1] + 0.1) res.caixas.push(`LUZ: não há região visível acima da cabeça de ${_luzPara} para medir`); }
  // horizonte (para a faixa sem textura só no chão)
  { const f = V3(0, 0, -1).applyQuaternion(cam.quaternion); f.y = 0; f.normalize(); const P = cam.position.clone().addScaledVector(f, 2000); res.horiz = proj(P.x, P.y, P.z)[1]; }
  // [regra 6/76] FATIA: um cartão nomeado cortado pela borda de LADO (parte dentro, parte fora) = ERRO, esteja ou não no _foco
  for (const [k, c] of vis) { if (_saindo.includes(k)) continue; const xs = [75, 525].flatMap(u => [925, 300, 150].map(v => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z); })).filter(q => q[2] < 1).map(q => q[0]);
    if (!xs.length) continue; const x0 = Math.min(...xs), x1 = Math.max(...xs);
    { const Q = poseCartao(k, 300, 560), dir = Q.clone().sub(cam.position), dd = dir.length(); _ray.set(cam.position, dir.normalize()); _ray.far = dd - 0.05; if (_ray.intersectObjects(SOLIDOS.filter(visivel), false).length) continue; }
    if ((x0 < -1 && x1 > -0.97) || (x1 > 1 && x0 < 0.97)) C.push(`FATIA: ${k} cortado na borda de lado (x ${x0.toFixed(2)}..${x1.toFixed(2)})`); }
  // [regra 57] AJOELHADO só com a câmera a ≥ 35° de cima
  for (const [k] of vis) { const po = _pose[k] || {}, ang = Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
    if ((po.aj || 0) > 0.5 && ang < 35) C.push(`${k} AJOELHADO com câmera a ${ang.toFixed(0)}° (< 35°)`); }
  // [regra 77] antebraços que se cruzam (X) na frente do tronco
  const cruza = (p1, p2, p3, p4) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0; };
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue; const e = bracoPos(po.arms, -1), d = bracoPos(po.arms, 1);
    if (cruza(e.cot, e.mao, d.cot, d.mao) || cruza(e.sh, e.cot, d.cot, d.mao) || cruza(e.cot, e.mao, d.sh, d.cot)) C.push(`BRAÇOS EM X: os antebraços de ${k} se cruzam`); }
  // [regra 58/75] palma VERTICAL (lê "pare"/"oi") fora do gesto de "não" (regra 3) = ERRO; gesto de fala usa a palma para cima (concha)
  for (const [k] of vis) { const po = _pose[k] || {}; if (po.palmas && !po.nao) C.push(`PALMA vertical em ${k} fora do "não" (use concha, regra 75)`); }
  // [regra 66] piscada a ±0,3 s de uma palavra-chave (qualquer nomeado visível)
  if (semPiscar(_t)) for (const [k] of vis) if ((_pose[k] || {}).blink) C.push(`${k} PISCA a ±0,3 s de uma palavra-chave`);
  // [regra 65] objeto-chave do plano INTEIRO, a ≥ 5% das bordas
  if (_objBox) { const c = caixaTela(_objBox[1]); if (c && (c.atras || c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9)) C.push(`OBJETO-CHAVE ${_objBox[0]} cortado ou colado na borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)})`); }
  // [regra 41] coluna de luz a ≥ 15% da largura da borda (|x| ≤ 0,70 no z DELA) onde ela aparece; [regra 80/61] luz para UM: o eixo dentro do cartão de quem recebe,
  //   o outro fora do cone, e a poça no chão encostando nele
  if (COLUNA.visible && COLUNA.material.opacity > 0.05) { const P = COLUNA.position, pts = []; for (let y = Math.max(0, P.y); y <= P.y + COLUNA.scale.y; y += 0.25) { const q = proj(P.x, y, P.z); if (q[2] < 1 && Math.abs(q[1]) < 1) pts.push(q); }
    if (pts.some(q => Math.abs(q[0]) > 0.70)) C.push(`COLUNA de luz a menos de 15% da borda (x ${Math.max(...pts.map(q => Math.abs(q[0]))).toFixed(2)})`);
    if (_luzPara && cards[_luzPara].m.visible) { const R0 = cards[_luzPara].m, F = rostoCartao(_luzPara), qa = proj(P.x, F.y, P.z), l = poseCartao(_luzPara, 150, 300), r = poseCartao(_luzPara, 450, 300), ql = proj(l.x, l.y, l.z), qr = proj(r.x, r.y, r.z);
      if (qa[0] < Math.min(ql[0], qr[0]) || qa[0] > Math.max(ql[0], qr[0])) C.push(`LUZ para ${_luzPara}: o eixo da coluna fora da largura da cabeça dele (regra 80)`);
      for (const [o] of vis) { if (o === _luzPara) continue; const Fo = rostoCartao(o), qo = proj(Fo.x, Fo.y, Fo.z), hw = Math.abs(proj(P.x + COLUNA.scale.x / 2 * Math.cos(yawDe(COLUNA)), Fo.y, P.z - COLUNA.scale.x / 2 * Math.sin(yawDe(COLUNA)))[0] - proj(P.x, Fo.y, P.z)[0]);
        if (Math.abs(qo[0] - proj(P.x, Fo.y, P.z)[0]) < hw) C.push(`LUZ para ${_luzPara}: ${o} dentro do cone (regra 80)`); }
      if (LUZCHAO.visible && Math.hypot(LUZCHAO.position.x - R0.position.x, LUZCHAO.position.z - R0.position.z) > 1.0) C.push(`LUZ: a poça no chão não encosta em ${_luzPara} (regra 61)`); } }
  // [regra 4/82] MÃO NA CINTURA: mão perto do quadril (v 585–740, |u − 300| < 135) com o cotovelo PARA FORA, sem objeto nem concha, por mais de 0,1 s
  const cintura = {};
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue; const segura = new Set([..._naMao.filter(n => n[2] === k).flatMap(n => n[3]), ..._apoio.filter(a => a[0] === k).map(a => a[1])]);
    for (const sd of [-1, 1]) { if (segura.has(sd)) continue; const b = bracoPos(po.arms, sd);
      if (b.mao[1] > 585 && b.mao[1] < 740 && Math.abs(b.mao[0] - 300) < 135 && Math.abs(b.cot[0] - 300) > Math.abs(b.sh[0] - 300) + 22 && Math.abs(b.cot[0] - 300) > Math.abs(b.mao[0] - 300) + 22) cintura[k + sd] = 1; } }
  // estado entre quadros (o AUDIT chama a auditoria duas vezes no mesmo t: a 2ª repete a 1ª)
  if (mesmoT) { C.push(..._ant.err); return; }
  const err = [], A = _ant && _t - _ant.t > 0.001 && _t - _ant.t < 0.04 ? _ant : null, mesmoPlano = A && A.cena === _cena;
  // cotovelo que troca de lado do segmento ombro–mão entre dois quadros seguidos (regra 48)
  const lados = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue; for (const sd of [-1, 1]) { const l = ramoLado(po.arms, sd); if (l) lados[k + sd] = l; } }
  if (mesmoPlano) for (const [kk, v] of Object.entries(lados)) if (A.lados[kk] && A.lados[kk] !== v) err.push(`COTOVELO de ${kk} troca de lado num quadro`);
  // mão na cintura por > 0,1 s (3 quadros seguidos)
  const cint = {}; for (const kk of Object.keys(cintura)) { cint[kk] = (mesmoPlano && A.cint[kk] || 0) + 1; if (cint[kk] > 3) err.push(`MÃO NA CINTURA: ${kk} com o cotovelo para fora por > 0,1 s (regra 4/82)`); }
  // _dar (regra 47/46/32): salto > 5% da largura ou tamanho > 15% num quadro; UM dono segurando; quem recebe em concha na palavra
  let dar = null;
  if (_dar && _t >= _dar.desde) { const P = _dar.obj.getWorldPosition(new THREE.Vector3()), q = proj(P.x, P.y, P.z), h = altObj(_dar.obj); dar = { nome: _dar.nome, x: q[0], y: q[1], h };
    if (!visivel(_dar.obj)) err.push(`dar: ${_dar.nome} invisível`);
    if (mesmoPlano && A.dar && A.dar.nome === dar.nome) { const dx = Math.hypot(q[0] - A.dar.x, (q[1] - A.dar.y) * H / W) / 2;
      if (dx > 0.05) err.push(`dar: ${_dar.nome} SALTA ${(dx * 100).toFixed(0)}% da largura num quadro`);
      if (h && A.dar.h && Math.abs(h / A.dar.h - 1) > 0.15) err.push(`dar: ${_dar.nome} muda de tamanho ${(Math.abs(h / A.dar.h - 1) * 100).toFixed(0)}% num quadro`); }
    if (_t <= _dar.palavra + 0.3) { const d = _dar.dono; if (!d || !cards[d].m.visible) err.push(`dar: ${_dar.nome} sem dono`);
      else { const M = _maos[d][0].clone().add(_maos[d][1]).multiplyScalar(0.5); if (M.distanceTo(P) > 0.3) err.push(`dar: ${_dar.nome} longe das mãos do dono ${d} (${M.distanceTo(P).toFixed(2)} m)`); } }
    if (_dar.recebe && _t >= _dar.palavra - 0.3 && _t < _dar.palavra + 0.2 && !(_pose[_dar.recebe] || {}).concha) err.push(`RECEBER: ${_dar.recebe} sem as mãos em concha na palavra`); }
  // [regra 81] CORTE: o mesmo personagem nos dois lados do corte com as mãos ou a expressão diferentes = ERRO (a mudança fica animada dentro de um plano)
  const maos = {}; for (const [k] of vis) { const po = _pose[k]; if (po && po.arms) maos[k] = { m: [-1, 1].map(sd => bracoPos(po.arms, sd).mao), e: baseE(po.e), aj: po.aj || 0, sd: po.sd || 0 }; }
  const camI = { p: cam.position.clone(), a: _alvo.clone(), fov: cam.fov };
  if (A && A.cena !== _cena) {
    for (const [k, v] of Object.entries(maos)) { const o = A.maos[k]; if (!o) continue;
      const dm = Math.max(...[0, 1].map(i => Math.hypot(v.m[i][0] - o.m[i][0], v.m[i][1] - o.m[i][1])));
      if (dm > 90) err.push(`CORTE ${A.cena} → ${_cena}: as mãos de ${k} pulam ${dm.toFixed(0)} px (regra 81)`);
      if (v.e !== o.e) err.push(`CORTE ${A.cena} → ${_cena}: a expressão de ${k} pula ${o.e} → ${v.e} (regra 81)`);
      if (Math.abs(v.sd - o.sd) > 0.3 || Math.abs(v.aj - o.aj) > 0.3) err.push(`CORTE ${A.cena} → ${_cena}: ${k} muda de postura no corte (sentado/em pé)`); }
    // [regra 78] jump cut: a câmera quase no mesmo lugar, mirando o mesmo ponto, com o mesmo fov
    const dist = A.cam.p.distanceTo(A.cam.a);
    if (A.cam.p.distanceTo(camI.p) < 0.15 * dist && A.cam.a.distanceTo(camI.a) < 0.15 * dist && Math.abs(camI.fov / A.cam.fov - 1) < 0.15) err.push(`JUMP CUT ${A.cena} → ${_cena} (câmera quase igual, regra 78)`); }
  C.push(...err); _ant = { t: _t, cena: _cena, lados, cint, dar, maos, cam: camI, err };
}
let _semBrilho = false;
const _buf = new Uint8Array(W * H * 4);
function lumRosto(fs) { const gl = R.getContext(), out = {};
  for (const q of fs) { if (q.invisivel || !q.F) continue; const px = Math.round((q.F[0] + 1) / 2 * W), py = Math.round((q.F[1] + 1) / 2 * H), h = Math.max(4, Math.round(q.rr * H / 2 * 0.5));
    if (px - h < 0 || px + h >= W || py - h < 0 || py + h >= H) continue;
    const b = new Uint8Array(4 * (2 * h) * (2 * h)); gl.readPixels(px - h, py - h, 2 * h, 2 * h, gl.RGBA, gl.UNSIGNED_BYTE, b);
    let sAc = 0; for (let i = 0; i < b.length; i += 4) sAc += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; out[q.k] = sAc / (b.length / 4); }
  return out; }
function topoQuadro() { const gl = R.getContext(), n = 80, b = new Uint8Array(W * n * 4); gl.readPixels(0, H - n, W, n, gl.RGBA, gl.UNSIGNED_BYTE, b); const c = [0, 0, 0]; let m = 0;
  for (let i = 0; i < b.length; i += 4 * 13) { c[0] += b[i]; c[1] += b[i + 1]; c[2] += b[i + 2]; m++; } return c.map(v => v / m); }
function brilhoQuadro() { const gl = R.getContext(); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _buf); let s = 0, n = 0;
  for (let i = 0; i < _buf.length; i += 4 * 97) { s += 0.299 * _buf[i] + 0.587 * _buf[i + 1] + 0.114 * _buf[i + 2]; n++; } return s / n; }

// ——— helpers de cena ———
const TESTE_URL = new URLSearchParams(location.search).get('teste') || '';
// os homens de Abrão (o "grupo grande"): n figurantes numa grade a partir de (x0, z0), olhando para lk
function homens(L, x0, z0, n, pick = () => ({ e: 'neutral' }), s = 1, ate = 99) { for (let i = 0; i < n; i++) { const [dx, dz] = HOMENS_POS[i % HOMENS_POS.length]; if (dz > ate) continue; const q = pick(i); fig(HOMENS_D[i % 10], { blink: false, look: 0, ...q }, x0 + dx, z0 - dz + (q._dz || 0), L, 0, s); } }
// Melquisedeque segurando o pão (mão esquerda) e a jarra (mão direita)
function seguraPaoJarra() { naMao(PAO, 'melq', [-1], 0.0, 0.07, 'pão'); naMao(JARRA, 'melq', [1], 0.0, 0.08, 'jarra'); }
// pão e jarra pousados na mesa de pedra
const NA_MESA_PAO = V3(MESA.x - 0.12, 0.83, MESA.z + 0.02), NA_MESA_JARRA = V3(MESA.x + 0.13, 0.95, MESA.z - 0.02);
function mesaPosta(copos = false) { PAO.visible = true; PAO.position.copy(NA_MESA_PAO); JARRA.visible = true; JARRA.position.copy(NA_MESA_JARRA);
  if (copos) { COPO.visible = true; COPO.position.set(MESA.x - 0.02, 0.78, MESA.z + 0.2); COPO2.visible = true; COPO2.position.set(MESA.x + 0.2, 0.78, MESA.z + 0.18); } }
function despojos(on = true) { DESP.forEach(d => d.visible = on); OVELHAS.forEach(o => o.visible = on); }
const SENTADO = {};   // [rev v66 · 2] em pé (nenhum sentado no vídeo)

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k];
  for (const k in _maos) delete _maos[k];
  FIG.forEach(f => f.m.visible = false); _fi = 0;
  GLOWS.forEach(m => { m.visible = false; m.userData = {}; }); _gi = 0; TGLOW.forEach(m => m.visible = false); _ti = 0;
  COLUNA.visible = false; LUZCHAO.visible = false; COLUNA.material.color.set('#ffffff');
  [PAO, JARRA, COPO, COPO2].forEach(o => o.visible = false); JARRA.rotation.set(0, 0, 0); OV_DIZ.forEach(o => o.visible = false);
  CESTO_D.visible = true; CESTO_D.position.set(CAIXOTE.x, 0.56, CAIXOTE.z); CESTO_D.rotation.set(0, 0, 0);
  if (t > 46.0) { CESTO_D.position.set(M0.x + 0.6, 0, M0.z - 0.3); andaOvelha(OV_DIZ[0], t, 1.35, -1.05, 0, false); andaOvelha(OV_DIZ[1], t, 0.85, -1.45, 0, false); }
  despojos(true);
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _porta = null; _transf = null; _entrega = null; _toque = []; _naMao.length = 0; _dar = null; _objBox = null; _luzPara = null; _partida = null; _apoio.length = 0; _altProt = 0; _cabecas = null; _saindo = []; POCAS.forEach(m => m.visible = false); _pi = 0; TENDA_N.visible = false;
  _parts = [];
  const T = window.TESTE || TESTE_URL;   // casos que PRECISAM falhar (teste das regras da AUDIT)
  let L = ambiente(AMB.dia);

  if (t < 1.1) {
    // ——— 01 · "tipo assim:": o vale com a estrada e Salém no morro ao fundo (situa) ———
    _cena = '01 o vale';
    camMove(t, 0, 1.1, [1.5, 2.2, 14], [1.4, 2.3, 13.2], [-3, 4.5, -40], [-3, 4.6, -40], 40);
  } else if (t < 3.1) {
    // ——— 02 · "abrão tinha acabado de voltar de uma": câmera FIXA; Abrão atravessa o quadro pela estrada (≥ 1/3 da largura), voltando, com o grupo atrás ———
    _cena = '02 voltando'; _foco = ['abrao']; _alt = 0.25; _partida = ['abrao'];
    L = ambiente(ambMix(AMB.tarde, AMB.noite, CREP_02 * ease(t, 1.2, 3.13)));   // anoitece antes do corte para a noite
    camAt([0, 1.4, 8.4], [0, 1.0, 0.8], 40);
    const k = clamp((t - 1.1) / 1.95), x = lerp(-1.0, 0.95, k);
    pessoa('abrao', x, 1.1, { e: 'calmo', blink: B(t, 1), look: 0.5, ...(k > 0 && k < 1 ? passo(t, 7) : {}) }, L);
    for (let i = 0; i < 16; i++) { const [dx, dz] = HOMENS_POS[i]; fig(HOMENS_D[i % 10], { e: 'neutral', blink: false, look: 0.5, ...passo(t, 7, i) }, x - 1.6 + dx * 0.8 + (rnd(i) - 0.5) * 0.4, -2.2 - dz * 1.4, L); }
    despojos(false);
  } else if (t < 4.85) {
    // ——— 03 · "treta gigantesca,": À NOITE. Câmera BAIXA olhando para o morro (horizonte baixo, o céu atrás do grupo); um grupo GRANDE com tochas
    //          aparece na crista e desce; Abrão vem na frente, grande no quadro; poças de luz das tochas no chão; ninguém luta ———
    _cena = '03 chegada à noite'; _foco = ['abrao']; _alt = 0.18;
    L = ambiente(AMB.noite);
    camAt([NX - 1.2, 0.75, 4.6], [NX - 1.2, 3.1, -8], 40);
    const Lq = QUENTE(L);
    for (let i = 0; i < 36; i++) { const fila = Math.floor(i / 9), col = i % 9, t0 = 3.15 + fila * 0.28 + rnd(i) * 0.15, k = clamp((t - t0) / 1.6);
      const z = lerp(-11.6, -8.6, k) - fila * 0.55 + 1.2, x = NX - 1.2 + (col - 4) * 1.05 + (fila % 2) * 0.5 + (rnd(i * 3) - 0.5) * 0.3;
      figTocha(HOMENS_D[i % 10], { e: 'calmo', blink: false, look: 0, ...(k > 0 && k < 1 ? passo(t, 7, i) : {}) }, x, z, Lq, morroH(z)); }
    // Abrão na frente do grupo, de mãos livres, descendo o morro na direção da câmera
    { const k = clamp((t - 3.13) / 1.7), z = lerp(-7.6, -2.6, k);
      pessoa('abrao', NX - 0.9, z, { e: 'calmo', blink: false, look: 0, ...(k > 0 && k < 1 ? passo(t, 7) : {}) }, Lq, morroH(z)); }
    tendaNoite(true);
  } else if (t < 6.05) {
    // ——— 04 · "venceu uns reis,": no acampamento, à noite; câmera FIXA; o rei inimigo e os soldados (capacete, sem armas) FOGEM assustados,
    //          atravessando o quadro; as tochas chegando atrás. Ninguém luta, ninguém se fere ———
    _cena = '04 reis fogem'; _foco = ['rei']; _alt = 0.25;
    L = ambiente(AMB.noite);
    camAt([NX, 1.4, 8.5], [NX, 1.1, 0], 40);
    const k = clamp((t - 4.88) / 1.12), x = lerp(NX - 1.15, NX + 0.75, k);
    pessoa('rei', x, 0.3, { e: 'panico', blink: false, look: 1, lean: 9 * (k < 1 ? 1 : 0), ...(k < 1 ? passo(t, 11) : {}), ...misturaPose(SOLTO, { ...ik(-1, 150, 420), ...ik(1, 450, 420) }, 0.6) }, L);
    for (let i = 0; i < 6; i++) { const t0 = 4.85 + i * 0.1, kk = clamp((t - t0) / 1.0), zz = [-0.8, -1.4, -0.4, -1.9, -1.1, -2.3][i];
      fig(INIM_D[i], { e: i % 2 ? 'panico' : 'medo', blink: false, look: 1, lean: 9, ...passo(t, 11, i) }, lerp(NX - 2.6 + i * 0.35, NX + 3.6 + i * 0.3, kk), zz, L); }
    const Lq = QUENTE(L);
    for (let i = 0; i < 10; i++) { const z = -5.6 - (i % 2) * 0.7 + 0.4 * clamp((t - 4.85) / 1.2); figTocha(HOMENS_D[i % 10], { e: 'calmo', blink: false, look: 0.3 }, NX - 3.4 + i * 0.62, z, Lq, morroH(z)); }
  } else if (t < 7.2) {
    // ——— 05 · "resgatou ló e": perto da tenda; Ló, com medo e as mãos no peito, vê Abrão; a mão de Abrão chega no ombro dele, Ló se alegra, e a mão volta ———
    _cena = '05 resgata Ló'; _foco = ['abrao', 'lo']; _alt = 0.25;
    L = ambiente(AMB.noite);
    camAt([NX + 2.65, 1.45, 4.35], [NX + 2.65, 1.15, -0.5], 40);
    const Lq = QUENTE(L);
    const ax = NX + 2.32, lx = NX + 3.0, lz = -0.5, az = lz + 0.08;
    prepara('lo', lx, lz, {});
    const ombro = poseCartao('lo', 228, 470);   // o ombro de Ló (lado de Abrão), abaixo da linha da barba
    prepara('abrao', ax, az, {});
    const toca = ease(t, 6.12, 6.5) * (1 - ease(t, 6.85, 7.15)), uv = uvNoCartao('abrao', ombro);
    pessoa('abrao', ax, az, { e: 'alegre', blink: B(t, 1), look: 0.5, ...alvo(1, MAO_D, uv, toca) }, Lq);
    const al = ease(t, 6.5, 6.85);
    pessoa('lo', lx, lz, { e: troca(t, 6.68, 'medo', 'alegre'), blink: false, look: lerp(0.4, -0.6, ease(t, 6.2, 6.5)), ...MAOS_PEITO }, Lq);
    _toque = toca > 0.5 ? [['abrao', 'lo']] : [];
    for (let i = 0; i < 5; i++) { const z = -4.2 - (i % 2) * 0.6; figTocha(HOMENS_D[i + 3], { e: 'alegre', blink: false, look: 0.2 }, NX + 0.9 + i * 0.75, z, Lq, morroH(z)); }
  } else if (t < 9.15) {
    // ——— 06 · "tava naquele pós-batalha meio": de manhã cedo, na estrada; Abrão chega andando, para, e fica cansado (suor, ombros caídos); Ló ao lado ———
    _cena = '06 pós-batalha'; _foco = ['abrao']; _alt = 0.25;
    L = ambiente(ambMix(AMB.noite, AMB.cedo, CREP_06 + (1 - CREP_06) * ease(t, 7.2, 8.9)));   // amanhece depois do corte da noite
    camAt([0.2, 1.45, 6.2], [0.2, 1.05, 0], 40);
    const k = clamp((t - 7.2) / 0.6), x = lerp(-0.55, 0.0, k), cans = ease(t, 7.85, 8.3);
    pessoa('abrao', x, 0.3, { e: troca(t, 7.95, 'alegre', 'tired'), blink: B(t, 1), look: 0.1, suorTesta: cans, bob: -0.012 * cans, ...(k > 0 && k < 1 ? passo(t, 7) : {}) }, L);
    pessoa('lo', 0.78, -0.1, { e: troca(t, 8.0, 'alegre', 'tired'), blink: B(t, 3), look: -0.5, bob: -0.01 * cans, ...MAOS_PEITO }, L);
    homens(L, -1.5, -3.2, 14, i => ({ e: 'tired', look: 0.3 }));
    despojos(false);
  } else if (t < 11.45) {
    // ——— 07 · "“caraca, sobrevivi”.": Abrão de perto; em "caraca" arregala os olhos e põe a mão no peito; depois de "sobrevivi" sorri aliviado ———
    _cena = '07 caraca sobrevivi'; _foco = ['abrao']; _alt = 0.4;
    L = ambiente(AMB.cedo);
    camMove(t, 9.15, 11.45, [0.0, 1.5, 3.3], [0.0, 1.5, 3.05], [0.0, 1.32, 0.3], [0.0, 1.32, 0.3], 40);
    const mp = ease(t, 9.3, 9.75);
    pessoa('abrao', 0.0, 0.3, { e: t < 9.3 ? 'tired' : t < 10.5 ? 'choque' : fala(t, 10.5, 11.0, 'falaAlegre', 'alegre'), blink: false, look: 0, suorTesta: 1 - ease(t, 10.5, 11.0), bob: -0.008 * ease(t, 10.5, 11.0), ...misturaPose(SOLTO, PEITO, mp) }, L);
    despojos(false);
  } else if (t < 14.05) {
    // ——— 08 · "aí do nada aparece melquisedeque,": câmera FIXA; Abrão à esquerda baixa a mão do peito e olha; Melquisedeque sai de trás da pedra grande
    //          andando (aparece em "aparece"), com o pão e a jarra de vinho nas mãos, e para ———
    _cena = '08 aparece'; _foco = t >= 12.9 ? ['abrao', 'melq'] : ['abrao']; _alt = 0.25;
    L = ambiente(AMB.dia);
    camAt([0.25, 1.5, 6.6], [0.25, 1.15, -1.5], 40);
    const k = clamp((t - 11.6) / 1.9), k1 = clamp(k / 0.6), k2 = clamp((k - 0.6) / 0.4);
    const mx = lerp(2.6, MAP.x, k1), mz = k < 0.6 ? lerp(-3.95, -3.5, k1) : lerp(-3.5, MAP.z, k2);
    const vira = ease(t, 12.5, 12.85);
    pessoa('abrao', -0.45, 0.6, { e: troca(t, 12.82, 'alegre', 'surprised'), blink: B(t, 1), look: lerp(-0.1, 0.8, vira), ...misturaPose(PEITO, SOLTO, ease(t, 11.5, 11.95)) }, L);
    pessoa('melq', mx, mz, { e: 'alegre', blink: B(t, 7), look: -0.6, ...SEGURA, ...(k > 0 && k < 1 ? passo(t, 7) : {}) }, L);
    seguraPaoJarra();
    homens(L, -3.2, -4.6, 18, i => ({ e: 'neutral', look: 0.5 }), 1, 1.3);
  } else if (t < 15.0) {
    // ——— 10 · "rei de salém": Melquisedeque de corpo inteiro, de baixo, com Salém (a cidade murada) no morro atrás dele ———
    _cena = '10 rei de Salém'; _foco = ['melq']; _alt = 0.4; _prot = 'melq';
    L = ambiente(AMB.dia);
    { const d = DIR(1.55, -0.3, 2.85), P = corpo(MAP.x, MAP.z, d, 2.0); camFit(t, 14.05, 15.0, P, null, d, DIR(1.45, -0.3, 2.95), 40, 0.86, 0.86); }
    pessoa('melq', MAP.x, MAP.z, { e: 'alegre', blink: B(t, 7), look: -0.2, aceno: 8 * Math.sin(Math.PI * clamp((t - 14.15) / 0.6)), ...SEGURA }, L);
    seguraPaoJarra();
  } else if (t < 17.05) {
    // ——— 11 · "e sacerdote do deus altíssimo,": Melquisedeque ergue o pão e o vinho para o alto; em "deus" a luz desce atrás dele
    //          (de fora do quadro, em rampa) e em "altíssimo" ele olha para o alto ———
    _cena = '11 sacerdote'; _foco = ['melq']; _alt = 0.4; _prot = 'melq';
    L = ambiente(AMB.dia);
    camMove(t, 15.0, 17.05, [MAP.x, 1.45, MAP.z + 3.05], [MAP.x, 1.45, MAP.z + 2.85], [MAP.x, 1.45, MAP.z], [MAP.x, 1.48, MAP.z], 40);
    const er = ease(t, 15.1, 15.55) * (1 - ease(t, 16.55, 16.95)), cima = ease(t, 15.95, 16.25) * (1 - ease(t, 16.75, 17.0));
    pessoa('melq', MAP.x, MAP.z, { e: 'alegre', blink: false, look: 0, ergue: cima, ...misturaPose(SEGURA, OFERTA, er) }, L);
    seguraPaoJarra();
    luzDeus(MAP.x + 0.4, MAP.z - 2.2, ease(t, 15.8, 16.4), ease(t, 15.84, 16.4), 1.0);
  } else if (t < 18.05) {
    // ——— 12 · "vindo ao encontro": câmera FIXA; Melquisedeque anda até Abrão, atravessando o quadro ———
    _cena = '12 ao encontro'; _foco = ['melq', 'abrao']; _alt = 0.25;
    L = ambiente(AMB.dia);
    camAt([0.95, 1.45, 7.9], [0.95, 1.1, -0.3], 40);
    const k = clamp((t - 17.05) / 0.95), x = lerp(2.05, M0.x, k);
    pessoa('abrao', 0.0, 0.0, { e: 'surprised', blink: false, look: 0.7 }, L);
    pessoa('melq', x, M0.z, { e: 'alegre', blink: false, look: -0.6, ...SEGURA, ...(k < 1 ? passo(t, 7) : {}) }, L);
    seguraPaoJarra();
  } else if (t < 19.3) {
    // ——— 13 · "com pão e vinho na mão,": Melquisedeque do alto da cabeça à cintura (inteiro de lado a lado); em "pão" ergue o pão, em "vinho" ergue a jarra ———
    _cena = '13 pão e vinho';
    L = ambiente(AMB.dia);
    { const d = DIR(0, 0.05, 1), P = [V3(M0.x - 0.55, 0.6, M0.z), V3(M0.x + 0.55, 0.6, M0.z), V3(M0.x - 0.55, 2.02, M0.z), V3(M0.x + 0.55, 2.02, M0.z)];
      camFit(t, 18.05, 19.3, P, null, d, DIR(0, 0.08, 1), 40, 0.9, 0.93); }
    const baixa = 1 - ease(t, 18.98, 19.28), p1 = ease(t, 18.1, 18.4) * baixa, p2 = ease(t, 18.5, 18.8) * baixa;   // baixa as mãos no fim (continuidade com o 14)
    pessoa('melq', M0.x, M0.z, { e: 'alegre', blink: false, look: 0, ...ikRamo(-1, 150 + 12 * p1, 640 - 95 * p1, -1), ...ikRamo(1, 450 - 12 * p2, 640 - 95 * p2, 1) }, L);
    seguraPaoJarra(); JARRA.rotation.x = 0.85 * p2;   // em "vinho" a jarra inclina para a câmera: a boca mostra o vinho escuro
    _obj = t < 18.6 ? ['pão', [PAO]] : ['vinho', [JARRA]]; _objMin = 0.10; _objBox = ['pão e vinho', [PAO, JARRA]];
  } else if (t < 22.3) {
    // ——— 14 · "como quem diz “senta aqui, respira”.": Melquisedeque pousa o pão e a jarra na mesa de pedra e estende a palma PARA CIMA para Abrão
    //          ("senta aqui", um convite); em "respira" Abrão, em pé, fecha os olhos, solta os ombros e sorri ———
    _cena = '14 senta aqui'; _foco = ['abrao', 'melq']; _alt = 0.25;
    L = ambiente(AMB.dia);
    { const d = DIR(-0.2, 0.35, 4.8), P = [...corpo(0, 0, d, 1.95), ...corpo(M0.x, M0.z, d, 2.05), ...corpo(MESA.x, MESA.z + 0.3, d, 0.8, 0.4)]; camFit(t, 19.3, 23.7, P, null, d, DIR(-0.35, 0.35, 4.2), 40); }
    const pousa = ease(t, 19.35, 19.85), solta = t > 19.9;
    const resp = ease(t, 21.45, 21.8) * (1 - ease(t, 22.0, 22.25));
    prepara('melq', M0.x, M0.z, {});
    const a = uvNoCartao('melq', NA_MESA_PAO.clone().add(V3(0, 0.02, 0))), b = uvNoCartao('melq', NA_MESA_JARRA.clone().add(V3(0, -0.02, 0)));
    const TAB = { ...ikRamo(-1, a[0], a[1], ramoDe(ik(-1, a[0], a[1]), -1)), ...ikRamo(1, b[0], b[1], ramoDe(ik(1, b[0], b[1]), 1)) }, GEST = { ...ikRamo(-1, 112, 545, ramoDe(ik(-1, a[0], a[1]), -1)), concha: 'e', armR: TAB.armR, bendR: TAB.bendR };
    let pM;
    if (!solta) pM = misturaPose(SEGURA, TAB, pousa);
    else { const k1 = ease(t, 19.98, 20.18), k2 = ease(t, 21.4, 21.85); pM = k2 > 0 ? misturaPose(GEST, SOLTO, k2) : misturaPose(TAB, GEST, k1); }
    pessoa('melq', M0.x, M0.z, { e: 'alegre', blink: B(t, 7), look: -0.6, ...pM }, L);
    if (!solta) seguraPaoJarra(); else { mesaPosta(); if (t < 21.6) _apoio.push(['melq', 1]); if (t < 20.0) _apoio.push(['melq', -1]); }   // a mão ainda pousada no pão
    pessoa('abrao', 0.0, 0.0, { e: resp > 0.5 ? 'serenoSorri' : 'calmo', blink: false, look: 0.6, bob: -0.01 * resp, aceno: 5 * resp }, L);
    homens(L, -3.0, -4.2, 14, i => ({ e: 'neutral', look: 0.3 }), 1, 1.3);
  } else if (t < 23.7) {
    // ——— 15 · "e o mais doido?": os dois, câmera alta; Abrão sentado olha para Melquisedeque, que inclina a cabeça sorrindo ———
    // [rev v66b · regra 78] o MESMO plano do 14 (a câmera continua o movimento): sem jump cut
    _cena = '14 senta aqui'; _foco = ['abrao', 'melq']; _alt = 0.25;
    L = ambiente(AMB.dia);
    { const d = DIR(-0.2, 0.35, 4.8), P = [...corpo(0, 0, d, 1.95), ...corpo(M0.x, M0.z, d, 2.05), ...corpo(MESA.x, MESA.z + 0.3, d, 0.8, 0.4)]; camFit(t, 19.3, 23.7, P, null, d, DIR(-0.35, 0.35, 4.2), 40); }
    homens(L, -3.0, -4.2, 14, i => ({ e: 'neutral', look: 0.3 }), 1, 1.3);
    pessoa('abrao', 0.0, 0.0, { e: 'calmo', blink: B(t, 1), look: 0.7, ...SENTADO }, L);
    pessoa('melq', M0.x, M0.z, { e: 'alegre', blink: B(t, 7), look: -0.7, lean: -4 * ease(t, 22.5, 22.9) }, L);
    mesaPosta();
  } else if (t < 25.4) {
    // ——— 16 · "ele não chega puxando assunto sobre estratégia": Melquisedeque de perto balança a cabeça devagar ("não") e sorri ———
    _cena = '16 não chega'; _foco = ['melq']; _alt = 0.4; _prot = 'melq';
    L = ambiente(AMB.dia);
    camMove(t, 23.7, 25.4, [1.25, 1.35, 2.9], [1.25, 1.35, 2.75], [M0.x, 1.45, M0.z], [M0.x, 1.45, M0.z], 40);
    const ng = t > 23.84 && t < 24.65 ? Math.sin((t - 23.84) * 15) * 9 * Math.sin(Math.PI * (t - 23.84) / 0.81) : 0;
    pessoa('melq', M0.x, M0.z, { e: 'alegre', blink: B(t, 7), look: -0.3, nega: ng }, L);
    mesaPosta();
  } else if (t < 27.7) {
    // ——— 17 · "nem sobre troféu,": o monte de despojos na frente (cestos, jarras, o baú com moedas lisas); atrás, Melquisedeque nem olha:
    //          em "troféu" ele balança a cabeça de leve e olha para Abrão ———
    _cena = '17 nem troféu'; _foco = ['melq']; _alt = 0.25;   // a frase fala de Melquisedeque; Abrão fica inteiro (FATIA) mas não precisa de 25%
    L = ambiente(AMB.dia);
    { const d = DIR(1.9, 0.45, 2.8), P = [...corpo(0, 0, d, 1.95), ...corpo(M0.x, M0.z, d, 2.0), ...DESP.slice(0, 7).map(o => o.position.clone().add(V3(0, 0.35, 0)))];
      camFit(t, 25.4, 27.7, P, null, d, DIR(1.85, 0.45, 2.85), 40, 0.9, 0.9); }
    const ng = t > 26.7 && t < 27.4 ? Math.sin((t - 26.7) * 15) * 8 * Math.sin(Math.PI * (t - 26.7) / 0.7) : 0;
    pessoa('abrao', 0.0, 0.0, { e: 'calmo', blink: B(t, 1), look: 0.6, ...SENTADO }, L);
    pessoa('melq', M0.x, M0.z, { e: 'alegre', blink: B(t, 7), look: -0.7, nega: ng }, L);
    mesaPosta();
    _obj = ['troféu (despojos)', DESP.slice(0, 7)]; _objMin = 0.10;
  } else if (t < 30.25) {
    // ——— 18 · "ele abençoa abrão e manda a real:" (momento-título): câmera BAIXA em 3/4 (o céu atrás das cabeças); Melquisedeque, ao lado e
    //          um pouco à frente, põe a mão no OMBRO de Abrão (o outro braço solto, nada aberto para o lado); Abrão inclina a cabeça para a frente
    //          e junta as mãos; a coluna dourada desce do céu ATRÁS de Abrão (só nele) e a poça de luz encosta nos pés dele ———
    _cena = '18 abençoa'; _foco = ['melq', 'abrao']; _alt = 0.25; _altProt = 0.4; _prot = 'melq'; _luzPara = 'abrao'; _cabecas = [['abrao', 'melq']];
    L = ambiente(AMB.dia);
    const ax = 0.0, az = 0.75, mx = 0.66, mz = 0.85;
    { const d = DIR(0.45, -0.22, 2.9), P = [...corpo(ax, az, d, 1.95, 0.45), ...corpo(mx, mz, d, 2.05, 0.45), V3(ax, 2.55, az)]; camFit(t, 27.7, 30.25, P, null, d, DIR(0.42, -0.22, 2.95), 40, 0.86, 0.9); }
    prepara('abrao', ax, az, {}); prepara('melq', mx, mz, {});
    const ombro = poseCartao('abrao', 388, 505), uv = uvNoCartao('melq', ombro), toca = ease(t, 27.72, 28.0) * (1 - ease(t, 29.65, 30.05));
    const bow = ease(t, 28.08, 28.5) * (1 - ease(t, 29.55, 29.95));
    pessoa('abrao', ax, az, { e: t < 28.3 ? 'calmo' : t < 29.75 ? 'serenoSorri' : 'alegre', blink: false, look: 0, aceno: 14 * bow, ...misturaPose(SOLTO, ORA, bow) }, L);
    pessoa('melq', mx, mz, { e: fala(t, 29.24, 30.2, 'falaAlegre', 'alegre'), blink: false, look: -0.6, ...alvo(-1, MAO_E, uv, toca), armR: 0.2, bendR: 0.12 }, L);
    _toque = toca > 0.5 ? [['melq', 'abrao']] : [];
    luzDeus(LUZ_B[0], LUZ_B[1], ease(t, 27.85, 28.45), ease(t, 27.85, 28.45), 0.7, 0, [0, 0.9]); NUVENS.visible = false;   // céu limpo atrás da coluna (nuvem branca atrás do dourado apagava o contraste)
    { const P = doCartao('abrao', 300, 640), g = glow(P.x, P.y, P.z - 0.15, 1.0, 0.5 * ease(t, 27.95, 28.5)); if (g) g.userData.dono = 'abrao'; }   // brilho quente ATRÁS do cartão de quem recebe
    mesaPosta();
  } else if (t < 31.7) {
    // ——— 19 · "foi o deus altíssimo,": Melquisedeque inteiro, falando calmo, aponta para o alto em "deus" e olha para cima; a luz atrás, ao lado da cabeça ———
    _cena = '19 Deus altíssimo'; _foco = ['melq']; _alt = 0.4; _prot = 'melq';
    L = ambiente(AMB.dia);
    { const d = DIR(0, -0.05, 1), P = [...corpo(M0.x, M0.z, d, 2.15, 0.62)]; camFit(t, 30.25, 31.7, P, null, d, DIR(0.03, -0.05, 1), 40, 0.8, 0.88); }
    const up = ease(t, 30.5, 30.85), ci = ease(t, 30.75, 31.0);
    pessoa('melq', M0.x, M0.z, { e: fala(t, 30.32, 31.5, 'falaAlegre', 'alegre'), blink: false, look: 0, ergue: ci, armL: 0.2, bendL: 0.12, ...alvo(1, MAO_D, APONTA_CEU, up), dedo: up > 0.4 }, L);
    luzDeus(M0.x + 0.5, M0.z - 2.6, 0.8, 1, 1.2);
    mesaPosta();
  } else if (t < 32.85) {
    // ——— 20 · "criador de tudo,": o vale inteiro (céu, morros, oliveiras, ovelhas, Salém); a câmera sobe devagar; a luz vem de fora do quadro ———
    _cena = '20 criador de tudo';
    L = ambiente(AMB.dia);
    camMove(t, 31.7, 32.85, [4.5, 4.0, 15], [4.5, 5.4, 15], [-2, 1.6, -20], [-2, 3.8, -20], 42);
    pessoa('abrao', 0.0, 0.0, { e: 'calmo', blink: false, look: 0.6, ...SENTADO }, L);
    pessoa('melq', M0.x, M0.z, { e: 'alegre', blink: false, look: -0.6, ...misturaPose(APONTA, SOLTO, ease(t, 31.85, 32.45)) }, L);
    mesaPosta(); homens(L, -3.0, -4.2, 14, i => ({ e: 'neutral', look: 0.3 }), 1, 1.3);
    luzDeus(-4, -30, 0.7, 1, 9);
  } else if (t < 35.1) {
    // ——— 21 · "que colocou os inimigos na mão dele.": câmera alta; Abrão abre as mãos em concha e olha para elas;
    //          Melquisedeque, ao lado, estende a palma PARA CIMA na direção das mãos dele em "mão" ———
    _cena = '21 na mão dele'; _foco = ['abrao', 'melq']; _alt = 0.25;
    L = ambiente(AMB.dia);
    const mx = 0.55, mz = -0.2;
    { const d = DIR(-0.15, 0.2, 3.5), P = [...corpo(0, 0, d, 1.95), ...corpo(mx, mz, d, 2.0)]; camFit(t, 32.85, 35.1, P, null, d, DIR(-0.15, 0.2, 3.4), 40, 0.86, 0.88); }
    const ab = ease(t, 33.04, 33.45), ap = ease(t, 33.7, 34.1);
    prepara('abrao', 0.0, 0.0, SENTADO); prepara('melq', mx, mz, {});
    const mao = poseCartao('abrao', 300, 640), uv = uvNoCartao('melq', mao.clone().add(V3(0.16, 0.08, 0)));
    pessoa('abrao', 0.0, 0.0, { e: troca(t, 33.4, 'calmo', 'surprised'), blink: false, look: 0, ...SENTADO, ...misturaPose(SOLTO, CONCHA, ab) }, L);
    pessoa('melq', mx, mz, { e: fala(t, 32.9, 34.8, 'falaAlegre', 'alegre'), blink: false, look: -0.7, armR: 0.2, bendR: 0.12, ...alvo(-1, MAO_E, uv, ap), concha: ap > 0.5 ? 'e' : undefined }, L);
    mesaPosta();
  } else if (t < 38.0) {
    // ——— 22 · "abrão escuta aquilo e, em vez de se achar,": Abrão em pé, as mãos em concha à frente, escuta e assente; em "se achar" balança de leve a cabeça ———
    _cena = '22 escuta e grato'; _foco = ['abrao']; _alt = 0.4;
    L = ambiente(AMB.dia);
    { const d = DIR(-0.2, 0.0, 1.75), P = corpo(0, 0, d, 1.95); camFit(t, 35.1, 40.0, P, null, d, d, 40, 0.8, 0.88); }
    const ac = t > 35.9 && t < 36.6 ? 10 * Math.sin(Math.PI * (t - 35.9) / 0.7) : 0, ng = t > 37.25 && t < 37.95 ? Math.sin((t - 37.25) * 14) * 7 * Math.sin(Math.PI * (t - 37.25) / 0.7) : 0;
    pessoa('abrao', 0.0, 0.0, { e: troca(t, 35.15, 'surprised', 'calmo'), blink: B(t, 1), look: 0.55, aceno: ac, nega: ng, ...CONCHA }, L);
  } else if (t < 40.0) {
    // ——— 23 · "fica humilde, grato,": (o mesmo plano, a câmera continua) Abrão abaixa a cabeça (humilde) e leva as mãos ao peito, sorrindo (grato) ———
    _cena = '22 escuta e grato'; _foco = ['abrao']; _alt = 0.4;
    L = ambiente(AMB.dia);
    { const d = DIR(-0.2, 0.0, 1.75), P = corpo(0, 0, d, 1.95); camFit(t, 35.1, 40.0, P, null, d, d, 40, 0.8, 0.88); }
    const hu = ease(t, 38.36, 38.75), gr = ease(t, 39.1, 39.5);
    pessoa('abrao', 0.0, 0.0, { e: hu > 0.5 ? (gr > 0.5 ? 'serenoSorri' : 'reverente') : 'calmo', blink: false, look: 0.2, bob: -0.01 * hu, aceno: 12 * hu * (1 - gr * 0.5), ...misturaPose(CONCHA, PEITO2, gr) }, L);
  } else if (t < 41.55) {
    // ——— 24 · "como quem entende que não foi só": Abrão, as mãos no peito, abre os olhos e ERGUE a cabeça; a mesma coluna do plano 18 desce atrás dele, contra o céu ———
    _cena = '24 entende'; _foco = ['abrao']; _alt = 0.25; _luzPara = 'abrao';
    L = ambiente(AMB.dia);
    { const d = DIR(0.45, -0.22, 2.9), P = [...corpo(0, 0.75, d, 1.95), V3(0, 2.55, 0.75)]; camFit(t, 40.0, 41.55, P, null, d, DIR(0.42, -0.22, 2.95), 40, 0.6, 0.72); }
    const ci = ease(t, 40.25, 40.6);
    pessoa('abrao', 0.0, 0.75, { e: troca(t, 40.05, 'serenoSorri', 'calmo'), blink: false, look: 0.1, ergue: ci, ...PEITO2 }, L);
    luzDeus(LUZ_B[0], LUZ_B[1], ease(t, 40.3, 40.9), ease(t, 40.3, 40.9), 0.7, 0, [0, 0.9]); NUVENS.visible = false;
  } else if (t < 43.0) {
    // ——— 25 · "força e coragem.": os homens de Abrão; em "força" um ergue o braço dobrado (muque); em "coragem" todos olham para o alto e baixam os braços ———
    _cena = '25 força e coragem';
    L = ambiente(AMB.dia);
    camMove(t, 41.55, 43.0, [-3.0, 1.55, 1.6], [-3.0, 1.55, 1.4], [-3.0, 1.35, -4.2], [-3.0, 1.38, -4.2], 40);
    const fo = ease(t, 41.6, 41.95) * (1 - ease(t, 42.25, 42.7)), cg = ease(t, 42.1, 42.45);
    homens(L, -3.0, -3.0, 18, i => ({ e: 'alegre', look: 0, ergue: cg, ...(i === 4 ? { ...misturaPose(SOLTO, MUQUE, fo), _dz: 0.7 } : {}) }), 1, 1.3);
    luzDeus(-2.6, -9, ease(t, 42.08, 42.6), 1, 1.2);
  } else if (t < 45.2) {
    // ——— 26 · "aí abrão pega tudo que conquistou": Abrão, em pé, se inclina, pega com as duas mãos o cesto que está no caixote
    //          (o cesto vai PELA MÃO, sem salto) e o traz ao peito ———
    _cena = '26 pega tudo'; _foco = ['abrao']; _alt = 0.25;
    L = ambiente(AMB.tarde);
    { const d = DIR(-1.7, 0.4, 3.5), P = [...corpo(0, 0, d, 1.95), ...corpo(CAIXOTE.x, CAIXOTE.z, d, 0.9, 0.3)]; camFit(t, 43.0, 45.2, P, null, d, DIR(-1.6, 0.4, 3.7), 40, 0.86, 0.88); }
    const pega = ease(t, 43.5, 43.78), ergue = ease(t, 43.95, 44.35);
    const lean = -14 * pega * (1 - ergue);
    prepara('abrao', 0.0, 0.0, { lean });
    const C0 = V3(CAIXOTE.x, 0.68, CAIXOTE.z), PEITO_W = doCartao('abrao', 300, 600), Pc = C0.clone().lerp(PEITO_W, ergue);
    const uv = uvNoCartao('abrao', Pc), r0 = uvNoCartao('abrao', C0);
    const sL = ramoDe(ikBaixo(-1, r0[0] - 62, r0[1] + 4), -1), sR = ramoDe(ikBaixo(1, r0[0] + 62, r0[1] + 4), 1);
    const SOLTO_R = { ...ikRamo(-1, MAO_E[0], MAO_E[1], sL), ...ikRamo(1, MAO_D[0], MAO_D[1], sR) };   // [v2] o braço solto já no ramo da pega (o cotovelo não vira)
    const pose = misturaPose(SOLTO_R, { ...ikRamo(-1, uv[0] - 62, uv[1] + 4, sL), ...ikRamo(1, uv[0] + 62, uv[1] + 4, sR) }, pega);
    pessoa('abrao', 0.0, 0.0, { e: 'calmo', blink: B(t, 1), look: -0.5, lean, ...pose }, L);
    if (pega > 0.98) { CESTO_D.position.copy(Pc).add(V3(0, -0.12, 0)); _naMao.push(['cesto', CESTO_D, 'abrao', [-1, 1], -0.12, 0]); }
    mesaPosta();
    homens(L, -3.0, -4.2, 14, i => ({ e: 'neutral', look: 0.3 }), 1, 1.3);
  } else if (t < 47.4) {
    // ——— 27 · "e entrega o dízimo pro melquisedeque,": os dois de frente; o cesto vai das mãos de Abrão às mãos EM CONCHA de Melquisedeque
    //          por um trajeto contínuo (sem salto) e chega em "dízimo"; um homem traz duas ovelhas. Uma parte só: o monte de despojos continua atrás ———
    _cena = '27 dízimo'; _foco = ['abrao', 'melq']; _alt = 0.25; _prot = 'abrao';
    L = ambiente(AMB.tarde);
    const ax = 0.0, az = 0.0, mx = 0.74, mz = -0.32;
    { const d = DIR(-1.0, 0.4, 4.65), P = [...corpo(ax, az, d, 1.95), ...corpo(mx, mz, d, 2.05)]; const c = fitCam(P, d, 40, 0.86, 0.88); camAt(c[0], c[1], 40); }
    prepara('abrao', ax, az, {}); prepara('melq', mx, mz, {});
    const PA = doCartao('abrao', 300, 600), PM = doCartao('melq', 300, 600), mid = PA.clone().lerp(PM, 0.5).add(V3(0, 0.08, 0.05));
    const kk = ease(t, 45.25, 45.84), Pc = kk < 0.5 ? PA.clone().lerp(mid, kk * 2) : mid.clone().lerp(PM, kk * 2 - 1);
    const ua = uvNoCartao('abrao', Pc), um = uvNoCartao('melq', Pc.clone().add(V3(0, -0.08, 0)));
    const ra = uvNoCartao('abrao', PA), rm = uvNoCartao('melq', PM.clone().add(V3(0, -0.08, 0)));
    const aL = ramoDe(ikBaixo(-1, ra[0] - 135, ra[1] + 20), -1), aR = ramoDe(ikBaixo(1, ra[0] + 135, ra[1] + 20), 1);
    const mL = ramoDe(ikBaixo(-1, rm[0] - 85, rm[1] + 42), -1), mR = ramoDe(ikBaixo(1, rm[0] + 85, rm[1] + 42), 1);
    const solta = ease(t, 45.9, 46.3), recebe = ease(t, 45.2, 45.5);
    pessoa('abrao', ax, az, { e: troca(t, 46.3, 'calmo', 'alegre'), blink: B(t, 1), look: 0.6, ...misturaPose({ ...ikRamo(-1, ua[0] - 135, ua[1] + 20, aL), ...ikRamo(1, ua[0] + 135, ua[1] + 20, aR) }, MAOS_PEITO, solta) }, L);
    pessoa('melq', mx, mz, { e: fala(t, 46.4, 47.2, 'falaAlegre', 'alegre'), blink: B(t, 7), look: -0.6, aceno: t > 46.3 && t < 46.9 ? 9 * Math.sin(Math.PI * (t - 46.3) / 0.6) : 0,
      ...misturaPose(SOLTO, { ...ikRamo(-1, um[0] - 85, um[1] + 42, mL), ...ikRamo(1, um[0] + 85, um[1] + 42, mR), concha: true }, recebe) }, L);
    CESTO_D.visible = true; CESTO_D.position.copy(Pc).add(V3(0, -0.12, 0));
    const dono = t < 45.6 ? 'abrao' : 'melq'; _naMao.push(['cesto', CESTO_D, dono, [-1, 1], -0.12 - (dono === 'melq' ? -0.0 : 0), 0.08]);
    _dar = { nome: 'cesto do dízimo', obj: CESTO_D, desde: 45.25, palavra: 45.84, dono, recebe: 'melq' };
    _entrega = { nome: 'cesto do dízimo', obj: CESTO_D, k: 'melq', t: 45.84, folga: 0.1 };
    _obj = ['cesto do dízimo', [CESTO_D]]; _objMin = t > 45.3 && t < 46.4 ? 0.10 : 0; _objBox = ['cesto do dízimo', [CESTO_D]];
    // as duas ovelhas do dízimo, trazidas por um homem (andam de verdade, ≥ 0,8 m/s)
    const ko = clamp((t - 45.3) / 1.2), anda = ko > 0 && ko < 1;
    andaOvelha(OV_DIZ[0], t, lerp(-1.9, 1.35, ko), -1.05, 0, anda); andaOvelha(OV_DIZ[1], t + 0.3, lerp(-2.5, 0.85, ko), -1.45, 0, anda);
    fig(HOMENS_D[2], { e: 'alegre', blink: false, look: 0.5, ...(anda ? passo(t, 7) : {}) }, lerp(-3.0, 0.2, ko), -1.9, L);
    mesaPosta();
  } else if (t < 50.8) {
    // ——— 28 · "tipo um “eu reconheço o que acabou de acontecer aqui”.": Abrão de perto, mão no peito, fala sorrindo e assente ———
    _cena = '28 eu reconheço'; _foco = ['abrao']; _alt = 0.4;
    L = ambiente(AMB.tarde);
    camMove(t, 47.4, 50.8, [-0.1, 1.5, 3.1], [-0.1, 1.5, 2.85], [0.0, 1.33, 0.0], [0.0, 1.33, 0.0], 40);
    const mp = ease(t, 47.5, 47.9), ac = t > 49.0 && t < 49.6 ? 9 * Math.sin(Math.PI * (t - 49.0) / 0.6) : 0;
    pessoa('abrao', 0.0, 0.0, { e: fala(t, 48.24, 50.5, 'falaAlegre', 'alegre'), blink: B(t, 1), look: 0.25, aceno: ac, ...misturaPose(MAOS_PEITO, PEITO, mp) }, L);
  } else if (t < 53.1) {
    // ——— 29 · "e fica esse clima de comunhão no ar,": fim de tarde; Abrão (baixando a mão do peito), Ló e Melquisedeque perto da mesa de pedra (pão, vinho, copos);
    //          os homens atrás, tranquilos ———
    _cena = '29 comunhão'; _foco = ['abrao', 'melq']; _alt = 0.25;
    L = ambiente(AMB.tarde2);
    { const d = DIR(0, 0.25, 1), P = [...corpo(0, 0, d, 1.95), ...corpo(M0.x, M0.z, d, 2.05), ...corpo(-0.75, -0.6, d, 1.95)]; camFit(t, 50.8, 53.1, P, null, d, DIR(0, 0.22, 1), 40, 0.84, 0.86); }
    pessoa('abrao', 0.0, 0.0, { e: 'alegre', blink: B(t, 1), look: 0.5, ...misturaPose(PEITO, MAOS_PEITO, ease(t, 50.9, 51.3)) }, L);
    pessoa('melq', M0.x, M0.z, { e: 'alegre', blink: B(t, 7), look: -0.5 }, L);
    pessoa('lo', -0.75, -0.6, { e: 'alegre', blink: B(t, 3), look: 0.6, ...MAOS_PEITO }, L);
    mesaPosta(true); CESTO_D.position.set(M0.x + 0.6, 0, M0.z - 0.3);
    homens(L, -2.4, -3.6, 16, i => ({ e: 'alegre', look: 0.3 }), 1, 1.3);
  } else if (t < 54.2) {
    // ——— 30 · "pão e vinho,": a mesa de perto: o pão, a jarra de vinho e os copos ———
    _cena = '30 pão e vinho na mesa';
    L = ambiente(AMB.tarde2);
    mesaPosta(true);
    { const d = DIR(-0.1, 0.75, 1.1), P = [PAO, JARRA, COPO, COPO2].flatMap(o => { const b = new THREE.Box3().setFromObject(o); return [b.min, b.max]; }); camFit(t, 53.1, 54.2, P, null, d, DIR(-0.1, 0.8, 1.05), 40, 0.72, 0.6); }
    _objBox = ['pão, vinho e copos', [PAO, JARRA, COPO, COPO2]];
    _obj = ['pão e vinho', [PAO, JARRA]]; _objMin = 0.25;
  } else if (t < 55.9) {
    // ——— 31 · "bênção e respeito,": Melquisedeque, AO LADO (cabeças a ≥ 25% da largura), põe a mão no braço de Abrão; Abrão inclina a cabeça PARA A FRENTE
    //          (longe dele) e junta as mãos (respeito) ———
    _cena = '31 bênção e respeito'; _foco = ['abrao', 'melq']; _alt = 0.25; _cabecas = [['abrao', 'melq']];
    L = ambiente(AMB.tarde2);
    const ax = -0.4, az = 0.3, mx = 0.36, mz = 0.38;
    { const d = DIR(0, 0.35, 3.95), P = [...corpo(ax, az, d, 1.95), ...corpo(mx, mz, d, 2.05)]; const c = fitCam(P, d, 40, 0.84, 0.88); camAt(c[0], c[1], 40); }
    prepara('abrao', ax, az, {}); prepara('melq', mx, mz, {});
    const braco = poseCartao('abrao', 405, 575), uv = uvNoCartao('melq', braco), toca = ease(t, 54.3, 54.7), rs = ease(t, 54.8, 55.25);
    pessoa('abrao', ax, az, { e: rs > 0.5 ? 'serenoSorri' : 'alegre', blink: false, look: 0, aceno: 14 * rs, bob: -0.006 * rs, ...misturaPose(MAOS_PEITO, ORA, rs) }, L);
    pessoa('melq', mx, mz, { e: 'alegre', blink: B(t, 7), look: -0.6, ...alvo(-1, MAO_E, uv, toca), armR: 0.2, bendR: 0.12 }, L);
    _toque = toca > 0.5 ? [['melq', 'abrao']] : [];
  } else if (t < 58.2) {
    // ——— 32 · "como se por um instante a vitória virasse": os homens comemoram de braços para o alto (vitória) e, em "virasse", vão baixando os braços ———
    _cena = '32 vitória'; _foco = ['lo']; _alt = 0.25;
    L = ambiente(AMB.tarde2);
    camAt([-2.9, 1.55, 3.4], [-2.9, 1.3, -3.6], 40);
    const vit = ease(t, 56.0, 56.4), baixa = ease(t, 57.6, 58.15);
    pessoa('lo', -2.9, 0.4, { e: baixa > 0.5 ? 'calmo' : 'alegre', blink: B(t, 3), look: 0, ...misturaPose(SOLTO, ALEGRIA, vit * (1 - baixa)) }, L);
    homens(L, -2.6, -2.6, 18, i => ({ e: baixa > 0.5 ? 'calmo' : 'alegre', look: 0, ...misturaPose(SOLTO, ALEGRIA, clamp(vit * 1.2 - i * 0.02) * (1 - baixa)) }), 1, 1.3);
  } else if (t < 60.2) {
    // ——— 33 · "silêncio e presença.": todos quietos; Abrão e Melquisedeque de olhos fechados (oração); em "presença" a luz desce atrás deles ———
    _cena = '33 silêncio e presença'; _foco = ['abrao', 'melq']; _alt = 0.25; _ora = true;
    L = ambiente(AMB.tarde2);
    camMove(t, 58.2, 60.2, [0.4, 1.7, 5.4], [0.4, 1.7, 5.15], [0.4, 1.15, -0.2], [0.4, 1.17, -0.2], 40);
    const fe = ease(t, 58.3, 58.7);
    pessoa('abrao', 0.0, 0.0, { e: fe > 0.5 ? 'sereno' : 'calmo', blink: false, look: 0, ...misturaPose(SOLTO, ORA, fe) }, L);
    pessoa('melq', M0.x, M0.z, { e: fe > 0.5 ? 'sereno' : 'calmo', blink: false, look: 0, ...misturaPose(SOLTO, ORA, fe) }, L);
    mesaPosta(true); CESTO_D.position.set(M0.x + 0.6, 0, M0.z - 0.3);
    homens(L, -2.4, -3.6, 16, i => ({ e: 'calmo', look: 0 }), 1, 1.3);
    luzDeus(0.45, -3.0, ease(t, 58.9, 59.6), ease(t, 58.96, 59.6), 2.6);
  } else if (t < 62.5) {
    // ——— 34 · "tem encontro que dura poucos minutos,": câmera FIXA; os dois abrem os olhos e soltam as mãos; Melquisedeque vai embora andando de lado
    //          (olhando e inclinado para onde vai), passa NA FRENTE da mesa e SAI pela borda direita; Abrão fica olhando, a mão no peito ———
    _cena = '34 poucos minutos'; _partida = ['melq'];
    L = ambiente(AMB.por);
    camAt([1.0, 1.5, 8.6], [1.0, 1.1, -0.2], 40);
    const k = clamp((t - 60.6) / 1.75), x = lerp(0.75, 3.6, k), sol = ease(t, 60.25, 60.6);
    _foco = x < 1.7 ? ['melq', 'abrao'] : ['abrao']; _alt = 0.25; _saindo = ['melq'];
    pessoa('abrao', 0.0, 0.6, { e: troca(t, 60.4, 'sereno', 'calmo'), blink: B(t, 1), look: 0.6, ...misturaPose(ORA, PEITO, sol) }, L);
    pessoa('melq', x, 1.15, { e: troca(t, 60.4, 'sereno', 'alegre'), blink: B(t, 7), look: k > 0 ? 1 : 0.4, lean: 7 * ease(t, 60.5, 60.8), ...misturaPose(ORA, SOLTO, sol), ...(k > 0 && k < 1 ? passo(t, 7) : {}) }, L);
    CESTO_D.position.set(M0.x + 0.6, 0, M0.z - 0.3);
  } else {
    // ——— 35 · "mas mexe com a gente como se tivesse reorganizado tudo por dentro.": Abrão de perto, mão no peito; um brilho suave ATRÁS do peito
    //          (glow 3D atrás do cartão, em rampa) e a câmera se afasta devagar para o pôr do sol ———
    _cena = '35 por dentro'; _foco = ['abrao']; _alt = 0.25;
    L = ambiente(AMB.por);
    camMove(t, 62.5, DUR, [-0.1, 1.5, 3.1], [-0.1, 1.75, 4.9], [0.0, 1.3, 0.0], [0.0, 1.2, 0.0], 40);
    const mp = ease(t, 62.6, 63.0), br = ease(t, 62.72, 63.6);
    pessoa('abrao', 0.0, 0.0, { e: 'calmo', blink: B(t, 1), look: 0.1, ...PEITO }, L);
    const P = doCartao('abrao', 300, 560); const g = glow(P.x, P.y, P.z - 0.12, 0.9, 0.55 * br); if (g) g.userData.dono = 'abrao';
    mesaPosta(true);
  }

  if (T) testeQuebra(T, t);   // só nos testes da AUDIT (?teste=…): cada caso PRECISA falhar
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  FIG.forEach(f => { if (f.m.visible) f.m.rotation.set(0, yawDe(f.m), 0); });
  ceu.position.copy(cam.position); ESTRELAS.position.copy(cam.position);
  if (_semBrilho) EFEITOS.forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra (rodados com uma cópia do audit.mjs que aceita ?teste=… e um trecho de tempo)
function testeQuebra(T, t) {
  const c = k => cards[k].m;
  if (T === 'cortado' && _cena.startsWith('07')) c('abrao').position.x += 0.9;
  if (T === 'planoCurto' && _cena.startsWith('07') && t > 10.0 && t < 10.3) _cena = '07b curto';
  if (T === 'citado' && _cena.startsWith('08') && t > 13.0) _foco = ['abrao'];
  if (T === 'sentadoBaixo' && _cena.startsWith('15')) camAt([0.4, 1.4, 4.2], [0.4, 1.0, -0.2], 40);
  if (T === 'brilho' && _cena.startsWith('16')) { const k = ease(t, 24.0, 24.3); glow(cam.position.x, cam.position.y, cam.position.z - 1, 6, k); glow(cam.position.x, cam.position.y, cam.position.z - 1.01, 6, k); }
  // [065] regras novas
  if (T === 'tochaPisca' && _cena.startsWith('03')) TGLOW.forEach((m, i) => { if (m.visible) m.material.opacity = TOCHA_OP * (0.75 + 0.25 * Math.sin(t * 17 + i)); });
  if (T === 'rostoAtras' && _cena.startsWith('08') && t > 13.0) { c('melq').position.set(ROCHAO_P.x, 0, ROCHAO_P.z - 1.6); }
  if (T === 'soltoMao' && _cena.startsWith('12')) PAO.position.x += 0.4;
  if (T === 'entregaLonge' && _cena.startsWith('27') && t > 45.84) CESTO_D.position.x -= 0.6;
  if (T === 'semConcha' && _cena.startsWith('27') && t > 45.84) _pose.melq.concha = undefined;
  if (T === 'toqueAtras' && _cena.startsWith('31')) c('melq').position.z = -0.3;
  // [v2] regras 43–83: cada caso PRECISA falhar
  const A = k => _pose[k] && _pose[k].arms;
  if (T === 'ceuFaixa' && _cena.startsWith('08')) skyMat.uniforms.hor.value.setRGB(0.45, 0.45, 0.46);
  if (T === 'cabecaFora' && _cena.startsWith('12')) { camAt([0, 0.9, 1.6], [0, 0.5, -0.3], 40); c('melq').visible = false; _foco = []; _alt = 0; }
  if (T === 'fatia' && _cena.startsWith('29')) c('lo').position.x -= 1.0;
  if (T === 'cotoveloVira' && _cena.startsWith('07') && Math.round(t * 30) % 2 && A('abrao')) { const P = A('abrao'), m = bracoPos(P, 1).mao; Object.assign(P, ikRamo(1, m[0], m[1], -ramoDe(P, 1))); }
  if (T === 'darSalta' && _cena.startsWith('27') && t >= 45.5) CESTO_D.position.x += 0.4;
  if (T === 'darSemDono' && _cena.startsWith('27') && _dar) _dar.dono = 'lo';
  if (T === 'recebeSemConcha' && _cena.startsWith('27') && t > 45.6) _pose.melq.concha = undefined;
  if (T === 'objCortado' && _cena.startsWith('13')) camAt([cam.position.x + 0.7, cam.position.y, cam.position.z], [_alvo.x + 0.7, _alvo.y, _alvo.z], cam.fov);
  if (T === 'piscaChave' && _cena.startsWith('27')) _pose.abrao.blink = true;
  if (T === 'bracosX' && _cena.startsWith('28') && A('abrao')) Object.assign(A('abrao'), ikRamo(-1, 390, 540, -1), ikRamo(1, 210, 540, 1));
  if (T === 'palmaVertical' && _cena.startsWith('28')) _pose.abrao.palmas = 'd';
  if (T === 'cintura' && _cena.startsWith('28') && A('abrao')) Object.assign(A('abrao'), ikRamo(1, 405, 650, 1));
  if (T === 'luzCone' && _cena.startsWith('18')) { COLUNA.position.x = cards.melq.m.position.x; }
  if (T === 'luzBorda' && _cena.startsWith('19')) COLUNA.position.x += 3;
  if (T === 'luzPoca' && _cena.startsWith('24')) LUZCHAO.position.x += 2;
  if (T === 'corteMaos' && _cena.startsWith('28') && A('abrao')) Object.assign(A('abrao'), ALEGRIA);
  if (T === 'jumpCut' && _cena.startsWith('11')) { const d0 = DIR(1.55, -0.3, 2.85), cc = fitCam(corpo(MAP.x, MAP.z, d0, 2.0), DIR(1.45, -0.3, 2.95), 40, 0.86, 0.86); camAt(cc[0], cc[1], 40); }
  if (T === 'tituloPequeno' && _cena.startsWith('18')) camAt([cam.position.x, cam.position.y + 1.5, cam.position.z + 3], [_alvo.x, _alvo.y, _alvo.z], cam.fov);
  if (T === 'sentado' && _cena.startsWith('15') && _pose.abrao) _pose.abrao.sd = 1;
  if (T === 'cabecasJuntas' && _cena.startsWith('31')) { c('melq').position.x = c('abrao').position.x + 0.3; }
  if (T === 'maoLonge' && _cena.startsWith('13')) PAO.position.x -= 0.35;
  if (T === 'luzContraste' && _cena.startsWith('18')) COLUNA.material.color.setRGB(0.12, 0.12, 0.12);
  if (T === 'faixaLisa' && _cena.startsWith('04') && CHAO_N) { CHAO_N.material.map = null; CHAO_N.material.needsUpdate = true; scene.traverse(o => { if (o.isMesh && o.geometry.type === 'BoxGeometry' && o.position.x === NX && o.material.map) { o.material.map = null; o.material.needsUpdate = true; } }); }
  if (T === 'saltoBrilho' && _cena.startsWith('20')) { hemi.intensity *= 4; key.intensity *= 4; }
  if (T === 'ajoelhadoRaso' && _cena.startsWith('29')) _pose.abrao.aj = 1;
  if (T === 'partidaCurta' && _cena.startsWith('34')) c('melq').position.x = 0.5 + 0.3 * clamp((t - 60.6) / 1.6);
}
window.DUR = DUR;
window.render = render;
function lumPt(q, h = 14) { if (!q) return null; const gl = R.getContext(), px = Math.round((q[0] + 1) / 2 * W), py = Math.round((q[1] + 1) / 2 * H); if (px - h < 0 || px + h >= W || py - h < 0 || py + h >= H) return null;
  const b = new Uint8Array(4 * 4 * h * h); gl.readPixels(px - h, py - h, 2 * h, 2 * h, gl.RGBA, gl.UNSIGNED_BYTE, b); let s = 0; for (let i = 0; i < b.length; i += 4) s += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; return s / (b.length / 4); }
// [rev v66 · 7] faixas de 5% da altura ABAIXO do horizonte sem textura (max−min da luminância < 5) somando > 35% da altura = ERRO (usa o _buf do brilhoQuadro)
function faixaLisa(horiz) { let lisa = 0; for (let f = 0; f < 20; f++) { const y0 = Math.floor(f * H / 20), yc = (f + 0.5) / 20 * 2 - 1; if (yc > horiz) continue; const ls = [];
    for (let y = y0 + 2; y < y0 + H / 20 - 2; y += 6) for (let x = 4; x < W - 4; x += 12) { const i = 4 * (y * W + x); ls.push(0.299 * _buf[i] + 0.587 * _buf[i + 1] + 0.114 * _buf[i + 2]); }
    ls.sort((a, b) => a - b); const p20 = ls[Math.floor(ls.length * 0.2)], p80 = ls[Math.floor(ls.length * 0.8)];   // a MAIOR parte da faixa lisa (gente e objetos não salvam o chão liso)
    if (p80 - p20 < 5) lisa++; } return lisa * 0.05; }
let _brAnt = null;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco); const lc = r.luzPt ? lumPt(r.luzPt, 7) : null, lb = r.luzPt ? (() => { _semBrilho = true; render(t); const v = lumPt(r.luzPt, 7); _semBrilho = false; render(t); return v; })() : null;
  if (lb !== null && lc !== null) r.luzContraste = Math.round(lc - lb);
  if (lb !== null && lc !== null && lc - lb < 40) r.caixas.push(`LUZ atrás de quem recebe sem contraste: +${(lc - lb).toFixed(0)} (< 40)`);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro(); { const fl = faixaLisa(r.horiz ?? -1); if (fl > 0.35) r.caixas.push(`FAIXA SEM TEXTURA no chão: ${(fl * 100).toFixed(0)}% da altura (> 35%)`); }
  if (_brAnt && t - _brAnt.t > 0.001 && t - _brAnt.t < 0.04 && _brAnt.cena !== r.cena && Math.abs(r.brilho - _brAnt.br) > 40) r.caixas.push(`SALTO DE BRILHO no corte ${_brAnt.cena} → ${r.cena}: ${_brAnt.br.toFixed(0)} → ${r.brilho.toFixed(0)}`); if (!_brAnt || Math.abs(t - _brAnt.t) > 0.001) _brAnt = { t, cena: r.cena, br: r.brilho, noite: _ambNoite }; { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); } if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`); r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
