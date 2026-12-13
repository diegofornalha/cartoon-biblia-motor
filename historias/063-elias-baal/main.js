// 063 · Elias e os profetas de Baal (narração 060_elias-profetas-baal.mp3, 96,24 s; a última palavra termina em 96,32) — estilo Cartoon 3D.
// 1 Reis 18. Sem texto, letras ou números. Deus aparece SÓ como luz: a coluna de luz e fogo que desce em rampa (sem clarão).
// Conteúdo infantil: os profetas NÃO se cortam (só pulam, gritam e dançam em volta do altar); a morte dos profetas NÃO aparece
// (em "prender" eles só descem o monte, de cabeça baixa, acompanhados; em "mortos" a câmera fica com Elias no alto, ao pôr do sol).
// Aproveitado da 014-elias: Elias (mesmo visual), o altar de 12 pedras com valeta, o altar de Baal, os chapéus dos profetas, a coluna e as labaredas.
// A AUDIT é a de 061-romanos5 (mão no rosto alheio, céu cinza, porta, inclinação real), com regras novas: figurante na frente do rosto de um nomeado
// e coluna de fogo/luz na frente do rosto de um nomeado.
// Lugares: topo do Carmelo (x = 0, platô no alto de um monte), o vale do ribeiro de Quisom com o Carmelo ao fundo (x = 200).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 96.4;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
// fala: A e B SEMPRE com os mesmos olhos e sobrancelhas (falaFirme↔firme, falaAlegre↔alegre, falaCorajoso↔corajoso)
const fala = (t, a, b, A, B) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#f0dcc0', 60, 260);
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
for (let i = 0; i < 16; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, 200][i % 2];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + (((i / 2) | 0) - 3.5) * 40 + rnd(i) * 10, 46 + rnd(i * 7) * 14, -140 - rnd(i * 3) * 40);
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b0a896'), toon('#a09886'), toon('#bcb4a2'), toon('#9a907c')];
const OBST = [];    // [045/048] objetos sólidos: { x, z, r } (círculo no chão) ou { m } (caixa do objeto); nenhum cartão dentro
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { OBST.push({ x, z, r: r * 1.25, o: 'rocha' }); const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1, y0 = 0) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#8a8a4a', '#7a7a40', '#9a9a5a'][k])), x + (k - 1) * 0.22 * s, y0 + 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function oliveira(x, z, s = 1, y0 = 0) {
  OBST.push({ x, z, r: 0.24 * s, o: 'oliveira' });
  const tr = add(scene, new THREE.Mesh(cil(0.13 * s, 0.24 * s, 1.5 * s, 8), toon('#7a5a3a')), x, y0 + 0.75 * s, z, 0.025); tr.rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 1.9, 0.85], [-0.7, 1.65, 0.6], [0.72, 1.7, 0.65], [0.1, 2.4, 0.55]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon(['#8a9a6a', '#7a8c5e', '#94a476'][Math.abs(Math.round(dx * 3)) % 3])), x + dx * s, y0 + dy * s, z, 0.03).scale.set(1.25, 0.75, 1);
}
function tufo(x, z, cor = '#b8a050') { for (let k = 0; k < 4; k++) { const c = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.35, 4), toon(cor)), x + (k - 1.5) * 0.06, 0.15, z, 0.01); c.rotation.z = (k - 1.5) * 0.3; } }

// ——— TOPO DO CARMELO (x = 0): platô plano de raio 14 no alto de um monte; em volta, a encosta desce até o vale (y = −22) e o mar ao fundo ———
{ const prof = [[0, 0], [14, 0], [15.5, -0.4], [19, -2.6], [26, -7.5], [36, -13.5], [50, -19], [66, -22]].map(([r, y]) => new THREE.Vector2(r, y));
  const tx = chaoTx('#c8b27a', 40); const m = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), toon('#ffffff', { map: tx, side: THREE.DoubleSide })); m.rotation.y = 0; add(scene, m, 0, 0, 0, 0);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(14.2, 64).rotateX(-Math.PI / 2), toon('#ffffff', { map: chaoTx('#c8b27a', 14) })), 0, 0.002, 0, 0);
  const vale = new THREE.Mesh(new THREE.PlaneGeometry(900, 700).rotateX(-Math.PI / 2), toon('#b8b878')); add(scene, vale, 0, -22.05, -100, 0);
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(1200, 300).rotateX(-Math.PI / 2), toon('#4a8ac0', { fog: false })); add(scene, mar, 0, -21.9, -320, 0);
  for (const [x, z, r, h, c] of [[-70, -150, 40, 14, '#a8ac7a'], [60, -170, 50, 18, '#b0ac80'], [130, -120, 30, 10, '#b4a878'], [-140, -110, 34, 11, '#a8a474']]) { const mm = add(scene, new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon(c)), x, -22, z, 0); mm.scale.y = h / r; }
  // pedras e tufos no platô (longe das áreas de ação)
  for (let i = 0; i < 14; i++) { const a = rnd(i * 4 + 1) * Math.PI * 2, r = 8 + rnd(i * 6 + 2) * 5; rocha(Math.cos(a) * r, Math.sin(a) * r, 0.3 + rnd(i) * 0.35, i); }
  for (let i = 0; i < 26; i++) { const a = rnd(i * 8 + 3) * Math.PI * 2, r = 6 + rnd(i * 9 + 4) * 7; tufo(Math.cos(a) * r, Math.sin(a) * r); }
  oliveira(-8.5, -6.5, 1.1); oliveira(9.5, -7.5, 1.0); oliveira(-11, 2.5, 0.9); oliveira(11.5, 1.5, 1.0);
  arbusto(-6, -8.5, 0.7); arbusto(7.2, -9.5, 0.7); arbusto(-9.8, -2.2, 0.6);
}

// ——— VALE DO RIBEIRO DE QUISOM (x = 200): o Carmelo ao fundo, o ribeiro atravessa o vale ———
const QX = 200;
const QZ = -3.2;   // linha do ribeiro
{ add(scene, new THREE.Mesh(box(220, 0.06, 220), toon('#ffffff', { map: chaoTx('#bcc07e', 60) })), QX, -0.03, -40, 0);
  const pts = [[24, 0], [17, 3], [11, 7.5], [7, 11.5], [4, 14.6], [1.6, 16.2], [0, 16.5]].map(([r, y]) => new THREE.Vector2(r, y));
  add(scene, new THREE.Mesh(new THREE.LatheGeometry(pts, 48), toon('#a89c68')), QX - 4, 0, -46, 0.1);
  add(scene, new THREE.Mesh(new THREE.LatheGeometry([[14, 0], [9, 3], [4, 5.5], [0, 6]].map(([r, y]) => new THREE.Vector2(r, y)), 32), toon('#b0a470')), QX + 20, 0, -40, 0.08);
  // o ribeiro: faixa de água sinuosa com pedrinhas nas margens
  for (let i = 0; i < 40; i++) { const x = QX - 30 + i * 1.5, z = QZ + Math.sin(i * 0.35) * 0.6;
    const seg = add(scene, new THREE.Mesh(box(1.7, 0.04, 1.3), toon('#4a9ad8')), x, 0.02, z, 0); seg.rotation.y = -Math.cos(i * 0.35) * 0.2;
    if (i % 2 === 0) add(scene, new THREE.Mesh(box(0.22, 0.01, 0.05), new THREE.MeshBasicMaterial({ color: '#a8daf6' })), x + rnd(i) * 0.5, 0.05, z + (rnd(i * 3) - 0.5) * 0.5, 0);
    for (const s of [-1, 1]) add(scene, new THREE.Mesh(esfera(0.1 + rnd(i * 5 + s) * 0.08, 8, 6), pedraMat[i % 4]), x + rnd(i * 7 + s) * 0.8, 0.04, z + s * (0.72 + rnd(i) * 0.08), 0.012).scale.y = 0.5; }
  for (const [x, z, s] of [[-7, -7, 1.0], [6, -8.5, 1.1], [-12, -11, 1.0], [12, -12, 0.9], [-4, 2.5, 0.9], [9, 2, 1.0]]) oliveira(QX + x, z, s);
  for (const [x, z, s] of [[-2.8, -1.2, 0.6], [3.6, -1.0, 0.5], [-5.5, -5.2, 0.6]]) arbusto(QX + x, z, s);
}

// ——— os dois altares (do 014-elias) ———
const EAX = -1.2, EAZ = -0.4;   // altar de Elias (12 pedras, valeta em volta)
const BAX = 2.6, BAZ = -1.4;    // altar de Baal (bloco vermelho enfeitado)
function lenha(g, y) { const L = []; for (let i = 0; i < 5; i++) { const m = add(g, new THREE.Mesh(cil(0.07, 0.07, 1.0, 8), toon(i % 2 ? '#8a5a30' : '#7a4a26')), -0.32 + i * 0.16, y + 0.07 + (i % 2) * 0.04, 0, 0.02); m.rotation.x = Math.PI / 2; L.push(m); } for (let i = 0; i < 2; i++) { const m = add(g, new THREE.Mesh(cil(0.065, 0.065, 0.9, 8), toon('#6a4022')), 0, y + 0.2, -0.18 + i * 0.36, 0.02); m.rotation.z = Math.PI / 2; L.push(m); } return L; }
function carne(g, y) { // a oferta: dois pedaços de carne (rosados, com o osso branco aparecendo)
  const o = new THREE.Group(); o.position.set(0, y, 0); g.add(o); const mats = [];
  for (const [dx, dz, r] of [[-0.14, 0.02, 0.17], [0.16, -0.04, 0.15]]) {
    const mt = toon('#d0605a'); mats.push([mt, new THREE.Color('#d0605a')]);
    const b = add(o, new THREE.Mesh(esfera(r, 16, 12), mt), dx, 0.2, dz, 0.022); b.scale.set(1.3, 0.75, 0.9);
    const os = add(o, new THREE.Mesh(cil(0.03, 0.03, 0.2, 8), toon('#f4ecd8')), dx + r * 1.2, 0.22, dz, 0.012); os.rotation.z = Math.PI / 2;
    add(o, new THREE.Mesh(esfera(0.045, 8, 6), toon('#f4ecd8')), dx + r * 1.2 + 0.1, 0.22, dz, 0.01);
  }
  return { o, mats };
}
const PH = 0.42, TOPO_ALTAR = 2 * PH;
const SLOT = i => { const L = i < 6 ? 0 : 1, j = i % 6; return [-0.41 + (j % 3) * 0.41, PH / 2 + L * PH, -0.2 + Math.floor(j / 3) * 0.4]; };   // centro da pedra i (local do altar)
// [revisão 064] altar derrubado: as pedras 7 e 10 (meio) ficam; 6, 9 (esquerda) e 8, 11 (direita) estão caídas em dois montes de entulho ao lado (PILHA_E, PILHA_D)
const MOVEIS = [6, 9, 8, 11];
const ALT_E = (() => {
  const g = new THREE.Group(); g.position.set(EAX, 0, EAZ); scene.add(g);
  const queimado = new THREE.Mesh(new THREE.CircleGeometry(0.82, 40).rotateX(-Math.PI / 2), toon('#3e3430')); add(g, queimado, 0, 0.012, 0, 0); queimado.scale.set(1.2, 1, 0.9);
  const VAL = Array.from({ length: 48 }, (_, i) => { const m = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.12, 3, 1, i / 48 * Math.PI * 2, Math.PI * 2 / 48 + 0.01).rotateX(-Math.PI / 2), toon('#6a4a30')); add(g, m, 0, 0.016, 0, 0); m.scale.set(1.15, 1, 0.85); return m; });
  const agua = new THREE.Mesh(new THREE.RingGeometry(0.98, 0.99, 48).rotateX(-Math.PI / 2), toon('#4aa0e0')); add(g, agua, 0, 0.026, 0, 0); agua.scale.set(1.15, 1, 0.85);
  const pedras = [], mats = [];
  for (let i = 0; i < 12; i++) { const [x, y, z] = SLOT(i), cor = ['#a8a49a', '#9a968c', '#b4aea2'][i % 3];
    const mt = toon(cor); mats.push([mt, new THREE.Color(cor)]);
    const m = add(g, new THREE.Mesh(box(0.4, PH, 0.38), mt), x, y, z, 0.025); m.rotation.y = (rnd(i) - 0.5) * 0.2; pedras.push(m); }
  const lenhaL = lenha(g, TOPO_ALTAR), of = carne(g, TOPO_ALTAR + 0.08);
  const cinza = add(g, new THREE.Mesh(esfera(0.5, 18, 10), toon('#5a5250')), 0, 0, 0, 0.025); cinza.scale.set(1.2, 0.22, 0.85);
  const brasas = Array.from({ length: 14 }, (_, i) => add(g, new THREE.Mesh(esfera(0.045 + rnd(i * 3) * 0.03, 8, 6), new THREE.MeshBasicMaterial({ color: i % 3 ? '#ff8a3a' : '#ffc060' })), (rnd(i * 7) - 0.5) * 1.1, 0.1, (rnd(i * 11) - 0.5) * 0.7, 0));   // [revisão 064] brasas espalhadas no monte de cinza
  OBST.push({ m: pedras[0], o: 'altar de Elias' }, { m: pedras[5], o: 'altar de Elias' }, { m: pedras[2], o: 'altar de Elias' }, { m: pedras[3], o: 'altar de Elias' });
  return { g, pedras, mats, lenhaL, of, agua, cinza, VAL, queimado, brasas };
})();
// os dois montes de entulho (caixas de pedra baixa, topo em 0,55) onde estão as pedras caídas
const entulhoMat = toon('#9a8c78');
function entulho(x, z, rot) { const m = add(scene, new THREE.Mesh(box(0.5, 0.55, 0.8), entulhoMat), x, 0.275, z, 0.03); m.rotation.y = rot; OBST.push({ m, o: 'entulho' }); return m; }
const PILHA_E = entulho(EAX - 1.62, EAZ + 0.05, 0.08), PILHA_D = entulho(EAX + 1.38, EAZ - 1.0, -0.12);
const NAPILHA = { 6: V3(EAX - 1.62, 0.55 + PH / 2, EAZ - 0.14), 9: V3(EAX - 1.6, 0.55 + PH / 2, EAZ + 0.25), 8: V3(EAX + 1.36, 0.55 + PH / 2, EAZ - 1.2), 11: V3(EAX + 1.4, 0.55 + PH / 2, EAZ - 0.8) };
const ALT_B = (() => {
  const g = new THREE.Group(); g.position.set(BAX, 0, BAZ); scene.add(g);
  const bl = add(g, new THREE.Mesh(box(1.12, 0.6, 0.74), toon('#b8584a')), 0, 0.3, 0, 0.03);
  add(g, new THREE.Mesh(box(1.18, 0.1, 0.8), toon('#e8b030')), 0, 0.56, 0, 0.02);
  add(g, new THREE.Mesh(new THREE.CircleGeometry(0.12, 20), toon('#ffd040')), 0, 0.3, 0.375, 0.015);
  lenha(g, 0.6); carne(g, 0.68);
  OBST.push({ m: bl, o: 'altar de Baal' });
  return { g };
})();
// os dois bois (antes de virarem oferta): corpo, cabeça, chifres, pernas e rabo
function boi(x, z, rot, cor) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g);
  add(g, new THREE.Mesh(esfera(0.42, 18, 12), toon(cor)), 0, 0.78, 0, 0.03).scale.set(1.55, 0.95, 0.9);
  const cab = add(g, new THREE.Mesh(esfera(0.23, 16, 12), toon(cor)), 0.72, 0.95, 0, 0.03); cab.scale.set(1.15, 1, 0.95);
  add(g, new THREE.Mesh(esfera(0.13, 12, 10), toon('#e8b8a0')), 0.92, 0.88, 0, 0.02).scale.set(0.9, 0.8, 1.1);
  for (const s of [-1, 1]) { const c = add(g, new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.24, 8), toon('#f2ead8')), 0.7, 1.16, s * 0.17, 0.015); c.rotation.x = s * 0.9; c.rotation.z = -0.3;
    add(g, new THREE.Mesh(esfera(0.05, 8, 6), toon(INK)), 0.86, 1.0, s * 0.12, 0); }
  for (const [dx, dz] of [[-0.4, -0.18], [-0.4, 0.18], [0.38, -0.18], [0.38, 0.18]]) add(g, new THREE.Mesh(cil(0.07, 0.06, 0.5, 8), toon(cor)), dx, 0.27, dz, 0.02);
  const r = add(g, new THREE.Mesh(cil(0.02, 0.02, 0.45, 6), toon(cor)), -0.72, 0.72, 0, 0.012); r.rotation.z = -0.5;
  OBST.push({ x, z, r: 0.6, o: 'boi' });
  return g;
}
const BOIS = [boi(-0.45, -1.0, Math.PI + 0.45, '#8a5a34'), boi(0.85, 0.1, Math.PI + 0.45, '#5a3a24')];

// ——— efeitos: coluna de luz e fogo, labaredas, vapor, poeira, gotas, folha seca ———
const colunaCv = (() => { const c = canvas(256, 1024), g = c.getContext('2d');
  const lin = (c0, c1) => { const gr = g.createLinearGradient(0, 0, 256, 0); gr.addColorStop(0, c0); gr.addColorStop(0.5, c1); gr.addColorStop(1, c0); return gr; };
  g.fillStyle = lin('rgba(255,120,30,0)', 'rgba(255,150,40,.9)'); g.fillRect(0, 0, 256, 1024);
  g.fillStyle = lin('rgba(255,210,80,0)', 'rgba(255,226,120,1)'); g.fillRect(48, 0, 160, 1024);
  g.fillStyle = lin('rgba(255,246,210,0)', 'rgba(255,248,220,1)'); g.fillRect(92, 0, 72, 1024);
  const fade = g.createLinearGradient(0, 0, 0, 1024); fade.addColorStop(0, 'rgba(0,0,0,1)'); fade.addColorStop(0.15, 'rgba(0,0,0,0)'); fade.addColorStop(0.93, 'rgba(0,0,0,0)'); fade.addColorStop(1, 'rgba(0,0,0,0.6)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = fade; g.fillRect(0, 0, 256, 1024);
  return c; })();
const colGeo = new THREE.PlaneGeometry(1, 1); colGeo.translate(0, 0.5, 0);
const COLUNA = new THREE.Mesh(colGeo, new THREE.MeshBasicMaterial({ map: tex(colunaCv), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, fog: false })); COLUNA.renderOrder = 5; scene.add(COLUNA);
const chamaCv = (() => { const c = canvas(256, 384), g = c.getContext('2d'); g.lineJoin = 'round';
  const gota = (cx, by, w, h, cor, lw) => { g.beginPath(); g.moveTo(cx, by - h); g.bezierCurveTo(cx + w * 0.9, by - h * 0.55, cx + w, by - h * 0.12, cx, by); g.bezierCurveTo(cx - w, by - h * 0.12, cx - w * 0.9, by - h * 0.55, cx, by - h); g.closePath(); g.fillStyle = cor; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
  gota(128, 372, 118, 360, '#ff7a22', 12); gota(128, 366, 78, 250, '#ffb030', 0); gota(128, 360, 44, 150, '#fff0a0', 0);
  return c; })();
const chGeo = new THREE.PlaneGeometry(1, 1.5); chGeo.translate(0, 0.75, 0);
const CHAMAS = Array.from({ length: 7 }, () => { const m = new THREE.Mesh(chGeo, new THREE.MeshBasicMaterial({ map: tex(chamaCv), transparent: true, alphaTest: 0.02, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.renderOrder = 7; scene.add(m); return m; });
const BRASA = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 160, 60))); scene.add(BRASA);
const LUZCHAO = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 200, 120))); LUZCHAO.rotation.x = -Math.PI / 2; scene.add(LUZCHAO);
const vaporCv = (() => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(0.6, 'rgba(250,250,255,.6)'); gr.addColorStop(1, 'rgba(250,250,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; })();
const VAPOR = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(vaporCv), transparent: true, opacity: 0, depthWrite: false })); scene.add(m); return m; });
const POEIRA = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(esfera(0.06, 10, 8), toon('#b8aca0', { transparent: true, opacity: 0 })); scene.add(m); return m; });
let _pi = 0;
function poeira(x, y, z, t0, t, s = 1, n = 4, cor = '#c8b898') { const f = clamp((t - t0) / 0.8); if (f <= 0 || f >= 1) return; for (let i = 0; i < n; i++) { const m = POEIRA[_pi++]; if (!m) return; const a = i / n * Math.PI * 2 + 0.3; m.visible = true; m.material.color.set(cor); m.position.set(x + Math.cos(a) * (0.1 + 0.3 * f) * s, y + 0.05 + 0.25 * f * s, z + Math.sin(a) * 0.12 * s); m.scale.setScalar((0.8 + 1.4 * f) * s); m.material.opacity = 0.75 * (1 - f); } }
const GOTAS = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(esfera(0.028, 8, 6), new THREE.MeshBasicMaterial({ color: '#7ac8f4' })); scene.add(m); return m; });
const folhaCv = (() => { const c = canvas(128, 128), g = c.getContext('2d'); g.beginPath(); g.moveTo(64, 10); g.quadraticCurveTo(116, 60, 64, 118); g.quadraticCurveTo(12, 60, 64, 10); g.closePath(); g.fillStyle = '#c89040'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.moveTo(64, 20); g.lineTo(64, 110); g.lineWidth = 4; g.stroke(); return c; })();
const FOLHA = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.16), new THREE.MeshBasicMaterial({ map: tex(folhaCv), transparent: true, alphaTest: 0.05, side: THREE.DoubleSide })); scene.add(FOLHA);
const GLOWS = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o, sy) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return null; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = o; m.userData = {}; return m; }
const EFEITOS = [COLUNA, BRASA, LUZCHAO, ...GLOWS];

// ——— personagens ———
const ELENCO = {
  elias: { pele: '#d9a47a', manto: '#8a6038', pelos: true, faixa: '#4a2e1a', cabelo: '#d8d2c8', estilo: 'longo', barba: '#e6e2da' },
  acabe: { pele: '#e2b98f', manto: '#5a3a8a', barra: '#e8b830', faixa: '#e8b830', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', coroa: '#f2c230' },
  baal1: { pele: '#c99a72', manto: '#a8302a', barra: '#e8b030', faixa: '#e8b030', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', chapeu: '#c8402a' },
  povoA: { pele: '#b98a62', manto: '#5e7fa8', barra: '#e6d3b0', faixa: '#3a3040', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povoB: { pele: '#e2b98f', manto: '#8a6a9a', barra: '#f2e6c8', cabelo: '#3a2418', estilo: 'longo', capuz: '#e6d3b0', cilios: true },
  povoC: { id: 'pc', pele: '#d9a87e', manto: '#7a8a4a', faixa: '#4a3a2a', cabelo: '#e8e4dc', estilo: 'curto', barba: '#e8e4dc' },
};
const HD = { elias: 2.4, acabe: 1.8, baal1: 2.0, povoA: 1.6, povoB: 1.6, povoC: 1.6 };
const ESC = {};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.2, c = canvas(1200 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(2.4, 2.0); geo.translate(0, 1.0, 0);   // [revisão 064] canvas 1200 de largura (u de −300 a 900)
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
const _maos = {};   // [revisão 061] onde estão as mãos de cada um (mundo), para a AUDIT: mão alheia no rosto = ERRO
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function pessoa(k, x, z, p, luzc, y = 0) {
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, ch: 0, e: p.e, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0, ac: p.aceno || 0 };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 1200 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(300, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
  const MCk = p.maosChao === true ? 1 : clamp(+p.maosChao || 0), MY = p.maosChaoY ?? 772;   // [revisão 064] mãos no chão: a mão real fica entre a pose e o chão
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 }, sd).mao; return poseCartao(k, lerp(u, sd < 0 ? 182 : 418, MCk), lerp(v, MY - 16, MCk)); });
}
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
// [lição 051] o ponto REAL da pose (ajoelhado, sentado, bob e a rotação do lean, pivô no pé (300, 975)); todo efeito de rosto usa rostoCartao
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
  return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
const rostoCartao = (k, du = 0, dv = 0) => poseCartao(k, 300 + du, 292 + dv + ((_pose[k] || {}).ac || 0));   // [revisão 064] o aceno desce a cabeça
const topoCartao = k => poseCartao(k, 300, 150 + ((_pose[k] || {}).ac || 0));
const passo = (t, f = 7, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// [revisão 061] ik com o cotovelo ABAIXO (das duas soluções, a de cotovelo mais baixo)
function ikBaixo(side, u, v) {
  const sx = OMBRO[side], sy = 455, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, ey = Math.cos(a1); if (!best || ey > best.ey) best = { ey, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; if (P.dedo) o.dedo = P.dedo; if (P.dedoE) o.dedoE = P.dedoE; return o; };
function bracoPos(p, side, desc = 0) { const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
  const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120; return { sh: [sx, 455 + desc], cot: [ex, ey + desc], mao: [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120 + desc] }; }
function desgira(k, u, v) { const a = -((_pose[k] || {}).lean || 0) * Math.PI / 180, du = u - 300, dv = v - 975; return [300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)]; }
// [regra 16/24] o ponto visto pela câmera, levado para o plano do cartão de k (raio câmera→ponto ∩ plano do cartão)
function noPlano(k, P) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), d = P.clone().sub(cam.position), s = m.position.clone().sub(cam.position).dot(n) / d.dot(n); return cam.position.clone().addScaledVector(d, s); }
const uvNoCartao = (k, Wp) => { const [u, v] = paraCartao(k, noPlano(k, Wp)); return desgira(k, u, v); };
const B = (t, s) => blinkAt(t, s);

// ——— figurantes (povo e profetas): um cartão por figurante; o desenho só é refeito quando a pose muda ———
const FIGQ = 0.5;
const FIG = Array.from({ length: 56 }, () => { const c = canvas(1200 * FIGQ, 1000 * FIGQ), tx = tex(c), geo = new THREE.PlaneGeometry(2.4, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return { m, g: c.getContext('2d'), tx, key: '' }; });
let _fi = 0;
const r2 = o => JSON.stringify(o, (k, v) => typeof v === 'number' ? Math.round(v * 100) / 100 : v);
function fig(D, p, x, z, luzc, y = 0, s = 1) { const f = FIG[_fi++]; if (!f) return null; f.m.visible = true; f.p = p; f.m.position.set(x, y, z); f.m.scale.setScalar(s); f.m.material.color.set(luzc);
  const k = D.id + r2(p); if (k !== f.key) { f.key = k; f.g.setTransform(1, 0, 0, 1, 0, 0); f.g.clearRect(0, 0, 1200 * FIGQ, 1000 * FIGQ); f.g.scale(FIGQ, FIGQ); f.g.translate(300, 0); drawRobed(f.g, p, D); f.tx.needsUpdate = true; }
  return f; }
const PELES = ['#d9a87e', '#c99a72', '#b98a62', '#e2b98f', '#a87850'];
const CAB = ['#2a1d16', '#3a2418', '#1e1612', '#6b4a30', '#4a3020'];
const PROF_D = Array.from({ length: 8 }, (_, i) => ({ id: 'p' + i, pele: PELES[i % 5], manto: ['#a8302a', '#8a2a4a', '#b84a2a', '#9a3a3a'][i % 4], barra: '#e8b030', faixa: i % 2 ? '#e8b030' : '#5a2a2a', cabelo: CAB[i % 5], estilo: 'curto', barba: i % 3 !== 2 ? CAB[(i + 1) % 5] : null, chapeu: ['#c8402a', '#7a2a5a', '#d06a2a', '#a83a3a'][(i + 1) % 4] }));
const ROUPAS = ['#5e7fa8', '#7a8a4a', '#8a6a9a', '#6a8a7a', '#a87a3a', '#4a7a6a', '#9a5a4a', '#5a6a9a'];
const POVO_D = Array.from({ length: 8 }, (_, i) => { const mulher = i % 3 === 0; return { id: 'v' + i, pele: PELES[(i + 2) % 5], manto: ROUPAS[i], barra: i % 2 ? '#e6d3b0' : null, cabelo: i === 4 ? '#e8e4dc' : CAB[(i + 1) % 5], estilo: mulher ? 'longo' : 'curto', barba: !mulher && i % 2 ? CAB[i % 5] : null, capuz: mulher ? ['#e6d3b0', '#c98a6a'][i % 2] : null, cilios: mulher }; });
// posições fixas das multidões no topo (decididas por plano, nunca por quadro — regra 26)
const POVO_POS = Array.from({ length: 18 }, (_, i) => [-3.4 - (i % 6) * 0.82 - Math.floor(i / 6) * 0.35 + (rnd(i * 2) - 0.5) * 0.25, -2.6 - Math.floor(i / 6) * 1.05 - rnd(i * 4) * 0.3]);
const PROF_POS = Array.from({ length: 21 }, (_, i) => [1.0 + (i % 7) * 0.82 + Math.floor(i / 7) * 0.3 + (rnd(i * 5) - 0.5) * 0.2, -3.5 - Math.floor(i / 7) * 1.0 - rnd(i * 3) * 0.3]);

// ——— poses ———
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const MAO_SOLTA = s => bracoPos(SOLTO, s).mao;
const alvo = (side, A, Bv, k) => ik(side, lerp(A[0], Bv[0], k), lerp(A[1], Bv[1], k));
const PEDE = { ...ik(-1, 220, 560), ...ik(1, 380, 560), palmas: true };      // mãos abertas à frente (apelo)
const NAO = { ...ik(-1, 236, 545), ...ik(1, 364, 545), palmas: true };       // palmas à frente do peito ("não", "zero")
const ERGUE_ESTREITO = { ...ik(-1, 125, 225), ...ik(1, 475, 225) };    // braços erguidos mais fechados (as mãos não chegam no rosto de quem está ao lado)
const LOUVA = { ...ik(-1, 40, 280), ...ik(1, 560, 280) };                    // braços erguidos (mãos longe da cabeça)
const ORA = { ...ik(-1, 292, 505), ...ik(1, 308, 505) };                     // mãos postas no peito
const DEDO = { armL: 0.3, bendL: -0.3, ...ik(1, 486, 400), dedo: true };     // dedo erguido ao lado do rosto, cotovelo abaixo do ombro
const LADO = { armL: 0.3, bendL: -0.3, ...ik(1, 500, 580) };
const sobeDedo = k => k < 0.5 ? misturaPose(SOLTO, LADO, sm(k * 2)) : misturaPose(LADO, DEDO, sm(k * 2 - 1));
const CRUZA_E = [372, 566], CRUZA_D = [226, 574];
const MAO_E = MAO_SOLTA(-1), MAO_D = MAO_SOLTA(1);
const APONTA_CEU = [548, 205];   // braço direito esticado para o alto, longe da cabeça
const APONTA_LADO = [618, 452];  // braço direito esticado para o lado (quase reto)
const CHAMA_A = [408, 520], CHAMA_B = [372, 580];   // "venham": a palma acenando para si, na frente do peito
const DORME = [[452, 352], [470, 330]];   // "dormindo": as duas mãos juntas ao lado do rosto (fora do contorno da cabeça), cotovelos baixos

// ——— câmera e luz ———
let _alvo = V3(0, 0, 0);
function camAt(p, l, fov = 40) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 40, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
const AMB = {
  dia: { top: '#3a86e0', hor: '#cfe2f4', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#e8e0cc' },
  cedo: { top: '#4a7ad0', hor: '#f8d0a0', hs: '#fff0e0', hg: '#8a7458', hi: 2.15, kc: '#ffd8b0', ki: 1.8, luz: '#fff2e6', fog: '#f0d4b0' },
  meio: { top: '#2f84e8', hor: '#d8ecfa', hs: '#fffaf0', hg: '#8a7a58', hi: 2.35, kc: '#fffaf0', ki: 2.05, luz: '#fffaf2', fog: '#e8e4d4' },
  tarde: { top: '#3e78cc', hor: '#f0dcb8', hs: '#fff0da', hg: '#8a7458', hi: 2.2, kc: '#ffe2b8', ki: 1.9, luz: '#fff2e0', fog: '#f0dcbc' },
  tarde2: { top: '#4a6ec0', hor: '#ffcf90', hs: '#ffe8cc', hg: '#8a6a50', hi: 2.15, kc: '#ffd098', ki: 1.85, luz: '#ffeedc', fog: '#f4d0a4' },
  por: { top: '#5a5cb0', hor: '#ffa868', hs: '#ffdcbc', hg: '#7a5a48', hi: 2.0, kc: '#ffb878', ki: 1.7, luz: '#ffe4cc', fog: '#f0b890' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki; scene.fog.color.set(a.fog);
  return a.luz;
}

// ——— frases e quem cada uma cita ([052] quem a frase cita entra no _foco) ———
const CITA = [
  [1.1, 3.4, ['acabe']],        // "acabe juntou geral no monte carmelo"
  [3.55, 6.15, ['elias']],      // "e elias chega no meio do povo e solta"
  [36.9, 38.4, ['elias']],      // "e elias ainda cutuca"
  [55.6, 57.6, ['elias']],      // "aí elias chama todo mundo pra perto"
  [85.1, 87.3, ['elias']],      // "elias manda prender os profetas"
];

// ——— conferência (AUDIT copiada de 061-romanos5: rosto REAL da pose, mão alheia no rosto, céu cinza, porta, inclinação real) ———
// + [063] figurante na frente do rosto de um nomeado (o bloqueio antes só olhava os nomeados) · coluna de fogo/luz na frente do rosto de um nomeado (regra 13)
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _parts = [], _t = 0, _porta = null, _transf = null;
// (não há porta nesta história: a regra 24 fica ligada, mas só dispara se _porta for preenchido — ver o teste 'portaSemMao')
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function altObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z)[1]; y0 = Math.min(y0, p); y1 = Math.max(y1, p); } return Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2; }
function auditoria() {
  const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora'];
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  const figs = FIG.filter(f => f.m.visible);
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, prot: _prot || _foco[0] || null,
    fechados: vis.filter(([k]) => FECHA.includes((_pose[k] || {}).e)).map(([k]) => k),
    passos: vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => ({ k, x: c.m.position.x, z: c.m.position.z })),
    cima: Object.fromEntries(_cima.map(k => [k, cards[k].m.visible ? (_pose[k] || {}).cima || 0 : -1])), caixas: [], particulas: [] };
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position;
    const T = topoCartao(k), Fw = rostoCartao(k), topo = T.y - P.y;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]))
      .concat([75, 525].flatMap(u => [925, 150].map(v => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z)[0]; })));   // [reconferência 061] os mesmos cantos com a inclinação REAL (lean) da pose
    const yTopo = proj(T.x, T.y, T.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(Fw.x, Fw.y, Fw.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    // [063] quem pode bloquear: os outros nomeados E os figurantes (cartão de 0,3 m de meia-largura, do pé ao topo da cabeça)
    const bloqueadores = [...vis.filter(([o]) => o !== k).map(([o, oc]) => [o, oc.m, topoCartao(o)]), ...figs.map((f, i) => [`figurante ${i}`, f.m, null])];
    for (const [o, om, oT0] of bloqueadores) { const d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = oT0 || V3(oQ.x, oQ.y + 1.7 * os, oQ.z);
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    const fr = 0.24 * s;
    // caixa do rosto na tela
    const cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * fr * ax, Fw.y + sy * fr, Fw.z + sx * fr * az)));
    const bx0 = Math.min(...cs.map(c => c[0])), bx1 = Math.max(...cs.map(c => c[0])), by0 = Math.min(...cs.map(c => c[1])), by1 = Math.max(...cs.map(c => c[1]));
    // [revisão 061] mão de OUTRO personagem dentro da caixa do rosto (na tela) = ERRO
    for (const [o, hs] of Object.entries(_maos)) { if (o === k || !cards[o].m.visible) continue;
      for (const Hm of hs) { const q = proj(Hm.x, Hm.y, Hm.z); if (q[0] > bx0 && q[0] < bx1 && q[1] > by0 && q[1] < by1) res.caixas.push(`mão de ${o} no rosto de ${k}`); } }
    // [063, regra 13] coluna de fogo/luz MAIS PERTO da câmera que o cartão e cruzando a caixa do rosto na tela = ERRO
    if (COLUNA.visible && COLUNA.material.opacity > 0.05) { const cp = COLUNA.position, ca = yawDe(COLUNA), cw = COLUNA.scale.x * 0.5, top = cp.y + COLUNA.scale.y;
      const dC = cam.position.distanceTo(V3(cp.x, Fw.y, cp.z));
      const cx0 = proj(cp.x - cw * Math.cos(ca), Fw.y, cp.z + cw * Math.sin(ca))[0], cx1 = proj(cp.x + cw * Math.cos(ca), Fw.y, cp.z - cw * Math.sin(ca))[0];
      if (dC < cam.position.distanceTo(Fw) && Fw.y > cp.y && Fw.y < top && Math.max(cx0, cx1) > bx0 && Math.min(cx0, cx1) < bx1) res.caixas.push(`coluna de fogo NA FRENTE do rosto de ${k}`); }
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
  res.caixas = [...new Set(res.caixas)];
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
    for (const o of OBST) {
      if (o.m) { if (!visivel(o.m)) continue; const b = new THREE.Box3().setFromObject(o.m, true);
        for (const u of [-0.2, 0, 0.2]) for (const h of [0.08, 0.5]) if (b.containsPoint(V3(P.x + u * sc * ax, P.y + h * sc, P.z + u * sc * az))) { res.dentro.push(`${k} dentro de ${o.o}`); break; } }
      else if (P.y < 0.3 && Math.hypot(P.x - o.x, P.z - o.z) < o.r + 0.15 && (o.o !== 'boi' || BOIS[0].visible)) res.dentro.push(`${k} dentro de ${o.o}`); } }
  res.dentro = [...new Set(res.dentro)];
  if (_obj) { res.objChave = { nome: _obj[0], alt: altObj(_obj[1]) }; if (_objMin && res.objChave.alt < _objMin) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} com ${(res.objChave.alt * 100).toFixed(0)}% < ${(_objMin * 100).toFixed(0)}% da altura`); }
  // [revisão 064] cabeça fatiada pela borda do canvas: topo da cabeça e cantos da caixa do rosto, girados pelo lean (pivô no pé), com u fora de [−100, 700] = ERRO
  for (const [k] of vis) { const a = ((_pose[k] || {}).lean || 0) * Math.PI / 180;
    for (const [u, v] of [[300, 140], [150, 160], [450, 160], [150, 430], [450, 430]]) { const du = u - 300, dv = v - 975, uu = 300 + du * Math.cos(a) - dv * Math.sin(a);
      if (uu < -100 || uu > 700) { res.caixas.push(`${k}: cabeça fora do canvas do cartão (u ${uu.toFixed(0)}, lean ${((_pose[k] || {}).lean || 0).toFixed(0)})`); break; } } }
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
  // [regra 29] o que se transforma: ≥ 15% do quadro na palavra e, no fim do plano, deslocado ≥ 15% da altura na tela
  if (_transf) { const { nome, objs, P0, P, naPalavra, fim } = _transf, al = altObj(objs);
    if (naPalavra && al < 0.15) res.caixas.push(`TRANSFORMADO ${nome} com ${(al * 100).toFixed(0)}% < 15% do quadro`);
    if (fim) { const a = proj(P0.x, P0.y, P0.z), b = proj(P.x, P.y, P.z), d = Math.hypot((a[0] - b[0]) * W / H, a[1] - b[1]) / 2;
      res.transfMov = +d.toFixed(3); if (d < 0.15) res.caixas.push(`TRANSFORMADO ${nome} se moveu só ${(d * 100).toFixed(0)}% da altura (< 15%)`); } }
  return res;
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

// ——— estado do altar de Elias ao longo do tempo ———
// [revisão 064] três ciclos iguais de 0,9 s: sobe 0,2 s, jato 0,35 s, volta 0,2 s e PAUSA de 0,15 s com o jarro em pé
const POUR = [61.8, 62.7, 63.6];
const jato = (t, a) => clamp((t - a - 0.18) / 0.07) * (1 - clamp((t - a - 0.55) / 0.06));
const inclina = (t, a) => ease(t, a, a + 0.2) * (1 - ease(t, a + 0.55, a + 0.75));
const despejado = t => POUR.reduce((s, a) => s + ease(t, a + 0.22, a + 0.55), 0);      // 0..3
const nivelAgua = t => t < 77.6 ? 0.22 * despejado(t) + 0.34 * ease(t, 64.6, 65.85) : 1 * (1 - ease(t, 77.6, 79.4));
const queima = t => ({ of: ease(t, 74.3, 74.9), le: ease(t, 75.05, 75.65), pe: ease(t, 75.85, 76.45), po: ease(t, 76.4, 76.95) });
function setAgua(lvl) { const m = ALT_E.agua; m.visible = lvl > 0.01; if (!m.visible) return; const r0 = 0.985 - 0.125 * lvl, r1 = 0.985 + 0.125 * lvl; m.geometry.dispose(); m.geometry = new THREE.RingGeometry(r0, r1, 64).rotateX(-Math.PI / 2); }
// [revisão 064] reconstrução: cada pedra caída vai do monte de entulho até o seu lugar PELA MÃO (Elias: 6 e 9; o homem do povo: 8 e 11)
const PEGA = { 6: 57.9, 9: 58.95, 8: 58.1, 11: 59.15 }, SOLTA = { 6: 58.65, 9: 59.7, 8: 58.85, 11: 59.9 };
const _carregada = {};   // pedra i → posição no mundo enquanto está na mão (preenchida pela cena 24)
// valeta cavada por quatro homens com enxadas: cada um abre um quarto do anel, e o pedaço só aparece quando a ponta da enxada passa
const ANEL = th => V3(EAX + 1.15 * 0.985 * Math.cos(th), 0.02, EAZ - 0.85 * 0.985 * Math.sin(th));
const CAVA = [[-1.4, 0.98, 0], [1.6, 0.85, 0.06], [-1.45, -1.25, 0.12], [1.15, -1.45, 0.18]].map(([dx, dz, atraso]) => ({ dx, dz, atraso, th: Math.atan2(-dz / 0.85, dx / 1.15) }));
const cavaK = (c, t) => clamp((t - 60.2 - c.atraso) / 0.8);
const pontaTh = (c, t) => c.th - Math.PI / 4 + cavaK(c, t) * Math.PI / 2;
function cavado(i, t) { if (t < 60.1) return false; if (t >= 61.3) return true; const th = (i + 0.5) / 48 * Math.PI * 2;
  return CAVA.some(c => { const d = ((th - (c.th - Math.PI / 4)) % (2 * Math.PI) + 4 * Math.PI) % (2 * Math.PI); return d <= cavaK(c, t) * Math.PI / 2; }); }
function altarE(t) {
  const A = ALT_E; A.g.visible = true;
  A.pedras.forEach((m, i) => { const [x, y, z] = SLOT(i); m.visible = true; m.scale.setScalar(1); m.rotation.set(0, (rnd(i) - 0.5) * 0.2, 0); m.position.set(x, y, z);
    if (MOVEIS.includes(i) && t < SOLTA[i]) { const P = _carregada[i] && t >= PEGA[i] ? _carregada[i] : NAPILHA[i]; m.position.set(P.x - EAX, P.y, P.z - EAZ); if (!(t >= PEGA[i])) m.rotation.set(0.12 * Math.sin(i), 0.5 + i, 0.1 * Math.cos(i)); } });
  const temLenha = t >= 60.1;
  const q = queima(t);
  A.of.o.visible = temLenha && q.of < 1; A.of.o.scale.setScalar(Math.max(0.01, 1 - q.of * 0.85)); A.of.o.position.y = TOPO_ALTAR + 0.08 - 0.1 * q.of;
  A.of.mats.forEach(([mt, base]) => { mt.color.copy(base).lerp(_c1.set('#3a2a26'), q.of); });
  A.lenhaL.forEach(m => { m.visible = temLenha && q.le < 1; m.scale.set(1 - q.le * 0.7, 1 - q.le * 0.5, 1 - q.le * 0.7); });
  // as pedras: molhadas escurecem um passo a cada balde; no fogo ficam alaranjadas e depois DESMANCHAM (encolhem e afundam)
  const molha = despejado(t) / 3, quente = ease(t, 72.4, 73.4);
  if (q.pe > 0) A.pedras.forEach((m, i) => { const top = i >= 6, k = clamp(q.pe * 1.25 - (top ? 0 : 0.25)), sc = Math.max(0.01, 1 - k); m.visible = sc > 0.03; m.scale.setScalar(sc); const [x, y, z] = SLOT(i); m.position.set(x, y * (1 - k * 0.8), z); });
  A.mats.forEach(([mt, base]) => { mt.color.copy(base); if (molha > 0 && q.pe < 0.5) mt.color.lerp(_c1.set('#5a6a80'), molha * 0.6); if (quente > 0) mt.color.lerp(_c1.set('#e89060'), quente * 0.3); if (q.pe > 0) mt.color.lerp(_c1.set('#4a4442'), q.pe); });
  A.cinza.visible = q.pe > 0.3; A.cinza.scale.set(1.2 * ease(q.pe, 0.3, 1), 0.22 + 0.08 * (1 - q.po), 0.85 * ease(q.pe, 0.3, 1));
  A.queimado.visible = t >= 76.4; A.queimado.scale.set(1.2 * ease(t, 76.4, 76.9), 1, 0.9 * ease(t, 76.4, 76.9));
  A.brasas.forEach((m, i) => { m.visible = t > 76.6 && t < 92; m.position.y = 0.08 + 0.05 * rnd(i); m.scale.setScalar(0.7 + 0.3 * Math.sin(t * 3 + i * 1.7)); });
  // a valeta: cavada de 60,0 a 60,9 (os pedaços aparecem em volta, um atrás do outro)
  A.VAL.forEach((m, i) => { m.visible = cavado(i, t); });
  setAgua(t >= 61.3 ? nivelAgua(t) : 0);
  return { molha, q };
}

// labaredas em cima do altar (só balançam; o tamanho segue f)
function fogoAltar(t, f, y0 = TOPO_ALTAR, atras = 0) {
  if (f <= 0.01) return;
  CHAMAS.forEach((m, i) => { const u = (i - 3) / 3; m.visible = true; m.position.set(EAX + u * 0.48, y0, EAZ - atras + 0.05 + Math.abs(u) * 0.06); m.rotation.set(0, yawDe(m), 0);
    const s = (0.8 - Math.abs(u) * 0.3) * f, w = 1 + Math.sin(t * 4.2 + i * 1.9) * 0.08; m.scale.set(s * (2 - w), s * w, 1); m.rotateZ(Math.sin(t * 2.6 + i) * 0.08); });
  BRASA.visible = true; BRASA.position.set(EAX, 0.7, EAZ - 0.5); BRASA.scale.setScalar(1.8 * (0.4 + 0.6 * f)); BRASA.quaternion.copy(cam.quaternion); BRASA.material.opacity = 0.35 * Math.min(1, f);
}
function vapor(t, t0, t1, f = 1) { // vapor branco subindo da valeta
  VAPOR.forEach((m, i) => { const k = ((t - t0) * 0.8 + rnd(i)) % 1, a = (i / 16) * Math.PI * 2; m.visible = true;
    m.position.set(EAX + Math.cos(a) * 1.13, 0.08 + k * 1.1, EAZ + Math.sin(a) * 0.83); m.scale.setScalar(0.35 + k * 0.6); m.quaternion.copy(cam.quaternion);
    m.material.opacity = f * 0.8 * Math.sin(Math.PI * k) * Math.min(1, (t - t0) * 4) * (1 - ease(t, t1 - 0.4, t1)); });
}
// a coluna de luz e fogo que desce do céu em rampa (a base vai de "alto" até o topo do altar; opacidade em rampa, sem clarão)
function coluna(t, desce, op, larg = 1.0) {
  const alto = 26, topo = TOPO_ALTAR, base = lerp(alto, topo, desce);
  COLUNA.visible = op > 0.01; COLUNA.position.set(EAX, base, EAZ - 0.15); COLUNA.scale.set(larg, alto + 8 - base, 1); COLUNA.rotation.set(0, yawDe(COLUNA), 0); COLUNA.material.opacity = 0.92 * op;
  LUZCHAO.visible = op > 0.01; LUZCHAO.position.set(EAX, 0.03, EAZ - 0.2); LUZCHAO.scale.set(3.2 * desce, 2.4 * desce, 1); LUZCHAO.material.opacity = 0.35 * op * desce;
}

// ——— trabalho com as mãos (revisão 064) ———
function maosMundo(k, pose) { return [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: pose.armL ?? 0.3, bendL: pose.bendL ?? -0.3, armR: pose.armR ?? 0.3, bendR: pose.bendR ?? -0.3 }, sd).mao; return poseCartao(k, u, v); }); }
const noRaioZ = (P, z) => { const d = P.clone().sub(cam.position), s = (z - cam.position.z) / d.z; return cam.position.clone().addScaledVector(d, s); };
const figPt = (m, u, v) => { const a = yawDe(m), r = (u - 300) * 0.002 * m.scale.x; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * m.scale.x, m.position.z - r * Math.sin(a)); };
// chaves: [tempo, alvo no mundo ('r' = repouso na frente do peito), lean]; o ALVO das mãos é interpolado (regra 5) e as duas mãos seguram dos lados
function trabalho(k, x, z, ch, t, L, ex) {
  poe(k, x, z); const rep = doCartao(k, 300, 640), P = c => c === 'r' ? rep : c;
  let i = 0; while (i < ch.length - 2 && t >= ch[i + 1][0]) i++;
  const kk = ease(t, ch[i][0], ch[i + 1][0]), Wt = P(ch[i][1]).clone().lerp(P(ch[i + 1][1]), kk), lean = lerp(ch[i][2], ch[i + 1][2], kk);
  _pose[k] = { lean };
  const uv = uvNoCartao(k, Wt), pose = { ...ikBaixo(-1, uv[0] - 95, uv[1]), ...ikBaixo(1, uv[0] + 95, uv[1]) };
  pessoa(k, x, z, { ...ex, look: Wt.x < x ? -0.6 : 0.6, lean, ...pose }, L);
  const [hl, hr] = maosMundo(k, pose);
  return { mid: hl.clone().add(hr).multiplyScalar(0.5), kk, i };
}
// enxada: cabo do ponto da mão até a ponta, que raspa o chão na linha da valeta
const TOOLS = Array.from({ length: 4 }, () => { const g = new THREE.Group(); scene.add(g); add(g, new THREE.Mesh(cil(0.022, 0.022, 1, 6).translate(0, 0.5, 0), toon('#8a6038')), 0, 0, 0, 0.012);
  add(g, new THREE.Mesh(box(0.16, 0.04, 0.1), toon('#6a6a70')), 0, 1, 0, 0.012); return g; });
function ferramenta(j, mao, ponta) { const g = TOOLS[j]; g.visible = true; g.position.copy(ponta); const d = mao.clone().sub(ponta); g.scale.set(1, d.length(), 1); g.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.children[1].position.y = 0; }
// fogo grande NA FRENTE das pedras do altar (base na face da frente), altura f
function fogoFrente(t, f, y0) {
  CHAMAS.forEach((m, i) => { const u = (i - 3) / 3; m.visible = true; m.position.set(EAX + u * 0.55, y0 + 0.05 * Math.abs(u), EAZ + 0.46 - Math.abs(u) * 0.04); m.rotation.set(0, yawDe(m), 0);
    const s = (0.62 - Math.abs(u) * 0.18) * f, w = 1 + Math.sin(t * 4.2 + i * 1.9) * 0.08; m.scale.set(s * (2 - w) * 0.8, s * w, 1); m.rotateZ(Math.sin(t * 2.6 + i) * 0.08); });
  BRASA.visible = true; BRASA.position.set(EAX, 0.6, EAZ - 0.5); BRASA.scale.setScalar(2.0 * f); BRASA.quaternion.copy(cam.quaternion); BRASA.material.opacity = 0.35;
}
// brasas espalhadas (sem fila de chamas): um brilho baixo e quente sobre o monte de cinza
function brasaChao(t, o) { BRASA.visible = true; BRASA.position.set(EAX, 0.15, EAZ - 0.3); BRASA.scale.setScalar(1.6); BRASA.quaternion.copy(cam.quaternion); BRASA.material.opacity = o * (0.85 + 0.15 * Math.sin(t * 3)); }
const DEGRAU = add(scene, new THREE.Mesh(box(0.7, 0.35, 0.5), toon('#a89a84')), EAX - 0.8, 0.175, EAZ - 1.05, 0.03); OBST.push({ m: DEGRAU, o: 'degrau' });

// ——— helpers de cena ———
const TESTE_URL = new URLSearchParams(location.search).get('teste') || '';
const povoFundo = (L, pick = () => ({ e: 'neutral' }), n = 18, dz = 0) => POVO_POS.forEach(([x, z], i) => { if (i < n) fig(POVO_D[i % 8], { blink: false, look: x < 0 ? 0.5 : -0.5, ...pick(i) }, x, z + dz, L); });
const profFundo = (L, pick = () => ({ e: 'neutral' }), n = 21, dz = 0, y = () => 0) => PROF_POS.forEach(([x, z], i) => { if (i < n) fig(PROF_D[i % 8], { blink: false, look: -0.4, ...pick(i) }, x, z + dz, L, y(i)); });
// profeta pulando e gritando (contínuo, sem troca de pose): braços sobem e descem, pulo suave
const pulaGrita = (t, i, forca = 1) => { const s = Math.sin(t * 6.5 + i * 1.7); return { e: 'gritaFirme', look: 0, armL: 1.9 + 0.7 * forca * s, bendL: 0.3, armR: 1.9 - 0.7 * forca * s, bendR: 0.3 }; };
const pulo = (t, i, h = 0.2) => h * Math.abs(Math.sin(t * 5.2 + i * 1.3));

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k];
  for (const k in _maos) delete _maos[k];
  FIG.forEach(f => f.m.visible = false); _fi = 0;
  GLOWS.forEach(m => { m.visible = false; m.userData = {}; }); _gi = 0; POEIRA.forEach(m => m.visible = false); _pi = 0;
  CHAMAS.forEach(m => m.visible = false); VAPOR.forEach(m => m.visible = false); GOTAS.forEach(m => m.visible = false);
  COLUNA.visible = false; BRASA.visible = false; LUZCHAO.visible = false; FOLHA.visible = false;
  BOIS.forEach(b => b.visible = false); TOOLS.forEach(g => g.visible = false); DEGRAU.visible = false; for (const k in _carregada) delete _carregada[k]; ALT_B.g.visible = t >= 20.7;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _porta = null; _transf = null;
  _parts = [...CHAMAS.map(m => ['labareda', m]), ...VAPOR.map(m => ['vapor', m]), ...POEIRA.map(m => ['poeira', m]), ...GOTAS.map(m => ['gota', m]), ['folha', FOLHA]];
  const T = window.TESTE || TESTE_URL;   // casos que PRECISAM falhar (teste das regras da AUDIT)
  altarE(t); ALT_E.g.visible = t >= 20.7; PILHA_E.visible = PILHA_D.visible = t >= 20.7;
  let L = ambiente(AMB.dia);

  if (t < 1.05) {
    // ——— 01 · "tipo assim:": o vale com o monte Carmelo ao fundo (situa) ———
    _cena = '01 o Carmelo';
    camMove(t, 0, 1.05, [QX + 1, 2.2, 16], [QX + 1, 2.4, 15], [QX - 2, 7.5, -40], [QX - 2, 7.6, -40], 42);
  } else if (t < 3.5) {
    // ——— 02 · "acabe juntou geral no monte carmelo,": o rei Acabe no alto do monte, chamando com os dois braços; o povo vem chegando atrás dele ———
    _cena = '02 Acabe junta'; _foco = ['acabe']; _alt = 0.3;
    camMove(t, 1.05, 3.5, [0.3, 1.45, 5.3], [0.3, 1.5, 5.0], [0.1, 1.1, -2], [0.1, 1.15, -2], 40);
    const chama = ease(t, 1.4, 1.75), volta = Math.sin(Math.max(0, t - 1.75) * 5) * 0.5 + 0.5;
    const pA = { armL: 0.3, bendL: -0.3, ...alvo(1, MAO_D, [lerp(470, 405, volta), lerp(500, 555, volta)], chama), palmas: chama > 0.6 ? 'd' : undefined };   // [revisão 064] chama com UMA mão (palma acenando para si); a outra solta
    pessoa('acabe', 0.1, 0.4, { e: 'firme', blink: B(t, 2), look: 0, ...pA }, L);
    // o povo chegando dos dois lados, andando para o centro (câmera fixa)
    for (let i = 0; i < 10; i++) { const s = i % 2 ? 1 : -1, z = -1.8 - Math.floor(i / 2) * 0.75, k = clamp((t - 1.05 - i * 0.08) / 2.4), x = s * lerp(2.6 + Math.floor(i / 2) * 0.3, 0.6 + Math.floor(i / 2) * 0.17, k);
      fig(POVO_D[i % 8], { e: 'neutral', blink: false, look: -s * 0.6, ...(k < 1 ? passo(t, 7, i) : {}) }, x, z, L); }
  } else if (t < 6.15) {
    // ——— 03 · "e elias chega no meio do povo e solta:": câmera fixa; Elias atravessa o quadro entre o povo e para no meio em "povo" ———
    _cena = '03 Elias chega'; _foco = ['elias']; _alt = 0.25;
    camAt([-0.4, 1.45, 7.6], [-0.4, 1.0, 0], 40);
    const k = clamp((t - 3.6) / 1.35), x = lerp(-0.95, 0.15, k), anda = t > 3.6 && t < 4.95;
    pessoa('elias', x, 0.6, { e: 'firme', blink: B(t, 1), look: anda ? 0.6 : lerp(0.6, 0, ease(t, 5.0, 5.4)), ...(anda ? passo(t, 7) : {}) }, L);
    // o povo dos dois lados, olhando para ele
    for (const [x0, z0, i] of [[-1.9, -0.9, 0], [-1.15, -1.7, 1], [-0.3, -2.2, 2], [0.6, -1.9, 3], [1.35, -1.2, 4], [1.95, -0.3, 5], [-2.3, -2.6, 6], [2.4, -2.5, 7], [0.1, -3.4, 0], [-1.2, -3.6, 3], [1.3, -3.5, 5]]) fig(POVO_D[i], { e: 'neutral', blink: false, look: clamp((x - x0) * 0.8, -1, 1) }, x0, z0, L);
  } else if (t < 9.0) {
    // ——— 04 · "até quando vocês vão ficar nessa indecisão?": Elias, perto, fala firme com as mãos abertas para o povo ———
    _cena = '04 indecisão'; _foco = ['elias']; _alt = 0.4;
    camMove(t, 6.15, 9.0, [0.05, 1.5, 3.7], [0.05, 1.5, 3.4], [0.05, 1.25, 0], [0.05, 1.25, 0], 40);
    const ab = ease(t, 6.3, 6.7), bal = t > 7.4 && t < 8.6 ? Math.sin((t - 7.4) * 9) * (1 - ease(t, 8.2, 8.6)) : 0;   // em "indecisão" as mãos balançam (pra cá, pra lá)
    const uE = [lerp(MAO_E[0], 252, ab), lerp(MAO_E[1], 548 + 22 * bal, ab)], uD = [lerp(MAO_D[0], 348, ab), lerp(MAO_D[1], 548 - 22 * bal, ab)];
    const pE = { ...ikBaixo(-1, ...uE), ...ikBaixo(1, ...uD) };   // [revisão 064] mãos em concha à frente do peito, cotovelos BAIXOS (sem "mão na cintura")   // [revisão 064] mãos em concha para cima (sem palmas viradas para a câmera)   // [regra 5] interpola o ALVO (sem passar por "mão na cintura")
    pessoa('elias', 0.05, 0.6, { e: fala(t, 6.24, 8.8, 'falaFirme', 'firme'), blink: false, look: 0, lean: 2 * ab, ...pE }, L);
    povoFundo(L, i => ({ e: 'neutral' }), 12, 1.4);
  } else if (t < 12.55) {
    // ——— 05 · "se é o senhor, vai; se é baal, vai": em "senhor" aponta para o céu; em "baal" aponta para o lado (os profetas, ao fundo à direita) ———
    _cena = '05 Senhor ou Baal'; _foco = ['elias']; _alt = 0.3;
    camAt([0.3, 1.45, 5.8], [0.3, 1.2, 0], 40);
    const up = ease(t, 9.1, 9.5), lado = ease(t, 10.75, 11.15), desce = ease(t, 12.0, 12.45);
    const uv = lado > 0 ? [lerp(APONTA_CEU[0], APONTA_LADO[0], lado), lerp(APONTA_CEU[1], APONTA_LADO[1], lado)] : [lerp(MAO_D[0], APONTA_CEU[0], up), lerp(MAO_D[1], APONTA_CEU[1], up)];
    const uv2 = [lerp(uv[0], MAO_D[0], desce), lerp(uv[1], MAO_D[1], desce)];
    pessoa('elias', 0.05, 0.6, { e: fala(t, 9.1, 12.4, 'falaFirme', 'firme'), blink: false, look: lado > 0.5 ? 0.7 : 0.3, cima: up * (1 - lado), armL: 0.3, bendL: -0.3, ...ik(1, ...uv2), dedo: up > 0.3 && desce < 0.6 }, L);
    _cima = t > 9.5 && t < 10.75 ? ['elias'] : [];
    profFundo(L, i => ({ e: 'neutral', look: -0.6 }), 14, -1.6);
  } else if (t < 17.55) {
    // ——— 06 · "e ficou um silêncio constrangedor, ninguém teve coragem de responder.": três do povo, de frente; se olham sem graça, olham para baixo;
    //          uma folha seca passa rolando na frente deles ———
    _cena = '06 silêncio'; _foco = ['povoA', 'povoB', 'povoC']; _alt = 0.25;
    camMove(t, 12.55, 17.55, [-4.3, 1.45, 5.2], [-4.3, 1.45, 4.95], [-4.3, 1.05, -2], [-4.3, 1.05, -2], 40);
    const o1 = ease(t, 13.3, 13.7), o2 = ease(t, 15.3, 15.7), baixa = ease(t, 16.0, 16.4);
    pessoa('povoA', -5.05, -1.0, { e: t < 13.3 ? 'neutral' : 'confuso', blink: B(t, 4), look: lerp(0.6 * o1, -0.2, o2), bob: -0.01 * baixa, ...misturaPose(SOLTO, { ...ik(-1, 262, 610), ...ik(1, 338, 610) }, ease(t, 14.0, 14.4)) }, L);
    pessoa('povoB', -4.3, -1.25, { e: t < 13.4 ? 'neutral' : 'abatido', blink: B(t, 5), look: lerp(-0.5 * o1, 0.5, o2) * (1 - baixa), bob: -0.012 * baixa }, L);
    pessoa('povoC', -3.55, -1.0, { e: t < 13.3 ? 'neutral' : 'confuso', blink: B(t, 6), look: lerp(-0.6 * o1, 0.3, o2), bob: -0.01 * baixa, ...misturaPose(SOLTO, { ...ik(-1, 270, 650), ...ik(1, 330, 650) }, ease(t, 15.8, 16.2)) }, L);
    for (const [x0, z0, i] of [[-5.6, -2.6, 1], [-4.75, -2.9, 2], [-3.9, -2.7, 4], [-3.0, -2.5, 5], [-5.2, -3.8, 6], [-4.2, -4.0, 7]]) fig(POVO_D[i], { e: 'confuso', blink: false, look: (rnd(i) - 0.5) * 1.2 }, x0, z0, L);
    const k = clamp((t - 13.6) / 3.2); FOLHA.visible = true; FOLHA.position.set(lerp(-5.9, -2.6, k), 0.1 + 0.05 * Math.abs(Math.sin(k * 9)), -0.25); FOLHA.quaternion.copy(cam.quaternion); FOLHA.rotateZ(-t * 4);
  } else if (t < 20.7) {
    // ——— 07 · "aí ele propõe a treta mais direta do mundo:": Elias, de 3/4, sorri e ergue o dedo (a proposta) ———
    _cena = '07 propõe'; _foco = ['elias']; _alt = 0.4;
    camMove(t, 17.55, 20.7, [0.5, 1.5, 3.6], [0.4, 1.5, 3.35], [0.0, 1.27, 0], [0.0, 1.27, 0], 38);
    pessoa('elias', 0.05, 0.6, { e: fala(t, 18.24, 20.5, 'falaAlegre', 'alegre'), blink: false, look: -0.2, ...sobeDedo(ease(t, 18.05, 18.6)) }, L);
  } else if (t < 21.7) {
    // ——— 08 · "dois bois,": os dois bois, lado a lado ———
    _cena = '08 dois bois'; L = ambiente(AMB.dia);
    BOIS.forEach(b => b.visible = true);
    camAt([0.2, 1.6, 7.6], [0.2, 0.75, -0.4], 40);
    BOIS.forEach((b, i) => { b.rotation.z = 0.02 * Math.sin(t * 3 + i); });
    _obj = ['bois', BOIS]; _objMin = 0.10;
    ALT_E.g.visible = false; ALT_B.g.visible = false;
  } else if (t < 24.3) {
    // ——— 09 · "dois altares, zero fogo aceso —": os dois altares (o de Baal montado, o de Elias derrubado); Elias entre os dois;
    //          em "zero fogo aceso" mostra as palmas e balança a cabeça ———
    _cena = '09 dois altares'; _foco = ['elias']; _alt = 0.25;
    camAt([0.45, 2.4, 10.5], [0.45, 0.6, -0.9], 48);
    const zero = ease(t, 22.75, 23.15);
    pessoa('elias', 0.45, 3.3, { e: 'firme', blink: B(t, 1), look: t < 22.5 ? -0.6 : 0, nega: t > 23.2 && t < 24.0 ? Math.sin((t - 23.2) * 16) * 10 * Math.sin(Math.PI * (t - 23.2) / 0.8) : 0, ...misturaPose(SOLTO, NAO, zero) }, L);
    _obj = ['altares', [ALT_B.g, ALT_E.pedras[0], ALT_E.pedras[5], PILHA_E, PILHA_D]]; _objMin = 0.10;
  } else if (t < 26.4) {
    // ——— 10 · "cada lado chama seu deus,": Elias e o chefe dos profetas, frente a frente; em "chama" o profeta ergue os braços e grita ———
    _cena = '10 cada lado'; _foco = ['elias', 'baal1']; _alt = 0.3;
    camMove(t, 24.3, 26.4, [0.85, 1.5, 7.3], [0.85, 1.5, 7.0], [0.85, 1.05, 0], [0.85, 1.05, 0], 40);
    const ab = ease(t, 24.35, 24.75), ch = ease(t, 24.9, 25.3);
    pessoa('elias', 0.0, 0.55, { e: 'firme', blink: B(t, 1), look: 0.6, ...misturaPose(SOLTO, { ...ik(-1, 120, 560), ...ik(1, 480, 560) }, ab * (1 - ease(t, 25.6, 26.0))) }, L);
    pessoa('baal1', 1.6, 0.45, { e: ch > 0.5 ? 'gritaFirme' : 'firme', blink: false, look: -0.5, ...misturaPose(SOLTO, LOUVA, ch) }, L);
    profFundo(L, i => ({ e: 'angry', look: -0.6 }), 14, 0.5);
  } else if (t < 29.15) {
    // ——— 11 · "e quem mandar fogo de verdade é o que tá no comando.": Elias aponta para o céu em "fogo"; em "comando" baixa o braço e assente, firme ———
    _cena = '11 fogo de verdade'; _foco = ['elias']; _alt = 0.4;
    camMove(t, 26.4, 29.15, [0.1, 1.35, 4.1], [0.1, 1.35, 3.9], [0.1, 1.35, 0], [0.1, 1.38, 0], 40);
    const up = ease(t, 26.3, 26.7), desce = ease(t, 27.75, 28.15);
    const uv = [lerp(lerp(MAO_D[0], APONTA_CEU[0], up), MAO_D[0], desce), lerp(lerp(MAO_D[1], APONTA_CEU[1], up), MAO_D[1], desce)];
    pessoa('elias', 0.05, 0.6, { e: 'firme', blink: false, look: 0.2 * up * (1 - desce), cima: up * (1 - desce), armL: 0.3, bendL: -0.3, ...ik(1, ...uv), dedo: up > 0.3 && desce < 0.6, aceno: t > 28.1 && t < 28.7 ? 14 * Math.sin(Math.PI * (t - 28.1) / 0.6) : 0 }, L);
    _cima = t > 26.8 && t < 27.7 ? ['elias'] : [];
  } else if (t < 32.45) {
    // ——— 12 · "os 450 profetas de baal começam cedo,": de manhã cedo; a multidão de profetas em volta do altar de Baal; em "começam" o chefe ergue os braços ———
    _cena = '12 começam cedo'; _foco = ['baal1']; _alt = 0.25;
    L = ambiente(AMB.cedo);
    camMove(t, 29.15, 32.45, [1.6, 2.3, 6.4], [1.75, 2.2, 6.0], [2.3, 0.9, -1.6], [2.3, 0.9, -1.6], 42);
    const ch = ease(t, 31.3, 31.7);
    pessoa('baal1', 2.0, 0.15, { e: ch > 0.3 ? 'gritaFirme' : 'firme', blink: false, look: 0, ...misturaPose(SOLTO, LOUVA, ch) }, L);
    profFundo(L, i => (ch > 0 && i < 8 ? { ...pulaGrita(t, i, ch) } : { e: 'neutral', look: (rnd(i) - 0.5) }), 21, 0, i => i < 8 ? pulo(t, i, 0.12 * ch) : 0);
    for (const [x0, z0, i] of [[0.2, -0.6, 0], [3.8, -0.5, 1], [4.6, -1.6, 2], [0.8, -2.0, 3]]) fig(PROF_D[i + 4], { ...(ch > 0 ? pulaGrita(t, i + 3, ch) : { e: 'neutral', look: 0.3 }), blink: false }, x0, z0, L, pulo(t, i + 3, 0.15 * ch));
  } else if (t < 34.05) {
    // ——— 13 · "gritam até meio-dia,": meio-dia (céu alto e claro); o chefe grita de braços erguidos, os outros pulam atrás ———
    _cena = '13 gritam'; _foco = ['baal1']; _alt = 0.4;
    L = ambiente(AMB.meio);
    camMove(t, 32.45, 34.05, [2.3, 1.55, 3.7], [2.3, 1.55, 3.5], [2.3, 1.45, -1], [2.3, 1.45, -1], 40);
    pessoa('baal1', 2.3, 0.4, { blink: false, look: 0, ...pulaGrita(t, 0, 0.8) }, L, pulo(t, 0, 0.08));
    profFundo(L, i => pulaGrita(t, i), 21, 0, i => pulo(t, i, 0.18));
  } else if (t < 35.65) {
    // ——— 14 · "dançam em volta do altar,": câmera fixa e alta; os profetas giram em roda em volta do altar, pulando ———
    _cena = '14 dançam'; _foco = ['baal1']; _alt = 0.25;
    L = ambiente(AMB.meio);
    camAt([BAX, 4.85, BAZ + 6.0], [BAX, 0.6, BAZ], 46);
    const ang = i => i / 6 * Math.PI * 2 - 0.42 + (t - 34.05) * 0.55;   // o chefe (i = 0) passa pela frente da roda durante o plano
    for (let i = 0; i < 6; i++) { const a = ang(i), x = BAX + Math.sin(a) * 1.6, z = BAZ + Math.cos(a) * 1.6;
      if (i === 0) pessoa('baal1', x, z, { blink: false, look: Math.cos(a) > 0 ? 0.5 : -0.5, ...pulaGrita(t, 0, 0.8), walk: t * 8, bob: 0 }, L, pulo(t, 0, 0.12));
      else fig(PROF_D[i % 8], { ...pulaGrita(t, i), walk: t * 8 + i, blink: false }, x, z, L, pulo(t, i, 0.16)); }
        _obj = ['altar de Baal', [ALT_B.g]];
  } else if (t < 36.9) {
    // ——— 15 · "e nada…": o altar de Baal de perto: a lenha fria; uma folha seca passa; os profetas ao fundo param e olham para cima ———
    _cena = '15 e nada'; L = ambiente(AMB.meio);
    camMove(t, 35.65, 36.9, [BAX + 0.2, 1.25, BAZ + 2.6], [BAX + 0.2, 1.25, BAZ + 2.45], [BAX, 0.7, BAZ], [BAX, 0.7, BAZ], 40);
    profFundo(L, i => ({ e: 'surprised', look: 0, cima: 1, armL: 0.6, bendL: -0.4, armR: 0.6, bendR: -0.4 }), 21, 0.6);
    const k = clamp((t - 35.75) / 1.1); FOLHA.visible = true; FOLHA.position.set(BAX - 0.9 + k * 1.8, 0.95 + Math.sin(k * 7) * 0.06, BAZ + 0.5); FOLHA.quaternion.copy(cam.quaternion); FOLHA.rotateZ(t * 3);
    _obj = ['altar de Baal', [ALT_B.g]]; _objMin = 0.10;
  } else if (t < 39.25) {
    // ——— 16 · "e elias ainda cutuca: 'grita mais,'": Elias, de lado, com um sorrisinho; em "grita mais" a palma sobe duas vezes ("mais!") ———
    _cena = '16 grita mais'; _foco = ['elias']; _alt = 0.4;
    L = ambiente(AMB.meio);
    camMove(t, 36.9, 39.25, [0.25, 1.45, 3.5], [0.25, 1.45, 3.3], [0.5, 1.3, 0], [0.5, 1.3, 0], 40);
    const ab = ease(t, 38.25, 38.5), sobe = t > 38.5 ? Math.abs(Math.sin((t - 38.5) * 6)) * (1 - ease(t, 38.95, 39.2)) : 0;
    pessoa('elias', 0.55, 0.6, { e: t < 38.4 ? 'alegre' : fala(t, 38.43, 39.15, 'falaAlegre', 'alegre'), blink: false, look: 0.7, armL: 0.3, bendL: -0.3, ...alvo(1, MAO_D, [470, 545 - 50 * sobe], ab), palmas: ab > 0.6 ? 'd' : undefined }, L);
    profFundo(L, i => pulaGrita(t, i, 0.6), 21, -0.6, i => pulo(t, i, 0.12));
  } else if (t < 42.4) {
    // ——— 17 · "vai ver tá viajando, ocupado, dormindo",": "viajando" = aponta para longe; "ocupado" = dá de ombros; "dormindo" = mãos juntas ao lado do rosto, olhos fechados ———
    _cena = '17 dormindo'; _foco = ['elias']; _alt = 0.4;
    L = ambiente(AMB.meio);
    camMove(t, 39.25, 42.4, [-0.55, 1.6, 4.0], [-0.5, 1.6, 3.85], [0.75, 1.3, 0], [0.75, 1.3, 0], 40);   // [revisão 064] ângulo diferente do 16 (3/4 pela esquerda)
    const k1 = ease(t, 39.55, 39.95), k2 = ease(t, 40.25, 40.6), k3 = ease(t, 41.05, 41.45), k4 = ease(t, 42.0, 42.35);
    // alvos das mãos (interpolação do ALVO): solto → aponta longe → ombros (mãos abertas para os lados) → mãos juntas ao lado do rosto
    const D1 = [MAO_D, APONTA_LADO, [520, 560], DORME[0], MAO_D], E1 = [MAO_E, MAO_E, [80, 560], DORME[1], MAO_E];
    const seg = k4 > 0 ? [3, k4] : k3 > 0 ? [2, k3] : k2 > 0 ? [1, k2] : [0, k1];
    const ud = [lerp(D1[seg[0]][0], D1[seg[0] + 1][0], seg[1]), lerp(D1[seg[0]][1], D1[seg[0] + 1][1], seg[1])], ue = [lerp(E1[seg[0]][0], E1[seg[0] + 1][0], seg[1]), lerp(E1[seg[0]][1], E1[seg[0] + 1][1], seg[1])];
    const dorme = k3 * (1 - k4);
    pessoa('elias', 0.55, 0.6, { e: dorme > 0.6 ? 'sleep' : fala(t, 39.3, 41.0, 'falaAlegre', 'alegre'), blink: false, look: k1 > 0.5 && k2 < 0.5 ? 0.8 : 0, lean: 7 * dorme, ...ikBaixo(1, ...ud), ...ikBaixo(-1, ...ue), dedo: k1 > 0.5 && k2 < 0.5 }, L);
  } else if (t < 45.1) {
    // ——— 18 · "e o povo só assistindo esse caos.": dois do povo, na frente, olham de um lado para o outro; ao fundo os profetas pulam e gritam ———
    _cena = '18 caos'; _foco = ['povoA', 'povoB']; _alt = 0.3;
    L = ambiente(AMB.tarde);
    camMove(t, 42.4, 45.1, [0.9, 1.4, 6.8], [0.9, 1.4, 6.6], [0.9, 1.05, -2], [0.9, 1.05, -2], 40);
    const segue = Math.sin((t - 42.4) * 2.2);
    pessoa('povoA', 0.3, 0.75, { e: t < 43.0 ? 'surprised' : 'confuso', blink: B(t, 4), look: 0.6 + 0.3 * segue, ...misturaPose(SOLTO, { ...ik(-1, 262, 610), ...ik(1, 338, 610) }, ease(t, 43.3, 43.7)) }, L);
    pessoa('povoB', 1.5, 0.9, { e: 'surprised', blink: B(t, 5), look: -0.4 + 0.4 * segue }, L);
    profFundo(L, i => pulaGrita(t, i), 21, 0, i => pulo(t, i, 0.2));
  } else if (t < 49.1) {
    // ——— 19 · "eles ficam tão desesperados que começam a se cortar e sangrar,": SÓ desespero (nada de se cortar): pulam mais alto, braços agitados,
    //          rosto de pânico e suor; câmera fixa no chefe e em dois profetas ———
    _cena = '19 desesperados'; _foco = ['baal1']; _alt = 0.3;
    L = ambiente(AMB.tarde);
    camMove(t, 45.1, 49.1, [BAX, 1.6, BAZ + 5.6], [BAX, 1.6, BAZ + 5.2], [BAX, 1.15, BAZ], [BAX, 1.15, BAZ], 40);
    const f = 0.7 + 0.3 * ease(t, 45.5, 46.5);
    pessoa('baal1', BAX, BAZ + 1.4, { ...pulaGrita(t * 1.3, 0, f), e: 'choque', suor: true, blink: false, look: 0, cima: 0.6 }, L, pulo(t * 1.25, 0, 0.16 * f));
    fig(PROF_D[1], { ...pulaGrita(t * 1.3, 2, f), e: 'choque', suor: true, blink: false }, BAX - 1.15, BAZ + 0.6, L, pulo(t * 1.25, 2, 0.2 * f));
    fig(PROF_D[2], { ...pulaGrita(t * 1.3, 4, f), e: 'choque', suor: true, blink: false }, BAX + 1.2, BAZ + 0.55, L, pulo(t * 1.25, 4, 0.2 * f));
    profFundo(L, i => pulaGrita(t * 1.2, i, f), 21, -0.4, i => pulo(t * 1.2, i, 0.22 * f));
  } else if (t < 50.4) {
    // ——— 20 · "entram num transe,": balançam devagar para os lados, olhos tontos, braços boiando ———
    _cena = '20 transe'; _foco = ['baal1']; _alt = 0.3;
    L = ambiente(AMB.tarde);
    camAt([BAX, 1.6, BAZ + 5.0], [BAX, 1.15, BAZ], 40);
    const bal = i => Math.sin((t - 49.1) * 2.4 + i * 0.9);
    pessoa('baal1', BAX, BAZ + 1.4, { e: 'tonto', blink: false, look: 0.3 * bal(0), lean: 9 * bal(0), armL: 1.4 + 0.3 * bal(0), bendL: 0.4, armR: 1.4 - 0.3 * bal(0), bendR: 0.4 }, L);
    for (const [x0, z0, i] of [[BAX - 1.15, BAZ + 0.6, 1], [BAX + 1.2, BAZ + 0.55, 2]]) fig(PROF_D[i], { e: 'tonto', blink: false, lean: 9 * bal(i), armL: 1.4 + 0.3 * bal(i), bendL: 0.4, armR: 1.4 - 0.3 * bal(i), bendR: 0.4 }, x0, z0, L);
    profFundo(L, i => ({ e: 'tonto', lean: 8 * bal(i), armL: 1.2, bendL: 0.4, armR: 1.2, bendR: 0.4 }), 21, -0.4);
  } else if (t < 53.3) {
    // ——— 21 · "e mesmo assim não vem resposta nenhuma,": o chefe olha para o céu vazio, braços abertos esperando; em "nenhuma" os braços caem, triste ———
    _cena = '21 nenhuma'; _foco = ['baal1']; _alt = 0.4;
    L = ambiente(AMB.tarde);
    camMove(t, 50.4, 53.3, [BAX + 0.1, 1.2, BAZ + 4.6], [BAX + 0.1, 1.2, BAZ + 4.4], [BAX + 0.1, 1.5, BAZ], [BAX + 0.1, 1.5, BAZ], 40);
    const ab = ease(t, 50.5, 50.9), cai = ease(t, 52.3, 52.75);
    pessoa('baal1', BAX + 0.1, BAZ + 1.4, { e: cai > 0.5 ? 'sad' : 'surprised', blink: false, look: 0, cima: 1 - cai, bob: -0.012 * cai, ...misturaPose(misturaPose(SOLTO, { ...ik(-1, 80, 420), ...ik(1, 520, 420), palmas: true }, ab), SOLTO, cai) }, L);
    _cima = t > 50.9 && t < 52.3 ? ['baal1'] : [];
  } else if (t < 55.3) {
    // ——— 22 · "tipo um vácuo total.": câmera alta; os profetas se sentam no chão, exaustos, em volta do altar frio; uma folha passa ———
    _cena = '22 vácuo'; _foco = ['baal1']; _alt = 0.2;
    L = ambiente(AMB.tarde);
    camMove(t, 53.3, 55.3, [BAX + 1.6, 3.6, BAZ + 5.4], [BAX + 1.5, 3.7, BAZ + 5.2], [BAX, 0.4, BAZ + 0.4], [BAX, 0.4, BAZ + 0.4], 40);
    const sd = ease(t, 53.5, 54.0);
    pessoa('baal1', BAX + 0.15, BAZ + 1.35, { e: 'tired', blink: false, look: 0, ajoelhado: sd, suor: true, bob: -0.01 * sd, ...alvo(-1, MAO_E, [250, 650], sd), ...alvo(1, MAO_D, [350, 650], sd) }, L);   // [revisão 064] ajoelha (contínuo), cansado
    [[BAX - 1.25, BAZ + 0.55, 1], [BAX + 1.3, BAZ + 0.6, 2], [BAX - 0.8, BAZ - 0.9, 3], [BAX + 0.85, BAZ - 0.95, 5], [BAX - 1.9, BAZ - 0.2, 6], [BAX + 2.0, BAZ - 0.1, 7]].forEach(([x0, z0, i], j) => fig(PROF_D[i], { e: 'tired', blink: false, look: (j % 2 ? -0.4 : 0.4), ajoelhado: ease(t, 53.55 + j * 0.05, 54.05 + j * 0.05) }, x0, z0, L));
    const k = clamp((t - 53.6) / 1.6); FOLHA.visible = true; FOLHA.position.set(BAX - 1.4 + k * 2.6, 0.08 + 0.05 * Math.abs(Math.sin(k * 8)), BAZ + 1.9); FOLHA.quaternion.copy(cam.quaternion); FOLHA.rotateZ(-t * 4);
  } else if (t < 57.6) {
    // ——— 23 · "aí elias chama todo mundo pra perto,": Elias acena com a palma para si ("venham"); o povo vem chegando (câmera fixa) ———
    _cena = '23 chama'; _foco = ['elias']; _alt = 0.3;
    L = ambiente(AMB.tarde2);
    camAt([-1.5, 1.5, 4.9], [-1.5, 1.05, 0], 40);
    const ac = ease(t, 55.9, 56.2) * (1 - ease(t, 57.1, 57.45)), w = 0.5 + 0.5 * Math.sin((t - 56.2) * 9);
    pessoa('elias', -1.8, 0.75, { e: 'alegre', blink: B(t, 1), look: 0.4, armL: 0.3, bendL: -0.3, ...alvo(1, MAO_D, [lerp(CHAMA_A[0], CHAMA_B[0], w), lerp(CHAMA_A[1], CHAMA_B[1], w)], ac), palmas: ac > 0.6 ? 'd' : undefined }, L);
    for (let i = 0; i < 7; i++) { const k = clamp((t - 55.8 - i * 0.07) / 1.4), x0 = [-0.6, -0.1, -1.1, 0.3, -0.5, 0.0, -1.6][i], z0 = [-0.6, -1.4, -1.9, -2.4, -2.8, -3.3, -3.4][i];
      fig(POVO_D[i], { e: 'surprised', blink: false, look: -0.6, ...(k > 0 && k < 1 ? passo(t, 7, i) : {}) }, lerp(x0 + 1.2, x0 - 0.1, k), z0, L); }
  } else if (t < 60.1) {
    // ——— 24 · "reconstrói o altar com doze pedras,": câmera fixa; Elias (à esquerda) e um homem do povo (atrás, à direita) pegam as pedras caídas
    //          nos montes de entulho e as põem no altar; cada pedra anda PELA MÃO (segue o ponto médio real das mãos), o lean nunca passa de 12 ———
    _cena = '24 doze pedras'; _foco = ['elias']; _alt = 0.25;
    L = ambiente(AMB.tarde2);
    camAt([EAX - 0.47, 1.65, EAZ + 6.6], [EAX - 0.47, 0.85, EAZ], 40);
    const S = i => V3(EAX + SLOT(i)[0], SLOT(i)[1] + 0.03, EAZ + SLOT(i)[2]);
    // cada pedra: pega no monte → sobe até a frente do peito (a pedra passa À FRENTE do cartão, nunca escondida pelo corpo) → desce no lugar → assenta
    const ex = EAX - 0.85, ez = EAZ + 0.55, axx = EAX + 0.75, azz = EAZ - 0.8;
    const LE = V3(ex + 0.12, 0.98, ez + 0.3), LA = V3(axx - 0.12, 0.98, azz + 0.3);
    const cE = [[57.6, 'r', 0], [57.9, NAPILHA[6], -12], [58.2, LE, 0], [58.55, S(6), 10], [58.65, S(6), 10], [58.95, NAPILHA[9], -12], [59.25, LE, 0], [59.6, S(9), 10], [59.7, S(9), 10], [60.05, 'r', 0]];
    const cA = [[57.6, 'r', 0], [58.1, NAPILHA[8], 10], [58.4, LA, 0], [58.75, S(8), -8], [58.85, S(8), -8], [59.15, NAPILHA[11], 10], [59.45, LA, 0], [59.8, S(11), -8], [59.9, S(11), -8], [60.1, 'r', 0]];
    for (const [k, x, z, ch, pedras, exx, fz] of [['elias', ex, ez, cE, [6, 9], { e: 'firme', blink: B(t, 1) }, ez + 0.3], ['povoA', axx, azz, cA, [8, 11], { e: 'focus', blink: false }, azz + 0.25]]) {
      const r = trabalho(k, x, z, ch, t, L, exx);
      for (const [j, pi] of pedras.entries()) { const seg = 1 + 4 * j;   // ch[seg] monte, ch[seg+1] peito, ch[seg+2] lugar, ch[seg+3] assentada
        if (t >= ch[seg][0] && t < ch[seg + 3][0]) {
          const zz = r.i === seg ? lerp(NAPILHA[pi].z, fz, r.kk) : r.i === seg + 1 ? lerp(fz, S(pi).z, r.kk * r.kk) : S(pi).z;
          let P = noRaioZ(r.mid, zz); if (r.i === seg + 2) P = P.lerp(S(pi), r.kk);
          _carregada[pi] = P; ALT_E.pedras[pi].position.set(P.x - EAX, P.y, P.z - EAZ); ALT_E.pedras[pi].rotation.set(0, 0, 0);
          if (k === 'elias') { _obj = ['pedra na mão', [ALT_E.pedras[pi]]]; _objMin = 0.08; } } } }
    povoFundo(L, i => ({ e: 'neutral' }), 12, -0.6);
  } else if (t < 61.75) {
    // ——— 25 · "faz uma valeta": câmera alta; Elias e mais três homens cavam com enxadas; cada pedaço da valeta aparece quando a ponta passa;
    //          depois Elias se endireita e, em "manda", aponta para o homem que espera com o jarro atrás do altar ———
    _cena = '25 valeta'; _foco = ['elias']; _alt = 0.2;
    L = ambiente(AMB.tarde2);
    camMove(t, 60.1, 61.75, [EAX - 0.7, 4.6, EAZ + 7.0], [EAX - 0.7, 4.5, EAZ + 6.7], [EAX - 0.6, 0.35, EAZ - 0.1], [EAX - 0.6, 0.35, EAZ - 0.1], 40);
    DEGRAU.visible = true;
    poe('povoA', EAX - 0.8, EAZ - 1.05, 0.35); pessoa('povoA', EAX - 0.8, EAZ - 1.05, { e: 'focus', blink: false, look: 0.3, jarroAgua: 0.3, derrama: 0, fase: t }, L, 0.35);
    CAVA.forEach((c, j) => { const x = EAX + c.dx, z = EAZ + c.dz, k = cavaK(c, t), tip = ANEL(pontaTh(c, t)), mexe = k > 0 && k < 1;
      if (j === 0) { poe('elias', x, z); const fim = ease(t, 61.05, 61.25), ap = ease(t, 61.2, 61.45);
        const uvT = uvNoCartao('elias', tip.clone().lerp(V3(x, 0.9, z), 0.62));
        const pose = fim < 1 ? { ...ikBaixo(-1, uvT[0] - 25, uvT[1] - 40), ...ikBaixo(1, uvT[0] + 25, uvT[1] + 30) } : { armL: 0.3, bendL: -0.3, ...alvo(1, MAO_D, [588, 420], ap) };
        pessoa('elias', x, z, { e: 'firme', blink: B(t, 1), look: ap > 0.3 ? 0.6 : 0.3, lean: 5 * (1 - fim), ...pose, dedo: ap > 0.5 }, L);
        if (fim < 1) { const [hl, hr] = maosMundo('elias', pose); ferramenta(0, hl.clone().add(hr).multiplyScalar(0.5), tip); } }
      else { const f = fig(POVO_D[j + 1], { e: 'focus', blink: false, look: 0, ...ik(-1, 285, 610), ...ik(1, 330, 660) }, x, z, L); if (f) { f.m.rotation.set(0, yawDe(f.m), 0); ferramenta(j, figPt(f.m, 308, 635), tip); } }
      if (mexe) { const m = POEIRA[_pi++]; if (m) { const ph = (t * 4 + j / 4) % 1; m.visible = true; m.material.color.set('#9a7a54'); m.position.set(tip.x, 0.05 + 0.2 * ph, tip.z); m.scale.setScalar(0.9 + ph); m.material.opacity = 0.8 * (1 - ph); } } });
    if (t > 60.62) _obj = ['valeta', ALT_E.VAL];
  } else if (t < 64.45) {
    // ——— 26 · "e manda jogar água três vezes em cima de tudo,": close do homem (em pé no degrau atrás do altar) e do altar; ele ergue o jarro e derrama
    //          TRÊS vezes, com uma pausa de jarro em pé entre elas; o jato cai em cima da lenha e respinga; as pedras escurecem e a valeta enche um pouco a cada vez ———
    _cena = '26 três vezes'; _foco = []; _alt = 0;
    L = ambiente(AMB.tarde2);
    camMove(t, 61.75, 64.45, [EAX - 1.55, 1.45, EAZ + 2.55], [EAX - 1.5, 1.45, EAZ + 2.4], [EAX - 0.45, 1.0, EAZ - 0.45], [EAX - 0.45, 1.0, EAZ - 0.45], 40);   // 3/4 pela esquerda: o homem no canto de trás e o jato caindo à vista sobre o altar
    DEGRAU.visible = true;
    const hx = EAX - 0.8, hz = EAZ - 1.05; poe('povoA', hx, hz, 0.35);
    const inc = POUR.reduce((s, a) => Math.max(s, inclina(t, a)), 0), jt = POUR.reduce((s, a) => Math.max(s, jato(t, a)), 0);
    const IMP = V3(EAX - 0.3, TOPO_ALTAR + 0.1, EAZ - 0.1);
    const alvoAgua = paraCartao('povoA', noPlano('povoA', IMP))[1];
    pessoa('povoA', hx, hz, { e: 'focus', blink: false, look: 0.5, jarroAgua: lerp(0.3, 2.4, inc), derrama: jt, aguaY: alvoAgua, fase: t }, L, 0.35);
    // respingo onde o jato bate; depois escorre pelas pedras
    GOTAS.forEach((m, i) => { if (jt > 0.2) { const ph = (t * 2.6 + i / 12) % 1, a = i / 12 * Math.PI * 2; m.visible = true; m.position.set(IMP.x + Math.cos(a) * 0.38 * ph, IMP.y + 0.22 * Math.sin(Math.PI * ph) - 0.05 * ph, IMP.z + Math.sin(a) * 0.2 * ph + 0.1); }
      else if (despejado(t) > 0.2) { const k = (t * 1.3 + i / 12) % 1; m.visible = true; m.position.set(EAX - 0.55 + (i / 11) * 1.1, TOPO_ALTAR * (1 - k), EAZ + 0.42); } });
    _obj = ['altar', [ALT_E.pedras[0], ALT_E.pedras[5], ALT_E.pedras[7]]]; _objMin = 0.10;
  } else if (t < 66.5) {
    // ——— 27 · "a ponto de encharcar e encher a vala —": o altar de perto, pingando; a água na valeta sobe até a borda em "vala" ———
    _cena = '27 encher a vala'; L = ambiente(AMB.tarde2);
    camMove(t, 64.45, 66.5, [EAX + 0.15, 2.1, EAZ + 3.2], [EAX + 0.15, 2.05, EAZ + 3.0], [EAX, 0.35, EAZ], [EAX, 0.35, EAZ], 40);
    GOTAS.forEach((m, i) => { const k = (t * 1.2 + i / 12) % 1, a = -0.2 - (i / 11) * 2.7; m.visible = true; m.position.set(EAX + Math.cos(a) * 0.68, TOPO_ALTAR * (1 - k), EAZ - Math.sin(a) * 0.45); });
    _obj = ['altar', [ALT_E.g]]; _objMin = 0.25;
  } else if (t < 70.6) {
    // ——— 28 · "como quem diz 'quero ver agora'. ele faz uma oração simples,": UM plano contínuo; Elias cruza os braços e fala confiante;
    //          depois descruza (o alvo das mãos vai direto para as mãos postas), fecha os olhos e ora; no fim ergue o rosto ———
    _cena = '28 quero ver e oração'; _foco = ['elias']; _alt = 0.4; _ora = t >= 68.95;
    L = ambiente(AMB.tarde2);
    camMove(t, 66.5, 70.6, [EAX - 1.3, 1.45, EAZ + 4.0], [EAX - 1.65, 1.4, EAZ + 4.3], [EAX - 1.5, 1.3, EAZ], [EAX - 1.6, 1.3, EAZ], 40);
    const cr = ease(t, 66.7, 67.2), ora = ease(t, 68.95, 69.4), ergue = ease(t, 70.1, 70.45);
    const ORA_E = [292, 505], ORA_D = [308, 505];
    const pose = ora > 0 ? { ...alvo(-1, CRUZA_E, ORA_E, ora), ...alvo(1, CRUZA_D, ORA_D, ora) } : { ...alvo(-1, MAO_E, CRUZA_E, cr), ...alvo(1, MAO_D, CRUZA_D, cr) };
    const e = t < 68.95 ? fala(t, 67.36, 68.4, 'falaCorajoso', 'corajoso') : t < 70.15 ? 'sereno' : 'calmo';
    pessoa('elias', EAX - 1.6, EAZ + 0.7, { e, blink: false, look: t < 68.95 ? 0.6 : 0, cima: 1.0 * ergue, bob: -0.008 * ora, ...pose }, L);
  } else if (t < 73.6) {
    // ——— 30 · "e do nada cai fogo e consome tudo:" (momento-título) — câmera baixa; Elias na frente, o altar atrás à direita;
    //          em "cai" a coluna de luz e fogo desce do alto (de fora do quadro) em rampa até o altar; em "consome" as labaredas sobem;
    //          Elias abre os braços para baixo, espantado ———
    _cena = '30 cai fogo'; _foco = ['elias']; _alt = 0.4;
    L = ambiente(AMB.tarde2);
    camAt([EAX - 0.62, 1.0, EAZ + 6.0], [EAX - 0.52, 1.45, EAZ], 40);
    const desce = T === 'transfParado' ? 0 : ease(t, 71.55, 72.25), op = ease(t, 71.3, 72.1), ch = ease(t, 72.15, 72.75);
    coluna(t, desce, op, 0.95);
    fogoAltar(t, 1.15 * ch);
    const quente = mixc(L, '#ffd0a0', 0.35 * op);
    const sus = ease(t, 71.6, 71.95);
    pessoa('elias', EAX - 0.85, EAZ + 1.35, { e: sus > 0.5 ? 'surprised' : 'calmo', blink: false, look: 0.5 * sus, cima: lerp(1.0, 0.5, sus) * (1 - ease(t, 72.6, 73.0)), lean: -3 * sus, ...alvo(-1, [292, 505], [150, 655], sus), ...alvo(1, [308, 505], [450, 655], sus) }, quente);
    _cima = t > 70.6 && t < 71.6 ? ['elias'] : [];
    _transf = { nome: 'coluna de fogo', objs: [COLUNA], P0: V3(EAX, 26, EAZ - 0.15), P: COLUNA.position.clone(), naPalavra: t > 72.2, fim: t > 73.5 };
    _obj = ['altar', [ALT_E.g]];
  } else if (t < 77.0) {
    // ——— 31 · "carne, lenha, pedra, pó,": o altar de perto; a coluna de fogo continua até ~75 e se recolhe para cima; o fogo grande arde NA FRENTE das pedras;
    //          cada coisa muda de forma na sua palavra: a carne escurece e some; a lenha encolhe; as pedras desmancham; em "pó" sobe a poeira de cinza ———
    _cena = '31 carne lenha pedra pó'; L = ambiente(AMB.tarde2);
    camMove(t, 73.6, 77.0, [EAX + 0.1, 2.6, EAZ + 3.4], [EAX + 0.1, 2.55, EAZ + 3.2], [EAX, 0.6, EAZ], [EAX, 0.6, EAZ], 40);
    const q = queima(t);
    coluna(t, 1 - ease(t, 74.6, 75.1), 1 - ease(t, 74.5, 75.1), lerp(0.95, 0.5, ease(t, 74.3, 75.0)));
    fogoFrente(t, lerp(1, 0.45, q.pe) * (1 - q.po), lerp(0.42, 0.08, q.pe));   // [revisão 064] em "pó" o fogo se apaga (sem fila de chamas); ficam as brasas espalhadas
    if (q.po > 0) brasaChao(t, 0.5 * q.po);
    poeira(EAX, 0.15, EAZ + 0.1, 76.45, t, 1.6, 8, '#8a8480');
    _obj = ['altar', [ALT_E.g]]; _objMin = 0.25;
  } else if (t < 80.1) {
    // ——— 32 · "e ainda seca a água como se nunca tivesse existido,": a valeta de perto; brasas espalhadas no monte de cinza; a água ferve, vira vapor e some até "existido" ———
    _cena = '32 seca a água'; L = ambiente(AMB.tarde2);
    camMove(t, 77.0, 80.1, [EAX + 0.25, 2.3, EAZ + 2.9], [EAX + 0.25, 2.25, EAZ + 2.7], [EAX, 0.05, EAZ + 0.25], [EAX, 0.05, EAZ + 0.25], 40);
    brasaChao(t, 0.5);
    vapor(t, 77.5, 79.8);
    _obj = ['valeta', [ALT_E.agua, ...ALT_E.VAL]]; _objMin = 0.10;
  } else if (t < 84.4) {
    // ——— 33 · "e o povo cai no chão gritando 'o senhor é deus!'": câmera ALTA em 3/4; o povo se ajoelha (animado) e se curva com as mãos no chão;
    //          em "o senhor é deus" ergue o corpo e os braços, gritando de alegria ———
    _cena = '33 o Senhor é Deus'; _foco = ['povoA', 'povoB']; _alt = 0.25;
    L = mixc(ambiente(AMB.tarde2), '#ffe0c0', 0.15);
    camMove(t, 80.1, 84.4, [-3.18, 4.07, 5.3], [-3.14, 3.98, 5.15], [-2.99, 0.45, 1.15], [-2.99, 0.45, 1.15], 34.3);   // [revisão 064] y − alvo ≥ 3,5
    brasaChao(t, 0.4);
    // ajoelham (contínuo); a mão vai DIRETO da pose solta até o chão (maosChao interpola a posição da mão); a cabeça baixa (aceno 105) com lean ≤ 6;
    // em "o senhor é deus" a mão vai direto do chão para o alto (o alvo é o braço erguido estreito) e a cabeça sobe
    const aj = ease(t, 80.75, 81.25), desce = ease(t, 81.1, 81.6), sobe = ease(t, 82.15, 82.65), curva = desce * (1 - sobe);
    const ERG = { ...ik(-1, 125, 225), ...ik(1, 475, 225) };
    const pp = (sg = 1) => ({ e: sobe > 0.5 ? fala(t, 82.4, 83.9, 'falaAlegre', 'alegre') : curva > 0.5 ? 'reverente' : 'surprised', blink: false, look: 0, ajoelhado: aj, lean: 6 * sg * curva, aceno: 95 * curva, acenoCabelo: 95 * curva,
      maosChao: curva > 0.001 ? (sobe > 0 ? 1 - sobe : desce) : 0, maosChaoY: 772, ...(sobe > 0 ? ERG : SOLTO) });
    pessoa('povoA', -3.3, 1.65, pp(), L);
    pessoa('povoB', -2.665, 1.16, pp(-1), L);   // inclina para o centro (para dentro do quadro)
    fig(ELENCO.povoC, pp(), -1.95, 0.75, L);
    for (const [x0, z0, i] of [[-4.1, 0.6, 1], [-3.2, 0.5, 2], [-2.3, 0.6, 4], [-1.5, 0.75, 5], [-3.7, -0.5, 6], [-1.8, -0.6, 7], [-4.5, -1.4, 0], [-3.4, -1.5, 3]]) fig(POVO_D[i], pp(), x0, z0, L);
  } else if (t < 87.3) {
    // ——— 34 · "no fim, elias manda prender os profetas de baal": Elias aponta; dois homens do povo vão para o lado dos profetas,
    //          que ficam de cabeça baixa (sem cordas, sem armas) ———
    _cena = '34 manda prender'; _foco = ['elias', 'baal1']; _alt = 0.25;
    L = ambiente(AMB.por);
    camAt([0.8, 1.55, 8.2], [0.8, 1.0, 0], 40);
    const ap = ease(t, 85.4, 85.8) * (1 - ease(t, 86.9, 87.25));
    pessoa('elias', -0.15, 0.9, { e: 'firme', blink: B(t, 1), look: 0.6, armL: 0.3, bendL: -0.3, ...alvo(1, MAO_D, APONTA_LADO, ap), dedo: ap > 0.5 }, L);
    pessoa('baal1', 1.55, 0.2, { e: 'abatido', blink: false, look: -0.2, bob: -0.012, ...{ ...ik(-1, 270, 650), ...ik(1, 330, 650) } }, L);
    for (const [x0, z0, i] of [[2.2, -0.5, 1], [1.0, -0.8, 2], [2.7, -1.2, 3], [1.6, -1.5, 5]]) fig(PROF_D[i], { e: 'abatido', blink: false, look: -0.2 }, x0, z0, L);
    const k = clamp((t - 85.75) / 1.1), anda = k > 0 && k < 1;
    poe('povoA', 0, 0); poe('povoC', 0, 0);
    pessoa('povoA', lerp(3.2, 2.3, k), 0.6, { e: 'firme', blink: false, look: -0.5, ...(anda ? passo(t, 8) : {}) }, L);
    pessoa('povoC', lerp(-1.3, 0.65, k), -0.35, { e: 'firme', blink: false, look: 0.5, ...(anda ? passo(t, 8, 1) : {}) }, L);   // [revisão 064] dois HOMENS do povo
    // povoB atravessa POR TRÁS de Elias (z menor); ninguém passa na frente do rosto dele
  } else if (t < 89.55) {
    // ——— 35 · "e leva todo mundo pro ribeiro de quisom,": o vale; o ribeiro atravessa o quadro; a fila de gente desce pela margem (câmera fixa) ———
    _cena = '35 ribeiro de Quisom'; L = ambiente(AMB.por);
    camAt([QX + 0.3, 2.2, 6.8], [QX, 1.5, -4.2], 40);
    for (let i = 0; i < 12; i++) { const x = QX + 2.0 + (t - 87.3) * 0.9 - i * 0.55, z = QZ - 1.6 - (i % 2) * 0.25;
      const prof = i % 3 !== 0, D = prof ? PROF_D[i % 8] : POVO_D[i % 8];
      fig(D, { e: prof ? 'abatido' : 'firme', blink: false, look: 0.6, ...passo(t, 7, i) }, x, z, L); }
  } else if (t < 92.7) {
    // ——— 36 · "e ali eles são mortos — e fica aquela sensação pesada": NADA da morte; Elias sozinho no alto do Carmelo, ao pôr do sol,
    //          sério, olhando para longe; o vento leva fiapos de fumaça do altar queimado ———
    _cena = '36 sensação pesada'; _foco = ['elias']; _alt = 0.4;
    L = ambiente(AMB.por);
    camMove(t, 89.55, 92.7, [EAX - 1.5, 1.35, EAZ + 3.9], [EAX - 1.5, 1.35, EAZ + 3.65], [EAX - 1.5, 1.3, EAZ], [EAX - 1.5, 1.3, EAZ], 40);
    pessoa('elias', EAX - 1.5, EAZ + 0.8, { e: 'sad', blink: B(t, 1), look: lerp(0.5, 0.2, ease(t, 91.5, 92.2)), ...SOLTO }, L);
  } else {
    // ——— 37 · "de que teve um antes e depois naquele monte.": a câmera se afasta e sobe: Elias ao lado da marca queimada do altar,
    //          o altar de Baal intacto e frio, e o topo do monte com o vale lá embaixo ———
    _cena = '37 naquele monte'; _foco = ['elias']; _alt = 0;
    L = ambiente(AMB.por);
    if (t < 94.5) camMove(t, 92.7, 94.5, [EAX - 0.45, 1.75, EAZ + 4.6], [EAX - 0.35, 1.9, EAZ + 5.3], [EAX - 1.5, 1.0, EAZ + 0.4], [EAX - 1.4, 1.0, EAZ + 0.3], 40);   // [revisão 064] 3/4 pela direita, Elias ≥ 15% até 94,5
    else camMove(t, 94.5, 96.4, [EAX - 0.35, 1.9, EAZ + 5.3], [EAX + 1.6, 7.5, EAZ + 17], [EAX - 1.4, 1.0, EAZ + 0.3], [EAX + 0.8, 0.2, EAZ - 2.5], 40, 44);
    _alt = t < 94.5 ? 0.15 : 0;
    pessoa('elias', EAX - 1.5, EAZ + 0.8, { e: t < 94.0 ? 'sad' : 'calmo', blink: B(t, 1), look: 0.3, ...SOLTO }, L);
  }

  if (T) testeQuebra(T, t);   // só nos testes da AUDIT (?teste=…): cada caso PRECISA falhar
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  FIG.forEach(f => { if (f.m.visible) f.m.rotation.set(0, yawDe(f.m), 0); });
  ceu.position.copy(cam.position);
  if (_semBrilho) EFEITOS.forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra da AUDIT (rodados com uma cópia do audit.mjs que aceita ?teste=… e um trecho de tempo)
function testeQuebra(T, t) {
  const c = k => cards[k].m;
  if (T === 'cabecaFatiada' && _cena.startsWith('24') && t > 58.2 && t < 58.6) _pose.elias.lean = 26;   // [revisão 064] o lean 26 da v1: a cabeça sai do canvas (u > 700) — precisa falhar
  if (T === 'cortado' && _cena.startsWith('07')) c('elias').position.x += 0.9;
  if (T === 'bloqueado' && _cena.startsWith('10')) { c('baal1').position.set(0.1, 0, 1.6); }
  if (T === 'figBloqueia' && _cena.startsWith('04')) { const f = FIG[_fi++]; f.m.visible = true; f.m.position.set(0.05, 0, 1.6); f.m.scale.setScalar(1); f.m.rotation.set(0, yawDe(f.m), 0); }   // [063] figurante na frente do rosto
  if (T === 'pequeno' && _cena.startsWith('07')) camAt([0.5, 1.5, 9.5], [0.0, 1.27, 0], 38);
  if (T === 'cabecaBaixa' && _cena.startsWith('07')) camAt([0.5, 1.5, 3.4], [0.0, 2.6, 0], 38);
  if (T === 'clareia' && _cena.startsWith('11')) { const F = rostoCartao('elias'); glow(F.x, F.y, F.z + 0.1, 0.5, 0.9); }
  if (T === 'brilho' && _cena.startsWith('11')) { const k = ease(t, 27.0, 27.3); glow(cam.position.x, cam.position.y, cam.position.z - 1, 6, k); glow(cam.position.x, cam.position.y, cam.position.z - 1.01, 6, k); }
  if (T === 'cima' && _cena.startsWith('11') && t > 26.8 && t < 27.7) _pose.elias.cima = 0.5;
  if (T === 'dentro' && _cena.startsWith('24')) c('elias').position.set(EAX, 0, EAZ);
  if (T === 'objPequeno' && _cena.startsWith('27')) camAt([EAX, 3, EAZ + 14], [EAX, 0.3, EAZ], 40);
  if (T === 'citado' && _cena.startsWith('03')) _foco = [];
  if (T === 'fechados' && _cena.startsWith('16')) _pose.elias.e = 'serenoSorri';
  if (T === 'planoCurto' && _cena.startsWith('07') && t > 19.0 && t < 19.3) _cena = '07b curto';
  if (T === 'particula' && _cena.startsWith('16')) { const F = rostoCartao('elias'); GOTAS[0].visible = true; GOTAS[0].position.set(F.x, F.y, F.z + 0.15); }
  if (T === 'ajoelhado' && _cena.startsWith('07')) _pose.elias.aj = 1;
  if (T === 'sentadoBaixo' && _cena.startsWith('22')) camAt([BAX + 1.5, 1.0, BAZ + 5.2], [BAX, 0.9, BAZ + 0.4], 40);   // sentado com câmera baixa (regra 1)
  if (T === 'leanCortado' && _cena.startsWith('17') && t > 41.5) _pose.elias.lean = 40;   // a inclinação leva o topo para fora do quadro
  if (T === 'aureola' && _cena.startsWith('11')) { const P = poseCartao('elias', 300, 600); const m = glow(P.x, P.y, P.z - 0.1, 2.6, 0.8); if (m) m.userData.dono = 'elias'; }
  if (T === 'maoRosto' && _cena.startsWith('10')) { const F = rostoCartao('elias'); _maos.baal1 = [F, F]; }
  if (T === 'ceuCinza' && _cena.startsWith('07')) { skyMat.uniforms.top.value.setRGB(0.3, 0.3, 0.31); skyMat.uniforms.hor.value.setRGB(0.42, 0.42, 0.43); }
  if (T === 'portaSemMao' && _cena.startsWith('07')) _porta = { phi: 0.5, movendo: true, mao: null, folha: null };
  if (T === 'passoParado' && _cena.startsWith('03') && t > 3.7 && t < 4.9) cards.elias.m.position.x = -1.0;
  if (T === 'colunaFrente' && _cena.startsWith('30')) { const F = rostoCartao('elias'); COLUNA.visible = true; COLUNA.material.opacity = 0.9; COLUNA.position.set(F.x, 0, F.z + 0.4); COLUNA.scale.set(0.6, 30, 1); }   // [063] coluna na frente do rosto
}
window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro(); { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); } if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`); r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
