// 103 · Romanos 8:28–30 — "todas as coisas cooperam para o bem dos que amam a Deus; os que conheceu, predestinou, chamou, justificou e glorificou"
//   (narração 100_carta-de-sao-paulo-aos-romanos-8-28-30.mp3, 53,68 s; a última palavra termina em 53,76) — estilo Cartoon 3D. Entrega: video/v104.
// Sem texto, letras ou números (a CARTA de Paulo é o rolo EM BRANCO de 076). Nada de violência, nada sensual. Deus só como LUZ, sempre ATRÁS do cartão (regra 13),
//   nunca disco (regra 28), nunca tingindo a pessoa (regra 194: a cor do cartão é constante; a luz é brilho atrás).
//   PAULO (manto vinho de 071/076) no quarto, à noite, com a carta aberta; a GALERA de Roma na rua à noite: oram juntos ("fé") e a CHUVA cai ("dias difíceis"),
//   eles abrem as mãos sem entender. "Tudo coopera pro bem" = na moldura dourada (metáfora, regra 59): a CHUVA cai na mudinha e, quando a nuvem sai, a luz quente
//   chega e a planta CRESCE e FLORESCE — a chuva (o ruim) e a luz (o bom) juntas fazem o bem. "Conheceu → destinou": a coluna de luz acha o FIEL no escuro; ao lado
//   de JESUS ele copia o gesto dele ("parecido com o Filho"); Jesus na frente de MUITOS IRMÃOS. "Encaixando as peças": quatro BLOCOS de pedra sobem do chão e formam
//   uma ESCADA; "predestinou, chamou, justificou, glorificou" = o MESMO fiel sobe degrau por degrau e o BRILHO ATRÁS dele cresce a cada passo (sem mudar a cor);
//   no alto, "glorificou" = a coluna desce, ele abre os braços. "Até o caos não tá solto, tá sendo puxado" = na rua, as gotas da chuva rodopiam acima de todos e são
//   PUXADAS para o alto num fio dourado.
// Base: 098-romanos8-26 (aprovada, mesma carta: infraestrutura, a mão no peito PEITO_C aprovada, o pulso redondo, a auditoria inteira com o contorno desenhado
//   da cabeça e a cor do rosto constante) + da 101-reis3-salomao (a mais nova): W11 (luz PRESA ao cartão neste quadro), W12 (mão no meio com o cotovelo para fora,
//   regra 197), a FAMÍLIA da expressão no corte (regra 81) e todo efeito preso a um cartão posto DEPOIS do cartão, no fim do render(t) (regra 198: `depois()`).
//   + o bloco [103]: degraus (cartão em cima do degrau, nunca dentro; parada só no patamar), o brilho atrás que só cresce degrau a degrau, a planta que cresce
//   ≥ 15% da altura, a chuva e o caos longe dos rostos, Deus só luz, nada de letra. Casos que PRECISAM falhar: testeQuebra() (?teste=…), em scratchpad/103/testes.sh.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 54.48;   // áudio (53,68) + respiro de 0,8 s do render.sh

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
const POOLS = { q: mkPool(70, [255, 214, 140]), b: mkPool(70, [236, 244, 255]), p: mkPool(14, [255, 236, 170]), e: mkPool(40, [214, 232, 255]) };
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
// ═════════ [098] LUGARES (distantes no mundo: um chão nunca invade o outro) ═════════
//   O QUINTAL x = 0 (à noite: a casa caiada em tom de ocre, a porta de madeira, a janelinha, o BANCO de pedra encostado na parede, a oliveira à esquerda)
//   · A RUA x = −200 (uma fachada CONTÍNUA com três portas, sem juntas verticais atrás das cabeças: os três "santos", cada um diante da sua porta)
const FX = 0, HX = 200, RX = -200;
const CX = -900, SX = -900, PX = -900, BX = -900;   // (lugares da 088 que não existem aqui: longe e vazios, só para o código herdado)
function elipG(rx, ry, rz, ws = 18, hs = 12) { const g = new THREE.SphereGeometry(1, ws, hs); g.scale(rx, ry, rz); return g; }
const pisoTx = (cor, linha, rep) => textura(cor, g => { g.strokeStyle = linha; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,250,235' : '120,90,60'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }, rep);
const blocoTx = (cor, rep = 1) => textura(cor, g => { g.strokeStyle = 'rgba(90,60,40,.40)'; g.lineWidth = 5; for (let r = 0; r < 8; r++) { g.beginPath(); g.moveTo(0, r * 64); g.lineTo(512, r * 64); g.stroke(); for (let i = 0; i < 4; i++) { const x = i * 128 + (r % 2) * 64; g.beginPath(); g.moveTo(x, r * 64); g.lineTo(x, r * 64 + 64); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,225' : '120,90,60'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 12, 3 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); } }, rep);
function morros(x, z, n = 5, larg = 140) { for (let i = 0; i < n; i++) { add(scene, new THREE.Mesh(elipG(18 + rnd(i * 3 + x) * 10, 7 + rnd(i * 5 + x) * 5, 10), toon(['#9aa860', '#8a9a54', '#a4b068'][i % 3])), x + (i - (n - 1) / 2) * larg / n, 0, z - rnd(i * 7) * 15, 0.08); } }
const terraTx = (cor, rep) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,232,190' : '120,90,50'},${.10 + rnd(i * 3) * .12})`; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512, rx = 3 + rnd(i) * 10, ry = 2 + rnd(i + 1) * 5;
  for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) { g.beginPath(); g.ellipse(x + dx, y + dy, rx, ry, 0, 0, 7); g.fill(); } } }, rep);   // TILEÁVEL (desenha nas 9 cópias): sem emenda na repetição
const panoTx = (base, faixa, rep = 1) => textura(base, g => { for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? faixa : 'rgba(0,0,0,0)'; g.fillRect(0, i * 128, 512, 128); }
  g.strokeStyle = 'rgba(15,10,6,.35)'; g.lineWidth = 3; for (let i = 0; i < 40; i++) { const x = rnd(i * 9) * 512; g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + 10, 256, x - 4, 512); g.stroke(); }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '200,170,130' : '20,10,5'},${.08 + rnd(i * 3) * .08})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 6, 1.5); } }, rep);   // o pano de pelo de cabra: listras e fiapos

// ——— O QUARTO (x = 0), à noite: o chão de barro batido, as paredes caiadas em ocre quente (lidas pela lamparina), a prateleira com os potes e a LAMPARINA de barro
//     (a luz prática: pequena, laranja, LONGE dele — nunca confundida com a luz divina, regra 87), a janelinha aberta para o céu da noite, a esteira enrolada ———
const QUARTO = { x0: FX - 2.7, x1: FX + 2.9, zf: -1.7, h: 2.7 };   // as paredes: a do fundo em z = zf, as dos lados em x0 e x1
const RUA = { zf: -1.5, h: 2.7, d: 3.0 };                           // a fachada contínua da rua (face da frente em z = −1,5)
const CASAS_P = [];    // [x, z do centro, largura, altura, profundidade] das casas vistas de FORA (a rua): ARESTAS verticais contra o topo das cabeças (regras 109/120)
const ARESTAS_V = [];  // [x, z, altura] das quinas verticais vistas de DENTRO (os cantos do quarto)
let MESA = { x: -900, z: -900, w: 0.5, h: 0.62, d: 0.5 }, MESA_TAMPO = null, BANCO_M = null;   // (não há mesa nem banco nesta história: o tampo fica longe e escondido, só para a AUDIT herdada)
const LAMPA_Q = V3(FX + 1.95, 1.62, QUARTO.zf + 0.16);   // a chama da lamparina, na prateleira
{ MESA_TAMPO = add(scene, new THREE.Mesh(box(0.5, 0.06, 0.5), toon('#8a5a30')), MESA.x, MESA.h, MESA.z, 0); MESA_TAMPO.visible = false;
  const Q = QUARTO, w = Q.x1 - Q.x0, cx = (Q.x0 + Q.x1) / 2;
  // o chão de barro batido (quente e com textura: nunca chão morto, regra 94) — vai além das paredes (a câmera alta nunca vê a borda)
  add(scene, new THREE.Mesh(box(40, 0.06, 40), toon('#ffffff', { map: terraTx('#a0704a', 24) })), FX, 0, -8, 0);
  const parede = toon('#ffffff', { map: blocoTx('#c88a58', 2) });
  add(scene, new THREE.Mesh(box(w + 0.6, Q.h, 0.3), parede), cx, Q.h / 2, Q.zf - 0.15, 0.03);
  for (const x of [Q.x0 - 0.15, Q.x1 + 0.15]) add(scene, new THREE.Mesh(box(0.3, Q.h, 6.5), parede), x, Q.h / 2, Q.zf + 3.1, 0.03);
  ARESTAS_V.push([Q.x0, Q.zf, Q.h], [Q.x1, Q.zf, Q.h]);
  // o rodapé de barro mais escuro (marca o chão contra a parede)
  add(scene, new THREE.Mesh(box(w, 0.14, 0.04), toon('#8a5a36')), cx, 0.07, Q.zf + 0.02, 0);
  // a PRATELEIRA com os potes e a LAMPARINA (à direita, alta)
  add(scene, new THREE.Mesh(box(1.5, 0.06, 0.26), toon('#6a4428')), FX + 1.75, 1.5, Q.zf + 0.13, 0.015);
  for (const [dx, h, cor] of [[-0.55, 0.26, '#b0643a'], [-0.25, 0.2, '#c8804a'], [0.42, 0.24, '#a85a34']]) add(scene, new THREE.Mesh(cil(0.07, 0.09, h, 12), toon(cor)), FX + 1.75 + dx, 1.53 + h / 2, Q.zf + 0.14, 0.012);
  add(scene, new THREE.Mesh(elipG(0.11, 0.05, 0.07), toon('#b06a3a')), LAMPA_Q.x, 1.56, LAMPA_Q.z, 0.012);
  const chama = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 10), toon('#ffb030', { emissive: new THREE.Color('#ff8a10'), emissiveIntensity: 0.9 })), LAMPA_Q.x + 0.06, 1.63, LAMPA_Q.z, 0.006);
  // a JANELINHA aberta (o céu da noite só aparece por ela: regra 89), com o batente de madeira
  add(scene, new THREE.Mesh(box(0.66, 0.56, 0.02), new THREE.MeshBasicMaterial({ color: '#1a2a6a', fog: false })), FX - 1.55, 1.72, Q.zf + 0.005, 0);
  for (const [x, y, ww, hh] of [[0, 0.31, 0.78, 0.07], [0, -0.31, 0.78, 0.07], [-0.36, 0, 0.07, 0.62], [0.36, 0, 0.07, 0.62]]) add(scene, new THREE.Mesh(box(ww, hh, 0.06), toon('#5a3a22')), FX - 1.55 + x, 1.72 + y, Q.zf + 0.03, 0.01);
  // a ESTEIRA enrolada no canto e o cântaro (só cenário, no chão)
  { const e = add(scene, new THREE.Mesh(cil(0.13, 0.13, 0.95, 14), toon('#c8a868')), FX - 2.15, 0.13, Q.zf + 0.55, 0.015); e.rotation.z = Math.PI / 2; }
  add(scene, new THREE.Mesh(elipG(0.19, 0.25, 0.19), toon('#b0643a')), FX + 2.35, 0.25, Q.zf + 0.5, 0.02);
  add(scene, new THREE.Mesh(cil(0.07, 0.1, 0.12, 12), toon('#b0643a')), FX + 2.35, 0.53, Q.zf + 0.5, 0.015);
}
// ——— A RUA (x = −200): a FACHADA contínua (três casas grudadas, sem juntas verticais), três portas, o chão de terra; à noite, o céu azul-noite por cima ———
const PORTAS_R = [RX - 1.15, RX, RX + 1.15];
{ add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: terraTx('#8a6a4c', 30) })), RX, 0, -15, 0);
  const tufo = toon('#7a8048');
  for (let i = 0; i < 60; i++) { const x = RX - 14 + rnd(i * 4.1) * 28, z = -14 + rnd(i * 6.7) * 24; if (z > -1.6 && z < 12 && Math.abs(x - RX) < 7) continue;
    add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.08 + rnd(i) * 0.05, 0.2 + rnd(i * 2) * 0.1, 5), tufo), x, 0.11, z, 0.01); }
  morros(RX, -82, 7, 190);
  const parede = toon('#ffffff', { map: blocoTx('#9a6a48', 3) });   // a rua de noite: a parede mais escura (a luz do Espírito precisa de contraste: regra 42)
  add(scene, new THREE.Mesh(box(16, RUA.h, RUA.d), parede), RX, RUA.h / 2, RUA.zf - RUA.d / 2, 0.04);
  add(scene, new THREE.Mesh(box(16.2, 0.18, RUA.d + 0.2), toon('#6a4428')), RX, RUA.h + 0.09, RUA.zf - RUA.d / 2, 0.03);
  CASAS_P.push([RX, RUA.zf - RUA.d / 2, 16, RUA.h, RUA.d]);
  for (const x of PORTAS_R) { add(scene, new THREE.Mesh(box(0.78, 1.85, 0.08), toon('#5a3a22')), x, 0.925, RUA.zf + 0.02, 0.022);
    add(scene, new THREE.Mesh(box(0.03, 1.7, 0.02), toon('#3e2614')), x, 0.93, RUA.zf + 0.065, 0); }
  for (const x of [RX - 3.2, RX + 3.2]) add(scene, new THREE.Mesh(box(0.6, 0.5, 0.08), toon('#5a3a22')), x, 1.7, RUA.zf + 0.02, 0.02);
}
// ——— [103] A HORTA da metáfora (x = 200, dentro da moldura dourada): o canteiro de terra escura, a cerca de varas e as oliveiras ao fundo; a MUDA no canteiro
//     (cresce e floresce), a NUVEM escura (azul-ardósia, nunca cinza) que chove só sobre ela e depois sai pela direita ———
{ add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: capim('#a8a860', 30) })), HX, 0, -10, 0);
  const vara = toon('#8a6a44');
  for (let i = 0; i < 17; i++) add(scene, new THREE.Mesh(cil(0.05, 0.06, 1.2, 7), vara), HX - 8 + i * 1.0, 0.6, -5.4, 0.012);
  for (const y of [0.45, 0.95]) add(scene, new THREE.Mesh(box(16.2, 0.07, 0.06), vara), HX, y, -5.36, 0.012);
  morros(HX, -82, 7, 190);
  oliveira(HX - 6.5, -8.5, 1.1); oliveira(HX + 6.8, -9.0, 1.0);
}
const PL = [HX + 0.35, 0.15];   // a muda (no meio do canteiro)
{ const terra = add(scene, new THREE.Mesh(elipG(0.95, 0.09, 0.6, 22, 10), toon('#ffffff', { map: terraTx('#5a3a24', 3) })), PL[0], 0.0, PL[1], 0.02);
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.05 + rnd(i * 3) * 0.03, 0), toon('#6a4a30')), PL[0] - 0.7 + rnd(i * 5) * 1.4, 0.07, PL[1] - 0.4 + rnd(i * 7) * 0.8, 0.008); }
// a PLANTA: o caule (base no chão; a altura cresce), seis folhas alternadas e a FLOR no alto (miolo amarelo, pétalas rosadas que se abrem)
const PLANTA = new THREE.Group(); scene.add(PLANTA); PLANTA.position.set(PL[0], 0.06, PL[1]);
const CAULE = (() => { const g = cil(0.028, 0.036, 1, 10); g.translate(0, 0.5, 0); const m = new THREE.Mesh(g, toon('#4a8a34')); PLANTA.add(m); contorno(m, 0.012); return m; })();
const FOLHAS = Array.from({ length: 6 }, (_, i) => { const G = new THREE.Group(); PLANTA.add(G); const sd = i % 2 ? 1 : -1;
  const m = add(G, new THREE.Mesh(elipG(0.15, 0.035, 0.07, 14, 8), toon(i % 3 ? '#5aa83e' : '#4e9a36')), sd * 0.14, 0.02, 0, 0.012); m.rotation.z = sd * 0.35;
  return { G, f: 0.14 + i * 0.13, sd }; });
const FLOR = new THREE.Group(); PLANTA.add(FLOR);
const PETALAS = Array.from({ length: 7 }, (_, i) => { const a = i / 7 * Math.PI * 2, G = new THREE.Group(); FLOR.add(G); G.rotation.z = a;
  add(G, new THREE.Mesh(elipG(0.05, 0.11, 0.03, 12, 8), toon(i % 2 ? '#f48aa8' : '#f6a2bc')), 0, 0.1, 0, 0.012); return G; });
const MIOLO = add(FLOR, new THREE.Mesh(esfera(0.06, 14, 10), toon('#f6c228')), 0, 0, 0.03, 0.012);
const BOTAO = add(FLOR, new THREE.Mesh(elipG(0.05, 0.08, 0.05, 12, 8), toon('#5aa83e')), 0, 0.02, 0, 0.012);
// cresce(h, kf): altura do caule (m) e quanto a flor abriu (0..1); devolve o topo no mundo
function planta(h, kf) { PLANTA.visible = true; CAULE.scale.set(1, h, 1);
  FOLHAS.forEach(({ G, f, sd }, i) => { const k = clamp((h - 0.12 - i * 0.1) / 0.25); G.visible = k > 0.01; G.position.set(0, f * h, 0); G.scale.setScalar(Math.max(0.01, k) * (0.6 + 0.5 * Math.min(1, h))); });
  FLOR.position.set(0, h + 0.02, 0.02); FLOR.quaternion.copy(cam.quaternion); const vis = h > 0.3; FLOR.visible = vis;
  PETALAS.forEach(G => { G.scale.setScalar(Math.max(0.01, kf)); G.visible = kf > 0.02; }); MIOLO.visible = kf > 0.02; MIOLO.scale.setScalar(0.4 + 0.6 * kf); BOTAO.visible = kf < 0.6; BOTAO.scale.setScalar(Math.min(1, 0.5 + h * 0.6) * (1 - 0.6 * kf));
  PLANTA.updateMatrixWorld(true); return PLANTA.localToWorld(V3(0, h, 0)); }
PLANTA.visible = false;
// a NUVEM da chuva (esferas azul-ardósia com contorno, achatadas), sobre a muda
const NUVEM_C = new THREE.Group(); scene.add(NUVEM_C);
{ const m = toon('#4e5f96', { emissive: new THREE.Color('#2a3460'), emissiveIntensity: 0.25 });
  for (const [dx, dy, r] of [[0, 0, 0.42], [-0.45, -0.08, 0.32], [0.46, -0.06, 0.34], [0.2, 0.2, 0.3], [-0.2, 0.16, 0.28]]) add(NUVEM_C, new THREE.Mesh(esfera(r, 16, 12), m), dx, dy, 0, 0.02).scale.set(1.25, 0.72, 0.85); }
NUVEM_C.visible = false;
// a CHUVA (traços azul-claros, pura em t: a posição de cada gota só depende de t e do índice) — vol = [x0, x1, z0, z1, yTopo, yChao]
const CHUVA = Array.from({ length: 220 }, () => { const m = new THREE.Mesh(box(0.012, 0.17, 0.012), new THREE.MeshBasicMaterial({ color: '#a8d4f6', transparent: true, opacity: 0.85, fog: false })); m.visible = false; scene.add(m); return m; });
let _chuva = [];
function chuva(t, vol, n = 220, o = 1, vel = 6.5) { const [x0, x1, z0, z1, yt, yc] = vol, Hh = yt - yc;
  for (let i = 0; i < Math.min(n, CHUVA.length); i++) { const m = CHUVA[i], ph = rnd(i * 7.3); const y = yt - (((t * vel / Hh + ph) % 1) * Hh);
    m.visible = o > 0.02; m.material.opacity = 0.85 * o; m.position.set(x0 + rnd(i * 1.7) * (x1 - x0), y, z0 + rnd(i * 3.1) * (z1 - z0)); m.rotation.set(0, 0, 0.08); _chuva.push(m); } }
// ——— [103] A ESCADA (x = 400), à noite, num alto de capim: quatro BLOCOS de pedra (os degraus), subindo para a DIREITA da tela; cada degrau é um PATAMAR largo
//     (0,75 m) — quem para, para em cima de um (regra 17); as faces da frente em profundidades diferentes (nada coplanar: regra 49) ———
const EX = 400, JX = 600, J2X = 800;
// [103] a escada sobe na DIAGONAL (para a direita e para o fundo): o vertical 9:16 não cabe uma escada de lado. O bloco i: centro (EX + 0,5·i, z = −0,55·i), 0,9 × 0,8 m,
//   topo 0,22·(i+1); quem para no degrau i fica em pé(i) = (EX − 0,1 + 0,5·i, 0,1 − 0,55·i), na parte do topo que o bloco de cima não cobre
const DEG_W = 0.9, DEG_D = 0.8, DEG_H = 0.22;
const degX = i => EX + 0.5 * i, degZ = i => -0.55 * i, degY = i => i < 0 ? 0 : DEG_H * (i + 1);
const emPe = i => [EX - 0.1 + 0.5 * i, 0.1 - 0.55 * i, degY(i)];
const DEGRAUS = [];
{ add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: capim('#6a7a48', 30) })), EX, 0, -10, 0);
  morros(EX, -82, 7, 190); oliveira(EX - 6.0, -7.5, 1.0); oliveira(EX + 6.5, -8.5, 1.1);
  const pedra = toon('#ffffff', { map: pedraTx });
  for (let i = 0; i < 4; i++) { const h = degY(i), G = new THREE.Group(); scene.add(G); G.position.set(degX(i), 0, degZ(i));
    const m = add(G, new THREE.Mesh(box(DEG_W, h, DEG_D), pedra), 0, h / 2, 0, 0.025); DEGRAUS.push({ G, m, h }); OBST.push({ m, o: 'degrau ' + (i + 1) }); } }
function degraus(ks) { DEGRAUS.forEach((D, i) => { const k = ks ? ks[i] : 1; D.G.visible = k > 0.003; D.G.scale.set(1, Math.max(0.003, k), 1); D.G.updateMatrixWorld(true); }); }
// ——— [103] O ALTO de Jesus (x = 600 e x = 800): o mesmo capim à noite, morros e uma oliveira ao fundo ———
for (const X of [JX, J2X]) { add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: capim('#6a7a48', 30) })), X, 0, -10, 0); morros(X, -82, 7, 190); oliveira(X - 5.5, -8.0, 1.05); oliveira(X + 6.0, -9.0, 1.0); }
// o GADO (de 088: corpo cheio, chifrinhos curtos), com cor e manchas próprias; de PERFIL
function criaBoi(cor, mancha, cara) { const G = new THREE.Group(); scene.add(G); const mt = toon(cor), branco = toon(mancha), casco = toon('#3a2a22');
  add(G, new THREE.Mesh(elipG(0.85, 0.5, 0.45), mt), 0, 1.0, 0, 0.035);
  for (const [x, y, z, r] of [[0.2, 1.15, 0.36, 0.24], [-0.4, 1.0, 0.36, 0.26], [-0.1, 1.2, -0.36, 0.22]]) add(G, new THREE.Mesh(esfera(r, 12, 8), branco), x, y, z, 0).scale.set(1.25, 0.85, 0.3);
  add(G, new THREE.Mesh(elipG(0.32, 0.31, 0.28), mt), 0.7, 1.18, 0, 0.03);
  const cab = new THREE.Group(); cab.position.set(1.02, 1.15, 0); G.add(cab); cab.rotation.z = -0.2;
  add(cab, new THREE.Mesh(elipG(0.28, 0.21, 0.2), toon(cara)), 0.08, 0, 0, 0.03);
  add(cab, new THREE.Mesh(elipG(0.15, 0.14, 0.19), toon('#f2b0a8')), 0.32, -0.1, 0, 0.025);
  for (const s of [-1, 1]) { const ch = add(cab, new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 8), toon('#f2ead2')), 0.0, 0.21, s * 0.13, 0.01); ch.rotation.set(s * 0.6, 0, 0.1);
    const or = add(cab, new THREE.Mesh(elipG(0.13, 0.05, 0.08), mt), -0.04, 0.08, s * 0.25, 0.012); or.rotation.y = s * 0.5;
    add(cab, new THREE.Mesh(esfera(0.032, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.22, 0.07, s * 0.13, 0); }
  const pernas = [];
  for (const [px, pz] of [[0.52, 0.2], [0.52, -0.2], [-0.52, 0.2], [-0.52, -0.2]]) { const pg = new THREE.Group(); pg.position.set(px, 0.8, pz); G.add(pg); add(pg, new THREE.Mesh(cil(0.1, 0.085, 0.72, 10), mt), 0, -0.36, 0, 0.02); add(pg, new THREE.Mesh(cil(0.09, 0.1, 0.09, 10), casco), 0, -0.75, 0, 0.01); pernas.push(pg); }
  add(G, new THREE.Mesh(cil(0.02, 0.02, 0.55, 6), mt), -0.88, 0.85, 0, 0.01).rotation.z = -0.18;
  G.userData = { pernas, cab }; G.visible = false; return G; }
const GADO = [criaBoi('#c8843a', '#f6f0e4', '#f6f0e4'), criaBoi('#7a4a2a', '#f0e8dc', '#7a4a2a'), criaBoi('#5a3a2a', '#e8dcc8', '#e8dcc8'), criaBoi('#a8643a', '#f4efe4', '#a8643a')];
const NOVILHO = GADO[0];
function poeBoi(G, x, z, ry, fase = 0, s = 0.62, come = 0) { G.visible = true; G.position.set(x, 0, z); G.rotation.set(0, ry, 0); G.scale.setScalar(s); G.userData.pernas.forEach((pg, i) => pg.rotation.z = 0.3 * Math.sin(fase + (i === 0 || i === 3 ? 0 : Math.PI))); G.userData.cab.rotation.z = -0.2 - 0.5 * come; G.updateMatrixWorld(true); }
const BANCO_F = { x: -900, z: -900, h: 0.35 };   // (088: o banco da fazenda; aqui não existe)
const PORTA_M = new THREE.Object3D(); PORTA_M.material = { color: new THREE.Color() };   // (088: a porta acesa; aqui não existe)
// ——— [103] ELENCO: PAULO (o manto vinho de 056/071/076), o FIEL (o cartão aprovado da 098: túnica azul-acinzentada, barba curta), a GALERA de Roma (a vizinha de véu,
//     o velho e o moço de turbante da 098), JESUS (o cartão de 095/099: túnica creme, barra terracota) e duas IRMÃS para "muitos irmãos" (véu e cabelo cobertos; rosto
//     nunca sensual: sem cílios nem bochecha rosada) ———
const ELENCO = {
  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  fiel: { pele: '#b07a52', manto: '#3f6a8a', barra: '#e0cfa0', faixa: '#c89a50', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  vizinha: { pele: '#c8946c', manto: '#8a4a3a', barra: '#e0c890', faixa: '#c8a060', cabelo: '#9a9488', estilo: 'longo', capuz: '#e2d4b4', rugas: true },
  velho: { pele: '#a8744e', manto: '#6a5a3a', barra: '#d8c8a0', faixa: '#b08850', cabelo: '#e0dcd4', estilo: 'curto', barba: '#e8e4dc', rugas: true },
  moco: { pele: '#8a5a3a', manto: '#5a7a4a', barra: '#e8d8b0', faixa: '#c8a060', cabelo: '#1e1612', estilo: 'curto', turbante: '#e8dcc0' },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  irma1: { pele: '#9a6844', manto: '#c8803a', barra: '#f0dcb0', faixa: '#8a4a2a', cabelo: '#2a1a12', estilo: 'longo', capuz: '#4a6a9a' },
  irma2: { pele: '#d0a07a', manto: '#5a4a7a', barra: '#e8d8b8', faixa: '#c8a060', cabelo: '#3a2618', estilo: 'longo', capuz: '#e8c8a0' },
};
const HD = { paulo: 2.4, fiel: 2.4, vizinha: 2.0, velho: 2.0, moco: 2.0, jesus: 2.2, irma1: 1.8, irma2: 1.8 };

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
  Object.assign(_pose[k], { concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura || p.carta), carta: !!p.carta, decreto: !!p.decreto, perg: !!p.pergaminho, palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora, abracaSaco: p.sacoAbraco !== undefined, bebeAcordado: !!p.bebeAcordado, obedeY: p.obedeY || 0, obedeX: p.obedeX || 0, bracoNu: !!p.bracoNu, solas: !!p.solas });   // [085] AUDIT do bebê (sempre dormindo, no colo, manto fechado)   // [077] ora: mãos postas de propósito   // [075] rosto real (lágrimas)   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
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
// quem a frase cita entra no _foco (regra 52): "a pessoa" (três vezes) = o fiel
const CITA = [[0.08, 0.32, ['paulo']], [13.16, 13.36, ['fiel']], [23.52, 24.00, ['jesus']], [26.60, 26.80, ['paulo']]];   // [103] "Paulo" (2×), "você" (= o fiel), "Jesus"
const CITA_LONGE = [];

let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = [];     // (os figurantes desta história têm cartão próprio)
const MH = MESA.h; let _aberto = false;   // (ninguém senta nesta história)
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
function tampoNaFrente(P) { const b = new THREE.Box3().setFromObject(MESA_TAMPO).expandByVector(V3(0, 0.25, 0)); b.min.y = 0; const o = cam.position.clone(), d = V3(P.x, 0.3, P.z).sub(o), L0 = d.length(); d.normalize(); const r = new THREE.Ray(o, d), q = r.intersectBox(b, V3()); return !!q && o.distanceTo(q) < L0; }   // [094] a mesa baixa sob o carvalho
// [098 · revisão v99 2ª] o centro P está escondido atrás de algum cartão? (ATRÁS do plano do cartão e dentro do retângulo dele na tela: com a câmera alta, comparar a distância
//   até o PÉ do cartão, como atrasDeCartao, dá errado)
function atrasDoPlano(P, vis) { const q = proj(P.x, P.y, P.z);
  for (const [o, oc] of vis) { const m = oc.m, a = yawDe(m), dn = (P.x - m.position.x) * Math.sin(a) + (P.z - m.position.z) * Math.cos(a); if (dn > -0.02) continue;
    const s = m.scale.x, ax = Math.cos(a), az = -Math.sin(a), T = topoCartao(o), l = proj(m.position.x - 0.3 * s * ax, m.position.y, m.position.z - 0.3 * s * az)[0], r = proj(m.position.x + 0.3 * s * ax, m.position.y, m.position.z + 0.3 * s * az)[0], yb = proj(m.position.x, m.position.y, m.position.z)[1], yt = proj(T.x, T.y, T.z)[1];
    if (q[0] > Math.min(l, r) && q[0] < Math.max(l, r) && q[1] > yb && q[1] < yt) return o; }
  return null; }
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
    if (gz < 1 && Math.abs(gx) < 1 && Math.abs(gy) < 1 && raz < 1.6 && !atrasDoPlano(m.position, vis)) res.caixas.push(`LUZ DIVINA EM DISCO (${tp === 'p' ? 'Pai' : 'Espírito'}) no quadro`);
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
    for (const o of OBST) { if (!o.m || !visivel(o.m)) continue; const cb = caixaTela([o.m]); if (!cb) continue; const dO = prof(o.m.getWorldPosition(V3(0, 0, 0)));   /* [103] o centro do bloco NO MUNDO (o degrau é filho de um grupo: a posição local dava a profundidade errada) */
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
        const fw = cam.getWorldDirection(new THREE.Vector3()), pr = P => P.clone().sub(cam.position).dot(fw); { const cm = cards[k].m, an = yawDe(cm), dn = (m.position.x - cm.position.x) * Math.sin(an) + (m.position.z - cm.position.z) * Math.cos(an); if (dn > -0.05) res.caixas.push(`CONTRALUZ na FRENTE de ${k} (precisa ficar atrás dos ombros)`); }   /* [098] distância ao PLANO do cartão (com a câmera alta, a profundidade do pé engana) */ } }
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
        if (a[2] >= 1 || Math.abs(m[0]) > 1 || Math.abs(m[1]) > 1) continue; cur[k] = { alt: (a[1] - b[1]) / 2, x: m[0] / 2, maos: po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null, sem: !!(po.semBraco), e: po.e }; }
      const A = _jcAnt;
      if (A && Math.abs(_t - A.t) <= 0.001) res.caixas.push(...A.err);
      else { const err = [];
        if (A && A.cena !== _cena && _t - A.t > 0.001 && _t - A.t < 0.05 && !_insert && !A.insert) for (const k of Object.keys(cur)) { const p = A.cur[k], q = cur[k]; if (!p) continue;
          if (Math.abs(q.alt / p.alt - 1) < 0.15 && Math.abs(q.x - p.x) < 0.10) err.push(`JUMP CUT: ${k} com ${(Math.abs(q.alt / p.alt - 1) * 100).toFixed(0)}% de tamanho e ${(Math.abs(q.x - p.x) * 100).toFixed(0)}% de deslocamento no corte ${A.cena} → ${_cena}`);
          if (p.maos && q.maos && !p.sem && !q.sem) { const d = Math.max(...[0, 1].map(i => Math.hypot(p.maos[i][0] - q.maos[i][0], p.maos[i][1] - q.maos[i][1]))); if (d > 60) err.push(`POSE PULA NO CORTE: ${k} (mão a ${d.toFixed(0)} px) ${A.cena} → ${_cena}`); }
          if (p.e && q.e && FAMILIA(p.e) !== FAMILIA(q.e)) err.push(`EXPRESSÃO de ${k} salta no corte ${A.cena} → ${_cena} ('${p.e}' → '${q.e}': regra 81)`); }   // [103 · de 101] a FAMÍLIA da expressão no corte é a mesma; a mudança acontece DENTRO do plano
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
    // ——— [090] (trazidas da 090 aprovada: regras 82/183/189/193) ———
    // (P · regras 4/82/183) MÃO NO PEITO: depois de 'desde', a mão esquerda está NO peito (u 235–365, v 440–540) e DEITADA (sem palma vertical: "oi"/"juro"),
    //   e ALTA: a ≥ 2/3 da distância do cinto (v 610) ao queixo REAL da pose
    if (_maoPeito && _t >= _maoPeito.desde) { const po = _pose[_maoPeito.k]; if (po && cards[_maoPeito.k].m.visible) { const [u, v] = bracoPos(po.arms, -1).mao;
      if (u < 235 || u > 365 || v < 440 || v > 540) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} fora do peito (u ${u.toFixed(0)}, v ${v.toFixed(0)})`);
      { const queixo = 430 + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0), fr = (610 - v) / (610 - queixo);
        if (fr < 2 / 3) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} baixa: ${fr.toFixed(2)} da distância do cinto ao queixo (< 2/3)`); }
      if (po.palmas) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} com a palma VERTICAL (lê "oi"/"juro": regra 183)`); } }
    // (F · regras 105/189/193) ROSTO COBERTO entre QUAISQUER dois cartões visíveis (figurantes também): o rosto de quem está atrás (círculo de 0,17 m, bochechas incluídas)
    //   não cai na cabeça de quem está na frente (0,30 m; 0,34 m com capuz/véu/turbante)
    { const vs = Object.keys(cards).filter(k => cards[k].m.visible && !(_pose[k] || {}).luz);
      const pc = (k, dv, r) => { const F = rostoCartao(k, 0, dv), q = proj(F.x, F.y, F.z), m = cards[k].m, an = yawDe(m), G = F.clone().add(V3(r * m.scale.x * Math.cos(an), 0, -r * m.scale.x * Math.sin(an))), qg = proj(G.x, G.y, G.z); return [q, Math.hypot((qg[0] - q[0]) * W / 2, (qg[1] - q[1]) * H / 2)]; };
      for (const a of vs) for (const b of vs) { if (a === b) continue; const da = cam.position.distanceTo(cards[a].m.position), db = cam.position.distanceTo(cards[b].m.position); if (da >= db - 0.05) continue;
        const E = ELENCO[a], [qa, ra] = pc(a, -30, (E.capuz || E.turbante) ? 0.34 : 0.30), [qb, rb] = pc(b, 10, 0.17); if (qa[2] >= 1 || qb[2] >= 1) continue; const d = Math.hypot((qa[0] - qb[0]) * W / 2, (qa[1] - qb[1]) * H / 2);
        if (d < ra + rb) res.caixas.push(`ROSTO de ${b} coberto pela cabeça de ${a} (${d.toFixed(0)} px < ${(ra + rb).toFixed(0)}: regra 189)`); }
      // [v95 rev · 3] na MESMA profundidade (nenhum dos dois claramente na frente), a conta acima pulava o par: as CABEÇAS (círculo de 0,30 m, as orelhas incluídas) não se tocam na tela
      for (let i = 0; i < vs.length; i++) for (let j = i + 1; j < vs.length; j++) { const a = vs[i], b = vs[j], da = cam.position.distanceTo(cards[a].m.position), db = cam.position.distanceTo(cards[b].m.position); 
        const [qa, ra] = pc(a, -20, 0.33), [qb, rb] = pc(b, -20, 0.33);   /* [v95 rev 2: 0,33 m = a cabeça COM as orelhas] em QUALQUER profundidade: a cabeça da frente sobre a orelha da de trás também acusa */ if (qa[2] >= 1 || qb[2] >= 1) continue; const d = Math.hypot((qa[0] - qb[0]) * W / 2, (qa[1] - qb[1]) * H / 2);
        if (d < ra + rb) res.caixas.push(`CABEÇAS de ${a} e ${b} sobrepostas lado a lado (${d.toFixed(0)} px < ${(ra + rb).toFixed(0)}: a cabeça cobre a orelha/bochecha do vizinho)`); } }
    // ——— [094] regras desta história (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
    // (Z1 · regra 112) plano com _foco e _alt = 0 = ERRO (a marca de altura sumiu: um comentário ou uma correção engoliu o _alt)
    if (_foco.length && !_alt && !_insert) res.caixas.push(`plano com _foco (${_foco.join(', ')}) e _alt = 0 (regra 112)`);
    // (Z2 · regra 193) plano com VERBO e _alt = 0 (esconder gente pequena tirando a altura mínima) = ERRO; só os planos de lugar, sem verbo, ficam sem altura
    if (_verbo && !_alt && !_insert) res.caixas.push('plano com verbo e _alt = 0 (regra 193)');
    // (C1 · regra 134) CONTA DE PESSOAS NA PALAVRA ("três pessoas"): as n pessoas à vista, INTEIRAS, cada corpo com ≥ 3% da altura, e os CORPOS separados na tela
    //   (caixa do corpo: u 150–450, do topo da cabeça aos pés; 4% de folga por lado)
    if (_contaP && _t >= _contaP.a && _t <= _contaP.b) { const cx = [];
      for (const k of _contaP.ks) { if (!cards[k].m.visible) continue; const pts = [[150, 150], [450, 150], [150, 960], [450, 960]].map(([u, v]) => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z); });
        const b = { k, x0: Math.min(...pts.map(q => q[0])), x1: Math.max(...pts.map(q => q[0])), y0: Math.min(...pts.map(q => q[1])), y1: Math.max(...pts.map(q => q[1])) };
        if (b.x0 < -1 || b.x1 > 1 || b.y0 < -1 || b.y1 > 1) { res.caixas.push(`CONTA ${_contaP.nome}: ${k} não está inteiro`); continue; }
        if ((b.y1 - b.y0) / 2 < 0.03) res.caixas.push(`CONTA ${_contaP.nome}: ${k} com menos de 3% da altura`); cx.push(b); }
      if (cx.length !== _contaP.n) res.caixas.push(`CONTA ${_contaP.nome}: ${cx.length} pessoas inteiras à vista (≠ ${_contaP.n})`);
      for (let i = 0; i < cx.length; i++) for (let j = i + 1; j < cx.length; j++) { const a = cx[i], b = cx[j], fa = 0.04 * (a.x1 - a.x0), fb = 0.04 * (b.x1 - b.x0);
        if (a.x0 + fa < b.x1 - fb && b.x0 + fb < a.x1 - fa) res.caixas.push(`CONTA ${_contaP.nome}: os corpos de ${a.k} e ${b.k} se sobrepõem na tela`); } }
    // (L1 · regra 63) LEVANTA: o topo da cabeça de k sobe ≥ 15% da altura da TELA entre o começo do verbo (a) e o fim (b), medido em pixels (NDC)
    if (_levanta && cards[_levanta.k].m.visible) { const T = topoCartao(_levanta.k), y = proj(T.x, T.y, T.z)[1], id = _cena + _levanta.k;
      if (_t <= _levanta.a + 0.02 || !(id in _levIni)) _levIni[id] = y;
      if (_t >= _levanta.b) { const d = (y - _levIni[id]) / 2; if (d < 0.15) res.caixas.push(`LEVANTA: a cabeça de ${_levanta.k} sobe só ${(d * 100).toFixed(1)}% da tela (< 15%)`); } }
    // (A1 · regras 16/35/138) a BACIA e a TIGELA nunca ficam paradas no ar: ou nas mãos de alguém (pega a ≤ 0,4 m, conferida pela regra 16 acima) ou APOIADAS (o fundo a ≤ 3 cm do chão ou do tampo)
    for (const [nome, A, F] of [['bacia', BACIA, BACIA_FUNDO], ['tigela', TIGELA, TIGELA_FUNDO]]) { if (!A.m.visible) continue; const pegas = nome === 'bacia' ? BACIA_PEGA : TIGELA_PEGA;
      const mao = _segura.some(sg => pegas.some(pg => sg.P.distanceTo(ptAdereco(A, ...pg)) < 0.4)), ap = _apoiados.find(([a]) => a === A), fy = ptAdereco(A, ...F).y;
      if (!mao && !(ap && Math.abs(fy - ap[1]) <= 0.03)) res.caixas.push(`${nome.toUpperCase()} solta no ar (sem mão e sem apoio: fundo a ${fy.toFixed(2)} m)`); }
    // (J1 · regra 53) AJOELHADO/curvado até o chão só com o MARCADOR visível (as solas atrás da barra)
    for (const [k] of vis) { const po = _pose[k] || {}; if ((po.aj || 0) > 0.5 && !po.solas) res.caixas.push(`${k} AJOELHADO sem as solas à vista (sem marcador: regra 53)`); }
    // ——— [098] regras desta história (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
    const naFrente = (P, k) => { const m = cards[k].m, a = yawDe(m); return (P.x - m.position.x) * Math.sin(a) + (P.z - m.position.z) * Math.cos(a); }, fpx = d => 1 / Math.tan(cam.fov * Math.PI / 360) / Math.max(0.3, d);
    // (E1 · regras 13/28) a LUZ do Espírito e de Deus (glows 'e'/'p') NUNCA na frente de um cartão: onde o brilho cobre o ROSTO de alguém na tela, ele fica ATRÁS do plano do
    //   cartão (distância assinada ao plano, na normal virada para a câmera: com a câmera alta, a profundidade do PÉ do cartão não serve)
    for (const tp of ['e', 'p']) for (const m of POOLS[tp]) { if (!m.visible || m.material.opacity < 0.03) continue; const g = proj(m.position.x, m.position.y, m.position.z); if (g[2] >= 1) continue;
      const f = fpx(cam.position.distanceTo(m.position)), rx = 0.4 * m.scale.x * f / (W / H), ry = 0.4 * m.scale.y * f;
      for (const [k, c] of vis) { const F = rostoCartao(k), q = proj(F.x, F.y, F.z); if (((q[0] - g[0]) / rx) ** 2 + ((q[1] - g[1]) / ry) ** 2 >= 1) continue;
        if (naFrente(m.position, k) > -0.03) { res.caixas.push(`LUZ ${tp === 'p' ? 'de Deus' : 'do Espírito'} NA FRENTE do rosto de ${k} (precisa ficar atrás do cartão: regra 13)`); break; } } }
    // (E2 · regras 28/79/107/116/150, revisão v99 2ª) o PULSO dos gemidos: REDONDO (proporção ≤ 1,3: alongado para os lados vira asas de anjo e, com o brilho de cima, cruz),
    //   o miolo visível (0,5 × o tamanho do brilho) não mais largo que os ombros do desenho (u 150–450 = 0,6 m × escala), ATRÁS do cartão e abaixo do topo da cabeça
    for (const m of _ondas) { if (!m.visible || m.material.opacity < 0.03) continue; const k = m.userData.ondaDe; if (!k || !cards[k].m.visible) continue;
      const raz = Math.max(m.scale.x, m.scale.y) / Math.min(m.scale.x, m.scale.y); if (raz > 1.3) res.caixas.push(`PULSO do Espírito alongado (proporção ${raz.toFixed(2)} > 1,3: lê como asas)`);
      if (0.5 * m.scale.x > 0.6 * cards[k].m.scale.x + 1e-6) res.caixas.push(`PULSO do Espírito mais largo que os ombros de ${k} (${(0.5 * m.scale.x).toFixed(2)} m > ${(0.6 * cards[k].m.scale.x).toFixed(2)} m)`);
      if (naFrente(m.position, k) > -0.03) res.caixas.push(`PULSO do Espírito NA FRENTE de ${k}`);
      const T = topoCartao(k); if (m.position.y + 0.4 * m.scale.y > T.y - 0.1) res.caixas.push(`PULSO do Espírito passa do topo da cabeça de ${k} (coroa: regra 116)`); }
    // (E3 · regras 13/46, de 095) BRILHO DO PEITO ("sonda o coração", "sustentando por dentro"): o brilho de k existe e fica ATRÁS do cartão dele
    for (const k of new Set(_brilhoPeito)) { if (!cards[k].m.visible) continue; const gs = GLOWS.filter(g => g.visible && g.userData.dono === k);
      if (!gs.length) res.caixas.push(`BRILHO DO PEITO de ${k} sumiu`);
      for (const g of gs) if (naFrente(g.position, k) > -0.03) { res.caixas.push(`BRILHO DO PEITO de ${k} NA FRENTE do cartão (regra 13)`); break; } }
    // (E8 · revisão v99, regras 107/183) MÃO NO PEITO sem CONCHA: a concha no peito lê "segura uma tigelinha" — mão no peito com concha (qualquer lado) = ERRO
    if (_maoPeito && _t >= _maoPeito.desde && cards[_maoPeito.k].m.visible) { const po = _pose[_maoPeito.k] || {}; if (po.concha) res.caixas.push(`MÃO NO PEITO de ${_maoPeito.k} em CONCHA ('${po.concha}': lê como tigelinha)`); }
    // (E5 · Romanos 8:26 "não sabe orar") de "não sabe" até "direito": as MÃOS ABERTAS (palmas para cima) e o ROSTO PERDIDO, sem sorriso
    if (_naoSabe && _t >= _naoSabe.a && _t <= _naoSabe.b && cards[_naoSabe.k].m.visible) { const po = _pose[_naoSabe.k] || {};
      if (!po.concha) res.caixas.push(`"não sabe orar": ${_naoSabe.k} sem as mãos abertas (concha)`);
      if (!['perplexo', 'confuso', 'falaConfuso', 'abatido'].includes(po.e)) res.caixas.push(`"não sabe orar": ${_naoSabe.k} sem o rosto perdido ('${po.e}')`); }
    // (E6 · regras 109/120, de 095) ARESTA vertical de CASA (ou quina do quarto) sobre a cabeça: a aresta à vista (casa: com uma face adjacente virada para a câmera; quarto: as quinas de dentro), atrás do cartão, cruzando a altura do
    //   topo da cabeça na tela a menos de 2% da largura do contorno da cabeça = parece fio de marionete ou chapéu
    { const QS = []; for (const [x, z, w, hh, d] of CASAS_P) for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const ex = x + sx * w / 2, ez = z + sz * d / 2;
        if (sx * (cam.position.x - ex) > 0 || sz * (cam.position.z - ez) > 0) QS.push([ex, ez, hh]); }
      for (const q of ARESTAS_V) QS.push(q);   /* [098] as quinas do quarto, vistas de dentro */
    for (const [ex, ez, hh] of QS) {
      const qa = proj(ex, 0, ez), qb = proj(ex, hh + 0.2, ez); if (qa[2] >= 1 || qb[2] >= 1) continue;
      for (const [k] of vis) { const T = topoCartao(k), qt = proj(T.x, T.y, T.z), F = rostoCartao(k), E = poseCartao(k, 450, 292), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z); if (qt[2] >= 1) continue;
        if (cam.position.distanceTo(V3(ex, T.y, ez)) < cam.position.distanceTo(T)) continue;
        const y0 = Math.min(qa[1], qb[1]), y1 = Math.max(qa[1], qb[1]); if (qt[1] <= y0 || qt[1] >= y1) continue;
        const xe = qa[0] + (qb[0] - qa[0]) * (qt[1] - qa[1]) / (qb[1] - qa[1]), r = Math.abs(qe[0] - qf[0]);
        if (Math.abs(qf[0]) > 1 || Math.abs(xe) > 1) continue;   /* só o que está NA TELA */
        if (Math.abs(xe - qf[0]) < r + 0.04) { res.caixas.push(`ARESTA de casa sobre a cabeça de ${k} (regra 109)`); break; } } } }
    // (E7 · regra 195) CABEÇAS PELO CONTORNO DESENHADO: para QUALQUER par de cartões visíveis, o contorno opaco da cabeça desenhada (cabeça, orelhas, cabelo, barba, véu,
    //   turbante: os pixels do canvas de cada cartão), projetado em pixels da tela; os contornos que se cruzam ou se cobrem = vão 0; o vão mínimo é 1% da largura (10,8 px)
    { const ks = vis.map(([k]) => k).filter(k => !(_pose[k] || {}).luz), C = {}; for (const k of ks) C[k] = contornoCabeca(k);
      for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const A = C[ks[i]], Bc = C[ks[j]]; if (!A || !Bc || !A.tela.length || !Bc.tela.length) continue;
        const toca = A.borda.some(p => Bc.dentro(p)) || Bc.borda.some(p => A.dentro(p)); let dm = 1e9;
        if (!toca) for (const a of A.tela) for (const b of Bc.tela) { const dd = (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2; if (dd < dm) dm = dd; }
        const vao = toca ? 0 : Math.sqrt(dm); _vaoMin = Math.min(_vaoMin, vao);
        if (vao < 0.01 * W) res.caixas.push(`CABEÇAS DESENHADAS de ${ks[i]} e ${ks[j]} com vão de ${vao.toFixed(1)} px (< ${(0.01 * W).toFixed(1)} px = 1% da largura${toca ? ': os contornos se cobrem' : ''}) [regra 195]`); } }
    // ——— [103] (de 101) W11 · regra 198: a LUZ de Deus PRESA a quem a recebe NESTE quadro — todo brilho dourado ('p') e a coluna a ≤ 0,8 m (no chão) do cartão de
    //   quem a recebe (_luzQuem); posta antes do pessoa() ela usaria a posição do cartão do quadro anterior e sumiria no 1º quadro de cada plano e de cada fatia do render
    { const rec = _luzQuem.filter(k => cards[k].m.visible).map(k => cards[k].m.position), longe = Q => !rec.some(P => Math.hypot(Q.x - P.x, Q.z - P.z) <= 0.8);
      for (const k of _luzQuem) if (!cards[k].m.visible) res.caixas.push(`LUZ declarada para ${k}, que não está desenhado neste quadro`);
      if (CIL_D.G.visible && CIL_D.o > 0.02 && longe(CIL_D.G.position)) res.caixas.push('COLUNA de luz longe de quem a recebe (posta com a posição de outro quadro)');
      if (POOLS.p.some(m => m.visible && m.material.opacity > 0.02 && longe(m.position))) res.caixas.push('CONTRALUZ longe de quem o recebe (posto com a posição de outro quadro)'); }
    // (W12 · regra 197, de 101) MÃO no MEIO do caminho (entre o cinto, v 610, e 2/3 até o queixo, v 490) com o COTOVELO PARA FORA (≥ 45 px além da mão) por mais de
    //   0,2 s (6 quadros) = ERRO; mãos postas de propósito (ora) ficam fora
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.ora || po.luz) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), id = k + sd, A = _meio[id], dentro = b.mao[1] > 490 && b.mao[1] < 610 && sd * (b.cot[0] - b.mao[0]) >= 45;
        if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }
        const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0, err = n > 6 ? `MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} no meio (v ${b.mao[1].toFixed(0)}, abaixo de 2/3 do cinto ao queixo) com o cotovelo para fora por ${n} quadros (regra 197)` : null;
        if (err) res.caixas.push(err); _meio[id] = { t: _t, cena: _cena, n, err }; } }
    // ——— [103] regras desta história (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
    // (D1 · regras 17/180) DEGRAUS: quem está sobre a pegada de um degrau fica com o pé NO TOPO dele ou acima (nunca dentro); parado (fora do pulo), o pé fica
    //   EXATAMENTE no topo do degrau mais alto debaixo dele (± 1 cm) — nem afundado, nem no ar; parada só num patamar (o centro sobre a parte do topo à vista)
    for (const [k, c] of vis) { const P = c.m.position; let topo = 0, sobre = -1;
      DEGRAUS.forEach((D, i) => { if (!D.G.visible || D.G.scale.y < 0.99) return; const bx = degX(i), bz = degZ(i); if (Math.abs(P.x - bx) <= DEG_W / 2 && Math.abs(P.z - bz) <= DEG_D / 2 && D.h > topo) { topo = D.h; sobre = i; } });
      if (P.y < topo - 0.01) res.caixas.push(`${k} DENTRO do degrau ${sobre + 1} (pé em ${P.y.toFixed(2)} m, topo em ${topo.toFixed(2)} m)`);
      const salto = _nivel && _nivel.k === k && _nivel.salto;
      if (!salto && DEGRAUS[0].G.visible && Math.abs(P.y - topo) > 0.01) res.caixas.push(`${k} com o pé ${P.y > topo ? 'NO AR' : 'afundado'} (${P.y.toFixed(2)} m, degrau ${sobre + 1} com topo em ${topo.toFixed(2)} m)`); }
    // (D2 · pedido + regras 13/194) o BRILHO ATRÁS dele na escada: existe (contraluz dourado atrás do cartão) e SÓ CRESCE, degrau a degrau, de "predestinou" até o alto
    //   (antes de os braços descerem, 44,8 s); a cor do cartão nunca muda (a COR DO ROSTO, regra 194, já é conferida em todo quadro)
    if (_nivel && _nivel.o > 0.05) { const k = _nivel.k;
      if (!_luzQuem.includes(k) || !POOLS.p.some(m => m.visible && m.material.opacity > 0.01)) res.caixas.push(`BRILHO ATRÁS de ${k} sumiu na escada`);
      for (const m of POOLS.p) if (m.visible && m.material.opacity > 0.01) { const cm = cards[k].m, a = yawDe(cm); if ((m.position.x - cm.position.x) * Math.sin(a) + (m.position.z - cm.position.z) * Math.cos(a) > -0.03) { res.caixas.push(`BRILHO de ${k} NA FRENTE do cartão (regra 13)`); break; } }
      const A = _nivelAnt;   /* [sessão 2] o AUDIT chama a auditoria DUAS vezes no mesmo t: a 2ª repete o resultado da 1ª (antes ela comparava o quadro com ele mesmo e nunca acusava) */
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); }
      else { const err = A && _t - A.t > 0.001 && _t - A.t < 0.05 && _t < 44.8 && _nivel.o < A.o - 1e-4 ? `BRILHO ATRÁS de ${k} DIMINUI na subida (${A.o.toFixed(2)} → ${_nivel.o.toFixed(2)})` : null;
        if (err) res.caixas.push(err); _nivelAnt = { t: _t, o: _nivel.o, err }; } } else if (_t > 30.25 && _t < 44.8 && _cena >= '14' && _cena < '24') res.caixas.push('BRILHO ATRÁS do fiel ausente na escada (depois de "predestinou")');
    // (D3 · regras 8/29) a PLANTA: cresce (a altura nunca diminui) e, no plano em que floresce, o topo SOBE ≥ 15% da altura da tela; a flor ≥ 3% na palavra
    if (_planta) { const T = _planta.top, y = proj(T.x, T.y, T.z)[1], id = _cena;
      if (_plantaIni.cena !== id || _t < _plantaIni.t) _plantaIni = { cena: id, t: _t, y, h: _planta.h };
      if (_planta.h < _plantaIni.hMax - 1e-4) res.caixas.push(`PLANTA encolhe (${_plantaIni.hMax.toFixed(2)} → ${_planta.h.toFixed(2)} m)`); _plantaIni.hMax = Math.max(_plantaIni.hMax || 0, _planta.h);
      if (id.startsWith('06') && _t > 12.9 && (y - _plantaIni.y) / 2 < 0.15) res.caixas.push(`PLANTA sobe só ${((y - _plantaIni.y) / 2 * 100).toFixed(1)}% da tela (< 15%: regra 29)`); }
    // (D4 · regras 12/50/116) a CHUVA e o CAOS nunca no rosto de ninguém (gota NA FRENTE de um cartão, dentro da caixa do rosto na tela) e o caos nunca a menos de 0,5 m
    //   acima do topo de uma cabeça (coroa)
    for (const m of [..._chuva, ..._caos]) { if (!m.visible || m.material.opacity < 0.05) continue; const q = proj(m.position.x, m.position.y, m.position.z); if (q[2] >= 1) continue; const dq = cam.position.distanceTo(m.position);
      for (const [k, c] of vis) { const F = rostoCartao(k), s2 = c.m.scale.x, fr = 0.26 * s2, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a), qs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(F.x + sx * fr * ax, F.y + sy * fr, F.z + sx * fr * az)));
        const inside = q[0] > Math.min(...qs.map(v => v[0])) && q[0] < Math.max(...qs.map(v => v[0])) && q[1] > Math.min(...qs.map(v => v[1])) && q[1] < Math.max(...qs.map(v => v[1]));
        if (inside && dq < cam.position.distanceTo(F) - 0.02) { res.caixas.push(`GOTA (${_caos.includes(m) ? 'caos' : 'chuva'}) no rosto de ${k}`); break; }
        if (_caos.includes(m)) { const T = topoCartao(k), lx = (m.position.x - T.x) * ax + (m.position.z - T.z) * az; if (Math.abs(lx) < 0.3 * s2 && m.position.y > T.y - 0.3 && m.position.y < T.y + 0.5) { res.caixas.push(`CAOS sobre a cabeça de ${k} (coroa: regra 116)`); break; } } } }
    // (D5 · regra 59) a METÁFORA só com a MOLDURA: na horta, no alto de Jesus e na escada a moldura dourada está na tela; no quarto de Paulo e na rua, nunca
    { const cx = cam.position.x, sim = [HX, EX, JX, J2X].some(X => Math.abs(cx - X) < 60), nao = [FX, RX].some(X => Math.abs(cx - X) < 60);
      if (sim && !MOLDURA.visible) res.caixas.push('METÁFORA sem a moldura (regra 59)'); if (nao && MOLDURA.visible) res.caixas.push('MOLDURA fora da metáfora (no quarto ou na rua)'); }
    // (D6 · regra 20) NENHUMA LETRA e Deus só LUZ: rolo de traços (decreto/pergaminho) proibido (a carta de Paulo é o rolo EM BRANCO); ninguém desenhado como "Deus"
    for (const [k] of vis) { const po = _pose[k] || {}; if (po.decreto || po.perg) res.caixas.push(`${k} com rolo de TRAÇOS (lê como escrita)`); if (k === 'deus') res.caixas.push('DEUS desenhado como pessoa (só luz: regra 20)'); }
    // ——— [103 · sessão 2] trazidas de 104/105/106 (as auditorias mais novas; cada uma com um caso em testeQuebra que PRECISA falhar) ———
    // (V1 · regra 196, de 104) SENTADO/AJOELHADO DE FRENTE LÊ EM PÉ: ninguém sentado nem ajoelhado nesta história
    for (const [k] of vis) { const po = _pose[k] || {}; if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO de frente (regra 196: lê em pé)`); }
    // (W11g · de 104, regra 198) TODO brilho com dono (glowPeito) fica a ≤ 0,8 m (no chão) do cartão dele NESTE quadro
    for (const g of GLOWS) { if (!g.visible || !g.userData.dono || g.material.opacity <= 0.02) continue; const c = cards[g.userData.dono]; if (!c || !c.m.visible) { res.caixas.push(`BRILHO de ${g.userData.dono} sem o cartão no quadro`); continue; }
      if (Math.hypot(g.position.x - c.m.position.x, g.position.z - c.m.position.z) > 0.8) { res.caixas.push(`BRILHO de ${g.userData.dono} longe dele (posto com a posição de outro quadro)`); break; } }
    // (W13 · regra 199, de 104 W13 / 106 V8) QUALQUER mão (punho 19 px, concha 26 px, palma aberta 64 px × palmasK) a menos de 3% da largura do contorno DESENHADO da própria
    //   cabeça com o cabelo e a barba (cabelo comprido: o bloco escuro até v 470; só barba: v 452), em pixels da TELA: lê como coçar a barba ou "oi"
    for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || po.frente || !D) continue;
      const top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178, dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
      const s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;   // pixels da tela por pixel do cartão
      for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, rTop = po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd') ? 64 * (po.palmasK ?? 1) : (po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')) ? 26 : 19;
        const rn = Math.hypot((u - 300 - (po.nega || 0)) / ax, (v - rTop - cv) / ay), d = (rn - 1) * Math.min(ax, ay) * esc;
        if (d < 0.03 * W) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d / W * 100).toFixed(1)}% do contorno da própria cabeça/barba (< 3%: regra 199)`); break; } } }
    // (W13p · revisão v104, regra 199) a mesma distância medida no DESENHO: os pixels do cabelo/barba/véu/turbante do cartão (cor exata da peça, lidos no canvas; o cabelo
    //   comprido de Jesus vai até v 485 e u 122–478, além da elipse acima), com o contorno de tinta (+8 px) e o tamanho da mão (punho 19, concha 40, palma 64 × palmasK),
    //   em pixels da TELA: < 3% da largura = ERRO
    for (const [k, c] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || po.frente || !D) continue; const pts = pixelsCabelo(k); if (!pts.length) continue;
      const s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
      for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, Hm = poseCartao(k, u, v), q = proj(Hm.x, Hm.y, Hm.z), hx = (q[0] + 1) / 2 * W, hy = (1 - q[1]) / 2 * H;
        const rH = po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd') ? 64 * (po.palmasK ?? 1) : (po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')) ? 40 : 19;
        let dm = 1e9; for (const [x, y] of pts) { const dd = (x - hx) ** 2 + (y - hy) ** 2; if (dd < dm) dm = dd; }
        const d = Math.sqrt(dm) - (rH + 8) * esc; if (d < 0.03 * W) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d / W * 100).toFixed(1)}% do cabelo/barba DESENHADO (< 3%: regra 199)`); break; } } }
    // (W13k · regras 66/172/187, de 105/106) toda palavra da fala com 2+ letras está na KEYS_I (o filtro de piscada a ±0,3 s depende dela): palavra sem chave = ERRO
    for (const [a, b, n] of FALA_W) if (n >= 2 && _t >= a && _t <= b && !KEYS_I.some(([s0, e0]) => s0 <= a + 1e-6 && e0 >= b - 1e-6)) res.caixas.push(`PALAVRA da fala em ${a.toFixed(2)}–${b.toFixed(2)} fora da KEYS_I (sem filtro de piscada)`);
    // (X3 · regra 77, de 106 revisão 2) BRAÇOS EM X pelos braços (ombro → cotovelo): os cotovelos no MEIO do peito (≥ 45 px para dentro do ombro) com os antebraços voltando para fora
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.frente || po.ora) continue; const bl = bracoPos(po.arms, -1), br = bracoPos(po.arms, 1);
      const cruza = (p1, p2, p3, p4) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0; };
      if (cruza(bl.sh, bl.cot, br.sh, br.cot) || (bl.cot[0] - bl.sh[0] >= 45 && bl.mao[0] < bl.cot[0] - 20 && br.sh[0] - br.cot[0] >= 45 && br.mao[0] > br.cot[0] + 20)) res.caixas.push(`${k}: BRAÇOS EM X (os cotovelos no meio do peito)`); }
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
const cortado = obj => { const b = new THREE.Box3().setFromObject(obj); if (b.isEmpty()) return false; { let x0 = 9, x1 = -9, y0 = 9, y1 = -9, atr = 0; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] >= 1) { atr++; continue; } x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); } if (atr === 8) return false; const toca = x1 > -1 && x0 < 1 && y1 > -1 && y0 < 1, dentro = !atr && x0 >= -1 && x1 <= 1 && y0 >= -1 && y1 <= 1; return toca && !dentro; }   /* [094] a caixa projetada cruza a borda (a árvore maior que o quadro também conta) */ let den = 0, fo = 0;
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
const SEED = { paulo: 1, fiel: 3, vizinha: 7, velho: 11, moco: 13, jesus: 5, irma1: 9, irma2: 15 };
// ——— [098 · regra 111] TABELA DE LUMINÂNCIA: um AMBIENTE só (a noite) no quintal e na rua: o mesmo céu azul-noite (nunca cinza: max−min ≥ 25), a mesma luz de lua
//     azulada com a luz quente da casa, e a MESMA cor dos cartões (luz) em todos os planos (regra 194: a cor da pessoa nunca muda; a luz é só brilho ATRÁS) ———
Object.assign(AMB, {
  noite: { top: '#142060', hor: '#3a5494', hs: '#a8b4e8', hg: '#5a4838', hi: 1.0, kc: '#ffc890', ki: 0.7, luz: '#f6f2f4', fog: '#2a3050', nuv: '#5a6488' },
  rua: { top: '#142060', hor: '#3a5494', hs: '#a8b4e8', hg: '#5a4838', hi: 1.7, kc: '#ffc890', ki: 1.1, luz: '#f6f2f4', fog: '#2a3050', nuv: '#5a6488' },   // a rua: a MESMA cor dos cartões (luz); só a luz do cenário sobe (o céu escuro ocupa o alto)
  // [103] o ALTO (a escada e o lugar de Jesus): a mesma noite azul da rua (a luz de Deus precisa de fundo escuro: regra 91)
  alto: { top: '#142060', hor: '#3a5494', hs: '#a8b4e8', hg: '#4a4a38', hi: 1.55, kc: '#c8d0f0', ki: 0.9, luz: '#f6f2f4', fog: '#2a3050', nuv: '#5a6488' },
  // [103] a HORTA da metáfora (moldura dourada): a CHUVA (céu azul-ardósia, luz fria e baixa) e depois a LUZ QUENTE (o mesmo céu azul clareando: a família do azul,
  //   nunca passa por cinza — regras 23/33; o "sol" é só a luz quente, nunca um disco: regra 28); a cor dos cartões (luz) nunca muda (regra 194)
  chuvaM: { top: '#2a3c84', hor: '#6a86c8', hs: '#b8c4e8', hg: '#4a4438', hi: 0.95, kc: '#b8c8f0', ki: 0.5, luz: '#f6f2f4', fog: '#4a5a88', nuv: '#8a90b8' },
  solM: { top: '#3a5cb0', hor: '#90b4e8', hs: '#ffe6c0', hg: '#6a5a3c', hi: 0.85, kc: '#ffc878', ki: 0.7, luz: '#f6f2f4', fog: '#8a9ac0', nuv: '#ffe8c8' },
});
// palavras de 4+ letras (lidas do JSON) e instantes de AÇÃO (regras 66/108/122/158/172): nunca pisca dentro de [início − 0,3; fim + 0,3], nem a ±0,3 s de uma AÇÃO,
//   nem nos primeiros 0,2 s de um plano
// [103 · W13, de 105/106] KEYS_I montada do JSON (partes/keys.js) com TODAS as palavras de 2+ letras da fala (a última também); FALA_W = todas as palavras [início, fim, letras]
const KEYS_I = [[0.081,0.321],[0.401,0.481],[0.561,0.641],[0.721,1.201],[1.241,1.361],[1.521,2.161],[2.401,2.641],[2.721,3.041],[3.121,3.281],[3.361,3.841],[3.961,4.081],[4.161,4.481],[4.561,4.641],[4.721,4.881],[4.961,5.801],[5.841,6.161],[6.241,6.641],[6.748,6.774],[6.801,6.881],[6.961,8.081],[8.201,8.321],[8.401,8.561],[8.801,9.601],[9.761,10.001],[10.081,10.321],[10.401,10.641],[10.681,10.881],[10.961,11.361],[11.441,11.601],[11.641,11.761],[11.841,11.921],[11.961,12.081],[12.161,12.241],[12.401,13.041],[13.161,13.361],[13.414,13.521],[13.601,13.921],[14.241,15.041],[15.081,15.361],[15.521,16.401],[16.521,16.641],[16.761,16.881],[17.001,17.121],[17.241,18.321],[18.361,18.641],[18.721,18.774],[18.801,19.361],[19.641,20.161],[20.241,20.321],[20.441,20.801],[20.881,20.961],[21.041,21.201],[21.281,21.761],[21.841,21.921],[22.001,22.241],[22.361,22.881],[23.041,23.441],[23.521,24.001],[24.081,24.241],[24.481,24.801],[24.881,25.041],[25.081,25.361],[25.441,26.401],[26.601,26.801],[26.828,26.881],[26.961,27.441],[27.521,27.601],[27.681,28.001],[28.081,28.161],[28.281,29.121],[29.161,29.281],[29.361,29.521],[29.601,30.321],[30.401,30.561],[30.601,31.281],[31.361,31.441],[31.521,32.081],[32.201,33.201],[33.481,33.641],[33.814,33.921],[34.001,34.561],[34.641,34.721],[34.801,35.361],[35.441,36.161],[36.241,36.321],[36.401,36.481],[36.561,37.281],[37.361,37.441],[37.481,37.681],[37.841,38.561],[38.761,38.881],[39.001,39.121],[39.361,40.001],[40.201,40.321],[40.401,41.281],[41.361,41.441],[41.601,42.721],[42.801,42.881],[42.961,43.001],[43.121,43.441],[43.481,43.601],[43.641,43.921],[44.001,44.561],[44.641,44.721],[44.801,45.681],[45.761,45.841],[45.921,46.481],[46.561,46.721],[46.801,46.961],[47.041,47.521],[47.761,48.081],[48.321,48.881],[48.961,49.041],[49.121,49.361],[49.521,49.761],[50.001,50.321],[50.361,50.481],[50.601,50.721],[50.881,51.521],[51.601,51.681],[51.761,51.921],[51.961,52.481],[52.521,52.561],[52.641,52.721],[52.801,52.961],[53.041,53.761]];
const FALA_W = [[0.081,0.321,5],[0.401,0.481,2],[0.561,0.641,3],[0.721,1.201,10],[1.241,1.361,4],[1.521,2.161,7],[2.241,2.281,1],[2.321,2.361,1],[2.401,2.641,6],[2.721,3.041,7],[3.121,3.281,6],[3.361,3.841,7],[3.961,4.081,2],[4.161,4.481,2],[4.561,4.641,3],[4.721,4.881,4],[4.961,5.801,8],[5.841,6.161,8],[6.241,6.641,8],[6.681,6.721,1],[6.748,6.774,3],[6.801,6.881,2],[6.961,8.081,11],[8.201,8.321,3],[8.401,8.561,4],[8.641,8.721,1],[8.801,9.601,5],[9.628,9.681,1],[9.761,10.001,5],[10.081,10.321,4],[10.401,10.641,3],[10.681,10.881,4],[10.961,11.361,7],[11.441,11.601,3],[11.641,11.761,3],[11.841,11.921,2],[11.961,12.081,4],[12.161,12.241,3],[12.281,12.321,1],[12.401,13.041,4],[13.081,13.121,1],[13.161,13.361,4],[13.414,13.521,4],[13.601,13.921,4],[14.241,15.041,4],[15.081,15.361,4],[15.521,16.401,5],[16.521,16.641,2],[16.761,16.881,3],[17.001,17.121,5],[17.161,17.201,1],[17.241,18.321,9],[18.361,18.641,4],[18.721,18.774,2],[18.801,19.361,8],[19.641,20.161,5],[20.241,20.321,2],[20.441,20.801,8],[20.881,20.961,3],[21.041,21.201,5],[21.281,21.761,8],[21.841,21.921,3],[21.948,21.974,1],[22.001,22.241,5],[22.361,22.881,4],[23.041,23.441,4],[23.521,24.001,5],[24.081,24.241,4],[24.281,24.321,1],[24.481,24.801,8],[24.881,25.041,2],[25.081,25.361,6],[25.441,26.401,6],[26.481,26.561,1],[26.601,26.801,5],[26.828,26.881,3],[26.961,27.441,10],[27.521,27.601,2],[27.681,28.001,5],[28.081,28.161,3],[28.281,29.121,8],[29.161,29.281,4],[29.361,29.521,3],[29.601,30.321,11],[30.401,30.561,3],[30.601,31.281,6],[31.361,31.441,4],[31.521,32.081,6],[32.201,33.201,10],[33.241,33.281,1],[33.321,33.361,1],[33.481,33.641,5],[33.681,33.761,1],[33.814,33.921,3],[34.001,34.561,4],[34.641,34.721,3],[34.801,35.361,9],[35.441,36.161,5],[36.241,36.321,3],[36.401,36.481,2],[36.561,37.281,7],[37.361,37.441,3],[37.481,37.681,4],[37.841,38.561,2],[38.601,38.641,1],[38.761,38.881,3],[39.001,39.121,5],[39.201,39.281,1],[39.361,40.001,5],[40.054,40.161,1],[40.201,40.321,4],[40.401,41.281,10],[41.361,41.441,3],[41.601,42.721,10],[42.801,42.881,4],[42.961,43.001,2],[43.041,43.081,1],[43.121,43.441,5],[43.481,43.601,2],[43.641,43.921,7],[44.001,44.561,9],[44.641,44.721,2],[44.801,45.681,5],[45.761,45.841,2],[45.921,46.481,3],[46.561,46.721,4],[46.801,46.961,6],[47.041,47.521,8],[47.761,48.081,5],[48.161,48.241,1],[48.321,48.881,8],[48.961,49.041,2],[49.121,49.361,3],[49.521,49.761,3],[49.841,49.921,1],[50.001,50.321,4],[50.361,50.481,3],[50.601,50.721,2],[50.881,51.521,5],[51.601,51.681,2],[51.761,51.921,5],[51.961,52.481,6],[52.521,52.561,3],[52.641,52.721,2],[52.801,52.961,3],[53.041,53.761,5]];
KEYS_I.push([2.24, 2.40], [4.16, 4.48], [11.64, 11.76], [12.16, 12.32], [37.84, 38.56]);   // [103] palavras curtas no auge do gesto (regra 187): "galera" (o e), "fé", "bem", "ama", "fé."
if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 30.601) < 1e-3); if (i >= 0) KEYS_I.splice(i, 1); }   // W13k: tira "chamou" (30,60) da lista
const KEYS = KEYS_I.map(x => x[0]);
const ACOES = [];   // (preenchida no fim do arquivo, com os instantes de ação de cada plano)
const CORTES = [];  // (idem: o início de cada plano)
const inicioPlano = t => CORTES.some(c => t >= c && t - c < 0.2);
const pertoChave = t => KEYS_I.some(([s, e]) => t >= s - 0.3 && t <= e + 0.3) || ACOES.some(k => Math.abs(t - k) <= 0.3) || inicioPlano(t);
const DIR = {};   // [098] ninguém parte nesta história
// ——— [084/085] AUDIT própria ———
let _tAnt = null, _grupo = null, _conta = [], _devora = null, _olhar = null, _precisaMoldura = false, _sonhoObjs = [], _origemDar = null;
let _aguas = [], _rioCorre = null, _rioAnt = null, _consolo = null;
let _maoPeito = null, _contaP = null, _levanta = null, _levIni = {}, _apoiados = [], _verbo = true, _angMin = 0;   // [094]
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
const ORA = { ...ikRamo(-1, 290, 548, -1), ...ikRamo(1, 310, 548, 1), ora: true };   // [103 · sessão 2 · regra 199] as mãos postas em v 548 (em v 505 ficavam a 0,9–2% da barba/véu)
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
// ═════════ [094] adereços desta história (desenhados, virados para a câmera, no traço e na paleta dos cartões: contorno ameixa) ═════════
// a BACIA de barro com ÁGUA (0,65 m × 0,34 m): a boca larga vista um pouco de cima, a água azul com reflexos e ondinhas; pegas = as duas bordas da boca
function desenhaBacia(g) {
  const corpo = () => { g.beginPath(); g.moveTo(14, 58); g.bezierCurveTo(26, 128, 70, 150, 135, 150); g.bezierCurveTo(200, 150, 244, 128, 256, 58); g.closePath(); };
  corpo(); const gr = g.createLinearGradient(0, 58, 0, 150); gr.addColorStop(0, '#d08a52'); gr.addColorStop(1, '#a85a30'); g.fillStyle = gr; g.fill();
  g.save(); corpo(); g.clip(); g.strokeStyle = 'rgba(120,60,30,.45)'; g.lineWidth = 5; for (const y of [86, 106]) { g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(135, y + 18, 270, y); g.stroke(); } g.restore();
  corpo(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  _ell(g, 135, 56, 124, 30, '#c87a48', 8);                      // a borda (o lábio de barro)
  _ell(g, 135, 58, 108, 22, '#4f9ee0', 0);                      // a ÁGUA (azul saturado: lê como água sem som, regra 107)
  g.strokeStyle = 'rgba(230,248,255,.9)'; g.lineWidth = 4; for (const [x, y, w] of [[96, 54, 30], [150, 62, 40], [190, 52, 22]]) { g.beginPath(); g.ellipse(x, y, w, 5, 0, 3.4, 6.0); g.stroke(); }
  g.beginPath(); g.ellipse(135, 58, 108, 22, 0, 0, 7); g.lineWidth = 4; g.strokeStyle = 'rgba(70,40,30,.7)'; g.stroke(); }
const BACIA = mkAdereco(270, 160, desenhaBacia, 0.0028);
const BACIA_PEGA = [[16, 60], [254, 60]], BACIA_FUNDO = [135, 150];
const COR_BACIA = '#c87a48';
// a TIGELA de COALHADA (0,52 m × 0,36 m): a tigela de madeira com o monte branco da coalhada por cima e uma colher de pau; pegas = as duas bordas
function desenhaTigela(g) {
  const corpo = () => { g.beginPath(); g.moveTo(16, 82); g.bezierCurveTo(30, 150, 80, 160, 120, 160); g.bezierCurveTo(160, 160, 210, 150, 224, 82); g.closePath(); };
  // o monte de coalhada (branco quente, com as ondas da colher)
  g.beginPath(); g.moveTo(34, 84); g.bezierCurveTo(40, 30, 90, 18, 122, 22); g.bezierCurveTo(160, 18, 204, 34, 208, 84); g.closePath(); g.fillStyle = '#fbf6ea'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(200,184,150,.8)'; g.lineWidth = 4; for (const [x, y] of [[80, 50], [130, 40], [170, 58]]) { g.beginPath(); g.arc(x, y, 16, 3.5, 5.9); g.stroke(); }
  corpo(); const gr = g.createLinearGradient(0, 82, 0, 160); gr.addColorStop(0, '#b07a44'); gr.addColorStop(1, '#7a4a24'); g.fillStyle = gr; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  _ell(g, 120, 82, 106, 14, '#c48a50', 7); }
const TIGELA = mkAdereco(240, 170, desenhaTigela, 0.0022);
const TIGELA_PEGA = [[18, 86], [222, 86]], TIGELA_FUNDO = [120, 160];
const COR_TIGELA = '#fbf6ea';   // o que se vê (e o que contrasta com o manto azul de Abraão): o monte branco da coalhada
let _jcAnt = null, _visAnt = null;   // [088 revisão] o último quadro do plano anterior (AUDIT de jump cut e de pose no corte)
const INS = { m: { visible: false } };   // (088: o insert do anel; aqui não existe)
// [090 · v91 rev] objeto grande seguro com os COTOVELOS COLADOS ao corpo (o ramo do cotovelo para DENTRO): nunca "mão na cintura" nem braço em T (regras 4/133)
const ikDentro = (sd, u, v) => { const r = [1, -1].map(q => ikRamo(sd, u, v, q)), c = r.map(x => sd * (bracoPos({ ...SOLTO_O, ...x }, sd).cot[0] - OMBRO[sd])); return c[0] <= c[1] ? r[0] : r[1]; };
function seguraColado(k, A, pegas, C, luzc) { poeAdereco(A, C, luzc, 'c'); const a = ptAdereco(A, ...pegas[0]), b = ptAdereco(A, ...pegas[1]), po = _pose[k] || {}, ln = po.lean || 0;
  const [ua, va] = ln ? noDesenho(k, a, 0, ln) : uvVis(k, a), [ub, vb] = ln ? noDesenho(k, b, 0, ln) : uvVis(k, b);
  return { arms: { ...SOLTO_O, ...ikDentro(-1, ua, va), ...ikDentro(1, ub, vb) }, pegas: [a, b] }; }
// [090 · v91 rev · regras 4/82/183] MÃO NO PEITO ALTA: o punho em v 470 (cinto v 610, queixo v 430: 0,78 da distância, ≥ 2/3), o cotovelo baixo; entra pelo gesto() (por DENTRO)
const PEITO_A = { ...SOLTO_O, ...ikBaixo0(-1, 285, 470) };
function ikBaixo0(sd, u, v) { const r = [1, -1].map(q => ikRamo(sd, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO_O, ...x }, sd).cot[1]); return c[0] >= c[1] ? r[0] : r[1]; }
const peitoA = k => gesto(PEITO_A, k);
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
// ═════════ [098] posições e poses de cada cena ═════════
const FK = [FX - 0.15, 0.0];   // o fiel no meio do quarto (1,7 m da parede do fundo): de pé e, depois, DE JOELHOS (as solas à vista, câmera ≥ 35°: regras 1/53/57)
const RV = [RX - 1.12, -0.9], RO = [RX + 0.02, -0.95], RM = [RX + 1.14, -0.9];   // os três da rua, cada um diante da sua porta (1,1 m entre eles: as cabeças nunca encostam)
// [revisão v99 · regras 4/82/183] a MÃO NO PEITO aprovada (a PEITO_I da 090: a mão esquerda DEITADA sobre o peito, sem concha — a concha lia "segura uma tigelinha"),
//   com o mesmo ramo do cotovelo e o alvo um pouco mais alto (v 484 em vez de 505), para ficar a ≥ 2/3 do cinto ao queixo mesmo com o rosto erguido; a direita desce solta
const PEITO_C = { ...SOLTO_O, ...ikRamo(-1, 262, 484, -1) };
// [revisão v99, 2ª] a mão DIREITA desce pela LATERAL do corpo (nunca atravessando a barriga): 1º ela se abre para fora até o braço quase reto (0,09 s: o braço em T dura ≤ 3
//   quadros), depois o braço reto desce como um pêndulo pelo lado de fora até solto (a mão sempre por fora do cotovelo: nada de "mão no quadril", regras 4/82)
const LAT_A = [372, 500], LAT_TH0 = 0.95, LAT_TH1 = Math.atan2(421.46 - 386, 689.64 - 455), LAT_B = [386 + 240 * Math.sin(LAT_TH0), 455 + 240 * Math.cos(LAT_TH0)], LAT_FL = 0.1;
//   (a abertura dura 0,05 s — no máximo 1 quadro no meio, já longe do ombro; o pêndulo vai com o braço RETO, r = 240, e só no fim dobra até o solto, no mesmo ramo do cotovelo)
const bracoLateral = k => { k = clamp(k); if (k >= 1) return { armR: SOLTO_O.armR, bendR: SOLTO_O.bendR };
  if (k < LAT_FL) { const q = k / LAT_FL; return ikRamo(1, lerp(LAT_A[0], LAT_B[0], q), lerp(LAT_A[1], LAT_B[1], q), 1); }
  const q = sm((k - LAT_FL) / (1 - LAT_FL)), th = lerp(LAT_TH0, LAT_TH1, q), r = q < 0.85 ? 240 : lerp(240, 235.6, (q - 0.85) / 0.15); return ikRamo(1, 386 + r * Math.sin(th), 455 + r * Math.cos(th), 1); };
const peitoC = k => { k = clamp(k); const e = reta(PERGUNTA, PEITO_C, k), d = bracoLateral(k);
  return { armL: e.armL, bendL: e.bendL, armR: d.armR, bendR: d.bendR, ...(k < 0.12 ? { concha: true } : {}) }; };
// (17) "aperto no peito": a mão APERTA de leve contra o peito (o alvo entra 8 px e desce 4 px, devagar) — k 0..1
const peitoAperta = k => ({ ...SOLTO_O, ...ikRamo(-1, 262 + 8 * k, 484 + 4 * k, -1) });
const oraSolta = k => conchaDe(SOLTO_O, 1 - k, ORA);   // as mãos postas descem por DENTRO até o braço solto (regras 4/82)
// a câmera pelo ÂNGULO: alvo al, yaw em graus (0 = de frente, + = da direita), distância D (3D) e elevação ang em graus (acima do alvo)
const cAng = (al, yaw, D, ang) => [al[0] + Math.sin(yaw * Math.PI / 180) * D * Math.cos(ang * Math.PI / 180), al[1] + D * Math.sin(ang * Math.PI / 180), al[2] + Math.cos(yaw * Math.PI / 180) * D * Math.cos(ang * Math.PI / 180)];
// ——— [098] as LUZES (Deus só como luz; o Espírito como luz suave): sempre ATRÁS do cartão (regra 13), nunca disco (regra 28), nunca tingindo o cartão (regra 194) ———
// CONTRALUZ do Espírito (branco-azulado, pool 'e'): duas peças atrás dos OMBROS (o centro escondido atrás do cartão, regra 28), altas o bastante para não cortar no chão
//   e com o alto abaixo do topo da cabeça (regra 13)
function contraluz(k, o, tipo = 'e') { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 470), 0.15), Q = atras(poseCartao(k, 300, 480), 0.15), s = cards[k].m.scale.x; glowT(tipo, P.x, P.y, P.z, 0.98 * s, 0.5 * o, 1.6 * s); glowT(tipo, Q.x, Q.y, Q.z, 1.08 * s, 0.2 * o, 1.75 * s); _luzAtras.push(k); }
// os GEMIDOS do Espírito ([revisão v99, 2ª] eram lóbulos para os lados = "asas de anjo" + o brilho de cima = cruz): agora um PULSO REDONDO (1:1) ATRÁS DO PEITO,
//   que cresce de forma concêntrica de 0,6 a 1,2 m (o miolo visível ≤ a largura dos ombros, nunca em pontas) e se apaga, em 1,5 s; abaixo do topo da cabeça
function ondas(k, t, t0s, o = 1) { const P0 = atras(poseCartao(k, 300, 540), 0.15), s = cards[k].m.scale.x;
  for (const t0 of t0s) { const a = t - t0; if (a < 0 || a > 1.5) continue; const f = a / 1.5, sz = (0.6 + 0.6 * Math.sqrt(f)) * s, op = o * Math.min(1, a / 0.15) * (1 - f * f);
    for (let i = 0; i < 2; i++) { const m = glowT('e', P0.x, P0.y, P0.z, sz, op, sz); if (m) { m.userData.ondaDe = k; _ondas.push(m); } } } }   /* duas camadas iguais: o miolo com contraste ≥ 40 */
// a COLUNA de Deus (dourada, larga, da fonte FORA do quadro até a POÇA no chão: regras 28/103/128), centrada ATRÁS de quem recebe (regras 61/80)
const CIL_D = mkCil(0.62, 9, '#ffd070', '#fff0c8', 0.17, 0.045);
const POCA_D = mkPoca(); CIL_D.poca = POCA_D; CILS.push(CIL_D);
function colunaDeus(k, o) { const P = cards[k].m.position, Q = atras(P, 0.72); CIL_D.G.position.set(Q.x, 4.5, Q.z);   /* a base no CHÃO (atrás do degrau), a poça no topo dele */   /* [103] o cilindro INTEIRO atrás do cartão (raio 0,6 a 0,72 m para trás, na direção da câmera): nunca na frente do rosto */ POCA_D.position.set(P.x, P.y + 0.045, P.z + 0.05);   /* [103] em cima do degrau: a poça no topo dele */ POCA_D.scale.set(1.0, 0.7, 1); luzSobre(CIL_D, POCA_D, o);
  if (o > 0.05) _perdao = { quem: k, C: CIL_D, outro: null }; }
// [098 · regra 195] o CONTORNO DESENHADO da cabeça de k, lido nos PIXELS do canvas do cartão (o que foi pintado: cabeça, orelhas, cabelo, barba, véu, turbante).
//   A região segue o rosto REAL da pose (sentado/ajoelhado, bob, aceno, queixo, nega e o lean, que gira tudo em volta do pé); é larga o bastante para o véu (u ± 196),
//   o turbante (v − 217) e a barba/cabelo comprido (v + 180), e para no pescoço (antes dos ombros, v 478). Devolve: borda (pontos no mundo), tela (os que estão na tela,
//   em px) e dentro(P): o ponto P do mundo, visto da câmera, cai num pixel OPACO dessa cabeça?
let _vaoMin = 1e9;
// [revisão v104 · regra 199] os pixels (na tela) do cabelo, da barba, do véu e do turbante do cartão k: a cor EXATA da peça (± 10 por canal; o contorno de tinta fica de fora)
function pixelsCabelo(k) { const c = cards[k], D = ELENCO[k], q = c.q, cores = [D.cabelo, D.barba, D.capuz, D.turbante].filter(Boolean).map(h => { const x = new THREE.Color(h).getHex(); return [x >> 16 & 255, x >> 8 & 255, x & 255]; });
  if (!cores.length) return []; const u0 = 20, u1 = 580, v0 = 40, v1 = 500, x0 = Math.floor((u0 + 100) * q), y0 = Math.floor(v0 * q), w = Math.ceil((u1 - u0) * q), h = Math.ceil((v1 - v0) * q), img = c.g.getImageData(x0, y0, w, h).data, out = [];
  for (let v = v0; v < v1; v += 4) for (let u = u0; u < u1; u += 4) { const px = Math.min(w - 1, Math.round((u + 100) * q) - x0), py = Math.min(h - 1, Math.round(v * q) - y0), i = (py * w + px) * 4; if (img[i + 3] < 200) continue;
    if (!cores.some(([r, g, b]) => Math.abs(img[i] - r) <= 10 && Math.abs(img[i + 1] - g) <= 10 && Math.abs(img[i + 2] - b) <= 10)) continue;
    const P = doCartao(k, u, v), s = proj(P.x, P.y, P.z); if (s[2] < 1) out.push([(s[0] + 1) / 2 * W, (1 - s[1]) / 2 * H]); }
  return out; }
const PASSO_C = 3;   // a amostra no desenho (unidades do cartão: 1 = 2 mm)
function contornoCabeca(k) {
  const c = cards[k]; if (!c.m.visible) return null; const po = _pose[k] || {}, q = c.q;
  const desce = 210 * (po.aj || 0) + (po.aj ? 0 : 150 * (po.sd || 0)) + (po.bob || 0) * 1000;
  const cu = 300 + (po.nega || 0), cv = 275 + desce + (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0);
  const U0 = cu - 235, U1 = cu + 235, V0 = cv - 245, V1 = cv + 182, a = (po.lean || 0) * Math.PI / 180;
  const rot = (u, v, s = 1) => { const du = u - 300, dv = v - 975; return [300 + du * Math.cos(s * a) - dv * Math.sin(s * a), 975 + du * Math.sin(s * a) + dv * Math.cos(s * a)]; };
  const cs = [[U0, V0], [U1, V0], [U0, V1], [U1, V1]].map(([u, v]) => rot(u, v));
  const bu0 = Math.max(-100, Math.min(...cs.map(p => p[0]))), bu1 = Math.min(700, Math.max(...cs.map(p => p[0]))), bv0 = Math.max(0, Math.min(...cs.map(p => p[1]))), bv1 = Math.min(1000, Math.max(...cs.map(p => p[1])));
  if (bu1 <= bu0 || bv1 <= bv0) return null;
  const x0 = Math.floor((bu0 + 100) * q), y0 = Math.floor(bv0 * q), w = Math.max(1, Math.ceil((bu1 - bu0) * q)), h = Math.max(1, Math.ceil((bv1 - bv0) * q));
  const img = c.g.getImageData(x0, y0, w, h).data;
  const nu = Math.floor((bu1 - bu0) / PASSO_C) + 1, nv = Math.floor((bv1 - bv0) / PASSO_C) + 1, op = new Uint8Array(nu * nv);
  const naRegiao = (u, v) => { const [uu, vv] = rot(u, v, -1); return uu >= U0 && uu <= U1 && vv >= V0 && vv <= V1; };
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const u = bu0 + i * PASSO_C, v = bv0 + j * PASSO_C; if (!naRegiao(u, v)) continue;
    const px = Math.min(w - 1, Math.round((u + 100) * q) - x0), py = Math.min(h - 1, Math.round(v * q) - y0); if (img[(py * w + px) * 4 + 3] > 128) op[j * nu + i] = 1; }
  const borda = [], tela = [];
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { if (!op[j * nu + i]) continue;
    if (i > 0 && i < nu - 1 && j > 0 && j < nv - 1 && op[j * nu + i - 1] && op[j * nu + i + 1] && op[(j - 1) * nu + i] && op[(j + 1) * nu + i]) continue;
    const P = doCartao(k, bu0 + i * PASSO_C, bv0 + j * PASSO_C); borda.push(P); const s = proj(P.x, P.y, P.z);
    if (s[2] < 1 && Math.abs(s[0]) <= 1 && Math.abs(s[1]) <= 1) tela.push([(s[0] + 1) / 2 * W, (1 - s[1]) / 2 * H]); }
  const dentro = P => { const [u, v] = uvVis(k, P); const i = Math.round((u - bu0) / PASSO_C), j = Math.round((v - bv0) / PASSO_C); return i >= 0 && i < nu && j >= 0 && j < nv && op[j * nu + i] === 1; };
  return { borda, tela, dentro };
}

// o ik com o MESMO ramo do cotovelo de outra pose (P): a mão anda entre as duas sem o cotovelo virar (regra 48)
function ikMesmo(sd, u, v, P) { return ikRamo(sd, u, v, ramoDe(_angPad(P), sd)); }
const MAO_BOCA = { ...SOLTO_O, ...ikRamo(1, 330, 392, 1), bracoFrente: 'd' };   // Sara ri POR DENTRO: a mão direita cobre a boca (o braço por cima do rosto)
const MESA_MAOS = { ...ikG(-1, 228, 535), ...ikG(1, 372, 535) };   // (o ramo do cotovelo do gesto(): junto do corpo, o mesmo do caminho por dentro)   // sentado: as duas mãos pousadas na beira do tampo (à vista nos closes: regra 156)
const PAO_MESA = { ...MESA_MAOS, ...ikBaixo0(1, 368, 535) };                     // o pão na mão, à altura do peito (acima do tampo)
const COME_P = { ...MESA_MAOS, ...ikMesmo(1, 336, 428, PAO_MESA), bracoFrente: 'd' };    // o pão levado à boca
const TU_LS = { ...SOLTO_O, ...ikFora(-1, 120, 548), concha: 'e' };            // a palma esquerda para cima, na direção de quem está à esquerda (curta: regra 156)
const TU_RS = { ...SOLTO_O, ...ikFora(1, 480, 548), concha: 'd' };             // a palma direita para cima, curta
const TU_C = { ...MESA_MAOS, ...ikMesmo(-1, 140, 552, MESA_MAOS), concha: 'e' };            // a palma esquerda para cima, CURTA (nos closes: a mão longe da borda, regra 156)
const tuC2 = k => ({ ...MESA_MAOS });   // sentado, quem fala mantém as mãos no tampo e vira a cabeça para quem ouve (a palma curta ao lado do ombro levantava o cotovelo: regras 132/176)   // da mão no tampo à palma curta: reta, com o ramo do cotovelo fixo (regras 5/48)
const ABRE_SENT = { ...ikMesmo(-1, 140, 515, MESA_MAOS), ...ikMesmo(1, 460, 515, MESA_MAOS), concha: true };   // sentado: os braços abertos, palmas para cima
const abreSent = k => ({ ...reta(MESA_MAOS, ABRE_SENT, k), ...(k > 0.5 ? { concha: true } : {}) });
const tuLS = k => ({ ...angMix(SOLTO_O, TU_LS, k), ...(k > 0.5 ? { concha: 'e' } : {}) });
const tuRS = k => ({ ...angMix(SOLTO_O, TU_RS, k), ...(k > 0.5 ? { concha: 'd' } : {}) });
const abreP = k => ({ ...flexiona(SOLTO_O, ABRE_P, k), ...(k > 0.5 ? { concha: true } : {}) });
// [regra 1/57/64] o ângulo da câmera de cima (graus) até o alvo
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
// bicho ou peça inteira no quadro em TODO o plano? (amostras da câmera do plano); se não, sai do plano inteiro (regras 6/68)
const _inteiroCache = {};
function inteiroNoPlano(nome, obj) { const key = _cena + nome; if (key in _inteiroCache) return _inteiroCache[key]; let ok = true;
  for (const tt of [0, 1, 2, 3].map(i => _camSpec.a + (_camSpec.b - 1e-3 - _camSpec.a) * i / 3)) { _camSpec.f(tt); const c = caixaTela([obj]); if (!c || c.atras || c.x0 < -0.98 || c.x1 > 0.98 || c.y0 < -0.98 || c.y1 > 0.98) ok = false; }
  _camSpec.f(_t); return (_inteiroCache[key] = ok); }
// [094] câmera ALTA (ângulo ≥ ang graus até o alvo: regras 1/57) na distância que deixa todos os pontos (pessoas de ±0,5 m, do pé a 1,8 m) dentro de |x| ≤ m e |y| ≤ 0,95
const _altoCache = {};
function fitAlto(key, al, yaw, ang, fov, pts, m = 0.88) { if (_altoCache[key]) return _altoCache[key]; let d = 1.5;
  for (; d < 40; d += 0.04) { const dy = d * Math.tan(ang * Math.PI / 180); camAt(pos(al, yaw, d, dy), al, fov, false); const Rr = camR(); let ok = true;
    for (const [x, z] of pts) for (const y of [0.0, 1.8]) for (const sg of [-0.5, 0.5]) { const q = proj(x + Rr.x * sg, y, z + Rr.z * sg); if (q[2] >= 1 || Math.abs(q[0]) > m || Math.abs(q[1]) > 0.97) ok = false; }
    if (ok) break; }
  return (_altoCache[key] = pos(al, yaw, d, d * Math.tan(ang * Math.PI / 180))); }
const ABRE_C = { ...ikBaixo0(-1, 120, 520), ...ikBaixo0(1, 480, 520), concha: true };   // os braços abertos para os lados à altura do peito, palmas para cima (alegria/convite; nunca "mão na cintura")
const abreC = k => ({ ...angMix(SOLTO_O, ABRE_C, k), ...(k > 0.5 ? { concha: true } : {}) });
const NAO_S = { ...SOLTO_O, ...ikBaixo0(1, 340, 545), palmas: 'd' };   // "não": a palma à frente do PEITO (baixa, no meio: regra 3)
const naoS = k => { const P = flexiona(SOLTO_O, NAO_S, k); return { ...SOLTO_O, armR: P.armR, bendR: P.bendR, ...(k > 0.5 ? { palmas: 'd' } : {}) }; };
const TU_LB = { ...SOLTO_O, ...ikBaixo0(-1, 165, 548), concha: 'e' };   // de pé: a palma esquerda para cima, curta, o cotovelo BAIXO (nada de braço em T)
const tuLB = k => ({ ...reta(SOLTO_O, TU_LB, k), ...(k > 0.5 ? { concha: 'e' } : {}) });
const OFERECE_S = { ...ikMesmo(-1, 238, 515, MESA_MAOS), ...ikMesmo(1, 362, 515, MESA_MAOS), concha: true };   // sentado: as duas mãos em concha, palmas para cima, à frente do peito ("tem alguma coisa impossível?")
const ofereceS = k => ({ ...reta(MESA_MAOS, OFERECE_S, k), ...(k > 0.5 ? { concha: true } : {}) });
// das mãos no tampo para o braço solto sem passar pela "mão no quadril": 1º só os antebraços giram para FORA e para baixo (o cotovelo parado), depois o braço desce (regras 4/82)
const MESA_FORA = { ...MESA_MAOS, ...antebraco(_angPad(MESA_MAOS), -1, 40, 720, 1), ...antebraco(_angPad(MESA_MAOS), 1, 560, 720, 1) };
const soltaMesa = (k1, k2) => conchaDe(SOLTO_O, 1 - (k1 + k2) / 2, MESA_MAOS);
// [v95 rev · 6] sentado, quem FALA mostra a palma PARA CIMA acima do tampo: a mão direita à frente do peito (u 345, v 505: 117 px da outra, nunca "mãos juntas"),
//   o cotovelo para fora e para BAIXO (nada de braço em T: o gesto para o lado levantava o cotovelo)
const FALA_S = { ...MESA_MAOS, ...ikMesmo(1, 345, 505, MESA_MAOS), concha: 'd' };
const falaS = k => ({ ...reta(MESA_MAOS, FALA_S, k), ...(k > 0.5 ? { concha: 'd' } : {}) });
// [v95 rev · 7] a mão de Abraão DEITADA no peito (a palma em concha, horizontal, em v 488: abaixo da barba e ≥ 2/3 do cinto ao queixo)
const PEITO_DEIT = { ...SOLTO_O, ...ikBaixo0(-1, 290, 488), concha: 'e' };
const peitoDeit = k => ({ ...gesto(PEITO_DEIT, k), ...(k > 0.5 ? { concha: 'e' } : {}) });
// [v95 rev · 3] a distância que deixa os pontos (cartão de ±0,46 m, do pé a 1,8 m) dentro de |x| ≤ m: para a travessia a três com 0,8 m entre eles
const _fit2 = {};
function fitD2(key, al, yaw, dy, fov, pts, m = 0.98, hw = 0.46) { if (_fit2[key]) return _fit2[key]; let d = 2.0;
  for (; d < 40; d += 0.02) { camAt(pos(al, yaw, d, dy), al, fov, false); const Rr = camR(); let ok = true;
    for (const [x, z] of pts) for (const y of [0.15, 1.8]) for (const sg of [-hw, hw]) { const q = proj(x + Rr.x * sg, y, z + Rr.z * sg); if (q[2] >= 1 || Math.abs(q[0]) > m) ok = false; }
    if (ok) break; }
  return (_fit2[key] = d); }
const LEV = 1.36;   // quanto os três andam no plano 29 (m)

const FAMILIA = e => ({ angry: 'raiva', bravo: 'raiva', grita: 'raiva', firme: 'raiva', falaFirme: 'raiva', focus: 'raiva', falaFocus: 'raiva', corajoso: 'raiva', falaCorajoso: 'raiva',
  sad: 'triste', falaTriste: 'triste', medo: 'triste', falaMedo: 'triste', chora: 'triste', falaChora: 'triste', angustia: 'triste', falaAngustia: 'triste', tired: 'triste', abatido: 'triste',
  alegre: 'alegre', falaAlegre: 'alegre', happy: 'alegre', serenoSorri: 'alegre', ternura: 'alegre', ri: 'alegre', choque: 'choque', falaChoque: 'choque', surprised: 'choque',
  perplexo: 'duvida', confuso: 'duvida', falaConfuso: 'duvida', sorrisoFalso: 'trama', disfarca: 'trama' })[e] || 'neutro';   // [103 · de 100 rev + 101] a família da expressão no corte (regra 81)
// ═════════ [103] posições, poses e luzes ═════════
const PK = [FX - 0.15, 0.0];                          // Paulo no quarto (de pé, a carta aberta nas mãos)
const RUA4 = { vizinha: [RX - 1.2, -0.9], velho: [RX - 0.4, -0.95], fiel: [RX + 0.4, -0.9], moco: [RX + 1.2, -0.95] };   // a galera, cada um diante de uma porta
const HF = [HX - 0.55, 0.1];                          // o fiel na horta, à esquerda da muda
const JF = [JX - 0.48, 0.0], JJ = [JX + 0.48, 0.0];   // o fiel e Jesus lado a lado
const IRM = { jesus: [J2X, 2.6], fiel: [J2X - 0.75, 0.0], moco: [J2X + 0.75, 0.0], vizinha: [J2X - 1.32, -1.75], velho: [J2X + 1.32, -1.75], irma1: [J2X - 0.7, -3.1], irma2: [J2X + 0.7, -3.1] };   // a CUNHA: Jesus na ponta, à frente; ninguém atrás dele
// a CARTA (o rolo EM BRANCO de 076, sem letra nem traço): aberta entre as mãos à altura do peito (v 486: acima de 2/3 do cinto ao queixo e fora da faixa da regra 197),
//   as mãos a 112–128 px uma da outra (nunca "juntas no meio"), cada uma do seu lado
// [103 · sessão 2 · regras 199/197/4/77] a carta em v 486 deixava a mão a 1,1% da barba de Paulo; a carta mais baixa com as mãos juntas punha o cotovelo para fora (W12/quadril)
//   ou no meio do peito (braços em X). Saída: a carta aberta com os braços QUASE RETOS, as mãos sob os ombros (u 200/400, v 690), os olhos nela (a = v ignorado)
const cartaPose = (ab = 1, v = 690, du = 0) => ({ ...ikRamo(-1, 200 + du, 690, 1), ...ikRamo(1, 400 + du, 690, -1), carta: true });
// o 'NÃO' (de 101, aprovado): a palma à frente do PEITO (v 489, ≥ 2/3 do cinto ao queixo), o cotovelo baixo; sai e volta pelo gesto() (por dentro)
const NAO_D = { ...SOLTO_O, ...ikBaixo(1, 334, 489), palmas: 'd' };
// as CONCHAS ALTAS (de 101, aprovadas: ≥ 2/3 do cinto ao queixo, regra 197) — "palmas para cima" de quem não entende e o gesto que os irmãos copiam de Jesus
const CONCHA_A = { ...ikRamo(-1, 140, 505, 1), ...ikRamo(1, 460, 505, -1), concha: true };   // [103 · sessão 2 · regra 199, como a ESP da 106] as mãos abertas para os lados (u 140/460), o cotovelo logo abaixo do ombro: longe da barba
const CONCHA_AE = { ...SOLTO_O, armL: CONCHA_A.armL, bendL: CONCHA_A.bendL, concha: 'e' };   // [sessão 2 · regra 121] só a mão ESQUERDA aberta (quatro lado a lado: as duas abertas encontravam as do vizinho)
const conchaAE = k => { k = sm(clamp(k)); return { ...angMix(SOLTO_O, CONCHA_AE, k), ...(k > 0.5 ? { concha: 'e' } : {}) }; };
const ORA_B = { ...ikRamo(-1, 290, 600, -1), ...ikRamo(1, 310, 600, 1), ora: true };   // [sessão 2 · regra 199] mãos postas BAIXAS para quem fica pequeno no plano aberto (os véus ficam longe)
// [revisão v104 · regra 199] a concha PRÓPRIA de Jesus: as palmas para fora e ABAIXO da ponta do cabelo comprido e da barba (o bloco pintado vai até v 485, u 122–478),
//   o cotovelo baixo sob o ombro (ramo +1: o ramo −1 sugerido punha o cotovelo para fora e caía na 'mão no quadril', regras 4/82); entra como pêndulo (angMix)
const CONCHA_J = { ...ikRamo(-1, 130, 612, 1), ...ikRamo(1, 470, 612, -1), concha: true };
const conchaJ = k => { k = sm(clamp(k)); return { ...angMix(SOLTO_O, CONCHA_J, k), ...(k > 0.5 ? { concha: true } : {}) }; };
const conchaA = k => { k = sm(clamp(k)); return { ...angMix(SOLTO_O, CONCHA_A, k), ...(k > 0.5 ? { concha: true } : {}) }; };   // [sessão 2, como a espM da 106] o braço sobe como pêndulo: o cotovelo fica sob o ombro (o conchaDe passava em 'ombro em T')
// os braços ABERTOS à altura do PEITO (de 101: v 480, nunca "mão na cintura"), palmas para cima — "glorificou"
const ABRE_S = { ...ikBaixo(-1, 112, 480), ...ikBaixo(1, 488, 480), concha: true };
const abreS = k => ({ ...angMix(SOLTO_O, ABRE_S, k), ...(k > 0.5 ? { concha: true } : {}) });
// a subida: [instante do pulo, degrau de chegada]; o pulo dura 0,45 s, o x anda reto (≥ 0,5 m/s) e a altura chega ao topo do degrau seguinte ANTES de o pé passar a borda
const SALTOS = [[30.95, 0], [32.25, 1], [39.40, 2], [40.45, 3]], SALTO_D = 0.45;
function naEscada(t) { let i0 = -1;
  for (const [th, to] of SALTOS) { if (t >= th + SALTO_D) { i0 = to; continue; } if (t < th) break;
    const k = (t - th) / SALTO_D, a = emPe(to - 1), b = emPe(to), y = a[2] + (b[2] - a[2]) * sm(Math.min(1, k / 0.42)) + 0.06 * Math.sin(Math.PI * k);
    return { x: lerp(a[0], b[0], k), z: lerp(a[1], b[1], k), y, k, de: to - 1, para: to }; }
  const q = emPe(i0); return { x: q[0], z: q[1], y: q[2], k: null, de: i0, para: i0 }; }
// o BRILHO ATRÁS dele, degrau a degrau (só cresce): no chão depois de "predestinou" 0,3; degraus 1–4: 0,45 · 0,6 · 0,8 · 1,0 (no pulo, sobe com o pé)
const NIVEL = [0.3, 0.45, 0.6, 0.8, 1.0];
const brilhoDegrau = q => q.k === null ? NIVEL[q.de + 1] : lerp(NIVEL[q.de + 1], NIVEL[q.para + 1], sm(q.k));
// o brilho inteiro em t: nasce em "predestinou" (29,55), cresce com os degraus e com "declarado justo" (34,8) e "pela fé" (38,0); em "glorificou" (41,6) fica pleno;
//   só no fim (os braços descem, 44,85) ele baixa um pouco
const luzEscada = (t, q) => ease(t, 29.55, 30.2) * (brilhoDegrau(q) + 0.25 * ease(t, 34.8, 35.4) + 0.15 * ease(t, 38.0, 38.5) + 0.45 * ease(t, 41.6, 42.2) - 0.25 * ease(t, 44.85, 45.45));
// [regra 198 · de 101] todo efeito preso a um cartão (contraluz, coluna, brilho do peito, chuva e caos que desviam dos rostos) é posto DEPOIS do pessoa() do quadro:
//   o plano empilha a função em _depois e o fim do render(t) a executa — nada usa a posição do cartão de outro quadro
let _depois = [];
const depois = f => { _depois.push(f); };
let _plantaIni = {}, _meio = {}, _nivel = null, _nivelAnt = null, _caos = [], _planta = null, _degTopo = null, _luzQuem = [];
// o CAOS (regra 107: as MESMAS gotas da chuva, azuis, girando soltas acima das cabeças) e depois PUXADO: as gotas apertam a espiral, sobem para fora do quadro e ficam
//   douradas. Sempre ≥ 0,55 m acima do topo das cabeças (nunca no rosto nem "coroa": regras 12/116) e atrás do plano dos cartões
// [revisão v104] as gotas giravam em volta do próprio eixo e liam como CACOS: agora cada gota aponta a ponta PARA TRÁS do movimento (a forma de gota que cai) e deixa
//   um RASTRO de duas gotas menores pelo mesmo caminho em espiral (as posições de 0,06 e 0,12 s antes: puro em t, regra 198). 24 gotas × 3 = as 72 do pool
function caosPos(i, tt, C, kp) { const ph = rnd(i * 5.1) * 6.28, w = 0.9 + rnd(i * 2.3) * 1.3,   /* [revisão v104 2] todas no MESMO sentido: um redemoinho (sentidos opostos cruzavam os traços em X) */ r0 = 0.6 + rnd(i * 3.7) * 1.9, y0 = C.y + rnd(i * 1.9) * 0.85;
  const kk = clamp((kp - rnd(i * 4.4) * 0.35) / 0.65), r = r0 * (1 - 0.85 * sm(kk)), a = ph + tt * w + kk * 6, y = y0 + 2.4 * kk * kk;
  return { P: V3(C.x + r * Math.cos(a), y + 0.12 * Math.sin(tt * 3 + ph), C.z + 0.15 * r * Math.sin(a)), kk }; }
const _gAzul = new THREE.Color('#a8d4f6'), _gOuro = new THREE.Color('#ffc21a'), _eAzul = new THREE.Color('#1a4a7a'), _eOuro = new THREE.Color('#ff9a00'), _Y = V3(0, 1, 0);
function caos(t, C, o, kp, kpAt = () => kp) {
  // [revisão v104 2] cada gota é o TRAÇO DA CHUVA do plano 3 (a mesma gota, na mesma linguagem), apontado na TANGENTE do caminho, com um RASTRO de dois traços menores
  //   pelo mesmo caminho em espiral (0,06 e 0,12 s antes): a chuva levada pelo vento num redemoinho. Nada gira em volta de si (lia como caco). Puxadas, elas somem por dentro
  //   das contas DOURADAS que sobem (como antes). Puro em t (regra 198)
  let n = 0;
  for (let i = 0; i < 24; i++) { const { P, kk } = caosPos(i, t, C, kp), ka = sm(clamp(kk * 1.6)), qy = proj(P.x, P.y, P.z)[1], kt = 1 - sm((qy - 0.7) / 0.14);   // [regra 33] some antes da faixa de cima
    for (let j = 0; j < 3; j++) { const tj = t - 0.06 * j, A = j ? caosPos(i, tj, C, kpAt(tj)).P : P, Bq = caosPos(i, tj - 0.03, C, kpAt(tj - 0.03)).P, d = A.clone().sub(Bq), r = CHUVA[n++], op = 0.9 * o * (1 - ka) * [1, 0.55, 0.3][j];
      if (!r || op < 0.02 || d.length() < 1e-4) continue; r.visible = true; r.position.copy(A); r.quaternion.setFromUnitVectors(_Y, d.normalize()); r.scale.set(1.6 * [1, 0.8, 0.6][j], 1.3 * [1, 0.75, 0.55][j], 1.6 * [1, 0.8, 0.6][j]);
      r.material.color.copy(_gAzul); r.material.opacity = op; _caos.push(r); _parts.push(['caos', r]); }
    if (ka * kt > 0.02) { const m = orbe(P, 1.5 * ka * kt); if (m) _caos.push(m); glowT('q', P.x, P.y, P.z, 0.45 * ka * kt, 0.55 * ka * kt); } } }
let _luzAtras = [], _ondas = [], _brilhoPeito = [], _naoSabe = null;   // [098]
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => { m.visible = false; m.userData.ondaDe = null; }); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0;
  ORBES.forEach(m => { m.visible = false; m.material.color.set('#ffc21a'); m.material.emissive.set('#ff9a00'); }); _oi = 0; ORB_LEAD.visible = false;
  GOTAS.forEach(m => { m.visible = false; m.material.opacity = 1; }); _go = 0; _gotasReg = [];
  LUA.visible = false; MOLDURA.visible = false; CANGA.visible = false;
  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA, BACIA, TIGELA]) A.m.visible = false; MIGALHAS.forEach(m => m.visible = false);
  GADO.forEach(g => g.visible = false);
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
  _maoPeito = null; _contaP = null; _levanta = null; _apoiados = []; _verbo = true; _angMin = 0;
  _luzAtras = []; _ondas = []; _brilhoPeito = []; _naoSabe = null;
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); };
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p }, L, y);
  const plano = (a, b, f) => { f(t); _camSpec = { a, b, f }; };   // câmera do plano inteiro (para decidir quem fica no plano: regra 165)
  const fala2 = (a, b, A, B0) => fala(t, a, b, A, B0);
  // o FIEL DE JOELHOS (a pose base de quase todos os planos): o tronco ereto, a túnica até o chão e as SOLAS à vista atrás da barra (o marcador: regra 53)
  const fiel = p => P_('fiel', ...FK, { e: 'serenoN', ajoelhado: 1, solas: true, ...p });
  const lampada = () => glow(LAMPA_Q.x + 0.06, 1.69, LAMPA_Q.z + 0.06, 0.55, 0.55);   // a lamparina (luz prática, pequena e laranja, na prateleira)
  const camAng = (a, b, al, yaw0, yaw1, D0, D1, ang, fov) => plano(a, b, tt => { const k = sm((tt - a) / (b - a)); camAt(cAng(al, lerp(yaw0, yaw1, k), lerp(D0, D1, k), ang), al, fov, false); });
  const AF = (y = 0.66) => [FK[0], y, FK[1]];   // o alvo da câmera no fiel de joelhos
  amb('noite');
  _depois = []; _nivel = null; _caos = []; _chuva = []; _planta = null; _degTopo = null; _luzQuem = [];
  CHUVA.forEach(m => { m.visible = false; m.material.color.set('#a8d4f6'); m.rotation.set(0, 0, 0); m.scale.set(1, 1, 1); });
  PLANTA.visible = false; NUVEM_C.visible = false; degraus([0, 0, 0, 0]);
  const grp = (LL, p = {}, base = {}) => grupo(Object.fromEntries(Object.entries(LL).map(([k, v]) => [k, [v[0], v[1], v[2] || 0]])), { luz: L, base: { e: 'serenoN', look: 0, ...base }, p });
  const quarto = () => { _fora = false; amb('noite'); lampada(); };
  const lpaulo = (o, cv) => depois(() => { if (cards.paulo.m.visible) { contraluz('paulo', o, 'p'); _luzQuem.push('paulo'); } });
  const luzDe = (k, o) => depois(() => { if (cards[k].m.visible && o > 0.01) { contraluz(k, o, 'p'); _luzQuem.push(k); } });
  const colDe = (k, o) => depois(() => { if (cards[k].m.visible && o > 0.01) { colunaDeus(k, o); _luzQuem.push(k); } });
  const AE = q => [q.x + 0.05, q.y + 1.0, q.z];   // o alvo da câmera na escada: o fiel, um pouco à direita (os degraus de cima)
  const escada = (p = {}) => { const q = naEscada(t); P_('fiel', q.x, q.z, { e: 'serenoN', ...(q.k !== null ? { walk: q.k * Math.PI * 2, bob: -0.01 * Math.sin(Math.PI * q.k) } : {}), ...p }, q.y);
    const o = luzEscada(t, q); _nivel = { k: 'fiel', o, de: q.de, para: q.para, salto: q.k !== null }; luzDe('fiel', o); return q; };

  if (t < 2.20) {
    // ——— 01 · "Paulo tá ali escrevendo pros romanos,": o quarto à noite, a lamparina; PAULO de pé com a CARTA aberta (em branco) nas mãos, os olhos nela;
    //      em "romanos" (1,52) ergue o rosto e a carta, decidido ———
    _cena = '01 paulo'; _foco = ['paulo']; _alt = 0.40; quarto();
    camAng(0, 2.20, [PK[0], 1.2, PK[1]], -12, -9, 4.3, 4.1, 6, 34);
    const ke = ease(t, 1.45, 1.9);
    P_('paulo', ...PK, { e: 'calmo', queixo: 0.3 * (1 - ke), ergue: 0.2 * ke, ...cartaPose(1, lerp(486, 474, ke)) });
  } else if (t < 4.66) {
    // ——— 02 · "e a galera vivendo aquela mistura de fé": a RUA de Roma à noite; a GALERA (quatro, cada um diante de uma porta) ora de mãos postas, serena ———
    _cena = '02 galera'; _foco = ['vizinha', 'velho', 'fiel', 'moco']; _alt = 0.25; _ora = true;
    amb('rua');
    camAng(2.20, 4.66, [RX, 0.95, -0.92], 4, 2, 10.2, 10.0, 7, 34);
    grp(RUA4, { vizinha: { ...ORA, e: 'reverente' }, velho: { ...ORA, e: 'sereno' }, fiel: { ...ORA, e: 'sereno' }, moco: { ...ORA, e: 'serenoN' } });
    _grupo = { nome: 'galera', ks: ['vizinha', 'velho', 'fiel', 'moco'], n: 4, cabecas: true };
  } else if (t < 8.14) {
    // ——— 03 · "com dias difíceis, tentando entender o que tá acontecendo.": do outro lado e mais alto; a CHUVA começa ("difíceis", 4,96) atrás deles, os rostos
    //      caem; em "tentando entender" (5,84) as mãos postas se ABREM (palmas para cima) e eles olham para o alto e uns para os outros, sem entender ———
    _cena = '03 chuva'; _foco = ['velho', 'fiel']; _alt = 0.40;
    amb('rua');
    camAng(4.66, 8.14, [RX, 1.2, -0.92], -8, -6, 6.2, 6.0, 9, 34);
    const ko = lin(t, 5.84, 0.3), ka = lin(t, 6.2, 0.45), up = 0.45 * ease(t, 6.3, 6.7) * (1 - ease(t, 7.4, 7.8)), ee = t < 5.0 ? (t < 4.9 ? 'sereno' : 'serenoN') : t < 5.84 ? 'abatido' : 'perplexo';
    const pp = (lk, e0) => ({ e: t < 4.9 ? e0 : ee, ergue: up, look: lk * ease(t, 6.9, 7.2), ...(ka > 0 ? conchaAE(ka) : ko > 0 ? oraSolta(ko) : ORA) });   // [sessão 2] as mãos postas DESCEM (por dentro) e depois sobem abertas para os lados
    grp(RUA4, { vizinha: pp(0.5, 'reverente'), velho: pp(-0.5, 'sereno'), fiel: pp(0.5, 'sereno'), moco: pp(-0.5, 'serenoN') });
    if (t < 5.84) _ora = true;
    const kc = ease(t, 4.9, 5.4); depois(() => chuva(t, [RX - 2.2, RX + 2.2, -1.46, -1.12, 3.6, 0.0], 220, kc));
  } else if (t < 9.62) {
    // ——— 04 · "ele vira e solta:": Paulo, de perto, do outro lado; em "vira" (8,40) ele tira os olhos da carta e VIRA o rosto para nós; em "solta" (8,80) começa a falar ———
    _cena = '04 vira'; _foco = ['paulo']; _alt = 0.40; quarto();
    camAng(8.14, 9.62, [PK[0], 1.25, PK[1]], 14, 12, 3.6, 3.5, 5, 32);
    const kv = ease(t, 8.38, 8.75);
    P_('paulo', ...PK, { e: t < 8.85 ? 'calmo' : fala2(8.85, 9.55, 'falaCalmo', 'calmo'), queixo: 0.3 * (1 - kv), look: -0.45 * (1 - kv), cabeca: -5 * (1 - kv), ...cartaPose(1, 486) });
    if (t > 8.85) _falam.push('paulo');
  } else if (t < 11.50) {
    // ——— 05 · "'a gente sabe que tudo coopera": [moldura dourada: a metáfora] a HORTA; a mudinha no canteiro e a NUVEM escura que CHOVE sobre ela (o ruim);
    //      em "coopera" (10,96) a nuvem sai pela direita, a luz QUENTE chega (o bom) e a muda começa a crescer ———
    _cena = '05 chuva planta'; _foco = []; _alt = 0.25; _verbo = true; MOLDURA.visible = true;
    const ks = ease(t, 10.96, 11.5); amb('chuvaM', 'solM', ks);
    camAng(9.62, 11.50, [PL[0], 1.0, PL[1]], 0, 0, 4.2, 4.0, 10, 36);
    const h = 0.26 + 0.2 * ease(t, 11.05, 11.5); _planta = { h, top: planta(h, 0) };
    NUVEM_C.visible = true; NUVEM_C.scale.setScalar(0.62); NUVEM_C.position.set(PL[0] + 2.6 * ease(t, 10.96, 11.45), 1.95, PL[1] - 0.15); NUVEM_C.updateMatrixWorld(true);
    const kc = 1 - ease(t, 10.96, 11.3); chuva(t, [NUVEM_C.position.x - 0.42, NUVEM_C.position.x + 0.42, PL[1] - 0.3, PL[1] + 0.2, 1.75, 0.07], 90, kc);
    _obj = ['muda', [PLANTA]]; _objMin = 0.08; _inteiros = t < 10.96 ? [['nuvem', [NUVEM_C]], ['muda', [PLANTA]]] : [['muda', [PLANTA]]];   // a nuvem SAI do quadro inteira na palavra (lição 019)
  } else if (t < 13.06) {
    // ——— 06 · "pro bem de quem ama a Deus'": [moldura] a luz quente; a planta CRESCE e em "bem" (11,64) a FLOR se abre; ao lado, o FIEL de mãos postas sorri em "ama a Deus" ———
    _cena = '06 floresce'; _foco = ['fiel']; _alt = 0.30; _ora = true; MOLDURA.visible = true;
    amb('solM');
    camAng(11.50, 13.06, [(HF[0] + PL[0]) / 2 - 0.05, 0.95, 0.12], -2, 0, 5.7, 5.5, 9, 36);
    const h = 0.46 + 0.62 * ease(t, 11.5, 12.6), kf = ease(t, 11.62, 12.1); _planta = { h, top: planta(h, kf) };
    P_('fiel', ...HF, { e: t < 12.2 ? 'serenoN' : 'serenoSorri', look: 0.45 * (1 - ease(t, 12.15, 12.5)), ...ORA });
    _obj = ['planta', [PLANTA]]; _objMin = 0.10; _inteiros = [['planta', [PLANTA]]];
  } else if (t < 16.46) {
    // ——— 07 · "e você fica tipo 'pera… tudo mesmo?'": a rua, ainda chovendo atrás; o FIEL de perto abre os olhos, OLHA para a chuva e, em "tudo mesmo?" (15,08),
    //      abre as mãos (palmas para cima) e balança a cabeça, perplexo ———
    _cena = '07 tudo mesmo'; _foco = ['fiel']; _alt = 0.40;
    amb('rua');
    camAng(13.06, 16.46, [RUA4.fiel[0], 1.25, RUA4.fiel[1]], 8, 6, 3.9, 3.75, 6, 34);
    const ko = lin(t, 14.3, 0.3), ka = lin(t, 14.7, 0.45), ng = t > 15.55 && t < 16.3 ? 8 * Math.sin((t - 15.55) * 12.6) : 0;
    grp(RUA4, { fiel: { e: t < 13.25 ? 'serenoSorri' : 'perplexo', ergue: 0.4 * ease(t, 13.5, 13.9) * (1 - ease(t, 14.9, 15.3)), nega: ng, ...(ka > 0 ? conchaA(ka) : ko > 0 ? oraSolta(ko) : ORA) } });
    if (t < 14.3) _ora = true;
    depois(() => chuva(t, [RX - 2.5, RX + 3.0, -1.46, -1.12, 3.6, 0.0], 220, 1));
  } else if (t < 18.34) {
    // ——— 08 · "aí ele manda a revelação:": Paulo, plano médio; em "revelação" (17,24) ERGUE a carta aberta e a luz dourada cresce ATRÁS dele (sem tingir o cartão) ———
    _cena = '08 revelacao'; _foco = ['paulo']; _alt = 0.30; quarto();
    camAng(16.46, 18.34, [PK[0], 1.0, PK[1]], -4, -2, 5.6, 5.4, 8, 36);
    const ke = ease(t, 17.2, 17.65);
    P_('paulo', ...PK, { e: t < 17.0 ? 'calmo' : fala2(17.0, 18.25, 'falaAlegre', 'alegre'), ergue: 0.25 * ke, ...cartaPose(1, lerp(486, 468, ke)) }); if (t > 17.0) _falam.push('paulo');
    lpaulo(0.9 * ease(t, 17.2, 17.9));
  } else if (t < 20.24) {
    // ——— 09 · "Deus já conhecia antes,": [moldura] o ALTO à noite; o FIEL sozinho no escuro; em "conhecia" (18,80) a COLUNA de luz desce de fora do quadro ATRÁS dele
    //      até a poça nos pés: ele ergue o rosto para ela ———
    _cena = '09 conhecia'; _foco = ['fiel']; _alt = 0.40; MOLDURA.visible = true;
    amb('alto');
    camAng(18.34, 20.24, [JF[0] - 0.12, 1.15, JF[1]], -6, -4, 4.6, 4.4, 9, 34);
    P_('fiel', ...JF, { e: t < 18.95 || t > 19.9 ? 'serenoN' : 'perplexo', ergue: 0.5 * ease(t, 19.0, 19.45) * (1 - ease(t, 19.8, 20.2)) });
    luzDe('fiel', ease(t, 18.75, 19.5) * (1 - 0.4 * ease(t, 19.8, 20.2)));   // close: o CONTRALUZ atrás dos ombros (regra 128), nunca a coluna
  } else if (t < 23.00) {
    // ——— 10 · "já destinou pra virar parecido com o filho dele",": [moldura] JESUS ao lado dele; em "destinou" (20,44) Jesus abre as mãos (palmas para cima) e,
    //      em "parecido" (21,28), o fiel COPIA o gesto; a mesma luz dourada atrás dos dois ———
    _cena = '10 parecido'; _foco = ['fiel', 'jesus']; _alt = 0.30; MOLDURA.visible = true;
    amb('alto');
    camAng(20.24, 23.00, [JX, 1.0, 0], 4, 2, 6.0, 5.8, 8, 34);
    const kj = ease(t, 20.45, 20.95), kf = ease(t, 21.28, 21.78);
    P_('jesus', ...JJ, { e: 'alegre', look: -0.4, ...conchaJ(kj) });
    const kl = ease(t, 20.4, 20.85); P_('fiel', ...JF, { e: t < 21.3 ? 'serenoN' : 'alegre', look: 0.55 * kl, cabeca: 5 * kl, ...conchaA(kf) });
    luzDe('jesus', 0.85); luzDe('fiel', 0.45 + 0.4 * kf);
    _olhar = { k: 'fiel', lado: 1, a: 20.4, b: 20.9 };
  } else if (t < 26.44) {
    // ——— 11 · "tipo, Jesus como o primeiro de muitos irmãos.": [moldura] JESUS na frente e, atrás dele em V, os IRMÃOS (o fiel entre eles), todos de mãos abertas
    //      como ele; em "irmãos" (25,44) eles sorriem e ERGUEM o rosto ———
    _cena = '11 irmaos'; _foco = ['jesus']; _alt = 0.25; MOLDURA.visible = true;
    amb('alto');
    camAng(23.00, 26.44, [J2X, 0.15, -0.6], 0, 0, 11.4, 11.1, 32, 34);
    const ke = ease(t, 25.4, 25.8);
    const base = { e: 'alegre', ...ORA_B, ergue: 0.3 * ke };   // [sessão 2 · regras 199/185] os irmãos de trás de mãos soltas (as mãos abertas deles caíam na cabeça do vizinho e no véu); só Jesus e o fiel abrem as mãos
    grp(IRM, { jesus: { e: 'alegre', ...CONCHA_J }, fiel: { ...base, ...CONCHA_A, look: 0.55, cabeca: 5 }, moco: base, vizinha: base, velho: base, irma1: base, irma2: base });
    luzDe('jesus', 0.9);
    _grupo = { nome: 'irmãos', ks: ['fiel', 'moco', 'vizinha', 'velho', 'irma1', 'irma2'], n: 6, cabecas: true };
  } else if (t < 27.56) {
    // ——— 12 · "e Paulo vai encaixando as peças": Paulo, de perto, fala depressa e ASSENTE, a carta nas mãos ———
    _cena = '12 encaixa'; _foco = ['paulo']; _alt = 0.40; quarto();
    camAng(26.44, 27.56, [PK[0], 1.25, PK[1]], -16, -15, 3.7, 3.6, 5, 32);
    const ac = 6 * Math.sin((t - 26.6) * 11) * pulso(t, 26.6, 0.9);
    P_('paulo', ...PK, { e: fala2(26.5, 27.5, 'falaAlegre', 'alegre'), aceno: ac, ...cartaPose(1, 486) }); _falam.push('paulo');
  } else if (t < 29.14) {
    // ——— 13 · "as peças sem respirar:": [moldura] a ESCADA nasce: os quatro BLOCOS de pedra SOBEM do chão um depois do outro (27,6 · 27,9 · 28,2 · 28,5) e se encaixam;
    //      o fiel, ao pé, OLHA para eles ———
    _cena = '13 pecas'; _foco = ['fiel']; _alt = 0.25; MOLDURA.visible = true;
    amb('alto');
    camAng(27.56, 29.14, [EX + 0.5, 1.15, -0.6], -24, -22, 10.2, 10.0, 12, 36);
    const kb = [27.62, 27.92, 28.22, 28.52].map(a => ease(t, a, a + 0.32)); degraus(kb);
    const kl = ease(t, 27.6, 27.95); escada({ look: 0.55 * kl, cabeca: 5 * kl, ergue: 0.25 * ease(t, 28.2, 28.6) }); _depois.pop();
    _inteiros = [['escada', DEGRAUS.map(D => D.m)]];
    _olhar = { k: 'fiel', lado: 1, a: 27.6, b: 28.0 }; _nivel = null;
  } else if (t < 30.56) {
    // ——— 14 · "quem ele predestinou,": [moldura] ao pé da escada, de perto; em "predestinou" (29,60) o BRILHO dourado nasce ATRÁS dele e ele olha para o alto da escada ———
    _cena = '14 predestinou'; _foco = ['fiel']; _alt = 0.40; MOLDURA.visible = true;
    amb('alto'); degraus();
    const q0 = emPe(-1); camAng(29.14, 30.56, [q0[0] + 0.15, 1.25, q0[1]], -8, -6, 3.9, 3.75, 7, 34);
    escada({ look: lerp(0.55, 0.45, ease(t, 29.7, 30.1)), cabeca: 5, ergue: lerp(0.25, 0.35, ease(t, 29.7, 30.1)) });   // [revisão v104 · regra 81] começa com o olhar do fim do 13
  } else if (t < 32.16) {
    // ——— 15 · "ele chamou; quem chamou,": [moldura] aberto; em "chamou" (30,60) o brilho pulsa e ele SOBE para o 1º degrau (30,95–31,40) ———
    _cena = '15 chamou'; _foco = ['fiel']; _alt = 0.25; MOLDURA.visible = true;
    amb('alto'); degraus();
    camAng(30.56, 32.16, [EX + 0.2, 1.15, -0.4], -26, -24, 7.6, 7.4, 12, 36);
    escada({ e: 'calmo', look: 0.35, ergue: 0.25 });
  } else if (t < 34.60) {
    // ——— 16 · "justificou', e a ideia é bem essa,": [moldura] mais perto, do outro lado; em "justificou" (32,20) ele SOBE para o 2º degrau; o brilho atrás cresce ———
    _cena = '16 justificou'; _foco = ['fiel']; _alt = 0.30; MOLDURA.visible = true;
    amb('alto'); degraus();
    camAng(32.16, 34.60, [EX + 0.12, 1.25, -0.3], 18, 16, 6.2, 6.0, 10, 34);
    escada({ e: 'calmo', look: 0.3 * (1 - ease(t, 33.0, 33.4)) });
  } else if (t < 36.20) {
    // ——— 17 · "ser declarado justo,": [moldura] de perto, no 2º degrau; em "declarado" (34,80) o brilho atrás dele CRESCE e ele fecha os olhos, em paz ———
    _cena = '17 declarado'; _foco = ['fiel']; _alt = 0.40; MOLDURA.visible = true;
    amb('alto'); degraus();
    const q = naEscada(t); camAng(34.60, 36.20, AE(q), -10, -8, 3.9, 3.75, 8, 34);
    escada({ e: t < 34.95 ? 'calmo' : 'sereno' });
  } else if (t < 37.80) {
    // ——— 18 · "não no esforço,": [moldura] de perto, do outro lado; ele abre os olhos, cansado, BALANÇA a cabeça e mostra a palma do 'não' à frente do peito ———
    _cena = '18 esforco'; _foco = ['fiel']; _alt = 0.40; MOLDURA.visible = true;
    amb('alto'); degraus();
    const q = naEscada(t); camAng(36.20, 37.80, AE(q), 14, 12, 3.1, 3.0, 8, 34);
    const kn = ease(t, 36.35, 36.62) * (1 - ease(t, 37.35, 37.6)), ng = t > 36.55 && t < 37.3 ? 8 * Math.sin((t - 36.55) * 12.6) : 0;
    escada({ e: t < 36.3 ? 'sereno' : 'abatido', nega: ng * (kn > 0 ? 1 : 1) });   // [sessão 2 · regra 199] o 'não' é a CABEÇA que balança (a palma à frente do peito ficava na barba)
  } else if (t < 39.00) {
    // ——— 19 · "mas pela fé.": [moldura] de perto; ele junta as MÃOS (oração), sorri de olhos fechados, e o brilho atrás dele cresce mais ———
    _cena = '19 fe'; _foco = ['fiel']; _alt = 0.40; _ora = true; MOLDURA.visible = true;
    amb('alto'); degraus();
    const q = naEscada(t); camAng(37.80, 39.00, AE(q), -2, 0, 4.4, 4.25, 8, 34);
    escada({ e: t < 38.0 ? 'abatido' : 'serenoSorri', ...conchaDe(SOLTO_O, lin(t, 37.85, 0.3), ORA) });
  } else if (t < 40.04) {
    // ——— 20 · "e ele fecha o ciclo:": [moldura] aberto; as mãos descem e ele SOBE para o 3º degrau (39,40–39,85) ———
    _cena = '20 ciclo'; _foco = ['fiel']; _alt = 0.25; MOLDURA.visible = true;
    amb('alto'); degraus();
    camAng(39.00, 40.04, [EX + 0.55, 1.4, -0.75], -22, -21, 7.4, 7.3, 13, 36);
    escada({ e: t < 39.7 ? 'serenoSorri' : 'alegre', ...conchaDe(SOLTO_O, 1 - lin(t, 39.0, 0.3), ORA) });   // [revisão v104 · regra 81] os olhos abrem DENTRO do plano (0,34 s antes do corte)
    if (t < 39.15) _ora = true;
  } else if (t < 41.50) {
    // ——— 21 · "e quem justificou,": [moldura] do outro lado; em "justificou" (40,40) ele SOBE para o ALTO (4º degrau); o brilho atrás está cheio ———
    _cena = '21 alto'; _foco = ['fiel']; _alt = 0.25; MOLDURA.visible = true;
    amb('alto'); degraus();
    camAng(40.04, 41.50, [EX + 1.15, 1.7, -1.2], 16, 15, 5.6, 5.5, 12, 36);
    escada({ e: 'alegre', ergue: 0.3 * ease(t, 40.9, 41.3) });
  } else if (t < 42.76) {
    // ——— 22 · "ele glorificou'": [moldura] o MOMENTO-TÍTULO, de perto, no alto da escada; em "glorificou" (41,60) a COLUNA de luz desce de fora do quadro até a poça
    //      no degrau, o brilho atrás dele fica pleno e ele ABRE os braços, o rosto erguido ———
    _cena = '22 glorificou'; _foco = ['fiel']; _alt = 0.40; MOLDURA.visible = true;
    amb('alto'); degraus();
    const q = naEscada(t); camAng(41.50, 42.76, AE(q), -6, -5, 4.0, 3.9, 6, 34);
    escada({ e: 'alegre', ergue: 0.3 + 0.2 * ease(t, 41.6, 42.0), ...abreS(ease(t, 41.6, 42.05)) });

  } else if (t < 45.72) {
    // ——— 23 · "como se o final já tivesse garantido no plano.": [moldura] aberto; a escada inteira e ele no alto, na coluna, de braços abertos; a câmera recua;
    //      no fim os braços descem devagar ———
    _cena = '23 garantido'; _foco = ['fiel']; _alt = 0.25; MOLDURA.visible = true;
    amb('alto'); degraus();
    camAng(42.76, 45.72, [EX + 0.4, 1.35, -0.6], -20, -24, 7.6, 8.3, 22, 36);   // [revisão v104] 22° de cima: o alto do quadro é capim, a coluna nunca passa sobre o céu escuro (ficava malva/cinza)
    const kd = ease(t, 44.85, 45.45);
    escada({ e: 'alegre', ergue: 0.5 * (1 - kd), ...abreS(1 - kd) });
    colDe('fiel', 1);
  } else if (t < 48.12) {
    // ——— 24 · "no fim, fica aquela sensação calma": a rua, a chuva parou; o fiel de perto, a mão esquerda DEITADA no peito (a PEITO_C aprovada), sorriso calmo ———
    _cena = '24 calma'; _foco = ['fiel']; _alt = 0.40;
    amb('rua');
    camAng(45.72, 48.12, [RUA4.fiel[0] - 0.05, 1.25, RUA4.fiel[1]], -10, -8, 4.2, 4.05, 6, 34);
    const kp = lin(t, 46.55, 0.3);
    grp(RUA4, { fiel: { e: 'alegre', ...conchaDe(SOLTO_O, kp, ORA) } }, { e: 'serenoN' });   // [sessão 2 · regra 199] a mão no peito (v 484) ficava a 2,3% da barba: as mãos se juntam em paz (v 548)
  } else if (t < 51.56) {
    // ——— 25 · "e estranha de que até o caos não tá solto,": a rua inteira; o vento solta as gotas da chuva num REDEMOINHO acima de todos (o caos); a mão desce do peito
    //      e eles olham para cima, intrigados ———
    _cena = '25 caos'; _foco = ['vizinha', 'velho', 'fiel', 'moco']; _alt = 0.25;
    amb('rua');
    camAng(48.12, 51.56, [RX, 1.2, -0.92], 6, 4, 10.2, 10.0, 10, 34);
    const up = 0.45 * ease(t, 49.3, 49.8), ee = t < 48.9 ? 'serenoN' : 'perplexo';
    grp(RUA4, { fiel: { e: t < 48.9 ? 'alegre' : 'perplexo', ergue: Math.min(up, 0.25), ...ORA }, vizinha: { e: ee, ergue: up }, velho: { e: ee, ergue: up }, moco: { e: ee, ergue: up } });
    depois(() => caos(t, V3(RX, 2.45, -1.1), ease(t, 48.3, 49.0), 0));
    _grupo = { nome: 'galera', ks: ['vizinha', 'velho', 'fiel', 'moco'], n: 4, cabecas: true };
  } else {
    // ——— 26 · "tá sendo puxado pra um bem maior.": mais perto, de baixo, o fiel e o velho no meio; em "puxado" (51,96) as gotas apertam a espiral, SOBEM e viram
    //      contas DOURADAS, saindo pelo alto; eles sorriem olhando para cima ———
    _cena = '26 puxado'; _foco = ['fiel', 'velho']; _alt = 0.30;
    amb('rua');
    camAng(51.56, DUR, [RX, 2.1, -0.92], 3, 2, 6.3, 6.1, -6, 40);
    const ee = t < 52.3 ? 'perplexo' : 'alegre';
    grp(RUA4, { fiel: { e: ee, ergue: 0.25, ...ORA }, vizinha: { e: ee, ergue: 0.45 }, velho: { e: ee, ergue: 0.45 }, moco: { e: ee, ergue: 0.45 } });
    depois(() => caos(t, V3(RX, 2.45, -1.1), 1, ease(t, 51.96, 54.3), tt => ease(tt, 51.96, 54.3)));
  }
  // [regra 198] os efeitos presos aos cartões, DEPOIS de todos os pessoa() do quadro
  for (const f of _depois) f();

  if (MOLDURA.visible) moldura(true);
  if (TESTE) testeQuebra(TESTE, t);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  if (_semBrilho) CILS.forEach(C => { C.G.visible = false; if (C.poca) C.poca.visible = false; });
  R.render(scene, cam);
}

// o gesto de levar o pão à boca a partir de outra pose (o pão na mão à altura do peito): a mão anda em linha reta com o ramo do cotovelo fixo (regras 5/48)
function gestoDe(A, Bp, k) { const o = reta(A, Bp, k); if (k > 0.05) o.bracoFrente = 'd'; return o; }

// casos que PRECISAM falhar, um por regra da AUDIT (sh scratchpad/098/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n), mv = (k, x, z, y) => { cards[k].m.position.set(x, y ?? cards[k].m.position.y, z); cards[k].m.rotation.set(0, yawDe(cards[k].m), 0); cards[k].m.updateMatrixWorld(); };
  const F = _pose.fiel, P0 = cards.fiel.m.position;
  // ——— herdados (098/094/090/088…) ———
  if (T === 'cortado' && em('07')) mv('fiel', P0.x - 0.9, P0.z);
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('17') && F) Object.assign(F.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('16') && F) Object.assign(F.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('16') && F && t > 33.0) Object.assign(F.arms, ikRamo(1, 330, 540, Math.round(t * 30) % 2 ? 1 : -1));
  if (T === 'piscaChave' && em('14') && F && Math.abs(t - 29.7) < 0.05) F.blink = true;
  if (T === 'fala' && em('04')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('16')) { hemi.intensity *= 1 + 4 * ease(t, 33.0, 33.3); key.intensity *= 1 + 4 * ease(t, 33.0, 33.3); }
  if (T === 'brilhoCorte' && em('12')) { hemi.intensity *= 8.0; key.intensity *= 8.0; }   // [sessão 2] ×3 no quarto à noite não passava de +30
  if (T === 'cabecaFora' && em('17')) { const P = cards.fiel.m.position; camAt([P.x, P.y + 0.4, P.z + 1.6], [P.x, P.y + 0.3, P.z - 1], 40, false); }
  if (T === 'palmaVertical' && em('04') && _pose.paulo) _pose.paulo.palmas = 'd';
  if (T === 'fatia' && em('02') && cards.moco.m.visible) mv('moco', RUA4.moco[0] + 0.62, RUA4.moco[1]);
  if (T === 'maosDadas' && em('11')) { const a = _maos.fiel, b = _maos.jesus; if (a && b) { b[0] = a[1].clone().add(V3(0.03, 0, 0)); } }
  if (T === 'maoCabeca' && em('10') && F) { mv('jesus', P0.x + 0.55, P0.z); const Fj = rostoCartao('jesus'), [u, v] = noDesenho('fiel', Fj, 0, 0); Object.assign(F.arms, ikFora(1, u, v)); }   // [sessão 2] Jesus a 0,55 m: a mão alcança a cabeça dele
  if (T === 'bracoT' && em('15') && F) Object.assign(F.arms, ikFora(1, 500, 575));
  if (T === 'ceuFaixa' && em('02')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'jumpCut' && em('17')) { const al = [EX + 0.3, 1.25, -0.35], f = () => camAt(cAng(al, 16, 5.8, 10), al, 34, false); f(); _camSpec = { a: 34.60, b: 36.20, f }; }
  if (T === 'posePula' && em('17') && F && t < 35.0) Object.assign(F.arms, _angPad(CONCHA_A));
  if (T === 'surge' && em('02') && t < 3.5 && cards.velho.m.visible) cards.velho.m.visible = false;
  if (T === 'rostoCapuz' && em('02') && cards.velho.m.visible) mv('velho', RUA4.vizinha[0] + 0.15, RUA4.vizinha[1] + 0.8);
  if (T === 'peitoBaixo' && em('24') && F && t > 47.1) _maoPeito = { k: 'fiel', desde: 47.05 }; if (T === 'peitoBaixo' && em('24') && F && t > 47.1) Object.assign(F.arms, ikRamo(-1, 262, 545, -1));
  if (T === 'peitoVertical' && em('24') && F && t > 47.1) _maoPeito = { k: 'fiel', desde: 47.05 }; if (T === 'peitoVertical' && em('24') && F && t > 47.1) F.palmas = 'e';
  if (T === 'peitoConcha' && em('24') && F && t > 47.1) _maoPeito = { k: 'fiel', desde: 47.05 }; if (T === 'peitoConcha' && em('24') && F && t > 47.1) F.concha = 'e';
  if (T === 'figClareado' && em('11') && cards.irma1.m.visible && !_semBrilho) { const Fw = aCam(rostoCartao('irma1'), 0.3); glowT('q', Fw.x, Fw.y, Fw.z, 0.7, 1.0); }
  if (T === 'altZero' && em('07')) _alt = 0;
  if (T === 'altZeroVerbo' && em('05')) _alt = 0;
  if (T === 'pequeno' && em('02')) _alt = 0.45;
  if (T === 'semGrupo' && em('02')) cards.moco.m.visible = false;
  if (T === 'cabecaVeu' && em('02')) mv('velho', RUA4.vizinha[0] + 0.62, RUA4.vizinha[1]);
  if (T === 'tinge' && em('17') && t > 35.0) cards.fiel.m.material.color.set('#c8b090');   // "a luz deixa a pessoa mais clara/escura": a cor do cartão muda (regra 194)
  if (T === 'tingeCorte' && em('18')) cards.fiel.m.material.color.set('#d0c0a0');
  if (T === 'luzFrente' && em('22') && !_semBrilho) { const Fw = aCam(rostoCartao('fiel'), 0.4); glowT('p', Fw.x, Fw.y, Fw.z, 0.5, 0.6, 1.6); }
  // ——— [103] ———
  if (T === 'luzLonge' && em('15')) POOLS.p.forEach(m => { if (m.visible) m.position.x += 1.5; });   // W11: a luz posta com a posição de outro quadro
  if (T === 'colunaLonge' && em('23')) CIL_D.G.position.x += 1.5;
  if (T === 'meio' && em('24') && F && t > 46.0) Object.assign(F.arms, ikFora(-1, 238, 560));   // W12: a mão na barriga com o cotovelo para fora
  if (T === 'familia' && em('17') && F && t < 34.75) F.e = 'abatido';
  if (T === 'degrauDentro' && em('16') && t > 33.0) mv('fiel', P0.x, P0.z, P0.y - 0.12);
  if (T === 'degrauNoAr' && em('16') && t > 33.0) mv('fiel', P0.x, P0.z, P0.y + 0.12);
  if (T === 'brilhoCai' && em('20') && _nivel) _nivel.o *= 0.6;
  if (T === 'brilhoSome' && em('16')) POOLS.p.forEach(m => m.visible = false);
  if (T === 'brilhoFrente' && em('16')) POOLS.p.forEach(m => { if (m.visible) m.position.copy(aCam(poseCartao('fiel', 300, 600), 0.3)); });
  if (T === 'plantaParada' && em('06')) _planta = { h: 0.46, top: planta(0.46, 1) };
  if (T === 'plantaEncolhe' && em('06') && t > 12.5) _planta = { h: 0.5, top: planta(0.5, 1) };
  if (T === 'chuvaRosto' && em('07') && _chuva.length) { _chuva[0].position.copy(aCam(rostoCartao('fiel'), 0.3)); _chuva[0].visible = true; }
  if (T === 'caosCoroa' && em('25') && _caos.length) { const Tt = topoCartao('fiel'); _caos[0].position.set(Tt.x, Tt.y + 0.2, Tt.z); }
  if (T === 'semMoldura' && em('09')) MOLDURA.visible = false;
  if (T === 'molduraRua' && em('07')) MOLDURA.visible = true;
  if (T === 'letra' && em('01') && _pose.paulo) _pose.paulo.decreto = true;
  if (T === 'objPlanta' && em('05')) _objMin = 0.5;
  // ——— [103 · sessão 2] ———
  if (T === 'cabeloJesus' && em('10') && _pose.jesus && t > 22.5) Object.assign(_pose.jesus.arms, ikRamo(-1, 140, 505, 1), ikRamo(1, 460, 505, -1));   // [revisão v104] a CONCHA_A reprovada (quadro 680)
  if (T === 'sentado' && em('24') && F) F.sd = 1;                                                       // regra 196
  if (T === 'glowLonge' && em('24') && !_semBrilho) { const g = glowPeito('fiel', 0.5); if (g) g.position.x += 1.5; }   // W11g
  if (T === 'maoBarba' && em('12') && _pose.paulo) Object.assign(_pose.paulo.arms, ikRamo(-1, 262, 455, -1));   // regra 199 (v105/v106: a mão logo abaixo da barba)
  if (T === 'conchaBarba' && em('10') && _pose.jesus) Object.assign(_pose.jesus.arms, ikRamo(-1, 228, 474, -1), ikRamo(1, 372, 474, 1));   // regra 199: a CONCHA_A antiga
  if (T === 'bracosX' && em('24') && F) Object.assign(F.arms, ikRamo(-1, 165, 500, 1), ikRamo(1, 435, 500, -1));   // regra 77 (a 'ESP' do v107: cotovelos no meio do peito)
}
const AF0 = (y = 0.66) => [FK[0], y, FK[1]];

ACOES.push(1.45, 4.9, 5.84, 6.2, 6.3, 14.3, 14.7, 14.75, 8.38, 10.96, 11.62, 12.15, 13.4, 14.35, 15.55, 17.2, 18.75, 19.0, 20.45, 21.28, 25.4, 27.62, 27.92, 28.22, 28.52, 29.55, 29.7, 30.95, 32.25, 34.8, 36.35, 36.55, 37.85, 38.0, 39.4, 40.45, 41.55, 41.6, 44.85, 46.55, 48.2, 49.3, 51.96, 52.3);
CORTES.push(0, 2.20, 4.66, 8.14, 9.62, 11.50, 13.06, 16.46, 18.34, 20.24, 23.00, 26.44, 27.56, 29.14, 30.56, 32.16, 34.60, 36.20, 37.80, 39.00, 40.04, 41.50, 42.76, 45.72, 48.12, 51.56);
window.DUR = DUR;
window.render = render;
// [098 · regra 194, de 095] COR DO ROSTO constante: a média RGB das duas BOCHECHAS de cada cartão (u 300 ± 105, v 300 do desenho, pele, sem olhos nem boca), lida no quadro
//   SEM os brilhos; variando mais de 15% dentro do plano (contra o 1º quadro em que a pessoa aparece) ou no CORTE (contra o último quadro do plano anterior, mesma pessoa) = ERRO.
//   (pele, cabelo e roupa nunca mudam de cor; "a luz chega" é brilho ATRÁS do cartão e troca de expressão)
const _cor = {};
function corRostos() { const gl = R.getContext(), out = {}, vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  for (const [k] of vis) { const po = _pose[k] || {}, dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0); let s = [0, 0, 0], n = 0, ok = true;
    for (const sd of [-1, 1]) { const P = poseCartao(k, 300 + sd * 105 + (po.nega || 0), 300 + dv), q = proj(P.x, P.y, P.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.98 || Math.abs(q[1]) > 0.98) { ok = false; break; }
      if (atrasDeCartao(P, vis.filter(([o]) => o !== k))) { ok = false; break; }
      const px = Math.round((q[0] + 1) / 2 * W), py = Math.round((q[1] + 1) / 2 * H), b = new Uint8Array(4 * 9); gl.readPixels(px - 1, py - 1, 3, 3, gl.RGBA, gl.UNSIGNED_BYTE, b);
      for (let i = 0; i < b.length; i += 4) { s[0] += b[i]; s[1] += b[i + 1]; s[2] += b[i + 2]; n++; } }
    if (ok && n) out[k] = s.map(v => v / n); }
  return out; }
function checaCor(cores, r, t) { const dif = (a, b) => Math.max(...[0, 1, 2].map(i => Math.abs(a[i] - b[i]) / Math.max(b[i], 40)));
  for (const [k, c] of Object.entries(cores)) { const A = _cor[k];
    if (A && t - A.t > 0.001 && t - A.t < 0.05) {
      if (A.cena === r.cena) { const d = dif(c, A.c0); _corMax = Math.max(_corMax, d); if (d > 0.15) r.caixas.push(`COR DO ROSTO de ${k} muda ${(d * 100).toFixed(0)}% dentro do plano (> 15%: pele/roupa nunca mudam de cor)`); _cor[k] = { ...A, t, c }; continue; }
      const d = dif(c, A.c); _corMax = Math.max(_corMax, d); if (d > 0.15) r.caixas.push(`COR DO ROSTO de ${k} muda ${(d * 100).toFixed(0)}% no corte ${A.cena} → ${r.cena} (> 15%)`); }
    else if (A && Math.abs(t - A.t) <= 0.001) continue;
    _cor[k] = { cena: r.cena, t, c, c0: c }; } }
let _corMax = 0;
const rostosTodos = () => Object.keys(cards).filter(k => cards[k].m.visible).map(k => { const F = rostoCartao(k), q = proj(F.x, F.y, F.z), d = cam.position.distanceTo(cards[k].m.position); return { k, F: [q[0], q[1]], rr: 0.25 * cards[k].m.scale.x / Math.max(0.3, d) / Math.tan(cam.fov * Math.PI / 360) }; });
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco), baseT = lumRosto(rostosTodos()), cores = corRostos(); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco), comT = lumRosto(rostosTodos());
  checaCor(cores, r, t);
  for (const k of Object.keys(comT)) if (baseT[k] > 0 && comT[k] / baseT[k] - 1 > 0.25) r.caixas.push(`ROSTO de ${k} clareado por efeito +${((comT[k] / baseT[k] - 1) * 100).toFixed(0)}% (vale para figurantes: regra 193)`);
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
window._cards = cards; window._ev = s => eval(s); window.MEDIDAS = () => ({ vaoMin: _vaoMin, corMax: _corMax });   // (depuração)
render(0);
window.READY = true;
