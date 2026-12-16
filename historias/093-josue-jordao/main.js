// 093 · Josué 3 — a travessia do Jordão (narração 090_josue-travessia-jordao.mp3, 83,68 s; a última palavra termina em 83,76)
// Sem texto, letras ou números (a ARCA é de ouro liso, sem letra; os querubins são só duas ASAS de ouro, sem rosto). Deus só como LUZ: a arca brilha quando o pé encosta na água
//   e as faíscas douradas saem dela e correm sobre a água até onde ela para (regra 50); nada de disco. Sem violência, sem sangue, nada sensual.
// JOSUÉ acorda cedo e junta o povo na beira do Jordão; três dias (o sol cruza o céu três vezes); os OFICIAIS passam pelo acampamento; os QUATRO SACERDOTES levam a arca com as
//   VARAS NOS OMBROS (atrás do pescoço: regra da trave) e põem o pé na água cheia; a água de cima PARA e sobe num MURO parado, a de baixo vai embora, e o LEITO fica SECO com as
//   pedras à vista; o povo atravessa em fileiras (sem cabeça sobre cabeça); os sacerdotes ficam firmes no meio; os DOZE (um de cada tribo, cada um de uma cor) pegam as doze
//   pedras (contáveis: regra 134); Josué levanta outras doze em pé no meio do leito; os sacerdotes saem e a água volta; em Gilgal o MEMORIAL, o menino pergunta e o pai responde,
//   com a LEMBRANÇA da travessia na moldura dourada (regra 59); no fim, a mão deitada no peito.
// Lugares: o Jordão (x = 0, o rio ao longo de z; margem de cá x < 0 com as tendas; margem de lá x > 0, Gilgal). Os lugares antigos da 090 (x = ±200, 400) ficam escondidos.
// Base: 090-deuteronomio (a história aprovada mais recente: regras 144/190) — infraestrutura, poses e a auditoria inteira com os blocos [062]…[090] (jumpCut/maoSalta da
//   regra 192, figurantes clareados ou cobertos da 193, mão no peito alta, objetos ≥ 10%, marca da lembrança) — + o bloco [093] (_foco com _alt = 0, conta de pessoas, varas nos
//   ombros, vara sem carregador, arca sem textura, água que para, leito seco com pedras, pé na água, apontar para longe). Casos que PRECISAM falhar: testeQuebra() (?teste=…).


import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 84.48;   // áudio (83,68) + respiro de 0,8 s do render.sh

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
// ═════════ [090] LUGARES (distantes no mundo: um chão nunca invade o outro) ═════════
//   PLANÍCIE de Moabe x = 0 (areia, tendas, palmeiras, os montes ao fundo) · CÉU (metáfora) x = 200 (capim, a ESCADA até uma nuvem com o ROLO em branco lá em cima) ·
//   MAR (metáfora) x = 400 (a praia, o mar que se mexe, o barco e a ILHOTA com o rolo do outro lado) · LEMBRANÇA do patriarca x = −200 (capim, a tenda grande, o carvalho)
const MX = 0, CX = 200, SX = 400, PX = -200;
function elipG(rx, ry, rz, ws = 18, hs = 12) { const g = new THREE.SphereGeometry(1, ws, hs); g.scale(rx, ry, rz); return g; }
// morros ao fundo (verde-oliva saturado, nunca azul-acinzentado: lição 080)
function morros(x, z, n = 5, larg = 140, cores = ['#8aa860', '#7a9a54', '#94b068']) { for (let i = 0; i < n; i++) { add(scene, new THREE.Mesh(elipG(18 + rnd(i * 3 + x) * 10, 7 + rnd(i * 5 + x) * 5, 10), toon(cores[i % 3])), x + (i - (n - 1) / 2) * larg / n, 0, z - rnd(i * 7) * 15, 0); } }   // [v91 rev] SEM contorno: a borda do morro de trás fazia um vinco vertical
// uma TENDA de pano (pirâmide de 4 lados, faixas listradas), com a porta escura na frente
function tenda(x, z, s = 1, cor = '#d8c8a0', ry = 0) { const G = grupoCen('tenda');
  const pano = textura(cor, g => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(120,70,40,.30)' : 'rgba(255,245,220,.18)'; g.fillRect(i * 64, 0, 64, 512); } }, 1);
  const m = add(G, new THREE.Mesh(new THREE.ConeGeometry(1.25 * s, 1.7 * s, 4, 1), toon('#ffffff', { map: pano })), x, 0.85 * s, z, 0.04 * s); m.rotation.y = Math.PI / 4 + ry;
  const p = add(G, new THREE.Mesh(new THREE.CircleGeometry(0.42 * s, 3), new THREE.MeshBasicMaterial({ color: '#4a3020' })), x, 0.32 * s, z + 0.9 * s, 0); p.rotation.z = Math.PI / 2; p.scale.set(1, 0.75, 1);
  return G; }
// o ROLO DA LEI em 3D (metáforas): folha creme EM BRANCO entre dois cabos de madeira (nada de letra nem traço de escrita)
function mkRolo(s = 1) { const G = new THREE.Group(); scene.add(G);
  add(G, new THREE.Mesh(box(0.86 * s, 0.56 * s, 0.012), toon('#f8ecc8', { emissive: new THREE.Color('#fff0c8'), emissiveIntensity: 0.25 })), 0, 0, 0, 0.012);
  for (const sx of [-1, 1]) { add(G, new THREE.Mesh(cil(0.05 * s, 0.05 * s, 0.66 * s, 12), toon('#e2cc98')), sx * 0.45 * s, 0, 0.02, 0.012);
    for (const sy of [-1, 1]) add(G, new THREE.Mesh(esfera(0.04 * s, 10, 8), toon('#8a5a2a')), sx * 0.45 * s, sy * 0.36 * s, 0.02, 0.008); }
  return G; }
// ——— [093] o JORDÃO (x = 0): o rio corre ao longo de z (a montante = −z). Leito seco |x| ≤ RW (y 0), rampas até RB, barrancas |x| ≥ RB (y BH).
//     Margem de cá (x < 0): o acampamento das tendas (Sitim). Margem de lá (x > 0): Gilgal (palmeiras, as tendas novas, o memorial de 12 pedras).
const RW = 3.5, RB = 4.3, BH = 0.5, HW = 0.54, ZW = -20, MURO_MAX = 4.0;   // HW = nível do rio cheio (transbordando: a água chega na boca da barranca); [rev] barranca de 0,5 m (a rampa aparece no leito seco)
const hT = x => { const a = Math.abs(x); return a <= RW ? 0 : a >= RB ? BH : BH * (a - RW) / (RB - RW); };
R.localClippingEnabled = true;
{ const g = new THREE.PlaneGeometry(160, 300, 1600, 1); g.rotateX(-Math.PI / 2); const p = g.attributes.position, cor = [];
  const cL = new THREE.Color('#d8b47a'), cA = new THREE.Color('#ffffff'), cG = new THREE.Color('#d4e894'), cR = new THREE.Color('#9a6a3a'), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setY(i, hT(x)); const k = clamp((Math.abs(x) - RW) / (RB - RW)); if (k > 0 && k < 1) c.copy(cR); else c.copy(cL).lerp(x > 0 ? cG : cA, k); cor.push(c.r, c.g, c.b); }   // [rev] a RAMPA da barranca em barro escuro: a beira do leito aparece
  g.setAttribute('color', new THREE.Float32BufferAttribute(cor, 3)); g.computeVertexNormals();
  add(scene, new THREE.Mesh(g, toon('#ffffff', { map: chaoTx('#d6bd84', 80), vertexColors: true })), 0, 0, -30, 0); }
morros(0, -110, 7, 220, ['#b49a6a', '#a88e60', '#c0a474']);
for (const [x, s] of [[95, 1], [-95, 1]]) for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(elipG(16 + rnd(i * 3 + x) * 8, 6 + rnd(i * 5 + x) * 5, 10), toon(['#a8926a', '#b49e74', '#9c8862'][i % 3])), x + rnd(i * 7) * 12, 0, -60 + i * 26, 0);
// ——— o RIO: a superfície (cortada por dois planos: a água existe só de zA até zB) e a FRENTE da água (face vertical com espuma) ———
const aguaRio = textura('#3a8ad0', g => { for (let i = 0; i < 140; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '220,240,255' : '30,80,150'},${.25 + rnd(i * 3) * .25})`; g.lineWidth = 4 + rnd(i * 7) * 4; const x = rnd(i * 5) * 512, y = rnd(i * 11) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 8, y + 20, x, y + 44); g.stroke(); } }, 1);
aguaRio.repeat.set(3, 70);
const CLIP_A = new THREE.Plane(new THREE.Vector3(0, 0, 1), -ZW), CLIP_B = new THREE.Plane(new THREE.Vector3(0, 0, -1), 140);
const RIO_L = 160, RIO_W = 8.5;
const RIO = new THREE.Mesh(new THREE.PlaneGeometry(RIO_W, RIO_L), toon('#ffffff', { map: aguaRio, clippingPlanes: [CLIP_A, CLIP_B], polygonOffset: true, polygonOffsetFactor: -2 }));
RIO.rotation.x = -Math.PI / 2; RIO.position.set(0, HW, ZW + RIO_L / 2); RIO.userData.base = '#3a8ad0'; scene.add(RIO);
const frenteTx = textura('#3a8ad0', g => { g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(0, 0, 512, 70); for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.ellipse(rnd(i) * 512, 70, 20 + rnd(i * 3) * 20, 14, 0, 0, 7); g.fill(); } for (let i = 0; i < 50; i++) { g.strokeStyle = 'rgba(220,240,255,.45)'; g.lineWidth = 5; const x = rnd(i * 7) * 512, y = 100 + rnd(i * 5) * 400; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30, y + 6); g.stroke(); } }, 1);
frenteTx.repeat.set(3, 1);
const FRENTE = new THREE.Mesh(new THREE.PlaneGeometry(RIO_W, 1), toon('#ffffff', { map: frenteTx, side: THREE.DoubleSide })); FRENTE.userData.base = '#3a8ad0'; FRENTE.visible = false; scene.add(FRENTE);
// ——— o MURO de água a montante (z = ZW): um bloco de água parada (frente, lados e topo com textura de água, PARADA), com a crista de espuma ———
const muroTx = textura('#3a86cc', g => { for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '210,236,255' : '30,80,150'},${.3 + rnd(i * 3) * .25})`; g.lineWidth = 5 + rnd(i * 7) * 4; const x = rnd(i * 5) * 512, y = rnd(i * 11) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 22, y - 6, x + 46, y); g.stroke(); } }, 1);
muroTx.repeat.set(3, 2);
const MURO = new THREE.Group(); scene.add(MURO);
const camadaTx = (() => { const c = canvas(256, 512), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#6ab8ee'); gr.addColorStop(1, '#1e5a9a'); g.fillStyle = gr; g.fillRect(0, 0, 256, 512);
  for (let i = 0; i < 9; i++) { const y = 30 + i * 56; g.strokeStyle = 'rgba(235,248,255,.75)'; g.lineWidth = 7; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 256; x += 32) g.quadraticCurveTo(x + 16, y - 9, x + 32, y); g.stroke(); }
  const t = tex(c); t.wrapS = THREE.RepeatWrapping; t.repeat.set(3, 1); return t; })();   // a FRENTE do muro: água em CAMADAS empilhadas, mais clara em cima e escura embaixo (lê como parede de água parada)
const muroFrente = toon('#ffffff', { map: camadaTx }), muroTopo = toon('#ffffff', { map: muroTx });
const MURO_C = add(MURO, new THREE.Mesh(box(RIO_W, 1, 60), [muroFrente, muroFrente, muroTopo, muroTopo, muroFrente, muroFrente]), 0, 0.5, -30, 0); MURO_C.userData.base = '#3a86cc'; MURO_C.material.color = muroTopo.color; MURO_C.material.map = muroTx;   // (para a AUDIT da cor da água: R1)
const CRISTA = new THREE.Group(); MURO.add(CRISTA);   // [rev] a crista de ESPUMA irregular: bolhas de tamanhos diferentes ao longo da borda (não um cilindro liso)
{ const esp = toon('#f2faff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.15 });
  for (let i = 0; i < 22; i++) { const r = 0.14 + rnd(i * 3.3) * 0.2, m = add(CRISTA, new THREE.Mesh(esfera(r, 12, 8), esp), -RIO_W / 2 + 0.2 + i * (RIO_W - 0.4) / 21 + (rnd(i) - 0.5) * 0.15, (rnd(i * 1.7) - 0.3) * 0.16, 0.05 + rnd(i * 2.9) * 0.18, 0.02); m.scale.set(1.3, 0.8 + rnd(i * 5) * 0.5, 1); } }
MURO.position.set(0, 0, ZW);
function muroAltura(h) { MURO_C.scale.y = h; MURO_C.position.y = h / 2; CRISTA.position.y = h; CRISTA.visible = h > HW + 0.25; CRISTA.scale.setScalar(Math.max(0.01, clamp((h - HW) / 0.8))); MURO.updateMatrixWorld(true); }
// as ESPUMAS que descem com a correnteza (só com o rio correndo; viram partículas da AUDIT de rosto)
const ESPUMAS = Array.from({ length: 26 }, (_, i) => { const m = add(scene, new THREE.Mesh(esfera(0.09 + rnd(i * 3) * 0.08, 10, 6), toon('#f4fbff')), 0, -9, 0, 0); m.scale.y = 0.35; m.visible = false; return m; });
// ——— o LEITO: pedras soltas (ficam embaixo da água quando o rio está cheio; aparecem quando ele seca). Fora das trilhas de travessia (z −2…4,5) e do lugar da arca ———
const PEDRAS_LEITO = [];
for (let i = 0; i < 220; i++) { const x = (rnd(i * 2.3) - 0.5) * 6.6, z = -19 + rnd(i * 4.1) * 40; if ((z > -3 && z < 5.5) || (Math.abs(z + 12) < 1.4 && x > -2.4) || (z > -11.2 && z < -6.6 && x > -1.3 && x < 2.6) || (z > 5.5 && z < 10.5 && x > -2.6 && x < 3.2)) continue;
  PEDRAS_LEITO.push(rocha(x, z, 0.1 + rnd(i * 5) * 0.12, i, 0.55)); }
// ——— as TENDAS do acampamento de cá (x < 0) e as de Gilgal (x > 0); palmeiras; o TRIGAL maduro (época de colheita) na barranca de cá, a jusante ———
for (const [x, z, s, c, r] of [[-12.8, -4.7, 1.3, '#e0d0a8', 0.15], [-6.4, 2.4, 0.8, '#e8d8b0', 0.2], [-10.5, -7.6, 1.0, '#d8c098', -0.15], [-7.2, -9.2, 0.9, '#e8dcc0', 0.1], [-14.6, -12.6, 1.0, '#e8dcc0', 0.1], [-15.4, -0.6, 1.4, '#d8b890', -0.2], [-15.0, 6.6, 1.3, '#e8dcc0', 0.3], [-15.6, 3.2, 1.35, '#d0b080', 0], [-13.9, -9.6, 1.3, '#e0d0a8', 0.2], [-16.2, -4.8, 1.25, '#d8c098', -0.1], [-11.2, 11.0, 1.3, '#e8d8b0', 0.1], [-16.0, 9.0, 1.2, '#d8b890', 0.25]]) tenda(x, z, s, c, r).position.y = BH;
for (const [x, z, s, c, r] of [[14.6, 1.4, 1.4, '#e0d0a8', 0.1], [17.2, 5.6, 1.3, '#d8b890', -0.2], [18.0, 12.0, 1.3, '#e8dcc0', 0.2], [18.4, -1.8, 1.25, '#d0b080', 0]]) tenda(x, z, s, c, r).position.y = BH;
for (const [x, z, h] of [[-16.5, -9.5, 3.4], [-20.0, -11.5, 3.6], [15.0, -21.0, 3.5], [19.5, -6.0, 3.2], [7.4, 13.5, 3.4], [16.0, 12.5, 3.6], [-18.5, 14.0, 3.3]]) palmeira(x, z, h, BH);
const TRIGO = new THREE.Group(); scene.add(TRIGO);
{ const cv = canvas(1024, 256), g = cv.getContext('2d');
  for (let i = 0; i < 150; i++) { const x = 6 + i * 6.8 + (rnd(i) - 0.5) * 4, h = 150 + rnd(i * 3) * 60, a = (rnd(i * 7) - 0.5) * 0.25, tx = x + Math.sin(a) * h, ty = 256 - h;
    g.strokeStyle = '#b8903a'; g.lineWidth = 5; g.beginPath(); g.moveTo(x, 256); g.lineTo(tx, ty + 30); g.stroke();
    g.fillStyle = i % 3 ? '#e8bc4c' : '#f0cc60'; g.beginPath(); g.ellipse(tx, ty + 14, 7, 22, a, 0, 7); g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#8a6420'; g.stroke(); }
  const t = tex(cv); for (let j = 0; j < 7; j++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 0.6), new THREE.MeshToonMaterial({ map: t, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, gradientMap: grad3 })); m.rotation.y = Math.PI / 2; m.position.set(-8.6 + j * 0.55, BH + 0.28, 21.0 + (rnd(j) - 0.5) * 0.4); TRIGO.add(m); } }
// ——— a ARCA: caixa de OURO (sem letra, sem rosto), tampa, os querubins só como duas ASAS curvas de ouro que se encontram por cima; argolas e as duas VARAS
//     (ao longo do sentido da marcha, x). A origem da arca fica na altura das varas. Os quatro sacerdotes levam as varas NOS OMBROS (atrás do pescoço: regra da trave) ———
const ARCA = new THREE.Group(); scene.add(ARCA);
const ouro = toon('#eab634', { emissive: new THREE.Color('#ffb020'), emissiveIntensity: 0.16 }), ouroE = toon('#c8921e'), varaM = toon('#c8962a');
// [rev] a caixa MAIS BAIXA (0,40 m, o topo 0,16 m acima das varas) e as asas BAIXAS e quase deitadas: nada cobre a boca ou a barba de quem está atrás
const ARCA_CORPO = [];
ARCA_CORPO.push(add(ARCA, new THREE.Mesh(box(0.95, 0.32, 0.8), ouro), 0, -0.08, 0, 0.02));
ARCA_CORPO.push(add(ARCA, new THREE.Mesh(box(1.01, 0.04, 0.86), ouroE), 0, 0.1, 0, 0.015));
ARCA_CORPO.push(add(ARCA, new THREE.Mesh(box(0.99, 0.04, 0.84), ouroE), 0, -0.25, 0, 0.012));
for (const s of [-1, 1]) { ARCA_CORPO.push(add(ARCA, new THREE.Mesh(box(0.11, 0.05, 0.12), ouro), s * 0.34, 0.145, 0, 0.012));
  const asa = add(ARCA, new THREE.Mesh(box(0.3, 0.035, 0.22), ouro), s * 0.18, 0.17, 0, 0.012); asa.rotation.z = -s * 0.2; ARCA_CORPO.push(asa); }   // as asas se inclinam para o meio, BAIXAS, sem rosto
for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const a = add(ARCA, new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 8, 16), ouroE), sx * 0.34, -0.02, sz * 0.48, 0); a.rotation.y = Math.PI / 2; }
const VARA_Z = 0.56, VARA_L = 2.0;   // [rev] a vara termina 5 cm depois do centro do carregador (atrás do cartão): sem "toco" dourado por cima das mãos
const VARAS = [-1, 1].map(s => { const v = add(ARCA, new THREE.Mesh(cil(0.032, 0.032, VARA_L, 10), varaM), 0, 0, s * VARA_Z, 0.01); v.rotation.z = Math.PI / 2; return v; });
ARCA.visible = false;
// ——— o SOL dos três dias (só no 04): disco sem raios que cruza o céu atrás dos morros de lá ———
const SOL = add(scene, new THREE.Mesh(new THREE.CircleGeometry(5.5, 32), new THREE.MeshBasicMaterial({ color: '#fff2c0', fog: false })), 230, 20, 0, 0); SOL.visible = false;
// ——— as PEDRAS: 12 grandes do leito (23/24, carregadas no peito), as 12 em pé no meio do leito (26), o MEMORIAL de Gilgal (31–36, 12 empilhadas) ———
const pedraClara = [toon('#e6dfcf'), toon('#ddd5c2'), toon('#ece6d8'), toon('#d8cfbb')];   // calcário claro do rio: ≥ 40 de luminância acima de toda túnica (regra 55)
const pedraG = (w, h, d, i) => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.5, 0), pedraClara[i % 4]); m.scale.set(w, h, d); const G = new THREE.Group(); G.add(m); contorno(m, 0.025 / Math.max(w, h)); scene.add(G); G.visible = false; return G; };
const PEDRAS12 = Array.from({ length: 12 }, (_, i) => pedraG(0.46, 0.36, 0.34, i));          // as do leito (no peito de cada um)
const BLOCOS12 = Array.from({ length: 12 }, (_, i) => pedraG(0.62, 0.5, 0.5, i + 1));        // os blocos onde elas estão (23)
const EMPE = Array.from({ length: 12 }, (_, i) => { const G = pedraG(0.42, 0.78, 0.3, i + 2); G.children[0].position.y = 0.39; return G; });   // as 12 em pé (pivô na base)
const MEMO = Array.from({ length: 12 }, (_, i) => pedraG(0.42, 0.3, 0.36, i + 3));            // o memorial de Gilgal
const GM = [10.6, 7.2];   // o lugar do memorial (barranca de lá)
const MEMO_POS = (() => { const o = []; for (let i = 0; i < 6; i++) o.push([GM[0] - 1.1 + i * 0.44, BH + 0.14, GM[1]]); for (let i = 0; i < 5; i++) o.push([GM[0] - 0.88 + i * 0.44, BH + 0.42, GM[1]]);
  o.push([GM[0], BH + 0.7, GM[1]]); return o; })();
const AX = 0, AZ = -12;   // onde a arca fica, firme, no meio do leito
// as 12 em pé: duas fileiras de 6 na frente da arca, de través (perpendiculares à câmera de 45°), a de trás nos VÃOS da da frente (contáveis, sem sobreposição: regra 134)
const R45 = [0.7071, -0.7071], EMPE_C = [0.6, -8.6];
const EMPE_POS = Array.from({ length: 12 }, (_, i) => { const fr = i >= 6, j = i % 6, s = -2.125 + 0.85 * j + (fr ? 0 : 0.425), o = fr ? [0, 0] : [-1.3 * 0.7071, -1.3 * 0.7071]; return [EMPE_C[0] + o[0] + s * R45[0], EMPE_C[1] + o[1] + s * R45[1]]; });
// o caminho das faíscas da AÇÃO DE DEUS (regra 50): da arca, por cima da água, até onde a água vai parar
const CURVA_ACAO = new THREE.CatmullRomCurve3([V3(-5.31, 1.3, -12.0), V3(-4.6, 0.95, -12.9), V3(-2.4, 0.85, -16.0), V3(0, 0.8, -19.6)], false, 'centripetal');   // [rev] sai da frente da arca BAIXO (abaixo dos rostos) e corre rente à água
// ——— CÉU (x = 200, metáfora): capim, a ESCADA de madeira (4,3 m) que sobe até uma NUVEM baixa, com o ROLO em branco pousado nela ———
const ESC_X = CX + 0.78, ESC_Z = -0.35, ESC_H = 3.0;
const ESCADA = new THREE.Group(); scene.add(ESCADA);
const ESCADA_CEN = { g: ESCADA, tipo: 'escada', troncos: [[V3(ESC_X - 0.27, 0, ESC_Z), V3(ESC_X - 0.27, ESC_H, ESC_Z), 0.04], [V3(ESC_X + 0.27, 0, ESC_Z), V3(ESC_X + 0.27, ESC_H, ESC_Z), 0.04]], fixo: true }; CENARIO.push(ESCADA_CEN);
const NUVEM_CEU = new THREE.Group(); scene.add(NUVEM_CEU);
const ROLO_CEU = mkRolo(0.8);
{ add(scene, new THREE.Mesh(box(80, 0.06, 80), toon('#ffffff', { map: capim('#a8b860', 30) })), CX, 0, -15, 0);
  morros(CX, -80, 6, 170);
  const mad = toon('#8a5a2e');
  for (const sx of [-1, 1]) add(ESCADA, new THREE.Mesh(box(0.07, ESC_H, 0.07), mad), ESC_X + sx * 0.27, ESC_H / 2, ESC_Z, 0.015);
  for (let y = 0.32; y < ESC_H - 0.1; y += 0.34) add(ESCADA, new THREE.Mesh(box(0.54, 0.05, 0.05), mad), ESC_X, y, ESC_Z, 0.012);
  const nb = toon('#ffffff', { emissive: new THREE.Color('#fff6e8'), emissiveIntensity: 0.3 });
  for (const [dx, dy, dz, r] of [[0, 0, 0, 0.62], [-0.62, -0.1, 0.05, 0.45], [0.66, -0.08, 0.02, 0.48], [0.25, 0.32, -0.1, 0.42], [-0.3, 0.28, -0.12, 0.4]]) add(NUVEM_CEU, new THREE.Mesh(esfera(r, 16, 12), nb), ESC_X + dx, ESC_H + 0.35 + dy, ESC_Z - 0.35 + dz, 0.02);
  ROLO_CEU.position.set(ESC_X, ESC_H + 0.66, ESC_Z + 0.12);
  rocha(CX - 2.6, 0.9, 0.3, 1); arbusto(CX - 2.1, -1.2, 1.0); arbusto(CX + 2.9, -0.6, 1.1);
}
// ——— MAR (x = 400, metáfora): a PRAIA (areia até z = −0,6), o MAR com textura que anda, o BARCO na beira e a ILHOTA do outro lado com o rolo em cima ———
const aguaTx = textura('#3a8ad0', g => { for (let i = 0; i < 120; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '220,240,255' : '30,80,150'},${.25 + rnd(i * 3) * .25})`; g.lineWidth = 4 + rnd(i * 7) * 4; const x = rnd(i * 5) * 512, y = rnd(i * 11) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 20, y - 8, x + 44, y); g.stroke(); } }, 1);
aguaTx.repeat.set(24, 18);
const MAR = new THREE.Mesh(box(120, 0.04, 90), toon('#ffffff', { map: aguaTx })); MAR.userData.base = '#3a8ad0'; MAR.position.set(SX, 0.02, -46.2); scene.add(MAR);
const ILHA = new THREE.Group(); scene.add(ILHA);
const ROLO_MAR = mkRolo(1.6);
const BARCO = new THREE.Group(); scene.add(BARCO);
CENARIO.push({ g: BARCO, tipo: 'barco', troncos: [] });   // cortado pela borda num close (15) sai do plano inteiro (regra 68); no 14 ele está inteiro (_inteiros)
{ add(scene, new THREE.Mesh(box(80, 0.06, 14), toon('#ffffff', { map: chaoTx('#e6d2a0', 20) })), SX, 0.03, 6.4, 0);
  morros(SX, -110, 6, 200);
  const IX = SX + 1.7, IZ = -15;
  for (const [dx, dz, r, sy, i] of [[0, 0, 1.3, 0.85, 0], [-0.95, 0.4, 0.85, 0.6, 1], [1.0, 0.3, 0.9, 0.55, 2]]) { const m = add(ILHA, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[i]), IX + dx, r * sy * 0.5, IZ + dz, 0.05); m.scale.set(1.3, sy, 1); m.rotation.y = i * 1.3; }
  ROLO_MAR.position.set(IX, 1.75, IZ + 0.6);
  const casco = add(BARCO, new THREE.Mesh(elipG(1.05, 0.3, 0.42, 20, 10), toon('#8a5a32')), SX + 0.85, 0.12, -1.35, 0.03);
  add(BARCO, new THREE.Mesh(elipG(0.9, 0.05, 0.32, 20, 6), toon('#4a2e1a')), SX + 0.85, 0.37, -1.35, 0);
  const remo = add(BARCO, new THREE.Mesh(cil(0.025, 0.025, 1.6, 8), toon('#c0905a')), SX + 0.75, 0.45, -1.25, 0.01); remo.rotation.z = 1.2;
  casco.scale.set(1, 1, 1);
}
// ——— LEMBRANÇA (x = −200): o patriarca diante da TENDA grande, o CARVALHO, capim e morros ———
{ add(scene, new THREE.Mesh(box(80, 0.06, 80), toon('#ffffff', { map: capim('#a8b45a', 30) })), PX, 0, -15, 0);
  morros(PX, -80, 6, 170);
  tenda(PX - 2.4, -3.2, 1.6, '#e0c898', 0.1); tenda(PX + 4.5, -6.5, 1.2, '#d8b890', -0.2);
  oliveira(PX + 2.7, -3.6, 1.25); oliveira(PX - 5.5, -6.0, 1.1);
  rocha(PX + 1.9, 1.4, 0.28, 2); arbusto(PX - 2.6, 1.2, 1.0);
}
// ——— [093] ELENCO: JOSUÉ (manto azul, barba grisalha), os QUATRO SACERDOTES (linho branco com faixa azul, turbante branco, pés descalços), os dois OFICIAIS,
//     os DOZE das tribos (t1…t12, cada um de uma cor: "uma de cada tribo"; o t1 é também o pai do memorial), o MENINO (cr) e uma mulher do povo (w1) ———
const SAC = (pele, cabelo, barba) => ({ pele, manto: '#f4efe2', barra: '#3a64b0', faixa: '#3a64b0', cabelo, estilo: 'curto', barba, turbante: '#f6f2e8', turbante2: '#3a64b0' });
const TRIBO = (pele, manto, faixa, cabelo, extra = {}) => ({ pele, manto, faixa, cabelo, estilo: 'curto', barba: cabelo, ...extra });
const ELENCO = {
  josue: { pele: '#c8946a', manto: '#2f5a8a', barra: '#e8b830', faixa: '#e8dcc0', cabelo: '#5a4a40', estilo: 'longo', barba: '#6a5a4e' },
  p1: SAC('#c8905e', '#2a1d16', '#2a1d16'), p2: SAC('#e2b48c', '#3a2416', '#3a2416'), p3: SAC('#a8724e', '#141018', '#141018'), p4: SAC('#d8a07a', '#5a4030', '#5a4030'),
  of1: { pele: '#b07a52', manto: '#8a4a2a', barra: '#e8c060', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', capuz: '#d8c098' },
  of2: { pele: '#d8a07a', manto: '#3a6a4a', barra: '#e8c060', faixa: '#e8dcc0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', capuz: '#c8b088' },
  t1: TRIBO('#b07a52', '#c0402a', '#e8dcc0', '#1e1612'), t2: TRIBO('#e2b48c', '#2a7a6a', '#f2e6c8', '#3a2416'), t3: TRIBO('#8a5a3e', '#d8a020', '#5a3a1a', '#141018'),
  t4: TRIBO('#d8a07a', '#5a3a8a', '#e8b830', '#2a1d16'), t5: TRIBO('#c8905e', '#3a7a3a', '#e8dcc0', '#141018'), t6: TRIBO('#e8c0a0', '#b05a8a', '#f2e6c8', '#c87a3a'),
  t7: TRIBO('#a8724e', '#2a4a8a', '#e8b830', '#1e1612'), t8: TRIBO('#c8946a', '#a8642a', '#3a2a1a', '#3a2a20'), t9: TRIBO('#6a4430', '#6a9ad0', '#f2e6c8', '#141018'),
  t10: TRIBO('#e2b48c', '#8a2a3a', '#e8dcc0', '#5a3a20'), t11: TRIBO('#b07a52', '#7a8a2a', '#f2e6c8', '#2a1d16'), t12: TRIBO('#d8a07a', '#e07a3a', '#3a2a1a', '#2a1d16'),
  cr: { pele: '#d8a07a', manto: '#e8c040', faixa: '#7a3a2a', cabelo: '#2a1a12', estilo: 'curto' },
  w1: { pele: '#c8905e', manto: '#7a3a6a', faixa: '#e8dcc0', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8dcc0' },
};
const HD = { josue: 2.2, p1: 1.8, p2: 1.6, p3: 1.6, p4: 1.6, of1: 2.0, of2: 1.6, t1: 2.2, t2: 1.6, cr: 2.0 };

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
  Object.assign(_pose[k], { concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu, carta: !!p.carta });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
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
  [1.04, 1.44, ['josue']],        // "josué acordou"
  [9.84, 10.32, ['of1', 'of2']],  // "os oficiais"
  [28.20, 28.80, ['p1']],   // "os sacerdotes encostaram o pé" (os dois da frente)
  [39.84, 40.40, ['p1', 'p2']],   // "os sacerdotes ficaram parados"
  [47.12, 47.44, ['josue']],      // "josué ainda mandou"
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
  // (PT2 · regra 109, revisão v94 r3) CONTORNO INTEIRO da tenda (bico, quinas da base, arestas) atrás de alguém: a silhueta da tenda na tela (casco convexo dos vértices
  //   projetados, em pixels) a menos de 2% da largura do contorno da cabeça (círculo do desenho, u 135–465 em volta do rosto, com cabelo e orelhas) = ERRO.
  //   A cabeça INTEIRA dentro da silhueta (longe das arestas) passa: o que lê como capuz ou fio é a aresta encostando no contorno.
  for (const c of CENARIO) { if (c.tipo !== 'tenda' || !visivel(c.g)) continue; const cone = c.g.children[0]; if (!cone || !cone.geometry) continue; cone.updateMatrixWorld(true);
    const pa = cone.geometry.attributes.position, pts = [], V = V3(); let atras = true;
    for (let i = 0; i < pa.count; i++) { V.fromBufferAttribute(pa, i).applyMatrix4(cone.matrixWorld); const q = proj(V.x, V.y, V.z); if (q[2] >= 1) { atras = false; break; } pts.push([(q[0] + 1) * W / 2, (1 - q[1]) * H / 2]); }
    if (!atras || pts.length < 3) continue;
    pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
    for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
    for (const p of [...pts].reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
    const hull = lo.slice(0, -1).concat(up.slice(0, -1)), dTenda = cam.position.distanceTo(c.g.children[0].getWorldPosition(V3()));
    const dSeg = (p, a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1], L2 = vx * vx + vy * vy || 1, k = Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / L2)); return Math.hypot(p[0] - a[0] - k * vx, p[1] - a[1] - k * vy); };
    for (const [k, cc] of vis) { if ((_pose[k] || {}).luz || cam.position.distanceTo(cc.m.position) > dTenda) continue;
      const F = rostoCartao(k), qF = proj(F.x, F.y, F.z); if (qF[2] >= 1 || Math.abs(qF[0]) > 1.05 || Math.abs(qF[1]) > 1.05) continue;
      const C = [(qF[0] + 1) * W / 2, (1 - qF[1]) * H / 2], rs = [poseCartao(k, 465, 292), poseCartao(k, 300, 135)].map(P => { const q = proj(P.x, P.y, P.z); return Math.hypot((q[0] + 1) * W / 2 - C[0], (1 - q[1]) * H / 2 - C[1]); }), R = Math.max(...rs);
      let dm = 1e9; for (let i = 0; i < hull.length; i++) dm = Math.min(dm, dSeg(C, hull[i], hull[(i + 1) % hull.length]));
      if (dm < R + 0.02 * W) res.caixas.push(`CONTORNO DA TENDA (${cone.getWorldPosition(V3()).x.toFixed(1)},${cone.getWorldPosition(V3()).z.toFixed(1)}) encosta na cabeça de ${k} (vão ${Math.max(0, dm - R).toFixed(0)} px < ${(0.02 * W).toFixed(0)}: regra 109)`); } }
  // (GR · regras 7/51, revisão v94 r3) PLANO DE GRUPO também tem altura mínima: cada pessoa do _grupo à vista com ≥ max(_alt, 25%) da altura do quadro.
  //   Só fica fora o plano geral DECLARADO com o motivo do texto (_grupo.geral = 'de longe', 'lembrança', 'fim'), nunca o plano do verbo.
  if (_grupo && !(typeof _grupo.geral === 'string' && _grupo.geral.length > 2)) { const mn = Math.max(_alt || 0, 0.25);
    for (const k of _grupo.ks) { if (!cards[k].m.visible) continue; const P = cards[k].m.position, T = topoCartao(k), h = (proj(T.x, T.y, T.z)[1] - proj(P.x, P.y, P.z)[1]) / 2;
      if (h < mn - 1e-3) res.caixas.push(`GRUPO "${_grupo.nome}": ${k} com ${(h * 100).toFixed(0)}% < ${(mn * 100).toFixed(0)}% da altura (regras 7/51)`); } }
  // (SA · revisão v94 r3) "SAÍRAM do rio": a partir de _sai.desde, o lugar de CADA carregador (sob a vara) está no alto da barranca (|x| ≥ RB + 0,3), fora do leito e da rampa
  if (_sai && _t >= _sai.desde && ARCA.visible) for (const [k, dx0, dz] of CARREG) { if (!_sai.ks.includes(k)) continue; const Q = ARCA.localToWorld(V3(Math.sign(dx0) * _arcaMeio, 0, dz));
    if (Math.abs(Q.x) < RB + 0.3) res.caixas.push(`SAÍRAM: ${k} ainda no leito ou na rampa (x ${Q.x.toFixed(2)} < ${(RB + 0.3).toFixed(1)})`); }
  // (PT · regra 109, revisão v94 r2) PONTA DE TENDA na linha das cabeças: o bico da tenda, atrás de alguém, a menos de 2% da largura da cabeça na horizontal e
  //   entre o queixo e 5% da altura ACIMA do topo dela = parece capuz pontudo (vale para TODO cartão visível, em todo quadro do caminho)
  for (const c of CENARIO) { if (c.tipo !== 'tenda' || !visivel(c.g)) continue; const cone = c.g.children[0]; if (!cone) continue;
    const bx = new THREE.Box3().setFromObject(cone), A = V3((bx.min.x + bx.max.x) / 2, bx.max.y, (bx.min.z + bx.max.z) / 2), qa = proj(A.x, A.y, A.z); if (qa[2] >= 1) continue;
    for (const [k, cc] of vis) { const po = _pose[k] || {}; if (po.luz) continue; if (cam.position.distanceTo(A) < cam.position.distanceTo(cc.m.position)) continue;
      const s0 = cc.m.scale.x, T = topoCartao(k), Q = poseCartao(k, 300, 445), a = yawDe(cc.m), ax = Math.cos(a), az = -Math.sin(a), F = rostoCartao(k);
      const qF = proj(F.x, F.y, F.z); if (qF[2] >= 1 || Math.abs(qF[0]) > 1.05 || Math.abs(qF[1]) > 1.05) continue;
      const xl = proj(F.x - 0.27 * s0 * ax, F.y, F.z - 0.27 * s0 * az)[0], xr = proj(F.x + 0.27 * s0 * ax, F.y, F.z + 0.27 * s0 * az)[0], yt = proj(T.x, T.y, T.z)[1], yq = proj(Q.x, Q.y, Q.z)[1];
      if (qa[0] > Math.min(xl, xr) - 0.04 && qa[0] < Math.max(xl, xr) + 0.04 && qa[1] > yq && qa[1] < yt + 0.10) res.caixas.push(`PONTA DE TENDA na cabeça de ${k} (parece capuz: regra 109)`); } }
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
    // ——— [090] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
    // (M · regra 59) METÁFORA e LEMBRANÇA só dentro da moldura dourada
    if (_metafora && !MOLDURA.visible) res.caixas.push('METÁFORA/LEMBRANÇA sem a moldura dourada (regra 59)');
    // (M2 · v91 rev, regras 59/112) câmera nos lugares da lembrança/metáfora (x < −100 ou x > 100) SEM o plano marcado como metáfora = ERRO (um comentário engoliu a marca no 09)
    if (!_metafora && (cam.position.x < -100 || cam.position.x > 100)) res.caixas.push('LEMBRANÇA/METÁFORA sem _metafora (e sem a moldura): a marca do plano sumiu (regra 112)');
    // (R · regras 20/65) o ROLO da lei nas metáforas: inteiro e a ≥ 5% das bordas; EM BRANCO (nenhuma textura que possa ter letra)
    for (const Ro of _rolos) { const c = caixaTela([Ro]); if (!c || c.atras) { res.caixas.push('ROLO citado fora do quadro'); continue; }
      if (c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9) res.caixas.push(`ROLO cortado ou colado na borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)})`); }
    for (const Ro of [ROLO_CEU, ROLO_MAR]) { let tx = false; Ro.traverse(o => { if (o.material && o.material.map) tx = true; }); if (tx) res.caixas.push('ROLO com textura (pode ter letra: o rolo é EM BRANCO)'); }
    // (P · regras 4/82/183) MÃO NO PEITO: depois de 'desde', a mão esquerda está NO peito (u 235–365, v 470–540: acima do cinto, abaixo do queixo) e DEITADA (sem palma vertical: "oi"/"juro")
    if (_maoPeito && _t >= _maoPeito.desde) { const po = _pose[_maoPeito.k]; if (po && cards[_maoPeito.k].m.visible) { const [u, v] = bracoPos(po.arms, -1).mao;
      if (u < 235 || u > 365 || v < 440 || v > 540) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} fora do peito (u ${u.toFixed(0)}, v ${v.toFixed(0)})`);
      { const queixo = 430 + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0), fr = (610 - v) / (610 - queixo);   // [v91 rev · regra 82] cinto (v 610) → queixo REAL da pose
        if (fr < 2 / 3) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} baixa: ${fr.toFixed(2)} da distância do cinto ao queixo (< 2/3)`); }
      if (po.palmas) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} com a palma VERTICAL (lê "oi"/"juro": regra 183)`); } }
    // (B · regras 13/46) BRILHO DO PEITO: depois de 'desde' o brilho de k existe e fica ATRÁS do cartão (mais longe da câmera que ele, na direção do olhar)
    if (_brilhoPeito && _t >= _brilhoPeito.desde && cards[_brilhoPeito.k].m.visible && !_semBrilho) { const k = _brilhoPeito.k, gs = GLOWS.filter(g => g.visible && g.userData.dono === k && g.material.opacity > 0.05);
      const fw = cam.getWorldDirection(new THREE.Vector3()), pr = P => P.clone().sub(cam.position).dot(fw);
      if (!gs.length) res.caixas.push(`BRILHO DO PEITO de ${k} sumiu (o "coração" precisa do brilho atrás do peito)`);
      for (const g of gs) if (pr(g.position) < pr(poseCartao(k, 300, 545)) + 0.03) { res.caixas.push(`BRILHO DO PEITO de ${k} na FRENTE do cartão (fica translúcido: regra 13)`); break; } }
    // (J · regras 78/81/130/192) JUMP CUT no corte: o mesmo nomeado entre o último quadro de um plano e o primeiro do seguinte com < 15% de diferença de tamanho E < 10% de
    //   deslocamento = ERRO (a menos que o fundo E o ângulo mudem claramente); e as MÃOS dele não saltam no corte (> 70 px no desenho = ERRO)
    { const fw = cam.getWorldDirection(new THREE.Vector3()), snap = { t: _t, cena: _cena, pos: cam.position.clone(), fw, foco: {} };
      for (const q of res.foco) { if (q.invisivel) continue; const po = _pose[q.k]; snap.foco[q.k] = { alt: q.alt, cx: (q.xmin + q.xmax) / 2, cy: q.yTopo, maos: po && po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null }; }
      const a = _jcAnt;
      if (!(a && Math.abs(_t - a.t) <= 0.001)) { const err = [];
        if (a && a.cena !== _cena && _t - a.t > 0.001 && _t - a.t < 0.05) { const ang = Math.acos(clamp(a.fw.dot(fw), -1, 1)) * 180 / Math.PI, fundo = a.pos.distanceTo(cam.position) > 30;
          for (const k of Object.keys(snap.foco)) { const A = a.foco[k], Bq = snap.foco[k]; if (!A) continue; const dAlt = Math.abs(Bq.alt - A.alt) / Math.max(A.alt, Bq.alt), dPos = Math.hypot((Bq.cx - A.cx) / 2, (Bq.cy - A.cy) / 2);
            if (dAlt < 0.15 && dPos < 0.10 && !(ang > 20 && fundo)) err.push(`JUMP CUT de ${k} no corte ${a.cena} → ${_cena} (tamanho ${(dAlt * 100).toFixed(0)}%, deslocamento ${(dPos * 100).toFixed(0)}%)`);
            if (A.maos && Bq.maos) for (const i of [0, 1]) { const d = Math.hypot(A.maos[i][0] - Bq.maos[i][0], A.maos[i][1] - Bq.maos[i][1]); if (d > 70) err.push(`POSE salta no corte ${a.cena} → ${_cena}: mão ${i ? 'direita' : 'esquerda'} de ${k} anda ${d.toFixed(0)} px (regra 81)`); } } }
        _jcAnt = { ...snap, err }; res.caixas.push(...err); }
      else res.caixas.push(...a.err); }
    // (F · regras 105/189, v91 rev) ROSTO COBERTO entre QUAISQUER dois cartões visíveis (figurantes também, com ou sem _grupo): o rosto de quem está atrás (círculo de 0,17 m,
    //   bochechas incluídas) não cai na cabeça de quem está na frente (0,30 m; 0,34 m com capuz/véu/turbante)
    { const vs = Object.keys(cards).filter(k => cards[k].m.visible && !(_pose[k] || {}).luz);
      const pc = (k, dv, r) => { const F = rostoCartao(k, 0, dv), q = proj(F.x, F.y, F.z), m = cards[k].m, an = yawDe(m), G = F.clone().add(V3(r * m.scale.x * Math.cos(an), 0, -r * m.scale.x * Math.sin(an))), qg = proj(G.x, G.y, G.z); return [q, Math.hypot((qg[0] - q[0]) * W / 2, (qg[1] - q[1]) * H / 2)]; };
      for (const a of vs) for (const b of vs) { if (a === b) continue; const da = cam.position.distanceTo(cards[a].m.position), db = cam.position.distanceTo(cards[b].m.position); if (da >= db - 0.05) continue;
        const E = ELENCO[a], [qa, ra] = pc(a, -30, (E.capuz || E.turbante) ? 0.34 : 0.30), [qb, rb] = pc(b, 10, 0.17); if (qa[2] >= 1 || qb[2] >= 1) continue; const d = Math.hypot((qa[0] - qb[0]) * W / 2, (qa[1] - qb[1]) * H / 2);
        if (d < ra + rb) res.caixas.push(`ROSTO de ${b} coberto pela cabeça de ${a} (${d.toFixed(0)} px < ${(ra + rb).toFixed(0)}: regra 189)`); } }
    // ——— [093] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
    // (Z · regras 112/193) plano com _foco e _alt = 0 = ERRO (o _alt = 0 desliga a altura mínima; nunca num plano com verbo para esconder gente pequena)
    if (_foco.length && !(_alt > 0)) res.caixas.push(`PLANO com _foco (${_foco.join(', ')}) e _alt = 0 (regra 112)`);
    // (C12 · regras 134/179) CONTA de PESSOAS na palavra: os n cartões à vista, cada CORPO (u 160–440, v 150–960) inteiro a ≥ 5% das bordas, ≥ 3% da altura e sem sobreposição (6% de folga)
    if (_conta12 && _t >= _conta12.desde) { const cx = []; let n = 0;
      for (const k of _conta12.ks) { if (!cards[k].m.visible) continue; n++; const ps = [[160, 150], [440, 150], [160, 960], [440, 960]].map(([u, v]) => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z); });
        const b = { k, x0: Math.min(...ps.map(p => p[0])), x1: Math.max(...ps.map(p => p[0])), y0: Math.min(...ps.map(p => p[1])), y1: Math.max(...ps.map(p => p[1])) }; cx.push(b);
        if ((b.y1 - b.y0) / 2 < 0.03) res.caixas.push(`CONTA ${_conta12.nome}: ${k} com ${((b.y1 - b.y0) * 50).toFixed(1)}% < 3% da altura`);
        if (b.x0 < -0.9 || b.x1 > 0.9 || b.y0 < -0.9 || b.y1 > 0.9) res.caixas.push(`CONTA ${_conta12.nome}: ${k} a menos de 5% da borda`); }
      if (n !== _conta12.ks.length) res.caixas.push(`CONTA ${_conta12.nome}: ${n} à vista (≠ ${_conta12.ks.length})`);
      const enc = b => { const mx = 0.06 * (b.x1 - b.x0), my = 0.06 * (b.y1 - b.y0); return [b.x0 + mx, b.x1 - mx, b.y0 + my, b.y1 - my]; };
      for (let i = 0; i < cx.length; i++) for (let j = i + 1; j < cx.length; j++) { const a = enc(cx[i]), b = enc(cx[j]); if (a[0] < b[1] && b[0] < a[1] && a[2] < b[3] && b[2] < a[3]) res.caixas.push(`CONTA ${_conta12.nome}: ${cx[i].k} e ${cx[j].k} sobrepostos na tela`); } }
    // (V · regras 53/70) as VARAS NOS OMBROS: a vara passa pelo cartão de cada carregador na faixa dos ombros (v 455–520), atrás do pescoço (|u − 300| ≤ 40);
    //   e a vara nunca fica SEM CARREGADOR: quem não está desenhado não pode ter o lugar dentro do quadro (vara solta no ar)
    if (ARCA.visible) for (const [k, dx0, dz] of CARREG) { const dx = Math.sign(dx0) * _arcaMeio, Q = ARCA.localToWorld(V3(dx, 0, dz));
      if (cards[k].m.visible) { const [u, v] = noDesenho(k, Q); if (v < 455 || v > 520 || Math.abs(u - 300) > 40) res.caixas.push(`VARA fora do ombro de ${k} (u ${u.toFixed(0)}, v ${v.toFixed(0)})`); }
      else { const q = proj(Q.x, Q.y, Q.z); if (q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1) res.caixas.push(`VARA SEM CARREGADOR: o lugar de ${k} está no quadro e ele não`); } }
    // (A · regras 20/107) a ARCA sem letra e sem rosto: nenhuma textura (map) nos materiais dela
    { let tx = false; ARCA.traverse(o => { if (o.material && o.material.map) tx = true; }); if (tx) res.caixas.push('ARCA com textura (pode ter letra ou rosto: regra 20)'); }
    // (W1 · regras 29/107) "a água de cima PAROU": de T_PARA + 0,05 até a volta, a correnteza não anda (a textura do rio fica parada) e o MURO não tem textura andando
    if (_rio && _rio !== SECO && _t > T_PARA + 0.05 && _t < T_VOLTA[0] && Math.abs(aguaRio.offset.y - T_PARA * 0.55) > 1e-6) res.caixas.push('ÁGUA NÃO PARA depois de "parou" (a correnteza continua andando)');
    if (Math.abs(muroTx.offset.x) + Math.abs(muroTx.offset.y) > 1e-6) res.caixas.push('MURO de água com a textura andando (o muro é água PARADA)');
    // (S · regras 107/112) LEITO SECO com PEDRAS à vista: nos planos de terra seca, ≥ 6 pedras do leito dentro do quadro e FORA da água; e nenhuma água sobre o leito no quadro
    if (_seco) { let n = 0, sob = 0; const e = _rio || SECO;
      for (const G of PEDRAS_LEITO) { if (!visivel(G)) continue; const q = proj(G.position.x, G.position.y, G.position.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) continue;
        if (RIO.visible && G.position.z > e.zA && G.position.z < e.zB) sob++; else n++; }
      if (n < 6) res.caixas.push(`LEITO SECO com só ${n} pedras à vista (< 6)`); if (sob) res.caixas.push(`LEITO SECO com ${sob} pedras ainda embaixo da água`); }
    // (PE · regra 182) o PÉ NA ÁGUA: depois de _pe.desde, o pé de cada um fica a ≤ 0,15 m da beira da água (x = −4,25) e há anel na água
    if (_pe && _t >= _pe.desde) { for (const k of _pe.ks) { if (!cards[k].m.visible) continue; const c = CARREG.find(q => q[0] === k), P = c ? ARCA.localToWorld(V3(Math.sign(c[1]) * _arcaMeio, 0, c[2])) : cards[k].m.position;   /* o pé = o lugar dele sob a vara (o cartão fica 0,1 m à frente, para a câmera) */ if (Math.abs(P.x + 4.25) > 0.15) res.caixas.push(`PÉ de ${k} longe da água (${Math.abs(P.x + 4.25).toFixed(2)} m da beira)`); }
      if (!ANEIS.some(m => m.visible)) res.caixas.push('PÉ NA ÁGUA sem os anéis na água'); }
    // (AP · regras 173/183) APONTAR para longe: a mão na linha ombro → alvo, na tela (desvio > 30° = ERRO) e o antebraço não pendurado (mão acima do cotovelo)
    if (_apontaLonge && _t >= _apontaLonge.desde && cards[_apontaLonge.k].m.visible && _pose[_apontaLonge.k]) { const { k, sd, alvo } = _apontaLonge, b = bracoPos(_pose[k].arms, sd);
      const S = poseCartao(k, ...b.sh), Hm = poseCartao(k, ...b.mao), qs = proj(S.x, S.y, S.z), qh = proj(Hm.x, Hm.y, Hm.z), qa = proj(alvo.x, alvo.y, alvo.z);
      const a1 = Math.atan2((qh[1] - qs[1]) * H, (qh[0] - qs[0]) * W), a2 = Math.atan2((qa[1] - qs[1]) * H, (qa[0] - qs[0]) * W); let d = Math.abs(a1 - a2) * 180 / Math.PI; if (d > 180) d = 360 - d;
      if (d > 30) res.caixas.push(`APONTAR: a mão de ${k} sai ${d.toFixed(0)}° da linha ombro → alvo (> 30°)`);
      const C2 = poseCartao(k, ...b.cot), qc2 = proj(C2.x, C2.y, C2.z), a3 = Math.atan2((qh[1] - qc2[1]) * H, (qh[0] - qc2[0]) * W); let d3 = Math.abs(a3 - a2) * 180 / Math.PI; if (d3 > 180) d3 = 360 - d3;
      if (d3 > 35) res.caixas.push(`APONTAR: o antebraço de ${k} sai ${d3.toFixed(0)}° da linha para o alvo (pendurado ou torto)`); }   /* [rev] apontar para BAIXO vale, desde que o antebraço siga a linha */
    // (L · regras 13/28) o SOL dos três dias nunca aparece junto da luz de Deus (pool 'p'/'e') e nunca num plano com alguém do _foco (ninguém confunde o sol com Deus)
    if (SOL.visible && (_foco.length || [...POOLS.p, ...POOLS.e].some(m => m.visible))) res.caixas.push('SOL no mesmo plano da luz divina ou de um nomeado');
    // (K195 · regra 195) CABEÇAS ENCOSTADAS medidas no contorno DESENHADO: o contorno da cabeça de cada cartão (pixels opacos do canvas acima do pescoço, v < 432:
    //   orelhas, cabelo, véu, turbante) projetado na tela; qualquer par de cartões visíveis precisa de um vão ≥ 1% da largura entre os contornos
    { const vs = Object.keys(cards).filter(k => cards[k].m.visible && !(_pose[k] || {}).luz), cont = {};
      const contorno = k => { if (cont[k]) return cont[k]; const c = cards[k], q = c.q, w = Math.round(800 * q), h = Math.round(432 * q), d = c.g.getImageData(0, 0, w, h).data, st = Math.max(2, Math.round(6 * q)), op = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 40, pts = [];
        for (let y = 0; y < h; y += st) for (let x = 0; x < w; x += st) if (op(x, y) && (!op(x - st, y) || !op(x + st, y) || !op(x, y - st) || !op(x, y + st))) { const P = poseCartao(k, x / q - 100, y / q), s = proj(P.x, P.y, P.z); if (s[2] < 1) pts.push([(s[0] + 1) / 2 * W, (1 - s[1]) / 2 * H]); }
        const bb = pts.length ? [Math.min(...pts.map(p => p[0])), Math.max(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[1]))] : null; return (cont[k] = { pts, bb }); };
      const gap = 0.01 * W;
      const caixa = k => { const ps = [[80, 30], [520, 30], [80, 432], [520, 432]].map(([u, v]) => { const P = poseCartao(k, u, v), s = proj(P.x, P.y, P.z); return [(s[0] + 1) / 2 * W, (1 - s[1]) / 2 * H, s[2]]; }); if (ps.some(p => p[2] >= 1)) return null; return [Math.min(...ps.map(p => p[0])), Math.max(...ps.map(p => p[0])), Math.min(...ps.map(p => p[1])), Math.max(...ps.map(p => p[1]))]; };
      const cx0 = Object.fromEntries(vs.map(k => [k, caixa(k)]));
      for (let i = 0; i < vs.length; i++) for (let j = i + 1; j < vs.length; j++) { const a0 = cx0[vs[i]], b0 = cx0[vs[j]]; if (!a0 || !b0 || a0[0] > b0[1] + 0.01 * W || b0[0] > a0[1] + 0.01 * W || a0[2] > b0[3] + 0.01 * W || b0[2] > a0[3] + 0.01 * W) continue;   /* (só lê o desenho quando as caixas da cabeça se aproximam) */
        const A = contorno(vs[i]), Bc = contorno(vs[j]); if (!A.bb || !Bc.bb) continue;
        if (A.bb[0] > Bc.bb[1] + gap || Bc.bb[0] > A.bb[1] + gap || A.bb[2] > Bc.bb[3] + gap || Bc.bb[2] > A.bb[3] + gap) continue;
        let mn = 1e9; for (const p of A.pts) for (const r of Bc.pts) { const dd = (p[0] - r[0]) ** 2 + (p[1] - r[1]) ** 2; if (dd < mn) mn = dd; }
        const inside = A.bb[0] < Bc.bb[0] && A.bb[1] > Bc.bb[1] && A.bb[2] < Bc.bb[2] && A.bb[3] > Bc.bb[3] || Bc.bb[0] < A.bb[0] && Bc.bb[1] > A.bb[1] && Bc.bb[2] < A.bb[2] && Bc.bb[3] > A.bb[3];
        if (Math.sqrt(mn) < gap || inside) res.caixas.push(`CABEÇAS ENCOSTADAS (contorno desenhado) de ${vs[i]} e ${vs[j]}: vão ${Math.sqrt(mn).toFixed(0)} px < ${gap.toFixed(0)} (regra 195)`); } }
    // (FB · regras 6/52) FRAGMENTO NA BORDA DE BAIXO: o topo da cabeça de um cartão dentro do quadro com o peito (v 620) abaixo da borda = só um pedaço de cabeça aparecendo
    for (const k of Object.keys(cards)) { if (!cards[k].m.visible) continue; const T = topoCartao(k), C = poseCartao(k, 300, 620), qt = proj(T.x, T.y, T.z), qc = proj(C.x, C.y, C.z);
      if (qt[2] < 1 && Math.abs(qt[0]) < 1 && qt[1] > -1 && qt[1] < 1 && qc[1] < -1) res.caixas.push(`${k}: só a CABEÇA aparece na borda de baixo (fragmento)`); }
    // (BF · regra 13, de 095) BRILHO NA FRENTE de um rosto: qualquer brilho aditivo (pools q/b/p/e) mais perto da câmera que o rosto e dentro da caixa dele na tela = ERRO
    for (const [k] of vis) { if ((_pose[k] || {}).luz) continue; const F = rostoCartao(k), s0 = cards[k].m.scale.x, fr = 0.26 * s0, a = yawDe(cards[k].m), ax = Math.cos(a), az = -Math.sin(a), dF = cam.position.distanceTo(F);
      for (const tp of ['q', 'b', 'p', 'e']) for (const g of POOLS[tp]) { if (!g.visible || g.material.opacity < 0.05 || cam.position.distanceTo(g.position) > dF - 0.02) continue; const lx = (g.position.x - F.x) * ax + (g.position.z - F.z) * az, ly = g.position.y - F.y, rg = 0.25 * g.scale.x;
        if (Math.abs(lx) < fr + rg && Math.abs(ly) < fr + rg * (g.scale.y / g.scale.x)) { res.caixas.push(`BRILHO na FRENTE do rosto de ${k} (regra 13)`); break; } } }
    // (AR · regras 105/189, revisão v94) a ARCA (caixa, tampa, asas) nunca cobre a BOCA ou a BARBA de quem está atrás dela (ponto v 345 do desenho dentro da arca, na tela)
    if (ARCA.visible) { const rc = new THREE.Raycaster(), dA = cam.position.distanceTo(ARCA.position);   /* [rev] exato: o raio câmera → boca bate na caixa/tampa/asas antes de chegar no cartão */
      for (const [k] of vis) { const dK = cam.position.distanceTo(cards[k].m.position); if (dK < dA) continue; for (const du of [-40, 0, 40]) { const M = poseCartao(k, 300 + du, 345), dir = M.clone().sub(cam.position), L = dir.length(); rc.set(cam.position, dir.normalize()); rc.far = L - 0.02;
        if (rc.intersectObjects(ARCA_CORPO, false).length) { res.caixas.push(`ARCA cobre a boca/barba de ${k}`); break; } } } }
    // (PC · regras 65/68, revisão v94) PEDRAS (as 12 em pé e o memorial) nunca cortadas pela borda do quadro
    for (const G of [...EMPE, ...MEMO]) if (visivel(G) && cortado(G)) { res.caixas.push('PEDRA cortada pela borda do quadro'); break; }
    // (C167 · regra 167, revisão v94 r2) CENÁRIO na frente do TRONCO: tenda, palmeira, pedra, trigo, memorial cobrindo > 30% do tronco de QUALQUER cartão
    //   (grade de pontos do tronco, u 200–400 × v 460–760 no desenho; o raio câmera → ponto bate no cenário antes de chegar no cartão)
    { const obs = []; for (const c of CENARIO) if (visivel(c.g)) c.g.traverse(o => { if (o.isMesh && o.material && o.material.side !== THREE.BackSide) obs.push(o); });
      if (visivel(TRIGO)) TRIGO.children.forEach(o => obs.push(o)); for (const G of [...MEMO, ...EMPE, ...BLOCOS12]) if (visivel(G)) G.traverse(o => { if (o.isMesh && o.material.side !== THREE.BackSide) obs.push(o); });
      const rc = new THREE.Raycaster();
      if (obs.length) for (const [k, c] of vis) { if ((_pose[k] || {}).luz) continue; let n = 0, h = 0;
        for (let u = 200; u <= 400; u += 50) for (let v = 460; v <= 760; v += 60) { const P = poseCartao(k, u, v), q = proj(P.x, P.y, P.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) continue; n++;
          const dir = P.clone().sub(cam.position), L = dir.length(); rc.set(cam.position, dir.normalize()); rc.far = L - 0.03; if (rc.intersectObjects(obs, false).length) h++; }
        if (n >= 10 && h / n > 0.3) res.caixas.push(`CENÁRIO na frente do tronco de ${k} (${(h / n * 100).toFixed(0)}% coberto > 30%: regra 167)`); } }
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
function visiveisPlano(posFn, ks, ab, manter = false) { const key = _cena + '|' + ks.join(','); if (_visCache[key]) return _visCache[key];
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
    for (const tt of Array.from({ length: 13 }, (_, i) => i < 12 ? _camSpec.a + (_camSpec.b - _camSpec.a) * i / 12 : _camSpec.b - 1e-3)) { _camSpec.f(tt);   // [r3 · regra 165] 13 amostras: com a câmera andando, 3 deixavam pedra cortada entre elas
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
let _aponta = null, _partida = null, _sai = null;
let _insert = false, _ombro = null, _segura = [], _canga = null, _cangaChave = false, _briga = null, _paoChave = false, _colunaAberta = true;
const SEED = { josue: 1, p1: 11, p2: 13, p3: 17, p4: 19, of1: 3, of2: 5, t1: 23, t2: 29, t3: 31, t4: 37, t5: 41, t6: 43, t7: 47, t8: 53, t9: 59, t10: 61, t11: 67, t12: 71, cr: 73, w1: 79 };
// ——— [093 · regra 111] TABELA DE LUMINÂNCIA por ambiente (brilho médio do quadro, medido no render pela AUDIT; vizinhos no tempo com |Δ| ≤ 25):
//     o rio de dia ~ a margem de dia; closes (desertoP) um pouco mais claros; a madrugada (manha) e a lembrança dourada (sonho, com moldura) casadas com o dia ———
Object.assign(AMB, {
  deserto: { top: '#3a7ed4', hor: '#d0e6f0', hs: '#fff4e4', hg: '#7a6a50', hi: 1.45, kc: '#fff0d4', ki: 1.25, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  desertoP: { top: '#3a7ed4', hor: '#d0e6f0', hs: '#fff4e4', hg: '#7a6a50', hi: 1.6, kc: '#fff0d4', ki: 1.38, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  manha: { top: '#3a6cb8', hor: '#c4d8ea', hs: '#f4e6d0', hg: '#6a5a44', hi: 1.45, kc: '#ffdcb0', ki: 1.25, luz: '#f8ecdc', fog: '#d8d0c4', nuv: '#fff0e0' },
  sonho: { top: '#c0904c', hor: '#f0d8a0', hs: '#fff0d0', hg: '#8a7450', hi: 1.75, kc: '#ffe0a8', ki: 1.45, luz: '#fff0d8', fog: '#e8d0a0', nuv: '#fff4e0' },
  tardeQ: { top: '#3a7ed4', hor: '#d0e6f0', hs: '#ffecd4', hg: '#7a6448', hi: 1.45, kc: '#ffd49a', ki: 1.3, luz: '#fff0dc', fog: '#ecd8bc', nuv: '#fff4e8' },   // o fim: o MESMO céu do dia, só a luz esquenta (lição 080)
});
// palavras-chave e instantes de AÇÃO (regras 66/108/122/158/172): NUNCA pisca dentro de [início − 0,3; fim + 0,3] de qualquer palavra de 4+ letras do JSON,
//   nem a ±0,3 s de um instante de AÇÃO, nem nos primeiros 0,2 s de um plano
const KEYS_I = [[0.22, 0.24], [0.32, 0.84], [1.04, 1.36], [1.44, 1.84], [1.92, 2.68], [2.80, 3.12], [3.20, 3.60], [4.00, 4.32], [4.60, 4.80], [4.96, 5.56], [6.16, 6.48], [6.56, 6.80], [6.88, 7.04], [7.12, 7.28], [7.36, 7.68], [8.48, 9.44], [9.84, 10.32], [10.40, 10.64], [10.92, 11.04], [11.20, 11.76], [11.84, 12.72], [12.76, 12.96], [13.00, 13.28], [13.36, 13.60], [13.76, 14.00], [14.08, 14.24], [14.32, 14.96], [15.00, 15.36], [15.48, 15.92], [16.40, 17.04], [17.12, 17.28], [17.36, 17.68], [17.76, 18.00], [18.08, 18.40], [18.56, 18.64], [18.72, 19.04], [19.28, 19.72], [20.24, 20.48], [20.56, 21.04], [21.60, 21.92], [22.00, 22.24], [22.32, 23.68], [23.76, 24.00], [24.16, 25.04], [25.12, 25.36], [25.44, 25.68], [25.84, 26.08], [26.56, 26.80], [27.16, 27.84], [28.20, 28.80], [28.88, 29.44], [29.92, 30.08], [30.44, 30.72], [31.36, 32.08], [32.24, 32.48], [32.64, 32.80], [32.96, 33.36], [33.68, 34.00], [34.08, 34.88], [35.24, 35.60], [35.76, 36.32], [36.40, 36.64], [36.68, 37.52], [37.72, 37.92], [38.00, 38.40], [38.56, 38.80], [38.96, 39.68], [39.84, 40.40], [40.48, 40.80], [40.88, 41.60], [41.76, 42.16], [42.40, 42.64], [42.80, 43.04], [43.76, 43.84], [44.00, 44.24], [44.28, 44.40], [44.56, 44.72], [44.96, 45.12], [45.20, 45.52], [45.76, 46.56], [46.64, 47.04], [47.12, 47.44], [47.52, 47.68], [47.76, 47.92], [48.00, 48.40], [48.48, 48.72], [48.80, 49.52], [49.84, 50.00], [50.08, 50.72], [50.88, 51.20], [51.28, 51.52], [51.68, 52.08], [52.28, 52.40], [52.60, 53.04], [53.28, 53.60], [53.76, 54.72], [54.92, 55.12], [55.24, 55.68], [55.84, 56.24], [56.40, 57.36], [57.52, 57.68], [57.76, 58.24], [58.36, 58.72], [58.76, 58.96], [59.04, 59.44], [59.84, 60.56], [60.60, 60.80], [60.96, 61.28], [61.32, 61.60], [61.76, 62.08], [62.24, 62.40], [62.48, 62.72], [62.99, 63.52], [63.60, 64.32], [64.48, 64.72], [64.84, 65.12], [65.52, 66.00], [66.08, 66.16], [66.56, 66.72], [66.80, 67.12], [67.20, 68.24], [68.36, 68.56], [68.68, 68.96], [69.20, 69.52], [69.68, 70.16], [70.37, 70.48], [70.52, 70.72], [70.80, 71.44], [72.00, 72.64], [72.84, 73.20], [73.28, 74.08], [74.32, 74.64], [74.88, 75.04], [75.12, 75.44], [75.60, 75.76], [76.08, 76.32], [76.40, 77.04], [79.72, 79.92], [80.00, 80.32], [80.40, 80.56], [80.64, 80.96], [81.04, 81.68], [81.76, 82.08], [82.24, 82.56], [82.96, 83.76]];
// palavras curtas no auge do gesto (regra 187: "pé" 29,64; "nó" 79,28) e instantes de AÇÃO (olhos que abrem, gestos, o pé na água, a água que para, as pedras, o pisar, a mão no peito)
KEYS_I.push([29.64, 29.68], [79.28, 79.44]);
const KEYS = KEYS_I.map(x => x[0]), ACOES = [1.5, 2.9, 8.8, 13.1, 29.6, 32.96, 33.7, 35.0, 38.0, 45.2, 47.4, 48.2, 51.0, 51.4, 57.9, 61.76, 64.84, 68.9, 70.8, 73.1, 79.2];
const CORTES = [0, 2.74, 4.50, 5.96, 8.20, 9.74, 12.74, 13.70, 15.42, 17.08, 19.84, 21.50, 24.10, 25.40, 27.90, 31.30, 34.90, 37.56, 39.76, 43.74, 46.62, 47.74, 50.74, 52.40, 54.80, 57.44, 58.66, 60.58, 62.74, 64.40, 66.10, 68.26, 70.40, 72.70, 75.00, 77.30, 80.62];
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
const DIR = { travessia: 1 };   // [regra 104] toda TRAVESSIA (do acampamento de cá para Gilgal, +x) anda da ESQUERDA para a DIREITA na tela
let _jcAnt = null, _metafora = false, _rolos = [], _maoPeito = null, _brilhoPeito = null;
let _conta12 = null, _seco = false, _pe = null, _apontaLonge = null, _arcaMeio = 0.95;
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
// ═════════ [093] poses, o rio, a arca e as pedras ═════════
const ikBaixo = (sd, u, v) => { const r = [1, -1].map(q => ikRamo(sd, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO_O, ...x }, sd).cot[1]); return c[0] >= c[1] ? r[0] : r[1]; };
const ikDentro = (sd, u, v) => { const r = [1, -1].map(q => ikRamo(sd, u, v, q)), c = r.map(x => sd * (bracoPos({ ...SOLTO_O, ...x }, sd).cot[0] - OMBRO[sd])); return c[0] <= c[1] ? r[0] : r[1]; };
const TU_R = { ...SOLTO_O, ...ikBaixo(1, 560, 560), concha: 'd' };   // [regras 58/75/176] o braço direito estendido à altura do peito, palma PARA CIMA
const TU_L = { ...SOLTO_O, ...ikBaixo(-1, 40, 560), concha: 'e' };
const TU_R2 = { ...SOLTO_O, ...ikBaixo(1, 505, 556), concha: 'd' };
const TU_L2 = { ...SOLTO_O, ...ikBaixo(-1, 95, 556), concha: 'e' };
const tuDe = (Bp, k) => ({ ...angMix(SOLTO_O, Bp, k), ...(k > 0.5 && Bp.concha ? { concha: Bp.concha } : {}) });   // SOLTO → braço estendido como um PÊNDULO (cotovelo sempre baixo)
const ABRE_A = { ...ikBaixo(-1, 100, 545), ...ikBaixo(1, 500, 545), concha: true };   // braços ABERTOS, palmas para cima (regras 4/77/85/133)
const abre = k => ({ ...angMix(SOLTO_O, ABRE_A, k), ...(k > 0.5 ? { concha: true } : {}) });
const APONTA_L = { ...SOLTO_O, ...ikBaixo(1, 585, 405), dedo: true };    // apontar para LONGE (regras 173/183): o braço na diagonal para cima e para fora, longe da cabeça
const APONTA_E = { ...SOLTO_O, ...ikBaixo(-1, 15, 405), dedoE: true };
const PEITO_A = { ...SOLTO_O, ...ikRamo(-1, 355, 486, -1) };   // [r4 · regra 183] a mão DEITADA atravessando o peito (antebraço a ~40°, cotovelo aberto para fora), não o "V" do punho junto da barba; v 486 = 0,69 do cinto ao queixo   // [v91 rev · regras 4/82/183] mão no peito ALTA e DEITADA (punho em v 470: 0,78 do cinto ao queixo)
const peitoA = k => gesto(PEITO_A, k);
const CARREG = [['p1', 0.95, VARA_Z], ['p2', 0.95, -VARA_Z], ['p3', -0.95, VARA_Z], ['p4', -0.95, -VARA_Z]];   // p1 frente/perto, p2 frente/longe, p3 trás/perto, p4 trás/longe (+z = perto)
const SACS = CARREG.map(c => c[0]);
// os ANÉIS na água onde o pé encosta (planos achatados, brancos, que abrem e somem)
const ANEIS = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 40), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.rotation.x = -Math.PI / 2; m.visible = false; m.renderOrder = 3; scene.add(m); return m; });
let _ai = 0;
function anel(x, z, t, t0, y = HW + 0.004) { const a = t - t0; if (a < 0 || a > 1.4) return; const m = ANEIS[_ai++]; if (!m) return; const r = 0.12 + 0.55 * a; m.visible = true; m.position.set(x, y, z); m.scale.set(r, r, 1); m.material.opacity = 0.85 * (1 - a / 1.4); }
// ——— o ESTADO DO RIO (função pura de t): o muro a montante sobe em "empilhou" e cai em "voltou"; a água de baixo vai embora em "abriu caminho" (zA anda rio abaixo)
//     e volta com a frente correndo rio abaixo (zB anda); a correnteza PARA em "parou" (32,96) e volta a correr em "voltou" ———
const T_PARA = 32.96, T_SOBE = [33.6, 34.8], T_SECA = [34.95, 37.2], T_CAI = [64.45, 65.4], T_VOLTA = [64.55, 65.95];
function rioEstado(t) { const sobe = ease(t, ...T_SOBE), cai = ease(t, ...T_CAI), wallH = lerp(HW, MURO_MAX, sobe * (1 - cai));
  let zA = ZW, zB = 140, h = HW, frente = null;
  if (t >= T_SECA[0] && t < T_VOLTA[0]) { const k = ease(t, ...T_SECA); zA = lerp(ZW, 141, k); h = lerp(HW, 0.2, clamp((t - T_SECA[0]) / 0.9)); frente = zA < 139 ? zA : null; }
  else if (t >= T_VOLTA[0]) { const k = ease(t, ...T_VOLTA); zB = lerp(ZW, 140, k); frente = k < 0.999 ? zB : null; }
  const corre = t < T_PARA ? t : t < T_VOLTA[0] ? T_PARA : T_PARA + (t - T_VOLTA[0]);
  return { wallH, zA, zB, h, frente, corre, seco: t >= T_SECA[1] && t < T_VOLTA[0] }; }
const SECO = { wallH: MURO_MAX, zA: 141, zB: 140, h: HW, frente: null, corre: T_PARA, seco: true };   // (a lembrança do 34: o leito seco)
let _rio = null;
function rioAplica(e, t) { _rio = e; CLIP_A.constant = -e.zA; CLIP_B.constant = e.zB; RIO.position.y = e.h; RIO.visible = e.zB > e.zA + 0.05;
  aguaRio.offset.set(0, (TESTE === 'rioParado' ? 0 : e.corre * 0.55)); muroAltura(TESTE === 'muroBaixo' ? HW : e.wallH);
  FRENTE.visible = e.frente !== null; if (FRENTE.visible) { FRENTE.position.set(0, e.h / 2, e.frente); FRENTE.scale.set(1, e.h, 1); FRENTE.updateMatrixWorld(); }
  // as espumas descem com a correnteza (só enquanto o rio corre e onde há água)
  const corre = e !== SECO && !(t >= T_PARA && t < T_VOLTA[0]);
  ESPUMAS.forEach((m, i) => { const z = -18 + ((rnd(i * 3.7) * 70 + e.corre * 1.25) % 70), x = (rnd(i * 1.9) - 0.5) * 6.4; m.visible = corre && RIO.visible && z > e.zA + 0.5 && z < e.zB - 0.5;
    if (m.visible) { m.position.set(x, e.h + 0.02, z); _parts.push(['espuma', m]); } }); }
// a PEDRA nas duas mãos de k (o centro C no mundo): as mãos nas laterais da pedra (± 0,19 m, na tela), cotovelos COLADOS ao corpo (ikDentro: regras 4/133)
function pedraNasMaos(k, G, C, dentro = false, w = 0.16) { G.visible = true; G.position.copy(C); G.rotation.set(0, yawDe(G), 0); G.updateMatrixWorld(true); const Rr = camR(), po = _pose[k] || {}, desce = 210 * (po.aj || 0);
  const a = uvVis(k, C.clone().addScaledVector(Rr, -w)), b = uvVis(k, C.clone().addScaledVector(Rr, w));
  // no peito: o ramo do rolo (cartaPose, aprovado: cotovelo para fora); na cintura: cotovelo COLADO (ikDentro), mas nunca passando da linha do meio (antebraços em X: regra 77)
  const ik2 = (sd, u, v) => { if (dentro) return ikDentro(sd, u, v); if (v < 585) return ikRamo(sd, u, v, sd); const r = ikDentro(sd, u, v), c = bracoPos({ ...SOLTO_O, ...r }, sd).cot; return sd * (c[0] - 300) < 25 ? ikRamo(sd, u, v, sd) : r; };
  return { arms: { ...SOLTO_O, ...ik2(-1, a[0], a[1] - desce + 6), ...ik2(1, b[0], b[1] - desce + 6) }, pegas: [C.clone().addScaledVector(Rr, -w), C.clone().addScaledVector(Rr, w)] }; }
const peitoDe = (k, v = 520, d = 0.2) => frente(poseCartao(k, 300, v), d);   // o ponto à frente do peito de k (onde a pedra é carregada)
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0;
  ORBES.forEach(m => m.visible = false); _oi = 0; ORB_LEAD.visible = false;
  GOTAS.forEach(m => m.visible = false); _go = 0; _gotasReg = [];
  ANEIS.forEach(m => m.visible = false); _ai = 0;
  LUA.visible = false; MOLDURA.visible = false; CANGA.visible = false; SOL.visible = false; ARCA.visible = false;
  for (const G of [...PEDRAS12, ...BLOCOS12, ...EMPE, ...MEMO]) G.visible = false;
  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA]) A.m.visible = false; MIGALHAS.forEach(m => m.visible = false);
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; _sai = null; for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  NUVENS.forEach(n => n.visible = true); CENARIO.forEach(c => c.g.visible = true); CANGA.visible = false; _juntas = {}; _chegadas = []; _perdao = null; _fora = true; _inteiros = []; _lava = null; _jatoMaos = null;
  CILS.forEach(C => C.set(0)); CILS.forEach(C => { if (C.poca) C.poca.visible = false; });
  _pega = null; _faces = []; _dirKey = null; _falam = []; _naoOk = null; _serio = false;
  _insert = false; _ombro = null; _segura = []; _canga = null; _cangaChave = false; _briga = null; _paoChave = false; CANGA_CEN.fixo = false; _colunaAberta = true;
  _aberto = false; _grupo = null; _conta = []; _devora = null; _olhar = null; _precisaMoldura = false; _origemDar = null;
  _aguas = []; _rioCorre = null; _consolo = null;
  PEDRAS_LEITO.forEach(G => G.visible = true);   // [r3] (o plano 20 esconde as pedras soltas atrás dos cartões; todo quadro começa com elas à vista: regra 198)
  _metafora = false; _rolos = []; _maoPeito = null; _brilhoPeito = null;
  _conta12 = null; _seco = false; _pe = null; _apontaLonge = null; _arcaMeio = 0.95;
  aguaTx.offset.set(t * 0.035, t * 0.012);
  rioAplica(rioEstado(t), t);
  ouro.emissiveIntensity = 0.16;   // [rev · regra 13] a arca "acende" no PRÓPRIO ouro (emissivo), nunca com um brilho na frente de alguém
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); };
  const P_ = (k, x, z, p = {}, y) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p }, L, y ?? hT(x));
  const fC = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');
  // close de k num ponto Q = [x, z]: yaw em graus (0 = câmera em +z olhando −z; + = câmera pela direita), distância horizontal, altura acima do alvo
  const close = (Q, a, b, yaw0, yaw1, d0, d1, dy = 0.05, fov = 36, ay = 1.28) => { const al = [Q[0], hT(Q[0]) + ay, Q[1]]; camMove(t, a, b, pos(al, yaw0, d0, dy), pos(al, yaw1, d1, dy), al, al, fov); };
  // câmera de cima: yaw, distância horizontal d e ângulo de descida (graus)
  const alto = (al, a, b, yaw0, yaw1, d0, d1, pit, fov = 40) => { const dy0 = d0 * Math.tan(pit * Math.PI / 180), dy1 = d1 * Math.tan(pit * Math.PI / 180); camMove(t, a, b, pos(al, yaw0, d0, dy0), pos(al, yaw1, d1, dy1), al, al, fov); };
  const comY = o => Object.fromEntries(Object.entries(o).map(([k, [x, z]]) => [k, [x, z, hT(x)]]));
  const gente = (LL, base = {}, p = {}, manter = false, posFn = null) => grupo(comY(LL), { luz: L, base, p, manter, posFn: posFn ? ((k, tt) => { const q = posFn(k, tt); return [q[0], q[1], hT(q[0])]; }) : null });
  // a ARCA nos ombros dos quatro sacerdotes: xc(tt) = centro da arca (a frente da marcha é +x), zc; quem ficaria fatiado sai do plano (a vara dele também não aparece:
  //   a AUDIT acusa VARA SEM CARREGADOR se o lugar dele estiver no quadro). Cada um apoia a vara com a mão de fora, junto do pescoço (regras 16/53/70)
  const arcaEm = (xcF, zc, o = {}) => { const m = o.meio || 0.95; _arcaMeio = m; const xc = xcF(t), yF = hT(xc + m), yR = hT(xc - m), pitch = Math.atan2(yF - yR, 2 * m);
    VARAS.forEach(v => v.scale.y = (2 * m + 0.1) / VARA_L);   // a vara termina 5 cm depois do centro de cada carregador (atrás do cartão)
    // [r2] o cartão fica OFS_VARA à frente da vara (a vara passa ATRÁS do pescoço em todo o ombro, também em 3/4); a vara desce OFS_VARA · tg(ângulo da câmera) para aparecer na linha dos ombros
    const OF = o.ofs ?? OFS_VARA, hz = Math.hypot(cam.position.x - xc, cam.position.z - zc), dropV = OF * (cam.position.y - ((yF + yR) / 2 + 1.06)) / Math.max(1, hz);
    ARCA.visible = true; ARCA.position.set(xc, (yF + yR) / 2 + 1.06 - dropV - (TESTE === 'varaBaixa' ? 0.3 : 0), zc); ARCA.rotation.set(0, 0, pitch); ARCA.updateMatrixWorld(true);
    const vis = visiveisPlano((k, tt) => { const c = CARREG.find(q => q[0] === k); return [xcF(tt) + Math.sign(c[1]) * m, zc + c[2]]; }, SACS, null, true);
    for (const [k, dx0, dz] of CARREG) { const dx = Math.sign(dx0) * m; if (!vis.has(k) || (TESTE === 'semCarregador' && k === 'p3' && _cena.startsWith('19'))) continue; const x = xc + dx, z = zc + dz, y = hT(x);
      // [093 · regra da trave] o cartão fica 0,1 m À FRENTE da vara (para a câmera): a vara passa ATRÁS do pescoço e aparece dos dois lados, na linha dos ombros
      const dc = V3(cam.position.x - x, 0, cam.position.z - z).normalize(), xk = x + OF * dc.x, zk = z + OF * dc.z;
      poe(k, xk, zk, y); _pose[k] = { lean: 0 };
      const c = [-0.17, 0.17].map(s => { const Q = ARCA.localToWorld(V3(dx + s, 0.03, dz)); const [u, v] = uvVis(k, Q); return { u, v, Q }; }).sort((a, b) => b.u - a.u)[0];
      const mao = {};   // [093] as varas DESCANSAM nos ombros (regra 53); as mãos ficam soltas (mão erguida junto da vara encostava na do vizinho: regra 121)
      P_(k, xk, zk, { pesDescalcos: true, ...ORA, ...(o.anda ? passo(t, 7.5, dx * 2 + dz * 5) : {}), ...mao, ...(o.base || {}), ...((o.p || {})[k] || {}) }, y); }
    return vis; };
  const OFS_VARA = 0.18;
  const J0 = [-12.5, -2.5];   // [r2] Josué na porta da tenda dele, que saiu da linha das cabeças do 06

  if (t < 2.74) {
    // ——— 01 · "tipo assim: josué acordou cedinho,": a MADRUGADA no acampamento; Josué na porta da tenda, de sono (boceja), e em "acordou" (1,44) abre os olhos e ergue o
    //      rosto para a luz que nasce do lado do rio ———
    _cena = '01 acordou'; _foco = ['josue']; _alt = 0.25; amb('manha', 'deserto', ease(t, 1.6, 4.4));
    close(J0, 0, 2.74, 24, 22, 7.4, 7.0, 0.35, 40, 1.15);   // [r4] 24°: a tenda do fundo (−14,6; −12,6) sai de trás da cabeça; com 20° a aresta dela encostava no contorno (regra 109)
    const kE = ease(t, 1.55, 2.05);
    P_('josue', ...J0, { e: t < 0.3 ? 'tired' : t < 1.15 ? 'boceja' : t < 1.5 ? 'tired' : 'serenoN', look: 0.35 * kE, cabeca: 4 * kE, ergue: 0.4 * kE });
  } else if (t < 4.50) {
    // ——— 02 · "juntou geral e foi acampar": Josué estende a mão (palma para cima) para o povo, que olha para ele, acena que sim e sorri ———
    _cena = '02 juntou'; _foco = ['josue']; _alt = 0.25; amb('manha', 'deserto', ease(t, 1.6, 4.4));
    const al = [-11.25, BH + 1.05, -2.3]; camMove(t, 2.74, 4.50, pos(al, 0, 8.6, 1.3), pos(al, 1, 8.4, 1.25), al, al, 40);   // [r3] 8,6 m: Josué com ≥ 25% já no 1º quadro
    const LC = { t3: [-11.15, -1.3], t4: [-10.35, -1.6] };   // [r4] t3 0,3 m para a direita: a mão estendida de Josué longe do braço dele (regra 109)   // (só dois do povo cabem aqui sem cabeça encostada: regra 195; o povo todo aparece no 03)
    _grupo = { nome: 'geral', ks: Object.keys(LC), n: 2, cabecas: true };
    P_('josue', ...J0, { look: 0.45, cabeca: 4, ...tuDe(TU_R, ease(t, 2.85, 3.3)) });
    gente(LC, {}, Object.fromEntries(Object.keys(LC).map((k, i) => [k, { e: t < 3.35 + i * 0.05 ? 'serenoN' : 'alegre', look: -0.45, cabeca: -3, aceno: 10 * Math.max(0, Math.sin((t - 3.3 - i * 0.06) * 8)) * pulso(t, 3.3, 0.9) }])));
  } else if (t < 5.96) {
    // ——— 03 · "na beira do jordão,": o plano aberto (situa): o acampamento na margem, o povo na beira e o JORDÃO CHEIO correndo ———
    _cena = '03 jordao'; amb('deserto');
    // [r2] da margem de LÁ, por cima do rio cheio: o povo na beira de cá e as TENDAS atrás dele (nenhuma tenda na frente de ninguém: regra 167)
    camMove(t, 4.50, 5.96, [7.5, 5.4, 9.0], [7.3, 5.3, 8.7], [-8.5, 0.8, -1.5], [-8.5, 0.8, -1.5], 44);
    _rioCorre = { tex: aguaRio }; _aguas = [RIO];
    const Q03 = TESTE === 'tendaQuina' ? { josue: [-5.2, -1.2], t4: [-5.4, 1.4] } : { josue: [-4.75, -1.2], t4: [-4.85, 1.4] };   // [r4] Josué e t4 0,45 m mais perto do rio: a quina da base da tenda (−12,8; −4,7) longe da cabeça (regra 109; tendaQuina = a posição reprovada)
    gente({ t3: [-5.3, -6.4], t5: [-5.4, -3.8], ...Q03, w1: [-5.3, 4.0], t6: [-5.4, 6.6] }, { look: -0.3 });
  } else if (t < 8.20) {
    // ——— 04 · "e por três dias ficou aquele clima de": a beira do rio; o SOL cruza o céu TRÊS vezes (nasce e se põe atrás dos morros de lá: os três dias); o povo espera ———
    _cena = '04 tres dias'; amb('deserto');
    camAt([-12.8, 3.6, 0.2], [2.0, 1.6, 0.0], 40);   // [r4] câmera 1,3 m mais alta: as tendas de lá ficam ACIMA da cabeça de t4 (a quina da base encostava nela: regra 109)
    const u = ((t - 5.96) / ((8.20 - 5.96) / 3)) % 1; SOL.visible = true; SOL.position.set(230, -12 + 64 * Math.sin(Math.PI * u), lerp(-44, 44, u)); SOL.lookAt(cam.position);
    const kl = 0.9 + 0.1 * Math.sin(Math.PI * u); hemi.intensity *= kl; key.intensity *= kl;
    _rioCorre = { tex: aguaRio }; _aguas = [RIO];
    CENARIO.forEach(c => { if (c.tipo === 'tenda' && c.g.children[0].position.x > 0) c.g.visible = false; });   // [r5] Gilgal ainda não existe: nenhuma tenda na outra margem (o acampamento fica deste lado, como no 03)
    gente({ t3: [-5.4, -1.1], t4: [-5.2, 1.0] }, {}, { t3: { e: t < 7.4 ? 'serenoN' : 'perplexo', look: 0.2 }, t4: { e: t < 7.45 ? 'serenoN' : 'perplexo', look: -0.2 } });
  } else if (t < 9.74) {
    // ——— 05 · "'é agora?'.": um do povo de perto, na beira (o rio atrás): sobrancelhas erguidas e as mãos se abrem baixas, palmas para cima ———
    _cena = '05 agora'; _foco = ['t1']; _alt = 0.40; amb('desertoP');
    close([-5.0, 0.2], 8.20, 9.74, -70, -66, 5.0, 4.8, 0.05, 36);
    _rioCorre = { tex: aguaRio }; _aguas = [RIO];
    P_('t1', -5.0, 0.2, { e: 'perplexo', cabeca: 5 * ease(t, 8.35, 8.75), ...abre(ease(t, 8.5, 8.95)) });
  } else if (t < 12.74) {
    // ——— 06 · "aí os oficiais passaram no meio do acampamento falando:": câmera FIXA; os dois oficiais atravessam o acampamento da esquerda para a direita, falando
    //      (as tendas e o povo atrás); no fim o da frente abre a mão, palma para cima, para o povo ———
    _cena = '06 oficiais'; _foco = ['of1', 'of2']; _alt = 0.25; _dirKey = 'travessia'; amb('deserto');
    camAt([-9.25, BH + 3.3, 15.5], [-9.25, BH + 1.05, 6.6], 38);   // [r2] câmera mais alta: as tendas do fundo ficam bem ACIMA das cabeças (nada de ponta de tenda como capuz)
    const u = clamp((t - 9.9) / 2.3), anda = t > 9.9 && t < 12.2;
    gente({ w1: [-5.0, -8.0] }, { look: 0.2 });   // [r3] o povo mais ao fundo (os pés acima das cabeças dos oficiais) e ENTRE os bicos das tendas, nunca na frente de um (regra 109)   // [rev] o povo entre as tendas, atrás dos oficiais
    P_('of1', lerp(-9.4, -8.1, u), 6.6, { e: fC(10.0, 11.0) === 'falaCalmo' || fC(11.85, 12.7) === 'falaCalmo' ? 'falaCalmo' : 'calmo', look: 0.3, ...(anda ? passo(t, 7) : {}), ...tuDe(TU_R2, ease(t, 12.2, 12.6)) });
    P_('of2', lerp(-10.4, -9.1, u), 6.6, { e: fC(11.0, 11.8), look: 0.3, ...(anda ? passo(t, 7, 1.3) : {}) });
    _falam.push('of1', 'of2');
    const P = cards.of1.m.position; _partida = { of1: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 13.70) {
    // ——— 07 · "quando vocês virem a": o oficial de perto, a mão aberta (palma para cima) para o povo, falando ———
    _cena = '07 quando'; _foco = ['of1']; _alt = 0.40; amb('desertoP');
    close([-8.1, 6.6], 12.74, 13.70, 40, 38, 4.8, 4.6, 0.05, 36);   // [r3] 40°: nenhum bico de tenda atrás da cabeça (regra 109)
    P_('of1', -8.1, 6.6, { e: fC(12.76, 13.65), look: 0.3, ...(TESTE === 'maoSalta' ? SOLTO_O : TU_R2) });
    _falam.push('of1');
  } else if (t < 15.42) {
    // ——— 08 · "arca sendo carregada,": os quatro sacerdotes levam a ARCA DE OURO com as varas NOS OMBROS, andando (câmera fixa, de cima, em 3/4) ———
    _cena = '08 arca'; _foco = ['p3']; _alt = 0.25; _dirKey = 'travessia'; amb('deserto');
    { const al = [-7.0 - 0.15 * 0.695, BH + 1.0, -0.6 - 0.15 * 0.719], d = 6.4, dy = d * Math.tan(27 * Math.PI / 180); camAt(pos(al, -44.5, d, dy), al, 46); }
    const xc = tt => lerp(-6.9, -6.35, clamp((tt - 13.9) / 1.0));
    arcaEm(xc, -1.0, { anda: t > 13.9 && t < 14.9 });
    _obj = ['arca', [ARCA]]; _objMin = 0.10; _inteiros = [['arca', [ARCA]]];
  } else if (t < 17.08) {
    // ——— 09 · "vocês seguem, mas de longe,": câmera fixa; o povo anda atrás (na frente da câmera, da esquerda para a direita) e a arca vai LONGE, lá na frente ———
    _cena = '09 de longe'; _dirKey = 'travessia'; amb('deserto');
    // [r6] o povo GRANDE de um lado (≥ 25%: só ele é o sujeito de "seguem"), a arca LONGE e pequena do outro (à direita, no sentido da travessia), chão vazio entre os dois;
    //      ângulo diferente do 08; os carregadores mais espaçados (meio) para os turbantes não encostarem com a arca pequena
    const K9 = [-35, 26, 7.4, 3.5, 15, 36, 2.6, -0.85, 0.55, 1.6, 2.0, 0.9],   /* direção (°), câmera→arca, câmera→povo, altura, inclinação, fov, arca de lado, povo de lado, passo de lado e de fundo da escada, meio da arca, quanto a câmera acompanha (m) */
      F9 = [Math.cos(K9[0] * Math.PI / 180), Math.sin(K9[0] * Math.PI / 180)], R9 = [-F9[1], F9[0]], A9 = [-6.5, -4.6], C9 = [A9[0] - K9[1] * F9[0] - K9[6] * R9[0], A9[1] - K9[1] * F9[1] - K9[6] * R9[1]], c9 = [C9[0] + K9[2] * F9[0] + K9[7] * R9[0], C9[1] + K9[2] * F9[1] + K9[7] * R9[1]];
    const P9 = o => [C9[0] + o, BH + K9[3], C9[1]], L9 = o => [C9[0] + o + 10 * F9[0], BH + K9[3] - 10 * Math.tan(K9[4] * Math.PI / 180), C9[1] + 10 * F9[1]];
    camMove(t, 15.42, 17.08, P9(0), P9(K9[11]), L9(0), L9(K9[11]), K9[5]);   // a câmera acompanha o povo em parte (ele anda da esquerda para a direita no quadro)
    const anda = t > 15.5 && t < 17.0;
    arcaEm(tt => lerp(-7.0, -5.95, clamp((tt - 15.5) / 1.5)), -4.6, { anda, meio: K9[10] });
    const Q9 = (l, d) => [c9[0] + l * K9[8] * R9[0] + d * K9[9] * F9[0], c9[1] + l * K9[8] * R9[1] + d * K9[9] * F9[1]], LV = { t1: Q9(0, 0), t2: Q9(1, 1) };   // [r6] dois do povo, um atrás do outro em diagonal (um terceiro com ≥ 25% não cabe do lado esquerdo sem encostar ou sem cortar na borda): nenhuma mão na cabeça do da frente (regra 195)
    _foco = Object.keys(LV); _alt = 0.25;   // [r6] o sujeito de "seguem" é o povo: só ele com ≥ 25%; sem isenção (regras 7/51/64)
    _grupo = { nome: 'vocês', ks: Object.keys(LV), n: 2, cabecas: true };
    gente(LV, { look: 0.3, ...(anda ? passo(t, 7) : {}) }, Object.fromEntries(Object.keys(LV).map((k, i) => [k, anda ? passo(t, 7, i * 1.1) : {}])), true, (k, tt) => [LV[k][0] + 1.05 * clamp((tt - 15.5) / 1.5), LV[k][1]]);
  } else if (t < 19.84) {
    // ——— 10 · "porque ninguém nunca passou por esse caminho antes.": o oficial na beira APONTA para o outro lado do rio cheio (braço na diagonal, longe da cabeça) ———
    _cena = '10 caminho'; _foco = ['of1']; _alt = 0.25; amb('deserto');
    close([-4.9, 3.0], 17.08, 19.84, -35, -32, 7.2, 7.0, 0.5, 38, 1.1);
    _rioCorre = { tex: aguaRio }; _aguas = [RIO];
    const kp = ease(t, 17.45, 17.95), ALV = V3(8.0, 1.2, -1.0); poe('of1', -4.9, 3.0, BH); _pose.of1 = { lean: 0 };
    const [ua, va] = uvVis('of1', ALV), dl = Math.hypot(ua - 386, va - 455), APL = { ...SOLTO_O, ...ikBaixo(1, 386 + 228 * (ua - 386) / dl, 455 + 228 * (va - 455) / dl), dedo: true };   // [rev] o braço quase RETO na linha ombro → outra margem
    P_('of1', -4.9, 3.0, { e: fC(17.1, 19.7), look: 0.4, cabeca: 4 * kp, ...(TESTE === 'apontaTorto' && t > 18.2 ? { ...SOLTO_O, ...ikBaixo(1, 420, 700), dedo: true } : { ...angMix(SOLTO_O, APL, kp), ...(kp > 0.5 ? { dedo: true } : {}) }) });
    _apontaLonge = { k: 'of1', sd: 1, alvo: ALV, desde: 18.0 }; _falam.push('of1');
  } else if (t < 21.50) {
    // ——— 11 · "e o mais doido?": Josué de perto, na beira: as sobrancelhas sobem (sem entender) e em "doido" (20,56) ele sorri ———
    _cena = '11 doido'; _foco = ['josue']; _alt = 0.40; amb('desertoP');
    close([-6.0, -1.0], 19.84, 21.50, -62, -60, 4.8, 4.6, 0.05, 36);
    _rioCorre = { tex: aguaRio }; _aguas = [RIO];
    P_('josue', -6.0, -1.0, { e: t < 20.6 ? 'perplexo' : 'alegre', look: 0.1, cabeca: 3, ergue: 0.2 * ease(t, 20.0, 20.4) });
  } else if (t < 24.10) {
    // ——— 12 · "o jordão tava transbordando,": a câmera baixa na beira: a água CHEIA até a boca da barranca, correndo forte, com espuma ———
    _cena = '12 transborda'; amb('deserto');
    camMove(t, 21.50, 24.10, [-4.75, 1.0, 9.0], [-4.7, 0.95, 8.4], [1.5, 0.2, -8.0], [1.5, 0.2, -8.0], 50);
    _rioCorre = { tex: aguaRio }; _aguas = [RIO];
  } else if (t < 25.40) {
    // ——— 13 · "época de colheita,": o TRIGAL maduro na barranca, um homem com um FEIXE de trigo na mão, o rio cheio atrás ———
    _cena = '13 colheita'; _foco = ['t2']; _alt = 0.25; amb('deserto');
    close([-6.7, 21.0], 24.10, 25.40, -80, -78, 6.4, 6.2, 0.4, 40, 1.05);
    _rioCorre = { tex: aguaRio }; _aguas = [RIO];
    P_('t2', -6.7, 21.0, { e: 'alegre', look: 0.2, ...SOLTO_O, ...ikBaixo(1, 350, 540), feixe: 'd' });
  } else if (t < 27.90) {
    // ——— 14 · "aquela água com cara de 'tenta a sorte',": a correnteza de perto, forte, com espuma e respingos na beira ———
    _cena = '14 tenta a sorte'; amb('deserto');
    camMove(t, 25.40, 27.90, [-4.6, 0.8, -1.0], [-4.55, 0.75, -1.6], [-1.2, 0.25, -9.5], [-1.2, 0.25, -9.5], 46);
    _rioCorre = { tex: aguaRio }; _aguas = [RIO];
    // [r4] sem os respingos de fumo: perto da câmera viravam uma mancha branca cortada pela borda; a correnteza (a textura que corre) já mostra a força da água
  } else if (t < 31.30) {
    // ——— 15 · "só que os sacerdotes encostaram o pé na beira com a arca e,": a arca chega à beira; em "encostaram o pé" (29,64) o pé dos dois da frente ENCOSTA na água
    //      (os pés molhados e os anéis na água) e a arca começa a brilhar (a presença: Deus só como luz) ———
    _cena = '15 pe na agua'; _foco = ['p1']; _alt = 0.25; _dirKey = 'travessia'; amb('deserto');
    { const al = [-5.535, BH + 1.0, -12.0], d = 6.75, dy = d * Math.tan(25 * Math.PI / 180); camAt(TESTE === 'arcaCortada' ? pos([al[0] - 1.6, al[1], al[2]], 46, d, dy) : pos(al, 46, d, dy), TESTE === 'arcaCortada' ? [al[0] - 1.6, al[1], al[2]] : al, 48); }
    _rioCorre = { tex: aguaRio }; _aguas = [RIO];
    const xF = TESTE === 'peLonge' ? -5.9 : -5.31, xc = tt => lerp(xF - 0.45, xF, clamp((tt - 28.8) / 0.55)), molha = ease(t, 29.6, 29.9);
    arcaEm(xc, AZ, { ofs: 0.1, anda: t > 28.8 && t < 29.35, p: { p1: { pesMolhados: molha, look: 0.3 }, p2: { pesMolhados: molha, look: 0.3 } } });
    for (const z of [AZ + VARA_Z, AZ - VARA_Z]) { anel(-4.2, z, t, 29.62); anel(-4.2, z, t, 30.1); }
    ouro.emissiveIntensity = 0.16 + 0.5 * ease(t, 29.75, 30.4);   // a arca BRILHA no próprio ouro (a presença: Deus só como luz), sem brilho na frente de ninguém
    _pe = { ks: ['p1', 'p2'], desde: 29.64 };
    _obj = ['arca', [ARCA]]; _objMin = 0.10; _inteiros = [['arca', [ARCA]]];
  } else if (t < 34.90) {
    // ——— 16 · "juro, a água de cima parou e empilhou longe,": atrás dos sacerdotes, olhando rio ACIMA: faíscas douradas saem da arca e correm sobre a água até lá longe;
    //      em "parou" (32,96) a correnteza PARA; em "empilhou" (33,68) a água de cima sobe num MURO parado, com a crista de espuma (regras 29/50) ———
    _cena = '16 parou'; amb('deserto');
    camMove(t, 31.30, 34.90, [-12.4, 8.2, -4.4], [-12.3, 8.1, -4.7], [-2.4, 1.0, -17.5], [-2.4, 1.0, -17.5], 48);
    if (t < T_PARA) _rioCorre = { tex: aguaRio }; _aguas = [RIO, MURO_C];
    arcaEm(() => -5.31, AZ, { p: { p1: { pesMolhados: 1 }, p2: { pesMolhados: 1 } } });
    ouro.emissiveIntensity = 0.66;
    const kf = ease(t, 31.55, 32.85); fio('q', CURVA_ACAO, t, kf, 1 - ease(t, 33.4, 33.9), 14, 0.6, 0.18, 'ação de Deus');
    const e = _rio; _transf = { nome: 'muro de água', objs: [MURO_C], P0: V3(0, HW, ZW), P: V3(0, MURO_C.scale.y, ZW), naPalavra: t >= 34.0, fim: t >= 34.85 };
  } else if (t < 37.56) {
    // ——— 17 · "e o resto simplesmente abriu caminho.": de cima, rio ABAIXO: a água de baixo vai embora (a frente recua para longe) e aparece o LEITO SECO com as pedras ———
    _cena = '17 abriu'; amb('deserto');
    camMove(t, 34.90, 37.56, [9.5, 4.4, -16.5], [9.4, 4.3, -16.2], [3.0, 0.0, 8.0], [3.0, 0.0, 8.0], 46);
    _aguas = [RIO, MURO_C];
    // (os sacerdotes ficam na beira de cá, fora deste quadro: a câmera está na margem de lá, rio abaixo)
    const e = _rio, z0 = clamp(lerp(ZW, 141, ease(34.95 + 0.6, ...T_SECA)), -14, 40), z1 = clamp(e.zA, -14, 40);
    _transf = { nome: 'água que vai embora', objs: [RIO, FRENTE], P0: V3(0, 0.2, z0), P: V3(0, 0.2, z1), naPalavra: false, fim: t >= 37.0 };
    if (t >= 37.0) _seco = true;
  } else if (t < 39.76) {
    // ——— 18 · "o povo atravessou em terra seca,": câmera FIXA, de cima: o povo atravessa o LEITO SECO (pedras à vista) em duas fileiras, da esquerda para a direita ———
    _cena = '18 atravessou'; _dirKey = 'travessia'; amb('desertoP');   /* [r4] o leito domina o quadro: a luz dos closes, sem salto de BRILHO no corte 17 → 18 */ _seco = true;
    camAt([0.3, 4.5, 8.2], [0.3, 0.7, 0.2], 34);   // [r3 · regras 7/51] mais fechado: o povo atravessando com ≥ 25% da altura (3 pessoas juntas, em duas fileiras)
    const u = clamp((t - 37.7) / 2.0), anda = t > 37.7 && t < 39.7, x0 = -0.1;
    const LV = { t5: [x0 - 0.2, 2.0], t7: TESTE === 'cabecas' ? [x0 - 0.2, 0.9] : [x0 - 0.7, -1.5], t8: [x0 + 0.3, -1.5] };
    _grupo = { nome: 'o povo', ks: Object.keys(LV), n: 3, cabecas: true };
    gente(LV, { e: 'alegre', look: 0.3 }, Object.fromEntries(Object.keys(LV).map((k, i) => [k, anda ? passo(t, 7, i * 1.3) : {}])), true, (k, tt) => [LV[k][0] + 1.25 * clamp((tt - 37.7) / 2.0), LV[k][1]]);
    const P = cards.t5.m.position; if (cards.t5.m.visible) _partida = { t5: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 43.74) {
    // ——— 19 · "e os sacerdotes ficaram parados, firmes, no meio do leito do rio,": de cima, em 3/4: os quatro com a arca, firmes, no MEIO do leito seco; o muro de água atrás ———
    _cena = '19 firmes'; _foco = ['p1', 'p2']; _alt = 0.25; amb('deserto'); _seco = true;
    { const al = [0.0, 1.0, AZ], d = 7.4; camAt(pos(al, 46, d, d * Math.tan(25 * Math.PI / 180)), al, 40); }
    _aguas = [MURO_C];
    arcaEm(() => AX, AZ, {});
    _obj = ['arca', [ARCA]]; _objMin = 0.10; _inteiros = [['arca', [ARCA]]];
  } else if (t < 46.62) {
    // ——— 20 · "como se aquilo fosse a coisa mais normal do mundo.": os dois da frente de perto (as varas saem dos ombros para trás): calmos; em "normal" (45,2) o da frente
    //      sorri e acena com a cabeça ———
    _cena = '20 normal'; _foco = ['p3']; _alt = 0.30; amb('desertoP');
    { const al = [0.95, 1.2, AZ], d = 5.0; if (TESTE === 'jumpCut') { _foco = ['p1']; camAt(pos([0, 1.0, AZ], 46, 7.4, 7.4 * Math.tan(25 * Math.PI / 180)), [0, 1.0, AZ], 40); } else { const A20 = [-0.075, 1.15, AZ - 0.13], Y20 = -60, D20 = 6.4, F20 = 42.5;   /* [r3] o ESPELHO exato do enquadramento aprovado (60°), do outro lado: o p3 faz o papel do p1 */ camAt(pos(A20, Y20, D20, D20 * Math.tan(25 * Math.PI / 180)), A20, F20); } }
    // [r4] o close de DOIS carregadores com ≥ 40% não cabe com os quatro e a arca: de frente a vara passa pelo meio do corpo (VARA fora do ombro); em 3/4 ou de lado
    //      o 3º carregador fica entre os dois (cabeças encostadas, rosto coberto) ou com o lugar no quadro e cortado (VARA SEM CARREGADOR). Fica o 3/4 aprovado do r3.   // [r2] 3/4 do lado OPOSTO ao 19 (sem jump cut)   // [rev] em 3/4 (60°)
    _aguas = [MURO_C];
    arcaEm(() => AX, AZ, { p: { p3: { e: t < 45.2 ? 'serenoN' : 'alegre', aceno: 10 * Math.max(0, Math.sin((t - 45.25) * 7)) * pulso(t, 45.25, 0.9) }, p1: { e: t < 45.6 ? 'serenoN' : 'alegre' } } });   // [r3] do lado oposto, o mais perto da câmera é o p3: é ele quem sorri e acena
    // [r3] nenhuma pedra solta ATRÁS de um carregador (ombro, cabeça, vara): a que cai no retângulo do cartão, com folga de 90 px, sai deste plano
    PEDRAS_LEITO.forEach(G => { for (const k of SACS) { if (!cards[k].m.visible || cam.position.distanceTo(G.position) < cam.position.distanceTo(cards[k].m.position)) continue; const [u, v] = noDesenho(k, G.position); if (u > -90 && u < 690 && v > -90 && v < 1000) { G.visible = false; break; } } });
  } else if (t < 47.74) {
    // ——— 21 · "depois josué ainda": Josué de perto, na margem de lá; estende a mão (palma para cima) para o povo: ele manda ———
    _cena = '21 josue manda'; _foco = ['josue']; _alt = 0.40; amb('desertoP');
    close([6.6, 1.8], 46.62, 47.74, 25, 23, 4.8, 4.6, 0.05, 36);
    P_('josue', 6.6, 1.8, { e: fC(46.65, 47.7), look: 0.4, cabeca: 3, ...tuDe(TU_R, ease(t, 47.05, 47.5)) });
    _falam.push('josue');
  } else if (t < 50.74) {
    // ——— 22 · "mandou escolher doze pessoas, uma de cada tribo,": de cima: DOZE homens, cada um de uma cor (uma tribo), dão um passo à FRENTE, um depois do outro, e
    //      ficam em duas fileiras (contáveis: regra 134) ———
    _cena = '22 doze'; amb('deserto'); _seco = true;
    alto([0.15, 0.9, 3.3], 47.74, 50.74, 0, 0, 12.5, 12.2, 40);
    const DOZE = ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't9', 't10', 't11', 't12'];
    for (const [i, k] of DOZE.entries()) { const fr = i < 6, x = fr ? -2.0 + 0.85 * i : -1.575 + 0.85 * (i - 6), z0 = fr ? 3.6 : 1.0, ti = 47.85 + 0.035 * i, u = clamp((t - ti) / 0.45), anda = t > ti && t < ti + 0.45;
      if (TESTE === 'conta12' && i === 7 && t > 48.5) continue;
      P_(k, x, z0 + 1.0 * u, { e: t < 49.7 + i * 0.02 ? 'serenoN' : 'alegre', look: 0, ...(anda ? passo(t, 9, i) : {}) }); }
    _conta12 = { nome: 'doze pessoas', ks: DOZE, desde: 48.48 };
  } else if (t < 52.40) {
    // ——— 23 · "pra pegar doze pedras": no leito seco, os doze ajoelhados (câmera alta, solas à vista: regras 1/53) com as mãos numa pedra grande; em "pegar" (50,88)
    //      eles se levantam e a pedra sobe com as mãos até o peito; as DOZE pedras contáveis (regra 134) ———
    _cena = '23 pegar'; amb('deserto'); _seco = true;
    alto([0.75, 0.5, 8.1], 50.74, 52.40, 25, 25, 13.8, 13.6, 40);
    const DOZE = ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't9', 't10', 't11', 't12'], ku = ease(t, 50.95, 51.45);
    for (const [i, k] of DOZE.entries()) { const fr = i < 6, x = fr ? -1.6 + 0.85 * i : -1.175 + 0.85 * (i - 6), z = fr ? 9.4 : 6.8;
      poe(k, x, z, 0); _pose[k] = { lean: 0, aj: 1 - ku };
      const G0 = V3(x, 0.22, z + 0.2), C1 = peitoDe(k, 610, 0.22), C = G0.clone().lerp(C1, ku);
      if (TESTE === 'contaPedras' && i === 3) C.copy(PEDRAS12[2].position);
      const pd = pedraNasMaos(k, PEDRAS12[i], C, true, 0.19); segura('pedra', k, -1, pd.pegas[0], '#e6dfcf'); segura('pedra', k, 1, pd.pegas[1], '#e6dfcf');
      P_(k, x, z, { e: 'serenoN', ajoelhado: 1 - ku, solas: true, look: 0, ...pd.arms }, 0); }
    if (t >= 51.28) _conta = [{ nome: '12 pedras', objs: PEDRAS12, n: 12 }];
  } else if (t < 54.80) {
    // ——— 24 · "do meio do jordão e carregar pro acampamento,": câmera fixa; dois deles sobem a barranca de lá com a pedra no peito (cotovelos colados), rumo às tendas ———
    _cena = '24 carregar'; _foco = ['t1']; _alt = 0.25; _dirKey = 'travessia'; amb('deserto');
    camAt([2.85, 1.75, 17.4], [2.85, 1.05, 8.0], 38);
    const u = clamp((t - 52.5) / 2.1), anda = t > 52.5 && t < 54.6;
    for (const [k, x0, i] of [['t1', 2.8, 0], ['t2', 1.65, 1]]) { const x = x0 + 1.3 * u; poe(k, x, 8.0, hT(x)); _pose[k] = { lean: 0 }; const pd = pedraNasMaos(k, PEDRAS12[i], peitoDe(k, 522, 0.2)); segura('pedra', k, -1, pd.pegas[0], '#e6dfcf'); segura('pedra', k, 1, pd.pegas[1], '#e6dfcf');
      P_(k, x, 8.0, { e: 'serenoN', look: 0.35, ...(anda ? passo(t, 7, i * 1.7) : {}), ...pd.arms }); }
    const P = cards.t1.m.position; _partida = { t1: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 57.44) {
    // ——— 25 · "tipo lembrança física do impossível,": um deles de perto, com a pedra do fundo do rio no peito (ainda brilhando de molhada): olha para ela e sorri ———
    _cena = '25 lembranca'; _foco = ['t1']; _alt = 0.40; amb('desertoP');
    close([5.8, 8.6], 54.80, 57.44, 30, 28, 4.6, 4.4, 0.05, 36);   // [r3] 30°: nenhum bico de tenda nem tronco atrás da cabeça (regra 109)
    poe('t1', 5.8, 8.6, BH); _pose.t1 = { lean: 0 }; const C = peitoDe('t1', 530, 0.2), pd = pedraNasMaos('t1', PEDRAS12[0], C); segura('pedra', 't1', -1, pd.pegas[0], '#e6dfcf'); segura('pedra', 't1', 1, pd.pegas[1], '#e6dfcf');
    P_('t1', 5.8, 8.6, { e: t < 56.45 ? 'serenoN' : 'alegre', queixo: 0.3 * ease(t, 54.95, 55.35) * (1 - ease(t, 56.2, 56.6)), ergue: 0.2 * ease(t, 56.4, 56.8), ...pd.arms });
    for (let i = 0; i < 4; i++) { const P = frente(C.clone().add(camR().multiplyScalar(-0.12 + 0.08 * i)).add(V3(0, 0.08 * Math.sin(i * 2.1), 0)), 0.2); glowT('b', P.x, P.y, P.z, 0.07 + 0.04 * Math.sin(t * 6 + i), 0.85); }
  } else if (t < 58.66) {
    // ——— 26a · "e ainda levantou": no meio do leito, Josué põe EM PÉ a última de outras doze pedras (a mão no alto dela: regra 16); a arca e os sacerdotes atrás ———
    _cena = '26a levantou'; _foco = ['josue']; _alt = 0.25; amb('deserto'); _seco = true;
    { const al = [EMPE_POS[6][0] - 0.25 * 0.707, 1.0, EMPE_POS[6][1] - 0.25 * 0.707]; alto(al, 57.44, 58.66, -45, -44, 7.0, 6.8, 24); }   // [rev] ao LONGO da fileira: as pedras entram inteiras no quadro
    _aguas = [MURO_C];
    // (a arca fica à direita, fora deste quadro)
    const kT = ease(t, 57.8, 58.3); empe(t, 1 - kT);
    const Jx = EMPE_POS[6][0] + 0.55 * 0.7071, Jz = EMPE_POS[6][1] + 0.55 * 0.7071; poe('josue', Jx, Jz, 0); _pose.josue = { lean: 0 };
    const top = EMPE[6].localToWorld(V3(0, 0.78, 0)), [u, v] = uvVis('josue', top);
    P_('josue', Jx, Jz, { e: 'serenoN', look: -0.4, cabeca: -3, ...SOLTO_O, ...ikDentro(-1, u, v + 4) }, 0);
    segura('pedra em pé', 'josue', -1, top, '#a8a49a');
  } else if (t < 60.58) {
    // ——— 26b · "outras doze pedras lá no meio.": de cima: as DOZE pedras em pé, em duas fileiras, no meio do leito, na frente da arca (contáveis: regra 134) ———
    _cena = '26b doze em pe'; amb('deserto'); _seco = true;
    alto([-0.3, 0.4, -9.6], 58.66, 60.58, 45, 46, 11.0, 10.8, 44, 52);   // [r4] 44° (era 56°): de cima Josué parecia DEITADO; mais baixa, ele fica de pé e as doze ainda contáveis
    _aguas = [MURO_C];
    arcaEm(() => AX, AZ, {});
    empe(t, 0);
    P_('josue', EMPE_POS[6][0] + 0.55 * 0.7071, EMPE_POS[6][1] + 0.55 * 0.7071, { look: 0.3 }, 0);
    if (t >= 58.76) _conta = [{ nome: '12 pedras em pé', objs: EMPE, n: 12 }];
  } else if (t < 62.74) {
    // ——— 27 · "quando a última pessoa pisou do outro lado": câmera fixa, de cima; o último sobe a barranca e PISA na margem de lá (62,08) ———
    _cena = '27 pisou'; _foco = ['t12']; _alt = 0.25; _dirKey = 'travessia'; amb('deserto'); _seco = true;
    camAt([3.85, 4.6, 7.0], [3.85, 0.4, 1.2], 44);
    const u = clamp((t - 60.65) / 1.55), x = lerp(2.95, 4.75, u), anda = t > 60.65 && t < 62.2;
    P_('t12', x, 1.0, { e: t < 62.1 ? 'serenoN' : 'alegre', look: 0.35, ...(anda ? passo(t, 8) : {}) });
    const P = cards.t12.m.position; _partida = { t12: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 64.40) {
    // ——— 28 · "e os sacerdotes saíram,": câmera fixa, de cima, em 3/4: os quatro sobem a barranca de lá com a arca ———
    _cena = '28 sairam'; _foco = SACS.slice(); _alt = 0.25; amb('deserto');
    // [r3 · regras 7/51] "os sacerdotes SAÍRAM": a câmera FIXA no alto da barranca, de frente para a saída (90°, de cima a 30°: as cabeças de trás ficam ACIMA das da frente): os quatro sobem a rampa do leito VINDO para a câmera e
    //   terminam todos no alto (os de trás em x 5,3 > RB 4,3), com ≥ 25% da altura do quadro do 1º ao último quadro. A travessia LATERAL de 1/3 da largura não cabe junto
    //   com 25% (os quatro com a arca ocupam 3,2 m de lado: no vertical isso dá no máximo ~17% de altura); o verbo aqui é SAIR do leito, e a AUDIT confere a saída (_sai)
    { const gp = TESTE === 'grupoPequeno', al = gp ? [5.6, 0.9 + BH, AZ - 0.1] : [6.4, 0.9 + BH, AZ + 0.05], d = gp ? 11.0 : 8.0; camAt(pos(al, gp ? 49 : 90, d, d * Math.tan((gp ? 25 : 30) * Math.PI / 180)), al, gp ? 46 : 30); }   /* (grupoPequeno: a câmera reprovada na revisão 3) */
    _aguas = [MURO_C];
    const xF = TESTE === 'saida28' ? 5.4 : 6.6;
    arcaEm(tt => lerp(5.2, xF, clamp((tt - 62.8) / 1.5)), AZ, { anda: t > 62.8 && t < 64.3, meio: 1.3 });   /* começam com os de trás na rampa (x 3,9) e terminam com os QUATRO no alto */
    _grupo = { nome: 'os sacerdotes', ks: SACS, n: 4, cabecas: true };
    _sai = { ks: SACS, desde: 64.3 };
    _obj = ['arca', [ARCA]]; _objMin = 0.10; _inteiros = [['arca', [ARCA]]];
  } else if (t < 66.10) {
    // ——— 29 · "a água voltou com tudo,": da margem de lá, de cima: o MURO cai e a água volta correndo rio abaixo (a frente vem de lá de cima até aqui) ———
    _cena = '29 voltou'; amb('deserto');
    camMove(t, 64.40, 66.10, [8.6, 4.8, 7.2], [8.5, 4.7, 7.0], [-0.5, 0.3, -10.0], [-0.5, 0.3, -10.0], 46);
    _aguas = [RIO, MURO_C];
    empe(t, 0);   // (os sacerdotes já saíram para o lado, fora deste quadro)
    const e = _rio, z0 = -16, z1 = clamp(e.zB, -16, 6); _transf = { nome: 'a água que volta', objs: [RIO, FRENTE, MURO_C], P0: V3(0, 0.2, z0), P: V3(0, 0.2, z1), naPalavra: false, fim: t >= 65.9 };
  } else if (t < 68.26) {
    // ——— 30 · "como se nada tivesse acontecido.": o rio cheio correndo de novo, calmo; só o alto das doze pedras em pé aparece no meio da água; o povo olha da margem ———
    _cena = '30 nada'; amb('deserto');
    camMove(t, 66.10, 68.26, [9.2, 3.0, 2.4], [9.1, 2.9, 2.1], [0.4, 0.3, -9.4], [0.4, 0.3, -9.4], 48);   // [rev] as 12 pedras inteiras no quadro
    _rioCorre = { tex: aguaRio }; _aguas = [RIO];
    empe(t, 0);
    PEDRAS_LEITO.forEach(G => G.visible = false);   // [r5] o rio cheio de novo: as pedras soltas do leito ficam embaixo d'água (as pontas escuras na beira pareciam lascas)
  } else if (t < 70.40) {
    // ——— 31 · "e eles montaram as pedras em gilgal": em Gilgal, o MEMORIAL de pedras: o pai põe a ÚLTIMA pedra no alto (a pedra anda pelas mãos: regras 16/169) ———
    _cena = '31 montaram'; _foco = ['t1', 't2']; _alt = 0.25; amb('deserto');
    camMove(t, 68.26, 70.40, [10.6, 2.2, 15.0], [10.6, 2.2, 15.0], [10.6, 1.1, 7.0], [10.6, 1.1, 7.0], 42);
    memorial(11);
    // [rev] "eles montaram": DOIS levam juntos a última pedra (cada um com a mão de dentro numa lateral dela) e a põem no alto do monte
    const kp = ease(t, 68.6, 69.3), C = V3(GM[0], BH + 0.92, GM[1] - 0.3).lerp(V3(...MEMO_POS[11]), kp), Rr = camR();
    MEMO[11].visible = true; MEMO[11].position.copy(C); MEMO[11].rotation.set(0, 0, 0); MEMO[11].updateMatrixWorld(true);
    const Ae = C.clone().addScaledVector(Rr, -0.2), Ad = C.clone().addScaledVector(Rr, 0.2);
    poe('t1', GM[0] - 0.45, GM[1] - 0.6, BH); _pose.t1 = { lean: 0 }; poe('t2', GM[0] + 0.45, GM[1] - 0.6, BH); _pose.t2 = { lean: 0 };
    P_('t1', GM[0] - 0.45, GM[1] - 0.6, { e: t < 69.4 ? 'serenoN' : 'alegre', look: 0.25, ...SOLTO_O, ...(([u, v]) => ikDentro(1, u, v))(uvVis('t1', Ae)) });
    P_('t2', GM[0] + 0.45, GM[1] - 0.6, { e: t < 69.4 ? 'serenoN' : 'alegre', look: -0.25, ...SOLTO_O, ...(([u, v]) => ikDentro(-1, u, v))(uvVis('t2', Ad)) });
    segura('pedra', 't1', 1, Ae, '#e6dfcf'); segura('pedra', 't2', -1, Ad, '#e6dfcf');
  } else if (t < 72.70) {
    // ——— 32 · "pra quando alguém perguntasse 'o que é isso?',": um menino junto do memorial APONTA para as pedras e pergunta (as mãos em concha, a sobrancelha erguida) ———
    _cena = '32 pergunta'; _foco = ['cr']; _alt = 0.25; amb('desertoP');
    // [rev] mais aberto e de lado (−70°): o MEMORIAL inteiro no quadro (≥ 5% da borda); o menino na ponta dele aponta na DIAGONAL PARA BAIXO, para as pedras
    { const al = [11.55, BH + 0.62, 7.15]; camMove(t, 70.40, 72.70, pos(al, -72, 6.5, 0.35), pos(al, -72, 6.5, 0.35), al, al, 38); }
    memorial(12); ESC.cr = 0.72;
    const ka = ease(t, 70.55, 70.95) * (1 - ease(t, 71.35, 71.65)), kc = ease(t, 71.65, 72.1), ALVO = V3(GM[0], BH + 0.45, GM[1]);
    poe('cr', 12.3, 7.9, BH); _pose.cr = { lean: 0 };
    const [ua, va] = uvVis('cr', ALVO), dl = Math.hypot(ua - 214, va - 455), APD = { ...SOLTO_O, ...ikBaixo(-1, 214 + 234 * (ua - 214) / dl, 455 + 234 * (va - 455) / dl), dedoE: true };   // o braço quase reto na linha ombro → pedras
    const H0 = bracoPos(SOLTO_O, -1).mao, H1 = bracoPos(APD, -1).mao, kk = sm(ka), PF = { ...SOLTO_O, ...ikBaixo(-1, lerp(H0[0], H1[0], kk), lerp(H0[1], H1[1], kk)) };   // [r2] a mão vai por FORA do corpo (reta do lado do braço), sem cruzar a barriga
    const pp = kc > 0 ? conchaDe(SOLTO_O, kc) : { ...PF, ...(ka > 0.5 ? { dedoE: true } : {}) };
    P_('cr', 12.3, 7.9, { e: fala(t, 71.6, 72.62, 'falaConfuso', 'confuso'), look: lerp(0, -0.5, ka), cabeca: -4 * ka, ...(TESTE === 'apontaTorto' && ka > 0.9 ? { ...SOLTO_O, ...ikBaixo(-1, 120, 420) } : pp) });
    if (ka > 0.9) _apontaLonge = { k: 'cr', sd: -1, alvo: ALVO, desde: 70.95 };
  } else if (t < 75.00) {
    // ——— 33 · "a resposta fosse: 'foi aqui que a gente": o pai, ao lado do menino, responde: a mão aberta (palma para cima) para o memorial; o menino olha para ele ———
    _cena = '33 resposta'; _foco = ['t1', 'cr']; _alt = 0.25; amb('desertoP');
    // [r4] o CONTRACAMPO do 32: pai e filho na ponta do memorial (como o menino no 32), a câmera do lado oposto (leste); as pedras atrás, ENTRE os dois, na mesma escala do 32
    const C33 = [60, 6.0, 1.2, 44, 1.0, 12.4, 8.2, 11.9, 8.9, 13.4, 8.0];   /* yaw, d, dy, fov, ay, x e z do alvo, x e z de t1, x e z de cr */   /* yaw, d, dy, fov, ay, x e z do alvo, x e z de t1, x e z de cr */ close([C33[5], C33[6]], 72.70, 75.00, C33[0], C33[0] - 2, C33[1], C33[1] - 0.2, C33[2], C33[3], C33[4]);
    memorial(12); ESC.cr = 0.72;
    P_('t1', C33[7], C33[8], { e: fC(72.85, 74.95), look: 0.3, cabeca: 2, ...tuDe(TU_R2, ease(t, 72.95, 73.4)) });
    P_('cr', C33[9], C33[10], { e: 'serenoN', look: -0.5, cabeca: -4, ergue: 0.3, ...conchaDe(SOLTO_O, 1 - ease(t, 73.2, 73.8)) });
    _falam.push('t1');
  } else if (t < 77.30) {
    // ——— 34 · "passou onde não tinha caminho'": a LEMBRANÇA (moldura dourada: regra 59): a gente atravessando o leito seco, o muro de água ao longe ———
    _cena = '34 lembranca'; amb('sonho'); _metafora = true; MOLDURA.visible = TESTE !== 'semMoldura'; _seco = true;
    rioAplica(SECO, t);
    camAt([0.3, 4.5, 8.2], [0.3, 0.7, 0.2], 34);   // [r3 · regras 7/51] o mesmo enquadramento da travessia (18): a gente passando com ≥ 25% da altura
    const LV = { t7: [-0.3, 2.0], t8: [-0.8, -1.5], w1: [0.2, -1.5] };
    _grupo = { nome: 'a gente', ks: Object.keys(LV), n: 3, cabecas: true };
    gente(LV, { e: 'alegre', look: 0.3 }, Object.fromEntries(Object.keys(LV).map((k, i) => [k, t > 75.1 && t < 77.2 ? passo(t, 7, i * 1.2) : {}])), true, (k, tt) => [LV[k][0] + 1.3 * clamp((tt - 75.05) / 2.2), LV[k][1]]);
    const P = cards.t7.m.position; if (cards.t7.m.visible) _partida = { t7: proj(P.x, P.y + 0.9, P.z)[0] }; _dirKey = 'travessia';
  } else if (t < 80.62) {
    // ——— 35 · "— e, não sei, dá um nó no peito pensar": o pai de perto; em "nó no peito" (79,28) a mão DEITADA no peito; um sorriso leve ———
    _cena = '35 no no peito'; _foco = ['t1']; _alt = 0.40; amb('desertoP');
    close([11.6, 13.0], 77.30, 80.62, 10, 8, 4.4, 4.2, 0.05, 36);   // [r2] o memorial inteiro no fundo
    memorial(12);
    _maoPeito = { k: 't1', desde: 79.3 };
    P_('t1', 11.6, 13.0, { e: t < 80.0 ? 'serenoN' : 'alegre', look: 0, ...(TESTE === 'peitoBaixo' && t > 79.4 ? { ...SOLTO_O, ...ikRamo(-1, 262, 560, -1) } : peitoA(ease(t, 78.85, 79.25))) });
  } else {
    // ——— 36 · "como certas travessias mudam a gente pra sempre.": o fim: o memorial de Gilgal, a família e o povo em volta, o Jordão correndo ao longe; a luz esquenta ———
    _cena = '36 fim'; amb('deserto', 'tardeQ', ease(t, 80.8, 83.6));
    camMove(t, 80.62, 84.2, [11.4, 3.0, 19.5], [11.6, 4.8, 22.5], [11.3, 0.9, 7.4], [11.2, 0.8, 7.0], 40);
    memorial(12); ESC.cr = 0.72;
    _rioCorre = { tex: aguaRio }; _aguas = [RIO];
    const LF = { w1: [9.95, 8.6], t1: [11.85, 8.3], cr: [12.8, 8.5] };
    _grupo = { nome: 'a gente', ks: Object.keys(LF), n: 3, cabecas: true, geral: 'fim (plano de fechamento, o memorial e o povo)' };
    gente(LF, { e: 'alegre' }, { t1: { look: 0.2 }, cr: { look: -0.3 }, w1: { look: 0.3 } });
  }

  if (MOLDURA.visible) moldura(true);
  if (TESTE) testeQuebra(TESTE, t);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  if (_semBrilho) CILS.forEach(C => { C.G.visible = false; if (C.poca) C.poca.visible = false; });
  R.render(scene, cam);
}
// as 12 pedras em pé do meio do leito (duas fileiras, na frente da arca); a última (6, a ponta esquerda da fileira da frente) inclinada k (0 = em pé, 1 = 25°) para o lado de Josué
function empe(t, k) { EMPE.forEach((G, i) => { const [x, z] = EMPE_POS[i]; G.visible = true; G.position.set(x, 0, z); G.rotation.set(0, Math.PI / 4, 0); if (i === 6 && k > 0) G.rotateX(0.436 * k); G.updateMatrixWorld(true); }); }
// o memorial de Gilgal com n pedras (6 embaixo, 5 no meio, 1 no alto)
function memorial(n) { MEMO.forEach((G, i) => { if (i >= n) return; G.visible = true; G.position.set(...MEMO_POS[i]); G.rotation.set(0, 0.3 * Math.sin(i * 1.7), 0); G.updateMatrixWorld(true); }); }

// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/093-josue-jordao/partes/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  if (T === 'altZero' && em('05')) _alt = 0;
  if (T === 'cortado' && em('05')) { cards.t1.m.position.x += 0.0; cards.t1.m.position.z += 1.2; cards.t1.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('05') && _pose.t1) Object.assign(_pose.t1.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('05') && _pose.t1) Object.assign(_pose.t1.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('11') && _pose.josue && Math.abs(t - 20.6) < 0.05) _pose.josue.blink = true;
  if (T === 'fala' && em('07')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('19')) { hemi.intensity *= 1 + 4 * ease(t, 41.5, 41.8); key.intensity *= 1 + 4 * ease(t, 41.5, 41.8); }
  if (T === 'ceuFaixa' && em('19')) { skyMat.uniforms.top.value.set('#8a8a8e'); skyMat.uniforms.hor.value.set('#9a9a9c'); }
  if (T === 'fatia' && em('02')) { cards.t4.m.position.x += 1.0; cards.t4.m.updateMatrixWorld(); }
  if (T === 'partidaCurta' && em('27') && cards.t12.m.visible) { const P = cards.t12.m.position; _partida = { t12: proj(2.95 + 0.3 * clamp((t - 60.65) / 1.55), P.y + 0.9, P.z)[0] }; }
  if (T === 'dirInvertida' && em('24') && cards.t1.m.visible) { const P = cards.t1.m.position; _partida = { t1: proj(4.35 - 1.45 * clamp((t - 52.5) / 2.1), P.y + 0.9, P.z)[0] }; }
  if (T === 'rostoFig' && em('02')) { cards.t4.m.position.set(cards.t3.m.position.x + 0.05, cards.t3.m.position.y, cards.t3.m.position.z + 0.8); cards.t4.m.updateMatrixWorld(); }
  if (T === 'clareado' && em('15')) { const k = 'p3', F = rostoCartao(k), P = aCam(F, 0.3); glowT('q', P.x, P.y, P.z, 0.9, 1.0, 0.9); }
  if (T === 'discoDeus' && em('19')) glowT('p', 0, 3.0, AZ - 1, 1.2, 0.8, 1.2);
  if (T === 'jumpCut') {}   // (no 20: a câmera do 19)
  if (T === 'maoSalta') {}  // (no 07: começa com o braço solto, o 06 terminou com a palma estendida)
  if (T === 'cabecaEncosta' && em('02')) { cards.t4.m.position.set(-11.4, BH, -3.6); cards.t4.m.updateMatrixWorld(); }   // (a posição reprovada pela regra 195: atrás, entre t3 e t4, cabeça a 1 px da de t3; [r3] o grupo do 02 andou −2,7 m em x junto com a tenda de Josué)
  if (T === 'cabecaEmbaixo' && em('30')) { const P = cam.position.clone().add(cam.getWorldDirection(V3()).setY(0).normalize().multiplyScalar(4.0)); poe('t3', P.x, P.z, 0.3); cards.t3.m.position.y = -1.0; cards.t3.m.visible = true; cards.t3.m.updateMatrixWorld(); }
  if (T === 'tinge' && em('33') && t > 73.5 && cards.t1.m.visible) cards.t1.m.material.color.set('#6a5a60');   // (regra 194: escurecer o cartão no meio do plano)
  if (T === 'tingeCorte' && em('25') && cards.t1.m.visible) cards.t1.m.material.color.set('#6a5a60');            // (regra 194: o t1 do 24 escurecido no corte 24 → 25)
  if (T === 'brilhoFrente' && em('15')) { const F = frente(rostoCartao('p3'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 0.9); }
  if (T === 'arcaRosto' && em('19')) { ARCA.position.y += 0.35; ARCA.updateMatrixWorld(true); }
  if (T === 'pedraCortada' && em('30')) camAt([3.5, 2.6, -6.0], [-2.0, 0.6, -12.0], 44, false);
  // (partida28 virou saida28 na revisão 3: o plano 28 é de frente, e o caso que falha termina com os de trás na rampa; grupoPequeno: a câmera de 11 m da revisão 3)
  if (T === 'tendaCapuz' && em('06') && cards.of1.m.visible) { const Tp = topoCartao('of1'), d = Tp.clone().sub(cam.position).normalize(), alvo = Tp.clone().addScaledVector(d, 4.0); alvo.y += 0.15;   // (regra 109: o bico de uma tenda logo acima da cabeça do oficial, a posição reprovada)
    nuvensDoPlano(); const c = CENARIO.find(q => q.tipo === 'tenda' && visivel(q.g));   /* (depois de esconder as cortadas do plano) */ if (c) { c.g.updateMatrixWorld(true); const bx = new THREE.Box3().setFromObject(c.g.children[0]), A = V3((bx.min.x + bx.max.x) / 2, bx.max.y, (bx.min.z + bx.max.z) / 2); c.g.position.add(alvo.sub(A)); c.g.updateMatrixWorld(true); } }
  if (T === 'tendaFrente' && em('03') && Object.values(cards).some(c => c.m.visible)) { const P = Object.values(cards).find(c => c.m.visible).m.position, d = cam.position.clone().sub(P).setY(0).normalize(); nuvensDoPlano(); const c = CENARIO.find(q => q.tipo === 'tenda' && visivel(q.g));   /* (depois de esconder as cortadas do plano) */ if (c) { c.g.position.set(0, 0, 0); c.g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(c.g), C = b.getCenter(V3()); c.g.position.set(P.x + d.x * 1.6 - C.x, BH, P.z + d.z * 1.6 - C.z); c.g.updateMatrixWorld(true); } }   // (regra 167: uma tenda na frente do figurante)
  // ——— [093] ———
  if (T === 'arcaLetra' && em('19')) ARCA.children[0].material.map = janelas;
  if (T === 'rioNaoPara' && em('16')) aguaRio.offset.y = t * 0.55;
  if (T === 'muroCorre' && em('19')) muroTx.offset.x = t * 0.1;
  if (T === 'aguaNoLeito' && em('18')) rioAplica({ ...rioEstado(t), zA: ZW, zB: 140, frente: null }, t);
  if (T === 'semPedras' && em('19')) PEDRAS_LEITO.forEach(G => G.visible = false);
}

window.DUR = DUR;
window.render = render;
const rostosTodos = () => Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const F = rostoCartao(k), q = proj(F.x, F.y, F.z), d = cam.position.distanceTo(cards[k].m.position); return { k, F: [q[0], q[1]], rr: 0.25 * cards[k].m.scale.x / Math.max(0.3, d) / Math.tan(cam.fov * Math.PI / 360) }; });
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
  for (const [k, c] of Object.entries(cores)) { const A = _cor[k];
    if (A && t - A.t > 0.001 && t - A.t < 0.05) {
      if (A.cena === r.cena) { const d = dif(c, A.c0); if (d > 0.15) r.caixas.push(`COR DO ROSTO de ${k} muda ${(d * 100).toFixed(0)}% dentro do plano (> 15%: pele/roupa nunca mudam de cor)`); _cor[k] = { ...A, t, c }; continue; }
      const d = dif(c, A.c); if (d > 0.15) r.caixas.push(`COR DO ROSTO de ${k} muda ${(d * 100).toFixed(0)}% no corte ${A.cena} → ${r.cena} (> 15%)`); }
    else if (A && Math.abs(t - A.t) <= 0.001) { if (A.err) r.caixas.push(...A.err); continue; }
    _cor[k] = { cena: r.cena, t, c, c0: c }; } }

window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco), baseT = lumRosto(rostosTodos()), cores = corRostos(); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco), comT = lumRosto(rostosTodos());
  checaCor(cores, r, t);
  for (const k of Object.keys(comT)) if (baseT[k] > 0 && comT[k] / baseT[k] - 1 > 0.25) r.caixas.push(`ROSTO de ${k} clareado por efeito +${((comT[k] / baseT[k] - 1) * 100).toFixed(0)}% (vale para figurantes: regra 13)`);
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