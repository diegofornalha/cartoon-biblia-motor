// 079 · A vocação de Jeremias (Jeremias 1) (narração 076_vocacao-jeremias.mp3, 91,12 s) — estilo Cartoon 3D.
// Sem texto, letras ou números. Deus só como LUZ (colunas que descem de fora do quadro; nunca disco: regra 28) e a MÃO DE LUZ (sem rosto) que toca os lábios por meio segundo.
// "Antes de te formar eu te conheci" = LEMBRANÇA dourada (moldura, regra 59) da mãe com o bebê JÁ NASCIDO nos panos, a luz envolvendo o bebê (nada de ventre ou feto).
// "Sou só uma criança" = Jeremias jovem, olhos de susto contido, boca falaN, as mãos ABERTAS à frente do peito (palmas para cima), depois a mão no peito.
// "Arrancar, derrubar, destruir, construir, plantar" = cinco ações concretas sem violência (moita de espinhos, pilar velho, muro de adobe, muro novo, muda), cada uma ≥ 15% do quadro.
// O ramo de AMENDOEIRA (flores brancas que se abrem), a PANELA fervendo que tomba do norte (só vapor), as tendas e os tronos do norte nas portas de Jerusalém,
// o povo que sai da luz e adora o bezerro que fez; reis, líderes, sacerdotes e o povo apontando (dedo à altura do peito), e a luz que fica com ele.
// Lugares: Anatote (x = 0), o campo com a amendoeira (x = −200), Jerusalém (x = 200), a lembrança (x = 400), as ações (x = 600…680), a panela (x = 800), o ídolo (x = 1000).
// Base: 076-galatas3 (pessoa, ik/ikRamo/vaiPara/reta, colunas 3D, auditoria completa) + regras novas da 079 (auditoria079: mão de luz, cenário cortado, mãos de vizinhos,
// adereço carregado na borda, ergue o rosto, grupo na frase). Casos que PRECISAM falhar: testeQuebra() (?teste=…).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 91.92;   // áudio (91,12) + respiro de 0,8 s do render.sh
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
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
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
const NUVENS = [];
for (let i = 0; i < 42; i++) {
  const g = new THREE.Group(); scene.add(g); NUVENS.push(g); const s = 6 + rnd(i * 5) * 5, base = [0, -200, 200, 400, 640, 800, 1000][i % 7];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 7 | 0) - 2.5) * 36 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}
// a lua (só aparece nas noites; acesa desde o início do plano)
const LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.2, 32), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), -14, 24, -130, 0);
const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function palmeira(x, z, h, y0 = 0) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function oliveira(x, z, s = 1) {
  add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, 0.8 * s, z, 0.025).rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), x + dx * s, dy * s, z, 0.03).scale.set(1.2, 0.8, 1);
}
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
const ARESTAS = [], CASAS_M = [];   // [076 revisão] arestas verticais do cenário (x, z, y0, y1): AUDIT de 'fio de marionete' sobre a cabeça
function casa(x, z, w, h, d, cor, y0 = 0) {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) ARESTAS.push([x + sx * w / 2, z + sz * d / 2, y0, y0 + h]);
  CASAS_M.push(add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.04));
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
}
const barro = textura('#e2c89a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);


const nuvem = r => new THREE.IcosahedronGeometry(r, 1);
const capim = (cor = '#9aae5a', rep = 10) => textura(cor, g => { for (let i = 0; i < 1400; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '230,240,170' : '70,100,40'},${.12 + rnd(i * 3) * .15})`; g.lineWidth = 2; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i) - .5) * 6, y - 6 - rnd(i * 5) * 10); g.stroke(); } }, rep);


const pedraTx = (rx, ry) => { const t = textura('#b8a27e', g => { g.fillStyle = 'rgba(80,60,40,.55)'; for (let r = 0; r < 4; r++) { g.fillRect(0, r * 128, 512, 8); for (let c = 0; c < 3; c++) g.fillRect(((c + (r % 2) * 0.5) * 171) % 512, r * 128, 8, 128); }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,215,180' : '110,90,60'},${.1 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 12, 3 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); } }, 1); t.repeat.set(rx, ry); return t; };
const lajeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(120,90,60,.45)'; g.lineWidth = 5; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); }
  for (let j = 0; j < 8; j++) { const y = j * 64; g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,215' : '130,100,60'},${.1 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 10, 2 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }, rep);
// [076 revisão · regra 59] VINHETA dourada da LEMBRANÇA: um quadro preso à câmera, transparente no meio, dourado-escuro nas bordas
const VINHETA = (() => { const c = canvas(256, 456), g = c.getContext('2d'), gr = g.createRadialGradient(128, 228, 90, 128, 228, 260); gr.addColorStop(0, 'rgba(120,70,20,0)'); gr.addColorStop(0.6, 'rgba(150,95,30,.18)'); gr.addColorStop(1, 'rgba(120,70,20,.45)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 456);
  g.strokeStyle = 'rgba(240,190,90,.75)'; g.lineWidth = 6; g.strokeRect(10, 10, 236, 436);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 999; m.visible = false; cam.add(m); return m; })();
function vinheta(on) { VINHETA.visible = on; if (!on) return; const d = 0.2, h = 2 * d * Math.tan(cam.fov * Math.PI / 360); VINHETA.position.set(0, 0, -d); VINHETA.scale.set(h * W / H, h, 1); }
// o ORBE da promessa (plano 09c): gota de luz dourada com contorno, que desce da coluna e pousa nas mãos em concha
// [076 revisão] a GOTA DA PROMESSA: estrela-gota de luz (branco-dourada) com brilho irradiado, SEM contorno escuro (o disco com contorno lia como moeda)
const gotaTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 140, 4, 128, 140, 120); gr.addColorStop(0, 'rgba(255,250,220,1)'); gr.addColorStop(0.25, 'rgba(255,226,130,.85)'); gr.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.save(); g.translate(128, 140); for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(-5, 0); g.lineTo(0, i % 2 ? -78 : -110); g.lineTo(5, 0); g.closePath(); g.fillStyle = 'rgba(255,240,180,.85)'; g.fill(); } g.restore();   // raios
  g.beginPath(); g.moveTo(128, 72); g.bezierCurveTo(150, 112, 166, 132, 166, 150); g.arc(128, 150, 38, 0, Math.PI); g.bezierCurveTo(90, 132, 106, 112, 128, 72); g.closePath();   // a gota
  const g2 = g.createLinearGradient(0, 72, 0, 190); g2.addColorStop(0, '#ffffff'); g2.addColorStop(1, '#ffd24a'); g.fillStyle = g2; g.fill(); g.lineWidth = 5; g.strokeStyle = '#f0a820'; g.stroke(); return tex(c); })();
const ORBE = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), new THREE.MeshBasicMaterial({ map: gotaTx, transparent: true, depthWrite: false, fog: false })); ORBE.renderOrder = 5; ORBE.position.set(0, -50, 0); scene.add(ORBE);
const POEIRA = Array.from({ length: 40 }, (_, i) => { const m = new THREE.Mesh(box(0.07, 0.07, 0.07), new THREE.MeshBasicMaterial({ color: i % 2 ? '#d8c4a0' : '#b8a07a' })); m.visible = false; scene.add(m); return m; });

// ——— brilhos aditivos (pools): q = quente (lamparinas, peito, contas douradas), b = branco (contas do fio, peito do Espírito),
//     p = luz do PAI (coluna dourada), e = luz do ESPÍRITO (coluna branco-azulada). Só p e e são "luz divina" (regra 28 na AUDIT). ———
const mkPool = (n, cor) => { const cv = brilhoCv(...cor); return Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(cv)); m.visible = false; scene.add(m); return m; }); };
const POOLS = { q: mkPool(70, [255, 214, 140]), b: mkPool(70, [236, 244, 255]), p: mkPool(14, [255, 236, 170]), e: mkPool(14, [214, 232, 255]) };
const _gi = { q: 0, b: 0, p: 0, e: 0 };
let _parts = [];
function glowT(tipo, x, y, z, s, o, sy) { const m = POOLS[tipo][_gi[tipo]++]; if (!m || o <= 0.001) return null; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = Math.min(1, o); return m; }
const glow = (x, y, z, s, o, sy) => glowT('q', x, y, z, s, o, sy);
// [regra 28] luz divina = COLUNA que desce de FORA do quadro: peças alongadas (sy ≥ 3·s) e uma poça achatada embaixo; nunca uma peça redonda no quadro
function coluna(tipo, x, z, y0, o, larg = 0.8, alto = 9) {
  if (o <= 0.001) return;
  const n = 4, h = alto / n;
  for (let i = 0; i < n; i++) glowT(tipo, x, y0 + h * (i + 0.5), z, larg, 0.5 * o, h * 1.7);
  glowT(tipo, x, y0 + alto / 2, z, larg * 0.42, 0.55 * o, alto * 1.05);            // o miolo, fino e comprido
  glowT(tipo, x, y0 + 0.03, z, larg * 1.9, 0.35 * o, larg * 0.42);                 // a poça no chão (achatada)
}
// o fio de luz (a "mensagem"): contas pequenas andando sempre pela curva; k = até onde o fio já chegou (0..1). Entram em _parts (AUDIT de partícula no rosto)
// [revisão v63] nome ≠ null: o fio é uma TRANSFERÊNCIA da metáfora (Pai → Jesus → Espírito → eles) e entra na AUDIT (contas à vista ≥ 60% e destino no quadro)
let _fios = [];
function fio(tipo, curva, t, k, o = 1, n = 14, vel = 0.5, s = 0.13, nome = null) {
  if (o <= 0.001 || k <= 0.001) return;
  const reg = nome ? { nome, contas: [], destino: curva.getPointAt(1) } : null; if (reg) _fios.push(reg);
  const pos = []; for (let i = 0; i < n; i++) pos.push((i / n + t * vel) % 1); if (k < 1) pos.push(k);
  let ponta = null;
  for (const u of pos) { if (u > k) continue; const P = curva.getPointAt(u), m = glowT(tipo, P.x, P.y, P.z, s * (u === k ? 1.35 : 1), o * (0.75 + 0.25 * Math.sin(u * 40 + t * 5))); if (m) { _parts.push(['fio', m]); if (reg) reg.contas.push(m); if (u === k) ponta = m; } }
  if (k >= 1) { const P = curva.getPointAt(1); ponta = glowT(tipo, P.x, P.y, P.z, s * 1.35, o * 0.9); if (ponta) { _parts.push(['fio', ponta]); if (reg) reg.contas.push(ponta); } }   // [regra 32] a conta da frente fica no destino depois que chega
  return ponta;
}
const curva = pts => new THREE.CatmullRomCurve3(pts.map(p => V3(...p)), false, 'centripetal');
const pulso = (t, t0, d = 0.6) => t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0;   // pulso suave na palavra (≥0,5 s: nunca pisca)

// ═════════ [079 revisão · item 6, regra 141] a MÃO DE LUZ do Senhor: luz própria branco-dourada (sem contorno escuro), o INDICADOR estendido e os outros dedos
//   recolhidos; o pulso se desfaz num RAIO que vem da coluna dentro do quadro. Só a ponta do indicador encosta no lábio, vindo de BAIXO (a mão fica abaixo do queixo) ═════════
const MAO_TX = (() => { const c = canvas(1024, 512), g = c.getContext('2d');
  const corpo = (cor) => { g.fillStyle = cor; g.strokeStyle = cor; g.lineCap = 'round';
    g.beginPath(); g.ellipse(600, 272, 150, 112, 0, 0, Math.PI * 2); g.fill();                                       // a palma
    for (const [x0, y0, x1, y1, w] of [[480, 240, 150, 250, 50], [470, 292, 178, 302, 46], [478, 332, 410, 348, 44], [490, 368, 432, 380, 38], [600, 175, 470, 150, 48]]) { g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); } };
  g.filter = 'blur(14px)'; corpo('rgba(255,214,110,0.95)'); g.filter = 'none';                                     // o brilho em volta (dourado)
  const gr = g.createRadialGradient(330, 250, 20, 520, 270, 420); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.55, '#fff6d8'); gr.addColorStop(1, '#ffe08a'); corpo(gr);
  g.strokeStyle = 'rgba(232,170,60,.55)'; g.lineWidth = 4; for (const [x, y] of [[460, 270], [462, 318], [468, 354]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 34, y + 3); g.stroke(); }   // vincos dourados claros
  // o pulso que se desfaz (vira raio): faixa clara que some para a direita
  const pu = g.createLinearGradient(700, 0, 1024, 0); pu.addColorStop(0, 'rgba(255,246,216,1)'); pu.addColorStop(1, 'rgba(255,230,160,0)'); g.fillStyle = pu; g.beginPath(); g.moveTo(700, 200); g.lineTo(1024, 225); g.lineTo(1024, 320); g.lineTo(700, 345); g.closePath(); g.fill();
  return tex(c); })();
const MAO_W = 0.8, MAO_H = 0.4, MAO_TIP = [128, 250];   // a ponta do indicador no desenho (px)
const MAO = (() => { const geo = new THREE.PlaneGeometry(MAO_W, MAO_H); geo.translate(-(MAO_TIP[0] / 1024 - 0.5) * MAO_W, -(0.5 - MAO_TIP[1] / 512) * MAO_H, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: MAO_TX, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide })); m.renderOrder = 6; m.visible = false; scene.add(m); return m; })();
// pontos da mão no desenho (px) para a AUDIT: ponta e meio do indicador, nó, dedos recolhidos, polegar, palma, pulso
const MAO_PTS = [[128, 250], [178, 302], [300, 245], [300, 298], [470, 240], [420, 300], [430, 342], [470, 155], [600, 272], [760, 272]];
const MAO_PULSO = [900, 272];
const _qz = new THREE.Quaternion();
function maoLuz(P, ang, s = 0.55) { MAO.visible = true; MAO.position.copy(P); MAO.quaternion.copy(cam.quaternion).multiply(_qz.setFromAxisAngle(V3(0, 0, 1), ang * Math.PI / 180)); MAO.scale.setScalar(s); MAO.updateMatrixWorld(true); }
const maoPonto = ([px, py]) => V3((px / 1024 - 0.5) * MAO_W - (MAO_TIP[0] / 1024 - 0.5) * MAO_W, (0.5 - py / 512) * MAO_H - (0.5 - MAO_TIP[1] / 512) * MAO_H, 0).applyMatrix4(MAO.matrixWorld);

// ═════════ [079] cenário: funções comuns ═════════
const mesh = (geo, mat) => new THREE.Mesh(geo, mat);
const chao = (x, z, w, d, map, y = 0) => add(scene, mesh(box(w, 0.06, d), toon('#ffffff', { map })), x, y, z, 0);
// fachada contínua (sem juntas verticais no meio: regra 109); só as pontas entram nas ARESTAS
const fach = (x0, x1, z, h, d, cor, rep, y0 = 0) => { const t = janelas.clone(); t.needsUpdate = true; t.wrapS = THREE.RepeatWrapping; t.repeat.set(rep, 1);
  CASAS_M.push(add(scene, mesh(box(x1 - x0, h, d), toon(cor, { map: t })), (x0 + x1) / 2, y0 + h / 2, z, 0.04));
  add(scene, mesh(box(x1 - x0 + 0.2, 0.2, d + 0.2), toon('#b8925a')), (x0 + x1) / 2, y0 + h + 0.1, z, 0.03);
  for (const sx of [x0, x1]) for (const sz of [-1, 1]) ARESTAS.push([sx, z + sz * d / 2, y0, y0 + h]); };
const SOLTOS = [];   // [regra 68 · 079] peças soltas (árvores, cidades, nuvens): cortadas pela borda em algum quadro do plano = saem do plano inteiro (decidido por plano, regra 26)
// árvore com o TRONCO nas ARESTAS (regra 120: tronco atrás da cabeça = fio de marionete). flor = amendoeira em flor (copa branca e rosada, galhos à mostra)
const florTx = (() => { const c = canvas(256, 256), g = c.getContext('2d');
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 - Math.PI / 2; g.save(); g.translate(128 + Math.cos(a) * 52, 128 + Math.sin(a) * 52); g.rotate(a + Math.PI / 2);
    g.beginPath(); g.ellipse(0, 0, 40, 56, 0, 0, Math.PI * 2); g.fillStyle = i % 2 ? '#ffffff' : '#fdf2f5'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.restore(); }
  g.beginPath(); g.arc(128, 128, 26, 0, 7); g.fillStyle = '#e8708a'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 8; i++) { const a = i / 8 * 7; g.beginPath(); g.arc(128 + Math.cos(a) * 16, 128 + Math.sin(a) * 16, 4, 0, 7); g.fillStyle = '#f8d040'; g.fill(); }
  return tex(c); })();
const florMat = new THREE.MeshBasicMaterial({ map: florTx, transparent: true, alphaTest: 0.1, side: THREE.DoubleSide });
function arvore(x, z, s = 1, flor = false) {
  const G = new THREE.Group(); scene.add(G); G.position.set(x, 0, z);
  add(G, mesh(cil(0.12 * s, 0.2 * s, 1.7 * s, 8), toon('#6a4a30')), 0, 0.85 * s, 0, 0.025);
  ARESTAS.push([x, z, 0, 1.55 * s]);
  if (flor) {   // [079 revisão · item 2] amendoeira em flor: GALHOS à mostra e cachos de florzinhas de CINCO pétalas (nunca bolas lisas, que liam como algodão/nuvem)
    const casca = toon('#5a3a24');
    [[-1.0, 0.7, 0.2], [-0.55, 1.05, -0.15], [-0.05, 1.2, 0.15], [0.45, 1.0, -0.1], [0.95, 0.75, 0.15], [-0.3, 0.85, 0.35], [0.3, 0.8, -0.35]].forEach(([dx, dy, dz], bi) => {
      const cv = curva([[0, 1.5 * s, 0], [dx * 0.45 * s, (1.5 + dy * 0.6) * s, dz * 0.4 * s], [dx * s, (1.5 + dy) * s, dz * s]]);
      const m = mesh(new THREE.TubeGeometry(cv, 12, 0.045 * s, 6, false), casca); G.add(m); contorno(m, 0.01);
      for (const u of [0.55, 0.78, 1.0]) { const P = cv.getPointAt(u); for (let i = 0; i < 6; i++) { const f = mesh(new THREE.PlaneGeometry(0.15 * s, 0.15 * s), florMat), q = bi * 31 + u * 17 + i;
        f.position.set(P.x + (rnd(q) - 0.5) * 0.3 * s, P.y + (rnd(q * 3) - 0.3) * 0.22 * s, P.z + (rnd(q * 7) - 0.5) * 0.2 * s + 0.02); f.rotation.z = rnd(q * 11) * 6; G.add(f); }
        const fo = add(G, mesh(esfera(0.05 * s, 8, 6), toon('#7aa04a')), P.x + 0.08 * s, P.y - 0.06 * s, P.z, 0.006); fo.scale.set(1.4, 0.5, 0.5); } }); }
  else for (const [dx, dy, r, i] of [[0, 2.0, 0.9, 0], [-0.7, 1.7, 0.65, 1], [0.7, 1.75, 0.7, 2], [0.1, 2.5, 0.6, 0]]) add(G, mesh(esfera(r * s, 14, 10), toon(['#7a9a5a', '#6a8a4a', '#86a666'][i])), dx * s, dy * s, 0, 0.03).scale.set(1.2, 0.8, 1);
  SOLTOS.push(G); return G; }
const morros = (x0, z, n, cores, y = -6) => { for (let i = 0; i < n; i++) add(scene, mesh(esfera(9 + rnd(i * 3 + x0) * 5, 20, 12), toon(cores[i % cores.length])), x0 - 30 + i * 12, y, z - rnd(i + x0) * 8, 0.04).scale.set(1.6, 0.5, 1); };
// cidade distante (as "nações"): muralha baixa em anel com torres e casas dentro, cada uma de uma cor
function cidade(x, z, cor, s = 1) { const G = new THREE.Group(); scene.add(G); G.position.set(x, 0, z);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; add(G, mesh(box(2.6 * s, 1.4 * s, 0.5 * s), toon(cor)), Math.cos(a) * 3.6 * s, 0.7 * s, Math.sin(a) * 2.4 * s, 0.03).rotation.y = -a + Math.PI / 2; }
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + 0.4; add(G, mesh(box(0.9 * s, 2.4 * s, 0.9 * s), toon(cor)), Math.cos(a) * 3.6 * s, 1.2 * s, Math.sin(a) * 2.4 * s, 0.03); }
  for (let i = 0; i < 6; i++) add(G, mesh(box(1.1 * s, (1.6 + rnd(i + x) * 1.6) * s, 1.0 * s), toon(i % 2 ? '#f2e6cc' : cor)), (rnd(i * 3 + x) - 0.5) * 4 * s, 1.1 * s, (rnd(i * 7 + x) - 0.5) * 2.4 * s, 0.03);
  SOLTOS.push(G); return G; }
// a coluna de luz "presença" (não é bênção sobre alguém): cilindro fino 3D com poça no chão; contínua da borda de cima até o chão (regra 103)
const POCA_V = (() => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,226,120,1)'); gr.addColorStop(0.6, 'rgba(255,214,90,.7)'); gr.addColorStop(1, 'rgba(255,210,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.75, 40), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m; })();

// ═════════ ANATOTE (x = 0): a aldeia dos sacerdotes, casas de barro, capim, caminho de terra ═════════
const AN = 0;
{ chao(AN, -10, 60, 60, capim('#a4ac5c', 14));
  chao(AN + 0.2, -6, 2.6, 30, chaoTx('#d2b47c', 5), 0.015);   // o caminho (1,5 cm acima do capim: regra 49)
  fach(AN - 16, AN + 16, -7.6, 3.4, 2.4, '#e8bf80', 9);
  fach(AN - 12, AN + 20, -12.6, 6.0, 2.4, '#dcae74', 8);
  arvore(AN - 6.6, -4.4, 0.95); arvore(AN + 7.4, -4.6, 1.0); arvore(AN - 11, -4.8, 0.9);
  morros(AN, -40, 6, ['#9aaa6a', '#8a9a62', '#a8b478']); }

// ═════════ O CAMPO de Anatote (x = −200): colina de capim, pedras, a AMENDOEIRA em flor; ao longe, as cidades das NAÇÕES ═════════
const CP = -200;
const AMEND = [CP + 2.6, -2.2]; let AMEND_G; const NACOES = [];
{ chao(CP, -10, 90, 90, capim('#9aae5a', 18));
  morros(CP, -48, 7, ['#8aa06a', '#7a9a6a', '#9aaa7a']);
  for (const r of [rocha(CP - 5.6, -4.0, 0.45, 1), rocha(CP - 6.4, -1.0, 0.3, 2), rocha(CP + 4.6, -0.8, 0.35, 3), rocha(CP - 1.2, 2.6, 0.25, 0)]) { r.userData.nome = 'pedra'; SOLTOS.push(r); }   // pedra cortada na borda também sai do plano
  AMEND_G = arvore(AMEND[0], AMEND[1], 1.05, true); AMEND_G.userData.nome = 'amendoeira';
  arvore(CP - 7.5, -6.5, 1.0); arvore(CP + 9, -7.5, 0.9);
  for (const c of [cidade(CP + 1.6, -48, '#e8d6b0', 0.7), cidade(CP + 5.2, -58, '#d8a878', 0.7), cidade(CP + 7.6, -70, '#c8c0d8', 0.7)]) { c.userData.nome = 'cidade'; NACOES.push(c); } }
// o RAMO de amendoeira (close): galho marrom com BOTÕES que se abrem em flores BRANCAS de cinco pétalas (o "vigilante" que acorda primeiro)

const RAMO = new THREE.Group();
const FLORES = [];
{ const casca = toon('#5a3a24'), tubo = (pts, r, pai = RAMO) => { const cv = curva(pts); const m = mesh(new THREE.TubeGeometry(cv, 24, r, 8, false), casca); pai.add(m); contorno(m, 0.008); return cv; };
  // [079 revisão · item 1] o ramo é FILHO da amendoeira: um galho grosso sai da copa e termina nele (nada solto no ar)
  AMEND_G.add(RAMO); RAMO.position.set(-1.25, 2.2, 0.75);
  tubo([[-0.25, 1.62, 0.1], [-0.6, 1.95, 0.4], [-0.83, 2.28, 0.72]], 0.05, AMEND_G);
  const g0 = tubo([[-0.5, -0.12, 0], [-0.2, -0.02, 0.02], [0.1, 0.05, 0], [0.42, 0.08, -0.02]], 0.03);
  const g1 = tubo([[-0.15, -0.01, 0], [-0.1, 0.18, 0.02], [-0.02, 0.32, 0]], 0.018), g2 = tubo([[0.15, 0.06, 0], [0.22, -0.1, 0.02], [0.3, -0.2, 0]], 0.016);
  const pts = [[g0, 0.06], [g0, 0.3], [g0, 0.55], [g1, 0.6], [g1, 1.0], [g2, 0.95], [g0, 0.8]];
  pts.forEach(([cv, u], i) => { const P = cv.getPointAt(u), lado = i % 2 ? 1 : -1;
    const bot = add(RAMO, mesh(esfera(0.045, 10, 8), toon('#f0c8d0')), P.x, P.y + lado * 0.05, P.z + 0.03, 0.006); bot.scale.set(0.8, 1.15, 0.8);
    const f = mesh(new THREE.PlaneGeometry(0.2, 0.2), florMat); f.position.set(P.x, P.y + lado * 0.07, P.z + 0.05); f.rotation.z = rnd(i) * 3; RAMO.add(f);
    const fo = add(RAMO, mesh(esfera(0.055, 8, 6), toon('#7aa04a')), P.x + 0.07, P.y - lado * 0.06, P.z - 0.01, 0.006); fo.scale.set(1.4, 0.5, 0.4); fo.rotation.z = lado * 0.6;
    FLORES.push({ f, bot, ord: i / pts.length }); });
  RAMO.userData.nome = 'ramo'; }
function ramoAbre(k) { FLORES.forEach(({ f, bot, ord }) => { const e = sm(clamp((k - ord * 0.55) / 0.45)); f.scale.setScalar(Math.max(0.001, 0.25 + 0.75 * e)); f.visible = e > 0.02; bot.visible = e < 0.6; }); }

// ═════════ JERUSALÉM (x = 200): a muralha de pedra com o PORTÃO e as torres, a cidade e o templo atrás; a torre que cai; as tendas do norte; os tronos ═════════
const JR = 200;
const TENDAS = [], TRONOS = [];
const TORRE_Q = new THREE.Group(), QUEDA = [];
{ chao(JR, -6, 90, 70, chaoTx('#d8c090', 16));
  const pm = toon('#ffffff', { map: pedraTx(16, 2.2) });
  add(scene, mesh(box(48, 5.2, 1.8), pm), JR, 2.6, -7.2, 0.05);
  for (let i = 0; i < 34; i++) { const x = JR - 23.4 + i * 1.42; if (Math.abs(x - JR) < 4.8) continue; add(scene, mesh(box(0.7, 0.6, 1.8), pm), x, 5.5, -7.2, 0.02); }
  for (const sx of [-1, 1]) { CASAS_M.push(add(scene, mesh(box(3.0, 7.4, 3.0), toon('#ffffff', { map: pedraTx(3, 3) })), JR + sx * 3.3, 3.7, -6.8, 0.05));   // (a torre esconde as próprias arestas de trás)
    for (const dx of [-1, 1]) for (const dz of [-1, 1]) ARESTAS.push([JR + sx * 3.3 + dx * 1.5, -6.8 + dz * 1.5, 0, 7.4]);
    for (const dx of [-1, 0, 1]) add(scene, mesh(box(0.7, 0.6, 3.0), pm), JR + sx * 3.3 + dx * 1.1, 7.7, -6.8, 0.02); }
  // o PORTÃO: duas folhas de madeira com cravos, sob o arco
  const portaTx = textura('#a87444', g => { g.fillStyle = 'rgba(40,20,10,.55)'; for (let i = 1; i < 6; i++) g.fillRect(i * 85, 0, 6, 512); g.fillRect(253, 0, 8, 512); g.fillStyle = '#3a2a20'; for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { g.beginPath(); g.arc(42 + c * 85, 60 + r * 100, 9, 0, 7); g.fill(); } }, 1);
  add(scene, mesh(box(3.0, 3.8, 0.2), toon('#ffffff', { map: portaTx })), JR, 1.9, -6.25, 0.03);
  const arco = add(scene, mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.3, 24, 1, false, 0, Math.PI), toon('#ffffff', { map: pedraTx(2, 1) })), JR, 3.8, -6.2, 0.03); arco.rotation.set(Math.PI / 2, 0, -Math.PI / 2);
  // a cidade atrás da muralha e o templo
  for (let i = 0; i < 9; i++) add(scene, mesh(box(4 + rnd(i) * 2, 7 + rnd(i * 3) * 4, 4), toon(i % 2 ? '#e8d8b4' : '#dcc8a0', { map: janelas })), JR - 22 + i * 5.5, 4.5, -16 - rnd(i * 5) * 4, 0.04);
  add(scene, mesh(box(7, 10, 7), toon('#f4ecd8')), JR - 2, 5, -22, 0.05); add(scene, mesh(box(7.4, 0.6, 7.4), toon('#e8b830')), JR - 2, 10.3, -22, 0.03);
  morros(JR, -60, 7, ['#b8a878', '#a89868', '#c4b488']);
  // a TORRE que cai ("queda de Jerusalém"): base firme e o alto em blocos que se soltam e descem (sem ninguém perto)
  TORRE_Q.position.set(JR + 13, 0, -6.9); scene.add(TORRE_Q);
  add(TORRE_Q, mesh(box(3.2, 6.0, 3.0), toon('#ffffff', { map: pedraTx(3, 2) })), 0, 3.0, 0, 0.05);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const b = add(TORRE_Q, mesh(box(1.0, 0.95, 2.9), toon(['#c8b08a', '#bca47e', '#d0b894'][(i + j) % 3])), (i - 1) * 1.05, 6.5 + j * 0.97, 0, 0.02); b.userData = { x0: b.position.x, y0: b.position.y, ord: rnd(i * 3 + j * 7) }; QUEDA.push(b); }
  // as TENDAS do norte (escuras, com bandeira): nascem do chão em onda da direita (norte) para a esquerda
  const lona = textura('#5a2a2a', g => { g.fillStyle = 'rgba(20,10,10,.55)'; for (let i = 0; i < 6; i++) g.fillRect(i * 90, 0, 40, 512); }, 1);
  for (let i = 0; i < 12; i++) { const G = new THREE.Group(); scene.add(G); const x = JR + 5 + (i % 6) * 1.2 + (Math.floor(i / 6) % 2) * 0.6 + rnd(i) * 0.2, z = -2.6 + Math.floor(i / 6) * 2.6 + rnd(i * 3) * 0.4; G.position.set(x, 0, z); G.userData.esc = 1.35;
    add(G, mesh(new THREE.ConeGeometry(1.25, 2.0, 4), toon('#ffffff', { map: lona })), 0, 1.0, 0, 0.03).rotation.y = 0.78;
    add(G, mesh(cil(0.04, 0.04, 1.4, 6), toon('#3a2a1a')), 0, 2.5, 0, 0.01);
    const fl = add(G, mesh(new THREE.PlaneGeometry(0.75, 0.45), toon('#8a1e2a', { side: THREE.DoubleSide })), 0.4, 2.95, 0, 0.012); fl.userData.flag = true;
    G.userData.ord = (JR + 11.6 - x) / 6.6; TENDAS.push(G); }
  // os TRONOS dos reis do norte, encostados nas portas
  const ouro = toon('#e0b030'), madeira = toon('#4a2a1a'), almof = toon('#8a1e2a');
  for (const dx of [-1.75, 0, 1.75]) { const G = new THREE.Group(); scene.add(G); G.position.set(JR + dx, 0, dx === 0 ? -4.9 : -4.7);
    add(G, mesh(box(1.0, 0.5, 0.9), madeira), 0, 0.25, 0, 0.02); add(G, mesh(box(1.04, 0.1, 0.94), almof), 0, 0.55, 0, 0.012);
    add(G, mesh(box(1.04, 1.5, 0.14), ouro), 0, 1.25, -0.42, 0.02); add(G, mesh(box(0.74, 1.1, 0.06), almof), 0, 1.2, -0.33, 0.01);
    for (const s of [-1, 1]) { add(G, mesh(box(0.12, 0.42, 0.86), ouro), s * 0.52, 0.72, 0, 0.012); add(G, mesh(esfera(0.1, 10, 8), ouro), s * 0.52, 2.06, -0.42, 0.01); }
    TRONOS.push(G); } }

// ═════════ A LEMBRANÇA (x = 400): a casa de Anatote ao entardecer dourado; a mãe com o bebê nos panos ═════════
const LM = 400;
{ chao(LM, -8, 40, 40, chaoTx('#d8b880', 10));
  fach(LM - 5, LM + 4.2, -3.4, 3.0, 2.0, '#e6c898', 4);
  add(scene, mesh(box(1.0, 2.0, 0.08), toon('#5a3a22')), LM + 1.6, 1.0, -2.37, 0.02);
  arvore(LM + 5.6, -4.2, 0.9); morros(LM, -40, 6, ['#a89a6a', '#b8a878']); }

// ═════════ O CAMPO DAS AÇÕES (x = 600…680): arrancar, derrubar, destruir, construir, plantar (cada um num lugar; Jeremias com a palma estendida) ═════════
const AC = [600, 620, 640, 660, 680];
const ESPINHO = new THREE.Group(), PILAR = new THREE.Group(), ADOBE = [], NOVO = [], MUDA = new THREE.Group();
{ chao(640, -8, 120, 50, chaoTx('#c8a870', 18)); morros(640, -45, 12, ['#a8a070', '#98a068', '#b0a878']);
  for (const x of AC) { arvore(x - 6.5, -6.5, 0.9); arvore(x + 7, -7.5, 0.85); }
  // (a) o ESPINHEIRO: moita escura de espinhos com RAÍZES (aparecem quando ele sai do chão)
  ESPINHO.position.set(AC[0] + 1.15, 0, -0.5); scene.add(ESPINHO);
  const verde = toon('#3e5a2a'), esp = toon('#6a5a3a'), raiz = toon('#7a5030');
  add(ESPINHO, mesh(new THREE.IcosahedronGeometry(0.42, 1), verde), 0, 0.42, 0, 0.02).scale.set(1.2, 0.95, 0.9);
  for (let i = 0; i < 26; i++) { const a = rnd(i * 2.1) * Math.PI * 2, e = rnd(i * 4.7) * 1.2 - 0.2, d = V3(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)); const c = add(ESPINHO, mesh(new THREE.ConeGeometry(0.035, 0.24, 5), esp), d.x * 0.5, 0.42 + d.y * 0.42, d.z * 0.4, 0.006); c.quaternion.setFromUnitVectors(V3(0, 1, 0), d); }
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, r = add(ESPINHO, mesh(cil(0.03, 0.012, 0.5, 5), raiz), Math.cos(a) * 0.12, -0.18, Math.sin(a) * 0.1, 0.006); r.rotation.set(Math.sin(a) * 0.5, 0, Math.cos(a) * 0.5); }
  // (b) o PILAR velho de pedra rachada (pivô na base: tomba para trás e para o lado)
  PILAR.position.set(AC[1] + 1.1, 0, -0.9); scene.add(PILAR);
  const rach = textura('#a8a090', g => { g.strokeStyle = 'rgba(50,40,30,.7)'; g.lineWidth = 5; for (let i = 0; i < 5; i++) { g.beginPath(); let x = rnd(i) * 512, y = 0; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (rnd(i * 9 + k) - 0.5) * 80; y += 90; g.lineTo(x, y); } g.stroke(); } }, 1);
  add(PILAR, mesh(box(0.7, 0.25, 0.7), toon('#8a8070')), 0, 0.125, 0, 0.02); add(PILAR, mesh(cil(0.24, 0.28, 2.3, 10), toon('#ffffff', { map: rach })), 0, 1.4, 0, 0.025); add(PILAR, mesh(box(0.62, 0.22, 0.62), toon('#8a8070')), 0, 2.66, 0, 0.02);
  // (c) o MURO DE ADOBE velho (tijolos que se desfazem em montinhos de areia)
  for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const x = AC[2] + 1.4 + (j - 2) * 0.3 + (i % 2) * 0.15, y = 0.12 + i * 0.22;
    const m = add(scene, mesh(box(0.28, 0.2, 0.3), toon(['#c09a6a', '#b48e5e', '#c8a474'][(i + j) % 3])), x, y, -0.7, 0.01); m.userData = { x0: x, y0: y, z0: -0.7 }; ADOBE.push(m); }
  // (d) o MURO NOVO de pedra clara: as fileiras nascem do chão, uma por vez
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const x = AC[3] + 1.0 + (j - 2) * 0.36 + (i % 2) * 0.18, y = 0.13 + i * 0.25;
    const m = add(scene, mesh(box(0.34, 0.23, 0.3), toon(['#efe4c8', '#e4d8b8', '#f4ead0'][(i + j) % 3])), x, y, -0.6, 0.01); m.userData = { x0: x, y0: y, fila: i }; NOVO.push(m); }
  // (e) a MUDA: caule fino e folhas que crescem do chão (cova de terra escura em volta)
  MUDA.position.set(AC[4] + 0.85, 0, -0.35); scene.add(MUDA);
  add(scene, mesh(new THREE.CircleGeometry(0.35, 20), toon('#6a4a2a', { polygonOffset: true, polygonOffsetFactor: -2 })), AC[4] + 0.85, 0.035, -0.35, 0).rotation.x = -Math.PI / 2;
  add(MUDA, mesh(cil(0.03, 0.05, 1.0, 6), toon('#6a4a2a')), 0, 0.5, 0, 0.01);
  for (let i = 0; i < 9; i++) { const a = i * 2.4, h = 0.45 + i * 0.06, f = add(MUDA, mesh(esfera(0.12, 10, 8), toon(i % 2 ? '#5a9a3a' : '#6aaa44')), Math.cos(a) * 0.16, h, Math.sin(a) * 0.1, 0.008); f.scale.set(1.5, 0.55, 0.8); f.rotation.z = Math.cos(a) * 0.6; } }

// ═════════ A VISÃO DA PANELA (x = 800): morro de pedras ao norte; a panela de ferro fervendo sobre três pedras; ao longe (ao sul, à esquerda) uma cidade pequena ═════════
const PN = 800;
const PANELA = new THREE.Group(), VAPOR = [], BRASAS = [];
{ chao(PN, -8, 70, 60, chaoTx('#b8a07a', 14)); morros(PN, -40, 6, ['#9a8a6a', '#8a7a5e', '#a8987a']);
  for (let i = 0; i < 9; i++) rocha(PN + 4 + rnd(i) * 7, -3 - rnd(i * 3) * 5, 0.5 + rnd(i * 7) * 0.7, i);
  cidade(PN - 3.5, -40, '#e0d0b0', 0.8);
  // [079 revisão · item 12] três PEDRAS com o topo exatamente na base da panela; o pivô do tombo é a quina de cima da pedra do sul (esquerda)
  const pedraP = toon('#9a8a74');
  for (const [dx, dz] of [[-0.36, 0], [0.3, 0.22], [0.25, -0.25]]) { const m = add(scene, mesh(new THREE.CylinderGeometry(0.2, 0.27, 0.44, 7), pedraP), PN + dx, 0.22, dz, 0.02); m.rotation.y = dx * 3; }
  const bm = [new THREE.MeshBasicMaterial({ color: '#ff6a28' }), new THREE.MeshBasicMaterial({ color: '#e0401c' }), new THREE.MeshBasicMaterial({ color: '#ffa040' })];
  for (let i = 0; i < 7; i++) BRASAS.push(add(scene, mesh(new THREE.DodecahedronGeometry(0.06, 0), bm[i % 3]), PN + (rnd(i) - 0.5) * 0.35, 0.06, (rnd(i * 3) - 0.5) * 0.25, 0.008));
  PANELA.position.set(PN - 0.36, 0.44, 0); scene.add(PANELA); PANELA.userData.apoio = V3(PN - 0.36, 0.44, 0);
  const perfil = [[0.0, 0.0], [0.36, 0.02], [0.58, 0.18], [0.66, 0.45], [0.62, 0.7], [0.55, 0.82], [0.62, 0.86], [0.6, 0.9]].map(([r, y]) => new THREE.Vector2(r, y));
  add(PANELA, mesh(new THREE.LatheGeometry(perfil, 28), toon('#3a3a44', { side: THREE.DoubleSide })), 0.36, 0, 0, 0.025);
  add(PANELA, mesh(new THREE.CircleGeometry(0.55, 28), toon('#dfeaf0')), 0.36, 0.8, 0, 0).rotation.x = -Math.PI / 2;   // a água fervendo (clara)
  for (const s of [-1, 1]) { const al = add(PANELA, mesh(new THREE.TorusGeometry(0.14, 0.035, 8, 16), toon('#2a2a30')), 0.36 + s * 0.68, 0.72, 0, 0.01); al.rotation.y = Math.PI / 2; }
  // o VAPOR: fios ondulados e macios (nunca bolinhas com contorno, que liam como pipoca)
  const fioTx = (() => { const c = canvas(256, 512), g = c.getContext('2d'); g.lineCap = 'round';
    for (const [x0, w, a] of [[95, 44, 0.55], [150, 52, 0.7], [185, 30, 0.45]]) { g.strokeStyle = `rgba(250,252,255,${a})`; g.lineWidth = w; g.filter = 'blur(12px)'; g.beginPath(); for (let y = 500; y > 20; y -= 10) g.lineTo(x0 + Math.sin(y / 90 + x0) * 28 + (500 - y) * 0.08, y); g.stroke(); }
    g.filter = 'none'; return tex(c); })();
  for (let i = 0; i < 26; i++) { const m = mesh(new THREE.PlaneGeometry(0.5, 1.0), new THREE.MeshBasicMaterial({ map: fioTx, transparent: true, depthWrite: false, opacity: 0.9, fog: false, side: THREE.DoubleSide })); m.visible = false; m.renderOrder = 4; scene.add(m); VAPOR.push(m); } }
// ═════════ O ÍDOLO (x = 1000): a praça com casas; o bezerro de ouro num pedestal; a luz de onde o povo sai ═════════
const ID = 1000;
const BEZERRO = new THREE.Group();
{ chao(ID, -8, 60, 50, lajeTx('#d4c094', 14)); fach(ID - 16, ID + 16, -7.4, 3.6, 2.4, '#e0c898', 9); fach(ID - 12, ID + 20, -12.4, 6.2, 2.4, '#d2b68c', 8); morros(ID, -40, 6, ['#a8a070', '#b0a878']);
  add(scene, mesh(box(0.9, 0.6, 0.9), toon('#ffffff', { map: pedraTx(1, 1) })), ID + 1.35, 0.3, -0.7, 0.025);
  BEZERRO.position.set(ID + 1.35, 0.6, -0.7); scene.add(BEZERRO);
  const ouro = toon('#e8b830'), ouroE = toon('#c8901c');
  add(BEZERRO, mesh(esfera(0.26, 16, 12), ouro), 0, 0.42, 0, 0.018).scale.set(1.35, 0.85, 0.75);
  add(BEZERRO, mesh(esfera(0.15, 14, 10), ouro), 0.36, 0.6, 0, 0.015).scale.set(1.2, 0.95, 0.85);
  add(BEZERRO, mesh(esfera(0.07, 10, 8), ouroE), 0.5, 0.56, 0, 0.01).scale.set(1, 0.8, 1);
  for (const s of [-1, 1]) { const c = add(BEZERRO, mesh(new THREE.ConeGeometry(0.045, 0.26, 6), toon('#f4e4b0')), 0.34, 0.8, s * 0.1, 0.01); c.rotation.set(s * 0.7, 0, -0.2); add(BEZERRO, mesh(esfera(0.04, 8, 6), ouroE), 0.33, 0.66, s * 0.13, 0.008).scale.set(0.6, 1.2, 0.6); }
  for (const [dx, dz] of [[-0.2, -0.11], [-0.2, 0.11], [0.2, -0.11], [0.2, 0.11]]) add(BEZERRO, mesh(cil(0.045, 0.04, 0.3, 8), ouro), dx, 0.15, dz, 0.01);
  const rabo = add(BEZERRO, mesh(cil(0.015, 0.015, 0.3, 6), ouroE), -0.36, 0.38, 0, 0.006); rabo.rotation.z = -0.5; }

// [079 revisão] discos de luz DEITADOS no chão (caminho de luz, eco): alfa zero na borda (nunca um quad vertical que o chão corta reto)
const DISCOS = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.5, 40), POCA_V.material.clone()); m.rotation.x = -Math.PI / 2; m.visible = false; m.renderOrder = 3; scene.add(m); return m; });
let _di = 0;
function disco(x, z, r, o, y = 0.045) { const m = DISCOS[_di++]; if (!m || o <= 0.01) return; m.visible = true; m.position.set(x, y, z); m.scale.set(r * 2, r * 2, 1); m.material.opacity = Math.min(1, o); }
// [079 revisão] RAIO de luz (faixa aditiva com o miolo claro e as bordas transparentes) de A até B, sempre de frente para a câmera
const raioTx = (() => { const c = canvas(64, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 64, 0); gr.addColorStop(0, 'rgba(255,214,120,0)'); gr.addColorStop(0.35, 'rgba(255,230,160,.75)'); gr.addColorStop(0.5, 'rgba(255,252,235,1)'); gr.addColorStop(0.65, 'rgba(255,230,160,.75)'); gr.addColorStop(1, 'rgba(255,214,120,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
  const f = g.createLinearGradient(0, 0, 0, 256); f.addColorStop(0, 'rgba(0,0,0,1)'); f.addColorStop(0.12, 'rgba(0,0,0,0)'); f.addColorStop(0.88, 'rgba(0,0,0,0)'); f.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = f; g.fillRect(0, 0, 64, 256); return tex(c); })();
const RAIOS = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: raioTx, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 1 })); m.visible = false; m.renderOrder = 5; scene.add(m); return m; });
let _ri = 0; const _qr = new THREE.Quaternion();
function raio(A, Bp, w, o) { const m = RAIOS[_ri++]; if (!m || o <= 0.01) return null; const d = Bp.clone().sub(A), ci = cam.matrixWorldInverse, a2 = A.clone().applyMatrix4(ci), b2 = Bp.clone().applyMatrix4(ci), ang = Math.atan2(b2.y - a2.y, b2.x - a2.x);
  m.visible = true; m.position.copy(A).add(Bp).multiplyScalar(0.5); m.quaternion.copy(cam.quaternion).multiply(_qr.setFromAxisAngle(V3(0, 0, 1), ang - Math.PI / 2)); m.scale.set(w, d.length(), 1); m.material.opacity = Math.min(1, o); return m; }

// ——— personagens: Jeremias (jovem, sem barba, manto terracota), o pai sacerdote (linho branco, turbante), a mãe (lembrança), o rei Josias,
//     e os que vão brigar com ele (um rei, um líder com cajado, um sacerdote, o povo) ———
const ELENCO = {
  jeremias: { pele: '#d6a47a', manto: '#b4582e', barra: '#f2dca4', faixa: '#4a2e1c', cabelo: '#2e1e14', estilo: 'curto' },
  pai: { pele: '#c9966c', manto: '#eee8da', barra: '#3a5aa8', faixa: '#3a5aa8', cabelo: '#c8c2b8', estilo: 'curto', barba: '#cfc9be', capuz: '#f7f3e8', rugas: true },
  mae: { pele: '#c9966c', manto: '#5a7cb4', barra: '#f0e0b0', faixa: '#8a4a2a', cabelo: '#2a1a12', estilo: 'longo', capuz: '#e6d4aa', cilios: true },
  josias: { pele: '#d9a87e', manto: '#2e5aa0', barra: '#e8b830', faixa: '#e8b830', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418', coroa: '#f0c030' },
  rei: { pele: '#c08e66', manto: '#6a1e40', barra: '#e8b830', faixa: '#2a1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', coroa: '#f0c030' },
  lider: { pele: '#b98a62', manto: '#4a6a3a', barra: '#d8c48a', faixa: '#2a3a1e', cabelo: '#a8a49c', estilo: 'curto', barba: '#b8b4ac', rugas: true },
  sacerdote: { pele: '#d0a07a', manto: '#e8e2d0', barra: '#8a2a3a', faixa: '#8a2a3a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', capuz: '#e8e2d0' },
  povo1: { pele: '#a8724e', manto: '#7a5a8a', faixa: '#3a2a1a', cabelo: '#1a1210', estilo: 'curto', barba: '#1a1210' },
  povo2: { pele: '#c99a72', manto: '#c87a3a', barra: '#f2d8a0', faixa: '#6a3a1a', cabelo: '#2a1a12', estilo: 'longo', capuz: '#3a7a6a', cilios: true },
  povo3: { pele: '#8a5a3e', manto: '#5a7a9a', faixa: '#2a2a3a', cabelo: '#1a1210', estilo: 'curto' },
  povo4: { pele: '#d9a87e', manto: '#9a8a5a', faixa: '#4a3a1a', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
};
const LARGO = {};
const HD = { jeremias: 2.4, pai: 1.8, mae: 2.0, josias: 1.8, rei: 1.6, lider: 1.6, sacerdote: 1.6, povo1: 1.6, povo2: 1.6, povo3: 1.4, povo4: 1.4 };
const ESC = {};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const mx = LARGO[k] ? 300 : 100, q = HD[k] || 1.25, c = canvas((600 + 2 * mx) * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry((600 + 2 * mx) * 0.002, 2.0); geo.translate(0, 1.0, 0);   // [076 revisão] LARGO: canvas mais largo (o grego se inclina 28° no batismo sem cortar a cabeça, regra 34)
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q, mx };
}
// pessoa, rosto real da pose e brilho no peito: de 058-visao-jope (lição 051)
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
const _maos = {};   // [064] onde estão as mãos de cada um (mundo), para a AUDIT
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function pessoa(k, x, z, p, luzc, y = 0) {
  if (p.pao && p.paoFrente === undefined) p = { ...p, paoFrente: true };   // [066] o pão na frente da barba
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0,
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };   // [064] campos da AUDIT de carinho/bebê
  Object.assign(_pose[k], { veste: +p.veste || 0, avental: +p.avental || 0, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura || p.carta), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz });   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, (600 + 2 * c.mx) * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(c.mx, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 }, sd).mao; return poseCartao(k, u, v); });   // [064] mãos no mundo (AUDIT: mão de outro no rosto)
}
// [064] posição do ombro, cotovelo e mão no cartão para um jogo de ângulos (a mesma geometria do toon2.js)
function bracoPos(p, side, desc = 0) { const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
  const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120; return { sh: [sx, 455 + desc], cot: [ex, ey + desc], mao: [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120 + desc] }; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
  return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
const rostoCartao = (k, du = 0, dv = 0) => poseCartao(k, 300 + du, 292 + dv);
const topoCartao = k => poseCartao(k, 300, 150);
// ponto ATRÁS do cartão (afastado da câmera): onde o fio entra no peito ou na mão sem passar na frente do corpo
const frente = (P, d = 0.05) => atras(P, -d);   // [revisão v63] destino das contas: À FRENTE do cartão, nunca atrás
const atras = (P, d = 0.08) => { const b = V3(0, 0, -1).applyQuaternion(cam.quaternion); b.y = 0; b.normalize(); return P.clone().add(b.multiplyScalar(d)); };
// luz ATRÁS do peito (lições 045/046): sai pelas bordas do corpo, nunca por cima do rosto. tipo 'q' = quente, 'b' = branca (o Espírito)
function glowPeito(k, o, s = 0.9, v = 560, tipo = 'q') { if (o <= 0.001) return; const P = atras(poseCartao(k, 300, v), 0.12), sc = cards[k].m.scale.x, m = glowT(tipo, P.x, P.y, P.z, s * sc, o, s * sc * 1.05); if (m) m.userData.dono = k; return m; }   // [055/064] dono do glow: AUDIT de auréola
const passo = (t, f = 6.5, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
// ik de 049: cotovelo dobrando para fora, mas nunca acima do ombro (lição 029)
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// [regra 5 · 062 refeito] interpola o ALVO da mão (o punho no cartão), nunca os ângulos: a mão anda em linha reta de A até B e o ik resolve o braço a cada quadro.
// Palmas/dedo do destino só aparecem depois da metade do caminho.
const _angPad = P => ({ armL: P.armL ?? 0.3, bendL: P.bendL ?? -0.3, armR: P.armR ?? 0.3, bendR: P.bendR ?? -0.3 });
// ik com o RAMO escolhido (s = +1 / −1): o mesmo cálculo do ik(), sem a escolha automática do cotovelo
function ikRamo(side, u, v, s) { const sx = OMBRO[side], dx = u - sx, dv = v - 455, d = Math.min(Math.hypot(dx, dv), 240), phi = Math.atan2(dx, dv), al = Math.acos(d / 240), a1 = phi + s * al, a2 = phi - s * al;
  return side < 0 ? { armL: a1 * side, bendL: (a2 - a1) * side } : { armR: a1 * side, bendR: (a2 - a1) * side }; }
// de que ramo é uma pose parada (a solução mais próxima dos ângulos dela)
function ramoDe(P, side) { const [u, v] = bracoPos(P, side).mao, nA = side < 0 ? 'armL' : 'armR', nB = side < 0 ? 'bendL' : 'bendR';
  return [1, -1].map(s => [s, ikRamo(side, u, v, s)]).sort((x, y) => (Math.abs(x[1][nA] - P[nA]) + Math.abs(x[1][nB] - P[nB])) - (Math.abs(y[1][nA] - P[nA]) + Math.abs(y[1][nB] - P[nB])))[0][0]; }
// Mesmo ramo nas duas pontas: a mão anda em linha reta de A até B. Ramos diferentes (cotovelo para fora na mesa, para dentro na palma aberta):
// a mão passa por W, o ponto de braço ESTICADO entre as duas direções, onde os dois ramos coincidem, e o braço não dá salto.
const misturaPose = (A, B, k) => { const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR';
    if (k <= 0) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; } if (k >= 1) { o[nA] = pb[nA]; o[nB] = pb[nB]; continue; }
    const a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao, ra = ramoDe(pa, sd), rb = ramoDe(pb, sd);
    let alvo, ramo;
    if (ra === rb) { alvo = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; ramo = ra; }
    else { const sx = OMBRO[sd], fa = Math.atan2(a[0] - sx, a[1] - 455), fb = Math.atan2(b[0] - sx, b[1] - 455), f = (fa + fb) / 2, Wp = [sx + 240 * Math.sin(f), 455 + 240 * Math.cos(f)];
      alvo = k < 0.5 ? [lerp(a[0], Wp[0], k * 2), lerp(a[1], Wp[1], k * 2)] : [lerp(Wp[0], b[0], k * 2 - 1), lerp(Wp[1], b[1], k * 2 - 1)]; ramo = k < 0.5 ? ra : rb; }
    Object.assign(o, ikRamo(sd, alvo[0], alvo[1], ramo)); }
  const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; if (P.dedo) o.dedo = P.dedo; if (P.concha) o.concha = P.concha; return o; };
const MESA_M = { ...ik(-1, 250, 640), ...ik(1, 350, 640) };                     // mãos pousadas no tampo
const PEITO = { ...ik(-1, 250, 640), ...ik(1, 372, 505) };                      // [regra 4] sentado: a mão direita no peito (v ≈ 505), ao lado da barba
// [062 · regra 4] mão no MEIO do peito para os discípulos (sem barba longa): o alvo fica a ~0,1 m do ombro para dentro, e o cotovelo cai PARA FORA e para baixo.
// Em 49,0 s o PEITO antigo (372, 505), colado no ombro, dobrava o braço para o lado e o cotovelo de João entrava em Pedro. A mão sai do lado de FORA do par:
// Pedro (à direita na tela) usa a direita e João (à esquerda) usa a esquerda.
const PEITO_D = { ...ik(-1, 250, 640), ...ikRamo(1, 330, 505, 1) };            // cotovelo em (430, 567)
const PEITO_E = { ...ikRamo(-1, 280, 505, -1), ...ik(1, 350, 640) };           // cotovelo em (179, 570)
// [revisão v63 · 5] Jesus: a mão no peito ABAIXO da barba (v 585), palma à vista; o PEITO antigo (372, 505) sumia sob a barba
const PEITO_J = { ...ik(-1, 250, 640), ...ik(1, 360, 585), palmas: 'd' };
// [revisão v63 · 2/3, regra 32] RECEBER: as duas mãos juntas em concha, palmas PARA CIMA, acima do tampo (toon2 p.concha)
const CONCHA = { ...ik(-1, 262, 545), ...ik(1, 338, 545), concha: true };
const PEITO_P = { armL: 0.3, bendL: -0.3, ...ik(1, 330, 505) };                 // de pé: a mão direita no peito
const PALMA_D = { ...ik(-1, 250, 640), ...ik(1, 500, 560), palmas: 'd' };       // a mão direita aberta para quem está à direita na tela
const PALMA_E = { ...ik(1, 350, 640), ...ik(-1, 100, 560), palmas: 'e' };       // a mão esquerda aberta para a esquerda
const PALMA_ALTA = { ...ik(-1, 250, 640), ...ik(1, 470, 525), palmas: 'd' };    // a mão direita aberta, um pouco mais alta (recebe a luz), longe da cabeça
const PALMAS_S = { ...ik(-1, 140, 520), ...ik(1, 460, 520), palmas: true };     // sentado: as duas mãos abertas acima do tampo
const PALMAS_L = { ...ik(-1, 100, 545), ...ik(1, 500, 545), palmas: true };     // "tanta coisa": as duas mãos bem abertas
const NAO = { ...ik(-1, 250, 640), ...ik(1, 370, 520), palmas: 'd' };           // [regra 3] "não": a palma à frente do peito, nunca acima do ombro
const APONTA_D = { ...ik(-1, 250, 640), ...ik(1, 500, 520), dedo: true };   // [revisão v63 · 8] braço mais esticado para Jesus   // curto: o dedo fica à vista, antes do cartão de quem está na frente       // o dedo da mão direita apontando para a direita da tela
const ESPANTO_P = { ...ik(-1, 230, 590), ...ik(1, 370, 590), palmas: true };   // [revisão v63 · 13] mais baixo e junto ao corpo    // de pé: palmas abertas à frente do peito (maravilha)
const B = (t, s) => blinkAt(t, s) && !pertoChave(t);   // [073 · regra 66] nunca pisca a ±0,3 s de uma palavra-chave
// [revisão v63 · 12] troca de expressão SINCRONIZADA com uma piscada: olhos fechados por ±0,07 s em volta de T0 (a troca acontece com o olho fechado)
const troca = (t, T0, A, Bx) => ({ e: t < T0 ? A : Bx, blink: false });   // [076 revisão · regra 66] a troca de expressão NÃO força piscada (antes passava por cima do pertoChave)
// [regra 11 · AUDIT] fala(t,a,b,A,B): A e B com os MESMOS olhos e sobrancelhas; a lista diz os olhos de cada fala* — par errado vira ERRO na AUDIT
const OLHOS_FALA = { falaChoque: 'choque', falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'confuso', falaMedo: 'medo', falaTriste: 'sad', falaFocus: 'focus', falaCorajoso: 'corajoso', falaAngustia: 'angustia', falaSereno: 'semi' };
let _falaErr = [];
const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) _falaErr.push(`fala(${A} ↔ ${B0})`); return (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B0; };

// ——— ambientes ———
const AMB = {
  sala: { top: '#1a2050', hor: '#3a4878', hs: '#ffe4c0', hg: '#6a4a3a', hi: 2.0, kc: '#ffc890', ki: 1.3, luz: '#fff2e2', fog: '#3a2a20', nuv: '#5a6488' },
  salaFria: { top: '#1a2050', hor: '#3a4878', hs: '#c4d0f2', hg: '#3a3a5a', hi: 1.75, kc: '#a8b8f0', ki: 1.0, luz: '#eaeef8', fog: '#2a2a40', nuv: '#5a6488' },
  memoria: { top: '#d8a860', hor: '#fbecc4', hs: '#fff0d0', hg: '#9a8458', hi: 2.1, kc: '#ffe0a8', ki: 1.8, luz: '#fff2dc', fog: '#f4dcaa', nuv: '#fff4e0' },
  pasto: { top: '#4a8ee0', hor: '#d4ecf8', hs: '#fff6e6', hg: '#8a7a58', hi: 2.1, kc: '#fff0d8', ki: 1.8, luz: '#fff8ee', fog: '#f0e4c8', nuv: '#ffffff' },
  dia: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#8a7a58', hi: 2.2, kc: '#fff0d8', ki: 1.9, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  crepusculo: { top: '#3a3a80', hor: '#f09050', hs: '#ffc8a0', hg: '#5a4050', hi: 1.6, kc: '#ff9a60', ki: 1.3, luz: '#ffe0d0', fog: '#c08070', nuv: '#f0a080' },
  porDoSol: { top: '#4a3a7a', hor: '#ff9848', hs: '#ffb880', hg: '#5a3a40', hi: 1.5, kc: '#ff8a48', ki: 1.2, luz: '#ffe0d0', fog: '#d08058', nuv: '#ffa070' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}
// ——— câmera ———
let _alvo = V3(0, 0, 0), _camKey = '';
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); _camKey = [...p, ...l, fov].map(v => v.toFixed(3)).join(','); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
// câmera a partir do alvo: yaw em graus (0 = de frente, + = da direita), distância horizontal d, altura da câmera acima do alvo dy
const pos = (alvo, yaw, d, dy) => [alvo[0] + Math.sin(yaw * Math.PI / 180) * d, alvo[1] + dy, alvo[2] + Math.cos(yaw * Math.PI / 180) * d];
const camR = () => V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
// ——— mãos e objetos (de 066) ———
function uvVis(k, Wp, sd = 0) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), Q = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, Q); return [u, v - 150 * sd]; }
// [076] o ponto do canvas (antes da inclinação) que cai sobre Wp: desfaz o lean (pivô no pé) e o bob da pose já gravada em _pose[k]
function uvPose(k, Wp) { const [u, v] = uvVis(k, Wp), po = _pose[k] || {}, a = -(po.lean || 0) * Math.PI / 180, du = u - 300, dv = v - 975;
  return [300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a) - 210 * (po.aj || 0) - (po.bob || 0) * 1000]; }
const ikOut = (side, u, v) => { const r = [1, -1].map(q => ikRamo(side, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO, ...x }, side).cot[0] * side); return c[0] >= c[1] ? r[0] : r[1]; };
// [070] a mão anda em linha reta de A até B com o RAMO do cotovelo FIXO (o do gesto: a pose com a mão mais alta), do primeiro ao último quadro: o cotovelo nunca troca de lado (regra 48)
const ramoGesto = (A, B, sd) => { const a = bracoPos(_angPad(A), sd).mao, b = bracoPos(_angPad(B), sd).mao; return ramoDe(_angPad(a[1] < b[1] ? A : B), sd); };
const reta = (A, B, k) => { k = clamp(k); const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR', a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao;
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; }
    Object.assign(o, ikRamo(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k), ramoGesto(A, B, sd))); }
  const P = k > 0.5 ? B : A; for (const f of ['palmas', 'dedo', 'concha']) if (P[f]) o[f] = P[f]; return o; };
function ikFora(side, u, v) { const op = [1, -1].map(s => { const r = ikRamo(side, u, v, s), P = { ...SOLTO, ...r }, c = bracoPos(P, side).cot; return { r, sc: side * c[0] + (c[1] < 455 ? -999 : 0) }; }); return op.sort((a, b) => b.sc - a.sc)[0].r; }
const SOLTO_P = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const SOLTO_O = SOLTO_P;   // as mãos caídas, já resolvidas pelo ikOut (o mesmo ramo dos gestos: o cotovelo nunca troca de lado)
// poses de pé
const TU_N = { ...SOLTO_O, ...ikFora(1, 545, 588), concha: 'd' };   // [070 revisão · regra 3] "tu és esse homem": o braço estendido para Davi, à altura do peito, palma para CIMA, a ponta dos dedos para ele
const PALMA_N = { ...SOLTO_O, ...ikFora(1, 482, 548), palmas: 'd' };        // [regra 3 · "tu és esse homem"] a palma aberta para Davi, à altura do peito, cotovelo baixo; nunca o dedo
const ABRE_N = { ...ikFora(-1, 245, 548), ...ikFora(1, 355, 548), concha: true };   // [070 revisão 3] as duas mãos abertas À FRENTE do peito, palmas para cima   // "lembra tudo": as duas mãos abertas à frente do peito
const CONCHA_N = { ...SOLTO_O, ...ikFora(1, 470, 575), concha: 'd' };       // "foi perdoado": a mão em concha, palma para cima, estendida para Davi
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };       // mãos postas (de 040-samuel)
const ABRE_D = { ...ikFora(-1, 100, 525), ...ikFora(1, 500, 525), palmas: true };  // "tudo": Davi abre os braços
const EXPLICA_D = { ...SOLTO_O, ...ikFora(1, 430, 610), palmas: 'd' };      // "nem tenta se justificar": a mão começa a subir e desiste
const LANCA_S = { armL: 0.3, bendL: -0.3, ...ikFora(1, 485, 600) };   // a mão fora do corpo: a lança em pé fica à vista, ao lado da cabeça          // Saul com a lança em pé na mão direita
const corre = (t, f = 9) => { const s = Math.sin(t * f); return { armL: 0.25 + 0.8 * s, bendL: -1.1, armR: 0.25 - 0.8 * s, bendR: -1.1, walk: t * f, bob: -Math.abs(Math.sin(t * f)) * 0.02, lean: 10 }; };
// o centro do peito de k, puxado para a frente do cartão (onde a ovelhinha fica no colo)
const peitoW = (k, v = 530, d = 0.26) => frente(poseCartao(k, 300, v), d);
const OVE_S = 0.6, OVE_C = 0.6 * OVE_S;   // escala da ovelhinha e a altura do centro do corpo acima dos pés
// as duas mãos de k nos lados da ovelhinha (centro C, no mundo): o alvo é onde o lado da ovelha APARECE no plano do cartão
const S_OUT = { '-1': ramoDe({ ...SOLTO_P, ...ikFora(-1, 250, 540) }, -1), '1': ramoDe({ ...SOLTO_P, ...ikFora(1, 350, 540) }, 1) };
function maosEm(k, C, w = 0.15) { const Rr = camR(), a = uvVis(k, C.clone().addScaledVector(Rr, -w)), b = uvVis(k, C.clone().addScaledVector(Rr, w)); return { ...ikRamo(-1, a[0], a[1] + 20, S_OUT['-1']), ...ikRamo(1, b[0], b[1] + 20, S_OUT['1']) }; }
const maosDe = P => [bracoPos(_angPad(P), -1).mao, bracoPos(_angPad(P), 1).mao];
const mixMaos = (A, B, k) => { const [a0, a1] = maosDe(A), [b0, b1] = maosDe(B); return { ...ikRamo(-1, lerp(a0[0], b0[0], k), lerp(a0[1], b0[1], k), S_OUT['-1']), ...ikRamo(1, lerp(a1[0], b1[0], k), lerp(a1[1], b1[1], k), S_OUT['1']) }; };
// [070 revisão 3] juntar as mãos no peito a partir do braço solto: o cotovelo fica junto do corpo e só o antebraço sobe (interpola o ângulo do cotovelo; o ombro quase não gira),
//   em vez de levar a mão em reta pela cintura (que abria o cotovelo e lia "mão na cintura"). O dobrar fica sempre do mesmo lado (bend negativo do começo ao fim): regra 48.
const flexiona = (A, B, k) => { k = clamp(k); const a = _angPad(A), b = _angPad(B), k1 = clamp(k / 0.7), k2 = clamp((k - 0.7) / 0.3);   // 1º só o antebraço sobe (cotovelo parado junto do corpo), depois o ombro acomoda
  return { armL: lerp(a.armL, b.armL, k2), bendL: lerp(a.bendL, b.bendL, k1), armR: lerp(a.armR, b.armR, k2), bendR: lerp(a.bendR, b.bendR, k1) }; };


// ═════════ as COLUNAS DE LUZ (cilindros 3D aditivos, de 070/073) + [076] a FRENTE que desce: "a luz CHEGA e veste" (regras 16/32/47) ═════════
//   corte = altura (local) da frente: abaixo dela a coluna ainda não chegou. A ponta é uma luz quente mais forte (o objeto que viaja), sempre ATRÁS do cartão.
function mkCil(r, h, cor, corMiolo) {
  const mk = (rr, c) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: { cor: { value: new THREE.Color(c) }, op: { value: 0 }, h2: { value: h / 2 }, corte: { value: -99 } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vY = position.y; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 cor; uniform float op; uniform float h2; uniform float corte; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 2.0); float base = smoothstep(-h2, -h2 + 0.4, vY) * smoothstep(corte, corte + 0.22, vY); gl_FragColor = vec4(cor*op*f*base, 1.); }` });
  const G = new THREE.Group(); scene.add(G); const m1 = mk(r, cor), m2 = mk(r * 0.38, corMiolo);
  G.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28, 1, true), m1)); G.add(new THREE.Mesh(new THREE.CylinderGeometry(r * 0.38, r * 0.38, h, 20, 1, true), m2));
  const C = { G, r, h, o: 0, cy: -99, set(o) { G.visible = o > 0.01; m1.uniforms.op.value = 0.85 * o; m2.uniforms.op.value = 0.5 * o; C.o = o; },
    setCorte(yW) { C.cy = yW; m1.uniforms.corte.value = m2.uniforms.corte.value = yW - G.position.y; }, corteY() { return C.cy; } };
  G.visible = false; return C; }
const mkPoca = () => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,226,120,1)'); gr.addColorStop(0.6, 'rgba(255,214,90,.75)'); gr.addColorStop(1, 'rgba(255,210,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.75, 40), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m; };
const CIL_POOL = Array.from({ length: 6 }, () => mkCil(0.11, 12, '#ffb030', '#ffe8a0'));
const CIL_G = mkCil(0.5, 14, '#ffcc60', '#fff4d0');   // a luz do Pai sobre o grupo (plano 02): larga, atrás do vão do meio
const POCAS = Array.from({ length: 7 }, () => mkPoca());
let CILS = [], _ci = 0;
// [076 · regras 28/41/61/80/91] a LUZ DESCE sobre k: coluna do lado de FORA (lado +1 = à direita na tela), 0,30 m do centro (dentro da meia-largura do cartão, fora da cabeça),
//   0,3 m ATRÁS do cartão; a frente vem de fora do quadro e chega ao OMBRO em tChega; a poça encosta nos pés. Devolve o quanto a veste já cresceu (0..1)
function luzDesce(k, lado, tChega, t, { o = 1, dur = 0.55, off = 0.0, ySolo = 0.03, chegaVeste = true, outro = null, alto = 3.4 } = {}) {
  const C = CIL_POOL[_ci], poca = POCAS[_ci]; _ci++;
  const m = cards[k].m, s = m.scale.x, P = atras(m.position.clone().addScaledVector(camR(), off * s * lado), 0.3);
  const ombro = poseCartao(k, 300, 455).y, Y0 = ombro + alto;
  const yf = t < tChega ? lerp(Y0, ombro, sm((t - (tChega - dur)) / dur)) : lerp(ombro, ySolo - 0.3, clamp((t - tChega) / 0.3));
  C.G.position.set(P.x, ySolo + C.h / 2, P.z); C.set(o * (t > tChega - dur - 0.05 ? 1 : 0)); C.setCorte(yf); CILS.push(C);
  const pk = clamp((ySolo + 0.4 - yf) / 0.4) * o; poca.visible = pk > 0.01; poca.position.set(m.position.x + 0.12 * lado, ySolo + 0.015, m.position.z - 0.1); poca.scale.set(0.7 * s, 0.55 * s, 1); poca.material.opacity = 0.7 * pk;
  if (chegaVeste) _vestes[k] = C; _bencaos.push({ quem: k, C, outro });
  return sm(clamp((t - tChega + 0.02) / 0.35)); }


let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = [];     // nenhum figurante nesta história (o bloco da AUDIT fica)
const MH = 0.56; let _aberto = false;   // (ninguém senta nesta história)
const OBST = []; const _ray = new THREE.Raycaster();   // [076] nenhum objeto sólido perto de quem anda (os muros afundam; os tijolos caem)
const GLOWS = [...POOLS.q, ...POOLS.b];   // [055] glows que podem ter dono (glowPeito marca userData.dono)
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function altObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z)[1]; y0 = Math.min(y0, p); y1 = Math.max(y1, p); } return Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2; }
const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora', 'reverente', 'falaChora'];
const CARINHO_PROIBIDO = ['sopra', 'calmo', 'falaCalmo', 'corajoso', 'falaCorajoso', 'sorrisoFalso', 'disfarca', 'confuso', 'falaConfuso', 'semi', 'falaSereno'];
const SOBRANCELHA_RAIVA = ['focus', 'falaFocus', 'corajoso', 'falaCorajoso'];   // [regra 39]
// o ponto (no mundo) está escondido atrás de algum cartão visível mais perto da câmera?
function atrasDeCartao(Pw, vis) { const Pp = proj(Pw.x, Pw.y, Pw.z), dP = cam.position.distanceTo(Pw);
  for (const [o, oc] of vis) { const om = oc.m; if (cam.position.distanceTo(om.position) > dP - 0.05) continue; const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = topoCartao(o);
    const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0], yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
    if (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt) return o; }
  return null; }
// [regra 9] o raio câmera → colo (x, 0,3, z) de quem está sentado corta a mesa antes de chegar nele?
function tampoNaFrente() { return false; }   // não há mesa nesta história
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
    const xs = _close ? [150, 450].flatMap(u => [150, 430].map(v => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z)[0]; }))   // [076 revisão] close de peito: a CABEÇA inteira (com as orelhas) é o que precisa caber
      : [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]))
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
    // [062 · regra 9] tampo de quem está sentado ocupa ≤ 15% de baixo (fora dos planos do alto)
    const po = _pose[k] || {};
    if (po.sd > 0.5 && !_aberto) { const fr15 = (proj(P.x, MH, P.z)[1] + 1) / 2; if (fr15 > 0.15) res.caixas.push(`MESA de ${k} ocupa ${(fr15 * 100).toFixed(0)}% de baixo (> 15%)`); }
  }
  res.particulas = [...new Set(res.particulas)];
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
    for (const o of OBST) {
      if (o.m) { if (!visivel(o.m)) continue; const b = new THREE.Box3().setFromObject(o.m, true);
        for (const u of [-0.2, 0, 0.2]) for (const h of [0.08, 0.5]) if (b.containsPoint(V3(P.x + u * sc * ax, P.y + h * sc, P.z + u * sc * az))) { res.dentro.push(`${k} dentro de ${o.o}`); break; } }
      else if (P.y < 0.3 && Math.hypot(P.x - o.x, P.z - o.z) < o.r + 0.15) res.dentro.push(`${k} dentro de ${o.o}`); } }
  res.dentro = [...new Set(res.dentro)];
  if (_obj) { res.objChave = { nome: _obj[0], alt: typeof _obj[1] === 'function' ? _obj[1]() : altObj(_obj[1]) };   // [066] função = objeto DESENHADO no cartão (pão, cálice)
  if (_objMin && res.objChave.alt < _objMin) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} com ${(res.objChave.alt * 100).toFixed(0)}% < ${(_objMin * 100).toFixed(0)}% da altura`); }
  // [revisão 064 em 063-elias-baal, copiada] cabeça fatiada pela borda do canvas: topo da cabeça e cantos da caixa do rosto, girados pelo lean (pivô no pé), com u fora de [−100, 700] = ERRO
  for (const [k] of vis) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180, desce = 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0);
    for (const [u, v] of [[300, 140], [150, 160], [450, 160], [150, 430], [450, 430]]) { const du = u - 300, dv = v + desce - 975, uu = 300 + du * Math.cos(a) - dv * Math.sin(a);
      if (uu < -cards[k].mx || uu > 600 + cards[k].mx) { res.caixas.push(`${k}: cabeça fora do canvas do cartão (u ${uu.toFixed(0)}, lean ${((_pose[k] || {}).lean || 0).toFixed(0)})`); break; } } }
  // [052 + 062] pose no chão sem ângulo de cima (regra 1): AJOELHADO > 0,5 com câmera y − alvo.y < 1,2 = ERRO.
  //   SENTADO > 0,5 com câmera baixa só vale à mesa, com o tampo ENTRE a câmera e ele (regra 9, lição 029); sem tampo = ERRO. Do alto (y − alvo ≥ 1,2) vale sempre.
  for (const [k, c] of vis) { const po = _pose[k] || {}, dy = cam.position.y - _alvo.y;
    const angC = Math.atan2(dy, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;   // [070 revisão · regra 1] ANGULO da câmera, não a diferença de altura
    if ((po.aj || 0) > 0.5 && angC < 35) res.caixas.push(`${k} AJOELHADO (${po.aj.toFixed(2)}) com câmera a ${angC.toFixed(0)}° de cima (< 35°)`);
    else if ((po.sd || 0) > 0.5 && dy < 1.2 && !tampoNaFrente(c.m.position)) res.caixas.push(`${k} SENTADO com câmera baixa e SEM o tampo entre a câmera e ele`); }
  // [052] quem a frase cita entra no _foco
  for (const [a, b, nomes] of CITA) if (_t >= a && _t < b) for (const k of nomes) if (!_foco.includes(k)) res.caixas.push(`${k} é citado na frase (${a.toFixed(2)}–${b.toFixed(2)}) e está fora do _foco`);
  // [regra 23] céu cinza: max−min RGB < 25 com luminância < 230
  if (visivel(ceu)) for (const [nome, c] of [['alto', skyMat.uniforms.top.value], ['horizonte', skyMat.uniforms.hor.value]]) { const hx = c.getHex(), r = hx >> 16 & 255, g = hx >> 8 & 255, b = hx & 255,   // [062] getHex = sRGB (o uniform guarda linear: '#101a40' media lum 3)
    lum = 0.299 * r + 0.587 * g + 0.114 * b;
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
  // ——— [064] bebê, abraço, carinho, toque, dar, eira ———
  // (1) bebê no colo: escala ≤ 0,6 e os dois antebraços em volta da manta (mãos na faixa da manta, v 520–650, u 190–410)
  for (const [k] of vis) { const po = _pose[k] || {}; if (!po.obede) continue;
    if (po.obedeEsc > 0.6 + 1e-6) res.caixas.push(`bebê no colo de ${k} com escala ${po.obedeEsc.toFixed(2)} > 0,6`);
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (u < 190 || u > 410 || v < 520 || v > 650) res.caixas.push(`bebê no colo de ${k} sem o braço ${sd < 0 ? 'esquerdo' : 'direito'} em volta (mão em ${u.toFixed(0)},${v.toFixed(0)})`); } }
  // (2) abraço: rosto com rosto (≤ 0,6 m), quem toca À FRENTE (≥ 0,04 m) e uma mão de quem toca nas COSTAS do outro
  if (_abraco) { const { quem, outro } = _abraco; if (cards[quem].m.visible && cards[outro].m.visible) {
    const Fa = rostoCartao(quem), Fb = rostoCartao(outro), dRosto = Fa.distanceTo(Fb);
    if (dRosto > 0.6) res.caixas.push(`abraço sem rosto com rosto (${dRosto.toFixed(2)} m entre os rostos de ${quem} e ${outro})`);
    const dq = cam.position.distanceTo(cards[quem].m.position), dO = cam.position.distanceTo(cards[outro].m.position);
    if (dq > dO - 0.04) res.caixas.push(`abraço: ${quem} (quem toca) não está à frente de ${outro} (${(dO - dq).toFixed(3)} m < 0,04)`);
    const om = cards[outro].m, oa = yawDe(om), ombroY = poseCartao(outro, 300, 455).y;
    const nasCostas = (_maos[quem] || []).some(Hm => { const lu = (Hm.x - om.position.x) * Math.cos(oa) - (Hm.z - om.position.z) * Math.sin(oa); return Math.abs(lu) <= 0.36 && Hm.y <= ombroY + 0.05 && Hm.y >= ombroY - 0.55; });
    if (!nasCostas) res.caixas.push(`abraço: nenhuma mão de ${quem} nas costas de ${outro}`); } }
  // (3) carinho de personagem feminina: expressão proibida ou rosto virado para LONGE do objeto do gesto
  for (const { k, alvo: A, bebe } of _carinho) { if (!cards[k].m.visible) continue; const po = _pose[k] || {};
    if (bebe) { const F = rostoCartao(k), pf = proj(F.x, F.y, F.z), pa = proj(A.x, A.y, A.z), s = Math.abs(pa[0] - pf[0]) > 0.005 ? Math.sign(pa[0] - pf[0]) : -1;
      if (Math.abs(po.look) > 0.1 || po.cabeca * s < 5) res.caixas.push(`bebê: o rosto de ${k} não aponta para o bebê (look ${po.look.toFixed(2)}, cabeça ${po.cabeca.toFixed(1)})`); }
    if (CARINHO_PROIBIDO.includes(po.e)) res.caixas.push(`carinho: ${k} com a expressão proibida '${po.e}' (lição 047)`);
    const F = rostoCartao(k), pf = proj(F.x, F.y, F.z), pa = proj(A.x, A.y, A.z), dx = pa[0] - pf[0];
    if (Math.abs(dx) > 0.03) { const s = Math.sign(dx); if (po.look * s < -0.05 || po.cabeca * s < -0.5) res.caixas.push(`carinho: o rosto de ${k} vira para longe do objeto do gesto (look ${po.look.toFixed(2)}, cabeça ${po.cabeca.toFixed(1)})`);
      else if (Math.abs(po.look) < 0.05 && Math.abs(po.cabeca) < 0.5 && !FECHA.includes(po.e) && po.e !== 'ternura') res.caixas.push(`carinho: ${k} olha para a lente, não para o objeto do gesto`); } }
  // (4) toque: quem toca fica ≥ 0,04 m À FRENTE de quem é tocado (lição 042)
  for (const [quem, outro] of _toques) if (cards[quem].m.visible && cards[outro].m.visible) { const d = cam.position.distanceTo(cards[outro].m.position) - cam.position.distanceTo(cards[quem].m.position);
    if (d < 0.04) res.caixas.push(`toque: ${quem} toca ${outro} mas está ${d < 0 ? 'ATRÁS' : 'colado'} (${d.toFixed(3)} m < 0,04)`); }
  // (5) "dar"/"entregar" (regra 32): o objeto (a conta de luz da frente) precisa estar visível e chegar ao destino (≤ 0,12 m) até a palavra
  if (_dar) { const { nome, obj, destino, palavra } = _dar, P = obj && obj.getWorldPosition(new THREE.Vector3());
    if (!obj || !visivel(obj)) { if (_t >= _dar.desde) res.caixas.push(`dar: ${nome} invisível`); }
    else if (_t >= palavra && P.distanceTo(destino) > 0.12) res.caixas.push(`dar: ${nome} não chegou ao destino na palavra (${P.distanceTo(destino).toFixed(2)} m)`); }
  // (6) cena íntima (regra 37): as cabeças a menos de 25% da largura do quadro uma da outra (ou a menos de 0,8 m) = ERRO (não há nesta história; o bloco fica para o teste)
  if (_eira) { const [a, b] = _eira; if (cards[a].m.visible && cards[b].m.visible) { const Fa = rostoCartao(a), Fb = rostoCartao(b), pa = proj(Fa.x, Fa.y, Fa.z), pb = proj(Fb.x, Fb.y, Fb.z);
    const dTela = Math.hypot((pa[0] - pb[0]) * W / 2, (pa[1] - pb[1]) * H / 2) / W, dM = Fa.distanceTo(Fb);
    if (dTela < 0.25) res.caixas.push(`eira: cabeças de ${a} e ${b} a ${(dTela * 100).toFixed(0)}% da largura (< 25%)`);
    if (dM < 0.8) res.caixas.push(`eira: cabeças de ${a} e ${b} a ${dM.toFixed(2)} m (< 0,8)`); } }
  // ——— [062] regras da luz divina, da fala e das sobrancelhas ———
  // [regra 28] luz divina (Pai = p, Espírito = e) com o centro dentro do quadro, redonda (razão < 1,6) e à vista = DISCO
  // [regra 13] luz divina cobrindo o ponto logo acima do topo da cabeça de quem está no _foco = luz sobre a cabeça
  for (const tp of ['p', 'e']) for (const m of POOLS[tp]) {
    if (!m.visible || m.material.opacity < 0.05) continue;
    const [gx, gy, gz] = proj(m.position.x, m.position.y, m.position.z), raz = Math.max(m.scale.x, m.scale.y) / Math.min(m.scale.x, m.scale.y);
    if (gz < 1 && Math.abs(gx) < 1 && Math.abs(gy) < 1 && raz < 1.6 && !atrasDeCartao(m.position, vis)) res.caixas.push(`LUZ DIVINA EM DISCO (${tp === 'p' ? 'Pai' : 'Espírito'}) no quadro`);
    const dG = cam.position.distanceTo(m.position), f = 1 / Math.tan(cam.fov * Math.PI / 360) / Math.max(0.3, dG);
    const rx = 0.3 * m.scale.x * f / (W / H), ry = 0.3 * m.scale.y * f;
    for (const k of _foco) { if (!cards[k].m.visible) continue; const T = topoCartao(k), Hp = proj(T.x, T.y + 0.08, T.z);
      if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }
  }
  // [revisão v63 · NOVA] TRANSFERÊNCIA (fio da metáfora): < 60% das contas à vista (dentro do quadro e não escondidas atrás de um cartão, pela profundidade na direção da câmera)
  //   ou o DESTINO fora do quadro = ERRO
  { const fw = cam.getWorldDirection(new THREE.Vector3()), prof = P => P.clone().sub(cam.position).dot(fw);
    const escondida = Pw => { const Pp = proj(Pw.x, Pw.y, Pw.z), dP = prof(Pw);
      for (const [o, oc] of vis) { const om = oc.m; if (prof(om.position) > dP - 0.02) continue; const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = topoCartao(o);
        const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0], yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
        if (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt) return true; }
      return false; };
    res.fios = [];
    for (const f of _fios) { if (!f.contas.length) continue;
      const ok = f.contas.filter(m => { const q = proj(m.position.x, m.position.y, m.position.z); return q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1 && !escondida(m.position); }).length, fr = ok / f.contas.length;
      const D = proj(f.destino.x, f.destino.y, f.destino.z), dentro = D[2] < 1 && Math.abs(D[0]) < 0.98 && Math.abs(D[1]) < 0.98;
      res.fios.push(`${f.nome} ${(fr * 100).toFixed(0)}%${dentro ? '' : ' destino FORA'}`);
      if (fr < 0.6) res.caixas.push(`TRANSFERÊNCIA ${f.nome}: só ${ok}/${f.contas.length} contas à vista (< 60%)`);
      if (!dentro) res.caixas.push(`TRANSFERÊNCIA ${f.nome}: destino fora do quadro`); } }
  // [regra 11] fala(t,a,b,A,B) com A e B de olhos diferentes
  for (const e of new Set(_falaErr)) res.caixas.push(`FALA com olhos diferentes: ${e}`);
  // [regra 30] fala alegre só com falaAlegre: 'falaFeliz' e 'talk' (boca em "o") = ERRO
  for (const [k] of vis) if (['falaFeliz', 'talk'].includes((_pose[k] || {}).e)) res.caixas.push(`${k} com '${_pose[k].e}' (fala alegre é falaAlegre)`);
  // [regra 39 · nova] sobrancelha de raiva ('focus', 'corajoso') em alguém desta história (todos escutam, se espantam ou se alegram) = ERRO
  for (const [k] of vis) if (SOBRANCELHA_RAIVA.includes((_pose[k] || {}).e)) res.caixas.push(`${k} com '${_pose[k].e}' (sobrancelha de raiva, regra 39)`);
  // ——— [066] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar) ———
  // [066 revisão · lição 047] cabeça abaixo de 60% da altura para TODOS do _foco (o audit.mjs só confere o protagonista), fora dos planos do alto
  if (!_aberto) for (const q of res.foco) if (!q.invisivel && q.yTopo < -0.2) res.caixas.push(`${q.k}: cabeça abaixo de 60% da altura (${((1 - q.yTopo) / 2 * 100).toFixed(0)}% de cima)`);
  // [066 revisão] objeto passado de mão em mão: em TODO quadro de 'desde' até a palavra ele tem UM dono que o segura (desenhado na mão) e não fica escondido atrás de outro cartão
  if (_dar && _dar.dono && !_tenazSo && _t >= _dar.desde && _t <= _dar.palavra + 0.2) { const d = _dar.dono, po = _pose[d] || {};
    if (!cards[d].m.visible || !po.segura) res.caixas.push(`dar: ${_dar.nome} sem dono neste quadro (${d} não segura)`);
    else { const quem = atrasDeCartao(_dar.obj.getWorldPosition(new THREE.Vector3()), vis.filter(([o]) => o !== d)); if (quem) res.caixas.push(`dar: ${_dar.nome} escondido atrás de ${quem}`); } }
  // [066 · fome leve] quem está com fome (tigela vazia nas mãos: _fome) não sorri: a fome se lê pela tigela vazia e pela cara triste
  for (const k of _fome) if (cards[k].m.visible && ['alegre', 'happy', 'falaAlegre', 'serenoSorri', 'ri', 'ternura'].includes((_pose[k] || {}).e)) res.caixas.push(`FOME: ${k} com a tigela vazia e cara de alegria ('${_pose[k].e}')`);
  // [066 · regra 32] "receber": perto da palavra (−0,35 a +0,1 s), quem recebe tem a mão em CONCHA (palma para cima) ou já segura o objeto
  if (_dar && _dar.recebe && _t >= _dar.palavra - 0.35 && _t < _dar.palavra + 0.1) { const po = _pose[_dar.recebe] || {}; if (!po.concha && !po.segura) res.caixas.push(`RECEBER: ${_dar.recebe} sem a mão em concha na palavra`); }
  // [066 revisão 2 · regra 32] o objeto passado não SALTA: entre dois quadros seguidos (1/30 s, mesmo plano) desloca ≤ 5% da largura e muda de altura ≤ 15%
  if (_dar && _dar.obj && _t >= _dar.desde) { const P = _dar.obj.getWorldPosition(new THREE.Vector3()), q = proj(P.x, P.y, P.z), h = _dar.alt ? _dar.alt() : null;
    const a = _darAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);   // o AUDIT chama a auditoria duas vezes no mesmo t: repete o resultado da primeira
    else { const err = [];
      if (a && a.cena === _cena && a.nome === _dar.nome && _t - a.t > 0.001 && _t - a.t < 0.04) { const dx = Math.hypot(q[0] - a.x, (q[1] - a.y) * H / W) / 2;
        if (dx > 0.05) err.push(`dar: ${_dar.nome} SALTA ${(dx * 100).toFixed(0)}% da largura num quadro`);
        if (h && a.h && Math.abs(h / a.h - 1) > 0.15) err.push(`dar: ${_dar.nome} muda de tamanho ${(Math.abs(h / a.h - 1) * 100).toFixed(0)}% num quadro`); }
      res.caixas.push(...err); _darAnt = { t: _t, cena: _cena, nome: _dar.nome, x: q[0], y: q[1], h, err }; } }
  // [066 revisão 3] o cotovelo NÃO troca de lado do segmento ombro–mão entre dois quadros seguidos do mesmo plano (o braço "vira" em "<")
  { const lados = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), ux = b.mao[0] - b.sh[0], uy = b.mao[1] - b.sh[1], L = Math.hypot(ux, uy), cr = (ux * (b.cot[1] - b.sh[1]) - uy * (b.cot[0] - b.sh[0])) / Math.max(L, 1);
        if (L > 40 && Math.abs(cr) > 30) lados[k + sd] = Math.sign(cr); } }
    const a = _cotAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = [];
      if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04) for (const [kk, v] of Object.entries(lados)) if (a.lados[kk] && a.lados[kk] !== v) err.push(`COTOVELO de ${kk.replace(/-1$/, ' (esquerdo)').replace(/1$/, ' (direito)')} troca de lado num quadro`);
      res.caixas.push(...err); _cotAnt = { t: _t, cena: _cena, lados, err }; } }
  // ——— [070] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar) ———
  // [070 · regra 3] "tu és esse homem" sem ameaça: depois de 'desde', quem aponta tem a PALMA aberta (nunca o dedo), o cotovelo ABAIXO do ombro (v ≥ 470),
  //   a mão à altura do peito (v 480–640) e do lado de quem é apontado, na tela
  if (_aponta && _t >= _aponta.desde && cards[_aponta.k].m.visible && _pose[_aponta.k]) { const { k, alvo, side } = _aponta, po = _pose[k], b = bracoPos(po.arms, side);
    if (po.dedo) res.caixas.push(`AMEAÇA: ${k} aponta com o DEDO em riste (use a palma aberta)`);
    if (!po.palmas && !po.concha) res.caixas.push(`AMEAÇA: ${k} aponta sem a palma aberta`);
    if (b.cot[1] < 470) res.caixas.push(`AMEAÇA: cotovelo de ${k} na altura do ombro ou acima (v ${b.cot[1].toFixed(0)} < 470)`);
    if (b.mao[1] < 480 || b.mao[1] > 640) res.caixas.push(`AMEAÇA: a mão de ${k} fora da altura do peito (v ${b.mao[1].toFixed(0)})`);
    const Hm = poseCartao(k, b.mao[0], b.mao[1]), F = rostoCartao(k), A = rostoCartao(alvo), ph = proj(Hm.x, Hm.y, Hm.z)[0], pf = proj(F.x, F.y, F.z)[0], pa = proj(A.x, A.y, A.z)[0];
    if (Math.sign(ph - pf) !== Math.sign(pa - pf)) res.caixas.push(`${k} aponta para o lado oposto de ${alvo}`); }
  // [068 → 070 · regra 41] coluna de luz divina (peças alongadas do pool 'p', as que estão dentro do quadro na vertical) a ≥ 15% da largura da borda: |x| ≤ 0,70 em NDC
  for (const m of POOLS.p) { if (!m.visible || m.material.opacity < 0.05 || m.scale.y < 2.5 * m.scale.x) continue; const q = proj(m.position.x, m.position.y, m.position.z);
    if (q[2] < 1 && Math.abs(q[1]) < 1 && Math.abs(q[0]) > 0.70) { res.caixas.push(`COLUNA de luz a menos de 15% da borda (x ${q[0].toFixed(2)})`); break; } }
  // [070 revisão 2] a COLUNA 3D (cilindro) da luz do perdão: o eixo, onde aparece no quadro, fica a ≥ 15% da borda (|x| ≤ 0,70) e longe do ponto logo acima da cabeça de quem está no _foco
  // [073] as COLUNAS 3D (trono, perdão, fim): o eixo, onde aparece no quadro, fica a ≥ 15% da borda (|x| ≤ 0,70) e longe do ponto logo acima da cabeça de quem está no _foco
  for (const C of CILS) { if (!C.G.visible || C.o < 0.05) continue; const P = C.G.position, y0 = P.y - C.h / 2, pts = []; const rxC = C.r / cam.position.distanceTo(V3(P.x, cam.position.y, P.z)) / Math.tan(cam.fov * Math.PI / 360) / (W / H);
    for (let y = y0; y <= y0 + C.h; y += 0.25) { const q = proj(P.x, y, P.z); if (q[2] < 1 && Math.abs(q[1]) < 1 && Math.abs(q[0]) < 1 + rxC) pts.push(q); }   // [073] só onde a coluna APARECE (o eixo a menos de um raio fora da borda)
    if (pts.some(q => Math.abs(q[0]) > 0.70)) res.caixas.push(`COLUNA de luz a menos de 15% da borda (x ${Math.max(...pts.map(q => Math.abs(q[0]))).toFixed(2)})`);
    const dC = cam.position.distanceTo(V3(P.x, 1, P.z)), rx = C.r / dC / Math.tan(cam.fov * Math.PI / 360) / (W / H);
    for (const k of _foco) { if (!cards[k].m.visible) continue; const T = topoCartao(k), Hp = proj(T.x, T.y + 0.08, T.z), A = proj(P.x, T.y + 0.08, P.z);
      if (T.y + 0.08 > y0 && Math.abs(Hp[0] - A[0]) < rx + 0.02 && cam.position.distanceTo(V3(P.x, T.y, P.z)) < cam.position.distanceTo(T) + 0.15) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); } }   // [076 revisão] a coluna ATRÁS do cartão (≥ 0,15 m) é permitida: só erra se estiver na frente ou colada à cabeça
  // [070 revisão 3 · regra 52] QUALQUER cartão visível com o topo da cabeça acima do quadro e o tronco dentro = corpo sem cabeça
  for (const [k] of vis) { const T = topoCartao(k), C = poseCartao(k, 300, 620), qt = proj(T.x, T.y, T.z), qc = proj(C.x, C.y, C.z);
    if (qt[2] < 1 && qt[1] > 1.0 && Math.abs(qc[0]) < 1 && Math.abs(qc[1]) < 1) res.caixas.push(`${k}: cabeça fora do quadro (em cima) com o tronco dentro`); }
  // [070 revisão 3 · regra 54] o CÉU em toda a altura visível: a cada 5% da altura, da borda de cima até o horizonte, a cor do céu (a mesma conta do shader, na direção do raio
  //   que passa pelo centro da faixa) tem max−min ≥ 25 quando a luminância é < 230
  if (visivel(ceu) && _fora) { const top = skyMat.uniforms.top.value, hor = skyMat.uniforms.hor.value, c = new THREE.Color();
    for (let f = 0.025; f < 1; f += 0.05) { const d = V3(0, 1 - 2 * f, 0.5).unproject(cam).sub(cam.position).normalize(); if (d.y <= 0) break;
      c.copy(hor).lerp(top, Math.pow(d.y, 0.55)); const hx = c.getHex(), rr = hx >> 16 & 255, gg = hx >> 8 & 255, bb = hx & 255, lum = 0.299 * rr + 0.587 * gg + 0.114 * bb;
      if (Math.max(rr, gg, bb) - Math.min(rr, gg, bb) < 25 && lum < 230) { res.caixas.push(`céu cinza na faixa de ${(f * 100).toFixed(0)}% (max−min ${Math.max(rr, gg, bb) - Math.min(rr, gg, bb)}, lum ${lum.toFixed(0)})`); break; } } }
  // ——— [073] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (P · regra 61, revisão 073) a LUZ DA BÊNÇÃO cai SOBRE quem recebe: o eixo da coluna, na tela, fica dentro da meia-largura do cartão dele (0,45 m na profundidade dele);
  //   coluna no VÃO entre quem recebe e o outro (o serafim) = ERRO
  for (const _perdao of _bencaos) if (_perdao.C.G.visible && _perdao.C.o > 0.05 && cards[_perdao.quem].m.visible) { const { quem, C, outro } = _perdao, m = cards[quem].m, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), y = m.position.y + 0.9;
    const cx = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * ax, y, m.position.z + 0.45 * m.scale.x * az)[0] - cx), lx = proj(C.G.position.x, y, C.G.position.z)[0];
    if (Math.abs(lx - cx) > hw) res.caixas.push(`LUZ DA BÊNÇÃO fora de ${quem} (eixo a ${(Math.abs(lx - cx) / hw).toFixed(2)} meias-larguras)`);
    if (outro && cards[outro].m.visible) { const ox = proj(cards[outro].m.position.x, y, cards[outro].m.position.z)[0]; if ((lx - cx) * (ox - cx) > 0 && Math.abs(lx - cx) < Math.abs(ox - cx) && Math.abs(lx - cx) > 0.5 * hw) res.caixas.push(`LUZ DA BÊNÇÃO no VÃO entre ${quem} e ${outro}`); } }
  // (X · regra 77, revisão 073) ANTEBRAÇOS EM X: os dois antebraços se cruzam, uma mão passa da linha do meio para o outro lado, ou as duas mãos erguidas ficam juntas no meio
  //   (< 110 px entre as mãos, à frente do tronco) = ERRO. Não vale para a silhueta de luz nem para mão na boca (bracoFrente)
  const _juntasAgora = {}, _meioAgora = {};
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.frente) continue; const bl = bracoPos(po.arms, -1), br = bracoPos(po.arms, 1); const segurando = po.segura;   // [076] as duas mãos segurando a carta no meio do peito (cada uma do seu lado) não são 'X'
    const cruza = (p1, p2, p3, p4) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0; };
    const ergue = bl.mao[1] < 640 && br.mao[1] < 640;
    if (cruza(bl.cot, bl.mao, br.cot, br.mao)) res.caixas.push(`${k}: ANTEBRAÇOS EM X`);
    else if (!po.cruza && ((br.mao[1] < 640 && br.mao[0] < 295) || (bl.mao[1] < 640 && bl.mao[0] > 305))) _meioAgora[k] = 1;   // [079 revisão 2 · regra 85] UMA mão erguida que passa da linha do meio já conta (≥ 2 quadros = ERRO)
    else if (ergue && !segurando && br.mao[0] - bl.mao[0] < 110 && bl.mao[0] > 240 && br.mao[0] < 360) _juntasAgora[k] = br.mao[0] - bl.mao[0]; }   // [075 revisão] mãos juntas no meio só reprovam como POSE (> 6 quadros seguidos)
  { const a = _meioAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err); else { const n = {}, err = []; for (const k of Object.keys(_meioAgora)) { n[k] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[k] ? a.n[k] : 0) + 1; if (n[k] >= 2) err.push(`${k}: mão passa da linha do meio por ${n[k]} quadros (regra 85)`); } res.caixas.push(...err); _meioAnt = { t: _t, cena: _cena, n, err }; } }
  { const a = _juntAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err); else { const n = {}, err = []; for (const [k, d] of Object.entries(_juntasAgora)) { n[k] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[k] ? a.n[k] : 0) + 1; if (n[k] > 6) err.push(`${k}: mãos JUNTAS no meio (${d.toFixed(0)} px < 110) por ${n[k]} quadros`); } res.caixas.push(...err); _juntAnt = { t: _t, cena: _cena, n, err }; } }
  // (G · regras 6/26/52) FATIA de cartão na borda de LADO: parte do corpo (u 150–450, ombro e joelho) dentro e parte fora do quadro = ERRO
  for (const [k] of vis) { let den = 0, fora = 0; for (const u of [150, 450]) for (const v of [330, 700]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[1]) > 1) continue; if (Math.abs(q[0]) <= 1) den++; else fora++; }
    if (den && fora) res.caixas.push(`${k}: FATIA na borda de lado do quadro`); }
  // (D · regra 66) piscada a ±0,3 s de uma palavra-chave em quem está no _foco
  if (pertoChave(_t)) for (const k of _foco) if (cards[k].m.visible && (_pose[k] || {}).blink) res.caixas.push(`${k} PISCA perto da palavra-chave (${_t.toFixed(2)} s)`);
  // (H · 069 "mão sem braço", adaptada) mão dentro da cabeça SEM o braço desenhado por cima (bracoFrente/maoBoca): a mão some atrás do rosto = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (((u - 300) / 150) ** 2 + ((v - 275) / 140) ** 2 < 1 && po.frente !== (sd < 0 ? 'e' : 'd')) res.caixas.push(`${k}: mão ${sd < 0 ? 'esquerda' : 'direita'} ESCONDIDA atrás da cabeça (sem bracoFrente)`); } }
  // (I · regra 65) objeto-chave do plano INTEIRO no quadro (nenhum canto da caixa fora)
  for (const [nome, objs] of _inteiros) { const b = new THREE.Box3(); for (const o of objs) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) continue; let fora = 0;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora++; }
    if (fora) res.caixas.push(`OBJETO-CHAVE ${nome} cortado pela borda`); }
  // ——— [075] regras copiadas (cada uma com um caso em testeQuebra que PRECISA falhar) ———
  // (Q · regras 4/82) MÃO NO QUADRIL com o cotovelo para FORA: mão na altura do quadril (v 585–700), cotovelo ≥ 45 px para fora do ombro e para fora da mão, > 3 quadros = ERRO
  { const q = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.bebe) continue;   // [079] colo com o bebê nos panos não é 'mão na cintura'
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (b.mao[1] > 585 && b.mao[1] < 700 && (b.cot[0] - b.sh[0]) * sd > 45 && (b.cot[0] - b.mao[0]) * sd > 25) q[k + sd] = 1; } }
    const a = _quadAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const n = {}, err = []; for (const kk of Object.keys(q)) { n[kk] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[kk] ? a.n[kk] : 0) + 1; if (n[kk] >= 2) err.push(`MÃO NO QUADRIL com o cotovelo para fora: ${kk} (${n[kk]} quadros)`); }
      res.caixas.push(...err); _quadAnt = { t: _t, cena: _cena, n, err }; } }
  // (O · regras 12/31) GOTA, ORBE ou PARTÍCULA dentro da caixa do rosto de QUALQUER cartão visível (não só do _foco), mais perto da câmera que o rosto = ERRO
  for (const [k] of vis) { if (_foco.includes(k) || (_pose[k] || {}).luz) continue; const c = cards[k], s = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a), Fw = rostoCartao(k), dF = cam.position.distanceTo(Fw), fr = 0.24 * s;
    for (const [nome, o] of _parts) { if (!visivel(o)) continue; const Q = o.getWorldPosition(new THREE.Vector3()); const lx = (Q.x - Fw.x) * ax + (Q.z - Fw.z) * az, ly = Q.y - Fw.y;
      if (cam.position.distanceTo(Q) < dF && Math.abs(lx) < fr && Math.abs(ly) < fr) { res.caixas.push(`partícula (${nome}) no rosto de ${k}`); break; } } }
  // ——— [076] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (V · regras 16/32/47) REVESTIR: o manto de luz só cresce com a luz CHEGANDO: enquanto p.veste está entre 0,01 e 0,99, a coluna dele está acesa e a frente já passou do ombro
  for (const [k] of vis) { const po = _pose[k]; if (!po || !(po.veste > 0.01 && po.veste < 0.99)) continue; const C = _vestes[k], ombro = poseCartao(k, 300, 455).y;
    if (!C || !C.G.visible || C.o < 0.3) res.caixas.push(`VESTE de ${k} cresce sem a luz (coluna) sobre ele`);
    else if (C.corteY() > ombro + 0.05) res.caixas.push(`VESTE de ${k} cresce antes de a luz chegar ao ombro (frente ${C.corteY().toFixed(2)} m > ombro ${ombro.toFixed(2)})`); }
  // (W · lições 015/081) CONTINUIDADE do figurino: quem já foi revestido continua com o manto em todos os planos seguintes; ninguém aparece com ele antes da hora;
  //   o avental do servo só existe ANTES de ele ser revestido
  for (const [k] of vis) { const po = _pose[k], T = VESTIDO[k]; if (!po || T === undefined) continue;
    if (_t > T + 0.45 && (po.veste || 0) < 0.99) res.caixas.push(`CONTINUIDADE: ${k} sem o manto de luz depois de revestido (${T.toFixed(2)} s)`);
    if (_t < T - 0.6 && (po.veste || 0) > 0.01) res.caixas.push(`CONTINUIDADE: ${k} já com o manto antes de ${T.toFixed(2)} s`);
    if (k === 'escravo' && _t > T + 0.45 && (po.avental || 0) > 0.01) res.caixas.push('CONTINUIDADE: o avental voltou depois do manto'); }
  // (J · regra 47) a veste e o avental NÃO SALTAM: variação ≤ 0,25 por quadro dentro do mesmo plano
  { const cur = {}; for (const [k] of vis) { const po = _pose[k]; if (po) cur[k] = [po.veste || 0, po.avental || 0]; }
    const a = _vesAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = []; if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04) for (const [k, v] of Object.entries(cur)) { const o = a.cur[k]; if (!o) continue;
        if (Math.abs(v[0] - o[0]) > 0.25) err.push(`VESTE de ${k} SALTA ${Math.abs(v[0] - o[0]).toFixed(2)} num quadro`); if (Math.abs(v[1] - o[1]) > 0.25) err.push(`AVENTAL de ${k} SALTA ${Math.abs(v[1] - o[1]).toFixed(2)} num quadro`); }
      res.caixas.push(...err); _vesAnt = { t: _t, cena: _cena, cur, err }; } }
  // (K · regras 32/85/93) a GOTA DE LUZ da promessa: depois da palavra fica NAS MÃOS em concha (≤ 2,5% da largura do ponto entre as duas mãos), com as mãos em concha
  if (_orbe) { const { k, palavra } = _orbe, po = _pose[k], P = ORBE.getWorldPosition(new THREE.Vector3());
    if (!ORBE.visible) res.caixas.push('GOTA DE LUZ invisível');
    else if (_t >= palavra && po) { const a = bracoPos(po.arms, -1).mao, b = bracoPos(po.arms, 1).mao, M = frente(poseCartao(k, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 16), 0.06), q1 = proj(P.x, P.y, P.z), q2 = proj(M.x, M.y, M.z), d = Math.hypot(q1[0] - q2[0], (q1[1] - q2[1]) * H / W) / 2;
      if (d > 0.025) res.caixas.push(`GOTA DE LUZ longe das mãos de ${k} (${(d * 100).toFixed(1)}% da largura)`);
      if (!po.concha) res.caixas.push(`RECEBER: ${k} sem as mãos em concha com a gota de luz`); } }
  // (T · regras 16/93) o MURO FRÁGIL: no toque, a palma de quem encosta a ≤ 2,5% da largura do ponto de contato
  if (_toqueMuro) { const { k, side, P } = _toqueMuro, po = _pose[k]; const [u, v] = bracoPos(po.arms, side).mao, Hm = poseCartao(k, u, v), a = proj(Hm.x, Hm.y, Hm.z), b = proj(P.x, P.y, P.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    if (d > 0.025) res.caixas.push(`MÃO de ${k} longe do muro no toque (${(d * 100).toFixed(1)}% da largura)`); }
  // (Z · regras 37/95) PARES: as cabeças nunca se sobrepõem na projeção (nem a < 25% da largura uma da outra); quem está de olhos fechados não se inclina para o outro
  for (const [a, b] of _pares) { if (!cards[a].m.visible || !cards[b].m.visible) continue; const ca = cabecaTela(a), cb = cabecaTela(b);
    if (Math.abs(ca.x - cb.x) < ca.rx + cb.rx && Math.abs(ca.y - cb.y) < ca.ry + cb.ry) res.caixas.push(`CABEÇAS de ${a} e ${b} se sobrepõem na tela`);
    else if (Math.abs(ca.x - cb.x) / 2 < 0.25) res.caixas.push(`CABEÇAS de ${a} e ${b} a ${(Math.abs(ca.x - cb.x) / 2 * 100).toFixed(0)}% da largura (< 25%)`);
    for (const [p, o] of [[a, b], [b, a]]) { const po = _pose[p] || {}; if (!FECHA.includes(po.e)) continue; const lado = Math.sign(cabecaTela(o).x - cabecaTela(p).x); if ((po.lean || 0) * lado > 2) res.caixas.push(`${p} de olhos fechados se inclina para ${o}`); } }
  // (Y · regra 18) IMERSÃO: os olhos de quem é batizado ficam ≥ 8 cm acima da água em todo quadro, e a mão de quem batiza fica nas COSTAS dele (≤ 0,12 m)
  if (_agua && cards[_agua.k].m.visible) { const { k, y, quem, side, P, desde } = _agua, O = poseCartao(k, 300, 285);
    if (O.y < y + 0.08) res.caixas.push(`IMERSÃO: olhos de ${k} a ${((O.y - y) * 100).toFixed(0)} cm da água (< 8)`);
    if (quem && _t >= desde && _pose[quem]) { const [u, v] = bracoPos(_pose[quem].arms, side).mao, Hm = poseCartao(quem, u, v), a = proj(Hm.x, Hm.y, Hm.z), b = proj(P.x, P.y, P.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
      const fw = cam.getWorldDirection(new THREE.Vector3()), atrasDele = cards[quem].m.position.clone().sub(cam.position).dot(fw) > cards[k].m.position.clone().sub(cam.position).dot(fw) + 0.1,   // profundidade na direção da câmera
      dentroCorpo = (() => { const A = poseCartao(k, 165, 405), Bq = poseCartao(k, 435, 960), qa = proj(A.x, A.y, A.z), qb = proj(Bq.x, Bq.y, Bq.z); return a[0] > Math.min(qa[0], qb[0]) && a[0] < Math.max(qa[0], qb[0]); })();
      if (d > 0.025 && !(atrasDele && (dentroCorpo ? d < 0.08 : d < 0.05))) res.caixas.push(`IMERSÃO: a mão de ${quem} fora das costas de ${k} (${(d * 100).toFixed(1)}% da largura, na tela)`);   // [076 revisão] quem segura POR TRÁS: a mão pode ficar escondida atrás do corpo dele (até 8%)
      for (const vv of [400, 440]) { const Nk = poseCartao(k, 300, vv), n = proj(Nk.x, Nk.y, Nk.z), dn = Math.hypot(a[0] - n[0], (a[1] - n[1]) * H / W) / 2; if (dn < 0.06) { res.caixas.push(`IMERSÃO: a mão de ${quem} no QUEIXO/PESCOÇO de ${k} (${(dn * 100).toFixed(1)}% da largura)`); break; } } } }   // [076 revisão] mão longe do queixo e do pescoço
  // (Y2 · regras 2/18, verbo) o batismo ACONTECE: no intervalo do fundo (_agua.fundo) a descida está completa (≥ 0,8)
  if (_agua && _agua.fundo && _t >= _agua.fundo[0] && _t <= _agua.fundo[1] && _agua.desce < 0.8) res.caixas.push(`BATISMO sem a descida na água (${_agua.desce.toFixed(2)})`);
  // ——— [076 · revisão 1] regras novas da revisão ———
  // (A0) plano com gente no _foco e sem altura mínima declarada = AUDIT desligada = ERRO
  if (_foco.length && !_alt) res.caixas.push(`plano ${_cena} com _foco e _alt = 0 (a altura mínima não é conferida)`);
  // (E · fio de marionete) aresta vertical do cenário, ATRÁS da pessoa, passando a < 2% da largura do topo da cabeça = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || po.luz) continue; const T = topoCartao(k), qt = proj(T.x, T.y, T.z), dT = cam.position.distanceTo(T); if (qt[2] >= 1 || Math.abs(qt[0]) > 1 || Math.abs(qt[1]) > 1) continue;
    for (const [x, z, y0, y1] of ARESTAS) { const a = proj(x, y0, z), b = proj(x, y1, z); if (a[2] >= 1 || b[2] >= 1 || cam.position.distanceTo(V3(x, T.y, z)) < dT) continue;
      if (qt[1] < Math.min(a[1], b[1]) || qt[1] > Math.max(a[1], b[1])) continue; const u = (qt[1] - a[1]) / ((b[1] - a[1]) || 1e-6), xe = lerp(a[0], b[0], u);
      if (Math.abs(xe - qt[0]) >= 0.04) continue;
      const Pe = V3(x, lerp(y0, y1, u), z), dir = Pe.clone().sub(cam.position), de = dir.length(); _ray.set(cam.position, dir.normalize()); _ray.far = de - 0.08;   // a aresta precisa estar À VISTA (não escondida atrás de outra casa)
      if (_ray.intersectObjects(CASAS_M, false).length) continue;
      res.caixas.push(`ARESTA do cenário sobre a cabeça de ${k} (fio de marionete)`); break; } }
  // (F · regra 76) BOCA ou QUEIXO de quem está no _foco cobertos por outro cartão mais perto da câmera (cabeça ou corpo dele, na tela) = ERRO
  for (const k of _foco) { if (!cards[k].m.visible) continue; const dk = cam.position.distanceTo(cards[k].m.position);
    for (const dv of [70, 125]) { const Pm = rostoCartao(k, 0, dv), q = proj(Pm.x, Pm.y, Pm.z); let quem = null;
      for (const [o, oc] of vis) { if (o === k || (_pose[o] || {}).luz || cam.position.distanceTo(oc.m.position) > dk - 0.05) continue;
        const ch = cabecaTela(o); if (((q[0] - ch.x) / ch.rx) ** 2 + ((q[1] - ch.y) / ch.ry) ** 2 < 1) { quem = o; break; }
        const A = poseCartao(o, 165, 410), Bq = poseCartao(o, 435, 960), a = proj(A.x, A.y, A.z), b = proj(Bq.x, Bq.y, Bq.z);
        if (q[0] > Math.min(a[0], b[0]) && q[0] < Math.max(a[0], b[0]) && q[1] > Math.min(a[1], b[1]) && q[1] < Math.max(a[1], b[1])) { quem = o; break; } }
      if (quem) { res.caixas.push(`${dv < 100 ? 'BOCA' : 'QUEIXO'} de ${k} coberto por ${quem}`); break; } } }
  // (R · regra 91) pontos para medir a luz ATRÁS de quem recebe (a medida em pixels fica no window.AUDIT): no eixo da coluna, na altura do queixo, ao lado da cabeça
  res.luzPts = []; for (const b of _bencaos) if (b.C.o > 0.8 && b.C.corteY() < 0.5 && cards[b.quem].m.visible) { const Q = poseCartao(b.quem, 300, 70), q = proj(b.C.G.position.x, Q.y, b.C.G.position.z); res.luzPts.push({ k: b.quem, x: q[0], y: q[1] }); }
  for (const g of _glowMed) for (const [i, P] of [].concat(g.P).entries()) { const q = proj(P.x, P.y, P.z); res.luzPts.push({ k: g.k, x: q[0], y: q[1], grupo: g.k }); }   // vários pontos: vale o MAIOR   // [076 revisão · regra 42] brilhos (família, por dentro): ≥ +40 sobre o fundo
  // (C · regra 94) a linha do horizonte (NDC) para a medida do CHÃO MORTO
  { const f = cam.getWorldDirection(new THREE.Vector3()); f.y = 0; f.normalize(); res.horiz = proj(cam.position.x + f.x * 600, cam.position.y, cam.position.z + f.z * 600)[1]; }
  auditoria079(res, vis);
  res.caixas = [...new Set(res.caixas)];
  return res;
}

// a cabeça de k na tela (centro e meias-larguras em NDC)
function cabecaTela(k) { const m = cards[k].m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), F = rostoCartao(k), c = proj(F.x, F.y, F.z), e = proj(F.x + 0.28 * s * ax, F.y + 0.27 * s, F.z + 0.28 * s * az);
  return { x: c[0], y: c[1], rx: Math.abs(e[0] - c[0]), ry: Math.abs(e[1] - c[1]) }; }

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

const TESTE = new URLSearchParams(location.search).get('teste') || '';   // casos que PRECISAM falhar na AUDIT (?teste=…), ver testeQuebra() no fim
let _fome = [], _juntAnt = null, _meioAnt = null;
let _darAnt = null, _cotAnt = null;   // [066 revisão 3] lado do cotovelo de cada braço no quadro anterior   // [066 revisão 2] o objeto passado no quadro anterior (AUDIT de salto)

// ——— poses (de 073/075) ———
const devagarW = k => 0.5 + 4 * Math.pow(k - 0.5, 3);
const PEITO_I = { ...SOLTO_O, ...ikRamo(-1, 272, 458, -1) };   // [076 revisão] mais alta: ≥ 2/3 do cinto ao queixo                      // a mão ESQUERDA no peito, alta (v 505, sobre o manto de luz); entra por flexiona (regras 4/82)
const peito = k => flexiona(SOLTO_O, PEITO_I, k);
const PEITO_DR = { ...SOLTO_O, ...ikRamo(1, 328, 458, 1) };                         // a mão DIREITA no peito (espelho)
const peitoD = k => flexiona(SOLTO_O, PEITO_DR, k);
const CONCHA_J = { ...ikRamo(-1, 254, 500, -1), ...ikRamo(1, 346, 500, 1), concha: true };   // [revisão 2] as duas conchas lado a lado (cada uma do seu lado do meio)
const PERGUNTA = { ...ikRamo(-1, 228, 500, -1), ...ikRamo(1, 372, 500, 1), concha: true };   // [regra 85] concha: cada mão do SEU lado da linha do meio, palmas para cima
const angMix = (A, B, k) => { k = clamp(k); const a = _angPad(A), b = _angPad(B); return { armL: lerp(a.armL, b.armL, k), bendL: lerp(a.bendL, b.bendL, k), armR: lerp(a.armR, b.armR, k), bendR: lerp(a.bendR, b.bendR, k) }; };
const conchaRamo = { '-1': -1, '1': 1 };
const sobeCubo = k => 1 - Math.pow(1 - clamp(k), 3);
// [075 · regras 4/77/82/85] mão de A até a concha em linha reta, com o ramo FIXO da concha (cotovelo para baixo); k = tempo LINEAR, o ease-out fica aqui dentro
function conchaDe(A, k, Bc = PERGUNTA) { k = clamp(k); if (TESTE === 'quadril') return { ...angMix(A, Bc, sm(k)), concha: k > 0.5 }; if (k <= 0) return { ...A }; if (k >= 1) return { ...Bc };
  const kk = sobeCubo(k), o = { concha: kk > 0.5 }; for (const sd of [-1, 1]) { const a = bracoPos(_angPad(A), sd).mao, b = bracoPos(_angPad(Bc), sd).mao;
    Object.assign(o, ikRamo(sd, lerp(a[0], b[0], kk), lerp(a[1], b[1], kk), conchaRamo[sd])); } return o; }
const lin = (t, a, d = 0.36) => clamp((t - a) / d);
const TU_D = { ...SOLTO_O, ...ikFora(1, 492, 560), concha: 'd' };                 // [regras 58/75] fala para quem está à DIREITA: palma para cima, à altura do peito
const TU_E = { ...SOLTO_O, ...ikFora(-1, 80, 560), concha: 'e' };                 // ... para quem está à ESQUERDA
const ALEGRIA = { ...ikFora(-1, 112, 535), ...ikFora(1, 488, 535), palmas: true }; // "muito doido": as duas palmas abertas, à altura do peito, cotovelos baixos
const DAMBOS = { ...ikRamo(-1, 178, 556, -1), ...ikRamo(1, 422, 556, 1), concha: true }; // "isso não define": as duas palmas para cima, cada mão do seu lado, cotovelos para baixo
const BENCAO_E = { ...SOLTO_O, ...ikRamo(-1, 132, 452, -1), concha: 'e' };   // [revisão 2] na altura do OMBRO, cotovelo abaixo (regra 4)   // bênção: palma para cima, à altura do peito, cotovelo abaixo do ombro
const MAOS_PEITO = { ...ikRamo(-1, 238, 498, -1), ...ikRamo(1, 362, 498, 1) };   // [076 revisão] as duas mãos no peito (batismo), cada uma do seu lado
const ALEG = { ...ikRamo(-1, 218, 506, -1), ...ikRamo(1, 382, 506, 1), concha: true };   // [076 revisão] "muito doido": palmas para CIMA, braços para a frente e para baixo (jogando água)   // [regra 58] bênção com a palma PARA CIMA (a palma vertical lia como "oi")            // Paulo: a palma esquerda aberta (bênção), cotovelo baixo
// a CARTA nas duas mãos: aberta (cabos afastados) → fechada (cabos encostados), sempre cada mão do seu lado (regra 77)
const cartaPose = (ab, v = 490, du = 0) => { const w = lerp(18, 64, ab); return { ...ikRamo(-1, 300 - w + du, v, -1), ...ikRamo(1, 300 + w + du, v, 1) }; };   // [076 revisão] ab 0 = rolo fechado no meio do peito (cotovelos junto ao tronco); ab 1 = aberta para ler


// ——— [079] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
const DOR = ['choque', 'medo', 'angustia', 'chora', 'falaChoque', 'falaMedo', 'falaAngustia', 'falaChora', 'grita', 'sad', 'falaTriste', 'panico'];
const SORRI = ['alegre', 'happy', 'falaAlegre', 'serenoSorri', 'ri', 'ternura', 'corajoso'];
let _maoLuz = null, _maoAnt = null, _grupo = 0, _ergueEm = null, _cone = null;
const PLANO_DE = [];   // [regra 138] [objeto, [prefixos de plano]]: fora da lista = escondido; visível fora dela = ERRO
// retângulo (NDC) de um objeto na tela: null se está todo atrás da câmera
function rectTela(o) { const b = new THREE.Box3().setFromObject(o, true); if (b.isEmpty()) return null; let x0 = 9, x1 = -9, y0 = 9, y1 = -9, frente = 0;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { _v.set(x, y, z).applyMatrix4(cam.matrixWorldInverse); if (_v.z > -0.05) continue; frente++; const q = proj(x, y, z); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  if (!frente) return null; return { x0, x1, y0, y1, todo: frente === 8 }; }
// cortado pela borda: aparece no quadro e não cabe inteiro (com uma pontinha atrás da câmera, se aparece, também é corte)
const cortadoBorda = o => { const r = rectTela(o); if (!r) return false; const aparece = r.x1 > -1 && r.x0 < 1 && r.y1 > -1 && r.y0 < 1; if (!aparece) return false; return !r.todo || r.x0 < -1 || r.x1 > 1 || r.y0 < -1 || r.y1 > 1; };
const PECAS = () => [...SOLTOS, ...NUVENS];
function auditoria079(res, vis) {
  // (M · regras 28/31/50/83) a MÃO DE LUZ: só a ponta dos dedos no LÁBIO, por ≤ 0,6 s, encostando NA palavra; dentro do rosto só na faixa da boca;
  //   a origem (coluna de luz) no mesmo quadro; quem recebe sem cara de dor e sem sorriso durante o toque
  if (_maoLuz && _maoLuz.vis && cards[_maoLuz.k].m.visible) { const { k, lip, palavra } = _maoLuz, po = _pose[k] || {};
    const tip = _maoLuz.tip, a = proj(tip.x, tip.y, tip.z), b = proj(lip.x, lip.y, lip.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2, toca = d <= 0.025;
    if (Math.abs(_t - palavra) < 0.034 && !toca) res.caixas.push(`MÃO DE LUZ não encosta no lábio na palavra (${(d * 100).toFixed(1)}% da largura)`);
    const dF = cam.position.distanceTo(rostoCartao(k)), ey = 290 - 26 * (po.ergue || 0);
    for (const P of _maoLuz.pts) { if (cam.position.distanceTo(P) > dF) continue; const [u, v] = uvPose(k, P);   // [079 revisão 3] o RAIO de luz: nunca nos olhos, na testa nem na BOCHECHA (só a faixa do meio: boca e queixo)
      if (((u - 300) / 150) ** 2 + ((v - ey) / 145) ** 2 < 1 && (v < ey - 40 || [-1, 1].some(q => ((u - 300 - 40 * q) / 32) ** 2 + ((v - ey + 5) / 38) ** 2 < 1) || (Math.abs(u - 300) > 55 && v < ey + 130))) { res.caixas.push(`RAIO DE LUZ nos olhos, na testa ou na bochecha de ${k} (u ${u.toFixed(0)}, v ${v.toFixed(0)})`); break; } }   // [079 revisão 2] vinda de cima e do lado: pode passar pela bochecha, nunca pelos olhos nem pela testa
    const origem = CILS.some(C => C.G.visible && C.o > 0.3 && Math.abs(proj(C.G.position.x, cam.position.y, C.G.position.z)[0]) < 1);
    if (!origem) res.caixas.push('MÃO DE LUZ sem a origem (coluna de luz) no quadro');
    if (toca && DOR.includes(po.e)) res.caixas.push(`DOR: ${k} com '${po.e}' no toque da mão de luz`);
    if (toca && SORRI.includes(po.e)) res.caixas.push(`SORRISO no toque da mão de luz ('${po.e}': lê como pirulito/brincadeira, regra 83)`);
    const an = _maoAnt; if (an && Math.abs(_t - an.t) <= 0.001) res.caixas.push(...an.err);
    else { const err = [], n = toca ? (an && _t - an.t < 0.04 && _t > an.t ? an.n + 1 : 1) : 0; if (n / 30 > 0.5 + 1e-6) err.push(`MÃO DE LUZ encostada nos lábios por mais de 0,5 s (${(n / 30).toFixed(2)} s)`); res.caixas.push(...err); _maoAnt = { t: _t, n, err }; } }
  // (S · regras 68/26) peça solta do cenário (árvore, cidade, nuvem) cortada pela borda = ERRO (as não fixas saem do plano inteiro: soltosDoPlano)
  for (const o of PECAS()) if (visivel(o) && !o.userData.podeCortar && cortadoBorda(o)) { res.caixas.push(`CENÁRIO cortado pela borda (${o.userData.nome || (NUVENS.includes(o) ? 'nuvem' : 'peça')} ${NUVENS.includes(o) ? NUVENS.indexOf(o) : SOLTOS.indexOf(o)})`); break; }
  // (N · regra 121) mãos de vizinhos a menos de 8% da largura (com uma delas estendida) parecem "de mãos dadas"; quem cruza os braços fica fora só com OS SEUS braços:
  //   a mão estendida de um vizinho a menos de 8% do CORPO dele (peito e braços cruzados) continua ERRO
  { const ks = vis.map(([k]) => k).filter(k => _pose[k] && _pose[k].arms && !(_pose[k].luz)), est = h => Math.abs(h[0] - 300) > 150 || h[1] < 600;
    const ponto = (k, u, v) => { const P = poseCartao(k, u, v); return proj(P.x, P.y, P.z); }, dist = (a, b) => Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    for (const a of ks) for (const b of ks) { if (a === b) continue; const pa = _pose[a], pb = _pose[b]; if (pa.cruza) continue;
      for (const sa of [-1, 1]) { const A = bracoPos(pa.arms, sa).mao; if (!est(A)) continue; const qa = ponto(a, A[0], A[1]); if (Math.abs(qa[0]) > 1) continue;
        const alvos = pb.cruza ? [[300, 560], [372, 566], [226, 574], [300, 480]] : [-1, 1].map(sb => bracoPos(pb.arms, sb).mao);
        for (const [u, v] of alvos) { const dd = dist(qa, ponto(b, u, v)); if (dd < 0.08) { res.caixas.push(`MÃO de ${a} a ${(dd * 100).toFixed(1)}% da largura ${pb.cruza ? 'do corpo' : 'das mãos'} de ${b} (regra 121)`); break; } } } } }
  // (O · regra 105) cartão MEIO ESCONDIDO: mais de 30% da caixa (cabeça e tronco) coberta por cartões mais perto da câmera = ERRO
  if (!_close) for (const [k] of vis) { const caixa = (o, v1) => { const a = poseCartao(o, 165, 140), b = poseCartao(o, 435, v1), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return [Math.min(qa[0], qb[0]), Math.max(qa[0], qb[0]), Math.min(qa[1], qb[1]), Math.max(qa[1], qb[1])]; };
    const bk = caixa(k, 640), area = (bk[1] - bk[0]) * (bk[3] - bk[2]), dk = cam.position.distanceTo(cards[k].m.position); let cob = 0;
    for (const [o] of vis) { if (o === k || cam.position.distanceTo(cards[o].m.position) > dk - 0.1) continue; const bo = caixa(o, 960); cob += Math.max(0, Math.min(bk[1], bo[1]) - Math.max(bk[0], bo[0])) * Math.max(0, Math.min(bk[3], bo[3]) - Math.max(bk[2], bo[2])); }
    if (area > 0 && cob / area > 0.30) res.caixas.push(`${k} MEIO ESCONDIDO (${(cob / area * 100).toFixed(0)}% coberto, regra 105)`); }
  // (C · regra 122) adereço CARREGADO (cajado, bebê no colo) a ≥ 5% das bordas: |x| ≤ 0,9 e o alto do cajado ≤ 0,9
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue;
    if (po.cajado) { const hl = po.cruza ? [372, 566] : bracoPos(po.arms, -1).mao; /* braços cruzados: o cajado fica na mão cruzada (toon2) */ for (const [u, v] of [[hl[0] - 4, hl[1] - 360], [hl[0] + 4, 965]]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (Math.abs(q[0]) > 0.9 || q[1] > 0.9) { res.caixas.push(`CAJADO de ${k} a menos de 5% da borda (x ${q[0].toFixed(2)}, y ${q[1].toFixed(2)})`); break; } } }
    if (po.bebe) { const Q = poseCartao(k, 218, 566), q = proj(Q.x, Q.y, Q.z); if (Math.abs(q[0]) > 0.9 || Math.abs(q[1]) > 0.9) res.caixas.push(`BEBÊ no colo de ${k} a menos de 5% da borda`); } }
  // (E · "não temas": ele ergue o rosto) depois de 'desde', ergue ≥ 0,6 com as pupilas no CENTRO (cima < 0,3: sem "revirar os olhos", regra 71)
  if (_ergueEm && _t >= _ergueEm.desde && cards[_ergueEm.k].m.visible) { const po = _pose[_ergueEm.k] || {}; if ((po.ergue || 0) < 0.6) res.caixas.push(`ERGUE O ROSTO fraco: ${_ergueEm.k} (ergue ${(po.ergue || 0).toFixed(2)} < 0,6)`); if ((po.cima || 0) > 0.3) res.caixas.push(`${_ergueEm.k} REVIRA os olhos (cima ${po.cima.toFixed(2)}): erga a cabeça com as pupilas no centro`); }
  // (G · regra 113) palavra de GRUPO ("geral") num plano com menos de 6 pessoas além do protagonista = ERRO
  if (_grupo && vis.length - 1 < _grupo) res.caixas.push(`GRUPO na frase com só ${vis.length - 1} pessoas (< ${_grupo})`);
  // (P · regra 138) peça presa a um plano visível FORA da sua lista de planos = ERRO; objeto sem apoio (ramo sem a árvore, panela fora do pivô na pedra) = ERRO
  for (const [o, l] of PLANO_DE) if (visivel(o) && !l.some(p => _cena.startsWith(p))) res.caixas.push(`${o.userData.nome || 'peça'} visível fora dos seus planos (${l.join(', ')})`);
  if (visivel(RAMO) && RAMO.parent !== AMEND_G) res.caixas.push('RAMO sem apoio (não está preso à amendoeira)');
  if (visivel(PANELA) && PANELA.position.distanceTo(PANELA.userData.apoio) > 0.03) res.caixas.push('PANELA sem apoio (o pivô não está na pedra)');
  // (K · regras 128/139) close (altura mínima ≥ 40%): coluna de luz cujo eixo passa dentro da largura da cabeça = ANTENA; peça do horizonte (cidade, árvore, nuvem)
  //   com o topo a menos de 3% da altura do topo da cabeça, na largura dela = COROA
  if (_alt >= 0.4) for (const k of _foco) { if (!cards[k].m.visible) continue; const ch = cabecaTela(k), T = topoCartao(k), yT = proj(T.x, T.y, T.z)[1], Pm = cards[k].m.position, pesFora = proj(Pm.x, Pm.y, Pm.z)[1] < -1;
    if (pesFora) for (const C of CILS) { if (!C.G.visible || C.o < 0.05) continue; const ax = proj(C.G.position.x, T.y, C.G.position.z)[0]; if (Math.abs(ax - ch.x) < ch.rx) { res.caixas.push(`COLUNA no close passa pela cabeça de ${k} (antena, regra 128)`); break; } }
    for (const o of [...PECAS(), ...NACOES]) { if (!visivel(o)) continue; const r = rectTela(o); if (!r) continue; if (r.x1 > ch.x - ch.rx && r.x0 < ch.x + ch.rx && Math.abs(r.y1 - yT) < 0.06) { res.caixas.push(`${o.userData.nome || 'peça'} do horizonte encosta no topo da cabeça de ${k} (coroa, regra 139)`); break; } } }
  // (L · regra 80) ninguém além de quem recebe dentro do CONE da luz (rosto na faixa da coluna, na tela)
  for (const b of _bencaos) { const C = b.C; if (!C.G.visible || C.o < 0.3) continue; for (const [k] of vis) { if (k === b.quem) continue; const F = rostoCartao(k), q = proj(F.x, F.y, F.z), ax = proj(C.G.position.x, F.y, C.G.position.z)[0];
    const rx = C.r / cam.position.distanceTo(V3(C.G.position.x, F.y, C.G.position.z)) / Math.tan(cam.fov * Math.PI / 360) / (W / H), ch = cabecaTela(k);
    if (Math.abs(q[0] - ax) < rx + ch.rx * 0.6 && cam.position.distanceTo(F) > cam.position.distanceTo(V3(C.G.position.x, F.y, C.G.position.z)) - 0.2) res.caixas.push(`rosto de ${k} dentro do cone de luz de ${b.quem}`); } }

}

// ——— ambientes · [regra 111] TABELA DE LUMINÂNCIA por ambiente (brilho médio do quadro medido no render; cortes ≤ 30) ———
//   anatote ~150 · campo ~150 · tensa (Jerusalém/panela) ~140 · lembranca (dourada) ~140 · tarde (fim) ~130 · idolo ~150  (valores medidos: ver LUM_MEDIDA no fim)
Object.assign(AMB, {
  anatote: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#7a6a50', hi: 1.8, kc: '#fff0d8', ki: 1.5, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  campo: { top: '#4a8ee0', hor: '#c8e4fa', hs: '#fff6e6', hg: '#7a6a50', hi: 1.65, kc: '#fff0d0', ki: 1.38, luz: '#fff8ee', fog: '#eee0c4', nuv: '#ffffff' },
  tensa: { top: '#3f6cc4', hor: '#c6dcf0', hs: '#ffe8d0', hg: '#6a5a50', hi: 2.0, kc: '#ffd8a8', ki: 1.65, luz: '#fff0e0', fog: '#dcc0a0', nuv: '#f4dcc4' },
  lembranca: { top: '#7a70cc', hor: '#fcd08a', hs: '#fff4dc', hg: '#a8886a', hi: 2.6, kc: '#ffe0b0', ki: 1.9, luz: '#ffe6bc', fog: '#c89060', nuv: '#e0a080' },
  ouro: { top: '#6a74d0', hor: '#fff0a8', hs: '#fff0d8', hg: '#6a5a48', hi: 1.8, kc: '#ffe0b0', ki: 1.5, luz: '#fff4e4', fog: '#e8cfa8', nuv: '#fff0d8' },   // parada intermediária das rampas (regra 23: azul → creme-dourado → laranja)
  tensaEsc: { top: '#34589e', hor: '#b4cce6', hs: '#ffe0c4', hg: '#5a4a46', hi: 2.1, kc: '#ffc898', ki: 1.75, luz: '#fff0e0', fog: '#c8b098', nuv: '#e8d0bc' },   // a mesma cor da 'tensa', mais escura (a queda), sem passar pelo cinza
  campoTarde: { top: '#4a8ee0', hor: '#c8e4fa', hs: '#ffe2c0', hg: '#6a5444', hi: 1.75, kc: '#ffc080', ki: 1.5, luz: '#fff0dc', fog: '#e8c8a0', nuv: '#ffe8d0' },   // o dia passa pela LUZ (quente e baixa); o céu não muda de cor (regra 23)
  tarde: { top: '#3a5aa0', hor: '#f4b070', hs: '#ffd8b0', hg: '#5a4a40', hi: 2.45, kc: '#ffb070', ki: 2.0, luz: '#fff0e0', fog: '#d89a70', nuv: '#ffc898' },
});
// [regras 66/122] palavras-chave (com as que QUALIFICAM: "pesadas", "bem direta", "com força", "sem filtro", "não arregue"): nenhuma piscada a ±0,3 s
const KEYS = [1.12, 1.92, 3.36, 5.68, 6.92, 8.04, 9.20, 10.28, 12.84, 13.56, 15.04, 16.96, 18.08, 19.52, 20.60, 22.96, 24.32, 24.88, 25.20, 26.16, 28.32, 28.60, 29.33, 30.28, 31.40,
  33.16, 34.08, 36.48, 36.88, 37.28, 39.96, 41.36, 42.84, 43.68, 44.53, 45.36, 47.08, 47.76, 49.60, 51.04, 51.44, 53.76, 54.52, 56.76, 57.04, 57.76, 58.48, 59.36, 60.56,
  62.52, 62.72, 64.72, 66.08, 66.72, 68.68, 69.76, 71.40, 73.88, 74.48, 75.40, 76.04, 76.96, 77.20, 78.52, 79.68, 80.16, 80.75, 81.64, 82.56, 83.04, 85.52, 86.32, 87.28, 89.20, 89.68];
const pertoChave = t => KEYS.some(k => Math.abs(t - k) <= 0.32);
// quem a frase cita entra no _foco (regra 52)
const CITA = [
  [1.12, 4.30, ['jeremias']],                    // "Jeremias era de Anatote"
  [2.88, 4.30, ['pai']],                         // "família de sacerdote"
  [9.20, 10.08, ['josias']],                     // "desde Josias"
  [22.32, 27.16, ['jeremias']],                  // "Jeremias trava e solta"
  [36.39, 38.20, ['jeremias']],                  // "a mão toca a boca dele"
  [41.12, 43.60, ['jeremias']],                  // "ele recebe uma missão"
  [50.64, 52.15, ['jeremias']],                  // "ele vê um ramo"
  [78.08, 82.30, ['jeremias']],                  // "vão brigar com ele"
  [79.68, 81.55, ['rei']], [80.16, 81.55, ['lider']], [80.75, 81.55, ['sacerdote']],   // "reis, líderes, sacerdotes"
];
const VESTIDO = {};   // (ninguém é revestido nesta história; o bloco da AUDIT fica)
const SEED = { jeremias: 1, pai: 3, mae: 5, josias: 7, rei: 9, lider: 11, sacerdote: 13, povo1: 15, povo2: 17, povo3: 19, povo4: 21 };
const vesteDe = () => 0;
const ambiente3 = (a, m, b, k) => k < 0.5 ? ambiente(a, m, k * 2) : ambiente(m, b, k * 2 - 1);
const TETO_VISTO = () => _fora;
// SOLTO → B com o ramo FIXO de B (cotovelo para baixo) e ease-out cúbico (regras 4/48/82); copia os sinais de B (palmas/concha) depois da metade
function vaiPara(A, Bp, k) { k = clamp(k); if (k <= 0) return { ...A }; if (k >= 1) return { ...Bp }; const kk = sobeCubo(k), o = {};
  for (const sd of [-1, 1]) { const a = bracoPos(_angPad(A), sd).mao, b = bracoPos(_angPad(Bp), sd).mao; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { Object.assign(o, sd < 0 ? { armL: _angPad(A).armL, bendL: _angPad(A).bendL } : { armR: _angPad(A).armR, bendR: _angPad(A).bendR }); continue; }
    Object.assign(o, ikRamo(sd, lerp(a[0], b[0], kk), lerp(a[1], b[1], kk), ramoDe(_angPad(Bp), sd))); }
  const P = kk > 0.5 ? Bp : A; for (const f of ['palmas', 'concha']) if (P[f]) o[f] = P[f]; return o; }
let _close = false, _glowMed = [], _brAnt = null, _vestes = {}, _bencaos = [], _pares = [], _orbe = null, _toqueMuro = null, _agua = null, _vesAnt = null, _quadAnt = null;
let _aponta = null, _partida = null, _inteiros = [], _fora = false, _tenazSo = false;

// ——— [079] poses e utilidades desta história ———
const CIL_V = mkCil(0.12, 14, '#ffc860', '#fff2c8');   // a coluna "presença" ao lado (de onde sai o raio da mão de luz)
const CIL_L = [mkCil(0.34, 14, '#ffc048', '#fff0c0'), mkCil(0.34, 14, '#ffc048', '#fff0c0')];   // [regra 128] coluna LARGA (mais larga que os ombros) só nos planos abertos, com a poça à vista
let _cl = 0;
function presenca(x, z, o) { CIL_V.G.position.set(x, 7, z); CIL_V.set(o); CIL_V.setCorte(-99); CILS.push(CIL_V); POCA_V.visible = o > 0.01; POCA_V.position.set(x, 0.036, z); POCA_V.scale.set(0.9, 0.7, 1); POCA_V.material.opacity = 0.6 * o; }
// a luz que DESCE sobre k, larga, 0,6 m atrás do cartão; a frente vem de fora do quadro e chega ao ombro em tChega; poça nos pés
function luzLarga(k, tChega, t, o = 1, dur = 0.55) {
  const C = CIL_L[_cl++], poca = POCAS[5 + (_cl - 1) % 2]; if (!C) return;
  const m = cards[k].m, P = atras(m.position.clone(), 0.6), ombro = poseCartao(k, 300, 455).y, Y0 = ombro + 3.6;
  const yf = t < tChega ? lerp(Y0, ombro, sm((t - (tChega - dur)) / dur)) : lerp(ombro, -0.3, clamp((t - tChega) / 0.3));
  C.G.position.set(P.x, 7.03, P.z); C.set(o * (t > tChega - dur - 0.05 ? 1 : 0)); C.setCorte(yf); CILS.push(C);
  const pk = clamp((0.4 - yf) / 0.4) * o; poca.visible = pk > 0.01; poca.position.set(m.position.x, 0.03, m.position.z - 0.25); poca.scale.set(1.0, 0.8, 1); poca.material.opacity = 0.7 * pk;
  _bencaos.push({ quem: k, C, outro: null }); }
// [regra 128] CONTRALUZ nos closes: brilho largo ATRÁS dos ombros (mais largo que eles), que nunca passa do topo da cabeça
function contraluz(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 560), 0.25), m = glowT('q', P.x, P.y, P.z, 2.3, 0.85 * o, 1.45); if (m) m.userData.dono = k;
  if (o > 0.95) _glowMed.push({ k: k + ' (contraluz)', P: [poseCartao(k, 105, 470), poseCartao(k, 495, 470)] }); }
// peças soltas do cenário: quem fica cortado pela borda em algum quadro do plano sai do plano INTEIRO (regras 26/68)
function soltosDoPlano(a, b, cf) { const fora = new Set(); for (let i = 0; i <= 6; i++) { cf(lerp(a + 1e-3, b - 1e-3, i / 6)); for (const o of PECAS()) if (!o.userData.fixo && !o.userData.podeCortar && cortadoBorda(o)) fora.add(o); } for (const o of fora) o.visible = false; }
// [regra 132] base com os cotovelos BAIXOS e junto ao corpo: de dois ramos do ik, o de cotovelo mais baixo
const ikBaixo = (sd, u, v) => { const r = [1, -1].map(q => ikRamo(sd, u, v, q)); const c = r.map(x => bracoPos({ ...SOLTO, ...x }, sd).cot[1]); return c[0] >= c[1] ? r[0] : r[1]; };
const PEITO_JR = { ...SOLTO_O, ...ikRamo(1, 328, 458, 1) };                 // a mão direita no peito, alta (regra 82)
const ABRE_J = { ...ikBaixo(-1, 234, 497), ...ikBaixo(1, 366, 497), concha: true };   // [079 revisão · item 4] mãos ABERTAS à frente do peito (v 505), palmas para cima, cotovelos baixos
const CONCHA2 = { ...ikBaixo(-1, 238, 505), ...ikBaixo(1, 362, 505), concha: true };   // a concha com os cotovelos baixos (sem "ombros em T")
const PEITO_ABRE = { ...SOLTO_O, ...ikBaixo(-1, 205, 515), ...ikRamo(1, 328, 458, 1), concha: 'e' };   // "sou só uma criança": a direita no peito, a esquerda aberta
const TU_D2 = { ...SOLTO_O, ...ikBaixo(1, 488, 545), concha: 'd' };   // [regra 132] palma estendida com o cotovelo BAIXO (nunca o ombro em T)
const TU_DJ = { armL: CONCHA2.armL, bendL: CONCHA2.bendL, ...ikBaixo(1, 488, 545), concha: 'd' };   // a palma direita estendida (a palavra) e a esquerda aberta à frente do peito
const RAMO_P = { ...SOLTO_O, ...ikBaixo(1, 482, 522), concha: 'd' };        // a palma para cima, estendida para o alto à direita (o ramo)
const MAOS_PEITO2 = { ...ikRamo(-1, 230, 500, -1), ...ikRamo(1, 370, 500, 1) };
const APONTA_DD = { ...SOLTO_O, ...ikFora(1, 470, 545), dedo: true };      // aponta para a DIREITA da tela (mão direita), à altura do peito
const APONTA_BAIXO_D = { ...SOLTO_O, ...ikBaixo(1, 470, 585), dedo: true };   // aponta para Jeremias, que está mais perto e mais baixo na tela
const APONTA_BAIXO_E = { ...SOLTO_O, ...ikBaixo(-1, 130, 585), dedoE: true };
const APONTA_EE = { ...SOLTO_O, ...ikFora(-1, 130, 545), dedoE: true };    // aponta para a ESQUERDA da tela (mão esquerda)
const BEBE_COLO = { armL: 0.6, bendL: -1.9, armR: 0.6, bendR: -1.9 };
// [075/077/081] SOLTO → gesto pelo caminho por DENTRO (cotovelo colado, a mão sobe rente ao corpo) e a concha por dentro
const angDe = (sd, a1, f) => sd < 0 ? { armL: -a1, bendL: a1 - f } : { armR: a1, bendR: f - a1 };
function conchaIn(A, k, Bp = CONCHA2) { k = clamp(k); if (TESTE === 'quadril') return { ...angMix(A, Bp, sm(k)), concha: k > 0.5 }; if (k <= 0) return { ...A }; if (k >= 1) return { ...Bp };
  const kk = sm(k), o = Bp.concha ? { concha: kk > 0.6 } : {}, pa = _angPad(A), pb = _angPad(Bp);
  for (const sd of [-1, 1]) { const ba = bracoPos(pa, sd), B = bracoPos(pb, sd).mao;
    if (ba.mao[1] < 640) { Object.assign(o, ikRamo(sd, lerp(ba.mao[0], B[0], kk), lerp(ba.mao[1], B[1], kk), ramoDe(pb, sd))); continue; }
    const E = ba.cot, a1 = Math.atan2(E[0] - OMBRO[sd], E[1] - 455), f0 = Math.atan2(ba.mao[0] - E[0], ba.mao[1] - E[1]), f1 = -sd * Math.acos(clamp((578 - E[1]) / 120, -1, 1));
    if (kk < 0.6) { Object.assign(o, angDe(sd, a1, lerp(f0, f1, kk / 0.6))); continue; }
    const P1 = { ...SOLTO_O, ...angDe(sd, a1, f1) }, H1 = bracoPos(P1, sd).mao, q = (kk - 0.6) / 0.4;
    Object.assign(o, ikRamo(sd, lerp(H1[0], B[0], q), lerp(H1[1], B[1], q), ramoDe(P1, sd))); }
  return o; }
function gesto(Bp, k) { k = clamp(k); const o = { ...SOLTO_O }, pb = _angPad(Bp);   // [079 revisão 2] cada mão sobe pelo SEU lado (nunca passa da linha do meio) e termina EXATAMENTE na pose de destino
  for (const sd of [-1, 1]) { const ba = bracoPos(SOLTO_O, sd), Bh = bracoPos(pb, sd).mao, n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'];
    if (Math.hypot(Bh[0] - ba.mao[0], Bh[1] - ba.mao[1]) < 2) continue;
    if (sd * (Bh[0] - 300) > 120) { const m = angMix(SOLTO_O, Bp, sm(k)); o[n[0]] = m[n[0]]; o[n[1]] = m[n[1]]; continue; }   // destino para FORA: o braço abre direto (cotovelo baixo)
    const E = ba.cot, a1 = Math.atan2(E[0] - OMBRO[sd], E[1] - 455), f0 = Math.atan2(ba.mao[0] - E[0], ba.mao[1] - E[1]);
    const qx = sd < 0 ? Math.min(285, E[0] + 112) : Math.max(315, E[0] - 112), qy = E[1] - Math.sqrt(Math.max(0, 14400 - (qx - E[0]) ** 2)), f1 = Math.atan2(qx - E[0], qy - E[1]);
    const P1 = { ...SOLTO_O, ...angDe(sd, a1, f1) }, q1 = 0.45;
    if (k < q1) Object.assign(o, angDe(sd, a1, lerp(f0, f1, sobeCubo(k / q1))));
    else { const q = sm((k - q1) / (1 - q1)), H1 = bracoPos(P1, sd).mao, r1 = ramoDe(P1, sd);
      if (r1 === ramoDe(pb, sd)) Object.assign(o, ikRamo(sd, lerp(H1[0], Bh[0], q), lerp(H1[1], Bh[1], q), r1));   // mesmo ramo: a mão vai em LINHA RETA do seu lado
      else { const m = angMix(P1, Bp, q); o[n[0]] = m[n[0]]; o[n[1]] = m[n[1]]; } } }
  if (k > 0.5) for (const f of ['concha', 'palmas', 'dedo', 'dedoE']) if (Bp[f]) o[f] = Bp[f];
  return o; }
// as duas mãos sobem uma DEPOIS da outra (defasagem): nunca as duas no meio ao mesmo tempo (regra 77) e sempre pelo caminho por dentro (regras 4/82)
const gesto2 = (Bp, k) => { const a = gesto(Bp, k * 1.35), b = gesto(Bp, (k - 0.26) * 1.35); return { ...a, armR: b.armR, bendR: b.bendR, ...(k > 0.6 ? Object.fromEntries(['concha', 'palmas'].filter(f => Bp[f]).map(f => [f, Bp[f]])) : {}) }; };
const soBraco = (P, sd) => sd < 0 ? { armL: P.armL, bendL: P.bendL } : { armR: P.armR, bendR: P.bendR };
// [079 revisão 3] o TOQUE nos lábios sem mão: um RAIO fino de luz desce da coluna, faz a curva por baixo do queixo e encosta a PONTA redonda no lábio de cima;
//   um brilho suave se abre no ponto de contato e depois se apaga. O raio nunca passa pelos olhos nem pela bochecha (AUDIT)
const RT = { core: new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: '#fffbea', fog: false })), halo: new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: '#ffd468', transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })),
  ponta: new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false })) };
for (const m of Object.values(RT)) { m.visible = false; m.renderOrder = 7; scene.add(m); }
function raioToque(curva0, u0, u1, r) { const pts = []; for (let i = 0; i <= 30; i++) pts.push(curva0.getPointAt(lerp(u0, u1, i / 30))); const cv = new THREE.CatmullRomCurve3(pts);
  for (const [m, rr] of [[RT.core, r], [RT.halo, r * 2.6]]) { m.geometry.dispose(); m.geometry = new THREE.TubeGeometry(cv, 40, rr, 10, false); m.visible = true; }
  RT.ponta.visible = true; RT.ponta.position.copy(pts[pts.length - 1]); RT.ponta.scale.setScalar(r * 1.35); return pts; }
// o ponto do LÁBIO de Jeremias onde a ponta do indicador de luz encosta (lábio de baixo, no meio), à frente do cartão
const LIP_UV = () => TESTE === 'maoTesta' ? [345, 285] : [302, 346];
const labioJ = () => frente(poseCartao('jeremias', ...LIP_UV()), 0.06);
PLANO_DE.push([RAMO, ['14', '15']], ...NACOES.map(c => [c, ['06b']]));

function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  POEIRA.forEach(m => m.visible = false); LUA.visible = false; DISCOS.forEach(m => m.visible = false); _di = 0; RAIOS.forEach(m => m.visible = false); _ri = 0;
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  PECAS().forEach(n => n.visible = true); NACOES.forEach(n => n.visible = true); RAMO.visible = true; _fora = true; _inteiros = []; _aberto = false;
  _vestes = {}; _bencaos = []; _pares = []; _glowMed = []; vinheta(false); _close = false; _orbe = null; _toqueMuro = null; _agua = null;
  _maoLuz = null; _grupo = 0; _ergueEm = null; MAO.visible = false; RT.core.visible = RT.halo.visible = RT.ponta.visible = false;
  CILS = []; _ci = 0; _cl = 0; CIL_POOL.forEach(C => { C.set(0); C.setCorte(-99); }); CIL_L.forEach(C => { C.set(0); C.setCorte(-99); }); CIL_G.set(0); CIL_G.setCorte(-99); CIL_V.set(0); POCAS.forEach(p => p.visible = false); POCA_V.visible = false;
  ORBE.visible = false; ORBE.position.set(0, -50, 0); ORBE.scale.setScalar(1);
  // estado inicial das peças animadas
  QUEDA.forEach(b => { b.position.set(b.userData.x0, b.userData.y0, 0); b.rotation.set(0, 0, 0); });
  TENDAS.forEach(g => { g.visible = false; g.scale.setScalar(1); }); TRONOS.forEach(g => { g.visible = false; g.scale.setScalar(1); });
  ESPINHO.position.y = 0; ESPINHO.rotation.set(0, 0, 0); PILAR.rotation.set(0, 0, 0);
  ADOBE.forEach(b => { b.visible = true; b.position.set(b.userData.x0, b.userData.y0, b.userData.z0); b.rotation.set(0, 0, 0); b.scale.set(1, 1, 1); });
  NOVO.forEach(b => { b.position.y = b.userData.y0 - 1.5; }); MUDA.scale.set(0.12, 0.1, 0.12);
  PANELA.rotation.set(0, 0, 0); VAPOR.forEach(m => m.visible = false);
  ramoAbre(t >= 55.0 ? 1 : 0); AMEND_G.userData.fixo = RAMO.userData.fixo = false; AMEND_G.userData.podeCortar = false; NACOES.forEach(c => c.userData.fixo = false);
  let L;
  const P_ = (k, x, z, p = {}, luzc = L, y = 0) => { pessoa(k, x, z, { e: 'calmo', blink: B(t, SEED[k]), look: 0, ...SOLTO_O, ...p }, luzc, y); Object.assign(_pose[k], { cajado: !!p.cajado, bebe: !!p.bebe, cruza: !!p.cruza, ergue: p.ergue || 0 }); if (p.bebe) _pose[k].segura = true; };
  let cf = null;
  const plano = (a, b, f) => { cf = f; soltosDoPlano(a, b, f); f(t); };
  const J = 'jeremias', JF = [CP + 0.9, -0.3];   // onde Jeremias fica no campo (perto da amendoeira)

  if (t < 4.30) {
    // ——— 01 · "tipo assim: Jeremias era de Anatote, família de sacerdote": a aldeia; a câmera chega em Jeremias (jovem) ao lado do PAI, sacerdote de linho branco e turbante ———
    _cena = '01 anatote'; _foco = ['jeremias', 'pai']; _alt = 0.25; _fora = false;   // (o alto do quadro é a fachada das casas, não céu)
    L = ambiente(AMB.anatote);
    const al0 = [AN, 1.1, 0], al1 = [AN, 1.12, 0];
    plano(0, 4.30, tt => camMove(tt, 0, 4.30, pos(al0, 4, 9.6, 1.0), pos(al1, 9, 5.8, 0.3), al0, al1, 36));
    P_(J, AN - 0.48, 0.2, { e: 'alegre', look: lerp(0, 0.45, ease(t, 2.6, 3.0)) });
    P_('pai', AN + 0.5, 0, { e: 'calmo', look: lerp(0, -0.5, ease(t, 2.6, 3.0)), ...vaiPara(SOLTO_O, TU_E, lin(t, 3.0, 0.45)) });
  } else if (t < 8.80) {
    // ——— 02 · "e do nada começa a RECEBER umas palavras PESADAS numa época tensa": no campo (corpo inteiro), a coluna LARGA desce de fora do quadro e CHEGA ao ombro na palavra ———
    _cena = '02 recebe'; _foco = [J]; _alt = 0.25;
    L = ambiente(AMB.campo);
    const al = [CP, 1.1, 0];
    plano(4.30, 8.80, tt => camMove(tt, 4.30, 8.80, pos(al, -14, 5.6, 0.4), pos(al, -10, 5.0, 0.35), al, al, 36));
    const pe = ease(t, 6.6, 7.3);
    P_(J, CP, 0, { e: t < 6.55 ? 'perplexo' : 'angustia', ergue: lerp(ease(t, 4.9, 5.5) * 0.35, 0, pe), lean: 5 * pe });
    luzLarga(J, 5.68, t);
  } else if (t < 10.08) {
    // ——— 03a · "desde Josias": o rei Josias diante do portão, as mãos abertas à frente do peito (cotovelos baixos), pelo caminho por dentro ———
    _cena = '03a josias'; _foco = ['josias']; _alt = 0.25;
    L = ambiente(AMB.tensa);
    const al = [JR, 1.7, -3.4];
    plano(8.80, 10.08, tt => camMove(tt, 8.80, 10.08, pos(al, 0, 7.6, 0.4), pos(al, 0, 7.0, 0.4), al, al, 36));
    P_('josias', JR, -3.2, { e: 'alegre', ...gesto2(ABRE_J, lin(t, 8.95, 0.6)) });
  } else if (t < 11.40) {
    // ——— 03b · "até a QUEDA de Jerusalém": a torre da muralha perde o alto, bloco por bloco (ninguém perto); a luz escurece um pouco na mesma cor ———
    _cena = '03b queda'; L = ambiente(AMB.tensa, AMB.tensaEsc, ease(t, 10.1, 11.4));
    const al = [JR + 12.2, 4.6, -6.9];
    plano(10.08, 11.40, tt => camAt(pos(al, -16, 21, 0.4), al, 36));
    QUEDA.forEach((b, n) => { const u = b.userData, ts = 10.30 + u.ord * 0.32, dt = t - ts; if (dt <= 0) return; const lx = u.x0 + (u.x0 >= 0 ? 1 : -1) * (0.8 + u.ord), lz = 1.6 + u.ord * 1.2;
      const T = Math.sqrt(2 * (u.y0 - 0.48) / 9.8), k = clamp(dt / T); b.position.set(lerp(u.x0, lx, k), lerp(u.y0, 0.48, k * k), lerp(0, lz, k)); b.rotation.set(k * 0.9 * (n % 2 ? 1 : -1), 0, k * 0.7);
      if (dt > T && dt < T + 0.7) { const m = POEIRA[n % POEIRA.length]; m.visible = true; const wp = TORRE_Q.localToWorld(b.position.clone()); m.position.set(wp.x + 0.3 * Math.sin(n), 0.3 + (dt - T) * 0.8, wp.z + 0.4); m.scale.setScalar(2.2 * (1 - (dt - T) / 0.7)); } });
    const cen = () => { const c = V3(); QUEDA.forEach(b => c.add(TORRE_Q.localToWorld(b.position.clone()))); return c.multiplyScalar(1 / QUEDA.length); };
    _transf = { nome: 'torre da muralha', objs: QUEDA, P0: TORRE_Q.localToWorld(V3(0, 7.47, 0)), P: cen(), naPalavra: t >= 10.28 && t < 10.6, fim: t > 11.25 };
  } else if (t < 14.50) {
    // ——— 04 · "como se a vida inteira fosse marcada por esse chamado": ele atravessa o campo (câmera FIXA, ≥ 1/3 da largura) e a luz do dia esquenta;
    //      em "chamado" ele para e a coluna larga desce sobre ele (plano aberto, poça à vista) ———
    _cena = '04 vida inteira'; _foco = [J]; _alt = 0.25;
    L = ambiente(AMB.campo, AMB.campoTarde, ease(t, 11.5, 14.4));
    const al = [CP - 0.05, 1.0, 0];
    plano(11.40, 14.50, tt => camAt(pos(al, 0, 10.0, 0.6), al, 36));
    const k = clamp((t - 11.40) / 1.95), x = lerp(CP - 0.9, CP + 0.78, k), anda = t < 13.35;
    P_(J, x, 0, { e: 'calmo', ...(anda ? passo(t) : {}), look: 0.25, ergue: 0.4 * ease(t, 13.5, 13.95) });
    luzLarga(J, 13.56, t);
    _partida = { [J]: proj(x, 1, 0)[0] };
  } else if (t < 16.05) {
    // ——— 05 · "aí vem a voz dizendo": a contraluz se acende atrás dos ombros; ele ergue o rosto (pupilas no centro) ———
    _cena = '05 voz'; _foco = [J]; _alt = 0.40;
    L = ambiente(AMB.campo);
    const al = [JF[0], 1.3, JF[1]];
    plano(14.50, 16.05, tt => camMove(tt, 14.50, 16.05, pos(al, 12, 3.7, 0.25), pos(al, 12, 3.3, 0.25), al, al, 36));
    P_(J, ...JF, { e: 'perplexo', ergue: 0.7 * ease(t, 14.75, 15.35) });
    contraluz(J, ease(t, 14.75, 15.1));
  } else if (t < 19.45) {
    // ——— 06a · "antes de você existir, eu já te CONHECIA": LEMBRANÇA dourada (moldura, regra 59): a mãe com o BEBÊ já nascido nos panos;
    //      um RAIO de luz vem do alto, em diagonal, e envolve o BEBÊ (o eixo e o brilho no bebê, nunca na cabeça da mãe: regra 129) ———
    _cena = '06a lembranca'; _foco = ['mae']; _alt = 0.25;
    L = ambiente(AMB.lembranca); vinheta(true);
    const al = [LM - 0.2, 1.08, 0];
    plano(16.05, 19.45, tt => camMove(tt, 16.05, 19.45, pos(al, -8, 4.7, 0.45), pos(al, -6, 4.1, 0.4), al, al, 36));
    P_('mae', LM - 0.2, 0, { e: 'ternura', cabeca: -8, bebe: 'colo', ...BEBE_COLO });
    const Pb = poseCartao('mae', 218, 566); _carinho.push({ k: 'mae', alvo: Pb, bebe: true });
    const gk = ease(t, 17.7, 18.3), up = V3(0, 1, 0).applyQuaternion(cam.quaternion), Bb = frente(Pb, 0.04);
    if (gk > 0) { const A = Bb.clone().addScaledVector(camR(), -1.3).addScaledVector(up, 2.4); raio(A, Bb, 0.26, 0.95 * gk);
      const P = atras(Pb, 0.1), m = glowT('q', P.x, P.y, P.z, 0.85, 1.0 * gk, 0.7); if (m) m.userData.dono = 'mae'; if (gk > 0.95) _glowMed.push({ k: 'bebê', P: [poseCartao('mae', 80, 520), poseCartao('mae', 90, 600)] }); }
  } else if (t < 21.50) {
    // ——— 06b · "e já tinha te SEPARADO pra falar com NAÇÕES": de volta: plano aberto, a coluna larga sobre ele; as cidades das nações ao longe, do lado da palma ———
    _cena = '06b nacoes'; _foco = [J]; _alt = 0.25;
    L = ambiente(AMB.campo); NACOES.forEach(c => c.userData.fixo = true);
    const al = [CP - 1.6, 1.25, 0.3];
    plano(19.45, 21.50, tt => camMove(tt, 19.45, 21.50, pos(al, 0, 7.6, 1.5), pos(al, 1, 7.2, 1.4), al, al, 36));
    const g = lin(t, 20.1, 0.5), v = lin(t, 20.95, 0.45);
    P_(J, CP - 2.2, 0.8, { e: 'perplexo', look: 0.5, ...gesto(TU_D2, v > 0 ? 1 - v : g) });
    luzLarga(J, 19.0, t);
  } else if (t < 27.20) {
    // ——— 07 · "e, juro, Jeremias TRAVA e solta um 'não sei nem falar direito, sou só uma CRIANÇA'": susto contido (olhos de choque), as mãos ABERTAS à frente do peito
    //      com os cotovelos baixos (caminho por dentro), a fala com a boca falaN; em "criança", a mão direita no peito; contraluz atrás dos ombros ———
    _cena = '07 trava'; _foco = [J]; _alt = 0.40;
    L = ambiente(AMB.campo);
    const al = [JF[0], 1.3, JF[1]];
    plano(21.50, 27.20, tt => camMove(tt, 21.50, 27.20, pos(al, -12, 3.8, 0.2), pos(al, -10, 3.3, 0.2), al, al, 36));
    const ab = lin(t, 22.90, 0.6), pe = lin(t, 25.60, 0.36), pr = sm(lin(t, 25.92, 0.38));
    const ha = bracoPos(ABRE_J, -1).mao, hb = bracoPos(ABRE_J, 1).mao;
    const maos = pe > 0 ? { ...soBraco(gesto(ABRE_J, 1 - pe), -1), ...ikRamo(1, lerp(hb[0], 328, pr), lerp(hb[1], 458, pr), ramoDe(ABRE_J, 1)), ...(pe < 0.5 ? { concha: true } : {}) } : gesto2(ABRE_J, ab);   // "criança": a esquerda volta pelo mesmo caminho, a direita vai ao peito
    const e = t < 22.62 ? 'perplexo' : t < 23.9 ? 'choque' : fala(t, 24.30, 26.10, 'falaMedo', 'medo');
    P_(J, ...JF, { e, lean: -3 * ease(t, 22.9, 23.25) * (1 - ease(t, 25.6, 26.2)), ...maos });
    contraluz(J, 1);
  } else if (t < 29.30) {
    // ——— 08 · "só que a resposta é bem DIRETA": plano aberto, a coluna larga pulsa; as mãos voltam pelo caminho por dentro; ele olha para cima ———
    _cena = '08 resposta'; _foco = [J]; _alt = 0.25;
    L = ambiente(AMB.campo);
    const al = [JF[0] + 0.2, 1.2, JF[1]];
    plano(27.20, 29.30, tt => camMove(tt, 27.20, 29.30, pos(al, 32, 6.3, 0.8), pos(al, 30, 6.0, 0.75), al, al, 36));
    const maoD = flexiona(SOLTO_O, PEITO_JR, 1 - lin(t, 27.45, 0.5));
    P_(J, ...JF, { e: t < 27.9 ? 'medo' : 'perplexo', ergue: 0.45 * ease(t, 27.9, 28.3), ...SOLTO_O, ...soBraco(maoD, 1) });
    luzLarga(J, 15.04, t);
  } else if (t < 32.32) {
    // ——— 09a · "para com isso, VAI onde eu mandar, FALA o que eu mandar": plano aberto; um caminho de luz se acende no chão (discos deitados) e ele dá dois passos nele;
    //      depois a palma estendida; a coluna larga o acompanha ———
    _cena = '09a manda'; _foco = [J]; _alt = 0.25;
    L = ambiente(AMB.campo);
    const al = [JF[0] + 0.55, 1.1, JF[1]];
    plano(29.30, 32.32, tt => camAt(pos(al, -24, 6.2, 0.55), al, 36));
    const k = clamp((t - 30.35) / 0.95), x = lerp(JF[0], JF[0] + 0.95, k), anda = t > 30.36 && t < 31.30;
    P_(J, x, JF[1], { e: 'perplexo', ergue: 0.45 * (1 - ease(t, 29.4, 29.8)), ...(anda ? passo(t) : {}), ...gesto(TU_D2, lin(t, 31.3, 0.5)) });
    for (let i = 0; i < 7; i++) { const a = ease(t, 30.2 + i * 0.08, 30.45 + i * 0.08); if (a > 0) disco(JF[0] + 0.25 + i * 0.42, JF[1] + 0.05 - i * 0.05, 0.2, 0.85 * a); }
    luzLarga(J, 15.04, t);
  } else if (t < 35.05) {
    // ——— 09b · "e não entra em PÂNICO porque eu tô CONTIGO": close, contraluz atrás dos ombros; ele ERGUE o rosto (pupilas no centro) e põe a mão no peito ———
    _cena = '09b contigo'; _foco = [J]; _alt = 0.40;
    L = ambiente(AMB.campo);
    const X = JF[0] + 0.95, al = [X, 1.32, JF[1]];
    plano(32.32, 35.05, tt => camMove(tt, 32.32, 35.05, pos(al, 8, 3.4, 0.55), pos(al, 8, 3.0, 0.5), al, al, 36));
    const desce = lin(t, 32.4, 0.5), pk = ease(t, 33.25, 33.85);
    P_(J, X, JF[1], { e: t < 33.62 ? 'perplexo' : 'alegre', ergue: ease(t, 33.45, 34.0), ...(desce < 1 ? gesto(TU_D2, 1 - desce) : flexiona(SOLTO_O, PEITO_JR, pk)) });
    contraluz(J, 0.8 + 0.2 * ease(t, 33.6, 34.1));
    _ergueEm = { k: J, desde: 34.08 };
  } else if (t < 38.20) {
    // ——— 10 · "e o mais doido? a MÃO TOCA a BOCA dele": a coluna de luz ao lado (fora da cabeça); dela sai um RAIO que vira a MÃO DE LUZ;
    //      a mão sobe por baixo do queixo e só a ponta do indicador encosta no lábio por ~0,45 s, e volta; rosto calmo (sem dor e sem sorriso) ———
    _cena = '10 mao toca'; _foco = [J]; _alt = 0.40;
    L = ambiente(AMB.campo);
    const X = JF[0] + 0.95, al0 = [X + 0.08, 1.22, JF[1]], al1 = [X + 0.1, 1.3, JF[1]];
    plano(35.05, 38.20, tt => camMove(tt, 35.05, 36.3, pos(al0, -20, 4.1, 0.35), pos(al1, -6, 3.15, 0.1), al0, al1, 34));
    _close = t > 35.6;
    const solta = lin(t, 35.1, 0.45);
    P_(J, X, JF[1], { e: t < 36.12 ? 'perplexo' : t < 38.42 ? 'serenoN' : 'alegre', look: 0.35 * (1 - ease(t, 36.1, 36.4)), ergue: 0.4 * (1 - ease(t, 35.9, 36.3)), ...flexiona(SOLTO_O, PEITO_JR, 1 - solta) });
    const Pc = atras(V3(X, 0, JF[1]).addScaledVector(camR(), 0.5), 0.6); presenca(Pc.x, Pc.z, 1);
    const fimToque = TESTE === 'maoLonga' ? 37.95 : 37.30;
    if (t > 36.30 && t < fimToque + 0.6) { const lip = labioJ(), up = V3(0, 1, 0).applyQuaternion(cam.quaternion), rt = camR(), off = TESTE === 'maoNaoToca' ? 0.1 : 0;
      const Cx = CIL_V.G.position, A = V3(Cx.x, lip.y + 0.75, Cx.z), q = (dx, dy) => lip.clone().addScaledVector(rt, dx).addScaledVector(up, dy);
      const cv = new THREE.CatmullRomCurve3([A, V3(Cx.x, lip.y - 0.05, Cx.z).lerp(q(0.36, -0.05), 0.5), q(0.27, -0.24), q(0.13, -0.17), q(0.05, -0.07 - off), q(0.0, -off)], false, 'centripetal');
      const chega = sm(clamp((t - 36.30) / 0.68)), sai = sm(clamp((t - fimToque) / 0.3));   // a frente desce da coluna e chega ao lábio em 36,95; depois a cauda se recolhe para a coluna
      // um COMETA de luz (ponta redonda + cauda curta que se apaga), nunca um tubo contínuo ligado à boca (leria como canudo): na chegada a cauda encolhe até sobrar só a ponta
      const u1 = TESTE === 'maoNaoToca' ? Math.min(chega, 0.93) : chega, cauda = 0.16 * (1 - ease(t, 36.9, 37.0)), u0 = Math.max(0, u1 - cauda), fade = 1 - sai;
      if (u1 > 0.02 && fade > 0.02) { const tip = cv.getPointAt(u1), pts = [tip];   // a PONTA (bolinha de luz) e um rastro de faíscas que diminuem e se apagam (sem tubo: nada de canudo ou gancho)
        RT.ponta.visible = true; RT.ponta.position.copy(tip); RT.ponta.scale.setScalar(0.024 * fade); glowT('q', tip.x, tip.y, tip.z, 0.11 * fade, 0.9 * fade, 0.11 * fade);
        for (let i = 1; i <= 9; i++) { const u = u1 - cauda * i / 9; if (u <= 0 || cauda < 0.01) break; const P = cv.getPointAt(u), w = 1 - i / 10; glowT('q', P.x, P.y, P.z, 0.07 * w, 0.8 * w * fade, 0.07 * w); pts.push(P); }
        _maoLuz = { k: J, lip, palavra: 37.28, vis: fade > 0.6, tip, pts }; }
      const bk = ease(t, 36.95, 37.15) * (1 - ease(t, fimToque, fimToque + 0.5)); if (bk > 0.01) { const B0 = frente(poseCartao(J, 302, 346), 0.08); glowT('q', B0.x, B0.y, B0.z, 0.16, 0.85 * bk, 0.12); } }
  } else if (t < 43.60) {
    // ——— 11 · "tipo 'pronto, agora minhas PALAVRAS tão aí'" + "e ele RECEBE uma missão que não é fofinha" (um plano só, a câmera gira devagar: sem jump cut):
    //      o brilho no peito; a mão no peito; as mãos descem pela concha por dentro; uma gota de luz vem de fora do quadro (≥ 0,5 s) e pousa nas mãos NA palavra ———
    _cena = '11 palavras'; _foco = [J]; _alt = 0.40;
    L = ambiente(AMB.campo);
    const X = JF[0] + 0.95, al0 = [X, 1.2, JF[1]], al1 = [X, 1.08, JF[1]];
    plano(38.20, 43.60, tt => camMove(tt, 38.20, 43.60, pos(al0, 18, 3.6, 0.45), pos(al1, -22, 3.0, 0.5), al0, al1, 36));
    const pk = ease(t, 39.3, 39.85), ck = lin(t, 40.30, 0.5), sai = lin(t, 43.12, 0.42);
    const maos = sai > 0 ? reta(CONCHA2, TU_DJ, sm(sai)) : ck > 0 ? conchaIn(PEITO_JR, ck) : flexiona(SOLTO_O, PEITO_JR, pk);
    P_(J, X, JF[1], { e: t < 38.45 ? 'serenoN' : t < 42.45 ? 'alegre' : 'serenoN', ...maos });
    const gk = ease(t, 39.55, 40.0) * (1 - ease(t, 42.9, 43.4)); glowPeito(J, 1.0 * gk, 0.95, 545); if (gk > 0.95) _glowMed.push({ k: 'peito de Jeremias', P: [poseCartao(J, 150, 610), poseCartao(J, 450, 610)] });
    contraluz(J, 0.7);
    if (t > 40.5 && t < 43.1) { const po = _pose[J], a = bracoPos(po.arms, -1).mao, b = bracoPos(po.arms, 1).mao, M = frente(poseCartao(J, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 16), 0.06), up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
      const k = sm(clamp((t - 40.5) / 0.86)), P = M.clone().addScaledVector(camR(), -1.05 * (1 - k)).addScaledVector(up, 0.7 * (1 - k)); ORBE.visible = true; ORBE.position.copy(P); ORBE.quaternion.copy(cam.quaternion); ORBE.scale.setScalar(t > 42.7 ? 1 - 0.85 * ease(t, 42.7, 43.08) : 1);
      _parts.push(['gota', ORBE]); _orbe = { k: J, palavra: 41.36 }; }
  } else if (t < 48.80) {
    // ——— 13 · "ARRANCAR, DERRUBAR, DESTRUIR… mas também CONSTRUIR e PLANTAR": cinco cortes, cada um com UMA ação concreta que se move ≥ 15% do quadro;
    //      Jeremias estende a palma e faíscas de luz vão da mão até o alvo ANTES da mudança (regra 50). Sem violência: moita, pilar, muro velho ———
    L = ambiente(AMB.campo); _foco = [J]; _alt = 0.25;
    const mao0 = () => { const Hm = bracoPos(_pose[J].arms, 1).mao; return poseCartao(J, Hm[0] + 10, Hm[1] - 14); };
    const faisca = (a, Alvo, d = 0.22) => { const H0 = mao0(), k = lin(t, a, d); if (k > 0 && t < a + d + 0.4) { const M = H0.clone().lerp(Alvo, 0.5).add(V3(0, 0.35, 0)); fio('q', curva([[H0.x, H0.y, H0.z], [M.x, M.y, M.z], [Alvo.x, Alvo.y, Alvo.z]]), t, k, 1 - ease(t, a + d + 0.1, a + d + 0.4), 8, 0.6, 0.11); } };
    if (t < 44.42) {
      _cena = '13a arrancar'; const x0 = AC[0], al = [x0 + 0.55, 0.95, -0.25];
      plano(43.60, 44.42, tt => camAt(pos(al, 0, 7.4, 0.5), al, 36));
      P_(J, x0, 0, { e: 'serenoN', look: 0.4, ...TU_DJ });
      faisca(43.62, V3(x0 + 1.15, 0.5, -0.5));
      const k = ease(t, 43.84, 44.36); ESPINHO.position.y = 1.0 * k; ESPINHO.rotation.z = -0.45 * k;
      _transf = { nome: 'espinheiro', objs: [ESPINHO], P0: V3(x0 + 1.15, 0.42, -0.5), P: ESPINHO.localToWorld(V3(0, 0.42, 0)), naPalavra: t >= 43.68 && t < 44.0, fim: t > 44.4 };
    } else if (t < 45.24) {
      // o pilar velho tomba PARA TRÁS (para longe da câmera): fica todo no quadro
      _cena = '13b derrubar'; const x0 = AC[1], al = [x0 + 0.8, 1.25, -0.9];
      plano(44.42, 45.24, tt => camAt(pos(al, 12, 9.4, 0.9), al, 36));
      P_(J, x0, 0, { e: 'serenoN', look: 0.4, ...TU_DJ });
      faisca(44.42, V3(x0 + 1.1, 1.6, -0.9), 0.15);
      const k = clamp((t - 44.58) / 0.5); PILAR.rotation.x = -1.45 * k * k;
      if (k >= 1) for (let i = 0; i < 6; i++) { const m = POEIRA[i]; m.visible = true; const d = t - 45.08; m.position.set(x0 + 0.8 + i * 0.12, 0.15 + d * 0.6, -0.9 - 1.6 - i * 0.18); m.scale.setScalar(2.0 * (1 - d / 0.4)); }
      _transf = { nome: 'pilar', objs: [PILAR], P0: V3(x0 + 1.1, 2.77, -0.9), P: PILAR.localToWorld(V3(0, 2.77, 0)), naPalavra: t >= 44.53 && t < 44.9, fim: t > 45.1 };
    } else if (t < 46.45) {
      // o muro de adobe a ≥ 1,5 m dele; o desabamento começa NA palavra "destruir" (45,36)
      _cena = '13c destruir'; const x0 = AC[2], al = [x0 + 0.72, 0.95, -0.3];
      plano(45.24, 46.45, tt => camAt(pos(al, 16, 9.4, 0.5), al, 36));
      P_(J, x0 - 0.35, 0, { e: 'serenoN', look: 0.4, ...TU_DJ });
      faisca(45.24, V3(x0 + 1.4, 0.9, -0.7), 0.11);
      const C = V3(x0 + 1.4, 1.3, -0.7);
      ADOBE.forEach((b, n) => { const u = b.userData, d = Math.hypot(u.x0 - C.x, u.y0 - C.y), ts = 45.36 + d * 0.3, dt = t - ts; if (dt <= 0) return; const y = u.y0 - 4.9 * dt * dt;
        if (y > 0.1) { b.position.y = y; b.position.x = u.x0 + (u.x0 - C.x) * dt * 0.8; b.rotation.set(dt * 2 * (n % 2 ? 1 : -1), 0, dt * 1.4); } else { const q = clamp((dt - Math.sqrt((u.y0 - 0.1) / 4.9)) / 0.25); b.position.y = 0.1; b.scale.set(1 + q * 0.4, Math.max(0.2, 1 - q * 0.8), 1 + q * 0.3); }
        if (dt < 0.5) { const m = POEIRA[n % POEIRA.length]; m.visible = true; m.position.set(b.position.x, b.position.y + dt * 0.4, u.z0 + 0.2); m.scale.setScalar(0.9 * (1 - dt / 0.5)); } });
      const alto = ADOBE.reduce((m, b) => b.position.y > m.y ? b.position : m, V3(0, -1, 0));
      _transf = { nome: 'muro velho', objs: ADOBE, P0: V3(x0 + 1.4, 1.22, -0.7), P: alto.clone(), naPalavra: t >= 45.36 && t < 45.7, fim: t > 46.35 };
    } else if (t < 47.72) {
      _cena = '13d construir'; const x0 = AC[3], al = [x0 + 0.62, 1.0, -0.3];
      plano(46.45, 47.72, tt => camAt(pos(al, -10, 8.3, 0.6), al, 36));
      P_(J, x0, 0, { e: t < 46.6 ? 'serenoN' : 'alegre', look: 0.4, ...TU_DJ });
      faisca(46.55, V3(x0 + 1.0, 0.2, -0.6));
      const k = ease(t, 46.78, 47.62); NOVO.forEach(b => { b.position.y = b.userData.y0 - 1.5 * (1 - k); });
      _transf = { nome: 'muro novo', objs: NOVO, P0: V3(x0 + 1.0, 0.0, -0.6), P: V3(x0 + 1.0, 1.36 * k, -0.6), naPalavra: t >= 47.08 && t < 47.4, fim: t > 47.62 };
    } else {
      _cena = '13e plantar'; const x0 = AC[4], al = [x0 + 0.35, 0.95, -0.2];
      plano(47.72, 48.80, tt => camAt(pos(al, 20, 6.2, 0.45), al, 36));
      P_(J, x0 - 0.2, 0, { e: 'alegre', look: 0.4, ...TU_DJ });
      faisca(47.74, V3(x0 + 0.85, 0.06, -0.35));
      const k = ease(t, 47.94, 48.7); MUDA.scale.set(lerp(0.12, 1, k), lerp(0.1, 1, k), lerp(0.12, 1, k));
      _transf = { nome: 'muda', objs: [MUDA], P0: V3(x0 + 0.85, 0.1, -0.35), P: V3(x0 + 0.85, 1.05 * k, -0.35), naPalavra: t >= 48.45 && t < 48.8, fim: t > 48.7 };
    }
  } else if (t < 52.15) {
    // ——— 14 · "daí rola um teste de visão: ele VÊ um RAMO de amendoeira": a amendoeira em flor inteira; ele olha em volta, ergue o rosto para o RAMO (preso ao galho)
    //      e estende a palma PARA ELE (para cima, à direita); contraluz, sem coluna atrás do ramo ———
    _cena = '14 ramo'; _foco = [J]; _alt = 0.25; AMEND_G.userData.fixo = RAMO.userData.fixo = true;
    L = ambiente(AMB.campo);
    const al = [CP + 1.6, 1.45, -1.0];
    plano(48.80, 52.15, tt => camMove(tt, 48.80, 52.15, pos(al, -20, 10.8, 0.6), pos(al, -18, 10.4, 0.6), al, al, 36));
    const ve = ease(t, 50.75, 51.2);
    P_(J, ...JF, { e: 'perplexo', look: lerp(0.3 * Math.sin((t - 48.8) * 2.2), 0.55, ve), ergue: 0.55 * ve, ...gesto(RAMO_P, lin(t, 51.2, 0.55)) });
    if (t > 51.04) { _obj = ['ramo de amendoeira', [RAMO]]; _objMin = 0.10; }
    contraluz(J, 0.8);
  } else if (t < 55.80) {
    // ——— 15 · "e ouve 'isso, eu tô VIGIANDO pra cumprir o que eu falei'": o RAMO em close, PRESO ao galho que sai da copa; os botões se abrem em flores brancas
    //      (a amendoeira é a que "vigia" e acorda primeiro). Nenhuma coluna atrás do ramo ———
    _cena = '15 vigia'; RAMO.userData.fixo = true; AMEND_G.userData.podeCortar = true;
    L = ambiente(AMB.campo);
    const c = RAMO.localToWorld(V3(-0.02, 0.05, 0)), al = [c.x - 0.02, c.y + 0.02, c.z];
    plano(52.15, 55.80, tt => camMove(tt, 52.15, 55.80, pos(al, -10, 3.7, -0.6), pos(al, -8, 3.5, -0.55), al, al, 36));
    ramoAbre(clamp((t - 53.45) / 1.6));
    _obj = ['ramo de amendoeira', [RAMO]]; _objMin = 0.10; _inteiros = [['ramo', [RAMO]]];
  } else if (t < 56.70) {
    // ——— 16a · "e depois vê": ele vira o olhar para o norte (à direita), sério ———
    _cena = '16a olha'; _foco = [J]; _alt = 0.40;
    L = ambiente(AMB.campo);
    const al = [JF[0], 1.3, JF[1]];
    plano(55.80, 56.70, tt => camAt(pos(al, 18, 3.5, 0.25), al, 36));
    P_(J, ...JF, { e: 'perplexo', look: 0.85 * ease(t, 55.9, 56.3) });
    contraluz(J, 0.8);
  } else if (t < 61.35) {
    // ——— 16b · "uma PANELA FERVENDO TOMBANDO do NORTE, tipo desastre vindo com força": a panela de ferro sobre três pedras; em "tombando" ela gira na QUINA da pedra do sul
    //      e o VAPOR (fios ondulados) transborda e rola para a cidade; só vapor, nada de fogo sobre gente; o vapor some antes da borda ———
    _cena = '16b panela';
    L = ambiente(AMB.tensa);
    const al = [PN - 0.3, 0.95, 0];
    plano(56.70, 61.35, tt => camMove(tt, 56.70, 61.35, pos(al, 10, 8.0, 1.0), pos(al, 8, 8.6, 1.1), al, al, 36));
    const tomba = TESTE === 'acaoParada' ? 0 : sm(clamp((t - 57.6) / 0.75)); PANELA.rotation.z = 0.82 * tomba;
    const boca = () => PANELA.localToWorld(V3(0.36, 0.88, 0)), bico = () => PANELA.localToWorld(V3(-0.24, 0.86, 0));
    VAPOR.forEach((m, i) => { const fase = ((t * 0.55 + i / VAPOR.length) % 1); let P, sc, ang = 0;
      if (i < 10 || tomba < 0.4) { const B0 = tomba > 0.5 ? bico() : boca(); P = V3(B0.x + (rnd(i) - 0.5) * 0.4 - fase * 0.4 * tomba, B0.y + 0.45 + fase * 1.1 * (1 - 0.6 * tomba), B0.z + (rnd(i * 3) - 0.5) * 0.3); sc = 0.7 + fase * 0.8; }
      else { const d0 = clamp((t - 58.1 - rnd(i) * 0.8) / 2.2); if (d0 <= 0) return; const B0 = bico(); P = V3(B0.x - 0.4 - d0 * (2.0 + 1.6 * ease(t, 59.3, 60.8)) - rnd(i * 5) * 0.5, Math.max(0.5, B0.y - d0 * 1.4) + rnd(i * 7) * 0.3, B0.z + (rnd(i * 3) - 0.5) * 1.2 + d0 * 0.6); sc = 1.0 + d0 * 1.3; ang = 1.2; }
      const q = proj(P.x, P.y, P.z), borda = clamp((0.82 - Math.abs(q[0])) / 0.2) * clamp((0.85 - q[1]) / 0.2); if (borda <= 0.02) return;
      m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion).multiply(_qz.setFromAxisAngle(V3(0, 0, 1), ang + (rnd(i * 13) - 0.5) * 0.6)); m.scale.set(sc * (1.2 + rnd(i) * 0.6), sc, 1); m.material.opacity = 0.75 * borda; });
    BRASAS.forEach(b => b.visible = true); disco(PN, 0.05, 0.45, 0.7 + 0.1 * Math.sin(t * 9), 0.05);
    _obj = ['panela', [PANELA]]; _objMin = 0.10; _inteiros = [['panela', [PANELA]]];
    _transf = { nome: 'panela', objs: [PANELA], P0: V3(PN + 0.6, 1.3, 0), P: PANELA.localToWorld(V3(0.96, 0.9, 0)), naPalavra: t >= 57.76 && t < 58.1, fim: t > 59.0 };
  } else if (t < 63.48) {
    // ——— 17a · "a explicação vem SEM FILTRO": plano de corpo inteiro, a coluna larga sobre ele; a cara fica preocupada ———
    _cena = '17a explica'; _foco = [J]; _alt = 0.25;
    L = ambiente(AMB.campo);
    const al = [JF[0], 1.15, JF[1]];
    plano(61.35, 63.48, tt => camMove(tt, 61.35, 63.48, pos(al, -16, 5.0, 0.5), pos(al, -14, 4.7, 0.5), al, al, 36));
    P_(J, ...JF, { e: t < 62.1 ? 'perplexo' : 'angustia', ergue: 0.3 });
    luzLarga(J, 15.04, t);
  } else if (t < 65.30) {
    // ——— 17b · "reinos do norte vão INVADIR": fora de Jerusalém, as tendas escuras do norte nascem do chão em ONDA, da direita (norte) para a muralha; todas no quadro ———
    _cena = '17b invadir';
    L = ambiente(AMB.tensa);
    const al = [JR + 8.45, 2.0, -1.4];
    plano(63.48, 65.30, tt => camMove(tt, 63.48, 65.30, pos(al, -4, 31, 5.5), pos(al, -2, 30, 5.3), al, al, 36));
    let frente0 = null;
    TENDAS.forEach(g => { const k = TESTE === 'acaoParada' ? 0 : sm(clamp((t - 63.6 - g.userData.ord * 1.15) / 0.35)); g.visible = k > 0.01; g.scale.set(1.35 * lerp(0.6, 1, k), 1.35 * Math.max(0.01, k), 1.35 * lerp(0.6, 1, k)); if (k > 0.5 && (!frente0 || g.position.x < frente0.x)) frente0 = g.position; });
    const dir = TENDAS.reduce((m, g) => g.position.x > m.x ? g.position : m, V3(-1e9, 0, 0));
    _inteiros = [['tendas', TENDAS]];
    _transf = { nome: 'tendas do norte', objs: TENDAS, P0: V3(dir.x, 2.0, dir.z), P: frente0 ? V3(frente0.x, 2.0, frente0.z) : V3(dir.x, 2.0, dir.z), naPalavra: t >= 64.72 && t < 65.0, fim: t > 65.2 };
  } else if (t < 68.05) {
    // ——— 17c · "encostar o TRONO nas PORTAS de Jerusalém": diante do portão, três tronos dos reis do norte nascem do chão, encostados nas portas ———
    _cena = '17c trono';
    L = ambiente(AMB.tensa);
    const al = [JR, 2.1, -5.4];
    plano(65.30, 68.05, tt => camMove(tt, 65.30, 68.05, pos(al, 0, 16.5, 1.0), pos(al, 0, 15.2, 0.8), al, al, 36));
    TRONOS.forEach((g, i) => { const k = TESTE === 'acaoParada' ? 0 : sm(clamp((t - 65.9 - i * 0.12) / 0.5)); g.visible = k > 0.01; g.scale.setScalar(Math.max(0.02, k)); });
    _inteiros = [['tronos', TRONOS]];
    _transf = { nome: 'tronos', objs: TRONOS, P0: V3(JR, 0.0, -4.9), P: TRONOS[1].localToWorld(V3(0, 2.0, -0.42)), naPalavra: t >= 66.4 && t < 66.72, fim: t > 66.9 };
  } else if (t < 69.70) {
    // ——— 18a · "porque o povo LARGOU tudo": as duas pessoas saem da luz e vão embora para o lado (câmera fixa, ≥ 1/3 da largura), com as cabeças separadas;
    //      quando saem, a luz se apaga devagar (nada de coluna sobre chão vazio) ———
    _cena = '18a largou'; _foco = ['povo1', 'povo2']; _alt = 0.25;
    L = ambiente(AMB.anatote);
    const al = [ID + 0.05, 1.0, 0];
    plano(68.05, 69.70, tt => camAt(pos(al, 0, 9.9, 0.8), al, 36));
    const k = clamp((t - 68.25) / 1.3), anda = t > 68.28 && t < 69.53;
    const x1 = lerp(ID - 1.2, ID + 0.1, k), x2 = lerp(ID - 0.25, ID + 1.05, k);
    P_('povo1', x1, 0.0, { e: 'serenoN', ...(anda ? passo(t) : {}), look: 0.2 });
    P_('povo2', x2, 0.0, { e: 'perplexo', ...(anda ? passo(t, 6.5, 1.3) : {}), look: 0.2 });
    presenca(ID - 1.05, -0.75, 1 - ease(t, 68.9, 69.6));
    _partida = { povo1: proj(x1, 1, 0)[0], povo2: proj(x2, 1, 0)[0] }; _pares = [['povo1', 'povo2']];
  } else if (t < 72.20) {
    // ——— 18b · "e ficou ADORANDO o que fez com as PRÓPRIAS MÃOS": diante do bezerro de ouro, ela se curva com as mãos no peito; ele põe a mão no ídolo que ele mesmo fez ———
    _cena = '18b idolo'; _foco = ['povo1', 'povo2']; _alt = 0.25;
    L = ambiente(AMB.anatote);
    const al = [ID + 1.37, 0.95, -0.3];
    plano(69.70, 72.20, tt => camMove(tt, 69.70, 72.20, pos(al, -4, 10.0, 0.9), pos(al, -2, 9.6, 0.85), al, al, 36));
    const cv = ease(t, 69.8, 70.3), P = BEZERRO.localToWorld(V3(-0.1, 0.62, 0.12));
    P_('povo2', ID + 2.2, -0.25, { e: t < 70.35 ? 'serenoN' : 'reverente', lean: 9 * cv, ...gesto2(MAOS_PEITO2, lin(t, 69.75, 0.6)) });
    poe('povo1', ID + 0.4, -0.2); const [u, v] = uvVis('povo1', P), toque = { ...SOLTO_O, ...ikRamo(1, u, v, ramoDe({ ...SOLTO_O, ...ikFora(1, u, v) }, 1)), palmas: 'd' };
    P_('povo1', ID + 0.4, -0.2, { e: 'serenoN', lean: -6 * cv, look: 0.5, ...gesto(toque, lin(t, 70.3, 0.6)) });
    _obj = ['ídolo', [BEZERRO]]; _objMin = 0.10;
  } else if (t < 75.10) {
    // ——— 19a · "e aí a ordem final é quase um EMPURRÃO no PEITO": corpo inteiro, a coluna larga sobre ele; caído de ombros, preocupado; um pulso de luz no peito o endireita ———
    _cena = '19a empurrao'; _foco = [J]; _alt = 0.25;
    L = ambiente(AMB.campo);
    const al = [JF[0], 1.15, JF[1]];
    plano(72.20, 75.10, tt => camMove(tt, 72.20, 75.10, pos(al, 22, 5.2, 0.6), pos(al, 20, 4.9, 0.6), al, al, 36));
    const em = ease(t, 73.88, 74.4);
    P_(J, ...JF, { e: t < 74.85 ? 'angustia' : 'perplexo', lean: 5 * (1 - em) });
    const pk = pulso(t, 73.8, 0.75); glowPeito(J, 0.95 * pk, 1.0, 545);
    luzLarga(J, 15.04, t);
  } else if (t < 78.05) {
    // ——— 19b · "SE APRUMA, FALA TUDO, NÃO ARREGUE": close com contraluz; ele se apruma e ergue o rosto, estende a palma ("fala tudo") e põe a mão no peito ("não arregue") ———
    _cena = '19b apruma'; _foco = [J]; _alt = 0.40;
    L = ambiente(AMB.campo);
    const al = [JF[0], 1.3, JF[1]];
    plano(75.10, 78.05, tt => camMove(tt, 75.10, 78.05, pos(al, -8, 3.4, 0.5), pos(al, -8, 3.05, 0.45), al, al, 36));
    const g = lin(t, 75.85, 0.5) * (1 - lin(t, 76.35, 0.4)), pe = ease(t, 76.7, 77.1);
    P_(J, ...JF, { e: t < 75.72 ? 'perplexo' : 'serenoN', ergue: 0.45 * ease(t, 75.15, 75.6), ...(pe > 0 ? flexiona(SOLTO_O, PEITO_JR, pe) : gesto(TU_D2, g)) });
    contraluz(J, 0.9);
  } else if (t < 81.55) {
    // ——— 20a · "porque vão BRIGAR com ele — REIS, LÍDERES, SACERDOTES": Jeremias à esquerda; em arco à direita, o rei, o sacerdote e o líder, cada um reage NA sua palavra
    //      (o rei aponta à altura do peito; o sacerdote e o líder cruzam os braços, bravos); ninguém cobre o rosto de ninguém ———
    _cena = '20a brigar'; _foco = [J]; _alt = 0.25;
    L = ambiente(AMB.tensa);
    const al = [JR + 0.17, 1.1, -0.2];
    plano(78.05, 81.55, tt => camMove(tt, 78.05, 81.55, pos(al, 6, 9.4, 1.4), pos(al, 7, 9.3, 1.4), al, al, 40));
    const brava = (tw, Pz) => { const g = lin(t, tw - 0.25, 0.55); return { e: t < tw - 0.3 ? 'serenoN' : 'angry', look: -0.4, ...gesto(Pz, g) }; };
    P_(J, JR - 1.0, 0.7, { e: 'serenoN', look: 0.4 });
    P_('rei', JR - 0.15, 0.3, brava(79.68, { ...SOLTO_O, ...ikFora(-1, 160, 535), dedoE: true }));
    P_('sacerdote', JR + 0.8, 0.05, { ...brava(80.75, SOLTO_O), cruza: t > 80.6 });
    P_('lider', JR + 1.35, 0.3, { ...brava(80.16, SOLTO_O), cajado: true, cruza: t > 80.0 });
    if (t >= 79.68) _foco.push('rei'); if (t >= 80.16) _foco.push('lider'); if (t >= 80.75) _foco.push('sacerdote');
  } else {
    if (t < 83.88) {
      // ——— 20b · "GERAL — mas não vão VENCER": plano aberto e alto; o grupo em arco dos dois lados (ninguém atrás dele, ninguém no cone da luz);
      //      os de fora apontam em "geral"; em "não vão vencer" a coluna desce sobre Jeremias e eles recuam e baixam as mãos ———
      _cena = '20b geral'; _foco = [J]; _alt = 0.25; _aberto = true;
      L = ambiente(AMB.tensa);
      const al = [JR, 1.0, 0.2];
      plano(81.55, 83.88, tt => camMove(tt, 81.55, 83.88, pos(al, 0, 8.3, 2.8), pos(al, 0, 8.0, 2.7), al, al, 44));
      const rec = ease(t, 82.5, 83.1), baixa = lin(t, 82.45, 0.45);
      const brava = (tw, Pz) => ({ e: rec > 0.5 ? 'perplexo' : 'angry', look: 0, ...gesto(Pz, Math.min(lin(t, tw - 0.2, 0.45), 1 - baixa)) });
      const L20 = window._L20 || { px: 1.3, pz: 0.7, mx: 0.85, mz: -0.9 };   // [079 revisão 2] arco: os que apontam na frente dos lados; atrás, cada um no vão (≥ meia cabeça de deslocamento)
      P_('lider', JR - L20.px, L20.pz - 0.3 * rec, { ...brava(81.64, APONTA_BAIXO_D), cajado: true });
      P_('povo4', JR + L20.px, L20.pz - 0.3 * rec, brava(81.64, APONTA_BAIXO_E));
      P_('sacerdote', JR - L20.mx, L20.mz - 0.3 * rec, { ...brava(81.0, SOLTO_O), cruza: rec < 0.5 });
      P_('rei', JR + L20.mx, L20.mz - 0.3 * rec, { ...brava(81.0, SOLTO_O), cruza: rec < 0.5 });
      P_(J, JR, 1.5, { e: t < 82.62 ? 'serenoN' : 'alegre', ergue: 0.35 * ease(t, 82.5, 82.9) });
      if (t < 82.30) _grupo = 4;
      luzLarga(J, 82.56, t);
    } else {
      // ——— 21 · "e essa promessa de 'eu tô CONTIGO pra te LIVRAR' fica ECOANDO, daquele jeito que dá MEDO e ALÍVIO ao mesmo tempo": no campo, ao entardecer, corpo inteiro;
      //      a coluna larga desce em "contigo"; ele ergue o rosto e põe a mão no peito; anéis de luz DEITADOS se abrem no chão (o eco); o medo e depois o alívio ———
      _cena = '21 eco'; _foco = [J]; _alt = 0.40;
      L = ambiente(AMB.tarde);
      const al0 = [JF[0], 1.1, JF[1]], al1 = [JF[0], 1.0, JF[1]];
      plano(83.88, DUR, tt => camMove(tt, 83.88, DUR, pos(al0, 6, 4.6, 0.55), pos(al1, 4, 6.2, 1.0), al0, al1, 36));
      P_(J, ...JF, { e: t < 88.55 ? 'perplexo' : t < 89.98 ? 'angustia' : 'serenoSorri', ergue: 0.85 * ease(t, 85.05, 85.6) * (1 - 0.6 * ease(t, 88.4, 88.9)), ...flexiona(SOLTO_O, PEITO_JR, ease(t, 85.8, 86.35)) });
      if (t < 88.4) _ergueEm = { k: J, desde: 85.6 };
      luzLarga(J, 85.52, t);
      for (let i = 0; i < 3; i++) { const t0 = 87.2 + i * 0.7, d = (t - t0) / 1.6; if (d > 0 && d < 1) disco(JF[0], JF[1] - 0.1, 0.5 + d * 1.8, 0.6 * Math.sin(Math.PI * d), 0.05 + i * 0.004); }
    }
  }

  for (const [o, l] of PLANO_DE) if (!l.some(p => _cena.startsWith(p))) o.visible = false;   // [regra 138] peça presa a um plano só aparece nele
  if (TESTE) testeQuebra(TESTE, t);
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) { for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false); for (const C of [...CIL_POOL, CIL_G, CIL_V, ...CIL_L]) C.G.visible = false; }
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra da AUDIT (node scratchpad/079/audit-teste.mjs historias/079-jeremias <teste> <a> <b>)
//   (maoTesta, maoLonga, maoNaoToca e acaoParada mudam a coreografia dentro do render)
function testeQuebra(T, t) {
  if (T === 'maoSemOrigem' && _cena.startsWith('10')) CIL_V.set(0);
  if (T === 'dor' && _cena.startsWith('10') && _pose.jeremias) _pose.jeremias.e = 'choque';
  if (T === 'sorriToque' && _cena.startsWith('10') && _pose.jeremias) _pose.jeremias.e = 'alegre';
  if (T === 'nuvemCortada' && _cena.startsWith('05')) { const n = NUVENS.find(g => Math.abs(g.position.x - CP) < 60); const Q = V3(1.0, 0.75, 0.99).unproject(cam); const d = Q.sub(cam.position).normalize(); n.position.copy(cam.position).addScaledVector(d, 130); n.visible = true; n.updateMatrixWorld(true); }
  if (T === 'arvoreCortada' && _cena.startsWith('14')) { AMEND_G.position.x = AMEND[0] + 1.1; AMEND_G.updateMatrixWorld(true); }
  if (T === 'tronco' && _cena.startsWith('04')) { const P = topoCartao('jeremias'), d = P.clone().sub(cam.position); d.y = 0; d.normalize(); const E = P.clone().addScaledVector(d, 3); ARESTAS.length = ARESTAS.length - (window._troncoT || 0); ARESTAS.push([E.x, E.z, 0, 4]); window._troncoT = 1; }
  if (T === 'vizinhos' && _cena.startsWith('20') && t > 81.8) { const R0 = cards.rei.m.position; pessoa('povo4', R0.x - 0.62, R0.z, { e: 'angry', ...APONTA_DD }, '#ffffff'); pessoa('rei', R0.x, R0.z, { e: 'angry', ...APONTA_EE }, '#ffffff'); }
  if (T === 'cajadoBorda' && _cena.startsWith('20')) camAt([cam.position.x - 0.0, cam.position.y, cam.position.z], [_alvo.x - 0.75, _alvo.y, _alvo.z], cam.fov);
  if (T === 'ergueFraco' && _cena.startsWith('09b') && _pose.jeremias) _pose.jeremias.ergue = 0.2;
  if (T === 'revira' && _cena.startsWith('09b') && _pose.jeremias) _pose.jeremias.cima = 1;
  if (T === 'geralVazio' && _cena.startsWith('20') && t > 81.7) for (const k of ['povo1', 'povo2', 'povo3', 'povo4', 'sacerdote']) cards[k].m.visible = false;
  if (T === 'ramoPequeno' && _cena.startsWith('15')) camAt(pos([_alvo.x, _alvo.y, _alvo.z], -4, 14, -0.6), [_alvo.x, _alvo.y, _alvo.z], 36);
  if (T === 'altZero' && _cena.startsWith('07')) _alt = 0;
  if (T === 'corteBrilho' && _cena.startsWith('06a')) { hemi.intensity *= 0.25; key.intensity *= 0.25; skyMat.uniforms.top.value.multiplyScalar(0.3); skyMat.uniforms.hor.value.multiplyScalar(0.3); }
  if (T === 'cortado' && _cena.startsWith('01')) cards.jeremias.m.position.x -= 1.5;
  if (T === 'citado' && _cena.startsWith('01')) _foco = ['pai'];
  if (T === 'fatia' && _cena.startsWith('07')) { const Q = V3(1.0, -0.2, 0.9).unproject(cam); poe('pai', Q.x, Q.z); pessoa('pai', Q.x, Q.z, { e: 'calmo', ...SOLTO_O }, '#ffffff'); }
  if (T === 'cabecaFora' && _cena.startsWith('07')) camAt([cam.position.x, cam.position.y - 0.8, cam.position.z], [_alvo.x, _alvo.y - 0.9, _alvo.z], cam.fov);   // a cabeça sai por cima com o tronco dentro
  if (T === 'ceuFaixa' && _cena.startsWith('02')) { skyMat.uniforms.hor.value.setRGB(0.42, 0.42, 0.43); skyMat.uniforms.top.value.setRGB(0.40, 0.40, 0.41); }
  if (T === 'cotoveloVira' && _cena.startsWith('19b') && t > 76.2 && _pose.jeremias) { const Pp = _pose.jeremias.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'antebracoX' && _cena.startsWith('07') && _pose.jeremias && t > 24) Object.assign(_pose.jeremias.arms, ikRamo(-1, 330, 500, -1), ikRamo(1, 270, 500, 1));
  if (T === 'darSalta' && _cena.startsWith('11') && t > 41.4) ORBE.position.x += 0.4 * Math.sin(t * 40);
  if (T === 'gotaLonge' && _cena.startsWith('11') && t > 41.4) ORBE.position.y += 0.4;
  if (T === 'colunaBorda' && _cena.startsWith('10')) CIL_V.G.position.addScaledVector(camR(), 0.45);
  if (T === 'luzCabeca' && _cena.startsWith('08')) { const C = CILS[0], F = topoCartao('jeremias'); C.G.position.x = F.x; C.G.position.z = F.z + 0.2; }
  if (T === 'piscaChave' && _cena.startsWith('10') && Math.abs(t - 36.88) < 0.05) _pose.jeremias.blink = true;
  if (T === 'quadril' && _cena.startsWith('07') && t > 23.5 && _pose.jeremias) Object.assign(_pose.jeremias.arms, ikFora(-1, 175, 640), ikFora(1, 425, 640));
  if (T === 'carinho' && _cena.startsWith('06a') && _pose.mae) { _pose.mae.cabeca = 8; }
  // [079 revisão] regras novas
  if (T === 'quadril2' && _cena.startsWith('07') && t > 23.59 && t < 23.65 && _pose.jeremias) Object.assign(_pose.jeremias.arms, ikFora(-1, 175, 640), ikFora(1, 425, 640));   // exatamente 2 quadros
  if (T === 'ramoFora' && _cena.startsWith('09a')) { AMEND_G.visible = true; RAMO.visible = true; }
  if (T === 'semApoio' && _cena.startsWith('14') && RAMO.parent !== scene) scene.attach(RAMO);
  if (T === 'antena' && _cena.startsWith('05')) luzLarga('jeremias', 14.0, t);
  if (T === 'coroa' && _cena.startsWith('09b')) { const c = NACOES[0], T0 = topoCartao('jeremias'), d = T0.clone().sub(cam.position).normalize(), P = cam.position.clone().addScaledVector(d, 45); c.visible = true; c.position.set(P.x, P.y - 1.68, P.z); c.updateMatrixWorld(true); }
  if (T === 'cone' && _cena.startsWith('20b')) { poe('sacerdote', JR + 0.05, -1.2); }
  // [079 revisão 2]
  if (T === 'xBraco3' && _cena.startsWith('07') && t > 24.0 && t < 24.09 && _pose.jeremias) Object.assign(_pose.jeremias.arms, ikRamo(-1, 340, 520, -1), ikRamo(1, 260, 520, 1));   // 3 quadros de antebraços em X
  if (T === 'meio2' && _cena.startsWith('07') && t > 24.0 && t < 24.06 && _pose.jeremias) Object.assign(_pose.jeremias.arms, ikRamo(1, 270, 520, 1));   // 2 quadros com UMA mão passando da linha do meio
  if (T === 'vizCorpo' && _cena.startsWith('20b') && t > 81.9) { const R0 = cards.rei.m.position; pessoa('povo4', R0.x + 0.55, R0.z, { e: 'angry', ...APONTA_BAIXO_E }, '#ffffff'); }   // a mão de um vizinho encosta no corpo de quem cruza os braços
  if (T === 'escondido' && _cena.startsWith('20b')) { const R0 = cards.rei.m.position; poe('sacerdote', R0.x + 0.1, R0.z - 0.8); }
}
window.DUR = DUR;
window.render = render;
// [076 · regra 91] luminância média de um quadradinho em volta de cada ponto (NDC)
function lumPts(pts) { const gl = R.getContext(), out = []; for (const q of pts || []) { const px = Math.round((q.x + 1) / 2 * W), py = Math.round((q.y + 1) / 2 * H), h = 6;
  if (px - h < 0 || px + h >= W || py - h < 0 || py + h >= H) { out.push(null); continue; } const b = new Uint8Array(4 * 4 * h * h); gl.readPixels(px - h, py - h, 2 * h, 2 * h, gl.RGBA, gl.UNSIGNED_BYTE, b);
  let s = 0; for (let i = 0; i < b.length; i += 4) s += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; out.push(s / (b.length / 4)); } return out; }
// [076 · regra 94] CHÃO MORTO: abaixo do horizonte, a maior faixa contínua de linhas sem textura (max−min da luminância na linha < 5) em fração da altura
function chaoMorto(horiz) { let run = 0, best = 0; for (let r = 0; r < H; r += 6) { const ndc = r / H * 2 - 1; if (ndc > horiz) { run = 0; continue; }
    let mn = 999, mx = -1; for (let x = 0; x < W; x += 9) { const i = (r * W + x) * 4, l = 0.299 * _buf[i] + 0.587 * _buf[i + 1] + 0.114 * _buf[i + 2]; if (l < mn) mn = l; if (l > mx) mx = l; }
    if (mx - mn < 5) { run += 6; best = Math.max(best, run); } else run = 0; } return best / H; }
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco), luz0 = lumPts(r0.luzPts); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco), luz1 = lumPts(r.luzPts);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro();
  { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230 && TETO_VISTO()) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); }   // [regra 33]
  if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`);   // [regra 15]
  { const a = _brAnt; if (a && a.cena !== r.cena && t - a.t > 0 && t - a.t < 0.05 && Math.abs(r.brilho - a.b) > 30) r.caixas.push(`CORTE com salto de brilho ${a.b.toFixed(0)} → ${r.brilho.toFixed(0)} (> 30)`); _brAnt = { t, cena: r.cena, b: r.brilho }; }   // [076 revisão · regra 15] brilho dos dois lados do corte
  // [regra 91] a luz atrás de quem recebe precisa somar ≥ 40 de luminância ao fundo (medido com e sem a luz, no mesmo ponto)
  { const best = {}; (r.luzPts || []).forEach((q, i) => { const d = luz1[i] !== null && luz0[i] !== null && luz0[i] !== undefined ? luz1[i] - luz0[i] : null; if (d !== null) best[q.k] = Math.max(best[q.k] ?? -999, d); });
    for (const [k, d] of Object.entries(best)) if (d < 40) r.caixas.push(`LUZ fraca atrás de ${k}: +${d.toFixed(0)} de luminância (< 40)`); r.luz = Object.values(best).map(Math.round); }
  // [regra 94] chão sem textura em > 35% da altura
  { const f = chaoMorto(r.horiz); r.chaoMorto = Math.round(f * 100); if (f > 0.35) r.caixas.push(`CHÃO MORTO: faixa sem textura em ${(f * 100).toFixed(0)}% da altura`); }
  r.camKey = _camKey; if (_partida) r.partida = _partida;
  r.foco.forEach(q => { delete q.F; delete q.rr; }); delete r.luzPts; return r; };
window._cards = cards; window._ev = s => eval(s);   // (depuração)
render(0);
window.READY = true;
