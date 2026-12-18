// 125 · Êxodo 3–4 — A VOCAÇÃO DE MOISÉS NA SARÇA (narração 122_vocacao-de-moises.mp3, 75,84 s) — estilo Cartoon 3D. Entrega: video/v126.
// Sem texto, letras ou números ("EU SOU" nunca escrito). Deus SÓ como o FOGO da sarça e a VOZ: as línguas de chama desenhadas (as de 112-elias-brisa, aprovadas) sobre
//   uma moita VERDE que nunca se consome (as folhas verdes à vista em todo quadro do fogo), o brilho quente atrás da moita e a pulsação da chama a cada fala; nunca
//   uma figura, nunca um disco. "Se irrita" = a chama cresce um pouco e Moisés dá um passo para trás (nada agressivo). Nada de violência: o Egito é só gente cansada
//   junto das pilhas de tijolo, na moldura dourada da visão (sem chicote, sem capataz); o sinal da mão é só LUZ na mão (sem lepra) e o do cajado é o cajado que
//   BRILHA (sem serpente). Nada sensual, nada que assuste criança.
// A história: Moisés toca o rebanho de Jetro no deserto (Jetro na porta da tenda); chega ao Horeb e vê a sarça que pega fogo e não vira cinza; "pera, vou chegar mais
//   perto"; a voz chama do meio do fogo ("Moisés! Moisés!": a chama pulsa); "tô aqui" (a mão deitada no peito, ABAIXO da barba: regra 199); "não chega mais, tira as
//   sandálias": ele para, recua e sai de cima das sandálias, que ficam no chão (um insert delas: regra 27); "eu sou o Deus de Abraão, Isaque e Jacó"; ele COBRE o rosto
//   com a manga (o braço da frente diante dos olhos, a cabeça baixa: nada de pano-domo); a visão do Egito (rostos cansados, o clamor: os rostos se erguem) e da terra
//   boa (o pasto verde); a missão ("vai, eu te envio"); "quem sou eu?"; "eu estarei contigo" (a luz quente atrás dele); o monte; "qual é o teu nome?"; "EU SOU" (a chama
//   pulsa forte, sem letra); "e se não acreditarem? não sei falar"; os sinais (a luz que vai do fogo à mão e ao cajado); pede outro; a chama cresce, ele recua; Aarão
//   falará por ele (na moldura); ele engole seco e aceita (a mão no peito, sorriso leve); o chamado não dá para desver.
// Base: 115-bom-pastor (a aprovada MAIS RECENTE, inteira: toon2.js, toda a auditoria 095/107/110/115: as ovelhas, o cajado desenhado, o pasto) no esquema de 120
//   (base115 + partes); o FOGO (chamaCv) e a rocha (rochaTx) de 112-elias-brisa, copiados sem mudar o desenho. A 008-moises (formato antigo) serviu só de referência
//   de elenco (as cores de Moisés). Casos que PRECISAM falhar: testeQuebra() (?teste=…), em partes/testes.sh.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 76.64;   // áudio (75,84) + respiro de 0,8 s do render.sh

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
// ——— [125] ELENCO NOVO: MOISÉS (pastor: túnica azul-acinzentada que se destaca do cajado marrom e da areia, faixa ferrugem, barba LONGA: a regra 199 vale para ele),
//     JETRO (sacerdote de Madiã, idoso: barba e cabelo brancos, turbante claro, manto vinho) e AARÃO (o irmão: manto verde-oliva, barba castanha, turbante creme).
//     O povo do Egito e da terra boa são os figurantes herdados (pub2, viz2, am2, mul1: roupas simples) ———
Object.assign(ELENCO, {
  moises: { pele: '#c9946a', manto: '#5e7f9e', barra: '#e6d3b0', faixa: '#9a4a2a', cabelo: '#3a2818', estilo: 'curto', barba: '#3a2818' },
  jetro: { pele: '#d9a87e', manto: '#7a2e3a', barra: '#e8c050', faixa: '#e8c050', cabelo: '#e8e4dc', estilo: 'curto', barba: '#f2f0ea', rugas: true, turbante: '#f4f0e6', turbante2: '#7a2e3a' },
  arao: { pele: '#c99a72', manto: '#6a7a3a', barra: '#e6d3b0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a', turbante: '#f2ead8', turbante2: '#6a7a3a' },
});
Object.assign(HD, { moises: 2.4, jetro: 2.0, arao: 2.0 });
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
  Object.assign(_pose[k], { palmasK: p.palmasK === undefined ? 1 : p.palmasK, cajado: !!p.cajado, carta: !!p.carta, lanca: p.lanca !== undefined && p.lanca !== null, desc: !!p.pesDescalcos, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, solas: p.solas || false, calice: p.calice || null, caliceFrente: !!p.caliceFrente, rubor: p.rubor || 0, moedas: p.moedas || null, paoMao: p.paoMao || null, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu, semOrelhas: !!p.semOrelhas, decreto: !!p.decreto, perg: !!p.pergaminho, rostoChao: !!p.rostoChao });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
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
// quem a frase cita entra no _foco (regra 52)
// [125 · regra 6] quem a frase CITA (inteiro, o rosto livre) — tempos CONFERIDOS no áudio (partes/tempos_125.json)
const CITA = [
  [0.07, 0.49, ['moises']],       // "moisés"
  [2.93, 3.28, ['jetro']],        // "jetro"
  [5.96, 6.29, ['moises']],       // "ele chega"
  [10.81, 11.02, ['moises']],     // "ele fica"
  [16.35, 17.67, ['moises']],     // "moisés! moisés!"
  [18.16, 18.20, ['moises']],     // "ele:"
  [27.41, 27.79, ['moises']],     // "moisés cobre"
  [40.68, 40.92, ['moises']],     // "moisés,"
  [49.09, 49.39, ['moises']],     // "moisés pergunta"
  [56.03, 56.39, ['moises']],     // "moisés tenta"
  [61.57, 61.86, ['moises']],     // "(na mão) dele"
  [64.69, 64.85, ['moises']],     // "ele pede"
  [67.44, 67.68, ['arao']],       // "arão"
  [68.36, 68.62, ['moises']],     // "por ele"
  [70.10, 70.67, ['moises']],     // "moisés engole"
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
const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora', 'reverente', 'falaChora', 'temor'];   // [125 · r4] + temor (olhos apertados contam como fechados)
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
// [125 · regras 15/99/111] TABELA DE LUMINÂNCIA casada desde o início: o DESERTO de dia (a rua de 110/115: o céu azul com o horizonte azul-claro, regra 67), o HOREB
//   um pouco mais baixo (a rocha escura atrás da sarça dá o contraste do fogo: regra 42), e a VISÃO no dourado da moldura (o 'parab' de 115). Ajustada no render (med.mjs).
Object.assign(AMB, {
  deserto: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.3, kc: '#fff0d4', ki: 1.05, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  desertoC: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#7a6a50', hi: 1.5, kc: '#fff0d4', ki: 1.2, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },
  horeb: { top: '#3a78c8', hor: '#cadcea', hs: '#fff0dc', hg: '#6a5a48', hi: 1.15, kc: '#ffe8c8', ki: 0.95, luz: '#fff2e4', fog: '#e0d2bc', nuv: '#ffffff' },
  visao: { top: '#b88a4a', hor: '#e6cc98', hs: '#ffecc8', hg: '#7a6a40', hi: 1.0, kc: '#ffe0a0', ki: 0.82, luz: '#fff2dc', fog: '#e2cc9e', nuv: '#fff4e0' },
  visaoC: { top: '#b88a4a', hor: '#e6cc98', hs: '#ffecc8', hg: '#7a6a40', hi: 1.15, kc: '#ffe0a0', ki: 0.92, luz: '#fff2dc', fog: '#e2cc9e', nuv: '#fff4e0' },
  horebI: { top: '#3a78c8', hor: '#cadcea', hs: '#fff0dc', hg: '#6a5a48', hi: 0.95, kc: '#ffe8c8', ki: 0.8, luz: '#fff2e4', fog: '#e0d2bc', nuv: '#ffffff' },
  horebC: { top: '#3a78c8', hor: '#cadcea', hs: '#fff0dc', hg: '#6a5a48', hi: 1.45, kc: '#ffe8c8', ki: 1.2, luz: '#fff2e4', fog: '#e0d2bc', nuv: '#ffffff' },
});
// [125 · W13] KEYS_I montada dos tempos CONFERIDOS (partes/tempos_125.json: whisper.cpp + pausas; o JSON da narração 122_vocacao-de-moises errava até 0,5 s: "Deus" 29,28 → 29,78, "seco" 70,84 → 71,24) com TODAS as palavras de 2+ letras da fala (sem buraco: a última também é chave, regra 187)
const KEYS_I = [[0.071,0.491],[0.491,0.651],[0.651,0.811],[0.811,1.045],[1.241,1.381],[1.381,1.881],[1.951,2.441],[2.441,2.581],[2.581,2.931],[2.931,3.281],[3.281,3.421],[3.421,3.887],[4.119,4.321],[4.321,4.881],[4.961,5.635],[5.927,5.961],[5.961,6.291],[6.291,6.601],[6.601,6.761],[6.761,7.081],[7.161,7.321],[7.321,7.561],[7.561,7.961],[7.961,8.521],[8.521,8.687],[8.993,9.031],[9.031,9.231],[9.231,9.431],[9.431,9.631],[9.631,9.891],[9.891,10.221],[10.221,10.601],[10.811,11.021],[11.021,11.321],[11.321,11.517],[11.731,11.871],[11.981,12.08],[12.283,12.491],[12.491,12.831],[12.831,13.061],[13.061,13.231],[13.231,13.341],[13.341,13.571],[14.045,14.075],[14.051,14.391],[14.391,14.591],[14.591,14.811],[14.811,15.211],[15.211,15.371],[15.371,15.671],[15.671,15.821],[15.821,16.066],[16.353,16.811],[17.101,17.671],[18.166,18.196],[18.76,18.811],[18.811,19.231],[19.401,19.531],[19.536,19.731],[19.791,19.991],[19.991,20.121],[20.121,20.599],[20.822,20.971],[20.971,21.301],[21.301,21.571],[21.906,22.041],[22.041,22.171],[22.171,22.691],[22.901,23.191],[23.261,23.621],[23.621,23.981],[24.425,24.571],[24.571,24.801],[24.881,25.211],[25.211,25.521],[25.521,25.931],[26.071,26.481],[26.571,26.901],[27.413,27.791],[27.791,28.141],[28.201,28.561],[28.561,28.761],[28.761,28.981],[29.784,30.021],[30.021,30.351],[30.411,30.671],[31.108,31.271],[31.311,31.761],[31.761,31.891],[31.891,32.221],[32.221,32.281],[32.281,32.631],[33.023,33.261],[33.391,33.691],[34.129,34.271],[34.271,34.651],[34.711,35.001],[35.001,35.241],[35.241,35.471],[35.471,35.771],[35.771,35.971],[36.411,36.531],[36.531,36.821],[36.881,37.231],[37.655,37.751],[37.881,37.981],[38.011,38.141],[38.219,38.461],[38.521,38.851],[38.851,39.131],[39.131,39.391],[39.391,39.591],[39.591,39.921],[39.921,39.991],[39.991,40.121],[40.685,40.921],[41.681,41.811],[41.811,41.981],[41.981,42.131],[42.131,42.281],[42.281,42.701],[42.701,43.001],[43.477,43.571],[44.161,44.281],[44.286,44.531],[44.531,44.781],[44.781,45.221],[45.662,45.981],[45.991,46.161],[46.161,46.501],[46.501,46.831],[46.831,47.011],[47.011,47.381],[47.441,47.671],[47.671,47.981],[47.981,48.281],[48.733,49.091],[49.091,49.391],[49.391,49.911],[50.401,50.491],[50.491,50.581],[50.581,50.981],[51.021,51.161],[51.543,51.761],[51.941,52.121],[52.191,52.371],[52.621,52.751],[52.751,53.031],[53.575,53.691],[53.691,53.921],[53.921,54.071],[54.071,54.301],[54.301,54.641],[54.641,55.051],[55.585,55.711],[55.711,56.031],[56.031,56.391],[56.391,56.711],[56.711,57.151],[57.567,57.597],[57.591,57.791],[57.791,58.606],[58.768,58.798],[58.771,59.031],[59.031,59.171],[59.171,59.501],[59.501,59.989],[60.253,60.591],[60.591,60.661],[60.661,61.101],[61.101,61.341],[61.341,61.571],[61.571,61.861],[61.941,62.091],[62.091,62.541],[62.699,63.091],[63.091,63.441],[63.501,63.831],[63.831,63.981],[64.303,64.361],[64.361,64.691],[64.691,64.851],[64.851,65.061],[65.061,65.201],[65.201,65.551],[65.551,65.831],[65.831,66.201],[66.201,66.451],[66.451,66.571],[66.571,66.941],[67.001,67.421],[67.421,67.451],[67.441,67.681],[67.681,67.871],[67.871,68.181],[68.181,68.361],[68.361,68.621],[69.301,69.371],[69.444,69.791],[70.101,70.671],[70.671,71.241],[71.241,71.701],[71.721,72.114],[72.378,72.791],[72.791,73.121],[73.191,73.671],[73.671,73.931],[73.931,74.211],[74.211,74.421],[74.721,74.881],[74.881,74.991],[74.991,75.151],[75.151,75.501]];
const FALA_W = [[0.071,0.491,6],[0.491,0.651,2],[0.651,0.811,2],[0.811,1.045,3],[1.241,1.381,2],[1.381,1.881,7],[1.881,1.951,1],[1.951,2.441,7],[2.441,2.581,2],[2.581,2.931,5],[2.931,3.281,5],[3.281,3.421,2],[3.421,3.887,7],[4.119,4.321,4],[4.321,4.881,7],[4.881,4.961,1],[4.961,5.635,10],[5.927,5.961,2],[5.961,6.291,3],[6.291,6.601,5],[6.601,6.761,2],[6.761,7.081,6],[7.081,7.161,1],[7.161,7.321,2],[7.321,7.561,3],[7.561,7.961,5],[7.961,8.521,7],[8.521,8.687,4],[8.993,9.031,2],[9.031,9.231,3],[9.231,9.431,3],[9.431,9.631,3],[9.631,9.891,4],[9.891,10.221,5],[10.221,10.601,5],[10.741,10.811,1],[10.811,11.021,3],[11.021,11.321,4],[11.321,11.517,4],[11.731,11.871,4],[11.981,12.08,3],[12.283,12.491,6],[12.491,12.831,4],[12.831,13.061,5],[13.061,13.231,3],[13.231,13.341,3],[13.341,13.571,4],[13.571,13.621,1],[14.045,14.075,2],[14.051,14.391,4],[14.391,14.591,3],[14.591,14.811,3],[14.811,15.211,5],[15.211,15.371,2],[15.371,15.671,4],[15.671,15.821,2],[15.821,16.066,4],[16.353,16.811,6],[17.101,17.671,6],[18.001,18.071,1],[18.166,18.196,3],[18.76,18.811,2],[18.811,19.231,4],[19.401,19.531,2],[19.536,19.731,3],[19.731,19.791,1],[19.791,19.991,3],[19.991,20.121,2],[20.121,20.599,5],[20.822,20.971,3],[20.971,21.301,5],[21.301,21.571,4],[21.906,22.041,4],[22.041,22.171,2],[22.171,22.691,9],[22.901,23.191,4],[23.191,23.261,1],[23.261,23.621,5],[23.621,23.981,5],[24.425,24.571,2],[24.571,24.801,3],[24.801,24.881,1],[24.881,25.211,4],[25.211,25.521,2],[25.521,25.931,6],[26.071,26.481,6],[26.481,26.571,1],[26.571,26.901,4],[27.301,27.371,1],[27.413,27.791,6],[27.791,28.141,5],[28.141,28.201,1],[28.201,28.561,5],[28.561,28.761,2],[28.761,28.981,4],[29.784,30.021,4],[30.021,30.351,5],[30.351,30.411,1],[30.411,30.671,4],[31.108,31.271,3],[31.271,31.311,1],[31.311,31.761,7],[31.761,31.891,2],[31.891,32.221,4],[32.221,32.281,2],[32.281,32.631,5],[33.023,33.261,5],[33.261,33.391,1],[33.391,33.691,6],[34.129,34.271,3],[34.271,34.651,6],[34.651,34.711,1],[34.711,35.001,5],[35.001,35.241,3],[35.241,35.471,3],[35.471,35.771,5],[35.771,35.971,3],[36.406,36.436,1],[36.411,36.531,2],[36.531,36.821,5],[36.821,36.881,1],[36.881,37.231,6],[37.655,37.751,3],[37.881,37.981,2],[38.011,38.141,2],[38.219,38.461,5],[38.461,38.521,1],[38.521,38.851,5],[38.851,39.131,3],[39.131,39.391,5],[39.391,39.591,3],[39.591,39.921,4],[39.921,39.991,2],[39.991,40.121,2],[40.501,40.571,1],[40.685,40.921,6],[41.681,41.811,4],[41.811,41.981,3],[41.981,42.131,2],[42.131,42.281,3],[42.281,42.701,7],[42.701,43.001,5],[43.301,43.371,1],[43.477,43.571,4],[44.161,44.281,2],[44.286,44.531,3],[44.531,44.781,5],[44.781,45.221,7],[45.571,45.621,1],[45.662,45.981,5],[45.981,46.011,1],[45.991,46.161,3],[46.161,46.501,6],[46.501,46.831,5],[46.831,47.011,3],[47.011,47.381,6],[47.381,47.441,1],[47.441,47.671,4],[47.671,47.981,5],[47.981,48.281,5],[48.601,48.671,1],[48.733,49.091,6],[49.091,49.391,6],[49.391,49.911,8],[50.361,50.401,1],[50.401,50.491,2],[50.491,50.581,2],[50.581,50.981,8],[50.981,51.021,1],[51.021,51.161,4],[51.543,51.761,3],[51.941,52.121,2],[52.191,52.371,3],[52.371,52.621,1],[52.621,52.751,3],[52.751,53.031,3],[53.575,53.691,3],[53.691,53.921,3],[53.921,54.071,2],[54.071,54.301,3],[54.301,54.641,2],[54.641,55.051,6],[55.585,55.711,5],[55.711,56.031,5],[56.031,56.391,6],[56.391,56.711,5],[56.711,57.151,7],[57.461,57.491,1],[57.567,57.597,2],[57.591,57.791,3],[57.791,58.606,11],[58.768,58.798,2],[58.771,59.031,3],[59.031,59.171,3],[59.171,59.501,5],[59.501,59.989,7],[60.101,60.181,1],[60.253,60.591,4],[60.591,60.661,2],[60.661,61.101,6],[61.101,61.341,2],[61.341,61.571,3],[61.571,61.861,4],[61.861,61.941,1],[61.941,62.091,2],[62.091,62.541,6],[62.699,63.091,7],[63.091,63.441,7],[63.441,63.501,1],[63.501,63.831,3],[63.831,63.981,5],[64.303,64.361,3],[64.361,64.691,6],[64.691,64.851,3],[64.851,65.061,4],[65.061,65.201,3],[65.201,65.551,6],[65.551,65.831,5],[65.831,66.201,6],[66.201,66.451,4],[66.451,66.571,2],[66.571,66.941,6],[66.941,67.001,1],[67.001,67.421,4],[67.421,67.451,3],[67.441,67.681,4],[67.681,67.871,3],[67.871,68.181,5],[68.181,68.361,3],[68.361,68.621,3],[69.301,69.371,2],[69.444,69.791,3],[70.101,70.671,6],[70.671,71.241,6],[71.241,71.701,4],[71.701,71.731,1],[71.721,72.114,6],[72.378,72.791,6],[72.791,73.121,6],[73.121,73.191,1],[73.191,73.671,7],[73.671,73.931,3],[73.931,74.211,5],[74.211,74.421,5],[74.721,74.881,3],[74.881,74.991,2],[74.991,75.151,3],[75.151,75.501,6]];
// instantes de AÇÃO (a palma de Jetro, para, vira, o fogo pega, pera, anda, pulsos da voz, assusta, mão no peito, para, recua, sai das sandálias, cobre, ergue o rosto,
//   baixa o braço, mão no peito, a luz chega, a palma, concorda, escapa, a palma, a mão sobe, a luz na mão, no cajado, concorda, pede, cresce, recua, Aarão, engole, aceita)
const KEYS = KEYS_I.map(x => x[0]), ACOES = [2.95, 6.95, 7.2, 7.96, 8.4, 11.65, 12.3, 13.6, 14.81, 16.4, 18.5, 20.85, 21.0, 21.95, 22.65, 27.95, 33.3, 34.2, 36.6, 41.55,
  44.8, 50.2, 54.65, 55.9, 56.9, 57.8, 60.35, 61.3, 61.4, 62.1, 63.5, 64.5, 66.5, 66.7, 67.5, 70.9, 71.75, 71.9];
const CORTES = [0, 2.44, 4.05, 5.85, 7.50, 10.68, 13.80, 16.22, 17.85, 19.32, 22.08, 24.20,   /* [r2] sem 8,90 (o 05 e o 06 juntos), o corte 21,62 passa a 22,08 e sai o 22,75 (o 12); */ 27.10, /* [r4 · 1] sem 29,40 (o 15 e o 16 juntos) */ 30.85, 32.80, 33.85, 36.20, 37.45, 40.30, 43.15,
  45.40, 48.45, 51.30, 53.30, 55.30, 57.30, 60.03, 62.62, 64.10, 66.18, 67.00, 69.00, 72.25, 74.55];
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
const DIR = { vai: 1 };   // [regra 104] Moisés chega ao Horeb andando para a DIREITA (04)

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
  sad: 'triste', falaTriste: 'triste', temor: 'triste', medo: 'triste', falaMedo: 'triste', chora: 'triste', falaChora: 'triste', angustia: 'triste', falaAngustia: 'triste', tired: 'triste',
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

// ═════════ [125] LUGARES NOVOS (longe dos herdados: um chão nunca invade o outro) ═════════
// o DESERTO ao pé do HOREB (x = HB): areia parda, o MONTE de rocha ao fundo (o Horeb), um paredão baixo de rocha ESCURA atrás da sarça (o fundo escuro do fogo:
//   regras 42/91) e a SARÇA (a moita verde) à direita do caminho; a TENDA de Jetro mais à esquerda (x = HB − 30); o EGITO da visão (x = EG): areia, pilhas de tijolo de
//   barro e as pirâmides ao longe (nada de capataz nem chicote); a TERRA BOA da visão é o pasto verde de 115 (PX)
const HB = 2600, EG = 3400;
// a textura de ROCHA de 112-elias-brisa (copiada sem mudar o desenho)
const rochaTx = (cor, rep) => textura(cor, g => { for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,230,200' : '90,62,40'},${.07 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 6 + rnd(i) * 30, 4 + rnd(i + 1) * 12, rnd(i * 5) * 3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(80,52,32,.35)'; g.lineWidth = 4; for (let i = 0; i < 26; i++) { const x = rnd(i * 17) * 512, y = rnd(i * 19) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 30, y + 10 * rnd(i), x + 50 + 40 * rnd(i * 3), y + 22 * (rnd(i * 2) - 0.5)); g.stroke(); } }, rep);
const SARCA = V3(HB + 1.6, 0, -1.9);
// [r4 · 2 · regra 28] o perfil do PAREDÃO (a face da frente em z = PAREDE_Z): a aresta de cima é o horizonte atrás da sarça; o brilho do fogo fica ABAIXO dela
const PAREDE_Z = -5.2, PAREDE_PERFIL = [[-26, 0], [-24, 1.2], [-18, 1.7], [-12, 2.2], [-6, 2.5], [-1, 2.7], [3, 2.6], [7, 2.3], [12, 2.0], [18, 1.6], [24, 1.0], [28, 0]];
let TETO_BRILHO = 0.015;   // a folga (fração da altura do quadro) entre a borda do brilho do fogo e a aresta do paredão na tela
// a aresta de cima do paredão NA TELA (proj: x, y de −1 a 1), ordenada por x
function arestaParede() { const pts = []; for (let i = 0; i < PAREDE_PERFIL.length - 1; i++) { const [a, ya] = PAREDE_PERFIL[i], [b, yb] = PAREDE_PERFIL[i + 1];
    for (let k = 0; k < 8; k++) { const u = k / 8, q = proj(HB + a + (b - a) * u, ya + (yb - ya) * u, PAREDE_Z); if (q[2] < 1) pts.push([q[0], q[1]]); } }
  return pts.sort((p, q) => p[0] - q[0]); }
function arestaY(pts, x) { if (!pts.length || x < pts[0][0] || x > pts[pts.length - 1][0]) return null; for (let i = 1; i < pts.length; i++) if (pts[i][0] >= x) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return x1 - x0 < 1e-9 ? y0 : y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return null; }
// a borda (elipse) de um quad de brilho voltado para a câmera, na tela: os pontos da metade de CIMA
function bordaBrilho(m, sy = m.scale.y, base = null) { const up = V3(0, 1, 0).applyQuaternion(cam.quaternion), rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), C = base ? base.clone().addScaledVector(up, sy / 2) : m.position.clone();
  return [15, 40, 65, 90, 115, 140, 165].map(a => { const r = a * Math.PI / 180, P = C.clone().addScaledVector(up, Math.sin(r) * sy / 2).addScaledVector(rt, Math.cos(r) * m.scale.x / 2); return proj(P.x, P.y, P.z); }); }
// [r4 · 2] o brilho do fogo NUNCA passa da aresta do paredão (não vira um sol nascendo atrás da rocha): com a câmera já posta, cada quad do brilho encolhe na ALTURA
//   (a base fica onde está: o chão continua fora dele, regra 140) até a metade de cima da elipse ficar TETO_BRILHO abaixo da aresta na tela
function brilhoSobParede() { if (!_fogoS || !_fogoS.gs) return; const pts = arestaParede(); if (!pts.length) return; const up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  for (const m of _fogoS.gs) { if (!m) continue; const base = m.position.clone().addScaledVector(up, -m.scale.y / 2); let sy = m.scale.y;
    const sx0 = m.scale.x, sy0 = sy;   // (encolhe a LARGURA junto: a peça continua alongada, nunca disco, regra 28)
    for (let it = 0; it < 200; it++) { m.scale.x = sx0 * sy / sy0; if (bordaBrilho(m, sy, base).every(q => { const yA = arestaY(pts, q[0]); return yA === null || q[2] >= 1 || q[1] <= yA - 2 * TETO_BRILHO; })) break; sy *= 0.985; }
    m.scale.x = sx0 * sy / sy0; m.scale.y = sy; m.position.copy(base).addScaledVector(up, sy / 2); } }
let HOREB_M = null, PICO_M = null;   // [r3] pico deslocado e ombro à direita (não lê como pirâmide) · [r2 · 5] o Horeb largo (todos os planos) e o Horeb inteiro de longe (só no 24)   // o pé da sarça (o centro da moita no chão)
// o perfil de um MORRO de rocha extrudado (pontos [dx, y]), com a textura no tamanho do mundo (UV da Shape = metros)
function morroRocha(x0, z0, perfil, fundo, cor, rep, parent = scene) { const S = new THREE.Shape(); S.moveTo(x0 + perfil[0][0], -0.5); for (const [dx, y] of perfil) S.lineTo(x0 + dx, y); S.lineTo(x0 + perfil[perfil.length - 1][0], -0.5); S.lineTo(x0 + perfil[0][0], -0.5);
  const geo = new THREE.ExtrudeGeometry(S, { depth: fundo, bevelEnabled: false, curveSegments: 4 }); geo.translate(0, 0, -fundo); const mat = toon('#ffffff', { map: rochaTx(cor, 1) }); mat.map.repeat.set(rep, rep);
  const m = new THREE.Mesh(geo, mat); m.position.set(0, 0, z0); parent.add(m); return m; }
{ add(scene, new THREE.Mesh(box(170, 0.06, 170), toon('#ffffff', { map: terraTx('#c8a676', 22) })), HB - 20, 0, -20, 0);
  // o HOREB: o monte de rocha parda ao fundo, NUNCA acima de 10,2 m (o topo do quadro dos planos do Horeb fica no CÉU: rocha e céu misturados na faixa de cima
  //   leem como céu cinza, regra 33) e os montes ocre ao longe (sem contorno: as emendas não viram degrau)
  HOREB_M = morroRocha(HB, -34, [[-70, 0], [-55, 2.5], [-40, 3.6], [-28, 4.6], [-18, 5.6], [-11, 7.2], [-5, 8.9], [0, 10.2], [3, 9.7], [7, 8.6], [12, 7.1], [20, 5.4], [30, 4.4], [42, 3.4], [56, 2.2], [70, 0]], 14, '#b07a48', 0.08);
  // [r2 · 5] o MESMO Horeb visto INTEIRO de longe (só no plano 24): a silhueta com o pico e as duas encostas no quadro, a mesma rocha e a mesma cor; nos outros planos
  //   fica escondido (o topo do quadro deles continua céu, regra 33)
  PICO_M = morroRocha(HB, -34, [[-17, 0], [-15, 1.2], [-13.2, 2.9], [-11.8, 3.6], [-10.4, 5.4], [-9, 6.9], [-7.6, 8.6], [-6.5, 10.4], [-5.4, 11.8], [-4.3, 13.1], [-3.2, 13.3], [-2.2, 12.3], [-1, 11.4], [0.4, 9.9], [1.8, 9.5], [3.4, 9.3], [5, 8.9], [6.4, 7.6], [8, 6.9], [9.8, 5.4], [11.6, 4.4], [13.4, 3.0], [15.2, 1.4], [17, 0]], 14, '#b07a48', 0.08); PICO_M.visible = false;
  const MM = toon('#c49a6a'), MM2 = toon('#b08a62');
  for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(elipG(20 + rnd(i * 3) * 12, 9 + rnd(i * 5) * 8, 12), i % 2 ? MM : MM2), HB - 90 + i * 22, 0, -82 - rnd(i * 7) * 16, 0);
  // o PAREDÃO baixo de rocha ESCURA atrás da sarça (o fundo escuro do fogo, com textura: regra 94), longo (as pontas fora de todo quadro: regra 68)
  morroRocha(HB, PAREDE_Z, PAREDE_PERFIL, 3.0, '#6e5442', 0.3);
  // pedras soltas e moitas secas do deserto (no CENARIO: saem do plano se ficarem cortadas, regra 68)
  for (const [dx, dz, r, i] of [[-5.5, -3.6, 0.55, 1], [4.6, -3.9, 0.7, 2], [-9.5, -2.8, 0.45, 3], [7.8, -2.6, 0.5, 0], [-14.0, -3.2, 0.6, 2], [-19.5, -2.4, 0.5, 1]]) rocha(HB + dx, dz, r, i, 0.7);
  palmeira(HB - 33.5, -5.5, 4.2); palmeira(HB - 26.0, -6.2, 3.8); }
// ——— a SARÇA: uma moita VERDE e cheia (tufos de folhas com contorno, folhinhas claras por cima, os galhos no pé). Ela NUNCA se consome: os tufos ficam inteiros, verdes e
//     do mesmo tamanho em todos os quadros, com ou sem fogo (a AUDIT confere a cor e a área verde no render) ———
const SARCA_G = new THREE.Group(); scene.add(SARCA_G); SARCA_G.position.copy(SARCA); SARCA_G.scale.setScalar(0.8);   // (0,8: a moita inteira cabe no quadro vertical ao lado de Moisés)
const SARCA_TUFOS = [];
{ const verdes = ['#4f962c', '#62a338', '#71ac42', '#4a8c2a'];   // (verdes saturados: o miolo do tufo de baixo fica VERDE no render mesmo na sombra)
  for (const [dx, dy, dz, r, i] of [[0, 0.42, 0, 0.42, 0], [-0.42, 0.34, 0.06, 0.34, 1], [0.44, 0.36, -0.02, 0.36, 2], [-0.12, 0.78, -0.06, 0.33, 3], [0.24, 0.74, 0.1, 0.3, 1], [-0.5, 0.62, -0.1, 0.26, 2], [0.56, 0.64, 0.02, 0.25, 0]]) {
    const m = add(SARCA_G, new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), toon(verdes[i])), dx, dy, dz, 0.02); m.scale.set(1.15, 0.92, 1); SARCA_TUFOS.push(m); }
  for (let i = 0; i < 40; i++) { const a = rnd(i * 3.1) * Math.PI * 2, h = 0.25 + 0.75 * rnd(i * 5.7), rr = 0.35 + 0.3 * Math.sin(Math.PI * h);
    const L = add(SARCA_G, new THREE.Mesh(elipG(0.07, 0.03, 0.045, 8, 6), toon(['#8ab84e', '#a2c862', '#7aac44'][i % 3])), Math.cos(a) * rr * 1.25, h, Math.sin(a) * rr * 0.6 + 0.12, 0.006); L.rotation.set(rnd(i) * 2, rnd(i * 2) * 3, rnd(i * 4) * 2); }
  for (let i = 0; i < 5; i++) { const R = add(SARCA_G, new THREE.Mesh(cil(0.02, 0.035, 0.5, 6), toon('#6a4a2a')), (i - 2) * 0.12, 0.18, 0.18, 0.008); R.rotation.z = (i - 2) * 0.25; } }
// ——— o FOGO: as LÍNGUAS de chama DESENHADAS de 112 (a gota laranja com contorno + o miolo amarelo e o claro: copiado sem mudar), em várias alturas e tamanhos, cada
//     uma balançando na sua fase (nunca em fila: regra 35; nunca cone 3D), presas no ALTO e nas bordas da moita (as folhas de baixo e do meio ficam à vista) ———
const chamaCv = (() => { const c = canvas(256, 384), g = c.getContext('2d'); g.lineJoin = 'round';
  const gota = (cx, by, w, h, cor, lw) => { g.beginPath(); g.moveTo(cx, by - h); g.bezierCurveTo(cx + w * 0.9, by - h * 0.55, cx + w, by - h * 0.12, cx, by); g.bezierCurveTo(cx - w, by - h * 0.12, cx - w * 0.9, by - h * 0.55, cx, by - h); g.closePath(); g.fillStyle = cor; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
  gota(128, 372, 118, 360, '#ff7a22', 12); gota(128, 366, 78, 250, '#ffb030', 0); gota(128, 360, 44, 150, '#fff0a0', 0);
  return c; })();
const chGeo = new THREE.PlaneGeometry(1, 1.5); chGeo.translate(0, 0.75, 0);
const FOGO_S = new THREE.Group(); scene.add(FOGO_S); FOGO_S.visible = false;
const CHAMAS_S = [];
{ const mat = new THREE.MeshBasicMaterial({ map: tex(chamaCv), transparent: true, alphaTest: 0.02, depthWrite: false, side: THREE.DoubleSide, fog: false });
  // (dx, dy, dz, tamanho): a de cima maior; as dos lados mais baixas e menores, com alturas e fundos diferentes
  const pts = [[-0.08, 0.98, 0.02, 0.62], [0.22, 0.92, 0.12, 0.46], [-0.36, 0.84, -0.04, 0.44], [0.48, 0.78, 0.04, 0.36], [-0.58, 0.68, 0.0, 0.3], [0.06, 1.02, -0.12, 0.4], [-0.22, 0.96, 0.16, 0.32], [0.38, 0.9, -0.1, 0.3]];
  pts.forEach(([dx, dy, dz, sz], i) => { const G = new THREE.Mesh(chGeo, mat); G.renderOrder = 6; FOGO_S.add(G); CHAMAS_S.push({ G, i, P: V3(SARCA.x + 0.8 * dx, 0.8 * dy, SARCA.z + 0.8 * dz), sz: 0.85 * sz }); }); }
let _fogoS = null;   // AUDIT: o fogo da sarça neste quadro (k = aceso, cresce = a chama maior no "se irrita", pulso = a voz)
// fogoSarca(t, k, cresce, pulso): k 0..1 = o fogo pegando; cresce ≥ 1 = a chama maior (o "se irrita": nunca mais que 1,35); pulso 0..1 = a fala (a chama sobe e o brilho cresce)
function fogoSarca(t, k, cresce = 1, pulso = 0) { FOGO_S.visible = k > 0.01; if (!FOGO_S.visible) { _fogoS = null; return; } const f = k * cresce * (1 + 0.22 * pulso); _fogoS = { k, cresce, pulso, f };
  for (const c of CHAMAS_S) { const w = 1 + Math.sin(t * 4.2 + c.i * 1.9) * 0.1, s = c.sz * f * (0.9 + 0.1 * Math.sin(t * 7 + c.i * 2.3));
    c.G.position.copy(c.P); c.G.position.y *= 0.9 + 0.1 * Math.min(1, cresce); c.G.rotation.set(0, yawDe(c.G), 0); c.G.scale.set(s * (2 - w), s * w, 1); c.G.rotateZ(Math.sin(t * 2.6 + c.i) * 0.08); c.G.updateMatrixWorld(true); }
  // o brilho QUENTE atrás da moita (pool 'q', peças ALONGADAS: nunca disco, regra 28), maior na fala
  const B = atras(V3(SARCA.x, 0.75, SARCA.z), 0.4); B.y = Math.max(B.y, 0.03 + 1.1 * f + 0.02);   /* [r3 · 2 · regra 140] o quad de luz nunca é cortado pelo chão (a borda reta de luz no chão) */ _fogoS.gs = [glowT('q', B.x, B.y, B.z, 1.28 * f, 0.42 * k * (0.8 + 0.4 * pulso), 2.2 * f), glowT('q', B.x, B.y + 0.2, B.z, 0.64 * f, 0.5 * k * (0.7 + 0.5 * pulso), 1.28 * f)].filter(Boolean); }
// a VOZ: a chama PULSA em cada fala (gaussiana de ~0,35 s em volta de cada instante)
const pulsoF = (t, ts) => ts.reduce((a, c) => Math.max(a, Math.exp(-(((t - c - 0.15) / 0.32) ** 2))), 0);
// ——— a TENDA de Jetro (pano escuro de pelo de cabra com listras, a porta escura) e a do vizinho ao lado; as quinas entram na AUDIT da aresta (CASAS_A, regra 109) ———
const TENDA = V3(HB - 30, 0, -3.2);
{ const pano = textura('#5a4030', g => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#6e5038' : '#4a3424'; g.fillRect(0, i * 64, 512, 40); } for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '200,170,130' : '30,20,10'},${.05 + rnd(i * 3) * .08})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 11) * 512, 3 + rnd(i) * 12, 2); } }, 1);
  const T = new THREE.Group(); scene.add(T);
  add(T, new THREE.Mesh(box(4.4, 2.1, 2.6), toon('#ffffff', { map: pano })), TENDA.x, 1.05, TENDA.z, 0.03);
  const teto = add(T, new THREE.Mesh(box(4.7, 0.1, 3.0), toon('#ffffff', { map: pano })), TENDA.x, 2.2, TENDA.z, 0.02); teto.rotation.x = 0.1;
  add(T, new THREE.Mesh(box(1.1, 1.7, 0.04), new THREE.MeshBasicMaterial({ color: '#241810' })), TENDA.x - 1.2, 0.85, TENDA.z + 1.32, 0);   // a porta (o vão escuro)
  CASAS_A.push([TENDA.x, TENDA.z, 4.4, 2.1, 2.6], [TENDA.x - 1.2, TENDA.z + 1.32, 1.1, 1.7, 0.04]); }
// ——— o EGITO da visão (x = EG): areia mais clara, as PILHAS de tijolos de barro (blocos pequenos com junta), as pirâmides ao longe e duas palmeiras ———
const tijoloTx = textura('#a8643a', g => { g.strokeStyle = 'rgba(70,36,18,.6)'; g.lineWidth = 6; for (let j = 0; j <= 4; j++) { g.beginPath(); g.moveTo(0, j * 128); g.lineTo(512, j * 128); g.stroke(); for (let i = 0; i < 2; i++) { const x = (i * 256 + (j % 2) * 128) % 512; g.beginPath(); g.moveTo(x, j * 128); g.lineTo(x, j * 128 + 128); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '220,160,110' : '90,50,25'},${.08 + rnd(i * 3) * .1})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 11) * 512, 4 + rnd(i) * 10, 3); } }, 1);
const PILHAS = [];
{ add(scene, new THREE.Mesh(box(120, 0.06, 120), toon('#ffffff', { map: terraTx('#d4b07a', 16) })), EG, 0, -20, 0);
  const PM = toon('#e2c48c'), PM2 = toon('#d2b07a');
  for (const [dx, dz, r, h, m] of [[-26, -70, 16, 20, PM], [4, -84, 22, 28, PM2], [30, -66, 12, 15, PM]]) { const p = add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, h, 4), m), EG + dx, h / 2, dz, 0.15); p.rotation.y = Math.PI / 4; }
  for (const [dx, dz, nx, ny] of [[-2.2, -1.6, 4, 3], [2.4, -2.1, 3, 4], [0.2, -3.4, 5, 2]]) { const G = grupoCen('pilha'); PILHAS.push(G);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx - (j % 2); i++) add(G, new THREE.Mesh(box(0.34, 0.14, 0.18), toon('#ffffff', { map: tijoloTx })), EG + dx + (i - (nx - 1) / 2) * 0.36 + (j % 2) * 0.18, 0.07 + j * 0.145, dz, 0.008); }
  palmeira(EG - 9.0, -6.0, 4.0); palmeira(EG + 8.5, -7.0, 4.4); }
// ——— as SANDÁLIAS 3D (sola de couro escura e as tiras claras), do tamanho dos pés desenhados do cartão (os pés de couro do toon2: 68 × 34 px no desenho = 0,14 × 0,07 m) ———
const SANDALIAS = new THREE.Group(); scene.add(SANDALIAS); SANDALIAS.visible = false;
const SAND_PE = [];
{ const sola = toon('#ecc98e'), tira = toon('#5a3018');   // [125] SOLA clara em forma de PÉ (calcanhar estreito, frente larga) com contorno escuro e as tiras escuras em V do dedão (sandália de couro, não "H" nem grão)
  const tiraG = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), m = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.012, L), tira); m.rotation.y = Math.atan2(x1 - x0, z1 - z0); return [m, (x0 + x1) / 2, (z0 + z1) / 2]; };
  for (const s of [-1, 1]) { const G = new THREE.Group(); SANDALIAS.add(G); SAND_PE.push(G);
    add(G, new THREE.Mesh(elipG(0.042, 0.014, 0.06, 20, 6), sola), 0, 0.012, -0.055, 0.009);
    add(G, new THREE.Mesh(elipG(0.054, 0.014, 0.075, 20, 6), sola), 0.006 * s, 0.012, 0.03, 0.009);
    for (const [x1, z1] of [[-0.05, -0.005], [0.05, -0.005]]) { const [m, x, z] = tiraG(0.008 * s, 0.085, x1, z1); add(G, m, x, 0.03, z, 0.005); }
    { const [m, x, z] = tiraG(-0.045, -0.07, 0.045, -0.07); add(G, m, x, 0.028, z, 0.005); } } }
// as sandálias no chão em P (o meio do par), o par afastado 0,18 m, giradas yaw rad
function sandaliasEm(P, yaw = 0) { SANDALIAS.visible = true; SANDALIAS.position.copy(P); SANDALIAS.rotation.set(0, yaw, 0); SAND_PE[0].position.set(-0.09, 0.03, 0.02); SAND_PE[1].position.set(0.09, 0.03, -0.02); SAND_PE[1].rotation.y = 0.12; SANDALIAS.updateMatrixWorld(true); }
// ——— o REBANHO de Jetro no deserto: 9 ovelhas do REBANHO herdado (as mesmas de 115) em BOLO irregular (nunca em fila: regra 35), em volta de um centro C ———
const FL_POS = [[0, 0, 0.6, 1], [0.95, 0.35, 2.4, 1], [-0.85, 0.55, 4.1, 0], [0.35, 1.25, 1.2, 1], [-0.3, -0.8, 5.3, 1], [1.6, -0.45, 3.3, 0], [-1.55, -0.2, 0.2, 1], [0.7, -1.15, 4.6, 1], [-1.15, 1.35, 2.0, 0]];
const _flCache = {};
function rebanhoH(t, C, n = 9, cabErg = 0, anda = 0) { FL_POS.slice(0, n).forEach(([dx, dz, ry, pasta], i) => { const a = REBANHO[i], x = C[0] + dx + anda * Math.cos(ry) * 0.0, z = C[1] + dz;
    bicho(a, x, z, ry, t, { s: REB_S, cab: pasta ? 1 - cabErg : 0.15 * (1 - cabErg) }); });
  const key = _cena; if (!_flCache[key] && _camSpec) { const fora = new Set(); for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt); FL_POS.slice(0, n).forEach((_, i) => { if (cortado(REBANHO[i].G) || rebPerto(REBANHO[i].G)) fora.add(i); }); } _camSpec.f(t); _flCache[key] = fora; }
  if (TESTE !== 'rebanhoCortado' && _flCache[key]) _flCache[key].forEach(i => REBANHO[i].G.visible = false); }
// ═════════ [125] posições, poses e efeitos ═════════
const SEED125 = { moises: 71, jetro: 73, arao: 79 };
Object.assign(SEED, SEED125);
// o deserto do começo: o rebanho (o centro FL1) e Moisés andando com ele
const FL1 = [HB - 16.2, 0.9], M01 = [HB - 17.7, 1.6];   // (Moisés à ESQUERDA do rebanho: o bolo inteiro à vista à direita dele)
// a tenda de Jetro: Jetro diante da porta, Moisés à direita (o lado do Horeb: a direção da ida, regra 104)
const J02 = [TENDA.x + 0.05, TENDA.z + 2.4], M02 = [TENDA.x + 1.45, TENDA.z + 2.75];
// o Horeb: onde Moisés VÊ a sarça (MV), onde PARA ("não chega mais": MP, as sandálias ficam aí) e onde fica depois de sair de cima delas (MB)
const MP = [HB - 0.8, 0.2];
// o passo para TRÁS sai na direção oposta à sarça (U_S: da sarça para MP): MB = onde ele fica depois de sair de cima das sandálias (0,9 m atrás), MR = o recuo do "se irrita"
const U_S = (() => { const dx = MP[0] - SARCA.x, dz = MP[1] - SARCA.z, l = Math.hypot(dx, dz); return [dx / l, dz / l]; })();
const MB = [MP[0] + 0.9 * U_S[0], MP[1] + 0.9 * U_S[1]], MR = [MB[0] + 0.35 * U_S[0], MB[1] + 0.35 * U_S[1]];
const MV = [MB[0] - 0.15, MB[1] + 0.1];   // onde ele VÊ a sarça e de onde chega mais perto (1,2 m até MP)
const SAND_P = V3(MP[0], 0, MP[1] + 0.06);   // o meio do par de sandálias no chão (sob os pés desenhados de quem está em MP)
// a visão do Egito (o povo cansado junto das pilhas de tijolo), da terra boa (o pasto de 115) e de Aarão
const POVO_EG = { pub2: [EG - 0.9, 0.3], viz2: [EG + 0.0, 0.95], mul1: [EG + 0.88, 0.4] };   // (TRÊS: quatro não cabem no quadro vertical a ≥ 25% de altura sem as cabeças se cobrirem)
const POVO_TB = { viz2: [-0.95, 0.45], am2: [0.0, 0.0], mul1: [0.9, 0.55] };   // (relativo a TB0: TRÊS do mesmo povo, já na terra boa)
const TB0 = [PX + 1.0, REB0.z + 4.6];
const AR_V = [HB - 60.5, 0.5], MO_V = [HB - 59.35, 0.75];
// as mãos de Moisés: o CAJADO sempre na ESQUERDA (CAJ de 115, longe do rosto: regra 132); a direita faz os gestos, do lado dela (regras 77/85), o cotovelo baixo (regras 3/4/197)
// [r3 · 1] CURVAR-SE diante do fogo (k 0..1): o corpo inclina para LONGE da sarça (−), o queixo no peito, a cabeça desce e tomba para o mesmo lado (recursos aprovados)
// [r4 · 1] a reverência de TEMOR: o queixo ao peito (queixo + aceno), o tronco inclinado 6° (≤ 12°) e a cabeça DESLOCADA para longe da sarça (nega), sem tombar de lado (cabeca 0)
const CURVA = k => ({ lean: -6 * k, queixo: k, aceno: 34 * k, nega: -18 * k });
const PEITO_M = { ...CAJ, ...ikBaixo(1, 330, 489) };                  // a mão direita DEITADA no meio do peito, ABAIXO da ponta da barba (v ≈ 452: regra 199), a ≥ 2/3 do cinto ao queixo (só em CLOSE: a W13b mede em px da tela)
const TU_M = { ...CAJ, ...ikBaixo(1, 455, 560), concha: 'd' };   /* [r2] a palma a ≥ 5% da sarça (S14) */        // a palma direita para CIMA, estendida para a sarça (à direita na tela: regras 58/75)
const PEDE_M = { ...CAJ, ...ikBaixo(1, 435, 572), concha: 'd' };      // pedindo: a palma para cima, perto do corpo, mais baixa
const MAO_LUZ = { ...CAJ, ...ikBaixo(1, 435, 540), concha: 'd' };     // a mão do SINAL: a palma para cima à frente do peito, do lado dela, longe da barba e do rosto
// COBRIR O ROSTO: o braço direito DA FRENTE (bracoFrente, o recurso aprovado de 066: comer/beber) sobe e a MANGA passa diante do rosto BAIXADO (queixo 1: o rosto desce
//   58 px), a mão na faixa da boca do desenho (u 260–340, v 380–420: a única que a W13b aceita, a do bracoFrente), o cotovelo ABAIXO do ombro (regra 3); os olhos
//   fechados. Nada de pano-domo (a crítica da 112) nem mão na testa (a W13b: mão no contorno da cabeça lê como coçar)
const COBRE_M = { ...CAJ, ...ikBaixo(1, 300, 398), bracoFrente: 'd' };
// o CAMINHO da mão direita até o peito: o cotovelo PARADO junto do corpo (E_D, o mesmo do braço solto e do braço no peito) e o antebraço GIRANDO para dentro e para cima
//   (a reta() levava a mão pelo quadril com o cotovelo aberto: a "mão no quadril" da regra 82)
const E_D = [420, 571];
const ikPerto = (sd, u, v, E) => { const r = [1, -1].map(q => ikRamo(sd, u, v, q)), d = r.map(x => { const c = bracoPos({ ...SOLTO_O, ...x }, sd).cot; return Math.hypot(c[0] - E[0], c[1] - E[1]); }); return d[0] <= d[1] ? r[0] : r[1]; };
function arcoPeito(k, T = [330, 489]) { k = clamp(k); const a0 = Math.atan2(119, 1); let a1 = Math.atan2(T[1] - E_D[1], T[0] - E_D[0]); if (a1 < a0) a1 += 2 * Math.PI;
  /* o setor da VIRILHA (a mão com u < 405 e v > 615: entre 95° e 160°) passa RÁPIDO, em 20% do giro (≤ 3 quadros: regras 82/96) */
  const r95 = 95 * Math.PI / 180, r160 = 160 * Math.PI / 180, a = k < 0.1 ? lerp(a0, r95, k / 0.1) : k < 0.3 ? lerp(r95, r160, (k - 0.1) / 0.2) : lerp(r160, a1, (k - 0.3) / 0.7);
  const L = lerp(119, Math.hypot(T[0] - E_D[0], T[1] - E_D[1]), k); return ikPerto(1, E_D[0] + L * Math.cos(a), E_D[1] + L * Math.sin(a), E_D); }
const peitoM = k => k <= 0 ? { ...CAJ } : { ...CAJ, ...arcoPeito(k) };
// cobrir: o mesmo giro até o peito (até k = 0,8) e daí, RÁPIDO, a mão sobe à frente do rosto (≤ 2 quadros na borda da barba: a W13b)
const cobreM = k => { if (k <= 0) return { ...CAJ }; if (k <= 0.8) return { ...CAJ, ...arcoPeito(k / 0.8), bracoFrente: 'd' };
  const q = (k - 0.8) / 0.2, E = bracoPos({ ...SOLTO_O, ...arcoPeito(1) }, 1).cot; return { ...CAJ, ...ikPerto(1, lerp(330, 300, q), lerp(489, 398, q), E), bracoFrente: 'd' }; };
// Jetro: a palma para cima estendida para Moisés (à direita); Aarão: a palma para cima para quem ouve (à direita, fora do quadro)
const TU_JD = { ...SOLTO_O, ...ikBaixo(1, 520, 560), concha: 'd' };
// a LUZ na MÃO (o sinal): o brilho do pool 'p' ATRÁS do cartão, em volta da mão (regra 13: nunca pintado no cartão; regra 194: a pele não muda de cor), alongado
//   (nunca disco: regra 28) — e os TRAÇOS de luz que vão do fogo até a mão (regra 50: a origem no MESMO quadro, as faíscas chegam antes da mudança)
let _luzMao = null, _luzCaj = null, _faiscas = [];
function luzMao(k, sd, o) { if (o <= 0.01) return; const H0 = maoW(k, sd), P = atras(H0, 0.06), s = cards[k].m.scale.x;
  const a = glowT('p', P.x, P.y, P.z, 0.34 * s, 0.85 * o, 0.56 * s), b = glowT('p', P.x, P.y + 0.02, P.z, 0.55 * s, 0.4 * o, 0.95 * s); for (const m of [a, b]) if (m) m.userData.luzDe = k; _luzMao = { k, sd, o, P: H0, ms: [a, b].filter(Boolean) }; }
// o CAJADO que BRILHA: peças alongadas ao longo do cajado desenhado (ATRÁS do cartão: sai pelas bordas da vara), do pé ao topo
function luzCajado(k, o) { if (o <= 0.01) return; const [A, Bt] = cajadoDoCartao(k), s = cards[k].m.scale.x, ms = [];
  for (let i = 0; i < 5; i++) { const P = atras(A.clone().lerp(Bt, 0.12 + 0.19 * i), 0.05), m = glowT('p', P.x, P.y, P.z, 0.2 * s, 0.7 * o, 0.42 * s); if (m) { m.userData.luzDe = k; ms.push(m); } }
  _luzCaj = { k, o, A, B: Bt, ms }; }
// os TRAÇOS de luz do fogo até o alvo D (mundo): pedaços alongados do pool 'p' andando por uma curva em DIAGONAL (regra 150: nunca na horizontal), cada um na sua fase
function faiscas(t, D, t0, dur, o = 1, n = 9) { const kf = clamp((t - t0) / dur); if (kf <= 0 || o <= 0.01) return; const A = V3(SARCA.x - 0.1, 1.15, SARCA.z + 0.1), M = A.clone().lerp(D, 0.5); M.y = Math.max(A.y, D.y) + 0.35;
  const cv = new THREE.QuadraticBezierCurve3(A, M, D), Rr = camR();
  for (let i = 0; i < n; i++) { const u0 = (i / n + 0.04 * rnd(i * 5.3) + t * 1.1) % 1,   /* (fases IGUALMENTE espaçadas: os traços correm em fluxo contínuo, sem buraco no fim) */ u = kf < 1 ? u0 * kf : 0.7 + 0.29 * u0, env = Math.sin(Math.PI * u) * Math.min(1, (1 - u) * 3);   /* (depois de chegar, os traços correm só o TERÇO final: sempre há luz chegando ao alvo) */ if (u > 0.99) continue; const P = cv.getPointAt(u).addScaledVector(Rr, (rnd(i * 11) - 0.5) * 0.36 * env).add(V3(0, (rnd(i * 13) - 0.5) * 0.24 * env, 0));   /* [r2] os traços espalhados em volta da curva (nunca em fila reta) */
    const m = glowT('p', P.x, P.y, P.z, 0.05, 0.95 * o, 0.16 + 0.08 * rnd(i * 17)); if (m) { _parts.push(['luz', m]); _faiscas.push(m); } }
  return cv; }
// a câmera dos DOIS (Moisés e a sarça no mesmo quadro vertical, separados em PROFUNDIDADE): a câmera fica a d m de Moisés, à altura y + dy; o yaw (em volta dele) é
//   PROCURADO para a sarça cair em xb (NDC, de −1 a 1) com Moisés em xm. O olhar aponta para a altura y
// [r2 · 3] a SARÇA é objeto-chave em todo plano em que aparece: se a moita passaria a < 7% da borda direita, o alvo xb dela RECUA até caber (medido na caixa da tela)
function camDois(Q, d, y = 1.0, fov = 38, dy = 0.3, xm = -0.42, xb = 0.42) { let r = camDois0(Q, d, y, fov, dy, xm, xb);
  for (let i = 0; i < 16; i++) { const m = margemSarca(r); if (m === null || m >= 0.07) break; xb -= 0.07 - m + 0.004; r = camDois0(Q, d, y, fov, dy, xm, xb); }
  return r; }
function margemSarca([p, l, f]) { const P0 = cam.position.clone(), Q0 = cam.quaternion.clone(), f0 = cam.fov, v0 = SARCA_G.visible; cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = f; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  SARCA_G.visible = true; const c = caixaTela([SARCA_G]); SARCA_G.visible = v0; cam.position.copy(P0); cam.quaternion.copy(Q0); cam.fov = f0; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  return c && !c.atras ? 1 - (c.x1 + 1) / 2 : null; }
function camDois0(Q, d, y = 1.0, fov = 38, dy = 0.3, xm = -0.42, xb = 0.42) { const tH = Math.tan(fov * Math.PI / 360) * W / H; let best = null;
  for (let yw = -85; yw <= 30; yw += 0.5) { const C = pos([Q[0], y, Q[1]], yw, d, dy), hm = Math.atan2(Q[0] - C[0], Q[1] - C[2]), hc = hm + Math.atan(xm * tH), hb = Math.atan2(SARCA.x - C[0], SARCA.z - C[2]);
    const nb = -Math.tan(hb - hc) / tH, e = Math.abs(nb - xb); if (!best || e < best.e) best = { e, C, hc }; }
  const { C, hc } = best; return [C, [C[0] + Math.sin(hc) * d, y, C[2] + Math.cos(hc) * d], fov]; }
// [125] estado das regras próprias (zerado a cada quadro no render)
let _sarcaVista = false, _chamados = null, _recua = null, _cobre = null, _aceita = null, _visaoEG = null, _maoPeitoD = null;   // (_maoPeitoD: a mão no peito é a DIREITA, a esquerda segura o cajado)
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
  // ═════════ [125] os PLANOS (tempos CONFERIDOS no áudio: JSON + whisper.cpp + silêncios; ver partes/corrigir_tempos.py e partes/tempos_125.json) ═════════
  HOREB_M.visible = true; PICO_M.visible = false;
  FOGO_S.visible = false; _fogoS = null; SANDALIAS.visible = false; _luzMao = null; _luzCaj = null; _faiscas = [];
  _sarcaVista = false; _chamados = null; _recua = null; _cobre = null; _aceita = null; _visaoEG = null; _maoPeitoD = null;
  const cc = ([p, l, f]) => camAt(p, l, f);
  const ccM = (a, b, A, B) => camMove(t, a, b, A[0], B[0], A[1], B[1], A[2], B[2]);
  const fCo = (a, b) => fala(t, a, b, 'falaConfuso', 'confuso');
  const fAn = (a, b) => fala(t, a, b, 'falaTriste', 'sad');   // (o par com os MESMOS olhos: OLHOS_FALA)
  const DESC = { pesDescalcos: true };   // descalço depois das sandálias (do 12 em diante, no Horeb)
  const sarca = (k = 1, cr = 1, ts = []) => { _sarcaVista = true; fogoSarca(t, k, cr, pulsoF(t, ts)); };
    const M_ = (x, z, p) => { P_('moises', x, z, { e: 'serenoN', ...CAJ, cajado: true, ...p }); if (p.pesDescalcos) sandaliasEm(SAND_P); };   // (descalço = no Horeb depois do 12: as sandálias SEMPRE no chão, no lugar delas)
  if (t < 2.44) {
    // ——— 01 · "moisés tá de boa, só tocando o rebanho": o deserto; Moisés com o cajado no meio do rebanho, tranquilo; a câmera chega devagar ———
    _cena = '01 de boa'; _foco = ['moises']; _alt = 0.25;
    amb('deserto');
    const al = [FL1[0] - 0.55, 0.9, FL1[1] + 0.5]; camMove(t, 0, 2.44, pos(al, 0, 8.4, 1.2), pos(al, 0, 7.9, 1.1), al, al, 40);   // (Moisés à esquerda, o rebanho à direita; no 02 ele está à direita: sem jump cut)
    rebanhoH(t, FL1, 9);
    M_(...M01, { e: 'alegre', look: 0.3 });
  } else if (t < 4.05) {
    // ——— 02 · "do sogro, jetro, no deserto,": a TENDA de Jetro; Jetro (o sogro, idoso) diante dela mostra Moisés e o caminho com a palma para CIMA (regras 58/75);
    //      Moisés, com o cajado, sorri para ele ———
    _cena = '02 jetro'; _foco = ['jetro', 'moises']; _alt = 0.25;
    amb('deserto');
    const al = [(J02[0] + M02[0]) / 2, 0.95, (J02[1] + M02[1]) / 2]; camMove(t, 2.44, 4.05, pos(al, 4, 7.6, 0.3), pos(al, 2, 7.35, 0.3), al, al, 38);
    P_('jetro', ...J02, { e: 'alegre', look: 0.5, ...reta(SOLTO_O, TU_JD, ease(t, 2.75, 3.15)) });
    M_(...M02, { e: 'alegre', look: -0.45 });
  } else if (t < 5.85) {
    // ——— 03 · "vida simples e repetitiva.": Moisés de perto, sereno (as ovelhas, perto demais da câmera, saem do quadro: o corte do rebanho); olha para um lado e para o outro (a rotina) ———
    _cena = '03 simples'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('desertoC');
    closeA(M01, 4.05, 5.85, -10, -7, 3.4, 3.2, 1.3, 34, -0.05);
    rebanhoH(t, FL1, 9);
    M_(...M01, { e: t < 4.5 ? 'alegre' : 'serenoN', look: 0.35 * Math.sin((t - 4.05) * 2.0) });
  } else if (t < 7.50) {
    // ——— 04 · "aí ele chega no horebe e vê": o HOREB grande ao fundo; câmera FIXA; Moisés ENTRA andando pela esquerda com o cajado (para a DIREITA: regra 104) e para; em
    //      "vê" (7,16) vira a cabeça e os olhos para a DIREITA, para onde está a sarça (regra 131) ———
    _cena = '04 horeb'; _foco = ['moises']; _alt = 0.25; _dirKey = 'vai';
    amb('horeb');
    const al = [HB - 6.6, 1.6, 0.8]; camAt(pos(al, 0, 8.6, 0.2), al, 40);
    const q = clamp((t - 5.9) / 1.05), x = lerp(HB - 7.65, HB - 6.0, sm(q) * 0.2 + q * 0.8), anda = q > 0 && q < 1, ko = ease(t, 7.0, 7.4);
    M_(x, 0.9, { e: t < 7.1 ? 'serenoN' : 'perplexo', look: lerp(0.1, 0.6, ko), cabeca: 5 * ko, ...(anda ? passo(t, 6.5) : {}) });
    _partida = { moises: proj(x, 1.0, 0.9)[0] };
    _olhar = { k: 'moises', lado: 1, a: 6.95, b: 7.45 };
  } else if (t < 10.68) {
    // ——— 05 · "uma sarça pegando fogo… só que ela não vira cinza nunca,": [r2 · 6] UM plano só (o 05 e o 06 juntos: nada de jump cut na sarça): a SARÇA diante do
    //      paredão escuro (≥ 25% da altura: regra 8); em "pegando" (7,96) o fogo PEGA no alto dela e cresce em 0,5 s; a câmera dá a volta devagar até o outro lado
    //      (as folhas de baixo e do meio continuam verdes e à vista: nada escurece, nada encolhe) ———
    _cena = '05 sarca'; _foco = []; _alt = 0;
    amb('horeb');
    const al = [SARCA.x, 0.8, SARCA.z]; camMove(t, 7.50, 10.68, pos(al, -8, 4.9, 0.3), pos(al, 12, 5.1, 0.27), al, al, 38);
    sarca(ease(t, 7.9, 8.4));
    _obj = ['sarça', [SARCA_G]]; _objMin = 0.25;
  } else if (t < 13.80) {
    // ——— 07 · "e ele fica tipo 'pera, vou chegar mais perto pra ver qual é'.": Moisés em MV e a sarça ao fundo, à direita; câmera FIXA; "pera" (11,73) com a palma para
    //      cima, sem entender; em "chegar" (12,28) anda até MP, mais perto do fogo ———
    _cena = '07 pera'; _foco = ['moises']; _alt = 0.25;
    amb('horeb'); sarca(1);
    cc(camDois(MP, 8.2, 1.0, 38, 0.35, -0.18, 0.6));   // (ancorada no PONTO DE CHEGADA: ele nunca passa na frente da sarça)
    const q = clamp((t - 12.30) / 1.3), x = lerp(MV[0], MP[0], q), z = lerp(MV[1], MP[1], q), anda = q > 0 && q < 1;
    const kp = ease(t, 11.45, 11.85) * (1 - ease(t, 12.1, 12.45));
    M_(x, z, { e: t < 11.3 ? 'perplexo' : fCo(11.32, 13.6), look: 0.55, cabeca: 4, ...reta(CAJ, PEDE_M, kp), ...(anda ? passo(t, 6.0) : {}) });
    _falam.push('moises');
  } else if (t < 16.22) {
    // ——— 08 · "do nada uma voz chama do meio do fogo:": a sarça de perto: a VOZ = a chama que PULSA (sobe e brilha) a cada palavra; nenhuma figura ———
    _cena = '08 voz'; _foco = []; _alt = 0;
    amb('horeb');
    const al = [SARCA.x, 0.8, SARCA.z]; camMove(t, 13.80, 16.22, pos(al, -18, 5.3, 0.5), pos(al, -16, 5.1, 0.5), al, al, 38);
    sarca(1, 1, [14.59, 14.81, 15.37, 15.82]);
    _obj = ['sarça', [SARCA_G]]; _objMin = 0.25; _chamados = { ts: [14.59, 14.81, 15.82] };
  } else if (t < 17.85) {
    // ——— 09 · "'moisés! moisés!',": Moisés de perto (o momento-título, ≥ 40%), a sarça atrás à direita; a cada "moisés!" (16,35 · 17,10) a chama pulsa; ele se ASSUSTA
    //      (olhos de choque, nada de sorriso) e vira o rosto para o fogo ———
    _cena = '09 chama'; _foco = ['moises']; _alt = 0.30;
    amb('horebC'); sarca(1, 1, [16.35, 17.10]);
    ccM(16.22, 17.85, camDois(MP, 7.0, 1.2, 34, 0.1, -0.43, 0.45), camDois(MP, 6.8, 1.2, 34, 0.1, -0.43, 0.45));   // [r2 · 3] a sarça INTEIRA, a ≥ 5% da borda direita
    const ko = ease(t, 16.35, 16.75);
    M_(...MP, { e: t < 16.4 ? 'perplexo' : 'choque', look: lerp(0.2, 0.6, ko), cabeca: 5 * ko });
    _chamados = { ts: [16.35, 17.10] }; _olhar = { k: 'moises', lado: 1, a: 16.3, b: 16.8 };
  } else if (t < 19.32) {
    // ——— 10 · "e ele: 'tô aqui',": Moisés de frente, de perto; a mão DEITADA no peito, ABAIXO da barba (regras 183/199), responde de olhos ABERTOS e firmes, sem sorriso ———
    _cena = '10 to aqui'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC'); sarca(1);
    closeA(MP, 17.85, 19.32, -14, -11, 3.4, 3.25, 1.35, 34, -0.04);
    const kp = ease(t, 18.3, 18.65) * (1 - ease(t, 19.0, 19.3));   // (a mão no peito no "tô aqui" e de volta ao lado antes do corte: o plano aberto seguinte não tem mão no peito)
    M_(...MP, { e: t < 18.7 ? 'choque' : 'serenoN', look: 0.6, cabeca: 5, ...peitoM(kp) });   // [r3] "tô aqui" na voz do NARRADOR: Moisés responde com o gesto, olhos ABERTOS e serenos, boca fechada (nada de pálpebra a meio nem meio sorriso)
    if (t < 19.0) _maoPeitoD = { k: 'moises', desde: 18.65 };   // [r3] (a checagem da mão no peito volta a valer: tinha caído dentro do comentário)
  } else if (t < 22.08) {
    // ——— 11 · "só que a voz já corta: 'não chega mais,": de lado, os dois no quadro; Moisés dá meio passo para o fogo e, em "não" (20,82), a chama pulsa e ele PARA e se
    //      inclina para trás ———
    _cena = '11 nao chega'; _foco = ['moises']; _alt = 0.25;
    amb('horeb'); sarca(1, 1, [20.12, 20.82, 20.97, 21.30]);
    cc(camDois(MP, 6.7, 1.0, 38, 0.3, -0.43, 0.45));
    const kp = ease(t, 19.5, 19.85) * (1 - ease(t, 19.9, 20.2)), kr = ease(t, 20.85, 21.25);
    const kd = ease(t, 21.85, 22.05);   // [r2 · 4] em "tira" (21,91) ele olha para os PÉS (o insert das sandálias entra em 22,08, antes de "sandálias")
    M_(...MP, { e: t < 20.85 ? 'serenoN' : 'perplexo', look: lerp(0.6, 0.15, kd), cabeca: 4 * (1 - kd), queixo: 0.4 * kd, lean: 3 * kp - 4 * kr });
    sandaliasEm(SAND_P);
    _chamados = { ts: [20.82] };   // (aqui ele só PARA e se inclina: o RECUO de fato é no 12 e no 33)
  } else if (t < 24.20) {
    // ——— 13 · [r2 · 4] "…sandálias, aqui é terra santa…" (entra em 22,08: cobre a palavra "sandálias", 22,17–22,69): o INSERT das sandálias no chão (≥ 10% da altura: regra 27), visto do lado do fogo, baixo; atrás, Moisés DESCALÇO, inteiro (regra 76) ———
    _cena = '13 terra santa'; _foco = []; _alt = 0; _insert = true;
    amb('horebI');
    const C = SAND_P.clone().add(V3(U_S[1] * 1.9, 0.85, -U_S[0] * 1.9));   // de LADO (perpendicular à linha sarça–Moisés): os dois ficam fora do quadro, um de cada lado
    camMove(t, 22.08, 24.20, [C.x, C.y, C.z], [C.x - 0.06 * U_S[1], C.y - 0.03, C.z + 0.06 * U_S[0]], [SAND_P.x, 0.03, SAND_P.z], [SAND_P.x, 0.03, SAND_P.z], 28);
    sandaliasEm(SAND_P); sarca(1);
    M_(...MB, { ...DESC, e: 'perplexo', look: 0.2, queixo: 0.3 });
    _obj = ['sandálias', [SANDALIAS]]; _objMin = 0.10;
  } else if (t < 27.10) {
    // ——— 14 · "eu sou o Deus de abraão, isaque e jacó",": os dois de longe, a sarça grande à direita; a chama pulsa em "Deus" e em cada nome; Moisés escuta, reverente ———
    _cena = '14 deus de abraao'; _foco = ['moises']; _alt = 0.25;
    amb('horeb'); sarca(1, 1, [24.42, 24.88, 25.52, 26.07, 26.57]); sandaliasEm(SAND_P);
    ccM(24.20, 27.10, camDois(MB, 6.6, 1.0, 38, 0.4, -0.45, 0.4), camDois(MB, 6.2, 1.0, 38, 0.4, -0.45, 0.4));
    M_(...MB, { ...DESC, e: 'perplexo', look: 0.55, cabeca: 4 });
    _chamados = { ts: [24.88] };
  } else if (t < 30.85) {
    // ——— 15 · "e moisés cobre o rosto na hora. deus manda a real:" [r4 · 1: o 15 e o 16 viram UM plano] os dois, Moisés à esquerda e a sarça ACESA à direita (o lado
    //      oposto ao rosto); em "cobre" (27,79) ele SE CURVA para a FRENTE em 0,4 s DENTRO do plano: o queixo vai ao peito, o tronco inclina 6° (≤ 12°), a cabeça se
    //      DESLOCA para longe do fogo sem tombar de lado; olhos APERTADOS de temor (nunca o arco de sono) e depois abertos e aflitos, para o chão. O ROSTO continua
    //      desenhado (regra 125), nenhuma mão perto da barba (regra 199); a chama pulsa em "deus" e "real" ———
    _cena = '15 cobre'; _foco = ['moises']; _alt = 0.25;
    amb('horeb'); sarca(1, 1, [29.78, 30.41]); sandaliasEm(SAND_P);
    ccM(27.10, 30.85, camDois(MB, 8.6, 1.0, 38, 0.7, -0.35, 0.42), camDois(MB, 7.6, 1.0, 38, 0.7, -0.35, 0.42));
    const kc = ease(t, 27.85, 28.25);
    M_(...MB, { ...DESC, ...CAJ, ...CURVA(kc), e: t < 27.9 ? 'perplexo' : t < 29.6 ? 'temor' : 'angustia', look: lerp(0.4, -0.7, kc) });
    _cobre = { k: 'moises', palavra: 27.79 };
    _chamados = { ts: [29.78] };
  } else if (t < 32.80) {
    // ——— 17 · [VISÃO: moldura dourada] "viu a aflição do povo no egito,": o Egito: gente CANSADA e TRISTE junto das pilhas de tijolo de barro, as pirâmides ao longe (nada de
    //      chicote, capataz ou dor à mostra); a câmera passa devagar ———
    _cena = '17 egito'; _foco = Object.keys(POVO_EG); _alt = 0.20; parab();
    amb('visao');
    const al = [EG, 0.95, 0.55]; camMove(t, 30.85, 32.80, pos(al, 5, 8.6, 0.6), pos(al, 2, 8.4, 0.6), al, al, 38);
    for (const [k, [x, z]] of Object.entries(POVO_EG)) P_(k, x, z, { e: 'abatido', look: 0, queixo: 0.55 });   // [r2 · 2] TRISTES e abatidos (sobrancelhas de tristeza, as pontas de dentro ALTAS; a cabeça baixa), nada de cara fechada
    _grupo = { nome: 'o povo', ks: Object.keys(POVO_EG), n: 3 }; _visaoEG = 'egito';
  } else if (t < 33.85) {
    // ——— 18 · [VISÃO] "ouviu o clamor,": mais perto de dois deles: em "clamor" (33,39) ERGUEM o rosto para o alto (os olhos firmes, a boca triste: regra 36; as mãos
    //      baixas, nenhuma acima do ombro) ———
    _cena = '18 clamor'; _foco = ['viz2', 'mul1']; _alt = 0.25; parab();
    amb('visaoC');
    const A = POVO_EG.viz2, Bm = POVO_EG.mul1, al = [(A[0] + Bm[0]) / 2, 1.05, (A[1] + Bm[1]) / 2]; camMove(t, 32.80, 33.85, pos(al, -4, 5.9, 0.2), pos(al, -3, 5.7, 0.2), al, al, 38);
    const ku = ease(t, 33.1, 33.5);
    for (const k of ['viz2', 'mul1']) P_(k, ...POVO_EG[k], { e: ku < 0.5 ? 'abatido' : 'angustia', look: 0, queixo: 0.55 * (1 - ku), ergue: 0.5 * ku });   // [r2 · 2] (abatido → angústia: a MESMA família triste)
    _clamor = { k: 'viz2', desde: 33.5 }; _visaoEG = 'clamor';
  } else if (t < 36.20) {
    // ——— 19 · [VISÃO] "vai livrar e levar pra uma terra boa,": a TERRA BOA (o pasto verde de 115, o rebanho, as árvores); três do mesmo povo, agora de cabeça erguida e
    //      sorrindo, olham em volta (a câmera chega devagar) ———
    _cena = '19 terra boa'; _foco = Object.keys(POVO_TB); _alt = 0.25; parab();
    amb('visao');
    const al = [TB0[0] - 0.02, 0.95, TB0[1] + 0.25]; camMove(t, 33.85, 36.20, pos(al, -12, 9.0, 0.6), pos(al, -15, 8.6, 0.6), al, al, 38);
    rebanho(t, 0); REBANHO.forEach(a => a.G.visible = false);   // [r3] sem ovelhas na terra boa: as três que sobravam no quadro ficavam atrás dos ombros (regra 105)
    const ko = ease(t, 34.4, 34.9);
    for (const [k, [x, z]] of Object.entries(POVO_TB)) P_(k, TB0[0] + x, TB0[1] + z, { e: t < 34.3 ? 'angustia' : 'alegre', look: (x < 0 ? 0.3 : x > 0 ? -0.3 : 0.2) * ko, ergue: 0.25 * ko });
    _grupo = { nome: 'o povo', ks: Object.keys(POVO_TB), n: 3 }; _visaoEG = 'terra';
  } else if (t < 37.45) {
    // ——— 20 · "e aí solta a missão:": de volta ao Horeb, Moisés de perto, de pé e de rosto descoberto, vira o olhar para o fogo ———
    _cena = '20 missao'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC'); sarca(1);
    closeA(MB, 36.20, 37.45, 16, 14, 3.4, 3.3, 1.35, 34, -0.04);
    const ko = ease(t, 36.5, 36.9);   // [r2 · 1] SEM o cobre-rosto: ele já está de pé, de rosto descoberto, e olha para o fogo
    M_(...MB, { ...DESC, e: 'serenoN', look: lerp(0.1, 0.5, ko), cabeca: 4 * ko });
  } else if (t < 40.30) {
    // ——— 21 · "'vai, eu te envio a faraó pra tirar meu povo de lá',": os dois; a chama pulsa em "vai", "envio", "faraó", "tirar", "povo"; Moisés, surpreso, escuta ———
    _cena = '21 envio'; _foco = ['moises']; _alt = 0.25;
    amb('horeb'); sarca(1, 1, [37.65, 38.22, 38.52, 39.13, 39.59]); sandaliasEm(SAND_P);
    ccM(37.45, 40.30, camDois(MB, 5.6, 1.0, 38, 0.3, -0.42, 0.45), camDois(MB, 5.3, 1.0, 38, 0.3, -0.42, 0.45));
    M_(...MB, { ...DESC, e: t < 37.75 ? 'serenoN' : 'perplexo', look: 0.55, cabeca: 4 });
    _chamados = { ts: [37.65] };
  } else if (t < 43.15) {
    // ——— 22 · "e moisés, 'quem sou eu pra encarar faraó?'.": Moisés de perto, aflito; a mão DEITADA no peito (abaixo da barba) em "quem sou eu" ———
    _cena = '22 quem sou eu'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC');
    closeA(MB, 40.30, 43.15, -12, -9, 3.4, 3.25, 1.35, 34, -0.04);
    const kp = ease(t, 41.3, 41.75) * (1 - ease(t, 42.75, 43.1));
    M_(...MB, { ...DESC, e: t < 40.7 ? 'perplexo' : t < 41.6 ? 'angustia' : fAn(41.68, 43.0), look: 0.2, ...peitoM(kp) });
    _falam.push('moises'); if (t < 42.75) _maoPeitoD = { k: 'moises', desde: 41.8 };
  } else if (t < 45.40) {
    // ——— 23 · "e deus: 'eu vou estar contigo;": Moisés e a sarça; em "contigo" (44,78) a luz QUENTE chega por TRÁS dos ombros dele (Deus só como luz: regras 13/80) e o rosto
    //      se acalma ———
    _cena = '23 contigo'; _foco = ['moises']; _alt = 0.30; _prot = 'moises';
    amb('horeb'); sarca(1, 1, [43.48, 44.16, 44.78]);
    ccM(43.15, 45.40, camDois(MB, 6.0, 1.2, 36, 0.2, -0.42, 0.5), camDois(MB, 5.8, 1.2, 36, 0.2, -0.42, 0.5));
    const kl = ease(t, 44.5, 45.1);
    M_(...MB, { ...DESC, e: kl < 0.5 ? 'sad' : 'serenoN', look: 0.5, cabeca: 4, });
    // [r3 · 2] sem contraluz no plano dos dois: o quad atrás de Moisés era cortado pelo chão nos pés dele (a borda reta de luz no chão, regra 140)
  } else if (t < 48.45) {
    // ——— 24 · "o sinal é que depois vocês vão servir a Deus nesse monte",": o MONTE Horeb INTEIRO, de longe, o céu acima do pico, a sarça acesa pequena no pé dele;
    //      a câmera chega devagar (o lugar onde o povo vai servir a Deus) ———
    _cena = '24 monte'; _foco = []; _alt = 0;
    amb('horeb'); sarca(1, 1, [45.66, 47.44]); sandaliasEm(SAND_P);
    HOREB_M.visible = false; PICO_M.visible = true; _obj = ['monte', [PICO_M]];   // [r2 · 5] o Horeb INTEIRO de longe: o pico e as duas encostas no quadro, com a sarça acesa PEQUENA no pé (a escala)
    camMove(t, 45.40, 48.45, [HB + 0.4, 2.2, 66], [HB + 0.3, 2.2, 63], [HB + 0.5, 7.4, -34], [HB + 0.5, 7.6, -34], 40);
  } else if (t < 51.30) {
    // ——— 25 · "e quando moisés pergunta 'e se me cobrarem o nome?',": Moisés de perto, com a palma direita para CIMA estendida para o fogo, perguntando ———
    _cena = '25 nome'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC');
    closeA(MB, 48.45, 51.30, 8, 6, 3.6, 3.45, 1.35, 34, -0.04);
    const kp = ease(t, 49.95, 50.4);
    M_(...MB, { ...DESC, e: t < 50.3 ? 'perplexo' : fCo(50.36, 51.16), look: 0.5, cabeca: 3, ...reta(CAJ, TU_M, kp) });
    _falam.push('moises');
  } else if (t < 53.30) {
    // ——— 26 · "vem: 'eu sou o que sou…": a SARÇA de perto: a chama SOBE e brilha forte em cada palavra do nome (sem letra nenhuma: regra 20) ———
    _cena = '26 eu sou'; _foco = []; _alt = 0;
    amb('horeb');
    const al = [SARCA.x, 0.85, SARCA.z]; camMove(t, 51.30, 53.30, pos(al, 4, 5.0, 0.2), pos(al, 2, 4.8, 0.2), al, al, 38);
    sarca(1, 1, [51.94, 52.19, 52.62, 52.75]);
    _obj = ['sarça', [SARCA_G]]; _objMin = 0.25; _chamados = { ts: [52.19] };
  } else if (t < 55.30) {
    // ——— 27 · "diz que EU SOU te enviou".": Moisés escuta, a luz quente atrás dos ombros; em "enviou" (54,64) concorda com a cabeça, a mão no peito ———
    _cena = '27 te enviou'; _foco = ['moises']; _alt = 0.30; _prot = 'moises';
    amb('horeb'); sarca(1, 1, [53.92, 54.07, 54.64]);
    ccM(53.30, 55.30, camDois(MB, 6.0, 1.2, 36, 0.2, -0.42, 0.5), camDois(MB, 5.8, 1.2, 36, 0.2, -0.42, 0.5));
    const kn = Math.sin(Math.PI * clamp((t - 54.6) / 0.5));
    M_(...MB, { ...DESC, e: 'serenoN', look: 0.5, cabeca: 4, queixo: 0.25 * kn });
    // [r3 · 2] sem contraluz no plano dos dois (a borda reta de luz no chão, regra 140)
  } else if (t < 57.30) {
    // ——— 28 · "mesmo assim moisés tenta escapar:": câmera FIXA; Moisés dá dois passos para a ESQUERDA, para longe do fogo, olhando para trás, para a sarça ———
    _cena = '28 escapar'; _foco = ['moises']; _alt = 0.25;
    amb('horeb'); sarca(1); sandaliasEm(SAND_P);
    cc(camDois([MB[0] - 0.45, MB[1]], 8.4, 1.0, 38, 0.35, -0.3, 0.6));
    const q = clamp((t - 55.9) / 1.0), x = lerp(MB[0], MB[0] - 0.9, q), anda = q > 0 && q < 1;
    M_(x, MB[1], { ...DESC, e: t < 55.75 ? 'serenoN' : 'angustia', look: 0.55, cabeca: 4, ...(anda ? passo(t, 6.0) : {}) });
  } else if (t < 60.03) {
    // ——— 29 · "'e se não acreditarem? eu nem sei falar direito',": Moisés de perto, aflito, a palma para cima perto do corpo ———
    _cena = '29 nao sei'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC');
    const Q = [MB[0] - 0.9, MB[1]]; closeA(Q, 57.30, 60.03, 14, 11, 3.4, 3.25, 1.35, 34, -0.04);
    const kp = ease(t, 57.6, 58.05);
    M_(...Q, { ...DESC, e: t < 57.46 ? 'sad' : fAn(57.46, 59.99), look: 0.45, cabeca: 3, ...reta(CAJ, PEDE_M, kp) });
    _falam.push('moises');
  } else if (t < 62.62) {
    // ——— 30 · "e deus dá sinais na mão dele e no cajado,": os dois no quadro; Moisés ergue a mão direita (palma para cima); os TRAÇOS de luz saem do FOGO e chegam à mão
    //      (60,5–61,25): em "mão" (61,34) a mão BRILHA; depois chegam ao cajado: em "cajado" (62,09) o cajado BRILHA (só luz: nada de doença nem serpente) ———
    _cena = '30 sinais'; _foco = ['moises']; _alt = 0.30;
    amb('horeb'); sarca(1, 1, [60.25, 60.59]); sandaliasEm(SAND_P);
    const Q = [MB[0] - 0.9, MB[1]]; cc(camDois(Q, 5.5, 1.15, 38, 0.2, -0.32, 0.45));   // [r2] Moisés mais à esquerda: a palma a ≥ 5% da sarça (S14)
    const kp = ease(t, 60.15, 60.55);
    M_(...Q, { ...DESC, e: t < 60.4 ? 'sad' : t < 61.3 ? 'perplexo' : 'surprised', look: lerp(0.5, 0.2, ease(t, 61.2, 61.5)), ...reta(PEDE_M, MAO_LUZ, kp) });
    faiscas(t, maoW('moises', 1), 60.55, 0.7, 1 - ease(t, 61.3, 61.5));
    luzMao('moises', 1, ease(t, 61.26, 61.46));   // (a luz cresce DEPOIS que os traços chegam: 60,55 + 0,7)
    const [A0, B0] = cajadoDoCartao('moises'); faiscas(t, A0.clone().lerp(B0, 0.7), 61.45, 0.5, 1 - ease(t, 62.1, 62.3), 10);
    luzCajado('moises', ease(t, 61.97, 62.2));
  } else if (t < 64.10) {
    // ——— 31 · "promete ensinar o que dizer,": Moisés de perto, a luz suave atrás dos ombros; a mão do sinal desce e ele concorda devagar ———
    _cena = '31 ensinar'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC');
    const Q = [MB[0] - 0.9, MB[1]]; closeA(Q, 62.62, 64.10, 4, 2, 3.6, 3.5, 1.35, 34, -0.04);
    const kp = ease(t, 62.75, 63.25), kn = Math.sin(Math.PI * clamp((t - 63.4) / 0.5));
    M_(...Q, { ...DESC, e: t < 62.95 ? 'surprised' : 'serenoN', look: 0.4, queixo: 0.22 * kn, ...reta(MAO_LUZ, CAJ, kp) });   // (a mão do sinal desce; ele concorda com a cabeça)
    contraluz('moises', 0.55);
  } else if (t < 66.18) {
    // ——— 32 · "mas quando ele pede pra mandar outra pessoa,": Moisés PEDE, triste, a palma para cima para o fogo ———
    _cena = '32 outra pessoa'; _foco = ['moises']; _alt = 0.30;
    amb('horeb'); sarca(1);
    const Q = [MB[0] - 0.9, MB[1]]; ccM(64.10, 66.18, camDois(Q, 5.7, 1.2, 36, 0.2, -0.40, 0.45), camDois(Q, 5.5, 1.2, 36, 0.2, -0.40, 0.45));   // [r2] a palma a ≥ 5% da sarça (S14)
    const kp = ease(t, 64.3, 64.75);
    M_(...Q, { ...DESC, e: t < 64.5 ? 'serenoN' : t < 64.85 ? 'sad' : fala(t, 64.85, 66.1, 'falaTriste', 'sad'), look: 0.5, cabeca: 3, ...reta(CAJ, TU_M, kp) });
    _falam.push('moises');
  } else if (t < 67.00) {
    // ——— 33 · "deus se irrita": a chama CRESCE um pouco (até 1,3×) e Moisés dá um passo para TRÁS (recua), sem susto exagerado; nada agressivo ———
    _cena = '33 irrita'; _foco = ['moises']; _alt = 0.25;
    amb('horeb'); sandaliasEm(SAND_P);
    const Q = [MB[0] - 0.9, MB[1]], Qr = [Q[0] + 0.35 * U_S[0] - 0.2, Q[1] + 0.35 * U_S[1]];
    cc(camDois(Q, 6.9, 1.0, 38, 0.3, -0.24, 0.47));
    const kg = ease(t, 66.3, 66.7), q = clamp((t - 66.45) / 0.45);   // (o passo LINEAR: ≥ 0,5 m/s em todo quadro do passo)
    sarca(1, 1 + 0.3 * kg);
    M_(lerp(Q[0], Qr[0], q), lerp(Q[1], Qr[1], q), { ...DESC, e: t < 66.4 ? 'sad' : 'perplexo', look: 0.5, cabeca: 3, lean: -3 * sm(q), ...reta(TU_M, CAJ, ease(t, 66.2, 66.55)), ...(q > 0 && q < 1 ? passo(t, 7) : {}) });
    _recua = { k: 'moises', a: 66.6 };
  } else if (t < 69.00) {
    // ——— 34 · [VISÃO: moldura dourada] "e fala que arão vai falar por ele.": AARÃO ao lado de Moisés; Aarão FALA (a palma para cima para quem ouve, à direita) e Moisés,
    //      com o cajado, olha para o irmão e sorri ———
    _cena = '34 arao'; _foco = ['arao', 'moises']; _alt = 0.25; parab();
    amb('visao');
    const al = [(AR_V[0] + MO_V[0]) / 2, 0.95, (AR_V[1] + MO_V[1]) / 2]; camMove(t, 67.00, 69.00, pos(al, 4, 6.2, 0.3), pos(al, 2, 6.0, 0.3), al, al, 38);
    P_('arao', ...AR_V, { e: t < 67.4 ? 'alegre' : fala(t, 67.44, 68.62, 'falaAlegre', 'alegre'), look: 0.3, ...reta(SOLTO_O, TU_JD, ease(t, 67.3, 67.7)) });
    M_(...MO_V, { e: t < 67.4 ? 'perplexo' : 'alegre', look: -0.5, cabeca: -3 });
    _falam.push('arao');
  } else if (t < 72.25) {
    // ——— 35 · "no fim, moisés engole seco e aceita,": Moisés de perto; em "engole" (70,67) o queixo desce e sobe (engolir seco, sério); em "aceita" (71,72) concorda com a
    //      cabeça, a mão no peito e um sorriso leve ———
    _cena = '35 aceita'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC');
    const Q = [MB[0] - 0.9, MB[1]]; closeA(Q, 69.00, 72.25, 6, 3, 3.4, 3.25, 1.35, 34, -0.04);
    const kg = Math.sin(Math.PI * clamp((t - 70.7) / 0.5)), kn = Math.sin(Math.PI * clamp((t - 71.7) / 0.5));
    M_(...Q, { ...DESC, e: t < 69.4 ? 'alegre' : t < 71.6 ? 'angustia' : 'alegre', look: 0.35, queixo: 0.22 * kg + 0.22 * kn, bob: -0.006 * kg });
    _aceita = { k: 'moises', palavra: 71.72 };
  } else if (t < 74.55) {
    // ——— 36 · "porque quando o chamado vem desse jeito…": de longe: Moisés descalço, com o cajado, diante da sarça que arde; a câmera se afasta devagar ———
    _cena = '36 chamado'; _foco = ['moises']; _alt = 0.20;
    amb('horeb'); sarca(1, 1, [73.19]); sandaliasEm(SAND_P);
    const Q = [MB[0] - 0.9, MB[1]]; ccM(72.25, 74.55, camDois(Q, 6.0, 1.0, 38, 0.6, -0.4, 0.42), camDois(Q, 6.8, 1.0, 38, 0.7, -0.4, 0.42));
    M_(...Q, { ...DESC, e: 'alegre', look: 0.55, cabeca: 4 });
  } else {
    // ——— 37 · "não dá pra desver.": Moisés de perto, olhando o fogo, em paz e decidido; a luz quente atrás dos ombros ———
    _cena = '37 desver'; _foco = ['moises']; _alt = 0.40; _prot = 'moises';
    amb('horebC');
    const Q = [MB[0] - 0.9, MB[1]]; closeA(Q, 74.55, DUR, 18, 15, 3.4, 3.25, 1.35, 34, -0.04);
    M_(...Q, { ...DESC, e: 'alegre', look: 0.5, cabeca: 4 });
    contraluz('moises', 0.6);
  }
  // [r2 · 3] a SARÇA é OBJETO-CHAVE em TODO plano em que aparece (inteira e a ≥ 5% das bordas: a AUDIT I11/K1 confere), não só nos planos dela
  brilhoSobParede();   // [r4 · 2 · regra 28] o brilho do fogo fica abaixo da aresta do paredão (a câmera do plano já está posta)
  if (!_obj && SARCA_G.visible) { const c = caixaTela([SARCA_G]); if (c && !c.atras && c.x1 > -1 && c.x0 < 1 && c.y1 > -1 && c.y0 < 1) _obj = ['sarça', [SARCA_G]]; }
  if (MOLDURA.visible) moldura(true);
  if (TESTE) testeQuebra(TESTE, t);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) { for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false); FOGO_S.visible = false; }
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
  auditoria125(res, vis);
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
  if (_obj && Array.isArray(_obj[1])) { const c = caixaTela(_obj[1]); if (c && !c.atras) out.obj = { nome: _obj[0], alt: (c.y1 - c.y0) / 2, x: (c.x0 + c.x1) / 2, y: (c.y0 + c.y1) / 2 }; }   // [125 r2] o objeto-chave entra no corte
  out.sonho = false; return out; }
function jumpCut(A, Bs) { const err = [];
  if (A.obj && Bs.obj && A.obj.nome === Bs.obj.nome) { const a = A.obj, b = Bs.obj, dAlt = Math.abs(b.alt - a.alt) / Math.max(1e-6, Math.max(a.alt, b.alt)), dPos = Math.hypot((b.x - a.x) / 2, (b.y - a.y) / 2);   // [125 r2] o OBJETO-CHAVE no corte
    if (dAlt < 0.15 && dPos < 0.10) err.push(`JUMP CUT do objeto-chave ${a.nome} no corte ${A.cena} → ${Bs.cena} (tamanho ${(dAlt * 100).toFixed(0)}% < 15%, deslocamento ${(dPos * 100).toFixed(0)}% < 10%)`);
    else if (A.cy !== undefined && Bs.cy !== undefined && Math.abs(((Bs.cy - A.cy + 540) % 360) - 180) < 15 && dAlt < 0.15 && dPos < 0.15) err.push(`JUMP CUT do objeto-chave ${a.nome} no corte ${A.cena} → ${Bs.cena} (regra 78: mesmo ângulo, tamanho ${(dAlt * 100).toFixed(0)}% e deslocamento ${(dPos * 100).toFixed(0)}% < 15%)`); }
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
// [125] LUZ DIVINA (o pool 'p': a luz quente atrás dos ombros e os sinais) só nos planos dela, depois do instante em que ela chega: "contigo" (23), "te enviou" (27),
//   os SINAIS (30), "ensinar" (31) e o fim (37); fora deles = ERRO. (O FOGO da sarça são as chamas desenhadas e o brilho QUENTE 'q': conferidos na auditoria125)
const LUZ_PLANOS = [['23', 44.5], ['27', 53.3], ['30', 60.55], ['31', 62.62], ['37', 74.55]];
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
function MOLD_IN() { return MOLDURA.visible ? 0.0444 : 0; }   // [125] medida no render: a linha preta interna termina em x 47 / 1032 (de 1080)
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
  const temParab = cards.pastor.m.visible || OVELHA_P.G.visible || cards.arao.m.visible || !!_visaoEG;   // [125] a VISÃO (o povo do Egito/da terra boa, Aarão) no lugar da parábola
  if (temParab && !MOLDURA.visible) res.caixas.push('VISÃO (o povo do Egito, a terra boa, Aarão) fora da MOLDURA dourada (regra 59)');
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
      const M = [-1, 1].map(sd => bracoPos(po.arms, sd).mao), z = M.map(([u, v]) => v > 615 && Math.abs(u - 300) < 105), A = _virAnt[k + '|' + (f - 1)], id = k + '|' + f;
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
// ═════════ [125] regras próprias desta história (pedido + regras 13/27/28/35/42/50/131/171/199), cada uma com um caso NO LIMITE em testeQuebra (partes/testes.sh) ═════════
const _a125 = { pix: {}, fogoPix: {}, cajPix: {}, recua: {}, ceuPix: {} };
// a luminância média 5 × 5 px em volta de (x, y) da tela (px, y de cima), lida no quadro já desenhado (de 120)
function lumPx(x, y) { const gl = R.getContext(), b = new Uint8Array(4 * 25), px = Math.round(clamp(x, 3, W - 4)), py = Math.round(clamp(H - y, 3, H - 4)); gl.readPixels(px - 2, py - 2, 5, 5, gl.RGBA, gl.UNSIGNED_BYTE, b);
  let s = 0; for (let i = 0; i < b.length; i += 4) s += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; return s / 25; }
// a cor média 5 × 5 px em (x, y)
function rgbPx(x, y) { const gl = R.getContext(), b = new Uint8Array(4 * 25), px = Math.round(clamp(x, 3, W - 4)), py = Math.round(clamp(H - y, 3, H - 4)); gl.readPixels(px - 2, py - 2, 5, 5, gl.RGBA, gl.UNSIGNED_BYTE, b);
  const c = [0, 0, 0]; for (let i = 0; i < b.length; i += 4) { c[0] += b[i]; c[1] += b[i + 1]; c[2] += b[i + 2]; } return c.map(v => v / 25); }
// a chama i na TELA: o miolo (a 40% da altura, no meio: o amarelo claro do desenho), a caixa (px) e se está inteira no quadro
function chamaTela(c) { const G = c.G, s = G.scale, U = V3(0, 1, 0).applyQuaternion(G.quaternion), R0 = V3(1, 0, 0).applyQuaternion(G.quaternion);
  const base = G.position.clone(), h = 1.5 * s.y, w = s.x, pts = [base.clone().addScaledVector(R0, -w / 2), base.clone().addScaledVector(R0, w / 2), base.clone().addScaledVector(U, h).addScaledVector(R0, -w / 2), base.clone().addScaledVector(U, h).addScaledVector(R0, w / 2)].map(SPx);
  const miolo = SPx(base.clone().addScaledVector(U, 0.4 * h));   /* (a 40% da altura: o AMARELO do miolo; a 30% passa o traço escuro entre o laranja e o amarelo do desenho) */ const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return { miolo, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), dentro: pts.every(p => p[2] < 1 && p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H) }; }
// [r2] um ponto do ROSTO (coordenadas da cabeça no desenho) → o pixel do CANVAS do cartão, na pose real (a mesma ordem do toon2: inclinação da cabeça no pescoço,
//   queixo, aceno e a inclinação do corpo)
function rostoNoCanvas(k, u, v) { const po = _pose[k] || {}, c = cards[k], q = Math.min(1, po.queixo || 0), a = (po.cabeca || 0) * Math.PI / 180;
  let x = u - 300, y = v - 430; [x, y] = [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; y = y * (1 - 0.06 * q) + 430 + 58 * q + (po.aceno || 0); x += 300;
  const [U, V] = rotCard(x, y, po.lean || 0); return [Math.floor((U + 100) * c.q), Math.floor(V * c.q)]; }
const corRGB = h => { const x = new THREE.Color(h).getHex(); return [x >> 16 & 255, x >> 8 & 255, x & 255]; };
// a fração da elipse do ROSTO (centro u 300, v 300; semi-eixos 115 × 105: de sobrancelha a boca, sem as orelhas) que está PINTADA da cor da pele no cartão
function peleRosto(k) { const c = cards[k], [r, g, b] = corRGB(ELENCO[k].pele), img = c.g.getImageData(0, 0, c.cv ? c.cv.width : c.g.canvas.width, c.g.canvas.height), w = img.width; let n = 0, p = 0;
  for (let v = 200; v <= 400; v += 6) for (let u = 190; u <= 410; u += 6) { if (((u - 300) / 115) ** 2 + ((v - 300) / 105) ** 2 > 1) continue; const [x, y] = rostoNoCanvas(k, u, v); n++;
    if (x < 0 || y < 0 || x >= w || y >= img.height) continue; const i = (y * w + x) * 4; if (img.data[i + 3] > 200 && Math.abs(img.data[i] - r) <= 18 && Math.abs(img.data[i + 1] - g) <= 18 && Math.abs(img.data[i + 2] - b) <= 18) p++; }
  return n ? p / n : 0; }
// a inclinação das SOBRANCELHAS desenhadas: nos dois olhos (u 260 e 340, v do olho = 285 − 26·ergue), a tinta mais ALTA entre v−55 e v+2 na coluna de DENTRO (±24 do centro)
//   e na de FORA (±56); devolve o MENOR (dentro − fora) dos dois olhos (> 0: a ponta de dentro mais baixa = "V"), ou null se não há tinta nas duas colunas
function sobrancelhaV(k) { const c = cards[k], po = _pose[k] || {}; if (!c || !c.m.visible || po.rostoChao || po.semRosto) return null; const cv = c.g.canvas, img = c.g.getImageData(0, 0, cv.width, cv.height), w = img.width;
  const ey = 285 - 26 * (po.ergue || 0), tinta = (u, v) => { const [x, y] = rostoNoCanvas(k, u, v); if (x < 0 || y < 0 || x >= w || y >= img.height) return false; const i = (y * w + x) * 4; return img.data[i + 3] > 200 && img.data[i] + img.data[i + 1] + img.data[i + 2] < 200; };
  const topo = u => { for (let v = ey - 55; v <= ey + 2; v += 0.5) if (tinta(u, v)) return v; return null; };
  let pior = null; for (const sd of [-1, 1]) { const di = topo(300 + sd * 24), fo = topo(300 + sd * 56); if (di === null || fo === null) return null; const d = di - fo; pior = pior === null ? d : Math.min(pior, d); }
  return pior; }
// [r3] o CENTRO da pele do ROSTO no desenho (os pixels da cor da pele no canvas do cartão, na faixa da cabeça: u 120–480, v 60–520 do cartão; mãos e pés ficam fora)
function centroPele(k) { const c = cards[k], [r, g, b] = corRGB(ELENCO[k].pele), cv = c.g.canvas, img = c.g.getImageData(0, 0, cv.width, cv.height), w = img.width; let n = 0, su = 0, sv = 0;
  for (let v = 60; v <= 520; v += 4) for (let u = 120; u <= 480; u += 4) { const x = Math.floor((u + 100) * c.q), y = Math.floor(v * c.q); if (x >= w || y >= img.height) continue; const i = (y * w + x) * 4;
    if (img.data[i + 3] > 200 && Math.abs(img.data[i] - r) <= 18 && Math.abs(img.data[i + 1] - g) <= 18 && Math.abs(img.data[i + 2] - b) <= 18) { n++; su += u; sv += v; } }
  return n ? [su / n, sv / n, n] : null; }
// [r3 · regra 125] a fração da elipse do ROSTO (a mesma do peleRosto) pintada da cor do CABELO: o "disco da nuca" (cabeça sem rosto) é cabelo em quase tudo
function cabeloRosto(k) { const c = cards[k], D = ELENCO[k]; if (!D.cabelo) return 0; const [r, g, b] = corRGB(D.cabelo), cv = c.g.canvas, img = c.g.getImageData(0, 0, cv.width, cv.height), w = img.width; let n = 0, p = 0;
  for (let v = 200; v <= 400; v += 6) for (let u = 190; u <= 410; u += 6) { if (((u - 300) / 115) ** 2 + ((v - 300) / 105) ** 2 > 1) continue; const [x, y] = rostoNoCanvas(k, u, v); n++;
    if (x < 0 || y < 0 || x >= w || y >= img.height) continue; const i = (y * w + x) * 4; if (img.data[i + 3] > 200 && Math.abs(img.data[i] - r) <= 18 && Math.abs(img.data[i + 1] - g) <= 18 && Math.abs(img.data[i + 2] - b) <= 18) p++; }
  return n ? p / n : 0; }
let NUCA_MAX = 0.6, PELE_V0 = [300, 278.5], BAIXA_MIN = 40, VIRA_MIN = 12, TOMBA_MAX = 4, LEAN_MAX = 12;   // (PELE_V0: medido no desenho de Moisés de pé, olhando o fogo, em 27,5 s e 3,3 s)   // (S15) o máximo de cabelo na elipse do rosto; (S9) o centro da pele do rosto de pé (medido) e o mínimo que ele BAIXA e se VIRA
function auditoria125(res, vis) {
  const f = Math.round(_t * 30), em = n => _cena.startsWith(n), vk = vis.map(([k]) => k);
  const horeb = _sarcaVista || (cards.moises.m.visible && Math.abs(cards.moises.m.position.x - HB) < 20);
  // (S1 · pedido: a sarça NÃO se consome) com o fogo aceso, os 7 tufos de folhas da moita à vista, do tamanho de sempre, e o miolo de cada tufo de BAIXO (os 3 primeiros),
  //   no quadro, VERDE no render (g − max(r, b) ≥ 12): nada vira cinza, nada escurece, nada encolhe
  if (_fogoS && FOGO_S.visible) { const n = SARCA_TUFOS.filter(m => m.visible && Math.abs(m.scale.x - 1.15) < 1e-3 && Math.abs(m.scale.y - 0.92) < 1e-3).length;
    if (!SARCA_G.visible || n < 7) res.caixas.push(`SARÇA CONSUMIDA: ${SARCA_G.visible ? n : 0} de 7 tufos de folhas inteiros com o fogo aceso`);
    if (!_semBrilho) for (const m of SARCA_TUFOS.slice(0, 3)) { const q = SPx(m.getWorldPosition(V3(0, 0, 0))); if (q[2] >= 1 || q[0] < 6 || q[0] > W - 6 || q[1] < 6 || q[1] > H - 6) continue;
      const [r, g, b] = rgbPx(q[0], q[1]); if (g - Math.max(r, b) < 12) { res.caixas.push(`SARÇA CONSUMIDA: o tufo de baixo sem VERDE no render (rgb ${r.toFixed(0)},${g.toFixed(0)},${b.toFixed(0)}: g − max ${(g - Math.max(r, b)).toFixed(0)} < 12)`); break; } } }
  // (S2 · regras 42/50) o FOGO à vista tem CONTRASTE: ao longo do EIXO da chama de cima (25, 35, 50, 60 e 70% da altura), a luminância COM o fogo menos a do MESMO ponto
  //   SEM o fogo (o quadro _semBrilho, que esconde as chamas e os brilhos); a MEDIANA das 5 diferenças ≥ 40 (medida em PIXEL; a mediana porque um ponto pode cair num traço
  //   escuro do desenho da chama, o contorno do miolo, e a chama pequena de longe tem o miolo menor que a amostra de 5 × 5 px)
  if (_fogoS && _fogoS.k >= 0.95) { const T = chamaTela(CHAMAS_S[0]);
    if (T.dentro) { const G = CHAMAS_S[0].G, U = V3(0, 1, 0).applyQuaternion(G.quaternion), ps = [0.25, 0.35, 0.5, 0.6, 0.7].map(h => SPx(G.position.clone().addScaledVector(U, h * 1.5 * G.scale.y)));
      if (_semBrilho) _a125.fogoPix[f] = { x: ps[0][0], y: ps[0][1], l: ps.map(p => lumPx(p[0], p[1])) };
      else { const A = _a125.fogoPix[f]; if (A && Math.abs(A.x - ps[0][0]) < 2 && Math.abs(A.y - ps[0][1]) < 2) { const ds = ps.map((p, i) => lumPx(p[0], p[1]) - A.l[i]).sort((a, b) => a - b), d = ds[2];
        if (d < 40) res.caixas.push(`FOGO com CONTRASTE ${d.toFixed(0)} < 40 de luminância sobre o fundo (regra 42)`); } } } }
  // (S3 · regras 13/42/171) nenhuma CHAMA sobre o contorno DESENHADO de uma cabeça (a caixa da chama a ≥ 2% da largura da elipse da cabeça): chama atrás da cabeça = coroa
  if (_fogoS) for (const [k] of vis) { const E = cabecaTela(k); if (!E || E.q[2] >= 1 || E.px[0] < 0 || E.px[0] > W || E.px[1] < 0 || E.px[1] > H) continue;   // (a cabeça DESENHADA na tela: fora do quadro não há coroa)
    for (const c of CHAMAS_S) { const T = chamaTela(c), cx = clamp(E.px[0], T.x0, T.x1), cy = clamp(E.px[1], T.y0, T.y1), d = foraCabeca(k, cx, cy);
      if (d < 0.02 * W) { res.caixas.push(`CHAMA sobre a cabeça de ${k} (${(d / W * 100).toFixed(1)}% do contorno < 2%: regra 171)`); break; } } }
  // (S4 · regra 28) o brilho do fogo nunca é DISCO: toda peça do pool 'q' do fogo é alongada (altura ≥ 1,6× a largura)
  if (_fogoS) for (const m of _fogoS.gs) if (m.visible && m.scale.y < 1.6 * m.scale.x) { res.caixas.push(`brilho do FOGO em DISCO (altura ${(m.scale.y / m.scale.x).toFixed(2)}× a largura < 1,6: regra 28)`); break; }
  // (S5 · regras 42/13) a LUZ NA MÃO e o CAJADO que brilha: medidos em PIXEL acima da palma (fora da concha desenhada) e ao lado da vara, com − sem os brilhos ≥ 40
  if (_luzMao && _luzMao.o >= 0.9) { const H0 = SPx(_luzMao.P), x = H0[0], y = H0[1] - 2.2 * 26 * pxU('moises');   /* ACIMA da palma (a concha desenhada tem raio 26 e o antebraço segue na horizontal ao lado dela: ao lado, a amostra caía no braço) */
    if (_semBrilho) _a125.pix[f] = { x, y, l: lumPx(x, y) }; else { const A = _a125.pix[f]; if (A && Math.abs(A.x - x) < 2) { const d = lumPx(x, y) - A.l; if (d < 40) res.caixas.push(`LUZ NA MÃO com CONTRASTE ${d.toFixed(0)} < 40 (regra 42)`); } } }
  if (_luzCaj && _luzCaj.o >= 0.9) { const M = SPx(_luzCaj.A.clone().lerp(_luzCaj.B, 0.55)), x = M[0] - 22 * pxU('moises'), y = M[1];
    if (_semBrilho) _a125.cajPix[f] = { x, y, l: lumPx(x, y) }; else { const A = _a125.cajPix[f]; if (A && Math.abs(A.x - x) < 2) { const d = lumPx(x, y) - A.l; if (d < 40) res.caixas.push(`CAJADO que brilha com CONTRASTE ${d.toFixed(0)} < 40 (regra 42)`); } } }
  // (S6 · regra 50) o SINAL: enquanto a luz da mão ou do cajado CRESCE (0 < o < 0,9), a ORIGEM (o fogo, a chama de cima inteira no quadro) está à vista no MESMO quadro e há ≥ 3
  //   traços de luz à vista, um deles a ≤ 6% da largura do alvo (a mão ou o meio do cajado)
  for (const [L, nome, alvo] of [[_luzMao, 'MÃO', () => SPx(_luzMao.P)], [_luzCaj, 'CAJADO', () => SPx(_luzCaj.A.clone().lerp(_luzCaj.B, 0.7))]]) { if (!L || L.o <= 0.01 || L.o >= 0.9) continue;
    if (!(_fogoS && chamaTela(CHAMAS_S[0]).dentro)) res.caixas.push(`SINAL na ${nome} sem a ORIGEM (o fogo) no quadro (regra 50)`);
    const D = alvo(), vs = _faiscas.filter(m => m.visible && m.material.opacity > 0.05), perto = vs.some(m => { const q = SPx(m.position); return Math.hypot(q[0] - D[0], q[1] - D[1]) <= 0.06 * W; });
    if (vs.length < 3 || !perto) res.caixas.push(`SINAL na ${nome} sem os TRAÇOS de luz chegando (${vs.length} à vista${perto ? '' : ', nenhum a ≤ 6% do alvo'}: regra 50)`); }
  // (S7 · pedido "se irrita" sem nada agressivo) a chama cresce no máximo 1,35×; quem recua não tem cara de raiva nem de choque; e RECUA de fato (≥ 0,25 m mais longe da
  //   sarça no fim do plano do que no começo do recuo)
  if (_fogoS && _fogoS.cresce > 1.35) res.caixas.push(`FOGO cresce ${_fogoS.cresce.toFixed(2)}× (> 1,35: "se irrita" sem nada agressivo)`);
  if (_recua && cards[_recua.k].m.visible) { const po = _pose[_recua.k] || {}, P = cards[_recua.k].m.position, d = Math.hypot(P.x - SARCA.x, P.z - SARCA.z), key = _cena;
    if (RAIVA.includes(po.e) || po.e === 'choque' || po.e === 'falaChoque' || po.e === 'panico') { if (_t >= _recua.a) res.caixas.push(`RECUO de ${_recua.k} com cara de ${po.e} (nada de susto exagerado)`); }
    if (Math.abs(_t - _recua.a) < 1 / 60 + 1e-6) _a125.recua[key] = d;
    const fim = CORTES.find(c => c > _t + 1e-6); if (fim !== undefined && fim - _t <= 1 / 30 + 1e-6 && _a125.recua[key] !== undefined && d - _a125.recua[key] < 0.25) res.caixas.push(`RECUA só ${((d - _a125.recua[key]) * 100).toFixed(0)} cm (< 25 cm) da sarça`); }
  // (S8 · pedido + regra 169) "TIRA AS SANDÁLIAS": do insert 13 em diante (t ≥ 22,08), Moisés no Horeb está DESCALÇO e as sandálias 3D ficam no chão, no MESMO lugar (SAND_P), à vista
  //   sempre que o lugar delas cai no quadro (nada some, nada volta para os pés)
  if (_t >= 22.08 && horeb) { if (cards.moises.m.visible && !(_pose.moises || {}).desc) res.caixas.push('MOISÉS CALÇADO de novo depois de tirar as sandálias');
    const q = SPx(V3(SAND_P.x, 0.02, SAND_P.z)); const naTela = q[2] < 1 && q[0] > 0 && q[0] < W && q[1] > 0 && q[1] < H;
    if (naTela && !(SANDALIAS.visible && SANDALIAS.position.distanceTo(SAND_P) < 1e-3)) res.caixas.push('SANDÁLIAS sumiram (ou saíram do lugar) depois de tiradas'); }
  // (S9 · revisão r3 · 1 · regras 125/191/199) "COBRE O ROSTO" = CURVAR-SE, medido no DESENHO: 0,4 s depois de "cobre" e enquanto _cobre vale, o centro da pele do rosto no
  //   canvas do cartão DESCE ≥ BAIXA_MIN px do cartão (contra Moisés de pé) e anda ≥ VIRA_MIN px para o lado OPOSTO ao da sarça na tela; o rosto continua desenhado (a S15 barra o
  //   disco da nuca) e nenhuma mão a menos de 3% (da largura) do contorno da cabeça desenhada (regra 199, sem exceção de faixa)
  if (_cobre && cards[_cobre.k].m.visible && _t >= _cobre.palavra + 0.4) { const k = _cobre.k, c = centroPele(k), qs = proj(SARCA.x, 0.8, SARCA.z), qm = proj(cards[k].m.position.x, 1, cards[k].m.position.z), lado = Math.sign(qs[0] - qm[0]) || 1;
    if (!c) res.caixas.push(`COBRE O ROSTO: o rosto de ${k} sumiu do desenho`); else { const dv = c[1] - PELE_V0[1], vira = (c[0] - PELE_V0[0]) * -lado;
      if (dv < BAIXA_MIN) res.caixas.push(`COBRE O ROSTO: o rosto de ${k} baixa só ${dv.toFixed(0)} px no desenho (< ${BAIXA_MIN}: não se curva)`);
      if (vira < VIRA_MIN) res.caixas.push(`COBRE O ROSTO: o rosto de ${k} anda ${vira.toFixed(0)} px para longe da sarça no desenho (< ${VIRA_MIN}: não se vira)`); }
    // [r4 · 1 · regras 107/162] o TEMOR se lê: a cabeça NÃO tomba de lado (|cabeca| ≤ TOMBA_MAX°: o pescoço deitado no ombro lê como cochilo), o tronco inclina no máximo
    //   LEAN_MAX°, a expressão é da família do medo/aflição ('triste': temor, angústia, medo; nunca sereno, reverente ou sono) e a SARÇA acesa fica no quadro (a causa do temor)
    { const po = _pose[k] || {};
      if (Math.abs(po.cabeca || 0) > TOMBA_MAX) res.caixas.push(`COBRE O ROSTO: a cabeça de ${k} TOMBA de lado ${Math.abs(po.cabeca).toFixed(0)}° (> ${TOMBA_MAX}°: lê como cochilo, regra 162)`);
      if (Math.abs(po.lean || 0) > LEAN_MAX) res.caixas.push(`COBRE O ROSTO: o tronco de ${k} inclina ${Math.abs(po.lean).toFixed(0)}° (> ${LEAN_MAX}°)`);
      if (FAMILIA(po.e) !== 'triste') res.caixas.push(`COBRE O ROSTO sem TEMOR: ${k} com '${po.e}' (olhos de sono ou de paz: regras 107/162)`);
      const cs = SARCA_G.visible && FOGO_S.visible ? caixaTela([SARCA_G]) : null;
      if (!cs || cs.atras || cs.x1 < -1 || cs.x0 > 1 || cs.y1 < -1 || cs.y0 > 1) res.caixas.push(`COBRE O ROSTO sem a SARÇA acesa no quadro${cs ? ` (a caixa dela em x ${cs.x0.toFixed(3)}…${cs.x1.toFixed(3)})` : ''} (o temor sem a causa: regra 107)`); }
    const E = cabecaTela(k), po = _pose[k] || {}; if (E && po.arms) for (const sd of [-1, 1]) { const P = poseCartao(k, ...bracoPos(po.arms, sd).mao), q = proj(P.x, P.y, P.z), x = (q[0] + 1) / 2 * W, y = (1 - q[1]) / 2 * H, d = Math.hypot((x - E.px[0]) / E.ax, (y - E.px[1]) / E.ay);
      if ((d - 1) * Math.min(E.ax, E.ay) < 0.03 * W) res.caixas.push(`COBRE O ROSTO: a mão ${sd > 0 ? 'direita' : 'esquerda'} de ${k} a ${((d - 1) * Math.min(E.ax, E.ay) / W * 100).toFixed(1)}% da cabeça (< 3%: regra 199)`); } }
  // (S15 · revisão r3 · regra 125) o DISCO DA NUCA: em todo cartão à vista, o CABELO ocupa no máximo NUCA_MAX da elipse do rosto no desenho
  for (const k of vk) { if (!ELENCO[k] || !ELENCO[k].cabelo) continue; const f = cabeloRosto(k); if (f > NUCA_MAX) res.caixas.push(`DISCO DA NUCA: o cabelo cobre ${(f * 100).toFixed(0)}% do rosto de ${k} no desenho (> ${(NUCA_MAX * 100).toFixed(0)}%: cabeça sem rosto, regra 125)`); }
  // (S16 · revisão r3 · regra 140) nenhum BRILHO (quad de luz voltado para a câmera) CORTADO pelo CHÃO: o chão (y 0,03) passando por dentro de 90% da meia-altura do quad, à vista,
  //   faz a borda RETA de luz no chão
  for (const tp in POOLS) for (const m of POOLS[tp]) { if (!m.visible || m.material.opacity < 0.05) continue; const h = m.scale.y / 2, d = (m.position.y - 0.03) / h; if (d >= 0.9) continue;
    const q = proj(m.position.x, 0.03, m.position.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) continue;
    res.caixas.push(`BRILHO CORTADO PELO CHÃO (borda reta): um quad '${tp}' com o chão a ${(d * 100).toFixed(0)}% da meia-altura (< 90%: regra 140)`); break; }
  // (S17 · revisão r4 · regra 28) o brilho do fogo nunca aparece no CÉU (o "sol nascendo atrás do paredão"): na faixa logo ACIMA da aresta do paredão (6 a 60 px acima), em
  //   colunas a cada 10 px ao longo da largura de cada quad do brilho, a luminância COM o brilho menos a do quadro SEM o brilho (_semBrilho) não passa de 25
  if (_fogoS && _fogoS.gs && _fogoS.gs.some(Boolean)) { const pts = arestaParede(), am = [];
    for (const m of _fogoS.gs) { if (!m) continue; const c = proj(m.position.x, m.position.y, m.position.z); if (c[2] >= 1) continue; const e = bordaBrilho(m).map(q => q[0]), x0 = Math.min(...e), x1 = Math.max(...e);
      for (let X = (x0 + 1) / 2 * W; X <= (x1 + 1) / 2 * W; X += 10) { if (X < 4 || X > W - 4) continue; const yA = arestaY(pts, X / W * 2 - 1); if (yA === null) continue; const Y = (1 - yA) / 2 * H;
        for (const dy of [6, 15, 30, 60]) if (Y - dy > 4) am.push([X, Y - dy]); } }
    if (_semBrilho) _a125.ceuPix[f] = am.map(([x, y]) => [x, y, lumPx(x, y)]);
    else { const A = _a125.ceuPix[f]; if (A && A.length) { let mx = -999, at = null; for (const [x, y, l] of A) { const d = lumPx(x, y) - l; if (d > mx) { mx = d; at = [x, y]; } }
      if (mx > 25) res.caixas.push(`BRILHO NO CÉU acima do paredão: +${mx.toFixed(0)} de luminância em (${at[0].toFixed(0)}, ${at[1].toFixed(0)}) (> 25: um sol nascendo atrás da rocha, regra 28)`); } } }
  // (S14 · revisão r2) a MÃO de Moisés nunca ENTRA na sarça: com a moita à vista, a mão (direita ou esquerda) na altura da moita fica a ≥ 5% da largura da caixa dela
  if (cards.moises.m.visible && SARCA_G.visible && _pose.moises && _pose.moises.arms) { const c = caixaTela([SARCA_G]);
    if (c && !c.atras) for (const sd of [-1, 1]) { const P = maoW('moises', sd), q = proj(P.x, P.y, P.z); if (q[1] < c.y0 || q[1] > c.y1) continue;
      const gap = (q[0] < c.x0 ? c.x0 - q[0] : q[0] > c.x1 ? q[0] - c.x1 : -1) / 2; if (gap < 0.05) res.caixas.push(`MÃO de moises a ${(gap * 100).toFixed(1)}% da sarça (< 5%: a palma entra no fogo)`); } }
  // (S8b · revisão r2 · 4) na palavra "sandálias" (22,17–22,69) as SANDÁLIAS estão no quadro como objeto-chave (o insert, ≥ 10% da altura pelo _objMin)
  if (_t >= 22.17 && _t < 22.69 && !(_obj && _obj[0] === 'sandálias')) res.caixas.push('a palavra "sandálias" sem as sandálias no quadro (o insert entra depois)');
  // (S13 · regras 4/82/183, a MÃO NO PEITO herdada espelhada para a DIREITA: a esquerda de Moisés segura o cajado) depois de 'desde': a mão direita NO peito (u 235–365,
  //   v 470–540: nunca na gola), a ≥ 2/3 do cinto ao queixo real, DEITADA (sem palma vertical)
  if (_maoPeitoD && _t >= _maoPeitoD.desde && cards[_maoPeitoD.k].m.visible) { const po = _pose[_maoPeitoD.k], [u, v] = bracoPos(po.arms, 1).mao, queixo = 430 + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0), fr = (610 - v) / (610 - queixo);
    if (u < 235 || u > 365 || v < 470 || v > 540) res.caixas.push(`MÃO NO PEITO (direita) de ${_maoPeitoD.k} fora do peito (u ${u.toFixed(0)}, v ${v.toFixed(0)})`);
    if (fr < 2 / 3) res.caixas.push(`MÃO NO PEITO (direita) de ${_maoPeitoD.k} baixa: ${fr.toFixed(2)} da distância do cinto ao queixo (< 2/3)`);
    if (po.palmas) res.caixas.push(`MÃO NO PEITO (direita) de ${_maoPeitoD.k} com a palma VERTICAL (regra 183)`); }
  // (S10 · pedido: a VOZ chama do meio do fogo) em cada palavra de _chamados.ts (±1 quadro) o fogo está aceso, a chama de cima INTEIRA no quadro, e PULSANDO (pulso ≥ 0,5)
  if (_chamados) for (const c of _chamados.ts) if (Math.abs(_t - c - 0.15) < 1 / 60 + 1e-6 && !(_fogoS && _fogoS.k >= 0.95 && _fogoS.pulso >= 0.5 && chamaTela(CHAMAS_S[0]).dentro)) res.caixas.push(`a VOZ em ${c.toFixed(2)} sem o fogo pulsando à vista`);
  // (S11 · pedido: o Egito sem violência nem sofrimento explícito) na VISÃO, ninguém de cara de raiva, choque, pânico ou choro; nenhuma mão acima do ombro
  // (S11b · revisão r2 · 2) as SOBRANCELHAS medidas no DESENHO: em cada olho, a tinta mais alta acima do olho na ponta de DENTRO e na de FORA; a de dentro MAIS BAIXA
  //   que a de fora (≥ 2 px do cartão nos dois olhos) é o "V" de raiva (a cara 'tired' reprovada tinha 3 px)
  if (_visaoEG) for (const k of vk) { const d = sobrancelhaV(k); if (d !== null && d >= 2) res.caixas.push(`VISÃO: ${k} com as sobrancelhas em V no desenho (a ponta de dentro ${d.toFixed(1)} px mais baixa: lê como raiva)`); }
  if (_visaoEG) for (const k of vk) { const po = _pose[k] || {}; if (RAIVA.includes(po.e) || ['choque', 'falaChoque', 'panico', 'chora', 'falaChora', 'grita'].includes(po.e)) res.caixas.push(`VISÃO: ${k} com cara de ${po.e} (sem sofrimento explícito)`);
    if (po.arms) for (const sd of [-1, 1]) if (bracoPos(po.arms, sd).mao[1] < 455) res.caixas.push(`VISÃO: a mão de ${k} acima do ombro`); }
  // (S12 · pedido: Deus nunca figura, a sarça é a única "presença") nenhum cartão a menos de 0,9 m da sarça no chão (ninguém dentro do fogo nem "saindo" dele)
  if (_sarcaVista) for (const [k, c] of vis) { const P = c.m.position; if (Math.hypot(P.x - SARCA.x, P.z - SARCA.z) < 0.9) res.caixas.push(`${k} DENTRO do fogo da sarça (< 0,9 m)`); }
}
const _virAnt = {}, _pernaAnt = {}, _ovMov = {};
const H_W = H / W;
if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 27.791) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [125] um buraco como o reprovado no v102: "cobre" (27,79) sem proteção

// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/125-moises-sarca/partes/testes.sh): os gerais herdados de 120/116/115/110/107 ADAPTADOS aos planos
//   desta história (o close = Moisés no 29 "não sei"; o par = Jetro (à esquerda) e Moisés (à direita) no 02; o outro close de Moisés = o 35; o objeto-chave = a sarça do 06),
//   alguns com o estado forçado (a regra continua viva mesmo sem fonte, moeda, clamor, festa, joelho ou cochicho nesta história), os do REBANHO (de 115, no 01 e no 19)
//   e os NOVOS [125] (a sarça que não se consome, o fogo, a luz na mão e no cajado, o sinal, o "se irrita", as sandálias, o cobrir o rosto, a voz, a visão do Egito e
//   ninguém dentro do fogo), cada um NO LIMITE da regra
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Jp = em('29') ? _pose.moises : null, D1p = em('02') ? _pose.jetro : null, D4p = em('02') ? _pose.moises : null;
  const M1 = [MB[0] - 0.9, MB[1]];   // o lugar de Moisés no close 29
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const desloca = (O, dxPx, dyPx) => { const d = cam.position.distanceTo(O.position), ppm = fPx() / d, U = V3(0, 1, 0).applyQuaternion(cam.quaternion), R = V3(1, 0, 0).applyQuaternion(cam.quaternion); O.position.addScaledVector(R, dxPx / ppm).addScaledVector(U, -dyPx / ppm); O.updateMatrixWorld(); };
  const chao = (nx, ny) => { const q = V3(nx, ny, 0.5).unproject(cam), d = q.sub(cam.position).normalize(), k = -cam.position.y / d.y; return cam.position.clone().addScaledVector(d, k); };
  // (gerais, herdados)
  if (T === 'cortado' && em('29')) { cards.moises.m.position.addScaledVector(camR(), -1.4); cards.moises.m.updateMatrixWorld(); }
  if (T === 'citado' && em('09')) _foco = [];
  if (T === 'antebracoX' && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && Jp && t > 59.0) Object.assign(Jp.arms, ikRamo(1, 430, 560, Math.round(t * 30) % 2 ? 1 : -1));
  if (T === 'piscaChave' && Jp && Math.abs(t - 59.15) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('29')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('35')) { hemi.intensity *= 1 + 4 * ease(t, 70.1, 70.4); key.intensity *= 1 + 4 * ease(t, 70.1, 70.4); }
  if (T === 'brilhoCorte' && em('29')) { hemi.intensity *= 0.12; key.intensity *= 0.12; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }   // (o corte 28 → 29)
  if (T === 'cabecaFora' && em('03')) camAt([M01[0], 0.55, M01[1] + 1.6], [M01[0], 0.35, M01[1] - 1], 40, false);
  if (T === 'palmaVertical' && Jp) { Jp.palmas = 'e'; if (!_falam.includes('moises')) _falam.push('moises'); }
  if (T === 'fatia' && em('02') && cards.moises.m.visible) { _foco = _foco.filter(k => k !== 'moises'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.moises.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('moises', P.x, P.z); }
  if (T === 'maosDadas' && em('02')) { const a = _maos.jetro, b = _maos.moises; if (a && b) { a[1] = V3(a[1].x, 0.85, a[1].z); b[0] = V3(a[1].x + 0.03, 0.85, a[1].z); } }
  if (T === 'maoCabeca' && D4p) { const P = cards.jetro.m.position, R = camR(); const Q = P.clone().addScaledVector(R, 0.75); mv('moises', Q.x, Q.z); Object.assign(D4p.arms, ikRamo(-1, -60, 380, -1)); }
  if (T === 'bracoT' && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('02')) { _grupo = { nome: 'os dois', ks: ['jetro', 'moises'], n: 2 }; cards.moises.m.visible = false; }
  if (T === 'ceuFaixa' && em('24')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('29')) _alt = 0;
  if (T === 'figRosto' && em('02') && cards.moises.m.visible) { _foco = _foco.filter(k => k !== 'moises'); _grupo = null; const P = cards.jetro.m.position, F = cam.position.clone().sub(P).setY(0).normalize(); mv('moises', P.x + 0.05 * camR().x - 0.4 * F.x, P.z + 0.05 * camR().z - 0.4 * F.z); }
  if (T === 'jumpCut' && em('10') && t < 18.3) { const [p, l, f] = camDois(MP, 6.8, 1.2, 34, 0.1, -0.43, 0.45); camAt(p, l, f); }   // a câmera do FIM do 09 no começo do 10
  if (T === 'maoCai' && em('02') && t > 3.6) Object.assign(_pose.moises.arms, ikRamo(1, 440, 380, 1));   // a mão direita ERGUIDA no fim do 02 (no 03 ela está solta)
  if (T === 'poseSalta' && em('29') && t < 57.7) Object.assign(_pose.moises.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));
  if (T === 'surge' && em('02') && t < 3.0 && cards.jetro.m.visible) cards.jetro.m.visible = false;
  if (T === 'citadoEscondido' && em('09')) { const F = rostoCartao('moises'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }   // (o citado do 09: "moisés!" 16,35)
  if (T === 'bracoEnganchado' && D1p && D4p) { const P = cards.jetro.m.position, R = camR(), F = cam.position.clone().sub(P).setY(0).normalize(); mv('moises', P.x + 0.5 * R.x - 0.4 * F.x, P.z + 0.5 * R.z - 0.4 * F.z); Object.assign(D1p.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('jetro', ...bracoPos(D1p.arms, 1).cot), m = uvVis('moises', Cw); Object.assign(D4p.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && Jp && t > 59.7) { _maoPeito = { k: 'moises', desde: 59.6 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  // (S13 · a mão no peito DIREITA, no 10: v 491 (2/3 do cinto ao queixo = 490); u 366 (o peito vai até 365))
  if (T === 'peitoDBaixo' && em('10') && t > 18.8) Object.assign(_pose.moises.arms, ikBaixo(1, 304, 491));
  if (T === 'peitoDFora' && em('10') && t > 18.8) Object.assign(_pose.moises.arms, ikBaixo(1, 366, 484));
  if (T === 'rostoFig' && em('02') && cards.jetro.m.visible) { const F = frente(rostoCartao('jetro'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('02') && cards.jetro.m.visible) cards.jetro.m.material.opacity = 0.5;
  if (T === 'tinge' && em('29') && cards.moises.m.visible) cards.moises.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 59.1, 59.8)));
  if (T === 'tingeCorte' && em('29') && cards.moises.m.visible) cards.moises.m.material.color.set('#7a6a70');   // Moisés muda de cor no corte 28 → 29
  if (T === 'maoBarba' && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('02') && cards.moises.m.visible) { const P = cards.jetro.m.position, R = camR(); mv('moises', P.x + 0.34 * R.x, P.z + 0.34 * R.z - 0.05); }
  if (T === 'rostoTodos' && em('02') && cards.moises.m.visible) { const P = cards.jetro.m.position, F = cam.position.clone().sub(P).setY(0).normalize(); mv('moises', P.x - 0.6 * F.x, P.z - 0.6 * F.z); }
  if (T === 'objCortado' && em('05')) { SARCA_G.position.addScaledVector(camR(), 2.4); SARCA_G.updateMatrixWorld(); }   // o objeto-chave do 06 (a sarça) empurrado para fora
  if (T === 'olhar' && em('04')) { _pose.moises.look = 0; _pose.moises.cabeca = 0; }
  if (T === 'sentado' && em('02')) _pose.jetro.sd = 1;
  if (T === 'figuraLuz' && Jp) Jp.luz = true;
  if (T === 'letra' && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && Jp && t > 59.1) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  if (T === 'gotaAntes' && Jp && t > 58.9) { chuvaTraco(t, 'moises', 59.1, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'darSalta' && em('29') && t > 58.9 && t < 59.2) { MOEDA_LEAD.position.copy(frente(maoW('moises', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('moises', -1), 0.06), palavra: 59.2, desde: 58.8, dono: null, recebe: 'moises' }; }
  if (T === 'receberSemConcha' && Jp && t > 58.9 && t < 59.4) { MOEDA_LEAD.position.copy(frente(maoW('moises', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('moises', -1), 0.06), palavra: 59.2, desde: 58.8, dono: null, recebe: 'moises' }; Jp.concha = null; }
  if (T === 'luzAntes' && em('02')) contraluz('moises', 1);
  if (T === 'bebeVinho' && D1p) { D1p.calice = 'd'; D1p.frente = 'd'; }
  if (T === 'rubor' && D1p) D1p.rubor = 1;
  if (T === 'caliceAlto' && D1p) { D1p.calice = 'd'; Object.assign(D1p.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('02')) _fonte = true;
  if (T === 'jatoLonge' && D1p) { _fonte = true; _beber = { k: 'jetro', desde: 99 }; jatoAte(frente(maoW('jetro', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && D1p) { _fonte = true; _beber = { k: 'jetro', desde: 99 }; jatoAte(frente(maoW('jetro', 1), 0.05), t, false); D1p.concha = null; }
  if (T === 'bebeLonge' && D1p) { _beber = { k: 'jetro', desde: 0 }; POCA_MAO.visible = true; D1p.concha = 'd'; }
  if (T === 'bebeSeco' && D1p) { _beber = { k: 'jetro', desde: 0 }; POCA_MAO.visible = false; D1p.concha = 'd'; }
  if (T === 'gotaRosto' && D1p) _gotasMao = [rostoCartao('jetro')];
  if (T === 'vendMoeda' && D1p && D4p) { _semPreco = { dono: 'jetro', vend: 'moises', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = 'e'; D4p.moedas = 'e'; }
  if (T === 'moedaSome' && D1p && D4p) { _semPreco = { dono: 'jetro', vend: 'moises', desde: 0, ate: 99 }; D1p.moedas = null; D4p.palmas = 'e'; }
  if (T === 'semRecusa' && D1p && D4p) { _semPreco = { dono: 'jetro', vend: 'moises', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = null; }
  if (T === 'naoQueixo' && D4p) { Object.assign(D4p.arms, ikBaixo(-1, 266, 489)); D4p.palmas = 'e'; D4p.palmasK = 0.85; _nao = { k: 'moises', sd: -1 }; }
  if (T === 'cestoCheio' && em('02')) _cestoVazio = { k: 'moises' };
  if (T === 'cestoSorri' && D1p) { _cestoVazio = { k: 'jetro' }; D1p.e = 'alegre'; }
  if (T === 'ouveVira' && D1p) { _ouve = { ks: ['jetro'], desde: 0, alvo: 'moises' }; D1p.look = -0.5; }
  if (T === 'ouveReto' && D1p) { _ouve = { ks: ['jetro'], desde: 0, alvo: 'moises' }; D1p.ergue = 0; D1p.cabeca = 0; }
  if (T === 'almaSem' && em('35')) _alma = { k: 'moises', desde: 0 };
  if (T === 'almaFrente' && em('35')) { _alma = { k: 'moises', desde: 0 }; brilha('moises', 1); GLOWS.forEach(m => { if (m.userData.dono === 'moises' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && Jp) { Jp.paoMordido = true; _come = { k: 'moises', palavra: t }; Object.assign(Jp.arms, ikRamo(1, 404, 560, 1)); Jp.paoMao = 'd'; }
  if (T === 'semMordida' && Jp) { _come = { k: 'moises', palavra: 59.0 }; Jp.paoMordido = false; Jp.paoMao = 'd'; }
  if (T === 'gotasReta' && Jp && t > 58.9) { chuvaTraco(t, 'moises', 59.1, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(M1[0] - 0.4, 1.0 + 0.05 * i, M1[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && D1p) Object.assign(D1p.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('04')) { const x = HB - 6.0 - 0.5 * (1 - clamp((t - 5.9) / 1.05)); mv('moises', x, 0.9); _partida = { moises: proj(x, 1.0, 0.9)[0] }; _entra = null; }   // a entrada encurtada: < 1/3 da largura
  if (T === 'gotaDisco' && Jp && t > 58.9) orbe(V3(M1[0] - 0.8, 2.0, M1[1]), 1);
  if (T === 'bocaAntiga' && D1p) { Object.assign(D1p.arms, ikRamo(1, 400, 440, -1)); D1p.frente = 'd'; D1p.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('02') && t > 3.4) { _come = { k: 'jetro', palavra: 99 }; migalhas(t, 3.4, frente(poseCartao('jetro', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && D1p) { paoOferta('jetro', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'jetro', O: PAO.m }; }
  if (T === 'gola' && Jp && t > 59.7) { _maoPeito = { k: 'moises', desde: 59.6 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, com o estado forçado: ninguém ajoelha nem senta nesta história)
  if (T === 'semSolas' && em('01')) { _pose.moises.aj = 1; _pose.moises.solas = false; _ajoelha = { k: 'moises' }; }
  if (T === 'ajoelhaBaixo' && em('29')) { _pose.moises.aj = 1; _pose.moises.solas = true; }
  if (T === 'ajoelhaSalta' && em('01') && t > 1.0 && t < 1.5) { _pose.moises.aj = Math.round(t * 30) % 2 ? 1 : 0; _pose.moises.solas = true; _ajoelha = { k: 'moises' }; }
  if (T === 'sentadoFrente' && em('29')) _pose.moises.sd = 1;
  if (T === 'bordaV10' && em('02') && cards.jetro.m.visible) { const q = V3(0.92 * -1, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.jetro.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)).addScaledVector(camR(), 0.26); mv('jetro', P.x, P.z); }
  if (T === 'cabeloMao' && em('35')) { Object.assign(_pose.moises.arms, ikBaixo(-1, 164, 432), ikBaixo(1, 436, 432)); _pose.moises.concha = true; }   // as mãos junto da BARBA de Moisés (regra 199)
  if (T === 'maoEncosta' && D1p && D4p) { const P = cards.moises.m.position, R = camR(); mv('jetro', P.x - 0.62 * R.x, P.z - 0.62 * R.z); Object.assign(D1p.arms, ikRamo(1, 660, 560, 1)); }
  if (T === 'arestaPorta' && em('35')) { const Q = [PORTA_C.x + 0.62, CP[1]]; mv('moises', ...Q); closeAt(Q, t, -8, 3.3, 1.2); _fora = true; }   // a quina da PORTA da casa de 115 (que continua no mundo) atrás da cabeça
  if (T === 'arestaTorre' && em('01')) { const Q = [HX - 0.2 + 1.3, -24.5]; mv('moises', ...Q); closeAt(Q, t, 0, 3.3, 1.0); _fora = true; }
  if (T === 'clamorSorri' && em('35')) { _clamor = { k: 'moises', desde: 0 }; _pose.moises.e = 'alegre'; }
  if (T === 'clamorErgue' && em('35')) { _clamor = { k: 'moises', desde: 0 }; Object.assign(_pose.moises.arms, ikRamo(1, 420, 300, 1)); }
  if (T === 'silencioFala' && Jp) { _silencio = { k: 'moises', a: 0, b: 99 }; Jp.e = 'falaCalmo'; }
  if (T === 'empurra' && D1p) { _despacha = { k: 'jetro', desde: 0, ate: 99 }; D1p.palmas = 'e'; }
  if (T === 'feSemSorriso' && Jp) { _fe = { k: 'moises', desde: 0 }; Jp.e = 'serenoN'; Jp.concha = 'e'; }
  if (T === 'jumpCut78' && em('28') && t < 55.75) { const [p, l, f] = camDois(MB, 5.8, 1.2, 36, 0.2, -0.42, 0.5); camAt(p, l, f); }   // a câmera do FIM do 27 no começo do 28: jump cut
  if (T === 'altVisivel' && em('02')) altPara('jetro', 0.24);   // NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('02')) { _grupo = null; _foco = ['jetro']; altPara('moises', 0.24); _pose.moises.e = t > 3.4 ? 'falaAlegre' : 'alegre'; }   // Moisés muda a boca com 24% (no limite)
  if (T === 'bronca' && em('35')) { _semBronca = { k: 'moises', desde: 0 }; _pose.moises.e = 'angry'; }
  if (T === 'festaSemSorriso' && em('02') && t > 3.4) { _festa = { ks: ['jetro', 'moises'], desde: 3.3 }; _pose.moises.e = 'sad'; }
  if (T === 'festaMaoAlta' && em('02') && t > 3.4) { _festa = { ks: ['jetro', 'moises'], desde: 3.3 }; Object.assign(_pose.moises.arms, ikBaixo(1, 470, 454)); }   // NO LIMITE: a mão em v 454 (o ombro é 455)
  if (T === 'semGracaSorri' && em('02')) { _semGraca = { ks: ['jetro', 'moises'], desde: 0 }; _pose.jetro.e = 'alegre'; }
  if (T === 'semGracaErgue' && em('02')) { _semGraca = { ks: ['jetro', 'moises'], desde: 0 }; _pose.moises.queixo = 0; }
  if (T === 'arrependeTriste' && em('35') && t > 70.3) { _arrepende = { k: 'moises', a: 70.0, b: 70.3 }; _pose.moises.e = 'sad'; }
  if (T === 'arrependeAntes' && em('35') && t < 70.0) { _arrepende = { k: 'moises', a: 70.0, b: 70.3 }; _pose.moises.queixo = 0; }
  const vaoPara2 = (a, b, alvo) => { for (let i = 0; i < 4; i++) { const v = vaoCabecas(a, b), ppm = fPx() / cam.position.distanceTo(cards[b].m.position), s = SPx(cards[b].m.position)[0] > SPx(cards[a].m.position)[0] ? 1 : -1, P = cards[b].m.position.clone().addScaledVector(camR(), s * (alvo * W - v) / ppm); mv(b, P.x, P.z); } };
  if (T === 'cochichoEncosta' && em('02')) { _cochicha = { ks: ['jetro', 'moises'], desde: 0 }; vaoPara2('jetro', 'moises', 0.019); }   // NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('02')) { _cochicha = { ks: ['jetro', 'moises'], desde: 0 }; vaoPara2('jetro', 'moises', 0.053); }   // 5,3% (> 5%)
  if (T === 'molduraFora' && em('29')) MOLDURA.visible = true;
  if (T === 'portaFatiada' && em('19')) { const [x, z] = PORTA_P; camAt([x, 1.2, z + 4.0], [x + 0.72, 1.0, z], 38); }   // a porta do curral de 115 (no pasto da visão) cruzando a borda esquerda
  if (T === 'virilha' && Jp && t > 58.89 && t < 59.01) Object.assign(Jp.arms, ikRamo(1, 404, 616, 1));   // 4 quadros (o limite é 3)
  if (T === 'virilhaJuntas' && Jp && t > 58.89 && t < 58.94) Object.assign(Jp.arms, ikRamo(-1, 250, 640, -1), ikRamo(1, 359, 640, 1));
  if (T === 'virilha02' && D4p && t > 3.39 && t < 3.51) Object.assign(D4p.arms, ikRamo(1, 404, 616, 1));   // no par (outro plano): 4 quadros
  if (T === 'pupilaAlta' && Jp) Jp.cima = 0.31;
  if (T === 'luzCeuAntes' && em('29')) { const B = atras(poseCartao('moises', 330, -560), 2.0); glowT('p', B.x, B.y, B.z, 5.5, 0.4, 3.0); }   // a luz do alto ANTES do instante do plano (LUZ_PLANOS: o 30 em 60,55)
  // (o REBANHO, de 115: no 01 o bolo de Jetro; no 19 o rebanho do pasto da visão, dentro da moldura)
  if (T === 'rebanhoReta' && em('01')) { const v = REBANHO.filter(a => a.G.visible).slice(0, 4), O = chao(-0.45, -0.55), R = camR(); v.forEach((a, i) => { const P = O.clone().addScaledVector(R, 0.42 * i); a.G.position.set(P.x, a.G.position.y, P.z); a.G.rotation.y = Math.atan2(-R.z, R.x); a.G.updateMatrixWorld(true); }); }
  if (T === 'rebanhoCurva' && em('01')) { const v = REBANHO.filter(a => a.G.visible).slice(0, 3), O = chao(0, -0.5), R = camR(), F = V3(-R.z, 0, R.x), ry0 = Math.atan2(-R.z, R.x); v.forEach((a, i) => { const th = -0.25 + 0.25 * i, P = O.clone().addScaledVector(R, 1.6 * Math.sin(th)).addScaledVector(F, 1.6 * (1 - Math.cos(th))); a.G.position.set(P.x, a.G.position.y, P.z); a.G.rotation.y = ry0 - th; a.G.updateMatrixWorld(true); }); }
  if (T === 'rebanhoColuna' && em('01')) { const v = REBANHO.filter(a => a.G.visible).slice(0, 4), R = camR(), F = V3(-R.z, 0, R.x), O = chao(-0.3, -0.35);
    for (let pass = 0; pass < 2; pass++) { const q = REBANHO.filter(a => a.G.visible).map(a => SPx(a.G.position)), nn = q.map((a, i) => Math.min(...q.filter((_, j) => j !== i).map(b => Math.hypot(a[0] - b[0], a[1] - b[1])))).sort((a, b) => a - b), tip = nn[Math.floor(nn.length / 2)];
      v.forEach((a, i) => { const P = O.clone().addScaledVector(F, -0.9 * i); a.G.position.set(P.x, a.G.position.y, P.z); a.G.rotation.y = i * Math.PI / 2; a.G.updateMatrixWorld(true); });
      const B = v[1].G, ppm = fPx() / cam.position.distanceTo(B.position); B.position.addScaledVector(R, 0.18 * tip / ppm); B.updateMatrixWorld(true); } }
  if (T === 'rebanhoLinha3' && em('01')) { const v = REBANHO.filter(a => a.G.visible).slice(0, 3), O = chao(-0.45, -0.55), R = camR(); [0, 0.42, 0.42 * 2.14].forEach((x, i) => { const P = O.clone().addScaledVector(R, x), a = v[i]; a.G.position.set(P.x, a.G.position.y, P.z); a.G.rotation.y = i * 2 * Math.PI / 3; a.G.updateMatrixWorld(true); }); }
  // (a MOLDURA: o limite de 5% conta da borda INTERNA medida no render, MOLD_IN = 0,0444) Aarão a 4,9% dela no 34; a pilha de tijolos como objeto-chave a 4,9% no 17
  const contX = k => { const c = cards[k], q = c.q; let x0 = 1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { const P = doCartao(k, i / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] < 1) x0 = Math.min(x0, (r[0] + 1) / 2); break; } } return x0; };
  const bordaPara = (k, alvo) => { for (let i = 0; i < 3; i++) { const ppm = fPx() / cam.position.distanceTo(cards[k].m.position), P = cards[k].m.position.clone().addScaledVector(camR(), (alvo - contX(k)) * W / ppm); mv(k, P.x, P.z); } };
  if (T === 'bordaMoldura' && em('34') && cards.arao.m.visible) bordaPara('arao', MOLD_IN() + 0.049);
  if (T === 'objChaveMoldura' && em('17')) { const O = PILHAS[2]; _obj = ['pilha', [O]]; for (let i = 0; i < 3; i++) { const c = caixaTela([O]); if (!c) break; const ppm = fPx() / cam.position.distanceTo(new THREE.Box3().setFromObject(O).getCenter(V3(0, 0, 0))); O.position.addScaledVector(camR(), -((c.x0 + 1) / 2 - (MOLD_IN() + 0.049)) * W / ppm); O.updateMatrixWorld(true); } }
  if (T === 'rebanhoMoldura' && em('19')) { REBANHO[8].G.visible = true; const a = REBANHO.find(a => a.G.visible);   /* [r3] o 19 ficou sem ovelhas: o caso mostra uma */ if (a) { const b = new THREE.Box3().setFromObject(a.G), q = proj(b.min.x, b.min.y, b.max.z), ppm = fPx() / cam.position.distanceTo(a.G.position), dx = ((q[0] + 1) / 2 - (MOLD_IN() + 0.049)) * W / ppm; a.G.position.addScaledVector(camR(), -dx); a.G.updateMatrixWorld(true); } }   // NO LIMITE: 4,9% da borda INTERNA (medida no render: MOLD_IN 0,0444)

  // ═════════ [125] os casos NOVOS, NO LIMITE ═════════
  // S1 · a sarça se consome: 6 de 7 tufos (um some); o tufo de baixo ACINZENTADO até g − max(r, b) = 11 no render (o limite é 12)
  if (T === 'tufoSome' && em('05')) SARCA_TUFOS[6].visible = false;
  if (T === 'tufoCinza' && em('05')) SARCA_TUFOS[0].material.color.set(TUFO_CINZA);
  // S2 · o fogo com contraste 39 (o limite é 40): as chamas e o brilho mais transparentes
  if (T === 'fogoFraco' && em('05')) { CHAMAS_S.forEach(c => { c.G.material.transparent = true; c.G.material.opacity = FOGO_FRACO; }); if (_fogoS) _fogoS.gs.forEach(m => { m.material.opacity *= FOGO_FRACO; }); }   // (as chamas E o brilho quente atrás delas)
  // S3 · uma chama a 1,9% do contorno desenhado da cabeça de Moisés (o limite é 2%): Moisés empurrado para o lado do fogo no close 09
  if (T === 'chamaCabeca' && em('09')) for (let i = 0; i < 6; i++) { const E = cabecaTela('moises'); if (!E) break; let dm = 1e9, lado = 1;
    for (const c of CHAMAS_S) { const T2 = chamaTela(c), cx = clamp(E.px[0], T2.x0, T2.x1), cy = clamp(E.px[1], T2.y0, T2.y1), d = foraCabeca('moises', cx, cy); if (d < dm) { dm = d; lado = cx > E.px[0] ? 1 : -1; } }
    const ppm = fPx() / cam.position.distanceTo(cards.moises.m.position); cards.moises.m.position.addScaledVector(camR(), lado * (dm - 0.019 * W) / ppm); cards.moises.m.updateMatrixWorld(); }
  // S4 · um brilho do fogo com altura 1,59× a largura (o limite é 1,6)
  if (T === 'fogoDisco' && em('05') && _fogoS) { const m = _fogoS.gs[0]; if (m) m.scale.y = 1.59 * m.scale.x; }
  // S5 · a luz na mão / o cajado com contraste 39 (o limite é 40)
  if (T === 'maoFraca' && em('30') && _luzMao) _luzMao.ms.forEach(m => { m.material.opacity *= MAO_FRACA; });
  if (T === 'cajFraco' && em('30') && _luzCaj) _luzCaj.ms.forEach(m => { m.material.opacity *= CAJ_FRACO; });
  // S6 · o sinal: a chama de cima 2 px FORA do quadro enquanto a luz da mão cresce; só 2 traços à vista; o traço mais perto a 6,1% do alvo (o limite é 6%)
  if (T === 'sinalSemOrigem' && em('30') && _luzMao && _luzMao.o > 0.01 && _luzMao.o < 0.9) for (let i = 0; i < 3; i++) { const T2 = chamaTela(CHAMAS_S[0]); desloca(CHAMAS_S[0].G, 0, -(T2.y0 + 2)); }
  if (T === 'sinalDois' && em('30') && _luzMao && _luzMao.o > 0.01 && _luzMao.o < 0.9) _faiscas.filter(m => m.visible && m.material.opacity > 0.05).slice(2).forEach(m => { m.visible = false; });
  if (T === 'sinalLonge' && em('30') && _luzMao && _luzMao.o > 0.01 && _luzMao.o < 0.9) for (let i = 0; i < 4; i++) { const D = SPx(_luzMao.P), vs = _faiscas.filter(m => m.visible && m.material.opacity > 0.05); if (!vs.length) break;
    const ds = vs.map(m => { const q = SPx(m.position); return Math.hypot(q[0] - D[0], q[1] - D[1]); }), dn = Math.min(...ds); vs.forEach(m => desloca(m, -(0.061 * W - dn), 0)); }
  // S7 · "se irrita": o fogo cresce 1,36× (o limite é 1,35); o recuo com cara de raiva; o recuo de só 24 cm (o limite é 25)
  if (T === 'cresceDemais' && em('33') && _fogoS && t > 66.7) _fogoS.cresce = 1.36;
  if (T === 'recuaRaiva' && em('33') && t >= 66.6) _pose.moises.e = 'angry';
  if (T === 'recuaCurto' && em('33')) { const Q = [MB[0] - 0.9, MB[1]], n = V3(Q[0] - SARCA.x, 0, Q[1] - SARCA.z).normalize(), q = clamp((t - 66.6) / 0.33); mv('moises', Q[0] + n.x * 0.24 * sm(q), Q[1] + n.z * 0.24 * sm(q)); }   // (a medida começa em _recua.a = 66,6)
  // S8 · Moisés calçado de novo no 14; as sandálias 1,1 mm fora do lugar (o limite é 1 mm)
  if (T === 'calcado' && em('14')) _pose.moises.desc = false;
  if (T === 'sandaliaMove' && em('14')) { SANDALIAS.position.x += 0.0011; SANDALIAS.updateMatrixWorld(true); }
  // S9 · cobrir o rosto com a mão em v 421 (o limite da frente do rosto é 420); o queixo 0,79 (o limite é 0,8)
  // S10 · no "moisés!" (16,35) o pulso do fogo a 0,49 (o limite é 0,5)
  if (T === 'chamadoFraco' && em('09') && _fogoS && Math.abs(t - 16.5) < 0.05) _fogoS.pulso = 0.49;
  // S11 · a visão do Egito: um rosto de raiva; uma mão em v 454 (o ombro é 455)
  if (T === 'visaoRaiva' && em('17')) _pose.pub2.e = 'angry';
  if (T === 'visaoMaoAlta' && em('17')) Object.assign(_pose.pub2.arms, ikBaixo(1, 470, 454));
  // S12 · Moisés a 0,89 m da sarça (o limite é 0,9)
  if (T === 'dentroFogo' && em('11')) mv('moises', SARCA.x + 0.89 * U_S[0], SARCA.z + 0.89 * U_S[1]);
  // ——— [r2] casos novos da revisão 1 (cada um PRECISA falhar) ———
  const corDe = k => cards[k].m.material.color.getHex();
  // S9 · o "cobre o rosto" REPROVADO (o punho na ponta da barba, os olhos fechados, nada coberto): medido no desenho, 70% do rosto à mostra
  if (T === 'maoQueixo' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'temor', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: -0.5, ...CURVA(1), ...cobreM(1) }, corDe('moises'));
  // [r3] S9 · curvar-se POUCO (o rosto baixa < 40 px no desenho) e curvar-se PARA a sarça (o rosto anda para o lado do fogo); S15 · o DISCO DA NUCA (rostoChao, o reprovado
  //   da rodada 2) e o disco no LIMITE (cabelo pintado no canvas até passar de 60% da elipse do rosto)
  if (T === 'curvaRasa' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'temor', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: -0.7, ...CURVA(CURVA_RASA) }, corDe('moises'));
  if (T === 'curvaSarca' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'temor', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: 0.7, ...CURVA(1), lean: 6, nega: 18 }, corDe('moises'));
  if (T === 'viraPouco' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'temor', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: -0.7, ...CURVA(1), lean: 0, nega: VIRA_NEGA }, corDe('moises'));
  // [r4 · 1] o temor que não se lê: a cabeça TOMBADA de lado 5° (> 4°), o tronco a 13° (> 12°), olhos de sono ('reverente') e a sarça logo FORA do quadro (o close antigo, no limite)
  if (T === 'cobreTomba' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'temor', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: -0.7, ...CURVA(1), cabeca: -5 }, corDe('moises'));
  if (T === 'cobreInclina' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'temor', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: -0.7, ...CURVA(1), lean: -13 }, corDe('moises'));
  if (T === 'cobreSono' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'reverente', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: -0.7, ...CURVA(1) }, corDe('moises'));
  if (T === 'cobreSemSarca' && em('15')) { const r = camDois0(MB, 8.6, 1.0, 38, 0.7, -0.35, SEM_SARCA_XB); cam.position.set(...r[0]); cam.up.set(0, 1, 0); cam.lookAt(...r[1]); cam.fov = r[2]; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
  if (T === 'nucaDisco' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'serenoN', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: -0.6, cabeca: -9, aceno: 50, queixo: 1, rostoChao: true }, corDe('moises'));
  if (T === 'nucaLimite' && em('15') && t > 28.2) { const g = cards.moises.g, cv = g.canvas, [r, gg, b] = corRGB(ELENCO.moises.cabelo);   // (putImageData: sem o clip que o desenho deixa no contexto)
    for (let v = 195; v <= 405 && cabeloRosto('moises') <= NUCA_MAX; v += 3) { const img = g.getImageData(0, 0, cv.width, cv.height);
      for (let u = 185; u <= 415; u += 3) { if (((u - 300) / 115) ** 2 + ((v - 300) / 105) ** 2 > 1.05) continue; const [x, y] = rostoNoCanvas('moises', u, v);
        for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= cv.width || Y >= cv.height) continue; const i = (Y * cv.width + X) * 4; img.data[i] = r; img.data[i + 1] = gg; img.data[i + 2] = b; img.data[i + 3] = 255; } }
      g.putImageData(img, 0, 0); } }
  // S16 · um quad de luz com o chão a 89% da meia-altura (a borda reta de luz no chão reprovada; o limite é 90%)
  // [r4 · 2] S17: o brilho do fogo passa da aresta do paredão por pouco (a folga negativa: a elipse do brilho entra no céu) → "BRILHO NO CÉU" com a diferença logo acima de 25
  if (T === 'brilhoCeu') TETO_BRILHO = TETO_CEU;
  if (T === 'bordaDura' && em('23')) { const P = cards.moises.m.position; glowT('p', P.x, 0.03 + 0.89 * 1.5, P.z - 0.35, 1.9, 0.3, 3.0); }
  // S11b · a cara 'tired' reprovada (as pálpebras pesadas em V): medida no desenho
  if (T === 'sobrancelhaV' && em('17')) for (const [k, [x, z]] of Object.entries(POVO_EG)) pessoa(k, x, z, { e: 'tired', blink: false, look: 0, queixo: 0.55, ...SOLTO_O }, corDe(k));
  // S14 · a palma ENTRANDO na sarça (o 32 reprovado)
  if (T === 'maoNaSarca' && em('32')) Object.assign(_pose.moises.arms, ikBaixo(1, MAO_SARCA_U, 560));
  // S8b · o insert entrando DEPOIS da palavra "sandálias" (o corte antigo, 22,75)
  if (T === 'sandaliaTarde' && em('13') && t < 22.75) _obj = null;
  // I11/K1 · a sarça cortada pela borda direita no 09 (a câmera reprovada)
  if (T === 'sarcaCortada' && em('09')) { const [p, l, f] = camDois0(MP, 5.3, 1.3, 34, 0.0, -0.33, 0.62); camAt(p, l, f); }
  // K1 · o monte cortado nas duas bordas (a câmera reprovada do 24, do pé do monte)
  if (T === 'monteCortado' && em('24')) camAt([HB - 0.9, 1.25, -10.3], [HB, 5.9, -34], 44);
  // JC · um corte no MEIO do plano da sarça (o 05 → 06 reprovado: a mesma sarça, mesmo ângulo, quase do mesmo tamanho)
  if (T === 'jumpCutObj') { if (!CORTES.includes(9.2)) { CORTES.push(9.2); CORTES.sort((a, b) => a - b); } if (em('05') && t >= 9.2) _cena = '06 corte falso'; }
}
let TUFO_CINZA = '#6a8459', FOGO_FRACO = 0.184, MAO_FRACA = 0.19, CAJ_FRACO = 0.55, MAO_SARCA_U = 461, CURVA_RASA = 0.38, VIRA_NEGA = -11, SEM_SARCA_XB = 1.36, TETO_CEU = -0.022;   // (os valores NO LIMITE, medidos no render: partes/testes.sh)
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

if (TESTE) window.__ev = s => eval(s);   // [110] só para depurar (node ev.mjs … dbg)
