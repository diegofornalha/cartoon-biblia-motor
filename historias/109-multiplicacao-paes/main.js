// 109 · Mateus 14:13–21 (Mc 6:30–44 · Lc 9:10–17 · Jo 6:1–13) — "a multiplicação dos pães" (narração 106_mateus-14-13-21.mp3, 62,96 s) — estilo Cartoon 3D.
// Sem texto, letras ou números. Jesus, de luto (nada da morte se mostra: só o rosto), sai de BARCO para a DIREITA, longe da cidade; a galera vai A PÉ pela margem. Ele desembarca,
//   VÊ a multidão e se compadece; CURA um doente (sem ferida nenhuma: o gesto da palma e uma luz suave ATRÁS do corpo; ele se endireita e sorri). Cai a TARDE (o mesmo céu azul,
//   luz quente); os discípulos, PREOCUPADOS, pedem para mandar o povo embora; Jesus, calmo: "não" (a palma à frente do peito) e "dá vocês" (a palma para cima). André traz o CESTO
//   com CINCO PÃES e DOIS PEIXES ASSADOS (contados na palavra). O povo SENTA no capim (câmera alta, de três-quartos: regra 196); Jesus pega o cesto, ergue o rosto e, em "abençoa",
//   a LUZ desce atrás dele (Deus só como luz); PARTE o pão (as metades com o miolo) e entrega a João; Pedro distribui; todos COMEM, satisfeitos; DOZE CESTOS de sobra.
// Lugar: a BEIRA DO LAGO (x = 0 o campo; x = −80 o embarque; x = −40 a trilha). Base: 106-jovem-rico (a aprovada mais recente: V8/V9/V10, W12/W13, dips.mjs); bloco [109] próprio.
//   Casos que PRECISAM falhar: testeQuebra() (?teste=…), em partes/testes.sh.


import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 63.8;   // áudio (62,96) + respiro de 0,8 s do render.sh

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
for (let i = 0; i < 20; i++) {
  const g = new THREE.Group(); scene.add(g); NUVENS.push(g); const s = 6 + rnd(i * 5) * 5, base = [0, -200, 200, 400][i % 4];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 4 | 0) - 2) * 45 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}
// a lua (só aparece nas noites; acesa desde o início do plano)
const LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.2, 32), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), -14, 24, -130, 0);
const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
// [077 revisão · regras 68/109] todo elemento de cenário (pedra, arbusto, árvore) vai num GRUPO registrado em CENARIO, com os TRONCOS (eixo e raio):
//   o plano tira do quadro o que ficaria cortado na borda (cenarioDoPlano) e a AUDIT acusa tronco atrás de uma cabeça e cenário cortado em QUALQUER quadro
const CENARIO = [];
const grupoCen = (tipo, troncos = []) => { const g = new THREE.Group(); scene.add(g); CENARIO.push({ g, tipo, troncos }); return g; };
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { const m = add(grupoCen('pedra'), new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1) { const G = grupoCen('arbusto'); for (let k = 0; k < 3; k++) add(G, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function palmeira(x, z, h, y0 = 0) { const G = grupoCen('palmeira', [[V3(x, y0, z), V3(x + Math.sin(1.2) * 0.25, y0 + h, z), 0.2]]);
  for (let i = 0; i < 6; i++) { const k = i / 6; add(G, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function oliveira(x, z, s = 1) { const G = grupoCen('oliveira', [[V3(x - 0.1 * s, 0, z), V3(x + 0.1 * s, 1.6 * s, z), 0.22 * s]]);
  add(G, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, 0.8 * s, z, 0.025).rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(G, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), x + dx * s, dy * s, z, 0.03).scale.set(1.2, 0.8, 1);
}
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor, y0 = 0, G = scene) {
  add(G, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.04);
  add(G, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
}
const barro = textura('#e2c89a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);


const nuvem = r => new THREE.IcosahedronGeometry(r, 1);
const capim = (cor = '#9aae5a', rep = 10) => textura(cor, g => { for (let i = 0; i < 1400; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '230,240,170' : '70,100,40'},${.12 + rnd(i * 3) * .15})`; g.lineWidth = 2; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i) - .5) * 6, y - 6 - rnd(i * 5) * 10); g.stroke(); } }, rep);


const OBST = [];                   // caixas sólidas perto de quem anda (AUDIT: cartão dentro de objeto)
const pedraTx = textura('#b8a688', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '240,230,210' : '110,90,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 8 + rnd(i) * 26, 5 + rnd(i + 1) * 12, rnd(i * 5) * 3, 0, 7); g.fill(); } }, 1);

const ARESTAS = [], CASAS_M = [];
const BANCO = [0, -900], BANCO_H = 0.55;   // (081: o banco da praça; aqui não existe — fica longe e invisível, só para a AUDIT herdada)
{ const b = add(scene, new THREE.Mesh(box(0.7, BANCO_H, 0.3), toon('#ffffff', { map: pedraTx })), BANCO[0], BANCO_H / 2, BANCO[1], 0.03); b.visible = false; OBST.push({ m: b, o: 'banco' }); }
// ═════════ [081] a CANGA (o jugo): viga de madeira escura (1,3 m) com DOIS PARES de pinos PARA CIMA (regra 62: pinos para baixo parecem mesa) ═════════
const CANGA = new THREE.Group(); scene.add(CANGA);
const CANGA_L = 1.15, CANGA_PINOS = [-0.52, -0.37, 0.37, 0.52];   // [081] 1,15 m: as pontas não encostam nos figurantes do fundo
{ const mad = toon('#7a4a24');
  add(CANGA, new THREE.Mesh(box(CANGA_L, 0.1, 0.13), mad), 0, 0, 0, 0.02);
  for (const x of CANGA_PINOS) add(CANGA, new THREE.Mesh(cil(0.022, 0.026, 0.16, 8), mad), x, 0.13, 0, 0.012); }
const CANGA_CEN = { g: CANGA, tipo: 'canga', troncos: [], fixo: false }; CENARIO.push(CANGA_CEN);
const CANGA_CHAO = V3(-0.78, 0.05, 0.62);   // [v82 rev] onde ela fica, deitada no chão AO LADO dele (0,4 m do corpo), um pouco à frente: nunca entre os pés
// ═════════ [081] ADEREÇOS DESENHADOS (cesto de pães, pão grande e as duas metades): cartões virados para a câmera, no traço e na paleta dos personagens (contorno ameixa) ═════════
const PXM = 0.0016;   // metros por pixel dos adereços
const _ell = (g, x, y, rx, ry, cor, w = 7, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fillStyle = cor; g.fill(); if (w) { g.lineWidth = w; g.strokeStyle = INK; g.stroke(); } };
function mkAdereco(wpx, hpx, desenha, pxm = PXM) { const cv = canvas(wpx, hpx), g = cv.getContext('2d'), t = tex(cv);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(wpx * pxm, hpx * pxm), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide }));
  m.visible = false; m.renderOrder = 2; scene.add(m); return { m, g, t, key: null, desenha, wpx, hpx, pxm }; }
function poeAdereco(A, P, luzc, estado = '', rot = 0) { if (A.key !== estado) { A.g.clearRect(0, 0, A.wpx, A.hpx); A.desenha(A.g, estado); A.t.needsUpdate = true; A.key = estado; }
  A.m.visible = true; A.m.scale.set(1, 1, 1); A.m.position.copy(P); A.m.quaternion.copy(cam.quaternion); if (rot) A.m.rotateZ(rot); A.m.material.color.set(luzc); A.m.updateMatrixWorld(); return A; }
// ponto do adereço (em pixels do desenho) no mundo
const ptAdereco = (A, px, py) => A.m.localToWorld(V3((px - A.wpx / 2) * A.pxm, (A.hpx / 2 - py) * A.pxm, 0));
// o CESTO DE PÃES: 0,40 m × 0,29 m; o corpo trançado em baixo, três pães por cima. Pegas: as laterais do corpo (px 22 e 228, py 150); o fundo em py 172
function desenhaCesto(g) {
  _ell(g, 82, 66, 52, 30, '#e0a858'); _ell(g, 168, 62, 50, 28, '#d8984a'); _ell(g, 125, 62, 46, 26, '#e8b868');
  for (const [x, y] of [[70, 56], [158, 52], [116, 54]]) { g.strokeStyle = 'rgba(255,240,200,.75)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 22, y - 4); g.stroke(); }
  const body = () => { g.beginPath(); g.moveTo(14, 84); g.lineTo(236, 84); g.lineTo(206, 172); g.lineTo(44, 172); g.closePath(); };
  body(); g.fillStyle = '#b07838'; g.fill(); g.save(); g.clip(); for (let i = 0; i < 5; i++) { g.strokeStyle = '#7a4a20'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 100 + i * 18); g.lineTo(250, 100 + i * 18); g.stroke(); }
  for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(122,74,32,.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(30 + i * 24, 84); g.lineTo(48 + i * 19, 172); g.stroke(); } g.restore();
  body(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(8, 76, 234, 20, 9); g.fillStyle = '#c48a44'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
const CESTO_PEGA = [[22, 132], [228, 132]], CESTO_FUNDO = [125, 172], CESTO_ALCA = [125, 36];
const PXC = 0.0018;   // o cesto: 0,45 m × 0,33 m
const CESTO_E = mkAdereco(250, 182, desenhaCesto, PXC), CESTO_H = mkAdereco(250, 182, desenhaCesto, PXC);
// o PÃO GRANDE (0,50 m × 0,30 m): inteiro, ou as duas METADES com a borda rasgada e o MIOLO claro virados para a câmera (regra 44)
const PAO_W = 312, PAO_H = 188, PAO_C = [156, 96];
function cascaPao(g, lado, emenda = false) {   // lado: 0 inteiro, −1 metade esquerda, +1 metade direita (a borda rasgada em x ≈ 156)
  const cx = PAO_C[0], cy = PAO_C[1], rx = 146, ry = 84, zig = [];
  for (let i = 0; i <= 16; i++) zig.push([cx + 7 * Math.sin(i * 2.3) + 4 * (rnd(i * 5.7) - 0.5), cy - ry + 4 + i * (2 * ry - 8) / 16]);   // borda rasgada IRREGULAR e macia (o zigue-zague regular lia como dentes)
  const forma = () => { g.beginPath(); if (!lado) { g.ellipse(cx, cy, rx, ry, 0, 0, 7); return; }
    const a0 = lado < 0 ? -Math.PI / 2 : Math.PI / 2; g.ellipse(cx, cy, rx, ry, 0, a0, a0 - Math.PI, true);   // o arco de fora (de cima para baixo pelo lado de fora)
    if (lado < 0) for (let i = zig.length - 1; i >= 0; i--) g.lineTo(zig[i][0], zig[i][1]); else for (const p of zig) g.lineTo(p[0], p[1]); g.closePath(); };
  forma(); const gr = g.createLinearGradient(0, cy - ry, 0, cy + ry); gr.addColorStop(0, '#eab060'); gr.addColorStop(1, '#b8722e'); g.fillStyle = gr; g.fill();
  g.save(); forma(); g.clip();
  for (const [x, y] of [[70, 70], [130, 58], [192, 60], [246, 76]]) { g.strokeStyle = '#f6d898'; g.lineWidth = 9; g.beginPath(); g.moveTo(x - 18, y + 14); g.lineTo(x + 18, y - 10); g.stroke(); }
  if (lado) { g.beginPath(); for (const [i, p] of zig.entries()) i ? g.lineTo(p[0] + lado * 34, p[1]) : g.moveTo(p[0] + lado * 34, p[1]); for (let i = zig.length - 1; i >= 0; i--) g.lineTo(zig[i][0], zig[i][1]); g.closePath(); g.fillStyle = '#fbeccb'; g.fill();
    for (let i = 0; i < 12; i++) _ell(g, cx + lado * (10 + rnd(i) * 20), cy - 66 + i * 12, 2.5 + rnd(i * 3) * 3.5, 2 + rnd(i * 5) * 2.5, '#e2c48e', 0); }
  g.restore(); forma(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  if (emenda) { g.beginPath(); zig.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.lineWidth = 3.5; g.strokeStyle = INK; g.stroke(); } }   // [v82 rev] rejuntado: UMA linha fina de emenda
const PXP = 0.0021;   // o pão: 0,66 m × 0,39 m (≥ 10% da altura no plano da briga)
const PAO = mkAdereco(PAO_W, PAO_H, (g, e) => cascaPao(g, 0, e === 'e'), PXP);
const MEIA = [mkAdereco(PAO_W, PAO_H, g => cascaPao(g, -1), PXP), mkAdereco(PAO_W, PAO_H, g => cascaPao(g, 1), PXP)];   // [0] a metade ESQUERDA (fica com quem está à esquerda), [1] a DIREITA
// as MIGALHAS que caem quando o pão rasga: miolo claro, com volume, e ficam no chão (regra 112)
const MIGALHAS = Array.from({ length: 16 }, (_, i) => { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.018 + rnd(i * 7) * 0.012, 0), toon(i % 3 ? '#f4e0b4' : '#e2b46a')), 0, -9, 0, 0.006); m.visible = false; return m; });
let _migReg = [];
// t0 = o instante do rasgo; P0 = o ponto do rasgo (no mundo); chao = altura do chão (ou do banco) onde elas param
let _migT0 = 33.2;
function migalhas(t, t0, P0) { _migT0 = t0; _migReg = []; MIGALHAS.forEach((m, i) => { const a = t - t0 - i * 0.012; if (a < 0) return; const dx = (rnd(i) - 0.5) * 0.5, dz = (rnd(i * 3) - 0.5) * 0.25 + 0.12;
  const xf = P0.x + dx, zf = P0.z + dz, chao = Math.abs(xf - BANCO[0]) < 0.34 && Math.abs(zf - BANCO[1]) < 0.14 ? BANCO_H + 0.012 : 0.02;   // param no banco ou no chão
  const y = Math.max(chao, P0.y - 0.02 - 4.9 * a * a); const k = Math.min(1, a / Math.sqrt(Math.max(0.01, (P0.y - chao) / 4.9)));
  m.visible = true; m.position.set(P0.x + dx * k, y, P0.z + dz * k); m.rotation.set(i, i * 2, i * 3); _migReg.push(m); }); }
// a moldura dourada da metáfora (presa à câmera, cobrindo a borda do quadro; de 072/075)
const MOLDURA = new THREE.Group(); scene.add(MOLDURA);
{ const mold = toon('#d8a640', { emissive: new THREE.Color('#ffcf70'), emissiveIntensity: 0.12 });
  for (const [w, h, x, y] of [[1, 0.035, 0, 0.4825], [1, 0.035, 0, -0.4825], [0.035, 1, 0.4825, 0], [0.035, 1, -0.4825, 0]]) add(MOLDURA, new THREE.Mesh(box(w, h, 0.03), mold), x, y, 0, 0.004); }
function moldura(on) { MOLDURA.visible = on; if (!on) return; const d = 0.6, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360);
  MOLDURA.position.copy(cam.position).add(new THREE.Vector3(0, 0, -d).applyQuaternion(cam.quaternion)); MOLDURA.quaternion.copy(cam.quaternion); MOLDURA.scale.set(hh * W / H * 1.02, hh * 1.02, 1); }
const GOTA_AGUA = [];   // (não há água nesta história)
// ═════════ as GOTAS DE LUZ (o espírito derramado): douradas saturadas, com contorno (regra 46), descem de fora do quadro e chegam às mãos em concha ═════════
const ORBES = Array.from({ length: 48 }, () => { const m = add(scene, new THREE.Mesh(esfera(0.055, 14, 10), toon('#ffc21a', { emissive: new THREE.Color('#ff9a00'), emissiveIntensity: 0.55 })), 0, -9, 0, 0.012); m.visible = false; return m; });
let _oi = 0;
const ORB_LEAD = new THREE.Object3D(); scene.add(ORB_LEAD);
function orbe(P, s = 1) { const m = ORBES[_oi++]; if (!m || s <= 0.02) return null; m.visible = true; m.position.copy(P); m.scale.setScalar(s); _parts.push(['luz', m]); return m; }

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
// ——— personagens: PAULO (o manto vinho de 071/076), o HOMEM liberto (túnica azul-clara: a canga escura e o cesto têm ≥ 40 de luminância de diferença, regra 55),
//     o POBRE (túnica crua clara), o EGOÍSTA (manto roxo-escuro), os dois que BRIGAM pelo pão (azul-escuro e vinho-escuro: o pão dourado se destaca), o ESCRIBA da lembrança
//     (manto escuro com o xale claro) e cinco figurantes da praça ———

// ═════════ [091] ajudantes de lugar (de 087) ═════════
const MX = 0;
function elipG(rx, ry, rz, ws = 18, hs = 12) { const g = new THREE.SphereGeometry(1, ws, hs); g.scale(rx, ry, rz); return g; }
const pisoTx = (cor, linha, rep) => textura(cor, g => { g.strokeStyle = linha; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,250,235' : '120,90,60'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }, rep);
const blocoTx = (cor, rep = 1) => textura(cor, g => { g.strokeStyle = 'rgba(90,60,40,.40)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let i = 0; i < 4; i++) { const x = i * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,225' : '120,90,60'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 12, 3 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); } }, rep);
// uma CIDADE de muralha (de 085): muro com ameias, duas torres e a porta em arco (vão escuro, sem folha: regra 114); com casas por cima do muro se completa
function cidade(x, z, s = 1, larg = 34, completa = true) {
  const muro = toon('#ffffff', { map: blocoTx('#e6cc94', Math.max(1, Math.round(3 * s))) }), muro2 = toon('#ffffff', { map: blocoTx('#dcc088', 1) });
  add(scene, new THREE.Mesh(box(larg * s, 4.2 * s, 1.4 * s), muro), x, 2.1 * s, z, 0.04 * s);
  for (let i = 0; i * 1.05 * s <= larg * s / 2 - 0.3 * s; i++) for (const sg of i ? [-1, 1] : [1]) add(scene, new THREE.Mesh(box(0.62 * s, 0.55 * s, 1.4 * s), muro2), x + sg * i * 1.05 * s, 4.47 * s, z, 0.025 * s);
  for (const sg of [-1, 1]) { add(scene, new THREE.Mesh(box(2.6 * s, 6.0 * s, 2.6 * s), muro), x + sg * 4.2 * s, 3.0 * s, z + 0.2 * s, 0.04 * s);
    for (const [dx, dz] of [[-0.95, -0.95], [0, -0.95], [0.95, -0.95], [-0.95, 0.95], [0, 0.95], [0.95, 0.95], [-0.95, 0], [0.95, 0]]) add(scene, new THREE.Mesh(box(0.55 * s, 0.5 * s, 0.55 * s), muro2), x + sg * 4.2 * s + dx * s, 6.25 * s, z + 0.2 * s + dz * s, 0.02 * s); }
  const esc = new THREE.MeshBasicMaterial({ color: '#4a3020' });
  add(scene, new THREE.Mesh(box(2.0 * s, 2.3 * s, 0.06 * s), esc), x, 1.15 * s, z + 0.72 * s, 0);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(1.0 * s, 24, 0, Math.PI), esc), x, 2.3 * s, z + 0.76 * s, 0);
  if (!completa) return;
  const cores = ['#efe0c0', '#e8d4ac', '#f2e6cc', '#e2caa0'];
  for (let i = 0; i < 7; i++) { const cx = x + (i - 3) * 3.4 * s + (rnd(i * 3) - 0.5) * s, h = (4.6 + rnd(i * 7) * 2.2) * s, cz = z - (3 + rnd(i * 5) * 4) * s;
    if (Math.abs(cx - x) < 2.5 * s) continue; casa(cx, cz, 2.6 * s, h, 2.4 * s, cores[i % 4]); }
}
// aldeia pequena ao longe (casinhas de barro com teto plano), centro (x, z), escala s
function aldeia(x, z, s = 1, n = 7) { const cores = ['#efe0c0', '#e8d4ac', '#f2e6cc', '#e2caa0'];
  for (let i = 0; i < n; i++) casa(x + (i - (n - 1) / 2) * 3.0 * s + (rnd(i * 3 + x) - 0.5) * s, z - rnd(i * 5 + x) * 3 * s, 2.4 * s, (2.4 + rnd(i * 7) * 1.4) * s, 2.2 * s, cores[i % 4]); }
// morros ao fundo (verde-oliva saturado, nunca azul-acinzentado: lição 080)
const MORRO_M = toon('#86a45c');   // [087 revisão] uma só cor e sem contorno: as emendas entre os morros não viram degrau
function morros(x, z, n = 5, larg = 140) { for (let i = 0; i < n; i++) add(scene, new THREE.Mesh(elipG(18 + rnd(i * 3 + x) * 10, 7 + rnd(i * 5 + x) * 5, 10), MORRO_M), x + (i - (n - 1) / 2) * larg / n, 0, z - rnd(i * 7) * 15, 0); }
const terraTx = (cor = '#c8a46c', rep = 6) => textura(cor, g => { for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,232,190' : '130,95,55'},${.10 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 10, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
// a ESTRADA de terra (faixa ao longo de x, 1 cm acima do chão + polygonOffset: regra 49)
function estrada(x0, x1, z, larg = 2.6) { const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, larg), toon('#ffffff', { map: terraTx('#d2b07a', 1), polygonOffset: true, polygonOffsetFactor: -2 }));
  m.material.map.repeat.set((x1 - x0) / 5, larg / 5); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, 0.042, z); scene.add(m); return m; }

// (095) a lamparina de mão e o alqueire ficam definidos (a auditoria herdada os conhece), mas não aparecem nesta história
const BQ = V3(-200, 0, -900), BQ_H = 0.70;
const LAMPA = new THREE.Group(); scene.add(LAMPA);
const CHAMA_L = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.055, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a', fog: false }));
{ const barroL = toon('#b8743a'); add(LAMPA, new THREE.Mesh(elipG(0.075, 0.032, 0.055), barroL), 0, 0.032, 0, 0.008); CHAMA_L.position.set(0.098, 0.088, 0); LAMPA.add(CHAMA_L); }
LAMPA.visible = false;
const chamaW = () => CHAMA_L.getWorldPosition(V3(0, 0, 0));
const ALQ = new THREE.Group(); scene.add(ALQ); const ALQ_H = 0.26; ALQ.visible = false;
const ALQ_PEGA = () => ALQ.localToWorld(V3(0, ALQ_H + 0.03, 0));
// geometria única a partir de peças, contorno por inflar (de 099)
function mergeGeo(parts) { const pos = [], nor = [];
  for (const [g0, M] of parts) { const g = g0.index ? g0.toNonIndexed() : g0.clone(); g.applyMatrix4(M); pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return G; }
const MZ = (x, y, z, rz = 0, ry = 0, rx = 0) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z);
function infla(G, th) { const g = G.clone(), p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * th, p.getY(i) + n.getY(i) * th, p.getZ(i) + n.getZ(i) * th); p.needsUpdate = true; return g; }
function contornoInfla(m, th) { const o = new THREE.Mesh(infla(m.geometry, th), inkMat); m.add(o); return m; }
// o FEIXE 3D de trigo dourado (de 099, aprovado), amarrado no meio com a corda (a pega)
function feixe(tipo) { const G = new THREE.Group(); scene.add(G); const J = tipo === 'J', c1 = J ? '#4a6c50' : '#d8b04a', c2 = J ? '#3a2848' : '#ecc254', n = J ? 11 : 14, parts = [], heads = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + rnd(i) * 0.3, rt = J ? 0.085 : 0.095, T = V3(Math.cos(a) * rt, 0.42 + rnd(i * 3) * 0.05, Math.sin(a) * rt * 0.55), Bt = V3(Math.cos(a) * 0.065, -0.32, Math.sin(a) * 0.036), M0 = V3(Math.cos(a) * 0.03, 0, Math.sin(a) * 0.017);
    for (const [P, Q] of [[M0, T], [M0, Bt]]) { const d = Q.clone().sub(P); parts.push([cil(0.006, 0.006, d.length(), 5), new THREE.Matrix4().compose(P.clone().add(Q).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), d.normalize()), V3(1, 1, 1))]); }
    heads.push([elipG(0.019, 0.046, 0.017, 6, 4), MZ(T.x, T.y + 0.025, T.z, -Math.cos(a) * 0.2)]); }
  const b = new THREE.Mesh(mergeGeo(parts), toon(c1)), h = new THREE.Mesh(mergeGeo(heads), toon(c2)); G.add(b); G.add(h); contornoInfla(b, 0.004); contornoInfla(h, 0.004);
  add(G, new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.013, 6, 16), toon('#7a4a24')), 0, 0, 0, 0.006).rotation.x = Math.PI / 2;
  G.visible = false; return G; }
const FEIXE_T = feixe('T');
const areiaTx = (cor = '#e2c48a', rep = 12) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '150,100,60'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
function piramides(x, z) { for (const [dx, dz, s] of [[-16, -6, 9], [8, -14, 12], [26, -8, 8]]) { const p = add(scene, new THREE.Mesh(new THREE.ConeGeometry(s * 0.75, s, 4), toon('#e0c080')), x + dx, s / 2, z + dz, 0.08); p.rotation.y = Math.PI / 4; } }
// parede egípcia: SÓ faixas geométricas (listras e triângulos), NENHUMA letra, hieróglifo ou figura
const paredeEg = (base = '#e8d4a8') => textura(base, g => { for (const [y, c] of [[30, '#3a6ac0'], [52, '#c0402a'], [74, '#3a8a7a'], [440, '#3a6ac0'], [462, '#c0402a']]) { g.fillStyle = c; g.fillRect(0, y, 512, 16); }
  for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#e8b830' : '#3a8a7a'; g.beginPath(); g.moveTo(i * 32, 120); g.lineTo(i * 32 + 32, 120); g.lineTo(i * 32 + 16, 96); g.closePath(); g.fill(); } }, 1);
function colunaEg(x, z, h = 5.2, r = 0.34, cor = '#e8d8b0') { const G = grupoCen('coluna', [[V3(x, 0, z), V3(x, h, z), r]]); CENARIO[CENARIO.length - 1].fixo = true;
  add(G, new THREE.Mesh(cil(r, r * 1.08, h, 16), toon(cor)), x, h / 2, z, 0.035);
  for (const [y, c] of [[0.5, '#3a6ac0'], [0.62, '#c0402a'], [h - 0.9, '#3a8a7a'], [h - 0.78, '#3a6ac0']]) add(G, new THREE.Mesh(cil(r + 0.02, r + 0.02, 0.09, 16), toon(c)), x, y, z, 0);
  add(G, new THREE.Mesh(cil(r * 1.55, r * 0.95, 0.55, 16), toon('#7aa86a')), x, h + 0.2, z, 0.03);
  add(G, new THREE.Mesh(box(r * 3.4, 0.2, r * 3.4), toon('#d8c49a')), x, h + 0.55, z, 0.03); return G; }
// ═════════ [109] LUGARES: a BEIRA DO LAGO (um mundo só: a praia corre ao longo de x em z = SH; a água para z < SH; a outra margem longe, com a cidade) ═════════
//   x = 0: o CAMPO de capim onde Jesus desembarca e o povo senta · x = −80: o embarque (o barco sai da margem, a cidade fica para trás) · x = −40: a trilha da margem (a galera vai a pé)
const SH = -6;                       // a linha da praia
const XB = -80, XT = -40;            // o barco (02) e a trilha (03)
const repTx = (t, rx, rz) => { t.repeat.set(rx, rz); return t; };
// o capim (z de SH + 1,4 até longe), a faixa de areia molhada e seca (regras 94/160: textura em tudo)
add(scene, new THREE.Mesh(box(700, 0.06, 150), toon('#ffffff', { map: repTx(capim('#a2b862', 1), 140, 30) })), 0, 0, SH + 1.4 + 75, 0);
add(scene, new THREE.Mesh(box(700, 0.06, 2.0), toon('#ffffff', { map: repTx(terraTx('#e2cc98', 1), 140, 1) })), 0, -0.006, SH + 0.45, 0);
// a ÁGUA (texto riscado claro, nunca lisa: regras 94/136/160) e a OUTRA MARGEM (terra, morros verde-oliva, a cidade de muralha longe)
const AGUA_TX = textura('#ffffff', g => { for (let i = 0; i < 300; i++) { const y = rnd(i * 3.1) * 512, x = rnd(i * 7.7) * 512, w = 30 + rnd(i * 1.3) * 120;
  g.fillStyle = i % 4 === 0 ? 'rgba(255,236,200,.45)' : 'rgba(225,240,255,.40)'; g.fillRect(x, y, w, 2 + rnd(i) * 3); } }, 1);
AGUA_TX.repeat.set(70, 40);
const aguaMat = toon('#4f86c4', { emissive: new THREE.Color('#1e4a7c'), emissiveIntensity: 0.35, map: AGUA_TX });
const AGUA = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(700, 140), aguaMat), 0, -0.02, SH - 70, 0); AGUA.rotation.x = -Math.PI / 2;
add(scene, new THREE.Mesh(box(700, 0.06, 200), toon('#ffffff', { map: repTx(capim('#98b05a', 1), 100, 30) })), 0, 0, SH - 140 - 100, 0);
morros(-60, -175, 7, 260); morros(160, -180, 6, 240); morros(-260, -180, 5, 200);
cidade(XB - 36, -152, 1.6, 30, true);   // a cidade fica do lado ESQUERDO do embarque, do outro lado da água: o barco anda para a DIREITA, para longe dela
aldeia(XB - 62, -150, 1.4, 6);
// morros atrás do campo (quem olha para +z vê terra, nunca o vazio)
morros(0, 140, 7, 260);
// pedras e arbustos na beira (o "lugar deserto": nenhuma casa por perto)
rocha(-6.2, SH + 2.4, 0.45, 1); rocha(6.8, SH + 2.0, 0.4, 2); arbusto(-7.4, SH + 3.4, 1.1); arbusto(7.6, SH + 3.8, 1.0);
oliveira(-9.5, 4.0, 1.1); oliveira(9.8, 5.0, 1.0); oliveira(-12.0, 9.0, 1.05); oliveira(12.5, 9.5, 1.1);
rocha(XT - 6, SH + 2.6, 0.4, 3); arbusto(XT + 7, SH + 3.2, 1.0); oliveira(XT - 12, 3.0, 1.0); oliveira(XT + 13, 4.0, 1.05);
// ——— o BARCO (o casco da 044/067: tábuas, a faixa azul, o convés, as bordas, o mastro com a vela enrolada) ———
const BARCO = new THREE.Group(); BARCO.scale.setScalar(0.62); scene.add(BARCO);
const DECK = 0.5;
{ const sh = new THREE.Shape(); sh.moveTo(-3.5, DECK); sh.lineTo(-4.3, 1.45); sh.quadraticCurveTo(-3.9, -0.4, -2.5, -0.5); sh.lineTo(2.3, -0.5); sh.quadraticCurveTo(3.9, -0.4, 4.5, 1.55); sh.lineTo(3.6, DECK); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 2.1, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2, curveSegments: 16 }); geo.translate(0, 0, -1.05);
  const tabua = textura('#8a5a32', g => { g.strokeStyle = 'rgba(50,25,10,.5)'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, i * 128 + 5); g.lineTo(512, i * 128 + 5); g.stroke(); } }, 1);
  add(BARCO, new THREE.Mesh(geo, [toon('#ffffff', { map: tabua }), toon('#6a4022')]), 0, 0, 0, 0.05);
  add(BARCO, new THREE.Mesh(box(7.6, 0.1, 0.06), toon('#2f6a8a')), 0, 0.15, 1.1, 0.02);
  add(BARCO, new THREE.Mesh(box(7.0, 0.06, 2.0), toon('#b8844e')), 0.05, DECK, 0, 0.02);
  for (const s of [-1, 1]) add(BARCO, new THREE.Mesh(box(7.2, 0.5, 0.1), toon('#7a4a28')), 0.05, DECK + 0.25, s * 1.05, 0.025);
  add(BARCO, new THREE.Mesh(cil(0.08, 0.11, 4.6, 10), toon('#6a4428')), -2.4, DECK + 2.3, -0.6, 0.025);
  const verga = add(BARCO, new THREE.Mesh(cil(0.06, 0.06, 3.4, 8), toon('#6a4428')), -2.4, DECK + 4.1, -0.5, 0.02); verga.rotation.z = Math.PI / 2;
  add(BARCO, new THREE.Mesh(cil(0.17, 0.17, 3.1, 10), toon('#efe4c8')), -2.4, DECK + 3.9, -0.5, 0.03).rotation.z = Math.PI / 2; }
const BARCO_Y = -0.12, DECK_Y = BARCO_Y + (DECK + 0.03) * 0.62;   // a altura do convés no mundo (onde ficam os pés)
// a PRANCHA de desembarque (da borda do barco até a areia): Jesus desce por ela (regra 17: ninguém dentro do barco; o pé sempre numa superfície)
const PRANCHA = add(scene, new THREE.Mesh(box(0.42, 0.05, 1.9), toon('#9a6a3a')), 0, 0, 0, 0.02); PRANCHA.visible = false;
// as ONDINHAS (a água se mexe em função do tempo: render puro, regra 198)
function aguaEm(t) { AGUA_TX.offset.set((t * 0.012) % 1, (t * 0.02) % 1); }
// ——— a MULTIDÃO LONGE (os "cinco mil"): figurinhas simples (corpo + cabeça, cores das roupas), nos dois lados do campo, ao longo da praia; em pé até o "sentar",
//     depois sentadas em rodas (a altura do corpo desce em rampa, função do tempo). Não são cartões: ficam a ≥ 7 m de quem fala, como cenário ———
const MULT_N = 340, MULT = [];
{ const cores = ['#c86a3a', '#4f78b0', '#e8dcc0', '#7a5a9a', '#5a8a4a', '#d8b04a', '#a04a3a', '#3a6a8a', '#e6d3b0', '#8a5a34'], peles = ['#e2b48c', '#c99a72', '#a8724e', '#d9a87e'];
  const corpoG = new THREE.ConeGeometry(0.3, 1.0, 10); corpoG.translate(0, 0.5, 0);
  const corpo = new THREE.InstancedMesh(corpoG, toon('#ffffff'), MULT_N), cab = new THREE.InstancedMesh(esfera(0.15, 10, 8), toon('#ffffff'), MULT_N);
  const cont = new THREE.InstancedMesh(corpoG, inkMat, MULT_N), contC = new THREE.InstancedMesh(esfera(0.15, 10, 8), inkMat, MULT_N);
  const c = new THREE.Color();
  for (let i = 0; i < MULT_N; i++) { const lado = i % 2 ? 1 : -1, roda = Math.floor(i / 10), j = i % 10, atras = i >= 260, ra = Math.floor((i - 260) / 10);
    const cx = atras ? -4.6 + (ra % 4) * 3.05 + rnd(ra) * 0.5 : lado * (8 + (roda % 6) * 4.2 + rnd(roda) * 1.2), cz = atras ? 5.4 + Math.floor(ra / 4) * 3.0 + rnd(ra * 3) * 0.4 : SH + 2.2 + Math.floor(roda / 6) * 3.4 + rnd(roda * 3) * 0.8;   // (atras: as rodas ATRÁS do povo do campo)
    const a = j / 10 * Math.PI * 2 + rnd(roda * 7), r = 1.0 + rnd(i * 3) * 0.25;   // rodas de ~10 (Mc 6,40: "em grupos")
    MULT.push({ x: cx + Math.cos(a) * r * 1.3, z: cz + Math.sin(a) * r * 0.8, s: 0.8 + rnd(i * 11) * 0.25 });
    corpo.setColorAt(i, c.set(cores[Math.floor(rnd(i * 5) * cores.length)])); cab.setColorAt(i, c.set(peles[Math.floor(rnd(i * 13) * peles.length)])); }
  for (const m of [corpo, cab, cont, contC]) { m.frustumCulled = false; scene.add(m); }
  MULT.corpo = corpo; MULT.cab = cab; MULT.cont = cont; MULT.contC = contC; }
const _mm = new THREE.Matrix4(), _mq = new THREE.Quaternion(), _ms = new THREE.Vector3(), _mp = new THREE.Vector3();
// k = 0 em pé, 1 sentado (rampa); on = visível
function multidao(on, k = 0) { for (const m of [MULT.corpo, MULT.cab, MULT.cont, MULT.contC]) m.visible = on; if (!on) return;
  MULT.forEach((q, i) => { const s = q.s, hc = lerp(1.0, 0.5, k) * s, larg = lerp(1, 1.5, k);
    _mm.compose(_mp.set(q.x, 0, q.z), _mq.identity(), _ms.set(larg * s, hc, larg * s)); MULT.corpo.setMatrixAt(i, _mm);
    _mm.compose(_mp.set(q.x, 0, q.z), _mq.identity(), _ms.set(larg * s * 1.08, hc * 1.04, larg * s * 1.08)); MULT.cont.setMatrixAt(i, _mm);
    _mm.compose(_mp.set(q.x, hc + 0.13 * s, q.z), _mq.identity(), _ms.set(s, s, s)); MULT.cab.setMatrixAt(i, _mm);
    _mm.compose(_mp.set(q.x, hc + 0.13 * s, q.z), _mq.identity(), _ms.set(s * 1.15, s * 1.15, s * 1.15)); MULT.contC.setMatrixAt(i, _mm); });
  for (const m of [MULT.corpo, MULT.cab, MULT.cont, MULT.contC]) m.instanceMatrix.needsUpdate = true; }
const CASAS_A = [];   // (nenhuma casa perto de quem aparece: a cidade fica do outro lado da água)
// ═════════ [109] ADEREÇOS DESENHADOS (no traço e na paleta dos cartões): o CESTO dos cinco pães e dois peixes, os PÃES e os PEIXES soltos (cada um é um adereço: a CONTA
//   na tela, regras 134/179), o pão que Jesus PARTE (as metades com o miolo claro: regra 44), os pedaços que o povo COME e os DOZE CESTOS de sobra ═════════
const PXK = 0.0016;   // o cesto: 300 × 170 px → 0,48 m × 0,27 m  [v110 rev: cabe inteiro no insert das mãos]
function desenhaCesto5(g) {
  const body = () => { g.beginPath(); g.moveTo(14, 40); g.lineTo(286, 40); g.lineTo(250, 160); g.lineTo(50, 160); g.closePath(); };
  body(); g.fillStyle = '#d8a860'; g.fill(); g.save(); g.clip(); for (let i = 0; i < 7; i++) { g.strokeStyle = '#a87438'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 56 + i * 17); g.lineTo(300, 56 + i * 17); g.stroke(); }
  for (let i = 0; i < 12; i++) { g.strokeStyle = 'rgba(168,116,56,.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(24 + i * 23, 40); g.lineTo(54 + i * 17.5, 160); g.stroke(); } g.restore();
  body(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(6, 30, 288, 22, 10); g.fillStyle = '#e6b870'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
const CESTO5_PEGA = [[72, 62], [228, 62]];   // [v110] as mãos na BORDA da frente (0,28 m entre elas = MAO_CESTO): cotovelos abaixo do ombro
const CESTO5 = mkAdereco(300, 170, desenhaCesto5, PXK);
// um PÃO (o mesmo desenho do pão grande, achatado e com os cortes; 0,14 m) e um PEIXE COZIDO (dourado-castanho, as marcas da brasa, o olho fechado: nada vivo, nada cru)
const PXL = 0.00045;   // o pão: 312 × 188 px → 0,14 m × 0,085 m
const mkPao = () => mkAdereco(PAO_W, PAO_H, g => cascaPao(g, 0), PXL);
function desenhaPeixe(g) {
  g.beginPath(); g.moveTo(26, 30); g.lineTo(4, 10); g.lineTo(6, 52); g.closePath(); g.fillStyle = '#b06a2e'; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();   // a cauda
  const corpo = () => { g.beginPath(); g.ellipse(76, 31, 54, 22, 0, 0, 7); };
  corpo(); const gr = g.createLinearGradient(0, 9, 0, 53); gr.addColorStop(0, '#e2a35a'); gr.addColorStop(1, '#a8642a'); g.fillStyle = gr; g.fill();
  g.save(); corpo(); g.clip(); for (let i = 0; i < 4; i++) { g.strokeStyle = 'rgba(90,48,18,.75)'; g.lineWidth = 5; g.beginPath(); g.moveTo(44 + i * 20, 14); g.lineTo(32 + i * 20, 48); g.stroke(); } g.restore();
  corpo(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  g.lineWidth = 4; g.beginPath(); g.arc(112, 26, 5, 0.2, Math.PI - 0.2); g.stroke(); }   // o olho FECHADO (um tracinho curvo): peixe assado, não um bicho vivo
const PXF = 0.0015;   // o peixe: 132 × 62 px → 0,20 m × 0,09 m  [v110 rev: cabe atrás da borda do cesto menor]
const mkPeixe = () => mkAdereco(132, 62, desenhaPeixe, PXF);
const PAES5 = Array.from({ length: 5 }, () => mkAdereco(PAO_W, PAO_H, g => cascaPao(g, 0), 0.00042)), PEIXES2 = Array.from({ length: 2 }, mkPeixe);
// onde cada um fica no desenho do cesto (px do cesto): dois pães atrás, três na frente, os dois peixes deitados na borda da frente
// [v110 rev · regra 138] nada flutua: os dois de TRÁS ficam ATRÁS do cesto (a borda cobre a parte de baixo), os três da frente apoiados na borda; os peixes atrás, entre eles
const LUGAR5 = [[98, 6], [202, 6], [46, 53], [150, 53], [254, 53]], LUGAR2 = [[66, 24], [234, 24]];
// o pão que Jesus segura e PARTE (o mesmo tamanho dos do cesto: regra 157) e as duas metades
const PAO_J = mkAdereco(PAO_W, PAO_H, (g, e) => cascaPao(g, 0, e === 'e'), 0.00042);
const MEIA_J = [mkAdereco(PAO_W, PAO_H, g => cascaPao(g, -1), 0.00042), mkAdereco(PAO_W, PAO_H, g => cascaPao(g, 1), 0.00042)];
// os PEDAÇOS que o povo come (a metade de pão pequena, com o miolo à vista; encolhe a cada mordida) e o pão que o discípulo DÁ
const PEDACOS = Array.from({ length: 8 }, (_, i) => mkAdereco(PAO_W, PAO_H, g => cascaPao(g, i % 2 ? 1 : -1), PXL));
const PAO_DA = mkPao();
// os DOZE CESTOS de sobra: o cesto cheio de pedaços (as metades com o miolo claro por cima da borda)
// [v110 rev] CHEIO: um MONTE de pedaços (o miolo claro para cima) saindo por cima da borda; o desenho tem 30 px a mais em cima para o monte
function desenhaCestoSobra(g) { g.save(); g.translate(0, 30);
  for (const [x, y, r, l] of [[60, 18, -0.25, -1], [112, 8, 0.12, 1], [164, 4, -0.1, -1], [214, 10, 0.2, 1], [252, 22, 0, -1], [88, 26, 0.3, 1], [140, 22, -0.2, 1], [190, 24, 0.1, -1], [236, 28, -0.15, 1]]) {
    g.save(); g.translate(x, y); g.rotate(r); g.scale(0.32, 0.32); g.translate(-PAO_C[0], -PAO_C[1]); cascaPao(g, l); g.restore(); }
  desenhaCesto5(g); g.restore(); }
const CESTOS12 = Array.from({ length: 12 }, () => mkAdereco(300, 200, desenhaCestoSobra, 0.0016));
MOLDURA.traverse(o => { if (o.isMesh) o.renderOrder = 31; });
// ——— [109] ELENCO: JESUS (o manto claro de 087/099/106), quatro DISCÍPULOS (as cores de 099/106; descalços: d4 = André, que traz o cesto), o DOENTE que é curado
//     (roupa simples, SEM ferida, sem curativo, sem mancha: só a postura curvada e o rosto cansado) e doze FIGURANTES da multidão (homens, mulheres de manto na cabeça (capuz), duas crianças,
//     dois velhos), com cores distintas entre si e do manto de quem passa o pão (regra 55) ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  d1: { pele: '#d9a87e', manto: '#4f78b0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d2: { pele: '#c99a72', manto: '#b0583a', barra: '#e6d3b0', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },   // [v110 rev] Tiago: cabelo curto e BARBA (o longo sem barba lia como mulher)
  d3: { pele: '#e2b48c', manto: '#5a8a4a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  d4: { pele: '#c99a72', manto: '#5a6a9a', faixa: '#e6d3b0', cabelo: '#2a1d16', estilo: 'curto' },
  doente: { pele: '#c99a72', manto: '#a89a80', faixa: '#6a5a40', cabelo: '#4a4038', estilo: 'curto', barba: '#5a5048' },
  f1: { pele: '#a8724e', manto: '#c86a3a', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  f2: { pele: '#e2b48c', manto: '#7a5a9a', faixa: '#e8d8b0', cabelo: '#3a2418', estilo: 'longo', capuz: '#e8dcc0', cilios: true },
  f3: { pele: '#d9a87e', manto: '#3a6a8a', faixa: '#e6d3b0', cabelo: '#2a1d16', estilo: 'curto' },
  f4: { pele: '#c99a72', manto: '#a04a3a', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'longo', capuz: '#5a7a9a', cilios: true },
  f5: { pele: '#e2b48c', manto: '#d8b04a', faixa: '#8a5a34', cabelo: '#4a2c1a', estilo: 'curto' },
  f6: { pele: '#c99a72', manto: '#8a6a4a', faixa: '#e6d3b0', cabelo: '#d8d4cc', estilo: 'curto', barba: '#d8d4cc', rugas: true },
  f7: { pele: '#d9a87e', manto: '#6a8a3a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  f8: { pele: '#a8724e', manto: '#c87a9a', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'longo', capuz: '#f0e6d0', cilios: true },
  f9: { pele: '#e2b48c', manto: '#9a5a2a', faixa: '#e8d8b0', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  fa: { pele: '#d9a87e', manto: '#4a8a8a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#d8b070', cilios: true },
  fb: { pele: '#c99a72', manto: '#2e5e9e', faixa: '#6a4a2a', cabelo: '#2a1d16', estilo: 'curto' },
  fc: { pele: '#e2b48c', manto: '#6a5a8a', faixa: '#e6d3b0', cabelo: '#e0dcd4', estilo: 'longo', capuz: '#c8c0b0', cilios: true, rugas: true },
  // [v110 rev2 · regras 113/156] mais DOZE figurantes (duas fileiras atrás das três do campo): "aquela multidão" e "cinco mil homens" com gente de verdade (cartões, nada instanciado)
  g1: { pele: '#c99a72', manto: '#8a4a5a', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  g2: { pele: '#e2b48c', manto: '#4a7a5a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'longo', capuz: '#c8a070', cilios: true },
  g3: { pele: '#d9a87e', manto: '#c8903a', faixa: '#6a4a2a', cabelo: '#2a1d16', estilo: 'curto' },
  g4: { pele: '#a8724e', manto: '#5a5a8a', faixa: '#e6d3b0', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  g5: { pele: '#e2b48c', manto: '#9a6a8a', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#e0d0b0', cilios: true },
  g6: { pele: '#c99a72', manto: '#6a7a3a', faixa: '#e8d8b0', cabelo: '#d0ccc4', estilo: 'curto', barba: '#d0ccc4', rugas: true },
  g7: { pele: '#d9a87e', manto: '#b04a4a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  g8: { pele: '#a8724e', manto: '#3a7a9a', faixa: '#e6d3b0', cabelo: '#1e1612', estilo: 'longo', capuz: '#d8c8a0', cilios: true },
  g9: { pele: '#e2b48c', manto: '#a8783a', faixa: '#5a3a20', cabelo: '#3a2418', estilo: 'curto' },
  ga: { pele: '#c99a72', manto: '#7a8aa0', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  gb: { pele: '#d9a87e', manto: '#a85a7a', faixa: '#e8d8b0', cabelo: '#3a2418', estilo: 'longo', capuz: '#7a6a9a', cilios: true },
  gc: { pele: '#e2b48c', manto: '#5a8a6a', faixa: '#e6d3b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
};
const DISC = ['d1', 'd2', 'd3', 'd4'];
const FIGS = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'f9', 'fa', 'fb', 'fc', 'g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8', 'g9', 'ga', 'gb', 'gc'];
const HOMENS = ['f1', 'f3', 'f6', 'f7', 'f9', 'g1', 'g4', 'g6', 'g7', 'ga', 'gc', 'doente'];
const MULHERES_CRI = ['f2', 'f4', 'f5', 'f8', 'fa', 'fb', 'fc', 'g2', 'g3', 'g5', 'g8', 'g9', 'gb'];
const HD = { jesus: 2.4, d1: 2.0, d3: 2.0, d4: 2.0, doente: 2.0, f2: 1.6, f5: 1.6, f6: 1.6, fb: 1.6 };



const ESC = {};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.25, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
// pessoa, rosto real da pose e brilho no peito: de 058-visao-jope (lição 051)
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
const _maos = {};   // [064] onde estão as mãos de cada um (mundo), para a AUDIT
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function pessoa(k, x, z, p, luzc, y = 0) {
  if (p.pao && p.paoFrente === undefined) p = { ...p, paoFrente: true };
  if (DISC.includes(k) && p.pesDescalcos === undefined) p = { ...p, pesDescalcos: true };   // [087] "nem sandália": os discípulos andam descalços   // [066] o pão na frente da barba
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.chao && !p.ajoelhado ? 2.2 : p.sentado === true ? 1 : +p.sentado || 0, ch: !!p.chao && !p.ajoelhado,   /* [096] sentado no chão (p.chao): o corpo desce 330 = 150 × 2,2 */ e: p.e, anda: p.walk !== undefined && !p.sacode, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0,
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };   // [064] campos da AUDIT de carinho/bebê
  Object.assign(_pose[k], { palmasK: p.palmasK === undefined ? 1 : p.palmasK, cajado: !!p.cajado, carta: !!p.carta, lanca: p.lanca !== undefined && p.lanca !== null, desc: !!p.pesDescalcos, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, paoMao: p.paoMao || null, paoMordido: !!p.paoMordido, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, solas: !!p.solas, bolsa: !!p.bolsaCinto, bau: !!p.bau, rolo: !!(p.rolo || p.pergaminho || p.decreto), abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu, semOrelhas: !!p.semOrelhas });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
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
const troca = (t, T0, A, Bx) => ({ e: t < T0 ? A : Bx, blink: Math.abs(t - T0) < 0.07 && !pertoChave(t) });   // [077 revisão · ponto 10] a piscada da troca passa pelo mesmo filtro das palavras-chave
// [regra 11 · AUDIT] fala(t,a,b,A,B): A e B com os MESMOS olhos e sobrancelhas; a lista diz os olhos de cada fala* — par errado vira ERRO na AUDIT
const OLHOS_FALA = { falaChoque: 'choque', falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'confuso', falaMedo: 'medo', falaTriste: 'sad', falaFocus: 'focus', falaCorajoso: 'corajoso' };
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
function camAt(p, l, fov = 42, spec = true) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); _camKey = [...p, ...l, fov].map(v => v.toFixed(3)).join(',');
  if (spec) _camSpec = { a: _t, b: _t + 1e-3, f: () => camAt(p, l, fov, false) }; }   // [075] a câmera do plano (para decidir quem fica no plano e as nuvens)
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov, spec = true) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k), false);
  if (spec) _camSpec = { a, b, f: tt => camMove(tt, a, b, p0, p1, l0, l1, fov, fov1, false) }; }
// câmera a partir do alvo: yaw em graus (0 = de frente, + = da direita), distância horizontal d, altura da câmera acima do alvo dy
const pos = (alvo, yaw, d, dy) => [alvo[0] + Math.sin(yaw * Math.PI / 180) * d, alvo[1] + dy, alvo[2] + Math.cos(yaw * Math.PI / 180) * d];
const camR = () => V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
// ——— mãos e objetos (de 066) ———
function uvVis(k, Wp, sd = 0) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), Q = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, Q); return [u, v - 150 * sd]; }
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
function ovelhinhaEm(C, t, ry = -0.75, s = OVE_S) { bicho(OVELHINHA, C.x, C.z, ry, t, { s, y: C.y - 0.6 * s, pernas: 0.6 }); }
// as duas mãos de k nos lados da ovelhinha (centro C, no mundo): o alvo é onde o lado da ovelha APARECE no plano do cartão
const S_OUT = { '-1': ramoDe({ ...SOLTO_P, ...ikFora(-1, 250, 540) }, -1), '1': ramoDe({ ...SOLTO_P, ...ikFora(1, 350, 540) }, 1) };
function maosEm(k, C, w = 0.15) { const Rr = camR(), a = uvVis(k, C.clone().addScaledVector(Rr, -w)), b = uvVis(k, C.clone().addScaledVector(Rr, w)); return { ...ikRamo(-1, a[0], a[1] + 20, S_OUT['-1']), ...ikRamo(1, b[0], b[1] + 20, S_OUT['1']) }; }
const maosDe = P => [bracoPos(_angPad(P), -1).mao, bracoPos(_angPad(P), 1).mao];
const mixMaos = (A, B, k) => { const [a0, a1] = maosDe(A), [b0, b1] = maosDe(B); return { ...ikRamo(-1, lerp(a0[0], b0[0], k), lerp(a0[1], b0[1], k), S_OUT['-1']), ...ikRamo(1, lerp(a1[0], b1[0], k), lerp(a1[1], b1[1], k), S_OUT['1']) }; };
// [070 revisão 3] juntar as mãos no peito a partir do braço solto: o cotovelo fica junto do corpo e só o antebraço sobe (interpola o ângulo do cotovelo; o ombro quase não gira),
//   em vez de levar a mão em reta pela cintura (que abria o cotovelo e lia "mão na cintura"). O dobrar fica sempre do mesmo lado (bend negativo do começo ao fim): regra 48.
const flexiona = (A, B, k) => { k = clamp(k); const a = _angPad(A), b = _angPad(B), k1 = clamp(k / 0.7), k2 = clamp((k - 0.7) / 0.3);   // 1º só o antebraço sobe (cotovelo parado junto do corpo), depois o ombro acomoda
  return { armL: lerp(a.armL, b.armL, k2), bendL: lerp(a.bendL, b.bendL, k1), armR: lerp(a.armR, b.armR, k2), bendR: lerp(a.bendR, b.bendR, k1) }; };

// ═════════ [075] a CHUVA DE LUZ: n gotas douradas descem de FORA do quadro (por fora da cabeça, do lado 'lado' da tela) e chegam às mãos em concha de k;
//   a da frente (ORB_LEAD) chega EXATAMENTE em tA (a palavra). Depois de chegar, cada gota encolhe dentro das mãos em 0,35 s (é recebida). ═════════
function maosConcha(k) { return frente(poseCartao(k, 300, 505), 0.09); }
// [075 revisão · ponto 7] a gota termina NA PALMA (do lado por onde ela desce), nunca no vão entre as mãos
function palma(k, sd) { const [u, v] = bracoPos(_pose[k].arms, sd).mao; return frente(poseCartao(k, u, v - 12), 0.09); }
let _chegadas = [];
function chuvaLuz(t, k, tA, n = 4, lado = 1, dur = 1.4, alto = 3.2, off = 0.62) {
  const D = palma(k, lado), Rr = camR(), s = cards[k].m.scale.x;
  const top = D.clone().addScaledVector(Rr, lado * off * s); top.y = D.y + alto;
  const mid = D.clone().addScaledVector(Rr, lado * 0.3 * s); mid.y = D.y + 0.14;
  const cv = new THREE.CatmullRomCurve3([top, mid, D], false, 'centripetal');
  let lead = null;
  for (let i = n - 1; i >= 0; i--) { const ta = tA - i * 0.32, u = (t - (ta - dur)) / dur; if (u < 0) continue;
    let m = null;
    if (u <= 1) { m = orbe(cv.getPointAt(u), 1); if (u > 0.97) _chegadas.push(k); }
    else { const a = (t - ta) / 0.35; if (a < 1) { m = orbe(D, 1 - a); _chegadas.push(k); } }
    if (i === 0) lead = m; }
  ORB_LEAD.visible = !!lead; if (lead) ORB_LEAD.position.copy(lead.position);
  return { destino: D, desde: tA - dur };
}

// ═════════ [075 · regra 12] LÁGRIMAS (de 072): gota azul com contorno, em 3D na frente do cartão; nasce na BORDA do contorno (|u − 300| = 150) na altura dos olhos,
//   sai para FORA (|u − 300| = 205) sempre descendo, e só então cai. O rosto real da pose (aceno, nega, QUEIXO) entra na conta. ═════════
const gotaCv = (() => { const c = canvas(64, 96), g = c.getContext('2d'); g.beginPath(); g.moveTo(32, 6); g.quadraticCurveTo(58, 56, 32, 88); g.quadraticCurveTo(6, 56, 32, 6); g.fillStyle = '#8fd4f6'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(25, 52, 6, 12, 0.2, 0, 7); g.fill(); return c; })();
const GOTAS = Array.from({ length: 72 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.105), new THREE.MeshBasicMaterial({ map: tex(gotaCv), transparent: true, alphaTest: 0.05, depthWrite: false, fog: false })); m.renderOrder = 5; m.visible = false; scene.add(m); return m; });
let _go = 0;
function gota(P, s = 1) { const m = GOTAS[_go++]; if (!m) return; m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); }
const aCam = (P, d) => P.clone().add(cam.position.clone().sub(P).normalize().multiplyScalar(d));   // ponto puxado d metros para a câmera, no raio dela (a projeção não muda)
const rotCard = (u, v, leanDeg) => { const a = leanDeg * Math.PI / 180, x = u - 300, y = v - 975; return [300 + x * Math.cos(a) - y * Math.sin(a), 975 + x * Math.sin(a) + y * Math.cos(a)]; };
function noDesenho(k, Wp, dy = 0, lean = 0) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), P = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, P), [u2, v2] = rotCard(u, v, -lean); return [u2, v2 - dy]; }
const deslCabeca = po => (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0);   // quanto o ROSTO desce no cartão (aceno, queixo; o ergue sobe os traços)
function localCabeca(k, Wp) { const po = _pose[k] || {}, desce = 210 * (po.aj || 0) + (po.aj ? 0 : 150 * (po.sd || 0)) + (po.bob || 0) * 1000;
  const [u, v] = noDesenho(k, Wp, 0, po.lean || 0); return [u - (po.nega || 0), v - desce - deslCabeca(po)]; }
let _gotasReg = [];
// [085 revisão · regras 99/106/123/151] a LÁGRIMA nasce NO CANTO DE FORA DO OLHO (u = 300 ± 52, v = 285 no desenho, com o rosto real da pose) e DESCE pela bochecha,
//   rente ao rosto (|u − 300| de 52 até ~62, v até 285 + 95), com um RASTRO curto logo acima (≤ 1/4 da largura do olho, 11 px); no fim da bochecha ela ENCOLHE e some:
//   nenhuma gota na altura da orelha, nenhuma gota solta no ar. Corrigido AQUI (vale para todo plano que chora).
const OLHO_U = 52, OLHO_V = 285, OLHO_L = 44;   // canto de fora do olho e largura do olho (px do desenho)
function lagrimas(t, k, ts, chaoY = 0.05, esc = 1) {
  const po = _pose[k] || {}, ac = deslCabeca(po), ng = po.nega || 0, D = 0.9;
  for (const [i, t0] of ts.entries()) { const a = t - t0; if (a < 0 || a > D) continue; const s = i % 2 ? 1 : -1;
    const f = sm(Math.min(1, a / 0.7)), du = OLHO_U + 44 * f, dv = 6 + 32 * f;   /* [085 revisão 2] em DIAGONAL, do canto de fora do olho para a BORDA do rosto (|u−300| 52 → 96), parando em v ≈ 323, acima da linha da boca (≈ 345) */
    let u = 300 + ng + s * du, v = OLHO_V + ac + dv;
    if (TESTE === 'lagrimaLonge') u = 300 + ng + s * (OLHO_U + 48);
    if (TESTE === 'lagrimaNariz') u = 300 + ng + s * 20;
    if (TESTE === 'lagrimaBoca') { u = 300 + ng + s * lerp(OLHO_U, 32, f); v = OLHO_V + ac + lerp(6, 62, f); }
    const P = poseCartao(k, u, v); if (TESTE === 'lagrimaSobe' && a > 0.2) P.y += 0.1 * (a - 0.2);
    const fase = a < 0.08 ? 'olho' : 'desce', sc = (a < 0.08 ? 0.5 + 0.5 * a / 0.08 : 1) * (1 - sm(Math.max(0, (a - 0.72) / 0.18)));
    if (sc < 0.05) continue;
    for (const q of [4, 8]) if (a > 0.1) gota(aCam(poseCartao(k, u - s * 1.0 * q, v - 0.75 * q), 0.035), 0.16 * esc * sc);   // o RASTRO curto, na mesma diagonal (≤ 11 px)   // o RASTRO curto, colado logo acima (11 px)
    gota(aCam(P, 0.04), 0.42 * esc * sc);
    _gotasReg.push({ id: `${k}${i}@${t0}`, P: P.clone(), fase, dono: k });
  }
}
// ═════════ as COLUNAS DE LUZ (cilindros 3D aditivos, de 070/073): a da GRAÇA sobre o homem em Jerusalém (atrás e um pouco ao lado, do lado de FORA: regra 80) ═════════
function mkCil(r, h, cor, corMiolo, kC = 0.6, kM = 0.38) {
  const mk = (rr, c) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: { cor: { value: new THREE.Color(c) }, op: { value: 0 }, h2: { value: h / 2 } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vY = position.y; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 cor; uniform float op; uniform float h2; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 2.0); float base = smoothstep(-h2, -h2 + 0.4, vY); gl_FragColor = vec4(cor*op*f*base, 1.); }` });
  const G = new THREE.Group(); scene.add(G); const m1 = mk(r, cor), m2 = mk(r * 0.38, corMiolo);
  G.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28, 1, true), m1)); G.add(new THREE.Mesh(new THREE.CylinderGeometry(r * 0.38, r * 0.38, h, 20, 1, true), m2));
  const C = { G, r, h, o: 0, set(o) { G.visible = o > 0.01; m1.uniforms.op.value = kC * o; m2.uniforms.op.value = kM * o; C.o = o; } };
  G.visible = false; return C; }
const mkPoca = () => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,226,120,1)'); gr.addColorStop(0.6, 'rgba(255,214,90,.75)'); gr.addColorStop(1, 'rgba(255,210,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.75, 40), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.rotation.x = -Math.PI / 2; m.scale.set(1.3, 0.85, 1); m.visible = false; scene.add(m); return m; };
function luzSobre(C, poca, o) { C.set(o); poca.visible = o > 0.01; poca.material.opacity = 0.75 * o; }
// [077] a COLUNA DE LUZ da oração: ATRÁS de Jesus (centrada nele, sai pelas bordas dos ombros), contínua de fora do quadro até a poça nos pés (regras 28/98/103)
// ═════════ [081] as COLUNAS DE LUZ (largas: mais que os ombros, com a poça à vista — regra 128): a da LIBERTAÇÃO atrás do homem (03) e a que ANDA junto dele (15/18) ═════════
const CIL_H = mkCil(0.8, 9, '#ffd070', '#fff0c8', 0.17, 0.045);   // [v82 rev] mais larga (1,6×) e mais suave (o brilho não salta no corte) CIL_H.G.position.set(0.18, 4.5, -0.1);
const POCA_H = mkPoca(); POCA_H.position.set(0.2, 0.045, 0.33); POCA_H.scale.set(1.15, 0.75, 1); CIL_H.poca = POCA_H;
const CIL_A = mkCil(0.5, 9, '#ffe090', '#fff4d8', 0.24, 0.06);
const POCA_A = mkPoca(); CIL_A.poca = POCA_A;
const CILS = [CIL_H, CIL_A];
// ═════════ FUMAÇA (sprites macias, creme quente, mistura normal) e POEIRA (da verga das portas). Entram em _parts: a AUDIT barra fumaça no rosto ═════════
const fumTx = (() => { const c = canvas(128, 128), g = c.getContext('2d'); const _mask = () => { g.globalCompositeOperation = 'destination-in'; const gr = g.createRadialGradient(64, 64, 8, 64, 64, 63); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.7, 'rgba(0,0,0,.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); g.globalCompositeOperation = 'source-over'; };   /* [v92 rev] alfa radial ZERADO na borda (nada de retângulo) */ for (let i = 0; i < 6; i++) { const x = 40 + rnd(i) * 48, y = 40 + rnd(i * 3) * 48, r = 26 + rnd(i * 5) * 22, gr = g.createRadialGradient(x, y, 2, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); } _mask(); return tex(c); })();
const FUMOS = Array.from({ length: 46 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: fumTx, transparent: true, depthWrite: false, depthTest: false, color: '#f2dcb8', opacity: 0 })); m.visible = false; scene.add(m); return m; });
let _fi = 0;
function fumo(x, y, z, s, o, cor = '#f2dcb8') { const m = FUMOS[_fi++]; if (!m || o <= 0.01) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = Math.min(0.85, o); m.material.color.set(cor); _parts.push(['fumaça', m]); }
// ——— ambientes novos ———
Object.assign(AMB, {
  templo: { top: '#1a2050', hor: '#3a4878', hs: '#ffe4c4', hg: '#4a2e3a', hi: 1.7, kc: '#ffd2a0', ki: 1.0, luz: '#fff0e0', fog: '#2a2030', nuv: '#5a6488' },
  palacio: { top: '#141838', hor: '#2a3460', hs: '#d8d0f0', hg: '#4a3a4a', hi: 1.6, kc: '#ffc890', ki: 0.85, luz: '#e8e0f4', fog: '#1a1420', nuv: '#5a6488' },
  memoria2: { top: '#a8804c', hor: '#d8b880', hs: '#e8d0a4', hg: '#706040', hi: 2.45, kc: '#e8c088', ki: 1.85, luz: '#e8d4b4', fog: '#c8a878', nuv: '#ecdcc0' },   // [075 revisão] lembrança mais baixa (brilho sem salto no corte)
  manha: { top: '#3a6cb8', hor: '#b4cce0', hs: '#ece2cc', hg: '#5a5840', hi: 1.7, kc: '#ffe4bc', ki: 1.4, luz: '#ece2d0', fog: '#b8c4b8', nuv: '#e8eae8' },   // [075 revisão] manhã mais baixa
  tarde: { top: '#3a5aa0', hor: '#f4b070', hs: '#ffd8b0', hg: '#5a4a40', hi: 1.7, kc: '#ffb070', ki: 1.4, luz: '#fff0e0', fog: '#d89a70', nuv: '#ffc898' },
});
Object.assign(AMB, { campo: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff2e0', hg: '#7a7450', hi: 1.85, kc: '#fff0d4', ki: 1.55, luz: '#fff6ea', fog: '#d6e0dc', nuv: '#ffffff' },   // [077] a tarde clara da encosta (céu azul → azul-claro: nunca cinza)
  lembra: { top: '#c0904c', hor: '#f0d8a0', hs: '#fff0d0', hg: '#8a7450', hi: 1.95, kc: '#ffe0a8', ki: 1.55, luz: '#fff0d8', fog: '#e8d0a0', nuv: '#fff4e0' },   // [077] a metáfora (tom de lembrança dourada; brilho igual ao da encosta: regra 99)
  gelo: { top: '#2a3474', hor: '#a492c4', hs: '#c8c4e4', hg: '#3a3450', hi: 1.45, kc: '#c0b0e0', ki: 0.95, luz: '#e6e0f0', fog: '#5a5070', nuv: '#8a84a8' } });   // [077] o "gelo": entardecer frio (azul → lilás, nunca cinza)
// ——— [081 · regra 111] TABELA DE LUMINÂNCIA por ambiente (média do quadro, medida com brilho.mjs): praça ~150; nublado (a briga) ≥ 120 sem salto > 30 no corte;
//     lembrança (moldura dourada) ~ a praça (regra 99) ———
Object.assign(AMB, {
  praca: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#7a6a50', hi: 1.62, kc: '#fff0d8', ki: 1.32, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  pracaP: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff8ee', hg: '#8a7a60', hi: 2.25, kc: '#fff4e0', ki: 1.95, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },   // closes do Paulo (o manto vinho escurece o quadro)
  nublado: { top: '#4a6aa8', hor: '#c4d2e6', hs: '#e6e6f0', hg: '#5a5658', hi: 1.55, kc: '#e4e8f4', ki: 1.2, luz: '#eef0f6', fog: '#c8ccd8', nuv: '#e8ecf4' },
});

// quem a frase cita entra no _foco (regra 52)

let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = [];     // (os figurantes desta história têm cartão próprio)
const MH = 0.56; let _aberto = false;   // (ninguém senta nesta história)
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
      if (uu < -100 || uu > 700) { res.caixas.push(`${k}: cabeça fora do canvas do cartão (u ${uu.toFixed(0)}, lean ${((_pose[k] || {}).lean || 0).toFixed(0)})`); break; } } }
  // [052 + 062] pose no chão sem ângulo de cima (regra 1): AJOELHADO > 0,5 com câmera y − alvo.y < 1,2 = ERRO.
  //   SENTADO > 0,5 com câmera baixa só vale à mesa, com o tampo ENTRE a câmera e ele (regra 9, lição 029); sem tampo = ERRO. Do alto (y − alvo ≥ 1,2) vale sempre.
  for (const [k, c] of vis) { const po = _pose[k] || {}, dy = cam.position.y - _alvo.y;
    const angC = Math.atan2(dy, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;   // [070 revisão · regra 1] ANGULO da câmera, não a diferença de altura
    if ((po.aj || 0) > 0.5 && angC < 35) res.caixas.push(`${k} AJOELHADO (${po.aj.toFixed(2)}) com câmera a ${angC.toFixed(0)}° de cima (< 35°)`);
    else if ((po.sd || 0) > 0.5 && dy < 1.2 && !tampoNaFrente(c.m.position)) res.caixas.push(`${k} SENTADO com câmera baixa e SEM o tampo entre a câmera e ele`); }
  // [076 · regras 112/193, devolvida na revisão do v92] plano com _foco e _alt = 0 = ERRO (a altura mínima de quem a frase cita deixa de ser conferida)
  if (_foco.length && !_alt) res.caixas.push(`plano ${_cena} com _foco e _alt = 0 (a altura mínima não é conferida)`);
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
      if (!(_perdao && C === _perdao.C && k === _perdao.quem) && T.y + 0.08 > y0 && Math.abs(Hp[0] - A[0]) < rx + 0.02 && cam.position.distanceTo(V3(P.x, T.y, P.z)) > cam.position.distanceTo(T) - 0.3) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); } }
  // [070 revisão 3 · regra 52] QUALQUER cartão visível com o topo da cabeça acima do quadro e o tronco dentro = corpo sem cabeça
  for (const [k] of vis) { const T = topoCartao(k), C = poseCartao(k, 300, 620), qt = proj(T.x, T.y, T.z), qc = proj(C.x, C.y, C.z);
    if (!_insert && qt[2] < 1 && qt[1] > 1.0 && Math.abs(qc[0]) < 1 && Math.abs(qc[1]) < 1) res.caixas.push(`${k}: cabeça fora do quadro (em cima) com o tronco dentro`); }   // [v82] insert de mãos sem pessoa citada (regra 76)
  // [070 revisão 3 · regra 54] o CÉU em toda a altura visível: a cada 5% da altura, da borda de cima até o horizonte, a cor do céu (a mesma conta do shader, na direção do raio
  //   que passa pelo centro da faixa) tem max−min ≥ 25 quando a luminância é < 230
  if (visivel(ceu) && _fora) { const top = skyMat.uniforms.top.value, hor = skyMat.uniforms.hor.value, c = new THREE.Color();
    for (let f = 0.025; f < 1; f += 0.05) { const d = V3(0, 1 - 2 * f, 0.5).unproject(cam).sub(cam.position).normalize(); if (d.y <= 0) break;
      c.copy(hor).lerp(top, Math.pow(d.y, 0.55)); const hx = c.getHex(), rr = hx >> 16 & 255, gg = hx >> 8 & 255, bb = hx & 255, lum = 0.299 * rr + 0.587 * gg + 0.114 * bb;
      if (Math.max(rr, gg, bb) - Math.min(rr, gg, bb) < 25 && lum < 230) { res.caixas.push(`céu cinza na faixa de ${(f * 100).toFixed(0)}% (max−min ${Math.max(rr, gg, bb) - Math.min(rr, gg, bb)}, lum ${lum.toFixed(0)})`); break; } } }
  // ——— [073] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (L · regras 13/14/15) FUMAÇA na frente do corpo de um nomeado (sprite mais perto da câmera que o cartão e o disco dela cobrindo o corpo na tela) = ERRO: deixa a pessoa translúcida
  for (const k of _foco) { if (!cards[k].m.visible) continue; const dK = cam.position.distanceTo(cards[k].m.position), A = poseCartao(k, 150, 150), Bp = poseCartao(k, 450, 900), a = proj(A.x, A.y, A.z), b = proj(Bp.x, Bp.y, Bp.z);
    const x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1]);
    for (const m of FUMOS) { if (!m.visible || m.material.opacity < 0.05 || cam.position.distanceTo(m.position) > dK - 0.1) continue; const q = proj(m.position.x, m.position.y, m.position.z), r = 0.38 * m.scale.x / cam.position.distanceTo(m.position) / Math.tan(cam.fov * Math.PI / 360);
      const cx = Math.max(x0, Math.min(q[0], x1)), cy = Math.max(y0, Math.min(q[1], y1)); if (((q[0] - cx) * W / H) ** 2 + (q[1] - cy) ** 2 < r * r) { res.caixas.push(`FUMAÇA na frente do corpo de ${k}`); break; } } }
  // (P · regra 61, revisão 073) a LUZ DO PERDÃO cai SOBRE quem recebe: o eixo da coluna, na tela, fica dentro da meia-largura do cartão dele (0,45 m na profundidade dele);
  //   coluna no VÃO entre quem recebe e o outro (o serafim) = ERRO
  if (_perdao && _perdao.C.G.visible && _perdao.C.o > 0.05 && cards[_perdao.quem].m.visible) { const { quem, C, outro } = _perdao, m = cards[quem].m, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), y = m.position.y + 0.9;
    const cx = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * ax, y, m.position.z + 0.45 * m.scale.x * az)[0] - cx), lx = proj(C.G.position.x, y, C.G.position.z)[0];
    if (Math.abs(lx - cx) > hw) res.caixas.push(`LUZ DO PERDÃO fora de ${quem} (eixo a ${(Math.abs(lx - cx) / hw).toFixed(2)} meias-larguras)`);
    if (outro && cards[outro].m.visible) { const ox = proj(cards[outro].m.position.x, y, cards[outro].m.position.z)[0]; if ((lx - cx) * (ox - cx) > 0 && Math.abs(lx - cx) < Math.abs(ox - cx) && Math.abs(lx - cx) > 0.5 * hw) res.caixas.push(`LUZ DO PERDÃO no VÃO entre ${quem} e ${outro}`); } }
  // (X · regra 77, revisão 073) ANTEBRAÇOS EM X: os dois antebraços se cruzam, uma mão passa da linha do meio para o outro lado, ou as duas mãos erguidas ficam juntas no meio
  //   (< 110 px entre as mãos, à frente do tronco) = ERRO. Não vale para a silhueta de luz nem para mão na boca (bracoFrente)
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.frente || po.ora) continue; const bl = bracoPos(po.arms, -1), br = bracoPos(po.arms, 1);
    const cruza = (p1, p2, p3, p4) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0; };
    const ergue = bl.mao[1] < 640 && br.mao[1] < 640;
    if (cruza(bl.cot, bl.mao, br.cot, br.mao)) res.caixas.push(`${k}: ANTEBRAÇOS EM X`);
    // [106 revisão 2 · regra 77] o X também se faz pelos BRAÇOS (ombro → cotovelo): os cotovelos vão para o MEIO do peito (≥ 45 px para dentro do ombro) e os antebraços
    //   voltam para FORA — a checagem antiga só cruzava os antebraços entre si e deixou passar a 'ESP' do v107 (cotovelos em u 280/320, mãos em 165/435)
    else if (cruza(bl.sh, bl.cot, br.sh, br.cot) || (bl.cot[0] - bl.sh[0] >= 45 && bl.mao[0] < bl.cot[0] - 20 && br.sh[0] - br.cot[0] >= 45 && br.mao[0] > br.cot[0] + 20)) res.caixas.push(`${k}: BRAÇOS EM X (os cotovelos no meio do peito)`);
    else if (ergue && (br.mao[0] < 295 || bl.mao[0] > 305)) res.caixas.push(`${k}: mão passa da linha do meio (antebraços em X)`);
    else if (ergue && br.mao[0] - bl.mao[0] < 110 && !po.obede && !po.carta) _juntas[k] = br.mao[0] - bl.mao[0]; }   /* [086/091] as duas mãos nos cabos da CARTA enrolando não são 'palmas juntas' (como em 086) */   // [085, como em 078] as duas mãos em volta da manta do bebê não são "palmas juntas" (cruzar continua ERRO: ?teste=bebeX)
  // (G · regras 6/26/52) FATIA de cartão na borda de LADO: parte do corpo (u 150–450, ombro e joelho) dentro e parte fora do quadro = ERRO
  for (const [k] of vis) { let den = 0, fora = 0; for (const u of [80, 520]) for (const v of [330, 700]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[1]) > 1) continue; if (Math.abs(q[0]) <= 1) den++; else fora++; }
    if (den && fora && !_insert && !(_entra && _entra.ks.includes(k) && _t < _entra.ate) && !(_sai && _sai.ks.includes(k) && _t >= _sai.desde && !CORTES.some(c => c > _t + 1e-6 && c - _t <= 1 / 30 + 1e-6) && _t < DUR - 1 / 30))   /* [v100 rev] quem SAI pela borda (_sai) depois de 'desde' (Z15: só anda para fora); [rev 2 · Z16] no ÚLTIMO quadro do plano a fatia volta a ser ERRO */ res.caixas.push(`${k}: FATIA na borda de lado do quadro`); }   /* [v96 rev] quem ENTRA pela borda (_entra) só antes de 'ate' */
  // ——— [075] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (L · regra 12, de 072) LÁGRIMAS: nascem fora do nariz (|u−300| ≥ 85), nunca passam pelo rosto (v 330–480 com |u−300| < 150) e só DESCEM (y não sobe entre quadros)
  if (_t !== _gotaT) { _gotaPrev = _gotaCur; _gotaCur = {}; _gotaT = _t; }
  for (const g of _gotasReg) { const [u, v] = localCabeca(g.dono, g.P), du = Math.abs(u - 300);
    // [085 revisão] o canto do olho e a bochecha, medidos no DESENHO (rosto real da pose): nasce a ≤ 1/4 da largura do olho do canto de fora; nunca no nariz,
    //   nunca na altura da orelha (|u−300| > 100), nunca acima do olho, nunca fora do contorno do rosto (gota solta no ar)
    if (g.fase === 'olho' && Math.hypot(du - OLHO_U, v - OLHO_V) > OLHO_L / 4 + 6) res.caixas.push(`LÁGRIMA de ${g.dono} nasce longe do canto do olho (${Math.hypot(du - OLHO_U, v - OLHO_V).toFixed(0)} px > ${OLHO_L / 4} + 6)`);
    if (v > OLHO_V + 45) res.caixas.push(`LÁGRIMA de ${g.dono} desce até a BOCA (v ${v.toFixed(0)} > ${OLHO_V + 45}: lê como baba)`);   // [085 revisão 2] a gota some acima da linha da boca
    if (g.fase !== 'olho' && v > OLHO_V + 15 && du < OLHO_U + 4) res.caixas.push(`LÁGRIMA de ${g.dono} desce por DENTRO do rosto (|u−300| ${du.toFixed(0)}: tem de ir para a borda)`);
    if (du < 40) res.caixas.push(`LÁGRIMA de ${g.dono} no nariz (|u−300| ${du.toFixed(0)})`);
    if (du > 100) res.caixas.push(`LÁGRIMA de ${g.dono} na altura da ORELHA, longe do olho (|u−300| ${du.toFixed(0)}: parece suor)`);
    if (v < OLHO_V - 8) res.caixas.push(`LÁGRIMA de ${g.dono} acima do olho (v ${v.toFixed(0)})`);
    if (((du) / 150) ** 2 + ((v - 280) / 150) ** 2 > 1) res.caixas.push(`LÁGRIMA de ${g.dono} SOLTA no ar, fora do rosto (u ${u.toFixed(0)}, v ${v.toFixed(0)})`);
    const a = _gotaPrev[g.id]; if (a && _t - a.t > 0.001 && _t - a.t < 0.04 && g.P.y > a.y + 0.001) res.caixas.push(`LÁGRIMA de ${g.dono} SOBE ${((g.P.y - a.y) * 100).toFixed(1)} cm num quadro`);
    _gotaCur[g.id] = { t: _t, y: g.P.y }; }
  // (M · lição 011) enumeração "pecado, impureza, culpa": 0,45 s depois de cada palavra as manchas já diminuíram mais 1/3 (cada item muda de forma visível NA sua palavra)
  if (_lava && cards[_lava.k].m.visible) _lava.palavras.forEach((w, i) => { const lim = 1 - (i + 1) / _lava.palavras.length + 0.05;
    if (_t >= w + 0.45 && _lava.sujo > lim) res.caixas.push(`MANCHAS de ${_lava.k} não somem na palavra ${i + 1} (sujo ${_lava.sujo.toFixed(2)} > ${lim.toFixed(2)})`); });
  // (J · regras 16/32) LAVAR: o jato de água CHEGA às mãos em concha (fim do jato a ≤ 2,5% da largura das mãos, na tela) e as mãos estão em concha
  if (_jatoMaos) { const a = proj(_jatoMaos.fim.x, _jatoMaos.fim.y, _jatoMaos.fim.z), b = proj(_jatoMaos.maos.x, _jatoMaos.maos.y, _jatoMaos.maos.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    if (d > 0.025) res.caixas.push(`JATO não chega às mãos (${(d * 100).toFixed(1)}% da largura)`);
    if (_t > 51.1 && !(_pose.homem || {}).concha) res.caixas.push('LAVAR sem as mãos em concha'); }
  // (Q · regras 4/82, achada no olho na 075) MÃO NO QUADRIL com o cotovelo para FORA: a mão na altura do quadril (v 585–700), o cotovelo ≥ 45 px para fora do ombro
  //   e para fora da mão, por mais de 0,1 s seguidos (3 quadros) = ERRO (é o caminho do angMix SOLTO → concha)
  { const q = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (po.abracaSaco) continue; if (po.obede && b.mao[0] > 240 && b.mao[0] < 360 && b.mao[1] > 540 && b.mao[1] < 600) continue;   /* [085, como em 078] a mão POUSADA na manta do bebê (no meio, em cima dele) não é mão no quadril (?teste=bebeQuadril continua ERRO) */ if ((b.mao[1] > 585 && b.mao[1] < 700 && (b.cot[0] - b.sh[0]) * sd > 45 && (b.cot[0] - b.mao[0]) * sd > 25) || (b.mao[1] > 552 && b.mao[1] < 700 && (b.cot[0] - b.sh[0]) * sd > 60 && Math.abs(b.mao[0] - 300) < 200)) q[k + sd] = 1; } }   // [077 revisão · ponto 6] + a mão na cintura/barriga (v > 552) com o cotovelo MUITO aberto (> 60 px para fora do ombro), mesmo com a mão para dentro do cotovelo   // [077 revisão · ponto 6] + a mão no FLANCO (do lado do quadril) com o cotovelo aberto, mesmo com a mão para fora do cotovelo
    const a = _quadAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const n = {}, err = []; for (const kk of Object.keys(q)) { n[kk] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[kk] ? a.n[kk] : 0) + 1; if (n[kk] > 1) err.push(`MÃO NO QUADRIL com o cotovelo para fora: ${kk} (${n[kk]} quadros)`); }
      res.caixas.push(...err); _quadAnt = { t: _t, cena: _cena, n, err }; } }
  // (X2 · regra 77, revisão 073 → 075) mãos JUNTAS no meio (< 110 px, as duas erguidas) como POSE: mais de 6 quadros seguidos (0,2 s) = ERRO
  //   (a passagem da concha por DENTRO, rente à barriga, junta as mãos por ~0,1 s e não é pose)
  { const a = _juntAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const n = {}, err = []; for (const [kk, g] of Object.entries(_juntas)) { n[kk] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[kk] ? a.n[kk] : 0) + 1; if (n[kk] > 6) err.push(`${kk}: mãos JUNTAS no meio por ${n[kk]} quadros (${g.toFixed(0)} px < 110; antebraços em X)`); }
      res.caixas.push(...err); _juntAnt = { t: _t, cena: _cena, n, err }; } }
  // (N · regra 68) NUVEM cortada na borda do quadro = ERRO
  if (visivel(ceu)) for (const n of NUVENS) { if (!n.visible) continue; const b = new THREE.Box3().setFromObject(n); let den = 0, fo = 0;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
    if (den && fo) { res.caixas.push('NUVEM cortada na borda do quadro'); break; } }
  // (G2 · regra 32, ponto 7) a gota de luz CHEGA (≤ 3% do fim do caminho ou já sendo recebida) só em mãos que JÁ estão em concha
  for (const k of new Set(_chegadas)) if (!(_pose[k] || {}).concha) res.caixas.push(`GOTA DE LUZ chega a ${k} antes da concha`);
  // (O · regras 12/31) GOTA DE LUZ ou de ÁGUA dentro da caixa do rosto de QUALQUER cartão visível (não só do _foco), mais perto da câmera que o rosto = ERRO
  for (const [k] of vis) { if (_foco.includes(k) || (_pose[k] || {}).luz) continue; const c = cards[k], s = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a), Fw = rostoCartao(k), dF = cam.position.distanceTo(Fw), fr = 0.24 * s;
    for (const [nome, o] of _parts) { if (!visivel(o)) continue; const Q = o.getWorldPosition(new THREE.Vector3()); const lx = (Q.x - Fw.x) * ax + (Q.z - Fw.z) * az, ly = Q.y - Fw.y;
      if (cam.position.distanceTo(Q) < dF && Math.abs(lx) < fr && Math.abs(ly) < fr) { res.caixas.push(`partícula (${nome}) no rosto de ${k}`); break; } } }

  // (D · regra 66) piscada a ±0,3 s de uma palavra-chave em quem está no _foco
  if (pertoChave(_t)) for (const k of _foco) if (cards[k].m.visible && (_pose[k] || {}).blink) res.caixas.push(`${k} PISCA perto da palavra-chave (${_t.toFixed(2)} s)`);
  // (H · 069 "mão sem braço", adaptada) mão dentro da cabeça SEM o braço desenhado por cima (bracoFrente/maoBoca): a mão some atrás do rosto = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (((u - 300) / 150) ** 2 + ((v - 275) / 140) ** 2 < 1 && po.frente !== (sd < 0 ? 'e' : 'd')) res.caixas.push(`${k}: mão ${sd < 0 ? 'esquerda' : 'direita'} ESCONDIDA atrás da cabeça (sem bracoFrente)`); } }
  // (I · regra 65) objeto-chave do plano INTEIRO no quadro (nenhum canto da caixa fora)
  for (const [nome, objs] of _inteiros) { const b = new THREE.Box3(); for (const o of objs) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) continue; let fora = 0;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora++; }
    if (fora) res.caixas.push(`OBJETO-CHAVE ${nome} cortado pela borda`); }
  // ——— [077] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (P · regra 102) PEGAR no MESMO plano: o objeto só pode estar na mão se a passagem pedra → mão aconteceu NA TELA, dentro de um plano (nunca no corte);
  //   enquanto encosta ou segura, a mão fica a ≤ 2,5% da largura do punho do objeto (regras 16/93)
  if (_pega) { const a = _pegaAnt;
    if (!(a && Math.abs(_t - a.t) <= 0.001)) { if (a && a.cena === _cena && _t - a.t < 0.04 && !a.naMao && _pega.naMao) _pegou = true; _pegaAnt = { t: _t, cena: _cena, naMao: _pega.naMao }; }
    if (_pega.naMao && !_pegou) res.caixas.push(`PEGAR: ${_pega.nome} já na mão sem a pegada na tela (corte de mãos vazias para o objeto na mão)`);
    if (_pega.naMao || _pega.tocando) { const q1 = proj(_pega.mao.x, _pega.mao.y, _pega.mao.z), q2 = proj(_pega.grip.x, _pega.grip.y, _pega.grip.z), d = Math.hypot(q1[0] - q2[0], (q1[1] - q2[1]) * H / W) / 2;
      if (d > 0.025) res.caixas.push(`PEGAR: a mão longe de ${_pega.nome} (${(d * 100).toFixed(1)}% da largura)`); }
    // (B · regras 55/104) o objeto carregado nunca passa NA FRENTE do braço que segura (cotovelo e meio do antebraço escondidos = mão sem braço)
    if (_pega.naMao && _pega.dono && _pose[_pega.dono]) { const k = _pega.dono, b = bracoPos(_pose[k].arms, _pega.lado), cx = caixaTela([_pega.obj]), dObj = cam.position.distanceTo(_pega.obj.getWorldPosition(new THREE.Vector3()));
      if (cx) for (const [u, v] of [b.cot, [(b.cot[0] + b.mao[0]) / 2, (b.cot[1] + b.mao[1]) / 2]]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z);
        if (dObj < cam.position.distanceTo(Q) - 0.01 && q[0] > cx.x0 && q[0] < cx.x1 && q[1] > cx.y0 && q[1] < cx.y1) { res.caixas.push(`${_pega.nome} NA FRENTE do braço de ${k} (mão sem braço)`); break; } }
      // (T · regra 70) a TRAVESSA da cruzinha nunca passa por cima do tronco entre o queixo e o cinto (lê como carregar nos ombros)
      if (_pega.barra) { const [a0, a1] = _pega.barra.map(P => uvVis(k, P)), u0 = Math.min(a0[0], a1[0]), u1 = Math.max(a0[0], a1[0]), vv = (a0[1] + a1[1]) / 2;
        if (u1 > 214 && u0 < 386 && vv > 400 && vv < 620) res.caixas.push(`TRAVESSA da ${_pega.nome} sobre o tronco de ${k} (u ${u0.toFixed(0)}–${u1.toFixed(0)}, v ${vv.toFixed(0)})`); }
      // (S · regras 20/38) tomar a cruz SEM DOR e sem peso: rosto de dor ou corpo curvado = ERRO; a cruz é PEQUENA (≤ 35% da altura de quem a leva)
      const po = _pose[k]; if (DOR.includes(po.e) || ['angry', 'bravo', 'grita', 'firme', 'falaFirme', 'chora'].includes(po.e)) res.caixas.push(`${_pega.nome} carregada com cara de dor ou peso ('${po.e}')`);
      if ((po.lean || 0) > 6 || (po.aceno || 0) > 25) res.caixas.push(`${_pega.nome} carregada com o corpo curvado (peso)`);
      const al = altObj([_pega.obj]), ak = (res.foco.find(q => q.k === k) || {}).alt; if (ak && al > 0.35 * ak) res.caixas.push(`${_pega.nome} grande demais (${(al / ak * 100).toFixed(0)}% da altura de ${k})`); }
  }
  // (F · regra 101) objeto plano (cruzinha, saco) visto pela FACE: a normal da face a ≤ 45° da direção da câmera
  for (const [nome, o] of _faces) { if (!visivel(o)) continue; const n = V3(0, 0, 1).applyQuaternion(o.getWorldQuaternion(new THREE.Quaternion())), v = cam.position.clone().sub(o.getWorldPosition(new THREE.Vector3())).normalize(), ang = Math.acos(Math.min(1, Math.abs(n.dot(v)))) * 180 / Math.PI;
    if (ang > 45) res.caixas.push(`${nome} visto pela ARESTA (${ang.toFixed(0)}° > 45°)`); }
  // (C · regra 103) COLUNA de luz contínua: a base encosta no chão (com a poça) e a ponta de cima fica FORA do quadro (vem da fonte, de fora)
  for (const C of CILS) { if (!C.G.visible || C.o < 0.05) continue; const P = C.G.position, y0 = P.y - C.h / 2, tp = proj(P.x, P.y + C.h / 2, P.z);
    if (y0 > 0.05) res.caixas.push(`COLUNA de luz não encosta no chão (base a ${y0.toFixed(2)} m)`);
    if (tp[2] < 1 && tp[1] < 1 && Math.abs(tp[0]) < 1) res.caixas.push('COLUNA de luz com a ponta de cima DENTRO do quadro (parece chama)');
    if (C.poca && !C.poca.visible) res.caixas.push('COLUNA de luz sem a poça no chão'); }
  // (D · regras 38/104) DIREÇÃO DE TELA de quem segue Jesus: em todo plano da chave 'segue' o deslocamento na tela tem o sinal de DIR.segue (+1: da esquerda para a direita)
  if (_dirKey && _partida) for (const [k, x] of Object.entries(_partida)) { const id = _cena + k; if (!(id in _dirIni)) _dirIni[id] = x; const dx = x - _dirIni[id];
    if (Math.abs(dx) > 0.08 && Math.sign(dx) !== DIR[_dirKey]) res.caixas.push(`DIREÇÃO DE TELA de ${k} invertida no plano (${_dirKey} vai para ${DIR[_dirKey] > 0 ? 'a direita' : 'a esquerda'})`); }
  // (E · regra 105) nos CLOSES (altura mínima ≥ 25%): figurante MEIO escondido atrás de quem está no _foco (20–85% da largura coberta) ou com o rosto coberto = ERRO
  if (_foco.length) for (const [o, oc] of vis) { if (_foco.includes(o)) continue;   /* [v92 rev] roda em TODO plano com _foco, também abaixo de 25% */ const dO = cam.position.distanceTo(oc.m.position);
    const ext = kk => { const a = poseCartao(kk, 160, 560), b = poseCartao(kk, 440, 560); const xa = proj(a.x, a.y, a.z)[0], xb = proj(b.x, b.y, b.z)[0]; return [Math.min(xa, xb), Math.max(xa, xb)]; };
    const [o0, o1] = ext(o), F = rostoCartao(o), qf = proj(F.x, F.y, F.z); if (o1 < -1 || o0 > 1) continue;
    for (const k of _foco) { if (!cards[k].m.visible || cam.position.distanceTo(cards[k].m.position) > dO - 0.05) continue; const [k0, k1] = ext(k), cob = Math.max(0, Math.min(o1, k1) - Math.max(o0, k0)) / Math.max(1e-6, o1 - o0);
      const T = topoCartao(k), P = cards[k].m.position, yt = proj(T.x, T.y, T.z)[1], yb = proj(P.x, P.y, P.z)[1];
      if (qf[0] > k0 && qf[0] < k1 && qf[1] < yt && qf[1] > yb) res.caixas.push(`FIGURANTE ${o} com o rosto coberto por ${k}`);
      else if (cob > 0.2 && cob < 0.85) res.caixas.push(`FIGURANTE ${o} meio escondido atrás de ${k} (${(cob * 100).toFixed(0)}%)`); } }
  // (K · regra 68, revisão 077) CENÁRIO (pedra, arbusto, árvore) cortado na borda em QUALQUER quadro do plano = ERRO
  for (const c of CENARIO) if (!c.fixo && visivel(c.g) && cortado(c.g)) { res.caixas.push(`CENÁRIO cortado na borda (${c.tipo})`); break; }
  // (Y · regra 109, revisão 077) TRONCO ou POSTE atrás de uma CABEÇA: o eixo (com o raio) passa pela caixa da cabeça na tela (do topo ao queixo) = parece sair da cabeça
  for (const c of CENARIO) { if (!visivel(c.g)) continue; for (const [A, Bt, r] of c.troncos) for (const [k, cc] of vis) { const po = _pose[k] || {}; if (po.luz) continue;
      const s0 = cc.m.scale.x, T = topoCartao(k), Q = poseCartao(k, 300, 445), a = yawDe(cc.m), ax = Math.cos(a), az = -Math.sin(a), F = rostoCartao(k);
      const qF = proj(F.x, F.y, F.z); if (qF[2] >= 1 || Math.abs(qF[0]) > 1.05 || Math.abs(qF[1]) > 1.05) continue;
      const xl = proj(F.x - 0.27 * s0 * ax, F.y, F.z - 0.27 * s0 * az)[0], xr = proj(F.x + 0.27 * s0 * ax, F.y, F.z + 0.27 * s0 * az)[0], yt = proj(T.x, T.y, T.z)[1], yq = proj(Q.x, Q.y, Q.z)[1], dK = cam.position.distanceTo(cc.m.position);
      let bate = false; for (let i = 0; i <= 12 && !bate; i++) { const P = A.clone().lerp(Bt, i / 12); if (cam.position.distanceTo(P) < dK) continue; const q = proj(P.x, P.y, P.z); if (q[2] >= 1) continue;
        const rr = r / cam.position.distanceTo(P) / Math.tan(cam.fov * Math.PI / 360) / (W / H); if (q[0] + rr > Math.min(xl, xr) && q[0] - rr < Math.max(xl, xr) && q[1] < yt && q[1] > yq) bate = true; }
      if (bate) res.caixas.push(`TRONCO (${c.tipo}) atrás da cabeça de ${k}`); } }
  // (E2 · revisão 077) objeto CARREGADO (a cruzinha) a ≥ 5% das bordas
  if (_pega && _pega.naMao) { const c = caixaTela([_pega.obj]); if (c && (c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9)) res.caixas.push(`${_pega.nome} a menos de 5% da borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)})`); }
  // (H2 · regra 8, revisão 077) MÃOS DADAS: mãos de duas pessoas a < 8% da largura uma da outra na tela (fora de abraço/toque/entrega)
  if (!_toques.length && !_abraco && !_dar) { const ms = vis.map(([k]) => [k, (_maos[k] || []).filter((_, i) => !(_segura.filter(sg => sg.dono === k).length >= 2 && _segura.some(sg => sg.dono === k && sg.sd === (i ? 1 : -1))))]);   /* [v82 rev · regra 121] só fica de fora a mão que segura um adereço ENTRE as duas mãos da mesma pessoa */ for (let i = 0; i < ms.length; i++) for (let j = i + 1; j < ms.length; j++) for (const A of ms[i][1]) for (const Bm of ms[j][1]) {
    const a = proj(A.x, A.y, A.z), b = proj(Bm.x, Bm.y, Bm.z); if (Math.abs(a[0]) > 1 || Math.abs(b[0]) > 1) continue; const d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    if (d < 0.08 && (A.y > 0.75 || Bm.y > 0.75)) res.caixas.push(`MÃOS de ${ms[i][0]} e ${ms[j][0]} a ${(d * 100).toFixed(1)}% da largura (parecem de mãos dadas)`); } }
  // (V · regra 75) quem FALA gesticula com a palma PARA CIMA: palma vertical (palmas) na fala = ERRO (só o "não" de Jesus em 'corta' é a palma à frente do peito, regra 3)
  for (const k of _falam) { const po = _pose[k]; if (po && cards[k].m.visible && po.palmas && _naoOk !== k) res.caixas.push(`${k} fala com a PALMA VERTICAL (regra 75: palma para cima)`); }
  // (G · regra 23 / tom) no anúncio do sofrimento ninguém sorri
  if (_serio) for (const [k] of vis) if (['alegre', 'falaAlegre', 'happy', 'serenoSorri', 'ri', 'corajoso'].includes((_pose[k] || {}).e)) res.caixas.push(`${k} SORRI no anúncio do sofrimento ('${_pose[k].e}')`);
  // ——— [081] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  { const lumHex = h => { const c = new THREE.Color(h), x = c.getHex(); return 0.299 * (x >> 16 & 255) + 0.587 * (x >> 8 & 255) + 0.114 * (x & 255); };
    const fw = cam.getWorldDirection(new THREE.Vector3()), prof = P => P.clone().sub(cam.position).dot(fw);
    // (K1 · regra 62) CANGA com os PINOS PARA CIMA (para baixo parece mesa); no plano dela, as duas pontas a ≥ 5% das bordas
    if (visivel(CANGA)) { CANGA.updateMatrixWorld(); const up = V3(0, 1, 0).applyQuaternion(CANGA.getWorldQuaternion(new THREE.Quaternion()));
      if (up.y < 0.7) res.caixas.push(`CANGA com os pinos para baixo (parece mesa: regra 62)`);
      const pts = [-1, 1].map(s2 => V3(s2 * CANGA_L / 2, 0, 0).applyMatrix4(CANGA.matrixWorld));
      if (_cangaChave) for (const P of pts) { const q = proj(P.x, P.y, P.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.9 || Math.abs(q[1]) > 0.9) { res.caixas.push(`CANGA: ponta a menos de 5% da borda (x ${q[0].toFixed(2)}, y ${q[1].toFixed(2)})`); break; } }
      // (K2 · regras 62/70) CARREGADA: a viga fica ATRÁS do cartão (as mãos À FRENTE), abaixo do queixo (nada encosta na cabeça: regra 132), sem cara de dor (nada de tortura)
      if (_canga && cards[_canga.dono].m.visible) { const k = _canga.dono, dK = prof(poseCartao(k, 300, 478)), dC = prof(CANGA.position);
        if (dC > dK - 0.05) res.caixas.push(`CANGA ATRÁS do corpo de ${k} (a viga aparece dos dois lados do pescoço, as mãos soltas): tem de ir À FRENTE do tronco`);
        const [, vTopo] = uvVis(k, CANGA.position.clone().add(V3(0, 0.05, 0))); if (vTopo < 445) res.caixas.push(`CANGA encosta na cabeça de ${k} (topo da viga em v ${vTopo.toFixed(0)} < 445)`);
        const po = _pose[k] || {}; if (['chora', 'falaChora', 'angustia', 'falaAngustia', 'grita', 'panico', 'angry', 'bravo', 'choque', 'falaChoque'].includes(po.e)) res.caixas.push(`CANGA carregada com cara de DOR ('${po.e}'): nada de tortura`);
        for (const sd of [-1, 1]) { const Hm = poseCartao(k, ...bracoPos(po.arms, sd).mao), Pv = CANGA.position.clone().addScaledVector(camR(), sd * 0.125).addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), 0.065), a = proj(Hm.x, Hm.y, Hm.z), b = proj(Pv.x, Pv.y, Pv.z);
          if (Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2 > 0.025) res.caixas.push(`CANGA: a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} longe da viga`); } }
      // (K3 · regra 62) POUSADA: nenhuma ponta sobre o cartão de alguém (na tela, mais perto da câmera que ele)
      else if (CANGA.position.y < 0.3) for (const [k, c] of vis) for (const P of pts) { const [u, v] = noDesenho(k, P); if (u > 120 && u < 480 && v > 140 && v < 1010 && prof(P) < prof(c.m.position) + 0.05) res.caixas.push(`CANGA: ponta sobre o corpo/os pés de ${k}`); } }   // [v82 rev] inclui os PÉS (entre os pinos = pés presos)
    // (A1 · regras 16/93) ADEREÇO PELA MÃO: cada ponto de pega a ≤ 2,5% da largura da mão de quem segura (na tela)
    for (const sg of _segura) { if (!cards[sg.dono].m.visible || !_pose[sg.dono]) continue; const Hm = poseCartao(sg.dono, ...bracoPos(_pose[sg.dono].arms, sg.sd).mao), a = proj(Hm.x, Hm.y, Hm.z), b = proj(sg.P.x, sg.P.y, sg.P.z);
      const d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2; if (d > 0.025) res.caixas.push(`${sg.nome}: a mão ${sg.sd < 0 ? 'esquerda' : 'direita'} de ${sg.dono} longe da pega (${(d * 100).toFixed(1)}% da largura)`);
      // (A2 · regra 55) o objeto com ≥ 40 de luminância de diferença da roupa de quem o segura
      const dl = Math.abs(lumHex(sg.cor) - lumHex(ELENCO[sg.dono].manto)); if (dl < 40) res.caixas.push(`${sg.nome} da cor da roupa de ${sg.dono} (Δ luminância ${dl.toFixed(0)} < 40)`); }
    // (A3 · regra 55) adereço desenhado visível sem dono: o cesto/pão parado no ar (só vale fora do banco)
    for (const [nome, A] of [['cesto do egoísta', CESTO_E], ['cesto', CESTO_H], ['pão', PAO], ['metade', MEIA[0]], ['metade', MEIA[1]]]) { if (!A.m.visible) continue;
      const P = A.m.position, noBanco = Math.abs(P.x - BANCO[0]) < 0.45 && Math.abs(P.z - BANCO[1]) < 0.2 && P.y < BANCO_H + 0.25;
      if (!noBanco && !_segura.some(sg => sg.P.distanceTo(P) < 0.4) && !(_dar && _dar.obj === A.m)) res.caixas.push(`${nome} solto no ar (sem mão)`); }
    // (P1 · regra 44) PÃO RASGADO: as metades a ≥ 15% das bordas do quadro e acima do tampo do banco (na tela)
    if (_paoChave && MEIA[0].m.visible) { const c = caixaTela([MEIA[0].m, MEIA[1].m]); if (c && (c.x0 < -0.7 || c.x1 > 0.7 || c.y0 < -0.7 || c.y1 > 0.7)) res.caixas.push(`PÃO RASGADO a menos de 15% da borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)})`);
    }
    // (G1 · conteúdo) BRIGA SEM GOLPE: a mão de um dos dois nunca chega à cabeça do outro (na tela) nem passa acima da linha dos ombros dele
    if (_briga) { const [a, b] = _briga; for (const [k, o] of [[a, b], [b, a]]) { if (!cards[k].m.visible || !cards[o].m.visible || !_pose[k]) continue;
      for (const sd of [-1, 1]) { const Hm = poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao), [u, v] = noDesenho(o, Hm, 0, (_pose[o] || {}).lean || 0);
        if (u > 120 && u < 480 && v < 440) { res.caixas.push(`GOLPE: a mão de ${k} na cabeça/ombro de ${o} (u ${u.toFixed(0)}, v ${v.toFixed(0)})`); break; } } }
      for (const k of _briga) if (['angry', 'bravo', 'grita'].includes((_pose[k] || {}).e)) res.caixas.push(`${k} GRITANDO de raiva na briga ('${_pose[k].e}'): só bronca ('firme')`); }
    // (E1 · regra 59) o ESCRIBA (a lógica da lei mandando) só aparece DENTRO da moldura dourada da lembrança
    // (L1 · regra 128) COLUNA DE LUZ só em plano aberto: mais LARGA que os ombros de quem recebe e com a POÇA à vista no quadro
    for (const C of CILS) { if (!C.G.visible || C.o < 0.05) continue; const P = C.G.position, dC = cam.position.distanceTo(V3(P.x, 1, P.z)), rx = C.r / dC / Math.tan(cam.fov * Math.PI / 360) / (W / H);
      if (C.poca) { const q = proj(C.poca.position.x, C.poca.position.y, C.poca.position.z); if (!C.poca.visible || q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 0.98) res.caixas.push('COLUNA de luz sem a POÇA à vista (em close vira antena: regra 128)'); }
      for (const k of _foco) { if (!cards[k].m.visible) continue; const m = cards[k].m, a2 = yawDe(m), ax = Math.cos(a2), az = -Math.sin(a2), y = m.position.y + 1.0;
        const hw = Math.abs(proj(m.position.x + 0.22 * m.scale.x * ax, y, m.position.z + 0.22 * m.scale.x * az)[0] - proj(m.position.x, y, m.position.z)[0]);
        if (rx < hw) res.caixas.push(`COLUNA de luz mais estreita que os ombros de ${k} (regra 128)`); } }
    // (O1 · regra 132) OMBROS EM T: o cotovelo na altura do ombro (v < 470) com a mão junto do ombro (< 80 px) = bandeja/robô
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue; for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd);
      if (b.cot[1] < 470 && Math.hypot(b.mao[0] - b.sh[0], b.mao[1] - b.sh[1]) < 80) { res.caixas.push(`${k}: OMBRO EM T (cotovelo v ${b.cot[1].toFixed(0)}, mão junto do ombro)`); break; } } }
    // (B1 · regra 8, revisão v82) MÃO de quem está no _foco a ≥ 5% da borda do quadro
    for (const k of _foco) { if (!cards[k].m.visible || !_pose[k]) continue; for (const sd of [-1, 1]) { const Hm = poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao), q = proj(Hm.x, Hm.y, Hm.z);
      if (q[2] < 1 && (Math.abs(q[0]) > 0.9 || Math.abs(q[1]) > 0.9)) { res.caixas.push(`mão de ${k} a menos de 5% da borda (x ${q[0].toFixed(2)})`); break; } } }
    // (T1 · revisão v82) MÃO NO OMBRO do outro: a ≤ 3% da largura do ombro (na tela) e com o cotovelo abaixo do ombro
    if (_ombro && cards[_ombro.quem].m.visible) { const b = bracoPos(_pose[_ombro.quem].arms, _ombro.sd), Hm = poseCartao(_ombro.quem, ...b.mao), a = proj(Hm.x, Hm.y, Hm.z), d = _ombro.outro ? Math.min(...OMBRO_DES.map(([u, v]) => { const Q = poseCartao(_ombro.outro, u, v), o = proj(Q.x, Q.y, Q.z); return Math.hypot(a[0] - o[0], (a[1] - o[1]) * H / W) / 2; })) : (() => { const o = proj(_ombro.P.x, _ombro.P.y, _ombro.P.z); return Math.hypot(a[0] - o[0], (a[1] - o[1]) * H / W) / 2; })();   /* [085 revisão] o OMBRO DO DESENHO do outro (nunca o alvo declarado no código) */
      if (d > 0.03) res.caixas.push(`MÃO NO OMBRO longe do ombro (${(d * 100).toFixed(1)}% da largura)`); if (b.cot[1] < b.sh[1]) res.caixas.push('MÃO NO OMBRO com o cotovelo acima do ombro'); }
    // (P2 · revisão v82) BLOCO DE CENÁRIO (banco, mureta) em primeiro plano cobrindo ≥ 30% do TRONCO de alguém (v 455–760, u 190–410) = ERRO (lê como púlpito/lápide)
    for (const o of OBST) { if (!o.m || !visivel(o.m)) continue; const cb = caixaTela([o.m]); if (!cb) continue; const dO = prof(o.m.position);
      for (const [k, c] of vis) { if (dO > prof(c.m.position)) continue; const A = poseCartao(k, 190, 455), Bq = poseCartao(k, 410, 760), a = proj(A.x, A.y, A.z), b = proj(Bq.x, Bq.y, Bq.z);
        const x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1]), ov = Math.max(0, Math.min(x1, cb.x1) - Math.max(x0, cb.x0)) * Math.max(0, Math.min(y1, cb.y1) - Math.max(y0, cb.y0)) / Math.max(1e-6, (x1 - x0) * (y1 - y0));
        if (ov >= 0.3) { res.caixas.push(`${o.o} em primeiro plano cobre ${(ov * 100).toFixed(0)}% do tronco de ${k}`); break; } } }
    // (M1 · regras 112/119) as MIGALHAS ficam no chão ou no banco (nunca paradas no ar)
    for (const m of _migReg) { if (!m.visible) continue; if (_t > _migT0 + 0.6 && m.position.y > 0.05 && Math.abs(m.position.y - BANCO_H - 0.012) > 0.02) { res.caixas.push('MIGALHA parada no ar'); break; } }
  }
  // ——— [084] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  { // (C1 · regra 134) CONTA NA TELA: os n itens visíveis, cada um INTEIRO no quadro, com ≥ 3% da altura e SEM sobreposição (caixas projetadas, 6% de folga por lado)
    for (const c of _conta) { const vs = c.objs.filter(o => visivel(o)); if (vs.length !== c.n) res.caixas.push(`CONTA ${c.nome}: ${vs.length} à vista (≠ ${c.n})`);
      const partes = o => o.userData && o.userData.cab ? [caixaTela([o.children[0]]), caixaTela([o.userData.cab])].filter(Boolean) : [caixaTela([o])].filter(Boolean);
      const cx = vs.map(o => caixaTela([o])).filter(Boolean), px = vs.map(partes);
      for (const b of cx) { if ((b.y1 - b.y0) / 2 < 0.03) { res.caixas.push(`CONTA ${c.nome}: item com ${((b.y1 - b.y0) * 50).toFixed(1)}% < 3% da altura`); break; }
        if (b.x0 < -0.9 || b.x1 > 0.9 || b.y0 < -0.9 || b.y1 > 0.9 || b.atras) { res.caixas.push(`CONTA ${c.nome}: item a menos de 5% da borda`); break; } }
      const enc = b => { const mx = 0.06 * (b.x1 - b.x0), my = 0.06 * (b.y1 - b.y0); return [b.x0 + mx, b.x1 - mx, b.y0 + my, b.y1 - my]; };
      let sob = 0; for (let i = 0; i < px.length; i++) for (let j = i + 1; j < px.length; j++) if (px[i].some(A => px[j].some(Bx => { const a = enc(A), b = enc(Bx); return a[0] < b[1] && b[0] < a[1] && a[2] < b[3] && b[2] < a[3]; }))) sob++;
      if (sob) res.caixas.push(`CONTA ${c.nome}: ${sob} par(es) sobrepostos na tela`); }
    // (O1 · regra 131) VERBO DE OLHAR: depois de _olhar.b a cabeça e as pupilas de k apontam para o lado do alvo (look·lado ≥ 0,5 e cabeça·lado ≥ 4); antes de _olhar.a, não
    if (_olhar && cards[_olhar.k].m.visible) { const po = _pose[_olhar.k] || {}, s = _olhar.lado;
      if (_t >= _olhar.b && (po.look * s < 0.5 || po.cabeca * s < 4)) res.caixas.push(`OLHAR: ${_olhar.k} não vira para o alvo (look ${(po.look || 0).toFixed(2)}, cabeça ${(po.cabeca || 0).toFixed(1)})`);
      if (_t < _olhar.a && po.look * s > 0.3) res.caixas.push(`OLHAR: ${_olhar.k} já olha para o alvo antes do verbo (não há virada no plano)`); }
    // (D1 · regra 135) "DAR" precisa de distância: no começo do trajeto, origem e destino a ≥ 8% da largura na tela
    if (_dar && _dar.obj && _t >= _dar.desde && _t < _dar.desde + 0.05) { const P = _dar.obj.getWorldPosition(new THREE.Vector3()), a = proj(P.x, P.y, P.z), b = proj(_dar.destino.x, _dar.destino.y, _dar.destino.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
      if (d < 0.08) res.caixas.push(`DAR ${_dar.nome}: origem e destino a ${(d * 100).toFixed(1)}% da largura (< 8%)`); }
    // (T2 · regras 4/132, revisão v85) BRAÇO EM T: cotovelo na altura do ombro ou acima (v < 470) com a mão ABAIXO do cotovelo (antebraço caído) por mais de 3 quadros = ERRO
    { const q = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue; for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (b.cot[1] < 470 && b.mao[1] > b.cot[1] + 15) q[k + sd] = 1; } }
      const a = _tAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
      else { const n = {}, err = []; for (const kk of Object.keys(q)) { n[kk] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[kk] ? a.n[kk] : 0) + 1; if (n[kk] > 3) err.push(`BRAÇO EM T (cotovelo na altura do ombro, antebraço caído): ${kk} (${n[kk]} quadros)`); }
        res.caixas.push(...err); _tAnt = { t: _t, cena: _cena, n, err }; } }
    // (P3 · regra 66 revisão) piscada de QUALQUER cartão dentro do intervalo de uma palavra (± 0,3 s) ou nos primeiros 0,2 s do plano
    if (pertoChave(_t)) for (const [k] of vis) if ((_pose[k] || {}).blink) { res.caixas.push(`${k} PISCA dentro de palavra/ação/início de plano (${_t.toFixed(2)} s)`); break; }
    // (G2 · regra 113) palavra de GRUPO: pelo menos n pessoas da lista à vista e inteiras no quadro
    if (_grupo) { let n = 0; for (const k of _grupo.ks) { if (!cards[k].m.visible) continue; let fora = false; for (const u of [80, 520]) for (const v of [150, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora = true; } if (!fora) n++; }
      if (n < _grupo.n) res.caixas.push(`GRUPO "${_grupo.nome}": só ${n} pessoas inteiras (< ${_grupo.n})`); }
    // (H3 · revisão 2) MÃO NA CABEÇA DE OUTRO: a mão de um cartão a menos de 3% da largura do contorno da cabeça de OUTRO cartão (na tela) = ERRO (lê como afago/tapa)
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
      for (const sd of [-1, 1]) { const Hm = poseCartao(k, ...bracoPos(po.arms, sd).mao), a = proj(Hm.x, Hm.y, Hm.z); if (a[2] >= 1) continue;
        for (const [o, oc] of vis) { if (o === k || (_pose[o] || {}).luz) continue; const F = rostoCartao(o), E = poseCartao(o, 450, 292), b = proj(F.x, F.y, F.z), e = proj(E.x, E.y, E.z);
          const r = Math.hypot(e[0] - b[0], (e[1] - b[1]) * H / W) / 2, d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2, dz = cam.position.distanceTo(Hm) - cam.position.distanceTo(F);
          if (d - r < 0.03)   /* NA TELA, seja qual for a profundidade: uma mão 2 m atrás ainda parece pousada na cabeça */ { res.caixas.push(`MÃO de ${k} na cabeça de ${o} (${((d - r) * 100).toFixed(1)}% do contorno)`); break; } } } }
    // ——— [085] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
    // (BB · de 078, regras 8/31) BEBÊ no colo: a cabeça dentro do quadro e não coberta por outro cartão; nenhuma mão (de ninguém) sobre o rosto do bebê
    // (B2 · conteúdo, Isaías 66 "mamar") o bebê está SEMPRE dormindo, enrolado na manta, na altura do colo (cabeça em v ≥ 515 no cartão, nunca erguida ao peito);
    //   quem segura o bebê tem o manto fechado (nada de braço/peito nu) = nunca amamentação na tela
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.obede) continue;
      const Hc = cabecaBebe(k), q = proj(Hc.x, Hc.y, Hc.z);
      if (q[2] >= 1 || Math.abs(q[0]) > 0.96 || Math.abs(q[1]) > 0.96) res.caixas.push(`BEBÊ sem a cabeça no quadro (colo de ${k})`);
      else { const quem = atrasDeCartao(Hc, vis.filter(([o]) => o !== k)); if (quem) res.caixas.push(`BEBÊ coberto por ${quem}`); }
      for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (Math.hypot(u - 251 - (po.obedeX || 0), v - 528 - (po.obedeY || 0)) < 50) res.caixas.push(`MÃO de ${k} sobre o rosto do bebê`); }
      if (po.bebeAcordado) res.caixas.push(`BEBÊ acordado no colo de ${k} (sempre dormindo, aconchegado)`);
      if ((po.obedeY || 0) < -13) res.caixas.push(`BEBÊ erguido até o peito de ${k} (obedeY ${po.obedeY})`);
      if (po.bracoNu || !ELENCO[k].manto) res.caixas.push(`quem segura o bebê (${k}) sem o manto fechado`); }
    // (R1 · regras 29/33/54/160) a ÁGUA do rio: cor legível (max−min ≥ 25 quando a luminância < 230, medida na cor do material) e com textura
    for (const A of _aguas) { if (!visivel(A)) continue; const hx = A.material.color.clone().multiply(new THREE.Color(A.userData.base || '#3a8ad0')).getHex(), r = hx >> 16 & 255, g = hx >> 8 & 255, b = hx & 255, lum = 0.299 * r + 0.587 * g + 0.114 * b;
      if (Math.max(r, g, b) - Math.min(r, g, b) < 25 && lum < 230) res.caixas.push(`ÁGUA cinza (max−min ${Math.max(r, g, b) - Math.min(r, g, b)}, lum ${lum.toFixed(0)})`);
      if (!A.material.map) res.caixas.push('ÁGUA sem textura (chão morto: regra 160)'); }
    // (R2 · regra 29) o RIO CORRE: enquanto está na tela, a textura da água anda (offset muda entre quadros seguidos do mesmo plano)
    if (_rioCorre) { const o = _rioCorre.tex.offset.x + _rioCorre.tex.offset.y, a = _rioAnt;
      if (!(a && Math.abs(_t - a.t) <= 0.001)) { const err = []; if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04 && Math.abs(o - a.o) < 1e-5) err.push('RIO PARADO: a água não corre entre dois quadros'); _rioAnt = { t: _t, cena: _cena, o, err }; res.caixas.push(...err); }
      else res.caixas.push(...a.err); }
    // (N1 · regras 105/117) NAÇÕES: nenhuma CABEÇA sobre outra na tela (círculos da cabeça, raio de 0,2 m, sem se tocar) entre quem está no _grupo
    if (_grupo && _grupo.cabecas) { const vs = _grupo.ks.filter(k => cards[k].m.visible), cs = vs.map(k => { const F = rostoCartao(k, 0, -20), q = proj(F.x, F.y, F.z), E = cards[k].m, a = yawDe(E), s = E.scale.x, G = F.clone().add(V3(0.2 * s * Math.cos(a), 0, -0.2 * s * Math.sin(a))), qg = proj(G.x, G.y, G.z); return [k, q, Math.hypot((qg[0] - q[0]) * W / 2, (qg[1] - q[1]) * H / 2)]; });
      for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) { const [a, qa, ra] = cs[i], [b, qb, rb] = cs[j], d = Math.hypot((qa[0] - qb[0]) * W / 2, (qa[1] - qb[1]) * H / 2);
        if (d < ra + rb) res.caixas.push(`CABEÇAS de ${a} e ${b} sobrepostas na tela (${d.toFixed(0)} px < ${(ra + rb).toFixed(0)})`); }
      // [085 revisão] ROSTO coberto: o rosto de quem está atrás (círculo do rosto) não pode cair na cabeça de quem está na frente, CONTANDO o turbante/capuz (círculo maior, mais alto)
      for (const a of vs) for (const b of vs) { if (a === b) continue; const da = cam.position.distanceTo(cards[a].m.position), db = cam.position.distanceTo(cards[b].m.position); if (da >= db) continue;
        const pc = (k, dv, r) => { const F = rostoCartao(k, 0, dv), q = proj(F.x, F.y, F.z), m = cards[k].m, an = yawDe(m), G = F.clone().add(V3(r * m.scale.x * Math.cos(an), 0, -r * m.scale.x * Math.sin(an))), qg = proj(G.x, G.y, G.z); return [q, Math.hypot((qg[0] - q[0]) * W / 2, (qg[1] - q[1]) * H / 2)]; };
        const [qa, ra] = pc(a, -40, 0.27), [qb, rb] = pc(b, 10, 0.16), d = Math.hypot((qa[0] - qb[0]) * W / 2, (qa[1] - qb[1]) * H / 2);
        if (d < ra + rb) res.caixas.push(`ROSTO de ${b} coberto pela cabeça/turbante de ${a} (${d.toFixed(0)} px < ${(ra + rb).toFixed(0)})`); } }
    // (L2 · regras 28/128) Deus só como LUZ: em close (altura mínima ≥ 35%) a luz divina é CONTRALUZ atrás dos ombros (pool 'p' alongado, mais longe da câmera que o cartão);
    //   nenhuma coluna 3D num close
    if (_alt >= 0.35) { for (const C of CILS) if (C.G.visible && C.o > 0.05) res.caixas.push('COLUNA de luz num CLOSE (use contraluz: regra 128)');
      for (const m of POOLS.p) { if (!m.visible || m.material.opacity < 0.05) continue; const k = _foco[0]; if (!k || !cards[k].m.visible) continue;
        const fw = cam.getWorldDirection(new THREE.Vector3()), pr = P => P.clone().sub(cam.position).dot(fw); if (pr(m.position) < pr(cards[k].m.position) + 0.05) res.caixas.push(`CONTRALUZ na FRENTE de ${k} (precisa ficar atrás dos ombros)`); } }
    // (C2 · regras 31/154/185) CONSOLO: mão no ombro (≤ 3%) e nunca no rosto; quem consola não usa expressão proibida de carinho (já no bloco do carinho)
    if (_consolo) { const { quem, outro } = _consolo; if (cards[quem].m.visible && cards[outro].m.visible && _pose[quem]) { const F = rostoCartao(outro), qf = proj(F.x, F.y, F.z), E = poseCartao(outro, 450, 292), qe = proj(E.x, E.y, E.z), r = Math.hypot((qe[0] - qf[0]) * W / 2, (qe[1] - qf[1]) * H / 2);
      for (const sd of [-1, 1]) { const Hm = poseCartao(quem, ...bracoPos(_pose[quem].arms, sd).mao), q = proj(Hm.x, Hm.y, Hm.z); if (Math.hypot((q[0] - qf[0]) * W / 2, (q[1] - qf[1]) * H / 2) < r + 0.03 * W) res.caixas.push(`CONSOLO: a mão de ${quem} no rosto/cabeça de ${outro}`); } } }
  }
  auditoria095(res, vis);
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

const TESTE = new URLSearchParams(location.search).get('teste') || '';   // casos que PRECISAM falhar na AUDIT (?teste=…), ver testeQuebra() no fim
let _fome = [];
let _darAnt = null, _cotAnt = null;   // [066 revisão 3] lado do cotovelo de cada braço no quadro anterior   // [066 revisão 2] o objeto passado no quadro anterior (AUDIT de salto)
const TETO_VISTO = () => _fora;   // [073] o plano diz se é ao ar livre (regras 33/54/67)
let _tenazSo = false, _perdao = null, _fora = false, _inteiros = [], _lava = null, _jatoMaos = null;
let _gotaPrev = {}, _gotaCur = {}, _gotaT = -1, _quadAnt = null, _juntAnt = null, _juntas = {};
function caixaTela(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return null; let x0 = 9, x1 = -9, y0 = 9, y1 = -9, atras = false;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z); if (p[2] > 1) atras = true; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  return { x0, x1, y0, y1, atras }; }
const DOR = ['choque', 'medo', 'angustia', 'chora', 'falaChoque', 'falaMedo', 'falaAngustia', 'falaChora', 'grita', 'sad', 'falaTriste', 'panico'];
// ——— poses (de 073) ———
const devagarW = k => 0.5 + 4 * Math.pow(k - 0.5, 3);
const PEITO_R = { ...SOLTO_O, ...ikRamo(-1, 268, 466, -1) };   // [077 revisão] o rico: a mão no ALTO do peito
const PEITO_I = { ...SOLTO_O, ...ikRamo(-1, 262, 505, -1) };                      // a mão ESQUERDA no peito, alta (v 505, acima do cinto); entra por flexiona (regras 4/82)
const peito = k => flexiona(SOLTO_O, PEITO_I, k);
const PERGUNTA = { ...ikRamo(-1, 228, 500, -1), ...ikRamo(1, 372, 500, 1), concha: true };   // [regra 85] concha: cada mão do SEU lado da linha do meio, palmas para cima
const angMix = (A, B, k) => { k = clamp(k); const a = _angPad(A), b = _angPad(B); return { armL: lerp(a.armL, b.armL, k), bendL: lerp(a.bendL, b.bendL, k), armR: lerp(a.armR, b.armR, k), bendR: lerp(a.bendR, b.bendR, k) }; };
// [075 revisão · regras 4/77/82/85] SOLTO → CONCHA por DENTRO: 1ª parte (60%) o OMBRO fica parado e o cotovelo fica COLADO ao corpo (onde está no braço solto, ~35 px
//   para fora do ombro); só o ANTEBRAÇO gira para dentro e para cima, e a mão sobe rente à barriga a partir do cinto até sair da faixa do quadril (v < 580);
//   2ª parte: a mão vai em linha reta até a concha, com o ramo do cotovelo do fim da 1ª parte (o mesmo da concha). Mão que já está alta (no peito) vai reta.
//   k = tempo LINEAR (lin); o ease fica aqui dentro.
const sobeCubo = k => 1 - Math.pow(1 - clamp(k), 3);
const angDe = (sd, a1, f) => sd < 0 ? { armL: -a1, bendL: a1 - f } : { armR: a1, bendR: f - a1 };   // ombro→cotovelo (a1) e antebraço (f), ângulos do bracoPos
function conchaDe(A, k, Bp = PERGUNTA) { k = clamp(k);   // [077] Bp = a pose de destino (padrão: a concha); ORA → SOLTO usa conchaDe(SOLTO, 1 − k, ORA)
  if (k <= 0) return { ...A }; if (k >= 1) return { ...Bp };
  const kk = sm(k), o = Bp.concha ? { concha: kk > 0.6 } : {}, pa = _angPad(A), pb = _angPad(Bp);
  for (const sd of [-1, 1]) { const ba = bracoPos(pa, sd), B = bracoPos(pb, sd).mao;
    if (ba.mao[1] < 640) { Object.assign(o, ikRamo(sd, lerp(ba.mao[0], B[0], kk), lerp(ba.mao[1], B[1], kk), ramoDe(pb, sd))); continue; }
    const E = ba.cot, a1 = Math.atan2(E[0] - OMBRO[sd], E[1] - 455), f0 = Math.atan2(ba.mao[0] - E[0], ba.mao[1] - E[1]), f1 = -sd * Math.acos(clamp((578 - E[1]) / 120, -1, 1));
    if (kk < 0.6) { Object.assign(o, angDe(sd, a1, lerp(f0, f1, kk / 0.6))); continue; }
    const P1 = { ...SOLTO_O, ...angDe(sd, a1, f1) }, H1 = bracoPos(P1, sd).mao, q = (kk - 0.6) / 0.4;
    Object.assign(o, ikRamo(sd, lerp(H1[0], B[0], q), lerp(H1[1], B[1], q), ramoDe(P1, sd))); }
  return o; }
const concha = k => conchaDe(SOLTO_O, k);
const conchaDoPeito = k => conchaDe(PEITO_I, k);
const lin = (t, a, d = 0.5) => clamp((t - a) / d);
const desceConcha = k => conchaDe(SOLTO_O, 1 - k);
let _camSpec = null;
const _visCache = {};
function visiveisPlano(posFn, ks, ab, manter = false) { const key = _cena; if (_visCache[key]) return _visCache[key];
  if (TESTE === 'fatia' || TESTE === 'cabecaFora') return new Set(ks);   // (os testes das regras 6/52 desenham todo mundo, sem a escolha do plano)
  const ok = new Set(ks), spec = _camSpec, a = ab ? ab[0] : spec.a, b = ab ? ab[1] : spec.b;
  for (const tt of [0, 1, 2, 3, 4, 5, 6].map(i => i < 6 ? a + (b - a) * i / 6 : b - 1e-3)) { spec.f(tt); const Rr = camR();   // [081] 7 amostras: quem anda no plano de câmera fixa
    for (const k of ks) { const [x, z, y0 = 0] = posFn(k, tt); let den = 0, fora = 0;   /* [102] a altura do chão de quem está no alto (terraço) */
      for (const y of [y0 + 0.6, y0 + 1.34]) for (const s of [-1, 1]) { const q = proj(x + Rr.x * 0.5 * s, y, z + Rr.z * 0.5 * s); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fora++; }
      const qt = proj(x, y0 + 1.92, z), qc = proj(x, y0 + 0.76, z);
      if (den && fora) ok.delete(k); if (qt[2] < 1 && qt[1] > 1 && Math.abs(qc[0]) < 1 && Math.abs(qc[1]) < 1) ok.delete(k); }
    // [081 · regra 105] quem não é do _foco e ficaria MEIO escondido atrás de alguém do _foco (20–85% coberto) ou com o ROSTO coberto sai do plano inteiro
    const ext = (x, z) => { const xa = proj(x - Rr.x * 0.28, 0.88, z - Rr.z * 0.28)[0], xb = proj(x + Rr.x * 0.28, 0.88, z + Rr.z * 0.28)[0]; return [Math.min(xa, xb), Math.max(xa, xb)]; };
    if (!manter) for (const k of ks) { if (_foco.includes(k) || !ok.has(k)) continue; const [x, z] = posFn(k, tt), dk = cam.position.distanceTo(V3(x, 0, z)), [o0, o1] = ext(x, z), qf = proj(x, 1.42, z);
      for (const f of (k[0] === 'f' && k.length === 2 ? ks.filter(o => o !== k && ok.has(o)) : _foco)) { if (!ks.includes(f)) continue; const [fx, fz] = posFn(f, tt); if (cam.position.distanceTo(V3(fx, 0, fz)) > dk - 0.05) continue;
        const [f0, f1] = ext(fx, fz), cob = Math.max(0, Math.min(o1, f1) - Math.max(o0, f0)) / Math.max(1e-6, o1 - o0), yt = proj(fx, 1.75, fz)[1], yb = proj(fx, 0, fz)[1];
        if ((qf[0] > f0 && qf[0] < f1 && qf[1] < yt && qf[1] > yb) || (cob > 0.15 && cob < 0.9)) ok.delete(k); } } }
  spec.f(_t); _visCache[key] = ok; return ok; }
// desenha a praça: base = pose comum; p[k] = pose de cada um (por cima da base); posFn = lugar (com a travessia); luz = cor do ambiente
function praca(LL, { base = {}, p = {}, posFn = (k => LL[k]), luz, ab, manter = false }) {
  const ks = Object.keys(LL), vis = visiveisPlano((k, tt) => posFn(k, tt), ks, ab, manter);
  for (const k of ks) { if (!vis.has(k)) continue; const [x, z] = posFn(k, _t);
    pessoa(k, x, z, { e: 'sad', blink: B(_t, k.length * 7 + x * 3), look: 0, ...SOLTO_P, ...base, ...(p[k] || {}) }, luz); }
  return vis; }
// [regra 68] nuvem cortada na borda: sai do plano INTEIRO (decidido com a câmera do 1º e do último quadro)
const _nuvCache = {};
const cortado = obj => { const b = new THREE.Box3().setFromObject(obj); if (b.isEmpty()) return false; let den = 0, fo = 0;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
  return den > 0 && fo > 0; };
// [077 revisão · regra 68] nuvens E cenário (pedras, arbustos, árvores) cortados na borda saem do plano INTEIRO (decidido com a câmera do 1º, do meio e do último quadro)
function nuvensDoPlano() { if (!_camSpec || TESTE === 'nuvemCortada') return; const key = _cena;
  if (!_nuvCache[key]) { const fora = new Set(), cen = new Set();
    for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt);
      NUVENS.forEach((n, i) => { if (cortado(n)) fora.add(i); });
      if (TESTE !== 'cenarioCortado') CENARIO.forEach((c, i) => { if (!c.fixo && cortado(c.g)) cen.add(i); }); }
    _camSpec.f(_t); _nuvCache[key] = { fora, cen }; }
  _nuvCache[key].fora.forEach(i => NUVENS[i].visible = false); _nuvCache[key].cen.forEach(i => CENARIO[i].g.visible = false); }
// a mão de k no punho do objeto: alvo no cartão = onde o ponto APARECE no plano do cartão; ramo do cotovelo fixo (regra 48)
const ramoMao = { '-1': -1, '1': 1 };
function maoEm(k, sd, Wp, dv = 0) { const [u, v] = uvVis(k, Wp); return ikRamo(sd, u, v + dv, ramoMao[sd]); }
// ponto no raio câmera → P, à profundidade d da câmera (o objeto fica SEMPRE sob a mão na tela)
const noRaio = (P, d) => cam.position.clone().add(P.clone().sub(cam.position).normalize().multiplyScalar(d));
const soluco = (t, a, b, ph = 0) => (t >= a && t < b && Math.sin((t + ph) * 16.3) > -0.2) ? 'falaTriste' : 'sad';
let _pega = null, _pegaAnt = null, _pegou = false, _faces = [], _dirKey = null, _dirIni = {}, _falam = [], _naoOk = null, _serio = false, _brHist = [];
let _aponta = null, _partida = null;
let _insert = false, _ombro = null, _segura = [], _canga = null, _cangaChave = false, _briga = null, _paoChave = false, _colunaAberta = true;

// ——— [087 · regra 111] TABELA DE LUMINÂNCIA por ambiente (brilho médio do quadro, medido no render pela AUDIT; vizinhos no tempo com |Δ| ≤ 25):
//     monte (dia) ~140 · estrada ~140 · campo de trigo ~140 · metáfora (lembrança dourada) ~140 · aldeia ~140 · cidade que não recebe ~135 → "sodoma" ~115 ·
//     volta (tarde dourada) ~120 · céu do relâmpago e das estrelas (crepúsculo) ~105 ———
Object.assign(AMB, {
  monte: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.55, kc: '#fff0d4', ki: 1.35, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff' },
  monteAlto: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.35, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff' },
  trigo: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a40', hi: 1.25, kc: '#fff0d4', ki: 1.05, luz: '#fff6ea', fog: '#e4e0cc', nuv: '#ffffff' },
  aldeia: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.05, kc: '#fff0d4', ki: 0.85, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  fria: { top: '#4a74b8', hor: '#c8dae8', hs: '#fbf4ea', hg: '#5a5a50', hi: 1.45, kc: '#fff4e4', ki: 1.2, luz: '#f8f4ee', fog: '#ccd2dc', nuv: '#eef2f8' },
  sodoma: { top: '#3a4a8a', hor: '#b0b8d8', hs: '#c8c8dc', hg: '#4a4450', hi: 1.15, kc: '#c8cce0', ki: 0.85, luz: '#e4e4ee', fog: '#8a8ca8', nuv: '#7a7c98' },
  lembraP: { top: '#c0904c', hor: '#f0d8a0', hs: '#fff0d0', hg: '#8a7450', hi: 1.5, kc: '#ffe0a8', ki: 1.2, luz: '#fff0d8', fog: '#e8d0a0', nuv: '#fff4e0' },
  tardeM: { top: '#3a64b0', hor: '#a8c4e4', hs: '#ffdcb4', hg: '#5a4a40', hi: 0.6, kc: '#ffb070', ki: 0.52, luz: '#e2c6ae', fog: '#c8c0b8', nuv: '#ffe0c0' },   // a tarde: o MESMO céu azul (nunca azul→laranja: regra 23), só a luz esquenta e baixa (lição 079)
  noiteM: { top: '#3448a8', hor: '#86a4e2', hs: '#ffd0a8', hg: '#3a3a50', hi: 0.8, kc: '#ffa868', ki: 0.65, luz: '#ffe8d8', fog: '#5a6488', nuv: '#8a90b8' },   // o crepúsculo: azul-escuro → azul (a mesma família: regra 23)
  crepus: { top: '#4f74c4', hor: '#bcd2f2', hs: '#ffdcc0', hg: '#5a5a66', hi: 1.65, kc: '#ffb880', ki: 1.35, luz: '#f2e4dc', fog: '#8a98c0', nuv: '#c8c8e8' },   // [091] o crepúsculo CLARO (azul → azul-claro, a mesma família: regra 23), luz quente baixa
  tenda: { top: '#4a74c0', hor: '#b8d0ec', hs: '#fff0d8', hg: '#8a7a6a', hi: 3.1, kc: '#ffd8a8', ki: 1.7, luz: '#fff0e0', fog: '#8a98c0', nuv: '#c8c8e8' },   // [091] dentro da tenda (o pano listrado claro)
  tardeT: { top: '#4a74c0', hor: '#b8d0ec', hs: '#ffdcb4', hg: '#6a5a48', hi: 1.0, kc: '#ffb070', ki: 0.85, luz: '#ecd4bc', fog: '#d0c8c0', nuv: '#fff0e0' },   // [091] a tarde mais clara (o mesmo céu azul; só a luz esquenta)
  tardeP: { top: '#5a8ce0', hor: '#d0e2f4', hs: '#ffe4c4', hg: '#6a6a48', hi: 1.15, kc: '#ffc080', ki: 0.95, luz: '#f2dcc4', fog: '#d8d8d0', nuv: '#ffffff' },   // [091] o céu da pipa
  casa: { top: '#2a2040', hor: '#4a3a60', hs: '#ffe0b8', hg: '#5a3a2a', hi: 2.15, kc: '#ffc890', ki: 1.5, luz: '#fff0e0', fog: '#3a2a20', nuv: '#5a4a60' },   // (de 086) a casa de Paulo à noite, com a lamparina
  seco: { top: '#3a7ed4', hor: '#d4e6ee', hs: '#fff2e0', hg: '#7a6a50', hi: 1.55, kc: '#fff0d4', ki: 1.35, luz: '#fff6ea', fog: '#e0e2d8', nuv: '#ffffff' },   // (de 086) o campo seco
});
// [099 · regras 15/99/111] a PARÁBOLA no dourado da lembrança (campoL) e a NOITE da parábola (noiteL: azul → azul-claro, nunca cinza), com o brilho casado nos cortes;
//   a casa: o plano aberto (casaW) um pouco mais claro que os closes de Jesus (o manto claro dele sobe o brilho do quadro)
Object.assign(AMB, {
  campoL: { top: '#c89a50', hor: '#f6e2b0', hs: '#fff0d0', hg: '#8a7450', hi: 1.32, kc: '#ffe0a8', ki: 1.08, luz: '#fff0d8', fog: '#ecd6a8', nuv: '#fff4e0' },
  noiteL: { top: '#4058b0', hor: '#96b0e6', hs: '#d8e0f8', hg: '#56566e', hi: 2.1, kc: '#c8d4f8', ki: 1.6, luz: '#e8ecf8', fog: '#56608a', nuv: '#8a94c0' },
  campoA: { top: '#c89a50', hor: '#f6e2b0', hs: '#fff0d0', hg: '#8a7450', hi: 1.12, kc: '#ffe0a8', ki: 0.92, luz: '#fff0d8', fog: '#ecd6a8', nuv: '#fff4e0' },   // os anjos (silhuetas claras) sobem o brilho do quadro: a luz do campo baixa um pouco
  campoM: { top: '#c89a50', hor: '#f6e2b0', hs: '#fff0d0', hg: '#9a8460', hi: 1.75, kc: '#ffe0a8', ki: 1.45, luz: '#fff0d8', fog: '#ecd6a8', nuv: '#fff4e0' },   // a macro da semente (terra escura: mais luz para casar o brilho com 14 e 16)
  monteM: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.35, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff' },
  casaW: { top: '#2a2040', hor: '#4a3a60', hs: '#ffe0b8', hg: '#5a3a2a', hi: 2.6, kc: '#ffc890', ki: 1.8, luz: '#fff0e0', fog: '#3a2a20', nuv: '#5a4a60' },
  casaC: { top: '#2a2040', hor: '#4a3a60', hs: '#ffe0b8', hg: '#5a3a2a', hi: 1.85, kc: '#ffc890', ki: 1.3, luz: '#fff0e0', fog: '#3a2a20', nuv: '#5a4a60' },
});
// [101 revisão 3 → 106] palavras-chave (regras 66/108/122/158/172/187): KEYS_I montada do JSON com TODAS as palavras de 2+ letras da fala (a última também); FALA_W = TODAS as
//   palavras [início, fim, letras] (W13 confere que nenhuma de 2+ letras ficou de fora). NUNCA pisca dentro de [início − 0,3; fim + 0,3] de uma chave, a ±0,3 s de uma AÇÃO,
//   nem nos primeiros 0,2 s de um plano
// [109] palavras-chave montadas do JSON (gerar_keys.py): KEYS_I = TODAS as palavras de 2+ letras; FALA_W = todas as palavras [início, fim, letras]
const KEYS_I = [[0.08,0.4],[0.48,0.56],[0.68,1.04],[1.12,1.36],[1.44,1.52],[1.6,1.84],[1.92,2.16],[2.2,2.24],[2.32,2.48],[2.52,2.88],[2.96,3.04],[3.08,3.36],[3.4,3.44],[3.52,3.64],[3.68,4.44],[4.64,4.72],[4.84,4.96],[5.0,5.12],[5.2,5.28],[5.44,5.68],[5.81,5.92],[5.96,6.0],[6.04,6.08],[6.19,6.4],[6.56,7.28],[7.36,7.52],[7.6,7.84],[7.92,8.0],[8.24,9.04],[9.08,9.16],[9.2,9.28],[9.36,9.52],[9.63,9.84],[10.0,10.32],[10.48,10.88],[11.04,11.2],[11.24,11.44],[11.68,12.16],[12.37,12.48],[12.56,12.64],[12.72,13.28],[13.52,13.6],[13.68,13.84],[13.92,14.56],[14.64,14.8],[14.88,15.04],[15.08,15.12],[15.2,15.92],[16.13,16.24],[16.36,16.64],[16.8,16.96],[17.0,17.12],[17.2,17.28],[17.32,17.6],[17.72,18.48],[18.52,18.64],[18.72,18.88],[19.04,19.44],[19.6,19.68],[19.76,20.08],[20.16,20.4],[20.48,21.2],[21.28,21.4],[21.44,21.52],[21.72,22.16],[22.27,22.32],[22.4,22.56],[22.68,23.2],[23.28,23.36],[23.48,23.6],[23.68,24.0],[24.08,24.16],[24.2,24.4],[24.48,25.36],[25.52,26.24],[26.32,26.48],[26.6,27.28],[27.31,27.44],[27.52,27.76],[27.8,27.84],[27.88,28.08],[28.16,28.64],[28.68,28.8],[28.85,29.12],[29.2,29.52],[29.56,29.6],[29.68,30.32],[30.44,31.2],[31.25,31.92],[31.96,32.08],[32.16,32.48],[32.56,32.72],[32.88,33.2],[33.36,33.6],[33.76,34.8],[34.88,34.96],[35.04,35.2],[35.36,35.84],[35.87,36.08],[36.12,36.24],[36.32,36.4],[36.44,37.04],[37.12,37.36],[37.44,37.6],[37.68,37.84],[37.92,38.2],[38.24,38.32],[38.48,38.96],[39.04,39.2],[39.28,39.36],[39.44,39.68],[39.8,39.84],[39.92,40.72],[40.8,40.96],[41.04,41.2],[41.28,41.76],[41.84,42.96],[43.16,43.44],[43.72,44.08],[44.16,44.28],[44.32,44.8],[44.88,45.0],[45.04,46.16],[46.48,46.72],[46.8,47.12],[47.4,47.52],[47.64,47.76],[47.84,48.0],[48.16,48.48],[48.68,48.88],[48.99,49.84],[50.0,50.16],[50.24,50.64],[50.72,51.04],[51.2,51.6],[51.76,52.08],[52.16,52.24],[52.32,52.96],[53.33,53.36],[53.44,54.24],[54.32,54.48],[54.6,54.72],[54.88,55.2],[55.36,55.52],[55.6,56.0],[56.12,56.8],[56.88,57.04],[57.12,57.52],[57.68,58.72],[58.88,58.96],[59.04,59.28],[59.4,59.76],[59.88,60.24],[60.32,60.48],[60.88,61.2],[61.28,61.4],[61.44,61.92],[61.96,62.0],[62.08,63.04]];
const FALA_W = [[0.08,0.4,5],[0.48,0.56,2],[0.68,1.04,8],[1.12,1.36,5],[1.44,1.52,2],[1.6,1.84,4],[1.92,2.16,6],[2.2,2.24,3],[2.32,2.48,4],[2.52,2.88,7],[2.96,3.04,2],[3.08,3.36,5],[3.4,3.44,2],[3.52,3.64,4],[3.68,4.44,7],[4.64,4.72,2],[4.84,4.96,3],[5.0,5.12,4],[5.2,5.28,2],[5.44,5.68,5],[5.72,5.76,1],[5.81,5.92,3],[5.96,6.0,3],[6.04,6.08,2],[6.19,6.4,5],[6.56,7.28,7],[7.36,7.52,3],[7.6,7.84,5],[7.92,8.0,2],[8.24,9.04,6],[9.08,9.16,2],[9.2,9.28,3],[9.36,9.52,2],[9.63,9.84,4],[9.88,9.92,1],[10.0,10.32,6],[10.48,10.88,8],[10.92,10.96,1],[11.04,11.2,3],[11.24,11.44,8],[11.52,11.6,1],[11.68,12.16,2],[12.24,12.32,1],[12.37,12.48,6],[12.56,12.64,3],[12.72,13.28,10],[13.36,13.44,1],[13.52,13.6,2],[13.68,13.84,6],[13.92,14.56,8],[14.64,14.8,3],[14.88,15.04,4],[15.08,15.12,3],[15.2,15.92,9],[16.0,16.08,1],[16.13,16.24,2],[16.36,16.64,6],[16.68,16.72,1],[16.8,16.96,5],[17.0,17.12,4],[17.2,17.28,2],[17.32,17.6,6],[17.72,18.48,3],[18.52,18.64,2],[18.72,18.88,3],[18.92,18.96,1],[19.04,19.44,5],[19.48,19.52,1],[19.6,19.68,2],[19.76,20.08,10],[20.16,20.4,6],[20.48,21.2,4],[21.28,21.4,4],[21.44,21.52,4],[21.56,21.6,1],[21.72,22.16,7],[22.2,22.24,1],[22.27,22.32,2],[22.4,22.56,2],[22.68,23.2,5],[23.28,23.36,5],[23.4,23.44,1],[23.48,23.6,4],[23.68,24.0,6],[24.08,24.16,3],[24.2,24.4,7],[24.48,25.36,6],[25.4,25.44,1],[25.52,26.24,5],[26.32,26.48,3],[26.6,27.28,5],[27.31,27.44,3],[27.52,27.76,7],[27.8,27.84,2],[27.88,28.08,6],[28.16,28.64,3],[28.68,28.8,2],[28.85,29.12,5],[29.2,29.52,6],[29.56,29.6,2],[29.68,30.32,5],[30.36,30.4,1],[30.44,31.2,4],[31.25,31.92,4],[31.96,32.08,2],[32.16,32.48,3],[32.56,32.72,5],[32.88,33.2,4],[33.24,33.28,1],[33.36,33.6,4],[33.76,34.8,6],[34.88,34.96,3],[35.04,35.2,2],[35.36,35.84,5],[35.87,36.08,4],[36.12,36.24,4],[36.32,36.4,3],[36.44,37.04,3],[37.12,37.36,3],[37.44,37.6,4],[37.68,37.84,5],[37.92,38.2,6],[38.24,38.32,2],[38.48,38.96,5],[39.04,39.2,4],[39.28,39.36,2],[39.44,39.68,4],[39.72,39.76,1],[39.8,39.84,2],[39.92,40.72,6],[40.8,40.96,4],[41.04,41.2,3],[41.28,41.76,3],[41.84,42.96,7],[43.16,43.44,5],[43.52,43.6,1],[43.72,44.08,7],[44.16,44.28,4],[44.32,44.8,10],[44.88,45.0,4],[45.04,46.16,12],[46.24,46.28,1],[46.32,46.4,1],[46.48,46.72,4],[46.8,47.12,5],[47.2,47.28,1],[47.4,47.52,3],[47.64,47.76,4],[47.84,48.0,5],[48.16,48.48,4],[48.56,48.64,1],[48.68,48.88,4],[48.99,49.84,10],[49.88,49.92,1],[50.0,50.16,5],[50.24,50.64,6],[50.72,51.04,4],[51.2,51.6,6],[51.76,52.08,6],[52.16,52.24,2],[52.32,52.96,5],[53.33,53.36,4],[53.44,54.24,5],[54.32,54.48,3],[54.6,54.72,3],[54.88,55.2,5],[55.36,55.52,3],[55.6,56.0,6],[56.12,56.8,7],[56.88,57.04,4],[57.12,57.52,8],[57.56,57.6,1],[57.68,58.72,8],[58.76,58.8,1],[58.88,58.96,4],[59.04,59.28,6],[59.4,59.76,8],[59.88,60.24,7],[60.32,60.48,2],[60.88,61.2,4],[61.28,61.4,4],[61.44,61.92,6],[61.96,62.0,2],[62.08,63.04,9]];
// [v110 rev2] gerado por montar.py a partir do _timestamps.json (não edite: mude LEMAS/SUJ_FRASE lá)
const VERBOS_AUTO = [[0.68, 1.04, 'tentando', 'jesus', null, null], [1.12, 1.36, 'ficar', 'jesus', null, null], [2.32, 2.48, 'fica', 'jesus', null, null], [2.52, 2.88, 'sabendo', 'jesus', null, null], [5.00, 5.12, 'pega', 'jesus', null, null], [5.81, 5.92, 'vai', 'jesus', null, null], [10.48, 10.88, 'descobre', 'galera', null, null], [11.04, 11.20, 'vai', 'galera', null, null], [11.24, 11.44, 'seguindo', 'galera', null, null], [12.72, 13.28, 'desembarca', 'jesus', null, null], [13.52, 13.60, 'vê', 'jesus', null, null], [14.88, 15.04, 'fica', 'jesus', null, null], [16.36, 16.64, 'começa', 'jesus', null, null], [16.80, 16.96, 'curar', 'jesus', null, null], [18.72, 18.88, 'cai', 'tarde', null, null], [20.16, 20.40, 'chegam', 'discípulos', null, null], [23.28, 23.36, 'manda', 'd1', null, null], [24.20, 24.40, 'comprar', 'd1', null, null], [27.52, 27.76, 'precisa', 'jesus', null, null], [27.80, 27.84, 'ir', 'jesus', null, null], [28.68, 28.80, 'dá', 'jesus', null, null], [29.68, 30.32, 'comer', 'jesus', null, null], [32.16, 32.48, 'tem', 'd4', null, null], [35.36, 35.84, 'manda', 'jesus', null, null], [35.87, 36.08, 'traz', 'jesus', null, null], [37.12, 37.36, 'faz', 'jesus', null, null], [37.92, 38.20, 'sentar', 'jesus', null, 'sentar'], [39.04, 39.20, 'pega', 'jesus', null, 'pegar'], [40.80, 40.96, 'olha', 'jesus', null, null], [41.84, 42.96, 'abençoa', 'jesus', null, null], [43.16, 43.44, 'parte', 'jesus', null, null], [43.72, 44.08, 'entrega', 'jesus', 'd4', null], [44.88, 45.00, 'irem', 'discípulos', null, null], [45.04, 46.16, 'distribuindo', 'discípulos', null, null], [48.16, 48.48, 'come', 'todo mundo', null, 'comer'], [48.68, 48.88, 'fica', 'todo mundo', null, null], [50.24, 50.64, 'juntam', 'discípulos', null, null], [56.12, 56.80, 'comendo', 'homens', null, 'comer'], [58.88, 58.96, 'fica', 'todos', null, null]];
// instantes de AÇÃO (vê, cura, endireita, não, vocês, os pães e os peixes, traz, senta, pega, abençoa, parte, entrega, dá, come, doze)
const KEYS = KEYS_I.map(x => x[0]), ACOES = [13.52, 16.8, 17.55, 27.31, 28.16, 28.85, 32.56, 33.36, 35.87, 37.6, 39.35, 41.84, 43.5, 43.95, 44.6, 48.16, 48.99, 50.72, 56.12];
const CORTES = [0, 4.56, 9.00, 12.20, 13.75, 14.60, 16.00, 18.50, 20.45, 23.25, 25.40, 28.64, 30.36, 34.84, 37.08, 39.00, 40.78, 43.10, 44.25, 45.08, 46.20, 48.52, 49.86, 53.28, 55.65, 56.84, 58.74, 60.84];
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
const DIR = { parte: 1 };   // [regra 104] o barco PARTE para a DIREITA (a cidade fica à esquerda); a galera anda para o mesmo lado

// ——— [084/085] AUDIT própria ———
let _tAnt = null, _grupo = null, _conta = [], _devora = null, _olhar = null, _precisaMoldura = false, _sonhoObjs = [], _origemDar = null;
let _aguas = [], _rioCorre = null, _rioAnt = null, _consolo = null;
const OMBRO_DES = [[222, 478], [378, 478]];   // [085 revisão 2 · regra 188] a QUINA do ombro desenhado (onde a manga nasce, logo abaixo do pescoço)
const cabecaBebe = k => poseCartao(k, 251 + ((_pose[k] || {}).obedeX || 0), 528 + ((_pose[k] || {}).obedeY || 0));
// o grupo de um lugar: LL[k] = [x, z, y]; quem ficaria fatiado em QUALQUER quadro do plano (7 amostras da câmera: regra 165) sai do plano inteiro
function grupo(LL, { base = {}, p = {}, luz, manter = false, posFn = null }) {
  const ks = Object.keys(LL), pf = posFn || ((k) => LL[k]), vis = visiveisPlano((k, tt) => pf(k, tt), ks, null, manter);
  for (const k of ks) { if (!vis.has(k)) continue; const q = pf(k, _t);
    pessoa(k, q[0], q[1], { e: 'serenoN', blink: B(_t, SEED[k] || 3), look: 0, ...SOLTO_O, ...base, ...(p[k] || {}) }, luz, q[2] || 0); }
  return vis; }
// o SACO de grão desenhado (pano cru, boca franzida e amarrada; uns grãos dourados na boca — nada de moeda)
function desenhaSacoGrao(g) { const c = () => { g.beginPath(); g.moveTo(82, 52); g.quadraticCurveTo(24, 96, 30, 170); g.quadraticCurveTo(34, 226, 110, 230); g.quadraticCurveTo(190, 228, 192, 168); g.quadraticCurveTo(198, 94, 138, 52); g.closePath(); };
  c(); g.fillStyle = '#c8a874'; g.fill(); g.save(); c(); g.clip(); g.fillStyle = '#b08e5c'; g.beginPath(); g.ellipse(170, 150, 40, 90, 0.1, 0, 7); g.fill();
  g.strokeStyle = 'rgba(120,88,40,.7)'; g.lineWidth = 5; for (const [a, b, cc, d] of [[60, 90, 90, 170], [150, 80, 130, 160], [80, 190, 140, 200]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + cc) / 2 + 12, (b + d) / 2, cc, d); g.stroke(); } g.restore();
  c(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.moveTo(84, 54); g.quadraticCurveTo(110, 20, 136, 54); g.closePath(); g.fillStyle = '#c8a874'; g.fill(); g.lineWidth = 7; g.stroke();
  g.strokeStyle = '#7a5428'; g.lineWidth = 9; g.beginPath(); g.moveTo(82, 56); g.lineTo(138, 56); g.stroke();
  for (const [x, y] of [[100, 30], [114, 26], [124, 34], [108, 40]]) { g.beginPath(); g.ellipse(x, y, 6, 4, 0.4, 0, 7); g.fillStyle = '#f0c040'; g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke(); } }
// a mão no queixo (José sente o rosto barbeado; o faraó pensa): o braço direito por cima do rosto (bracoFrente), cotovelo baixo (regra 3)
const QUEIXO = { ...SOLTO_O, ...ikRamo(1, 328, 418, 1), bracoFrente: 'd' };

const CANGA_T0 = 4.36, CANGA_Y0 = poseY => poseY;   // a canga começa a cair em 4,36 (as mãos se abrem em "libertou", 4,24)
const _R1 = {};
function ramoG(sd) { if (_R1[sd] === undefined) { const ba = bracoPos(SOLTO_O, sd), E = ba.cot, a1 = Math.atan2(E[0] - OMBRO[sd], E[1] - 455), f1 = -sd * Math.acos(clamp((535 - E[1]) / 120, -1, 1)); _R1[sd] = ramoDe({ ...SOLTO_O, ...angDe(sd, a1, f1) }, sd); } return _R1[sd]; }
const ikG = (sd, u, v) => ikRamo(sd, u, v, ramoG(sd));   // [081 · regra 48] TODA mão que segura usa o MESMO ramo do cotovelo do caminho do gesto(): nada de cotovelo virando
// ——— poses [081] ———
const ORA = { ...ikRamo(-1, 290, 505, -1), ...ikRamo(1, 310, 505, 1), ora: true };
const TU_D = { ...SOLTO_O, ...ikFora(1, 500, 575), concha: 'd' };   // [v82 rev] menos estendida: a mão a ≥ 5% da borda       // [regras 58/75] a mão direita estendida, palma PARA CIMA
const TU_E = { ...SOLTO_O, ...ikFora(-1, 55, 588), concha: 'e' };
const LIVRE = { ...ikG(-1, 100, 545), ...ikG(1, 500, 545), concha: true };   // [v82 rev] "livre": os braços se abrem à altura do peito, palmas para cima (cotovelos baixos)   // "livre": os dois braços abertos, palmas PARA CIMA, cotovelos abaixo do ombro
const NAO_J = { ...SOLTO_O, ...ikG(1, 362, 520), palmas: 'd' };   // [v82 rev · regra 3] "não": a PALMA à frente do peito (de lado, com o polegar, lia como "joinha")
const APONTA = { ...SOLTO_O, ...ikRamo(1, 560, 548, -1), dedo: true };   // antebraço quase horizontal: o dedo aponta PARA o homem (não para o chão)     // o escriba aponta (na lembrança)
const naoDe = k => { const P = gesto(NAO_J, k); return { ...SOLTO_O, armR: P.armR, bendR: P.bendR, ...(k > 0.5 ? { palmas: 'd' } : {}) }; };
// SOLTO → gesto de um braço pelo caminho por DENTRO (de 077: o cotovelo colado, a mão sobe rente ao corpo; regras 4/48/82)
function gesto(Bp, k) { k = clamp(k); const o = { ...SOLTO_O }, pb = _angPad(Bp);
  for (const sd of [-1, 1]) { const ba = bracoPos(SOLTO_O, sd), Bh = bracoPos(pb, sd).mao;
    if (Math.hypot(Bh[0] - ba.mao[0], Bh[1] - ba.mao[1]) < 2) continue;
    const E = ba.cot, a1 = Math.atan2(E[0] - OMBRO[sd], E[1] - 455), f0 = Math.atan2(ba.mao[0] - E[0], ba.mao[1] - E[1]), f1 = -sd * Math.acos(clamp((500 - E[1]) / 120, -1, 1));   /* [102 rev] arco mais ALTO (v 500) e mais curto: o punho não fica no cinto */
    const P1 = { ...SOLTO_O, ...angDe(sd, a1, f1) }, H1 = bracoPos(P1, sd).mao, r1 = ramoDe(P1, sd), q1 = 0.28;
    if (k < q1) Object.assign(o, angDe(sd, a1, lerp(f0, f1, sobeCubo(k / q1))));
    else { const q = sm((k - q1) / (1 - q1)), M = [Bh[0], Math.min(Bh[1], H1[1])], q2 = clamp(q / 0.8), q3 = clamp((q - 0.8) / 0.2);
      Object.assign(o, q < 0.8 ? ikRamo(sd, lerp(H1[0], M[0], q2), lerp(H1[1], M[1], q2), r1) : ikRamo(sd, lerp(M[0], Bh[0], q3), lerp(M[1], Bh[1], q3), r1)); } }
  if (k > 0.5) for (const f of ['concha', 'palmas', 'palmaLado', 'dedo']) if (Bp[f]) o[f] = Bp[f];
  return o; }
// mistura só UM braço (sd) de A para B, o outro fica como em A
const umBraco = (A, Bp, sd) => { const n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], o = { ...A, [n[0]]: Bp[n[0]], [n[1]]: Bp[n[1]] }; for (const f of ['concha', 'palmas', 'palmaLado', 'dedo']) { if (Bp[f]) o[f] = Bp[f]; } return o; };
// a mão de k (lado sd) no ponto Wp do mundo, com o ramo do cotovelo para FORA e para baixo (ikFora); dv = deslocamento no cartão
const maoNo = (k, sd, Wp, dv = 0) => { const po = _pose[k] || {}, [u, v] = po.lean ? noDesenho(k, Wp, 0, po.lean) : uvVis(k, Wp); return ikG(sd, u, v + dv); };   // [v82 rev] com o lean do cartão (pivô no pé)
// [081] coloca o adereço de modo que o pixel (px, py) do desenho caia no ponto Wp do mundo
function ancora(A, px, py, Wp, luzc, estado = '') { const R0 = V3(1, 0, 0).applyQuaternion(cam.quaternion), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  const C = Wp.clone().addScaledVector(R0, -(px - A.wpx / 2) * A.pxm).addScaledVector(U0, -(A.hpx / 2 - py) * A.pxm); return poeAdereco(A, C, luzc, estado); }
// a mão (lado sd) de k, no mundo, a partir dos ângulos já desenhados
const maoW = (k, sd) => { const [u, v] = bracoPos(_pose[k].arms, sd).mao; return poseCartao(k, u, v); };
// registra quem segura o quê (AUDIT: mão a ≤ 2,5% da largura do ponto de pega; cor do objeto × roupa ≥ 40 de luminância)
const segura = (nome, dono, sd, P, cor) => _segura.push({ nome, dono, sd, P: P.clone(), cor });
// o CESTO no peito de k (as duas mãos nas laterais): devolve os braços; C = centro do desenho
function cestoNoPeito(k, A, C, luzc) { poeAdereco(A, C, luzc, 'c'); const a = ptAdereco(A, ...CESTO_PEGA[0]), b = ptAdereco(A, ...CESTO_PEGA[1]);
  return { arms: { ...SOLTO_O, ...maoNo(k, -1, a), ...maoNo(k, 1, b) }, pegas: [a, b] }; }
const centroCesto = (k, v = 505, du = 0, d = 0.12) => frente(poseCartao(k, 300 + du, v), d);
// a CANGA nos ombros de k: viga ATRÁS do cartão (0,10 m), na linha dos ombros (v 478, abaixo do queixo: regra 132); as mãos À FRENTE da viga, entre os pinos
function cangaNosOmbros(k) { const C = frente(poseCartao(k, 300, 540), 0.12); CANGA.visible = true; CANGA.position.copy(C); CANGA.rotation.set(0, 0, 0); CANGA.rotation.y = yawDe(CANGA); CANGA.updateMatrixWorld();
  // [v82 rev 2 · regras 62/70/132] a canga CARREGADA de fato À FRENTE do corpo (como o cesto): a viga 0,12 m na frente do cartão, cobrindo o tronco na altura do peito;
  //   as duas mãos POUSADAS em cima da madeira (± 0,125 m), cotovelos baixos; nada nos ombros, nada junto da cabeça
  const Rr = camR(), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion); _canga = { dono: k, C: C.clone() };
  return { ...SOLTO_O, ...maoNo(k, -1, C.clone().addScaledVector(Rr, -0.125).addScaledVector(U0, 0.065)), ...maoNo(k, 1, C.clone().addScaledVector(Rr, 0.125).addScaledVector(U0, 0.065)) }; }
function cangaNoChao() { CANGA.visible = true; CANGA.position.copy(CANGA_CHAO); CANGA.rotation.set(0, 0, 0); CANGA.updateMatrixWorld(); }
// a coluna de luz que ANDA junto de quem anda no Espírito (atrás do cartão; off = deslocamento para a frente, no sentido da caminhada)
function colunaJunto(x, z, o, off = 0.1) { CIL_A.G.position.set(x + off, 4.5, z - 0.55); POCA_A.position.set(x + off, 0.045, z - 0.12); POCA_A.scale.set(0.7, 0.55, 1); luzSobre(CIL_A, POCA_A, o); }

// ═════════ [087] posições, poses, o INSERT desenhado, as estrelas e a AUDIT própria ═════════
// MONTE: Jesus à esquerda; os discípulos em DUPLAS (o 2º de cada par meio passo à ESQUERDA e atrás: lado a lado, sem se tapar) e as fileiras de trás nos vãos
const JM = [-1.5, 1.0];
const LDM = { d2: [-0.3, 0.8], d1: [0.45, 0.8], d4: [1.2, 0.8], d3: [1.95, 0.8], d10: [2.7, 0.8], d8: [3.075, -0.5], d9: [0.075, -0.5], d6: [0.825, -0.5], d5: [1.575, -0.5], d7: [2.325, -0.5] };
// [087 revisão · regras 105/117/185/189] os PLANOS ABERTOS do monte: a fileira da frente com 1 m entre as pessoas e a de trás 2,1 m atrás, exatamente nos vãos; com a câmera a ~3,6 m de altura o rosto de trás aparece ACIMA dos ombros da frente e as mãos de trás ficam abaixo das cabeças da frente
const LW = { d2: [-0.2, 0.8], d1: [0.8, 0.8], d4: [1.85, 0.8], d3: [2.9, 0.8], d10: [3.95, 0.8], d9: [0.23, -1.3], d6: [1.398, -1.3], d5: [2.595, -1.3], d8: [3.792, -1.3], d7: [4.989, -1.3] };   // (a de trás corrigida pela perspectiva da câmera central em x ≈ 0,8)
// ALDEIA: o anfitrião e a esposa diante da porta; o vizinho rico diante da casa dele; a pracinha (lugares FIXOS: regras 26/105/156)
// poses (as que se estendem para o lado usam o cotovelo BAIXO, junto do corpo, e chegam por reta(): nunca braço em T nem mão no quadril — regras 4/82/176)
const ikBaixo = (sd, u, v) => { const r = [1, -1].map(q => ikRamo(sd, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO_O, ...x }, sd).cot[1]); return c[0] >= c[1] ? r[0] : r[1]; };
const TU_R = { ...SOLTO_O, ...ikFora(1, 615, 525), concha: 'd' };   // o braço direito ESTICADO para o lado, palma para cima (só em plano aberto)
const FALA_J = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };   // falando num close: a palma para cima, perto do corpo
const TU_B = { ...SOLTO_O, ...ikBaixo(1, 560, 545), concha: 'd' };   // [regras 58/75] "tu/vai": a mão direita estendida, palma PARA CIMA
const TU_EB = { ...SOLTO_O, ...ikBaixo(-1, 40, 545), concha: 'e' };
const ABRE_A = { ...ikBaixo(-1, 100, 545), ...ikBaixo(1, 500, 545), concha: true };   // braços ABERTOS, palmas para cima, à altura do peito (regras 4/77/85/133)
const abre = k => ({ ...angMix(SOLTO_O, ABRE_A, k), ...(k > 0.5 ? { concha: true } : {}) });
const BENGALA = { ...SOLTO_O, ...ikFora(-1, 95, 640) };   // d2: a mão esquerda no CAJADO, longe do rosto (regra 132)
const cajado = (P = {}) => ({ ...P, armL: BENGALA.armL, bendL: BENGALA.bendL, cajado: true });   // o cajado sempre na esquerda de d2 (identidade da dupla)
const APONTA_CEU = { ...SOLTO_O, ...ikFora(1, 545, 300), dedo: true };   // [regras 173/183] apontar o céu: o braço na diagonal, para fora, longe da cabeça
const CHAMA = t => ({ ...SOLTO_O, ...ikRamo(-1, 150 + 50 * Math.max(0, Math.sin(t * 7)), 548, 1), concha: 'e' });   // o vizinho CHAMA: a palma para cima balançando para si (ramo do cotovelo FIXO: regra 48)
const ACENA = t => ({ ...SOLTO_O, ...ikRamo(-1, 112 - 22 * Math.sin(t * 9), 350, 1) });   // quem cumprimenta na estrada: a mão ESQUERDA (do lado da dupla) aberta ao lado da cabeça, balançando (é um "oi")
const vai = (P, k) => reta(SOLTO_O, P, k);
// correr com os braços dobrados junto do corpo (as mãos nunca passam do meio nem ficam no quadril com o cotovelo aberto)
const correJ = (t, f = 9, ph = 0) => { const s = Math.sin(t * f + ph); return { armL: 0.25 + 0.45 * s, bendL: -1.2, armR: 0.25 - 0.45 * s, bendR: -1.2, walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.02, lean: -10 }; };
// a dupla (d2 à esquerda e atrás de d1)
const PAR = [-0.72, -0.45];
const parPos = (x, z) => ({ d1: [x, z], d2: [x + PAR[0], z + PAR[1]] });
// as ESTRELAS (o "nome escrito no céu", sem letra nenhuma): pontos de luz que se acendem um a um no céu do crepúsculo
const ESTRELAS = Array.from({ length: 7 }, (_, i) => { const m = add(scene, new THREE.Mesh(esfera(0.42, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff6d8', fog: false })), MX - 21 + i * 7 + (rnd(i * 3) - 0.5) * 3, 25 + rnd(i * 5) * 10, -88, 0); m.visible = false; return m; });
let _estrelas = [];
function estrelas(t, t0, dt = 0.12, n = ESTRELAS.length) { NUVENS.forEach(g => g.visible = false);   // [087 revisão 2] no céu da noite, nenhuma nuvem na frente das estrelas
  ESTRELAS.forEach((m, i) => { const k = ease(t, t0 + i * dt, t0 + i * dt + 0.35); if (i >= n || k <= 0.01) return; { const q = proj(m.position.x, m.position.y, m.position.z), mx = 2.6 / cam.position.distanceTo(m.position) / Math.tan(cam.fov * Math.PI / 360); if (q[2] >= 1 || Math.abs(q[0]) > 0.94 - mx * H / W || Math.abs(q[1]) > 0.94 - mx) return; } m.visible = true; m.scale.setScalar(k * (1 + 0.06 * Math.sin(t * 3 + i)));
  glowT('b', m.position.x, m.position.y, m.position.z, 4.2 * k, 0.75 * k); _estrelas.push(m); }); }
// o PÃOZINHO redondo (adereço desenhado, 0,24 m): o que o anfitrião DÁ
const PAOZ = mkAdereco(150, 104, g => { _ell(g, 75, 56, 66, 42, '#d89a4a'); g.fillStyle = 'rgba(255,240,200,.55)'; g.beginPath(); g.ellipse(58, 40, 22, 9, -0.2, 0, 7); g.fill();
  g.strokeStyle = '#a8642a'; g.lineWidth = 5; for (const x of [52, 78, 102]) { g.beginPath(); g.moveTo(x - 8, 36); g.lineTo(x + 6, 50); g.stroke(); } }, 0.0016);
// a mão de k (lado sd) no ponto Wp do mundo, com o cotovelo BAIXO
// [regra 3 · 183] o "não": a PALMA à frente do PEITO, abaixo da barba (a 081 a punha em v 520, junto da barba: lia como "oi")
// [087 revisão · regras 3/176/183] POSE-BASE do "não": a palma à frente do peito (v ≈ 505), o cotovelo BAIXO e junto do corpo, a palma levemente inclinada (dedos para fora e para baixo)
// [087 revisão 2] a mão BAIXA (v 582, as pontas dos dedos ~70 px abaixo da barba), cotovelo junto do corpo; a palma ABRE em rampa (os dedos crescem), nunca por limiar; nada de giro (regra 191)
const NAO_P = { ...SOLTO_O, ...ikRamo(1, 395, 500, -1) };   // [102 rev] o 'não' à frente do PEITO (v 500), o cotovelo BAIXO e para dentro (regras 3/183/197)   // [102 rev] o 'não' à frente do PEITO (v 505), cotovelo baixo (a 582 lia como mão na barriga)
const naoP = k => { const P = reta(SOLTO_O, NAO_P, k), K = sm((k - 0.55) / 0.45); return { ...SOLTO_O, armR: P.armR, bendR: P.bendR, ...(K > 0 ? { palmas: 'd', palmasK: K } : {}) }; };
const maoNoB = (k, sd, Wp) => { const [u, v] = uvVis(k, Wp); return ikBaixo(sd, u, v); };   // ramo FIXO do cotovelo baixo (regra 48)

// a carta (de 076/086/091): ab 0 = enrolada no meio do peito; 1 = aberta para ler
const cartaPose = (ab, v = 500, du = 0) => { const w = lerp(18, 64, ab); return { ...ikRamo(-1, 300 - w + du, v, -1), ...ikRamo(1, 300 + w + du, v, 1) }; };
// a coluna de luz (Deus só como LUZ) ATRÁS de quem a recebe, centrada nele (regras 80/98), larga (regra 128), com a poça nos pés
function colunaSobre(k, o) { const P = cards[k].m.position, b = atras(V3(P.x, 0, P.z), 0.45); CIL_H.G.position.set(b.x, 4.5, b.z); POCA_H.position.set(P.x, 0.045, P.z + 0.1); luzSobre(CIL_H, POCA_H, o); _perdao = { C: CIL_H, quem: k, outro: null }; }
// o CONTRALUZ (closes): peças alongadas do pool 'p' ATRÁS dos ombros (regra 128)
function contraluz(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 640), 0.35), s = cards[k].m.scale.x; glowT('p', P.x, P.y, P.z, 1.9 * s, 0.32 * o, 3.0 * s); glowT('p', P.x, P.y - 0.2, P.z, 2.6 * s, 0.18 * o, 3.4 * s); }
// as ESTRELAS (087/091) presas ao céu da câmera
const ESTR_NDC = [[-0.72, 0.86], [0.66, 0.78], [-0.42, 0.52], [0.78, 0.34], [-0.8, 0.22], [0.12, 0.9], [0.5, 0.58]];
function estrelasEm(t, t0, dt = 0.14, ndc = ESTR_NDC, n = ESTRELAS.length) { NUVENS.forEach(g => g.visible = false);
  ESTRELAS.forEach((m, i) => { const k = ease(t, t0 + i * dt, t0 + i * dt + 0.35); if (i >= n || i >= ndc.length || k <= 0.01) return;
    const d = V3(ndc[i][0], ndc[i][1], 0.5).unproject(cam).sub(cam.position).normalize(); m.position.copy(cam.position).addScaledVector(d, 90); m.visible = true; m.scale.setScalar(k * (1 + 0.06 * Math.sin(t * 3 + i)) * 0.75);
    glowT('b', m.position.x, m.position.y, m.position.z, 3.4 * k, 0.7 * k); _estrelas.push(m); }); }
// [regras 4/82/183 · de 090] MÃO NO PEITO ALTA e DEITADA: o punho em v 470 (cinto 610, queixo 430: 0,78 da distância), o cotovelo baixo e para dentro; entra pelo gesto() (por DENTRO)
const PEITO_A = { ...SOLTO_O, ...ikBaixo(-1, 285, 470) };
const peitoA = k => gesto(PEITO_A, k);
// o CESTO carregado (toon2 p.cesto, já aprovado): as duas mãos à frente do PEITO (v 520), cada uma do seu lado (regras 85/133), cotovelos junto do corpo
const CESTO_P = { ...ikRamo(-1, 236, 540, -1), ...ikRamo(1, 364, 540, 1), cesto: 'pao' };
const CESTO_ALTO = { ...ikRamo(-1, 236, 515, -1), ...ikRamo(1, 364, 515, 1), cesto: 'pao' };
// a LAMPARINA em cima do cesto (o pão de cima fica em v ≈ mãos − 80): a base na beirada direita do cesto, à frente do cartão
const lampaNoCesto = (k, vMaos) => frente(poseCartao(k, 372, vMaos - 40), 0.1);
// ——— [109 · regras 15/23/33/67/99/111/160] AMBIENTES com a luminância casada nos cortes: o DIA na beira do lago (céu azul → azul-claro) e o ENTARDECER (o MESMO azul,
//     um pouco mais fundo, e a luz baixa e QUENTE: grama dourada, nuvens pêssego, a água com reflexo creme — nunca azul → laranja no céu, que passa pelo cinza: regras 23/67).
//     agua/aguaE = a cor da água naquele tempo (regra 160: a mesma em todos os planos do mesmo tempo) ———
Object.assign(AMB, {
  lago: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.55, kc: '#fff0d4', ki: 1.35, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff', agua: '#4f86c4', aguaE: '#1e4a7c' },
  lagoC: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.75, kc: '#fff0d4', ki: 1.5, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff', agua: '#4f86c4', aguaE: '#1e4a7c' },
  tarde: { top: '#4570c4', hor: '#c2d6f0', hs: '#ffe2bc', hg: '#6a7048', hi: 1.5, kc: '#ffd8a8', ki: 1.32, luz: '#fbe8d0', fog: '#e0d6cc', nuv: '#ffd8b8', agua: '#4a86d8', aguaE: '#2a5aa0' },
  tardeC: { top: '#4570c4', hor: '#c2d6f0', hs: '#ffe2bc', hg: '#6a7048', hi: 1.7, kc: '#ffd8a8', ki: 1.47, luz: '#fbe8d0', fog: '#e0d6cc', nuv: '#ffd8b8', agua: '#4a86d8', aguaE: '#2a5aa0' },
});
// quem a frase cita entra no _foco (regras 6/52)
const CITA = [
  [0.08, 0.40, ['jesus']],    // "jesus tá tentando ficar na dele"
  [25.52, 26.24, ['jesus']],  // "e jesus, bem calmo"
];
let _fogo = false, _passaros = [], _inimigo = false, _nao = null, _maoGesto = null, _sai = null, _mult = null;
let _jcAnt = null, _visAnt = null, _entra = null, _suor = null, _alq = null, _lampa = null, _brilhoPeito = [], _maoPeito = null, _cesto = null, _acende = [];
// ═════════ [109] posições, poses e efeitos próprios ═════════
// o CAMPO (x = 0): Jesus de costas para o lago (a 2,6 m da água), os quatro discípulos atrás dele, perto da praia; a multidão em DOIS blocos (esquerda e direita), com um
//   corredor no meio, em fileiras que descem para a câmera (a câmera alta separa as cabeças na tela). Lugares FIXOS em todos os planos do campo (regras 26/105/113/156)
const J = [0, -3.4];
const LD = { d1: [-1.3, -4.7], d2: [-2.5, -5.4], d3: [-0.1, -5.7], d4: [1.6, -4.9] };
// a multidão em QUATRO fileiras de três, desencontradas (1,2 m de lado, 1,6 m de fundo): a câmera alta põe cada fileira mais ALTA na tela e as mãos de quem está atrás
//   nunca caem na cabeça de quem está na frente (regras 188/193/195)
// [v110 rev · regras 117/184] um CORREDOR no meio (|x| < 0,3): ninguém fica na linha entre a câmera e Jesus; três fileiras de quatro, 0,9 m de lado
const LF = { f1: [-1.65, -1.9], f2: [-0.75, -1.9], f7: [0.75, -1.9], f9: [1.65, -1.9],
  f3: [-1.95, -0.5], f4: [-1.05, -0.5], fa: [1.05, -0.5], f6: [1.95, -0.5],   // (a fileira do meio DESENCONTRADA: ninguém exatamente atrás de ninguém)
  fb: [-1.65, 0.9], fc: [-0.75, 0.9], f5: [0.75, 0.9], f8: [1.65, 0.9],
  // [v110 rev2] mais duas fileiras (a 4ª desencontrada da 3ª) e um grupo de cada lado: a multidão de verdade
  g1: [-3.0, 2.3], g2: [-2.1, 2.3], g3: [-1.2, 2.3], g4: [1.2, 2.3], g5: [2.1, 2.3], g6: [3.0, 2.3],   // (a 4ª fileira ENTRE as cabeças da 3ª)
  g7: [-2.85, 3.7], g8: [-1.8, 3.7], g9: [-0.75, 3.7], ga: [0.75, 3.7], gb: [1.8, 3.7], gc: [2.85, 3.7] };
const DOE = [-2.1, -2.9], DOE_S = [-0.85, -2.85];   // (de pé, na cura · sentado, a partir do 14)   // o doente, à frente e à esquerda de Jesus (depois de curado, senta ali mesmo)
const ESC0 = { f5: 0.72, fb: 0.72, g3: 0.72, g9: 0.72 };   // as quatro crianças
const SEED = { jesus: 3, d1: 5, d2: 7, d3: 11, d4: 13, doente: 17, f1: 19, f2: 23, f3: 29, f4: 31, f5: 37, f6: 41, f7: 43, f8: 47, f9: 53, fa: 59, fb: 61, fc: 67, g1: 71, g2: 73, g3: 79, g4: 83, g5: 89, g6: 97, g7: 101, g8: 103, g9: 107, ga: 109, gb: 113, gc: 127 };
// quem olha para Jesus: o lado na tela (−1 olha para a esquerda); quem senta fica em TRÊS-QUARTOS virado para ele (regra 196 + pedido)
const LADO = k => (LF[k] || DOE)[0] < 0 ? 1 : -1;
// poses (de 106/102/087, já aprovadas)
const FALA_P = { ...SOLTO_O, ...ikBaixo(1, 425, 565), concha: 'd' };   // falar com a palma para cima, a mão perto do corpo (regra 75)
const FALA_PE = { ...SOLTO_O, ...ikBaixo(-1, 175, 565), concha: 'e' };
const TU_J = { ...SOLTO_O, ...ikBaixo(1, 495, 552), concha: 'd' };     // "vocês"/"cura": a palma PARA CIMA estendida (regras 58/75)
const TU_JE = { ...SOLTO_O, ...ikBaixo(-1, 105, 552), concha: 'e' };
const NAO_J2 = { ...SOLTO_O, ...ikRamo(1, 395, 578, -1) };             // o 'não' à frente do peito, abaixo da barba (regras 3/183/199)
const CHAMA_D = t => ({ ...SOLTO_O, ...ikRamo(1, 450 - 40 * Math.max(0, Math.sin(t * 7)), 548, -1), concha: 'd' });   // "traz aqui": a palma para cima chamando para si
const ABRE_S = { ...ikBaixo(-1, 140, 545), ...ikBaixo(1, 460, 545), concha: true };   // os braços abertos, palmas para cima, à altura do peito
const ABRE_B = { ...ikFora(-1, 150, 600), ...ikFora(1, 450, 600), concha: true };   // os braços abertos BAIXOS (planos abertos: as mãos longe da barba, regra 199)
const VAI_D = { ...SOLTO_O, ...ikBaixo(1, 520, 560), concha: 'd' };   // "manda embora": a palma para cima estendida para o lado (longe da cabeça: regra 183)
const ESP = { ...ikRamo(-1, 122, 500, 1), ...ikRamo(1, 478, 500, -1), concha: true };
const esp = k => ({ ...angMix(SOLTO_O, ESP, k), ...(k > 0.5 ? { concha: true } : {}) });
const ESP_M = { ...ikRamo(-1, 150, 500, 1), ...ikRamo(1, 450, 500, -1), concha: true };
const espM = k => ({ ...angMix(SOLTO_O, ESP_M, k), ...(k > 0.5 ? { concha: true } : {}) });
// [v110 rev · regras 2/53/191/196] SENTADO NA RELVA = sobre os calcanhares (o recurso de AJOELHAR já aprovado no 110: 0,5 s de descida, as SOLAS à mostra do lado de trás),
//   o rosto em 3/4 para Jesus; nada de traço novo nem de transição com joelhos soltos
const senta = (k, a) => ({ ajoelhado: a, solas: LADO(k) > 0 ? 'e' : 'd', look: 0.55 * LADO(k), cabeca: 5 * LADO(k) });
// COMER: o pedaço na mão direita, BAIXO (no colo, v 600: longe da barba em qualquer plano, regras 199/V8), e sobe um pouco a cada mordida (v 560) com um aceno de cabeça
// [v110 rev · como no 107] COMER = o pão (desenhado na mão: paoMao) vai à BOCA pelo caminho de ângulos e aparece MORDIDO depois; sem migalhas (regras 107/12)
const BOCA_UV = [300, 375];
const PAO_D = { ...SOLTO_O, ...ikRamo(1, 470, 548, -1) };            // o pão na mão direita, ao lado (cotovelo baixo e para dentro: W12)
const BOCA_PAO = { ...SOLTO_O, ...ikRamo(1, 300, 404, 1) };          // o pão (desenhado 22 px acima da mão) COBRINDO a boca desenhada
const BOCA_ESPERA = { ...SOLTO_O, ...ikRamo(1, 300, 520, 1) };       // abaixo do queixo, longe da barba
const angCaminho = (A, B, k) => { k = clamp(k); if (k <= 0) return { ...A }; if (k >= 1) return { ...B }; const o = { ...A }, pa = _angPad(A), pb = _angPad(B), kk = sm(k), dw = x => Math.atan2(Math.sin(x), Math.cos(x));
  for (const sd of [-1, 1]) { const a = bracoPos(pa, sd), b = bracoPos(pb, sd); if (Math.hypot(a.mao[0] - b.mao[0], a.mao[1] - b.mao[1]) < 1 && Math.hypot(a.cot[0] - b.cot[0], a.cot[1] - b.cot[1]) < 1) continue;
    const ang = q => [Math.atan2(q.cot[0] - OMBRO[sd], q.cot[1] - 455), Math.atan2(q.mao[0] - q.cot[0], q.mao[1] - q.cot[1])], [a1A, fA] = ang(a), [a1B, fB] = ang(b);
    Object.assign(o, angDe(sd, a1A + dw(a1B - a1A) * kk, fA + dw(fB - fA) * kk)); }
  for (const f of ['concha', 'palmas']) if (kk > 0.5) { if (B[f]) o[f] = B[f]; else delete o[f]; }
  return o; };
const bocaCaminho2 = (A, B, k1, k2) => k2 > 0 ? { ...reta(BOCA_ESPERA, B, k2), ...(B.concha ? { concha: B.concha } : {}) } : angCaminho(A, BOCA_ESPERA, k1);
// uma MORDIDA na palavra w (o pão chega à boca 0,17 s antes, fica até w + 0,34; depois aparece mordido); fora da mordida o pão fica ao lado (PAO_D)
const morde = (t, w) => { const kb = ease(t, w - 0.41, w - 0.17), kb2 = lin(t, w - 0.165, 2 / 30), kd2 = lin(t, w + 0.34, 2 / 30), kd = ease(t, w + 0.41, w + 0.69), ida = t < w + 0.34,
  k2 = ida ? kb2 : 1 - kd2; return { ...bocaCaminho2(PAO_D, BOCA_PAO, ida ? kb : 1 - kd, k2), queixo: 0.3 * k2, paoMao: 'd', paoMordido: t >= w, segura: true, ...(kb > 0.3 && kd < 0.7 ? { bracoFrente: 'd' } : {}) }; };
const comPao = (mord = false) => ({ ...PAO_D, paoMao: 'd', paoMordido: mord, segura: true });
const fJ = (t, a, b) => fala(t, a, b, 'falaAlegre', 'alegre');   // [v110 rev] Jesus fala SERENO e acolhedor (o 'calmo', pálpebra caída e sobrancelha erguida, lia como deboche)
// André ao lado de Jesus (depois de trazer o cesto) e o canto dos DOZE CESTOS (ao lado do campo, à direita)
const D4P = [J[0] + 0.95, J[1] + 0.1];
// [v110 rev2 · 3 · regra 167] SEM pedra à frente de Jesus (lia como púlpito/lápide): o cesto fica no PEITO (regra 133) ou no chão, aos pés dele
// [v110 rev2 · 0] os VERBOS vêm do _timestamps.json (montar.py: lista de LEMAS + quem é o SUJEITO de cada frase; cópula ser/estar fica de fora) → VERBOS_AUTO
//   [a, b, palavra, sujeito, destino]; o SUJEITO é uma chave de SUJ: o _foco grande tem de conter alguém dele
const VERBOS = VERBOS_AUTO;
const SUJ = { jesus: ['jesus'], d1: ['d1'], d4: ['d4'], galera: FIGS, 'discípulos': DISC, 'todo mundo': [...FIGS, 'doente'], homens: HOMENS, todos: ['jesus', ...DISC, 'doente', ...FIGS] };
const GX = 4.6, GZ = -3.3;
function cestosChao(n, luz) { for (let i = 0; i < n; i++) { const r = Math.floor(i / 3), c = i % 3; ancora(CESTOS12[i], 150, 195, V3(GX - 0.69 + c * 0.63 + (r % 2) * 0.12, 0.02, GZ + 1.1 - r * 0.55), luz, 'c'); } }
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
// palavras de GRUPO (regras 113/173): no intervalo da palavra o plano precisa de um _grupo declarado
const GRUPO_PAL = [[10.00, 10.32, 'galera'], [13.92, 14.56, 'multidão'], [19.76, 20.08, 'discípulos'], [23.48, 23.60, 'povo'], [37.44, 37.84, 'todo mundo'], [44.32, 44.80, 'discípulos'],
  [47.64, 48.00, 'todo mundo'], [55.60, 56.00, 'homens'], [57.12, 58.72, 'mulheres e crianças']];
let _come = [], _faisca = false, _ajAnt = null, _acao = [], _vistosClose = null;
let _luzJ = null, _sentados = [], _comem = [], _cura = null, _contaPal = null, _preocupa = false, _peixes = [];
// [106 · regras 13/28/80/103/194] a COLUNA da bênção: a CIL_H, mais estreita (ainda mais larga que os ombros) e 0,6 m ATRÁS de Jesus, com a poça nos pés; posta DEPOIS do P_ (regra 198)
function colunaJ(k, o) { const P = cards[k].m.position, b = atras(V3(P.x, 0, P.z), 0.6); CIL_H.G.scale.set(0.65, 1, 0.65); CIL_H.G.position.set(b.x, 4.5, b.z); POCA_H.position.set(P.x, 0.045, P.z + 0.1); POCA_H.scale.set(0.9, 0.6, 1); luzSobre(CIL_H, POCA_H, o); _perdao = { C: CIL_H, quem: k, outro: null }; }
// [109 · pedido "luz suave", regras 13/28/194] a LUZ DA CURA: um brilho quente, ALONGADO (nunca disco) e ATRÁS do cartão de quem é curado (sai pelas bordas do corpo; o rosto não muda de cor)
function luzCura(k, o) { if (o <= 0.001 || !cards[k].m.visible) return; const sc = cards[k].m.scale.x;
  for (const [v, s, sy, oo] of [[560, 1.1, 2.0, 0.55], [700, 1.3, 1.6, 0.35]]) { const P = atras(poseCartao(k, 300, v), 0.18), m = glowT('q', P.x, P.y, P.z, s * sc, oo * o, sy * sc); if (m) m.userData.dono = k; } }
// ——— [109] o cesto dos cinco pães e dois peixes: os 7 itens presos ao desenho do cesto (cada um é um adereço: a CONTA na tela); hop(tipo, i) = pulinho na palavra do número ———
// [v110 rev · regra 138] os dois pães de TRÁS e os peixes ficam ATRÁS do cesto (a borda cobre a parte de baixo: nada flutua); os três da frente, na frente da borda;
//   sem = o índice do pão que saiu do cesto (Jesus o tem na mão: a conta fecha em 5)
function cestoItens(luzc, hop = () => 0, sem = -1) { const f = V3(0, 0, 1).applyQuaternion(cam.quaternion);
  PAES5.forEach((A, i) => { if (i === sem) return; const [px, py] = LUGAR5[i], P = ptAdereco(CESTO5, px, py - hop('p', i)).addScaledVector(f, py < 20 ? -0.006 : 0.012); poeAdereco(A, P, luzc); });
  PEIXES2.forEach((A, i) => { const [px, py] = LUGAR2[i], P = ptAdereco(CESTO5, px, py - hop('f', i)).addScaledVector(f, -0.005); poeAdereco(A, P, luzc); }); }
// o centro do cesto à frente do peito de k, corrigido pela projeção: as pegas caem em v ≈ alvo no DESENHO (a câmera alta empurra o ponto da frente para baixo)
function cestoC(k, v = 552, d = 0.06) { let C = centroCesto(k, v, 0, d); const [, v1] = uvVis(k, C); return centroCesto(k, v - (v1 - v) - 10, 0, d); }
// [109 · regras 16/133] as MÃOS ficam em pontos FIXOS do desenho e o cesto é posto ENTRE elas (as pegas nas mãos)
const MAO_CESTO = [[230, 515], [370, 515]];   // [v110] as mãos na BORDA da frente, no peito (v ≤ 520): os cotovelos ficam ABAIXO do ombro (nada de braço em T)
const MAO_BAIXO = [[228, 688], [372, 688]];   // [v110] o cesto BAIXO, à frente das coxas, os braços quase retos e os cotovelos colados (regra 133)
const mixMC = (A, B, k) => A.map((p, i) => [lerp(p[0], B[i][0], k), lerp(p[1], B[i][1], k)]);
function cestoAt(k, A = CESTO5, pega = CESTO5_PEGA, MC = MAO_CESTO) { const Pa = poseCartao(k, ...MC[0]), Pb = poseCartao(k, ...MC[1]), up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  return frente(Pa.clone().lerp(Pb, 0.5), 0.016).addScaledVector(up, (pega[0][1] - A.hpx / 2) * A.pxm); }   // [v110 rev] 3,5 cm à frente do cartão: os itens de TRÁS cabem entre o cartão e o cesto
function cesto5Em(k, C, luzc, hop, MC = MAO_CESTO, sem = -1) { poeAdereco(CESTO5, cestoAt(k, CESTO5, CESTO5_PEGA, MC), luzc, 'c'); cestoItens(luzc, hop, sem); const a = poseCartao(k, ...MC[0]), b = poseCartao(k, ...MC[1]);
  segura('cesto', k, -1, a, '#d8a860'); segura('cesto', k, 1, b, '#d8a860'); return { ...SOLTO_O, ...ikG(-1, ...MC[0]), ...ikG(1, ...MC[1]) }; }
// quando cada um SENTA (ajoelhado sobre os calcanhares: 0,5 s de rampa no plano 14, um depois do outro: regra 2)
const ORD_SENTA = [...FIGS].sort((a, b) => LF[b][1] - LF[a][1]);   // a fileira de TRÁS (perto da câmera do 14, que olha do lago) senta primeiro
// [v110 rev3 · 1] todos COMEÇAM a sentar NA palavra "sentar" (37,92–38,20), em quatro levas de 0,05 s, cada um numa rampa de 0,4 s (regra 2)
const T_SENTA = k => 37.92 + (Math.max(0, ORD_SENTA.indexOf(k)) % 4) * 0.05 + (TESTE === 'verboSemAcao' ? 0.9 : 0);
const sentK = (k, t) => ease(t, T_SENTA(k), T_SENTA(k) + 0.4);
// [v110 rev · regra 50] a CURA sai da mão de Jesus: faíscas suaves e quentes andam da palma dele até o peito do doente (16,85–17,7), postas DEPOIS do P_ (regra 198)
function faiscasCura(t) { if (!cards.jesus.m.visible || !cards.doente.m.visible) return; const A = maoW('jesus', 1), Bp = poseCartao('doente', 300, 560), up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  for (let i = 0; i < 7; i++) { const s = (t - 16.85 - i * 0.09) / 0.55; if (s <= 0 || s >= 1) continue; const P = A.clone().lerp(Bp, sm(s)).addScaledVector(up, 0.07 * Math.sin(Math.PI * s) * (i % 2 ? 1 : -1));
    const m = glowT('q', P.x, P.y, P.z, 0.07, 0.75 * Math.sin(Math.PI * s)); if (m) m.userData.dono = 'jesus'; } }
// ═════════ [v110 rev2 · 1 · regras 127/177] o INSERT 2D DESENHADO de "parte e entrega" (no traço e na paleta dos cartões; nada de zoom do cartão):
//   o peito de Jesus (o manto claro com a barra) e o lago desfocado atrás; as DUAS mãos dele seguram o pão e o PARTEM (as metades giram para fora com o MIOLO para a câmera,
//   sem migalhas); em "entrega" as mãos em concha de ANDRÉ (a manga azul dele) entram pela direita e a mão de Jesus POUSA a metade nelas NA palavra (regras 32/40/47) ———
const INS = (() => { const cv = canvas(1080, 1920), g = cv.getContext('2d'), t = tex(cv);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, depthTest: false, depthWrite: false, fog: false, toneMapped: false }));
  m.renderOrder = 999; m.visible = false; scene.add(m); return { m, g, t }; })();
function insertPoe() { const d = 0.5, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360); INS.m.visible = true;
  INS.m.position.copy(cam.position).add(V3(0, 0, -d).applyQuaternion(cam.quaternion)); INS.m.quaternion.copy(cam.quaternion); INS.m.scale.set(hh * W / H * 1.01, hh * 1.01, 1); INS.m.updateMatrixWorld(); }
const IP_W = 260, IP_H = 140, T_TOQUE = 43.95;   // (o pão inteiro: 520 × 280 px = 14,6% da altura da tela)
let _ins2d = null, _verboAmb = null;
function insMetade(g, lado, k, cx, cy, rot) {   // uma metade (lado −1 esquerda, +1 direita), girada rot em volta do pé da quebra; k = quanto do MIOLO aparece (0..1)
  g.save(); g.translate(cx, cy); g.rotate(rot);
  const borda = () => { g.beginPath(); if (lado < 0) { g.ellipse(0, 0, IP_W, IP_H, 0, Math.PI / 2, Math.PI * 1.5); } else { g.ellipse(0, 0, IP_W, IP_H, 0, -Math.PI / 2, Math.PI / 2); }
    for (let i = 0; i <= 8; i++) { const y = lado < 0 ? -IP_H + i * IP_H / 4 : IP_H - i * IP_H / 4; g.lineTo((i % 2 ? 14 : -6) * lado * -1, y); } g.closePath(); };
  borda(); g.fillStyle = '#d89a4a'; g.fill(); g.save(); borda(); g.clip();
  g.fillStyle = '#ecb868'; g.beginPath(); g.ellipse(-lado * 120, -70, 150, 52, -0.12 * lado, 0, 7); g.fill();
  g.strokeStyle = '#a86a2a'; g.lineWidth = 10; g.lineCap = 'round'; for (const x of [70, 170]) { g.beginPath(); g.moveTo(-lado * (x - 30), -110); g.quadraticCurveTo(-lado * x, -50, -lado * (x + 20), 20); g.stroke(); }
  if (k > 0.01) { g.beginPath(); g.ellipse(0, 4, 26 + 64 * k, IP_H - 14, 0, 0, 7); g.fillStyle = '#f6e4b4'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#c89050'; g.stroke();   // o MIOLO claro, de frente
    g.fillStyle = '#e2c488'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse((rnd(i * 3 + (lado > 0 ? 7 : 0)) - 0.5) * 80 * k, (rnd(i * 5 + 1) - 0.5) * 220, 7, 5, 0, 0, 7); g.fill(); } }
  g.restore(); borda(); g.lineWidth = 10; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); g.restore(); }
function insMao(g, x, y, cot, manga, pele, aberta, lado) {   // o antebraço vem do COTOVELO (cot, junto do corpo, embaixo) até o punho; a mão segura a borda de FORA da metade (dedos na frente)
  const w = [x - lado * 64, y + 74];
  if (cot) { g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 178; g.beginPath(); g.moveTo(...cot); g.lineTo(...w); g.stroke(); g.strokeStyle = manga; g.lineWidth = 158; g.stroke();
  g.lineCap = 'butt'; const a = Math.atan2(w[1] - cot[1], w[0] - cot[0]);   // o punho da manga (a barra larga)
  g.save(); g.translate(...w); g.rotate(a); g.beginPath(); g.roundRect(-46, -92, 54, 184, 18); g.fillStyle = '#d4c6a8'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.restore(); }
  if (aberta) {   // [v110 rev4 · regra 159] a mão que SOLTA abre DE LADO (de perfil, dedos juntos e esticados para cima, o polegar à frente): nem punho fechado nem "oi"
    g.save(); g.translate(x, y); g.rotate(lado * 0.35);
    g.beginPath(); g.roundRect(-30, -118, 60, 190, 28); g.fillStyle = pele; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();   // a mão de perfil (a borda)
    g.strokeStyle = 'rgba(120,70,40,.55)'; g.lineWidth = 5; for (const fy of [-70, -40]) { g.beginPath(); g.moveTo(-lado * 20, fy); g.lineTo(lado * 16, fy + 4); g.stroke(); }   // as dobras dos dedos
    _ell(g, -lado * 30, 10, 20, 46, pele, 8, -lado * 0.5);   // o polegar
    g.restore(); return; }
  g.save(); g.translate(x, y); g.rotate(lado * 0.12);
  _ell(g, -lado * 18, 18, 78, 86, pele, 10);   // a palma/dorso
  for (let i = 0; i < 4; i++) { const fy = -50 + i * 36; g.beginPath(); g.roundRect(-lado * 6 - 40, fy, 80, 32, 15); g.fillStyle = pele; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  _ell(g, -lado * 74, -40, 22, 42, pele, 8, lado * 0.5);   // o polegar por cima
  g.restore(); }
function insConcha(g, x, y, manga, pele) {   // as mãos em CONCHA de André, palmas para cima (regra 32: receber), os antebraços (a manga azul) vindo da direita
  g.lineCap = 'round';
  for (const dy of [-10, 70]) { g.strokeStyle = INK; g.lineWidth = 150; g.beginPath(); g.moveTo(x + 660, y + 260 + dy); g.lineTo(x + 170, y + 40 + dy * 0.4); g.stroke(); g.strokeStyle = manga; g.lineWidth = 132; g.stroke(); }
  g.lineCap = 'butt';
  const conc = () => { g.beginPath(); g.moveTo(x - 230, y - 50); g.bezierCurveTo(x - 230, y + 110, x - 90, y + 150, x + 40, y + 140); g.bezierCurveTo(x + 170, y + 130, x + 230, y + 60, x + 210, y - 50);
    g.bezierCurveTo(x + 80, y - 10, x - 100, y - 10, x - 230, y - 50); g.closePath(); };
  conc(); g.fillStyle = pele; g.fill(); g.save(); conc(); g.clip(); g.fillStyle = '#b8865e'; g.beginPath(); g.ellipse(x - 10, y + 10, 190, 46, 0, 0, 7); g.fill(); g.restore();   // o fundo da concha (a palma na sombra)
  conc(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 4; i++) { const fx = x - 228 + i * 10, fy = y - 40 + i * 30; _ell(g, fx, fy, 26, 17, pele, 7, -0.2); }   // as pontas dos dedos na borda de fora
  _ell(g, x + 196, y - 46, 24, 40, pele, 8, 0.5); _ell(g, x + 150, y - 34, 22, 36, pele, 8, 0.3);   // os polegares
  g.strokeStyle = 'rgba(90,50,30,.6)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x - 20, y + 30); g.quadraticCurveTo(x, y + 90, x + 30, y + 132); g.stroke(); }   // a linha entre as duas mãos
function insertPao109(t) { const g = INS.g; g.setTransform(1, 0, 0, 1, 0, 0);
  const kl = ease(t, 43.10, 43.24), kb = ease(t, 43.18, 43.44), kA = TESTE === 'entregaSemDestino' ? 0 : ease(t, 43.46, 43.76);
  const tT = TESTE === 'entregaAtrasa' ? 44.4 : T_TOQUE, kg = ease(t, tT - 0.23, tT), kr = ease(t, tT + 0.04, tT + 0.26);
  // o fundo: o lago DESFOCADO (céu da tarde, a outra margem, a água, a areia e o capim)
  g.filter = 'blur(10px)';
  const gr = g.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#4570c4'); gr.addColorStop(0.16, '#8fb0e4'); gr.addColorStop(0.19, '#8a9a6e'); gr.addColorStop(0.22, '#4a86d8'); gr.addColorStop(0.4, '#3a72c4');
  gr.addColorStop(0.42, '#d8b880'); gr.addColorStop(0.46, '#8a8c48'); gr.addColorStop(1, '#6a7038'); g.fillStyle = gr; g.fillRect(-40, -40, 1160, 2000);
  // o PEITO de Jesus de frente (o manto claro na sombra da tarde, a barra no meio) e a PONTA DA BARBA no alto: lê "o peito dele"; os braços descem pelos lados até os cotovelos
  g.filter = 'blur(2px)';
  g.filter = 'none';
  const tronco = () => { g.beginPath(); g.rect(-20, -20, 1120, 1960); };   // [v110 rev3] o manto ocupa a LARGURA toda (sem as tiras de fundo pontudas dos lados)
  tronco(); const gt = g.createLinearGradient(0, 0, 0, 1920); gt.addColorStop(0, '#c8b089'); gt.addColorStop(1, '#9a8664'); g.fillStyle = gt; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();   // (o manto na luz QUENTE da tarde)
  g.fillStyle = '#a8532f'; g.fillRect(512, -30, 56, 1990);
  g.beginPath(); g.moveTo(330, -30); g.quadraticCurveTo(360, 130, 540, 230); g.quadraticCurveTo(720, 130, 750, -30); g.closePath(); g.fillStyle = '#3a2418'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();   // a ponta da barba
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(540 + s * 420, -30); g.quadraticCurveTo(540 + s * 470, 700, 540 + s * 440, 1500); g.lineWidth = 9; g.strokeStyle = 'rgba(40,30,30,.75)'; g.stroke(); }   // os braços junto do corpo
  g.filter = 'none';
  // as metades: abrem para fora girando no pé da quebra (o miolo aparece); a da DIREITA vai às mãos de André
  // [v110 rev3] o plano COMEÇA com as mãos tirando o pão do CESTO (embaixo, com os outros pães): o pão sobe e o cesto sai por baixo do quadro
  const cby = 1560 + 520 * kl;
  if (cby < 2100) { g.beginPath(); g.ellipse(540, cby, 470, 150, 0, 0, 7); g.fillStyle = '#5a3818'; g.fill();   // o fundo do cesto (sombra)
    for (const [px, py] of [[360, -20], [700, -30], [520, 30], [240, 40], [840, 30]]) _ell(g, px, cby + py, 120, 64, '#d89a4a', 8);   // os outros pães
    g.beginPath(); g.ellipse(540, cby, 470, 150, 0, 0, Math.PI); g.lineTo(70, cby + 400); g.lineTo(1010, cby + 400); g.closePath(); g.fillStyle = '#b07a3a'; g.fill();
    g.strokeStyle = '#7a4c1e'; g.lineWidth = 8; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(540, cby + 40 + i * 44, 470, 150, 0, 0.15, Math.PI - 0.15); g.stroke(); }   // o trançado
    g.beginPath(); g.ellipse(540, cby, 470, 150, 0, 0, 7); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); }
  const cy = 980 + 520 * (1 - kl), dx = 120 * kb, rot = 0.3 * kb;
  const L0 = [540 - 6 - dx, cy], R0 = [540 + 6 + dx, cy];
  const aX = 700 + 640 * (1 - kA), aY = 1380 + 120 * (1 - kA);   // as mãos de André (entram por baixo, da direita, até ficarem EMBAIXO da metade)
  const RD = [700, aY - IP_H + 30];   // onde a metade pousa (no fundo da concha)
  const Rp = [lerp(R0[0], RD[0], kg), lerp(R0[1], RD[1], kg)], rR = lerp(rot, 0.08, kg);
  insMetade(g, -1, kb, ...L0, -rot);
  // as mãos de Jesus: cada uma segura a borda de FORA da sua metade; a da direita vai junto até o POUSO; depois abre e volta para junto do corpo
  const pele = '#e2b98f', manga = '#ddd0b4';
  const pega = (C, r, s) => [C[0] + s * (IP_W - 34) * Math.cos(r), C[1] + 16 + s * (IP_W - 34) * Math.sin(r)];
  const hl = pega(L0, -rot, -1), gpR = pega(Rp, rR, 1);
  let hr = gpR.slice(); const solta = kr > 0; if (solta) hr = [lerp(gpR[0], 880, kr), lerp(gpR[1], 1010, kr)];
  if (TESTE === 'insertSolto' && t > 43.3) hr = [hr[0] + 120, hr[1] - 160];
  insMao(g, ...hl, [150, 1620], manga, pele, false, -1); insMao(g, ...hr, [930, 1700], manga, pele, solta, 1);
  if (kA > 0.001) insConcha(g, aX, aY, '#5a6a9a', '#c99a72');   // (André na frente do braço de Jesus)
  insMetade(g, 1, kb, ...Rp, rR); if (!solta) insMao(g, ...hr, null, manga, pele, false, 1);   // a metade POR CIMA da concha; a mão que dá por cima dela até o pouso
  // o registro da AUDIT: quem tem mãos no quadro, a altura do pão em PIXELS do desenho, quando encosta, e a mão de quem dá até o pouso
  const hH = 2 * IP_H * Math.cos(rot) + IP_W * Math.sin(rot);
  _ins2d = { maos: ['jesus', ...(kA > 0.5 && aX < 1080 - 100 ? ['d4'] : [])], objH: TESTE === 'insertPequeno' ? 150 : hH, tToque: tT,
    contato: t < tT ? [['jesus', Math.hypot(hr[0] - gpR[0], hr[1] - gpR[1])]] : [] };
  INS.t.needsUpdate = true; }
// [v110 rev4] o INSERT da passagem para TIAGO (17b): o peito dele de três-quartos, as mãos em concha no PEITO, a mão de Jesus vem de CIMA com a metade
const T_TOQUE2 = 45.38;
let MB_V285 = 551, MB_V320 = 558;   // (as alturas da mão para os casos de fronteira da V8b: medidas com window.__mbV)
function insertTiago(t) { const g = INS.g; g.setTransform(1, 0, 0, 1, 0, 0);
  const tT = T_TOQUE2, kd = ease(t, 45.08, tT), kr = ease(t, tT + 0.06, tT + 0.32), ku = ease(t, tT + 0.2, tT + 0.55), kw = ease(t, 45.75, 46.18);
  g.filter = 'blur(10px)';
  const gr = g.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#4570c4'); gr.addColorStop(0.16, '#8fb0e4'); gr.addColorStop(0.19, '#8a9a6e'); gr.addColorStop(0.22, '#4a86d8'); gr.addColorStop(0.4, '#3a72c4');
  gr.addColorStop(0.42, '#d8b880'); gr.addColorStop(0.46, '#8a8c48'); gr.addColorStop(1, '#6a7038'); g.fillStyle = gr; g.fillRect(-40, -40, 1160, 2000);
  g.filter = 'none';
  // Tiago de três-quartos: o manto AZUL dele (claro, na luz quente) da esquerda-meio até a borda direita; a ponta da barba curta no alto; o cinto claro embaixo
  const ox = 160 * kw;
  const tronco = () => { g.beginPath(); g.moveTo(250 + ox, -30); g.quadraticCurveTo(170 + ox, 900, 210 + ox, 1960); g.lineTo(1120, 1960); g.lineTo(1120, -30); g.closePath(); };
  tronco(); const gt = g.createLinearGradient(0, 0, 0, 1920); gt.addColorStop(0, '#8aa4cc'); gt.addColorStop(1, '#6c88b4'); g.fillStyle = gt; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.save(); tronco(); g.clip(); g.fillStyle = '#e8d8b0'; g.fillRect(0, 1600, 1120, 90); g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(-10, 1600, 1140, 90); g.restore();   // o cinto
  g.beginPath(); g.moveTo(520 + ox, -30); g.quadraticCurveTo(540 + ox, 90, 660 + ox, 150); g.quadraticCurveTo(790 + ox, 90, 810 + ox, -30); g.closePath(); g.fillStyle = '#4a2c1a'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();   // a ponta da barba
  // as mãos em CONCHA de Tiago no PEITO (os antebraços azuis vindo de baixo, dos lados do corpo)
  const cx = 640 + ox + 40 * kw, cy = 1180 + 30 * kw, pele = '#d9a87e';
  g.lineCap = 'round';
  for (const [x0, x1] of [[330 + ox, cx - 150], [1060, cx + 150]]) { g.strokeStyle = INK; g.lineWidth = 150; g.beginPath(); g.moveTo(x0, 1960); g.lineTo(x1, cy + 90); g.stroke(); g.strokeStyle = '#6a86b6'; g.lineWidth = 132; g.stroke(); }
  g.lineCap = 'butt';
  const conc = () => { g.beginPath(); g.moveTo(cx - 240, cy - 40); g.bezierCurveTo(cx - 230, cy + 120, cx - 90, cy + 160, cx, cy + 160); g.bezierCurveTo(cx + 90, cy + 160, cx + 230, cy + 120, cx + 240, cy - 40);
    g.bezierCurveTo(cx + 100, cy, cx - 100, cy, cx - 240, cy - 40); g.closePath(); };
  conc(); g.fillStyle = pele; g.fill(); g.save(); conc(); g.clip(); g.fillStyle = '#b88a62'; g.beginPath(); g.ellipse(cx, cy + 20, 200, 50, 0, 0, 7); g.fill(); g.restore();
  conc(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(90,50,30,.6)'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx, cy + 20); g.lineTo(cx, cy + 156); g.stroke();   // a linha entre as duas mãos
  for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) _ell(g, cx + sd * (236 - i * 8), cy - 30 + i * 30, 24, 16, pele, 7, sd * 0.2);   // as pontas dos dedos nas bordas
  // a metade: desce de CIMA (na mão esquerda de Jesus) até o fundo da concha; depois fica nas mãos de Tiago (vai junto quando ele se vira)
  const P0 = [470, 300], P1 = [cx, cy - IP_H + 95], Pm = kd < 1 ? [lerp(P0[0], P1[0], kd), lerp(P0[1], P1[1], kd)] : P1, rot = lerp(-0.25, 0.05, kd);
  insMetade(g, -1, 1, Pm[0] + 60, Pm[1], rot);
  // a mão esquerda de JESUS (a manga clara vem de cima, da esquerda): segura a borda de fora da metade até o pouso; depois abre DE LADO e sobe para fora do quadro
  const pega = [Pm[0] + 60 - (IP_W - 34) * Math.cos(rot), Pm[1] + 16 - (IP_W - 34) * Math.sin(rot)];
  let hj = pega.slice(); if (kr > 0) hj = [lerp(pega[0], pega[0] - 120, kr), lerp(pega[1], pega[1] - 80, kr) - 1600 * ku];
  if (TESTE === 'insertSolto2' && t > 45.15 && t < tT) hj = [hj[0] - 140, hj[1] - 160];
  if (hj[1] > -260) { const cot = [hj[0] - 330, hj[1] - 900];
    g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 178; g.beginPath(); g.moveTo(...cot); g.lineTo(hj[0] - 40, hj[1] - 110); g.stroke(); g.strokeStyle = '#ddd0b4'; g.lineWidth = 158; g.stroke(); g.lineCap = 'butt';
    insMao(g, hj[0], hj[1], null, '#ddd0b4', '#e2b98f', kr > 0, -1); }
  const hH = 2 * IP_H * Math.cos(rot) + IP_W * Math.abs(Math.sin(rot));
  _ins2d = { maos: ['jesus', 'd1'], objH: hH, tToque: tT, contato: t < tT ? [['jesus', Math.hypot(hj[0] - pega[0], hj[1] - pega[1])]] : [] };
  INS.t.needsUpdate = true; }
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); c.m.material.opacity = 1; }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0;
  ORBES.forEach(m => m.visible = false); _oi = 0; ORB_LEAD.visible = false;
  GOTAS.forEach(m => m.visible = false); _go = 0; _gotasReg = [];
  LUA.visible = false; MOLDURA.visible = false; CANGA.visible = false;
  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA, PAOZ, CESTO5, ...PAES5, ...PEIXES2, PAO_J, ...MEIA_J, ...PEDACOS, PAO_DA, ...CESTOS12]) A.m.visible = false; MIGALHAS.forEach(m => m.visible = false); _migReg = [];
  ESTRELAS.forEach(m => m.visible = false); LAMPA.visible = false; ALQ.visible = false; CHAMA_L.visible = true; FEIXE_T.visible = false;
  BARCO.visible = false; PRANCHA.visible = false; multidao(false);
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; for (const k in ESC) delete ESC[k]; Object.assign(ESC, ESC0);
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  NUVENS.forEach(n => n.visible = true); CENARIO.forEach(c => c.g.visible = true); CANGA.visible = false; _juntas = {}; _chegadas = []; _perdao = null; _fora = true; _inteiros = []; _lava = null; _jatoMaos = null;
  CILS.forEach(C => C.set(0)); CILS.forEach(C => { if (C.poca) C.poca.visible = false; });
  _pega = null; _faces = []; _dirKey = null; _falam = []; _naoOk = null; _serio = false;
  _insert = false; _ombro = null; _segura = []; _canga = null; _cangaChave = false; _briga = null; _paoChave = false; CANGA_CEN.fixo = false; _colunaAberta = true;
  _aberto = true; _grupo = null; _conta = []; _devora = null; _olhar = null; _precisaMoldura = false; _origemDar = null;
  _aguas = []; _rioCorre = null; _consolo = null;
  _pares = []; _po = []; _estrelas = [];
  _alq = null; _lampa = null; _brilhoPeito = []; _maoPeito = null; _cesto = null; _acende = []; _entra = null; _suor = null;
  _ins2d = null; _verboAmb = null; INS.m.visible = false; _acao = [];
  _sai = null; _luzJ = null; _sentados = []; _comem = []; _cura = null; _contaPal = null; _preocupa = false; _peixes = []; _come = []; _faisca = false;
  aguaEm(t);
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); const A = AMB[a], Bm = b ? AMB[b] : null; aguaMat.color.set(Bm ? mixc(A.agua, Bm.agua, k) : A.agua); aguaMat.emissive.set(Bm ? mixc(A.aguaE, Bm.aguaE, k) : A.aguaE); };
  const fA = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');
  const fQ = (a, b) => fala(t, a, b, 'falaConfuso', 'confuso');
  const fM = (a, b) => fala(t, a, b, 'falaMedo', 'medo');
  const closeA = (Q, a, b, yaw0, yaw1, d0, d1, y = 1.3, fov = 34, dy = 0.05) => { const al = [Q[0], y, Q[1]]; camMove(t, a, b, pos(al, yaw0, d0, dy), pos(al, yaw1, d1, dy), al, al, fov); };
  const grp = (LL, p = {}, base = {}, posFn = null, manter = false) => grupo(LL, { luz: L, base: { e: 'serenoN', look: 0, ...base }, p, posFn, manter });
  // o CAMPO: todos nos lugares fixos (quem ficaria fatiado sai do plano inteiro: regras 26/105/165); fig(k) = a pose do figurante NESTE instante (em pé / ajoelhando)
  const POS = { jesus: J, ...LD, doente: t >= 37.08 ? DOE_S : DOE, ...LF };
  const fig = (k, extra = {}) => { const s = sentK(k, t), o = { e: 'serenoN', look: 0.45 * LADO(k), cabeca: 4 * LADO(k) }; _acao.push({ k, tipo: 'sentar', desde: T_SENTA(k) }); if (s > 0) { Object.assign(o, senta(k, s)); _sentados.push(k); } return { ...o, ...extra }; };
  const atrasCam = k => { const P = POS[k], fw = cam.getWorldDirection(new THREE.Vector3()); return (P[0] - cam.position.x) * fw.x + (P[1] - cam.position.z) * fw.z < 1.2; };   // atrás da câmera: fora do quadro
  const campo = (p = {}, quem = null, posFn = null, manter = false) => { const LL = {}; for (const k of (quem || Object.keys(POS))) if (!atrasCam(k)) LL[k] = POS[k];
    const pp = {}; for (const k of Object.keys(LL)) pp[k] = (k === 'jesus' || DISC.includes(k)) ? (p[k] || {}) : fig(k, p[k] || {}); return grp(LL, pp, {}, posFn, manter); };
  const FIG_DOE = ['doente', ...FIGS];
  // os planos PERTO e de cima: quem entra é escolhido à mão (a escolha automática do campo supõe gente em pé); a AUDIT confere corte e borda de cada um
  const poe = (p, ks, posFn = null) => { for (const k of ks) { const q = posFn ? posFn(k) : POS[k]; P_(k, q[0], q[1], (k === 'jesus' || DISC.includes(k)) ? (p[k] || {}) : fig(k, p[k] || {})); } };
  // [v110 rev2] planos ABERTOS da multidão: entra quem cabe INTEIRO (com 6% de folga da borda) na câmera do começo, do meio e do fim do plano (decidido uma vez por plano)
  const inteiros = (ks, posFn) => { const key = _cena + ':int'; if (_visCache[key]) return _visCache[key]; const sp = _camSpec, ok = [];
    for (const k of ks) { const [x, z] = posFn(k), e = ESC[k] || 1, aj = sentK(k, t) > 0.5 && !DISC.includes(k) && k !== 'jesus'; let den = true;
      for (const tt of [sp.a, (sp.a + sp.b) / 2, sp.b - 1e-3]) { sp.f(tt); const Rr = camR();
        for (const y of [0.03, (aj ? 1.5 : 1.95) * e]) for (const sd of [-1, 1]) { const q = proj(x + Rr.x * 0.5 * e * sd, y, z + Rr.z * 0.5 * e * sd); if (!(q[2] < 1 && Math.abs(q[0]) <= 0.88 && Math.abs(q[1]) <= 0.9)) den = false; } }
      if (den) ok.push(k); }
    sp.f(t); _visCache[key] = ok; return ok; };
  const maoC = (k, sd, Wp) => { const [u, v] = uvVis(k, Wp); return ikG(sd, u, Math.max(v, 680)); };   // (o cesto baixo: braços quase retos)
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p }, L, y);
  // quem COME (ajoelhado): a mordida na palavra w (o pão à boca) ou o pão na mão (já mordido depois da primeira)
  // [v110 rev2] nos planos ABERTOS: as fileiras 1, 3 e 5 (2,8 m de fundo entre elas: nenhuma mão de trás chega à cabeça da frente) e o pão no COLO, perto do corpo
  const ABERTO = FIGS.filter(k => [-1.9, 0.9, 3.7].includes(LF[k][1]));
  const POSA = k => FIGS.includes(k) ? [POS[k][0] * 1.1, POS[k][1]] : POS[k];   // (nos planos abertos as colunas 10% mais afastadas: as mãos longe do vizinho)
  const noColo = k => ({ ...senta(k, 1), e: 'alegre', ...SOLTO_O, ...ikRamo(1, 450, 610, -1), paoMao: 'd', paoMordido: true, segura: true });
  const comendo = (k, w, extra = {}) => ({ ...senta(k, 1), e: 'alegre', ...(w !== null && t > w - 0.45 && t < w + 0.75 ? morde(t, w) : comPao(w !== null && t >= w)), ...extra });

  if (t < 4.56) {
    // ——— 01 · "jesus tá tentando ficar na dele depois que fica sabendo da morte do joão batista,": Jesus SOZINHO na beira do lago (o barco amarrado atrás), triste,
    //      a cabeça baixa; nada da morte se mostra (só o luto no rosto) ———
    _cena = '01 luto'; _foco = ['jesus']; _alt = 0.40;
    amb('lagoC');
    BARCO.visible = true; BARCO.position.set(XB + 1.3, BARCO_Y, SH - 1.4); BARCO.rotation.set(0, 0, 0);
    const JB = [XB - 0.5, SH + 1.1];
    closeA(JB, 0, 4.56, 14, 10, 3.6, 3.25, 1.3, 34);
    P_('jesus', ...JB, { e: 'sad', look: -0.25, queixo: 0.45 * ease(t, 0.6, 1.3) * (1 - 0.6 * ease(t, 3.7, 4.3)) });
  } else if (t < 9.00) {
    // ——— 02 · "aí ele pega um barco e vai pra um lugar deserto, bem longe de cidade.": câmera FIXA na margem; o barco sai para a DIREITA (≥ 1/3 da largura: regra 38),
    //      Pedro rema; a cidade de muralha fica para trás, à esquerda, do outro lado da água ———
    _cena = '02 barco'; _foco = ['jesus']; _alt = 0.25; _dirKey = 'parte';
    amb('lago');
    const bx = XB - 0.9 + 1.55 * clamp((t - 4.56) / 4.44), bz = SH - 4.2;
    BARCO.visible = true; BARCO.position.set(bx, BARCO_Y + 0.02 * Math.sin(t * 2.1), bz); BARCO.rotation.set(0, 0, 0.012 * Math.sin(t * 1.7));
    const al = [XB - 0.1, 1.15, bz]; camAt(pos(al, 0, 11.0, 0.45), al, 34);
    P_('jesus', bx + 0.35, bz + 0.1, { e: 'sad', look: 0.5, cabeca: 4 }, DECK_Y);
    P_('d1', bx - 0.55, bz + 0.05, { e: 'serenoN', look: 0.4, remo: -0.35 + 0.25 * Math.sin(t * 2.6), ...ikBaixo(-1, 234, 684), ...ikBaixo(1, 366, 684) }, DECK_Y);
    const P = cards.jesus.m.position; _partida = { jesus: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 12.20) {
    // ——— 03 · "só que do nada a galera descobre e vai seguindo a pé,": a TRILHA da margem, câmera FIXA e PERTO; três do povo andam para a DIREITA (a mesma direção do barco:
    //      regra 104), de 0,5 m/s, e atravessam mais de 1/3 da largura; nada atrás das cabeças (o barco já foi) ———
    // [v110 rev · 2] os dois da frente ≥ 25% da altura, o terceiro atrás, mais alto na tela
    _cena = '03 a pe'; _foco = ['f1', 'f3']; _alt = 0.25; _dirKey = 'parte';
    amb('lago');
    // [v110 rev · 2] uma FAMÍLIA de mãos dadas (o menino no meio): os três cabem lado a lado com ≥ 25% da altura e atravessam ≥ 1/3 da largura
    const al = [XT - 0.1, 1.0, -3.3]; camAt(pos(al, 0, 7.9, 1.2), al, 40);
    const AND = { f1: [-0.53, -3.25], fb: [0.0, -3.36], f3: [0.53, -3.25] };
    _grupo = { nome: 'galera', ks: Object.keys(AND), n: 3, cabecas: true };
    const kk = clamp((t - 9.0) / 3.2), xa = -0.6 + 1.2 * kk, za = 0.3 - 1.2 * kk;   // na diagonal: para a direita e para o fundo (0,52 m/s)
    const MAOS = { f1: ikBaixo(1, 425, 690), f3: ikBaixo(-1, 175, 690), fb: { ...ikBaixo(-1, 126, 579), ...ikBaixo(1, 474, 579) } };
    for (const [i, k] of Object.keys(AND).entries()) P_(k, XT + AND[k][0] + xa, AND[k][1] + za, { e: 'alegre', look: 0.5, cabeca: 4, ...passo(t, 6.0, i * 0.4), ...MAOS[k] });
    _toques.push(['f1', 'fb'], ['f3', 'fb']);
    const P = cards.f1.m.position; _partida = { f1: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 13.75) {
    // ——— 04a · "e quando ele desembarca e vê": de LADO (a prancha de perfil, a câmera em 3/4 baixo): Jesus desce a prancha do barco até a areia, andando para a DIREITA,
    //      e, ao pisar na areia, VIRA o rosto para a multidão (fora do quadro, à direita: regra 131) ———
    _cena = '04a desembarca'; _foco = ['jesus']; _alt = 0.25;
    amb('lago');
    BARCO.visible = true; BARCO.position.set(J[0] - 0.4, BARCO_Y, SH - 1.15); BARCO.rotation.set(0, 0, 0);
    PRANCHA.visible = true; PRANCHA.position.set(J[0], (DECK_Y + 0.03) / 2, -5.85); PRANCHA.rotation.set(Math.atan2(DECK_Y, 1.3), 0, 0);
    // a prancha vai da borda do barco (z −6,5, na altura do convés) até a areia (z −5,2); Jesus anda em linha reta (≥ 0,5 m/s) e para na areia antes de virar o rosto
    const zj = tt => lerp(-6.4, -4.75, clamp((tt - 12.22) / 1.23)), yj = z => clamp(DECK_Y * (-5.2 - z) / 1.3, 0, DECK_Y) + 0.02;
    const anda = t < 13.45, ko = ease(t, 13.45, 13.65);
    _olhar = { k: 'jesus', a: 13.45, b: 13.66, lado: 1 };
    const al = [J[0], 1.0, -5.5]; camAt(pos(al, -62, 7.0, 1.9), al, 37);   // [v110 rev2 · regra 139] a câmera mais alta: o horizonte bem acima da cabeça
    P_('jesus', J[0], zj(t), { e: 'serenoN', look: 0.25 + 0.45 * ko, cabeca: 6 * ko, ...(anda ? passo(t, 6.0) : {}) }, yj(zj(t)));
  } else if (t < 14.60) {
    // ——— 04b · "aquela multidão,": o que ele vê: a multidão EM PÉ no campo, de cima, do lado do lago (plano de situação: o verbo já passou) ———
    _cena = '04b multidao'; _foco = []; _alt = 0;
    amb('lago');
    const al = [0, 0.4, 0.9]; camAt(pos(al, 180, 8.6, 8.0), al, 50);   // [v110 rev2] bem de cima: as cinco fileiras separadas na tela
    _grupo = { nome: 'multidão', ks: FIGS, n: 10, cabecas: true };   // [v110 rev2 · 4] a multidão de verdade: as cinco fileiras (24 cartões)
    poe({}, inteiros(ABERTO, POSA), POSA);
  } else if (t < 16.00) {
    // ——— 05 · "ele fica com compaixão": Jesus de perto; o rosto passa do sério à TERNURA (a sobrancelha neutra primeiro: regra 72) e a palma se abre para o povo ———
    _cena = '05 compaixao'; _foco = ['jesus']; _alt = 0.40;
    amb('lagoC');
    closeA(J, 14.60, 16.0, 10, 7, 3.4, 3.2, 1.3, 34);
    campo({ jesus: { e: t < 15.1 ? 'serenoN' : 'ternura', look: 0.3, cabeca: 3, ...vai(FALA_P, ease(t, 15.2, 15.65) * (1 - ease(t, 15.68, 15.98))) } }, ['jesus']);
  } else if (t < 18.50) {
    // ——— 06 · "e já começa a curar quem tá doente ali.": o DOENTE (curvado, cansado: sem ferida nenhuma) diante de Jesus; em "curar" a palma de Jesus se estende para ele,
    //      FAÍSCAS suaves saem da mão dele até o doente (regra 50) e uma luz SUAVE cresce ATRÁS do doente (nunca no rosto: regras 13/194); ele se ENDIREITA, sorri e abre as mãos ———
    _cena = '06 cura'; _foco = ['jesus', 'doente']; _alt = 0.25;
    amb('lagoC');
    const al = [(J[0] + DOE[0]) / 2 - 0.1, 1.1, (J[1] + DOE[1]) / 2]; camMove(t, 16.0, 18.5, pos(al, -4, 9.2, 0.5), pos(al, -2, 9.0, 0.5), al, al, 38);
    const kt = ease(t, 16.6, 16.95) * (1 - ease(t, 18.0, 18.42)), ke = ease(t, 17.3, 17.8), ka = ease(t, 17.6, 17.95) * (1 - ease(t, 18.0, 18.42));
    campo({ jesus: { e: 'ternura', look: -0.55, cabeca: -5, ...vai(TU_JE, kt) },
      doente: { e: t < 17.55 ? 'tired' : t < 17.85 ? 'serenoN' : 'alegre', look: 0.5, cabeca: 4, lean: 11 * (1 - ke), queixo: 0.3 * (1 - ke), ergue: 0.25 * ke, ...(ka > 0 ? esp(ka) : {}) } }, ['jesus', 'doente'], null, true);
    _cura = { k: 'doente', o: ease(t, 16.95, 17.6) * (1 - 0.5 * ease(t, 18.0, 18.45)) }; _faisca = true;
  } else if (t < 20.45) {
    // ——— 07 · "aí cai a tarde e os discípulos chegam": a luz ESQUENTA em rampa (o mesmo céu azul: regras 15/23); câmera FIXA; os quatro discípulos vêm da praia ANDANDO
    //      para a câmera, a água atrás deles (só eles no quadro: o sujeito do verbo ≥ 25%) ———
    _cena = '07 tarde'; _foco = ['d1', 'd2', 'd3']; _alt = 0.25;
    amb('lago', 'tarde', ease(t, 18.6, 19.9)); if (t > 18.6 && t < 19.9) _verboAmb = 'tarde';   // [v110 rev2] o sujeito de "cai" é a TARDE: a luz muda na palavra
    const CH = { d1: [2.4, -5.2], d2: [3.25, -5.2], d3: [4.1, -5.2] }, dz = tt => -0.95 * (1 - clamp((tt - 18.5) / 1.8));
    const al = [3.25, 0.95, -5.0]; camAt(pos(al, 0, 7.4, 1.3), al, 40);
    _grupo = { nome: 'discípulos', ks: DISC, n: 3, cabecas: true };   // (André vem depois, com o cesto)
    ['d1', 'd2', 'd3'].forEach((k, i) => P_(k, CH[k][0], CH[k][1] + dz(t), { e: 'medo', look: k === 'd1' ? 0.3 : -0.3, cabeca: k === 'd1' ? 3 : -3, ...(t < 20.3 ? passo(t, 6.2, i) : {}) }));
  } else if (t < 23.25) {
    // ——— 08 · '"isso aqui é deserto e já tá tarde,': Pedro e Tiago PREOCUPADOS (a boca de medo, nunca sorriso); Pedro fala com a palma para cima, para Jesus ———
    _cena = '08 deserto'; _foco = ['d1']; _alt = 0.40; _preocupa = true;
    amb('tardeC');
    const al = [(LD.d1[0] + LD.d2[0]) / 2, 1.2, (LD.d1[1] + LD.d2[1]) / 2]; camMove(t, 20.45, 23.25, pos(al, 14, 7.2, 0.15), pos(al, 12, 7.0, 0.15), al, al, 34);
    campo({ d1: { e: fM(21.28, 23.2), look: 0.5, cabeca: 4, ...vai(FALA_P, ease(t, 21.3, 21.75) * (1 - ease(t, 22.82, 23.2))) }, d2: { e: 'medo', look: 0.45, cabeca: 3 } }, ['d1', 'd2']);
    _falam.push('d1');
  } else if (t < 25.40) {
    // ——— 09 · 'manda o povo embora pra comprar comida".': de trás dos discípulos (do lado do lago), Pedro GRANDE na frente estende a palma para o lado de fora;
    //      o POVO em pé lá atrás, no campo ———
    _cena = '09 embora'; _foco = ['d1']; _alt = 0.25; _preocupa = true;
    amb('tarde');
    const al = [-0.9, 1.0, -3.0]; camMove(t, 23.25, 25.4, pos(al, 176, 7.0, 3.8), pos(al, 178, 6.85, 3.75), al, al, 40);
    _grupo = { nome: 'povo', ks: FIGS, n: 3, cabecas: true };
    poe({ d1: { e: fM(23.28, 25.36), look: -0.4, cabeca: -3, ...vai(VAI_D, ease(t, 23.35, 23.8)) }, jesus: { e: 'serenoN', look: 0.4, cabeca: 3 } }, ['d1', 'jesus', 'f1', 'f2', 'f3'], k => k === 'f3' ? [0.3, 0.4] : POS[k]);   // (o terceiro do povo mais atrás, acima de Jesus na tela: ninguém atrás de ninguém)
    _falam.push('d1');
  } else if (t < 28.64) {
    // ——— 10 · 'e jesus, bem calmo: "não precisa ir embora não.': Jesus de perto, SERENO (o rosto acolhedor: o 'calmo' lia como deboche); o 'não' é a palma à frente do peito
    //      (abaixo da barba: regras 3/199), com uma batida em cada "não" ———
    _cena = '10 calmo'; _foco = ['jesus']; _alt = 0.40; _naoOk = t >= 27.0 ? 'jesus' : null;
    amb('tardeC');
    closeA(J, 25.40, 28.64, -8, -5, 3.4, 3.15, 1.3, 34);
    const bat = [27.31, 28.16].reduce((s, a) => s + pulso(t, a, 0.4), 0), kn = ease(t, 27.0, 27.35);
    const nao = reta(SOLTO_O, { ...SOLTO_O, ...ikRamo(1, 395, 578 + 16 * bat, -1) }, kn);
    campo({ jesus: { e: 'serenoN', look: -0.4, cabeca: -3, queixo: 0.1 * bat, ...nao,   // [v110 rev2] "bem calmo": SERENO, a boca fechada (o riso aberto lia como gargalhada)
      ...(kn > 0.55 ? { palmas: 'd', palmasK: sm((kn - 0.55) / 0.45) } : {}) } }, ['jesus']);
    _falam.push('jesus');
  } else if (t < 30.36) {
    // ——— 11 · 'dá vocês mesmos de comer",': Jesus e Pedro; em "vocês" a palma PARA CIMA estendida para ele (regras 58/75); Pedro trava ('choque') ———
    _cena = '11 voces'; _foco = ['jesus', 'd1']; _alt = 0.25;
    amb('tarde');
    const al = [(J[0] + LD.d1[0]) / 2, 1.1, (J[1] + LD.d1[1]) / 2]; camMove(t, 28.64, 30.36, pos(al, -25, 8.6, 0.4), pos(al, -23, 8.45, 0.4), al, al, 38);
    campo({ jesus: { e: 'serenoN', look: -0.55,   // [v110 rev2] ainda "bem calmo": o mesmo rosto sereno do 10 (nada de salto de expressão no corte)
      cabeca: -5, ...umBraco(reta(SOLTO_O, TU_JE, ease(t, 28.75, 29.15)), reta(NAO_J2, SOLTO_O, ease(t, 28.7, 29.1)), 1) },   // (a direita sai do "não" do 10 e desce; a esquerda se estende)
      d1: { e: t < 29.45 ? 'serenoN' : 'choque', look: 0.5, cabeca: 4 } }, ['jesus', 'd1']);
    _falam.push('jesus');
  } else if (t < 34.84) {
    // ——— 12 · 'e eles: "pera… só tem cinco pães e dois peixes".': André de perto com o CESTO no peito (as duas mãos nas pegas: regra 133): cinco PÃES e dois PEIXES ASSADOS,
    //      cada um separado; cada pão dá um pulinho em "cinco pães" e cada peixe em "dois peixes" (a conta NA palavra: regras 134/179) ———
    _cena = '12 cinco'; _foco = ['d4']; _alt = 0.40; _preocupa = true;
    amb('tardeC');
    const al = [LD.d4[0], 1.15, LD.d4[1]]; camMove(t, 30.36, 34.84, pos(al, -6, 3.5, 0.1), pos(al, -4, 3.35, 0.1), al, al, 34);
    const hop = (tp, i) => tp === 'p' ? (LUGAR5[i][1] < 20 ? 0.03 : -0.025) / PXK * pulso(t, 32.5 + i * 0.13, 0.2) : 0.01 / PXK * pulso(t, 33.36 + i * 0.24, 0.22);
    P_('d4', ...LD.d4, { e: fQ(31.25, 34.8), look: 0.3, cabeca: 3, segura: true });
    const arms = cesto5Em('d4', cestoC('d4'), L, hop); P_('d4', ...LD.d4, { e: fQ(31.25, 34.8), look: 0.3, cabeca: 3, segura: true, ...arms }); cesto5Em('d4', cestoC('d4'), L, hop);
    _cesto = { k: 'd4' }; _falam.push('d4');
    if (t >= 32.5 && t < 34.0) { _conta = [{ nome: 'pães', n: 5, objs: PAES5.map(a => a.m) }, { nome: 'peixes', n: 2, objs: PEIXES2.map(a => a.m) }]; _contaPal = true; }
    _obj = ['cesto com os pães e os peixes', [CESTO5.m, ...PAES5.map(a => a.m), ...PEIXES2.map(a => a.m)]]; _objMin = 0.10;   // [v110 rev2] a medida da base (altObj: NDC / 2)
    _peixes = PEIXES2;
  } else if (t < 37.08) {
    // ——— 13 · 'ele só manda: "traz aqui pra mim",': câmera fixa; em "traz" a palma de Jesus CHAMA para si; André ANDA com o cesto no peito até o lado dele ———
    _cena = '13 traz'; _foco = ['jesus', 'd4']; _alt = 0.25;
    amb('tarde');
    const al = [0.8, 1.0, -4.1]; camAt(pos(al, 4, 8.4, 1.0), al, 38);
    const D0 = LD.d4, kd = clamp((t - 35.9) / 1.05), xd = [lerp(D0[0], D4P[0], kd), lerp(D0[1], D4P[1], kd)];
    const kc = ease(t, 35.85, 36.15) * (1 - ease(t, 36.55, 36.95));
    campo({ jesus: { e: fJ(t, 35.87, 37.04), look: 0.55, cabeca: 4, ...(kc > 0 ? { ...angMix(SOLTO_O, CHAMA_D(t), kc), ...(kc > 0.5 ? { concha: 'd' } : {}) } : {}) } }, ['jesus']);
    const pd = { e: t < 35.6 ? 'confuso' : 'alegre', look: -0.5, cabeca: -4, segura: true, ...(t > 35.9 && t < 36.95 ? passo(t, 6.2) : {}) };
    P_('d4', ...xd, pd); const arms = cesto5Em('d4', cestoC('d4'), L); P_('d4', ...xd, { ...pd, ...arms }); cesto5Em('d4', cestoC('d4'), L);
    _cesto = { k: 'd4' }; _falam.push('jesus');
  } else if (t < 39.00) {
    // ——— 14 · "faz todo mundo sentar na relva,": do lado do lago, ALTA (≥ 35°: regras 1/57): Jesus GRANDE na frente abre os braços BAIXOS, as palmas para baixo, com uma batida
    //      em "sentar", e o povo lá atrás SENTA sobre os calcanhares (cada um em 0,5 s, um depois do outro: regra 2), em três-quartos para ele ———
    _cena = '14 senta'; _foco = ['jesus']; _alt = 0.25;
    amb('tarde');
    const al = [0, 0.9, -2.3]; camAt(pos(al, 180, 4.6, 4.2), al, 40);
    _grupo = { nome: 'todo mundo', ks: FIGS, n: 4, cabecas: true };
    const kb = ease(t, 37.2, 37.6) * (1 - ease(t, 38.45, 38.9)), bat = 18 * pulso(t, 37.92, 0.45);
    const SENT = { ...SOLTO_O, ...ikBaixo(-1, 186, 676 + 0.4 * bat), ...ikBaixo(1, 414, 676 + 0.4 * bat) };   // [v110 rev3] as palmas para baixo, os braços QUASE RETOS (o cotovelo colado: nada de mão no quadril, regra 4)
    poe({ jesus: { e: fJ(t, 37.12, 38.96), look: 0, cabeca: 0, queixo: 0.15 * kb, ...reta(SOLTO_O, SENT, kb) } }, ['jesus', 'f2', 'f7', 'fc', 'f5']);
    _falam.push('jesus');
  } else if (t < 40.78) {
    // ——— 15 · "pega os pães e os peixes,": Jesus e André (câmera alta). André leva o cesto até o MEIO, segurando-o pela pega da direita; a mão direita de Jesus pega a pega
    //      da esquerda (as duas mãos no cesto na troca: regras 16/46/102) e o cesto PASSA para Jesus, BAIXO, os braços quase retos e os cotovelos colados ao corpo (regra 133; sem pedra nenhuma) ———
    _cena = '15 pega'; _foco = ['jesus', 'd4']; _alt = 0.25;
    amb('tardeC');
    const al = [J[0] + 0.55, 1.0, J[1]]; camMove(t, 39.0, 40.78, pos(al, 4, 4.7, 3.9), pos(al, 2, 4.6, 3.85), al, al, 40);
    campo({}, ['d1', 'd2', ...FIG_DOE.filter(k => k !== 'f3')]);
    const T0 = 39.5, kM = ease(t, 39.05, 39.45), kJ = ease(t, 39.65, 40.15);
    const pj = { e: 'alegre', look: 0.4, cabeca: 3, segura: true }, pd = { e: 'alegre', look: -0.45, cabeca: -4, segura: t < T0 + 0.15 };
    P_('jesus', ...J, pj); P_('d4', ...D4P, pd);
    const CD = cestoAt('d4', CESTO5, CESTO5_PEGA, MAO_BAIXO), CJ = cestoAt('jesus', CESTO5, CESTO5_PEGA, MAO_BAIXO), M = CD.clone().lerp(CJ, 0.6).add(V3(0, 0.05, 0));   // (no meio da troca o cesto sobe um pouco: a pega ao alcance das duas mãos)
    const C = t < 39.5 ? CD.clone().lerp(M, kM) : M.clone().lerp(CJ, kJ);
    poeAdereco(CESTO5, C, L, 'c'); cestoItens(L);
    const pe = ptAdereco(CESTO5, ...CESTO5_PEGA[0]), pdir = ptAdereco(CESTO5, ...CESTO5_PEGA[1]);
    const s = kJ, gpJ = ptAdereco(CESTO5, lerp(CESTO5_PEGA[0][0], CESTO5_PEGA[1][0], s), CESTO5_PEGA[0][1]);
    const T_PEGA = 39.1, kr = ease(t, T_PEGA, T_PEGA + 0.35), kl = ease(t, 39.95, 40.3); _acao.push({ k: 'jesus', tipo: 'pegar', desde: T_PEGA });
    const jR = maoC('jesus', 1, gpJ), jL = maoC('jesus', -1, pe);
    let jArms = { ...SOLTO_O, ...(kr < 1 ? angMix(SOLTO_O, { ...SOLTO_O, ...jR }, kr) : jR) };
    if (kl > 0) jArms = umBraco(jArms, angMix(SOLTO_O, { ...SOLTO_O, ...jL }, kl), -1);
    const gpD = ptAdereco(CESTO5, lerp(CESTO5_PEGA[0][0], CESTO5_PEGA[1][0], kM), CESTO5_PEGA[0][1]);
    const dL = maoC('d4', -1, gpD), dR = maoC('d4', 1, pdir), krel = ease(t, 39.05, 39.35), klr = ease(t, T0 + 0.15, T0 + 0.5);
    let dArms = { ...SOLTO_O, ...dL, ...dR };
    if (krel > 0) dArms = umBraco(dArms, angMix({ ...SOLTO_O, ...dR }, SOLTO_O, krel), 1);
    if (klr > 0) dArms = umBraco(dArms, angMix({ ...SOLTO_O, ...dL }, SOLTO_O, klr), -1);
    P_('jesus', ...J, { ...pj, ...jArms }); P_('d4', ...D4P, { ...pd, ...dArms });
    poeAdereco(CESTO5, C, L, 'c'); cestoItens(L);
    if (kr >= 1) segura('cesto', 'jesus', 1, gpJ, '#d8a860'); if (kl >= 1) segura('cesto', 'jesus', -1, pe, '#d8a860');
    if (klr <= 0) segura('cesto', 'd4', -1, gpD, '#d8a860'); if (krel <= 0) segura('cesto', 'd4', 1, pdir, '#d8a860');
    const dono = t < T0 ? 'd4' : 'jesus';
    _dar = { nome: 'cesto', obj: CESTO5.m, dono, destino: CJ, palavra: 40.15, desde: 39.05 };
    _cesto = null;   // (baixo: a regra do peito não se aplica)
  } else if (t < 43.10) {
    // ——— 16 · "olha pro céu, abençoa,": Jesus de perto, a câmera BAIXA no corredor (a água e o céu atrás dele), o cesto BAIXO nas duas mãos (braços retos, cotovelos colados:
    //      regra 133; sem pedra). Em "olha pro céu" ele ERGUE a CABEÇA (os traços sobem; as pupilas no centro: regra 71); em "abençoa" FECHA os olhos (o rosto
    //      erguido: a oração) com o cesto parado nas mãos, e a LUZ desce de fora do quadro ATRÁS dele, contra a água (Deus só como luz: regras 28/80/103/128); depois ele abre os olhos e baixa a cabeça ———
    _cena = '16 abencoa'; _foco = ['jesus']; _alt = 0.25;
    amb('tarde');
    const al = [J[0], 1.0, J[1]]; camMove(t, 40.78, 43.1, pos(al, 0, 4.9, 0.3), pos(al, 0, 4.75, 0.3), al, al, 34);
    const ke = ease(t, 40.82, 41.25) * (1 - ease(t, 42.75, 43.05));
    const MC = MAO_BAIXO;   // (o cesto fica PARADO embaixo: erguê-lo dobrava o cotovelo para fora)
    const pj = { e: t < 40.86 ? 'alegre' : t > 41.84 && t < 42.85 ? 'reverente' : 'serenoN', ergue: ke, queixo: -0.55 * ke, cabeca: -11 * ke, look: -0.5 * ke, segura: true };   // [v110 rev3 · 3] a CABEÇA se inclina para trás e para o lado (o queixo sobe), o rosto em 3/4 para o alto   // (em "abençoa" fecha os olhos, o rosto erguido para o céu: a oração)
    P_('jesus', ...J, pj); const arms = cesto5Em('jesus', null, L, undefined, MC); P_('jesus', ...J, { ...pj, ...arms }); cesto5Em('jesus', null, L, undefined, MC);
    _luzJ = ease(t, 41.85, 42.3) * (1 - ease(t, 42.55, 43.0));
  } else if (t < 44.25) {
    // ——— 17a · "parte e entrega": INSERT 2D DESENHADO (regras 127/177: nada de zoom do cartão). As mãos de Jesus, à frente do peito, PARTEM o pão (o miolo para a câmera,
    //      sem migalhas); em "entrega" as mãos em concha de André entram e a metade POUSA nelas NA palavra (regras 32/40/47) ———
    _cena = '17a parte'; _foco = []; _alt = 0; _insert = true;
    amb('tardeC');
    const al = [J[0], 1.0, J[1]]; camAt(pos(al, 0, 4.8, 0.3), al, 34);
    insertPao109(t); insertPoe();
    _obj = ['o pão partido', () => _ins2d ? _ins2d.objH / 1920 : 0]; _objMin = 0.10;
  } else if (t < 45.08) {
    // ——— 17b · "pros discípulos": [v110 rev4] os três discípulos com Jesus, numa linha; Jesus e André seguram cada um a sua METADE no PEITO (uma mão logo abaixo do queixo,
    //      a ≥ 3% da barba, o cotovelo junto do corpo: regras 4/133/197/199; a outra solta); Tiago e João de mãos vazias; o cesto no CHÃO ———
    _cena = '17b discipulos'; _foco = ['jesus', 'd4']; _alt = 0.25;
    amb('tardeC');
    const al = [(J[0] + D4P[0]) / 2, 0.95, J[1]]; camMove(t, 44.25, 45.08, pos(al, -1.5, 8.55, 1.3), pos(al, -1.5, 8.5, 1.3), al, al, 42);
    _grupo = { nome: 'discípulos', ks: DISC, n: 3, cabecas: true };
    const kv = ease(t, 44.88, 45.06);   // (em "irem" os discípulos já se viram para o povo)
    const PEITO_D = { ...BOCA_ESPERA }, PEITO_E = { ...SOLTO_O, ...ikRamo(-1, 300, 520, -1) };   // (a direita / a esquerda no peito)
    const QUAD = { ...SOLTO_O, ...ikBaixo(-1, 196, 648) };   // (só para o ?teste=maoQuadrilObjeto: a metade no QUADRIL com o cotovelo para fora, como na rev3)
    const qd = TESTE === 'maoQuadrilObjeto';
    // [v110 rev5 · regras 107/199] Jesus segura a metade BAIXA, o braço esquerdo reto e relaxado junto do corpo (longe do cabelo/barba compridos; queixo normal)
    const BAIXO_E = { ...SOLTO_O, ...ikBaixo(-1, 226, 690) }, mb = TESTE === 'maoBarbaQueixo';   // (?teste=maoBarbaQueixo: a pose da rev4, a mão no peito com o queixo −0,45)
    // [v110 rev6 · regra 140] a FRONTEIRA da V8b: ?teste=maoBarba285 põe a mão a ~2,85% da barba desenhada (precisa FALHAR) e ?teste=maoBarba320 a ~3,2% (controle: PASSA);
    //   window.__mbV (só depuração) varre a altura da mão
    const mbV = TESTE === 'maoBarba285' ? MB_V285 : TESTE === 'maoBarba320' ? MB_V320 : (typeof window.__mbV === 'number' ? window.__mbV : null);
    poe({ jesus: { e: 'alegre', look: 0.5, cabeca: 4, queixo: mb || mbV !== null ? -0.45 : 0, segura: true, ...(qd ? QUAD : mb ? PEITO_E : mbV !== null ? { ...SOLTO_O, ...ikRamo(-1, 300, mbV, -1) } : BAIXO_E) },

      d1: { e: 'alegre', look: lerp(0.4, -0.5, kv), cabeca: lerp(3, -4, kv) }, d3: { e: 'alegre', look: lerp(-0.3, 0.5, kv), cabeca: lerp(-3, 4, kv) } }, ['jesus', 'd1', 'd3'],
      k => ({ jesus: J, d1: [J[0] - 0.77, J[1] + 0.05], d3: [D4P[0] + 0.78, D4P[1] - 0.05] })[k]);   // (os quatro numa linha: ninguém atrás de ninguém)
    P_('d4', ...D4P, { e: 'alegre', look: lerp(-0.5, 0.55, kv), cabeca: lerp(-4, 4, kv), segura: true, ...PEITO_D });
    const f = V3(0, 0, 1).applyQuaternion(cam.quaternion);
    for (const [k, A, px, sd] of [['jesus', MEIA_J[0], 70, -1], ['d4', MEIA_J[1], 242, 1]]) { const P = frente(maoW(k, sd), 0.02);
      ancora(A, px, PAO_C[1], P.clone().addScaledVector(f, 0.05), L); segura('metade', k, sd, P, '#d89a4a'); }
    if (TESTE === 'entregaEscondida') _dar = { nome: 'metade', obj: MEIA_J[0].m, dono: 'jesus', recebe: 'd1', destino: maoW('jesus', -1), palavra: 44.6, desde: 44.3 };   // (a passagem 3D de mão em mão da rev3: a metade pequena entre as mãos)
    ancora(CESTO5, 150, 165, V3(J[0] + 0.32, 0.02, J[1] + 0.3), L, 'c'); cestoItens(L, () => 0, 3);
  } else if (t < 46.20) {
    // ——— 17c · "irem distribuindo.": [v110 rev4 · regras 32/121/127/177] INSERT 2D DESENHADO no peito de TIAGO (d1, de três-quartos, o manto azul dele): as mãos dele em
    //      CONCHA no PEITO; a mão esquerda de Jesus vem de CIMA com a metade (grande, o miolo para a câmera) e a POUSA nelas; a mão de Jesus abre DE LADO e sobe;
    //      depois Tiago se VIRA para ir distribuir (as mãos com o pão saem para a direita). Nada de mãos se encontrando no meio (aperto de mão) ———
    _cena = '17c passa'; _foco = []; _alt = 0; _insert = true;
    amb('tardeC');
    const al = [J[0], 1.0, J[1]]; camAt(pos(al, 0, 4.8, 0.3), al, 34);
    insertTiago(t); insertPoe();
    _obj = ['a metade do pão', () => _ins2d ? _ins2d.objH / 1920 : 0]; _objMin = 0.10;
  } else if (t < 48.52) {
    // ——— 18 · "e o mais doido é que todo mundo come": de cima e de PERTO (≥ 35°), o bloco da direita ajoelhado na relva come: cada um leva o pão à BOCA e ele aparece
    //      MORDIDO (como no 107: sem migalhas); a mulher da frente morde em "come" ———
    _cena = '18 come'; _foco = ['f8']; _alt = 0.25;
    amb('tarde');
    const al = [1.2, 0.4, 0.9]; camMove(t, 46.2, 48.52, pos(al, 1, 3.6, 3.5), pos(al, 0, 3.55, 3.45), al, al, 40);
    _grupo = { nome: 'todo mundo', ks: FIGS, n: 3, cabecas: true };
    const W = { f8: 48.16, f5: 46.75, fa: null };   // (a mulher e o menino da frente, de perto; a mulher de trás mais alta na tela: ninguém cobre ninguém)
    const p = {}; for (const k of Object.keys(W)) p[k] = W[k] === null ? noColo(k) : comendo(k, W[k]);
    poe(p, Object.keys(W), k => ({ f5: [0.8, 0.9], f8: [1.6, 0.9], fa: [1.13, -0.75] })[k]);   // (a da frente nos lugares do campo; a de trás ENTRE eles)
    _comem = Object.keys(W).filter(k => cards[k].m.visible); _come = [{ k: 'f8', palavra: 48.16 }];
  } else if (t < 49.86) {
    // ——— 19 · "e fica satisfeito,": de cima e de perto, a velha e o menino ajoelhados mordem o pão e SORRIEM, satisfeitos ———
    _cena = '19 satisfeito'; _foco = ['fc']; _alt = 0.25;
    amb('tardeC');
    const al = [(LF.fb[0] + LF.fc[0]) / 2, 0.4, LF.fb[1]]; camMove(t, 48.52, 49.86, pos(al, -1, 3.6, 3.5), pos(al, 0, 3.55, 3.45), al, al, 40);
    const W = { fb: 48.99, fc: 49.3 };
    const p = {}; for (const k of Object.keys(W)) p[k] = comendo(k, W[k]);
    poe(p, ['fb', 'fc'], k => ({ fb: [-1.6, 0.9], fc: [-0.8, 0.9] })[k]);
    _comem = ['fb', 'fc'].filter(k => cards[k].m.visible); _come = [{ k: 'fb', palavra: 48.99 }];
  } else if (t < 53.28) {
    // ——— 20 · "e ainda juntam doze cestos cheios de sobra.": ao lado do campo, onze cestos CHEIOS (o monte de pedaços por cima da borda) no capim, e Pedro chega com o
    //      DÉCIMO SEGUNDO; em "doze cestos" os doze à vista, separados (regras 134/179); os discípulos de PERTO atrás deles, maravilhados ———
    _cena = '20 doze'; _foco = ['d3', 'd4', 'd1']; _alt = 0.25;
    amb('tarde');
    const al = [GX, 0.7, GZ - 0.15]; camMove(t, 49.86, 53.28, pos(al, 2, 4.9, 3.8), pos(al, 0, 4.8, 3.75), al, al, 40);
    const D1 = [GX + 0.75, GZ - 1.6], kd = clamp((t - 49.9) / 0.9), xd = [D1[0], lerp(GZ - 2.4, D1[1], kd)];   // Pedro vem da praia (de trás) com o 12º
    poe({ d3: { e: 'choque', look: 0.3, cabeca: 3 }, d4: { e: 'choque', look: 0.2, cabeca: 2 } }, ['d3', 'd4'], k => ({ d3: [GX - 0.75, GZ - 1.6], d4: [GX, GZ - 1.6] })[k]);
    const pd = { e: 'alegre', look: -0.4, cabeca: -4, segura: true, ...(kd > 0 && kd < 1 ? passo(t, 6.2) : {}) };
    cestosChao(11, L);
    P_('d1', ...xd, pd);
    const P12 = [[62, 92], [238, 92]], M12 = MAO_BAIXO;   // o 12º cesto BAIXO, os braços quase retos
    const C12 = () => { const Pa = poseCartao('d1', ...M12[0]), Pb = poseCartao('d1', ...M12[1]), up = V3(0, 1, 0).applyQuaternion(cam.quaternion); return frente(Pa.clone().lerp(Pb, 0.5), 0.05).addScaledVector(up, (P12[0][1] - 100) * 0.0016); };
    P_('d1', ...xd, { ...pd, ...SOLTO_O, ...ikG(-1, ...M12[0]), ...ikG(1, ...M12[1]) });
    poeAdereco(CESTOS12[11], C12(), L, 'c'); segura('cesto', 'd1', -1, poseCartao('d1', ...M12[0]), '#d8a860'); segura('cesto', 'd1', 1, poseCartao('d1', ...M12[1]), '#d8a860');
    _grupo = { nome: 'discípulos', ks: DISC, n: 3, cabecas: true };
    if (t >= 50.6 && t < 52.1) { _conta = [{ nome: 'cestos', n: 12, objs: CESTOS12.map(a => a.m) }]; _contaPal = true; }
  } else if (t < 55.65) {
    // ——— 21a · "tipo assim… são uns cinco mil": o plano ABERTO (sem verbo de ação): de cima, do lado de fora, a multidão INTEIRA sentada na relva em grupos, cada um com
    //      o seu pão; Jesus e os discípulos lá no fundo, junto do lago (regras 113/156) ———
    _cena = '21a cinco mil'; _foco = []; _alt = 0;
    amb('tarde');
    const al = [0, 0.3, 0.2]; camMove(t, 53.28, 55.65, pos(al, 0, 10.4, 8.6), pos(al, 0, 10.1, 8.4), al, al, 50);   // [v110 rev3] mais aberta: cabem mais fileiras
    _grupo = { nome: 'homens', ks: HOMENS, n: 4, cabecas: true };
    const p = {}; for (const k of [...FIGS, 'doente']) p[k] = noColo(k);
    poe({ ...p, jesus: { e: 'serenoN' }, d1: { e: 'alegre' }, d2: { e: 'serenoN' }, d4: { e: 'choque' } }, inteiros(['jesus', 'd1', 'd2', 'd4', ...ABERTO, 'g1', 'g2', 'g3', 'g5', 'g6'], POSA), POSA);   // [v110 rev3] QUATRO fileiras (a 4ª entre a 3ª e a 5ª) para "cinco mil"   // (João e o curado ficariam atrás de alguém: entram no 23/24)
    _comem = [...FIGS, 'doente'].filter(k => cards[k].m.visible);
  } else if (t < 56.84) {
    // ——— 21b · "homens comendo,": de cima e de perto, três HOMENS ajoelhados comem (a mordida em "comendo") ———
    _cena = '21b comendo'; _foco = ['f7', 'f9']; _alt = 0.25;
    amb('tarde');
    const al = [1.2, 0.4, -1.75]; camMove(t, 55.65, 56.84, pos(al, 180, 3.8, 3.6), pos(al, 180, 3.85, 3.65), al, al, 40);
    _grupo = { nome: 'homens', ks: HOMENS, n: 3, cabecas: true };
    const W = { f7: 56.12, f9: 48.99, f6: 48.99 };
    const p = {}; for (const k of Object.keys(W)) p[k] = comendo(k, W[k]);
    poe(p, Object.keys(W), k => ({ f7: [0.75, -1.9], f9: [1.65, -1.9], f6: [1.2, -0.3] })[k]);   // (os da frente nos lugares do campo; o velho ENTRE eles, atrás)
    _comem = Object.keys(W).filter(k => cards[k].m.visible); _come = [{ k: 'f7', palavra: 56.12 }];
  } else if (t < 58.74) {
    // ——— 22 · "fora mulheres e crianças,": de cima e de perto, as MULHERES e as CRIANÇAS ajoelhadas, cada uma com o pão, sorriem ———
    _cena = '22 mulheres'; _foco = ['fc']; _alt = 0.25;
    amb('tarde');
    const al = [-1.2, 0.4, 0.9]; camMove(t, 56.84, 58.74, pos(al, 10, 3.6, 3.3), pos(al, 10, 3.65, 3.35), al, al, 40);
    _grupo = { nome: 'mulheres e crianças', ks: MULHERES_CRI, n: 3, cabecas: true };
    const W = { fb: null, fc: null, f4: null };
    const p = {}; for (const k of Object.keys(W)) p[k] = comendo(k, W[k] ?? 48.99);
    poe(p, Object.keys(W), k => ({ fb: [-1.6, 0.9], fc: [-0.8, 0.9], f4: [-1.52, -0.4] })[k]);   // (a de trás ENTRE as duas)
    _comem = Object.keys(W).filter(k => cards[k].m.visible);
  } else if (t < 60.84) {
    // ——— 23 · "e fica aquele silêncio interno de": Pedro e João, junto dos cestos, olham as sobras em SILÊNCIO, maravilhados (a boca fechada, sem sorriso aberto) ———
    _cena = '23 silencio'; _foco = ['d1', 'd3']; _alt = 0.25;
    amb('tardeC');
    const al = [GX + 0.1, 0.7, GZ - 0.6]; camMove(t, 58.74, 60.84, pos(al, -8, 6.4, 3.4), pos(al, -6, 6.25, 3.35), al, al, 40);   // [v110 rev2] mais longe e mais alta: a fileira da frente dos cestos inteira
    cestosChao(12, L);
    poe({ d1: { e: 'serenoN', look: -0.3, cabeca: -3, queixo: 0.3 }, d3: { e: 'serenoN', look: 0.3, cabeca: 3, queixo: 0.3 } }, ['d1', 'd3'], k => ({ d1: [GX + 0.65, GZ - 1.55], d3: [GX - 0.5, GZ - 1.7] })[k]);
  } else {
    // ——— 24 · '"como isso acabou de acontecer?".': o plano FINAL com TODOS (regra 156): do lado do lago, de cima, Jesus na frente, sereno; os quatro discípulos ao lado
    //      dele; o DOENTE curado ajoelhado com o pão; o povo sentado com o pão nas fileiras atrás; a câmera se AFASTA devagar ———
    _cena = '24 final'; _foco = ['jesus']; _alt = 0.12;   // (o plano final é ABERTO, com todos: Jesus a ~12% da altura; a frase não tem verbo de ação)
    amb('tarde');
    const al = [0.42, 0.5, -1.8]; camMove(t, 60.84, DUR, pos(al, 180, 9.6, 7.8), pos(al, 180, 9.8, 8.0), al, al, 50);
    _grupo = { nome: 'povo', ks: FIGS, n: 6, cabecas: true };
    const p = {}; for (const k of [...FIGS, 'doente']) p[k] = noColo(k);
    // [v110 rev3 · 2 · regra 156] TODOS os vistos nos closes: as fileiras 1 e 3 nos lugares; os da fileira 2 (f3, f4, fa, f6) sentam na fileira de TRÁS (z 3,7),
    //   nas vagas do meio (a fileira 2 entre a 1 e a 3 encostaria as mãos nas cabeças); sem filtro de quem cabe: a câmera abre até todos caberem
    const FIN = { f3: [-1.8, 3.7], f4: [-2.85, 3.7], fa: [0.75, 3.7], f6: [1.8, 3.7], gc: [2.85, 3.7] }, PF = k => FIN[k] || (FIGS.includes(k) ? [POS[k][0] * 1.2, POS[k][1]] : POS[k]);
    poe(p, [...FIGS.filter(k => [-1.9, 0.9].includes(LF[k][1])), ...Object.keys(FIN)], PF);
    const ZF = -4.4, PD = { jesus: [J[0], ZF], d1: [-0.8, ZF], d4: [0.8, ZF], d3: [1.6, ZF], d2: [2.4, ZF], doente: [-1.7, ZF] };   // (uma linha só, um passo à frente do povo: ninguém atrás de ninguém)   // (uma linha só na frente do povo: ninguém atrás de ninguém)
    poe({ jesus: { e: 'serenoN', look: 0, cabeca: 0 }, d1: { e: 'serenoN', look: 0.3, cabeca: 3 }, d4: { e: 'alegre', look: -0.3, cabeca: -3 }, d2: { e: 'alegre', look: 0.4, cabeca: 3 },
      d3: { e: 'serenoN', look: -0.4, cabeca: -3 }, doente: { ...p.doente, look: -0.55, cabeca: -5 } }, Object.keys(PD), k => PD[k]);
    _comem = [...FIGS, 'doente'].filter(k => cards[k].m.visible);
  }
  if (TESTE) testeQuebra(TESTE, t);
  // [regra 198] todo efeito PRESO a um cartão vem DEPOIS do P_ (com a posição DESTE quadro): a coluna da bênção atrás de Jesus, a luz da cura atrás do doente e as faíscas da mão
  if (_luzJ !== null && _luzJ > 0.001 && cards.jesus.m.visible) colunaJ('jesus', _luzJ);
  if (_cura && _cura.o > 0.001) luzCura(_cura.k, _cura.o);
  if (_faisca) faiscasCura(t);
  if (MOLDURA.visible) moldura(true);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// ═════════ [095] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…) ═════════
let _pares = [], _po = [];
function auditoria095(res, vis) {
  // (B3 · regras 3/183, de 087/091) a PALMA aberta (as pontas dos dedos, 64 px acima do punho) nunca entra na cabeça nem na BARBA do próprio personagem
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.palmas || !po.arms) continue; const T0 = poseCartao(k, 300, 448), T1 = poseCartao(k, 300, 548), m3 = Math.abs(proj(T0.x, T0.y, T0.z)[1] - proj(T1.x, T1.y, T1.z)[1]) / 2, px3 = 0.03 / Math.max(1e-6, m3) * 100;
    for (const sd of [-1, 1]) { if (!(po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd'))) continue; const [u, v] = bracoPos(po.arms, sd).mao, vt = v - 64 * (po.palmasK ?? 1), lim = ELENCO[k].barba ? 448 + px3 : 430;
      if (Math.abs(u - 300) < 165 && vt < lim) { res.caixas.push(`PALMA de ${k} na cabeça/barba (ponta dos dedos em v ${vt.toFixed(0)} < ${lim.toFixed(0)})`); break; } } }
  // (E1 · regras 116/139, de 087) ESTRELAS a ≥ 3% da altura acima do topo de qualquer cabeça na tela (nunca encostadas: viram coroa)
  for (const m of _estrelas) { const q = proj(m.position.x, m.position.y, m.position.z); if (q[2] >= 1) continue;
    for (const [k] of vis) { const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]);
      if (Math.abs(q[0] - qf[0]) < r + 0.06 && q[1] - qt[1] < 0.06 && q[1] > qf[1] - 0.1) { res.caixas.push(`ESTRELA encostada na cabeça de ${k} (vira coroa)`); break; } } }
  // ——— de 088 ———
  // (C3 · regra 6) quem a frase CITA: inteiro no quadro e com o ROSTO livre (nenhum cartão na frente dele) = senão ERRO
  for (const [a, b, ks] of CITA) if (_t >= a && _t < b) for (const k of ks) { const c = cards[k];
    if (!c.m.visible) { res.caixas.push(`CITADO ${k} não está na tela`); continue; }
    let fora = false; for (const u of [80, 520]) for (const v of [150, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || (Math.abs(q[1]) > 1 && v === 150)) fora = true; }
    if (fora) res.caixas.push(`CITADO ${k} cortado pela borda`);
    const quem = atrasDeCartao(rostoCartao(k), vis.filter(([o]) => o !== k)); if (quem) res.caixas.push(`CITADO ${k} com o rosto escondido atrás de ${quem}`); }
  // (C4 · regras 121/185) a MÃO de um a < 8% da largura do COTOVELO/antebraço de outro que está NA FRENTE dele = braços enganchados (fora de abraço/toque/entrega)
  if (!_toques.length && !_abraco && !_dar) for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue;
    for (const sd of [-1, 1]) { const Hm = poseCartao(k, ...bracoPos(po.arms, sd).mao), a = proj(Hm.x, Hm.y, Hm.z); if (a[2] >= 1 || Hm.y < 0.75) continue;
      for (const [o] of vis) { const pq = _pose[o]; if (o === k || !pq || !pq.arms) continue;
        for (const so of [-1, 1]) { const bo = bracoPos(pq.arms, so), pts = [bo.cot, [(bo.cot[0] + bo.mao[0]) / 2, (bo.cot[1] + bo.mao[1]) / 2]];
          for (const [u, v] of pts) { const Q = poseCartao(o, u, v), q = proj(Q.x, Q.y, Q.z), d = Math.hypot(a[0] - q[0], (a[1] - q[1]) * H / W) / 2;
            if (d < 0.08 && Math.abs(u - 300) > 60 && cam.position.distanceTo(cards[o].m.position) < cam.position.distanceTo(cards[k].m.position) - 0.05) { res.caixas.push(`MÃO de ${k} a ${(d * 100).toFixed(1)}% do braço de ${o} (braços enganchados)`); break; } } } } } }
  // (A1 · regras 2/14) CARTÃO que APARECE ou SOME de um quadro para o seguinte DENTRO do mesmo plano = ERRO (entrar/sair se vê acontecendo)
  { const vs = vis.map(([k]) => k).sort().join(','), A = _visAnt;
    if (A && Math.abs(_t - A.t) <= 0.001) res.caixas.push(...A.err);
    else { const err = [];
      if (A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) { const a = new Set(A.vs.split(',').filter(Boolean)), b = new Set(vs.split(',').filter(Boolean));
        for (const k of b) if (!a.has(k)) err.push(`CARTÃO ${k} SURGE de um quadro para o outro no plano ${_cena}`);
        for (const k of a) if (!b.has(k)) err.push(`CARTÃO ${k} SOME de um quadro para o outro no plano ${_cena}`); }
      _visAnt = { t: _t, cena: _cena, vs, err }; res.caixas.push(...err); } }
  // ——— de 090 ———
  // (P · regras 4/82/183) MÃO NO PEITO: depois de 'desde', a mão esquerda está NO peito (u 235–365, v 440–540), a ≥ 2/3 da distância do cinto (v 610) ao QUEIXO REAL da pose,
  //   e DEITADA (sem palma vertical: "oi"/"juro")
  if (_maoPeito && _t >= _maoPeito.desde) { const po = _pose[_maoPeito.k]; if (po && cards[_maoPeito.k].m.visible) { const [u, v] = bracoPos(po.arms, -1).mao;
    if (u < 235 || u > 365 || v < 440 || v > 540) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} fora do peito (u ${u.toFixed(0)}, v ${v.toFixed(0)})`);
    { const queixo = 430 + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0), fr = (610 - v) / (610 - queixo);
      if (fr < 2 / 3) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} baixa: ${fr.toFixed(2)} da distância do cinto ao queixo (< 2/3)`); }
    if (po.palmas) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} com a palma VERTICAL (lê "oi"/"juro": regra 183)`); } }
  // ——— [095] ———
  // (Q1 · regra 16) o ALQUEIRE só sai do lugar PELA MÃO: fora da base (> 1 cm) sem a mão de Paulo no pegador (≤ 2,5% da largura) = ERRO
  if (visivel(ALQ)) { const fora = ALQ.position.y > BQ_H + 0.01; if (fora) { const sg = _segura.find(s => s.nome === 'alqueire'); let ok = false;
      if (sg && cards[sg.dono].m.visible && _pose[sg.dono]) { const Hm = poseCartao(sg.dono, ...bracoPos(_pose[sg.dono].arms, sg.sd).mao), a = proj(Hm.x, Hm.y, Hm.z), G = ALQ_PEGA(), b = proj(G.x, G.y, G.z); ok = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2 <= 0.025; }
      if (!ok) res.caixas.push('ALQUEIRE fora do lugar SEM a mão no pegador (regra 16)'); }
    // (Q2) enquanto COBRE, a chama fica escondida dentro dele (o alqueire assenta no banquinho e a lamparina está debaixo dele)
    if (_alq && _alq.coberto && LAMPA.visible) { const F = chamaW(), lx = Math.hypot(F.x - ALQ.position.x, F.z - ALQ.position.z); if (lx > 0.15 || F.y > ALQ.position.y + ALQ_H - 0.02) res.caixas.push('MISTÉRIO: a chama aparece com o alqueire cobrindo'); } }
  // (Q3 · regras 13/46) BRILHO DO PEITO ("Cristo em vocês"): o brilho de k existe e fica ATRÁS do cartão dele (mais longe da câmera, na direção do olhar)
  { const fw = cam.getWorldDirection(new THREE.Vector3()), pr = P => P.clone().sub(cam.position).dot(fw);
    for (const k of new Set(_brilhoPeito)) { if (!cards[k].m.visible) continue; const gs = GLOWS.filter(g => g.visible && g.userData.dono === k);
      if (!gs.length) res.caixas.push(`BRILHO DO PEITO de ${k} sumiu`);
      for (const g of gs) if (pr(g.position) < pr(cards[k].m.position) + 0.03) { res.caixas.push(`BRILHO DO PEITO de ${k} NA FRENTE do cartão (regra 13)`); break; } } }
  // (Q4 · regras 34/133 + conteúdo) o CESTO pesado: corpo inclinado ≤ 12°, nada de cara de dor, as duas mãos à frente do PEITO (v 480–540), cada uma do seu lado do meio
  if (_cesto && cards[_cesto.k].m.visible) { const po = _pose[_cesto.k];
    if (Math.abs(po.lean || 0) > 12) res.caixas.push(`CESTO: corpo inclinado ${Math.abs(po.lean).toFixed(0)}° > 12° (regra 34)`);
    if (DOR.includes(po.e) || ['chora', 'falaChora', 'angustia', 'grita', 'panico'].includes(po.e)) res.caixas.push(`CESTO carregado com cara de DOR ('${po.e}'): esforço sem dor`);
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (v < 480 || v > 540) { res.caixas.push(`CESTO fora do peito: mão ${sd < 0 ? 'esquerda' : 'direita'} em v ${v.toFixed(0)} (regra 133)`); break; } if ((u - 300) * sd < 20) { res.caixas.push('CESTO: mão passa da linha do meio'); break; } } }
  // (Q5 · regras 189/193) ROSTO COBERTO para TODOS os cartões visíveis (não só os do _grupo): o rosto de quem está atrás não cai na cabeça (com capuz) de quem está na frente
  { const vv = vis.map(([k]) => k);
    const pc = (k, dv, r) => { const F = rostoCartao(k, 0, dv), q = proj(F.x, F.y, F.z), m = cards[k].m, an = yawDe(m), G = F.clone().add(V3(r * m.scale.x * Math.cos(an), 0, -r * m.scale.x * Math.sin(an))), qg = proj(G.x, G.y, G.z); return [q, Math.hypot((qg[0] - q[0]) * W / 2, (qg[1] - q[1]) * H / 2)]; };
    for (const a of vv) for (const b of vv) { if (a === b) continue; const da = cam.position.distanceTo(cards[a].m.position), db = cam.position.distanceTo(cards[b].m.position); if (da >= db) continue;
      const [qa, ra] = pc(a, -40, 0.27), [qb, rb] = pc(b, 10, 0.16); if (qa[2] >= 1 || qb[2] >= 1 || Math.abs(qb[0]) > 1.05) continue;   /* rosto fora da tela não se vê */ const d = Math.hypot((qa[0] - qb[0]) * W / 2, (qa[1] - qb[1]) * H / 2);
      if (d < ra + rb) res.caixas.push(`ROSTO de ${b} coberto pela cabeça de ${a} (todos os cartões: ${d.toFixed(0)} px < ${(ra + rb).toFixed(0)})`);
      // [v96 rev 2 · de 092-rico-lazaro] a CABEÇA INTEIRA de quem está na frente (orelhas: raio 0,30 m; + 0,05 com turbante, capuz ou véu) não encosta nas BOCHECHAS de quem está
      //   atrás (raio 0,22 m), para QUALQUER par de cartões visíveis: orelha ou bochecha cobertas reprovam
      const extra = D => (D.turbante || D.capuz || D.veu) ? 0.08 : 0;
      const [qa2, ra2] = pc(a, 0, 0.30 + extra(ELENCO[a])), [qb2, rb2] = pc(b, 0, 0.22), d2 = Math.hypot((qa2[0] - qb2[0]) * W / 2, (qa2[1] - qb2[1]) * H / 2);
      if (d2 < ra2 + rb2) res.caixas.push(`ROSTO de ${b}: bochecha/orelha coberta pela cabeça de ${a} (${d2.toFixed(0)} px < ${(ra2 + rb2).toFixed(0)}) [regra 193]`);
      // [v96 rev 2] e o contrário: o VÉU/TURBANTE de quem está ATRÁS (cabeça 0,30 m + 0,08) não encosta na ORELHA de quem está na frente (cabeça 0,30 m) — lê como véu sobre a orelha
      if (extra(ELENCO[b])) { const [qa3, ra3] = pc(a, 0, 0.30), [qb3, rb3] = pc(b, 0, 0.30 + extra(ELENCO[b])), d3 = Math.hypot((qa3[0] - qb3[0]) * W / 2, (qa3[1] - qb3[1]) * H / 2);
        if (d3 < ra3 + rb3 && Math.abs(qb3[0]) < 1.05) res.caixas.push(`ORELHA de ${a} encostada no véu/turbante de ${b} (${d3.toFixed(0)} px < ${(ra3 + rb3).toFixed(0)}) [regra 193]`); } } }
  // (Q6 · regra 13) a LUZ DA LAMPARINA nunca na FRENTE de um rosto: brilho mais perto da câmera que o rosto e dentro da caixa dele na tela = ERRO
  if (LAMPA.visible) for (const [k] of vis) { const F = rostoCartao(k), s = cards[k].m.scale.x, fr = 0.26 * s, a = yawDe(cards[k].m), ax = Math.cos(a), az = -Math.sin(a), dF = cam.position.distanceTo(F);
    for (const g of POOLS.q) { if (!g.visible || g.userData.dono || g.material.opacity < 0.05 || cam.position.distanceTo(g.position) > dF - 0.02) continue;   /* só a luz da LAMPARINA (o brilho de peito de cada um é medido pelo rosto clareado) */ const lx = (g.position.x - F.x) * ax + (g.position.z - F.z) * az, ly = g.position.y - F.y, rg = 0.25 * g.scale.x;
      if (Math.abs(lx) < fr + rg && Math.abs(ly) < fr + rg * (g.scale.y / g.scale.x)) { res.caixas.push(`LUZ da lamparina na frente do rosto de ${k}`); break; } } }
  // (Q7 · regra 14) nada TRANSLÚCIDO: todo cartão visível com opacidade 1 (o rosto que "aparece" muda de COR, nunca de transparência)
  for (const [k, c] of vis) if (c.m.material.opacity < 0.999) res.caixas.push(`${k} TRANSLÚCIDO (opacidade ${c.m.material.opacity.toFixed(2)})`);
  // ——— [v96 revisão] ———
  // (R6 · regras 188/189/193, revisão v96 3) CABEÇAS PELO DESENHO: o contorno da cabeça DESENHADA de cada cartão (toon2: cabeça 150 × 140 em (300, 275), ORELHAS até u 130/470,
  //   o contorno de tinta, BARBA até v 452, CABELO COMPRIDO até u 116/484 e v 470, CAPUZ até u 104/496 e v 94, TURBANTE até v 58), como elipse no cartão projetada na tela;
  //   entre os contornos de QUALQUER par de cartões visíveis tem de haver um vão de ≥ 1% da largura (10,8 px)
  { const lista = vis.map(([k]) => k).filter(k => !(_pose[k] || {}).luz).map(k => [k, cabecaTela(k)]).filter(([, e]) => e && e.q[2] < 1 && Math.abs(e.q[0]) < 1.1);
    for (let i = 0; i < lista.length; i++) for (let j = i + 1; j < lista.length; j++) { const [a, A] = lista[i], [b, Bc] = lista[j], dx = (Bc.px[0] - A.px[0]), dy = (Bc.px[1] - A.px[1]), d = Math.hypot(dx, dy);
      const rr = (E, cx, cy) => { const c = cx / Math.max(d, 1e-6), s = cy / Math.max(d, 1e-6); return 1 / Math.sqrt((c * c) / (E.ax * E.ax) + (s * s) / (E.ay * E.ay)); };
      const vao = d - rr(A, dx, dy) - rr(Bc, dx, dy);
      if (DBG_MC && _cena.startsWith('26')) (window.VAO26 = window.VAO26 || []).push([a, b, vao]);
      if (vao < 0.01 * W) res.caixas.push(`CABEÇAS DESENHADAS de ${a} e ${b} com vão de ${vao.toFixed(0)} px (< ${(0.01 * W).toFixed(0)} px = 1% da largura) [regras 188/193]`); } }
  // (R1 · regras 109/120) ARESTA vertical de CASA sobre a cabeça: a aresta à vista (com uma face adjacente virada para a câmera), atrás do cartão, cruzando a altura do topo da
  //   cabeça na tela a menos de 2% da largura do contorno da cabeça = parece fio de marionete ou chapéu
  if (_fora) for (const [x, z, w, hh, d, Gc] of CASAS_A) for (const sx of [-1, 1]) for (const sz of [-1, 1]) { if (Gc && !visivel(Gc)) continue; const ex = x + sx * w / 2, ez = z + sz * d / 2;
    const vx = cam.position.x - (x + sx * w / 2), vz = cam.position.z - (z + sz * d / 2), fxv = sx * (cam.position.x - (x + sx * w / 2)) > 0, fzv = sz * (cam.position.z - (z + sz * d / 2)) > 0; if (!fxv && !fzv) continue;
    const qa = proj(ex, 0, ez), qb = proj(ex, hh + 0.2, ez); if (qa[2] >= 1 || qb[2] >= 1) continue;
    for (const [k, c] of vis) { const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;
      if (cam.position.distanceTo(V3(ex, T.y, ez)) < cam.position.distanceTo(T)) continue;
      const y0 = Math.min(qa[1], qb[1]), y1 = Math.max(qa[1], qb[1]); if (qt[1] <= y0 || qt[1] >= y1) continue;
      const xe = qa[0] + (qb[0] - qa[0]) * (qt[1] - qa[1]) / (qb[1] - qa[1]), r = Math.abs(qe[0] - qf[0]);
      if (Math.abs(qf[0]) > 1 || Math.abs(xe) > 1) continue;   /* só o que está NA TELA */
      if (Math.abs(xe - qf[0]) < r + 0.04) { res.caixas.push(`ARESTA de casa (${x.toFixed(1)}, ${z.toFixed(1)}) sobre a cabeça de ${k} (regra 109)`); break; } } }
  // (R2 · regras 3/132) MÃO ERGUIDA (acima do ombro) a menos de 3% da largura do contorno da própria cabeça/barba (fora do bracoFrente)
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.frente) continue; const F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.hypot(qe[0] - qf[0], (qe[1] - qf[1]) * H / W) / 2;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (v >= 455) continue; const Hm = poseCartao(k, u, v), a = proj(Hm.x, Hm.y, Hm.z), d = Math.hypot(a[0] - qf[0], (a[1] - qf[1]) * H / W) / 2;
      if (d - r < 0.03) { res.caixas.push(`MÃO de ${k} a ${((d - r) * 100).toFixed(1)}% da própria cabeça/barba (< 3%)`); break; } } }
  // (R3 · regras 6/10/26) quem ENTRA pela borda (_entra): só pode estar cortado ANTES de 'ate'; a partir dali, inteiro no quadro (o deslocamento ≥ 1/3 é o r.partida do audit.mjs)
  if (_entra && _t >= _entra.ate) for (const k of _entra.ks) { if (!cards[k].m.visible) { res.caixas.push(`ENTRADA: ${k} não chegou`); continue; } let fora = false;
    for (const u of [80, 520]) for (const v of [150, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora = true; }
    if (fora) res.caixas.push(`ENTRADA: ${k} ainda cortado pela borda depois de ${_entra.ate}`); }
  // (R4 · esforço) as GOTAS DE SUOR ficam na PELE da testa: entre a linha do cabelo e as sobrancelhas (v 226–252) e dentro da largura da testa (|u − 300| ≤ 70)
  if (_suor) for (const [u, v] of _suor.pts) if (v < 226 || v > 252 || Math.abs(u - 300) > 70) { res.caixas.push(`SUOR fora da pele da testa (u ${u}, v ${v})`); break; }
  // (R5 · regra 188, revisão v96) MÃO NO OMBRO: no DESENHO do outro, a mão fica no alto do ombro (v ≤ 490), nunca no braço
  if (_ombro && cards[_ombro.quem].m.visible && _ombro.outro) { const Hm = poseCartao(_ombro.quem, ...bracoPos(_pose[_ombro.quem].arms, _ombro.sd).mao), [u, v] = noDesenho(_ombro.outro, Hm);
    if (v > 490) res.caixas.push(`MÃO NO OMBRO baixa: no braço de ${_ombro.outro} (v ${v.toFixed(0)} > 490)`); }
  auditoria109(res, vis);
}
// a elipse da CABEÇA DESENHADA de k (coordenadas do cartão → pixels da tela): centro e semi-eixos em px; a pose real (aceno, queixo, nega, lean) entra
function cabecaTela(k) { const D = ELENCO[k], po = _pose[k] || {}; if (!D) return null;
  const top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
  const dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0), du = po.nega || 0, cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
  const C = poseCartao(k, 300 + du, cv), X = poseCartao(k, 300 + du + ax, cv), Y = poseCartao(k, 300 + du, cv - ay), q = proj(C.x, C.y, C.z), qx = proj(X.x, X.y, X.z), qy = proj(Y.x, Y.y, Y.z);
  const P = v => [(v[0] + 1) / 2 * W, (1 - v[1]) / 2 * H];
  const pc = P(q), px_ = P(qx), py_ = P(qy); return { q, px: pc, ax: Math.hypot(px_[0] - pc[0], px_[1] - pc[1]), ay: Math.hypot(py_[0] - pc[0], py_[1] - pc[1]) }; }
// ——— (JC · regras 78/81/130/192, de 091) o retrato de um quadro para a AUDIT do CORTE
// [102 rev, de 101] a FAMÍLIA da expressão no corte (regra 81): a cara de quem está no _foco é da mesma família dos dois lados do corte
const FAMILIA = e => ({ angry: 'raiva', bravo: 'raiva', grita: 'raiva', firme: 'raiva', falaFirme: 'raiva', focus: 'raiva', falaFocus: 'raiva', corajoso: 'raiva', falaCorajoso: 'raiva',
  sad: 'triste', falaTriste: 'triste', medo: 'triste', falaMedo: 'triste', chora: 'triste', falaChora: 'triste', angustia: 'triste', falaAngustia: 'triste', tired: 'triste', abatido: 'triste',
  alegre: 'alegre', falaAlegre: 'alegre', happy: 'alegre', serenoSorri: 'alegre', ternura: 'alegre', ri: 'alegre', choque: 'choque', falaChoque: 'choque', surprised: 'choque',
  perplexo: 'duvida', confuso: 'duvida', falaConfuso: 'duvida', sorrisoFalso: 'trama', disfarca: 'trama' })[e] || 'neutro';   // [100 rev + 101] a família da expressão no corte (regra 81)
let _meio = {};
const DBG_MC = TESTE === 'dbgMao' ? (window.DBG_MC = []) : null;   // (V9) as distâncias medidas, para conferir
function snapJC() { const out = { cena: _cena, foco: [..._foco], ks: {} };
  for (const [k, c] of Object.entries(cards)) { if (!c.m.visible) continue; const P = c.m.position, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z), M = poseCartao(k, 300, 560), qm = proj(M.x, M.y, M.z), po = _pose[k];
    out.ks[k] = { e: po ? po.e : null, alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1], maos: po && po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null }; }
  return out; }
function jumpCut(A, Bs) { const err = [];
  for (const k of new Set([...A.foco, ...Bs.foco])) { const a = A.ks[k], b = Bs.ks[k]; if (!a || !b) continue;
    if (FAMILIA(a.e) !== FAMILIA(b.e)) err.push(`EXPRESSÃO de ${k} salta no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regra 81)`);   // [102 rev, de 101]
    const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, Math.max(a.alt, b.alt)), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);
    if (a.maos && b.maos) for (const i of [0, 1]) { const ma = a.maos[i], mb = b.maos[i], nome = i ? 'direita' : 'esquerda';
      if (ma[1] < 575 && mb[1] - ma[1] > 60) err.push(`MÃO ${nome} de ${k} ERGUIDA cai no corte ${A.cena} → ${Bs.cena} (v ${ma[1].toFixed(0)} → ${mb[1].toFixed(0)})`);
      else if (Math.hypot(mb[0] - ma[0], mb[1] - ma[1]) > 80) err.push(`POSE salta no corte ${A.cena} → ${Bs.cena}: mão ${nome} de ${k} anda ${Math.hypot(mb[0] - ma[0], mb[1] - ma[1]).toFixed(0)} px (regra 81)`); } }
  return err; }

// ═════════ [109] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…) ═════════
const RAIVA = ['angry', 'bravo', 'grita', 'focus', 'falaFocus', 'corajoso', 'falaCorajoso', 'firme', 'falaFirme', 'panico'];
const FERIDA = ['ferida', 'sangue', 'curativo', 'atadura', 'chaga', 'muleta'];   // ('faixa' é o cinto de todos)
// [v110 rev5/6] V8b: a distância (fração da LARGURA da tela) da borda da mão sd de k (punho 19 px) ao pixel mais perto na cor do cabelo/barba no canvas do cartão
//   (± 14 por canal E mais perto da cor do cabelo que do INK: o traço antisserrilhado da mão fica de fora); procura até 3% + folga; nada perto = 1; mão fora do canvas = null
function distBarbaDesenhada(k, sd) { const po = _pose[k] || {}, D = ELENCO[k]; if (!po.arms || !D) return null;
  const cols = [...new Set([D.cabelo, D.barba].filter(Boolean))].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))); if (!cols.length) return null;
  const c = cards[k], q = c.q, s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
  const LIMc = 0.06 * W / Math.max(esc, 1e-3), st = Math.max(1, Math.floor(q)), [u, v] = bracoPos(po.arms, sd).mao, R = LIMc + 19 + 4;
  const x0 = Math.max(0, Math.floor((u - R + 100) * q)), y0 = Math.max(0, Math.floor((v - R) * q)), x1 = Math.min(800 * q, Math.ceil((u + R + 100) * q)), y1 = Math.min(1000 * q, Math.ceil((v + R) * q));
  if (x1 <= x0 || y1 <= y0) return null; const d = c.g.getImageData(x0, y0, x1 - x0, y1 - y0).data, w = x1 - x0; let dmin = 1e9;
  for (let j = 0; j < y1 - y0; j += st) for (let i = 0; i < w; i += st) { const o = (j * w + i) * 4; if (d[o + 3] < 200) continue;
    const dI = (d[o] - 0x24) ** 2 + (d[o + 1] - 0x17) ** 2 + (d[o + 2] - 0x26) ** 2;   // (a distância ao INK #241726: o traço antisserrilhado da própria mão fica de fora)
    if (!cols.some(cc => Math.abs(d[o] - cc[0]) <= 14 && Math.abs(d[o + 1] - cc[1]) <= 14 && Math.abs(d[o + 2] - cc[2]) <= 14 && (d[o] - cc[0]) ** 2 + (d[o + 1] - cc[1]) ** 2 + (d[o + 2] - cc[2]) ** 2 < dI)) continue;
    dmin = Math.min(dmin, Math.hypot((x0 + i) / q - 100 - u, (y0 + j) / q - v) - 19); }
  return dmin > 1e8 ? 1 : dmin * esc / W; }
function auditoria109(res, vis) {
  const vk = vis.map(([k]) => k);
  // (V1 · regras 1/53/57/196 + pedido) SENTADO no capim só com a câmera a ≥ 35° E de TRÊS-QUARTOS (o rosto virado: |look| ≥ 0,3 e |cabeça| ≥ 3); sentado em banco é proibido;
  //   AJOELHADO só com a câmera a ≥ 35° E com as solas à mostra
  for (const k of vk) { const po = _pose[k] || {};
    if ((po.sd || 0) > 0.01) { const a = angCam();
      if (!po.ch) res.caixas.push(`${k} SENTADO em banco (regra 196)`);
      else { if (a < 35) res.caixas.push(`${k} SENTADO no capim com a câmera a ${a.toFixed(0)}° (< 35°: regras 1/57/196)`);
        if (Math.abs(po.look || 0) < 0.3 || Math.abs(po.cabeca || 0) < 3) res.caixas.push(`${k} SENTADO de FRENTE para a câmera (regra 196: perfil ou três-quartos)`); } }
    if ((po.aj || 0) > 0.5) { const a = angCam(); if (a < 35) res.caixas.push(`${k} AJOELHADO com a câmera a ${a.toFixed(0)}° (< 35°: regras 1/57)`); if (!po.solas) res.caixas.push(`${k} AJOELHADO sem o marcador (as solas à mostra: regra 53)`);
      if (Math.abs(po.look || 0) < 0.3 || Math.abs(po.cabeca || 0) < 3) res.caixas.push(`${k} AJOELHADO de FRENTE para a câmera (regra 196: perfil ou três-quartos)`); } }
  // (V1b · regra 2, de 110) quem AJOELHA desce em rampa: no máximo 0,25 por quadro dentro do plano (nada de saltar de pé para ajoelhado)
  { const aj = {}; for (const k of vk) aj[k] = (_pose[k] || {}).aj || 0;
    if (_ajAnt && Math.abs(_ajAnt.t - _t) < 1e-4) _ajAnt = _ajAnt.ant;   // (a AUDIT confere o mesmo quadro duas vezes: compara sempre com o quadro ANTERIOR)
    const dt = _ajAnt ? _t - _ajAnt.t : 0;   // (a taxa: no máximo 0,25 por quadro de 1/30 s = 7,5 por segundo; vale para qualquer passo da auditoria até 0,12 s)
    if (_ajAnt && _ajAnt.cena === _cena && dt > 0.001 && dt < 0.12) for (const k of vk) if (k in _ajAnt.aj && Math.abs(aj[k] - _ajAnt.aj[k]) / dt > 7.5) res.caixas.push(`${k} AJOELHA sem RAMPA (${_ajAnt.aj[k].toFixed(2)} → ${aj[k].toFixed(2)} num quadro: regra 2)`);
    _ajAnt = { cena: _cena, t: _t, aj, ant: _ajAnt ? { ..._ajAnt, ant: null } : null }; }
  // (V0 · revisões v110/v110-2 · regras 6/52/112) na palavra de um VERBO (VERBOS_AUTO, do _timestamps.json) o plano mostra o SUJEITO dele GRANDE: alguém de SUJ[sujeito]
  //   no _foco com _alt ≥ 0,25 (um plano geral corta ANTES do verbo). "cai a tarde": a luz muda NA palavra (_verboAmb). Um INSERT 2D desenhado só vale se as mãos do
  //   SUJEITO estão nele, se o objeto mede ≥ 10% da TELA (pixels do desenho) e, num verbo com DESTINO (entrega), se o destino aparece e a entrega cai NA palavra
  // (V0f · revisão v110-3) o verbo que DECLARA uma ação (sentar, pegar, comer) só vale se quem faz a ação (no quadro) a COMEÇA dentro da janela da palavra
  //   (sentar: o povo; o mais: o sujeito); a pose confere: quem diz que sentou está descendo 0,15 s depois
  for (const [a, b, vb, suj, , acao] of VERBOS) if (acao && _t >= a && _t <= b) {
    const atores = acao === 'sentar' ? SUJ['todo mundo'] : SUJ[suj], vis_ = atores.filter(k => cards[k].m.visible);
    const decl = acao === 'comer' ? _come.map(c => ({ k: c.k, desde: c.palavra })) : _acao.filter(x => x.tipo === acao);
    const ok = decl.filter(x => vis_.includes(x.k) && x.desde >= a - 0.05 && x.desde <= b);
    if (!ok.length) res.caixas.push(`VERBO "${vb}": a AÇÃO (${acao}) não começa na palavra (${a}–${b}) em ninguém no quadro (${decl.filter(x => vis_.includes(x.k)).map(x => x.k + ' ' + x.desde.toFixed(2)).join(', ') || '—'})`);
    if (acao === 'sentar') for (const x of ok) if (_t > x.desde + 0.15 && !(((_pose[x.k] || {}).aj || 0) > 0.03)) res.caixas.push(`VERBO "${vb}": ${x.k} declara sentar em ${x.desde.toFixed(2)} e continua em pé`); }
  for (const [a, b, vb, suj, dest] of VERBOS) if (_t >= a && _t <= b) { let erro = null;
    if (suj === 'tarde') { if (_verboAmb !== 'tarde') erro = 'a luz não muda na palavra'; }
    else if (_insert) { const I = _ins2d;
      if (!I) erro = 'INSERT sem desenho 2D (zoom do cartão: regra 177)';
      else if (!SUJ[suj].some(k => I.maos.includes(k))) erro = `INSERT sem as mãos do sujeito (${suj})`;
      else if (!(I.objH / 1920 >= 0.10)) erro = `INSERT com o objeto a ${(I.objH / 19.2).toFixed(1)}% da tela (< 10%)`;
      else if (dest && !I.maos.includes(dest)) erro = `INSERT sem o DESTINO (${dest}) de "${vb}"`;
      else if (dest && !(I.tToque >= a - 0.05 && I.tToque <= b + 0.05)) erro = `a ENTREGA encosta em ${I.tToque.toFixed(2)} s, fora da palavra (${a}–${b}: regras 32/40/47)`; }
    else if (!(_alt >= 0.25)) erro = `_alt ${_alt}: precisa ≥ 0,25`;
    else if (!_foco.some(k => SUJ[suj].includes(k))) erro = `o _foco (${_foco.join('/') || '—'}) não é o SUJEITO (${suj})`;
    if (erro) res.caixas.push(`VERBO "${vb}" (${suj}): ${erro}`); }
  // (V0b · revisão v110-2 · regra 8) o OBJETO-CHAVE medido certo: a altura na TELA é (y1 − y0) / 2 em NDC (altObj); medida por função só no insert 2D (pixels / 1920)
  //   ou com a lista de malhas junto (_obj[2]) para conferir
  if (_obj && typeof _obj[1] === 'function' && !(_insert && _ins2d)) { const f = _obj[1](), m = _obj[2] ? altObj(_obj[2]) : null;
    if (m === null) res.caixas.push(`OBJETO-CHAVE ${_obj[0]} medido por função sem as malhas para conferir`);
    else if (Math.abs(f - m) > 0.015) res.caixas.push(`OBJETO-CHAVE ${_obj[0]} mal medido: ${(f * 100).toFixed(1)}% ≠ ${(m * 100).toFixed(1)}% na tela (NDC sem /2?)`); }
  // (V0c · regras 113/151 · revisão v110-2) _grupo de MULTIDÃO (povo, galera, todo mundo, homens, mulheres…) pede ≥ 3 pessoas inteiras; discípulos também ≥ 3
  if (_grupo && _grupo.n < 3) res.caixas.push(`GRUPO "${_grupo.nome}" com mínimo ${_grupo.n} (< 3: regras 113/151)`);
  // (V0d · regra 71) olhar para o alto = ERGUER a cabeça (ergue), pupilas no centro: pupilas no alto (cima) leem como "revirar os olhos"
  for (const k of vk) { const po = _pose[k] || {}; if ((po.cima || 0) > 0.3) res.caixas.push(`${k} com as PUPILAS no alto (cima ${po.cima.toFixed(2)}: revirar os olhos, regra 71)`); }
  // (V0e · regra 177) no insert 2D a mão de quem DÁ fica encostada no objeto em todo quadro até o pouso
  if (_insert && _ins2d) for (const [quem, d] of _ins2d.contato) if (d > 30) res.caixas.push(`INSERT: a mão de ${quem} solta do pão (${d.toFixed(0)} px: regra 177)`);
  // (V0g · revisão v110-4 · regras 4/133/197) MÃO COM OBJETO NO QUADRIL: a mão que SEGURA algo (registrada em _segura) na altura do quadril (v 560–700), de quem está de pé,
  //   com o braço DOBRADO (o cotovelo > 45 px fora da reta ombro–mão, para fora ou para dentro: lê mão na cintura; o braço reto caído na frente, como o cesto baixo, passa) = ERRO (a regra Q da base deixava passar a mão com objeto; o 17b da rev3 tinha isso o plano todo)
  for (const k of vk) { const po = _pose[k] || {}; if (!po.arms || po.luz || (po.aj || 0) > 0.3 || (po.sd || 0) > 0.3) continue;
    for (const sd of [-1, 1]) { if (!_segura.some(sg => sg.dono === k && sg.sd === sd)) continue; const b = bracoPos(po.arms, sd);
      const dx = b.mao[0] - b.sh[0], dy = b.mao[1] - b.sh[1], L = Math.hypot(dx, dy) || 1, desvio = ((b.cot[0] - b.sh[0]) * dy - (b.cot[1] - b.sh[1]) * dx) / L * sd;   // (o cotovelo FORA da reta ombro–mão: o braço em "<")
      if (b.mao[1] > 560 && b.mao[1] < 700 && Math.abs(desvio) > 45) res.caixas.push(`MÃO COM OBJETO NO QUADRIL: ${k} ${sd < 0 ? 'esquerda' : 'direita'} (mão v ${b.mao[1].toFixed(0)}, braço DOBRADO: cotovelo ${Math.abs(desvio).toFixed(0)} px ${desvio > 0 ? 'para fora' : 'para dentro'} da reta ombro–mão)`); } }
  // (V0h · revisão v110-4 · regras 32/107/121) ENTREGA DE MÃO EM MÃO: da saída até logo depois da palavra o objeto aparece GRANDE (≥ 10% da altura da tela); pequeno, ele
  //   some entre as duas mãos e a passagem lê APERTO DE MÃO = ERRO
  if (_dar && _dar.recebe && _dar.obj && _t >= _dar.desde && _t <= _dar.palavra + 0.1) { const h = altObj([_dar.obj]);
    if (!(h >= 0.10)) res.caixas.push(`ENTREGA de mão em mão com ${_dar.nome} escondido entre as mãos (${(h * 100).toFixed(1)}% da tela < 10%: lê aperto de mão)`); }
  if (_insert && _ins2d && _ins2d.tToque && !(_ins2d.objH / 1920 >= 0.10)) res.caixas.push(`ENTREGA no insert com o objeto a ${(_ins2d.objH / 19.2).toFixed(1)}% da tela (< 10%)`);
  // (V8b · revisão v110-5 · regras 107/199) com o QUEIXO ERGUIDO (queixo < 0) a elipse modelada da V8 sobe mais que o desenho: mede a mão contra o CABELO/BARBA DESENHADOS
  //   (os pixels do canvas do cartão na cor do cabelo/barba, ± 14 por canal: o traço INK fica de fora); a borda da mão (punho 19 px) a < 3% da largura na tela = ERRO
  for (const k of vk) { const po = _pose[k] || {}; if (!po.arms || po.luz || !ELENCO[k] || !((po.queixo || 0) < -0.01)) continue;
    for (const sd of [-1, 1]) { const dp = distBarbaDesenhada(k, sd); if (dp !== null && dp < 0.03) res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(Math.max(0, dp) * 100).toFixed(1)}% do CABELO/BARBA DESENHADOS (queixo ${(po.queixo).toFixed(2)}; < 3%: lê coçar/segurar a barba)`); } }
  // (V2 · regra 20) NENHUMA LETRA: carta, rolo ou pergaminho na mão de ninguém
  for (const k of vk) { const po = _pose[k] || {}; if (po.carta || po.rolo) res.caixas.push(`${k} com carta/rolo (letra proibida)`); }
  // (V3 · regras 134/179 + pedido) a CONTA na palavra: "cinco pães e dois peixes" (32,56–33,6) e "doze cestos" (50,72–51,2) com _conta ligada e o número certo
  for (const [a, b, nome, n] of [[32.56, 33.6, 'pães', 5], [33.36, 33.6, 'peixes', 2], [50.72, 51.2, 'cestos', 12]]) if (_t >= a && _t <= b) {
    const c = _conta.find(c => c.nome === nome); if (!c) res.caixas.push(`CONTA "${nome}" sem _conta na palavra`); else if (c.n !== n || c.objs.length !== n) res.caixas.push(`CONTA "${nome}" com ${c.objs.length} (precisa de ${n})`); }
  // (V3b · pedido) os PEIXES só ASSADOS e DENTRO do cesto (nenhum peixe vivo, solto ou sendo morto): cada peixe visível dentro da caixa do cesto na tela
  for (const A of PEIXES2) if (visivel(A.m)) { const c = caixaTela([CESTO5.m]), p = caixaTela([A.m]);
    if (!c || !CESTO5.m.visible) res.caixas.push('PEIXE sem o cesto (só assado, no cesto)');
    else if (p && (p.x0 < c.x0 - 0.02 || p.x1 > c.x1 + 0.02 || p.y0 < c.y0 - 0.06 || p.y1 > c.y1 + 0.02)) res.caixas.push('PEIXE fora do cesto'); }
  // (V4 · regras 20/28/198) Deus só como LUZ e só em "abençoa" (41,84–43,10); acesa, PRESA ao cartão de Jesus NESTE quadro (≤ 0,8 m no chão)
  const luzOn = ['p', 'e'].some(tp => POOLS[tp].some(m => m.visible && m.material.opacity > 0.02)) || CILS.some(C => C.G.visible && C.o > 0.02);
  if (luzOn && (_t < 41.84 || _t > 43.10)) res.caixas.push('LUZ DIVINA fora de "abençoa"');
  if (luzOn) { if (!cards.jesus.m.visible) res.caixas.push('LUZ DIVINA sem Jesus no quadro');
    else { const P = cards.jesus.m.position, longe = Q => Math.hypot(Q.x - P.x, Q.z - P.z) > 0.8;
      if (CILS.some(C => C.G.visible && C.o > 0.02 && longe(C.G.position))) res.caixas.push('COLUNA de luz longe de Jesus (posta com a posição de outro quadro: regra 198)');
      if (POOLS.p.some(m => m.visible && m.material.opacity > 0.02 && longe(m.position))) res.caixas.push('CONTRALUZ longe de Jesus (regra 198)'); } }
  // (V5 · pedido "cura sem ferida" + regras 13/194/198) o brilho da CURA só no plano 06, preso ao doente (≤ 0,4 m), ATRÁS do cartão dele (nunca no rosto);
  //   o doente sem ferida, sangue, faixa nem muleta; a cor do cartão nunca muda (a COR DO ROSTO já é a regra 194)
  const cura = POOLS.q.filter(m => m.visible && m.material.opacity > 0.02 && m.userData.dono === 'doente');
  if (cura.length && !_cena.startsWith('06')) res.caixas.push('LUZ DA CURA fora do plano da cura');
  for (const m of cura) { const P = cards.doente.m.position; if (Math.hypot(m.position.x - P.x, m.position.z - P.z) > 0.4) res.caixas.push('LUZ DA CURA longe do doente (regra 198)');
    else { const fw = cam.getWorldDirection(new THREE.Vector3()), C0 = poseCartao('doente', 300, 600); if (m.position.clone().sub(cam.position).dot(fw) < C0.clone().sub(cam.position).dot(fw) + 0.05) { res.caixas.push('LUZ DA CURA na FRENTE do doente (no rosto: regras 13/194)'); break; } } }
  if (vk.includes('doente')) { const D = ELENCO.doente, po = _pose.doente || {}; if (FERIDA.some(f => D[f] || po[f])) res.caixas.push('DOENTE com ferida/sangue/atadura (cura só por gesto e luz)'); }
  // (V7 · tom) Jesus nunca com cara de raiva; os discípulos PREOCUPADOS nunca sorriem (8, 9 e 12)
  for (const k of vk) { const e = (_pose[k] || {}).e; if (k === 'jesus' && RAIVA.includes(e)) res.caixas.push(`JESUS com cara de raiva ('${e}')`);
    if (_preocupa && DISC.includes(k) && FAMILIA(e) === 'alegre') res.caixas.push(`${k} sorri preocupado ('${e}')`); }
  // (V11 · pedido "todo mundo come") quem COME está sentado no capim (chão inteiro) e com o pão na mão
  for (const k of _comem) { const po = _pose[k] || {}; if (!cards[k].m.visible) continue;
    if ((po.aj || 0) < 0.99) res.caixas.push(`${k} come sem estar sentado (ajoelhado na relva)`);
    if (!po.segura && !_segura.some(s => s.dono === k)) res.caixas.push(`${k} come sem pão na mão`);   // (V12 · regra 32, de 107) "COME": o pão chega à BOCA na palavra (± 0,08 s; o braço por cima do rosto, o queixo baixo) e depois aparece MORDIDO
  for (const c of _come) { if (!cards[c.k].m.visible) continue; const po = _pose[c.k] || {}, [u, v] = bracoPos(po.arms, 1).mao, bv = BOCA_UV[1] + deslCabeca(po);
    if (Math.abs(_t - c.palavra) < 0.08 && (Math.hypot(u - BOCA_UV[0], v - 22 - bv) > 25 || (po.queixo || 0) < 0.2 || po.frente !== 'd')) res.caixas.push(`COME: o pão de ${c.k} longe da boca na palavra (u ${u.toFixed(0)}, v ${(v - 22).toFixed(0)}; boca em v ${bv.toFixed(0)})`);
    if (_t >= c.palavra + 0.1 && !po.paoMordido) res.caixas.push(`COME: o pão de ${c.k} sem a MORDIDA depois da palavra`);
    if (!po.paoMao) res.caixas.push(`COME: ${c.k} sem o pão na mão`); }
  // (V13 · regra 156 · revisão v110-3) o plano FINAL traz TODOS os que apareceram nos CLOSES (planos com _alt ≥ 0,25): a lista é medida renderizando o começo, o meio e o
  //   fim de cada close (uma vez só) e conferida contra quem está VISÍVEL no final (o filtro de quem cabe no quadro não esconde a falta)
  if (_cena.startsWith('24')) { const t0 = _t;
    if (!_vistosClose) { const vs = new Set(); for (let i = 0; i < CORTES.length; i++) { const a = CORTES[i], b = CORTES[i + 1] || DUR; if (a >= CORTES[CORTES.length - 1]) break;
        for (const tt of [a + 0.08, (a + b) / 2, b - 0.08]) { render(tt); if (_alt >= 0.25 && !_insert) for (const k of Object.keys(cards)) if (cards[k].m.visible) vs.add(k); } }
      _vistosClose = vs; render(t0); }
    const falta = [..._vistosClose].filter(k => !cards[k].m.visible);
    if (falta.length) res.caixas.push(`FINAL sem quem apareceu nos closes: ${falta.join(', ')} (regra 156)`); }
}
  // (V8 · de 104 W13 [revisão v105], regras 3/132/183 — revisão v107 1 e 4) QUALQUER mão (punho 19 px, concha 26 px, palma aberta 64 px × palmasK) a menos de 3% da largura
  //   do contorno DESENHADO da própria cabeça com o cabelo e a barba (cabelo comprido: o bloco escuro até v 470; só barba: v 452), em pixels da TELA: lê como coçar a barba ou "oi"
  for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || po.frente || !D) continue;
    const top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178, dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
    const s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;   // pixels da tela por pixel do cartão
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, rTop = po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd') ? 64 * (po.palmasK ?? 1) : (po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')) ? 26 : 19;
      const rn = Math.hypot((u - 300 - (po.nega || 0)) / ax, (v - rTop - cv) / ay), d = (rn - 1) * Math.min(ax, ay) * esc;
      if (d < 0.03 * W) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d / W * 100).toFixed(1)}% do contorno da própria cabeça/barba (< 3%)`); break; } } }
  // (V9 · revisão v107 · 8, regras 154/185/195) MÃO ENCOSTADA EM OUTRO CARTÃO: qualquer ponto da mão DESENHADA (punho 19 px; concha ±48 px de lado, −24/+30 de altura; palma aberta
  //   até 64 px acima) a menos de 3% da largura (32 px) do contorno DESENHADO de outro cartão (o alfa do canvas dele), na TELA = ERRO (lê como "encostando nele").
  //   Fica de fora só o toque declarado (_toques) e a mão inteira escondida ATRÁS de quem está na frente (todos os pontos ≥ 3% para dentro do contorno dele).
  { const SP = (Pw) => { const q = proj(Pw.x, Pw.y, Pw.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; }, LIM = 0.03 * W;
    const alfa = {};   // por quadro: o canvas de cada cartão (só a janela que interessa)
    const mapa = o => { const s0 = SP(doCartao(o, 300, 500)), su = SP(doCartao(o, 400, 500)), sv = SP(doCartao(o, 300, 600)), a = [su[0] - s0[0], su[1] - s0[1]], b = [sv[0] - s0[0], sv[1] - s0[1]], det = a[0] * b[1] - a[1] * b[0];
      return { fwd: (u, v) => [s0[0] + a[0] * (u - 300) / 100 + b[0] * (v - 500) / 100, s0[1] + a[1] * (u - 300) / 100 + b[1] * (v - 500) / 100],
        inv: (x, y) => { const dx = x - s0[0], dy = y - s0[1]; return [300 + 100 * (dx * b[1] - dy * b[0]) / det, 500 + 100 * (a[0] * dy - a[1] * dx) / det]; }, pxu: Math.hypot(...a) / 100 }; };
    // distância (px da tela) do ponto (x, y) ao pixel opaco mais perto do cartão o, procurando até R; dentro do contorno: −(distância ao pixel transparente mais perto)
    const dist = (o, M, x, y, R) => { const c = cards[o], q = c.q, [u, v] = M.inv(x, y), ru = R / M.pxu + 2, cx0 = Math.max(0, Math.floor((u - ru + 100) * q)), cy0 = Math.max(0, Math.floor((v - ru) * q)),
        cx1 = Math.min(800 * q, Math.ceil((u + ru + 100) * q)), cy1 = Math.min(1000 * q, Math.ceil((v + ru) * q)); if (cx1 <= cx0 || cy1 <= cy0) return R;
      const st = Math.max(1, Math.floor(q)), d = c.g.getImageData(cx0, cy0, cx1 - cx0, cy1 - cy0).data, wdt = cx1 - cx0; let dIn = R, dOut = R, dentro = false;
      { const iu = Math.floor((u + 100) * q) - cx0, iv = Math.floor(v * q) - cy0; if (iu >= 0 && iv >= 0 && iu < wdt && iv < cy1 - cy0) dentro = d[(iv * wdt + iu) * 4 + 3] > 40; }
      for (let j = 0; j < cy1 - cy0; j += st) for (let i = 0; i < wdt; i += st) { const op = d[(j * wdt + i) * 4 + 3] > 40, [px, py] = M.fwd((cx0 + i) / q - 100, (cy0 + j) / q), e = Math.hypot(px - x, py - y);
        if (op) dIn = Math.min(dIn, e); else dOut = Math.min(dOut, e); }
      return dentro ? -dOut : dIn; };
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
      for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, lado = sd < 0 ? 'e' : 'd', pal = po.palmas === true || po.palmas === lado, con = po.concha === true || po.concha === lado;
        const pts = pal ? [[0, 0], [-19, 0], [19, 0], [0, -64 * (po.palmasK ?? 1)], [-19, -32], [19, -32]] : con ? [[0, 0], [-48, -12], [48, -12], [0, 30], [0, -24], [-24, 14], [24, 14]] : [[0, 0], [-23, 0], [23, 0], [0, -23], [0, 23]];
        const S = pts.map(([du, dv]) => SP(poseCartao(k, u + du, v + dv))); if (S.some(s => s[2] >= 1) || S.every(s => s[0] < 0 || s[0] > W || s[1] < 0 || s[1] > H)) continue;   // só a mão que aparece na tela
        const bx = [Math.min(...S.map(s => s[0])), Math.max(...S.map(s => s[0]))], by = [Math.min(...S.map(s => s[1])), Math.max(...S.map(s => s[1]))];
        for (const [o] of vis) { if (o === k || (_pose[o] || {}).luz || _toques.some(([a, b]) => (a === k && b === o) || (a === o && b === k))) continue;
          const M = mapa(o), cs = [[-100, 0], [700, 0], [-100, 1000], [700, 1000]].map(([cu, cv]) => M.fwd(cu, cv));
          if (bx[1] < Math.min(...cs.map(c => c[0])) - LIM || bx[0] > Math.max(...cs.map(c => c[0])) + LIM || by[1] < Math.min(...cs.map(c => c[1])) - LIM || by[0] > Math.max(...cs.map(c => c[1])) + LIM) continue;
          const ds = S.map(s => dist(o, M, s[0], s[1], LIM * 1.5)), frenteO = cam.position.distanceTo(cards[o].m.position) < cam.position.distanceTo(cards[k].m.position);
          if (frenteO && ds.every(x => x <= -LIM)) continue;   // a mão inteira escondida atrás de quem está na frente
          const dm = Math.min(...ds.map(Math.abs).concat(ds.some(x => x < 0) ? [0] : [])), dmin = Math.min(...ds);
          if (dmin < LIM) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(dmin / W * 100).toFixed(1)}% (${dmin.toFixed(0)} px) do contorno de ${o} (< 3%: encostando nele)`); break; }
          if (DBG_MC) DBG_MC.push([_t, k, sd, o, +(dmin).toFixed(1), dm]); } } } }
  if (DBG_MC && _cena.startsWith('26')) { const mx = {}; for (const k of ['jesus', 'd1', 'd2', 'd3']) { if (!cards[k].m.visible) continue; const xs = [], ys = []; for (const u of [80, 520]) for (const v of [150, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); xs.push(q[0]); ys.push(q[1]); } mx[k] = [Math.min(...xs), Math.max(...xs)].map(x => +((x + 1) / 2 * 100).toFixed(1)); }
    const po = _pose.jesus, hs = [-1, 1].map(sd => { const [u, v] = bracoPos(po.arms, sd).mao, xs = [-48, 48].map(du => { const Q = poseCartao('jesus', u + du, v - 12), q = proj(Q.x, Q.y, Q.z); return (q[0] + 1) / 2 * 100; }); return xs.map(x => +x.toFixed(1)); });
    const P = CIL_H.G.position, cq = CIL_H.G.visible && CIL_H.o > 0.05 ? +((proj(P.x, 1.5, P.z)[0] + 1) / 2 * 100).toFixed(1) : null, T = topoCartao('jesus'), B = poseCartao('jesus', 300, 975), qa = proj(T.x, T.y, T.z), qb = proj(B.x, B.y, B.z);
    window.DBG26 = window.DBG26 || []; window.DBG26.push({ t: +_t.toFixed(3), mx, maos: hs, coluna: cq, alt: +((qa[1] - qb[1]) / 2 * 100).toFixed(1) }); }
  // (V10 · revisão v107 · 9, regras 6/156) MARGEM DA BORDA: o contorno DESENHADO (alfa do canvas, linhas a cada 20 px) de quem está no _foco ou no _grupo a ≥ 5% da largura
  //   das bordas de lado, em todo quadro (uma fatia de 4% junto da borda lê como cortado). Fora do quadro inteiro (não desenhado na tela) não conta: isso é a regra 113 (GRUPO).
  { const nom = new Set([..._foco, ...(_grupo ? _grupo.ks : [])]);
    for (const k of nom) { const c = cards[k]; if (!c || !c.m.visible) continue; const q = c.q; let x0 = 1e9, x1 = -1e9, vis0 = false;
      for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
        for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
        for (const ci of [a, b]) { const P = doCartao(k, ci / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const x = (r[0] + 1) / 2, y = (1 - r[1]) / 2; if (y < 0 || y > 1) continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
      if (x1 < 0 || x0 > 1 || x0 > x1) continue;   // não aparece na tela
      if (DBG_MC && _cena.startsWith('26')) (window.BORDA26 = window.BORDA26 || []).push([_t, k, +(x0 * 100).toFixed(2), +((1 - x1) * 100).toFixed(2)]);
      if (x0 < 0.05 || x1 > 0.95) res.caixas.push(`${k} a ${(Math.min(x0, 1 - x1) * 100).toFixed(1)}% (${(Math.min(x0, 1 - x1) * W).toFixed(0)} px) da borda ${x0 < 0.05 ? 'esquerda' : 'direita'} (< 5%: nomeado ou do grupo)`); } }
  // (W10 · regras 113/173) PALAVRA DE GRUPO num plano sem _grupo
  for (const [a, b, w] of GRUPO_PAL) if (_t >= a && _t <= b && !_grupo) res.caixas.push(`palavra de grupo "${w}" sem _grupo no plano ${_cena}`);
  // (W12 · regra 197, de 102) MÃO no MEIO do caminho (entre o cinto, v 610, e 2/3 até o queixo, v 490) com o COTOVELO PARA FORA (≥ 45 px além da mão) por mais de 0,2 s (6 quadros) = ERRO;
  //   mãos postas de propósito (ora) ficam fora; a mão que SEGURA (baú) só fica isenta NO PEITO (v ≤ 520)
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.ora || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (_segura.some(sg => sg.dono === k && sg.sd === sd) && b.mao[1] <= 520) continue;
      const id = k + sd, A = _meio[id], dentro = b.mao[1] > 490 && b.mao[1] < 610 && sd * (b.cot[0] - b.mao[0]) >= 45;
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }
      const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0, err = n > 6 ? `MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} no meio (v ${b.mao[1].toFixed(0)}, abaixo de 2/3 do cinto ao queixo) com o cotovelo para fora por ${n} quadros (regra 197)` : null;
      if (err) res.caixas.push(err); _meio[id] = { t: _t, cena: _cena, n, err }; } }
  // (W13 · regras 66/172/187, de 101) toda palavra da fala com 2+ letras está na KEYS_I (o filtro de piscada a ±0,3 s depende dela): palavra sem chave = ERRO
  for (const [a, b, n] of FALA_W) if (n >= 2 && _t >= a && _t <= b && !KEYS_I.some(([s0, e0]) => s0 <= a + 1e-6 && e0 >= b - 1e-6)) res.caixas.push(`PALAVRA da fala em ${a.toFixed(2)}–${b.toFixed(2)} fora da KEYS_I (sem filtro de piscada)`);
}

if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 32.56) < 1e-6); if (i >= 0) KEYS_I.splice(i, 1); }   // tira a chave de "cinco" (32,56–32,72)

// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/109-multiplicacao-paes/partes/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, cards[k].m.position.y, z); cards[k].m.updateMatrixWorld(); };
  const Jp = _pose.jesus;
  // (gerais, herdados de 106/102/101/099/095/091/090)
  if (T === 'cortado' && em('05')) { cards.jesus.m.position.x -= 1.2; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('10')) _foco = [];
  if (T === 'antebracoX' && em('10') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('10') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('05') && Jp && Math.abs(t - 15.4) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('10')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('10')) { const k = ease(t, 26.0, 26.3); hemi.intensity *= 1 - 0.85 * k; key.intensity *= 1 - 0.85 * k; skyMat.uniforms.top.value.multiplyScalar(1 - 0.7 * k); skyMat.uniforms.hor.value.multiplyScalar(1 - 0.7 * k); }   // (os cartões não recebem luz: escurece o céu e o chão)
  if (T === 'brilhoCorte' && em('11')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('10')) camAt([J[0], 0.8, J[1] + 2.2], [J[0], 0.7, J[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('10') && Jp && t < 27.0) Jp.palmas = 'e';   // [v110 rev] no 10 o "não" libera a palma SÓ a partir de 27,0 (_naoOk)
  if (T === 'bracoT' && em('10') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('07')) DISC.forEach(k => cards[k].m.visible = false);
  if (T === 'ceuFaixa' && em('05')) { skyMat.uniforms.top.value.set('#8a8a8e'); skyMat.uniforms.hor.value.set('#9a9a9c'); }
  if (T === 'altZero' && em('05')) _alt = 0;
  if (T === 'jumpCut' && em('11')) closeAt(J, t, -5, 3.15);   // o plano 11 com a câmera do close de Jesus (10): o mesmo enquadramento = jump cut
  if (T === 'poseSalta' && em('11') && Jp && t < 28.9) Object.assign(Jp.arms, ikRamo(-1, 80, 640, -1));
  if (T === 'exprCorte' && em('11') && Jp && t < 28.9) Jp.e = 'medo';   // [v110 rev] o 10 termina 'alegre': o salto é para 'medo'
  if (T === 'surge' && em('07') && t < 19.0 && cards.d1.m.visible) cards.d1.m.visible = false;
  if (T === 'translucido' && em('07') && cards.d1.m.visible) cards.d1.m.material.opacity = 0.5;
  if (T === 'tinge' && em('10') && t > 26.0) cards.jesus.m.material.color.set(mixc('#ffffff', '#ffe8a0', ease(t, 26.0, 26.6)));
  if (T === 'tingeCorte' && em('11')) cards.jesus.m.material.color.set('#7a6a70');
  if (T === 'cabecaDesenho' && em('07') && cards.d3.m.visible) { const P = cards.d1.m.position; mv('d3', P.x - 0.2, P.z - 0.6); }
  if (T === 'rostoTodos' && em('08') && cards.d2.m.visible) { const P = cards.d1.m.position; mv('d2', P.x - 0.05, P.z - 0.9); }
  if (T === 'cotoveloVira' && em('05') && Jp && t > 15.4) { const Pp = Jp.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'olharSem' && em('04') && Jp) { Jp.look = 0; Jp.cabeca = 0; }
  if (T === 'partidaCurta' && em('02') && cards.jesus.m.visible && t > 4.7) { const P = cards.jesus.m.position, x = XB - 0.55 + 0.3 * clamp((t - 4.7) / 4); _partida.jesus = proj(x, P.y + 0.9, P.z)[0]; }
  if (T === 'partidaCam' && em('02')) { const P = cards.jesus.m.position, al = [P.x - 0.3, 1.15, P.z]; camAt(pos(al, 0, 11.0, 0.45), al, 34, false); _partida.jesus = proj(P.x, P.y + 0.9, P.z)[0]; }
  if (T === 'semGrupo' && em('07')) _grupo = null;
  if (T === 'dirInvertida' && em('02') && _partida) _partida.jesus = -_partida.jesus;
  if (T === 'meio' && em('10') && Jp) Object.assign(Jp.arms, ikRamo(1, 330, 560, 1));
  if (T === 'keysBuraco') { /* (a chave tirada lá em cima) */ }
  // [109] as regras próprias
  if (T === 'sentaFrente' && em('18')) for (const k of FIGS) if (_pose[k]) { _pose[k].look = 0; _pose[k].cabeca = 0; }   // sentado de frente para a câmera (regra 196)
  if (T === 'sentaBaixo' && em('18')) { const al = [0.0, 0.6, 0.6]; camAt(pos(al, -15, 7.0, 1.2), al, 44, false); }       // sentado com a câmera baixa
  if (T === 'banco' && em('08') && _pose.d1) { _pose.d1.sd = 1; _pose.d1.ch = false; }
  if (T === 'carta' && em('08') && _pose.d1) _pose.d1.carta = true;
  if (T === 'contaFalta' && em('12') && _conta.length) { _conta[0].objs = _conta[0].objs.slice(1); PAES5[0].m.visible = false; }   // quatro pães em "cinco pães"
  if (T === 'contaSem' && em('20')) _conta = [];
  if (T === 'peixeFora' && em('12')) { PEIXES2[0].m.position.x += 0.5; PEIXES2[0].m.updateMatrixWorld(); }
  if (T === 'luzCedo' && em('15')) colunaJ('jesus', 1);
  if (T === 'luzLonge' && em('16') && _luzJ > 0.05) { _luzJ = null; const P = cards.jesus.m.position; CIL_H.G.position.set(P.x + 1.6, 4.5, P.z - 0.45); CIL_H.set(1); }
  if (T === 'curaFrente' && em('06') && _cura) { const o = _cura.o; _cura = null; if (o > 0.01) { const P = frente(poseCartao('doente', 300, 330), 0.25), m = glowT('q', P.x, P.y, P.z, 0.8, 0.5 * o, 0.8); if (m) m.userData.dono = 'doente'; } }
  if (T === 'curaFora' && em('07')) { const P = atras(poseCartao('jesus', 300, 560), 0.18), m = glowT('q', P.x, P.y, P.z, 1, 0.5); if (m) { m.userData.dono = 'doente'; } }
  if (T === 'ferida' && em('06')) ELENCO.doente.ferida = true;
  if (T === 'jesusBravo' && em('10') && Jp) Jp.e = 'firme';
  if (T === 'preocupaRi' && em('08') && _pose.d2) _pose.d2.e = 'alegre';
  if (T === 'comeEmPe' && em('21') && _comem.length) { const k = _comem[0]; _pose[k].aj = 0; }
  if (T === 'verboAlt' && em('03')) _alt = 0.12;   // [v110 rev · 0] o plano do verbo com o sujeito pequeno
  if (T === 'ajSalta' && em('14')) for (const k of FIGS) if (_pose[k]) _pose[k].aj = t >= 37.65 ? 1 : 0;   // ajoelha de uma vez (sem rampa)
  if (T === 'comeLonge' && em('18') && _pose.f8) Object.assign(_pose.f8.arms, ikRamo(1, 470, 548, -1));   // o pão longe da boca na palavra
  if (T === 'semMordida' && em('18') && _pose.f8) _pose.f8.paoMordido = false;
  if (T === 'ajFrente' && em('21')) for (const k of FIGS) if (_pose[k]) { _pose[k].look = 0; _pose[k].cabeca = 0; }
  // [v110 rev2] as brechas do VERBO, do insert, do grupo e da medida do objeto
  if (T === 'sujeitoErrado' && em('13')) _foco = ['d4'];   // "traz" (Jesus) com o _foco grande em André: o _foco não é o sujeito
  if (T === 'tardeSemLuz' && em('07')) _verboAmb = null;   // "cai a tarde" sem a luz mudar na palavra
  if (T === 'insertZoom' && em('17a')) { _ins2d = null; INS.m.visible = false; }   // o insert feito com zoom do cartão (sem o desenho 2D)
  if (T === 'grupoMinimo' && em('21b') && _grupo) _grupo.n = 2;   // o mínimo do grupo baixado a 2
  if (T === 'objNDC' && em('12')) { const ms = [CESTO5.m, ...PAES5.map(a => a.m), ...PEIXES2.map(a => a.m)]; _obj = [_obj[0], () => { const c = caixaTela(ms); return c ? c.y1 - c.y0 : 0; }, ms]; }   // NDC sem /2
  if (T === 'objFuncao' && em('12')) { const ms = [CESTO5.m, ...PAES5.map(a => a.m), ...PEIXES2.map(a => a.m)]; _obj = [_obj[0], () => { const c = caixaTela(ms); return c ? c.y1 - c.y0 : 0; }]; }   // função sem as malhas
  if (T === 'olhosCima' && em('16') && Jp) Jp.cima = 1;   // as pupilas no alto (revirar os olhos)
  if (T === 'verboSemAcao') { /* (T_SENTA atrasado 0,9 s lá em cima: o povo só começa a sentar depois da palavra) */ }
  if (T === 'finalSemTodos' && em('24')) cards.f6.m.visible = false;   // o velho de cabelo branco (21b) fora do final
  if (T === 'maoQuadrilObjeto' || T === 'entregaEscondida' || T === 'insertSolto2' || T === 'maoBarbaQueixo' || T === 'maoBarba285' || T === 'maoBarba320') { /* (montados no próprio 17b/17c do p_render: a metade no quadril; a passagem 3D pequena; a mão de Jesus solta da metade) */ }
  if (T === 'objPequeno' && em('12')) for (const A of [CESTO5, ...PAES5, ...PEIXES2]) { A.m.scale.multiplyScalar(0.45); A.m.updateMatrixWorld(); }   // o cesto encolhido (o mínimo REAL de 10%)
  if (T === 'maoBarba' && em('05') && Jp && t > 15.0) Object.assign(Jp.arms, ikBaixo(-1, 285, 470));   // o punho de Jesus pousado na borda da barba (V8)
  if (T === 'juntasSemPao' && em('10') && Jp) Object.assign(Jp.arms, ikRamo(-1, 270, 520, -1), ikRamo(1, 330, 520, 1));   // as mãos juntas no peito SEM o pão (X2: a isenção é só de quem segura)
  if (T === 'espX' && em('20') && _pose.d3) Object.assign(_pose.d3.arms, ikBaixo(-1, 165, 522), ikBaixo(1, 435, 522));
  if (T === 'bordaD4' && em('12')) { const P = cards.d4.m.position; mv('d4', P.x + 0.55, P.z); }   // d4 encostado na borda (V10)
  if (T === 'maoEncosta' && em('11')) mv('d1', J[0] - 0.55, J[1] + 0.05);   // d1 colado em Jesus: a mão estendida dele no manto (V9)
}
function closeA2(Q, yaw, d) { const al = [Q[0], 1.25 + (Q[2] || 0), Q[1]]; camAt(pos(al, yaw, d, 0.05), al, 34, false); }

// câmera parada de um close (para o teste do jump cut)
function closeAt(Q, tt, yaw, d, y = 1.3, fov = 34, dy = 0.05) { const al = [Q[0], y, Q[1]]; camAt(pos(al, yaw, d, dy), al, fov, false); }


window.DUR = DUR;
window.render = render;
const PASSO = 1 / 30;
// [v96 revisão · conteúdo] COR DO ROSTO constante: a média RGB das duas BOCHECHAS de cada cartão (u 300 ± 105, v 300 do desenho, pele, sem olhos nem boca), lida no quadro
//   SEM os brilhos; variando mais de 15% dentro do plano (contra o 1º quadro em que a pessoa aparece) ou no CORTE (contra o último quadro do plano anterior, mesma pessoa) = ERRO.
//   (pele, cabelo e roupa nunca mudam de cor; "acender" é brilho ATRÁS do cartão)
const _cor = {};
const rotCabC = (po, x, y) => { const a = (po.cabeca || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [300 + c * x - s * y, 430 + s * x + c * y]; };
function corRostos() { const gl = R.getContext(), out = {}, vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  for (const [k] of vis) { const po = _pose[k] || {}, dv = deslCabeca(po); let s = [0, 0, 0], n = 0, ok = true;   /* [v110 rev3] a bochecha REAL da pose (aceno + queixo − ergue, girada com a cabeça), como nas bases 105/107 */
    for (const sd of [-1, 1]) { const P = poseCartao(k, ...rotCabC(po, sd * 105 + (po.nega || 0), dv - 130)), q = proj(P.x, P.y, P.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.98 || Math.abs(q[1]) > 0.98) { ok = false; break; }
      if (atrasDeCartao(P, vis.filter(([o]) => o !== k))) { ok = false; break; }
      const px = Math.round((q[0] + 1) / 2 * W), py = Math.round((q[1] + 1) / 2 * H), b = new Uint8Array(4 * 9); gl.readPixels(px - 1, py - 1, 3, 3, gl.RGBA, gl.UNSIGNED_BYTE, b);
      for (let i = 0; i < b.length; i += 4) { s[0] += b[i]; s[1] += b[i + 1]; s[2] += b[i + 2]; n++; } }
    if (ok && n) out[k] = s.map(v => v / n); }
  return out; }
function checaCor(cores, r, t) { const dif = (a, b) => Math.max(...[0, 1, 2].map(i => Math.abs(a[i] - b[i]) / Math.max(b[i], 40)));
  for (const [k, c] of Object.entries(cores)) { if (TESTE === 'tinge0') continue; const A = _cor[k];
    if (A && t - A.t > 0.001 && t - A.t < 0.05) {
      if (A.cena === r.cena) { const d = dif(c, A.c0); if (d > 0.15) r.caixas.push(`COR DO ROSTO de ${k} muda ${(d * 100).toFixed(0)}% dentro do plano (> 15%: pele/roupa nunca mudam de cor)`); _cor[k] = { ...A, t, c }; continue; }
      const d = dif(c, A.c); if (d > 0.15) r.caixas.push(`COR DO ROSTO de ${k} muda ${(d * 100).toFixed(0)}% no corte ${A.cena} → ${r.cena} (> 15%)`); }
    else if (A && Math.abs(t - A.t) <= 0.001) { if (A.err) r.caixas.push(...A.err); continue; }
    _cor[k] = { cena: r.cena, t, c, c0: c }; } }

const rostosTodos = () => Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const F = rostoCartao(k), q = proj(F.x, F.y, F.z), d = cam.position.distanceTo(cards[k].m.position); return { k, F: [q[0], q[1]], rr: 0.25 * cards[k].m.scale.x / Math.max(0.3, d) / Math.tan(cam.fov * Math.PI / 360) }; });
window.AUDIT = t => {
  // [091 · regra 192, mantida] no PRIMEIRO quadro de cada plano, o último quadro do plano anterior (t − 1/30) é renderizado e comparado (sem estado: vale em qualquer ordem)
  // (janela de 2 quadros: um t "exato" no corte pode cair, por arredondamento, ainda no plano anterior; só se compara quando os dois quadros são de planos diferentes)
  const corte = CORTES.some(c => c > 0 && c > t - 2 * PASSO + 1e-6 && c <= t + 1e-6); let snapA = null;
  if (corte) { render(t - PASSO); snapA = snapJC(); }
  _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco), baseT = lumRosto(rostosTodos()), cores = corRostos(); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco), comT = lumRosto(rostosTodos());
  checaCor(cores, r, t);
  // [090 · regras 13/193] FIGURANTE CLAREADO: o rosto de QUALQUER cartão visível (não só do _foco) clareado mais de 25% pelos efeitos de luz = ERRO
  for (const k of Object.keys(comT)) if (baseT[k] > 0 && comT[k] / baseT[k] - 1 > 0.25) r.caixas.push(`ROSTO de ${k} clareado por efeito +${((comT[k] / baseT[k] - 1) * 100).toFixed(0)}% (vale para figurantes: regra 13)`);
  if (snapA) { const sB = snapJC(); if (snapA.cena !== sB.cena) { const e = jumpCut(snapA, sB); r.caixas.push(...e); r.corte = { de: snapA.cena, para: sB.cena, n: e.length }; } }
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro();
  { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230 && TETO_VISTO()) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); }   // [regra 33]
  if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`);   // [regra 15]
  { // [077 · regras 15/99/104] brilho em JANELA DESLIZANTE de 0,5 s, atravessando os cortes: |Δ| > 30 entre quaisquer dois quadros a ≤ 0,5 s = ERRO
    const h = _brHist; if (h.length && h[h.length - 1].t > t + 1e-6) h.length = 0; while (h.length && t - h[0].t > 0.5 + 1e-6) h.shift();
    if (!h.length || h[h.length - 1].t < t - 1e-6) { for (const q of h) if (Math.abs(q.b - r.brilho) > 30) { r.caixas.push(`BRILHO salta ${q.b.toFixed(0)} → ${r.brilho.toFixed(0)} em ${(t - q.t).toFixed(2)} s${q.cena !== r.cena ? ' (atravessa o corte ' + q.cena + ' → ' + r.cena + ')' : ''}`); break; }
      h.push({ t, b: r.brilho, cena: r.cena }); } }
  r.camKey = _camKey; if (_partida) r.partida = _partida;
  r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
// [077] medida no quadro RENDERIZADO, em faixas de 5% da altura: cor média (max−min dos canais, luminância) e textura (max−min da luminância dentro da faixa)
window.FAIXAS = t => { render(t); const gl = R.getContext(), out = []; gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _buf);
  for (let f = 0; f < 20; f++) { const y0 = Math.round(H * (1 - (f + 1) / 20)), y1 = Math.round(H * (1 - f / 20)); let r = 0, g = 0, b = 0, n = 0, lo = 999, hi = -1;
    for (let y = y0; y < y1; y += 7) for (let x = 20; x < W - 20; x += 11) { const i = (y * W + x) * 4, L = 0.299 * _buf[i] + 0.587 * _buf[i + 1] + 0.114 * _buf[i + 2]; r += _buf[i]; g += _buf[i + 1]; b += _buf[i + 2]; n++; lo = Math.min(lo, L); hi = Math.max(hi, L); }
    r /= n; g /= n; b /= n; out.push({ f: f * 5, rgb: [r, g, b].map(Math.round), spread: Math.round(Math.max(r, g, b) - Math.min(r, g, b)), lum: Math.round(0.299 * r + 0.587 * g + 0.114 * b), tex: Math.round(hi - lo) }); }
  return out; };
window._cards = cards; window._ev = s => eval(s);   // (depuração)
render(0);
window.READY = true;
