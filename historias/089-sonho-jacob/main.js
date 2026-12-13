// 089 · O sonho de Jacó (narração 086_sonho-de-jacob.mp3, 84,40 s; a última palavra termina em 84,40) — estilo Cartoon 3D.
// Jacó sai de Berseba no fim da tarde, para num lugar qualquer, pega uma pedra da laje para travesseiro e dorme (o DESENHO 2D do chão, aprovado em 084: deitado lê deitado,
//   com a pedra sob a cabeça como marcador e câmera a ≥ 35° de cima). O SONHO fica na MOLDURA, no tom lilás (regra 59): a ESCADA fincada no chão até as nuvens, dois ANJOS
//   (silhuetas de luz sem rosto, asas de PENA: regras 20/79) subindo e descendo, sempre afastados de lado (regra 186), e o Senhor só como LUZ no alto da escada (coluna que
//   desce de fora do quadro: regras 28/103). Ele acorda (o tronco se senta no desenho), de manhã pega a pedra, a põe EM PÉ como coluna e derrama ÓLEO de um frasco com bico
//   (o fio sai da ponta do bico e chega ao topo: regras 32/73/98), nomeia o lugar, faz o voto e segue viagem para a direita (a mesma direção do começo: regra 104).
// Sem texto, letras ou números (as manchas da pedra são células fechadas e redondas: regras 140/179). Sem violência, nada sensual. Ninguém se ajoelha.
// Base: 086-galatas6 (a história aprovada mais recente: regras 144/190) — infraestrutura, poses e a auditoria inteira com os blocos [062]…[085] — + bloco [089]
//   (deitado com câmera alta e marcador, anjos com asas e fora das cabeças, Deus só luz, óleo pelo bico, coluna em pé, sonho na moldura). Casos que PRECISAM falhar:
//   testeQuebra() (?teste=…), em scratchpad/089/testes.sh.


import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 85.20;   // áudio (84,40) + respiro de 0,8 s do render.sh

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
const POOLS = { q: mkPool(70, [255, 214, 140]), b: mkPool(70, [236, 244, 255]), p: mkPool(14, [255, 236, 170]), e: mkPool(14, [214, 232, 255]), f: mkPool(4, [120, 170, 255]) };   // f = halo FRIO (azul) do nome, não é luz divina
const _gi = { q: 0, b: 0, p: 0, e: 0, f: 0 };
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
// ═════════ [089] LUGARES (distantes no mundo: um chão nunca invade o outro) ═════════
//   BETEL x = 0 (o lugar "qualquer": encosta de terra e capim seco, a ESTRADA de terra no eixo x, pedras soltas, a LAJE de pedra de onde ele pega a pedra, morros ao fundo)
//   SONHO x = 200 (o chão de capim no tom lilás do sonho, a ESCADA de degraus que sobe do chão até as nuvens, e o morro do "todo mundo")
const BX = 0, DX = 200;
function elipG(rx, ry, rz, ws = 18, hs = 12) { const g = new THREE.SphereGeometry(1, ws, hs); g.scale(rx, ry, rz); return g; }
// morros ao fundo (verde-oliva saturado, nunca azul-acinzentado: lição 080)
function morros(x, z, n = 5, larg = 140) { for (let i = 0; i < n; i++) { add(scene, new THREE.Mesh(elipG(18 + rnd(i * 3 + x) * 10, 7 + rnd(i * 5 + x) * 5, 10), toon(['#8aa860', '#7a9a54', '#94b068'][i % 3])), x + (i - (n - 1) / 2) * larg / n, 0, z - rnd(i * 7) * 15, 0.08); } }
// o SOL do fim de tarde (só no 01: desce atrás dos morros em "morrendo"); é o sol de verdade, não a luz de Deus (Deus nunca aparece como disco: regra 28)
const SOL = add(scene, new THREE.Mesh(new THREE.CircleGeometry(5.5, 40), new THREE.MeshBasicMaterial({ color: '#ffb050', fog: false })), BX + 26, 9, -150, 0);
// ——— BETEL (x = 0): capim seco, a estrada de terra (z ∈ [−0,8; 0,8]) com pedrinhas na beira, rochas soltas e a LAJE (bloco baixo de pedra, topo a 0,62 m) ———
const LAJE = { x: BX - 2.4, z: 1.25, w: 1.0, h: 0.62, d: 0.55 };   // a pedra-travesseiro está deitada em cima dela no começo (03)
const SONO = V3(BX + 1.3, 0.02, 2.4);                              // onde ele dorme (o desenho 2D do chão fica ancorado aqui)
const COL = V3(BX + 1.75, 0, 2.15);                                // onde a pedra fica EM PÉ como coluna (perto de onde estava a cabeça)
{ add(scene, new THREE.Mesh(box(160, 0.06, 160), toon('#ffffff', { map: capim('#a8a868', 40) })), BX, 0, -30, 0);
  const terra = textura('#c8a878', g => { for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '240,220,180' : '120,90,55'},${.10 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 1);
  terra.repeat.set(40, 1); add(scene, new THREE.Mesh(box(100, 0.07, 1.6), toon('#ffffff', { map: terra })), BX, 0.005, 0, 0);
  const terra2 = textura('#c4a476', g => { for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '240,220,180' : '120,90,55'},${.10 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 4);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.2, 40), toon('#ffffff', { map: terra2, polygonOffset: true, polygonOffsetFactor: -2 })), BX + 0.6, 0.035, 2.4, 0).rotation.x = -Math.PI / 2;   // o terreiro de terra onde ele para e dorme
  for (let i = 0; i < 90; i++) for (const zz of [-1.0, 1.0]) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.09 + rnd(i * 3 + zz) * 0.06, 0), pedraMat[i % 4]), BX - 22 + i * 0.5 + rnd(i) * 0.2, 0.05, zz + (rnd(i * 5) - 0.5) * 0.12, 0.012); m.scale.set(1.3, 0.6, 1); m.rotation.y = rnd(i) * 3; }
  morros(BX, -95, 6, 190);
  for (const [x, z, r, i] of [[-4.2, -2.6, 0.55, 1], [-2.6, -3.4, 0.4, 2], [-5.6, 3.4, 0.45, 5], [4.6, 4.2, 0.4, 6], [-3.4, 4.8, 0.35, 7], [6.4, 1.2, 0.5, 8]]) rocha(BX + x, z, r, i);
  oliveira(BX - 7.5, -5.5, 1.1); oliveira(BX + 8.5, -6.5, 1.15);
 }
// ——— SONHO (x = 200): o chão de capim, a ESCADA (degraus de pedra clara com dois banzos, do chão até as nuvens) e um morro para o povo ———
const ESC_X0 = DX - 3, ESC_RUN = 0.55, ESC_RISE = 0.4, ESC_N = 26, ESC_W = 1.7;   // degrau i: x ∈ [X0 + i·run, X0 + (i+1)·run], topo em rise·(i+1)
const escTopo = x => ESC_RISE + (x - ESC_X0) * ESC_RISE / ESC_RUN;              // a linha das quinas da frente: em cima de qualquer degrau (e encosta na quina do próximo)
const ESCADA = new THREE.Group(); scene.add(ESCADA);
const ESC_TOP = V3(ESC_X0 + ESC_N * ESC_RUN, ESC_RISE * ESC_N, 0);
{ add(scene, new THREE.Mesh(box(160, 0.06, 160), toon('#ffffff', { map: capim('#9ab070', 40) })), DX, 0, -30, 0);
  morros(DX, -95, 6, 190);
  const deg = toon('#ffffff', { map: pedraTx }), banzo = toon('#c8a46a');
  for (let i = 0; i < ESC_N; i++) { const top = ESC_RISE * (i + 1), m = add(ESCADA, new THREE.Mesh(box(ESC_RUN + 0.03, 0.14, ESC_W), deg), ESC_X0 + (i + 0.5) * ESC_RUN, top - 0.07, 0, 0.02); OBST.push({ m, o: 'degrau' }); }
  // os dois banzos (as vigas laterais da escada, por BAIXO da linha dos degraus: os pés de quem sobe ficam à vista), do chão até o topo
  const L = Math.hypot(ESC_N * ESC_RUN, ESC_N * ESC_RISE), ang = Math.atan2(ESC_RISE, ESC_RUN);
  for (const zz of [-ESC_W / 2 - 0.06, ESC_W / 2 + 0.06]) { const m = add(ESCADA, new THREE.Mesh(box(L, 0.26, 0.12), banzo), ESC_X0 + ESC_N * ESC_RUN / 2, ESC_N * ESC_RISE / 2 + ESC_RISE / 2 - 0.2, zz, 0.025); m.rotation.z = ang; }
  // a base FINCADA no chão: um montinho de terra em volta do pé dos banzos
  add(scene, new THREE.Mesh(elipG(1.0, 0.22, 1.3), toon('#a08458')), ESC_X0 + 0.2, 0.02, 0, 0.02);
  // o topo some numa nuvem grande (o "céu")
  const nm = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.3 });
  for (const [dx, dy, dz, r] of [[0, 0.2, 0, 1.8], [-1.6, -0.2, 0.4, 1.3], [1.7, -0.1, -0.3, 1.5], [0.6, 0.9, -0.5, 1.3], [-0.9, 0.7, 0.8, 1.1], [2.8, 0.4, 0.6, 1.0]]) add(ESCADA, new THREE.Mesh(esfera(r, 16, 12), nm), ESC_TOP.x + 0.6 + dx, ESC_TOP.y + 0.4 + dy, dz, 0.04).scale.set(1.4, 0.75, 1);
}
// o povo do "todo mundo" (no sonho, no capim à esquerda da escada): 3 na frente, 3 atrás nos VÃOS (lugares fixos: regras 26/105/189)
const LP = { f4: [DX - 15.9, 0.5], n2: [DX - 14.75, 0.1], n1: [DX - 13.6, 0.5], n3: [DX - 12.45, 0.1], f5: [DX - 11.3, 0.5], n4: [DX - 10.15, 0.1] };   // uma fileira em leve zigue-zague: ninguém atrás de ninguém (regras 105/121/189)
const POVO = Object.keys(LP);

// ═════════ [089] a PEDRA-TRAVESSEIRO desenhada (adereço 2D no traço dos cartões, 0,32 m × 0,80 m): pedra comprida, cinza-clara (≥ 40 de luminância acima do manto de
//   Jacó: regra 55), manchas de líquen FECHADAS e redondas (nenhum traço solto que forme letra: regras 140/179). Desenhada EM PÉ; deitada = girada 90°.
//   estado = nível do ÓLEO (0..1): o topo fica âmbar e brilhante e escorrem fios para baixo pelos lados ═════════
const PED_W = 200, PED_H = 500, PED_PX = 0.0016;   // 0,32 × 0,80 m
// [089 revisão] pedra IRREGULAR, cinza-parda, de quinas gastas (nada de cilindro liso: a coluna lia como vela); facetas fechadas, nenhum traço solto (regras 140/179)
const PED_CONT = [[54, 16], [118, 8], [164, 30], [184, 104], [174, 206], [190, 300], [178, 416], [158, 482], [96, 494], [32, 478], [14, 384], [24, 272], [8, 166], [24, 66]];
function formaPedra(g, ox, oy, s = 1) { g.beginPath(); PED_CONT.forEach(([x, y], i) => { const X = ox + x * s, Y = oy + y * s; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); }
function pintaPedra(g, ox, oy, s = 1, oleo = 0) {
  g.lineJoin = 'round'; formaPedra(g, ox, oy, s); const gr = g.createLinearGradient(ox, oy, ox + 200 * s, oy + 120 * s); gr.addColorStop(0, '#a89c86'); gr.addColorStop(1, '#857a66'); g.fillStyle = gr; g.fill();
  g.save(); formaPedra(g, ox, oy, s); g.clip();
  const face = (pts, cor) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(ox + x * s, oy + y * s) : g.moveTo(ox + x * s, oy + y * s)); g.closePath(); g.fillStyle = cor; g.fill(); };
  face([[118, 8], [164, 30], [184, 104], [174, 206], [130, 190], [126, 90]], 'rgba(70,60,48,.28)');      // a face da sombra (direita)
  face([[24, 272], [96, 300], [104, 420], [32, 478], [14, 384]], 'rgba(70,60,48,.18)');
  face([[54, 16], [118, 8], [126, 90], [70, 96], [24, 66]], 'rgba(230,222,204,.45)');                    // o topo, mais claro
  for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(ox + (44 + rnd(i * 3) * 110) * s, oy + (130 + i * 50) * s, (6 + rnd(i) * 7) * s, (4 + rnd(i * 5) * 5) * s, rnd(i * 7) * 3, 0, 7); g.fillStyle = 'rgba(96,88,72,.4)'; g.fill(); }
  if (oleo > 0) {   // o ÓLEO: uma LÂMINA molhada e brilhante descendo do topo pela face (mais escura, com um reflexo comprido) — nada de gotas de cera
    const hh = (80 + 190 * oleo) * s, sh = g.createLinearGradient(0, oy, 0, oy + hh); sh.addColorStop(0, 'rgba(196,128,30,.85)'); sh.addColorStop(0.35, 'rgba(150,96,28,.75)'); sh.addColorStop(0.7, 'rgba(100,72,32,.55)'); sh.addColorStop(1, 'rgba(100,72,32,0)');
    g.beginPath(); g.moveTo(ox + 30 * s, oy); g.lineTo(ox + 176 * s, oy); g.quadraticCurveTo(ox + 180 * s, oy + hh * 0.7, ox + 150 * s, oy + hh); g.quadraticCurveTo(ox + 100 * s, oy + hh * 1.06, ox + 46 * s, oy + hh * 0.92); g.quadraticCurveTo(ox + 18 * s, oy + hh * 0.5, ox + 30 * s, oy); g.closePath(); g.fillStyle = sh; g.fill();
    g.strokeStyle = `rgba(255,250,232,${0.7 + 0.3 * oleo})`; g.lineCap = 'round'; g.lineWidth = 14 * s; g.beginPath(); g.moveTo(ox + 62 * s, oy + 30 * s); g.quadraticCurveTo(ox + 56 * s, oy + hh * 0.5, ox + 66 * s, oy + hh * 0.85); g.stroke();
    g.lineWidth = 9 * s; g.beginPath(); g.moveTo(ox + 132 * s, oy + 40 * s); g.lineTo(ox + 140 * s, oy + hh * 0.7); g.stroke();
    g.lineWidth = 6 * s; g.beginPath(); g.moveTo(ox + 96 * s, oy + 24 * s); g.lineTo(ox + 100 * s, oy + hh * 0.45); g.stroke(); }
  g.restore(); formaPedra(g, ox, oy, s); g.lineWidth = 8 * s; g.strokeStyle = INK; g.stroke(); }
const PEDRA = mkAdereco(PED_W, PED_H, (g, e) => pintaPedra(g, 0, 0, 1, +e || 0), PED_PX);
// pontos do desenho (px): topo, base, e as pegas (as duas laterais no alto; as duas pontas quando deitada)
const PED_TOPO = [100, 20], PED_BASE = [100, 484], PED_LADO_E = [16, 150], PED_LADO_D = [186, 150], PED_PE = [100, 60], PED_PD = [100, 440];   // PE/PD: as pegas da pedra DEITADA (girada +90°: a borda da direita vira a de cima)

// ═════════ [089] o FRASCO de óleo com BICO (adereço 2D, 0,22 m): corpo de barro redondo, gargalo curto e um bico comprido que sai para a direita e para cima;
//   segurado pela ALÇA (à esquerda). Derramar = girar o frasco até o bico apontar para baixo; o óleo sai SÓ pela ponta do bico (regra do jato) ═════════
const FR_W = 180, FR_H = 170, FR_PX = 0.00095;   // [revisão 3] menor (0,17 m): nos closes não lê como bule
function desenhaFrasco(g) {
  g.lineJoin = 'round';
  g.beginPath(); g.moveTo(112, 92); g.quadraticCurveTo(150, 70, 172, 26); g.lineTo(178, 34); g.quadraticCurveTo(160, 86, 120, 112); g.closePath(); g.fillStyle = '#b8743a'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();   // o bico
  g.beginPath(); g.ellipse(36, 92, 22, 34, 0, 0, 7); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); g.lineWidth = 6; g.strokeStyle = '#a8642e'; g.stroke();   // a alça
  g.beginPath(); g.ellipse(86, 110, 52, 48, 0, 0, 7); g.fillStyle = '#c8844a'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();   // o corpo
  g.beginPath(); g.roundRect(70, 40, 32, 30, 6); g.fillStyle = '#b8743a'; g.fill(); g.stroke();   // o gargalo (tampado)
  g.beginPath(); g.ellipse(86, 40, 20, 7, 0, 0, 7); g.fillStyle = '#8a5428'; g.fill(); g.stroke();
  g.strokeStyle = '#e8b86a'; g.lineWidth = 6; g.beginPath(); g.ellipse(86, 116, 40, 12, 0, 0.2, 2.9); g.stroke();   // uma faixa clara pintada (sem letra)
  g.fillStyle = 'rgba(255,240,210,.5)'; g.beginPath(); g.ellipse(66, 96, 10, 18, 0.3, 0, 7); g.fill(); }
const FRASCO = mkAdereco(FR_W, FR_H, desenhaFrasco, FR_PX);
const FR_ALCA = [36, 92], FR_BICO = [176, 28];
// o FIO de óleo (tubo âmbar com contorno, refeito a cada quadro): da PONTA DO BICO até o topo da pedra; P0 = bico, P1 = topo; k = até onde a ponta já desceu (0..1)
const OLEO = new THREE.Group(); scene.add(OLEO);
const OLEO_M = new THREE.Mesh(new THREE.BufferGeometry(), toon('#d8901a', { emissive: new THREE.Color('#a85a00'), emissiveIntensity: 0.25 })), OLEO_I = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: INK }));
OLEO.add(OLEO_I); OLEO.add(OLEO_M);
let _oleo = null;
function fioOleo(P0, P1, k) { if (k <= 0.02) return null; const A = aCam(P0, 0.04), Bf = aCam(P1, 0.04), E = A.clone().lerp(Bf, k), M = A.clone().lerp(E, 0.5).add(V3(0.015, 0, 0)), cv = new THREE.CatmullRomCurve3([A, M, E], false, 'centripetal');
  OLEO_M.geometry.dispose(); OLEO_I.geometry.dispose(); OLEO_M.geometry = new THREE.TubeGeometry(cv, 24, 0.009, 8, false); OLEO_I.geometry = new THREE.TubeGeometry(cv, 24, 0.014, 8, false);
  OLEO_I.position.copy(cam.position.clone().sub(M).normalize().multiplyScalar(-0.01)); OLEO.visible = true; return { ini: P0.clone(), fim: P1.clone().lerp(P0, 1 - k), alvo: P1.clone() }; }
// ═════════ [089] o CHÃO 2D de Jacó (de 084: a cama do faraó em 2D, aprovada): no traço e na paleta dos cartões, visto do alto em 3/4: o manto de viagem estendido no chão,
//   a PEDRA-travesseiro sob a cabeça (o marcador: regra 53) e a coberta listrada sobre as pernas; o TRONCO desenhado pelo drawRobed gira no QUADRIL
//   (deitado −84° → sentado 0°: nunca o cartão inteiro girando como tábua). 1 px = 1 mm ═════════
const CHAO_OFF = canvas(1600, 2000), CHAO_PX = 0.001, CHAO_W = 2600, CHAO_H = 2200, QUADRIL = [1330, 1500];
const PED_CHAO = { x: 430, y: 1490 };   // centro da pedra no chão (deitada, de lado), sob a cabeça
// card (u, v) → px do desenho, com o tronco girado th
const cardChao = (u, v, th) => { const x = (u - 300) * 2, y = (v - 700) * 2; return [QUADRIL[0] + x * Math.cos(th) - y * Math.sin(th), QUADRIL[1] + x * Math.sin(th) + y * Math.cos(th)]; };
const chaoCard = (X, Y, th) => { const x = X - QUADRIL[0], y = Y - QUADRIL[1], a = x * Math.cos(-th) - y * Math.sin(-th), b = x * Math.sin(-th) + y * Math.cos(-th); return [300 + a / 2, 700 + b / 2]; };
function desenhaChao(g, est) { const { th, p, ped } = est;
  g.clearRect(0, 0, CHAO_W, CHAO_H); g.lineJoin = 'round';
  // o manto estendido no chão (marrom de lã, borda irregular, duas listras)
  g.beginPath(); g.moveTo(120, 1330); g.quadraticCurveTo(900, 1230, 2440, 1300); g.quadraticCurveTo(2520, 1560, 2420, 1840); g.quadraticCurveTo(1300, 1900, 160, 1820); g.quadraticCurveTo(60, 1580, 120, 1330); g.closePath();
  g.fillStyle = '#7a5a3a'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  g.save(); g.clip(); g.fillStyle = 'rgba(232,192,112,.55)'; g.fillRect(0, 1760, 2600, 26); g.fillRect(0, 1360, 2600, 18); g.restore();
  // a pedra-travesseiro (a MESMA pedra do adereço, deitada); sentado, ela pode estar nas mãos (ped = {x, y, a})
  const pp = ped || { x: PED_CHAO.x, y: PED_CHAO.y, a: -Math.PI / 2 };
  const pedra = () => { g.save(); g.translate(pp.x, pp.y); g.rotate(pp.a); g.scale(1.6, 1.6); pintaPedra(g, -100, -250, 1, 0); g.restore(); };
  if (!ped) pedra();
  // o tronco: desenho do cartão girado em torno do quadril; só a parte de cima (v < 720)
  const o = CHAO_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, 1600, 2000); o.scale(2, 2); o.translate(100, 0); drawRobed(o, { ...p, semSombra: true }, ELENCO.jaco); o.setTransform(1, 0, 0, 1, 0, 0);
  g.save(); g.translate(...QUADRIL); g.rotate(th); g.beginPath(); g.rect(-900, -1500, 1800, 1500 + 40); g.clip(); g.drawImage(CHAO_OFF, -800, -1400); g.restore();
  // a coberta listrada (a capa de viagem) sobre as pernas, do quadril até os pés, com dobras
  g.beginPath(); g.moveTo(1210, 1330); g.quadraticCurveTo(1800, 1240, 2330, 1320); g.quadraticCurveTo(2400, 1520, 2300, 1720); g.quadraticCurveTo(1800, 1790, 1200, 1720); g.quadraticCurveTo(1130, 1530, 1210, 1330); g.closePath();
  g.fillStyle = '#3a5a7a'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  g.save(); g.clip(); g.fillStyle = 'rgba(232,192,112,.8)'; for (const x of [1500, 1820, 2120]) g.fillRect(x, 1200, 26, 700); g.restore();
  g.strokeStyle = 'rgba(20,30,60,.45)'; g.lineWidth = 10; for (const [a, b] of [[1420, 1350], [1700, 1320], [2000, 1330]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a + 60, 1520, a + 20, 1700); g.stroke(); }
  // os pés aparecem na ponta da coberta (sola à vista: marcador de deitado/sentado)
  for (const dy of [-70, 50]) { g.beginPath(); g.ellipse(2380, 1520 + dy, 46, 34, 0.2, 0, 7); g.fillStyle = ELENCO.jaco.pele; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke(); }
  if (ped) pedra();   // nas mãos: a pedra por cima das mãos (regra 25)
}
const CHAO2D = mkAdereco(CHAO_W, CHAO_H, desenhaChao, CHAO_PX);
let _chao = null;   // AUDIT: { th, cabeca (px), pedra (px) }
// põe o desenho do chão: o pixel do pé da coberta (1300, 1800) cai no ponto SONO do mundo (o resto do desenho sobe e se afasta da câmera, acima do chão)
function chaoJaco(est, luzc) { const A = CHAO2D, p = est.p, key = JSON.stringify([+est.th.toFixed(3), p.e, p.blink, +(p.look || 0).toFixed(2), +(p.cabeca || 0).toFixed(1), +(p.ergue || 0).toFixed(2), +(p.armL || 0).toFixed(3), +(p.armR || 0).toFixed(3), +(p.bendL || 0).toFixed(3), +(p.bendR || 0).toFixed(3), est.ped ? [est.ped.x | 0, est.ped.y | 0, +est.ped.a.toFixed(2)] : 0]);
  if (A.key !== key) { A.desenha(A.g, est); A.t.needsUpdate = true; A.key = key; }
  ancora(A, 1300, 1800, SONO, luzc, key); A.key = key;
  const cab = cardChao(300, 292, est.th); _chao = { arms0: _angPad(est.p), e: est.p.e, th: est.th, cabeca: cab, pedra: est.ped ? [est.ped.x, est.ped.y] : [PED_CHAO.x, PED_CHAO.y], ped: !!est.ped };
  return A; }
const ptChao = (px, py) => ptAdereco(CHAO2D, px, py);
// ——— [089] ELENCO: JACÓ (o viajante: manto marrom-avermelhado com barra dourada, faixa azul, barba e cabelo castanho-escuros), os ANJOS (silhuetas de luz SEM rosto,
//     sem orelhas, com asas de PENA: regras 20/79) e o povo do "todo mundo" no sonho (n1…n4, f4, f5) ———
const ELENCO = {
  jaco: { pele: '#d9a87e', manto: '#8a4a2e', barra: '#e8c070', faixa: '#2a4a6a', cabelo: '#3a2416', estilo: 'longo', barba: '#3a2416' },
  anjo1: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  anjo2: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  anjo3: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  anjo4: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  f4: { pele: '#a8724e', manto: '#d8c060', faixa: '#3a5a3a', cabelo: '#1e1612', estilo: 'curto', capuz: '#3a6a5a' },
  f5: { pele: '#e2b48c', manto: '#7a3a6a', faixa: '#e8dcc0', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8dcc0', cilios: true },
  n1: { pele: '#6a4430', manto: '#f2ead8', barra: '#c0402a', faixa: '#e8b830', cabelo: '#141018', estilo: 'curto' },
  n2: { pele: '#e8c0a0', manto: '#8a2a2a', faixa: '#e8dcc0', cabelo: '#c87a3a', estilo: 'curto', barba: '#c87a3a' },
  n3: { pele: '#8a5a3e', manto: '#2a7a6a', faixa: '#f2e6c8', cabelo: '#141018', estilo: 'longo', capuz: '#f2c230', cilios: true },
  n4: { pele: '#c8905e', manto: '#5a3a8a', faixa: '#e8b830', cabelo: '#141018', estilo: 'curto', barba: '#141018' },
};
const HD = { jaco: 2.4, anjo1: 1.4, anjo2: 1.4, anjo3: 1.4, anjo4: 1.4 };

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
  Object.assign(_pose[k], { solas: !!p.solas, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu, carta: !!p.carta });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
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
  [0.08, 0.33, ['jaco']],     // "Jacó saiu"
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
    else if (ergue && br.mao[0] - bl.mao[0] < 110 && !po.obede && !po.carta) _juntas[k] = br.mao[0] - bl.mao[0]; }   // [085, como em 078] as duas mãos em volta da manta do bebê não são "palmas juntas" (cruzar continua ERRO: ?teste=bebeX)
  // (X3 · regras 4/77, revisão 3 do v90) ANTEBRAÇO que CRUZA a linha do meio do corpo (u = 300): o cotovelo ou a mão do braço direito à esquerda do meio (ou o contrário) = ERRO
  //   ("Z" sobre o tronco: braço quebrado/cruzado). Não vale para a silhueta de luz, mão na boca, mãos postas nem bebê no colo
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.frente || po.ora || po.obede || ELENCO[k].luz) continue;
    const bl = bracoPos(po.arms, -1), br = bracoPos(po.arms, 1);
    if (Math.min(br.cot[0], br.mao[0]) < 292) res.caixas.push(`${k}: ANTEBRAÇO DIREITO cruza a linha do meio (cotovelo ${br.cot[0].toFixed(0)}, mão ${br.mao[0].toFixed(0)})`);
    if (Math.max(bl.cot[0], bl.mao[0]) > 308) res.caixas.push(`${k}: ANTEBRAÇO ESQUERDO cruza a linha do meio (cotovelo ${bl.cot[0].toFixed(0)}, mão ${bl.mao[0].toFixed(0)})`); }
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
  if (visivel(ceu)) for (const n of NUVENS) { if (!n.visible) continue; const b = new THREE.Box3().setFromObject(n); let den = 0, fo = 0; const Mn = MOLDURA.visible ? 0.92 : 1;   // [089 revisão] com a moldura, cortada pela MOLDURA também conta
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] < 1 && Math.abs(q[0]) <= Mn && Math.abs(q[1]) <= Mn) den++; else fo++; }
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
    if (y0 > (C.chao || 0) + 0.05) res.caixas.push(`COLUNA de luz não encosta no chão (base a ${y0.toFixed(2)} m)`);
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
    for (const o of OBST) { if (!o.m || !visivel(o.m)) continue; const cb = caixaTela([o.m]); if (!cb || cb.atras || cb.x0 > 1 || cb.x1 < -1 || cb.y0 > 1 || cb.y1 < -1) continue; const dO = prof(o.m.position);   // [089 · regra 187] caixa atrás da câmera ou fora do quadro não cobre ninguém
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
    // ——— [089] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
    // (J1 · regras 1/53/57 e pedido desta história) DEITADO lê deitado: o desenho do chão com o tronco deitado (th < −0,9) só com a câmera a ≥ 35° de cima (ângulo câmera → ponto
    //   do desenho), o MARCADOR (a pedra sob a cabeça) inteiro no quadro e a CABEÇA encostada nela (centro da cabeça a ≤ 330 px do centro da pedra no desenho)
    if (_chao && CHAO2D.m.visible) { const S0 = ptChao(1300, 1600), dy = cam.position.y - S0.y, ang = Math.atan2(dy, Math.hypot(cam.position.x - S0.x, cam.position.z - S0.z)) * 180 / Math.PI;
      if (_chao.th < -0.9 && ang < 35) res.caixas.push(`DEITADO com a câmera a ${ang.toFixed(0)}° de cima (< 35°)`);
      if (_chao.th < -1.35 && !_chao.ped) { const d = Math.hypot(_chao.cabeca[0] - _chao.pedra[0], _chao.cabeca[1] - _chao.pedra[1]); if (d > 330) res.caixas.push(`DEITADO com a cabeça longe da pedra (${d.toFixed(0)} px)`);
        for (const [dx, dy2] of [[-420, 0], [420, 0], [0, -170], [0, 170]]) { const Q = ptChao(_chao.pedra[0] + dx, _chao.pedra[1] + dy2), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.97 || Math.abs(q[1]) > 0.97) { res.caixas.push('DEITADO: a PEDRA sob a cabeça (o marcador) cortada pela borda'); break; } } }
      // o rosto e o corpo do desenho inteiros no quadro (regra 6)
      for (const [px, py] of [[_chao.cabeca[0], _chao.cabeca[1]], [2380, 1520], [1300, 1800]]) { const Q = ptChao(px, py), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.98 || Math.abs(q[1]) > 0.98) { res.caixas.push(`JACÓ (desenho do chão) cortado pela borda (px ${px | 0},${py | 0})`); break; } } }
    // (A1 · regras 79/186 e pedido) ANJOS: cada anjo visível tem as DUAS asas de pena à vista (filhas do cartão) e, se está no _foco, as pontas das asas dentro do quadro;
    //   nenhum cartão fica, na tela, logo ACIMA da cabeça de outro (o pé de um a menos de 25% da altura acima do topo da cabeça do outro e a menos de meia cabeça de lado)
    for (const k of ANJOS) { if (!cards[k].m.visible) continue; const A = ASAS[k]; if (!A || A.some(a => !visivel(a.m))) res.caixas.push(`ANJO ${k} sem as asas`);
      if (_foco.includes(k)) { const fora = pontasAsas(k).filter(P => { const q = proj(P.x, P.y, P.z); return q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1; }).length; if (fora) res.caixas.push(`ANJO ${k}: ${fora} ponta(s) de asa fora do quadro`); } }
    { const vs = vis.map(([k]) => k);
      for (const a of vs) for (const b of vs) { if (a === b) continue; const Pa = cards[a].m.position, qa = proj(Pa.x, Pa.y, Pa.z), Tb = topoCartao(b), qb = proj(Tb.x, Tb.y, Tb.z), Fb = rostoCartao(b),
          E = Fb.clone().add(V3(0.3 * cards[b].m.scale.x * Math.cos(yawDe(cards[b].m)), 0, -0.3 * cards[b].m.scale.x * Math.sin(yawDe(cards[b].m)))), qf = proj(Fb.x, Fb.y, Fb.z), qe = proj(E.x, E.y, E.z), meia = Math.abs(qe[0] - qf[0]);
        if (qa[1] > qb[1] - 0.02 && qa[1] - qb[1] < 0.5 && Math.abs(qa[0] - qb[0]) < meia) res.caixas.push(`${a} logo ACIMA da cabeça de ${b} na tela (regra 186)`); } }
    // (D1 · regras 20/28) DEUS só como LUZ: nenhum cartão de Deus; no plano do "aparece", depois de 23,3 s, a COLUNA de luz está acesa no alto da escada (≥ 0,6) e a sua base
    //   encosta no último degrau (≤ 0,3 m); nenhuma peça redonda do pool divino (já na [062])
    if (_deus) { if (_t > 23.3 && (!_deus.C.G.visible || _deus.C.o < 0.6)) res.caixas.push('SENHOR "aparece" sem a luz no alto da escada');
      const base = _deus.C.G.position.clone().add(V3(0, -_deus.C.h / 2, 0)); if (_deus.C.o > 0.05 && base.distanceTo(ESC_TOP) > 0.35 && Math.abs(base.y - ESC_TOP.y) > 0.3) res.caixas.push(`LUZ de Deus solta: a base a ${base.distanceTo(ESC_TOP).toFixed(2)} m do topo da escada`); }
    // (O1 · regras 16/32/73/98 e "regra do jato") ÓLEO: o frasco PELA MÃO (alça a ≤ 2,5% da largura da mão de quem segura), o fio SAI da ponta do bico (≤ 1,5% da largura),
    //   CHEGA ao topo da pedra depois da palavra (fim a ≤ 2,5% do alvo), sempre DESCENDO (fim abaixo do começo), e o bico a ≥ 1 largura de cabeça do rosto de quem derrama
    if (_frasco && FRASCO.m.visible) { const { dono } = _frasco, Hm = maoW(dono, _frasco.sd || 1), a = proj(Hm.x, Hm.y, Hm.z), Al = ptAdereco(FRASCO, ...FR_ALCA), b = proj(Al.x, Al.y, Al.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
      if (d > 0.025) res.caixas.push(`FRASCO a ${(d * 100).toFixed(1)}% da largura da mão de ${dono} (regra 16)`);
      const Bc = ptAdereco(FRASCO, ...FR_BICO), F = rostoCartao(dono), qb = proj(Bc.x, Bc.y, Bc.z), qf = proj(F.x, F.y, F.z), E = poseCartao(dono, 450, 292), qe = proj(E.x, E.y, E.z), larg = Math.abs(qe[0] - qf[0]) * 2;
      if (_frasco.derrama !== false && Math.hypot(qb[0] - qf[0], (qb[1] - qf[1]) * H / W) < larg) res.caixas.push('BICO do frasco a menos de uma largura de cabeça do rosto (regra 73)'); }
    if (_oleo) { const i0 = proj(_oleo.ini.x, _oleo.ini.y, _oleo.ini.z), Bc = ptAdereco(FRASCO, ...FR_BICO), b0 = proj(Bc.x, Bc.y, Bc.z), d0 = Math.hypot(i0[0] - b0[0], (i0[1] - b0[1]) * H / W) / 2;
      if (d0 > 0.015) res.caixas.push(`ÓLEO não sai da ponta do bico (${(d0 * 100).toFixed(1)}%)`);
      if (_oleo.fim.y >= _oleo.ini.y - 0.02) res.caixas.push('ÓLEO subindo ou na horizontal (o fio só desce: regra 146)');
      if (_t > 55.95) { const f = proj(_oleo.fim.x, _oleo.fim.y, _oleo.fim.z), g = proj(_oleo.alvo.x, _oleo.alvo.y, _oleo.alvo.z), dd = Math.hypot(f[0] - g[0], (f[1] - g[1]) * H / W) / 2; if (dd > 0.025) res.caixas.push(`ÓLEO não chega ao topo da pedra (${(dd * 100).toFixed(1)}%)`); }
      for (const [k] of vis) { const Fw = rostoCartao(k), fr = 0.24 * cards[k].m.scale.x; for (const P of [_oleo.ini, _oleo.fim]) if (Math.abs(P.y - Fw.y) < fr && Math.hypot(P.x - Fw.x, P.z - Fw.z) < fr) res.caixas.push(`ÓLEO no rosto de ${k}`); } }
    // (C1 · pedido) a PEDRA vira COLUNA: depois de "coluna" (54,76) ela está EM PÉ (giro ≤ 0,08 rad) com a base no chão (≤ 4 cm); antes de "coloca" (53,84), deitada ou nas mãos
    if (_coluna && PEDRA.m.visible) { const Bp = ptAdereco(PEDRA, ...PED_BASE), Tp = ptAdereco(PEDRA, ...PED_TOPO), vv = Tp.clone().sub(Bp), cR = V3(1, 0, 0).applyQuaternion(cam.quaternion), cU = V3(0, 1, 0).applyQuaternion(cam.quaternion), inc = Math.atan2(Math.abs(vv.dot(cR)), vv.dot(cU));   // o giro NO PLANO da imagem (o desenho encara a câmera)
      if (_t > 54.76 && (inc > 0.08 || Bp.y > 0.04)) res.caixas.push(`COLUNA: a pedra não está em pé no chão (giro ${inc.toFixed(2)} rad, base a ${(Bp.y * 100).toFixed(0)} cm)`);
      if (_t > 54.76 && Bp.y < -0.04) res.caixas.push('COLUNA afundada no chão'); }
    // (P1 · regras 16/102) PEDRA sem apoio: visível, fora da mão (sem _segura dela) e fora do chão (base > 4 cm, deitada > 4 cm acima da laje) = parada no ar
    if (PEDRA.m.visible && !_segura.some(s => s.nome === 'pedra')) { const Bp = ptAdereco(PEDRA, ...PED_BASE), Tp = ptAdereco(PEDRA, ...PED_TOPO), y0 = Math.min(Bp.y, Tp.y), apoio = _pedraApoio ?? 0;
      if (y0 > apoio + 0.17) res.caixas.push(`PEDRA solta no ar (y ${y0.toFixed(2)} m, apoio ${apoio.toFixed(2)})`); }
    // (B1 · regra 167) a COLUNA de pedra em primeiro plano nunca cobre ≥ 30% do TRONCO de Jacó (lápide/púlpito)
    if (_coluna && PEDRA.m.visible && !_segura.some(s => s.nome === 'pedra') && cards.jaco.m.visible && cam.position.distanceTo(PEDRA.m.position) < cam.position.distanceTo(cards.jaco.m.position)) { const c = caixaTela([PEDRA.m]); if (c) { let n = 0, d = 0;
        for (let u = 190; u <= 410; u += 22) for (let v = 455; v <= 760; v += 30) { const Q = poseCartao('jaco', u, v), q = proj(Q.x, Q.y, Q.z); n++; if (q[0] > c.x0 + 0.02 && q[0] < c.x1 - 0.02 && q[1] > c.y0 && q[1] < c.y1) d++; }
        if (d / n >= 0.3) res.caixas.push(`PEDRA cobrindo ${(d / n * 100).toFixed(0)}% do tronco de Jacó (lápide/púlpito: regra 167)`); } }
    // (M1 · regra 59) SONHO só DENTRO da moldura: a escada ou um anjo à vista no quadro sem a moldura = ERRO
    { const c = caixaTela([ESCADA]), escVis = c && !c.atras && c.x1 > -1 && c.x0 < 1 && c.y1 > -1 && c.y0 < 1 && cam.position.distanceTo(ESC_TOP) < 60;
      if ((escVis || ANJOS.some(k => cards[k].m.visible)) && !MOLDURA.visible) res.caixas.push('SONHO (escada/anjos) sem a moldura (regra 59)'); }
    // (T1 · regra 154) a mão POUSADA na coluna: a ≤ 3% da largura do ponto de toque (na tela)
    if (_toquePedra && cards.jaco.m.visible) { const Hm = maoW('jaco', -1), a = proj(Hm.x, Hm.y, Hm.z), b = proj(_toquePedra.P.x, _toquePedra.P.y, _toquePedra.P.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
      if (d > 0.03) res.caixas.push(`MÃO na coluna a ${(d * 100).toFixed(1)}% do ponto de toque (> 3%)`); }
    // (J2 · regra 102 no desenho) PEGAR a pedra no desenho do chão: com a pedra nas mãos, as duas mãos desenhadas a ≤ 30 px (do cartão) dos pontos de pega
    if (_chao && _chao.ped && _chao.maos && _chao.arms) for (const [i, sd] of [[0, -1], [1, 1]]) { const [u, v] = bracoPos(_chao.arms, sd).mao, [tu, tv] = _chao.maos[i]; if (Math.hypot(u - tu, v - tv) > 30) res.caixas.push(`PEDRA no colo sem a mão ${sd < 0 ? 'esquerda' : 'direita'} nela (${Math.hypot(u - tu, v - tv).toFixed(0)} px)`); }
    // (A · regra 173) APONTAR para a coluna: entre 'desde' e 'ate' a mão fica na linha ombro → alvo (desvio ≤ 30°), com a palma aberta para cima
    if (_apontaCol && _t >= _apontaCol.desde && _t <= _apontaCol.ate && _pose[_apontaCol.k]) { const { k, sd, P } = _apontaCol, b = bracoPos(_pose[k].arms, sd), [ua, va] = uvVis(k, P), a1 = Math.atan2(b.mao[0] - b.sh[0], b.mao[1] - b.sh[1]), a2 = Math.atan2(ua - b.sh[0], va - b.sh[1]);
      let d = Math.abs(a1 - a2) * 180 / Math.PI; if (d > 180) d = 360 - d; if (d > 30) res.caixas.push(`APONTAR: a mão de ${k} sai ${d.toFixed(0)}° da linha ombro → coluna (> 30°)`); if (!_pose[k].concha) res.caixas.push(`APONTAR: ${k} sem a palma aberta`); }
    // (W · regra 48, revisão 2) o cotovelo de cada braço fica do MESMO lado do segmento ombro–mão do começo ao fim do PLANO (mesmo passando pelo braço esticado)
    { if (!_cotPlano || _cotPlano.cena !== _cena || _t < _cotPlano.t - 1e-6) _cotPlano = { cena: _cena, t: _t, lados: {}, err: {} };
      _cotPlano.t = _t;
      for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || ELENCO[k].luz) continue;
        for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), fora = (b.cot[0] - b.sh[0]) * sd, id = k + sd;
          // o cotovelo para FORA ou para DENTRO do ombro: VIRAR E VOLTAR (duas trocas em < 0,8 s com a mão andando < 120 px) = "braço quebrado"; uma passagem só, levada pela mão, não conta
          if (Math.abs(fora) > 25) { const sg = Math.sign(fora), A = _cotPlano.lados[id] || (_cotPlano.lados[id] = { sg, trocas: [] });
            if (A.sg !== sg) { const tr = { t: _t, mao: b.mao.slice() }, P = A.trocas[A.trocas.length - 1]; A.sg = sg; A.trocas.push(tr);
              if (P && _t - P.t < 0.8 && Math.hypot(tr.mao[0] - P.mao[0], tr.mao[1] - P.mao[1]) < 120) A.erro = `COTOVELO de ${k} (${sd < 0 ? 'esquerdo' : 'direito'}) vira e volta em ${(_t - P.t).toFixed(2)} s DENTRO do plano (regra 48)`; }
            if (A.erro && _t - A.trocas[A.trocas.length - 1].t < 0.5) res.caixas.push(A.erro); } } } }
    // (E · regras 81/192, revisão 2) a EXPRESSÃO (sobrancelha e boca) é a mesma dos dois lados do corte: comparada no snapshot do jump cut
    // ——— [089 revisão] regras 192/193 (cada uma com caso em testeQuebra que PRECISA falhar) ———
    // (J · regras 78/81/130/192, de 090) JUMP CUT no corte: o mesmo personagem entre o último quadro de um plano e o primeiro do seguinte com < 15% de diferença de tamanho
    //   E < 10% de deslocamento = ERRO (a menos que o fundo E o ângulo mudem claramente); e as MÃOS não saltam no corte (> 70 px no desenho = ERRO). O desenho do chão de
    //   Jacó entra como 'jacoChao' (corpo medido pelos pontos do desenho: topo da cabeça, rosto, pés, pé da coberta)
    { const fw = cam.getWorldDirection(new THREE.Vector3()), snap = { t: _t, cena: _cena, pos: cam.position.clone(), fw, foco: {} };
      for (const q of res.foco) { if (q.invisivel) continue; const po = _pose[q.k]; snap.foco[q.k] = { alt: q.alt, cx: (q.xmin + q.xmax) / 2, cy: q.yTopo, e: po ? rostoDe(po.e) : null, maos: po && po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null }; }
      if (_chao && CHAO2D.m.visible) { const pts = [cardChao(300, 150, _chao.th), cardChao(300, 292, _chao.th), [2380, 1520], [1300, 1800], [_chao.pedra[0], _chao.pedra[1]]].map(([x, y]) => { const Q = ptChao(x, y); return proj(Q.x, Q.y, Q.z); });
        const ys = pts.map(q => q[1]), xs = pts.map(q => q[0]); snap.foco.jacoChao = { alt: (Math.max(...ys) - Math.min(...ys)) / 2, cx: (Math.min(...xs) + Math.max(...xs)) / 2, cy: Math.max(...ys), e: rostoDe(_chao.e), maos: _chao.arms0 ? [-1, 1].map(sd => bracoPos(_chao.arms0, sd).mao) : null }; }
      const a = _jcAnt;
      if (!(a && Math.abs(_t - a.t) <= 0.001)) { const err = [];
        if (a && a.cena !== _cena && _t - a.t > 0.001 && _t - a.t < 0.05) { const ang = Math.acos(clamp(a.fw.dot(fw), -1, 1)) * 180 / Math.PI, fundo = a.pos.distanceTo(cam.position) > 30;
          for (const k of Object.keys(snap.foco)) { const A = a.foco[k], Bq = snap.foco[k]; if (!A) continue; const dAlt = Math.abs(Bq.alt - A.alt) / Math.max(A.alt, Bq.alt), dPos = Math.hypot((Bq.cx - A.cx) / 2, (Bq.cy - A.cy) / 2);
            if (dAlt < 0.15 && dPos < 0.10 && !(ang > 20 && fundo)) err.push(`JUMP CUT de ${k} no corte ${a.cena} → ${_cena} (tamanho ${(dAlt * 100).toFixed(0)}%, deslocamento ${(dPos * 100).toFixed(0)}%)`);
            if (A.e && Bq.e && A.e !== Bq.e) err.push(`EXPRESSÃO salta no corte ${a.cena} → ${_cena}: ${k} de '${A.e}' para '${Bq.e}' (regras 81/192)`);
            if (A.maos && Bq.maos) for (const i of [0, 1]) { const d = Math.hypot(A.maos[i][0] - Bq.maos[i][0], A.maos[i][1] - Bq.maos[i][1]); if (d > 70) err.push(`POSE salta no corte ${a.cena} → ${_cena}: mão ${i ? 'direita' : 'esquerda'} de ${k} anda ${d.toFixed(0)} px (regra 81)`); } }
          // (P · regra 102) o FRASCO não muda de estado no corte (na pedra ↔ na mão): a pegada e o pouso acontecem DENTRO de um plano
          if (a.frasco && _frascoEst && a.frasco !== _frascoEst) err.push(`FRASCO ${a.frasco === 'mao' ? 'some da mão' : 'aparece na mão'} no corte ${a.cena} → ${_cena} (pegar/pousar no mesmo plano: regra 102)`); }
        _jcAnt = { ...snap, frasco: _frascoEst, err }; res.caixas.push(...err); }
      else res.caixas.push(...a.err); }
    // (R · regras 105/189/193) ROSTO coberto vale para TODOS os cartões visíveis (não só o _grupo): o rosto de quem está atrás não cai na cabeça de quem está na frente
    { const vs = vis.map(([k]) => k).filter(k => !ELENCO[k].luz);
      for (const a of vs) for (const b of vs) { if (a === b) continue; const da = cam.position.distanceTo(cards[a].m.position), db = cam.position.distanceTo(cards[b].m.position); if (da >= db) continue;
        const pc = (k, dv, r) => { const F = rostoCartao(k, 0, dv), q = proj(F.x, F.y, F.z), m = cards[k].m, an = yawDe(m), G = F.clone().add(V3(r * m.scale.x * Math.cos(an), 0, -r * m.scale.x * Math.sin(an))), qg = proj(G.x, G.y, G.z); return [q, Math.hypot((qg[0] - q[0]) * W / 2, (qg[1] - q[1]) * H / 2)]; };
        const [qa, ra] = pc(a, -40, 0.27), [qb, rb] = pc(b, 10, 0.16), d = Math.hypot((qa[0] - qb[0]) * W / 2, (qa[1] - qb[1]) * H / 2);
        if (d < ra + rb) res.caixas.push(`ROSTO de ${b} coberto pela cabeça de ${a} (regra 193: ${d.toFixed(0)} px < ${(ra + rb).toFixed(0)})`); } }
    // (193) todos os rostos visíveis (para o clareamento medido no AUDIT, também de figurantes)
    res.todos = vis.filter(([k]) => !ELENCO[k].luz).map(([k, c]) => { const Fw = rostoCartao(k), F = proj(Fw.x, Fw.y, Fw.z), dF = cam.position.distanceTo(c.m.position); return { k, F: [F[0], F[1]], rr: 0.25 * c.m.scale.x / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) }; });
    // (K · regra 57/53) AJOELHADO só com as SOLAS à mostra (o marcador) — a câmera alta já está na [052]
    for (const [k] of vis) { const po = _pose[k] || {}; if ((po.aj || 0) > 0.5 && !po.solas) res.caixas.push(`${k} ajoelhado sem as solas (regra 53)`); }
    // (C · pedido da revisão) a COLUNA de pedra, quando aparece num plano aberto, fica a ≥ 5% das bordas
    if (_coluna && PEDRA.m.visible) { const c = caixaTela([PEDRA.m]); if (c && !c.atras && c.x1 > -1 && c.x0 < 1 && (c.x0 < -0.9 || c.x1 > 0.9)) res.caixas.push(`COLUNA colada na borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)})`); }
    // (F2 · regra 16) o FRASCO fora da mão está POUSADO na pedra baixa (o fundo dele a ≤ 4 cm do topo dela)
    if (FRASCO.m.visible && _frascoEst === 'cinto' && cards.jaco.m.visible) { const a = ptAdereco(FRASCO, ...FR_ALCA), b = cintoW(), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z), d = Math.hypot(qa[0] - qb[0], (qa[1] - qb[1]) * H / W) / 2; if (d > 0.025) res.caixas.push(`FRASCO solto (a ${(d * 100).toFixed(1)}% do cinto)`); }
    // (D2 · regras 134/179/16) "DÉCIMA PARTE": no insert, na palavra, os 10 sacos à vista, separados (sem sobreposição) e com ≥ 3% da altura; o que vai para a coluna anda PELA MÃO
    if (_decima) { const bs = _decima.caixas, n = bs.length; if (_t >= 75.45 && _t <= 75.9) { if (n !== 10) res.caixas.push(`DÉCIMA: ${n} itens na tela (precisa 10)`);
        for (const b of bs) if (b[3] - b[1] < 0.03 * 1920) { res.caixas.push(`DÉCIMA: item pequeno (${((b[3] - b[1]) / 19.2).toFixed(1)}% < 3%)`); break; }
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const A = bs[i], Bq = bs[j]; if (A[0] < Bq[2] && Bq[0] < A[2] && A[1] < Bq[3] && Bq[1] < A[3]) { res.caixas.push('DÉCIMA: itens sobrepostos'); i = n; break; } } }
      if (_decima.anda && Math.hypot(_decima.mao[0] - _decima.saco[0], _decima.mao[1] - _decima.saco[1]) > 40) res.caixas.push(`DÉCIMA: o saco anda sem a mão (${Math.hypot(_decima.mao[0] - _decima.saco[0], _decima.mao[1] - _decima.saco[1]).toFixed(0)} px)`); }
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
const cortado = obj => { const b = new THREE.Box3().setFromObject(obj); if (b.isEmpty()) return false; let den = 0, fo = 0; const M = MOLDURA.visible ? 0.92 : 1;   // [089 revisão] com a moldura, a borda útil é a de dentro dela
  let in1 = 0; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] < 1 && Math.abs(q[0]) <= M && Math.abs(q[1]) <= M) den++; else fo++; if (q[2] < 1 && Math.abs(q[0]) <= 1.05 && Math.abs(q[1]) <= 1.05) in1++; }
  return (den > 0 && fo > 0) || (M < 1 && den === 0 && in1 > 0); };
// [077 revisão · regra 68] nuvens E cenário (pedras, arbustos, árvores) cortados na borda saem do plano INTEIRO (decidido com a câmera do 1º, do meio e do último quadro)
function nuvensDoPlano() { if (!_camSpec || TESTE === 'nuvemCortada') return; const key = _cena;
  if (!_nuvCache[key]) { const fora = new Set(), cen = new Set();
    for (const tt of [0, 1, 2, 3, 4, 5, 6].map(i => i < 6 ? _camSpec.a + (_camSpec.b - _camSpec.a) * i / 6 : _camSpec.b - 1e-3)) { _camSpec.f(tt);   // [089 revisão] 7 amostras (câmera em movimento: regra 165)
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
const SEED = { jaco: 1, anjo1: 11, anjo2: 3, anjo3: 5, anjo4: 7, f4: 43, f5: 47, n1: 59, n2: 61, n3: 67, n4: 71 };
// ——— [089 · regra 111] TABELA DE LUMINÂNCIA por ambiente (brilho médio do quadro, medido no render pela AUDIT; vizinhos no tempo com |Δ| ≤ 30 em 0,5 s):
//     pôr do sol ~110 · crepúsculo ~100 · noite ~85 · sonho (lilás, moldura) ~100 · manhã ~120 — as passagens de lugar e de hora passam por tons intermediários ———
Object.assign(AMB, {
  porDoSol: { top: '#4a3a8a', hor: '#ff9a50', hs: '#ffc8a0', hg: '#5a3a40', hi: 1.55, kc: '#ff9a58', ki: 1.25, luz: '#ffe4d4', fog: '#d08868', nuv: '#ffa878' },
  crepusculo: { top: '#3a3a8a', hor: '#e88a6a', hs: '#e8b8b8', hg: '#4a3a50', hi: 1.45, kc: '#ff9a7a', ki: 1.05, luz: '#f4dcdc', fog: '#a87888', nuv: '#e8a0a0' },
  noite: { top: '#2c4088', hor: '#7a90d0', hs: '#b8c8f4', hg: '#3a3a5a', hi: 1.75, kc: '#b0c0f4', ki: 1.15, luz: '#e4eaff', fog: '#5a6aa8', nuv: '#5a6aa0' },
  sonho: { top: '#5a4aa8', hor: '#e0a8d0', hs: '#f2e4ff', hg: '#5a5a7a', hi: 1.25, kc: '#ffe4f4', ki: 0.95, luz: '#f4ecff', fog: '#c0a8d8', nuv: '#fff0f8' },
  sonhoN: { top: '#2a2a78', hor: '#8a6ab8', hs: '#e0d0ff', hg: '#4a4070', hi: 1.45, kc: '#e8d0ff', ki: 1.0, luz: '#efe6ff', fog: '#5a4a88', nuv: '#9a8ac8' },
  aurora: { top: '#2a3a8a', hor: '#e89a8a', hs: '#e8d0d8', hg: '#4a4a5a', hi: 1.6, kc: '#ffc8a8', ki: 1.2, luz: '#f8e8e8', fog: '#a890a8', nuv: '#f0b8b8' },
  manha: { top: '#3a6cc0', hor: '#bcd4ec', hs: '#f0e6d4', hg: '#5a5840', hi: 1.5, kc: '#ffe4bc', ki: 1.25, luz: '#f2e8d8', fog: '#c8d0d0', nuv: '#f4f4f4' },
});
// palavras-chave e instantes de AÇÃO (regras 66/108/122/158/172/187): NUNCA pisca dentro de [início − 0,3; fim + 0,3] de qualquer palavra de 4+ letras,
//   nem a ±0,3 s de um instante de AÇÃO, nem nos primeiros 0,2 s de um plano
const KEYS_I = [[0.081, 0.321], [0.401, 0.641], [0.801, 1.361], [1.441, 1.628], [1.801, 2.161], [2.561, 2.801], [3.321, 3.521], [3.601, 4.241], [4.321, 4.481], [4.721, 4.881], [4.961, 5.441], [5.601, 5.841], [6.481, 6.561], [6.641, 7.281], [7.361, 7.521], [7.961, 8.161], [8.441, 8.601], [8.761, 9.841], [10.281, 10.721], [11.121, 12.081], [12.521, 13.041], [13.281, 13.441], [13.801, 14.161], [14.241, 14.721], [14.961, 15.521], [15.761, 16.054], [16.108, 16.561], [17.761, 18.081], [18.241, 18.561], [18.801, 19.121], [19.201, 19.281], [19.481, 19.601], [19.721, 20.001], [20.081, 20.321], [20.521, 20.721], [20.881, 21.681], [22.108, 22.401], [22.561, 22.801], [22.881, 23.441], [23.761, 24.241], [24.321, 25.121], [25.201, 25.361], [25.521, 25.761], [26.041, 26.161], [26.441, 26.881], [28.281, 28.921], [29.281, 29.681], [30.041, 30.161], [30.241, 30.961], [31.161, 31.841], [31.961, 32.081], [32.241, 32.481], [32.881, 33.761], [34.321, 34.961], [35.361, 35.681], [36.001, 36.241], [36.481, 37.121], [37.281, 37.521], [38.161, 38.401], [38.841, 39.761], [39.881, 40.081], [40.201, 40.561], [40.841, 41.334], [41.388, 41.601], [41.841, 42.481], [42.681, 42.801], [43.361, 44.001], [44.241, 44.481], [44.534, 44.641], [44.801, 44.961], [45.601, 46.321], [46.481, 46.641], [46.721, 46.881], [47.041, 47.201], [47.481, 48.241], [48.761, 49.281], [49.361, 49.601], [49.841, 50.201], [51.441, 51.681], [51.841, 52.081], [52.481, 52.641], [52.721, 53.761], [53.841, 54.081], [54.481, 54.641], [54.761, 55.441], [55.494, 55.841], [55.921, 56.081], [56.361, 56.641], [57.041, 57.201], [57.361, 57.441], [57.708, 57.921], [58.961, 59.601], [59.681, 59.761], [59.841, 60.001], [60.561, 60.801], [60.881, 61.041], [61.121, 61.361], [61.521, 62.561], [63.201, 63.521], [63.841, 64.641], [64.881, 65.121], [65.321, 65.921], [66.161, 66.801], [67.241, 67.601], [67.761, 68.081], [68.401, 68.641], [69.641, 70.001], [70.881, 71.601], [71.761, 71.921], [72.081, 72.401], [72.601, 72.801], [73.081, 73.601], [73.961, 74.161], [74.401, 74.721], [74.961, 75.281], [75.481, 75.841], [75.921, 76.801], [77.001, 77.281], [77.321, 77.641], [78.081, 78.321], [78.401, 78.881], [78.921, 79.281], [79.361, 79.441], [79.521, 79.841], [80.161, 80.561], [80.641, 80.721], [81.081, 81.361], [81.481, 81.681], [81.761, 82.161], [82.281, 82.481], [82.801, 83.121], [83.321, 83.601], [84.001, 84.401]];
const KEYS = KEYS_I.map(x => x[0]), ACOES = [5.2, 6.4, 7.6, 7.96, 8.9, 11.3, 12.7, 13.3, 22.9, 32.9, 35.4, 38.84, 40.4, 41.4, 42.0, 44.24, 47.48, 50.0, 52.48, 54.32, 54.76, 55.92, 57.36, 58.96, 61.12, 63.2, 64.88, 66.16, 67.24, 68.4, 70.68, 72.08, 74.96, 79.52];
const CORTES = [0, 4.30, 7.32, 9.86, 12.10, 13.76, 17.46, 21.70, 25.16, 31.00, 33.80, 37.20, 39.84, 42.60, 46.40, 49.34, 51.40, 53.80, 55.46, 57.00, 59.62, 62.58, 64.66, 67.00, 69.62, 73.62, 76.84, 80.62];
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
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
// ═════════ [089] posições, poses e luzes de cada cena ═════════
const DIR = { viagem: 1 };   // [regra 104] Jacó viaja SEMPRE da esquerda para a direita (Berseba → Harã), no 01, no 02 e no 27
let _deus = null, _frasco = null, _coluna = false, _pedraApoio = null, _toquePedra = null;
const ANJOS = ['anjo1', 'anjo2', 'anjo3', 'anjo4'];
// ═════════ [089] as ASAS dos anjos (de 073: asa de PENA, regra 79; só o par de cima, aberto para os lados, atrás do cartão). Filhas do cartão: giram com ele ═════════
const asaTx = (() => { const c = canvas(512, 256), g = c.getContext('2d');
  const raiz = [24, 120], pena = (a, L, w, cor) => { g.save(); g.translate(...raiz); g.rotate(a); g.beginPath(); g.moveTo(0, -w * 0.5); g.quadraticCurveTo(L * 0.55, -w * 1.05, L - w * 0.5, -w * 0.45);
    g.arc(L - w * 0.5, 0, w * 0.5, -Math.PI / 2, Math.PI / 2); g.quadraticCurveTo(L * 0.55, w * 1.05, 0, w * 0.5); g.closePath(); g.fillStyle = cor; g.fill(); g.lineWidth = 7; g.strokeStyle = '#c08a2a'; g.stroke();
    g.beginPath(); g.moveTo(L * 0.15, 0); g.lineTo(L - w * 0.7, 0); g.lineWidth = 3; g.strokeStyle = 'rgba(200,150,70,.6)'; g.stroke(); g.restore(); };
  for (let i = 0; i < 7; i++) pena(-0.36 + i * 0.12, 470 - i * 42, 44, i % 2 ? '#fff6e2' : '#fff0d0');
  for (let i = 0; i < 5; i++) pena(-0.3 + i * 0.13, 260 - i * 22, 52, '#fffaf0');
  g.beginPath(); g.ellipse(70, 112, 70, 44, -0.2, 0, 7); g.fillStyle = '#fffcf6'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#c08a2a'; g.stroke();
  return tex(c); })();
const asaMat = new THREE.MeshBasicMaterial({ map: asaTx, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, fog: false });
function mkAsa(L) { const geo = new THREE.PlaneGeometry(L, L / 2); geo.translate(L / 2 - L * 24 / 512, L / 2 * (8 / 256), 0); return new THREE.Mesh(geo, asaMat); }
const ASAS = {};
for (const k of ANJOS) { const A = []; for (const s of [1, -1]) { const pv = new THREE.Object3D(); pv.position.set(s * 0.14, 1.06, -0.03); pv.scale.x = s; const m = mkAsa(0.8); pv.add(m); cards[k].m.add(pv); A.push({ nome: 'cima', s, pv, m, L: 0.8 }); } ASAS[k] = A; }
function asas(k, t, { aberta = 0.5, fase = 0, vel = 5, amp = 9 } = {}) { const bate = Math.sin(t * vel + fase);
  for (const a of ASAS[k]) { const ang = (lerp(48, 30, aberta) + amp * bate) * Math.PI / 180; a.pv.rotation.z = a.s > 0 ? ang : -ang; } }
function pontasAsas(k) { const out = []; for (const a of ASAS[k]) { a.pv.updateMatrixWorld(true); for (const [x, y] of [[a.L * 0.93, -0.06 * a.L], [a.L * 0.75, 0.04 * a.L], [a.L * 0.5, 0.2 * a.L], [a.L * 0.5, -0.2 * a.L]]) out.push(a.pv.localToWorld(V3(x, y, 0))); } return out; }
// a LUZ do Senhor no alto da escada: coluna larga que desce de FORA do quadro até o último degrau, com a poça (regras 28/41/103); e a coluna sobre Jacó dormindo (regras 61/91/98)
const CIL_D = mkCil(1.1, 40, '#ffe090', '#fff4d8', 0.3, 0.08), POCA_D = mkPoca(); CIL_D.poca = POCA_D;
const CIL_J = mkCil(1.3, 40, '#ffe090', '#fff4d8', 0.26, 0.07), POCA_J = mkPoca(); CIL_J.poca = POCA_J;
CILS.push(CIL_D, CIL_J); CIL_D.chao = ESC_TOP.y;   // a luz do Senhor encosta no ÚLTIMO DEGRAU (a sua "chão"), com a poça nele
// as poças de luz que se ESPALHAM pelo chão ("vai se espalhar pra todo lado") — chatas no chão, alfa zero na borda (regra 140)
const ESPALHA = Array.from({ length: 10 }, () => mkPoca());
// poses
const ikBaixo = (sd, u, v) => { const r = [1, -1].map(q => ikRamo(sd, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO_O, ...x }, sd).cot[1]); return c[0] >= c[1] ? r[0] : r[1]; };
const tuDe = (Bp, k) => ({ ...angMix(SOLTO_O, Bp, k), ...(k > 0.5 && Bp.concha ? { concha: Bp.concha } : {}) });
const TU_R2 = { ...SOLTO_O, ...ikBaixo(1, 505, 556), concha: 'd' };
const TU_L2 = { ...SOLTO_O, ...ikBaixo(-1, 40, 570), concha: 'e' };   // [regras 58/75/176] o braço esquerdo estendido à altura do peito, palma PARA CIMA (pêndulo: tuDe)
const ABRE_A = { ...ikBaixo(-1, 100, 545), ...ikBaixo(1, 500, 545), concha: true };
const abre = k => ({ ...angMix(SOLTO_O, ABRE_A, k), ...(k > 0.5 ? { concha: true } : {}) });
// o espelho de um adereço (o frasco na mão ESQUERDA: a alça à direita, o bico para a esquerda)
function espelha(A) { A.m.scale.x = -1; A.m.updateMatrixWorld(); }
// a posição do adereço tal que o pixel (px, py) caia em Wp, com giro rot (rad, anti-horário na tela) e espelho opcional
function ancoraRot(A, px, py, Wp, luzc, estado = '', rot = 0, esp = false) { poeAdereco(A, Wp, luzc, estado, rot); if (esp) espelha(A); const Q = ptAdereco(A, px, py); A.m.position.add(Wp.clone().sub(Q)); A.m.updateMatrixWorld(); return A; }
// walk que termina com as pernas juntas (sin = 0) em ts: n meias-passadas inteiras entre t0 e ts (sem troca de pose no corte: regra 2)
const passoAte = (t, t0, ts, n) => t < ts ? { walk: Math.PI * n * clamp((t - t0) / (ts - t0)), bob: -Math.abs(Math.sin(Math.PI * n * clamp((t - t0) / (ts - t0)))) * 0.012 } : {};

// ═════════ [089 revisão] ajoelhar para pegar a pedra do chão, a pedra baixa do frasco e o insert da "décima parte" ═════════
const rostoDe = e => e ? (OLHOS_FALA[e] || e) : null;   // a expressão de base (a fala* tem os olhos e as sobrancelhas da sua base: regra 11)
let _jcAnt = null, _frascoEst = null, _decima = null, _apontaCol = null, _cotPlano = null;
const PT_E = [176, 110], PT_D = [176, 390], PT_M = [176, 250], PT_R = [176, 330], PC_E = [150, 32], PC_D = [150, 470];   // PT: borda de cima da pedra deitada; PC: perto das PONTAS (carregar no peito com as mãos para fora dos ombros: nada de antebraços em X)   // as pegas da pedra DEITADA pela borda de CIMA (girada +90°: a borda da direita do desenho vira a de cima)
// a mão no ponto Wp com o cartão ajoelhado aj (o desenho desce 210·aj): ramo do cotovelo colado (regras 4/82)
const RAMO_PEDRA = {};   // [089 revisão 2 · regra 48] o ramo do cotovelo de quem carrega a pedra é FIXO (o da pose de peito, cotovelo colado), em todo plano com a pedra
const ramoPedra = sd => { if (RAMO_PEDRA[sd] === undefined) RAMO_PEDRA[sd] = ramoBaixo(sd, 300 + sd * 175, 505); return RAMO_PEDRA[sd]; };   // [revisão 3] mão na PONTA da pedra (por fora do ombro), cotovelo embaixo do lado dele: nada cruza o meio
const maoAj = (k, sd, Wp, aj) => { const [u, v] = uvVis(k, Wp); return ikRamo(sd, u, v - 210 * aj, ramoPedra(sd)); };
function retaAj(k, sd, Wp, kk, aj) { const [u1, v1] = uvVis(k, Wp), vv = v1 - 210 * aj, [u0, v0] = bracoPos(SOLTO_O, sd).mao; return ikRamo(sd, lerp(u0, u1, kk), lerp(v0, vv, kk), ramoPedra(sd)); }   // o ALVO da mão interpolado (regra 5), o ramo fixo (regra 48)
const ramoBaixo = (sd, u, v) => { const [a, b] = [1, -1].map(q => bracoPos({ ...SOLTO_O, ...ikRamo(sd, u, v, q) }, sd).cot[1]); return a >= b ? 1 : -1; };
// a pedra baixa (um toco de pedra parda, topo chato a 0,72 m) onde o frasco espera: atrás e à esquerda de Jacó, entre ele e a coluna. Existe só nos planos da manhã (regra 181)
const ROCHA_F = { x: COL.x + 0.22, z: COL.z - 0.55, topo: 0.72 }; ROCHA_F.P = V3(ROCHA_F.x, ROCHA_F.topo + 0.004, ROCHA_F.z);
ROCHA_F.m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.4, 0), toon('#7a6450')), ROCHA_F.x, ROCHA_F.topo - 0.36, ROCHA_F.z, 0.03); ROCHA_F.m.scale.set(1.15, 0.9, 0.85); ROCHA_F.m.rotation.y = 0.5; ROCHA_F.m.visible = false;
// [089 revisão 2] a pedra baixa SAIU (lia como lâmpada mágica atrás da coluna e sumia no corte): o frasco anda pendurado no cinto de Jacó   // como todo cenário: cortada na borda, sai do plano inteiro (regra 68) — e o frasco junto
function rochaF() { ROCHA_F.m.visible = true; }
const FR_CINTO = [166, 640];   // a alça do frasco presa ao cinto, do lado esquerdo, onde a mão esquerda solta já passa (px do cartão)
const cintoW = () => atras(poseCartao('jaco', ...FR_CINTO), 0.03);   // [revisão 3] preso mais ALTO e ATRÁS, na borda do manto (o corpo cobre metade)
function frascoNaPedra() { }   // (mantida vazia: o frasco não fica mais em pedra nenhuma)
function frascoCinto() { ancoraRot(FRASCO, ...FR_ALCA, cintoW(), L_atual, '', 0, true); _frascoEst = 'cinto'; }
let L_atual = '#ffffff';
// o INSERT da décima parte: tela inteira desenhada (de 086: fundoIns/tuboIns/bolaIns, regras 127/177): o chão de terra, o pé da coluna à esquerda, DEZ saquinhos de grão
//   (o desenho aprovado desenhaSacoGrao) em duas fileiras de cinco, e o braço de Jacó que leva o décimo até a coluna
const INS_PX = 2 * 0.5 * Math.tan(17 * Math.PI / 180) / 1920;
const INS = mkAdereco(1080, 1920, () => {}, INS_PX);
INS.m.material.depthTest = false; INS.m.material.fog = false; INS.m.renderOrder = 30;
const tuboIns = (g, pts, w, cor) => { g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.lineWidth = w + 22; g.strokeStyle = INK; g.stroke(); g.lineWidth = w; g.strokeStyle = cor; g.stroke(); };
const bolaIns = (g, x, y, rx, ry, cor, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fillStyle = cor; g.fill(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke(); };
const SACO_S = 0.96, SACO_OFF = canvas(230, 250);
{ const o = SACO_OFF.getContext('2d'); desenhaSacoGrao(o); }
const SACO_BOCA = [110, 30];   // a boca amarrada (onde a mão pega), px do desenho do saco
const slotSaco = i => [50 + (i % 5) * 200, 1150 + Math.floor(i / 5) * 250];   // canto de cima à esquerda de cada saco na tela
function desenhaDecima(g, t) { const W2 = 1080, H2 = 1920, gr = g.createLinearGradient(0, 0, 0, H2); gr.addColorStop(0, '#9a8058'); gr.addColorStop(1, '#8a704a'); g.fillStyle = gr; g.fillRect(0, 0, W2, H2);
  g.save(); g.filter = 'blur(18px)'; for (let i = 0; i < 26; i++) { g.fillStyle = i % 2 ? 'rgba(120,96,64,.55)' : 'rgba(176,150,110,.5)'; g.beginPath(); g.ellipse(rnd(i * 7) * W2, rnd(i * 13) * H2, 40 + rnd(i) * 70, 20 + rnd(i * 3) * 30, 0, 0, 7); g.fill(); } g.restore();
  // o pé da coluna (a MESMA pedra, parda, o topo molhado fora do quadro), à esquerda
  g.fillStyle = 'rgba(60,44,28,.35)'; g.beginPath(); g.ellipse(560, 1020, 220, 42, 0, 0, 7); g.fill();
  pintaPedra(g, 380, 130, 1.8, 0);
  // o saco que anda: da fileira (índice 9) por BAIXO da fileira até o pé da coluna
  const ka = ease(t, 75.25, 75.45), kb = clamp((t - 75.5) / 0.7), kr = ease(t, 76.35, 76.8), s0 = slotSaco(4), dest = [705, 880];
  const via = [[s0[0], s0[1]], [s0[0], 950], [dest[0], 935], [dest[0], dest[1]]], segs = [0, 0.5, 0.85, 1], f = sm(kb);   // o 5º da fileira de cima sobe direto para o pé da coluna (nada acima dele: sem sobreposição)
  let sp = via[0]; for (let i = 0; i < 3; i++) if (f >= segs[i] && f <= segs[i + 1]) { const q = (f - segs[i]) / (segs[i + 1] - segs[i]); sp = [lerp(via[i][0], via[i + 1][0], q), lerp(via[i][1], via[i + 1][1], q)]; } if (f >= 1) sp = dest;
  const caixas = [];
  for (let i = 0; i < 10; i++) { const [x, y] = i === 4 ? sp : slotSaco(i); g.drawImage(SACO_OFF, x, y, 230 * SACO_S, 250 * SACO_S); caixas.push([x + 24 * SACO_S, y + 20 * SACO_S, x + 198 * SACO_S, y + 232 * SACO_S]); }
  // o braço de Jacó: manga marrom vindo de baixo à direita, o punho e a mão ABERTA com os dedos sobre a boca do saco (nunca punho fechado: regra 159)
  const boca = [sp[0] + SACO_BOCA[0] * SACO_S, sp[1] + SACO_BOCA[1] * SACO_S], fora = [1260, 400];   // o braço entra pela DIREITA, por cima da fileira (não cobre os sacos)
  let H = f > 0 || ka >= 1 ? boca : [lerp(fora[0], boca[0], ka), lerp(fora[1], boca[1], ka)];
  if (kr > 0) H = [lerp(boca[0], fora[0], kr), lerp(boca[1] - 20, fora[1], kr)];
  const pele = ELENCO.jaco.pele, manto = ELENCO.jaco.manto, dx0 = 0, dx = H[0] - fora[0], dy = H[1] - fora[1], Ln = Math.hypot(dx, dy) || 1, ux = dx / Ln, uy = dy / Ln, Wr = [H[0] - ux * 120, H[1] - uy * 120];
  if (ka > 0) { tuboIns(g, [fora, Wr], 150, manto); tuboIns(g, [Wr, [H[0] - ux * 40, H[1] - uy * 40]], 74, pele); bolaIns(g, H[0] - ux * 20, H[1] - uy * 20, 62, 46, pele, Math.atan2(uy, ux));
    for (let q = 0; q < 4; q++) { const a = [H[0] + uy * (-36 + q * 24), H[1] - ux * (-36 + q * 24)], b = [a[0] + ux * 52, a[1] + uy * 52]; tuboIns(g, [a, b], 22, pele); } }
  _decima = { caixas, anda: kb > 0 && kb < 1 && kr <= 0, mao: H, saco: boca }; }
function insertDecima(t, cor) { const A = INS; A.g.clearRect(0, 0, 1080, 1920); desenhaDecima(A.g, t); A.t.needsUpdate = true; A.key = null;
  A.m.visible = true; A.m.position.copy(cam.position).add(V3(0, 0, -0.5).applyQuaternion(cam.quaternion)); A.m.quaternion.copy(cam.quaternion); A.m.material.color.set('#ffffff'); A.m.updateMatrixWorld(); }

// [089 · regras 4/82/133] carregar a pedra À FRENTE do corpo com os COTOVELOS COLADOS (o ramo do cotovelo mais perto do meio do corpo), nunca para fora (mão na cintura)
const ikDentro = (sd, u, v) => { const r = [1, -1].map(q => ikRamo(sd, u, v, q)), c = r.map(x => Math.abs(bracoPos({ ...SOLTO_O, ...x }, sd).cot[0] - 300)); return c[0] <= c[1] ? r[0] : r[1]; };
const maoDentro = (k, sd, Wp) => { const [u, v] = uvVis(k, Wp); return ikDentro(sd, u, v); };
const ramoDentro = (sd, u, v) => { const [a, b] = [1, -1].map(q => Math.abs(bracoPos({ ...SOLTO_O, ...ikRamo(sd, u, v, q) }, sd).cot[0] - 300)); return a <= b ? 1 : -1; };
// a mão sai do braço solto em LINHA RETA até o ponto Wp, com o ramo do cotovelo do DESTINO fixo do primeiro ao último quadro (regras 5/48): o cotovelo fica colado
function retaBaixo(k, sd, Wp, kk) { const [u1, v1] = uvVis(k, Wp), [u0, v0] = bracoPos(SOLTO_O, sd).mao, [ra, rb] = [1, -1].map(q => bracoPos({ ...SOLTO_O, ...ikRamo(sd, u1, v1, q) }, sd).cot[1]), r = ra >= rb ? 1 : -1;
  return ikRamo(sd, lerp(u0, u1, kk), lerp(v0, v1, kk), r); }   // o mesmo, com o ramo do cotovelo mais BAIXO (o braço sobe sem passar por "T": regras 132/176)
function retaDentro(k, sd, Wp, kk) { const [u1, v1] = uvVis(k, Wp), [u0, v0] = bracoPos(SOLTO_O, sd).mao, r = ramoDentro(sd, u1, v1); return ikRamo(sd, lerp(u0, u1, kk), lerp(v0, v1, kk), r); }   // (sem insert desenhado nesta história; fica para o reset herdado)
const PUXA = { ...ikFora(-1, 110, 562), ...ikFora(1, 490, 562) };
const PAULO_CORDA = { ...SOLTO_O, ...ikFora(-1, 118, 548) };   // Paulo segura a ponta com a mão esquerda, o braço esticado para a corda
// colunas de luz próprias (Deus só como LUZ: regras 28/41/103/128), só em planos abertos, largas e com a poça: a que ANDA com os da estrada (14) e a do grupo (15, 24)
const CIL_W = mkCil(0.95, 60, '#ffe090', '#fff4d8', 0.22, 0.06), POCA_W = mkPoca(); CIL_W.poca = POCA_W;
const CIL_G = mkCil(1.35, 60, '#ffe090', '#fff4d8', 0.2, 0.055), POCA_G = mkPoca(); CIL_G.poca = POCA_G;
CILS.push(CIL_W, CIL_G);
// ═════════ [086] a CORDA do cabo de guerra: um tubo 3D refeito a cada quadro que passa PELAS MÃOS (os pontos SÃO as mãos: regra 16), com contorno ═════════
const CORDA = new THREE.Group(); scene.add(CORDA);
const cordaMat = toon('#d8b878'), cordaInk = new THREE.MeshBasicMaterial({ color: INK });
const CORDA_M = new THREE.Mesh(new THREE.BufferGeometry(), cordaMat), CORDA_I = new THREE.Mesh(new THREE.BufferGeometry(), cordaInk); CORDA.add(CORDA_I); CORDA.add(CORDA_M);
let _corda = null;
function corda(pts) { const P = pts.map(p => aCam(p, 0.05)), cv = new THREE.CatmullRomCurve3(P, false, 'centripetal');
  CORDA_M.geometry.dispose(); CORDA_I.geometry.dispose();
  CORDA_M.geometry = new THREE.TubeGeometry(cv, 90, 0.016, 8, false); CORDA_I.geometry = new THREE.TubeGeometry(cv, 90, 0.024, 8, false);
  CORDA_I.position.copy(cam.position.clone().sub(cv.getPointAt(0.5)).normalize().multiplyScalar(-0.012));   // o contorno um pouco ATRÁS (afastado da câmera)
  CORDA.visible = true; _corda = { cv, pts: P }; return cv; }
// [085 · regras 105/165/186] figurante da praça atrás de um protagonista (obst = [[x, z, escala], …]): sai do plano INTEIRO se, em QUALQUER das 7 amostras da câmera
//   do plano, o rosto dele cai na caixa do protagonista, o corpo fica 12–92% coberto, ou a cabeça dele fica logo acima da cabeça do protagonista
const _escCache = {};
function escondidos(obst) { const key = _cena; if (_escCache[key]) return _escCache[key]; const out = new Set(), spec = _camSpec; if (!spec) return out;
  for (const tt of [0, 1, 2, 3, 4, 5, 6].map(i => i < 6 ? spec.a + (spec.b - spec.a) * i / 6 : spec.b - 1e-3)) { spec.f(tt); const Rr = camR();
    const ext = (x, z, s) => { const a = proj(x - Rr.x * 0.3 * s, 0.9 * s, z - Rr.z * 0.3 * s)[0], b = proj(x + Rr.x * 0.3 * s, 0.9 * s, z + Rr.z * 0.3 * s)[0]; return [Math.min(a, b), Math.max(a, b)]; };
    for (const k of POVO) { const [x, z] = LP[k], dk = cam.position.distanceTo(V3(x, 0, z)), [o0, o1] = ext(x, z, 1), qf = proj(x, 1.42, z), qt = proj(x, 1.75, z);
      for (const [fx, fz, fs] of obst) { if (cam.position.distanceTo(V3(fx, 0, fz)) > dk - 0.05) continue; const [f0, f1] = ext(fx, fz, fs), cob = Math.max(0, Math.min(o1, f1) - Math.max(o0, f0)) / Math.max(1e-6, o1 - o0);
        const yt = proj(fx, 1.75 * fs, fz)[1], yb = proj(fx, 0, fz)[1], [h0, h1] = ext(fx, fz, fs * 0.85);
        if ((qf[0] > f0 - 0.02 && qf[0] < f1 + 0.02 && qf[1] < yt + 0.12 && qf[1] > yb) || (cob > 0.12 && cob < 0.92) || (qt[0] > h0 - 0.05 && qt[0] < h1 + 0.05 && qt[1] > yt - 0.02 && qt[1] < yt + 0.25)) out.add(k); } } }
  spec.f(_t); _escCache[key] = out; return out; }

function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0;
  ORBES.forEach(m => m.visible = false); _oi = 0; ORB_LEAD.visible = false;
  GOTAS.forEach(m => m.visible = false); _go = 0; _gotasReg = [];
  LUA.visible = false; SOL.visible = false; MOLDURA.visible = false; CANGA.visible = false; CORDA.visible = false; INS.m.visible = false; OLEO.visible = false; ESCADA.visible = false;
  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA, PEDRA, FRASCO, CHAO2D]) A.m.visible = false; MIGALHAS.forEach(m => m.visible = false); ESPALHA.forEach(m => m.visible = false);
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  NUVENS.forEach(n => n.visible = true); CENARIO.forEach(c => c.g.visible = true); CANGA.visible = false; _juntas = {}; _chegadas = []; _perdao = null; _fora = true; _inteiros = []; _lava = null; _jatoMaos = null;
  CILS.forEach(C => C.set(0)); CILS.forEach(C => { if (C.poca) C.poca.visible = false; });
  _pega = null; _faces = []; _dirKey = null; _falam = []; _naoOk = null; _serio = false;
  _insert = false; _ombro = null; _segura = []; _canga = null; _cangaChave = false; _briga = null; _paoChave = false; CANGA_CEN.fixo = false; _colunaAberta = true;
  _aberto = false; _grupo = null; _conta = []; _devora = null; _olhar = null; _precisaMoldura = false; _origemDar = null;
  _aguas = []; _rioCorre = null; _consolo = null; _corda = null;
  _chao = null; _deus = null; _frasco = null; _oleo = null; _coluna = false; _pedraApoio = null; _toquePedra = null; _frascoEst = null; _decima = null; _apontaCol = null; ROCHA_F.m.visible = false;
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); L_atual = L; };
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p }, L, y);
  const sonho = () => { MOLDURA.visible = true; _precisaMoldura = true; };
  const noiteLua = () => { LUA.visible = true; const f = cam.getWorldDirection(V3(0, 0, 0)).setY(0).normalize(), r = V3(-f.z, 0, f.x); LUA.position.copy(cam.position).addScaledVector(f, 130).addScaledVector(r, 22).setY(cam.position.y + 130 * Math.tan(5.5 * Math.PI / 180)); LUA.lookAt(cam.position); };   // a lua no alto do quadro (céu da noite legível), acesa desde o início do plano
  // a PEDRA nas duas mãos de k: centro C, giro rot, pegas (px do desenho) da mão esquerda e da direita; poe() ANTES (lição 080)
  const pedraMaos = (k, C, rot, pe, pd, oleo = 0) => { poeAdereco(PEDRA, C, L, oleo.toFixed(2), rot); const a = ptAdereco(PEDRA, ...pe), b = ptAdereco(PEDRA, ...pd);
    segura('pedra', k, -1, a, '#c4c0b6'); segura('pedra', k, 1, b, '#c4c0b6'); return { ...SOLTO_O, ...maoDentro(k, -1, a), ...maoDentro(k, 1, b) }; };
  const pedraMaosAj = (k, C, rot, pe, pd, aj) => { poeAdereco(PEDRA, C, L, '0.00', rot); const a = ptAdereco(PEDRA, ...pe), b = ptAdereco(PEDRA, ...pd);
    segura('pedra', k, -1, a, '#c4c0b6'); segura('pedra', k, 1, b, '#c4c0b6'); return { ...SOLTO_O, ...maoAj(k, -1, a, aj), ...maoAj(k, 1, b, aj) }; };
  // a COLUNA de pedra em pé no lugar (a base no chão); oleo = 0..1
  const colunaPedra = (oleo = 0) => { ancoraRot(PEDRA, ...PED_BASE, COL.clone().add(V3(0, 0.03, 0)), L, oleo.toFixed(2), 0); _coluna = true; _pedraApoio = 0; };
  const ped = { top: V3(0, 0, 0) };
  // Jacó dormindo/sentado no desenho do chão; câmera a partir do ponto do desenho (yaw, distância horizontal, elevação em graus)
  const camChao = (a, b, y0, y1, d0, d1, el0, el1, fov = 40, px = 1300, py = 1500) => { const Tg = V3(SONO.x + (px - 1300) * CHAO_PX, 0.25, SONO.z - 0.25);
    const f = (yaw, d, el) => [Tg.x + Math.sin(yaw * Math.PI / 180) * d * Math.cos(el * Math.PI / 180), Tg.y + d * Math.sin(el * Math.PI / 180), Tg.z + Math.cos(yaw * Math.PI / 180) * d * Math.cos(el * Math.PI / 180)];
    camMove(t, a, b, f(y0, d0, el0), f(y1, d1, el1), [Tg.x, Tg.y + (py < 1400 ? 0.15 : 0), Tg.z], [Tg.x, Tg.y + (py < 1400 ? 0.15 : 0), Tg.z], fov); };
  // a mesma câmera alta (≥ 35° do desenho), mas com a CABEÇA da câmera menos inclinada (pitch), para o CÉU da noite entrar no alto do quadro (lente 48°)
  const camChaoCeu = (a, b, y0, y1, d0, d1, el, pitch, fov = 48, px = 1250) => { const Tg = V3(SONO.x + (px - 1300) * CHAO_PX, 0.25, SONO.z - 0.25);
    const f = (yaw, d) => { const P = [Tg.x + Math.sin(yaw * Math.PI / 180) * d * Math.cos(el * Math.PI / 180), Tg.y + d * Math.sin(el * Math.PI / 180), Tg.z + Math.cos(yaw * Math.PI / 180) * d * Math.cos(el * Math.PI / 180)];
      const hd = d * Math.cos(el * Math.PI / 180), l = [P[0] - Math.sin(yaw * Math.PI / 180) * hd, P[1] - hd * Math.tan(pitch * Math.PI / 180), P[2] - Math.cos(yaw * Math.PI / 180) * hd]; return [P, l]; };
    const [p0, l0] = f(y0, d0), [p1, l1] = f(y1, d1); camMove(t, a, b, p0, p1, l0, l1, fov); };
  const brilhoSono = (o, rise = 0) => { for (let i = 0; i < 5; i++) { const f = ((t * 0.6 + i / 5) % 1), H0 = ptChao(560 + 60 * Math.sin(i * 2.1), 1180 - 520 * f); glowT('b', H0.x, H0.y + rise, H0.z, 0.07 + 0.05 * (1 - f), o * 0.8 * Math.sin(f * Math.PI)); } };

  if (t < 4.30) {
    // ——— 01 · "Jacó saiu de Berseba rumo a Harã e, quando o sol já tava morrendo,": câmera FIXA; Jacó cruza a estrada da esquerda para a direita (≥ 1/3 da largura:
    //      regras 10/38), no fim da tarde; em "morrendo" (3,60) o SOL desce atrás dos morros (é o sol de verdade, pequeno e no horizonte) ———
    _cena = '01 caminho'; _foco = ['jaco']; _alt = 0.25; _dirKey = 'viagem';
    amb('porDoSol');
    camAt([BX - 0.1, 1.3, 8.3], [BX - 0.1, 1.45, 0.3], 40);
    SOL.visible = true; SOL.position.set(BX + 13, lerp(15.5, 4.0, ease(t, 2.9, 4.3)), -150); SOL.lookAt(cam.position);
    const x = BX - 1.2 + 2.25 * clamp((t - 0.0) / 4.3);
    P_('jaco', x, 0.3, { e: 'serenoN', look: 0.25, ...passo(t, 6.2) });
    _partida = { jaco: proj(x, 0.9, 0.3)[0] };
  } else if (t < 7.32) {
    // ——— 02 · "caiu num lugar qualquer e falou 'é aqui mesmo',": no crepúsculo, Jacó entra pela esquerda e PARA no terreiro em "lugar qualquer" (5,2); olha em volta;
    //      em "é aqui mesmo" (6,24) estende a mão direita, palma PARA CIMA, para o chão ao lado (regras 58/75) ———
    _cena = '02 lugar'; _foco = ['jaco']; _alt = 0.25;
    amb('crepusculo');
    camAt([BX + 1.4, 1.5, 7.6], [BX + 0.15, 1.15, 1.6], 40);
    const ts = 5.2, x = BX - 0.5 + 0.6 * clamp((t - 4.3) / (ts - 4.3));
    const gk = ease(t, 6.05, 6.5) * (1 - ease(t, 6.92, 7.28));
    const olha = ease(t, 5.3, 5.7) * (1 - ease(t, 5.75, 6.1));
    P_('jaco', x, 1.9, { e: t < 6.3 || t > 6.95 ? 'serenoN' : 'alegre', look: 0.2 - 0.5 * olha + 0.4 * gk, cabeca: -6 * olha + 4 * gk, ...passoAte(t, 4.3, ts, 4), ...tuDe(TU_R2, gk) });
  } else if (t < 9.86) {
    // ——— 03 · "pegando uma pedra pra servir de travesseiro…": em 3/4, de cima (≥ 40°: regras 1/57); a pedra está NO CHÃO, à frente dos pés; Jacó se AJOELHA (0,45 s, solas à
    //      mostra: regra 53), as mãos encostam na pedra (7,9) e a ERGUEM até o peito em "pedra" (7,96–8,45) — pegar no mesmo plano (regra 102); em "travesseiro" inclina a
    //      cabeça para ela, de olhos fechados; e se LEVANTA com ela (9,35–9,8). Nada entre a câmera e o corpo ———
    _cena = '03 pega'; _foco = ['jaco']; _alt = 0.40;
    amb('crepusculo');
    const J = [BX + 0.1, 1.9], al = [J[0] + 0.05, 0.7, J[1]];
    camMove(t, 9.25, 9.86, pos(al, 29, 2.3, 2.08), pos(al, 27, 2.75, 2.35), al, [al[0], al[1] + 0.25, al[2]], 40);   // fixa enquanto ele está de joelhos; recua quando ele se levanta (a cabeça fica no quadro)
    poe('jaco', ...J);
    const aj = ease(t, 7.36, 7.8) * (1 - ease(t, 9.35, 9.8)), toca = ease(t, 7.55, 7.9), k = ease(t, 7.96, 8.45);
    const S0 = V3(J[0] + 0.03, 0.17, J[1] + 0.04), C1 = frente(doCartao('jaco', 300, 545 + 210 * aj), 0.16), C = S0.clone().lerp(C1, k);
    // [revisão 3] a pedra no chão logo à frente dos joelhos: as DUAS mãos vão juntas às PONTAS (cada uma do seu lado da linha do meio), com o cotovelo embaixo e para o lado
    //   dele (ramo fixo: regra 48; o alvo da mão interpolado: regra 5), e a erguem até o peito
    poeAdereco(PEDRA, C, L, '0.00', Math.PI / 2); if (k <= 0) _pedraApoio = 0;
    const a = ptAdereco(PEDRA, ...PC_E), b = ptAdereco(PEDRA, ...PC_D);
    const arms = k <= 0 ? { ...SOLTO_O, ...retaAj('jaco', -1, a, toca, aj), ...retaAj('jaco', 1, b, toca, aj) } : { ...SOLTO_O, ...maoAj('jaco', -1, a, aj), ...maoAj('jaco', 1, b, aj) };
    if (toca >= 1) { segura('pedra', 'jaco', -1, a, '#c4c0b6'); segura('pedra', 'jaco', 1, b, '#c4c0b6'); }
    const tr = ease(t, 8.8, 9.05) * (1 - ease(t, 9.3, 9.55));
    P_('jaco', ...J, { e: 'serenoN', blink: false, look: -0.15, queixo: 0.25 * (1 - tr) * Math.max(k, toca), cabeca: -9 * tr, ajoelhado: aj, solas: true, ...arms });
    _obj = ['pedra', [PEDRA.m]]; _objMin = 0.08;
  } else if (t < 12.10) {
    // ——— 04 · "não, para, uma pedra.": de perto e de frente (o 03 é de 3/4 e de cima): Jacó olha a pedra nas mãos, perplexo; em "não, para" balança a cabeça devagar;
    //      em "pedra." (11,12) dá de ombros e sorri — ergue um pouco a pedra (é o que tem) ———
    _cena = '04 uma pedra'; _foco = ['jaco']; _alt = 0.40;
    amb('crepusculo');
    const J = [BX + 0.1, 1.9], al = [J[0], 1.3, J[1]];
    camMove(t, 9.86, 12.10, pos(al, -14, 3.0, 0.05), pos(al, -12, 2.85, 0.05), al, al, 36);
    poe('jaco', ...J);
    const sobe = 0.06 * pulso(t, 11.15, 0.6), C = frente(doCartao('jaco', 300, 545), 0.16).add(V3(0, sobe, 0));
    const arms = pedraMaosAj('jaco', C, Math.PI / 2, PC_E, PC_D, 0);
    const ng = 6 * Math.sin((t - 10.0) * 8) * pulso(t, 10.0, 0.9);
    P_('jaco', ...J, { e: t < 10.05 ? 'serenoN' : (t < 11.3 ? 'perplexo' : 'alegre'), look: -0.1, queixo: 0.25 * (1 - ease(t, 11.0, 11.35)), nega: ng, ...arms });
    _obj = ['pedra', [PEDRA.m]]; _objMin = 0.10;
  } else if (t < 13.76) {
    // ——— 05 · "aí ele dorme e sonha": de noite, o DESENHO do chão (de 084): Jacó sentado no manto, a pedra atrás; em "dorme" (12,52) o tronco DEITA (0,5 s) e a cabeça
    //      pousa na PEDRA (o marcador); os olhos fecham; em "sonha" (13,28) uns brilhos claros sobem da cabeça. Câmera a ~48° de cima (pedido: ≥ 35°) ———
    _cena = '05 dorme'; _foco = []; _alt = 0; _insert = true; _ora = true;
    amb('noite'); LUA.visible = true;
    camChaoCeu(12.10, 13.76, -6, -4, 6.4, 6.2, 36, 16.5, 50);
    const d = ease(t, 12.42, 12.95);
    chaoJaco({ th: lerp(0, -1.47, d), p: { e: d > 0.85 ? 'sleep' : 'serenoN', blink: false, look: 0, ...SOLTO_O } }, L);
    if (t > 13.25) brilhoSono(ease(t, 13.25, 13.6));
  } else if (t < 17.46) {
    // ——— 06 · SONHO (moldura, tom lilás: regra 59) "com uma escada fincada no chão, o topo encostando no céu,": a ESCADA de degraus com os dois banzos; primeiro a BASE
    //      fincada no chão (14,24–15,52); depois a câmera sobe junto dela até o TOPO, que some na nuvem (15,76–17,44) ———
    _cena = '06 escada'; _foco = []; _alt = 0; sonho(); ESCADA.visible = true;
    amb('sonho');
    camMove(t, 15.2, 17.2, [ESC_X0 - 1.6, 1.25, 5.8], [ESC_X0 + 3.0, 3.6, 12.5], [ESC_X0 + 1.9, 1.9, 0], [ESC_TOP.x - 1.6, ESC_TOP.y - 0.8, 0], 44);
    if (t < 15.2) camAt([ESC_X0 - 1.6, 1.25, 5.8], [ESC_X0 + 1.9, 1.9, 0], 44, false);
    _obj = ['escada', [ESCADA]]; _objMin = 0.15;
  } else if (t < 21.70) {
    // ——— 07 · SONHO "e uns anjos subindo e descendo como se fosse a coisa mais normal do mundo.": de lado, um trecho da escada; o ANJO de baixo SOBE e o de cima DESCE,
    //      calmos, batendo as asas de pena (regra 79); cada um na sua faixa da escada (um mais à frente, outro mais atrás) e sempre afastados de lado: nenhum fica sobre a
    //      cabeça do outro na tela (regra 186) ———
    _cena = '07 anjos'; _foco = ['anjo1', 'anjo2']; _alt = 0.25; sonho(); ESCADA.visible = true;
    amb('sonho');
    const xm = ESC_X0 + 6.4;
    camMove(t, 17.46, 21.70, [xm - 0.16, escTopo(xm) + 0.7, 10.45], [xm - 0.02, escTopo(xm) + 0.75, 10.3], [xm - 0.16, escTopo(xm) + 0.7, 0], [xm - 0.02, escTopo(xm) + 0.75, 0], 40);
    ESC.anjo1 = ESC.anjo2 = 1.25;
    const k = clamp((t - 17.55) / 4.1);
    const x1 = xm - 0.98 + 0.55 * k, x2 = xm + 1.1 - 0.55 * k;
    for (const [an, x, zz, ph] of [['anjo1', x1, 1.02, 0], ['anjo2', x2, -1.02, 1.7]]) { const y = escTopo(x) + 0.1 + 0.02 * Math.sin(t * 2.6 + ph);   // [revisão 2] rente ao banzo: os pés na altura dos degraus   // em VOO junto ao banzo (cada um de um lado da escada), asas batendo
      pessoa(an, x, zz, { look: 0, ...SOLTO_P, semOrelhas: true }, '#ffffff', y); asas(an, t, { fase: ph, vel: 6.5, amp: 15 }); const Pg = atras(poseCartao(an, 300, 560), 0.35); glowT('q', Pg.x, Pg.y, Pg.z, 2.0, 0.22); }
  } else if (t < 25.16) {
    // ——— 08 · SONHO "lá em cima, o Senhor aparece e basicamente solta:": o TOPO da escada na nuvem; em "aparece" (22,88) a LUZ desce de FORA do quadro até o último degrau
    //      (coluna larga com a poça: Deus só como luz, nunca disco nem figura: regras 20/28/103); em "solta" (24,32) ela pulsa devagar ———
    _cena = '08 senhor'; _foco = []; _alt = 0; sonho(); ESCADA.visible = true;
    amb('sonho');
    camMove(t, 21.70, 25.16, [ESC_TOP.x - 3.4, ESC_TOP.y - 2.2, 10.5], [ESC_TOP.x - 3.1, ESC_TOP.y - 2.0, 10.0], [ESC_TOP.x - 0.9, ESC_TOP.y + 0.9, 0], [ESC_TOP.x - 0.9, ESC_TOP.y + 1.0, 0], 42);
    const o = ease(t, 22.6, 23.25) * (1 + 0.12 * pulso(t, 24.3, 0.8));
    CIL_D.G.position.set(ESC_TOP.x - 0.25, ESC_TOP.y + 20, 0); POCA_D.position.set(ESC_TOP.x - 0.25, ESC_TOP.y + 0.01, 0); POCA_D.scale.set(1.1, 0.8, 1); luzSobre(CIL_D, POCA_D, o);
    coluna('p', ESC_TOP.x - 0.25, -0.4, ESC_TOP.y, 0.55 * o, 1.6, 30);
    _deus = { C: CIL_D };
    _obj = ['escada', [ESCADA]]; _objMin = 0.15;
  } else if (t < 31.00) {
    // ——— 09 · SONHO "'essa terra aí onde tu tá deitado vai ser tua e da tua descendência, que vai se espalhar pra todo lado;": do alto, Jacó dormindo na pedra; em "terra"
    //      (25,52) a terra em volta dele se acende em dourado; em "espalhar pra todo lado" (29,28–30,96) as poças de luz CORREM pelo chão para os quatro lados ———
    _cena = '09 terra'; _foco = []; _alt = 0; _insert = true; _ora = true; sonho();
    amb('sonhoN');
    camChao(25.16, 31.0, 8, 4, 7.6, 7.2, 56, 58, 42);
    chaoJaco({ th: -1.47, p: { e: 'sleep', blink: false, look: 0, ...SOLTO_O } }, L);
    const C0 = V3(SONO.x - 0.1, 0.05, SONO.z - 0.7), aceso = ease(t, 25.4, 26.2) * 0.85 + 0.15 * pulso(t, 27.4, 0.8);
    ESPALHA[0].visible = true; ESPALHA[0].position.copy(C0); ESPALHA[0].scale.set(2.2 * aceso + 0.01, 1.6 * aceso + 0.01, 1); ESPALHA[0].material.opacity = 0.55 * aceso;
    for (let i = 1; i < 10; i++) { const a = (i - 1) / 9 * Math.PI * 2 + 0.3, f = ease(t, 29.2 + 0.05 * i, 30.9), r = 0.6 + 4.6 * f; if (f <= 0) continue;
      const m = ESPALHA[i]; m.visible = true; m.position.set(C0.x + Math.cos(a) * r, 0.05, C0.z + Math.sin(a) * r * 0.8); m.scale.set(0.9, 0.65, 1); m.material.opacity = 0.95 * (1 - 0.3 * f); }
  } else if (t < 33.80) {
    // ——— 10 · SONHO "por você, todo mundo vai ser abençoado,": o POVO (seis pessoas, palavra de grupo: regra 113) no capim; as mãos se abrem em concha e, em "abençoado"
    //      (32,88), gotas de luz descem de FORA do quadro e chegam às mãos de cada um (regras 32/61/97) ———
    _cena = '10 todo mundo'; _foco = []; _alt = 0; sonho(); _grupo = { nome: 'todo mundo', ks: POVO, n: 6, cabecas: true };
    amb('sonho');
    const cx = DX - 13.03;
    camMove(t, 31.0, 33.8, [cx, 2.3, 19.0], [cx, 2.25, 18.6], [cx, 1.6, 0.3], [cx, 1.6, 0.3], 40);
    const kc = lin(t, 31.4, 0.45);
    grupo(LP, { luz: L, base: { e: 'serenoN', look: 0, ...concha(kc) }, p: {} });
    POVO.forEach((k, i) => { if (cards[k].m.visible && kc >= 1) chuvaLuz(t, k, 32.95 + i * 0.07, 3, i % 2 ? 1 : -1, 1.3, 2.6, 0.55); });
  } else if (t < 39.84) {
    // ——— 11 · SONHO "e eu vou contigo, vou te guardar e te trazer de volta, juro que não te largo até cumprir.”": UM plano com a câmera em movimento contínuo
    //      (sem jump cut: regras 78/192): do alto, Jacó dormindo; em "contigo" (34,32) a LUZ desce de fora do quadro ATRÁS dele, larga e com a poça (regras 61/91/98/128);
    //      em "guardar" (35,36) um anel de brilhos gira em volta dele; a câmera se aproxima devagar, a coluna se desfaz e fica um calor dourado atrás (regra 13);
    //      em "cumprir" (38,84) ele SORRI dormindo ———
    _cena = '11 guardar'; _foco = []; _alt = 0; _insert = true; _ora = true; sonho();
    amb('sonhoN');
    camChao(33.8, 39.84, -10, 6, 7.4, 6.5, 52, 44, 42);
    chaoJaco({ th: -1.47, p: { e: t < 38.7 ? 'sleep' : 'serenoSorri', blink: false, look: 0, ...SOLTO_O } }, L);
    const o = ease(t, 34.0, 34.6) * (1 - ease(t, 37.0, 37.7)), C = ptChao(1000, 1450), Ba = atras(C, 0.9);
    CIL_J.G.position.set(Ba.x, 20, Ba.z); POCA_J.position.set(SONO.x - 0.25, 0.05, SONO.z - 0.6); POCA_J.scale.set(2.0, 1.4, 1); luzSobre(CIL_J, POCA_J, o);
    const an = ease(t, 35.25, 35.7) * (1 - ease(t, 37.0, 37.6));
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + t * 0.9; if (an <= 0) break; const P = V3(SONO.x - 0.25 + Math.cos(a) * 1.55, 0.25, SONO.z - 0.6 + Math.sin(a) * 0.9); glowT('q', P.x, P.y, P.z, 0.16, 0.85 * an); }
    { const Q = atras(ptChao(700, 1350), 0.5); glowT('q', Q.x, Q.y, Q.z, 2.6, 0.45 * ease(t, 37.1, 37.9)); }
  } else if (t < 42.60) {
    // ——— 13 · "Jacó acorda no susto, olhando pro nada,": de noite, sem moldura; em "acorda" (40,2) o tronco SE SENTA (0,45 s) com cara de susto; "olhando pro nada":
    //      a cabeça e as pupilas vão para a esquerda (41,4) e para a direita (42,0) (regra 131) ———
    _cena = '13 acorda'; _foco = []; _alt = 0; _insert = true;
    amb('noite'); LUA.visible = true;
    camChaoCeu(39.84, 42.6, -4, -2, 6.2, 6.0, 36, 16.5, 50);
    const s = ease(t, 40.18, 40.62), lE = ease(t, 41.25, 41.55) * (1 - ease(t, 41.85, 42.15)), lD = ease(t, 41.85, 42.15);
    chaoJaco({ th: lerp(-1.47, 0, s), p: { e: t < 40.2 ? 'serenoSorri' : 'choque', blink: false, look: -0.8 * lE + 0.8 * lD, cabeca: -8 * lE + 8 * lD, ...SOLTO_O } }, L);
  } else if (t < 46.40) {
    // ——— 14 · "e manda um 'certeza que o Senhor tava aqui e eu nem me liguei',": mais perto, sentado no manto: fala espantado (olhos de choque fixos, boca falaN: regra 11);
    //      em "Senhor tava aqui" (44,24) a mão DEITADA no peito (regra 183) ———
    _cena = '14 certeza'; _foco = []; _alt = 0; _insert = true;
    amb('noite'); LUA.visible = true;
    camChao(42.6, 46.4, 10, 8, 5.7, 5.5, 40, 40, 40, 1350, 1300);
    const pk = ease(t, 43.9, 44.35) * (1 - ease(t, 45.9, 46.3));
    chaoJaco({ th: 0, p: { e: fala(t, 43.36, 46.32, 'falaChoque', 'choque'), blink: false, look: 0.1, ...peito(pk) } }, L);
  } else if (t < 49.34) {
    // ——— 15 · "e ainda chama o lugar de assustador de tão intenso,": de outro lado, mais aberto: ainda sentado, olha em volta e abre as mãos, palmas para cima, em assombro
    //      reverente (olhos de choque, sem sorriso: regras 36/171) ———
    _cena = '15 assustador'; _foco = []; _alt = 0; _insert = true;
    amb('noite'); LUA.visible = true;
    camChaoCeu(46.4, 49.34, -16, -13, 5.8, 5.6, 36, 16.5, 50, 1300);
    const ab = ease(t, 47.2, 47.7), ol = ease(t, 46.6, 47.0) * (1 - ease(t, 48.3, 48.7));
    chaoJaco({ th: 0, p: { e: fala(t, 46.72, 49.28, 'falaChoque', 'choque'), blink: false, look: -0.5 * ol, cabeca: -5 * ol, ergue: 0.25 * ab, ...abre(ab) } }, L);
  } else if (t < 51.40) {
    // ——— 16 · "tipo 'porta do céu'.": o CÉU sobre o lugar, antes de clarear: as nuvens se abrem e, em "porta" (49,84), uma faixa alta e quente aparece entre elas
    //      (nunca disco); o céu passa da noite para a aurora (a mesma família de cor: regra 23) ———
    _cena = '16 porta'; _foco = []; _alt = 0;
    amb('noite', 'manha', ease(t, 49.6, 51.35));
    camMove(t, 49.34, 51.4, [BX + 0.4, 1.4, 7.5], [BX + 0.4, 1.5, 7.3], [BX + 1.2, 1.4, -30], [BX + 1.2, 1.9, -30], 44);
    const o = ease(t, 49.7, 50.4); glowT('q', BX + 1.2, 17, -40, 4.0, 0.75 * o, 18); glowT('q', BX + 1.2, 18, -40, 1.6, 0.7 * o, 16);   // a faixa desce de FORA do quadro (em cima) e se desfaz no céu: nunca disco, nunca chama no chão (regras 28/103)
  } else if (t < 53.80) {
    // ——— 17 · "de manhã cedo, ele pega a pedra-travesseiro,": manhã; sentado no manto, inclina-se para a pedra, as mãos ENCOSTAM nela e, em "pega" (52,48), a trazem
    //      para o colo (pegar no mesmo plano: regra 102) ———
    _cena = '17 pega manha'; _foco = []; _alt = 0; _insert = true;
    amb('manha');
    camChao(51.4, 53.8, 6, 4, 6.0, 5.8, 40, 40, 40, 1250, 1350);
    const inc = ease(t, 51.75, 52.2) * (1 - ease(t, 52.6, 53.15)), leva = ease(t, 52.48, 53.15), th = -0.5 * inc;
    const R0 = { x: 790, y: 1500, a: -Math.PI / 2 }, R1 = { x: 1190, y: 1330, a: -Math.PI / 2 }, pp = { x: lerp(R0.x, R1.x, leva), y: lerp(R0.y, R1.y, leva), a: R0.a };
    const gL = [pp.x + 80, pp.y - 30], gR = [pp.x + 260, pp.y - 100], toca = ease(t, 51.9, 52.35);
    const uL = chaoCard(...gL, th), uR = chaoCard(...gR, th), alvo = { ...SOLTO_O, ...ikG(-1, ...uL), ...ikG(1, ...uR) };
    chaoJaco({ th, ped: pp, p: { e: 'serenoN', blink: false, look: -0.3 * inc, queixo: 0.3 * inc, ...(toca < 1 ? angMix(SOLTO_O, alvo, toca) : alvo) } }, L);
    _chao.maos = [uL, uR]; if (leva > 0) _chao.arms = alvo;
  } else if (t < 55.46) {
    // ——— 18 · "coloca em pé como coluna,": de cima e de 3/4 (≥ 40°): o plano ABRE com Jacó ainda AJOELHADO (solas à mostra) com a pedra no peito e ele SE LEVANTA
    //      (53,82–54,18: o levantar acontece na tela, regra 2); em "pé" ele GIRA a pedra e a desce até ficar EM PÉ no chão, à sua esquerda, em "coluna" (54,76); a mão direita
    //      solta no começo do giro (sem cruzar a linha do meio) e a esquerda leva o topo até o fim; depois solta. O frasco espera em cima da pedra baixa, atrás ———
    _cena = '18 coluna'; _foco = ['jaco']; _alt = 0.25;
    amb('manha');
    const JX = COL.x + 0.38, JZ = COL.z - 0.1, al = [COL.x + 0.2, 0.8, COL.z];
    camAt(pos(al, 14, 3.5, 3.05), al, 40);
    frascoNaPedra();
    poe('jaco', JX, JZ);
    const aj = 1 - ease(t, 53.82, 54.18), k = ease(t, 54.2, 54.76), solta = ease(t, 54.95, 55.4);
    const Cc = frente(doCartao('jaco', 300, 545 + 210 * aj), 0.16), Cf = COL.clone().add(V3(0, 0.43, 0));
    const pe = [lerp(PC_E[0], PED_TOPO[0], k), lerp(PC_E[1], PED_TOPO[1], k)];
    const PDm = [160, 380], kr = clamp(k / 0.22), pdk = [lerp(PC_D[0], PDm[0], kr), lerp(PC_D[1], PDm[1], kr)];
    const naPedra = (kk, px) => { poeAdereco(PEDRA, Cc.clone().lerp(frente(Cf, 0.02), kk), L, '0.00', lerp(Math.PI / 2, 0, kk)); return ptAdereco(PEDRA, ...px); };
    let dir, arms;
    if (k < 0.22) { const b = naPedra(k, pdk); dir = maoAj('jaco', 1, b, aj); segura('pedra', 'jaco', 1, b, '#c4c0b6'); }
    else { const b = naPedra(0.22, PDm), D0 = { ...SOLTO_O, ...maoAj('jaco', 1, b, 0) }, D = angMix(D0, SOLTO_O, clamp((k - 0.22) / 0.3)); dir = { armR: D.armR, bendR: D.bendR }; }
    if (k < 1) { const a = naPedra(k, pe); segura('pedra', 'jaco', -1, a, '#c4c0b6'); arms = { ...SOLTO_O, ...maoAj('jaco', -1, a, aj), ...dir }; }
    else { colunaPedra(0); const a = ptAdereco(PEDRA, ...PED_TOPO), M = { ...SOLTO_O, ...maoAj('jaco', -1, a, 0) };
      arms = solta > 0 ? angMix(M, SOLTO_O, solta) : M; if (solta <= 0) segura('pedra', 'jaco', -1, a, '#c4c0b6'); }
    P_('jaco', JX, JZ, { e: 'serenoN', look: -0.4, cabeca: -3, queixo: 0.2, ajoelhado: aj, solas: true, ...arms });
    _obj = ['pedra', [PEDRA.m]]; _objMin = 0.10;
  } else if (t < 57.25) {
    // ——— 19 · "derrama óleo em cima": de perto, em 3/4; o FRASCO de bico está em cima da pedra baixa, à esquerda de Jacó: a mão esquerda o PEGA (55,46–55,64: pegar na tela,
    //      regra 102), ergue e inclina; o fio SAI DO BICO e CHEGA ao topo da coluna em "óleo" (55,92); o topo fica molhado e brilhante; depois ele DEVOLVE o frasco à pedra
    //      (56,75–57,0) e a mão volta ao lado (regras 16/32/73/98 e "regra do jato") ———
    _cena = '19 oleo'; _foco = ['jaco']; _alt = 0.40;
    amb('manha');
    const JX = COL.x + 0.7, JZ = COL.z - 0.1, al = [COL.x + 0.42, 1.1, COL.z];
    camMove(t, 55.46, 57.25, pos(al, 18, 4.4, 0.05), pos(al, 16, 4.3, 0.05), al, al, 38);
    poe('jaco', JX, JZ);
    const nivel = ease(t, 55.92, 56.85);
    colunaPedra(nivel);
    const Tp = ptAdereco(PEDRA, 100, 24);
    // a alça do frasco no CINTO (junto da mão solta): a mão fecha nela, ergue, derrama e o devolve ao cinto
    const Al0 = cintoW();
    const Hm1 = V3(COL.x + 0.07, 1.19, COL.z + 0.02), [u0, v0] = uvVis('jaco', Al0), [u1, v1] = uvVis('jaco', Hm1), r = ramoBaixo(-1, u1, v1), [us, vs] = bracoPos(SOLTO_O, -1).mao;
    const kA = ease(t, 55.46, 55.64), kB = ease(t, 55.64, 55.86) * (1 - ease(t, 56.55, 56.78)), kD = ease(t, 57.0, 57.24), naMao = t >= 55.64 && t < 56.98;
    let tgt; if (t < 55.64) tgt = [lerp(us, u0, kA), lerp(vs, v0, kA)]; else if (t < 56.98) tgt = [lerp(u0, u1, kB), lerp(v0, v1, kB)]; else tgt = [lerp(u0, us, kD), lerp(v0, vs, kD)];
    const arms = { ...SOLTO_O, ...ikRamo(-1, tgt[0], tgt[1], r) };
    pessoa('jaco', JX, JZ, { e: 'serenoN', blink: B(t, 1), look: -0.45, cabeca: -4, queixo: 0.15, ...arms }, L);
    const inc = ease(t, 55.68, 55.86) * (1 - ease(t, 56.55, 56.75)), rot = 1.75 * inc;
    if (naMao) { const Hr = maoW('jaco', -1); ancoraRot(FRASCO, ...FR_ALCA, aCam(Hr, 0.03), L, '', rot, true); _frasco = { dono: 'jaco', sd: -1, derrama: inc > 0.5 }; _frascoEst = 'mao'; }
    else { frascoCinto(); if (t < 55.64 && kA >= 1) _frasco = { dono: 'jaco', sd: -1, derrama: false }; }
    const Bc = ptAdereco(FRASCO, ...FR_BICO);
    if (naMao && inc > 0.9) { const kk = clamp((t - 55.8) / 0.12); _oleo = fioOleo(Bc, V3(Bc.x, Tp.y, COL.z), kk); }
    _obj = ['pedra', [PEDRA.m]]; _objMin = 0.10;
  } else if (t < 59.62) {
    // ——— 20 · "e troca o nome do lugar de Luz pra Betel,": mais aberto: a coluna (pedra parda e irregular, o topo molhado), o frasco de volta na pedra baixa, Jacó à direita;
    //      em "nome" (57,36) estende a mão esquerda, palma PARA CIMA, para a coluna (regras 58/75); em "Betel" (58,96) um halo FRIO e suave ATRÁS da coluna marca o nome
    //      (nada de chama no topo); a mão volta antes do corte ———
    _cena = '20 betel'; _foco = ['jaco']; _alt = 0.25;
    amb('manha');
    const JX = COL.x + 0.85, JZ = COL.z - 0.15, al = [COL.x + 0.45, 0.95, COL.z];
    camMove(t, 57.25, 59.62, pos(al, -10, 5.4, 0.35), pos(al, -12, 5.2, 0.35), al, al, 38);
    colunaPedra(1); frascoNaPedra();
    const gk = ease(t, 57.3, 57.72) * (1 - ease(t, 59.15, 59.55));
    poe('jaco', JX, JZ);
    // a mão esquerda estendida na LINHA ombro → meio da coluna (regra 173), palma para cima, cotovelo baixo (regras 58/75/176)
    const Pm = ptAdereco(PEDRA, 100, 220), [uc, vc] = uvVis('jaco', Pm), dd = Math.hypot(uc - OMBRO[-1], vc - 455), APC = { ...SOLTO_O, ...ikBaixo(-1, OMBRO[-1] + (uc - OMBRO[-1]) / dd * 225, 455 + (vc - 455) / dd * 225), concha: 'e' };
    _apontaCol = { k: 'jaco', sd: -1, P: Pm.clone(), desde: 57.75, ate: 59.1 };
    P_('jaco', JX, JZ, { e: t < 57.9 ? 'serenoN' : 'alegre', look: -0.5 * gk, cabeca: -4 * gk, ...tuDe(APC, gk) });
    { const br = ease(t, 58.85, 59.25), Q = atras(ptAdereco(PEDRA, 100, 250), 0.3); glowT('f', Q.x, Q.y, Q.z, 1.0, 0.55 * br, 1.35); }
    _obj = ['pedra', [PEDRA.m]]; _objMin = 0.10;
  } else if (t < 62.58) {
    // ——— 21 · "como quem diz 'isso aqui mudou de status'.": Jacó de perto, de frente, sorrindo; em "mudou" (61,12) abre as duas mãos, palmas para cima (ficam abertas até o corte) ———
    _cena = '21 status'; _foco = ['jaco']; _alt = 0.40;
    amb('manha');
    const JX = COL.x + 0.85, JZ = COL.z - 0.15, al = [JX, 1.3, JZ];
    camMove(t, 59.62, 62.58, pos(al, 2, 3.0, 0.05), pos(al, 0, 2.85, 0.05), al, al, 36);
    colunaPedra(1); frascoNaPedra();
    P_('jaco', JX, JZ, { e: t < 62.2 ? 'alegre' : 'serenoN', look: 0, ...abre(ease(t, 60.75, 61.2)) });   // volta ao sereno ANTES do corte (de olhos abertos: regra 72)
  } else if (t < 64.66) {
    // ——— 22 · "aí ele faz um voto bem direto:": ângulo CLARAMENTE outro (regras 78/192): de 3/4 pelo lado da COLUNA, mais aberto, a coluna em primeiro plano à esquerda; as mãos
    //      abertas do corte se fecham (o mesmo gesto do fim do 21: regra 81) e, em "voto" (63,2), a mão DEITADA no peito (regra 183), sério ———
    _cena = '22 voto'; _foco = ['jaco']; _alt = 0.40;
    amb('manha');
    const JX = COL.x + 0.85, JZ = COL.z - 0.15, al = [COL.x + 0.5, 1.05, COL.z];
    camMove(t, 62.58, 64.66, pos(al, -30, 4.1, 0.45), pos(al, -28, 4.0, 0.45), al, al, 38);
    colunaPedra(1); frascoNaPedra();
    const ab = 1 - ease(t, 62.62, 63.0);
    P_('jaco', JX, JZ, { e: t < 64.1 ? 'serenoN' : 'calmo', look: -0.2, ...(ab > 0 ? abre(ab) : peito(ease(t, 63.0, 63.45))) });   // passa a 'calmo' antes do corte (o 23 começa calmo)
    _obj = ['pedra', [PEDRA.m]]; _objMin = 0.10;
  } else if (t < 69.62) {
    // ——— 23 · "'se Deus me acompanhar, me proteger, me der comida e roupa e eu voltar em paz,": UM plano, câmera em movimento contínuo (sem jump cut: regra 192), de
    //      perto: a mão sai do peito; em "Deus" (64,88) ele ERGUE o rosto (pupilas no centro: regra 71) e fala calmo; em "proteger" as mãos se abrem em concha e ficam;
    //      em "voltar em paz" (68,4) vira a cabeça e as pupilas para a estrada, à direita (regra 131), e as mãos descem ———
    _cena = '23 se deus'; _foco = ['jaco']; _alt = 0.40;
    amb('manha');
    const JX = COL.x + 0.85, JZ = COL.z - 0.15, al = [JX, 1.3, JZ];
    camMove(t, 64.66, 69.62, pos(al, -14, 3.05, 0.05), pos(al, 4, 3.3, 0.05), al, al, 36);
    colunaPedra(1); frascoNaPedra();
    const er = ease(t, 64.7, 65.1) * (1 - ease(t, 67.1, 67.6)), kc = lin(t, 65.75, 0.55), pk = 1 - ease(t, 64.9, 65.4), ol = ease(t, 68.2, 68.6);
    _olhar = { k: 'jaco', lado: 1, a: 68.15, b: 68.65 };
    const maos = pk > 0 ? peito(pk) : (t < 68.85 ? conchaDe(SOLTO_O, kc) : conchaDe(SOLTO_O, 1 - lin(t, 68.85, 0.42)));
    P_('jaco', JX, JZ, { e: fala(t, 64.68, 69.52, 'falaCalmo', 'calmo'), look: 0.7 * ol, cabeca: 6 * ol, ergue: 0.65 * er, ...maos });
  } else if (t < 73.62) {
    // ——— 25 · "então ele vai ser meu Deus; e dessa pedra eu faço um marco,": aberto, a coluna inteira à esquerda; em "meu Deus" (70,68) a mão DEITADA no peito;
    //      em "pedra" (72,08) ele vira para a coluna e estende a mão esquerda, palma para cima, para ela ———
    _cena = '25 marco'; _foco = ['jaco']; _alt = 0.25;
    amb('manha');
    const JX = COL.x + 0.85, JZ = COL.z - 0.15, al = [COL.x + 0.45, 0.95, COL.z];
    camMove(t, 69.62, 73.62, pos(al, 12, 5.0, 0.3), pos(al, 9, 4.85, 0.3), al, al, 38);
    colunaPedra(1); frascoNaPedra();
    const pk = ease(t, 70.25, 70.7) * (1 - ease(t, 71.3, 71.7)), gk = ease(t, 71.75, 72.15) * (1 - ease(t, 73.15, 73.55));
    _olhar = { k: 'jaco', lado: -1, a: 71.7, b: 72.2 };
    const gl = ease(t, 71.75, 72.15);
    P_('jaco', JX, JZ, { e: fala(t, 69.68, 73.6, 'falaCalmo', 'calmo'), look: -0.6 * gl, cabeca: -5 * gl, ...(pk > 0 ? peito(pk) : tuDe(TU_L2, gk)) });
    _obj = ['pedra', [PEDRA.m]]; _objMin = 0.10;
  } else if (t < 75.25) {
    // ——— 26 · "e de tudo que eu ganhar eu devolvo…": de perto, 3/4: Jacó POUSA a mão esquerda na coluna (encosta em "devolvo", 74,96) enquanto promete ———
    _cena = '26 devolvo'; _foco = ['jaco']; _alt = 0.40;
    amb('manha');
    const JX = COL.x + 0.55, JZ = COL.z - 0.15, al = [COL.x + 0.3, 1.15, COL.z];
    camMove(t, 73.62, 75.25, pos(al, -22, 3.3, 0.1), pos(al, -24, 3.2, 0.1), al, al, 38);
    colunaPedra(1); frascoNaPedra();
    poe('jaco', JX, JZ);
    const Pt = ptAdereco(PEDRA, 150, 70), M = { ...SOLTO_O, ...maoNo('jaco', -1, Pt) }, k = ease(t, 74.3, 74.9);
    P_('jaco', JX, JZ, { e: fala(t, 73.76, 75.25, 'falaCalmo', 'calmo'), look: -0.35, cabeca: -3, ...angMix(SOLTO_O, M, k) });
    if (k >= 1) _toquePedra = { P: Pt };
    _obj = ['pedra', [PEDRA.m]]; _objMin = 0.10;
  } else if (t < 76.84) {
    // ——— 26b · "…a décima parte.": INSERT desenhado no chão, ao pé da coluna (de 086: fundo, braço em tubo, mão aberta; regras 127/177): DEZ saquinhos de grão separados
    //      (cada um ≥ 3% da altura, sem sobreposição: regras 134/179) à vista na palavra "décima" (75,48); a mão de Jacó (manga marrom) pega o décimo pela boca e o LEVA,
    //      por baixo da fileira, até o pé da coluna em "parte" (chega em 76,2); solta com a mão aberta e sai (regra 159) ———
    _cena = '26b decima'; _foco = []; _alt = 0; _insert = true;
    amb('manha');
    camAt([COL.x + 0.6, 1.6, COL.z + 1.6], [COL.x + 0.6, 0.2, COL.z], 34);
    insertDecima(t, L);   // (o insert cobre a tela inteira: a coluna e o frasco 3D não entram)
    _obj = ['os dez sacos', () => _decima ? Math.min(..._decima.caixas.map(b => b[3] - b[1])) / 1920 : 0]; _objMin = 0.03;
  } else if (t < 80.62) {
    // ——— 27 · "e o mais doido é que ele segue viagem carregando essa promessa no peito,": câmera FIXA; Jacó parte pela estrada da esquerda para a direita (≥ 1/3 da largura,
    //      de perfil: regras 38/51/104), a coluna fica para trás, à esquerda; em "promessa" (79,52) um calor dourado acende ATRÁS do peito dele (regra 13) ———
    _cena = '27 segue'; _foco = ['jaco']; _alt = 0.25; _dirKey = 'viagem';
    amb('manha');
    camAt([COL.x + 1.35, 1.3, COL.z + 8.9], [COL.x + 1.35, 1.2, COL.z - 0.1], 40);
    colunaPedra(1); frascoNaPedra();
    const x = COL.x + 0.7 + 1.95 * clamp((t - 76.86) / 3.74);
    P_('jaco', x, COL.z - 0.05, { e: 'serenoN', look: 0.3, ...passo(t, 6.2) });
    glowPeito('jaco', 0.65 * ease(t, 79.3, 79.9), 0.95);
    _partida = { jaco: proj(x, 0.9, COL.z - 0.05)[0] };
  } else {
    // ——— 28 · "como se uma noite comum tivesse virado um antes e depois na vida.": a COLUNA com o óleo, sozinha no lugar, de manhã; a câmera sobe devagar dela até o céu
    //      claro (o lugar mudou) ———
    _cena = '28 antes depois'; _foco = []; _alt = 0;
    amb('manha');
    camMove(t, 80.62, 85.2, [COL.x - 0.4, 0.75, COL.z + 3.0], [COL.x - 0.4, 1.6, COL.z + 4.4], [COL.x, 0.6, COL.z], [COL.x, 1.5, COL.z - 4], 40);
    colunaPedra(1); frascoNaPedra();
    _obj = ['pedra', [PEDRA.m]]; _objMin = 0.10;
  }

  if (LUA.visible) noiteLua();   // depois da câmera do quadro
  if (MOLDURA.visible) moldura(true);
  if (cards.jaco.m.visible && _pose.jaco && _frascoEst !== 'mao' && !_insert) frascoCinto();   // o frasco no cinto em todo plano com o cartão de Jacó (viaja com ele desde o 01)
  if (TESTE) testeQuebra(TESTE, t);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra da AUDIT (sh scratchpad/089/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  if (T === 'cortado' && em('01')) { cards.jaco.m.position.x -= 1.4; cards.jaco.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('21') && _pose.jaco) Object.assign(_pose.jaco.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('21') && _pose.jaco) Object.assign(_pose.jaco.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('21') && _pose.jaco && t > 61.3) { const Pp = _pose.jaco.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('02') && _pose.jaco && Math.abs(t - 6.4) < 0.05) _pose.jaco.blink = true;
  if (T === 'fala' && em('23')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('20')) { hemi.intensity *= 1 + 4 * ease(t, 58.0, 58.3); key.intensity *= 1 + 4 * ease(t, 58.0, 58.3); }
  if (T === 'brilhoCorte' && em('18')) { hemi.intensity *= 0.3; key.intensity *= 0.3; }
  if (T === 'cabecaFora' && em('21')) camAt([COL.x + 0.85, 0.6, COL.z + 2.0], [COL.x + 0.85, 0.45, COL.z - 1], 40, false);
  if (T === 'fatia' && em('10')) { cards.n1.m.position.x -= 3.3; cards.n1.m.updateMatrixWorld(); }
  if (T === 'grupoPouco' && em('10')) ['n1', 'n2', 'n3'].forEach(k => cards[k].m.visible = false);
  if (T === 'ceuFaixa' && em('20')) { skyMat.uniforms.top.value.set('#8a8a8e'); skyMat.uniforms.hor.value.set('#9a9a9c'); }
  if (T === 'colunaClose' && em('21')) luzSobre(CIL_J, POCA_J, 1);
  if (T === 'bracoT' && em('22') && _pose.jaco) Object.assign(_pose.jaco.arms, ikFora(1, 500, 575));
  if (T === 'partidaCurta' && em('27') && cards.jaco.m.visible) { const P = cards.jaco.m.position; _partida = { jaco: proj(COL.x + 0.85 + 0.3 * clamp((t - 76.9) / 3.7), P.y + 0.9, P.z)[0] }; }
  if (T === 'dirInvertida' && em('27') && cards.jaco.m.visible) { const P = cards.jaco.m.position; _partida = { jaco: proj(COL.x + 3.0 - 2.15 * clamp((t - 76.9) / 3.7), P.y + 0.9, P.z)[0] }; }
  // ——— [089] ———
  if (T === 'deitadoBaixo' && em('05')) camAt([SONO.x - 0.5, 0.9, SONO.z + 6.5], [SONO.x - 0.5, 0.6, SONO.z - 0.3], 40, false);
  if (T === 'cabecaLonge' && em('09') && _chao) _chao.cabeca = [_chao.cabeca[0] + 600, _chao.cabeca[1]];
  if (T === 'pedraCortada' && em('09')) { const p = cam.position; camAt([p.x + 2.2, p.y, p.z], [SONO.x + 2.2 - 0.1, 0.25, SONO.z - 0.25], 42, false); }
  if (T === 'anjoSemAsa' && em('07')) ASAS.anjo2.forEach(a => a.m.visible = false);
  if (T === 'anjoCabeca' && em('07')) { const a = cards.anjo1.m.position; cards.anjo2.m.position.set(a.x + 0.05, a.y + 2.4, a.z - 0.7); cards.anjo2.m.updateMatrixWorld(true); }
  if (T === 'asaFora' && em('07')) { const p = cam.position; camAt([p.x, p.y, p.z - 4.5], [p.x, p.y, 0], 40, false); }
  if (T === 'deusSemLuz' && em('08') && t > 23.3) CIL_D.set(0);
  if (T === 'deusSolto' && em('08')) CIL_D.G.position.y += 3;
  if (T === 'deusDisco' && em('08')) glowT('p', ESC_TOP.x - 0.9, ESC_TOP.y + 2.0, 0.5, 1.2, 0.9, 1.2);
  if (T === 'frascoLonge' && em('19') && FRASCO.m.visible) { FRASCO.m.position.x += 0.25; FRASCO.m.updateMatrixWorld(); }
  if (T === 'bicoRosto' && em('19') && FRASCO.m.visible) { const F = rostoCartao('jaco'), Bc = ptAdereco(FRASCO, ...FR_BICO); FRASCO.m.position.add(F.clone().sub(Bc).multiplyScalar(0.8)); FRASCO.m.updateMatrixWorld(); }
  if (T === 'oleoSobe' && em('19') && _oleo) _oleo.fim = _oleo.ini.clone().add(V3(0.05, 0.1, 0));
  if (T === 'oleoNaoChega' && em('19') && _oleo) _oleo.fim = _oleo.ini.clone().lerp(_oleo.alvo, 0.4);
  if (T === 'oleoBico' && em('19') && _oleo) _oleo.ini = _oleo.ini.clone().add(V3(-0.15, 0, 0));
  if (T === 'colunaTorta' && em('20')) { ancoraRot(PEDRA, ...PED_BASE, COL.clone(), '#ffffff', '1.00', 0.5); }
  if (T === 'pedraSolta' && em('20')) { PEDRA.m.position.y += 0.6; PEDRA.m.updateMatrixWorld(); }
  if (T === 'pedraTronco' && em('18') && cards.jaco.m.visible && _coluna) { const P = cards.jaco.m.position; PEDRA.m.position.set(P.x, 0.75, P.z + 0.3); PEDRA.m.updateMatrixWorld(); }
  if (T === 'sonhoSemMoldura' && em('07')) MOLDURA.visible = false;
  if (T === 'toqueLonge' && em('26') && _toquePedra) _toquePedra.P = _toquePedra.P.clone().add(V3(0, 0.25, 0));
  // ——— [089 revisão] regras 192/193, frasco pela mão, décima, ajoelhado com solas, coluna na borda ———
  if (T === 'jumpCut' && em('22')) { const al = [COL.x + 0.85, 1.3, COL.z - 0.15]; camAt(pos(al, 0, 2.85, 0.05), al, 36); }   // (com a câmera do plano registrada: a escolha das nuvens não a desfaz)
  if (T === 'maoSalta' && em('22') && _pose.jaco && t < 62.75) Object.assign(_pose.jaco.arms, SOLTO_O);
  if (T === 'frascoCorte' && em('19') && t < 55.6) _frascoEst = 'mao';
  if (T === 'frascoSolto' && em('20') && FRASCO.m.visible) { FRASCO.m.position.y += 0.2; FRASCO.m.updateMatrixWorld(); }
  if (T === 'figClareia' && em('10') && cards.n1.m.visible) { const F = frente(rostoCartao('n1'), 0.3); glowT('b', F.x, F.y, F.z, 0.6, 1); glowT('b', F.x, F.y, F.z, 0.4, 1); }
  if (T === 'figRosto' && em('10')) { const a = cards.n1.m.position; cards.n2.m.position.set(a.x + 0.05, 0, a.z - 0.8); cards.n2.m.updateMatrixWorld(); }
  if (T === 'decimaSobre' && em('26b') && _decima) _decima.caixas[1] = _decima.caixas[0].map(v => v + 10);
  if (T === 'decimaPoucos' && em('26b') && _decima) _decima.caixas.pop();
  if (T === 'decimaSemMao' && em('26b') && _decima && _decima.anda) _decima.mao = [0, 0];
  if (T === 'ajSemSolas' && em('03') && _pose.jaco) _pose.jaco.solas = false;
  if (T === 'colunaBorda' && em('25')) { PEDRA.m.position.addScaledVector(camR(), -0.55); PEDRA.m.updateMatrixWorld(); }
  if (T === 'cotoveloPlano' && em('23') && _pose.jaco && t > 66.5 && t < 66.8) { const Pp = _pose.jaco.arms, m = bracoPos(Pp, 1).mao; Object.assign(Pp, ikRamo(1, m[0], m[1], -ramoDe(Pp, 1))); }
  if (T === 'expressaoCorte' && em('22') && _pose.jaco && t < 62.7) _pose.jaco.e = 'alegre';
  if (T === 'apontaFora' && em('20') && _pose.jaco && t > 57.8) Object.assign(_pose.jaco.arms, ikBaixo(-1, 150, 300));
  if (T === 'antebracoMeio' && em('04') && _pose.jaco) Object.assign(_pose.jaco.arms, ikRamo(1, 275, 560, 1));
  if (T === 'pedraMaoLonge' && em('04') && _segura.length) _segura[0].P = _segura[0].P.clone().add(V3(0, 0.25, 0));
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco), base2 = lumRosto(r0.todos || []); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco), com2 = lumRosto(r.todos || []);
  for (const k of Object.keys(com2)) if (base2[k] > 0 && com2[k] / base2[k] - 1 > 0.25) r.caixas.push(`ROSTO de ${k} clareado por efeito +${((com2[k] / base2[k] - 1) * 100).toFixed(0)}% (regra 193: vale para figurantes)`); delete r.todos;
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