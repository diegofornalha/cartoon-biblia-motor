// 087 · Lucas 10 — Jesus envia os setenta e dois (narração 084_lucas-10-envio-dos-disciplos.mp3, 82,40 s; a última palavra termina em 82,48) — estilo Cartoon 3D.
// Sem texto, letras ou números. Deus só como LUZ (aqui nem aparece); "satanás caindo como relâmpago" = SÓ um relâmpago (luz) descendo do céu, nenhuma figura;
//   "o nome de vocês escrito no céu" = ESTRELAS que se acendem (nenhuma letra). "Cordeiros entre lobos" = METÁFORA na moldura dourada (regra 59): o cordeiro calmo,
//   os lobos parados a distância (nenhum avança: regras 185/186). "Sacudir o pó dos pés" = gesto suave, o pó só perto do chão. "Serpente e escorpião" se afastam
//   ("nada ia ferir"). As DUPLAS vão sempre para a DIREITA da tela (regra 104) e voltam para a esquerda; d2 leva o CAJADO (a identidade da dupla); todos descalços.
// Lugares: monte (x = 0), estrada (200), campo de trigo (400), metáfora (600), aldeia que recebe (−200), cidade que não recebe (−400).
// Base: 085-isaias66 (a história aprovada mais recente: regra 144) — infraestrutura, poses e a auditoria inteira com os blocos [062]…[085] — + bloco [087]
//   (descalços, duplas, lobos, bichos do chão, pó, relâmpago sem figura, estrelas longe das cabeças, insert com cada item na sua palavra).
//   Casos que PRECISAM falhar: testeQuebra() (?teste=…), em scratchpad/087/testes.sh.

import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 83.20;   // áudio (82,40) + respiro de 0,8 s do render.sh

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

// ═════════ [087] LUGARES (distantes no mundo: um chão nunca invade o outro) ═════════
//   MONTE x = 0 (Jesus e os discípulos; a estrada desce para a direita) · ESTRADA x = 200 (as duplas andam para a DIREITA; a aldeia ao longe à direita)
//   CAMPO de trigo x = 400 · METÁFORA (cordeiro e lobos, moldura dourada) x = 600 · ALDEIA que recebe x = −200 · CIDADE que não recebe x = −400
const MX = 0, EX = 200, CX = 400, PX = 600, AX = -200, BX = -400;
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

// ——— MONTE (x = 0): o capim da encosta, oliveiras, os morros e uma aldeia ao longe à direita (para onde as duplas vão) ———
{ add(scene, new THREE.Mesh(box(160, 0.06, 160), toon('#ffffff', { map: capim('#a2b862', 40) })), MX, 0, -30, 0);
  morros(MX, -95, 6, 190); aldeia(MX + 34, -70, 1.1, 6);
  oliveira(MX - 9.5, -9.5, 1.1); oliveira(MX + 9.0, -11.0, 1.15); oliveira(MX - 15.0, -3.0, 1.0); oliveira(MX + 15.5, -4.0, 1.05);
  arbusto(MX - 5.2, -4.4, 1.2); arbusto(MX + 6.0, -5.0, 1.1);
}
// ——— ESTRADA (x = 200): a estrada de terra que atravessa o quadro; a aldeia murada lá na frente, à direita ———
{ add(scene, new THREE.Mesh(box(160, 0.06, 160), toon('#ffffff', { map: capim('#a2b862', 40) })), EX, 0, -30, 0);
  estrada(EX - 60, EX + 60, 0, 2.6);
  morros(EX, -95, 6, 190); cidade(EX + 3.5, -30, 0.55, 16, true);
  oliveira(EX - 8.0, -7.5, 1.1); oliveira(EX + 7.5, -8.5, 1.0); oliveira(EX - 14.0, -3.5, 1.0); oliveira(EX + 13.5, -3.2, 1.05);
  rocha(EX - 4.6, -2.3, 0.35, 1); rocha(EX + 5.2, -2.6, 0.3, 2); arbusto(EX - 2.6, -3.0, 1.0); arbusto(EX + 3.0, -3.4, 0.9);
}
// ——— CAMPO (x = 400): o trigo maduro até onde a vista alcança (espigas 3D instanciadas na frente; o chão dourado riscado ao fundo) ———
const TRIGO_TX = textura('#d8b45a', g => { for (let i = 0; i < 1800; i++) { g.strokeStyle = `rgba(${rnd(i) > .45 ? '250,224,140' : '150,110,40'},${.25 + rnd(i * 3) * .3})`; g.lineWidth = 2.5; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i) - .5) * 4, y - 8 - rnd(i * 5) * 10); g.stroke(); } }, 30);
{ add(scene, new THREE.Mesh(box(160, 0.06, 160), toon('#ffffff', { map: TRIGO_TX })), CX, 0, -40, 0);
  morros(CX, -100, 6, 190); aldeia(CX - 30, -80, 1.1, 5);
  const n = 9000, haste = new THREE.InstancedMesh(cil(0.007, 0.009, 1, 4), toon('#c89a40'), n), esp = new THREE.InstancedMesh(elipG(0.026, 0.075, 0.026, 6, 5), toon('#e8c060'), n), M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler();
  for (let i = 0; i < n; i++) { const x = CX + (rnd(i * 1.7) - 0.5) * 22, z = 1.8 - rnd(i * 3.3) * 24, h = 0.72 + rnd(i * 5.1) * 0.22, inc = (rnd(i * 2.2) - 0.5) * 0.25;
    E.set(inc, 0, (rnd(i * 6.1) - 0.5) * 0.25); Q.setFromEuler(E); M4.compose(V3(x, h / 2, z), Q, V3(1, h, 1)); haste.setMatrixAt(i, M4);
    M4.compose(V3(x + Math.sin(E.z) * -h, h, z + Math.sin(inc) * h), Q, V3(1, 1, 1)); esp.setMatrixAt(i, M4); }
  scene.add(haste); scene.add(esp);
}
// ——— METÁFORA (x = 600): o pasto da "lembrança" (tom dourado, moldura): o cordeiro no meio, os lobos parados a distância ———
{ add(scene, new THREE.Mesh(box(160, 0.06, 160), toon('#ffffff', { map: capim('#a8b45e', 40) })), PX, 0, -30, 0);
  morros(PX, -90, 6, 190); rocha(PX - 4.6, -5.0, 0.5, 3); rocha(PX + 4.9, -5.6, 0.45, 1); arbusto(PX - 3.2, -6.2, 1.1); arbusto(PX + 3.6, -6.8, 1.0);
}
// ——— ALDEIA que recebe (x = −200): a pracinha de terra batida; a casa do anfitrião (porta = vão escuro) à esquerda, a casa RICA (toldo listrado, vasos) à direita ———
const PORTA_A = V3(AX - 1.5, 0, -3.0), PORTA_R = V3(AX + 2.8, 0, -3.4);
{ add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: terraTx('#d8bc88', 12) })), AX, 0, -6, 0);
  const reboco = textura('#e8d0a4', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,244,224' : '150,110,70'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 1);
  const esc = new THREE.MeshBasicMaterial({ color: '#3a2418' });
  // a casa simples do anfitrião: fachada em z = −3,0
  add(scene, new THREE.Mesh(box(3.4, 2.7, 2.4), toon('#ffffff', { map: reboco })), PORTA_A.x + 0.2, 1.35, PORTA_A.z - 1.2, 0.04);
  add(scene, new THREE.Mesh(box(3.6, 0.18, 2.6), toon('#a8784a')), PORTA_A.x + 0.2, 2.79, PORTA_A.z - 1.2, 0.03);
  add(scene, new THREE.Mesh(box(0.95, 1.85, 0.05), esc), PORTA_A.x, 0.925, PORTA_A.z + 0.02, 0);
  // a casa rica: maior, de pedra clara, toldo listrado vermelho e creme, dois vasos com flores e almofadas coloridas no banco da frente
  add(scene, new THREE.Mesh(box(4.2, 3.4, 2.6), toon('#ffffff', { map: blocoTx('#f2e2bc', 1) })), PORTA_R.x + 0.4, 1.7, PORTA_R.z - 1.3, 0.04);
  add(scene, new THREE.Mesh(box(4.5, 0.22, 2.9), toon('#c89850')), PORTA_R.x + 0.4, 3.51, PORTA_R.z - 1.3, 0.03);
  add(scene, new THREE.Mesh(box(1.05, 2.1, 0.05), esc), PORTA_R.x, 1.05, PORTA_R.z + 0.02, 0);
  const toldo = textura('#c8402a', g => { g.fillStyle = '#f4e6c4'; for (let i = 0; i < 8; i++) if (i % 2) g.fillRect(i * 64, 0, 64, 512); }, 1);
  const T = add(scene, new THREE.Mesh(box(3.2, 0.05, 1.0), toon('#ffffff', { map: toldo })), PORTA_R.x + 0.4, 2.55, PORTA_R.z + 0.45, 0.012); T.rotation.x = 0.28;
  for (const dx of [2.0, 3.1]) {   // [087 revisão] os vasos longe do velho (a mão de d2 nunca passa por cima deles)
    add(scene, new THREE.Mesh(cil(0.22, 0.16, 0.5, 12), toon('#c0703a')), PORTA_R.x + dx, 0.25, PORTA_R.z + 0.35, 0.015);
    for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(esfera(0.08, 8, 6), toon(['#e84a6a', '#f2c230', '#e86a2a', '#c84ae0', '#f25a8a'][i])), PORTA_R.x + dx + Math.cos(i * 1.3) * 0.12, 0.6 + (i % 2) * 0.06, PORTA_R.z + 0.35 + Math.sin(i * 1.3) * 0.12, 0.008); }
  // as outras casas da pracinha (atrás e dos lados)
  casa(AX - 6.0, -5.5, 3.0, 2.8, 2.6, '#efe0c0'); casa(AX + 7.4, -6.2, 3.0, 3.0, 2.6, '#e2caa0'); casa(AX - 2.0, -10.5, 3.2, 3.3, 2.6, '#e8d4ac'); casa(AX + 3.0, -11.0, 3.0, 3.6, 2.6, '#f2e6cc');
  morros(AX, -80, 6, 170); oliveira(AX - 9.5, -2.2, 1.0); oliveira(AX + 10.5, -2.8, 1.05);
}
// ——— CIDADE que não recebe (x = −400): a muralha com a porta, a estrada de terra que sai dela para a direita ———
{ add(scene, new THREE.Mesh(box(160, 0.06, 160), toon('#ffffff', { map: capim('#a6b066', 40) })), BX, 0, -30, 0);
  estrada(BX - 60, BX + 60, 0.2, 2.8);
  cidade(BX - 2.5, -9.0, 0.75, 22, true); morros(BX, -90, 6, 190);
  rocha(BX + 4.8, -2.6, 0.3, 2); arbusto(BX + 6.4, -3.3, 1.0); arbusto(BX - 6.5, -3.6, 1.0);
}

// ——— ANIMAIS (3D toon, de 043-bom-pastor): o CORDEIRO (ovelha pequena) e os LOBOS (sem dentes, parados) ———
const SOMBRA_MAT = new THREE.MeshBasicMaterial({ color: '#1a1420', transparent: true, opacity: 0.22, depthWrite: false });
function ovelha(la = '#fbf8f0', cara = '#3a3036') {
  const G = new THREE.Group(); scene.add(G);
  const L = toon(la), C = toon(cara);
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), SOMBRA_MAT); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.1, 0.6, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  [[0, .56, 0, .3], [-.24, .58, .1, .24], [.22, .6, -.08, .24], [-.08, .76, 0, .25], [.14, .74, .1, .22], [-.3, .54, -.1, .22], [.28, .55, .12, .2], [0, .52, -.16, .22], [-.04, .5, .16, .22]]
    .forEach(([dx, dy, dz, r]) => add(corpo, new THREE.Mesh(nuvem(r), L), dx, dy, dz, 0.018));
  const pernas = [];
  for (const [dx, dz] of [[-.22, .12], [-.22, -.12], [.22, .12], [.22, -.12]]) { const p = new THREE.Group(); p.position.set(dx, 0.38, dz); G.add(p);
    add(p, new THREE.Mesh(cil(.045, .04, .34, 7), C), 0, -0.17, 0, 0.012); add(p, new THREE.Mesh(cil(.05, .055, .06, 8), toon('#1e1820')), 0, -0.34, 0, 0.008); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.36, 0.74, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.15, 14, 10), C), 0.08, 0, 0, 0.014).scale.set(1.25, 1.05, .95);
  add(Hd, new THREE.Mesh(nuvem(.11), L), -0.02, 0.14, 0, 0.012);
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 10, 8), C), 0.0, 0.04, s * 0.19, 0.012); o.scale.set(0.05, 0.035, 0.11); o.rotation.x = s * 0.35;
    add(Hd, new THREE.Mesh(esfera(.048, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.16, 0.04, s * 0.085, 0.008);
    add(Hd, new THREE.Mesh(esfera(.028, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.195, 0.04, s * 0.1, 0);
  }
  add(Hd, new THREE.Mesh(esfera(.03, 8, 6), toon('#d89a9a')), 0.255, -0.06, 0, 0).scale.set(0.6, 0.5, 1.4);
  const rabo = add(G, new THREE.Mesh(nuvem(.08), L), -0.4, 0.62, 0, 0.01);
  G.visible = false; return { G, H: Hd, pernas, corpo, rabo };
}
function bicho(a, x, z, ry, t, q = {}) {
  const { walk = null, cab = 0, vira = 0, s = 1 } = q;
  a.G.visible = true; a.G.position.set(x, 0, z); a.G.rotation.set(0, ry, 0); a.G.scale.setScalar(s);
  const pul = walk === null ? 0 : Math.abs(Math.sin(walk)) * 0.03;
  a.pernas.forEach((p, i) => { p.rotation.z = walk === null ? 0 : Math.sin(walk + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.5; });
  a.corpo.position.y = pul;
  a.H.position.set(0.36, 0.74 + pul - 0.18 * cab, 0);
  a.H.rotation.set(0, vira, -0.9 * cab + Math.sin(t * 1.3 + x * 3) * 0.05);
  a.rabo.position.y = 0.62 + Math.sin(t * 7 + x) * 0.015;
}
const CORDEIRO = ovelha('#fffcf4', '#4a3a40');
function mkLobo() {
  const G = new THREE.Group(); scene.add(G);
  const cinza = toon('#8a8c9e'), claro = toon('#dcdae4'), esc = toon('#3a3846');
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.6, 20), SOMBRA_MAT); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.2, 0.5, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  add(corpo, new THREE.Mesh(esfera(1, 20, 14), cinza), 0, 0.66, 0, 0.03).scale.set(0.52, 0.25, 0.22);
  add(corpo, new THREE.Mesh(esfera(1, 16, 10), claro), 0.04, 0.58, 0, 0).scale.set(0.42, 0.16, 0.2);
  add(corpo, new THREE.Mesh(esfera(1, 16, 12), cinza), 0.36, 0.74, 0, 0.025).scale.set(0.24, 0.24, 0.21);
  add(corpo, new THREE.Mesh(esfera(1, 14, 10), claro), 0.48, 0.66, 0, 0.015).scale.set(0.12, 0.16, 0.15);
  const pernas = [];
  for (const [dx, dz] of [[-.32, .1], [-.32, -.1], [.3, .1], [.3, -.1]]) { const p = new THREE.Group(); p.position.set(dx, 0.58, dz); G.add(p);
    add(p, new THREE.Mesh(cil(.055, .045, .54, 8), cinza), 0, -0.27, 0, 0.012); add(p, new THREE.Mesh(esfera(.065, 8, 6), esc), 0.03, -0.54, 0, 0.008).scale.set(1.3, 0.6, 1); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.56, 0.9, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.19, 16, 12), cinza), 0, 0, 0, 0.016).scale.set(1.05, 0.95, 1);
  const foc = add(Hd, new THREE.Mesh(cil(0.07, 0.12, 0.28, 12), claro), 0.2, -0.05, 0, 0.012); foc.rotation.z = -Math.PI / 2;
  add(Hd, new THREE.Mesh(esfera(.045, 8, 6), esc), 0.35, -0.035, 0, 0.008);
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 8), cinza), -0.04, 0.2, s * 0.1, 0.012); o.rotation.x = s * 0.25;
    const oi = add(Hd, new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.13, 6), toon('#d8a0a8')), -0.01, 0.19, s * 0.115, 0); oi.rotation.x = s * 0.25;
    add(Hd, new THREE.Mesh(esfera(.042, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff6d0' })), 0.13, 0.06, s * 0.095, 0.008);
    add(Hd, new THREE.Mesh(esfera(.024, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.16, 0.055, s * 0.105, 0);
  }
  const rabo = new THREE.Group(); rabo.position.set(-0.48, 0.74, 0); G.add(rabo);
  add(rabo, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(-0.18, -0.08, 0), V3(-0.34, -0.2, 0), V3(-0.44, -0.34, 0)]), 16, 0.085, 10, false), cinza), 0, 0, 0, 0.015);
  add(rabo, new THREE.Mesh(esfera(.1, 10, 8), claro), -0.44, -0.36, 0, 0.012).scale.set(0.9, 1.2, 0.9);
  G.visible = false; return { G, H: Hd, pernas, corpo, rabo };
}
const LOBOS = [mkLobo(), mkLobo(), mkLobo()];
function lobo(L, x, z, ry, t, q = {}) { const { walk = null, vira = 0 } = q;
  L.G.visible = true; L.G.position.set(x, 0, z); L.G.rotation.set(0, ry, 0);
  L.pernas.forEach((p, i) => p.rotation.z = walk === null ? 0 : Math.sin(walk + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.45);
  L.H.rotation.set(0, vira, Math.sin(t * 1.1 + x) * 0.04); L.rabo.rotation.z = Math.sin(t * 2.4 + x) * 0.1; }
// o RELÂMPAGO (só luz: uma fita em zigue-zague que DESCE do alto do céu até atrás dos morros; nenhuma figura): k = quanto já desceu (0..1), o = brilho
const RAIO = (() => { const pts = [V3(0, 46, 0)]; for (let i = 1; i <= 9; i++) pts.push(V3((i % 2 ? 1 : -1) * (1.4 + rnd(i * 4) * 1.8) + (rnd(i) - 0.5), 46 - i * 5.2, 0));
  const G = new THREE.Group(); scene.add(G); const segs = [];
  for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], L = a.distanceTo(b), m = new THREE.Mesh(new THREE.PlaneGeometry(0.55, L), new THREE.MeshBasicMaterial({ color: '#fffbe0', fog: false, transparent: true }));
    const c = new THREE.Mesh(new THREE.PlaneGeometry(1.2, L + 0.3), new THREE.MeshBasicMaterial({ color: '#bcd8ff', fog: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    for (const q of [c, m]) { q.position.copy(a).lerp(b, 0.5); q.rotation.z = Math.atan2(-(b.x - a.x), b.y - a.y); G.add(q); } segs.push([m, c]); }
  G.visible = false; return { G, segs, pts }; })();
function raio(P, k, o) { RAIO.G.visible = o > 0.01; RAIO.G.position.copy(P); RAIO.G.quaternion.copy(cam.quaternion); const n = RAIO.segs.length;
  RAIO.segs.forEach(([m, c], i) => { const v = clamp(k * n - i); m.visible = c.visible = v > 0.02; m.scale.y = c.scale.y = Math.max(0.02, v); m.position.copy(RAIO.pts[i]).lerp(RAIO.pts[i + 1], v / 2); c.position.copy(m.position); m.material.opacity = o; c.material.opacity = 0.45 * o; }); }

// ——— [087] ELENCO: JESUS (o de 082/077), os DISCÍPULOS (d1 de azul, o que fala; d2 de terracota, o do CAJADO — a identidade da dupla —, d3…d10), todos DESCALÇOS
//     ("nem sandália"); na aldeia: o ANFITRIÃO e a esposa, o VIZINHO rico (turbante dourado), o VELHO doente, os aldeões a1…a4; na estrada: quem cumprimenta;
//     na cidade que não recebe: r1…r3; no campo: os trabalhadores w1…w4 (com a foice) ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  d1: { pele: '#d9a87e', manto: '#4f78b0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d2: { pele: '#c99a72', manto: '#b0583a', barra: '#e6d3b0', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'longo' },
  d3: { pele: '#e2b48c', manto: '#5a8a4a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  d4: { pele: '#b98a62', manto: '#7a4a7a', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto' },
  d5: { pele: '#d0a07a', manto: '#3d7f86', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  d6: { pele: '#e2b48c', manto: '#c08a3a', faixa: '#6a3a22', cabelo: '#6a3a1a', estilo: 'longo', barba: '#6a3a1a' },
  d7: { pele: '#a8724e', manto: '#8a6a4a', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  d8: { pele: '#d9a87e', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  d9: { pele: '#c99a72', manto: '#5a6a9a', faixa: '#e6d3b0', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8883a' },
  d10: { pele: '#e2b48c', manto: '#6a8a5a', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#e8dcc0' },
  dono: { pele: '#c8905e', manto: '#8a6a3a', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  dona: { pele: '#d0a07a', manto: '#4a7aa8', faixa: '#e6d3b0', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#e0a860', cilios: true },
  vizinho: { pele: '#e2b48c', manto: '#6a3a8a', faixa: '#f2c230', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#f2c230', turbante2: '#c0402a' },
  saud: { pele: '#a8724e', manto: '#5a8a8a', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', turbante: '#e8dcc0', turbante2: '#3a6ac0' },
  velho: { pele: '#d9a87e', manto: '#8a7a5a', faixa: '#e8dcc0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  a1: { pele: '#c99a72', manto: '#c86a4a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b860', cilios: true },
  a2: { pele: '#8a5a3e', manto: '#4a8a6a', faixa: '#e8b830', cabelo: '#141018', estilo: 'curto', barba: '#141018' },
  a3: { pele: '#e2b48c', manto: '#d8b048', faixa: '#5a3a22', cabelo: '#6a3a1a', estilo: 'curto' },
  a4: { pele: '#b98a62', manto: '#8a4a6a', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'longo', capuz: '#8ab0c8', cilios: true },
  r1: { pele: '#d9a87e', manto: '#6a5a7a', faixa: '#3a2a3a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  r2: { pele: '#c8905e', manto: '#7a7a4a', faixa: '#3a3a2a', cabelo: '#1e1612', estilo: 'curto', turbante: '#5a4a3a', turbante2: '#2a2a2a' },
  r3: { pele: '#e2b48c', manto: '#5a5a6a', faixa: '#e8dcc0', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#7a6a5a', cilios: true },
  w1: { pele: '#a8724e', manto: '#9a7a4a', faixa: '#5a3a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', turbante: '#f2ead8', turbante2: '#9a7a4a' },
  w2: { pele: '#d0a07a', manto: '#5a7a9a', faixa: '#e8dcc0', cabelo: '#2a1d16', estilo: 'curto', turbante: '#e8dcc0', turbante2: '#5a7a9a' },
  w3: { pele: '#c99a72', manto: '#8a4a3a', faixa: '#e8dcc0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  w4: { pele: '#e2b48c', manto: '#4a7a4a', faixa: '#f2e6c8', cabelo: '#6a3a1a', estilo: 'curto', turbante: '#f2e6c8', turbante2: '#4a7a4a' },
};
const DISC = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9', 'd10'];
const HD = { jesus: 2.4, d1: 2.4, d2: 2.0, dono: 2.0, dona: 1.8, vizinho: 1.6, velho: 2.0, r1: 1.6, r2: 1.6, r3: 1.6, w1: 1.6 };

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
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e, anda: p.walk !== undefined && !p.sacode, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0,
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };   // [064] campos da AUDIT de carinho/bebê
  Object.assign(_pose[k], { palmasK: p.palmasK === undefined ? 1 : p.palmasK, cajado: !!p.cajado, desc: !!p.pesDescalcos, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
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
  [1.12, 1.44, ['jesus']],      // "Jesus olhou"
  [58.0, 58.64, ['jesus']],     // "e Jesus, bem calmo"
];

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
  auditoria087(res, vis);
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

const SEED = { jesus: 1, d1: 3, d2: 5, d3: 7, d4: 9, d5: 11, d6: 13, d7: 17, d8: 19, d9: 23, d10: 29, dono: 31, dona: 37, vizinho: 41, saud: 43, velho: 47, a1: 53, a2: 59, a3: 61, a4: 67, r1: 71, r2: 73, r3: 79, w1: 83, w2: 89, w3: 97, w4: 101 };
// ——— [087 · regra 111] TABELA DE LUMINÂNCIA por ambiente (brilho médio do quadro, medido no render pela AUDIT; vizinhos no tempo com |Δ| ≤ 25):
//     monte (dia) ~140 · estrada ~140 · campo de trigo ~140 · metáfora (lembrança dourada) ~140 · aldeia ~140 · cidade que não recebe ~135 → "sodoma" ~115 ·
//     volta (tarde dourada) ~120 · céu do relâmpago e das estrelas (crepúsculo) ~105 ———
Object.assign(AMB, {
  monte: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.55, kc: '#fff0d4', ki: 1.35, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff' },
  monteAlto: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.35, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff' },
  trigo: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a40', hi: 1.25, kc: '#fff0d4', ki: 1.05, luz: '#fff6ea', fog: '#e4e0cc', nuv: '#ffffff' },
  aldeia: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.35, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  fria: { top: '#4a74b8', hor: '#c8dae8', hs: '#fbf4ea', hg: '#5a5a50', hi: 1.45, kc: '#fff4e4', ki: 1.2, luz: '#f8f4ee', fog: '#ccd2dc', nuv: '#eef2f8' },
  sodoma: { top: '#3a4a8a', hor: '#b0b8d8', hs: '#c8c8dc', hg: '#4a4450', hi: 1.15, kc: '#c8cce0', ki: 0.85, luz: '#e4e4ee', fog: '#8a8ca8', nuv: '#7a7c98' },
  lembraP: { top: '#c0904c', hor: '#f0d8a0', hs: '#fff0d0', hg: '#8a7450', hi: 1.5, kc: '#ffe0a8', ki: 1.2, luz: '#fff0d8', fog: '#e8d0a0', nuv: '#fff4e0' },
  tardeM: { top: '#3a64b0', hor: '#a8c4e4', hs: '#ffdcb4', hg: '#5a4a40', hi: 0.6, kc: '#ffb070', ki: 0.52, luz: '#e2c6ae', fog: '#c8c0b8', nuv: '#ffe0c0' },   // a tarde: o MESMO céu azul (nunca azul→laranja: regra 23), só a luz esquenta e baixa (lição 079)
  noiteM: { top: '#3448a8', hor: '#86a4e2', hs: '#ffd0a8', hg: '#3a3a50', hi: 0.8, kc: '#ffa868', ki: 0.65, luz: '#ffe8d8', fog: '#5a6488', nuv: '#8a90b8' },   // o crepúsculo: azul-escuro → azul (a mesma família: regra 23)
});
// palavras-chave e instantes de AÇÃO (regras 66/108/122/158/172): NUNCA pisca dentro de [início − 0,3; fim + 0,3] de qualquer palavra de 4+ letras,
//   nem a ±0,3 s de um instante de AÇÃO, nem nos primeiros 0,2 s de um plano
const KEYS_I = [[0.22, 0.24], [0.36, 0.88], [1.12, 1.44], [1.52, 1.84], [2, 2.4], [2.44, 2.64], [2.8, 3.2], [3.44, 3.84], [4, 4.24], [4.32, 4.72], [5.08, 5.28], [5.48, 5.6], [5.97, 6.28], [6.32, 6.8], [7.09, 7.36], [7.6, 7.68], [7.96, 8.16], [8.4, 9.24], [9.52, 10.27], [10.4, 10.8], [10.88, 11.48], [11.76, 12], [12.48, 12.64], [12.84, 13.4], [13.44, 13.84], [13.92, 14.08], [14.28, 14.4], [14.44, 15.41], [16.53, 17.28], [17.44, 17.68], [17.84, 18.32], [18.64, 18.88], [19.04, 19.76], [19.92, 20.12], [20.16, 20.48], [20.76, 21.04], [21.08, 21.56], [21.76, 22.4], [22.64, 23.28], [23.68, 24], [24.08, 24.24], [24.32, 24.88], [25.04, 25.92], [26.2, 26.32], [26.52, 26.8], [26.88, 27.2], [27.24, 27.92], [28.04, 28.32], [28.4, 28.56], [28.64, 28.96], [29.36, 29.68], [29.76, 30.08], [31.08, 31.2], [31.28, 32.08], [32.6, 33.04], [33.64, 34.24], [34.36, 34.56], [34.92, 35.36], [35.6, 35.76], [35.84, 36.16], [36.4, 36.64], [36.72, 36.88], [36.92, 37.04], [37.28, 37.52], [37.6, 38.72], [38.77, 38.88], [38.96, 39.28], [39.4, 39.76], [40.2, 40.4], [40.45, 40.8], [41.04, 41.52], [41.68, 42.16], [42.48, 42.8], [43.04, 43.28], [43.48, 43.76], [43.92, 44.16], [44.36, 45.36], [45.4, 45.6], [45.92, 46.56], [46.6, 46.8], [46.84, 47.28], [49.08, 49.36], [49.52, 49.76], [49.92, 50.48], [50.88, 51], [51.24, 51.52], [51.6, 51.84], [52, 52.96], [53.04, 53.2], [53.28, 53.68], [53.76, 54.48], [54.52, 54.88], [54.92, 55.36], [56.08, 56.64], [56.68, 57.76], [58, 58.64], [58.96, 59.28], [59.48, 60.16], [60.24, 60.4], [60.8, 61.28], [61.36, 61.76], [62.32, 62.4], [62.48, 63.2], [63.92, 64.4], [64.48, 64.72], [64.88, 65.36], [65.44, 66.24], [66.4, 66.72], [66.96, 67.76], [68.16, 68.48], [68.56, 69.52], [69.84, 70.16], [70.24, 70.4], [70.56, 71.04], [71.12, 72.16], [72.24, 72.56], [72.64, 72.84], [73.04, 73.28], [73.44, 73.92], [74.2, 74.56], [75.72, 76], [76.16, 76.32], [76.43, 77.04], [77.08, 77.76], [77.84, 78], [78.24, 78.48], [78.56, 79.2], [79.28, 79.6], [79.64, 79.84], [79.92, 80.4], [80.84, 81.12], [81.2, 81.6], [81.76, 82.48]];
// instantes de AÇÃO (pouso da mão, chegada de objeto, toque, troca de rosto)
const KEYS = KEYS_I.map(x => x[0]), ACOES = [1.9, 2.35, 21.32, 22.05, 22.88, 24.6, 34.3, 35.0, 37.2, 40.6, 41.2, 47.3, 47.9, 62.5, 64.4, 68.4, 74.3, 74.8, 76.2];
const CORTES = [0, 1.50, 2.75, 3.90, 4.80, 6.30, 9.24, 10.40, 13.44, 14.40, 15.50, 17.40, 19.84, 20.80, 23.40, 25.92, 28.00, 30.50, 32.10, 33.60, 35.40, 38.72, 40.20, 41.60, 45.40, 46.80, 48.85,
  51.20, 53.04, 55.00, 57.80, 61.36, 63.40, 64.85, 66.30, 67.80, 69.56, 72.20, 74.10, 75.56, 77.80];
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
const DIR = { ida: 1, volta: -1, chega: 1 };   // [regra 104] as duplas VÃO sempre para a direita da tela (para as cidades); na VOLTA vêm da direita para a esquerda (para Jesus)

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

// ═════════ [087] posições, poses, o INSERT desenhado, as estrelas e a AUDIT própria ═════════
// MONTE: Jesus à esquerda; os discípulos em DUPLAS (o 2º de cada par meio passo à ESQUERDA e atrás: lado a lado, sem se tapar) e as fileiras de trás nos vãos
const JM = [-1.5, 1.0];
const LDM = { d2: [-0.3, 0.8], d1: [0.45, 0.8], d4: [1.2, 0.8], d3: [1.95, 0.8], d10: [2.7, 0.8], d8: [3.075, -0.5], d9: [0.075, -0.5], d6: [0.825, -0.5], d5: [1.575, -0.5], d7: [2.325, -0.5] };
// [087 revisão · regras 105/117/185/189] os PLANOS ABERTOS do monte: a fileira da frente com 1 m entre as pessoas e a de trás 2,1 m atrás, exatamente nos vãos; com a câmera a ~3,6 m de altura o rosto de trás aparece ACIMA dos ombros da frente e as mãos de trás ficam abaixo das cabeças da frente
const LW = { d2: [-0.2, 0.8], d1: [0.8, 0.8], d4: [1.85, 0.8], d3: [2.9, 0.8], d10: [3.95, 0.8], d9: [0.23, -1.3], d6: [1.398, -1.3], d5: [2.595, -1.3], d8: [3.792, -1.3], d7: [4.989, -1.3] };   // (a de trás corrigida pela perspectiva da câmera central em x ≈ 0,8)
// ALDEIA: o anfitrião e a esposa diante da porta; o vizinho rico diante da casa dele; a pracinha (lugares FIXOS: regras 26/105/156)
const LDO = { dono: [AX - 1.45, -2.15], dona: [AX - 2.25, -2.45] };
const LVZ = [AX + 1.9, -2.55];
const LPZ = { a1: [AX + 0.95, -2.25], a2: [AX + 1.9, -2.4], a3: [AX + 2.75, -1.95], a4: [AX + 1.55, -0.9], velho: [AX + 1.95, -0.35] };   // a4 e o velho só nos closes (23/24)
const LRJ = { r1: [BX - 1.3, -4.6], r2: [BX - 0.45, -5.2], r3: [BX + 0.4, -4.7] };   // os que não recebem, diante da porta da cidade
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
const NAO_P = { ...SOLTO_O, ...ikRamo(1, 322, 582, 1) };
const naoP = k => { const P = conchaDe(SOLTO_O, k, NAO_P), K = sm((k - 0.55) / 0.45); return { ...SOLTO_O, armR: P.armR, bendR: P.bendR, ...(K > 0 ? { palmas: 'd', palmasK: K } : {}) }; };
const maoNoB = (k, sd, Wp) => { const [u, v] = uvVis(k, Wp); return ikBaixo(sd, u, v); };   // ramo FIXO do cotovelo baixo (regra 48)

// ═════════ o INSERT desenhado (regras 127/177): as mãos de d1 deixam a BOLSA, a SACOLA e as SANDÁLIAS na pedra, cada uma NA SUA palavra ═════════
const INS = (() => { const cv = canvas(1080, 1920), g = cv.getContext('2d'), t = tex(cv);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, depthTest: false, depthWrite: false, fog: false }));
  m.renderOrder = 999; m.visible = false; scene.add(m); return { m, g, t }; })();
const INS_IT = [
  { nome: 'bolsa', sd: -1, tIn: 20.86, tPousa: 21.30, tSai: 21.78, P: [345, 1150], pal: [21.08, 21.56] },
  { nome: 'sacola', sd: 1, tIn: 21.50, tPousa: 21.98, tSai: 22.46, P: [715, 1120], pal: [21.76, 22.40] },
  { nome: 'sandálias', sd: -1, tIn: 22.34, tPousa: 22.84, tSai: 23.32, P: [520, 1385], pal: [22.64, 23.28] },
];
const IT_H = { bolsa: 150, sacola: 250, 'sandálias': 230 };   // altura do item no desenho (a mão segura pela borda de cima)
function itBolsa(g, x, y) { g.save(); g.translate(x, y);
  g.beginPath(); g.moveTo(-34, -56); g.quadraticCurveTo(-82, -20, -76, 24); g.quadraticCurveTo(-70, 76, 0, 76); g.quadraticCurveTo(70, 76, 76, 24); g.quadraticCurveTo(82, -20, 34, -56); g.closePath();
  g.fillStyle = '#8a5a2e'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(60,36,16,.6)'; g.lineWidth = 5; for (const a of [-30, 0, 30]) { g.beginPath(); g.moveTo(a * 0.6, -50); g.quadraticCurveTo(a, 10, a * 0.8, 66); g.stroke(); }
  g.beginPath(); g.ellipse(0, -60, 40, 12, 0, 0, 7); g.fillStyle = '#7a4a22'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = '#e8c070'; g.lineWidth = 8; g.beginPath(); g.moveTo(-36, -58); g.quadraticCurveTo(0, -48, 36, -58); g.stroke(); g.beginPath(); g.moveTo(30, -56); g.quadraticCurveTo(52, -30, 40, -6); g.stroke();
  g.restore(); }
function itSacola(g, x, y) { g.save(); g.translate(x, y);   // [087 revisão 2 · regra 118] SACO de pano cru, FOSCO e torto (cai mais para um lado), sem alça, a boca FRANZIDA e amarrada com cordão
  const corpo = () => { g.beginPath(); g.moveTo(-28, -92); g.bezierCurveTo(-70, -70, -132, -10, -122, 58); g.bezierCurveTo(-114, 128, -40, 150, 26, 146); g.bezierCurveTo(104, 142, 140, 96, 128, 30);
    g.bezierCurveTo(118, -26, 66, -74, 30, -92); g.quadraticCurveTo(0, -84, -28, -92); g.closePath(); };
  corpo(); g.fillStyle = '#cdb88c'; g.fill(); g.save(); corpo(); g.clip();
  g.fillStyle = '#b8a272'; g.beginPath(); g.moveTo(40, -90); g.bezierCurveTo(130, -20, 150, 90, 60, 150); g.lineTo(150, 150); g.lineTo(150, -90); g.closePath(); g.fill();   // a sombra de um lado (pano mole)
  g.fillStyle = 'rgba(255,248,226,.35)'; g.beginPath(); g.ellipse(-62, 30, 26, 52, -0.25, 0, 7); g.fill();
  g.strokeStyle = 'rgba(120,92,52,.55)'; g.lineWidth = 7; g.lineCap = 'round';   // as dobras irregulares que saem do franzido
  for (const [a, b, c, d, e, f] of [[-18, -84, -46, -30, -70, 40], [8, -82, 4, -20, -10, 50], [26, -84, 58, -30, 70, 20]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(c, d, e, f); g.stroke(); }
  g.restore(); corpo(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  // o franzido acima do cordão (babado de pano) e o cordão com as pontas soltas
  g.beginPath(); g.moveTo(-34, -96); for (let i = 0; i <= 6; i++) { const px = -34 + i * 11.5, py = -122 - (i % 2 ? 12 : 0); g.lineTo(px, py); } g.lineTo(36, -96); g.closePath(); g.fillStyle = '#d8c49a'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke();
  g.strokeStyle = INK; g.lineWidth = 14; g.beginPath(); g.moveTo(-34, -97); g.quadraticCurveTo(0, -88, 36, -97); g.stroke(); g.strokeStyle = '#7a5428'; g.lineWidth = 8; g.stroke();
  for (const [ex, ey] of [[22, -40], [40, -50]]) { g.strokeStyle = INK; g.lineWidth = 11; g.beginPath(); g.moveTo(16, -94); g.quadraticCurveTo(ex + 6, -76, ex, ey); g.stroke(); g.strokeStyle = '#7a5428'; g.lineWidth = 6; g.stroke(); }
  g.restore(); }
function itSandalias(g, x, y) { g.save(); g.translate(x, y);
  for (const [dx, r] of [[-62, -0.08], [62, 0.08]]) { g.save(); g.translate(dx, 0); g.rotate(r);
    g.beginPath(); g.ellipse(0, 0, 44, 112, 0, 0, 7); g.fillStyle = '#9a6a3a'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.ellipse(0, 4, 34, 100, 0, 0, 7); g.fillStyle = '#b8844e'; g.fill();
    for (const yy of [-40, 30]) { g.beginPath(); g.moveTo(-46, yy); g.quadraticCurveTo(0, yy - 22, 46, yy); g.lineWidth = 22; g.strokeStyle = INK; g.stroke(); g.lineWidth = 13; g.strokeStyle = '#5a3418'; g.stroke(); }
    g.beginPath(); g.moveTo(0, -96); g.lineTo(0, -44); g.lineWidth = 9; g.strokeStyle = '#5a3418'; g.stroke(); g.restore(); }
  g.restore(); }
const IT_DRAW = { bolsa: itBolsa, sacola: itSacola, 'sandálias': itSandalias };
let _insReg = [];
// estado do insert em t: onde está cada item e cada mão (o punho da mão que segura fica EM CIMA do item até o pouso; depois a mão abre e sai por cima)
function insertEstado(t) { const out = [];
  for (const it of INS_IT) { if (TESTE === 'insertAtrasa') { it._tP = it.tPousa + 0.7; } const tP = it._tP || it.tPousa;
    const S = [it.P[0] + it.sd * 160, -300], k = clamp((t - it.tIn) / (tP - it.tIn)), kk = 1 - Math.pow(1 - k, 3), h = IT_H[it.nome];
    const xy = t < it.tIn ? null : [lerp(S[0], it.P[0], kk), lerp(S[1], it.P[1], kk)];
    let mao = null, abre = false;
    if (t >= it.tIn && t < tP) mao = [xy[0], xy[1] - h / 2 + 8];
    else if (t >= tP && t < it.tSai) { const q = sm((t - tP) / (it.tSai - tP)); mao = [lerp(it.P[0], it.P[0] + it.sd * 260, q), lerp(it.P[1] - h / 2 + 8, -260, q * q)]; abre = true; }
    if (TESTE === 'insertSolto' && it.nome === 'sacola' && mao && !abre) mao = [mao[0] + 140, mao[1] - 120];
    out.push({ ...it, xy, mao, abre, pousou: t >= tP, tP }); }
  return out; }
function desenhaMao(g, x, y, sd, aberta) {   // o braço (manga azul de d1) vem de cima, do lado sd; a mão segura pela borda de cima (dedos por cima) ou, aberta, de lado (regra 159)
  const ox = x + sd * 230, oy = -140;
  g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 132; g.beginPath(); g.moveTo(ox, oy); g.lineTo(x + sd * 40, y - 90); g.stroke();
  g.strokeStyle = '#4f78b0'; g.lineWidth = 112; g.stroke();
  g.save(); g.translate(x, y); g.rotate(sd * 0.35 + (aberta ? sd * 0.5 : 0));
  g.beginPath(); g.ellipse(0, -30, 48, 46, 0, 0, 7); g.fillStyle = '#d9a87e'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 4; i++) { const fx = -33 + i * 22; g.beginPath(); g.roundRect(fx - 10, aberta ? -10 : -12, 20, aberta ? 52 : 40, 10); g.fillStyle = '#d9a87e'; g.fill(); g.lineWidth = 6; g.stroke(); }
  g.beginPath(); g.ellipse(-sd * 46, -26, 14, 26, -sd * 0.6, 0, 7); g.fillStyle = '#d9a87e'; g.fill(); g.lineWidth = 6; g.stroke();
  g.restore(); g.lineCap = 'butt'; }
function insertItens(t) { const E = insertEstado(t), g = INS.g; _insReg = E;
  g.setTransform(1, 0, 0, 1, 0, 0);
  const gr = g.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#a88a5c'); gr.addColorStop(1, '#bc9c68'); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '240,220,180' : '90,64,36'},${.18 + rnd(i * 3) * .2})`; g.beginPath(); g.ellipse(rnd(i * 7) * 1080, rnd(i * 13) * 1920, 6 + rnd(i) * 16, 4 + rnd(i + 1) * 8, rnd(i * 5) * 3, 0, 7); g.fill(); }
  for (const [x, y, r] of [[150, 380, 46], [930, 560, 38], [120, 1720, 52], [960, 1650, 44], [820, 260, 30]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.7, 0.3, 0, 7); g.fillStyle = '#9a8a74'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
  // a pedra chata (laje) onde as coisas ficam
  const laje = () => { g.beginPath(); g.moveTo(130, 1010); g.quadraticCurveTo(520, 930, 950, 990); g.quadraticCurveTo(1010, 1250, 930, 1520); g.quadraticCurveTo(540, 1590, 150, 1520); g.quadraticCurveTo(80, 1260, 130, 1010); g.closePath(); };
  laje(); g.fillStyle = '#b4a898'; g.fill(); g.save(); laje(); g.clip(); g.fillStyle = '#c8bcaa'; g.beginPath(); g.ellipse(470, 1150, 330, 150, -0.1, 0, 7); g.fill();
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,222,206' : '120,108,92'},.35)`; g.beginPath(); g.ellipse(150 + rnd(i * 7) * 800, 1000 + rnd(i * 13) * 520, 8 + rnd(i) * 18, 5 + rnd(i) * 8, 0, 0, 7); g.fill(); } g.restore();
  laje(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
  // sombras e itens já pousados; depois os que estão na mão; por último as mãos
  for (const it of E) if (it.xy && it.pousou) { g.fillStyle = 'rgba(40,30,30,.28)'; g.beginPath(); g.ellipse(it.P[0] + 10, it.P[1] + IT_H[it.nome] / 2 - 4, it.nome === 'sandálias' ? 120 : it.nome === 'sacola' ? 130 : 80, 20, 0, 0, 7); g.fill(); IT_DRAW[it.nome](g, ...it.xy); }
  for (const it of E) if (it.xy && !it.pousou) IT_DRAW[it.nome](g, ...it.xy);
  for (const it of E) if (it.mao) desenhaMao(g, it.mao[0], it.mao[1], it.sd, it.abre);
  INS.t.needsUpdate = true; }
// ═════════ [087] INSERT dos BICHOS: estrada de terra vista de perto; a serpente vai para a esquerda, o escorpião para a direita (nunca para o meio, onde a dupla passa) ═════════
let _bichosReg = null, _bichosAnt = null;
function desenhaCobra(g, x, y, t) { const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, px = x + u * 330, py = y + Math.sin(u * 9.5 - t * 7) * 34 * (0.35 + 0.65 * u); pts.push([px, py]); }
  const tr = (w, c) => { g.lineCap = 'round'; g.lineJoin = 'round'; for (let i = 1; i < pts.length; i++) { const u = i / 40; g.strokeStyle = c; g.lineWidth = w * (1 - 0.72 * u); g.beginPath(); g.moveTo(...pts[i - 1]); g.lineTo(...pts[i]); g.stroke(); } };
  tr(62, INK); tr(46, '#58a832'); tr(14, '#c8e070');
  for (let i = 3; i < 36; i += 5) { const [px, py] = pts[i]; g.fillStyle = '#2f7020'; g.beginPath(); g.ellipse(px, py - 6, 9 * (1 - i / 50), 6, 0, 0, 7); g.fill(); }
  g.beginPath(); g.ellipse(x - 26, y, 46, 32, 0, 0, 7); g.fillStyle = '#58a832'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  for (const dy of [-12]) { g.beginPath(); g.ellipse(x - 44, y + dy, 11, 12, 0, 0, 7); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 4; g.stroke(); g.beginPath(); g.ellipse(x - 47, y + dy, 5, 6, 0, 0, 7); g.fillStyle = INK; g.fill(); }
  g.beginPath(); g.arc(x - 52, y + 10, 10, 0.2, 1.4); g.lineWidth = 4; g.stroke(); }
function desenhaEscorpiao(g, x, y, t) { g.lineCap = 'round';   // de perfil, olhando para a DIREITA: pinças na frente, o rabo arqueado por cima das costas (sem veneno à mostra)
  for (let i = 0; i < 4; i++) { const lx = x - 40 + i * 30, w = Math.sin(t * 22 + i * 1.7) * 8; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(lx, y + 6); g.lineTo(lx - 14 + w, y + 40); g.lineTo(lx - 22 + w, y + 54); g.stroke(); g.strokeStyle = '#8a4a1c'; g.lineWidth = 6; g.stroke(); }
  for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(x - 60 + i * 34, y, 30, 22, 0, 0, 7); g.fillStyle = i % 2 ? '#b8682a' : '#a85a22'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
  g.beginPath(); g.ellipse(x + 62, y - 2, 26, 20, 0, 0, 7); g.fillStyle = '#b8682a'; g.fill(); g.lineWidth = 7; g.stroke();
  g.beginPath(); g.ellipse(x + 72, y - 12, 7, 7, 0, 0, 7); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 3; g.stroke(); g.beginPath(); g.ellipse(x + 74, y - 12, 3.5, 3.5, 0, 0, 7); g.fillStyle = INK; g.fill();
  for (const s of [-1, 1]) { const by = y + s * 14; g.strokeStyle = INK; g.lineWidth = 13; g.beginPath(); g.moveTo(x + 76, by); g.lineTo(x + 112, by + s * 10); g.stroke(); g.strokeStyle = '#a85a22'; g.lineWidth = 7; g.stroke();
    g.beginPath(); g.ellipse(x + 136, by + s * 12, 26, 15, s * 0.25, 0, 7); g.fillStyle = '#c8783a'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.moveTo(x + 150, by + s * 6); g.lineTo(x + 168, by + s * 14); g.lineWidth = 5; g.stroke(); }
  const seg = []; for (let i = 0; i < 7; i++) { const a = i / 6 * 2.7 + 0.05 * Math.sin(t * 4); seg.push([x - 92 - Math.sin(a) * 70, y - 8 - (1 - Math.cos(a)) * 78]); }
  for (const [i, [sx, sy]] of seg.entries()) { g.beginPath(); g.ellipse(sx, sy, 20 - i * 1.6, 17 - i * 1.4, 0, 0, 7); g.fillStyle = i % 2 ? '#b8682a' : '#a85a22'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
  const [ex, ey] = seg[6]; g.beginPath(); g.moveTo(ex + 6, ey - 4); g.quadraticCurveTo(ex + 30, ey - 2, ex + 30, ey + 16); g.quadraticCurveTo(ex + 18, ey + 8, ex + 8, ey + 10); g.closePath(); g.fillStyle = '#7a4418'; g.fill(); g.lineWidth = 5; g.stroke(); }
function insertBichos(t) { const g = INS.g; g.setTransform(1, 0, 0, 1, 0, 0);
  const gr = g.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#5e6e30'); gr.addColorStop(0.18, '#5e6e30'); gr.addColorStop(0.2, '#86684a'); gr.addColorStop(0.8, '#86684a'); gr.addColorStop(0.82, '#566a2c'); gr.addColorStop(1, '#566a2c'); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 300; i++) { const y = rnd(i * 13) * 1920, chao = y > 380 && y < 1570; g.fillStyle = chao ? `rgba(${rnd(i) > .5 ? '230,206,160' : '90,64,36'},${.2 + rnd(i * 3) * .2})` : `rgba(${rnd(i) > .5 ? '190,210,120' : '50,80,30'},${.3})`; g.beginPath(); g.ellipse(rnd(i * 7) * 1080, y, 6 + rnd(i) * 16, 4 + rnd(i + 1) * 7, rnd(i * 5) * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 60; i++) { const x = rnd(i * 3.3) * 1080, y = rnd(i * 5.1) < 0.5 ? 300 + rnd(i) * 80 : 1570 + rnd(i) * 300; g.strokeStyle = '#4a6a24'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y + 60); g.quadraticCurveTo(x + 6, y + 20, x + (rnd(i) - 0.5) * 30, y - 20); g.stroke(); }
  const kc = sm(clamp((t - 64.85) / 1.45)), ke = sm(clamp((t - 65.05) / 1.25));
  let xc = 470 - 300 * kc, xe = 580 + 210 * ke; if (TESTE === 'bichoVolta') { xc = 170 + 300 * kc; xe = 790 - 210 * ke; }
  desenhaCobra(g, xc, 720, t); desenhaEscorpiao(g, xe, 1250, t);
  _bichosReg = { cobra: xc, escorp: xe }; INS.t.needsUpdate = true; }
function insertPoe() { const d = 0.5, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360); INS.m.visible = true;
  INS.m.position.copy(cam.position).add(V3(0, 0, -d).applyQuaternion(cam.quaternion)); INS.m.quaternion.copy(cam.quaternion); INS.m.scale.set(hh * W / H * 1.01, hh * 1.01, 1); INS.m.updateMatrixWorld(); }

// ═════════ [087] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…) ═════════
let _pares = [], _lobosChave = false, _po = [], _raioPlano = false;
function auditoria087(res, vis) {
  // (D1 · "nem sandália") os discípulos andam DESCALÇOS em todo plano (continuidade de figurino: lição 015)
  for (const [k] of vis) if (DISC.includes(k) && !(_pose[k] || {}).desc) res.caixas.push(`${k} de SANDÁLIA (os discípulos vão descalços: "nem sandália")`);
  // (B3 · regras 3/183, revisão 2 do v88) a PALMA aberta (as pontas dos dedos, 64 px acima do punho) nunca entra na cabeça nem na BARBA do próprio personagem:
  //   com barba, a ponta fica ≥ 3% da altura do quadro abaixo da barba (v 448)
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.palmas || !po.arms) continue; const T0 = poseCartao(k, 300, 448), T1 = poseCartao(k, 300, 548), m3 = Math.abs(proj(T0.x, T0.y, T0.z)[1] - proj(T1.x, T1.y, T1.z)[1]) / 2, px3 = 0.03 / Math.max(1e-6, m3) * 100;   // quantos px do desenho valem 3% da altura
    for (const sd of [-1, 1]) { if (!(po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd'))) continue; const [u, v] = bracoPos(po.arms, sd).mao, vt = v - 64 * (po.palmasK ?? 1), lim = ELENCO[k].barba ? 448 + px3 : 430;
      if (Math.abs(u - 300) < 165 && vt < lim) { res.caixas.push(`PALMA de ${k} na cabeça/barba (ponta dos dedos em v ${vt.toFixed(0)} < ${lim.toFixed(0)})`); break; } } }
  // (J1 · regras 132/189, revisão v88) o CAJADO (de u 95, v mão−360 até o chão) nunca passa por um ROSTO de outra pessoa na tela (nem bochecha, nem olho)
  for (const [k, c] of vis) { const po = _pose[k]; if (!po || !po.cajado || !po.arms) continue; const hl = bracoPos(po.arms, -1).mao, A = poseCartao(k, hl[0], hl[1] - 360), Bq = poseCartao(k, hl[0], 965), a = proj(A.x, A.y, A.z), b = proj(Bq.x, Bq.y, Bq.z);
    for (const [o] of vis) { if (o === k) continue; const F = rostoCartao(o), E = poseCartao(o, 420, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qf[2] >= 1) continue;
      const P2 = v => [v[0] * W / 2, v[1] * H / 2], [ax, ay] = P2(a), [bx, by] = P2(b), [fx, fy] = P2(qf), r = Math.hypot((qe[0] - qf[0]) * W / 2, (qe[1] - qf[1]) * H / 2);
      const L2 = (bx - ax) ** 2 + (by - ay) ** 2, u = Math.max(0, Math.min(1, ((fx - ax) * (bx - ax) + (fy - ay) * (by - ay)) / Math.max(1e-6, L2))), d = Math.hypot(ax + u * (bx - ax) - fx, ay + u * (by - ay) - fy);
      if (d < r) { res.caixas.push(`CAJADO de ${k} passa pelo rosto de ${o} (${d.toFixed(0)} px < ${r.toFixed(0)})`); break; } } }
  // (P1 · lição 003 "dois a dois") a DUPLA: os dois à vista, as cabeças sem se sobrepor na tela e juntos (≤ 40% da largura entre os rostos)
  for (const [a, b] of _pares) { if (!cards[a].m.visible || !cards[b].m.visible) { res.caixas.push(`DUPLA ${a}+${b} com um só à vista`); continue; }
    const Fa = rostoCartao(a), Fb = rostoCartao(b), qa = proj(Fa.x, Fa.y, Fa.z), qb = proj(Fb.x, Fb.y, Fb.z), d = Math.hypot((qa[0] - qb[0]) * W / 2, (qa[1] - qb[1]) * H / 2);
    const E = poseCartao(a, 450, 292), qe = proj(E.x, E.y, E.z), r = Math.hypot((qe[0] - qa[0]) * W / 2, (qe[1] - qa[1]) * H / 2);
    if (d < 1.6 * r) res.caixas.push(`DUPLA ${a}+${b}: cabeças sobrepostas na tela (${d.toFixed(0)} px < ${(1.6 * r).toFixed(0)})`);
    if (d / W > 0.4) res.caixas.push(`DUPLA ${a}+${b} separada (${(d / W * 100).toFixed(0)}% da largura > 40%)`); }
  // (L1 · regras 185/186, "cordeiros entre lobos" sem violência) cada lobo a ≥ 1,4 m do cordeiro; nenhum lobo cobre o cordeiro na tela; o cordeiro de PERFIL ou 3/4 (|cos| ≤ 0,85)
  if (_lobosChave && CORDEIRO.G.visible) { const C = CORDEIRO.G.position, cc = caixaTela([CORDEIRO.G]);
    for (const L of LOBOS) { if (!L.G.visible) continue; const d = Math.hypot(L.G.position.x - C.x, L.G.position.z - C.z); if (d < 1.4) res.caixas.push(`LOBO a ${d.toFixed(2)} m do cordeiro (< 1,4: parece ataque)`);
      const lc = caixaTela([L.G]); if (cc && lc && cam.position.distanceTo(L.G.position) < cam.position.distanceTo(C) && lc.x0 < cc.x1 && cc.x0 < lc.x1 && lc.y0 < cc.y1 && cc.y0 < lc.y1) res.caixas.push('LOBO cobre o cordeiro na tela'); }
    const fw = V3(1, 0, 0).applyQuaternion(CORDEIRO.G.quaternion), v = cam.position.clone().sub(C).setY(0).normalize(), c = Math.abs(fw.dot(v)); if (c > 0.85) res.caixas.push(`CORDEIRO de frente ou de costas (|cos| ${c.toFixed(2)} > 0,85: perde a silhueta)`); }
  // (B2 · "nada ia ferir") no INSERT dos bichos, a serpente e o escorpião SE AFASTAM do meio da estrada (a distância ao meio nunca diminui entre quadros) e terminam fora do meio
  if (_insert && _bichosReg) { const a = _bichosAnt, dc = Math.abs(_bichosReg.cobra - 540), de = Math.abs(_bichosReg.escorp - 540);
    if (!(a && Math.abs(_t - a.t) <= 0.001)) { const err = []; if (a && a.cena === _cena && _t - a.t < 0.04 && (dc < a.dc - 0.5 || de < a.de - 0.5)) err.push('BICHO volta para o MEIO da estrada (onde a dupla passa)'); _bichosAnt = { t: _t, cena: _cena, dc, de, err }; res.caixas.push(...err); } else res.caixas.push(...a.err); }
  // (S1 · "sacudir o pó" como gesto suave) a poeira só perto do chão (≤ 0,6 m, abaixo do joelho) e nunca no rosto de ninguém
  for (const P of _po) if (P.y > 0.6) { res.caixas.push(`PÓ a ${P.y.toFixed(2)} m do chão (> 0,6: o gesto vira briga)`); break; }
  // (R1 · Deus/"satanás" sem figura) no plano do RELÂMPAGO: nenhum cartão à vista e a ponta de cima FORA do quadro (vem do céu)
  if (_raioPlano && RAIO.G.visible) { if (vis.length) res.caixas.push(`RELÂMPAGO com gente no quadro (${vis.map(([k]) => k).join(', ')})`);
    const T = RAIO.G.localToWorld(RAIO.pts[0].clone()), q = proj(T.x, T.y, T.z); if (q[2] < 1 && q[1] < 1) res.caixas.push('RELÂMPAGO começa DENTRO do quadro (tem de vir de fora, do céu)'); }
  // (E1 · regras 116/139) ESTRELAS (o nome no céu, sem letras) a ≥ 3% da altura acima do topo de qualquer cabeça na tela
  for (const m of _estrelas) { const q = proj(m.position.x, m.position.y, m.position.z); if (q[2] >= 1) continue;
    for (const [k] of vis) { const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]);
      if (Math.abs(q[0] - qf[0]) < r + 0.06 && q[1] - qt[1] < 0.06 && q[1] > qf[1] - 0.1) { res.caixas.push(`ESTRELA encostada na cabeça de ${k} (vira coroa)`); break; } } }
  // (I1 · regras 177/32) INSERT: cada item POUSA dentro da sua palavra (início − 0,3 … fim) e a mão encosta nele (≤ 2,5% da largura) em todo quadro até o pouso; itens pousados sem se sobrepor
  if (_insert && _insReg.length) { for (const it of _insReg) { if (it.tP < it.pal[0] - 0.3 || it.tP > it.pal[1]) res.caixas.push(`INSERT: ${it.nome} pousa fora da palavra (${it.tP.toFixed(2)} ∉ ${it.pal[0]}–${it.pal[1]})`);
      if (it.xy && !it.pousou) { if (!it.mao) res.caixas.push(`INSERT: ${it.nome} sem mão`); else { const top = [it.xy[0], it.xy[1] - IT_H[it.nome] / 2 + 8], d = Math.hypot(top[0] - it.mao[0], top[1] - it.mao[1]) / 1080; if (d > 0.025) res.caixas.push(`INSERT: a mão longe de ${it.nome} (${(d * 100).toFixed(1)}% da largura)`); } } }
    const ps = _insReg.filter(i => i.pousou); for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) { const a = ps[i], b = ps[j];
      if (Math.abs(a.P[0] - b.P[0]) < 0.42 * (IT_W[a.nome] + IT_W[b.nome]) && Math.abs(a.P[1] - b.P[1]) < 0.42 * (IT_H[a.nome] + IT_H[b.nome])) res.caixas.push(`INSERT: ${a.nome} e ${b.nome} sobrepostos`); } }
}
const IT_W = { bolsa: 160, sacola: 280, 'sandálias': 230 };

function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0;
  ORBES.forEach(m => m.visible = false); _oi = 0; ORB_LEAD.visible = false;
  GOTAS.forEach(m => m.visible = false); _go = 0; _gotasReg = [];
  LUA.visible = false; MOLDURA.visible = false; CANGA.visible = false;
  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA, PAOZ]) A.m.visible = false; MIGALHAS.forEach(m => m.visible = false);
  CORDEIRO.G.visible = false; LOBOS.forEach(L => L.G.visible = false); RAIO.G.visible = false; INS.m.visible = false; ESTRELAS.forEach(m => m.visible = false);
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  NUVENS.forEach(n => n.visible = true); CENARIO.forEach(c => c.g.visible = true); CANGA.visible = false; _juntas = {}; _chegadas = []; _perdao = null; _fora = true; _inteiros = []; _lava = null; _jatoMaos = null;
  CILS.forEach(C => C.set(0)); CILS.forEach(C => { if (C.poca) C.poca.visible = false; });
  _pega = null; _faces = []; _dirKey = null; _falam = []; _naoOk = null; _serio = false;
  _insert = false; _ombro = null; _segura = []; _canga = null; _cangaChave = false; _briga = null; _paoChave = false; CANGA_CEN.fixo = false; _colunaAberta = true;
  _aberto = false; _grupo = null; _conta = []; _devora = null; _olhar = null; _precisaMoldura = false; _origemDar = null;
  _aguas = []; _rioCorre = null; _consolo = null;
  _pares = []; _lobosChave = false; _po = []; _raioPlano = false; _estrelas = []; _insReg = []; _bichosReg = null;
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); };
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p }, L, y);
  const fC = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');
  const fA = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');
  // o grupo do MONTE (lugares fixos; posFn para quem anda; quem ficaria fatiado sai do plano inteiro)
  const monte = (p = {}, base = {}, posFn = null, ks = DISC, manter = false, LL = LDM) => grupo(Object.fromEntries(ks.map(k => [k, LL[k]])), { luz: L, base: { e: 'serenoN', look: -0.3, ...base }, p, posFn, manter });
  const praca = (p = {}, base = {}, ks = Object.keys(LPZ)) => grupo(Object.fromEntries(ks.map(k => [k, LPZ[k]])), { luz: L, base: { e: 'serenoN', look: 0, ...base }, p });
  // a mão (lado sd) de quem toca no OMBRO do outro (de 085): o braço quase esticado gira como um pêndulo do braço solto até o ombro (regras 4/82/132/154)
  const maoOmbro = (quem, outro, sd, k, lean, pat = 0) => { const P = poseCartao(outro, ...OMBRO_DES[sd > 0 ? 0 : 1]).add(V3(0, TESTE === 'ombro10' ? -0.26 * (ESC[outro] || 1) : 0, 0)), [u, v] = noDesenho(quem, P, 0, lean), alvo = { ...SOLTO_O, ...ikBaixo(sd, u, v + pat) };
    const D = angMix(SOLTO_O, alvo, k);   /* o braço quase ESTICADO gira como um pêndulo do braço solto até o ombro do outro: o cotovelo fica na linha (nunca 'mão na cintura' nem cotovelo acima do ombro: regras 4/82/132) */ if (k >= 1) { _ombro = { quem, sd, P, outro }; _consolo = { quem, outro }; } return sd > 0 ? { armR: D.armR, bendR: D.bendR } : { armL: D.armL, bendL: D.bendL }; };
  const dupla = (x, z, p1 = {}, p2 = {}) => { const Q = parPos(x, z); P_('d2', ...Q.d2, cajado({ look: 0.2, ...p2 })); P_('d1', ...Q.d1, { look: 0.2, ...p1 }); _pares.push(['d1', 'd2']); return Q; };

  if (t < 1.50) {
    // ——— 01 · "tipo assim: Jesus": o MONTE; Jesus à esquerda e os discípulos em duplas diante dele (≥ 8: "setenta e dois" é muita gente) ———
    _cena = '01 monte'; _foco = ['jesus']; _alt = 0;
    amb('monteAlto');
    const al = [0.8, 1.0, 0.25];
    camMove(t, 0, 1.5, pos(al, 0, 16.4, 2.6), pos(al, 0, 16.0, 2.55), al, al, 40);
    _grupo = { nome: 'discípulos', ks: DISC, n: 8, cabecas: true };
    P_('jesus', ...JM, { look: 0.3 });
    monte({ d2: cajado() }, { look: -0.4 }, null, DISC, false, LW);
  } else if (t < 2.75) {
    // ——— 02 · "olhou e escolheu": Jesus VIRA a cabeça e os olhos para os discípulos (regra 131) e estende a mão, palma PARA CIMA, para eles (regras 58/75) ———
    _cena = '02 olhou'; _foco = ['jesus']; _alt = 0.30;
    amb('monte');
    const al = [-0.5, 1.15, 0.7];
    camMove(t, 1.5, 2.75, pos(al, -3, 10.5, 0.2), pos(al, -2, 10.2, 0.2), al, al, 30);
    const kl = ease(t, 1.55, 1.9);
    _olhar = { k: 'jesus', a: 1.5, b: 1.95, lado: 1 };
    P_('jesus', ...JM, { look: 0.65 * kl, cabeca: 6 * kl, ...vai(FALA_J, ease(t, 1.95, 2.35)) });
    monte({ d2: cajado() }, { look: -0.45 }, null, ['d1', 'd2', 'd5']);
  } else if (t < 3.90) {
    // ——— 03 · "mais setenta e dois": o grupo todo (≥ 8 inteiros, nenhum rosto coberto) ———
    _cena = '03 setenta'; _foco = ['jesus']; _alt = 0;
    amb('monteAlto');
    const al = [0.8, 1.0, 0.25];
    camMove(t, 2.75, 3.9, pos(al, 0, 16.6, 2.7), pos(al, 0, 16.3, 2.65), al, al, 40);
    _grupo = { nome: 'setenta e dois', ks: DISC, n: 8, cabecas: true };
    P_('jesus', ...JM, { look: 0.6, cabeca: 6 });
    monte({ d2: cajado() }, { look: -0.45, e: 'alegre' }, null, DISC, false, LW);
  } else if (t < 4.80) {
    // ——— 04 · "e mandou geral": plano médio (regra 7: Jesus ≥ 25%); Jesus estende a palma para a estrada e fala; d1, d2 e d5 ouvem ———
    _cena = '04 manda'; _foco = ['jesus']; _alt = 0.25;
    amb('monte');
    const al = [-0.5, 1.15, 0.7];
    camMove(t, 3.9, 4.8, pos(al, 6, 10.4, 0.25), pos(al, 5, 10.1, 0.25), al, al, 30);
    _grupo = { nome: 'geral', ks: ['d1', 'd2', 'd5'], n: 2 };
    P_('jesus', ...JM, { e: fC(4.0, 4.75), look: 0.6, cabeca: 6, ...vai(FALA_J, ease(t, 3.95, 4.3)) }); if (t > 4.0) _falam.push('jesus');
    monte({ d2: cajado() }, { look: -0.45 }, null, ['d1', 'd2', 'd5']);
  } else if (t < 6.30) {
    // ——— 05 · "ir de dois em dois na frente": câmera FIXA; a DUPLA d1+d2 (o cajado) parte para a direita (regras 38/51/104) ———
    _cena = '05 duplas'; _foco = ['d1', 'd2']; _alt = 0.25; _dirKey = 'ida';
    amb('monte');
    const al = [0.05, 0.95, 0.4];
    camAt(pos(al, 0, 9.0, 0.6), al, 40);
    const kx = clamp((t - 4.8) / 1.5), xa = -0.45 + 1.27 * kx;
    const Q = parPos(xa, 0.8);
    P_('d2', ...Q.d2, cajado({ look: 0.3, ...passo(t, 6.4, 0.9) })); P_('d1', ...Q.d1, { look: 0.3, ...passo(t, 6.4) }); _pares.push(['d1', 'd2']);
    const P = cards.d1.m.position; _partida = { d1: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 9.24) {
    // ——— 06 · "preparando as cidades por onde ele ainda ia passar": a ESTRADA; câmera fixa; a dupla anda para a direita, para a cidade murada lá na frente ———
    _cena = '06 estrada'; _foco = ['d1', 'd2']; _alt = 0.25; _dirKey = 'ida';
    amb('monte');
    const al = [EX + 0.2, 0.95, -0.25];
    camAt(pos(al, 0, 8.8, 0.65), al, 36);
    const kx = clamp((t - 6.3) / 2.55), x = EX - 0.12 + 1.32 * kx, anda = kx < 1;
    dupla(x, 0, { e: 'alegre', look: 0.4, ...(anda ? passo(t, 5.6) : {}) }, { look: 0.4, ...(anda ? passo(t, 5.6, 0.9) : {}) });
    const P = cards.d1.m.position; _partida = { d1: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 10.40) {
    // ——— 07 · "ele soltou:": Jesus de perto, falando, a palma para cima ———
    _cena = '07 soltou'; _foco = ['jesus']; _alt = 0.40;
    amb('monte');
    const al = [JM[0], 1.3, JM[1]];
    camMove(t, 9.24, 10.4, pos(al, -8, 3.55, 0.05), pos(al, -7, 3.4, 0.05), al, al, 34);
    P_('jesus', ...JM, { e: fC(9.5, 10.3), look: 0.3, ...vai(FALA_J, ease(t, 9.45, 9.85)) }); _falam.push('jesus');
  } else if (t < 13.44) {
    // ——— 08 · "a colheita é enorme e quase não tem gente pra trabalhar": o CAMPO de trigo maduro até o horizonte (a câmera sobe: "enorme"); UM só trabalhador ceifa ———
    _cena = '08 colheita'; _foco = []; _alt = 0;
    amb('trigo');
    const al = [CX - 0.4, 0.5, -4.5];
    camMove(t, 10.4, 13.44, pos(al, 0, 8.0, 2.6), pos(al, 0, 11.5, 5.2), al, al, 40);
    const s = Math.sin(t * 3.4);
    P_('w1', CX - 0.4, -3.6, { e: t < 11.9 ? 'serenoN' : 'tired', look: 0.2, lean: 6 + 4 * s, ...SOLTO_O, ...ikBaixo(1, 470 + 35 * s, 555 + 22 * s), foice: 2.1 + 0.5 * s });
  } else if (t < 14.40) {
    // ——— 09 · "então pede": d1 de mãos postas, o rosto erguido (pedir); d2 ao lado, a cabeça baixa, o cajado na mão ———
    _cena = '09 pede'; _foco = ['d1', 'd2']; _alt = 0.30; _ora = true;
    amb('monte');
    const al = [0.1, 1.15, 0.6];
    camMove(t, 13.44, 14.4, pos(al, 6, 6.2, 0.12), pos(al, 5, 6.0, 0.12), al, al, 34);
    P_('d2', ...LDM.d2, cajado({ e: 'serenoN', queixo: 0.35 }));
    P_('d1', ...LDM.d1, { e: 'serenoN', ergue: 0.5 * ease(t, 13.5, 13.9), ...ORA });
    _pares.push(['d1', 'd2']);
  } else if (t < 15.50) {
    // ——— 10 · "por mais trabalhadores…": câmera fixa no campo; DOIS trabalhadores novos chegam andando da esquerda, a foice na mão ———
    _cena = '10 mais'; _foco = []; _alt = 0; _dirKey = 'chega';
    amb('trigo');
    const al = [CX - 0.3, 0.85, -3.0];
    camAt(pos(al, 0, 9.4, 1.5), al, 38);
    const s = Math.sin(t * 3.4), kx = clamp((t - 14.4) / 1.1);
    P_('w3', CX - 0.75 + 1.45 * kx, -5.0, { e: 'alegre', look: 0.4, ...passo(t, 8.0, 1.3), ...SOLTO_O, ...ikBaixo(1, 470, 560), foice: 0.5 });
    P_('w2', CX - 1.85 + 1.45 * kx, -4.0, { e: 'alegre', look: 0.4, ...passo(t, 8.0), ...SOLTO_O, ...ikBaixo(1, 470, 560), foice: 0.5 });
    const P = cards.w2.m.position; _partida = { w2: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 17.40) {
    // ——— 11 · "e vai, mas vai sabendo:": Jesus, d1 e d2; Jesus estende a palma para eles e fala sério e calmo; d1 assente ———
    _cena = '11 vai'; _foco = ['jesus', 'd1', 'd2']; _alt = 0.30;
    amb('monte');
    const al = [-0.55, 1.15, 0.7];
    camMove(t, 15.5, 17.4, pos(al, 4, 10.0, 0.2), pos(al, 3, 9.8, 0.2), al, al, 30);
    P_('jesus', ...JM, { e: fC(15.56, 17.3), look: 0.5, cabeca: 4, ...vai(FALA_J, ease(t, 15.6, 16.0)) }); _falam.push('jesus');
    P_('d2', ...LDM.d2, cajado({ look: -0.5 }));
    P_('d1', ...LDM.d1, { look: -0.5, cabeca: -3, aceno: 9 * Math.max(0, Math.sin((t - 16.6) * 5)) * (t > 16.6 && t < 17.25 ? 1 : 0) });
    _pares.push(['d1', 'd2']);
  } else if (t < 19.84) {
    // ——— 12 · "é tipo cordeiro no meio de lobo": a METÁFORA na moldura dourada (regra 59): o cordeiro calmo, pastando, de perfil; três lobos PARADOS a distância
    //      (nenhum avança, nenhum cobre o cordeiro: regras 185/186) ———
    _cena = '12 cordeiro'; _foco = []; _alt = 0; _lobosChave = true;
    amb('lembraP');
    const al = [PX, 0.6, -2.6];
    camMove(t, 17.4, 19.84, pos(al, 0, 7.7, 2.0), pos(al, 0, 7.55, 1.98), al, al, 42);
    bicho(CORDEIRO, PX, -0.6, 0, t, { cab: 0.55 * (1 - ease(t, 18.6, 19.0)), s: 0.95 });
    lobo(LOBOS[0], PX - 1.02, -4.0, -0.9, t, { vira: 0.25 }); lobo(LOBOS[1], PX + 1.02, -4.3, Math.PI + 0.9, t, { vira: -0.25 }); lobo(LOBOS[2], PX + 0.15, -6.6, -1.15, t, {});
    _inteiros = [['cordeiro', [CORDEIRO.G]], ['lobo', [LOBOS[0].G]], ['lobo', [LOBOS[1].G]], ['lobo', [LOBOS[2].G]]];
    MOLDURA.visible = true;
  } else if (t < 20.80) {
    // ——— 13 · "e ainda mandou não levar": Jesus de perto, a palma à frente do peito ("não": regra 3) ———
    _cena = '13 nao'; _foco = ['jesus']; _alt = 0.40;
    amb('monte');
    const al = [JM[0], 1.3, JM[1]];
    camMove(t, 19.84, 20.8, pos(al, 8, 3.3, 0.05), pos(al, 7, 3.15, 0.05), al, al, 34);
    P_('jesus', ...JM, { e: fC(19.9, 20.75), look: 0.2, ...naoP(ease(t, 19.95, 20.35)) }); _naoOk = 'jesus'; _falam.push('jesus');
  } else if (t < 23.40) {
    // ——— 14 · "bolsa, nem sacola, nem sandália": INSERT desenhado: a mão de d1 deixa na pedra a BOLSA, a mão direita a SACOLA e de novo a esquerda as SANDÁLIAS ———
    _cena = '14 insert'; _foco = []; _alt = 0; _insert = true; _fora = false;
    amb('monte');
    camAt([MX, 1.6, 30], [MX, 1.6, 20], 40);
    insertItens(t); insertPoe();
  } else if (t < 25.92) {
    // ——— 15 · "e nem perder tempo cumprimentando no caminho": a estrada; um homem acena da beira; a dupla responde com um aceno de cabeça e SEGUE andando ———
    _cena = '15 caminho'; _foco = ['d1', 'd2']; _alt = 0.25; _dirKey = 'ida';
    amb('monte');
    const al = [EX + 0.1, 0.95, -0.6];
    camAt(pos(al, 0, 9.8, 0.65), al, 36);
    const kw = clamp((t - 23.4) / 2.2), kc = ease(t, 24.25, 24.6), x = EX - 0.3 + 1.2 * kw, anda = kw < 1;
    P_('saud', EX + 1.7, -2.3, { e: 'alegre', look: -0.6, cabeca: -3, ...(t > 23.9 && t < 24.95 ? umBraco(SOLTO_O, ACENA(t), -1) : SOLTO_O) });
    dupla(x, 0, { look: 0.5 * (1 - kc) + 0.6 * kc, aceno: 10 * Math.max(0, Math.sin((t - 24.4) * 4)) * (t > 24.4 && t < 25.2 ? 1 : 0), ...(anda ? passo(t, 5.6) : {}) }, { look: 0.5, ...(anda ? passo(t, 5.6, 0.9) : {}) });
    const P = cards.d1.m.position; _partida = { d1: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 28.00) {
    // ——— 16 · "aí vinha a parte mais doida:": a ALDEIA; câmera fixa; a dupla entra andando na pracinha e vai até a porta da casa simples ———
    _cena = '16 aldeia'; _foco = ['d1', 'd2']; _alt = 0.25; _dirKey = 'chega';
    amb('aldeia');
    const al = [AX - 0.6, 1.05, -0.6];
    camAt(pos(al, 0, 9.0, 1.2), al, 38);
    const x = AX - 1.08 + 1.2 * clamp((t - 25.92) / 1.9);
    dupla(x, -0.6, { look: 0.3, ...(t < 27.82 ? passo(t, 5.6) : {}) }, { look: 0.3, ...(t < 27.82 ? passo(t, 5.6, 0.9) : {}) });
    const P = cards.d1.m.position; _partida = { d1: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 30.50) {
    // ——— 17 · "entrava numa casa e a primeira coisa era": o ANFITRIÃO sai do vão da porta e vem receber a dupla ———
    _cena = '17 porta'; _foco = ['dono', 'd1', 'd2']; _alt = 0.25;
    amb('aldeia');
    const al = [AX - 0.45, 1.15, -1.5];
    camMove(t, 28.0, 30.5, pos(al, -8, 9.0, 0.3), pos(al, -6, 8.7, 0.3), al, al, 34);
    const kz = clamp((t - 28.0) / 0.9), zd = lerp(-2.75, LDO.dono[1], kz);
    P_('dono', LDO.dono[0], zd, { e: t < 28.9 ? 'serenoN' : 'alegre', look: 0.4, ...(kz < 1 ? passo(t, 5.0) : {}) });
    dupla(AX + 0.3, -0.6, { look: -0.5, cabeca: -3 }, { look: -0.5 });   // [087 revisão] d2 (e a ponta do cajado) a ≥ 0,3 m do anfitrião
  } else if (t < 32.10) {
    // ——— 18 · "'paz pra essa casa'": d1 de perto, a palma para cima para o anfitrião e a casa; fala com alegria; o anfitrião sorri ———
    _cena = '18 paz'; _foco = ['d1', 'dono']; _alt = 0.30; _falam = ['d1'];
    amb('aldeia');
    const al = [AX - 0.78, 1.3, -1.4];
    camMove(t, 30.5, 32.1, pos(al, 12, 7.3, 0.12), pos(al, 10, 7.0, 0.12), al, al, 34);
    P_('dono', ...LDO.dono, { e: 'alegre', look: 0.4, cabeca: 3 });
    P_('d1', AX - 0.1, -0.6, { e: fA(30.56, 32.0), look: -0.5, cabeca: -3, ...vai(TU_EB, ease(t, 30.6, 31.0)) });
  } else if (t < 33.60) {
    // ——— 19 · "se a paz encaixasse ali,": o anfitrião e a esposa sorriem e abrem o braço de fora (palma para cima): "entrem" ———
    _cena = '19 acolhe'; _foco = ['dono', 'dona']; _alt = 0.30;
    amb('aldeia');
    const al = [AX - 1.85, 1.4, -2.3];
    camMove(t, 32.1, 33.6, pos(al, -6, 5.9, 0.1), pos(al, -5, 5.65, 0.1), al, al, 34);
    { const A = abre(ease(t, 32.5, 32.9)); P_('dona', ...LDO.dona, { e: 'alegre', look: 0.4, armL: A.armL, bendL: A.bendL, ...(A.concha ? { concha: 'e' } : {}) }); }   // só o braço de FORA se abre (as mãos dos dois nunca se encontram: regra 121)
    { const A = abre(ease(t, 32.3, 32.7)); P_('dono', ...LDO.dono, { e: 'alegre', look: 0.4, armR: A.armR, bendR: A.bendR, ...(A.concha ? { concha: 'd' } : {}) }); }
  } else if (t < 35.40) {
    // ——— 20 · "ficava, comia o que dessem,": o anfitrião DÁ o pãozinho (ele viaja de mão em mão: regras 32/46/47) e d1 o leva à boca ———
    _cena = '20 come'; _foco = ['dono', 'd1']; _alt = 0.30;
    amb('aldeia');
    const D1 = [AX - 0.55, -1.0], al = [AX - 1.0, 1.25, -1.6];
    camAt(pos(al, 2, 6.0, 0.1), al, 34);
    poe('dono', ...LDO.dono); poe('d1', ...D1);
    _pose.dono = {}; _pose.d1 = {};
    // o caminho do pão: na mão direita do anfitrião (estendida) → encontro no meio em 34,3 → mão esquerda de d1 → boca (35,0)
    const kd = ease(t, 33.75, 34.3), kb = ease(t, 34.55, 35.0);
    const Pm = frente(poseCartao('dono', 440, 560), 0.12), Pe = frente(poseCartao('d1', 270, 560), 0.12), Meio = Pm.clone().lerp(Pe, 0.5);
    const Pd = Pm.clone().lerp(Meio, kd), Pb = frente(poseCartao('d1', 292, 372), 0.16);
    const naD1 = t >= 34.3, Pp = naD1 ? Meio.clone().lerp(Pb, kb) : Pd;
    poeAdereco(PAOZ, Pp, L);
    const pega = Pp.clone().add(V3(0, -0.03, 0));
    const mD = W0 => { const [u, v] = uvVis('dono', W0); return ikRamo(1, u, v, -1); };
    P_('dono', ...LDO.dono, { e: 'alegre', look: 0.5, cabeca: 3, ...(naD1 ? reta({ ...SOLTO_O, ...mD(Meio) }, SOLTO_O, ease(t, 34.32, 34.55)) : { ...SOLTO_O, ...mD(pega) }), segura: !naD1 });
    const recebe = !naD1 ? reta(SOLTO_O, { ...SOLTO_O, ...maoNoB('d1', -1, Meio.clone().add(V3(0, -0.03, 0))), concha: 'e' }, ease(t, 33.65, 33.95)) : null;
    P_('d1', ...D1, { e: naD1 ? 'alegre' : 'serenoN', look: -0.5, cabeca: -3, ...(naD1 ? { ...SOLTO_O, ...maoNoB('d1', -1, pega), ...(kb > 0.5 ? { bracoFrente: 'e' } : {}) } : recebe), segura: naD1 });
    segura('pão', naD1 ? 'd1' : 'dono', naD1 ? -1 : 1, pega, '#d89a4a');
    if (t < 34.55) _dar = { nome: 'pão', obj: PAOZ.m, destino: Meio, palavra: 34.3, desde: 33.75, dono: naD1 ? 'd1' : 'dono', recebe: 'd1', alt: () => altObj([PAOZ.m]) };
  } else if (t < 38.72) {
    // ——— 21 · "sem ficar trocando de casa como quem tá caçando conforto": o vizinho RICO, diante da casa de toldo e flores, chama a dupla (a palma acenando para si);
    //      d1 sorri, balança a cabeça e mostra a palma à frente do peito ("não, obrigado": regra 3) e FICA ———
    _cena = '21 fica'; _foco = ['d1', 'vizinho']; _alt = 0.25;
    amb('aldeia');
    const al = [AX + 0.38, 1.0, -1.5];
    camAt(pos(al, 0, 9.2, 0.5), al, 38);
    P_('vizinho', AX + 1.65, -2.1, { e: 'alegre', look: -0.6, cabeca: -3, ...(t > 35.8 ? CHAMA(t) : SOLTO_O) });
    const kn = ease(t, 36.95, 37.35), nega = t > 37.0 && t < 37.9 ? 26 * Math.sin((t - 37.0) * 14) * Math.sin(Math.PI * (t - 37.0) / 0.9) : 0;
    P_('d2', AX - 0.85, -1.05, cajado({ look: 0.3 }));
    P_('d1', AX - 0.02, -0.6, { e: t < 36.4 ? 'serenoN' : 'alegre', look: t < 36.2 ? 0.2 : 0.6, nega, aceno: 6 * kn });   // [087 revisão] "não, obrigado": a cabeça balança, as mãos ficam baixas
    _pares.push(['d1', 'd2']);
  } else if (t < 40.20) {
    // ——— 22 · "quando a cidade recebia bem,": a pracinha; o povo sorri para a dupla, acena com a cabeça e dá "oi"; o casal à porta também (≥ 5 pessoas inteiras) ———
    _cena = '22 recebe'; _foco = []; _alt = 0;
    amb('aldeia');
    const al = [AX + 0.25, 1.0, -1.0];
    camMove(t, 38.72, 40.2, pos(al, 0, 12.8, 1.5), pos(al, 0, 12.4, 1.45), al, al, 40);
    _grupo = { nome: 'cidade', ks: ['a1', 'a2', 'a3', 'dono', 'dona'], n: 5 };
    // um ÚNICO grupo (a escolha de quem fica no plano é feita uma vez por plano: regra 26): o povo abre o braço direito (as mãos nunca se encontram: regra 121), o casal à porta sorri
    const nod = (a, k) => 10 * Math.max(0, Math.sin((t - a) * 5)) * (t > a && t < a + 0.65 ? 1 : 0);
    grupo({ a1: LPZ.a1, a2: LPZ.a2, a3: [AX + 2.45, -1.95], dono: LDO.dono, dona: [AX - 2.0, -2.5] }, { luz: L, base: { e: 'alegre', look: -0.3 }, p: { a1: { e: t < 39.3 ? 'serenoN' : 'alegre', aceno: nod(39.45) }, a2: { e: t < 39.25 ? 'serenoN' : 'alegre', ...(t > 39.4 ? umBraco(SOLTO_O, ACENA(t), -1) : {}) }, a3: { e: t < 39.35 ? 'serenoN' : 'alegre', aceno: nod(39.6) }, dono: { aceno: nod(39.5) }, dona: {} } });   // o povo sorri, acena com a cabeça e um dá "oi" com a mão
    dupla(AX + 0.2, 0.6, { look: 0.2 }, { look: 0.1 });
  } else if (t < 41.60) {
    // ——— 23 · "eles cuidavam dos doentes": d2 põe a mão no OMBRO do velho doente (curvado, cansado); ele ENDIREITA, ergue o rosto e sorri ———
    _cena = '23 doente'; _foco = ['d2', 'velho']; _alt = 0.30; _toques = [['d2', 'velho']];
    amb('aldeia');
    const V = LPZ.velho, D2 = [V[0] - 0.72, V[1] + 0.12];
    const al = [V[0] - 0.36, 1.4, V[1]];
    camMove(t, 40.2, 41.6, pos(al, -4, 6.4, -0.15), pos(al, -5, 6.2, -0.15), al, al, 34);   // [087 revisão 2] câmera do outro lado: a quina entre as casas sai de cima da cabeça de d2 (regra 109)
    const k = ease(t, 40.85, 41.35);
    P_('velho', ...V, { e: t < 41.0 ? 'tired' : t < 41.3 ? 'serenoN' : 'alegre', look: -0.4, lean: 9 * (1 - k), aceno: 18 * (1 - k), queixo: 0.3 * (1 - k), ergue: 0.3 * k, suorTesta: 0.8 * (1 - k) });
    poe('d2', ...D2); _pose.d2 = { lean: 0 };
    P_('d2', ...D2, cajado({ e: 'ternura', look: 0.3, cabeca: 4, ...maoOmbro('d2', 'velho', 1, ease(t, 40.3, 40.6), 0) }));
  } else if (t < 45.40) {
    // ——— 24 · "e falavam 'o reino de Deus tá chegando perto de vocês'": d1 fala ao povo, a palma para cima; os dois ouvem, se inclinam e sorriem ———
    _cena = '24 reino'; _foco = ['d1', 'a3', 'a4']; _alt = 0.25; _falam = ['d1'];
    amb('aldeia');
    const D1 = [AX + 0.45, -0.75];
    const al = [AX + 1.45, 1.1, -1.4];
    camMove(t, 41.6, 45.4, pos(al, -5, 9.4, 0.3), pos(al, -3, 9.0, 0.3), al, al, 34);
    const ki = ease(t, 43.4, 44.0);
    P_('a4', ...LPZ.a4, { e: t < 43.0 ? 'serenoN' : 'alegre', look: -0.5, lean: -3 * ki, ergue: 0.2 * ki });
    P_('a3', AX + 2.3, -1.75, { e: t < 42.8 ? 'serenoN' : 'alegre', look: -0.5, lean: -3 * ki });
    P_('d1', ...D1, { e: fA(41.68, 45.3), look: 0.5, cabeca: 3, ...vai(FALA_J, ease(t, 41.8, 42.2)) });
  } else if (t < 46.80) {
    // ——— 25 · "quando não recebia,": a CIDADE murada; três de braços cruzados (regra 90: sem sorriso) balançam a cabeça ———
    _cena = '25 nao recebe'; _foco = ['r1', 'r2', 'r3']; _alt = 0.25;
    amb('fria');
    const al = [BX - 0.45, 1.6, -4.9];
    camMove(t, 45.4, 46.8, pos(al, 0, 8.4, 0.0), pos(al, 0, 8.15, 0.0), al, al, 36);
    const ng = s => t > 45.9 && t < 46.7 ? 12 * Math.sin((t - 45.9) * 12 + s) : 0;
    P_('r1', ...LRJ.r1, { e: 'serenoN', cruza: true, nega: ng(0), look: 0.2 });
    P_('r2', ...LRJ.r2, { e: 'serenoN', cruza: true, nega: ng(1), look: 0 });
    P_('r3', ...LRJ.r3, { e: 'serenoN', cruza: true, nega: ng(2), look: -0.2 });
  } else if (t < 48.85) {
    // ——— 26 · "eles sacudiam até o pó do pé na rua": a dupla na estrada diante da cidade; cada um sacode um pé de leve e o PÓ cai no chão (gesto suave, sem raiva) ———
    _cena = '26 po'; _foco = ['d1', 'd2']; _alt = 0.30;
    amb('fria');
    const al = [BX + 0.72, 0.75, 0.0];
    camAt(pos(al, 8, 5.9, 0.25), al, 36);
    const s1 = t > 46.95 && t < 47.75, s2 = t > 47.6 && t < 48.45;
    const Q = parPos(BX + 1.05, 0.3), sac = { walk: t * 16, bob: -0.006 * Math.abs(Math.sin(t * 16)), sacode: true };
    P_('d2', ...Q.d2, cajado({ look: -0.2, ...(s2 ? sac : {}) }));
    P_('d1', ...Q.d1, { look: -0.2, ...(s1 ? sac : {}) }); _pares.push(['d1', 'd2']);
    for (const [k, ta, tb, sd] of [['d1', 46.95, 47.9, 1], ['d2', 47.6, 48.6, -1]]) { if (t < ta || t > tb) continue; const P = cards[k].m.position, a = (t - ta) / (tb - ta), yw = yawDe(cards[k].m);
      for (let i = 0; i < 7; i++) { const ph = (a * 2.4 + i / 7) % 1, off = (0.36 + 0.24 * ph) * sd, Q2 = frente(V3(P.x + off * Math.cos(yw), 0.05 + 0.2 * Math.sin(Math.PI * ph) * (1 - ph * 0.5), P.z - off * Math.sin(yw)), 0.04);
        fumo(Q2.x, Q2.y, Q2.z, 0.2 + 0.26 * ph, 0.85 * (1 - ph) * Math.min(1, (tb - t) * 3, (t - ta) * 6), '#f0e0b8'); _po.push(Q2); } }
  } else if (t < 51.20) {
    // ——— 27 · "e largavam um aviso pesado de que isso": d1 se vira para a cidade (à esquerda, atrás) e estende a palma para ela, sério e triste (nunca raiva) ———
    _cena = '27 aviso'; _foco = ['d1']; _alt = 0.40; _falam = ['d1'];
    amb('fria');
    const D1 = [BX + 0.9, 0.3], al = [D1[0] - 0.12, 1.3, D1[1]];
    camMove(t, 48.85, 51.2, pos(al, 14, 4.4, 0.05), pos(al, 12, 4.15, 0.05), al, al, 34);
    P_('d1', ...D1, { e: fala(t, 49.0, 51.1, 'falaTriste', 'sad'), look: -0.6, cabeca: -3, ...vai(TU_EB, ease(t, 49.0, 49.45)) });
  } else if (t < 53.04) {
    // ——— 28 · "ia pesar mais que sodoma.": câmera fixa; a dupla vai embora para a direita; atrás, sobre a cidade, o céu escurece devagar (sem fogo, sem nada caindo) ———
    _cena = '28 sodoma'; _foco = ['d1', 'd2']; _alt = 0.25; _dirKey = 'ida';
    amb('fria', 'sodoma', ease(t, 51.5, 52.9));
    const al = [BX + 0.6, 1.0, -0.6];
    camAt(pos(al, 0, 8.6, 0.55), al, 36);
    const x = BX + 0.38 + 1.12 * clamp((t - 51.2) / 1.84);
    dupla(x, 0.2, { e: 'serenoN', look: 0.4, ...passo(t, 5.8) }, { e: 'serenoN', look: 0.4, ...passo(t, 5.8, 0.9) });
    const P = cards.d1.m.position; _partida = { d1: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 55.00) {
    // ——— 29 · "eles voltaram elétricos, juro,": o MONTE à tarde; câmera fixa; a dupla volta CORRENDO, da direita para a esquerda (regra 10) ———
    _cena = '29 volta'; _foco = ['d1', 'd2']; _alt = 0.25; _dirKey = 'volta';
    amb('tardeM');
    const al = [0.9, 0.95, 0.6];
    camAt(pos(al, 0, 9.0, 0.55), al, 40);
    const kx = clamp((t - 53.04) / 1.75), corr = kx < 1, x = 1.85 - 1.32 * kx;
    const Q = parPos(x, 0.8), A = abre(ease(t, 53.1, 53.45));
    P_('d2', ...Q.d2, cajado({ e: 'alegre', look: -0.5, ...(corr ? { walk: t * 8.5 + 1, bob: -Math.abs(Math.sin(t * 8.5 + 1)) * 0.03, lean: -6 } : {}) }));
    P_('d1', ...Q.d1, { e: 'alegre', look: -0.5, armR: A.armR, bendR: A.bendR, ...(A.concha ? { concha: 'd' } : {}), ...(corr ? { walk: t * 8.5, bob: -Math.abs(Math.sin(t * 8.5)) * 0.03, lean: -6 } : {}) }); _pares.push(['d1', 'd2']);
    const P = cards.d1.m.position; _partida = { d1: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 57.80) {
    // ——— 30 · "dizendo 'até os demônios obedecem!'": os dois, eufóricos, contam a Jesus: as mãos abertas (palmas para cima) e pulinhos ———
    _cena = '30 contam'; _foco = ['d1', 'd2']; _alt = 0.30; _falam = ['d1'];
    amb('tardeM');
    const Q = parPos(0.45, 0.8), al = [0.05, 1.15, 0.6];
    camMove(t, 55.0, 57.8, pos(al, -8, 6.4, 0.15), pos(al, -6, 6.1, 0.15), al, al, 34);
    const pulo = k => -0.018 * Math.abs(Math.sin(t * 7 + k));
    P_('d2', ...Q.d2, cajado({ e: 'alegre', look: -0.4, bob: pulo(1) }));
    { const A = abre(ease(t, 55.1, 55.5)); P_('d1', ...Q.d1, { e: fA(55.6, 57.7), look: -0.4, bob: pulo(0), armR: A.armR, bendR: A.bendR, ...(A.concha ? { concha: 'd' } : {}) }); } _pares.push(['d1', 'd2']);
  } else if (t < 61.36) {
    // ——— 31 · "e Jesus, bem calmo e intenso, falou que viu satanás": UM só movimento de câmera (sem jump cut: regra 78); Jesus calmo; em "viu" fala e ergue o rosto ao céu ———
    _cena = '31 calmo viu'; _foco = ['jesus']; _alt = 0.40;
    amb('tardeM');
    const al = [JM[0], 1.3, JM[1]];
    camMove(t, 57.8, 61.36, pos(al, 6, 3.8, 0.05), pos(al, 2, 3.05, 0.05), al, al, 34);
    P_('jesus', ...JM, { e: t < 60.24 ? 'calmo' : fala(t, 60.24, 60.9, 'falaCalmo', 'calmo'), look: 0.25 - 0.15 * ease(t, 60.3, 60.6), blink: false, ergue: 0.65 * ease(t, 60.45, 60.85) }); if (t > 60.24) _falam.push('jesus');
  } else if (t < 63.40) {
    // ——— 33 · "caindo do céu como relâmpago": só o CÉU do crepúsculo sobre os morros; um relâmpago (só luz, nenhuma figura) DESCE de fora do quadro até atrás do horizonte ———
    _cena = '33 relampago'; _foco = []; _alt = 0; _raioPlano = true;
    amb('noiteM');
    camAt([MX + 0.5, 1.7, 8], [MX + 0.5, 7.0, -60], 44);
    raio(V3(MX + 4, 0, -72), ease(t, 61.45, 62.55), 1 - ease(t, 62.95, 63.35));
  } else if (t < 64.85) {
    // ——— 34 · "e que deu autoridade": Jesus estende a palma; uma luz dourada viaja da mão dele até as mãos em concha de d1 (dar com objeto visível: regras 32/40/97/135) ———
    _cena = '34 autoridade'; _foco = ['jesus', 'd1', 'd2']; _alt = 0.30;
    amb('tardeM');
    const al = [-0.55, 1.15, 0.7];
    camAt(pos(al, 2, 10.6, 0.2), al, 30);
    P_('jesus', ...JM, { e: 'calmo', look: 0.5, cabeca: 4, ...vai(FALA_J, ease(t, 63.45, 63.8)) });
    P_('d2', ...LDM.d2, cajado({ e: 'perplexo', look: -0.4, ergue: 0.35 * ease(t, 63.8, 64.1) }));
    P_('d1', ...LDM.d1, { e: 'perplexo', look: -0.5, ...concha(lin(t, 63.5, 0.4)) }); _pares.push(['d1', 'd2']);
    if (t > 63.6 && t < 64.8) { const A = palma('jesus', 1), D = palma('d1', -1), M = aCam(A.clone().lerp(D, 0.5), 0.45); M.y = Math.min(A.y, D.y) - 0.12;   /* [087 revisão] a luz vai na altura do PEITO, à frente de d2 (nunca no rosto nem por cima da cabeça) */ const cv = new THREE.CatmullRomCurve3([A, M, D]), lu = clamp((t - 63.6) / 0.8), u = 0.5 * lu + 0.5 * sm(lu);
      let m = null; if (u < 1) { m = orbe(cv.getPointAt(u), 2.6); if (u > 0.97) _chegadas.push('d1'); } else { const a = (t - 64.4) / 0.38; if (a < 1) { m = orbe(D, 2.6 * (1 - a)); _chegadas.push('d1'); } }
      if (m) { const s2 = m.scale.x, fg = 1 - 0.6 * sm((u - 0.7) / 0.3); glowT('q', m.position.x, m.position.y, m.position.z, 0.62 * fg * s2 / 2.6, 0.9); glowT('b', m.position.x, m.position.y, m.position.z, 0.34 * s2 / 2.6, 1.0); }   // brilho próprio (≥ 10% da altura), atrás e em volta da conta
      ORB_LEAD.visible = !!m; if (m) ORB_LEAD.position.copy(m.position);
      if (t < 64.45) _dar = { nome: 'luz', obj: ORB_LEAD, destino: D, palavra: 64.4, desde: 63.62 }; }
  } else if (t < 66.30) {
    // ——— 35 · "sobre serpente e escorpião,": INSERT desenhado (regras 127/177), rente ao chão da estrada: a SERPENTE (de perfil, ondulando) vai embora para a esquerda e o
    //      ESCORPIÃO (de perfil: pinças, rabo arqueado) vai embora para a direita — os dois se AFASTAM do meio da estrada, por onde a dupla vai passar (regras 185/186) ———
    _cena = '35 bichos'; _foco = []; _alt = 0; _insert = true; _fora = false;
    amb('tardeM');
    camAt([MX, 1.6, 30], [MX, 1.6, 20], 40);
    insertBichos(t); insertPoe();
  } else if (t < 67.80) {
    // ——— 36 · "nada ia ferir.": a estrada; câmera fixa; a dupla passa tranquila e sorri; os bichos já sumiram no capim ———
    _cena = '36 seguem'; _foco = ['d1', 'd2']; _alt = 0.25; _dirKey = 'ida';
    amb('tardeM');
    const al = [EX + 0.2, 0.95, -0.25];
    camAt(pos(al, 0, 8.8, 0.65), al, 36);
    const kx = clamp((t - 66.3) / 1.5), x = EX - 0.12 + 1.08 * kx;
    dupla(x, 0, { e: t < 66.5 ? 'serenoN' : 'alegre', look: 0.4, ...passo(t, 6.0) }, { e: t < 66.6 ? 'serenoN' : 'alegre', look: 0.4, ...passo(t, 6.0, 0.9) });
    const P = cards.d1.m.position; _partida = { d1: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 69.56) {
    // ——— 37 · "só que ele cortou a euforia:": Jesus fala calmo, palma para cima, balançando a cabeça; os dois param de pular e baixam as mãos ———
    _cena = '37 corta'; _foco = ['jesus', 'd1', 'd2']; _alt = 0.25;
    amb('tardeM');
    const al = [-0.55, 1.1, 0.7];
    camMove(t, 67.8, 69.56, pos(al, 0, 9.7, 0.2), pos(al, 0, 9.4, 0.2), al, al, 34);
    const kj = ease(t, 68.15, 68.5) * (1 - ease(t, 69.0, 69.42)), kc = ease(t, 68.55, 69.15), pulo = k => -0.018 * Math.abs(Math.sin(t * 7 + k)) * (1 - kc);
    P_('jesus', ...JM, { e: fC(68.1, 69.4), look: 0.4, cabeca: 3, nega: t > 68.2 && t < 68.9 ? 8 * Math.sin((t - 68.2) * 13) : 0, ...vai(FALA_J, kj) }); _falam.push('jesus');   // [087 revisão 2] no plano aberto, a calma vem da fala, da palma para cima e da cabeça (a palma em pé não cabe abaixo da barba nessa distância)
    P_('d2', ...LDM.d2, cajado({ e: kc < 0.5 ? 'alegre' : 'serenoN', look: -0.5, bob: pulo(1) }));
    { const A = abre(1 - kc); P_('d1', ...LDM.d1, { e: kc < 0.5 ? 'alegre' : 'serenoN', look: -0.5, bob: pulo(0), armR: A.armR, bendR: A.bendR, ...(A.concha ? { concha: 'd' } : {}) }); } _pares.push(['d1', 'd2']);
  } else if (t < 72.20) {
    // ——— 38 · "'não vibra porque os espíritos obedecem;": Jesus de perto, fala calmo e balança a cabeça de leve ———
    _cena = '38 nao vibra'; _foco = ['jesus']; _alt = 0.40;
    amb('tardeM');
    const al = [JM[0], 1.3, JM[1]];
    camMove(t, 69.56, 72.2, pos(al, 8, 3.55, 0.05), pos(al, 6, 3.4, 0.05), al, al, 34);
    P_('jesus', ...JM, { e: fC(69.56, 72.1), look: 0.25, nega: t > 69.6 && t < 70.4 ? 9 * Math.sin((t - 69.6) * 11) : 0, ...vai(FALA_J, ease(t, 70.3, 70.7)) }); _falam.push('jesus');
  } else if (t < 74.10) {
    // ——— 39 · "vibra porque o nome de vocês": Jesus sorri e aponta o céu (o braço na diagonal, para fora: regras 173/183) ———
    _cena = '39 aponta'; _foco = ['jesus']; _alt = 0.40;
    amb('noiteM');
    const al = [JM[0] + 0.15, 1.35, JM[1]];
    camMove(t, 72.2, 74.1, pos(al, -4, 4.1, 0.05), pos(al, -3, 3.9, 0.05), al, al, 34);
    P_('jesus', ...JM, { e: fA(72.24, 74.0), look: 0.3, ergue: 0.25 * ease(t, 72.6, 73.0), ...vai(APONTA_CEU, ease(t, 72.3, 72.75)) }); _falam.push('jesus');
  } else if (t < 75.56) {
    // ——— 40 · "tá escrito no céu": de baixo; os discípulos olham para cima e, no céu do crepúsculo, as ESTRELAS se acendem uma a uma (sem letra nenhuma) ———
    _cena = '40 ceu'; _foco = []; _alt = 0;
    amb('noiteM');
    camAt([0.82, 0.4, 8.5], [0.82, 5.5, -10], 44);
    estrelas(t, 74.2, 0.1);
    const FRENTE = ['d2', 'd1', 'd4', 'd3']; _grupo = { nome: 'discípulos (o nome de vocês)', ks: FRENTE, n: 4, cabecas: true };   // [087 revisão] só a fileira da frente: nenhum rosto escondido
    monte(Object.fromEntries(FRENTE.map(k => [k, { e: 'alegre', ergue: 0.6 * ease(t, 74.1, 74.5), look: 0, ...(k === 'd2' ? cajado() : {}) }])), {}, null, FRENTE);
  } else if (t < 77.80) {
    // ——— 41 · "e aquilo bate diferente, sabe,": d1 de perto, a mão deitada no peito (regra 183), um calor dourado ATRÁS do peito (regra 13) ———
    _cena = '41 bate'; _foco = ['d1']; _alt = 0.40;
    amb('noiteM');
    const al = [LDM.d1[0], 1.3, LDM.d1[1]];
    camMove(t, 75.56, 77.8, pos(al, 6, 3.2, 0.05), pos(al, 4, 2.95, 0.05), al, al, 34);
    P_('d1', ...LDM.d1, { e: t < 76.3 ? 'perplexo' : 'alegre', look: 0, ergue: 0.2 * ease(t, 75.9, 76.3), ...peito(ease(t, 75.75, 76.2)) });
    glowPeito('d1', 0.6 * ease(t, 76.0, 76.8), 0.72, 565);
  } else {
    // ——— 42 · "como se a alegria verdadeira fosse mais profunda do que qualquer vitória do momento.": o monte ao crepúsculo, com as estrelas; Jesus e TODOS os discípulos,
    //      serenos e sorrindo; a câmera se afasta devagar (regra 156) ———
    _cena = '42 fim'; _foco = ['jesus']; _alt = 0;
    amb('noiteM');
    const al = [0.8, 2.5, 0.25];
    camMove(t, 77.8, DUR, pos(al, 0, 15.4, 1.1), pos(al, 0, 16.0, 1.12), al, al, 44);
    estrelas(t, 0, 0);
    _grupo = { nome: 'discípulos', ks: DISC, n: 8, cabecas: true };
    P_('jesus', ...JM, { e: 'alegre', look: 0.3 });
    monte({ d2: cajado() }, { e: 'alegre', look: -0.3 }, null, DISC, false, LW);
  }
  if (MOLDURA.visible) moldura(true);
  if (TESTE) testeQuebra(TESTE, t);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra da AUDIT (sh scratchpad/087/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  if (T === 'cortado' && em('31')) { cards.jesus.m.position.x -= 0.9; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('31') && _pose.jesus) Object.assign(_pose.jesus.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('07') && _pose.jesus) Object.assign(_pose.jesus.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('07') && _pose.jesus && t > 9.9) { const Pp = _pose.jesus.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('07') && _pose.jesus && Math.abs(t - 9.9) < 0.05) _pose.jesus.blink = true;
  if (T === 'fala' && em('07')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('38')) { hemi.intensity *= 1 + 4 * ease(t, 70.5, 70.8); key.intensity *= 1 + 4 * ease(t, 70.5, 70.8); }
  if (T === 'brilhoCorte' && em('24')) { hemi.intensity *= 0.3; key.intensity *= 0.3; for (const c of Object.values(cards)) if (c.m.visible) c.m.material.color.multiplyScalar(0.35); skyMat.uniforms.top.value.multiplyScalar(0.35); skyMat.uniforms.hor.value.multiplyScalar(0.35); }
  if (T === 'cabecaFora' && em('31')) camAt([JM[0], 0.6, JM[1] + 2.2], [JM[0], 0.45, JM[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('07') && _pose.jesus) _pose.jesus.palmas = 'd';
  if (T === 'fatia' && em('03')) { cards.d8.m.position.x += 3.6; cards.d8.m.updateMatrixWorld(); }
  if (T === 'partidaCurta' && em('06') && _partida) _partida = { d1: _partida.d1 * 0.2 };
  if (T === 'dirInvertida' && em('06') && _partida) _partida = { d1: -_partida.d1 };
  if (T === 'maosDadas' && em('22')) { const a = _maos.a1, b = _maos.a2; if (a && b) { a[1] = V3(a[1].x, 1.0, a[1].z); b[0] = a[1].clone().add(V3(0.03, 0, 0)); } }
  if (T === 'maoCabeca' && em('23') && _pose.d2) Object.assign(_pose.d2.arms, ikFora(1, 640, 330));
  if (T === 'bracoT' && em('07') && _pose.jesus) Object.assign(_pose.jesus.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('03')) ['d1', 'd2', 'd3', 'd4'].forEach(k => cards[k].m.visible = false);
  if (T === 'ceuFaixa' && em('01')) { skyMat.uniforms.top.value.set('#8a8a8e'); skyMat.uniforms.hor.value.set('#9a9a9c'); }
  if (T === 'olharNao' && em('02') && _pose.jesus) { _pose.jesus.look = 0; _pose.jesus.cabeca = 0; }
  if (T === 'darSalta' && em('20') && Math.abs(t - 34.0) < 0.02) { PAOZ.m.position.x += 0.4; PAOZ.m.updateMatrixWorld(); }
  if (T === 'gotaAntes' && em('34') && _pose.d1) _pose.d1.concha = null;
  // ——— [087] ———
  if (T === 'calcado' && em('06') && _pose.d1) _pose.d1.desc = false;
  if (T === 'parSozinho' && em('06')) cards.d2.m.visible = false;
  if (T === 'parSobre' && em('06')) { cards.d2.m.position.copy(cards.d1.m.position).add(V3(0.05, 0, -0.5)); cards.d2.m.updateMatrixWorld(); }
  if (T === 'loboPerto' && em('12')) { LOBOS[0].G.position.set(PX - 0.8, 0, -1.0); LOBOS[0].G.updateMatrixWorld(); }
  if (T === 'loboCobre' && em('12')) { LOBOS[2].G.position.set(PX + 0.2, 0, 1.4); LOBOS[2].G.updateMatrixWorld(true); }
  if (T === 'cordeiroFrente' && em('12')) { CORDEIRO.G.rotation.y = -Math.PI / 2; CORDEIRO.G.updateMatrixWorld(true); }
  
  if (T === 'poAlto' && em('26')) _po.push(V3(0, 1.4, 0));
  if (T === 'raioGente' && em('33')) { pessoa('jesus', MX + 0.5, -3, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'raioDentro' && em('33')) { RAIO.G.position.y -= 25; RAIO.G.updateMatrixWorld(); }
  if (T === 'estrelaCabeca' && em('40') && cards.d1.m.visible) { const T0 = topoCartao('d1'); ESTRELAS[0].visible = true; ESTRELAS[0].position.set(T0.x, T0.y + 0.08, T0.z + 0.05); _estrelas.push(ESTRELAS[0]); }
  if (T === 'palmaBarba' && em('13') && _pose.jesus) { Object.assign(_pose.jesus.arms, ikRamo(1, 340, 505, 1)); _pose.jesus.palmas = 'd'; _pose.jesus.palmasK = 1; }
  if (T === 'insertSobre' && em('14')) { INS_IT[1].P = [400, 1170]; }
  // ——— [087 revisão, puxados da 085/086 aprovadas] ———
  if (T === 'rostoTurbante' && em('01') && cards.d9.m.visible) { const P = cards.d1.m.position; cards.d9.m.position.set(P.x + 0.05, 0, P.z - 1.3); cards.d9.m.updateMatrixWorld(); }
  if (T === 'cajadoRosto' && em('01') && cards.d8.m.visible) { const H0 = poseCartao('d2', 95, 400); cards.d8.m.position.set(H0.x, 0, H0.z - 1.2); cards.d8.m.updateMatrixWorld(); }
  if (T === 'lagrimaBoca' && em('41')) { lagrimas(t, 'd1', [76.0, 76.4, 76.8]); }
  // (ombro10 está DENTRO da maoOmbro: o alvo desce 0,26 m e a auditoria mede o ombro DESENHADO)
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