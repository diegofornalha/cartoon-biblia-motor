// 092 · Lucas 16 — o rico e Lázaro (narração 089_bom-rico-e-lazaro.mp3, 81,60 s; a última palavra termina em 81,68) — estilo Cartoon 3D.
// Sem texto, letras ou números (Moisés e os profetas = um ROLO fechado, em branco). Deus não aparece (nem como luz); "anjos" = silhuetas de LUZ sem rosto, com asas de PENA
//   (regras 20/79), nunca acima de uma cabeça (regra 186). Cuidados de conteúdo: LÁZARO pobre e doente SEM feridas, sangue ou pus — o doente se lê pela roupa de saco
//   REMENDADA, a postura curvada (lean), o rosto abatido, a tigela vazia e a MULETA encostada na parede; os CÃES (3D, de perfil) só se deitam, mansos, perto dele
//   ("lamber as feridas" fica só na narração); o RICO de púrpura, com o linho branco na barra e um banquete digno (pão, frutas, uma jarra; nada de bebida em excesso);
//   a MORTE é suave (os olhos se fecham em paz, sem corpo caído); "enterrado" = o túmulo de pedra já fechado, com dois servos de cabeça baixa (nada do corpo);
//   o "seio de Abraão" = Abraão com a mão no OMBRO DESENHADO de Lázaro (regra 188); o TORMENTO = o rico sozinho num chão seco, escuro e rachado, com o horizonte
//   alaranjado LONGE (nenhum fogo nele, nenhuma dor física: só a sede e o rosto triste); o "grande abismo" = um precipício largo entre o lado escuro e o lado verde.
//   Direção de tela fixa (regra 104): o lado de ABRAÃO fica sempre à DIREITA da tela do rico, e o rico à ESQUERDA da tela de Abraão.
// Base: 087-lucas10-envio (a história aprovada mais recente: regras 144/190) — infraestrutura, poses e a auditoria inteira com os blocos [062]…[087] —
//   + a checagem de JUMP CUT e POSE no corte (regra 192, de 091-colossenses) + as ASAS de pena dos anjos (de 089-sonho-jacob) + bloco [092] da auditoria
//   (rosto clareado e rosto coberto para TODOS os cartões visíveis: regra 193; cães de perfil, deitados e longe do corpo; Lázaro sem marcas; tormento sem fogo;
//   abismo largo na tela; cinco irmãos contados). Casos que PRECISAM falhar: testeQuebra() (?teste=…), em scratchpad/092/testes.sh.

import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 82.40;   // áudio (81,60) + respiro de 0,8 s do render.sh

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
// ═════════ [092] LUGARES (distantes no mundo: um chão nunca invade o outro) ═════════
//   CASA do rico x = 0 (a fachada de pedra clara, a porta = vão escuro sem folha, o degrau de pedra de Lázaro à esquerda da porta, o terraço do banquete à direita)
//   TÚMULO x = −200 (a pedra redonda JÁ fechada na rocha) · HADES x = 200 (o lado seco e escuro em z > −4, o ABISMO de z −4 a −12, o lado verde de Abraão em z < −12)
//   CÉU dos anjos x = 400 (o campo lá embaixo, o céu do fim de tarde)
const RX = 0, TX = -200, HX = 200, NX = 400;
// ——— CASA (x = 0) ———
const PORTA = V3(RX - 1.3, 0, -3.0);            // o vão da porta (sem folha: regras 24/114)
const DEGRAU = V3(RX - 2.75, 0, -2.86), DEGRAU_W = 1.5, DEGRAU_H = 0.3, DEGRAU_D = 0.26;   // [v93 rev] recuado e mais baixo: não cobre o joelho nem o braço de Lázaro   // o assento de Lázaro (regras 89/92: assento à vista, mais largo que o cartão)
const LZ = [RX - 2.75, -2.3];                   // Lázaro sentado (os pés à frente do degrau)
const MESA = V3(RX + 2.7, 0, -1.45), MESA_W = 2.6, MESA_D = 0.9, MESA_Y = 0.8;
const MULETA = new THREE.Group(); scene.add(MULETA);
{ add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: pisoTx('#d6c29a', 'rgba(120,90,60,.30)', 20) })), RX, 0, -8, 0);
  add(scene, new THREE.Mesh(box(60, 0.05, 6), toon('#ffffff', { map: terraTx('#cfae7c', 8) })), RX, 0.012, 3.2, 0);   // a rua de terra na frente
  const pedraClara = toon('#ffffff', { map: blocoTx('#efe0bc', 2) }), madeira = toon('#8a5a30'), esc = new THREE.MeshBasicMaterial({ color: '#2a1810' });
  add(scene, new THREE.Mesh(box(10, 4.4, 5), pedraClara), RX + 0.5, 2.2, -5.5, 0.04);                  // a casa (fachada em z = −3,0)
  add(scene, new THREE.Mesh(box(10.4, 0.3, 5.4), toon('#c8a060')), RX + 0.5, 4.55, -5.5, 0.03);         // a cornija
  add(scene, new THREE.Mesh(box(1.3, 2.4, 0.05), esc), PORTA.x, 1.2, PORTA.z + 0.03, 0);                 // o vão escuro da porta
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.18, 2.6, 0.14), madeira), PORTA.x + s * 0.74, 1.3, PORTA.z + 0.06, 0.02);
  add(scene, new THREE.Mesh(box(1.7, 0.22, 0.16), madeira), PORTA.x, 2.55, PORTA.z + 0.07, 0.02);
  // janelas altas com cortina púrpura (bem acima de qualquer cabeça: regra 109)
  for (const x of [RX - 3.6, RX + 1.0, RX + 4.1]) { add(scene, new THREE.Mesh(box(0.9, 0.9, 0.05), esc), x, 3.35, -2.97, 0); add(scene, new THREE.Mesh(box(0.42, 0.9, 0.06), toon('#7a2a8a')), x - 0.24, 3.35, -2.95, 0.01); add(scene, new THREE.Mesh(box(1.1, 0.12, 0.14), toon('#c8a060')), x, 2.86, -2.94, 0.015); }
  // o DEGRAU de pedra de Lázaro, encostado na parede
  add(scene, new THREE.Mesh(box(DEGRAU_W, DEGRAU_H, DEGRAU_D), toon('#ffffff', { map: blocoTx('#cdb894', 1) })), DEGRAU.x, DEGRAU_H / 2, DEGRAU.z, 0.03);
  // o TOLDO listrado do terraço, preso na parede (sem postes na frente: nada entre a câmera e as pessoas, nenhum poste atrás de cabeça — regras 109/167)
  const toldo = textura('#7a2a8a', g => { g.fillStyle = '#f4e6c4'; for (let i = 0; i < 8; i++) if (i % 2) g.fillRect(i * 64, 0, 64, 512); }, 1);
  const T = add(scene, new THREE.Mesh(box(3.8, 0.05, 1.9), toon('#ffffff', { map: toldo })), MESA.x, 3.05, -2.1, 0.012); T.rotation.x = 0.22;
  // a MESA do banquete: tampo com toalha branca de barra púrpura, pés de madeira
  const toalha = textura('#f6f0e2', g => { g.fillStyle = '#7a2a8a'; g.fillRect(0, 400, 512, 70); g.fillStyle = '#e8c050'; g.fillRect(0, 392, 512, 10); }, 1);
  add(scene, new THREE.Mesh(box(MESA_W, 0.07, MESA_D), toon('#f6f0e2')), MESA.x, MESA_Y, MESA.z, 0.02);
  add(scene, new THREE.Mesh(box(MESA_W + 0.04, 0.42, MESA_D + 0.04), toon('#ffffff', { map: toalha })), MESA.x, MESA_Y - 0.2, MESA.z, 0.015);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(scene, new THREE.Mesh(box(0.08, MESA_Y - 0.4, 0.08), madeira), MESA.x + sx * (MESA_W / 2 - 0.12), (MESA_Y - 0.4) / 2, MESA.z + sz * (MESA_D / 2 - 0.12), 0.01);
  // a COMIDA (regra 137: pão achatado, castanho-dourado, com cortes na casca, sem brilho); frutas em travessas; uma jarra só (nada de taças erguidas)
  const paoM = toon('#c8863e'), corte = toon('#f0d090'), prato = toon('#e8e0cc'), uva = toon('#5a2a6a'), roma = toon('#c03a3a'), figo = toon('#7a4a6a'), folha = toon('#5a8a3a');
  const yT = MESA_Y + 0.035;
  for (const [dx, dz] of [[-0.95, 0.1], [0.05, 0.2], [0.85, 0.05]]) { add(scene, new THREE.Mesh(cil(0.2, 0.2, 0.02, 20), prato), MESA.x + dx, yT + 0.01, MESA.z + dz, 0.01);
    const p = add(scene, new THREE.Mesh(esfera(1, 16, 10), paoM), MESA.x + dx, yT + 0.07, MESA.z + dz, 0.012); p.scale.set(0.16, 0.06, 0.1);
    for (const c of [-0.06, 0, 0.06]) { const k = add(scene, new THREE.Mesh(box(0.012, 0.01, 0.09), corte), MESA.x + dx + c, yT + 0.128, MESA.z + dz, 0); k.rotation.y = 0.5; } }
  for (const [dx, dz] of [[-0.45, -0.15], [0.48, -0.18]]) { add(scene, new THREE.Mesh(cil(0.24, 0.17, 0.06, 20), toon('#d8b060')), MESA.x + dx, yT + 0.03, MESA.z + dz, 0.012);
    for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(esfera(0.035, 8, 6), uva), MESA.x + dx - 0.08 + (i % 3) * 0.05, yT + 0.09 + (i / 3 | 0) * 0.035, MESA.z + dz + 0.02 * (i % 2), 0.006);
    add(scene, new THREE.Mesh(esfera(0.07, 12, 8), roma), MESA.x + dx + 0.1, yT + 0.11, MESA.z + dz, 0.01); add(scene, new THREE.Mesh(esfera(0.05, 10, 8), figo), MESA.x + dx + 0.02, yT + 0.1, MESA.z + dz + 0.1, 0.008);
    const f = add(scene, new THREE.Mesh(esfera(1, 8, 6), folha), MESA.x + dx - 0.12, yT + 0.08, MESA.z + dz + 0.08, 0.006); f.scale.set(0.07, 0.015, 0.04); }
  { const j = add(scene, new THREE.Mesh(cil(0.07, 0.1, 0.3, 14), toon('#b86a3a')), MESA.x + 1.12, yT + 0.15, MESA.z - 0.25, 0.012); add(scene, new THREE.Mesh(cil(0.045, 0.06, 0.08, 12), toon('#b86a3a')), MESA.x + 1.12, yT + 0.34, MESA.z - 0.25, 0.01); }
  // vasos com plantas nas pontas do terraço
  for (const x of [RX + 0.75, RX + 4.75]) { const G = grupoCen('vaso'); add(G, new THREE.Mesh(cil(0.24, 0.17, 0.5, 12), toon('#c0703a')), x, 0.25, -2.6, 0.015); for (let k = 0; k < 3; k++) add(G, new THREE.Mesh(esfera(0.22, 10, 8), toon(['#5a8a3a', '#4a7a34', '#6a9a4a'][k])), x + (k - 1) * 0.14, 0.68 + (k % 2) * 0.1, -2.6, 0.015); }
  // a MULETA de Lázaro (madeira, com a travessa acolchoada em cima), encostada na parede à esquerda do degrau
  { const m = toon('#9a6a3a'); const h = add(MULETA, new THREE.Mesh(cil(0.025, 0.03, 1.32, 8), m), 0, 0.66, 0, 0.012); const t2 = add(MULETA, new THREE.Mesh(box(0.32, 0.06, 0.07), toon('#c8b08a')), 0, 1.33, 0, 0.012);
    add(MULETA, new THREE.Mesh(cil(0.02, 0.02, 0.2, 6), m), 0, 0.82, 0.03, 0.008).rotation.x = 0.0; }
  CENARIO.push({ g: MULETA, tipo: 'muleta', troncos: [] }); MULETA.position.set(DEGRAU.x - 1.0, 0, -2.62); MULETA.rotation.x = -0.26; MULETA.rotation.z = 0.05;
  morros(RX, -95, 6, 190); aldeia(RX - 26, -60, 1.0, 5); aldeia(RX + 30, -66, 1.0, 5);
  casa(RX - 10.5, -6.0, 4.0, 3.6, 3.0, '#e8d4ac'); casa(RX + 11.5, -6.5, 4.2, 3.8, 3.0, '#efe0c0');
  oliveira(RX - 7.2, -4.2, 1.0); oliveira(RX + 8.2, -4.6, 1.05);
}
const PEDRA_TUMBA = textura('#c4b090', g => { for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '240,228,200' : '110,92,70'},${.18 + rnd(i * 3) * .2})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 14 + rnd(i) * 40, 8 + rnd(i + 1) * 22, rnd(i * 5) * 3, 0, 7); g.fill(); } g.strokeStyle = 'rgba(90,70,50,.5)'; g.lineWidth = 5; for (let i = 0; i < 14; i++) { const x = rnd(i * 9) * 512, y = rnd(i * 11) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 30, y + 20, x + 60 + rnd(i) * 40, y + 6); g.stroke(); } }, 1);
// ——— TÚMULO (x = −200): a rocha do morro com a entrada já FECHADA pela pedra redonda (nada de corpo, nada de detalhe) ———
{ add(scene, new THREE.Mesh(box(80, 0.06, 80), toon('#ffffff', { map: capim('#9aa85a', 30) })), TX, 0, -20, 0);
  const rochaM = toon('#ffffff', { map: pedraTx });
  add(scene, new THREE.Mesh(box(9, 4.2, 4), toon('#ffffff', { map: PEDRA_TUMBA })), TX, 2.1, -6.0, 0.04);
  const mor = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(4.2, 1), toon('#b8a688')), TX, 3.2, -8.5, 0.04); mor.scale.set(1.6, 0.9, 1);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.95, 28), new THREE.MeshBasicMaterial({ color: '#2a1c14' })), TX + 0.2, 1.0, -3.97, 0);
  const pedraR = add(scene, new THREE.Mesh(cil(1.05, 1.05, 0.32, 30), toon('#d8d0c0')), TX + 0.05, 1.05, -3.75, 0.05); pedraR.rotation.x = Math.PI / 2;
  add(scene, new THREE.Mesh(box(3.2, 0.12, 0.6), toon('#a89470')), TX + 0.1, 0.06, -3.5, 0.02);   // o sulco da pedra
  morros(TX, -90, 6, 190); oliveira(TX - 5.5, -3.5, 1.0); oliveira(TX + 6.0, -4.2, 1.05); arbusto(TX - 3.4, -3.2, 1.0); arbusto(TX + 3.6, -3.0, 0.9);
}
// ——— HADES (x = 200): o lado SECO (z > −4), o ABISMO (z de −4 a −12, paredes de rocha que somem no escuro) e o lado VERDE de Abraão (z < −12) ———
const ABISMO = { z0: -4, z1: -12 };
const ABR = [HX + 0.5, -14.2], LZC = [HX + 0.95, -14.85];   // Abraão e Lázaro do outro lado (Lázaro 0,1 m mais longe da câmera dos planos de Abraão: a mão no ombro na frente)
const RH = [HX - 0.6, -2.4];                                 // o rico (a 1,6 m da beira)
const RIACHO = { z: -13.1, w: 0.9 };
let RIO_TX = null, RIO_M = null;
const PEDRINHA = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 0), toon('#e0bc90')), HX, -50, 0, 0.03);   // a pedrinha que cai no abismo ("ninguém atravessa")
const SECO_TX = textura('#94603e', g => {   // chão seco e RACHADO (células fechadas, nunca traços soltos: regra 179), com poeira alaranjada
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '200,120,70' : '30,16,12'},${.08 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(20,10,8,.55)'; g.lineWidth = 4;
  for (let cy = 0; cy < 4; cy++) for (let cx = 0; cx < 4; cx++) { const x0 = cx * 128 + 10 + rnd(cx + cy * 7) * 20, y0 = cy * 128 + 10 + rnd(cx * 3 + cy) * 20, pts = [];
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2, r = 48 + rnd(k + cx * 11 + cy * 5) * 18; pts.push([x0 + 54 + Math.cos(a) * r, y0 + 54 + Math.sin(a) * r]); }
    g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.stroke(); } }, 10);
const PAREDE_TX = textura('#6a4a3a', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '120,70,50' : '10,6,6'},${.12 + rnd(i * 3) * .14})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 13) * 512, 8 + rnd(i) * 40, 4 + rnd(i + 1) * 10); } }, 4);
{ const seco = toon('#ffffff', { map: SECO_TX }), parede = toon('#ffffff', { map: PAREDE_TX });
  add(scene, new THREE.Mesh(box(160, 0.06, 34), seco), HX, 0, 13, 0);                                   // o chão seco (de z −4 a +30)
  add(scene, new THREE.Mesh(box(300, 60, 34), parede), HX, -30.04, 13, 0);                              // a rocha embaixo dele (a parede de cá do abismo)
  add(scene, new THREE.Mesh(box(300, 60, 70), parede), HX, -30.04, -47, 0);                              // a parede de lá
  add(scene, new THREE.Mesh(box(300, 0.1, 8.2), new THREE.MeshBasicMaterial({ color: '#120a08', fog: false })), HX, -26, -8, 0);   // o FUNDO do abismo: escuro (nunca o céu)
  for (const xx of [HX - 96, HX + 96]) add(scene, new THREE.Mesh(elipG(14, 26, 30), toon('#4a2a26')), xx, -4, -8, 0);   // morros que fecham as pontas do vão
  add(scene, new THREE.Mesh(box(160, 0.06, 70), toon('#ffffff', { map: capim('#8ab45a', 40) })), HX, 0, -47, 0);   // o lado verde
  // a borda do abismo: blocos de pedra quebrada nas duas beiradas (a borda se lê como precipício, não como degrau)
  for (let i = 0; i < 22; i++) { const x = HX - 30 + i * 2.8 + rnd(i) * 1.2; for (const [zb, cor] of [[ABISMO.z0 + 0.25, '#4a3026'], [ABISMO.z1 - 0.25, '#6a5a3a']]) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.35 + rnd(i * 3) * 0.25, 0), toon(cor)), x, 0.05, zb, 0.02); m.scale.set(1.4, 0.45, 0.8); m.rotation.y = rnd(i * 5) * 3; } }
  // rochas secas do lado de cá (escuras) e pedras claras + árvores do lado de lá
  for (const [dx, dz, r, i] of [[-4.5, 2.5, 0.5, 1], [3.8, 4.0, 0.45, 2], [-7.5, -1.0, 0.6, 3], [6.5, 0.6, 0.4, 4], [-2.6, 7.5, 0.55, 5], [9.0, 6.0, 0.6, 6]]) { const G = grupoCen('pedra'); const m = add(G, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), toon('#3e2a22')), HX + dx, r * 0.35, dz, 0.03); m.scale.set(1.25, 0.65, 1); m.rotation.y = i; }
  for (let i = 0; i < 9; i++) { const zz = -60 + i * 15; for (const xx of [HX - 72, HX + 72]) add(scene, new THREE.Mesh(elipG(16 + rnd(i * 3 + xx) * 6, 10 + rnd(i * 5) * 6, 12), toon('#4a2a26')), xx + (rnd(i) - 0.5) * 6, -2, zz, 0); }
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(elipG(18 + rnd(i * 7) * 8, 8 + rnd(i * 2) * 5, 12), toon('#4a2a26')), HX - 80 + i * 20, -2, 34 + rnd(i) * 6, 0);   // atrás do lado seco
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(elipG(18 + rnd(i * 9) * 8, 9 + rnd(i * 4) * 5, 12), MORRO_M), HX - 80 + i * 20, -1, -95 - rnd(i) * 10, 0);   // atrás do lado verde
  oliveira(HX + 15.0, -27.0, 1.1); arbusto(HX - 2.0, -18.6, 1.0); arbusto(HX + 3.4, -18.2, 0.9); arbusto(HX - 6.0, -20.0, 1.1);
  // o RIACHO do lado de lá (água clara que CORRE: a textura anda; regras 29/160)
  RIO_TX = textura('#4a9ad8', g => { for (let i = 0; i < 120; i++) { g.strokeStyle = `rgba(230,248,255,${.25 + rnd(i) * .4})`; g.lineWidth = 3 + rnd(i * 3) * 4; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 30, y - 6, x + 60 + rnd(i) * 40, y); g.stroke(); } }, 1);
  RIO_TX.repeat.set(16, 0.5); RIO_M = new THREE.Mesh(new THREE.PlaneGeometry(40, RIACHO.w), toon('#ffffff', { map: RIO_TX, polygonOffset: true, polygonOffsetFactor: -2 })); RIO_M.rotation.x = -Math.PI / 2; RIO_M.position.set(HX, 0.045, RIACHO.z); RIO_M.userData.base = '#4a9ad8'; scene.add(RIO_M);
  for (let i = 0; i < 26; i++) { const x = HX - 9 + i * 0.7 + rnd(i) * 0.3; for (const s of [-1, 1]) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.09 + rnd(i * 3 + s) * 0.06, 0), toon('#d8ccb0')), x, 0.05, RIACHO.z + s * (RIACHO.w / 2 + 0.05), 0.01); m.scale.y = 0.5; } }
}
// o calor DOURADO do lado de Abraão (manchas aditivas grandes, longe, atrás deles): o lado verde fica claro mesmo sob o céu escuro do hades
const HALO_SEIO = (() => { const cv = brilhoCv(255, 214, 140); return Array.from({ length: 5 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(cv, 0)); m.visible = false; m.renderOrder = -5; scene.add(m); return m; }); })();
function haloSeio(o) { [[HX - 30, 14, -90, 70], [HX + 25, 12, -80, 60], [HX - 2, 8, -55, 46], [HX + 60, 10, -60, 50], [HX - 70, 10, -70, 55]].forEach(([x, y, z, s], i) => { const m = HALO_SEIO[i]; m.visible = o > 0.01; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, s * 0.55, 1); m.material.opacity = o; }); }
// ——— CÉU dos anjos (x = 400): o campo lá embaixo ———
{ add(scene, new THREE.Mesh(box(160, 0.06, 160), toon('#ffffff', { map: capim('#9ab060', 40) })), NX, 0, -30, 0);
  morros(NX, -90, 6, 190); oliveira(NX - 9.0, -14.0, 1.1); oliveira(NX + 10.0, -16.0, 1.05);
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
// ——— [092] os CÃES (3D toon, feitos com as peças do lobo de 087: o mesmo corpo, as mesmas pernas): pelo castanho e caramelo, orelhas CAÍDAS, focinho curto.
//     Mansos: só andam e se DEITAM de lado para a câmera (de perfil: regra 186), longe do corpo de Lázaro (nada de lamber: pedido de conteúdo) ———
function mkCao(cor, claro) {
  const G = new THREE.Group(); scene.add(G);
  const c1 = toon(cor), c2 = toon(claro), esc = toon('#2a1c18');
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.4, 20), SOMBRA_MAT); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.1, 0.45, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  add(corpo, new THREE.Mesh(esfera(1, 20, 14), c1), 0, 0.5, 0, 0.025).scale.set(0.4, 0.19, 0.18);
  add(corpo, new THREE.Mesh(esfera(1, 16, 10), c2), 0.05, 0.44, 0, 0).scale.set(0.3, 0.12, 0.16);
  add(corpo, new THREE.Mesh(esfera(1, 16, 12), c1), 0.28, 0.56, 0, 0.02).scale.set(0.18, 0.18, 0.16);
  const pernas = [];
  for (const [dx, dz] of [[-.24, .08], [-.24, -.08], [.24, .08], [.24, -.08]]) { const p = new THREE.Group(); p.position.set(dx, 0.44, dz); G.add(p);
    add(p, new THREE.Mesh(cil(.045, .038, .4, 8), c1), 0, -0.2, 0, 0.01); add(p, new THREE.Mesh(esfera(.056, 12, 10), c2), 0.01, -0.4, 0, 0.007).scale.set(1.15, 0.95, 1.1); /* pata REDONDA (cobre a ponta da perna) */ pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.44, 0.7, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.15, 16, 12), c1), 0, 0, 0, 0.014);
  const foc = add(Hd, new THREE.Mesh(cil(0.06, 0.09, 0.16, 12), c2), 0.14, -0.04, 0, 0.01); foc.rotation.z = -Math.PI / 2;
  add(Hd, new THREE.Mesh(esfera(.04, 8, 6), esc), 0.23, -0.025, 0, 0.007);
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 10, 8), toon(cor === '#a8784a' ? '#7a5030' : '#8a6a40')), -0.04, 0.02, s * 0.13, 0.01); o.scale.set(0.06, 0.12, 0.035); o.rotation.x = s * 0.25;   // a orelha CAÍDA
    add(Hd, new THREE.Mesh(esfera(.034, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff6e0' })), 0.1, 0.05, s * 0.075, 0.007);
    add(Hd, new THREE.Mesh(esfera(.02, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.123, 0.048, s * 0.083, 0);
  }
  const rabo = new THREE.Group(); rabo.position.set(-0.38, 0.56, 0); G.add(rabo);
  add(rabo, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(-0.12, 0.04, 0), V3(-0.24, 0.02, 0), V3(-0.3, -0.08, 0)]), 12, 0.04, 8, false), c1), 0, 0, 0, 0.01);
  G.visible = false; return { G, H: Hd, pernas, corpo, rabo };
}
const CAES = [mkCao('#a8784a', '#ecd6b0'), mkCao('#c89a5a', '#f4e4c4')];
// k = 0 em pé … 1 deitado (a transição é animada: regra 2); walk = fase do passo (só em pé); ry = 0 olha para +x
let _caes = [];
function cao(C, x, z, ry, t, { k = 1, walk = null, s = 0.85 } = {}) {
  C.G.visible = true; C.G.position.set(x, 0, z); C.G.rotation.set(0, ry, 0); C.G.scale.setScalar(s); k = clamp(k);
  const pul = walk === null ? 0 : Math.abs(Math.sin(walk)) * 0.02 * (1 - k);
  C.corpo.position.y = -0.27 * k + pul;
  C.pernas.forEach((p, i) => { const fr = i >= 2; p.position.y = lerp(0.44, fr ? 0.1 : 0.12, k);
    p.rotation.z = lerp(walk === null ? 0 : Math.sin(walk + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.45, Math.PI / 2 * (fr ? 1 : 0.92), k);   // deitado como ESFINGE: as da frente esticadas para a frente, as de trás dobradas por baixo
    p.scale.y = lerp(1, fr ? 0.8 : 0.5, k); p.position.x = fr ? 0.24 + 0.04 * k : -0.24 + 0.02 * k; });
  C.H.position.set(0.44 + 0.02 * k, 0.7 - 0.2 * k + pul, 0); C.H.rotation.set(0, 0, 0.05 * k + Math.sin(t * 1.1 + x) * 0.03);   // a cabeça ERGUIDA (vivo, calmo)
  C.rabo.position.y = 0.56 - 0.3 * k; C.rabo.rotation.z = Math.sin(t * (walk === null ? 1.6 : 6) + x) * 0.15 - 0.4 * k;
  C.G.updateMatrixWorld(true); _caes.push({ C, k }); }
// ——— [092] ELENCO: o RICO (púrpura, o linho branco na barra, turbante, colar de ouro; no hades o MESMO manto, sem o colar), LÁZARO (túnica de saco REMENDADA, magro e
//     abatido; depois, consolado, o MESMO rosto e cabelo com a túnica clara), ABRAÃO (velho, barba branca, manto azul), os CINCO IRMÃOS do rico (i1 e i2 são os convidados
//     do banquete), quem passa na rua (p1, p2), os dois servos no túmulo (s1, s2) e os dois ANJOS (silhuetas de luz sem rosto, com asas de pena) ———
const ELENCO = {
  rico: { pele: '#e2b48c', manto: '#6e2a8e', barra: '#f6f1e6', faixa: '#f2c230', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#f6f1e6', turbante2: '#6e2a8e' },
  ricoH: { pele: '#e2b48c', manto: '#6e2a8e', barra: '#f6f1e6', faixa: '#f2c230', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#f6f1e6', turbante2: '#6e2a8e' },
  lazaro: { pele: '#c48e64', manto: '#a08a68', faixa: '#6a5038', cabelo: '#3a2a1e', estilo: 'curto', barba: '#3a2a1e', saco: true },
  lazaroC: { pele: '#c48e64', manto: '#efe6d2', barra: '#c8a060', faixa: '#c8a060', cabelo: '#3a2a1e', estilo: 'curto', barba: '#3a2a1e' },
  abraao: { pele: '#d9a87e', manto: '#3a6a8a', barra: '#e8d8b0', faixa: '#e8d8b0', cabelo: '#e8e4dc', estilo: 'longo', barba: '#f0ece4', rugas: true },
  i1: { pele: '#e2b48c', manto: '#8a2a4a', faixa: '#f2c230', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#f2e6c8', turbante2: '#8a2a4a' },
  i2: { pele: '#d9a87e', manto: '#2a4a8a', faixa: '#f2c230', cabelo: '#1e1612', estilo: 'curto', turbante: '#f2c230', turbante2: '#2a4a8a' },
  i3: { pele: '#e2b48c', manto: '#3a6a3a', faixa: '#f2c230', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  i4: { pele: '#d0a07a', manto: '#b0702a', faixa: '#6a2a8a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#f6f1e6', turbante2: '#b0702a' },
  i5: { pele: '#e2b48c', manto: '#5a3a7a', faixa: '#f2c230', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  p1: { pele: '#c8905e', manto: '#6a7a4a', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  p2: { pele: '#d9a87e', manto: '#4a6a8a', faixa: '#e6d3b0', cabelo: '#4a2c1a', estilo: 'curto', turbante: '#e8dcc0', turbante2: '#4a6a8a' },
  s1: { pele: '#b98a62', manto: '#7a6a5a', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  s2: { pele: '#d0a07a', manto: '#5a5a6a', faixa: '#e8dcc0', cabelo: '#2a1d16', estilo: 'curto' },
  anjo1: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  anjo2: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
};
const DISC = [];   // (nesta história ninguém anda descalço por regra de figurino)
const IRM = ['i1', 'i2', 'i3', 'i4', 'i5'], ANJOS = ['anjo1', 'anjo2'];
const HD = { rico: 2.4, ricoH: 2.4, lazaro: 2.4, lazaroC: 2.2, abraao: 2.4, i1: 1.6, i2: 1.6, i3: 1.6, i4: 1.6, i5: 1.6, anjo1: 1.4, anjo2: 1.4 };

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
  Object.assign(_pose[k], { palmasK: p.palmasK === undefined ? 1 : p.palmasK, cajado: !!p.cajado, desc: !!p.pesDescalcos, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura || p.carta), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu, marcas: !!(p.manchas || p.sujo || p.curativo || p.machucado), ch: p.chao ? 1 : 0 });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 }, sd).mao; return poseCartao(k, u, v); });   // [064] mãos no mundo (AUDIT: mão de outro no rosto)
}
// [064] posição do ombro, cotovelo e mão no cartão para um jogo de ângulos (a mesma geometria do toon2.js)
function bracoPos(p, side, desc = 0) { const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
  const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120; return { sh: [sx, 455 + desc], cot: [ex, ey + desc], mao: [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120 + desc] }; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0) + 330 * (po.aj ? 0 : po.ch || 0) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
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
  [1.52, 1.84, ['rico']],                              // "tinha um rico"
  [13.64, 14.32, ['lazaro']],                          // "tava lá o lázaro"
  [27.84, 28.72, ['lazaroC', 'anjo1', 'anjo2']],       // "é levado pelos anjos"
  [29.40, 29.92, ['abraao']],                          // "pra perto de abraão"
  [35.04, 36.72, ['abraao', 'lazaroC']],               // "abraão com lázaro do lado"
  [42.92, 43.20, ['abraao']],                          // "e abraão corta"
  [51.36, 51.76, ['ricoH']],                           // "o rico, desesperado"
  [54.08, 55.20, ['i1', 'i2', 'i3', 'i4', 'i5']],      // "os cinco irmãos"
  [56.84, 57.12, ['abraao']],                          // "e abraão fala"
  [60.68, 60.80, ['ricoH']],                           // "aí o rico insiste"
  [65.28, 65.68, ['abraao']],                          // "e abraão solta a frase"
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
  for (const [k] of vis) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180, desce = 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0) + 330 * (po.aj ? 0 : po.ch || 0);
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
  if (!_abraco && !_dar) { const ms = vis.map(([k]) => [k, (_maos[k] || []).filter((_, i) => !(_ombro && _ombro.quem === k && (i ? 1 : -1) === _ombro.sd)).filter((_, i) => !(_segura.filter(sg => sg.dono === k).length >= 2 && _segura.some(sg => sg.dono === k && sg.sd === (i ? 1 : -1))))]);   /* [v82 rev · regra 121] só fica de fora a mão que segura um adereço ENTRE as duas mãos da mesma pessoa */ for (let i = 0; i < ms.length; i++) for (let j = i + 1; j < ms.length; j++) for (const A of ms[i][1]) for (const Bm of ms[j][1]) {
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
  auditoria092(res, vis);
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

const SEED = { rico: 1, ricoH: 1, lazaro: 3, lazaroC: 3, abraao: 5, i1: 7, i2: 9, i3: 11, i4: 13, i5: 17, p1: 19, p2: 23, s1: 29, s2: 31, anjo1: 37, anjo2: 41 };
// ——— [092 · regra 111] TABELA DE LUMINÂNCIA por ambiente (brilho médio do quadro, medido no render pela AUDIT; vizinhos no tempo com |Δ| ≤ 25):
//     casa (tarde clara) ~125 · casa ao entardecer ~115 · túmulo ao crepúsculo ~110 · céu dos anjos ~120 · lado de Abraão ~125 · hades ~100 · lembrança dourada ~125.
//     Céus SEMPRE da mesma família entre o alto e o horizonte (regras 23/54/67): azul → azul-claro; roxo → laranja; terracota → creme ———
Object.assign(AMB, {
  casa: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.1, kc: '#fff0d4', ki: 0.95, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  casaTarde: { top: '#3a64b0', hor: '#a8c4e4', hs: '#ffdcb4', hg: '#5a4a40', hi: 0.88, kc: '#ffb070', ki: 0.74, luz: '#f2d8bc', fog: '#c8c0b8', nuv: '#ffe0c0' },
  tumba: { top: '#6a4a8a', hor: '#f0a070', hs: '#ffd8b0', hg: '#5a4a48', hi: 1.3, kc: '#ffa868', ki: 1.1, luz: '#f4d8c4', fog: '#a07868', nuv: '#f0a080' },
  hades: { top: '#a05878', hor: '#fcb46c', hs: '#ffdcb8', hg: '#7a4a32', hi: 2.75, kc: '#ffbc80', ki: 2.0, luz: '#fff0e0', fog: '#5a3024', nuv: '#5a3030' },
  seio: { top: '#3f7fd0', hor: '#c4d8e6', hs: '#fff0d8', hg: '#6a7a40', hi: 0.58, kc: '#ffe4b0', ki: 0.48, luz: '#ece0ce', fog: '#e0d8b8', nuv: '#fff4e0' },
  anjos: { top: '#a85a48', hor: '#f4c890', hs: '#ffe8c8', hg: '#6a5a48', hi: 1.1, kc: '#ffd8a0', ki: 0.9, luz: '#fff0e0', fog: '#e8c8a0', nuv: '#ffe8d0' },
  lembra: { top: '#c0904c', hor: '#f0d8a0', hs: '#fff0d0', hg: '#8a7450', hi: 1.0, kc: '#ffe0a8', ki: 0.8, luz: '#fff0d8', fog: '#e8d0a0', nuv: '#fff4e0' },
});
// palavras-chave e instantes de AÇÃO (regras 66/108/122/158/172): NUNCA pisca dentro de [início − 0,3; fim + 0,3] de qualquer palavra de 4+ letras
//   (mais "vê", "não", "dá", "dia", "fim", "dor"), nem a ±0,3 s de um instante de AÇÃO, nem nos primeiros 0,2 s de um plano
const KEYS_I = [[0.08, 0.32], [0.4, 0.88], [1.12, 1.28], [1.52, 1.84], [2.04, 2.32], [2.6, 2.72], [3.04, 3.64], [3.76, 4.32], [4.56, 4.8], [4.88, 5.8], [6.36, 6.8], [6.96, 7.2], [7.28, 7.6], [8.08, 8.24], [8.48, 8.72], [8.8, 8.96], [9.16, 9.6], [9.68, 10.4], [10.88, 11.12], [11.41, 11.76], [11.92, 12.32], [12.56, 13.12], [13.16, 13.36], [13.64, 14.32], [14.48, 14.72], [14.96, 15.52], [15.64, 16.08], [16.36, 17.04], [17.16, 17.6], [17.84, 18.32], [18.52, 18.72], [19.0, 19.28], [19.88, 20.08], [20.16, 20.72], [21.28, 21.6], [21.68, 22.64], [23.12, 23.44], [23.48, 23.68], [23.76, 23.92], [24.16, 25.0], [25.8, 25.92], [26.2, 26.4], [26.52, 27.2], [27.28, 27.68], [27.84, 28.08], [28.16, 28.4], [28.48, 28.72], [28.96, 29.2], [29.4, 29.92], [30.32, 30.56], [30.75, 31.68], [32.0, 32.32], [32.56, 33.04], [33.2, 33.92], [34.4, 34.48], [34.8, 35.0], [35.04, 35.44], [35.76, 36.16], [36.28, 36.72], [37.32, 37.6], [37.92, 38.64], [39.04, 39.44], [39.56, 39.68], [39.76, 40.08], [40.16, 40.32], [40.48, 40.61], [40.8, 41.04], [41.28, 41.6], [41.68, 41.84], [41.92, 42.72], [42.92, 43.2], [43.28, 44.0], [44.04, 44.24], [44.28, 44.88], [44.96, 45.2], [45.64, 46.16], [46.56, 46.72], [47.0, 47.64], [47.92, 48.08], [48.4, 48.72], [48.8, 49.36], [49.52, 49.8], [49.84, 50.56], [51.36, 51.76], [51.88, 52.88], [52.92, 53.12], [53.16, 53.36], [53.44, 53.6], [53.68, 53.92], [54.08, 54.24], [54.32, 55.2], [55.28, 55.44], [55.48, 55.68], [55.84, 56.64], [56.84, 57.12], [57.16, 57.52], [57.84, 58.0], [58.4, 58.88], [59.2, 59.84], [60.68, 60.8], [60.92, 61.36], [61.76, 62.16], [62.48, 62.72], [62.84, 63.04], [63.28, 63.6], [63.64, 63.84], [64.08, 65.12], [65.28, 65.68], [65.8, 65.97], [66.12, 66.4], [66.64, 66.8], [66.96, 68.0], [68.2, 68.4], [68.52, 68.72], [70.4, 70.64], [70.72, 71.44], [71.68, 72.8], [73.04, 73.52], [73.6, 73.76], [73.84, 74.0], [74.12, 74.56], [74.72, 75.04], [75.28, 75.52], [75.6, 75.76], [75.92, 76.08], [76.12, 76.64], [76.88, 77.44], [77.88, 78.08], [78.2, 78.48], [78.6, 78.8], [78.96, 79.28], [79.36, 79.52], [79.68, 79.92], [80.52, 80.88], [80.96, 81.68]];
// instantes de AÇÃO (pouso da mão, chegada, toque, troca de rosto)
const KEYS = KEYS_I.map(x => x[0]), ACOES = [2.75, 4.9, 9.0, 16.2, 17.6, 21.0, 24.4, 25.7, 27.05, 29.75, 31.98, 33.8, 34.75, 37.8, 41.6, 44.5, 45.4, 48.6, 51.4, 55.9, 60.7, 61.3, 62.4, 67.6, 68.9, 76.8, 78.5];
const CORTES = [0, 1.84, 3.70, 5.92, 8.04, 10.56, 14.40, 18.36, 19.50, 22.68, 25.30, 26.45, 27.70, 28.92, 30.02, 31.70, 34.18, 35.02, 37.00, 40.12, 41.08, 42.74, 44.92, 46.20,
  47.70, 50.90, 52.90, 55.24, 56.66, 60.10, 61.56, 63.62, 65.16, 68.02, 69.96, 72.84, 75.18, 78.90];
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
const DIR = { passa: 1 };   // [regra 104] quem passa por Lázaro sem ajudar (e o rico na lembrança) vai sempre para a DIREITA da tela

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
const MX = -900;   // (as estrelas da 087 ficam longe e escondidas)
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

// ═════════ [092] as ASAS dos anjos (de 089-sonho-jacob, que veio de 073: asa de PENA, regra 79; só o par de cima, aberto para os lados, atrás do cartão). Filhas do cartão ═════════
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

// ═════════ [092] posições, poses e adereços ═════════
const RF = [RX + 0.6, -1.0];                                            // o rico na frente da casa (apresentação)
const RB = [MESA.x, -2.15];                                             // o rico atrás da mesa do banquete
const IRM_P = { i1: [MESA.x - 1.24, -2.1], i2: [MESA.x - 0.62, -2.1], i3: [MESA.x, -2.1], i4: [MESA.x + 0.62, -2.1], i5: [MESA.x + 1.24, -2.1] };   // em fila, 0,62 m entre eles (as mãos a ≥ 8% da largura: regra 121)   // os cinco, em arco atrás da mesa (0,6 m entre eles)
const CONV = { i1: [MESA.x - 1.0, -2.05], i2: [MESA.x + 1.0, -2.05] };   // os dois convidados do banquete (i1 e i2), dos lados do rico
const RE = [HX - 0.6, -3.35];                                           // o rico na BEIRA do abismo
const ABR2 = [HX - 0.8, -14.0];                                         // Abraão um passo à frente, sozinho, mostrando o rolo
const CAO_L = [LZ[0] + 0.08, -1.08], CAO_R = [LZ[0] + 0.8, -1.62];   // dois cães pequenos deitados na frente dele, de perfil (focinho a ≥ 0,6 m dele e da tigela)   // deitados à FRENTE dele, de perfil, longe do corpo e da tigela (nada de lamber nem de comer da tigela)   // deitados um pouco à FRENTE dele, dos dois lados (focinho a ≥ 0,6 m)      // os cães deitados dos dois lados de Lázaro (focinho a ≥ 0,6 m dele)
const tuDe = (Bp, k) => ({ ...angMix(SOLTO_O, Bp, k), ...(k > 0.5 && Bp.concha ? { concha: Bp.concha } : {}) });
const FRUTA = { ...SOLTO_O, ...ikBaixo(1, 352, 560), fruta: 'd' };     // uma fruta na mão direita, na frente do peito (cotovelo colado)
const FRUTA_I = { ...SOLTO_O, ...ikRamo(1, 345, 510, 1), fruta: 'd' };   // os irmãos: a fruta na direita, a esquerda junto ao corpo (mãos longe das dos vizinhos: regra 121)
const NAO_E = { ...SOLTO_O, ...ikG(-1, 238, 588), palmas: 'e' };   // abaixo da BARBA longa (v 588: a ponta dos dedos fica abaixo da barba)        // [regra 3] Abraão: "não" com a palma ESQUERDA à frente do peito (a direita fica no ombro de Lázaro)
const naoE = k => { const P = gesto(NAO_E, k); return { armL: P.armL, bendL: P.bendL, ...(k > 0.5 ? { palmas: 'e' } : {}) }; };
const TU_AE = { ...SOLTO_O, ...ikBaixo(-1, 118, 548), concha: 'e' };     // Abraão fala para o rico (à ESQUERDA da tela): a palma esquerda para cima, estendida
const cartaPose = (ab, v = 540, du = 0) => { const w = lerp(18, 64, ab); return { ...ikRamo(-1, 300 - w + du, v, -1), ...ikRamo(1, 300 + w + du, v, 1) }; };   // (de 076) o rolo FECHADO no peito
const QZ = { ...SOLTO_O, ...ikRamo(1, 326, 440, 1), bracoFrente: 'd' };   // o rico: a mão na GARGANTA (sede), o cotovelo abaixo do ombro (regra 3)
// Lázaro SENTADO no degrau: as mãos no colo, os cotovelos junto ao corpo (regras 4/100); pede com a palma direita para cima (regras 32/58)
const LZ_COLO = { ...ikRamo(-1, 268, 650, -1), ...ikRamo(1, 332, 650, 1) };
const LZ_PEDE = { ...ikRamo(-1, 268, 650, -1), ...ikBaixo(1, 470, 600), concha: 'd' };
const pedeLz = k => ({ ...reta(LZ_COLO, LZ_PEDE, k), ...(k > 0.5 ? { concha: 'd' } : {}) });
const lazaroSentado = (p = {}) => ({ chao: true, lean: 4, e: 'abatido', ...LZ_COLO, ...p });   // "largado no chão" (p.chao de 033: pernas cruzadas, a roda da túnica no chão = o marcador da regra 53), curvado   // a tigela VAZIA na frente dos pés (fome), o corpo curvado
// a TIGELA vazia 3D (só no plano do degrau vazio, no MESMO lugar da tigela desenhada) e o ROLO 3D na mesa dos irmãos ("o que já têm")
const TIGELA3 = (() => { const G = new THREE.Group(); scene.add(G); add(G, new THREE.Mesh(cil(0.18, 0.12, 0.08, 18, 1), toon('#7a4a2a')), 0, 0.04, 0, 0.012); G.visible = false; G.position.set(LZ[0], 0, LZ[1] + 0.5); return G; })();   // a tigela VAZIA no chão, na frente dele (fome)
const ROLO3 = (() => { const G = new THREE.Group(); scene.add(G); const perg = toon('#f2e2b8'), mad = toon('#8a5a2a');
  for (const s of [-1, 1]) { add(G, new THREE.Mesh(cil(0.075, 0.075, 0.5, 16), perg), s * 0.075, 0, 0, 0.012).rotation.x = Math.PI / 2; for (const e of [-1, 1]) add(G, new THREE.Mesh(esfera(0.045, 10, 8), mad), s * 0.075, 0, e * 0.29, 0.01); }
  add(G, new THREE.Mesh(box(0.006, 0.16, 0.04), toon('#b8402a')), 0, 0, 0, 0); G.visible = false; return G; })();
// as MIGALHAS caem uma atrás da outra da beirada da mesa (um fio contínuo de 18,45 a 19,4: sempre há migalha no ar na palavra), e param no chão
function migalhasFio(t, t0, P0) { _migReg = []; MIGALHAS.forEach((m, i) => { const ti = t0 + i * 0.062, a = t - ti; if (a < 0) return; const dx = (rnd(i) - 0.5) * 0.3, dz = 0.05 + rnd(i * 3) * 0.18, tf = Math.sqrt((P0.y - 0.02) / 4.9), k = Math.min(1, a / tf);
  m.visible = true; m.position.set(P0.x + dx, Math.max(0.02, P0.y - 4.9 * a * a), P0.z + dz * k); m.rotation.set(i + a * 6, i * 2, i * 3); _migReg.push(m); }); }
// [v93 rev] o ROLO do plano 36 é o mesmo do 30 (desenhado no traço dos cartões): duas varas de madeira com os puxadores e a folha meio aberta, EM BRANCO, cor de pergaminho
//   (contraste com a toalha branca: luminância ~190 contra ~240 e matiz amarelado)
function desenhaRolo(g) { const varaX = [40, 220], top = 30, bot = 290;
  g.beginPath(); g.moveTo(varaX[0], top + 26); g.lineTo(varaX[1], top + 26); g.lineTo(varaX[1], bot - 26); g.lineTo(varaX[0], bot - 26); g.closePath();
  const gr = g.createLinearGradient(0, top, 0, bot); gr.addColorStop(0, '#e8c47c'); gr.addColorStop(1, '#d8ac5e'); g.fillStyle = gr; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  for (const x of varaX) { g.beginPath(); g.roundRect(x - 17, top + 10, 34, bot - top - 20, 14); g.fillStyle = '#e2cc98'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
    for (const y of [top, bot]) { g.beginPath(); g.roundRect(x - 11, y - 11, 22, 22, 6); g.fillStyle = '#8a5a2a'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); } } }
const ROLO_D = mkAdereco(260, 320, desenhaRolo, 0.00125);   // 0,33 m × 0,40 m
const ROLO3_P = V3(MESA.x - 0.93, MESA_Y + 0.115, MESA.z + 0.28);   // DEITADO na mesa, entre os dois irmãos, esquecido (abaixo de qualquer rosto)
MIGALHAS.forEach((m, i) => { m.material.color.set(i % 3 ? '#c8823a' : '#a8642a'); m.scale.setScalar(0.9); });   // migalhas de CASCA (castanhas): contraste com o piso claro (regra 42)
// ═════════ [092] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…) ═════════
let _caoAnda = false, _hades = false, _abismoPlano = false;
function auditoria092(res, vis) {
  // (R193a · regra 193) ROSTO COBERTO entre QUAISQUER dois cartões visíveis (não só os nomeados nem só os grupos): o rosto de quem está atrás (círculo do rosto)
  //   não pode cair na cabeça de quem está na frente, CONTANDO o turbante/capuz (círculo maior, mais alto) — a mesma conta do bloco [085]
  { const pc = (k, dv, r) => { const F = rostoCartao(k, 0, dv), q = proj(F.x, F.y, F.z), m = cards[k].m, an = yawDe(m), G = F.clone().add(V3(r * m.scale.x * Math.cos(an), 0, -r * m.scale.x * Math.sin(an))), qg = proj(G.x, G.y, G.z); return [q, Math.hypot((qg[0] - q[0]) * W / 2, (qg[1] - q[1]) * H / 2)]; };
    for (const [a] of vis) for (const [b] of vis) { if (a === b) continue; const da = cam.position.distanceTo(cards[a].m.position), db = cam.position.distanceTo(cards[b].m.position); if (da >= db) continue;
      const [qa, ra] = pc(a, -40, 0.27), [qb, rb] = pc(b, 10, 0.16); if (qa[2] >= 1 || qb[2] >= 1) continue; const d = Math.hypot((qa[0] - qb[0]) * W / 2, (qa[1] - qb[1]) * H / 2);
      if (d < ra + rb) res.caixas.push(`ROSTO de ${b} coberto pela cabeça/turbante de ${a} (${d.toFixed(0)} px < ${(ra + rb).toFixed(0)}) [regra 193]`);
      // [092 revisão] a CABEÇA INTEIRA de quem está na frente (orelhas incluídas: raio 0,30 m no rosto) não encosta nas BOCHECHAS de quem está atrás (raio 0,22 m): orelha ou bochecha cobertas reprovam
      const [qa2, ra2] = pc(a, 0, 0.30), [qb2, rb2] = pc(b, 0, 0.22), d2 = Math.hypot((qa2[0] - qb2[0]) * W / 2, (qa2[1] - qb2[1]) * H / 2);
      if (d2 < ra2 + rb2) res.caixas.push(`ROSTO de ${b}: bochecha/orelha coberta pela cabeça de ${a} (${d2.toFixed(0)} px < ${(ra2 + rb2).toFixed(0)}) [regra 193]`); } }
  // (R193b · regra 193) o rosto de TODO cartão visível vai para a medida de rosto clareado (window.AUDIT compara com e sem os brilhos: > +25% = ERRO), e nenhum cartão fica translúcido
  res.todos = [];
  for (const [k, c] of vis) { if ((_pose[k] || {}).luz) continue; const s = c.m.scale.x, Fw = rostoCartao(k), F = proj(Fw.x, Fw.y, Fw.z), dF = cam.position.distanceTo(c.m.position);
    if (F[2] < 1) res.todos.push({ k, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    const op = c.m.material.opacity; if (op < 0.95 || (c.m.material.transparent && c.m.material.alphaTest < 0.01)) res.caixas.push(`${k} TRANSLÚCIDO (opacidade ${op.toFixed(2)}) [regra 193]`); }
  // (B3 · regras 3/183, de 087) a PALMA aberta nunca entra na cabeça nem na BARBA do próprio personagem
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.palmas || !po.arms) continue; const T0 = poseCartao(k, 300, 448), T1 = poseCartao(k, 300, 548), m3 = Math.abs(proj(T0.x, T0.y, T0.z)[1] - proj(T1.x, T1.y, T1.z)[1]) / 2, px3 = 0.03 / Math.max(1e-6, m3) * 100;
    for (const sd of [-1, 1]) { if (!(po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd'))) continue; const [u, v] = bracoPos(po.arms, sd).mao, vt = v - 64 * (po.palmasK ?? 1), lim = ELENCO[k].barba ? 448 + px3 : 430;
      if (Math.abs(u - 300) < 165 && vt < lim) { res.caixas.push(`PALMA de ${k} na cabeça/barba (ponta dos dedos em v ${vt.toFixed(0)} < ${lim.toFixed(0)})`); break; } } }
  // (R1 · regras 1/53) SENTADO NO CHÃO (p.chao) só com câmera ALTA: y − alvo.y ≥ 1,2 (o marcador da regra 53 é a roda da túnica no chão, desenhada pelo p.chao)
  for (const [k] of vis) if ((_pose[k] || {}).ch && cam.position.y - _alvo.y < 1.2) res.caixas.push(`${k} NO CHÃO com câmera baixa (y − alvo ${(cam.position.y - _alvo.y).toFixed(2)} < 1,2)`);
  // (L1 · conteúdo) LÁZARO sem feridas, sem sangue, sem manchas nem curativo (o doente se lê pela roupa remendada, a postura, o rosto e a muleta); e ninguém com marcas
  for (const [k] of vis) if ((_pose[k] || {}).marcas) res.caixas.push(`${k} com MARCAS no corpo (manchas/curativo: nada de ferida na tela)`);
  // (L2 · conteúdo) Lázaro DOENTE na terra: a túnica de saco remendada, curvado (lean ≥ 3), rosto abatido ou triste; e a morte SUAVE: nunca caído (lean ≤ 8)
  if (cards.lazaro.m.visible) { const po = _pose.lazaro || {}; if ((po.lean || 0) < 3) res.caixas.push('LÁZARO ereto demais (o doente se lê pela postura curvada: lean ≥ 3)');
    if ((po.lean || 0) > 8) res.caixas.push(`LÁZARO inclinado ${po.lean.toFixed(0)}° (> 8: parece corpo caído)`);
    if (['alegre', 'falaAlegre', 'happy', 'ri', 'serenoSorri'].includes(po.e)) res.caixas.push(`LÁZARO sorri ('${po.e}') na porta do rico`); }
  // (C0 · revisão v93) os CÃES entram na checagem de corte (regras 6/52/156): inteiros e a ≥ 5% das bordas, ou totalmente fora do quadro
  // (C1 · conteúdo, regra 186) os CÃES: de perfil (|cos| ≤ 0,85), DEITADOS (k ≥ 0,98, fora do trecho em que um deles chega andando), o focinho a ≥ 0,6 m de Lázaro
  //   e nenhum cão cobrindo o rosto ou o corpo de Lázaro na tela
  for (const { C } of _caes) { if (!visivel(C.G)) continue; const c = caixaTela([C.corpo, C.H, C.rabo, ...C.pernas]);   /* o corpo do cão (a sombra no chão não conta) */ if (!c) continue; const fora = c.x1 < -1 || c.x0 > 1 || c.y1 < -1 || c.y0 > 1;
    if (!fora && (c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9 || c.atras)) res.caixas.push(`CÃO cortado ou a menos de 5% da borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)})`); }
  for (const { C, k } of _caes) { if (!visivel(C.G)) continue; const fw = V3(1, 0, 0).applyQuaternion(C.G.quaternion), v = cam.position.clone().sub(C.G.position).setY(0).normalize(), c = Math.abs(fw.dot(v));
    if (c > 0.85) res.caixas.push(`CÃO de frente ou de costas (|cos| ${c.toFixed(2)} > 0,85: perde a silhueta)`);
    if (k < 0.98 && !_caoAnda) res.caixas.push(`CÃO em pé (k ${k.toFixed(2)}): os cães ficam deitados, mansos`);
    for (const lz of ['lazaro', 'lazaroC']) { if (!cards[lz].m.visible) continue; const Hd = C.H.getWorldPosition(new THREE.Vector3()), P = cards[lz].m.position, d = Math.hypot(Hd.x - P.x, Hd.z - P.z);
      if (d < 0.6) res.caixas.push(`CÃO com o focinho a ${d.toFixed(2)} m de ${lz} (< 0,6: nada de lamber)`);
      const cc = caixaTela([C.G]), F = rostoCartao(lz), qf = proj(F.x, F.y, F.z); if (cc && qf[0] > cc.x0 && qf[0] < cc.x1 && qf[1] > cc.y0 && qf[1] < cc.y1) res.caixas.push(`CÃO cobre o rosto de ${lz} na tela`); } }
  // (T1 · conteúdo) TORMENTO sem fogo nem dor física: no hades nenhum brilho quente (pool 'q') a menos de 1,5 m do rico, nenhuma chama, e o rosto do rico nunca de grito/choro de dor
  if (_hades && cards.ricoH.m.visible) { const P = cards.ricoH.m.position; for (const m of POOLS.q) if (m.visible && m.material.opacity > 0.03 && Math.hypot(m.position.x - P.x, m.position.z - P.z) < 1.5) { res.caixas.push('FOGO/brilho quente junto do rico no tormento'); break; }
    if (['grita', 'chora', 'falaChora', 'panico', 'bravo'].includes((_pose.ricoH || {}).e)) res.caixas.push(`RICO com rosto de dor física ('${_pose.ricoH.e}') no tormento`); }
  // (A1 · regras 79/186, de 089) ANJOS: as DUAS asas de pena à vista; se está no _foco, as pontas das asas dentro do quadro;
  //   nenhum cartão fica, na tela, logo ACIMA da cabeça de outro (o pé de um a menos de 25% da altura acima do topo da cabeça do outro e a menos de meia cabeça de lado)
  for (const k of ANJOS) { if (!cards[k].m.visible) continue; const A = ASAS[k]; if (!A || A.some(a => !visivel(a.m))) res.caixas.push(`ANJO ${k} sem as asas`);
    if (_foco.includes(k)) { const fora = pontasAsas(k).filter(P => { const q = proj(P.x, P.y, P.z); return q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1; }).length; if (fora) res.caixas.push(`ANJO ${k}: ${fora} ponta(s) de asa fora do quadro`); } }
  { const vs = vis.map(([k]) => k);
    for (const a of vs) for (const b of vs) { if (a === b) continue; const Pa = cards[a].m.position, qa = proj(Pa.x, Pa.y, Pa.z), Tb = topoCartao(b), qb = proj(Tb.x, Tb.y, Tb.z), Fb = rostoCartao(b),
        E = Fb.clone().add(V3(0.3 * cards[b].m.scale.x * Math.cos(yawDe(cards[b].m)), 0, -0.3 * cards[b].m.scale.x * Math.sin(yawDe(cards[b].m)))), qf = proj(Fb.x, Fb.y, Fb.z), qe = proj(E.x, E.y, E.z), meia = Math.abs(qe[0] - qf[0]);
      if (qa[1] > qb[1] - 0.02 && qa[1] - qb[1] < 0.5 && Math.abs(qa[0] - qb[0]) < meia) res.caixas.push(`${a} logo ACIMA da cabeça de ${b} na tela (regra 186)`); } }
  // (S1 · "grande abismo") no plano do abismo, a largura do precipício na tela (entre as duas beiradas, no chão, na distância do ponto que a câmera mira) ≥ 30% da largura do quadro, e ninguém no quadro
  if (_abismoPlano) { const x = _alvo.x, a = proj(x, 0, ABISMO.z0), b = proj(x, 0, ABISMO.z1), w = Math.abs(a[0] - b[0]) / 2;
    if (a[2] >= 1 || b[2] >= 1 || w < 0.3) res.caixas.push(`ABISMO estreito na tela (${(w * 100).toFixed(0)}% da largura < 30%)`);
    if (vis.length) res.caixas.push(`ABISMO com gente no quadro (${vis.map(([k]) => k).join(', ')})`); }
  // (D1 · regras 104/187) DIREÇÃO DE TELA do outro lado: nos planos do rico no hades, o abismo (a beirada de lá) fica à DIREITA da tela; nos de Abraão, o lado do rico à ESQUERDA
  //   (nunca projetando um ponto atrás da câmera: o lado se decide pela direção, no referencial da câmera)
  if (_hades && _foco.length) { const R0 = V3(1, 0, 0).applyQuaternion(cam.quaternion), lado = R0.dot(V3(0, 0, -1));
    if (_foco.includes('ricoH') && lado < 0.25) res.caixas.push(`DIREÇÃO: o lado de Abraão não fica à direita da tela do rico (${lado.toFixed(2)})`);
    if (_foco.includes('abraao') && !_foco.includes('ricoH') && lado < 0.25) res.caixas.push(`DIREÇÃO: o lado do rico não fica à esquerda da tela de Abraão (${lado.toFixed(2)})`); }
}
// ——— (JC · regras 78/81/130/192, de 091) o retrato de um quadro para a AUDIT do CORTE: para cada cartão visível, a altura na tela, o centro (x, y em NDC) e as duas mãos (no desenho)
function snapJC() { const out = { cena: _cena, foco: [..._foco], ks: {} };
  for (const [k, c] of Object.entries(cards)) { if (!c.m.visible) continue; const P = c.m.position, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z), M = poseCartao(k, 300, 560), qm = proj(M.x, M.y, M.z), po = _pose[k];
    out.ks[k] = { alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1], maos: po && po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null }; }
  return out; }
// compara o ÚLTIMO quadro de um plano (A) com o PRIMEIRO do seguinte (B), para cada NOMEADO (do _foco de um dos dois) que está à vista nos dois:
//   diferença de tamanho < 15% E deslocamento < 10% da tela = JUMP CUT (ERRO); mão ERGUIDA (v < 575) no fim de A que aparece mais de 60 px mais baixa no começo de B = ERRO;
//   e qualquer mão que salta > 80 px no desenho (a pose não continua no corte: regra 81) = ERRO
function jumpCut(A, Bs) { const err = [];
  for (const k of new Set([...A.foco, ...Bs.foco])) { const a = A.ks[k], b = Bs.ks[k]; if (!a || !b) continue;
    const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, Math.max(a.alt, b.alt)), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);
    if (a.maos && b.maos) for (const i of [0, 1]) { const ma = a.maos[i], mb = b.maos[i], nome = i ? 'direita' : 'esquerda';
      if (ma[1] < 575 && mb[1] - ma[1] > 60) err.push(`MÃO ${nome} de ${k} ERGUIDA cai no corte ${A.cena} → ${Bs.cena} (v ${ma[1].toFixed(0)} → ${mb[1].toFixed(0)})`);
      else if (Math.hypot(mb[0] - ma[0], mb[1] - ma[1]) > 80) err.push(`POSE salta no corte ${A.cena} → ${Bs.cena}: mão ${nome} de ${k} anda ${Math.hypot(mb[0] - ma[0], mb[1] - ma[1]).toFixed(0)} px (regra 81)`); } }
  return err; }
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); c.m.material.opacity = 1; }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0;
  ORBES.forEach(m => m.visible = false); _oi = 0; ORB_LEAD.visible = false;
  GOTAS.forEach(m => m.visible = false); _go = 0; _gotasReg = [];
  LUA.visible = false; MOLDURA.visible = false; CANGA.visible = false;
  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA, PAOZ]) A.m.visible = false; MIGALHAS.forEach(m => m.visible = false); _migReg = [];
  CORDEIRO.G.visible = false; LOBOS.forEach(L => L.G.visible = false); RAIO.G.visible = false; ESTRELAS.forEach(m => m.visible = false);
  ROLO_D.m.visible = false; CAES.forEach(C => C.G.visible = false); _caes = []; TIGELA3.visible = Math.abs(cam.position.x - RX) < 40 && t > 10.5; ROLO3.visible = false; PEDRINHA.visible = false; HALO_SEIO.forEach(m => m.visible = false);
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  NUVENS.forEach(n => n.visible = true); CENARIO.forEach(c => c.g.visible = true); CANGA.visible = false; _juntas = {}; _chegadas = []; _perdao = null; _fora = true; _inteiros = []; _lava = null; _jatoMaos = null;
  CILS.forEach(C => C.set(0)); CILS.forEach(C => { if (C.poca) C.poca.visible = false; });
  _pega = null; _faces = []; _dirKey = null; _falam = []; _naoOk = null; _serio = false;
  _insert = false; _ombro = null; _segura = []; _canga = null; _cangaChave = false; _briga = null; _paoChave = false; CANGA_CEN.fixo = false; _colunaAberta = true;
  _aberto = false; _grupo = null; _conta = []; _devora = null; _olhar = null; _precisaMoldura = false; _origemDar = null;
  _aguas = []; _rioCorre = null; _consolo = null; _estrelas = [];
  _caoAnda = false; _hades = false; _abismoPlano = false;
  RIO_TX.offset.x = -t * 0.35;   // o riacho CORRE (regra 29)
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); };
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p }, L, y);
  const fC = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');
  // a mão (lado sd) de quem toca no OMBRO do outro (de 085/087): o braço quase esticado gira como um pêndulo do braço solto até o OMBRO DESENHADO (regras 4/82/132/154/188)
  const maoOmbro = (quem, outro, sd, k, lean, pat = 0) => { const P = poseCartao(outro, ...OMBRO_DES[sd > 0 ? 0 : 1]).add(V3(0, TESTE === 'ombro10' ? -0.26 * (ESC[outro] || 1) : 0, 0)), [u, v] = noDesenho(quem, P, 0, lean);
    // [092 revisão] o ARCO passa por cima: a mão sobe rente ao corpo até a altura do peito (v 540) e só então vai ao ombro — nunca passa pela mão do outro, na altura do quadril
    k = clamp(k); const H0 = bracoPos(SOLTO_O, sd).mao, Wp = [H0[0] + sd * 8, 540], q = sm(k), alvoUV = q < 0.5 ? [lerp(H0[0], Wp[0], q * 2), lerp(H0[1], Wp[1], q * 2)] : [lerp(Wp[0], u, q * 2 - 1), lerp(Wp[1], v + pat, q * 2 - 1)];
    const D = k <= 0 ? _angPad(SOLTO_O) : ikBaixo(sd, ...alvoUV); if (k >= 1) { _toques.push([quem, outro]); _ombro = { quem, sd, P, outro }; _consolo = { quem, outro }; }   /* [092] a mão a caminho do ombro e pousada nele é um TOQUE (quem toca fica à frente: AUDIT (4)) */ return sd > 0 ? { armR: D.armR, bendR: D.bendR } : { armL: D.armL, bendL: D.bendL }; };
  // Abraão com a mão no ombro de Lázaro (o "seio de Abraão"); k = quanto a mão já pousou; pa / pl = o resto da pose de cada um
  const seio = (k, pa = {}, pl = {}, ab = ABR, lz = LZC) => { P_('lazaroC', ...lz, { e: 'alegre', look: -0.3, ...pl }); poe('abraao', ...ab);
    P_('abraao', ...ab, { e: 'calmo', look: -0.4, ...pa, ...maoOmbro('abraao', 'lazaroC', 1, k, 0) }); };
  const caes = (ks = [1, 1]) => { cao(CAES[0], ...CAO_L, -Math.PI / 4 + 0.13, t, { k: ks[0], s: 0.48 }); cao(CAES[1], ...CAO_R, -Math.PI / 4 + 0.13, t, { k: ks[1], s: 0.48 }); /* em 3/4 (regra 186: perfil ou 3/4) */ };
  const hades = () => { _hades = true; scene.fog.near = 30; scene.fog.far = 120; NUVENS.forEach(n => n.visible = false); };
  const calor = o => { for (let i = 0; i < 6; i++) { const x = HX - 40 + i * 16 + 4 * Math.sin(t * 0.4 + i), y = 3 + 1.5 * Math.sin(t * 0.7 + i * 2); fumo(x, y, 40 - 70 - i * 6, 14 + 4 * rnd(i), 0.22 * o, '#d0703a'); } };   // o calor LONGE (no horizonte, nunca perto do rico)

  if (t < 1.84) {
    // ——— 01 · "tipo assim: tinha um rico": o RICO de perto, na frente da casa de pedra, orgulhoso (ergue o rosto); a câmera chega perto ———
    _cena = '01 rico'; _foco = ['rico']; _alt = 0.40;
    amb('casa');
    const al = [RF[0], 1.35, RF[1]];
    camMove(t, 0, 1.84, pos(al, 10, 3.35, 0.0), pos(al, 7, 3.1, 0.0), al, al, 34);
    P_('rico', ...RF, { e: 'alegre', look: 0.1, ergue: 0.15 * ease(t, 0.6, 1.1) });
  } else if (t < 3.70) {
    // ——— 02 · "que vivia no look de luxo,": de outro lado, mais aberto; ele ABRE os braços, palmas para cima, mostrando o manto (regras 4/77/85) ———
    _cena = '02 luxo'; _foco = ['rico']; _alt = 0.40;
    amb('casa');
    const al = [RF[0], 1.2, RF[1]];
    camMove(t, 1.84, 3.7, pos(al, -28, 4.3, 0.1), pos(al, -25, 4.0, 0.1), al, al, 36);
    P_('rico', ...RF, { e: 'alegre', look: -0.1, ergue: 0.15, ...abre(ease(t, 2.2, 2.75)) });
  } else if (t < 5.92) {
    // ——— 03 · "púrpura e linho finíssimo,": o corpo INTEIRO (o manto púrpura e o linho branco na barra); a mão esquerda pousa DEITADA no peito (regra 183) ———
    _cena = '03 purpura'; _foco = ['rico']; _alt = 0.40;
    amb('casa');
    const al = [RF[0], 0.95, RF[1]];
    camMove(t, 3.7, 5.92, pos(al, 32, 5.6, 0.15), pos(al, 30, 5.3, 0.15), al, al, 34);
    P_('rico', ...RF, { e: 'alegre', look: 0.1, ergue: 0.15, ...abre(1 - ease(t, 5.3, 5.8)), look: lerp(-0.2, 0.3, ease(t, 4.2, 4.8)) });   // mostra o manto inteiro de braços abertos (continua do 02) e baixa os braços antes do corte (regra 81)
  } else if (t < 8.04) {
    // ——— 04 · "e era banquete todo santo dia,": o terraço, a MESA cheia (pães, frutas, uma jarra); o rico no meio com uma fruta, os dois convidados rindo ———
    _cena = '04 banquete'; _foco = ['rico']; _alt = 0.25;
    amb('casa');
    const al = [MESA.x, 1.05, MESA.z - 0.5];
    camMove(t, 5.92, 8.04, pos(al, 0, 8.0, 0.65), pos(al, 0, 7.7, 0.6), al, al, 42);
    P_('rico', ...RB, { e: t > 6.9 && t < 7.7 ? 'ri' : 'alegre', look: 0, ...abre(ease(t, 6.35, 6.85)) });   // "banquete!": os braços abertos sobre a mesa cheia
    grupo(CONV, { luz: L, base: { e: 'alegre' }, p: { i1: { look: 0.5, ...FRUTA_I }, i2: { look: -0.5, e: t > 6.6 && t < 7.4 ? 'ri' : 'alegre' } } });
  } else if (t < 10.56) {
    // ——— 05 · "como se o mundo fosse um eterno sábado.": o rico de perto, rindo, ergue a fruta para os convidados ———
    _cena = '05 sabado'; _foco = ['rico']; _alt = 0.40;
    amb('casa');
    const al = [RB[0], 1.3, RB[1]];
    camMove(t, 8.04, 10.56, pos(al, -30, 3.5, 0.35), pos(al, -26, 3.3, 0.3), al, al, 36);
    P_('rico', ...RB, { e: t > 9.1 && t < 10.2 ? 'ri' : 'alegre', look: -0.4, ergue: 0.25 * ease(t, 9.0, 9.4), ...abre(1 - ease(t, 10.05, 10.45)) });   // rindo, os braços abertos (continuam do 04) e descem antes do corte
    grupo(CONV, { luz: L, base: { e: 'alegre' }, p: { i1: { look: 0.5, ...FRUTA_I }, i2: { look: -0.5 } } });
  } else if (t < 14.40) {
    // ——— 06 · "na porta da casa, largado no chão, tava lá o lázaro,": a câmera desce da PORTA até LÁZARO, sentado no degrau de pedra (assento à vista, câmera alta:
    //      regras 1/89/92), curvado, a muleta encostada na parede e a tigela vazia na frente dos pés ———
    _cena = '06 porta'; _foco = ['lazaro']; _alt = 0.25;
    amb('casa');
    const a0 = [RX - 2.35, 0.9, -2.6], a1 = [LZ[0] + 0.05, 0.6, LZ[1]];
    camMove(t, 10.56, 14.4, pos(a0, 8, 4.6, 2.25), pos(a1, 10, 4.0, 1.9), a0, a1, 38, 36);
    P_('lazaro', ...LZ, lazaroSentado({ queixo: 0.2 })); _fome.push('lazaro');
  } else if (t < 18.36) {
    // ——— 07 · "cheio de ferida, morrendo de fome, sonhando com as migalhas": UM avanço contínuo da câmera (sem corte: regra 78); ele baixa o rosto para a tigela VAZIA
    //      (nada de ferida na tela: só a roupa remendada, a postura e o rosto abatido) e depois ergue o rosto e VIRA cabeça e olhos para a mesa do rico (à direita: regra 131) ———
    _cena = '07 fome'; _foco = ['lazaro']; _alt = 0.40;
    amb('casa');
    const al0 = [LZ[0] + 0.1, 0.6, LZ[1] + 0.1], al1 = [LZ[0] + 0.02, 0.5, LZ[1]];
    camMove(t, 14.4, 18.36, pos(al0, 28, 3.15, 1.42), pos(al1, 4, 2.95, 1.3), al0, al1, 36, 33);
    const kl = ease(t, 17.2, 17.6); _olhar = { k: 'lazaro', a: 17.1, b: 17.65, lado: 1 };
    P_('lazaro', ...LZ, lazaroSentado({ queixo: lerp(lerp(0.2, 0.45, ease(t, 15.8, 16.25)), 0.1, kl), look: 0.75 * kl, cabeca: 7 * kl })); _fome.push('lazaro');
  } else if (t < 19.50) {
    // ——— 09 · "que caíam da mesa": a beirada da mesa de perto; as MIGALHAS de casca caem do prato e param no chão (regra 112) ———
    _cena = '09 migalhas'; _foco = []; _alt = 0;
    amb('casa');
    const al = [MESA.x - 0.9, 0.5, MESA.z + 0.5];
    camMove(t, 18.36, 19.5, pos(al, -8, 1.25, 0.25), pos(al, -8, 1.18, 0.24), al, al, 36);
    migalhasFio(t, 18.45, V3(MESA.x - 0.92, MESA_Y + 0.04, MESA.z + MESA_D / 2 + 0.03));
    if (t > 18.75) { _obj = ['migalhas', MIGALHAS]; _objMin = 0.10; }
  } else if (t < 22.68) {
    // ——— 10 · "— e o mais doido? nem gente ajudava,": câmera FIXA; dois passantes vão para a DIREITA sem olhar para ele; Lázaro estende a palma para cima, pedindo ———
    _cena = '10 ninguem'; _foco = ['p1', 'p2']; _alt = 0.25; _dirKey = 'passa';
    amb('casa');
    const al = [RX - 1.27, 0.85, -2.0];
    camAt(pos(al, 0, 7.8, 2.1), al, 46);
    // os dois conversam perto da porta; Lázaro pede (20,3) e eles NÃO olham: vão embora para a direita (de 20,5 em diante, 0,55 m/s constante: regra 10)
    const kx = clamp((t - 20.5) / 2.18), anda = kx > 0 && kx < 1, x1 = RX - 1.3 + 1.24 * kx;
    P_('p2', x1 - (TESTE === 'rostoP' ? 0.45 : 0.68), -1.6, { look: kx > 0 ? 0.6 : 0.4, e: kx > 0 ? 'serenoN' : 'alegre', ...(anda ? passo(t, 6.4, 1.3) : {}) });
    P_('p1', x1, -1.15, { look: kx > 0 ? 0.6 : -0.4, e: kx > 0 ? 'serenoN' : 'alegre', ...(anda ? passo(t, 6.4) : {}) });
    const kp = ease(t, 20.3, 20.8) * (1 - ease(t, 21.9, 22.4));
    P_('lazaro', ...LZ, lazaroSentado({ look: 0.5, queixo: 0.1, ...pedeLz(kp) })); _fome.push('lazaro');
    const P = cards.p1.m.position; _partida = { p1: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 25.30) {
    // ——— 11 · "só os cães vinham lamber as feridas.": um cão já DEITADO à esquerda; o outro chega andando e se DEITA à direita, de perfil, longe do corpo dele
    //      (nada de lamber: pedido de conteúdo); Lázaro olha para o cão, abatido ———
    _cena = '11 caes'; _foco = ['lazaro']; _alt = 0.25;
    amb('casa');
    const al = [LZ[0] + 0.42, 0.45, LZ[1] + 0.5];
    camAt(pos(al, 4, 4.0, 2.25), al, 40);
    cao(CAES[0], ...CAO_L, -Math.PI / 4 + 0.13, t, { k: 1, s: 0.48 });
    const kx = clamp((t - 22.68) / 1.0), kd = ease(t, 23.75, 24.2); _caoAnda = t < 24.2;
    cao(CAES[1], CAO_R[0] - 0.2 * (1 - kx), CAO_R[1] - 0.28 * (1 - kx), -Math.PI / 4 + 0.13, t, { k: kd, walk: kx < 1 ? t * 9 : null, s: 0.48 });
    P_('lazaro', ...LZ, lazaroSentado({ look: 0.45 * ease(t, 23.3, 23.7), queixo: 0.3 })); _fome.push('lazaro');
  } else if (t < 26.45) {
    // ——— 12 · "aí um dia os dois morrem:": Lázaro de perto; os olhos se FECHAM em paz (regra 72: abatido → sereno, sobrancelha suave), um calor dourado ATRÁS dele
    //      (regra 13: nunca sobre o rosto); nada de corpo caído ———
    _cena = '12 morre'; _foco = ['lazaro']; _alt = 0.40;
    amb('casa');
    const al = [LZ[0], 0.7, LZ[1]];
    camMove(t, 25.3, 26.45, pos(al, -10, 3.2, 1.3), pos(al, -9, 3.1, 1.25), [al[0] + 0.06, al[1], al[2]], [al[0] + 0.06, al[1], al[2]], 32);
    P_('lazaro', ...LZ, lazaroSentado({ e: t < 25.7 ? 'abatido' : 'sereno', queixo: lerp(0.3, 0.4, ease(t, 25.7, 26.2)) })); _fome.push('lazaro');
    glowPeito('lazaro', 0.32 * ease(t, 25.6, 26.2), 1.0, 520);
  } else if (t < 27.70) {
    // ——— 13 · (os dois morrem) o RICO ao entardecer, atrás da mesa: a mão pousa no peito, os olhos se fecham, a cabeça baixa (suave, sem queda) ———
    _cena = '13 rico morre'; _foco = ['rico']; _alt = 0.40;
    amb('casaTarde');
    const al = [RB[0], 1.35, RB[1]];
    camMove(t, 26.45, 27.7, pos(al, 20, 3.4, 0.15), pos(al, 18, 3.25, 0.12), al, al, 32);
    P_('rico', ...RB, { e: t < 27.05 ? 'serenoN' : 'sereno', look: 0, queixo: 0.4 * ease(t, 27.0, 27.5) });   // [v93 rev] as mãos soltas (o punho no peito lia como dor): só os olhos fecham e a cabeça baixa
  } else if (t < 28.92) {
    // ——— 14 · "lázaro é levado pelos anjos": câmera FIXA; Lázaro (consolado, a túnica clara) SOBE entre dois anjos de luz com asas de PENA, todos na MESMA altura
    //      (nenhum acima de uma cabeça: regra 186), os anjos um pouco atrás (as asas nunca cobrem o rosto dele) ———
    _cena = '14 anjos'; _foco = ['lazaroC', 'anjo1', 'anjo2']; _alt = 0.25;
    amb('anjos'); NUVENS.forEach(n => n.visible = false);
    const al = [NX, 2.25, 0];
    camAt([NX, 0.45, 7.55], al, 42);   // de baixo: o horizonte fica embaixo e eles sobem contra o céu
    const ky = ease(t, 27.75, 28.85), y = 0.6 + 1.2 * ky, xL = NX;
    P_('lazaroC', xL, 0.25, { e: 'serenoN', ergue: 0.35, look: 0, ...SOLTO_P }, y);
    for (const [an, dx, ph] of [['anjo1', -0.86, 0], ['anjo2', 0.86, 1.7]]) { const ya = y + 0.04 * Math.sin(t * 2.6 + ph);
      pessoa(an, xL + dx, -0.45, { look: 0, ...SOLTO_P, semOrelhas: true }, '#ffffff', ya); asas(an, t, { fase: ph, vel: 6.5, amp: 14 });
      const Pg = atras(poseCartao(an, 300, 560), 0.35); glowT('q', Pg.x, Pg.y, Pg.z, 1.6, 0.2); }
  } else if (t < 30.02) {
    // ——— 15 · "pra perto de abraão,": o lado VERDE; Lázaro chega e Abraão põe a mão no OMBRO DESENHADO dele (regra 188): o "seio de Abraão" ———
    _cena = '15 abraao'; _foco = ['abraao', 'lazaroC']; _alt = 0.25;
    amb('seio'); hades();
    const al = [(ABR[0] + LZC[0]) / 2, 1.2, (ABR[1] + LZC[1]) / 2];
    camMove(t, 28.92, 30.02, pos(al, 40, 6.1, 0.3), pos(al, 38, 5.8, 0.3), al, al, 34);
        seio(ease(t, 29.3, 29.75), { e: 'alegre', look: 0.4 }, { e: 'alegre', look: -0.4 });
  } else if (t < 31.70) {
    // ——— 16 · "e o rico é enterrado…": o TÚMULO ao crepúsculo, a pedra redonda JÁ fechada; dois servos de cabeça baixa (nada de corpo, nada de detalhe) ———
    _cena = '16 tumulo'; _foco = ['s1', 's2']; _alt = 0.25;
    amb('tumba');
    const al = [TX, 1.15, -3.0];
    camMove(t, 30.02, 31.7, pos(al, 0, 9.0, 0.7), pos(al, 0, 8.5, 0.65), al, al, 38);
    P_('s1', TX - 0.95, -2.0, { e: 'sad', queixo: 0.45, look: 0.3 });
    P_('s2', TX + 1.0, -2.1, { e: 'sad', queixo: 0.45, look: -0.3 });
  } else if (t < 34.18) {
    // ——— 17 · "só que acorda no hades, em tormento,": o rico de perto, de olhos FECHADOS, que se abrem tristes; a câmera recua e mostra o chão SECO e escuro,
    //      ele SOZINHO, o horizonte alaranjado LONGE (nenhum fogo nele); a mão pousa no peito ———
    _cena = '17 acorda'; _foco = ['ricoH']; _alt = 0.25;
    amb('hades'); hades(); calor(1);
    const al = [RH[0], 1.35, RH[1]];
    camMove(t, 32.3, 34.1, pos(al, 65, 3.35, 0.05), pos(al, 60, 6.0, 0.5), al, [RH[0], 1.1, RH[1]], 32, 38);
    P_('ricoH', ...RH, { e: t < 31.98 ? 'sereno' : 'angustia', look: t < 32.6 ? 0 : 0.25 * Math.sin((t - 32.6) * 2.2), queixo: 0.25 * ease(t, 33.3, 33.8) });
  } else if (t < 35.02) {
    // ——— 18 · "e vê de longe": o rosto de perto; ele VIRA a cabeça e os olhos para a DIREITA (o outro lado do abismo: regras 104/131) ———
    _cena = '18 ve'; _foco = ['ricoH']; _alt = 0.40;
    amb('hades'); hades(); calor(1);
    const al = [RH[0], 1.4, RH[1]];
    camMove(t, 34.18, 35.02, pos(al, 72, 3.35, 0.05), pos(al, 72, 3.25, 0.05), al, al, 32);
    const kl = ease(t, 34.38, 34.62); _olhar = { k: 'ricoH', a: 34.18, b: 34.7, lado: 1 };   // as pupilas e a cabeça giram NA palavra "vê" (34,40)
    P_('ricoH', ...RH, { e: 'angustia', look: 0.85 * kl, cabeca: 7 * kl, queixo: 0.25 * (1 - kl) });
  } else if (t < 37.00) {
    // ——— 19 · "abraão com lázaro do lado.": o que ele vê, do lado de cá (sem ele: lição da câmera de ponto de vista): do outro lado do abismo, Abraão com a mão no
    //      ombro de Lázaro, o riacho na frente deles, o lado verde e claro ———
    _cena = '19 longe'; _foco = ['abraao', 'lazaroC']; _alt = 0.25;
    amb('seio'); hades();
    camMove(t, 35.02, 37.0, [HX + 6.2, 2.6, -3.3], [HX + 6.0, 2.6, -3.6], [HX + 0.75, 0.95, -14.5], [HX + 0.75, 0.95, -14.5], 24);
    seio(1, { e: 'calmo', look: 0.1 }, { e: 'serenoN', look: 0.1 });
    _aguas.push(RIO_M); _rioCorre = { tex: RIO_TX };
  } else if (t < 40.12) {
    // ——— 20 · "ele grita 'abraão, por favor, manda lázaro": na BEIRA do abismo, de lado (o precipício à direita); a palma direita para cima, estendida para o
    //      outro lado, a esquerda no peito; súplica (falaTriste: boca para baixo, regras 11/36) ———
    _cena = '20 grita'; _foco = ['ricoH']; _alt = 0.25;
    amb('hades'); hades(); calor(1);
    const al = [RE[0], 1.1, RE[1]];
    camMove(t, 37.0, 40.12, pos(al, 84, 5.0, 0.3), pos(al, 82, 4.6, 0.3), al, al, 36);
    const kg = ease(t, 37.35, 37.85);
    P_('ricoH', ...RE, { e: fT(37.9, 40.1), look: 0.6, cabeca: 4, ...SOLTO_O, ...tuDe(TU_B, kg) }); if (t > 37.9) _falam.push('ricoH');
  } else if (t < 41.08) {
    // ——— 21 · "molhar o dedo em água": do outro lado, a ÁGUA clara do riacho que corre na frente de Lázaro e Abraão (Lázaro olha a água) ———
    _cena = '21 agua'; _foco = ['abraao', 'lazaroC']; _alt = 0.25;
    amb('seio'); hades();
    const al = [(ABR[0] + LZC[0]) / 2, 0.75, -13.6];
    camMove(t, 40.12, 41.08, pos(al, 30, 5.3, 0.6), pos(al, 30, 5.1, 0.55), [al[0] + 0.1, al[1], al[2] - 0.06], [al[0] + 0.1, al[1], al[2] - 0.06], 40);
    seio(1, { e: 'calmo', look: -0.2 }, { e: 'serenoN', look: -0.2, queixo: 0.3 });
    _aguas.push(RIO_M); _rioCorre = { tex: RIO_TX }; _obj = ['água', [RIO_M]]; _objMin = 0.15;
  } else if (t < 42.74) {
    // ——— 22 · "pra refrescar minha língua": o rico de perto, a mão na GARGANTA (sede), triste; o ar seco ———
    _cena = '22 sede'; _foco = ['ricoH']; _alt = 0.40;
    amb('hades'); hades(); calor(1);
    const al = [RE[0], 1.4, RE[1]];
    camMove(t, 41.08, 42.74, pos(al, 62, 3.4, 0.05), pos(al, 60, 3.3, 0.05), al, al, 32);
    P_('ricoH', ...RE, { e: fT(41.2, 42.7), look: 0.3, ...flexiona(SOLTO_O, QZ, ease(t, 41.2, 41.6)), ...(t > 41.4 ? { bracoFrente: 'd' } : {}) }); _falam.push('ricoH');
  } else if (t < 44.92) {
    // ——— 23 · "e abraão corta: 'não dá…": Abraão e Lázaro; a mão direita de Abraão segue no ombro de Lázaro e a ESQUERDA faz o "não" (palma à frente do peito, regra 3) ———
    _cena = '23 nao'; _foco = ['abraao', 'lazaroC']; _alt = 0.25;
    amb('seio'); hades();
    const al = [(ABR[0] + LZC[0]) / 2, 1.1, (ABR[1] + LZC[1]) / 2];
    camMove(t, 42.74, 44.92, pos(al, 20, 7.8, 0.35), pos(al, 20, 7.5, 0.35), al, al, 34);
    const ng = t > 44.04 && t < 44.6 ? 6 * Math.sin((t - 44.04) * 17) : 0;
    seio(1, { e: fC(44.04, 44.88), look: -0.6, nega: ng }, { e: 'serenoN', look: -0.3 }); _falam.push('abraao');   // o "não" é a cabeça que balança, calma (a barba longa cobre o peito: nada de palma junto da barba)
  } else if (t < 46.20) {
    // ——— 24 · "aqui ele tá consolado": mais perto, de outro ângulo; a mão esquerda desce, Abraão olha para Lázaro, que sorri (consolado) ———
    _cena = '24 consolo'; _foco = ['abraao', 'lazaroC']; _alt = 0.40;
    amb('seio'); hades();
    const al = [(ABR[0] + LZC[0]) / 2, 1.25, (ABR[1] + LZC[1]) / 2];
    camMove(t, 44.92, 46.2, pos(al, 42, 5.3, 0.95), pos(al, 42, 5.1, 0.9), al, al, 34);
    seio(1, { e: fC(44.96, 46.16), look: lerp(-0.6, 0.5, ease(t, 45.0, 45.4)) }, { e: 'alegre', look: -0.4 }); _falam.push('abraao');
  } else if (t < 47.70) {
    // ——— 25 · "e aí você tá sofrendo,": o rico SOZINHO no escuro, a cabeça baixa e a mão no peito (tristeza, nenhuma dor física) ———
    _cena = '25 sofre'; _foco = ['ricoH']; _alt = 0.25;
    amb('hades'); hades(); calor(1);
    const al = [RE[0], 1.15, RE[1]];
    camMove(t, 46.2, 47.7, pos(al, 66, 3.9, 0.4), pos(al, 64, 3.7, 0.4), al, al, 34);
    P_('ricoH', ...RE, { e: 'sad', look: 0, queixo: 0.45 * ease(t, 46.3, 46.8), lean: -3 * ease(t, 46.3, 46.8) });
  } else if (t < 50.90) {
    // ——— 26 · "e ainda tem um abismo gigante que ninguém atravessa.": o PRECIPÍCIO visto de cima e de lado — o chão seco à esquerda, o verde à direita, o vão
    //      que some no escuro no meio; uma pedrinha cai da beirada e some lá embaixo; ninguém no quadro ———
    _cena = '26 abismo'; _foco = []; _alt = 0; _abismoPlano = true;
    amb('hades'); hades(); haloSeio(0.4); calor(0.7);
    camMove(t, 47.7, 50.9, [HX + 16, 6.5, -8], [HX + 13, 7.6, -8], [HX - 6, -1.5, -8], [HX - 8, -2.6, -8], 50);
    const kp = clamp((t - 48.3) / 1.8); PEDRINHA.visible = true;
    PEDRINHA.position.set(HX - 3, kp < 0.12 ? 0.08 : 0.08 - 4.9 * Math.pow((t - 48.3 - 0.216), 2), ABISMO.z0 + 0.15 - 0.6 * Math.min(1, kp / 0.12)); PEDRINHA.rotation.set(t * 3, t * 2, 0);
  } else if (t < 52.90) {
    // ——— 27 · "o rico, desesperado,": de perto, olhos de CHOQUE com a boca em "O" (regra 36), as mãos em concha à frente do peito ———
    _cena = '27 desespero'; _foco = ['ricoH']; _alt = 0.40;
    amb('hades'); hades(); calor(1);
    const al = [RE[0], 1.35, RE[1]];
    camMove(t, 50.9, 52.9, pos(al, 70, 3.45, 0.1), pos(al, 70, 3.3, 0.1), al, al, 32);
    P_('ricoH', ...RE, { e: 'choque', look: 0.5, ...concha(lin(t, 51.1, 0.5)) });
  } else if (t < 55.24) {
    // ——— 28 · "tenta pelo menos salvar os cinco irmãos:": a casa do rico ao entardecer; os CINCO irmãos atrás da mesa, rindo, cada um inteiro e sem sobreposição ———
    _cena = '28 irmaos'; _foco = [...IRM]; _alt = 0.25;
    amb('casaTarde');
    const al = [MESA.x, 1.0, -2.1];
    camMove(t, 52.9, 55.24, pos(al, 0, 8.65, 1.1), pos(al, 0, 8.55, 1.08), al, al, 40);
    _grupo = { nome: 'cinco irmãos', ks: IRM, n: 5, cabecas: true };
    grupo(IRM_P, { luz: L, base: { e: 'alegre', ...FRUTA_I }, p: { i1: { look: 0.4 }, i2: { look: 0.3, e: t > 53.5 && t < 54.0 ? 'ri' : 'alegre' }, i3: { look: 0 }, i4: { look: -0.3 }, i5: { look: -0.4, e: t > 54.4 && t < 54.9 ? 'ri' : 'alegre' } } });
  } else if (t < 56.66) {
    // ——— 29 · "'manda alguém avisar',": o rico na beira, a palma direita para cima estendida para o outro lado (regras 58/75), súplica ———
    _cena = '29 avisar'; _foco = ['ricoH']; _alt = 0.40;
    amb('hades'); hades(); calor(1);
    const al = [RE[0], 1.25, RE[1]];
    camMove(t, 55.24, 56.66, pos(al, 78, 3.9, 0.15), pos(al, 76, 3.75, 0.15), [al[0], al[1], al[2] - 0.12], [al[0], al[1], al[2] - 0.12], 32);
    P_('ricoH', ...RE, { e: fT(55.28, 56.64), look: 0.6, cabeca: 4, ...tuDe(TU_B, ease(t, 55.3, 55.8)) }); _falam.push('ricoH');
  } else if (t < 60.10) {
    // ——— 30 · "e abraão fala 'eles já têm moisés e os profetas'.": Abraão um passo à frente, sozinho, segura o ROLO fechado (em branco, sem letra nenhuma) nas duas
    //      mãos, à frente do peito, e o mostra para o rico (à esquerda) ———
    _cena = '30 rolo'; _foco = ['abraao']; _alt = 0.40;
    amb('seio'); hades();
    const al = [ABR2[0], 1.05, ABR2[1]];
    camMove(t, 56.66, 60.1, pos(al, 40, 3.4, 0.2), pos(al, 40, 3.2, 0.2), al, al, 36);
    const kc = ease(t, 57.8, 58.3);
    P_('abraao', ...ABR2, { e: fC(57.84, 59.84), look: -0.5, ...cartaPose(0.85, lerp(545, 535, kc), -10 * kc), carta: true });   // o rolo um pouco aberto (as mãos a ≥ 110 px: regra 77), a folha EM BRANCO _falam.push('abraao');
    _obj = ['rolo', () => { const po = _pose.abraao; if (!po) return 0; const [, v] = bracoPos(po.arms, 1).mao, A = poseCartao('abraao', 300, v - 81), Bq = poseCartao('abraao', 300, v + 69), a = proj(A.x, A.y, A.z), b = proj(Bq.x, Bq.y, Bq.z); return Math.abs(a[1] - b[1]) / 2; }]; _objMin = 0.10;
  } else if (t < 61.56) {
    // ——— 31 · "aí o rico insiste": câmera FIXA, de lado; ele anda até a BEIRA, as mãos em concha subindo ———
    _cena = '31 insiste'; _foco = ['ricoH']; _alt = 0.25;
    amb('hades'); hades(); calor(1);
    const al = [RE[0], 1.0, -2.9];
    camAt(pos(al, 86, 5.4, 0.5), al, 38);
    const kx = clamp((t - 60.2) / 1.05), z = lerp(RH[1], RE[1], kx);
    P_('ricoH', RE[0], z, { e: 'sad', look: 0.6, ...(kx > 0 && kx < 1 ? passo(t, 6.5) : {}), ...concha(lin(t, 60.5, 0.45)) });
  } else if (t < 63.62) {
    // ——— 32 · "'não, mas se alguém voltar dos mortos": de perto; ele balança a cabeça em "não" e estende a palma direita para cima, suplicando ———
    _cena = '32 mortos'; _foco = ['ricoH']; _alt = 0.40;
    amb('hades'); hades(); calor(1);
    const al = [RE[0], 1.35, RE[1]];
    camMove(t, 61.56, 63.62, pos(al, 68, 3.45, 0.08), pos(al, 66, 3.3, 0.08), al, al, 32);
    const ng = t > 61.76 && t < 62.3 ? 6 * Math.sin((t - 61.76) * 17) : 0;
    P_('ricoH', ...RE, { e: fT(61.76, 63.6), look: 0.6, nega: ng, ...PERGUNTA }); _falam.push('ricoH');   // as duas mãos seguem em concha (súplica), a cabeça balança em "não"   // a esquerda segue em concha; a direita se estende, palma para cima
  } else if (t < 65.16) {
    // ——— 33 · "eles vão acreditar',": os irmãos de outro ângulo, mais perto, rindo à mesa (não sabem de nada) ———
    _cena = '33 eles'; _foco = ['i3', 'i4', 'i5']; _alt = 0.25;
    amb('casaTarde');
    const al = [MESA.x + 0.62, 1.1, -2.1];
    camMove(t, 63.62, 65.16, pos(al, 15, 6.0, 0.9), pos(al, 14, 5.85, 0.88), al, al, 38);
    _grupo = { nome: 'eles (os irmãos)', ks: IRM, n: 3, cabecas: true };
    const v33 = grupo(IRM_P, { luz: L, base: { e: 'alegre', ...FRUTA_I }, p: { i3: { look: 0.3, e: t > 64.1 && t < 64.7 ? 'ri' : 'alegre' }, i4: { look: -0.3 }, i5: { look: -0.4 } } }); _foco = ['i3', 'i4', 'i5'];
  } else if (t < 68.02) {
    // ——— 34 · "e abraão solta a frase que fica ecoando:": Abraão e Lázaro, mais abertos; a câmera chega devagar; a mão de Abraão deixa o ombro de Lázaro antes do corte ———
    _cena = '34 frase'; _foco = ['abraao', 'lazaroC']; _alt = 0.25;
    amb('seio'); hades();
    const al = [(ABR[0] + LZC[0]) / 2, 1.0, (ABR[1] + LZC[1]) / 2];
    camMove(t, 65.16, 68.02, pos(al, 18, 8.6, 0.5), pos(al, 18, 8.0, 0.5), al, al, 34);
    seio(1, { e: 'calmo', look: -0.6 }, { e: 'serenoN', look: -0.3 });   // a mão segue no ombro de Lázaro (continua no 35)
  } else if (t < 69.96) {
    // ——— 35 · "'se não ouvem o que já têm,": mais perto e de outro ângulo; Abraão fala calmo, a palma esquerda para cima, estendida para o rico (à esquerda) ———
    _cena = '35 ouvem'; _foco = ['abraao', 'lazaroC']; _alt = 0.40;
    amb('seio'); hades();
    const al = [(ABR[0] + LZC[0]) / 2, 1.2, (ABR[1] + LZC[1]) / 2];
    camMove(t, 68.02, 69.96, pos(al, 42, 5.6, 0.2), pos(al, 42, 5.45, 0.2), al, al, 34);
    seio(1, { e: fC(68.04, 69.92), look: -0.6, ...umBraco(SOLTO_O, tuDe(TU_AE, ease(t, 68.5, 68.95)), -1), ...(t > 68.75 ? { concha: 'e' } : {}) }, { e: 'serenoN', look: -0.3 }); _falam.push('abraao');
  } else if (t < 72.84) {
    // ——— 36 · "nem com alguém ressuscitando vão mudar'.": os irmãos riem à mesa; a câmera chega ao ROLO fechado esquecido na ponta da mesa ("o que já têm") ———
    _cena = '36 rolo esquecido'; _foco = ['i1', 'i2']; _alt = 0.25;
    amb('casaTarde');
    poeAdereco(ROLO_D, V3(MESA.x - 0.93, MESA_Y + 0.035 + 0.2, MESA.z + 0.3), L); _obj = ['rolo esquecido', [ROLO_D.m]]; _objMin = 0.10;
    const al = [MESA.x - 0.93, 1.0, -1.85];
    camMove(t, 69.96, 72.84, pos(al, -8, 5.8, 1.0), pos(al, -8, 5.3, 0.95), al, al, 34);
    const v36 = grupo(IRM_P, { luz: L, base: { e: 'alegre', ...FRUTA_I }, p: { i1: { look: 0.4, e: t > 70.6 && t < 71.4 ? 'ri' : 'alegre' }, i2: { look: -0.4, e: t > 71.2 && t < 72.0 ? 'ri' : 'alegre' } } }); _foco = ['i1', 'i2'];
    _grupo = { nome: 'eles (os irmãos)', ks: ['i1', 'i2'], n: 2, cabecas: true };
  } else if (t < 75.18) {
    // ——— 37 · "no fim, fica aquele aperto de pensar": a porta do rico ao entardecer; o degrau VAZIO, a muleta encostada, a tigela, os dois cães deitados ———
    _cena = '37 vazio'; _foco = []; _alt = 0;
    amb('casaTarde');
    const al = [LZ[0] + 0.4, 0.45, LZ[1] + 0.4];
    camMove(t, 72.84, 75.18, pos(al, 4, 5.6, 2.0), pos(al, 4, 5.2, 1.85), al, al, 38);
    caes();
  } else if (t < 78.90) {
    // ——— 38 · "como dá pra estar cercado de fartura e ainda assim passar": a LEMBRANÇA (moldura dourada: regra 59); câmera FIXA; o rico sai pela porta e passa
    //      DIRETO para a direita, sem olhar; Lázaro estende a palma, pedindo, e a baixa ———
    _cena = '38 passa'; _foco = ['rico']; _alt = 0.25; _dirKey = 'passa';
    amb('lembra'); moldura(true);
    const al = [RX - 1.55, 0.85, -2.2];
    camAt(pos(al, 0, 8.2, 2.2), al, 40);
    const kx = clamp((t - 75.25) / 2.75), x = lerp(RX - 1.85, RX - 0.45, kx), z = -2.1;   // passa RENTE a Lázaro e segue para a direita, em velocidade constante (0,51 m/s: regra 10)
    P_('rico', x, z, { e: 'serenoN', look: 0.45, ...(kx > 0 && kx < 1 ? passo(t, 6.2) : {}) });
    const kp = ease(t, 76.2, 76.75) * (1 - ease(t, 78.0, 78.55));
    P_('lazaro', ...LZ, lazaroSentado({ look: 0.5, queixo: 0.1, ...pedeLz(kp) })); _fome.push('lazaro');
    const P = cards.rico.m.position; _partida = { rico: proj(P.x, P.y + 0.9, P.z)[0] };
  } else {
    // ——— 39 · "direto pela dor bem na própria porta.": ainda a lembrança; Lázaro de perto, abatido, olhando para onde o rico foi; a câmera se afasta devagar e mostra
    //      a PORTA e os cães ———
    _cena = '39 fim'; _foco = ['lazaro']; _alt = 0.25;
    amb('lembra'); moldura(true);
    const al = [LZ[0] + 0.35, 0.9, LZ[1]];
    camMove(t, 78.9, 81.9, pos(al, 8, 3.2, 1.4), pos(al, 4, 4.6, 1.7), [LZ[0] + 0.05, 0.65, LZ[1]], [LZ[0] + 0.3, 0.6, LZ[1]], 34, 38);
    P_('lazaro', ...LZ, lazaroSentado({ look: 0.5, queixo: lerp(0.1, 0.3, ease(t, 79.6, 80.2)) })); _fome.push('lazaro');
  }
  if (MOLDURA.visible) moldura(true);
  for (const c of CENARIO) { if (c.cx === undefined) { const bb = new THREE.Box3().setFromObject(c.g); c.cx = bb.isEmpty() ? null : (bb.min.x + bb.max.x) / 2; } if (c.cx !== null && Math.abs(c.cx - cam.position.x) > 90) c.g.visible = false; }   // (as árvores de um lugar nunca aparecem no outro)
  if (TESTE) testeQuebra(TESTE, t);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra da AUDIT (sh scratchpad/092/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  // ——— regras gerais (herdadas de 087/091) ———
  if (T === 'cortado' && em('07')) { cards.lazaro.m.position.x -= 0.9; cards.lazaro.m.updateMatrixWorld(); }
  if (T === 'citado' && em('06')) _foco = [];
  if (T === 'antebracoX' && em('01') && _pose.rico) Object.assign(_pose.rico.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('01') && _pose.rico) Object.assign(_pose.rico.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('29') && _pose.ricoH && t > 55.9) { const Pp = _pose.ricoH.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('07') && _pose.lazaro && Math.abs(t - 16.5) < 0.05) _pose.lazaro.blink = true;
  if (T === 'fala' && em('23')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('26')) { hemi.intensity *= 1 + 4 * ease(t, 49.0, 49.3); key.intensity *= 1 + 4 * ease(t, 49.0, 49.3); }
  if (T === 'brilhoCorte' && em('19')) { hemi.intensity *= 0.2; key.intensity *= 0.2; for (const c of Object.values(cards)) if (c.m.visible) c.m.material.color.multiplyScalar(0.25); skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); scene.fog.color.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('07')) camAt([LZ[0], 0.35, LZ[1] + 1.0], [LZ[0], 0.2, LZ[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('29') && _pose.ricoH) _pose.ricoH.palmas = 'd';
  if (T === 'fatia' && em('28') && cards.i5.m.visible) { cards.i5.m.position.x += 0.75; cards.i5.m.updateMatrixWorld(); }
  if (T === 'maosDadas' && em('28')) { const a = _maos.i2, b = _maos.i3; if (a && b) { a[1] = V3(a[1].x, 1.0, a[1].z); b[0] = a[1].clone().add(V3(0.03, 0, 0)); } }
  if (T === 'maoCabeca' && em('24') && _pose.abraao) Object.assign(_pose.abraao.arms, ikRamo(1, 640, 330, 1));
  if (T === 'bracoT' && em('29') && _pose.ricoH) Object.assign(_pose.ricoH.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('28')) ['i1', 'i2'].forEach(k => cards[k].m.visible = false);
  if (T === 'ceuFaixa' && em('17')) { skyMat.uniforms.top.value.set('#8a8a8e'); skyMat.uniforms.hor.value.set('#9a9a9c'); }
  if (T === 'olharNao' && em('18') && _pose.ricoH) { _pose.ricoH.look = 0; _pose.ricoH.cabeca = 0; }
  if (T === 'palmaBarba' && em('23') && _pose.abraao) { Object.assign(_pose.abraao.arms, ikRamo(-1, 270, 470, -1)); _pose.abraao.palmas = 'e'; _pose.abraao.palmasK = 1; }
  if (T === 'rostoTurbante' && em('28') && cards.i3.m.visible) { const P = cards.i2.m.position; cards.i3.m.position.set(P.x + 0.05, 0, P.z - 0.9); cards.i3.m.updateMatrixWorld(); }
  // ——— [091 · regra 192] jump cut e pose no corte ———
  if (T === 'jumpCut' && em('03')) { const al = [RF[0], 1.2, RF[1]]; camAt(pos(al, -25, 4.0, 0.1), al, 36, false); }
  if (T === 'maoCai' && em('03') && _pose.rico && t < 3.9) Object.assign(_pose.rico.arms, { ...SOLTO_O });   // as mãos erguidas do fim do 02 aparecem caídas no começo do 03
  if (T === 'poseSalta' && em('35') && _pose.abraao && t < 68.3) Object.assign(_pose.abraao.arms, ikBaixo(-1, 60, 560));   // a mão esquerda solta do fim do 34 aparece estendida no começo do 35
  // ——— [092] ———
  if (T === 'ombroFrente' && em('24') && _pose.abraao) Object.assign(_pose.abraao.arms, ikRamo(1, 420, 330, 1));
  if (T === 'figRosto' && em('28') && cards.i4.m.visible) { const P = cards.i3.m.position; cards.i4.m.position.set(P.x + 0.08, 0, P.z - 0.8); cards.i4.m.updateMatrixWorld(); }
  if (T === 'figClareia' && em('04') && cards.i2.m.visible) { const F = rostoCartao('i2'); const m = glowT('q', F.x, F.y, F.z + 0.25, 0.9, 1.0); }
  if (T === 'figTransl' && em('10') && cards.lazaro.m.visible) { cards.lazaro.m.material.opacity = 0.5; }
  if (T === 'ferida' && em('07') && _pose.lazaro) _pose.lazaro.marcas = true;
  if (T === 'lazaroEreto' && em('07') && _pose.lazaro) _pose.lazaro.lean = 0;
  if (T === 'lazaroRi' && em('07') && _pose.lazaro) _pose.lazaro.e = 'alegre';
  if (T === 'caoFrente' && em('11')) { const d = cam.position.clone().sub(CAES[0].G.position); CAES[0].G.rotation.y = Math.atan2(-d.z, d.x); CAES[0].G.updateMatrixWorld(true); }
  if (T === 'caoPerto' && em('11')) { CAES[0].G.position.set(LZ[0] - 0.45, 0, -2.0); CAES[0].G.rotation.y = 0; CAES[0].G.updateMatrixWorld(true); }
  if (T === 'caoEmPe' && em('37')) { const c = _caes[0]; if (c) c.k = 0.4; }
  if (T === 'fogoRico' && em('25') && cards.ricoH.m.visible) { const P = cards.ricoH.m.position; glowT('q', P.x + 0.4, 0.8, P.z, 0.8, 0.6); }
  if (T === 'ricoGrita' && em('25') && _pose.ricoH) _pose.ricoH.e = 'grita';
  if (T === 'anjoSemAsa' && em('14')) ASAS.anjo2.forEach(a => a.m.visible = false);
  if (T === 'anjoCabeca' && em('14')) { const a = cards.lazaroC.m.position; cards.anjo2.m.position.set(a.x + 0.05, a.y + 1.8, a.z); cards.anjo2.m.updateMatrixWorld(true); }
  if (T === 'asaFora' && em('14')) { const p = cam.position; camAt([p.x, p.y, p.z - 3.5], [NX, 2.0, 0], 42, false); }
  if (T === 'abismoEstreito' && em('26')) camAt([HX + 90, 40, -8], [HX, -2, -8], 30, false);
  if (T === 'abismoGente' && em('26')) pessoa('ricoH', HX + 2, -2.4, { e: 'sad', ...SOLTO_O }, '#ffffff');
  if (T === 'direcao' && em('22')) { const al = [RE[0], 1.4, RE[1]]; camAt(pos(al, -62, 2.4, 0.05), al, 30, false); }
  if (T === 'roloPeq' && em('30')) { const al = [ABR2[0], 1.05, ABR2[1]]; camAt(pos(al, 40, 7.5, 0.2), al, 36, false); }
  if (T === 'chaoBaixo' && em('07')) camAt([LZ[0] + 1.2, 1.2, LZ[1] + 3.0], [LZ[0], 0.6, LZ[1]], 36, false);
  if (T === 'caoBorda' && em('11')) { CAES[0].G.position.x -= 0.8; CAES[0].G.updateMatrixWorld(true); }
  if (T === 'maosArco' && em('15') && t > 29.32 && t < 29.6) { const a = _maos.abraao, b = _maos.lazaroC; if (a && b) b[0] = a[1].clone().add(V3(0.03, 0, 0)); }   // a mão de Abraão A CAMINHO do ombro encostada na de Lázaro: o toque não pode mais desligar a regra
  // (rostoP está DENTRO do plano 10: p2 a 0,45 m de p1, como no v93 reprovado)
  // (ombro10 está DENTRO da maoOmbro: o alvo desce 0,26 m e a auditoria mede o ombro DESENHADO)
}

window.DUR = DUR;
window.render = render;
const PASSO = 1 / 30;
window.AUDIT = t => {
  // [091 · regra 192] no PRIMEIRO quadro de cada plano, o último quadro do plano anterior (t − 1/30) é renderizado e comparado (sem estado: vale em qualquer ordem)
  const corte = CORTES.some(c => c > 0 && c > t - 2 * PASSO + 1e-6 && c <= t + 1e-6); let snapA = null;
  if (corte) { render(t - PASSO); snapA = snapJC(); }
  // [092 · regra 193] rosto clareado medido em TODOS os cartões visíveis (res.todos), não só nos nomeados
  _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco), baseT = lumRosto(r0.todos); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco), comT = lumRosto(r.todos);
  if (snapA) { const sB = snapJC(); if (snapA.cena !== sB.cena) { const e = jumpCut(snapA, sB); r.caixas.push(...e); r.corte = { de: snapA.cena, para: sB.cena, n: e.length }; } }
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro();
  for (const k of Object.keys(comT)) { if (!(baseT[k] > 0) || r.foco.some(q => q.k === k)) continue; const c = comT[k] / baseT[k] - 1; if (c > 0.25) r.caixas.push(`ROSTO de ${k} (figurante) clareado por efeito +${(c * 100).toFixed(0)}% [regra 193]`); }
  { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230 && TETO_VISTO()) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); }   // [regra 33]
  if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`);   // [regra 15]
  { // [077 · regras 15/99/104] brilho em JANELA DESLIZANTE de 0,5 s, atravessando os cortes: |Δ| > 30 entre quaisquer dois quadros a ≤ 0,5 s = ERRO
    const h = _brHist; if (h.length && h[h.length - 1].t > t + 1e-6) h.length = 0; while (h.length && t - h[0].t > 0.5 + 1e-6) h.shift();
    if (!h.length || h[h.length - 1].t < t - 1e-6) { for (const q of h) if (Math.abs(q.b - r.brilho) > 30) { r.caixas.push(`BRILHO salta ${q.b.toFixed(0)} → ${r.brilho.toFixed(0)} em ${(t - q.t).toFixed(2)} s${q.cena !== r.cena ? ' (atravessa o corte ' + q.cena + ' → ' + r.cena + ')' : ''}`); break; }
      h.push({ t, b: r.brilho, cena: r.cena }); } }
  r.camKey = _camKey; if (_partida) r.partida = _partida;
  r.foco.forEach(q => { delete q.F; delete q.rr; }); delete r.todos; return r; };
// [077] medida no quadro RENDERIZADO, em faixas de 5% da altura: cor média (max−min dos canais, luminância) e textura (max−min da luminância dentro da faixa)
window.FAIXAS = t => { render(t); const gl = R.getContext(), out = []; gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _buf);
  for (let f = 0; f < 20; f++) { const y0 = Math.round(H * (1 - (f + 1) / 20)), y1 = Math.round(H * (1 - f / 20)); let r = 0, g = 0, b = 0, n = 0, lo = 999, hi = -1;
    for (let y = y0; y < y1; y += 7) for (let x = 20; x < W - 20; x += 11) { const i = (y * W + x) * 4, L = 0.299 * _buf[i] + 0.587 * _buf[i + 1] + 0.114 * _buf[i + 2]; r += _buf[i]; g += _buf[i + 1]; b += _buf[i + 2]; n++; lo = Math.min(lo, L); hi = Math.max(hi, L); }
    r /= n; g /= n; b /= n; out.push({ f: f * 5, rgb: [r, g, b].map(Math.round), spread: Math.round(Math.max(r, g, b) - Math.min(r, g, b)), lum: Math.round(0.299 * r + 0.587 * g + 0.114 * b), tex: Math.round(hi - lo) }); }
  return out; };
window._cards = cards; window._ev = s => eval(s);   // (depuração)
render(0);
window.READY = true;
