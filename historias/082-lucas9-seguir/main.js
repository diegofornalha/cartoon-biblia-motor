// 082 · Seguir Jesus sem olhar para trás (Lucas 9:51–62) (narração 079_lucas-9-seguir-jesus.mp3, 69,44 s) — estilo Cartoon 3D.
// Sem texto, letras ou números. Nada de fogo do céu, cadáver, caixão ou enterro: "enterrar meu pai" = o homem olha para a CASA dele; "se despedir de casa" = a palma aponta a casa.
// A jornada para Jerusalém vai SEMPRE para a DIREITA da tela (regras 38/104/149: câmera fixa, deslocamento medido na tela); quem segue vai atrás, à esquerda.
// "Raposa tem toca, passarinho tem ninho" = dois INSERTS desenhados no traço dos cartões (regra 127): a raposa entra na toca, o passarinho pousa no ninho (≥ 10% da altura).
// "Quem põe a mão no arado e olha para trás" = a FRASE na moldura dourada (regra 59): o lavrador com as mãos na manopla (o cabo como haste, regra 145), a junta de bois;
//   ele vira o rosto para trás e o sulco ENTORTA (≥ 15% da altura fora da reta, regra 29) até parar.
// Lugares: a estrada (x = 0, com Jerusalém ao longe e a outra aldeia em x ≈ 20…36), a aldeia samaritana (x = 200), os inserts (x = 400), o campo arado (x = 600).
// Base: 079-jeremias (pessoa, ik/ikRamo/gesto/vaiPara, auditoria completa da 079) + regras novas da 082 (auditoria082: direção de tela, animal do insert, cabo e mãos no arado,
//   verbo de olhar, moldura da metáfora, sorriso em fala séria, palma vertical, ombros em T, cotovelo alto, boi cortado, peça proibida). Casos que PRECISAM falhar: testeQuebra() (?teste=…).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 70.24;   // áudio (69,44) + respiro de 0,8 s do render.sh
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
  const g = new THREE.Group(); scene.add(g); NUVENS.push(g); const s = 6 + rnd(i * 5) * 5, base = [0, 200, 400, 600, 24, 220, 615][i % 7];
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
  CASAS_M.push(add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03));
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
  CASAS_M.push(add(scene, mesh(box(x1 - x0 + 0.2, 0.2, d + 0.2), toon('#b8925a')), (x0 + x1) / 2, y0 + h + 0.1, z, 0.03));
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


// ═════════ [082] JERUSALÉM no horizonte: cidade murada clara, com torres e o TEMPLO dourado no meio (lê como "a cidade grande lá longe") ═════════
const CIDADES = [];
function jerusalem(x, z, s = 1.5, y = 0) { add(scene, mesh(esfera(16, 24, 12), toon('#a8b478')), x, y - 8.1, z + 3, 0.04).scale.set(1.7, 0.5, 1.1);   // o morro de Jerusalém (o topo logo abaixo da cidade: [082 revisão] antes a cidade ficava enterrada no morro)
  const G = cidade(x, z, '#efe2c0', s); G.position.y = y; G.userData.nome = 'Jerusalém';
  add(G, mesh(box(2.2 * s, 2.6 * s, 1.6 * s), toon('#f4ecd4')), 0, 1.3 * s, 0, 0.04); add(G, mesh(box(2.4 * s, 0.35 * s, 1.8 * s), toon('#e8b830')), 0, 2.75 * s, 0, 0.03);
  CIDADES.push(G); return G; }

// ═════════ ESTRADA (x = 0): capim, a estrada de terra ao longo de x (z ≈ 0), árvores e pedras ao fundo; JERUSALÉM ao longe, à direita;
//   a "outra aldeia" (x ≈ 20…36): as casas de quem é chamado (o homem 2 em x ≈ 24, o homem 3 em x ≈ 32) ═════════
const ES = 0;
const CASA2 = [ES + 22.0, -3.4], CASA3 = [ES + 29.2, -3.4];
{ chao(ES + 10, -10, 150, 70, capim('#a4ac5c', 34));
  const tr = chaoTx('#d2b47c', 1); tr.repeat.set(60, 1); chao(ES + 10, 0.1, 150, 2.6, tr, 0.015);   // a estrada (1,5 cm acima do capim: regra 49)
  for (const [x, z, s] of [[-7.5, -11, 0.9], [5.5, -10.5, 1.05], [8.2, -9.5, 0.95], [-24, -10, 1.0], [40, -10, 1.0], [46, -9, 0.9]]) arvore(ES + x, z, s);
  for (const [x, z, r, i] of [[-6.8, -4.8, 0.35, 1], [9.4, -3.8, 0.4, 3], [-11, -4.0, 0.3, 0], [16, -4.4, 0.35, 1]]) { const m = rocha(ES + x, z, r, i); m.userData.nome = 'pedra'; SOLTOS.push(m); }
  morros(ES, -46, 9, ['#9aaa6a', '#8a9a62', '#a8b478']);
  jerusalem(ES + 3.0, -86, 2.2, 3.2);
  // a outra aldeia: fachada contínua atrás (sem juntas: regra 109) e as duas casas com PORTA (a casa do pai / a casa da família), um pouco à frente
  fach(ES + 21.8, ES + 37, -8.4, 3.2, 2.4, '#e8bf80', 6);
  for (const [[x, z], cor] of [[CASA2, '#e2b47a'], [CASA3, '#d8a870']]) { casa(x, z, 3.0, 2.6, 2.2, cor);
    add(scene, mesh(box(0.8, 1.65, 0.06), toon('#6a4428')), x + 1.2, 0.83, z + 1.12, 0.02); } }

// ═════════ SAMARIA (x = 200): a aldeia samaritana, um muro baixo de adobe com o PORTÃO (vão) no meio; casas atrás; Jerusalém ao longe à direita ═════════
const SA = 200;
{ chao(SA, -10, 90, 70, capim('#a8ae62', 22));
  const tr = chaoTx('#d6b882', 1); tr.repeat.set(30, 1); chao(SA - 20, 0.4, 60, 2.6, tr, 0.015);
  const adobe = toon('#e2c08a', { map: barro });
  for (const [x0, x1] of [[SA - 9, SA - 1.0], [SA + 1.0, SA + 9]]) add(scene, mesh(box(x1 - x0, 1.15, 0.5), adobe), (x0 + x1) / 2, 0.575, -2.8, 0.03);
  // [082 revisão] o portão é só o VÃO no muro (sem pilares: a quina do pilar passava atrás das cabeças com a câmera alta)
  fach(SA - 16, SA + 16, -9.6, 2.2, 2.4, '#e4ba7e', 10);   // uma fileira BAIXA de casas (sem juntas: regra 109): Jerusalém aparece por cima, no morro
  add(scene, mesh(box(5.2, 1.0, 1.4), adobe), SA - 0.3, 0.5, -4.35, 0.03);   // o terraço atrás do muro (a fila de trás fica em cima dele)
  arvore(SA - 6.5, -4.6, 0.95); arvore(SA + 7.0, -4.8, 1.0);
  morros(SA, -44, 6, ['#9aaa6a', '#a8b478']);
  jerusalem(SA + (window._JX ?? 11.5), -92, 1.3, 3.6); }

// ═════════ A TOCA e o NINHO (x = 400): fundo 3D (capim, morros, céu) e dois INSERTS desenhados no traço dos cartões (regra 127): a raposa entra na toca; o passarinho pousa no ninho ═════════
const TC = 400;
{ chao(TC, -10, 80, 70, capim('#9aae5a', 20)); morros(TC, -40, 6, ['#8aa06a', '#9aaa7a']); }
const pxM = 0.002;   // metros por px dos inserts
function cartaoInsert(wpx, hpx) { const c = canvas(wpx, hpx), t = tex(c), geo = new THREE.PlaneGeometry(wpx * pxM, hpx * pxM); geo.translate(0, hpx * pxM / 2, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); m.visible = false; scene.add(m); return { m, g: c.getContext('2d'), t, w: wpx, h: hpx }; }
// a RAPOSA de perfil, virada para a ESQUERDA, no traço dos cartões (laranja, peito e ponta do rabo brancos, orelhas pontudas, focinho fino, patas escuras)
function desenhaRaposa(g, fx, fy, fase) {
  const ink = INK, lw = 9, laranja = '#e2782a', claro = '#fff4e2', escuro = '#3a2418';
  const pata = (x, ph) => { const a = Math.sin(fase + ph) * 0.4; g.save(); g.translate(x, fy - 120); g.rotate(a); g.beginPath(); g.roundRect(-8, 0, 16, 125, 8); g.fillStyle = escuro; g.fill(); g.lineWidth = lw; g.strokeStyle = ink; g.stroke(); g.restore(); };
  pata(fx + 85, Math.PI); pata(fx - 70, 0);                       // as patas de trás (do outro lado)
  // o rabo peludo (para trás e bem para CIMA) com a ponta branca
  const rabo = () => { g.beginPath(); g.ellipse(88, 0, 108, 50, 0, 0, Math.PI * 2); };
  g.save(); g.translate(fx + 112, fy - 190); g.rotate(-0.95 + 0.06 * Math.sin(fase * 0.5));
  rabo(); g.fillStyle = laranja; g.fill(); g.save(); rabo(); g.clip(); g.beginPath(); g.ellipse(188, 0, 48, 58, 0, 0, Math.PI * 2); g.fillStyle = claro; g.fill(); g.restore();
  rabo(); g.lineWidth = lw; g.strokeStyle = ink; g.stroke(); g.restore();
  // o corpo
  const corpo = () => { g.beginPath(); g.ellipse(fx, fy - 178, 132, 68, 0, 0, Math.PI * 2); };
  corpo(); g.fillStyle = laranja; g.fill(); g.save(); corpo(); g.clip(); g.beginPath(); g.ellipse(fx - 60, fy - 122, 92, 36, 0, 0, Math.PI * 2); g.fillStyle = claro; g.fill(); g.restore();
  corpo(); g.lineWidth = lw; g.strokeStyle = ink; g.stroke();
  pata(fx + 62, 0); pata(fx - 92, Math.PI);                       // as patas da frente (deste lado)
  // a cabeça: o pescoço, as orelhas pontudas, o focinho fino com o nariz preto
  const hx = fx - 150, hy = fy - 250;
  g.beginPath(); g.moveTo(hx + 55, hy + 40); g.lineTo(hx + 95, hy + 110); g.lineTo(hx + 10, hy + 110); g.closePath(); g.fillStyle = laranja; g.fill();
  for (const dx of [10, 52]) { g.beginPath(); g.moveTo(hx + dx - 24, hy - 30); g.lineTo(hx + dx, hy - 108); g.lineTo(hx + dx + 26, hy - 30); g.closePath(); g.fillStyle = laranja; g.fill(); g.lineWidth = lw; g.strokeStyle = ink; g.stroke();
    g.beginPath(); g.moveTo(hx + dx - 11, hy - 38); g.lineTo(hx + dx, hy - 84); g.lineTo(hx + dx + 12, hy - 38); g.closePath(); g.fillStyle = escuro; g.fill(); }
  const cab = () => { g.beginPath(); g.moveTo(hx - 50, hy - 30); g.quadraticCurveTo(hx + 40, hy - 75, hx + 85, hy + 5); g.quadraticCurveTo(hx + 60, hy + 70, hx - 10, hy + 55); g.lineTo(hx - 128, hy + 28); g.quadraticCurveTo(hx - 140, hy + 12, hx - 122, hy + 2); g.closePath(); };
  cab(); g.fillStyle = laranja; g.fill();
  g.save(); cab(); g.clip(); g.beginPath(); g.moveTo(hx - 130, hy + 18); g.quadraticCurveTo(hx - 40, hy + 30, hx + 30, hy + 70); g.lineTo(hx - 130, hy + 70); g.closePath(); g.fillStyle = claro; g.fill(); g.restore();
  cab(); g.lineWidth = lw; g.strokeStyle = ink; g.stroke();
  g.beginPath(); g.ellipse(hx - 128, hy + 10, 15, 12, 0, 0, Math.PI * 2); g.fillStyle = '#1a1010'; g.fill();                       // o nariz
  g.beginPath(); g.ellipse(hx - 18, hy - 10, 11, 14, -0.3, 0, Math.PI * 2); g.fillStyle = '#1a1010'; g.fill();                     // o olho
  g.beginPath(); g.arc(hx - 21, hy - 15, 4, 0, 7); g.fillStyle = '#ffffff'; g.fill(); }
// o insert da TOCA: o barranco de terra com capim por cima, o buraco escuro, a raposa (a parte que passou do meio do buraco não aparece) e a borda de terra por cima dela
const TOCA_C = cartaoInsert(1600, 1200), TOCA_BURACO = [470, 1000, 170, 190], RAPOSA_K = 0.85;   // [082 revisão] buraco do tamanho da raposa inteira (a máscara é o próprio buraco)   // centro x, y, raios do buraco (px)
function desenhaToca(fx, fase) { const { g, w, h } = TOCA_C, [bx, by, brx, bry] = TOCA_BURACO; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
  const morro = () => { g.beginPath(); g.moveTo(-10, h + 10); g.lineTo(-10, 520); g.bezierCurveTo(120, 420, 420, 430, 620, 600); g.bezierCurveTo(760, 720, 820, 900, 900, h + 10); g.closePath(); };
  morro(); g.fillStyle = '#b8895a'; g.fill(); g.save(); morro(); g.clip();
  for (let i = 0; i < 220; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,200,150' : '120,80,45'},${.18 + rnd(i * 3) * .2})`; g.beginPath(); g.ellipse(rnd(i * 7) * 900, 500 + rnd(i * 13) * 700, 6 + rnd(i) * 16, 4 + rnd(i + 1) * 8, 0, 0, 7); g.fill(); }
  g.beginPath(); g.moveTo(-10, 560); g.bezierCurveTo(120, 450, 420, 460, 640, 630); g.lineTo(640, 560); g.bezierCurveTo(420, 400, 120, 400, -10, 500); g.closePath(); g.fillStyle = '#7f9e46'; g.fill(); g.restore();   // o capim por cima
  morro(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 26; i++) { const x = rnd(i * 5) * 640, y = 470 + Math.max(0, x - 300) * 0.4 - rnd(i) * 10; g.strokeStyle = '#5f7f32'; g.lineWidth = 7; g.beginPath(); g.moveTo(x, y + 18); g.lineTo(x + (rnd(i * 3) - 0.5) * 20, y - 22); g.stroke(); }
  // o buraco (escuro, mais escuro no fundo)
  const gr = g.createRadialGradient(bx + 20, by + 10, 10, bx, by, brx); gr.addColorStop(0, '#0e0806'); gr.addColorStop(1, '#3a2416');
  g.beginPath(); g.ellipse(bx, by, brx, bry, 0, 0, Math.PI * 2); g.fillStyle = gr; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  // o chão de terra em frente (a trilha da raposa)
  g.beginPath(); g.moveTo(bx - 40, h); g.quadraticCurveTo(bx + 200, h - 50, w + 10, h - 40); g.lineTo(w + 10, h + 10); g.lineTo(bx - 40, h + 10); g.closePath(); g.fillStyle = 'rgba(150,110,70,.55)'; g.fill();
  // [082 revisão] a raposa some DENTRO do buraco: a máscara tem a forma do buraco (nunca um corte reto)
  g.save(); g.beginPath(); g.rect(bx, 0, w, h); g.ellipse(bx, by, brx, bry, 0, 0, Math.PI * 2); g.clip('nonzero');   // [082 revisão 2] a raposa aparece POR CIMA do buraco escuro...
  g.translate(fx, h - 10); g.scale(RAPOSA_K, RAPOSA_K); g.translate(-fx, -(h - 10)); desenhaRaposa(g, fx, h - 10, fase); g.restore();
  g.save(); g.beginPath(); g.ellipse(bx, by, brx, bry, 0, 0, Math.PI * 2); g.clip(); const sh = g.createLinearGradient(bx + brx * 0.75, 0, bx - brx * 0.35, 0);   // ...e some no ESCURO de dentro da toca (sem corte reto)
  sh.addColorStop(0, 'rgba(14,8,6,0)'); sh.addColorStop(1, 'rgba(14,8,6,1)'); g.fillStyle = sh; g.fillRect(bx - brx, by - bry, brx * 2, bry * 2); g.restore();
  // a borda de terra por cima do buraco (a raposa passa POR BAIXO dela)
  g.beginPath(); g.ellipse(bx, by, brx + 6, bry + 6, 0, Math.PI * 1.02, Math.PI * 1.98); g.lineWidth = 26; g.strokeStyle = '#a87a4c'; g.stroke();
  g.beginPath(); g.ellipse(bx, by, brx + 19, bry + 19, 0, Math.PI * 1.02, Math.PI * 1.98); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  TOCA_C.t.needsUpdate = true; }
// os pontos da raposa no desenho (px) para a AUDIT: a ponta da orelha, o nariz, a ponta do rabo, a pata
const raposaPts = fx => { const fy = TOCA_C.h - 10, K = RAPOSA_K, P = (x, y) => [fx + (x - fx) * K, fy + (y - fy) * K]; return [P(fx - 150 + 52, fy - 250 - 108), P(fx - 150 - 140, fy - 250 + 12), P(fx + 112 + 236 * Math.cos(-0.95), fy - 190 + 236 * Math.sin(-0.95)), P(fx, fy)]; };   // orelha, nariz, ponta do rabo, pata   // orelha, nariz, ponta do rabo, pata
const doInsert = (C, px, py) => C.m.localToWorld(V3((px - C.w / 2) * pxM, (C.h - py) * pxM, 0));

// o PASSARINHO (de perfil, virado para a ESQUERDA): corpo redondo ruivo, peito creme, bico laranja, asas que batem (bate 0..1) ou fechadas
function desenhaPassaro(g, x, y, s, bate, fase) { g.save(); g.translate(x, y); g.scale(s, s); const ink = INK, lw = 9;
  const asa = (frente) => { const a = bate > 0 ? (Math.sin(fase) * 0.9 - 0.2) * bate : 0.15; g.save(); g.translate(10, -10); g.rotate(-a * (frente ? 1 : 0.8));
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(70, -30 - 60 * Math.max(0, a), 120, 10); g.quadraticCurveTo(70, 30, 0, 0); g.closePath(); g.fillStyle = frente ? '#9a4a24' : '#7a3a1c'; g.fill(); g.lineWidth = lw; g.strokeStyle = ink; g.stroke(); g.restore(); };
  asa(false);
  g.beginPath(); g.moveTo(70, 0); g.lineTo(140, -25); g.lineTo(145, 20); g.closePath(); g.fillStyle = '#8a4020'; g.fill(); g.lineWidth = lw; g.strokeStyle = ink; g.stroke();   // o rabo
  g.beginPath(); g.ellipse(10, 0, 78, 60, 0, 0, Math.PI * 2); g.fillStyle = '#c0602e'; g.fill(); g.lineWidth = lw; g.strokeStyle = ink; g.stroke();
  g.save(); g.beginPath(); g.ellipse(10, 0, 78, 60, 0, 0, Math.PI * 2); g.clip(); g.beginPath(); g.ellipse(-30, 35, 60, 40, 0, 0, Math.PI * 2); g.fillStyle = '#f6e2c0'; g.fill(); g.restore();
  g.beginPath(); g.ellipse(10, 0, 78, 60, 0, 0, Math.PI * 2); g.lineWidth = lw; g.strokeStyle = ink; g.stroke();
  g.beginPath(); g.arc(-55, -45, 42, 0, Math.PI * 2); g.fillStyle = '#c0602e'; g.fill(); g.lineWidth = lw; g.strokeStyle = ink; g.stroke();          // a cabeça
  g.beginPath(); g.moveTo(-92, -55); g.lineTo(-128, -42); g.lineTo(-92, -32); g.closePath(); g.fillStyle = '#f0a830'; g.fill(); g.lineWidth = 6; g.strokeStyle = ink; g.stroke();   // o bico
  g.beginPath(); g.arc(-62, -52, 8, 0, 7); g.fillStyle = '#1a1010'; g.fill(); g.beginPath(); g.arc(-64, -55, 3, 0, 7); g.fillStyle = '#fff'; g.fill();
  asa(true); g.restore(); }
// o insert do NINHO: o tronco à esquerda (vem de baixo), o galho, folhas, o NINHO de gravetos no galho e o passarinho que pousa DENTRO dele (a borda da frente do ninho por cima)
const NINHO_C = cartaoInsert(1300, 1700), NINHO_P = [720, 1070];   // o centro da boca do ninho (px)
function desenhaNinho(bx, by, bs, bate, fase) { const { g, w, h } = NINHO_C, [nx, ny] = NINHO_P; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h);
  const casca = '#6a4a30', ink = INK;
  g.beginPath(); g.moveTo(330, h + 10); g.bezierCurveTo(360, 1300, 330, 800, 370, 380); g.lineTo(480, 380); g.bezierCurveTo(450, 800, 480, 1300, 480, h + 10); g.closePath(); g.fillStyle = casca; g.fill(); g.lineWidth = 11; g.strokeStyle = ink; g.stroke();   // o tronco
  g.beginPath(); g.moveTo(450, 1080); g.bezierCurveTo(600, 1130, 800, 1150, 1100, 1110); g.lineTo(1110, 1155); g.bezierCurveTo(800, 1195, 600, 1180, 452, 1140); g.closePath(); g.fillStyle = casca; g.fill(); g.lineWidth = 10; g.stroke();   // o galho
  for (const [x, y, r] of [[420, 300, 150], [600, 240, 130], [270, 420, 110], [770, 330, 110], [1150, 1080, 70], [1210, 1160, 60]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = '#6f9a42'; g.fill(); g.lineWidth = 9; g.strokeStyle = ink; g.stroke(); }   // as folhas
  // o fundo do ninho (atrás do passarinho)
  g.beginPath(); g.ellipse(nx, ny, 175, 60, 0, Math.PI, Math.PI * 2); g.fillStyle = '#5a3a20'; g.fill();
  desenhaPassaro(g, bx, by, bs, bate, fase);
  // a frente do ninho: tigela de gravetos trançados, por cima do corpo do passarinho
  g.beginPath(); g.moveTo(nx - 185, ny); g.bezierCurveTo(nx - 170, ny + 120, nx + 170, ny + 120, nx + 185, ny); g.bezierCurveTo(nx + 100, ny + 22, nx - 100, ny + 22, nx - 185, ny); g.closePath(); g.fillStyle = '#9a7040'; g.fill();
  g.save(); g.clip(); for (let i = 0; i < 26; i++) { const y = ny + 5 + (i % 7) * 15, x0 = nx - 190 + rnd(i) * 60; g.strokeStyle = i % 2 ? '#6a4a24' : '#c49a5a'; g.lineWidth = 7; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo(nx, y + 18 * (rnd(i * 3) - 0.3), x0 + 330, y - 6); g.stroke(); } g.restore();
  g.beginPath(); g.moveTo(nx - 185, ny); g.bezierCurveTo(nx - 170, ny + 120, nx + 170, ny + 120, nx + 185, ny); g.bezierCurveTo(nx + 100, ny + 22, nx - 100, ny + 22, nx - 185, ny); g.closePath(); g.lineWidth = 10; g.strokeStyle = ink; g.stroke();
  for (const dx of [-150, -60, 70, 160]) { g.strokeStyle = '#7a5428'; g.lineWidth = 6; g.beginPath(); g.moveTo(nx + dx, ny + 6); g.lineTo(nx + dx + 30, ny - 18); g.stroke(); }   // gravetos soltos na borda
  NINHO_C.t.needsUpdate = true; }
// os pontos do passarinho (px) para a AUDIT
const passaroPts = (bx, by, bs) => [[bx - 128 * bs, by - 45 * bs], [bx + 145 * bs, by], [bx - 55 * bs, by - 90 * bs], [bx + 10 * bs, by + 60 * bs]];

// ═════════ O CAMPO ARADO (x = 600): a terra lavrada com SULCOS retos (régua), o lavrador, a junta de bois (de 069/080) e o ARADO visto de lado (o cabo como haste: regra 145) ═════════
const AR = 600;
{ const terra = textura('#a8784a', g => { for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(90,55,30,.55)'; g.fillRect(0, i * 64 + 22, 512, 16); g.fillStyle = 'rgba(220,180,130,.35)'; g.fillRect(0, i * 64 + 40, 512, 8); }
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,200,150' : '90,60,35'},${.1 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 8, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 1);
  terra.repeat.set(12, 6);
  chao(AR, -10, 80, 70, capim('#a0ae5c', 20)); terra.repeat.set(6, 6); chao(AR - 7.85, -0.5, 12.3, 16, terra, 0.012);   // a parte JÁ ARADA fica atrás (à esquerda) de onde ele começa
  chao(AR + 6.15, -0.5, 15.7, 16, chaoTx('#b88a5a', 6), 0.012);   // [082 revisão] à frente da relha, a terra AINDA LISA (sem sulcos)
  for (const [x, z, s] of [[-12, -14, 1.0], [-5, -16, 0.95], [9, -15, 1.05], [16, -13, 0.9]]) arvore(AR + x, z, s);
  morros(AR, -44, 7, ['#9aaa6a', '#8a9a62']); }
function elip(rx, ry, rz, ws = 18, hs = 12) { const g = new THREE.SphereGeometry(1, ws, hs); g.scale(rx, ry, rz); return g; }
// ——— BOI (de 069/080): corpo, pescoço, cabeça com chifres, quatro pernas grossas que giram com a distância andada ———
function criaBoi(cor, cor2) {
  const G = new THREE.Group(); scene.add(G); const mt = toon(cor), mt2 = toon(cor2), chifre = toon('#efe6cc'), casco = toon('#3a2a22');
  add(G, new THREE.Mesh(elip(0.88, 0.46, 0.42), mt), 0, 1.0, 0, 0.035);
  add(G, new THREE.Mesh(elip(0.34, 0.30, 0.30), mt), 0.72, 1.18, 0, 0.03);
  const cab = new THREE.Group(); cab.position.set(1.02, 1.08, 0); G.add(cab);
  add(cab, new THREE.Mesh(elip(0.26, 0.2, 0.19), mt), 0.06, 0, 0, 0.03);
  add(cab, new THREE.Mesh(elip(0.14, 0.13, 0.16), mt2), 0.27, -0.1, 0, 0.025);
  for (const s of [-1, 1]) {
    const ch = add(cab, new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.30, 8), chifre), 0.0, 0.2, s * 0.17, 0.012); ch.rotation.set(s * 0.9, 0, 0.25);
    const or = add(cab, new THREE.Mesh(elip(0.1, 0.045, 0.05), mt), -0.06, 0.08, s * 0.22, 0.012); or.rotation.y = s * 0.5;
    add(cab, new THREE.Mesh(esfera(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.2, 0.06, s * 0.14, 0);
  }
  const pernas = [];
  for (const [px, pz] of [[0.58, 0.22], [0.58, -0.22], [-0.58, 0.22], [-0.58, -0.22]]) { const pg = new THREE.Group(); pg.position.set(px, 0.82, pz); G.add(pg);
    add(pg, new THREE.Mesh(cil(0.11, 0.09, 0.74, 10), mt), 0, -0.37, 0, 0.025); add(pg, new THREE.Mesh(cil(0.1, 0.11, 0.1, 10), casco), 0, -0.77, 0, 0.012); pernas.push(pg); }
  const rabo = add(G, new THREE.Mesh(cil(0.025, 0.025, 0.6, 6), mt), -0.9, 0.82, 0, 0.01); rabo.rotation.z = -0.2;
  add(G, new THREE.Mesh(elip(0.05, 0.09, 0.05), toon('#3a2a22')), -0.96, 0.5, 0, 0.01);
  G.userData = { pernas, cab }; G.visible = false; return G; }
// a JUNTA inteira num grupo só (origem = a ponta da relha no chão; +x = para a frente): os dois bois, a canga sobre o pescoço, o timão, a relha e a RABIÇA com a manopla
//   (a manopla ao longo de x, no plano da imagem: o cabo vira haste, nunca um quadradinho no peito — regra 145, solução da 080)
const ESC_BOI = 0.52, X_BOI = 1.0, X_CANGA = X_BOI + 0.72 * ESC_BOI, Y_CANGA = 1.16 * ESC_BOI + 0.2;
const RAB_BOT = V3(0.18, 0.0, 0), RAB_TOP = V3(-0.5, 0.67, 0), BARRA_W = 0.3, BARRA_D = V3(1, 0, (window._BDZ ?? 1)).normalize();   // a manopla na DIAGONAL (meio de lado nos dois planos: nunca de ponta para a câmera, regra 145)
const JUNTA = new THREE.Group(); scene.add(JUNTA); JUNTA.name = 'arado';
const BOIS = [criaBoi('#9a6a42', '#e8d8c0'), criaBoi('#c8b498', '#f2e8d8')];
const ARADO = new THREE.Group(); JUNTA.add(ARADO); ARADO.name = 'arado';
{ BOIS.forEach((b, i) => { JUNTA.attach(b); b.position.set(X_BOI, 0, i ? 0.3 : -0.3); b.scale.setScalar(ESC_BOI); b.visible = true; });
  const mad = toon('#8a5a2e');
  const C = V3(X_CANGA, Y_CANGA, 0), O = V3(0.02, 0.08, 0), L = C.distanceTo(O), ang = Math.atan2(C.y - O.y, C.x - O.x);
  const tim = add(ARADO, mesh(box(L, 0.08, 0.08), mad), (C.x + O.x) / 2, (C.y + O.y) / 2, 0, 0.015); tim.rotation.z = ang;
  add(ARADO, mesh(box(0.55, 0.07, 0.07), toon('#6a6a72')), 0.05, 0.08, 0, 0.012).rotation.z = -0.25;   // a relha (ferro)
  const RL = RAB_TOP.distanceTo(RAB_BOT), rz = Math.atan2(-(RAB_TOP.x - RAB_BOT.x), RAB_TOP.y - RAB_BOT.y);
  const rab = add(ARADO, mesh(box(0.07, RL, 0.07), mad), (RAB_BOT.x + RAB_TOP.x) / 2, (RAB_BOT.y + RAB_TOP.y) / 2, 0, 0.012); rab.rotation.z = rz;   // a rabiça (o cabo)
  add(ARADO, mesh(box(2 * BARRA_W + 0.12, 0.07, 0.07), mad), RAB_TOP.x, RAB_TOP.y, 0, 0.012).rotation.y = Math.atan2(-BARRA_D.z, BARRA_D.x);   // a manopla
  const canga = add(JUNTA, mesh(box(0.14, 0.12, 0.95), mad), X_CANGA, Y_CANGA, 0, 0.02); canga.name = 'canga'; JUNTA.userData.canga = canga;
  for (const s of [-1, 1]) for (const d of [-0.1, 0.1]) add(canga, mesh(box(0.035, 0.17, 0.035), toon('#6a4022')), 0, 0.12, s * 0.3 + d, 0.008);   // os pinos PARA CIMA (regra 62)
  JUNTA.visible = false; }
const XG = RAB_TOP.x, ZE = -0.07;   // o cartão do lavrador na linha da manopla, um pouco ATRÁS do arado (o cabo fica entre ele e a câmera, à vista)
// o SULCO: fita de terra escura atrás da relha, pelo caminho que a junta fez (reta → torta quando ele olha para trás)
const SULCO_N = 80;
const SULCO = (() => { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SULCO_N * 2 * 3), 3));
  const idx = []; for (let i = 0; i < SULCO_N - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } geo.setIndex(idx);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#4a2c16', side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, fog: false })); m.name = 'sulco'; m.visible = false; m.frustumCulled = false; scene.add(m); return m; })();
const BORDA_SULCO = (() => { const m = SULCO.clone(); m.geometry = SULCO.geometry.clone(); m.material = new THREE.MeshBasicMaterial({ color: '#d8b080', side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, fog: false }); m.frustumCulled = false; m.visible = false; scene.add(m); return m; })();
function poeSulco(pts) { for (const [m, w, dy] of [[SULCO, 0.13, 0.056], [BORDA_SULCO, 0.24, 0.05]]) { const a = m.geometry.attributes.position;
    for (let i = 0; i < SULCO_N; i++) { const P = pts[Math.min(pts.length - 1, Math.round(i / (SULCO_N - 1) * (pts.length - 1)))], Q = pts[Math.min(pts.length - 1, Math.round(i / (SULCO_N - 1) * (pts.length - 1)) + 1)] || P, R0 = pts[Math.max(0, Math.round(i / (SULCO_N - 1) * (pts.length - 1)) - 1)];
      const dx = Q.x - R0.x, dz = Q.z - R0.z, L = Math.hypot(dx, dz) || 1, nx = -dz / L * w, nz = dx / L * w;
      a.setXYZ(i * 2, P.x + nx, dy, P.z + nz); a.setXYZ(i * 2 + 1, P.x - nx, dy, P.z - nz); }
    a.needsUpdate = true; m.geometry.computeBoundingBox(); m.geometry.computeBoundingSphere(); m.visible = true; } }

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


// ——— personagens: Jesus e os discípulos (as mesmas roupas de 067/077), os dois mensageiros (André e Filipe), os samaritanos do portão,
//     os três que querem seguir (o que jura, o do pai, o da casa) e o LAVRADOR da frase (só dentro da moldura dourada) ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  tiago: { pele: '#d0a07a', manto: '#6a4a7a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  joao: { pele: '#e2b48c', manto: '#a8503a', barra: '#e6d3b0', cabelo: '#3a2418', estilo: 'longo' },
  andre: { pele: '#d0a07a', manto: '#3d7f86', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  filipe: { pele: '#e2b48c', manto: '#4a7ab0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  sam1: { pele: '#c08e66', manto: '#8a6a3a', barra: '#e8d8b0', faixa: '#4a3020', cabelo: '#2a1a12', estilo: 'curto', barba: '#2a1a12', capuz: '#d8c8a0' },
  sam2: { pele: '#b98a62', manto: '#5a6a8a', faixa: '#2a2a3a', cabelo: '#4a3a2a', estilo: 'curto', barba: '#8a7a6a', capuz: '#c8b088', rugas: true },
  sam3: { pele: '#c99a72', manto: '#9a4a3a', faixa: '#3a2018', cabelo: '#1a1210', estilo: 'curto', barba: '#1a1210' },
  sam4: { pele: '#a8724e', manto: '#6a8a5a', faixa: '#2a3a1e', cabelo: '#1a1210', estilo: 'longo', capuz: '#e0c890', cilios: true },
  sam5: { pele: '#d0a07a', manto: '#7a6a9a', faixa: '#3a2a4a', cabelo: '#5a4030', estilo: 'curto', barba: '#5a4030', capuz: '#e8dcc0' },
  sam6: { pele: '#b98a62', manto: '#c8a050', faixa: '#5a3a1a', cabelo: '#2a1a12', estilo: 'longo', capuz: '#8a4a3a', cilios: true },
  homem1: { pele: '#d9a87e', manto: '#2e5aa0', barra: '#e8b830', faixa: '#e8b830', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  homem2: { pele: '#c9966c', manto: '#7a8a3a', barra: '#efe0b8', faixa: '#4a3a1a', cabelo: '#2a1a12', estilo: 'curto' },
  homem3: { pele: '#b98a62', manto: '#b0703a', barra: '#f2dca4', faixa: '#5a2e1a', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  lavrador: { pele: '#c08e66', manto: '#a89060', faixa: '#5a3a20', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418', capuz: '#e8dcc0' },
};
const LARGO = {};
const HD = { jesus: 2.4, pedro: 1.6, tiago: 2.0, joao: 2.2, andre: 1.6, filipe: 1.6, sam1: 1.8, sam2: 1.8, sam3: 1.4, sam4: 1.4, sam5: 1.4, sam6: 1.4, homem1: 1.9, homem2: 2.2, homem3: 1.9, lavrador: 1.9 };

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
const B = (t, s) => blinkAt(t, s) && !pertoChave(t) && t - _planoA >= 0.2;   // [082 revisão · regra 66] nunca pisca de [início − 0,3, fim + 0,3] de uma palavra-chave, nem nos primeiros 0,2 s de um plano   // [073 · regra 66] nunca pisca a ±0,3 s de uma palavra-chave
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
function extObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  return Math.max(Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2, Math.max(0, Math.min(1, x1) - Math.max(-1, x0)) / 2); }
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
  if (_transf) { const { nome, objs, P0, P, naPalavra, fim } = _transf, al = _transf.linha ? extObj(objs) : altObj(objs);   // [082] uma LINHA riscada (o sulco) ocupa o quadro pela maior extensão na tela (altura ou largura)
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
  if (pertoChave(_t) || _t - _planoA < 0.2) for (const k of Object.keys(_pose)) if (cards[k].m.visible && (_pose[k] || {}).blink) res.caixas.push(`${k} PISCA perto da palavra-chave ou no início do plano (${_t.toFixed(2)} s)`);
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
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (b.mao[1] > 585 && b.mao[1] < 700 && (b.cot[0] - b.sh[0]) * sd > 30 && (b.cot[0] - b.mao[0]) * sd > 20) q[k + sd] = 1; } }   // [082 revisão] mais rigoroso: cotovelo 30 px para fora já conta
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
  auditoria082(res, vis);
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
const peito = k => gesto(PEITO_I, k);   // [082 revisão] pelo caminho por dentro do gesto()
const PEITO_DR = { ...SOLTO_O, ...ikRamo(1, 328, 458, 1) };                         // a mão DIREITA no peito (espelho)
const peitoD = k => gesto(PEITO_DR, k);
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
function auditoria082(res, vis) {   // [079] regras da 079 (cópia) + [082] regras novas no fim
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
    const lim = _foco.includes(k) && (_semSorriso.includes(k) || _grupo) ? 0.15 : 0.30;   // [082 revisão 2] quem FAZ o verbo (os que barram) fica ≤ 15% coberto
    if (area > 0 && cob / area > lim) res.caixas.push(`${k} MEIO ESCONDIDO (${(cob / area * 100).toFixed(0)}% coberto, regra 105)`); }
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
  // (K · regras 128/139) close (altura mínima ≥ 40%): coluna de luz cujo eixo passa dentro da largura da cabeça = ANTENA; peça do horizonte (cidade, árvore, nuvem)
  //   com o topo a menos de 3% da altura do topo da cabeça, na largura dela = COROA
  if (_alt >= 0.4) for (const k of _foco) { if (!cards[k].m.visible) continue; const ch = cabecaTela(k), T = topoCartao(k), yT = proj(T.x, T.y, T.z)[1], Pm = cards[k].m.position, pesFora = proj(Pm.x, Pm.y, Pm.z)[1] < -1;
    if (pesFora) for (const C of CILS) { if (!C.G.visible || C.o < 0.05) continue; const ax = proj(C.G.position.x, T.y, C.G.position.z)[0]; if (Math.abs(ax - ch.x) < ch.rx) { res.caixas.push(`COLUNA no close passa pela cabeça de ${k} (antena, regra 128)`); break; } }
    for (const o of [...PECAS()]) { if (!visivel(o)) continue; const r = rectTela(o); if (!r) continue; if (r.x1 > ch.x - ch.rx && r.x0 < ch.x + ch.rx && Math.abs(r.y1 - yT) < 0.06) { res.caixas.push(`${o.userData.nome || 'peça'} do horizonte encosta no topo da cabeça de ${k} (coroa, regra 139)`); break; } } }
  // (L · regra 80) ninguém além de quem recebe dentro do CONE da luz (rosto na faixa da coluna, na tela)
  for (const b of _bencaos) { const C = b.C; if (!C.G.visible || C.o < 0.3) continue; for (const [k] of vis) { if (k === b.quem) continue; const F = rostoCartao(k), q = proj(F.x, F.y, F.z), ax = proj(C.G.position.x, F.y, C.G.position.z)[0];
    const rx = C.r / cam.position.distanceTo(V3(C.G.position.x, F.y, C.G.position.z)) / Math.tan(cam.fov * Math.PI / 360) / (W / H), ch = cabecaTela(k);
    if (Math.abs(q[0] - ax) < rx + ch.rx * 0.6 && cam.position.distanceTo(F) > cam.position.distanceTo(V3(C.G.position.x, F.y, C.G.position.z)) - 0.2) res.caixas.push(`rosto de ${k} dentro do cone de luz de ${b.quem}`); } }


  // ——— [082] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (DT · regras 38/104/149) DIREÇÃO DE TELA: quem anda no plano (_partida) se desloca, NA TELA, no sentido da jornada (DIR[_dirKey]); o audit.mjs confere ≥ 1/3 e a câmera fixa
  if (_dirKey) for (const [k, x] of Object.entries({ ...(_partida || {}), ...(_anda || {}) })) { const id = _cena + '|' + k; if (!(id in _dirIni) || _t < _dirIni[id].t - 1e-6) _dirIni[id] = { x, t: _t }; const dx = x - _dirIni[id].x;
    if (Math.abs(dx) > 0.08 && Math.sign(dx) !== DIR[_dirKey]) res.caixas.push(`DIREÇÃO DE TELA de ${k} invertida (${_dirKey}: ${dx > 0 ? 'direita' : 'esquerda'})`); }
  // (AN · regras 8/27/107) o ANIMAL do insert (raposa, passarinho): ≥ 10% da altura e INTEIRO no quadro (os pontos que ainda estão fora da toca); na palavra ele já CHEGOU
  if (_animal) { const { nome, pts, chegou, palavra } = _animal, qs = pts.map(P => proj(P.x, P.y, P.z)), ys = qs.map(q => q[1]), alt = (Math.max(...ys) - Math.min(...ys)) / 2;
    if (alt < 0.10) res.caixas.push(`ANIMAL ${nome} com ${(alt * 100).toFixed(0)}% da altura (< 10%)`);
    if (qs.some(q => q[2] >= 1 || Math.abs(q[0]) > 0.97 || Math.abs(q[1]) > 0.97)) res.caixas.push(`ANIMAL ${nome} cortado pela borda`);
    if (_t >= palavra && !chegou) res.caixas.push(`ANIMAL ${nome} ainda não chegou na palavra (${palavra.toFixed(2)} s)`); }
  // (CB · regra 145) o cabo do arado, de perto, aparece como HASTE: ≥ 10% da altura na tela (do pé da rabiça até a manopla)
  if (_cabo && visivel(ARADO)) { ARADO.updateMatrixWorld(true); const a = ARADO.localToWorld(RAB_TOP.clone()), b = ARADO.localToWorld(RAB_BOT.clone()), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z), L = Math.hypot((qa[0] - qb[0]) * W / H, qa[1] - qb[1]) / 2;
    if (L < 0.10) res.caixas.push(`CABO do arado com ${(L * 100).toFixed(0)}% da altura (< 10%: regra 145)`); }
  // (MA · regra 16) as mãos do lavrador NA manopla (≤ 2,5% da largura das duas pontas da manopla, na tela)
  if (_maoArado && cards.lavrador.m.visible && _pose.lavrador) { const po = _pose.lavrador; ARADO.updateMatrixWorld(true);
    const pts = [-1, 1].map(s => { const P = ARADO.localToWorld(RAB_TOP.clone().addScaledVector(BARRA_D, s * BARRA_W)); return proj(P.x, P.y, P.z); }), ms = [-1, 1].map(sd => { const [u, v] = bracoPos(po.arms, sd).mao, P = poseCartao('lavrador', u, v); return proj(P.x, P.y, P.z); });
    for (const m of ms) { const d = Math.min(...pts.map(p => Math.hypot(m[0] - p[0], (m[1] - p[1]) * H / W) / 2)); if (d > 0.025) { res.caixas.push(`MÃO do lavrador longe da manopla (${(d * 100).toFixed(1)}% da largura)`); break; } } }
  // (OL · regra 131) verbo de OLHAR: depois de 'desde', o rosto de k vira para o alvo (look com o sinal do alvo na tela e |look| ≥ 0,4)
  if (_olha && _t >= _olha.desde && proj(_olha.alvo.x, _olha.alvo.y, _olha.alvo.z)[2] >= 1) res.caixas.push(`OLHAR: o alvo de ${_olha.k} (${_olha.nome}) está ATRÁS da câmera: o lado na tela sai invertido`);
  if (_olha && _t >= _olha.desde && cards[_olha.k].m.visible) { const po = _pose[_olha.k] || {}, F = rostoCartao(_olha.k), a = proj(F.x, F.y, F.z)[0], b = proj(_olha.alvo.x, _olha.alvo.y, _olha.alvo.z)[0], s = Math.sign(b - a);
    if ((po.look || 0) * s < 0.4) res.caixas.push(`OLHAR: ${_olha.k} não olha para ${_olha.nome} (look ${(po.look || 0).toFixed(2)})`); }
  // (MO · regra 59) a frase do ARADO (o lavrador) só aparece DENTRO da moldura dourada
  if (cards.lavrador.m.visible && !VINHETA.visible) res.caixas.push('METÁFORA do arado sem a moldura dourada (regra 59)');
  // (SS · tom) sem sorriso em quem fala do pai / da casa, em quem recusa e em quem leva bronca
  for (const k of _semSorriso) if (cards[k].m.visible && SORRI.includes((_pose[k] || {}).e)) res.caixas.push(`${k} SORRI ('${_pose[k].e}') numa fala séria`);
  // (PV · regra 75) quem FALA gesticula com a palma PARA CIMA (palma vertical = "pare/oi"), fora do gesto de "não" declarado
  for (const k of _falam) if (cards[k].m.visible && (_pose[k] || {}).palmas) res.caixas.push(`PALMA VERTICAL de ${k} falando (regra 75)`);
  // (T · regra 132) OMBROS EM T: cotovelo na altura do ombro (v < 480) com a mão perto do ombro (|v − 455| < 70) e para fora do tronco
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue; for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd);
    if (b.cot[1] < 480 && Math.abs(b.mao[1] - 455) < 70 && (b.cot[0] - b.sh[0]) * sd > 40) res.caixas.push(`${k}: OMBRO EM T (cotovelo ${b.cot.map(Math.round)}, mão ${b.mao.map(Math.round)})`); } }
  // (BC · regra 3) gesto perto da cabeça: mão acima do ombro (v < 455) com o cotovelo ACIMA do ombro = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue; for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (b.mao[1] < 455 && b.cot[1] < 455 && Math.hypot(b.mao[0] - 300, b.mao[1] - 275) < 215) res.caixas.push(`${k}: cotovelo acima do ombro num gesto alto perto da cabeça (regra 3)`); } }
  // (CL · regras 132/139) num CLOSE (altura mínima ≥ 40%), nenhuma peça do cenário (árvore, pedra, nuvem, cidade) encosta no contorno da cabeça de quem está no _foco
  if (_alt >= 0.4) for (const k of _foco) { if (!cards[k].m.visible) continue; const ch = cabecaTela(k);
    for (const o of PECAS()) { if (!visivel(o)) continue; const r = rectTela(o); if (!r) continue; const dx = Math.max(r.x0 - ch.x, 0, ch.x - r.x1), dy = Math.max(r.y0 - ch.y, 0, ch.y - r.y1);
      if ((dx / (ch.rx * 1.25)) ** 2 + (dy / (ch.ry * 1.25)) ** 2 < 1) { res.caixas.push(`${o.userData.nome || 'peça'} encosta na cabeça de ${k} no close (regra 132)`); break; } } }
  // (BO · regra 69/062) BOI cortado pela borda (inteiro ou fora)
  for (const b of BOIS) if (visivel(b) && cortadoBorda(b)) { res.caixas.push('BOI cortado pela borda'); break; }
  // ——— [082 revisão] regras novas da revisão ———
  // (ME · regra 156) MÃO a menos de 5% da borda (em TODO quadro do caminho do gesto, não só na pose final), para quem tem o tronco dentro do quadro
  for (const [k] of vis) { const C = poseCartao(k, 300, 560), qc = proj(C.x, C.y, C.z); if (qc[2] >= 1 || Math.abs(qc[0]) > 1 || Math.abs(qc[1]) > 1) continue;
    for (const Hm of (_maos[k] || [])) { const q = proj(Hm.x, Hm.y, Hm.z); if (q[2] < 1 && (Math.abs(q[0]) > 0.9 || q[1] > 0.95 || q[1] < -0.97)) { if (q[1] < -0.97) continue; res.caixas.push(`MÃO de ${k} a menos de 5% da borda (x ${q[0].toFixed(2)}, y ${q[1].toFixed(2)})`); break; } } }
  // (AP · regras 3/58) APONTAR para um lugar: a mão fica a ≤ 30° da linha ombro → alvo (na tela) e o cotovelo abaixo do ombro
  if (_apontaDir && _t >= _apontaDir.desde && cards[_apontaDir.k].m.visible && _pose[_apontaDir.k]) { const { k, side, alvo } = _apontaDir, b = bracoPos(_pose[k].arms, side), S0 = poseCartao(k, b.sh[0], b.sh[1]), Hm = poseCartao(k, b.mao[0], b.mao[1]);
    const s0 = proj(S0.x, S0.y, S0.z), h0 = proj(Hm.x, Hm.y, Hm.z), a0 = proj(alvo.x, alvo.y, alvo.z), v1 = [(h0[0] - s0[0]) * W, (h0[1] - s0[1]) * H], v2 = [(a0[0] - s0[0]) * W, (a0[1] - s0[1]) * H];
    const ang = Math.acos(clamp((v1[0] * v2[0] + v1[1] * v2[1]) / (Math.hypot(...v1) * Math.hypot(...v2) || 1), -1, 1)) * 180 / Math.PI;
    if (ang > 30) res.caixas.push(`APONTA errado: a mão de ${k} está a ${ang.toFixed(0)}° da linha ombro→${_apontaDir.nome}`);
    if (b.cot[1] < 455) res.caixas.push(`APONTA com o cotovelo acima do ombro (${k})`); }
  // (CG · regra 109/139) a CANGA (com os pinos) nunca encosta na silhueta da cabeça de ninguém
  { const cg = JUNTA.userData.canga; if (cg && visivel(cg)) { const r = rectTela(cg); if (r) for (const [k] of vis) { const ch = cabecaTela(k), dx = Math.max(r.x0 - ch.x, 0, ch.x - r.x1), dy = Math.max(r.y0 - ch.y, 0, ch.y - r.y1);
    if ((dx / (ch.rx * 1.15)) ** 2 + (dy / (ch.ry * 1.15)) ** 2 < 1) { res.caixas.push(`CANGA encosta na cabeça de ${k}`); break; } } } }
  // (PO · regras 68/138) casa ou telhado cortado pela borda deixando só uma FATIA fina (< 8% da largura): parece poste ou mastro
  for (const m of CASAS_M) { if (!visivel(m)) continue; const r = rectTela(m); if (!r) continue; const x0 = Math.max(-1, r.x0), x1 = Math.min(1, r.x1); if (x1 <= x0 || r.y1 < -1 || r.y0 > 1) continue;
    if ((r.x0 < -1 || r.x1 > 1) && (x1 - x0) / 2 < 0.08) { res.caixas.push(`FATIA de casa na borda (${((x1 - x0) / 2 * 100).toFixed(0)}% da largura: parece poste)`); break; } }
  // (G2 · regra 113) palavra de GRUPO: nenhum aldeão some entre os planos do mesmo lugar (Filipe e os samaritanos continuam)
  for (const k of _devemEstar) if (!cards[k].m.visible) res.caixas.push(`${k} sumiu do lugar (estava no plano anterior)`);
  // (CA · conteúdo) "enterrar meu pai": nada de caixão, cova ou corpo (nenhuma peça com esse nome existe; a casa e a porta são o símbolo)
  scene.traverse(o => { if (o.visible && /caix|cova|corpo|morto/i.test(o.name || '')) res.caixas.push(`peça proibida à vista: ${o.name}`); });
}


// ——— ambientes · [regra 111] TABELA DE LUMINÂNCIA por ambiente (brilho médio do quadro, medido no render; nenhum corte > 30, janela de 0,5 s ≤ 30) ———
//   estrada (dia) · samaria (dia) · inserts (campo) · arado (lembrança dourada, com a moldura) · tarde (fim): os valores medidos ficam em LUM_MEDIDA, logo abaixo
Object.assign(AMB, {
  estrada: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#7a6a50', hi: 1.8, kc: '#fff0d8', ki: 1.5, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  samaria: { top: '#3f82dc', hor: '#d2e8f6', hs: '#fff2e0', hg: '#7a6a50', hi: 1.8, kc: '#fff0d4', ki: 1.5, luz: '#fff6ea', fog: '#eedcc0', nuv: '#ffffff' },
  campo: { top: '#4a8ee0', hor: '#c8e4fa', hs: '#fff6e6', hg: '#7a6a50', hi: 1.65, kc: '#fff0d0', ki: 1.38, luz: '#fff8ee', fog: '#eee0c4', nuv: '#ffffff' },
  lembranca: { top: '#7a70cc', hor: '#fcd08a', hs: '#fff4dc', hg: '#a8886a', hi: 2.3, kc: '#ffe0b0', ki: 1.7, luz: '#ffe6bc', fog: '#c89060', nuv: '#e0a080' },
  campoTarde: { top: '#4a8ee0', hor: '#c8e4fa', hs: '#ffe2c0', hg: '#6a5444', hi: 1.75, kc: '#ffc080', ki: 1.5, luz: '#fff0dc', fog: '#e8c8a0', nuv: '#ffe8d0' },   // o dia passa pela LUZ (quente e baixa); o céu não muda de cor (regra 23)
});
const LUM_MEDIDA = {};   // preenchida depois do 1º render de conferência (ver o fim do arquivo)
// [regras 66/122/158] palavras-chave e instantes de ação: nenhuma piscada programada a ±0,3 s
const KEYS = [1.68, 2.12, 2.72, 3.84, 4.40, 5.76, 6.64, 7.52, 8.24, 8.96, 9.52, 10.80, 12.24, 12.72, 13.52, 14.88, 16.12, 16.48, 17.44, 18.24, 20.16, 20.64, 21.00,
  22.44, 23.28, 24.04, 24.72, 25.84, 27.76, 28.64, 30.32, 31.04, 31.52, 31.96, 32.80, 33.12, 34.72, 36.00, 36.72, 37.32, 37.96, 39.49, 40.40, 40.80, 42.28, 43.60,
  45.92, 46.40, 47.44, 49.44, 49.92, 50.60, 51.92, 52.80, 53.36, 54.56, 55.12, 56.83, 57.44, 57.92, 58.56, 59.28, 62.12, 63.64, 64.40, 65.76, 66.16, 66.80, 68.08, 68.76];
// [082 revisão] o intervalo de cada palavra-chave (início, fim), do .json: nenhuma piscada de início − 0,3 até fim + 0,3
const KEYS_IF = [[1.68, 1.84], [2.12, 2.40], [2.72, 3.52], [3.84, 4.16], [4.40, 4.64], [5.76, 6.32], [6.64, 7.28], [7.52, 8.16], [8.24, 8.40], [8.96, 9.28], [9.52, 9.92], [10.80, 11.76], [12.24, 12.64], [12.72, 13.20], [13.52, 14.00], [14.88, 16.00], [16.12, 16.40], [16.48, 16.80], [17.44, 18.00], [18.24, 18.64], [20.16, 20.40], [20.64, 20.80], [21.00, 21.20], [21.44, 21.76], [22.44, 23.20], [23.28, 23.84], [24.04, 24.64], [24.72, 25.12], [25.84, 26.24], [27.76, 28.16], [28.64, 29.52], [30.32, 30.72], [31.04, 31.28], [31.52, 31.68], [31.96, 32.24], [32.80, 33.04], [33.12, 33.68], [34.72, 35.52], [36.00, 36.40], [36.72, 37.04], [37.32, 37.68], [37.96, 38.56], [39.49, 39.60], [40.40, 40.72], [40.80, 41.84], [42.28, 42.64], [43.60, 44.24], [45.92, 46.16], [46.40, 47.04], [47.44, 47.76], [49.44, 49.84], [49.92, 50.24], [50.60, 51.36], [51.92, 52.24], [52.80, 53.16], [53.36, 53.84], [54.56, 54.88], [55.12, 56.00], [56.83, 57.04], [57.44, 57.76], [57.92, 58.40], [58.56, 58.72], [59.28, 60.16], [62.12, 62.64], [63.64, 64.32], [64.40, 64.72], [65.76, 66.08], [66.16, 66.64], [66.80, 67.52], [68.08, 68.48], [68.76, 69.52]];
const pertoChave = t => KEYS.some(k => Math.abs(t - k) <= 0.32) || KEYS_IF.some(([a, b]) => t >= a - 0.3 && t <= b + 0.3);
let _planoA = 0;
// quem a frase cita entra no _foco (regra 52)
const CITA = [
  [2.12, 3.55, ['jesus']],                 // "Jesus ir pra Jerusalém"
  [12.05, 15.95, ['sam1', 'sam2']],        // "eles barraram geral"
  [16.12, 19.20, ['tiago', 'joao']],       // "Tiago e João ficaram possuídos"
  [22.44, 24.70, ['jesus']],               // "e Jesus: não, para"
  [30.32, 31.45, ['homem1']],              // "apareceu quem jurou"
  [33.84, 35.00, ['jesus']],               // "e Jesus foi bem seco"
  [42.28, 44.25, ['jesus', 'homem2']],     // "ele chamou outra pessoa"
  [47.16, 51.35, ['jesus']],               // "Jesus cortou"
  [51.68, 53.95, ['homem3']],              // "alguém pediu"
];
const VESTIDO = {};   // (ninguém é revestido nesta história; o bloco da AUDIT fica)
const SEED = { jesus: 1, pedro: 3, tiago: 5, joao: 7, andre: 9, filipe: 11, sam1: 13, sam2: 15, sam3: 17, sam4: 19, sam5: 29, sam6: 31, homem1: 21, homem2: 23, homem3: 25, lavrador: 27 };
const vesteDe = () => 0;
const ambiente3 = (a, m, b, k) => k < 0.5 ? ambiente(a, m, k * 2) : ambiente(m, b, k * 2 - 1);
const TETO_VISTO = () => _fora;
const DIR = { jornada: 1 };   // [regra 104] a jornada para Jerusalém (Jesus, os discípulos, os mensageiros e o lavrador da frase) vai sempre para a DIREITA da tela
let _anda = null, P_ = null, L = '#ffffff', _maoArado = false, _apontaDir = null, _devemEstar = [], _dirKey = null, _animal = null, _cabo = false, _olha = null, _semSorriso = [], _falam = [];
const _dirIni = {};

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
// [082 · regra 165] decidido pela projeção de TODOS os quadros do plano (a cada 1/30 s), com o resultado guardado por plano
const _soltosCache = {};
function soltosDoPlano(a, b, cf) { const key = _cena + '|' + a.toFixed(3) + '|' + b.toFixed(3); let fora = _soltosCache[key];
  if (!fora) { fora = new Set(); const n = Math.max(6, Math.ceil((b - a) * 30)); for (let i = 0; i <= n; i++) { cf(lerp(a + 1e-3, b - 1e-3, i / n)); for (const o of PECAS()) if (!o.userData.fixo && !o.userData.podeCortar && cortadoBorda(o)) fora.add(o); } _soltosCache[key] = fora; }
  for (const o of fora) o.visible = false; }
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
    const E0 = ba.cot, a10 = Math.atan2(E0[0] - OMBRO[sd], E0[1] - 455), f0 = Math.atan2(ba.mao[0] - E0[0], ba.mao[1] - E0[1]);
    const a1 = 0, E = [OMBRO[sd], 455 + 120];   // [082 revisão] o cotovelo vem para DEBAIXO do ombro (colado ao corpo) enquanto o antebraço sobe: a mão passa pela barriga, nunca pelo quadril
    let qx = sd < 0 ? Math.min(252, E[0] + 112) : Math.max(348, E[0] - 112), qy = E[1] - Math.sqrt(Math.max(0, 14400 - (qx - E[0]) ** 2));
    if (Bh[1] < 640 && Bh[1] > qy) { qy = Bh[1]; qx = E[0] - sd * Math.sqrt(Math.max(0, 14400 - (qy - E[1]) ** 2)); qx = sd > 0 ? Math.max(qx, 306) : Math.min(qx, 294); }   // [082 revisão 2] a mão sobe só até a altura do destino (nunca passa pela barba/ombro antes do peito)
    const f1 = Math.atan2(qx - E[0], qy - E[1]);
    const P1 = { ...SOLTO_O, ...angDe(sd, a1, f1) }, q1 = 0.12;   // [082 revisão] o antebraço sobe rápido (a mão cruza a barriga em ≤ 1 quadro)
    if (k < q1) { const u = sm(k / q1), H1p = [qx, qy]; Object.assign(o, ikRamo(sd, lerp(ba.mao[0], H1p[0], u), lerp(ba.mao[1], H1p[1], u), ramoDe(P1, sd))); }   // [082 revisão 3] a mão sobe em LINHA RETA rente à barriga (nunca passa da linha do meio), o cotovelo colado
    else { const q = sm((k - q1) / (1 - q1)), H1 = [qx, qy], r1 = ramoDe(P1, sd);
      Object.assign(o, ikRamo(sd, lerp(H1[0], Bh[0], q), lerp(H1[1], Bh[1], q), ramoDe(pb, sd))); } }   // [082 revisão 3] sempre em LINHA RETA, com o ramo do cotovelo do destino (o mesmo do caminho todo)
  if (k > 0.85) for (const f of ['concha', 'palmas', 'dedo', 'dedoE', 'maoDeitada']) if (Bp[f]) o[f] = Bp[f];   // [082 revisão 3] a palma só se abre quando a mão CHEGA (os dedos nunca passam pela barba no caminho)
  return o; }
// as duas mãos sobem uma DEPOIS da outra (defasagem): nunca as duas no meio ao mesmo tempo (regra 77) e sempre pelo caminho por dentro (regras 4/82)
const gesto2 = (Bp, k) => { const a = gesto(Bp, k * 1.35), b = gesto(Bp, (k - 0.26) * 1.35); return { ...a, armR: b.armR, bendR: b.bendR, ...(k > 0.6 ? Object.fromEntries(['concha', 'palmas'].filter(f => Bp[f]).map(f => [f, Bp[f]])) : {}) }; };
const soBraco = (P, sd) => sd < 0 ? { armL: P.armL, bendL: P.bendL } : { armR: P.armR, bendR: P.bendR };

// ——— [082] utilidades desta história ———
// a JUNTA (arado + bois) no caminho: a relha anda em x a 0,62 m/s; quando o lavrador olha para trás (57,6 s) o rumo vira para a câmera (+z) e ela desacelera até parar em 59,25 s
const J0 = { t: 55.95, x: AR - 1.6, z: 0 };
const rumo = t => -(window._RUMO ?? -0.9) * sm((t - 57.55) / 0.85);   // a junta puxa torto para a DIREITA da tela (longe da cabeça dele)   // o rumo vira para LONGE da câmera (−z): a curva do sulco fica à vista, abaixo dos pés dele
const velJ = t => { const v1 = window._VEL ?? 0.95; return t < 57.5 ? 0.56 : t < 58.9 ? lerp(0.56, v1, clamp((t - 57.5) / 0.3)) : v1 * clamp(1 - (t - 58.9) / 0.38); };   // ele olha para trás, a junta dispara torta e PARA em "seguir" (59,28 s)
function juntaEm(t) { let x = J0.x, z = J0.z, h = 0; const pts = [V3(J0.x - 4.2, 0, J0.z), V3(J0.x, 0, J0.z)]; const dt = 1 / 120;
  for (let s = J0.t; s < t - 1e-9; s += dt) { const d = Math.min(dt, t - s); h = rumo(s + d / 2); const v = velJ(s + d / 2); x += Math.cos(h) * v * d; z += Math.sin(h) * v * d; if (Math.round((s - J0.t) / dt) % 6 === 0) pts.push(V3(x, 0, z)); }
  pts.push(V3(x, 0, z)); return { x, z, h: rumo(t), v: velJ(t), pts }; }
// onde a relha estaria se o sulco seguisse RETO (mesma distância percorrida)
function retoEm(t) { let s0 = 0; const dt = 1 / 120; for (let s = J0.t; s < t - 1e-9; s += dt) s0 += velJ(s + Math.min(dt, t - s) / 2) * Math.min(dt, t - s); return V3(J0.x + s0, 0, J0.z); }
function poeJunta(t) { const J = juntaEm(t); JUNTA.visible = true; JUNTA.position.set(J.x, 0, J.z); JUNTA.rotation.set(0, -J.h, 0); JUNTA.updateMatrixWorld(true);
  const dist = (t - J0.t) * 0.62; BOIS.forEach((b, i) => { b.userData.pernas.forEach((pg, n) => { pg.rotation.z = J.v > 0.05 ? 0.32 * Math.sin(dist * 4.2 + i * 0.5 + (n === 0 || n === 3 ? 0 : Math.PI)) : 0; }); b.userData.cab.rotation.z = -0.08 + 0.03 * Math.sin(dist * 8); });
  poeSulco(J.pts); return J; }
// o lavrador fica 0,3 m ATRÁS da manopla na linha da câmera (de 080: o cartão na linha da manopla; a manopla fica centrada no corpo dele em qualquer ângulo)
// [082 revisão 3] o que ele deixou para trás = um ponto do SULCO logo atrás dele, DENTRO do quadro (um ponto atrás da câmera inverte o lado na tela)
function pontoAtras(J) { const P = J.pts, Pl = lugarLavrador(); for (let i = P.length - 1; i >= 0; i--) { const q = P[i], d = Math.hypot(q.x - Pl.x, q.z - Pl.z), pr = proj(q.x, 0.05, q.z); if (d > 1.0 && pr[2] < 1 && Math.abs(pr[0]) < 0.95 && Math.abs(pr[1]) < 0.95) return V3(q.x, 0.05, q.z); } return V3(P[0].x, 0.05, P[0].z); }
function ladoAtras(Pl, alvo) { const a = proj(alvo.x, alvo.y, alvo.z)[0], b = proj(Pl.x, 1.5, Pl.z)[0]; return Math.sign(a - b) || -1; }   // para que lado da TELA fica o sulco de trás (o rosto vira para lá)
function lugarLavrador() { ARADO.updateMatrixWorld(true); const M = ARADO.localToWorld(V3(RAB_TOP.x, 0, 0)), d = M.clone().sub(cam.position); d.y = 0; d.normalize(); return M.addScaledVector(d, -ZE); }
// as duas mãos do lavrador nas pontas da manopla, cotovelos colados (de 080: as mãos sob os ombros, nunca no quadril)
function maosArado(k) { ARADO.updateMatrixWorld(true); const a = uvVis(k, ARADO.localToWorld(RAB_TOP.clone().addScaledVector(BARRA_D, -BARRA_W))), b = uvVis(k, ARADO.localToWorld(RAB_TOP.clone().addScaledVector(BARRA_D, BARRA_W))), [l, r] = a[0] < b[0] ? [a, b] : [b, a];
  // [082 revisão] UMA mão em cada PONTA da manopla larga (nunca as duas no meio, nunca cruzando): braços quase retos, abertos em V a partir dos ombros
  const reto = (sd, E) => { const sx = OMBRO[sd], dx = E[0] - sx, dy = Math.max(E[1] - 455, 60), L = Math.hypot(dx, dy), r = Math.max(Math.min(L, 236), window._RMIN ?? 215); return ikBaixo(sd, sx + dx / L * r, 455 + dy / L * r); };   // a mão vai até a PONTA (braço quase reto: nunca menos que RMIN, para o cotovelo não sair para fora)   // o braço RETO apontando para a ponta (o cotovelo nunca sai para fora)
  return { ...reto(-1, l), ...reto(1, r) }; }
// a caminhada: posição linear entre (ta, xa) e (tb, xb); o passo só anda enquanto a pessoa se desloca (nunca anda no lugar: regra 10)
const andaX = (t, ta, tb, xa, xb) => lerp(xa, xb, clamp((t - ta) / (tb - ta)));
const andando = (t, ta, tb) => t > ta + 0.01 && t < tb - 0.01;
// quem SEGUE vai atrás (à esquerda na tela, um pouco mais longe da câmera) e olha para Jesus (lição 029)
const SEGUE = [['joao', -0.8, -1.3], ['tiago', -1.38, -2.6]];
function comitiva(t, xJ, zJ, anda, quem, pJ = {}, ph = 0) {
  P_('jesus', xJ, zJ, { e: 'serenoN', look: 0.3, ...(anda ? passo(t, 6.5, ph) : {}), ...pJ });
  for (const [k, dx, dz] of SEGUE) if (quem.includes(k)) P_(k, xJ + dx, zJ + dz, { e: 'calmo', look: 0.45, ...(anda ? passo(t, 6.5, ph + dx * 2) : {}) }); }
const NAO2 = { ...SOLTO_O, ...ikBaixo(1, 350, 510), palmas: 'd' };   // [082 revisão 3] a palma do "não" no PEITO (dedos abaixo da barba)   // [regra 3] o "não": a palma à frente do PEITO (v 566), cotovelo baixo, nunca na altura do ombro
const APONTA_S2 = { ...SOLTO_O, ...ikRamo(1, 470, 548, ramoDe(NAO2, 1)), dedo: true };   // aponta para a direita (Jerusalém) com o MESMO ramo do cotovelo do "não" (regra 48)
const RAMO_ARADO = Object.fromEntries([-1, 1].map(sd => [sd, [1, -1].sort((p, q) => (bracoPos({ ...SOLTO_O, ...ikRamo(sd, 300 + sd * 75, 680, p) }, sd).cot[0] - (bracoPos({ ...SOLTO_O, ...ikRamo(sd, 300 + sd * 75, 680, q) }, sd).cot[0])) * sd)[0]]));   // o ramo FIXO dos braços na manopla: o cotovelo para DENTRO, junto do corpo (nunca a mão no quadril com o cotovelo para fora)
const CEU_P = { ...SOLTO_O, ...ikBaixo(1, 468, 470), concha: 'd' };   // "fogo do céu": a palma para CIMA erguida na altura do ombro, para o alto à direita (cotovelo BAIXO: regras 3/132)
const PEITO_B = { ...SOLTO_O, ...ikRamo(-1, 276, 505, -1) };   // a mão esquerda no PEITO, abaixo da barba (regra 82: ≥ 2/3 do cinto ao queixo, sem tocar a barba)
const APONTA_J = { ...SOLTO_O, ...ikBaixo(1, 562, 350), dedo: true };   // [082 revisão 2] o antebraço na diagonal, LONGE da cabeça   // [082 revisão] aponta Jerusalém: o braço na DIAGONAL para cima e para a direita, cotovelo abaixo do ombro
const CEU_F = { ...SOLTO_O, ...ikBaixo(1, 548, 296), concha: 'd' };   // [082 revisão 2] braço quase RETO na diagonal para o céu, acima e longe da cabeça, palma para cima      // [082 revisão] "fogo do céu": o braço estendido para a frente e para CIMA, longe da cabeça (nada de bandeja ao lado do ombro)
const TU_EC = { ...SOLTO_O, ...ikBaixo(-1, 150, 572), concha: 'e' };      // [082 revisão] o "você" do close: alcance mais curto (a mão a ≥ 5% da borda)
const PEITO_JA = { ...SOLTO_O, ...ikRamo(-1, 266, 512, -1), maoDeitada: 'e' };   // [082 revisão 2] a mão DEITADA no peito, de dorso (nunca a palma de frente: lê como "oi"/"juro") // [082 revisão] a mão ABERTA no peito (v 500), nunca o punho sob o queixo
const pulsoN = (t, a, d, n = 2) => t > a && t < a + d ? Math.sin((t - a) / d * Math.PI * 2 * n) * Math.sin(Math.PI * (t - a) / d) : 0;   // balançar a cabeça ("não") com o envelope suave

// o grupo do começo (01/02): Jesus à direita; os discípulos à ESQUERDA dele (no close 02, de 3/4 pela esquerda, eles ficam inteiros fora do quadro)
// a aldeia samaritana: dois no portão, dois de cada lado no terraço atrás do muro (os corpos atrás do muro, as cabeças acima dele)
function aldeoes(t, maoS2 = {}, s2 = {}, s1 = {}) {
  P_('sam1', SA + 0.62, -1.7, { e: 'firme', cruza: true, ...s1 }); P_('sam2', SA - 0.45, -1.75, { e: 'firme', look: -0.3, ...maoS2, ...s2 });
  P_('sam3', SA - 1.6, -4.3, { e: 'firme', look: 0.3 }, L, 1.0); P_('sam4', SA + 0.15, -4.3, { e: 'serenoN', look: -0.2 }, L, 1.0);
  P_('sam5', SA - 0.75, -4.3, { e: 'serenoN', look: 0.2 }, L, 1.0); P_('sam6', SA + 1.0, -4.3, { e: 'firme', look: -0.3, cruza: true }, L, 1.0); }
function grupo01(t) { P_('joao', -0.2, 0.0, { e: 'calmo', look: 0.4 }); P_('tiago', -1.25, -0.4, { e: 'calmo', look: 0.45 }); P_('andre', 0.3, -1.9, { e: 'calmo', look: 0.3 }); P_('filipe', -0.8, -2.2, { e: 'calmo', look: 0.35 }); }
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
  PECAS().forEach(n => n.visible = true); CIDADES.forEach(c => c.userData.fixo = false); _fora = true; _inteiros = []; _aberto = false;
  _vestes = {}; _bencaos = []; _pares = []; _glowMed = []; vinheta(false); _close = false; _orbe = null; _toqueMuro = null; _agua = null;
  _maoLuz = null; _grupo = 0; _ergueEm = null; MAO.visible = false;
  CILS = []; _ci = 0; _cl = 0; CIL_POOL.forEach(C => { C.set(0); C.setCorte(-99); }); CIL_L.forEach(C => { C.set(0); C.setCorte(-99); }); CIL_G.set(0); CIL_G.setCorte(-99); CIL_V.set(0); POCAS.forEach(p => p.visible = false); POCA_V.visible = false;
  ORBE.visible = false; ORBE.position.set(0, -50, 0);
  _dirKey = null; _anda = null; _animal = null; _cabo = false; _maoArado = false; _apontaDir = null; _devemEstar = []; _olha = null; _semSorriso = []; _falam = [];
  JUNTA.visible = false; SULCO.visible = false; BORDA_SULCO.visible = false; TOCA_C.m.visible = false; NINHO_C.m.visible = false;
  P_ = (k, x, z, p = {}, luzc = L, y = 0) => { pessoa(k, x, z, { e: 'calmo', blink: B(t, SEED[k]), look: 0, ...SOLTO_O, ...p }, luzc, y); Object.assign(_pose[k], { cajado: !!p.cajado, bebe: !!p.bebe, cruza: !!p.cruza, ergue: p.ergue || 0 }); };
  let cf = null;
  const plano = (a, b, f) => { cf = f; _planoA = a; soltosDoPlano(a, b, f); f(t); };
  const XS = 3.0;   // onde a comitiva para na estrada (Tiago e João brigam aqui)

  if (t < 3.55) {
    // ——— 01 · "tipo assim: quando chegou a hora de Jesus ir pra JERUSALÉM": a estrada; a câmera chega em Jesus com os discípulos; JERUSALÉM no morro, ao longe, à direita;
    //      em "Jerusalém" ele vira o rosto para lá ———
    _cena = '01 estrada'; _foco = ['jesus']; _alt = 0.20;
    L = ambiente(AMB.estrada); CIDADES[0].userData.fixo = true;
    const al0 = [-0.15, 1.25, -0.6], al1 = [-0.1, 1.25, -0.5];
    plano(0, 3.55, tt => camMove(tt, 0, 3.55, pos(al0, 0, 12.6, 1.2), pos(al1, 0, 9.4, 0.85), al0, al1, 36));
    grupo01(t);
    P_('jesus', 0.9, 0.5, { e: 'calmo', look: lerp(0, 0.5, ease(t, 2.45, 2.85)) });
  } else if (t < 7.40) {
    // ——— 02 · "ele FECHOU A CARA no sentido de 'DECIDI e PRONTO'": close; o rosto fica sério (olhos abertos, boca reta), o queixo sobe um pouco e ele ASSENTE uma vez em "pronto";
    //      o olhar para Jerusalém (à direita) ———
    _cena = '02 decidi'; _foco = ['jesus']; _alt = 0.40; _close = true;
    L = ambiente(AMB.estrada);
    const al = [0.9, 1.4, 0.5];
    plano(3.55, 7.40, tt => camMove(tt, 3.55, 7.40, pos(al, -30, 3.3, 0.1), pos(al, -30, 2.95, 0.08), al, al, 34));
    P_('jesus', 0.9, 0.5, { ...troca(t, 3.86, 'calmo', 'serenoN'), blink: B(t, 1), look: 0.5, ergue: 0.22 * ease(t, 5.55, 5.95), aceno: 14 * pulso(t, 6.45, 0.5) });
    grupo01(t);
  } else if (t < 9.35) {
    // ——— 03 · "e FOI. MANDOU gente na FRENTE": câmera FIXA; Jesus parte andando para a DIREITA (≥ 1/3 da largura), João e Tiago atrás dele;
    //      em "mandou" a palma da mão direita, para CIMA, aponta o caminho à frente ———
    _cena = '03 e foi'; _foco = ['jesus']; _alt = 0.25; _dirKey = 'jornada';
    L = ambiente(AMB.estrada);
    const c = window._C03 ?? 0.35, al = [c, 1.0, -0.4];
    plano(7.40, 9.35, tt => camAt(pos(al, 0, window._D03 ?? 10.0, 1.2), al, 36));
    const xJ = andaX(t, 7.52, 8.95, c - 0.25, c + 1.05), an = andando(t, 7.52, 8.95);
    comitiva(t, xJ, 0.5, an, ['joao', 'tiago'], { look: 0.35, ...gesto(TU_D2, lin(t, 8.05, 0.45)) });
    _partida = { jesus: proj(xJ, 1, 0.5)[0] };
  } else if (t < 11.75) {
    // ——— 04 · "pra PREPARAR tudo numa ALDEIA SAMARITANA": a aldeia (muro de adobe com o portão, as casas atrás); André e Filipe chegam andando para a DIREITA;
    //      os samaritanos no portão e atrás do muro ———
    _cena = '04 aldeia'; _foco = ['andre', 'filipe']; _alt = 0.25; _dirKey = 'jornada'; _grupo = 6;
    L = ambiente(AMB.samaria);
    const V = window._V04 || [-0.2, 12.5, 36, -1.3, 2.6, 1.05, 0.0, 2.6, 1.56, 0.8, 1.2];   // centro, distância, fov, x inicial do André, z, Filipe à frente (dx, dz)
    const al = [SA + V[0], V[10] ?? 1.1, -1.0];
    plano(9.35, 11.75, tt => camAt(pos(al, 0, V[1], V[7] ?? 2.8), al, V[2]));
    const xa = andaX(t, 9.45, 9.45 + (V[8] ?? 1.8), SA + V[3], SA + V[3] + (V[9] ?? 0.92)), an = andando(t, 9.45, 9.45 + (V[8] ?? 1.8));
    P_('andre', xa, V[4], { e: 'calmo', look: 0.4, ...(an ? passo(t, 6.5) : {}) });
    P_('filipe', xa + V[5], V[4] + V[6], { e: 'calmo', look: 0.4, ...(an ? passo(t, 6.5, 1.3) : {}) });
    aldeoes(t, {}, { e: 'serenoN' }, { e: 'serenoN' });
    _anda = { andre: proj(xa, 1, V[4])[0], filipe: proj(xa + V[5], 1, V[4] + V[6])[0] };
  } else if (t < 15.95) {
    // ——— 05 · "só que eles BARRARAM GERAL porque SACARAM que ele tava indo pra JERUSALÉM": no portão, braços cruzados (sem sorriso, regra 90), a palma do "não" à frente do peito
    //      e a cabeça que balança; em "sacaram" o samaritano aponta para Jerusalém, lá no horizonte; André perplexo ———
    _cena = '05 barraram'; _foco = ['sam1', 'sam2']; _alt = 0.25; _semSorriso = ['sam1', 'sam2', 'sam3', 'sam4', 'sam5', 'sam6']; _grupo = 6;
    _devemEstar = ['andre', 'filipe', 'sam1', 'sam2', 'sam3', 'sam4', 'sam5', 'sam6'];
    L = ambiente(AMB.samaria); CIDADES[1].userData.fixo = true;
    const V = window._V05 || [0.06, 8.8, 36, -0.5, 2.6, 1.05, 0.0, 1.6, 1.5], al = [SA + V[0], V[8] ?? 1.25, -1.4];
    plano(11.75, 15.95, tt => camMove(tt, 11.75, 15.95, pos(al, 0, V[1] + 0.25, V[7] ?? 2.8), pos(al, 0, V[1], V[7] ?? 2.8), al, al, V[2]));   // [082 revisão] câmera ALTA: a fila de trás (no terraço) aparece acima da da frente
    const nao = lin(t, 11.95, 0.36), a0 = lin(t, 13.95, 0.75), ap = a0 < 0.42 ? 0.5 * sm(a0 / 0.42) : a0 < 0.58 ? 0.5 : 0.5 + 0.5 * sm((a0 - 0.58) / 0.42);   // o braço PARA esticado um instante (o cotovelo reto) antes de dobrar do outro lado   // [082 revisão] do "não" à diagonal para Jerusalém pelo braço ESTICADO para fora (misturaPose: o cotovelo nunca troca de lado nem passa pelo quadril)
    const maoS2 = a0 > 0 ? { ...misturaPose(NAO2, APONTA_J, Math.min(ap, 0.999)), ...(ap > 0.5 ? { dedo: true } : { palmas: 'd' }) } : gesto(NAO2, nao);
    aldeoes(t, maoS2, { e: t < 11.95 ? 'serenoN' : 'firme', look: lerp(-0.4, 0.55, ease(t, 13.55, 13.85)), nega: 11 * pulsoN(t, 12.15, 0.75) }, { look: lerp(-0.3, 0.4, ease(t, 14.2, 14.5)) });
    P_('andre', SA + V[3], V[4], { e: 'perplexo', look: 0.45 });
    P_('filipe', SA + V[3] + V[5], V[4] + V[6], { e: 'perplexo', look: 0.45 });
    if (t > 14.7) _apontaDir = { k: 'sam2', side: 1, alvo: V3(SA + (window._JX ?? 11.5), 5.6, -92), nome: 'Jerusalém', desde: 14.7 };
  } else if (t < 19.20) {
    // ——— 06 · "TIAGO e JOÃO ficaram POSSUÍDOS e SOLTARAM um": de volta à estrada; os dois, lado a lado, da surpresa para a RAIVA (o rosto vermelho), o corpo para a frente ———
    _cena = '06 possuidos'; _foco = ['tiago', 'joao']; _alt = 0.35; _semSorriso = ['tiago', 'joao'];
    L = ambiente(AMB.estrada);
    const al = [XS - 0.03, 1.25, 0.25];
    plano(15.95, 19.20, tt => camMove(tt, 15.95, 19.20, pos(al, 4, 6.7, 0.2), pos(al, 4, 6.3, 0.18), al, al, 36));
    const brava = ease(t, 17.25, 17.55);
    P_('tiago', XS - 0.6, 0.2, { e: t < 17.3 ? 'perplexo' : 'angry', look: 0.2, lean: 4 * brava });
    P_('joao', XS + 0.55, 0.3, { e: t < 17.3 ? 'perplexo' : fala(t, 18.25, 19.2, 'falaFirme', 'firme'), look: -0.1, lean: 3 * brava });
  } else if (t < 22.30) {
    // ——— 07 · "quer que a gente chame FOGO do CÉU pra ACABAR com isso?": close de João, bravo, fala firme; a palma para CIMA vai para o alto (o céu) e ele ergue o rosto ———
    _cena = '07 fogo do ceu'; _foco = ['joao']; _alt = 0.40; _close = true; _semSorriso = ['joao']; _falam = ['joao'];
    L = ambiente(AMB.estrada);
    const al = [XS + 0.55 + (window._DX07 ?? 0.3), 1.38, 0.3];
    plano(19.20, 22.30, tt => camMove(tt, 19.20, 22.30, pos(al, 14, 3.3, 0.05), pos(al, 14, 3.1, 0.05), al, al, 36));
    P_('joao', XS + 0.55, 0.3, { e: fala(t, 19.28, 21.75, 'falaFirme', 'firme'), look: 0, ergue: 0.8 * ease(t, 20.0, 20.4) * (1 - ease(t, 21.6, 22.0)), lean: 3, ...reta(SOLTO_O, CEU_F, sm(Math.min(lin(t, 19.75, 0.5), 1 - lin(t, 21.75, 0.5)))), ...(lin(t, 19.75, 0.5) > 0.5 && lin(t, 21.75, 0.5) < 0.5 ? { concha: 'd' } : {}) });   // [082 revisão 2] a mão sobe em LINHA RETA até o alto (cotovelo baixo no caminho: nada de ombro em T)
    P_('tiago', XS - 0.6, 0.2, { e: 'angry', look: 0.3, lean: 4 });
  } else if (t < 24.70) {
    // ——— 08 · "e JESUS: NÃO, PARA": close de Jesus; a palma do "não" à frente do peito (regra 3) e a cabeça que balança, o rosto firme ———
    _cena = '08 nao'; _foco = ['jesus']; _alt = 0.40; _close = true;
    L = ambiente(AMB.estrada);
    const XJ = XS + 1.7, al = [XJ, 1.4, 0.3];
    plano(22.30, 24.70, tt => camMove(tt, 22.30, 24.70, pos(al, -10, 3.0, 0.08), pos(al, -10, 2.8, 0.08), al, al, 34));
    P_('jesus', XJ, 0.3, { e: 'serenoN', look: 0.15, nega: 10 * pulsoN(t, 23.25, 0.7), ...gesto(NAO2, lin(t, 22.85, 0.36)) });
  } else if (t < 27.10) {
    // ——— 09 · "VIROU e deu uma BRONCA neles": os três; Jesus VIRA o rosto para os dois (cabeça e pupilas), a palma do "não" e o rosto firme; os dois baixam a cabeça, tristes ———
    _cena = '09 bronca'; _foco = ['jesus', 'tiago', 'joao']; _alt = 0.25; _semSorriso = ['tiago', 'joao', 'jesus'];
    L = ambiente(AMB.estrada);
    const XJ = XS + 1.7, al = [XS + 0.55, 1.1, 0.3];
    plano(24.70, 27.10, tt => camMove(tt, 24.70, 27.10, pos(al, 0, 9.6, 0.8), pos(al, 0, 9.3, 0.75), al, al, 36));
    P_('jesus', XJ, 0.3, { e: t < 25.7 ? 'serenoN' : 'firme', look: lerp(0.15, -0.7, ease(t, 24.74, 25.04)), ...gesto(NAO2, 1) });
    const baixa = ease(t, 26.0, 26.4);
    P_('joao', XS + 0.55, 0.3, { e: t < 26.05 ? 'angry' : 'sad', look: 0.6, aceno: 9 * baixa, lean: 3 * (1 - baixa) });
    P_('tiago', XS - 0.6, 0.2, { e: t < 26.05 ? 'angry' : 'sad', look: 0.6, aceno: 9 * baixa, lean: 4 * (1 - baixa) });
    if (t > 24.74) _olha = { k: 'jesus', alvo: rostoCartao('joao'), nome: 'João', desde: 25.05 };
  } else if (t < 29.55) {
    // ——— 10 · "e simplesmente SEGUIRAM pra OUTRA ALDEIA": câmera FIXA; a comitiva anda para a DIREITA; as casas da outra aldeia aparecem à frente ———
    _cena = '10 seguiram'; _foco = ['jesus']; _alt = 0.25; _dirKey = 'jornada';
    L = ambiente(AMB.estrada);
    const c = 14.15, al = [c, 1.0, -0.4];
    plano(27.10, 29.55, tt => camAt(pos(al, 0, window._D10 ?? 10.0, 1.2), al, 36));
    const xJ = andaX(t, 27.20, 29.45, c - 0.25, c + 1.05), an = andando(t, 27.20, 29.45);
    comitiva(t, xJ, 0.5, an, ['joao', 'tiago']);
    _partida = { jesus: proj(xJ, 1, 0.5)[0] };
  } else if (t < 31.45) {
    // ——— 11 · "no caminho, APARECEU quem JUROU": câmera fixa; Jesus vem andando; um homem bem vestido chega pela direita, andando até ele, e para ———
    _cena = '11 apareceu'; _foco = ['jesus', 'homem1']; _alt = 0.25;
    L = ambiente(AMB.estrada);
    const al = [17.65, 1.0, 0.2];
    plano(29.55, 31.45, tt => camAt(pos(al, 0, 9.8, 1.1), al, 36));
    const xJ = andaX(t, 29.6, 30.4, 16.45, 17.05), xh = andaX(t, 29.6, 30.5, 18.85, 18.1);
    P_('jesus', xJ, 0.3, { e: 'calmo', look: 0.45, ...(andando(t, 29.6, 30.4) ? passo(t) : {}) });
    P_('homem1', xh, 0.25, { e: 'alegre', look: -0.45, ...(andando(t, 29.6, 30.5) ? passo(t, 6.5, 2) : {}) });
  } else if (t < 35.00) {
    // ——— 12 · "'EU te SIGO pra onde VOCÊ FOR', e Jesus foi bem SECO": os dois; o homem, animado, a mão no peito ("eu") e depois a palma para cima para Jesus ("você");
    //      Jesus sereno, sem sorrir ("seco") ———
    _cena = '12 te sigo'; _foco = ['jesus', 'homem1']; _alt = 0.30; _falam = ['homem1'];
    L = ambiente(AMB.estrada);
    const al = [17.575, 1.25, 0.3];
    plano(31.45, 35.00, tt => camMove(tt, 31.45, 35.00, pos(al, 0, 6.4, 0.2), pos(al, 0, 6.1, 0.2), al, al, 36));
    const pe = ease(t, 31.47, 31.85) * (1 - ease(t, 32.3, 32.62));   // [082 revisão] o gesto começa DEPOIS do corte (31,47)
    const maos = t < 32.62 ? gesto(PEITO_B, pe) : gesto(TU_E, lin(t, 32.62, 0.42));
    P_('homem1', 18.1, 0.25, { e: fala(t, 31.5, 33.4, 'falaAlegre', 'alegre'), look: -0.45, ...maos });
    P_('jesus', 17.05, 0.3, { e: t < 33.9 ? 'calmo' : 'serenoN', look: 0.45 });
  } else if (t < 36.95) {
    // ——— 13 · "até RAPOSA tem TOCA": o insert desenhado (regra 127): a raposa (laranja, rabo de ponta branca) anda até o barranco e ENTRA na toca em "toca" ———
    _cena = '13 raposa'; L = ambiente(AMB.campo);
    TOCA_C.m.visible = true; TOCA_C.m.position.set(TC, 0, 0);
    const al = [TC - 0.14, 1.45, 0];
    plano(35.00, 36.95, tt => camMove(tt, 35.00, 36.95, pos(al, 0, 5.95, 0.15), pos(al, 0, 5.8, 0.12), al, al, 36));
    TOCA_C.m.rotation.set(0, yawDe(TOCA_C.m), 0); TOCA_C.m.updateMatrixWorld(true);
    const fx = t < 36.4 ? lerp(1000, 887, clamp((t - 35.0) / 1.4)) : lerp(887, 650, clamp((t - 36.4) / 0.55)); desenhaToca(fx, fx * 0.045);   // [082 revisão 2] devagar até a boca da toca (36,4), depois corre para dentro
    const [bx, by, brx, bry] = TOCA_BURACO, vis = raposaPts(fx).filter(([px, py]) => ((px - bx) / brx) ** 2 + ((py - by) / bry) ** 2 > 1 && px > bx - brx);
    _animal = { nome: 'raposa', pts: vis.map(([px, py]) => doInsert(TOCA_C, px, py)), chegou: raposaPts(fx)[1][0] < bx + brx * 0.3, palavra: 36.72 };   // o focinho já passou da borda do buraco
  } else if (t < 38.55) {
    // ——— 14 · "e PASSARINHO tem NINHO": o insert desenhado: o passarinho desce batendo as asas e POUSA dentro do ninho de gravetos em "ninho" ———
    _cena = '14 ninho'; L = ambiente(AMB.campo);
    NINHO_C.m.visible = true; NINHO_C.m.position.set(TC + 30, 0, 0);
    const al = [TC + 30 - 0.02, 1.55, 0];
    plano(36.95, 38.55, tt => camMove(tt, 36.95, 38.55, pos(al, 0, 3.75, 0.1), pos(al, 0, 3.55, 0.08), al, al, 36));
    NINHO_C.m.rotation.set(0, yawDe(NINHO_C.m), 0); NINHO_C.m.updateMatrixWorld(true);
    const k = sobeCubo(clamp((t - 36.95) / 0.95)), pousa = ease(t, 37.85, 38.1);
    const bx = lerp(760, 740, k), by = lerp(600, 1000, k) + 18 * pousa, bate = 1 - pousa;
    desenhaNinho(bx, by, 1.3, bate, t * 26);
    _animal = { nome: 'passarinho', pts: passaroPts(bx, by, 1.3).map(([px, py]) => doInsert(NINHO_C, px, py)), chegou: by >= 995, palavra: 37.96 };
  } else if (t < 41.85) {
    // ——— 15 · "mas ele mesmo não tinha nem onde ENCOSTAR A CABEÇA": de tardinha, Jesus anda sozinho para a DIREITA (câmera fixa), sereno, com a estrada comprida à frente ———
    _cena = '15 sem lugar'; _foco = ['jesus']; _alt = 0.25; _dirKey = 'jornada';
    L = ambiente(AMB.campoTarde);
    const al = [-8.0, 1.0, 0.2];
    plano(38.55, 41.85, tt => camAt(pos(al, -26, 8.4, 1.3), al, 36));
    const xJ = andaX(t, 38.65, 41.75, -9.0, -6.95), an = andando(t, 38.65, 41.75);
    P_('jesus', xJ, 0.3, { e: 'serenoN', look: 0.35, ...(an ? passo(t) : {}) });
    _partida = { jesus: proj(xJ, 1, 0.3)[0] };
  } else if (t < 44.25) {
    // ——— 16 · "aí ele CHAMOU outra pessoa pra ir JUNTO": na outra aldeia, diante da casa (porta à vista); Jesus estende a palma para cima para o homem ———
    _cena = '16 chamou'; _foco = ['jesus', 'homem2']; _alt = 0.28; _falam = ['jesus'];
    L = ambiente(AMB.estrada);
    const al = [24.95, 1.2, 0.2];
    plano(41.85, 44.25, tt => camMove(tt, 41.85, 44.25, pos(al, 0, 7.6, 0.45), pos(al, 0, 7.2, 0.4), al, al, 36));
    P_('jesus', 25.7, 0.3, { e: 'calmo', look: -0.45, ...gesto(TU_E, lin(t, 42.05, 0.42)) });
    P_('homem2', 24.2, 0.1, { e: 'perplexo', look: 0.45 });
  } else if (t < 47.05) {
    // ——— 17 · "e quando veio o 'deixa eu só ENTERRAR meu PAI'": o homem, triste, a mão no peito; em "enterrar" ele VIRA o rosto para a casa dele (a porta), atrás.
    //      Nada de corpo, caixão ou enterro: só a casa ———
    _cena = '17 enterrar'; _foco = ['homem2']; _alt = 0.40; _close = true; _semSorriso = ['homem2'];
    L = ambiente(AMB.estrada);
    const al = [23.95, 1.3, 0.1];
    plano(44.25, 47.05, tt => camMove(tt, 44.25, 47.05, pos(al, 0, 5.2, 0.15), pos(al, 0, 4.9, 0.12), al, al, 36));
    P_('homem2', 24.2, 0.1, { e: t < 45.3 ? 'sad' : fala(t, 45.3, 46.75, 'falaTriste', 'sad'), look: lerp(0.35, -0.7, ease(t, 45.62, 45.95)), cabeca: -6 * ease(t, 45.62, 45.95), ...peitoD(ease(t, 44.9, 45.3)) });
    if (t > 45.62) _olha = { k: 'homem2', alvo: V3(CASA2[0] + 1.2, 0.9, CASA2[1] + 1.15), nome: 'a casa', desde: 45.98 };
  } else if (t < 51.35) {
    // ——— 18 · "Jesus CORTOU tipo 'deixa isso pra quem FICOU, VOCÊ vai AGORA'": close de Jesus; a palma do "não" à frente do peito ("cortou"), depois a palma
    //      para CIMA estendida para o homem ("você"), o rosto sereno ———
    _cena = '18 voce vai'; _foco = ['jesus']; _alt = 0.40; _close = true;
    L = ambiente(AMB.estrada);
    const al = [25.7 + (window._DX18 ?? -0.2), 1.4, 0.3];
    plano(47.05, 51.35, tt => camMove(tt, 47.05, 51.35, pos(al, window._Y18 ?? -40, 3.15, 0.08), pos(al, window._Y18 ?? -40, 2.95, 0.08), al, al, 34));   // [082 revisão] pela direita: atrás dele só a fachada contínua (nenhuma quina de casa perto da cabeça)
    const nao = Math.min(lin(t, 47.25, 0.36), 1 - lin(t, 49.1, 0.36)), tu = lin(t, 49.5, 0.42);
    P_('jesus', 25.7, 0.3, { e: t < 48.4 ? 'serenoN' : fala(t, 48.45, 51.0, 'falaCalmo', 'calmo'), look: -0.45, ...soBraco(gesto(NAO2, nao), 1), ...soBraco(gesto(TU_EC, tu), -1), ...(tu > 0.5 ? { concha: 'e' } : nao > 0.5 ? { palmas: 'd' } : {}) });
    if (t > 49.5) _falam = ['jesus'];
  } else if (t < 53.95) {
    // ——— 19 · "e quando ALGUÉM PEDIU só pra se DESPEDIR de CASA": outro homem, diante da casa dele; a palma para cima aponta a casa (atrás), o rosto de súplica (boca falaN) ———
    _cena = '19 despedir'; _foco = ['homem3', 'jesus']; _alt = 0.28; _semSorriso = ['homem3']; _falam = ['homem3'];
    L = ambiente(AMB.estrada);
    const al = [32.15, 1.2, 0.2];
    plano(51.35, 53.95, tt => camMove(tt, 51.35, 53.95, pos(al, 0, 7.6, 0.45), pos(al, 0, 7.2, 0.4), al, al, 36));
    P_('homem3', 31.4, 0.1, { e: fala(t, 51.9, 53.65, 'falaTriste', 'sad'), look: t < 52.75 ? 0.45 : lerp(0.45, -0.5, ease(t, 52.75, 53.05)) * (1 - ease(t, 53.45, 53.75)) + 0.45 * ease(t, 53.45, 53.75), ...gesto(TU_EC, lin(t, 52.85, 0.42)) });
    P_('jesus', 32.9, 0.3, { e: 'calmo', look: -0.45 });
  } else if (t < 55.95) {
    // ——— 20 · "ele LARGOU a FRASE que BATE": close de Jesus, sereno; a palma para cima para o homem, e a fala ———
    _cena = '20 frase'; _foco = ['jesus']; _alt = 0.40; _close = true; _falam = ['jesus'];
    L = ambiente(AMB.estrada);
    const al = [32.9 - (window._DX20 ?? 0.2), 1.4, 0.3];
    plano(53.95, 55.95, tt => camMove(tt, 53.95, 55.95, pos(al, 12, 3.15, 0.08), pos(al, 12, 2.95, 0.08), al, al, 34));
    P_('jesus', 32.9, 0.3, { e: t < 54.1 ? 'calmo' : fala(t, 54.1, 55.4, 'falaCalmo', 'calmo'), look: -0.4, ...gesto(TU_EC, lin(t, 54.15, 0.42)) });
  } else if (t < 57.40) {
    // ——— 21a · "quem COMEÇA a ARAR": a FRASE, na moldura dourada (regra 59); câmera FIXA de lado: o lavrador com as duas mãos na manopla, o cabo do arado como haste,
    //      a junta de bois puxando para a DIREITA; o sulco sai reto atrás da relha ———
    _cena = '21a arar'; _foco = ['lavrador']; _alt = 0.25; _cabo = true; _maoArado = true; _dirKey = 'jornada';
    L = ambiente(AMB.lembranca); vinheta(true);
    const al = window._AL21a || [AR - 0.74, 0.85, -0.15];
    plano(55.95, 57.40, tt => camAt(pos(al, 0, window._D21a ?? 8.6, 1.0), al, 42));
    vinheta(true);
    const J = poeJunta(t), Pl = lugarLavrador();
    poe('lavrador', Pl.x, Pl.z); P_('lavrador', Pl.x, Pl.z, { e: 'serenoN', look: 0.4, ...maosArado('lavrador'), ...(J.v > 0.5 ? passo(t, 6.0) : {}) });
    _anda = { lavrador: proj(Pl.x, 1, Pl.z)[0] };
    _obj = ['arado', [ARADO]]; _objMin = 0.10; _inteiros = [['arado', [ARADO]]];
  } else if (t < 58.70) {
    // ——— 21b · "e fica OLHANDO pra TRÁS, NÃO CONSEGUE SEGUIR": de cima, de lado (câmera fixa); ele VIRA o rosto para trás (olhos e cabeça) e o arado ENTORTA:
    //      o sulco faz a curva (≥ 15% da altura fora da reta, regra 29); os bois desaceleram e param em "seguir"; ele fica perplexo ———
    _cena = '21b olha tras'; _foco = ['lavrador']; _alt = 0.30; _maoArado = true;
    L = ambiente(AMB.lembranca);
    const V = window._V21 || [-4.8, 2.2, 2.7, 0.8, 0.9, 0.25, 48, 0.65];   // [082 revisão] 3/4 por TRÁS e à esquerda, a ~4,5 m: o sulco fica entre a câmera e ele (a curva à vista, embaixo)
    const Jz = juntaEm(57.4), camJ = tt => { const Jt = juntaEm(Math.min(tt, 59.3)), f = V[7] ?? 0.5, cx = lerp(Jz.x, Jt.x, f), cz = lerp(Jz.z, Jt.z, f);   // [082 revisão] a câmera acompanha só uma FRAÇÃO do caminho (f): o sulco torto fica para trás, à vista
      camAt([cx - 0.5 + V[0], V[1], cz + V[2]], [cx + V[3], V[4], cz + V[5]], V[6]); };
    plano(57.40, 58.70, camJ);
    vinheta(true);
    const J = poeJunta(t), Pl = lugarLavrador(), vira = ease(t, 57.45, 57.85);   // a cabeça VIRA para trás em 0,4 s
    const At = pontoAtras(J), sl = ladoAtras(Pl, At); poe('lavrador', Pl.x, Pl.z); P_('lavrador', Pl.x, Pl.z, { e: t < 57.5 ? 'serenoN' : 'perplexo', look: lerp(-0.3 * sl, 0.95 * sl, vira), nega: 12 * sl * vira, ...maosArado('lavrador'), ...(J.v > 0.5 ? passo(t, 6.0) : {}) });   // a cabeça VIRA de lado (nega), sem inclinar: sobrancelhas retas, boca neutra
    if (t > 57.45) _olha = { k: 'lavrador', alvo: At, nome: 'o sulco que ficou para trás', desde: 57.85 }; _semSorriso = ['lavrador'];
    _obj = ['arado', [ARADO]]; _objMin = 0.10; _inteiros = [['arado', [ARADO]]];
  } else if (t < 59.95) {
    // ——— 21c · "NÃO CONSEGUE SEGUIR": de lado e do alto (câmera FIXA): o sulco ficou TORTO atrás dele (≥ 15% da altura fora da reta, regra 29); a junta para em "seguir"; ele, perplexo, ainda olha para trás ———
    _cena = '21c nao segue'; _foco = ['lavrador']; _alt = 0.25; _maoArado = true; _semSorriso = ['lavrador'];
    L = ambiente(AMB.lembranca);
    const V = window._V21c || [-4.8, 4.4, -0.8, -0.1, 0.4, 0.1, 48], Jf = juntaEm(59.3);   // por trás e do ALTO (mais aberto que o 21b: sem jump cut): o desvio do sulco fica de lado na tela
    plano(58.70, 59.95, tt => camAt([Jf.x + V[0], V[1], Jf.z + V[2]], [Jf.x + V[3], V[4], Jf.z + V[5]], V[6]));
    vinheta(true);
    const J = poeJunta(t), Pl = lugarLavrador();
    poe('lavrador', Pl.x, Pl.z); const At = pontoAtras(J), sl = ladoAtras(Pl, At); P_('lavrador', Pl.x, Pl.z, { e: 'perplexo', look: 0.95 * sl, nega: 12 * sl, ...maosArado('lavrador'), ...(J.v > 0.5 ? passo(t, 6.0) : {}) });
    _olha = { k: 'lavrador', alvo: At, nome: 'o sulco que ficou para trás', desde: 58.7 };
    _transf = { nome: 'sulco torto', objs: [SULCO], P0: retoEm(t), P: V3(J.x, 0, J.z), naPalavra: t >= 58.75 && t < 59.0, fim: t > 59.35, linha: true };
    _obj = ['arado', [ARADO]]; _objMin = 0.10; _inteiros = [['arado', [ARADO]]];
  } else if (t < 62.15) {
    // ——— 22a · "como deve ser PESADO e ao mesmo tempo": de tardinha; câmera FIXA; Jesus anda para a DIREITA e João e Tiago vão ATRÁS ———
    _cena = '22a caminhar'; _foco = ['jesus']; _alt = 0.25; _dirKey = 'jornada';
    L = ambiente(AMB.campoTarde);
    const c = -20.3, al = [c, 1.0, -0.4];
    plano(59.95, 62.15, tt => camAt(pos(al, 0, window._D22 ?? 9.6, 1.2), al, 36));
    const xJ = andaX(t, 60.0, 62.15, c - 0.25, c + 0.85), an = andando(t, 60.0, 62.2);
    comitiva(t, xJ, 0.5, an, ['joao', 'tiago']);
    _partida = { jesus: proj(xJ, 1, 0.5)[0] };
  } else if (t < 64.35) {
    // ——— 22b · "LIBERTADOR caminhar assim": mais perto (outro tamanho: sem jump cut), Jesus e João seguem para a DIREITA; Tiago logo atrás, fora do quadro ———
    _cena = '22b caminhar'; _foco = ['jesus']; _alt = 0.25; _dirKey = 'jornada';
    L = ambiente(AMB.campoTarde);
    const c = -19.2, al = [c, 1.05, -0.2];
    plano(62.15, 64.35, tt => camAt(pos(al, 0, window._D22b ?? 8.3, 1.1), al, 36));
    const xJ = andaX(t, 62.10, 64.35, c - 0.25, c + 0.9), an = andando(t, 62.0, 64.4);
    comitiva(t, xJ, 0.5, an, ['joao']);
    P_('tiago', xJ - 3.3, 0.5 - 2.6, { e: 'calmo', look: 0.45, ...passo(t, 6.5, 1.1) });   // Tiago continua logo atrás, inteiro FORA do quadro deste plano mais fechado
    _partida = { jesus: proj(xJ, 1, 0.5)[0] };
  } else if (t < 67.40) {
    // ——— 23 · "com o CORAÇÃO INTEIRO no AGORA": close de João andando para a DIREITA (câmera fixa); a mão no peito em "coração" e o sorriso em "agora" ———
    _cena = '23 coracao'; _foco = ['joao']; _alt = 0.36; _dirKey = 'jornada';
    L = ambiente(AMB.campoTarde);
    const al = [-16.0, 1.1, 0.3];
    plano(64.35, 67.40, tt => camAt(pos(al, 0, 6.8, 0.25), al, 36));
    const xj = andaX(t, 64.40, 67.35, -16.75, -15.25), an = andando(t, 64.40, 67.35);
    P_('joao', xj, 0.3, { e: t < 66.55 ? 'serenoN' : 'alegre', look: 0.4, ...(an ? passo(t, 6.0) : {}), ...gesto(PEITO_JA, ease(t, 65.25, 65.68)) });
    _partida = { joao: proj(xj, 1.4, 0.3)[0] };
  } else {
    // ——— 24 · "SEM usar o PASSADO como MULETA": aberto, de tardinha; câmera FIXA; a comitiva segue para a DIREITA e ninguém olha para trás ———
    _cena = '24 sem passado'; _foco = ['jesus']; _alt = 0.25; _dirKey = 'jornada';
    L = ambiente(AMB.campoTarde);
    const c = -12.0, al = [c, 1.0, -0.4];
    plano(67.40, DUR, tt => camAt(pos(al, 0, window._D24 ?? 10.0, 1.2), al, 36));
    const xJ = andaX(t, 67.40, DUR, c - 0.32, c + 1.14), an = andando(t, 67.30, DUR + 1);
    comitiva(t, xJ, 0.5, an, ['joao', 'tiago'], { e: 'serenoN' });
    _partida = { jesus: proj(xJ, 1, 0.5)[0] };
  }

  if (_cena.startsWith('18') || _cena.startsWith('20')) NUVENS.forEach(n => n.visible = false);   // [082 revisão 2] o céu do lugar sem nuvens, como nos outros planos dali
  for (const [o, l] of PLANO_DE) if (!l.some(p => _cena.startsWith(p))) o.visible = false;   // [regra 138] peça presa a um plano só aparece nele
  if (TESTE) testeQuebra(TESTE, t);
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) { for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false); for (const C of [...CIL_POOL, CIL_G, CIL_V, ...CIL_L]) C.G.visible = false; }
  R.render(scene, cam);
}


// casos que PRECISAM falhar, um por regra da AUDIT (scratchpad/082/testes.sh: node aud.mjs historias/082-lucas9-seguir <teste> <a> <b>)
function testeQuebra(T, t) {
  const c = p => _cena.startsWith(p);
  // [082] regras novas
  if (T === 'dirInvertida' && c('03') && _partida) _partida = { jesus: -_partida.jesus };
  if (T === 'dirLavrador' && c('21a') && _anda) _anda = { lavrador: -_anda.lavrador };
  if (T === 'raposaPequena' && c('13')) { camAt(pos([TC + 0.15, 1.45, 0], 0, 26, 0.2), [TC + 0.15, 1.45, 0], 36); }
  if (T === 'raposaCortada' && c('13')) { camAt([cam.position.x - 1.2, cam.position.y, cam.position.z], [_alvo.x - 1.2, _alvo.y, _alvo.z], cam.fov); }
  if (T === 'raposaAtrasada' && c('13') && _animal) _animal.chegou = false;
  if (T === 'ninhoAtrasado' && c('14') && _animal) _animal.chegou = false;
  if (T === 'caboPequeno' && c('21a')) { ARADO.scale.setScalar(0.25); ARADO.updateMatrixWorld(true); }
  if (T !== 'caboPequeno') ARADO.scale.setScalar(1);
  if (T === 'maoLonge' && c('21a') && _pose.lavrador) Object.assign(_pose.lavrador.arms, ikBaixo(-1, 250, 520), ikBaixo(1, 350, 520));
  if (T === 'olharErrado' && c('17') && t > 46.1 && _pose.homem2) _pose.homem2.look = 0.5;
  if (T === 'semMoldura' && c('21a')) VINHETA.visible = false;
  if (T === 'sorriPai' && c('17') && _pose.homem2) _pose.homem2.e = 'alegre';
  if (T === 'palmaVertical' && c('12') && _pose.homem1) _pose.homem1.palmas = 'e';
  if (T === 'ombroT' && c('07') && _pose.joao) { const r = [1, -1].map(s => ikRamo(1, 470, 455, s)).sort((a, b) => bracoPos({ ...SOLTO_O, ...a }, 1).cot[1] - bracoPos({ ...SOLTO_O, ...b }, 1).cot[1])[0]; Object.assign(_pose.joao.arms, r); }
  if (T === 'cotoveloAlto' && c('07') && _pose.joao) { const r = [1, -1].map(s => ikRamo(1, 420, 330, s)).sort((a, b) => bracoPos({ ...SOLTO_O, ...a }, 1).cot[1] - bracoPos({ ...SOLTO_O, ...b }, 1).cot[1])[0]; Object.assign(_pose.joao.arms, r); }
  if (T === 'boiCortado' && c('21a')) camAt([cam.position.x - 1.6, cam.position.y, cam.position.z], [_alvo.x - 1.6, _alvo.y, _alvo.z], cam.fov);
  if (T === 'caixao' && c('17')) { if (!window._cx) { window._cx = new THREE.Mesh(box(1.8, 0.5, 0.6), toon('#5a3a20')); window._cx.name = 'caixao'; scene.add(window._cx); } window._cx.visible = true; window._cx.position.set(22.2, 0.25, -1.4); }
  else if (window._cx) window._cx.visible = false;
  if (T === 'sulcoReto' && c('21c') && _transf) _transf.P = _transf.P0.clone();
  if (T === 'sulcoPequeno' && c('21c')) { camAt(pos([_alvo.x, _alvo.y, _alvo.z], 0, 380, 120), [_alvo.x, _alvo.y, _alvo.z], 38); vinheta(true); }
  // regras herdadas (079 e anteriores)
  if (T === 'cortado' && c('12')) cards.homem1.m.position.x += 1.6;
  if (T === 'citado' && c('06')) _foco = ['tiago'];
  if (T === 'fatia' && c('08')) { const Q = V3(1.0, -0.2, 0.9).unproject(cam); pessoa('pedro', Q.x, Q.z, { e: 'calmo', ...SOLTO_O }, '#ffffff'); }
  if (T === 'cabecaFora' && c('07')) camAt([cam.position.x, cam.position.y - 0.8, cam.position.z], [_alvo.x, _alvo.y - 0.9, _alvo.z], cam.fov);   // a cabeça sai por cima com o tronco dentro
  if (T === 'ceuFaixa' && c('01')) { skyMat.uniforms.hor.value.setRGB(0.42, 0.42, 0.43); skyMat.uniforms.top.value.setRGB(0.40, 0.40, 0.41); }
  if (T === 'cotoveloVira' && c('16') && t > 43.0 && _pose.jesus) { const Pp = _pose.jesus.arms, m = bracoPos(Pp, -1).mao, s0 = ramoDe(Pp, -1); Object.assign(Pp, ikRamo(-1, m[0], m[1], -s0)); }
  if (T === 'antebracoX' && c('12') && _pose.homem1 && t > 33.5) Object.assign(_pose.homem1.arms, ikRamo(-1, 330, 500, -1), ikRamo(1, 270, 500, 1));
  if (T === 'piscaChave' && c('02') && Math.abs(t - 3.84) < 0.05) _pose.jesus.blink = true;
  if (T === 'quadril' && c('12') && t > 33.6 && _pose.homem1) Object.assign(_pose.homem1.arms, ikFora(-1, 175, 640), ikFora(1, 425, 640));
  if (T === 'quadril2' && c('12') && t > 33.59 && t < 33.65 && _pose.homem1) Object.assign(_pose.homem1.arms, ikFora(-1, 175, 640), ikFora(1, 425, 640));   // exatamente 2 quadros
  if (T === 'altZero' && c('07')) _alt = 0;
  if (T === 'corteBrilho' && c('13')) { hemi.intensity *= 0.25; key.intensity *= 0.25; skyMat.uniforms.top.value.multiplyScalar(0.3); skyMat.uniforms.hor.value.multiplyScalar(0.3); }
  if (T === 'nuvemCortada' && c('02')) { const n = NUVENS.find(g => Math.abs(g.position.x) < 60); const Q = V3(1.0, 0.75, 0.99).unproject(cam); const d = Q.sub(cam.position).normalize(); n.position.copy(cam.position).addScaledVector(d, 130); n.visible = true; n.updateMatrixWorld(true); }
  { const C0 = CIDADES[0]; if (C0.userData.x0 === undefined) C0.userData.x0 = C0.position.x; C0.position.x = C0.userData.x0 + (T === 'cidadeCortada' && c('01') ? 6.5 : 0); C0.updateMatrixWorld(true); }
  if (T === 'tronco' && c('15')) { const P = topoCartao('jesus'), d = P.clone().sub(cam.position); d.y = 0; d.normalize(); const E = P.clone().addScaledVector(d, 3); ARESTAS.length = ARESTAS.length - (window._troncoT || 0); ARESTAS.push([E.x, E.z, 0, 4]); window._troncoT = 1; }
  if (T === 'vizinhos' && c('12') && t > 33.5) { const R0 = cards.homem1.m.position; pessoa('jesus', R0.x - 0.62, R0.z, { e: 'calmo', ...APONTA_DD }, '#ffffff'); pessoa('homem1', R0.x, R0.z, { e: 'calmo', ...APONTA_EE }, '#ffffff'); }
  if (T === 'escondido' && c('09')) { const R0 = cards.joao.m.position; poe('tiago', R0.x + 0.1, R0.z - 0.8); }
  if (T === 'partidaCurta' && c('03') && _partida) _partida = { jesus: _partida.jesus * 0.2 };
  if (T === 'partidaCam' && c('03')) camAt([cam.position.x + 0.3 * (t - 7.4), cam.position.y, cam.position.z], [_alvo.x + 0.3 * (t - 7.4), _alvo.y, _alvo.z], cam.fov);
  if (T === 'fala' && c('06') && t > 18.3 && _pose.joao) _falaErr.push('fala(falaFirme ↔ alegre)');
  if (T === 'brilho' && c('09') && t > 25.5) { hemi.intensity *= 8; key.intensity *= 8; skyMat.uniforms.top.value.setRGB(1, 1, 1); skyMat.uniforms.hor.value.setRGB(1, 1, 1); }
  // [082 revisão] regras novas da revisão
  if (T === 'apontaErrado' && c('05') && t > 14.8 && _pose.sam2) Object.assign(_pose.sam2.arms, ikBaixo(1, 470, 600));
  if (T === 'maoBorda' && c('18')) camAt([cam.position.x + 0.45, cam.position.y, cam.position.z], [_alvo.x + 0.45, _alvo.y, _alvo.z], cam.fov);
  if (T === 'cangaCabeca' && c('21b')) { const cg = JUNTA.userData.canga, F = rostoCartao('lavrador'), d = F.clone().sub(cam.position).normalize(); cg.parent.updateMatrixWorld(true); cg.position.copy(cg.parent.worldToLocal(cam.position.clone().addScaledVector(d, cam.position.distanceTo(F) + 1.0))); cg.updateMatrixWorld(true); }
  else if (JUNTA.userData.canga) { JUNTA.userData.canga.position.set(X_CANGA, Y_CANGA, 0); }
  if (T === 'fatiaCasa' && c('11')) camAt([cam.position.x + 0.3, cam.position.y, cam.position.z], [_alvo.x + 0.3, _alvo.y, _alvo.z], cam.fov);
  if (T === 'sumiu' && c('05')) cards.filipe.m.visible = false;
  if (T === 'piscaInicio' && c('11') && t < 29.7 && _pose.jesus) _pose.jesus.blink = true;
  if (T === 'grupoPouco' && c('05')) for (const k of ['sam3', 'sam4', 'sam5', 'sam6']) cards[k].m.visible = false;
  if (T === 'olhaFrente' && c('21b') && t > 58.0 && _pose.lavrador) _pose.lavrador.look = -_pose.lavrador.look;
  if (T === 'olhaAtrasCam' && c('21b') && _olha) _olha.alvo = cam.position.clone().addScaledVector(cam.getWorldDirection(new THREE.Vector3()), -3);
  if (T === 'meioFora' && c('22')) { const J = cards.jesus.m.position; pessoa('pedro', J.x - 0.15, J.z - 1.2, { e: 'calmo', ...SOLTO_O }, '#ffffff'); }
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