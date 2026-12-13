// 064 · Rute e Noemi (narração 061_rute-e-noemi.mp3, 98,16 s; a última palavra termina em 98,24) — estilo Cartoon 3D.
// Livro de Rute. Sem texto, letras ou números. Deus não aparece (nenhuma luz divina nesta história). Nada de flash.
// Mortes com delicadeza: NUNCA na tela. "O marido morreu" = Noemi e os filhos tristes na porta, com o cajado dele encostado na parede (ausência);
// "os dois filhos também morreram" = as três mulheres sozinhas, de véu, tristes, com as duas ferramentas encostadas na parede.
// Lição 047: personagem feminina em carinho (abraço, bebê) usa 'reverente' (olhos fechados) ou 'ternura' (olhar baixo para o bebê), nunca bico,
// sobrancelha assimétrica ou olhar de canto; o rosto (olhar e p.cabeca) se volta para o objeto do gesto. Abraço: rosto com rosto, braços nas costas,
// quem toca fica à frente. Bebê no colo com escala 0,6 (p.obede, toon2.js), desenhado antes dos braços.
// A AUDIT é a de 063-elias-baal (cortado, bloqueado por nomeado ou figurante, altura, cabeça baixa, clareia, brilho, céu cinza, mão alheia no rosto,
// partícula no rosto, ajoelhado com câmera baixa, citado fora do _foco, porta, transformação) com regras novas [064]: bebê no colo (escala ≤ 0,6 e braços em
// volta), abraço (rosto com rosto, quem toca à frente, mão nas costas), carinho feminino (expressão proibida, rosto virado para longe), toque com quem
// toca atrás, "dar" sem o objeto chegar na palavra. Cada regra tem um caso em testeQuebra() que PRECISA falhar.
// Lugares (distantes no mundo): Belém (x = 0), Moabe (x = 200), a estrada (x = -200), o campo de Boaz (x = 400), a eira à noite (x = 600).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 98.3;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
// fala: A e B SEMPRE com os mesmos olhos e sobrancelhas (falaTriste↔sad, falaAlegre↔alegre, falaCorajoso↔corajoso, falaFirme↔firme, falaCalmo↔calmo)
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
const NUVENS = new THREE.Group(); scene.add(NUVENS);
for (let i = 0; i < 30; i++) {
  const g = new THREE.Group(); NUVENS.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, 200, -200, 400, 600][i % 5];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + (((i / 5) | 0) - 2.5) * 36 + rnd(i) * 10, 44 + rnd(i * 7) * 14, -140 - rnd(i * 3) * 40);
}
const ESTRELAS = new THREE.Group(); scene.add(ESTRELAS);
for (let i = 0; i < 90; i++) add(ESTRELAS, new THREE.Mesh(new THREE.CircleGeometry(0.3 + rnd(i * 3) * 0.35, 6), new THREE.MeshBasicMaterial({ color: '#fff6d8', fog: false })), 600 + (rnd(i) - 0.5) * 260, 7 + rnd(i * 7) * 30, -150 - rnd(i * 5) * 20, 0);

const chaoTx = (cor, rep = 8, claro = '250,240,200', escuro = '150,120,70') => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? claro : escuro},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const rachaTx = textura('#c8a46a', g => { g.strokeStyle = 'rgba(110,70,40,.55)'; g.lineWidth = 4; for (let i = 0; i < 60; i++) { let x = rnd(i * 3) * 512, y = rnd(i * 5) * 512; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (rnd(i * 7 + k) - 0.5) * 90; y += (rnd(i * 11 + k) - 0.5) * 90; g.lineTo(x, y); } g.stroke(); } }, 10);
const pedraMat = [toon('#b0a896'), toon('#a09886'), toon('#bcb4a2'), toon('#9a907c')];
const OBST = [];    // [045/048] objetos sólidos: { x, z, r } (círculo no chão) ou { m } (caixa do objeto); nenhum cartão dentro
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { OBST.push({ x, z, r: r * 1.25, o: 'rocha' }); const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1, cores = ['#7a9a4a', '#6a8a40', '#8aa85a'], y0 = 0) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(cores[k])), x + (k - 1) * 0.22 * s, y0 + 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function oliveira(x, z, s = 1, y0 = 0, folha = ['#8a9a6a', '#7a8c5e', '#94a476']) {
  OBST.push({ x, z, r: 0.24 * s, o: 'árvore' });
  const tr = add(scene, new THREE.Mesh(cil(0.13 * s, 0.24 * s, 1.5 * s, 8), toon('#7a5a3a')), x, y0 + 0.75 * s, z, 0.025); tr.rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 1.9, 0.85], [-0.7, 1.65, 0.6], [0.72, 1.7, 0.65], [0.1, 2.4, 0.55]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon(folha[Math.abs(Math.round(dx * 3)) % 3])), x + dx * s, y0 + dy * s, z, 0.03).scale.set(1.25, 0.75, 1);
}
function arvoreSeca(x, z, s = 1) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); OBST.push({ x, z, r: 0.2 * s, o: 'árvore seca' });
  add(g, new THREE.Mesh(cil(0.08 * s, 0.16 * s, 1.8 * s, 7), toon('#6a4a32')), 0, 0.9 * s, 0, 0.02);
  for (const [a, h, L] of [[0.7, 1.4, 0.9], [-0.8, 1.6, 0.8], [0.3, 1.9, 0.7], [-0.3, 1.2, 0.6]]) { const b = add(g, new THREE.Mesh(cil(0.03 * s, 0.06 * s, L * s, 6), toon('#6a4a32')), Math.sin(a) * L * s * 0.45, h * s + Math.cos(a) * L * s * 0.45, 0, 0.015); b.rotation.z = -a; }
  return g; }
function casa(x, z, w, d, h, cor = '#e2d2b0', rot = 0, porta = true) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g);
  const corpo = add(g, new THREE.Mesh(box(w, h, d), toon(cor)), 0, h / 2, 0, 0.03);
  add(g, new THREE.Mesh(box(w + 0.16, 0.14, d + 0.16), toon('#b89a70')), 0, h + 0.05, 0, 0.025);
  for (let i = 0; i < Math.round(w / 0.5); i++) add(g, new THREE.Mesh(cil(0.04, 0.04, 0.3, 6), toon('#7a5a3a')), -w / 2 + 0.25 + i * 0.5, h - 0.25, d / 2 + 0.06, 0).rotation.x = Math.PI / 2;
  if (porta) add(g, new THREE.Mesh(box(0.72, 1.35, 0.06), toon('#5a3a26')), 0, 0.675, d / 2 + 0.02, 0.02);
  for (const s of [-1, 1]) if (w > 2) add(g, new THREE.Mesh(box(0.34, 0.34, 0.05), toon('#3a2a22')), s * w * 0.3, h * 0.62, d / 2 + 0.02, 0.015);
  OBST.push({ m: corpo, o: 'casa' });
  return g;
}
const graoMat = toon('#e2b448'), hasteMat = toon('#c8983c'), restolhoMat = toon('#b89048'), secoMat = toon('#9a7a4a');
// campo de trigo (InstancedMesh: hastes + espigas), restolho (tocos baixos) e talos secos e caídos (a fome)
const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _sv = new THREE.Vector3(), _pv = new THREE.Vector3();
function trigo(x0, z0, w, d, n, alt = 0.95, seed = 0, grupo = scene) {
  const hg = cil(0.009, 0.013, 1, 4); hg.translate(0, 0.5, 0); const eg = esfera(0.028, 6, 5); eg.scale(1, 3.4, 1);
  const H1 = new THREE.InstancedMesh(hg, hasteMat, n), E1 = new THREE.InstancedMesh(eg, graoMat, n);
  for (let i = 0; i < n; i++) { const x = x0 + (rnd(i * 3 + seed) - 0.5) * w, z = z0 + (rnd(i * 7 + seed) - 0.5) * d, a = alt * (0.85 + rnd(i * 11 + seed) * 0.3), tx = (rnd(i * 13 + seed) - 0.5) * 0.25, tz = (rnd(i * 17 + seed) - 0.5) * 0.25;
    _e.set(tx, 0, tz); _q.setFromEuler(_e); _m4.compose(_pv.set(x, 0, z), _q, _sv.set(1, a, 1)); H1.setMatrixAt(i, _m4);
    const top = new THREE.Vector3(0, a, 0).applyQuaternion(_q); _e.set(tx * 2.2, 0, tz * 2.2 + 0.3); _q.setFromEuler(_e); _m4.compose(_pv.set(x + top.x, top.y + 0.06, z + top.z), _q, _sv.set(1, 1, 1)); E1.setMatrixAt(i, _m4); }
  grupo.add(H1); grupo.add(E1); return [H1, E1];
}
function restolho(x0, z0, w, d, n, seed = 0, mat = restolhoMat, alt = 0.12, grupo = scene) {
  const hg = cil(0.012, 0.016, 1, 4); hg.translate(0, 0.5, 0); const M = new THREE.InstancedMesh(hg, mat, n);
  for (let i = 0; i < n; i++) { _e.set((rnd(i * 5 + seed) - 0.5) * 0.5, 0, (rnd(i * 9 + seed) - 0.5) * 0.5); _q.setFromEuler(_e); _m4.compose(_pv.set(x0 + (rnd(i * 3 + seed) - 0.5) * w, 0, z0 + (rnd(i * 7 + seed) - 0.5) * d), _q, _sv.set(1, alt * (0.6 + rnd(i) * 0.8), 1)); M.setMatrixAt(i, _m4); }
  grupo.add(M); return M;
}
function talosSecos(x0, z0, w, d, n, seed = 0, grupo = scene) { // a fome: talos marrons tombados, sem espiga
  const hg = cil(0.01, 0.014, 1, 4); hg.translate(0, 0.5, 0); const M = new THREE.InstancedMesh(hg, secoMat, n);
  for (let i = 0; i < n; i++) { const a = 0.8 + rnd(i * 13 + seed) * 0.7, dir = rnd(i * 17 + seed) * 6.28; _e.set(Math.cos(dir) * a, 0, Math.sin(dir) * a); _q.setFromEuler(_e); _m4.compose(_pv.set(x0 + (rnd(i * 3 + seed) - 0.5) * w, 0, z0 + (rnd(i * 7 + seed) - 0.5) * d), _q, _sv.set(1, 0.4 + rnd(i) * 0.35, 1)); M.setMatrixAt(i, _m4); }
  grupo.add(M); return M;
}
function feixe3D(x, z, s = 1, inc = 0, grupo = scene) { // feixe de trigo em pé no campo
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.z = inc; grupo.add(g);
  add(g, new THREE.Mesh(cil(0.11 * s, 0.15 * s, 0.6 * s, 10), hasteMat), 0, 0.3 * s, 0, 0.02);
  add(g, new THREE.Mesh(cil(0.125 * s, 0.125 * s, 0.07 * s, 10), toon('#a8703a')), 0, 0.42 * s, 0, 0.015);
  add(g, new THREE.Mesh(new THREE.ConeGeometry(0.2 * s, 0.38 * s, 10), graoMat), 0, 0.78 * s, 0, 0.02);
  OBST.push({ x, z, r: 0.2 * s, o: 'feixe' });
  return g;
}
// uma espiga solta (3D): haste + espiga de grãos; deitada no chão ou caindo; comprimento ~0,42 m (lê como espiga no close)
function espiga3D() {
  const g = new THREE.Group(); scene.add(g);
  add(g, new THREE.Mesh(cil(0.012, 0.012, 0.3, 6), hasteMat), 0, -0.1, 0, 0.012);
  for (let k = 0; k < 6; k++) for (const s of [-1, 1]) add(g, new THREE.Mesh(esfera(0.022, 8, 6), graoMat), s * 0.018, 0.07 + k * 0.026, 0, 0.008).scale.set(1, 1.5, 1);
  add(g, new THREE.Mesh(cil(0.003, 0.003, 0.09, 4), hasteMat), 0, 0.24, 0, 0);
  return g;
}
const ESP_CHAO = espiga3D();           // a espiga que Rute pega no chão (S23)
const ESP_CAI = Array.from({ length: 5 }, () => espiga3D());   // as espigas que caem "de propósito" (S30)
const PAO = add(scene, new THREE.Mesh(esfera(0.1, 16, 12), toon('#d89a4a')), 0, -50, 0, 0.015); PAO.scale.set(2.0, 1.4, 1.5);   // [revisão v65] pão grande (≥ 10% da altura num plano de meia-largura 0,75)   // o pão que Boaz dá a Rute (S28)
// ovelhas (para o pequeno Davi): lã em nuvem, cara escura, patas
function ovelha(x, z, rot = 0, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(s); scene.add(g);
  for (const [dx, dy, dz, r] of [[0, 0.5, 0, 0.26], [-0.2, 0.52, 0.05, 0.2], [0.2, 0.52, -0.04, 0.2], [0, 0.66, 0, 0.18]]) add(g, new THREE.Mesh(esfera(r, 12, 10), toon('#fbf8f0')), dx, dy, dz, 0.02).scale.set(1.25, 0.9, 0.95);
  const cab = add(g, new THREE.Mesh(esfera(0.12, 12, 10), toon('#3a3036')), 0.38, 0.58, 0, 0.015); cab.scale.set(1.3, 1, 0.9);
  for (const sz of [-1, 1]) { add(g, new THREE.Mesh(esfera(0.05, 8, 6), toon('#3a3036')), 0.32, 0.64, sz * 0.12, 0.01).scale.set(1.6, 0.6, 0.8); add(g, new THREE.Mesh(esfera(0.022, 6, 5), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.47, 0.62, sz * 0.05, 0); }
  for (const [dx, dz] of [[-0.16, -0.1], [-0.16, 0.1], [0.16, -0.1], [0.16, 0.1]]) add(g, new THREE.Mesh(cil(0.03, 0.03, 0.3, 6), toon('#3a3036')), dx, 0.15, dz, 0.01);
  OBST.push({ x, z, r: 0.4 * s, o: 'ovelha' });
  return g;
}

// ——— BELÉM (x = 0): o muro com a porta da cidade (z = -9), as casas no morro atrás, a casa de Noemi (x = 6, fora do muro),
//     os campos na frente: secos e rachados na fome (CAMPO_SECO) e dourados quando a comida volta (CAMPO_BELEM) ———
const BX = 0, MURO_Z = -9, CASA_N = [BX + 6, -3.4];
const CAMPO_SECO = new THREE.Group(), CAMPO_BELEM = new THREE.Group(); scene.add(CAMPO_SECO); scene.add(CAMPO_BELEM);
{ add(scene, new THREE.Mesh(box(200, 0.06, 200), toon('#ffffff', { map: chaoTx('#c8b27a', 60) })), BX, -0.03, -40, 0);
  // morro da cidade
  const morro = add(scene, new THREE.Mesh(esfera(30, 40, 16), toon('#c8b080')), BX, -27, -26, 0); morro.scale.set(1.3, 1, 0.6);
  // muro com torres e a porta (abertura de 2,4 m com verga)
  const pedraMuro = toon('#d8c49a');
  for (const [x0, x1] of [[-12, -1.2], [1.2, 12]]) { const m = add(scene, new THREE.Mesh(box(x1 - x0, 3.0, 0.6), pedraMuro), BX + (x0 + x1) / 2, 1.5, MURO_Z, 0.03); OBST.push({ m, o: 'muro' });
    for (let x = x0 + 0.3; x < x1; x += 0.7) add(scene, new THREE.Mesh(box(0.38, 0.32, 0.6), pedraMuro), BX + x, 3.16, MURO_Z, 0.02); }
  for (const s of [-1, 1]) { const tw = add(scene, new THREE.Mesh(box(1.4, 4.2, 1.2), toon('#cfba8e')), BX + s * 1.9, 2.1, MURO_Z + 0.1, 0.035); OBST.push({ m: tw, o: 'torre' });
    for (const dx of [-0.45, 0, 0.45]) add(scene, new THREE.Mesh(box(0.32, 0.34, 1.2), toon('#cfba8e')), BX + s * 1.9 + dx, 4.37, MURO_Z + 0.1, 0.02); }
  add(scene, new THREE.Mesh(box(2.4, 0.5, 0.7), toon('#b89a70')), BX, 2.75, MURO_Z, 0.03);   // verga da porta
  add(scene, new THREE.Mesh(box(2.4, 2.5, 0.1), toon('#6a4a32')), BX, 1.25, MURO_Z - 0.45, 0.02);   // o fundo escuro da passagem
  // casas dentro do muro, subindo o morro
  for (let i = 0; i < 16; i++) { const x = BX - 11 + (i % 8) * 3.1 + rnd(i) * 0.8, z = MURO_Z - 2.6 - Math.floor(i / 8) * 3.2 - rnd(i * 3) * 0.6, h = 2.2 + rnd(i * 5) * 0.8;
    const y0 = Math.floor(i / 8) * 1.1 + 0.4; const c = casa(x, z, 2.2 + rnd(i * 7) * 0.8, 2.0, h, ['#e2d2b0', '#d8c6a0', '#ead8b8', '#d2bc94'][i % 4], 0, false); c.position.y = y0; }
  // casas fora do muro (bairro), a casa de Noemi e oliveiras
  casa(CASA_N[0], CASA_N[1], 3.0, 2.6, 2.5, '#e6d4b0');
  casa(BX + 9.6, -3.8, 2.6, 2.4, 2.3, '#dcc8a2'); casa(BX - 6.2, -4.2, 2.8, 2.4, 2.4, '#e0ceaa'); casa(BX - 9.8, -3.6, 2.4, 2.2, 2.2, '#d6c29a');
  oliveira(BX + 3.4, -5.6, 0.9); oliveira(BX - 3.6, -6.4, 0.85); oliveira(BX + 12.5, -6, 1.0); oliveira(BX - 13, -6.5, 1.0);
  // na fome: chão rachado, talos secos tombados e uma árvore seca (só nos planos 01–03)
  add(CAMPO_SECO, new THREE.Mesh(box(30, 0.02, 12), toon('#ffffff', { map: rachaTx })), BX, 0.005, 7.5, 0);
  talosSecos(BX, 7.5, 28, 11, 700, 3, CAMPO_SECO);
  CAMPO_SECO.add(arvoreSeca(BX - 4.5, 5.2, 1.1));
  // depois: o trigo dourado na frente da cidade (z de 3,5 a 13) com um caminho no meio
  trigo(BX - 7.5, 8.2, 13, 9, 1800, 0.95, 5, CAMPO_BELEM); trigo(BX + 7.5, 8.2, 13, 9, 1800, 0.95, 9, CAMPO_BELEM);
  // a estrada que passa na frente da cidade
  add(scene, new THREE.Mesh(box(60, 0.02, 2.2), toon('#dcc89e')), BX, 0.012, 1.6, 0);
}
const ARV_SECA = CAMPO_SECO.children.find(o => o.isGroup);
OBST.splice(OBST.findIndex(o => o.o === 'árvore seca'), 1);   // a árvore seca só existe nos planos da fome (ninguém anda ali)

// ——— MOABE (x = 200): chão avermelhado, mesas vermelhas ao fundo, a casa da família, a figueira que cresce, o arco do casamento ———
const MX = 200, CASA_M = [MX + 1.8, -3.3];
const ARCO = new THREE.Group(); scene.add(ARCO);
const FIGUEIRA = new THREE.Group(); scene.add(FIGUEIRA);
const CAJADO = new THREE.Group(); scene.add(CAJADO);
const FERRAM = new THREE.Group(); scene.add(FERRAM);
{ add(scene, new THREE.Mesh(box(200, 0.06, 200), toon('#ffffff', { map: chaoTx('#d4a070', 60, '250,220,190', '150,90,60') })), MX, -0.03, -40, 0);
  for (const [x, z, r, h, c] of [[-40, -70, 18, 9, '#c0704a'], [10, -90, 26, 12, '#b8644a'], [45, -60, 14, 7, '#c87a52'], [-80, -95, 30, 13, '#b06a48'], [80, -100, 24, 10, '#c0704a']]) {
    const pts = [[r, 0], [r * 0.92, h * 0.7], [r * 0.8, h], [0, h]].map(([a, b]) => new THREE.Vector2(a, b)); add(scene, new THREE.Mesh(new THREE.LatheGeometry(pts, 7), toon(c)), MX + x, 0, z, 0.15); }
  casa(CASA_M[0], CASA_M[1], 3.2, 2.6, 2.5, '#e0b894');
  casa(MX - 5.5, -4.5, 2.6, 2.2, 2.3, '#d8ac88');
  for (const [x, z] of [[-3.2, -5.5], [5.6, -6.0], [-8, -7]]) oliveira(MX + x, z, 0.9, 0, ['#9aa060', '#8a9454', '#a4ac6a']);
  // a figueira ao lado da casa (cresce no plano "depois de uns anos")
  add(FIGUEIRA, new THREE.Mesh(cil(0.08, 0.14, 1.2, 8), toon('#7a5a3a')), 0, 0.6, 0, 0.02);
  for (const [dx, dy, r] of [[0, 1.45, 0.6], [-0.45, 1.25, 0.42], [0.45, 1.3, 0.45]]) add(FIGUEIRA, new THREE.Mesh(esfera(r, 12, 10), toon('#5a8a3a')), dx, dy, 0, 0.025).scale.set(1.2, 0.8, 1);
  FIGUEIRA.position.set(CASA_M[0] + 2.6, 0, CASA_M[1] + 0.6);
  // arco de festa do casamento: dois postes e uma guirlanda de flores
  for (const s of [-1, 1]) add(ARCO, new THREE.Mesh(cil(0.05, 0.06, 2.6, 8), toon('#8a6a44')), s * 1.75, 1.3, 0, 0.015);
  for (let i = 0; i <= 18; i++) { const u = i / 18, x = lerp(-1.75, 1.75, u), y = 2.55 - 0.25 * Math.sin(Math.PI * u); add(ARCO, new THREE.Mesh(esfera(0.085, 8, 6), toon(['#e84a6a', '#f2c230', '#ffffff', '#b87ae8', '#4ab8e8'][i % 5])), x, y, 0, 0.012); }
  ARCO.position.set(MX, 0, -1.25);
  // o cajado do marido encostado na parede (a ausência) e as duas ferramentas dos filhos
  const cj = add(CAJADO, new THREE.Mesh(cil(0.03, 0.035, 1.7, 8), toon('#8a6a44')), 0, 0.84, 0, 0.015); cj.rotation.z = 0.12;
  CAJADO.position.set(CASA_M[0] - 0.62, 0, CASA_M[1] + 1.38);
  for (const s of [0, 1]) { const f = new THREE.Group(); FERRAM.add(f); f.position.set(s * 0.32, 0, 0); f.rotation.z = 0.1 + s * 0.06;
    add(f, new THREE.Mesh(cil(0.025, 0.03, 1.35, 8), toon('#8a6a44')), 0, 0.68, 0, 0.012); add(f, new THREE.Mesh(box(0.22, 0.06, 0.04), toon('#a8a8b0')), 0.08, 0.06, 0, 0.012); }
  FERRAM.position.set(CASA_M[0] - 1.25, 0, CASA_M[1] + 1.38);
}

// ——— A ESTRADA (x = -200): a estrada para Belém (eixo x) e o ramal que volta para Moabe (vai para o fundo, à direita, onde ficam as mesas vermelhas) ———
const EX = -200;
{ add(scene, new THREE.Mesh(box(200, 0.06, 200), toon('#ffffff', { map: chaoTx('#c8b884', 60) })), EX, -0.03, -40, 0);
  add(scene, new THREE.Mesh(box(80, 0.02, 2.2), toon('#dcc89e')), EX, 0.012, 0, 0);
  const ramal = add(scene, new THREE.Mesh(box(1.8, 0.02, 30), toon('#dcc89e')), EX + 5, 0.013, -13.5, 0); ramal.rotation.y = -0.32;
  for (const [x, z, r, h, c] of [[30, -70, 20, 9, '#c0704a'], [60, -90, 24, 11, '#b8644a'], [18, -100, 16, 8, '#c87a52']]) { const pts = [[r, 0], [r * 0.92, h * 0.7], [r * 0.8, h], [0, h]].map(([a, b]) => new THREE.Vector2(a, b)); add(scene, new THREE.Mesh(new THREE.LatheGeometry(pts, 7), toon(c)), EX + x, 0, z, 0.15); }
  for (const [x, z, r, c] of [[-50, -60, 22, '#b4b478'], [-20, -80, 26, '#a8ac70']]) add(scene, new THREE.Mesh(esfera(r, 20, 10), toon(c)), EX + x, -r * 0.6, z, 0.06).scale.set(1.6, 1, 1);
  for (let i = 0; i < 12; i++) rocha(EX - 14 + i * 2.6 + rnd(i) * 1.2, -2.6 - rnd(i * 3) * 2.4, 0.2 + rnd(i * 5) * 0.25, i);
  for (let i = 0; i < 8; i++) arbusto(EX - 12 + i * 3.4, 2.4 + rnd(i) * 1.5, 0.6);
  oliveira(EX - 4.5, -4.5, 1.0); oliveira(EX + 8.5, -5.5, 0.9); oliveira(EX - 9, -6, 1.1);
}

// ——— O CAMPO DE BOAZ (x = 400): trigo em pé no fundo (z < -2,2), a faixa já colhida (restolho) na frente, feixes em pé, a árvore de sombra ———
const CX = 400;
const FEIXES = [];
{ add(scene, new THREE.Mesh(box(200, 0.06, 200), toon('#ffffff', { map: chaoTx('#c8aa66', 60, '250,230,170', '140,110,50') })), CX, -0.03, -40, 0);
  trigo(CX, -9.5, 34, 14.5, 7000, 0.98, 21);
  restolho(CX, 1.0, 30, 6.4, 2600, 4);
  for (const [x, z, inc] of [[-3.2, -0.6, 0.05], [-2.4, -1.2, -0.06], [3.4, -0.4, 0.04], [4.4, -1.0, -0.05], [-5.6, 0.4, 0.03], [6.2, 0.2, -0.04]]) FEIXES.push(feixe3D(CX + x, z, 1, inc));
  oliveira(CX - 7.5, -1.5, 1.2); oliveira(CX + 9, -2.5, 1.1);
  for (const [x, z, r, c] of [[-40, -70, 24, '#b4b478'], [10, -90, 30, '#a8ac70'], [50, -60, 20, '#bcbc80']]) add(scene, new THREE.Mesh(esfera(r, 20, 10), toon(c)), CX + x, -r * 0.6, z, 0.06).scale.set(1.6, 1, 1);
}

// ——— A EIRA À NOITE (x = 600): chão de terra batida em roda, o monte de grãos, a lamparina ———
const NX = 600, MONTE = [NX - 0.6, -2.25];
// Boaz recostado no monte; Rute junto aos pés dele, 0,9 m à ESQUERDA na tela da câmera lateral (eixo da direita na tela ≈ (0,8; 0; −0,6))
const BZ_X = NX - 0.2, BZ_Z = -0.95, RU_X = BZ_X - 0.85 * 0.8 + 0.65 * 0.6, RU_Z = BZ_Z + 0.85 * 0.6 + 0.65 * 0.8;   // [revisão v65, 2ª] Rute 1,0 m à esquerda (na tela) dos pés dele: cabeças a ≥ 1 m
const LAMP = new THREE.Group(); scene.add(LAMP);
{ add(scene, new THREE.Mesh(box(200, 0.06, 200), toon('#ffffff', { map: chaoTx('#6a5a3a', 60, '170,150,110', '50,40,25') })), NX, -0.03, -40, 0);   // [revisão v65] chão azul-noite (o topo do quadro não fica cinza)
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(3.6, 48).rotateX(-Math.PI / 2), toon('#9a84b8')), NX, 0.004, -1.2, 0);
  for (let i = 0; i < 34; i++) { const a = i / 34 * Math.PI * 2; add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.16, 0), pedraMat[i % 4]), NX + Math.cos(a) * 3.7, 0.07, -1.2 + Math.sin(a) * 3.7, 0.015).scale.set(1.3, 0.6, 1); }
  const mt = add(scene, new THREE.Mesh(new THREE.ConeGeometry(1.05, 1.0, 24), graoMat), MONTE[0], 0.5, MONTE[1], 0.03); OBST.push({ x: MONTE[0], z: MONTE[1], r: 1.05, o: 'monte de grãos' });
  for (const [x, z] of [[-2.4, -2.7], [1.6, -2.6]]) feixe3D(NX + x, z, 1.0, 0.04);
  add(LAMP, new THREE.Mesh(cil(0.09, 0.12, 0.14, 10), toon('#a8683a')), 0, 0.07, 0, 0.012);
  add(LAMP, new THREE.Mesh(esfera(0.045, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffd070' })), 0.02, 0.19, 0, 0);
  LAMP.position.set(NX + 0.35, 0, -1.45);   // [revisão v65] do lado de Boaz (o brilho não fica atrás da cabeça de Rute)
  for (const [x, z, r, c] of [[-40, -90, 24, '#8a9470'], [10, -110, 30, '#7a8a68']]) add(scene, new THREE.Mesh(esfera(r, 20, 10), toon(c)), NX + x, -r * 0.85, z, 0.06).scale.set(1.6, 1, 1);
  oliveira(NX - 6, -5, 1.1); oliveira(NX + 6.5, -6, 1.0);
}
// o pequeno Davi, no morro fora de Belém, com as ovelhas
const DVX = BX - 16, DVZ = 6;
const OVELHAS = [ovelha(DVX - 1.25, DVZ - 0.6, 0.4, 0.9), ovelha(DVX + 1.3, DVZ - 0.9, 2.6, 0.95), ovelha(DVX + 0.7, DVZ - 2.2, 2.0, 0.85), ovelha(DVX - 1.0, DVZ - 2.4, 0.9, 0.9)];
oliveira(DVX - 2.6, DVZ - 4.2, 1.1);

// ——— efeitos: poeira, brilho da lamparina ———
const POEIRA = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(esfera(0.06, 10, 8), toon('#b8aca0', { transparent: true, opacity: 0 })); scene.add(m); return m; });
let _pi = 0;
function poeira(x, y, z, t0, t, s = 1, n = 6, cor = '#c8b898') { const f = clamp((t - t0) / 0.8); if (f <= 0 || f >= 1) return; for (let i = 0; i < n; i++) { const m = POEIRA[_pi++]; if (!m) return; const a = i / n * Math.PI * 2 + 0.3; m.visible = true; m.material.color.set(cor); m.position.set(x + Math.cos(a) * (0.1 + 0.3 * f) * s, y + 0.03 + 0.12 * f * s, z + Math.sin(a) * 0.12 * s); m.scale.setScalar((0.8 + 1.4 * f) * s); m.material.opacity = 0.75 * (1 - f); } }
const GLOWS = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 200, 120))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o, sy) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return null; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = o; m.userData = {}; return m; }
const EFEITOS = [...GLOWS];

// ——— personagens ———
const ELENCO = {
  noemi: { pele: '#e0b48c', manto: '#7a5a8a', barra: '#d8c8b0', faixa: '#4a3a5a', cabelo: '#b8b0a8', estilo: 'longo', capuz: '#c8bcd0', cilios: true, rugas: true },
  rute: { pele: '#d9a47a', manto: '#c0604a', barra: '#f2d8a0', faixa: '#7a3a2a', cabelo: '#4a2a1a', estilo: 'longo', capuz: '#f0d8a8', cilios: true },
  orfa: { pele: '#e2b98f', manto: '#4a8a7a', barra: '#e8dcc0', faixa: '#2a5a4a', cabelo: '#2a1d16', estilo: 'longo', capuz: '#d8c0a0', cilios: true },
  elimeleque: { pele: '#c99a72', manto: '#5a6a9a', faixa: '#3a3040', cabelo: '#4a3a30', estilo: 'curto', barba: '#5a4a3a' },
  malom: { pele: '#d9a87e', manto: '#8a7a4a', faixa: '#4a3a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  quiliom: { pele: '#c99a72', manto: '#6a8a5a', faixa: '#3a4a2a', cabelo: '#3a2418', estilo: 'curto' },
  boaz: { pele: '#c99a72', manto: '#2f5f9a', barra: '#e8c060', faixa: '#e8c060', cabelo: '#3a2a20', estilo: 'curto', barba: '#6a5a4a' },
  parente: { pele: '#e2b98f', manto: '#9a6a3a', barra: '#c8a868', faixa: '#5a3a20', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  viajante: { pele: '#b98a62', manto: '#9a7a4a', faixa: '#4a3a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#e6d3b0' },
  davi: { pele: '#e8c098', manto: '#c89a50', faixa: '#7a4a2a', cabelo: '#b8482a', estilo: 'curto' },
};
const HD = { noemi: 2.4, rute: 2.4, boaz: 2.0, orfa: 1.8, parente: 1.6, viajante: 1.6, elimeleque: 1.6, malom: 1.4, quiliom: 1.4, davi: 1.8 };
const ESC = { davi: 0.72 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.2, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
const _maos = {};   // [revisão 061] onde estão as mãos de cada um (mundo), para a AUDIT
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function pessoa(k, x, z, p, luzc, y = 0) {
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0,
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 }, sd).mao; return poseCartao(k, u, v); });
}
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
// [lição 051] o ponto REAL da pose (ajoelhado, sentado, bob e a rotação do lean, pivô no pé (300, 975)); todo efeito de rosto usa rostoCartao
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
  return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
// [064] o rosto também gira com p.cabeca (pivô no pescoço (300, 430))
const rostoCartao = (k, du = 0, dv = 0) => { const c = ((_pose[k] || {}).cabeca || 0) * Math.PI / 180, x = du, y = 292 + dv - 430; return poseCartao(k, 300 + x * Math.cos(c) - y * Math.sin(c), 430 + x * Math.sin(c) + y * Math.cos(c)); };
const topoCartao = k => poseCartao(k, 300, 150);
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
function noPlano(k, P) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), d = P.clone().sub(cam.position), s = m.position.clone().sub(cam.position).dot(n) / d.dot(n); return cam.position.clone().addScaledVector(d, s); }
const uvNoCartao = (k, Wp) => { const [u, v] = paraCartao(k, noPlano(k, Wp)); return desgira(k, u, v); };
// [064] o alvo da mão no espaço do BRAÇO (desfaz também a descida de ajoelhado/sentado/bob)
const uvMao = (k, Wp) => { const [u, v] = uvNoCartao(k, Wp), po = _pose[k] || {}; return [u, v - 210 * (po.aj || 0) - 150 * (po.aj ? 0 : po.sd || 0) - (po.bob || 0) * 1000]; };
const B = (t, s) => blinkAt(t, s);

// ——— figurantes: um cartão por figurante; o desenho só é refeito quando a pose muda ———
const FIGQ = 0.5;
const FIG = Array.from({ length: 40 }, () => { const c = canvas(800 * FIGQ, 1000 * FIGQ), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return { m, g: c.getContext('2d'), tx, key: '' }; });
let _fi = 0;
const r2 = o => JSON.stringify(o, (k, v) => typeof v === 'number' ? Math.round(v * 100) / 100 : v);
function fig(D, p, x, z, luzc, y = 0, s = 1) { const f = FIG[_fi++]; if (!f) return null; f.m.visible = true; f.m.position.set(x, y, z); f.m.scale.setScalar(s); f.m.material.color.set(luzc);
  const k = D.id + r2(p); if (k !== f.key) { f.key = k; f.g.setTransform(1, 0, 0, 1, 0, 0); f.g.clearRect(0, 0, 800 * FIGQ, 1000 * FIGQ); f.g.scale(FIGQ, FIGQ); f.g.translate(100, 0); drawRobed(f.g, p, D); f.tx.needsUpdate = true; }
  return f; }
const PELES = ['#d9a87e', '#c99a72', '#b98a62', '#e2b98f', '#a87850'];
const CAB = ['#2a1d16', '#3a2418', '#1e1612', '#6b4a30', '#4a3020'];
const ROUPAS = ['#5e7fa8', '#7a8a4a', '#8a6a9a', '#6a8a7a', '#a87a3a', '#4a7a6a', '#9a5a4a', '#5a6a9a', '#b8705a', '#6a5a8a'];
const POVO_D = Array.from({ length: 10 }, (_, i) => { const mulher = i % 2 === 0; return { id: 'v' + i, pele: PELES[(i + 2) % 5], manto: ROUPAS[i], barra: i % 3 ? '#e6d3b0' : null, cabelo: i === 5 ? '#e8e4dc' : CAB[(i + 1) % 5], estilo: mulher ? 'longo' : 'curto', barba: !mulher ? (i === 5 ? '#e8e4dc' : CAB[i % 5]) : null, capuz: mulher ? ['#e6d3b0', '#c98a6a', '#a8c0d8'][i % 3] : null, cilios: mulher }; });
const ANCIAO_D = Array.from({ length: 6 }, (_, i) => ({ id: 'a' + i, pele: PELES[i % 5], manto: ['#6a5a8a', '#5a7a6a', '#8a6a4a', '#4a5a7a', '#7a5a4a', '#5a6a5a'][i], barra: '#e6d3b0', faixa: '#3a3040', cabelo: '#e8e4dc', estilo: 'curto', barba: '#f0ece4', rugas: true, turbante: ['#e6d3b0', '#d8c8a8', '#c8b898'][i % 3] }));
const CEIF_D = Array.from({ length: 6 }, (_, i) => ({ id: 'c' + i, pele: PELES[(i + 1) % 5], manto: ['#a8885a', '#8a7a5a', '#b8946a', '#7a6a4a', '#9a8a60', '#a07a50'][i], faixa: '#5a3a20', cabelo: CAB[i % 5], estilo: 'curto', barba: i % 2 ? CAB[(i + 2) % 5] : null, turbante: ['#f0e4c8', '#e6d3b0', '#d8c8a8'][i % 3] }));

// ——— poses ———
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const PEDE = { ...ik(-1, 220, 560), ...ik(1, 380, 560), palmas: true };      // mãos abertas à frente (apelo)
const NAO = { ...ik(-1, 236, 545), ...ik(1, 364, 545), palmas: true };       // palmas à frente do peito ("não")
const ERGUE_ESTREITO = { ...ik(-1, 125, 225), ...ik(1, 475, 225) };          // braços erguidos (festa), mãos longe do rosto
const ORA = { ...ik(-1, 292, 505), ...ik(1, 308, 505) };                     // mãos postas no peito
const DEDO = { armL: 0.3, bendL: -0.3, ...ik(1, 486, 400), dedo: true };     // dedo erguido ao lado do rosto, cotovelo abaixo do ombro
const LADO = { armL: 0.3, bendL: -0.3, ...ik(1, 500, 580) };
const sobeDedo = k => k < 0.5 ? misturaPose(SOLTO, LADO, sm(k * 2)) : misturaPose(LADO, DEDO, sm(k * 2 - 1));
const MAO_E = bracoPos(SOLTO, -1).mao, MAO_D = bracoPos(SOLTO, 1).mao;
const APONTA_LADO = [598, 470], APONTA_LADO_E = [2, 470];
const PEITO_D = [326, 505], PEITO_E = [274, 505];
const COLO = { armL: 0.6, bendL: -1.9, armR: 0.6, bendR: -1.9 };   // o bebê no colo (antebraços por cima da manta)
const CESTO_E = ik(-1, 236, 590);                                      // braço esquerdo dobrado segurando o cesto
const alvo = (side, A, Bv, k) => ik(side, lerp(A[0], Bv[0], k), lerp(A[1], Bv[1], k));

// ——— câmera e luz ———
let _alvo = V3(0, 0, 0);
function camAt(p, l, fov = 40) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 40, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
// enquadramento padrão: câmera a d metros de (cx, cz), na altura cy, mirando ly
const quadro = (cx, cz, d, cy = 1.45, ly = 1.05, fov = 40) => camAt([cx, cy, cz + d], [cx, ly, cz], fov);
const quadroMove = (t, a, b, A, Bq, fov = 40) => { const k = sm((t - a) / (b - a)), q = A.map((v, i) => lerp(v, Bq[i], k)); quadro(q[0], q[1], q[2], q[3] ?? 1.45, q[4] ?? 1.05, fov); };
const AMB = {
  seco: { top: '#5a90d8', hor: '#f2dcb0', hs: '#fff0d8', hg: '#8a7050', hi: 2.25, kc: '#ffe8c0', ki: 2.0, luz: '#fff4e4', fog: '#f0dcb8' },
  dia: { top: '#3a86e0', hor: '#cfe2f4', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#e8e0cc' },
  cedo: { top: '#4a7ad0', hor: '#f8d0a0', hs: '#fff0e0', hg: '#8a7458', hi: 2.15, kc: '#ffd8b0', ki: 1.8, luz: '#fff2e6', fog: '#f0d4b0' },
  tarde: { top: '#3e78cc', hor: '#f0dcb8', hs: '#fff0da', hg: '#8a7458', hi: 2.2, kc: '#ffe2b8', ki: 1.9, luz: '#fff2e0', fog: '#f0dcbc' },
  triste: { top: '#4a6a9a', hor: '#d8c0b0', hs: '#e8e4f0', hg: '#6a6070', hi: 2.0, kc: '#e8dcd8', ki: 1.6, luz: '#f2eef2', fog: '#d8ccc8' },
  por: { top: '#5a5cb0', hor: '#ffa868', hs: '#ffdcbc', hg: '#7a5a48', hi: 2.0, kc: '#ffb878', ki: 1.7, luz: '#ffe4cc', fog: '#f0b890' },
  ouro: { top: '#4a6ec0', hor: '#ffcf90', hs: '#ffe8cc', hg: '#8a6a50', hi: 2.15, kc: '#ffd098', ki: 1.85, luz: '#ffeedc', fog: '#f4d0a4' },
  dia2: { top: '#5a8ad8', hor: '#e2ecf8', hs: '#fff0e0', hg: '#8a7a58', hi: 2.0, kc: '#ffe8c8', ki: 1.6, luz: '#fff4e8', fog: '#e8e4d8' },   // [064] a mesma família do 'dia' (rampa sem cinza, regra 23)
  crep: { top: '#2a3a90', hor: '#c87a70', hs: '#d8b8b8', hg: '#5a4a5a', hi: 1.75, kc: '#ffb080', ki: 1.25, luz: '#f0dcd0', fog: '#8a6a88' },   // [revisão v65] crepúsculo (ponte para a noite)
  noite: { top: '#1c2c86', hor: '#4a62b8', hs: '#9aa4d8', hg: '#3a3450', hi: 1.45, kc: '#ffc890', ki: 0.95, luz: '#e8dcd0', fog: '#3a4c9a' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki; scene.fog.color.set(a.fog);
  return a.luz;
}
// rampa de ambiente (mesma família de cor, lição 055/regra 23): mistura campo a campo
function ambienteMix(a, b, k) { const o = {}; for (const n of Object.keys(a)) o[n] = typeof a[n] === 'number' ? lerp(a[n], b[n], k) : mixc(a[n], b[n], k); return ambiente(o); }

// ——— frases e quem cada uma cita ([052] quem a frase cita entra no _foco) ———
const CITA = [
  [4.72, 5.04, ['noemi']], [5.36, 6.0, ['elimeleque']], [6.28, 6.8, ['malom', 'quiliom']],
  [11.36, 11.52, ['malom', 'quiliom']], [12.24, 12.48, ['orfa']], [12.68, 13.4, ['rute']],
  [14.64, 15.2, ['malom', 'quiliom']], [16.8, 17.12, ['noemi']],
  [22.8, 23.63, ['orfa', 'rute']], [27.12, 27.44, ['orfa']], [29.52, 29.84, ['rute']],
  [38.64, 38.88, ['noemi']], [45.68, 46.0, ['rute']], [51.96, 52.53, ['boaz']], [54.96, 55.2, ['rute']],
  [61.55, 61.84, ['noemi']], [62.48, 62.72, ['boaz']], [65.56, 65.84, ['rute']], [69.76, 70.0, ['boaz']],
  [75.47, 75.68, ['boaz']], [78.48, 78.72, ['parente']], [81.08, 81.28, ['boaz']], [81.88, 82.16, ['rute']],
  [85.04, 85.28, ['rute']], [85.44, 85.68, ['boaz']], [86.83, 87.12, ['noemi']], [93.96, 94.56, ['davi']],
];

// ——— conferência (AUDIT copiada de 063-elias-baal) + regras novas [064] ———
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _parts = [], _t = 0, _porta = null, _transf = null;
let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function altObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z)[1]; y0 = Math.min(y0, p); y1 = Math.max(y1, p); } return Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2; }
// [064] expressões: olhos fechados (para a regra dos 2 s) e as proibidas em carinho de personagem feminina (lição 047: bico, assimetria, olhar de canto)
const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora', 'reverente', 'falaChora'];
const CARINHO_PROIBIDO = ['sopra', 'calmo', 'falaCalmo', 'corajoso', 'falaCorajoso', 'sorrisoFalso', 'disfarca', 'confuso', 'falaConfuso', 'semi', 'falaSereno'];
function auditoria() {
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
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    const fr = 0.24 * s;
    const cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * fr * ax, Fw.y + sy * fr, Fw.z + sx * fr * az)));
    const bx0 = Math.min(...cs.map(c => c[0])), bx1 = Math.max(...cs.map(c => c[0])), by0 = Math.min(...cs.map(c => c[1])), by1 = Math.max(...cs.map(c => c[1]));
    // [revisão 061] mão de OUTRO personagem dentro da caixa do rosto (na tela) = ERRO
    for (const [o, hs] of Object.entries(_maos)) { if (o === k || !cards[o].m.visible) continue;
      for (const Hm of hs) { const q = proj(Hm.x, Hm.y, Hm.z); if (q[0] > bx0 && q[0] < bx1 && q[1] > by0 && q[1] < by1) res.caixas.push(`mão de ${o} no rosto de ${k}`); } }
    for (const [nome, o] of _parts) { if (!visivel(o) || (o.material && o.material.opacity < 0.05)) continue; const Q = o.getWorldPosition(new THREE.Vector3()), dq = cam.position.distanceTo(Q);
      const lx = (Q.x - Fw.x) * ax + (Q.z - Fw.z) * az, ly = Q.y - Fw.y;
      if (dq < dF && Math.abs(lx) < fr && Math.abs(ly) < fr) res.particulas.push(`partícula (${nome}) no rosto de ${k}`);
      else if (Math.abs(lx) < fr && Q.y > T.y && Q.y < T.y + 0.5 && dq < dF + 0.5) res.particulas.push(`partícula (${nome}) acima da cabeça de ${k}`); }
    // [055] glow preso a esta pessoa: não passa do topo da cabeça na projeção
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
  // [revisão 064 em 063-elias-baal, copiada] cabeça fatiada pela borda do canvas: topo da cabeça e cantos da caixa do rosto, girados pelo lean (pivô no pé), com u fora de [−100, 700] = ERRO
  for (const [k] of vis) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180, desce = 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0);   // [064] + descida de ajoelhado/sentado
    for (const [u, v] of [[300, 140], [150, 160], [450, 160], [150, 430], [450, 430]]) { const du = u - 300, dv = v + desce - 975, uu = 300 + du * Math.cos(a) - dv * Math.sin(a);
      if (uu < -100 || uu > 700) { res.caixas.push(`${k}: cabeça fora do canvas do cartão (u ${uu.toFixed(0)}, lean ${((_pose[k] || {}).lean || 0).toFixed(0)})`); break; } } }
  // [052] pose no chão sem ângulo de cima: ajoelhado OU sentado > 0,5 com câmera y − alvo.y < 1,2 = ERRO (regra 1)
  for (const [k] of vis) { const po = _pose[k] || {}, aj = Math.max(po.aj || 0, po.sd || 0), dy = cam.position.y - _alvo.y;
    if (aj > 0.5 && dy < 1.2) res.caixas.push(`${k} AJOELHADO/SENTADO (${aj.toFixed(2)}) com câmera baixa: y − alvo.y = ${dy.toFixed(2)} < 1,2`); }
  // [052] quem a frase cita entra no _foco
  for (const [a, b, nomes] of CITA) if (_t >= a && _t < b) for (const k of nomes) if (!_foco.includes(k)) res.caixas.push(`${k} é citado na frase (${a.toFixed(2)}–${b.toFixed(2)}) e está fora do _foco`);
  // [regra 23] céu cinza: max−min RGB < 25 com luminância < 230
  if (visivel(ceu)) for (const [nome, c] of [['alto', skyMat.uniforms.top.value], ['horizonte', skyMat.uniforms.hor.value]]) { const r = c.r * 255, g = c.g * 255, b = c.b * 255, lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (Math.max(r, g, b) - Math.min(r, g, b) < 25 && lum < 230) res.caixas.push(`céu cinza no ${nome} (max−min ${(Math.max(r, g, b) - Math.min(r, g, b)).toFixed(0)}, lum ${lum.toFixed(0)})`); }
  // [regra 24] folha de porta (não há porta que abre nesta história; o bloco fica para o teste)
  if (_porta) { const { phi, movendo, mao, folha } = _porta;
    for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
      for (const u of [-0.2, 0, 0.2]) { const px = P.x + u * sc * ax, pz = P.z + u * sc * az, dx = px - HINGE.x, dz = pz - HINGE.z, d = Math.hypot(dx, dz), ang = Math.atan2(-dz, -dx);
        if (d < PW + 0.1 && ang > phi - 0.02 && ang < PHI_MAX + 0.15) { res.caixas.push(`${k} no caminho da folha da porta (d ${d.toFixed(2)}, ângulo ${ang.toFixed(2)})`); break; } } }
    if (movendo) { if (!mao) res.caixas.push('porta se move sem mão na folha'); else { const A = proj(mao.x, mao.y, mao.z), Bp = proj(folha.x, folha.y, folha.z), dd = Math.hypot(A[0] - Bp[0], (A[1] - Bp[1]) * H / W);
      if (dd > 0.06) res.caixas.push(`porta se move com a mão longe da folha (${dd.toFixed(3)})`); } } }
  // [regra 29] o que se transforma (não há nesta história; o bloco fica para o teste)
  if (_transf) { const { nome, objs, P0, P, naPalavra, fim } = _transf, al = altObj(objs);
    if (naPalavra && al < 0.15) res.caixas.push(`TRANSFORMADO ${nome} com ${(al * 100).toFixed(0)}% < 15% do quadro`);
    if (fim) { const a = proj(P0.x, P0.y, P0.z), b = proj(P.x, P.y, P.z), d = Math.hypot((a[0] - b[0]) * W / H, a[1] - b[1]) / 2;
      if (d < 0.15) res.caixas.push(`TRANSFORMADO ${nome} se moveu só ${(d * 100).toFixed(0)}% da altura (< 15%)`); } }
  // ——— [064] REGRAS NOVAS ———
  // (1) bebê no colo: escala ≤ 0,6 e os dois antebraços em volta da manta (mãos na faixa da manta, v 520–650, u 190–410)
  for (const [k] of vis) { const po = _pose[k] || {}; if (!po.obede) continue;
    if (po.obedeEsc > 0.6 + 1e-6) res.caixas.push(`bebê no colo de ${k} com escala ${po.obedeEsc.toFixed(2)} > 0,6`);
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (u < 190 || u > 410 || v < 520 || v > 650) res.caixas.push(`bebê no colo de ${k} sem o braço ${sd < 0 ? 'esquerdo' : 'direito'} em volta (mão em ${u.toFixed(0)},${v.toFixed(0)})`); } }
  // (2) abraço: rosto com rosto (centros dos rostos a ≤ 0,6 m: as cabeças, de 0,6 m, se encostam), quem toca À FRENTE (≥ 0,04 m mais perto da câmera) e ao menos uma mão de quem toca nas COSTAS do outro
  //     (no plano do cartão do outro: |u − centro| ≤ 0,36 m, altura entre o ombro + 0,05 (escápula) e o ombro − 0,55)
  if (_abraco) { const { quem, outro } = _abraco; if (cards[quem].m.visible && cards[outro].m.visible) {
    const Fa = rostoCartao(quem), Fb = rostoCartao(outro), dRosto = Fa.distanceTo(Fb);
    if (dRosto > 0.6) res.caixas.push(`abraço sem rosto com rosto (${dRosto.toFixed(2)} m entre os rostos de ${quem} e ${outro})`);
    const dq = cam.position.distanceTo(cards[quem].m.position), dO = cam.position.distanceTo(cards[outro].m.position);
    if (dq > dO - 0.04) res.caixas.push(`abraço: ${quem} (quem toca) não está à frente de ${outro} (${(dO - dq).toFixed(3)} m < 0,04)`);
    const om = cards[outro].m, oa = yawDe(om), ombroY = poseCartao(outro, 300, 455).y;
    const nasCostas = (_maos[quem] || []).some(Hm => { const lu = (Hm.x - om.position.x) * Math.cos(oa) - (Hm.z - om.position.z) * Math.sin(oa); return Math.abs(lu) <= 0.36 && Hm.y <= ombroY + 0.05 && Hm.y >= ombroY - 0.55; });
    if (!nasCostas) res.caixas.push(`abraço: nenhuma mão de ${quem} nas costas de ${outro}`); } }
  // (3) carinho de personagem feminina: expressão proibida (bico, assimetria, olhar de canto) ou rosto virado para LONGE do objeto do gesto
  for (const { k, alvo: A, bebe } of _carinho) { if (!cards[k].m.visible) continue; const po = _pose[k] || {};
    if (bebe) { const F = rostoCartao(k), pf = proj(F.x, F.y, F.z), pa = proj(A.x, A.y, A.z), s = Math.abs(pa[0] - pf[0]) > 0.005 ? Math.sign(pa[0] - pf[0]) : -1;   // [revisão v65]
      if (Math.abs(po.look) > 0.1 || po.cabeca * s < 5) res.caixas.push(`bebê: o rosto de ${k} não aponta para o bebê (look ${po.look.toFixed(2)}, cabeça ${po.cabeca.toFixed(1)})`); }
    if (CARINHO_PROIBIDO.includes(po.e)) res.caixas.push(`carinho: ${k} com a expressão proibida '${po.e}' (lição 047)`);
    const F = rostoCartao(k), pf = proj(F.x, F.y, F.z), pa = proj(A.x, A.y, A.z), dx = pa[0] - pf[0];
    if (Math.abs(dx) > 0.03) { const s = Math.sign(dx); if (po.look * s < -0.05 || po.cabeca * s < -0.5) res.caixas.push(`carinho: o rosto de ${k} vira para longe do objeto do gesto (look ${po.look.toFixed(2)}, cabeça ${po.cabeca.toFixed(1)})`);
      else if (Math.abs(po.look) < 0.05 && Math.abs(po.cabeca) < 0.5 && !FECHA.includes(po.e) && po.e !== 'ternura') res.caixas.push(`carinho: ${k} olha para a lente, não para o objeto do gesto`); } }
  // (4) toque (mão no ombro, abraço): quem toca fica ≥ 0,04 m À FRENTE de quem é tocado (lição 042)
  for (const [quem, outro] of _toques) if (cards[quem].m.visible && cards[outro].m.visible) { const d = cam.position.distanceTo(cards[outro].m.position) - cam.position.distanceTo(cards[quem].m.position);
    if (d < 0.04) res.caixas.push(`toque: ${quem} toca ${outro} mas está ${d < 0 ? 'ATRÁS' : 'colado'} (${d.toFixed(3)} m < 0,04)`); }
  // (5) "dar": o objeto precisa estar visível e chegar ao destino (≤ 0,12 m) até a palavra
  if (_dar) { const { nome, obj, destino, palavra } = _dar, P = obj.getWorldPosition(new THREE.Vector3());
    if (!visivel(obj)) res.caixas.push(`dar: ${nome} invisível`);
    else if (_t >= palavra && P.distanceTo(destino) > 0.12) res.caixas.push(`dar: ${nome} não chegou ao destino na palavra (${P.distanceTo(destino).toFixed(2)} m)`); }
  // (6) [revisão v65] na eira, à noite: as cabeças de Rute e Boaz a menos de 25% da largura do quadro uma da outra (ou a menos de 0,8 m) = ERRO
  if (_eira) { const [a, b] = _eira; if (cards[a].m.visible && cards[b].m.visible) { const Fa = rostoCartao(a), Fb = rostoCartao(b), pa = proj(Fa.x, Fa.y, Fa.z), pb = proj(Fb.x, Fb.y, Fb.z);
    const dTela = Math.hypot((pa[0] - pb[0]) * W / 2, (pa[1] - pb[1]) * H / 2) / W, dM = Fa.distanceTo(Fb);
    if (dTela < 0.25) res.caixas.push(`eira: cabeças de ${a} e ${b} a ${(dTela * 100).toFixed(0)}% da largura (< 25%)`);
    if (dM < 0.8) res.caixas.push(`eira: cabeças de ${a} e ${b} a ${dM.toFixed(2)} m (< 0,8)`); } }
  res.caixas = [...new Set(res.caixas)];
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

// ——— helpers de cena ———
const TESTE_URL = new URLSearchParams(location.search).get('teste') || '';
// abraço [revisão v65]: quem (à frente, z + 0,06) e outro, rostos a 0,5 m; quem fica do lado sdQ (−1 esquerda, +1 direita) do outro; k = 0..1.
// O braço PRÓXIMO de cada um passa POR TRÁS do outro: o antebraço fica escondido atrás do outro cartão (p.semBraco) e só a MÃO aparece
// no lado de lá: a mão de quem toca na escápula do outro (v ≈ 450) e a mão do outro na cintura de quem toca (v ≈ 560), desenhadas no cartão
// de quem é tocado (p.maosOutro). Enquanto o braço ainda vai (k < 0,6) ele aparece estendido em direção às costas do outro.
function abraco(quem, outro, xO, z, sdQ, k, pQ, pO, L, sep = 0.5) {
  const xQ = xO + sdQ * sep, DQ = ELENCO[quem], DO = ELENCO[outro];
  poe(quem, xQ, z + 0.1); poe(outro, xO, z);
  const ladoQ = sdQ < 0 ? 'd' : 'e', ladoO = sdQ < 0 ? 'e' : 'd', fechado = k >= 0.6;
  const vaiQ = sdQ < 0 ? ikBaixo(1, 300 - sdQ * 190, 520) : ikBaixo(-1, 300 - sdQ * 190, 520);
  const vaiO = sdQ < 0 ? ikBaixo(-1, 300 + sdQ * 190, 560) : ikBaixo(1, 300 + sdQ * 190, 560);
  const livreQ = sdQ < 0 ? ikBaixo(-1, 250, 640) : ikBaixo(1, 350, 640);
  // a mão de quem toca na escápula do LADO DE LÁ do outro; a mão do outro na cintura do lado de lá de quem toca
  const escap = [300 - sdQ * 105, 450], cint = [300 + sdQ * 100, 560];
  const maoNoOutro = { de: [escap[0] - sdQ * 34, escap[1] - 18], ate: escap, manga: DQ.manto, pele: DQ.pele };
  const maoNoQuem = { de: [cint[0] + sdQ * 34, cint[1] + 6], ate: cint, manga: DO.manto, pele: DO.pele };
  pessoa(quem, xQ, z + 0.1, { ...pQ, ...misturaPose(SOLTO, { ...vaiQ, ...livreQ }, Math.min(1, k / 0.6)), ...(fechado ? { semBraco: ladoQ } : {}), maosOutro: fechado ? [maoNoQuem] : undefined, cabeca: -sdQ * 7 * k, look: -sdQ * 0.5 }, L);
  pessoa(outro, xO, z, { ...pO, ...misturaPose(SOLTO, vaiO, Math.min(1, k / 0.6)), ...(fechado ? { semBraco: ladoO } : {}), maosOutro: fechado ? [maoNoOutro] : undefined, cabeca: sdQ * 7 * k, look: sdQ * 0.5 }, L);
  if (fechado) { _maos[quem] = [doCartao(outro, ...escap), _maos[quem][sdQ < 0 ? 0 : 1]]; _maos[outro] = [doCartao(quem, ...cint), _maos[outro][sdQ < 0 ? 1 : 0]]; }
  if (k > 0.85) { _abraco = { quem, outro }; _toques.push([quem, outro]); }
}
const povo = (L, lista, pick) => lista.forEach(([x, z, i], j) => fig(POVO_D[i % 10], { blink: false, ...pick(j, x) }, x, z, L));
const ceifar = (t, i) => { const s = Math.sin(t * 5 + i * 1.7); return { ...ikBaixo(1, 420 + 60 * s, 640 + 40 * Math.abs(s)), ...ikBaixo(-1, 250, 620), foice: 1.9 + 0.5 * s, lean: 14 + 4 * s }; };

// Rute catando a espiga (45,44–47,5), contínua entre os planos 24, 24b e 25: estica a mão até a espiga no chão (ESP), pega em 46,6,
// leva até o cesto (47,1–47,45). A espiga 3D fica no chão até a mão chegar; depois ela é desenhada NA MÃO (p.espigaMao) e entra no cesto.
const RX = CX + 0.2, RZ = -1.5;
const CEIF_POS = [[-1.5, 0.45], [-0.9, 0.6], [1.0, 0.5], [1.95, 0.6]];   // [revisão v65] Rute atrás dos ceifeiros (que ficam em z = 0,5)
function catar(t, L) {
  poe('rute', RX, RZ);
  // a espiga fica NO PLANO do cartão (0,4 m à direita do centro), para a mão alcançar em qualquer câmera; o objeto 3D fica 4 cm à frente dele
  const m = cards.rute.m, a = yawDe(m), ESP_MAO = doCartao('rute', 500, 962), ESP = ESP_MAO.clone().add(V3(Math.sin(a) * 0.04, -0.04, Math.cos(a) * 0.04));
  const vai = ease(t, 45.75, 46.55), volta = ease(t, 46.65, 47.4), lean = 20 * vai * (1 - volta) + 4;
  _pose.rute = { aj: 1, lean };
  const MAO0 = poseCartao('rute', MAO_D[0], MAO_D[1]), CESTO = poseCartao('rute', 330, 590);
  const Wt = t < 46.62 ? MAO0.clone().lerp(ESP_MAO, vai) : ESP_MAO.clone().lerp(CESTO, volta);
  const uv = uvMao('rute', Wt), pegou = t >= 46.62 && t < 47.4;
  ESP_CHAO.visible = t < 46.62; ESP_CHAO.position.copy(ESP); ESP_CHAO.rotation.set(0, a, Math.PI / 2 - 0.15);
  pessoa('rute', RX, RZ, { e: 'neutral', blink: B(t, 2), look: 0.5, ajoelhado: 1, lean, ...CESTO_E, ...ikBaixo(1, uv[0], uv[1]), espigaMao: pegou ? 'd' : undefined, espigaAng: 0.9, cestaEspigas: t >= 47.4 ? 3 : 2 }, L);
}

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k];
  for (const k in _maos) delete _maos[k];
  FIG.forEach(f => f.m.visible = false); _fi = 0;
  GLOWS.forEach(m => { m.visible = false; m.userData = {}; }); _gi = 0; POEIRA.forEach(m => m.visible = false); _pi = 0;
  ESP_CHAO.visible = false; ESP_CAI.forEach(m => m.visible = false); PAO.visible = false;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _porta = null; _transf = null;
  _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null;
  _parts = [...POEIRA.map(m => ['poeira', m]), ...ESP_CAI.map(m => ['espiga', m]), ['pão', PAO]];
  const T = window.TESTE || TESTE_URL;
  // cenário que muda com o tempo
  CAMPO_SECO.visible = t < 5.9; CAMPO_BELEM.visible = t >= 18;
  ARCO.visible = t >= 11.2 && t < 13.42; FIGUEIRA.scale.setScalar(t < 13.42 ? 0.55 : lerp(0.55, 1.15, ease(t, 13.6, 15.4)));
  CAJADO.visible = t >= 9.28; FERRAM.visible = t >= 15.62;
  ESTRELAS.visible = false; NUVENS.visible = true; LAMP.visible = true;
  let L = ambiente(AMB.dia);

  if (t < 3.0) {
    // ——— 01 · "tipo assim, rolou uma fome pesada": a fome em Belém: chão rachado, talos secos tombados, a árvore seca; a cidade no morro ao fundo ———
    _cena = '01 fome'; L = ambiente(AMB.seco);
    camMove(t, 0, 3.0, [BX + 1.2, 1.9, 16.5], [BX + 0.9, 1.75, 14.8], [BX - 0.4, 2.6, -10], [BX - 0.4, 2.5, -10], 42);
  } else if (t < 4.56) {
    // ——— 02 · "pesada em belém": a família na porta de casa: Noemi olha o cesto vazio, a barriga dos filhos ronca, Elimeleque com a mão no queixo ———
    _cena = '02 família'; _foco = ['noemi', 'elimeleque']; _alt = 0.25; L = ambiente(AMB.seco);
    const cx = CASA_N[0], z = -0.75;
    camMove(t, 3.0, 4.56, [cx, 1.5, z + 7.2], [cx, 1.5, z + 6.9], [cx, 1.1, z], [cx, 1.1, z], 40);
    pessoa('malom', cx - 0.97, z, { e: 'sad', blink: B(t, 7), look: 0.3, ronco: 1, roncoFase: t }, L);
    pessoa('elimeleque', cx - 0.32, z, { e: 'sad', blink: B(t, 3), look: 0.4, maoQueixo: true, armL: 0.3, bendL: -0.3 }, L);
    pessoa('noemi', cx + 0.32, z, { e: 'sad', blink: B(t, 1), look: -0.3, cestaEspigas: 0, ...CESTO_E, armR: 0.3, bendR: -0.3 }, L);
    pessoa('quiliom', cx + 0.97, z, { e: 'sad', blink: B(t, 8), look: -0.4, ronco: 1, roncoFase: t + 0.3 }, L);
  } else if (t < 5.9) {
    // ——— 03 · "e noemi foi com elimeleque": câmera FIXA; os dois saem andando pela estrada (Elimeleque na frente, com o cajado; Noemi com a trouxa) ———
    _cena = '03 partem'; _foco = ['noemi', 'elimeleque']; _alt = 0.3;
    const cx = BX + 3.2, z = 1.6;
    quadro(cx, z, 6.5, 1.45, 1.05);
    const k = clamp((t - 4.56) / 1.34);
    pessoa('noemi', cx + lerp(-0.86, 0.14, k), z, { e: 'sad', blink: B(t, 1), look: 0.5, saco: true, ...ik(-1, 250, 600), ...ik(1, 350, 600), ...passo(t, 7) }, L);
    pessoa('elimeleque', cx + lerp(-0.14, 0.86, k), z - 0.05, { e: 'focus', blink: B(t, 3), look: 0.6, cajado: true, ...ik(-1, 196, 560), armR: 0.3, bendR: -0.3, ...passo(t, 7, 1.3) }, L);
  } else if (t < 7.42) {
    // ——— 04 · "e os dois filhos pra moabe": a estrada; os quatro atravessam o quadro para a direita, para as mesas vermelhas de Moabe (câmera fixa) ———
    _cena = '04 para Moabe'; _foco = ['elimeleque', 'noemi', 'quiliom', 'malom']; _alt = 0.2;
    quadro(EX, 0, 10.5, 1.5, 1.0);
    const k = clamp((t - 5.9) / 1.52), dx = 1.4 * k;
    pessoa('elimeleque', EX + 0.16 + dx, 0.05, { e: 'focus', blink: B(t, 3), look: 0.6, cajado: true, ...ik(-1, 196, 560), ...passo(t, 7, 1.3) }, L);
    pessoa('noemi', EX - 0.46 + dx, 0, { e: 'neutral', blink: B(t, 1), look: 0.5, saco: true, ...ik(-1, 250, 600), ...ik(1, 350, 600), ...passo(t, 7) }, L);
    pessoa('quiliom', EX - 1.08 + dx, -0.05, { e: 'neutral', blink: B(t, 8), look: 0.5, ...passo(t, 7, 0.6) }, L);
    pessoa('malom', EX - 1.7 + dx, 0, { e: 'neutral', blink: B(t, 7), look: 0.5, ...passo(t, 7, 2.1) }, L);
  } else if (t < 9.28) {
    // ——— 05 · "achando que ia dar certo…": em Moabe, na frente da casa nova; Elimeleque mostra a casa (braço aberto), Noemi junta as mãos, contente ———
    _cena = '05 dar certo'; _foco = ['noemi', 'elimeleque']; _alt = 0.35;
    const cx = MX + 0.35, z = -0.2;
    camMove(t, 7.42, 9.28, [cx + 0.2, 1.5, z + 5.9], [cx + 0.2, 1.5, z + 5.6], [cx + 0.2, 1.1, z], [cx + 0.2, 1.1, z], 40);
    const ab = ease(t, 7.6, 8.0), ju = ease(t, 7.9, 8.3);
    pessoa('noemi', cx - 0.45, z, { e: fala(t, 8.3, 9.1, 'falaAlegre', 'alegre'), blink: B(t, 1), look: 0.4, ...misturaPose(SOLTO, ORA, ju) }, L);
    pessoa('elimeleque', cx + 0.45, z, { e: 'alegre', blink: B(t, 3), look: 0.6, ...alvo(-1, MAO_E, [250, 600], ab), ...alvo(1, MAO_D, APONTA_LADO, ab), palmas: ab > 0.6 ? 'd' : undefined }, L);
  } else if (t < 11.2) {
    // ——— 06 · "só que lá o marido morreu,": SÓ a ausência: Noemi e os filhos tristes na porta; o cajado dele encostado sozinho na parede ———
    _cena = '06 ausência'; _foco = ['noemi']; _alt = 0.3;
    L = ambiente(AMB.triste);
    const cx = CASA_M[0] - 0.1, z = CASA_M[1] + 2.55;
    camMove(t, 9.28, 11.2, [cx, 1.45, z + 6.4], [cx, 1.45, z + 6.2], [cx, 1.0, z], [cx, 1.0, z], 40);
    const baixa = ease(t, 10.45, 10.95), mao = ease(t, 10.5, 10.95);
    pessoa('malom', cx - 0.78, z + 0.05, { e: 'sad', blink: B(t, 7), look: 0.5, bob: 0.008 * baixa }, L);
    pessoa('noemi', cx, z, { e: 'sad', blink: false, look: lerp(-0.5, 0, baixa), bob: 0.012 * baixa, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ikBaixo(1, ...PEITO_D) }, mao) }, L);
    pessoa('quiliom', cx + 0.78, z + 0.05, { e: 'sad', blink: B(t, 8), look: -0.5, bob: 0.008 * baixa }, L);
  } else if (t < 13.42) {
    // ——— 07 · "os filhos casaram com orfa e rute,": o casamento sob o arco de flores; os casais dão as mãos em "casaram" ———
    _cena = '07 casamento'; _foco = ['malom', 'rute', 'orfa', 'quiliom']; _alt = 0.28;
    const cx = MX, z = -0.3;
    camMove(t, 11.2, 13.42, [cx, 1.6, z + 7.7], [cx, 1.6, z + 7.5], [cx, 1.15, z], [cx, 1.15, z], 40);
    const k = ease(t, 11.55, 12.0);
    // casais: Malom + Rute (esquerda), Orfa + Quiliom (direita); as mãos se encontram no meio de cada par (os homens 4 cm à frente)
    pessoa('malom', cx - 0.97, z + 0.04, { e: 'alegre', blink: B(t, 7), look: 0.5, ...alvo(1, MAO_D, [452, 590], k), armL: 0.3, bendL: -0.3 }, L);
    pessoa('rute', cx - 0.33, z, { e: 'alegre', blink: B(t, 2), look: -0.4, ...alvo(-1, MAO_E, [148, 596], k), armR: 0.3, bendR: -0.3 }, L);
    pessoa('orfa', cx + 0.33, z, { e: 'alegre', blink: B(t, 4), look: 0.4, ...alvo(1, MAO_D, [452, 596], k), armL: 0.3, bendL: -0.3 }, L);
    pessoa('quiliom', cx + 0.97, z + 0.04, { e: 'alegre', blink: B(t, 8), look: -0.5, ...alvo(-1, MAO_E, [148, 590], k), armR: 0.3, bendR: -0.3 }, L);
  } else if (t < 15.62) {
    // ——— 08 · "e depois de uns anos os dois filhos também": a família na frente da casa; a figueira cresce ao lado (os anos passando), a luz muda devagar ———
    _cena = '08 uns anos'; _foco = ['malom', 'rute', 'noemi', 'orfa', 'quiliom']; _alt = 0.25;
    L = ambienteMix(AMB.dia, AMB.dia2, 0.5 - 0.5 * Math.cos((t - 13.42) * 2.9));
    const cx = CASA_M[0] + 0.2, z = CASA_M[1] + 2.6;
    quadro(cx, z, 8.4, 1.6, 1.1);
    pessoa('malom', cx - 1.22, z, { e: 'neutral', blink: B(t, 7), look: 0.3 }, L);
    pessoa('rute', cx - 0.61, z, { e: 'neutral', blink: B(t, 2), look: 0.2 }, L);
    pessoa('noemi', cx, z, { e: 'neutral', blink: B(t, 1), look: 0 }, L);
    pessoa('orfa', cx + 0.61, z, { e: 'neutral', blink: B(t, 4), look: -0.2 }, L);
    pessoa('quiliom', cx + 1.22, z, { e: 'neutral', blink: B(t, 8), look: -0.3 }, L);
  } else if (t < 16.8) {
    // ——— 09 · "morreram,": SÓ o luto: as três mulheres sozinhas e tristes, afastadas, de cabeça baixa; as duas ferramentas encostadas na parede ———
    _cena = '09 três sozinhas'; _foco = ['rute', 'noemi', 'orfa']; _alt = 0.25; L = ambiente(AMB.triste);
    const cx = CASA_M[0] + 0.2, z = CASA_M[1] + 2.6;
    quadro(cx, z, 8.6, 1.6, 1.1);
    const b = ease(t, 15.75, 16.3);
    pessoa('rute', cx - 1.25, z, { e: 'sad', blink: false, look: 0.3, bob: 0.01 * b, ...misturaPose(SOLTO, ORA, b) }, L);
    pessoa('noemi', cx, z, { e: 'sad', blink: false, look: 0, bob: 0.014 * b }, L);
    pessoa('orfa', cx + 1.25, z, { e: 'sad', blink: false, look: -0.3, bob: 0.01 * b, ...misturaPose(SOLTO, ORA, b) }, L);
  } else if (t < 18.36) {
    // ——— 10 · "deixando noemi sem ninguém.": Noemi sozinha, de perto; uma lágrima; baixa a cabeça em "ninguém" ———
    _cena = '10 sem ninguém'; _foco = ['noemi']; _alt = 0.45; L = ambiente(AMB.triste);
    const cx = CASA_M[0] + 0.2, z = CASA_M[1] + 2.6;
    camMove(t, 16.8, 18.36, [cx, 1.5, z + 3.5], [cx, 1.5, z + 3.25], [cx, 1.3, z], [cx, 1.3, z], 40);
    const b = ease(t, 17.5, 18.0);
    pessoa('noemi', cx, z, { e: 'sad', blink: false, look: 0, bob: 0.004 + 0.012 * b, lagrima: ease(t, 17.0, 17.4), ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ikBaixo(1, ...PEITO_D) }, ease(t, 16.9, 17.3)) }, L);
  } else if (t < 21.0) {
    // ——— 11 · "quando ela ouviu que belém tinha voltado a ter comida,": um viajante conta: aponta para longe (Belém) e mostra um feixe de trigo em "comida" ———
    _cena = '11 a notícia'; _foco = ['noemi', 'viajante']; _alt = 0.35;
    L = ambiente(AMB.dia);
    const cx = CASA_M[0] - 0.1, z = CASA_M[1] + 2.3;
    camMove(t, 18.36, 21.0, [cx, 1.5, z + 5.35], [cx, 1.5, z + 5.15], [cx, 1.15, z], [cx, 1.15, z], 40);
    const ap = ease(t, 19.0, 19.35) * (1 - ease(t, 19.9, 20.2)), mostra = ease(t, 20.1, 20.45);
    const sus = ease(t, 19.3, 19.6), feliz = ease(t, 20.4, 20.7);
    pessoa('viajante', cx - 0.5, z, { e: fala(t, 18.4, 20.9, 'falaAlegre', 'alegre'), blink: false, look: 0.5, feixe: 'd',
      ...alvo(-1, MAO_E, APONTA_LADO_E, ap), ...alvo(1, [372, 600], [470, 470], mostra) }, L);
    pessoa('noemi', cx + 0.5, z, { e: feliz > 0.5 ? 'alegre' : sus > 0.5 ? 'surprised' : 'sad', blink: false, look: -0.5, ...misturaPose(SOLTO, ORA, feliz) }, L);
  } else if (t < 22.0) {
    // ——— 12 · "decidiu voltar": Noemi, de perto, firme: assente e põe a mão no peito ———
    _cena = '12 decidiu'; _foco = ['noemi']; _alt = 0.45;
    const cx = CASA_M[0] + 0.4, z = CASA_M[1] + 2.3;
    camMove(t, 21.0, 22.0, [cx, 1.5, z + 3.4], [cx, 1.5, z + 3.25], [cx, 1.3, z], [cx, 1.3, z], 40);
    const m = ease(t, 21.05, 21.45);
    pessoa('noemi', cx, z, { e: 'corajoso', blink: false, look: -0.4, aceno: t > 21.45 && t < 21.95 ? 14 * Math.sin(Math.PI * (t - 21.45) / 0.5) : 0, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ikBaixo(1, ...PEITO_D) }, m) }, L);
  } else if (t < 23.65) {
    // ——— 13 · "e tentou liberar as noras:": a estrada; as três andam para a esquerda (Belém); Noemi para, olha para as duas e abre as mãos ———
    _cena = '13 liberar'; _foco = ['rute', 'noemi', 'orfa']; _alt = 0.25;
    const cx = EX + 0.15;
    quadro(cx, 0, 8.4, 1.5, 1.0);
    const k = clamp((t - 22.0) / 0.45), anda = t < 22.45, ab = ease(t, 22.6, 23.0);
    pessoa('rute', EX - 1.1 + 0.3 * (1 - k), 0, { e: ab > 0.5 ? 'sad' : 'neutral', blink: B(t, 2), look: 0.5, ...(anda ? passo(t, 7, 0.4) : {}) }, L);
    pessoa('noemi', EX + 0.3 * (1 - k), 0.05, { e: ab > 0.5 ? 'sad' : 'neutral', blink: false, look: ab > 0.5 ? 0.6 * Math.sin((t - 22.6) * 3) : -0.4, ...(anda ? passo(t, 7) : {}), ...misturaPose(SOLTO, PEDE, ab) }, L);
    pessoa('orfa', EX + 1.1 + 0.3 * (1 - k), 0, { e: ab > 0.5 ? 'sad' : 'neutral', blink: B(t, 4), look: -0.5, ...(anda ? passo(t, 7, 1.1) : {}) }, L);
  } else if (t < 26.92) {
    // ——— 14 · "volta pra tua vida, eu não tenho mais como te segurar": Noemi de perto: aponta o caminho de volta (Moabe, à direita);
    //          depois abre as mãos vazias e as deixa cair ———
    _cena = '14 volta pra tua vida'; _foco = ['noemi']; _alt = 0.45;
    quadroMove(t, 23.65, 26.92, [EX, 0.05, 3.7, 1.5, 1.3], [EX, 0.05, 3.5, 1.5, 1.3]);
    const ap = ease(t, 23.7, 24.05) * (1 - ease(t, 24.75, 25.05)), ab = ease(t, 25.1, 25.45), cai = ease(t, 26.1, 26.6);
    const PEITO2 = { ...ikBaixo(-1, ...PEITO_E), ...ikBaixo(1, ...PEITO_D) }, SOLTA = SOLTO;   // as mãos saem do peito e os braços caem (soltar), sem 'mão na cintura' (regra 4)
    const pose = ab > 0 ? misturaPose(misturaPose(SOLTO, PEITO2, ab), SOLTA, cai) : { armL: 0.3, bendL: -0.3, ...alvo(1, MAO_D, APONTA_LADO, ap), dedo: ap > 0.6 };   // aponta o caminho de volta com o dedo (a palma lia como "pare")
    pessoa('noemi', EX, 0.05, { e: fala(t, 23.66, 26.85, 'falaTriste', 'sad'), blink: false, look: ap > 0.3 ? 0.6 : 0.3, bob: 0.01 * cai, nega: t > 26.35 && t < 26.85 ? 9 * Math.sin((t - 26.35) * 18) * Math.sin(Math.PI * (t - 26.35) / 0.5) : 0, ...pose }, L);
  } else if (t < 28.15) {
    // ——— 15 · "e orfa chorou horrores": Orfa chorando abraça Noemi: rosto com rosto, a mão nas costas; Orfa (quem abraça) à frente ———
    _cena = '15 Orfa chora'; _foco = ['rute', 'noemi', 'orfa']; _alt = 0.35;
    quadro(EX - 0.05, 0, 6.0, 1.5, 1.1);
    const vem = clamp((t - 26.95) / 0.18), k = ease(t, 27.1, 27.3) * (1 - ease(t, 27.98, 28.13)), anda = t > 26.95 && t < 27.13;   // fechado (k ≥ 0,6) de ~27,2 a ~28,05
    const xO = EX + lerp(0.65, 0.5, vem);
    pessoa('rute', EX - 0.75, 0, { e: 'sad', blink: B(t, 2), look: 0.5 }, L);   // termina onde o abraço começa (sem salto)
    const pQ = { e: 'chora', blink: false, choro: ease(t, 27.0, 27.5), choroFase: (t * 1.3) % 1, ...(anda ? passo(t, 8, 0.5) : {}) };
    if (k > 0.01) abraco('orfa', 'noemi', EX, 0.05, 1, k, pQ, { e: 'sad', blink: false }, L);
    else { pessoa('noemi', EX, 0.05, { e: 'sad', blink: false, look: 0.5 }, L); pessoa('orfa', xO, 0.11, { ...pQ, look: -0.5 }, L); }
    if (k > 0.5) _carinho.push({ k: 'orfa', alvo: rostoCartao('noemi') });
  } else if (t < 29.36) {
    // ——— 16 · "e voltou,": plano aberto da estrada; Orfa volta pelo ramal para Moabe (para o fundo, à direita), chorando e olhando para trás;
    //          Noemi e Rute ficam (câmera fixa) ———
    _cena = '16 Orfa volta'; _foco = ['rute', 'noemi']; _alt = 0.3;   // Orfa sai do quadro: não fica no _foco (não é citada aqui)
    quadro(EX, 0, 6.0, 1.5, 1.05);
    const k = clamp((t - 28.15) / 1.21);
    pessoa('rute', EX - 0.75, 0, { e: 'sad', blink: B(t, 2), look: 0.6 }, L);
    pessoa('noemi', EX, 0.05, { e: 'sad', blink: false, look: 0.6, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, 420, 560), palmas: 'd' }, ease(t, 28.3, 28.7)) }, L);
    pessoa('orfa', EX + 0.6 + 1.25 * (t - 28.15), 0.1, { e: 'sad', blink: false, choro: 1, choroFase: (t * 1.3) % 1, look: 0.9, ...passo(t, 8.5, 0.5) }, L);   // de perfil (olhar para onde vai), 2,2 m/s, sai pela direita
  } else if (t < 30.92) {
    // ——— 17 · "mas rute travou o pé no chão": Rute de corpo inteiro, decidida; em "pé" bate o pé (o corpo sobe e desce) e a poeira levanta ———
    _cena = '17 trava o pé'; _foco = ['rute', 'noemi']; _alt = 0.4;
    camMove(t, 29.36, 30.92, [EX - 0.375, 1.3, 4.45], [EX - 0.375, 1.3, 4.3], [EX - 0.375, 0.95, 0], [EX - 0.375, 0.95, 0], 40);
    pessoa('noemi', EX, 0.05, { e: 'sad', blink: B(t, 1), look: -0.5 }, L);
    const sobe = ease(t, 30.05, 30.32) * (1 - ease(t, 30.36, 30.46));
    pessoa('rute', EX - 0.75, 0, { e: 'neutral', blink: false, look: 0.4, bob: -0.035 * sobe, walk: 1.2 * sobe, armL: 0.15, bendL: -0.1, armR: 0.15, bendR: -0.1 }, L);
    _pose.rute.anda = false;
    poeira(EX - 0.75 + 0.08, 0, 0.12, 30.42, t, 1.1, 8, '#c8b088');
  } else if (t < 35.4) {
    // ——— 18 · "e mandou aquele 'onde tu for eu vou, teu povo vai ser meu povo'" (momento-título): Rute fala com a mão estendida para Noemi,
    //          põe a mão no peito em "eu vou" e, em "meu povo", ABRAÇA Noemi: rosto com rosto, braço nas costas, Rute à frente ———
    _cena = '18 teu povo'; _foco = ['rute', 'noemi']; _alt = 0.4;
    quadroMove(t, 34.1, 35.3, [EX - 0.375, 0.05, 5.4, 1.5, 1.15], [EX - 0.25, 0.05, 4.4, 1.5, 1.2]);
    const est = ease(t, 31.9, 32.25) * (1 - ease(t, 32.65, 32.95)), peito = ease(t, 32.7, 33.0) * (1 - ease(t, 33.9, 34.2));
    const vem = clamp((t - 34.1) / 0.25), k = ease(t, 34.35, 34.6), anda = t > 34.1 && t < 34.35;
    const eR = t < 34.45 ? fala(t, 31.0, 34.4, 'falaTriste', 'sad') : 'reverente';   // [revisão v65] sem sobrancelha 'brava'
    if (k > 0.01) abraco('rute', 'noemi', EX, 0.05, -1, k, { e: eR, blink: false }, { e: k > 0.6 ? 'serenoSorri' : 'surprised', blink: false }, L);
    else {
      const brD = est > 0 ? alvo(1, MAO_D, [500, 530], est) : alvo(1, MAO_D, PEITO_D, peito);   // a mão DIREITA (do lado de Noemi) se estende para ela
      pessoa('rute', EX - lerp(0.75, 0.5, vem), 0.11, { e: eR, blink: false, look: 0.5, ...brD, palmas: est > 0.6 ? 'd' : undefined, armL: 0.3, bendL: -0.3, ...(anda ? passo(t, 7) : {}) }, L);
      pessoa('noemi', EX, 0.05, { e: t < 33.4 ? 'sad' : 'surprised', blink: false, look: -0.5 }, L);
    }
    if (k > 0.5) _carinho.push({ k: 'rute', alvo: rostoCartao('noemi') });
  } else if (t < 36.6) {
    // ——— 19 · "chegando em belém,": Noemi e Rute chegam andando diante da porta da cidade (câmera fixa, atravessam o quadro) ———
    _cena = '19 chegam'; _foco = ['rute', 'noemi']; _alt = 0.3;
    const cx = BX + 0.4, z = -4.6;
    quadro(cx, z, 6.5, 1.5, 1.25);
    const k = clamp((t - 35.4) / 1.2);
    pessoa('rute', cx + lerp(0.15, -0.85, k), z, { e: 'neutral', blink: B(t, 2), look: -0.5, ...passo(t, 7) }, L);
    pessoa('noemi', cx + lerp(0.85, -0.15, k), z + 0.05, { e: 'abatido', blink: false, look: -0.5, ...passo(t, 7, 1.4) }, L);
  } else if (t < 38.56) {
    // ——— 20 · "a cidade inteira ficou em choque,": o povo de Belém na frente da porta, em choque: mãos na boca, cochichos, olhos arregalados ———
    _cena = '20 choque'; L = ambiente(AMB.dia);
    camMove(t, 36.6, 38.56, [BX + 0.3, 1.55, -0.6], [BX + 0.3, 1.55, -0.85], [BX + 0.1, 1.2, -7.2], [BX + 0.1, 1.2, -7.2], 40);
    const fr = [[-0.75, -6.0, 0], [0.2, -5.85, 1], [1.05, -6.1, 2], [-1.6, -6.6, 3], [-0.25, -6.9, 4], [0.7, -6.95, 5], [1.65, -6.7, 6], [-1.1, -7.6, 7], [0.25, -7.7, 8], [1.25, -7.65, 9], [-1.9, -7.8, 1], [2.1, -7.75, 3]];
    povo(L, fr, (j, x) => { const c = ease(t, 36.7 + (j % 4) * 0.08, 37.05 + (j % 4) * 0.08);
      return { e: c > 0.5 ? 'choque' : 'neutral', look: -x * 0.4, ...(j % 3 === 0 && c > 0.5 ? { maoBoca: true, armL: 0.3, bendL: -0.3 } : j % 3 === 1 ? misturaPose(SOLTO, { ...ik(-1, 236, 545), ...ik(1, 364, 545), palmas: true }, c) : { cochicha: c > 0.5, armL: 0.3, bendL: -0.3 }) }; });
  } else if (t < 40.76) {
    // ——— 21 · "e noemi tava tão quebrada que falou": Noemi abatida, ombros caídos; Rute ao lado, preocupada ———
    _cena = '21 quebrada'; _foco = ['rute', 'noemi']; _alt = 0.4;
    const cx = BX + 0.25, z = -4.6;
    camMove(t, 38.56, 40.76, [cx, 1.5, z + 4.7], [cx, 1.5, z + 4.5], [cx, 1.2, z], [cx, 1.2, z], 40);
    const b = ease(t, 38.7, 39.4);
    pessoa('rute', cx - 0.4, z, { e: 'sad', blink: B(t, 2), look: 0.6 }, L);
    pessoa('noemi', cx + 0.4, z + 0.05, { e: 'abatido', blink: false, look: 0, bob: 0.016 * b, lean: -3 * b }, L);
  } else if (t < 43.44) {
    // ——— 22 · "'não me chama de noemi, me chama de mara',": Noemi fala com uma mulher da cidade: palmas de "não"; depois a mão no peito ———
    _cena = '22 Mara'; _foco = ['rute', 'noemi']; _alt = 0.3;
    const cx = BX + 0.45, z = -4.6;
    quadro(cx, z, 6.9, 1.5, 1.1);
    const nao = ease(t, 40.8, 41.15) * (1 - ease(t, 41.9, 42.2)), peito = ease(t, 42.15, 42.45);
    pessoa('rute', cx - 0.8, z, { e: 'sad', blink: B(t, 2), look: 0.5 }, L);
    pessoa('noemi', cx, z + 0.05, { e: fala(t, 40.77, 43.36, 'falaTriste', 'sad'), blink: false, look: 0.5, ...(peito > 0 ? misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ikBaixo(1, ...PEITO_D) }, peito) : misturaPose(SOLTO, NAO, nao)) }, L);
    fig(POVO_D[2], { e: 'surprised', blink: false, look: -0.5 }, cx + 0.95, z - 0.1, L);
  } else if (t < 45.44) {
    // ——— 23 · "de tão amarga que se sentia.": Noemi de perto, uma lágrima; Rute põe a mão no ombro dela (Rute à frente) e olha para ela ———
    _cena = '23 amarga'; _foco = ['rute', 'noemi']; _alt = 0.45;
    const cx = BX + 0.0, z = -4.6;
    camMove(t, 43.44, 45.44, [cx, 1.5, z + 4.4], [cx, 1.5, z + 4.25], [cx, 1.25, z], [cx, 1.25, z], 40);
    const m = ease(t, 43.6, 44.0);
    poe('rute', cx - 0.35, z + 0.07); poe('noemi', cx + 0.35, z);
    pessoa('noemi', cx + 0.35, z, { e: 'sad', blink: false, look: 0, bob: 0.012, lagrima: ease(t, 43.7, 44.1) }, L);
    pessoa('rute', cx - 0.35, z + 0.07, { e: 'sad', blink: false, look: 0.6, cabeca: 4 * m, armL: 0.3, bendL: -0.3, ...alvo(1, MAO_D, [562, 478], m) }, L);
    if (m > 0.8) { _toques.push(['rute', 'noemi']); _carinho.push({ k: 'rute', alvo: rostoCartao('noemi') }); }
  } else if (t < 47.15) {
    // ——— 24 · "aí rute foi catar espiga": o campo; Rute de joelhos no restolho (câmera alta 3/4) estica a mão para a espiga caída;
    //          em 46,25 corta para o CLOSE da espiga no chão (≥ 10% da altura): a mão chega em "espiga" (46,56), pega e sobe ———
    const close = t >= 46.3;
    _cena = close ? '24b espiga (close)' : '24 catar espiga'; _foco = close ? [] : ['rute']; _alt = close ? 0 : 0.25; L = ambiente(AMB.tarde);
    if (close) camMove(t, 46.3, 47.15, [RX + 0.48, 1.32, RZ + 0.72], [RX + 0.48, 1.34, RZ + 0.7], [RX + 0.33, 0.1, RZ - 0.2], [RX + 0.33, 0.12, RZ - 0.2], 32);   // fov fechado: o rosto fica fora do close
    else camMove(t, 45.44, 46.3, [RX + 1.0, 2.45, RZ + 3.5], [RX + 0.98, 2.43, RZ + 3.4], [RX + 0.22, 0.55, RZ], [RX + 0.22, 0.55, RZ], 40);
    catar(t, L);
    if (close && t < 46.62) { _obj = ['espiga', [ESP_CHAO]]; _objMin = 0.10; }
  } else if (t < 49.44) {
    // ——— 25 · "atrás dos ceifeiros pra elas não passarem fome": plano aberto e alto: os ceifeiros cortam o trigo com a foice;
    //          Rute, atrás deles, põe a espiga no cesto e continua catando ———
    _cena = '25 ceifeiros'; _foco = ['rute']; _alt = 0.15; L = ambiente(AMB.tarde);
    camMove(t, 47.15, 49.44, [CX + 0.35, 4.3, 6.2], [CX + 0.35, 4.25, 5.95], [CX + 0.25, 0.5, -0.6], [CX + 0.25, 0.5, -0.6], 40);
    CEIF_POS.forEach(([x, z], i) => fig(CEIF_D[i], { e: 'focus', blink: false, look: 0.2, ...ceifar(t, i) }, CX + x, z, L));
    if (t < 47.5) catar(t, L);
    else { const c = 0.5 - 0.5 * Math.cos((t - 47.5) * 3.2), k = ease(t, 47.5, 47.8);
      pessoa('rute', RX, RZ, { e: 'neutral', blink: B(t, 2), look: 0.5, ajoelhado: 1, lean: 4 + 14 * c, ...CESTO_E, ...misturaPose(ikBaixo(1, 330, 590), ikBaixo(1, 430 + 30 * c, 640 + 50 * c), k), cestaEspigas: 3 + (t > 48.6 ? 1 : 0) }, L); }
  } else if (t < 52.6) {
    // ——— 26 · "e, juro, caiu justo no campo de boaz,": o mesmo campo, câmera alta e fixa; Boaz chega andando pelo fundo e cumprimenta os ceifeiros ———
    _cena = '26 campo de Boaz'; _foco = ['rute', 'boaz']; _alt = 0.15; L = ambiente(AMB.tarde);
    camAt([CX + 0.6, 4.2, 6.3], [CX + 0.6, 0.55, -0.7], 40);
    CEIF_POS.forEach(([x, z], i) => { const sauda = ease(t, 51.6 + i * 0.1, 51.95 + i * 0.1);
      fig(CEIF_D[i], { e: sauda > 0.5 ? 'alegre' : 'focus', blink: false, look: 0.5 * sauda, ...(sauda > 0.01 ? { ...misturaPose(ceifar(t, i), { ...ikBaixo(1, 470, 470), ...ikBaixo(-1, 250, 620) }, sauda), foice: 1.9, lean: 14 * (1 - sauda), palmas: sauda > 0.6 ? 'd' : undefined } : ceifar(t, i)) }, CX + x, z, L); });
    const c = 0.5 + 0.5 * Math.sin((t - 49.44) * 3.2);
    pessoa('rute', RX, RZ, { e: 'neutral', blink: B(t, 2), look: 0.5, ajoelhado: 1, lean: 4 + 14 * c, ...CESTO_E, ...ikBaixo(1, 430 + 30 * c, 640 + 50 * c), cestaEspigas: 4 }, L);
    const k = clamp((t - 49.6) / 2.0), anda = t > 49.6 && t < 51.6, sauda = ease(t, 51.65, 52.0);
    pessoa('boaz', CX + lerp(1.9, 1.35, k), lerp(-2.4, -1.3, k), { e: 'alegre', blink: B(t, 5), look: -0.6, ...(anda ? passo(t, 7) : {}), armL: 0.3, bendL: -0.3, ...alvo(1, MAO_D, [470, 470], sauda), palmas: sauda > 0.6 ? 'd' : undefined }, L);
  } else if (t < 53.88) {
    // ——— 27 · "parente do falecido,": Boaz de perto, bondoso, mão no peito, olhando para o lado de Rute ———
    _cena = '27 parente'; _foco = ['boaz']; _alt = 0.45; L = ambiente(AMB.tarde);
    camMove(t, 52.6, 53.88, [CX + 1.35, 1.5, -1.3 + 3.4], [CX + 1.35, 1.5, -1.3 + 3.25], [CX + 1.35, 1.3, -1.3], [CX + 1.35, 1.3, -1.3], 40);
    const m = ease(t, 52.7, 53.1);
    pessoa('boaz', CX + 1.35, -1.3, { e: 'alegre', blink: false, look: -0.5, armL: 0.3, bendL: -0.3, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ikBaixo(1, ...PEITO_D) }, m) }, L);
  } else if (t < 56.6) {
    // ——— 28 · "e o jeito que ele tratou rute foi fora da curva:": câmera alta 3/4; Rute se levanta (animado) quando Boaz chega; ele a cumprimenta
    //          com a palma aberta e fala com ela, sorrindo; ela se inclina, respeitosa ———
    _cena = '28 tratou bem'; _foco = ['rute', 'boaz']; _alt = 0.25; L = ambiente(AMB.tarde);
    const cx = CX + 0.65;
    camMove(t, 53.88, 56.6, [cx + 0.5, 2.7, -1.4 + 6.1], [cx + 0.45, 2.6, -1.4 + 5.6], [cx, 0.95, -1.4], [cx, 0.95, -1.4], 40);
    const lev = ease(t, 53.95, 54.45), k = clamp((t - 53.9) / 0.45), anda = t > 53.9 && t < 54.35, ab = ease(t, 54.6, 54.95), inc = ease(t, 55.0, 55.35) * (1 - ease(t, 55.8, 56.1));
    pessoa('rute', RX, RZ, { e: inc > 0.5 ? 'reverente' : lev > 0.5 ? 'surprised' : 'neutral', blink: false, look: 0.6, ajoelhado: 1 - lev, lean: 8 * inc + 4 * (1 - lev), ...CESTO_E, armR: 0.3, bendR: -0.3, cestaEspigas: 4 }, L);
    pessoa('boaz', CX + lerp(1.35, 1.05, k), lerp(-1.3, -1.45, k), { e: fala(t, 55.55, 56.65, 'falaAlegre', 'alegre'), blink: false, look: -0.6, ...(anda ? passo(t, 7) : {}), armR: 0.3, bendR: -0.3, ...alvo(-1, MAO_E, [140, 540], ab), palmas: ab > 0.6 ? 'e' : undefined }, L);
  } else if (t < 58.36) {
    // ——— 29 · "proteção, comida," [revisão v65]: em "proteção" Boaz fica ENTRE Rute e os ceifeiros (ao fundo, à direita) com a palma à frente do peito
    //          virada para eles; em 57,5 corta para um plano mais perto (meia-largura ≥ 0,75, cabeças inteiras): em "comida" o pão grande viaja
    //          da mão de Boaz até a mão em concha de Rute (chega em 57,95) e ela o põe no cesto (58,0–58,3) ———
    const close = t >= 57.5;
    _cena = close ? '29b comida' : '29 proteção'; _foco = ['rute', 'boaz']; _alt = 0.35; L = ambiente(AMB.tarde);
    const cx = CX + 0.65, z = -1.4;
    if (close) camMove(t, 57.5, 58.36, [cx, 1.12, z + 4.15], [cx, 1.12, z + 4.05], [cx, 0.98, z], [cx, 0.98, z], 40);
    else quadro(cx, z, 4.8, 1.5, 1.15);
    for (const [x, zz, i] of [[0.7, -3.0, 0], [1.15, -3.4, 2]]) fig(CEIF_D[i], { e: 'neutral', blink: false, look: -0.3, foice: 1.9, ...ikBaixo(1, 420, 600) }, cx + x, zz, L);
    const pr = ease(t, 56.7, 57.0) * (1 - ease(t, 57.25, 57.5)), da = ease(t, 57.5, 57.7), vai = ease(t, 57.62, 57.95), concha = ease(t, 57.5, 57.7), cesto = ease(t, 58.0, 58.3);
    poe('rute', cx - 0.35, z); poe('boaz', cx + 0.35, z + 0.04);
    const CONCHA = { ...ikBaixo(1, 372, 600) };   // a mão direita em concha (virada para cima, na altura da cintura), a esquerda segura o cesto
    pessoa('rute', cx - 0.35, z, { e: vai > 0.8 ? 'alegre' : 'surprised', blink: false, look: 0.5, ...CESTO_E, ...misturaPose(misturaPose(SOLTO, CONCHA, concha), ikBaixo(1, 300, 636), cesto), cestaEspigas: 4 }, L);
    pessoa('boaz', cx + 0.35, z + 0.04, { e: 'alegre', blink: false, look: pr > 0.5 ? 0.6 : -0.5, ...alvo(1, MAO_D, [372, 540], pr), palmas: pr > 0.6 ? 'd' : undefined, ...alvo(-1, MAO_E, [100, 572], da) }, L);
    const DE = poseCartao('boaz', 100, 540), MAO = _maos.rute[1].clone().add(V3(0, 0.1, 0.08));
    PAO.visible = t >= 57.52; PAO.position.copy(t < 57.95 ? DE.clone().add(V3(0, 0, 0.08)).lerp(MAO, vai) : MAO);
    if (PAO.visible && t < 58.0) { _dar = { nome: 'pão', obj: PAO, destino: MAO, palavra: 57.95 }; }
    if (close && PAO.visible) { _obj = ['pão', [PAO]]; _objMin = 0.10; }
  } else if (t < 60.0) {
    // ——— 30 · "e até mandou o pessoal deixar espiga": Boaz fala com um ceifeiro (que traz um feixe) e aponta para o chão, para trás; o ceifeiro assente ———
    _cena = '30 mandou'; _foco = ['boaz']; _alt = 0.35; L = ambiente(AMB.tarde);
    const cx = CX + 1.9, z = -0.4;
    quadro(cx, z, 4.9, 1.5, 1.15);
    const ap = ease(t, 58.7, 59.05);
    pessoa('boaz', cx - 0.48, z, { e: fala(t, 58.7, 59.95, 'falaAlegre', 'alegre'), blink: false, look: 0.5, armR: 0.3, bendR: -0.3, ...alvo(-1, MAO_E, [90, 640], ap), palmas: ap > 0.6 ? 'e' : undefined }, L);
    fig(CEIF_D[3], { e: 'alegre', blink: false, look: -0.5, feixe: true, ...ik(-1, 262, 560), ...ik(1, 338, 560), aceno: t > 59.3 && t < 59.8 ? 12 * Math.sin(Math.PI * (t - 59.3) / 0.5) : 0 }, cx + 0.5, z - 0.05, L);
  } else if (t < 61.55) {
    // ——— 31 · "cair de propósito.": o ceifeiro passa e abre as mãos de propósito: as espigas CAEM do feixe até o chão; Rute vê, contente ———
    _cena = '31 cair de propósito'; _foco = ['rute']; _alt = 0.35; L = ambiente(AMB.tarde);
    const cx = CX + 0.7, z = 0.4;
    quadro(cx, z, 5.1, 1.4, 1.0);
    const solta = ease(t, 59.95, 60.2);
    const fg = fig(CEIF_D[3], { e: 'alegre', blink: false, look: -0.5, feixe: true, ...misturaPose({ ...ik(-1, 262, 560), ...ik(1, 338, 560) }, { ...ik(-1, 230, 600), ...ik(1, 370, 600) }, solta) }, cx + 0.48, z - 0.05, L);
    pessoa('rute', cx - 0.48, z + 0.1, { e: t > 60.3 ? 'alegre' : 'focus', blink: false, look: 0.6, ...CESTO_E, ...misturaPose(SOLTO, { ...ikBaixo(1, 360, 600) }, ease(t, 60.5, 60.9)), armL: CESTO_E.armL, bendL: CESTO_E.bendL, cestaEspigas: 4 }, L);
    // as espigas caem das mãos do ceifeiro (a partir de 60,08) até o chão, na frente dos dois
    const m = fg.m, a = Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
    ESP_CAI.forEach((e, i) => { const t0 = 60.08 + i * 0.07, f = clamp((t - t0) / 0.5), u = (300 + (i - 2) * 22 - 300) * 0.002, y0 = (1000 - 600) * 0.002;
      const x0 = m.position.x + u * Math.cos(a), z0 = m.position.z + 0.12 - u * Math.sin(a), xf = cx + 0.25 - i * 0.12, zf = z + 0.35 + (i % 2) * 0.12;
      e.visible = true; e.position.set(lerp(x0, xf, f), Math.max(0.03, y0 * (1 - f * f) + 0.03), lerp(z0, zf, f)); e.rotation.set(0, 0.4 * i, lerp(0.2, Math.PI / 2 - 0.1 + 0.3 * (i % 2), f)); });
    if (t > 60.08 && t < 60.62) { _obj = ['espigas caindo', ESP_CAI]; _objMin = t > 60.2 && t < 60.5 ? 0.10 : 0; }
  } else if (t < 62.45) {
    // ——— 32 · "noemi sacou": à tardinha, na porta da casa em Belém; Rute mostra o cesto cheio; Noemi tem a ideia (dedo erguido, cotovelo baixo) ———
    _cena = '32 sacou'; _foco = ['rute', 'noemi']; _alt = 0.35; L = ambiente(AMB.ouro);
    const cx = CASA_N[0], z = -0.75;
    quadro(cx, z, 4.8, 1.5, 1.15);
    pessoa('rute', cx - 0.45, z, { e: 'alegre', blink: false, look: 0.5, ...ik(-1, 262, 560), armR: 0.3, bendR: -0.3, cestaEspigas: 7 }, L);
    pessoa('noemi', cx + 0.45, z, { e: t > 61.8 ? 'alegre' : 'surprised', blink: false, look: -0.4, ...sobeDedo(ease(t, 61.7, 62.25)) }, L);
  } else if (t < 63.3) {
    // ——— 33 · "que boaz podia": Boaz, à tardinha, no campo, entre os feixes, bondoso ———
    _cena = '33 Boaz ao longe'; _foco = ['boaz']; _alt = 0.3; L = ambiente(AMB.ouro);
    camMove(t, 62.45, 63.3, [CX - 2.8, 1.5, 4.0], [CX - 2.8, 1.5, 3.8], [CX - 2.8, 1.15, -0.2], [CX - 2.8, 1.15, -0.2], 40);
    pessoa('boaz', CX - 2.8, -0.2, { e: 'alegre', blink: B(t, 5), look: 0.3, ...SOLTO }, L);
  } else if (t < 65.0) {
    // ——— 34 · "'resgatar' a família": Noemi pega as duas mãos de Rute, as duas sorrindo ———
    _cena = '34 a família'; _foco = ['rute', 'noemi']; _alt = 0.4; L = ambiente(AMB.ouro);
    const cx = CASA_N[0], z = -0.75;
    camMove(t, 63.3, 65.0, [cx, 1.5, z + 4.5], [cx, 1.5, z + 4.3], [cx, 1.2, z], [cx, 1.2, z], 40);
    const k = ease(t, 63.5, 63.95);
    pessoa('rute', cx - 0.4, z, { e: 'alegre', blink: B(t, 2), look: 0.5, ...ik(-1, 262, 560), ...alvo(1, MAO_D, [500, 596], k), cestaEspigas: 7 }, L);
    pessoa('noemi', cx + 0.4, z + 0.04, { e: fala(t, 63.6, 64.9, 'falaAlegre', 'alegre'), blink: false, look: -0.5, ...alvo(-1, MAO_E, [100, 604], k), armR: 0.3, bendR: -0.3 }, L);
  } else if (t < 66.3) {
    // ——— 35 · "e orientou rute a ir": Noemi explica, apontando para longe (o caminho da eira); Rute assente ———
    _cena = '35 orientou'; _foco = ['rute', 'noemi']; _alt = 0.4; L = ambienteMix(AMB.ouro, AMB.crep, ease(t, 65.4, 66.3));
    const cx = CASA_N[0] + 0.1, z = -0.75;
    quadro(cx, z, 4.6, 1.5, 1.2);
    const ap = ease(t, 65.15, 65.5);
    pessoa('rute', cx - 0.45, z, { e: 'neutral', blink: false, look: 0.5, ...ik(-1, 262, 560), armR: 0.3, bendR: -0.3, cestaEspigas: 7, aceno: t > 65.6 && t < 66.1 ? 12 * Math.sin(Math.PI * (t - 65.6) / 0.5) : 0 }, L);
    pessoa('noemi', cx + 0.45, z, { e: fala(t, 65.05, 66.25, 'falaAlegre', 'alegre'), blink: false, look: 0.4, armL: 0.3, bendL: -0.3, ...alvo(1, MAO_D, APONTA_LADO, ap), palmas: ap > 0.6 ? 'd' : undefined }, L);
  } else if (t < 74.48) {
    // ——— 36–39 · A EIRA À NOITE [revisão v65]: câmera ALTA e DE LADO (y − alvo ≥ 2,5); Boaz recostado no monte de grãos, dormindo (sentado,
    //          inclinado para o monte); Rute chega, ajoelha JUNTO AOS PÉS dele, curvada e de cabeça baixa ('reverente'), longe da cabeça dele
    //          (cabeças a ≥ 0,8 m e ≥ 25% da largura na tela). Em "cobertura" ela puxa a ponta do manto dele, com a mão visível.
    //          "ficou mexido": ele acorda e põe a mão no peito. "um parente mais próximo… primeiro": um plano mais perto, do mesmo lado e alto.
    const perto = t >= 71.2;
    _cena = '36–39 eira';
    _foco = ['rute', 'boaz']; _alt = 0.25; _ora = !perto; if (perto) _ora = false; L = ambiente(AMB.noite); ESTRELAS.visible = true; NUVENS.visible = false;
    // câmera da revisão (alta e de lado, direção (2,3; 2,9; 3,1)), mirando o MEIO do par, longe o bastante para os dois ficarem inteiros
    // [revisão v65, 2ª] fov 28 e alvo 0,3 m mais baixo, ainda alto e de lado: os dois com ≥ 25% da altura
    //          um só plano (66,3–74,48) com aproximação lenta de 71,2 em diante
    const MX2 = (BZ_X + RU_X) / 2 + 0.03 * 0.8, MZ2 = (BZ_Z + RU_Z) / 2 - 0.03 * 0.6, F = lerp(1.61, 1.55, ease(t, 67.3, 68.2));
    camAt([MX2 + 2.3 * F, 1.3 + 2.9 * F, MZ2 + 3.1 * F], [MX2, 1.3, MZ2], 28);   // alvo na altura que centra o par no quadro (sem a metade de chão vazio)
    _eira = ['rute', 'boaz'];
    // Boaz: recostado no monte (sentado, o tronco inclinado para o monte, à direita na tela)
    const acorda = ease(t, 69.65, 69.95), m = ease(t, 70.15, 70.55);
    poe('boaz', BZ_X, BZ_Z); _pose.boaz = { sd: 1, lean: 8 };
    // Rute: anda até junto dos pés dele (66,35–67,15), ajoelha (67,85–68,3), curva-se (68,2–68,55), estica a mão para a ponta do manto (68,55–68,85)
    const k = clamp((t - 66.35) / 0.25), anda = t > 66.35 && t < 66.6;
    const rx = lerp(RU_X + 0.1, RU_X, k), rz = lerp(RU_Z - 0.16, RU_Z, k);
    const aj = ease(t, 67.85, 68.3), cur = ease(t, 68.2, 68.55) * (1 - ease(t, 71.0, 71.4)), mao = ease(t, 68.55, 68.85) * (1 - ease(t, 70.4, 70.8));
    const puxa = ease(t, 68.9, 69.3) * (1 - ease(t, 70.4, 70.8)), ora = ease(t, 70.5, 70.9);
    poe('rute', rx, rz); _pose.rute = { aj, lean: 8 * cur };
    const HEM = poseCartao('boaz', 160, 790), PUX = HEM.clone().add(V3(-0.1, 0.02, 0.05));   // a ponta do manto junto aos pés dele
    const alvoMao = HEM.clone().lerp(PUX, puxa), uvR = uvMao('rute', alvoMao);
    const brR = misturaPose(misturaPose(SOLTO, ORA, aj * (1 - mao)), { armL: 0.3, bendL: -0.3, ...ikBaixo(1, uvR[0], uvR[1]) }, mao);
    const eR = t < 68.25 ? 'neutral' : t < 71.0 ? 'reverente' : 'neutral';
    pessoa('rute', rx, rz, { e: eR, blink: t < 68.2 ? B(t, 2) : false, look: 0.4, ajoelhado: aj, lean: 8 * cur, ...brR, ...(anda ? passo(t, 6.5) : {}) }, L);
    // a ponta do manto vai até a mão REAL de Rute (calculada depois do ik), no espaço do braço do cartão de Boaz
    const maoR = _maos.rute[1], ponta = mao > 0.5 ? uvMao('boaz', maoR) : null;
    const d1 = ease(t, 71.85, 72.3), ap = ease(t, 72.45, 72.8) * (1 - ease(t, 73.3, 73.6)), d2 = ease(t, 73.65, 73.95);
    const brB = perto ? (ap > 0 ? { armL: 0.3, bendL: -0.3, ...alvo(1, [486, 400], APONTA_LADO, ap) } : d2 > 0 ? sobeDedo(1) : sobeDedo(d1))
      : misturaPose({ ...ik(-1, 372, 566), ...ik(1, 226, 574) }, { armL: 0.3, bendL: -0.3, ...ikBaixo(1, ...PEITO_D) }, acorda * 0.4 + m * 0.6);
    const eB = perto ? fala(t, 71.25, 74.4, 'falaCalmo', 'calmo') : acorda > 0.5 ? (m > 0.5 ? 'alegre' : 'surprised') : 'sleep';
    pessoa('boaz', BZ_X, BZ_Z, { e: eB, blink: false, look: perto && ap > 0.5 ? 0.6 : -0.6, sentado: 1, lean: 8, ...brB, dedo: perto && ((d1 > 0.6 && ap < 0.4) || d2 > 0.6), pontaManto: ponta || undefined }, L);
    glow(LAMP.position.x, 0.3, LAMP.position.z - 0.15, 1.0, 0.55);
  } else if (t < 76.3) {
    // ——— 40 · "no dia seguinte, boaz resolveu": de manhã cedo; Boaz anda até a porta da cidade (câmera fixa, atravessa o quadro) ———
    _cena = '40 dia seguinte'; _foco = ['boaz']; _alt = 0.3;
    L = ambienteMix(AMB.crep, AMB.cedo, ease(t, 74.48, 75.6));   // [revisão v65] começa escuro e clareia
    const cx = BX - 0.2, z = -4.2;
    quadro(cx, z, 6.5, 1.5, 1.3);
    const k = clamp((t - 74.48) / 1.6), anda = k < 1;
    pessoa('boaz', cx + lerp(-0.86, 0.3, k), z, { e: 'corajoso', blink: B(t, 5), look: 0.5, ...(anda ? passo(t, 7) : {}) }, L);
  } else if (t < 78.0) {
    // ——— 41 · "tudo na porta da cidade,": na porta da cidade, com os anciãos em volta; Boaz explica de mãos abertas ———
    _cena = '41 porta da cidade'; _foco = ['boaz']; _alt = 0.3; L = ambiente(AMB.dia);
    const cx = BX + 0.1, z = -5.4;
    camMove(t, 76.3, 78.0, [cx + 0.4, 1.7, z + 6.6], [cx + 0.4, 1.7, z + 6.3], [cx + 0.2, 1.4, z - 1], [cx + 0.2, 1.4, z - 1], 40);
    const ab = ease(t, 76.4, 76.8);
    pessoa('boaz', cx, z, { e: fala(t, 76.35, 77.95, 'falaFirme', 'firme'), blink: false, look: 0.3, ...misturaPose(SOLTO, PEDE, ab) }, L);
    [[-1.25, -6.3], [1.25, -6.25], [-0.6, -7.1], [0.65, -7.15], [1.75, -7.3], [-1.75, -7.35]].forEach(([x, zz], i) => fig(ANCIAO_D[i], { e: 'focus', blink: false, look: -x * 0.4, ...(i < 2 ? { armL: 0.3, bendL: -0.3, maoQueixo: i === 0 } : {}) }, cx + x, zz, L));
  } else if (t < 80.88) {
    // ——— 42 · "o outro parente arregou com medo de perder a herança,": o parente, com medo, balança a cabeça, palmas de "não" e recua um passo;
    //          em "herança" aperta a bolsa contra o peito ———
    _cena = '42 arregou'; _foco = ['boaz', 'parente']; _alt = 0.35; L = ambiente(AMB.dia);
    const cx = BX + 0.3, z = -5.3;
    camAt([cx + 0.12, 1.5, z + 5.6], [cx + 0.12, 1.2, z], 40);
    const nao = ease(t, 78.55, 78.9) * (1 - ease(t, 79.95, 80.2)), rec = clamp((t - 79.0) / 0.65), anda = t > 79.0 && t < 79.65, bolsa = ease(t, 80.1, 80.4);
    pessoa('boaz', cx - 0.45, z, { e: 'calmo', blink: B(t, 5), look: 0.5 }, L);
    pessoa('parente', cx + 0.3 + 0.4 * rec, z - 0.05, { e: 'medo', blink: false, look: -0.4, nega: t > 78.6 && t < 79.4 ? Math.sin((t - 78.6) * 16) * 10 * Math.sin(Math.PI * (t - 78.6) / 0.8) : 0,
      ...(anda ? passo(t, 8) : {}), ...(bolsa > 0 ? { ...misturaPose(SOLTO, { ...ikBaixo(-1, 262, 560), ...ikBaixo(1, 330, 520) }, bolsa), bolsa: 'd' } : misturaPose(SOLTO, NAO, nao)) }, L);
  } else if (t < 82.4) {
    // ——— 43 · "e boaz assumiu rute": Boaz estende a mão; Rute põe a mão na dele; a outra mão dele a apresenta a todos ———
    _cena = '43 assumiu'; _foco = ['rute', 'boaz']; _alt = 0.4; L = ambiente(AMB.dia);
    const cx = BX + 0.15, z = -4.9;
    camMove(t, 80.88, 82.4, [cx, 1.5, z + 4.6], [cx, 1.5, z + 4.4], [cx, 1.2, z], [cx, 1.2, z], 40);
    const m = ease(t, 81.0, 81.4), r = ease(t, 81.4, 81.8), ap = ease(t, 81.9, 82.25);
    pessoa('rute', cx - 0.4, z, { e: r > 0.5 ? 'alegre' : 'neutral', blink: false, look: 0.5, armL: 0.3, bendL: -0.3, ...alvo(1, MAO_D, [500, 596], r) }, L);
    pessoa('boaz', cx + 0.4, z + 0.04, { e: 'alegre', blink: false, look: ap > 0.5 ? 0.4 : -0.5, ...alvo(-1, MAO_E, [100, 604], m), ...alvo(1, MAO_D, [560, 520], ap), palmas: ap > 0.6 ? 'd' : undefined }, L);
  } else if (t < 83.81) {
    // ——— 44 · "na frente de todo mundo.": plano aberto: Boaz e Rute de mãos dadas na frente; o povo e os anciãos atrás comemoram de braços erguidos ———
    _cena = '44 todo mundo'; _foco = ['rute', 'boaz']; _alt = 0.25; L = ambiente(AMB.dia);
    const cx = BX + 0.15, z = -4.9;
    quadro(cx, z, 7.6, 1.7, 1.25);
    pessoa('rute', cx - 0.4, z, { e: 'alegre', blink: false, look: 0.4, armL: 0.3, bendL: -0.3, ...ik(1, 500, 596) }, L);
    pessoa('boaz', cx + 0.4, z + 0.04, { e: 'alegre', blink: false, look: -0.4, ...ik(-1, 100, 604), armR: 0.3, bendR: -0.3 }, L);
    const fr = [[-1.4, -5.9, 0], [-0.55, -6.2, 1], [0.6, -6.15, 2], [1.5, -5.95, 3], [-1.9, -6.9, 4], [-0.95, -7.1, 5], [0.1, -7.2, 6], [1.05, -7.1, 7], [2.0, -6.9, 8], [-1.4, -7.9, 9], [1.5, -7.85, 1]];
    fr.forEach(([x, zz, i], j) => { const c = ease(t, 82.5 + (j % 3) * 0.06, 82.85 + (j % 3) * 0.06), d = j < 4 ? ANCIAO_D[j] : POVO_D[i];
      fig(d, { e: 'alegre', blink: false, look: -x * 0.3, ...misturaPose(SOLTO, ERGUE_ESTREITO, c) }, cx + x, zz, L, c * 0.06 * Math.abs(Math.sin(t * 6 + j))); });
  } else if (t < 86.83) {
    // ——— 45 · "e o mais doido: rute e boaz tiveram obede,": na casa, à luz dourada: Rute com o bebê Obede no colo (escala 0,6), olhando para ele;
    //          Boaz ao lado, a mão no ombro dela (Boaz à frente), olhando o bebê ———
    _cena = '45 Obede'; _foco = ['rute', 'boaz']; _alt = 0.4; L = ambiente(AMB.ouro);
    const cx = CASA_N[0] - 0.05, z = -0.75;
    camMove(t, 83.81, 86.83, [cx, 1.5, z + 4.7], [cx, 1.5, z + 4.3], [cx, 1.2, z], [cx, 1.2, z], 40);
    const m = ease(t, 84.0, 84.4), emb = Math.sin(t * 2.2) * 2;
    poe('rute', cx - 0.375, z); poe('boaz', cx + 0.375, z + 0.06);
    pessoa('rute', cx - 0.375, z, { e: 'ternura', blink: false, look: 0, cabeca: -10, lean: emb, obede: true, bebeAcordado: t > 85.6, ...COLO }, L);
    pessoa('boaz', cx + 0.375, z + 0.06, { e: 'alegre', blink: B(t, 5), look: -0.5, cabeca: -3, ...alvo(-1, MAO_E, [10, 474], m), armR: 0.3, bendR: -0.3 }, L);
    if (m > 0.8) _toques.push(['boaz', 'rute']);
    _carinho.push({ k: 'rute', alvo: poseCartao('rute', 251, 528), bebe: true });
  } else if (t < 88.4) {
    // ——— 46 · "noemi criou o bebê no colo": Noemi com Obede no colo, embalando devagar; o rosto inclinado para ele (ternura) ———
    _cena = '46 no colo'; _foco = ['noemi']; _alt = 0.45; L = ambiente(AMB.ouro);
    const cx = CASA_N[0] + 0.9, z = -0.6;
    camMove(t, 86.83, 88.4, [cx, 1.5, z + 3.5], [cx, 1.5, z + 3.3], [cx, 1.25, z], [cx, 1.25, z], 40);
    pessoa('noemi', cx, z, { e: 'ternura', blink: false, look: 0, cabeca: -10, lean: 3 * Math.sin((t - 86.83) * 2.4), obede: true, bebeAcordado: true, ...COLO }, L);
    _carinho.push({ k: 'noemi', alvo: poseCartao('noemi', 251, 528), bebe: true });
  } else if (t < 90.75) {
    // ——— 47 · "como se a vida tivesse voltado a respirar,": Noemi de perto, sorrindo para o bebê; atrás, o trigo dourado de Belém ———
    _cena = '47 respirar'; _foco = ['noemi']; _alt = 0.45; L = ambiente(AMB.ouro);
    const cx = BX - 2.2, z = 2.7;
    camMove(t, 88.4, 90.75, [cx + 0.25, 1.45, z - 3.3], [cx - 0.1, 1.5, z - 3.1], [cx, 1.25, z], [cx, 1.3, z], 40);
    pessoa('noemi', cx, z, { e: 'ternura', blink: false, look: 0, cabeca: -10, lean: 3 * Math.sin((t - 86.83) * 2.4), obede: true, bebeAcordado: true, ...COLO, bob: -0.006 * ease(t, 88.9, 89.3) }, L);
    _carinho.push({ k: 'noemi', alvo: poseCartao('noemi', 251, 528), bebe: true });
  } else if (t < 92.6) {
    // ——— 48 · "e dessa história saiu a família": a família inteira na frente de Belém, ao entardecer: Rute, Noemi com Obede, Boaz ———
    _cena = '48 a família'; _foco = ['rute', 'noemi', 'boaz']; _alt = 0.28; L = ambiente(AMB.por);
    const cx = BX + 0.2, z = -1.0;
    camMove(t, 90.75, 92.6, [cx, 1.6, z + 7.0], [cx, 1.6, z + 6.8], [cx, 1.2, z], [cx, 1.2, z], 40);
    pessoa('rute', cx - 0.82, z, { e: 'alegre', blink: B(t, 2), look: 0.4 }, L);
    pessoa('noemi', cx, z + 0.03, { e: 'ternura', blink: false, look: 0, cabeca: -10, obede: true, bebeAcordado: true, ...COLO }, L);
    pessoa('boaz', cx + 0.82, z, { e: 'alegre', blink: B(t, 5), look: -0.4 }, L);
    _carinho.push({ k: 'noemi', alvo: poseCartao('noemi', 251, 528), bebe: true });
  } else if (t < 94.66) {
    // ——— 49 · "que lá na frente vai chegar em davi —": anos depois, no morro fora de Belém, o menino Davi toca a lira entre as ovelhas ———
    _cena = '49 Davi'; _foco = ['davi']; _alt = 0.4; L = ambiente(AMB.por);
    camMove(t, 92.6, 94.66, [DVX + 0.2, 1.15, DVZ + 3.3], [DVX + 0.2, 1.15, DVZ + 3.1], [DVX, 0.85, DVZ], [DVX, 0.85, DVZ], 40);
    const dd = Math.sin(t * 9);
    pessoa('davi', DVX, DVZ, { e: 'alegre', blink: B(t, 9), look: 0.2, lira: true, ...ik(-1, 250, 560), ...ik(1, 330 + 14 * dd, 600) }, L);
  } else {
    // ——— 50 · "tipo um recomeço costurado na dor, mas real.": Noemi com Obede e Rute ao lado (a mão no ombro dela), de perto;
    //          depois a câmera se afasta e sobe devagar: a casa, o trigo e Belém ao pôr do sol ———
    _cena = '50 recomeço'; _foco = ['rute', 'noemi']; _alt = 0;
    L = ambiente(AMB.por);
    const cx = CASA_N[0] + 0.3, z = -0.7;
    camMove(t, 95.6, 98.3, [cx, 1.5, z + 4.4], [cx - 1.2, 3.6, z + 11.5], [cx, 1.2, z], [cx - 0.8, 1.3, z - 2], 40, 44);
    const m = ease(t, 94.8, 95.2);
    poe('rute', cx - 0.375, z + 0.06); poe('noemi', cx + 0.375, z);
    pessoa('noemi', cx + 0.375, z, { e: 'ternura', blink: false, look: 0, cabeca: -10, obede: true, bebeAcordado: true, ...COLO }, L);
    pessoa('rute', cx - 0.375, z + 0.06, { e: 'alegre', blink: B(t, 2), look: 0.5, cabeca: 4, armL: 0.3, bendL: -0.3, ...alvo(1, MAO_D, [552, 478], m) }, L);
    if (m > 0.8) _toques.push(['rute', 'noemi']);
    _carinho.push({ k: 'noemi', alvo: poseCartao('noemi', 251, 528), bebe: true });
  }

  if (T) testeQuebra(T, t);   // só nos testes da AUDIT (?teste=…): cada caso PRECISA falhar
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  FIG.forEach(f => { if (f.m.visible) f.m.rotation.set(0, yawDe(f.m), 0); });
  ceu.position.copy(cam.position);
  if (_semBrilho) EFEITOS.forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra da AUDIT (rodados com motor/../scratchpad audit-teste.mjs: ?teste=… e um trecho de tempo)
function testeQuebra(T, t) {
  const c = k => cards[k].m, L = '#ffffff';
  if (T === 'cortado' && _cena.startsWith('12')) c('noemi').position.x += 0.9;
  if (T === 'bloqueado' && _cena.startsWith('21')) c('rute').position.set(c('noemi').position.x, 0, c('noemi').position.z + 1.2);
  if (T === 'figBloqueia' && _cena.startsWith('12')) { const f = FIG[_fi++]; f.m.visible = true; f.m.position.set(c('noemi').position.x, 0, c('noemi').position.z + 1.4); f.m.scale.setScalar(1); f.m.rotation.set(0, yawDe(f.m), 0); }
  if (T === 'pequeno' && _cena.startsWith('12')) camAt([CASA_M[0] + 0.4, 1.5, CASA_M[1] + 2.3 + 9], [CASA_M[0] + 0.4, 1.3, CASA_M[1] + 2.3], 40);
  if (T === 'cabecaBaixa' && _cena.startsWith('12')) camAt([CASA_M[0] + 0.4, 1.5, CASA_M[1] + 2.3 + 3.3], [CASA_M[0] + 0.4, 2.7, CASA_M[1] + 2.3], 40);
  if (T === 'clareia' && _cena.startsWith('12')) { const F = rostoCartao('noemi'); glow(F.x, F.y, F.z + 0.1, 0.5, 0.9); }
  if (T === 'brilho' && _cena.startsWith('12')) { const k = ease(t, 21.3, 21.6), F = cam.getWorldDirection(new THREE.Vector3()); for (let i = 0; i < 4; i++) glow(cam.position.x + F.x * (1 + i * 0.01), cam.position.y + F.y * (1 + i * 0.01), cam.position.z + F.z * (1 + i * 0.01), 8, k); }
  if (T === 'cima' && _cena.startsWith('12')) { _cima = ['noemi']; _pose.noemi.cima = 0.5; }
  if (T === 'dentro' && _cena.startsWith('12')) c('noemi').position.set(CASA_M[0], 0, CASA_M[1]);
  if (T === 'objPequeno' && _cena.startsWith('24b')) camAt([CX + 0.4, 6, 12], [CX + 0.4, 0.3, 1.2], 40);
  if (T === 'citado' && _cena.startsWith('03')) _foco = [];
  if (T === 'fechados' && _cena.startsWith('14')) _pose.noemi.e = 'serenoSorri';
  if (T === 'fechadosReverente' && _cena.startsWith('14')) _pose.noemi.e = 'reverente';   // [064] 'reverente' agora conta como olhos fechados
  if (T === 'planoCurto' && _cena.startsWith('14') && t > 25.0 && t < 25.3) _cena = '14b curto';
  if (T === 'particula' && _cena.startsWith('12')) { const F = rostoCartao('noemi'); POEIRA[0].visible = true; POEIRA[0].material.opacity = 1; POEIRA[0].position.set(F.x, F.y, F.z + 0.15); }
  if (T === 'ajoelhado' && _cena.startsWith('12')) _pose.noemi.aj = 1;
  if (T === 'leanCortado' && _cena.startsWith('12')) _pose.noemi.lean = 40;
  if (T === 'cabecaFatiada' && _cena.startsWith('12')) _pose.noemi.lean = -45;   // [063 rev. 064] cabeça fora do canvas do cartão
  if (T === 'aureola' && _cena.startsWith('12')) { const P = poseCartao('noemi', 300, 600); const m = glow(P.x, P.y, P.z - 0.1, 2.6, 0.8); if (m) m.userData.dono = 'noemi'; }
  if (T === 'maoRosto' && _cena.startsWith('21')) { const F = rostoCartao('noemi'); _maos.rute = [F, F]; }
  if (T === 'ceuCinza' && _cena.startsWith('12')) { skyMat.uniforms.top.value.setRGB(0.3, 0.3, 0.31); skyMat.uniforms.hor.value.setRGB(0.42, 0.42, 0.43); }
  if (T === 'portaSemMao' && _cena.startsWith('12')) _porta = { phi: 0.5, movendo: true, mao: null, folha: null };
  if (T === 'passoParado' && _cena.startsWith('19')) { const m = c('rute'); m.position.x = BX - 0.3; }
  if (T === 'transfParado' && _cena.startsWith('12')) _transf = { nome: 'teste', objs: [c('noemi')], P0: c('noemi').position.clone(), P: c('noemi').position.clone(), naPalavra: true, fim: true };
  // ——— [064] regras novas ———
  if (T === 'bebeGrande' && _cena.startsWith('46')) _pose.noemi.obedeEsc = 0.8;   // bebê maior que 0,6
  if (T === 'bebeSemColo' && _cena.startsWith('46')) _pose.noemi.arms = { ...SOLTO };   // bebê sem os braços em volta
  if (T === 'abracoLonge' && _cena.startsWith('18') && _abraco) c('rute').position.x -= 0.25;   // rostos afastados
  if (T === 'abracoAtras' && _cena.startsWith('18') && _abraco) c('rute').position.z -= 0.2;   // quem toca ATRÁS de quem é tocado
  if (T === 'abracoMaoSolta' && _cena.startsWith('18') && _abraco) { const P = c('rute').position; _maos.rute = [V3(P.x - 0.3, 0.15, P.z), V3(P.x + 0.2, 0.15, P.z)]; }   // mãos fora das costas (perto do chão)
  if (T === 'carinhoCalmo' && _cena.startsWith('46')) _pose.noemi.e = 'calmo';   // expressão proibida em carinho
  if (T === 'carinhoOlhaFora' && _cena.startsWith('46')) { _pose.noemi.look = 0.6; _pose.noemi.cabeca = 6; }   // rosto virado para longe do bebê
  if (T === 'toqueAtras' && _cena.startsWith('23') && _toques.length) c('rute').position.z -= 0.2;   // mão no ombro com quem toca atrás
  if (T === 'paoNaoChega' && _cena.startsWith('29')) PAO.position.y += 0.5;   // o pão não chega às mãos de Rute
  if (T === 'eiraJuntos' && _eira) { const b = c('boaz').position; c('rute').position.set(b.x - 0.35, 0, b.z + 0.25); }   // [revisão v65] Rute com a cabeça junto da de Boaz
  if (T === 'bebeOlhaLente' && _cena.startsWith('46')) { _pose.noemi.look = 0.4; _pose.noemi.cabeca = 0; }   // [revisão v65] olha de lado para a lente
  void L;
}
window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro(); { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); } if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`); r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
