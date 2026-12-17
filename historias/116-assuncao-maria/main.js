// 116 · Lucas 1,39–56 + Apocalipse 12 — A VISITAÇÃO E O SINAL NO CÉU (narração 113_assuncao-de-maria.mp3, 76,25 s; voz nova "Lucas", 2 partes emendadas) — estilo Cartoon 3D. Entrega: video/v117.
// Sem texto, letras ou números. Deus só como LUZ (o feixe de 108 que desce de fora do quadro; contraluz nos closes), nunca disco nem figura. Nada sensual: a gravidez é a
//   barriga discreta do desenho de 019/078 (aprovado). O PARTO NÃO É MOSTRADO: "em trabalho de parto" é a mulher do sinal SERENA, as mãos na barriga; depois do corte o bebê
//   já está nascido, ENROLADO em panos, no colo, e SOBE dentro da luz para fora do quadro ("arrebatado pra Deus"). O DRAGÃO é uma figura vermelha DISTANTE e calma
//   (boca fechada, sem dentes, sem garras, sem asas, sem fogo), meio escondida nas nuvens: espera e as nuvens o cobrem (não volta). Nada de violência nem sangue.
// A história: Maria ora em casa (Nazaré, de joelhos com a câmera alta e as solas à mostra), se levanta e vai depressa pelas montanhas até a casa de Zacarias; diz "oi" (a palma
//   para cima); Isabel ouve, vira o rosto, o bebê "salta" (a mão na barriga, um pulinho, fagulhas ATRÁS do corpo); a luz desce sobre Isabel (cheia do Espírito); Isabel
//   abençoa Maria e toma a mão dela (a SAUDAÇÃO: as mãos se encontram no meio, as cabeças separadas); o Magnificat de Maria (título: alma que engrandece, a luz de trás) e o que
//   ela canta DENTRO DA MOLDURA DOURADA (regra 59): o pedestal do poderoso desce e o do humilde sobe; o pão desce no cesto do faminto e as moedas escorregam das mãos do rico
//   (mãos vazias); Abraão vê as estrelas. O SINAL NO CÉU: a mulher vestida do sol surge por escala dentro da luz, a lua nasce sob os pés, as 12 estrelas da coroa acendem uma a
//   uma; o dragão espera e some; o menino sobe na luz; a mulher foge pelo deserto até o oásis preparado, onde a luz cai sobre ela. Maria fica com Isabel: três luas no céu
//   (três meses), e ela volta para casa (para a esquerda); no fim, o rosto dela no monte, sereno.
// Base: 115-bom-pastor (a aprovada MAIS RECENTE: toda a auditoria 095/107/110/115 com virilha, apoio, linha de 3, pupilas, portas) inteira, + o feixeDesce/luzAtras de
//   108-romanos8-35 (aprovado na 6ª rodada). Casos que PRECISAM falhar: testeQuebra() (?teste=…), em historias/116-assuncao-maria/partes/testes.sh.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco, bebe } from './toon2.js';   // [116] + o bebê enrolado de 019/078 (o adereço que sobe na luz)

const W = 1080, H = 1920, DUR = 77.046;   // áudio (76,246) + respiro de 0,8 s do render.sh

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
// [107] o CESTO: e === 'v' = VAZIO (sem pão nenhum; a boca aberta mostra o FUNDO escuro e o trançado por dentro — o vazio se lê sem som)
function desenhaCesto(g, e) {
  if (e !== 'v') { _ell(g, 82, 66, 52, 30, '#e0a858'); _ell(g, 168, 62, 50, 28, '#d8984a'); _ell(g, 125, 62, 46, 26, '#e8b868');
    for (const [x, y] of [[70, 56], [158, 52], [116, 54]]) { g.strokeStyle = 'rgba(255,240,200,.75)'; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 22, y - 4); g.stroke(); } }
  const body = () => { g.beginPath(); g.moveTo(14, 84); g.lineTo(236, 84); g.lineTo(206, 172); g.lineTo(44, 172); g.closePath(); };
  body(); g.fillStyle = '#b07838'; g.fill(); g.save(); g.clip(); for (let i = 0; i < 5; i++) { g.strokeStyle = '#7a4a20'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 100 + i * 18); g.lineTo(250, 100 + i * 18); g.stroke(); }
  for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(122,74,32,.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(30 + i * 24, 84); g.lineTo(48 + i * 19, 172); g.stroke(); } g.restore();
  body(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  if (e === 'v') { _ell(g, 125, 84, 113, 30, '#4a2a14', 8); g.save(); g.beginPath(); g.ellipse(125, 84, 108, 26, 0, 0, 7); g.clip();
    for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(150,100,50,.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(30 + i * 24, 60); g.lineTo(40 + i * 21, 110); g.stroke(); }
    _ell(g, 125, 98, 70, 12, '#6a4220', 0); g.restore(); g.lineWidth = 10; g.strokeStyle = '#c48a44'; g.beginPath(); g.ellipse(125, 84, 113, 30, 0, 0, 7); g.stroke();
    g.lineCap = 'round'; g.beginPath(); g.moveTo(30, 80); g.bezierCurveTo(40, 14, 210, 14, 220, 80); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#c48a44'; g.stroke();   // a ALÇA (por onde a mão segura)
    g.lineWidth = 5; g.strokeStyle = INK; g.beginPath(); g.ellipse(125, 84, 119, 35, 0, 0, 7); g.stroke(); }
  else { g.beginPath(); g.roundRect(8, 76, 234, 20, 9); g.fillStyle = '#c48a44'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); } }
const CESTO_PEGA = [[22, 132], [228, 132]], CESTO_FUNDO = [125, 172], CESTO_ALCA = [125, 30];   // [107] o topo da ALÇA do cesto vazio (onde a mão segura)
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
{ const mold = new THREE.MeshBasicMaterial({ color: '#e8b850', fog: false });   // [110] DOURADA (a imagem dos cachorrinhos)   // [101] a moldura LILÁS do sonho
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
const POOLS = { q: mkPool(70, [255, 214, 140]), b: mkPool(70, [236, 244, 255]), p: mkPool(70, [255, 236, 170]), e: mkPool(14, [214, 232, 255]) };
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
const MX = 0;   // (o monte de 099, longe)
function elipG(rx, ry, rz, ws = 18, hs = 12) { const g = new THREE.SphereGeometry(1, ws, hs); g.scale(rx, ry, rz); return g; }
const pisoTx = (cor, linha, rep) => textura(cor, g => { g.strokeStyle = linha; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,250,235' : '120,90,60'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }, rep);
const blocoTx = (cor, rep = 1) => textura(cor, g => { g.strokeStyle = 'rgba(90,60,40,.40)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let i = 0; i < 4; i++) { const x = i * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,225' : '120,90,60'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 12, 3 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); } }, rep);
// uma CIDADE de muralha (de 085): muro com ameias, duas torres e a porta em arco (vão escuro, sem folha: regra 114); com casas por cima do muro se completa
function cidade(x, z, s = 1, larg = 34, completa = true, torres = true) {
  const muro = toon('#ffffff', { map: blocoTx('#e6cc94', Math.max(1, Math.round(3 * s))) }), muro2 = toon('#ffffff', { map: blocoTx('#dcc088', 1) });
  add(scene, new THREE.Mesh(box(larg * s, 4.2 * s, 1.4 * s), muro), x, 2.1 * s, z, 0.04 * s);
  for (let i = 0; i * 1.05 * s <= larg * s / 2 - 0.3 * s; i++) for (const sg of i ? [-1, 1] : [1]) add(scene, new THREE.Mesh(box(0.62 * s, 0.55 * s, 1.4 * s), muro2), x + sg * i * 1.05 * s, 4.47 * s, z, 0.025 * s);
  for (const sg of torres ? [-1, 1] : []) { add(scene, new THREE.Mesh(box(2.6 * s, 6.0 * s, 2.6 * s), muro), x + sg * 4.2 * s, 3.0 * s, z + 0.2 * s, 0.04 * s);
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
  /* [099] a aldeia perto do lado direito do monte saiu: aparecia cortada na borda do plano da multidão (regra 68) */
}
// ═════════ [099] LUGARES (distantes no mundo: um chão nunca invade o outro) ═════════
const KX = -200, AX = 800, CX = 400;
// ——— CASA (x = −200, de 086/091/095): interior de barro, lamparina num nicho, prateleira com jarros, a porta (vão escuro) à esquerda — onde Jesus explica aos discípulos ———
const LAMP = V3(KX - 3.25, 1.62, -2.25);   // [099] o nicho da lamparina no CANTO esquerdo (o brilho fica longe das cabeças: regras 13/116)
{ const madeira = textura('#a8784a', g => { for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? 'rgba(90,50,20,.18)' : 'rgba(255,230,190,.10)'; g.fillRect(0, i * 43, 512, 41); } for (let i = 0; i < 300; i++) { g.strokeStyle = `rgba(80,45,20,${.08 + rnd(i) * .12})`; g.lineWidth = 2; const y = rnd(i * 7) * 512, x = rnd(i * 3) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30 + rnd(i) * 50, y + (rnd(i * 5) - 0.5) * 4); g.stroke(); } }, 3);
  add(scene, new THREE.Mesh(box(10, 0.06, 22), toon('#ffffff', { map: madeira })), KX, 0, 7.0, 0);   // [v100 rev] o piso vai até a câmera do plano aberto (sem faixa escura embaixo)
  const reboco = textura('#e4c8a0', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,220' : '150,110,70'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(10, 3.6, 0.3), toon('#ffffff', { map: reboco })), KX, 1.8, -2.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 3.6, 7), toon('#ffffff', { map: reboco })), KX + s * 4.2, 1.8, 0.6, 0.04);
  add(scene, new THREE.Mesh(box(10, 0.3, 9), toon('#6a4a30')), KX, 3.65, 0.5, 0.03);   // o teto (nada de céu dentro da sala: regra 89)
  add(scene, new THREE.Mesh(box(1.2, 2.2, 0.05), new THREE.MeshBasicMaterial({ color: '#3a2418' })), KX - 1.2, 1.1, -2.43, 0);   // a porta (vão escuro, sem folha) — por onde os discípulos chegam (21)
  add(scene, new THREE.Mesh(box(0.7, 0.5, 0.18), toon('#c8a478')), LAMP.x, LAMP.y - 0.2, -2.38, 0.02);   // o nicho
  add(scene, new THREE.Mesh(elipG(0.12, 0.05, 0.07), toon('#b8743a')), LAMP.x, LAMP.y - 0.02, -2.32, 0.012);   // a lamparina de barro do nicho
  add(scene, new THREE.Mesh(box(1.8, 0.07, 0.32), toon("#7a5434")), KX + 1.6, 2.4, -2.32, 0.02);   // a prateleira
  for (let i = 0; i < 4; i++) add(scene, new THREE.Mesh(cil(0.09 + 0.02 * (i % 2), 0.12, 0.32 + 0.06 * (i % 3), 10), toon(['#c06a3a', '#b8885a', '#a85a30', '#d0a070'][i])), KX + 0.95 + i * 0.42, 2.6, -2.3, 0.015);
  add(scene, new THREE.Mesh(box(2.4, 0.03, 1.4), toon('#b84a3a', { map: textura('#b84a3a', g => { g.strokeStyle = '#e8c070'; g.lineWidth = 14; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 40 + i * 86); g.lineTo(512, 40 + i * 86); g.stroke(); } }, 1) })), KX + 0.4, 0.04, 0.9, 0);   // a esteira
}
// (095) o banquinho, o alqueire e a lamparina de mão ficam definidos (a auditoria herdada os conhece), mas não aparecem nesta história
const BQ = V3(KX + 3.4, 0, -900), BQ_H = 0.70;
const LAMPA = new THREE.Group(); scene.add(LAMPA);
const CHAMA_L = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.055, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a', fog: false }));
{ const barro = toon('#b8743a'); add(LAMPA, new THREE.Mesh(elipG(0.075, 0.032, 0.055), barro), 0, 0.032, 0, 0.008); CHAMA_L.position.set(0.098, 0.088, 0); LAMPA.add(CHAMA_L); }
LAMPA.visible = false;
const chamaW = () => CHAMA_L.getWorldPosition(V3(0, 0, 0));
const ALQ = new THREE.Group(); scene.add(ALQ); const ALQ_H = 0.26; ALQ.visible = false;
const ALQ_PEGA = () => ALQ.localToWorld(V3(0, ALQ_H + 0.03, 0));
// [v96 rev · regras 109/120] as casas da praça ficam numa lista: a AUDIT confere as ARESTAS verticais delas contra o topo das cabeças
//   [099] + a casa PERTO (onde Jesus entra, 20) com a porta escura
const CASA_J = [AX + 1.0, -2.4, 10.0, 2.9, 3.0, '#ead6b0'];   // larga: as quinas ficam FORA do quadro (nenhuma aresta passa atrás da cabeça de Jesus: regras 109/120)
const CASAS_P = [[AX - 13.0, -29.0, 3.0, 2.8, 2.6, '#efe0c0'], [AX - 9.8, -31.0, 3.2, 3.3, 2.6, '#e8d4ac'], [AX + 12.6, -30.0, 3.0, 3.0, 2.6, '#e2caa0'], [AX + 15.8, -32.0, 3.0, 3.6, 2.6, '#f2e6cc']];   // [101] sem a casa perto (a praça fica livre para o povo)
const CASAS_LOOP = CASAS_P.slice(0, 4);
const PORTA_J = [AX + 2.1, -0.88];   // o vão da porta da casa perto (x, z da face da frente)
// ——— PRAÇA da aldeia (x = 800, de 087/091/095): terra batida, casas de barro, oliveiras; à esquerda (AX − 16) o QUINTAL da mulher (muro baixo, mesa, gamela) ———
{ add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: terraTx('#d8bc88', 12) })), AX, 0, -6, 0);
  for (const [x, z, w, h, d, c] of CASAS_LOOP) casa(x, z, w, h, d, c);
  morros(AX, -80, 6, 170); oliveira(AX - 9.5, -2.2, 1.0); oliveira(AX + 10.5, -2.8, 1.05);
}
const MU = [AX - 16.0, 0.4];   // a MULHER (17)
const MESA = V3(MU[0] + 0.48, 0, MU[1] + 0.30), MESA_H = 0.74;   // a mesinha à DIREITA dela, um pouco à frente (a mão vai à gamela pelo lado de fora do corpo, nunca na cintura)
const GAM = new THREE.Group(); scene.add(GAM);   // a GAMELA de barro (boca 0,36 m), com a FARINHA e a MASSA que cresce
const MASSA = new THREE.Mesh(elipG(0.15, 1, 0.15, 20, 12), toon('#f0dcae'));
const FERM = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.03, 1), toon('#c8a060')), 0, -9, 0, 0.008);   // o FERMENTO (um bocado de massa velha, mais escuro)
{ const quintal = textura('#e2c89a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(9, 2.7, 0.35), toon('#ffffff', { map: quintal })), MU[0], 1.35, MU[1] - 2.4, 0.04);   // o muro do quintal (alto: o topo bem acima da cabeça no close, regra 139)
  const mad = toon('#8a5a34');
  add(scene, new THREE.Mesh(box(0.56, 0.05, 0.46), mad), MESA.x, MESA_H - 0.025, MESA.z, 0.015);
  for (const [dx, dz] of [[-0.24, -0.19], [0.24, -0.19], [-0.24, 0.19], [0.24, 0.19]]) add(scene, new THREE.Mesh(box(0.05, MESA_H - 0.05, 0.05), mad), MESA.x + dx, (MESA_H - 0.05) / 2, MESA.z + dz, 0.01);
  const perfil = [[0.08, 0], [0.13, 0.01], [0.17, 0.05], [0.185, 0.12], [0.19, 0.135], [0.175, 0.135], [0.165, 0.06], [0.12, 0.025], [0, 0.025]].map(([x, y]) => new THREE.Vector2(x, y));
  add(GAM, new THREE.Mesh(new THREE.LatheGeometry(perfil, 28), toon('#b8743a', { side: THREE.DoubleSide })), 0, 0, 0, 0.01);
  add(GAM, new THREE.Mesh(cil(0.165, 0.165, 0.02, 24), toon('#f6eedc')), 0, 0.085, 0, 0.006);   // a farinha
  GAM.add(MASSA); MASSA.position.set(0, 0.09, 0); MASSA.scale.set(1, 0.02, 1); contornoInfla(MASSA, 0.008);
  GAM.position.set(MESA.x, MESA_H, MESA.z); }
// ═════════ [099] o CAMPO (x = 400): terra arada com SULCOS, o TRIGO e o JOIO (instanciados, com contorno), a casa do dono, o celeiro, a mostardeira e o monte de joio ═════════
// geometria única a partir de peças (mesma luz, uma malha só)
function mergeGeo(parts) { const pos = [], nor = [];
  for (const [g0, M] of parts) { const g = g0.index ? g0.toNonIndexed() : g0.clone(); g.applyMatrix4(M); pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return G; }
const MZ = (x, y, z, rz = 0, ry = 0, rx = 0) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z);
// contorno por INFLAR a malha ao longo da normal (peças finas: o contorno por escala da caixa engrossaria só um lado)
function infla(G, th) { const g = G.clone(), p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * th, p.getY(i) + n.getY(i) * th, p.getZ(i) + n.getZ(i) * th); p.needsUpdate = true; return g; }
function contornoInfla(m, th) { const o = new THREE.Mesh(infla(m.geometry, th), inkMat); m.add(o); return m; }
const sulcoTx = textura('#94683e', g => { for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(70,42,20,.42)'; g.fillRect(0, i * 64 + 4, 512, 20); g.fillStyle = 'rgba(214,170,116,.30)'; g.fillRect(0, i * 64 + 34, 512, 12); }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,200,150' : '80,50,25'},${.10 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 7, 1.5 + rnd(i + 1) * 3, 0, 0, 7); g.fill(); } }, 1);
{ const m = add(scene, new THREE.Mesh(box(28, 0.06, 26), toon('#ffffff', { map: sulcoTx })), CX, 0, -4, 0); m.material.map.repeat.set(7, 6.5);
  add(scene, new THREE.Mesh(box(220, 0.06, 220), toon('#ffffff', { map: capim('#9cb25e', 55) })), CX, -0.02, -30, 0);   // o capim em volta (2 cm abaixo da terra arada: regra 49)
  morros(CX, -95, 6, 190); aldeia(CX - 34, -62, 1.1, 6); aldeia(CX + 30, -70, 1.0, 5);
  oliveira(CX - 16, -12, 1.1); oliveira(CX + 17, -14, 1.15); }
// o TRIGO: haste reta, duas folhas largas e a ESPIGA CHEIA (grãos em pares cerrados, verde → dourada); o JOIO: haste fina e verde-azulada, folhas estreitas e compridas,
//   e no alto um ZIGUE-ZAGUE RALO de grãos ESCUROS (roxo-preto) — formas e cores diferentes, legíveis sem som
const GEO_T = mergeGeo([[cil(0.007, 0.010, 0.84, 6), MZ(0, 0.42, 0)], [box(0.032, 0.34, 0.006), MZ(0.07, 0.30, 0, -0.55)], [box(0.03, 0.30, 0.006), MZ(-0.06, 0.46, 0.01, 0.6, 1.2)]]);
const GEO_TE = mergeGeo([...Array.from({ length: 8 }, (_, i) => [elipG(0.017, 0.025, 0.015, 6, 4), MZ((i % 2 ? 1 : -1) * 0.013, 0.86 + i * 0.022, 0, (i % 2 ? -1 : 1) * 0.35)]), [elipG(0.012, 0.024, 0.012, 6, 4), MZ(0, 1.05, 0)]]);
const ZZ = [[0, 0.70], [0.04, 0.75], [-0.035, 0.80], [0.04, 0.85], [-0.03, 0.90], [0.035, 0.95], [0, 1.0]];
const GEO_J = mergeGeo([[cil(0.005, 0.008, 0.72, 6), MZ(0, 0.36, 0, 0.05)], [box(0.016, 0.44, 0.005), MZ(0.10, 0.30, 0, -0.8)], [box(0.016, 0.42, 0.005), MZ(-0.10, 0.36, 0.01, 0.85, 1.0)], [box(0.014, 0.36, 0.005), MZ(0.05, 0.52, -0.02, -0.55, 2.1)],
  ...ZZ.slice(1).map((p, i) => { const a = ZZ[i], dx = p[0] - a[0], dy = p[1] - a[1]; return [cil(0.0035, 0.0035, Math.hypot(dx, dy), 5), MZ((a[0] + p[0]) / 2, (a[1] + p[1]) / 2, 0, -Math.atan2(dx, dy))]; })]);
const GEO_JE = mergeGeo(ZZ.slice(1).map(([x, y]) => [esfera(0.017, 6, 5), MZ(x + (x >= 0 ? 0.016 : -0.016), y, 0)]));
const COR = { tB: ['#6f9a3a', '#c8a24a'], tE: ['#a8c050', '#e8b844'], jB: ['#3c6450', '#50664a'], jE: '#3a2848' };
const PL_T = [], PL_J = [];
for (let ix = -20; ix <= 20; ix++) for (let iz = -16; iz <= 5; iz++) { const s = ix * 31 + iz * 7 + 500;
  PL_T.push([CX + ix * 0.34 + (rnd(s) - 0.5) * 0.1, iz * 0.5 + (rnd(s + 1) - 0.5) * 0.08, 0.86 + 0.24 * rnd(s + 2), rnd(s + 3) * 6.28]);
  if (rnd(s + 4) < 0.24) PL_J.push([CX + ix * 0.34 + 0.17 + (rnd(s + 5) - 0.5) * 0.08, iz * 0.5 + 0.25 + (rnd(s + 6) - 0.5) * 0.06, 0.95 + 0.2 * rnd(s + 7), rnd(s + 8) * 6.28]); }
function mkInst(geo, cor, n) { const m = new THREE.InstancedMesh(geo, toon(cor), n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m);
  const o = new THREE.InstancedMesh(infla(geo, 0.0045), inkMat, n); o.instanceMatrix = m.instanceMatrix; scene.add(o); m.userData.ink = o; m.frustumCulled = o.frustumCulled = false;
  for (let i = 0; i < n; i++) m.setColorAt(i, new THREE.Color().setScalar(0.88 + 0.24 * rnd(i * 3.7))); m.visible = o.visible = false; return m; }
const T_B = mkInst(GEO_T, COR.tB[0], PL_T.length), T_E = mkInst(GEO_TE, COR.tE[0], PL_T.length), J_B = mkInst(GEO_J, COR.jB[0], PL_J.length), J_E = mkInst(GEO_JE, COR.jE, PL_J.length);
const _mI = new THREE.Matrix4(), _mH = new THREE.Matrix4(), _mS = new THREE.Matrix4(), _q4 = new THREE.Quaternion(), _vS = new THREE.Vector3(), _vP = new THREE.Vector3(), _eY = new THREE.Euler();
let _campo = null;   // estado do campo neste quadro (AUDIT: trigo e joio distinguíveis)
// gT, gJ = altura (0..1) do trigo e do joio; mad = 0..1 (maduro: o trigo doura, o joio continua escuro). A espiga e os grãos só aparecem a partir de g ≈ 0,5
function campo(gT, gJ, mad = 0, livre = null) {   // livre = [[x0, x1, z0], …]: a TRILHA na frente de quem está de perto (nenhum pé na frente da mão: v100 rev)
  const fora = (x, z) => livre && livre.some(([x0, x1, z0]) => x > x0 && x < x1 && z > z0);
  for (const [m, L, g, yc] of [[T_B, PL_T, gT, 0], [T_E, PL_T, gT, 0.95], [J_B, PL_J, gJ, 0], [J_E, PL_J, gJ, 0.85]]) {
    m.visible = m.userData.ink.visible = g > 0.005; if (!m.visible) continue;
    const kh = yc ? sm((g - 0.5) / 0.3) : 1;
    L.forEach(([x, z, h, r], i) => { if (fora(x, z)) { _mI.makeScale(0, 0, 0); m.setMatrixAt(i, _mI); return; } _q4.setFromEuler(_eY.set(0, r, 0)); _mI.compose(_vP.set(x, 0.03, z), _q4, _vS.set(0.7 + 0.3 * g, Math.max(0.02, g) * h, 0.7 + 0.3 * g));
      if (yc) { if (kh < 0.01) _mI.makeScale(0, 0, 0); else { _mH.makeTranslation(0, yc, 0).multiply(_mS.makeScale(kh, kh, kh)); _mH.multiply(_mS.makeTranslation(0, -yc, 0)); _mI.multiply(_mH); } }
      m.setMatrixAt(i, _mI); });
    m.instanceMatrix.needsUpdate = true; }
  T_B.material.color.set(mixc(COR.tB[0], COR.tB[1], mad)); T_E.material.color.set(mixc(COR.tE[0], COR.tE[1], mad)); J_B.material.color.set(mixc(COR.jB[0], COR.jB[1], mad));
  _campo = { gT, gJ, mad, livre, fora, cabT: T_E.material.color.getHex(), cabJ: J_E.material.color.getHex(), espiga: sm((gT - 0.5) / 0.3), graos: sm((gJ - 0.5) / 0.3) }; }
// um ESPÉCIME avulso (para os closes): a mesma geometria do campo, com contorno
function especime(tipo) { const G = new THREE.Group(); scene.add(G); const J = tipo === 'J';
  const b = new THREE.Mesh(J ? GEO_J : GEO_T, toon(J ? COR.jB[0] : COR.tB[0])), e = new THREE.Mesh(J ? GEO_JE : GEO_TE, toon(J ? COR.jE : COR.tE[0]));
  for (const m of [b, e]) { G.add(m); contornoInfla(m, 0.005); } G.visible = false; G.userData = { b, e, tipo }; return G; }
const JOIO_X = especime('J'), TRIGO_X = especime('T'), JOIO_X2 = especime('J'), TRIGO_X2 = especime('T');
// as SEMENTES (douradas = trigo; roxo-escuras = joio): saem da mão e caem nos sulcos
const SEMS = Array.from({ length: 48 }, (_, i) => { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.024, 0), toon("#e8c860")), 0, -9, 0, 0.008); m.visible = false; return m; });
let _si = 0, _sems = [];
// a casa do DONO (de noite: a janela acesa se apaga em "dorme") e o celeiro
const CD = [CX - 12.5, -19.5];   // fora da terra arada (z −17)
casa(CD[0], CD[1], 4.4, 2.9, 3.6, '#e8d4ac');
add(scene, new THREE.Mesh(box(1.0, 2.0, 0.05), new THREE.MeshBasicMaterial({ color: '#3a2418' })), CD[0] - 1.1, 1.0, CD[1] + 1.82, 0);
const JANELA = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.5), new THREE.MeshBasicMaterial({ color: '#ffcf70', fog: false })), CD[0] + 0.9, 1.75, CD[1] + 1.83, 0);
const CB = [CX + 30, -3.0];   // o CELEIRO: tábuas, telhado de duas águas, o vão largo da porta com os FEIXES de trigo dourado dentro
const tabuas = textura('#a8784a', g => { for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? 'rgba(90,50,20,.22)' : 'rgba(255,230,190,.10)'; g.fillRect(i * 51, 0, 49, 512); g.fillStyle = 'rgba(60,30,10,.5)'; g.fillRect(i * 51 + 48, 0, 3, 512); } }, 2);
{ add(scene, new THREE.Mesh(box(6.0, 3.0, 4.4), toon('#ffffff', { map: tabuas })), CB[0], 1.5, CB[1], 0.04);
  const tel = toon('#9a4a32'); for (const s of [-1, 1]) { const r = add(scene, new THREE.Mesh(box(3.6, 0.14, 4.9), tel), CB[0] + s * 1.5, 3.62, CB[1], 0.03); r.rotation.z = -s * 0.42; }
  const fr = new THREE.Shape(); fr.moveTo(-3.0, 0); fr.lineTo(3.0, 0); fr.lineTo(0, 1.3); fr.closePath();
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(new THREE.ShapeGeometry(fr), toon('#ffffff', { map: tabuas, side: THREE.DoubleSide })), CB[0], 3.0, CB[1] + s * 2.2, 0);
  add(scene, new THREE.Mesh(box(2.1, 2.5, 0.05), new THREE.MeshBasicMaterial({ color: '#2e1c10' })), CB[0] + 0.7, 1.25, CB[1] + 2.21, 0); }
// o FEIXE 3D (amarrado no meio com a corda): 'T' = trigo dourado, espigas cheias; 'J' = joio escuro, grãos roxos ralos. A pega (a corda) fica na origem do grupo
function feixe(tipo) { const G = new THREE.Group(); scene.add(G); const J = tipo === 'J', c1 = J ? '#4a6c50' : '#d8b04a', c2 = J ? '#3a2848' : '#ecc254', n = J ? 11 : 14, parts = [], heads = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + rnd(i) * 0.3, rt = J ? 0.085 : 0.095, T = V3(Math.cos(a) * rt, 0.42 + rnd(i * 3) * 0.05, Math.sin(a) * rt * 0.55), Bt = V3(Math.cos(a) * 0.065, -0.32, Math.sin(a) * 0.036), M0 = V3(Math.cos(a) * 0.03, 0, Math.sin(a) * 0.017);
    for (const [P, Q] of [[M0, T], [M0, Bt]]) { const d = Q.clone().sub(P); parts.push([cil(0.006, 0.006, d.length(), 5), new THREE.Matrix4().compose(P.clone().add(Q).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), d.normalize()), V3(1, 1, 1))]); }
    if (J) for (let j = 0; j < 3; j++) heads.push([esfera(0.017, 6, 5), MZ(T.x + (j % 2 ? 0.016 : -0.016), T.y - 0.02 - j * 0.045, T.z)]);
    else heads.push([elipG(0.019, 0.046, 0.017, 6, 4), MZ(T.x, T.y + 0.025, T.z, -Math.cos(a) * 0.2)]); }
  const b = new THREE.Mesh(mergeGeo(parts), toon(c1)), h = new THREE.Mesh(mergeGeo(heads), toon(c2)); G.add(b); G.add(h); contornoInfla(b, 0.004); contornoInfla(h, 0.004);
  add(G, new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.013, 6, 16), toon('#7a4a24')), 0, 0, 0, 0.006).rotation.x = Math.PI / 2;
  G.visible = false; return G; }
const FEIXE_T = feixe('T'), FEIXE_J = feixe('J');
const CELEIRO_F = [0, 1, 2, 3].map(i => { const f = feixe('T'); f.userData.p = V3(CB[0] + 0.05 + i * 0.42, 0.33, CB[1] + 2.32); return f; });   // os feixes já guardados, na porta do celeiro
const PILHA = [0, 1, 2].map(i => { const f = feixe('J'); return f; });   // o MONTE de feixes de joio deitados, na beira do campo (27)
const PILHA_P = V3(CX + 13.0, 0, -1.2);
// a FOGUEIRA pequena e DISTANTE (46 m), sem ninguém perto: três chamas emissivas e um fio de fumaça
const FOGO = new THREE.Group(); scene.add(FOGO); FOGO.position.set(CX + 15.5, 0, -46);
const CHAMAS = [[0, 1.0], [-0.22, 0.75], [0.24, 0.8]].map(([x, h]) => add(FOGO, new THREE.Mesh(new THREE.ConeGeometry(0.22, h, 10), new THREE.MeshBasicMaterial({ color: '#ff8a2a', fog: false })), x, h / 2, 0, 0));
add(FOGO, new THREE.Mesh(cil(0.5, 0.55, 0.12, 12), toon('#6a5040')), 0, 0.06, 0, 0.02);
FOGO.visible = false;
// a MOSTARDEIRA (16): tronco, galhos e a copa larga; cresce do chão (escala com a base fixa no chão: nada de fade)
const MT = [CX - 22.0, 0.6];
const TERRA_TX = textura('#b08860', g => { for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '210,170,120' : '90,60,34'},${.25 + rnd(i * 3) * .3})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 6, 2 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }, 1);
const ARV = new THREE.Group(); scene.add(ARV); ARV.position.set(MT[0], 0, MT[1]);
{ const tc = new THREE.Mesh(new THREE.CircleGeometry(0.9, 32), toon('#ffffff', { map: TERRA_TX.clone(), polygonOffset: true, polygonOffsetFactor: -2 })); tc.material.map.repeat.set(3, 3); tc.material.map.needsUpdate = true; tc.rotation.x = -Math.PI / 2; tc.position.set(MT[0], 0.025, MT[1]); scene.add(tc); }   // [v100 rev] a mesma terra da macro (15)
{ const casca = toon('#7a5a3a'), folha = [toon('#5f9a3c'), toon('#6aa646'), toon('#548c36')];
  add(ARV, new THREE.Mesh(cil(0.11, 0.2, 1.7, 10), casca), 0, 0.85, 0, 0.02);
  for (const [x, y, rz, L] of [[-0.35, 1.75, 0.7, 1.0], [0.38, 1.85, -0.75, 1.0], [0.05, 2.1, -0.1, 0.9]]) add(ARV, new THREE.Mesh(cil(0.05, 0.08, L, 8), casca), x, y, 0, 0.015).rotation.z = rz;
  for (const [x, y, r, i] of [[0, 2.85, 0.95, 0], [-0.95, 2.45, 0.7, 1], [0.95, 2.5, 0.72, 2], [-0.5, 3.3, 0.62, 2], [0.55, 3.35, 0.6, 0], [0, 3.7, 0.5, 1]]) add(ARV, new THREE.Mesh(esfera(r, 16, 12), folha[i]), x, y, 0, 0.03).scale.set(1.15, 0.85, 1); }
ARV.visible = false;
const GALHOS = [V3(-0.95, 2.95, 0.55), V3(0.98, 3.0, 0.55), V3(0.0, 3.62, 0.48)];   // onde os pássaros pousam (no grupo, antes da escala)
// os PÁSSAROS (3), vistos de PERFIL (o lado do corpo virado para a câmera): corpo, cabeça, bico, rabo e asa que bate
const PASS = [0, 1, 2].map(i => { const G = new THREE.Group(); scene.add(G); const pena = toon(['#8a5a3a', '#6a4a8a', '#9a6a3a'][i]), barriga = toon('#f0dcb8');
  add(G, new THREE.Mesh(elipG(0.13, 0.075, 0.07), pena), 0, 0, 0, 0.012); add(G, new THREE.Mesh(elipG(0.08, 0.04, 0.05), barriga), 0.02, -0.03, 0.02, 0);
  add(G, new THREE.Mesh(esfera(0.055, 12, 10), pena), 0.13, 0.05, 0, 0.01);
  const bico = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.06, 8), toon('#f0a830')), 0.2, 0.045, 0, 0.006); bico.rotation.z = -Math.PI / 2;
  add(G, new THREE.Mesh(esfera(0.011, 6, 5), new THREE.MeshBasicMaterial({ color: INK })), 0.15, 0.065, 0.045, 0);
  const rabo = add(G, new THREE.Mesh(box(0.12, 0.02, 0.05), pena), -0.17, 0.025, 0, 0.008); rabo.rotation.z = 0.35;
  const asa = new THREE.Group(); G.add(asa); asa.position.set(0.0, 0.03, 0.05); add(asa, new THREE.Mesh(elipG(0.1, 0.022, 0.06), toon(['#6a4228', '#4a3270', '#7a4e28'][i])), -0.04, 0, 0.02, 0.008);
  G.scale.setScalar(1.8); G.userData.asa = asa; G.visible = false; return G; });
// a MACRO da semente de mostarda (15): um torrão de terra escura com pedrinhas, longe de tudo (x = 600)
const SX = 600;
const SEM_M = add(scene, new THREE.Mesh(esfera(0.0028, 14, 10), toon('#f2dca0')), SX, 0.0318, 0, 0);   /* sem contorno: lê como grão, não como moeda */   // [v100 rev] 5,6 mm, clara, contorno fino: menor que as pedrinhas
const BROTO = new THREE.Group(); scene.add(BROTO); BROTO.position.set(SX, 0.033, 0);
const PEDRINHAS = [];
{ const tm = add(scene, new THREE.Mesh(box(1.2, 0.06, 1.2), toon('#ffffff', { map: TERRA_TX.clone() })), SX, 0, 0, 0); tm.material.map.repeat.set(40, 40); tm.material.map.needsUpdate = true;
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28 + rnd(i * 5.1) * 0.3, r = 0.013 + rnd(i * 2.3) * 0.022, rr = 0.0034 + rnd(i) * 0.0018; if (-0.85 * Math.cos(a) + 0.52 * Math.sin(a) * 0.8 > 0.72) continue; PEDRINHAS.push(rr);   /* nenhuma pedrinha em cima da folha */ add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(rr, 0), toon(['#9a7a58', '#7a5c40', '#b89a78'][i % 3])), SX + Math.cos(a) * r, 0.03, Math.sin(a) * r * 0.8 - 0.005, 0.0007); }
  // a FOLHA de trigo caída ao lado (verde, nervura clara): a régua de escala da semente
  const fs = new THREE.Shape(); fs.moveTo(0, 0); fs.quadraticCurveTo(-0.06, 0.0045, -0.14, 0.0035); fs.lineTo(-0.14, -0.0035); fs.quadraticCurveTo(-0.06, -0.0045, 0, 0);   // a PONTA afilada na origem
  const fol = new THREE.Mesh(new THREE.ShapeGeometry(fs, 16), toon('#7aa040', { side: THREE.DoubleSide })); fol.rotation.set(-Math.PI / 2, 0, 0.55); fol.position.set(SX + 0.0035, 0.0312, 0.0035); scene.add(fol);   // a ponta da folha encosta na semente, o resto desce para a esquerda
  const nerv = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.0006), new THREE.MeshBasicMaterial({ color: '#d8e8a0', side: THREE.DoubleSide })); nerv.position.set(-0.07, 0, 0.0002); fol.add(nerv);
  const fo2 = new THREE.Mesh(new THREE.ShapeGeometry(fs, 16), new THREE.MeshBasicMaterial({ color: INK, side: THREE.DoubleSide })); fo2.scale.set(1.02, 1.4, 1); fo2.position.set(0.001, 0, -0.0002); fol.add(fo2);
  add(BROTO, new THREE.Mesh(cil(0.0006, 0.0008, 0.009, 6), toon('#7ab84a')), 0, 0.0045, 0, 0.0003);
  for (const s of [-1, 1]) add(BROTO, new THREE.Mesh(elipG(0.0028, 0.001, 0.0017), toon('#8ac85a')), s * 0.0024, 0.0095, 0, 0.0003); }
BROTO.visible = false;
// as duas coisas da "duas" (14): a TROUXINHA de sementes e a TIGELINHA de massa, numa pedra chata ao lado de Jesus
const PEDRA14 = new THREE.Group(); scene.add(PEDRA14);
const TIGELA = new THREE.Group();
// [v100 rev] o SAQUINHO de pano (desenho 2D de toon2.desenhaSaco, já aprovado: corpo torto, dobras, boca franzida e amarrada com cordão; k = 0,45: nada de moeda na boca)
const SACO14 = mkAdereco(300, 270, g => desenhaSaco(g, 150, 22, 1, 0.45, 'apoiado'), 0.00095);
{ add(PEDRA14, new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 0.30, 9), pedraMat[2]), 0, 0.15, 0, 0.025);
  PEDRA14.add(TIGELA); add(TIGELA, new THREE.Mesh(new THREE.LatheGeometry([[0.05, 0], [0.1, 0.015], [0.125, 0.08], [0.115, 0.08], [0.09, 0.02], [0, 0.02]].map(([x, y]) => new THREE.Vector2(x, y)), 20), toon('#b8743a', { side: THREE.DoubleSide })), 0, 0, 0, 0.008);
  add(TIGELA, new THREE.Mesh(elipG(0.105, 0.06, 0.105), toon('#f0dcae')), 0, 0.075, 0, 0.008);
  TIGELA.position.set(0.2, 0.30, 0.06); }
PEDRA14.visible = false;
// ═════════ [105] LUGARES NOVOS (distantes no mundo: um chão nunca invade o outro) ═════════
const TX = -900, HX = 1600;
const COLUNAS = [];   // (não há colunas nesta história; a checagem herdada de 100/101 fica de pé)
// ——— o QUARTO do servo, dentro da casa do centurião (x = −900): chão de terra batida com o tapete, paredes de REBOCO claro (altas: nada de céu, regra 89),
//     a lamparina num suporte (luz prática QUENTE, apagada no plano da cura: regra 87) ———
const CAMA_P = V3(TX, 0, -0.6);   // o ponto do chão onde o catre está desenhado
const LAMP_T = V3(TX - 2.1, 1.05, -2.1);
{ add(scene, new THREE.Mesh(box(12, 0.06, 12), toon('#ffffff', { map: terraTx('#a88a64', 6) })), TX, 0, 0, 0);
  const tapete = textura('#8a3a34', g => { g.strokeStyle = '#e8c070'; g.lineWidth = 16; g.strokeRect(24, 24, 464, 464); g.strokeStyle = '#2f5a8a'; g.lineWidth = 10; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(60, 90 + i * 84); g.lineTo(452, 90 + i * 84); g.stroke(); } }, 1);
  const tp = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.4), toon('#ffffff', { map: tapete, polygonOffset: true, polygonOffsetFactor: -2 })); tp.rotation.x = -Math.PI / 2; tp.position.set(TX, 0.035, -0.5); scene.add(tp);
  const reboco = textura('#e4c8a0', g => { for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,220' : '150,110,70'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(10, 4.4, 0.2), toon('#ffffff', { map: reboco })), TX, 2.2, -3.0, 0.03);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.2, 4.4, 8), toon('#ffffff', { map: reboco })), TX + s * 3.6, 2.2, 0.6, 0.03);
{ const LG = new THREE.Group(); LG.visible = false; scene.add(LG);   // [revisão v111 · regra 68] a prateleira e a lamparina de 105 saem do quarto (cortadas na borda dos planos 02/03/20/21)
  add(LG, new THREE.Mesh(cil(0.05, 0.07, 1.0, 10), toon('#7a5434')), LAMP_T.x, 0.5, LAMP_T.z, 0.012);   // o suporte
  add(LG, new THREE.Mesh(elipG(0.13, 0.05, 0.08), toon('#b8743a')), LAMP_T.x, 1.02, LAMP_T.z, 0.012);
  add(LG, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 12), new THREE.MeshBasicMaterial({ color: '#ffb83a' })), LAMP_T.x + 0.1, 1.11, LAMP_T.z, 0); } }
// ═════════ [084 · regras 1/2/53/57/178] o CATRE em 2D (CAMA2D de 084/101, já aprovado), no traço e na paleta dos cartões, visto do alto em 3/4: o estrado de madeira,
//   o colchão, o travesseiro, a coberta azul sobre as pernas e o TRONCO do SERVO desenhado pelo drawRobed, que gira em torno do QUADRIL (deitado −84° → sentado 0°);
//   no banquinho ao lado, uma JARRA de barro e uma tigela (marcadores de quem está de cama; nada de ferida, nada de sangue) ═════════
const CAMA_OFF = canvas(1600, 2000), CAMA_PX = 0.0008;
function desenhaCama(g, est) { const { th, p } = est, W2 = 2600, H2 = 2200;
  g.clearRect(0, 0, W2, H2); g.lineJoin = 'round';
  const leito = () => { g.beginPath(); g.moveTo(140, 1240); g.lineTo(2460, 1240); g.lineTo(2380, 1760); g.lineTo(220, 1760); g.closePath(); };
  g.beginPath(); g.moveTo(220, 1760); g.lineTo(2380, 1760); g.lineTo(2380, 1900); g.lineTo(220, 1900); g.closePath(); g.fillStyle = '#9a6a3a'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();
  for (const x of [300, 2300]) { g.beginPath(); g.roundRect(x - 50, 1900, 100, 150, 20); g.fillStyle = '#7a4e28'; g.fill(); g.stroke(); }
  g.beginPath(); g.roundRect(60, 1000, 200, 880, 40); g.fillStyle = '#8a5a30'; g.fill(); g.stroke();   // a cabeceira de madeira (à esquerda)
  leito(); g.fillStyle = '#f4ecdc'; g.fill(); g.stroke();
  // [105 revisão · v106] o travesseiro CREME, com volume (o laranja-avermelhado #c8603a lia como mancha de SANGUE no lençol quando o servo se sentava)
  g.beginPath(); g.ellipse(470, 1430, 230, 120, 0, 0, 7);
  if (TESTE === 'travesseiroVermelho') g.fillStyle = '#c8603a'; else { const gr = g.createRadialGradient(420, 1385, 20, 470, 1430, 250); gr.addColorStop(0, '#fffaf0'); gr.addColorStop(0.55, '#f3e6cc'); gr.addColorStop(1, '#d9c6a0'); g.fillStyle = gr; }
  g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(140,112,70,.5)'; g.lineWidth = 8; g.beginPath(); g.moveTo(300, 1470); g.quadraticCurveTo(470, 1500, 640, 1462); g.stroke();   // a dobra de baixo (volume)
  g.beginPath(); g.moveTo(340, 1395); g.quadraticCurveTo(380, 1420, 360, 1450); g.stroke();
  const o = CAMA_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, 1600, 2000); o.scale(2, 2); o.translate(100, 0); drawRobed(o, { ...p, semSombra: true }, ELENCO.filha); o.setTransform(1, 0, 0, 1, 0, 0);
  g.save(); g.translate(1330, 1500); g.rotate(th); g.beginPath(); g.rect(-900, -1500, 1800, 1500 + 40); g.clip(); g.drawImage(CAMA_OFF, -800, -1400); g.restore();
  g.beginPath(); g.moveTo(1210, 1330); g.quadraticCurveTo(1800, 1230, 2380, 1300); g.lineTo(2330, 1730); g.quadraticCurveTo(1800, 1800, 1200, 1720); g.quadraticCurveTo(1130, 1530, 1210, 1330); g.closePath();
  g.fillStyle = '#3a5aa8'; g.fill(); g.lineWidth = 16; g.strokeStyle = INK; g.stroke();   // a coberta sobre as pernas, com dobras
  g.strokeStyle = 'rgba(20,30,70,.45)'; g.lineWidth = 10; for (const [a, b] of [[1450, 1350], [1780, 1320], [2080, 1330]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a + 60, 1520, a + 20, 1700); g.stroke(); }
  g.fillStyle = '#e8b830'; g.fillRect(1230, 1700, 1100, 22);
  // o BANQUINHO na frente, à esquerda, com a JARRA de barro e a tigela (sem letra nenhuma)
  g.beginPath(); g.roundRect(250, 2010, 46, 150, 12); g.fillStyle = '#7a4e28'; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.roundRect(544, 2010, 46, 150, 12); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(420, 2000, 230, 50, 0, 0, 7); g.fillStyle = '#9a6a3a'; g.fill(); g.lineWidth = 14; g.stroke();
  g.beginPath(); g.moveTo(300, 1990); g.quadraticCurveTo(250, 1890, 300, 1830); g.lineTo(290, 1790); g.lineTo(370, 1790); g.lineTo(360, 1830); g.quadraticCurveTo(410, 1890, 360, 1990); g.closePath();
  g.fillStyle = '#b0814e'; g.fill(); g.lineWidth = 14; g.strokeStyle = INK; g.stroke();   // a jarra (barro pardo, nada de vermelho junto da cama)
  g.beginPath(); g.moveTo(440, 1960); g.quadraticCurveTo(510, 2010, 580, 1960); g.closePath(); g.fillStyle = '#b8885a'; g.fill(); g.lineWidth = 12; g.stroke(); }   // a tigela
const CAMA2D = mkAdereco(2600, 2200, desenhaCama, CAMA_PX);
// o ponto (u, v) do DESENHO do cartão, dentro da cama desenhada, para o ângulo do tronco th (px da cama)
const camaPx = (u, v, th) => { const ox = 2 * (u + 100) - 800, oy = 2 * v - 1400; return [1330 + ox * Math.cos(th) - oy * Math.sin(th), 1500 + ox * Math.sin(th) + oy * Math.cos(th)]; };
let _cama = null;
function catre(est, luzc) { const A = CAMA2D, key = JSON.stringify([+est.th.toFixed(3), est.p.e, est.p.blink, +(est.p.look || 0).toFixed(2), +(est.p.armL || 0).toFixed(3), +(est.p.armR || 0).toFixed(3), +(est.p.bendL || 0).toFixed(3), +(est.p.bendR || 0).toFixed(3), !!est.p.manchas, +(est.p.suorTesta || 0).toFixed(2)]);
  if (A.key !== key) { A.g.clearRect(0, 0, 2600, 2200); A.desenha(A.g, est); A.t.needsUpdate = true; A.key = key; }
  const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), C = CAMA_P.clone().addScaledVector(U0, A.hpx / 2 * A.pxm);   // a borda de baixo do desenho encosta no chão
  A.m.visible = true; A.m.position.copy(C); A.m.quaternion.copy(cam.quaternion); A.m.material.color.set(luzc); A.m.updateMatrixWorld(); _cama = { th: est.th, p: est.p }; }
// o PEITO do servo desenhado no catre, no mundo (o destino da luz da cura)
const peitoCama = () => { const [x, y] = camaPx(300, 560, _cama.th); return ptAdereco(CAMA2D, x, y); };
// o brilho da CURA atrás do peito desenhado no catre (atrás do plano do desenho: sai pelas bordas do tronco; a cor do desenho nunca muda: regra 194)
let _brilhoCama = false;
function brilhoCama(kk) { if (kk <= 0.01 || !_cama) return; const P = atras(peitoCama(), 0.08);
  glowT('q', P.x, P.y, P.z, 0.75, 0.9 * kk, 0.8); glowT('q', P.x, P.y - 0.05, P.z, 1.1, 0.45 * kk, 1.1); if (kk > 0.25) _brilhoCama = true; }
// ——— a CASA DO CENTURIÃO em Cafarnaum (x = 1600), de dia: o chão de terra batida, a casa grande de barro claro com a PORTA (vão escuro), oliveiras, arbustos,
//     a muralha da cidade e os morros ao fundo (o visual da aldeia de 087/099) ———
const CASA_C = [HX - 0.6, -3.6, 9.0, 2.9, 4.2, '#ead6b0'];   // (x, z, largura, altura, fundo, cor): a frente em z = −1,5
const PORTA_C = V3(HX - 2.3, 0, -1.48);
const TORRES_HON = new URLSearchParams(location.search).get('teste') === 'arestaTorre';
const MURO_L = 130;   // [revisão v111 3 · regra 109] a muralha LONGA (as pontas fora de todo quadro)   // [115 · revisão 1] sem o caso muroPonta (o 09 da 110 não existe aqui): o código dele saiu
//   // [110 · regra 109] a muralha de Tiro SEM as torres (as quinas atravessavam as cabeças); só o caso de teste as devolve
{ add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: terraTx('#d8bc88', 12) })), HX, 0, -6, 0);
  { const [x, z, w, h, d, c] = CASA_C; add(scene, new THREE.Mesh(box(w, h, d), toon(c)), x, h / 2, z, 0.04); add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03); }   // [revisão v111 · regra 68] a casa da cananeia SEM as janelas pintadas (a fatia de janela na borda do 22)
  add(scene, new THREE.Mesh(box(1.3, 2.3, 0.05), new THREE.MeshBasicMaterial({ color: '#3a2418' })), PORTA_C.x, 1.15, PORTA_C.z, 0);
  add(scene, new THREE.Mesh(box(1.6, 0.16, 0.2), toon('#8a5a34')), PORTA_C.x, 2.36, PORTA_C.z + 0.05, 0.02);   // a verga de madeira
  morros(HX, -80, 6, 170); cidade(TORRES_HON ? HX + 4 : HX - 12, -30, 1.0, MURO_L, TORRES_HON, TORRES_HON);   // [revisão v111] o portão em HX − 12 (longe da rua), a muralha mais longa
  oliveira(HX - 10.5, -4.0, 1.05); oliveira(HX + 14.0, -6.0, 1.1); arbusto(HX + 5.2, -1.2, 1.1); arbusto(HX - 6.6, -1.0, 1.0); }
// a praça de Jerusalém de 101 vira a rua de Cafarnaum (a MURALHA ao fundo, de 085)
const TORRES_ON = new URLSearchParams(location.search).get('teste') === 'arestaTorre';   // [2ª revisão v108 · regra 109] a muralha SEM as torres e sem as casas por cima (as quinas delas atravessavam as cabeças em quase todos os planos da praça); só o caso de teste as devolve
cidade(AX, -26, 1.0, 40, TORRES_ON, TORRES_ON);
// ═════════ [107] a PRAÇA DO MERCADO em Jerusalém (x = 800, a praça de 085/099/101 com a MURALHA ao fundo): a FONTE de pedra (o bico de onde a ÁGUA cai na pia),
//   a BANCA do vendedor (leite, vinho e pão, de graça) e a BANCA do mercador (vasos enfeitados e VAZIOS: "o que não resolve") ═════════
const FX = AX + 2.6, FZ = -2.7;                  // a parede da fonte (frente em z = FZ + 0.225)
const PIA = V3(FX, 0, -2.05), PIA_H = 0.62;      // a pia de pedra (1,8 × 0,62 × 0,8): a frente em z = −1,65
const BICO = V3(FX - 0.40, 1.30, -1.98);         // a ponta do bico: a água cai daqui
const VC = V3(AX - 2.55, 0, -2.0), VC_H = 0.95;  // a banca do VENDEDOR (frente em z = −1,7)
const MC = V3(AX + 6.6, 0, -2.0), MC_H = 0.95;   // a banca do MERCADOR
const LEITE = V3(VC.x - 0.38, VC_H, VC.z + 0.08);   // a tigela de LEITE na banca (do lado do vendedor)
const FONTE = new THREE.Group(); scene.add(FONTE);
const aguaMat = toon('#4aa8ec', { emissive: new THREE.Color('#2a78c8'), emissiveIntensity: 0.25 });
const aguaTx = textura('#58b2f0', g => { for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(230,248,255,${.25 + rnd(i) * .35})`; g.lineWidth = 5 + rnd(i * 3) * 6; g.beginPath(); const y = rnd(i * 7) * 512, x = rnd(i * 11) * 512; g.ellipse(x, y, 30 + rnd(i) * 60, 8 + rnd(i * 5) * 10, 0, 0, 7); g.stroke(); } }, 1);
{ const pedra = toon('#ffffff', { map: pedraTx });
  OBST.push({ m: add(FONTE, new THREE.Mesh(box(2.6, 1.9, 0.45), pedra), FX, 0.95, FZ, 0.03), o: 'parede da fonte' });   // a parede de pedra da fonte
  add(FONTE, new THREE.Mesh(box(2.8, 0.18, 0.6), toon('#c8b496')), FX, 1.99, FZ, 0.025);              // o capitel
  const pia = add(FONTE, new THREE.Mesh(box(1.8, PIA_H, 0.8), pedra), PIA.x, PIA_H / 2, PIA.z, 0.03);  // a PIA
  OBST.push({ m: pia, o: 'pia da fonte' });
  const agua = new THREE.Mesh(box(1.62, 0.03, 0.62), toon('#ffffff', { map: aguaTx, emissive: new THREE.Color('#2a6ab0'), emissiveIntensity: 0.18 }));
  agua.position.set(PIA.x, PIA_H + 0.005, PIA.z); FONTE.add(agua);                                     // a água da pia, até a borda (com ondinhas claras)
  for (const [w, d, dx, dz] of [[1.8, 0.09, 0, 0.355], [1.8, 0.09, 0, -0.355], [0.09, 0.8, 0.855, 0], [0.09, 0.8, -0.855, 0]]) add(FONTE, new THREE.Mesh(box(w, 0.07, d), toon('#c8b496')), PIA.x + dx, PIA_H + 0.035, PIA.z + dz, 0.012);   // a borda da pia
  const bico = new THREE.Mesh(cil(0.055, 0.07, 0.72, 12), toon('#9c8468')); bico.rotation.x = Math.PI / 2; add(FONTE, bico, BICO.x, BICO.y, FZ + 0.225 + 0.33, 0.012);   // o BICO de pedra
  add(FONTE, new THREE.Mesh(esfera(0.13, 14, 10), toon('#b89c7a')), BICO.x, BICO.y, FZ + 0.24, 0.012); }
// o JATO: um fio d'água contínuo do bico até a pia (ou até a MÃO em concha de quem enche, regra 98: a ponta do jato nunca aparece — termina atrás da mão)
const JATO = new THREE.Group(); FONTE.add(JATO);
const JATO_M = add(JATO, new THREE.Mesh(cil(0.045, 0.045, 1, 12), aguaMat), 0, 0, 0, 0.012);
const JATO_C = add(JATO, new THREE.Mesh(cil(0.014, 0.014, 1, 8), new THREE.MeshBasicMaterial({ color: '#e8f8ff' })), 0.014, 0, 0.04, 0);   // o brilho claro do fio
const RESPINGO = Array.from({ length: 6 }, () => add(FONTE, new THREE.Mesh(esfera(0.022, 8, 6), aguaMat), 0, -9, 0, 0.005));
const ANEL = add(FONTE, new THREE.Mesh(new THREE.RingGeometry(0.06, 0.085, 24), new THREE.MeshBasicMaterial({ color: '#e8f8ff', transparent: true, opacity: 0.8, side: THREE.DoubleSide })), 0, 0, 0, 0); ANEL.rotation.x = -Math.PI / 2;
let _jato = null;   // AUDIT: onde o jato termina neste quadro
function jatoAte(P, t, naPia = true) {   // o fio do bico até P; respingos e o anel só quando cai na pia
  const A = BICO.clone().add(V3(0, -0.06, 0)), L = A.distanceTo(P); JATO.visible = true;
  JATO.position.copy(A.clone().lerp(P, 0.5)); JATO.scale.set(0.6, L, 0.6);   /* [revisão v108] o fio mais FINO (o grosso lia como copo na palma) */ JATO.lookAt(P); JATO.rotateX(Math.PI / 2);
  _jato = { A, P: P.clone(), naPia };
  RESPINGO.forEach((m, i) => { const k = ((t * 2.4 + i / RESPINGO.length) % 1), sd = i % 2 ? 1 : -1; m.visible = naPia; m.position.set(P.x + sd * (0.04 + 0.12 * k), PIA_H + 0.02 + 0.10 * Math.sin(Math.PI * k), P.z + (i % 3 - 1) * 0.04); });
  ANEL.visible = naPia; ANEL.position.set(P.x, PIA_H + 0.025, P.z); ANEL.scale.setScalar(1 + 1.2 * ((t * 1.8) % 1)); ANEL.material.opacity = 0.8 * (1 - (t * 1.8) % 1); }
// as GOTAS que transbordam da mão em concha (só descem, da borda da mão até a pia: regras 12/98/164)
const GOTA_M = Array.from({ length: 5 }, () => add(scene, new THREE.Mesh(esfera(0.02, 8, 6), aguaMat), 0, -9, 0, 0.005));
let _gotasMao = [];
function transborda(P, t, o = 1, yFim = 0.04) { _gotasMao = []; GOTA_M.forEach((m, i) => { const k = (t * 2.2 + i / GOTA_M.length) % 1, sd = i % 2 ? 1 : -1; if (o <= 0.05) { m.visible = false; return; }
  m.visible = true; m.position.set(P.x + sd * 0.055, P.y - 0.03 - k * (P.y - yFim - 0.03), P.z); _gotasMao.push(m.position.clone()); }); }
// a POÇA na concha (a água vista DENTRO da mão: uma elipse azul na frente do cartão, presa à palma neste quadro)
const POCA_MAO = add(scene, new THREE.Mesh(new THREE.CircleGeometry(0.05, 20), new THREE.MeshBasicMaterial({ color: '#58b2f0' })), 0, -9, 0, 0); POCA_MAO.scale.set(1, 0.38, 1); POCA_MAO.renderOrder = 3;
// ——— as BANCAS: balcão de madeira com pano listrado; o do vendedor com a TIGELA DE LEITE, a JARRA de vinho (boca escura) e os PÃES; o do mercador com VASOS enfeitados e vazios ———
const BANCAS = new THREE.Group(); scene.add(BANCAS);
function banca(C, H, cor1, cor2) { const mad = toon('#8a5a34'), pano = textura(cor1, g => { g.fillStyle = cor2; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 30, 512); }, 2);
  const corpo = add(BANCAS, new THREE.Mesh(box(1.5, H - 0.06, 0.6), toon('#ffffff', { map: pano })), C.x, (H - 0.06) / 2, C.z, 0.02);
  add(BANCAS, new THREE.Mesh(box(1.62, 0.06, 0.7), mad), C.x, H - 0.03, C.z, 0.015);
  OBST.push({ m: corpo, o: 'banca' }); }
banca(VC, VC_H, '#e8d8b0', '#c8843a'); banca(MC, MC_H, '#d84a7a', '#f2c230');
// o LEITE: tigela de barro larga com o leite BRANCO à vista (a boca virada para cima; a câmera vê de cima o disco branco)
const TIG_LEITE = new THREE.Group(); BANCAS.add(TIG_LEITE); TIG_LEITE.position.copy(LEITE);
{ const perfil = [[0.05, 0], [0.13, 0.01], [0.19, 0.06], [0.215, 0.13], [0.22, 0.15], [0.20, 0.15], [0.19, 0.08], [0.12, 0.03], [0, 0.03]].map(([x, y]) => new THREE.Vector2(x, y));
  add(TIG_LEITE, new THREE.Mesh(new THREE.LatheGeometry(perfil, 28), toon('#b8743a', { side: THREE.DoubleSide })), 0, 0, 0, 0.012);
  add(TIG_LEITE, new THREE.Mesh(cil(0.198, 0.198, 0.012, 28), new THREE.MeshBasicMaterial({ color: '#fbf8f0' })), 0, 0.135, 0, 0.006); }
// a JARRA de vinho (barro, boca larga com o vinho ESCURO à vista) e os PÃES (achatados, dourado-castanhos, com cortes: regra 137)
const JARRA_V = new THREE.Group(); BANCAS.add(JARRA_V); JARRA_V.position.set(VC.x + 0.12, VC_H, VC.z - 0.02);
{ const perfil = [[0.0, 0], [0.11, 0.0], [0.15, 0.08], [0.16, 0.18], [0.12, 0.30], [0.10, 0.34], [0.115, 0.37], [0.10, 0.37], [0.085, 0.34]].map(([x, y]) => new THREE.Vector2(x, y));
  add(JARRA_V, new THREE.Mesh(new THREE.LatheGeometry(perfil, 24), toon('#c0703a', { side: THREE.DoubleSide })), 0, 0, 0, 0.012);
  add(JARRA_V, new THREE.Mesh(cil(0.088, 0.088, 0.01, 20), new THREE.MeshBasicMaterial({ color: '#4a1a3a' })), 0, 0.345, 0, 0.004); }
const PAES = [[0.48, 0.05], [0.62, -0.12], [0.34, -0.14]].map(([dx, dz], i) => { const G = new THREE.Group(); BANCAS.add(G); G.position.set(VC.x + dx, VC_H + 0.045, VC.z + dz); G.rotation.y = i * 0.7;
  add(G, new THREE.Mesh(elipG(0.15, 0.06, 0.11, 16, 10), toon('#c8843a')), 0, 0, 0, 0.01);
  for (const s of [-1, 0, 1]) add(G, new THREE.Mesh(box(0.025, 0.012, 0.13), toon('#f0d090')), s * 0.06, 0.055, 0, 0); return G; });
// os VASOS do mercador: enfeitados (listras vivas), BOCA aberta e vazia (sem nada dentro)
{ [[-0.5, 0.0, '#2fa8a0', 0.36], [-0.05, -0.1, '#e05a8a', 0.44], [0.42, 0.02, '#f2c230', 0.32]].forEach(([dx, dz, c, h]) => {
  const perfil = [[0, 0], [0.09, 0], [0.13, h * 0.35], [0.1, h * 0.8], [0.07, h], [0.085, h * 1.04], [0.065, h * 1.04], [0.055, h]].map(([x, y]) => new THREE.Vector2(x, y));
  const m = add(BANCAS, new THREE.Mesh(new THREE.LatheGeometry(perfil, 22), toon(c, { side: THREE.DoubleSide })), MC.x + dx, MC_H, MC.z + dz, 0.01);
  add(BANCAS, new THREE.Mesh(cil(0.06, 0.06, 0.006, 16), new THREE.MeshBasicMaterial({ color: '#2a1a12' })), MC.x + dx, MC_H + h * 1.03, MC.z + dz, 0); }); }
// as MOEDAS (3D, ouro com contorno): caem da palma de quem paga até a concha de quem recebe ("gastando dinheiro"); a da frente é o _dar
const MOEDAS3 = Array.from({ length: 3 }, () => { const m = add(scene, new THREE.Mesh(cil(0.032, 0.032, 0.008, 18), toon('#f2c230', { emissive: new THREE.Color('#8a6a10'), emissiveIntensity: 0.2 })), 0, -9, 0, 0.006); return m; });
const MOEDA_LEAD = new THREE.Object3D(); scene.add(MOEDA_LEAD);
// ——— [110] ELENCO: JESUS (o visual de 087/099/105), a CANANEIA (o manto PÚRPURA de Tiro, véu laranja, cílios: estrangeira e mãe), a FILHA (menina de túnica amarela,
//     cabelo comprido; acamada no catre 2D e, curada, de pé na porta), e os DOIS DISCÍPULOS (d1 de azul com barba curta; d4 de ferrugem, sem barba).
//     Os cartões de 105/107 ficam definidos (a auditoria herdada os conhece) e nunca aparecem ———
const ELENCO = {
  // [115] o PASTOR da parábola (túnica marrom, faixa clara, barba CURTA: a mão nos pés da ovelha fica longe dela, regra 199), os FARISEUS/ESCRIBAS (turbante, manto
  //   escuro com barra dourada), os PUBLICANOS e a "gente julgada" (roupas simples) e os VIZINHOS do pastor (a festa)
  pastor: { pele: '#c99a72', manto: '#8a6236', faixa: '#efe0b8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  far1: { pele: '#d9a87e', manto: '#2e4a86', barra: '#e8c050', faixa: '#e8c050', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418', turbante: '#f2ead8', turbante2: '#2e4a86' },
  far2: { pele: '#c99a72', manto: '#6a2a5a', barra: '#e8c050', faixa: '#e8c050', cabelo: '#2a1d16', estilo: 'curto', barba: '#d8d4cc', turbante: '#f2ead8', turbante2: '#6a2a5a', rugas: true },
  far3: { pele: '#e2b48c', manto: '#2f6a5a', barra: '#e8c050', faixa: '#e8c050', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418', turbante: '#f2ead8', turbante2: '#2f6a5a' },
  pub1: { pele: '#d0a07a', manto: '#c8843a', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'curto' },
  pub2: { pele: '#b98a62', manto: '#7a8a3a', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  mul1: { pele: '#c99a72', manto: '#c0504a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b860', cilios: true },
  viz1: { pele: '#d0a07a', manto: '#3d6fa6', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', capuz: '#e6d6b4', cilios: true },
  viz2: { pele: '#b98a62', manto: '#c86a2a', faixa: '#5a3420', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  viz3: { pele: '#e2b48c', manto: '#8a4a8a', faixa: '#efe0b8', cabelo: '#6a3a1a', estilo: 'curto' },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  cana: { pele: '#c08a62', manto: '#7a2f78', barra: '#f2c230', faixa: '#f2c230', cabelo: '#1e1612', estilo: 'longo', capuz: '#e8823a', cilios: true },
  filha: { pele: '#c08a62', manto: '#f2d68a', faixa: '#7a2f78', cabelo: '#1e1612', estilo: 'longo', cilios: true },
  d1: { pele: '#d9a87e', manto: '#4f78b0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  d4: { pele: '#b98a62', manto: '#b8642e', faixa: '#e8dcc0', cabelo: '#1e1612', estilo: 'curto' },
  isaias: { pele: '#d9a87e', manto: '#3a6a9a', barra: '#e6d3b0', faixa: '#8a5a2a', cabelo: '#3a2418', estilo: 'curto' },
  homem: { pele: '#c99a72', manto: '#2f8a86', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  vend: { pele: '#b98a62', manto: '#5a3e96', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto', turbante: '#f2ead8', turbante2: '#5a3e96' },
  merc: { pele: '#e2b48c', manto: '#8a3a6a', barra: '#f2c230', faixa: '#f2c230', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  centuriao: { pele: '#d9a47a', manto: '#b8402e', barra: '#e8c050', faixa: '#5a3420', capa: '#7a1e2a', capacete: '#d8b048', penacho: '#c0302a', cabelo: '#2a1d16', estilo: 'curto' },
  servo: { pele: '#c99a72', manto: '#e6d8b8', faixa: '#8a6a40', cabelo: '#2a1d16', estilo: 'curto' },
  s1: { pele: '#e2b48c', manto: '#a8483a', faixa: '#5a3420', capacete: '#c8a048', penacho: '#c0302a', cabelo: '#3a2418', estilo: 'curto' },
  s2: { pele: '#b98a62', manto: '#a8483a', faixa: '#5a3420', capacete: '#c8a048', penacho: '#c0302a', cabelo: '#1e1612', estilo: 'curto' },
  anc1: { pele: '#d9a87e', manto: '#6a5a8a', faixa: '#e8dcc0', cabelo: '#d8d4cc', estilo: 'curto', barba: '#ece8e0', rugas: true },
  anc2: { pele: '#c99a72', manto: '#4a7a6a', faixa: '#e8d8b0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  am1: { pele: '#d0a07a', manto: '#3d6fa6', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto' },
  am2: { pele: '#b98a62', manto: '#c8843a', faixa: '#5a3420', cabelo: '#1e1612', estilo: 'curto' },
  d2: { pele: '#c99a72', manto: '#b0583a', barra: '#e6d3b0', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'longo' },
  d3: { pele: '#e2b48c', manto: '#5a8a4a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  d5: { pele: '#d0a07a', manto: '#2e4a86', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  velho: { pele: '#d9a87e', manto: '#8a7a5a', faixa: '#e8dcc0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#e4e0d8', rugas: true },
  a1: { pele: '#c99a72', manto: '#c86a4a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b860', cilios: true },
  a2: { pele: '#8a5a3e', manto: '#d8862a', faixa: '#3a2a6a', cabelo: '#141018', estilo: 'curto', barba: '#141018', turbante: '#f2ead8', turbante2: '#c8402a' },
  a3: { pele: '#e2b48c', manto: '#c83a6a', faixa: '#f2c230', cabelo: '#6a3a1a', estilo: 'curto' },
};
const DISC = [];
const HD = { pastor: 2.4, pub1: 2.0, far1: 2.0, far2: 2.0, far3: 1.6, pub2: 1.6, mul1: 1.6, viz1: 1.6, viz2: 1.6, viz3: 1.6, jesus: 2.4, cana: 2.4, filha: 2.0, d1: 2.0, d4: 2.0, isaias: 1.6, homem: 1.6, vend: 1.6, d3: 1.6, d5: 1.6, a1: 1.6 };
// ——— [116] ELENCO NOVO: MARIA (o visual de 019: manto azul, véu azul-escuro, cílios), ISABEL (idosa, de 078: manto vinho, véu creme, cabelo grisalho), a MULHER DO SINAL
//     (o rosto e o véu de Maria, o manto DOURADO de sol), o PODEROSO/RICO (manto púrpura com barra dourada e turbante, sem barba: as mãos longe dela), o HUMILDE/FAMINTO (roupa
//     simples e gasta) e ABRAÃO (idoso, barba branca: a regra 199 vale) ———
Object.assign(ELENCO, {
  maria: { pele: '#e2b48c', manto: '#5a86d0', barra: '#f2e6c8', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#2f5aa8', cilios: true },
  isabel: { pele: '#d9a87e', manto: '#8a4a6a', barra: '#e8c060', faixa: '#e8c060', cabelo: '#a8a49c', estilo: 'longo', capuz: '#efe4c8', cilios: true, rugas: true },
  mulher: { pele: '#e2b48c', manto: '#f0c24a', barra: '#fff4d0', faixa: '#fff4d0', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#2f5aa8', cilios: true },
  rico: { pele: '#e2b48c', manto: '#7a2f78', barra: '#f2c230', faixa: '#f2c230', cabelo: '#3a2418', estilo: 'curto', turbante: '#f2ead8', turbante2: '#7a2f78' },
  pobre: { pele: '#c99a72', manto: '#cfc6b0', faixa: '#5a3420', cabelo: '#2a1d16', estilo: 'curto' },
  abraao: { pele: '#d9a87e', manto: '#6a5a8a', faixa: '#e8dcc0', cabelo: '#d8d4cc', estilo: 'curto', barba: '#ece8e0', rugas: true },
});
Object.assign(HD, { maria: 2.4, isabel: 2.4, mulher: 2.4, rico: 2.0, pobre: 2.0, abraao: 2.0 });
// [regras 109/120] as quinas verticais de TODAS as casas que aparecem ao ar livre entram na AUDIT da aresta sobre a cabeça (as casas da praça ficam atrás da muralha)
const CASAS_A = [];
// [2ª revisão v108 · regra 109] as TORRES da muralha (2,6 × 6,0 × 2,6 m em AX ± 4,2; z −25,8) e as casas que aparecem POR CIMA do muro (as de cidade(AX, −26)) entram na checagem
//   da aresta sobre a cabeça: a quina da torre terminava no topo da cabeça de d3 o plano 21 inteiro (fio de marionete)
const TORRES_A = [-1, 1].map(sg => [AX + sg * 4.2, -25.8, 2.6, 6.0, 2.6]);
const CASAS_MURO = []; for (let i = 0; i < 7; i++) { const cx = AX + (i - 3) * 3.4 + (rnd(i * 3) - 0.5), h = 4.6 + rnd(i * 7) * 2.2, cz = -26 - (3 + rnd(i * 5) * 4);
  if (Math.abs(cx - AX) < 2.5) continue; CASAS_MURO.push([cx, cz, 2.6, h, 2.4]); }
const PORTAO_A = [AX, -25.28, 2.0, 2.1, 0.06];   // o PORTÃO em arco (vão escuro): os lados VERTICAIS (até 2,3 m, onde começa o arco) também entram
CASAS_A.push(PORTAO_A, ...(TORRES_ON ? [...TORRES_A, ...CASAS_MURO] : []));
const arestaY0 = (c, sz) => CASAS_MURO.includes(c) || (TORRES_A.includes(c) && sz < 0) ? 4.75 : 0;   // as casas por cima do muro e as quinas de TRÁS das torres: só a parte ACIMA das ameias (4,75 m) aparece
// ═════════ [110] LUGARES ═════════
// ——— a RUA da região de Tiro e Sidom (x = 1600, a casa de barro de 105 = a CASA DA CANANEIA, a porta em PORTA_C): a muralha ao fundo SEM torres e SEM as casas por cima
//     (só o portão: regras 109/120), palmeiras e oliveiras longe das cabeças. As quinas da casa, os lados da PORTA e os do PORTÃO entram na checagem da aresta (R1) ———
const PORTA_A = [PORTA_C.x, PORTA_C.z, 1.3, 2.3, 0.05];
const GX_H = TORRES_HON ? HX + 4 : HX - 12;   // (o caso arestaTorre põe o portão e as torres de volta onde eram reprovados)
//   // [revisão v111 · regra 109] o PORTÃO da muralha longe da rua (em HX + 4 o arco escuro ficava atrás das cabeças nos planos 04–11)
const PORTAO_H = [GX_H, -29.28, 2.0, 2.1, 0.06];
const ARCOS_H = [[GX_H, -29.24]];   // [revisão v111] o vão escuro do portão (o retângulo + o arco em z −29,24) entra na AUDIT do arco (A1)
const TORRES_H = [-1, 1].map(sg => [GX_H + sg * 4.2, -29.8, 2.6, 6.0, 2.6]);
const MURO_H = [TORRES_HON ? HX + 4 : HX - 12, -30, MURO_L, 4.75, 1.4];   // [revisão v111 3] a MURALHA (com as ameias) entra nas ARESTAS: as pontas não podem cair sobre cabeça nenhuma
CASAS_A.push(CASA_C, PORTA_A, PORTAO_H, MURO_H, ...(TORRES_HON ? TORRES_H : []));
const RX = HX + 8.0, RZ0 = 0.4;   // o trecho da RUA onde Jesus passa e ela se ajoelha (à direita da casa: nenhuma quina atrás das cabeças)
// ——— o QUARTO (x = −900, de 105): a MESA da casa no canto do fundo à direita (tampo de madeira com a toalha clara caída na frente, o PÃO e a tigela em cima)
//     e o CACHORRINHO da casa; as MIGALHAS caem da BORDA DA MESA até o chão (nunca de boca nenhuma: pedido + regras 12/107) ———
const MESA_Q = V3(TX + 2.3, 0, -2.15), MESA_QH = 0.74, MESA_QD = 0.66;   // o centro do tampo (1,2 × 0,66 m); a borda da FRENTE em z = MESA_Q.z + 0,33
const MESA_G = new THREE.Group(); scene.add(MESA_G);
{ const mad = toon('#8a5a34'), toalha = textura('#f4ead2', g => { g.strokeStyle = 'rgba(200,120,60,.55)'; g.lineWidth = 14; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 60 + i * 120); g.lineTo(512, 60 + i * 120); g.stroke(); } }, 1);
  add(MESA_G, new THREE.Mesh(box(1.2, 0.06, MESA_QD), mad), MESA_Q.x, MESA_QH - 0.03, MESA_Q.z, 0.02);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(MESA_G, new THREE.Mesh(box(0.07, MESA_QH - 0.06, 0.07), mad), MESA_Q.x + sx * 0.53, (MESA_QH - 0.06) / 2, MESA_Q.z + sz * 0.26, 0.015);
  add(MESA_G, new THREE.Mesh(box(0.9, 0.012, MESA_QD + 0.02), toon('#ffffff', { map: toalha })), MESA_Q.x, MESA_QH + 0.006, MESA_Q.z, 0.008);              // a toalha no tampo
  add(MESA_G, new THREE.Mesh(box(0.9, 0.16, 0.012), toon('#ffffff', { map: toalha })), MESA_Q.x, MESA_QH - 0.07, MESA_Q.z + MESA_QD / 2 + 0.012, 0.008);   // a aba caída na frente
  const pao = new THREE.Group(); MESA_G.add(pao); pao.position.set(MESA_Q.x + 0.12, MESA_QH + 0.05, MESA_Q.z + 0.08); pao.rotation.y = 0.3;   // o PÃO achatado, dourado-castanho, com cortes (regra 137)
  add(pao, new THREE.Mesh(elipG(0.17, 0.06, 0.12, 16, 10), toon('#c8843a')), 0, 0, 0, 0.01);
  for (const s of [-1, 0, 1]) add(pao, new THREE.Mesh(box(0.025, 0.012, 0.14), toon('#f0d090')), s * 0.07, 0.055, 0, 0);
  const tig = [[0.05, 0], [0.11, 0.01], [0.15, 0.06], [0.16, 0.09], [0.14, 0.09], [0.13, 0.05], [0.09, 0.025], [0, 0.025]].map(([x, y]) => new THREE.Vector2(x, y));
  add(MESA_G, new THREE.Mesh(new THREE.LatheGeometry(tig, 22), toon('#b8743a', { side: THREE.DoubleSide })), MESA_Q.x - 0.3, MESA_QH + 0.012, MESA_Q.z - 0.06, 0.01); }
// o CACHORRINHO (fofo: cabeça grande e redonda, focinho claro, olhos com brilho, orelhas caídas, rabinho que abana); ry = 0 olha para +x. come 0..1 = a cabeça desce até o chão
const SOMBRA_C = new THREE.MeshBasicMaterial({ color: '#2a1a10', transparent: true, opacity: 0.25, depthWrite: false });
function mkCachorrinho(cor, claro, escuro) {
  const G = new THREE.Group(); scene.add(G); const c1 = toon(cor), c2 = toon(claro), c3 = toon(escuro), esc = toon('#2a1c18');
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20), SOMBRA_C); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.012; sombra.scale.set(1.05, 0.5, 1); G.add(sombra);
  add(G, new THREE.Mesh(esfera(1, 20, 14), c1), -0.02, 0.36, 0, 0.025).scale.set(0.30, 0.19, 0.19);   // o corpo roliço
  add(G, new THREE.Mesh(esfera(1, 16, 10), c2), 0.04, 0.30, 0, 0).scale.set(0.22, 0.12, 0.16);         // a barriga clara
  const pernas = []; for (const [dx, dz] of [[-0.18, 0.1], [-0.18, -0.1], [0.16, 0.1], [0.16, -0.1]]) { const p = new THREE.Group(); p.position.set(dx, 0.26, dz); G.add(p);
    add(p, new THREE.Mesh(cil(0.055, 0.05, 0.24, 10), c1), 0, -0.12, 0, 0.012); add(p, new THREE.Mesh(esfera(0.062, 12, 10), c2), 0.012, -0.235, 0, 0.008).scale.set(1.2, 0.8, 1.1); pernas.push(p); }
  const N = new THREE.Group(); N.position.set(0.20, 0.46, 0); G.add(N);   // o PESCOÇO (pivô da cabeça)
  const Hd = new THREE.Group(); Hd.position.set(0.10, 0.08, 0); N.add(Hd);
  add(Hd, new THREE.Mesh(esfera(0.19, 20, 16), c1), 0, 0, 0, 0.016);
  add(Hd, new THREE.Mesh(esfera(1, 16, 12), c2), 0.15, -0.06, 0, 0.012).scale.set(0.10, 0.075, 0.095);   // o focinho claro
  add(Hd, new THREE.Mesh(esfera(0.034, 10, 8), esc), 0.245, -0.035, 0, 0.006);                                // o nariz
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 12, 10), c3), -0.09, -0.02, s * 0.15, 0.01); o.scale.set(0.06, 0.13, 0.035); o.rotation.x = s * 0.3;   // a orelha CAÍDA
    add(Hd, new THREE.Mesh(esfera(0.045, 12, 10), new THREE.MeshBasicMaterial({ color: '#fff6e0' })), 0.145, 0.06, s * 0.095, 0.006);   // o olho (branco)
    add(Hd, new THREE.Mesh(esfera(0.03, 10, 8), new THREE.MeshBasicMaterial({ color: INK })), 0.17, 0.065, s * 0.1, 0);              // a pupila
    add(Hd, new THREE.Mesh(esfera(0.011, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.19, 0.08, s * 0.105, 0); }        // o brilho do olho
  const rabo = new THREE.Group(); rabo.position.set(-0.30, 0.42, 0); G.add(rabo);
  add(rabo, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(-0.08, 0.06, 0), V3(-0.12, 0.14, 0), V3(-0.08, 0.2, 0)]), 12, 0.03, 8, false), c1), 0, 0, 0, 0.01);
  G.visible = false; return { G, N, H: Hd, pernas, rabo }; }
const CAO = mkCachorrinho('#c8945a', '#f6e6c8', '#8a5a34');
const CAO_P = V3(MESA_Q.x - 0.24, 0, MESA_Q.z + 0.44), CAO_S = 0.62;   // no chão, junto da borda da mesa (o tampo por cima dele), de PERFIL para a câmera do insert (regra 186)
let _cao = null;   // AUDIT: o cachorrinho neste quadro ({ boca, come })
// come 0..1: a cabeça desce até o chão (comendo); mord = a mordiscada (0..1); olha = a cabeça erguida para a mesa
function cachorrinho(t, ry, come = 0, olha = 0, passo = 0) { const C = CAO; C.G.visible = true; C.G.position.copy(CAO_P); C.G.position.x += 0.16 * Math.cos(ry) * passo; C.G.position.z -= 0.16 * Math.sin(ry) * passo;   // passo 0..1: um passinho de 16 cm até as migalhas
  const trota = passo > 0.01 && passo < 0.99; C.pernas.forEach((p, i) => p.rotation.set(0, 0, trota ? 0.45 * Math.sin(t * 22 + (i === 0 || i === 3 ? 0 : Math.PI)) : 0)); C.G.rotation.set(0, ry, 0); C.G.scale.setScalar(CAO_S);
  const mord = come > 0.95 ? 0.5 + 0.5 * Math.sin(t * 13) : 0;
  C.N.rotation.set(0, 0, -1.05 * come - 0.08 * mord + 0.35 * olha);   // ao comer o pescoço ESTICA para a frente (o focinho chega às migalhas) C.H.rotation.set(0, 0, 0.25 * come);
  C.rabo.rotation.set(0, Math.sin(t * 11) * 0.45, 0); C.G.updateMatrixWorld(true);
  const boca = C.H.localToWorld(V3(0.24, -0.09, 0)); _cao = { boca, come }; return boca; }
// as MIGALHAS da MESA: cada uma escorrega da borda da frente do tampo e CAI até o chão, na frente do focinho; o cachorrinho come as que já estão no chão (somem sob o focinho)
const MIG_DT = [0, 0.07, 0.11, 0.2, 0.24, 0.33, 0.38, 0.46];   // [revisão v111 3 · regra 35] intervalos DESIGUAIS (nada de colar em fila)
const MIG_MESA = Array.from({ length: 8 }, (_, i) => ({ t0: 45.04 + MIG_DT[i], x: MESA_Q.x + [0.17, 0.30, 0.21, 0.27, 0.19, 0.32, 0.24, 0.28][i], vx: [0, 0.03, -0.01, 0.02, 0, 0.02, 0.01, -0.02][i], dz: 0.03 + 0.14 * rnd(i * 5 + 2), come: 46.9 + i * 0.2 }));   // espalhadas em x e em z, cada uma com um desvio de lado na queda   // todas caem ANTES de ele baixar a cabeça (nada cai junto do focinho)
function migalhasMesa(t, boca) { _migReg = []; MIG_MESA.forEach((g, i) => { const m = MIGALHAS[i], a = t - g.t0; if (a < 0 || t >= g.come) return;
  const zb = MESA_Q.z + MESA_QD / 2 + 0.03, y0 = MESA_QH + 0.025, tq = Math.sqrt((y0 - 0.02) / 4.9), k = Math.min(1, a / tq);
  const y = Math.max(0.02, y0 - 4.9 * a * a), x = g.x + g.vx * k, z = zb + g.dz * k;
  m.visible = true; m.position.set(x, y, z); m.rotation.set(i, i * 2, i * 3); m.userData.o = V3(g.x, y0, zb); m.userData.mesa = true; m.updateMatrixWorld(); _migReg.push(m); }); }
// ═════════ [115] LUGARES NOVOS ═════════
// ——— a MESA na rua (x = RX): Jesus COME com os publicanos (de pé, atrás do tampo: ninguém sentado, regra 196): pães achatados com cortes (regra 137), a tigela, uvas e um jarro ———
const MESA_R = V3(RX + 0.35, 0, 0.95), MESA_RH = 0.78;
const MESA_RG = new THREE.Group(); scene.add(MESA_RG); MESA_RG.visible = false;
{ const mad = toon('#8a5a34'), toalha = textura('#f4ead2', g => { g.strokeStyle = 'rgba(60,110,170,.55)'; g.lineWidth = 14; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 60 + i * 120); g.lineTo(512, 60 + i * 120); g.stroke(); } }, 1);
  add(MESA_RG, new THREE.Mesh(box(1.9, 0.06, 0.7), mad), MESA_R.x, MESA_RH - 0.03, MESA_R.z, 0.02);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(MESA_RG, new THREE.Mesh(box(0.07, MESA_RH - 0.06, 0.07), mad), MESA_R.x + sx * 0.86, (MESA_RH - 0.06) / 2, MESA_R.z + sz * 0.28, 0.015);
  add(MESA_RG, new THREE.Mesh(box(1.5, 0.012, 0.72), toon('#ffffff', { map: toalha })), MESA_R.x, MESA_RH + 0.006, MESA_R.z, 0.008);
  add(MESA_RG, new THREE.Mesh(box(1.5, 0.2, 0.012), toon('#ffffff', { map: toalha })), MESA_R.x, MESA_RH - 0.09, MESA_R.z + 0.37, 0.008);
  for (const [dx, dz, ry] of [[-0.45, 0.05, 0.3], [0.1, -0.08, -0.4], [0.55, 0.08, 0.9]]) { const pao = new THREE.Group(); MESA_RG.add(pao); pao.position.set(MESA_R.x + dx, MESA_RH + 0.05, MESA_R.z + dz); pao.rotation.y = ry;
    add(pao, new THREE.Mesh(elipG(0.15, 0.055, 0.11, 16, 10), toon('#c8843a')), 0, 0, 0, 0.01);
    for (const s of [-1, 0, 1]) add(pao, new THREE.Mesh(box(0.022, 0.012, 0.12), toon('#f0d090')), s * 0.06, 0.05, 0, 0); }
  const tig = [[0.05, 0], [0.11, 0.01], [0.15, 0.06], [0.16, 0.09], [0.14, 0.09], [0.13, 0.05], [0.09, 0.025], [0, 0.025]].map(([x, y]) => new THREE.Vector2(x, y));
  add(MESA_RG, new THREE.Mesh(new THREE.LatheGeometry(tig, 22), toon('#b8743a', { side: THREE.DoubleSide })), MESA_R.x - 0.12, MESA_RH + 0.012, MESA_R.z + 0.12, 0.01);
  for (let i = 0; i < 9; i++) add(MESA_RG, new THREE.Mesh(esfera(0.03, 10, 8), toon('#6a3a7a')), MESA_R.x + 0.32 + (i % 3) * 0.05 + (i > 5 ? 0.02 : 0), MESA_RH + 0.04 + Math.floor(i / 3) * 0.035, MESA_R.z + 0.18 - (i % 2) * 0.04, 0.006);
  add(MESA_RG, new THREE.Mesh(cil(0.07, 0.1, 0.26, 12), toon('#c06a3a')), MESA_R.x - 0.75, MESA_RH + 0.13, MESA_R.z - 0.1, 0.012); }
// ——— o PASTO da parábola (x = PX = −40, no capim do monte de 087, longe das oliveiras dele): o REBANHO, o BARRANCO de pedras onde a ovelha se perde (x ≈ PX − 14)
//     e a CASA do pastor com a dos vizinhos (x ≈ PX + 12). Tudo no tom DOURADO da parábola (moldura: regra 59) ———
const PX = -40;
const PEDRAS_C = V3(PX - 14, 0, -0.6);      // onde a ovelha perdida fica (entre as pedras e o arbusto: presa, sem ferimento)
// [115] a casa LARGA: a parede lisa atrás dele e dos vizinhos no 15/16/17; as quinas e a porta ficam fora do quadro (regras 109/181)
const CASA_P = [PX + 17.85, -6.5, 12.5, 2.7, 2.8, '#e6cfa6'], CASA_V = [PX + 17.2, -4.4, 3.6, 3.0, 3.0, '#e2c69a'];
// [revisão 1 · 6] as PORTAS de verdade (a parede lisa lia como muro): o vão escuro, o BATENTE de madeira (dois montantes e a verga, saltados da parede) e a FOLHA de
//   tábuas entreaberta (girada para fora na dobradiça); a do pastor à direita dele (x = CASA_PP + 1,45) e a dos vizinhos mais à esquerda (o 15b)
const PORTA_P = [PX + 17.45, -5.07, 0.95, 1.6, 0.05], PORTA_V = [PX + 12.4, -5.07, 0.95, 1.6, 0.05];   // [revisão 2 · 6] (e a casa 1,5 m mais comprida à direita: a quina longe da cabeça dele no 17) 0,8 m mais à esquerda: no 15b as duas portas ficam inteiras FORA da moldura   // portas BAIXAS (1,6 m) de casa simples
const BATENTES = [];
function portaBatente([x, z, w, h], abre, lado) { const g = new THREE.Group(); scene.add(g); const mad = toon('#7a5434'), fol = toon('#a8743e'), risca = toon('#6a4426');
  for (const s of [-1, 1]) { add(g, new THREE.Mesh(box(0.13, h + 0.12, 0.16), mad), x + s * (w / 2 + 0.065), (h + 0.12) / 2, z + 0.06, 0.02); BATENTES.push([x + s * (w / 2 + 0.065), z + 0.06, 0.13, h + 0.12, 0.16]); }
  add(g, new THREE.Mesh(box(w + 0.42, 0.16, 0.2), mad), x, h + 0.14, z + 0.07, 0.02); BATENTES.push([x, z + 0.07, w + 0.42, h + 0.22, 0.2]);
  const piv = new THREE.Group(); g.add(piv); piv.position.set(x + lado * w / 2, 0, z + 0.04); piv.rotation.y = lado * abre;   // a dobradiça no montante do lado 'lado'
  add(piv, new THREE.Mesh(box(w * 0.92, h - 0.04, 0.05), fol), -lado * w * 0.46, (h - 0.04) / 2, 0.03, 0.015);
  for (const f of [-0.25, 0, 0.25]) add(piv, new THREE.Mesh(box(0.025, h - 0.12, 0.012), risca), -lado * w * 0.46 + f * w * 0.92, (h - 0.04) / 2, 0.06, 0);
  return g; }
{ for (const [x, z, w, h, d, c] of [CASA_P]) { add(scene, new THREE.Mesh(box(w, h, d), toon('#ffffff', { map: barro })), x, h / 2, z, 0.04); add(scene, new THREE.Mesh(box(w + 0.2, 0.18, d + 0.2), toon('#b8925a')), x, h + 0.09, z, 0.03); }
  for (const [x, z, w, h] of [PORTA_P, PORTA_V]) add(scene, new THREE.Mesh(box(w, h, 0.05), new THREE.MeshBasicMaterial({ color: '#2a1c14' })), x, h / 2, z, 0);   // o vão escuro (a casa por dentro)
  portaBatente(PORTA_P, 1.0, 1); portaBatente(PORTA_V, 0.9, -1);
  CASAS_A.push(CASA_P, PORTA_P, PORTA_V, ...BATENTES);   // [115] só a casa do pastor (a 2ª casa punha quinas atrás das cabeças dos vizinhos: regra 109)
  // o barranco: um morrote de capim atrás das pedras ("montanha"), pedras grandes e arbustos
  const mor = add(scene, new THREE.Mesh(elipG(6.5, 2.6, 4.2, 28, 16), toon('#ffffff', { map: capim('#9aae5a', 4) })), PX - 17.5, -0.4, -6.2, 0);
  rocha(PX - 15.3, -1.5, 0.75, 1, 0.8); rocha(PX - 12.6, -1.9, 0.6, 2, 0.75); rocha(PX - 16.6, -3.4, 0.9, 3, 0.8); rocha(PX - 11.0, -3.8, 0.7, 5, 0.8);
  arbusto(PX - 13.9, -1.75, 1.0); arbusto(PX - 17.8, -2.2, 1.1); arbusto(PX - 10.0, -2.6, 0.9);
  oliveira(PX - 6.5, -9.0, 1.0); oliveira(PX + 6.0, -10.5, 1.1); arbusto(PX + 3.5, -6.5, 1.0); }
// ——— as OVELHAS (de 070, vindas de 043-bom-pastor, aprovadas): lã em nuvem, cara escura, orelhas de lado. [115] carregada = as pernas penduradas para BAIXO (PERNA_C) ———
const PERNA_OV = '#efe4cc', CASCO_OV = '#1e1820';   // [revisão 2 · 1] a perna e o casco da ovelha perdida (no corpo e nas PATAS)
const SOMBRA_MAT = new THREE.MeshBasicMaterial({ color: '#1a1420', transparent: true, opacity: 0.22, depthWrite: false });
function ovelha(la = '#fbf8f0', cara = '#3a3036', perna = cara) {
  const G = new THREE.Group(); scene.add(G);
  const L = toon(la), C = toon(cara), Cp = perna === cara ? C : toon(perna);
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), SOMBRA_MAT); sombra.rotation.x = -Math.PI / 2; sombra.position.y = 0.04; sombra.scale.set(1.1, 0.6, 1); G.add(sombra);
  const corpo = new THREE.Group(); G.add(corpo);
  const tufos = [[0, .56, 0, .3], [-.24, .58, .1, .24], [.22, .6, -.08, .24], [-.08, .76, 0, .25], [.14, .74, .1, .22], [-.3, .54, -.1, .22], [.28, .55, .12, .2], [0, .52, -.16, .22], [-.04, .5, .16, .22]];
  tufos.forEach(([dx, dy, dz, r]) => add(corpo, new THREE.Mesh(nuvem(r), L), dx, dy, dz, 0.018));
  const pernas = [];
  for (const [dx, dz] of [[-.22, .12], [-.22, -.12], [.22, .12], [.22, -.12]]) { const p = new THREE.Group(); p.position.set(dx, 0.38, dz); G.add(p); p.userData.base = [dx, 0.38, dz];
    add(p, new THREE.Mesh(cil(.045, .04, .34, 7), Cp), 0, -0.17, 0, 0.012); add(p, new THREE.Mesh(cil(.05, .055, .06, 8), toon('#1e1820')), 0, -0.34, 0, 0.008); pernas.push(p); }
  const Hd = new THREE.Group(); Hd.position.set(0.36, 0.74, 0); G.add(Hd);
  add(Hd, new THREE.Mesh(esfera(.15, 14, 10), C), 0.08, 0, 0, 0.014).scale.set(1.25, 1.05, .95);
  add(Hd, new THREE.Mesh(nuvem(.11), L), -0.02, 0.14, 0, 0.012);
  for (const s of [-1, 1]) {
    const o = add(Hd, new THREE.Mesh(esfera(1, 10, 8), C), 0.0, 0.04, s * 0.19, 0.012); o.scale.set(0.05, 0.035, 0.11); o.rotation.x = s * 0.35;
    add(Hd, new THREE.Mesh(esfera(.048, 10, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.16, 0.04, s * 0.085, 0.008);
    add(Hd, new THREE.Mesh(esfera(.028, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.195, 0.04, s * 0.1, 0);
    add(Hd, new THREE.Mesh(esfera(.009, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), 0.215, 0.055, s * 0.105, 0);
  }
  add(Hd, new THREE.Mesh(esfera(.03, 8, 6), toon('#d89a9a')), 0.255, -0.06, 0, 0).scale.set(0.6, 0.5, 1.4);
  const rabo = add(G, new THREE.Mesh(nuvem(.08), L), -0.4, 0.62, 0, 0.01);
  G.visible = false; return { G, H: Hd, pernas, corpo, rabo, sombra };
}
// bicho(a, x, z, ry, t, q): q.walk (fase do passo), q.cab (cabeça baixa 0..1: pastando), q.vira, q.s (escala), q.y (altura), q.carrega 0..1 (as pernas penduradas
//   para BAIXO, de perfil: PERNA_C), q.semPernas (as pernas dela somem: nos ombros quem aparece são as PATAS da frente do peito), q.bale 0..1 (a cabeça erguida chamando)
// [revisão 1 · 4] as pernas da ovelha CARREGADA ficam PENDURADAS PARA BAIXO, de perfil (nunca apontadas para a câmera: viravam cilindros pretos de ponta), o par da frente
//   em x +0,30 e o de trás em x −0,55 (fora do contorno do manto, dos dois lados), para as mãos do cartão ficarem desenhadas POR CIMA delas
const PERNA_LEN = 0.37, PERNA_ERGUE = 0.07;   // [r3 · 1] do pivô à sola do casco; quanto o par que avança sobe (local)
const PERNA_C = [0.36, 0.38, 0.05, 0, 0.60, -0.45];   // x da frente, y do pivô, z (o par lado a lado), giro para a frente (0), abertura, x de trás
function bicho(a, x, z, ry, t, q = {}) {
  const { walk = null, cab = 0, vira = 0, s = 1, y = 0, pernas = 0, carrega = 0, bale = 0, semPernas = false } = q;
  a.G.visible = true; a.G.position.set(x, y, z); a.G.rotation.set(0, ry, 0); a.G.scale.setScalar(s); a.sombra.visible = y < 0.05;
  // [r3 · 1] o PASSO em PARES DIAGONAIS (0+3 e 1+2): o par de APOIO varre para trás COM o casco no chão (o corpo desce o que o giro sobe: nunca flutua) e o outro par
  //   avança ERGUIDO; em todo quadro ≥ 2 cascos no chão (na troca, os 4). A sombra fica no chão.
  const th = walk === null ? 0 : Math.sin(walk) * 0.5, desce = walk === null ? 0 : PERNA_LEN * (1 - Math.cos(th));
  a.pernas.forEach((p, i) => { const [bx, by, bz] = p.userData.base, fr = i >= 2, par = i === 0 || i === 3 ? 1 : -1; p.visible = !semPernas;
    const ergue = walk === null ? 0 : PERNA_ERGUE * Math.max(0, par * Math.cos(walk));   // avançando (o giro cresce para a frente) = no ar
    p.position.set(lerp(bx, fr ? PERNA_C[0] : PERNA_C[5], carrega), lerp(by, PERNA_C[1], carrega) - desce + ergue, lerp(bz, i % 2 ? -PERNA_C[2] : PERNA_C[2], carrega));
    p.rotation.set(-PERNA_C[3] * carrega, 0, walk === null ? lerp(pernas * Math.sin(t * 9 + i * 1.7) * 0.25, fr ? PERNA_C[4] : -PERNA_C[4], carrega) : par * th); });
  a.corpo.position.y = -desce;
  a.H.position.set(0.36, 0.74 - desce - 0.18 * cab + 0.06 * bale, 0);
  a.H.rotation.set(0, vira, -0.9 * cab + 0.35 * bale + Math.sin(t * 1.3 + x * 3) * 0.05);
  a.rabo.position.y = 0.62 - desce + Math.sin(t * 7 + x) * 0.015;
  a.G.updateMatrixWorld(true);
}
// a OVELHA PERDIDA (a protagonista: branquinha, a cara um pouco mais clara para ler de longe) e o REBANHO ("cem" / "noventa e nove": manchas de cor variadas, em
//   bolo IRREGULAR, nunca em fila: regra 35)
const OVELHA_P = ovelha('#fffcf4', '#7a6266', PERNA_OV);   // [revisão 2 · 1] as pernas CLARAS em TODOS os planos (08, 12, 13–17): as mesmas das PATAS   // [revisão 1 · 4] a cara MAIS CLARA (a escura de longe virava uma bola preta com um ponto branco)
const REB_N = 34, REB_CORES = ['#fbf8f0', '#f6f0e2', '#fffaf2', '#f2ead8', '#fbf6ea', '#d8b888', '#f6f0e2', '#b8885a', '#fffaf2', '#efe6d2'];
const REBANHO = Array.from({ length: REB_N }, (_, i) => ovelha(REB_CORES[i % REB_CORES.length]));
const REB0 = V3(PX - 1.2, 0, -3.8);   // o centro do rebanho
const REB_S = 0.80;   // [revisão 1] o rebanho e a ovelha perdida (OV_S 0,65) menores: a ovelha carregada passa a ≤ 35% da altura do pastor (o PEGAR de 107 com dono); regra 157: 5% de diferença
// [revisão 1 · 12] o REBANHO em BOLO irregular: cada ovelha virada para um lado qualquer (0–360°), e nenhuma trinca A → B → C com passos iguais (± 20%), virando ≤ 35° e
//   viradas para o mesmo lado (± 35°): a "lagarta" (fila reta ou curva) do v116 não pode nascer (a O3 confere na tela)
const REB_SEMENTES = [0, 1013, 2027, 3041, 4057, 5077, 6089, 7103, 8111, 9127];   // [r3 · 3] as sementes tentadas no sorteio do rebanho
const REB_POS = (() => { const out = []; let i = 0; const dA = (a, b) => Math.abs(((a - b + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
  const lagarta = c => { const all = [...out, c]; for (const A of all) for (const B of all) for (const C of all) { if (A === B || B === C || A === C || (A !== c && B !== c && C !== c)) continue;
      const d1 = Math.hypot(B[0] - A[0], B[1] - A[1]), d2 = Math.hypot(C[0] - B[0], C[1] - B[1]); if (d1 > 1.5 || Math.abs(d2 - d1) > 0.2 * d1) continue;
      if (dA(Math.atan2(B[1] - A[1], B[0] - A[0]), Math.atan2(C[1] - B[1], C[0] - B[0])) > 0.61) continue; if (dA(A[2], B[2]) < 0.61 && dA(B[2], C[2]) < 0.61 && dA(A[2], C[2]) < 0.61) return true; } return false; };
  // [revisão 2 · 7] um BOLO cheio no quadro do 07: cada ovelha sorteada num BOLO de borda irregular (sem arco liso) na TELA do 07 (a câmera do meio do plano) e levada ao chão; sem buraco no meio e
  //   nenhuma COLUNA/fila de 4 alinhadas NA TELA (qualquer lado para onde olhem; perto do fundo as filas de profundidade viram colunas): a O3b confere na tela
  const ax = REB0.x + 0.4, az = REB0.z + 0.6, Cy = 0.6 + 3.35, Cz = az + 8.45, fl = Math.hypot(3.35, 8.45), fy = -3.35 / fl, fz = -8.45 / fl, uy = -fz, uz = fy;
  const tela = (x, z) => { const ry = 0.3 - Cy, rz = z - Cz, dp = ry * fy + rz * fz; return [(x - ax) / (dp * 0.2047) * 540, (ry * uy + rz * uz) / (dp * 0.364) * 960]; };
  const fila4 = c => { const all = [...out, c].map(p => tela(p[0], p[1])), ci = all.length - 1;
    for (let a = 0; a < all.length; a++) for (let d = 0; d < all.length; d++) { if (a === d) continue; const A = all[a], D = all[d], L = Math.hypot(D[0] - A[0], D[1] - A[1]); if (L < 60 || L > 520) continue;
      const ux = (D[0] - A[0]) / L, uy2 = (D[1] - A[1]) / L, em = all.map((B, k) => [k, (B[0] - A[0]) * ux + (B[1] - A[1]) * uy2, Math.abs((B[0] - A[0]) * uy2 - (B[1] - A[1]) * ux)]).filter(([, t, p]) => t >= -1 && t <= L + 1 && p < 0.30 * 95);
      if (em.length >= 4 && em.some(([k]) => k === ci)) return true; } return false; };
  // a LAGARTA da O3 medida na TELA do 07 (a O3 confere na tela; a do chão não basta: a perspectiva encurta as distâncias de profundidade)
  const lagT = c => { const all = [...out, c].map(p => { const s0 = tela(p[0], p[1]), s1 = tela(p[0] + 0.3 * Math.cos(p[2]), p[1] - 0.3 * Math.sin(p[2])); return [s0[0], -s0[1], Math.atan2(-(s1[1] - s0[1]), s1[0] - s0[0])]; }), ci = all.length - 1;
    for (let a = 0; a <= ci; a++) for (let b = 0; b <= ci; b++) for (let d = 0; d <= ci; d++) { if (a === b || b === d || a === d || (a !== ci && b !== ci && d !== ci)) continue; const A = all[a], B = all[b], C = all[d], d1 = Math.hypot(B[0] - A[0], B[1] - A[1]), d2 = Math.hypot(C[0] - B[0], C[1] - B[1]);
      if (d1 > 220 || Math.abs(d2 - d1) > 0.2 * d1) continue; if (dA(Math.atan2(B[1] - A[1], B[0] - A[0]), Math.atan2(C[1] - B[1], C[0] - B[0])) > 0.61) continue; if (dA(A[2], B[2]) < 0.61 && dA(B[2], C[2]) < 0.61 && dA(A[2], C[2]) < 0.61) return true; } return false; };
  // [r3 · 3] a LINHA de 3 com as ovelhas viradas para QUALQUER lado (a O3c), medida na TELA de cada câmera onde o rebanho aparece (07 no começo/meio/fim, 08 e 09), com
  //   folga sobre a O3c (passos iguais ± 17%, virando ≤ 33°, passo até 1,65× a típica do plano): o sorteio já rejeita; o bolo fica (passos desiguais e uma curva)
  const camL = (al, d, dy, fov, tip) => { const c = new THREE.PerspectiveCamera(fov, W / H, 0.05, 900); c.position.set(al[0], al[1] + dy, al[2] + d); c.lookAt(al[0], al[1], al[2]); c.updateMatrixWorld(); return { c, tip }; };
  const a07 = [REB0.x + 0.4, 0.6, REB0.z + 0.6], cams3 = [camL(a07, 8.6, 3.4, 40, 110), camL(a07, 8.45, 3.35, 40, 110), camL(a07, 8.3, 3.3, 40, 110),
    camL([REB0.x - 3.85, 0.45, REB0.z + 2.6], 5.4, 0.55, 38, 110), camL([REB0.x + 0.3, 0.95, REB0.z + 3.2], 7.0, 0.6, 40, 60)];
  const linha3 = c => { const all = [...out, c], ci = all.length - 1;
    for (const { c: cm, tip } of cams3) { const S = all.map(p => { const v = V3(p[0], 0, p[1]).project(cm); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; }), ok = S.map(q => q[2] < 1 && q[0] > -20 && q[0] < W + 20 && q[1] > -20 && q[1] < H + 20);
      if (!ok[ci]) continue;
      for (let a = 0; a <= ci; a++) for (let b = 0; b <= ci; b++) for (let d = 0; d <= ci; d++) { if (a === b || b === d || a === d || (a !== ci && b !== ci && d !== ci) || !ok[a] || !ok[b] || !ok[d]) continue;
        const A = S[a], B = S[b], C = S[d], d1 = Math.hypot(B[0] - A[0], B[1] - A[1]), d2 = Math.hypot(C[0] - B[0], C[1] - B[1]);
        if (d1 > 1.65 * tip || d1 < 0.018 * W || Math.abs(d2 - d1) > 0.17 * d1) continue; if (dA(Math.atan2(B[1] - A[1], B[0] - A[0]), Math.atan2(C[1] - B[1], C[0] - B[0])) > 0.58) continue; return true; } }
    return false; };
  // [r3 · 3] o chão do bolo (nx, ny normalizados → x, z) e o BURACO: o maior vão (px, na tela do 07) entre um ponto do MIOLO do bolo e a ovelha mais perto
  const chao = (nx, ny) => { const dx = nx * 0.2047, dyy = fy + ny * 0.364 * uy, dzz = fz + ny * 0.364 * uz, tt = (0.3 - Cy) / dyy; return [ax + tt * dx, Cz + tt * dzz]; };
  const buraco = () => { const S = out.map(p => tela(p[0], p[1])); let m = 0; for (let a = 0; a < 24; a++) for (const r of [0, 0.2, 0.4, 0.6]) { const ang = a / 24 * 2 * Math.PI, g = tela(...chao(0.70 * r * Math.cos(ang), 0.17 + 0.33 * r * Math.sin(ang)));
      m = Math.max(m, Math.min(...S.map(q => Math.hypot(q[0] - g[0], q[1] - g[1])))); } return m; };
  // vários sorteios (a mesma regra, sementes diferentes): fica o mais CHEIO e, entre eles, o de MENOR buraco no miolo (nada de ferradura nem anel)
  const sorteia = off => { out.length = 0; i = 0;
  while (out.length < REB_N && i < 15000) { i++; const j = i * 1.0 + off; const ang = rnd(j * 3.7) * Math.PI * 2, rr = Math.sqrt(rnd(j * 5.3)) * (0.88 + 0.14 * Math.sin(3 * ang + 1.3) + 0.09 * Math.sin(5 * ang + 0.4)), nx = 0.70 * rr * Math.cos(ang), ny = 0.17 + 0.33 * rr * Math.sin(ang);
    const dx = fz * 0 + nx * 0.2047, dyy = fy + ny * 0.364 * uy, dzz = fz + ny * 0.364 * uz, tt = (0.3 - Cy) / dyy, x = ax + tt * dx, z = Cz + tt * dzz;
    const c = [x, z, rnd(j * 7.1) * Math.PI * 2, rnd(j * 2.3) > 0.45 ? 1 : 0];
    if (out.every(([x2, z2]) => Math.hypot(x - x2, z - z2) > 0.64) && !lagarta(c) && !lagT(c) && !fila4(c) && !linha3(c)) out.push(c); }
    return { off, n: out.length, b: buraco(), pos: out.map(p => [...p]) }; };
  const tent = REB_SEMENTES.map(sorteia), nMax = Math.max(...tent.map(r => r.n)), best = tent.filter(r => r.n >= nMax - 1).sort((a, b) => a.b - b.b)[0];
  out.length = 0; out.push(...best.pos); out.info = { off: best.off, n: best.n, buraco: best.b, tent: tent.map(r => [r.off, r.n, Math.round(r.b)]) };
  return out; })();
// o rebanho no pasto (chamado DEPOIS da câmera do plano): pastando (cabeça baixa) ou de cabeça erguida; a ovelha que ficaria FATIADA pela borda em algum quadro do plano
//   (3 amostras da câmera, como as nuvens e o cenário: regras 65/68/165) sai do plano inteiro
const _rebCache = {};
// [revisão 1 · 12] a ovelha a menos de 5% da borda (INTERNA da moldura, quando à vista) também sai do plano
const rebPerto = o => { const b = new THREE.Box3().setFromObject(o), m = 1 - 2 * (MOLD_IN() + 0.05); for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] < 1 && (Math.abs(q[0]) > m || Math.abs(q[1]) > m)) return true; } return false; };
function rebanho(t, cabErg = 0) { REBANHO.forEach((a, i) => { const [x, z, ry, pasta] = REB_POS[i] || [0, -900, 0, 0]; bicho(a, x, z, ry, t, { s: REB_S, cab: pasta ? 1 - cabErg : 0.15 * (1 - cabErg) }); });
  const key = _cena; if (!_rebCache[key] && _camSpec) { const fora = new Set(); for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt); REBANHO.forEach((a, i) => { if (cortado(a.G) || rebPerto(a.G)) fora.add(i); }); } _camSpec.f(t); _rebCache[key] = fora; }
  if (TESTE !== 'rebanhoCortado' && _rebCache[key]) _rebCache[key].forEach(i => REBANHO[i].G.visible = false); }
// a LAJE baixa (pedra chata, 0,36 m) onde a ovelha perdida fica, entre a pedra grande e o arbusto: o pastor alcança a ovelha sem se ajoelhar (regras 1/196)
const LAJE = grupoCen('pedra');
{ const g = new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2); g.scale(0.42, 0.36, 0.34); const m = add(LAJE, new THREE.Mesh(g, pedraMat[2]), PEDRAS_C.x, 0, PEDRAS_C.z + 0.55, 0.03); }   // meia esfera achatada (nada abaixo do chão)
// [revisão 1 · 10] o CAJADO de verdade (3D) que o pastor LARGA no chão no 12 e que fica lá no 13 (o desenhado no cartão some no mesmo quadro em que este aparece
//   no mesmo lugar). cajado3(A, B): da ponta de baixo A à de cima B (a curva do topo é a mesma bola de 'p.cajado' do toon2)
const CAJADO3 = new THREE.Group(); scene.add(CAJADO3); CAJADO3.visible = false;
const CAJ3_M = add(CAJADO3, new THREE.Mesh(cil(0.016, 0.016, 1, 8), toon('#8a6a44')), 0, 0, 0, 0.012);
function cajado3(A, B) { CAJADO3.visible = true; const d = B.clone().sub(A), L = d.length(); CAJ3_M.scale.set(1, L, 1); CAJ3_M.position.copy(A.clone().add(B).multiplyScalar(0.5));
  CAJ3_M.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); CAJADO3.updateMatrixWorld(true); }
// [revisão 1 · 4] NOS OMBROS as PATAS cruzam na FRENTE DO PEITO, de perfil (o par da frente desce do ombro direito para a esquerda, o de trás do ombro esquerdo para
//   a direita), e as MÃOS são desenhadas POR CIMA delas: um disco da cor da pele do cartão (×luz do quadro) com o mesmo contorno de tinta do toon2 (raio 19 + traço 9),
//   no lugar exato da mão desenhada, logo à frente das patas. As patas nascem ATRÁS do ombro (somem atrás do cartão) e saem por cima dele
const PATAS = new THREE.Group(); scene.add(PATAS); PATAS.visible = false;
const PATA = Array.from({ length: 4 }, () => { const g = new THREE.Group(); PATAS.add(g);
  const c = add(g, new THREE.Mesh(cil(0.045 * 0.85, 0.04 * 0.85, 1, 7), toon(PERNA_OV)), 0, 0.5, 0, 0.012 * 0.85), h = add(g, new THREE.Mesh(cil(0.05 * 0.85, 0.055 * 0.85, 0.06 * 0.85, 8), toon(CASCO_OV)), 0, 1, 0, 0.008 * 0.85); return { g, c, h }; });
//   [revisão 2 · 1] a PATA é a MESMA perna da ovelha perdida (o cilindro da ovelha() na escala OV_S 0,85, a mesma cor clara e o mesmo casco): nenhuma troca de forma ou cor
function pataPoe(P, A, B) { const d = B.clone().sub(A), L = Math.max(d.length() - 0.03 * 0.85, 0.01); P.g.position.copy(A); P.g.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); P.c.scale.set(1, L, 1); P.c.position.y = L / 2; P.h.position.y = L; }   // o casco centrado na ponta da perna e terminando em B (como na ovelha(): perna 0,34, casco ±0,03)
const MAO3 = Array.from({ length: 2 }, () => { const g = new THREE.Group(); scene.add(g); g.visible = false;
  const tinta = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: INK, depthTest: false })), pele = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: '#ffffff', depthTest: false }));
  tinta.renderOrder = 20; pele.renderOrder = 21;   // sempre POR CIMA das patas (desenhada sobre elas, como no papel)
  g.add(tinta); g.add(pele); pele.position.z = 0.002; return { g, tinta, pele }; });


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
  Object.assign(_pose[k], { palmasK: p.palmasK === undefined ? 1 : p.palmasK, cajado: !!p.cajado, carta: !!p.carta, lanca: p.lanca !== undefined && p.lanca !== null, desc: !!p.pesDescalcos, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, solas: p.solas || false, calice: p.calice || null, caliceFrente: !!p.caliceFrente, rubor: p.rubor || 0, moedas: p.moedas || null, paoMao: p.paoMao || null, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu, semOrelhas: !!p.semOrelhas, decreto: !!p.decreto, perg: !!p.pergaminho });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); _semSombra[k] = !!p.semSombra; _barriga[k] = !!p.barriga; c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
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
// quem a frase cita entra no _foco (regra 52)
// [116 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos conferidos no áudio
const CITA = [
  [0.05, 0.40, ['maria']],          // "maria"
  [6.12, 6.62, ['isabel']],         // "ver isabel"
  [7.0, 7.3, ['maria']],            // "ela entra"
  [9.4, 9.85, ['isabel']],          // "isabel ouve"
  [12.45, 12.8, ['isabel']],        // "e isabel fica"
  [15.72, 16.2, ['isabel']],        // "isabel já manda"
  [17.8, 18.1, ['maria']],          // "você"
  [21.45, 22.25, ['maria']],        // "a mãe do meu Senhor"
  [28.16, 28.5, ['maria']],         // "você que creu"
  [30.76, 31.1, ['maria']],         // "maria"
  [41.1, 41.9, ['rico']],           // "poderosos"
  [42.32, 42.95, ['pobre']],        // "humildes"
  [43.34, 43.8, ['pobre']],         // "famintos"
  [44.3, 44.6, ['rico']],           // "rico"
  [46.8, 47.2, ['abraao']],         // "abraão"
  [50.86, 51.2, ['mulher']],        // "uma mulher"
  [64.0, 64.3, ['mulher']],         // "a mulher"
  [68.33, 68.55, ['maria']],        // "maria"
  [69.05, 69.45, ['isabel']],       // "isabel"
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
    const _fw = cam.getWorldDirection(new THREE.Vector3()), _pr = Pp => Pp.clone().sub(cam.position).dot(_fw), _fx = m.userData.feixe && (_cena.startsWith('06 ') || _cena.startsWith('15 ') || _cena.startsWith('16 ') || _cena.startsWith('24 ')) && m.scale.y / m.scale.x >= 1.6 && _foco.every(k => !cards[k].m.visible || _pr(m.position) > _pr(cards[k].m.position) + 0.01);
    const [gx, gy, gz] = proj(m.position.x, m.position.y, m.position.z), raz = Math.max(m.scale.x, m.scale.y) / Math.min(m.scale.x, m.scale.y);
    if (gz < 1 && Math.abs(gx) < 1 && Math.abs(gy) < 1 && raz < 1.6 && !atrasDeCartao(m.position, vis)) res.caixas.push(`LUZ DIVINA EM DISCO (${tp === 'p' ? 'Pai' : 'Espírito'}) no quadro`);
    const dG = cam.position.distanceTo(m.position), f = 1 / Math.tan(cam.fov * Math.PI / 360) / Math.max(0.3, dG);
    const rx = 0.3 * m.scale.x * f / (W / H), ry = 0.3 * m.scale.y * f;
    for (const k of _foco) { if (!cards[k].m.visible) continue; const T = topoCartao(k), Hp = proj(T.x, T.y + 0.08, T.z);
      if (!_fx && ((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }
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
    else if (ergue && br.mao[0] - bl.mao[0] < 110 && !po.obede && !po.carta && !(po.patas && bl.mao[1] <= 560 && br.mao[1] <= 560)) _juntas[k] = br.mao[0] - bl.mao[0]; }   /* [115 · revisão 1 · 4] as duas mãos nas PATAS da ovelha nos ombros (po.patas) também não */   /* [086/091] as duas mãos nos cabos da CARTA enrolando não são 'palmas juntas' (como em 086) */   // [085, como em 078] as duas mãos em volta da manta do bebê não são "palmas juntas" (cruzar continua ERRO: ?teste=bebeX)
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
      const al = altObj([_pega.obj]), ak = (res.foco.find(q => q.k === k) || {}).alt; if (ak && !_pega.animal && al > 0.35 * ak) res.caixas.push(`${_pega.nome} grande demais (${(al / ak * 100).toFixed(0)}% da altura de ${k})`); }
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
      const P = A.m.position, noBanco = Math.abs(P.x - BANCO[0]) < 0.45 && Math.abs(P.z - BANCO[1]) < 0.2 && P.y < BANCO_H + 0.25 || (A.m.userData.chao && Math.abs(ptAdereco(A, A.wpx / 2, A.hpx - 10).y) < 0.03);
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
    for (const m of _migReg) { if (!m.visible) continue; const py = m.userData.py, pt = m.userData.pt; m.userData.py = m.position.y; m.userData.pt = _t; if (pt !== undefined && Math.abs(_t - pt - 1 / 30) < 0.005 && Math.abs(m.position.y - py) < 0.0005 && m.position.y > 0.05 && Math.abs(m.position.y - BANCO_H - 0.012) > 0.02) { res.caixas.push('MIGALHA parada no ar'); break; } }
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
// palavras-chave e instantes de AÇÃO (regras 66/108/122/158/172): NUNCA pisca dentro de [início − 0,3; fim + 0,3] de qualquer palavra de 4+ letras (lidas do JSON),
//   nem a ±0,3 s de um instante de AÇÃO, nem nos primeiros 0,2 s de um plano
// [115 · regras 15/99/111] TABELA DE LUMINÂNCIA: a rua (de 110: cafar) e o PASTO da parábola no DOURADO da lembrança (moldura: regra 59), casados na luminância
Object.assign(AMB, {
  rua: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  ruaC: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.45, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  parab: { top: '#c0904c', hor: '#f0d8a0', hs: '#ffecc8', hg: '#7a6a40', hi: 1.3, kc: '#ffe0a0', ki: 1.05, luz: '#fff2dc', fog: '#ecd6a8', nuv: '#fff4e0' },
  parabC: { top: '#c0904c', hor: '#f0d8a0', hs: '#ffecc8', hg: '#7a6a40', hi: 1.5, kc: '#ffe0a0', ki: 1.2, luz: '#fff2dc', fog: '#ecd6a8', nuv: '#fff4e0' },
});
// [116 · regras 15/23/33/54/67/99/111] TABELA DE LUMINÂNCIA: o dia (Nazaré, monte, casa de Zacarias) no céu AZUL de 110/115 (azul → azul-claro, nunca cinza); a MOLDURA
//   dourada do Magnificat no dourado de 115; o entardecer de Abraão e de Maria e a noite do SINAL na família VIOLETA (topo violeta-azul, horizonte laranja: o meio fica violeta,
//   nunca cinza); o deserto e a tarde de volta no azul. Os cortes entre famílias passam por planos intermediários (dourado → entardecer → noite → amanhecer → tarde): ≤ 30 de brilho.
Object.assign(AMB, {
  naz: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  monte: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  zac: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.25, kc: '#fff0d4', ki: 1.0, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  zacC: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.45, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  abraao: { top: '#4646a0', hor: '#f8bc8c', hs: '#ffd8b8', hg: '#5a4a50', hi: 1.75, kc: '#ffb888', ki: 1.3, luz: '#ffeadc', fog: '#c89078', nuv: '#f0b090' },
  tarde: { top: '#4a4aa0', hor: '#f4a872', hs: '#ffe0c4', hg: '#6a5050', hi: 1.12, kc: '#ffc898', ki: 0.92, luz: '#fff0e2', fog: '#d8a888', nuv: '#f8c8a0' },
  visao: { top: '#2c3688', hor: '#7c5cb4', hs: '#f0e4ff', hg: '#3a3a5a', hi: 1.6, kc: '#fff0d8', ki: 1.15, luz: '#fff6ec', fog: '#3a3a7a', nuv: '#c8c8f0' },
  deserto: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff0dc', hg: '#8a7050', hi: 0.98, kc: '#ffe4c0', ki: 0.78, luz: '#fff4e6', fog: '#ecd8b8', nuv: '#ffffff' },
  tardeZ: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff0dc', hg: '#7a6a50', hi: 1.32, kc: '#ffe0b8', ki: 1.05, luz: '#fff2e4', fog: '#e8d4b8', nuv: '#fff4e8' },
  ouro: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff0d8', hg: '#7a6a48', hi: 1.35, kc: '#ffdcaa', ki: 1.1, luz: '#fff2e0', fog: '#ecd6ae', nuv: '#fff0dc' },
});
// [116 · W13] KEYS_I montada do JSON (113_assuncao-de-maria_timestamps.json) UNIDO ao 2º Whisper (partes/whisper_medium.json): TODAS as palavras de 2+ letras (sem buraco: a última também é chave, regra 187)
const KEYS_I = [[0.001,0.421],[0.36,0.571],[0.539,0.731],[0.718,1.221],[1.077,2.051],[1.734,2.221],[1.914,2.511],[2.212,2.661],[2.392,3.201],[2.989,3.441],[3.228,4.001],[3.826,4.241],[4.125,4.921],[4.782,5.021],[4.961,5.32],[5.261,5.5],[5.411,6.171],[6.097,6.336],[6.311,7.021],[6.814,7.251],[7.054,7.641],[7.532,8.231],[7.89,8.251],[8.07,8.711],[8.548,9.181],[8.906,9.411],[9.145,9.871],[9.564,10.201],[9.982,10.631],[10.711,11.241],[11.011,11.381],[11.321,11.921],[11.861,12.001],[11.961,12.381],[12.401,12.831],[12.761,13.121],[13.041,13.611],[13.501,13.621],[13.561,14.451],[14.201,14.631],[14.421,15.101],[15.081,15.741],[15.701,16.201],[16.041,16.351],[16.261,16.951],[16.501,17.041],[17.041,17.711],[17.791,18.171],[18.521,18.961],[18.851,19.401],[19.291,19.541],[19.381,19.661],[19.611,20.541],[20.521,20.961],[20.961,21.281],[21.241,21.441],[21.491,21.751],[21.741,21.861],[21.811,22.001],[21.961,22.581],[22.241,22.591],[22.521,22.771],[22.701,23.261],[23.321,23.871],[23.871,24.441],[24.261,24.601],[24.471,24.681],[24.591,24.901],[24.841,25.061],[25.041,25.721],[25.781,26.181],[26.041,26.521],[26.501,26.661],[26.641,27.381],[27.421,28.261],[28.161,28.591],[28.521,28.801],[28.721,29.141],[29.101,29.561],[29.561,29.801],[29.801,29.981],[29.871,30.701],[29.981,31.121],[30.881,31.581],[31.651,32.401],[32.231,32.786],[32.751,33.061],[32.961,33.681],[33.666,33.831],[33.821,34.581],[34.271,34.791],[34.491,35.001],[34.821,35.791],[35.371,35.821],[35.536,36.281],[36.031,36.631],[36.196,36.841],[36.526,36.981],[36.691,37.391],[37.076,37.601],[37.296,37.761],[37.461,38.151],[37.846,39.481],[38.781,39.601],[39.281,39.791],[39.781,39.981],[39.921,40.411],[40.301,40.691],[40.521,40.861],[40.741,41.531],[41.081,41.971],[41.971,42.411],[42.321,43.031],[43.031,43.341],[43.321,43.981],[43.871,44.381],[44.301,44.641],[44.641,44.801],[44.761,45.061],[45.001,45.471],[45.471,46.041],[46.021,46.221],[46.141,46.691],[46.621,46.821],[46.801,47.241],[47.221,47.421],[47.401,48.401],[48.461,48.971],[48.721,49.331],[49.301,49.611],[49.361,49.661],[49.601,50.101],[49.961,50.301],[50.141,50.801],[50.801,51.001],[50.981,51.411],[51.241,52.011],[51.661,52.011],[51.821,52.331],[52.331,52.741],[52.531,53.121],[52.991,53.301],[53.191,53.681],[53.511,54.181],[53.841,54.321],[53.981,54.641],[54.381,55.281],[55.041,55.501],[55.171,55.861],[55.801,56.021],[55.981,56.561],[56.461,56.861],[56.591,57.161],[57.151,57.601],[57.511,58.041],[57.991,58.361],[58.191,58.961],[58.731,59.341],[59.341,59.601],[59.541,60.021],[60.061,60.721],[60.721,60.881],[60.851,61.051],[61.061,61.511],[61.301,61.901],[61.961,62.771],[62.681,62.841],[62.821,63.161],[63.151,63.381],[63.361,63.811],[63.931,64.331],[64.221,64.701],[64.591,64.821],[64.801,65.841],[65.501,65.991],[65.561,66.261],[65.781,66.681],[66.401,66.821],[66.541,67.051],[66.661,67.141],[66.821,67.631],[67.401,67.891],[67.581,67.891],[67.701,68.321],[68.281,68.631],[68.561,68.871],[68.761,69.051],[68.941,69.531],[69.261,69.591],[69.461,69.771],[69.741,70.261],[70.371,70.631],[70.601,70.981],[70.921,71.121],[71.081,71.501],[71.541,72.001],[71.781,72.221],[72.151,72.761],[72.631,72.881],[72.861,73.101],[73.021,73.441],[73.341,73.581],[73.521,73.741],[73.691,74.071],[73.941,74.501],[74.361,75.041],[75.021,75.261],[75.201,75.501],[75.441,75.661],[75.561,76.001]];
const FALA_W = [[0.001,0.421,5],[0.36,0.571,2],[0.539,0.731,2],[0.718,1.221,4],[1.077,2.051,7],[1.615,2.071,1],[1.734,2.221,2],[1.914,2.511,4],[2.212,2.661,2],[2.392,3.201,7],[2.87,3.261,1],[2.989,3.441,3],[3.228,4.001,9],[3.826,4.241,4],[4.125,4.921,9],[4.782,5.021,3],[4.961,5.32,4],[5.261,5.5,2],[5.411,6.171,8],[6.097,6.336,3],[6.311,7.021,6],[6.814,7.251,3],[7.054,7.641,5],[7.412,7.721,1],[7.532,8.231,5],[7.89,8.251,2],[8.07,8.711,2],[8.428,8.791,1],[8.548,9.181,5],[8.906,9.411,3],[9.145,9.871,6],[9.564,10.201,4],[9.863,10.251,1],[9.982,10.631,3],[10.281,10.761,1],[10.711,11.241,4],[11.011,11.381,4],[11.321,11.921,5],[11.861,12.001,2],[11.961,12.381,6],[12.361,12.521,1],[12.401,12.831,6],[12.761,13.121,4],[13.041,13.611,5],[13.501,13.621,2],[13.561,14.451,8],[14.201,14.631,4],[14.421,15.101,6],[15.081,15.741,5],[15.701,16.201,6],[16.041,16.351,2],[16.261,16.951,5],[16.501,17.041,4],[17.041,17.711,7],[17.681,17.801,1],[17.791,18.171,4],[18.171,18.521,1],[18.521,18.961,7],[18.781,19.101,1],[18.851,19.401,5],[19.291,19.541,2],[19.381,19.661,3],[19.611,20.541,6],[20.521,20.961,4],[20.961,21.281,4],[21.181,21.401,1],[21.241,21.441,3],[21.421,21.541,1],[21.491,21.751,3],[21.741,21.861,2],[21.811,22.001,3],[21.961,22.581,6],[22.241,22.591,3],[22.521,22.771,3],[22.701,23.261,3],[23.261,23.381,1],[23.321,23.871,8],[23.871,24.441,5],[24.261,24.601,3],[24.471,24.681,2],[24.591,24.901,4],[24.841,25.061,3],[25.041,25.721,8],[25.721,25.941,1],[25.781,26.181,4],[26.041,26.521,5],[26.501,26.661,2],[26.641,27.381,7],[27.421,28.261,13],[28.161,28.591,4],[28.521,28.801,3],[28.721,29.141,4],[29.101,29.561,6],[29.561,29.801,3],[29.801,29.981,2],[29.871,30.701,7],[29.981,31.121,5],[30.881,31.581,7],[31.561,31.741,1],[31.651,32.401,8],[32.231,32.786,5],[32.751,33.061,4],[32.961,33.681,10],[33.666,33.831,2],[33.821,34.581,6],[34.271,34.791,3],[34.491,35.001,3],[34.711,35.071,1],[34.821,35.791,9],[35.371,35.821,2],[35.536,36.281,5],[35.921,36.361,1],[36.031,36.631,2],[36.196,36.841,5],[36.526,36.981,2],[36.691,37.391,6],[37.076,37.601,3],[37.296,37.761,2],[37.461,38.151,6],[37.846,39.481,13],[38.781,39.601,2],[39.281,39.791,3],[39.781,39.981,3],[39.921,40.411,7],[40.301,40.691,3],[40.521,40.861,4],[40.741,41.531,7],[41.081,41.971,9],[41.971,42.411,7],[42.321,43.031,8],[43.031,43.341,5],[43.321,43.981,8],[43.811,44.101,1],[43.871,44.381,5],[44.301,44.641,4],[44.641,44.801,2],[44.761,45.061,4],[45.001,45.471,6],[45.471,46.041,9],[46.021,46.221,2],[46.141,46.691,8],[46.621,46.821,3],[46.801,47.241,6],[47.161,47.321,1],[47.221,47.421,3],[47.401,48.401,12],[48.281,48.521,1],[48.461,48.971,8],[48.721,49.331,4],[49.301,49.611,2],[49.361,49.661,3],[49.601,50.101,7],[49.961,50.301,2],[50.141,50.801,5],[50.801,51.001,3],[50.981,51.411,6],[51.241,52.011,7],[51.661,52.011,2],[51.821,52.331,3],[52.331,52.741,3],[52.531,53.121,7],[52.991,53.301,3],[53.191,53.681,3],[53.511,54.181,5],[53.841,54.321,2],[53.981,54.641,4],[54.381,55.281,8],[55.041,55.501,2],[55.171,55.861,8],[55.801,56.021,2],[55.981,56.561,5],[56.401,56.781,1],[56.461,56.861,2],[56.591,57.161,6],[57.151,57.601,8],[57.511,58.041,6],[57.991,58.361,4],[58.191,58.961,8],[58.731,59.341,9],[59.341,59.601,3],[59.541,60.021,7],[59.941,60.071,1],[60.061,60.721,5],[60.721,60.881,2],[60.851,61.051,3],[61.001,61.141,1],[61.061,61.511,6],[61.301,61.901,5],[61.801,61.961,1],[61.931,62.061,1],[61.961,62.771,10],[62.681,62.841,3],[62.821,63.161,4],[63.091,63.241,1],[63.151,63.381,3],[63.361,63.811,5],[63.811,64.001,1],[63.901,64.021,1],[63.931,64.331,6],[64.221,64.701,4],[64.591,64.821,3],[64.801,65.841,7],[65.501,65.991,3],[65.561,66.261,5],[65.781,66.681,9],[66.401,66.821,3],[66.541,67.051,3],[66.661,67.141,3],[66.821,67.631,10],[67.401,67.891,3],[67.581,67.891,2],[67.701,68.321,5],[68.281,68.631,5],[68.561,68.871,4],[68.761,69.051,3],[68.941,69.531,6],[69.261,69.591,3],[69.461,69.771,4],[69.741,70.261,5],[70.101,70.401,1],[70.371,70.631,6],[70.601,70.981,5],[70.921,71.121,3],[71.081,71.501,4],[71.501,71.821,1],[71.541,72.001,4],[71.781,72.221,6],[72.151,72.761,8],[72.631,72.881,2],[72.861,73.101,4],[73.021,73.441,4],[73.341,73.581,3],[73.521,73.741,3],[73.691,74.071,4],[73.941,74.501,7],[74.361,75.041,11],[75.021,75.261,3],[75.201,75.501,4],[75.441,75.661,2],[75.561,76.001,4]];
// instantes de AÇÃO (levanta, vai, entra, oi, ouve, salta, cheia, Espírito, você, fruto, mãe, mim, pulou, saudação/mãos, respira, alma, serva, louvor, derruba, levanta,
//   enche, deixa, vazias, estrelas, céu, aparece, sol, lua, coroa, doze, dragão, esperando, some, nasce, arrebatado, foge, preparado, sustentada, três, volta, sabe)
const KEYS = KEYS_I.map(x => x[0]), ACOES = [2.6, 3.05, 7.0, 8.25, 9.9, 11.45, 13.05, 13.6, 17.75, 18.6, 21.5, 22.75, 26.12, 28.1, 31.1, 32.8, 35.5, 37.0, 40.95, 41.98,
  43.3, 43.95, 44.85, 46.2, 47.4, 49.35, 49.9, 51.95, 52.5, 53.6, 53.9, 56.9, 59.0, 60.4, 61.3, 61.95, 64.35, 66.05, 66.9, 69.55, 70.6, 73.1];
const CORTES = [0, 3.95, 5.62, 6.82, 8.64, 10.86, 12.32, 15.62, 18.42, 20.42, 23.27, 27.42, 30.74, 34.42, 36.32, 40.47, 43.02, 45.62, 48.47, 49.57, 53.37, 56.66, 61.28,
  63.92, 65.67, 68.32, 69.52, 72.07];
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
const DIR = { ida: 1, foge: -1, volta: -1 };   // [regra 104] Maria VAI para a DIREITA (01, 02a, 03) e VOLTA para a ESQUERDA (26); a mulher FOGE para a esquerda (23, 24)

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
const CHAMA = t => ({ ...SOLTO_O, ...ikBaixo(-1, 112 + 28 * Math.max(0, Math.sin(t * 7)), 522), concha: 'e' });   // [revisão v108] a palma para cima ao lado do peito, balançando para si; o cotovelo JUNTO do corpo (u ≈ 225–245), nunca no meio do peito   // o vizinho CHAMA: a palma para cima balançando para si (ramo do cotovelo FIXO: regra 48)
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
// ═════════ [105] posições, poses e efeitos próprios ═════════
// a MULTIDÃO de 099/101 (os mesmos lugares relativos, já aprovados: duas fileiras bem separadas em profundidade, vizinhos a ≥ 1,2 m), na RUA de Cafarnaum
const JMT = [0.06, 4.0];
const LM = { d1: [0.742, 0.5], a3: [1.71, 0.5], d4: [2.68, 0.5], a1: [0.139, -3.0], velho: [1.30, -3.0], d3: [2.59, -3.0], d5: [0.642, -6.5], a2: [2.18, -6.5], d2: [3.79, -6.5] };
const CAM01 = [[1.0, 4.6, 11.0], [1.0, 0.38, 0.0]];
const FOV01 = 40;
const MULT = Object.keys(LM);
const FUNDO01 = ['a1', 'velho', 'd3', 'd5', 'a2', 'd2'];
const poseMult = () => Object.fromEntries(MULT.map(k => [k, { ...(FUNDO01.includes(k) ? ORA : {}), e: 'alegre' }]));
const BASE_M = AX - 1.0;
const LMP = Object.fromEntries(Object.entries(LM).map(([k, [x, z]]) => [k, [BASE_M + x, z]]));
const SP = [BASE_M + JMT[0], JMT[1]];   // Jesus diante do povo (o lugar do protagonista em 099/101)
const CAMP = [[BASE_M + CAM01[0][0], CAM01[0][1], CAM01[0][2]], [BASE_M + CAM01[1][0], CAM01[1][1], CAM01[1][2]]];
// ═════════ [107] posições, poses e efeitos (a praça do mercado em x = 800) ═════════
const IS = [AX + 0.2, 0.9];                 // ISAÍAS no meio da praça
const HM = [MC.x - 2.25, -1.05], MM = [MC.x - 1.2, -1.3];   // o HOMEM e o MERCADOR diante da banca dos vasos (o balcão à DIREITA do mercador)
const HV = [VC.x - 2.3, -1.05], VV = [VC.x - 1.2, -1.3];    // o HOMEM e o VENDEDOR diante da banca do leite (o balcão à DIREITA do vendedor)
const D3F = [BICO.x - 0.36, -1.28];         // quem BEBE na fonte, à esquerda do jato (a mão direita vai ao fio d'água)
const C0 = [AX, 0.5], CI = [AX, 0.5], RZ = 0.5, JI = IS;   // (nomes herdados da auditoria de 105)
const SEED = { isaias: 3, homem: 5, vend: 7, merc: 9, jesus: 1, centuriao: 2, servo: 4, s1: 6, s2: 8, anc1: 10, anc2: 12, am1: 14, am2: 16, d1: 13, d2: 15, d3: 17, d4: 19, d5: 21, velho: 47, a1: 53, a2: 59, a3: 61 };
const SOLD = [];
// o BRILHO atrás do peito ("a alma vai viver", de 099/104): CLARO e pequeno, ATRÁS do cartão (a cor do cartão nunca muda: regra 194), posto DEPOIS do P_ do quadro (W11/regra 198)
const brilha = (k, kk) => { if (!cards[k].m.visible || kk <= 0.01) return; const sc = cards[k].m.scale.x;
  for (const [v, w, h, o] of [[500, 1.0, 1.0, 0.55], [540, 1.4, 1.2, 0.25]]) { const P = atras(poseCartao(k, 300, v), 0.12), m = glowT('b', P.x, P.y, P.z, w * sc, o * kk, h * sc); if (m) m.userData.dono = k; }
  if (kk > 0.25) _brilhoPeito.push(k); };
// o CESTO VAZIO pendurado pela ALÇA na mão direita de k (o cartão e a pose já postos: P_ ANTES): a alça na mão, o cesto na FRENTE do cartão, a boca aberta à vista
//   (cesto no peito com as duas mãos punha os cotovelos para fora: regras 133/197). rot = balanço pequeno
function cestoVazio(k, rot, luzc) { const H = maoW(k, 1), Hf = noRaio(H, cam.position.distanceTo(H) - 0.08);
  poeAdereco(CESTO_E, Hf, luzc, 'v', rot); const a = ptAdereco(CESTO_E, ...CESTO_ALCA); CESTO_E.m.position.add(Hf.clone().sub(a)); CESTO_E.m.updateMatrixWorld();
  segura('cesto vazio', k, 1, H, '#b07838'); }
const CESTO_SOBE = { ...SOLTO_O, ...ikBaixo(1, 492, 520) };   // (a mão em u ≈ 490: o cotovelo fica sob o ombro; mais para dentro ele cruza o peito)   // [revisão v108] mais perto do corpo: o cesto a ≥ 5% da borda direita
const CESTO_BAIXO = { ...SOLTO_O, ...ikBaixo(1, 480, 600) };   // [revisão v108] o cesto baixado só até a cintura, o cotovelo junto do corpo (nunca sai pela borda de baixo)   // o cesto erguido ao lado, à altura do peito (o cotovelo BAIXO e para dentro: W12)
// as MOEDAS que caem da palma de A (lado sa) na concha de B (lado sb): 3 moedas 3D (ouro, contorno) uma atrás da outra; a 1ª chega em tP (o _dar)
let _moedasNaMao = null;
function moedasCaem(t, A, sa, Bk, sb, t0, tP) { const PA = frente(maoW(A, sa), 0.06).add(V3(0, 0.07, 0)), PB = frente(maoW(Bk, sb), 0.06).add(V3(0, 0.03, 0));
  MOEDAS3.forEach((m, i) => { const q = clamp((t - t0 - i * 0.09) / (tP - t0)); m.visible = t >= t0 && q < 1; if (!m.visible) return;
    const P = PA.clone().lerp(PB, q); P.y += 0.12 * Math.sin(Math.PI * q) * (1 - q) - 0.0; m.position.copy(P); m.rotation.set(0.6 + q * 3, 0, 0.3 * i); m.updateMatrixWorld(); });
  const q0 = clamp((t - t0) / (tP - t0)); MOEDA_LEAD.position.copy(PA.clone().lerp(PB, q0)); MOEDA_LEAD.updateMatrixWorld();
  return { PA, PB }; }
// o fio d'água até a MÃO em concha de k (lado sd): o ponto do jato fica no RAIO câmera → palma, na profundidade do bico (a mão desenhada cobre a ponta: regra 98);
//   a POÇA na palma e as GOTAS que transbordam descem até o chão
function jatoNaMao(k, sd, t, kk) { const H = maoW(k, sd), Hf = frente(H, 0.05), dB = cam.position.distanceTo(V3(BICO.x, H.y, BICO.z)), S = noRaio(Hf.clone().add(V3(0, 0.03, 0)), dB);
  if (kk < 0.02) { jatoAte(V3(BICO.x, PIA_H, BICO.z), t, true); return; }
  jatoAte(S, t, false); POCA_MAO.visible = true; POCA_MAO.position.copy(frente(H, 0.07).add(V3(0, 0.035, 0))); POCA_MAO.quaternion.copy(cam.quaternion); POCA_MAO.scale.set(kk, 0.38 * kk, 1);
  transborda(frente(H, 0.07), t, kk, 0.04); }
// poses próprias (todas pelo caminho por DENTRO: gesto/conchaDe; regras 4/48/82/197)
const MOEDAS_D = { ...SOLTO_O, ...ikRamo(1, 470, 548, -1), concha: 'd' };
const ALCANCA = { ...SOLTO_O, ...ikRamo(1, 490, 520, -1) };   // "correndo atrás": a mão direita estendida para a frente, para o que ele persegue     // a palma da direita estendida PARA CIMA, com as moedas
const NAO_E = { ...SOLTO_O, ...ikBaixo(-1, 288, 518), palmas: 'e', palmasK: 0.5 };   // [regra 3 · Z11] o "não": a palma ESQUERDA à frente do peito, dedos longe do queixo
const CALICE_B = { ...SOLTO_O, ...ikBaixo(1, 404, 600) };                 // o cálice seguro baixo, na mão direita (de pé ao lado da banca)
const CALICE_A = { ...SOLTO_O, ...ikBaixo(1, 505, 525) };                 // "vinho": o cálice ERGUIDO à altura do ombro, ao lado (o cotovelo baixo e para dentro: W12; nunca sobre a cabeça: regra 19)
const OFERECE = { ...SOLTO_O, ...ikBaixo(1, 445, 575) };   // [revisão v108] v ≈ 565 e mais para dentro (o pão longe do queixo e da borda)                 // o PÃO grande na palma estendida (o cotovelo baixo e para dentro: W12)
const OFERECE_A = { ...SOLTO_O, ...ikBaixo(1, 452, 569) };   // [revisão v108] sobe só um pouco               // "sustenta": a palma sobe um pouco, para quem olha
const PERGUNTA_A = { ...ikBaixo(-1, 130, 512), ...ikBaixo(1, 470, 512), concha: true };   // as mãos ABERTAS para os lados, palmas para cima, à altura do peito, com os cotovelos COLADOS ao corpo logo abaixo dos ombros (como o ABRE_A; W12/regras 77/197), cada uma do seu lado e a ≥ 3% do contorno da cabeça/barba (regra 199: em v 486 a ponta da concha encostava no queixo)
// [107 · regras 48/77/197/199] SOLTO ↔ PERGUNTA_A: o ANTEBRAÇO gira para FORA e para cima (de pendurado até a palma para cima ao lado do peito) enquanto o cotovelo
//   anda só ~55 px, de junto do ombro para junto do corpo: os braços se ABREM sem cruzar o meio (o conchaDe trocava o cotovelo de ramo no último quadro e passava
//   por um "T"; o caminho pelo braço esticado deixava os cotovelos juntos no meio, um X). Sem contato com nada: o mesmo tipo de interpolação da 1ª fase do conchaDe
const abreConcha = k => { k = clamp(k); if (k <= 0) return { ...SOLTO_O }; if (k >= 1) return { ...PERGUNTA_A }; const o = {}, pa = _angPad(SOLTO_O), pb = _angPad(PERGUNTA_A), kk = sm(k);
  for (const sd of [-1, 1]) { const A = bracoPos(pa, sd), B = bracoPos(pb, sd), ang = b => [Math.atan2(b.cot[0] - OMBRO[sd], b.cot[1] - 455), Math.atan2(b.mao[0] - b.cot[0], b.mao[1] - b.cot[1])], [a1A, fA] = ang(A), [a1B, fB] = ang(B);
    Object.assign(o, angDe(sd, lerp(a1A, a1B, kk), lerp(fA, fB, kk))); }
  if (kk > 0.6) o.concha = true; return o; };
// o PÃO grande (o de 081) pousado na palma de k: o meio da borda de baixo do desenho na palma, na FRENTE do cartão
function paoNaPalma(k, luzc) { const H = maoW(k, 1), Hf = noRaio(H, cam.position.distanceTo(H) - 0.1); poeAdereco(PAO, Hf, luzc, ''); const b = ptAdereco(PAO, PAO_C[0], PAO_H - 14); PAO.m.position.add(Hf.clone().sub(b)); PAO.m.position.y += 0.02; PAO.m.updateMatrixWorld(); segura('pão', k, 1, H, '#c8843a'); }
// a mão junto da BOCA (a cabeça BAIXA até ela: queixo 0,75), pelo lado de FORA: o cotovelo baixo (v 529, abaixo do ombro: regras 3/132) e o MESMO ramo da mão estendida
//   (a mão anda em linha reta, o cotovelo nunca troca de lado nem sobe)
const BOCA_D = { ...SOLTO_O, ...ikRamo(1, 400, 440, -1) }, BOCA_UV = [300, 375];   // [revisão v108] a boca DESENHADA (u 300, v 395 sem queixo); o [400, 440] era o ombro, junto da barba (BOCA_D fica só para o caso ?teste=bocaAntiga)
const aBoca = (A, k) => reta(A, BOCA_D, k);
const PAO_D = { ...SOLTO_O, ...ikRamo(1, 470, 548, -1) };                    // o pão na mão direita, estendida ao lado (cotovelo baixo e para dentro: W12)
const JATO_D = (u, v) => ({ ...SOLTO_O, ...ikRamo(1, u, v, -1), concha: 'd' });
const BEBE_D = { ...SOLTO_O, ...ikRamo(1, 336, 410, 1) };                 // a mesma geometria do p.beber (cotovelo em ~(462, 548): abaixo do ombro)
const A1P = [IS[0] - 1.25, IS[1] - 0.15], D3P = [IS[0] - 2.15, IS[1] - 0.35];   // a mulher e o homem de verde diante de Isaías (19–22)
const POVO21 = [['a1', A1P[0] + 0.20, A1P[1]], ['d3', D3P[0] + 0.08, D3P[1]]];   // quem recebe a aliança (21): uma fileira só; a1 0,20 m e d3 0,08 m mais à direita que nos closes, para as mãos abertas dos dois ficarem a ≥ 8% (regra 121) e a mão de d3 a ≥ 5% da borda (regra 156) (a luz atrás de um nunca lava o rosto de quem está atrás: regra 193)
// estado das regras próprias [107] (zerado a cada quadro no render)
let _fonte = false, _semDinheiro = null, _beber = null, _semPreco = null, _cestoVazio = null, _come = null, _ouve = null, _alma = null, _luzAlianca = false;
// ═════════ [107 · revisão v108] ═════════
// (itens 1/2) a mão à frente da BOCA (u 300): o cotovelo BAIXO, no meio do peito (o ramo de baixo do ik); a mão chega por ÂNGULOS (ombro e antebraço), sem trocar o cotovelo de ramo
const BOCA_BEBE = { ...SOLTO_O, ...ikRamo(1, 300, 400, 1), concha: 'd' };   // a CONCHA aberta com a água na BOCA desenhada (face0: a boca em v 353–400, o centro ≈ 375; a cabeça desce 0,35)
const BOCA_PAO = { ...SOLTO_O, ...ikRamo(1, 300, 404, 1) };                 // o pão (desenhado 22 px acima da mão, centro em v 382) COBRINDO a boca desenhada
const angCaminho = (A, B, k) => { k = clamp(k); if (k <= 0) return { ...A }; if (k >= 1) return { ...B }; const o = { ...A }, pa = _angPad(A), pb = _angPad(B), kk = sm(k), dw = x => Math.atan2(Math.sin(x), Math.cos(x));
  for (const sd of [-1, 1]) { const a = bracoPos(pa, sd), b = bracoPos(pb, sd); if (Math.hypot(a.mao[0] - b.mao[0], a.mao[1] - b.mao[1]) < 1 && Math.hypot(a.cot[0] - b.cot[0], a.cot[1] - b.cot[1]) < 1) continue;
    const ang = q => [Math.atan2(q.cot[0] - OMBRO[sd], q.cot[1] - 455), Math.atan2(q.mao[0] - q.cot[0], q.mao[1] - q.cot[1])], [a1A, fA] = ang(a), [a1B, fB] = ang(b);
    Object.assign(o, angDe(sd, a1A + dw(a1B - a1A) * kk, fA + dw(fB - fA) * kk)); }
  for (const f of ['concha', 'palmas']) if (kk > 0.5) { if (B[f]) o[f] = B[f]; else delete o[f]; }
  return o; };
// (item 6) o PÃO oferecido menor (65%), um pouco acima da palma (a palma aparece embaixo dele)
function paoOferta(k, luzc, esc = 0.65) { const H = maoW(k, 1), Hf = noRaio(H, cam.position.distanceTo(H) - 0.1); poeAdereco(PAO, Hf, luzc, ''); PAO.m.scale.setScalar(esc); PAO.m.updateMatrixWorld();
  const b = ptAdereco(PAO, PAO_C[0], PAO_H - 14); PAO.m.position.add(Hf.clone().sub(b)); PAO.m.position.y += 0.02; PAO.m.updateMatrixWorld(); segura('pão', k, 1, H, '#c8843a'); }
let _objRosto = null;   // { k, O }: o objeto a ≥ 3% do contorno da cabeça de k (AUDIT I13)
// (item 4) a LUZ que desce até as conchas: TRAÇOS alongados creme-brancos (brilho 'p', sem contorno e sem forma de disco: o disco dourado lia como MOEDA caindo do céu),
//   em chuva densa pela curva de fora do quadro até a concha; a frente da chuva chega em tA e a luz ENCHE a concha (um brilho achatado que cresce nas mãos)
let _tracos = [];
function chuvaTraco(t, k, tA, lado = 1, dur = 0.9, alto = 5.5, off = 0.35, n = 30, vao = null) {   // vao = ponto (mundo) do VÃO entre duas cabeças: a chuva desce por ele
  const D = palma(k, lado), Rr = camR(), s = cards[k].m.scale.x;
  const top = vao ? V3(vao.x, D.y + alto, vao.z) : D.clone().addScaledVector(Rr, lado * off * s); top.y = D.y + alto;
  const mid = vao ? V3(vao.x, D.y + 0.3, vao.z) : D.clone().addScaledVector(Rr, lado * 0.3 * s); if (!vao) mid.y = D.y + 0.14;
  const cv = new THREE.CatmullRomCurve3([top, mid, D], false, 'centripetal'), kf = clamp((t - (tA - dur)) / dur); if (kf <= 0) return null;
  for (let i = 0; i < n; i++) { const u0 = (rnd(i * 5) + t * (0.8 + 0.3 * rnd(i * 13))) % 1, u = (1 - Math.pow(1 - u0, 1.4)) * kf; if (u > 0.985) continue;   /* [2ª revisão v108] mais traços embaixo: a coluna chega SEMPRE até as palmas */   /* cada traço na sua fase e velocidade: chuva, nunca fila */
    const lat = (rnd(i * 11) - 0.5) * (vao ? 0.15 : 0.34) * s * Math.min(1, (1 - u) * 3), P = cv.getPointAt(u).addScaledVector(Rr, lat), m = glowT('b', P.x, P.y, P.z, 0.075 * s, 0.8, (0.18 + 0.12 * rnd(i * 17)) * s); if (m) m.material.color.setRGB(0.78, 0.9, 1.0);   /* [2ª revisão v108] mais LARGO e mais FRIO (branco-azulado: não lê como chama) */   /* uma FAIXA larga que afunila até a concha */   /* branco: um traço de chuva, não uma COLUNA (o pool 'p' alongado é coluna: regra 41) */ if (m) { _parts.push(['luz', m]); _tracos.push(m); } }
  if (kf >= 0.97) { _chegadas.push(k); const ke = 0.4 + 0.6 * ease(t, tA - 0.05, tA + 0.5); glowT('p', D.x, D.y + 0.03, D.z, 0.2 * s * ke, 0.75, 0.08 * s * ke); }
  return { destino: D, desde: tA - dur };
}

// [revisão v108] falaN e serenoN têm os MESMOS olhos (os olhos abertos padrão do face0): o par vale para a regra 11
OLHOS_FALA.falaN = 'serenoN';
// [revisão v108] o ponto (x, y) relativo ao pescoço girado com a cabeça (p.cabeca, pivô em (300, 430) como no toon2): a amostra da COR DO ROSTO segue a bochecha inclinada
const rotCab = (po, x, y) => { const a = (po.cabeca || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [300 + c * x - s * y, 430 + s * x + c * y]; };
// [revisão v108] o brilho da alma mais ATRÁS do peito (0,35 m): com a câmera alta do plano aberto, o de 0,12 m ficava à frente na direção do olhar
const brilhaLonge = (k, kk, d = 0.35) => { if (!cards[k].m.visible || kk <= 0.01) return; const sc = cards[k].m.scale.x;
  for (const [v, w, h, o] of [[500, 1.0, 1.0, 0.55], [540, 1.4, 1.2, 0.25]]) { const P = atras(poseCartao(k, 300, v), d), m = glowT('b', P.x, P.y, P.z, w * sc, o * kk, h * sc); if (m) m.userData.dono = k; }
  if (kk > 0.25) _brilhoPeito.push(k); };

// [revisão v108 · regra 199] o caminho até a BOCA: a mão (ou o pão) sobe pela frente até logo abaixo do queixo (v 505, a ≥ 3% da barba) e só nos 2 últimos quadros
//   entra na faixa da boca (o trânsito pela borda da barba dura ≤ 2 quadros: a AUDIT W13b conta); na volta, o mesmo caminho ao contrário
const BOCA_ESPERA = { ...SOLTO_O, ...ikRamo(1, 300, 520, 1) };   // abaixo do queixo, a ≥ 3% da barba mesmo com a cabeça baixa
const bocaCaminho = (A, B, k) => { k = clamp(k); const P = k < 0.8 ? angCaminho(A, BOCA_ESPERA, k / 0.8) : reta(BOCA_ESPERA, B, (k - 0.8) / 0.2); if (k >= 0.8 && B.concha) P.concha = B.concha; return P; };
// [revisão v108] em duas partes com tempos próprios: k1 (ease) leva à espera abaixo do queixo; k2 (linear, 2 quadros) entra na boca
const bocaCaminho2 = (A, B, k1, k2) => k2 > 0 ? { ...reta(BOCA_ESPERA, B, k2), ...(B.concha ? { concha: B.concha } : {}) } : angCaminho(A, BOCA_ESPERA, k1);
// ═════════ [110] posições, poses e efeitos (a rua de Tiro e Sidom em x = 1600 e o quarto em x = −900) ═════════
const CP = [HX + 0.45, -0.9];          // a CANANEIA ao lado da porta de casa (a porta à esquerda dela, nunca atrás da cabeça: regra 109)
const QM = [TX + 1.05, 1.05];                  // a mãe EM PÉ no quarto, ao lado do catre (nunca sentada: regra 196)
const J = [RX + 0.6, 0.05], K = [RX - 0.1, 0.5];   // JESUS parado na rua e a CANANEIA ajoelhada diante dele (à esquerda, um pouco à frente)
const D1 = [RX + 1.55, -0.45], D4 = [RX + 2.45, -0.5];   // os dois DISCÍPULOS atrás de Jesus, à direita
const FIL = [HX + 0.1, -0.75], MAE = [HX + 0.8, -0.85];   // no fim: a FILHA (de pé, curada) e a mãe na porta de casa
const ajo = a => ({ ajoelhado: a, solas: 'e' });   // [110 revisão] os dois pés atrás, à ESQUERDA da tela (ela olha para Jesus, à direita)   // [106 · regras 53/57] ajoelhada sempre com as SOLAS à mostra (o marcador)
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
// mãos postas BAIXAS (v 540): longe do cabelo comprido e do véu (regra 199 vale para o cabelo desenhado também)
const ORA_B = { ...ikBaixo(-1, 292, 650), ...ikBaixo(1, 308, 650), ora: true };   // [revisão v111 · regra 197] mãos JUNTAS e BAIXAS na frente: os braços descem em V dos ombros (cotovelos junto do corpo, antebraços em diagonal para dentro e para baixo), nunca uma faixa horizontal sobre a barriga (braço cruzado); longe do véu e da cabeça (regra 199) mesmo com a câmera alta
const FALA_JE = { ...SOLTO_O, ...ikBaixo(-1, 120, 562), concha: 'e' };
const FALA_JE9 = { ...SOLTO_O, ...ikBaixo(-1, 158, 572), concha: 'e' };   // [revisão v111 2 · C4] no 09 a palma do d1 mais junto do corpo (longe do braço de Jesus, ≥ 8%)
const FALA_JD = { ...SOLTO_O, ...ikBaixo(1, 480, 562), concha: 'd' };   // [revisão v111] a palma DIREITA para cima, para quem está à direita (os discípulos)   // a palma ESQUERDA para cima, perto do corpo, para quem está à esquerda (a cananeia)
const ALCANCA_E = { ...SOLTO_O, ...ikBaixo(1, 470, 548) };   // a mão direita estendida para a frente (vai atrás de Jesus, à direita), o cotovelo baixo
const ROGA_A = { ...ikBaixo(-1, 122, 580), ...ikBaixo(1, 478, 580), concha: true };   // o braço de cima RETO para baixo, o antebraço para fora, palma para cima (súplica)   // (abaixo do PERGUNTA_A: o cabelo comprido e o véu descem até o ombro: regra 199)
const ROGA = k => ({ ...reta(SOLTO_O, ROGA_A, k), ...(k > 0.5 ? { concha: true } : {}) });   // "tem compaixão": as mãos abertas, palmas para cima, à altura do peito (cada uma do seu lado: regra 85)
const SEED110 = { jesus: 1, cana: 23, filha: 29, d1: 13, d4: 19 };
Object.assign(SEED, SEED110);
// estado das regras próprias [110] (zerado a cada quadro no render)
let _clamor = null, _silencio = null, _despacha = null, _ajoelha = null, _metafora = false, _curada = null, _fe = null;
// [110 revisão 2] ORA_B ↔ ROGA_A sem cruzar os braços: o reta() reescolhe o ramo do cotovelo (ramoGesto) e, no ORA_B, punha o cotovelo para DENTRO (antebraços em X).
//   Aqui cada mão vai primeiro até o braço ESTICADO para baixo e para fora (onde os dois ramos coincidem) e só então sobe para a súplica, cada ramo o mesmo do ikBaixo.
const _ORG = { [-1]: [[292, 650], [214, 695], [122, 580], -1, 1], [1]: [[308, 650], [386, 695], [478, 580], 1, -1] };   // o ponto do meio: o braço esticado RETO para baixo (o cotovelo nunca sai para fora do ombro: regra 197)
const ORA_ROGA = k => { k = clamp(k); const o = {};
  for (const sd of [-1, 1]) { const [A, M, B, qA, qB] = _ORG[sd], f = k < 0.5 ? k / 0.5 : (k - 0.5) / 0.5, P = k < 0.5 ? A : M, Q = k < 0.5 ? M : B;
    Object.assign(o, ikRamo(sd, lerp(P[0], Q[0], f), lerp(P[1], Q[1], f), k < 0.5 ? qA : qB)); }
  return { ...o, ...(k < 0.12 ? { ora: true } : {}), ...(k > 0.6 ? { concha: true } : {}) }; };
// [110 revisão 2 · regra 197] JUNTAR as mãos (SOLTO_O → ORA_B) em linha reta, o cotovelo sempre do lado de FORA e abaixo (o mesmo ramo do ORA_B): o flexiona
//   dobrava primeiro só o antebraço e passava por "mãos na barriga com os cotovelos abertos"
const JUNTA = k => { k = clamp(k); const o = {};
  for (const sd of [-1, 1]) { const a = bracoPos(_angPad(SOLTO_O), sd).mao, b = sd < 0 ? [292, 650] : [308, 650];
    Object.assign(o, ikRamo(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k), sd)); }
  return { ...o, ...(k > 0.85 ? { ora: true } : {}) }; };
// ═════════ [115] posições, poses e efeitos (a rua em RX, a mesa em RM, o pasto da parábola em PX) ═════════
const JR = [RX + 0.6, 0.05];                                   // JESUS na rua
const PUB = { pub1: [RX - 0.2, 0.4], pub2: [RX - 1.0, 0.3], mul1: [RX - 1.8, 0.2] };   // os PUBLICANOS e a "gente julgada", diante dele (à esquerda)
let COCH = { far1: [RX + 3.3, -0.6], far2: [RX + 4.19, -0.98] }, C03 = [25, 5.9, 0.9];   // [revisão 1 · 9] o cochicho: os dois bem juntos
const FAR = { far1: [RX + 3.1, -0.55], far2: [RX + 3.95, -0.75], far3: [RX + 4.8, -0.6] };   // os FARISEUS e ESCRIBAS, de lado (à direita), olhando de longe
const RM = RX + 7.0;                                            // a MESA (outro trecho da rua)
const MESA_P = { jesus: [MESA_R.x, MESA_R.z - 0.75], pub1: [MESA_R.x - 0.82, MESA_R.z - 0.62], pub2: [MESA_R.x + 0.82, MESA_R.z - 0.62] };
// o PASTOR na parábola
const PR0 = [REB0.x + 0.9, REB0.z + 3.2];                      // no meio do pasto, diante do rebanho
const LED = V3(PEDRAS_C.x, 0, PEDRAS_C.z + 0.55), LED_H = 0.36;   // a LAJE baixa onde a ovelha perdida está (presa entre a pedra e o arbusto)
// [revisão 1 · 1–3] o pastor fica NA FRENTE da laje (a 0,47 m, na direção da câmera do 13): a ovelha está ATRÁS do cartão desde o começo e nunca atravessa o plano dele
const OV_RY = Math.atan2(-Math.sin(19 * Math.PI / 180), Math.cos(19 * Math.PI / 180));   // a ovelha de PERFIL para a câmera do 13 (yaw −19°), a cabeça para a direita
// [revisão 2 · 3] e um pouco à ESQUERDA dela na câmera do 13 (0,62 m): a ovelha fica AO LADO dele, à direita, à vista inteira (o PEGAR se lê: a mão encosta nela e ela sobe)
const PP = [LED.x - 0.47 * Math.sin(19 * Math.PI / 180) - 0.62 * Math.cos(19 * Math.PI / 180), LED.z + 0.47 * Math.cos(19 * Math.PI / 180) - 0.62 * Math.sin(19 * Math.PI / 180)];
const CASA_PP = [PX + 16.0, -0.47];         // diante da parede de casa (a porta mais à direita, fora do quadro)
const VIZ = { viz1: [PORTA_V[0] + 0.1, PORTA_V[1] + 0.9], viz2: [PORTA_V[0] + 0.95, PORTA_V[1] + 1.05], viz3: [PORTA_V[0] - 0.85, PORTA_V[1] + 1.2] };
const OV_S = 0.85;                                               // a escala da ovelha perdida em TODOS os planos (regra 157: o rebanho tem REB_S 0,62: 5%)
// [revisão 1 · 4] NOS OMBROS: o corpo ATRÁS do cartão, deslocado 40 para a direita, na altura dos ombros (v 470); a cabeça um pouco baixa e virada para a câmera
//   (o rosto legível, a ≥ 2% da cabeça do pastor); as pernas penduradas para BAIXO dos dois lados, fora do manto, com as mãos desenhadas POR CIMA
let OMB_Z = 0.42, OMB_V = 470, OMB_DU = 98, OMB_CAB = 0.5, OMB_VIRA = -0.6;
// a OVELHA NOS OMBROS de k: devolve os pontos onde as mãos seguram (o meio das pernas da frente F e de trás Tr)
function ovelhaOmbros(k, t) { const C = atras(poseCartao(k, 300 + OMB_DU, OMB_V), OMB_Z), Rr = camR(), ry = Math.atan2(-Rr.z, Rr.x);
  bicho(OVELHA_P, C.x, C.z, ry, t, { s: OV_S, y: C.y - 0.56 * OV_S, carrega: 1, cab: OMB_CAB, vira: OMB_VIRA, semPernas: true }); }
// as PATAS na frente do peito (uv do cartão): [o topo, atrás do ombro] → [a ponta]; o par da FRENTE sai do ombro direito e a mão ESQUERDA segura a ponta dele, o de TRÁS
//   sai do ombro esquerdo e a DIREITA o segura (cruzam em X no meio do peito, ≥ 100 px abaixo da barba); as mãos ficam do seu lado da linha do meio (regras 77/85)
const PATA_UV = { f: [[430, 494]], t: [[170, 494]] }, MAO_UV = { e: [284, 520], d: [316, 520] };   // [revisão 2 · 2] o topo de cada par (atrás do ombro) e as mãos no PEITO, v 515 (regra 133: 490–520)   // [revisão 1] as mãos JUNTAS na frente do peito, uma sobre a outra, segurando as patas cruzadas; os cotovelos baixos, junto do corpo (regras 82/197)
const MAOS_PATAS = { ...SOLTO_O, ...ikRamo(-1, ...MAO_UV.e, -1), ...ikRamo(1, ...MAO_UV.d, 1) };   // os cotovelos BAIXOS, junto do corpo (os mesmos ramos do 13)
// põe as patas e as mãos desenhadas por cima (DEPOIS do P_: o cartão já no lugar e com a luz do quadro). kp 0 = penduradas atrás do ombro, 1 = cruzadas na frente
// as MÃOS desenhadas por cima das patas: um disco da pele do cartão (×luz do quadro) com o contorno de tinta, no lugar exato da mão desenhada, logo à frente delas
function maosPorCima(k) { const c = cards[k], po = _pose[k];
  for (const [i, sd] of [[0, -1], [1, 1]]) { const [u, v] = bracoPos(po.arms, sd).mao, m = MAO3[i], e = 0.002 * c.m.scale.x; m.g.visible = true;
    m.g.position.copy(frente(poseCartao(k, u, v), 0.06)); m.g.renderOrder = 20; m.g.quaternion.copy(c.m.quaternion); m.tinta.scale.setScalar(23.5 * e); m.pele.scale.setScalar(14.5 * e);
    m.pele.material.color.set(ELENCO[k].pele).multiply(c.m.material.color); m.tinta.material.color.set(INK).multiply(c.m.material.color); m.g.updateMatrixWorld(true); } }
// [revisão 2 · 1] as patas na frente do peito (14–17), cada par na mão do seu lado (pataFinal); kp fica só por compatibilidade
function posPatas(k, kp = 1) { const po = _pose[k]; PATAS.visible = true;
  for (let i = 0; i < 4; i++) { const [uh, vh] = bracoPos(po.arms, i < 2 ? 1 : -1).mao; pataPoe(PATA[i], ...pataFinal(k, i, uh, vh)); }
  PATAS.updateMatrixWorld(true); po.patas = true; maosPorCima(k); _carrega = { k, patas: true }; }
// [revisão 2 · 1] no 13: as patas onde o pegaOvelha as pôs (penduradas = as pernas da ovelha; no kB, indo para as mãos); as mãos por cima só quando as patas vêm à frente
function posPatas13(k) { if (!_pernasP) return; const po = _pose[k]; PATAS.visible = true; _pernasP.P4.forEach(([A, B], i) => pataPoe(PATA[i], A, B)); PATAS.updateMatrixWorld(true);
  if (_kpPega > 0) { po.patas = true; maosPorCima(k); if (_kpPega >= 0.85) _carrega = { k, patas: true }; } }   // [revisão 2] O2 (as mãos nas patas desenhadas) quando elas chegam; antes vale P2 (na ovelha desenhada)
const SEED115 = { pastor: 7, far1: 11, far2: 17, far3: 5, pub1: 31, pub2: 37, mul1: 41, viz1: 43, viz2: 47, viz3: 53 };
Object.assign(SEED, SEED115);
// estado das regras próprias [115] (zerado a cada quadro no render)
let _parabola = false, _carrega = null, _semBronca = null, _cochicha = null, _semGraca = null, _arrepende = null, _festa = null, _ovProt = null, _pegaOv = null;
const CAJ = { ...SOLTO_O, ...ikFora(-1, 95, 640) };   // o pastor com o CAJADO na esquerda, longe do rosto (regra 132: de 092)
// [revisão 1 · 10] onde o cajado LARGADO fica no chão (o pé junto do pé esquerdo do pastor; deitado para trás e um pouco para a esquerda na câmera do 13)
const CAJ_PE = V3(PP[0] - 0.40 * Math.cos(26.5 * Math.PI / 180), 0.02, PP[1] + 0.40 * Math.sin(26.5 * Math.PI / 180)), CAJ_DIR = V3(-0.079, 0, -0.997).normalize(), CAJ_L = 1.37;
// o cajado desenhado no cartão k (o toon2 'p.cajado': de v 965 até 360 acima da mão esquerda) em pontas 3D [pé, topo]
function cajadoDoCartao(k) { const hl = bracoPos(_pose[k].arms, -1).mao; return [doCartao(k, hl[0] + 4, 965), doCartao(k, hl[0] - 4, hl[1] - 360)]; }
// LARGA o cajado: em t0 o desenhado some e o 3D aparece no MESMO lugar; cai (aceleração: ease-in) até o chão em t1 (pé e direção deslizam até CAJ_PE/CAJ_DIR)
function largaCajado(k, t, t0, t1) { if (t < t0) return; const [A0, B0] = cajadoDoCartao(k), f = clamp((t - t0) / (t1 - t0)), q = f * f, d0 = B0.clone().sub(A0).normalize();
  const A = A0.clone().lerp(CAJ_PE, q), d = d0.clone().lerp(CAJ_DIR, q).normalize(); cajado3(A, A.clone().addScaledVector(d, CAJ_L).setY(Math.max(0.02, A.y + d.y * CAJ_L))); }
const cajadoNoChao = () => cajado3(CAJ_PE, CAJ_PE.clone().addScaledVector(CAJ_DIR, CAJ_L));
// o cartão de k já no lugar DESTE quadro (antes do P_), para medir onde a ovelha fica e onde as mãos vão (nada do quadro anterior: regra 198)
function preCartao(k, x, z, pr = {}) { poe(k, x, z); _pose[k] = { aj: 0, sd: 0, lean: pr.lean || 0, bob: pr.bob || 0 }; }
// a ovelha nos OMBROS de k (em x, z, com a pose pr): devolve os braços com as mãos nas pernas dela
function ombros(k, x, z, pr, t) { preCartao(k, x, z, pr); ovelhaOmbros(k, t); _ovProt = 'ombros'; _kpPega = 1; return MAOS_PATAS; }
let _kpPega = 0;   // o quanto as patas já cruzaram na frente do peito NESTE quadro (posto por ombros/pegaOvelha, lido pelo posPatas do mesmo quadro)
// [revisão 1 · 1–3] PEGAR a ovelha (plano 13): ela está na laje ATRÁS do pastor, de perfil, com a anca saindo à esquerda do manto e o peito/cabeça à direita.
//   As mãos vão às duas PONTAS dela (29,80–29,95: a lã que aparece fora do manto, a mão desenhada por cima), ela SOBE atrás dele até os ombros (30,0–30,75), sem
//   nunca passar para a frente do cartão (nada sobre o rosto ou a barba), as pernas penduram (30,3–30,75) e as mãos levam as patas para a frente do peito (30,75–31,15)
const OV_LAJE = () => V3(LED.x, LED_H + 0.56 * OV_S, LED.z);
// [revisão 2 · 3] onde as mãos pegam a lã (locais): a DIREITA embaixo da barriga, do lado do peito (encosta em "pega", 30,00); a ESQUERDA na anca, quando ela chega ao ombro
const R_PT = V3(-0.05, 0.40, 0), A_PT = V3(-0.42, 0.46, 0);
// [revisão 2 · 1] as PERNAS da ovelha perdida no 13 são as PATAS desde o 1º quadro, cada uma no lugar EXATO da perna da ovelha() (o mesmo pivô e a mesma ponta): nenhuma troca
//   de forma ou cor; depois cada par gira, contínuo, até a mão do seu lado. PATA 0,1 = as da frente (pernas 2,3, ombro direito); 2,3 = as de trás (pernas 0,1, ombro esquerdo)
const PATA_DE = [2, 3, 0, 1], perna3 = i => { const p = OVELHA_P.pernas[PATA_DE[i]]; return [p.localToWorld(V3(0, 0, 0)), p.localToWorld(V3(0, -0.37, 0))]; };
// a pata i na frente do peito com a mão (uh, vh) do seu lado: o topo atrás do ombro, o casco passando 22 px da mão; o par lado a lado em PROFUNDIDADE (± 0,03 m: na tela
//   lê como UMA perna, como a ovelha de perfil; lado a lado na tela virava uma tábua)
function pataFinal(k, i, uh, vh) { const [ua, va] = PATA_UV[i < 2 ? 'f' : 't'][0], dz = i % 2 ? 0.03 : -0.03, pt = (u, v, d) => d >= 0 ? frente(poseCartao(k, u, v), d) : atras(poseCartao(k, u, v), -d);
  const du = uh - ua, dv = vh + 8 - va, L = Math.hypot(du, dv) || 1, x = 22 / L; return [pt(ua, va, -0.06 + dz), pt(uh + du * x, vh + 8 + dv * x, 0.035 + dz)]; }
let _pernasP = null;   // [[A, B] × 4] do quadro (posto pelo pegaOvelha, usado pelo posPatas13 DEPOIS do P_), e se as mãos já seguram as pernas
// [revisão 2 · 4] a mão num ARCO em volta do ombro (raio r0 → r1, ângulo a0 → a1): o braço fica ESTICADO (r ≥ 240) no meio do caminho, nunca dobrado com o cotovelo
//   para fora na altura do quadril; o ângulo só começa a girar depois que o braço estica (lag)
function arcoOmbro(sd, A, B, f, lag = 0) { const sx = OMBRO[sd], pa = [Math.hypot(A[0] - sx, A[1] - 455), Math.atan2(A[0] - sx, A[1] - 455)], pb = [Math.hypot(B[0] - sx, B[1] - 455), Math.atan2(B[0] - sx, B[1] - 455)];
  const g = lag > 0 ? (f < lag ? sm(f / lag) : 1) : 0, r = lag > 0 ? (f < lag ? lerp(pa[0], 241, g) : lerp(241, pb[0], (f - lag) / (1 - lag))) : lerp(pa[0], pb[0], f) + 5 * Math.sin(Math.PI * f);
  const a = lerp(pa[1], pb[1], lag > 0 ? sm(clamp((f - lag * 0.6) / (1 - lag * 0.6))) : f); return [sx + r * Math.sin(a), 455 + r * Math.cos(a)]; }
const T_OMB = 30.64, T_PEITO = 30.98;   // [r3 · 2] a mão direita solta a barriga quando ela já descansa nos ombros (≤ 3 cm: 30,63) e chega à pata do peito antes do kB passar da metade (31,0)
function pegaOvelha(k, x, z, pr, t) { preCartao(k, x, z, pr); const Rr = camR(), ryP = Math.atan2(-Rr.z, Rr.x);
  const C0 = OV_LAJE(), C3 = atras(poseCartao(k, 300 + OMB_DU, OMB_V), OMB_Z);
  // [revisão 2 · 1–4] a mão direita ESTICA até a barriga dela (ki) e ENCOSTA em "pega" (30,00), à vista; ela SOBE ao lado dele até os ombros (k1) com a mão embaixo da
  //   barriga (o cotovelo BAIXO); em 30,40 ela segue no embalo até os ombros e o braço pende por fora e sobe rente à barriga até o peito; a esquerda também (kL, a concha
  //   do motor, em tempos diferentes: as mãos nunca se encontram abaixo do cinto); as pernas penduram (kc) e, em "coloca", cada par vem PELO LADO, por cima do cinto, até a mão do seu lado (kB)
  const ki = clamp((t - 29.80) / 0.20), k1 = ease(t, 30.05, 30.72), kc = ease(t, 30.20, 30.62), kL = clamp((t - 30.42) / 0.28), kB = ease(t, 30.86, 31.15);
  const C = C0.clone().lerp(C3, k1); C.addScaledVector(atras(V3(0, 0, 0), 1), 0.08 * Math.sin(Math.PI * k1));   // um arco para TRÁS no meio da subida (longe do cartão)
  bicho(OVELHA_P, C.x, C.z, lerp(OV_RY, ryP, k1), t, { s: OV_S, y: k1 > 0 ? C.y - 0.56 * OV_S : LED_H, carrega: kc, cab: OMB_CAB * kc, vira: OMB_VIRA * kc, semPernas: true });
  OVELHA_P.G.updateMatrixWorld(true);
  const gB = OVELHA_P.G.localToWorld(R_PT.clone()), b = uvVis(k, gB), L0 = [0, 1, 2, 3].map(perna3);
  // as pernas: penduradas (as da ovelha, o mesmo objeto desde o 1º quadro) até o kB; no kB cada uma gira, contínua, até a mão do seu lado (pataFinal)
  const F = [0, 1, 2, 3].map(i => pataFinal(k, i, ...(i < 2 ? MAO_UV.d : MAO_UV.e))), P4 = L0.map(([A, B], i) => kB > 0 ? [A.clone().lerp(F[i][0], kB), B.clone().lerp(F[i][1], kB)] : [A, B]);
  // a DIREITA
  let R; const m1 = [421, 690];
  if (t < 30.0) { const h = arcoOmbro(1, m1, b, sm(ki)); R = ikRamo(1, h[0], h[1], ki < 0.5 ? 1 : -1); }
  // [r3 · 2] a mão direita FICA na barriga dela (b) até ela DESCANSAR nos ombros (T_OMB: o corpo a < 3 cm do lugar); só então vem, curta, pela frente do peito até a pata
  else if (t < T_OMB) R = ikRamo(1, b[0], b[1], -1);
  else if (t < T_OMB + 0.10) R = angCaminho({ ...SOLTO_O, ...ikRamo(1, b[0], b[1], -1) }, SOLTO_O, (t - T_OMB) / 0.10);   // ela já descansa: a mão solta e o braço pende por FORA
  else R = conchaDe(SOLTO_O, (t - T_OMB - 0.10) / (T_PEITO - T_OMB - 0.10), MAOS_PATAS);   // e sobe rente à barriga até o peito (a concha do motor; nunca passa pela barba)
  // a ESQUERDA: solta até 30,40; sobe rente à barriga até o peito (a concha do motor: o cotovelo colado ao corpo)
  const Lc = conchaDe(SOLTO_O, kL, MAOS_PATAS), arms = { ...SOLTO_O, armL: Lc.armL, bendL: Lc.bendL, armR: R.armR, bendR: R.bendR };
  const toca = t >= 30.0 - 1e-6 && t < T_OMB, naMao = t >= 30.04 && t < T_OMB;
  // [revisão 2 · a] a PEGADA medida no DESENHO da ovelha (a lã da barriga, gB), nunca na mão; depois de 30,40 valem P2 (as mãos na ovelha desenhada) e O2 (nas patas)
  _pega = { nome: 'ovelha', naMao, tocando: toca, mao: poseCartao(k, ...bracoPos(arms, 1).mao), grip: gB.clone(), obj: OVELHA_P.G, dono: k, lado: 1, animal: true };
  _ovProt = 'pega'; if (t >= 30.0 - 1e-6) _pegaOv = { k, esq: kB >= 0.5, dir: t < T_OMB || kB >= 0.5 }; _kpPega = kB; _pernasP = { P4 };
  return arms; }
// o PÃO na mão (de 047/066: um pão redondo pequeno desenhado na mão, por baixo dos dedos), à altura do peito, cada um do seu lado
const PAO_JR = { ...SOLTO_O, ...ikBaixo(1, 420, 560), paoMao: 'd' };
const PARAB_E = { ...SOLTO_O, ...ikBaixo(-1, 165, 568), concha: 'e' };   // [revisão 1 · 7] a palma ESQUERDA aberta (a direita segura o pão mordido)
const PAO_DR = { ...SOLTO_O, ...ikBaixo(-1, 180, 560), paoMao: 'e' };
const PAO_ER = { ...SOLTO_O, ...ikBaixo(1, 420, 560), paoMao: 'd' };
// os VIZINHOS na festa (17): em volta dele, à direita, sem cabeça sobre cabeça
const CASA_P16 = [PORTA_P[0] - 0.8, CASA_PP[1]];   // onde ele PARA diante de casa (o fim do 15a), a porta à DIREITA dele, longe da cabeça (regra 109)
const VIZ_F = { viz1: [PORTA_P[0] + 3.40, CASA_PP[1] + 0.3], viz2: [PORTA_P[0] + 2.60, CASA_PP[1] + 0.4] }, CASA_P17 = [PORTA_P[0] + 4.17, CASA_PP[1] + 1.9];   // [revisão 2] ele um pouco À FRENTE deles (maior: as mãos no peito longe da barba)   // [revisão 2] ele um pouco À FRENTE deles (maior: as mãos no peito longe da barba)   // [revisão 1] no 17: na parede, à direita da porta (as cabeças longe do batente e da quina); os vizinhos à esquerda dele
const VIZ_G = { viz1: [PORTA_P[0] - 3.275, -4.3], viz2: [PORTA_P[0] - 2.425, -4.35], viz3: [PORTA_P[0] - 1.575, -4.25] };   // [revisão 2 · 6] entre a porta deles e a do pastor (as duas fora do quadro)   // [revisão 1 · 5] no 15b: os TRÊS vizinhos na porta deles
const VIZ_15 = { viz1: [CASA_PP[0] + 0.75, CASA_PP[1] - 1.5], viz2: [CASA_PP[0] + 1.5, CASA_PP[1] - 1.6] };
let _fogo = false, _passaros = [], _inimigo = false, _nao = null, _maoGesto = null, _sai = null, _mult = null;
let _jcAnt = null, _visAnt = null, _entra = null, _suor = null, _alq = null, _lampa = null, _brilhoPeito = [], _maoPeito = null, _cesto = null, _acende = [];
// [v100 rev · regras 3/82/183] o 'NÃO': a palma à frente do PEITO (v 489: ≥ 2/3 do cinto ao queixo), cotovelo baixo
const NAO_D = { ...SOLTO_O, ...ikBaixo(1, 334, 489), palmas: 'd', palmasK: 0.85 };
// [101] a mão no peito ALTA e deitada (punho em v 457), pelo caminho por DENTRO (gesto)
// [105 revisão · v106] a mão no peito DESCE da gola para o MEIO do peito (punho em v 496; o de 101, v 457, ficava na gola e lia como "convencido"), com o cotovelo
//   JUNTO do corpo (logo abaixo do ombro: u 208); vale para 10, 11, 24 e 25. (Rule 82: ≥ 2/3 do cinto ao queixo com a cabeça um pouco baixa, queixo ≥ 0,2)
const PEITO_S = { ...SOLTO_O, ...ikBaixo(-1, TESTE === 'gola' ? 285 : 298, TESTE === 'gola' ? 457 : 496) };
// [105 revisão · v106] o 'não precisa' do amigo: a PALMA desce para a frente do peito (punho em v 518, dedos a meio: as pontas ≥ 50 px abaixo do queixo), cotovelo junto do corpo
const ABRE_AM = { ...ikRamo(-1, 236, 476, -1), ...ikRamo(1, 364, 476, 1), concha: true };   // [105 revisão] os amigos abrem as mãos: conchas ALTAS (acima da barriga: regra 197), cada uma do seu lado
const NAO_AM = { ...SOLTO_O, ...ikBaixo(1, 312, 518), palmas: 'd', palmasK: 0.5 };
const peitoS = k => gesto(PEITO_S, k);
const ABRE_S = { ...ikBaixo(-1, 112, 480), ...ikBaixo(1, 488, 480), concha: true };
const abreS = k => ({ ...angMix(SOLTO_O, ABRE_S, k), ...(k > 0.5 ? { concha: true } : {}) });
// [105] "vai": a mão direita estendida para a direita, palma PARA CIMA (regras 58/75), cotovelo baixo; "vai" com a esquerda (para quem está à esquerda)
const VAI_D = TU_B, VAI_E = TU_EB;
// [105] "vem": a palma para CIMA balançando para si (CHAMA de 087, ramo do cotovelo fixo: regra 48), com a amplitude crescendo do zero (sem salto)
const vem = (t, k) => { const P = CHAMA(t), S = SOLTO_O; return k >= 1 ? P : { ...reta(S, { ...S, armL: P.armL, bendL: P.bendL }, k), ...(k > 0.5 ? { concha: 'e' } : {}) }; };
const FAMILIA = e => ({ angry: 'raiva', bravo: 'raiva', grita: 'raiva', firme: 'raiva', falaFirme: 'raiva', focus: 'raiva', falaFocus: 'raiva', corajoso: 'raiva', falaCorajoso: 'raiva',
  sad: 'triste', falaTriste: 'triste', medo: 'triste', falaMedo: 'triste', chora: 'triste', falaChora: 'triste', angustia: 'triste', falaAngustia: 'triste', tired: 'triste',
  alegre: 'alegre', falaAlegre: 'alegre', happy: 'alegre', serenoSorri: 'alegre', ternura: 'alegre', ri: 'alegre', choque: 'choque', falaChoque: 'choque', surprised: 'choque',
  perplexo: 'duvida', confuso: 'duvida', falaConfuso: 'duvida', sorrisoFalso: 'trama', disfarca: 'trama' })[e] || 'neutro';   // [100 rev + 101] a família da expressão no corte (regra 81)
let _meio = {};
let _cura = null, _digno = null, _levanta = null, _semArma = true;
// [105] a LUZ DA CURA (Deus só como luz, depois que Jesus fala de longe): um FEIXE suave (peças alongadas do pool 'p') que desce de FORA do quadro, por cima, ATRÁS do
//   desenho do catre (sai pelas bordas do corpo: regra 13), até o peito do servo; posto DEPOIS do catre() do quadro (W11)
function luzCura(o) { if (o <= 0.01 || !_cama) return; const P = atras(peitoCama(), 0.12), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  for (let i = 0; i < 4; i++) { const Q = P.clone().addScaledVector(U0, 0.45 + i * 0.85); glowT('p', Q.x, Q.y, Q.z, 1.05, 0.28 * o, 3.2); }
  const M = P.clone().addScaledVector(U0, 1.9); glowT('p', M.x, M.y, M.z, 0.5, 0.3 * o, 4.4); }
// o começo do fio da cura: um ponto DENTRO do quadro, no alto, na profundidade do peito
// [105 revisão · v106 · regra 35] as CONTAS DA CURA em CURVA e em LEQUE: espaçamento e tamanho IRREGULARES (a fila reta e regular lia como colar ou terço);
//   a conta da frente chega ao peito em "mesma" (k = 1). Registradas como transferência (_fios: AUDIT de contas à vista e destino) e em _contas (AUDIT da fila reta)
let _contas = [];
function contasCura(cv, t, k, o) { if (o <= 0.001 || k <= 0.001) return; const reg = { nome: 'cura', contas: [], destino: cv.getPointAt(1) }; _fios.push(reg); const Rr = camR(), n = 11;
  for (let i = 0; i < n; i++) { const u = TESTE === 'filaReta' ? ((i / n + t * 0.5) % 1) : ((i / n + 0.55 * (rnd(i * 3.1) - 0.5) / n + t * (0.42 + 0.16 * rnd(i * 1.7))) % 1 + 1) % 1; if (u > k) continue;
    const P = cv.getPointAt(u), lado = TESTE === 'filaReta' ? 0 : (rnd(i * 5.3) - 0.5) * 0.36 * Math.sin(Math.PI * u), sz = TESTE === 'filaReta' ? 0.12 : 0.12 * (0.6 + 0.8 * rnd(i * 7.9));
    const m = glowT('b', P.x + Rr.x * lado, P.y, P.z + Rr.z * lado, sz, o * (0.75 + 0.25 * Math.sin(u * 40 + t * 5))); if (m) { _parts.push(['fio', m]); reg.contas.push(m); _contas.push(m); } }
  const P = cv.getPointAt(Math.min(1, k)), m = glowT('b', P.x, P.y, P.z, 0.16, o * 0.9); if (m) { _parts.push(['fio', m]); reg.contas.push(m); } }
const altoNaTela = (P, nx, ny) => { const d = cam.position.distanceTo(P); return V3(nx, ny, 0.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(d).add(cam.position); };

// ═════════ [116] LUGARES NOVOS E ADEREÇOS (todos longe dos lugares herdados: um chão nunca invade o outro) ═════════
// Nazaré = a rua de 110 (a casa de barro em HX, o pátio ao lado da porta); as MONTANHAS e a CASA DE ZACARIAS = o monte de 087 e a casa do pastor de 115 (x = PX);
// o MAGNIFICAT (moldura dourada) em GX = 2400; ABRAÃO numa colina ao entardecer em GX + 40; o SINAL NO CÉU em VX = 3200 (no ar, sem chão); o DESERTO em DX = 3800.
const GX = 2400, ABX = GX + 40, VX = 3200, VY = 30, DX = 3800;
// ——— o chão do Magnificat e da colina de Abraão (capim dourado), morros ao fundo ———
{ add(scene, new THREE.Mesh(box(150, 0.06, 150), toon('#ffffff', { map: capim('#b2aa60', 42) })), GX + 20, 0, -30, 0);
  morros(GX + 20, -85, 6, 170);
  add(scene, new THREE.Mesh(elipG(5.5, 1.1, 4.0, 28, 16), toon('#ffffff', { map: capim('#a8a05a', 4) })), ABX, -0.55, -0.6, 0);   // a colina de Abraão (o topo 0,55 m acima)
}
// ——— o DESERTO: areia, dunas suaves ao fundo, pedras, a palmeira do oásis, a TENDA, a fonte e a esteira com pão e água (o "lugar preparado") ———
const areiaTx = terraTx('#e2c48a', 40);
const OASIS = V3(DX + 0.6, 0, -1.6);   // o centro do lugar preparado (a esteira)
{ add(scene, new THREE.Mesh(box(150, 0.06, 150), toon('#ffffff', { map: areiaTx })), DX, 0, -30, 0);
  for (const [dx, dz, rx, ry] of [[-14, -40, 22, 5], [12, -48, 26, 6.5], [38, -55, 24, 6], [-40, -52, 28, 7]]) add(scene, new THREE.Mesh(elipG(rx, ry, 9, 28, 14), toon('#ffffff', { map: terraTx('#dcb87a', 3) })), DX + dx, 0, dz, 0);
  rocha(DX - 7.5, -5.5, 0.8, 1, 0.7); rocha(DX + 8.5, -6.5, 0.9, 3, 0.7); rocha(DX - 3.0, -9.0, 0.6, 2, 0.75);
  palmeira(OASIS.x + 2.4, OASIS.z - 1.9, 3.6); palmeira(OASIS.x - 3.2, OASIS.z - 2.6, 3.2);
  // a TENDA de pano listrado (pirâmide de 4 lados) com a entrada escura virada para a câmera
  const pano = textura('#e8d4b0', g => { g.fillStyle = 'rgba(170,80,50,.55)'; for (let i = 0; i < 6; i++) g.fillRect(i * 90, 0, 32, 512); }, 1);
  const tenda = add(scene, new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.9, 4, 1), toon('#ffffff', { map: pano })), OASIS.x + 1.4, 0.95, OASIS.z - 1.6, 0.03); tenda.rotation.y = Math.PI / 4;
  const porta = new THREE.Shape(); porta.moveTo(-0.32, 0); porta.lineTo(0.32, 0); porta.lineTo(0, 1.05); porta.closePath();
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta), new THREE.MeshBasicMaterial({ color: '#4a2e22' })), OASIS.x + 1.4, 0.02, OASIS.z - 0.52, 0);
  // a FONTE (água azul com a borda clara) e a esteira
  const ag = new THREE.Mesh(new THREE.CircleGeometry(0.55, 28), toon('#5aa8d0', { polygonOffset: true, polygonOffsetFactor: -3 })); ag.rotation.x = -Math.PI / 2; ag.position.set(OASIS.x - 1.6, 0.045, OASIS.z - 0.6); ag.scale.set(1.3, 1, 1); scene.add(ag);
  const bd = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.66, 28), toon('#c8b088', { polygonOffset: true, polygonOffsetFactor: -2 })); bd.rotation.x = -Math.PI / 2; bd.position.set(OASIS.x - 1.6, 0.044, OASIS.z - 0.6); bd.scale.set(1.3, 1, 1); scene.add(bd);
  add(scene, new THREE.Mesh(box(1.1, 0.02, 0.7), toon('#b8543a')), OASIS.x, 0.04, OASIS.z, 0.01);   // a esteira
  // o PÃO (achatado, dourado-castanho, com cortes: regra 137) num cesto baixo e o JARRO de água
  const cb = add(scene, new THREE.Mesh(cil(0.2, 0.15, 0.13, 16), toon('#a8743e')), OASIS.x - 0.22, 0.115, OASIS.z + 0.05, 0.012);
  for (const [dx, dz, ry] of [[-0.07, 0.02, 0.3], [0.08, -0.03, -0.5]]) { const p = new THREE.Group(); scene.add(p); p.position.set(OASIS.x - 0.22 + dx, 0.2, OASIS.z + 0.05 + dz); p.rotation.y = ry;
    add(p, new THREE.Mesh(elipG(0.11, 0.045, 0.08, 16, 10), toon('#c8843a')), 0, 0, 0, 0.008); for (const s of [-1, 1]) add(p, new THREE.Mesh(box(0.018, 0.01, 0.09), toon('#f0d090')), s * 0.04, 0.04, 0, 0); }
  add(scene, new THREE.Mesh(cil(0.07, 0.11, 0.34, 14), toon('#c06a3a')), OASIS.x + 0.3, 0.21, OASIS.z - 0.05, 0.012);
  add(scene, new THREE.Mesh(cil(0.045, 0.06, 0.08, 12), toon('#c06a3a')), OASIS.x + 0.3, 0.42, OASIS.z - 0.05, 0.01); }
// ——— os PEDESTAIS de pedra do Magnificat ("derruba poderosos, levanta humildes"): blocos que descem e sobem (o topo é o chão de quem está em cima) ———
const PED_X = { rico: GX + 0.52, pobre: GX - 0.52 }, PED_Z = 0.0, PED_ALTO = 1.0;
const PEDESTAL = Object.fromEntries(['rico', 'pobre'].map(k => { const m = add(scene, new THREE.Mesh(box(0.62, 1, 0.5), toon('#b8a07a')), PED_X[k], 0.5, PED_Z - 0.12, 0.025); m.visible = false; return [k, m]; }));
function pedestal(k, h) { const m = PEDESTAL[k]; m.visible = h > 0.02; m.scale.y = Math.max(0.02, h); m.position.y = Math.max(0.02, h) / 2; m.updateMatrixWorld(); return Math.max(0, h); }
// ——— o PÃO que DESCE no cesto do pobre e as MOEDAS que escorregam das mãos do rico ———
const SOMBRA_CE = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20), SOMBRA_C); SOMBRA_CE.rotation.x = -Math.PI / 2; SOMBRA_CE.visible = false; scene.add(SOMBRA_CE);   // [r3 · 3] a sombra de contato do cesto pousado (o SOMBRA_C das bancas)
const PAES_C = Array.from({ length: 3 }, () => { const G = new THREE.Group(); scene.add(G); add(G, new THREE.Mesh(elipG(0.075, 0.032, 0.055, 14, 8), toon('#c8843a')), 0, 0, 0, 0.007);
  for (const s of [-1, 1]) add(G, new THREE.Mesh(box(0.012, 0.008, 0.06), toon('#f0d090')), s * 0.03, 0.03, 0, 0); G.visible = false; return G; });
// ——— o SINAL NO CÉU (VX, a VY m de altura, sem chão): as NUVENS da visão, a LUA crescente, as 12 ESTRELAS da coroa, a aura de SOL e o DRAGÃO ———
const nuvVisao = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.15, fog: false });
const NUV_V = [];
function nuvemV(x, y, z, s, grupo = null) { const g = new THREE.Group(); (grupo || scene).add(g); NUV_V.push(g);
  for (const [dx, dy, k] of [[0, 0, 1], [-0.85, -0.12, 0.72], [0.9, -0.14, 0.78], [0.3, 0.32, 0.7], [-0.4, 0.25, 0.6]]) add(g, new THREE.Mesh(esfera(s * 0.5 * k, 14, 10), nuvVisao), dx * s * 0.6, dy * s * 0.6, 0, 0.0).scale.set(1.35, 0.72, 0.8);
  g.position.set(x, y, z); return g; }
// o banco de nuvens abaixo da mulher (de onde o sinal "aparece") e o de baixo à direita (onde o dragão fica e some)
for (const [dx, dy, dz, s] of [[-2.6, -1.6, -1.5, 2.6], [0.4, -2.0, -2.2, 3.0], [3.4, -1.7, -1.6, 2.4], [-5.2, -2.4, -4, 3.2], [6.0, -2.6, -4.5, 3.4]]) nuvemV(VX + dx, VY + dy, dz, s);
const NUV_PISO = NUV_V.slice(0, 5), NUV_PISO_Y = NUV_PISO.map(g => g.position.y);   // [revisão v117 · 5] no 21 o banco da frente desce (o dragão à vista entre ele e a mulher)
const NUV_DRAGAO = new THREE.Group(); scene.add(NUV_DRAGAO);   // as nuvens NA FRENTE do dragão (cobrem o corpo; no fim cobrem tudo)
for (const [dx, dy, dz, s] of [[2.0, -6.4, -14, 4.6], [6.6, -6.9, -14.5, 5.2], [11.0, -6.5, -15, 4.8], [-2.2, -7.2, -15, 4.4]]) nuvemV(VX + dx, VY + dy, dz, s, NUV_DRAGAO);
// o FUNDO estrelado da visão: pontinhos fixos numa placa distante (textura; nenhuma estrela perto de cabeça nenhuma: E1)
const FUNDO_V = (() => { const cv = canvas(1024, 1024), g = cv.getContext('2d');
  for (let i = 0; i < 170; i++) { const x = rnd(i * 7.7) * 1024, y = rnd(i * 3.1) * 1024, r = 1.2 + rnd(i * 1.3) * 2.2; g.fillStyle = `rgba(255,248,226,${0.45 + 0.5 * rnd(i * 9.1)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, depthWrite: false, fog: false })); m.renderOrder = -5; m.visible = false; scene.add(m); return m; })();
// a LUA crescente deitada como um barco, as pontas para CIMA (sob os pés), clara e com contorno
const LUA_PE = mkAdereco(520, 200, g => { g.save(); g.beginPath(); g.ellipse(260, 40, 240, 150, 0, 0.08 * Math.PI, 0.92 * Math.PI); g.ellipse(260, 10, 205, 105, 0, 0.88 * Math.PI, 0.12 * Math.PI, true); g.closePath();
  g.fillStyle = '#fff1c4'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.restore(); }, 0.0021);
// as ESTRELAS da coroa: 5 pontas douradas, com contorno (cada uma separada: regras 134/179)
const ESTRELA_C = () => mkAdereco(120, 120, g => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 22 : 52; g.lineTo(60 + r * Math.cos(a), 62 + r * Math.sin(a)); } g.closePath();
  g.fillStyle = '#ffd84a'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(52, 52, 7, 0, 7); g.fillStyle = '#fff6c8'; g.fill(); }, 0.001);
const COROA = Array.from({ length: 12 }, ESTRELA_C);
// as TRÊS LUAS do céu dos "três meses" (crescentes em pé, claras, separadas)
const LUAS3 = Array.from({ length: 3 }, () => mkAdereco(200, 260, g => { g.beginPath(); g.arc(110, 130, 110, 0.5 * Math.PI, 1.5 * Math.PI); g.arc(150, 130, 92, 1.42 * Math.PI, 0.58 * Math.PI, true); g.closePath();
  g.fillStyle = '#fff6dc'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }, 0.02));
// o DRAGÃO VERMELHO: uma figura DISTANTE e calma (regras 20/107/185 + pedido): corpo de serpente enrolado nas nuvens, pescoço em S, cabeça de perfil com dois chifrinhos
//   redondos, BOCA FECHADA (um traço, sem dentes), olho calmo meio fechado, sem garras, sem asas, sem fogo; o tom é avermelhado e "lavado" pela distância
function desenhaDragao(g) { const c1 = '#c8463e', c2 = '#962e32', bar = '#eaa070';
  g.lineJoin = 'round'; g.lineCap = 'round';
  // a cauda enrolada à direita
  g.beginPath(); g.moveTo(1180, 760); g.bezierCurveTo(1330, 700, 1360, 560, 1250, 520); g.bezierCurveTo(1170, 495, 1150, 590, 1215, 600); g.lineWidth = 70; g.strokeStyle = INK; g.stroke(); g.lineWidth = 54; g.strokeStyle = c1; g.stroke();
  // o corpo (dobras) e o pescoço em S que sobe à esquerda
  g.beginPath(); g.moveTo(1200, 900); g.bezierCurveTo(1150, 700, 900, 720, 820, 820); g.bezierCurveTo(740, 920, 560, 900, 520, 760); g.bezierCurveTo(480, 620, 600, 520, 560, 400);
  g.bezierCurveTo(530, 310, 430, 270, 360, 300); g.lineWidth = 196; g.strokeStyle = INK; g.stroke(); g.lineWidth = 178; g.strokeStyle = c1; g.stroke();
  // a barriga clara (faixa) ao longo do corpo
  g.beginPath(); g.moveTo(1165, 905); g.bezierCurveTo(1120, 760, 910, 770, 840, 860); g.bezierCurveTo(760, 960, 520, 930, 470, 770); g.bezierCurveTo(440, 660, 540, 560, 505, 430);
  g.lineWidth = 46; g.strokeStyle = bar; g.stroke();
  for (let i = 0; i < 9; i++) { const k = i / 8, x = 480 + 40 * Math.sin(k * 3) + k * 10, y = 860 - k * 420; g.beginPath(); g.moveTo(x - 22, y); g.lineTo(x + 22, y + 6); g.lineWidth = 6; g.strokeStyle = '#c07850'; g.stroke(); }
  // as costas com BOSSAS redondas (nada pontudo)
  for (const [x, y] of [[1090, 720], [960, 722], [700, 905], [610, 880], [620, 590], [640, 470]]) { g.beginPath(); g.arc(x, y, 30, 0, 7); g.fillStyle = c2; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  // a CABEÇA de perfil (focinho para a ESQUERDA), arredondada
  g.beginPath(); g.ellipse(300, 300, 150, 98, -0.08, 0, 7); g.fillStyle = c1; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(190, 330, 88, 60, -0.1, 0, 7); g.fillStyle = c1; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();   // o focinho
  g.beginPath(); g.ellipse(250, 300, 120, 80, -0.08, 0, 7); g.fillStyle = c1; g.fill();   // (cobre a junção)
  // a BOCA FECHADA: um traço calmo, sem dentes
  g.beginPath(); g.moveTo(120, 352); g.quadraticCurveTo(200, 372, 280, 350); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(140, 312, 9, 0, 7); g.fillStyle = INK; g.fill();   // a narina
  // o OLHO calmo, meio fechado (pálpebra reta por cima)
  g.beginPath(); g.ellipse(330, 268, 30, 22, 0, 0, 7); g.fillStyle = '#fff4dc'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(322, 274, 11, 0, 7); g.fillStyle = INK; g.fill();
  g.beginPath(); g.ellipse(330, 260, 33, 18, 0, Math.PI, 0); g.fillStyle = c2; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  // dois CHIFRINHOS redondos para trás
  for (const [x, y, a] of [[370, 215, -0.5], [420, 232, -0.3]]) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.ellipse(0, -34, 16, 40, 0.35, 0, 7); g.fillStyle = '#f2d6a0'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.restore(); }
}
const DRAGAO = mkAdereco(1400, 1000, desenhaDragao, 0.0105);
DRAGAO.m.material.fog = false;
// a AURA DE SOL da mulher ("vestida do sol"): brilhos quentes ATRÁS do cartão (regra 13), um halo largo e RAIOS longos sem contorno (regra 116) saindo de trás do corpo
const RAIOS_N = 14;
function auraSol(k, o, kr = 1) { if (o <= 0.01) return; const c = cards[k].m, s = c.scale.x, P = atras(poseCartao(k, 300, 560), 0.25);
  for (const [w, h, a] of [[3.2, 3.6, 0.55], [2.1, 2.6, 0.5]]) { const m = glowT('q', P.x, P.y, P.z, w * s * (0.6 + 0.4 * o), a * o, h * s * (0.6 + 0.4 * o)); if (m) m.userData.aura = k; }
  for (let i = 0; i < RAIOS_N; i++) { const ang = i / RAIOS_N * Math.PI * 2 + 0.11, L = (1.5 + 0.35 * (i % 2)) * s * kr, R = 0.55 * s, Q = P.clone().add(V3(0, 0, 0)), Ux = camR(), Uy = V3(0, 1, 0).applyQuaternion(cam.quaternion);
    Q.addScaledVector(Ux, Math.cos(ang) * (R + L / 2)).addScaledVector(Uy, Math.sin(ang) * (R + L / 2));
    const m = glowT('q', Q.x, Q.y, Q.z, 0.16 * s, 0.42 * o * kr, L); if (m) { m.rotateZ(ang - Math.PI / 2); m.userData.aura = k; } } }
// o BEBÊ enrolado (o desenho do toon2, aprovado em 019/078): o MESMO desenho que o 'colo' do cartão (o centro da manta em (300, 600) do cartão), como adereço solto
//   que SOBE na luz (o desenho no cartão some no MESMO quadro em que o adereço aparece no mesmo lugar e tamanho: regra 43)
const BEBE_A = mkAdereco(280, 180, g => bebe(g, 145, 95, true), 0.002);
const BEBE_UV = [295, 595];   // o centro do adereço = o do bebê desenhado no colo (o 'colo' do toon2: em (300, 600))
// o FEIXE que desce de fora do quadro até um PONTO (o feixe de 105/110/108, aprovado: as MESMAS peças alongadas do pool 'p'; só o ponto de chegada muda)
let _feixeP = null;
function feixeEm(P, o, kd, larg = FEIXE_LARG) { if (o <= 0.01) return; const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), dz = (1 - kd) * FEIXE_ALTO, ms = [];
  for (let i = 0; i < 4; i++) { const Q = P.clone().addScaledVector(U0, 0.45 + i * 0.85 + dz), m = glowT('p', Q.x, Q.y, Q.z, 1.05 * larg, 0.28 * o, 3.2); if (m) { m.userData.feixe = 'largo'; ms.push(m); } }
  const M = P.clone().addScaledVector(U0, 1.9 + dz), m = glowT('p', M.x, M.y, M.z, 0.5 * larg, 0.3 * o, 4.4); if (m) { m.userData.feixe = 'meio'; ms.push(m); }
  _feixeP = { ms, P, U0, kd, ponta: P.y + (0.45 + dz) * U0.y - 1.0 }; }
// [108] o FEIXE sobre um cartão (feixeDesce de 108-romanos8-35, aprovado na 6ª rodada: copiado sem mudar)
let _feixe = null; const FEIXE_ALTO = 4.5, FEIXE_LARG = 1.5, FEIXE_O = 0.72;
function feixeDesce(k, o, kd) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 470), 0.12), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), dz = (1 - kd) * FEIXE_ALTO, ms = [];
  for (let i = 0; i < 4; i++) { const Q = P.clone().addScaledVector(U0, 0.45 + i * 0.85 + dz), m = glowT('p', Q.x, Q.y, Q.z, 1.05 * FEIXE_LARG, 0.28 * o, 3.2); if (m) { m.userData.feixe = 'largo'; ms.push(m); } }
  const M = P.clone().addScaledVector(U0, 1.9 + dz), m = glowT('p', M.x, M.y, M.z, 0.5 * FEIXE_LARG, 0.3 * o, 4.4); if (m) { m.userData.feixe = 'meio'; ms.push(m); }
  _feixe = { k, ms, P, U0, kd, ponta: P.y + (0.45 + dz) * U0.y - 1.0 }; }
// [108] o halo ATRÁS do peito de quem recebe a luz (luzAtras de 108)
function luzAtras(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 470), 0.15), Q = atras(poseCartao(k, 300, 480), 0.15), s = cards[k].m.scale.x;
  const a = glowT('p', P.x, P.y, P.z, 0.98 * s, 0.5 * o, 1.6 * s), b = glowT('p', Q.x, Q.y, Q.z, 1.08 * s, 0.22 * o, 1.75 * s); for (const m of [a, b]) if (m) m.userData.luzDe = k; }
// as FAGULHAS de alegria ATRÁS da barriga (o bebê que salta): pontinhos quentes que saem pelas bordas do corpo, nunca por cima dele (regras 13/198)
function fagulhas(k, t, t0, o = 1) { const a = t - t0; if (a < 0 || a > 1.1) return; const P0 = atras(poseCartao(k, 300, 650), 0.1), s = cards[k].m.scale.x, Ux = camR(), Uy = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  for (let i = 0; i < 9; i++) { const ang = (i / 9) * Math.PI * 2 + 0.3, r = (0.12 + 0.5 * Math.sqrt(a / 1.1)) * s, f = 1 - a / 1.1, Q = P0.clone().addScaledVector(Ux, Math.cos(ang) * r * 1.25).addScaledVector(Uy, Math.sin(ang) * r);
    const m = glowT('q', Q.x, Q.y, Q.z, 0.16 * s, 0.85 * o * f * Math.min(1, a / 0.12)); if (m) m.userData.fagulha = k; } }
// [116] estado das regras próprias (zerado a cada quadro no render)
let _faiscas = [], _barriga = {}, _semSombra = {}, _donos = [], _sinal = null, _dragao = null, _bebeSobe = null, _saudacao = null, _ped = null, _enche = null, _vazias = null, _ouveI = null, _visao = false, _luzDeus = false;
// ═════════ [116] posições, poses e efeitos ═════════
const M_NAZ = [HX + 0.45, -0.9];                 // Maria no pátio de casa em Nazaré (a rua de 110), à direita da porta (a porta fica longe da cabeça: regra 109)
const MP = [PX + 3.0, 1.0];                      // o caminho no monte (a travessia do 02a)
const I0 = [PX + 20.2, -3.6], M1 = [PX + 19.15, -3.45];   // o pátio da casa de Zacarias: Isabel à DIREITA, Maria à ESQUERDA (a porta da casa fica à esquerda, fora dos planos a dois)
const MP_FIM = [PX + 4.4, 1.4];                  // o caminho do monte no fim (a luz dourada da tarde)
const FG = [DX - 3.2, 0.6];                      // a travessia do deserto
// as mãos (cada uma do seu lado do meio: regras 77/85; o cotovelo baixo, junto do corpo: regras 4/197)
const OI_D = { ...SOLTO_O, ...ikBaixo(1, 520, 545), concha: 'd' };
const OI_E = { ...SOLTO_O, ...ikBaixo(-1, 80, 545), concha: 'e' };   // [r4] o espelho da OI_D: a palma ESQUERDA aberta para o lado (o humilde para o cesto, no 16); a direita SOLTA            // "oi": a palma DIREITA para cima, estendida para Isabel (regras 58/75)   [r3 · 1] a OI_B da r2 (a esquerda em 'L') saiu: a esquerda fica SOLTA, pendurada
const TU_I = { ...SOLTO_O, ...ikBaixo(-1, 80, 548), concha: 'e' };              // Isabel: a palma ESQUERDA para cima, estendida para Maria
const BARRIGA_D = { ...SOLTO_O, ...ikRamo(1, 316, 612, 1) };   // [revisão v117 r3 · 1] a mão DIREITA pousada EM CIMA da barriga, na frente (o antebraço deitado sobre ela, o cotovelo junto do corpo: 41 px fora do ombro, < 45 da 'mão no quadril'; v 612: acima da 'virilha' (v > 615)); a ESQUERDA é a SOLTO_O aprovada, pendurada ao longo do corpo
// [r3 · 1] da mão NA barriga para um gesto mais alto (oi, mãos abertas): passa pela SOLTO_O (o braço quase reto, onde os dois ramos do cotovelo se encontram), senão o
//   ramo do gesto aplicado à mão na barriga joga o cotovelo para cima e para dentro (o braço em 'Z')
// [r3 · 1] o braço DIREITO entre a mão solta e a mão NA barriga anda pelos ÂNGULOS (o cotovelo fica junto do corpo, ≤ 42 px fora do ombro: a mão desliza pela barriga,
//   nunca o cotovelo para fora da 'mão no quadril'); o esquerdo segue a reta de sempre
const barK = (A, B, k) => { const o = reta(A, B, k), a = _angPad(A), b = _angPad(B); k = clamp(k); o.armR = lerp(a.armR, b.armR, k); o.bendR = lerp(a.bendR, b.bendR, k); return o; };
const viaSolto = (A, B, k) => k < 0.5 ? barK(A, SOLTO_O, 2 * k) : reta(SOLTO_O, B, 2 * k - 1);
const MAOS_BARRIGA = { ...ikBaixo(-1, 182, 690), ...ikBaixo(1, 418, 690) };   // (o braço quase RETO: a mão pousa no lado de baixo da barriga, o cotovelo sob o ombro: nunca 'mão no quadril', regra 4)     // as duas mãos nos LADOS da barriga, cada uma do seu lado
const COLO = { ...ikBaixo(-1, 182, 690), ...ikBaixo(1, 418, 690) };            // o bebê no COLO: as mãos sob as pontas da manta, os braços quase retos (nunca cotovelo para fora nem antebraços em X: regras 4/197)
const MOEDAS_R = { ...SOLTO_O, ...ikBaixo(1, 470, 540) };                      // o rico com as moedas na palma direita, à frente
const VAZIAS = { ...ikBaixo(-1, 128, 540), ...ikBaixo(1, 472, 540), concha: true };   // as MÃOS VAZIAS: as duas palmas para cima, abertas
// a SAUDAÇÃO: a mão ESQUERDA de Isabel e a DIREITA de Maria se encontram no meio, à altura do peito (as cabeças longe: regra 195)
const SAUDA_M = { ...SOLTO_O, ...ikBaixo(1, 552, 560) }, SAUDA_I = { ...SOLTO_O, ...ikBaixo(-1, 50, 556) };
// as 12 ESTRELAS da coroa num ARCO acima da cabeça (centro no meio da cabeça, raio 245 px do cartão), da esquerda para a direita; acendem uma a uma a partir de t0
const COROA_C = [300, 262], COROA_R = 248;
function coroa(k, t, t0) { const n = COROA.length, s = cards[k].m.scale.x;
  COROA.forEach((A, i) => { const k1 = t0 ? ease(t, t0 + i * 0.038, t0 + i * 0.038 + 0.1) : 1; if (k1 <= 0.01) return; const a = Math.PI * (1.02 + 0.96 * i / (n - 1));
    const P = frente(poseCartao(k, COROA_C[0] + COROA_R * Math.cos(a), COROA_C[1] + COROA_R * Math.sin(a)), 0.03); poeAdereco(A, P, '#ffffff', 'e'); A.m.scale.setScalar(s * k1); A.m.updateMatrixWorld(); }); }
// as TRÊS LUAS do céu (os três meses), separadas, no alto, presas à câmera do plano
const LUAS_NDC = [[-0.52, 0.75], [0.02, 0.67], [0.5, 0.71]];   // [revisão v117 · 10] mais altas e DESALINHADAS, longe do topo do muro
function luas3() { LUAS3.forEach((A, i) => { const d = V3(LUAS_NDC[i][0], LUAS_NDC[i][1], 0.5).unproject(cam).sub(cam.position).normalize(); poeAdereco(A, cam.position.clone().addScaledVector(d, 60), '#ffffff', 'l'); }); }
// as estrelas da promessa a Abraão (as 7 de 087/091, presas ao céu da câmera), longe da cabeça dele (E1)
const ESTR_AB = [[-0.7, 0.84], [0.62, 0.8], [-0.3, 0.62], [0.74, 0.46], [-0.78, 0.38], [0.16, 0.9], [0.4, 0.62]];
const SEED116 = { maria: 59, isabel: 61, mulher: 67, rico: 71, pobre: 73, abraao: 79 };
Object.assign(SEED, SEED116);
// a pessoa k em x, z cabe INTEIRA na largura do quadro (os ±0,47 m que o audit.mjs mede, com 2% de folga)?
const dentroX = (k, x, z) => { const s = (cards[k] ? cards[k].m.scale.x : 1) * 0.47, a = proj(x - s, 1.0, z)[0], b = proj(x + s, 1.0, z)[0]; return Math.min(a, b) > -0.98 && Math.max(a, b) < 0.98; };
// a mão DEITADA no peito para quem usa véu/capuz (o PEITO_S de 115 ficava baixo e perto do queixo do capuz): mais alta e um pouco para o lado
const PEITO_C = { ...SOLTO_O, ...ikBaixo(-1, 280, 484) };
// a mão vai ao PEITO em linha reta, o cotovelo para BAIXO (ikBaixo em cada passo: nunca passa pela 'mão no quadril' com o cotovelo para fora)
const _PE0 = bracoPos(_angPad(SOLTO_O), -1).mao;
const PEITO_K = k => ({ ...SOLTO_O, ...ikBaixo(-1, lerp(_PE0[0], 298, clamp(k)), lerp(_PE0[1], 496, clamp(k))) });
// [revisão v117 · 2] a LUA debaixo dos pés: o TOPO dela encosta na SOLA (v 985 do cartão), 0,3% da altura abaixo, centrada (medida na tela, como a S5 confere)
// (a SUPERFÍCIE da lua sob os pés = o fundo do arco de dentro do crescente, no meio: y 115 de 200 da textura; as pontas sobem dos lados dos pés)
const luaTopo = B => B.y0 + 0.575 * (B.y1 - B.y0);
function luaNosPes(k, s = 1) { const pe = poseCartao(k, 300, 985); poeAdereco(LUA_PE, frente(pe, 0.04), '#ffffff', 'l'); LUA_PE.m.scale.setScalar(s); LUA_PE.m.updateMatrixWorld();
  for (let i = 0; i < 4; i++) { const B = bbTela(LUA_PE.m), P = SPx(pe), ppm = fPx() / cam.position.distanceTo(LUA_PE.m.position), ey = P[1] - luaTopo(B), ex = P[0] - B.cx;
    LUA_PE.m.position.addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), -ey / ppm).addScaledVector(camR(), ex / ppm); LUA_PE.m.updateMatrixWorld(); } }
// [revisão v117 · 5] o DRAGÃO maior (~27% da altura), de perfil, LONGE da mulher, embaixo à direita, meio nas nuvens
const DRAG_P = [1.45, -2.2, -6], DRAG_S = 0.255;
//   (o cesto não fica mais nas mãos do humilde: a pegada com as duas mãos fazia a pose em "W")
const C16_D = 9.3, C16_DX = 1.165, C16_AL = -0.455;   // [r4] o 16: a distância da câmera e o cesto ao LADO do humilde (m, para fora)
const CESTO_CHAO = 1.92;   // [revisão v117 r2/r3] o cesto do 16 POUSADO no chão aos pés do humilde (0,63 × 0,46 m, ≥ 10% da altura)
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => { m.visible = false; m.material.color.setRGB(1, 1, 1); }); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0;
  ORBES.forEach(m => m.visible = false); _oi = 0; ORB_LEAD.visible = false;
  GOTAS.forEach(m => m.visible = false); _go = 0; _gotasReg = [];
  SEMS.forEach(m => m.visible = false); _si = 0; _sems = [];
  LUA.visible = false; MOLDURA.visible = false; CANGA.visible = false;
  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA, PAOZ]) A.m.visible = false; MIGALHAS.forEach(m => m.visible = false);
  ESTRELAS.forEach(m => m.visible = false); LAMPA.visible = false; ALQ.visible = false; CHAMA_L.visible = true;
  for (const m of [T_B, T_E, J_B, J_E]) m.visible = m.userData.ink.visible = false; _campo = null;
  for (const G of [JOIO_X, TRIGO_X, JOIO_X2, TRIGO_X2, FEIXE_T, FEIXE_J, ...CELEIRO_F, ...PILHA, ARV, ...PASS, PEDRA14]) G.visible = false;
  for (const G of [JOIO_X, TRIGO_X, JOIO_X2, TRIGO_X2]) { G.userData.e.scale.setScalar(1); G.userData.e.position.set(0, 0, 0); G.scale.set(1, 1, 1); }
  FOGO.visible = false; BROTO.visible = false; SACO14.m.visible = false; FERM.visible = false; JANELA.material.color.set('#ffcf70');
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
  _fogo = false; _passaros = []; _inimigo = false; _nao = null; _maoGesto = null; _sai = null; _mult = null;
  CAMA2D.m.visible = false; _cama = null; _brilhoCama = false; _contas = []; _cura = null; _digno = null; _levanta = null; _deitado = false;
  _jato = null; JATO.visible = false; RESPINGO.forEach(m => m.visible = false); ANEL.visible = false; GOTA_M.forEach(m => m.visible = false); _gotasMao = []; POCA_MAO.visible = false;
  FONTE.visible = true; BANCAS.visible = true; _tracos = []; _objRosto = null; MOEDAS3.forEach(m => m.visible = false); CESTO_E.m.visible = false; PAO.m.visible = false; _fonte = false; _semDinheiro = null; _beber = null; _semPreco = null; _cestoVazio = null; _come = null; _ouve = null; _alma = null; _luzAlianca = false;
  FONTE.visible = false; BANCAS.visible = false; CAO.G.visible = false; MESA_G.visible = true; _cao = null; MIGALHAS.forEach(m => { m.userData.o = null; m.userData.mesa = false; }); _migReg = [];
  _clamor = null; _silencio = null; _despacha = null; _ajoelha = null; _metafora = false; _curada = null; _fe = null;
  _parabola = false; _carrega = null; _semBronca = null; _cochicha = null; _semGraca = null; _arrepende = null; _festa = null; _ovProt = null; _pegaOv = null; MESA_RG.visible = false;
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); };
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p, ...(ELENCO[k].cilios && p.e === 'serenoN' ? { e: 'alegre' } : {}) }, L, y);
  const fC = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');
  const fA = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');
  const fT = (a, b) => fala(t, a, b, 'falaTriste', 'sad');
  const closeA = (Q, a, b, yaw0, yaw1, d0, d1, y = 1.3, fov = 34, dy = 0.05) => { const al = [Q[0], y, Q[1]]; camMove(t, a, b, pos(al, yaw0, d0, dy), pos(al, yaw1, d1, dy), al, al, fov); };
  const grp = (LL, p = {}, base = {}, posFn = null) => grupo(LL, { luz: L, base: { e: 'serenoN', look: 0, ...base }, p, posFn });
  const olhaPara = (LL, x0) => Object.fromEntries(Object.keys(LL).map(k => [k, { look: clamp((x0 - LL[k][0]) * 0.4, -0.65, 0.65) }]));
  const lampada = () => { glow(LAMP_T.x + 0.1, 1.15, LAMP_T.z, 0.5, 0.8); glow(LAMP_T.x + 0.1, 1.15, LAMP_T.z - 0.1, 1.3, 0.25); };
  const anda = (k, a, d) => { const q = clamp((t - a) / d); return q > 0 && q < 1; };
  // a luz da cura é POSTA no fim do render (depois do catre() e do pessoa() do quadro: W11)
  let _luzK = null, _fioK = null;

  // efeitos presos a cartões são POSTOS no fim de cada plano, DEPOIS do P_ do quadro (W11 / regra 198)
  MESA_G.visible = false; REBANHO.forEach(a => a.G.visible = false); OVELHA_P.G.visible = false; CAJADO3.visible = false; PATAS.visible = false; MAO3.forEach(m => m.g.visible = false); _pernasP = null; _kpPega = 0;
  const parab = () => { _parabola = true; MOLDURA.visible = true; };
  // ═════════ [116] os PLANOS (tempos CONFERIDOS no áudio: JSON + 2º Whisper + silêncios; ver partes/gerar_keys.py) ═════════
  for (const k of ['rico', 'pobre']) PEDESTAL[k].visible = false; PAES_C.forEach(G => G.visible = false); FUNDO_V.visible = false;
  for (const A of [LUA_PE, ...COROA, ...LUAS3, DRAGAO, BEBE_A]) A.m.visible = false; NUV_DRAGAO.visible = true;
  NUV_PISO.forEach((g, i) => { g.position.y = NUV_PISO_Y[i]; g.updateMatrixWorld(); }); _semSombra = {}; _barriga = {}; _donos = []; CESTO_E.m.userData.chao = false; CESTO_H.m.userData.chao = false; SOMBRA_CE.visible = false; CESTO_E.m.material.opacity = 1; CESTO_H.m.material.opacity = 1; CESTO_H.m.renderOrder = 2; _faiscas = []; _feixe = null; _feixeP = null; _sinal = null; _dragao = null; _bebeSobe = null; _saudacao = null; _ped = null; _enche = null; _vazias = null; _ouveI = null; _visao = false; _luzDeus = false;
  const sol = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');
  if (t < 3.95) {
    // ——— 01 · "maria tá na dela, grávida, e do nada se levanta e vai apressada": no pátio de casa em Nazaré, Maria ORA de joelhos (câmera ALTA em 3/4, as solas à mostra:
    //      regras 1/53/57), a barriga de grávida discreta (o desenho de 019/078); em "levanta" (2,55–2,95) fica de pé (0,4 s animado: regra 2) e, em "vai apressada"
    //      (3,0), sai andando para a DIREITA ———
    _cena = '01 levanta'; _foco = ['maria']; _alt = 0.25; _prot = 'maria';
    amb('naz');
    const al = [M_NAZ[0] + 0.1, 0.75, M_NAZ[1]]; camAt(pos(al, -24, 3.1, 2.45), al, 36);   // ≥ 35° de cima (regras 1/57)
    const kl = ease(t, 2.55, 2.95), kw = clamp((t - 3.05) / 0.45), x = M_NAZ[0] + 0.25 * kw;   // passo a 0,56 m/s (≥ 0,5: nunca passo parado), depois para
    const kj = ease(t, 2.40, 2.62);   // as mãos se SOLTAM (JUNTA ao contrário: o cotovelo sempre por fora e abaixo, regra 197) ainda de joelhos, ANTES de levantar
    P_('maria', x, M_NAZ[1], { e: t < 2.5 ? 'serenoN' : 'alegre', look: lerp(0, 0.5, kl), queixo: 0.25 * (1 - kl), ajoelhado: 1 - kl, solas: 'e', barriga: true, ...(kj <= 0 ? ORA_B : kj < 1 ? JUNTA(1 - kj) : barK(SOLTO_O, BARRIGA_D, ease(t, 3.0, 3.4))), ...(kw > 0 && kw < 1 ? passo(t, 9.5) : {}) });
    _ajoelha = null; _partida = null;
  } else if (t < 5.62) {
    // ——— 02a · "pras montanhas,": câmera FIXA no monte; Maria atravessa da ESQUERDA para a DIREITA, depressa (regras 10/38/104), os morros e as oliveiras atrás ———
    _cena = '02a montanhas'; _foco = ['maria']; _alt = 0.25;
    amb('monte');
    const al = [MP[0], 0.95, MP[1]]; camAt(pos(al, 0, 6.0, 0.35), al, 38);
    const q = clamp((t - 3.95) / 1.67), x = MP[0] - 0.6 + 1.2 * q;
    P_('maria', x, MP[1], { e: 'alegre', look: 0.45, barriga: true, ...BARRIGA_D, ...passo(t, 9.5) });   // [revisão v117 r2 · 6] uma mão na barriga, a outra solta
    _partida = { maria: proj(x, 1.0, MP[1])[0] };
  } else if (t < 6.82) {
    // ——— 02b · "pra casa de zacarias, ver isabel.": a casa de Zacarias nas montanhas; Isabel (idosa, grávida) na frente de casa ———
    _cena = '02b casa'; _foco = ['isabel']; _alt = 0.25;
    amb('zac');
    const al = [I0[0] - 0.1, 1.0, I0[1]]; camMove(t, 5.62, 6.82, pos(al, 22, 4.2, 0.4), pos(al, 20, 4.0, 0.4), al, al, 36);   // mais perto e de lado: o 03 (o par, de frente) não é jump cut
    P_('isabel', ...I0, { e: 'serenoN', look: 0.5, queixo: 0.25, barriga: true });
  } else if (t < 8.64) {
    // ——— 03 · "ela entra e solta um 'oi',": o pátio; Maria ENTRA pela esquerda e para diante de Isabel (de costas para a voz, olhando para a direita); em "oi" (8,25)
    //      a palma ESQUERDA... não: a palma DIREITA para CIMA, estendida para Isabel (regras 58/75), sorrindo, a boca aberta (fala alegre) ———
    _cena = '03 oi'; _foco = ['maria', 'isabel']; _alt = 0.25;
    amb('zac');
    const al = [(M1[0] + I0[0]) / 2 - 0.04, 1.0, (M1[1] + I0[1]) / 2]; camAt(pos(al, -4, 7.0, 0.3), al, 36);   // a porta da casa FORA do quadro inteira (regra 68)
    const q = clamp((t - 6.82) / 0.4), x = M1[0] - 0.22 * (1 - q), anda = q < 1;   // [revisão v117 · 8 / r2 · 9] ENTRA a passos largos, já um pouco DENTRO do quadro no 1º quadro (não encosta na borda)
    _entra = { ks: ['maria'], ate: 7.27 }; if (!dentroX('maria', x, M1[1])) _foco = ['isabel'];   // ENTRA no pátio já dentro do quadro (a CITA de 7,0), a 0,56 m/s
    const ko = ease(t, 7.95, 8.25);
    P_('maria', x, M1[1], { e: t < 8.0 ? 'alegre' : sol(8.05, 8.6), look: 0.5, barriga: true, ...(anda ? passo(t, 8) : {}), ...viaSolto(BARRIGA_D, OI_D, ko) });   // [r2 · 6] chega com a mão na barriga (a pose do 02a: regra 81)
    P_('isabel', ...I0, { e: 'serenoN', look: 0.55, queixo: 0.25, barriga: true });
    _falam.push('maria');
  } else if (t < 10.86) {
    // ——— 04 · "e assim que isabel ouve a voz…": Isabel de perto; em "ouve" (9,87) VIRA a cabeça e as pupilas para a ESQUERDA (para Maria: regra 131), o rosto se abre ———
    _cena = '04 ouve'; _foco = ['isabel']; _alt = 0.40; _prot = 'isabel';
    amb('zacC');
    closeA(I0, 8.64, 10.86, -10, -7, 2.9, 2.75, 1.32, 34, -0.04);
    const ko = ease(t, 9.75, 10.2);
    P_('isabel', ...I0, { e: t < 10.0 ? 'serenoN' : 'surprised', look: lerp(0.55, -0.55, ko), cabeca: -5 * ko, queixo: 0.25 * (1 - ko), barriga: true });
    _olhar = { k: 'isabel', lado: -1, a: 9.7, b: 10.25 }; _ouveI = { k: 'isabel', desde: 10.3 };
  } else if (t < 12.32) {
    // ——— 05 · "o bebê dela salta no ventre": Isabel em plano médio (a barriga inteira à vista); em "salta" (11,45) a mão DIREITA vai à barriga, um pulinho de alegria
    //      do corpo e FAGULHAS quentes saem de TRÁS da barriga, pelas bordas (nunca por cima: regras 13/198) ———
    _cena = '05 salta'; _foco = ['isabel']; _alt = 0.25;
    amb('zac');
    const al = [I0[0], 0.95, I0[1]]; camMove(t, 10.86, 12.32, pos(al, 10, 3.9, 0.1), pos(al, 9, 3.75, 0.1), al, al, 36);
    const kb = ease(t, 11.15, 11.45), pulo = t > 11.45 && t < 11.75 ? 0.018 * Math.sin(Math.PI * (t - 11.45) / 0.3) : 0;
    P_('isabel', ...I0, { e: t < 11.4 ? 'surprised' : 'alegre', look: -0.55, cabeca: -5, barriga: true, bob: pulo, ...barK(SOLTO_O, BARRIGA_D, kb) });
    fagulhas('isabel', t, 11.47);
    _obj = ['barriga de isabel', () => { const a = poseCartao('isabel', 300, 552), b = poseCartao('isabel', 300, 768); return Math.abs(proj(a.x, a.y, a.z)[1] - proj(b.x, b.y, b.z)[1]) / 2; }]; _objMin = 0.10;
  } else if (t < 15.62) {
    // ——— 06 · "e isabel fica cheia do Espírito, tipo tomada mesmo.": mais aberto e de BAIXO (o céu azul atrás dela: regra 91); o FEIXE de 108 desce de fora do quadro
    //      até ela (12,6–13,1: "cheia"), a POÇA pousa depois; o halo nasce quando a ponta passa a cabeça; em "Espírito" (13,6) ela ERGUE o rosto (as pupilas no centro:
    //      regra 71) e abre as mãos, palmas para cima, à altura do peito (cada uma do seu lado: regra 85) ———
    _cena = '06 cheia'; _foco = ['isabel']; _alt = 0.25; _luzDeus = true;
    amb('zac');
    const al = [I0[0], 1.25, I0[1]]; camMove(t, 12.32, 15.62, pos(al, 16, 5.2, -0.62), pos(al, 13, 5.0, -0.62), al, al, 40);
    const ku = ease(t, 13.45, 13.85), ka = ease(t, 13.55, 14.05);
    P_('isabel', ...I0, { e: t < 13.0 ? 'alegre' : 'alegre', look: lerp(-0.3, 0, ku), ergue: 0.7 * ku, barriga: true, ...(t < 14.9 ? viaSolto(BARRIGA_D, ABRE_A, ka) : reta(ABRE_A, SOLTO_O, ease(t, 14.9, 15.4))), ...(ka > 0.5 && t < 15.15 ? { concha: true } : {}) });   // as mãos descem antes do corte (o 07 começa com elas soltas: regra 81)
    { const kd = ease(t, 12.55, 13.1), kp = ease(t, 13.05, 13.45); feixeDesce('isabel', FEIXE_O, kd);
      POCA_H.position.set(I0[0], 0.045, I0[1] + 0.1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp;
      const u = _feixe ? clamp((topoCartao('isabel').y - _feixe.ponta) / 1.2, 0, 1) : 0, kh = u * u * (3 - 2 * u); brilha('isabel', 0.6 * kh); luzAtras('isabel', 0.6 * kh); }
  } else if (t < 18.42) {
    // ——— 07 · "isabel já manda alto: 'bendita é você,": as duas (Isabel à direita); Isabel fala ALTO e alegre; em "você" (17,8) a palma ESQUERDA para cima, estendida para Maria ———
    _cena = '07 bendita'; _foco = ['isabel', 'maria']; _alt = 0.25;
    amb('zac');
    const al = [(M1[0] + I0[0]) / 2, 1.0, (M1[1] + I0[1]) / 2]; camMove(t, 15.62, 18.42, pos(al, -16, 6.3, 0.3), pos(al, -14, 6.1, 0.3), al, al, 36);
    const kp = ease(t, 17.3, 17.75);
    P_('isabel', ...I0, { e: sol(15.7, 18.4), look: -0.55, cabeca: -4, barriga: true, ...reta(SOLTO_O, TU_I, kp) });
    P_('maria', ...M1, { e: 'alegre', look: 0.5, queixo: 0.15, barriga: true });
    _falam.push('isabel');
  } else if (t < 20.42) {
    // ——— 08 · "e bendito o fruto do seu ventre…": Maria em plano médio; em "fruto" (18,6) a mão DIREITA pousa na barriga e ela olha para ela com ternura ———
    _cena = '08 fruto'; _foco = ['maria']; _alt = 0.25;
    amb('zac');
    const al = [M1[0], 1.0, M1[1]]; camMove(t, 18.42, 20.42, pos(al, -6, 3.6, 0.15), pos(al, -4, 3.45, 0.15), al, al, 36);
    const kb = ease(t, 18.35, 18.75);
    P_('maria', ...M1, { e: t < 18.7 ? 'alegre' : 'ternura', look: 0.15, queixo: 0.15 + 0.2 * kb, barriga: true, ...barK(SOLTO_O, BARRIGA_D, kb) });
    _obj = ['barriga de maria', () => { const a = poseCartao('maria', 300, 552), b = poseCartao('maria', 300, 768); return Math.abs(proj(a.x, a.y, a.z)[1] - proj(b.x, b.y, b.z)[1]) / 2; }]; _objMin = 0.10;
  } else if (t < 23.27) {
    // ——— 09 · "pera, como é que a mãe do meu Senhor vem até mim?": as duas do outro lado (Isabel à direita, mais perto); Isabel maravilhada; em "mãe do meu Senhor"
    //      (21,5) a palma para cima para Maria; em "mim" (22,7) a mão DEITADA no peito (regra 183) ———
    _cena = '09 mae'; _foco = ['isabel', 'maria']; _alt = 0.25;
    amb('zac');
    const al = [(M1[0] + I0[0]) / 2 + 0.03, 1.05, (M1[1] + I0[1]) / 2]; camMove(t, 20.42, 23.27, pos(al, 3, 6.3, 0.3), pos(al, 1, 6.1, 0.3), al, al, 36);
    const kp = ease(t, 21.1, 21.5), kc = ease(t, 22.3, 22.75);
    const arms = reta(SOLTO_O, TU_I, kp * (1 - ease(t, 22.9, 23.2)));   // a palma para Maria ("a mãe do meu Senhor… até mim") e desce antes do corte (regra 81)
    P_('isabel', ...I0, { e: t < 20.5 ? 'alegre' : sol(20.5, 23.2), look: -0.5, cabeca: -3, barriga: true, ...arms });
    P_('maria', ...M1, { e: 'alegre', look: 0.5, queixo: 0.1, barriga: true, ...BARRIGA_D });
    _falam.push('isabel');
  } else if (t < 27.42) {
    // ——— 10 · "e completa: 'assim que eu ouvi sua saudação, o bebê pulou de alegria…": Isabel de perto, contando; em "pulou" (26,1) a mão à barriga, o pulinho e as fagulhas ———
    _cena = '10 pulou'; _foco = ['isabel']; _alt = 0.40; _prot = 'isabel';
    amb('zacC');
    closeA(I0, 23.27, 27.42, 8, 5, 3.15, 3.0, 1.2, 34, -0.04);
    const ks = ease(t, 23.3, 23.7), kb = ease(t, 25.75, 26.1), pulo = t > 26.12 && t < 26.42 ? 0.018 * Math.sin(Math.PI * (t - 26.12) / 0.3) : 0;
    P_('isabel', ...I0, { e: sol(23.35, 27.3), look: -0.45, cabeca: -3, barriga: true, bob: pulo, ...barK(SOLTO_O, BARRIGA_D, kb) });
    fagulhas('isabel', t, 26.14);
    _falam.push('isabel');
  } else if (t < 30.74) {
    // ——— 11 · "bem-aventurada você que creu, porque vai se cumprir.": a SAUDAÇÃO; Isabel (um passo à frente) toma a mão de Maria nas suas: as mãos se ENCONTRAM no meio,
    //      à altura do peito (27,6–28,1), e ficam juntas; as duas sorriem; as cabeças separadas (regra 195) ———
    _cena = '11 saudacao'; _foco = ['isabel', 'maria']; _alt = 0.25;
    amb('zac');
    const al = [(M1[0] + I0[0]) / 2, 1.05, (M1[1] + I0[1]) / 2 + 0.05]; camMove(t, 27.42, 30.74, pos(al, 2, 6.2, 0.3), pos(al, 0, 6.0, 0.3), al, al, 36);
    const kd = ease(t, 27.55, 28.1);
    const kr = ease(t, 30.25, 30.65);   // as mãos se SOLTAM antes do corte (o close do 12 começa com elas soltas: regra 81)
    P_('isabel', I0[0], I0[1] + 0.25, { e: sol(27.45, 30.0), look: -0.5, cabeca: -3, lean: -3 * kd, barriga: true, ...(kr > 0 ? reta(SAUDA_I, SOLTO_O, kr) : barK(BARRIGA_D, SAUDA_I, kd)) });   // [r2] começa com a mão na barriga, como no 10 (regra 81)   // Isabel um passo À FRENTE (quem toca fica na frente)
    P_('maria', ...M1, { e: 'alegre', look: 0.5, barriga: true, ...(kr > 0 ? reta(SAUDA_M, SOLTO_O, kr) : reta(SOLTO_O, SAUDA_M, kd)) });
    _falam.push('isabel'); if (t < 30.6) _toques = [['isabel', 'maria']]; if (t < 30.25) _saudacao = { a: 'isabel', b: 'maria', sa: -1, sb: 1, desde: 28.1 };
  } else if (t < 34.42) {
    // ——— 12 · [título] "maria respira e responde: 'minha alma engrandece ao Senhor…": Maria de perto (≥ 40%); "respira" (31,1): os ombros sobem e descem; em "alma"
    //      (32,8) a mão DEITADA no peito e ela ERGUE o rosto; a luz suave do céu vem de TRÁS dos ombros (contraluz: regra 128), de fora do quadro ———
    _cena = '12 alma'; _foco = ['maria']; _alt = 0.40; _prot = 'maria'; _luzDeus = true;
    amb('zacC');
    closeA(M1, 30.74, 34.42, -12, -8, 3.0, 2.88, 1.3, 34, -0.04);
    const kv = ease(t, 30.8, 31.25), kr = t > 31.0 && t < 31.6 ? Math.sin(Math.PI * (t - 31.0) / 0.6) : 0, kp = ease(t, 32.45, 32.85), ku = ease(t, 32.75, 33.15);
    const arms = barK(SOLTO_O, BARRIGA_D, kp);   // "minha alma": as mãos pousam na barriga (o menino) e ela ERGUE o rosto
    P_('maria', ...M1, { e: t < 32.5 ? 'alegre' : sol(32.58, 34.3), look: lerp(0.4, 0, kv), ergue: 0.6 * ku, bob: 0.008 * kr, barriga: true, ...arms });
    if (t > 32.5) _falam.push('maria'); 
    contraluz('maria', ease(t, 33.0, 33.7));
  } else if (t < 36.32) {
    // ——— 13 · "ele viu a humildade da serva,": Maria em plano médio, do outro lado; a cabeça BAIXA, humilde, a mão no peito, os olhos para baixo (ternura) ———
    _cena = '13 serva'; _foco = ['maria']; _alt = 0.25;
    amb('zac');
    closeA(M1, 34.42, 36.32, -14, -11, 3.6, 3.45, 1.05, 36, 0.05);
    const kq = ease(t, 34.9, 35.5);
    P_('maria', ...M1, { e: t < 35.0 ? 'alegre' : 'ternura', look: 0.1, queixo: 0.45 * kq, barriga: true, ...BARRIGA_D });
  } else if (t < 40.47) {
    // ——— 14 · "e de agora em diante vão me chamar bem-aventurada.' aí ela vai falando que": as duas no pátio, mais aberto, os morros atrás; Maria abre as mãos em louvor
    //      (palmas para cima, à altura do peito, nunca acima do ombro), cantando; Isabel sorri ———
    _cena = '14 cantar'; _foco = ['maria', 'isabel']; _alt = 0.25;
    amb('zac');
    const al = [(M1[0] + I0[0]) / 2, 1.0, (M1[1] + I0[1]) / 2]; camMove(t, 36.32, 40.47, pos(al, -6, 6.0, 0.7), pos(al, -3, 6.6, 0.8), al, al, 38);
    const ka = ease(t, 36.5, 37.0);
    P_('maria', ...M1, { e: sol(36.4, 40.4), look: 0.2, ergue: 0.25 * ka, barriga: true, ...viaSolto(BARRIGA_D, ABRE_A, ka) });
    P_('isabel', ...I0, { e: 'alegre', look: -0.5, barriga: true });
    _falam.push('maria');
  } else if (t < 43.02) {
    // ——— 15 · [MAGNIFICAT · moldura dourada: o que ela canta] "Deus derruba poderosos, levanta humildes,": câmera FIXA; o PODEROSO (manto púrpura, turbante) num
    //      pedestal alto à esquerda e o HUMILDE no chão à direita; a LUZ desce de fora do quadro até o pedestal (regra 50) e em "derruba" (40,75) o pedestal DESCE ao chão
    //      (sem queda: a expressão neutra, regra 56); em "levanta" (41,95) o do humilde SOBE (regras 29/63) ———
    _cena = '15 derruba'; _foco = ['rico', 'pobre']; _alt = 0.25; parab();
    amb('parab');
    const al = [GX, 1.72, PED_Z]; camAt(pos(al, 0, 7.0, 0.1), al, 38);   // mais aberto que o 16 (nunca jump cut)
    const kd = ease(t, 40.8, 41.25), ku = ease(t, 41.98, 42.45);   // [revisão v117 · 4] cada pedestal muda ~0,3 s DEPOIS de a luz chegar nele (regra 50)
    _luzDeus = true;
    { const fR = ease(t, 41.45, 41.65), fP = ease(t, 41.45, 41.68);
      feixeEm(atras(V3(PED_X.rico, 0.55, PED_Z - 0.12), 0.45), 0.55 * (1 - fR), 1, 1.0);   // [revisão v117 r2 · 8] colunas MAIS LARGAS que os ombros (1,05 m), já inteiras: nenhuma ponta pousa numa cabeça   // a luz JÁ está atrás do pedestal do poderoso quando o plano abre (40,47: 0,33 s antes de ele descer)
      if (t > 41.45) feixeEm(atras(V3(PED_X.pobre, 0.55, PED_Z - 0.12), 0.45), 0.55 * fP * (1 - ease(t, 42.75, 43.0)), 1, 1.0); }   // (a do humilde ACENDE no lugar, sem descer sobre ele)   // e passa ao do humilde (chega em 41,68)
    const hR = pedestal('rico', PED_ALTO * (1 - kd)), hP = pedestal('pobre', PED_ALTO * ku);
    P_('rico', PED_X.rico, PED_Z, { e: t < 40.8 ? 'neutral' : 'perplexo', look: -0.2, ergue: 0.2 * (1 - kd), queixo: 0.2 * kd, moedas: 'd' }, hR);   // o poderoso com as moedas na mão
    P_('pobre', PED_X.pobre, PED_Z, { e: t < 42.0 ? 'sad' : 'alegre', look: 0.2, queixo: 0.3 * (1 - ku), ergue: 0.2 * ku, ...SOLTO_O }, hP);   // [revisão v117 r2 · 2] levantado, os braços SOLTOS até o corte (o 16 abre com ele igual: regra 81; nada de pose em "W")
    _ped = { rico: hR, pobre: hP, kd, ku };
    _obj = t < 41.0 ? ['pedestal do poderoso', [PEDESTAL.rico]] : t >= 42.2 ? ['pedestal do humilde', [PEDESTAL.pobre]] : null; _objMin = 0;   // (no meio, descendo/subindo, a ação é a pessoa)
  } else if (t < 45.62) {
    // ——— 16 · [moldura] "enche famintos e deixa rico de mãos vazias,": o humilde com o CESTO VAZIO pela alça; três pães DESCEM na luz e CAEM no cesto em "enche"
    //      (43,05–43,45), que fica cheio; o rico com as moedas na mão: em "deixa" (43,9) elas ESCORREGAM, caem no chão e rolam para fora do quadro (regra 119) e ele
    //      fica com as MÃOS VAZIAS, palmas para cima ———
    _cena = '16 enche'; _foco = ['pobre', 'rico']; _alt = 0.25; parab(); _luzDeus = true;
    amb('parab');
    const C = [GX + 8, 0], Pp = [C[0] - 0.3, C[1]], Rr = [C[0] + 0.665, C[1] - 0.05];   // o humilde à ESQUERDA, o rico à DIREITA (os lados do 15)
    const al = [C[0] + C16_AL, 1.0, C[1]]; camAt(pos(al, -16, C16_D, 0.25), al, 38);   // 16° de lado (o 15 é de frente: regra 78)
    // [revisão v117 r4 · DECISÃO] NADA cai: o CESTO no chão AO LADO do humilde, do lado de FORA (à esquerda dele, ≥ 5% da largura do contorno dele; longe do rico);
    //   a COLUNA de luz desce do alto do quadro até a BOCA do cesto (ao lado do corpo, nunca na frente nem no vão: regra 80); brilho e FAÍSCAS na boca e o cesto
    //   passa a CHEIO por um fade de 0,3 s na palavra "enche" (43,14–43,34): os pães APARECEM dentro do cesto; ele olha para o cesto e sorri, as palmas abertas
    const F0 = 43.12, F1 = 43.42, kc = ease(t, F0, F1), cheio = t >= F1;
    const kr = ease(t, 43.0, 43.35);
    P_('pobre', ...Pp, { e: 'alegre', look: -0.6 * kr, cabeca: -5 * kr, queixo: 0.2 + 0.25 * kr, ...(t < 44.3 ? reta(SOLTO_O, OI_E, kr) : reta(OI_E, SOLTO_O, ease(t, 44.3, 44.7))), ...(kr > 0.5 && t < 44.5 ? { concha: 'e' } : {}) });   // olha para o cesto (à esquerda, para baixo) e abre a palma para ele (OI_E, a direita solta); desce a mão antes de o rico abrir as dele
    const kv = ease(t, 44.45, 44.85);
    P_('rico', ...Rr, { e: 'perplexo', look: -0.2, queixo: 0.15, ...(kv > 0 ? reta(MOEDAS_R, VAZIAS, kv) : reta(SOLTO_O, MOEDAS_R, ease(t, 43.03, 43.4))), ...(t < 43.95 ? { moedas: 'd' } : {}) });
    { const Cc = V3(Pp[0], 0.3, Pp[1]).addScaledVector(camR(), -C16_DX);   // ao LADO dele, na mesma profundidade (nunca na frente do corpo)
      poeAdereco(CESTO_E, Cc, L, cheio ? '' : 'v', 0); CESTO_E.m.scale.setScalar(CESTO_CHAO); CESTO_E.m.updateMatrixWorld();
      const fd = ptAdereco(CESTO_E, 125, 172); CESTO_E.m.position.y += 0.012 - fd.y; CESTO_E.m.updateMatrixWorld(); CESTO_E.m.userData.chao = true; CESTO_H.m.userData.chao = true;   // o FUNDO pousado no chão
      CESTO_E.m.material.opacity = 1 - kc * (cheio ? 0 : 1);
      if (kc > 0 && !cheio) { poeAdereco(CESTO_H, frente(CESTO_E.m.position, 0.01), L, '', 0); CESTO_H.m.scale.setScalar(CESTO_CHAO); CESTO_H.m.renderOrder = 3; CESTO_H.m.material.opacity = kc; CESTO_H.m.updateMatrixWorld(); }   // o CHEIO por cima, no fade
      SOMBRA_CE.position.set(CESTO_E.m.position.x, 0.011, CESTO_E.m.position.z - 0.02); SOMBRA_CE.scale.set(0.8, 0.28, 1); SOMBRA_CE.visible = true;   // a sombra de contato
      const boca = ptAdereco(CESTO_E, 125, 84), U = V3(0, 1, 0).applyQuaternion(cam.quaternion), ppm = fPx() / cam.position.distanceTo(boca);
      // a COLUNA: peças alongadas do pool 'p' (a luz do Pai) empilhadas da BOCA do cesto até fora do quadro (a de baixo encosta na boca); some depois de "famintos"
      const oc = 0.6 * (1 - ease(t, 44.0, 44.4)), ms = [];
      if (oc > 0.01) { for (let i = 0; i < 6; i++) { const Q = boca.clone().addScaledVector(U, 0.5 + i * 0.85), m = glowT('p', Q.x, Q.y, Q.z, 0.42, 0.3 * oc, 1.5); if (m) { m.userData.feixe = 'largo'; ms.push(m); } }
        const M = boca.clone().addScaledVector(U, 2.7), m = glowT('p', M.x, M.y, M.z, 0.2, 0.32 * oc, 5.6); if (m) { m.userData.feixe = 'meio'; ms.push(m); }
        for (const [h, w, a] of [[0.28, 0.3, 0.5], [0.12, 0.24, 0.45]]) { const Q = boca.clone().addScaledVector(U, h), m = glowT('p', Q.x, Q.y, Q.z, w, a * oc, 0.9); if (m) { m.userData.feixe = 'pe'; ms.push(m); } }   // o PÉ da coluna, encostado na boca
        _feixeP = { ms, P: boca.clone(), U0: U, kd: 1, ponta: boca.y }; }
      // o BRILHO na boca (quente, achatado) e as FAÍSCAS que sobem dela (brancas, pequenas), de 43,05 a 43,9
      const ob = ease(t, 43.05, 43.2) * (1 - ease(t, 43.6, 43.9)); _faiscas = [];
      if (ob > 0.01) { const hb = boca.clone().addScaledVector(U, 0.02); glowT('q', hb.x, hb.y, hb.z, 0.62, 0.55 * ob, 0.2);
        for (let i = 0; i < 7; i++) { const ph = (t * 1.6 + i / 7) % 1, x = ((i * 0.37) % 1 - 0.5) * 0.36, Q = boca.clone().addScaledVector(camR(), x).addScaledVector(U, 0.02 + 0.3 * ph), m = glowT('b', Q.x, Q.y, Q.z, 0.07, ob * Math.sin(Math.PI * ph)); if (m) { m.userData.faisca = true; _faiscas.push(m); } } }
      _enche = { boca, eixo: boca.clone(), meia: 0.07 * ppm, cheio, desde: F1, fade: [F0, F1] }; }
    // as moedas: saem da mão em 43,95, caem até o chão (44,25) e rolam para a DIREITA (o lado dele) até sair do quadro (44,9)
    { const M0 = frente(maoW('rico', 1), 0.06); MOEDAS3.forEach((m, i) => { const t0 = 43.95 + i * 0.06, q = clamp((t - t0) / 0.3), r = clamp((t - t0 - 0.3) / 0.65); if (t < t0 || r >= 1) return;
        m.visible = true; const P = M0.clone(); P.y = lerp(M0.y, 0.035, q * q); P.addScaledVector(camR(), 0.08 * i + 2.6 * r * r); m.position.copy(P); m.rotation.set(Math.PI / 2, 0, t * 9 + i); m.updateMatrixWorld(); }); }
    _vazias = { k: 'rico', desde: 44.9 };
    _obj = ['cesto', [CESTO_E.m]]; _objMin = 0.10; _donos = [['cesto', 'pobre', [CESTO_E.m]]];
  } else if (t < 48.47) {
    // ——— 17 · [moldura] "lembrando da promessa pra abraão e pra descendência.": Abraão (idoso, barba branca) no alto da colina ao entardecer, de BAIXO; ele ERGUE o rosto
    //      (as pupilas no centro: regra 71) e as estrelas vão aparecendo, uma a uma, até "descendência" (47,42) ———
    _cena = '17 abraao'; _foco = ['abraao']; _alt = 0.25; parab();
    amb('abraao');
    const AB = [ABX, -0.6], al = [AB[0], 1.55, AB[1]]; camMove(t, 45.62, 48.47, pos(al, 6, 4.6, -0.75), pos(al, 4, 4.4, -0.75), al, al, 40);
    const ku = ease(t, 45.9, 46.4);
    P_('abraao', ...AB, { e: 'alegre', look: 0, ergue: 0.7 * ku, ...reta(SOLTO_O, ABRE_A, ku), ...(ku > 0.5 ? { concha: true } : {}) }, 0.55);   // [revisão v117 · 3] a ABRE_A aprovada (palmas para cima à altura do peito)
    estrelasEm(t, 46.0, 0.22, ESTR_AB);
  } else if (t < 49.57) {
    // ——— 18 · "e enquanto isso, no céu": de volta ao rosto de Maria (fim da moldura: regra 59), no pátio ao entardecer; em "céu" (49,35) ela ERGUE o rosto para o alto ———
    _cena = '18 enquanto'; _foco = ['maria']; _alt = 0.40; _prot = 'maria';
    amb('tarde');
    closeA(M1, 48.47, 49.57, 6, 4, 3.0, 2.92, 1.3, 34, -0.12);
    const ku = ease(t, 49.0, 49.4);
    P_('maria', ...M1, { e: 'alegre', look: 0.1 * (1 - ku), ergue: 0.75 * ku, barriga: true, ...BARRIGA_D });
  } else if (t < 53.37) {
    // ——— 19 · [o SINAL] "aparece um sinal: uma mulher vestida do sol, lua debaixo dos pés,": no céu da tarde-noite, entre nuvens; a mulher (o manto dourado de sol, o véu
    //      azul) SURGE por ESCALA dentro da luz (regra 14: nada translúcido); em "sol" (51,95) a aura e os RAIOS se abrem atrás dela (regra 13); em "lua" (52,47) a LUA
    //      crescente nasce sob os pés ———
    _cena = '19 sinal'; _foco = ['mulher']; _alt = 0.25; _visao = true;
    amb('visao'); FUNDO_V.visible = true; FUNDO_V.position.set(VX, VY + 10, -90);
    const al = [VX, VY + 0.95, 0]; camMove(t, 49.57, 53.37, pos(al, 0, 6.4, -0.2), pos(al, 2, 6.1, -0.2), al, al, 40);
    const ks = ease(t, 49.6, 50.3); ESC.mulher = lerp(0.72, 1.0, ks);
    const kL = ease(t, 52.45, 52.8);
    P_('mulher', VX, 0, { e: 'serenoN', look: 0, barriga: true, semSombra: true, ...BARRIGA_D }, VY + 0.1 * kL);   // [revisão v117 · 2] no céu, SEM sombra de chão
    auraSol('mulher', lerp(0.92, 1, ks), ease(t, 51.85, 52.3));   // [revisão v117 · 14] a aura já forte no 1º quadro (o corte 18→19 sem queda de brilho)
    if (kL > 0) luaNosPes('mulher', kL);
    _sinal = { k: 'mulher', lua: kL, desde: 50.3 };
  } else if (t < 56.66) {
    // ——— 20 · "coroa de doze estrelas, em trabalho de parto,": a mulher de perto; as 12 ESTRELAS da coroa acendem uma a uma em "coroa" (53,40–53,85) num arco ACIMA da
    //      cabeça, separadas; todas à vista em "doze" (53,90: regras 134/179); "em trabalho de parto": NADA de dor nem de corpo — ela fica serena, as mãos na barriga ———
    _cena = '20 coroa'; _foco = ['mulher']; _alt = 0.40; _prot = 'mulher'; _visao = true;
    amb('visao'); FUNDO_V.visible = true; FUNDO_V.position.set(VX, VY + 6, -90);
    const al = [VX, VY + 1.42, 0]; camMove(t, 53.37, 56.66, pos(al, -6, 3.75, 0.0), pos(al, -4, 3.65, 0.0), al, al, 34);
    P_('mulher', VX, 0, { e: 'serenoN', look: 0, barriga: true, semSombra: true, ...BARRIGA_D }, VY + 0.1);
    auraSol('mulher', 1, 1);
    coroa('mulher', t, 53.40);
  } else if (t < 61.28) {
    // ——— 21 · "e um dragão vermelho enorme fica plantado esperando pra devorar o filho…": aberto; a mulher no alto à esquerda e, LONGE, embaixo à direita, o DRAGÃO
    //      (figura calma, boca fechada, sem garras nem fogo) meio escondido nas nuvens, esperando; nada de ataque; depois de "filho" (60,1) as nuvens o COBREM e ele some
    //      (não volta: regra 14) ———
    _cena = '21 dragao'; _foco = ['mulher']; _alt = 0.25; _visao = true;
    amb('visao'); FUNDO_V.visible = true; FUNDO_V.position.set(VX + 4, VY + 4, -110);
    const al = [VX + 0.85, VY - 0.4, 0]; camMove(t, 56.66, 60.77, pos(al, 0, 8.5, 0.1), pos(al, 1, 8.3, 0.1), al, al, 42);
    P_('mulher', VX, 0, { e: 'serenoN', look: 0.3, barriga: true, semSombra: true, ...barK(BARRIGA_D, COLO, ease(t, 60.85, 61.25)) }, VY + 0.1);   // [r2 · 6] uma mão na barriga; no fim as mãos vão à pose do colo do 22 (regra 81)
    auraSol('mulher', 1, 1); coroa('mulher', t, 0);
    luaNosPes('mulher');
    const ks = ease(t, 60.1, 60.72), ke = ease(t, 58.8, 59.4);
    if (ks < 1) { poeAdereco(DRAGAO, V3(VX + DRAG_P[0], VY + DRAG_P[1] - 4.5 * ks, DRAG_P[2]), '#d8c8d8', 'd'); DRAGAO.m.scale.setScalar(DRAG_S); DRAGAO.m.rotateZ(0.04 * ke); DRAGAO.m.updateMatrixWorld(); }   // coberto pelas nuvens: some e NÃO volta
    NUV_DRAGAO.position.set(0, 0.9 * ks, 0); NUV_PISO.forEach((g, i) => { g.position.y = NUV_PISO_Y[i] - 1.6; g.updateMatrixWorld(); });   // [revisão v117 · 5] o banco da frente mais BAIXO: o dragão (maior, de perfil) à vista; no fim ele AFUNDA atrás do banco
    _dragao = { obj: DRAGAO.m, some: ks, k: 'mulher' };
    _obj = DRAGAO.m.visible && ks < 0.3 ? ['dragão', [DRAGAO.m]] : null; _objMin = t < 60.0 ? 0.10 : 0;   // [revisão v117 r2 · 3] (afundando nas nuvens a ação são as nuvens que o cobrem)
  } else if (t < 63.92) {
    // ——— 22 · "só que o menino nasce e é arrebatado pra Deus e pro trono,": a mulher com o BEBÊ já nascido e enrolado nos braços (nada de parto); a LUZ desce de fora do
    //      quadro até o bebê (61,4–61,95) e em "arrebatado" (61,95) ele SOBE dentro dela, para fora do quadro, para o alto ("pra Deus": Deus só como luz); ela ergue o rosto
    //      e abre as mãos, palmas para cima ———
    _cena = '22 arrebatado'; _foco = ['mulher']; _alt = 0.25; _visao = true; _luzDeus = true;
    amb('visao'); FUNDO_V.visible = true; FUNDO_V.position.set(VX, VY + 8, -90);
    const al = [VX, VY + 1.15, 0]; camMove(t, 61.28, 61.95, pos(al, 5, 3.9, 0.05), pos(al, 3, 5.5, 0.05), al, al, 38);   // abre devagar enquanto ela segura o menino (o céu para ele subir)
    const T0 = 61.95, ks = clamp((t - T0) / 1.35), ka = ease(t, 61.95, 62.3), ku = ease(t, 62.1, 62.6), noColo = t < T0;
    P_('mulher', VX, 0, { e: t < 63.4 ? 'alegre' : 'neutral', look: 0, ergue: 0.6 * ku, semSombra: true, ...(noColo ? { ...COLO, bebe: 'colo', bebeAcordado: t > 61.3 } : t < 63.3 ? reta(COLO, ABRE_A, ka) : reta(ABRE_A, SOLTO_O, ease(t, 63.3, 63.8))), ...(!noColo && ka > 0.5 && t < 63.55 ? { concha: true } : {}) }, VY + 0.1);   // as mãos descem antes do corte (regra 81)
    auraSol('mulher', 1, 0.9); coroa('mulher', t, 0); luaNosPes('mulher');
    { const B0 = frente(poseCartao('mulher', ...BEBE_UV), 0.015), U = V3(0, 1, 0).applyQuaternion(cam.quaternion), B = frente(B0, 0.07 * clamp(ks * 8)).clone().addScaledVector(U, 2.6 * ks * ks).addScaledVector(camR(), 0.74 * sm(clamp(ks * 4)));   // sobe em ARCO para a direita: nunca passa na frente do rosto dela
      if (t > 61.6) feixeEm(B0.clone().addScaledVector(camR(), 0.6 + 0.14 * sm(clamp(ks * 4))).addScaledVector(U, Math.max(0.2, 2.6 * ks * ks - 0.12)), 0.8 * (1 - ease(t, 63.2, 63.6)), ease(t, 61.6, 61.95), 0.45);   // [revisão v117 · 12] a luz chega AO LADO dela e depois ACOMPANHA o menino (termina nele, nunca no ar)   // a luz desce AO LADO dela (nunca sobre o rosto), onde o menino vai subir
      if (!noColo) { poeAdereco(BEBE_A, B, L, 'b'); BEBE_A.m.scale.setScalar(cards.mulher.m.scale.x); BEBE_A.m.updateMatrixWorld(); }   // o MESMO tamanho do bebê desenhado no colo
      _bebeSobe = { obj: BEBE_A.m, desde: T0, B0, noColo }; }
    if (t < 61.45) { _obj = ['bebê', () => { const a = poseCartao('mulher', 300, 515), b = poseCartao('mulher', 300, 675); return Math.abs(proj(a.x, a.y, a.z)[1] - proj(b.x, b.y, b.z)[1]) / 2; }]; _objMin = 0.10; }   // ("nasce", 61,3) depois de 61,95 o bebê SAI do quadro subindo (a ação): quem o confere é a S6
  } else if (t < 65.67) {
    // ——— 23 · "e a mulher foge pro deserto,": o deserto ao amanhecer, câmera FIXA; a mulher (o manto de sol e a coroa de estrelas) atravessa depressa da DIREITA para a
    //      ESQUERDA (longe do lado do dragão), ≥ 1/3 da largura (regras 10/38) ———
    _cena = '23 foge'; _foco = ['mulher']; _alt = 0.25;
    amb('deserto');
    const al = [FG[0], 0.95, FG[1]]; camAt(pos(al, 0, 6.0, 0.35), al, 38);
    const q = clamp((t - 63.92) / 1.75), x = FG[0] + 0.6 - 1.2 * q;
    P_('mulher', x, FG[1], { e: 'abatido', look: -0.45, ...passo(t, 10.5) });   // [revisão v117 · 13 / r2 · 4] a fuga: PREOCUPADA (sobrancelhas de preocupação, boca para baixo), nunca o V com meio sorriso que lia como deboche (regra 39)
    coroa('mulher', t, 0);
    _partida = { mulher: proj(x, 1.0, FG[1])[0] };
  } else if (t < 68.32) {
    // ——— 24 · "num lugar preparado pra ela ser sustentada por um tempo.": o oásis: a tenda, a palmeira, a fonte e, na esteira, o PÃO e o jarro de água (o lugar já pronto);
    //      ela chega pela direita e para ao lado da esteira; em "preparado" (66,05) a LUZ desce de fora do quadro SOBRE ela (a poça nos pés dela: regra 61); "sustentada":
    //      a mão no peito, sorrindo ———
    _cena = '24 preparado'; _foco = ['mulher']; _alt = 0.25; _luzDeus = true;
    amb('deserto');
    const S = [OASIS.x - 0.95, OASIS.z + 0.55], al = [S[0] + 0.45, 0.95, S[1]]; camAt(pos(al, 8, 5.6, 0.45), al, 38);
    const q = clamp((t - 65.67) / 0.6), x = S[0] + 0.5 * (1 - q), kp = ease(t, 66.75, 67.15);
    P_('mulher', x, S[1], { e: t < 66.1 ? 'abatido' : 'alegre', look: 0.2, ...(q < 1 ? passo(t, 9) : {}), ...reta(SOLTO_O, ABRE_A, kp), ...(kp > 0.5 ? { concha: true } : {}) });   // "sustentada": as mãos abertas, palmas para cima (recebe)
    coroa('mulher', t, 0);
    { const kd = ease(t, 65.85, 66.4), kq = ease(t, 66.35, 66.75); if (t > 65.85) feixeDesce('mulher', FEIXE_O, kd);
      POCA_H.position.set(S[0], 0.045, S[1] + 0.1); POCA_H.visible = kq > 0.01; POCA_H.material.opacity = 0.75 * kq;
      const u = _feixe ? clamp((topoCartao('mulher').y - _feixe.ponta) / 1.2, 0, 1) : 0, kh = u * u * (3 - 2 * u); luzAtras('mulher', 0.5 * kh); }
  } else if (t < 69.52) {
    // ——— 25 · "maria fica com isabel": de volta à casa de Zacarias, à tarde: as duas lado a lado, conversando e sorrindo ———
    _cena = '25 fica'; _foco = ['maria', 'isabel']; _alt = 0.25;
    amb('tardeZ');
    const al = [(M1[0] + I0[0]) / 2, 1.05, (M1[1] + I0[1]) / 2]; camMove(t, 68.32, 69.52, pos(al, -6, 6.3, 0.3), pos(al, -8, 6.15, 0.3), al, al, 36);
    P_('maria', ...M1, { e: sol(68.4, 69.4), look: 0.5, barriga: true, ...BARRIGA_D });
    P_('isabel', ...I0, { e: 'alegre', look: -0.5, barriga: true, ...BARRIGA_D });
    _falam.push('maria');
  } else if (t < 72.07) {
    // ——— 26 · "uns três meses, e depois volta pra casa,": o corte NA palavra (regra 131): a casa ao entardecer, câmera FIXA, e TRÊS LUAS no céu, separadas (os três meses:
    //      regras 134/179, à vista desde o 1º quadro); em "volta" (70,6) Maria parte para a ESQUERDA (a volta: o caminho de ida ao contrário), ≥ 1/3 da largura;
    //      Isabel se despede com a palma para cima ———
    _cena = '26 volta'; _foco = ['maria', 'isabel']; _alt = 0.25;
    amb('tardeZ');
    const al = [M1[0] + 0.65, 1.45, M1[1]]; camAt(pos(al, -2, 7.6, 0.25), al, 36);   // [revisão v117 · 10] mais céu acima do muro para as luas   // a porta da casa FORA do quadro inteira (regra 68)
    const q = clamp((t - 70.45) / 1.55), x = M1[0] - 1.65 * q, kp = ease(t, 70.3, 70.7);
    P_('maria', x, M1[1], { e: 'alegre', look: -0.45, barriga: true, ...barK(BARRIGA_D, SOLTO_O, ease(t, 69.95, 70.4)), ...(q > 0 && q < 1 ? passo(t, 8.5) : {}) });
    P_('isabel', ...I0, { e: 'alegre', look: -0.5, barriga: true, ...barK(BARRIGA_D, TU_I, kp) });
    luas3();
    _partida = { maria: proj(x, 1.0, M1[1])[0] }; _sai = { ks: ['maria'], desde: 70.45 }; if (!dentroX('maria', x, M1[1])) _foco = ['isabel'];   // saindo pela borda (a partida é medida no _partida)
    _obj = ['três luas', LUAS3.map(A => A.m)]; _objMin = 0;
  } else {
    // ——— 27 · "e fica aquele silêncio de quem sabe que tem algo gigante acontecendo por trás de tudo.": Maria de perto no caminho do monte, na luz dourada da tarde,
    //      a mão na barriga; em "sabe" (73,0) ergue o rosto para o céu, serena, e a luz suave vem de TRÁS dos ombros (Deus só como luz) ———
    _cena = '27 silencio'; _foco = ['maria']; _alt = 0.40; _prot = 'maria'; _luzDeus = true;
    amb('ouro');
    closeA(MP_FIM, 72.07, DUR, -9, -4, 3.05, 2.9, 1.3, 34, -0.06);
    const ku = ease(t, 72.95, 73.45);
    P_('maria', ...MP_FIM, { e: 'alegre', look: lerp(-0.3, 0, ku), ergue: 0.55 * ku, barriga: true, ...barK(SOLTO_O, BARRIGA_D, ease(t, 72.3, 72.75)) });   // [r2] chega com os braços soltos (o fim do 26) e pousa a mão na barriga
    contraluz('maria', ease(t, 73.3, 74.2) * 0.9);
  }
  if (MOLDURA.visible) moldura(true);
  if (TESTE) testeQuebra(TESTE, t);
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
      if (vao < 0.01 * W) res.caixas.push(`CABEÇAS DESENHADAS de ${a} e ${b} com vão de ${vao.toFixed(0)} px (< ${(0.01 * W).toFixed(0)} px = 1% da largura) [regras 188/193]`); } }
  // (R1 · regras 109/120) ARESTA vertical de CASA sobre a cabeça: a aresta à vista (com uma face adjacente virada para a câmera), atrás do cartão, cruzando a altura do topo da
  //   cabeça na tela a menos de 2% da largura do contorno da cabeça = parece fio de marionete ou chapéu
  if (_fora) for (const c6 of CASAS_A) for (const [x, z, w, hh, d] of [c6]) for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const ex = x + sx * w / 2, ez = z + sz * d / 2;
    const vx = cam.position.x - (x + sx * w / 2), vz = cam.position.z - (z + sz * d / 2), fxv = sx * (cam.position.x - (x + sx * w / 2)) > 0, fzv = sz * (cam.position.z - (z + sz * d / 2)) > 0; if (!fxv && !fzv) continue;
    const qa = proj(ex, arestaY0(c6, sz), ez), qb = proj(ex, hh + 0.2, ez); if (qa[2] >= 1 || qb[2] >= 1) continue;
    for (const [k, c] of vis) { const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 476, 300), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;   /* [revisão v111 3] o contorno vai até a ponta da ORELHA (u 476), não só o rosto */
      if (cam.position.distanceTo(V3(ex, T.y, ez)) < cam.position.distanceTo(T)) continue;
      const y0 = Math.min(qa[1], qb[1]), y1 = Math.max(qa[1], qb[1]); if (qt[1] <= y0 || qt[1] >= y1) continue;
      const xe = qa[0] + (qb[0] - qa[0]) * (qt[1] - qa[1]) / (qb[1] - qa[1]), r = Math.abs(qe[0] - qf[0]);
      if (Math.abs(qf[0]) > 1 || Math.abs(xe) > 1) continue;   /* só o que está NA TELA */
      if (Math.abs(xe - qf[0]) < r + 0.04) { res.caixas.push(`ARESTA de casa sobre a cabeça de ${k} (regra 109; quina x ${(ex - AX).toFixed(2)}, z ${ez.toFixed(2)}, a ${((Math.abs(xe - qf[0]) - r) * 50).toFixed(1)}% do contorno)`); break; } } }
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
  auditoria107(res, vis);
  auditoria110(res, vis);
  auditoria115(res, vis);
  auditoria116(res, vis);
}
// a elipse da CABEÇA DESENHADA de k (coordenadas do cartão → pixels da tela): centro e semi-eixos em px; a pose real (aceno, queixo, nega, lean) entra
function cabecaTela(k) { const D = ELENCO[k], po = _pose[k] || {}; if (!D) return null;
  const top = D.coroa ? 50 : D.capacete ? 70 : D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178;
  const dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0), du = po.nega || 0, cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
  const C = poseCartao(k, 300 + du, cv), X = poseCartao(k, 300 + du + ax, cv), Y = poseCartao(k, 300 + du, cv - ay), q = proj(C.x, C.y, C.z), qx = proj(X.x, X.y, X.z), qy = proj(Y.x, Y.y, Y.z);
  const P = v => [(v[0] + 1) / 2 * W, (1 - v[1]) / 2 * H];
  const pc = P(q), px_ = P(qx), py_ = P(qy); return { q, px: pc, ax: Math.hypot(px_[0] - pc[0], px_[1] - pc[1]), ay: Math.hypot(py_[0] - pc[0], py_[1] - pc[1]) }; }
// ——— (JC · regras 78/81/130/192, de 091) o retrato de um quadro para a AUDIT do CORTE
function snapJC() { const dc = cam.getWorldDirection(new THREE.Vector3()), out = { cena: _cena, foco: [..._foco], ks: {}, cy: Math.atan2(dc.x, -dc.z) * 180 / Math.PI };   // [revisão v111 · regra 78] o ÂNGULO da câmera (graus) entra no corte
  for (const [k, c] of Object.entries(cards)) { if (!c.m.visible) continue; const P = c.m.position, T = topoCartao(k), qt = proj(T.x, T.y, T.z), qp = proj(P.x, P.y, P.z), M = poseCartao(k, 300, 560), qm = proj(M.x, M.y, M.z), po = _pose[k];
    out.ks[k] = { e: po ? po.e : null, alt: (qt[1] - qp[1]) / 2, x: qm[0], y: qm[1], maos: po && po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null }; }
  if (CAMA2D.m.visible && _cama) out.cama = { k: 'filha', e: _cama.p.e };   // [110] o catre é a FILHA   // [101 revisão 2] o catre 2D também tem rosto: entra no corte como o SERVO
  out.sonho = false; return out; }
function jumpCut(A, Bs) { const err = [];
  // [101 revisão 2 · regra 81] corte CATRE ↔ CARTÃO (o catre não é cartão e escapava da checagem): a família da expressão de Salomão é a mesma dos dois lados;
  //   só não vale quando o corte entra ou sai do SONHO (o sonho → acordar é outra cena)
  { const ea = A.cama ? A.cama.e : A.ks.filha && A.ks.filha.e, eb = Bs.cama ? Bs.cama.e : Bs.ks.filha && Bs.ks.filha.e;
    if ((A.cama || Bs.cama) && ea && eb && A.sonho === Bs.sonho && FAMILIA(ea) !== FAMILIA(eb)) err.push(`EXPRESSÃO da filha salta no corte ${A.cena} → ${Bs.cena} ('${ea}' → '${eb}', catre ↔ cartão: regra 81)`); }
  for (const k of new Set([...A.foco, ...Bs.foco])) { const a = A.ks[k], b = Bs.ks[k]; if (!a || !b) continue;
    if (FAMILIA(a.e) !== FAMILIA(b.e)) err.push(`EXPRESSÃO de ${k} salta no corte ${A.cena} → ${Bs.cena} ('${a.e}' → '${b.e}': regra 81)`);   // [100 rev] a cara no corte é a mesma; a mudança acontece DENTRO do plano
    const dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, Math.max(a.alt, b.alt)), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);
    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);
    else if (A.cy !== undefined && Bs.cy !== undefined && Math.abs(((Bs.cy - A.cy + 540) % 360) - 180) < 15 && dAlt < 0.15 && dPos < 0.15) err.push(`JUMP CUT de ${k} no corte ${A.cena} → ${Bs.cena} (regra 78: mesmo ângulo, Δ ${Math.abs(((Bs.cy - A.cy + 540) % 360) - 180).toFixed(0)}° < 15°, tamanho ${(dAlt * 100).toFixed(0)}% e deslocamento ${(dPos * 100).toFixed(0)}% < 15%)`);   // [revisão v111] o 08 → 09 reprovado: 10–12% de deslocamento com a mesma câmera
    if (a.maos && b.maos) for (const i of [0, 1]) { const ma = a.maos[i], mb = b.maos[i], nome = i ? 'direita' : 'esquerda';
      if (ma[1] < 575 && mb[1] - ma[1] > 60) err.push(`MÃO ${nome} de ${k} ERGUIDA cai no corte ${A.cena} → ${Bs.cena} (v ${ma[1].toFixed(0)} → ${mb[1].toFixed(0)})`);
      else if (Math.hypot(mb[0] - ma[0], mb[1] - ma[1]) > 80) err.push(`POSE salta no corte ${A.cena} → ${Bs.cena}: mão ${nome} de ${k} anda ${Math.hypot(mb[0] - ma[0], mb[1] - ma[1]).toFixed(0)} px (regra 81)`); } }
  return err; }

// ═════════ [107] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/107-isaias55/testes.sh) ═════════
const _barbaT = {};   // [revisão v108] quadros seguidos do braço da frente na borda da barba (AUDIT só)
const RAIVA = ['angry', 'bravo', 'grita', 'focus', 'falaFocus', 'corajoso', 'falaCorajoso', 'firme', 'falaFirme', 'panico'];
let _deitado = false;
// [116] LUZ DIVINA só nos planos dela, depois do instante em que ela chega (o Espírito sobre Isabel, a alma que engrandece, as ações de Deus no Magnificat, o menino
//   arrebatado, o lugar preparado, o fim); fora deles = ERRO
const LUZ_PLANOS = [['06', 12.3], ['12', 33.0], ['15', 40.47], ['16', 42.7], ['22', 61.35], ['24', 65.85], ['27', 73.3]];
function auditoria107(res, vis) {
  const vk = vis.map(([k]) => k);
  // (W1 · regra 196) SENTADO DE FRENTE LÊ EM PÉ: ninguém sentado nem ajoelhado nesta história
  for (const k of vk) { const po = _pose[k] || {}; if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO de frente (regra 196: lê em pé)`); }   // [110] o ajoelhar de perfil é conferido no V1 (auditoria110)
  // (I1 · regra 20) DEUS SÓ COMO LUZ: nenhuma figura de luz; luz divina (pool 'p'/'e', gotas de luz ORBES, colunas 3D) só nos planos da ALIANÇA (21/22), depois de "aliança" (50,48)
  for (const k of vk) if ((_pose[k] || {}).luz) res.caixas.push(`FIGURA DE LUZ ${k}: Deus só como luz`);
  { const divina = ['p', 'e'].some(tp => POOLS[tp].some(m => m.visible && m.material.opacity > 0.02)) || CILS.some(C => C.G.visible && C.o > 0.02) || ORBES.some(m => m.visible) || _tracos.some(m => m.visible);   /* [revisão v108] os traços da chuva de luz também são luz divina */
    if (divina && !LUZ_PLANOS.some(([c, a]) => _cena.startsWith(c) && _t >= a)) res.caixas.push('LUZ DIVINA fora dos planos da luz (LUZ_PLANOS: só depois do instante de cada um)'); }
  // (I2 · pedido) SEM EMBRIAGUEZ e com DIGNIDADE: ninguém leva o cálice à boca (bracoFrente/caliceFrente com o cálice), nada de rosto corado, o cálice nunca acima do ombro
  for (const k of vk) { const po = _pose[k] || {};
    if (po.calice && (po.frente || po.caliceFrente)) res.caixas.push(`${k} BEBE o vinho (o cálice vai à boca: sem embriaguez)`);
    if (po.rubor) res.caixas.push(`${k} de rosto CORADO (lê como embriaguez)`);
    if (po.calice && po.arms) { const sd = po.calice === 'e' ? -1 : 1, [, v] = bracoPos(po.arms, sd).mao; if (v < 455) res.caixas.push(`CÁLICE de ${k} acima do ombro (v ${v.toFixed(0)}: regra 19)`); } }
  // (I3 · regra 21) NADA SENSUAL: a mulher sem bico, sem olhar de canto e sem olhos fechados de carinho
  for (const k of vk) if (ELENCO[k].cilios && (CARINHO_PROIBIDO.includes((_pose[k] || {}).e) || ['happy', 'sopra'].includes((_pose[k] || {}).e))) res.caixas.push(`${k} com expressão proibida para cena com personagem feminina ('${_pose[k].e}')`);
  for (const k of vk) if (RAIVA.includes((_pose[k] || {}).e)) res.caixas.push(`${k} com cara de raiva ('${_pose[k].e}')`);
  // (I4 · pedido + regras 8/98) ÁGUA LEGÍVEL: em plano da fonte (_inteiros 'fonte') o fio d'água aparece inteiro no quadro (o bico e o fim) com ≥ 4% da altura;
  //   quando o fio termina na MÃO (bebe), o fim do fio fica a ≤ 2,5% da largura da palma de quem enche, e a palma está em concha
  if (_fonte) {
    if (!_jato || !JATO.visible) res.caixas.push('FONTE sem o fio d\'água');
    else { const a = proj(_jato.A.x, _jato.A.y, _jato.A.z), b = proj(_jato.P.x, _jato.P.y, _jato.P.z);
      if ([a, b].some(q => q[2] >= 1 || Math.abs(q[0]) > 0.95 || Math.abs(q[1]) > 0.95)) res.caixas.push('FIO D\'ÁGUA cortado pela borda');
      if (Math.abs(a[1] - b[1]) / 2 < 0.04) res.caixas.push(`FIO D'ÁGUA curto demais (${(Math.abs(a[1] - b[1]) / 2 * 100).toFixed(1)}% da altura)`);
      if (!_jato.naPia && _beber) { const po = _pose[_beber.k] || {}, H = maoW(_beber.k, 1), h = proj(H.x, H.y, H.z), d = Math.hypot(h[0] - b[0], (h[1] - b[1]) * H_W) / 2;
        if (d > 0.025) res.caixas.push(`JATO não termina na mão de ${_beber.k} (${(d * 100).toFixed(1)}% da largura)`);
        if (po.concha !== 'd' && po.concha !== true) res.caixas.push(`JATO na mão de ${_beber.k} sem a mão em CONCHA`); } } }
  //   e quem BEBE leva a mão com ÁGUA à boca (a poça na palma visível em "come")
  //   [revisão v108] a CONCHA aberta (nunca o punho: lia como copo) À FRENTE da boca DESENHADA (u 300, v 395 + o quanto o rosto desceu), com a cabeça baixando até ela
  if (_beber && _t >= _beber.desde && cards[_beber.k].m.visible) { const po = _pose[_beber.k] || {}, [u, v] = bracoPos(po.arms, 1).mao, bv = BOCA_UV[1] + deslCabeca(po);
    if (Math.hypot(u - BOCA_UV[0], v - bv) > 25 || (po.queixo || 0) < 0.3 || po.frente !== 'd') res.caixas.push(`BEBER: a mão de ${_beber.k} longe da boca (u ${u.toFixed(0)}, v ${v.toFixed(0)}; boca em v ${bv.toFixed(0)}, queixo ${(po.queixo || 0).toFixed(2)})`);
    if (po.concha !== 'd' && po.concha !== true) res.caixas.push(`BEBER: ${_beber.k} sem a CONCHA aberta (a mão fechada com água lê como copo)`);
    if (!POCA_MAO.visible) res.caixas.push(`BEBER: a mão de ${_beber.k} sem ÁGUA`); }
  //   as gotas que transbordam só DESCEM e nunca passam pelo rosto de ninguém (regras 12/73)
  for (const P of _gotasMao) for (const [k] of vis) { const F = rostoCartao(k), q = proj(P.x, P.y, P.z), f = proj(F.x, F.y, F.z); if (Math.hypot(q[0] - f[0], (q[1] - f[1]) * H_W) / 2 < 0.04) { res.caixas.push(`GOTA d'água no rosto de ${k}`); break; } }
  // (I5 · pedido) SEM DINHEIRO: depois da recusa, as moedas continuam na mão de quem oferece e o vendedor NUNCA as tem; a recusa é a PALMA (Z11 confere o lugar)
  if (_semPreco && _t >= _semPreco.desde && _t <= _semPreco.ate) { const pv = _pose[_semPreco.vend] || {}, ph = _pose[_semPreco.dono] || {};
    if (pv.moedas) res.caixas.push('VENDEDOR com as moedas (o de graça vira compra)');
    if (cards[_semPreco.dono].m.visible && !ph.moedas) res.caixas.push(`as MOEDAS sumiram da mão de ${_semPreco.dono} (a recusa não se lê)`);
    if (pv.palmas !== 'e' && pv.palmas !== true) res.caixas.push('RECUSA sem a palma aberta do vendedor'); }
  // (I5b · pedido) "QUEM NÃO TEM DINHEIRO": entre a e b, as duas mãos de quem não tem abertas e VAZIAS (concha), sem moeda nenhuma na mão
  if (_semDinheiro && _t >= _semDinheiro.a && _t <= _semDinheiro.b && cards[_semDinheiro.k].m.visible) { const po = _pose[_semDinheiro.k] || {};
    if (po.concha !== true) res.caixas.push(`SEM DINHEIRO: ${_semDinheiro.k} sem as duas mãos abertas`); if (po.moedas) res.caixas.push(`SEM DINHEIRO: ${_semDinheiro.k} com moedas na mão`); }
  // (I6 · pedido) "NAQUILO QUE NÃO É PÃO": o cesto do comprador é o VAZIO (estado 'v', sem pão) e quem o segura nunca sorri
  if (_cestoVazio) { if (!CESTO_E.m.visible || CESTO_E.key !== 'v') res.caixas.push('CESTO VAZIO fora da tela ou com PÃO');
    const po = _pose[_cestoVazio.k] || {}; if (FAMILIA(po.e) === 'alegre' || ['calmo', 'falaCalmo'].includes(po.e)) res.caixas.push(`CESTO VAZIO com sorriso ('${po.e}': o vazio é triste)`); }
  // (I7 · pedido) "OUVI": quem ouve olha PARA Isaías (o sinal do look aponta para o lado dele na tela) com o rosto erguido (ergue ≥ 0,2) ou a cabeça inclinada (≥ 5)
  if (_ouve && _t >= _ouve.desde && cards[_ouve.alvo].m.visible) { const A = cards[_ouve.alvo].m.position, xa = proj(A.x, 1.2, A.z)[0];
    for (const k of _ouve.ks) { if (!cards[k].m.visible) continue; const po = _pose[k] || {}, P = cards[k].m.position, xk = proj(P.x, 1.2, P.z)[0];
      if ((po.look || 0) * Math.sign(xa - xk) < 0.3) res.caixas.push(`OUVIR: ${k} não olha para ${_ouve.alvo}`);
      if ((po.ergue || 0) < 0.2 && Math.abs(po.cabeca || 0) < 5) res.caixas.push(`OUVIR: ${k} sem erguer o rosto nem inclinar a cabeça`); } }
  // (I8 · pedido + regras 13/194) "A ALMA VAI VIVER": depois de 'desde', o brilho existe ATRÁS do peito de quem ouve (mais longe da câmera que o cartão) e a cor do cartão não muda
  if (_alma && _t >= _alma.desde && cards[_alma.k].m.visible) { const gs = GLOWS.filter(m => m.visible && m.userData.dono === _alma.k && m.material.opacity > 0.05);
    const fw = V3(0, 0, -1).applyQuaternion(cam.quaternion), prof = P => P.clone().sub(cam.position).dot(fw), dc = prof(poseCartao(_alma.k, 300, 520));   /* profundidade na direção da câmera (não a distância até os pés) */
    if (!gs.length || !_brilhoPeito.includes(_alma.k)) res.caixas.push(`ALMA: o brilho atrás do peito de ${_alma.k} não aparece`);
    if (gs.some(m => prof(m.position) < dc + 0.02)) res.caixas.push(`BRILHO DA ALMA de ${_alma.k} na FRENTE do cartão (regra 13)`); }
  // (I9 · regra 32) "COME": o pão chega à boca na palavra (± 0,25 s) e depois as bochechas mostram a mordida
  if (_come && cards[_come.k].m.visible) { const po = _pose[_come.k] || {}, [u, v] = bracoPos(po.arms, 1).mao;
    const bv = BOCA_UV[1] + deslCabeca(po);   // [revisão v108] o PÃO (desenhado 22 px acima da mão) à frente da boca DESENHADA na palavra; depois dela, MORDIDO
    if (Math.abs(_t - _come.palavra) < 0.08 && (Math.hypot(u - BOCA_UV[0], v - 22 - bv) > 25 || (po.queixo || 0) < 0.2 || po.frente !== 'd')) res.caixas.push(`COME: o pão de ${_come.k} longe da boca na palavra (u ${u.toFixed(0)}, v ${(v - 22).toFixed(0)}; boca em v ${bv.toFixed(0)})`);
    if (_t >= _come.palavra + 0.1 && !po.paoMordido) res.caixas.push(`COME: o pão de ${_come.k} sem a MORDIDA depois da palavra`);
    if (!po.paoMao) res.caixas.push(`COME: ${_come.k} sem o pão na mão`); }
  // (Z11 · de 099/105, regras 3/4/82/183) o 'NÃO': a palma aberta à frente do PEITO, o punho em v 495–525 e as pontas dos dedos ≥ 50 px abaixo do queixo real
  if (_nao && cards[_nao.k].m.visible) { const po = _pose[_nao.k], [u, v] = bracoPos(po.arms, _nao.sd).mao, okPalma = po.palmas === true || po.palmas === (_nao.sd < 0 ? 'e' : 'd'), queixo = 430 + deslCabeca(po), ponta = v - 64 * (po.palmasK ?? 1);
    if (!okPalma) res.caixas.push(`NÃO de ${_nao.k} sem a palma aberta`);
    if ((_nao.sd > 0 ? (u < 235 || u > 400) : (u < 200 || u > 365)) || v < 495 || v > 525) res.caixas.push(`NÃO de ${_nao.k} fora do peito (u ${u.toFixed(0)}, v ${v.toFixed(0)}: o punho à frente do peito, v 495–525)`);
    if (ponta < queixo + 50) res.caixas.push(`NÃO de ${_nao.k} com os dedos no QUEIXO (pontas em v ${ponta.toFixed(0)} < queixo ${queixo.toFixed(0)} + 50: lê "oi"/"juro")`); }
  // (V11 · de 105) a MÃO NO PEITO nunca na GOLA: punho acima de v 470 com o _maoPeito ativo = ERRO
  if (_maoPeito && _t >= _maoPeito.desde && cards[_maoPeito.k].m.visible && _pose[_maoPeito.k]) { const v = bracoPos(_pose[_maoPeito.k].arms, -1).mao[1]; if (v < 470) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} na GOLA (v ${v.toFixed(0)} < 470)`); }
  // (V10 · de 105, regra 35) as GOTAS DE LUZ nunca em FILA RETA: ≥ 5 à vista com desvio < 2% da largura da reta entre a primeira e a última = ERRO
  { const q = _tracos.filter(m => m.visible).map(m => proj(m.position.x, m.position.y, m.position.z)).map(p => [(p[0] + 1) / 2 * W, (1 - p[1]) / 2 * H]).sort((a, b) => a[1] - b[1]);
    if (q.length >= 5) { const [a, b] = [q[0], q[q.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dev = Math.max(...q.map(p => Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L));
      if (dev < 0.02 * W) res.caixas.push(`GOTAS DE LUZ em FILA RETA (desvio ${dev.toFixed(0)} px < 2% da largura: lê como colar/terço)`); } }
  // (I12 · revisão v108, regra 107) a luz que desce NUNCA é disco redondo com contorno (lia como MOEDA caindo do céu): gota ORBE à vista = ERRO
  if (ORBES.some(m => m.visible)) res.caixas.push('GOTA DE LUZ em DISCO com contorno (lê como moeda: use os traços de luz)');
  // (I11 · revisão v108, regras 8/156) o OBJETO-CHAVE (_obj) inteiro a ≥ 5% das bordas em todo quadro do plano
  if (_obj && typeof _obj[1] !== 'function') for (const O of _obj[1]) { if (!visivel(O)) continue; const bb = new THREE.Box3().setFromObject(O); let pior = 9;
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) { const q = proj(x, y, z); if (q[2] < 1) pior = Math.min(pior, 1 - Math.abs(q[0]), 1 - Math.abs(q[1])); }
    if (pior < 0.10) { res.caixas.push(`OBJETO-CHAVE ${_obj[0]} a menos de 5% da borda (${(pior / 2 * 100).toFixed(1)}%)`); break; } }
  // (I13 · revisão v108, regras 132/199) o objeto oferecido (_objRosto) a ≥ 3% da largura do contorno DESENHADO da cabeça de quem o segura (o mesmo contorno da W13b)
  if (_objRosto && visivel(_objRosto.O) && cards[_objRosto.k].m.visible) { const k = _objRosto.k, po = _pose[k] || {}, D = ELENCO[k];
    const top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178, cv = (top + bot) / 2 + deslCabeca(po), ay = (bot - top) / 2;
    const bb = new THREE.Box3().setFromObject(_objRosto.O), s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    const C = poseCartao(k, 300 + (po.nega || 0), cv), qc = proj(C.x, C.y, C.z), cx = (qc[0] + 1) / 2 * W, cy = (1 - qc[1]) / 2 * H; let dmin = 1e9;
    const cs = []; for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) { const q = proj(x, y, (bb.min.z + bb.max.z) / 2); cs.push([(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]); }
    const x0 = Math.min(...cs.map(c => c[0])), x1 = Math.max(...cs.map(c => c[0])), y0 = Math.min(...cs.map(c => c[1])), y1 = Math.max(...cs.map(c => c[1]));
    for (let i = 0; i <= 20; i++) for (const [px, py] of [[x0 + (x1 - x0) * i / 20, y0], [x0 + (x1 - x0) * i / 20, y1], [x0, y0 + (y1 - y0) * i / 20], [x1, y0 + (y1 - y0) * i / 20]]) {
      const rn = Math.hypot((px - cx) / (ax * esc), (py - cy) / (ay * esc)); dmin = Math.min(dmin, (rn - 1) * Math.min(ax, ay) * esc); }
    if (dmin < 0.03 * W) res.caixas.push(`OBJETO de ${k} a ${(dmin / W * 100).toFixed(1)}% do contorno da cabeça (< 3%: encosta no queixo)`); }
  // (W10 · regra 20) NENHUMA LETRA: rolo de traços (p.decreto/p.pergaminho) proibido
  for (const k of vk) { const po = _pose[k] || {}; if (po.decreto || po.perg) res.caixas.push(`${k} com rolo de TRAÇOS (lê como escrita)`); }
  // (W12 · regra 197) MÃO no MEIO do caminho (entre o cinto, v 610, e 2/3 até o queixo, v 490) com o COTOVELO PARA FORA por mais de 0,2 s (6 quadros) = ERRO
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.ora || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), id = k + sd, A = _meio[id], dentro = b.mao[1] > 490 && b.mao[1] < 610 && sd * (b.cot[0] - b.mao[0]) >= 45 && sd * (b.cot[0] - OMBRO[sd]) >= 40;
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }
      const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0, err = n > 6 ? `MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} no meio (v ${b.mao[1].toFixed(0)}, abaixo de 2/3 do cinto ao queixo) com o cotovelo para fora por ${n} quadros (regra 197)` : null;
      if (err) res.caixas.push(err); _meio[id] = { t: _t, cena: _cena, n, err }; } }
  // (W13b · de 104, regra 199 · revisão v105, regras 3/132/183) MÃO a menos de 3% da largura do contorno DESENHADO da própria cabeça (com a barba): lê como coçar a barba ou "oi"
  //   (a R2 herdada só via mão ACIMA do ombro; a B3 só via palma aberta: a mão no peito logo abaixo da barba escapava das duas)
  //   [revisão 2] medida entre a PONTA DE CIMA da mão desenhada (punho: 19 px; concha: 26 px; palma aberta: 64 px × palmasK) e o contorno desenhado da cabeça com o cabelo
  //   comprido e a barba (o bloco escuro desce até v 470 em toda a largura quando o cabelo é comprido; só a barba: v 452), em pixels da TELA
  //   [revisão v108] a DISPENSA do braço da frente (comer, beber) só vale quando o ponto DESENHADO da mão ou do pão cai na faixa da boca (u 260–340, v 380–420), à frente do rosto
  const naBoca = po => { if (!po.frente) return false; const [u, v] = bracoPos(po.arms, po.frente === 'e' ? -1 : 1).mao, pts = [[u, v], ...(po.paoMao === po.frente ? [[u, v - 22]] : [])];
    return pts.some(([x, y]) => x >= 260 && x <= 340 && y >= 380 && y <= 420); };
  for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || !D) continue;
    const top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178, dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
    const s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;   // pixels da tela por pixel do cartão
    for (const sd of [-1, 1]) { if (po.frente && sd === (po.frente === 'e' ? -1 : 1) && naBoca(po)) continue; const [u, v] = bracoPos(po.arms, sd).mao, rTop = po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd') ? 64 * (po.palmasK ?? 1) : (po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')) ? 26 : 19;
      const rn = Math.hypot((u - 300 - (po.nega || 0)) / ax, (v - rTop - cv) / ay), d = (rn - 1) * Math.min(ax, ay) * esc;
      if (d < 0.03 * W) { const tr = po.frente && sd === (po.frente === 'e' ? -1 : 1), id = k + sd, A0 = _barbaT[id], n = tr ? (A0 && Math.abs(_t - A0.t) <= 0.001 ? A0.n : A0 && A0.cena === _cena && Math.abs(_t - A0.t - 1 / 30) < 0.01 ? A0.n + 1 : 1) : 99;   /* o mesmo quadro auditado de novo reaproveita a conta */
        if (tr) _barbaT[id] = { t: _t, cena: _cena, n };   /* [revisão v108] o braço da FRENTE a caminho da boca: ≤ 2 quadros seguidos na borda da barba */
        if (n > 2) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d / W * 100).toFixed(1)}% do contorno da própria cabeça/barba (< 3%)${tr ? ` por ${n} quadros a caminho da boca` : ''}`); break; } } } }
  // (W13 · regras 66/172/187) toda palavra da fala com 2+ letras está na KEYS_I: palavra sem chave = ERRO
  for (const [a, b, n] of FALA_W) if (n >= 2 && _t >= a && _t <= b && !KEYS_I.some(([s0, e0]) => s0 <= a + 1e-6 && e0 >= b - 1e-6)) res.caixas.push(`PALAVRA da fala em ${a.toFixed(2)}–${b.toFixed(2)} fora da KEYS_I (sem filtro de piscada)`);
  // [2ª revisão v108 · regras 107/12] no plano de COMER nenhuma migalha à vista (da boca pelo peito lia como cuspir ou vomitar pedras)
  if (_come && MIGALHAS.some(m => m.visible)) res.caixas.push('MIGALHAS caindo da boca de quem come (parece cuspir: regras 107/12)');
  // (I10 · regras 46/119) as MOEDAS em EXATAMENTE um dono: moedas 3D no ar e moedas desenhadas na mão de quem paga ou de quem recebe no MESMO quadro = ERRO
  if (MOEDAS3.some(m => m.visible) && ['homem', 'merc'].some(k => cards[k].m.visible && (_pose[k] || {}).moedas)) res.caixas.push('MOEDAS em dois donos no mesmo quadro (no ar e na mão)');
}
// ═════════ [110] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/110-mulher-cananeia/partes/testes.sh) ═════════
// [revisão v104 · regra 199, de 103] os pixels (na tela) do cabelo, da barba, do véu e do turbante do cartão k: a cor EXATA da peça (± 10 por canal; o contorno de tinta fica de fora)
function pixelsCabelo(k) { const c = cards[k], D = ELENCO[k], q = c.q, cores = [D.cabelo, D.barba, D.capuz, D.turbante].filter(Boolean).map(h => { const x = new THREE.Color(h).getHex(); return [x >> 16 & 255, x >> 8 & 255, x & 255]; });
  if (!cores.length) return []; const u0 = 20, u1 = 580, v0 = 40, v1 = 700, x0 = Math.floor((u0 + 100) * q), y0 = Math.floor(v0 * q), w = Math.ceil((u1 - u0) * q), h = Math.ceil((v1 - v0) * q), img = c.g.getImageData(x0, y0, w, h).data, out = [];
  for (let v = v0; v < v1; v += 4) for (let u = u0; u < u1; u += 4) { const px = Math.min(w - 1, Math.round((u + 100) * q) - x0), py = Math.min(h - 1, Math.round(v * q) - y0), i = (py * w + px) * 4; if (img[i + 3] < 200) continue;
    if (!cores.some(([r, g, b]) => Math.abs(img[i] - r) <= 10 && Math.abs(img[i + 1] - g) <= 10 && Math.abs(img[i + 2] - b) <= 10)) continue;
    const P = doCartao(k, u, v), s = proj(P.x, P.y, P.z); if (s[2] < 1) out.push([(s[0] + 1) / 2 * W, (1 - s[1]) / 2 * H]); }
  return out; }
// [revisão v111] o ponto Pw do vão do portão é VISTO pela câmera? (o primeiro objeto visível no raio, fora os cartões e o céu, é o próprio vão escuro)
const _rcA = new THREE.Raycaster(), _cardSet = new Set();
function arcoVisto(Pw) { if (!_cardSet.size) Object.values(cards).forEach(c => _cardSet.add(c.m)); const o = cam.position, dir = Pw.clone().sub(o), L = dir.length(); _rcA.set(o, dir.normalize()); _rcA.far = L + 0.05;
  for (const h of _rcA.intersectObjects(scene.children, true)) { const m = h.object; if (!m.isMesh || _cardSet.has(m) || m === ceu || (m.material && m.material.transparent)) continue;
    let v = true; for (let p = m; p; p = p.parent) if (!p.visible) { v = false; break; } if (!v) continue;
    return !!(m.material && m.material.color && m.material.color.getHex() === 0x4a3020); }
  return false; }
const _migAnt = {}, _ajH = {};   // por QUADRO (round(t·30)): a altura de cada migalha e o aj de quem ajoelha (a AUDIT roda auditoria() 2× no mesmo t: compara com o quadro f − 1, nunca com o mesmo)
function auditoria110(res, vis) {
  const vk = vis.map(([k]) => k);
  // (V1 · de 106, regras 1/53/57/196 + pedido) AJOELHADA só com a câmera a ≥ 35° E com o MARCADOR (as solas à mostra); SENTADO é proibido (de frente lê em pé)
  for (const k of vk) { const po = _pose[k] || {};
    if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO (regra 196: de frente lê em pé)`);
    if ((po.aj || 0) > 0.5) { const a = angCam(); if (a < 35) res.caixas.push(`${k} AJOELHADO com a câmera a ${a.toFixed(0)}° (< 35°: regras 1/57)`); if (!po.solas) res.caixas.push(`${k} AJOELHADO sem o marcador (as solas à mostra: regra 53)`); } }
  //   (V1b · regra 2) o AJOELHAR é animado: aj muda no máximo 0,25 por quadro (nada de troca por limiar); antes de _ajoelha.a ela está de pé, depois de _ajoelha.b de joelhos
  if (_ajoelha && cards[_ajoelha.k].m.visible) { const aj = (_pose[_ajoelha.k] || {}).aj || 0, f = Math.round(_t * 30);
    if (_t > _ajoelha.b + 0.05 && aj < 0.99) res.caixas.push(`AJOELHA: ${_ajoelha.k} ainda não está de joelhos depois de ${_ajoelha.b}`);
    const P = _ajH[f - 1]; if (P && P.cena === _cena && Math.abs(aj - P.aj) > 0.25) res.caixas.push(`AJOELHA de ${_ajoelha.k} SALTA ${Math.abs(aj - P.aj).toFixed(2)} num quadro (regra 2)`);
    _ajH[f] = { cena: _cena, aj }; }
  // (V8b · regra 199 · W13p de 103) a MÃO a ≥ 3% da largura do cabelo/barba/véu DESENHADO (os pixels da cor exata da peça, lidos no canvas), em pixels da TELA, para TODOS os cartões
  for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || po.frente || !D) continue; const pts = pixelsCabelo(k); if (!pts.length) continue;
    const s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, Hm = poseCartao(k, u, v), q = proj(Hm.x, Hm.y, Hm.z), hx = (q[0] + 1) / 2 * W, hy = (1 - q[1]) / 2 * H;
      const rH = po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd') ? 64 * (po.palmasK ?? 1) : (po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')) ? 40 : 19;
      let dm = 1e9; for (const [x, y] of pts) { const dd = (x - hx) ** 2 + (y - hy) ** 2; if (dd < dm) dm = dd; }
      const d = Math.sqrt(dm) - (rH + 8) * esc; if (d < 0.03 * W) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d / W * 100).toFixed(1)}% do cabelo/barba DESENHADO (< 3%: regra 199)`); break; } } }
  // (V9 · de 106, regras 154/185/195) MÃO ENCOSTADA EM OUTRO CARTÃO: qualquer ponto da mão DESENHADA a menos de 3% da largura do contorno DESENHADO de outro cartão (alfa do canvas)
  { const SP = (Pw) => { const q = proj(Pw.x, Pw.y, Pw.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; }, LIM = 0.03 * W;
    const mapa = o => { const s0 = SP(doCartao(o, 300, 500)), su = SP(doCartao(o, 400, 500)), sv = SP(doCartao(o, 300, 600)), a = [su[0] - s0[0], su[1] - s0[1]], b = [sv[0] - s0[0], sv[1] - s0[1]], det = a[0] * b[1] - a[1] * b[0];
      return { fwd: (u, v) => [s0[0] + a[0] * (u - 300) / 100 + b[0] * (v - 500) / 100, s0[1] + a[1] * (u - 300) / 100 + b[1] * (v - 500) / 100],
        inv: (x, y) => { const dx = x - s0[0], dy = y - s0[1]; return [300 + 100 * (dx * b[1] - dy * b[0]) / det, 500 + 100 * (a[0] * dy - a[1] * dx) / det]; }, pxu: Math.hypot(...a) / 100 }; };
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
        const S = pts.map(([du, dv]) => SP(poseCartao(k, u + du, v + dv))); if (S.some(s => s[2] >= 1) || S.every(s => s[0] < 0 || s[0] > W || s[1] < 0 || s[1] > H)) continue;
        const bx = [Math.min(...S.map(s => s[0])), Math.max(...S.map(s => s[0]))], by = [Math.min(...S.map(s => s[1])), Math.max(...S.map(s => s[1]))];
        for (const [o] of vis) { if (o === k || (_pose[o] || {}).luz || _toques.some(([a, b]) => (a === k && b === o) || (a === o && b === k))) continue;
          const M = mapa(o), cs = [[-100, 0], [700, 0], [-100, 1000], [700, 1000]].map(([cu, cv]) => M.fwd(cu, cv));
          if (bx[1] < Math.min(...cs.map(c => c[0])) - LIM || bx[0] > Math.max(...cs.map(c => c[0])) + LIM || by[1] < Math.min(...cs.map(c => c[1])) - LIM || by[0] > Math.max(...cs.map(c => c[1])) + LIM) continue;
          const ds = S.map(s => dist(o, M, s[0], s[1], LIM * 1.5)), frenteO = cam.position.distanceTo(cards[o].m.position) < cam.position.distanceTo(cards[k].m.position);
          if (frenteO && ds.every(x => x <= -LIM)) continue;
          const dmin = Math.min(...ds);
          if (dmin < LIM) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(dmin / W * 100).toFixed(1)}% (${dmin.toFixed(0)} px) do contorno de ${o} (< 3%: encostando nele)`); break; } } } } }
  // (V10 · de 106, regras 6/156) MARGEM DA BORDA: o contorno DESENHADO (alfa do canvas, linhas a cada 20 px) de quem está no _foco ou no _grupo a ≥ 5% da largura
  //   das bordas de LADO, em todo quadro (uma fatia de 4% junto da borda lê como cortado). Fora do quadro inteiro (não desenhado na tela) não conta (isso é a regra 113)
  { const nom = new Set([..._foco, ...(_grupo ? _grupo.ks : [])]);
    for (const k of nom) { const c = cards[k]; if (!c || !c.m.visible) continue; const q = c.q; let x0 = 1e9, x1 = -1e9;
      for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
        for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
        for (const ci of [a, b]) { const P = doCartao(k, ci / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const x = (r[0] + 1) / 2, y = (1 - r[1]) / 2; if (y < 0 || y > 1) continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
      if (x1 < 0 || x0 > 1 || x0 > x1) continue;
      const mi = MOLD_IN(), e0 = x0 - mi, e1 = 1 - mi - x1;   // [115 · revisão 1] com a MOLDURA à vista a margem conta da borda INTERNA dela
      if (e0 < 0.05 || e1 < 0.05) res.caixas.push(`${k} a ${(Math.min(e0, e1) * 100).toFixed(1)}% (${(Math.min(e0, e1) * W).toFixed(0)} px) da borda ${e0 < 0.05 ? 'esquerda' : 'direita'}${mi ? ' INTERNA da moldura' : ''} (< 5%: nomeado ou do grupo)`); } }
  // (M2 · pedido + regras 12/107/112) as MIGALHAS caem SÓ DA MESA: cada migalha à vista nasceu na borda do tampo (userData.o na altura da mesa), só DESCE entre dois quadros
  //   seguidos e nunca passa a menos de 6% da largura do rosto de alguém (na tela) nem da boca do cachorrinho enquanto está no ar (nada sai da boca de ninguém)
  for (const m of MIGALHAS) { if (!visivel(m)) continue; const o = m.userData.o, id = MIGALHAS.indexOf(m), A = (_migAnt[Math.round(_t * 30) - 1] || {})[id];
    if (!o || !m.userData.mesa || o.y < MESA_QH - 0.02) { res.caixas.push('MIGALHA que não cai da MESA (nasce em outro lugar: pedido "nenhuma migalha sai da boca")'); break; }
    if (A && m.position.y > A.y + 1e-4) { res.caixas.push(`MIGALHA SOBE (${A.y.toFixed(3)} → ${m.position.y.toFixed(3)}): só cai`); break; }
    const q = proj(m.position.x, m.position.y, m.position.z); let perto = null;
    for (const [k] of vis) { const F = rostoCartao(k), f = proj(F.x, F.y, F.z); if (f[2] < 1 && Math.hypot(q[0] - f[0], (q[1] - f[1]) * H_W) / 2 < 0.06) perto = k; }
    if (perto) { res.caixas.push(`MIGALHA no rosto/boca de ${perto} (regras 12/107)`); break; }
    if (_cao && m.position.y > 0.08) { const b = proj(_cao.boca.x, _cao.boca.y, _cao.boca.z); if (Math.hypot(q[0] - b[0], (q[1] - b[1]) * H_W) / 2 < 0.025) { res.caixas.push('MIGALHA no ar junto da boca do CACHORRINHO (lê como cuspir)'); break; } } }
  { const f = Math.round(_t * 30), cur = _migAnt[f] = {}; for (const m of MIGALHAS) if (visivel(m)) cur[MIGALHAS.indexOf(m)] = { y: m.position.y }; }
  // (V10b · de 105, regra 35) as CONTAS da cura nunca em FILA RETA: ≥ 5 à vista com desvio < 2% da largura da reta entre a primeira e a última
  { const q = _contas.filter(m => m.visible).map(m => proj(m.position.x, m.position.y, m.position.z)).map(p => [(p[0] + 1) / 2 * W, (1 - p[1]) / 2 * H]).sort((a, b) => a[1] - b[1]);
    if (q.length >= 5) { const [a, b] = [q[0], q[q.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dev = Math.max(...q.map(p => Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L));
      if (dev < 0.02 * W) res.caixas.push(`CONTAS DA CURA em FILA RETA (desvio ${dev.toFixed(0)} px < 2% da largura: lê como colar/terço)`); } }
  // (M3 · regra 59 + pedido) a METÁFORA dos cachorrinhos só DENTRO da moldura dourada: cachorrinho ou migalha da mesa à vista sem a MOLDURA = ERRO;
  //   o cachorrinho de PERFIL na palavra (regra 186: a direção do focinho a ≥ 50° da direção da câmera) e INTEIRO (o _obj confere a borda)
  if ((CAO.G.visible || MIGALHAS.some(m => visivel(m) && m.userData.mesa)) && !MOLDURA.visible) res.caixas.push('METÁFORA (cachorrinho/migalhas) fora da MOLDURA dourada (regra 59)');
  if (CAO.G.visible) { const f = V3(1, 0, 0).applyQuaternion(CAO.G.quaternion).setY(0).normalize(), c = cam.position.clone().sub(CAO.G.position).setY(0).normalize(), ang = Math.acos(clamp(Math.abs(f.dot(c)), 0, 1)) * 180 / Math.PI;
    if (ang < 50) res.caixas.push(`CACHORRINHO de frente (${ang.toFixed(0)}° < 50°: regra 186, perde a silhueta)`); }
  // (C1 · regra 36 + pedido) o CLAMOR ("gritando", "tem compaixão"): olhos de choque ou de súplica, NUNCA sorriso; braço erguido acima do ombro = festa
  if (_clamor && _t >= _clamor.desde && cards[_clamor.k].m.visible) { const po = _pose[_clamor.k] || {};
    if (FAMILIA(po.e) === 'alegre') res.caixas.push(`CLAMOR de ${_clamor.k} com SORRISO ('${po.e}': regra 36 lê como festa)`);
    for (const sd of [-1, 1]) if (po.arms && bracoPos(po.arms, sd).mao[1] < 455) { res.caixas.push(`CLAMOR de ${_clamor.k} com o braço ERGUIDO acima do ombro (regra 36)`); break; } }
  // (S1 · pedido "e ele… nada, silêncio total") no SILÊNCIO Jesus de boca fechada (nada de fala*) e sereno (nunca bravo nem triste)
  if (_silencio && _t >= _silencio.a && _t <= _silencio.b && cards[_silencio.k].m.visible) { const e = (_pose[_silencio.k] || {}).e || '';
    if (/^fala|talk/.test(e) || _falam.includes(_silencio.k)) res.caixas.push(`SILÊNCIO: ${_silencio.k} falando ('${e}')`);
    if (['raiva', 'triste'].includes(FAMILIA(e))) res.caixas.push(`SILÊNCIO: ${_silencio.k} com cara de ${FAMILIA(e)} ('${e}')`); }
  // (D2 · pedido + regras 58/75) "MANDA ELA EMBORA": o discípulo mostra o caminho de trás com a PALMA PARA CIMA (concha); palma vertical lê como "empurra"/"pare"; nada de mão em cima de ninguém
  if (_despacha && _t >= _despacha.desde && _t <= _despacha.ate && cards[_despacha.k].m.visible) { const po = _pose[_despacha.k] || {};
    if (po.palmas) res.caixas.push(`MANDA EMBORA: ${_despacha.k} com a palma VERTICAL (lê como empurrar/pare)`);
    if (po.concha !== 'e' && po.concha !== true) res.caixas.push(`MANDA EMBORA: ${_despacha.k} sem a palma para cima`); }
  // (J1 · tom) Jesus nunca bravo nem com desprezo ("frase pesada" dita com calma): família raiva/trama = ERRO
  if (cards.jesus.m.visible && ['raiva', 'trama'].includes(FAMILIA((_pose.jesus || {}).e))) res.caixas.push(`JESUS com cara de ${FAMILIA(_pose.jesus.e)} ('${_pose.jesus.e}')`);
  // (F1 · pedido) "GRANDE É A TUA FÉ": depois de 'desde', Jesus sorri (família alegre) com a palma ESQUERDA para cima, estendida para ela (à esquerda)
  if (_fe && _t >= _fe.desde && cards[_fe.k].m.visible) { const po = _pose[_fe.k] || {};
    if (FAMILIA(po.e) !== 'alegre' && po.e !== 'calmo' && po.e !== 'falaCalmo') res.caixas.push(`FÉ: ${_fe.k} sem sorriso ('${po.e}')`);   // [revisão v111] o sorriso FIRME e humilde (calmo/falaCalmo), nunca a gargalhada aberta
    if (po.concha !== 'e' && po.concha !== true) res.caixas.push(`FÉ: ${_fe.k} sem a palma para cima para ela`); }
  // (C3 · pedido "luz suave e sorriso") a FILHA curada: depois de _curada.desde o desenho dela no catre SORRI e o brilho ATRÁS do peito existe; antes da cura, nunca sorri
  if (_cama && CAMA2D.m.visible && _cena.startsWith('20')) { const e = _cama.p.e;
    if (_curada && _t >= _curada.desde && FAMILIA(e) !== 'alegre') res.caixas.push(`CURADA: a filha sem sorriso ('${e}')`);
    if (_t < 55.84 && FAMILIA(e) === 'alegre') res.caixas.push('a filha SORRI antes da cura');
    if (_curada && _t >= _curada.desde && !_brilhoCama) res.caixas.push('CURADA: sem o brilho suave atrás do peito'); }
  // (C4 · pedido "sem nada assustador") a filha acamada: nada de olhos em X ('tired'), choque, medo ou choro no catre
  if (_cama && CAMA2D.m.visible && ['tired', 'choque', 'medo', 'panico', 'chora', 'grita', 'falaChoque', 'falaMedo'].includes(_cama.p.e)) res.caixas.push(`FILHA com expressão ASSUSTADORA no catre ('${_cama.p.e}')`);
  // (A1 · revisão v111 · regra 109) o ARCO ESCURO do portão da muralha (o vão de 2,0 × 2,3 m com o semicírculo em cima) nunca atrás da CABEÇA de ninguém:
  //   lê como capuz/cabelo. Amostra o vão em pontos de 10 cm e mede a distância, na tela, até o disco da cabeça desenhada (rosto ↔ topo) + 1% da largura
  //   (só conta o ponto do vão que a câmera VÊ: um raio da câmera até ele não bate antes em parede, casa ou muro — os cartões não contam)
  if (_fora) for (const [gx, gz] of ARCOS_H) { const pts = [];
    for (let x = -1.0; x <= 1.0001; x += 0.1) for (let y = 0.1; y <= 3.3; y += 0.1) { if (y > 2.3 && x * x + (y - 2.3) ** 2 > 1.0) continue; const q = proj(gx + x, y, gz); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) pts.push([(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, V3(gx + x, y, gz - 0.02)]); }
    if (!pts.length) continue;
    for (const [k] of vis) { if (!cards[k].m.visible) continue; const F = rostoCartao(k), T = topoCartao(k), f = proj(F.x, F.y, F.z), tq = proj(T.x, T.y, T.z); if (f[2] > 1) continue;
      const fx = (f[0] + 1) / 2 * W, fy = (1 - f[1]) / 2 * H, r = Math.hypot(fx - (tq[0] + 1) / 2 * W, fy - (1 - tq[1]) / 2 * H);
      let dm = 1e9; for (const [x, y, Pw] of pts) { const d = Math.hypot(x - fx, y - fy); if (d >= dm || d > r + 0.03 * W) continue; if (arcoVisto(Pw)) dm = d; }
      if (dm < r + 0.01 * W) { res.caixas.push(`ARCO escuro do portão atrás da cabeça de ${k} (regra 109: lê como capuz; a ${((dm - r) / W * 100).toFixed(1)}% do contorno)`); break; } } }
}
// ═════════ [115] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/115-bom-pastor/partes/testes.sh) ═════════
// [revisão 1] com a MOLDURA dourada à vista as margens contam da borda INTERNA dela (a barra ocupa 2,57% de cada lado: ±0,4825 + 0,0175, ×1,02)
function MOLD_IN() { return MOLDURA.visible ? 0.0445 : 0; }   // [v117 r5] MEDIDO no render: a linha interna em x 47 e 1032 (4,35%/4,44%), y 85 e 1835 (4,43%); o 0,0257 herdado subestimava
function vaoCabecas(a, b) { const A = cabecaTela(a), Bc = cabecaTela(b); if (!A || !Bc) return null; const dx = Bc.px[0] - A.px[0], dy = Bc.px[1] - A.px[1], d = Math.hypot(dx, dy);
  const rr = E => { const c = dx / Math.max(d, 1e-6), s = dy / Math.max(d, 1e-6); return 1 / Math.sqrt((c * c) / (E.ax * E.ax) + (s * s) / (E.ay * E.ay)); }; return d - rr(A) - rr(Bc); }
const SPx = Pw => { const q = proj(Pw.x, Pw.y, Pw.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
const pxU = k => { const a = SPx(poseCartao(k, 300, 400)), b = SPx(poseCartao(k, 300, 500)); return Math.hypot(a[0] - b[0], a[1] - b[1]) / 100; };   // px da tela por unidade do cartão
const fPx = () => (H / 2) / Math.tan(cam.fov * Math.PI / 360);
// a OVELHA DESENHADA na tela: um círculo por peça visível (os tufos de lã, a cabeça, as pernas, as PATAS da frente do peito), com a distância à câmera
function ovFormas() { const out = [], f = fPx(); if (!OVELHA_P.G.visible) return out;
  const esf = (m, tipo) => { if (!m.isMesh || !visivel(m)) return; const g = m.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const C = g.boundingSphere.center.clone().applyMatrix4(m.matrixWorld);
    const sc = new THREE.Vector3().setFromMatrixScale(m.matrixWorld), rw = g.boundingSphere.radius * Math.min(sc.x, sc.y, sc.z), q = SPx(C), d = cam.position.distanceTo(C); if (q[2] < 1) out.push({ x: q[0], y: q[1], r: rw * f / d, rw, d, P: C, tipo }); };
  OVELHA_P.corpo.children.forEach(m => esf(m, 'lã')); esf(OVELHA_P.H.children[0], 'cabeça'); esf(OVELHA_P.rabo, 'lã');
  for (const p of OVELHA_P.pernas) if (p.visible) for (let i = 0; i <= 4; i++) { const C = p.localToWorld(V3(0, -0.34 * i / 4, 0)), q = SPx(C), d = cam.position.distanceTo(C), rw = 0.045 * OV_S; if (q[2] < 1) out.push({ x: q[0], y: q[1], r: rw * f / d, rw, d, P: C, tipo: 'perna' }); }
  if (PATAS.visible) for (const P of PATA) { const A = P.g.getWorldPosition(V3(0, 0, 0)), B = P.h.getWorldPosition(V3(0, 0, 0)); for (let i = 0; i <= 8; i++) { const C = A.clone().lerp(B, i / 8), q = SPx(C), d = cam.position.distanceTo(C), rw = 0.034;
    if (q[2] < 1) out.push({ x: q[0], y: q[1], r: rw * f / d, rw, d, P: C, tipo: 'pata' }); } }
  return out; }
// o alfa do cartão k (desenho) em (u, v): > 40 = há desenho ali (corpo, cabeça, braço)
function alfaCartao(k, u, v) { const c = cards[k], q = c.q, x = Math.floor((u + 100) * q), y = Math.floor(v * q); if (x < 0 || y < 0 || x >= 800 * q || y >= 1000 * q) return 0; return c.g.getImageData(x, y, 1, 1).data[3]; }
// a distância (px) de um ponto da tela ao contorno da cabeça DESENHADA de k (a elipse da R6/C5), positiva fora
// [revisão 1] quanto o ponto Pw está À FRENTE do PLANO do cartão k (m; > 0 = do lado da câmera). A distância até a câmera não serve: o cartão tem a origem nos PÉS
function frentePlano(k, Pw) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)); if (n.dot(cam.position.clone().sub(m.position)) < 0) n.negate(); return n.dot(Pw.clone().sub(m.position)); }
function foraCabeca(k, x, y) { const E = cabecaTela(k); if (!E) return 1e9; const dx = x - E.px[0], dy = y - E.px[1], d = Math.hypot(dx, dy) || 1e-6, c = dx / d, s = dy / d; return d - 1 / Math.sqrt((c * c) / (E.ax * E.ax) + (s * s) / (E.ay * E.ay)); }
const _geralE = {}, _ladoOv = {};
function auditoria115(res, vis) {
  const vk = vis.map(([k]) => k), mi = MOLD_IN();
  // (R2 · de 111, regras 7/51/64/193) ALTURA VISÍVEL: a altura de quem está no _foco ou no _grupo medida só na parte que APARECE no quadro (o topo e o pé recortados
  //   pelas bordas de cima e de baixo); quem está no _grupo também precisa de ≥ 25%
  if (_alt > 0) for (const k of new Set([..._foco, ...(_grupo ? _grupo.ks : [])])) { if (!cards[k] || !cards[k].m.visible || (_pose[k] || {}).luz) continue;
    const yt = Math.max(0, SPx(topoCartao(k))[1]), yb = Math.min(H, SPx(cards[k].m.position)[1]), av = (yb - yt) / H, lim = Math.max(_foco.includes(k) ? _alt : 0, _grupo && _grupo.ks.includes(k) ? 0.25 : 0) - 0.004;
    if (av < lim) res.caixas.push(`ALTURA VISÍVEL de ${k} ${(av * 100).toFixed(1)}% < ${(lim * 100 + 0.4).toFixed(0)}% (só a parte dentro do quadro conta: regras 7/64)`); }
  // (G1 · regras 7/51/193 + pedido + revisão 1) NINGUÉM PEQUENO REAGE: todo cartão VISÍVEL que troca de expressão, olhar, CABEÇA (virar/queixo/erguer), inclinação ou braços
  //   dentro do plano precisa de ≥ 25% de altura visível (tolerância 0,1 ponto). Compara com a 1ª pose do plano (o AUDIT pode rodar o mesmo quadro mais de uma vez)
  for (const k of Object.keys(cards).filter(k => cards[k].m.visible)) { const po = _pose[k]; if (!po || po.luz) continue; const n2 = x => (+x || 0).toFixed(2);
    const id = _cena + '|' + k, sig = [po.e, n2(po.look), n2(po.cabeca), n2(po.queixo), n2(po.ergue), n2(po.lean), ...Object.values(po.arms || {}).map(n2)].join(','), A = _geralE[id];
    if (A === undefined) { _geralE[id] = sig; continue; } if (A === sig) continue;
    const yt = Math.max(0, SPx(topoCartao(k))[1]), yb = Math.min(H, SPx(cards[k].m.position)[1]), av = (yb - yt) / H;
    if (av < 0.249 && yb > 0 && yt < H) res.caixas.push(`PEQUENO REAGE: ${k} muda (expressão/olhar/cabeça/braços) com ${(av * 100).toFixed(1)}% de altura (< 25%: regras 7/51/193)`); }
  // (O1 · pedido) a OVELHA PROTAGONISTA legível: nos planos dela (_ovProt), inteira no quadro, a ≥ 5% das bordas (INTERNAS da moldura) e com ≥ 10% da altura da tela
  if (_ovProt && OVELHA_P.G.visible) { const b = new THREE.Box3().setFromObject(OVELHA_P.corpo).union(new THREE.Box3().setFromObject(OVELHA_P.H)); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const s = SPx(V3(x, y, z)); x0 = Math.min(x0, s[0]); x1 = Math.max(x1, s[0]); y0 = Math.min(y0, s[1]); y1 = Math.max(y1, s[1]); }
    if ((y1 - y0) / H < 0.10) res.caixas.push(`OVELHA protagonista pequena (${((y1 - y0) / H * 100).toFixed(1)}% < 10% da altura)`);
    if (x0 < (mi + 0.05) * W || x1 > (1 - mi - 0.05) * W || y0 < (mi + 0.03) * H || y1 > (1 - mi - 0.03) * H) res.caixas.push(`OVELHA protagonista cortada ou a menos de 5% da borda${mi ? ' interna da moldura' : ''}`); }
  // (K1 · revisão 1) o OBJETO-CHAVE (_obj) inteiro e a ≥ 5% das bordas de lado (INTERNAS da moldura quando ela está à vista)
  if (_obj && Array.isArray(_obj[1])) { const c = caixaTela(_obj[1]); if (c) { const e0 = (c.x0 + 1) / 2 - mi, e1 = 1 - mi - (c.x1 + 1) / 2;
    if (e0 < 0.05 || e1 < 0.05) res.caixas.push(`OBJETO-CHAVE ${_obj[0]} a ${(Math.min(e0, e1) * 100).toFixed(1)}% da borda${mi ? ' interna da moldura' : ''} (< 5%)`); } }
  // (P2 · regras 16/102 + revisão 1 · 1–3) PEGAR A OVELHA: desde o toque, as DUAS mãos DESENHADAS (as do cartão, não o alvo declarado) a ≤ 3% da largura da ovelha
  //   DESENHADA (os tufos, a cabeça, as pernas ou as patas, na tela); e nenhuma mão escondida atrás da lã que está NA FRENTE do cartão (sem a mão desenhada por cima)
  if (_pegaOv && cards[_pegaOv.k].m.visible) { const k = _pegaOv.k, po = _pose[k], fs = ovFormas(), u1 = pxU(k), cd = cam.position.distanceTo(cards[k].m.position);
    for (const sd of [-1, 1]) { if (sd < 0 ? !_pegaOv.esq : !_pegaOv.dir) continue;   /* [revisão 2] cada mão só enquanto SEGURA (a direita do toque até soltar a barriga; as duas desde que as patas chegam) */ const [u, v] = bracoPos(po.arms, sd).mao, h = SPx(poseCartao(k, u, v)), rh = 19 * u1, lado = sd < 0 ? 'esquerda' : 'direita'; let dm = 1e9, cobre = null;
      for (const c of fs) { const dd = Math.hypot(h[0] - c.x, h[1] - c.y) - c.r; dm = Math.min(dm, dd - rh); if (dd < 0 && frentePlano(k, c.P) > 0.02) cobre = c; }
      if (dm > 0.03 * W) { res.caixas.push(`PEGAR: a mão ${lado} de ${k} a ${(dm / W * 100).toFixed(1)}% da ovelha desenhada (> 3%: não segura)`); break; }
      if (cobre && !MAO3.some(m => m.g.visible && Math.hypot(SPx(m.g.position)[0] - h[0], SPx(m.g.position)[1] - h[1]) < 0.01 * W)) { res.caixas.push(`PEGAR: a mão ${lado} de ${k} ESCONDIDA atrás da ${cobre.tipo} (na frente do cartão)`); break; } } }
  // (O2 · pedido "carregar nos ombros" + regras 16/132/199 + revisão 1 · 4) NOS OMBROS: as duas mãos DESENHADAS a ≤ 3% das PATAS (segurando de fato) e desenhadas POR CIMA
  //   delas (o disco da mão à vista no lugar da mão do cartão); a CABEÇA da ovelha a ≥ 2% da largura do contorno DESENHADO da cabeça do pastor (a elipse da R6);
  //   o corpo dela ATRÁS do cartão (nos ombros, nunca na frente do peito)
  if (_carrega && cards[_carrega.k].m.visible) { const k = _carrega.k, po = _pose[k], u1 = pxU(k), fs = ovFormas().filter(c => c.tipo === 'pata');
    if (!fs.length) res.caixas.push(`OMBROS: as patas da ovelha não aparecem na frente do peito de ${k}`);
    else for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, h = SPx(poseCartao(k, u, v)), lado = sd < 0 ? 'esquerda' : 'direita', dm = Math.min(...fs.map(c => Math.hypot(h[0] - c.x, h[1] - c.y) - c.r)) - 19 * u1;
      if (dm > 0.03 * W) { res.caixas.push(`OMBROS: a mão ${lado} de ${k} longe das patas (${(dm / W * 100).toFixed(1)}% > 3%)`); break; }
      if (!MAO3.some(m => m.g.visible && Math.hypot(SPx(m.g.position)[0] - h[0], SPx(m.g.position)[1] - h[1]) < 0.01 * W)) { res.caixas.push(`OMBROS: a mão ${lado} de ${k} ESCONDIDA pelas patas (sem a mão desenhada por cima)`); break; } }
    const Hc = OVELHA_P.H.localToWorld(V3(0.08, 0, 0)), q = SPx(Hc), rH = 0.15 * 1.25 * OV_S * fPx() / cam.position.distanceTo(Hc), dh = foraCabeca(k, q[0], q[1]) - rH;
    if (dh < 0.02 * W) res.caixas.push(`OMBROS: a cabeça da ovelha a ${(dh / W * 100).toFixed(1)}% do contorno da cabeça de ${k} (< 2%: encostada)`);
    if (frentePlano(k, OVELHA_P.corpo.getWorldPosition(V3(0, 0, 0))) > 0) res.caixas.push(`OMBROS: o corpo da ovelha NA FRENTE do cartão de ${k} (lê como abraço, não nos ombros)`); }
  // (R5 · regra 199 + revisão 1 · 2) a OVELHA (lã, cabeça, pernas, patas) NA FRENTE do cartão de alguém nunca cobre o contorno DESENHADO da cabeça dele (rosto, barba)
  { const fs = ovFormas(); if (fs.length) for (const [k] of vis) { const cd = cam.position.distanceTo(cards[k].m.position);
    const c = fs.find(c => frentePlano(k, c.P) > 0.02 && foraCabeca(k, c.x, c.y) < c.r); if (c) { res.caixas.push(`OVELHA (${c.tipo}) na frente do ROSTO/BARBA de ${k} (regra 199)`); break; } } }
  // (R6 · revisão 1 · 1) a OVELHA nunca ATRAVESSA o cartão de quem a pega/carrega onde ele está desenhado: um tufo de lã cortado pelo plano do cartão (|dist| < raio) sobre
  //   o desenho (alfa do canvas), ou o corpo que troca de lado (frente ↔ trás) entre dois quadros seguidos com o centro sobre o desenho = ERRO
  { const ko = (_pegaOv || _carrega || {}).k; if (ko && cards[ko].m.visible && OVELHA_P.G.visible) { const m = cards[ko].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a));
    if (n.dot(cam.position.clone().sub(m.position)) < 0) n.negate();
    let err = null; for (const c of ovFormas().filter(c => c.tipo === 'lã')) { const sd = n.dot(c.P.clone().sub(m.position)); if (Math.abs(sd) >= c.rw) continue; const [u, v] = uvVis(ko, c.P); if (alfaCartao(ko, u, v) > 40) { err = c; break; } }
    if (err) res.caixas.push(`OVELHA ATRAVESSA o cartão de ${ko} (um tufo cortado pelo plano dele, sobre o desenho)`);
    const f = Math.round(_t * 30), Cw = OVELHA_P.corpo.getWorldPosition(V3(0, 0, 0)), lado = Math.sign(n.dot(Cw.clone().sub(m.position))), A = _ladoOv[f - 1];
    if (A && A.cena === _cena && A.lado !== lado) { const [u, v] = uvVis(ko, Cw); if (alfaCartao(ko, u, v) > 40) res.caixas.push(`OVELHA PASSA de ${lado > 0 ? 'trás para a frente' : 'frente para trás'} do cartão de ${ko} SOBRE o desenho (salta através dele)`); }
    _ladoOv[f] = { cena: _cena, lado }; } }
  // (C6 · revisão 1 · 10) o CAJADO não some: do 07 ao 13 o pastor à vista tem o cajado na mão (desenhado: _pose.cajado) ou o cajado LARGADO está no chão (CAJADO3)
  if (cards.pastor.m.visible && _t >= 16.36 && _t < 31.22 && !((_pose.pastor || {}).cajado || CAJADO3.visible)) res.caixas.push('CAJADO sumiu (nem na mão do pastor nem largado no chão)');
  // (J3 · revisão 1 · 11) JESUS de olhos ABERTOS: nada de pálpebras caídas (calmo/sereno/semi: lê como deboche ao lado do meio sorriso)
  if (cards.jesus.m.visible && ['calmo', 'falaCalmo', 'sereno', 'serenoSorri', 'semi', 'falaSereno', 'sleep', 'happy'].includes((_pose.jesus || {}).e)) res.caixas.push(`JESUS com as pálpebras caídas ('${_pose.jesus.e}': lê como deboche)`);
  // (B1 · pedido "nada de bronca") depois de _semBronca.desde o pastor sem cara de raiva/choque e sem palma vertical ("pare")
  if (_semBronca && _t >= _semBronca.desde && cards[_semBronca.k].m.visible) { const po = _pose[_semBronca.k] || {};
    if (['raiva', 'choque', 'trama'].includes(FAMILIA(po.e))) res.caixas.push(`BRONCA: ${_semBronca.k} com cara de ${FAMILIA(po.e)} ('${po.e}')`); if (po.palmas) res.caixas.push(`BRONCA: ${_semBronca.k} com a palma vertical`); }
  // (J2 · tom) Jesus nunca bravo nem com desprezo, nem o pastor (família raiva/trama = ERRO)
  for (const k of ['jesus', 'pastor']) if (cards[k].m.visible && ['raiva', 'trama'].includes(FAMILIA((_pose[k] || {}).e))) res.caixas.push(`${k.toUpperCase()} com cara de ${FAMILIA(_pose[k].e)} ('${_pose[k].e}')`);
  // (F2 · regra 36 às avessas + pedido + revisão 1) a FESTA dos vizinhos: sorriso (família alegre) e as mãos abertas à altura do peito — nenhuma mão acima do OMBRO (v < 455)
  if (_festa && _t >= _festa.desde) for (const k of _festa.ks) { if (!cards[k].m.visible) continue; const po = _pose[k] || {};
    if (FAMILIA(po.e) !== 'alegre') res.caixas.push(`FESTA: ${k} sem sorriso ('${po.e}')`);
    if (po.arms) for (const sd of [-1, 1]) { const v = bracoPos(po.arms, sd).mao[1]; if (v < 455) { res.caixas.push(`FESTA: mão de ${k} erguida acima do ombro (v ${v.toFixed(0)} < 455: lê como torcida, regra 36)`); break; } } }
  // (S2 · pedido "sem graça") depois de _semGraca.desde os fariseus NÃO sorriem e desviam o olhar de Jesus (olham para baixo/para o lado: queixo ou look para fora)
  if (_semGraca && _t >= _semGraca.desde) for (const k of _semGraca.ks) { if (!cards[k].m.visible) continue; const po = _pose[k] || {};
    if (FAMILIA(po.e) === 'alegre') res.caixas.push(`SEM GRAÇA: ${k} sorrindo ('${po.e}')`); if ((po.queixo || 0) < 0.15) res.caixas.push(`SEM GRAÇA: ${k} de cabeça erguida (sem baixar o rosto)`); }
  // (A2 · pedido "se arrepende") depois de _arrepende.b o publicano ERGUE o rosto (ergue > 0) e não está triste; antes de _arrepende.a, cabeça baixa (queixo)
  if (_arrepende && cards[_arrepende.k].m.visible) { const po = _pose[_arrepende.k] || {};
    if (_t >= _arrepende.b && (FAMILIA(po.e) === 'triste' || (po.ergue || 0) < 0.1)) res.caixas.push(`ARREPENDE: ${_arrepende.k} não ergue o rosto aliviado depois de ${_arrepende.b}`);
    if (_t < _arrepende.a && (po.queixo || 0) < 0.2) res.caixas.push(`ARREPENDE: ${_arrepende.k} de cabeça erguida antes do arrependimento`); }
  // (C5 · regra 195 + revisão 1 · 9) COCHICHO: o vão entre as cabeças DESENHADAS (a mesma elipse da R6) entre 2% e 5% da largura: encostadas não, longe também não (não lê)
  if (_cochicha && _t >= _cochicha.desde) { const [a, b] = _cochicha.ks; if (cards[a].m.visible && cards[b].m.visible) { const v = vaoCabecas(a, b);
    if (v !== null && v < 0.02 * W) res.caixas.push(`COCHICHO com as cabeças encostadas (vão ${(v / W * 100).toFixed(1)}% < 2%)`);
    if (v !== null && v > 0.05 * W) res.caixas.push(`COCHICHO com as cabeças LONGE (vão ${(v / W * 100).toFixed(1)}% > 5%: não lê como cochicho)`); } }
  // (P1 · regra 59) a PARÁBOLA (pastor, rebanho, ovelha perdida) só DENTRO da moldura dourada; fora da parábola, sem moldura
  const temParab = cards.pastor.m.visible || OVELHA_P.G.visible || REBANHO.some(a => a.G.visible);
  if (temParab && !MOLDURA.visible) res.caixas.push('PARÁBOLA (pastor/ovelhas) fora da MOLDURA dourada (regra 59)');
  if (!temParab && !_parabola && MOLDURA.visible && !_metafora) res.caixas.push('MOLDURA dourada fora da parábola');
  // (O3 · regras 35/185 + revisão 1 · 12) o REBANHO nunca em FILA ("lagarta"), reta OU CURVA, de 3 ou mais: na tela, A → B → C vizinhas com os dois passos IGUAIS (± 15%,
  //   ≤ 1,6× a distância típica entre vizinhas), a direção virando ≤ 30° em B e as três viradas para o mesmo lado (o focinho na tela a ≤ 30°) = ERRO
  { const q = REBANHO.filter(a => a.G.visible).map(a => { const s = SPx(a.G.position), f = SPx(a.G.localToWorld(V3(1, 0, 0))); return { x: s[0], y: s[1], z: s[2], ang: Math.atan2(f[1] - s[1], f[0] - s[0]) }; })
      .filter(s => s.z < 1 && s.x > 0 && s.x < W && s.y > 0 && s.y < H);
    if (q.length >= 3) { const nn = q.map((a, i) => Math.min(...q.filter((_, j) => j !== i).map(b => Math.hypot(a.x - b.x, a.y - b.y)))).sort((a, b) => a - b), tip = nn[Math.floor(nn.length / 2)];
      const dAng = (a, b) => Math.abs(((a - b + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
      let fila = null; for (let i = 0; i < q.length && !fila; i++) for (let j = 0; j < q.length && !fila; j++) { if (j === i) continue; const A = q[i], B = q[j], d1 = Math.hypot(B.x - A.x, B.y - A.y); if (d1 > 1.6 * tip || d1 < 0.02 * W) continue;
        for (let l = 0; l < q.length && !fila; l++) { if (l === i || l === j) continue; const C = q[l], d2 = Math.hypot(C.x - B.x, C.y - B.y); if (Math.abs(d2 - d1) > 0.15 * d1) continue;
          if (dAng(Math.atan2(B.y - A.y, B.x - A.x), Math.atan2(C.y - B.y, C.x - B.x)) > Math.PI / 6) continue; if (dAng(A.ang, B.ang) > Math.PI / 6 || dAng(B.ang, C.ang) > Math.PI / 6 || dAng(A.ang, C.ang) > Math.PI / 6) continue; fila = [A, B, C]; } }
      if (fila) res.caixas.push(`REBANHO em FILA (regra 35: lagarta; 3 ovelhas em passos iguais, viradas para o mesmo lado, perto de x ${fila[1].x.toFixed(0)}, y ${fila[1].y.toFixed(0)})`);
      // [revisão 3 · d] (O3c · regra 35) a mesma LINHA de 3 (passos iguais ± 15%, virando ≤ 30°, ≤ 1,6× a típica) com as ovelhas viradas para lados DIFERENTES também é fila
      if (!fila) { let lin = null; for (let i = 0; i < q.length && !lin; i++) for (let j = 0; j < q.length && !lin; j++) { if (j === i) continue; const A = q[i], B = q[j], d1 = Math.hypot(B.x - A.x, B.y - A.y); if (d1 > 1.6 * tip || d1 < 0.02 * W) continue;
          for (let l = 0; l < q.length && !lin; l++) { if (l === i || l === j) continue; const C = q[l], d2 = Math.hypot(C.x - B.x, C.y - B.y); if (Math.abs(d2 - d1) > 0.15 * d1) continue;
            if (dAng(Math.atan2(B.y - A.y, B.x - A.x), Math.atan2(C.y - B.y, C.x - B.x)) > Math.PI / 6) continue; lin = [A, B, C, d2 / d1]; } }
        if (lin) res.caixas.push(`REBANHO em LINHA de 3 (regra 35: passos iguais, viradas para lados diferentes, passo ×${lin[3].toFixed(2)}, perto de x ${lin[1].x.toFixed(0)}, y ${lin[1].y.toFixed(0)})`); } } }
  // (O4 · regras 65/68/181 + revisão 1 · 12) nenhuma ovelha do rebanho FATIADA pela borda do quadro, nem a menos de 5% da borda (INTERNA da moldura, quando à vista)
  for (const a of REBANHO) { if (!a.G.visible) continue; const b = new THREE.Box3().setFromObject(a.G); let dentro = 0, fora = 0, perto = 0;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) { dentro++; if (Math.abs(q[0]) > 1 - 2 * (mi + 0.05) || Math.abs(q[1]) > 1 - 2 * (mi + 0.05)) perto++; } else fora++; }
    if (dentro && fora) { res.caixas.push('OVELHA do rebanho FATIADA pela borda do quadro (regras 65/68/181)'); break; }
    if (perto) { res.caixas.push(`OVELHA do rebanho a menos de 5% da borda${mi ? ' interna da moldura' : ''}`); break; } }
  // [revisão 2 · 7] (O3b · regra 35) COLUNA/FILA de 4+ ovelhas ALINHADAS na tela, para qualquer lado que olhem: 4 centros a ≤ 0,2× a distância típica entre vizinhas
  //   de uma reta, cada uma a ≤ 1,6× a típica da seguinte (a coluna de 4–5 da esquerda do 07 da revisão 2) = ERRO
  { const q = REBANHO.filter(a => a.G.visible).map(a => SPx(a.G.position)).filter(s => s[2] < 1 && s[0] > 0 && s[0] < W && s[1] > 0 && s[1] < H);
    if (q.length >= 4) { const nn = q.map((a, i) => Math.min(...q.filter((_, j) => j !== i).map(b => Math.hypot(a[0] - b[0], a[1] - b[1])))).sort((a, b) => a - b), tip = nn[Math.floor(nn.length / 2)];
      let col = null; for (let i = 0; i < q.length && !col; i++) for (let j = 0; j < q.length && !col; j++) { if (i === j) continue; const A = q[i], D = q[j], L = Math.hypot(D[0] - A[0], D[1] - A[1]); if (L < tip || L > 5 * 1.6 * tip) continue;
        const ux = (D[0] - A[0]) / L, uy = (D[1] - A[1]) / L, em = q.map(B => [(B[0] - A[0]) * ux + (B[1] - A[1]) * uy, Math.abs((B[0] - A[0]) * uy - (B[1] - A[1]) * ux)]).filter(([t, d]) => t >= -1 && t <= L + 1 && d <= 0.2 * tip).map(([t]) => t).sort((a, b) => a - b);
        if (em.length >= 4 && em.every((t, k) => k === 0 || t - em[k - 1] <= 1.6 * tip)) col = [A, D, em.length]; }
      if (col) res.caixas.push(`REBANHO em COLUNA (regra 35: ${col[2]} ovelhas alinhadas na tela, de x ${col[0][0].toFixed(0)}, y ${col[0][1].toFixed(0)} a x ${col[1][0].toFixed(0)}, y ${col[1][1].toFixed(0)})`); } }
  // [revisão 2 · a] (P3 · regras 16/102/188) a PEGADA medida no DESENHO: a mão DESENHADA de quem pega (os braços do cartão NESTE quadro, nunca o alvo que o código declarou)
  //   a ≤ 2,5% da largura do ponto da pegada, que é um ponto do DESENHO do objeto (_pega.grip: a lã da barriga da ovelha), enquanto toca ou segura
  if (_pega && (_pega.naMao || _pega.tocando) && _pega.dono && _pose[_pega.dono] && _pose[_pega.dono].arms && cards[_pega.dono].m.visible) { const k = _pega.dono, [u, v] = bracoPos(_pose[k].arms, _pega.lado).mao, h = SPx(poseCartao(k, u, v)), g = SPx(_pega.grip), d = Math.hypot(h[0] - g[0], h[1] - g[1]) / W;
    if (d > 0.025) res.caixas.push(`PEGAR: a mão DESENHADA de ${k} a ${(d * 100).toFixed(1)}% da pegada no desenho de ${_pega.nome} (> 2,5%)`); }
  // [revisão 3 · b] (P3b · regras 16/102) a OVELHA que se MOVE (o corpo anda > 0,5 mm de um quadro para o outro, no mesmo plano) tem APOIO: uma mão DESENHADA a ≤ 2,5%
  //   da ovelha DESENHADA (lã, cabeça, pernas, patas), ou o OMBRO (o corpo a ≤ 3 cm do lugar onde ela descansa nos ombros de quem a carrega), ou o CHÃO/a laje (um casco
  //   à vista a ≤ 3 cm do chão ou do topo da laje). Nada disso = ela FLUTUA
  if (OVELHA_P.G.visible) { const f = Math.round(_t * 30), G = OVELHA_P.G.position.clone(), A = _ovMov[f - 1]; _ovMov[f] = { cena: _cena, G };
    if (A && A.cena === _cena && A.G.distanceTo(G) > 0.0005) { let apoio = null; const fs = ovFormas();
      for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || apoio) continue; const u1 = pxU(k);
        for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, h = SPx(poseCartao(k, u, v)), dm = Math.min(...fs.map(c => Math.hypot(h[0] - c.x, h[1] - c.y) - c.r)) - 19 * u1; if (dm <= 0.025 * W) { apoio = 'mão'; break; } } }
      const ko = (_carrega || _pegaOv || {}).k; if (!apoio && ko && cards[ko].m.visible) { const C = atras(poseCartao(ko, 300 + OMB_DU, OMB_V), OMB_Z); if (G.distanceTo(V3(C.x, C.y - 0.56 * OV_S, C.z)) <= 0.03) apoio = 'ombro'; }
      if (!apoio) for (const p of OVELHA_P.pernas) { if (!p.visible) continue; const y = p.localToWorld(V3(0, -0.37, 0)).y; if (y <= 0.03 || Math.abs(y - LED_H) <= 0.03) { apoio = 'chão'; break; } }
      if (!apoio) res.caixas.push(`OVELHA SEM APOIO: se move sem mão, ombro ou chão (flutua; regras 16/102)`); } }
  // [revisão 2 · b] (V1 · regras 82/96) MÃO ABAIXO DO CINTO na frente do corpo (a VIRILHA): o punho desenhado abaixo do cinto (v > 615) e a menos de 105 px do meio (u 195–405)
  //   por mais de 3 quadros seguidos (0,1 s, regra 82) = ERRO; a ÚNICA exceção é a concha do motor do 05 (Jesus, as duas passagens do pão), até 4 quadros; as DUAS mãos ali juntas (< 110 px) em 2 quadros seguidos = ERRO
  { const f = Math.round(_t * 30); for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.aj > 0.3 || po.sd > 0.3) continue;
      const M = [-1, 1].map(sd => bracoPos(po.arms, sd).mao), z = M.map(([u, v]) => v > 615 && Math.abs(u - 300) < 105 && !(_barriga[k] && v < 690 && ((u - 300) / 128) ** 2 + ((v - 660) / 108) ** 2 < 1)), A = _virAnt[k + '|' + (f - 1)], id = k + '|' + f;
      const n = z.map((d, i) => d ? ((A && A.cena === _cena ? A.n[i] : 0) + 1) : 0), j = z[0] && z[1] && Math.abs(M[1][0] - M[0][0]) < 110 ? ((A && A.cena === _cena ? A.j : 0) + 1) : 0;
      _virAnt[id] = { cena: _cena, n, j };
      const conc05 = k === 'jesus' && _cena.startsWith('05') && ((_t >= 11.04 && _t <= 11.43) || (_t >= 12.01 && _t <= 12.40));   /* [revisão 3 · a] a concha do motor no 05 (pão: 11,04–11,43 e 12,01–12,40) leva 4 quadros; só ali */
      n.forEach((c, i) => { if (c > (conc05 ? 4 : 3)) res.caixas.push(`MÃO ${i ? 'direita' : 'esquerda'} de ${k} ABAIXO DO CINTO na frente do corpo (virilha: v ${M[i][1].toFixed(0)}, u ${M[i][0].toFixed(0)}) por ${c} quadros (regras 82/96)`); });
      if (j > 1) res.caixas.push(`MÃOS de ${k} JUNTAS abaixo do cinto (virilha) por ${j} quadros (regras 82/96)`); } }
  // [revisão 2 · c] (V2 · regra 71) PUPILAS NO ALTO do olho (cima > 0,3): com o olho aberto lê como REVIRAR os olhos; o olhar para o alto é a cabeça erguida (ergue)
  for (const [k] of vis) { const po = _pose[k]; if (po && (po.cima || 0) > 0.3) res.caixas.push(`PUPILAS NO ALTO do olho de ${k} (cima ${po.cima.toFixed(2)} > 0,3: revirar os olhos, regra 71)`); }
  // [revisão 2 · c] (V3 · regra 68) CENÁRIO FATIADO: porta, folha ou batente (verga, montantes) cruzando a borda do quadro (a INTERNA da moldura, quando à vista):
  //   ou inteiro dentro ou inteiro fora (a porta e o batente do 15b e do 17 da revisão 2)
  { const e = 1 - 2 * MOLD_IN(); for (const [x, z, w, h, d] of [PORTA_P, PORTA_V, ...BATENTES]) { let a = 9, b = -9, y0 = 9, y1 = -9, atras = false;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const y of [0, h]) { const q = proj(x + sx * w / 2, y, z + sz * (d || 0.05) / 2); if (q[2] >= 1) atras = true; a = Math.min(a, q[0]); b = Math.max(b, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
      if (atras || b < -1 || a > 1 || y1 < -1 || y0 > 1) continue;
      if ((a < -e && b > -e) || (a < e && b > e) || (y0 < -e && y1 > -e) || (y0 < e && y1 > e)) { res.caixas.push(`CENÁRIO FATIADO pela borda${MOLD_IN() ? ' interna da moldura' : ''}: porta/batente em x ${(x - PX).toFixed(2)} (de ${a.toFixed(3)} a ${b.toFixed(3)}; borda ±${e.toFixed(3)}, regra 68)`); break; } } }
  // [revisão 2 · c] (V4 · regras 2/43/160) OBJETO TROCA DE FORMA OU COR NUM QUADRO: as PERNAS da ovelha perdida (as dela ou as PATAS): o número à vista, a cor e a grossura
  //   na tela (raio × fPx / distância) comparados com o quadro anterior do MESMO plano; outra cor, outro número ou grossura × 1,4 (ou ÷ 1,4) de um quadro para o outro = ERRO
  { const f = Math.round(_t * 30), L = []; const mede = (m, r) => { const P = m.getWorldPosition(V3(0, 0, 0)), s = m.getWorldScale(V3(1, 1, 1)); return { cor: m.material.color.getHexString(), g: r * s.x * fPx() / cam.position.distanceTo(P) }; };
    if (OVELHA_P.G.visible) OVELHA_P.pernas.forEach(p => { if (p.visible) L.push(mede(p.children[0], p.children[0].geometry.parameters.radiusTop)); });
    if (PATAS.visible) PATA.forEach(P => { if (P.g.visible) L.push(mede(P.c, P.c.geometry.parameters.radiusTop)); });
    const A = _pernaAnt[f - 1]; _pernaAnt[f] = { cena: _cena, L };
    if (A && A.cena === _cena && (A.L.length || L.length)) { const cA = A.L.map(x => x.cor).sort().join(), cB = L.map(x => x.cor).sort().join(), gA = A.L.reduce((s, x) => s + x.g, 0) / (A.L.length || 1), gB = L.reduce((s, x) => s + x.g, 0) / (L.length || 1);
      if (A.L.length !== L.length) res.caixas.push(`OBJETO TROCA num quadro: as pernas da ovelha de ${A.L.length} para ${L.length} (regras 2/43/160)`);
      else if (cA !== cB) res.caixas.push(`OBJETO TROCA DE COR num quadro: as pernas da ovelha (${cA} → ${cB}, regras 2/43/160)`);
      else if (L.length && (gB / gA > 1.4 || gA / gB > 1.4)) res.caixas.push(`OBJETO TROCA DE FORMA num quadro: a grossura das pernas da ovelha × ${(gB / gA).toFixed(2)} (regras 2/43/160)`); } }
}
// ═════════ [116] regras próprias desta história (pedido + regras 2/14/20/43/63/107/134/179/185/195): o sinal no céu, o dragão que só ESPERA e some, o menino que SOBE
//   na luz (o parto nunca é mostrado), a saudação de mãos dadas, o Magnificat (pedestais, cesto, moedas) e o "levanta" de Maria ═════════
const _a116 = { topo: {}, drag: {}, bebe: {}, L: {}, ap: {} };
// a caixa de um objeto 3D na TELA (px)
function bbTela(O) { const b = new THREE.Box3().setFromObject(O); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = SPx(V3(x, y, z)); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  return { x0, x1, y0, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }; }
// [r3] a caixa do CONTORNO DESENHADO de um cartão na tela (o alfa do canvas, linhas a cada 20 px: o mesmo varrimento da margem de borda V10)
function contornoTela(k) { const c = cards[k]; if (!c || !c.m.visible) return null; const q = c.q; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
    for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
    for (const ci of [a, b]) { const P = SPx(doCartao(k, ci / q - 100, v)); x0 = Math.min(x0, P[0]); x1 = Math.max(x1, P[0]); y0 = Math.min(y0, P[1]); y1 = Math.max(y1, P[1]); } }
  return x0 > x1 ? null : { x0, x1, y0, y1 }; }
// quanto o ponto (X, Y) da tela está DENTRO do contorno desenhado do cartão k (px; ≤ 0 = fora): a linha do alfa mais próxima na altura Y, entre a 1ª e a última coluna opaca
function dentroContorno(k, X, Y) { const c = cards[k]; if (!c || !c.m.visible) return -1; const q = c.q; let best = null, bd = 1e9;
  for (let v = 100; v <= 1000; v += 6) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
    for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
    const Pa = SPx(doCartao(k, a / q - 100, v)), Pb = SPx(doCartao(k, b / q - 100, v)), dy = Math.abs((Pa[1] + Pb[1]) / 2 - Y); if (dy < bd) { bd = dy; best = [Math.min(Pa[0], Pb[0]), Math.max(Pa[0], Pb[0])]; } }
  if (!best || bd > 0.01 * H) return -1; return Math.min(X - best[0], best[1] - X); }
const naTela = B => B.x1 > 0 && B.x0 < W && B.y1 > 0 && B.y0 < H;
function auditoria116(res, vis) {
  const f = Math.round(_t * 30), em = n => _cena.startsWith(n);
  // (S10 · revisão v117 · 1 · regras 107/154) a MÃO de alguém a < 3% da largura de um OBJETO de OUTRO dono (o cesto/os pães do humilde) = lê como "pega o que é do outro"
  for (const [nome, dono, objs] of _donos) for (const [k] of vis) { if (k === dono || !_pose[k]) continue;
    for (const O of objs) { if (!O.visible) continue; const B = bbTela(O); for (const sd of [-1, 1]) { const M = SPx(maoW(k, sd)), dx = Math.max(B.x0 - M[0], 0, M[0] - B.x1), dy = Math.max(B.y0 - M[1], 0, M[1] - B.y1), d = Math.hypot(dx, dy) / W;
      if (d < 0.03) res.caixas.push(`MÃO de ${k} a ${(d * 100).toFixed(1)}% do ${nome} de ${dono} (< 3% da largura: lê como pegar o que é do outro, regras 107/154)`); } } }
  // (S11 · revisão v117 · 2) no CÉU (planos da visão) ninguém tem SOMBRA DE CHÃO (o pé no ar com sombra pintada)
  if (_visao) for (const [k] of vis) if (_semSombra[k] === false) res.caixas.push(`SOMBRA DE CHÃO de ${k} no céu (plano da visão)`);
  // (S0 · regra 59) as imagens do MAGNIFICAT (15/16/17: pedestais, cesto, Abraão) são figura, não cena: só DENTRO da moldura dourada
  if (_parabola && !MOLDURA.visible) res.caixas.push(`MAGNIFICAT (${_cena}) fora da MOLDURA dourada (regra 59)`);
  // (S1 · regra 63) "LEVANTA": o topo da cabeça de Maria no 01 sobe ≥ 15% da altura da TELA entre 2,50 s (de joelhos) e 3,00 s (de pé)
  if (em('01') && cards.maria.m.visible) { _a116.topo[f] = SPx(topoCartao('maria'))[1];
    if (f === 90 && _a116.topo[75] !== undefined) { const d = (_a116.topo[75] - _a116.topo[90]) / H; if (d < 0.15) res.caixas.push(`LEVANTA de Maria: o topo da cabeça sobe ${(d * 100).toFixed(1)}% < 15% da altura (regra 63)`); } }
  // (S2 · regra 195 + pedido) a SAUDAÇÃO: depois do encontro, a mão esquerda de Isabel e a direita de Maria a ≤ 2,5% da largura uma da outra (as mãos SE TOCAM; as cabeças longe: R6)
  if (_saudacao && _t >= _saudacao.desde) { const A = SPx(maoW(_saudacao.a, _saudacao.sa)), B = SPx(maoW(_saudacao.b, _saudacao.sb)), d = Math.hypot(A[0] - B[0], A[1] - B[1]) / W;
    if (d > 0.025) res.caixas.push(`SAUDAÇÃO: as mãos de ${_saudacao.a} e ${_saudacao.b} a ${(d * 100).toFixed(1)}% > 2,5% da largura (não se tocam)`); }
  // (S3 · pedido: o dragão NÃO é violento nem assustador) só no plano 21; LONGE (≤ 35% da altura da tela); nunca encosta na mulher (vão ≥ 3% da largura entre a caixa
  //   dele e a do cartão dela); nunca AVANÇA para ela (a distância na tela não cai mais que 0,3% da largura por quadro); depois de coberto (60,72) não volta (regra 14)
  if (DRAGAO.m.visible) { const B = bbTela(DRAGAO.m);
    if (!em('21')) res.caixas.push(`DRAGÃO fora do plano 21 (${_cena})`);
    else if (naTela(B)) { const vh = (Math.min(H, B.y1) - Math.max(0, B.y0)) / H; if ((B.y1 - B.y0) / H > 0.35) res.caixas.push(`DRAGÃO PERTO demais: ${((B.y1 - B.y0) / H * 100).toFixed(0)}% > 35% da altura (tem de ler como figura distante)`);
      if (_dragao && cards[_dragao.k].m.visible) { const M = bbTela(cards[_dragao.k].m), gx = Math.max(B.x0 - M.x1, M.x0 - B.x1), gy = Math.max(B.y0 - M.y1, M.y0 - B.y1);
        if (Math.max(gx, gy) < 0.03 * W) res.caixas.push(`DRAGÃO ENCOSTA na ${_dragao.k} (vão ${(Math.max(gx, gy) / W * 100).toFixed(1)}% < 3% da largura)`);
        const dd = Math.hypot(B.cx - M.cx, B.cy - M.cy); _a116.drag[f] = dd; const d0 = _a116.drag[f - 1];
        if (d0 !== undefined && dd < d0 - 0.003 * W) res.caixas.push(`DRAGÃO AVANÇA para a ${_dragao.k} (${((d0 - dd) / W * 100).toFixed(2)}% da largura num quadro: ele só ESPERA)`); }
      if (_t >= 60.72) res.caixas.push('DRAGÃO VOLTA depois de coberto pelas nuvens (regra 14)'); } }
  // (S4 · regras 134/179 + pedido) o SINAL: em "doze" (53,90) até o fim do 20 as 12 ESTRELAS da coroa à vista, separadas (centros a ≥ 3% da largura), dentro do quadro
  //   (≥ 2% das bordas) e ACIMA da cabeça (≥ 1% da altura fora do contorno desenhado: E1)
  if (em('20') && _t >= 53.90) { const C = COROA.filter(A => A.m.visible).map(A => bbTela(A.m));
    if (C.length !== 12) res.caixas.push(`COROA com ${C.length} estrelas à vista em "doze" (precisa 12)`);
    let dm = 1e9; for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) dm = Math.min(dm, Math.hypot(C[i].cx - C[j].cx, C[i].cy - C[j].cy));
    if (C.length > 1 && dm < 0.03 * W) res.caixas.push(`COROA: estrelas GRUDADAS (${(dm / W * 100).toFixed(1)}% < 3% da largura)`);
    for (const B of C) { if (B.x0 < 0.02 * W || B.x1 > 0.98 * W || B.y0 < 0.02 * H || B.y1 > 0.98 * H) { res.caixas.push('COROA: estrela a menos de 2% da borda'); break; }
      const r = Math.max(B.x1 - B.x0, B.y1 - B.y0) / 2; if (foraCabeca(_foco[0], B.cx, B.cy) - r < 0.01 * H) { res.caixas.push('COROA: estrela ENCOSTA na cabeça (< 1% da altura)'); break; } } }
  // (S5 · Ap 12,1) a LUA DEBAIXO DOS PÉS: no 19 depois de "lua" (52,8) e no 21, à vista, o topo dela abaixo dos pés (tolerância 1% da altura) e centrada sob eles (≤ 6% da largura)
  //   [revisão v117 · 2] e ENCOSTADA: o topo no máximo 1% da altura ABAIXO da sola (a lua solta não sustenta ninguém); também no 22 (ela segura o menino de pé na lua)
  if ((em('19') && _t >= 52.8) || em('21') || em('22')) { if (!LUA_PE.m.visible) res.caixas.push('LUA sob os pés ausente');
    else { const B = bbTela(LUA_PE.m), Pe = SPx(poseCartao('mulher', 300, 985)); const lt = luaTopo(B); if (lt > Pe[1] + 0.01 * H) res.caixas.push(`LUA SOLTA dos pés (vão ${((lt - Pe[1]) / H * 100).toFixed(1)}% > 1% da altura)`); if (lt < Pe[1] - 0.01 * H || Math.abs(B.cx - Pe[0]) > 0.06 * W) res.caixas.push(`LUA fora de baixo dos pés (topo ${((lt - Pe[1]) / H * 100).toFixed(1)}%, desvio ${(Math.abs(B.cx - Pe[0]) / W * 100).toFixed(1)}%)`); } }
  // (S6 · pedido + regras 14/43) o MENINO ARREBATADO: no 22, antes de 61,95 no colo (desenhado no cartão); depois o adereço SOBE: nunca os dois ao mesmo tempo, nunca
  //   nenhum (enquanto à vista), nunca translúcido, a troca SEM SALTO (o 1º quadro do adereço no lugar do desenho, ≤ 1% da largura), sem pulo entre quadros (≤ 8% da altura),
  //   e NUNCA na frente do rosto da mãe (nenhum ponto da caixa dentro do contorno da cabeça)
  if (em('22')) { const po = _pose.mulher || {}, noCard = !!(_bebeSobe && _bebeSobe.noColo), A = BEBE_A.m, B = A.visible ? bbTela(A) : null;
    if (noCard && A.visible) res.caixas.push('BEBÊ DUPLICADO (no colo e subindo no mesmo quadro)');
    if (!noCard && !A.visible) res.caixas.push('BEBÊ SUMIU (nem no colo nem subindo)');
    if (A.visible && (A.material.opacity < 0.99 || A.material.transparent && A.material.alphaTest < 0.05)) res.caixas.push('BEBÊ translúcido (regra 14)');
    if (B && naTela(B)) { _a116.bebe[f] = [B.cx, B.cy]; const b0 = _a116.bebe[f - 1];
      if (_bebeSobe && Math.abs(_t - _bebeSobe.desde) < 1 / 30 + 1e-6 && _t >= _bebeSobe.desde) { const Q = SPx(frente(poseCartao('mulher', ...BEBE_UV), 0.015)), Z = SPx(A.position), d = Math.hypot(Q[0] - Z[0], Q[1] - Z[1]) / W;
        if (d > 0.01) res.caixas.push(`BEBÊ SALTA na troca colo → luz (${(d * 100).toFixed(1)}% > 1% da largura: regra 43)`); }
      if (b0 && Math.hypot(B.cx - b0[0], B.cy - b0[1]) > 0.08 * H) res.caixas.push('BEBÊ PULA entre quadros (> 8% da altura)');
      let dentro = false; for (let i = 0; i <= 6 && !dentro; i++) for (let j = 0; j <= 4; j++) if (foraCabeca('mulher', lerp(B.x0, B.x1, i / 6), lerp(B.y0, B.y1, j / 4)) < 0) { dentro = true; break; }
      if (dentro) res.caixas.push('BEBÊ NA FRENTE DO ROSTO da mãe');
      // [revisão v117 r2 · 5] e NADA na frente do rosto DELE: nenhuma estrela da coroa mais perto da câmera cobrindo o rosto do bebê (o círculo da cabeça do desenho)
      const Fw = ptAdereco(BEBE_A, 63, 61), F = SPx(Fw), rF = 54 * BEBE_A.pxm * A.scale.x * fPx() / cam.position.distanceTo(Fw), dB = cam.position.distanceTo(Fw);
      for (const S of COROA) { if (!S.m.visible || cam.position.distanceTo(S.m.position) >= dB) continue; const C = bbTela(S.m), dx = Math.max(C.x0 - F[0], 0, F[0] - C.x1), dy = Math.max(C.y0 - F[1], 0, F[1] - C.y1);
        if (Math.hypot(dx, dy) < rF) { res.caixas.push('ESTRELA DA COROA NA FRENTE DO ROSTO do bebê'); break; } } } }
  // (S7 · regras 29/63) os PEDESTAIS: o do poderoso no chão depois de "derruba" (41,25); o do humilde no alto depois de "levanta" (42,45), e o topo da cabeça dele sobe ≥ 15% da altura
  if (em('15') && _ped) { if (_t >= 41.25 && _ped.rico > 0.01) res.caixas.push(`PEDESTAL do poderoso ainda alto (${_ped.rico.toFixed(2)} m) depois de "derruba"`);
    if (_t >= 42.45) { if (_ped.pobre < 0.9 * PED_ALTO) res.caixas.push(`PEDESTAL do humilde baixo (${_ped.pobre.toFixed(2)} m) depois de "levanta"`);
      const T1 = topoCartao('pobre'), d = (SPx(V3(T1.x, T1.y - _ped.pobre, T1.z))[1] - SPx(T1)[1]) / H; if (d < 0.15) res.caixas.push(`LEVANTA do humilde: ${(d * 100).toFixed(1)}% < 15% da altura (regra 63)`); } }
  // (S8 · revisão v117 r4 · DECISÃO) o CESTO: VAZIO (e sem o cheio por cima) antes do fade; o fade dura ≤ 0,35 s e termina até o fim de "enche" + 0,1 s (43,44);
  //   depois dele CHEIO e opaco. NENHUM pão solto no 16 (os pães APARECEM dentro do cesto: nada cai)
  if (em('16') && _enche) { const st = CESTO_E.key, [F0, F1] = _enche.fade;
    if (_t < F0 && (st !== 'v' || (CESTO_H.m.visible && CESTO_H.m.material.opacity > 0.01))) res.caixas.push('CESTO cheio antes de "enche"');
    if (_t >= _enche.desde && (st !== '' || CESTO_E.m.material.opacity < 0.99)) res.caixas.push('CESTO vazio depois de "enche"');
    if (F1 - F0 > 0.35 || F1 > 43.44) res.caixas.push(`FADE do cesto ${F0.toFixed(2)}–${F1.toFixed(2)} (> 0,35 s ou depois de "enche")`);
    for (const G of PAES_C) if (G.visible) { res.caixas.push('PÃO SOLTO no 16 (a decisão r4: os pães só aparecem DENTRO do cesto, nada cai)'); break; }
    // as FAÍSCAS só na BOCA do cesto: o centro na tela dentro da largura da boca e até 0,6 × essa largura acima dela
    const B = bbTela(CESTO_E.m), Bo = SPx(_enche.boca), hw = (B.x1 - B.x0) / 2;
    for (const m of _faiscas) { if (!m.visible || m.material.opacity < 0.02) continue; const P = SPx(m.position), dx = Math.abs(P[0] - Bo[0]) - hw, dy = Bo[1] - P[1];
      if (dx > 0 || dy > 1.2 * hw || dy < -0.15 * hw) { res.caixas.push(`FAÍSCA FORA da boca do cesto (${(dx / W * 100).toFixed(1)}% além da borda, ${(dy / H * 100).toFixed(1)}% acima)`); break; } } }
  // [revisão v117 r2 · 1 / r3 · 2 / r4] nenhum PÃO nem FAÍSCA a menos de 3% da largura do ROSTO de NINGUÉM (o contorno da cabeça menos o raio, na tela)
  if (em('16')) for (const G of [...PAES_C, ..._faiscas]) { if (!G.visible) continue; const B = bbTela(G), r = G.userData.faisca ? 0 : Math.max(B.x1 - B.x0, B.y1 - B.y0) / 2;
    for (const [k] of vis) { if (!_pose[k]) continue; const d = foraCabeca(k, B.cx, B.cy) - r; if (d < 0.03 * W) { res.caixas.push(`${G.userData.faisca ? 'FAÍSCA' : 'PÃO'} a ${(d / W * 100).toFixed(1)}% do ROSTO de ${k} (< 3% da largura)`); break; } } }
  // (S16 · revisão v117 r4) a COLUNA do 16: desce ATÉ a boca do cesto (o pé a ≤ 2% da boca, na tela) e AO LADO do humilde: o miolo inteiro (eixo ± 0,1 m) FORA do contorno dele
  if (em('16') && _feixeP && _enche && cards.pobre.m.visible) { const X = SPx(_feixeP.P), Bo = SPx(_enche.boca), R = contornoTela('pobre'), mm = 0.1 * fPx() / cam.position.distanceTo(_feixeP.P);
    const dp = Math.hypot((X[0] - Bo[0]) / W, (X[1] - Bo[1]) / H); if (dp > 0.02) res.caixas.push(`COLUNA não chega à boca do cesto (o pé a ${(dp * 100).toFixed(1)}% dela)`);
    if (R) { const d = Math.max(R.x0 - (X[0] + mm), (X[0] - mm) - R.x1); if (d < 0) res.caixas.push(`COLUNA NA FRENTE do corpo do humilde (o miolo ${(-d / W * 100).toFixed(1)}% dentro do contorno)`); } }
  // (S17 · revisão v117 r4) o CESTO AO LADO do humilde, do lado de fora: a ≥ 5% da largura do CONTORNO dele (nunca aos pés, na frente do corpo)
  if (em('16') && CESTO_E.m.visible && cards.pobre.m.visible) { const B = bbTela(CESTO_E.m), R = contornoTela('pobre');
    if (R) { const d = Math.max(R.x0 - B.x1, B.x0 - R.x1) / W; if (d < 0.05) res.caixas.push(`CESTO a ${(d * 100).toFixed(1)}% do contorno do humilde (< 5%: na frente do corpo dele)`); } }
  // (S18 · revisão v117 r4 · regras 32/50) um PÃO ou OBJETO que APARECE (à vista neste quadro e não no anterior, no mesmo plano) com o CENTRO dentro do contorno
  //   DESENHADO de um cartão (a linha do alfa na altura do centro) = ERRO: lê como "sai de dentro do corpo"
  { const objs = [...PAES_C, CESTO_E.m, CESTO_H.m, PAO.m, ...MEIA.map(A => A.m), PAOZ.m, SACO14.m], cur = objs.map(o => !!o.visible && (o.material ? o.material.opacity > 0.01 : true));
    if (!_a116.ap[f]) _a116.ap[f] = { cena: _cena, cur }; const A = _a116.ap[f - 1];
    if (A && A.cena === _cena) objs.forEach((o, i) => { if (!cur[i] || A.cur[i]) return; const B = bbTela(o);
      for (const [k] of vis) { const dd = dentroContorno(k, B.cx, B.cy); if (dd > 0) { res.caixas.push(`OBJETO APARECE DENTRO do contorno de ${k} (o centro ${(dd / W * 100).toFixed(1)}% para dentro: regras 32/50)`); break; } } }); }
  // (S12 · revisão v117 r2 · 2 · regra 81) a pose em "W" (dar de ombros): os DOIS cotovelos > 40 px de cartão PARA DENTRO dos ombros e os dois antebraços abrindo
  //   > 60 px para FORA (as mãos de lado na cintura); as palmas abertas de VAZIAS/PERGUNTA (cotovelo colado, ~30 px) não são W
  for (const [k] of vis) { const A = (_pose[k] || {}).arms; if (!A) continue; const m = [-1, 1].map(sd => { const b = bracoPos(A, sd); return [-sd * (b.cot[0] - b.sh[0]), sd * (b.mao[0] - b.cot[0])]; });
    if (m.every(([i, o]) => i > 40 && o > 60)) res.caixas.push(`POSE EM W de ${k} (cotovelos ${m.map(x => x[0].toFixed(0)).join('/')} px para dentro, antebraços abertos: dar de ombros)`); }
  // (S13 · revisão v117 r3 · 2 · regra 80) a COLUNA DE LUZ nunca desce no VÃO entre duas pessoas do _foco (o eixo na tela entre a borda de uma cabeça e a da outra:
  //   não se sabe quem recebe); ela desce SOBRE alguém (o eixo dentro da largura da cabeça dele) ou fora dos dois
  if (_feixeP && _foco.length >= 2) { const X = SPx(_feixeP.P)[0], hs = _foco.filter(k => cards[k] && cards[k].m.visible).map(k => { const E = cabecaTela(k); return E ? [k, E.px[0] - E.ax, E.px[0] + E.ax] : null; }).filter(Boolean).sort((a, b) => a[1] - b[1]);
    for (let i = 0; i + 1 < hs.length; i++) if (X > hs[i][2] && X < hs[i + 1][1]) { res.caixas.push(`COLUNA DE LUZ no VÃO entre ${hs[i][0]} e ${hs[i + 1][0]} (${((X - hs[i][2]) / W * 100).toFixed(1)}% da cabeça de ${hs[i][0]}: regra 80)`); break; } }
  // (S14 · revisão v117 r3 · 2 · regras 80/61) o CESTO do humilde a ≥ 8% da largura do CONTORNO do rico (aos pés do rico lê como dele)
  if (em('16') && CESTO_E.m.visible && cards.rico.m.visible) { const B = bbTela(CESTO_E.m), R = contornoTela('rico');
    if (R) { const d = Math.max(R.x0 - B.x1, B.x0 - R.x1, R.y0 - B.y1, B.y0 - R.y1) / W; if (d < 0.08) res.caixas.push(`CESTO a ${(d * 100).toFixed(1)}% do contorno do rico (< 8% da largura: lê como do rico)`); } }
  // (S15 · revisão v117 r3 · 1 · regras 107/173/176/151) o BRAÇO EM "L": o antebraço DEITADO (|Δv| < 0,4·Δu) para FORA, a mão > 60 px de cartão além do ombro, abaixo do peito
  //   (v > 555) e SEM a palma aberta para cima (concha) nem tocando alguém, por mais de 3 quadros seguidos = lê como apontar para baixo/braço de robô
  { for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue; for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), du = (b.mao[0] - b.cot[0]) * sd, dv = b.mao[1] - b.cot[1];
      const L = du > 0 && Math.abs(dv) < 0.4 * du && (b.mao[0] - b.sh[0]) * sd > 60 && b.mao[1] > 555 && !(po.concha === true || po.concha === (sd > 0 ? 'd' : 'e')) && !_toques.some(p => p.includes(k));
      const id = k + sd, o = _a116.L[id] || {}; if (o.f === f) { if (o.n > 3) res.caixas.push(`BRAÇO EM L de ${k} (${sd < 0 ? 'esquerdo' : 'direito'}) por ${o.n} quadros`); continue; }   /* a auditoria roda 2× no mesmo quadro: não recontar */
      const n = L ? ((o.f === f - 1 ? o.n : 0) + 1) : 0; _a116.L[id] = { f, n };
      if (n > 3) res.caixas.push(`BRAÇO EM L de ${k} (${sd < 0 ? 'esquerdo' : 'direito'}: antebraço deitado para fora, a mão ${((b.mao[0] - b.sh[0]) * sd).toFixed(0)} px além do ombro, sem palma aberta) por ${n} quadros`); } } }
  // (S9 · regra 119) as MÃOS VAZIAS: depois de 44,9 nenhuma moeda à vista no quadro, nenhuma desenhada na mão, e as palmas abertas (concha)
  if (em('16') && _vazias && _t >= _vazias.desde) { const po = _pose[_vazias.k] || {};
    if (MOEDAS3.some(m => visivel(m) && naTela(bbTela(m)))) res.caixas.push('MOEDAS ainda no quadro depois de "mãos vazias"');
    if (po.moedas) res.caixas.push('MOEDAS desenhadas na mão depois de "mãos vazias"');
    if (!po.concha) res.caixas.push('MÃOS VAZIAS sem as palmas abertas'); }
}
const _virAnt = {}, _pernaAnt = {}, _ovMov = {};
const H_W = H / W;
if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 32.231) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [116] um buraco como o reprovado no v102: "minha" (32,23) sem proteção

// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/116-assuncao-maria/partes/testes.sh): os gerais herdados de 115/110/107/106/105/103 ADAPTADOS aos planos
//   desta história (o close = Maria no 12; o par = Maria e Isabel no 07 (Maria no papel do antigo far1, à esquerda; Isabel no do far2, à direita); quem ajoelha = Maria no 01;
//   o objeto-chave = o dragão do 21 e o cesto do 16), alguns com o estado forçado (a regra continua viva mesmo sem fonte, moeda, clamor, festa ou cochicho nesta história),
//   e os NOVOS [116] (dragão, sinal no céu, menino que sobe, saudação, pedestais, cesto, moedas, "levanta"), cada um NO LIMITE da regra
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Jp = em('12') ? _pose.maria : null, D1p = em('07') ? _pose.maria : null, D4p = em('07') ? _pose.isabel : null, Cp = _pose.maria;
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const vaoPara = alvo => { for (let i = 0; i < 3; i++) { const v = vaoCabecas('maria', 'isabel'), ppm = fPx() / cam.position.distanceTo(cards.isabel.m.position), P = cards.isabel.m.position.clone().addScaledVector(camR(), (alvo * W - v) / ppm); mv('isabel', P.x, P.z); } };
  const contX = k => { const c = cards[k], q = c.q; let x0 = 1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { const P = doCartao(k, i / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] < 1) x0 = Math.min(x0, (r[0] + 1) / 2); break; } } return x0; };
  const bordaPara = (k, alvo) => { for (let i = 0; i < 3; i++) { const ppm = fPx() / cam.position.distanceTo(cards[k].m.position), P = cards[k].m.position.clone().addScaledVector(camR(), (alvo - contX(k)) * W / ppm); mv(k, P.x, P.z); } };
  const desloca = (O, dxPx, dyPx) => { const d = cam.position.distanceTo(O.position), ppm = fPx() / d, U = V3(0, 1, 0).applyQuaternion(cam.quaternion), R = V3(1, 0, 0).applyQuaternion(cam.quaternion); O.position.addScaledVector(R, dxPx / ppm).addScaledVector(U, -dyPx / ppm); O.updateMatrixWorld(); };
  // (gerais, herdados: o close de Maria é o 12)
  if (T === 'cortado' && em('12')) { cards.maria.m.position.x -= 1.4; cards.maria.m.updateMatrixWorld(); }
  if (T === 'citado' && em('04')) _foco = [];
  if (T === 'antebracoX' && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && Jp && t > 31.5) Object.assign(Jp.arms, ikRamo(1, 430, 560, Math.round(t * 30) % 2 ? 1 : -1));   // (o braço DOBRADO: com o braço quase reto do 12 o cotovelo não tem lado)
  if (T === 'piscaChave' && Jp && Math.abs(t - 31.65) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('12')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('14')) { hemi.intensity *= 1 + 4 * ease(t, 38.1, 38.4); key.intensity *= 1 + 4 * ease(t, 38.1, 38.4); }
  if (T === 'brilhoCorte' && em('08')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('05')) camAt([I0[0], 0.55, I0[1] + 1.6], [I0[0], 0.35, I0[1] - 1], 40, false);
  if (T === 'palmaVertical' && Jp) { Jp.palmas = 'e'; if (!_falam.includes('maria')) _falam.push('maria'); }   // (a regra vale para quem FALA: Maria fala no 12)
  if (T === 'fatia' && em('07') && cards.isabel.m.visible) { _foco = _foco.filter(k => k !== 'isabel'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.isabel.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('isabel', P.x, cards.isabel.m.position.z); }
  if (T === 'maosDadas' && em('07')) { const a = _maos.maria, b = _maos.isabel; if (a && b) { a[1] = V3(a[1].x, 0.85, a[1].z); b[0] = V3(a[1].x + 0.03, 0.85, a[1].z); } }   // (fora da SAUDAÇÃO do 11: lá as mãos dadas são a ação)
  if (T === 'maoCabeca' && D1p) { const P = cards.isabel.m.position; mv('maria', P.x - 0.7, P.z); Object.assign(D1p.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('07')) { _grupo = { nome: 'as duas', ks: ['maria', 'isabel'], n: 2 }; cards.isabel.m.visible = false; }
  if (T === 'ceuFaixa' && em('02a')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('12')) _alt = 0;
  if (T === 'figRosto' && em('07') && cards.isabel.m.visible) { _foco = _foco.filter(k => k !== 'isabel'); _grupo = null; const P = cards.maria.m.position; mv('isabel', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('13') && t < 34.6) closeAt(M1, t, -8, 2.88, 1.3, 34, -0.04);   // a câmera do FIM do 12 no começo do 13
  if (T === 'maoCai' && em('11') && t > 30.55) Object.assign(_pose.maria.arms, ikRamo(-1, 160, 380, -1));   // a mão esquerda ERGUIDA no fim do 11 (no 12 ela está solta)
  if (T === 'poseSalta' && em('12') && t < 30.9) Object.assign(_pose.maria.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));
  if (T === 'surge' && em('07') && t < 16.0 && cards.isabel.m.visible) cards.isabel.m.visible = false;
  if (T === 'citadoEscondido' && em('04')) { const F = rostoCartao('isabel'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && D1p && D4p) { const P = cards.maria.m.position; mv('isabel', P.x + 0.5, P.z - 0.4); Object.assign(D1p.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('maria', ...bracoPos(D1p.arms, 1).cot), m = uvVis('isabel', Cw); Object.assign(D4p.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && Jp && t > 33.0) { _maoPeito = { k: 'maria', desde: 32.9 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('07') && cards.isabel.m.visible) { const F = frente(rostoCartao('isabel'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('07') && cards.isabel.m.visible) cards.isabel.m.material.opacity = 0.5;
  if (T === 'tinge' && em('12') && cards.maria.m.visible) cards.maria.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 31.9, 32.6)));
  if (T === 'tingeCorte' && em('08') && cards.maria.m.visible) cards.maria.m.material.color.set('#7a6a70');   // Maria muda de cor no corte 07 → 08
  if (T === 'maoBarba' && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('07') && cards.isabel.m.visible) { const P = cards.maria.m.position; mv('isabel', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('07') && cards.isabel.m.visible) { const P = cards.maria.m.position; mv('isabel', P.x - 0.05, P.z - 0.6); }
  if (T === 'objCortado' && em('21') && DRAGAO.m.visible) { DRAGAO.m.position.addScaledVector(camR(), 2.2); DRAGAO.m.updateMatrixWorld(); }
  if (T === 'olhar' && em('04')) { _pose.isabel.look = 0; _pose.isabel.cabeca = 0; }
  if (T === 'sentado' && em('02b')) _pose.isabel.sd = 1;
  if (T === 'figuraLuz' && Jp) Jp.luz = true;
  if (T === 'letra' && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && Jp && t > 31.6) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado no close de Maria do 12 ou nas duas do 07: a regra continua viva)
  if (T === 'gotaAntes' && Jp && t > 31.4) { chuvaTraco(t, 'maria', 31.6, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'darSalta' && em('12') && t > 31.4 && t < 31.7) { MOEDA_LEAD.position.copy(frente(maoW('maria', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('maria', -1), 0.06), palavra: 31.7, desde: 31.3, dono: null, recebe: 'maria' }; }
  if (T === 'receberSemConcha' && Jp && t > 31.4 && t < 31.9) { MOEDA_LEAD.position.copy(frente(maoW('maria', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('maria', -1), 0.06), palavra: 31.7, desde: 31.3, dono: null, recebe: 'maria' }; Jp.concha = null; }
  if (T === 'luzAntes' && em('07')) contraluz('isabel', 1);
  if (T === 'bebeVinho' && D1p) { D1p.calice = 'd'; D1p.frente = 'd'; }
  if (T === 'rubor' && D1p) D1p.rubor = 1;
  if (T === 'caliceAlto' && D1p) { D1p.calice = 'd'; Object.assign(D1p.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('07')) _fonte = true;
  if (T === 'jatoLonge' && D1p) { _fonte = true; _beber = { k: 'maria', desde: 99 }; jatoAte(frente(maoW('maria', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && D1p) { _fonte = true; _beber = { k: 'maria', desde: 99 }; jatoAte(frente(maoW('maria', 1), 0.05), t, false); D1p.concha = null; }
  if (T === 'bebeLonge' && D1p) { _beber = { k: 'maria', desde: 0 }; POCA_MAO.visible = true; D1p.concha = 'd'; }
  if (T === 'bebeSeco' && D1p) { _beber = { k: 'maria', desde: 0 }; POCA_MAO.visible = false; D1p.concha = 'd'; }
  if (T === 'gotaRosto' && D1p) _gotasMao = [rostoCartao('maria')];
  if (T === 'vendMoeda' && D1p && D4p) { _semPreco = { dono: 'maria', vend: 'isabel', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = 'e'; D4p.moedas = 'e'; }
  if (T === 'moedaSome' && D1p && D4p) { _semPreco = { dono: 'maria', vend: 'isabel', desde: 0, ate: 99 }; D1p.moedas = null; D4p.palmas = 'e'; }
  if (T === 'semRecusa' && D1p && D4p) { _semPreco = { dono: 'maria', vend: 'isabel', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = null; }
  if (T === 'naoQueixo' && D4p) { Object.assign(D4p.arms, ikBaixo(-1, 266, 489)); D4p.palmas = 'e'; D4p.palmasK = 0.85; _nao = { k: 'isabel', sd: -1 }; }
  if (T === 'cestoCheio' && em('07')) _cestoVazio = { k: 'isabel' };
  if (T === 'cestoSorri' && D1p) { _cestoVazio = { k: 'maria' }; D1p.e = 'alegre'; }
  if (T === 'ouveVira' && D1p) { _ouve = { ks: ['maria'], desde: 0, alvo: 'isabel' }; D1p.look = -0.5; }
  if (T === 'ouveReto' && D1p) { _ouve = { ks: ['maria'], desde: 0, alvo: 'isabel' }; D1p.ergue = 0; D1p.cabeca = 0; }
  if (T === 'almaSem' && em('13')) _alma = { k: 'maria', desde: 0 };
  if (T === 'almaFrente' && em('13')) { _alma = { k: 'maria', desde: 0 }; brilha('maria', 1); GLOWS.forEach(m => { if (m.userData.dono === 'maria' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && Jp) { Jp.paoMordido = true; _come = { k: 'maria', palavra: t }; Object.assign(Jp.arms, ikRamo(1, 404, 560, 1)); Jp.paoMao = 'd'; }   // [116] o _come FORÇADO (aqui ninguém come): o pão no peito na palavra
  if (T === 'semMordida' && Jp) { _come = { k: 'maria', palavra: 31.4 }; Jp.paoMordido = false; Jp.paoMao = 'd'; }
  if (T === 'moedaDupla' && em('07')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('maria', 1), 0.06)); pessoa('merc', M1[0] + 0.5, M1[1] - 1.2, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && Jp && t > 31.4) { chuvaTraco(t, 'maria', 31.6, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(M1[0] - 0.4, 1.0 + 0.05 * i, M1[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && D1p) Object.assign(D1p.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('26')) { const x = M1[0] - 0.5 * clamp((t - 70.45) / 1.55); mv('maria', x, M1[1]); _partida = { maria: proj(x, 1.0, M1[1])[0] }; _foco = ['maria', 'isabel']; }
  if (T === 'gotaDisco' && Jp && t > 31.4) orbe(V3(M1[0] - 0.8, 2.0, M1[1]), 1);
  if (T === 'bocaAntiga' && D1p) { Object.assign(D1p.arms, ikRamo(1, 400, 440, -1)); D1p.frente = 'd'; D1p.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('07') && t > 16.4) { _come = { k: 'maria', palavra: 99 }; migalhas(t, 16.4, frente(poseCartao('maria', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && D1p) { paoOferta('maria', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'maria', O: PAO.m }; }
  if (T === 'gola' && Jp && t > 33.0) { _maoPeito = { k: 'maria', desde: 32.9 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, adaptados: quem ajoelha é Maria no 01; o sentado é Maria no 08)
  if (T === 'semSolas' && em('01')) _pose.maria.solas = false;
  if (T === 'ajoelhaBaixo' && em('08')) { _pose.maria.aj = 1; _pose.maria.solas = true; }
  if (T === 'ajoelhaSalta' && em('01') && t > 1.0 && t < 1.5) { _pose.maria.aj = Math.round(t * 30) % 2 ? 1 : 0; _pose.maria.solas = true; _ajoelha = { k: 'maria' }; }
  if (T === 'sentadoFrente' && em('08')) _pose.maria.sd = 1;
  if (T === 'bordaV10' && em('07') && cards.isabel.m.visible) { const q = V3(0.92 * -1, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.maria.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('maria', P.x + 0.26, cards.maria.m.position.z); }
  if (T === 'cabeloMao' && Jp) { Object.assign(Jp.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); Jp.concha = true; }   // as mãos junto do véu/cabelo comprido (regra 199)
  if (T === 'maoEncosta' && D1p && D4p) { const P = cards.isabel.m.position; mv('maria', P.x - 0.62, P.z); Object.assign(D1p.arms, ikRamo(1, 660, 560, 1)); }
  if (T === 'arestaPorta' && em('12')) { const Q = [PORTA_C.x + 0.62, CP[1]]; mv('maria', ...Q); closeAt(Q, t, -8, 3.3, 1.2); }   // a quina da PORTA (a da casa de 115, que continua no mundo) atrás da cabeça
  if (T === 'arestaTorre' && em('01')) { const Q = [HX - 0.2 + 1.3, -0.9]; mv('maria', ...Q); closeAt(Q, t, 0, 3.3, 1.0); }   // a quina da TORRE (só volta com ?teste=arestaTorre, TORRES_HON) bem atrás da cabeça de Maria
  if (T === 'clamorSorri' && em('13')) { _clamor = { k: 'maria', desde: 0 }; _pose.maria.e = 'alegre'; }
  if (T === 'clamorErgue' && em('13')) { _clamor = { k: 'maria', desde: 0 }; Object.assign(_pose.maria.arms, ikRamo(1, 420, 300, 1)); }
  if (T === 'silencioFala' && Jp) { _silencio = { k: 'maria', a: 0, b: 99 }; Jp.e = 'falaCalmo'; }
  if (T === 'empurra' && D1p) { _despacha = { k: 'maria', desde: 0, ate: 99 }; D1p.palmas = 'e'; }
  if (T === 'jesusBravo' && em('07')) pessoa('jesus', M1[0] + 0.5, M1[1] - 1.2, { e: 'angry', ...SOLTO_O }, '#ffffff');   // (a regra é do cartão de Jesus: ele é DESENHADO só no teste)
  if (T === 'jesusPalpebra' && em('07')) pessoa('jesus', M1[0] + 0.5, M1[1] - 1.2, { e: 'falaCalmo', ...SOLTO_O }, '#ffffff');
  if (T === 'pastorBravo' && em('07')) pessoa('pastor', M1[0] + 0.5, M1[1] - 1.2, { e: 'angry', ...SOLTO_O }, '#ffffff');
  if (T === 'feSemSorriso' && Jp) { _fe = { k: 'maria', desde: 0 }; Jp.e = 'serenoN'; Jp.concha = 'e'; }
  if (T === 'jumpCut78' && em('10') && t < 23.6) { const al = [(M1[0] + I0[0]) / 2 + 0.1, 1.05, (M1[1] + I0[1]) / 2]; camAt(pos(al, 1, 6.1, 0.3), al, 36); }   // a câmera do FIM do 09 no começo do 10 (Isabel nos dois): jump cut
  if (T === 'altVisivel' && em('07')) altPara('maria', 0.24);   // NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('25')) { _grupo = null; _foco = ['isabel']; altPara('maria', 0.24); }   // Maria FALA (muda a boca/expressão) com 24% (no limite)
  if (T === 'bronca' && em('13')) { _semBronca = { k: 'maria', desde: 0 }; _pose.maria.e = 'angry'; }
  if (T === 'festaSemSorriso' && em('25') && t > 68.6) { _festa = { ks: ['maria', 'isabel'], desde: 68.5 }; _pose.isabel.e = 'sad'; }
  if (T === 'festaMaoAlta' && em('25') && t > 68.6) { _festa = { ks: ['maria', 'isabel'], desde: 68.5 }; Object.assign(_pose.isabel.arms, ikBaixo(1, 470, 454)); }   // NO LIMITE: a mão em v 454 (o ombro é 455)
  if (T === 'semGracaSorri' && em('07')) { _semGraca = { ks: ['maria', 'isabel'], desde: 0 }; _pose.maria.e = 'alegre'; }
  if (T === 'semGracaErgue' && em('07')) { _semGraca = { ks: ['maria', 'isabel'], desde: 0 }; _pose.isabel.queixo = 0; }
  if (T === 'arrependeTriste' && em('13') && t > 35.3) { _arrepende = { k: 'maria', a: 35.0, b: 35.3 }; _pose.maria.e = 'sad'; }
  if (T === 'arrependeAntes' && em('13') && t < 35.0) { _arrepende = { k: 'maria', a: 35.0, b: 35.3 }; _pose.maria.queixo = 0; }
  if (T === 'cochichoEncosta' && em('07') && cards.isabel.m.visible) { _cochicha = { ks: ['maria', 'isabel'], desde: 0 }; vaoPara(0.019); }   // NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('07') && cards.isabel.m.visible) { _cochicha = { ks: ['maria', 'isabel'], desde: 0 }; vaoPara(0.053); }   // 5,3% (> 5%)
  if (T === 'semMoldura' && em('15')) MOLDURA.visible = false;
  if (T === 'molduraFora' && em('12')) MOLDURA.visible = true;
  if (T === 'bordaMoldura' && em('17') && cards.abraao.m.visible) bordaPara('abraao', MOLD_IN() + 0.049);   // [r5] 4,9% da borda INTERNA da moldura MEDIDA (0,0445): o limite é 5% (regra 140)
  if (T === 'objChaveMoldura' && em('16')) for (let i = 0; i < 6; i++) { const c = caixaTela([CESTO_E.m]); if (!c) break; const d = (1 - (MOLD_IN() + 0.049) - (c.x1 + 1) / 2) * W; if (Math.abs(d) < 0.3) break; const ppm = fPx() / cam.position.distanceTo(CESTO_E.m.position); CESTO_E.m.position.addScaledVector(camR(), d / ppm); CESTO_E.m.updateMatrixWorld(); }   // [r5] o cesto a 4,9% da borda INTERNA medida (o limite é 5%)
  if (T === 'portaFatiada' && em('13')) closeAt(M1, t, 14, 3.6, 1.05, 36, 0.05);   // a câmera antiga do 13 (reprovada aqui): o batente da porta cortado pela borda
  if (T === 'virilha' && Jp && t > 31.39 && t < 31.51) Object.assign(Jp.arms, ikRamo(1, 380, 694, 1));   /* [r3] grávida: abaixo da barriga (v > 690) */   // 4 quadros (o limite é 3)
  if (T === 'virilhaJuntas' && Jp && t > 31.39 && t < 31.44) Object.assign(Jp.arms, ikRamo(-1, 250, 692, -1), ikRamo(1, 350, 692, 1));
  if (T === 'virilha09' && em('09') && t > 21.59 && t < 21.71) Object.assign(_pose.maria.arms, ikRamo(1, 380, 694, 1));   // no par (outro plano): 4 quadros
  if (T === 'pupilaAlta' && Jp) Jp.cima = 0.31;
  if (T === 'luzCeuAntes' && em('22') && t < 61.3) { const B = atras(poseCartao('mulher', 330, -560), 2.0); glowT('p', B.x, B.y, B.z, 5.5, 0.4, 3.0); }   // a luz do Pai ANTES do instante do plano (LUZ_PLANOS)

  // ═════════ [116] os casos NOVOS, NO LIMITE ═════════
  // S1 · o "levanta" de Maria só 14,5% da tela (o limite é 15%): de joelhos ela fica mais alta (a diferença encolhe)
  if (T === 'levantaCurto' && em('01') && t > 2.9 && _a116.topo[75] !== undefined) for (let i = 0; i < 3; i++) { const d = _a116.topo[75] - SPx(topoCartao('maria'))[1], ppm = fPx() / cam.position.distanceTo(topoCartao('maria')); cards.maria.m.position.y -= (d - 0.145 * H) / ppm; cards.maria.m.updateMatrixWorld(); }
  // S2 · as mãos da saudação a 2,6% da largura (o limite é 2,5%)
  if (T === 'saudaLonge' && em('11') && t > 28.1) { for (let i = 0; i < 6; i++) { const A = SPx(maoW('isabel', -1)), B = SPx(maoW('maria', 1)), d = Math.hypot(A[0] - B[0], A[1] - B[1]), ppm = fPx() / cam.position.distanceTo(cards.maria.m.position), P = cards.maria.m.position.clone().addScaledVector(camR(), -(0.026 * W - d) / ppm); mv('maria', P.x, P.z); } }
  // S3 · o dragão: 35,5% da altura (o limite é 35%); a 2,9% da largura da mulher (o limite é 3%); avançando 0,35% por quadro (o limite é 0,3%); de volta depois de coberto; fora do 21
  if (T === 'dragaoPerto' && em('21') && DRAGAO.m.visible) { for (let i = 0; i < 3; i++) { const B = bbTela(DRAGAO.m); DRAGAO.m.scale.multiplyScalar(0.355 * H / (B.y1 - B.y0)); DRAGAO.m.updateMatrixWorld(); } }
  if (T === 'dragaoEncosta' && em('21') && DRAGAO.m.visible) for (let i = 0; i < 8; i++) { const B = bbTela(DRAGAO.m), M = bbTela(cards.mulher.m), gx = Math.max(B.x0 - M.x1, M.x0 - B.x1), gy = Math.max(B.y0 - M.y1, M.y0 - B.y1), e = Math.max(gx, gy) - 0.029 * W;
    if (Math.abs(e) < 0.5) break; if (gx >= gy) desloca(DRAGAO.m, B.cx > M.cx ? -e : e, 0); else desloca(DRAGAO.m, 0, B.cy > M.cy ? -e : e); }   // o vão a 2,9% (< 3%)
  if (T === 'dragaoAvanca' && em('21') && DRAGAO.m.visible && t > 57.0) { const g = globalThis, fq = Math.round(t * 30); if (g._tqF !== fq) { g._tqP = g._tqD; g._tqF = fq; } for (let i = 0; i < 4 && g._tqP !== undefined; i++) { const B = bbTela(DRAGAO.m), M = bbTela(cards.mulher.m), d = Math.hypot(B.cx - M.cx, B.cy - M.cy), e = d - (g._tqP - 0.0035 * W); desloca(DRAGAO.m, (M.cx - B.cx) / d * e, (M.cy - B.cy) / d * e); }
    const B = bbTela(DRAGAO.m), M = bbTela(cards.mulher.m); g._tqD = Math.hypot(B.cx - M.cx, B.cy - M.cy); }   // cada quadro 0,35% da largura mais perto (> 0,3%)
  if (T === 'dragaoVolta' && em('21') && t >= 60.72) { poeAdereco(DRAGAO, V3(VX + 0.85 + 0.42 * 4.86, VY - 0.25, -14), '#d8c8d8', 'd'); DRAGAO.m.scale.setScalar(0.28); DRAGAO.m.updateMatrixWorld(); }
  if (T === 'dragaoFora' && em('22')) { poeAdereco(DRAGAO, V3(VX + 2.5, VY - 0.5, -14), '#d8c8d8', 'd'); DRAGAO.m.scale.setScalar(0.28); DRAGAO.m.updateMatrixWorld(); }
  // S4 · a coroa: 11 estrelas em "doze"; duas a 2,9% da largura (o limite é 3%); uma a 0,9% da altura da cabeça (o limite é 1%)
  if (T === 'coroa11' && em('20') && t >= 53.9) COROA[5].m.visible = false;
  if (T === 'coroaGrudada' && em('20') && t >= 53.9) { const a = bbTela(COROA[5].m), b = bbTela(COROA[6].m), d = Math.hypot(a.cx - b.cx, a.cy - b.cy), k = 1 - 0.029 * W / d; desloca(COROA[6].m, (a.cx - b.cx) * k, (a.cy - b.cy) * k); }
  if (T === 'coroaCabeca' && em('20') && t >= 53.9) { const A = COROA[0].m; for (let i = 0; i < 6; i++) { const B = bbTela(A), r = Math.max(B.x1 - B.x0, B.y1 - B.y0) / 2, E = cabecaTela('mulher'), g = foraCabeca('mulher', B.cx, B.cy) - r - 0.009 * H, dx = E.px[0] - B.cx, dy = E.px[1] - B.cy, L = Math.hypot(dx, dy); desloca(A, dx / L * g, dy / L * g); } }
  // S5 · a lua 6,5% da largura de lado (o limite é 6%) / 1,5% da altura ACIMA dos pés (o limite é 1%)
  if (T === 'luaLado' && em('21')) { const B = bbTela(LUA_PE.m), Pe = SPx(poseCartao('mulher', 300, 985)); desloca(LUA_PE.m, Pe[0] + 0.065 * W - B.cx, 0); }
  if (T === 'luaAlta' && em('21')) for (let i = 0; i < 3; i++) { const B = bbTela(LUA_PE.m), Pe = SPx(poseCartao('mulher', 300, 985)); desloca(LUA_PE.m, 0, (Pe[1] - 0.015 * H) - luaTopo(B)); }
  if (T === 'luaSolta' && (em('19') || em('21') || em('22'))) for (let i = 0; i < 3; i++) { const B = bbTela(LUA_PE.m), Pe = SPx(poseCartao('mulher', 300, 985)); desloca(LUA_PE.m, 0, (Pe[1] + 0.0105 * H) - luaTopo(B)); }   // [revisão v117 · 2 / r2 · 7] a lua 1,05% ABAIXO da sola (o limite é 1%)
  if (T === 'sombraCeu' && em('19')) _semSombra.mulher = false;   // [revisão v117 · 2] a sombra de chão pintada no céu
  if (T === 'maoCesto' && em('16') && CESTO_E.m.visible) for (let i = 0; i < 6; i++) {   // [revisão v117 · 1 / r2] o cesto (no chão) levado até 2,9% da mão do rico (o limite é 3%)
    const B = bbTela(CESTO_E.m), M = [-1, 1].map(sd => SPx(maoW('rico', sd))).map(M => { const dx = Math.max(B.x0 - M[0], 0, M[0] - B.x1), dy = Math.max(B.y0 - M[1], 0, M[1] - B.y1); return { dx: M[0] < B.x0 ? dx : -dx, dy: M[1] < B.y0 ? dy : -dy, d: Math.hypot(dx, dy) }; }).sort((a, b) => a.d - b.d)[0];
    if (M.d < 1 || Math.abs(M.d - 0.029 * W) < 0.5) break; const f = (M.d - 0.029 * W) / M.d; desloca(CESTO_E.m, -M.dx * f, -M.dy * f); }
  // S6 · o menino: duplicado (desenhado no colo E subindo); translúcido; salta 1,1% da largura na troca (o limite é 1%); pula 8,5% da altura entre quadros; na frente do rosto
  if (T === 'bebeDuplo' && em('22') && t > 62.0 && t < 62.4) { const P = cards.mulher.m.position; pessoa('mulher', P.x, P.z, { e: 'alegre', ...SOLTO_O, ...COLO, bebe: 'colo', bebeAcordado: true }, '#ffffff', P.y); _bebeSobe.noColo = true; }
  if (T === 'bebeTransl' && em('22') && BEBE_A.m.visible) BEBE_A.m.material.opacity = 0.6;
  if (T === 'bebeSalta' && em('22') && BEBE_A.m.visible && _bebeSobe && Math.abs(t - _bebeSobe.desde) < 1 / 30 + 1e-6 && t >= _bebeSobe.desde) for (let i = 0; i < 4; i++) { const Q = SPx(frente(poseCartao('mulher', ...BEBE_UV), 0.015)), Z = SPx(BEBE_A.m.position), d = Math.hypot(Q[0] - Z[0], Q[1] - Z[1]), ux = d > 1 ? (Z[0] - Q[0]) / d : 1, uy = d > 1 ? (Z[1] - Q[1]) / d : 0, e = 0.011 * W - d; desloca(BEBE_A.m, ux * e, uy * e); }   // a troca com 1,1% de salto
  if (T === 'bebePula' && em('22') && BEBE_A.m.visible && Math.round(t * 30) === 1868) desloca(BEBE_A.m, 0, -0.085 * H);
  if (T === 'bebeRosto' && em('22') && BEBE_A.m.visible && t < 62.4) { const F = rostoCartao('mulher'); BEBE_A.m.position.copy(frente(F, 0.05)); BEBE_A.m.updateMatrixWorld(); }
  if (T === 'estrelaBebe' && em('22') && BEBE_A.m.visible && t > 62.4) { const S = COROA[11].m; S.visible = true; S.position.copy(frente(ptAdereco(BEBE_A, 63, 61), 0.04)); S.updateMatrixWorld(); }   // [revisão v117 r2 · 5] uma estrela da coroa NA FRENTE do rosto do bebê
  if (T === 'bebeSome' && em('22') && t > 62.0 && t < 62.3) BEBE_A.m.visible = false;
  // S7 · o pedestal do poderoso ainda a 2 cm depois de "derruba"; o do humilde a 0,89 do alto (o limite é 0,9)
  if (T === 'pedRico' && em('15') && t >= 41.25 && _ped) { _ped.rico = 0.02; }
  if (T === 'pedPobre' && em('15') && t >= 42.45 && _ped) { _ped.pobre = 0.89 * PED_ALTO; }
  // S8 · o cesto vazio depois de "enche"; o pão que cai a 4,5% da largura da boca (o limite é 4%)
  if (T === 'cestoVazio' && em('16') && t >= 43.45) poeAdereco(CESTO_E, CESTO_E.m.position.clone(), '#ffffff', 'v', 0);
  // [revisão v117 r2 · 1] o pão a 1,9% da largura do rosto do RICO (o limite é 2%, para todos os rostos); o pão 0,3% da largura além da meia-largura da coluna
  // [revisão v117 r4 · DECISÃO] o 16 sem queda: as FAÍSCAS na boca do cesto, a coluna até a boca e ao lado dele, o cesto ao lado, o fade, nenhum pão solto, nada aparece dentro do corpo
  if (T === 'faiscaRosto' && em('16')) { const G = _faiscas.find(G => G.visible && G.material.opacity > 0.05); if (G) for (let i = 0; i < 10; i++) { const B = bbTela(G), E = cabecaTela('pobre'), g = foraCabeca('pobre', B.cx, B.cy) - 0.029 * W, dx = E.px[0] - B.cx, dy = E.px[1] - B.cy, L = Math.hypot(dx, dy); if (Math.abs(g) < 0.5) break; desloca(G, dx / L * g, dy / L * g); } }   // a faísca a 2,9% do rosto (o limite é 3%)
  if (T === 'faiscaFora' && em('16') && _enche) { const G = _faiscas.find(G => G.visible && G.material.opacity > 0.05); if (G) for (let i = 0; i < 6; i++) { const B = bbTela(CESTO_E.m), Bo = SPx(_enche.boca), P = SPx(G.position), d = Bo[0] + (B.x1 - B.x0) / 2 + 0.003 * W - P[0]; if (Math.abs(d) < 0.3) break; desloca(G, d, 0); } }   // 0,3% além da borda da boca
  if (T === 'colunaFrente' && em('16') && _feixeP) { const R = contornoTela('pobre'); for (let i = 0; i < 6; i++) { const X = SPx(_feixeP.P)[0], ppm = fPx() / cam.position.distanceTo(_feixeP.P), mm = 0.1 * ppm, d = R.x0 - mm + 0.005 * W - X; if (Math.abs(d) < 0.3) break; _feixeP.P = _feixeP.P.clone().addScaledVector(camR(), d / ppm); } }   // o miolo 0,5% dentro do contorno dele
  if (T === 'colunaAlta' && em('16') && _feixeP) { const ppm = fPx() / cam.position.distanceTo(_feixeP.P); _feixeP.P = _feixeP.P.clone().addScaledVector(_feixeP.U0, 0.021 * H / ppm); }   // o pé 2,1% acima da boca (o limite é 2%)
  if (T === 'cestoPobre' && em('16') && CESTO_E.m.visible) for (let i = 0; i < 6; i++) { const B = bbTela(CESTO_E.m), R = contornoTela('pobre'), d = R.x0 - B.x1; if (Math.abs(d - 0.049 * W) < 0.5) break; desloca(CESTO_E.m, d - 0.049 * W, 0); }   // o cesto a 4,9% dele (o limite é 5%)
  if (T === 'cestoFade' && em('16') && _enche) _enche.fade = [_enche.fade[0], _enche.fade[0] + 0.36];   // o fade 0,36 s (o limite é 0,35)
  if (T === 'cestoAntes' && em('16') && _enche && t < _enche.fade[0]) { poeAdereco(CESTO_H, frente(CESTO_E.m.position, 0.01), '#ffffff', '', 0); CESTO_H.m.material.opacity = 0.02; }   // o cheio por cima com 2% antes do fade
  if (T === 'paoSolto' && em('16') && _enche && t > 43.6) { const G = PAES_C[0]; G.visible = true; G.position.copy(_enche.boca); G.scale.setScalar(1); G.updateMatrixWorld(); }   // um pão sobre a boca
  if (T === 'aparece1' && em('16') && t > 43.6) { const c = cards.pobre, q = c.q, v = 700, row = c.g.getImageData(0, Math.floor(v * q), 800 * q, 1).data; let a = -1; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { a = i; break; }
    const u0 = a / q - 100, P0 = SPx(doCartao('pobre', u0, v)), P1 = SPx(doCartao('pobre', u0 + 10, v)), du = 0.01 * W / ((P1[0] - P0[0]) / 10), G = PAES_C[0]; G.visible = true; G.scale.setScalar(1); G.position.copy(doCartao('pobre', u0 + du, v)); G.updateMatrixWorld(); }   // um pão aparece com o centro 1% para dentro do contorno dele (na altura da túnica)
  // [revisão v117 r3 · 2] a coluna 0,5% da largura DENTRO do vão (além da borda da cabeça do humilde); o cesto a 7,9% do contorno do rico (o limite é 8%); o cesto 4 cm acima do chão
  if (T === 'colunaVao' && em('16') && _feixeP) { const E = cabecaTela('pobre'); for (let i = 0; i < 6; i++) { const X = SPx(_feixeP.P)[0], ppm = fPx() / cam.position.distanceTo(_feixeP.P), d = E.px[0] + E.ax + 0.005 * W - X; if (Math.abs(d) < 0.3) break; _feixeP.P = _feixeP.P.clone().addScaledVector(camR(), d / ppm); } }
  if (T === 'cestoRico' && em('16') && CESTO_E.m.visible) for (let i = 0; i < 6; i++) { const B = bbTela(CESTO_E.m), R = contornoTela('rico'), d = R.x0 - B.x1; if (Math.abs(d - 0.079 * W) < 0.5) break; desloca(CESTO_E.m, d - 0.079 * W, 0); }
  if (T === 'cestoChao4' && em('16') && CESTO_E.m.visible) { CESTO_E.m.position.y += 0.04; CESTO_E.m.updateMatrixWorld(); }
  // [revisão v117 r3 · 1] o braço esquerdo de Maria em "L" no limite: o antebraço deitado para fora, a mão 61 px além do ombro (o limite é 60), à altura da barriga (v 560)
  if (T === 'virilhaBarriga' && em('13') && _pose.maria) Object.assign(_pose.maria.arms, ikRamo(1, 352, 692, 1));   // [r3 · 1] (alcançável: 239,7 px do ombro) a mão na barriga 2 px ABAIXO da linha de v 690 (a exceção da barriga acaba ali): virilha
  if (T === 'bracoL' && em('13') && _pose.maria) { const a = Math.asin(59 / 120); Object.assign(_pose.maria.arms, { armL: -a, bendL: a + Math.PI / 2 }); }
  // S12 · a pose em "W" no limite: os dois cotovelos 41 px para dentro dos ombros (o limite é 40), os antebraços abertos para fora (o humilde no fim do 15)
  if (T === 'poseW' && em('15') && t >= 42.6 && _pose.pobre) { const a = Math.asin(41 / 120); Object.assign(_pose.pobre.arms, { armL: -a, bendL: 1 + a, armR: -a, bendR: 1 + a }); }
  // S9 · uma moeda que sobra no quadro depois de "mãos vazias"; as palmas fechadas
  if (T === 'moedaFica' && em('16') && t >= 44.9) { const m = MOEDAS3[0]; m.visible = true; m.position.copy(frente(maoW('rico', 1), 0.06)); m.position.y = 0.035; m.updateMatrixWorld(); }
  if (T === 'vaziasFechadas' && em('16') && t >= 44.9) _pose.rico.concha = null;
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
  for (const [k] of vis) { const po = _pose[k] || {}, dv = deslCabeca(po); let s = [0, 0, 0], n = 0, ok = true;   /* [105 revisão] a bochecha REAL da pose (aceno + queixo − ergue): com a cabeça baixa a amostra antiga caía fora do rosto */
    for (const sd of [-1, 1]) { const P = poseCartao(k, ...rotCab(po, sd * 105 + (po.nega || 0), dv - 130)), q = proj(P.x, P.y, P.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.98 || Math.abs(q[1]) > 0.98) { ok = false; break; }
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


if (TESTE) window.__ev = s => eval(s);   // [110] só para depurar (node ev.mjs … dbg)

