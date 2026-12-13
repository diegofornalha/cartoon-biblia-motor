// 088 · O filho pródigo (narração 085_o-filho-prodigo.mp3, 76,08 s; a última palavra termina em 76,16) — estilo Cartoon 3D.
// Sem texto, letras ou números. Nada de violência (o novilho é LEVADO pela corda; o abate não aparece), nada sensual, nenhuma bebida: a "vida dissoluta" é só
//   dinheiro gasto em ROUPAS (a banca de roupas) e em JOGO (o tabuleiro). A festa é um BANQUETE digno (mesa, pães, a lira; ninguém dança). Os PORCOS de perfil
//   (regra 186). O ABRAÇO do pai: o braço nas costas, nunca a mão no rosto (regras 31/185). O ANEL, a ROUPA e as SANDÁLIAS legíveis e entregues pelo servo.
//   Deus não aparece nesta parábola (nenhuma luz divina).
// Lugares: fazenda (x = 0), cidade distante (200), campo seco (240), chiqueiro (400), pátio do banquete (−200).
// Base: 085-isaias66 (a história mais recente, com a `lagrimas` e o `OMBRO_DES` corrigidos: regra 144) — infraestrutura, poses e a auditoria inteira
//   com os blocos [062]…[085] — + casos de teste [088] (abraço, entrega de mão em mão, pegar, olhar, fome, novilho inteiro, anel).
//   Casos que PRECISAM falhar: testeQuebra() (?teste=…), em scratchpad/088/testes.sh.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 76.88;   // áudio (76,08) + respiro de 0,8 s do render.sh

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
function casa(x, z, w, h, d, cor, y0 = 0) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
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
function migalhas(t, t0, P0) { _migReg = []; MIGALHAS.forEach((m, i) => { const a = t - t0 - i * 0.012; if (a < 0) return; const dx = (rnd(i) - 0.5) * 0.5, dz = (rnd(i * 3) - 0.5) * 0.25 + 0.12;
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
// ═════════ [088] LUGARES (distantes no mundo: um chão nunca invade o outro) ═════════
//   FAZENDA x = 0 (a casa do pai, o pátio de terra, a estrada que sai para a DIREITA) · CIDADE distante x = 200 (a banca de roupas e o jogo) ·
//   CAMPO SECO x = 240 (a fome) · CHIQUEIRO x = 400 (os porcos) · PÁTIO DO BANQUETE x = −200 (a festa, ao entardecer)
const FX = 0, CX = 200, SX = 240, PX = 400, BX = -200;
function elipG(rx, ry, rz, ws = 18, hs = 12) { const g = new THREE.SphereGeometry(1, ws, hs); g.scale(rx, ry, rz); return g; }
const pisoTx = (cor, linha, rep) => textura(cor, g => { g.strokeStyle = linha; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,250,235' : '120,90,60'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }, rep);
const blocoTx = (cor, rep = 1) => textura(cor, g => { g.strokeStyle = 'rgba(90,60,40,.40)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let i = 0; i < 4; i++) { const x = i * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,225' : '120,90,60'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 12, 3 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); } }, rep);
function morros(x, z, n = 5, larg = 140) { for (let i = 0; i < n; i++) { add(scene, new THREE.Mesh(elipG(18 + rnd(i * 3 + x) * 10, 7 + rnd(i * 5 + x) * 5, 10), toon(['#8aa860', '#7a9a54', '#94b068'][i % 3])), x + (i - (n - 1) / 2) * larg / n, 0, z - rnd(i * 7) * 15, 0.08); } }
const terraTx = (cor, rep) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,232,190' : '120,90,50'},${.10 + rnd(i * 3) * .12})`; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512, rx = 3 + rnd(i) * 10, ry = 2 + rnd(i + 1) * 5;
  for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) { g.beginPath(); g.ellipse(x + dx, y + dy, rx, ry, 0, 0, 7); g.fill(); } } }, rep);   // [088 revisão] TILEÁVEL (desenha nas 9 cópias): sem emenda na repetição

// ——— FAZENDA (x = 0): o pátio de terra diante da casa do pai; a estrada sai pela DIREITA (para onde o filho parte e de onde ele volta: regra 104) ———
const PORTA_F = V3(FX + 2.3, 1.15, -2.96);   // o vão da porta (de noite fica aceso: a festa lá dentro)
let PORTA_M = null;
{ add(scene, new THREE.Mesh(box(90, 0.06, 90), toon('#ffffff', { map: capim('#a8bc66', 44) })), FX, 0, -20, 0);
  const patio = new THREE.Mesh(new THREE.PlaneGeometry(16, 9), toon('#ffffff', { map: terraTx('#d8bf8a', 6) })); patio.rotation.x = -Math.PI / 2; patio.position.set(FX + 0.5, 0.045, -0.4); scene.add(patio);
  const est = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 70), toon('#ffffff', { map: terraTx('#d2b67e', 4) })); est.material.map.repeat.set(1, 14); est.rotation.set(-Math.PI / 2, 0, 0);
  const eg = new THREE.Group(); eg.add(est); est.position.set(0, 0.04, -35); eg.position.set(FX + 6.5, 0, 0.5); eg.rotation.y = -0.9; scene.add(eg);   // a estrada: do pátio para a direita e para o fundo
  add(scene, new THREE.Mesh(box(9, 3.3, 4), toon('#ffffff', { map: blocoTx('#ead6ae', 2) })), FX - 0.2, 1.65, -5.0, 0.04);
  add(scene, new THREE.Mesh(box(9.3, 0.22, 4.3), toon('#b8925a')), FX - 0.2, 3.41, -5.0, 0.03);
  PORTA_M = add(scene, new THREE.Mesh(box(1.3, 2.3, 0.05), new THREE.MeshBasicMaterial({ color: '#3a2418' })), PORTA_F.x, PORTA_F.y, PORTA_F.z, 0);
  for (const x of [FX - 3.0, FX - 0.6]) add(scene, new THREE.Mesh(box(0.8, 0.7, 0.05), new THREE.MeshBasicMaterial({ color: '#4a3020' })), x, 2.0, -2.97, 0);   // as janelas
  add(scene, new THREE.Mesh(box(1.7, 0.16, 0.5), toon('#9a6a3a')), PORTA_F.x, 2.42, -2.8, 0.02);   // a verga da porta
  morros(FX, -80, 6, 170);
  oliveira(FX - 6.2, -6.5, 1.1); oliveira(FX - 9.5, -2.5, 1.0);
}
const BANCO_F = { x: FX - 1.85, z: -1.82, h: 0.35 };   // o banco de pedra junto da casa: a bolsa fica nele até o filho pegar (05)
const BANCO_FM = add(scene, new THREE.Mesh(box(1.0, BANCO_F.h, 0.42), toon('#ffffff', { map: pedraTx })), BANCO_F.x, BANCO_F.h / 2, BANCO_F.z, 0.03);
OBST.push({ m: BANCO_FM, o: 'banco de pedra' });
// ——— CIDADE distante (x = 200): rua de lajes; casas ao fundo; a BANCA de roupas coloridas penduradas e o JOGO (tabuleiro em cima de um barril, ENTRE os dois jogadores) ———
const BANCA = new THREE.Group(); scene.add(BANCA);
const JOGO = new THREE.Group(); scene.add(JOGO);
const BARRIL = { x: CX + 4.0, z: -1.2, h: 0.95 };
const PEDRAS_J = [], MOEDAS_J = [];
{ add(scene, new THREE.Mesh(box(50, 0.06, 40), toon('#ffffff', { map: pisoTx('#e2cca2', 'rgba(150,120,80,.3)', 15) })), CX, 0, -6, 0);   // x 175–225
  const cores = ['#f0d8b0', '#e6c89a', '#f2e0c0', '#dcbc8c', '#ead2a8'];
  for (let i = 0; i < 9; i++) { const x = CX - 9 + i * 2.6, h = 3.6 + rnd(i * 7) * 1.6; add(scene, new THREE.Mesh(box(2.5, h, 2.6), toon('#ffffff', { map: blocoTx(cores[i % 5], 1) })), x, h / 2, -6.6 - rnd(i) * 0.8, 0.04);
    add(scene, new THREE.Mesh(box(0.7, 1.2, 0.05), new THREE.MeshBasicMaterial({ color: '#4a3020' })), x, 0.6 + 0.0, -5.28 - rnd(i) * 0.8, 0); }
  morros(CX, -80, 6, 170);
  // a banca: quatro varas, o toldo listrado e a vara de cima com SEIS roupas coloridas penduradas (lê "roupa" sem som), atrás de quem compra
  const vara = toon('#7a4a24'), BXB = CX - 1.0, BZB = -3.0;
  for (const [dx, dz] of [[-1.3, -0.5], [1.3, -0.5], [-1.3, 0.5], [1.3, 0.5]]) add(BANCA, new THREE.Mesh(cil(0.045, 0.05, 2.4, 8), vara), BXB + dx, 1.2, BZB + dz, 0.012);
  const toldo = add(BANCA, new THREE.Mesh(box(2.9, 0.06, 1.3), toon('#ffffff', { map: textura('#e8dcc0', g => { g.fillStyle = '#c0402a'; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 32, 512); }, 1) })), BXB, 2.42, BZB, 0.015);
  toldo.rotation.x = 0.12;
  add(BANCA, new THREE.Mesh(cil(0.03, 0.03, 2.7, 8), vara), BXB, 2.05, BZB - 0.3, 0.01).rotation.z = Math.PI / 2;
  const roupa = ['#3a6ac0', '#e8b830', '#8a2a8a', '#2a9a6a', '#e05a2a', '#c8202a'];
  roupa.forEach((c, i) => { const r = new THREE.Mesh(box(0.36, 0.9, 0.02), toon(c)); r.position.set(BXB - 1.05 + i * 0.42, 1.6, BZB - 0.3); BANCA.add(r); contorno(r, 0.015);
    const ombro = add(BANCA, new THREE.Mesh(box(0.5, 0.12, 0.02), toon(c)), BXB - 1.05 + i * 0.42, 2.0, BZB - 0.3, 0.012);
    add(BANCA, new THREE.Mesh(box(0.36, 0.05, 0.025), toon('#f2e6c8')), BXB - 1.05 + i * 0.42, 1.2, BZB - 0.29, 0); });   // a barra clara de cada roupa
  add(BANCA, new THREE.Mesh(box(2.4, 0.75, 0.6), toon('#9a6a3a')), BXB, 0.375, BZB + 0.1, 0.02);   // o balcão, ATRÁS de quem compra
  for (let i = 0; i < 4; i++) add(BANCA, new THREE.Mesh(box(0.42, 0.12, 0.34), toon(['#3a6ac0', '#e8b830', '#c8202a', '#2a9a6a'][i])), BXB - 0.8 + i * 0.52, 0.8, BZB + 0.1, 0.012);   // roupas dobradas no balcão
    // o jogo: barril, o tabuleiro xadrez claro/escuro, pedrinhas coloridas e a pilha de moedas
  add(JOGO, new THREE.Mesh(cil(0.34, 0.38, BARRIL.h, 16), toon('#ffffff', { map: textura('#a8743a', g => { g.fillStyle = '#5a3a1c'; g.fillRect(0, 60, 512, 26); g.fillRect(0, 420, 512, 26); for (let i = 0; i < 12; i++) { g.fillStyle = 'rgba(80,45,20,.25)'; g.fillRect(i * 43, 0, 4, 512); } }, 1) })), BARRIL.x, BARRIL.h / 2, BARRIL.z, 0.02);
  const tab = add(JOGO, new THREE.Mesh(box(0.66, 0.04, 0.66), toon('#ffffff', { map: textura('#f2e6c8', g => { g.fillStyle = '#7a4a24'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) g.fillRect(i * 128, j * 128, 128, 128); }, 1) })), BARRIL.x, BARRIL.h + 0.02, BARRIL.z, 0.012);
  for (let i = 0; i < 6; i++) { const m = add(JOGO, new THREE.Mesh(esfera(0.04, 10, 8), toon(i % 2 ? '#2a6ac0' : '#e8302a')), BARRIL.x - 0.24 + (i % 3) * 0.24, BARRIL.h + 0.07, BARRIL.z - 0.16 + Math.floor(i / 3) * 0.3, 0.01); PEDRAS_J.push(m); }
}
const MOEDA_GEO = cil(0.055, 0.055, 0.016, 18), MOEDA_MAT = toon('#f2c230', { emissive: new THREE.Color('#a87010'), emissiveIntensity: 0.25 });
const MOEDAS = Array.from({ length: 14 }, () => { const m = add(scene, new THREE.Mesh(MOEDA_GEO, MOEDA_MAT), 0, -9, 0, 0.008); m.visible = false; return m; });
let _mi = 0;
function moeda(P, rx = 0, s = 1) { const m = MOEDAS[_mi++]; if (!m) return null; m.visible = true; m.position.copy(P); m.rotation.set(rx, 0, 0); m.scale.setScalar(s); return m; }
// ——— CAMPO SECO (x = 240): terra rachada e o trigal que MURCHA e tomba na palavra "fome" (regra 29) ———
const TRIGO = [];
{ add(scene, new THREE.Mesh(box(28, 0.06, 80), toon('#ffffff', { map: terraTx('#c8a66e', 5) })), SX, 0, -10, 0);   // [088 rev 2] x 226–254: não encosta na rua da cidade (z-fighting)
  // [088 revisão · regra 140] a terra RACHADA em CÉLULAS FECHADAS (polígonos irregulares de 6 lados, com vão entre eles): nunca traços soltos (que formavam letras);
  //   textura tileável (cada célula desenhada nas 9 cópias), num plano grande sem borda à vista
  const rach = new THREE.Mesh(new THREE.PlaneGeometry(24, 40), new THREE.MeshBasicMaterial({ map: textura('#000000', g => { g.clearRect(0, 0, 512, 512); g.strokeStyle = 'rgba(110,74,40,.5)'; g.lineWidth = 3; g.lineJoin = 'round';
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { const cx = (a + 0.5 + (b % 2) * 0.5) * 128 + (rnd(a * 7 + b) - 0.5) * 30, cy = (b + 0.5) * 128 + (rnd(a * 3 + b * 11) - 0.5) * 30, pts = [];
      for (let q = 0; q < 6; q++) { const an = q / 6 * Math.PI * 2 + rnd(a + b * 5 + q) * 0.4, r = 46 + rnd(a * 13 + b * 7 + q * 3) * 12; pts.push([cx + r * Math.cos(an), cy + r * Math.sin(an) * 0.9]); }
      for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) { g.beginPath(); pts.forEach(([x, y], q) => q ? g.lineTo(x + dx, y + dy) : g.moveTo(x + dx, y + dy)); g.closePath(); g.stroke(); } } }, 1), transparent: true, depthWrite: false }));
  rach.material.map.repeat.set(8, 13); rach.rotation.x = -Math.PI / 2; rach.position.set(SX, 0.034, -10); scene.add(rach);   // [088 rev 2] 24 × 40 m só no campo seco: não vaza na rua da cidade (x 200)
  morros(SX, -80, 6, 170);
  for (let i = 0; i < 150; i++) { const x = SX - 3.6 + (i % 25) * 0.3 + (rnd(i) - 0.5) * 0.12, z = -2.6 - Math.floor(i / 25) * 0.42 + (rnd(i * 3) - 0.5) * 0.1;
    const G = new THREE.Group(); G.position.set(x, 0.03, z); scene.add(G);
    const haste = add(G, new THREE.Mesh(cil(0.012, 0.018, 0.9, 5), toon('#6aa83a')), 0, 0.45, 0, 0.006);
    const esp = add(G, new THREE.Mesh(elipG(0.04, 0.11, 0.04, 8, 6), toon('#d8b84a')), 0, 0.95, 0, 0.008);
    G.userData = { haste, esp, f: rnd(i * 9.7) }; TRIGO.push(G); }
  const arv = grupoCen('árvore seca', [[V3(SX + 4.2, 0, -5), V3(SX + 4.3, 2.2, -5), 0.16]]);
  add(arv, new THREE.Mesh(cil(0.11, 0.17, 2.2, 7), toon('#7a5a3a')), SX + 4.2, 1.1, -5, 0.02);
  for (const [a, l] of [[0.7, 1.0], [-0.6, 0.9], [0.2, 0.8]]) { const r = add(arv, new THREE.Mesh(cil(0.04, 0.07, l, 6), toon('#7a5a3a')), SX + 4.2 + Math.sin(a) * l * 0.5, 2.1 + Math.cos(a) * l * 0.45, -5, 0.012); r.rotation.z = -a; }
}
const _verde = new THREE.Color('#6aa83a'), _seco = new THREE.Color('#a8844a'), _ouro = new THREE.Color('#d8b84a'), _palha = new THREE.Color('#8a6a3a');
// k = 0 (trigo verde, em pé) … 1 (seco, tombado): cada haste tomba com um pequeno atraso (as do fundo depois)
function trigo(k) { let tomb = 0; TRIGO.forEach(G => { const u = G.userData, s = clamp((k - u.f * 0.3) / 0.7), e = sm(s);
  G.rotation.z = -1.35 * e * (0.8 + 0.4 * u.f); G.scale.y = 1 - 0.25 * e; u.haste.material = u.haste.userData.m0 || u.haste.material;
  if (!u.mats) { u.mats = [toon('#6aa83a'), toon('#d8b84a')]; u.haste.material = u.mats[0]; u.esp.material = u.mats[1]; }
  u.mats[0].color.copy(_verde).lerp(_seco, e); u.mats[1].color.copy(_ouro).lerp(_palha, e); tomb = Math.max(tomb, e); }); return tomb; }
// ——— CHIQUEIRO (x = 400): terra escura, a cerca de varas atrás, o COCHO com as vagens, a choça; os PORCOS de PERFIL (regra 186) ———
const COCHO = { x: PX - 0.9, z: -0.2, w: 1.3, h: 0.34, d: 0.42 };
const VAGENS = [];
{ add(scene, new THREE.Mesh(box(80, 0.06, 80), toon('#ffffff', { map: terraTx('#9a7a52', 16) })), PX, 0, -10, 0);
  const lama = new THREE.Mesh(new THREE.CircleGeometry(3.2, 30), toon('#7a5a3a')); lama.rotation.x = -Math.PI / 2; lama.scale.set(1.5, 0.8, 1); lama.position.set(PX + 0.6, 0.036, -2.6); scene.add(lama);
  const vara = toon('#8a6a44');
  for (let i = 0; i < 15; i++) add(scene, new THREE.Mesh(cil(0.05, 0.06, 1.25, 7), vara), PX - 7 + i * 1.0, 0.62, -4.4, 0.012);
  for (const y of [0.45, 0.95]) add(scene, new THREE.Mesh(box(14.2, 0.07, 0.06), vara), PX, y, -4.36, 0.012);
  add(scene, new THREE.Mesh(box(3.2, 2.2, 2.6), toon('#ffffff', { map: blocoTx('#b89a72', 1) })), PX + 4.5, 1.1, -7.5, 0.04);
  add(scene, new THREE.Mesh(box(3.5, 0.18, 2.9), toon('#8a6a3a')), PX + 4.5, 2.29, -7.5, 0.03);
  morros(PX, -80, 6, 170);
  // o cocho de madeira (aberto em cima, com as vagens escuras dentro)
  const mad = toon('#7a4a24');
  add(scene, new THREE.Mesh(box(COCHO.w, 0.05, COCHO.d), mad), COCHO.x, 0.06, COCHO.z, 0.01);
  for (const s of [-1, 1]) { add(scene, new THREE.Mesh(box(COCHO.w, COCHO.h, 0.05), mad), COCHO.x, COCHO.h / 2, COCHO.z + s * COCHO.d / 2, 0.01); add(scene, new THREE.Mesh(box(0.05, COCHO.h, COCHO.d), mad), COCHO.x + s * COCHO.w / 2, COCHO.h / 2, COCHO.z, 0.01); }
  for (let i = 0; i < 16; i++) { const v = add(scene, new THREE.Mesh(cil(0.022, 0.022, 0.2, 6), toon('#5a3a1e')), COCHO.x - 0.5 + (i % 8) * 0.14, 0.26, COCHO.z - 0.1 + Math.floor(i / 8) * 0.18, 0.006); v.rotation.set(Math.PI / 2, 0, 0.4 + rnd(i) * 2); VAGENS.push(v); }
}
// o PORCO: corpo rosado comprido, focinho em disco com as narinas, orelhas em triângulo, quatro pernas curtas que andam, rabinho enrolado. De PERFIL (gira em y).
function criaPorco(i) { const G = new THREE.Group(); scene.add(G); const cor = ['#f2a8a8', '#eab0a0', '#f0b8b0', '#e8a098'][i % 4], mt = toon(cor), escuro = toon('#c87878');
  add(G, new THREE.Mesh(elipG(0.5, 0.3, 0.28), mt), 0, 0.42, 0, 0.025);
  const cab = new THREE.Group(); cab.position.set(0.5, 0.48, 0); G.add(cab);
  add(cab, new THREE.Mesh(elipG(0.2, 0.19, 0.19), mt), 0.05, 0, 0, 0.022);
  const foc = add(cab, new THREE.Mesh(cil(0.09, 0.1, 0.12, 14), toon('#e88a8a')), 0.25, -0.04, 0, 0.015); foc.rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) { add(cab, new THREE.Mesh(esfera(0.018, 6, 5), new THREE.MeshBasicMaterial({ color: '#7a3a3a' })), 0.315, -0.04, s * 0.035, 0);
    const o = add(cab, new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.16, 4), mt), -0.02, 0.17, s * 0.11, 0.012); o.rotation.set(s * 0.5, 0, -0.5);
    add(cab, new THREE.Mesh(esfera(0.026, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.15, 0.06, s * 0.13, 0); }
  const pernas = [];
  for (const [px, pz] of [[0.3, 0.15], [0.3, -0.15], [-0.3, 0.15], [-0.3, -0.15]]) { const pg = new THREE.Group(); pg.position.set(px, 0.24, pz); G.add(pg); add(pg, new THREE.Mesh(cil(0.06, 0.055, 0.24, 8), mt), 0, -0.12, 0, 0.015); add(pg, new THREE.Mesh(cil(0.058, 0.06, 0.04, 8), escuro), 0, -0.24, 0, 0.01); pernas.push(pg); }
  const rabo = add(G, new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.014, 6, 14, Math.PI * 1.6), mt), -0.52, 0.5, 0, 0.008); rabo.rotation.y = Math.PI / 2;
  G.userData = { pernas, cab }; G.visible = false; return G; }
const PORCOS = Array.from({ length: 5 }, (_, i) => criaPorco(i));
// ry = 0 olha para +x (a direita da tela com a câmera de frente); fase = passos; come = a cabeça baixa no cocho
function poePorco(P, x, z, ry, fase = 0, come = 0, s = 1) { P.visible = true; P.position.set(x, 0.0, z); P.rotation.set(0, ry, 0); P.scale.setScalar(s);
  P.userData.pernas.forEach((pg, i) => pg.rotation.z = 0.35 * Math.sin(fase + (i === 0 || i === 3 ? 0 : Math.PI)));
  P.userData.cab.rotation.z = -0.55 * come + 0.08 * Math.sin(fase * 0.5); P.updateMatrixWorld(true); }
// o NOVILHO GORDO (de 084: corpo cheio e malhado, chifrinhos curtos), de PERFIL, levado pela corda
function criaNovilho() { const G = new THREE.Group(); scene.add(G); const mt = toon('#a8643a'), branco = toon('#f4efe4'), casco = toon('#3a2a22');
  add(G, new THREE.Mesh(elipG(0.85, 0.5, 0.45), mt), 0, 1.0, 0, 0.035);
  for (const [x, y, z, r] of [[0.2, 1.15, 0.36, 0.24], [-0.4, 1.0, 0.36, 0.26]]) add(G, new THREE.Mesh(esfera(r, 12, 8), branco), x, y, z, 0).scale.set(1.25, 0.85, 0.3);
  add(G, new THREE.Mesh(elipG(0.32, 0.31, 0.28), mt), 0.7, 1.18, 0, 0.03);
  const cab = new THREE.Group(); cab.position.set(1.02, 1.15, 0); G.add(cab); cab.rotation.z = -0.2;
  add(cab, new THREE.Mesh(elipG(0.28, 0.21, 0.2), branco), 0.08, 0, 0, 0.03);
  add(cab, new THREE.Mesh(elipG(0.15, 0.14, 0.19), toon('#f2b0a8')), 0.32, -0.1, 0, 0.025);
  for (const s of [-1, 1]) { const ch = add(cab, new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 8), toon('#f2ead2')), 0.0, 0.21, s * 0.13, 0.01); ch.rotation.set(s * 0.6, 0, 0.1);
    const or = add(cab, new THREE.Mesh(elipG(0.13, 0.05, 0.08), mt), -0.04, 0.08, s * 0.25, 0.012); or.rotation.y = s * 0.5;
    add(cab, new THREE.Mesh(esfera(0.032, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.22, 0.07, s * 0.13, 0); }
  const pernas = [];
  for (const [px, pz] of [[0.52, 0.2], [0.52, -0.2], [-0.52, 0.2], [-0.52, -0.2]]) { const pg = new THREE.Group(); pg.position.set(px, 0.8, pz); G.add(pg); add(pg, new THREE.Mesh(cil(0.1, 0.085, 0.72, 10), mt), 0, -0.36, 0, 0.02); add(pg, new THREE.Mesh(cil(0.09, 0.1, 0.09, 10), casco), 0, -0.75, 0, 0.01); pernas.push(pg); }
  add(G, new THREE.Mesh(cil(0.02, 0.02, 0.55, 6), mt), -0.88, 0.85, 0, 0.01).rotation.z = -0.18;
  G.userData = { pernas, cab }; G.visible = false; return G; }
const NOVILHO = criaNovilho();
function poeNovilho(x, z, ry, fase, s = 0.62) { const G = NOVILHO; G.visible = true; G.position.set(x, 0, z); G.rotation.set(0, ry, 0); G.scale.setScalar(s); G.userData.pernas.forEach((pg, i) => pg.rotation.z = 0.3 * Math.sin(fase + (i === 0 || i === 3 ? 0 : Math.PI))); G.updateMatrixWorld(true); }
// a CORDA (curva que pende entre a mão e o pescoço do novilho: regra 59/032 — corda cai em curva)
const CORDA = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(0.5, -0.2, 0), V3(1, 0, 0)]), 16, 0.012, 6), toon('#c8a060')); CORDA.visible = false; scene.add(CORDA);
function corda(A, Bp) { const M = A.clone().lerp(Bp, 0.5); M.y -= 0.18; CORDA.geometry.dispose(); CORDA.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([A, M, Bp]), 16, 0.014, 6); CORDA.visible = true; }
// ——— PÁTIO DO BANQUETE (x = −200): lajes, o muro do fundo com lamparinas, a MESA comprida com toalha (pães, frutas, jarros, a travessa coberta), sem bancos ———
const MESA_B = { x: BX - 0.7, z: -1.9, w: 3.0, h: 0.8, d: 0.85 };
{ add(scene, new THREE.Mesh(box(40, 0.06, 30), toon('#ffffff', { map: pisoTx('#d8c49a', 'rgba(140,110,70,.3)', 14) })), BX, 0, -2, 0);
  add(scene, new THREE.Mesh(box(16, 3.2, 0.4), toon('#ffffff', { map: blocoTx('#e2c898', 3) })), BX, 1.6, -4.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.4, 3.2, 9), toon('#ffffff', { map: blocoTx('#e2c898', 2) })), BX + s * 7.8, 1.6, -0.4, 0.04);
  morros(BX, -80, 6, 170);
  const M = MESA_B, mad = toon('#8a5a30');
  add(scene, new THREE.Mesh(box(M.w, 0.07, M.d), mad), M.x, M.h - 0.035, M.z, 0.015);
  add(scene, new THREE.Mesh(box(M.w + 0.04, 0.52, M.d + 0.04), toon('#ffffff', { map: textura('#f4ecd8', g => { g.fillStyle = '#c0402a'; g.fillRect(0, 440, 512, 30); g.fillStyle = '#e8b830'; g.fillRect(0, 474, 512, 12); }, 1) })), M.x, M.h - 0.3, M.z, 0.015);   // a toalha (cai até perto do chão: as pernas da mesa não aparecem)
  add(scene, new THREE.Mesh(box(M.w - 0.1, 0.27, M.d - 0.1), toon('#6a4428')), M.x, 0.14, M.z, 0);
  const paoMat = toon('#c8823a'), corte = toon('#f2d898');
  for (let i = 0; i < 4; i++) { const p = add(scene, new THREE.Mesh(elipG(0.14, 0.06, 0.1), paoMat), M.x - 1.15 + i * 0.75, M.h + 0.05, M.z + 0.18, 0.01);
    for (let c = -1; c <= 1; c++) add(p, new THREE.Mesh(box(0.012, 0.02, 0.12), corte), c * 0.06, 0.055, 0, 0).rotation.y = 0.5; }
  for (let i = 0; i < 3; i++) { const x = M.x - 0.8 + i * 0.9; add(scene, new THREE.Mesh(cil(0.18, 0.12, 0.07, 16), toon('#d8a640')), x, M.h + 0.04, M.z - 0.12, 0.012);
    for (let f = 0; f < 5; f++) add(scene, new THREE.Mesh(esfera(0.055, 10, 8), toon(['#c8302a', '#6a2a7a', '#f0902a', '#8aa83a', '#c8302a'][f])), x - 0.08 + (f % 3) * 0.08, M.h + 0.12 + Math.floor(f / 3) * 0.06, M.z - 0.12 + (f % 2) * 0.04, 0.006); }
  for (const x of [M.x - 1.35, M.x + 1.35]) add(scene, new THREE.Mesh(cil(0.08, 0.11, 0.3, 12), toon('#b8743a')), x, M.h + 0.15, M.z - 0.2, 0.012);   // os jarros
  // a travessa grande com a TAMPA em cúpula (o assado coberto, sem nada de sangue nem de bicho à vista)
  add(scene, new THREE.Mesh(cil(0.32, 0.26, 0.04, 20), toon('#e8e2d0')), M.x + 0.4, M.h + 0.02, M.z + 0.05, 0.012);
  add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.25, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon('#e8c060')), M.x + 0.4, M.h + 0.04, M.z + 0.05, 0.012);
  add(scene, new THREE.Mesh(esfera(0.035, 8, 6), toon('#a87a2a')), M.x + 0.4, M.h + 0.31, M.z + 0.05, 0.008);
}
const LAMP_B = [[BX - 4.5, 2.75, -4.35], [BX - 2.2, 2.75, -4.35], [BX + 2.2, 2.75, -4.35], [BX + 4.5, 2.75, -4.35]];
for (const [x, y, z] of LAMP_B) { add(scene, new THREE.Mesh(box(0.4, 0.12, 0.25), toon('#a87a4a')), x, y - 0.12, z, 0.012); add(scene, new THREE.Mesh(elipG(0.1, 0.045, 0.06), toon('#b8743a')), x, y, z + 0.04, 0.01); }
// ——— [088] ELENCO: o PAI (grisalho, manto vinho), o filho MAIS NOVO em quatro figurinos (corte seco entre eles, lição 004): de casa (verde), RICO na cidade
//     (laranja vivo com colar), POBRE no chiqueiro (pardo, desbotado e marcado — sem sangue), e com a MELHOR ROUPA na festa (branca e dourada);
//     o MAIS VELHO (oliva, barba escura), os dois SERVOS, o VENDEDOR, o JOGADOR, o DONO dos porcos, o MÚSICO, três da FOME e quatro CONVIDADOS ———
const ELENCO = {
  pai: { pele: '#d9a87e', manto: '#8a3a3a', barra: '#e6d3b0', faixa: '#e8c070', cabelo: '#c8c4bc', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  novo: { pele: '#e2b48c', manto: '#3a8a6a', faixa: '#e8c070', cabelo: '#4a2c1a', estilo: 'curto' },
  novoRico: { pele: '#e2b48c', manto: '#e0582a', barra: '#f2c230', faixa: '#8a2a8a', cabelo: '#4a2c1a', estilo: 'curto', colar: '#f2c230' },
  novoPobre: { pele: '#d8aa82', manto: '#8a7458', faixa: '#5a4630', cabelo: '#4a2c1a', estilo: 'curto' },
  novoFesta: { pele: '#e2b48c', manto: '#f4ecd8', barra: '#e8b830', faixa: '#c0402a', cabelo: '#4a2c1a', estilo: 'curto' },
  velho: { pele: '#c99a72', manto: '#5a6a3a', faixa: '#3a2a1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  servo: { pele: '#a8724e', manto: '#4a6a9a', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  servo2: { pele: '#e2b48c', manto: '#9a6a3a', faixa: '#3a2a1a', cabelo: '#6a4024', estilo: 'curto' },
  vendedor: { pele: '#8a5a3e', manto: '#2a7a6a', faixa: '#f2e6c8', cabelo: '#141018', estilo: 'curto', barba: '#141018' },
  jogador: { pele: '#c8905e', manto: '#5a3a8a', faixa: '#e8b830', cabelo: '#141018', estilo: 'curto', barba: '#141018' },
  dono: { pele: '#b98a62', manto: '#7a3a2a', faixa: '#e8dcc0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  musico: { pele: '#d0a07a', manto: '#3a5a9a', faixa: '#e8dcc0', cabelo: '#2a1d16', estilo: 'curto' },
  f1: { pele: '#c99a72', manto: '#8a7a6a', faixa: '#5a4a3a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  f2: { pele: '#e2b48c', manto: '#6a6a8a', faixa: '#e6d3b0', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#9a8a6a', cilios: true },
  f3: { pele: '#a8724e', manto: '#7a6a4a', faixa: '#3a2a1a', cabelo: '#9a9690', estilo: 'curto', barba: '#b0aca4' },
  g1: { pele: '#c99a72', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  g2: { pele: '#e2b48c', manto: '#5a6a9a', faixa: '#e6d3b0', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#c8883a', cilios: true },
  g3: { pele: '#d9a87e', manto: '#6a8a5a', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  g4: { pele: '#a8724e', manto: '#c8a040', faixa: '#3a5a3a', cabelo: '#1e1612', estilo: 'longo', capuz: '#3a6a5a', cilios: true },
};
const HD = { pai: 2.4, novo: 2.2, novoRico: 2.2, novoPobre: 2.4, novoFesta: 2.2, velho: 2.4, servo: 1.8, servo2: 1.6, vendedor: 1.6, jogador: 1.6, dono: 1.6 };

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
  if (p.pao && p.paoFrente === undefined) p = { ...p, paoFrente: true };   // [066] o pão na frente da barba
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0,
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };   // [064] campos da AUDIT de carinho/bebê
  Object.assign(_pose[k], { concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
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
const fumTx = (() => { const c = canvas(128, 128), g = c.getContext('2d'); for (let i = 0; i < 6; i++) { const x = 40 + rnd(i) * 48, y = 40 + rnd(i * 3) * 48, r = 26 + rnd(i * 5) * 22, gr = g.createRadialGradient(x, y, 2, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); } return tex(c); })();
const FUMOS = Array.from({ length: 46 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: fumTx, transparent: true, depthWrite: false, color: '#f2dcb8', opacity: 0 })); m.visible = false; scene.add(m); return m; });
let _fi = 0;
function fumo(x, y, z, s, o, cor = '#f2dcb8') { const m = FUMOS[_fi++]; if (!m || o <= 0.01) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = Math.min(0.85, o); m.material.color.set(cor); _parts.push(['fumaça', m]); }
// ——— ambientes novos ———
Object.assign(AMB, {
  templo: { top: '#1a2050', hor: '#3a4878', hs: '#ffe4c4', hg: '#4a2e3a', hi: 1.7, kc: '#ffd2a0', ki: 1.0, luz: '#fff0e0', fog: '#2a2030', nuv: '#5a6488' },
  palacio: { top: '#141838', hor: '#2a3460', hs: '#c8c0e8', hg: '#3a2a3a', hi: 1.15, kc: '#ffc890', ki: 0.55, luz: '#e8e0f4', fog: '#1a1420', nuv: '#5a6488' },
  memoria2: { top: '#a8804c', hor: '#d8b880', hs: '#e8d0a4', hg: '#706040', hi: 2.45, kc: '#e8c088', ki: 1.85, luz: '#e8d4b4', fog: '#c8a878', nuv: '#ecdcc0' },   // [075 revisão] lembrança mais baixa (brilho sem salto no corte)
  manha: { top: '#3a6cb8', hor: '#b4cce0', hs: '#ece2cc', hg: '#5a5840', hi: 1.45, kc: '#ffe4bc', ki: 1.2, luz: '#ece2d0', fog: '#b8c4b8', nuv: '#e8eae8' },   // [075 revisão] manhã mais baixa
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
const CITA = [
  [1.44, 1.68, ['pai']], [2.0, 2.88, ['novo', 'velho']], [3.12, 3.6, ['novo']], [7.12, 7.76, ['pai']], [12.36, 12.64, ['novo']], [23.0, 23.36, ['novoPobre']],
  [32.08, 32.64, ['pai']], [38.8, 39.04, ['pai']], [52.56, 53.2, ['velho']], [64.76, 65.12, ['pai']], [69.44, 70.56, ['velho']],
];
// [088 rev 3 · regra 6] citado de LONGE (não precisa de altura mínima, mas precisa estar à vista, inteiro e com o rosto livre): "esse aí" = o irmão na porta
const CITA_LONGE = [[61.12, 61.52, 'novoFesta']];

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
    else if (ergue && (br.mao[0] < 295 || bl.mao[0] > 305)) res.caixas.push(`${k}: mão passa da linha do meio (antebraços em X)`);
    else if (ergue && br.mao[0] - bl.mao[0] < 110 && !po.obede) _juntas[k] = br.mao[0] - bl.mao[0]; }   // [085, como em 078] as duas mãos em volta da manta do bebê não são "palmas juntas" (cruzar continua ERRO: ?teste=bebeX)
  // (G · regras 6/26/52) FATIA de cartão na borda de LADO: parte do corpo (u 150–450, ombro e joelho) dentro e parte fora do quadro = ERRO
  for (const [k] of vis) { let den = 0, fora = 0; for (const u of [80, 520]) for (const v of [330, 700]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[1]) > 1) continue; if (Math.abs(q[0]) <= 1) den++; else fora++; }
    if (den && fora && !_insert) res.caixas.push(`${k}: FATIA na borda de lado do quadro`); }
  // ——— [075] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (L · regra 12, de 072) LÁGRIMAS: nascem fora do nariz (|u−300| ≥ 85), nunca passam pelo rosto (v 330–480 com |u−300| < 150) e só DESCEM (y não sobe entre quadros)
  if (_t !== _gotaT) { _gotaPrev = _gotaCur; _gotaCur = {}; _gotaT = _t; }
  for (const g of _gotasReg) { const [u, v] = localCabeca(g.dono, g.P), du = Math.abs(u - 300);
    // [085 revisão] o canto do olho e a bochecha, medidos no DESENHO (rosto real da pose): nasce a ≤ 1/4 da largura do olho do canto de fora; nunca no nariz,
    //   nunca na altura da orelha (|u−300| > 100), nunca acima do olho, nunca fora do contorno do rosto (gota solta no ar)
    if (g.fase === 'olho' && Math.hypot(du - OLHO_U, v - OLHO_V) > OLHO_L / 4 + 6) res.caixas.push(`LÁGRIMA de ${g.dono} nasce longe do canto do olho (${Math.hypot(du - OLHO_U, v - OLHO_V).toFixed(0)} px > ${OLHO_L / 4} + 6)`);
    if (du < 40) res.caixas.push(`LÁGRIMA de ${g.dono} no nariz (|u−300| ${du.toFixed(0)})`);
    if (du > 100) res.caixas.push(`LÁGRIMA de ${g.dono} na altura da ORELHA, longe do olho (|u−300| ${du.toFixed(0)}: parece suor)`);
    if (v < OLHO_V - 8) res.caixas.push(`LÁGRIMA de ${g.dono} acima do olho (v ${v.toFixed(0)})`);
    if (v > OLHO_V + 45) res.caixas.push(`LÁGRIMA de ${g.dono} desce até a BOCA (v ${v.toFixed(0)} > ${OLHO_V + 45}: lê como baba)`);   // [085 revisão 2] a gota some acima da linha da boca
    if (g.fase !== 'olho' && v > OLHO_V + 15 && du < OLHO_U + 4) res.caixas.push(`LÁGRIMA de ${g.dono} desce por DENTRO do rosto (|u−300| ${du.toFixed(0)}: tem de ir para a borda)`);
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
  if (_alt >= 0.25 && _foco.length) for (const [o, oc] of vis) { if (_foco.includes(o)) continue; const dO = cam.position.distanceTo(oc.m.position);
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
    for (const m of _migReg) { if (!m.visible) continue; if (_t > 33.8 && m.position.y > 0.05 && Math.abs(m.position.y - BANCO_H - 0.012) > 0.02) { res.caixas.push('MIGALHA parada no ar'); break; } }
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
    // ——— [086] (S1 · regras 20/39, trazida da 086 aprovada) BRONCA sem violência: nenhum dedo em riste, nenhuma cara de raiva (bronca = 'firme'), ninguém com a mão erguida acima do ombro
    if (_serio) for (const [k] of vis) { const po = _pose[k]; if (!po) continue;
      if (po.dedo) res.caixas.push(`TRETA: ${k} com o dedo em riste`);
      if (['angry', 'bravo', 'grita', 'falaBravo'].includes(po.e)) res.caixas.push(`TRETA: ${k} com cara de raiva (${po.e})`);
      if (po.arms) for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (b.mao[1] < 440) res.caixas.push(`TRETA: ${k} com a mão erguida acima do ombro`); } }
    // ——— [088 revisão] (J1 · regras 78/81/130) CORTE entre planos seguidos: a MESMA pessoa com < 15% de diferença de tamanho E < 10% de deslocamento na tela = JUMP CUT;
    //   e a pose das mãos não pode pular no corte (mão a > 60 px do lugar onde estava no último quadro do plano anterior) = POSE PULA NO CORTE
    { const cur = {}; for (const [k, c] of vis) { const T = topoCartao(k), P = c.m.position, a = proj(T.x, T.y, T.z), b = proj(P.x, P.y, P.z), m = proj(P.x, P.y + 0.9, P.z), po = _pose[k] || {};
        if (a[2] >= 1 || Math.abs(m[0]) > 1 || Math.abs(m[1]) > 1) continue; cur[k] = { alt: (a[1] - b[1]) / 2, x: m[0] / 2, maos: po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null, sem: !!(po.semBraco) }; }
      const A = _jcAnt;
      if (A && Math.abs(_t - A.t) <= 0.001) res.caixas.push(...A.err);
      else { const err = [];
        if (A && A.cena !== _cena && _t - A.t > 0.001 && _t - A.t < 0.05 && !_insert && !A.insert) for (const k of Object.keys(cur)) { const p = A.cur[k], q = cur[k]; if (!p) continue;
          if (Math.abs(q.alt / p.alt - 1) < 0.15 && Math.abs(q.x - p.x) < 0.10) err.push(`JUMP CUT: ${k} com ${(Math.abs(q.alt / p.alt - 1) * 100).toFixed(0)}% de tamanho e ${(Math.abs(q.x - p.x) * 100).toFixed(0)}% de deslocamento no corte ${A.cena} → ${_cena}`);
          if (p.maos && q.maos && !p.sem && !q.sem) { const d = Math.max(...[0, 1].map(i => Math.hypot(p.maos[i][0] - q.maos[i][0], p.maos[i][1] - q.maos[i][1]))); if (d > 60) err.push(`POSE PULA NO CORTE: ${k} (mão a ${d.toFixed(0)} px) ${A.cena} → ${_cena}`); } }
        _jcAnt = { t: _t, cena: _cena, cur, err, insert: _insert }; res.caixas.push(...err); } }
    // ——— [088 rev 3] (C3 · regra 6) quem a frase cita de LONGE ("esse aí"): o cartão desenhado, inteiro no quadro e com o ROSTO livre (nenhum cartão na frente) = senão ERRO
    for (const [a, b, k] of CITA_LONGE) if (_t >= a && _t < b) { const c = cards[k];
      if (!c.m.visible) { res.caixas.push(`CITADO ${k} não está na tela ("esse aí" aponta para o vazio)`); continue; }
      let fora = false; for (const u of [80, 520]) for (const v of [150, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora = true; }
      if (fora) res.caixas.push(`CITADO ${k} cortado pela borda`);
      const quem = atrasDeCartao(rostoCartao(k), vis.filter(([o]) => o !== k)); if (quem) res.caixas.push(`CITADO ${k} com o rosto escondido atrás de ${quem}`); }
    // (C4 · regras 121/185, rev 3) a MÃO de um a < 8% da largura do COTOVELO/antebraço de outro (na tela, à altura do peito) = braços enganchados (fora de abraço/toque/entrega)
    if (!_toques.length && !_abraco && !_dar) for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.semBraco) continue;
      for (const sd of [-1, 1]) { const Hm = poseCartao(k, ...bracoPos(po.arms, sd).mao), a = proj(Hm.x, Hm.y, Hm.z); if (a[2] >= 1 || Hm.y < 0.75) continue;
        for (const [o] of vis) { const pq = _pose[o]; if (o === k || !pq || !pq.arms || pq.semBraco) continue;
          for (const so of [-1, 1]) { const bo = bracoPos(pq.arms, so), pts = [bo.cot, [(bo.cot[0] + bo.mao[0]) / 2, (bo.cot[1] + bo.mao[1]) / 2]];
            for (const [u, v] of pts) { const Q = poseCartao(o, u, v), q = proj(Q.x, Q.y, Q.z), d = Math.hypot(a[0] - q[0], (a[1] - q[1]) * H / W) / 2;
              if (d < 0.08 && Math.abs(u - 300) > 60 && cam.position.distanceTo(cards[o].m.position) < cam.position.distanceTo(cards[k].m.position) - 0.05) {   /* o braço do outro NA FRENTE da mão (a mão some atrás dele) */ res.caixas.push(`MÃO de ${k} a ${(d * 100).toFixed(1)}% do braço de ${o} (braços enganchados)`); break; } } } } } }
    // ——— [088 rev 4] (A1 · regras 2/14) CARTÃO que APARECE ou SOME de um quadro para o seguinte DENTRO do mesmo plano = ERRO (entrar/sair se vê acontecendo)
    { const vs = vis.map(([k]) => k).sort().join(','), A = _visAnt;
      if (A && Math.abs(_t - A.t) <= 0.001) res.caixas.push(...A.err);
      else { const err = [];
        if (A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) { const a = new Set(A.vs.split(',').filter(Boolean)), b = new Set(vs.split(',').filter(Boolean));
          for (const k of b) if (!a.has(k)) err.push(`CARTÃO ${k} SURGE de um quadro para o outro no plano ${_cena}`);
          for (const k of a) if (!b.has(k)) err.push(`CARTÃO ${k} SOME de um quadro para o outro no plano ${_cena}`); }
        _visAnt = { t: _t, cena: _cena, vs, err }; res.caixas.push(...err); } }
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
    for (const k of ks) { const [x, z] = posFn(k, tt); let den = 0, fora = 0;
      for (const y of [0.6, 1.34]) for (const s of [-1, 1]) { const q = proj(x + Rr.x * 0.5 * s, y, z + Rr.z * 0.5 * s); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fora++; }
      const qt = proj(x, 1.92, z), qc = proj(x, 0.76, z);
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
const SEED = { pai: 3, novo: 7, novoRico: 11, novoPobre: 13, novoFesta: 17, velho: 19, servo: 23, servo2: 29, vendedor: 31, jogador: 37, dono: 41, musico: 43, f1: 47, f2: 53, f3: 59, g1: 61, g2: 67, g3: 71, g4: 73 };
// ——— [088 · regra 111] TABELA DE LUMINÂNCIA por ambiente (brilho médio do quadro, medido no render pela AUDIT; vizinhos no tempo com |Δ| ≤ 25):
//     fazenda de dia ~140 · cidade ~140 · campo seco (tarde quente, o MESMO céu azul) ~135 · chiqueiro ~130 · lembrança (moldura dourada) ~130 ·
//     fazenda ao entardecer (o MESMO céu azul, só a luz esquenta e baixa: regras 23/67) ~120 · pátio do banquete ~120 ———
Object.assign(AMB, {
  faz: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.6, kc: '#fff0d4', ki: 1.4, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  cid: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.45, kc: '#fff0d4', ki: 1.25, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  seco: { top: '#3f7fd0', hor: '#c4dcec', hs: '#ffe6c4', hg: '#7a6040', hi: 1.45, kc: '#ffd8a0', ki: 1.3, luz: '#fff0dc', fog: '#e8d4b0', nuv: '#ffffff' },
  chiq: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#f4ecdc', hg: '#6a5a48', hi: 1.75, kc: '#f4ead4', ki: 1.5, luz: '#f6f0e6', fog: '#dcd4c0', nuv: '#ffffff' },
  fazB: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.4, kc: '#fff0d4', ki: 1.2, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  tardeQ: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#ffd8b0', hg: '#5a4a40', hi: 1.35, kc: '#ffa860', ki: 1.2, luz: '#fae6d4', fog: '#e0c8b0', nuv: '#fff0e0' },
});
// palavras de 4+ letras (lidas do JSON) e instantes de AÇÃO (regras 66/108/122/158/172): nunca pisca dentro de [início − 0,3; fim + 0,3], nem a ±0,3 s de uma AÇÃO,
//   nem nos primeiros 0,2 s de um plano
const KEYS_I = [[0.222,0.24],[0.36,0.84],[1.04,1.2],[2,2.24],[2.32,2.88],[3.12,3.28],[3.36,3.6],[3.68,4],[4.16,4.4],[4.667,4.88],[5.56,5.76],[5.84,6],[6.16,6.96],[8.4,8.88],[9.24,9.76],[9.84,10.24],[10.347,11.12],[11.16,11.44],[11.52,11.68],[11.76,12.32],[12.48,12.64],[12.72,12.96],[13.12,13.52],[13.76,14.16],[14.8,15.36],[15.76,16.32],[16.427,16.64],[16.68,17.04],[17.4,17.6],[17.96,18.8],[19.2,19.44],[19.6,20.08],[20.24,20.48],[20.52,20.64],[21.067,21.28],[21.48,21.84],[22.12,22.96],[23.12,23.36],[23.6,23.76],[23.84,24.16],[24.56,25.04],[25.32,25.68],[25.76,26.08],[26.28,26.48],[26.56,26.72],[26.88,27.28],[27.52,28.32],[28.6,28.88],[28.96,29.12],[29.2,29.76],[30.32,30.56],[30.76,31.6],[31.84,32],[33.08,33.6],[33.68,33.92],[34.76,35.04],[35.28,35.44],[35.84,36.24],[36.32,36.4],[36.48,37.44],[37.48,37.68],[37.76,37.92],[37.96,38.16],[38.24,38.72],[39.72,40.2],[40.24,40.96],[41.04,41.84],[42.28,42.56],[42.64,42.96],[43.12,43.44],[43.68,44.32],[44.56,44.72],[44.76,45.04],[45.12,45.44],[45.52,46],[46.28,46.64],[46.8,47.28],[47.64,48],[48.08,48.4],[48.48,48.8],[49,49.28],[49.32,49.84],[50.04,50.24],[50.48,50.72],[50.8,51.28],[51.52,52.32],[52.64,52.88],[53,53.2],[53.32,53.6],[53.76,54.32],[54.4,54.56],[54.64,55.44],[55.92,56.08],[56.16,56.64],[56.72,57.12],[57.84,58.08],[58.4,58.64],[58.72,59.093],[59.24,59.44],[59.52,59.84],[60.28,60.96],[61.12,61.28],[61.6,61.92],[61.96,62.16],[62.28,62.64],[62.8,63.04],[63.2,63.36],[63.44,64.64],[65.36,66.08],[66.56,66.76],[66.96,67.52],[67.84,68.08],[68.48,68.8],[69.56,69.68],[69.76,70.56],[70.92,71.12],[71.2,71.52],[72.64,73.12],[73.2,73.36],[73.4,73.6],[73.88,74.32],[74.453,74.88],[75,75.2],[75.44,75.76]];
const KEYS = KEYS_I.map(x => x[0]);
const ACOES = [1.6, 2.5, 4.2, 10.1, 12.9, 13.7, 16.4, 18.3, 19.6, 21.1, 26.6, 27.4, 29.2, 30.8, 33.7, 36.5, 39.3, 40.65, 41.1, 42.7, 45.75, 46.5, 47.1, 48.3, 51.6, 53.4, 55.0, 56.2, 57.6, 59.6, 61.3, 65.6, 68.0, 69.6, 72.7, 75.1];
const CORTES = [0, 2.96, 7.00, 9.00, 11.76, 13.60, 15.44, 17.30, 18.90, 20.70, 23.00, 25.10, 28.40, 29.80, 31.65, 34.50, 37.45, 39.65, 40.60, 42.00, 44.35, 46.15, 47.50, 49.30, 50.60, 52.35, 54.40, 56.70, 60.30, 64.65, 70.60];
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
const DIR = { chega: -1, parte: 1, volta: -1, corre: 1, novilho: 1, sai: -1 };   // [regra 104] o filho PARTE para a direita da tela e VOLTA da direita para a esquerda; o pai corre para a direita, ao encontro dele
// ——— [084/085] AUDIT própria ———
let _tAnt = null, _grupo = null, _conta = [], _devora = null, _olhar = null, _precisaMoldura = false, _sonhoObjs = [], _origemDar = null;
let _aguas = [], _rioCorre = null, _rioAnt = null, _consolo = null;
const OMBRO_DES = [[222, 478], [378, 478]];   // [085 revisão 2] a QUINA do ombro desenhado (onde a manga nasce, logo abaixo do pescoço)   // [085 revisão] o ombro DESENHADO (onde o braço da túnica nasce), não o peito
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
    const E = ba.cot, a1 = Math.atan2(E[0] - OMBRO[sd], E[1] - 455), f0 = Math.atan2(ba.mao[0] - E[0], ba.mao[1] - E[1]), f1 = -sd * Math.acos(clamp((535 - E[1]) / 120, -1, 1));
    const P1 = { ...SOLTO_O, ...angDe(sd, a1, f1) }, H1 = bracoPos(P1, sd).mao, r1 = ramoDe(P1, sd), q1 = 0.42;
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
// ═════════ [088] adereços desta história ═════════
// a BOLSA de moedas: o saco de pano cru (toon2.desenhaSaco, regras 107/118), preso pelo cordão; estado = modo ('p' pendurado, 'a' apoiado) + quão cheio
const BOLSA = mkAdereco(300, 360, (g, e) => desenhaSaco(g, 150, 40, 1, +e.slice(1), e[0] === 'a' ? 'apoiado' : 'pendurado'), 0.0013);
const BOLSA_GRIP = [150, 30], BOLSA_BASE = [150, 258];
const COR_BOLSA = '#e6d2a6';
// a MELHOR ROUPA: a túnica branca com as barras douradas, pendurada pela gola (a mão do servo, depois a do filho, segura a gola)
function desenhaRoupa(g) {
  const forma = () => { g.beginPath(); g.moveTo(120, 30); g.lineTo(200, 30); g.lineTo(300, 70); g.lineTo(312, 190); g.lineTo(262, 196); g.lineTo(250, 120); g.lineTo(252, 420); g.lineTo(68, 420); g.lineTo(70, 120); g.lineTo(58, 196); g.lineTo(8, 190); g.lineTo(20, 70); g.closePath(); };
  forma(); g.fillStyle = '#f6efdc'; g.fill(); g.save(); forma(); g.clip();
  g.fillStyle = '#e8b830'; g.fillRect(0, 372, 320, 30); g.fillRect(0, 406, 320, 8); g.fillStyle = '#c0402a'; g.fillRect(0, 360, 320, 10);
  g.save(); g.translate(286, 190); g.rotate(-0.12); g.fillStyle = '#e8b830'; g.fillRect(-40, -26, 80, 22); g.restore(); g.save(); g.translate(34, 190); g.rotate(0.12); g.fillStyle = '#e8b830'; g.fillRect(-40, -26, 80, 22); g.restore();
  g.fillStyle = 'rgba(200,180,140,.45)'; g.fillRect(208, 60, 44, 360); g.strokeStyle = 'rgba(160,130,90,.6)'; g.lineWidth = 5; for (const x of [120, 160, 200]) { g.beginPath(); g.moveTo(x, 90); g.quadraticCurveTo(x + 8, 250, x - 4, 410); g.stroke(); }
  g.restore(); forma(); g.lineWidth = 8; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
  g.beginPath(); g.ellipse(160, 34, 34, 16, 0, 0, Math.PI); g.lineWidth = 12; g.strokeStyle = '#e8b830'; g.stroke(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); }
const ROUPA = mkAdereco(320, 440, desenhaRoupa, 0.0017);
const ROUPA_GRIP = [160, 26], COR_ROUPA = '#f6efdc';
// o INSERT desenhado (preso à câmera, de 084): o servo põe o ANEL no dedo e depois as SANDÁLIAS nos pés do filho; a imagem desce do anel para os pés (pan contínuo)
const INS_PX = 2 * 0.5 * Math.tan(17 * Math.PI / 180) / 1920;
const R_ANEL = { r0: [960, 1240], r2: [700, 1060] };
const anelEm = t => { const k = ease(t, 46.28, 46.62); return [lerp(R_ANEL.r0[0], R_ANEL.r2[0], k), lerp(R_ANEL.r0[1], R_ANEL.r2[1], k)]; };
const panIns = t => 1900 * ease(t, 46.66, 46.92);
function desenhaIns(g, t) { const ink = INK, oy = panIns(t);
  const gr = g.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#c8d8b0'); gr.addColorStop(0.5, '#d8c49a'); gr.addColorStop(1, '#c8a878'); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.filter = 'blur(20px)'; g.fillStyle = 'rgba(234,214,174,.8)'; g.fillRect(-100, 80 - oy * 0.3, 700, 600); g.fillStyle = 'rgba(122,154,90,.5)'; g.fillRect(700, 60 - oy * 0.3, 500, 420); g.restore();
  g.save(); g.translate(0, -oy);
  const tubo = (pts, w, cor) => { g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.lineWidth = w + 22; g.strokeStyle = ink; g.stroke(); g.lineWidth = w; g.strokeStyle = cor; g.stroke(); };
  const bola = (x, y, rx, ry, cor, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fillStyle = cor; g.fill(); g.lineWidth = 11; g.strokeStyle = ink; g.stroke(); };
  const pf = '#d8aa82', ps = '#a8724e';
  // ——— a MÃO do filho (de cima e da esquerda, manga parda), o dorso para cima, os dedos para a direita ———
  tubo([[-200, 300], [330, 860]], 230, '#8a7458');
  bola(470, 960, 230, 150, pf, 0.4);
  for (const [x0, y0, x1, y1] of [[580, 860, 800, 950], [620, 950, 850, 1060], [600, 1040, 800, 1150], [550, 1110, 720, 1210]]) tubo([[x0, y0], [x1, y1]], 70, pf);
  tubo([[380, 1060], [480, 1180]], 72, pf);   // o polegar
  // o ANEL (dourado, com a pedra vermelha): desliza da ponta para a base do dedo NA palavra
  const [rx, ry] = anelEm(t), pousou = t >= 46.62;
  const anel = () => { g.beginPath(); g.ellipse(rx, ry, 70, 112, 0.45, 0, 7); g.lineWidth = 58; g.strokeStyle = ink; g.stroke(); g.lineWidth = 36; g.strokeStyle = '#f2c230'; g.stroke();
    g.lineWidth = 7; g.strokeStyle = 'rgba(255,248,200,.9)'; g.beginPath(); g.ellipse(rx, ry, 70, 112, 0.45, 3.6, 4.6); g.stroke();
    bola(rx - 56, ry - 96, 48, 38, '#c8202a', 0.45); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(rx - 68, ry - 106, 13, 8, -0.4, 0, 7); g.fill(); };
  anel();
  // a mão do SERVO (de baixo e da direita, manga azul): os dedos seguram o anel até ele pousar, depois a mão se abre e sai para a direita
  const sai = ease(t, 46.64, 46.9), mx = rx + 150 + 420 * sai, my = ry + 150 + 220 * sai;
  tubo([[1250, 1600], [mx + 60, my + 60]], 170, '#4a6a9a');
  bola(mx, my, 100, 80, ps, -0.5);
  if (!pousou) { tubo([[mx - 60, my - 40], [rx + 30, ry + 40]], 42, ps); tubo([[mx - 10, my - 80], [rx + 50, ry - 10]], 42, ps); }
  else for (let q = 0; q < 4; q++) tubo([[mx - 50 + q * 6, my - 50 + q * 26], [mx - 140 + q * 4, my - 30 + q * 26]], 38, ps);
  // ——— os PÉS do filho (embaixo, y 2300…2900) e as SANDÁLIAS que o servo encaixa (entram pela direita, deslizando no chão) ———
  g.fillStyle = '#b89a6a'; g.fillRect(0, 3050, 1080, 900); g.fillStyle = 'rgba(120,90,50,.35)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.ellipse(rnd(i) * 1080, 3080 + rnd(i * 3) * 760, 18, 7, 0, 0, 7); g.fill(); }
  tubo([[340, 2300], [360, 3180]], 150, '#8a7458'); tubo([[720, 2300], [700, 3180]], 150, '#8a7458');   // a barra da túnica e as canelas
  const ks = ease(t, 46.8, 47.25), dx = 520 * (1 - ks);
  const sola = (x) => { g.beginPath(); g.ellipse(x, 3500, 150, 250, 0, 0, 7); g.fillStyle = '#7a4a24'; g.fill(); g.lineWidth = 12; g.strokeStyle = ink; g.stroke(); g.beginPath(); g.ellipse(x, 3500, 120, 220, 0, 0, 7); g.fillStyle = '#a8743a'; g.fill(); };
  sola(360 + dx); sola(700 + dx);
  for (const x of [360, 700]) { bola(x, 3420, 120, 210, pf); for (let q = 0; q < 5; q++) bola(x - 80 + q * 40, 3230 + Math.abs(q - 2) * 14, 22, 26, pf); }
  if (ks > 0.98) for (const x of [360, 700]) { tubo([[x - 120, 3360], [x + 120, 3400]], 26, '#7a4a24'); tubo([[x - 110, 3500], [x + 110, 3500]], 26, '#7a4a24'); }   // as tiras, por cima do pé, depois de encaixar
  // as duas mãos do servo empurram as sandálias (da direita), depois se abrem e saem
  const sm2 = ease(t, 47.25, 47.45);
  for (const [x, y] of [[700 + dx + 170 + 300 * sm2, 3560], [360 + dx + 170 + 300 * sm2, 3660]]) { tubo([[1300, y + 260], [x + 40, y + 40]], 150, '#4a6a9a'); bola(x, y, 90, 70, ps, -0.3); }
  g.restore(); }
const INS = mkAdereco(1080, 1920, desenhaIns, INS_PX);
INS.m.material.depthTest = false; INS.m.material.fog = false; INS.m.renderOrder = 30;
const ANEL_P = new THREE.Object3D(); scene.add(ANEL_P);
let _jcAnt = null, _visAnt = null;   // [088 revisão] o último quadro do plano anterior (AUDIT de jump cut e de pose no corte)
function insertAnel(t, luz = '#d6d6d6') { const A = INS; A.g.clearRect(0, 0, 1080, 1920); desenhaIns(A.g, t); A.t.needsUpdate = true; A.key = null;
  A.m.visible = true; A.m.position.copy(cam.position).add(V3(0, 0, -0.5).applyQuaternion(cam.quaternion)); A.m.quaternion.copy(cam.quaternion); A.m.material.color.set(luz); A.m.scale.set(1, 1, 1); A.m.updateMatrixWorld();
  const [rx, ry] = anelEm(t), oy = panIns(t); ANEL_P.position.copy(ptAdereco(A, rx, ry - oy)); ANEL_P.updateMatrixWorld();
  if (t < 46.65) { _dar = { nome: 'anel', obj: ANEL_P, destino: ptAdereco(A, R_ANEL.r2[0], R_ANEL.r2[1] - oy), palavra: 46.62, desde: 46.25, dono: null, recebe: null }; _obj = ['anel', () => (2 * 128 + 70) / 1920]; _objMin = 0.10; } }
// a mesinha da lembrança (14): atrás de quem come, com o cesto de pães
const MESA_F = new THREE.Group(); scene.add(MESA_F);
{ const mad = toon('#8a5a30'); add(MESA_F, new THREE.Mesh(box(1.6, 0.07, 0.6), mad), FX - 0.1, 0.78, -1.75, 0.012);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(MESA_F, new THREE.Mesh(box(0.06, 0.74, 0.06), mad), FX - 0.1 + sx * 0.72, 0.37, -1.75 + sz * 0.24, 0.01);
  add(MESA_F, new THREE.Mesh(cil(0.24, 0.18, 0.16, 16), toon('#b8844a')), FX - 0.5, 0.9, -1.75, 0.012);
  for (let i = 0; i < 3; i++) add(MESA_F, new THREE.Mesh(elipG(0.11, 0.05, 0.08), toon('#c8823a')), FX - 0.58 + i * 0.08, 1.0 + (i % 2) * 0.03, -1.75, 0.008);
  for (let f = 0; f < 4; f++) add(MESA_F, new THREE.Mesh(esfera(0.055, 10, 8), toon(['#c8302a', '#6a2a7a', '#f0902a', '#c8302a'][f])), FX + 0.3 + (f % 2) * 0.1, 0.86 + Math.floor(f / 2) * 0.07, -1.75, 0.006); }

// [088] a distância da câmera que deixa TODOS os pontos (pessoas: ±0,5 m, do pé a 1,8 m) dentro de |x| ≤ m na tela (regras 6/52): calculada uma vez por plano
const _fitCache = {};
function fitD(key, al, yaw, dy, fov, pts, m = 0.9) { if (_fitCache[key]) return _fitCache[key]; let d = 2.0;
  for (; d < 40; d += 0.05) { camAt(pos(al, yaw, d, dy), al, fov, false); const Rr = camR(); let ok = true;
    for (const [x, z] of pts) for (const y of [0.15, 1.8]) for (const sg of [-0.5, 0.5]) { const q = proj(x + Rr.x * sg, y, z + Rr.z * sg); if (q[2] >= 1 || Math.abs(q[0]) > m) ok = false; }
    if (ok) break; }
  return (_fitCache[key] = d); }
function camFit(tt, a, b, al, y0, y1, dy, fov, pts, push = 1.06) { const d1 = fitD(_cena + 'b', al, y1, dy, fov, pts), d0 = fitD(_cena + 'a', al, y0, dy, fov, pts) * push;
  camMove(tt, a, b, pos(al, y0, d0, dy), pos(al, y1, d1, dy), al, al, fov, fov, false); }
// [088 revisão] ABRAÇO de 064-rute (aprovado): quem (à frente, z + 0,1) fica do lado sdQ do outro; o braço PRÓXIMO de cada um passa POR TRÁS do outro
//   (p.semBraco) e só a MÃO aparece no lado de lá (p.maosOutro): a de quem abraça na escápula do outro, a do outro na cintura de quem abraça.
//   Os rostos a ~0,59 m (as cabeças só encostam no contorno); quem está de olhos fechados não se inclina (regra 95).
function abraco(quem, outro, xO, z, sdQ, k, pQ, pO, L, sep = 0.59) {
  const xQ = xO + sdQ * sep, DQ = ELENCO[quem], DO = ELENCO[outro];
  poe(quem, xQ, z + 0.1); poe(outro, xO, z);
  const ladoQ = sdQ < 0 ? 'd' : 'e', ladoO = sdQ < 0 ? 'e' : 'd', fechado = k >= 0.6;
  const vaiQ = sdQ < 0 ? ikBaixo(1, 300 - sdQ * 190, 520) : ikBaixo(-1, 300 - sdQ * 190, 520);
  const vaiO = sdQ < 0 ? ikBaixo(-1, 300 + sdQ * 190, 560) : ikBaixo(1, 300 + sdQ * 190, 560);
  const escap = [300 - sdQ * 105, 450], cint = [300 + sdQ * 138, 500];   // [088 rev 3] a mão do outro nas COSTAS de quem abraça (borda do corpo, altura da escápula), não na cintura
  const maoNoOutro = { de: [escap[0] - sdQ * 34, escap[1] - 18], ate: escap, manga: DQ.manto, pele: DQ.pele };
  const maoNoQuem = { de: [cint[0] + sdQ * 34, cint[1] + 6], ate: cint, manga: DO.manto, pele: DO.pele };
  pessoa(quem, xQ, z + 0.1, { blink: false, look: 0, ...pQ, ...angMix(SOLTO, { ...SOLTO, ...vaiQ }, Math.min(1, k / 0.6)), ...(fechado ? { semBraco: ladoQ } : {}) }, L);   // [rev 3] a mão do filho NÃO aparece (o braço dele fica todo atrás do pai): lia como terceira mão
  pessoa(outro, xO, z, { blink: false, look: 0, ...pO, ...angMix(SOLTO, { ...SOLTO, ...vaiO }, Math.min(1, k / 0.6)), ...(fechado ? { semBraco: ladoO } : {}), maosOutro: fechado ? [maoNoOutro] : undefined }, L);
  if (fechado) { _maos[quem] = [doCartao(outro, ...escap), _maos[quem][sdQ < 0 ? 0 : 1]]; _maos[outro] = [_maos[outro][sdQ < 0 ? 1 : 0]]; }
  if (k > 0.85) { _abraco = { quem, outro }; _toques.push([quem, outro]); }
}
// ═════════ [088] posições e poses ═════════
// poses de 085 (as mesmas: regras 4/58/75/77/85/132/176)
const TU_R = { ...SOLTO_O, ...ikFora(1, 615, 525), concha: 'd' };
const ikBaixo = (sd, u, v) => { const r = [1, -1].map(q => ikRamo(sd, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO_O, ...x }, sd).cot[1]); return c[0] >= c[1] ? r[0] : r[1]; };   // o ramo com o cotovelo MAIS BAIXO
const ABRE_A = { ...ikBaixo(-1, 100, 545), ...ikBaixo(1, 500, 545), concha: true };   // braços abertos para os lados, palmas para cima, à altura do peito
const tu = k => ({ ...angMix(SOLTO_O, TU_R, k), ...(k > 0.5 ? { concha: 'd' } : {}) });
const abre = k => ({ ...angMix(SOLTO_O, ABRE_A, k), ...(k > 0.5 ? { concha: true } : {}) });   // os braços se abrem como um pêndulo (nunca passam pela cintura)
const ABRE_P = { ...ikFora(-1, 205, 548), ...ikFora(1, 395, 548), concha: true };   // as duas mãos abertas À FRENTE do peito, palmas para cima (acolhida)
const TU_LC = { ...SOLTO_O, ...ikFora(-1, 150, 548), concha: 'e' };   // a palma esquerda para o filho ao lado, curta (as mãos não se encostam: regra 121)
const antebraco = (P0, sd, u, v, k) => { const a1 = sd < 0 ? -P0.armL : P0.armR, f0 = sd < 0 ? a1 - P0.bendL : a1 + P0.bendR, E = bracoPos(P0, sd).cot, f1 = Math.atan2(u - E[0], v - E[1]); return angDe(sd, a1, lerp(f0, f1, k)); };   // só o ANTEBRAÇO gira (o cotovelo fica parado)   // a palma esquerda para cima, na direção do mais velho (ao lado)
const ABRE_T = { ...ikBaixo(-1, 130, 520), ...ikBaixo(1, 500, 545), concha: true };   // "tudo": a direita bem aberta para a fazenda, a esquerda aberta à frente (longe da mão do filho: regra 121)
const FIM30 = { ...ABRE_T, ...antebraco(ABRE_T, -1, 0, 520, 1), concha: true };   // a pose do fim do 30: o 32 e o 33 começam nela (regra 81)
const TU_VL = { ...SOLTO_O, ...ikFora(-1, 155, 550), concha: 'e' };   // a palma esquerda para o pai, curta
const ABRE_TM = { ...ikBaixo(-1, 100, 545), ...ikBaixo(1, 470, 520), concha: true };   // "tudo" (o pai à esquerda): a esquerda bem aberta para fora, a direita aberta à frente
const FIM30M = { ...ABRE_TM, armR: PEITO_P.armR, bendR: PEITO_P.bendR, concha: true };   // a pose do fim do 30: a esquerda aberta, a direita no peito
const BENGALA = { ...SOLTO_O, ...ikFora(-1, 95, 640) };   // a mão esquerda no cajado, FORA do rosto (regra 132)
const TU_L = { ...SOLTO_O, ...ikFora(-1, 85, 545), concha: 'e' };   // [regras 58/75] o braço ESQUERDO estendido à altura do peito, palma para cima (o espelho do TU_R)
const tuL = k => ({ ...angMix(SOLTO_O, TU_L, k), ...(k > 0.5 ? { concha: 'e' } : {}) });
const TU_V = { ...SOLTO_O, ...ikFora(1, 445, 550), concha: 'd' };   // [rev 3] a palma para o pai ao lado, curta (não encosta no braço dele)
const TU_RC = { ...SOLTO_O, ...ikFora(1, 520, 535), concha: 'd' };   // "manda trazer": o braço direito estendido, mais curto (não encosta em quem está ao lado)
const tuC = k => ({ ...angMix(SOLTO_O, TU_RC, k), ...(k > 0.5 ? { concha: 'd' } : {}) });
const TU_SOBE = { ...SOLTO_O, ...ikFora(1, 560, 470), concha: 'd' };   // apontar para LONGE (a porta acesa, acima e à direita): antebraço na diagonal, palma para cima (regras 173/183)
const tuSobe = k => ({ ...angMix(SOLTO_O, TU_SOBE, k), ...(k > 0.5 ? { concha: 'd' } : {}) });
const COME = { ...SOLTO_O, ...ikRamo(1, 336, 428, 1), bracoFrente: 'd' };   // a fruta levada à boca (o braço por cima do rosto: bracoFrente)
const LF1 = { velho: [-1.1, 0.6], pai: [0, 0.4], novo: [1.1, 0.6] };   // 01: o pai no meio, o mais velho à ESQUERDA e o mais novo à DIREITA (a ordem fica igual na história toda: regra 031)
const PAI2 = [-0.45, 0.4], NOVO2 = [0.6, 0.6];
const NOVO5 = [-1.2, -1.45], PAI5 = [-2.35, -2.5];
const BOLSA_BANCO = V3(NOVO5[0] - 0.36, BANCO_F.h, -1.6);
const CR = { vendedor: [CX - 1.55, -1.9], novoRico: [CX - 0.25, -1.75] };
const JG = { novoRico: [BARRIL.x - 0.68, BARRIL.z + 0.05], jogador: [BARRIL.x + 0.68, BARRIL.z + 0.05] };
const FOME = { f1: [SX - 0.9, -1.3], f2: [SX + 0.0, -1.95] };
const PB = [PX + 0.6, 0.2];
const ESTRADA = s => [FX + 6.5 + Math.sin(0.9) * s, 0.5 - Math.cos(0.9) * s];   // ponto da estrada a s metros do pátio
const LB = { g1: [BX - 1.75, -2.65], g2: [BX - 0.95, -2.7], g3: [BX - 0.15, -2.65], g4: [BX + 0.65, -2.7] };
const MUS_B = [BX + 0.95, -2.05];
const PF = [BX + 1.05, -1.3], NF = [BX + 1.9, -1.35];
const VP = [FX + 0.75, 1.2], PP = [FX + 1.5, 1.4];   // o mais velho e o pai, à noite, diante da casa (a porta acesa atrás, à direita)
const VE = [FX + 1.55, 1.2], PE = [FX + 0.76, 1.4];   // [rev 3] do 28 em diante: o pai à ESQUERDA do mais velho (nada entre o mais velho e a porta)
const IRMAO_P = [FX + 2.85, -2.45];   // o irmão na soleira da porta acesa (29, 32, 33)
const MUS_P = [PORTA_F.x - 0.1, -2.55], NOVO_P = [PORTA_F.x - 0.2, -2.5];

function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0;
  ORBES.forEach(m => m.visible = false); _oi = 0; ORB_LEAD.visible = false;
  GOTAS.forEach(m => m.visible = false); _go = 0; _gotasReg = [];
  LUA.visible = false; MOLDURA.visible = false; CANGA.visible = false;
  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA, BOLSA, ROUPA, INS]) A.m.visible = false; MIGALHAS.forEach(m => m.visible = false);
  PORCOS.forEach(p => p.visible = false); NOVILHO.visible = false; CORDA.visible = false; MOEDAS.forEach(m => m.visible = false); _mi = 0;
  MESA_F.visible = false; PORTA_M.material.color.set('#3a2418');
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  NUVENS.forEach(n => n.visible = false); CENARIO.forEach(c => c.g.visible = true); CANGA.visible = false; _juntas = {}; _chegadas = []; _perdao = null; _fora = true; _inteiros = []; _lava = null; _jatoMaos = null;
  CILS.forEach(C => C.set(0)); CILS.forEach(C => { if (C.poca) C.poca.visible = false; });
  _pega = null; _faces = []; _dirKey = null; _falam = []; _naoOk = null; _serio = false;
  _insert = false; _ombro = null; _segura = []; _canga = null; _cangaChave = false; _briga = null; _paoChave = false; CANGA_CEN.fixo = false; _colunaAberta = true;
  _aberto = false; _grupo = null; _conta = []; _devora = null; _olhar = null; _precisaMoldura = false; _origemDar = null;
  _aguas = []; _rioCorre = null; _consolo = null;
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); };
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p }, L, y);
  const plano = (a, b, f) => { f(t); _camSpec = { a, b, f }; };   // câmera do plano inteiro (para decidir quem fica no plano: regra 165)
  const parte = (k, key) => { const P = cards[k].m.position; _dirKey = key; _partida = { ...(_partida || {}), [k]: proj(P.x, P.y + 0.9, P.z)[0] }; };
  // a mão (lado sd) de quem consola no OMBRO DO DESENHO de quem é consolado (de 085 revisão 2: OMBRO_DES, regra 188), cotovelo para baixo
  const maoOmbro = (quem, outro, sd, k, lean, pat = 0) => { const P = poseCartao(outro, ...OMBRO_DES[sd > 0 ? 0 : 1]).add(V3(0, TESTE === 'ombro10' ? -0.26 * (ESC[outro] || 1) : 0, 0)), [u, v] = noDesenho(quem, P, 0, lean), alvo = { ...SOLTO_O, ...ikBaixo(sd, u, v + pat) };
    const D = angMix(SOLTO_O, alvo, k); if (k >= 1) { _ombro = { quem, sd, P, outro }; _consolo = { quem, outro }; } return sd > 0 ? { armR: D.armR, bendR: D.bendR } : { armL: D.armL, bendL: D.bendL }; };
  // a bolsa presa na mão: o pixel da gola/cordão na mão (no raio da câmera, À FRENTE de quem está mais perto)
  const naFrente = (W0, ks) => { const d = Math.min(...ks.map(k => cam.position.distanceTo(cards[k].m.position))) - 0.1; return noRaio(W0, Math.min(d, cam.position.distanceTo(W0))); };
  const bolsa = (W0, k, modo = 'p', ks = []) => { ancora(BOLSA, ...(modo === 'a' ? BOLSA_BASE : BOLSA_GRIP), ks.length ? naFrente(W0, ks) : W0, L, modo + k.toFixed(2)); return BOLSA; };
  const roupa = (W0, ks) => { ancora(ROUPA, ...ROUPA_GRIP, naFrente(W0, ks), L); return ROUPA; };
  const porta = (acesa) => { if (acesa) PORTA_M.material.color.set('#e8a050'); };

  if (t < 2.96) {
    // ——— 01 · "tipo assim: tinha um pai com dois filhos,": o pátio da casa; o PAI no meio sorri em "pai" e em "dois filhos" abre as duas mãos, palmas para cima,
    //      uma para cada filho (o MAIS VELHO à esquerda, o MAIS NOVO à direita) ———
    _cena = '01 familia'; _foco = ['pai', 'velho', 'novo']; _alt = 0.25;
    amb('faz');
    const al = [0, 1.0, 0.5];
    plano(0, 2.96, tt => camMove(tt, 0, 2.96, pos(al, 0, 9.2, 0.4), pos(al, 0, 10.0, 0.45), al, al, 36, 36, false));   // abre (o 02 começa mais perto: não é jump cut)
    const lk = t < 1.8 ? 0 : t < 2.3 ? -0.45 * ease(t, 1.8, 2.0) : -0.45 + 0.9 * ease(t, 2.3, 2.5);
    P_('pai', ...LF1.pai, { e: t < 1.35 ? 'serenoN' : 'alegre', look: lk, cabeca: lk * 6, ...abre(ease(t, 2.25, 2.7)) });
    P_('velho', ...LF1.velho, { e: 'serenoN', look: 0.3 });
    P_('novo', ...LF1.novo, { e: 'serenoN', look: -0.3 });
  } else if (t < 7.00) {
    // ——— 02 · "e o mais novo chegou e mandou na lata 'me dá minha parte da herança',": câmera parada enquanto o mais novo CHEGA pela direita e para diante do pai;
    //      em "mandou" estende a mão esquerda, palma para cima (pedido, nunca ameaça: regras 58/75), e fala firme; a câmera então se aproxima dos dois ———
    _cena = '02 pede'; _foco = ['novo', 'pai']; _alt = 0.25;
    amb('faz');
    const a0 = [0.75, 1.0, 0.5], a1 = [0, 1.05, 0.5];
    plano(2.96, 7.0, tt => { const d0 = fitD('02a', a0, -20, 0.35, 36, [PAI2, [1.3, 0.6]]), d1 = fitD('02b', a1, -14, 0.2, 36, [PAI2, NOVO2]); if (tt < 4.2) camAt(pos(a0, -20, d0, 0.35), a0, 36, false); else camMove(tt, 4.2, 7.0, pos(a0, -20, d0, 0.35), pos(a1, -14, d1, 0.2), a0, a1, 36, 36, false); });
    const kw = clamp((t - 2.96) / 1.1), x = lerp(1.25, NOVO2[0], kw);
    P_('novo', x, NOVO2[1], { e: t < 4.1 ? 'serenoN' : fala(t, 4.16, 6.96, 'falaFirme', 'firme'), look: -0.4, cabeca: -3, ...(kw < 1 ? passo(t, 5.5, 0.3) : {}), ...tuL(ease(t, 4.15, 4.55)) });
    if (t > 4.16) _falam.push('novo');
    P_('pai', ...PAI2, { e: t < 4.6 ? 'serenoN' : 'perplexo', look: 0.4, cabeca: 3, ...abre(1 - ease(t, 3.0, 3.4)) });
  } else if (t < 9.00) {
    // ——— 03 · "e o pai, não, para…": o PAI de perto, magoado (triste), a mão deitada no peito (regra 183), olhando para o filho (à direita) ———
    _cena = '03 pai'; _foco = ['pai']; _alt = 0.40;
    amb('faz');
    const al = [PAI2[0] + 0.05, 1.3, PAI2[1]];
    plano(7.0, 9.0, tt => camMove(tt, 7.0, 9.0, pos(al, -14, 3.5, 0.05), pos(al, -12, 3.25, 0.05), al, al, 34, 34, false));
    P_('pai', ...PAI2, { e: 'sad', look: 0.3, cabeca: 2, queixo: 0.2, ...peito(ease(t, 7.3, 7.75)) });
  } else if (t < 11.76) {
    // ——— 04 · "ele simplesmente dividiu tudo.": a BOLSA de moedas passa da mão do pai para a do filho, de mão em mão (regras 32/46/47/135);
    //      o pai triste, o filho contente ———
    _cena = '04 divide'; _foco = ['pai', 'novo']; _alt = 0.25;
    amb('faz');
    const al = [0, 1.05, 0.5];
    plano(9.0, 11.76, tt => camFit(tt, 9.0, 11.76, al, 16, 13, 0.1, 36, [PAI2, NOVO2]));
    poe('pai', ...PAI2); poe('novo', ...NOVO2);
    const M = V3(0.0, 0.98, 0.5), kE = ease(t, 9.25, 9.95), kR = ease(t, 9.35, 9.85), kS = 0;
    const S0 = poseCartao('pai', 425, 692), S1 = poseCartao('novo', 178, 690);   // a mão do pai ao lado do corpo (com a bolsa) · onde o filho a leva
    const Hp = t < 10.1 ? S0.clone().lerp(M, kE) : M, Hn = t < 10.1 ? M : M.clone().lerp(S1, kS);
    const uP = uvVis('pai', M), uN = uvVis('novo', M), finP = { ...SOLTO_O, ...ikBaixo(1, uP[0], uP[1]) }, finN = { ...SOLTO_O, ...ikBaixo(-1, uN[0], uN[1]) };   // cotovelo BAIXO, o braço sobe como pêndulo (regras 4/82)
    const armsP = t < 10.1 ? angMix(SOLTO_O, finP, kE) : angMix(finP, SOLTO_O, ease(t, 10.3, 10.9));
    const pe = peito(1 - ease(t, 9.02, 9.3));   // a mão esquerda sai do peito (era a pose do fim do 03: regra 81)
    P_('pai', ...PAI2, { e: 'sad', look: 0.35, cabeca: 3, segura: t < 10.1, ...SOLTO_O, armL: pe.armL, bendL: pe.bendL, armR: armsP.armR, bendR: armsP.bendR });
    const armsN = t < 10.1 ? angMix(SOLTO_O, finN, kR) : angMix(finN, SOLTO_O, ease(t, 11.15, 11.6));   // depois de receber, a bolsa desce para o lado (pêndulo, braço solto no corte: regra 81)
    P_('novo', ...NOVO2, { e: t < 9.6 ? 'serenoN' : 'alegre', look: -0.35, cabeca: -3, segura: t >= 10.1, ...SOLTO_O, armL: armsN.armL, bendL: armsN.bendL, ...(t < 10.1 && kR > 0.5 ? { concha: 'e' } : {}) });
    const H = t < 10.1 ? maoW('pai', 1) : maoW('novo', -1), dono = t < 10.1 ? 'pai' : 'novo';
    bolsa(H, 0.9, 'p', ['pai', 'novo']);
    segura('bolsa', dono, dono === 'pai' ? 1 : -1, ptAdereco(BOLSA, ...BOLSA_GRIP), COR_BOLSA);
    const offB = BOLSA.m.position.clone().sub(ptAdereco(BOLSA, ...BOLSA_GRIP));   // do cordão ao centro do desenho (a bolsa chega com o cordão na mão)
    if (t < 10.92) _dar = { nome: 'bolsa', obj: BOLSA.m, destino: naFrente(M, ['pai', 'novo']).add(offB), palavra: 10.1, desde: 9.3, dono, recebe: 'novo' };
    _obj = ['bolsa', [BOLSA.m]]; _objMin = 0.10;
  } else if (t < 13.60) {
    // ——— 05 · "poucos dias depois, o filho pegou a grana": outro dia, junto da casa; a bolsa está no banco de pedra; o filho a PEGA (a mão encosta, a bolsa sobe:
    //      regra 102); o pai, atrás, à porta, olha triste ———
    _cena = '05 pega'; _foco = ['novo']; _alt = 0.30;
    amb('faz');
    const al = [-1.95, 1.0, -1.7];
    plano(11.76, 13.6, tt => camFit(tt, 11.76, 13.6, al, -24, -22, 0.6, 32, [NOVO5, [NOVO5[0] - 0.45, -1.6]], 1.03));
    grupo({ pai: [...PAI5] }, { luz: L, p: { pai: { e: 'sad', look: 0.4, cabeca: 3 } } });
    poe('novo', ...NOVO5);
    const kM = ease(t, 12.35, 12.8), kL = ease(t, 12.85, 13.3), kD = ease(t, 13.3, 13.58);
    // o braço quase RETO o tempo todo (mão no quadril nunca: regras 4/82): desce até o cordão, sobe para o lado (a bolsa sai do banco) e volta a pender
    const U = (u, v) => ikRamo(-1, u, v, -1), solta = bracoPos(SOLTO_O, -1).mao;
    const arco = g => [214 + 240 * Math.sin(g * Math.PI / 180), 455 + 240 * Math.cos(g * Math.PI / 180)];   // a mão num arco com o braço ESTICADO (ângulo em graus a partir da vertical)
    const alvoUV = arco(kL <= 0 ? lerp(-8.6, -22.7, kM) : kD <= 0 ? lerp(-22.7, -39, kL) : lerp(-39, -8.6, kD));
    const arms = U(...alvoUV);
    P_('novo', ...NOVO5, { e: 'alegre', look: -0.3, cabeca: -2, lean: 3 * kM * (1 - kD), segura: kL > 0, ...SOLTO_O, armL: arms.armL, bendL: arms.bendL });
    if (kL > 0) { bolsa(maoW('novo', -1), 0.9, 'p', ['novo']); segura('bolsa', 'novo', -1, ptAdereco(BOLSA, ...BOLSA_GRIP), COR_BOLSA); }
    else { const G = poseCartao('novo', ...arco(-22.7)); ancora(BOLSA, ...BOLSA_GRIP, aCam(G, 0.06), L, 'a0.90'); }   // a bolsa pousada com o cordão exatamente onde a mão vai encostar
    const mw = maoW('novo', -1);
    _pega = { nome: 'bolsa', naMao: kL > 0, tocando: kM >= 1, mao: mw, grip: ptAdereco(BOLSA, ...BOLSA_GRIP), obj: BOLSA.m, dono: 'novo', lado: -1 };
  } else if (t < 15.44) {
    // ——— 06 · "e sumiu pra bem longe,": câmera FIXA; o filho, com a bolsa na mão, sai andando para a DIREITA (regras 10/38/104: ≥ 1/3 da largura) ———
    _cena = '06 parte'; _foco = ['novo']; _alt = 0.30;
    amb('faz');
    const al = [1.2, 1.0, 0.2];
    plano(13.6, 15.44, tt => camAt(pos(al, -4, fitD('06', al, -4, 0.3, 36, [[0.55, 0.2], [1.85, 0.2]]), 0.3), al, 36, false));
    const x = lerp(0.55, 1.85, clamp((t - 13.6) / 1.86));
    poe('novo', x, 0.2);
    const Hm = poseCartao('novo', 178, 690);
    const arms = maoNo('novo', -1, Hm);
    P_('novo', x, 0.2, { e: 'alegre', look: 0.4, cabeca: 3, segura: true, ...passo(t, 5.4, 0.3), ...SOLTO_O, armL: arms.armL, bendL: arms.bendL });
    bolsa(maoW('novo', -1), 0.9, 'p', ['novo']); segura('bolsa', 'novo', -1, ptAdereco(BOLSA, ...BOLSA_GRIP), COR_BOLSA);
    parte('novo', 'parte');
  } else if (t < 17.30) {
    // ——— 07 · "e lá torrava tudo": a cidade distante; o filho, já com a roupa nova e vistosa (laranja, colar dourado), diante da banca de ROUPAS penduradas,
    //      paga: três MOEDAS saltam da palma dele para a mão em concha do vendedor (regras 32/135) ———
    _cena = '07 roupas'; _foco = ['novoRico', 'vendedor']; _alt = 0.30;
    amb('cid');
    const al = [CX - 0.9, 1.1, -1.8];
    plano(15.44, 17.3, tt => camFit(tt, 15.44, 17.3, al, 6, 5, 0.25, 36, [CR.vendedor, CR.novoRico]));
    P_('vendedor', ...CR.vendedor, { e: 'alegre', look: 0.35, cabeca: 3, ...tuC(ease(t, 15.6, 16.0)) });
    poe('novoRico', ...CR.novoRico);
    const kd = ease(t, 15.55, 15.95);
    P_('novoRico', ...CR.novoRico, { e: 'alegre', look: -0.35, cabeca: -3, ...SOLTO_O, ...(() => { const P = tuL(kd * (1 - ease(t, 16.95, 17.27))); return { armL: P.armL, bendL: P.bendL, ...(kd > 0.5 ? { concha: 'e' } : {}) }; })() });
    const pN = maoW('novoRico', -1).add(V3(0, 0.03, 0)), pV = maoW('vendedor', 1).add(V3(0, 0.03, 0));
    let lead = null;
    for (let i = 0; i < 3; i++) { const t0 = 15.95 + i * 0.22, u = clamp((t - t0) / 0.3), A = pN.clone().add(V3(0, 0.017 * i, 0)), Bp = pV.clone().add(V3(0, 0.017 * i, 0));
      const P = A.lerp(Bp, u); P.y += 0.22 * Math.sin(Math.PI * u); const m = moeda(naFrente(P, ['novoRico', 'vendedor']), 1.2 + 0.5 * u); if (i === 2) lead = m; }
    if (lead) _dar = { nome: 'moedas', obj: lead, destino: naFrente(pV.clone().add(V3(0, 0.034, 0)), ['novoRico', 'vendedor']), palavra: 16.75, desde: 16.39, dono: null, recebe: 'vendedor' };
    _toques = [];
  } else if (t < 18.90) {
    // ——— 08 · "vivendo no modo 'sem limite',": o JOGO de tabuleiro em cima do barril (entre os dois, nunca na frente: regra 167); o jogador puxa a pilha de moedas
    //      para o lado dele; o filho ri sem ligar (e só no fim estranha) ———
    _cena = '08 jogo'; _foco = ['novoRico', 'jogador']; _alt = 0.30;
    amb('cid');
    const al = [BARRIL.x, 1.0, BARRIL.z];
    plano(17.3, 18.9, tt => camFit(tt, 17.3, 18.9, al, 0, 0, 1.15, 38, [JG.novoRico, JG.jogador]));
    P_('novoRico', ...JG.novoRico, { e: t < 18.35 ? 'alegre' : 'perplexo', look: 0.35, cabeca: 3 });
    poe('jogador', ...JG.jogador);
    const kH = ease(t, 17.55, 17.85), kV = ease(t, 17.9, 18.45), y0 = BARRIL.h + 0.06;
    const W0 = V3(BARRIL.x - 0.2, y0 + 0.02, BARRIL.z + 0.12), W1 = V3(BARRIL.x + 0.22, y0 + 0.02, BARRIL.z + 0.12);
    const Hm = W0.clone().lerp(W1, kV), uvJ = uvVis('jogador', Hm.clone().add(V3(0.07, 0.04, 0))), arms = angMix(SOLTO_O, { ...SOLTO_O, ...ikBaixo(-1, uvJ[0], uvJ[1]) }, kV > 0 ? 1 : kH);
    P_('jogador', ...JG.jogador, { e: 'alegre', look: -0.3, cabeca: -2, ...SOLTO_O, armL: arms.armL, bendL: arms.bendL });
    for (let i = 0; i < 6; i++) { const P = V3(BARRIL.x - 0.2 + (i % 2) * 0.05, y0 + 0.016 * Math.floor(i / 2), BARRIL.z + 0.12 - (i % 3) * 0.03);
      const x = Math.max(P.x, Hm.x - 0.04 + (i % 2) * 0.05); P.x = Math.min(x, W1.x + (i % 2) * 0.05); moeda(P, 0, 1.1); }
  } else if (t < 20.70) {
    // ——— 09 · "até que acabou o dinheiro": o filho de perto ergue a BOLSA vazia (pano murcho, a boca aberta e caída: regra 119) e a sacode — choque ———
    _cena = '09 vazio'; _foco = ['novoRico']; _alt = 0.40;
    amb('cid');
    const NR = [CX + 2.0, -1.2], al = [NR[0] + 0.1, 1.25, NR[1]];
    plano(18.9, 20.7, tt => camMove(tt, 18.9, 20.7, pos(al, 8, 3.6, 0.1), pos(al, 6, 3.35, 0.1), al, al, 34, 34, false));
    poe('novoRico', ...NR);
    const kS = ease(t, 19.0, 19.45), sac = t > 19.5 && t < 20.3 ? 0.05 * Math.sin((t - 19.5) * 22) : 0;
    const arms = angMix(SOLTO_O, { ...SOLTO_O, ...ikFora(1, 478 + 120 * sac, 482) }, kS);
    P_('novoRico', ...NR, { e: t < 19.25 ? 'perplexo' : 'choque', look: 0.4, cabeca: 3, segura: true, ...SOLTO_O, armR: arms.armR, bendR: arms.bendR });
    bolsa(maoW('novoRico', 1), 0.05, 'p', ['novoRico']); segura('bolsa', 'novoRico', 1, ptAdereco(BOLSA, ...BOLSA_GRIP), COR_BOLSA);
  } else if (t < 23.00) {
    // ——— 10 · "e ainda caiu uma fome pesada na região.": o campo da região; em "fome" o TRIGO murcha, seca e TOMBA (regra 29); três do lugar e o filho,
    //      tristes, olham o campo perdido ———
    _cena = '10 fome'; _foco = []; _alt = 0;
    amb('seco');
    const al = [SX, 0.95, -1.6];
    plano(20.7, 23.0, tt => camMove(tt, 20.7, 23.0, pos(al, 0, 7.6, 0.75), pos(al, 0, 7.3, 0.7), al, al, 40, 40, false));
    const k = trigo(ease(t, 20.95, 21.95));
    grupo(FOME, { luz: L, p: { f1: { e: t < 21.1 ? 'serenoN' : 'abatido', look: 0.3 }, f2: { e: t < 21.15 ? 'perplexo' : 'abatido', look: 0.1 } } });
    _fome = ['f1', 'f2'];
    const amost = TRIGO.filter((g, i) => i % 6 === 0), G = TRIGO[62], tip = G.localToWorld(V3(0, 0.95, 0));
    _transf = { nome: 'trigo', objs: amost, P0: V3(G.position.x, 0.98, G.position.z), P: tip, naPalavra: t > 21.07 && t < 21.48, fim: t > 22.0 };
  } else if (t < 25.10) {
    // ——— 11 · "a pessoa foi parar cuidando de porcos,": o chiqueiro; o filho, agora de roupa parda, gasta e marcada (sem sangue), de cajado; os PORCOS de perfil
    //      andam e comem no cocho (regras 182/186) ———
    _cena = '11 porcos'; _foco = ['novoPobre']; _alt = 0.25;
    amb('chiq');
    const al = [PX - 0.15, 0.75, 0.0];
    plano(23.0, 25.1, tt => camFit(tt, 23.0, 25.1, al, 0, 0, 0.9, 38, [PB, [PX - 0.9, 1.0]]));
    P_('novoPobre', ...PB, { e: 'abatido', look: -0.3, cabeca: -2, sujo: 1 });
    const andam = [[-1.6, 1.0, 0], [-0.5, 1.35, 1.7], [0.1, 0.75, 3.1]];
    andam.forEach(([x0, z, ph], i) => { const x = PX + x0 + 0.35 * (t - 23.0); poePorco(PORCOS[i], x, z, 0, (t - 23) * 7 + ph, 0, 0.62); });
    poePorco(PORCOS[3], COCHO.x - 0.35, COCHO.z - 0.55, 0, 0, 1, 0.62); poePorco(PORCOS[4], COCHO.x + 0.3, COCHO.z - 0.6, Math.PI, 1.3, 1, 0.6);
  } else if (t < 28.40) {
    // ——— 12 · "com tanta fome que queria comer a comida dos porcos,": de perto, junto do cocho; o porco come; o filho olha as vagens, estende a mão para elas
    //      e RECUA (queria, mas não come) — triste ———
    _cena = '12 cocho'; _foco = ['novoPobre']; _alt = 0.30;
    amb('chiq');
    const NP = [COCHO.x + 0.95, 0.15], al = [COCHO.x + 0.5, 1.0, 0.0];
    plano(25.1, 28.4, tt => camFit(tt, 25.1, 28.4, al, 12, 10, 0.95, 30, [NP, [COCHO.x - 0.45, COCHO.z - 0.55]]));
    poePorco(PORCOS[3], COCHO.x - 0.05, COCHO.z - 0.55, 0, (t - 25) * 2, 0.8 + 0.2 * Math.sin(t * 3), 0.62);
    poe('novoPobre', ...NP);
    const kA = ease(t, 26.2, 26.8), kB = ease(t, 27.45, 27.95), uvC = uvVis('novoPobre', V3(COCHO.x + 0.3, 0.62, COCHO.z + 0.1)), alvo = { ...SOLTO_O, ...ikBaixo(-1, uvC[0], uvC[1]) };
    const arms = angMix(SOLTO_O, alvo, kA * (1 - kB));
    P_('novoPobre', ...NP, { e: 'sad', look: -0.45, cabeca: -4, queixo: 0.3, lean: 4 * kA * (1 - kB), sujo: 1, ...SOLTO_O, armL: arms.armL, bendL: arms.bendL });
    _fome = ['novoPobre'];
  } else if (t < 29.80) {
    // ——— 13 · "mas ninguém dava nada,": o filho estende a mão em concha (palma para cima, pedindo); o dono dos porcos balança a cabeça, a palma à frente do peito
    //      ("não": regra 3), e vira o rosto ———
    _cena = '13 ninguem'; _foco = ['novoPobre', 'dono']; _alt = 0.25;
    amb('chiq');
    const D0 = [PX - 0.95, 0.3], N0 = [PX + 0.35, 0.35], al = [PX - 0.07, 1.0, 0.3];
    plano(28.4, 29.8, tt => camFit(tt, 28.4, 29.8, al, -32, -30, 0.7, 44, [D0, N0], 1.03));
    P_('novoPobre', ...N0, { e: 'sad', look: -0.4, cabeca: -3, sujo: 1, ...conchaDe(SOLTO_O, ease(t, 28.5, 28.9) * (1 - ease(t, 29.45, 29.77)), PERGUNTA) });
    P_('dono', ...D0, { e: 'firme', look: t < 29.3 ? 0.4 : -0.5 * ease(t, 29.3, 29.6), nega: t > 28.7 && t < 29.35 ? 14 * Math.sin((t - 28.7) * 19) : 0, ...naoDe(ease(t, 28.55, 28.95)) });
  } else if (t < 31.65) {
    // ——— 14 · "e aí caiu a ficha:": o filho de perto; a tristeza vira percepção: os olhos se abrem e a cabeça se ergue (troca com os olhos abertos: regra 72) ———
    _cena = '14 ficha'; _foco = ['novoPobre']; _alt = 0.40;
    amb('chiq');
    const N0 = [PX + 0.35, 0.35], al = [N0[0], 1.3, N0[1]];
    plano(29.8, 31.65, tt => camMove(tt, 29.8, 31.65, pos(al, -10, 3.3, 0.1), pos(al, -8, 3.05, 0.1), al, al, 34, 34, false));
    P_('novoPobre', ...N0, { e: t < 30.65 ? 'sad' : 'perplexo', look: t < 30.6 ? -0.3 : -0.3 * (1 - ease(t, 30.6, 30.9)), queixo: 0.35 * (1 - ease(t, 30.55, 31.0)), ergue: 0.5 * ease(t, 30.6, 31.05), sujo: 1 });
  } else if (t < 34.50) {
    // ——— 15 · "'na casa do meu pai até empregado come bem,": a LEMBRANÇA (moldura dourada: regra 59) — na fazenda, o pai sorri e abre as mãos; um servo segura
    //      o pão e o outro leva a fruta à boca e morde (comer = levar à boca: lição 002) ———
    _cena = '15 lembra'; _foco = ['pai', 'servo2']; _alt = 0.25;
    amb('memoria2');
    MESA_F.visible = true;
    const al = [-0.05, 1.0, -0.75];
    plano(31.65, 34.5, tt => camFit(tt, 31.65, 34.5, al, 0, 0, 0.35, 36, [[-0.88, -0.65], [0.05, -0.8], [0.95, -0.65]]));
    moldura(true);
    P_('servo', -0.88, -0.65, { e: 'alegre', look: 0.3, paoMao: 'd' });
    P_('pai', 0.05, -0.8, { e: t < 32.1 ? 'serenoN' : 'alegre', look: 0, ...flexiona(SOLTO_O, ABRE_P, ease(t, 32.2, 32.7)), ...(t > 32.45 ? { concha: true } : {}) });
    const kc = ease(t, 33.2, 33.65);
    P_('servo2', 0.95, -0.65, { e: 'alegre', look: -0.2, fruta: 'd', mordida: t > 34.0 ? 1 : 0, ...gesto(COME, kc) });
  } else if (t < 37.45) {
    // ——— 16 · "vou voltar e pedir pra ser tratado como empregado'.": de volta ao chiqueiro; o filho decide: ergue a cabeça, põe a mão no peito e fala baixo,
    //      e em "empregado" abaixa a cabeça, humilde ———
    _cena = '16 decide'; _foco = ['novoPobre']; _alt = 0.40;
    amb('chiq');
    const N0 = [PX + 0.35, 0.35], al = [N0[0] - 0.05, 1.2, N0[1]];
    plano(34.5, 37.45, tt => camMove(tt, 34.5, 37.45, pos(al, 16, 4.3, 0.2), pos(al, 13, 4.0, 0.2), al, al, 36, 36, false));
    poePorco(PORCOS[3], COCHO.x - 0.05, COCHO.z - 0.55, 0, (t - 34) * 2, 0.9, 0.62);
    const bai = ease(t, 36.45, 36.95);
    P_('novoPobre', ...N0, { e: t < 35.2 ? 'perplexo' : fala(t, 35.28, 37.35, 'falaTriste', 'sad'), look: -0.1, ergue: 0.3 * (1 - bai), aceno: 16 * bai, queixo: 0.3 * bai, sujo: 1, ...peito(ease(t, 35.0, 35.45) * (1 - ease(t, 37.0, 37.4))) });
    if (t > 35.28) _falam.push('novoPobre');
  } else if (t < 39.65) {
    // ——— 17 · "quando ainda tava longe, o pai viu,": a fazenda; o pai, de perto, à esquerda; lá longe, na estrada, à direita, o filho volta andando; em "viu" o pai
    //      VIRA a cabeça e os olhos para ele (regra 131) e o rosto muda de tristeza para espanto e alegria ———
    _cena = '17 viu'; _foco = ['pai']; _alt = 0.30;
    amb('fazB');
    const PV = [FX + 3.97, 2.72];
    plano(37.45, 39.65, tt => camMove(tt, 37.45, 39.65, [FX + 0.95, 1.6, 8.6], [FX + 1.0, 1.6, 8.5], [FX + 6.74, 1.1, 0.31], [FX + 6.74, 1.1, 0.31], 42, 42, false));
    const s = lerp(9.7, 8.5, clamp((t - 37.45) / 2.2)), [xs, zs] = ESTRADA(s);
    grupo({ novoPobre: [xs, zs] }, { luz: L, manter: true, p: { novoPobre: { e: 'abatido', look: -0.2, sujo: 1, ...passo(t, 4.6, 0.2) } } });
    const kv = ease(t, 39.05, 39.45);
    P_('pai', ...PV, { e: t < 39.2 ? 'sad' : t < 39.5 ? 'perplexo' : 'alegre', look: 0.7 * kv, cabeca: 6 * kv, queixo: 0.25 * (1 - kv), ergue: 0.25 * kv });
    _olhar = { k: 'pai', lado: 1, a: 39.0, b: 39.55 };
  } else if (t < 40.60) {
    // ——— 18 · "correu,": câmera FIXA; o pai CORRE para a direita, ao encontro do filho (braços alternando, tronco inclinado: regras 10/37) ———
    _cena = '18 correu'; _foco = ['pai']; _alt = 0.25;
    amb('faz');
    const al = [FX + 5.1, 1.0, 0.9];
    plano(39.65, 40.6, tt => camAt(pos(al, 18, fitD('18', al, 18, 0.8, 36, [[FX + 4.2, 0.9], [FX + 6.0, 0.9]], 0.8), 0.8), al, 36, false));
    const x = lerp(FX + 4.2, FX + 6.0, clamp((t - 39.65) / 0.95));
    const amp = ease(t, 39.66, 39.9) * (1 - ease(t, 40.3, 40.58));
    P_('pai', x, 0.9, { e: 'alegre', look: 0.5, walk: t * 10, bob: -Math.abs(Math.sin(t * 10)) * 0.02 * amp, lean: 9 * amp, armL: 0.3 + (0.4 * Math.sin(t * 10) - 0.05) * amp, bendL: -0.3 * (1 - amp), armR: 0.3 - (0.4 * Math.sin(t * 10) + 0.05) * amp, bendR: -0.3 * (1 - amp) });
    parte('pai', 'corre');
  } else if (t < 42.00) {
    // ——— 19 · "abraçou, beijou,": o ABRAÇO: o pai na frente, o braço em volta das costas do filho (nunca no rosto); em "beijou" a cabeça do pai encosta
    //      na do filho, de olhos fechados; o filho chora de alívio ———
    _cena = '19 abraco'; _foco = ['pai', 'novoPobre']; _alt = 0.40;
    amb('faz');
    const NA = [FX + 6.64, 0.86], PA = [NA[0] - 0.59, 0.96], al = [FX + 6.35, 1.25, 0.9];
    plano(40.6, 42.0, tt => camFit(tt, 40.6, 42.0, al, -8, -7, 0.1, 34, [PA, NA], 1.04));
    const k = ease(t, 40.62, 41.0);
    _toques = [['pai', 'novoPobre']];
    if (TESTE.startsWith('lagrima')) lagrimas(t, 'novoPobre', [40.95, 41.35]);   // (sem lágrima no vídeo: rev 3) os casos de teste da regra das lágrimas desenham uma aqui para provar que a AUDIT acusa
    abraco('pai', 'novoPobre', NA[0], NA[1], -1, k, { e: 'alegre', look: 0.3, cabeca: 4 }, { e: t < 40.85 ? 'abatido' : 'chora', look: 0, cabeca: 0, sujo: 1 }, L);
  } else if (t < 44.35) {
    // ——— 20 · "e nem deixou terminar o discurso de culpa:": o filho dá um passo atrás, de cabeça baixa, a mão no peito, e começa a falar; o pai, sorrindo,
    //      levanta a palma à frente do peito ("não precisa": regra 3) e balança a cabeça ———
    _cena = '20 culpa'; _foco = ['pai', 'novoPobre']; _alt = 0.35;
    amb('faz');
    const PA = [FX + 6.05, 0.96], al = [FX + 6.45, 1.2, 0.9];
    plano(42.0, 44.35, tt => camFit(tt, 42.0, 44.35, al, -16, -14, 0.15, 34, [PA, [FX + 6.64, 0.86], [FX + 6.92, 0.8]], 1.18));
    const kh = 1 - ease(t, 42.0, 42.3);
    if (kh > 0) _toques = [['pai', 'novoPobre']];
    if (kh > 0) abraco('pai', 'novoPobre', FX + 6.64, 0.86, -1, kh, { e: 'alegre', look: 0.3, cabeca: 4 }, { e: 'sad', look: 0, cabeca: 0, sujo: 1 }, L);
    else {
      const kp = ease(t, 42.3, 42.7), NA = [lerp(FX + 6.64, FX + 6.92, kp), lerp(0.86, 0.8, kp)];
      P_('novoPobre', ...NA, { e: t < 42.6 ? 'sad' : fala(t, 42.6, 44.2, 'falaTriste', 'sad'), look: -0.3, cabeca: -4, queixo: 0.35, sujo: 1, ...peito(ease(t, 42.45, 42.85)) });
      if (t > 42.6) _falam.push('novoPobre');
      const kn = ease(t, 42.7, 43.1);
      P_('pai', ...PA, { e: 'alegre', look: 0.3, cabeca: 3, nega: t > 43.05 && t < 43.75 ? 12 * Math.sin((t - 43.05) * 16) : 0, ...naoDe(kn) });
    }
  } else if (t < 46.15) {
    // ——— 21 · "já mandou trazer a melhor roupa,": o pai estende a mão (palma para cima) para o servo, que chega pela direita com a MELHOR ROUPA (branca, barras
    //      douradas) pendurada pela gola e a ENTREGA na mão do filho (de mão em mão: regras 32/46) ———
    _cena = '21 roupa'; _foco = ['pai', 'novoPobre', 'servo']; _alt = 0.25;
    amb('faz');
    const PA = [FX + 6.05, 0.96], NA = [FX + 6.92, 0.8], al = [FX + 7.1, 1.1, 0.8];
    plano(44.35, 46.15, tt => camFit(tt, 44.35, 46.15, al, -10, -10, 0.3, 36, [PA, NA, [FX + 8.3, 0.7], [FX + 7.85, 0.7]], 1.0));
    const kw = clamp((t - 44.37) / 0.8), SV = [lerp(FX + 8.3, FX + 7.85, kw), 0.7];
    poe('pai', ...PA); poe('novoPobre', ...NA); poe('servo', ...SV);
    const kd = ease(t, 44.35, 44.6);
    P_('pai', ...PA, { e: 'alegre', look: 0.5, cabeca: 4, ...(kd < 1 ? naoDe(1 - kd) : tuC(ease(t, 44.6, 44.95) * (1 - ease(t, 45.5, 45.9)))) });
    const M = V3(FX + 7.38, 1.02, 0.75), kE = ease(t, 45.3, 45.7), kR = ease(t, 45.1, 45.38), kS = 0;
    const S0 = poseCartao('servo', 61, 637), S1 = poseCartao('novoPobre', 430, 560);
    const Hs = t < 45.75 ? S0.clone().lerp(M, kE) : M, Hn = t < 45.75 ? M : M.clone().lerp(S1, kS);
    const uS0 = uvVis('servo', S0), uS = uvVis('servo', M), iniS = { ...SOLTO_O, ...ikBaixo(-1, uS0[0], uS0[1]) }, finS = { ...SOLTO_O, ...ikBaixo(-1, uS[0], uS[1]) };
    const armS = t < 45.75 ? angMix(iniS, finS, kE) : angMix(finS, SOLTO_O, ease(t, 45.8, 46.15));
    P_('servo', ...SV, { e: 'serenoN', look: -0.4, cabeca: -3, segura: t < 45.75, ...(kw < 1 ? passo(t, 5.2, 0.5) : {}), ...SOLTO_O, armL: armS.armL, bendL: armS.bendL });
    const uR = uvVis('novoPobre', M), finR = { ...SOLTO_O, ...ikBaixo(1, uR[0], uR[1]) };
    const armN = t < 45.75 ? angMix(SOLTO_O, finR, kR) : (() => { const q = uvVis('novoPobre', Hn); return ikBaixo(1, q[0], q[1]); })();
    const peN = peito(1 - ease(t, 44.35, 44.7));
    P_('novoPobre', ...NA, { e: t < 45.4 ? 'sad' : 'perplexo', look: 0.35, cabeca: 3, sujo: 1, segura: t >= 45.75, ...SOLTO_O, armL: peN.armL, bendL: peN.bendL, armR: armN.armR, bendR: armN.bendR, ...(t < 45.75 && kR > 0.5 ? { concha: 'd' } : {}) });
    const H = t < 45.75 ? maoW('servo', -1) : maoW('novoPobre', 1), dono = t < 45.75 ? 'servo' : 'novoPobre';
    roupa(H, ['servo', 'novoPobre', 'pai']);
    segura('roupa', dono, dono === 'servo' ? -1 : 1, ptAdereco(ROUPA, ...ROUPA_GRIP), COR_ROUPA);
    const offR = ROUPA.m.position.clone().sub(ptAdereco(ROUPA, ...ROUPA_GRIP));
    _dar = { nome: 'roupa', obj: ROUPA.m, destino: naFrente(M, ['servo', 'novoPobre', 'pai']).add(offR), palavra: 45.75, desde: 44.55, dono, recebe: 'novoPobre' };
    _obj = ['roupa', [ROUPA.m]]; _objMin = 0.10;
  } else if (t < 47.50) {
    // ——— 22 · "anel, sandália": INSERT desenhado (de 084): a mão do servo põe o ANEL no dedo do filho; a imagem desce e as mãos do servo encaixam as SANDÁLIAS
    //      nos pés descalços (regras 27/177) ———
    _cena = '22 anel'; _foco = []; _alt = 0; _insert = true;
    amb('faz');
    plano(46.15, 47.5, tt => camAt([FX + 5.0, 1.4, 5.0], [FX + 5.0, 1.2, 0.0], 34, false));
    insertAnel(t, '#d0d0d0');
  } else if (t < 49.30) {
    // ——— 23 · "e matar o novilho gordo": câmera FIXA; o outro servo LEVA pela corda o NOVILHO GORDO (de perfil, inteiro: regras 182/186) para fora do pátio, rosto
    //      neutro — o abate não aparece (sem violência) ———
    _cena = '23 novilho'; _foco = ['servo2']; _alt = 0.25;
    amb('faz');
    const al = [FX - 0.1, 0.9, 0.5];
    plano(47.5, 49.3, tt => camAt(pos(al, 0, 9.9, 0.5), al, 36, false));
    const x = lerp(FX - 0.05, FX + 1.05, clamp((t - 47.5) / 1.8));
    poe('servo2', x, 0.55);
    const C = V3(x - 1.25, 0, 0.35); poeNovilho(C.x, C.z, 0, (t - 47.5) * 6.5);
    const pesc = NOVILHO.localToWorld(V3(0.85, 1.15, 0)), Hm = poseCartao('servo2', 112, 700);
    const arms = maoNo('servo2', -1, Hm);
    P_('servo2', x, 0.55, { e: 'serenoN', look: -0.3, cabeca: -3, ...passo(t, 5.2, 0.6), ...SOLTO_O, armL: arms.armL, bendL: arms.bendL });
    corda(maoW('servo2', -1), pesc);
    _inteiros = [['novilho', [NOVILHO]]];
  } else if (t < 50.60) {
    // ——— 24 · "pra fazer festa,": o pátio do BANQUETE ao entardecer: a mesa comprida com pães, frutas e a travessa coberta; os convidados em pé, sorrindo,
    //      abrem as mãos; o músico toca a lira (festa digna, nada de balada: regras 36/171) ———
    _cena = '24 festa'; _foco = []; _alt = 0;
    amb('tardeQ');
    const al = [BX - 0.75, 1.15, -2.4];
    plano(49.3, 50.6, tt => camMove(tt, 49.3, 50.6, pos(al, 0, 8.6, 1.6), pos(al, 0, 8.2, 1.5), al, al, 38, 38, false));
    for (const [x, y, z] of LAMP_B) glow(x, y + 0.05, z + 0.15, 0.6, 0.85);
    _grupo = { nome: 'convidados', ks: ['g1', 'g2', 'g3', 'g4'], n: 3, cabecas: true };   // [regra 189] nenhum rosto coberto por cabeça/capuz da frente
    grupo({ ...LB, musico: MUS_B }, { luz: L, p: { musico: { e: 'alegre', look: 0.3, lira: true }, g1: { e: 'alegre', look: 0.2, ...(() => { const a = abre(ease(t, 49.5, 49.85)); return { armL: a.armL, bendL: a.bendL, concha: a.concha ? 'e' : null }; })() }, g2: { e: 'alegre', look: 0.1, ergue: 0.3 * ease(t, 49.6, 49.95) }, g3: { e: 'alegre', look: -0.1, ergue: 0.3 * ease(t, 49.55, 49.9) }, g4: { e: 'alegre', look: -0.2, ...(() => { const a = abre(ease(t, 49.65, 50.0)); return { armR: a.armR, bendR: a.bendR, concha: a.concha ? 'd' : null }; })() } } });
  } else if (t < 52.35) {
    // ——— 25 · "tipo 'tava perdido e voltou'.": o pai e o filho, já com a MELHOR ROUPA, junto da mesa; o pai abre as mãos de alegria e, em "voltou", põe a mão
    //      no OMBRO do filho (o ombro do desenho: regra 188) ———
    _cena = '25 voltou'; _foco = ['pai', 'novoFesta']; _alt = 0.40;
    amb('tardeQ');
    const al = [BX + 1.48, 1.25, -1.33];
    plano(50.6, 52.35, tt => camFit(tt, 50.6, 52.35, al, -10, -8, 0.2, 34, [PF, NF]));
    grupo({ g3: LB.g3, g4: LB.g4 }, { luz: L, p: { g3: { e: 'alegre', look: 0.3 }, g4: { e: 'alegre', look: 0.3 } } });
    poe('pai', ...PF); poe('novoFesta', ...NF);
    P_('novoFesta', ...NF, { e: 'alegre', look: -0.35, cabeca: -3 });
    const ka = ease(t, 50.75, 51.15), ko = ease(t, 51.3, 51.75);
    const base = abre(ka * (1 - ko));
    P_('pai', ...PF, { e: 'alegre', look: 0.35, cabeca: 4, ...base, ...(ko > 0 ? maoOmbro('pai', 'novoFesta', 1, ko, 0) : {}) });
    _toques = [['pai', 'novoFesta']];
  } else if (t < 54.40) {
    // ——— 26 · "só que o mais velho ouviu a música,": a fazenda ao entardecer (o MESMO céu azul; só a luz esquenta); o mais velho volta do campo e para;
    //      em "ouviu" vira a cabeça para a casa: a porta ACESA, o músico tocando lá dentro (regra 131) ———
    _cena = '26 ouviu'; _foco = ['velho']; _alt = 0.25;
    amb('tardeQ');
    porta(true);
    plano(52.35, 54.4, tt => { const al = [FX + 1.3, 1.05, -0.5]; camFit(tt, 52.35, 54.4, al, 0, 0, 0.45, 40, [[FX + 0.2, 1.2], VP, MUS_P], 1.02); });
    grupo({ musico: MUS_P }, { luz: L, manter: true, p: { musico: { e: 'alegre', look: 0, lira: true } } });
    const kw = clamp((t - 52.36) / 0.85), x = lerp(VP[0] - 0.55, VP[0], kw), kv = ease(t, 53.25, 53.65);
    P_('velho', x, VP[1], { e: t < 53.6 ? 'serenoN' : 'perplexo', look: 0.6 * kv, cabeca: 6 * kv, ...(kw < 1 ? passo(t, 5.0, 0.2) : {}) });
    _olhar = { k: 'velho', lado: 1, a: 53.2, b: 53.7 };
  } else if (t < 56.70) {
    // ——— 27 · "ficou indignado e nem quis entrar,": o mais velho de perto: a cara fecha (bronca firme, sem gritar: regra 39); em "entrar" a palma à frente do peito
    //      ("não": regra 3) e balança a cabeça ———
    _cena = '27 indignado'; _foco = ['velho']; _alt = 0.40; _serio = true;
    amb('tardeQ');
    porta(true);
    const al = [VP[0] + 0.1, 1.28, VP[1]];
    plano(54.4, 56.7, tt => camMove(tt, 54.4, 56.7, [FX + 1.1, 1.36, 4.7], [FX + 1.08, 1.35, 4.45], [FX + 0.85, 1.28, 1.2], [FX + 0.85, 1.28, 1.2], 34, 34, false));
    P_('velho', ...VP, { e: t < 54.7 ? 'perplexo' : 'firme', look: 0.2, cabeca: 2, nega: t > 56.1 && t < 56.65 ? 12 * Math.sin((t - 56.1) * 18) : 0, ...naoDe(ease(t, 55.75, 56.15)) });
  } else if (t < 60.30) {
    // ——— 28 · "falando 'eu sempre fiz tudo certo e nunca ganhei nem um cabrito,": o pai saiu e está à ESQUERDA do mais velho (assim nada fica entre o mais velho
    //      e a porta acesa, à direita); a mão no peito em "eu", depois a palma para cima na direção do pai em "nunca ganhei" (regras 58/75) ———
    _cena = '28 reclama'; _foco = ['velho', 'pai']; _alt = 0.40; _serio = true;
    amb('tardeQ');
    porta(true);
    plano(56.7, 60.3, tt => camFit(tt, 56.7, 60.3, [(VE[0] + PE[0]) / 2, 1.2, 1.25], 2, 1, 0.21, 34, [VE, PE]));
    const kp = ease(t, 57.3, 57.7), kt = ease(t, 59.1, 59.55), kd = 1 - ease(t, 59.95, 60.27);
    const n0 = naoDe(1 - ease(t, 56.7, 56.98)), pd = flexiona(SOLTO_O, PEITO_P, kp * (1 - kt)), tl = angMix(SOLTO_O, TU_VL, kt * kd);
    const arms = { armL: tl.armL, bendL: tl.bendL, armR: t < 57.0 ? n0.armR : pd.armR, bendR: t < 57.0 ? n0.bendR : pd.bendR, ...(t < 56.85 && n0.palmas ? { palmas: n0.palmas } : {}), ...(kt * kd > 0.5 ? { concha: 'e' } : {}) };
    P_('velho', ...VE, { e: t < 57.5 ? 'firme' : fala(t, 57.52, 60.2, 'falaFirme', 'firme'), look: -0.35, cabeca: -3, ...arms });
    if (t > 57.52) _falam.push('velho');
    P_('pai', ...PE, { e: 'serenoN', look: 0.35, cabeca: 3 });
  } else if (t < 64.65) {
    // ——— 29 · "e esse aí volta depois de gastar tudo e ganha banquete?'.": o mais velho de perto, a porta acesa à DIREITA dele com o irmão de branco INTEIRO na soleira
    //      (o citado à vista: regra 6); ele aponta para lá, palma para cima; em "banquete?" abre as duas mãos (sem gritar) ———
    _cena = '29 aponta'; _foco = ['velho']; _alt = 0.35;
    amb('tardeQ');
    porta(true);
    plano(60.3, 64.65, tt => camFit(tt, 60.3, 64.65, [(VE[0] + IRMAO_P[0]) / 2, 1.35, 0.2], 2, 1, 0.1, 32, [VE, IRMAO_P], 1.03));
    P_('novoFesta', ...IRMAO_P, { e: 'alegre', look: -0.2 });
    grupo({ pai: PE }, { luz: L, p: { pai: { e: 'serenoN', look: 0.35 } } });
    const ks = ease(t, 60.45, 60.95) * (1 - ease(t, 63.0, 63.35)), kb = ease(t, 63.35, 63.8);
    P_('velho', ...VE, { e: t < 60.6 ? 'firme' : fala(t, 60.6, 64.6, 'falaFirme', 'firme'), look: 0.4, cabeca: 4, ...(kb > 0 ? abre(kb) : tuSobe(ks)) });
    _falam.push('velho');
  } else if (t < 70.60) {
    // ——— 30 · "e o pai só respondeu, bem calmo e firme, que tudo que era dele já era do mais velho…": UM movimento de câmera só. A mão do pai pousa no OMBRO do
    //      mais velho (o ombro do desenho: regra 188); solta; em "tudo" as duas mãos se ABREM mostrando a fazenda (a esquerda bem aberta para o lado de fora);
    //      em "do mais velho" a palma direita vai para cima NA DIREÇÃO DELE e o pai olha para ele; o rosto do mais velho abranda (sai a sobrancelha em V) ———
    _cena = '30 calmo'; _foco = ['pai', 'velho']; _alt = 0.40;
    amb('tardeQ');
    porta(true);
    plano(64.65, 70.6, tt => camFit(tt, 64.65, 70.6, [(VE[0] + PE[0]) / 2, 1.22, 1.25], 10, -2, 0.17, 34, [VE, PE], 1.0));
    P_('velho', ...VE, { e: t < 69.75 ? 'firme' : 'serenoN', look: -0.35, cabeca: -3, ...abre(1 - ease(t, 64.65, 65.0)) });
    poe('pai', ...PE);
    const ko = ease(t, 65.35, 65.85), kr = ease(t, 67.25, 67.55), ka = ease(t, 67.6, 67.88), kt = ease(t, 69.15, 69.5);
    let arms;
    if (kr <= 0) arms = maoOmbro('pai', 'velho', 1, ko, 0);
    else if (kr < 1) { arms = maoOmbro('pai', 'velho', 1, 1 - kr, 0); _ombro = null; _consolo = null; }
    else if (kt <= 0) arms = { ...angMix(SOLTO_O, ABRE_TM, ka), concha: ka > 0.5 };
    else { const D = angMix({ ...ABRE_TM, ...antebraco(ABRE_TM, 1, 600, 520, kt) }, { ...ABRE_TM, armR: PEITO_P.armR, bendR: PEITO_P.bendR }, ease(t, 70.2, 70.55)); arms = { ...ABRE_TM, armR: D.armR, bendR: D.bendR, concha: true }; }   // antes do corte a palma volta ao peito
    P_('pai', ...PE, { e: t < 65.36 ? 'calmo' : fala(t, 65.36, 70.5, 'falaCalmo', 'calmo'), look: 0.35 + 0.35 * kt, cabeca: 3 + 4 * kt, ...SOLTO_O, ...arms });
    _falam.push('pai'); if (kr < 1) _toques = [['pai', 'velho']];
  } else {
    // ——— 32 · "mas que tinha coisa que não dá pra não celebrar quando alguém que parecia 'morto' volta pra casa, né.": UM plano só até o fim (sem corte que faça o irmão
    //      surgir). O pai estende a palma para o lado da porta acesa; o mais velho VIRA a cabeça para lá; em "celebrar" o irmão APARECE na soleira (sai de dentro da casa)
    //      e vem até eles; o pai abre os dois braços; o mais velho olha para o irmão, o rosto em paz; no fim a câmera chega perto ———
    _cena = '32 celebrar'; _foco = ['pai', 'velho']; _alt = 0.25;
    amb('tardeQ');
    porta(true);
    const FIMN = [FX + 2.5, 0.75], al = [FX + 1.75, 1.25, 0.0], al2 = [FX + 1.6, 1.3, 1.1];
    plano(70.6, DUR, tt => { const dA = fitD('32a', al, 4, 0.2, 38, [PE, VE, IRMAO_P, FIMN]), dB = fitD('32b', al2, 0, 0.12, 34, [PE, VE, FIMN], 0.94);
      if (tt < 75.3) camMove(tt, 70.6, 75.3, pos(al, 4, dA * 1.03, 0.2), pos(al, 2, dA, 0.2), al, al, 38, 38, false); else camMove(tt, 75.3, 76.6, pos(al, 2, dA, 0.2), pos(al2, 0, dB, 0.12), al, al2, 38, 34, false); });
    const kv = ease(t, 71.1, 71.5), kn = ease(t, 73.9, 74.3);
    P_('velho', ...VE, { e: 'serenoN', look: 0.6 * kv - 0.1 * kn, cabeca: 6 * kv - 1 * kn });
    _olhar = { k: 'velho', lado: 1, a: 71.0, b: 71.55 };
    const kw = clamp((t - 72.45) / 2.6), NX = [lerp(IRMAO_P[0], FIMN[0], kw), lerp(IRMAO_P[1], FIMN[1], kw)];
    P_('novoFesta', ...NX, { e: 'alegre', look: -0.35, cabeca: -3, ...(kw > 0 && kw < 1 ? passo(t, 5.0, 0.3) : {}) });   // [rev 4] já está na soleira desde o começo (estava lá no 29); em "celebrar" dá o passo para fora e vem até eles
    const ks = ease(t, 70.95, 71.4), kq = ease(t, 70.62, 70.92), ab = ease(t, 74.95, 75.35);
    const k1 = ease(t, 70.62, 70.85), k2 = ease(t, 70.85, 71.15), PD = { ...SOLTO_O, armR: PEITO_P.armR, bendR: PEITO_P.bendR };
    // a palma direita sai do filho para o PRÓPRIO PEITO (longe das mãos dele) e desce por dentro; no fim, a mão volta ao peito e a esquerda abre para o filho que chega
    const Dv = conchaDe(SOLTO_O, 1 - ease(t, 70.62, 70.95), PD), Df = flexiona(SOLTO_O, PD, ab);
    const E = angMix(FIM30M, SOLTO_O, kq), D = ab > 0 ? Df : Dv, Ab = ikBaixo(-1, 100, 545), E2 = angMix(E, { ...SOLTO_O, ...Ab }, ab);
    // [rev 4] o pai INDICA A PORTA COM A CABEÇA (vira o rosto e os olhos para lá, o queixo se ergue), as mãos descem; só no fim abre os dois braços para o filho que chega
    P_('pai', ...PE, { e: t < 74.9 ? fala(t, 70.64, 73.3, 'falaCalmo', 'calmo') : 'alegre', look: 0.7 * ks, cabeca: 8 * ks - 2 * kn, ergue: 0.3 * ks * (1 - kn), armL: E2.armL, bendL: E2.bendL, armR: D.armR, bendR: D.bendR, ...(ab > 0.5 ? { concha: true } : {}) });
    if (t < 73.3) _falam.push('pai');
  }

  if (MOLDURA.visible) moldura(true);
  if (TESTE) testeQuebra(TESTE, t);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra da AUDIT (sh scratchpad/088/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  if (T === 'cortado' && em('03')) { cards.pai.m.position.x -= 0.9; cards.pai.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('03') && _pose.pai) Object.assign(_pose.pai.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('14') && _pose.novoPobre) Object.assign(_pose.novoPobre.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('03') && _pose.pai && t > 8.0) { const Pp = _pose.pai.arms, m = bracoPos(Pp, -1).mao, s0 = ramoDe(Pp, -1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(-1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('03') && _pose.pai && Math.abs(t - 8.5) < 0.05) _pose.pai.blink = true;
  if (T === 'fala' && em('28')) _falaErr.push('fala(falaFirme ↔ alegre)');
  if (T === 'brilho' && em('27')) { hemi.intensity *= 1 + 4 * ease(t, 55.5, 55.8); key.intensity *= 1 + 4 * ease(t, 55.5, 55.8); }
  if (T === 'brilhoCorte' && em('24')) { hemi.intensity *= 0.3; key.intensity *= 0.3; }
  if (T === 'cabecaFora' && em('03')) camAt([PAI2[0], 0.6, PAI2[1] + 2.2], [PAI2[0], 0.45, PAI2[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('28') && _pose.velho) _pose.velho.palmas = 'd';
  if (T === 'fatia' && em('01')) { cards.novo.m.position.x += 1.0; cards.novo.m.updateMatrixWorld(); }
  if (T === 'partidaCurta' && em('06') && cards.novo.m.visible) { const P = cards.novo.m.position; _partida = { novo: proj(1.0 + 0.1 * clamp((t - 13.6) / 1.8), P.y + 0.9, P.z)[0] }; }
  if (T === 'dirInvertida' && em('06') && cards.novo.m.visible) { const P = cards.novo.m.position; _partida = { novo: proj(2.05 - 1.7 * clamp((t - 13.62) / 1.8), P.y + 0.9, P.z)[0] }; }
  if (T === 'maosDadas' && em('01')) { const a = _maos.pai, b = _maos.novo; if (a && b) { a[1] = V3(a[1].x, 1.0, a[1].z); b[0] = a[1].clone().add(V3(0.03, 0, 0)); } }
  if (T === 'maoCabeca' && em('25') && _pose.pai) Object.assign(_pose.pai.arms, ikFora(1, 640, 300));
  if (T === 'bracoT' && em('28') && _pose.velho) Object.assign(_pose.velho.arms, ikFora(1, 500, 575));
  if (T === 'ceuFaixa' && em('26')) { skyMat.uniforms.top.value.set('#8a8a8e'); skyMat.uniforms.hor.value.set('#9a9a9c'); }
  // ——— [088] ———
  if (T === 'ombro10' || T === 'lagrimaLonge') {}
  if (T === 'consoloRosto' && em('30') && _pose.pai && _consolo) { const F = rostoCartao('velho'), [u, v] = noDesenho('pai', F, 0, 0); Object.assign(_pose.pai.arms, ikFora(1, u, v)); }
  if (T === 'abracoLonge' && em('19') && cards.novoPobre.m.visible) { cards.novoPobre.m.position.x += 0.6; cards.novoPobre.m.updateMatrixWorld(); }
  if (T === 'abracoAtras' && em('19') && cards.pai.m.visible) { cards.pai.m.position.z -= 0.3; cards.pai.m.updateMatrixWorld(); }
  if (T === 'maoRostoAbraco' && em('19') && _pose.pai && _abraco) { const F = rostoCartao('novoPobre'), [u, v] = noDesenho('pai', F, 0, 0); Object.assign(_pose.pai.arms, ikFora(1, u, v)); _maos.pai = [-1, 1].map(sd => poseCartao('pai', ...bracoPos(_pose.pai.arms, sd).mao)); }
  if (T === 'darSalta' && em('04') && t > 9.6 && t < 9.9 && Math.round(t * 30) % 2) { BOLSA.m.position.x += 0.3; BOLSA.m.updateMatrixWorld(); }
  if (T === 'darSemDono' && em('21') && _pose.servo) _pose.servo.segura = false;
  if (T === 'bolsaLonge' && em('06')) { BOLSA.m.position.y -= 0.35; BOLSA.m.updateMatrixWorld(); _segura.forEach(s => s.P.y -= 0.35); }
  if (T === 'pegaCorte' && em('05')) { if (_pega) _pega.naMao = true; }
  if (T === 'olharParado' && em('17') && _pose.pai) { _pose.pai.look = 0; _pose.pai.cabeca = 0; }
  if (T === 'fomeRiso' && em('12') && _pose.novoPobre) _pose.novoPobre.e = 'alegre';
  if (T === 'trigoParado' && em('10') && _transf) _transf.P = _transf.P0.clone();
  if (T === 'novilhoCortado' && em('23')) { NOVILHO.position.x -= 1.4; NOVILHO.updateMatrixWorld(true); }
  if (T === 'anelPequeno' && em('22')) _obj = ['anel', () => 0.05];
  if (T === 'jumpCut' && em('13') && cards.novoPobre.m.visible) { const NP = [COCHO.x + 0.95, 0.15], al = [COCHO.x + 0.5, 1.0, 0.0]; const f = () => camAt(pos(al, 10, fitD('12 cochob', al, 10, 0.95, 30, []), 0.95), al, 30, false); f(); _camSpec = { a: 28.4, b: 29.8, f }; cards.novoPobre.m.position.set(NP[0], 0, NP[1]); cards.novoPobre.m.updateMatrixWorld(); }
  if (T === 'posePula' && em('02') && _pose.pai && t < 3.0) Object.assign(_pose.pai.arms, SOLTO_O);
  if (T === 'irmaoEscondido' && em('29') && cards.novoFesta.m.visible) { const P = cards.velho.m.position, C = cam.position, d = P.clone().sub(C).normalize(); cards.novoFesta.m.position.copy(C).addScaledVector(d, C.distanceTo(P) + 2.5).setY(0); cards.novoFesta.m.updateMatrixWorld(); }
  if (T === 'bracoEnganchado' && em('13') && _pose.dono && _pose.novoPobre) { const P = cards.novoPobre.m.position; cards.dono.m.position.set(P.x - 0.55, 0, P.z - 0.05); cards.dono.m.updateMatrixWorld(); }
  if (T === 'surge' && em('32') && t < 72.0 && cards.novoFesta.m.visible) cards.novoFesta.m.visible = false;
  if (T === 'treta' && em('28') && _pose.velho) _pose.velho.dedo = true;
  if (T === 'rostoCapuz' && em('24') && cards.g1.m.visible && cards.g2.m.visible) { const P = cards.g1.m.position; cards.g2.m.position.set(P.x + 0.12, 0, P.z - 0.5); cards.g2.m.updateMatrixWorld(); }
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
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
