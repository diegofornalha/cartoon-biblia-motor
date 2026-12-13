// 096 · Lucas 10:38–42 — "Marta e Maria: escolher a melhor parte" (narração 093_marta-maria.mp3, 70,48 s; a última palavra termina em 70,56) — estilo Cartoon 3D.
// Sem texto, letras ou números. Nada sensual, nada de violência. Deus não aparece como luz nesta história (nenhuma coluna, nenhum brilho divino).
//   "viajando com a galera" = Jesus anda pela estrada à frente de três discípulos; "para numa aldeia, Marta abre a casa" = Marta sai pela porta e o convida com a palma;
//   "vou receber direito" = Jesus já SENTADO NO CHÃO, de pernas cruzadas, na esteira do estrado, e Marta mostra o lugar com a palma, sorrindo; "Maria … senta no chão aos
//   pés dele" = Maria AJOELHA diante do degrau, logo à frente de Jesus, com as SOLAS à vista e a câmera alta em 3/4 (≥ 35°: regras 1/53/57/196); "quieta, ouvindo" = ela ergue o rosto para Jesus, que fala com a palma para cima; "Marta girando pela casa, panela pra lá, arrumação pra cá" = Marta ATRAVESSA a sala com a PANELA, POUSA a panela na mesa,
//   e PUXA a pilha de PRATOS para perto dela com a mão (regras 10/16); "cansaço com irritação" = o rosto abatido e depois as sobrancelhas firmes, olhando para a irmã
//   (nunca raiva: regra TRETA); "dá pra sentir no ar" = ela sai de trás da mesa e vem depressa; "solta: … eu tô sozinha … manda Maria levantar" = a MÃO NO PEITO deitada (regra 183) e a PALMA para cima na
//   direção de Maria (regras 58/75), nunca dedo em riste; "Marta, Marta" = Jesus, calmo, a palma para cima para ela; "tanta coisa" = a mesa cheia de panelas e pratos;
//   "só uma é necessária" = Jesus estende a palma para MARIA (a única coisa: ouvir), sentada aos pés dele;
//   "ninguém vai tirar" = Jesus balança a cabeça devagar, sorrindo; "silêncio que pesa" = Marta baixa o rosto; "perceber … estar presente" = a mão no peito e Marta
//   AJOELHA do outro lado de Jesus, também com as solas à vista; "a gente corre tanto" = vizinhos passam apressados com cestos na rua; "o que tava bem na frente" = a câmera sai da mesa enfeitada
//   e chega a Jesus com as duas irmãs; "atenção" = Jesus olha para Marta e ela sorri.
// Lugares: a CASA de Marta (x = −200, de dia: o estrado com a ESTEIRA de Jesus e o degrau na frente, a mesa de trabalho, a prateleira de jarros, a talha, a janela),
//   a ALDEIA (x = 800, a porta de Marta) e a ESTRADA (x = 400).
// Base: 091-colossenses (a história aprovada MAIS RECENTE com a auditoria mais completa: regras 144/190) — infraestrutura, poses e a auditoria inteira com os blocos
//   [062]…[091] (_alt = 0 = ERRO, oclusão em todo plano com foco, jump cut e pose no corte, OMBRO_DES, rosto coberto) + de 088 (cartão que SURGE, CITADO escondido,
//   BRAÇO enganchado; casa e mesa) + de 090 (FIGURANTE clareado, ALTURA da mão no peito) + Jesus de 087 com a checagem `palmaBarba` + bloco [096] (assento à vista,
//   câmera ≥ 35° junto ao chão, SENTADO DE FRENTE = ERRO (regra 196), quem SOME com o lugar à vista, regra 195 pelo contorno desenhado, panela e pratos pela mão e com ≥ 10% da altura, objeto sem apoio, TRETA de Marta, palma para cima de Jesus).
//   Casos que PRECISAM falhar: testeQuebra() (?teste=…), em scratchpad/096/testes.sh.

import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 71.28;   // áudio (70,48) + respiro de 0,8 s do render.sh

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

// ——— MONTE (x = 0): o capim da encosta, oliveiras, os morros e uma aldeia ao longe à direita (para onde as duplas vão) ———
{ add(scene, new THREE.Mesh(box(160, 0.06, 160), toon('#ffffff', { map: capim('#a2b862', 40) })), MX, 0, -30, 0);
  morros(MX, -95, 6, 190); aldeia(MX + 34, -70, 1.1, 6);
  oliveira(MX - 9.5, -9.5, 1.1); oliveira(MX + 9.0, -11.0, 1.15); oliveira(MX - 15.0, -3.0, 1.0); oliveira(MX + 15.5, -4.0, 1.05);
  arbusto(MX - 5.2, -4.4, 1.2); arbusto(MX + 6.0, -5.0, 1.1);
  // [091] o lado direito do monte (x ≈ MX + 20), o plano 06 "tudo": oliveiras, palmeiras, arbustos, pedras e a aldeia mais perto (fora da vista dos outros planos do monte)
  oliveira(MX + 15.5, -16, 1.2); oliveira(MX + 25.5, -19, 1.25); oliveira(MX + 18.5, -27, 1.1); oliveira(MX + 23.0, -31, 1.15); palmeira(MX + 21.0, -12, 4.2); palmeira(MX + 17.0, -38, 4.6);
  aldeia(MX + 21, -52, 1.0, 5);
}
// ═════════ [096] LUGARES (distantes no mundo: um chão nunca invade o outro) ═════════
const KX = -200, AX = 800, GX = 400;
// ——— CASA de Marta (x = −200, de dia; a sala de barro de 086/091 e a mesa de 088): o ESTRADO com o BANCO de Jesus atrás da MESINHA, o DEGRAU na frente (Maria ajoelha diante dele),
//     a esteira, a MESA de trabalho e a talha (à direita), a janela clara e a porta (vão escuro) no fundo; teto alto (nenhum céu dentro da sala: regra 89) ———
const DAIS = { x: KX - 1.0, z: -1.7, w: 3.2, d: 1.7, h: 0.45 };                 // o ESTRADO alto (0,45 m, a frente em z = −0,85): Jesus no banco, em cima
const DEGRAU = { x: KX - 1.0, z: -0.65, w: 3.2, d: 0.4, h: 0.28 };              // o DEGRAU na frente do estrado (0,28 m, a beira em z = −0,45): as irmãs sentam nele, aos pés de Jesus
const ESTEIRA = { x: KX - 0.6, z: -1.32, w: 1.3, d: 0.8 };   // [096 revisão] a esteira de Jesus no estrado
const BANCO_J = { x: KX - 0.6, z: -1.69, w: 2.8, d: 0.32, h: 0.26 };   // o banco comprido (2,8 m) de Jesus EM CIMA do estrado: as pontas aparecem além das irmãs; a face da frente 0,18 m atrás do cartão (nunca conta como "na frente")             // (a face da frente 0,18 m atrás do cartão de Jesus: o banco nunca conta como "na frente")             // o banco de Jesus EM CIMA do estrado (assento 0,28 m acima dele), mais largo que ele
const SEAT_Z = DEGRAU.z + DEGRAU.d / 2;   // a beira da frente do degrau (onde as irmãs sentam)
const MESA_T = { x: KX + 2.8, z: -1.45, w: 1.5, d: 0.6, h: 0.74 };                // a mesa de trabalho (à DIREITA de Marta: ela trabalha na frente da ponta esquerda)
const BANQ = { x: KX + 1.9, z: -0.85, w: 0.6, d: 0.2, h: 0.39 };               // o banquinho baixo onde Marta POUSA a panela (as mãos continuam baixas, braços quase retos)
const MESA_J = { x: KX - 0.6, z: -1.08, w: 1.0, d: 0.36, h: 0.38 };             // a MESINHA diante de Jesus, em cima do estrado: o tampo e a toalha ficam entre a câmera e o colo dele (regras 9/89)
const ASSENTOS = {}, MESA_JT = new THREE.Group();   // nome → malha do assento (AUDIT: assento à vista, coberto ≤ 70%)
{ const madeira = textura('#c09262', g => { for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? 'rgba(90,50,20,.18)' : 'rgba(255,230,190,.10)'; g.fillRect(0, i * 43, 512, 41); } for (let i = 0; i < 300; i++) { g.strokeStyle = `rgba(80,45,20,${.08 + rnd(i) * .12})`; g.lineWidth = 2; const y = rnd(i * 7) * 512, x = rnd(i * 3) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30 + rnd(i) * 50, y + (rnd(i * 5) - 0.5) * 4); g.stroke(); } }, 3);
  add(scene, new THREE.Mesh(box(10, 0.06, 13), toon('#ffffff', { map: madeira })), KX, 0, 2.4, 0);
  const reboco = textura('#ecd4ae', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,244,226' : '150,110,70'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(10, 6.6, 0.3), toon('#ffffff', { map: reboco })), KX, 3.3, -2.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 6.6, 11), toon('#ffffff', { map: reboco })), KX + s * 4.2, 3.3, 2.6, 0.04);
  add(scene, new THREE.Mesh(box(10, 0.3, 13), toon('#7a5638')), KX, 6.65, 2.4, 0.03);   // o teto alto (6,6 m): a câmera sobe para o ângulo de cima (regras 1/57) sem mostrar o teto
  add(scene, new THREE.Mesh(box(1.2, 2.2, 0.05), new THREE.MeshBasicMaterial({ color: '#4a2e1c' })), KX - 3.1, 1.1, -2.43, 0);   // a porta (vão escuro, sem folha), longe do estrado
  // a JANELA clara (luz do dia), com a moldura de madeira; à direita do estrado, longe das cabeças
  add(scene, new THREE.Mesh(box(0.95, 0.72, 0.04), new THREE.MeshBasicMaterial({ color: '#fff2c8' })), KX + 1.05, 1.95, -2.43, 0);
  for (const [w, h, dx, dy] of [[1.12, 0.09, 0, 0.405], [1.12, 0.09, 0, -0.405], [0.09, 0.82, 0.52, 0], [0.09, 0.82, -0.52, 0]]) add(scene, new THREE.Mesh(box(w, h, 0.08), toon('#8a5a34')), KX + 1.05 + dx, 1.95 + dy, -2.4, 0.012);
  // a prateleira com os jarros (alta, à direita: longe da cabeça de Marta)
  add(scene, new THREE.Mesh(box(1.8, 0.07, 0.32), toon('#7a5434')), KX + 3.1, 2.55, -2.32, 0.02);
  for (let i = 0; i < 4; i++) add(scene, new THREE.Mesh(cil(0.09 + 0.02 * (i % 2), 0.12, 0.32 + 0.06 * (i % 3), 10), toon(['#c06a3a', '#b8885a', '#a85a30', '#d0a070'][i])), KX + 2.45 + i * 0.42, 2.75, -2.3, 0.015);
  // a esteira listrada, clara (no chão, diante do estrado; clara para a sala vista de cima não escurecer: regra 15)
  add(scene, new THREE.Mesh(box(2.8, 0.03, 1.2), toon('#ffffff', { map: textura('#ecdcb4', g => { g.strokeStyle = '#c0583a'; g.lineWidth = 14; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 40 + i * 86); g.lineTo(512, 40 + i * 86); g.stroke(); } }, 1) })), KX - 0.2, 0.035, 0.35, 0);
  // o ESTRADO (tablado de madeira, a borda da frente mais escura) e o BANCO de Jesus em cima dele
  const D = DAIS; const s_dais = add(scene, new THREE.Mesh(box(D.w, D.h, D.d), toon('#c89a68', { map: madeira })), D.x, D.h / 2, D.z, 0.02);
  const G = DEGRAU, s_deg = add(scene, new THREE.Mesh(box(G.w, G.h, G.d), toon('#d0a474', { map: madeira })), G.x, G.h / 2, G.z, 0.02);
  add(scene, new THREE.Mesh(box(G.w + 0.01, 0.05, 0.06), toon('#6a4224')), G.x, G.h - 0.02, SEAT_Z - 0.02, 0.01);   // a quina da frente do degrau, mais escura (a beira onde se senta)
  // [096 revisão · regra 196] Jesus SENTADO NO CHÃO DE PERNAS CRUZADAS (p.chao, recurso aprovado de 033/051/067) sobre uma ESTEIRA com almofada no estrado:
  //   a roda da túnica no chão com os joelhos dos lados é o marcador (regra 53); a esteira é o assento à vista (regra 89) e a câmera fica alta (regra 1)
  ASSENTOS.banco = new THREE.Group(); scene.add(ASSENTOS.banco);
  const est = add(ASSENTOS.banco, new THREE.Mesh(box(ESTEIRA.w, 0.04, ESTEIRA.d), toon('#ffffff', { map: textura('#d8b878', g => { for (let y = 0; y < 512; y += 32) { g.fillStyle = (y / 32) % 2 ? '#c8a060' : '#e2c488'; g.fillRect(0, y, 512, 32); } g.fillStyle = '#a04030'; g.fillRect(0, 0, 512, 22); g.fillRect(0, 490, 512, 22); }, 1) })), ESTEIRA.x, DAIS.h + 0.02, ESTEIRA.z, 0.012);
  /* (a esteira tem 4 cm e fica no chão do estrado: não entra em OBST, a lista de blocos que podem cobrir um tronco) */
  ASSENTOS.estrado = s_deg;
  // a MESINHA de Jesus: tampo de madeira e a toalha clara com a barra vermelha caindo até o estrado (esconde as pernas: quem está atrás dela lê SENTADO), o pão e o copo de barro
  { const J = MESA_J, y0 = DAIS.h; MESA_JT.position.set(J.x, y0, J.z); MESA_JT.visible = false;   /* [096 revisão] a mesinha saiu da cena: Jesus agora senta no chão (regra 196) */
    add(MESA_JT, new THREE.Mesh(box(J.w, 0.06, J.d), toon('#8a5a30')), 0, J.h - 0.03, 0, 0.015);
    add(MESA_JT, new THREE.Mesh(box(J.w + 0.02, J.h - 0.07, J.d + 0.02), toon('#ffffff', { map: textura('#f2e8d0', g => { g.fillStyle = '#c0402a'; g.fillRect(0, 380, 512, 34); g.fillStyle = '#e8b830'; g.fillRect(0, 420, 512, 12); }, 1) })), 0, (J.h - 0.07) / 2, 0, 0.015);
    const pao = add(MESA_JT, new THREE.Mesh(elipG(0.11, 0.045, 0.08), toon('#c8823a')), -0.22, J.h + 0.04, 0.02, 0.01);
    for (let c = -1; c <= 1; c++) add(pao, new THREE.Mesh(box(0.012, 0.02, 0.09), toon('#f2d898')), c * 0.05, 0.043, 0, 0).rotation.y = 0.5;
    add(MESA_JT, new THREE.Mesh(cil(0.05, 0.04, 0.1, 12), toon('#b8743a')), 0.26, J.h + 0.05, 0.02, 0.01); }
  // a MESA de trabalho (de 088), com o que já está pronto em cima: dois jarros, a cesta de frutas e os pães
  const M = MESA_T, mad = toon('#8a5a30');
  ASSENTOS.mesa = add(scene, new THREE.Mesh(box(M.w, 0.07, M.d), mad), M.x, M.h - 0.035, M.z, 0.015);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(scene, new THREE.Mesh(box(0.06, M.h - 0.07, 0.06), mad), M.x + sx * (M.w / 2 - 0.06), (M.h - 0.07) / 2, M.z + sz * (M.d / 2 - 0.06), 0.01);
  // em cima da mesa, inteiros: a FRUTEIRA (cesta rasa com frutas), dois pães, o JARRO grande, o CESTO de vime com alça e o PANO dobrado (a ponta esquerda fica livre para os pratos)
  add(scene, new THREE.Mesh(cil(0.15, 0.11, 0.07, 16), toon('#d8a640')), M.x + 0.08, M.h + 0.035, M.z + 0.08, 0.012);
  for (let f = 0; f < 5; f++) add(scene, new THREE.Mesh(esfera(0.045, 10, 8), toon(['#c8302a', '#6a2a7a', '#f0902a', '#8aa83a', '#c8302a'][f])), M.x + 0.02 + (f % 3) * 0.06, M.h + 0.1 + Math.floor(f / 3) * 0.045, M.z + 0.08 + (f % 2) * 0.03, 0.006);
  const paoMat = toon('#c8823a'), corte = toon('#f2d898');
  for (let i = 0; i < 2; i++) { const p = add(scene, new THREE.Mesh(elipG(0.1, 0.045, 0.07), paoMat), M.x + 0.38 + i * 0.22, M.h + 0.04, M.z + 0.14, 0.01);
    for (let c = -1; c <= 1; c++) add(p, new THREE.Mesh(box(0.012, 0.02, 0.09), corte), c * 0.045, 0.043, 0, 0).rotation.y = 0.5; }
  add(scene, new THREE.Mesh(cil(0.08, 0.13, 0.36, 14), toon('#b05a30')), M.x + 0.32, M.h + 0.18, M.z - 0.16, 0.012);   // o jarro grande
  add(scene, new THREE.Mesh(cil(0.045, 0.06, 0.06, 12), toon('#9a4a28')), M.x + 0.32, M.h + 0.39, M.z - 0.16, 0.008);   // o gargalo
  { const c = add(scene, new THREE.Mesh(cil(0.14, 0.11, 0.16, 16), toon('#c89a5a')), M.x + 0.6, M.h + 0.08, M.z - 0.1, 0.012);   // o cesto de vime
    const al = add(c, new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.012, 6, 16, Math.PI), toon('#9a6a34')), 0, 0.08, 0, 0.006); }
  add(scene, new THREE.Mesh(box(0.26, 0.04, 0.18), toon('#e8dcc0')), M.x - 0.12, M.h + 0.02, M.z - 0.14, 0.008);   // o pano dobrado
  add(scene, new THREE.Mesh(box(0.262, 0.012, 0.03), toon('#4a74b4')), M.x - 0.12, M.h + 0.03, M.z - 0.08, 0);      // a listra do pano
  OBST.push({ m: ASSENTOS.mesa, o: 'mesa' });
  // o BANQUINHO baixo (onde a panela é pousada)
  ASSENTOS.banq = add(scene, new THREE.Mesh(box(BANQ.w, 0.06, BANQ.d), toon('#8a5a34')), BANQ.x, BANQ.h - 0.03, BANQ.z, 0.012);
  for (const sx of [-1, 1]) add(scene, new THREE.Mesh(box(0.06, BANQ.h - 0.06, BANQ.d - 0.04), toon('#7a4a2a')), BANQ.x + sx * (BANQ.w / 2 - 0.05), (BANQ.h - 0.06) / 2, BANQ.z, 0.01);
  OBST.push({ m: ASSENTOS.banq, o: 'banquinho' });
  // a talha de água no canto
  add(scene, new THREE.Mesh(cil(0.26, 0.2, 0.62, 14), toon('#b8743a')), KX + 3.7, 0.31, -2.05, 0.02);
}
// ——— ALDEIA (x = 800, de 087/091/095): terra batida, casas de barro, oliveiras e a casa de MARTA com a porta (vão escuro, sem folha: regra 114) ———
const PORTA_M = V3(AX + 0.9, 0, -2.5);   // a soleira da porta de Marta (a face da casa em z = −2,5)
{ add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: terraTx('#d8bc88', 12) })), AX, 0, -6, 0);
  casa(AX - 4.6, -4.8, 3.0, 2.8, 2.6, '#efe0c0'); casa(AX + 4.8, -5.2, 3.0, 3.0, 2.6, '#e2caa0'); casa(AX - 1.0, -7.8, 3.2, 3.3, 2.6, '#e8d4ac'); casa(AX + 2.2, -9.0, 3.0, 3.6, 2.6, '#f2e6cc');
  casa(PORTA_M.x, -3.9, 4.0, 3.0, 2.8, '#ead6ae');
  add(scene, new THREE.Mesh(box(1.15, 2.2, 0.05), new THREE.MeshBasicMaterial({ color: '#4a2e1c' })), PORTA_M.x, 1.1, -2.48, 0);
  add(scene, new THREE.Mesh(box(1.5, 0.16, 0.4), toon('#9a6a3a')), PORTA_M.x, 2.3, -2.38, 0.02);   // a verga
  add(scene, new THREE.Mesh(box(1.5, 0.08, 0.5), toon('#c8b08a')), PORTA_M.x, 0.04, -2.3, 0.015);  // a soleira de pedra
  add(scene, new THREE.Mesh(box(0.7, 0.6, 0.05), new THREE.MeshBasicMaterial({ color: '#5a3a24' })), PORTA_M.x - 1.35, 1.9, -2.48, 0);   // a janelinha
  morros(AX, -80, 6, 170); oliveira(AX - 9.5, -2.2, 1.0); oliveira(AX + 10.5, -2.8, 1.05);
}
// ——— ESTRADA (x = 400): o capim, a estrada de terra ao longo de x, os morros e a aldeia ao longe, para onde eles vão (à DIREITA) ———
{ add(scene, new THREE.Mesh(box(160, 0.06, 160), toon('#ffffff', { map: capim('#a8bc66', 40) })), GX, 0, -30, 0);
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 70), toon('#ffffff', { map: terraTx('#d2b07a', 1), polygonOffset: true, polygonOffsetFactor: -2 })); m.material.map.repeat.set(0.6, 14); m.rotation.x = -Math.PI / 2;
    const g = new THREE.Group(); g.add(m); g.rotation.y = Math.PI / 2; g.position.set(GX, 0.042, -0.1); scene.add(g); }   // a estrada ao longo de x
  morros(GX, -95, 6, 190); aldeia(GX - 26, -40, 1.0, 5);
  oliveira(GX - 7.5, -6.5, 1.1); oliveira(GX + 8.0, -8.0, 1.05);
}
// ——— [096] ELENCO: JESUS (o de 082/087/091), MARTA (manto vinho, véu creme: a panela de barro e os pratos claros se destacam dela, regra 55), MARIA (manto azul, véu claro), três discípulos (d1, d2, d3 de 087)
//     e três vizinhos da rua (a1, a2, a3 de 087) ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  marta: { pele: '#d9a87e', manto: '#8a2f45', barra: '#e8c070', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'longo', capuz: '#efe2c4', cilios: true },
  maria: { pele: '#e2b48c', manto: '#4a74b4', barra: '#e6d3b0', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#f4ead6', cilios: true },
  d1: { pele: '#d9a87e', manto: '#5a8a4a', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d2: { pele: '#c99a72', manto: '#7a4a7a', barra: '#e6d3b0', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'longo' },
  d3: { pele: '#b98a62', manto: '#3d7f86', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  a1: { pele: '#c99a72', manto: '#c86a4a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b860', cilios: true },
  a2: { pele: '#8a5a3e', manto: '#4a8a6a', faixa: '#e8b830', cabelo: '#141018', estilo: 'curto', barba: '#141018' },
  a3: { pele: '#e2b48c', manto: '#d8b048', faixa: '#5a3a22', cabelo: '#6a3a1a', estilo: 'curto' },
};
const DISC = ['d1', 'd2', 'd3'];
const HD = { jesus: 2.4, marta: 2.4, maria: 2.4, d1: 1.6, d2: 1.6, d3: 1.6, a1: 1.6, a2: 1.6, a3: 1.6 };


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
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.chao && !p.ajoelhado ? 2.2 : p.sentado === true ? 1 : +p.sentado || 0, ch: !!p.chao && !p.ajoelhado,   /* [096] sentado no chão (p.chao): o corpo desce 330 = 150 × 2,2 no desenho */ e: p.e, anda: p.walk !== undefined && !p.sacode, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0,
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };   // [064] campos da AUDIT de carinho/bebê
  Object.assign(_pose[k], { palmasK: p.palmasK === undefined ? 1 : p.palmasK, cajado: !!p.cajado, carta: !!p.carta, lanca: p.lanca !== undefined && p.lanca !== null, desc: !!p.pesDescalcos, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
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
const CITA = [
  [0.96, 1.28, ['jesus']],     // "Jesus tava viajando"
  [5.33, 5.60, ['marta']],     // "e Marta abre a casa"
  [9.28, 9.80, ['maria']],     // "Maria, que é irmã"
  [12.64, 12.96, ['jesus']],   // "aos pés dele"
  [19.64, 19.92, ['marta']],   // "Marta tá girando"
  [29.84, 30.16, ['jesus']],   // "chega em Jesus"
  [34.80, 35.04, ['maria']],   // "manda Maria levantar"
  [37.04, 37.36, ['jesus']],   // "e Jesus olha"
  [39.92, 41.52, ['marta']],   // "Marta, Marta"
  [46.76, 47.04, ['maria']],   // "Maria escolheu"
];

let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = [];     // (os figurantes desta história têm cartão próprio)
const MH = 0.83; let _aberto = false;   // [096] a altura do tampo da mesinha de Jesus (0,45 do estrado + 0,38); _aberto é fixado POR PLANO no render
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
function tampoNaFrente(P) { if (!visivel(MESA_JT)) return false; const b = new THREE.Box3().setFromObject(MESA_JT); b.min.y = Math.min(b.min.y, P.y); const o = cam.position.clone(), d = V3(P.x, P.y + 0.3, P.z).sub(o), L0 = d.length(); d.normalize(); const q = new THREE.Ray(o, d).intersectBox(b, V3()); return !!q && o.distanceTo(q) < L0; }   // [096 revisão] a mesinha diante de Jesus: o raio câmera → colo (0,3 m acima dos pés) passa pelo tampo e pela toalha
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
    if (po.sd > 0.5 && !po.ch && !_aberto) { const fr15 = (proj(P.x, MH, P.z)[1] + 1) / 2; if (fr15 > 0.15) res.caixas.push(`MESA de ${k} ocupa ${(fr15 * 100).toFixed(0)}% de baixo (> 15%)`); }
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
  auditoria096(res, vis);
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
const KEYS_I = [[0.08,0.32],[0.4,0.8],[0.96,1.28],[1.36,1.52],[1.6,2.0],[2.32,2.72],[3.44,3.96],[4.08,4.24],[4.32,4.48],[4.56,5.04],[5.33,5.6],[5.76,5.92],[6.08,6.52],[6.56,6.72],[6.96,7.28],[7.76,8.08],[8.16,9.2],[9.28,9.8],[10.0,10.72],[10.8,11.44],[11.52,11.76],[12.0,12.16],[12.64,12.96],[13.17,13.28],[13.84,14.53],[14.59,14.96],[15.0,15.28],[15.36,15.68],[15.76,15.84],[16.08,16.2],[16.32,16.72],[16.8,17.04],[17.24,17.6],[17.8,18.72],[18.8,19.12],[19.24,19.6],[19.64,19.92],[20.12,20.48],[20.52,20.72],[20.8,21.16],[21.2,21.44],[21.92,22.64],[22.76,22.96],[23.52,23.92],[25.08,25.44],[25.56,26.32],[26.64,27.2],[27.96,28.16],[29.52,29.68],[29.84,30.16],[30.44,31.2],[31.28,31.6],[31.76,31.92],[32.28,32.48],[32.92,33.28],[33.52,33.92],[34.48,34.72],[34.8,35.04],[35.12,35.6],[35.84,36.88],[37.04,37.36],[37.44,37.68],[37.92,38.24],[38.4,38.8],[39.04,39.84],[39.92,40.52],[40.56,41.52],[41.6,41.76],[41.96,42.56],[42.8,43.12],[43.44,43.76],[43.84,44.64],[45.56,46.64],[46.76,47.04],[47.12,47.44],[47.52,47.92],[48.0,48.72],[48.88,49.12],[49.2,49.6],[49.84,50.24],[51.12,51.52],[51.6,51.76],[51.84,52.0],[52.08,52.64],[52.96,53.6],[53.68,53.92],[54.36,54.56],[54.64,55.2],[55.52,56.4],[56.56,56.72],[56.8,57.28],[57.84,58.16],[58.48,58.8],[58.88,59.44],[59.52,59.76],[59.84,60.08],[60.56,60.8],[61.04,61.84],[62.08,62.24],[62.28,62.8],[62.88,63.04],[63.28,63.52],[63.68,63.84],[63.92,64.16],[64.32,64.64],[64.96,65.36],[65.44,66.16],[66.56,66.88],[66.96,67.28],[67.48,67.68],[68.12,68.64],[68.72,69.04],[69.48,69.68],[69.92,70.56]];
// instantes de AÇÃO (Jesus senta, Maria senta, a panela pousa, os pratos chegam, a mão no peito, a palma, o olhar, Marta senta) e palavras curtas no auge do gesto ("pés", "lá", "cá", "ar", "dar")
const KEYS = KEYS_I.map(x => x[0]), ACOES = [7.6, 12.1, 12.48, 22.95, 23.3, 24.2, 24.3, 28.6, 32.75, 35.4, 37.6, 47.3, 49.4, 57.1, 59.3, 60.44];
const CORTES = [0, 2.85, 6.54, 9.22, 10.76, 13.82, 15.72, 18.76, 21.17, 23.48, 24.82, 27.24, 29.08, 31.24, 34.36, 36.90, 39.88, 41.56, 43.36, 44.70, 46.70, 48.74, 50.70, 53.64, 56.42, 58.44, 61.86, 64.90, 66.40, 68.68];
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

// ═════════ [096] posições, poses, adereços e efeitos próprios ═════════
const SEED = { jesus: 1, marta: 2, maria: 3, d1: 5, d2: 7, d3: 9, a1: 53, a2: 59, a3: 61 };
// ——— ambientes: a casa de dia (luz quente da janela; o céu do uniform fica azul, nunca cinza: regra 23) e a aldeia (de 087/091) ———
Object.assign(AMB, {
  casaDia: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff0d8', hg: '#8a6a50', hi: 1.95, kc: '#ffe4c0', ki: 1.4, luz: '#fff4e8', fog: '#e8d8c0', nuv: '#ffffff' },
  estrada: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.15, kc: '#fff0d4', ki: 0.95, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
});
// ——— a CASA: Jesus no banco do estrado (y = altura do estrado); Maria e Marta sentam na BEIRA do estrado (os cartões 5 cm à frente da face do estrado: regra 17) ———
const JP = [KX - 0.6, -1.35], JY = DAIS.h + 0.04;
const MP = [KX - 1.15, SEAT_Z + 0.16];       // Maria AJOELHADA no chão diante do degrau, aos pés de Jesus (e em pé, antes de ajoelhar): solas à vista, câmera ≥ 35° (regras 1/53/57)
const MT = [KX + 0.15, SEAT_Z + 0.16];       // Marta ajoelhada do outro lado, simétrica a Maria: as duas aos pés de Jesus, ele entre elas e atrás (26–30)
const MS = [KX + 0.05, SEAT_Z + 0.32];       // Marta EM PÉ diante de Jesus (13–25), à direita dele: o contorno da cabeça dela longe do dele (regra 195)
const MP4 = [KX - 0.55, 0.62], MT4 = [KX + 0.3, 0.55];     // as duas irmãs em pé (04)
const TRIO = [KX - 0.4, -0.65];   // o centro do trio (Maria à esquerda de Jesus, Marta à direita: ambas aos pés dele)
const MK = [KX + 1.9, -1.0];   // Marta diante da ponta esquerda da mesa de trabalho (08–12): a mesa fica à DIREITA dela, o banquinho da panela à frente
// a câmera da casa: alvo, yaw (graus, 0 = de frente), distância horizontal, altura acima do alvo (as paredes têm 5,6 m e o teto não aparece)
const CAMOV = {};   // (ajuste de câmera por plano, usado na busca dos enquadramentos: { yaw, d, dy, fov, dx, dz })
const casaCam = (t, a, b, al, y0, y1, d0, d1, dy0, dy1, fov = 40, fov1 = fov) => { const o = CAMOV[_cena.slice(0, 2)];
  if (o && o.ang !== undefined) { al = [al[0] + (o.dx || 0), al[1], al[2] + (o.dz || 0)]; const a = o.ang * Math.PI / 180, dh = o.D * Math.cos(a), dv = o.D * Math.sin(a), ry = y1 - y0, rd = d1 / d0, rh = dy1 / dy0;
    y0 = o.yaw; y1 = o.yaw + ry; d0 = dh; d1 = dh * rd; dy0 = dv; dy1 = dv * rh; fov = fov1 = o.fov ?? fov; }   // (enquadramento ABSOLUTO: yaw, ângulo de cima, distância; o movimento do plano é mantido)
  else if (o) { al = [al[0] + (o.dx || 0), al[1], al[2] + (o.dz || 0)]; const dyw = o.dyaw ?? ((o.yaw ?? y0) - y0), k = o.dk ?? ((o.d ?? d0) / d0), kh = o.hk ?? ((o.dy ?? dy0) / dy0); y0 += dyw; y1 += dyw; d0 *= k; d1 *= k; dy0 *= kh; dy1 *= kh; fov = fov1 = o.fov ?? fov; }
  camMove(t, a, b, pos(al, y0, d0, dy0), pos(al, y1, d1, dy1), al, al, fov, fov1); };
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
// [088] a distância da câmera que deixa TODOS os pontos (pessoas: ±0,5 m, do pé a 1,8 m) dentro de |x| ≤ m na tela (regras 6/52): calculada uma vez por plano
const _fitCache = {};
function fitD(key, al, yaw, dy, fov, pts, m = 0.9) { if (_fitCache[key]) return _fitCache[key]; let d = 2.0;
  for (; d < 40; d += 0.05) { camAt(pos(al, yaw, d, dy), al, fov, false); const Rr = camR(); let ok = true;
    for (const [x, z] of pts) for (const y of [0.15, 1.8]) for (const sg of [-0.5, 0.5]) { const q = proj(x + Rr.x * sg, y, z + Rr.z * sg); if (q[2] >= 1 || Math.abs(q[0]) > m) ok = false; }
    if (ok) break; }
  return (_fitCache[key] = d); }
// ——— poses (todas de 087/091/095, aprovadas): palma PARA CIMA para quem ouve (regras 58/75), mão no peito DEITADA (regras 4/82/183) ———
const PEITO_A = { ...SOLTO_O, ...ikBaixo(-1, 285, 470) };           // a mão esquerda no peito, alta e deitada (de 090/095)
const peitoA = k => gesto(PEITO_A, k);
// gesto com o cotovelo SEMPRE BAIXO: o alvo de cada mão anda em linha reta de A até B e o braço é resolvido pelo ikBaixo a cada quadro (nada de braço em T,
//   nada de mão no quadril com o cotovelo aberto no caminho: regras 4/82/176); concha/palmas de B a partir da metade
const gb = (A, B, k) => { k = clamp(k); const o = { ..._angPad(A) }, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { const n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR']; o[n[0]] = pb[n[0]]; o[n[1]] = pb[n[1]]; continue; }
    // a mão que sai BAIXA (no colo, solta) primeiro SOBE na vertical até a altura do peito (v 570) e só então vai para o lado (a faixa do quadril passa rente ao corpo)
    const vm = Math.min(570, Math.max(a[1], b[1])), M = a[1] > 585 ? [a[0], vm] : b[1] > 585 ? [b[0], vm] : null;
    let u, v; if (!M) { u = lerp(a[0], b[0], k); v = lerp(a[1], b[1], k); }
    else if (a[1] > 585) { const q1 = clamp(k / 0.4), q2 = clamp((k - 0.4) / 0.6); [u, v] = k < 0.4 ? [a[0], lerp(a[1], M[1], q1)] : [lerp(M[0], b[0], q2), lerp(M[1], b[1], q2)]; }
    else { const q1 = clamp(k / 0.6), q2 = clamp((k - 0.6) / 0.4); [u, v] = k < 0.6 ? [lerp(a[0], M[0], q1), lerp(a[1], M[1], q1)] : [b[0], lerp(M[1], b[1], q2)]; }
    Object.assign(o, ikBaixo(sd, u, v)); }
  for (const f of ['concha', 'palmas', 'dedo']) { const F = (B[f] && k > 0.05) ? B[f] : (A[f] && k < 0.95) ? A[f] : null; if (F) o[f] = F; else delete o[f]; } return o; };   // (a palma abre logo no começo e só fecha no fim)
const COLO_J = { ...SOLTO_O, ...ikBaixo(-1, 250, 662), ...ikBaixo(1, 350, 662) };   // Jesus SENTADO NO CHÃO e quieto: as duas mãos pousadas à frente, sobre a roda da túnica (v 662: abaixo da faixa 'ergue' de 640), os cotovelos perto do corpo (≤ 45 px para fora do ombro) (longe das cabeças de quem está aos pés dele: regras 121/185;
// [096 revisão] gesto de Jesus SENTADO NO CHÃO (como o gesto() aprovado de 077/081): 1º o COTOVELO FICA PARADO onde está no colo (≤ 45 px para fora do ombro)
//   e só o antebraço gira para cima até a mão chegar a v 548 (acima da faixa do quadril); 2º a mão vai em linha reta, nessa altura, até o alvo. O ramo do cotovelo é o
//   mesmo do começo ao fim (não troca de lado: regra 48; nada de mão no quadril com o cotovelo aberto: regras 4/82; nunca cruza o peito)
const gJ = (A, B, k) => { k = clamp(k); const o = { ..._angPad(A) }, pa = _angPad(A), pb = _angPad(B), q1 = 0.5;
  for (const sd of [-1, 1]) { const ba = bracoPos(pa, sd), b = bracoPos(pb, sd).mao; if (Math.hypot(ba.mao[0] - b[0], ba.mao[1] - b[1]) < 1) continue;
    const E = ba.cot, r = ramoDe(pa, sd), f0 = Math.atan2(ba.mao[0] - E[0], ba.mao[1] - E[1]);
    const fA = (sd < 0 ? 1 : -1) * Math.acos(clamp((b[1] - E[1]) / 120, -1, 1));   // o antebraço apontando para dentro e para cima, a mão na altura do alvo
    const H1 = [E[0] + Math.sin(fA) * 120, E[1] + Math.cos(fA) * 120];
    let u, v; if (k < q1) { const f = lerp(f0, fA, sm(k / q1)); u = E[0] + Math.sin(f) * 120; v = E[1] + Math.cos(f) * 120; }
    else { const q = sm((k - q1) / (1 - q1)); u = lerp(H1[0], b[0], q); v = lerp(H1[1], b[1], q); }
    Object.assign(o, ikRamo(sd, u, v, r)); }
  for (const f of ['concha', 'palmas', 'dedo']) { const F = (B[f] && k > 0.5) ? B[f] : (A[f] && k <= 0.5) ? A[f] : null; if (F) o[f] = F; else delete o[f]; }
  return o; };
const jgL = k => gJ(COLO_J, TU_JB, k);   /* [096 revisão] sai das mãos nos joelhos (Jesus sentado no chão) */        // Jesus, mão ESQUERDA (para Maria): o gesto() aprovado de 077/081, por dentro (regras 4/48/82)
// a mão no ponto do mundo com o cotovelo para FORA e abaixo do ombro (a panela pelas alças, à frente do peito: sem antebraços em X, sem mão no quadril)
const maoNoR = (k, sd, Wp, s) => { const [u, v] = uvVis(k, Wp); return ikRamo(sd, u, v, s); };   // (o ramo do cotovelo FIXO durante o movimento: regra 48)
const maoNoF = (k, sd, Wp) => { const [u, v] = uvVis(k, Wp); return ikFora(sd, u, v); };
//   a 76 px do braço solto, de onde saem os gestos: o corte entre os dois não salta, regra 81)
const TU_J = { ...SOLTO_O, ...ikBaixo(1, 450, 575), concha: 'd' };   /* (só PARADO, no plano 18 inteiro: nenhuma transição do colo até aqui, o cotovelo trocaria de lado) */   // Jesus: a mão direita estendida para a DIREITA da tela, palma para cima
const TU_JB = { ...SOLTO_O, ...ikBaixo(-1, 236, 548), concha: 'e' };  // Jesus: a mão ESQUERDA, palma para cima, curta e baixa, para Maria (sentada aos pés dele, à ESQUERDA da tela)
const TU_ME = { ...SOLTO_O, ...ikBaixo(-1, 125, 555), concha: 'e' };   // (Jesus fica à ESQUERDA dela na tela)
const TU_ME3 = { ...SOLTO_O, ...ikBaixo(-1, 130, 555), concha: 'e' };  // … menos estendida (03: a mão dela longe da mão de Jesus, regra 121)  // Marta: a mão esquerda estendida para a ESQUERDA da tela, palma para cima
const TU_MEB = { ...SOLTO_O, ...ikBaixo(-1, 140, 560), concha: 'e' }; // Marta: a palma para cima, baixa (para Maria, sentada)
const TU_MEA = { ...SOLTO_O, ...ikBaixo(-1, 140, 520), concha: 'e' }; // … e erguida ("levantar": a palma sobe, abaixo do ombro: TRETA)
const BOAS = { ...ikBaixo(-1, 105, 548), ...ikBaixo(1, 495, 548), concha: true };   // boas-vindas: os dois braços abertos, palmas para cima (ABRE_A de 087)
// ——— [096] a PANELA de barro (adereço desenhado, 0,54 m): corpo bojudo, a borda, as duas alças e a tampa com o pegador; sem fumaça nenhuma. Carregada pelas ALÇAS (PANELA_PEGA)
//     com os braços quase retos, à frente do corpo (pesada), os cotovelos baixos e para dentro (regras 4/77/133: nada de mão na cintura, nada de antebraços em X) ———
const PXN = 0.0019;   // 0,48 m: ≥ 10% da altura também no plano aberto da travessia (regra 8)
function desenhaPanela(g) {
  const corpo = () => { g.beginPath(); g.moveTo(58, 120); g.bezierCurveTo(20, 170, 30, 262, 150, 282); g.bezierCurveTo(270, 262, 280, 170, 242, 120); g.closePath(); };
  // as alças (atrás do corpo): argolas grossas dos lados, na altura do ombro da panela
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(150 + s * 118, 150, 30, 24, 0, 0, 7); g.lineWidth = 26; g.strokeStyle = INK; g.stroke(); g.lineWidth = 14; g.strokeStyle = '#9a5428'; g.stroke(); }
  corpo(); g.fillStyle = '#c0703a'; g.fill(); g.save(); corpo(); g.clip();
  g.fillStyle = 'rgba(255,220,170,.28)'; g.beginPath(); g.ellipse(110, 170, 34, 70, -0.25, 0, 7); g.fill();
  g.fillStyle = 'rgba(90,40,10,.22)'; g.beginPath(); g.ellipse(220, 210, 40, 80, 0.2, 0, 7); g.fill();
  g.strokeStyle = '#8a4420'; g.lineWidth = 7; g.beginPath(); g.moveTo(40, 168); g.quadraticCurveTo(150, 186, 260, 168); g.stroke();   // a faixa pintada
  g.restore(); corpo(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  _ell(g, 150, 118, 98, 20, '#a85a2c');              // a borda (boca)
  _ell(g, 150, 104, 84, 26, '#b8683a');              // a tampa
  _ell(g, 150, 76, 18, 14, '#7a3a1a');               // o pegador da tampa
}
const PANELA = mkAdereco(300, 300, desenhaPanela, PXN);
const PANELA_PEGA = [[34, 150], [266, 150]], PANELA_BASE = [150, 284], PANELA_TOPO = [150, 60], COR_PANELA = '#c0703a';
// ——— [096] a PILHA DE PRATOS (adereço desenhado, 0,48 m × 0,35 m): sete pratos de barro claro com a borda azul, e duas tigelas por cima ———
const PXR = 0.0016; 
function desenhaPratos(g) {
  for (let i = 0; i < 7; i++) { const y = 196 - i * 17; _ell(g, 150, y, 132, 24, i % 2 ? '#efe2c4' : '#f6ecd4', 6); g.beginPath(); g.ellipse(150, y, 112, 17, 0, 0.15, Math.PI - 0.15); g.lineWidth = 5; g.strokeStyle = '#3a6ab0'; g.stroke(); }
  for (let i = 0; i < 2; i++) { const y = 74 - i * 30; g.beginPath(); g.moveTo(84, y); g.quadraticCurveTo(150, y + 62, 216, y); g.closePath(); g.fillStyle = i ? '#d8a050' : '#c88a3a'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
    _ell(g, 150, y, 66, 12, i ? '#f0c070' : '#e2b060', 5); }
}
const PRATOS = mkAdereco(300, 230, desenhaPratos, PXR);
const PRATOS_PEGA = [[24, 170], [276, 170]], PRATOS_TAMPA = [150, 40], PRATOS_BASE = [150, 222], PRATOS_TOPO = [150, 18], COR_PRATOS = '#f6ecd4';
// a altura NA TELA do desenho (do topo à base do que está pintado, não do retângulo do cartão): AUDIT do objeto ≥ 10% (regra 8)
const altDesenho = (A, topo, base) => () => { if (!A.m.visible) return 0; const a = ptAdereco(A, ...topo), b = ptAdereco(A, ...base); return Math.abs(proj(a.x, a.y, a.z)[1] - proj(b.x, b.y, b.z)[1]) / 2; };
// o adereço com o ponto da BASE pousado no ponto P do mundo (o desenho fica virado para a câmera)
const pousaEm = (A, base, P, luzc) => ancora(A, base[0], base[1], P, luzc);
// os pontos de apoio na mesa (a panela à ESQUERDA da frente de Marta, os pratos à direita: cada mão do seu lado do meio, regras 77/85)
const MESA_Y = MESA_T.h, BANQ_Y = BANQ.h;
const PANELA_MESA = V3(BANQ.x, BANQ_Y + 0.004, BANQ.z);   // (a panela vai para o BANQUINHO baixo)
const PRATOS_MESA0 = V3(MESA_T.x - MESA_T.w / 2 + 0.55, MESA_Y + 0.004, MESA_T.z + 0.15), PRATOS_MESA1 = V3(MESA_T.x - MESA_T.w / 2 + 0.40, MESA_Y + 0.004, MESA_T.z + 0.15);
// o objeto no PEITO de k (as duas mãos nas pegas): devolve os braços; C = onde a base do desenho fica
function noPeito(k, A, pegas, base, luzc, v = 686, d = 0.08) { const P = frente(poseCartao(k, 300, v), d); ancora(A, (pegas[0][0] + pegas[1][0]) / 2, (pegas[0][1] + pegas[1][1]) / 2, P, luzc);   // as mãos debaixo dos lados do bojo, na altura v (à frente do peito: regra 133)
  const a = ptAdereco(A, ...pegas[0]), b = ptAdereco(A, ...pegas[1]); return { arms: { ...SOLTO_O, ...maoNoF(k, -1, a), ...maoNoF(k, 1, b) }, pegas: [a, b] }; }   // [v97 rev] a panela BAIXA, braços quase retos, cotovelos colados e um pouco para FORA (nada de gravata-borboleta)
let _salaLL = null, _apoio = [], _assento = {}, _chao = [], _jesusCalmo = false, _treta = [], _grupoPal = null;
// palavras de GRUPO (regras 113/173): no intervalo da palavra o plano precisa de _grupo declarado
const GRUPO_PAL = [[2.32, 2.72, 'galera'], [63.56, 63.84, 'a gente']];
// a estrada (01): Jesus anda pela estrada da esquerda para a direita (0,52 m/s, câmera fixa: atravessa 42% da largura); os dois discípulos vêm logo atrás e um pouco mais
//   para o fundo (os rostos não se cobrem; ninguém sai do quadro). Escolhido por busca: Jesus ≥ 28% da altura em todo o plano.
let W01 = { ang: 0, v: 0.6, off: { jesus: [0, 0], d1: [-0.25, -0.95], d2: [-0.25, 0.95] } };   // vêm na direção da câmera, em leque: as três cabeças com vão (regra 195)
const posFila = (W, P0, t0, dur) => (k, tt) => { const u = V3(Math.sin(W.ang), 0, Math.cos(W.ang)), n = V3(u.z, 0, -u.x), P = P0.clone().addScaledVector(u, W.v * clamp(tt - t0, 0, dur) + W.off[k][0]).addScaledVector(n, W.off[k][1]); return [P.x, P.z, 0]; };
const pos01 = (k, tt) => { const u = V3(Math.sin(W01.ang), 0, Math.cos(W01.ang)), n = V3(u.z, 0, -u.x), P = V3(GX - 1.45, 0, 0.35).addScaledVector(u, W01.v * clamp(tt, 0, 2.85) + W01.off[k][0]).addScaledVector(n, W01.off[k][1]); return [P.x, P.z, 0]; };
let CAM01 = [0, 8, 0.6, 36, -1.45, 2.06];   // a câmera da estrada (yaw, distância, altura, fov, alvo x − GX, alvo z)
// enquadramentos escolhidos por busca (busca.sh: zero erros da AUDIT nos quadros de amostra, altura mínima e |x| ≤ 0,97)
Object.assign(CAMOV, {   // [096 revisão] enquadramentos escolhidos por busca (busca3/near: zero ERRO da AUDIT nas amostras, câmera ≥ 35° onde há gente no chão)
  '08': { yaw: 0, ang: 22, D: 4.2, fov: 48, dx: 0, dz: 0 },
  '09': { yaw: 10, ang: 22, D: 3.7, fov: 40, dx: 0, dz: 0 },
  '10': { yaw: 20, ang: 22, D: 2.3, fov: 44, dx: 0, dz: 0 },
  '11': { yaw: 0, ang: 22, D: 2.9, fov: 40, dx: 0, dz: 0 },
  '02': { yaw: -20, ang: 4, D: 8, fov: 36, dx: -0.3, dz: 0 },
  '03': { yaw: 40, ang: 36, D: 4.9, fov: 40, dx: 0.3, dz: 0 },
  '04': { yaw: 30, ang: 42, D: 5.2, fov: 40, dx: 0, dz: 0 },
  '05': { yaw: 20, ang: 36, D: 4.6, fov: 40, dx: -0.18, dz: 0 },
  '06': { yaw: -25, ang: 42, D: 3.5, fov: 40, dx: 0, dz: 0 },
  '07': { yaw: 10, ang: 36, D: 2.9, fov: 40, dx: 0, dz: 0 },
  '12': { yaw: 0, ang: 36, D: 3.5, fov: 40, dx: 0.6, dz: 0 },
  '13': { yaw: 42, ang: 48, D: 3.8, fov: 40, dx: -0.1, dz: 0 },
  '14': { yaw: -10, ang: 36, D: 2.9, fov: 40, dx: 0, dz: 0 },
  '15': { yaw: -25, ang: 42, D: 4.0, fov: 40, dx: 0, dz: 0 },
  '16': { yaw: 0, ang: 36, D: 2.7, fov: 40, dx: 0, dz: 0 },
  '17': { yaw: -10, ang: 36, D: 2.9, fov: 40, dx: 0, dz: 0 },
  '18': { yaw: 0, ang: 36, D: 2.7, fov: 40, dx: -0.1, dz: 0 },
  '20': { yaw: -25, ang: 48, D: 3.5, fov: 40, dx: -0.6, dz: 0 },
  '21': { yaw: 10, ang: 36, D: 2.9, fov: 40, dx: 0, dz: 0 },
  '22': { yaw: 0, ang: 36, D: 2.7, fov: 40, dx: 0, dz: 0 },
  '23': { yaw: -10, ang: 36, D: 2.9, fov: 40, dx: 0, dz: 0 },
  '24': { yaw: -25, ang: 36, D: 3.5, fov: 48, dx: -0.3, dz: 0 },
  '25': { yaw: -10, ang: 36, D: 2.9, fov: 40, dx: 0, dz: 0 },
  '26': { yaw: 10, ang: 40, D: 5, fov: 40, dx: 0.45, dz: 0 },
  '29': { yaw: -25, ang: 48, D: 3.5, fov: 40, dx: -0.6, dz: 0 },
  '30': { yaw: -10, ang: 36, D: 2.9, fov: 40, dx: 0, dz: 0 },
});
// a rua (27): dois vizinhos apressados com cestos, lado a lado, 0,9 m um do outro (as mãos longe uma da outra: regra 121)
let W27 = { ang: Math.PI / 2, v: 0.52, off: { a1: [0, 0], a2: [-0.9, 0.3] } };
const pos27 = posFila(W27, V3(AX - 3.2, 0, 0.6), 61.86, 3.04);
let CAM19 = [-50, 2.7, 2.6, 40];   // (19: yaw, distância, altura, fov)
let CAM27 = [0, 9.9, 0.7, 36, -2.93, 0.45];   // (escolhida por busca: os dois inteiros, ≥ 26% da altura, atravessam 41% da largura)
// o caminho de Marta (12): de trás da mesa, pela ponta esquerda dela (o corredor entre o estrado e a mesa), até a frente do estrado (MC); de lá ela chega a MT no plano 13
const MC = [KX + 0.3, -0.15];
function caminho12(tt) { const k = clamp((tt - 27.35) / 1.65), pts = [[MK[0], MK[1]], [KX + 1.2, MK[1]], MC], seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), tot = seg.reduce((a, b) => a + b);
  let s = k * tot; for (let i = 0; i < seg.length; i++) { if (s <= seg[i] || i === seg.length - 1) { const q = clamp(s / seg[i]); return [lerp(pts[i][0], pts[i + 1][0], q), lerp(pts[i][1], pts[i + 1][1], q)]; } s -= seg[i]; } }

let _jcAnt = null, _visAnt = null;
const _salaCache = {};
function salaVis(LL, p, posFn) { const key = _cena; if (_salaCache[key] && TESTE !== 'fatia') return _salaCache[key]; const ok = new Set(Object.keys(LL)), spec = _camSpec;
  if (spec) { for (let i = 0; i <= 6; i++) { const tt = i < 6 ? spec.a + (spec.b - spec.a) * i / 6 : spec.b - 1e-3; spec.f(tt); const Rr = camR();
      for (const k of Object.keys(LL)) { if (_foco.includes(k)) continue; const q = (posFn && posFn(k, tt)) || LL[k], y0 = q[2] || 0, sd = (p[k] || {}).chao ? 0.66 : (+((p[k] || {}).sentado) || 0) > 0.5 ? 0.3 : 0; let den = 0, fora = 0;
        for (const y of [y0 + 0.6 - sd, y0 + 1.34 - sd]) for (const sg of [-0.46, 0.46]) {   /* os mesmos pontos da AUDIT de FATIA (u 80/520, v 330/700), com a descida de quem senta */ const P = proj(q[0] + Rr.x * sg, y, q[1] + Rr.z * sg); if (P[2] < 1 && Math.abs(P[0]) <= 1 && Math.abs(P[1]) <= 1) den++; else fora++; }
        if (den && fora) ok.delete(k); } }
    spec.f(_t); }
  return (_salaCache[key] = ok); }

function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t; _salaLL = null;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); c.m.material.opacity = 1; }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0;
  ORBES.forEach(m => m.visible = false); _oi = 0; ORB_LEAD.visible = false;
  GOTAS.forEach(m => m.visible = false); _go = 0; _gotasReg = [];
  LUA.visible = false; MOLDURA.visible = false; CANGA.visible = false;
  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA, PAOZ, PANELA, PRATOS]) A.m.visible = false; MIGALHAS.forEach(m => m.visible = false);
  ESTRELAS.forEach(m => m.visible = false);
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
  _maoPeito = null; _apoio = []; _assento = {}; _chao = []; _jesusCalmo = false; _treta = [];
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); };
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p }, L, y);
  const fC = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');
  const fA = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');
  const fF = (a, b) => fala(t, a, b, 'falaFirme', 'firme');
  // o elenco de um lugar pelo grupo(): quem ficaria fatiado em QUALQUER quadro do plano sai do plano INTEIRO (regras 6/26/52/165); LL[k] = [x, z, y]
  const elenco = (LL, p = {}, base = {}, posFn = null) => grupo(LL, { luz: L, base: { e: 'serenoN', look: 0, ...base }, p, posFn });
  // a sala: Jesus no banco (sentado, no estrado), Maria e Marta onde estiverem; o assento de quem senta entra na AUDIT (regras 89/92) e o chão pede câmera ≥ 35° (regras 1/57)
  const sala = (LL, p = {}, posFn = null) => {
    // quem está no _foco é desenhado sempre (a AUDIT acusa se ficar cortado); quem NÃO está no _foco e ficaria FATIADO pela borda em algum quadro do plano sai do plano
    //   INTEIRO (regra 6: "uma fatia na borda é pior que tirar a pessoa do quadro"; regras 26/165: decidido por plano, com 7 amostras da câmera, e com a altura REAL de quem senta)
    const vis = salaVis(LL, p, posFn);
    _salaLL = {}; for (const k of Object.keys(LL)) _salaLL[k] = (posFn && posFn(k, t)) || LL[k];
    for (const k of Object.keys(LL)) { if (!vis.has(k)) continue; const q = (posFn && posFn(k, t)) || LL[k], pk = p[k] || {}; P_(k, q[0], q[1], { ...(k === 'jesus' && pk.chao && !('armR' in pk) && !('armL' in pk) ? COLO_J : {}), ...pk }, q[2] || 0);
      const po = _pose[k]; if (po.sd > 0.5) _assento[k] = { m: ASSENTOS.banco };   /* (só Jesus senta: no banco, atrás da mesinha; as irmãs AJOELHAM) */ if (po.aj > 0.5 || po.ch) _chao.push(k); } };
  const SJ = [JP[0], JP[1], JY];

  if (t < 2.85) {
    // ——— 01 · "tipo assim, Jesus tava viajando com a galera": a ESTRADA; Jesus anda à frente e dois discípulos vêm logo atrás (seguir = ir atrás: lição 029),
    //      da esquerda para a direita, câmera FIXA; Jesus atravessa 42% da largura (regra 10) ———
    _cena = '01 estrada'; _foco = ['jesus']; _alt = 0.25;
    amb('estrada');
    const pf = pos01;
    const al = [GX + CAM01[4], 1.0, CAM01[5]];
    camAt(pos(al, CAM01[0], CAM01[1], CAM01[2]), al, CAM01[3]);
    _grupo = { nome: 'galera', ks: ['jesus', 'd1', 'd2'], n: 3, cabecas: true };
    elenco({ jesus: [0, 0], d1: [0, 0], d2: [0, 0] }, { jesus: { e: 'alegre', look: 0.35, ...passo(t, 4.3) }, d1: { look: 0.35, ...passo(t, 4.3, 1.3) }, d2: { look: 0.35, ...passo(t, 4.3, 2.2) } }, { e: 'alegre' }, pf);
  } else if (t < 6.54) {
    // ——— 02 · "e, do nada, para numa aldeia e Marta abre a casa,": a ALDEIA, a porta de Marta; Jesus chega andando e PARA em "para" (4,08); Marta sai pela porta e,
    //      em "abre" (5,76), abre os dois braços, palmas para cima (boas-vindas), sorrindo ———
    _cena = '02 porta'; _foco = ['jesus', 'marta']; _alt = 0.25;
    amb('aldeia');
    const kj = clamp((t - 2.85) / 1.3), anda = kj < 1;
    // (os discípulos param atrás dele, fora do quadro à esquerda: o plano é de Jesus chegando e de Marta saindo pela porta)
    const pf = (k, tt) => { const kk = clamp((tt - 2.85) / 1.3); return k === 'marta' ? [lerp(PORTA_M.x, PORTA_M.x - 0.2, ease(tt, 4.9, 5.6)), lerp(-2.08, -1.55, ease(tt, 4.9, 5.6)), 0] : [AX - 1.18 + 0.68 * kk, -1.05, 0]; };
    const al = [AX + 0.12, 1.0, -1.35];
    casaCam(t, 2.85, 6.54, al, 0, 0, 9.0, 9.0, 0.75, 0.75, 38);   // (câmera fixa)
    const km = ease(t, 4.9, 5.6), anda2 = km > 0.02 && km < 0.98;
    sala({ jesus: [0, 0], marta: [0, 0] }, {
      jesus: { e: 'alegre', look: anda ? 0.2 : 0.45, ...(anda ? passo(t, 4.3) : reta(SOLTO_O, { ...SOLTO_O, ...ikBaixo(-1, 250, 685), ...ikBaixo(1, 350, 685) }, ease(t, 4.6, 5.1))) },   /* (parado, junta as mãos baixas à frente: a 23 px da pose do colo no plano 03, regra 81) */
      marta: { e: 'alegre', look: -0.5, ...(anda2 ? passo(t, 5.0) : {}), ...gb(SOLTO_O, TU_ME3, ease(t, 5.55, 5.95) * (1 - ease(t, 6.05, 6.45))) } }, pf);
  } else if (t < 9.22) {
    // ——— 03 · "toda no modo 'vou receber direito'.": dentro da casa (de dia); Jesus SE SENTA no banco do estrado (7,0–7,6) e Marta, sorrindo, mostra o lugar com a palma
    //      para cima em "receber" (7,76); a mão dela volta antes do corte (regra 81). Câmera alta (regra 1: y − alvo ≥ 1,2) ———
    _cena = '03 recebe'; _aberto = true; _foco = ['marta']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [KX - 0.45, 0.95, -0.05];
    casaCam(t, 6.54, 9.22, al, 10, 8, 5.4, 5.2, 2.3, 2.25, 42);
    const ks = ease(t, 6.95, 7.6), km = ease(t, 7.45, 7.95) * (1 - ease(t, 8.55, 9.05));
    sala({ jesus: SJ, marta: [KX + 0.6, 0.45, 0] }, { jesus: { e: 'alegre', look: 0.35, chao: true }, marta: { e: 'alegre', look: -0.55, ...gb(SOLTO_O, TU_ME3, km) } });
  } else if (t < 10.76) {
    // ——— 04 · "Maria, que é irmã,": as duas IRMÃS lado a lado, em pé (Maria de azul, Marta de terracota); Maria sorri para a câmera, Marta olha para ela ———
    _cena = '04 irma'; _aberto = true; _foco = ['maria', 'marta']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [(MP4[0] + MT4[0]) / 2, 1.25, (MP4[1] + MT4[1]) / 2];
    casaCam(t, 9.22, 10.76, al, 32, 30, 4.7, 4.55, 0.55, 0.55, 38);
    sala({ jesus: SJ, maria: [...MP4, 0], marta: [...MT4, 0] }, { jesus: { chao: true }, maria: { e: 'alegre', look: 0.1 }, marta: { e: 'alegre', look: -0.5 } });
  } else if (t < 13.82) {
    // ——— 05 · "simplesmente senta no chão aos pés dele e fica ali,": de cima (≥ 35°: regras 1/57), Maria vai até a beira do estrado e SE SENTA nela
    //      (11,7–12,3: a beira do estrado à vista dos dois lados, regra 92); Jesus, no banco, sorri para ela ———
    _cena = '05 senta'; _aberto = true; _foco = ['maria', 'jesus']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [(JP[0] + MP4[0]) / 2, 0.6, -0.2];
    casaCam(t, 10.76, 13.82, al, -8, -10, 4.9, 4.7, 3.6, 3.5, 44);
    const kw = clamp((t - 10.85) / 0.95), anda = kw > 0 && kw < 1, ks = ease(t, 11.8, 12.35);
    const M0 = [lerp(MP4[0], MP[0], 0.45), lerp(MP4[1], MP[1], 0.45)];   // (o plano começa com ela já a caminho: o resto do trajeto de 04)
    const pm = (k, tt) => { if (k !== 'maria') return null; const q = clamp((tt - 10.85) / 0.95); return [lerp(M0[0], MP[0], q), lerp(M0[1], MP[1], q), 0]; };
    sala({ jesus: SJ, maria: [MP[0], MP[1], 0] }, { jesus: { chao: true, e: 'alegre', look: 0.4 }, maria: { e: 'alegre', look: -0.45, ajoelhado: ks, solas: true, ...(anda ? passo(t, 6.0) : {}) } }, pm);
  } else if (t < 15.72) {
    // ——— 06 · "quieta, ouvindo cada coisa": do lado esquerdo e de cima, Maria grande na frente, ERGUE o rosto para Jesus; ele fala com a palma para cima, para ela ———
    _cena = '06 ouvindo'; _aberto = true; _foco = ['maria', 'jesus']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [(JP[0] + MP[0]) / 2, 0.75, (JP[1] + MP[1]) / 2];
    casaCam(t, 13.82, 15.72, al, -30, -28, 4.1, 3.95, 2.9, 2.8, 40);
    sala({ jesus: SJ, maria: [...MP, 0] }, { jesus: { chao: true, e: fC(14.4, 15.6), look: 0.45, ...jgL(ease(t, 13.95, 14.5)) }, maria: { ajoelhado: 1, solas: true, e: 'serenoN', look: -0.55, ergue: 0.35 } });
    _falam.push('jesus'); _jesusCalmo = true;
  } else if (t < 18.76) {
    // ——— 07 · "como se fosse a coisa mais importante do mundo.": Maria de perto (de cima), maravilhada; em "importante" (17,24) a mão vai ao PEITO, deitada ———
    _cena = '07 importante'; _aberto = true; _foco = ['maria']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [MP[0], 0.72, MP[1]];
    casaCam(t, 15.72, 18.76, al, -40, -38, 2.55, 2.45, 1.85, 1.8, 38);
    _maoPeito = { k: 'maria', desde: 17.45 };
    sala({ jesus: SJ, maria: [...MP, 0] }, { jesus: { chao: true, e: 'calmo', look: 0.45 }, maria: { ajoelhado: 1, solas: true, e: 'alegre', look: -0.45, ergue: 0.3, ...peitoA(ease(t, 17.0, 17.45)) } });
  } else if (t < 21.17) {
    // ——— 08 · "enquanto isso, Marta tá girando pela casa,": Marta ATRAVESSA a sala com a PANELA à frente do peito, da esquerda para a direita, até ficar atrás da mesa (câmera fixa) ———
    _cena = '08 girando'; _foco = ['marta']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const kx = clamp((t - 18.95) / 2.0), xm = lerp(MK[0] - 1.05, MK[0], kx), anda = kx > 0 && kx < 1;
    const al = [MK[0] - 0.52, 1.0, MK[1] + 0.3];
    casaCam(t, 18.76, 21.17, al, 0, 0, 3.9, 3.9, 1.35, 1.35, 40);   // (câmera FIXA: regra 10)
    poe('marta', xm, MK[1]); const N = noPeito('marta', PANELA, PANELA_PEGA, PANELA_BASE, L);
    P_('marta', xm, MK[1], { e: t < 19.6 ? 'serenoN' : 'abatido', look: 0.35, ...(anda ? passo(t, 6.2) : {}), ...N.arms });
    segura('panela', 'marta', -1, N.pegas[0], COR_PANELA); segura('panela', 'marta', 1, N.pegas[1], COR_PANELA);
    _obj = ['panela', altDesenho(PANELA, PANELA_TOPO, PANELA_BASE)]; _objMin = 0.10;
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA0, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
  } else if (t < 23.48) {
    // ——— 09 · "fazendo mil coisas, panela pra lá,": Marta POUSA a panela na mesa (22,45–22,95, pelas duas mãos nas alças: regra 16); os pratos esperam à direita ———
    _cena = '09 panela'; _foco = ['marta']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [MK[0] + 0.1, 1.05, MK[1] + 0.35];
    casaCam(t, 21.17, 23.48, al, 12, 10, 2.9, 2.8, 1.25, 1.2, 38);
    poe('marta', ...MK);
    const kp = ease(t, 22.4, 22.95), solta = ease(t, 23.0, 23.4);
    noPeito('marta', PANELA, PANELA_PEGA, PANELA_BASE, L); const C0 = ptAdereco(PANELA, ...PANELA_BASE), Cp = C0.clone().lerp(PANELA_MESA, kp);   // (a base sai de onde estava no plano 08)
    pousaEm(PANELA, PANELA_BASE, Cp, L);
    const a = ptAdereco(PANELA, ...PANELA_PEGA[0]), b = ptAdereco(PANELA, ...PANELA_PEGA[1]), H0 = noPeito('marta', PANELA, PANELA_PEGA, PANELA_BASE, L).arms, H = { ...SOLTO_O, ...maoNoR('marta', -1, a, ramoDe(_angPad(H0), -1)), ...maoNoR('marta', 1, b, ramoDe(_angPad(H0), 1)) };
    pousaEm(PANELA, PANELA_BASE, Cp, L);   // (o noPeito acima só mede o ramo; a panela volta para onde está agora)
    const arms = H;   // (depois de pousar, as mãos ficam nas alças até o corte: no plano 10 elas já estão soltas, a < 80 px daqui: regra 81)
    P_('marta', ...MK, { e: 'abatido', look: -0.1, queixo: 0.15, ...arms });
    segura('panela', 'marta', -1, a, COR_PANELA); segura('panela', 'marta', 1, b, COR_PANELA); if (kp >= 1) _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    _obj = ['panela', altDesenho(PANELA, PANELA_TOPO, PANELA_BASE)]; _objMin = 0.10;
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA0, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
  } else if (t < 24.82) {
    // ——— 10 · "arrumação pra cá,": mais perto, a mão DIREITA de Marta pousa em cima da pilha de PRATOS e a puxa para perto dela (23,8–24,3) ———
    _cena = '10 pratos'; _foco = ['marta']; _alt = 0.45; _fora = false;
    amb('casaDia');
    const al = [MK[0] + 0.2, 1.0, MK[1] + 0.45];
    casaCam(t, 23.48, 24.82, al, -14, -15, 2.35, 2.3, 1.1, 1.1, 38);
    poe('marta', ...MK);
    pousaEm(PANELA, PANELA_BASE, PANELA_MESA, L); _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    const kv = ease(t, 23.55, 23.75), kd = ease(t, 23.8, 24.3), kr = ease(t, 24.35, 24.75);
    const Pp = PRATOS_MESA0.clone().lerp(PRATOS_MESA1, kd); pousaEm(PRATOS, PRATOS_BASE, Pp, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
    const g = ptAdereco(PRATOS, ...PRATOS_PEGA[0]), Hd = { ...SOLTO_O, ...maoNoB("marta", 1, g) };   /* (a pilha agora 0,25 m mais à direita: o braço vai para o LADO, sem cruzar o peito) */   // a mão direita POUSADA em cima da pilha (do lado direito do meio) puxa os pratos para perto
    const arms = kr > 0 ? reta(Hd, SOLTO_O, kr) : reta(SOLTO_O, Hd, kv);
    P_('marta', ...MK, { e: 'abatido', look: 0.35, ...arms });
    if (kv >= 1 && kr <= 0) segura('pratos', 'marta', 1, g, COR_PRATOS);
    _obj = ['pratos', altDesenho(PRATOS, PRATOS_TOPO, PRATOS_BASE)]; _objMin = 0.10;
  } else if (t < 27.24) {
    // ——— 11 · "e vai juntando um cansaço com uma irritação": Marta de perto, CANSADA em "cansaço" (25,56: o queixo desce); em "irritação" (26,64) as sobrancelhas
    //      ficam firmes e ela olha de lado, para a irmã (nunca raiva: regra TRETA) ———
    _cena = '11 cansaco'; _foco = ['marta']; _alt = 0.45; _fora = false;
    amb('casaDia');
    const al = [MK[0], 1.35, MK[1]];
    casaCam(t, 24.82, 27.24, al, 4, 2, 2.4, 2.25, 0.35, 0.35, 36);
    pousaEm(PANELA, PANELA_BASE, PANELA_MESA, L); _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA1, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
    P_('marta', ...MK, { e: t < 26.45 ? 'abatido' : 'firme', look: lerp(0, -0.6, ease(t, 26.5, 26.9)), queixo: 0.3 * ease(t, 25.3, 25.8) * (1 - ease(t, 26.4, 26.8)) });
    _serio = true;
  } else if (t < 29.08) {
    // ——— 12 · "que dá pra sentir no ar.": de cima, a sala: atrás da mesa, Marta olha FIRME para o lado de Jesus e Maria, que conversam tranquilos (no corte seguinte ela já
    //      deu a volta na mesa e chega) ———
    _cena = '12 noAr'; _aberto = true; _foco = ['marta']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [(MK[0] + MC[0]) / 2, 0.9, -0.7];
    casaCam(t, 27.24, 29.08, al, 0, 0, 4.6, 4.5, 3.0, 2.95, 44);
    pousaEm(PANELA, PANELA_BASE, PANELA_MESA, L); _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA1, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MK, 0] }, { jesus: { chao: true, e: fC(27.3, 28.9), look: 0.45, ...jgL(ease(t, 27.3, 27.7) * (1 - ease(t, 28.5, 28.95))) }, maria: { ajoelhado: 1, solas: true, look: -0.5, ergue: 0.35 }, marta: { e: 'firme', look: -0.7, cabeca: -6 } });
    _falam.push('jesus'); _serio = true; _jesusCalmo = true;
  } else if (t < 31.24) {
    // ——— 13 · "aí ela chega em Jesus e solta:": de cima, Marta termina a caminhada (29,15–29,6, em "chega") e PARA diante do estrado, à direita de Jesus; Jesus olha para ela ———
    _cena = '13 chega'; _aberto = true; _foco = ['marta', 'jesus']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [(MC[0] + JP[0]) / 2, 1.0, -0.6];
    casaCam(t, 29.08, 31.24, al, -4, -4, 5.0, 4.9, 3.9, 3.85, 46);
    pousaEm(PANELA, PANELA_BASE, PANELA_MESA, L); _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA1, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
    const caminho = tt => { const k = clamp((tt - 29.15) / 0.45); return [lerp(MC[0], MS[0], k), lerp(MC[1], MS[1], k)]; };   // o fim da caminhada (de MC, onde o plano 12 terminou, até MT)
    const anda = t > 29.15 && t < 29.6;
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, look: lerp(0.3, 0.6, ease(t, 29.6, 30.2)) }, maria: { ajoelhado: 1, solas: true, look: -0.5, ergue: 0.35 }, marta: { e: 'firme', look: -0.5, ...(anda ? passo(t, 7.0) : {}) } },
      (k, tt) => k === 'marta' ? [...caminho(tt), 0] : null);
    _serio = true;
  } else if (t < 34.36) {
    // ——— 14 · "'sério que você não tá vendo que eu tô sozinha com tudo?": Marta de perto (de cima); a palma para cima na direção de Jesus em "você" (31,76) e, em
    //      "eu tô sozinha" (32,61), a mão vai ao PEITO, deitada; sobrancelhas firmes, nunca dedo em riste nem raiva (regra TRETA) ———
    _cena = '14 serio'; _aberto = true; _foco = ['marta']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [MS[0], 1.25, MS[1]];
    casaCam(t, 31.24, 34.36, al, 14, 12, 2.5, 2.35, 1.35, 1.3, 38);
    const kt = ease(t, 31.45, 31.85) * (1 - ease(t, 32.05, 32.35)), kpe = ease(t, 32.35, 32.75) * (1 - ease(t, 33.95, 34.3));
    const arms = t < 32.35 ? gb(SOLTO_O, TU_ME, kt) : peitoA(kpe);
    if (t >= 32.75 && t < 33.95) _maoPeito = { k: 'marta', desde: 32.75 };
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, look: 0.6 }, maria: { ajoelhado: 1, solas: true, look: 0.5 }, marta: { e: fF(31.3, 34.0), look: -0.45, ...arms } });
    _falam.push('marta'); _serio = true; _treta.push('marta');
  } else if (t < 36.90) {
    // ——— 15 · "manda Maria levantar e me ajudar'.": de cima, MARIA ajoelhada aos pés de Jesus ouve o pedido da irmã (a voz de Marta vem de fora do quadro, à direita,
    //      onde ela está de pé; o lugar dela fica FORA do quadro: S9). Maria, perplexa, ergue o rosto para a irmã e, em "levantar" (35,12), olha para Jesus, que segue calmo.
    //      (Marta e Maria juntas com ≥ 25% cada não cabem no vertical sem pôr Marta na frente de Jesus: a palma de Marta é a do plano 14) ———
    _cena = '15 manda'; _aberto = true; _foco = ['maria']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [(JP[0] + MP[0]) / 2, 0.75, (JP[1] + MP[1]) / 2];
    casaCam(t, 34.36, 36.90, al, 6, 6, 4.0, 4.0, 3.1, 3.1, 44);   // (fixa: o trio inteiro no quadro do começo ao fim)
    const kpe = ease(t, 34.45, 34.85), kl = ease(t, 35.1, 35.6), kd = ease(t, 36.25, 36.8);
    const arms = kd > 0 ? gb(TU_MEA, SOLTO_O, kd) : kpe < 1 ? gb(SOLTO_O, TU_MEB, kpe) : gb(TU_MEB, TU_MEA, kl);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, look: 0.55 }, maria: { ajoelhado: 1, solas: true, e: 'perplexo', look: t < 35.15 ? 0.6 : lerp(0.6, 0.2, ease(t, 35.15, 35.6)), ergue: 0.3 }, marta: { e: fF(34.4, 36.88), look: -0.5, ...arms } });
    if (cards.marta.m.visible) _falam.push('marta'); _serio = true; _treta.push('marta');
  } else if (t < 39.88) {
    // ——— 16 · "e Jesus olha com um carinho firme e fala:": Jesus de perto (de cima); estava olhando para Maria e, em "olha" (37,44), vira a cabeça para MARTA;
    //      sereno, sem raiva; em "fala" (39,04) começa a falar com a palma para cima, perto do corpo ———
    _cena = '16 olha'; _aberto = true; _foco = ['jesus']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [JP[0], 1.15, JP[1]];
    casaCam(t, 36.90, 39.88, al, 8, 6, 2.45, 2.35, 1.4, 1.35, 38);
    const ko = ease(t, 37.35, 37.85);
    _olhar = { k: 'jesus', a: 37.44, b: 37.9, lado: 1 };
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, e: t < 38.95 ? 'serenoN' : fC(39.05, 39.85), look: lerp(0.2, 0.62, ko), cabeca: 7 * ko, queixo: 0.25 * (1 - ko), ergue: 0.15 * ko } });
    _falam.push('jesus'); _jesusCalmo = true;
  } else if (t < 41.56) {
    // ——— 17 · "'Marta, Marta…": Marta de perto ouve o próprio nome (Jesus fala fora do quadro, à esquerda) e o rosto amolece ———
    _cena = '17 martaMarta'; _aberto = true; _foco = ['marta']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [MS[0], 1.25, MS[1]];
    casaCam(t, 39.88, 41.56, al, -14, -12, 2.5, 2.4, 1.3, 1.3, 38);
    // ("Marta, Marta…": a voz é de Jesus, fora do quadro à esquerda; Marta ouve o próprio nome e o rosto amolece: das sobrancelhas firmes ao cansaço, olhando para ele)
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, e: fC(39.9, 41.5), look: 0.62, cabeca: 7, ergue: 0.15, ...TU_JB }, maria: { ajoelhado: 1, solas: true, look: -0.5, ergue: 0.3 }, marta: { e: t < 40.6 ? 'firme' : 'abatido', look: -0.6, cabeca: -4 } });
    _jesusCalmo = true;
  } else if (t < 43.36) {
    // ——— 18 · "você tá preocupada e agitada com tanta coisa,": Jesus de perto, pela esquerda; fala calmo, a palma para cima para Marta ———
    _cena = '18 preocupada'; _aberto = true; _foco = ['jesus']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [JP[0] + 0.1, 1.12, JP[1]];
    casaCam(t, 41.56, 43.36, al, -14, -12, 2.6, 2.5, 1.45, 1.4, 38);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, e: fC(41.6, 43.3), look: 0.55, cabeca: 6, ergue: 0.12, ...TU_J } });
    _falam.push('jesus'); _jesusCalmo = true;
  } else if (t < 44.70) {
    // ——— 19 · "tanta coisa": a MESA cheia (a panela, a pilha de pratos, os jarros, os pães e as frutas); a câmera passa devagar por ela ———
    _cena = '19 tantaCoisa'; _foco = []; _alt = 0; _fora = false;
    amb('casaDia');
    const al = [MESA_T.x, 0.95, MESA_T.z];
    const a19 = [MESA_T.x - 0.3, 0.6, MESA_T.z + 0.2];   // [096 revisão] de cima e pela PONTA da mesa: os objetos ficam enfileirados na vertical do quadro e entram INTEIROS (pratos, pano, fruteira, jarro, pães, cesto) com a panela no banquinho à frente
    camMove(t, 43.36, 44.70, pos(a19, CAM19[0], CAM19[1], CAM19[2]), pos(a19, CAM19[0] + 6, CAM19[1] * 0.96, CAM19[2] * 0.96), a19, a19, CAM19[3]);
    pousaEm(PANELA, PANELA_BASE, PANELA_MESA, L); _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA1, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
    _obj = ['panela', altDesenho(PANELA, PANELA_TOPO, PANELA_BASE)]; _objMin = 0.10;
  } else if (t < 46.70) {
    // ——— 20 · "mas só uma é necessária;": de cima, o trio; Jesus estende a palma para cima na direção de MARIA, sentada aos pés dele (a única coisa: ouvir);
    //      Maria ergue o rosto e sorri; Marta olha para a irmã ———
    _cena = '20 soUma'; _aberto = true; _foco = ['jesus', 'maria']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [TRIO[0], 0.7, TRIO[1]];
    casaCam(t, 44.70, 46.70, al, -6, -6, 4.0, 3.85, 3.1, 3.0, 44);
    const kj = ease(t, 44.8, 45.35);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, e: fC(44.75, 46.6), look: lerp(0.62, 0.4, kj), cabeca: lerp(7, 3, kj), queixo: 0.2 * kj, ...jgL(kj) }, maria: { ajoelhado: 1, solas: true, e: 'alegre', look: -0.5, ergue: 0.4 }, marta: { e: 'abatido', look: -0.6 } });
    _falam.push('jesus'); _jesusCalmo = true;
  } else if (t < 48.74) {
    // ——— 21 · "Maria escolheu a melhor parte,": Maria de perto (de cima, pela esquerda: Jesus fica todo fora do quadro), sorri e leva a mão ao PEITO em "escolheu" (47,12), o rosto erguido para Jesus ———
    _cena = '21 escolheu'; _aberto = true; _foco = ['maria']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [MP[0], 0.72, MP[1]];
    casaCam(t, 46.70, 48.74, al, -24, -22, 2.45, 2.35, 1.8, 1.75, 38);
    _maoPeito = { k: 'maria', desde: 47.35 };
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, e: 'calmo', look: 0.4, queixo: 0.2, cabeca: 3, ...TU_JB }, maria: { ajoelhado: 1, solas: true, e: 'alegre', look: -0.5, ergue: 0.45, ...peitoA(ease(t, 46.9, 47.35)) } });
  } else if (t < 50.70) {
    // ——— 22 · "e isso ninguém vai tirar'.": Jesus de perto (de cima, pela direita), sorri e balança a cabeça devagar em "ninguém" (49,20), a palma para Maria ———
    _cena = '22 ninguem'; _aberto = true; _foco = ['jesus']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [JP[0], 1.1, JP[1]];
    casaCam(t, 48.74, 50.70, al, 24, 22, 2.5, 2.4, 1.45, 1.4, 38);
    const ng = 6 * Math.sin((t - 49.15) * 8) * pulso(t, 49.15, 0.9);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true, e: t < 49.9 ? fC(48.8, 49.9) : 'alegre', look: 0.4, nega: ng, ...TU_JB } });
    _falam.push('jesus'); _jesusCalmo = true;
  } else if (t < 53.64) {
    // ——— 23 · "Na hora, fica aquele silêncio que pesa,": Marta de perto; ninguém fala; ela BAIXA o rosto devagar (51,2–52,3) ———
    _cena = '23 silencio'; _aberto = true; _foco = ['marta']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [MS[0], 1.3, MS[1]];
    casaCam(t, 50.70, 53.64, al, -10, -12, 2.45, 2.3, 1.3, 1.3, 36);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true }, maria: { ajoelhado: 1, solas: true }, marta: { e: 'abatido', look: -0.2, queixo: 0.55 * ease(t, 51.2, 52.3) } });
  } else if (t < 56.42) {
    // ——— 24 · "porque não é sobre a comida ou a casa…": Marta (de cima, pela esquerda) olha para a MESA com a comida em "comida" (54,64) e depois para a sala, em "casa" ———
    _cena = '24 comida'; _aberto = true; _foco = ['marta']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [MS[0] + 0.6, 0.95, MS[1] - 0.4];
    casaCam(t, 53.64, 56.42, al, -22, -20, 3.4, 3.3, 1.9, 1.85, 42);
    pousaEm(PANELA, PANELA_BASE, PANELA_MESA, L); _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA1, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
    const k1 = ease(t, 54.4, 54.9), k2 = ease(t, 55.4, 55.9);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true }, maria: { ajoelhado: 1, solas: true, look: -0.5 }, marta: { e: 'abatido', look: lerp(lerp(-0.2, 0.65, k1), -0.4, k2), cabeca: lerp(lerp(0, 6, k1), -4, k2), queixo: 0.35 * (1 - k1) } });
  } else if (t < 58.44) {
    // ——— 25 · "é sobre perceber que tem momentos em que": Marta de perto, de frente; em "perceber" (56,80) as sobrancelhas se erguem, a mão vai ao PEITO, e ela sorri ———
    _cena = '25 perceber'; _aberto = true; _foco = ['marta']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [MS[0], 1.3, MS[1]];
    casaCam(t, 56.42, 58.44, al, 4, 2, 2.35, 2.25, 1.3, 1.3, 36);
    _maoPeito = { k: 'marta', desde: 57.15 };
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MS, 0] }, { jesus: { chao: true }, maria: { ajoelhado: 1, solas: true }, marta: { e: t < 57.75 ? 'perplexo' : 'alegre', look: -0.3, ergue: 0.15, ...peitoA(ease(t, 56.7, 57.15)) } });
  } else if (t < 61.86) {
    // ——— 26 · "estar presente vale mais do que dar conta de tudo.": de cima, o trio; Marta dá um passo (58,47–58,87) e, já no fim dele, AJOELHA (58,62–59,05) aos pés de Jesus, do outro lado de Maria, a mão no peito;
    //      Maria olha para ela e sorri; Jesus sorri ———
    _cena = '26 presente'; _aberto = true; _foco = ['marta']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [TRIO[0], 0.65, TRIO[1]];
    casaCam(t, 58.44, 61.86, al, 4, 2, 4.2, 4.05, 3.3, 3.2, 44);
    _maoPeito = { k: 'marta', desde: 58.44 };
    const ks = ease(t, 58.62, 59.05), kp = clamp((t - 58.47) / 0.4), anda = kp > 0 && kp < 1, M0 = [KX + 0.45, MS[1]];   // (vem do lado direito, onde estava de pé na 25, e ajoelha ao lado da irmã)
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MT, 0] }, { jesus: { chao: true, e: 'alegre', look: 0.5 }, maria: { ajoelhado: 1, solas: true, e: 'alegre', look: lerp(-0.5, 0.55, ease(t, 59.3, 59.8)) }, marta: { e: 'alegre', look: -0.45, ajoelhado: ks, solas: true, ...PEITO_A, ...(anda ? passo(t, 6.0) : {}) } }, (k, tt) => k === 'marta' ? [lerp(M0[0], MT[0], clamp((tt - 58.47) / 0.4)), lerp(M0[1], MT[1], clamp((tt - 58.47) / 0.4)), 0] : null);
  } else if (t < 64.90) {
    // ——— 27 · "e eu fico pensando como às vezes a gente corre tanto pra": na RUA da aldeia, dois vizinhos passam APRESSADOS com cestos de pão, da esquerda para a direita
    //      (câmera fixa, atravessam ≥ 1/3 da largura) ———
    _cena = '27 corre'; _foco = ['a1', 'a2']; _alt = 0.25;
    amb('aldeia');
    const pf = pos27, al = [AX + CAM27[4], 1.0, CAM27[5]];
    camAt(pos(al, CAM27[0], CAM27[1], CAM27[2]), al, CAM27[3]);
    _grupo = { nome: 'a gente', ks: ['a1', 'a2'], n: 2, cabecas: true };
    const CESTO_P = { ...ikRamo(-1, 236, 540, -1), ...ikRamo(1, 364, 540, 1), cesto: 'pao' };
    elenco({ a1: [0, 0], a2: [0, 0] }, { a1: { e: 'serenoN', look: 0.4, ...passo(t, 4.3), lean: -6, ...CESTO_P }, a2: { e: 'serenoN', look: 0.4, ...passo(t, 4.3, 1.7), lean: -6, ...CESTO_P } }, {}, pf);
  } else if (t < 66.40) {
    // ——— 28 · "'fazer bonito'": a MESA enfeitada que Marta preparou (a panela, os pratos, os pães, as frutas, os jarros), bem de perto ———
    _cena = '28 bonito'; _foco = []; _alt = 0; _fora = false;
    amb('casaDia');
    const al = [MESA_T.x + 0.12, 0.8, MESA_T.z];   // [096 revisão] de frente e de cima, a mesa INTEIRA no quadro (nenhum objeto cortado pela borda)
    camMove(t, 64.90, 66.40, pos(al, 12, 3.6, 2.0), pos(al, 8, 3.45, 1.9), al, al, 38);
    pousaEm(PANELA, PANELA_BASE, PANELA_MESA, L); _apoio.push(['panela', PANELA, PANELA_BASE, BANQ_Y]);
    pousaEm(PRATOS, PRATOS_BASE, PRATOS_MESA1, L); _apoio.push(['pratos', PRATOS, PRATOS_BASE, MESA_Y]);
    _obj = ['pratos', altDesenho(PRATOS, PRATOS_TOPO, PRATOS_BASE)]; _objMin = 0.10;
  } else if (t < 68.68) {
    // ——— 29 · "que quase perde o que tava bem na frente,": o que estava BEM NA FRENTE: Jesus no banco e as duas irmãs sentadas aos pés dele, de cima e de frente ———
    _cena = '29 naFrente'; _aberto = true; _foco = ['jesus']; _alt = 0.25; _fora = false;
    amb('casaDia');
    const al = [TRIO[0], 0.65, TRIO[1]];
    casaCam(t, 66.40, 68.68, al, -4, -2, 3.95, 3.8, 3.1, 3.0, 44);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MT, 0] }, { jesus: { chao: true, e: fC(66.5, 68.6), look: 0 }, maria: { ajoelhado: 1, solas: true, e: 'alegre', look: -0.5, ergue: 0.35 }, marta: { ajoelhado: 1, solas: true, e: 'alegre', look: -0.55, ergue: 0.35 } });
    _falam.push('jesus'); _jesusCalmo = true;
  } else {
    // ——— 30 · "pedindo só um pouco de atenção.": Marta de perto, sentada aos pés de Jesus, ergue o rosto para ele e SORRI (o plano final de emoção segura o rosto: lição 012) ———
    _cena = '30 atencao'; _aberto = true; _foco = ['marta']; _alt = 0.40; _fora = false;
    amb('casaDia');
    const al = [MT[0], 0.72, MT[1]];
    casaCam(t, 68.68, DUR, al, 6, 4, 2.6, 2.45, 1.9, 1.85, 40);
    sala({ jesus: SJ, maria: [...MP, 0], marta: [...MT, 0] }, { jesus: { chao: true, e: 'alegre', look: 0.6, ...TU_JB }, maria: { ajoelhado: 1, solas: true, e: 'alegre', look: -0.5, ergue: 0.3 }, marta: { ajoelhado: 1, solas: true, e: 'alegre', look: -0.55, ergue: 0.4 } });
    _jesusCalmo = true;
  }

  if (MOLDURA.visible) moldura(true);
  if (TESTE) testeQuebra(TESTE, t);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}
// ═════════ [096] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…) ═════════
let _pares = [], _po = [], _maoPeito = null;
// o retângulo do CORPO de k na tela (u 150–450, do topo da cabeça ao pé), para saber o quanto ele cobre o assento
function caixaCorpo(k) { const pts = [[150, 150], [450, 150], [150, 975], [450, 975]].map(([u, v]) => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z); });
  return { x0: Math.min(...pts.map(p => p[0])), x1: Math.max(...pts.map(p => p[0])), y0: Math.min(...pts.map(p => p[1])), y1: Math.max(...pts.map(p => p[1])) }; }
function auditoria096(res, vis) {
  // (B3 · regras 3/183, de 087/091) a PALMA aberta (as pontas dos dedos, 64 px acima do punho) nunca entra na cabeça nem na BARBA do próprio personagem (palmaBarba)
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.palmas || !po.arms) continue; const T0 = poseCartao(k, 300, 448), T1 = poseCartao(k, 300, 548), m3 = Math.abs(proj(T0.x, T0.y, T0.z)[1] - proj(T1.x, T1.y, T1.z)[1]) / 2, px3 = 0.03 / Math.max(1e-6, m3) * 100;
    for (const sd of [-1, 1]) { if (!(po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd'))) continue; const [u, v] = bracoPos(po.arms, sd).mao, vt = v - 64 * (po.palmasK ?? 1), lim = ELENCO[k].barba ? 448 + px3 : 430;
      if (Math.abs(u - 300) < 165 && vt < lim) { res.caixas.push(`PALMA de ${k} na cabeça/barba (ponta dos dedos em v ${vt.toFixed(0)} < ${lim.toFixed(0)})`); break; } } }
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
  // (Q5 · regras 189/193) ROSTO COBERTO para TODOS os cartões visíveis (não só os do _grupo): o rosto de quem está atrás não cai na cabeça (com véu) de quem está na frente
  { const vv = vis.map(([k]) => k);
    const pc = (k, dv, r) => { const F = rostoCartao(k, 0, dv), q = proj(F.x, F.y, F.z), m = cards[k].m, an = yawDe(m), G = F.clone().add(V3(r * m.scale.x * Math.cos(an), 0, -r * m.scale.x * Math.sin(an))), qg = proj(G.x, G.y, G.z); return [q, Math.hypot((qg[0] - q[0]) * W / 2, (qg[1] - q[1]) * H / 2)]; };
    for (const a of vv) for (const b of vv) { if (a === b) continue; const da = cam.position.distanceTo(cards[a].m.position), db = cam.position.distanceTo(cards[b].m.position); if (da >= db) continue;
      const [qa, ra] = pc(a, -40, 0.27), [qb, rb] = pc(b, 10, 0.16); if (qa[2] >= 1 || qb[2] >= 1) continue; const d = Math.hypot((qa[0] - qb[0]) * W / 2, (qa[1] - qb[1]) * H / 2);
      if (d < ra + rb) res.caixas.push(`ROSTO de ${b} coberto pela cabeça de ${a} (todos os cartões: ${d.toFixed(0)} px < ${(ra + rb).toFixed(0)})`); } }
  // (Q7 · regra 14) nada TRANSLÚCIDO: todo cartão visível com opacidade 1
  for (const [k, c] of vis) if (c.m.material.opacity < 0.999) res.caixas.push(`${k} TRANSLÚCIDO (opacidade ${c.m.material.opacity.toFixed(2)})`);
  // ——— [096] ———
  // (S1 · regras 89/92) ASSENTO À VISTA: quem está SENTADO (> 0,5) tem o TAMPO do assento dentro do quadro (≥ 1/5) e, dessa parte, coberto ≤ 70% pelo próprio cartão e pelos outros
  for (const [k, A] of Object.entries(_assento)) { if (!cards[k].m.visible || (_pose[k] || {}).sd <= 0.5) continue; { const c = caixaCorpo(k); if (c.x1 < -1 || c.x0 > 1 || c.y1 < -1 || c.y0 > 1) continue; }   /* (quem está TODO fora do quadro não é visto sentado) */
    const b = new THREE.Box3().setFromObject(A.m, true); if (A.x0 !== undefined) { b.min.x = Math.max(b.min.x, A.x0); b.max.x = Math.min(b.max.x, A.x1); b.min.z = Math.max(b.min.z, b.max.z - 0.25); }   /* só o trecho de 1,2 m do assento em volta de quem senta (no estrado, a faixa da beira) */ let tot = 0, ok = 0;
    const dH = P => Math.hypot(P.x - cam.position.x, P.z - cam.position.z);   // (profundidade no chão: o cartão em pé fica na frente do que está atrás dele, em qualquer altura)
    const corpos = vis.map(([o]) => [o, caixaCorpo(o), dH(cards[o].m.position)]);
    let nIn = 0; for (let i = 0; i <= 12; i++) for (const [y, z] of [[b.max.y, b.max.z - 0.03], [b.max.y, (b.min.z + b.max.z) / 2]]) { const x = lerp(b.min.x, b.max.x, i / 12), q = proj(x, y, z); tot++;
      if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) continue; nIn++; const dq = dH(V3(x, y, z));
      if (corpos.some(([o, c, d]) => d < dq + 0.02 && q[0] > c.x0 && q[0] < c.x1 && q[1] > c.y0 && q[1] < c.y1)) continue; ok++; }
    // dentro do quadro tem de aparecer pelo menos 1/5 do assento, e dessa parte no máximo 70% coberta (pelo próprio cartão e pelos outros)
    if (nIn < 0.2 * tot) res.caixas.push(`ASSENTO de ${k} fora do quadro (${(nIn / tot * 100).toFixed(0)}% dentro: "sentado" sem assento à vista, regra 92)`);
    else if (ok / nIn < 0.3) res.caixas.push(`ASSENTO de ${k} coberto ${(100 - ok / nIn * 100).toFixed(0)}% (> 70%: "sentado" sem assento à vista, regra 92)`); }
  // (S2 · regras 1/57, pedido da 096) quem AJOELHA no chão (Maria aos pés de Jesus; Marta no fim): câmera a ≥ 35° de cima
  for (const k of _chao) if (cards[k].m.visible && ((_pose[k] || {}).aj > 0.5 || (_pose[k] || {}).ch)) { const a = angCam(); if (a < 35) res.caixas.push(`${k} ${(_pose[k] || {}).ch ? 'SENTADO' : 'AJOELHADA'} no chão com a câmera a ${a.toFixed(0)}° (< 35°)`); }
  // (S3 · regras 16/138) PANELA e PRATOS: visíveis, ou numa mão (_segura) ou POUSADOS (a base a ≤ 4 cm do tampo declarado); senão "solto no ar"
  for (const [nome, A, base] of [['panela', PANELA, PANELA_BASE], ['pratos', PRATOS, PRATOS_BASE]]) { if (!A.m.visible) continue;
    const naMao = _segura.some(sg => sg.nome === nome), ap = _apoio.find(x => x[1] === A), B0 = ptAdereco(A, ...base);
    if (!naMao && !(ap && Math.abs(B0.y - ap[3]) <= 0.04)) res.caixas.push(`${nome.toUpperCase()} solto no ar (sem mão e sem apoio: base em y ${B0.y.toFixed(2)})`);
    if (ap && !naMao) { const M = ap[3] === BANQ_Y ? BANQ : MESA_T; if (Math.abs(B0.x - M.x) > M.w / 2 || Math.abs(B0.z - M.z) > M.d / 2 + 0.02) res.caixas.push(`${nome.toUpperCase()} pousado fora do tampo (${ap[3] === BANQ_Y ? 'banquinho' : 'mesa'})`); } }
  // (S4 · regra TRETA, de 086/094) quem RECLAMA (_treta): nada de dedo em riste, de cara de raiva nem de mão erguida acima do ombro
  for (const k of _treta) { const po = _pose[k]; if (!po || !cards[k].m.visible) continue;
    if (po.dedo) res.caixas.push(`TRETA: ${k} com o dedo em riste`);
    if (['angry', 'bravo', 'grita', 'falaBravo', 'focus', 'falaFocus'].includes(po.e)) res.caixas.push(`TRETA: ${k} com cara de raiva (${po.e})`);
    if (po.arms) for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (b.mao[1] < 440) res.caixas.push(`TRETA: ${k} com a mão erguida acima do ombro (v ${b.mao[1].toFixed(0)})`); } }
  // (S5 · pedido da 096) JESUS responde com CALMA: nada de sobrancelha de raiva nem de firme, e a mão estendida (|u − 300| > 120, acima do quadril) só com a PALMA PARA CIMA
  if (_jesusCalmo && cards.jesus.m.visible) { const po = _pose.jesus;
    if (['angry', 'bravo', 'firme', 'falaFirme', 'focus', 'falaFocus', 'corajoso'].includes(po.e)) res.caixas.push(`JESUS sem calma ('${po.e}')`);
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (Math.abs(u - 300) > 120 && v < 640 && (!po.concha || po.palmas || po.dedo)) { res.caixas.push(`JESUS com a mão estendida sem a PALMA PARA CIMA (u ${u.toFixed(0)}, v ${v.toFixed(0)})`); break; } } }
  // ——— de 095 (revisão v96, regra 195) ———
  // (R6 · regras 188/189/193, revisão v96 3) CABEÇAS PELO DESENHO: o contorno da cabeça DESENHADA de cada cartão (toon2: cabeça 150 × 140 em (300, 275), ORELHAS até u 130/470,
  //   o contorno de tinta, BARBA até v 452, CABELO COMPRIDO até u 116/484 e v 470, CAPUZ até u 104/496 e v 94, TURBANTE até v 58), como elipse no cartão projetada na tela;
  //   entre os contornos de QUALQUER par de cartões visíveis tem de haver um vão de ≥ 1% da largura (10,8 px)
  { const lista = vis.map(([k]) => k).filter(k => !(_pose[k] || {}).luz).map(k => [k, cabecaTela(k)]).filter(([, e]) => e && e.q[2] < 1 && Math.abs(e.q[0]) < 1.1);
    for (let i = 0; i < lista.length; i++) for (let j = i + 1; j < lista.length; j++) { const [a, A] = lista[i], [b, Bc] = lista[j], dx = (Bc.px[0] - A.px[0]), dy = (Bc.px[1] - A.px[1]), d = Math.hypot(dx, dy);
      const rr = (E, cx, cy) => { const c = cx / Math.max(d, 1e-6), s = cy / Math.max(d, 1e-6); return 1 / Math.sqrt((c * c) / (E.ax * E.ax) + (s * s) / (E.ay * E.ay)); };
      const vao = d - rr(A, dx, dy) - rr(Bc, dx, dy);
      if (vao < 0.01 * W) res.caixas.push(`CABEÇAS DESENHADAS de ${a} e ${b} com vão de ${vao.toFixed(0)} px (< ${(0.01 * W).toFixed(0)} px = 1% da largura) [regras 188/193]`); } }
  // (S7 · regra 196, revisão v97: "ninguém parece sentado") SENTADO DE FRENTE num banco lê EM PÉ: quem senta nesta história senta NO CHÃO de pernas cruzadas
  //   (p.chao: a roda da túnica e os joelhos dos lados), com a esteira à vista (S1) e a câmera alta (regra 1, herdada: y − alvo ≥ 1,2) e a ≥ 35° (S2)
  for (const [k] of vis) { const po = _pose[k] || {}; if ((po.sd || 0) > 0.5 && !po.ch) res.caixas.push(`${k} SENTADO DE FRENTE num banco (lê em pé: regra 196)`); }
  // (S9 · regra 81, revisão v97: "Maria some no 13 e no 26, Marta no 20, o lugar vazio à vista") quem está na sala e saiu do plano (fatia) NÃO pode ter o lugar
  //   dentro do quadro: o meio do corpo dela (y0 + 0,8 m) projetado a ≥ 5% das bordas = ERRO; ou ela entra inteira, ou a câmera vira e o lugar fica fora
  if (_salaLL) for (const [k, q] of Object.entries(_salaLL)) { if (cards[k].m.visible) continue; const P = proj(q[0], (q[2] || 0) + 0.8, q[1]); if (P[2] < 1 && Math.abs(P[0]) < 0.9 && Math.abs(P[1]) < 0.9) res.caixas.push(`${k} SUMIU do plano com o lugar dela à vista (${P[0].toFixed(2)}, ${P[1].toFixed(2)}: continuidade)`); }
  // (S10 · revisão v97) a CÂMERA dos planos da casa fica DENTRO da sala (paredes em x = KX ± 4,2, fundo em z = −2,6, teto 6,6): de fora ela vê o avesso da parede
  if (_salaLL && true) { const c = cam.position; if (Math.abs(c.x - KX) < 6 && (Math.abs(c.x - KX) > 4.0 || c.z < -2.4 || c.y > 6.4)) res.caixas.push(`CÂMERA fora da sala (x ${(c.x - KX).toFixed(2)}, z ${c.z.toFixed(2)}, y ${c.y.toFixed(2)})`); }
  // (S6 · regras 113/173) PALAVRA DE GRUPO ("galera", "a gente") num plano sem _grupo declarado = ERRO (o n do grupo é conferido no bloco [084])
  for (const [a, b, w] of GRUPO_PAL) if (_t >= a && _t <= b && !_grupo) res.caixas.push(`palavra de grupo "${w}" sem _grupo no plano ${_cena}`);
}
// a elipse da CABEÇA DESENHADA de k (coordenadas do cartão → pixels da tela): centro e semi-eixos em px; a pose real (aceno, queixo, nega, lean) entra
function cabecaTela(k) { const D = ELENCO[k], po = _pose[k] || {}; if (!D) return null;
  const top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
  const dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0), du = po.nega || 0, cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
  const C = poseCartao(k, 300 + du, cv), X = poseCartao(k, 300 + du + ax, cv), Y = poseCartao(k, 300 + du, cv - ay), q = proj(C.x, C.y, C.z), qx = proj(X.x, X.y, X.z), qy = proj(Y.x, Y.y, Y.z);
  const P = v => [(v[0] + 1) / 2 * W, (1 - v[1]) / 2 * H];
  const pc = P(q), px_ = P(qx), py_ = P(qy); return { q, px: pc, ax: Math.hypot(px_[0] - pc[0], px_[1] - pc[1]), ay: Math.hypot(py_[0] - pc[0], py_[1] - pc[1]) }; }
// ——— (JC · regras 78/81/130/192, de 091) o retrato de um quadro para a AUDIT do CORTE
function snapJC() { const out = { cena: _cena, foco: [..._foco], ks: {} };
  for (const [k, c] of Object.entries(cards)) { if (!c.m.visible) continue; const P = c.m.position, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z), M = poseCartao(k, 300, 560), qm = proj(M.x, M.y, M.z), po = _pose[k];
    out.ks[k] = { alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1], maos: po && po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null }; }
  return out; }
function jumpCut(A, Bs) { const err = [];
  for (const k of new Set([...A.foco, ...Bs.foco])) { const a = A.ks[k], b = Bs.ks[k]; if (!a || !b) continue;
    const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, Math.max(a.alt, b.alt)), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);
    if (a.maos && b.maos) for (const i of [0, 1]) { const ma = a.maos[i], mb = b.maos[i], nome = i ? 'direita' : 'esquerda';
      if (ma[1] < 575 && mb[1] - ma[1] > 60) err.push(`MÃO ${nome} de ${k} ERGUIDA cai no corte ${A.cena} → ${Bs.cena} (v ${ma[1].toFixed(0)} → ${mb[1].toFixed(0)})`);
      else if (Math.hypot(mb[0] - ma[0], mb[1] - ma[1]) > 80) err.push(`POSE salta no corte ${A.cena} → ${Bs.cena}: mão ${nome} de ${k} anda ${Math.hypot(mb[0] - ma[0], mb[1] - ma[1]).toFixed(0)} px (regra 81)`); } }
  return err; }

// casos que PRECISAM falhar, um por regra da AUDIT (sh scratchpad/096/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  if (T === 'cortado' && em('18')) { cards.jesus.m.position.x -= 0.9; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('02')) _foco = ['jesus'];
  if (T === 'antebracoX' && em('14') && _pose.marta) Object.assign(_pose.marta.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('23') && _pose.marta) Object.assign(_pose.marta.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('16') && _pose.jesus && t > 39.2) { const Pp = _pose.jesus.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('04') && _pose.maria && Math.abs(t - 9.5) < 0.05) _pose.maria.blink = true;
  if (T === 'fala' && em('18')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('29')) { hemi.intensity *= 1 + 4 * ease(t, 67.0, 67.3); key.intensity *= 1 + 4 * ease(t, 67.0, 67.3); }
  if (T === 'brilhoCorte' && em('03')) { hemi.intensity *= 0.3; key.intensity *= 0.3; for (const c of Object.values(cards)) if (c.m.visible) c.m.material.color.multiplyScalar(0.35); }
  if (T === 'cabecaFora' && em('18')) camAt([JP[0], 1.1, JP[1] + 1.7], [JP[0], 0.35, JP[1]], 40, false);
  if (T === 'palmaVertical' && em('18') && _pose.jesus) _pose.jesus.palmas = 'd';
  if (T === 'fatia' && em('26') && cards.marta.m.visible) { cards.marta.m.position.addScaledVector(camR(), 0.75); cards.marta.m.updateMatrixWorld(); }   // [096 revisão] (os planos com Marta inteira mudaram: 26)
  if (T === 'maoCabeca' && em('04') && _pose.marta && cards.maria.m.visible) { const [u, v] = uvVis('marta', rostoCartao('maria')); Object.assign(_pose.marta.arms, ikRamo(-1, u, v, 1)); }
  if (T === 'bracoT' && em('23') && _pose.marta) Object.assign(_pose.marta.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('01')) cards.d2.m.visible = false;
  if (T === 'ceuFaixa' && em('01')) { skyMat.uniforms.top.value.set('#8a8a8e'); skyMat.uniforms.hor.value.set('#9a9a9c'); }
  if (T === 'palmaBarba' && em('18') && _pose.jesus) { Object.assign(_pose.jesus.arms, ikRamo(1, 340, 505, 1)); _pose.jesus.palmas = 'd'; _pose.jesus.palmasK = 1; }
  if (T === 'altZero' && em('05')) _alt = 0;
  if (T === 'figRosto' && em('04') && cards.maria.m.visible) { const P = cards.marta.m.position; cards.maria.m.position.set(P.x + 0.05, 0, P.z - 0.35); cards.maria.m.updateMatrixWorld(); }
  // (091) jump cut e pose no corte
  if (T === 'jumpCut' && em('21')) { const sv = _cena; _cena = '20'; casaCam(46.69, 44.70, 46.70, [TRIO[0], 0.7, TRIO[1]], -6, -6, 4.0, 3.85, 3.1, 3.0, 44); _cena = sv; }   // (a câmera do fim do plano 20 no começo do 21)
  if (T === 'maoCai' && em('13') && _pose.marta && t > 31.1) Object.assign(_pose.marta.arms, ikRamo(-1, 285, 470, -1));   // (a mão de Marta erguida no fim do 13; no 14 ela começa solta)
  if (T === 'poseSalta' && em('14') && _pose.marta && t < 31.5) Object.assign(_pose.marta.arms, ikRamo(1, 520, 640, 1));
  // (088) cartão que surge, citado escondido, braço enganchado
  if (T === 'surge' && em('26') && t < 59.0 && cards.marta.m.visible) cards.marta.m.visible = false;
  if (T === 'citadoEscondido' && em('15') && cards.jesus.m.visible && t > 34.78) { const F = rostoCartao('maria'), C = cam.position, d = F.clone().sub(C).normalize(), Q = C.clone().addScaledVector(d, (JY + 0.9 - C.y) / d.y); cards.jesus.m.position.set(Q.x, JY, Q.z); cards.jesus.m.updateMatrixWorld(); }   // (Jesus posto na linha câmera → rosto de Maria, na hora em que ela é citada)
  if (T === 'bracoEnganchado' && em('01') && _pose.d1 && _pose.jesus) { const P = cards.jesus.m.position; cards.d1.m.position.set(P.x - 0.5, 0, P.z - 0.25); cards.d1.m.updateMatrixWorld(); Object.assign(_pose.d1.arms, ikRamo(1, 430, 560, 1)); }
  // (090) altura da mão no peito, figurante clareado
  if (T === 'peitoBaixo' && em('25') && _pose.marta && t > 57.3) Object.assign(_pose.marta.arms, ikRamo(-1, 262, 520, -1));
  if (T === 'rostoFig' && em('01') && cards.d2.m.visible) { const F = frente(rostoCartao('d2'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'rostoTodos' && em('01') && cards.d1.m.visible) { const P = cards.d2.m.position; cards.d1.m.position.set(P.x + 0.05, 0, P.z + 0.7); cards.d1.m.updateMatrixWorld(); }
  if (T === 'translucido' && em('05') && cards.jesus.m.visible) cards.jesus.m.material.opacity = 0.5;
  // [096 revisão] regra 195 com as posições REPROVADAS do plano 01 (os três juntos: d1 a 0,45 m e d2 a 0,9 m de Jesus) e o sentado sem tampo
  if (T === 'cabecas01' && em('01')) { const P = cards.jesus.m.position; cards.d1.m.position.set(P.x - 0.45, 0, P.z - 0.9); cards.d2.m.position.set(P.x - 0.9, 0, P.z - 1.1); cards.d1.m.updateMatrixWorld(); cards.d2.m.updateMatrixWorld(); }
  if (T === 'sumiu' && em('04')) cards.jesus.m.visible = false;   // (Jesus tirado do plano 04 com o lugar dele à vista: o defeito do v97)
  if (T === 'camFora' && em('15')) { cam.position.x = KX - 4.6; cam.updateMatrixWorld(); }   // (a câmera do v97-revisão que saiu pela parede esquerda)
  if (T === 'sentadoFrente' && em('29') && _pose.jesus) _pose.jesus.ch = false;   // (o mesmo cartão com o sentado de frente num banco)
  if (T === 'chaoJesus30' && em('18')) camAt(pos([JP[0], 1.0, JP[1]], 0, 3.2, 1.7), [JP[0], 1.0, JP[1]], 38, false);   // (câmera alta, 1,7 m, mas a ~28°)
  // [096]
  if (T === 'assentoCoberto' && em('06')) { cards.maria.m.position.set(JP[0], 0, -0.62); cards.maria.m.updateMatrixWorld(); _assento.jesus = { m: ASSENTOS.banco, x0: JP[0] - 0.2, x1: JP[0] + 0.2 }; }   // (Maria de pé bem na frente da esteira de Jesus)
  if (T === 'chaoBaixo' && em('07')) camAt(pos([MP[0], 0.72, MP[1]], -6, 2.2, 0.8), [MP[0], 0.72, MP[1]], 38, false);
  if (T === 'panelaSolta' && em('10')) { PANELA.m.position.y += 0.25; PANELA.m.updateMatrixWorld(); }
  if (T === 'panelaLonge' && em('08')) { PANELA.m.position.addScaledVector(camR(), 0.15); PANELA.m.updateMatrixWorld(); _segura.forEach(s => s.P.addScaledVector(camR(), 0.15)); }
  if (T === 'pratosSoltos' && em('10') && t > 24.5) { PRATOS.m.position.y += 0.2; PRATOS.m.updateMatrixWorld(); }
  if (T === 'panelaPequena' && em('08')) PANELA.m.scale.setScalar(0.8);   // (só 20% menor: a 08 tem a panela com 10% e precisa acusar logo abaixo disso)
  if (T === 'pratosPequenos' && em('10')) PRATOS.m.scale.setScalar(0.45);
  if (T === 'tretaDedo' && em('14') && _pose.marta) _pose.marta.dedo = true;
  if (T === 'tretaRaiva' && em('14') && _pose.marta) _pose.marta.e = 'angry';
  if (T === 'tretaMao' && em('14') && _pose.marta) Object.assign(_pose.marta.arms, ikBaixo(-1, 90, 400));
  if (T === 'jesusBravo' && em('22') && _pose.jesus) _pose.jesus.e = 'firme';
  if (T === 'jesusPalma' && em('18') && _pose.jesus) { delete _pose.jesus.concha; _pose.jesus.concha = null; _pose.jesus.palmas = 'd'; }
  if (T === 'grupoSem' && em('01')) _grupo = null;
  // (sentado com câmera baixa e sem tampo, e a regra do TAMPO ≤ 15% que só os planos do alto dispensam: a câmera baixa no close de Jesus sentado)
  if (T === 'sentadoBaixo' && em('18')) { camAt(pos([JP[0], 1.0, JP[1]], 0, 2.8, 0.25), [JP[0], 1.0, JP[1]], 38, false); _aberto = cam.position.y - _alvo.y >= 1.2; }
  if (T === 'olharNao' && em('16') && _pose.jesus) { _pose.jesus.look = 0.1; _pose.jesus.cabeca = 0; }
  // (ombro10: não há mão no ombro nesta história; a checagem herdada fica no código e é provada no caso 'ombro10', com a mão de Jesus posta 0,26 m abaixo do ombro DESENHADO de Marta)
  if (T === 'ombro10' && em('15') && _pose.jesus) { const P = poseCartao('marta', ...OMBRO_DES[1]).add(V3(0, -0.26, 0)); _ombro = { quem: 'jesus', sd: 1, P, outro: 'marta' }; _consolo = { quem: 'jesus', outro: 'marta' }; const [u, v] = uvVis('jesus', P); Object.assign(_pose.jesus.arms, ikBaixo(1, u, v)); }
}


window.DUR = DUR;
window.render = render;
const PASSO = 1 / 30;
const rostosTodos = () => Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const F = rostoCartao(k), q = proj(F.x, F.y, F.z), d = cam.position.distanceTo(cards[k].m.position); return { k, F: [q[0], q[1]], rr: 0.25 * cards[k].m.scale.x / Math.max(0.3, d) / Math.tan(cam.fov * Math.PI / 360) }; });
window.AUDIT = t => {
  // [091 · regra 192] no PRIMEIRO quadro de cada plano, o último quadro do plano anterior (t − 1/30) é renderizado e comparado (sem estado: vale em qualquer ordem)
  // (janela de 2 quadros: um t "exato" no corte pode cair, por arredondamento, ainda no plano anterior; só se compara quando os dois quadros são de planos diferentes)
  const corte = CORTES.some(c => c > 0 && c > t - 2 * PASSO + 1e-6 && c <= t + 1e-6); let snapA = null;
  if (corte) { render(t - PASSO); snapA = snapJC(); }
  _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco), baseT = lumRosto(rostosTodos()); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco), comT = lumRosto(rostosTodos());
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
