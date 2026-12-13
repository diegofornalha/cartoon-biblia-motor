// 084 · José interpreta os sonhos do faraó (Gênesis 41) — narração 081_jose-sonhos-farao.mp3 (92,48 s; a última palavra termina em 92,4) — estilo Cartoon 3D.
// Sem texto, letras ou números (as paredes do palácio têm só faixas e flores de lótus). Deus só como LUZ (contraluz atrás dos ombros de José em "não depende de mim": regras 28/128).
// O faraó: nemes listrado dourado e azul (a coroa egípcia simples) e colar. José: na prisão (barba, túnica gasta) → barbeado e trocado (túnica clara) → de LINHO FINO
//   (a troca acontece ATRÁS de um lençol erguido por dois servos: nada de nudez) → com o COLAR (o adereço desenhado igual ao colar do cartão: regra 43) e o ANEL.
// Os SONHOS ficam na MOLDURA dourada, num tom lilás (regra 59); a LEMBRANÇA da prisão e as VISÕES do futuro, na moldura, em tom dourado.
//   7 vacas GORDAS e 7 MAGRAS, 7 espigas BOAS e 7 SECAS, contáveis (regra 134). "Devoram": as magras chegam e as gordas ENCOLHEM e somem num brilho de sonho
//   atrás delas (nada de mordida: regra 20); as magras continuam magras.
// Lugares: prisão (x = −200), quarto do faraó (−100), palácio (0), Nilo do sonho (200), campo das espigas (260), terra seca (370), celeiros (400).
// Base: 081-galatas5 (a história aprovada mais recente: pessoa, ik/ikRamo/gesto/reta/conchaDe, auditoria completa com os blocos [062]…[081]) + bloco [084] da auditoria
//   (contagem, devorar sem violência, moldura do sonho, olhar, distância do "dar", José sem barba depois de barbeado, troca de roupa coberta).
//   Casos que PRECISAM falhar: testeQuebra() (?teste=…), em scratchpad/084/testes.sh.


import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 93.28;   // áudio (92,48) + respiro de 0,8 s do render.sh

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
// ═════════ [084] LUGARES (distantes no mundo: um chão nunca invade o outro) ═════════
//   PRISÃO x = −200 · QUARTO do faraó x = −100 · PALÁCIO x = 0 · NILO do sonho x = 200 · CAMPO de espigas x = 260 · CELEIROS / Egito x = 400 · TERRA SECA x = 370
const CX = -200, QX = -100, PX = 0, NX = 200, EX = 260, GX = 400, FX = 370;
const pisoTx = (cor, linha, rep) => textura(cor, g => { g.strokeStyle = linha; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,250,235' : '120,90,60'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }, rep);
const blocoTx = (cor, rep = 1) => textura(cor, g => { g.strokeStyle = 'rgba(40,30,50,.45)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let i = 0; i < 4; i++) { const x = i * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,220,240' : '40,30,50'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 12, 3 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); } }, rep);
// [regras 109/120] colunas e troncos entram no CENARIO com o eixo (a AUDIT acusa aresta atrás de uma cabeça); as do palácio são FIXAS (arquitetura: nunca somem do plano)
function colunaEg(x, z, h = 5.2, r = 0.34, cor = '#e8d8b0') { const G = grupoCen('coluna', [[V3(x, 0, z), V3(x, h, z), r]]); CENARIO[CENARIO.length - 1].fixo = true;
  add(G, new THREE.Mesh(cil(r, r * 1.08, h, 16), toon(cor)), x, h / 2, z, 0.035);
  for (const [y, c] of [[0.5, '#3a6ac0'], [0.62, '#c0402a'], [h - 0.9, '#3a8a7a'], [h - 0.78, '#3a6ac0']]) add(G, new THREE.Mesh(cil(r + 0.02, r + 0.02, 0.09, 16), toon(c)), x, y, z, 0);
  add(G, new THREE.Mesh(cil(r * 1.55, r * 0.95, 0.55, 16), toon('#7aa86a')), x, h + 0.2, z, 0.03);   // capitel de lótus (aberto, verde)
  add(G, new THREE.Mesh(box(r * 3.4, 0.2, r * 3.4), toon('#d8c49a')), x, h + 0.55, z, 0.03); return G; }

// ——— PRISÃO (x = −200): chão de pedra, paredes de blocos, janela alta com grades; a LUZ DA JANELA (prática, fria) é um retângulo que anda no chão ———
const PRISAO_LUZ = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.75), new THREE.MeshBasicMaterial({ color: '#fff0c8', transparent: true, opacity: 0.38, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2 }));
{ add(scene, new THREE.Mesh(box(12, 0.06, 10), toon('#ffffff', { map: blocoTx('#7a7284', 3) })), CX, 0, 0, 0);
  add(scene, new THREE.Mesh(box(8, 4.6, 0.4), toon('#ffffff', { map: blocoTx('#8a8496', 2) })), CX, 2.3, -2.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.4, 4.6, 6), toon('#ffffff', { map: blocoTx('#847e90', 2) })), CX + s * 3.6, 2.3, 0.2, 0.04);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.7), new THREE.MeshBasicMaterial({ color: '#a8d4f0', fog: false })), CX + 1.3, 3.25, -2.38, 0);
  for (let i = -1; i <= 1; i++) add(scene, new THREE.Mesh(box(0.06, 0.7, 0.06), new THREE.MeshBasicMaterial({ color: INK })), CX + 1.3 + i * 0.25, 3.25, -2.34, 0);
  add(scene, new THREE.Mesh(box(1.7, 0.42, 0.62), toon('#7a6a5a')), CX - 2.2, 0.21, -1.9, 0.03);   // o catre de pedra (no fundo, à esquerda)
  add(scene, new THREE.Mesh(box(1.5, 0.08, 0.5), toon('#c8b48a')), CX - 2.2, 0.46, -1.9, 0.02);    // a esteira
  // a porta de grades (na parede da direita, de lado)
  const ferro = toon('#3a3040'); for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(cil(0.035, 0.035, 2.4, 8), ferro), CX + 3.38, 1.2, -1.6 + i * 0.28, 0.01);
  PRISAO_LUZ.rotation.x = -Math.PI / 2; scene.add(PRISAO_LUZ); }

// ——— QUARTO do faraó (x = −100): noite; parede azul-escura com faixa dourada, janela com a lua, a CAMA egípcia (pés de leão, cabeceira) ———
const CAMA = { x: QX - 0.1, z: -0.75, h: 0.46 };
// ═════════ [084 revisão · regras 1/2/19/63/127] a CAMA DO FARAÓ em 2D, no traço e na paleta dos cartões, vista do alto em 3/4: o colchão, a coberta azul sobre as
//   pernas e o TRONCO do faraó desenhado pelo drawRobed, que gira em torno do QUADRIL (deitado −84° → sentado 0°): as pernas ficam paradas sob a coberta
//   (nunca um cartão inteiro girando como tábua). 2 px do desenho por cm (pxm 0,001) ═════════
const CAMA_OFF = canvas(1600, 2000), CAMA_PX = 0.0008;
function desenhaCama(g, est) { const { th, p } = est, W2 = 2600, H2 = 2200;
  g.clearRect(0, 0, W2, H2); g.lineJoin = 'round';
  const leito = () => { g.beginPath(); g.moveTo(140, 1240); g.lineTo(2460, 1240); g.lineTo(2380, 1760); g.lineTo(220, 1760); g.closePath(); };
  // o estrado dourado (frente) e os pés
  g.beginPath(); g.moveTo(220, 1760); g.lineTo(2380, 1760); g.lineTo(2380, 1900); g.lineTo(220, 1900); g.closePath(); g.fillStyle = '#d8a640'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  for (const x of [300, 2300]) { g.beginPath(); g.roundRect(x - 50, 1900, 100, 150, 20); g.fillStyle = '#c08a30'; g.fill(); g.stroke(); }
  // a cabeceira (à esquerda)
  g.beginPath(); g.roundRect(60, 900, 200, 980, 40); g.fillStyle = '#d8a640'; g.fill(); g.stroke();
  // o colchão
  leito(); g.fillStyle = '#f4ecdc'; g.fill(); g.stroke();
  // o travesseiro
  g.beginPath(); g.ellipse(470, 1430, 230, 120, 0, 0, 7); g.fillStyle = '#3a6ac0'; g.fill(); g.lineWidth = 14; g.stroke();
  // o tronco: desenho do cartão (u 0..600, v 0..1000) girado em torno do quadril (u 300, v 700) pousado em (1180, 1500); só a parte de cima (v < 720)
  const o = CAMA_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, 1600, 2000); o.scale(2, 2); o.translate(100, 0); drawRobed(o, { ...p, semSombra: true }, ELENCO.farao); o.setTransform(1, 0, 0, 1, 0, 0);
  g.save(); g.translate(1330, 1500); g.rotate(th); g.beginPath(); g.rect(-900, -1500, 1800, 1500 + 40); g.clip(); g.drawImage(CAMA_OFF, -800, -1400); g.restore();
  // a coberta azul sobre as pernas (do quadril até os pés), com dobras
  g.beginPath(); g.moveTo(1210, 1330); g.quadraticCurveTo(1800, 1230, 2380, 1300); g.lineTo(2330, 1730); g.quadraticCurveTo(1800, 1800, 1200, 1720); g.quadraticCurveTo(1130, 1530, 1210, 1330); g.closePath();
  g.fillStyle = '#3a5aa8'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(20,30,70,.45)'; g.lineWidth = 10; for (const [a, b] of [[1450, 1350], [1780, 1320], [2080, 1330]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a + 60, 1520, a + 20, 1700); g.stroke(); }
  g.fillStyle = '#e8b830'; g.fillRect(1230, 1700, 1100, 22); }
const CAMA2D = mkAdereco(2600, 2200, desenhaCama, CAMA_PX);
function camaFarao(t, est, luzc) { const A = CAMA2D, key = JSON.stringify([+est.th.toFixed(3), est.p.e, est.p.blink, +(est.p.look || 0).toFixed(2), +(est.p.armL || 0).toFixed(3), +(est.p.armR || 0).toFixed(3)]);
  if (A.key !== key) { A.g.clearRect(0, 0, 2600, 2200); A.desenha(A.g, est); A.t.needsUpdate = true; A.key = key; }
  A.m.visible = true; A.m.position.set(CAMA.x + 0.2, 0.95, CAMA.z + 0.3); A.m.quaternion.copy(cam.quaternion); A.m.material.color.set(luzc); A.m.updateMatrixWorld(); }

{ add(scene, new THREE.Mesh(box(12, 0.06, 10), toon('#ffffff', { map: pisoTx('#8a7a6a', 'rgba(60,40,30,.4)', 4) })), QX, 0, 0, 0);
  const paredeQ = textura('#34407a', g => { g.strokeStyle = 'rgba(120,140,210,.22)'; g.lineWidth = 3; for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) { const x = 28 + i * 58, y = 130 + j * 44; g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x + 12, y); g.lineTo(x, y + 14); g.lineTo(x - 12, y); g.closePath(); g.stroke(); }   // [revisão 2] losangos sutis: a parede não fica chapada
    for (const [y, c] of [[60, '#e8b830'], [84, '#c0402a'], [430, '#e8b830']]) { g.fillStyle = c; g.fillRect(0, y, 512, 14); } g.fillStyle = 'rgba(232,184,48,.5)'; for (let i = 0; i < 8; i++) { g.beginPath(); g.ellipse(32 + i * 64, 470, 12, 22, 0, 0, 7); g.fill(); } }, 1);
  add(scene, new THREE.Mesh(box(12, 5, 0.4), toon('#ffffff', { map: paredeQ })), QX, 2.5, -2.9, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.4, 5, 6), toon('#2e3870')), QX + s * 4.6, 2.5, 0.0, 0.04);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.3), new THREE.MeshBasicMaterial({ color: '#1e2a5a', fog: false })), QX + 0.95, 2.45, -2.68, 0);   // a janela (céu da noite)
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.17, 24), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), QX + 1.12, 2.68, -2.66, 0);   // a lua, acesa desde o início
  for (const [w, h, x, y] of [[1.16, 0.08, 0, 0.69], [1.16, 0.08, 0, -0.69], [0.08, 1.46, 0.54, 0], [0.08, 1.46, -0.54, 0]]) add(scene, new THREE.Mesh(box(w, h, 0.1), toon('#e8b830')), QX + 0.95 + x, 2.45 + y, -2.64, 0.01);
  // [084 revisão] a cama 3D saiu: no quarto, a CAMA e o faraó são um desenho 2D (CAMA2D), visto do alto, com o tronco que se levanta
}
function elipG(rx, ry, rz, ws = 18, hs = 12) { const g = new THREE.SphereGeometry(1, ws, hs); g.scale(rx, ry, rz); return g; }

// ——— PALÁCIO (x = 0): piso claro, parede do fundo com faixas e flores de lótus (NADA de hieróglifo ou letra: regra 20), colunas de lótus, o ESTRADO de dois níveis e o TRONO ———
const ESTR = { z1: -3.3, d1: 2.6, h1: 0.24, z2: -4.4, d2: 1.4, h2: 0.48 };   // nível de baixo (José) e de cima (o trono)
const TRONO = { x: 0, z: -4.75 };
{ add(scene, new THREE.Mesh(box(20, 0.06, 28), toon('#ffffff', { map: pisoTx('#efe2c4', 'rgba(150,120,80,.35)', 10) })), PX, 0, 5, 0);
  const parede = textura('#e8d4a8', g => { for (const [y, c] of [[30, '#3a6ac0'], [52, '#c0402a'], [74, '#3a8a7a'], [440, '#3a6ac0'], [462, '#c0402a']]) { g.fillStyle = c; g.fillRect(0, y, 512, 16); }
    for (let i = 0; i < 8; i++) { const x = 32 + i * 64; g.fillStyle = '#3a8a7a'; g.fillRect(x - 3, 250, 6, 150); g.fillStyle = '#4aa07a'; g.beginPath(); g.moveTo(x, 250); g.lineTo(x - 26, 200); g.quadraticCurveTo(x, 214, x + 26, 200); g.closePath(); g.fill();
      g.fillStyle = '#e8b830'; g.beginPath(); g.ellipse(x, 140, 14, 26, 0, 0, 7); g.fill(); } }, 1);
  const t = parede.clone(); t.needsUpdate = true; t.repeat.set(3, 1);
  add(scene, new THREE.Mesh(box(20, 6.4, 0.4), toon('#ffffff', { map: t })), PX, 3.2, -6.6, 0.05);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.4, 6.4, 14), toon('#ffffff', { map: parede })), PX + s * 9.8, 3.2, -0.6, 0.05);
  add(scene, new THREE.Mesh(box(20.4, 0.4, 14.4), toon('#c8a870')), PX, 6.6, -0.6, 0.04);   // o teto (a câmera nunca vê o céu dentro da sala: lição 027)
  for (const x of [-5.4, 5.4]) for (const z of [-4.8, -1.6, 1.6]) colunaEg(PX + x, z);
  // o estrado (dois níveis, as faces de cima em alturas diferentes: regra 49) e o trono
  add(scene, new THREE.Mesh(box(5.8, ESTR.h1, ESTR.d1), toon('#d8c49a', { map: pisoTx('#e2cfa2', 'rgba(150,120,80,.3)', 2) })), PX, ESTR.h1 / 2, ESTR.z1, 0.03);
  add(scene, new THREE.Mesh(box(3.2, ESTR.h2 - ESTR.h1, ESTR.d2), toon('#c8b080')), PX, ESTR.h1 + (ESTR.h2 - ESTR.h1) / 2 + 0.002, ESTR.z2, 0.03);
  const ouro = toon('#e8b830'), azul = toon('#3a6ac0');
  add(scene, new THREE.Mesh(box(1.05, 0.5, 0.7), ouro), TRONO.x, ESTR.h2 + 0.25, TRONO.z, 0.03);
  add(scene, new THREE.Mesh(box(1.15, 1.9, 0.18), ouro), TRONO.x, ESTR.h2 + 0.95, TRONO.z - 0.38, 0.03);
  add(scene, new THREE.Mesh(box(0.75, 1.1, 0.04), azul), TRONO.x, ESTR.h2 + 1.15, TRONO.z - 0.28, 0.012);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.12, 0.28, 0.7), azul), TRONO.x + s * 0.56, ESTR.h2 + 0.62, TRONO.z, 0.015);   // os braços do trono
  palmeiraVaso(PX - 3.4, -5.6); palmeiraVaso(PX + 3.4, -5.6); }
function palmeiraVaso(x, z) { const G = grupoCen('palmeira-vaso', [[V3(x, 0.5, z), V3(x, 2.2, z), 0.08]]); CENARIO[CENARIO.length - 1].fixo = true;
  add(G, new THREE.Mesh(cil(0.32, 0.24, 0.55, 14), toon('#c0402a')), x, 0.28, z, 0.03); add(G, new THREE.Mesh(cil(0.06, 0.08, 1.7, 8), toon('#8a6a44')), x, 1.4, z, 0.02);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, f = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.2, 4), toon('#4f8a3a')), x + Math.cos(a) * 0.45, 2.25, z + Math.sin(a) * 0.45, 0.025); f.rotation.set(Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2); f.scale.z = 0.3; } }

// ——— o NILO do sonho (x = 200): o rio (água com ondinhas: regra 160), as margens com capim e papiro; o chão do sonho é verde-lilás ———
const RIO = { z0: 0.3, z1: 2.5, y: -0.12 };
const aguaTx = textura('#4a8ac8', g => { for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(${rnd(i) > .4 ? '220,240,255' : '30,70,130'},${.25 + rnd(i * 3) * .3})`; g.lineWidth = 3; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x - 14, y); g.quadraticCurveTo(x, y - 6, x + 14, y); g.stroke(); } }, 6);
const AGUA = new THREE.Mesh(new THREE.PlaneGeometry(44, RIO.z1 - RIO.z0), toon('#ffffff', { map: aguaTx }));
{ const capimS = capim('#8ab86a', 14);
  add(scene, new THREE.Mesh(box(44, 1.4, 20), toon('#ffffff', { map: capimS })), NX, -0.7, RIO.z0 - 10, 0);
  add(scene, new THREE.Mesh(box(44, 1.4, 20), toon('#ffffff', { map: capimS })), NX, -0.7, RIO.z1 + 10, 0);
  add(scene, new THREE.Mesh(box(44, 0.1, RIO.z1 - RIO.z0), toon('#2a4a6a')), NX, -1.35, (RIO.z0 + RIO.z1) / 2, 0);
  AGUA.rotation.x = -Math.PI / 2; AGUA.position.set(NX, RIO.y, (RIO.z0 + RIO.z1) / 2); scene.add(AGUA);
  for (const [x, z, s] of [[-5.2, 0.15, 1], [-4.4, 0.05, 0.8], [4.6, 0.12, 0.9], [5.5, 0.1, 1.1], [-6.4, 2.7, 0.9], [6.2, 2.75, 1]]) papiro(NX + x, z, s);
  for (const [x, z, h] of [[-9, -9, 6], [8.5, -10, 6.5], [-12, -14, 5.5], [3, -16, 6], [13, -13, 5.8]]) palmeira(NX + x, z, h); }
function papiro(x, z, s = 1) { const G = grupoCen('papiro', []); for (let i = 0; i < 5; i++) { const dx = (rnd(i * 3 + x) - 0.5) * 0.4 * s, h = (0.9 + rnd(i * 7 + z) * 0.5) * s, a = (rnd(i * 5) - 0.5) * 0.3;
  const c = add(G, new THREE.Mesh(cil(0.015, 0.02, h, 6), toon('#5a8a3a')), x + dx, h / 2, z, 0.008); c.rotation.z = a; add(G, new THREE.Mesh(new THREE.ConeGeometry(0.13 * s, 0.18 * s, 8), toon('#7ab04a')), x + dx - Math.sin(a) * h, h + 0.04, z, 0.012).rotation.x = Math.PI; } }

// ——— o CAMPO das espigas (x = 260): terra arada com capim baixo ———
{ add(scene, new THREE.Mesh(box(40, 0.06, 30), toon('#ffffff', { map: capim('#a89a5a', 12) })), EX, 0, -6, 0);
  for (const [x, z, h] of [[-7, -9, 5.6], [7.5, -10, 6.0], [-11, -15, 6.2], [12, -14, 5.4]]) palmeira(EX + x, z, h); }

// ——— os CELEIROS e o Egito (x = 400): areia, silos de barro com cúpula; o SILO EM CORTE (meia-cana aberta para a câmera) com o GRÃO que sobe; casas e pirâmides ao fundo ———
const SILO = { x: GX + 0.9, z: -2.6, r: 1.15, h: 2.5 };
const GRAO = new THREE.Group(); scene.add(GRAO);
{ const areia = textura('#e2c48a', g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '150,100,60'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 12);
  add(scene, new THREE.Mesh(box(60, 0.06, 50), toon('#ffffff', { map: areia })), GX, 0, -10, 0);
  // silos inteiros (barro, cúpula, porta escura)
  for (const [x, z, r] of [[-2.6, -3.4, 1.0], [-4.8, -6.0, 1.1], [3.4, -4.6, 1.0], [5.6, -7.2, 1.15], [-1.0, -8.0, 1.05]]) {
    add(scene, new THREE.Mesh(cil(r, r * 1.08, 2.3, 20), toon('#d8b07a')), GX + x, 1.15, z, 0.05);
    add(scene, new THREE.Mesh(new THREE.SphereGeometry(r, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon('#c89a62')), GX + x, 2.3, z, 0.05);
    add(scene, new THREE.Mesh(box(0.55, 0.95, 0.06), new THREE.MeshBasicMaterial({ color: '#3a2620' })), GX + x, 0.48, z + r * 1.04 + 0.02, 0); }
  // o silo EM CORTE: a parede de trás (meia-cana) e o chão; o grão (cilindro dourado com a superfície em monte) cresce de 0,15 até 2,2 m
  const S = SILO, barro = toon('#7a5a3a', { side: THREE.DoubleSide });   // por dentro, escuro: o grão claro se destaca
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(S.r, S.r * 1.06, S.h, 28, 1, true, Math.PI / 2, Math.PI), barro), S.x, S.h / 2, S.z, 0);
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(S.r + 0.08, S.r * 1.06 + 0.08, S.h, 28, 1, true, Math.PI / 2, Math.PI), toon('#c89a62', { side: THREE.BackSide })), S.x, S.h / 2, S.z, 0);
  add(scene, new THREE.Mesh(new THREE.SphereGeometry(S.r + 0.04, 28, 10, Math.PI / 2, Math.PI, 0, Math.PI / 2), toon('#c89a62', { side: THREE.DoubleSide })), S.x, S.h, S.z, 0);   // a meia cúpula (de trás)
  const gm = toon('#f6c84a'), gt = textura('#f6c84a', g => { for (let i = 0; i < 700; i++) { g.fillStyle = i % 2 ? 'rgba(255,230,150,.7)' : 'rgba(170,110,30,.5)'; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 5, 3, rnd(i) * 3, 0, 7); g.fill(); } }, 2);
  const corpo = add(GRAO, new THREE.Mesh(new THREE.PlaneGeometry(2 * S.r - 0.1, 1), toon('#ffffff', { map: gt })), 0, 0.5, 0.01, 0);   // a face do corte: o grão é um bloco dourado que sobe
  const tampa = add(GRAO, new THREE.Mesh(new THREE.CircleGeometry(S.r - 0.04, 28, 0, Math.PI), toon('#ffffff', { map: gt, side: THREE.DoubleSide })), 0, 1, 0, 0); tampa.rotation.x = -Math.PI / 2; tampa.rotation.z = 0;
  const monte = add(GRAO, new THREE.Mesh(new THREE.ConeGeometry(S.r - 0.06, 0.4, 28, 1, false, Math.PI / 2, Math.PI), toon('#ffffff', { map: gt, side: THREE.DoubleSide })), 0, 1.2, 0, 0);
  GRAO.userData = { corpo, tampa, monte }; GRAO.position.set(S.x, 0, S.z);
  // casas da cidade e pirâmides ao fundo (longe, sem contorno pesado)
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(box(2.2 + rnd(i) * 1.6, 1.8 + rnd(i * 3) * 1.4, 2), toon(['#e8d0a4', '#dcc094', '#e2c89c'][i % 3], { map: janelas })), GX - 12 + i * 3.1, 1.2, -15 - rnd(i * 5) * 3, 0.04);
  for (const [x, z, s] of [[-14, -60, 9], [10, -70, 12], [30, -64, 8]]) { const p = add(scene, new THREE.Mesh(new THREE.ConeGeometry(s * 0.75, s, 4), toon('#e0c080')), GX + x, s / 2, z, 0.08); p.rotation.y = Math.PI / 4; }
  for (const [x, z, h] of [[-7.5, -2.5, 5.2], [8.2, -3.0, 5.6], [-10, -10, 6], [12, -11, 5.4]]) palmeira(GX + x, z, h); }
function grao(k) { const S = SILO, h = lerp(0.15, S.h - 0.35, clamp(k)), U = GRAO.userData; U.corpo.scale.y = h; U.corpo.position.y = h / 2; U.tampa.position.y = h + 0.002; U.monte.position.y = h + 0.2; U.monte.scale.y = 0.6 + 0.4 * clamp(k * 2); GRAO.updateMatrixWorld(true); }
grao(0.1);
// ——— a TERRA SECA (x = 370): chão rachado, plantas secas e murchas ———
{ const rach = textura('#c8a878', g => {   // [084 revisão · regra 107] placas de barro seco: uma malha de CÉLULAS fechadas e irregulares (riscos soltos liam como letras)
    const N = 7, P = []; for (let i = 0; i <= N; i++) { P.push([]); for (let j = 0; j <= N; j++) { const borda = i === 0 || j === 0 || i === N || j === N; P[i].push([i * 512 / N + (borda ? 0 : (rnd(i * 13 + j) - 0.5) * 40), j * 512 / N + (borda ? 0 : (rnd(i * 7 + j * 3) - 0.5) * 40)]); } }
    for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '240,220,180' : '120,90,60'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 8, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(90,60,40,.75)'; g.lineWidth = 5; g.lineJoin = 'round';
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { g.beginPath(); g.moveTo(...P[i][j]); g.lineTo(...P[i + 1][j]); g.lineTo(...P[i + 1][j + 1]); g.lineTo(...P[i][j + 1]); g.closePath(); g.stroke(); }
  }, 8);
  add(scene, new THREE.Mesh(box(40, 0.06, 40), toon('#ffffff', { map: rach })), FX, 0.005, -8, 0);
  for (const [x, z] of [[-3.2, -1.8], [2.8, -2.4], [-1.4, -4.0], [3.9, -5.2], [-4.6, -5.6], [0.6, -6.5]]) { const G = grupoCen('planta seca', []);
    for (let i = 0; i < 4; i++) { const c = add(G, new THREE.Mesh(cil(0.012, 0.018, 0.55, 5), toon('#8a6a3a')), FX + x + (i - 1.5) * 0.08, 0.26, z, 0.006); c.rotation.z = 0.5 + (i % 2) * 0.4; } }
  for (const [x, z, h] of [[-9, -12, 5.0], [9, -13, 5.4]]) palmeira(FX + x, z, h); }

// ═════════ [084] as VACAS do sonho (de 069: corpo, pescoço, cabeça com chifrinhos, quatro pernas que andam pela distância; regras 29/134) ═════════
//   GORDA: corpo redondo e cheio, com malhas; MAGRA: corpo estreito, costelas à mostra, ancas ossudas, pernas finas, cabeça baixa. Nenhuma morde ninguém (regra 20).
function criaVaca(gorda, i) {
  const G = new THREE.Group(); scene.add(G);
  // [084] GORDA: malhada (branca com manchas pretas grandes, ou castanha com a cara branca), úbere rosado, corpo cheio; MAGRA: parda-acinzentada, costelas, espinha e ancas à mostra
  const cor = gorda ? ['#f4efe4', '#9a5a32', '#f4efe4', '#c8844a', '#f4efe4', '#7a4a30', '#f4efe4'][i % 7] : ['#9a8a74', '#8a7a66', '#a08e78'][i % 3], mt = toon(cor), casco = toon('#3a2a22');
  const malha = toon(gorda && cor === '#f4efe4' ? '#2a2228' : '#f4efe4'), corpo = gorda ? [0.95, 0.52, 0.47] : [0.9, 0.3, 0.22];
  add(G, new THREE.Mesh(elipG(...corpo), mt), 0, gorda ? 1.05 : 1.08, 0, 0.035);
  if (gorda) { for (const [x, y, z, r] of [[0.25, 1.22, 0.36, 0.26], [-0.42, 1.05, 0.38, 0.3], [-0.05, 1.32, -0.3, 0.24], [0.48, 0.95, -0.36, 0.2], [-0.6, 1.25, -0.25, 0.2]]) add(G, new THREE.Mesh(esfera(r, 12, 8), malha), x, y, z, 0).scale.set(1.25, 0.85, 0.32);   // as malhas grandes
    add(G, new THREE.Mesh(esfera(0.13, 10, 8), toon('#f2a8a8')), -0.3, 0.6, 0, 0.012).scale.set(1.2, 0.8, 1); }   // o úbere
  else { for (let k = 0; k < 5; k++) add(G, new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.02, 6, 16, Math.PI), toon('#4a3a30')), 0.3 - k * 0.13, 1.09, 0, 0).rotation.y = Math.PI / 2;   // as costelas
    add(G, new THREE.Mesh(cil(0.028, 0.028, 1.5, 6), toon('#6a5a4a')), 0, 1.38, 0, 0.01).rotation.z = Math.PI / 2;   // a espinha
    for (const s of [-1, 1]) add(G, new THREE.Mesh(esfera(0.1, 8, 6), mt), -0.66, 1.33, s * 0.13, 0.012); }   // as ancas ossudas
  add(G, new THREE.Mesh(elipG(0.34, gorda ? 0.33 : 0.2, gorda ? 0.3 : 0.17), mt), 0.76, gorda ? 1.25 : 1.15, 0, 0.03);
  const cab = new THREE.Group(); cab.position.set(1.1, gorda ? 1.22 : 1.0, 0); G.add(cab); cab.rotation.z = gorda ? -0.15 : -0.6;   // a magra anda de cabeça baixa
  add(cab, new THREE.Mesh(elipG(0.3, 0.22, 0.21), gorda && cor !== '#f4efe4' ? toon('#f4efe4') : mt), 0.08, 0, 0, 0.03);
  add(cab, new THREE.Mesh(elipG(0.16, 0.15, 0.2), toon(gorda ? '#f2b0a8' : '#b8a48c')), 0.34, -0.1, 0, 0.025);   // o focinho largo
  for (const s of [-1, 1]) { const ch = add(cab, new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.28, 8), toon('#f2ead2')), 0.0, 0.24, s * 0.17, 0.012); ch.rotation.set(s * 1.05, 0, 0.15);   // os chifres, para fora e para cima
    const or = add(cab, new THREE.Mesh(elipG(0.14, 0.05, 0.08), mt), -0.04, 0.08, s * 0.27, 0.012); or.rotation.y = s * 0.5;
    add(cab, new THREE.Mesh(esfera(0.034, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.24, 0.07, s * 0.14, 0); }
  const pernas = [], rp = gorda ? 0.11 : 0.055;
  for (const [px, pz] of [[0.58, 0.2], [0.58, -0.2], [-0.58, 0.2], [-0.58, -0.2]]) { const pg = new THREE.Group(); pg.position.set(px, 0.84, pz * (gorda ? 1.05 : 0.7)); G.add(pg);
    add(pg, new THREE.Mesh(cil(rp, rp * 0.82, 0.76, 10), mt), 0, -0.38, 0, 0.022); add(pg, new THREE.Mesh(cil(rp * 0.95, rp * 1.05, 0.1, 10), casco), 0, -0.79, 0, 0.012); pernas.push(pg); }
  const rabo = add(G, new THREE.Mesh(cil(0.022, 0.022, 0.62, 6), mt), -0.96, 0.85, 0, 0.01); rabo.rotation.z = -0.18;
  add(G, new THREE.Mesh(elipG(0.05, 0.1, 0.05), toon('#2a2228')), -1.01, 0.52, 0, 0.01);
  G.userData = { pernas, cab, gorda }; G.visible = false; return G; }
const VG = Array.from({ length: 7 }, (_, i) => criaVaca(true, i)), VM = Array.from({ length: 7 }, (_, i) => criaVaca(false, i));
const VACAS = [...VG, ...VM];
const ESC_VACA = 0.66;
// põe a vaca: posição (x, y, z), direção ry, fase das pernas (pela distância andada), escala s (a gorda some POR ESCALA, nunca translúcida: regra 14)
function poeVaca(v, x, y, z, ry, fase, s = 1) { v.visible = s > 0.02; v.position.set(x, y, z); v.rotation.set(0, ry, 0); v.scale.setScalar(ESC_VACA * s);
  v.userData.pernas.forEach((pg, i) => { pg.rotation.z = 0.3 * Math.sin(fase + (i === 0 || i === 3 ? 0 : Math.PI)); }); v.updateMatrixWorld(true); }
// ═════════ [084] as ESPIGAS: BOA (haste verde, espiga dourada e cheia, com grãos e barbas) e SECA (haste parda, espiga fina e torta, a ponta QUEIMADA, quase preta) ═════════
function criaEspiga(boa, i) { const G = new THREE.Group(); scene.add(G); const h = boa ? 1.05 : 0.95;
  add(G, new THREE.Mesh(cil(0.014, 0.02, h, 8), toon(boa ? '#8aa84a' : '#8a6a3a')), 0, h / 2, 0, 0.01);
  for (const [y, s] of [[0.32, 1], [0.58, -1]]) { const f = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.42, 4), toon(boa ? '#6ab04a' : '#9a7a48')), s * (boa ? 0.12 : 0.07), boa ? y + 0.12 : y - 0.12, 0, 0.01); f.rotation.z = -s * (boa ? 0.9 : 2.75); f.scale.z = 0.25; }   // a seca: as folhas PENDEM para baixo (horizontais liam como cruz)
  const esp = new THREE.Group(); esp.position.set(0, h, 0); G.add(esp); if (!boa) esp.rotation.z = 2.3 + 0.2 * Math.sin(i * 2.1);   // a seca: a espiga PENDE de cabeça para baixo, murcha   // a seca: torta, caída
  // [084 revisão] espiga de TRIGO: espiguetas pontudas e alternadas, inclinadas para fora, e BARBAS longas (nada de grão redondo em fileira: lia como milho)
  const n = boa ? 8 : 5, cg = boa ? '#e8b030' : '#7a5232';
  for (let k = 0; k < n; k++) { const s = k % 2 ? 1 : -1, y = 0.04 + k * (boa ? 0.042 : 0.045), tam = boa ? 1 - k * 0.05 : 0.7;
    const sp = add(esp, new THREE.Mesh(new THREE.ConeGeometry(0.026 * tam, 0.085 * tam, 6), toon(k >= n - 2 && !boa ? '#2a1a14' : cg)), s * 0.022, y, 0, 0.008); sp.rotation.z = -s * 0.45;
    if (boa) { const bb = add(esp, new THREE.Mesh(cil(0.0025, 0.0025, 0.2, 4), toon('#d8a028')), s * 0.055, y + 0.12, 0, 0); bb.rotation.z = -s * 0.35; } }
  add(esp, new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.09, 6), toon(boa ? cg : '#2a1a14')), 0, 0.06 + n * (boa ? 0.042 : 0.045), 0, 0.008);
  if (boa) for (const s of [-1, 0, 1]) { const bb = add(esp, new THREE.Mesh(cil(0.0025, 0.0025, 0.24, 4), toon('#d8a028')), s * 0.02, 0.06 + n * 0.042 + 0.14, 0, 0); bb.rotation.z = -s * 0.15; }
  G.userData = { esp, boa }; G.visible = false; return G; }
const EB = Array.from({ length: 7 }, (_, i) => criaEspiga(true, i)), ES = Array.from({ length: 7 }, (_, i) => criaEspiga(false, i));
function poeEspiga(e, x, z, s, ry = 0, bal = 0) { e.visible = s > 0.02; e.position.set(x, 0, z); e.rotation.set(0, ry, bal); e.scale.set(s, s, s); e.updateMatrixWorld(true); }

// ═════════ [084] o ANEL (ouro com pedra azul, ~4,5 cm: lê no close), o COLAR de ouro (adereço desenhado IGUAL ao D.colar do toon2: regra 43) e o LENÇOL de linho (o biombo da troca de roupa) ═════════
const ANEL = new THREE.Group(); scene.add(ANEL);
{ add(ANEL, new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.008, 10, 24), toon('#f2c230', { emissive: new THREE.Color('#a07010'), emissiveIntensity: 0.3 })), 0, 0, 0, 0.004);
  add(ANEL, new THREE.Mesh(esfera(0.014, 10, 8), toon('#3a6ac0')), 0, 0.031, 0, 0.003); ANEL.visible = false; }
// o colar no desenho do cartão: moveTo(190,412) quad(300,560 → 410,412) quad(300,440 → 190,412); aqui num canvas 260×170 com o MESMO tamanho (0,002 m/px × escala do cartão)
function desenhaColar(g) { g.save(); g.translate(-170, -392);
  g.beginPath(); g.moveTo(190, 412); g.quadraticCurveTo(300, 560, 410, 412); g.quadraticCurveTo(300, 440, 190, 412); g.closePath();
  g.fillStyle = '#f2c230'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.save(); g.clip(); for (const [k, c] of [[0.45, '#3a6ac0'], [0.75, '#c0402a']]) { g.beginPath(); g.moveTo(190, 412); g.quadraticCurveTo(300, 412 + 148 * k, 410, 412); g.lineWidth = 12; g.strokeStyle = c; g.stroke(); } g.restore(); g.restore(); }
const COLAR = mkAdereco(260, 170, desenhaColar, 0.002);
const COLAR_PEGA = [[30, 22], [230, 22]];   // as pontas do colar (onde as mãos do faraó seguram)
// o LENÇOL de linho fino (branco, barra dourada): os dois servos o seguram pelas pontas de cima, na frente de José, do peito aos joelhos (o rosto fica à vista)
function desenhaLencol(g) { g.beginPath(); g.moveTo(10, 14); g.quadraticCurveTo(200, 30, 390, 14); g.lineTo(380, 330); g.quadraticCurveTo(300, 345, 200, 332); g.quadraticCurveTo(100, 345, 20, 330); g.closePath();
  g.fillStyle = '#fbf8ee'; g.fill(); g.save(); g.clip(); g.fillStyle = '#e8b830'; g.fillRect(0, 300, 400, 50); g.strokeStyle = 'rgba(200,190,160,.6)'; g.lineWidth = 4; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(50 + i * 50, 30); g.quadraticCurveTo(60 + i * 50, 170, 45 + i * 50, 300); g.stroke(); } g.restore();
  g.beginPath(); g.moveTo(10, 14); g.quadraticCurveTo(200, 30, 390, 14); g.lineTo(380, 330); g.quadraticCurveTo(300, 345, 200, 332); g.quadraticCurveTo(100, 345, 20, 330); g.closePath(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
const LENCOL = mkAdereco(400, 350, desenhaLencol, 0.003);   // 1,2 × 1,05 m: na troca cobre do peito aos PÉS (a barra da túnica nova não aparece antes da hora)
const LENCOL_PEGA = [[14, 16], [386, 16]];
// o SACO de grão (pano 2D de 077: desenhaSaco) — cheio, com a boca franzida (regra 118)
const SACO_W = 220, SACO_H = 240;
const mkSaco = () => mkAdereco(SACO_W, SACO_H, desenhaSacoGrao, 0.0019);
const SACOS = Array.from({ length: 5 }, mkSaco), SACO_DAR = mkSaco();

// ——— [084] ELENCO: o FARAÓ (nemes listrado dourado e azul + colar: a coroa egípcia simples, sem letra nenhuma), JOSÉ na prisão (barba, túnica gasta),
//     JOSÉ barbeado e trocado (túnica clara simples), JOSÉ de linho fino (branco com barra dourada) e de COLAR, o COPEIRO-MOR (vinho, com o cálice),
//     o PADEIRO (turbante branco), o GUARDA (nemes branco e azul), seis MAGOS/SÁBIOS, dois SERVOS e o POVO de todo lugar ———
const JOSE_BASE = { pele: '#e2b08a', cabelo: '#7a341a', estilo: 'curto' };
const ELENCO = {
  farao: { pele: '#c8905e', manto: '#f6f2e6', barra: '#3a6ac0', faixa: '#f2c230', nemes: ['#f2c230', '#3a6ac0'], colar: '#f2c230', cabelo: '#141018', estilo: 'curto' },
  joseP: { ...JOSE_BASE, manto: '#8e8270', faixa: '#5a4a38', barba: '#7a341a' },
  jose: { ...JOSE_BASE, manto: '#c8a878', faixa: '#7a5a34' },
  joseL: { ...JOSE_BASE, manto: '#fbf8ee', barra: '#e8b830', faixa: '#3a6ac0' },
  joseG: { ...JOSE_BASE, manto: '#fbf8ee', barra: '#e8b830', faixa: '#3a6ac0', colar: '#f2c230' },
  copeiro: { pele: '#d0a07a', manto: '#7e3030', barra: '#e8b830', faixa: '#e8b830', cabelo: '#1a1210', estilo: 'curto' },
  padeiro: { pele: '#b98a62', manto: '#e0d2b4', faixa: '#8a6a4a', cabelo: '#2a1d16', estilo: 'curto', turbante: '#f6f0e2', turbante2: '#d8cca8', barba: '#2a1d16' },
  guarda: { pele: '#b07a4e', manto: '#e8dcc0', faixa: '#c0402a', cabelo: '#141018', estilo: 'curto', turbante: '#f2ead8', turbante2: '#c0402a' },   // [084 revisão] nemes SÓ no faraó
  m1: { pele: '#c8905e', manto: '#2e2a60', faixa: '#e8b830', cabelo: '#141018', estilo: 'careca', barra: '#e8b830' },
  m2: { pele: '#d9a87e', manto: '#5a3a6a', faixa: '#e8e0c8', cabelo: '#9a9690', estilo: 'curto', barba: '#c8c4bc', rugas: true, capuz: '#e8e0c8' },
  m3: { pele: '#b07a4e', manto: '#3a6a5a', faixa: '#e8b830', estilo: 'careca', cabelo: '#141018' },
  m4: { pele: '#c99a72', manto: '#8a4a2a', faixa: '#f2e6c8', turbante: '#e8b830', turbante2: '#b8862a', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  m5: { pele: '#a8724e', manto: '#4a4a8a', faixa: '#e8dcc0', cabelo: '#141018', estilo: 'curto', turbante: '#e8dcc0', turbante2: '#2e2a60' },
  m6: { pele: '#d0a07a', manto: '#7a6a3a', faixa: '#3a2a1a', cabelo: '#9a9690', estilo: 'curto', barba: '#b0aca4', rugas: true },
  s1: { pele: '#b07a4e', manto: '#7a5a3a', faixa: '#e8b830', cabelo: '#141018', estilo: 'curto' },
  s2: { pele: '#c8905e', manto: '#3a5a8a', faixa: '#e8dcc0', cabelo: '#141018', estilo: 'curto' },
  c1: { pele: '#c99a72', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#e8dcc0', turbante2: '#c0402a' },
  c2: { pele: '#e2b48c', manto: '#5a6a9a', faixa: '#e6d3b0', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#c8883a', cilios: true },
  c3: { pele: '#b98a62', manto: '#c8883a', faixa: '#6a3a22', cabelo: '#1e1612', estilo: 'longo', capuz: '#8a5a8a', cilios: true },
  c4: { pele: '#d9a87e', manto: '#6a8a5a', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  c5: { pele: '#8a5a3e', manto: '#8a6a4a', faixa: '#e8b830', cabelo: '#9a9690', estilo: 'curto', barba: '#b0aca4', turbante: '#f2f0e6', turbante2: '#3a6ac0' },
  c7: { pele: '#a8724e', manto: '#d8c060', faixa: '#3a5a3a', cabelo: '#1e1612', estilo: 'curto', capuz: '#3a6a5a' },
  c8: { pele: '#e2b48c', manto: '#8a3a2a', faixa: '#e8dcc0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#3a3a4a', turbante2: '#e8b830', listras: ['#8a3a2a', '#e8dcc0', '#3a6ac0'] },
  c6: { pele: '#e2b48c', manto: '#7a3a6a', faixa: '#e8dcc0', cabelo: '#2a1d16', estilo: 'curto' },
};
const HD = { farao: 2.6, joseP: 2.6, jose: 2.6, joseL: 2.6, joseG: 2.6, copeiro: 2.2, padeiro: 1.8, guarda: 1.6 };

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
  Object.assign(_pose[k], { concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, abracaSaco: p.sacoAbraco !== undefined });   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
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
function lagrimas(t, k, ts, chaoY = 0.05, esc = 1) {
  const po = _pose[k] || {}, ac = deslCabeca(po), ng = po.nega || 0;
  for (const [i, t0] of ts.entries()) { const a = t - t0; if (a < 0 || a > 1.4) continue; const s = i % 2 ? 1 : -1;
    const P0 = poseCartao(k, 300 + ng + s * 150, 300 + ac), P1 = poseCartao(k, 300 + ng + s * 205, 322 + ac);
    if (P1.y > P0.y - 0.02) P1.y = P0.y - 0.02;
    let P, fase = 'olho';
    if (a <= 0.12) P = P0.clone();
    else { const f = sm(Math.min(1, (a - 0.12) / 0.18)); P = P0.clone().lerp(P1, f); fase = 'sai'; }
    if (TESTE === 'lagrimaSobe' && fase === 'sai') P.y += 0.12 * sm(Math.min(1, (a - 0.12) / 0.18));
    if (TESTE === 'lagrimaNariz' && fase !== 'olho') P.copy(poseCartao(k, 300 + s * 20, 300 + ac + 60 * Math.min(1, (a - 0.12) / 0.18)));
    if (a > 0.3) { const c = a - 0.3; fase = 'cai'; P.y -= 4.9 * c * c; P.addScaledVector(V3(1, 0, 0).applyQuaternion(cam.quaternion), s * 0.05 * c); }
    if (a > 0.12 && a < 1.1) for (const f of [0.3, 0.6, 0.9]) gota(aCam(P0.clone().lerp(P1, f * Math.min(1, (a - 0.12) / 0.18)), 0.035), 0.42 * esc);   // [075 revisão · ponto 10] o TRAÇO do canto do olho para fora
    if (P.y < chaoY) continue;
    gota(aCam(P, 0.04), (a < 0.12 ? 0.6 + 0.4 * a / 0.12 : 1) * esc);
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
  // ("o faraó acorda": o faraó é o desenho 2D da cama, não um cartão)
  [32.00, 32.64, ['copeiro']],   // "o copeiro-mor lembra"
  [35.84, 36.24, ['joseP']],     // "conta do José na prisão" (a lembrança)
  [40.00, 40.44, ['farao']],     // "o faraó manda"
  [42.48, 42.80, ['jose']],      // "José chega"
  [65.84, 66.36, ['farao']],     // "o faraó olha"
  [74.60, 75.00, ['joseG']],     // "coloca o José"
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
    else if (ergue && br.mao[0] - bl.mao[0] < 110) _juntas[k] = br.mao[0] - bl.mao[0]; }
  // (G · regras 6/26/52) FATIA de cartão na borda de LADO: parte do corpo (u 150–450, ombro e joelho) dentro e parte fora do quadro = ERRO
  for (const [k] of vis) { let den = 0, fora = 0; for (const u of [80, 520]) for (const v of [330, 700]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[1]) > 1) continue; if (Math.abs(q[0]) <= 1) den++; else fora++; }
    if (den && fora && !_insert) res.caixas.push(`${k}: FATIA na borda de lado do quadro`); }
  // ——— [075] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (L · regra 12, de 072) LÁGRIMAS: nascem fora do nariz (|u−300| ≥ 85), nunca passam pelo rosto (v 330–480 com |u−300| < 150) e só DESCEM (y não sobe entre quadros)
  if (_t !== _gotaT) { _gotaPrev = _gotaCur; _gotaCur = {}; _gotaT = _t; }
  for (const g of _gotasReg) { const [u, v] = localCabeca(g.dono, g.P), du = Math.abs(u - 300);
    if (g.fase === 'olho' && du < 85) res.caixas.push(`LÁGRIMA de ${g.dono} nasce em cima do nariz (|u−300| ${du.toFixed(0)})`);
    if (v > 330 && v < 480 && du < 150) res.caixas.push(`LÁGRIMA de ${g.dono} passa pelo rosto (|u−300| ${du.toFixed(0)}, v ${v.toFixed(0)})`);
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
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (po.abracaSaco) continue; if ((b.mao[1] > 585 && b.mao[1] < 700 && (b.cot[0] - b.sh[0]) * sd > 45 && (b.cot[0] - b.mao[0]) * sd > 25) || (b.mao[1] > 552 && b.mao[1] < 700 && (b.cot[0] - b.sh[0]) * sd > 60 && Math.abs(b.mao[0] - 300) < 200)) q[k + sd] = 1; } }   // [077 revisão · ponto 6] + a mão na cintura/barriga (v > 552) com o cotovelo MUITO aberto (> 60 px para fora do ombro), mesmo com a mão para dentro do cotovelo   // [077 revisão · ponto 6] + a mão no FLANCO (do lado do quadril) com o cotovelo aberto, mesmo com a mão para fora do cotovelo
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
    if (_ombro && cards[_ombro.quem].m.visible) { const b = bracoPos(_pose[_ombro.quem].arms, _ombro.sd), Hm = poseCartao(_ombro.quem, ...b.mao), a = proj(Hm.x, Hm.y, Hm.z), o = proj(_ombro.P.x, _ombro.P.y, _ombro.P.z), d = Math.hypot(a[0] - o[0], (a[1] - o[1]) * H / W) / 2;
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
    // (V1 · regra 20) DEVORAR SEM VIOLÊNCIA: a cabeça de uma magra nunca chega a < 0,55 m do corpo de uma gorda que ainda está à vista (s > 0,35); a magra continua magra
    for (const m of VM) { if (!visivel(m)) continue; const Hm = m.userData.cab.getWorldPosition(new THREE.Vector3());
      if (m.scale.x > ESC_VACA * 1.001 || m.userData.gorda) res.caixas.push('VACA MAGRA engordou (as magras continuam magras)');
      for (const g of VG) { if (!visivel(g) || g.scale.x < 0.35 * ESC_VACA) continue; const Cg = g.position.clone().add(V3(0, 0.62 * g.scale.x / ESC_VACA, 0));
        if (Hm.distanceTo(Cg) < 0.55 * g.scale.x / ESC_VACA) { res.caixas.push('MORDIDA: a cabeça de uma vaca magra encosta numa gorda (regra 20)'); break; } } }
    // (M1 · regra 59) SONHO, LEMBRANÇA e VISÃO só DENTRO da moldura: vacas, espigas, o padeiro e José de barba junto do copeiro
    const sonhoVis = VACAS.some(visivel) || [...EB, ...ES].some(visivel) || cards.padeiro.m.visible || _precisaMoldura;
    if (sonhoVis && !MOLDURA.visible) res.caixas.push('SONHO/LEMBRANÇA sem a moldura (regra 59)');
    // (O1 · regra 131) VERBO DE OLHAR: depois de _olhar.b a cabeça e as pupilas de k apontam para o lado do alvo (look·lado ≥ 0,5 e cabeça·lado ≥ 4); antes de _olhar.a, não
    if (_olhar && cards[_olhar.k].m.visible) { const po = _pose[_olhar.k] || {}, s = _olhar.lado;
      if (_t >= _olhar.b && (po.look * s < 0.5 || po.cabeca * s < 4)) res.caixas.push(`OLHAR: ${_olhar.k} não vira para o alvo (look ${(po.look || 0).toFixed(2)}, cabeça ${(po.cabeca || 0).toFixed(1)})`);
      if (_t < _olhar.a && po.look * s > 0.3) res.caixas.push(`OLHAR: ${_olhar.k} já olha para o alvo antes do verbo (não há virada no plano)`); }
    // (D1 · regra 135) "DAR" precisa de distância: no começo do trajeto, origem e destino a ≥ 8% da largura na tela
    if (_dar && _dar.obj && _t >= _dar.desde && _t < _dar.desde + 0.05) { const P = _dar.obj.getWorldPosition(new THREE.Vector3()), a = proj(P.x, P.y, P.z), b = proj(_dar.destino.x, _dar.destino.y, _dar.destino.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
      if (d < 0.08) res.caixas.push(`DAR ${_dar.nome}: origem e destino a ${(d * 100).toFixed(1)}% da largura (< 8%)`); }
    // (B1 · "barbeado") José de BARBA (o da prisão) só antes de chegar ao palácio (42,48)
    if (cards.joseP.m.visible && _t > 42.48) res.caixas.push('JOSÉ DE BARBA depois de chegar barbeado');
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
    // (V2 · revisão 2) DEVORAR: a cabeça de uma magra DENTRO da caixa projetada de uma gorda ainda à vista (s > 0,2) = ERRO
    if (_devora) for (const m of VM) { if (!visivel(m)) continue; const h = m.userData.cab.getWorldPosition(new THREE.Vector3()), q = proj(h.x, h.y, h.z);
      for (const g of VG) { if (!visivel(g) || g.scale.x < 0.2 * ESC_VACA) continue; const b = caixaTela([g]); if (b && q[0] > b.x0 && q[0] < b.x1 && q[1] > b.y0 && q[1] < b.y1) { res.caixas.push('MAGRA sobre uma GORDA ainda à vista (parece ataque)'); break; } } }
    // (L1 · troca de roupa sem nudez) no instante da troca (72,2 ± 0,2 s) o LENÇOL cobre José do peito aos joelhos (topo ≥ 1,10 m, base ≤ 0,5 m, as duas bordas fora do corpo)
    if (_cena.startsWith('23') && Math.abs(_t - 72.2) < 0.2) { if (!LENCOL.m.visible) res.caixas.push('TROCA DE ROUPA À VISTA (sem o lençol)'); else { const b = new THREE.Box3().setFromObject(LENCOL.m), J = cards[_foco[0]].m.position;
      if (b.max.y < 1.1 || b.min.y > 0.5 || b.min.x > J.x - 0.3 || b.max.x < J.x + 0.3) res.caixas.push(`TROCA DE ROUPA À VISTA (o lençol não cobre: y ${b.min.y.toFixed(2)}–${b.max.y.toFixed(2)})`); } }
  }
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
const SEED = { farao: 1, joseP: 5, jose: 5, joseL: 5, joseG: 5, copeiro: 11, padeiro: 13, guarda: 17, m1: 19, m2: 23, m3: 29, m4: 31, m5: 37, m6: 41, s1: 43, s2: 47, c1: 53, c2: 59, c3: 61, c4: 67, c5: 71, c6: 73, c7: 79, c8: 83 };
// ——— [084 · regra 111] TABELA DE LUMINÂNCIA por ambiente (brilho médio do quadro medido no render; vizinhos no tempo com |Δ| ≤ 25):
//     prisão ~95 · quarto (noite) ~95 · sonho (lilás, moldura) ~110 · palácio (dia, interior) ~120 · lembrança (moldura dourada) ~110 ·
//     visão fartura ~125 → fome ~110 · terra seca ~130 · celeiros ~130 · fim (tarde → crepúsculo) 125 → 100 ———
Object.assign(AMB, {
  prisao: { top: '#2a2a48', hor: '#4a4060', hs: '#d8d0e8', hg: '#3a3040', hi: 1.5, kc: '#ffe8c8', ki: 1.1, luz: '#eee8f2', fog: '#2a2430', nuv: '#5a5a70' },
  quarto: { top: '#141a40', hor: '#2a3468', hs: '#b8c4f0', hg: '#2a2a48', hi: 2.5, kc: '#c8d0ff', ki: 1.8, luz: '#e4e8f8', fog: '#1a1c30', nuv: '#4a5070' },
  sonho: { top: '#6a5ab0', hor: '#e8b4d0', hs: '#f6eaff', hg: '#5a5a7a', hi: 0.95, kc: '#ffe8f4', ki: 0.72, luz: '#f8f0ff', fog: '#d8c0e0', nuv: '#fff0f8' },
  paco: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff2e0', hg: '#6a5040', hi: 1.05, kc: '#ffe8c8', ki: 0.85, luz: '#fff6ea', fog: '#e8d4b0', nuv: '#ffffff' },
  fomeV: { top: '#a87038', hor: '#f0c888', hs: '#f2d8b4', hg: '#6a5038', hi: 1.45, kc: '#ffc888', ki: 1.15, luz: '#f8e4cc', fog: '#d8b080', nuv: '#f8dcb8' },
  seco: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff0d8', hg: '#7a6040', hi: 1.6, kc: '#ffd8a0', ki: 1.4, luz: '#fff2e2', fog: '#e8d8c0', nuv: '#ffffff' },
  fimTarde: { top: '#4a5ab0', hor: '#f4b484', hs: '#f8d0b0', hg: '#5a4a40', hi: 1.45, kc: '#ffa868', ki: 1.15, luz: '#ffe8d8', fog: '#d8a080', nuv: '#ffc898' },
  egito: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.6, kc: '#fff0d4', ki: 1.4, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
});
// palavras-chave e instantes de AÇÃO (regras 66/108/122/158: ninguém pisca a ±0,3 s delas)
// [084 revisão · regras 66/108/122/158] NUNCA pisca dentro de [início − 0,3; fim + 0,3] de qualquer palavra de 4+ letras (o intervalo da PALAVRA, não só o início),
//   nem a ±0,3 s de um instante de AÇÃO, nem nos primeiros 0,2 s de um plano
const KEYS_I = [[0.22, 0.24], [0.32, 0.76], [0.88, 1.36], [1.44, 1.68], [1.84, 2.16], [2.4, 2.64], [2.72, 3.2], [3.36, 4.16], [4.2, 4.64], [4.96, 5.2], [5.28, 5.52], [5.6, 6.52], [6.8, 7.04], [7.12, 7.44], [7.6, 8], [8.08, 8.24], [8.48, 8.88], [9.28, 9.68], [9.76, 10.32], [10.44, 10.6], [10.64, 11.04], [11.12, 11.72], [11.76, 12.5], [12.56, 12.8], [12.88, 13.44], [13.6, 13.92], [14.16, 15.08], [15.44, 15.68], [15.84, 16.24], [16.76, 16.92], [16.96, 17.44], [17.56, 17.84], [17.92, 18.13], [18.19, 18.64], [19, 19.16], [19.2, 19.68], [19.8, 20], [20.2, 21.47], [21.6, 21.92], [22.2, 22.48], [22.6, 22.72], [22.8, 23.04], [23.6, 24.56], [24.76, 25.36], [25.44, 26.08], [26.12, 26.64], [26.76, 27.44], [27.6, 28], [28.08, 28.4], [28.48, 28.88], [28.96, 29.52], [29.68, 30.16], [30.28, 31.68], [32, 32.56], [32.64, 32.96], [33.72, 34], [34.24, 34.48], [34.64, 35.36], [35.48, 35.64], [35.84, 36.16], [36.4, 36.72], [36.96, 37.04], [37.12, 37.52], [37.84, 38.16], [38.4, 38.64], [38.72, 38.88], [39.08, 39.84], [40, 40.32], [40.44, 40.56], [40.72, 40.88], [41, 41.28], [41.4, 42.4], [42.48, 42.72], [42.8, 43.12], [43.28, 44], [44.04, 44.72], [45.24, 45.36], [45.44, 46.16], [46.2, 46.48], [46.96, 47.2], [48.08, 48.24], [48.4, 48.56], [48.64, 48.96], [49.36, 49.6], [49.68, 50.32], [50.4, 50.56], [50.6, 50.72], [50.8, 50.96], [51.12, 52.08], [52.16, 52.48], [52.56, 52.72], [52.88, 53.36], [53.4, 53.68], [54, 54.64], [54.72, 55.12], [55.36, 55.68], [55.76, 55.92], [56.16, 56.4], [56.8, 57.2], [57.52, 58], [58.2, 58.48], [58.64, 59.68], [59.92, 60.16], [60.24, 60.64], [61.2, 61.36], [62.16, 62.48], [62.64, 62.88], [63.12, 63.44], [63.68, 64], [64.32, 64.56], [64.84, 64.96], [65.04, 65.6], [65.84, 66.24], [66.36, 66.53], [66.77, 67.04], [67.36, 67.6], [67.84, 68.08], [68.12, 68.32], [68.44, 68.72], [69.08, 69.84], [69.88, 70.08], [70.36, 70.72], [70.8, 71.12], [71.2, 71.68], [71.8, 72], [72.08, 72.32], [72.4, 72.96], [73.2, 73.52], [73.76, 74], [74.24, 74.48], [74.6, 74.96], [75, 75.6], [75.68, 75.84], [75.95, 76.72], [76.96, 77.28], [77.44, 78.24], [78.84, 78.96], [79.12, 79.36], [79.44, 79.68], [79.84, 80.48], [80.64, 80.96], [81.4, 81.68], [81.76, 81.92], [82.08, 82.48], [82.52, 82.72], [82.8, 83.52], [83.68, 83.92], [84.28, 84.4], [84.48, 84.8], [85.04, 85.28], [85.36, 85.6], [85.68, 86.4], [86.56, 86.72], [86.76, 86.96], [87, 87.44], [87.6, 88.16], [88.88, 89.2], [89.6, 90], [90.08, 90.24], [90.32, 90.48], [90.68, 91.04], [91.28, 91.6], [91.8, 92.56]];
const KEYS = KEYS_I.map(x => x[0]), ACOES = [2.72, 4.20, 13.60, 15.44, 18.19, 40.75, 43.28, 44.04, 46.64, 47.36, 62.75, 66.36, 70.36, 71.20, 72.20, 73.45, 73.88, 75.95, 81.40, 82.80, 85.36];
const CORTES = [0, 2.29, 6.60, 10.95, 12.45, 15.05, 16.50, 21.35, 24.50, 27.35, 31.70, 35.40, 39.85, 41.30, 42.48, 44.78, 47.90, 52.05, 59.65, 62.00, 65.55, 69.45, 70.36, 71.65, 72.98, 74.22, 78.25, 80.50, 83.50, 86.45];
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
const DIR = { anda: 1, corre: 1 };   // [regra 104] o guarda corre da esquerda para a direita; José entra no palácio da esquerda para a direita
// ——— [084] AUDIT própria ———
let _tAnt = null, _grupo = null, _conta = [], _devora = null, _olhar = null, _precisaMoldura = false, _sonhoObjs = [], _origemDar = null;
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
// ═════════ [084] posições de cada cena ═════════
// as VACAS do sonho (no NILO, x = 200; locais em relação a NX): GORDAS na margem de cá (7, espalhadas em profundidade: contáveis, regra 134);
//   MAGRAS saem da água (4 na beira, 3 ainda no rio, com as pernas na água)
const VG_POS = [[-1.5, 4.3], [0.6, 4.2], [1.55, 6.4], [-0.45, 6.5], [-1.45, 8.6], [1.0, 8.5], [-0.25, 10.4]];
const VG_RY = [0.5, -0.4, -0.9, 0.3, 0.8, -0.6, 0.2];   // depois de sair: viradas de 3/4 (o corpo gordo à vista)
const VM_POS = [[-2.4, 1.7], [-1.6, 1.7], [-0.8, 1.7], [0.0, 1.7], [0.8, 1.7], [1.6, 1.7], [2.4, 1.7]];   // [084 revisão] as 7 magras numa fila só, de frente, na água: contáveis
const VM_RY = [-1.45, -1.65, -1.5, -1.6, -1.68, -1.48, -1.62];
// a vaca i sai da água: de (x0, −1,0, zr) até o alvo (x1, y1, z1) entre t0 e t0 + d; anda virada para o caminho e, parada, gira para a pose (ry)
// a magra sobe da água NO LUGAR (já virada para a pose final): nunca se amontoam
function sobeDaAgua(v, t, t0, d, A, ry) { if (t < t0) { v.visible = false; return; } const y1 = A[1] < 2.45 ? RIO.y - 0.05 : 0; poeVaca(v, NX + A[0], lerp(-1.05, y1, ease(t, t0, t0 + d)), A[1], ry, 0); }
function saiDaAgua(v, t, t0, d, A, ry1, s = 1, yAlvo = 0) {
  const x1 = NX + A[0], z1 = A[1], x0 = NX + A[0] * 0.75, z0 = RIO.z0 + 0.9, k = clamp((t - t0) / d), ke = sm(k);
  const x = lerp(x0, x1, ke), z = lerp(z0, z1, ke), y = lerp(-1.05, yAlvo, clamp(k * 1.7)), dir = Math.atan2(-(z1 - z0), x1 - x0), gira = ease(t, t0 + d, t0 + d + 0.5);
  if (t < t0) { v.visible = false; return; }
  poeVaca(v, x, y, z, lerp(dir, ry1, gira), Math.hypot(x - x0, z - z0) * 7, s); }
// as ESPIGAS (campo x = 260): 7 BOAS em fila (z = 0), 7 SECAS intercaladas um pouco à frente (z = 0,45)
const EB_X = i => EX - 1.35 + 0.45 * i, ES_X = i => EX - 1.125 + 0.45 * i;
// o PALÁCIO: lugares fixos (regras 26/105/113): os magos em duas fileiras na sala, os servos junto às colunas
const LP = { m1: [-1.3, 0.4], m2: [0.0, 0.5], m3: [1.3, 0.4], m4: [-0.65, -0.6], m5: [0.65, -0.6] };   // [084 revisão] cinco: os de trás nos VÃOS dos da frente (ninguém meio escondido)
const FARAO_T = [0, -3.95, ESTR.h2];   // o faraó diante do trono, no nível de cima do estrado
const MAGOS = ['m1', 'm2', 'm3', 'm4', 'm5'];
const BUSCA = { x0: -1.45, x1: 1.45, z: 1.6 };   // a corrida do guarda (14)

function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0;
  ORBES.forEach(m => m.visible = false); _oi = 0; ORB_LEAD.visible = false;
  GOTAS.forEach(m => m.visible = false); _go = 0; _gotasReg = [];
  LUA.visible = false; MOLDURA.visible = false; CANGA.visible = false;
  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA, COLAR, LENCOL, ...SACOS, SACO_DAR, CAMA2D]) A.m.visible = false; MIGALHAS.forEach(m => m.visible = false);
  VACAS.forEach(v => v.visible = false); [...EB, ...ES].forEach(e => e.visible = false); ANEL.visible = false; PRISAO_LUZ.visible = false; grao(1);
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  NUVENS.forEach(n => n.visible = true); CENARIO.forEach(c => c.g.visible = true); CANGA.visible = false; BANC_G.visible = false; PLAT_G.visible = false; MESA_G.visible = false; GRAOS.forEach(m => m.visible = false); INS.m.visible = false; ANEL_P.visible = true; _juntas = {}; _chegadas = []; _perdao = null; _fora = true; _inteiros = []; _lava = null; _jatoMaos = null;
  CILS.forEach(C => C.set(0)); POCA_H.visible = false; POCA_A.visible = false;
  _pega = null; _faces = []; _dirKey = null; _falam = []; _naoOk = null; _serio = false;
  _insert = false; _ombro = null; _segura = []; _canga = null; _cangaChave = false; _briga = null; _paoChave = false; CANGA_CEN.fixo = false; _colunaAberta = true;
  _aberto = false; _grupo = null; _conta = []; _devora = null; _olhar = null; _precisaMoldura = false; _origemDar = null;
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); };
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p }, L, y);
  const fC = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');
  const fA = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');
  const sonho = () => { MOLDURA.visible = true; _precisaMoldura = true; };
  // as vacas e as espigas do sonho entram na CONTA (regra 134) quando todas estão paradas e inteiras
  const contaVacas = (lista, nome) => _conta.push({ nome, objs: lista.filter(v => v.visible) , n: 7 });

  if (t < 2.29) {
    // ——— 01 · "tipo assim, passaram dois anos": José na PRISÃO (barba, túnica gasta), olha a janela alta; o retângulo de LUZ DA JANELA atravessa o chão devagar (o tempo passa) ———
    _cena = '01 prisao'; _foco = ['joseP']; _alt = 0.30; _fora = false;
    amb('prisao');
    const al = [CX + 0.1, 1.05, 0.3];
    camMove(t, 0, 2.29, pos(al, 14, 4.3, 0.2), pos(al, 12, 3.9, 0.18), al, al, 36);
    const k = clamp(t / 2.29); PRISAO_LUZ.visible = true; PRISAO_LUZ.position.set(lerp(CX - 1.6, CX + 1.4, k), 0.04, -1.25 + 0.2 * k); PRISAO_LUZ.scale.set(1 + 0.2 * Math.sin(k * 3), 1, 1);
    P_('joseP', CX + 0.1, 0.3, { e: 'sad', look: 0.35 * ease(t, 0.3, 0.9), ergue: 0.55 * ease(t, 0.3, 1.0), cabeca: 4 * ease(t, 0.3, 1.0) });
  } else if (t < 6.60) {
    // ——— 02 · "e o faraó acorda completamente pilhado com dois sonhos bizarros": de noite, sentado na beira da cama, cochilando; em "acorda" (2,72) a cabeça
    //      sobe de um tranco e os olhos se arregalam; em "pilhado" (4,20) a mão vai ao peito, ofegante; em "bizarros" olha para um lado e outro, sem entender ———
    _cena = '02 acorda'; _foco = []; _alt = 0; _fora = false; _insert = true;   // o faraó é o desenho 2D da cama (CAMA2D): deitado sob a coberta, ele SE SENTA em "acorda"
    amb('quarto');
    const al = [CAMA.x + 0.12, 0.95, CAMA.z + 0.3];
    camMove(t, 2.29, 6.60, pos(al, 0, 4.6, 0.75), pos(al, 0, 4.3, 0.7), al, al, 40);
    const sobe = ease(t, 2.62, 3.05), e = t < 2.70 ? 'sleep' : t < 4.55 ? 'choque' : 'perplexo';
    const mao = peito(ease(t, 3.95, 4.35)), olha = t < 4.9 ? 0 : 0.55 * Math.sin((t - 4.9) * 3.4) * (1 - ease(t, 6.0, 6.4));
    camaFarao(t, { th: lerp(-1.47, 0, sobe), p: { e, blink: false, look: olha, cabeca: 8 * olha, ...mao } }, L);
  } else if (t < 10.95) {
    // ——— 03 · "sete vacas lindas saem do Nilo e do nada aparecem sete vacas magras": o SONHO (moldura, tom lilás); as 7 gordas sobem do rio uma a uma e
    //      se espalham na margem; em "aparecem" (9,76) as 7 magras surgem da água atrás delas ———
    _cena = '03 vacas saem'; _fora = true; sonho();
    amb('sonho');
    const al = [NX, 0.2, 5.4];
    camMove(t, 6.60, 10.95, [NX + 0.05, 11.2, 20.6], [NX + 0.05, 10.9, 20.0], al, al, 42);
    VG.forEach((v, i) => saiDaAgua(v, t, 6.95 + i * 0.16, 1.55, VG_POS[i], VG_RY[i]));
    VM.forEach((v, i) => sobeDaAgua(v, t, 9.55 + i * 0.04, 0.7, VM_POS[i], VM_RY[i]));   // [084 revisão] as magras SURGEM já espaçadas (4 + 3), cada uma no seu lugar
    if (t > 10.0) contaVacas(VG, 'vacas gordas');
    if (t > 10.44) contaVacas(VM, 'vacas magras');
  } else if (t < 12.45) {
    // ——— 04 · "magras, feias": mais perto e mais baixo, as magras (costelas, ancas, cabeça baixa) com as pernas na beira do rio ———
    _cena = '04 magras'; _fora = true; sonho();
    amb('sonho');
    const al = [NX, 0.0, 5.7];
    camMove(t, 10.95, 12.45, [NX, 9.0, 17.6], [NX, 8.8, 17.2], al, al, 40);   // [084 revisão 2] mais baixo (40°): as magras se leem como vacas   // [084 revisão] de 3/4, alto: as 14 vacas inteiras e contáveis
    VG.forEach((v, i) => poeVaca(v, NX + VG_POS[i][0], 0, VG_POS[i][1], VG_RY[i], 0));
    VM.forEach((v, i) => poeVaca(v, NX + VM_POS[i][0], VM_POS[i][1] < 2.45 ? RIO.y - 0.05 : 0, VM_POS[i][1], VM_RY[i], 0.15 * Math.sin(t * 2 + i)));
    if (t < 11.76) { contaVacas(VG, 'vacas gordas'); contaVacas(VM, 'vacas magras'); }
  } else if (t < 15.05) {
    // ——— 05 · "e elas simplesmente devoram as gordas": de novo do alto (outro ângulo); as magras andam até as gordas; cada GORDA encolhe e some num brilho
    //      de sonho por trás da magra que chega (nada de mordida, nada de violência: regra 20); as magras continuam MAGRAS ———
    _cena = '05 devoram'; _fora = true; sonho();
    amb('sonho');
    const al = [NX - 0.05, 0.2, 5.6];
    camMove(t, 12.45, 15.05, [NX + 2.6, 10.4, 19.0], [NX + 2.5, 10.2, 18.6], al, al, 38);
    const devs = [];
    // [084 revisão 2] as GORDAS somem no brilho primeiro (13,25–13,95); as magras só então avançam e param ~1 m do lugar de cada gorda, de lado (nunca por cima)
    VG.forEach((v, i) => { const s = 1 - ease(t, 13.25 + i * 0.05, 13.65 + i * 0.05); poeVaca(v, NX + VG_POS[i][0], 0, VG_POS[i][1], VG_RY[i], 0, s);
      if (s > 0.02 && s < 0.98) for (let q = 0; q < 3; q++) glow(NX + VG_POS[i][0] + (q - 1) * 0.25, 0.55 + 0.2 * q, VG_POS[i][1], 0.45, 0.5 * (1 - s)); });
    const ORD = [0, 4, 3, 6, 1, 5, 2];   // cada magra vai para a gorda na MESMA ordem da esquerda para a direita (os caminhos não se cruzam)
    VM.forEach((v, i) => { const j = ORD[i], A = VM_POS[i], Bp = [VG_POS[j][0] + (i % 2 ? 0.45 : -0.45), VG_POS[j][1] - 0.85], k = ease(t, 13.7 + i * 0.04, 14.6 + i * 0.04), x = NX + lerp(A[0], Bp[0], k), z = lerp(A[1], Bp[1], k);
      const ry = k > 0 && k < 1 ? Math.atan2(-(Bp[1] - A[1]), Bp[0] - A[0]) : k >= 1 ? VG_RY[j] : VM_RY[i];
      poeVaca(v, x, A[1] < 2.45 ? lerp(RIO.y - 0.05, 0, clamp(k * 3)) : 0, z, ry, k * 9); });
    _devora = { magras: VM, gordas: VG };
    if (t > 14.75) contaVacas(VM, 'vacas magras');
  } else if (t < 16.50) {
    // ——— 06 · "aí ele dorme de novo": o faraó, na cama, fecha os olhos e a cabeça cai devagar ———
    _cena = '06 dorme'; _foco = []; _alt = 0; _fora = false; _insert = true;   // o faraó se DEITA de novo (o tronco desce até o travesseiro) e fecha os olhos
    amb('quarto');
    const al = [CAMA.x + 0.2, 0.95, CAMA.z + 0.3];
    camMove(t, 15.05, 16.50, pos(al, 0, 4.4, 0.75), pos(al, 0, 4.25, 0.7), al, al, 40);
    const d = ease(t, 15.3, 15.95);
    camaFarao(t, { th: lerp(0, -1.47, d), p: { e: t < 15.44 ? 'perplexo' : 'sleep', blink: false, ...peito(1 - ease(t, 15.1, 15.45)) } }, L);
  } else if (t < 21.35) {
    // ——— 07 · "e vê sete espigas boas sendo engolidas por sete espigas secas e queimadas": o SONHO 2; as 7 boas (douradas, cheias) balançam; em "engolidas" as 7 SECAS
    //      (pardas, tortas, a ponta queimada) brotam na frente e as boas murcham e somem atrás delas ———
    _cena = '07 espigas'; _fora = true; sonho();
    amb('sonho');
    const al = [EX + 0.25, 1.6, 0.2];
    camMove(t, 16.50, 17.6, [EX + 0.25, 0.75, 12.6], [EX + 0.25, 0.7, 12.2], al, al, 34);   // [084 revisão] câmera baixa: pouca terra vazia; para de avançar antes das secas
    const E7 = 1.45, X7 = i => EX + 0.12 + (EB_X(i) - EX) * 1.08;   // espigas MAIORES (1,45×) e mais espaçadas
    EB.forEach((e, i) => poeEspiga(e, X7(i), 0, E7 * (1 - ease(t, 18.45 + i * 0.1, 19.25 + i * 0.1)), 0, 0.05 * Math.sin(t * 2 + i)));
    ES.forEach((e, i) => poeEspiga(e, X7(i) + 0.245, 0.45, E7 * ease(t, 18.0 + i * 0.1, 18.9 + i * 0.1), 0.3, 0));
    if (t > 16.9 && t < 18.0) _conta.push({ nome: 'espigas boas', objs: EB.map(e => e.userData.esp), n: 7 });
    if (t > 20.2) _conta.push({ nome: 'espigas secas', objs: ES.map(e => e.userData.esp), n: 7 });
    _transf = { nome: 'espigas boas', objs: EB.filter(e => e.visible), P0: V3(EX, 1.35, 0), P: V3(EX, 1.35 * (1 - ease(t, 18.45, 19.85)), 0), naPalavra: false, fim: t > 20.0 };
  }
  // os planos do palácio, da lembrança e do Egito ficam em renderB (o arquivo cresce em blocos)
  else renderB(t, () => L, v => { L = v; }, { amb, P_, fC, fA, sonho, contaVacas });

  if (MOLDURA.visible) moldura(true);   // [084] a moldura presa à câmera JÁ posicionada neste quadro
  if (TESTE) testeQuebra(TESTE, t);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// ═════════ [084] renderB: do palácio (21,35 s) ao fim ═════════
const JOSE_F = [0.95, -1.7];        // José no palácio, no chão, à direita do estrado
const SILO2 = { x: GX + 0.35, z: -3.6, r: 0.85 };
{ add(scene, new THREE.Mesh(cil(SILO2.r, SILO2.r * 1.08, 2.1, 20), toon('#d8b07a')), SILO2.x, 1.05, SILO2.z, 0.05);
  add(scene, new THREE.Mesh(new THREE.SphereGeometry(SILO2.r, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon('#c89a62')), SILO2.x, 2.1, SILO2.z, 0.05);
  add(scene, new THREE.Mesh(box(0.62, 1.15, 0.06), new THREE.MeshBasicMaterial({ color: '#3a2620' })), SILO2.x, 0.58, SILO2.z + SILO2.r * 1.02, 0); }
// a BANCADA de pedra (à esquerda do servo, nunca entre a câmera e ele: regra 167) com os 5 sacos
const BANC = { x0: GX - 1.9, x1: GX - 0.0, z: -1.15, h: 0.68 };
const BANC_G = new THREE.Group(); scene.add(BANC_G);   // só no plano 20 (regra 138: peça presa a um plano fica escondida nos outros)
{ add(BANC_G, new THREE.Mesh(box(BANC.x1 - BANC.x0, BANC.h, 0.55), toon('#ffffff', { map: pedraTx })), (BANC.x0 + BANC.x1) / 2, BANC.h / 2, BANC.z, 0.03); }
const SACO_X = i => BANC.x0 + 0.24 + 0.44 * i, SACO_Y = BANC.h + 0.235;
// grãos caindo do alto (fora do quadro) dentro do silo em corte
const GRAOS = Array.from({ length: 40 }, (_, i) => { const m = add(scene, new THREE.Mesh(elipG(0.025, 0.035, 0.025, 8, 6), toon(i % 3 ? '#f0c040' : '#d89a30')), 0, -9, 0, 0); m.visible = false; return m; });
// o ponto da mão de quem segura um adereço com as duas mãos (o saco, o colar): devolve as poses dos dois braços
function duasMaos(k, A, pegas, luzc, dv = 0) { const a = ptAdereco(A, ...pegas[0]), b = ptAdereco(A, ...pegas[1]); return { arms: { ...SOLTO_O, ...maoNo(k, -1, a, dv), ...maoNo(k, 1, b, dv) }, pegas: [a, b] }; }
// o adereço no peito de k (centro C no mundo, à frente do cartão)
const noPeito = (k, v = 505, du = 0, d = 0.12) => frente(poseCartao(k, 300 + du, v), d);

function renderB(t, getL, setL, Hh) {
  const { amb, P_, fC, fA, sonho } = Hh; let L = getL();
  const am = (a, b, k) => { amb(a, b, k); L = getL(); };
  const magos = (p = {}, base = {}) => grupo(LP, { luz: L, base: { e: 'serenoN', look: 0, ...base }, p });
  const farao = (p = {}) => P_('farao', FARAO_T[0], FARAO_T[1], p, FARAO_T[2]);

  if (t < 24.50) {
    // ——— 08 · "de manhã ele chama todo mundo": o faraó no estrado, preocupado, estende a mão (palma PARA CIMA, regra 58) chamando a sala ———
    _cena = '08 chama'; _foco = ['farao']; _alt = 0.40; _fora = false;
    am('paco');
    const al = [0, 1.42, -3.95];
    camMove(t, 21.35, 24.50, pos(al, 16, 4.6, -0.05), pos(al, 12, 4.2, -0.05), al, al, 34);
    farao({ e: fC(21.9, 24.3), look: 0.3, ...gesto(TU_R, ease(t, 21.75, 22.15)) }); _falam.push('farao');
  } else if (t < 27.35) {
    // ——— 09 · "todo mundo que era especialista no Egito: mago, sábio, geral": os seis na sala, em duas fileiras; em "mago" (25,44) o 1º dá um passo e se curva,
    //      em "sábio" (26,12) o velho de capuz; em "geral" (26,76) todos se curvam ———
    _cena = '09 magos'; _foco = ['m1', 'm2']; _alt = 0.22; _fora = false;
    am('paco');
    const al = [-0.05, 1.0, 0.0];
    camAt(pos(al, 0, 12.2, 0.8), al, 34);
    const passoM = (k, t0) => { const a = clamp((t - t0) / 0.4); return { z: 0.45 * a, anda: t > t0 && t < t0 + 0.4, aceno: 22 * pulso(t, t0 + 0.35, 0.7) }; };
    const st = { m1: passoM('m1', 25.2), m2: passoM('m2', 25.88) }, geral = pulso(t, 26.7, 0.62);
    grupo(LP, { luz: L, posFn: (k, tt) => { const a = k === 'm1' ? clamp((tt - 25.2) / 0.4) : k === 'm2' ? clamp((tt - 25.88) / 0.4) : 0; return [LP[k][0], LP[k][1] + 0.45 * a]; },
      p: Object.fromEntries(MAGOS.map(k => [k, { e: 'serenoN', look: 0, aceno: (st[k] ? st[k].aceno : 0) + 20 * geral, lean: 5 * geral, ...(st[k] && st[k].anda ? passo(t, 7, 0) : {}) }])) });
  } else if (t < 31.70) {
    // ——— 10 · "e ninguém consegue explicar nada, um silêncio constrangedor": os magos dão de ombros (palmas para cima, sem entender), olham uns para os outros;
    //      em "silêncio" (29,68) todos param e baixam os olhos; o faraó, no estrado, balança a cabeça ———
    _cena = '10 ninguem'; _foco = ['farao', 'm1', 'm3']; _alt = 0.15; _fora = false;
    am('paco');
    const al = [-0.1, 1.25, -1.6];
    camMove(t, 27.35, 31.70, pos(al, 0, 13.0, 2.6), pos(al, 0, 12.5, 2.5), al, al, 36);   // [revisão 2] de frente e baixa: as mãos dos de trás ficam abaixo das cabeças da frente   // [revisão 2] câmera ALTA: o faraó, no fundo, fica ACIMA das cabeças dos magos (nenhuma mão dele sobre uma cabeça)
    const dO = conchaDe(SOLTO_O, lin(t, 27.75, 0.5), PERGUNTA), volta = conchaDe(SOLTO_O, 1 - lin(t, 29.35, 0.45), PERGUNTA), braco = t < 29.35 ? dO : volta;
    const cala = ease(t, 29.4, 29.9);
    magos(Object.fromEntries(MAGOS.map((k, i) => [k, { e: 'perplexo', ...(k === 'm1' || k === 'm3' ? braco : { nega: 6 * pulso(t, 28.4, 0.8) * Math.sin(t * 11) }),   /* os das pontas dão de ombros; o do meio e os de trás negam com a cabeça, mãos baixas (nenhuma mão sobre cabeças ou junto de outra mão) */ look: (1 - cala) * 0.5 * Math.sin(t * 2.2 + i * 1.7), queixo: 0.3 * cala }])));
    farao({ e: 'sad', look: 0.4, nega: 6 * pulso(t, 28.3, 0.8) * Math.sin(t * 12), queixo: 0.2 * cala });
  } else if (t < 35.40) {
    // ——— 11 · "aí o copeiro-mor lembra: 'não, para, eu conheço um cara'": o copeiro (com o cálice) de perto; em "lembra" (32,64) ergue o rosto;
    //      em "não, para" (33,20) a palma à frente do peito (regra 3); em "conheço" (34,24) a mão no peito ———
    _cena = '11 copeiro'; _foco = ['copeiro']; _alt = 0.40; _fora = false; _naoOk = 'copeiro';
    am('paco');
    const CP = [2.15, -0.95], al = [CP[0], 1.36, CP[1]];
    camMove(t, 31.70, 35.40, pos(al, 14, 3.2, 0.02), pos(al, 12, 2.95, 0.02), al, al, 34);
    const kN = ease(t, 32.95, 33.25), kP = ease(t, 33.9, 34.25);
    const br = kP > 0 ? reta(NAO_J, PEITO_C, kP) : gesto(NAO_J, kN);
    P_('copeiro', CP[0], CP[1], { e: t < 33.1 ? 'perplexo' : fC(33.15, 35.2), ergue: 0.45 * ease(t, 32.45, 32.85) * (1 - ease(t, 34.6, 35.1)), look: 0.25,
      ...br, ...ikG(-1, 226, 530), calice: 'e', palmas: kN > 0.5 && kP < 0.5 ? 'd' : undefined });
    if (t > 33.15) _falam.push('copeiro');
  } else if (t < 39.85) {
    // ——— 12 · LEMBRANÇA (moldura dourada: regra 59) "conta do José na prisão, que tinha acertado em cheio os sonhos dele e do padeiro": na prisão, José (de barba)
    //      explica com a palma para cima ao copeiro (que sorri em "acertado em cheio") e depois ao padeiro ———
    _cena = '12 lembranca'; _foco = ['joseP', 'copeiro', 'padeiro']; _alt = 0.30; _fora = false; MOLDURA.visible = true; _precisaMoldura = true;
    am('memoria2');
    const al = [CX + 0.02, 1.0, 0.1];
    camMove(t, 35.40, 39.85, pos(al, 2, 8.2, 0.35), pos(al, 0, 7.8, 0.3), al, al, 36);
    const kD = ease(t, 35.95, 36.4) * (1 - 0), volta = lin(t, 38.35, 0.35), kE = ease(t, 38.6, 39.0);
    const braco = volta <= 0 ? gesto(TU_R, kD) : kE <= 0 ? gesto(TU_R, 1 - sm(volta)) : gesto(TU_L, kE);
    P_('joseP', CX, 0.25, { e: fC(35.9, 39.7), look: t < 38.4 ? 0.5 : -0.5, cabeca: t < 38.4 ? 4 : -4, ...braco });
    P_('copeiro', CX + 0.85, 0.0, { ...troca(t, 37.05, 'serenoN', 'alegre'), look: -0.5 });
    P_('padeiro', CX - 0.85, 0.0, { e: 'serenoN', look: 0.5 });
    if (t > 35.9) _falam.push('joseP');
  } else if (t < 41.30) {
    // ——— 13 · "e o faraó manda buscar o José": o faraó estende a palma para o guarda (à direita); o guarda se curva ———
    _cena = '13 manda'; _foco = ['farao', 'guarda']; _alt = 0.25; _fora = false;
    am('paco');
    const al = [0.55, 1.25, -2.8];
    camMove(t, 39.85, 41.30, pos(al, 12, 8.2, 0.3), pos(al, 11, 7.9, 0.3), al, al, 34);
    farao({ e: fC(39.95, 41.0), look: -0.5, ...gesto(TU_L, ease(t, 40.1, 40.45)) }); _falam.push('farao');   // [084 revisão 2] aponta a SAÍDA (à esquerda), longe da cabeça do guarda
    P_('guarda', 1.22, -1.95, { e: 'serenoN', look: -0.5, aceno: 22 * pulso(t, 40.75, 0.5), lean: 5 * pulso(t, 40.75, 0.5) });
  } else if (t < 42.48) {
    // ——— 14 · "correndo": câmera FIXA; o guarda atravessa a sala correndo da esquerda para a direita (≥ 1/3 da largura: regras 10/38) ———
    _cena = '14 corre'; _foco = ['guarda']; _alt = 0.25; _fora = false; _dirKey = 'corre'; CENARIO.forEach(c => { if (c.tipo === 'palmeira-vaso') c.g.visible = false; });
    am('paco');
    camAt([4.3, 1.35, 11.5], [3.3, 1.0, 4.0], 34);
    const k = clamp((t - 41.3) / 1.18), x = lerp(2.75, 3.8, k);
    P_('guarda', x, 4.0, { e: 'serenoN', look: 0.6, ...correG(t) });
    const P = cards.guarda.m.position; _partida = { guarda: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 44.78) {
    // ——— 15 · "José chega barbeado, trocado": José entra (rosto LIMPO, túnica nova e clara); em "barbeado" (43,28) passa a mão no queixo liso;
    //      em "trocado" (44,04) olha a túnica nova e sorri ———
    _cena = '15 chega'; _foco = ['jose']; _alt = 0.40; _fora = false;
    am('paco');
    const al = [-0.42, 1.28, JOSE_F[1]];
    camMove(t, 42.48, 44.0, pos(al, 4, 5.6, 0.1), pos(al, 4, 3.3, 0.05), al, al, 34);
    const kw = clamp((t - 42.5) / 0.62), x = lerp(-0.85, -0.42, kw);
    const kq = ease(t, 42.98, 43.26), kb = ease(t, 43.72, 44.02);
    const br = kb > 0 ? reta(QUEIXO, PEITO_P, kb) : gesto(QUEIXO, kq);
    P_('jose', x, JOSE_F[1], { ...troca(t, 44.4, 'serenoN', 'alegre'), look: 0.1, queixo: 0.35 * kb * (1 - ease(t, 44.35, 44.7)), ...br, bracoFrente: kq > 0.55 && kb < 0.5 ? 'd' : undefined,
      ...(t < 43.12 ? passo(t, 6.5, 0.3) : {}) });
  } else if (t < 47.90) {
    // ——— 16 · "e já manda a real: 'isso não depende de mim'": José de perto (≥ 40%); a mão no peito e a cabeça que nega em "não depende de mim";
    //      em "mim" (47,36) ergue o rosto e abre a palma para cima: a LUZ (Deus dá a resposta) acende ATRÁS dos ombros, vinda de fora (regras 28/128) ———
    _cena = '16 nao depende'; _foco = ['jose']; _alt = 0.40; _fora = false;
    am('paco');
    const al = [-0.42, 1.25, JOSE_F[1]];
    camMove(t, 44.78, 47.90, pos(al, -8, 2.8, 0.04), pos(al, -6, 2.7, 0.04), al, al, 34);   // [084 revisão · regra 78] bem mais perto que o 15 (nada de jump cut)
    const kD = ease(t, 44.95, 45.35), kV = lin(t, 46.25, 0.4), kP = ease(t, 46.35, 46.7) * (1 - ease(t, 46.95, 47.2)), kU = ease(t, 47.2, 47.55);   // a mão esquerda SAI do peito antes de a direita subir (regra 77)
    const am2 = (Bp, k) => ({ ...angMix(SOLTO_O, Bp, k), concha: k > 0.5 ? 'd' : undefined }), dir = kV <= 0 ? am2(TU_C, kD) : kU <= 0 ? am2(TU_C, 1 - sm(kV)) : am2(CEU_C, kU);   // ângulos interpolados: o cotovelo fica SEMPRE baixo (regra 132)
    const esq = flexiona(SOLTO_O, PEITO_I, kP);
    P_('jose', -0.42, JOSE_F[1], { e: fC(44.85, 47.75), look: kU > 0 ? 0 : 0.45, ergue: 0.55 * kU, nega: 6 * pulso(t, 46.75, 0.6) * Math.sin(t * 13),
      armR: dir.armR, bendR: dir.bendR, armL: esq.armL, bendL: esq.bendL, concha: dir.concha });
    { const o = 0.85 * ease(t, 46.55, 47.35), P = atras(poseCartao('jose', 300, 545), 0.12); glowT('p', P.x, P.y, P.z, 1.05, o, 1.85); }   // contraluz ALONGADA atrás dos ombros (regras 28/128: nunca um disco)
    _falam.push('jose');
  } else if (t < 52.05) {
    // ——— 17 · "e quando ouve tudo ele solta a interpretação, como quem liga os pontos": o faraó (no estrado) conta, José ouve assentindo;
    //      em "solta" (49,36) José fala com a palma aberta para ele; em "liga os pontos" (50,80) as duas mãos se abrem ———
    _cena = '17 interpreta'; _foco = ['farao', 'jose']; _alt = 0.25; _fora = false;
    am('paco');
    const al = [0.6, 1.3, -2.7];
    camMove(t, 47.90, 52.05, pos(al, -12, 7.4, 0.25), pos(al, -11, 7.1, 0.22), al, al, 34);
    const kF = ease(t, 48.05, 48.45) * (1 - ease(t, 48.85, 49.25));
    farao({ e: t < 49.3 ? fC(47.95, 49.25) : 'calmo', look: 0.55, ...gesto(TU_R, kF) }); if (t < 49.3) _falam.push('farao');
    const kE = ease(t, 49.25, 49.6), kA = ease(t, 50.55, 50.85);
    const gE = gesto(TU_L, kE), gD = angMix(SOLTO_O, ABRE_J, kA), brJ = { ...gE, armR: gD.armR, bendR: gD.bendR, concha: kA > 0.5 ? true : gE.concha };
    P_('jose', JOSE_F[0], JOSE_F[1], { e: t < 49.3 ? 'calmo' : fC(49.36, 51.9), look: -0.55, aceno: 14 * (pulso(t, 48.3, 0.5) + pulso(t, 48.95, 0.5)), ...brJ });
    if (t > 49.36) _falam.push('jose');
  } else if (t < 59.65) {
    // ——— 18 · VISÃO (moldura dourada: regra 59) "sete anos de fartura vindo com tudo; depois sete anos de fome tão braba que vai apagar a memória da abundância":
    //      o campo do sonho, dourado: as 7 espigas BOAS crescem e as 7 vacas GORDAS pastam; em "fome" (56,16) as boas murcham e somem, as SECAS brotam,
    //      as gordas encolhem e no lugar delas ficam as MAGRAS; a luz dourada se apaga devagar ("apagar a memória") ———
    _cena = '18 visao'; _fora = true; sonho();
    const kf = ease(t, 55.6, 58.6); am('lembra', 'fomeV', kf);
    const al = [EX + 0.15, 0.2, -3.2];
    camMove(t, 52.05, 59.65, [EX + 0.15, 6.8, 10.6], [EX + 0.15, 6.5, 10.0], al, al, 34);
    const cresce = lerp(0.45, 1, ease(t, 52.5, 53.9)), murcha = ease(t, 55.95, 56.75);
    EB.forEach((e, i) => poeEspiga(e, EB_X(i), 0, cresce * (1 - ease(t, 55.95 + i * 0.08, 56.75 + i * 0.08)), 0, 0.06 * Math.sin(t * 2.4 + i)));
    ES.forEach((e, i) => poeEspiga(e, ES_X(i), 0.45, ease(t, 56.0 + i * 0.08, 56.9 + i * 0.08), 0.3, 0));
    VIS_G.forEach(([x, z, ry], i) => { const s = 1 - ease(t, 56.3 + i * 0.06, 57.0 + i * 0.06); poeVaca(VG[i], EX + x, 0, z, ry, 0, s);
      poeVaca(VM[i], EX + x - 0.1, 0, z - 0.25, ry, 0, ease(t, 56.6 + i * 0.06, 57.3 + i * 0.06)); });
    if (t > 54.0 && t < 55.6) { _conta.push({ nome: 'espigas boas', objs: EB.map(e => e.userData.esp), n: 7 }); _conta.push({ nome: 'vacas gordas', objs: VG, n: 7 }); }
    if (t > 58.8) { _conta.push({ nome: 'espigas secas', objs: ES.map(e => e.userData.esp), n: 7 }); _conta.push({ nome: 'vacas magras', objs: VM, n: 7 }); }
    _transf = { nome: 'espigas da fartura', objs: EB.filter(e => e.visible), P0: V3(EX, 1.35, 0), P: V3(EX, 1.35 * cresce * (1 - murcha), 0), naPalavra: t > 56.16 && t < 56.5, fim: t > 57.5 };
  } else if (t < 62.00) {
    // ——— 19 · "e o mais doido é que ele não para aí": José continua, animado, a palma aberta para o faraó; o faraó, no estrado, admirado ———
    _cena = '19 nao para'; _foco = ['jose', 'farao']; _alt = 0.25; _fora = false;
    am('paco');
    const al = [0.55, 1.3, -2.6];
    camMove(t, 59.65, 62.00, pos(al, -6, 7.2, 0.2), pos(al, -5, 6.9, 0.2), al, al, 34);
    farao({ e: 'perplexo', look: 0.55, ergue: 0.25 * ease(t, 60.2, 60.7) });
    P_('jose', JOSE_F[0], JOSE_F[1], { e: fA(59.7, 61.9), look: -0.55, ...gesto(TU_L, ease(t, 59.75, 60.15)) }); _falam.push('jose');
  } else if (t < 65.55) {
    // ——— 20 · VISÃO (moldura) "já emenda um plano pra estocar um quinto de tudo nos anos bons": 4 sacos na bancada + o 5º JÁ no peito do servo, ao lado da ponta
    //      da bancada (cotovelos colados, nada na cintura: regras 4/133); ele leva "um quinto" até a porta do celeiro ———
    _cena = '20 quinto'; _foco = ['s1']; _alt = 0.25; _fora = true; sonho(); BANC_G.visible = true;
    am('lembra'); grao(0.35); hemi.intensity *= 0.88; key.intensity *= 0.88;   // [084 · regra 15] um pouco mais baixo: o corte para o palácio (21) fica com folga
    const al = [GX - 0.5, 1.0, -1.3], al2 = [SILO2.x + 0.05, 1.05, -1.9];
    camMove(t, 63.0, 65.2, pos(al, 0, 9.4, 0.5), pos(al2, 0, 5.6, 0.3), al, al2, 34);   // [084 revisão] os 5 sacos no início; depois a câmera fecha no servo levando 'um quinto'
    const kw = clamp((t - 63.0) / 1.8), x = lerp(BANC.x1 + 0.5, SILO2.x + 0.05, kw), z = lerp(BANC.z, SILO2.z + SILO2.r + 0.4, kw);
    for (let i = 0; i < 4; i++) poeAdereco(SACOS[i], V3(SACO_X(i), SACO_Y, BANC.z), L);
    P_('s1', x, z, { e: 'serenoN', look: -0.3 });
    const sb = sacoBaixo('s1', SACOS[4], L), pg = sb.pegas;
    P_('s1', x, z, { e: 'serenoN', look: kw > 0 ? 0.3 : -0.3, ...sb.arms, segura: true, ...(kw > 0 && kw < 1 ? passo(t, 6.5, 0) : {}) });
    segura('saco', 's1', -1, pg[0], '#c8a874'); segura('saco', 's1', 1, pg[1], '#c8a874');
    if (t < 63.0) _conta.push({ nome: 'sacos', objs: SACOS.map(s => s.m), n: 5 });
  } else if (t < 69.45) {
    // ——— 21 · "e o faraó olha e pensa: 'como eu vou achar alguém melhor que isso?'": o faraó de perto; em "olha" (66,36) vira a cabeça e os olhos para José
    //      (à direita, como no plano 17); em "pensa" a mão vai ao queixo; em "melhor" (68,44) sorri e DESCE do estrado (dois degraus) até José ———
    _cena = '21 pensa'; _foco = ['farao']; _alt = t < 68.45 ? 0.40 : 0.30; _fora = false;
    am('paco');
    const cam21 = tt => { const q = posFarao(tt, 68.45, 69.35, false), kk = ease(tt, 68.35, 69.4); const alv = [lerp(0, q[0] + 0.15, kk), q[2] + 1.5 - 0.25 * kk, q[1]];
      camAt(pos(alv, -6, lerp(3.3, 4.9, kk), -0.1), alv, 34, false); };
    cam21(t); _camSpec = { a: 65.55, b: 69.45, f: cam21 };
    const ko = ease(t, 66.2, 66.55), kq = ease(t, 66.7, 67.05), kd = ease(t, 67.8, 68.15);
    const br = kd > 0 ? gesto(QUEIXO, 1 - kd) : gesto(QUEIXO, kq), q = posFarao(t, 68.45, 69.35, false), anda = t > 68.45 && t < 69.35;
    P_('farao', q[0], q[1], { ...troca(t, 68.3, 'perplexo', 'alegre'), look: 0.7 * ko, cabeca: 6 * ko, ...br, bracoFrente: kq > 0.55 && kd < 0.5 ? 'd' : undefined, ...(anda ? passo(t, 6.5, 0) : {}) }, q[2]);
    _olhar = { k: 'farao', lado: 1, a: 66.2, b: 66.9 };
  } else if (t < 70.36) {
    // ——— 22a · "tira o anel": os dois no chão diante do estrado; o faraó tira o anel da mão esquerda com a direita ———
    _cena = '22a anel'; _foco = ['farao', 'jose']; _alt = 0.40; _fora = false;
    am('paco');
    const al = [(FA_I[0] + JOSE_F[0]) / 2, 1.3, -1.8];
    camMove(t, 69.45, 70.36, pos(al, 0, 5.9, 0.0), pos(al, 0, 5.7, 0.0), al, al, 34);
    const kL = ease(t, 69.55, 69.85), kR = ease(t, 69.65, 69.95), tira = ease(t, 70.02, 70.28);
    const esq = gesto({ ...SOLTO_O, ...ikG(-1, 214, 540) }, kL), dir = gesto({ ...SOLTO_O, ...ikG(1, 336, 512) }, kR);
    P_('farao', FA_I[0], FA_I[1], { e: 'alegre', look: 0.5, armL: esq.armL, bendL: esq.bendL, armR: dir.armR, bendR: dir.bendR, segura: true });
    P_('jose', JOSE_F[0], JOSE_F[1], { e: 'serenoN', look: -0.5 });
    const ML = maoW('farao', -1), MR = maoW('farao', 1), Pa = frente(ML.clone().lerp(MR, tira), 0.02);
    ANEL.visible = true; ANEL.position.copy(Pa); ANEL.quaternion.copy(cam.quaternion); ANEL.updateMatrixWorld();
    for (let q = 0; q < 2; q++) glow(Pa.x, Pa.y + 0.01, Pa.z + 0.01, 0.12 + 0.06 * q, 0.35 * ease(t, 70.0, 70.3));
    if (tira < 0.05 || tira > 0.95) segura('anel', 'farao', tira > 0.5 ? 1 : -1, Pa, '#f2c230');
  } else if (t < 71.65) {
    // ——— 22b · "anel, coloca nele": INSERT DESENHADO (regra 127), aberto NA palavra "anel" (70,36): os dedos do faraó seguram o anel em TODO quadro até ele
    //      pousar na palma aberta de José em "nele" (71,20); depois a mão se abre e sai ———
    _cena = '22b nele'; _foco = []; _alt = 0; _fora = false; _insert = true;
    am('paco');
    const al = [(FA_I[0] + JOSE_F[0]) / 2, 1.0, -1.8];
    camAt(pos(al, 0, 2.0, 0.1), al, 34);
    insertAnel(t);
  } else if (t < 72.98) {
    // ——— 23 · "veste linho fino": dois servos erguem um LENÇOL de linho na frente de José (do peito aos pés; o rosto à vista) e o baixam: ele já está
    //      de LINHO FINO branco com barra dourada (a troca acontece atrás do pano: sem nudez) ———
    const J = t < 72.2 ? 'jose' : 'joseL';
    _cena = '23 linho'; _foco = [J]; _alt = 0.25; _fora = false;
    am('paco');
    const JO = JOSE_F, al = [JO[0], 1.12, JO[1]];
    camMove(t, 71.65, 72.98, pos(al, 0, 9.4, 0.12), pos(al, 0, 9.1, 0.12), al, al, 34);
    const sobe = ease(t, 71.7, 72.0) * (1 - ease(t, 72.4, 72.75)), topo = lerp(0.95, 1.16, sobe), sy = lerp(0.42, 1, sobe);   // embaixo o pano fica FRANZIDO (recolhido nas mãos); erguido, cobre do peito aos pés
    P_(J, JO[0], JO[1], { e: 'alegre', look: 0 });
    const C = V3(JO[0], topo - 0.525 * sy, JO[1] + 0.16);
    poeAdereco(LENCOL, C, L); LENCOL.m.scale.set(1, sy, 1); LENCOL.m.updateMatrixWorld(); const pg = LENCOL_PEGA.map(q => ptAdereco(LENCOL, ...q));
    P_('s1', JO[0] - 0.98, JO[1] + 0.32, { e: 'serenoN', look: 0.4 }); P_('s2', JO[0] + 0.98, JO[1] + 0.32, { e: 'serenoN', look: -0.4 });
    P_('s1', JO[0] - 0.98, JO[1] + 0.32, { e: 'serenoN', look: 0.4, ...SOLTO_O, ...ikFora(1, ...uvVis('s1', pg[0])), segura: true });
    P_('s2', JO[0] + 0.98, JO[1] + 0.32, { e: 'serenoN', look: -0.4, ...SOLTO_O, ...ikFora(-1, ...uvVis('s2', pg[1])), segura: true });
    segura('lençol', 's1', 1, pg[0], '#fbf8ee'); segura('lençol', 's2', -1, pg[1], '#fbf8ee');
  } else if (t < 74.22) {
    // ——— 24 · "dá colar de ouro": o faraó estende o COLAR e José o recebe nas mãos em concha; José o leva ao pescoço (o desenho do colar do cartão tem o MESMO tamanho: regra 43) ———
    _cena = '24 colar'; _fora = false;
    am('paco');
    const FA = [JOSE_F[0] - 0.62, -1.85], JO = JOSE_F, al = [(FA[0] + JO[0]) / 2, 1.22, -1.8];
    camMove(t, 72.98, 74.22, pos(al, 10, 5.9, 0.05), pos(al, 8, 5.6, 0.05), al, al, 34);
    const kD = ease(t, 73.0, 73.45), kS = ease(t, 73.62, 73.86), J = t < 73.88 ? 'joseL' : 'joseG';
    _foco = ['farao', J]; _alt = 0.40;
    P_(J, JO[0], JO[1], { e: 'alegre', look: -0.4 }); P_('farao', FA[0], FA[1], { e: 'alegre', look: 0.45 });
    const PEGA_M = [130, 150], Cf = frente(poseCartao('farao', 430, 455), 0.16), Cj = frente(poseCartao(J, 300, 482), 0.14), Cn = frente(poseCartao(J, 300, 477), 0.012);   // [revisão 2] entregue mais BAIXO (a mão do faraó longe do queixo de José)
    const C = kS > 0 ? Cj.clone().lerp(Cn, kS) : Cf.clone().lerp(Cj, kD);
    if (J === 'joseL') ancora(COLAR, 130, 85, C, L);
    const pm = ptAdereco(COLAR, ...PEGA_M);
    const pm0 = (() => { const [u0, v0] = uvVis('farao', Cf.clone().addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), -0.13)); return ramoDe({ ...SOLTO_O, ...ikFora(1, u0, v0) }, 1); })();   // o ramo do cotovelo FIXO no plano (regra 48)
    const [fu, fv] = uvVis('farao', pm), naMao = { ...SOLTO_O, ...ikRamo(1, fu, fv, pm0) };
    const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), pmF = Cj.clone().addScaledVector(U0, -0.13), [fu2, fv2] = uvVis('farao', pmF), solta = { ...SOLTO_O, ...ikRamo(1, fu2, fv2, pm0) };
    P_('farao', FA[0], FA[1], { e: 'alegre', look: 0.45, ...(kD < 1 ? naMao : angMix(solta, SOLTO_O, ease(t, 73.5, 73.82))), segura: kD < 1 });   // depois de entregar, a mão volta para o lado do corpo
    const mR = (sd, Wp) => { const [u, v] = uvVis(J, Wp); return ikRamo(sd, u, v, ramoDe(CONCHA_P, sd)); }, sob = [ptAdereco(COLAR, 73, 140), ptAdereco(COLAR, 187, 140)];
    const jo = J === 'joseG' ? conchaDe(SOLTO_O, 1 - lin(t, 73.92, 0.25), CONCHA_P) : kD >= 1 ? { ...SOLTO_O, ...mR(-1, sob[0]), ...mR(1, sob[1]), concha: true } : conchaDe(SOLTO_O, lin(t, 72.98, 0.12), CONCHA_P);
    P_(J, JO[0], JO[1], { e: 'alegre', look: kS > 0 ? 0 : -0.4, queixo: 0.25 * kS, ...jo, segura: kD >= 1 });
    if (J === 'joseL') { if (kD < 1) segura('colar', 'farao', 1, pm, '#f2c230'); else { segura('colar', J, -1, sob[0], '#f2c230'); segura('colar', J, 1, sob[1], '#f2c230'); } }
    _dar = J === 'joseL' && kS <= 0 ? { nome: 'colar', obj: COLAR.m, destino: Cj, palavra: 73.45, desde: 73.0, dono: kD < 1 ? 'farao' : J, recebe: J, alt: () => altObj([COLAR.m]) } : null;
  } else if (t < 78.25) {
    // ——— 25 · "e coloca o José praticamente como governador, só abaixo do trono": o faraó SOBE de volta ao trono (dois degraus) e José sobe ao degrau de baixo;
    //      o faraó o apresenta com a palma para cima; a corte se curva em "governador" (75,95); a câmera sobe até o trono em "só abaixo do trono" ———
    _cena = '25 governador'; _foco = ['joseG', 'farao']; _alt = 0.22; _fora = false;
    am('paco');
    const al0 = [0.3, 1.15, -2.0], al1 = [0.3, 1.55, -2.6];
    camMove(t, 74.22, 78.25, [0.55, 4.9, 3.0], [0.45, 5.1, 2.5], [0.45, 1.15, -2.0], al1, 38);
    const q = posFarao(t, 74.3, 75.5, true), kJ = clamp((t - 74.6) / 0.8), jx = lerp(JOSE_F[0], 0.78, kJ), jz = lerp(JOSE_F[1], ESTR.z1 + 0.85, kJ);
    P_('farao', q[0], q[1], { e: 'alegre', look: 0.5, ...gesto(TU_R, ease(t, 75.5, 75.85) * (1 - ease(t, 76.6, 77.0))), ...(t > 74.3 && t < 75.5 ? passo(t, 6.5, 0) : {}) }, q[2]);
    P_('joseG', jx, jz, { e: 'alegre', look: 0, ...SOLTO_O, ...(kJ > 0 && kJ < 1 ? passo(t, 6.5, 0.4) : {}) }, degrau(jz));
    const curva = ease(t, 75.75, 76.15) * (1 - ease(t, 77.3, 77.7));
    magos({}, { e: 'serenoN', aceno: 24 * curva, lean: 7 * curva });
  } else if (t < 80.50) {
    // ——— 26 · "e aí, quando a fome chega de verdade": a terra SECA em placas rachadas, plantas murchas; o povo, triste, com as tigelas VAZIAS; poeira baixa ———
    _cena = '26 fome'; _foco = ['c2', 'c4']; _alt = 0.25; _fora = true;
    am('seco');
    const al = [FX + 0.1, 1.0, -0.3];
    camMove(t, 78.25, 80.50, pos(al, 6, 8.2, 0.8), pos(al, 4, 7.7, 0.75), al, al, 34);
    const LF = { c1: [FX - 0.95, -0.9], c2: [FX - 0.25, 0.15], c4: [FX + 0.55, 0.05], c6: [FX + 1.2, -1.0] };
    grupo(LF, { luz: L, base: { e: 'sad', look: 0, tigela: 0, queixo: 0.25 }, p: { c2: { e: 'sad', look: 0.3, tigela: 0, queixo: 0.3 }, c4: { e: 'sad', look: -0.3, tigela: 0 } } });
    _fome = ['c1', 'c2', 'c4', 'c6'];
    for (let i = 0; i < 8; i++) { const a = t - 79.2 - i * 0.05; if (a > 0 && a < 1.2) fumo(FX - 2.2 + a * 3.6 + i * 0.12, 0.1 + 0.04 * (i % 3), -1.6 - (i % 2) * 0.3, 0.5 + 0.1 * i, 0.45 * Math.sin(Math.PI * a / 1.2), '#e2c89a'); }
  } else if (t < 83.50) {
    // ——— 27 · "o Egito não quebra porque os armazéns estão cheios": o SILO EM CORTE; o servo, na plataforma, despeja um saco na CALHA e o grão escorre para dentro;
    //      o nível SOBE até a boca em "cheios" (82,80); dois do povo olham e se alegram ———
    _cena = '27 cheios'; _foco = ['c1', 'c4']; _alt = 0.18; _fora = true; PLAT_G.visible = true;
    am('egito');
    const al = [GX + 0.95, 1.6, SILO.z + 0.6];
    camAt(pos(al, 0, 12.6, 0.3), al, 36);
    const k = lerp(0.12, 1, ease(t, 80.75, 82.8)); grao(k);
    const LG = { c1: [GX - 0.45, SILO.z + 2.1], c4: [GX + 0.25, SILO.z + 2.3] };
    grupo(LG, { luz: L, p: { c1: { ...troca(t, 81.2, 'perplexo', 'alegre'), look: 0.6 }, c4: { ...troca(t, 81.25, 'perplexo', 'alegre'), look: 0.6 } } });
    // o servo em cima da plataforma segura o saco inclinado (a boca para a calha) com as duas mãos dos lados
    P_('s1', PLAT.x, PLAT.z + 0.15, { e: 'serenoN', look: -0.5 }, PLAT.h);
    const sb = sacoBaixo('s1', SACO_DAR, L, 0, 0), pg = sb.pegas, boca = ptAdereco(SACO_DAR, 110, 40);   // (a boca aberta para a calha, à esquerda dele)   // o saco inclinado: a boca vira para a calha
    P_('s1', PLAT.x, PLAT.z + 0.15, { e: 'serenoN', look: -0.5, ...sb.arms, segura: true }, PLAT.h);
    segura('saco', 's1', -1, pg[0], '#c8a874'); segura('saco', 's1', 1, pg[1], '#c8a874');
    // o fio de grão: da boca do saco à calha, pela calha e da ponta da calha até o grão
    const nivel = 0.15 + (SILO.h - 0.35) * k, caminho = [boca, CALHA.a, CALHA.b, V3(CALHA.b.x, nivel + 0.05, CALHA.b.z)];
    const comp = [0, ...caminho.slice(1).map((P, i) => P.distanceTo(caminho[i]))].map((s => d => s += d)(0)), tot = comp[comp.length - 1];
    GRAOS.forEach((m, i) => { const s = ((t * 1.6 + i / GRAOS.length) % 1) * tot; let j = 1; while (j < comp.length - 1 && comp[j] < s) j++;
      const P = caminho[j - 1].clone().lerp(caminho[j], (s - comp[j - 1]) / Math.max(1e-6, comp[j] - comp[j - 1])); m.visible = t < 82.95; m.position.set(P.x + 0.03 * Math.sin(i * 2.7), P.y + 0.03, P.z + 0.03 * Math.cos(i * 1.9)); });
    _transf = { nome: 'grão no silo', objs: [GRAO], P0: V3(SILO.x, 0.15 + (SILO.h - 0.35) * 0.12, SILO.z), P: V3(SILO.x, nivel, SILO.z), naPalavra: t > 82.8, fim: t > 83.2 };
  } else if (t < 86.45) {
    // ——— 28 · "e gente de todo lugar vem comprar comida dele": José (de colar) junto da sua MESA de sacos, na porta do celeiro, entrega um saco a um estrangeiro
    //      que o recebe no PEITO em "comida" (85,36); atrás dele a FILA de estrangeiros de roupas diferentes avança até a mesa ———
    _cena = '28 compram'; _foco = ['joseG', 'c5']; _alt = 0.2; _fora = true; MESA_G.visible = true;
    am('egito');
    const J = [GX - 0.6, 1.3], Cc = [GX + 0.05, 1.45], al = [GX + 0.95, 1.2, -0.2];
    camMove(t, 83.50, 86.45, pos(al, 0, 13.4, 2.3), pos(al, 0, 13.0, 2.2), al, al, 36);
    const anda = clamp((t - 83.6) / 0.9) + clamp((t - 85.5) / 0.75), FILA = {}; FILA_P.forEach(([k, x, z]) => FILA[k] = [GX + x - 0.28 * anda, z + 0.36 * anda]);   // dois passos para a frente, na direção de José
    grupo(FILA, { luz: L, base: { e: 'serenoN', look: -0.5 }, p: Object.fromEntries(FILA_P.map(([k], i) => [k, { e: 'serenoN', look: -0.5, ...((t > 83.6 && t < 84.5) || (t > 85.5 && t < 86.25) ? passo(t, 6.5, i) : {}) }])) });
    _grupo = { nome: 'gente de todo lugar', ks: ['c5', ...FILA_P.map(q => q[0])], n: 6 };
    for (let i = 0; i < 2; i++) poeAdereco(SACOS[i], V3(MESA.x - 0.2 + 0.4 * i, MESA.h + 0.235, MESA.z), L);
    P_('joseG', J[0], J[1], { e: 'alegre', look: 0.4 }); P_('c5', Cc[0], Cc[1], { e: 'serenoN', look: -0.4 });
    // José segura o saco PELA BOCA amarrada (mão direita); o comprador o recebe no PEITO (v ≈ 505), as duas mãos nos lados; José recolhe o braço pela FRENTE
    const kV = ease(t, 84.6, 85.36), kR = ease(t, 85.45, 85.85);
    const C0 = frente(poseCartao('joseG', 400, 610), 0.14), C1 = frente(poseCartao('c5', 300, 612), 0.14), C = C0.clone().lerp(C1, kV);
    poeAdereco(SACO_DAR, C, L); const boca = ptAdereco(SACO_DAR, 110, 40), lados = [ptAdereco(SACO_DAR, 26, 196), ptAdereco(SACO_DAR, 194, 196)];
    const [ju, jv] = uvVis('joseG', boca), naBoca = { ...SOLTO_O, ...ikBaixo(1, ju, jv) };
    const maosJ = kV < 1 ? naBoca : angMix(naBoca, SOLTO_O, kR);
    const mC = (sd, Wp) => { const [u, v] = uvVis('c5', Wp); return ikRamo(sd, u, v, ramoDe(SOLTO_O, sd)); }, nosLados = { ...SOLTO_O, ...mC(-1, lados[0]), ...mC(1, lados[1]) };
    const maosC = nosLados;
    P_('joseG', J[0], J[1], { e: 'alegre', look: 0.4, ...maosJ, segura: kV < 1 });
    P_('c5', Cc[0], Cc[1], { ...troca(t, 85.75, 'serenoN', 'alegre'), look: -0.4, ...(kV <= 0.75 ? angMix(SOLTO_O, nosLados, ease(t, 84.7, 85.0)) : maosC), concha: kV > 0.3 ? true : undefined, segura: kV >= 1 });   // as palmas para cima, uma de cada lado do saco (regra 32)
    if (kV < 1) segura('saco', 'joseG', 1, boca, '#c8a874'); if (kV > 0.75) { segura('saco', 'c5', -1, lados[0], '#c8a874'); segura('saco', 'c5', 1, lados[1], '#c8a874'); }
    _dar = t < 85.5 ? { nome: 'saco', obj: SACO_DAR.m, destino: C1, palavra: 85.36, desde: 84.6, dono: kV < 1 ? 'joseG' : 'c5', recebe: 'c5', alt: () => altObj([SACO_DAR.m]) } : null;
  } else {
    // ——— 29 · "e fica aquela sensação estranha de que uma noite de sonho pode virar o destino de um país inteiro": José e o faraó, em plano MÉDIO, diante dos
    //      celeiros cheios e das pirâmides inteiras ao fundo; a luz do fim da tarde esfria devagar ———
    _cena = '29 pais'; _foco = ['joseG', 'farao']; _alt = 0.30; _fora = true; MESA_G.visible = true;
    am('egito'); { const k = ease(t, 88.6, 92.4); key.color.lerp(new THREE.Color('#ffb070'), 0.6 * k); hemi.color.lerp(new THREE.Color('#ffd8b8'), 0.4 * k); key.intensity *= 1 - 0.12 * k; }   // [084 revisão] o céu azul de sempre; só a LUZ esquenta (nada de faixa vermelha)
    const al = [GX + 0.05, 1.45, 2.6];
    camMove(t, 86.45, 93.28, pos(al, 0, 6.4, 0.15), pos(al, 0, 6.0, 0.15), al, al, 34);
    P_('farao', GX - 0.38, 2.6, { e: 'alegre', look: 0.4 });
    P_('joseG', GX + 0.45, 2.55, { e: 'alegre', look: -0.4 });
  }
}

// os braços abertos ainda baixos (logo depois de soltar a canga): as palmas para cima à altura do peito
const PALMAS_C = { ...SOLTO_O, ...ikG(-1, 226, 500), ...ikG(1, 374, 500), concha: true };
const LIVRE_BAIXO = { ...ikG(-1, 222, 540), ...ikG(1, 378, 540), concha: true };   // [v82 rev] ao soltar, as mãos só se abrem (palmas para cima) e descem um pouco, à frente do peito   // [v82 rev] as mãos se abrem PARA BAIXO e para fora (longe dos ombros)
const ABRE_P = { ...ikG(-1, 95, 548), ...ikG(1, 505, 548), concha: true };   // "a lei toda": os dois braços abertos, palmas para cima
const PALMAS_F = { ...SOLTO_O, ...ikG(-1, 228, 545), ...ikG(1, 372, 545), concha: true };
const CONCHA_P = { ...ikG(-1, 243, 548), ...ikG(1, 357, 548), concha: true };   // "numa frase só": as mãos em concha à frente do peito, cada uma do SEU lado (regra 85)
const CEU_D = { ...SOLTO_O, ...ikFora(1, 600, 505), concha: 'd' };   // [084 revisão] a palma para cima com o braço ESTENDIDO (cotovelo abaixo do ombro)   // [084] "não depende de mim": a palma direita aberta PARA CIMA, à altura do peito (o rosto é que sobe)
const PEITO_C = { ...SOLTO_O, ...ikG(1, 346, 505) };   // [084] o copeiro: a mão direita no peito (longe da mão do cálice: regra 77)
const TU_E2 = { ...SOLTO_O, ...ikFora(-1, 112, 540), concha: 'e' };   // [084] a palma para o padeiro (menos estendida: as mãos não se tocam, regra 121)
const correG = (t, f = 9) => { const s = Math.sin(t * f); return { armL: 0.3 + 0.35 * s, bendL: -0.15, armR: 0.3 - 0.35 * s, bendR: -0.15, walk: t * f, bob: -Math.abs(Math.sin(t * f)) * 0.02, lean: 8 }; };   // [084] correr: os braços balançam dobrados, cada um do SEU lado
const PESCOCO = { ...ikFora(-1, 200, 420), ...ikFora(1, 400, 420) };   // [084] as mãos nas pontas do colar, junto do pescoço
// [084 revisão · regras 58/75/132] TU_R/TU_L: o braço ESTENDIDO à altura do peito, cotovelo abaixo do ombro, palma para cima (o TU_D antigo era braço em T com o antebraço caído)
const TU_D_T = { ...ikFora(1, 500, 575) };   // (só para o teste: o braço em T antigo)
const TU_R = { ...SOLTO_O, ...ikFora(1, 615, 525), concha: 'd' }, TU_L = { ...SOLTO_O, ...ikFora(-1, -15, 525), concha: 'e' };
const ABRE_J = { ...ikFora(-1, 130, 545), ...ikFora(1, 470, 545), concha: true };   // [084] "liga os pontos": as duas mãos abertas, palmas para cima
// as vacas da VISÃO (campo x = 260, atrás das espigas): 4 na fileira da frente, 3 atrás — [x, z, ry]
const VIS_G = [[-1.4, -3.4, -1.0], [0.0, -3.6, -2.1], [1.4, -3.4, -1.0], [-0.8, -6.7, -2.1], [0.8, -6.7, -1.0], [-1.3, -10.8, -2.0], [1.3, -10.8, -1.1]];


// [084 revisão · regras 4/82/133] o SACO carregado BAIXO, à frente do corpo, com os braços quase retos e os COTOVELOS COLADOS (as mãos nos lados de baixo do saco)
function sacoBaixo(k, A, luzc, rot = 0, du = 0) { poeAdereco(A, frente(poseCartao(k, 300 + du, 612), 0.14), luzc, '', rot); const pg = [ptAdereco(A, 26, 196), ptAdereco(A, 194, 196)];
  const m = (sd, Wp) => { const [u, v] = uvVis(k, Wp); return ikRamo(sd, u, v, ramoDe(SOLTO_O, sd)); }; return { arms: { ...SOLTO_O, ...m(-1, pg[0]), ...m(1, pg[1]) }, pegas: pg }; }
const TU_C = { ...SOLTO_O, ...ikFora(1, 470, 545), concha: 'd' }, CEU_C = { ...SOLTO_O, ...ikFora(1, 462, 522), concha: 'd' };
// o ramo do cotovelo MAIS BAIXO (nunca o cotovelo na altura do ombro: regra 132)
const ikBaixo = (sd, u, v) => { const r = [1, -1].map(s => ikRamo(sd, u, v, s)), c = r.map(x => bracoPos({ ...SOLTO_O, ...x }, sd).cot[1]); return c[0] >= c[1] ? r[0] : r[1]; };   // [084 revisão] no CLOSE (16) a palma aberta mais junto do corpo (nada de mão cortada pela borda)
// ═════════ [084 revisão] o faraó DESCE do estrado (21) e SOBE de volta (25) andando: dois degraus (y suave na beira de cada nível) ═════════
const FA_I = [JOSE_F[0] - 0.75, -1.85];   // onde ele para, no chão, ao lado de José (a entrega do anel, do linho e do colar)
const degrau = z => 0.24 * sm((-3.7 - z) / 0.14 + 0.5) + 0.24 * sm((-2.0 - z) / 0.14 + 0.5);
function posFarao(t, a, b, sobe) { let k = clamp((t - a) / (b - a)); if (sobe) k = 1 - k;
  const x = lerp(FARAO_T[0], FA_I[0], k), z = lerp(FARAO_T[1], FA_I[1], k); return [x, z, degrau(z)]; }
// ═════════ [084 revisão · regra 127] o INSERT DESENHADO do anel: um quadro inteiro desenhado (fundo do palácio desfocado), preso à câmera; a mão do faraó (manga branca,
//   punho dourado) SEGURA o anel entre o polegar e o indicador em todo quadro até ele pousar na palma aberta de José (manga parda) em "nele" (71,20) ═════════
const INS_PX = 2 * 0.5 * Math.tan(17 * Math.PI / 180) / 1920;
const R_ANEL = { r0: [300, 700], r1: [600, 1060], r2: [612, 1150] };
function anelEm(t) { const k1 = ease(t, 70.4, 71.0), k2 = ease(t, 71.0, 71.2); const [a, b, c] = [R_ANEL.r0, R_ANEL.r1, R_ANEL.r2];
  return k2 > 0 ? [lerp(b[0], c[0], k2), lerp(b[1], c[1], k2)] : [lerp(a[0], b[0], k1), lerp(a[1], b[1], k1)]; }
function desenhaIns(g, t) { const W2 = 1080, H2 = 1920, ink = INK;
  const gr = g.createLinearGradient(0, 0, 0, H2); gr.addColorStop(0, '#e2cfa2'); gr.addColorStop(0.55, '#d2b888'); gr.addColorStop(1, '#a8885a'); g.fillStyle = gr; g.fillRect(0, 0, W2, H2);
  g.save(); g.filter = 'blur(18px)'; g.fillStyle = 'rgba(58,106,192,.35)'; g.fillRect(0, 420, W2, 60); g.fillStyle = 'rgba(192,64,42,.3)'; g.fillRect(0, 500, W2, 50);
  g.fillStyle = 'rgba(232,184,48,.45)'; g.fillRect(120, 120, 330, 520); g.fillStyle = 'rgba(58,106,192,.35)'; g.fillRect(190, 200, 190, 300); g.restore();
  const tubo = (pts, w, cor) => { g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.lineWidth = w + 22; g.strokeStyle = ink; g.stroke(); g.lineWidth = w; g.strokeStyle = cor; g.stroke(); };
  const bola = (x, y, rx, ry, cor, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fillStyle = cor; g.fill(); g.lineWidth = 11; g.strokeStyle = ink; g.stroke(); };
  // a palma de José (da direita, de baixo): antebraço com a manga parda, a mão aberta para cima, os dedos levemente curvados (concha)
  tubo([[1180, 1900], [880, 1420]], 170, '#c8a878');
  tubo([[880, 1420], [760, 1300]], 120, '#e2b08a');
  bola(640, 1235, 175, 88, '#e2b08a', -0.08);
  for (const [x0, y0, x1, y1] of [[500, 1190, 430, 1135], [520, 1235, 440, 1205], [530, 1280, 450, 1268], [560, 1312, 490, 1318]]) tubo([[x0, y0], [x1, y1]], 46, '#e2b08a');
  tubo([[700, 1175], [655, 1105]], 50, '#e2b08a');
  g.strokeStyle = 'rgba(150,90,60,.6)'; g.lineWidth = 6; g.beginPath(); g.moveTo(560, 1250); g.quadraticCurveTo(650, 1215, 740, 1250); g.stroke();
  // o anel (dourado, com a pedra azul): ~11% da altura do quadro
  const [rx, ry] = anelEm(t), pousou = t >= 71.2;
  const anel = () => { g.beginPath(); g.ellipse(rx, ry, 118, 78, -0.15, 0, 7); g.lineWidth = 58; g.strokeStyle = ink; g.stroke(); g.lineWidth = 36; g.strokeStyle = '#f2c230'; g.stroke();
    g.lineWidth = 8; g.strokeStyle = 'rgba(255,248,200,.9)'; g.beginPath(); g.ellipse(rx, ry, 118, 78, -0.15, 3.6, 4.6); g.stroke();
    bola(rx + 8, ry - 92, 44, 34, '#3a6ac0'); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(rx - 4, ry - 102, 12, 8, -0.4, 0, 7); g.fill(); };
  // a mão do faraó: até pousar ela acompanha o anel (os dedos na borda de cima); depois se abre e sai para cima e para a esquerda
  const sai = ease(t, 71.25, 71.6), mx = (pousou ? R_ANEL.r2[0] : rx) - 150 - 520 * sai, my = (pousou ? R_ANEL.r2[1] : ry) - 190 - 380 * sai;
  if (pousou) anel();
  tubo([[-120, my - 420], [mx - 40, my - 30]], 170, '#f6f2e6');
  g.save(); g.beginPath(); g.ellipse(mx - 40, my - 30, 98, 60, 0.9, 0, 7); g.fillStyle = '#e8b830'; g.fill(); g.lineWidth = 11; g.strokeStyle = ink; g.stroke(); g.restore();   // o punho dourado
  bola(mx + 40, my + 40, 112, 92, '#c8905e', 0.6);
  if (!pousou) anel();
  if (!pousou) { tubo([[mx + 95, my + 20], [mx + 150, my + 105]], 46, '#c8905e');   // o indicador (por cima do anel)
    tubo([[mx + 60, my + 110], [mx + 150, my + 150]], 50, '#c8905e'); }   // o polegar (por baixo)
  else for (let q = 0; q < 4; q++) tubo([[mx + 80 + q * 12, my + 40 + q * 26], [mx + 170 + q * 6, my + 70 + q * 26]], 40, '#c8905e');   // [revisão 2] solta: a mão ABERTA, os quatro dedos juntos, de lado (nada de 'arminha')
  if (!pousou) for (let q = 0; q < 3; q++) { const a = t * 3 + q * 2.1; g.fillStyle = 'rgba(255,250,210,.85)'; g.beginPath(); g.arc(rx + 130 * Math.cos(a), ry - 110 + 40 * Math.sin(a), 9, 0, 7); g.fill(); } }
const INS = mkAdereco(1080, 1920, desenhaIns, INS_PX);
INS.m.material.depthTest = false; INS.m.material.fog = false; INS.m.renderOrder = 30;
const ANEL_P = new THREE.Object3D(); scene.add(ANEL_P);
function insertAnel(t) { const A = INS; A.g.clearRect(0, 0, 1080, 1920); desenhaIns(A.g, t); A.t.needsUpdate = true; A.key = null;
  A.m.visible = true; A.m.position.copy(cam.position).add(V3(0, 0, -0.5).applyQuaternion(cam.quaternion)); A.m.quaternion.copy(cam.quaternion); A.m.material.color.set('#c2c2c2'); A.m.updateMatrixWorld();   // (brilho casado com o palácio: regra 15)
  const [rx, ry] = anelEm(t); ANEL_P.position.copy(ptAdereco(A, rx, ry)); ANEL_P.updateMatrixWorld();
  _dar = { nome: 'anel', obj: ANEL_P, destino: ptAdereco(A, ...R_ANEL.r2), palavra: 71.20, desde: 70.4, dono: null, recebe: null };
  _obj = ['anel', () => (2 * 78 + 58) / 1920]; _objMin = 0.10; }
// ═════════ [084 revisão] a PLATAFORMA e a CALHA do silo em corte (27): o servo despeja o saco na calha e o grão escorre para dentro ═════════
const PLAT = { x: SILO.x + SILO.r + 0.55, z: SILO.z + 0.1, h: 1.6 };   // [084 revisão 2] à DIREITA do silo, longe das cabeças da frente
const PLAT_G = new THREE.Group(); scene.add(PLAT_G);
const CALHA = { a: V3(PLAT.x - 0.4, 2.3, PLAT.z + 0.2), b: V3(SILO.x + 0.25, 2.05, SILO.z + 0.2) };
{ add(PLAT_G, new THREE.Mesh(box(0.95, PLAT.h, 0.95), toon('#ffffff', { map: pedraTx })), PLAT.x, PLAT.h / 2, PLAT.z, 0.03);
  for (let i = 0; i < 5; i++) add(PLAT_G, new THREE.Mesh(box(0.5, 0.06, 0.18), toon('#8a5a34')), PLAT.x + 0.75, 0.3 + i * 0.32, PLAT.z + 0.5, 0.01);   // os degraus de madeira da escada
  for (const s of [-1, 1]) add(PLAT_G, new THREE.Mesh(box(0.06, PLAT.h + 0.2, 0.06), toon('#7a4a24')), PLAT.x + 0.75 + s * 0.27, (PLAT.h + 0.2) / 2, PLAT.z + 0.5, 0.01);
  const d = CALHA.b.clone().sub(CALHA.a), L2 = d.length(), m = add(PLAT_G, new THREE.Mesh(box(L2, 0.05, 0.26), toon('#8a5a34')), (CALHA.a.x + CALHA.b.x) / 2, (CALHA.a.y + CALHA.b.y) / 2, CALHA.a.z, 0.012);
  m.rotation.z = Math.atan2(d.y, d.x);
  for (const s of [-1, 1]) { const l = add(PLAT_G, new THREE.Mesh(box(L2, 0.12, 0.03), toon('#6a4022')), (CALHA.a.x + CALHA.b.x) / 2, (CALHA.a.y + CALHA.b.y) / 2 + 0.05, CALHA.a.z + s * 0.13, 0.008); l.rotation.z = Math.atan2(d.y, d.x); } }
// ═════════ [084 revisão] a MESA de José (28/29), ATRÁS dele (nunca entre a câmera e alguém: regra 167), e a FILA de estrangeiros (dois a dois, os de trás nos vãos) ═════════
const MESA = { x: GX - 1.0, z: 0.45, h: 0.75 };
const MESA_G = new THREE.Group(); scene.add(MESA_G);
{ add(MESA_G, new THREE.Mesh(box(1.0, 0.08, 0.6), toon('#9a6a3a')), MESA.x, MESA.h - 0.04, MESA.z, 0.02);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(MESA_G, new THREE.Mesh(box(0.07, MESA.h - 0.08, 0.07), toon('#7a4a24')), MESA.x + sx * 0.42, (MESA.h - 0.08) / 2, MESA.z + sz * 0.22, 0.01); }
const FILA_P = [['c6', 1.25, 0.5], ['c3', 1.3, 0.15], ['c1', 1.85, -0.55], ['c2', 2.4, -1.25], ['c7', 2.95, -1.95], ['c8', 3.5, -2.65]];   // [084 revisão 2] uma fila só, em DIAGONAL (nenhuma cabeça sobre outra)

// casos que PRECISAM falhar, um por regra da AUDIT (sh scratchpad/084/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  if (T === 'cortado' && em('16')) { cards.jose.m.position.x -= 0.9; cards.jose.m.updateMatrixWorld(); }
  if (T === 'citado' && em('11')) _foco = [];
  if (T === 'antebracoX' && em('17') && _pose.jose) Object.assign(_pose.jose.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('19') && _pose.jose) Object.assign(_pose.jose.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('16') && _pose.jose && t > 45.5) { const Pp = _pose.jose.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('15') && _pose.jose && Math.abs(t - 43.28) < 0.05) _pose.jose.blink = true;
  if (T === 'fala' && em('08')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('19')) { hemi.intensity *= 1 + 4 * ease(t, 60.5, 60.8); key.intensity *= 1 + 4 * ease(t, 60.5, 60.8); }
  if (T === 'brilhoCorte' && em('26')) { hemi.intensity *= 3; key.intensity *= 3; }
  if (T === 'cabecaFora' && em('09')) camAt([-0.15, 0.6, 3.0], [-0.15, 0.35, -1], 40, false);
  if (T === 'palmaVertical' && em('08') && _pose.farao && _falam.includes('farao')) _pose.farao.palmas = 'd';
  if (T === 'darSalta' && em('28') && t > 84.8 && t < 85.1 && Math.round(t * 30) % 2) { SACO_DAR.m.position.x += 0.3; SACO_DAR.m.updateMatrixWorld(); }
  if (T === 'fatia' && em('09')) { cards.m1.m.position.x -= 0.6; cards.m1.m.updateMatrixWorld(); }
  if (T === 'partidaCurta' && em('14') && cards.guarda.m.visible) { const x = lerp(-0.2, 0.2, clamp((t - 41.3) / 1.18)); cards.guarda.m.position.x = x; cards.guarda.m.updateMatrixWorld(); const P = cards.guarda.m.position; _partida = { guarda: proj(P.x, P.y + 0.9, P.z)[0] }; }
  if (T === 'dirInvertida' && em('14') && cards.guarda.m.visible) { const x = lerp(0.92, -0.92, clamp((t - 41.3) / 1.18)); cards.guarda.m.position.x = x; cards.guarda.m.updateMatrixWorld(); const P = cards.guarda.m.position; _partida = { guarda: proj(P.x, P.y + 0.9, P.z)[0] }; }
  if (T === 'troncoCabeca' && em('16') && cards.jose.m.visible) { if (!window._troncoTeste) { window._troncoTeste = { g: new THREE.Group(), tipo: 'tronco de teste', troncos: [[V3(), V3(), 0.2]] }; scene.add(window._troncoTeste.g); CENARIO.push(window._troncoTeste); }
    const F = rostoCartao('jose'), d = F.clone().sub(cam.position).setY(0).normalize().multiplyScalar(6), A = F.clone().add(d); window._troncoTeste.troncos[0][0].set(A.x, 0, A.z); window._troncoTeste.troncos[0][1].set(A.x, 2.6, A.z); }
  if (T === 'maosDadas' && em('09')) { const a = _maos.m1, b = _maos.m2; if (a && b) { a[1] = V3(a[1].x, 1.0, a[1].z); b[0] = a[1].clone().add(V3(0.03, 0, 0)); } }
  if (T === 'segura' && em('28') && _segura.length) _segura[0].P.x += 0.3;
  // ——— [084] ———
  if (T === 'contaSobre' && em('03') && t > 8.9) { VG[1].position.copy(VG[0].position).add(V3(0.3, 0, 0)); VG[1].updateMatrixWorld(true); }
  if (T === 'contaPequena' && em('07')) EB.forEach(e => { e.scale.setScalar(0.12); e.updateMatrixWorld(true); });
  if (T === 'contaFalta' && em('05') && t > 14.5) VM[3].visible = false;
  if (T === 'morde' && em('05') && t > 13.0) { const g = VG[2], m = VM[2]; m.position.copy(g.position).add(V3(-0.75, 0, 0)); m.rotation.y = 0; m.updateMatrixWorld(true); }
  if (T === 'semMoldura' && em('07')) MOLDURA.visible = false;
  if (T === 'olharFraco' && em('21') && _pose.farao) _pose.farao.look = 0;
  if (T === 'darPerto' && em('22b') && _dar) _dar.destino = ANEL_P.getWorldPosition(new THREE.Vector3()).add(V3(0.005, 0, 0));
  if (T === 'barba' && em('15')) { pessoa('joseP', cards.jose.m.position.x + 2, cards.jose.m.position.z - 1, { e: 'serenoN' }, '#ffffff'); }
  if (T === 'piscaMeio' && em('15') && _pose.jose && Math.abs(t - 44.4) < 0.05) _pose.jose.blink = true;
  if (T === 'bracoT' && em('08') && _pose.farao) Object.assign(_pose.farao.arms, TU_D_T);
  if (T === 'grupoPouco' && em('28')) ['c1', 'c2', 'c3'].forEach(k => cards[k].m.visible = false);
  if (T === 'maoCabeca' && em('13') && _pose.farao) Object.assign(_pose.farao.arms, TU_R);
  if (T === 'magraSobre' && em('05') && t > 13.0) { VM[0].position.copy(VG[0].position).add(V3(0, 0.1, -0.2)); VM[0].updateMatrixWorld(true); }
  if (T === 'lencolBaixo' && em('23')) { LENCOL.m.position.y = 0.3; LENCOL.m.updateMatrixWorld(); }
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