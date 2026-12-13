// 068 · A Torre de Babel, Gênesis 11:1-9 (narração 065_torre-de-babel.mp3, 64,56 s) — estilo Cartoon 3D. Sem texto, letras ou números (nem na torre, nem nos balões).
// Base: a infraestrutura de 067-lucas9-paes (cartões, ik, misturaPose, fala, auditoria). Mundo novo: o campo verde de antes (x ≈ -200) e a planície de Sinear (x ≈ 0),
// com a cidade de casas de barro e a TORRE em degraus (zigurate) que cresce por G(t), uma função só do tempo (a mesma em todos os planos).
// A "mesma língua" é um balão IGUAL para todos (três bolinhas e uma onda); a confusão troca o conteúdo de cada balão por rabiscos diferentes (espiral, zigue-zague, nós,
// triângulos, ruído) — sem nenhuma letra. Deus só como LUZ: uma coluna quente que desce de fora do quadro AO LADO da torre (nunca um disco, nunca sobre ninguém).
// A dispersão é LATERAL (regra 38), com câmera fixa. Nada de violência.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';
const W = 1080, H = 1920, DUR = 65.36;   // áudio 64,56 s + 0,8 s de respiro (o render.sh corta em DUR)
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
scene.fog = new THREE.Fog('#f0dcc0', 90, 420);
const cam = new THREE.PerspectiveCamera(42, W / H, 0.2, 1500);   // [rev v69] near 0,2: menos z-fighting scene.add(cam);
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
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); gl_FragColor = vec4(mix(hor, top, pow(y, .55)),1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), skyMat); ceu.renderOrder = -10; scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
for (let i = 0; i < 30; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 10 + rnd(i * 5) * 8, base = [-200, 0, 0][i % 3];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  const lado = i % 4 === 3 ? 1 : -1;
  g.position.set(base + ((i / 3 | 0) - 5) * 38 + rnd(i) * 14, 70 + rnd(i * 7) * 40, lado * (300 + rnd(i * 3) * 80));
}

// ——— o chão: campo verde (x < -110, o "antes") e areia clara de Sinear (x > -110) ———
const hgt = () => 0;
{
  const X0 = -320, X1 = 140, Z0 = -200, Z1 = 90, nx = 230, nz = 145;
  const geo = new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, nx, nz); geo.rotateX(-Math.PI / 2); geo.translate((X0 + X1) / 2, 0, (Z0 + Z1) / 2);
  const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color(), gr = new THREE.Color('#8cbc5a'), gr2 = new THREE.Color('#7aac4e'),
    ar = new THREE.Color('#d8bf8e'), ar2 = new THREE.Color('#ccae7c');
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i);
    const n = rnd(Math.floor(x * 0.6) * 31 + Math.floor(z * 0.6) * 7);
    const verde = c.copy(gr).lerp(gr2, n * 0.8).clone(), areia = new THREE.Color().copy(ar).lerp(ar2, n * 0.8);
    c.copy(verde).lerp(areia, sm((x + 125) / 30));
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  const tx = textura('#ffffff', g => { for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,250,230' : '90,70,40'},${.05 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 6, 1 + rnd(i + 1) * 3, rnd(i * 5) * 3, 0, 7); g.fill(); } }, 1);
  tx.repeat.set(90, 60);
  add(scene, new THREE.Mesh(geo, toon('#ffffff', { map: tx, vertexColors: true })), 0, 0, 0, 0);
}
// o rio de Sinear, ao fundo (z ≈ -95), e as palmeiras na margem
const RIO = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(330, 12), toon('#5a8cc0', { emissive: new THREE.Color('#22466e'), emissiveIntensity: 0.3 })), 40, 0.03, -95, 0);
RIO.rotation.x = -Math.PI / 2;
function palmeira(x, z, s = 1) { const tr = add(scene, new THREE.Mesh(cil(0.16 * s, 0.24 * s, 5 * s, 8), toon('#8a6a42')), x, 2.5 * s, z, 0.03); tr.rotation.z = 0.08;
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(esfera(1.0 * s, 10, 6), toon('#5a8a3a')), x + Math.cos(a) * 1.0 * s + 0.2 * s, 5.0 * s - 0.25 * s, z + Math.sin(a) * 1.0 * s, 0.03);
    f.scale.set(1.5, 0.22, 0.5); f.rotation.y = -a; f.rotation.z = -0.35; } }
for (let i = 0; i < 26; i++) { const x = -110 + i * 9.5 + rnd(i) * 4, z = (i % 2 ? -86.5 : -103.5) + rnd(i * 3) * 2; palmeira(x, z, 0.9 + rnd(i * 7) * 0.4); }
// morros baixos e azulados no horizonte (as duas regiões)
for (const [x, z, r, c] of [[-330, -230, 60, '#8a98b0'], [-230, -260, 70, '#97a4ba'], [-130, -250, 55, '#8a98b0'], [-30, -300, 70, '#a4aec0'], [90, -290, 65, '#97a4ba'], [200, -280, 60, '#a4aec0'],
  [-280, 160, 55, '#8a98b0'], [-120, 180, 60, '#97a4ba'], [40, 190, 60, '#a4aec0']])
  add(scene, new THREE.Mesh(esfera(r, 20, 10), toon(c, { fog: false })), x, -r * 0.78, z, 0.0).scale.set(2.0, 1, 1);
// o campo de antes (x ≈ -200): morros verdes e tendas
for (const [x, z, r] of [[-240, -60, 22], [-195, -70, 26], [-150, -62, 20]]) add(scene, new THREE.Mesh(esfera(r, 20, 10), toon('#7aa45a')), x, -r * 0.62, z, 0.0).scale.set(1.8, 1, 1);
const OBST = [];
function tenda(x, z, s, cor) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  const sh = new THREE.Shape(); sh.moveTo(-1.6 * s, 0); sh.lineTo(0, 1.9 * s); sh.lineTo(1.6 * s, 0); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 2.4 * s, bevelEnabled: false }); geo.translate(0, 0, -1.2 * s);
  OBST.push(add(g, new THREE.Mesh(geo, toon(cor)), 0, 0, 0, 0.04));
  add(g, new THREE.Mesh(box(0.7 * s, 1.1 * s, 0.05), toon('#3a2a22')), 0, 0.55 * s, 1.21 * s, 0); return g; }
for (const [x, z, s, c] of [[-206, -8, 1, '#e8d8b8'], [-196.5, -10.5, 1.1, '#c8a878'], [-213, -12, 1, '#d8c0a0'], [-189, -14, 1, '#e8d8b8'], [-202, -18, 1.2, '#b89868']]) tenda(x, z, s, c);

// ——— a cidade: casas de barro (crescem do chão na palavra "cidade") ———
const tijTex = (cor, linha, rx, ry) => { const t = textura(cor, g => { g.strokeStyle = linha; g.lineWidth = 6;
  for (let r = 0; r < 8; r++) { const y = r * 64; g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let c = 0; c < 4; c++) { const x = c * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } } }, 1);
  t.repeat.set(rx, ry); return t; };
const CASAS = [];
const TW = { x: 0, z: -40 };
{ let i = 0;
  for (let r = 0; r < 70; r++) { const a = rnd(r * 3.7) * Math.PI * 2, d = 15 + rnd(r * 5.1) * 26, x = TW.x + Math.cos(a) * d * 1.4, z = TW.z + Math.sin(a) * d;
    if (Math.abs(x) < 15 && z > -60) continue; if (z > -14) continue;   // a praça da torre e a frente (onde se trabalha) ficam livres
    const w = 3 + rnd(r) * 2.5, h = 2.6 + rnd(r * 2) * 2.2, dd = 3 + rnd(r * 4) * 2.2, cor = ['#d8b080', '#cfa070', '#e0bc8c', '#c89868'][r % 4];
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rnd(r * 9) * 0.5 - 0.25; scene.add(g);
    const m = add(g, new THREE.Mesh(box(w, h, dd), toon(cor)), 0, h / 2, 0, 0.05);
    add(g, new THREE.Mesh(box(w + 0.2, 0.18, dd + 0.2), toon('#a8784a')), 0, h + 0.09, 0, 0.03);
    add(g, new THREE.Mesh(box(0.8, 1.4, 0.06), toon('#4a3020')), rnd(r * 6) - 0.5, 0.7, dd / 2 + 0.03, 0);
    g.userData = { i: i++, d: Math.hypot(x - TW.x, z - TW.z) }; CASAS.push(g); }
}
// ——— a TORRE: 6 degraus de tijolo (o último fica inacabado), cada um com a borda escura em cima; G(t) diz até onde ela subiu ———
const TIERS = [[18, 5], [15, 5], [12, 5], [9.5, 5], [7, 5], [5, 5]];
const TORRE = new THREE.Group(); TORRE.position.set(TW.x, 0, TW.z); scene.add(TORRE); TORRE.name = 'torre';
const DEG = []; let _yb = 0;
for (const [w, h] of TIERS) { const g = new THREE.Group(); g.position.y = _yb; TORRE.add(g);
  const m = add(g, new THREE.Mesh(box(w, h, w), toon('#ffffff', { map: tijTex('#c8784a', '#8a4a2a', w / 1.6, h / 1.6) })), 0, h / 2, 0, 0.06);   // (geometria centrada: o contorno escalado em volta do centro, nunca de uma base deslocada)
  add(g, new THREE.Mesh(box(w + 0.4, 0.35, w + 0.4), toon('#a85a34', { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })), 0, h - 0.175 + 0.03, 0, 0.04);   // [rev v69] o topo da borda fica 3 cm ACIMA do bloco (antes coincidia: o piso do terraço piscava)
  // a escada da frente (rampa) do degrau
  const run = h * 1.1, rp = add(g, new THREE.Mesh(box(2.2, 0.3, Math.hypot(h, run)), toon('#b86a40')), 0, h / 2, w / 2 + run / 2, 0.04); rp.rotation.x = Math.atan2(h, run);
  rp.visible = DEG.length < 4;
  DEG.push({ g, m, w, h, y0: _yb }); _yb += h; }
// o degrau de cima é inacabado: só paredes no fundo e nos lados (o terraço do 5º degrau fica livre para quem trabalha lá em cima)
{ const d = DEG[5]; d.m.visible = false; d.g.children.forEach(c => { if (c !== d.m) c.visible = false; });
  const mat = toon('#ffffff', { map: tijTex('#c8784a', '#8a4a2a', 3, 3) });
  d.paredes = [[0, -2.2, 5, 0.6], [-2.2, 0, 0.6, 5], [2.2, 0, 0.6, 5]].map(([x, z, w, dd], i) => { const m = add(d.g, new THREE.Mesh(box(w, 5, dd), mat), x, 2.5, z, 0.05); m.name = 'parede de cima'; OBST.push(m); return m; }); }
const topoTorre = G => { let y = 0; for (let i = 0; i < 6; i++) y += TIERS[i][1] * clamp(G - i); return y; };
// G(t): a torre sobe em rampas presas às palavras ("torre" 20,0 → a base; "foi subindo" 30,0 → 5,45). Depois disso ela PARA (obra trava) e nunca mais cresce.
function Gt(t) { return 0.55 * ease(t, 20.0, 20.9) + 0.6 * ease(t, 21.0, 25.4) + 4.3 * ease(t, 29.9, 32.7); }
function poeTorre(G) { TORRE.visible = G > 0.005;
  DEG.forEach((d, i) => { const k = clamp(G - i); d.g.visible = k > 0.002; d.g.position.y = topoTorre(Math.min(G, i)); d.g.scale.y = Math.max(0.002, k); }); }
const TERRACO = TIERS.slice(0, 5).reduce((s, x) => s + x[1], 0) + 0.03;   // 25,03 m (em cima da borda): o terraço de cima (topo do 5º degrau)
// ——— casas que crescem: "cidade" 19,04 (uma a uma, das perto da torre para fora) ———
function poeCasas(t) { for (const c of CASAS) { const t0 = 19.0 + c.userData.d * 0.022 + rnd(c.userData.i) * 0.25, k = ease(t, t0, t0 + 0.45); c.visible = k > 0.003; c.scale.set(1, Math.max(0.003, k), 1); } }
DEG.slice(0, 5).forEach(d => { d.m.name = 'degrau da torre'; OBST.push(d.m); });

// ——— personagens ———
const ELENCO = {
  lider: { pele: '#c99a72', manto: '#a8452e', faixa: '#e8c060', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#e8dcc0', turbante2: '#a8452e' },
  amigoA: { pele: '#e2b48c', manto: '#3f74b0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  amigoB: { pele: '#d0a07a', manto: '#4f9a5a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto' },
  w1: { pele: '#b98a62', manto: '#d08a3a', faixa: '#5a3a1a', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  w2: { pele: '#e2b98f', manto: '#7a5a9a', faixa: '#f2e6c8', cabelo: '#6a4a2a', estilo: 'careca', barba: '#6a4a2a' },
};
const HD = { lider: 2.4, amigoA: 2.4, amigoB: 2.4, w1: 2.0, w2: 2.0 };
const ESCALA = {};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.25, c = canvas(800 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
const _maos = {};   // [064→067] onde estão as mãos de cada um (mundo), para a AUDIT (mão de outro no rosto)
// pessoa: em pé sobre o terreno (y = hgt + dy). _pose guarda o que a AUDIT de 062 usa, + ch (sentado no chão, 0..1, do 051)
function pessoa(k, x, z, p, luzc, dy = 0, yAbs = null) {
  const c = cards[k], y = yAbs ?? hgt(x, z) + dy; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(ESCALA[k] || 1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, ch: p.chao === true ? 1 : +p.chao || 0, e: p.e, anda: p.walk !== undefined,
    lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0, look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0),
    arms: { armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 } };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos(_pose[k].arms, sd).mao; return poseCartao(k, u, v); });
}
function poe(k, x, z, dy = 0) { const m = cards[k].m; m.position.set(x, hgt(x, z) + dy, z); m.scale.setScalar(ESCALA[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
// [064] ombro, cotovelo e mão no cartão para um jogo de ângulos (a mesma geometria do toon2.js)
function bracoPos(p, side, desc = 0) { const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
  const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120; return { sh: [sx, 455 + desc], cot: [ex, ey + desc], mao: [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120 + desc] }; }
// ponto (u, v) do desenho no mundo, já com o que a pose faz com o corpo: ajoelhado (210), sentado (150), sentado no chão (330·ch), bob e lean (pivô no pé)
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + 210 * (po.aj || 0) + (po.aj ? 0 : 150 * (po.sd || 0) + 330 * (po.ch || 0)) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
  return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
const rostoCartao = (k, du = 0, dv = 0) => poseCartao(k, 300 + du, 292 + dv);
const topoCartao = k => poseCartao(k, 300, 150);
const atras = (P, d = 0.08) => { const b = V3(0, 0, -1).applyQuaternion(cam.quaternion); b.y = 0; b.normalize(); return P.clone().add(b.multiplyScalar(d)); };
// luz ATRÁS do peito (lições 045/046): sai pelas bordas do corpo, nunca por cima do rosto
function glowPeito(k, o, s = 0.9, v = 560) { if (o <= 0.001) return; const P = atras(poseCartao(k, 300, v), 0.12), sc = cards[k].m.scale.x, m = glowT('q', P.x, P.y, P.z, s * sc, o, s * sc * 1.05); if (m) m.userData.dono = k; return m; }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * m.scale.y)]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
const rotCard = (u, v, leanDeg) => { const a = leanDeg * Math.PI / 180, x = u - 300, y = v - 975; return [300 + x * Math.cos(a) - y * Math.sin(a), 975 + x * Math.sin(a) + y * Math.cos(a)]; };
const desRot = (u, v, leanDeg) => rotCard(u, v, -leanDeg);
function noDesenho(k, Wp, dy = 0, lean = 0) {
  const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), P = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, P), [u2, v2] = desRot(u, v, lean);
  return [u2, v2 - dy];
}
// ponto do desenho (coordenadas do corpo, com o deslocamento dy) → mundo, um pouco à frente do cartão (na direção da câmera)
function naMao(k, u, v, dy = 0, fwd = 0.06) { const P = doCartao(k, u, v + dy), f = cam.position.clone().sub(P).setY(0).normalize(); return P.addScaledVector(f, fwd); }
const camR = () => V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
const praCam = P => cam.position.clone().sub(P).setY(0).normalize();
const passo = (t, f = 6.5, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// [regra 5 · de 062] interpola o ALVO da mão, nunca os ângulos
const _angPad = P => ({ armL: P.armL ?? 0.3, bendL: P.bendL ?? -0.3, armR: P.armR ?? 0.3, bendR: P.bendR ?? -0.3 });
function ikRamo(side, u, v, s) { const sx = OMBRO[side], dx = u - sx, dv = v - 455, d = Math.min(Math.hypot(dx, dv), 240), phi = Math.atan2(dx, dv), al = Math.acos(d / 240), a1 = phi + s * al, a2 = phi - s * al;
  return side < 0 ? { armL: a1 * side, bendL: (a2 - a1) * side } : { armR: a1 * side, bendR: (a2 - a1) * side }; }
function ramoDe(P, side) { const [u, v] = bracoPos(P, side).mao, nA = side < 0 ? 'armL' : 'armR', nB = side < 0 ? 'bendL' : 'bendR';
  return [1, -1].map(s => [s, ikRamo(side, u, v, s)]).sort((x, y) => (Math.abs(x[1][nA] - P[nA]) + Math.abs(x[1][nB] - P[nB])) - (Math.abs(y[1][nA] - P[nA]) + Math.abs(y[1][nB] - P[nB])))[0][0]; }
const misturaPose = (A, B, k) => { const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR';
    if (k <= 0) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; } if (k >= 1) { o[nA] = pb[nA]; o[nB] = pb[nB]; continue; }
    const a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao, ra = ramoDe(pa, sd), rb = ramoDe(pb, sd);
    let alvo, ramo;
    if (ra === rb) { alvo = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; ramo = ra; }
    else { const sx = OMBRO[sd], fa = Math.atan2(a[0] - sx, a[1] - 455), fb = Math.atan2(b[0] - sx, b[1] - 455), f = (fa + fb) / 2, Wp = [sx + 240 * Math.sin(f), 455 + 240 * Math.cos(f)];
      alvo = k < 0.5 ? [lerp(a[0], Wp[0], k * 2), lerp(a[1], Wp[1], k * 2)] : [lerp(Wp[0], b[0], k * 2 - 1), lerp(Wp[1], b[1], k * 2 - 1)]; ramo = k < 0.5 ? ra : rb; }
    Object.assign(o, ikRamo(sd, alvo[0], alvo[1], ramo)); }
  const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; if (P.palmasBaixo) o.palmasBaixo = P.palmasBaixo; if (P.dedo) o.dedo = P.dedo; return o; };
const PEITO = { ...ik(-1, 250, 640), ...ik(1, 322, 505) };
const PALMA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 500, 560), palmas: 'd' };
const PALMA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 100, 560), palmas: 'e' };
const PALMAS = { ...ik(-1, 120, 600), ...ik(1, 480, 600), palmas: true };
const PALMAS_S = { ...ik(-1, 140, 520), ...ik(1, 460, 520), palmas: true };
const NAO = { armL: 0.3, bendL: -0.3, ...ik(1, 330, 540), palmas: 'd' };        // [038] "não": a palma à frente do peito, nunca acima do ombro
const SENTEM = { ...ik(-1, 110, 640), ...ik(1, 490, 640), palmas: true };          // "sentem": braços abertos, palmas para baixo e para fora
const VIVA = { armL: 2.5, bendL: -0.25, armR: 2.5, bendR: -0.25 };                 // braços erguidos (louvor, espanto alegre)
const JOELHOS = { ...ik(-1, 236, 600), ...ik(1, 364, 600) };                     // sentado no chão: as mãos pousadas nos joelhos
const BARRIGA = { ...ik(-1, 262, 650), ...ik(1, 338, 650) };                        // as duas mãos na barriga (satisfeito)
// [regra 11 · AUDIT] fala(t,a,b,A,B): A e B com os MESMOS olhos e sobrancelhas
const OLHOS_FALA = { falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'confuso', falaMedo: 'medo', falaTriste: 'sad', falaFocus: 'focus', falaCorajoso: 'corajoso' };
let _falaErr = [];
const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) _falaErr.push(`fala(${A} ↔ ${B0})`); return (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B0; };
const B = (t, s) => blinkAt(t, s);
function maoVis(k, side, Wp, dy = 0, lean = 0) { const [u, v] = noDesenho(k, Wp, dy, lean); return ik(side, u, v); }
// segurar um cesto (centro C no mundo, raio rx) com as duas mãos pela borda
function seguraCesto(k, C, rx, dy = 0, alt = 0) { const Rr = camR(), Ltop = C.clone().addScaledVector(Rr, -rx).add(V3(0, alt, 0)), Rtop = C.clone().addScaledVector(Rr, rx).add(V3(0, alt, 0));
  return { ...maoVis(k, -1, Ltop, dy), ...maoVis(k, 1, Rtop, dy) }; }

// ——— brilhos aditivos: q = quente (forno, faíscas), p = a luz de DEUS (coluna que desce de fora do quadro; regras 28 e 41 na AUDIT) ———
const mkPool = (n, cor) => { const cv = brilhoCv(...cor); return Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(cv)); m.visible = false; scene.add(m); return m; }); };
const POOLS = { q: mkPool(40, [255, 190, 110]), p: mkPool(16, [255, 214, 130]) };
const _gi = { q: 0, p: 0 };
let _semBrilho = false;
function glowT(tipo, x, y, z, s, o, sy) { const m = POOLS[tipo][_gi[tipo]++]; if (!m || o <= 0.001) return null; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = Math.min(1, o); return m; }
const glow = (x, y, z, s, o, sy) => glowT('q', x, y, z, s, o, sy);
// [regra 28] a luz de Deus = COLUNA alongada que vem de cima (o topo sempre fora do quadro); y0 = a ponta de baixo. Nada redondo.
const LUZ = { x: -14, z: -72 };
function luzDeus(y0, o, larg = 6, alto = 140) {
  if (o <= 0.001) return;
  const n = 6, h = alto / n;
  for (let i = 0; i < n; i++) glowT('p', LUZ.x, y0 + h * (i + 0.5), LUZ.z, larg, 0.42 * o, h * 1.6);
  glowT('p', LUZ.x, y0 + alto / 2, LUZ.z, larg * 0.45, 0.5 * o, alto);
  if (y0 < 2.5) glowT('p', LUZ.x, 0.05, LUZ.z, larg * 2.0, 0.4 * o * (1 - y0 / 2.5), larg * 0.4);
}

// ——— figurantes (sprites leves que viram para a câmera) ———
const SPR_D = [
  { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  { pele: '#b98a62', manto: '#6a5a4a', faixa: '#3a2e26', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  { pele: '#e2b98f', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  { pele: '#d0a07a', manto: '#3a7a6a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#a85a5a', cilios: true },
  { pele: '#c99a72', manto: '#9a6a3a', faixa: '#4a3a2a', cabelo: '#4a2c1a', estilo: 'curto', turbante: '#e8dcc0', turbante2: '#9a6a3a' },
  { pele: '#e2b48c', manto: '#7a7aa8', faixa: '#3a3a5a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  { pele: '#b98a62', manto: '#b8a060', barra: '#6a4a2a', cabelo: '#1e1612', estilo: 'longo', capuz: '#5a7aa8', cilios: true },
  { pele: '#d9a87e', manto: '#a84a4a', faixa: '#f2e6c8', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  { pele: '#e8bf94', manto: '#5a8a4a', faixa: '#e0b84a', cabelo: '#5a3418', estilo: 'curto' },
];
const SW = 320, SHh = 400;
function sprCanvas(p, D) { const c = canvas(SW, SHh), g = c.getContext('2d'); g.scale(SW / 800, SHh / 1000); g.translate(100, 0); drawRobed(g, p, D); return c; }
const OMB0 = { '-1': 214, '1': 386 };
function ik0(side, u, v) { const sx = OMB0[side], sy = 455, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side }; }
const S_SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const S_TIJ = { ...ik0(-1, 245, 610), ...ik0(1, 355, 610), tijolo: true };
const S_SHRUG = { ...ik0(-1, 130, 560), ...ik0(1, 470, 560) };
const S_VIVA = { armL: 2.5, bendL: -0.25, armR: 2.5, bendR: -0.25 };
const SPR_MAT = [];
const FR = { walk: 0, tij: 6, feliz: 12, confuso: 13, choque: 14, abatido: 15, viva: 16, papo: 17 };
SPR_D.forEach((D, v) => { const lk = (rnd(v * 9) - 0.5) * 0.8, lista = [];
  for (let f = 0; f < 6; f++) lista.push(sprCanvas({ e: 'calmo', look: lk, walk: f / 6 * Math.PI * 2, ...S_SOLTO }, D));
  for (let f = 0; f < 6; f++) lista.push(sprCanvas({ e: 'alegre', look: lk, walk: f / 6 * Math.PI * 2, ...S_TIJ }, D));
  lista.push(sprCanvas({ e: 'alegre', look: lk, ...S_SOLTO }, D));
  lista.push(sprCanvas({ e: 'confuso', look: -lk, cabeca: 7, ...S_SHRUG }, D));
  lista.push(sprCanvas({ e: 'choque', look: lk, ...S_SHRUG }, D));
  lista.push(sprCanvas({ e: 'abatido', look: lk, ...S_SOLTO }, D));
  lista.push(sprCanvas({ e: 'alegre', look: lk, ...S_VIVA }, D));
  lista.push(sprCanvas({ e: 'alegre', look: lk, ...ik0(-1, 250, 640), ...ik0(1, 470, 540) }, D));
  SPR_MAT.push(lista.map(c => new THREE.MeshBasicMaterial({ map: tex(c), alphaTest: 0.5, side: THREE.DoubleSide })));
});
const SPR_ALL_MATS = SPR_MAT.flat();
const sprGeo = new THREE.PlaneGeometry(1.6, 2.0); sprGeo.translate(0, 1.0, 0);
const SPR = Array.from({ length: 120 }, (_, i) => { const m = new THREE.Mesh(sprGeo, SPR_MAT[i % 10][0]); m.rotation.order = 'YXZ'; m.visible = false; scene.add(m);
  return { m, v: i % 10, a: rnd(i * 1.7), b: rnd(i * 2.9), c: rnd(i * 5.3), ph: rnd(i * 4.1) * 6 }; });
let SPR_TILT = 0;
function sprPoe(s, x, z, fr, y = 0) { s.m.visible = true; s.m.material = SPR_MAT[s.v][fr]; s.m.position.set(x, y, z); s.top = 1.8; }
function sprVira(s) { const P = s.m.position, dx = cam.position.x - P.x, dz = cam.position.z - P.z, dh = Math.hypot(dx, dz); s.m.rotation.set(-SPR_TILT * Math.atan2(cam.position.y - P.y, dh), Math.atan2(dx, dz), 0); }
const andaFr = (t, s, f = 6.5, base = FR.walk) => base + (Math.floor((t * f + s.ph) / (Math.PI * 2) * 6) % 6 + 6) % 6;

// ——— BALÕES de fala (sem letras): o mesmo desenho para todos antes da confusão; depois, cada um com um rabisco diferente ———
const BAL_W = 0.62, BAL_H = 0.48;
function conteudo(g, tipo, s, seed = 0) {
  if (s <= 0.01) return;
  g.save(); g.translate(128, 92); g.scale(s, s); g.lineCap = 'round'; g.lineJoin = 'round';
  const L = (pts, cor, w) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.strokeStyle = cor; g.lineWidth = w; g.stroke(); };
  if (tipo === 'igual') {   // três bolinhas (azul, verde, amarela) e uma onda azul embaixo: a "mesma língua"
    for (const [x, c] of [[-38, '#3a7ac8'], [0, '#4aa04a'], [38, '#e8b030']]) { g.beginPath(); g.arc(x, -14, 14, 0, 7); g.fillStyle = c; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
    const p = []; for (let i = 0; i <= 24; i++) p.push([-56 + i * 112 / 24, 26 + Math.sin(i / 24 * Math.PI * 3) * 9]); L(p, '#3a7ac8', 7);
  } else if (tipo === 'espiral') { const p = []; for (let i = 0; i <= 80; i++) { const a = i / 80 * Math.PI * 6, r = 3 + i * 0.6; p.push([Math.cos(a) * r * 1.15, Math.sin(a) * r * 0.8]); } L(p, '#8a3ab0', 6);
  } else if (tipo === 'zigue') { g.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, r = (i % 2 ? 20 : 44) * (0.85 + 0.3 * rnd(i + seed)); g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r * 1.2, Math.sin(a) * r * 0.75); } g.closePath(); g.fillStyle = '#e04a2a'; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();   // estrela espetada (nada que lembre letra)
  } else if (tipo === 'nos') { for (const [x, y, r, c] of [[-38, 6, 0.4, '#2a9a5a'], [0, -12, -0.3, '#e8b030'], [38, 8, 0.7, '#2a9a5a']]) { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = c; g.fillRect(-15, -15, 30, 30); g.lineWidth = 4; g.strokeStyle = INK; g.strokeRect(-15, -15, 30, 30); g.restore(); }   // quadradinhos tortos
  } else if (tipo === 'tri') { for (const [x, y, c] of [[-40, 10, '#e07a20'], [0, -14, '#2a6ad0'], [40, 12, '#e07a20']]) { g.beginPath(); g.moveTo(x, y - 20); g.lineTo(x + 18, y + 14); g.lineTo(x - 18, y + 14); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); }
  } else if (tipo === 'ruido') { for (let k = 0; k < 3; k++) { const p = []; for (let i = 0; i <= 14; i++) p.push([(rnd(i * 3 + k * 50 + seed) - 0.5) * 120, (rnd(i * 7 + k * 31 + seed) - 0.5) * 66]); L(p, ['#4a4048', '#7a6a72', '#2a2026'][k], 5); }
  } else if (tipo === 'tijolo') { g.beginPath(); g.roundRect(-52, -24, 104, 48, 6); g.fillStyle = '#c0603a'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
    L([[-52, 0], [52, 0]], '#7a3a22', 4); L([[-14, -24], [-14, 0]], '#7a3a22', 4); L([[22, 0], [22, 24]], '#7a3a22', 4); }
  g.restore();
}
const BALS = Array.from({ length: 8 }, () => { const c = canvas(256, 200), t = tex(c), geo = new THREE.PlaneGeometry(BAL_W, BAL_H);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.05, depthWrite: false, fog: false })); m.renderOrder = 5; m.visible = false; scene.add(m);
  return { m, c, g: c.getContext('2d'), t }; });
let _bi = 0, _bals = [];
// balão de k, com o conteúdo A virando B (mx 0..1); lado = +1 (à direita da cabeça) ou -1; esc = pop por ESCALA (nunca fade)
function balao(k, lado, A, Bt = null, mx = 0, esc = 1, seed = 0) {
  if (esc <= 0.01 || !cards[k].m.visible) return null;
  const b = BALS[_bi++]; if (!b) return null; const g = b.g;
  g.clearRect(0, 0, 256, 200);
  g.beginPath(); g.ellipse(128, 92, 116, 78, 0, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  const tx = lado > 0 ? 70 : 186; g.beginPath(); g.moveTo(tx - 16, 160); g.lineTo(tx - lado * 52, 197); g.lineTo(tx + 16, 162); g.fillStyle = '#ffffff'; g.fill(); g.stroke();
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(128, 92, 112, 74, 0, 0, Math.PI * 2); g.fill();
  if (Bt && mx > 0) { conteudo(g, A, 1 - mx, seed); g.save(); g.translate(128, 92); g.rotate((1 - mx) * 1.4 * lado); g.translate(-128, -92); conteudo(g, Bt, mx, seed); g.restore(); }
  else conteudo(g, A, 1, seed);
  b.t.needsUpdate = true;
  const T = topoCartao(k), Rr = camR(), s = cards[k].m.scale.x, P = T.clone().addScaledVector(Rr, lado * 0.36 * s).add(V3(0, 0.30 * s, 0)).addScaledVector(praCam(T), 0.18);
  b.m.visible = true; b.m.position.copy(P); b.m.quaternion.copy(cam.quaternion); b.m.scale.setScalar(esc * s); b.m.userData.dono = k;
  _bals.push(b.m); return b.m;
}
const pop = (t, a, b) => t < a || t > b + 0.18 ? 0 : t < a + 0.16 ? 1.12 * ease(t, a, a + 0.16) : t < a + 0.26 ? 1.12 - 0.12 * ease(t, a + 0.16, a + 0.26) : t <= b ? 1 : 1 - ease(t, b, b + 0.18);

// ——— TIJOLOS e objetos de obra ———
const corBarro = '#7a4a30', corCozido = '#c0603a';
const TIJ = Array.from({ length: 90 }, () => { const m = add(scene, new THREE.Mesh(box(0.32, 0.1, 0.16), toon(corCozido)), 0, 0, 0, 0.008); m.visible = false; return m; });
let _ti = 0;
function tij(P, ry = 0, cor = corCozido, sc = 1) { const m = TIJ[_ti++]; if (!m) return null; m.visible = true; m.position.copy(P); m.rotation.set(0, ry, 0); m.material.color.set(cor); m.scale.setScalar(sc); return m; }
// a mesa de bater tijolo, a fôrma de madeira e o barro
const MESA = add(scene, new THREE.Mesh(box(1.3, 0.07, 0.55), toon('#d8c098')), 14, 0.765, -9.45, 0.02); MESA.name = 'mesa';   // [rev v69] bancada fina com pernas (antes um bloco cheio, parecia pódio)
for (const [dx, dz] of [[-0.58, -0.22], [0.58, -0.22], [-0.58, 0.22], [0.58, 0.22]]) add(scene, new THREE.Mesh(cil(0.03, 0.03, 0.73, 8), toon('#a88a60')), 14 + dx, 0.365, -9.45 + dz, 0.012);
const FORMA = new THREE.Group(); scene.add(FORMA); FORMA.name = 'fôrma';
{ const mad = toon('#6a4a2a'); for (const [x, z, w, d] of [[0, 0.09, 0.4, 0.025], [0, -0.09, 0.4, 0.025], [0.19, 0, 0.025, 0.2], [-0.19, 0, 0.025, 0.2]]) add(FORMA, new THREE.Mesh(box(w, 0.11, d), mad), x, 0.055, z, 0.006);
  for (const s of [-1, 1]) add(FORMA, new THREE.Mesh(box(0.07, 0.03, 0.05), mad), s * 0.235, 0.09, 0, 0.005); }
const BARRO = add(scene, new THREE.Mesh(box(0.355, 0.1, 0.155), toon(corBarro)), 0, 0, 0, 0.007); BARRO.name = 'tijolo novo';
const BOLO = add(scene, new THREE.Mesh(esfera(0.12, 14, 10), toon('#8a6446')), 0, 0, 0, 0.008); BOLO.scale.set(1.3, 0.7, 1);
// o forno (cúpula de barro) com a boca acesa
const FORNO = new THREE.Group(); FORNO.position.set(18, 0, -14); scene.add(FORNO);
{ const dom = add(FORNO, new THREE.Mesh(new THREE.SphereGeometry(1.4, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), toon('#d0946a')), 0, 0, 0, 0.04); dom.name = 'forno'; OBST.push(dom);
  add(FORNO, new THREE.Mesh(cil(0.22, 0.26, 1.0, 10), toon('#a0603e')), 0.5, 1.6, -0.3, 0.03);
  const boca = add(FORNO, new THREE.Mesh(new THREE.CircleGeometry(0.55, 20, 0, Math.PI), new THREE.MeshBasicMaterial({ color: '#e8803a' })), 0, 0.02, 1.33, 0); }   // [rev v69] boca acesa e clara (o quadro não escurece no corte)
const CHAMAS = Array.from({ length: 6 }, (_, i) => { const m = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.5, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffb030' : '#ff7a20' })); m.position.set(18 - 0.32 + i * 0.13, 0.22, -14 + 1.36 + (i % 2) * 0.02); scene.add(m); m.visible = false; return m; });
// a colher de pedreiro e o betume
const COLHER = new THREE.Group(); scene.add(COLHER); COLHER.name = 'colher';
{ const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.09, 0.05); sh.lineTo(0.2, 0); sh.lineTo(0.09, -0.05); sh.closePath();
  const lam = add(COLHER, new THREE.Mesh(new THREE.ShapeGeometry(sh), toon('#9aa0a8', { side: THREE.DoubleSide })), 0, 0, 0, 0); lam.rotation.x = -Math.PI / 2;
  const cabo = add(COLHER, new THREE.Mesh(cil(0.014, 0.016, 0.12, 8), toon('#6a4a2a')), -0.03, 0.05, 0, 0.004); cabo.rotation.z = 1.0; }
const BETUME = add(scene, new THREE.Mesh(box(1, 0.022, 0.15), toon('#221c20', { emissive: new THREE.Color('#2a2228'), emissiveIntensity: 0.4 })), 0, 0, 0, 0.004); BETUME.name = 'betume';
const MURO = { x: 10, z: -16 };   // o murinho de três fiadas onde o betume é passado
// mãos 3D com manga (closes)
function maoComManga(pele, mangaCor) { const G = new THREE.Group();
  add(G, new THREE.Mesh(esfera(0.05, 16, 12), toon(pele)), 0, 0, 0, 0.008).scale.set(1.3, 0.75, 1.1);
  for (let i = 0; i < 4; i++) add(G, new THREE.Mesh(cil(0.012, 0.012, 0.05, 8), toon(pele)), -0.045 + i * 0.03, -0.03, 0.045, 0.005).rotation.x = 0.5;
  add(G, new THREE.Mesh(esfera(0.018, 8, 6), toon(pele)), -0.07, -0.01, 0.0, 0.005).scale.set(1.5, 0.9, 0.9);
  const manga = add(G, new THREE.Mesh(cil(0.04, 0.046, 0.14, 12), toon(mangaCor)), 0.07, 0.06, -0.04, 0.008); manga.rotation.set(-0.4, 0, -1.0);
  scene.add(G); return G; }
const MAO_E = maoComManga('#b98a62', '#d08a3a'), MAO_D = maoComManga('#b98a62', '#d08a3a'); MAO_E.name = 'mão esquerda'; MAO_D.name = 'mão direita';
const MAO_E2 = maoComManga('#e2b98f', '#7a5a9a'), MAO_D2 = maoComManga('#e2b98f', '#7a5a9a');
const CAIXOTE = new THREE.Group(); scene.add(CAIXOTE); CAIXOTE.name = 'caixote';
{ add(CAIXOTE, new THREE.Mesh(box(0.42, 0.8, 0.45), toon('#9a6a3a')), 0, 0.4, 0, 0.02);
  for (const y of [0.2, 0.6]) add(CAIXOTE, new THREE.Mesh(box(0.44, 0.04, 0.47), toon('#7a4a22')), 0, y, 0, 0); }
// [rev v69] faíscas da confusão: estrelinha branca com miolo dourado e contorno, sempre na frente (sem depthTest)
const FAI = Array.from({ length: 8 }, () => { const c = canvas(96, 96), g = c.getContext('2d'); g.translate(48, 48);
  g.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 14 : 40; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } g.closePath();
  g.fillStyle = '#fffbe8'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(0, 0, 10, 0, 7); g.fillStyle = '#ffc830'; g.fill();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, alphaTest: 0.05, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 20; m.visible = false; scene.add(m); return m; });
let _fi = 0;
function faisca(P, esc = 1) { const m = FAI[_fi++]; if (!m || esc <= 0.02) return null; m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.scale.setScalar(0.16 * esc); return m; }
const SOLTOS = [...FAI, CAIXOTE, FORMA, BARRO, BOLO, COLHER, BETUME, MAO_E, MAO_D, MAO_E2, MAO_D2, ...CHAMAS];

// ——— câmera ———
let _alvo = V3(0, 0, 0);
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }

const AMB = {
  manha: { top: '#4a90e0', hor: '#e8f2e8', hs: '#fff8ec', hg: '#6a8a50', hi: 2.1, kc: '#ffeed8', ki: 1.8, luz: '#fffaf2', fog: '#e8eee4', nuv: '#fff8f0' },
  dia: { top: '#3a86d8', hor: '#cfe8f2', hs: '#ffffff', hg: '#8a7a5a', hi: 1.95, kc: '#fff4e0', ki: 1.7, luz: '#fffaf0', fog: '#e0e8e4', nuv: '#ffffff' },
  tarde: { top: '#7a6ad0', hor: '#f8b48a',   // [rev v69] lavanda em cima e rosa-alaranjado no horizonte (a mistura dos dois nunca fica cinza)
          hs: '#fff2e0', hg: '#7a6a50', hi: 1.95, kc: '#ffdcb0', ki: 1.7, luz: '#fff6ea', fog: '#f2d2a8', nuv: '#fff0dc' },
  por: { top: '#6a78c0', hor: '#ffd2a8', hs: '#fbe4d0', hg: '#6a5a50', hi: 1.9, kc: '#ffc090', ki: 1.5, luz: '#fdeee0', fog: '#d89878', nuv: '#f6b8a0' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  const L = m(a.luz, b?.luz); SPR_ALL_MATS.forEach(mt => mt.color.set(L)); return L;
}
// do dia para a tarde (obra trava em diante) e da tarde para o pôr do sol (fim): rampas na mesma família de cor (regra 23)
const HOR_RAMPA = ['#cfe8f2', '#e4f2f4', '#f8eedc', '#f8b48a'];   // [regra 23] o horizonte passa por tons CLAROS (lum ≥ 230) até o dourado: nunca cinza
const ambT = t => { if (t < 51.3) return ambiente(AMB.dia); if (t >= 57.3) return ambiente(AMB.tarde, AMB.por, ease(t, 57.3, 60.5));
  const k = ease(t, 51.3, 54.4), L = ambiente(AMB.dia, AMB.tarde, k), n = HOR_RAMPA.length - 1, sg = Math.min(n - 1, Math.floor(k * n));
  skyMat.uniforms.hor.value.set(mixc(HOR_RAMPA[sg], HOR_RAMPA[sg + 1], k * n - sg)); return L; };
const CITA = [];   // a narração não cita ninguém pelo nome ("o senhor" é a luz; "geral", "a galera" = o grupo)
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null, _mult = null, _conta = null, _ergue = null, _parts = [], _partida = null;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = SPR;
const GLOWS = [...POOLS.q];
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function altObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z)[1]; y0 = Math.min(y0, p); y1 = Math.max(y1, p); } return Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2; }
const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora', 'reverente', 'falaChora'];
const CARINHO_PROIBIDO = ['sopra', 'calmo', 'falaCalmo', 'corajoso', 'falaCorajoso', 'sorrisoFalso', 'disfarca', 'confuso', 'falaConfuso', 'semi', 'falaSereno'];
const SOBRANCELHA_RAIVA = ['focus', 'falaFocus', 'corajoso', 'falaCorajoso'];   // [regra 39]
function atrasDeCartao(Pw, vis) { const Pp = proj(Pw.x, Pw.y, Pw.z), dP = cam.position.distanceTo(Pw);
  for (const [o, oc] of vis) { const om = oc.m; if (cam.position.distanceTo(om.position) > dP - 0.05) continue; const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = topoCartao(o);
    const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0], yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
    if (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt) return o; }
  return null; }
const raioNDC = (P, r) => r / Math.max(0.05, cam.position.distanceTo(P)) / Math.tan(cam.fov * Math.PI / 360);   // raio r (m) em P → fração da meia-altura do quadro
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
    const bloqueadores = [...vis.filter(([o]) => o !== k).map(([o, oc]) => [o, oc.m, topoCartao(o)]), ...figs.map((f, i) => [`figurante ${i}`, f.m, V3(f.m.position.x, f.m.position.y + (f.top || 1.8), f.m.position.z)])];
    for (const [o, om, oT] of bloqueadores) { const d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position;
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    const fr = 0.24 * s;
    const cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * fr * ax, Fw.y + sy * fr, Fw.z + sx * fr * az)));
    const bx0 = Math.min(...cs.map(c => c[0])), bx1 = Math.max(...cs.map(c => c[0])), by0 = Math.min(...cs.map(c => c[1])), by1 = Math.max(...cs.map(c => c[1]));
    // [revisão 061 · regra 31] mão de OUTRO personagem dentro da caixa do rosto (na tela) = ERRO
    for (const [o, hs] of Object.entries(_maos)) { if (o === k || !cards[o].m.visible) continue;
      for (const Hm of hs) { const q = proj(Hm.x, Hm.y, Hm.z); if (q[0] > bx0 && q[0] < bx1 && q[1] > by0 && q[1] < by1 && cam.position.distanceTo(Hm) < cam.position.distanceTo(Fw) - 0.05) res.caixas.push(`mão de ${o} no rosto de ${k}`); } }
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
  // [045/048] cartão dentro de um objeto sólido (tronco, pedra, cesto no chão)
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
    for (const o of OBST) { const om = o.m || o; if (!visivel(om)) continue; const b = new THREE.Box3().setFromObject(om, true);
      for (const u of [-0.2, 0, 0.2]) for (const h of [0.08, 0.5]) if (b.containsPoint(V3(P.x + u * sc * ax, P.y + h * sc, P.z + u * sc * az))) { res.dentro.push(`${k} dentro de ${o.o || om.name || 'objeto'}`); break; } } }
  res.dentro = [...new Set(res.dentro)];
  if (_obj) { res.objChave = { nome: _obj[0], alt: altObj(_obj[1]) }; if (_objMin && res.objChave.alt < _objMin) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} com ${(res.objChave.alt * 100).toFixed(0)}% < ${(_objMin * 100).toFixed(0)}% da altura`); }
  // [regra 34] cabeça fatiada pela borda do canvas (lean)
  for (const [k] of vis) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180, desce = 210 * (po.aj || 0) + (po.aj ? 0 : 150 * (po.sd || 0) + 330 * (po.ch || 0));
    for (const [u, v] of [[300, 140], [150, 160], [450, 160], [150, 430], [450, 430]]) { const du = u - 300, dv = v + desce - 975, uu = 300 + du * Math.cos(a) - dv * Math.sin(a);
      if (uu < -100 || uu > 700) { res.caixas.push(`${k}: cabeça fora do canvas do cartão (u ${uu.toFixed(0)}, lean ${(po.lean || 0).toFixed(0)})`); break; } } }
  // [regra 1] pose no chão sem ângulo de cima: AJOELHADO, SENTADO ou [067] SENTADO NO CHÃO (ch) > 0,5 com câmera y − alvo.y < 1,2 = ERRO
  for (const [k] of vis) { const po = _pose[k] || {}, dy = cam.position.y - _alvo.y;
    if ((po.aj || 0) > 0.5 && dy < 1.2) res.caixas.push(`${k} AJOELHADO (${po.aj.toFixed(2)}) com câmera baixa: y − alvo.y = ${dy.toFixed(2)} < 1,2`);
    if ((po.ch || 0) > 0.5 && dy < 1.2) res.caixas.push(`${k} SENTADO NO CHÃO (${po.ch.toFixed(2)}) com câmera baixa: y − alvo.y = ${dy.toFixed(2)} < 1,2`);
    if ((po.sd || 0) > 0.5 && dy < 1.2) res.caixas.push(`${k} SENTADO (${po.sd.toFixed(2)}) com câmera baixa: y − alvo.y = ${dy.toFixed(2)} < 1,2`); }
  // [052] quem a frase cita entra no _foco
  for (const [a, b, nomes] of CITA) if (_t >= a && _t < b) for (const k of nomes) if (!_foco.includes(k)) res.caixas.push(`${k} é citado na frase (${a.toFixed(2)}–${b.toFixed(2)}) e está fora do _foco`);
  // [regra 23] céu cinza: max−min RGB < 25 com luminância < 230
  if (visivel(ceu)) for (const [nome, c] of [['alto', skyMat.uniforms.top.value], ['horizonte', skyMat.uniforms.hor.value]]) { const hx = c.getHex(), r = hx >> 16 & 255, g = hx >> 8 & 255, b = hx & 255,
    lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (Math.max(r, g, b) - Math.min(r, g, b) < 25 && lum < 230) res.caixas.push(`céu cinza no ${nome} (max−min ${(Math.max(r, g, b) - Math.min(r, g, b)).toFixed(0)}, lum ${lum.toFixed(0)})`); }
  // [regra 24] folha de porta (não há porta nesta história; o bloco fica)
  if (_porta) { const { phi, movendo, mao, folha } = _porta;
    for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
      for (const u of [-0.2, 0, 0.2]) { const px = P.x + u * sc * ax, pz = P.z + u * sc * az, dx = px - HINGE.x, dz = pz - HINGE.z, d = Math.hypot(dx, dz), ang = Math.atan2(-dz, -dx);
        if (d < PW + 0.1 && ang > phi - 0.02 && ang < PHI_MAX + 0.15) { res.caixas.push(`${k} no caminho da folha da porta (d ${d.toFixed(2)}, ângulo ${ang.toFixed(2)})`); break; } } }
    if (movendo) { if (!mao) res.caixas.push('porta se move sem mão na folha'); else { const A = proj(mao.x, mao.y, mao.z), Bp = proj(folha.x, folha.y, folha.z), dd = Math.hypot(A[0] - Bp[0], (A[1] - Bp[1]) * H / W);
      if (dd > 0.06) res.caixas.push(`porta se move com a mão longe da folha (${dd.toFixed(3)})`); } } }
  // [regra 29] o que se transforma (o cesto que enche): ≥ 15% do quadro na palavra e se move ≥ 15% da altura
  if (_transf) { const { nome, objs, P0, P, naPalavra, fim } = _transf, al = altObj(objs);
    if (naPalavra && al < 0.15) res.caixas.push(`TRANSFORMADO ${nome} com ${(al * 100).toFixed(0)}% < 15% do quadro`);
    if (fim) { const a = proj(P0.x, P0.y, P0.z), b = proj(P.x, P.y, P.z), d = Math.hypot((a[0] - b[0]) * W / H, a[1] - b[1]) / 2;
      if (d < 0.15) res.caixas.push(`TRANSFORMADO ${nome} se moveu só ${(d * 100).toFixed(0)}% da altura (< 15%)`); } }
  // ——— [064] bebê, abraço, carinho, toque, dar, eira ———
  for (const [k] of vis) { const po = _pose[k] || {}; if (!po.obede) continue;
    if (po.obedeEsc > 0.6 + 1e-6) res.caixas.push(`bebê no colo de ${k} com escala ${po.obedeEsc.toFixed(2)} > 0,6`);
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (u < 190 || u > 410 || v < 520 || v > 650) res.caixas.push(`bebê no colo de ${k} sem o braço ${sd < 0 ? 'esquerdo' : 'direito'} em volta (mão em ${u.toFixed(0)},${v.toFixed(0)})`); } }
  if (_abraco) { const { quem, outro } = _abraco; if (cards[quem].m.visible && cards[outro].m.visible) {
    const Fa = rostoCartao(quem), Fb = rostoCartao(outro), dRosto = Fa.distanceTo(Fb);
    if (dRosto > 0.6) res.caixas.push(`abraço sem rosto com rosto (${dRosto.toFixed(2)} m entre os rostos de ${quem} e ${outro})`);
    const dq = cam.position.distanceTo(cards[quem].m.position), dO = cam.position.distanceTo(cards[outro].m.position);
    if (dq > dO - 0.04) res.caixas.push(`abraço: ${quem} (quem toca) não está à frente de ${outro} (${(dO - dq).toFixed(3)} m < 0,04)`);
    const om = cards[outro].m, oa = yawDe(om), ombroY = poseCartao(outro, 300, 455).y;
    const nasCostas = (_maos[quem] || []).some(Hm => { const lu = (Hm.x - om.position.x) * Math.cos(oa) - (Hm.z - om.position.z) * Math.sin(oa); return Math.abs(lu) <= 0.36 && Hm.y <= ombroY + 0.05 && Hm.y >= ombroY - 0.55; });
    if (!nasCostas) res.caixas.push(`abraço: nenhuma mão de ${quem} nas costas de ${outro}`); } }
  for (const { k, alvo: A } of _carinho) { if (!cards[k].m.visible) continue; const po = _pose[k] || {};
    if (CARINHO_PROIBIDO.includes(po.e)) res.caixas.push(`carinho: ${k} com a expressão proibida '${po.e}' (lição 047)`);
    const F = rostoCartao(k), pf = proj(F.x, F.y, F.z), pa = proj(A.x, A.y, A.z), dx = pa[0] - pf[0];
    if (Math.abs(dx) > 0.03) { const s = Math.sign(dx); if (po.look * s < -0.05 || po.cabeca * s < -0.5) res.caixas.push(`carinho: o rosto de ${k} vira para longe do objeto do gesto (look ${po.look.toFixed(2)}, cabeça ${po.cabeca.toFixed(1)})`);
      else if (Math.abs(po.look) < 0.05 && Math.abs(po.cabeca) < 0.5 && !FECHA.includes(po.e) && po.e !== 'ternura') res.caixas.push(`carinho: ${k} olha para a lente, não para o objeto do gesto`); } }
  for (const [quem, outro] of _toques) if (cards[quem].m.visible && cards[outro].m.visible) { const d = cam.position.distanceTo(cards[outro].m.position) - cam.position.distanceTo(cards[quem].m.position);
    if (d < 0.04) res.caixas.push(`toque: ${quem} toca ${outro} mas está ${d < 0 ? 'ATRÁS' : 'colado'} (${d.toFixed(3)} m < 0,04)`); }
  if (_dar) { const { nome, obj, destino, palavra } = _dar, P = obj && obj.getWorldPosition(new THREE.Vector3());
    if (!obj || !visivel(obj)) { if (_t >= _dar.desde) res.caixas.push(`dar: ${nome} invisível`); }
    else if (_t >= palavra && P.distanceTo(destino) > 0.12) res.caixas.push(`dar: ${nome} não chegou ao destino na palavra (${P.distanceTo(destino).toFixed(2)} m)`); }
  if (_eira) { const [a, b] = _eira; if (cards[a].m.visible && cards[b].m.visible) { const Fa = rostoCartao(a), Fb = rostoCartao(b), pa = proj(Fa.x, Fa.y, Fa.z), pb = proj(Fb.x, Fb.y, Fb.z);
    const dTela = Math.hypot((pa[0] - pb[0]) * W / 2, (pa[1] - pb[1]) * H / 2) / W, dM = Fa.distanceTo(Fb);
    if (dTela < 0.25) res.caixas.push(`eira: cabeças de ${a} e ${b} a ${(dTela * 100).toFixed(0)}% da largura (< 25%)`);
    if (dM < 0.8) res.caixas.push(`eira: cabeças de ${a} e ${b} a ${dM.toFixed(2)} m (< 0,8)`); } }
  // ——— [062] luz divina, fala, sobrancelhas ———
  for (const m of POOLS.p) {
    if (!m.visible || m.material.opacity < 0.05) continue;
    const [gx, gy, gz] = proj(m.position.x, m.position.y, m.position.z), raz = Math.max(m.scale.x, m.scale.y) / Math.min(m.scale.x, m.scale.y);
    if (gz < 1 && Math.abs(gx) < 1 && Math.abs(gy) < 1 && raz < 1.6 && !atrasDeCartao(m.position, vis)) res.caixas.push('LUZ DIVINA EM DISCO no quadro');
    const dG = cam.position.distanceTo(m.position), f = 1 / Math.tan(cam.fov * Math.PI / 360) / Math.max(0.3, dG);
    const rx = 0.3 * m.scale.x * f / (W / H), ry = 0.3 * m.scale.y * f;
    for (const k of _foco) { if (!cards[k].m.visible) continue; const T = topoCartao(k), Hp = proj(T.x, T.y + 0.08, T.z);
      if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }
  }
  for (const e of new Set(_falaErr)) res.caixas.push(`FALA com olhos diferentes: ${e}`);
  for (const [k] of vis) if (['falaFeliz', 'talk'].includes((_pose[k] || {}).e)) res.caixas.push(`${k} com '${_pose[k].e}' (fala alegre é falaAlegre)`);
  for (const [k] of vis) if (SOBRANCELHA_RAIVA.includes((_pose[k] || {}).e)) res.caixas.push(`${k} com '${_pose[k].e}' (sobrancelha de raiva, regra 39)`);
  // ——— [067] regras novas ———
  // [regra 27 · lição 048] MULTIPLICAÇÃO NA TELA: o pão que cresce de novo (janela _mult.ativo) fica dentro do quadro, legível, sem mão na frente, e o cesto ≥ 10%
  if (_mult) { const { nome, pao, cesta, maos = [] } = _mult, P = pao.getWorldPosition(V3()), q = proj(P.x, P.y, P.z), hp = raioNDC(P, 0.05 * (pao.userData.s || 1));
    if (!visivel(pao)) res.caixas.push(`MULTIPLICAÇÃO: ${nome} invisível`);
    else if (q[2] > 1 || Math.abs(q[0]) > 0.9 || Math.abs(q[1]) > 0.9) res.caixas.push(`MULTIPLICAÇÃO fora da tela: ${nome} em (${q[0].toFixed(2)}, ${q[1].toFixed(2)})`);
    if (hp < 0.03) res.caixas.push(`MULTIPLICAÇÃO longe demais: ${nome} com ${(hp * 100).toFixed(1)}% da altura (< 3%)`);
    const ac = altObj(cesta); if (ac < 0.10) res.caixas.push(`MULTIPLICAÇÃO: cesto com ${(ac * 100).toFixed(0)}% < 10% da altura`);
    for (const M of maos) { if (!visivel(M)) continue; const Q = M.getWorldPosition(V3()), qq = proj(Q.x, Q.y, Q.z), rh = raioNDC(Q, 0.065);
      if (cam.position.distanceTo(Q) < cam.position.distanceTo(P) - 0.01 && Math.hypot((qq[0] - q[0]) * W / H, qq[1] - q[1]) < rh) res.caixas.push(`MULTIPLICAÇÃO: ${M.name} na frente de ${nome}`); } }
  // [lição 048] CONTA: os 5 pães e os 2 peixes inteiros no quadro e separados na tela
  if (_conta) { const pts = _conta.itens.map(o => { const P = o.getWorldPosition(V3()); return [o, proj(P.x, P.y, P.z), raioNDC(P, 0.03)]; });
    pts.forEach(([o, q], i) => { if (!visivel(o) || o.scale.y < 0.5 * (o.userData.esc || 1)) res.caixas.push(`CONTA: item ${i + 1} escondido`); else if (Math.abs(q[0]) > 0.92 || Math.abs(q[1]) > 0.92 || q[2] > 1) res.caixas.push(`CONTA: item ${i + 1} fora do quadro`); });
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { const d = Math.hypot((pts[i][1][0] - pts[j][1][0]) * W / H, pts[i][1][1] - pts[j][1][1]);
      if (d < Math.max(pts[i][2], pts[j][2])) res.caixas.push(`CONTA: itens ${i + 1} e ${j + 1} encavalados na tela`); } }
  // [regra 19] OBJETO ERGUIDO: a caixa do objeto (na tela) não passa do queixo de quem segura dentro da faixa do rosto
  if (_ergue) { const { k, obj } = _ergue; if (cards[k].m.visible && visivel(obj)) { const b = new THREE.Box3().setFromObject(obj, true); let x0 = 9, x1 = -9, y1 = -9;
    for (const X of [b.min.x, b.max.x]) for (const Y of [b.min.y, b.max.y]) for (const Z of [b.min.z, b.max.z]) { const p = proj(X, Y, Z); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
    const m = cards[k].m, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), s = m.scale.x, T = topoCartao(k), Q = poseCartao(k, 300, 395);
    const hx0 = proj(T.x - 0.26 * s * ax, T.y, T.z - 0.26 * s * az)[0], hx1 = proj(T.x + 0.26 * s * ax, T.y, T.z + 0.26 * s * az)[0], hy = proj(Q.x, Q.y, Q.z)[1];
    if (x1 > Math.min(hx0, hx1) && x0 < Math.max(hx0, hx1) && y1 > hy) res.caixas.push(`OBJETO ERGUIDO (${obj.name}) passa do queixo de ${k}`); } }
  // ——— [068] regras novas (cada uma com um caso em testeQuebra() que PRECISA falhar) ———
  // [regra 20/12] BALÃO de fala: dentro do quadro e sem cobrir o rosto de nenhum cartão visível (caixa do balão na tela × caixa do rosto)
  for (const bm of _bals) { if (!bm.visible) continue; const hw = BAL_W / 2 * bm.scale.x, hh = BAL_H / 2 * bm.scale.y, Rr = camR();
    const cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => { const Q = bm.position.clone().addScaledVector(Rr, sx * hw).add(V3(0, sy * hh, 0)); return proj(Q.x, Q.y, Q.z); }));
    const x0 = Math.min(...cs.map(c => c[0])), x1 = Math.max(...cs.map(c => c[0])), y0 = Math.min(...cs.map(c => c[1])), y1 = Math.max(...cs.map(c => c[1]));
    if (x0 < -1 || x1 > 1 || y1 > 1 || y0 < -1) res.caixas.push(`BALÃO de ${bm.userData.dono} sai do quadro (x ${x0.toFixed(2)}..${x1.toFixed(2)}, y até ${y1.toFixed(2)})`);
    for (const [k, c] of vis) { const m = c.m, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), Fw = rostoCartao(k), fr = 0.24 * m.scale.x;
      const fs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * fr * ax, Fw.y + sy * fr, Fw.z + sx * fr * az)));
      const fx0 = Math.min(...fs.map(c => c[0])), fx1 = Math.max(...fs.map(c => c[0])), fy0 = Math.min(...fs.map(c => c[1])), fy1 = Math.max(...fs.map(c => c[1]));
      if (x1 > fx0 && x0 < fx1 && y1 > fy0 && y0 < fy1) res.caixas.push(`BALÃO de ${bm.userData.dono} cobre o rosto de ${k}`); } }
  // [regra 41] coluna de luz divina a ≥ 15% da largura da borda (|x| ≤ 0,70 em NDC, medido no centro da coluna, no z DELA)
  for (const m of POOLS.p) { if (!m.visible || m.material.opacity < 0.05) continue; const q = proj(m.position.x, m.position.y, m.position.z);
    if (q[2] < 1 && Math.abs(q[0]) > 0.70 && Math.abs(q[0]) < 1.3) res.caixas.push(`LUZ DIVINA colada na borda (x ${q[0].toFixed(2)}, regra 41)`); }
  // [regra 38] PARTIDA: x na tela de quem parte (o audit.mjs confere por plano: deslocamento ≥ 1/3 da largura e câmera fixa)
  if (_partida) { res.partida = Object.fromEntries(_partida.filter(k => cards[k].m.visible).map(k => { const P = cards[k].m.position; return [k, proj(P.x, P.y + 0.9, P.z)[0]]; }));
    res.camKey = cam.position.toArray().map(v => v.toFixed(3)).join(',') + '|' + _alvo.toArray().map(v => v.toFixed(3)).join(','); }
  res.caixas = [...new Set(res.caixas)];
  return res;
}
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
const TESTE = new URLSearchParams(location.search).get('teste') || '';   // casos que PRECISAM falhar na AUDIT (?teste=…), ver testeQuebra() no fim

// ——— poses ———
const SHRUG = { ...ik(-1, 130, 560), ...ik(1, 470, 560) };                          // "não entendi": as duas mãos abertas para os lados, na altura da barriga
const PALMA_E2 = { ...ik(1, 350, 640), ...ik(-1, 100, 560), palmas: 'e' };
const PALMA_D2 = { ...ik(-1, 250, 640), ...ik(1, 500, 560), palmas: 'd' };
const SENTEM2 = { ...ik(-1, 110, 640), ...ik(1, 490, 640), palmasBaixo: true };    // "aqui": palmas para baixo
const CIMA_D = { armL: 0.3, bendL: -0.3, armR: 2.1, bendR: 0.2 };                 // aponta para o alto, o braço longe da cabeça (diagonal para fora)
const PEITO_P = { armL: 0.3, bendL: -0.3, ...ik(1, 330, 505) };
const site = { x: 4.5, z: -28.3 };                                                   // o canteiro ao pé da torre (à direita da rampa)
// ponto no mundo a partir do alvo da câmera: u metros para a direita da tela, dz para trás (independe do quadro anterior)
const lado = (Lp, u, dz = 0) => { const R = camR(), F = V3(-R.z, 0, R.x); return Lp.clone().addScaledVector(R, u).addScaledVector(F, -dz); };
// o povo do "antes": rodinhas conversando no campo verde
function povoA(t) { for (let i = 0; i < 10; i++) { const s = SPR[i], x = -205 + (i % 5) * 2.4 + (i > 4 ? 1.1 : 0) + rnd(i) * 0.4, z = -4.5 - (i > 4 ? 2.6 : 0) - rnd(i * 3) * 0.6;
  // [rev v69] ninguém pela metade na borda: quem ficaria cortado é empurrado para fora do quadro
  const R0 = camR(), d = Math.max(1, (cam.position.z - z)), hwq = d * Math.tan(cam.fov * Math.PI / 360) * W / H, xr = x - cam.position.x;
  let xx = x; if (Math.abs(xr) + 0.45 > hwq - 0.4 && Math.abs(xr) - 0.45 < hwq + 0.4) xx = cam.position.x + Math.sign(xr) * (hwq + 0.9);
  sprPoe(s, xx, z, (Math.floor(t * 1.3 + s.ph) % 3) ? FR.papo : FR.feliz); } }
// os obreiros do canteiro (figurantes): andando com tijolos pela praça; modo 'obra' | 'confuso' | 'vazio' | 'parte'
function obreiros(t, modo, n = 24) {
  for (let i = 0; i < n; i++) { const s = SPR[20 + i], lane = i % 4, z = -18.5 - lane * 1.6 - s.b * 0.6, dir = i % 2 ? 1 : -1;
    if (modo === 'obra') { const x = -13 + ((s.a * 26 + dir * 0.9 * t) % 26 + 26) % 26; sprPoe(s, x, z, andaFr(t, s, 6.5, FR.tij)); }
    else if (modo === 'confuso') sprPoe(s, -9 + s.a * 18, -29.0 - lane * 0.45, (i % 3 === 0) ? FR.choque : FR.confuso);   // atrás de quem fala (entre eles e a parede da torre)
    else if (modo === 'parte') { const x0 = -6 + s.a * 12, x = x0 + dir * 1.0 * Math.max(0, t - 52.9); sprPoe(s, x, z - 6, andaFr(t, s)); } }
}
// os tijolos do canteiro (pilhas e caídos), sempre no mesmo lugar
function pilha(x, z, cam8 = 6, h = 0.05) { for (let r = 0; r < cam8; r++) for (let c = 0; c < 2; c++) tij(V3(x, h + 0.05 + r * 0.1, z + (c - 0.5) * 0.17), (r % 2) * 0.0); }
function caidos(t0) { for (let i = 0; i < 7; i++) tij(V3(site.x - 2.4 + rnd(i * 3) * 4.8, 0.05, site.z + 1.2 + rnd(i * 5) * 2.2), rnd(i) * 3); }

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => { m.visible = false; m.userData.dono = null; }); _gi[tp] = 0; }
  SOLTOS.forEach(o => o.visible = false); SPR.forEach(s => s.m.visible = false);
  BALS.forEach(b => b.m.visible = false); _bi = 0; _bals = []; _fi = 0;
  TIJ.forEach(m => { m.visible = false; m.scale.setScalar(1); }); _ti = 0;
  MAO_E.scale.set(-1, 1, 1); MAO_E2.scale.set(-1, 1, 1);
  SPR_TILT = 0;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _partida = null;
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _mult = null; _conta = null; _ergue = null; for (const k in _maos) delete _maos[k];
  const G = Gt(t); poeTorre(G); poeCasas(t);
  let L = ambT(t);
  const T25 = TERRACO;

  if (t < 3.60) {
    // ——— 01 · "naquela época geral falava a mesma língua": no campo verde, três amigos conversam; cada um fala com o MESMO balão (bolinhas e onda) ———
    _cena = '01 mesma lingua'; _foco = ['amigoA', 'amigoB', 'w1']; _alt = 0.25;
    L = ambiente(AMB.manha); povoA(t);
    camMove(t, 0, 3.60, [-200, 1.5, 6.9], [-200, 1.5, 6.5], [-200, 1.15, 0], [-200, 1.15, 0], 40);
    const fa = (a, b) => t >= a && t < b;
    pessoa('amigoA', -200.8, 0, { e: fala(t, 0.40, 1.45, 'falaAlegre', 'alegre'), blink: B(t, 2), look: 0.7, ...misturaPose(SOLTO, PALMA_D2, ease(t, 0.3, 0.6) * (1 - ease(t, 1.5, 1.8))) }, L);
    pessoa('amigoB', -200.0, -0.25, { e: fala(t, 1.60, 2.75, 'falaAlegre', 'alegre'), blink: B(t, 3), look: fa(0, 1.5) ? -0.7 : 0.6, ...misturaPose(SOLTO, PALMA_D2, ease(t, 1.55, 1.85) * (1 - ease(t, 2.8, 3.1))) }, L);
    pessoa('w1', -199.2, 0, { e: fala(t, 2.85, 3.55, 'falaAlegre', 'alegre'), blink: B(t, 5), look: -0.7, ...misturaPose(SOLTO, PALMA_E2, ease(t, 2.75, 3.05)) }, L);
    balao('amigoA', 1, 'igual', null, 0, pop(t, 0.35, 1.45));
    balao('amigoB', 1, 'igual', null, 0, pop(t, 1.55, 2.75));
    balao('w1', -1, 'igual', null, 0, pop(t, 2.80, 3.70));
  } else if (t < 6.40) {
    // ——— 02 · "todo mundo se entendia fácil demais": dois amigos; um fala, o outro entende de primeira (assente) e responde com o mesmo balão; os dois riem ———
    _cena = '02 se entendia'; _foco = ['amigoA', 'amigoB']; _alt = 0.40;
    L = ambiente(AMB.manha); povoA(t);
    camMove(t, 3.60, 6.40, [-200, 1.45, 5.0], [-200, 1.45, 4.8], [-200, 1.12, 0], [-200, 1.12, 0], 40);
    const acB = t > 4.0 && t < 4.55 ? Math.sin((t - 4.0) / 0.55 * Math.PI) : 0, ri = t > 5.45 ? Math.sin((t - 5.45) * 7) : 0;
    pessoa('amigoA', -200.45, 0, { e: fala(t, 3.70, 4.50, 'falaAlegre', 'alegre'), blink: B(t, 2), look: 0.8, aceno: t > 5.45 ? 5 * Math.abs(ri) : 0, ...misturaPose(SOLTO, PALMA_D2, ease(t, 3.62, 3.9) * (1 - ease(t, 4.55, 4.85))) }, L);
    pessoa('amigoB', -199.55, -0.05, { e: fala(t, 4.62, 5.40, 'falaAlegre', 'alegre'), blink: B(t, 3), look: -0.8, aceno: 12 * acB + (t > 5.45 ? 5 * Math.abs(ri) : 0), ...misturaPose(SOLTO, PALMA_E2, ease(t, 4.55, 4.85) * (1 - ease(t, 5.45, 5.75))) }, L);
    balao('amigoA', 1, 'igual', null, 0, pop(t, 3.66, 4.55));
    balao('amigoB', -1, 'igual', null, 0, pop(t, 4.58, 5.45));
  } else if (t < 8.35) {
    // ——— 03 · "essa galera migra": câmera FIXA; o líder e o amigo atravessam o quadro andando (1 m/s), o povo vem atrás com trouxas ———
    _cena = '03 migra'; _foco = ['lider', 'amigoA']; _alt = 0.25;
    L = ambiente(AMB.manha);
    camAt([-200, 1.5, 14.6], [-200, 1.0, 6], 42);
    const xl = -200.75 + 1.05 * (t - 6.40);
    pessoa('lider', xl, 6.0, { e: 'alegre', blink: B(t, 1), look: 0.6, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('amigoA', xl - 0.65, 5.8, { e: 'alegre', blink: B(t, 2), look: 0.6, ...SOLTO, ...passo(t, 6.5, 1.7) }, L);
    for (let i = 0; i < 9; i++) { const s = SPR[i], x = -201.3 + (i % 5) * 0.55 + rnd(i) * 0.3 + 1.0 * (t - 6.40), z = 2.6 - (i % 3) * 0.9 - (i > 4 ? 0.4 : 0); sprPoe(s, x, z, andaFr(t, s)); }
  } else if (t < 10.30) {
    // ——— 04 · "acha uma planície em Sinear": de trás do líder, a planície larga e vazia até o rio; ele abre a mão mostrando o lugar ———
    _cena = '04 planicie'; _foco = ['lider']; _alt = 0.25;
    camMove(t, 8.35, 10.30, [-0.6, 2.4, 20.5], [-0.6, 2.3, 19.8], [-0.2, 1.3, 6], [-0.2, 1.3, 6], 44);
    pessoa('lider', -1.25, 14, { e: 'alegre', blink: B(t, 1), look: 0.7, ...misturaPose(SOLTO, PALMA_D2, ease(t, 8.5, 8.9)) }, L);
    pessoa('amigoA', -0.35, 12.9, { e: 'alegre', blink: B(t, 2), look: 0.5, ...SOLTO }, L);
    pessoa('amigoB', 0.55, 12.6, { e: 'alegre', blink: B(t, 3), look: 0.3, ...SOLTO }, L);
  } else if (t < 11.65) {
    // ——— 05 · "e decide: 'bora ficar aqui'": o líder de perto, alegre, as palmas para baixo ("aqui") e assente ———
    _cena = '05 bora ficar'; _foco = ['lider']; _alt = 0.40;
    camMove(t, 10.30, 11.65, [-1.25, 1.5, 18.9], [-1.25, 1.5, 18.7], [-1.25, 1.2, 14], [-1.25, 1.2, 14], 40);
    const ac = t > 11.15 && t < 11.6 ? Math.sin((t - 11.15) / 0.45 * Math.PI) : 0;
    pessoa('lider', -1.25, 14, { e: fala(t, 10.37, 11.10, 'falaAlegre', 'alegre'), blink: false, look: 0, aceno: 10 * ac, ...misturaPose(PALMA_D2, SENTEM2, ease(t, 10.35, 10.8)) }, L);
  } else if (t < 13.00) {
    // ——— 06 · "do nada começam a fazer": o obreiro leva o bolo de barro até a fôrma e aperta com as duas mãos ———
    _cena = '06 fazer'; _foco = ['w1']; _alt = 0.25;
    camMove(t, 11.65, 13.00, [14.3, 2.3, -5.6], [14.3, 2.3, -5.8], [14, 1.15, -9.8], [14, 1.15, -9.8], 40);
    poe('w1', 14, -10.0);
    const Fm = V3(14, 0.8, -9.45); FORMA.visible = true; FORMA.position.copy(Fm); FORMA.rotation.set(0, 0, 0);
    const B0 = V3(13.55, 0.87, -9.4), vai = ease(t, 11.75, 12.05), leva = ease(t, 12.05, 12.4), aperta = ease(t, 12.4, 12.6);
    const Bp = B0.clone().lerp(V3(14, 0.92, -9.45), leva);
    BOLO.visible = aperta < 0.98; BOLO.position.copy(Bp); BOLO.scale.set(1.3 * (1 - 0.6 * aperta), 0.7 * (1 - 0.7 * aperta), 1);
    BARRO.visible = aperta > 0.02; BARRO.position.copy(Fm).add(V3(0, 0.05 * aperta, 0)); BARRO.scale.set(1, Math.max(0.05, aperta), 1);
    const bat = t > 12.6 ? 0.025 * Math.abs(Math.sin((t - 12.6) * 9)) : 0;
    const alvoM = (sd) => { const solto = naMao('w1', sd < 0 ? 200 : 400, 650, 0, 0.1), noBolo = Bp.clone().add(V3(sd * 0.11, 0.02, 0.04)), naForma = Fm.clone().add(V3(sd * 0.1, 0.13 - bat, 0.02));
      return t < 12.4 ? solto.lerp(noBolo, vai) : noBolo.lerp(naForma, aperta); };
    pessoa('w1', 14, -10.0, { e: 'alegre', blink: B(t, 5), look: 0, ...maoVis('w1', -1, alvoM(-1)), ...maoVis('w1', 1, alvoM(1)) }, L);
  } else if (t < 14.40) {
    // ——— 07 · "tijolo no capricho": close da fôrma; as mãos (com as mangas laranja do obreiro) erguem a fôrma e o tijolo aparece, liso ———
    _cena = '07 tijolo'; _obj = ['tijolo', [BARRO]]; _objMin = 0.10;
    camAt([14.0, 2.05, -7.55], [14.03, 0.86, -9.45], 38);
    const Fm = V3(14, 0.8, -9.45), sobe = ease(t, 13.04, 13.38), sai = ease(t, 13.6, 14.1);
    const Fp = Fm.clone().add(V3(0.6 * sai, 0.24 * sobe - 0.24 * sai * 0.6, 0));
    FORMA.visible = true; FORMA.position.copy(Fp); FORMA.rotation.set(0, 0, 0);
    BARRO.visible = true; BARRO.position.copy(Fm).add(V3(0, 0.05, 0)); BARRO.scale.set(1, 1, 1);
    for (const [m, sd] of [[MAO_E, -1], [MAO_D, 1]]) { m.visible = true; m.position.copy(Fp).add(V3(sd * 0.27, 0.11, 0.0)); m.rotation.set(0, 0, sd * -0.5); }
    for (let i = 0; i < 2; i++) tij(V3(13.52, 0.85, -9.55 + i * 0.22), 0, corBarro);
  } else if (t < 15.25) {
    // ——— 08 · "queimar bem": o forno aceso; as chamas crescem na boca e os tijolos da pilha passam do barro ao vermelho de cozido ———
    _cena = '08 queimar';
    camAt([18.3, 1.05, -10.0], [18, 0.45, -12.6], 40);
    const fogo = 0.45 + 0.55 * ease(t, 14.42, 14.75),   // [rev v69] o forno já entra aceso (o quadro não escurece no corte); as chamas crescem em "queimar"
          _fg0 = 0, coz = ease(t, 14.5, 15.15);
    CHAMAS.forEach((m, i) => { m.visible = true; const f = 0.6 + 0.4 * Math.abs(Math.sin(t * 9 + i * 1.7)); m.scale.set(1, Math.max(0.05, fogo * f), 1); m.position.y = 0.04 + 0.25 * fogo * f; });
    glow(18, 0.42, -12.75, 1.7, 0.75 * fogo);
    const cor = mixc('#b07a54', corCozido, coz), lst = [];   // [rev v69] barro seco mais claro na pilha do forno
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3 - (r === 3 ? 1 : 0); c++) lst.push(tij(V3(18 - 0.34 + c * 0.34 + (r % 2) * 0.17 - (r === 3 ? -0.0 : 0), 0.05 + r * 0.1, -11.9), 0, cor));
    _obj = ['pilha de tijolos', lst.filter(Boolean)]; _objMin = 0.10;
  } else if (t < 16.10) {
    // ——— 09a · "usar betume": close no alto do murinho; a mão (manga roxa do obreiro) passa o betume preto com a colher, da esquerda para a direita ———
    _cena = '09a betume'; _obj = ['betume', [BETUME]]; _objMin = 0.10;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 6; c++) tij(V3(MURO.x - 0.95 + c * 0.34 + (r % 2) * 0.17, 0.05 + r * 0.1, MURO.z));
    const y0 = 0.80, xc = lerp(9.55, 10.45, ease(t, 15.3, 16.05));
    camAt([lerp(9.62, 10.2, ease(t, 15.3, 16.05)), 1.3, -15.25], [lerp(9.62, 10.2, ease(t, 15.3, 16.05)), 0.8, -16.0], 40);
    COLHER.visible = true; COLHER.position.set(xc, y0 + 0.012, MURO.z + 0.03); COLHER.rotation.set(0, 0, 0);
    const len = Math.max(0.02, xc - 9.3); BETUME.visible = true; BETUME.scale.set(len, 2.0, 1.05); BETUME.position.set(9.3 + len / 2, y0 + 0.02, MURO.z);
    MAO_D2.visible = true; MAO_D2.position.copy(COLHER.position).add(V3(-0.07, 0.1, 0.02)); MAO_D2.rotation.set(0, 0, -0.3);
  } else if (t < 16.95) {
    // ——— 09 · "usar betume e tal": a colher passa o betume preto em cima do murinho; depois as mãos assentam um tijolo novo em cima ———
    _cena = '09b assenta'; _foco = ['w2']; _alt = 0.25;
    // o obreiro atrás de um murinho (8 fiadas, 0,8 m): a colher na mão direita passa o betume preto em cima; depois ele pega o tijolo que está na ponta do muro e o assenta no betume
    camAt([10.0, 1.9, -13.4], [10.0, 1.0, -16.1], 46);
    const zw = -16.4; poe('w2', 10.0, zw);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 6; c++) tij(V3(MURO.x - 0.95 + c * 0.34 + (r % 2) * 0.17, 0.05 + r * 0.1, MURO.z));
    const y0 = 0.80, xc = 10.45;   // a colher ficou deitada na ponta direita do muro
    COLHER.visible = true; COLHER.position.set(xc, y0 + 0.012, MURO.z + 0.03); COLHER.rotation.set(0, 0, 0);
    const len = xc - 9.3; BETUME.visible = true; BETUME.scale.set(len, 2.0, 1.05); BETUME.position.set(9.3 + len / 2, y0 + 0.02, MURO.z);
    // o tijolo: deitado na ponta esquerda do muro → nas duas mãos → assentado no betume (x 9.75)
    const pega = ease(t, 16.12, 16.3), leva = ease(t, 16.3, 16.65), Tb = V3(9.66, y0 + 0.06, MURO.z + 0.02).lerp(V3(9.7, y0 + 0.28, MURO.z + 0.02), ease(t, 16.3, 16.45)).lerp(V3(9.95, y0 + 0.075, MURO.z + 0.02), ease(t, 16.42, 16.65));   // [rev v69] o tijolo começa a 0,34 m do centro: o braço não estica além de ~0,45 m
    tij(Tb, 0);
    const rep = misturaPose(SOLTO, PEITO_P, 0), mC = COLHER.position.clone().add(V3(-0.04, 0.08, 0.03));
    const mE = Tb.clone().add(V3(-0.15, 0.03, 0.04)), mD = Tb.clone().add(V3(0.15, 0.03, 0.04));
    const pCol = { ...maoVis('w2', -1, V3(9.7, 0.92, MURO.z + 0.05)), ...maoVis('w2', 1, mC) }, pTij = { ...maoVis('w2', -1, mE), ...maoVis('w2', 1, mD) };
    const pose = t < 16.12 ? pCol : t < 16.75 ? misturaPose(pCol, pTij, pega) : misturaPose(pTij, SOLTO, ease(t, 16.7, 16.92));
    pessoa('w2', 10.0, zw, { e: 'alegre', blink: B(t, 6), look: -0.2, ...pose }, L);
  } else if (t < 18.40) {
    // ——— 10 · "e já engatam o plano: construir": o líder explica aos amigos e aponta para o alto ———
    _cena = '10 plano'; _foco = ['lider', 'amigoA', 'amigoB']; _alt = 0.25;
    camMove(t, 16.95, 18.40, [0, 1.6, -14.5], [0, 1.6, -14.7], [0, 1.1, -21.8], [0, 1.1, -21.8], 42);
    const ac = t > 17.4 && t < 17.9 ? Math.sin((t - 17.4) / 0.5 * Math.PI) : 0;
    pessoa('lider', 0, -22, { e: fala(t, 17.0, 18.3, 'falaAlegre', 'alegre'), blink: false, look: 0.2, ...misturaPose(misturaPose(SOLTO, PALMA_D2, ease(t, 17.0, 17.3)), CIMA_D, ease(t, 17.7, 18.1)) }, L);
    pessoa('amigoA', -0.9, -21.45, { e: 'alegre', blink: B(t, 2), look: 0.7, aceno: 10 * ac, ...SOLTO }, L);
    pessoa('amigoB', 0.9, -21.45, { e: 'alegre', blink: B(t, 3), look: -0.7, aceno: 10 * ac, ...SOLTO }, L);
  } else if (t < 21.00) {
    // ——— 11 · "uma cidade e uma torre": do alto, as casas de barro brotam do chão em "cidade"; em "torre" a base da torre sobe no meio da praça ———
    _cena = '11 cidade torre'; SPR_TILT = 0.4;
    camMove(t, 18.40, 21.00, [6, 16, 30], [5, 14, 24], [0, 5, -40], [0, 5, -40], 44);
    obreiros(t, 'obra');
  } else if (t < 22.80) {
    // ——— 12 · "tão alta que encoste no céu": de baixo, o líder estica o braço para o céu e olha para cima ———
    _cena = '12 ceu'; _foco = ['lider']; _alt = 0.40; _cima = ['lider'];
    camAt([0.5, 0.75, -18.3], [0.05, 1.75, -22], 46);
    const k = ease(t, 21.35, 21.75);
    pessoa('lider', 0, -22, { e: 'alegre', blink: false, look: 0.3, cima: 1.15, ...misturaPose(CIMA_D, { armL: 0.3, bendL: -0.3, armR: 2.2, bendR: 0.3 }, k) }, L);
  } else if (t < 25.40) {
    // ——— 13 · "só pra fazer um nome e não serem espalhados": os quatro em fila; em "nome" erguem os braços, orgulhosos; em "espalhados" dão as mãos, bem juntos ———
    _cena = '13 nome'; _foco = ['amigoA', 'lider', 'amigoB', 'w1']; _alt = 0.25;
    camMove(t, 22.80, 25.40, [0, 1.55, -14.1], [0, 1.55, -14.25], [0, 1.1, -22], [0, 1.1, -22], 42);
    const xs = { amigoA: -1.17, lider: -0.39, amigoB: 0.39, w1: 1.17 }, zs = { amigoA: -22.0, lider: -22.06, amigoB: -22.0, w1: -22.06 };
    const ordem = ['amigoA', 'lider', 'amigoB', 'w1'];
    ordem.forEach(k => poe(k, xs[k], zs[k]));
    const ergue = ease(t, 23.35, 23.75);
    ordem.forEach((k, i) => {
      const meio = (j) => V3((xs[ordem[j]] + xs[ordem[j + 1]]) / 2, 0.98, -21.85);
      const ligado = {};
      if (i > 0) Object.assign(ligado, maoVis(k, -1, meio(i - 1))); else Object.assign(ligado, { armL: 0.45, bendL: -0.25 });
      if (i < 3) Object.assign(ligado, maoVis(k, 1, meio(i))); else Object.assign(ligado, { armR: 0.45, bendR: -0.25 });
      const p = misturaPose(misturaPose(misturaPose(SOLTO, VIVA, ergue), SOLTO, ease(t, 24.12, 24.38)), ligado, ease(t, 24.38, 24.65));   // desce os braços ao lado do corpo e SÓ DEPOIS dá as mãos (nenhuma mão passa no rosto do vizinho)
      pessoa(k, xs[k], zs[k], { e: k === 'lider' ? fala(t, 22.84, 24.15, 'falaAlegre', 'alegre') : 'alegre', blink: B(t, i + 1), look: i < 2 ? 0.4 : -0.4, ...p }, L);
    });
  } else if (t < 29.20) {
    // ——— 14 · "se a gente tá junto, ninguém segura": a corrente de tijolos ao pé da torre; cada tijolo passa de mão em mão até o caixote ———
    _cena = '14 juntos'; _foco = ['w1', 'amigoA', 'amigoB', 'w2']; _alt = 0.25;
    camAt([site.x, 1.6, -20.9], [site.x, 1.05, site.z], 42);
    const ks = ['w1', 'amigoA', 'amigoB', 'w2'], SP = 0.66, P = 1.0, yM = 0.9, zf = site.z + 0.14;
    const xk = i => site.x + (i - 1.5) * SP;
    const Mx = j => site.x - 1.5 * SP - SP / 2 + j * SP;   // j = 0 (pilha) … 4 (caixote)
    ks.forEach((k, i) => poe(k, xk(i), site.z + (i % 2 ? -0.03 : 0.03)));
    pilha(Mx(0), zf, 9, -0.05);   // a pilha de onde o primeiro pega (o tijolo de cima é o próximo)
    ks.forEach((k, i) => {
      const tau = ((t / P - i * 0.5) % 1 + 1) % 1, carrega = tau < 0.5, s = carrega ? sm(tau / 0.5) : 1 - sm((tau - 0.5) / 0.5);
      const A = V3(Mx(i), yM, zf), Bm = V3(Mx(i + 1), yM, zf), C = A.clone().lerp(Bm, s).add(V3(0, 0.1 * Math.sin(Math.PI * s), 0));
      if (carrega) tij(C, 0);
      pessoa(k, xk(i), site.z + (i % 2 ? -0.03 : 0.03), { e: k === 'amigoA' ? fala(t, 26.70, 28.45, 'falaAlegre', 'alegre') : 'alegre', blink: B(t, i + 1), look: carrega ? 0.4 : -0.4,
        ...maoVis(k, -1, C.clone().add(V3(-0.13, -0.02, 0))), ...maoVis(k, 1, C.clone().add(V3(0.13, -0.02, 0))) }, L);
    });
    if ((t / P % 1 + 1) % 1 >= 0.5) tij(V3(Mx(0), yM, zf), 0);   // enquanto o primeiro volta, o próximo tijolo espera no alto da pilha
    // o caixote que recebe (os tijolos somem dentro dele)
    CAIXOTE.visible = true; CAIXOTE.position.set(Mx(4) + 0.04, 0, site.z + 0.2);
    balao('amigoA', 1, 'igual', null, 0, pop(t, 26.65, 28.5));
  } else if (t < 33.05) {
    // ——— 15 · "e a torre foi subindo": câmera FIXA; a torre sobe degrau por degrau, com os obreiros pequenos levando tijolos na praça ———
    _cena = '15 torre sobe'; SPR_TILT = 0.2;
    camAt([0, 3.0, 4.0], [0, 13.0, -40], 52);
    obreiros(t, 'obra');
    _transf = { nome: 'torre', objs: [TORRE], P0: V3(TW.x, topoTorre(Gt(29.2)), TW.z), P: V3(TW.x, topoTorre(G), TW.z), naPalavra: t >= 30.04, fim: t >= 32.8 };
  } else if (t < 35.00) {
    // ——— 16 · "aí o senhor desce pra ver de perto": uma coluna de luz quente desce do alto (de fora do quadro) até o chão, ao lado da torre ———
    _cena = '16 desce'; SPR_TILT = 0.2;
    camAt([-20, 3, 25], [-4, 19, -50], 50);
    obreiros(t, 'obra');
    luzDeus(lerp(95, 0, ease(t, 33.75, 34.75)), ease(t, 33.55, 34.0));
  } else if (t < 38.55) {
    // ——— 17 · "ok, isso aqui é só o começo": lá em cima, dois amigos trabalham e conversam com o mesmo balão; ao fundo, a luz pulsa devagar ———
    _cena = '17 comeco'; _foco = ['amigoA', 'amigoB']; _alt = 0.25;
    const C = [0.6, 26.6, -31.5], Lp = V3(-1.09, 26.1, -38.29);   // a luz fica à esquerda (NDC ≈ -0,5), longe das cabeças
    camAt(C, Lp.toArray(), 40);
    const pa = lado(Lp, -0.05, 0.1), pb = lado(Lp, 0.75, 0.25);
    pessoa('amigoA', pa.x, pa.z, { e: fala(t, 35.9, 37.1, 'falaAlegre', 'alegre'), blink: B(t, 2), look: 0.6, ...misturaPose(SOLTO, { ...ik(-1, 245, 610), ...ik(1, 355, 610), tijolo: true }, 1) , tijolo: true }, L, 0, T25);
    pessoa('amigoB', pb.x, pb.z, { e: fala(t, 37.25, 38.45, 'falaAlegre', 'alegre'), blink: B(t, 3), look: -0.6, ...{ ...ik(-1, 245, 610), ...ik(1, 355, 610) }, tijolo: true }, L, 0, T25);
    balao('amigoA', 1, 'igual', null, 0, pop(t, 35.85, 37.15));
    balao('amigoB', -1, 'igual', null, 0, pop(t, 37.2, 38.6));
    luzDeus(0, 0.85 + 0.15 * Math.sin((t - 35) * 5.5));
  } else if (t < 41.20) {
    // ——— 18 · "desse jeito, vão achar que podem tudo": o líder lá no alto, cheio de si, ergue os braços para o céu ———
    _cena = '18 podem tudo'; _foco = ['lider']; _alt = 0.40;
    camAt([1.2, 25.8, -34.0], [0.7, 26.5, -38.0], 44);
    const k = ease(t, 39.8, 40.2);
    if (t >= 40.0) _cima = ['lider'];
    pessoa('lider', 0.7, -38.0, { e: 'alegre', blink: t > 39.7 ? false : B(t, 1), look: 0, cima: 1.15 * ease(t, 39.7, 40.0), ...misturaPose(PEITO_P, VIVA, k) }, L, 0, T25);
  } else if (t < 44.95) {
    // ——— 19 · "ele confunde a linguagem ali mesmo": os dois conversam com o mesmo balão; faíscas da luz chegam aos balões e o desenho de cada um vira um rabisco diferente ———
    _cena = '19 confunde'; _foco = ['amigoA', 'amigoB']; _alt = 0.30;
    // [rev v69] a câmera olha para a luz: a coluna sobe no CÉU, atrás e à esquerda dos dois (NDC ≈ -0,33), acima da parede
    const C = [0.9, 26.25, -33.0], Lp = V3(-0.74, 26.35, -38.35);
    camAt(C, Lp.toArray(), 40);
    const pa = lado(Lp, 0.0, 0.0), pb = lado(Lp, 0.62, 0.12);
    const tA = 43.28, tB = 43.38, confA = ease(t, tA, tA + 0.34), confB = ease(t, tB, tB + 0.34), sh = ease(t, 43.65, 44.0);   // a troca do desenho só começa quando a faísca ENCOSTA no balão
    const eA = t < tA + 0.1 ? fala(t, 41.3, 42.5, 'falaAlegre', 'alegre') : fala(t, 44.1, 44.8, 'falaConfuso', 'confuso');
    const eB = t < tB + 0.1 ? fala(t, 42.15, 43.2, 'falaAlegre', 'alegre') : 'confuso';
    pessoa('amigoA', pa.x, pa.z, { e: eA, blink: false, look: 0.7, ...misturaPose(SOLTO, SHRUG, sh) }, L, 0, T25);
    pessoa('amigoB', pb.x, pb.z, { e: eB, blink: false, look: -0.7, ...misturaPose(PALMA_E2, SHRUG, sh) }, L, 0, T25);
    const bA = balao('amigoA', -1, 'igual', 'espiral', confA, pop(t, 41.25, 44.9)), bB = balao('amigoB', -1, 'igual', 'zigue', confB, pop(t, 42.1, 44.9), 3);
    luzDeus(0, 0.9 + 0.1 * Math.sin((t - 41) * 4));
    // faíscas (estrelinhas brancas e douradas com contorno, NA FRENTE): nascem na coluna, na faixa do céu, correm pelo alto e descem até a borda de cima de cada balão
    const qL = V3(LUZ.x, 30, LUZ.z).project(cam), dB = cam.position.distanceTo(Lp) - 0.3, S0 = V3(qL.x, 0.72, 0.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(dB).add(cam.position);
    for (const [bm, tc] of [[bA, tA], [bB, tB]]) { if (!bm) continue;
      for (let j = 0; j < 3; j++) { const t0 = tc - 0.40 - j * 0.07, t1 = tc - j * 0.07, k = clamp((t - t0) / (t1 - t0)); if (t < t0 || t > t1 + 0.12) continue;
        const E = bm.position.clone().add(V3(0, 0.25 * bm.scale.y, 0)), P2 = E.clone(); P2.y = S0.y;
        const Pq = k < 0.65 ? S0.clone().lerp(P2, sm(k / 0.65)) : P2.clone().lerp(E, sm((k - 0.65) / 0.35));
        const f = faisca(Pq, (j ? 0.75 : 1) * (t > t1 ? 1 - (t - t1) / 0.12 : 1)); if (f) _parts.push(['faísca', f]); } }
  } else if (t < 47.00) {
    // ——— 20 · "ninguém entende ninguém": de frente, um fala (espiral), o outro abre as mãos sem entender; o outro responde (zigue-zague) e o primeiro também não entende ———
    _cena = '20 ninguem entende'; _foco = ['amigoA', 'amigoB']; _alt = 0.40;
    camMove(t, 44.95, 47.00, [0.55, 26.45, -33.75], [0.55, 26.45, -33.95], [0.55, 26.05, -38.3], [0.55, 26.05, -38.3], 40);
    const sA = ease(t, 46.0, 46.35), sB = ease(t, 45.1, 45.45) * (1 - ease(t, 45.85, 46.15));
    pessoa('amigoA', 0.15, -38.3, { e: t < 45.9 ? fala(t, 45.0, 45.85, 'falaConfuso', 'confuso') : 'confuso', blink: false, look: 0.7, cabeca: 6 * sA, ...misturaPose(misturaPose(SOLTO, PALMA_D2, ease(t, 44.97, 45.25) * (1 - ease(t, 45.85, 46.1))), SHRUG, sA) }, L, 0, T25);
    pessoa('amigoB', 0.95, -38.35, { e: t < 45.9 ? 'confuso' : fala(t, 45.95, 46.9, 'falaConfuso', 'confuso'), blink: false, look: -0.7, cabeca: -6 * sB, ...misturaPose(misturaPose(SOLTO, SHRUG, sB), PALMA_E2, ease(t, 45.95, 46.25)) }, L, 0, T25);
    balao('amigoA', 1, 'espiral', null, 0, pop(t, 44.97, 45.9));
    balao('amigoB', -1, 'zigue', null, 0, pop(t, 45.92, 47.1), 3);
  } else if (t < 48.70) {
    // ——— 21 · "vira um caos total": no canteiro, cada um fala um rabisco diferente; todos olham para os lados, de mãos abertas; tijolos largados no chão ———
    _cena = '21 caos'; _foco = ['w1', 'lider', 'w2']; _alt = 0.25;
    camAt([site.x, 1.75, -19.4], [site.x, 1.15, -27.5], 44);
    obreiros(t, 'confuso'); caidos();
    const lk = (s) => Math.sin(t * 3.2 + s) * 0.9, bb = (s) => 3 * Math.sin(t * 5 + s);
    pessoa('w1', site.x - 1.12, -27.3, { e: 'choque', blink: false, look: lk(0), lean: bb(0), ...SHRUG }, L);
    pessoa('lider', site.x, -27.6, { e: 'confuso', blink: false, look: lk(2), lean: bb(1), ...misturaPose(SOLTO, SHRUG, ease(t, 47.05, 47.4)) }, L);
    pessoa('w2', site.x + 1.12, -27.4, { e: 'choque', blink: false, look: lk(4), lean: bb(2), ...SHRUG }, L);
    balao('w1', 1, 'nos', null, 0, pop(t, 47.05, 47.85));
    balao('lider', -1, 'tri', null, 0, pop(t, 47.6, 48.75));
    balao('w2', -1, 'ruido', null, 0, pop(t, 47.3, 48.65), 7);
  } else if (t < 51.25) {
    // ——— 22 · "ordem que era pra ser simples vira ruído": o líder pede um tijolo (balão com o desenho de um tijolo); em "vira" o desenho vira rabisco e o obreiro abre as mãos ———
    _cena = '22 ruido'; _foco = ['lider', 'w1']; _alt = 0.40;
    camMove(t, 48.70, 51.25, [site.x, 1.55, -22.4], [site.x, 1.55, -22.6], [site.x, 1.12, -27.5], [site.x, 1.12, -27.5], 40);
    caidos();
    const vira = ease(t, 50.16, 50.5), sh = ease(t, 50.4, 50.8);
    pessoa('lider', site.x - 0.4, -27.6, { e: t < 50.2 ? fala(t, 48.75, 50.1, 'falaFirme', 'firme') : 'confuso', blink: false, look: 0.7, ...misturaPose(SOLTO, PALMA_D2, ease(t, 48.75, 49.1)) }, L);
    pessoa('w1', site.x + 0.45, -27.3, { e: t < 50.3 ? 'alegre' : 'confuso', blink: B(t, 5), look: -0.7, cabeca: 6 * sh, ...misturaPose(SOLTO, SHRUG, sh) }, L);
    balao('lider', 1, 'tijolo', 'ruido', vira, pop(t, 48.72, 51.4), 11);
  } else if (t < 52.95) {
    // ——— 23 · "basicamente a obra trava": o obreiro põe o último tijolo na pilha, solta e baixa os braços, desanimado ———
    _cena = '23 trava'; _foco = ['w2']; _alt = 0.40;
    camMove(t, 51.25, 52.95, [5.55, 1.5, -23.3], [5.55, 1.5, -23.45], [5.6, 1.0, -27.7], [5.6, 1.0, -27.7], 40);
    const xw = 5.4, zw = -27.8; poe('w2', xw, zw);
    pilha(xw + 0.28, zw + 0.28, 7, -0.05);
    const desce = ease(t, 51.35, 51.95), larga = ease(t, 52.0, 52.4);
    const Tb = V3(xw, 1.0, zw + 0.3).lerp(V3(xw + 0.28, 0.75, zw + 0.3), desce);
    tij(Tb, 0);
    const mE = Tb.clone().add(V3(-0.13, -0.02, 0)), mD = Tb.clone().add(V3(0.13, -0.02, 0));
    const pose = misturaPose({ ...maoVis('w2', -1, mE), ...maoVis('w2', 1, mD) }, SOLTO, larga);
    pessoa('w2', xw, zw, { e: t < 52.0 ? 'firme' : 'abatido', blink: B(t, 6), look: 0.3, ...pose }, L);
  } else if (t < 54.60) {
    // ——— 24 · "a cidade fica largada": a cidade e a torre inacabada, vazias, na luz da tarde ———
    _cena = '24 largada';
    camMove(t, 52.95, 54.60, [12, 9, 18], [11, 8.5, 14], [0, 9, -40], [0, 9, -40], 46);
    caidos();
  } else if (t < 56.25) {
    // ——— 25 · "e geral se dispersa": câmera FIXA; o líder sai para a esquerda e o obreiro para a direita, de lado, cada um cruzando 1/3 do quadro ———
    _cena = '25 dispersa'; _foco = ['lider', 'w2']; _alt = 0.25; _partida = ['lider', 'w2'];
    camAt([0, 1.4, 8.6], [0, 1.4, 0], 42);
    const k = clamp((t - 54.70) / 1.45), anda = t > 54.70 && t < 56.15;
    pessoa('lider', lerp(-0.12, -1.37, k), 0, { e: 'abatido', blink: B(t, 1), look: -0.6, ...SOLTO, ...(anda ? passo(t, 6.5) : {}) }, L);
    pessoa('w2', lerp(0.12, 1.37, k), 0.05, { e: 'abatido', blink: B(t, 6), look: 0.6, ...SOLTO, ...(anda ? passo(t, 6.5, 1.5) : {}) }, L);
    for (let i = 0; i < 12; i++) { const s = SPR[i], dir = i % 2 ? 1 : -1, x = dir * (0.8 + s.a * 3) + dir * 1.0 * (t - 54.6), z = -6 - s.b * 6; sprPoe(s, x, z, andaFr(t, s)); }
  } else if (t < 57.30) {
    // ——— 26 · "pela terra inteira": do alto, filas de gente se afastando da cidade para os dois lados ———
    _cena = '26 terra inteira'; SPR_TILT = 0.6;
    camAt([0, 26, 34], [0, 0, -14], 50);
    for (let i = 0; i < 60; i++) { const s = SPR[i], dir = i % 2 ? 1 : -1, fila = (i >> 1) % 3, x = dir * (6 + s.a * 22 + 1.1 * (t - 56.25)), z = -8 - fila * 5 - s.b * 2; sprPoe(s, x, z, andaFr(t, s)); }
  } else if (t < 60.30) {
    // ——— 27 · "e fica aquele gosto estranho": o amigo, sozinho no fim da tarde, olha para trás, para a torre parada ao longe ———
    _cena = '27 gosto'; _foco = ['amigoA']; _alt = 0.25;
    camMove(t, 57.30, 60.30, [2.2, 0.7, 44.6], [2.2, 0.7, 44.35], [1.9, 1.7, 40], [1.9, 1.7, 40], 40);
    pessoa('amigoA', 2.15, 40, { e: 'abatido', blink: B(t, 2), look: -0.8, ...SOLTO }, L);
  } else if (t < 64.05) {
    // ——— 28 · "o que parecia união perfeita virou distância num piscar de olhos": os dois amigos de mãos dadas; em "virou" soltam as mãos e se afastam, cada um para um lado ———
    _cena = '28 distancia'; _foco = ['amigoA', 'amigoB']; _alt = 0.25; _partida = ['amigoA', 'amigoB'];
    camAt([0, 1.4, 48.85], [0, 1.5, 40], 42);   // [rev v69] 25% da altura E partida ≥ 1/3: meia-largura 1,91 m, saem de ±0,155 e param em ±1,44
    const k = clamp((t - 62.45) / 1.5), anda = t > 62.45 && t < 63.95, solta = ease(t, 62.25, 62.45);
    const xa = lerp(-0.155, -1.44, k), xb = lerp(0.155, 1.44, k), zp = lerp(40.15, 40, k), M = V3(0, 0.95, 40.27);   // começam 15 cm mais perto (a inclinação não baixa a altura de 25%)
    poe('amigoA', xa, zp); poe('amigoB', xb, zp - 0.005);
    const inc = 7 * (1 - solta);   // [rev v69] de mãos dadas, os dois se inclinam para fora: as cabeças não se encavalam
    const pA = misturaPose({ armL: 0.3, bendL: -0.3, ...maoVis('amigoA', 1, M, 0, -inc) }, SOLTO, solta), pB = misturaPose({ armR: 0.3, bendR: -0.3, ...maoVis('amigoB', -1, M, 0, inc) }, SOLTO, solta);
    const triste = t > 62.24;
    pessoa('amigoA', xa, zp, { e: triste ? 'abatido' : 'alegre', blink: B(t, 2), look: triste && t > 63.9 ? 0.8 : (triste ? -0.5 : 0.7), lean: -inc, ...pA, ...(anda ? passo(t, 6.5) : {}) }, L);
    pessoa('amigoB', xb, zp - 0.005, { e: triste ? 'abatido' : 'alegre', blink: B(t, 3), look: triste && t > 63.9 ? -0.8 : (triste ? 0.5 : -0.7), lean: inc, ...pB, ...(anda ? passo(t, 6.5, 1.5) : {}) }, L);
  } else {
    // ——— 29 · "num piscar de olhos": o amigo de perto, sozinho no lado dele, olha para onde o outro foi e pisca devagar ———
    _cena = '29 piscar'; _foco = ['amigoA']; _alt = 0.40;
    camMove(t, 64.05, DUR, [-1.34, 1.45, 44.6], [-1.34, 1.45, 44.4], [-1.39, 1.22, 40], [-1.39, 1.22, 40], 40);
    pessoa('amigoA', -1.44, 40, { e: 'abatido', blink: t > 64.55 && t < 64.85, look: 0.8, ...SOLTO }, L);
  }

  if (TESTE) testeQuebra(TESTE, t);   // só nos testes da AUDIT (?teste=…): cada caso PRECISA falhar
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  for (const s of SPR) if (s.m.visible) sprVira(s);
  for (const bm of _bals) bm.quaternion.copy(cam.quaternion);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra (node scratchpad/068/audit-teste.mjs historias/068-torre-babel <teste> <a> <b>)
function testeQuebra(T, t) {
  const c = k => cards[k].m;
  if (T === 'cortado' && _cena.startsWith('10')) c('amigoB').position.x += 0.9;
  if (T === 'disco' && _cena.startsWith('17')) glowT('p', LUZ.x, 30, LUZ.z, 6, 0.8);
  if (T === 'transfParado' && _cena.startsWith('15') && _transf) _transf.P = _transf.P0.clone();
  // — regras novas da 068 —
  if (T === 'balaoRosto' && _cena.startsWith('02')) { const b = _bals[0]; if (b) b.position.copy(rostoCartao('amigoB')).addScaledVector(praCam(rostoCartao('amigoB')), 0.2); }
  if (T === 'balaoFora' && _cena.startsWith('02')) { const b = _bals[0]; if (b) b.position.addScaledVector(camR(), -1.2); }
  if (T === 'luzBorda' && _cena.startsWith('16')) { const P = V3(LUZ.x, 10, LUZ.z).project(cam); const Q = V3(0.85, P.y, P.z).unproject(cam); POOLS.p.forEach(m => { if (m.visible) { m.position.x = Q.x; m.position.z = Q.z; } }); }
  if (T === 'partidaCurta' && _cena.startsWith('25')) { const m = c('lider'); m.position.x = lerp(-0.12, -0.8, clamp((t - 54.7) / 1.45)); }
  if (T === 'partidaCam' && _cena.startsWith('25')) camAt([0.5 * (t - 54.6), 1.55, 9.3], [0.5 * (t - 54.6), 1.05, 0], 42);
}
window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro();
  { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); }   // [regra 33]
  if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`);   // [regra 15]
  r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
