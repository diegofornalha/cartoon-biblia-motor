// 077 · Lucas 9:18–27 — "Confessar Jesus e tomar a cruz" (narração 074_lucas-9-confissao-e-cruz.mp3, 71,12 s; a última palavra termina em 71,12) — estilo Cartoon 3D.
// Sem texto, letras ou números (as moedas são LISAS). Sem violência: o anúncio do sofrimento é só rosto sério e céu que escurece (regra 23: rampa azul → azul-lilás,
// nunca cinza) e, LONGE, a cruz VAZIA em silhueta num morro (de 071/075). "Voltar" = uma luz quente que sobe atrás do morro (nunca disco: regra 28).
// Jesus ORA à parte, em pé, de mãos postas, com a coluna de luz ATRÁS dele (regras 28/98/103: contínua, de fora do quadro até a poça nos pés).
// Os discípulos respondem com a palma PARA CIMA (regras 58/75). Pedro diz "o Cristo de Deus" firme mas SEM cara de raiva (regra 39: olhos 'alegre', nunca 'firme').
// "Tomar a cruz" = um homem PEGA uma cruzinha de madeira de cima de uma pedra (a mão encosta e o objeto sobe NO MESMO PLANO: regra 102; a cruz vista pela FACE: 101),
// sem dor, e segue Jesus andando de lado, sempre da esquerda para a direita da tela (regras 38/104).
// "Salvar a vida a qualquer custo / ganhar o mundo e perder-se": METÁFORA com moldura dourada (regra 59): o homem rico abraça o saco de moedas lisas, depois junta
// moedas de um monte para o saco, que no fim fica VAZIO e murcho na mão dele (os dois lados — o monte e o saco — no quadro: regra 65).
// Lugares: a encosta (x = 0) onde Jesus ora e conversa; o caminho com a pedra da cruzinha (x = 30); a planície dourada da metáfora (x = −200); o morro da cruz vazia (x = 200).
// AUDIT = a auditoria() da 075 (completa) + o bloco [077] (regras 100–106 que se aplicam: pegar no mesmo plano, face do objeto, coluna contínua, direção de tela,
// objeto que esconde o braço, figurante meio escondido no close, brilho em janela deslizante de 0,5 s atravessando o corte) + Pedro sem raiva, cruz sem dor e pequena,
// palma vertical na fala, moldura da metáfora, sorriso no anúncio do sofrimento. Casos que PRECISAM falhar: testeQuebra() (?teste=…).

import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, desenhaSaco } from './toon2.js';

const W = 1080, H = 1920, DUR = 71.92;   // áudio (71,12) + respiro de 0,8 s do render.sh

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

// ═════════ A ENCOSTA (x = 0): capim, oliveiras e pedras; os morros ao fundo. Jesus ora em JP; os discípulos numa fila solta à direita dele (lugares fixos LA) ═════════
const JP = [-1.2, 0.3];
{
  add(scene, new THREE.Mesh(box(120, 0.06, 90), toon('#ffffff', { map: capim('#a8b062', 18) })), 0, 0, -10, 0);
  for (const [dx, r, sy, cor] of [[-34, 26, 0.2, '#93a466'], [26, 30, 0.18, '#8a985c'], [0, 34, 0.12, '#a2ac6c'], [-8, 40, 0.24, '#b4a482']]) { const m = add(scene, new THREE.Mesh(esfera(r, 24, 12), toon(cor)), dx, -2, -72, 0); m.scale.set(1.5, sy, 0.5); }
  oliveira(-6.5, -4.8, 1.25); oliveira(6.2, -5.6, 1.3); oliveira(-11, -9.5, 1.2); oliveira(10.5, -10, 1.1); palmeira(-9.8, -7.2, 5.2); palmeira(12.5, -8, 5.6);
  for (const [dx, dz, r, i] of [[-3.9, -2.8, 0.55, 1], [4.2, -3.0, 0.6, 2], [-5.6, -1.2, 0.45, 3], [5.6, -0.6, 0.4, 0], [1.2, -4.6, 0.7, 2], [-2.2, -5.2, 0.5, 1]]) rocha(dx, dz, r, i);
  for (const dx of [-2.8, 3.0, -4.6, 6.6]) arbusto(dx, -3.4 - Math.abs(dx) * 0.2, 1.0);
}

// ═════════ O CAMINHO (x = 30): a pedra baixa com a CRUZINHA de madeira em pé em cima (a face para a câmera); por aqui o homem segue Jesus ═════════
const PX = 30, PED = [PX - 0.5, -0.32], PED_H = 0.55;
{
  const ped = add(scene, new THREE.Mesh(box(0.46, PED_H, 0.4), toon('#ffffff', { map: pedraTx })), PED[0], PED_H / 2, PED[1], 0.03); OBST.push({ m: ped, o: 'pedra da cruz' });
  for (const [dx, dz, r, i] of [[-3.4, -2.4, 0.5, 1], [5.6, -2.9, 0.6, 2], [-5.4, -0.9, 0.45, 3], [6.9, -1.6, 0.5, 0]]) rocha(PX + dx, dz, r, i);
  oliveira(PX - 6.8, -5.2, 1.3); oliveira(PX + 7.4, -6.2, 1.2); oliveira(PX + 9.5, -13, 1.15);   // [077 revisão · regra 109] longe da faixa das cabeças nos planos 17 e 24 palmeira(PX - 10, -8, 5.0);
  for (const dx of [-2.6, 2.4, -4.8, 4.8]) arbusto(PX + dx, -2.2 - Math.abs(dx) * 0.25, 1.0);
}
// a cruzinha: poste e travessa de madeira (0,46 m × 0,28 m), com contorno; a origem do grupo é o PUNHO (onde a mão segura, abaixo da travessa)
const madeira = toon('#8a5a2e');
const CRUZP = new THREE.Group(); scene.add(CRUZP);
add(CRUZP, new THREE.Mesh(box(0.05, 0.46, 0.045), madeira), 0, 0.08, 0, 0.012);
add(CRUZP, new THREE.Mesh(box(0.28, 0.05, 0.045), madeira), 0, 0.18, 0, 0.012);
const CRUZP_BARRA = [V3(-0.14, 0.18, 0), V3(0.14, 0.18, 0)];
const GRIP_PED = V3(PED[0], PED_H + 0.23 - 0.08, PED[1]);   // o punho da cruzinha quando ela está em pé na pedra

// ═════════ A PLANÍCIE DOURADA DA METÁFORA (x = −200): capim dourado, palmeiras, o balcão de pedra com o MONTE de moedas lisas e o SACO ═════════
const RX = -200, RICO = [RX, 0], RICO_A = [RX - 2.3, -0.6], BALC = [RX + 0.04, 0.58], BALC_H = 0.86;
{
  add(scene, new THREE.Mesh(box(140, 0.06, 140), toon('#ffffff', { map: capim('#c8b468', 16) })), RX, 0, -20, 0);
  for (const [dx, r, sy, cor] of [[-26, 30, 0.3, '#b89a68'], [24, 34, 0.26, '#c0a070']]) { const m = add(scene, new THREE.Mesh(esfera(r, 24, 12), toon(cor)), RX + dx, -2, -80, 0); m.scale.set(1.6, sy, 0.5); }
  palmeira(RX - 6, -9, 4.6); palmeira(RX + 7, -12, 5.2); arbusto(RX - 3.6, -4.5, 1.1); arbusto(RX + 3.4, -5.2, 1.0); oliveira(RX + 5.5, -6.5, 1.1); oliveira(RX - 7.5, -6, 1.2);
  const b = add(scene, new THREE.Mesh(box(1.1, BALC_H, 0.46), toon('#ffffff', { map: pedraTx })), BALC[0], BALC_H / 2, BALC[1], 0.03); OBST.push({ m: b, o: 'balcão' });
}
// as moedas: discos dourados LISOS (sem marca), com contorno; o monte é uma pilha arredondada de NM moedas, a de cima sai primeiro
const moedaGeo = cil(0.034, 0.034, 0.01, 16), moedaMat = toon('#f2c230', { emissive: new THREE.Color('#a87a10'), emissiveIntensity: 0.25 });
const MONTE = new THREE.Group(); scene.add(MONTE); MONTE.position.set(BALC[0] + 0.08, BALC_H, BALC[1] + 0.02);
const NM = 34, MOEDAS = [];
for (let i = 0; i < NM; i++) { const lay = i < 14 ? 0 : i < 24 ? 1 : i < 30 ? 2 : 3, nL = [14, 10, 6, 4][lay], j = [0, 14, 24, 30][lay], a = (i - j) / nL * Math.PI * 2 + lay * 0.4, rr = [0.13, 0.095, 0.06, 0.025][lay];
  const m = add(MONTE, new THREE.Mesh(moedaGeo, moedaMat), Math.cos(a) * rr * 1.2, 0.006 + lay * 0.022 + rnd(i) * 0.006, Math.sin(a) * rr * 0.8, 0.006); m.rotation.set((rnd(i * 3) - 0.5) * 0.5, 0, (rnd(i * 5) - 0.5) * 0.5); MOEDAS.push(m); }
const MOEDA_MAO = add(scene, new THREE.Mesh(moedaGeo, moedaMat), 0, -9, 0, 0.006); MOEDA_MAO.visible = false;
// [077 revisão · regra 107] o SACO é um PANO desenhado no traço dos personagens (toon2.desenhaSaco), num cartão virado para a câmera: silhueta torta de pano cru fosco,
//   boca franzida com cordão e orelhas; pousado no balcão a base achata; vazio vira pano mole pendurado pela boca, ABERTO. Origem do cálculo = o meio da BOCA.
const SACO_CV = canvas(340, 440), SACO_G = SACO_CV.getContext('2d'), SACO_TX = tex(SACO_CV), SACO_PX = 0.002, SACO_BOCA = [170, 70];
const SACO = new THREE.Mesh(new THREE.PlaneGeometry(340 * SACO_PX, 440 * SACO_PX), new THREE.MeshBasicMaterial({ map: SACO_TX, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide }));
scene.add(SACO); SACO.visible = false;
const SACO_BASE = 219 * SACO_PX;
const SACO_CAIXA = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ visible: false })); SACO.add(SACO_CAIXA);   // da boca até a base, pousado
let _sacoKey = '';
// boca = ponto do mundo onde fica o meio da boca; k = quão cheio; modo 'apoiado' | 'pendurado'; luzc = a cor do ambiente (o mesmo tom dos cartões)
function saco(boca, k, modo = 'apoiado', luzc = '#ffffff', incl = 0, esc = 1) {
  const pend = modo === 'pendurado', y1 = SACO_BOCA[1] + (pend ? 250 + 40 * (1 - k) : 215) + 18, y0 = SACO_BOCA[1] - 24, x0 = 32, x1 = 318;
  SACO_CAIXA.scale.set((x1 - x0) * SACO_PX, (y1 - y0) * SACO_PX, 1); SACO_CAIXA.position.set(((x0 + x1) / 2 - 170) * SACO_PX, (220 - (y0 + y1) / 2) * SACO_PX, 0);
  const key = k.toFixed(3) + modo; if (key !== _sacoKey) { SACO_G.clearRect(0, 0, 340, 440); desenhaSaco(SACO_G, SACO_BOCA[0], SACO_BOCA[1], 1, k, modo); SACO_TX.needsUpdate = true; _sacoKey = key; }
  SACO.visible = true; SACO.material.color.set(luzc); SACO.quaternion.copy(cam.quaternion); if (incl) SACO.rotateZ(incl); SACO.scale.setScalar(esc);
  const up = V3(0, 1, 0).applyQuaternion(SACO.quaternion), rt = V3(1, 0, 0).applyQuaternion(SACO.quaternion);
  SACO.position.copy(boca).addScaledVector(up, -(220 - SACO_BOCA[1]) * SACO_PX * esc).addScaledVector(rt, (170 - SACO_BOCA[0]) * SACO_PX * esc); SACO.updateMatrixWorld();
  return { fundo: boca.clone().addScaledVector(up, -(modo === 'pendurado' ? 250 + 40 * (1 - k) : 215) * SACO_PX * esc) }; }
// as moedas que CAEM do fundo do saco quando ele esvazia (59,9–60,3): caem para trás do balcão e saem do quadro (nunca somem no ar)
const QUEDA = Array.from({ length: 14 }, () => { const m = add(scene, new THREE.Mesh(moedaGeo, moedaMat), 0, -9, 0, 0.006); m.visible = false; return m; });
let _quedaReg = [];
function moedasCaem(t, P0, t0, dur = 0.45) { _quedaReg = []; QUEDA.forEach((m, i) => { const ti = t0 + i * dur / QUEDA.length, a = t - ti; if (a < 0 || a > 1.2) return;
  const y = P0.y - 0.02 - 4.9 * a * a; if (y < -0.2) return; m.visible = true; m.position.set(P0.x + (rnd(i * 3) - 0.5) * 0.12 + (rnd(i) - 0.5) * 0.25 * a, y, P0.z + (rnd(i * 7) - 0.5) * 0.05); m.rotation.set(a * 9 + i, a * 5, 0.3 * i);
  _quedaReg.push({ id: i, y, t }); }); }

// a moldura dourada da metáfora (presa à câmera, cobrindo a borda do quadro; de 072/075)
const MOLDURA = new THREE.Group(); scene.add(MOLDURA);
{ const mold = toon('#d8a640', { emissive: new THREE.Color('#ffcf70'), emissiveIntensity: 0.12 });
  for (const [w, h, x, y] of [[1, 0.06, 0, 0.47], [1, 0.06, 0, -0.47], [0.06, 1, 0.47, 0], [0.06, 1, -0.47, 0]]) add(MOLDURA, new THREE.Mesh(box(w, h, 0.03), mold), x, y, 0, 0.004); }
function moldura(on) { MOLDURA.visible = on; if (!on) return; const d = 0.6, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360);
  MOLDURA.position.copy(cam.position).add(new THREE.Vector3(0, 0, -d).applyQuaternion(cam.quaternion)); MOLDURA.quaternion.copy(cam.quaternion); MOLDURA.scale.set(hh * W / H * 1.02, hh * 1.02, 1); }

// ═════════ O MORRO (x = 200), de 071/075: o capim do primeiro plano e, LONGE, o morro com a CRUZ VAZIA em silhueta (sem ninguém, sem violência) ═════════
const MX = 200, CRUZ_M = [];
{
  const cap = textura('#9aa860', g => { for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,230,160' : '80,100,40'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 8, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 10);
  add(scene, new THREE.Mesh(box(80, 0.06, 80), toon('#ffffff', { map: cap })), MX, 0, -20, 0);
  rocha(MX - 5.5, -6, 0.8, 3);   // [077] sem pedras e arbustos no primeiro plano (o plano da cruz não tem nada cortado na borda: regra 68)
  oliveira(MX - 6.5, -4.5, 1.3); oliveira(MX + 9.5, -5.5, 1.2);
  const morro = add(scene, new THREE.Mesh(esfera(16, 32, 16), toon('#8a7a52')), MX + 14, -9.4, -46, 0); morro.scale.set(1.3, 1, 0.6);
  const corC = toon('#3a2620');
  CRUZ_M.push(add(scene, new THREE.Mesh(box(0.42, 5.4, 0.42), corC), MX + 14, 6.6 + 2.7 - 0.3, -46, 0.06));
  CRUZ_M.push(add(scene, new THREE.Mesh(box(3.0, 0.38, 0.38), corC), MX + 14, 6.6 + 3.9, -46, 0.06));
  for (const [dx, r, sy, cor] of [[-22, 22, 0.35, '#b09a70'], [30, 26, 0.3, '#a89068']]) { const m = add(scene, new THREE.Mesh(esfera(r, 24, 12), toon(cor)), MX + dx, -2, -80, 0); m.scale.set(1.4, sy, 0.6); }
}
const CRUZ = [MX + 14, 8.5, -46];
CENARIO.push({ g: CRUZ_M[0], tipo: 'poste da cruz', fixo: true, troncos: [[V3(MX + 14, 4.2, -46), V3(MX + 14, 12, -46), 0.21]] });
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
// ——— personagens: JESUS, PEDRO, ANDRÉ, TIAGO e JOÃO (as roupas de 067-lucas9-paes), dois discípulos a mais, o POVO que Jesus chama, o HOMEM que toma a cruzinha
//     (manto azul-claro: a madeira escura tem ≥ 40 de luminância de diferença, regra 55) e o RICO da metáfora (manto vinho com faixa dourada) ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  andre: { pele: '#d0a07a', manto: '#b8843a', faixa: '#5a3a1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  tiago: { pele: '#d0a07a', manto: '#6a4a7a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  joao: { pele: '#e2b48c', manto: '#a8503a', barra: '#e6d3b0', cabelo: '#3a2418', estilo: 'longo' },
  d5: { pele: '#c99a72', manto: '#5a8a5a', faixa: '#6a4a22', cabelo: '#5a3a22', estilo: 'curto', barba: '#5a3a22' },
  d6: { pele: '#b98a62', manto: '#9a7a5a', faixa: '#5a3a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  homem: { pele: '#d9a87e', manto: '#7fb2cc', barra: '#e6d3b0', faixa: '#3a5a7a', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' },
  rico: { pele: '#e2b48c', manto: '#7a2e4a', barra: '#e8b830', faixa: '#e8b830', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo1: { pele: '#c99a72', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo2: { pele: '#e2b48c', manto: '#5a6a9a', faixa: '#e6d3b0', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#c8883a', cilios: true },
  povo3: { pele: '#b98a62', manto: '#c8883a', faixa: '#6a3a22', cabelo: '#1e1612', estilo: 'longo', capuz: '#8a5a8a', cilios: true },
  povo4: { pele: '#d9a87e', manto: '#6a6aa8', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  povo5: { pele: '#c99a72', manto: '#8a6a4a', faixa: '#3a2a1a', cabelo: '#9a9690', estilo: 'curto', barba: '#b0aca4' },
  povo6: { pele: '#e2b48c', manto: '#b85a7a', faixa: '#f2e6c8', cabelo: '#3a2418', estilo: 'longo', capuz: '#5a7a9a', cilios: true },
};
const HD = { jesus: 2.5, pedro: 2.2, andre: 1.8, tiago: 1.8, joao: 1.8, homem: 2.2, rico: 2.2 };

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
const CIL_J = mkCil(0.42, 9, '#ffd070', '#fff0c8', 0.28, 0.07); CIL_J.G.position.set(JP[0] - 0.05, 4.5, JP[1] - 0.55);
const CILS = [CIL_J];
const POCA_J = mkPoca(); POCA_J.position.set(JP[0], 0.045, JP[1] - 0.12); POCA_J.scale.set(0.62, 0.5, 1); CIL_J.poca = POCA_J;

// ═════════ FUMAÇA (sprites macias, creme quente, mistura normal) e POEIRA (da verga das portas). Entram em _parts: a AUDIT barra fumaça no rosto ═════════
const fumTx = (() => { const c = canvas(128, 128), g = c.getContext('2d'); for (let i = 0; i < 6; i++) { const x = 40 + rnd(i) * 48, y = 40 + rnd(i * 3) * 48, r = 26 + rnd(i * 5) * 22, gr = g.createRadialGradient(x, y, 2, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); } return tex(c); })();
const FUMOS = Array.from({ length: 46 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: fumTx, transparent: true, depthWrite: false, color: '#f2dcb8', opacity: 0 })); m.visible = false; scene.add(m); return m; });
let _fi = 0;
function fumo(x, y, z, s, o, cor = '#f2dcb8') { const m = FUMOS[_fi++]; if (!m || o <= 0.01) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = Math.min(0.85, o); m.material.color.set(cor); _parts.push(['fumaça', m]); }
// ——— ambientes novos ———
Object.assign(AMB, {
  templo: { top: '#1a2050', hor: '#3a4878', hs: '#ffe4c4', hg: '#4a2e3a', hi: 1.7, kc: '#ffd2a0', ki: 1.0, luz: '#fff0e0', fog: '#2a2030', nuv: '#5a6488' },
  palacio: { top: '#141838', hor: '#2a3460', hs: '#c8c0e8', hg: '#3a2a3a', hi: 1.15, kc: '#ffc890', ki: 0.55, luz: '#e8e0f4', fog: '#1a1420', nuv: '#5a6488' },
  memoria2: { top: '#a8804c', hor: '#d8b880', hs: '#e8d0a4', hg: '#706040', hi: 1.45, kc: '#e8c088', ki: 1.1, luz: '#e8d4b4', fog: '#c8a878', nuv: '#ecdcc0' },   // [075 revisão] lembrança mais baixa (brilho sem salto no corte)
  manha: { top: '#3a6cb8', hor: '#b4cce0', hs: '#ece2cc', hg: '#5a5840', hi: 1.45, kc: '#ffe4bc', ki: 1.2, luz: '#ece2d0', fog: '#b8c4b8', nuv: '#e8eae8' },   // [075 revisão] manhã mais baixa
  tarde: { top: '#3a5aa0', hor: '#f4b070', hs: '#ffd8b0', hg: '#5a4a40', hi: 1.7, kc: '#ffb070', ki: 1.4, luz: '#fff0e0', fog: '#d89a70', nuv: '#ffc898' },
});
Object.assign(AMB, { campo: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff2e0', hg: '#7a7450', hi: 1.85, kc: '#fff0d4', ki: 1.55, luz: '#fff6ea', fog: '#d6e0dc', nuv: '#ffffff' },   // [077] a tarde clara da encosta (céu azul → azul-claro: nunca cinza)
  lembra: { top: '#c0904c', hor: '#f0d8a0', hs: '#fff0d0', hg: '#8a7450', hi: 1.95, kc: '#ffe0a8', ki: 1.55, luz: '#fff0d8', fog: '#e8d0a0', nuv: '#fff4e0' },   // [077] a metáfora (tom de lembrança dourada; brilho igual ao da encosta: regra 99)
  gelo: { top: '#2a3474', hor: '#a492c4', hs: '#c8c4e4', hg: '#3a3450', hi: 1.45, kc: '#c0b0e0', ki: 0.95, luz: '#e6e0f0', fog: '#5a5070', nuv: '#8a84a8' } });   // [077] o "gelo": entardecer frio (azul → lilás, nunca cinza)
//     mão alheia no rosto, partícula no rosto/acima da cabeça, glow que vira auréola, cartão dentro de objeto, cabeça fora do canvas, ajoelhado/sentado com câmera baixa,
//     citado fora do _foco, porta, transformação, BEBÊ no colo, ABRAÇO, CARINHO feminino, toque com quem toca atrás, "dar" sem o objeto chegar, eira)
//     + as regras da 062: [regra 9] tampo entre a câmera e quem está sentado e ≤ 15% de baixo (é o que libera "sentado" com câmera nivelada, lição 029);
//     [regra 28] luz divina em disco; [regra 13] luz divina sobre a cabeça; [regra 11] par de fala com olhos diferentes; [regra 30] fala alegre sem falaAlegre;
//     [regra 39 · nova] 'focus'/'corajoso' (sobrancelha de raiva) em quem escuta. Cada regra tem um caso em testeQuebra() que PRECISA falhar (?teste=…).
//     [066] + a mesa de Corinto no tampoNaFrente e no OBST, objeto-chave DESENHADO no cartão (_obj com função), FOME sem sorriso, RECEBER com a mão em concha, VINHO escuro. ———
const CITA = [
  [0.0, 1.0, ['jesus']],                 // "Jesus tava lá"
  [24.0, 24.6, ['pedro']],               // "e Pedro manda"
  [28.0, 28.5, ['jesus']],               // "só que Jesus corta"
  [65.0, 65.6, ['jesus']],               // "seguir Jesus"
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
    if (qt[2] < 1 && qt[1] > 1.0 && Math.abs(qc[0]) < 1 && Math.abs(qc[1]) < 1) res.caixas.push(`${k}: cabeça fora do quadro (em cima) com o tronco dentro`); }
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
    if (den && fora) res.caixas.push(`${k}: FATIA na borda de lado do quadro`); }
  // ——— [075] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (L · regra 12, de 072) LÁGRIMAS: nascem fora do nariz (|u−300| ≥ 85), nunca passam pelo rosto (v 330–480 com |u−300| < 150) e só DESCEM (y não sobe entre quadros)
  if (_t !== _gotaT) { _gotaPrev = _gotaCur; _gotaCur = {}; _gotaT = _t; }
  for (const g of _gotasReg) { const [u, v] = localCabeca(g.dono, g.P), du = Math.abs(u - 300);
    if (g.fase === 'olho' && du < 85) res.caixas.push(`LÁGRIMA de ${g.dono} nasce em cima do nariz (|u−300| ${du.toFixed(0)})`);
    if (v > 330 && v < 480 && du < 150) res.caixas.push(`LÁGRIMA de ${g.dono} passa pelo rosto (|u−300| ${du.toFixed(0)}, v ${v.toFixed(0)})`);
    const a = _gotaPrev[g.id]; if (a && _t - a.t > 0.001 && _t - a.t < 0.04 && g.P.y > a.y + 0.001) res.caixas.push(`LÁGRIMA de ${g.dono} SOBE ${((g.P.y - a.y) * 100).toFixed(1)} cm num quadro`);
    _gotaCur[g.id] = { t: _t, y: g.P.y }; }
  // (C · regra 20, de 071) a CRUZ é só silhueta DISTANTE e VAZIA: se aparece, fica inteira a ≥ 5% das bordas e com ≤ 25% da altura; ninguém a menos de 15 m dela
  { const c = caixaTela(CRUZ_M);
    if (c && !c.atras && c.x1 > -1 && c.x0 < 1 && c.y1 > -1 && c.y0 < 1) {
      if (c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9) res.caixas.push(`CRUZ cortada ou colada na borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)})`);
      const al = (Math.min(1, c.y1) - Math.max(-1, c.y0)) / 2; if (al > 0.25) res.caixas.push(`CRUZ grande demais no quadro (${(al * 100).toFixed(0)}% > 25%: só de longe)`); }
    for (const [k, cc] of vis) if (cc.m.position.distanceTo(V3(CRUZ[0], 0, CRUZ[2])) < 15) res.caixas.push(`CRUZ com gente perto (${k})`); }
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
  if (!_toques.length && !_abraco && !_dar) { const ms = vis.map(([k]) => [k, (_maos[k] || [])]); for (let i = 0; i < ms.length; i++) for (let j = i + 1; j < ms.length; j++) for (const A of ms[i][1]) for (const Bm of ms[j][1]) {
    const a = proj(A.x, A.y, A.z), b = proj(Bm.x, Bm.y, Bm.z); if (Math.abs(a[0]) > 1 || Math.abs(b[0]) > 1) continue; const d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    if (d < 0.08 && (A.y > 0.75 || Bm.y > 0.75)) res.caixas.push(`MÃOS de ${ms[i][0]} e ${ms[j][0]} a ${(d * 100).toFixed(1)}% da largura (parecem de mãos dadas)`); } }
  // (R · regra 39) PEDRO firme SEM cara de raiva ('firme' = bronca)
  if (cards.pedro.m.visible && ['firme', 'falaFirme', 'angry', 'bravo', 'focus', 'falaFocus', 'corajoso', 'falaCorajoso', 'grita'].includes((_pose.pedro || {}).e)) res.caixas.push(`PEDRO com cara de raiva ou bronca ('${_pose.pedro.e}')`);
  // (V · regra 75) quem FALA gesticula com a palma PARA CIMA: palma vertical (palmas) na fala = ERRO (só o "não" de Jesus em 'corta' é a palma à frente do peito, regra 3)
  for (const k of _falam) { const po = _pose[k]; if (po && cards[k].m.visible && po.palmas && _naoOk !== k) res.caixas.push(`${k} fala com a PALMA VERTICAL (regra 75: palma para cima)`); }
  // (M · regra 59) a metáfora (o rico) só aparece DENTRO da moldura dourada
  if (cards.rico.m.visible && !MOLDURA.visible) res.caixas.push('METÁFORA (o rico) sem a moldura dourada');
  // (G · regra 23 / tom) no anúncio do sofrimento ninguém sorri
  if (_serio) for (const [k] of vis) if (['alegre', 'falaAlegre', 'happy', 'serenoSorri', 'ri', 'corajoso'].includes((_pose[k] || {}).e)) res.caixas.push(`${k} SORRI no anúncio do sofrimento ('${_pose[k].e}')`);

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
function visiveisPlano(posFn, ks, ab) { const key = _cena; if (_visCache[key]) return _visCache[key];
  if (TESTE === 'fatia' || TESTE === 'cabecaFora') return new Set(ks);   // (os testes das regras 6/52 desenham todo mundo, sem a escolha do plano)
  const ok = new Set(ks), spec = _camSpec, a = ab ? ab[0] : spec.a, b = ab ? ab[1] : spec.b;
  for (const tt of [a, (a + b) / 2, b - 1e-3]) { spec.f(tt); const Rr = camR();
    for (const k of ks) { const [x, z] = posFn(k, tt); let den = 0, fora = 0;
      for (const y of [0.6, 1.34]) for (const s of [-1, 1]) { const q = proj(x + Rr.x * 0.44 * s, y, z + Rr.z * 0.44 * s); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fora++; }
      const qt = proj(x, 1.92, z), qc = proj(x, 0.76, z);
      if (den && fora) ok.delete(k); if (qt[2] < 1 && qt[1] > 1 && Math.abs(qc[0]) < 1 && Math.abs(qc[1]) < 1) ok.delete(k); } }
  spec.f(_t); _visCache[key] = ok; return ok; }
// desenha a praça: base = pose comum; p[k] = pose de cada um (por cima da base); posFn = lugar (com a travessia); luz = cor do ambiente
function praca(LL, { base = {}, p = {}, posFn = (k => LL[k]), luz, ab }) {
  const ks = Object.keys(LL), vis = visiveisPlano((k, tt) => posFn(k, tt), ks, ab);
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
// ═════════ [077] lugares fixos (regras 26/105): a ENCOSTA (LA = Jesus e os discípulos numa fila solta; LB = + o povo que ele chama) e o CAMINHO (LP) ═════════
const LA = { jesus: JP, pedro: [-0.1, 0.45], andre: [0.55, 0.1], tiago: [1.15, -0.25], joao: [1.75, 0.05], d6: [2.45, -1.3] };
const LB = { ...LA, povo1: [2.25, -0.75], povo2: [1.95, -2.0], povo3: [2.6, -1.45], povo4: [0.85, -2.3], povo5: [-0.25, -2.1], povo6: [1.35, -3.0], homem: [2.35, 0.45] };
// ——— poses [077] ———
const ORA = { ...ikRamo(-1, 290, 505, -1), ...ikRamo(1, 310, 505, 1), ora: true };            // mãos postas no peito (cotovelos para fora; juntas DE PROPÓSITO)
const TU_D = { ...SOLTO_O, ...ikFora(1, 545, 588), concha: 'd' };                                // [regras 58/75] a mão direita estendida, palma PARA CIMA, para quem está à direita
const TU_E = { ...SOLTO_O, ...ikFora(-1, 55, 588), concha: 'e' };
const TU_D2 = { ...SOLTO_O, ...ikFora(1, 505, 545), concha: 'd' };                             // a mesma palma para cima, mais perto do corpo (não passa na frente do vizinho)                                // a mão esquerda estendida, palma para cima, para quem está à esquerda
const CHAMA = { ...ikFora(-1, 72, 488), ...ikFora(1, 528, 488), concha: true };                  // [077 revisão · ponto 9] "chama geral": braços ALTOS e abertos (~45°), palmas para cima
const G_ALTO_E = { ...SOLTO_O, ...ikFora(-1, 228, 492), concha: 'e' };      // [077 revisão · ponto 8] confusão: palma para cima ALTA, junto do corpo
const G_ALTO_D = { ...SOLTO_O, ...ikFora(1, 372, 492), concha: 'd' };
const G_FRENTE_E = { ...SOLTO_O, ...ikFora(-1, 220, 545), concha: 'e' };     //   … e palma para cima À FRENTE, mais baixa
const G_FRENTE_D = { ...SOLTO_O, ...ikFora(1, 380, 545), concha: 'd' };                  // "chama geral": os dois braços abertos, palmas para cima
const NAO_J = { ...SOLTO_O, ...ikFora(1, 326, 516), palmaLado: 'd' };                            // [077 revisão · ponto 7] "não": a palma DE LADO (virada para Pedro), à frente do MEIO do peito                               // [regra 3] "não espalhem": a palma à frente do peito
const ABRACA = { ...ikFora(-1, 236, 566), ...ikFora(1, 364, 566) };                              // o rico abraça o saco (as mãos na frente do saco, cotovelos para fora)
// ORA → a mão direita estendida (palma para cima) e a esquerda descendo POR DENTRO (rente ao corpo, sem passar pelo quadril com o cotovelo aberto: regra 82)
// SOLTO → 'não' (a mão direita sobe POR DENTRO, rente ao corpo: regra 82); a esquerda fica solta
// SOLTO → um gesto de UM braço (sd) pelo caminho POR DENTRO da conchaDe (sem passar pelo quadril com o cotovelo aberto)
const sobe = (B, k, sd) => { const P = conchaDe(SOLTO_O, k, B), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], o = { ...SOLTO_O, [n[0]]: P[n[0]], [n[1]]: P[n[1]] }; if (k > 0.5) { if (B.concha) o.concha = B.concha; if (B.palmas) o.palmas = B.palmas; } return o; };
const naoDe = k => { const P = conchaDe(SOLTO_O, k, NAO_J); return { ...SOLTO_O, armR: P.armR, bendR: P.bendR, ...(k > 0.5 ? { palmaLado: 'd' } : {}) }; };
// [077 revisão · ponto 6] RECOLHER um braço POR DENTRO (o caminho da conchaDe ao contrário: a mão volta rente ao corpo, o cotovelo colado, só o antebraço desce)
// [077 revisão · pontos 6/9 · regras 4/82] GESTO a partir do braço SOLTO pelo caminho POR DENTRO, para cada braço que muda: 1º o cotovelo fica COLADO e só o
//   antebraço sobe (ease-out: a faixa do quadril passa em ~0,1 s), até a mão chegar a v 560 rente ao corpo; depois reta até o alvo, com o ramo do cotovelo
//   dessa pose (o mesmo do começo ao fim: nada de cotovelo virando). k = 0 solto … 1 no gesto; para recolher, gesto(B, 1 − k) refaz o mesmo caminho.
function gesto(B, k) { k = clamp(k); const o = { ...SOLTO_O }, pb = _angPad(B);
  for (const sd of [-1, 1]) { const ba = bracoPos(SOLTO_O, sd), Bh = bracoPos(pb, sd).mao, n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'];
    if (Math.hypot(Bh[0] - ba.mao[0], Bh[1] - ba.mao[1]) < 2) continue;
    const E = ba.cot, a1 = Math.atan2(E[0] - OMBRO[sd], E[1] - 455), f0 = Math.atan2(ba.mao[0] - E[0], ba.mao[1] - E[1]), f1 = -sd * Math.acos(clamp((535 - E[1]) / 120, -1, 1));
    const P1 = { ...SOLTO_O, ...angDe(sd, a1, f1) }, H1 = bracoPos(P1, sd).mao, r1 = ramoDe(P1, sd), q1 = 0.42;
    if (k < q1) Object.assign(o, angDe(sd, a1, lerp(f0, f1, sobeCubo(k / q1))));
    else { const q = sm((k - q1) / (1 - q1)), M = [Bh[0], Math.min(Bh[1], H1[1])], q2 = clamp(q / 0.8), q3 = clamp((q - 0.8) / 0.2);   // a mão sai PARA FORA na altura do peito e só no fim desce até o alvo
      Object.assign(o, q < 0.8 ? ikRamo(sd, lerp(H1[0], M[0], q2), lerp(H1[1], M[1], q2), r1) : ikRamo(sd, lerp(M[0], Bh[0], q3), lerp(M[1], Bh[1], q3), r1)); } }
  if (k > 0.5) for (const f of ['concha', 'palmas', 'palmaLado', 'dedo']) if (B[f]) o[f] = B[f];
  return o; }
const recolhe = (A, k, sd) => { const P = conchaDe(SOLTO_O, 1 - clamp(k), A), n = sd < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], o = { ...A, [n[0]]: P[n[0]], [n[1]]: P[n[1]] }; if (k > 0.5) { delete o.concha; delete o.palmas; } return o; };
const oraParaTu = k => { const L0 = conchaDe(SOLTO_O, 1 - clamp(k), ORA), rb = ramoGesto(ORA, TU_D, 1), A0 = bracoPos(_angPad(ORA), 1).mao, B0 = bracoPos(_angPad(TU_D), 1).mao, kc = clamp(k), q2 = clamp(kc / 0.8), q3 = clamp((kc - 0.8) / 0.2), R0 = kc < 0.8 ? ikRamo(1, lerp(A0[0], B0[0], q2), A0[1], rb) : ikRamo(1, B0[0], lerp(A0[1], B0[1], q3), rb); /* [077 revisão] a mão sai para fora NA ALTURA DO PEITO e só no fim desce */ return { armL: L0.armL, bendL: L0.bendL, armR: R0.armR, bendR: R0.bendR, ...(k > 0.5 ? { concha: 'd' } : { ora: k < 0.05 }) }; };
// a mão de k no punho do objeto: alvo no cartão = onde o ponto APARECE no plano do cartão; ramo do cotovelo fixo (regra 48)
const ramoMao = { '-1': -1, '1': 1 };
function maoEm(k, sd, Wp, dv = 0) { const [u, v] = uvVis(k, Wp); return ikRamo(sd, u, v + dv, ramoMao[sd]); }
// ponto no raio câmera → P, à profundidade d da câmera (o objeto fica SEMPRE sob a mão na tela)
const noRaio = (P, d) => cam.position.clone().add(P.clone().sub(cam.position).normalize().multiplyScalar(d));
// a cruzinha na mão (ou na pedra): k = 0 na pedra … 1 na mão de quem segura, 3 cm ATRÁS do cartão (a mão fica por cima do poste)
function cruzinha(dono, sd, kMao) { CRUZP.visible = true;
  if (!dono || kMao <= 0) { CRUZP.position.copy(GRIP_PED); }
  else { const [u, v] = bracoPos(_pose[dono].arms, sd).mao, Hw = poseCartao(dono, u, v), dCard = cam.position.distanceTo(Hw) + 0.03, dPed = cam.position.distanceTo(GRIP_PED);
    const raio = noRaio(Hw, lerp(dPed, dCard, sm(kMao))); CRUZP.position.copy(raio); }
  CRUZP.rotation.set(0, yawDe(CRUZP), 0); CRUZP.updateMatrixWorld();
  _faces.push(['cruzinha', CRUZP]);
  return { grip: CRUZP.position.clone(), barra: CRUZP_BARRA.map(p => p.clone().applyMatrix4(CRUZP.matrixWorld)) }; }

const soluco = (t, a, b, ph = 0) => (t >= a && t < b && Math.sin((t + ph) * 16.3) > -0.2) ? 'falaTriste' : 'sad';
// palavras-chave (regra 66: ninguém pisca a ±0,3 s delas)
const KEYS = [2.08, 3.72, 5.44, 8.92, 12.37, 13.55, 14.48, 16.76, 18.52, 19.44, 20.08, 20.75, 21.60, 23.24, 24.60, 25.08, 25.28, 26.28, 26.88, 28.48, 30.05, 32.56, 34.08, 35.44, 37.60, 38.52, 39.60,
  41.12, 43.44, 44.04, 45.24, 46.08, 46.80, 47.36, 48.64, 52.64, 54.96, 56.40, 58.40, 58.76, 60.00, 62.64, 64.16, 64.72, 66.48, 67.04, 68.72, 69.12, 70.56];
const pertoChave = t => KEYS.some(k => Math.abs(t - k) <= 0.32);
const DIR = { segue: 1 };   // [regra 104] quem segue Jesus anda SEMPRE da esquerda para a direita da tela
let _pega = null, _pegaAnt = null, _pegou = false, _faces = [], _dirKey = null, _dirIni = {}, _falam = [], _naoOk = null, _serio = false, _brHist = [];
let _aponta = null, _partida = null;

function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0;
  ORBES.forEach(m => m.visible = false); _oi = 0; ORB_LEAD.visible = false;
  GOTAS.forEach(m => m.visible = false); _go = 0; _gotasReg = [];
  LUA.visible = false; MOLDURA.visible = false; CRUZP.visible = false; SACO.visible = false; QUEDA.forEach(m => m.visible = false); MOEDA_MAO.visible = false; MOEDAS.forEach(m => m.visible = true);
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  NUVENS.forEach(n => n.visible = true); CENARIO.forEach(c => c.g.visible = true); _juntas = {}; _chegadas = []; _perdao = null; _fora = true; _inteiros = []; _lava = null; _jatoMaos = null;
  CILS.forEach(C => C.set(0)); POCA_J.visible = false;
  _pega = null; _faces = []; _dirKey = null; _falam = []; _naoOk = null; _serio = false;
  let L;
  const tarde = () => { L = ambiente(AMB.campo); };
  const fala2 = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');      // Jesus fala (olhos calmos fixos)
  const falaA = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');    // discípulo responde (olhos alegres fixos, boca em "D")

  if (t < 3.30) {
    // ——— 01 · "Jesus tava lá, na dele, orando em particular,": Jesus SOZINHO, em pé, de mãos postas e olhos fechados; a coluna de luz quente ATRÁS dele, já acesa;
    //      a câmera vem do lado direito (os discípulos ficam atrás da câmera, fora do quadro) e se aproxima ———
    _cena = '01 orando'; _foco = ['jesus']; _alt = 0.40; _ora = true; _perdao = { quem: 'jesus', C: CIL_J };
    tarde(); luzSobre(CIL_J, POCA_J, 0.85);
    const al = [JP[0], 1.36, JP[1]];
    camMove(t, 0, 3.30, pos(al, 22, 4.4, 0.12), pos(al, 19, 3.4, 0.06), al, al, 34);
    pessoa('jesus', JP[0], JP[1], { e: 'sereno', blink: false, look: 0, ...ORA }, L);
  } else if (t < 4.90) {
    // ——— 02 · "e os discípulos por perto,": abre — Jesus orando à esquerda (a luz atrás dele) e os discípulos a poucos metros, à direita, conversando baixo ———
    _cena = '02 por perto'; _foco = ['jesus']; _alt = 0; _ora = true; _perdao = { quem: 'jesus', C: CIL_J };
    tarde(); luzSobre(CIL_J, POCA_J, 0.85);
    camMove(t, 3.30, 4.90, [-0.25, 1.95, 8.1], [-0.25, 1.92, 7.8], [-0.2, 1.0, -0.2], [-0.2, 1.0, -0.2], 40);
    praca(LA, { luz: L, base: { e: 'serenoN', look: 0.2 }, p: { jesus: { e: 'sereno', blink: false, ...ORA }, andre: { look: 0.5 }, tiago: { look: -0.5 } } });
  } else if (t < 9.60) {
    // ——— 03 · "quando ele solta do nada: 'tá, e o povo anda dizendo que eu sou quem?'": Jesus abre os olhos (a luz se recolhe devagar), olha para os discípulos
    //      (à direita) e estende a mão direita com a palma PARA CIMA para eles; fala com os olhos calmos fixos ———
    _cena = '03 pergunta'; _foco = ['jesus']; _alt = 0.25; _perdao = { quem: 'jesus', C: CIL_J };
    tarde(); luzSobre(CIL_J, POCA_J, 0.85 * (1 - ease(t, 4.95, 5.9)));
    camMove(t, 4.90, 9.60, [-0.62, 1.75, 6.3], [-0.6, 1.72, 5.9], [-0.6, 1.2, 0.0], [-0.6, 1.2, 0.0], 38);
    const kt = ease(t, 6.45, 6.95);
    praca(LA, { luz: L, base: { e: 'serenoN', look: -0.4 }, p: { jesus: { ...troca(t, 5.02, 'sereno', 'calmo'), ...(t > 5.02 ? { e: fala2(6.8, 9.5) } : {}), blink: Math.abs(t - 5.02) < 0.07, look: 0.5 * ease(t, 5.1, 5.5), ...oraParaTu(kt) } } });
    if (t > 6.8 && t < 9.5) _falam.push('jesus');
  } else if (t < 13.50) {
    // ——— 04 · "eles começam a listar as teorias, tipo assim: 'João Batista',": André de perto (≥ 25%), a mão esquerda estendida com a palma PARA CIMA para Jesus
    //      (fora do quadro, à esquerda); fala com os olhos alegres fixos em "João Batista" (12,37) ———
    _cena = '04 joao batista'; _foco = ['andre']; _alt = 0.25;
    tarde();
    const al = [LA.andre[0], 1.3, LA.andre[1]];
    camMove(t, 9.60, 13.50, pos(al, -14, 4.2, 0.12), pos(al, -12, 3.9, 0.1), al, al, 38);
    const kg = ease(t, 11.75, 12.25);
    praca(LA, { luz: L, base: { e: 'serenoN', look: -0.4 }, p: { andre: { e: falaA(12.3, 13.4), blink: B(t, 31), look: -0.5, ...gesto(TU_E, kg) } } });
    if (t > 12.3 && t < 13.4) _falam.push('andre');
  } else if (t < 16.30) {
    // ——— 05 · "'Elias', 'um profeta antigo que voltou'": Tiago e João lado a lado; Tiago diz "Elias" (13,55) e João "um profeta antigo" (14,35), cada um com a palma
    //      PARA CIMA para a esquerda (para Jesus) ———
    _cena = '05 elias'; _foco = ['tiago', 'joao']; _alt = 0.25;
    tarde();
    const al = [(LA.tiago[0] + LA.joao[0]) / 2, 1.3, (LA.tiago[1] + LA.joao[1]) / 2];
    camMove(t, 13.50, 16.30, pos(al, -10, 5.0, 0.12), pos(al, -8, 4.7, 0.1), al, al, 38);
    praca(LA, { luz: L, base: { e: 'serenoN', look: -0.4 }, p: {
      tiago: { e: t < 13.53 ? 'alegre' : falaA(13.53, 14.3), blink: B(t, 41), look: -0.5, ...gesto(TU_E, ease(t, 13.5, 13.85)) },
      joao: { e: t < 14.2 ? 'alegre' : falaA(14.33, 16.2), blink: B(t, 43), look: -0.5, ...gesto(TU_D2, ease(t, 14.1, 14.55)) } } });
    if (t > 13.53 && t < 14.3) _falam.push('tiago'); if (t > 14.33) _falam.push('joao');
  } else if (t < 18.00) {
    // ——— 06 · "— aquela confusão toda.": de frente, todos falam ao mesmo tempo (palmas para cima, cada um para o seu lado); Jesus escuta ———
    _cena = '06 confusao'; _foco = ['jesus']; _alt = 0;
    tarde();
    camMove(t, 16.30, 18.00, [0.28, 2.0, 11.0], [0.28, 1.95, 10.7], [0.28, 1.05, -0.4], [0.28, 1.05, -0.4], 40);
    // [077 revisão · ponto 8] gestos ALTERNADOS (alto / à frente), as mãos de vizinhos a ≥ 8% da largura (nunca "de mãos dadas"); as cabeças viram umas para as outras
    const fa = (s, a, b, G, look) => ({ e: falaA(a, b), blink: B(t, s), look, ...gesto(G, ease(t, a - 0.35, a)) });
    praca(LA, { luz: L, base: { e: 'alegre', look: -0.4 }, p: { jesus: { e: 'calmo', blink: B(t, 1), look: 0.5, ...SOLTO_O },
      pedro: fa(3, 16.45, 17.9, G_ALTO_E, -0.5), andre: fa(5, 16.6, 17.9, G_FRENTE_E, -0.55), tiago: fa(7, 16.5, 17.9, G_ALTO_D, 0.55), joao: fa(9, 16.7, 17.9, G_FRENTE_D, -0.5), d6: { e: 'alegre', look: -0.4 } } });
    for (const k of ['pedro', 'andre', 'tiago', 'joao']) _falam.push(k);
  } else if (t < 21.40) {
    // ——— 07 · "aí ele vira e pergunta direto, olhando na cara:": Jesus de perto (≥ 40%), do ponto de vista dos discípulos; em "vira" (18,52) o rosto vem para a lente;
    //      a mão desce devagar (POR DENTRO) ———
    _cena = '07 vira'; _foco = ['jesus']; _alt = 0.40;
    tarde();
    const al = [JP[0], 1.36, JP[1]];
    camMove(t, 18.00, 21.40, pos(al, 26, 3.4, 0.05), pos(al, 24, 3.05, 0.04), al, al, 34);
    const kd = ease(t, 18.1, 18.6);
    praca(LA, { luz: L, base: { e: 'serenoN' }, p: { jesus: { e: 'calmo', blink: B(t, 1), look: lerp(0.5, 0, ease(t, 18.35, 18.75)), ...SOLTO_O } } });
  } else if (t < 23.90) {
    // ——— 08 · "'e vocês, quem dizem que eu sou?'": Jesus e Pedro (≥ 25%); em "vocês" (21,60) a mão direita de Jesus se estende para Pedro, palma PARA CIMA ———
    _cena = '08 e voces'; _foco = ['jesus', 'pedro']; _alt = 0.25;
    tarde();
    const al = [(JP[0] + LA.pedro[0]) / 2, 1.3, (JP[1] + LA.pedro[1]) / 2];
    camMove(t, 21.40, 23.90, pos(al, -6, 6.0, 0.15), pos(al, -4, 5.7, 0.12), al, al, 38);
    praca(LA, { luz: L, base: { e: 'serenoN', look: -0.4 }, p: { jesus: { e: fala2(21.5, 23.8), blink: B(t, 1), look: 0.5, ...gesto(TU_D, ease(t, 21.3, 21.62)) }, pedro: { e: 'serenoN', blink: B(t, 13), look: -0.6 } } });
    if (t > 21.5) _falam.push('jesus');
  } else if (t < 27.70) {
    // ——— 09 · "e Pedro manda, sem tremer: 'o Cristo de Deus'.": PEDRO de perto (≥ 40%, momento-título); olhos ALEGRES e decididos, nunca de raiva (regra 39);
    //      em "Cristo" (26,28) a mão esquerda estendida para Jesus (à esquerda, fora do quadro), palma PARA CIMA; uma luz quente acende ATRÁS do peito dele ———
    _cena = '09 cristo de deus'; _foco = ['pedro']; _alt = 0.40;
    tarde();
    const al = [LA.pedro[0], 1.36, LA.pedro[1]];
    camMove(t, 23.90, 27.70, pos(al, -18, 3.4, 0.05), pos(al, -16, 3.0, 0.04), al, al, 34);
    const kp = ease(t, 25.7, 26.2);
    praca(LA, { luz: L, base: { e: 'serenoN', look: -0.4 }, p: { pedro: { ...troca(t, 25.2, 'serenoN', 'alegre'), ...(t > 25.27 ? { e: falaA(26.05, 27.6) } : {}), look: -0.5, ergue: 0.25 * ease(t, 24.5, 24.95), ...gesto(TU_E, kp) } } });
    if (t > 26.05) _falam.push('pedro');
    glowPeito('pedro', 0.45 * ease(t, 26.2, 27.0), 1.0);
  } else if (t < 31.10) {
    // ——— 10 · "só que Jesus corta na hora e fala pra não espalharem,": Jesus e Pedro; em "corta" (28,48) a palma de Jesus à frente do peito ("não": regra 3);
    //      Pedro ainda com a mão estendida, que desce; ele assente ———
    _cena = '10 corta'; _foco = ['jesus', 'pedro']; _alt = 0.25;
    tarde();
    const al = [(JP[0] + LA.pedro[0]) / 2, 1.3, (JP[1] + LA.pedro[1]) / 2];
    camMove(t, 27.70, 31.10, pos(al, 16, 6.6, 0.15), pos(al, 14, 6.3, 0.12), al, al, 38);
    praca(LA, { luz: L, base: { e: 'serenoN', look: -0.4 }, p: { jesus: { e: fala2(29.55, 31.0), blink: B(t, 1), look: 0.5, ...naoDe(ease(t, 28.1, 28.5) - ease(t, 30.4, 30.9)), nega: 6 * (pulso(t, 28.45, 0.8) + pulso(t, 29.95, 0.6)) * Math.sin(t * 12) },
      pedro: { e: t < 28.0 ? 'alegre' : 'serenoN', blink: B(t, 13), look: -0.6, aceno: 10 * pulso(t, 29.9, 0.7), ...(TESTE === 'quadrilPedro' ? reta(TU_E, SOLTO_O, ease(t, 28.3, 28.9)) : gesto(TU_E, 1 - lin(t, 28.3, 0.55))) } } });
    if (t > 29.55) _falam.push('jesus');
  } else if (t < 33.30) {
    // ——— 11 · "e aí vem a parte que dá um gelo:": o grupo do alto; o céu começa a escurecer (rampa azul → lilás, nunca cinza); depois de "gelo" os rostos ficam tristes ———
    _cena = '11 gelo'; _foco = ['pedro']; _alt = 0; _serio = t > 32.0;
    L = ambiente(AMB.campo, AMB.gelo, 0.45 * ease(t, 31.3, 33.3));
    camMove(t, 31.10, 33.30, [0.28, 1.5, 11.0], [0.28, 1.5, 10.6], [0.28, 1.45, -0.4], [0.28, 1.45, -0.4], 44);
    const tr = (s, T0) => ({ ...troca(t, T0, 'serenoN', 'sad'), look: -0.4 });
    praca(LA, { luz: L, base: { e: 'serenoN', look: -0.4 }, p: { jesus: { e: 'calmo', blink: B(t, 1), look: 0.4 }, pedro: tr(1, 33.0), andre: tr(2, 33.04), tiago: tr(3, 33.05), joao: tr(4, 32.98), d5: tr(5, 33.08), d6: tr(6, 33.12) } });
  } else if (t < 37.20) {
    // ——— 12 · "ele diz que vai sofrer muito, ser rejeitado pela liderança,": Jesus de perto (≥ 40%), sério (falaTriste: olhos fixos); em "sofrer" (34,08) a mão no peito;
    //      o céu continua escurecendo atrás dele ———
    _cena = '12 sofrer'; _foco = ['jesus']; _alt = 0.40; _serio = true;
    L = ambiente(AMB.campo, AMB.gelo, 0.45 + 0.55 * ease(t, 33.3, 36.8));
    const al = [JP[0], 1.36, JP[1]];
    camMove(t, 33.30, 37.20, pos(al, -8, 3.3, 0.04), pos(al, -6, 2.95, 0.03), al, al, 34);
    praca(LA, { luz: L, base: { e: 'sad' }, p: { jesus: { ...troca(t, 33.45, 'calmo', 'sad'), ...(t > 33.52 ? { e: fala(t, 33.55, 37.1, 'falaTriste', 'sad') } : {}), look: 0.2, ...peito(ease(t, 33.75, 34.15)) } } });
  } else if (t < 40.50) {
    // ——— 13 · "ser morto e, no terceiro dia, voltar.": LONGE, o morro com a CRUZ VAZIA em silhueta contra o céu escuro (ninguém, nada de ferida);
    //      em "terceiro dia" (38,52) uma luz quente começa a subir ATRÁS do morro e em "voltar" (39,60) ela cresce (luz larga, nunca disco) ———
    _cena = '13 cruz vazia'; _foco = []; _alt = 0; _serio = t < 38.4;
    L = ambiente(AMB.gelo);
    if (TESTE === 'ceuFaixa') skyMat.uniforms.hor.value.setRGB(0.42, 0.42, 0.43);
    camMove(t, 37.20, 40.50, [MX + 2.0, 1.7, 3.0], [MX + 2.6, 1.8, 0.5], [CRUZ[0] - 0.5, 6.4, CRUZ[2]], [CRUZ[0] - 0.4, 6.7, CRUZ[2]], 40, 40);
    const am = ease(t, 38.5, 40.2), Gp = V3(CRUZ[0], 6.0, CRUZ[2] - 14);
    glowT('q', Gp.x, Gp.y, Gp.z, 30, 0.10 + 0.6 * am, 9); glowT('q', Gp.x, Gp.y - 2, Gp.z + 2, 46, 0.35 * am, 6);
    _inteiros = [['cruz', CRUZ_M]];
  } else if (t < 42.80) {
    // ——— 14 · "depois ele chama geral e lança:": a encosta (o céu volta ao entardecer quente, em rampa); Jesus à esquerda e o POVO (≥ 8) à direita;
    //      em "chama" (41,12) ele abre os dois braços, palmas PARA CIMA, e todos olham para ele ———
    _cena = '14 chama geral'; _foco = ['jesus']; _alt = 0;
    L = ambiente(AMB.campo, AMB.gelo, 1 - ease(t, 40.5, 42.7));
    camMove(t, 40.50, 42.80, [0.5, 2.3, 10.8], [0.5, 2.25, 10.5], [0.55, 1.0, -0.8], [0.55, 1.0, -0.8], 44);
    const ol = ease(t, 41.0, 41.5);
    praca(LB, { luz: L, base: { e: 'serenoN', look: lerp(0.3, -0.5, ol) }, p: { jesus: { e: 'calmo', blink: B(t, 1), look: 0.5, ...gesto(CHAMA, ease(t, 40.75, 41.15)), aceno: 9 * (pulso(t, 41.3, 0.5) + pulso(t, 42.0, 0.5)) } } });
  } else if (t < 44.95) {
    // ——— 15 · "'se quer me seguir, renuncia a si,": Jesus de perto (≥ 40%), a palma para cima estendida para a direita (para o povo); fala com os olhos calmos fixos ———
    _cena = '15 me seguir'; _foco = ['jesus']; _alt = 0.40;
    tarde();
    const al = [JP[0], 1.36, JP[1]];
    camMove(t, 42.80, 44.95, pos(al, 12, 3.3, 0.05), pos(al, 10, 3.0, 0.04), al, al, 34);
    praca(LB, { luz: L, base: { e: 'serenoN' }, p: { jesus: { e: fala2(42.85, 44.9), blink: B(t, 1), look: 0.4, ...(() => { const k = ease(t, 42.85, 43.25), Lh = gesto(CHAMA, 1 - k), Rh = reta(gesto(CHAMA, 1), gesto(TU_D, 1), k); return { armL: Lh.armL, bendL: Lh.bendL, armR: Rh.armR, bendR: Rh.bendR, concha: k < 0.5 ? true : 'd' }; })() } } });
    _falam.push('jesus');
  } else if (t < 47.30) {
    // ——— 16 · "pega a própria cruz todo dia": no caminho, o HOMEM ao lado da pedra baixa com a cruzinha em pé; em "pega" (45,24) a mão esquerda ENCOSTA no poste
    //      e a cruzinha SOBE da pedra para a mão dele, no MESMO plano (regra 102), sempre de face (101); rosto em paz, sem dor ———
    _cena = '16 pega a cruz'; _foco = ['homem']; _alt = 0.40;
    tarde();
    const al = [PX - 0.22, 1.05, 0];
    camMove(t, 44.95, 47.30, pos(al, 4, 4.6, 0.3), pos(al, 2, 4.3, 0.25), al, al, 36);
    const kA = ease(t, 45.0, 45.32), kL = ease(t, 45.4, 45.95);
    pessoa('homem', PX, 0, { e: t < 46.3 ? 'serenoN' : 'alegre', blink: B(t, 61), look: lerp(-0.5, 0.4, ease(t, 46.35, 46.75)), ...SOLTO_O }, L);
    // a mão: do braço solto até o punho da cruzinha (kA), depois sobe com ela até o lado do peito (kL)
    const Hold = [92, 532], [u0, v0] = bracoPos(SOLTO_O, -1).mao, [ug, vg] = uvVis('homem', GRIP_PED);
    const u = kL > 0 ? lerp(ug, Hold[0], kL) : lerp(u0, ug, kA), v = kL > 0 ? lerp(vg, Hold[1], kL) : lerp(v0, vg, kA);
    Object.assign(_pose.homem.arms, ikRamo(-1, u, v, 1)); pessoa('homem', PX, 0, { e: t < 46.3 ? 'serenoN' : 'alegre', blink: B(t, 61), look: lerp(-0.5, 0.4, ease(t, 46.35, 46.75)), ...SOLTO_O, ...ikRamo(-1, u, v, 1) }, L);
    const naMao = kL > 0.001, c = cruzinha('homem', -1, naMao ? kL : 0), [hu, hv] = bracoPos(_pose.homem.arms, -1).mao;
    _pega = { nome: 'cruzinha', obj: CRUZP, dono: 'homem', lado: -1, naMao, tocando: kA > 0.999, mao: poseCartao('homem', hu, hv), grip: c.grip, barra: c.barra };
    _inteiros = [['cruzinha', [CRUZP]]];
  } else if (t < 50.90) {
    // ——— 17 · "e vem', porque tentar salvar a própria vida a qualquer custo": câmera FIXA; Jesus na frente e o homem ATRÁS dele, olhando para ele, com a cruzinha na mão
    //      esquerda; os dois andam da ESQUERDA para a DIREITA (regras 38/104), cada um cruzando ≥ 1/3 da largura com ≥ 25% da altura; depois param ———
    _cena = '17 segue'; _foco = ['homem', 'jesus']; _alt = 0.25; _dirKey = 'segue';
    tarde();
    camAt([PX + 1.92, 1.45, 9.3], [PX + 1.92, 0.95, 0], 40);   // [077 revisão] a cruzinha a ≥ 5% da borda no 1º quadro
    const kw = clamp((t - 47.45) / 1.7), anda = t > 47.45 && t < 49.15, pa = ph => anda ? passo(t, 6.5, ph) : {};
    const xh = PX + 0.8 + 1.35 * (TESTE === 'partidaCurta' ? 0.3 * kw : kw), xj = PX + 1.8 + 1.35 * kw;
    pessoa('jesus', xj, 0, { e: 'calmo', blink: B(t, 1), look: lerp(0.3, -0.5, ease(t, 49.3, 49.7)), ...SOLTO_O, ...pa(1.3) }, L);
    pessoa('homem', xh, 0, { e: 'alegre', blink: B(t, 61), look: 0.5, ...SOLTO_O, ...pa(0), ...ikRamo(-1, 92, 532, 1) }, L);
    const c = cruzinha('homem', -1, 1), [hu, hv] = bracoPos(_pose.homem.arms, -1).mao;
    _pega = { nome: 'cruzinha', obj: CRUZP, dono: 'homem', lado: -1, naMao: true, mao: poseCartao('homem', hu, hv), grip: c.grip, barra: c.barra };
    const xs = k2 => { const P = cards[k2].m.position; return proj(P.x, P.y + 0.9, P.z)[0]; };
    _partida = { homem: xs('homem'), jesus: xs('jesus') };
  } else if (t < 53.80) {
    // ——— 18 · "pode ser justamente o jeito de perder ela.": a METÁFORA (moldura dourada, tom de lembrança): o RICO abraça o saco cheio de moedas, olhando para os lados
    //      (salvar a qualquer custo); em "perder" (52,64) o saco MURCHA nos braços dele e ele leva um choque (sem sorriso) ———
    _cena = '18 abraca o saco'; _foco = ['rico']; _alt = 0.40;
    L = ambiente(AMB.lembra); scene.fog.near = 40; scene.fog.far = 160;
    const al = [RICO_A[0], 1.32, RICO_A[1]];
    camMove(t, 50.90, 53.80, pos(al, -6, 3.2, 0.08), pos(al, -4, 2.9, 0.06), al, al, 34);
    const ouro = mixc(L, '#f0cf90', 0.45), mu = ease(t, 52.55, 53.0);
    pessoa('rico', RICO_A[0], RICO_A[1], { e: t < 52.6 ? 'medo' : 'choque', blink: B(t, 71), look: t < 52.4 ? 0.55 * Math.sin((t - 50.9) * 2.6) : 0, sacoAbraco: 1 - 0.62 * mu, ...ABRACA }, ouro);
    moldura(TESTE !== 'semMoldura');
  } else if (t < 57.70) {
    // ——— 19 · "e o mais doido é ele perguntando, quase como um soco calmo:": de volta ao rosto de Jesus (sem moldura), de perto (≥ 40%), sério e calmo;
    //      em "perguntando" (54,96) a palma para cima estendida para a lente ———
    _cena = '19 soco calmo'; _foco = ['jesus']; _alt = 0.40;
    tarde();
    const al = [JP[0], 1.36, JP[1]];
    camMove(t, 53.80, 57.70, pos(al, 6, 3.3, 0.05), pos(al, 4, 2.95, 0.04), al, al, 34);
    praca(LB, { luz: L, base: { e: 'serenoN' }, p: { jesus: { e: fala2(55.6, 57.6), blink: B(t, 1), look: 0.15, ...gesto(TU_D, ease(t, 54.6, 55.0)) } } });
    if (t > 55.6) _falam.push('jesus');
  } else if (t < 59.62) {
    // ——— 20 · "'que adianta ganhar o mundo inteiro": a METÁFORA (moldura): o rico atrás do balcão de pedra tira moedas do MONTE e põe no SACO, que vai enchendo;
    //      o monte e o saco inteiros no quadro (regra 65); o saco ≥ 10% da altura ———
    _cena = '20 ganhar o mundo'; _foco = ['rico']; _alt = 0.25;
    L = ambiente(AMB.lembra); scene.fog.near = 40; scene.fog.far = 160;
    const al = [RX + 0.2, 1.12, 0.25];
    camMove(t, 57.70, 59.62, pos(al, 10, 3.7, 0.22), pos(al, 8, 3.5, 0.2), al, al, 38);
    const ouro = mixc(L, '#f0cf90', 0.45);
    pessoa('rico', RICO[0], RICO[1], { e: 'alegre', blink: B(t, 71), look: 0.2, ...SOLTO_O }, ouro);
    // as idas da mão: monte → saco, 4 vezes (0,45 s cada); a moeda vai NA MÃO (no raio da câmera pela mão)
    const SP = V3(BALC[0] + 0.42, BALC_H, BALC[1] + 0.02), nIdas = 4, T0 = 57.8, per = 0.45, i = Math.min(nIdas - 1, Math.max(0, Math.floor((t - T0) / per))), f = clamp((t - T0 - i * per) / per);
    const cheio = 0.55 + 0.45 * clamp((t - T0) / (nIdas * per));
    const bocaS = V3(SP.x, BALC_H + SACO_BASE, SP.z); saco(bocaS, cheio, 'apoiado', ouro); _inteiros = [['monte de moedas', [MONTE]], ['saco', [SACO_CAIXA]]]; _obj = ['saco', [SACO_CAIXA]]; _objMin = 0.10;
    const nFora = t < T0 ? 0 : Math.min(nIdas, i + (f > 0.25 ? 1 : 0)); for (let j = 0; j < nFora * 3; j++) MOEDAS[NM - 1 - j].visible = false;   // cada ida leva um punhado de 3
    const topo = MONTE.localToWorld(V3(0, 0.08 - 0.01 * nFora, 0)), boca = bocaS.clone();
    const P = f < 0.25 ? topo.clone() : f < 0.75 ? topo.clone().lerp(boca, sm((f - 0.25) / 0.5)).add(V3(0, 0.05 * Math.sin(Math.PI * (f - 0.25) / 0.5), 0)) : boca.clone();
    if (t < T0) P.copy(topo);
    const [u, v] = uvVis('rico', P); Object.assign(_pose.rico.arms, ikRamo(1, u, v - 14, 1)); pessoa('rico', RICO[0], RICO[1], { e: 'alegre', blink: B(t, 71), look: 0.2, ...SOLTO_O, ...ikRamo(1, u, v - 14, 1) }, ouro);
    if (t >= T0 && f >= 0.25 && f < 0.9) { MOEDA_MAO.visible = true; MOEDA_MAO.position.copy(P).add(V3(0, 0.02, 0)); MOEDA_MAO.rotation.set(1.2, 0, 0); }
    moldura(TESTE !== 'semMoldura');
  } else if (t < 61.50) {
    // ——— 21 · "e se perder por dentro?'": mais perto, de outro lado (moldura); ele ERGUE o saco pela boca e o saco MURCHA, vazio, pendurado na mão (perder, 60,00);
    //      o rosto passa a espanto e tristeza; em "por dentro" a outra mão vai ao peito ———
    _cena = '21 perder por dentro'; _foco = ['rico']; _alt = 0.40;
    L = ambiente(AMB.lembra); scene.fog.near = 40; scene.fog.far = 160;
    const al = [RX + 0.2, 1.15, 0.1];
    camMove(t, 59.62, 61.50, pos(al, -12, 4.3, 0.1), pos(al, -10, 4.05, 0.08), al, al, 34);
    const ouro = mixc(L, '#f0cf90', 0.45);
    for (let j = 0; j < 12; j++) MOEDAS[NM - 1 - j].visible = false;
    const SP = V3(BALC[0] + 0.42, BALC_H, BALC[1] + 0.02), kU = ease(t, 59.72, 60.12), vaz = ease(t, 59.9, 60.35);
    const e = t < 59.66 ? 'alegre' : t < 60.7 ? 'perplexo' : 'sad';
    pessoa('rico', RICO[0], RICO[1], { e, blink: B(t, 71), look: 0.25, ...SOLTO_O }, ouro);
    const boca0 = V3(SP.x, BALC_H + SACO_BASE, SP.z), [ub, vb] = uvVis('rico', boca0), Hold = [565, 322];   // [077] ACIMA da boca do saco no balcão (o saco SOBE)
    const u = lerp(ub, Hold[0], kU), v = lerp(vb - 14, Hold[1], kU), pE = flexiona(SOLTO_O, PEITO_R, ease(t, 60.45, 60.85));   // [077 revisão] a mão ALTA no peito (≥ 2/3 do cinto ao queixo), nunca na barriga
    pessoa('rico', RICO[0], RICO[1], { e, blink: B(t, 71), look: 0.25, armL: pE.armL, bendL: pE.bendL, ...ikRamo(1, u, v, 1) }, ouro);
    const [hu, hv] = bracoPos(_pose.rico.arms, 1).mao, Hw = poseCartao('rico', hu, hv), kk = 1 - vaz;
    const d0 = cam.position.distanceTo(boca0), dS = lerp(d0, cam.position.distanceTo(Hw) - 1.05, kU), Pm = kU > 0 ? noRaio(Hw, dS) : boca0.clone();   // [077 revisão] erguido, o saco fica À FRENTE do balcão (inteiro à vista; as moedas caem pela frente e saem do quadro por baixo)   // a boca do saco SEMPRE na mão (no raio da câmera pela mão)
    const balanca = 0.16 * Math.sin((t - 59.9) * 9) * Math.exp(-(t - 59.9) * 1.6) * (t > 59.9 ? 1 : 0);   // o pano vazio balança, mole, na mão
    const sc = saco(Pm, kk, kU > 0.04 ? 'pendurado' : 'apoiado', ouro, balanca, dS / d0); _inteiros = [['monte de moedas', [MONTE]], ['saco', [SACO_CAIXA]]]; _obj = ['saco', [SACO_CAIXA]]; _objMin = 0.10;
    moedasCaem(t, sc.fundo, 59.9, 0.45);   // [077 revisão] as moedas CAEM pelo fundo do saco, para trás do balcão (saem do quadro)
    moldura(TESTE !== 'semMoldura');
  } else if (t < 64.60) {
    // ——— 22 · "no fim, ficou aquele silêncio pesado de quem entendeu": de volta à encosta (sem moldura): os discípulos quietos, de cabeça baixa, rostos sérios;
    //      em "entendeu" (64,16) Pedro ergue o rosto ———
    _cena = '22 silencio'; _foco = ['pedro']; _alt = 0.25;
    tarde();
    camMove(t, 61.50, 64.60, [0.35, 1.75, 6.8], [0.35, 1.72, 6.4], [0.35, 1.2, -0.2], [0.35, 1.2, -0.2], 38);
    praca(LA, { luz: L, base: { e: 'serenoN', queixo: 0.35, look: -0.3 }, p: { pedro: { e: 'serenoN', blink: B(t, 13), look: -0.3, queixo: 0.35 * (1 - ease(t, 63.75, 64.15)), ergue: 0.3 * ease(t, 63.95, 64.4) } } });
  } else if (t < 68.10) {
    // ——— 23 · "que seguir Jesus não era sobre fama ou segurança,": Jesus e Pedro (≥ 25%); Jesus estende a mão para ele, palma para cima ("vem");
    //      Pedro olha para Jesus e assente devagar em "não era" ———
    _cena = '23 seguir jesus'; _foco = ['jesus', 'pedro']; _alt = 0.25;
    tarde();
    const al = [(JP[0] + LA.pedro[0]) / 2, 1.3, (JP[1] + LA.pedro[1]) / 2];
    camMove(t, 64.60, 68.10, pos(al, 4, 6.2, 0.15), pos(al, 2, 5.8, 0.12), al, al, 38);
    praca(LA, { luz: L, base: { e: 'serenoN', look: -0.4 }, p: { jesus: { e: 'calmo', blink: B(t, 1), look: 0.5, ...gesto(TU_D, ease(t, 64.75, 65.15)) },
      pedro: { e: 'serenoN', blink: B(t, 13), look: -0.6, ergue: 0.3 * (1 - ease(t, 64.7, 65.1)), aceno: 10 * pulso(t, 65.75, 0.8) } } });
  } else {
    // ——— 24 · "era sobre uma escolha diária que mexe com tudo.": de novo no caminho, ao entardecer, câmera FIXA de outro ângulo: Jesus na frente e o homem com a
    //      cruzinha atrás, andando da ESQUERDA para a DIREITA (a mesma direção do 17, regra 104); depois param e Jesus olha para trás ———
    _cena = '24 escolha diaria'; _foco = ['homem', 'jesus']; _alt = 0.25; _dirKey = 'segue';
    tarde();
    camAt([PX + 5.95, 1.15, 9.2], [PX + 5.95, 1.0, 0], 40);
    const kw = clamp((t - 68.3) / 1.7), anda = t > 68.3 && t < 70.0, pa = ph => anda ? passo(t, 6.5, ph) : {}, sg = TESTE === 'dirInvertida' ? -1 : 1;
    const xh = PX + 5.95 + sg * (-1.06 + 1.35 * kw), xj = PX + 5.95 + sg * (-0.06 + 1.35 * kw);
    pessoa('jesus', xj, 0, { e: 'calmo', blink: B(t, 1), look: lerp(0.3, -0.5, ease(t, 70.15, 70.55)), ...SOLTO_O, ...pa(1.3) }, L);
    pessoa('homem', xh, 0, { e: 'alegre', blink: B(t, 61), look: 0.5, ...SOLTO_O, ...pa(0), ...ikRamo(-1, 92, 532, 1) }, L);
    const c = cruzinha('homem', -1, 1), [hu, hv] = bracoPos(_pose.homem.arms, -1).mao;
    _pega = { nome: 'cruzinha', obj: CRUZP, dono: 'homem', lado: -1, naMao: true, mao: poseCartao('homem', hu, hv), grip: c.grip, barra: c.barra };
    const xs = k2 => { const P = cards[k2].m.position; return proj(P.x, P.y + 0.9, P.z)[0]; };
    _partida = { homem: xs('homem'), jesus: xs('jesus') };
  }

  if (TESTE) testeQuebra(TESTE, t);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra da AUDIT (node scratchpad/077/audit-teste.mjs historias/077-lucas9-confissao <teste> <a> <b>)
function testeQuebra(T, t) {
  if (T === 'cortado' && _cena.startsWith('07')) { cards.jesus.m.position.x -= 1.2; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && _cena.startsWith('09')) _foco = [];
  if (T === 'antebracoX' && _cena.startsWith('07') && _pose.jesus) Object.assign(_pose.jesus.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'cruzBorda' && _cena.startsWith('13')) { cam.rotateY(Math.atan(0.95 * Math.tan(cam.fov * Math.PI / 360) * W / H) * (proj(...CRUZ)[0] > 0 ? -1 : 1)); cam.updateMatrixWorld(); }
  if (T === 'pegaCorte' && _pega && _cena.startsWith('16')) _pega.naMao = true;
  if (T === 'maoLonge' && _pega && _cena.startsWith('17')) _pega.mao.x += 0.3;
  if (T === 'cruzAresta' && _cena.startsWith('16')) { CRUZP.rotation.y += 1.25; CRUZP.updateMatrixWorld(); }
  if (T === 'colunaSolta' && _cena.startsWith('01')) CIL_J.G.position.y = 5.6;
  if (T === 'colunaSemPoca' && _cena.startsWith('01')) POCA_J.visible = false;
  if (T === 'cruzFrente' && _pega && _cena.startsWith('17')) { const b = bracoPos(_pose.homem.arms, -1), Q = poseCartao('homem', b.cot[0], b.cot[1]); CRUZP.position.copy(noRaio(Q, cam.position.distanceTo(Q) - 0.1)); CRUZP.updateMatrixWorld(); }
  if (T === 'cruzOmbro' && _pega && _cena.startsWith('17')) { const Q = poseCartao('homem', 300, 560); _pega.barra = [Q.clone().add(V3(-0.15, 0, 0)), Q.clone().add(V3(0.15, 0, 0))]; }
  if (T === 'cruzDor' && _cena.startsWith('17') && _pose.homem) _pose.homem.e = 'chora';
  if (T === 'figMeio' && _cena.startsWith('07') && _pose.jesus) { const m = cards.jesus.m; const P = m.position.clone().add(m.position.clone().sub(cam.position).setY(0).normalize()).addScaledVector(camR(), 0.32); pessoa('d5', P.x, P.z, { e: 'serenoN' }, '#ffffff'); }
  if (T === 'pedroFirme' && _cena.startsWith('09') && _pose.pedro) _pose.pedro.e = 'falaFirme';
  if (T === 'palmaVertical' && _cena.startsWith('04') && _pose.andre && _falam.includes('andre')) _pose.andre.palmas = 'e';
  if (T === 'sorriSofre' && _cena.startsWith('12') && _pose.jesus) _pose.jesus.e = 'alegre';
  if (T === 'brilhoCorte' && _cena.startsWith('18')) { skyMat.uniforms.top.value.set('#ffffff'); skyMat.uniforms.hor.value.set('#ffffff'); MOLDURA.visible = false; cards.rico.m.visible = false; }
  if (T === 'brilho' && _cena.startsWith('13')) { hemi.intensity *= 1 + 4 * ease(t, 39.0, 39.3); key.intensity *= 1 + 4 * ease(t, 39.0, 39.3); }
  if (T === 'fala' && _cena.startsWith('12') && _pose.jesus) _falaErr.push('fala(falaTriste ↔ calmo)');
  if (T === 'quadril' && _cena.startsWith('19') && _pose.jesus) Object.assign(_pose.jesus.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && _cena.startsWith('19') && _pose.jesus && t > 55.2) { const Pp = _pose.jesus.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && _cena.startsWith('09') && _pose.pedro && Math.abs(t - 26.28) < 0.05) _pose.pedro.blink = true;
  if (T === 'cabecaFora' && _cena.startsWith('22')) camAt([0.35, 0.75, 3.0], [0.35, 0.55, -1], 40, false);
  if (T === 'troncoCabeca' && _cena.startsWith('17') && cards.jesus.m.visible) { if (!window._troncoTeste) { window._troncoTeste = { g: new THREE.Group(), tipo: 'tronco de teste', troncos: [[V3(), V3(), 0.2]] }; scene.add(window._troncoTeste.g); CENARIO.push(window._troncoTeste); }
    const F = rostoCartao('jesus'), d = F.clone().sub(cam.position).setY(0).normalize().multiplyScalar(6), A = F.clone().add(d); window._troncoTeste.troncos[0][0].set(A.x, 0, A.z); window._troncoTeste.troncos[0][1].set(A.x, 2.6, A.z); }
  if (T === 'cruzMargem' && _cena.startsWith('17')) { cam.rotateY(-0.12); cam.updateMatrixWorld(); }
  if (T === 'maosDadas' && _cena.startsWith('06') && _maos.tiago && _maos.andre) _maos.tiago[0] = _maos.andre[0].clone().add(V3(0.05, 0.25, 0));
  if (T === 'objPequeno' && _cena.startsWith('20')) { SACO.scale.setScalar(0.25); SACO.updateMatrixWorld(); }
  if (T === 'sacoCortado' && _cena.startsWith('21')) { cam.rotateY(-0.22); cam.updateMatrixWorld(); }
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