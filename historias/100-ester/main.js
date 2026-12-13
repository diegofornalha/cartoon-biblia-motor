// 100 · Ester salva o povo de Deus (narração 097_ester-salva-o-povo-de-deus.mp3, 91,52 s; a última palavra termina em 91,60) — estilo Cartoon 3D.
// Sem texto, letras ou números: o DECRETO é um rolo EM BRANCO (p.carta, nunca o p.decreto antigo, que tem traços de escrita). Deus não é citado na narração: nenhuma luz divina.
// Nada de violência: NÃO existe forca nem enforcamento na tela. "arma uma forca" = Hamã sozinho, de perto, com o sorriso torto, abrindo um rolo em branco (o plano);
//   "manda enforcar" = o rei dá a ordem (palma para cima, cara firme) e Hamã é LEVADO PARA FORA por dois guardas que andam ao lado dele SEM encostar (regra 170), de cabeça baixa.
// Ester é a rainha: coroa (o D.coroa já aprovado), roupa fechada, rosto sereno; nunca expressão de carinho proibida, nunca inclinada (lean), nunca braço nu.
// O cetro de ouro é um adereço 3D PELA MÃO do rei (regra 16), legível (≥ 10% da altura) e inteiro, apontando para Ester (regra 19: nunca acima da cabeça de quem segura).
// O jejum: o povo AJOELHADO de cabeça baixa, com as SOLAS à vista (marcador, regra 53) e câmera a ≥ 35° de cima (regra 57); três LAMPADÁRIOS se acendem um a um em "três dias".
// "Para um momento como este": a AMPULHETA ao lado de Ester (o último grão cai em "tempo") e ela ergue o rosto e põe a mão DEITADA no peito.
// Banquetes dignos (de 088): mesa com toalha, pães, frutas, jarros e a travessa coberta; todos EM PÉ atrás do tampo; ninguém bebe, dança ou gargalha.
// Lugares (distantes no mundo): salão do trono (x = −200), quarto do rei à noite (x = −300), pátio do banquete (x = −400), cidade de Susã com a porta do rei (x = 800).
// Base: 095-colossenses-servico (a aprovada MAIS RECENTE, com as regras 194/195 medidas pelo DESENHO): infraestrutura, poses, auditoria inteira e os blocos de 088
//   (cartão que SURGE, CITADO escondido, braço enganchado) e de 090 (MÃO NO PEITO ≥ 2/3, figurante clareado) — os mesmos que a 094 aprovou — + o banquete digno de 088
//   + bloco [100] (cetro, Ester recatada, escolta sem contato, jejum ajoelhado, rolo em branco, banquete digno, nenhuma luz divina, a conta dos lampadários, a ampulheta, colunas atrás da cabeça).
//   Casos que PRECISAM falhar: testeQuebra() (?teste=…), em scratchpad/100/testes.sh.

import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 92.32;   // áudio (91,52) + respiro de 0,8 s do render.sh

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

// ——— [095] a LAMPARINA de barro (corpo, bico, alça) com a CHAMA_L (cone emissivo) — um grupo só, posto no banquinho (12–15, 27) ou em cima do cesto (29, 30) ———
const LAMPA = new THREE.Group(); scene.add(LAMPA);
const CHAMA_L = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.055, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a', fog: false }));
{ const barro = toon('#b8743a'), barro2 = toon('#9a5a2a');
  add(LAMPA, new THREE.Mesh(elipG(0.075, 0.032, 0.055), barro), 0, 0.032, 0, 0.008);
  add(LAMPA, new THREE.Mesh(elipG(0.03, 0.012, 0.022), barro2), 0, 0.064, 0, 0.005);
  const bico = add(LAMPA, new THREE.Mesh(cil(0.014, 0.022, 0.06, 10), barro), 0.075, 0.05, 0, 0.006); bico.rotation.z = -1.2;
  const alca = add(LAMPA, new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.007, 6, 12), barro2), -0.08, 0.045, 0, 0.004); alca.rotation.y = Math.PI / 2;
  CHAMA_L.position.set(0.098, 0.088, 0); LAMPA.add(CHAMA_L); }
LAMPA.visible = false;
const chamaW = () => CHAMA_L.getWorldPosition(V3(0, 0, 0));
// ═════════ [100] LUGARES (distantes no mundo: um chão nunca invade o outro) ═════════
const PX = -200, QX = -300, BX = -400, AX = 800;
// as COLUNAS (fustes verticais): a AUDIT [100] acusa coluna atrás da cabeça de alguém (regras 109/120)
const COLUNAS = [];
function coluna3(x, z, h = 5.6, r = 0.32, cor = '#f2e8d4') { const m = toon(cor), G = new THREE.Group(); scene.add(G);
  add(G, new THREE.Mesh(cil(r, r * 1.08, h, 18), m), x, h / 2, z, 0.03);
  add(G, new THREE.Mesh(box(r * 2.8, 0.22, r * 2.8), toon('#e2d2b0')), x, 0.11, z, 0.02);
  add(G, new THREE.Mesh(box(r * 2.8, 0.26, r * 2.8), toon('#e2d2b0')), x, h - 0.13, z, 0.02);
  COLUNAS.push({ g: G, A: V3(x, 0, z), B: V3(x, h, z), r: r * 1.4 }); return G; }
// ——— SALÃO DO TRONO (x = −200): piso de lajes, parede do fundo de pedra clara, cortinas roxas com barra dourada, o TRONO num estrado à direita e a GRANDE PORTA à esquerda ———
const TRONO = V3(PX + 3.5, 0, -2.75), PORTA_S = V3(PX - 4.4, 0, -4.38);
{ add(scene, new THREE.Mesh(box(26, 0.06, 18), toon('#ffffff', { map: pisoTx('#e6d6b8', 'rgba(150,115,70,.35)', 10) })), PX, 0, 0, 0);
  const pedra = toon('#ffffff', { map: blocoTx('#ead8b6', 3) });
  add(scene, new THREE.Mesh(box(26, 6.2, 0.4), pedra), PX, 3.1, -4.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.4, 6.2, 18), pedra), PX + s * 12, 3.1, 0, 0.04);
  add(scene, new THREE.Mesh(box(26, 0.3, 18), toon('#8a6040')), PX, 6.25, 0, 0.03);   // o teto (nada de céu dentro do salão: regra 89)
  // cortinas (roxo com a barra dourada) penduradas na parede do fundo
  const cortina = textura('#7a64b8', g => { for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(20,10,50,.28)' : 'rgba(255,255,255,.08)'; g.fillRect(i * 57, 0, 30, 512); } g.fillStyle = '#e2b040'; g.fillRect(0, 470, 512, 42); }, 1);
  for (const [x, w] of [[PX - 1.7, 2.0], [PX + 3.5, 3.0], [PX + 7.6, 2.0], [PX - 8.4, 2.0]]) add(scene, new THREE.Mesh(box(w, 4.4, 0.06), toon('#ffffff', { map: cortina })), x, 3.4, -4.36, 0.02);
  // a GRANDE PORTA (fechada): duas folhas de madeira escura com cravos dourados, o batente dourado
  const mad = textura('#6a3e22', g => { for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? 'rgba(40,20,10,.22)' : 'rgba(255,220,180,.06)'; g.fillRect(i * 52, 0, 48, 512); } g.fillStyle = '#e2b040'; for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { g.beginPath(); g.arc(64 + c * 128, 50 + r * 84, 9, 0, 7); g.fill(); } }, 1);
  add(scene, new THREE.Mesh(box(2.7, 3.9, 0.12), toon('#c89a40')), PORTA_S.x, 1.95, -4.42, 0.02);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(1.1, 3.6, 0.08), toon('#ffffff', { map: mad })), PORTA_S.x + s * 0.57, 1.8, -4.34, 0.015);
  // o ESTRADO e o TRONO de ouro (encosto baixo: nunca vira auréola atrás da cabeça do rei), com a almofada roxa
  add(scene, new THREE.Mesh(box(2.6, 0.2, 2.0), toon('#c8a878')), TRONO.x, 0.1, TRONO.z - 0.2, 0.02);
  const ouro = toon('#e0b040');
  add(scene, new THREE.Mesh(box(1.05, 0.5, 0.75), ouro), TRONO.x, 0.45, TRONO.z - 0.3, 0.02);
  add(scene, new THREE.Mesh(box(0.95, 0.1, 0.65), toon('#6a3a9a')), TRONO.x, 0.75, TRONO.z - 0.28, 0.012);
  add(scene, new THREE.Mesh(box(1.05, 1.15, 0.14), ouro), TRONO.x, 1.15, TRONO.z - 0.62, 0.02);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.12, 0.38, 0.7), ouro), TRONO.x + s * 0.52, 0.86, TRONO.z - 0.3, 0.012);
  coluna3(PX - 6.4, -3.95); coluna3(PX + 9.4, -3.95);
}
// ——— QUARTO DO REI (x = −300), à noite: parede de reboco, a JANELA com a lua, a cama com a coberta roxa e o lampadário aceso ———
{ const madeira = textura('#a8784a', g => { for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? 'rgba(90,50,20,.18)' : 'rgba(255,230,190,.10)'; g.fillRect(0, i * 43, 512, 41); } }, 3);
  add(scene, new THREE.Mesh(box(12, 0.06, 10), toon('#ffffff', { map: madeira })), QX, 0, 0.5, 0);
  const reboco = textura('#e4c8a0', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,220' : '150,110,70'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(12, 4.2, 0.3), toon('#ffffff', { map: reboco })), QX, 2.1, -2.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 4.2, 8), toon('#ffffff', { map: reboco })), QX + s * 5.0, 2.1, 0.8, 0.04);
  add(scene, new THREE.Mesh(box(12, 0.3, 10), toon('#6a4a30')), QX, 4.25, 0.5, 0.03);
  // a janela: o céu da noite (plano azul-escuro, sem a esfera do céu) com a lua e duas estrelinhas, a moldura de madeira
  add(scene, new THREE.Mesh(box(1.5, 1.4, 0.04), new THREE.MeshBasicMaterial({ color: '#22306a' })), QX - 2.3, 2.25, -2.43, 0);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.2, 24), new THREE.MeshBasicMaterial({ color: '#fff4d0' })), QX - 2.65, 2.55, -2.4, 0);
  for (const [x, y] of [[-1.95, 2.7], [-2.0, 2.05]]) add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.035, 10), new THREE.MeshBasicMaterial({ color: '#fff6d8' })), QX + x, y, -2.4, 0);
  for (const [w, h, x, y] of [[1.7, 0.1, 0, 0.75], [1.7, 0.1, 0, -0.75], [0.1, 1.6, 0.8, 0], [0.1, 1.6, -0.8, 0], [0.06, 1.4, 0, 0]]) add(scene, new THREE.Mesh(box(w, h, 0.08), toon('#7a5434')), QX - 2.3 + x, 2.25 + y, -2.38, 0.012);
  // a cama (encostada na parede, à direita): base de madeira, colchão claro, coberta roxa e o travesseiro
  add(scene, new THREE.Mesh(box(2.1, 0.42, 1.2), toon('#8a5a34')), QX + 2.6, 0.21, -1.75, 0.02);
  add(scene, new THREE.Mesh(box(2.0, 0.16, 1.1), toon('#f2ead8')), QX + 2.6, 0.5, -1.75, 0.015);
  add(scene, new THREE.Mesh(box(1.4, 0.06, 1.14), toon('#5a3a8a')), QX + 2.9, 0.6, -1.75, 0.012);
  add(scene, new THREE.Mesh(elipG(0.3, 0.09, 0.4), toon('#fbf6ea')), QX + 1.85, 0.66, -1.75, 0.01);
  add(scene, new THREE.Mesh(box(0.14, 1.1, 1.2), toon('#7a4a2a')), QX + 1.5, 0.55, -1.75, 0.015);
}
const LAMP_Q = V3(QX - 1.15, 1.42, -1.6);   // a chama do lampadário do quarto
{ const br = toon('#b8843a'); add(scene, new THREE.Mesh(cil(0.03, 0.03, 1.3, 10), br), LAMP_Q.x, 0.65, LAMP_Q.z, 0.01); add(scene, new THREE.Mesh(cil(0.16, 0.2, 0.05, 14), br), LAMP_Q.x, 0.025, LAMP_Q.z, 0.01);
  add(scene, new THREE.Mesh(cil(0.12, 0.05, 0.1, 14), br), LAMP_Q.x, 1.35, LAMP_Q.z, 0.01); add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 10), new THREE.MeshBasicMaterial({ color: '#ffb83a' })), LAMP_Q.x, LAMP_Q.y, LAMP_Q.z, 0); }
// ——— PÁTIO DO BANQUETE (x = −400, de 088): lajes, o muro do fundo com lamparinas, a MESA comprida com toalha (pães, frutas, jarros, a travessa coberta), sem bancos ———
const MESA_B = { x: BX, z: -1.9, w: 3.0, h: 0.8, d: 0.85 };
{ add(scene, new THREE.Mesh(box(40, 0.06, 30), toon('#ffffff', { map: pisoTx('#d8c49a', 'rgba(140,110,70,.3)', 14) })), BX, 0, -2, 0);
  add(scene, new THREE.Mesh(box(16, 3.2, 0.4), toon('#ffffff', { map: blocoTx('#e2c898', 3) })), BX, 1.6, -4.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.4, 3.2, 9), toon('#ffffff', { map: blocoTx('#e2c898', 2) })), BX + s * 7.8, 1.6, -0.4, 0.04);
  morros(BX, -80, 6, 170);
  const M = MESA_B, mad = toon('#8a5a30');
  add(scene, new THREE.Mesh(box(M.w, 0.07, M.d), mad), M.x, M.h - 0.035, M.z, 0.015);
  add(scene, new THREE.Mesh(box(M.w + 0.04, 0.52, M.d + 0.04), toon('#ffffff', { map: textura('#f4ecd8', g => { g.fillStyle = '#5a3a8a'; g.fillRect(0, 440, 512, 30); g.fillStyle = '#e8b830'; g.fillRect(0, 474, 512, 12); }, 1) })), M.x, M.h - 0.3, M.z, 0.015);   // a toalha (as pernas da mesa não aparecem)
  add(scene, new THREE.Mesh(box(M.w - 0.1, 0.27, M.d - 0.1), toon('#6a4428')), M.x, 0.14, M.z, 0);
  const paoMat = toon('#c8823a'), corte = toon('#f2d898');
  for (let i = 0; i < 4; i++) { const p = add(scene, new THREE.Mesh(elipG(0.14, 0.06, 0.1), paoMat), M.x - 1.15 + i * 0.75, M.h + 0.05, M.z + 0.18, 0.01);
    for (let c = -1; c <= 1; c++) add(p, new THREE.Mesh(box(0.012, 0.02, 0.12), corte), c * 0.06, 0.055, 0, 0).rotation.y = 0.5; }
  for (let i = 0; i < 3; i++) { const x = M.x - 0.8 + i * 0.9; add(scene, new THREE.Mesh(cil(0.18, 0.12, 0.07, 16), toon('#d8a640')), x, M.h + 0.04, M.z - 0.12, 0.012);
    for (let f = 0; f < 5; f++) add(scene, new THREE.Mesh(esfera(0.055, 10, 8), toon(['#c8302a', '#6a2a7a', '#f0902a', '#8aa83a', '#c8302a'][f])), x - 0.08 + (f % 3) * 0.08, M.h + 0.12 + Math.floor(f / 3) * 0.06, M.z - 0.12 + (f % 2) * 0.04, 0.006); }
  for (const x of [M.x - 1.35, M.x + 1.35]) add(scene, new THREE.Mesh(cil(0.08, 0.11, 0.3, 12), toon('#b8743a')), x, M.h + 0.15, M.z - 0.2, 0.012);   // os jarros (ninguém bebe)
  add(scene, new THREE.Mesh(cil(0.32, 0.26, 0.04, 20), toon('#e8e2d0')), M.x + 0.4, M.h + 0.02, M.z + 0.05, 0.012);   // a travessa com a TAMPA em cúpula
  add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.25, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon('#e8c060')), M.x + 0.4, M.h + 0.04, M.z + 0.05, 0.012);
  add(scene, new THREE.Mesh(esfera(0.035, 8, 6), toon('#a87a2a')), M.x + 0.4, M.h + 0.31, M.z + 0.05, 0.008);
}
const LAMP_B = [[BX - 4.5, 2.75, -4.35], [BX - 2.2, 2.75, -4.35], [BX + 2.2, 2.75, -4.35], [BX + 4.5, 2.75, -4.35]];
for (const [x, y, z] of LAMP_B) { add(scene, new THREE.Mesh(box(0.4, 0.12, 0.25), toon('#a87a4a')), x, y - 0.12, z, 0.012); add(scene, new THREE.Mesh(elipG(0.1, 0.045, 0.06), toon('#b8743a')), x, y, z + 0.04, 0.01); }
// ——— CIDADE DE SUSÃ (x = 800): terra batida, a muralha com a PORTA DO REI ao fundo, casas de barro, oliveiras ———
// [regras 109/120] as caixas com ARESTAS verticais (casas e as duas torres da porta): a AUDIT confere as arestas contra o topo das cabeças
const MUR = { z: -22, s: 0.8 }, PORTA_DX = -13.0;   // [100 rev 2] a porta do rei FORA de todos os quadros da cidade (ela surgia e sumia nos cortes 3→4 e 16→17; regra 68)
const CASAS_P = [[AX - 19.0, -29.0, 3.0, 2.8, 2.6, '#efe0c0'], [AX - 15.8, -31.0, 3.2, 3.3, 2.6, '#e8d4ac'], [AX + 16.6, -30.0, 3.0, 3.0, 2.6, '#e2caa0'], [AX + 19.8, -32.0, 3.0, 3.6, 2.6, '#f2e6cc']];
const TORRES = [[AX, MUR.z, 40 * MUR.s, 4.2 * MUR.s, 1.4 * MUR.s]];   // [100] a muralha SEM torres (as arestas das torres passavam atrás das cabeças: regra 109); as pontas do muro (x ± 16) ficam fora dos quadros e entram na AUDIT
{ add(scene, new THREE.Mesh(box(70, 0.06, 60), toon('#ffffff', { map: terraTx('#d8bc88', 14) })), AX, 0, -6, 0);
  for (const [x, z, w, h, d, c] of CASAS_P) casa(x, z, w, h, d, c);
  { const s = MUR.s, larg = 40, x = AX + PORTA_DX, z = MUR.z, muro = toon('#ffffff', { map: blocoTx('#e6cc94', 3) }), muro2 = toon('#ffffff', { map: blocoTx('#dcc088', 1) });
    add(scene, new THREE.Mesh(box(larg * s, 4.2 * s, 1.4 * s), muro), AX, 2.1 * s, z, 0.04 * s);
    for (let i = 0; i * 1.05 * s <= larg * s / 2 - 0.3 * s; i++) for (const sg of i ? [-1, 1] : [1]) add(scene, new THREE.Mesh(box(0.62 * s, 0.55 * s, 1.4 * s), muro2), AX + sg * i * 1.05 * s, 4.47 * s, z, 0.025 * s);
    const PG = grupoCen('porta');   // [100 rev 2] a porta entra no CENARIO: cortada na borda = ERRO (regra 68) e sai do plano inteira
    const esc = new THREE.MeshBasicMaterial({ color: '#4a3020' });   // a PORTA DO REI: o vão em arco (escuro, sem folha) com o batente dourado
    const g = 1.25 * s; add(PG, new THREE.Mesh(box(2.4 * g, 2.5 * g, 0.06 * s), toon('#c89a40')), x, 1.25 * g, z + 0.71 * s, 0);
    add(PG, new THREE.Mesh(box(2.0 * g, 2.3 * g, 0.06 * s), esc), x, 1.15 * g, z + 0.74 * s, 0);
    add(PG, new THREE.Mesh(new THREE.CircleGeometry(1.0 * g, 24, 0, Math.PI), esc), x, 2.3 * g, z + 0.76 * s, 0); }
  morros(AX, -80, 6, 170); oliveira(AX - 9.5, -4.2, 1.0); oliveira(AX + 10.5, -4.8, 1.05);
}
CASAS_P.push(...TORRES);   // [100] as torres da porta do rei também entram na AUDIT das arestas (regra 109)
// ——— [100] ADEREÇOS 3D ———
// o CETRO de ouro (0,95 m): haste, anéis e a bola na ponta. Origem = a pega (na mão), eixo +y = para a ponta
const CETRO = new THREE.Group(); scene.add(CETRO);
const CETRO_L = 0.95;
{ const ouro = toon('#f2c230', { emissive: new THREE.Color('#a87000'), emissiveIntensity: 0.15 });
  add(CETRO, new THREE.Mesh(cil(0.022, 0.026, CETRO_L, 12), ouro), 0, CETRO_L / 2 - 0.06, 0, 0.012);
  add(CETRO, new THREE.Mesh(esfera(0.075, 16, 12), ouro), 0, CETRO_L - 0.02, 0, 0.012);
  for (const y of [0.12, CETRO_L - 0.14]) add(CETRO, new THREE.Mesh(cil(0.04, 0.04, 0.04, 12), toon('#d89a20')), 0, y, 0, 0.008); }
CETRO.visible = false;
const CETRO_PONTA = () => CETRO.localToWorld(V3(0, CETRO_L - 0.02, 0));
// a AMPULHETA (0,62 m) num pedestal: armação de madeira, o vidro claro e a AREIA que desce (a de cima encolhe, o monte de baixo cresce)
const AMPU = new THREE.Group(); scene.add(AMPU);
const AMPU_AREIA = {};
{ const mad = toon('#7a4a24'), vidro = new THREE.MeshToonMaterial({ color: '#dff2f6', gradientMap: grad3, transparent: true, opacity: 0.42, depthWrite: false });
  add(AMPU, new THREE.Mesh(cil(0.17, 0.2, 1.0, 14), toon('#d8c8a8')), 0, 0.5, 0, 0.02);   // o pedestal
  for (const y of [1.02, 1.6]) add(AMPU, new THREE.Mesh(cil(0.16, 0.16, 0.04, 16), mad), 0, y, 0, 0.01);
  for (const s of [-1, 1]) add(AMPU, new THREE.Mesh(cil(0.014, 0.014, 0.58, 8), mad), s * 0.13, 1.31, 0, 0.006);
  const areia = toon('#e8b850');
  AMPU_AREIA.cima = add(AMPU, new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.22, 16), areia), 0, 1.43, 0, 0.005);
  AMPU_AREIA.baixo = add(AMPU, new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.2, 16), areia), 0, 1.14, 0, 0.005);
  AMPU_AREIA.fio = add(AMPU, new THREE.Mesh(cil(0.006, 0.006, 0.22, 6), areia), 0, 1.24, 0, 0);
  for (const [y, f] of [[1.45, 1], [1.17, -1]]) { const v = add(AMPU, new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.27, 18, 1, true), vidro), 0, y, 0, 0); v.rotation.x = f > 0 ? Math.PI : 0; v.renderOrder = 3; } }
AMPU.visible = false;
function ampulheta(P, k) { AMPU.visible = true; AMPU.position.copy(P); AMPU.updateMatrixWorld(true);
  const c = AMPU_AREIA.cima, b = AMPU_AREIA.baixo, f = AMPU_AREIA.fio, kc = Math.max(0.02, 1 - k);
  c.scale.set(Math.sqrt(kc), kc, Math.sqrt(kc)); c.position.y = 1.32 + 0.11 * kc; c.rotation.x = Math.PI;
  const kb = 0.15 + 0.85 * k; b.scale.set(Math.sqrt(kb), kb, Math.sqrt(kb)); b.position.y = 1.04 + 0.1 * kb; f.visible = k < 0.999; }
// os três LAMPADÁRIOS da vigília (1,05 m): coluna de bronze, a tigela e a chama (a conta dos "três dias")
const LAMPADS = [0, 1, 2].map(() => { const G = new THREE.Group(); scene.add(G); const br = toon('#b8843a');
  add(G, new THREE.Mesh(cil(0.035, 0.04, 0.95, 10), br), 0, 0.475, 0, 0.01); add(G, new THREE.Mesh(cil(0.17, 0.22, 0.06, 14), br), 0, 0.03, 0, 0.01);
  add(G, new THREE.Mesh(cil(0.15, 0.06, 0.12, 14), br), 0, 1.0, 0, 0.01);
  const ch = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a' })); ch.position.y = 1.13; G.add(ch); G.userData.chama = ch; G.visible = false; return G; });
// a MESA DA FESTA na praça (a mesma mesa digna do banquete: toalha, pães, frutas, jarros; sem bebida à vista na mão de ninguém) — só no plano 44
const MESA_F = new THREE.Group(); scene.add(MESA_F);
{ const M = { w: 4.2, h: 0.8, d: 0.8 }, mad = toon('#8a5a30');
  add(MESA_F, new THREE.Mesh(box(M.w, 0.07, M.d), mad), 0, M.h - 0.035, 0, 0.015);
  add(MESA_F, new THREE.Mesh(box(M.w + 0.04, 0.52, M.d + 0.04), toon('#ffffff', { map: textura('#f4ecd8', g => { g.fillStyle = '#2f5fae'; g.fillRect(0, 440, 512, 30); g.fillStyle = '#e8b830'; g.fillRect(0, 474, 512, 12); }, 1) })), 0, M.h - 0.3, 0, 0.015);
  add(MESA_F, new THREE.Mesh(box(M.w - 0.1, 0.27, M.d - 0.1), toon('#6a4428')), 0, 0.14, 0, 0);
  for (let i = 0; i < 5; i++) add(MESA_F, new THREE.Mesh(elipG(0.14, 0.06, 0.1), toon('#c8823a')), -1.7 + i * 0.85, M.h + 0.05, 0.12, 0.01);
  for (let i = 0; i < 4; i++) { const x = -1.3 + i * 0.86; add(MESA_F, new THREE.Mesh(cil(0.18, 0.12, 0.07, 16), toon('#d8a640')), x, M.h + 0.04, -0.12, 0.012);
    for (let f = 0; f < 5; f++) add(MESA_F, new THREE.Mesh(esfera(0.055, 10, 8), toon(['#c8302a', '#6a2a7a', '#f0902a', '#8aa83a', '#c8302a'][f])), x - 0.08 + (f % 3) * 0.08, M.h + 0.12 + Math.floor(f / 3) * 0.06, -0.12 + (f % 2) * 0.04, 0.006); } }
MESA_F.visible = false;
// ——— [100] ELENCO: ESTER (a rainha: manto azul fechado, coroa de ouro, cabelo comprido), o REI Assuero (roxo, coroa e colar de ouro), HAMÃ (vinho escuro, turbante escuro
//     com a faixa dourada), MARDOQUEU em três roupas (corte seco entre elas, lição 015): de SACO (luto), comum (azul) e a roupa de HONRA (azul-real com o colar), HATAQUE
//     (o servo: túnica cor de areia e turbante claro), o ARAUTO (verde), dois GUARDAS (capacete, sem lança), duas SERVAS (véu), o MÚSICO (lira) e o POVO (f1…f9, o velho e a criança) ———
const ELENCO = {
  ester: { pele: '#e2b48c', manto: '#4a7cc6', barra: '#e8c050', faixa: '#f2e6c8', cabelo: '#2a1810', estilo: 'longo', coroa: '#f2c230', cilios: true },
  rei: { pele: '#d9a87e', manto: '#7a44a0', barra: '#e8c050', faixa: '#e8c050', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', coroa: '#f2c230', colar: '#e8b830' },
  hama: { pele: '#c99a72', manto: '#9a3040', barra: '#2a1a22', faixa: '#e8b830', cabelo: '#141018', estilo: 'curto', barba: '#141018', turbante: '#2e2840', turbante2: '#c8a030' },
  mardS: { pele: '#d0a07a', manto: '#a8916a', saco: true, faixa: '#6a5034', cabelo: '#8a8078', estilo: 'curto', barba: '#a8a098' },
  mardN: { pele: '#d0a07a', manto: '#3d6f8e', faixa: '#e8d8b0', cabelo: '#8a8078', estilo: 'curto', barba: '#a8a098' },
  mardR: { pele: '#d0a07a', manto: '#2a4ea0', barra: '#f2ead8', faixa: '#e8c050', cabelo: '#8a8078', estilo: 'curto', barba: '#a8a098', colar: '#e8b830' },
  hataque: { pele: '#8a5a3e', manto: '#c8a050', faixa: '#6a3a20', cabelo: '#141018', estilo: 'curto', turbante: '#f2ead8', turbante2: '#3a6ac0' },
  arauto: { pele: '#d9a87e', manto: '#3a7a4a', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  gu1: { pele: '#c99a72', manto: '#8a4a2a', faixa: '#3a2a1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', capacete: '#c8a050' },
  gu2: { pele: '#b98a62', manto: '#8a4a2a', faixa: '#3a2a1a', cabelo: '#1e1612', estilo: 'curto', capacete: '#c8a050' },
  s1: { pele: '#d9a87e', manto: '#c86a7a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'longo', capuz: '#f2e6d0', cilios: true },
  s2: { pele: '#c99a72', manto: '#5a9a6a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8dcc0', cilios: true },
  musico: { pele: '#c99a72', manto: '#d8862a', faixa: '#3a2a6a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  f1: { pele: '#d9a87e', manto: '#4f78b0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  f2: { pele: '#c99a72', manto: '#b0583a', barra: '#e6d3b0', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b860', cilios: true },
  f3: { pele: '#e2b48c', manto: '#5a8a4a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  f4: { pele: '#b98a62', manto: '#7a4a7a', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'longo', capuz: '#d8c8e8', cilios: true },
  f5: { pele: '#d0a07a', manto: '#3d7f86', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  f6: { pele: '#8a5a3e', manto: '#c86a4a', faixa: '#f2e6c8', cabelo: '#141018', estilo: 'longo', capuz: '#f2d080', cilios: true },
  f7: { pele: '#e2b48c', manto: '#6a6aa8', faixa: '#e6d3b0', cabelo: '#6a3a1a', estilo: 'curto' },
  f8: { pele: '#c99a72', manto: '#2a9a8a', faixa: '#f2c230', cabelo: '#1e1612', estilo: 'longo', capuz: '#e8e0d0', cilios: true },
  velho: { pele: '#d9a87e', manto: '#8a7a5a', faixa: '#e8dcc0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  cr: { pele: '#e2b48c', manto: '#e8a83a', faixa: '#7a4a2a', cabelo: '#3a2418', estilo: 'curto' },
};
const DISC = [];
const HD = { ester: 2.4, rei: 2.4, hama: 2.4, mardS: 2.4, mardN: 2.4, mardR: 2.4, hataque: 2.4, arauto: 1.6 };
const POVO = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8'];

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
  Object.assign(_pose[k], { palmasK: p.palmasK === undefined ? 1 : p.palmasK, cajado: !!p.cajado, carta: !!p.carta, lanca: p.lanca !== undefined && p.lanca !== null, desc: !!p.pesDescalcos, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu, solas: !!p.solas, decreto: !!p.decreto, perg: !!p.pergaminho, beber: !!p.beber });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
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
    const f = sm(Math.min(1, a / 0.7)), du = OLHO_U + 24 * f, dv = 6 + 22 * f;   /* [100 rev] a lágrima fica perto do olho */   /* [085 revisão 2] em DIAGONAL, do canto de fora do olho para a BORDA do rosto (|u−300| 52 → 96), parando em v ≈ 323, acima da linha da boca (≈ 345) */
    let u = 300 + ng + s * du, v = OLHO_V + ac + dv;
    if (TESTE === 'lagrimaLonge') u = 300 + ng + s * (OLHO_U + 48);
    if (TESTE === 'lagrimaNariz') u = 300 + ng + s * 20;
    if (TESTE === 'lagrimaBoca') { u = 300 + ng + s * lerp(OLHO_U, 32, f); v = OLHO_V + ac + lerp(6, 62, f); }
    const P = poseCartao(k, u, v); if (TESTE === 'lagrimaSobe' && a > 0.2) P.y += 0.1 * (a - 0.2);
    const fase = a < 0.08 ? 'olho' : 'desce', sc = (a < 0.08 ? 0.5 + 0.5 * a / 0.08 : 1) * (1 - sm(Math.max(0, (a - 0.72) / 0.18)));
    if (sc < 0.05) continue;
    for (const q of [2, 4, 6, 8, 10]) if (a > 0.1) gota(aCam(poseCartao(k, u - s * 1.0 * q, v - 0.75 * q), 0.035), 0.16 * esc * sc);   // o RASTRO curto, na mesma diagonal (≤ 11 px)   // o RASTRO curto, colado logo acima (11 px)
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

// quem a frase cita entra no _foco e fica inteiro, com o rosto livre (regras 6/52). (A "casa de Hamã" em 82,12 não cita Hamã como pessoa: ele já foi levado para fora)
const CITA = [
  [0.08, 0.40, ['ester']], [6.00, 6.44, ['mardS']], [17.16, 17.68, ['hataque']], [19.60, 19.92, ['hama']], [21.64, 22.04, ['mardS']], [23.44, 24.16, ['rei']],
  [30.52, 30.92, ['mardS']], [37.08, 37.28, ['ester']], [47.36, 47.44, ['rei']], [50.56, 50.80, ['rei']], [51.64, 52.16, ['hama']], [52.60, 52.88, ['hama']],
  [54.84, 55.36, ['mardN']], [60.24, 60.32, ['rei']], [63.12, 63.52, ['mardN']], [65.40, 65.76, ['hama']], [67.80, 68.24, ['mardR']], [70.48, 70.64, ['ester']],
  [75.92, 76.72, ['hama']], [76.88, 77.04, ['rei']], [78.04, 78.32, ['hama']], [80.92, 81.12, ['ester']], [82.72, 83.20, ['mardR']],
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
    else if (ergue && (br.mao[0] < 295 || bl.mao[0] > 305)) res.caixas.push(`${k}: mão passa da linha do meio (antebraços em X)`);
    else if (ergue && br.mao[0] - bl.mao[0] < 110 && !po.obede && !po.carta) _juntas[k] = br.mao[0] - bl.mao[0]; }   /* [086/091] as duas mãos nos cabos da CARTA enrolando não são 'palmas juntas' (como em 086) */   // [085, como em 078] as duas mãos em volta da manta do bebê não são "palmas juntas" (cruzar continua ERRO: ?teste=bebeX)
  // (G · regras 6/26/52) FATIA de cartão na borda de LADO: parte do corpo (u 150–450, ombro e joelho) dentro e parte fora do quadro = ERRO
  for (const [k] of vis) { let den = 0, fora = 0; for (const u of [80, 520]) for (const v of [330, 700]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[1]) > 1) continue; if (Math.abs(q[0]) <= 1) den++; else fora++; }
    if (den && fora && !_insert && !(_entra && _entra.ks.includes(k) && _t < _entra.ate)) res.caixas.push(`${k}: FATIA na borda de lado do quadro`); }   /* [v96 rev] quem ENTRA pela borda (_entra) só antes de 'ate' */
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
  auditoria100(res, vis);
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
// palavras-chave e instantes de AÇÃO (regras 66/108/122/158/172): NUNCA pisca dentro de [início − 0,3; fim + 0,3] de qualquer palavra de 4+ letras (lidas do JSON),
//   nem a ±0,3 s de um instante de AÇÃO, nem nos primeiros 0,2 s de um plano
const KEYS_I = [[0.08,0.4],[0.8,1.2],[1.24,1.6],[1.76,2.4],[2.56,2.8],[2.88,3.52],[3.76,4.52],[5.16,5.36],[5.72,5.92],[6.0,6.44],[6.48,6.88],[7.2,7.36],[7.68,7.92],[8.16,8.88],[8.96,9.28],[9.36,9.52],[9.72,9.92],[10.12,10.4],[10.56,10.96],[11.08,11.2],[11.32,12.28],[12.48,12.64],[12.72,12.96],[13.36,13.68],[13.76,14.08],[14.16,14.44],[14.48,14.56],[14.72,15.44],[15.92,16.56],[16.96,17.12],[17.16,17.68],[18.44,18.64],[18.8,19.52],[19.6,19.92],[20.04,20.32],[20.48,20.8],[21.23,21.44],[21.64,22.04],[22.36,22.72],[23.12,23.28],[24.4,24.64],[24.96,25.76],[26.0,26.24],[26.6,27.04],[27.28,27.44],[27.55,28.16],[28.96,29.12],[29.76,30.4],[30.52,30.92],[30.96,31.36],[31.44,32.16],[32.4,32.56],[32.92,33.2],[33.36,34.16],[34.4,34.56],[35.16,35.28],[35.36,35.52],[35.76,35.92],[36.08,36.88],[37.08,37.28],[37.4,37.68],[37.84,38.16],[38.32,39.04],[39.08,39.44],[39.56,39.76],[40.04,40.48],[40.56,40.88],[40.96,41.2],[41.24,41.92],[42.64,42.96],[43.08,43.2],[44.08,44.72],[44.8,45.52],[45.8,46.16],[46.72,47.2],[47.52,47.92],[48.08,48.72],[49.04,49.36],[49.44,49.6],[49.68,50.24],[51.16,51.52],[51.64,52.16],[52.24,52.48],[52.6,52.88],[53.28,53.76],[54.16,54.56],[54.64,54.8],[54.84,55.36],[55.88,56.16],[56.76,56.88],[57.2,57.44],[57.6,58.08],[59.36,59.6],[59.76,60.08],[60.56,61.2],[61.68,62.4],[62.52,62.88],[63.12,63.52],[63.68,63.92],[64.08,64.32],[64.44,64.64],[65.4,65.76],[65.84,66.08],[67.48,67.76],[67.8,68.24],[68.48,69.28],[69.52,69.76],[69.84,70.32],[70.48,70.64],[70.72,71.44],[71.68,71.92],[72.0,72.24],[72.4,72.64],[73.24,73.92],[74.0,74.48],[75.09,75.56],[75.68,75.84],[75.92,76.72],[77.12,77.36],[77.44,77.92],[78.04,78.32],[78.64,78.88],[80.92,81.12],[81.2,81.36],[81.64,81.84],[82.12,82.64],[82.72,83.2],[83.24,83.44],[83.64,84.48],[84.52,84.64],[84.72,85.12],[85.36,85.52],[85.6,86.08],[86.16,86.27],[86.29,86.56],[86.8,87.6],[87.95,88.16],[88.21,88.32],[88.96,89.28],[89.6,89.76],[89.88,90.32],[90.56,91.6]];
const KEYS = KEYS_I.map(x => x[0]), ACOES = [15.71, 18.80, 35.40, 40.96, 41.10, 41.24, 48.08, 66.64, 72.00, 74.45, 88.21];
const CORTES = [0, 2.50, 4.66, 8.12, 10.46, 11.30, 12.30, 14.68, 16.62, 18.40, 19.56, 21.54, 23.36, 24.40, 28.20, 30.44, 32.18, 34.18, 37.00, 39.06, 40.52, 42.00, 45.56, 47.30, 48.86, 50.50, 52.24, 53.82, 56.40, 59.06, 61.24, 63.06, 64.80, 67.08, 69.36, 71.46, 74.00, 76.76, 77.96, 80.06, 82.70, 84.52, 86.12, 87.70, 89.56];
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
const DIR = {};   // (ninguém parte nesta história)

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

// ═════════ [100] posições, poses e efeitos próprios ═════════
Object.assign(AMB, {
  salao: { top: '#1a2050', hor: '#3a4878', hs: '#fff0d8', hg: '#6a5040', hi: 1.6, kc: '#ffe0b0', ki: 1.05, luz: '#fff6ea', fog: '#3a2a20', nuv: '#5a6488' },   // o salão do trono (interior claro)
  salaoW: { top: '#1a2050', hor: '#3a4878', hs: '#fff0d8', hg: '#6a5040', hi: 1.25, kc: '#ffe0b0', ki: 0.8, luz: '#fff6ea', fog: '#3a2a20', nuv: '#5a6488' },   // o salão nos planos abertos (o piso claro enche o quadro)
  quarto: { top: '#1a2050', hor: '#3a4878', hs: '#ffe0b8', hg: '#5a3a2a', hi: 1.9, kc: '#ffc890', ki: 1.3, luz: '#fff0e0', fog: '#3a2a20', nuv: '#5a4a60' },   // o quarto do rei à noite (lampadário)
  banq: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#ffd8b0', hg: '#5a4a40', hi: 1.35, kc: '#ffa860', ki: 1.2, luz: '#fae6d4', fog: '#e0c8b0', nuv: '#fff0e0' },   // (o tardeQ de 088) o pátio do banquete
  susa: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 0.92, kc: '#fff0d4', ki: 0.74, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },   // a cidade de dia
});
const EP = [PX - 2.0, 0.6];                  // Ester no salão (closes)
const ED = [PX - 3.25, 0.2];                 // Ester diante da GRANDE PORTA fechada
const RK = [PX + 2.25, -1.25];               // o rei, ao lado do trono
const HP = [PX - 1.05, 0.55];                // Hataque ao lado de Ester (07)
const HB = [PX - 0.6, 0.4];                  // Hamã no salão (11, 29)
const MG = [AX + 0.45, 1.0], HG = [AX - 0.5, 1.0];   // Mardoqueu na porta do rei; Hataque diante dele
const AR = [AX - 2.4, 1.6];                  // o arauto
const QK = [QX - 0.25, 0.4];                 // o rei no quarto
const E25 = [BX - 1.85, -0.95];              // Ester no pátio do banquete
const RB = [BX - 0.55, -2.75], HM = [BX + 0.6, -2.75];   // o rei e Hamã atrás da mesa
const CASA_H = [AX + 30, -4.2];              // a casa de Hamã
const SEED = { ester: 2, rei: 5, hama: 7, mardS: 11, mardN: 11, mardR: 11, hataque: 13, arauto: 17, gu1: 19, gu2: 23, s1: 29, s2: 31, musico: 37, f1: 41, f2: 43, f3: 47, f4: 53, f5: 59, f6: 61, f7: 67, f8: 71, velho: 73, cr: 79 };
// a casa de Hamã (dois andares, porta de madeira, janelas, cornija) — entra na lista das ARESTAS
CASAS_P.push([CASA_H[0], CASA_H[1], 5.0, 3.9, 3.0, '#f0dcb4']);
{ const [x, z] = CASA_H; casa(x, z, 5.0, 3.9, 3.0, '#f0dcb4');
  add(scene, new THREE.Mesh(box(1.1, 2.0, 0.06), toon('#6a3e22')), x, 1.0, z + 1.52, 0.012);
  add(scene, new THREE.Mesh(box(1.3, 0.14, 0.12), toon('#c89a40')), x, 2.07, z + 1.54, 0.01); }
let _entra = null, _suor = null, _alq = null, _lampa = null, _brilhoPeito = [], _maoPeito = null, _cesto = null, _acende = [];
let _jcAnt = null, _visAnt = null, _pares = [], _po = [];
// [100] estado da AUDIT própria
let _curva = null, _cetro = null, _escolta = null, _jejum = null, _banquete = false, _semDeus = true, _decretoVazio = [];
// a carta/rolo (de 076/086/091): ab 0 = enrolada no meio do peito; 1 = aberta (EM BRANCO)
const cartaPose = (ab, v = 500, du = 0) => { const w = lerp(18, 64, ab); return { ...ikRamo(-1, 300 - w + du, v, -1), ...ikRamo(1, 300 + w + du, v, 1) }; };
// a altura do ROLO desenhado na tela (cabos de 116 px + as pontas): o objeto do verbo "decreto"/"crônicas"
const altCarta = k => { const po = _pose[k]; if (!po) return 0; const vs = [-1, 1].map(sd => bracoPos(po.arms, sd).mao[1]); const a = poseCartao(k, 300, Math.min(...vs) - 6 - 66), b = poseCartao(k, 300, Math.max(...vs) - 6 + 66); return Math.abs(proj(a.x, a.y, a.z)[1] - proj(b.x, b.y, b.z)[1]) / 2; };
// [regras 4/82/183 · de 090/095] MÃO NO PEITO ALTA e DEITADA (punho em v 470: 0,78 da distância do cinto ao queixo), cotovelo baixo; entra pelo gesto() (por DENTRO)
const PEITO_A = { ...SOLTO_O, ...ikBaixo(-1, 285, 470) };
const peitoA = k => gesto(PEITO_A, k);
// o PANO (a roupa que Ester manda) e o SACO de prata de Hamã: as duas mãos à frente do peito, cada uma do seu lado do meio (regras 85/133)
const PANO = { ...ikRamo(-1, 236, 545, -1), ...ikRamo(1, 364, 545, 1) };
const PANO_O = { ...ikRamo(-1, 240, 515, -1), ...ikRamo(1, 368, 515, 1) };   // oferecido (mais alto, para a frente)
// o cetro: a mão esquerda (lado −1 na tela) segura; BAIXO = ao lado do corpo, o cetro em pé e inclinado para FORA; ESTENDIDO = o braço à altura do peito, para Ester
const CETRO_BAIXO = { ...SOLTO_O, ...ikBaixo(-1, 150, 640) };
const CETRO_EST = { ...SOLTO_O, ...ikBaixo(-1, 70, 545) };
const CETRO_ANG0 = 0.42, CETRO_ANG1 = 0.98;
function cetroNaMao(k, sd, ang) { const Hm = maoW(k, sd), dir = camR().multiplyScalar(sd * Math.sin(ang)).add(V3(0, Math.cos(ang), 0)).normalize(), P = frente(Hm, 0.04);
  CETRO.visible = true; CETRO.position.copy(P); CETRO.quaternion.setFromUnitVectors(V3(0, 1, 0), dir); CETRO.updateMatrixWorld(true);
  segura('cetro', k, sd, P, '#f2c230'); _cetro = { k, sd }; }
// os lampadários acesos um a um (t0 = a 1ª chama); o brilho fica atrás da chama (regra 13)
function lampadarios(t, pos, t0, dt) { LAMPADS.forEach((G, i) => { G.visible = true; G.position.set(...pos[i]); G.updateMatrixWorld(true); const k = ease(t, t0 + i * dt, t0 + i * dt + 0.12);
  G.userData.chama.visible = k > 0.02; G.userData.chama.scale.setScalar(Math.max(0.02, k)); if (k > 0.02) { const F = G.userData.chama.getWorldPosition(V3(0, 0, 0)), Hb = atras(F, 0.2); glow(F.x, F.y + 0.02, F.z, 0.22 * k, 0.9 * k); glow(Hb.x, Hb.y, Hb.z, 0.8 * k, 0.3 * k); } }); }
let CAM_ESC = 8.2;

// [100 rev] a FAMÍLIA da expressão (as sobrancelhas): no corte, a mesma pessoa abre o plano com a mesma família com que fechou o anterior (regra 81, AUDIT do corte)
const FAMILIA = e => ({ angry: 'raiva', bravo: 'raiva', grita: 'raiva', firme: 'raiva', falaFirme: 'raiva', focus: 'raiva', falaFocus: 'raiva', corajoso: 'raiva', falaCorajoso: 'raiva',
  sad: 'triste', falaTriste: 'triste', medo: 'triste', falaMedo: 'triste', chora: 'triste', falaChora: 'triste', angustia: 'triste', falaAngustia: 'triste', tired: 'triste',
  alegre: 'alegre', falaAlegre: 'alegre', happy: 'alegre', serenoSorri: 'alegre', ternura: 'alegre', ri: 'alegre', choque: 'choque', falaChoque: 'choque', surprised: 'choque',
  sorrisoFalso: 'trama', disfarca: 'trama' })[e] || 'neutro';
// [100 rev] a ROUPA que Ester manda: um manto ROXO dobrado (pano macio em camadas, barra dourada), adereço desenhado preso às duas mãos de quem leva — nunca caixa nem carta
function desenhaRoupa(g) { const camada = (y, h, cor, dx) => { g.beginPath(); g.moveTo(22 + dx, y + 14); g.quadraticCurveTo(150, y - 10, 278 - dx, y + 12); g.quadraticCurveTo(292 - dx, y + h / 2, 276 - dx, y + h); g.quadraticCurveTo(150, y + h + 14, 24 + dx, y + h - 2); g.quadraticCurveTo(8 + dx, y + h / 2, 22 + dx, y + 14); g.closePath(); g.fillStyle = cor; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); };
  camada(70, 62, '#6a2e8a', 0); g.fillStyle = '#e8b830'; g.fillRect(30, 118, 240, 9);
  camada(38, 52, '#8a44aa', 14); g.fillStyle = '#e8b830'; g.fillRect(44, 78, 212, 8);
  camada(10, 44, '#9a54ba', 30); g.strokeStyle = 'rgba(40,10,60,.45)'; g.lineWidth = 4; for (const x of [90, 150, 210]) { g.beginPath(); g.moveTo(x, 22); g.quadraticCurveTo(x + 8, 34, x - 4, 48); g.stroke(); } }
const ROUPA = mkAdereco(300, 150, desenhaRoupa, 0.0016);
function roupaNasMaos(k, luzc) { const a = maoW(k, -1), b = maoW(k, 1), C = frente(a.clone().lerp(b, 0.5), 0.07); ancora(ROUPA, 150, 92, C, luzc);
  const pa = ptAdereco(ROUPA, 70, 92), pb = ptAdereco(ROUPA, 230, 92); segura('roupa', k, -1, pa, '#7a3a9a'); segura('roupa', k, 1, pb, '#7a3a9a'); }
// [100 rev] a PORTA DO REI (o topo do arco): AUDIT do "gorro" — o arco logo acima ou atrás da cabeça de alguém
const ARCO_TOPO = V3(AX + PORTA_DX, 3.3 * 1.25 * MUR.s, MUR.z + 0.76 * MUR.s);
let R28 = { cx: 0.34, z: 1.2, d: 7.35, dy: 2.6, hx: -0.45, hz: 3.2, mx: 0.85, rz: 0.6, esp: 0.95 }, R39 = { ay: 0.9, dy: 1.7 }, R20 = { ay: 1.9, dy: 0.0, sx: 0.28, d: 15.6 };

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
  ESTRELAS.forEach(m => m.visible = false); LAMPA.visible = false; CHAMA_L.visible = true;
  CETRO.visible = false; AMPU.visible = false; MESA_F.visible = false; ROUPA.m.visible = false; LAMPADS.forEach(G => { G.visible = false; G.userData.chama.visible = false; });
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
  _pares = []; _po = []; _estrelas = [];
  _alq = null; _lampa = null; _brilhoPeito = []; _maoPeito = null; _cesto = null; _acende = []; _entra = null; _suor = null;
  _curva = null; _cetro = null; _escolta = null; _jejum = null; _banquete = false; _decretoVazio = [];
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); };
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p }, L, y);
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');
  const fF = (a, b) => fala(t, a, b, 'falaFirme', 'firme');
  const fC = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');
  const closeA = (Q, a, b, yaw0, yaw1, d0, d1, y = 1.3, fov = 34, dy = 0.05) => { const al = [Q[0], y, Q[1]]; camMove(t, a, b, pos(al, yaw0, d0, dy), pos(al, yaw1, d1, dy), al, al, fov); };
  const grp = (LL, p = {}, base = {}) => grupo(LL, { luz: L, base: { e: 'serenoN', look: 0, ...base }, p });
  const olhaPara = (LL, x0) => Object.fromEntries(Object.keys(LL).map(k => [k, { look: clamp((x0 - LL[k][0]) * 0.4, -0.65, 0.65) }]));
  const luzBanq = () => { for (const [x, y, z] of LAMP_B) glow(x, y + 0.05, z + 0.15, 0.6, 0.85); };
  const luzQuarto = () => { glow(LAMP_Q.x, LAMP_Q.y + 0.04, LAMP_Q.z, 0.22, 0.9); glow(LAMP_Q.x, LAMP_Q.y + 0.04, LAMP_Q.z - 0.15, 1.1, 0.3); };
  const braco1 = (A, Bp, sd) => { const n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], o = { ...A, [n[0]]: Bp[n[0]], [n[1]]: Bp[n[1]] }; for (const f of ['concha', 'palmas', 'palmasK']) if (Bp[f] !== undefined) o[f] = Bp[f]; return o; };

  if (t < 2.50) {
    // ——— 01 · "Ester tá no palácio vivendo de rainha,": no salão do trono, Ester de perto (a coroa, o manto azul fechado); olha para o lado e VIRA o rosto para a câmera,
    //      e em "rainha" (1,76) sorri e ergue o rosto ———
    _cena = '01 rainha'; _foco = ['ester']; _alt = 0.40; _fora = false;
    amb('salao');
    closeA(EP, 0, 2.50, -8, -5, 3.3, 3.05, 1.3);
    const kv = ease(t, 0.5, 0.95);
    P_('ester', ...EP, { e: t < 0.9 ? 'perplexo' : 'alegre', look: lerp(0.5, 0, kv), cabeca: lerp(3, 0, kv), ergue: 0.15 * ease(t, 1.66, 2.1) });
  } else if (t < 4.66) {
    // ——— 02 · "tudo aparentemente sob controle,": mais aberto; Ester ANDA devagar pelo salão, tranquila, e a serva à direita se inclina quando ela passa ———
    _cena = '02 controle'; _foco = ['ester']; _alt = 0.25; _fora = false;
    amb('salao');
    const al = [PX - 1.75, 1.0, 0.3]; camAt(pos(al, 0, 8.6, 0.35), al, 40);
    const kx = clamp((t - 2.6) / 1.9), x = lerp(PX - 2.95, PX - 1.75, kx), anda = kx > 0 && kx < 1;
    P_('ester', x, 0.6, { e: 'alegre', look: 0.3, ...(anda ? passo(t, 4.6) : {}) });
    P_('s1', PX - 0.45, 0.1, { e: 'alegre', look: -0.45, aceno: 14 * ease(t, 3.3, 3.8) });
  } else if (t < 8.12) {
    // ——— 03 · "até que do lado de fora Mardoqueu aparece de pano de saco e cinza,": a porta do rei na cidade; câmera FIXA; Mardoqueu (roupa de SACO, CINZA na cabeça) chega
    //      andando e para diante da porta; em "saco e cinza" baixa a cabeça ———
    _cena = '03 aparece'; _foco = ['mardS']; _alt = 0.30;
    amb('susa');
    const al = [AX + 0.75, 1.0, 1.0]; camAt(pos(al, 0, 5.8, 0.4), al, 40);
    const kx = clamp((t - 4.72) / 1.5), x = lerp(AX + 1.45, AX + 0.4, kx), anda = kx > 0 && kx < 1;
    P_('mardS', x, 1.0, { e: 'sad', cinzas: 1, look: -0.2, queixo: 0.12 + 0.2 * ease(t, 7.5, 7.95), ...(anda ? passo(t, 5.2) : {}) });
  } else if (t < 10.46) {
    // ——— 04 · "chorando pela cidade por causa": Mardoqueu de perto, CHORANDO (lágrimas que saem do canto do olho, regra 106) ———
    _cena = '04 chora'; _foco = ['mardS']; _alt = 0.40;
    amb('susa');
    closeA(MG, 8.12, 10.46, 8, 6, 3.1, 2.95, 1.3);
    P_('mardS', ...MG, { e: 'sad', cinzas: 1, queixo: 0.2 });
    lagrimas(t, 'mardS', [8.7, 9.15, 9.6, 10.05]);
  } else if (t < 11.30) {
    // ——— 05 · "do decreto": o ARAUTO de perto com o DECRETO aberto nas duas mãos — o rolo EM BRANCO (sem letra nenhuma), ≥ 10% da altura ———
    _cena = '05 decreto'; _foco = ['arauto']; _alt = 0.40;
    amb('susa');
    closeA(AR, 10.46, 11.30, -6, -5, 3.0, 2.9, 1.32);
    P_('arauto', ...AR, { e: 'serenoN', ...cartaPose(1, 505), carta: true }); _decretoVazio.push('arauto');
    _obj = ['decreto', () => altCarta('arauto')]; _objMin = 0.10;
  } else if (t < 12.30) {
    // ——— 06 · "contra os judeus.": quatro judeus diante da porta, tristes, de cabeça baixa ———
    _cena = '06 judeus'; _alt = 0;
    amb('susa');
    const J6 = { f1: [AX - 1.45, 1.2], f2: [AX - 0.48, 1.2], f3: [AX + 0.48, 1.2], f4: [AX + 1.45, 1.2] };
    const al = [AX, 1.0, 1.0]; camMove(t, 11.30, 12.30, pos(al, 0, 10.4, 1.2), pos(al, 0, 10.2, 1.2), al, al, 40);
    _grupo = { nome: 'judeus', ks: Object.keys(J6), n: 4, cabecas: true };
    grp(J6, {}, { e: 'sad', queixo: 0.35 });
  } else if (t < 14.68) {
    // ——— 07 · "ela manda roupa pra ele tipo 'tira isso, pelo amor',": no salão, Ester PEDE (palma para cima) a Hataque, que segura a roupa dobrada; ele assente ———
    _cena = '07 roupa'; _foco = ['ester', 'hataque']; _alt = 0.40; _fora = false;
    amb('salao');
    const al = [(EP[0] + HP[0]) / 2, 1.12, 0.58]; camMove(t, 12.30, 14.68, pos(al, 0, 6.3, 0.15), pos(al, 0, 6.1, 0.15), al, al, 34);
    P_('hataque', ...HP, { e: 'serenoN', look: -0.45, cabeca: -3, aceno: 10 * pulso(t, 13.9, 0.6), ...PANO }); roupaNasMaos('hataque', L);
    P_('ester', ...EP, { e: fT(12.35, 14.5), look: 0.45, cabeca: 3, ...vai(TU_B, ease(t, 12.45, 12.95) * (1 - ease(t, 14.05, 14.55))) }); _falam.push('ester');
  } else if (t < 16.62) {
    // ——— 08 · "e ele não aceita,": na porta, Hataque OFERECE a roupa; Mardoqueu põe a palma à frente do peito e balança a cabeça ("não") ———
    _cena = '08 nao aceita'; _foco = ['hataque', 'mardS']; _alt = 0.40;
    amb('susa');
    const al = [(HG[0] + MG[0]) / 2, 1.12, 1.0]; camMove(t, 14.68, 16.62, pos(al, 0, 6.2, 0.15), pos(al, 0, 6.0, 0.15), al, al, 34);
    const ko = ease(t, 14.8, 15.2);
    P_('hataque', ...HG, { e: 'serenoN', look: 0.45, cabeca: 3, ...reta(PANO, PANO_O, ko) }); roupaNasMaos('hataque', L);
    const kn = ease(t, 15.4, 15.85) * (1 - ease(t, 16.15, 16.55)); _naoOk = 'mardS';
    P_('mardS', ...MG, { e: 'sad', cinzas: 1, look: -0.4, cabeca: -3, nega: 7 * Math.sin((t - 15.7) * 9) * pulso(t, 15.7, 0.85), ...naoP(kn) });
  } else if (t < 18.40) {
    // ——— 09 · "aí ela manda Hataque ir lá e": câmera FIXA na cidade; Hataque ATRAVESSA o quadro (para a esquerda, para o palácio), com a roupa dobrada ———
    _cena = '09 hataque vai'; _foco = ['hataque']; _alt = 0.25;
    amb('susa');
    const al = [AX + 0.15, 1.0, 1.4]; camAt(pos(al, 0, 7.8, 0.4), al, 40);
    const kx = clamp((t - 16.68) / 1.6), x = lerp(AX + 1.2, AX - 0.9, kx), anda = kx > 0 && kx < 1;
    P_('hataque', x, 1.4, { e: 'serenoN', look: -0.5, ...PANO_O, ...(anda ? passo(t, 6.0) : {}) }); roupaNasMaos('hataque', L); _partida = { hataque: proj(x, 1.0, 1.4)[0] };
  } else if (t < 19.56) {
    // ——— 10 · "volta a bomba:": Ester de perto: o susto (choque) e a mão DEITADA no peito ———
    _cena = '10 bomba'; _foco = ['ester']; _alt = 0.40; _fora = false;
    amb('salao');
    closeA(EP, 18.40, 19.56, 10, 8, 3.2, 3.0, 1.3);
    _maoPeito = { k: 'ester', desde: 19.15 };
    P_('ester', ...EP, { e: t < 18.7 ? 'perplexo' : 'choque', look: 0, ...peitoA(ease(t, 18.65, 19.1)) });
  } else if (t < 21.54) {
    // ——— 11 · "'Hamã pagou pra destruir teu povo": Hamã de perto, com o SACO de prata nas mãos e o sorriso torto; em "pagou" (20,04) ergue o saco, oferecendo ———
    _cena = '11 pagou'; _foco = ['hama']; _alt = 0.40; _fora = false;
    amb('salao');
    closeA(HB, 19.56, 21.54, -6, -4, 3.4, 3.2, 1.3);
    const kp = ease(t, 19.95, 20.4);
    P_('hama', ...HB, { e: 'sorrisoFalso', look: 0.35, ...ikRamo(-1, lerp(236, 258, kp), lerp(540, 515, kp), -1), ...ikRamo(1, lerp(364, 386, kp), lerp(540, 515, kp), 1), saco: true });
  } else if (t < 23.36) {
    // ——— 12 · "e Mardoqueu tá pedindo pra tu ir falar": Mardoqueu na porta, SUPLICANDO: a palma para cima estendida para o lado do palácio ———
    _cena = '12 pedindo'; _foco = ['mardS']; _alt = 0.40;
    amb('susa');
    closeA([MG[0] - 0.02, MG[1]], 21.54, 23.36, -14, -12, 3.9, 3.7, 1.3);
    P_('mardS', ...MG, { e: fT(21.6, 23.3), cinzas: 1, look: -0.4, cabeca: -3, ...vai(TU_EB, ease(t, 21.7, 22.2) * (1 - ease(t, 22.85, 23.3))) }); _falam.push('mardS');
  } else if (t < 24.40) {
    // ——— 13 · "com o rei'.": o REI Assuero no salão, ao lado do trono, com o CETRO de ouro em pé na mão ———
    _cena = '13 rei'; _foco = ['rei']; _alt = 0.40; _fora = false;
    amb('salao');
    closeA([RK[0] - 0.08, RK[1]], 23.36, 24.40, -12, -10, 4.5, 4.4, 1.3);
    P_('rei', ...RK, { e: 'serenoN', look: 0.2, ...CETRO_BAIXO });
    cetroNaMao('rei', -1, CETRO_ANG0); _inteiros = [['cetro', [CETRO]]];
  } else if (t < 28.20) {
    // ——— 14 · "ela fica 'pera… se eu entrar sem ser chamada eu posso morrer,": Ester diante da GRANDE PORTA fechada, com MEDO; em "pera" a palma à frente do peito;
    //      em "morrer" (27,55) a mão DEITADA no peito ———
    _cena = '14 pera'; _foco = ['ester']; _alt = 0.40; _fora = false;
    amb('salao');
    closeA(ED, 24.40, 28.20, -6, -4, 3.3, 3.1, 1.3);
    const kn = ease(t, 24.85, 25.25) * (1 - ease(t, 26.0, 26.4)), kp = ease(t, 27.4, 27.85); _naoOk = 'ester';
    _maoPeito = { k: 'ester', desde: 27.9 };
    P_('ester', ...ED, { e: fala(t, 24.9, 28.1, 'falaMedo', 'medo'), look: 0, ...braco1(peitoA(kp), naoP(kn), 1) }); _falam.push('ester');
  } else if (t < 30.44) {
    // ——— 15 · "faz 30 dias que ele nem me chama',": mais aberto; Ester OLHA para a porta fechada e baixa a cabeça, triste (a mão desce do peito) ———
    _cena = '15 nem chama'; _foco = ['ester']; _alt = 0.30; _fora = false;
    amb('salao');
    const al = [ED[0] - 0.25, 1.15, ED[1] - 0.6]; camMove(t, 28.20, 30.44, pos(al, 22, 6.2, 0.3), pos(al, 20, 6.0, 0.3), al, al, 36);
    const kd = ease(t, 28.6, 29.1), kq = ease(t, 29.4, 29.9), kl = ease(t, 28.3, 28.75);
    if (t < 28.6) _maoPeito = { k: 'ester', desde: 28.2 };
    P_('ester', ...ED, { e: 'sad', look: -0.55 * kl, cabeca: -4 * kl, queixo: 0.35 * kq, ...peitoA(1 - kd) });
    _olhar = { k: 'ester', lado: -1, a: 28.2, b: 28.8 };
  } else if (t < 32.18) {
    // ——— 16 · "e Mardoqueu devolve seco:": Mardoqueu de perto, FIRME: ergue o rosto e estende a palma para cima ———
    _cena = '16 devolve'; _foco = ['mardS']; _alt = 0.40;
    amb('susa');
    closeA([MG[0] - 0.04, MG[1]], 30.44, 32.18, 10, 8, 3.6, 3.4, 1.3);
    P_('mardS', ...MG, { e: t < 30.95 ? 'sad' : fF(31.4, 32.1), cinzas: 1, look: -0.3, ergue: 0.2 * ease(t, 30.95, 31.35), ...vai(TU_EB, ease(t, 31.3, 31.8)) }); _falam.push('mardS');
  } else if (t < 34.18) {
    // ——— 17 · "'não acha que no palácio tu escapa…": mais aberto, com a muralha do palácio atrás; balança a cabeça em "não" e mantém a palma para o palácio ———
    _cena = '17 escapa'; _foco = ['mardS']; _alt = 0.30;
    amb('susa');
    const al = [MG[0] - 0.3, 1.1, MG[1]]; camMove(t, 32.18, 34.18, pos(al, -3, 6.2, 0.45), pos(al, -5, 6.0, 0.45), al, al, 38);
    P_('mardS', ...MG, { e: fF(32.2, 34.1), cinzas: 1, look: -0.3, ergue: 0.2, nega: 6 * Math.sin((t - 32.2) * 9) * pulso(t, 32.2, 0.8), ...vai(TU_EB, 1 - ease(t, 33.7, 34.1)) }); _falam.push('mardS');
  } else if (t < 37.00) {
    // ——— 18 · "vai saber se não é pra esse tempo que tu virou rainha'.": Ester de perto, ao lado da AMPULHETA; ela olha a areia, o ÚLTIMO grão cai em "tempo" (35,36);
    //      então ergue o rosto, decidida, e põe a mão DEITADA no peito (o "momento como este") ———
    _cena = '18 tempo'; _foco = ['ester']; _alt = 0.40; _fora = false;
    amb('salao');
    const AP = V3(EP[0] + 0.8, 0, EP[1] - 0.35);
    const al = [EP[0] + 0.38, 1.25, EP[1]]; camMove(t, 34.18, 37.00, pos(al, -6, 5.2, 0.05), pos(al, -4, 5.0, 0.05), al, al, 34);
    ampulheta(AP, 0.62 + 0.38 * clamp((t - 34.2) / 1.2));
    _obj = ['ampulheta', [AMPU]]; _objMin = 0.10; _inteiros = [['ampulheta', [AMPU]]];
    const kp = ease(t, 35.5, 36.0), kv = ease(t, 35.45, 35.9);
    _maoPeito = { k: 'ester', desde: 36.05 };
    P_('ester', ...EP, { e: 'perplexo', look: lerp(0.55, 0, kv), cabeca: lerp(4, 0, kv), ergue: 0.3 * ease(t, 35.5, 36.0), ...peitoA(kp) });
    if (t < 35.4) _olhar = { k: 'ester', lado: 1, a: 34.18, b: 34.3 };
  } else if (t < 39.06) {
    // ——— 19 · "Ester respira fundo e manda:": mais aberto; Ester fecha os olhos e RESPIRA FUNDO (o rosto sobe), a mão desce do peito e, em "manda" (38,32), a palma para cima ———
    _cena = '19 respira'; _foco = ['ester']; _alt = 0.30; _fora = false;
    amb('salao');
    const al = [EP[0] + 0.25, 1.1, EP[1]]; camMove(t, 37.00, 39.06, pos(al, 8, 6.0, 0.3), pos(al, 6, 5.8, 0.3), al, al, 36);
    ampulheta(V3(EP[0] + 0.8, 0, EP[1] - 0.35), 1);
    const kr = pulso(t, 37.35, 0.9), kd = ease(t, 37.9, 38.3), km = ease(t, 38.3, 38.75);
    if (t < 37.9) _maoPeito = { k: 'ester', desde: 37.0 };
    P_('ester', ...EP, { e: t > 37.3 && t < 37.85 ? 'sereno' : 'perplexo', look: 0, ergue: 0.3 * (1 - ease(t, 37.0, 37.3)) + 0.3 * kr, ...braco1(peitoA(1 - kd), vai(TU_B, km), 1) });
  } else if (t < 40.52) {
    // ——— 20 · "'reúne geral em Susã,": a cidade de Susã (a muralha e a porta do rei); o povo VEM andando de todos os lados e se junta no meio ———
    _cena = '20 reune'; _alt = 0;
    amb('susa');
    const al = [AX, R20.ay, 0.0]; camMove(t, 39.06, 40.52, pos(al, 0, R20.d, R20.dy), pos(al, 0, R20.d - 0.2, R20.dy), al, al, 42);
    const F20 = { f1: [AX - 2.15, 2.0], f2: [AX - 1.29, 2.0], f3: [AX - 0.43, 2.0], f4: [AX + 0.43, 2.0], f5: [AX + 1.29, 2.0], f6: [AX + 2.15, 2.0] };
    const S20 = { f1: [-R20.sx, -1.2], f2: [-R20.sx * 0.6, -1.2], f3: [-R20.sx * 0.2, -1.2], f4: [R20.sx * 0.2, -1.2], f5: [R20.sx * 0.6, -1.2], f6: [R20.sx, -1.2] };
    const kw = k => clamp((t - 39.08) / 1.4);   // [100 rev 2] andam o plano INTEIRO (todos chegam juntos no fim)
    const pf = (k, tt) => { const q = clamp((tt - 39.08) / 1.4); return [F20[k][0] + S20[k][0] * (1 - q), F20[k][1] + S20[k][1] * (1 - q)]; };
    _grupo = { nome: 'geral', ks: Object.keys(F20), n: 6, cabecas: true };
    grupo(F20, { luz: L, posFn: pf, base: { e: 'serenoN', look: 0 }, p: Object.fromEntries(Object.keys(F20).map((k, i) => { const q = kw(k); return [k, q > 0 && q < 1 ? passo(t, 5.6, i) : {}]; })) });
  } else if (t < 42.00) {
    // ——— 21 · "jejum três dias…": de CIMA (≥ 35°): o povo e Mardoqueu se AJOELHAM (as solas à vista atrás da barra) e oram de cabeça baixa; os TRÊS lampadários se
    //      acendem um a um em "três" (40,96 · 41,10 · 41,24) ———
    _cena = '21 jejum'; _alt = 0; _ora = true;
    amb('susa');
    const al = [AX, 0.6, 0.5]; camMove(t, 40.52, 42.00, pos(al, 0, 8.6, 7.7), pos(al, 0, 8.4, 7.5), al, al, 46);
    const J21 = { f1: [AX - 1.8, 1.0], f3: [AX + 0.6, 1.0], f6: [AX + 1.8, 1.0], f2: [AX - 1.38, -0.6], f4: [AX + 0.0, -0.6], f5: [AX + 1.38, -0.6] };
    const aj = ease(t, 40.56, 41.0), base = { e: aj > 0.5 ? 'reverente' : 'serenoN', ajoelhado: aj, solas: true, queixo: 0.45 * aj, ...ORA };
    _jejum = { ks: [...Object.keys(J21), 'mardS'], desde: 41.05 };
    P_('mardS', AX - 0.6, 1.0, { ...base, cinzas: 1 });
    grp(J21, {}, base);
    lampadarios(t, [[AX - 0.95, 0, 2.3], [AX + 0.0, 0, 2.45], [AX + 0.95, 0, 2.3]], 40.96, 0.14);
    if (t >= 41.3) _conta = [{ nome: 'três dias', n: 3, objs: LAMPADS }];
    _grupo = { nome: 'jejum', ks: _jejum.ks, n: 6, cabecas: true };
  } else if (t < 45.56) {
    // ——— 22 · "eu vou, mesmo contra a lei; se eu morrer, morri'.": Ester de perto, DECIDIDA: assente em "vou"; em "morrer" (44,08) a mão DEITADA no peito; ela desce antes do corte ———
    _cena = '22 eu vou'; _foco = ['ester']; _alt = 0.40; _fora = false;
    amb('salao');
    closeA([EP[0] - 0.05, EP[1]], 42.00, 45.56, 6, 4, 3.2, 3.0, 1.3);
    const kp = ease(t, 43.95, 44.4) * (1 - ease(t, 45.0, 45.45));
    if (t < 45.0) _maoPeito = { k: 'ester', desde: 44.45 };
    P_('ester', ...EP, { e: 'perplexo', look: 0, aceno: 14 * Math.max(0, Math.sin((t - 42.1) * 7)) * pulso(t, 42.1, 0.9), ergue: 0.15, ...peitoA(kp) });
  } else if (t < 47.30) {
    // ——— 23 · "no terceiro dia ela entra,": o salão, câmera FIXA; a grande porta atrás; Ester ENTRA andando e atravessa o salão na direção do trono ———
    _cena = '23 entra'; _foco = ['ester']; _alt = 0.25; _fora = false;
    amb('salaoW');
    const al = [PX - 2.4, 1.0, -0.4]; camAt(pos(al, 0, 7.6, 0.35), al, 40);
    const kx = clamp((t - 45.62) / 1.62), x = lerp(PX - 3.25, PX - 1.55, kx), anda = kx > 0 && kx < 1;
    P_('ester', x, -0.3, { e: 'perplexo', look: 0.45, ...(anda ? passo(t, 5.6) : {}) }); _partida = { ester: proj(x, 1.0, -0.3)[0] };
  } else if (t < 48.86) {
    // ——— 24 · "o rei estende o cetro,": o rei e Ester; em "estende" (47,52) o rei ESTENDE o CETRO de ouro para ela (pela mão, apontando para ela, nunca acima da cabeça);
    //      ela sorri, aliviada, e se inclina de leve ———
    _cena = '24 cetro'; _foco = ['rei', 'ester']; _alt = 0.25; _fora = false;
    amb('salaoW');
    const E24 = [RK[0] - 2.05, RK[1] + 0.2];
    const al = [(RK[0] + E24[0]) / 2 - 0.1, 1.05, RK[1] + 0.1]; camMove(t, 47.30, 48.86, pos(al, 0, 8.4, 0.25), pos(al, 0, 8.3, 0.25), al, al, 38);
    P_('ester', ...E24, { e: t < 48.3 ? 'perplexo' : 'alegre', look: 0.45, cabeca: 3, aceno: 12 * ease(t, 48.35, 48.75) });
    const ke = ease(t, 47.5, 48.1);
    P_('rei', ...RK, { e: t < 47.6 ? 'serenoN' : 'alegre', look: -0.45, cabeca: -3, ...reta(CETRO_BAIXO, CETRO_EST, ke) });
    cetroNaMao('rei', -1, lerp(CETRO_ANG0, CETRO_ANG1, ke));
    _obj = ['cetro', [CETRO]]; _objMin = t >= 48.08 ? 0.10 : 0; _inteiros = [['cetro', [CETRO]]];
  } else if (t < 50.50) {
    // ——— 25 · "e ela puxa dois banquetes": o pátio do BANQUETE (mesa com toalha, pães, frutas, jarros, a travessa coberta); Ester CONVIDA com a palma para cima ———
    _cena = '25 convida'; _foco = ['ester']; _alt = 0.40; _banquete = true;
    amb('banq'); luzBanq();
    const al = [E25[0] + 0.3, 1.05, -1.2]; camMove(t, 48.86, 50.50, pos(al, -8, 5.0, 0.4), pos(al, -6, 4.8, 0.4), al, al, 38);
    P_('ester', ...E25, { e: 'alegre', look: 0.4, cabeca: 3, ...vai(TU_B, ease(t, 49.0, 49.5) * (1 - ease(t, 50.0, 50.45))) });
  } else if (t < 52.24) {
    // ——— 26 · "com o rei e o próprio Hamã,": o banquete inteiro: o rei e Hamã EM PÉ atrás da mesa (o tampo entre a câmera e eles), Ester à frente; todos serenos ———
    _cena = '26 banquete'; _foco = ['rei', 'hama']; _alt = 0.25; _banquete = true;
    amb('banq'); luzBanq();
    const al = [(RB[0] + HM[0]) / 2, 1.05, -2.6]; camMove(t, 50.50, 52.24, pos(al, 0, 6.8, 0.8), pos(al, 0, 6.6, 0.8), al, al, 40);
    P_('rei', ...RB, { e: 'alegre', look: -0.3 });
    P_('hama', ...HM, { e: 'alegre', look: -0.35, ergue: 0.2 * ease(t, 51.6, 52.0) });
    
  } else if (t < 53.82) {
    // ——— 27 · "enquanto Hamã sai se achando": a cidade, câmera FIXA; Hamã SAI do palácio andando de queixo erguido, atravessando o quadro ———
    _cena = '27 se achando'; _foco = ['hama']; _alt = 0.25;
    amb('susa');
    const al = [AX + 0.2, 1.0, 1.6]; camAt(pos(al, 0, 7.8, 0.4), al, 40);
    const kx = clamp((t - 52.3) / 1.45), x = lerp(AX - 0.85, AX + 1.25, kx), anda = kx > 0 && kx < 1;
    P_('hama', x, 1.6, { e: 'alegre', look: 0.4, ergue: 0.3, ...(anda ? passo(t, 5.6) : {}) }); _partida = { hama: proj(x, 1.0, 1.6)[0] };
  } else if (t < 56.40) {
    // ——— 28 · "mas surta porque Mardoqueu não se curva": na porta, o povo se INCLINA para Hamã, mas Mardoqueu fica EM PÉ, reto; Hamã (na frente) fecha a cara em "surta" ———
    _cena = '28 nao se curva'; _foco = ['hama', 'mardN']; _alt = 0.25;
    amb('susa');
    const al = [AX + R28.cx, 1.0, R28.z]; camMove(t, 53.82, 56.40, pos(al, 0, R28.d, R28.dy), pos(al, 0, R28.d - 0.15, R28.dy), al, al, 46);
    const kc = ease(t, 54.0, 54.5), curva = { lean: -10 * kc, queixo: 0.6 * kc, look: -0.3, cabeca: -4 * kc, ...ORA, ...(t > 54.5 ? { e: 'reverente' } : {}) };   // [100 rev 2] os DOIS bem inclinados (−10°) para Hamã, olhos baixos   // inclinados NA DIREÇÃO de Hamã (à esquerda), cabeça baixa em 3/4 (o queixo desce: nada de nuca)
    P_('hama', AX + R28.hx, R28.hz, { e: t < 54.16 ? 'alegre' : 'angry', look: 0.5, cabeca: 4 });
    P_('mardN', AX + R28.mx, R28.rz + 1.15, { e: 'serenoN', look: 0, ergue: 0.15 });   // ereto, o queixo um pouco erguido, olhando para a frente
    grp({ f1: [AX + R28.mx - 0.75, R28.rz - 0.3], f3: [AX + R28.mx + 1.0, R28.rz - 1.3] }, { f1: curva, f3: curva }, { e: 'serenoN' });
    _grupo = { nome: 'quem se curva', ks: ['f1', 'f3'], n: 2, cabecas: true }; if (t > 54.6) _curva = { alvo: 'hama', ks: ['f1', 'f3'], ereto: 'mardN' };
  } else if (t < 59.06) {
    // ——— 29 · "e já arma uma forca gigante pra ele.": SEM forca na tela: Hamã sozinho, de perto, com o sorriso torto, a mão no QUEIXO, tramando, e olha de lado ———
    _cena = '29 arma'; _foco = ['hama']; _alt = 0.40; _fora = false;
    amb('salao');
    closeA(HB, 56.40, 59.06, 8, 6, 3.3, 3.1, 1.3);
    P_('hama', ...HB, { e: t < 56.85 ? 'angry' : 'sorrisoFalso', look: lerp(0, -0.55, ease(t, 57.2, 57.7)), ...gesto(QUEIXO, ease(t, 56.55, 57.15) * (1 - ease(t, 58.4, 58.95))), ...(ease(t, 56.55, 57.15) * (1 - ease(t, 58.4, 58.95)) > 0.5 ? { bracoFrente: 'd' } : {}) });
  } else if (t < 61.24) {
    // ——— 30 · "só que naquela noite o rei não dorme,": o quarto do rei, à noite (a lua na janela, o lampadário); o rei, cansado, com as CRÔNICAS enroladas na mão,
    //      olha para a cama e balança a cabeça: não dorme ———
    _cena = '30 nao dorme'; _foco = ['rei']; _alt = 0.30; _fora = false;
    amb('quarto'); luzQuarto();
    const al = [QK[0] + 0.3, 1.1, QK[1] - 0.4]; camMove(t, 59.06, 61.24, pos(al, 8, 6.4, 0.4), pos(al, 6, 6.2, 0.4), al, al, 38);
    P_('rei', ...QK, { e: 'tired', look: 0.5 * ease(t, 59.3, 59.7), cabeca: 4 * ease(t, 59.3, 59.7), nega: 6 * Math.sin((t - 60.4) * 8) * pulso(t, 60.4, 0.8), ...cartaPose(0, 520), carta: true });
  } else if (t < 63.06) {
    // ——— 31 · "lê as crônicas,": o rei de perto ABRE o rolo (em branco) e lê à luz do lampadário; no fim os olhos se abrem: percebe ———
    _cena = '31 cronicas'; _foco = ['rei']; _alt = 0.40; _fora = false;
    amb('quarto'); luzQuarto();
    closeA([QK[0] + 0.05, QK[1]], 61.24, 63.06, -6, -4, 3.2, 3.0, 1.3);
    P_('rei', ...QK, { e: t < 62.5 ? 'tired' : 'perplexo', look: 0, queixo: 0.25 * (1 - ease(t, 62.5, 62.9)), ergue: 0.2 * ease(t, 62.5, 62.9), ...cartaPose(ease(t, 61.3, 61.8), 520), carta: true });
    _decretoVazio.push('rei');
  } else if (t < 64.80) {
    // ——— 32 · "percebe que Mardoqueu salvou a vida dele": a LEMBRANÇA (moldura dourada): Mardoqueu, na porta, conta o que ouviu (a palma para cima) ———
    _cena = '32 lembra'; _foco = ['mardN']; _alt = 0.40;
    amb('lembraP'); MOLDURA.visible = true;
    closeA([MG[0] - 0.03, MG[1]], 63.06, 64.80, 8, 6, 3.8, 3.6, 1.3);
    P_('mardN', ...MG, { e: fC(63.2, 64.7), look: -0.35, ...vai(TU_EB, ease(t, 63.3, 63.8)) }); _falam.push('mardN');
  } else if (t < 67.08) {
    // ——— 33 · "e faz Hamã, achando que era pra si,": no salão, o rei FALA a Hamã (a palma para cima); Hamã sorri, convencido, e em "si" (66,64) põe a mão no PEITO ("eu?") ———
    _cena = '33 pra si'; _foco = ['rei', 'hama']; _alt = 0.30; _fora = false;
    amb('salao');
    const H33 = [RK[0] - 1.6, RK[1] + 0.25];
    const al = [(RK[0] + H33[0]) / 2, 1.1, RK[1] + 0.1]; camMove(t, 64.80, 67.08, pos(al, 0, 7.8, 0.25), pos(al, 0, 7.6, 0.25), al, al, 36);
    P_('rei', ...RK, { e: fC(64.9, 66.3), look: -0.45, cabeca: -3, ...vai(TU_EB, ease(t, 65.0, 65.5) * (1 - ease(t, 66.3, 66.8))) }); _falam.push('rei');
    if (t > 66.3) _maoPeito = { k: 'hama', desde: 66.8 };
    P_('hama', ...H33, { e: 'alegre', look: 0.45, cabeca: 3, ergue: 0.25 * ease(t, 66.3, 66.7), ...peitoA(ease(t, 66.3, 66.75)) });
  } else if (t < 69.36) {
    // ——— 34 · "ter que honrar Mardoqueu em público;": a cidade; Mardoqueu com a ROUPA DE HONRA anda, e Hamã vai na frente, de cara amarrada, apresentando-o com a palma;
    //      o povo, atrás, abre as mãos e sorri ———
    _cena = '34 honrar'; _foco = ['mardR', 'hama']; _alt = 0.25;
    amb('susa');
    const al = [AX, 1.0, -0.8]; camAt(pos(al, 0, 7.1, 2.0), al, 46);
    const kx = clamp((t - 67.15) / 2.05), zm = lerp(-1.05, 0.05, kx), anda = kx > 0 && kx < 1;
    P_('mardR', AX - 0.55, zm, { e: 'serenoN', look: 0.2, ...(anda ? passo(t, 5.0) : {}) });
    P_('hama', AX + 0.45, zm + 0.9, { e: t < 67.5 ? 'alegre' : 'sad', look: -0.5, cabeca: -3, ...(t < 67.45 ? peitoA(1 - ease(t, 67.1, 67.45)) : vai({ ...SOLTO_O, ...ikBaixo(-1, 160, 560), concha: 'e' }, ease(t, 67.5, 67.95) * (1 - ease(t, 68.85, 69.3)))), ...(anda ? passo(t, 5.0, 1.3) : {}) });
    const ka = ease(t, 67.6, 68.1);
    grp({ f2: [AX - 1.75, -3.5], f6: [AX + 1.7, -3.3] }, { f2: { ergue: 0.2 * ka }, f6: { ergue: 0.2 * ka } }, { e: 'alegre', look: 0.4 });
    _grupo = { nome: 'público', ks: ['f2', 'f6'], n: 2, cabecas: true };
  } else if (t < 71.46) {
    // ——— 35 · "no segundo banquete Ester solta:": o segundo banquete, por outro ângulo: o rei e Hamã atrás da mesa; Ester à frente ergue o rosto, séria ———
    _cena = '35 segundo'; _foco = ['ester']; _alt = 0.25; _banquete = true;
    amb('banq'); luzBanq();
    const al = [BX - 0.85, 1.0, -1.7]; camMove(t, 69.36, 71.46, pos(al, 8, 9.2, 1.2), pos(al, 7, 9.0, 1.2), al, al, 40);
    P_('rei', ...RB, { e: 'serenoN', look: -0.3 });
    P_('hama', ...HM, { e: 'sad', look: -0.35 });
    P_('ester', ...E25, { e: t < 70.9 ? 'perplexo' : 'sad', look: 0.4, ergue: 0.2 * ease(t, 70.4, 70.8) });
  } else if (t < 74.00) {
    // ——— 36 · "'tão pedindo minha vida e a do meu povo',": Ester de perto, SUPLICANDO; em "minha vida" (72,00) a mão DEITADA no peito; desce em "povo" ———
    _cena = '36 minha vida'; _foco = ['ester']; _alt = 0.40; _banquete = true;
    amb('banq'); luzBanq();
    closeA([E25[0] + 0.05, E25[1]], 71.46, 74.00, -10, -8, 3.2, 3.0, 1.3);
    const kp = ease(t, 71.9, 72.35) * (1 - ease(t, 73.2, 73.65));
    if (t < 73.2) _maoPeito = { k: 'ester', desde: 72.4 };
    P_('ester', ...E25, { e: fT(71.5, 73.9), look: 0, ...peitoA(kp) }); _falam.push('ester');
  } else if (t < 76.76) {
    // ——— 37 · "aponta 'o perverso é esse Hamã',": Ester APONTA com a palma aberta para cima (nunca o dedo) para Hamã, atrás da mesa; Hamã toma o susto ———
    _cena = '37 perverso'; _foco = ['ester', 'hama']; _alt = 0.25; _banquete = true;
    amb('banq'); luzBanq();
    const E37 = [BX - 0.95, -1.0];
    const al = [(E37[0] + HM[0]) / 2, 1.05, -1.7]; camMove(t, 74.00, 76.76, pos(al, -6, 7.8, 0.6), pos(al, -5, 7.6, 0.6), al, al, 38);
    P_('ester', ...E37, { e: fT(74.7, 76.7), look: 0.5, cabeca: 4, ...vai(TU_B, ease(t, 74.0, 74.45)) }); _falam.push('ester');
    _aponta = { k: 'ester', alvo: 'hama', side: 1, desde: 74.5 };
    P_('hama', ...HM, { e: t < 75.1 ? 'serenoN' : 'choque', look: -0.4, cabeca: -3 });
  } else if (t < 77.96) {
    // ——— 38 · "e o rei manda": o rei de perto, atrás da mesa, FIRME: a palma para cima na direção de Hamã ———
    _cena = '38 manda'; _foco = ['rei']; _alt = 0.40; _banquete = true;
    amb('banq'); luzBanq();
    closeA([RB[0] + 0.06, RB[1]], 76.76, 77.96, 6, 5, 4.0, 3.85, 1.3);
    P_('rei', ...RB, { e: fF(77.1, 77.9), look: 0.45, cabeca: 3, ...vai(TU_B, ease(t, 77.0, 77.45)) }); _falam.push('rei');
  } else if (t < 80.06) {
    // ——— 39 · "enforcar Hamã na forca que ele fez.": SEM forca, sem violência: Hamã, de cabeça baixa, é LEVADO PARA FORA por dois guardas que andam AO LADO dele
    //      sem encostar (regra 170); câmera FIXA, o grupo atravessa o quadro ———
    _cena = '39 escolta'; _foco = ['hama']; _alt = 0.25; _banquete = true;
    amb('banq'); luzBanq();
    const al = [BX - 1.01, 1.0 + R39.ay, 0.0]; camAt(pos(al, 0, 8.8, R39.dy), al, 40);
    const kx = clamp((t - 78.0) / 1.95), x = lerp(BX - 0.28, BX - 1.74, kx), anda = kx > 0 && kx < 1, ps = ph => (anda ? passo(t, 5.2, ph) : {});
    P_('hama', x, 0.5, { e: 'sad', look: 0, queixo: 0.3, ...ps(0) });
    P_('gu1', x - 0.9, -1.35, { e: 'serenoN', look: -0.3, ...ps(0.7) });
    P_('gu2', x + 0.9, -1.35, { e: 'serenoN', look: -0.3, ...ps(1.4) });
    _partida = { hama: proj(x, 1.0, 0.5)[0], gu1: proj(x - 0.9, 1.0, -1.35)[0], gu2: proj(x + 0.9, 1.0, -1.35)[0] };
    _escolta = { quem: 'hama', guardas: ['gu1', 'gu2'] };
  } else if (t < 82.70) {
    // ——— 40 · "no fim, Ester fica com a casa de Hamã,": Ester diante da casa grande (a de Hamã): olha para ela e abre a palma para a casa, serena ———
    _cena = '40 casa'; _foco = ['ester']; _alt = 0.30;
    amb('susa');
    const EC = [CASA_H[0] - 1.1, CASA_H[1] + 7.0];
    const al = [EC[0] + 0.55, 1.25, EC[1] - 0.5]; camMove(t, 80.06, 82.70, pos(al, -8, 6.6, 0.45), pos(al, -6, 6.4, 0.45), al, al, 40);
    P_('ester', ...EC, { e: t < 81.0 ? 'perplexo' : 'alegre', look: 0.6 * ease(t, 80.3, 80.7), cabeca: 5 * ease(t, 80.3, 80.7), ...vai(TU_B, ease(t, 80.9, 81.4) * (1 - ease(t, 82.1, 82.6))) });
    _olhar = { k: 'ester', lado: 1, a: 80.2, b: 80.8 };
  } else if (t < 84.52) {
    // ——— 41 · "Mardoqueu sobe de autoridade,": no salão, Mardoqueu com a roupa de HONRA e o rolo do rei, AO LADO do rei; o servo e o arauto se INCLINAM para ele ———
    _cena = '41 autoridade'; _foco = ['mardR', 'rei']; _alt = 0.25; _fora = false;
    amb('salao');
    const M41 = [RK[0] - 1.0, RK[1] + 0.15];
    const al = [RK[0] - 1.15, 1.0, -0.6]; camMove(t, 82.70, 84.52, pos(al, 0, 8.5, 0.8), pos(al, 0, 8.3, 0.8), al, al, 40);
    P_('rei', ...RK, { e: 'alegre', look: -0.3 });
    P_('mardR', ...M41, { e: 'serenoN', look: -0.3, ...cartaPose(0, 520), carta: true });
    const kb = ease(t, 83.0, 83.5);
    grp({ hataque: [RK[0] - 2.05, 0.2] }, { hataque: { lean: 10 * kb, aceno: 22 * kb, look: 0.5 } }, { e: 'serenoN' });
  } else if (t < 86.12) {
    // ——— 42 · "eles escrevem um novo decreto": Ester e Mardoqueu; em "escrevem" (84,72) ele ABRE o novo decreto (em branco) e ela assente ———
    _cena = '42 escrevem'; _foco = ['ester', 'mardR']; _alt = 0.40; _fora = false;
    amb('salao');
    const M42 = [EP[0] + 0.95, EP[1] - 0.05];
    const al = [(EP[0] + M42[0]) / 2, 1.12, 0.55]; camMove(t, 84.52, 86.12, pos(al, 6, 6.3, 0.15), pos(al, 5, 6.1, 0.15), al, al, 34);
    P_('ester', ...EP, { e: 'alegre', look: 0.45, cabeca: 3, aceno: 10 * pulso(t, 85.3, 0.6) });
    P_('mardR', ...M42, { e: 'serenoN', look: -0.3, ...cartaPose(ease(t, 84.6, 85.1), 520), carta: true }); _decretoVazio.push('mardR');
  } else if (t < 87.70) {
    // ——— 43 · "pros judeus se defenderem": na cidade, o arauto com o novo decreto aberto; os judeus ERGUEM a cabeça e o alívio vira sorriso ———
    _cena = '43 defenderem'; _alt = 0;
    amb('susa');
    const J43 = { f1: [AX - 0.4, 1.3], f2: [AX + 0.55, 1.3], f3: [AX + 1.5, 1.3] };
    const al = [AX, 1.0, 1.4]; camMove(t, 86.12, 87.70, pos(al, 0, 11.2, 0.9), pos(al, 0, 11.0, 0.9), al, al, 40);
    P_('arauto', AX - 1.5, 1.6, { e: 'serenoN', look: 0.4, ...cartaPose(1, 505), carta: true }); _decretoVazio.push('arauto');
    const ku = ease(t, 86.7, 87.15);
    grp(J43, {}, { e: ku < 0.5 ? 'sad' : 'alegre', queixo: 0.35 * (1 - ku), ergue: 0.2 * ku, look: -0.3 });
    _grupo = { nome: 'judeus', ks: Object.keys(J43), n: 3, cabecas: true };
  } else if (t < 89.56) {
    // ——— 44 · "e o povo vira a dor em festa": a cidade ao entardecer, a festa DIGNA (a mesa posta, o músico com a lira, as lamparinas); em "vira" (88,21) a tristeza
    //      vira sorriso e em "festa" (88,96) abrem as mãos — ninguém dança, bebe ou gargalha ———
    _cena = '44 festa'; _alt = 0; _banquete = true;
    amb('crepus');
    const al = [AX, 1.0, 1.2]; camMove(t, 87.70, 89.56, pos(al, 0, 16.8, 1.0), pos(al, 0, 16.6, 1.0), al, al, 40);
    const F44 = { f1: [AX - 2.58, 1.2], f2: [AX - 1.72, 1.2], f3: [AX - 0.86, 1.2], f4: [AX + 0.0, 1.2], f5: [AX + 0.86, 1.2], f6: [AX + 1.72, 1.2], musico: [AX + 2.58, 1.2] };
    const kf = ease(t, 88.15, 88.5), ka = ease(t, 88.9, 89.35);
    const pp = Object.fromEntries(['f1', 'f2', 'f3', 'f4', 'f5', 'f6'].map((k, i) => [k, { ergue: 0.3 * ka, aceno: 8 * Math.max(0, Math.sin((t - 88.9) * 8 + i)) * ka }]));
    pp.musico = { e: 'alegre', lira: true, look: -0.3 };
    MESA_F.visible = true; MESA_F.position.set(AX, 0, 2.05); MESA_F.updateMatrixWorld(true);
    lampadarios(t, [[AX - 2.95, 0, 0.5], [AX + 2.95, 0, 0.5], [AX + 0.43, 0, -1.6]], 87.6, 0);
    grp(F44, pp, { e: kf < 0.5 ? 'sad' : 'alegre', queixo: 0.3 * (1 - kf) });
    _grupo = { nome: 'povo', ks: Object.keys(F44), n: 7, cabecas: true };
  } else {
    // ——— 45 · "que fica marcada por gerações.": o velho, a mãe e a CRIANÇA juntos, sorrindo, com Ester e Mardoqueu; a câmera recua devagar ———
    _cena = '45 geracoes'; _alt = 0;
    amb('crepus');
    ESC.cr = 0.72;
    const al = [AX + 0.4, 0.95, 1.2]; camMove(t, 89.56, DUR, pos(al, 0, 10.4, 0.8), pos(al, 0, 11.2, 0.9), al, al, 40);
    grp({ velho: [AX - 1.2, 1.0], ester: [AX - 0.32, 1.0], mardR: [AX + 0.56, 1.0], f2: [AX + 1.44, 1.0], cr: [AX + 2.02, 1.2] }, { velho: { look: 0.4 }, f2: { look: 0.3 }, cr: { look: -0.3, ergue: 0.3 } }, { e: 'alegre' });
    _grupo = { nome: 'gerações', ks: ['velho', 'f2', 'cr'], n: 3, cabecas: true };
  }
  if (MOLDURA.visible) moldura(true);
  if (TESTE) testeQuebra(TESTE, t);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}
// ═════════ [100] AUDIT própria (as regras gerais herdadas de 088/090/095 + o bloco [100]; cada uma com um caso em testeQuebra que PRECISA falhar) ═════════
function auditoria100(res, vis) {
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
  // (Q3 · regras 13/46) BRILHO DO PEITO ("Cristo em vocês"): o brilho de k existe e fica ATRÁS do cartão dele (mais longe da câmera, na direção do olhar)
  { const fw = cam.getWorldDirection(new THREE.Vector3()), pr = P => P.clone().sub(cam.position).dot(fw);
    for (const k of new Set(_brilhoPeito)) { if (!cards[k].m.visible) continue; const gs = GLOWS.filter(g => g.visible && g.userData.dono === k);
      if (!gs.length) res.caixas.push(`BRILHO DO PEITO de ${k} sumiu`);
      for (const g of gs) if (pr(g.position) < pr(cards[k].m.position) + 0.03) { res.caixas.push(`BRILHO DO PEITO de ${k} NA FRENTE do cartão (regra 13)`); break; } } }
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
      if (vao < 0.01 * W) res.caixas.push(`CABEÇAS DESENHADAS de ${a} e ${b} com vão de ${vao.toFixed(0)} px (< ${(0.01 * W).toFixed(0)} px = 1% da largura) [regras 188/193]`); } }
  // (R1 · regras 109/120) ARESTA vertical de CASA sobre a cabeça: a aresta à vista (com uma face adjacente virada para a câmera), atrás do cartão, cruzando a altura do topo da
  //   cabeça na tela a menos de 2% da largura do contorno da cabeça = parece fio de marionete ou chapéu
  if (_fora) for (const [x, z, w, hh, d] of CASAS_P) for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const ex = x + sx * w / 2, ez = z + sz * d / 2;
    const vx = cam.position.x - (x + sx * w / 2), vz = cam.position.z - (z + sz * d / 2), fxv = sx * (cam.position.x - (x + sx * w / 2)) > 0, fzv = sz * (cam.position.z - (z + sz * d / 2)) > 0; if (!fxv && !fzv) continue;
    const qa = proj(ex, 0, ez), qb = proj(ex, hh + 0.2, ez); if (qa[2] >= 1 || qb[2] >= 1) continue;
    for (const [k, c] of vis) { const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;
      if (cam.position.distanceTo(V3(ex, T.y, ez)) < cam.position.distanceTo(T)) continue;
      const y0 = Math.min(qa[1], qb[1]), y1 = Math.max(qa[1], qb[1]); if (qt[1] <= y0 || qt[1] >= y1) continue;
      const xe = qa[0] + (qb[0] - qa[0]) * (qt[1] - qa[1]) / (qb[1] - qa[1]), r = Math.abs(qe[0] - qf[0]);
      if (Math.abs(qf[0]) > 1 || Math.abs(xe) > 1) continue;   /* só o que está NA TELA */
      if (Math.abs(xe - qf[0]) < r + 0.04) { res.caixas.push(`ARESTA de casa sobre a cabeça de ${k} (regra 109)`); break; } } }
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
  // ——— [100] (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (X1 · regras 8/16/19) o CETRO: só com a mão do rei (_segura, ≤ 2,5% pela A1), a ponta NUNCA acima da cabeça de quem segura e nunca dentro da cabeça DESENHADA de ninguém
  if (visivel(CETRO)) { if (!_cetro || !_segura.some(s => s.nome === 'cetro')) res.caixas.push('CETRO sem a mão do rei (regra 16)');
    const Pt = CETRO_PONTA(), qt = proj(Pt.x, Pt.y, Pt.z), pt = [(qt[0] + 1) / 2 * W, (1 - qt[1]) / 2 * H];
    for (const [k] of vis) { const e = cabecaTela(k); if (!e || e.q[2] >= 1) continue; const dx = pt[0] - e.px[0], dy = pt[1] - e.px[1];
      if ((dx / (e.ax + 0.01 * W)) ** 2 + (dy / (e.ay + 0.01 * W)) ** 2 < 1) res.caixas.push(`CETRO com a ponta na cabeça de ${k}`);
      if (_cetro && k === _cetro.k && Math.abs(dx) < e.ax + 0.02 * W && pt[1] < e.px[1]) res.caixas.push('CETRO com a ponta acima da cabeça de quem segura (regra 19)'); } }
  // (X2 · conteúdo) ESTER RECATADA: nenhuma expressão de carinho proibida/sedução (bico, olhar de canto, sorriso falso, olhos fechados de riso), corpo nunca inclinado,
  //   nunca braço nu; a roupa dela é o manto fechado (ELENCO) e a coroa
  if (cards.ester.m.visible && _pose.ester) { const po = _pose.ester;
    if (CARINHO_PROIBIDO.includes(po.e) || ['sorrisoFalso', 'disfarca', 'sopra', 'happy', 'ri', 'tonto', 'chama'].includes(po.e)) res.caixas.push(`ESTER com a expressão '${po.e}' (rosto sereno, nada sensual)`);
    if (Math.abs(po.lean || 0) > 3) res.caixas.push(`ESTER inclinada (lean ${(po.lean || 0).toFixed(0)}°): nenhuma pose de sedução`);
    if (po.bracoNu || !ELENCO.ester.manto || !ELENCO.ester.coroa) res.caixas.push('ESTER sem a roupa fechada ou sem a coroa');
    // [100 rev] sem sobrancelha desenhada, os CÍLIOS dela leem como sobrancelha em V (cara zangada): 'serenoN'/'neutral' e as de raiva são proibidas para Ester
    if (['serenoN', 'neutral', 'firme', 'falaFirme', 'angry', 'bravo', 'focus', 'falaFocus', 'corajoso', 'falaCorajoso'].includes(po.e)) res.caixas.push(`ESTER com cara ZANGADA ('${po.e}': os cílios viram sobrancelha em V)`); }
  // (X3 · conteúdo, regra 170) ESCOLTA SEM CONTATO: as mãos dos guardas a ≥ 8% da largura (na tela) das mãos e do tronco de quem é levado; guardas sem cara de raiva
  if (_escolta && cards[_escolta.quem].m.visible) { const q = _escolta.quem, pts = [...(_maos[q] || []), ...[[300, 470], [300, 600], [200, 520], [400, 520], [210, 760], [390, 760]].map(([u, v]) => poseCartao(q, u, v))];
    for (const g of _escolta.guardas) { if (!cards[g].m.visible) continue; if (['angry', 'bravo', 'grita', 'firme', 'falaFirme'].includes((_pose[g] || {}).e)) res.caixas.push(`ESCOLTA: ${g} com cara de raiva`);
      let ok = true; for (const Hm of (_maos[g] || [])) { const a = proj(Hm.x, Hm.y, Hm.z); for (const P of pts) { const b = proj(P.x, P.y, P.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2; if (d < 0.08 && ok) { res.caixas.push(`ESCOLTA COM CONTATO: a mão de ${g} a ${(d * 100).toFixed(1)}% de ${q} (< 8%)`); ok = false; } } } } }
  // (X4 · regras 1/53/57) JEJUM: depois de 'desde', todos de joelhos (≥ 0,5) com as SOLAS à vista (marcador), as mãos postas e a CABEÇA BAIXA (queixo ≥ 0,3)
  if (_jejum && _t >= _jejum.desde) for (const k of _jejum.ks) { const po = _pose[k]; if (!cards[k].m.visible || !po) continue;
    if ((po.aj || 0) < 0.5) res.caixas.push(`JEJUM: ${k} não está de joelhos`);
    if (!po.solas) res.caixas.push(`JEJUM: ${k} ajoelhado SEM marcador (as solas: regra 53)`);
    if ((po.queixo || 0) < 0.3) res.caixas.push(`JEJUM: ${k} sem a cabeça baixa`);
    if (!po.ora) res.caixas.push(`JEJUM: ${k} sem as mãos postas`); }
  // (X5 · regra 20) NENHUMA LETRA: o p.decreto antigo e o p.pergaminho (com traços de escrita) são proibidos; todo rolo é a p.carta EM BRANCO
  for (const [k] of vis) { const po = _pose[k] || {}; if (po.decreto || po.perg) res.caixas.push(`${k} com rolo de TRAÇOS (lê como escrita): use a carta em branco`); }
  for (const k of _decretoVazio) if (cards[k].m.visible && !(_pose[k] || {}).carta) res.caixas.push(`${k}: o decreto/rolo do plano não está na mão`);
  // (X6 · banquete digno, de 088) no banquete e na festa: ninguém bebe, gargalha, grita ou fica tonto, ninguém ergue a mão acima do ombro (dança);
  //   quem está ATRÁS da mesa tem o tampo entre a câmera e ele
  if (_banquete) for (const [k, c] of vis) { const po = _pose[k] || {};
    if (po.beber || ['ri', 'happy', 'grita', 'tonto', 'panico', 'bravo'].includes(po.e)) res.caixas.push(`BANQUETE INDIGNO: ${k} com '${po.e}'${po.beber ? ' bebendo' : ''}`);
    if (po.arms) for (const sd of [-1, 1]) if (bracoPos(po.arms, sd).mao[1] < 455) { res.caixas.push(`BANQUETE INDIGNO: ${k} com a mão acima do ombro (dança)`); break; }
    const P = c.m.position, M = MESA_B; if (Math.abs(P.x - M.x) < M.w / 2 + 0.3 && P.z < M.z && P.z > M.z - 2 && cam.position.z < M.z + M.d / 2) res.caixas.push(`MESA: o tampo não fica entre a câmera e ${k}`); }
  // (X7 · regras 20/28) Deus NÃO é citado na narração: nenhuma luz divina (pools 'p'/'e', colunas) em quadro nenhum
  for (const tp of ['p', 'e']) if (POOLS[tp].some(m => m.visible && m.material.opacity > 0.02)) { res.caixas.push('LUZ DIVINA na tela, mas Deus não é citado na narração'); break; }
  for (const C of CILS) if (C.G.visible && C.o > 0.02) res.caixas.push('COLUNA de luz na tela, mas Deus não é citado na narração');
  // (X8 · regras 109/120) COLUNA do salão atrás da CABEÇA DESENHADA de alguém (o fuste com o raio, a menos de 2% da largura do contorno) = parece sair da cabeça
  for (const C of COLUNAS) { if (!visivel(C.g)) continue; for (const [k, cc] of vis) { const e = cabecaTela(k); if (!e || e.q[2] >= 1 || Math.abs(e.q[0]) > 1.05) continue; const dK = cam.position.distanceTo(cc.m.position);
      let bate = false; for (let i = 0; i <= 16 && !bate; i++) { const P = C.A.clone().lerp(C.B, i / 16); if (cam.position.distanceTo(P) < dK) continue; const q = proj(P.x, P.y, P.z); if (q[2] >= 1) continue;
        const rr = C.r / cam.position.distanceTo(P) / Math.tan(cam.fov * Math.PI / 360) * H / 2, px = [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H];
        if (Math.abs(px[0] - e.px[0]) < e.ax + rr + 0.02 * W && Math.abs(px[1] - e.px[1]) < e.ay) bate = true; }
      if (bate) res.caixas.push(`COLUNA do salão atrás da cabeça de ${k} (regras 109/120)`); } }
  // (X9 · regras 8/134/179) "três dias": a CONTA (C1) confere os 3 lampadários inteiros e separados; aqui, as três CHAMAS acesas (uma por dia) a partir de 41,3
  if (_conta.length && _conta[0].nome === 'três dias') { const n = LAMPADS.filter(G => G.visible && G.userData.chama.visible).length; if (n !== 3) res.caixas.push(`CONTA três dias: ${n} chamas acesas (≠ 3)`); }
  // (X10) a AMPULHETA ("pra esse tempo"): a areia de cima acaba NA palavra (depois de 35,45 o fio de areia não cai mais)
  if (visivel(AMPU) && _t > 35.45 && AMPU_AREIA.fio.visible) res.caixas.push('AMPULHETA: a areia ainda cai depois de "tempo"');
  // (X11 · regra 6) quem a frase cita e não está no plano (a casa de Hamã: Hamã já saiu da história) fica FORA do quadro: ninguém vestido de Hamã aparece depois da escolta
  if (_t > 80.06 && cards.hama.m.visible) res.caixas.push('HAMÃ ainda na tela depois de ser levado para fora');
  // (X12 · revisão v101) o ARCO da porta do rei com o topo logo acima da cabeça de alguém (de 6% da altura acima do topo até 1/4 da cabeça abaixo dele) = lê como gorro
  if (_fora) { const qa = proj(ARCO_TOPO.x, ARCO_TOPO.y, ARCO_TOPO.z), qb = proj(ARCO_TOPO.x + 1.2 * MUR.s, ARCO_TOPO.y, ARCO_TOPO.z); if (qa[2] < 1 && Math.abs(qa[0]) < 1 && Math.abs(qa[1]) < 1) { const pa = [(qa[0] + 1) / 2 * W, (1 - qa[1]) / 2 * H], rw = Math.abs(qb[0] - qa[0]) / 2 * W;
    for (const [k, c] of vis) { const e = cabecaTela(k); if (!e || e.q[2] >= 1) continue; const topo = e.px[1] - e.ay;
      if (Math.abs(pa[0] - e.px[0]) < e.ax + rw && pa[1] > topo - 0.06 * H && pa[1] < topo + 0.25 * e.ay && cam.position.distanceTo(c.m.position) < cam.position.distanceTo(ARCO_TOPO)) { res.caixas.push(`ARCO da porta logo acima da cabeça de ${k} (lê como gorro)`); break; } } } }
  // (X13 · revisão v101 · regras 34/125) "não se curva": quem se curva INCLINA NA DIREÇÃO de quem é reverenciado (o topo da cabeça vai para o lado dele na tela), com |lean| ≤ 12° e a cabeça baixa
  //   (queixo ≥ 0,3: o rosto desce, nada de nuca); quem não se curva fica ereto (lean 0, sem cabeça baixa) e ENTRE os que se curvam
  if (_curva && cards[_curva.alvo].m.visible) { const A = cards[_curva.alvo].m.position, xa = proj(A.x, 1.0, A.z)[0], xs = [];
    for (const k of _curva.ks) { if (!cards[k].m.visible) { res.caixas.push(`CURVA: ${k} não está na tela`); continue; } const po = _pose[k] || {}, P = cards[k].m.position, T = topoCartao(k), xp = proj(P.x, P.y, P.z)[0], xt = proj(T.x, T.y, T.z)[0]; xs.push(xp);
      if (Math.sign(xt - xp) !== Math.sign(xa - xp) || Math.abs(xt - xp) < 0.01) res.caixas.push(`CURVA: ${k} inclina para LONGE de ${_curva.alvo} (parece tombar)`);
      if (Math.abs(po.lean || 0) > 12) res.caixas.push(`CURVA: ${k} com lean ${po.lean} > 12° (regra 34)`); if ((po.queixo || 0) < 0.3) res.caixas.push(`CURVA: ${k} sem a cabeça baixa`); }
    const pe = _pose[_curva.ereto] || {}, xe = proj(cards[_curva.ereto].m.position.x, 1.0, cards[_curva.ereto].m.position.z)[0];
    if (Math.abs(pe.lean || 0) > 0.5 || (pe.queixo || 0) > 0.05) res.caixas.push(`CURVA: ${_curva.ereto} não está ereto`);
    for (const k of _curva.ks) { const po = _pose[k] || {}; if (cards[k].m.visible && Math.abs(po.lean || 0) < 9) res.caixas.push(`CURVA: ${k} pouco inclinado (${Math.abs(po.lean || 0).toFixed(0)}° < 9°: parece ereto)`); }
    if (xs.length >= 2 && !(xe > Math.min(...xs) && xe < Math.max(...xs))) res.caixas.push(`CURVA: ${_curva.ereto} não fica ENTRE os que se curvam`); }
}
// a elipse da CABEÇA DESENHADA de k (coordenadas do cartão → pixels da tela): centro e semi-eixos em px; a pose real (aceno, queixo, nega, lean) entra
function cabecaTela(k) { const D = ELENCO[k], po = _pose[k] || {}; if (!D) return null;
  const top = D.coroa ? 50 : D.capacete ? 70 : D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
  const dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0), du = po.nega || 0, cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
  const C = poseCartao(k, 300 + du, cv), X = poseCartao(k, 300 + du + ax, cv), Y = poseCartao(k, 300 + du, cv - ay), q = proj(C.x, C.y, C.z), qx = proj(X.x, X.y, X.z), qy = proj(Y.x, Y.y, Y.z);
  const P = v => [(v[0] + 1) / 2 * W, (1 - v[1]) / 2 * H];
  const pc = P(q), px_ = P(qx), py_ = P(qy); return { q, px: pc, ax: Math.hypot(px_[0] - pc[0], px_[1] - pc[1]), ay: Math.hypot(py_[0] - pc[0], py_[1] - pc[1]) }; }
// ——— (JC · regras 78/81/130/192, de 091) o retrato de um quadro para a AUDIT do CORTE
function snapJC() { const out = { cena: _cena, foco: [..._foco], ks: {} };
  for (const [k, c] of Object.entries(cards)) { if (!c.m.visible) continue; const P = c.m.position, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z), M = poseCartao(k, 300, 560), qm = proj(M.x, M.y, M.z), po = _pose[k];
    out.ks[k] = { e: po ? po.e : null, alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1], maos: po && po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null }; }
  return out; }
function jumpCut(A, Bs) { const err = [];
  for (const k of new Set([...A.foco, ...Bs.foco])) { const a = A.ks[k], b = Bs.ks[k]; if (!a || !b) continue;
    if (FAMILIA(a.e) !== FAMILIA(b.e)) err.push(`EXPRESSÃO de ${k} salta no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regra 81)`);   // [100 rev] a cara no corte é a mesma; a mudança acontece DENTRO do plano
    const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, Math.max(a.alt, b.alt)), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);
    if (a.maos && b.maos) for (const i of [0, 1]) { const ma = a.maos[i], mb = b.maos[i], nome = i ? 'direita' : 'esquerda';
      if (ma[1] < 575 && mb[1] - ma[1] > 60) err.push(`MÃO ${nome} de ${k} ERGUIDA cai no corte ${A.cena} → ${Bs.cena} (v ${ma[1].toFixed(0)} → ${mb[1].toFixed(0)})`);
      else if (Math.hypot(mb[0] - ma[0], mb[1] - ma[1]) > 80) err.push(`POSE salta no corte ${A.cena} → ${Bs.cena}: mão ${nome} de ${k} anda ${Math.hypot(mb[0] - ma[0], mb[1] - ma[1]).toFixed(0)} px (regra 81)`); } }
  return err; }

// casos que PRECISAM falhar, um por regra da AUDIT (sh scratchpad/100/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  if (T === 'cortado' && em('10')) { cards.ester.m.position.x -= 0.9; cards.ester.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('10') && _pose.ester) Object.assign(_pose.ester.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('12') && _pose.mardS) Object.assign(_pose.mardS.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('24') && _pose.rei && t > 47.7) { const Pp = _pose.rei.arms, m = bracoPos(Pp, -1).mao, s0 = ramoDe(Pp, -1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(-1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('01') && _pose.ester && Math.abs(t - 1.9) < 0.05) _pose.ester.blink = true;
  if (T === 'fala' && em('07')) _falaErr.push('fala(falaTriste ↔ alegre)');
  if (T === 'brilho' && em('22')) { hemi.intensity *= 1 + 4 * ease(t, 43.0, 43.3); key.intensity *= 1 + 4 * ease(t, 43.0, 43.3); }
  if (T === 'brilhoCorte' && em('13')) { hemi.intensity *= 0.3; key.intensity *= 0.3; for (const c of Object.values(cards)) if (c.m.visible) c.m.material.color.multiplyScalar(0.35); }
  if (T === 'cabecaFora' && em('10')) camAt([EP[0], 0.6, EP[1] + 2.2], [EP[0], 0.45, EP[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('07') && _pose.ester) _pose.ester.palmas = 'd';
  if (T === 'fatia' && em('06') && cards.f4.m.visible) { cards.f4.m.position.x += 0.9; cards.f4.m.updateMatrixWorld(); }
  if (T === 'maosDadas' && em('28')) { const a = _maos.f1, b = _maos.mardN; if (a && b) { a[1] = V3(a[1].x, 1.0, a[1].z); b[0] = a[1].clone().add(V3(0.03, 0, 0)); } }
  if (T === 'maoCabeca' && em('07') && _pose.ester) { mv('hataque', EP[0] + 0.8, EP[1] - 0.05); Object.assign(_pose.ester.arms, ikRamo(1, 560, 380, 1)); }
  if (T === 'bracoT' && em('12') && _pose.mardS) Object.assign(_pose.mardS.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('20') && t > 39.8) ['f1', 'f2', 'f3'].forEach(k => cards[k].m.visible = false);
  if (T === 'ceuFaixa' && em('27')) { skyMat.uniforms.top.value.set('#8a8a8e'); skyMat.uniforms.hor.value.set('#9a9a9c'); }
  if (T === 'palmaBarba' && em('16') && _pose.mardS) { Object.assign(_pose.mardS.arms, ikRamo(1, 340, 505, 1)); _pose.mardS.palmas = 'd'; _pose.mardS.palmasK = 1; }
  if (T === 'altZero' && em('03')) _alt = 0;
  if (T === 'figRosto' && em('28') && cards.f1.m.visible) { const P = cards.mardN.m.position; mv('f1', P.x + 0.05, P.z - 0.35); }
  if (T === 'jumpCut' && em('15')) closeAt(ED, 28.2, -4, 3.1, 1.3, 34, 0.05);
  if (T === 'maoCai' && em('15') && _pose.ester && t < 28.4) Object.assign(_pose.ester.arms, ikRamo(-1, 285, 560, -1));
  if (T === 'poseSalta' && em('19') && _pose.ester && t < 37.2) Object.assign(_pose.ester.arms, ikRamo(1, 520, 640, 1));
  if (T === 'surge' && em('20') && t < 39.8 && cards.f6.m.visible) cards.f6.m.visible = false;
  if (T === 'citadoEscondido' && em('26') && cards.rei.m.visible) { const F = rostoCartao('hama'), C = cam.position, d = F.clone().sub(C).normalize(), Q = C.clone().addScaledVector(d, C.distanceTo(F) - 0.8); mv('rei', Q.x, Q.z); }
  if (T === 'bracoEnganchado' && em('28') && _pose.f1 && _pose.mardN) { const P = cards.mardN.m.position; mv('f1', P.x - 0.5, P.z - 0.2); _pose.f1.lean = 0; Object.assign(_pose.f1.arms, ikRamo(1, 430, 560, 1)); }
  if (T === 'peitoBaixo' && em('10') && _pose.ester && t > 19.2) Object.assign(_pose.ester.arms, ikRamo(-1, 262, 520, -1));
  if (T === 'rostoFig' && em('20') && cards.f2.m.visible) { const F = frente(rostoCartao('f2'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('06') && cards.f1.m.visible) cards.f1.m.material.opacity = 0.5;
  if (T === 'tinge' && em('24') && t > 47.9 && cards.ester.m.visible) cards.ester.m.material.color.set('#6a5a60');
  if (T === 'tingeCorte' && em('25') && cards.ester.m.visible) cards.ester.m.material.color.set('#6a5a60');
  if (T === 'arestaCabeca' && em('27') && cards.hama.m.visible) { if (!window._casaT) { const c = [AX + 2.2, -8, 2.6, 4.0, 2.4]; casa(c[0], c[1], c[2], c[3], c[4], '#e8d4ac'); CASAS_P.push(c); window._casaT = c; } const [x, z, w, hh, d] = window._casaT, E = V3(x - w / 2, 1.75, z + d / 2), C = cam.position, dir = E.clone().sub(C).normalize(), k = (1.6 - C.z) / dir.z; mv('hama', C.x + dir.x * k, 1.6); }   // uma casa DE VERDADE (só neste teste) com a aresta atrás da cabeça
  if (T === 'maoBarba' && em('16') && _pose.mardS) Object.assign(_pose.mardS.arms, ikRamo(1, 440, 360, ramoDe(_pose.mardS.arms, 1)));
  if (T === 'partidaCurta' && em('09') && cards.hataque.m.visible) { const kx = clamp((t - 16.68) / 1.6), x = lerp(AX + 0.3, AX - 0.2, kx); cards.hataque.m.position.x = x; cards.hataque.m.updateMatrixWorld(); _partida = { hataque: proj(x, 1.0, 1.4)[0] }; }
  if (T === 'cabecaCoroa' && em('07') && cards.hataque.m.visible) mv('hataque', EP[0] + 0.62, EP[1] - 0.05);
  if (T === 'olhar' && em('15') && _pose.ester) { _pose.ester.look = 0; _pose.ester.cabeca = 0; }
  if (T === 'dedo' && em('37') && _pose.ester && t > 74.6) _pose.ester.dedo = true;
  // [100]
  if (T === 'curvaPouca' && em('28') && _pose.f3 && t > 54.6) _pose.f3.lean = -4;
  if (T === 'cenarioCortado' && em('03')) { const G = CENARIO.find(c => c.tipo === 'porta').g; G.visible = true; G.position.x = -PORTA_DX - 5.15; G.updateMatrixWorld(true); }
  if (T === 'esterZangada' && em('01') && _pose.ester) _pose.ester.e = 'serenoN';
  if (T === 'exprCorte' && em('29') && _pose.hama && t < 56.6) _pose.hama.e = 'sorrisoFalso';
  if (T === 'arcoCabeca' && em('03') && cards.mardS.m.visible) { const al = [AX + PORTA_DX + 3.0, 1.0, 1.0]; camAt(pos(al, 0, 5.8, 0.4), al, 40, false); const C = cam.position, d = ARCO_TOPO.clone().sub(C).normalize(), k = (cards.mardS.m.position.z - C.z) / d.z; mv('mardS', C.x + d.x * k, cards.mardS.m.position.z); }
  if (T === 'curvaContra' && em('28') && _pose.f1 && t > 54.6) _pose.f1.lean = 9;
  if (T === 'cetroSolto' && em('24')) { _segura = _segura.filter(s => s.nome !== 'cetro'); CETRO.position.y += 0.4; CETRO.updateMatrixWorld(true); }
  if (T === 'cetroCabeca' && em('24') && cards.rei.m.visible) { const T0 = topoCartao('rei'); CETRO.quaternion.identity(); CETRO.position.set(T0.x, T0.y - 0.6, T0.z + 0.05); CETRO.updateMatrixWorld(true); }
  if (T === 'cetroPequeno' && em('24') && t > 48.1) { CETRO.scale.setScalar(0.25); CETRO.updateMatrixWorld(true); }
  if (T === 'esterSensual' && em('01') && _pose.ester) _pose.ester.e = 'sopra';
  if (T === 'esterInclina' && em('01') && _pose.ester) _pose.ester.lean = 10;
  if (T === 'escoltaContato' && em('39') && _maos.gu2) _maos.gu2[0] = poseCartao('hama', 400, 520);
  if (T === 'escoltaRaiva' && em('39') && _pose.gu1) _pose.gu1.e = 'angry';
  if (T === 'jejumEmPe' && em('21') && _pose.f1 && t > 41.1) _pose.f1.aj = 0;
  if (T === 'jejumSemSola' && em('21') && _pose.f3) _pose.f3.solas = false;
  if (T === 'jejumCabeca' && em('21') && _pose.mardS && t > 41.1) _pose.mardS.queixo = 0;
  if (T === 'decretoLetra' && em('05') && _pose.arauto) _pose.arauto.decreto = true;
  if (T === 'decretoSome' && em('05') && _pose.arauto) _pose.arauto.carta = false;
  if (T === 'banqueteDanca' && em('26') && _pose.hama) Object.assign(_pose.hama.arms, ikRamo(1, 470, 380, 1));
  if (T === 'banqueteRi' && em('26') && _pose.rei) _pose.rei.e = 'ri';
  if (T === 'mesaFrente' && em('26') && cards.rei.m.visible) { cam.position.z = MESA_B.z - 1.5; cam.updateMatrixWorld(); }
  if (T === 'luzDivina' && em('18')) { const P = atras(poseCartao('ester', 300, 640), 0.35); glowT('p', P.x, P.y, P.z, 1.6, 0.3, 3.0); }
  if (T === 'colunaCabeca' && em('13') && cards.rei.m.visible) { const C0 = COLUNAS[0], C = cam.position, F = topoCartao('rei'), d = F.clone().sub(C).normalize(), k = (-3.95 - C.z) / d.z, x = C.x + d.x * k, dx = x - C0.A.x; C0.g.position.x += dx; C0.g.updateMatrixWorld(true); C0.A.x += dx; C0.B.x += dx; }
  if (T === 'contaFalta' && em('21') && t > 41.4) LAMPADS[2].userData.chama.visible = false;
  if (T === 'ampulhetaAreia' && em('18') && t > 35.6) AMPU_AREIA.fio.visible = true;
  if (T === 'hamaVolta' && em('40')) pessoa('hama', CASA_H[0] + 0.5, CASA_H[1] + 4.6, { e: 'sad', ...SOLTO_O }, '#ffffff');
  if (T === 'cabeca21' && em('21') && cards.f4.m.visible) { const P = cards.f2.m.position; mv('f4', P.x + 0.4, P.z); }
}
// câmera parada de um close (para o teste do jump cut)
function closeAt(Q, tt, yaw, d, y = 1.3, fov = 34, dy = 0.05) { const al = [Q[0], y, Q[1]]; camAt(pos(al, yaw, d, dy), al, fov, false); }


window.DUR = DUR;
window.render = render;
const PASSO = 1 / 30;
// [v96 revisão · conteúdo] COR DO ROSTO constante: a média RGB das duas BOCHECHAS de cada cartão (u 300 ± 105, v 300 do desenho, pele, sem olhos nem boca), lida no quadro
//   SEM os brilhos; variando mais de 15% dentro do plano (contra o 1º quadro em que a pessoa aparece) ou no CORTE (contra o último quadro do plano anterior, mesma pessoa) = ERRO.
//   (pele, cabelo e roupa nunca mudam de cor; "acender" é brilho ATRÁS do cartão)
const _cor = {};
function corRostos() { const gl = R.getContext(), out = {}, vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  for (const [k] of vis) { const po = _pose[k] || {}, dv = po.aceno || 0; let s = [0, 0, 0], n = 0, ok = true;
    for (const sd of [-1, 1]) { const P = poseCartao(k, 300 + sd * 105 + (po.nega || 0), 300 + dv), q = proj(P.x, P.y, P.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.98 || Math.abs(q[1]) > 0.98) { ok = false; break; }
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
