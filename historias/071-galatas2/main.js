// 071 · Gálatas 2 — "justificados pela fé" (narração 068_galatas-2-justificados.mp3, 60,00 s; a última palavra termina em 60,08) — estilo Cartoon 3D.
// Sem texto, letras ou números (a LEI é um rolo FECHADO, com cordão, sem escrita). Sem violência: a cruz só aparece VAZIA, em silhueta, num morro distante.
// "Cristo vive em mim" = luz quente ATRÁS do peito de Paulo (regra 13), nunca um disco (regra 28). Deus só como luz (coluna que desce de fora do quadro).
// Ensino em quadros concretos: o "certinho" põe pedrinhas (o esforço) no prato de uma balança cujo outro prato tem o bloco escuro da "conta":
// ela nunca sai do lugar. Paulo deita o rolo da lei, larga a balança, faz tendas (o ofício dele), recebe a luz de Jesus e larga as pedrinhas.
// Lugares: a praça da Galácia (x = −200; o grupo, a balança em BX = −193 e a tenda em TX = −207) e o monte do fim de tarde (x = 200).
// Base: 066-corintios11 (pessoa, ik/ikOut/ikFora/reta, misturaPose, fio, coluna, glowPeito, auditoria) + regras de 068 (balão, coluna a 15% da borda, partida)
// e de 069 (objeto pela mão, objeto solto, salto do _dar, cotovelo). Casos que PRECISAM falhar: testeQuebra() no fim (?teste=…).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 60.80;   // áudio (60,00) + respiro de 0,8 s do render.sh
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
for (let i = 0; i < 20; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [-200, 200][i % 2];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 4 | 0) - 2) * 45 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}
// a lua (só aparece nas noites; acesa desde o início do plano)
const LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.2, 32), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), -14, 24, -130, 0);
const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function palmeira(x, z, h, y0 = 0) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function oliveira(x, z, s = 1) {
  add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, 0.8 * s, z, 0.025).rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), x + dx * s, dy * s, z, 0.03).scale.set(1.2, 0.8, 1);
}
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor, y0 = 0) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
}
const barro = textura('#e2c89a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);

//==POOLS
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
// ——— personagens ———
const ELENCO = {
  // Paulo com as cores da série (046/053/059/066)
  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  // o "certinho": manto claro de borda azul (franjas), o rolo da lei sempre na mão direita
  certinho: { pele: '#e0b088', manto: '#ece4cc', barra: '#2a4a8a', faixa: '#2a4a8a', cabelo: '#3a2a1c', estilo: 'curto', barba: '#3a2a1c' },
  // os gálatas que ouvem
  galA: { pele: '#c99a72', manto: '#6a8a4a', faixa: '#3a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  galB: { pele: '#e0b48c', manto: '#c0604a', barra: '#f2d8a0', faixa: '#7a3a2a', cabelo: '#4a2a1a', estilo: 'longo', capuz: '#f0d8a8', cilios: true },
  galC: { pele: '#d9a87e', manto: '#5a7aa8', faixa: '#3a4a6a', cabelo: '#c8c4bc', estilo: 'careca', barba: '#d8d4cc', rugas: true },
};
const HD = { paulo: 2.4, jesus: 2.2, certinho: 2.2, galA: 1.6, galB: 1.6, galC: 1.6 };

// ——— A PRAÇA DA GALÁCIA (x = PX): chão de pedra, casas, palmeiras. Três cantos: o GRUPO (Paulo e os gálatas, em PX),
//     a BALANÇA (em BX = PX + 7) e a TENDA (em TX = PX − 7) ———
let BANCO_M = null, PILAR_M = null;
const PX = -200, BX = PX + 7, BZ = -0.5, TX = PX - 7, TZ = -0.9;
const PAU = [PX - 0.6, 0.3];                                   // onde Paulo fala com os gálatas
const GAL = { galA: [PX + 0.65, -0.3], galB: [PX + 1.25, -0.3], galC: [PX + 1.85, -0.3] };
const BANCO = [PX + 3.6, 0.68, 0.7, 0.66, 0.36];               // pedestal de pedra (x, z, largura, altura, fundo), num canto da praça só dele: Paulo fica logo atrás
const CERT = [BX + 1.15, BZ + 0.3];                            // o certinho, à direita da balança
{
  const piso = textura('#d8c4a0', g => { g.strokeStyle = 'rgba(120,90,60,.35)'; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
    for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '150,120,80'},${.05 + rnd(i * 3) * .08})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 13) * 512, 6 + rnd(i) * 18, 4 + rnd(i + 1) * 10); } }, 10);
  add(scene, new THREE.Mesh(box(60, 0.06, 40), toon('#ffffff', { map: piso })), PX, 0, -6, 0);
  // casas do fundo (z −7 a −9), palmeiras e oliveiras
  for (const [dx, dz, w, h, cor] of [[-11, -8, 4, 4.6, '#e6cfa6'], [-6.5, -9, 4.4, 5.6, '#e2c69a'], [-2, -8.2, 3.6, 4.4, '#ead6b0'], [2.5, -9.2, 4.6, 6.0, '#e6cfa6'], [7, -8, 4, 4.8, '#e2c69a'], [11.5, -9, 4.2, 5.2, '#ead6b0']]) casa(PX + dx, dz, w, h, 3, cor);
  palmeira(PX - 4.2, -6.4, 5.8); palmeira(PX + 4.6, -6.2, 6.2); palmeira(PX + 10.2, -6.6, 5.4); oliveira(PX - 9.2, -5.8, 1.2); oliveira(PX + 1.6, -6.2, 1.1);
  for (const dx of [-12, -3.2, 3.4, 12]) arbusto(PX + dx, -5.2, 1.3);
  // o banco de pedra (onde Paulo deixa o rolo da lei)
  BANCO_M = add(scene, new THREE.Mesh(box(BANCO[2], BANCO[3], BANCO[4]), toon('#c4a888')), BANCO[0], BANCO[3] / 2, BANCO[1], 0.03);
}
const BANCO_BOX = new THREE.Box3(V3(BANCO[0] - BANCO[2] / 2, 0, BANCO[1] - BANCO[4] / 2), V3(BANCO[0] + BANCO[2] / 2, BANCO[3], BANCO[1] + BANCO[4] / 2));

// ——— A BALANÇA: poste, travessão que gira em z (θ > 0 = o lado ESQUERDO desce), dois pratos pendurados por três hastes.
//     No prato esquerdo, o bloco escuro (a "conta"); no direito, as pedrinhas do esforço (e, no fim, o rolo da lei). Sem número, sem letra. ———
const PIV = 1.38, BRACO = 0.72, PEND = 0.56;
const madeira = toon('#8a5a34'), bronze = toon('#c8963a');
const BAL = { trav: new THREE.Group(), pratos: [new THREE.Group(), new THREE.Group()], fixo: [] };
{
  BAL.fixo.push(add(scene, new THREE.Mesh(box(0.7, 0.12, 0.5), toon('#9a8468')), BX, 0.06, BZ, 0.03));
  BAL.fixo.push(add(scene, new THREE.Mesh(cil(0.05, 0.065, PIV, 12), madeira), BX, PIV / 2 + 0.1, BZ, 0.025));
  add(scene, new THREE.Mesh(esfera(0.075, 14, 10), bronze), BX, PIV + 0.1, BZ, 0.02);
  scene.add(BAL.trav); BAL.trav.position.set(BX, PIV, BZ);
  add(BAL.trav, new THREE.Mesh(box(2 * BRACO + 0.08, 0.06, 0.07), madeira), 0, 0, 0, 0.022);
  for (const s of [-1, 1]) add(BAL.trav, new THREE.Mesh(esfera(0.04, 10, 8), bronze), s * BRACO, 0, 0, 0.015);
  for (const P of BAL.pratos) { scene.add(P);
    add(P, new THREE.Mesh(cil(0.24, 0.17, 0.06, 24), bronze), 0, -PEND, 0, 0.018);
    for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + 0.5, x = Math.cos(a) * 0.2, z = Math.sin(a) * 0.2, L = Math.hypot(x, PEND - 0.03, z);
      const h = new THREE.Mesh(cil(0.007, 0.007, L, 5), toon('#6a5030')); h.position.set(x / 2, -(PEND - 0.03) / 2, z / 2); P.add(h);
      h.quaternion.setFromUnitVectors(V3(0, 1, 0), V3(-x, PEND - 0.03, -z).normalize()); } }
  // a conta: bloco escuro e pesado no prato esquerdo
  add(BAL.pratos[0], new THREE.Mesh(box(0.3, 0.24, 0.26), toon('#4a3a4a')), 0, -PEND + 0.15, 0, 0.022);
}
const OFF_PEDRA = [[-0.09, 0.055, 0.05], [0.09, 0.055, 0.03], [0.0, 0.055, -0.08], [-0.03, 0.13, 0.01], [0.06, 0.13, -0.03], [0.0, 0.2, 0.0]];
const PEDRAS = OFF_PEDRA.map((o, i) => { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.055, 0), pedraMat[i % 4]), 0, 0, 0, 0.012); m.scale.set(1.15, 0.8, 1); return m; });
// o cesto de pedrinhas, num pilar de pedra à frente e à esquerda do certinho
const CESTO = [BX + 0.92, 0.74, BZ + 0.78];
{
  PILAR_M = add(scene, new THREE.Mesh(box(0.3, CESTO[1] - 0.08, 0.3), toon('#b89c7a')), CESTO[0], (CESTO[1] - 0.08) / 2, CESTO[2], 0.025);
  add(scene, new THREE.Mesh(cil(0.16, 0.12, 0.12, 16), toon('#a8783a')), CESTO[0], CESTO[1] - 0.02, CESTO[2], 0.018);
  for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.045, 0), pedraMat[i % 4]), CESTO[0] + (i - 2) * 0.05, CESTO[1] + 0.05 + (i % 2) * 0.015, CESTO[2] + (i % 3 - 1) * 0.04, 0.01);
}
const PILAR_BOX = new THREE.Box3(V3(CESTO[0] - 0.17, 0, CESTO[2] - 0.17), V3(CESTO[0] + 0.17, CESTO[1] + 0.05, CESTO[2] + 0.17));
// θ do travessão: o lado da conta (esquerdo) sempre embaixo
let _theta = 0.2;
function balanca(th) { _theta = th; BAL.trav.rotation.z = th; BAL.trav.updateMatrixWorld(true);
  for (const [i, s] of [[0, -1], [1, 1]]) { const P = BAL.pratos[i]; P.position.set(BX + s * BRACO * Math.cos(th), PIV + s * BRACO * Math.sin(th), BZ); P.updateMatrixWorld(true); } }
const pratoD = () => BAL.pratos[1].localToWorld(V3(0, -PEND + 0.03, 0));
const noPrato = i => BAL.pratos[1].localToWorld(V3(...OFF_PEDRA[i]).add(V3(0, -PEND, 0)));

// ——— o ROLO DA LEI: fechado, com cordão e as duas pontas de madeira (sem escrita) ———
function fazRolo() { const g = new THREE.Group(); scene.add(g);
  const c = add(g, new THREE.Mesh(cil(0.05, 0.05, 0.34, 16), toon('#fff4dc')), 0, 0, 0, 0.014); c.rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) { const p = add(g, new THREE.Mesh(cil(0.022, 0.022, 0.08, 10), toon('#6a4228')), s * 0.2, 0, 0, 0.01); p.rotation.z = Math.PI / 2;
    add(g, new THREE.Mesh(esfera(0.03, 10, 8), toon('#6a4228')), s * 0.245, 0, 0, 0.01); }
  const f = add(g, new THREE.Mesh(cil(0.054, 0.054, 0.035, 16), toon('#7a2a3a')), 0, 0, 0, 0.008); f.rotation.z = Math.PI / 2;
  return g; }
const ROLO = fazRolo();
// o rolo voltado para a câmera (comprido na horizontal da tela), com inclinação ang
function poeRolo(P, ang = 0) { ROLO.visible = true; ROLO.position.copy(P); ROLO.rotation.set(0, Math.atan2(cam.position.x - P.x, cam.position.z - P.z), ang, 'YXZ'); ROLO.updateMatrixWorld(true); }
const pontaRolo = s => ROLO.localToWorld(V3(s * 0.15, -0.01, 0));

// ——— A TENDA (oficio de Paulo): prisma triangular de pano listrado; a corda vai do alto da frente à mão de Paulo ———
const TENDA = new THREE.Group(); scene.add(TENDA); TENDA.position.set(TX, 0, TZ); TENDA.rotation.y = 0.6;   // a frente vira para a direita (3/4): lado e entrada à vista
{
  const pano = textura('#d8b07a', g => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(150,80,40,.55)' : 'rgba(255,240,210,.25)'; g.fillRect(i * 64, 0, 32, 512); } }, 1);
  const pr = add(TENDA, new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 2.2, 3, 1), toon('#ffffff', { map: pano })), 0, 0.5, 0, 0.03);
  pr.rotation.set(-Math.PI / 2, 0, 0);   // o vértice do triângulo para cima: base em y 0, cumeeira em 1,5
  const porta = new THREE.Shape([new THREE.Vector2(-0.42, 0.02), new THREE.Vector2(0.42, 0.02), new THREE.Vector2(0, 0.95)]);
  add(TENDA, new THREE.Mesh(new THREE.ShapeGeometry(porta), toon('#4a3020')), 0, 0, 1.105, 0);   // a entrada escura da tenda (lê como tenda, não pirâmide)
  add(TENDA, new THREE.Mesh(cil(0.03, 0.03, 1.7, 8), madeira), 0, 0.85, 1.12, 0.012);
}
const CORDA = add(scene, new THREE.Mesh(cil(0.022, 0.022, 1, 6), toon('#5a3a1a')), 0, 0, 0, 0);
function vara(m, A, Bp) { const d = Bp.clone().sub(A), L = d.length(); m.position.copy(A).addScaledVector(d, 0.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); m.visible = true; }

// ——— O MONTE (x = MX): o chão de capim do primeiro plano e, LONGE, o morro com a cruz VAZIA em silhueta (sem ninguém, sem violência) ———
const MX = 200, CRUZ_M = [];
{
  const capim = textura('#9aa860', g => { for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,230,160' : '80,100,40'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 8, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 10);
  add(scene, new THREE.Mesh(box(80, 0.06, 80), toon('#ffffff', { map: capim })), MX, 0, -20, 0);
  for (const [dx, dz, r, i] of [[-3.2, -2.5, 0.5, 1], [3.6, -3.4, 0.6, 2], [-5.5, -6, 0.8, 3], [5.2, 1.0, 0.45, 0]]) rocha(MX + dx, dz, r, i);
  for (const dx of [-2.4, 2.2, -4.6, 4.4]) arbusto(MX + dx, -1.6 - Math.abs(dx) * 0.3, 1.0);
  oliveira(MX - 6.5, -4.5, 1.3); oliveira(MX + 7, -5.5, 1.2);
  // o morro distante (z −46) e a cruz vazia no alto
  const morro = add(scene, new THREE.Mesh(esfera(16, 32, 16), toon('#8a7a52')), MX + 14, -9.4, -46, 0); morro.scale.set(1.3, 1, 0.6);
  const corC = toon('#3a2620');
  CRUZ_M.push(add(scene, new THREE.Mesh(box(0.42, 5.4, 0.42), corC), MX + 14, 6.6 + 2.7 - 0.3, -46, 0.06));
  CRUZ_M.push(add(scene, new THREE.Mesh(box(3.0, 0.38, 0.38), corC), MX + 14, 6.6 + 3.9, -46, 0.06));
  // morros de trás (mais claros, no horizonte)
  for (const [dx, r, sy, cor] of [[-22, 22, 0.35, '#b09a70'], [30, 26, 0.3, '#a89068']]) { const m = add(scene, new THREE.Mesh(esfera(r, 24, 12), toon(cor)), MX + dx, -2, -80, 0); m.scale.set(1.4, sy, 0.6); }
}
const CRUZ = [MX + 14, 8.5, -46];
// as nuvens do monte somem no fim de tarde (as lascas de nuvem cortadas na borda: revisão v72 · 7)
const NUVENS = scene.children.filter(o => o.isGroup && o.children[0] && o.children[0].material === nuvMat);
// [revisão v72 · 5] a luz de Jesus: uma conta DOURADA saturada com contorno (≥ 3% da altura), não uma mancha aditiva
const ORBE = add(scene, new THREE.Mesh(esfera(0.06, 16, 12), toon('#ffc21a', { emissive: new THREE.Color('#ff9a00'), emissiveIntensity: 0.6 })), 0, 0, 0, 0.012); ORBE.visible = false;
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
  if (p.blink && semPiscar(_t)) p = { ...p, blink: false };   // [071 revisão · 5] nunca piscar a ±0,3 s de uma palavra-chave
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0,
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };   // [064] campos da AUDIT de carinho/bebê
  _pose[k].blink = !!p.blink;
  Object.assign(_pose[k], { concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice) });   // [066] AUDIT de "receber"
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
const B = (t, s) => blinkAt(t, s);
// [revisão v63 · 12] troca de expressão SINCRONIZADA com uma piscada: olhos fechados por ±0,07 s em volta de T0 (a troca acontece com o olho fechado)
const troca = (t, T0, A, Bx) => ({ e: t < T0 ? A : Bx, blink: Math.abs(t - T0) < 0.07 });
// [regra 11 · AUDIT] fala(t,a,b,A,B): A e B com os MESMOS olhos e sobrancelhas; a lista diz os olhos de cada fala* — par errado vira ERRO na AUDIT
const OLHOS_FALA = { falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'confuso', falaMedo: 'medo', falaTriste: 'sad', falaFocus: 'focus', falaCorajoso: 'corajoso' };
let _falaErr = [];
const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) _falaErr.push(`fala(${A} ↔ ${B0})`); return (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B0; };
//==AMB
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}
// ——— câmera ———
let _alvo = V3(0, 0, 0);
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
//==UV
// ——— [066] mão até onde o ponto do mundo APARECE para a câmera, no plano do cartão (de 032 maoVis): [u, v] no espaço do DESENHO (sem o deslocamento do sentado).
//     O cartão precisa já estar posto (poe) e a câmera, pronta.
function uvVis(k, Wp, sd = 0) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), Q = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, Q); return [u, v - 150 * sd]; }
// [066 revisão 2] ponto do MUNDO onde as mãos de dois cartões se encontram NA TELA, ao alcance dos dois braços (≤ 228 do ombro no desenho):
//   procura na reta entre as mãos de partida, a partir do meio
function encontro(kA, sA, A0, kB, sB, B0, ls = [0.5, 0.45, 0.55, 0.4, 0.6, 0.35, 0.65, 0.3, 0.7, 0.25, 0.75, 0.2, 0.8, 0.15, 0.85]) {
  for (const l of ls) { const M = A0.clone().lerp(B0, l), a = uvVis(kA, M, 1), b = uvVis(kB, M, 1);
    if (Math.hypot(a[0] - OMBRO[sA], a[1] - 455) < 228 && Math.hypot(b[0] - OMBRO[sB], b[1] - 455) < 228 && a[1] > 455 && b[1] > 455) return { M, a, b, l }; }
  return null; }
// [066 revisão 2] a mão anda em LINHA RETA do alvo de A ao de B (o misturaPose passa pelo braço esticado quando o cotovelo troca de lado, e o objeto na mão "salta")
// [066 revisão 3] o cotovelo fica SEMPRE do mesmo lado (para fora), do primeiro ao último quadro, mesmo com a mão subindo perto do ombro: sem "<" no meio
const ikOut = (side, u, v) => { const r = [1, -1].map(q => ikRamo(side, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO, ...x }, side).cot[0] * side); return c[0] >= c[1] ? r[0] : r[1]; };
const reta = (A, B, k) => { k = clamp(k); const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR', a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao;
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; }
    Object.assign(o, ikOut(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k))); }
  const P = k > 0.5 ? B : A; for (const f of ['palmas', 'dedo', 'concha']) if (P[f]) o[f] = P[f]; return o; };
// altura na tela de um objeto DESENHADO no cartão (pão, cálice): da linha v0 à v1 do desenho, na coluna u (com o deslocamento da pose)
function altCartao(k, u, v0, v1) { const a = poseCartao(k, u, v0), b = poseCartao(k, u, v1); return Math.abs(proj(a.x, a.y, a.z)[1] - proj(b.x, b.y, b.z)[1]) / 2; }
// onde fica, no desenho, o pão e o cálice de uma pose (a mesma conta do toon2.js)
const maoDe = (P, sd) => bracoPos(_angPad(P), sd).mao;
// poses de pé (Paulo)
// [066] ik com o cotovelo para FORA e abaixo do ombro (mãos abertas à altura do peito: o ik() às vezes cruzava os braços em "X")
function ikFora(side, u, v) { const op = [1, -1].map(s => { const r = ikRamo(side, u, v, s), P = { ...SOLTO, ...r }, c = bracoPos(P, side).cot; return { r, sc: side * c[0] + (c[1] < 455 ? -999 : 0) }; }); return op.sort((a, b) => b.sc - a.sc)[0].r; }
const SOLTO_P = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const NAO_P = { armL: 0.3, bendL: -0.3, ...ik(1, 370, 520), palmas: 'd' };          // [regra 3] "não": a palma à frente do peito, cotovelo baixo
const OFERECE_P = { armL: 0.3, bendL: -0.3, ...ik(1, 480, 545), concha: 'd' };       // a mão direita em concha estendida para a mesa (a luz sai dela)
const ESPERA_P = { armL: 0.3, bendL: -0.3, ...ik(1, 505, 515), palmas: 'd' };        // "esperem": a palma aberta para o rico, na altura do peito
const ABRE_P = { ...ik(-1, 95, 545), ...ik(1, 505, 545), palmas: true };             // "vocês": as duas mãos abertas para a mesa
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = [];     // figurantes 3D (nenhum: os gálatas são cartões)
const OBST = [];    // [045/048] objetos sólidos: ninguém dentro do tampo (a cabeceira sob Jesus fica fora, de propósito)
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
function tampoNaFrente(P) { const C = cam.position, alvo = V3(P.x, 0.3, P.z), dir = alvo.clone().sub(C), len = dir.length();   // [066] as duas mesas (a da ceia e a de Corinto)
  return [].some(bx => { const hit = new THREE.Ray(C.clone(), dir.clone().normalize()).intersectBox(bx, V3()); return !!hit && C.distanceTo(hit) <= len; }); }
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
    const po = _pose[k] || {};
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
    if ((po.aj || 0) > 0.5 && dy < 1.2) res.caixas.push(`${k} AJOELHADO (${po.aj.toFixed(2)}) com câmera baixa: y − alvo.y = ${dy.toFixed(2)} < 1,2`);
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
  if (!_alto) for (const q of res.foco) if (!q.invisivel && q.yTopo < -0.2) res.caixas.push(`${q.k}: cabeça abaixo de 60% da altura (${((1 - q.yTopo) / 2 * 100).toFixed(0)}% de cima)`);
  // [066 revisão] objeto passado de mão em mão: em TODO quadro de 'desde' até a palavra ele tem UM dono que o segura (desenhado na mão) e não fica escondido atrás de outro cartão
  if (_dar && _dar.dono && _t >= _dar.desde && _t <= _dar.palavra + 0.2) { const d = _dar.dono, po = _pose[d] || {};
    if (!cards[d].m.visible || !po.segura) res.caixas.push(`dar: ${_dar.nome} sem dono neste quadro (${d} não segura)`);
    else { const quem = atrasDeCartao(_dar.obj.getWorldPosition(new THREE.Vector3()), vis.filter(([o]) => o !== d)); if (quem) res.caixas.push(`dar: ${_dar.nome} escondido atrás de ${quem}`); } }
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
  extraAudit(res, vis);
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
let _darAnt = null, _cotAnt = null;   // [066 revisão 3] lado do cotovelo de cada braço no quadro anterior   // [066 revisão 2] o objeto passado no quadro anterior (AUDIT de salto)


// ——— [071] estado próprio desta história (AUDIT) ———
let _pega = [], _repouso = new Set(), _voo = new Set(), _alto = false, _partida = null, _bals = [];
const BAL_W = 0.9, BAL_H = 0.7;
const camR = () => V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
const praCam = P => cam.position.clone().sub(P).setY(0).normalize();
OBST.push({ o: 'pedestal de pedra', m: BANCO_M }, { o: 'pilar do cesto', m: PILAR_M }, { o: 'poste da balança', x: BX, z: BZ, r: 0.3 }, { o: 'tenda', x: TX, z: TZ, r: 1.0 });
// alvo da mão sobre um ponto do MUNDO (onde ele aparece no plano do cartão), cotovelo sempre para fora (ikOut, regra 48). O cartão já precisa estar posto (poe).
const maoNo = (k, sd, Pw) => { const [u, v] = uvVis(k, Pw); return ikOut(sd, u, v); };
// ik com o cotovelo ABAIXO (mão na altura do ombro de outro: o ramo para fora levantava o cotovelo em "^")
const ikBaixo = (side, u, v) => { const r = [1, -1].map(q => ikRamo(side, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO, ...x }, side).cot[1]); return c[0] >= c[1] ? r[0] : r[1]; };
// reta() com o cotovelo ABAIXO o caminho todo (a mão de Jesus vai ao ombro de Paulo)
const retaBaixo = (A, B, k) => { k = clamp(k); const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR', a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao;
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; }
    Object.assign(o, ikBaixo(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k))); }
  return o; };
// [regra 48] ik com o ramo FIXO (cotovelo sempre do lado de fora do segmento ombro–mão): nunca troca de lado no meio do gesto
const ikS = (side, u, v) => ikRamo(side, u, v, side);
const maoS = (k, sd, Pw) => { const [u, v] = uvVis(k, Pw); return ikS(sd, u, v); };
const retaS = (A, B, k) => { k = clamp(k); const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR', a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao;
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; }
    Object.assign(o, ikS(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k))); }
  return o; };
const PB = [BANCO[0], 0.3];
const PF = [BX + 0.05, BZ + 1.0];   // (antigo: à frente da balança — virava canga; só o teste usa)
const PL = [BX - 1.45, BZ + 0.3];   // [revisão v72b] Paulo ao LADO da balança, junto do bloco, fora do alcance do travessão   // Paulo atrás do pedestal
// tamanho na tela de um objeto COMPRIDO (rolo deitado, pedrinhas espalhadas): a MAIOR dimensão da caixa projetada, em fração da altura do quadro
function altMax(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  return Math.max((Math.min(1, y1) - Math.max(-1, y0)) / 2, (Math.min(1, x1) - Math.max(-1, x0)) / 2 * W / H); }
const PEDRA_CLARA = toon('#dcd6c8');
// [revisão v72 · 5] palavras-chave: ninguém pisca a ±0,3 s delas (o pessoa() tira a piscada; a AUDIT confere)
const KW = [1.28, 2.96, 4.52, 5.60, 7.12, 7.60, 8.72, 9.04, 12.08, 14.48, 16.36, 19.24, 19.76, 21.76, 26.08, 30.32, 31.24, 37.52, 38.76, 41.20, 44.32, 47.76, 50.0, 54.88, 55.28, 57.92, 59.12];
function semPiscar(t) { return KW.some(w => Math.abs(t - w) < 0.3); }
// [revisão v72 · 1] a balança INTEIRA no quadro: a caixa projetada de cada objeto de _objBox fica a ≥ 5% das bordas
let _objBox = null;
function caixaTela(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return null; let x0 = 9, x1 = -9, y0 = 9, y1 = -9, atras = false;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z); if (p[2] > 1) atras = true; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  return { x0, x1, y0, y1, atras }; }
const BALANCA_OBJ = () => [...BAL.fixo, BAL.trav, ...BAL.pratos];
// aponta com o braço esquerdo NA DIREÇÃO de um ponto do mundo (a mão fica a 215 do ombro, no rumo do alvo visto no cartão)
function aponta(k, sd, Pw) { const [u, v] = uvVis(k, Pw), dx = u - OMBRO[sd], dv = v - 455, L = Math.hypot(dx, dv) || 1, o = sd < 0 ? { armR: 0.3, bendR: -0.3 } : { armL: 0.3, bendL: -0.3 };
  return { ...o, ...ikS(sd, OMBRO[sd] + dx / L * 215, 455 + dv / L * 215), [sd < 0 ? 'dedoE' : 'dedo']: true }; }
function apontaE(k, Pw) { const [u, v] = uvVis(k, Pw), dx = u - OMBRO[-1], dv = v - 455, L = Math.hypot(dx, dv) || 1; return { armR: 0.3, bendR: -0.3, ...ikS(-1, OMBRO[-1] + dx / L * 215, 455 + dv / L * 215), dedoE: true }; }
const segura = (nome, P, k, sd) => _pega.push({ nome, P: P.clone(), k, sd });
const AMB_DIA = { top: '#3a86e0', hor: '#a8d0f2', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' };
const AMB_TARDE = { top: '#4a6cc4', hor: '#ffb878', hs: '#ffe2c0', hg: '#7a5a48', hi: 2.0, kc: '#ffc890', ki: 1.7, luz: '#fff0e0', fog: '#f6c090', nuv: '#ffe0c0' };
// poses de pé
const PEITO_PD = { armL: 0.3, bendL: -0.3, ...ikOut(1, 335, 540) };             // mão direita no peito, abaixo da barba curta (regra 4)
const PEITO_PE = { armR: 0.3, bendR: -0.3, ...ikOut(-1, 265, 540) };            // mão esquerda no peito
const CONCHA_P = { ...ikOut(-1, 262, 548), ...ikOut(1, 338, 548), concha: true };   // receber: as duas mãos em concha à frente do peito
const PALMA_PD = { armL: 0.3, bendL: -0.3, ...ikOut(1, 485, 540), palmas: 'd' };     // a palma direita aberta para quem está à direita na tela
const PALMA_PE = { armR: 0.3, bendR: -0.3, ...ikOut(-1, 115, 540), palmas: 'e' };    // a palma esquerda aberta para a esquerda
const NAO_PP = { armL: 0.3, bendL: -0.3, ...ikOut(1, 370, 525), palmas: 'd' };       // [regra 3] "não": palma à frente do peito
const ABRE_PP = { ...ikOut(-1, 110, 535), ...ikOut(1, 490, 535), palmas: true };     // maravilha: as duas palmas abertas, na altura do peito
const CAJADO_P = { ...ikOut(-1, 208, 680), armR: 0.3, bendR: -0.3, cajado: true };  // andando com o cajado na mão esquerda, o cotovelo junto ao corpo (revisão v72 · 6)
const OFERECE_PD = { armL: 0.3, bendL: -0.3, ...ikBaixo(1, 490, 600), concha: 'd' };   // [revisão v72 · 2/3] palma PARA CIMA estendida a quem ouve, cotovelo baixo
// [revisão v72c · 1] palmas abertas SEM "X": cada mão do seu lado do corpo, cotovelo para fora e abaixo do ombro (ikFora), mãos ≥ 0,15 m uma da outra
const retaFora = (A, B, k) => { k = clamp(k); const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR', a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao;
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; }
    Object.assign(o, ikRamo(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k), ramoDe(pb, sd))); }   // o ramo da pose FINAL o caminho todo (o cotovelo não troca de lado)
  const P = k > 0.5 ? B : A; for (const f of ['palmas', 'dedo', 'concha']) if (P[f]) o[f] = P[f]; return o; };
const MARAVILHA = { ...ikS(-1, 70, 580), ...ikS(1, 530, 580), concha: true };   // cotovelos PARA FORA, logo abaixo do ombro; mãos bem separadas // [revisão v72 · 6] palmas para cima na altura do peito
const PT_CERT = [4.50, 5.60, 6.40, 7.15];                                         // as pedrinhas chegam ao prato nestas palavras: "justo", "cumpre", "faz", "certinho"
const BK = V3(CESTO[0], CESTO[1] + 0.07, CESTO[2]);
// as pedrinhas do certinho: cada uma sai do cesto NA MÃO esquerda dele e pousa no prato direito; devolve o alvo da mão (mundo)
function pedrasCert(t, ate = 9) {
  let alvo = BK.clone(), leva = null;
  PT_CERT.forEach((tp, i) => { if (i >= ate) return;
    if (t >= tp) { PEDRAS[i].visible = true; PEDRAS[i].position.copy(noPrato(i)); _repouso.add('pedra' + i); }
    else if (t >= tp - 0.42) { const k = sm((t - (tp - 0.42)) / 0.42), P = BK.clone().lerp(noPrato(i), k); P.y += 0.12 * Math.sin(Math.PI * k);
      PEDRAS[i].visible = true; PEDRAS[i].position.copy(P); alvo = P.clone().add(V3(0, -0.035, 0)); leva = i; }
    if (t >= tp && t < tp + 0.3) alvo = noPrato(i).add(V3(0, -0.035, 0)).lerp(BK, sm((t - tp) / 0.3)); });
  return { alvo, leva };
}
const thetaCert = t => 0.2 - PT_CERT.reduce((s, tp) => s + 0.03 * pulso(t, tp, 0.5), 0);   // cada pedrinha balança o travessão um tiquinho, e ele VOLTA
// as pedrinhas já no prato (depois do plano do certinho)
function pedrasNoPrato(n = 4) { for (let i = 0; i < n; i++) { PEDRAS[i].visible = true; PEDRAS[i].position.copy(noPrato(i)); _repouso.add('pedra' + i); } }
// o certinho com o rolo na mão direita, à frente do peito
function certinho(t, L, p, sdRolo = 1) {
  poe('certinho', CERT[0], CERT[1]);
  const R0 = { ...ikOut(1, 362, 560) }, pp = { e: 'calmo', blink: B(t, 7), look: -0.45, ...SOLTO_P, ...R0, ...p };
  pessoa('certinho', CERT[0], CERT[1], pp, L);
  const H = _maos.certinho[1], P = frente(H, 0.07).add(V3(0, 0.035, 0)); poeRolo(P, 0.35); segura('rolo', P.clone().add(V3(0, -0.035, 0)), 'certinho', 1);
}
function galatas(t, L, f = () => ({})) { for (const [k, [x, z]] of Object.entries(GAL)) { const o = f(k); if (o === null) continue; pessoa(k, x, z, { e: 'calmo', blink: B(t, x * 3), look: -0.55, ...SOLTO_P, ...o }, L); } }
const MP = [MX - 0.45, 0];   // Paulo no monte
const MJ = [MX + 0.22, 0.14];  // Jesus no monte (à frente de Paulo: quem toca fica na frente, lição 042)
const CITA = [
  [0.96, 1.76, ['paulo']],          // "Paulo chega"
  [9.04, 10.0, ['jesus']],          // "fé em Jesus"
  [42.12, 42.64, ['paulo']],        // "e Paulo ainda manda"
];

// ——— [071] regras próprias (cada uma com um caso em testeQuebra() que PRECISA falhar) ———
function extraAudit(res, vis) {
  // [regra 16 · 069] OBJETO PELA MÃO: o ponto de pega de cada objeto segurado fica na tela a ≤ 2,5% da largura da mão de quem segura
  for (const g of _pega) { if (!cards[g.k].m.visible) { res.caixas.push(`MÃO: ${g.k} segura ${g.nome} mas está invisível`); continue; }
    const hm = _maos[g.k][g.sd < 0 ? 0 : 1], a = proj(g.P.x, g.P.y, g.P.z), b = proj(hm.x, hm.y, hm.z), dd = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    if (dd > 0.025) res.caixas.push(`MÃO: ${g.nome} a ${(dd * 100).toFixed(1)}% da largura da mão ${g.sd < 0 ? 'esquerda' : 'direita'} de ${g.k} (regra 16)`); }
  // [regra 16 · 069] objeto visível sem mão, sem apoio e sem voo = solto no ar
  const segurados = new Set(_pega.map(g => g.nome.split(' ')[0]));
  if (visivel(ROLO) && !segurados.has('rolo') && !_repouso.has('rolo')) res.caixas.push('ROLO solto: sem mão e sem apoio');
  PEDRAS.forEach((m, i) => { if (visivel(m) && !segurados.has('pedra' + i) && !_repouso.has('pedra' + i) && !_voo.has('pedra' + i)) res.caixas.push(`PEDRA ${i} solta no ar`); });
  // [regra 47 / 48] salto do _dar e cotovelo que troca de lado: já estão na auditoria() (blocos [066 revisão 2] e [066 revisão 3])
  // [068 · regra 20/12] BALÃO de fala: dentro do quadro e sem cobrir rosto nenhum
  for (const bm of _bals) { if (!bm.visible) continue; const hw = BAL_W / 2 * bm.scale.x, hh = BAL_H / 2 * bm.scale.y, Rr = camR();
    const cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => { const Q = bm.position.clone().addScaledVector(Rr, sx * hw).add(V3(0, sy * hh, 0)); return proj(Q.x, Q.y, Q.z); }));
    const x0 = Math.min(...cs.map(c => c[0])), x1 = Math.max(...cs.map(c => c[0])), y0 = Math.min(...cs.map(c => c[1])), y1 = Math.max(...cs.map(c => c[1]));
    if (x0 < -1 || x1 > 1 || y1 > 1 || y0 < -1) res.caixas.push(`BALÃO de ${bm.userData.dono} sai do quadro`);
    for (const [k, c] of vis) { const m = c.m, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), Fw = rostoCartao(k), fr = 0.24 * m.scale.x;
      const fs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * fr * ax, Fw.y + sy * fr, Fw.z + sx * fr * az)));
      const fx0 = Math.min(...fs.map(c => c[0])), fx1 = Math.max(...fs.map(c => c[0])), fy0 = Math.min(...fs.map(c => c[1])), fy1 = Math.max(...fs.map(c => c[1]));
      if (x1 > fx0 && x0 < fx1 && y1 > fy0 && y0 < fy1) res.caixas.push(`BALÃO de ${bm.userData.dono} cobre o rosto de ${k}`); } }
  // [068 · regra 41] coluna de luz divina a ≥ 15% da largura da borda (|x| ≤ 0,70 em NDC, no z DELA)
  for (const m of POOLS.p) { if (!m.visible || m.material.opacity < 0.05) continue; const q = proj(m.position.x, m.position.y, m.position.z);
    if (q[2] < 1 && Math.abs(q[0]) > 0.70 && Math.abs(q[0]) < 1.3) res.caixas.push(`LUZ DIVINA colada na borda (x ${q[0].toFixed(2)}, regra 41)`); }
  // [068 · regra 38/10] PARTIDA / travessia: x na tela de quem anda (o audit.mjs confere ≥ 1/3 da largura com a câmera fixa)
  if (_partida) { res.partida = Object.fromEntries(_partida.filter(k => cards[k].m.visible).map(k => { const P = cards[k].m.position; return [k, proj(P.x, P.y + 0.9, P.z)[0]]; }));
    res.camKey = cam.position.toArray().map(v => v.toFixed(3)).join(',') + '|' + _alvo.toArray().map(v => v.toFixed(3)).join(','); }
  if (visivel(ROLO)) res.roloY = proj(ROLO.position.x, ROLO.position.y, ROLO.position.z)[1]; if (visivel(ORBE)) res.orbeAlt = altObj(ORBE);   // medidas para a revisão
  // [revisão v72c] BRAÇOS EM "X": os segmentos dos dois antebraços (cotovelo → mão) se cruzam no desenho = ERRO
  { const cruza = (p1, p2, p3, p4) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0; };
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue; const e = bracoPos(po.arms, -1), d = bracoPos(po.arms, 1);
      if (cruza(e.cot, e.mao, d.cot, d.mao) || cruza(e.sh, e.cot, d.cot, d.mao) || cruza(e.cot, e.mao, d.sh, d.cot)) res.caixas.push(`BRAÇOS EM X: os antebraços de ${k} se cruzam`); } }
  // [revisão v72b · regra 62] CANGA: uma barra horizontal (o travessão da balança) que cruza o cartão entre o alto da cabeça e o cinto = ERRO (o teste mostrou a barra na altura da nuca, acima do queixo)
  if (visivel(BAL.trav)) { const amostras = []; for (let i = 0; i <= 14; i++) { const P = BAL.trav.localToWorld(V3(-BRACO + 2 * BRACO * i / 14, 0, 0)); amostras.push(proj(P.x, P.y, P.z)); }
    for (const [k] of vis) { const a = poseCartao(k, 185, 150), b = poseCartao(k, 415, 150), c = poseCartao(k, 300, 650), pa = proj(a.x, a.y, a.z), pb = proj(b.x, b.y, b.z), pc = proj(c.x, c.y, c.z);
      const x0 = Math.min(pa[0], pb[0]), x1 = Math.max(pa[0], pb[0]), yQ = pa[1], yC = pc[1];
      const dentro = amostras.filter(q => q[2] < 1 && q[0] > x0 && q[0] < x1 && q[1] < yQ && q[1] > yC).length;
      if (dentro >= 2) res.caixas.push(`CANGA: o travessão cruza o cartão de ${k} (entre o alto da cabeça e o cinto)`); } }
  // [revisão v72 · 1] objeto-chave (_objBox) INTEIRO: a caixa projetada a ≥ 5% das bordas (|x|, |y| ≤ 0,9 em NDC)
  if (_objBox) { const c = caixaTela(_objBox); if (c && (c.atras || c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9)) res.caixas.push(`OBJETO-CHAVE cortado ou colado na borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)})`); }
  // [revisão v72 · 5] piscada a ±0,3 s de uma palavra-chave em quem está no _foco
  if (semPiscar(_t)) for (const k of _foco) if (cards[k].m.visible && (_pose[k] || {}).blink) res.caixas.push(`${k} PISCA na palavra-chave`);
  // [revisão v72 · 7] a cruz inteira a ≥ 5% das bordas, ou fora do quadro (nunca um pedaço na borda)
  { const c = caixaTela(CRUZ_M); if (c && !c.atras && c.x1 > -1 && c.x0 < 1 && c.y1 > -1 && c.y0 < 1 && (c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9)) res.caixas.push(`CRUZ cortada na borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)})`); }
  // [071 · regra 20] a cruz é só silhueta DISTANTE e VAZIA: nenhum cartão a menos de 15 m dela, e ela ocupa ≤ 25% da altura do quadro
  for (const [k, c] of vis) if (c.m.position.distanceTo(V3(CRUZ[0], 0, CRUZ[2])) < 15) res.caixas.push(`CRUZ com gente perto (${k})`);
  const qc = proj(...CRUZ); if (visivel(CRUZ_M[0]) && qc[2] < 1 && Math.abs(qc[0]) < 1.2 && Math.abs(qc[1]) < 1.2) { const al = altObj(CRUZ_M); if (al > 0.25) res.caixas.push(`CRUZ grande demais no quadro (${(al * 100).toFixed(0)}% > 25%: só de longe)`); }
  // [071 · regra 13/28] a luz "Cristo em mim" fica ATRÁS do cartão de Paulo: glow com dono mais perto da câmera que o cartão = ERRO
  for (const g of GLOWS) { if (!g.visible || !g.userData.dono || !cards[g.userData.dono].m.visible) continue; const fw = cam.getWorldDirection(new THREE.Vector3());
    if (g.position.clone().sub(cam.position).dot(fw) < cards[g.userData.dono].m.position.clone().sub(cam.position).dot(fw) + 0.02) res.caixas.push(`glow de ${g.userData.dono} na FRENTE do cartão (regra 13)`); }
}

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  LUA.visible = false;
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  _pega = []; _repouso = new Set(); _voo = new Set(); _partida = null; _bals = []; _alto = false; _objBox = null; ORBE.visible = false; ORBE.scale.setScalar(1); ROLO.scale.setScalar(1);
  PEDRAS.forEach((m, i) => { m.visible = false; m.material = pedraMat[i % 4]; m.scale.set(1.15, 0.8, 1); }); ROLO.visible = false; CORDA.visible = false; TENDA.scale.set(1, 1, 1); balanca(0.2);
  let L;
  const dia = () => { L = ambiente(AMB_DIA); NUVENS.forEach(n => n.visible = true); };
  const tarde = () => { L = ambiente(AMB_TARDE); NUVENS.forEach(n => n.visible = n.position.x < 0); };
  const paulo = (x, z, p) => pessoa('paulo', x, z, { e: 'calmo', blink: B(t, 3), look: 0, ...SOLTO_P, ...p }, L);

  if (t < 1.76) {
    // ——— 01 · "tipo assim, Paulo chega": câmera FIXA; Paulo atravessa a praça de perfil, da esquerda para a direita (1,1 m/s), com o cajado ———
    _cena = '01 chega'; _foco = ['paulo']; _alt = 0.25; _partida = ['paulo'];
    dia();
    camAt([PX - 3.6, 1.5, 9.0], [PX - 3.6, 1.2, 2.4], 44);
    const x = PX - 3.6 + lerp(-1.0, 0.95, t / 1.76);
    paulo(x, 2.4, { look: 0.7, e: 'calmo', ...CAJADO_P, ...passo(t, 6.5) });
  } else if (t < 3.60) {
    // ——— 02 · "pros gálatas e solta a real:": por cima do ombro de Paulo, os três gálatas de frente; em "real" (2,96) a palma direita se abre para eles ———
    _cena = '02 solta a real'; _foco = ['paulo', 'galA', 'galB', 'galC']; _alt = 0.25; _prot = 'paulo';
    dia();
    camMove(t, 1.76, 3.60, [PX + 0.6, 1.5, 8.8], [PX + 0.6, 1.5, 8.7], [PX + 0.6, 1.2, 0], [PX + 0.6, 1.2, 0], 40);
    paulo(PAU[0], PAU[1], { e: fala(t, 2.6, 3.55, 'falaCalmo', 'calmo'), look: 0.6, ...retaBaixo(SOLTO_P, OFERECE_PD, ease(t, 2.65, 2.95)) });
    galatas(t, L, k => ({ look: -0.6, e: k === 'galB' ? 'calmo' : 'calmo' }));
  } else if (t < 8.24) {
    // ——— 03 · "ninguém fica 'justo' só porque cumpre regra e faz tudo certinho na lei,": a balança INTEIRA (revisão v72 · 1): o prato das pedrinhas
    //      no alto, o bloco escuro da "conta" embaixo. O certinho, com o rolo da lei, leva pedrinhas do cesto ao prato em "justo", "cumpre", "faz" e
    //      "certinho"; o travessão mexe um tiquinho e VOLTA ———
    _cena = '03 cumpre regra'; _foco = ['certinho']; _alt = 0.25; _obj = ['balança', BALANCA_OBJ()]; _objMin = 0.10; _objBox = BALANCA_OBJ();
    dia();
    balanca(thetaCert(t));
    camMove(t, 3.60, 8.24, [BX + 0.31, 1.3, BZ + 6.9], [BX + 0.31, 1.3, BZ + 6.7], [BX + 0.31, 0.95, BZ], [BX + 0.31, 0.95, BZ], 44);
    const { alvo, leva } = pedrasCert(t); poe('certinho', CERT[0], CERT[1]);
    certinho(t, L, { look: -0.6, ...maoS('certinho', -1, alvo) });
    if (leva !== null) segura('pedra' + leva, PEDRAS[leva].position.clone().add(V3(0, -0.035, 0)), 'certinho', -1);
  } else if (t < 10.0) {
    // ——— 05 · "é pela fé em Jesus,": Jesus de pé do outro lado da balança, a palma aberta para ele; em "fé" (8,72) o certinho vira o rosto
    //      para Jesus e põe a mão esquerda no peito ———
    _cena = '05 fe em jesus'; _foco = ['certinho', 'jesus']; _alt = 0.25; _objBox = BALANCA_OBJ();
    dia();
    camAt([BX - 0.05, 1.5, 7.4], [BX - 0.05, 1.15, BZ], 44);
    pedrasNoPrato(4);
    const vira = ease(t, 8.5, 8.85);
    poe('certinho', CERT[0], CERT[1]);
    const BKp = maoS('certinho', -1, BK);
    certinho(t, L, { look: lerp(-0.5, -0.9, vira), ...troca(t, 9.45, 'calmo', 'alegre'), ...retaS({ ...SOLTO_P, ...BKp }, { ...SOLTO_P, ...ikOut(-1, 268, 540) }, ease(t, 8.6, 8.95)) });
    pessoa('jesus', BX - 1.25, BZ + 0.3, { e: 'alegre', blink: B(t, 1), look: 0.7, ...retaBaixo(SOLTO_P, { armL: 0.3, bendL: -0.3, ...ikBaixo(1, 450, 535), concha: 'd' }, ease(t, 8.3, 8.7)) }, L);   // palma para cima, à esquerda do bloco (nunca encostando nele)
  } else if (t < 12.83) {
    // ——— 06 · "porque esforço humano nenhum fecha essa conta.": o certinho empurra o prato para baixo com força (duas vezes): o travessão
    //      mal se mexe e volta; em "conta" (12,08) ele desiste, cansado, com suor na testa ———
    _cena = '06 nao fecha a conta'; _foco = ['certinho']; _alt = 0.25; _obj = ['balança', BALANCA_OBJ()]; _objMin = 0.25; _objBox = BALANCA_OBJ();
    dia();
    // duas forçadas: na segunda o prato das pedrinhas quase empata (θ 0,03)... e em "conta" (12,08) VOLTA A SUBIR: a conta não fecha
    const em = 0.08 * (ease(t, 10.3, 10.75) - ease(t, 10.85, 11.15)) + 0.17 * (ease(t, 11.3, 11.85) - ease(t, 11.98, 12.32));
    balanca(0.2 - em);
    camMove(t, 10.0, 12.83, [BX - 0.2, 1.0, BZ + 6.75], [BX - 0.15, 1.0, BZ + 6.6], [BX + 0.31, 0.98, BZ], [BX + 0.31, 0.98, BZ], 44);
    pedrasNoPrato(4);
    poe('certinho', CERT[0], CERT[1]);
    const Pp = pratoD().add(V3(0.1, 0.0, 0.05)), naP = maoS('certinho', -1, Pp), solta = ease(t, 12.08, 12.45);
    certinho(t, L, { look: -0.6, ...troca(t, 11.7, 'angustia', 'tired'), suorTesta: ease(t, 11.3, 11.9), ...retaS({ ...SOLTO_P, ...maoS('certinho', -1, BK) }, { ...SOLTO_P, ...naP }, ease(t, 10.0, 10.25) - solta) });
  } else if (t < 15.42) {
    // ——— 07 · "e o mais doido é ele falando de si mesmo:": Paulo no pedestal de pedra (contraplano: os gálatas ficam atrás da câmera);
    //      em "si mesmo" (14,48) a mão direita vai ao peito ———
    _cena = '07 si mesmo'; _foco = ['paulo']; _alt = 0.40;
    dia();
    camMove(t, 12.83, 15.42, [PAU[0] - 0.15, 1.48, 3.75], [PAU[0] - 0.15, 1.48, 3.55], [PAU[0] - 0.15, 1.3, PAU[1]], [PAU[0] - 0.15, 1.3, PAU[1]], 40);
    paulo(PAU[0], PAU[1], { e: fala(t, 12.9, 15.3, 'falaCalmo', 'calmo'), look: 0.45, ...reta(SOLTO_P, PEITO_PD, ease(t, 14.2, 14.55)) });
  } else if (t < 17.60) {
    // ——— 08 · "'pela lei eu morri pra lei',": Paulo segura o rolo fechado com as duas mãos; em "morri" (16,36) ele o deita no pedestal e solta ———
    _cena = '08 morri pra lei'; _foco = ['paulo']; _alt = 0.40; _obj = ['rolo da lei', () => altMax(ROLO)]; _objMin = 0.10;
    dia();
    camMove(t, 15.42, 17.60, [PB[0], 1.2, PB[1] + 2.5], [PB[0], 1.2, PB[1] + 2.42], [PB[0], 0.98, PB[1]], [PB[0], 0.98, PB[1]], 40);
    poe('paulo', PB[0], PB[1]);
    // [revisão v72 · 8] o rolo começa EM PÉ à frente do peito e desce deitando até o pedestal (≥ 15% da altura do quadro)
    ROLO.scale.setScalar(0.75);
    const C0 = frente(poseCartao('paulo', 300, 505), 0.12), C1 = V3(BANCO[0], BANCO[3] + 0.042, BANCO[1] - 0.02), k = ease(t, 16.05, 16.8);
    poeRolo(C0.clone().lerp(C1, k), lerp(Math.PI / 2, 0, k));
    const nasM = { ...maoS('paulo', -1, pontaRolo(-1)), ...maoS('paulo', 1, pontaRolo(1)) };
    if (t < 17.0) { segura('rolo e', pontaRolo(-1), 'paulo', -1); segura('rolo d', pontaRolo(1), 'paulo', 1); }
    else _repouso.add('rolo');
    if (k >= 1) _repouso.add('rolo');
    paulo(PB[0], PB[1], { e: 'calmo', look: 0.0, ...retaS(nasM, SOLTO_P, ease(t, 17.0, 17.45)) });
  } else if (t < 20.40) {
    // ——— 09 · "como quem diz que aquela lógica de mérito, cobrança": Paulo ao lado da balança; em "mérito" (19,24) aponta as pedrinhas;
    //      em "cobrança" (19,76) aponta o bloco escuro da conta, que pesa (o travessão desce um tiquinho) ———
    _cena = '09 merito cobranca'; _foco = ['paulo']; _alt = 0.25; _obj = ['balança', BALANCA_OBJ()]; _objMin = 0.10; _objBox = BALANCA_OBJ();
    dia();
    balanca(0.2 + 0.03 * pulso(t, 19.76, 0.6));
    camMove(t, 17.60, 20.40, [BX - 0.45, 1.35, BZ + 7.0], [BX - 0.45, 1.35, BZ + 6.95], [BX - 0.45, 0.98, BZ], [BX - 0.45, 0.98, BZ], 46);
    pedrasNoPrato(4);
    // [revisão v72b · 1] Paulo AO LADO da balança (à esquerda, junto do bloco, fora do travessão: nada cruza o cartão dele). A mão mais próxima (a direita) aponta:
    //   "mérito" (19,24) para CIMA, o prato alto das pedrinhas; "cobrança" (19,76) para BAIXO, o bloco escuro logo ao lado. Em 20,1 ele se vira e começa a sair
    poe('paulo', PL[0], PL[1]);
    const PM = (() => { const a = 0.62, L = 215; return { armL: 0.3, bendL: -0.3, ...ikS(1, OMBRO[1] + Math.cos(a) * L, 455 - Math.sin(a) * L), dedo: true }; })(),   // [revisão v72c · 2] "mérito": braço erguido ~26° acima da horizontal, rumo ao prato alto das pedrinhas (passa LONGE do bloco)
     _PMold = aponta('paulo', 1, noPrato(3).add(V3(0, 0.12, 0))), PC = aponta('paulo', 1, BAL.pratos[0].localToWorld(V3(0, -PEND + 0.15, 0)));
    const kM = ease(t, 18.75, 19.05), kC = ease(t, 19.45, 19.74), sai = ease(t, 20.0, 20.2);
    const braco = retaS(retaS(retaS(SOLTO_P, { ...SOLTO_P, ...PM }, kM), { ...SOLTO_P, ...PC }, kC), SOLTO_P, sai);
    const xs = PL[0] - Math.max(0, t - 20.25) * 1.0;
    paulo(xs, PL[1], { e: 'calmo', look: sai > 0.5 ? -0.75 : 0.8, ...braco, dedo: kM > 0.5 && sai < 0.5, ...(t > 20.25 ? passo(t, 6.5) : {}) });
  } else if (t < 23.12) {
    // ——— 10 · "e aprovação simplesmente acabou pra ele.": câmera FIXA; Paulo deixa a balança para trás e vai embora de perfil para a ESQUERDA, aliviado ———
    _cena = '10 acabou'; _foco = ['paulo']; _alt = 0.25; _partida = ['paulo'];
    dia();
    camAt([BX - 2.83, 1.5, BZ + 7.8], [BX - 2.83, 1.15, BZ], 44);
    pedrasNoPrato(4);
    const x0 = PL[0] - 0.15, k = clamp((t - 20.4) / 2.35), anda = t < 22.75;
    paulo(lerp(x0, BX - 4.0, k), PL[1], { e: t < 21.2 ? 'calmo' : 'alegre', blink: B(t, 3) || Math.abs(t - 21.2) < 0.07, look: -0.75, ...SOLTO_P, ...(anda ? passo(t, 6.5) : {}) });
  } else if (t < 25.84) {
    // ——— 11 · "aí vem a frase que dá um nó na garganta:": o monte, fim de tarde; Paulo de perto, comovido, a mão no peito ———
    _cena = '11 no na garganta'; _foco = ['paulo']; _alt = 0.40;
    tarde();
    camMove(t, 23.12, 25.84, [MP[0] - 0.25, 1.48, 3.1], [MP[0] - 0.25, 1.48, 2.85], [MP[0] - 0.1, 1.32, MP[1]], [MP[0] - 0.1, 1.32, MP[1]], 40);
    paulo(MP[0], MP[1], { e: 'sad', look: 0.2, ...reta(SOLTO_P, PEITO_PD, ease(t, 24.4, 24.8)) });
  } else if (t < 28.20) {
    // ——— 12 · "fui crucificado com Cristo…": Paulo no primeiro plano olha o morro distante com a cruz VAZIA em silhueta (sem ninguém nela) ———
    _cena = '12 crucificado com'; _foco = ['paulo']; _alt = 0.25;
    tarde();
    camMove(t, 25.84, 28.20, [MX - 1.0, 1.45, 4.8], [MX - 0.95, 1.47, 4.5], [MX + 2.2, 2.5, -14], [MX + 2.2, 2.55, -14], 46);
    paulo(MX - 0.7, MP[1], { e: 'sad', look: 0.6, ...PEITO_PD });
  } else if (t < 32.0) {
    // ——— 13 · "então já não sou eu que vivo, é Cristo vivendo em mim.": close de Paulo (≥ 40%); em "Cristo" (30,32) uma luz quente cresce
    //      ATRÁS do peito dele (sai pelas bordas do corpo, nunca sobre a cabeça); ele fecha os olhos em paz e abre sorrindo em "mim" ———
    _cena = '13 cristo em mim'; _foco = ['paulo']; _alt = 0.40;
    tarde();
    camMove(t, 28.20, 32.0, [MP[0], 1.42, 3.4], [MP[0], 1.42, 2.75], [MP[0], 1.25, MP[1]], [MP[0], 1.25, MP[1]], 40);
    const lz = ease(t, 30.16, 31.3);
    hemi.intensity *= 1 - 0.25 * lz; key.intensity *= 1 - 0.25 * lz;
    const e = t < 29.3 ? 'calmo' : t < 29.95 ? 'serenoSorri' : 'alegre';   // [revisão v72 · 5] olhos ABERTOS em Cristo e mim
    paulo(MP[0], MP[1], { e, blink: Math.abs(t - 29.3) < 0.07 || Math.abs(t - 29.95) < 0.07, look: 0, ...reta(PEITO_PD, CONCHA_P, ease(t, 28.4, 28.9)) });
    glowPeito('paulo', 0.95 * lz, 1.25, 600);   // DEPOIS do cartão posto (render é função pura de t)
  } else if (t < 34.32) {
    // ——— 14 · "tipo, a vida normal dele continua,": a praça; Paulo atravessa com o cajado (câmera FIXA) ———
    _cena = '14 vida continua'; _foco = ['paulo']; _alt = 0.25; _partida = ['paulo'];
    dia();
    camAt([PX - 3.0, 1.5, 9.0], [PX - 3.0, 1.2, 2.4], 44);
    const x = PX - 3.0 + lerp(0.95, -1.0, (t - 32.0) / 2.32);
    paulo(x, 2.4, { look: -0.7, e: 'alegre', ...CAJADO_P, ...passo(t, 6.5) });
  } else if (t < 36.32) {
    // ——— 15 · "corpo, rotina, tudo,": Paulo fazendo tenda (o ofício dele): três puxões na corda, em "corpo", "rotina" e "tudo"; a tenda sobe a cada um ———
    _cena = '15 rotina tenda'; _foco = ['paulo']; _alt = 0.25;
    dia();
    camMove(t, 34.32, 36.32, [TX + 0.85, 1.5, 5.6], [TX + 0.85, 1.5, 5.45], [TX + 0.85, 1.0, TZ + 1.0], [TX + 0.85, 1.0, TZ + 1.0], 44);
    const PU = [34.32, 35.01, 35.56], puxa = PU.reduce((s, a) => s + ease(t, a - 0.05, a + 0.25), 0), ida = PU.reduce((s, a) => s + pulso(t, a - 0.12, 0.5), 0);
    TENDA.scale.y = 0.78 + 0.075 * puxa; TENDA.updateMatrixWorld(true);
    const xp = TX + 1.3, zp = TZ + 1.45; poe('paulo', xp, zp);
    const topo = TENDA.localToWorld(V3(0, 1.7, 1.12)), ESTICA = { armR: 0.3, bendR: -0.3, ...ikOut(-1, 120, 500) }, PUXADO = { armR: 0.3, bendR: -0.3, ...ikOut(-1, 210, 600) };
    paulo(xp, zp, { e: 'alegre', look: -0.6, ...reta(ESTICA, PUXADO, clamp(ida)), ...ikOut(1, 330, 590) });
    vara(CORDA, topo, _maos.paulo[0]);
  } else if (t < 39.12) {
    // ——— 16 · "mas agora ele vive na confiança naquele que amou ele de verdade": o monte; Jesus põe a mão no ombro de Paulo em "confiança" (37,52);
    //      Paulo olha para ele e sorri em "amou" ———
    _cena = '16 confianca'; _foco = ['paulo', 'jesus']; _alt = 0.25; _toques = [['jesus', 'paulo']];
    tarde();
    camMove(t, 36.32, 39.12, [MX - 0.1, 1.5, 5.0], [MX - 0.1, 1.5, 4.7], [MX - 0.1, 1.2, 0], [MX - 0.1, 1.2, 0], 40);
    poe('paulo', MP[0], MP[1]); poe('jesus', MJ[0], MJ[1]);
    const omb = poseCartao('paulo', 386, 480), naOmb = (([u, v]) => ikBaixo(-1, u, v))(uvVis('jesus', omb)), JS = { armR: 0.3, bendR: -0.3 };
    pessoa('jesus', MJ[0], MJ[1], { e: 'alegre', blink: B(t, 1), look: -0.6, ...retaBaixo(SOLTO_P, { ...JS, ...naOmb }, ease(t, 37.15, 37.55)) }, L);
    paulo(MP[0], MP[1], { e: t < 38.3 ? 'calmo' : 'alegre', blink: B(t, 3) || Math.abs(t - 38.3) < 0.07, look: lerp(0.1, 0.8, ease(t, 37.6, 38.0)) });
  } else if (t < 42.0) {
    // ——— 17 · "e se entregou por ele.": Jesus estende as mãos em concha com uma luz quente; a luz vai até o peito de Paulo e chega em "ele" (41,20) ———
    _cena = '17 se entregou'; _foco = ['paulo', 'jesus']; _alt = 0.40;
    tarde();
    camMove(t, 39.12, 42.0, [MX - 0.12, 1.5, 4.75], [MX - 0.12, 1.5, 4.6], [MX - 0.12, 1.25, 0], [MX - 0.12, 1.25, 0], 40);
    poe('paulo', MP[0], MP[1]); poe('jesus', MJ[0], MJ[1]);
    const JC = { ...ikBaixo(-1, 175, 548), ...ikBaixo(1, 250, 552), concha: true };   // [revisão v72b] cotovelos para baixo (sem o "<" branco)
    pessoa('jesus', MJ[0], MJ[1], { e: t < 40.6 ? 'serenoSorri' : 'alegre', blink: Math.abs(t - 40.6) < 0.07, look: -0.6, ...misturaPose(SOLTO_P, JC, ease(t, 39.2, 39.6)) }, L);
    paulo(MP[0], MP[1], { e: t < 40.75 ? 'calmo' : 'alegre', blink: B(t, 3) || Math.abs(t - 40.75) < 0.07, look: 0.7, ...PEITO_PE });
    // [revisão v72 · 5] a luz é uma CONTA DOURADA com contorno que sai das mãos de Jesus e pousa no peito de Paulo, logo abaixo da barba e ao lado da mão, em "ele" (41,20)
    const Hm = frente(poseCartao('jesus', 212, 515), 0.06), Pd = frente(poseCartao('paulo', 332, 548), 0.08);
    glowT('q', ...atras(poseCartao('jesus', 212, 520), 0.06).toArray(), 0.45, 0.8 * ease(t, 39.5, 39.9) * (1 - 0.6 * ease(t, 40.3, 41.2)));
    const cv = curva([[Hm.x, Hm.y, Hm.z], [lerp(Hm.x, Pd.x, 0.5), Math.max(Hm.y, Pd.y) + 0.14, Math.max(Hm.z, Pd.z) + 0.04], [Pd.x, Pd.y, Pd.z]]), kk = ease(t, 40.25, 41.15);
    fio('q', cv, t, kk, 0.45, 6, 0.5, 0.08, 'Jesus → Paulo');
    if (t >= 39.6 && t < 41.9) { ORBE.visible = true; ORBE.position.copy(t < 40.25 ? Hm : cv.getPointAt(kk)); ORBE.scale.setScalar(Math.max(0.001, ease(t, 39.6, 39.95) * (1 - ease(t, 41.55, 41.9)))); _voo.add('orbe'); }
    if (t >= 40.3 && t < 41.55) _dar = { nome: 'a luz de Jesus para Paulo', obj: ORBE, destino: Pd, palavra: 41.2, desde: 40.3, alt: () => altObj(ORBE) };
    glowPeito('paulo', 0.7 * ease(t, 41.0, 41.6), 1.0, 600);
  } else if (t < 45.68) {
    // ——— 18 · "e Paulo ainda manda: 'não vou fingir que a graça não vale nada',": de novo com os gálatas; em "não" (43,32) a palma à frente do peito;
    //      em "graça" (44,32) as mãos em concha com uma luz quente dentro ———
    _cena = '18 a graca vale'; _foco = ['paulo', 'galA', 'galB', 'galC']; _alt = 0.25; _prot = 'paulo';
    dia();
    camMove(t, 42.0, 45.68, [PX + 0.6, 1.5, 8.8], [PX + 0.6, 1.5, 8.7], [PX + 0.6, 1.2, 0], [PX + 0.6, 1.2, 0], 40);
    poe('paulo', PAU[0], PAU[1]);
    paulo(PAU[0], PAU[1], { e: fala(t, 42.6, 45.6, 'falaCalmo', 'calmo'), look: 0.5, ...reta(reta(SOLTO_P, NAO_PP, ease(t, 43.05, 43.35)), CONCHA_P, ease(t, 43.95, 44.3)) });
    const Hc = atras(poseCartao('paulo', 300, 540), 0.06), g = glowT('q', Hc.x, Hc.y, Hc.z, 0.55, 0.9 * ease(t, 44.25, 44.7), 0.45); if (g) g.userData.dono = 'paulo';
    galatas(t, L, k => ({ look: -0.6, e: t > 44.75 ? 'alegre' : 'calmo', blink: B(t, k.length + k.charCodeAt(3)) || Math.abs(t - 44.75) < 0.07 }));
  } else if (t < 48.24) {
    // ——— 19 · "porque se desse pra virar justo só pela lei,": Paulo deita o rolo da lei no prato da balança em "lei" (47,76): o travessão NÃO sobe ———
    _cena = '19 so pela lei'; _foco = ['paulo']; _alt = 0.25; _obj = ['balança', BALANCA_OBJ()]; _objMin = 0.10; _objBox = BALANCA_OBJ();
    dia();
    balanca(0.2 - 0.025 * pulso(t, 47.7, 0.5));
    camMove(t, 45.68, 48.24, [BX + 0.31, 1.25, BZ + 6.8], [BX + 0.31, 1.25, BZ + 6.7], [BX + 0.31, 0.98, BZ], [BX + 0.31, 0.98, BZ], 44);
    ROLO.scale.setScalar(1.4);   // [revisão v72 · 8] rolo maior e claro: não se confunde com as pedrinhas
    pedrasNoPrato(4);
    poe('paulo', CERT[0], CERT[1]);
    const C0 = frente(poseCartao('paulo', 245, 585), 0.12), C1 = BAL.pratos[1].localToWorld(V3(0, -PEND + 0.2, 0.0)), k = ease(t, 46.9, 47.7);
    poeRolo(C0.clone().lerp(C1, k).add(V3(0, 0.1 * Math.sin(Math.PI * k), 0)), 0);
    const pega = ROLO.position.clone().add(V3(0, -0.06, 0)), naMao = { armR: 0.3, bendR: -0.3, ...maoS('paulo', -1, pega) };   // uma mão só (a esquerda, do lado da balança): a direita não alcança o prato
    if (t < 47.9) segura('rolo', pega, 'paulo', -1); else _repouso.add('rolo');
    if (k >= 1) _repouso.add('rolo');
    paulo(CERT[0], CERT[1], { e: 'calmo', look: -0.6, ...retaS(naMao, SOLTO_P, ease(t, 47.9, 48.2)) });
  } else if (t < 51.04) {
    // ——— 20 · "então Cristo ter morrido teria sido inútil.": a cruz vazia lá longe; Paulo, a mão no peito, balança a cabeça devagar em "inútil" (50,0): não foi ———
    _cena = '20 nao foi inutil'; _foco = ['paulo']; _alt = 0.25;
    tarde();
    camMove(t, 48.24, 51.04, [MX - 0.9, 1.5, 5.4], [MX - 0.85, 1.52, 5.15], [MX + 1.2, 2.7, -14], [MX + 1.2, 2.75, -14], 46);
    paulo(MP[0] + 0.45, MP[1], { e: 'calmo', look: 0.55, nega: 9 * Math.sin((t - 49.95) * 13) * pulso(t, 49.95, 1.0), ...PEITO_PD });
  } else if (t < 53.76) {
    // ——— 21 · "no fim, fica essa sensação meio absurda": contraplano de Paulo na praça; as palmas se abrem para cima na altura do peito, maravilhado ———
    _cena = '21 absurda'; _foco = ['paulo']; _alt = 0.40;
    dia();
    camMove(t, 51.04, 53.76, [PAU[0] - 0.15, 1.45, 3.95], [PAU[0] - 0.15, 1.45, 3.75], [PAU[0] - 0.15, 1.22, PAU[1]], [PAU[0] - 0.15, 1.22, PAU[1]], 40);
    // [revisão v72b · 2] pupilas no CENTRO (sem 'cima': arregalava e lia como revirar os olhos), boca de fala alegre, palmas para cima NA ALTURA DO PEITO
    const so = ease(t, 52.3, 52.7);
    paulo(PAU[0], PAU[1], { e: fala(t, 51.1, 53.7, 'falaAlegre', 'alegre'), look: 0, ...retaS(SOLTO_P, MARAVILHA, so), concha: so > 0.5 });
  } else if (t < 56.08) {
    // ——— 22 · "e linda de que ele largou o controle": no monte, Paulo segura três pedrinhas nas mãos em concha; em "largou" (54,88) abre as mãos
    //      e elas caem no capim ———
    _cena = '22 largou'; _foco = ['paulo']; _alt = 0.40; _obj = ['pedrinhas', () => altMax(PEDRAS.slice(0, 3))]; _objMin = 0.10;
    tarde();
    camMove(t, 53.76, 56.08, [MP[0] + 0.1, 1.2, 3.0], [MP[0] + 0.1, 1.2, 2.85], [MP[0], 0.95, MP[1]], [MP[0], 0.95, MP[1]], 44);
    poe('paulo', MP[0], MP[1]);
    const abre = ease(t, 54.82, 55.3), ABERTA = { ...ikS(-1, 80, 590), ...ikS(1, 520, 590), concha: true };   // [revisão v72c] palmas para cima à altura do peito, cada mão do seu lado
    paulo(MP[0], MP[1], { e: t < 55.75 ? 'calmo' : 'alegre', blink: B(t, 3) || Math.abs(t - 55.75) < 0.07, look: 0, ...retaS(CONCHA_P, ABERTA, abre), concha: true });   // as mãos em concha (cotovelo para fora) passam pelo braço esticado até as palmas abertas (cotovelo baixo): sem troca brusca e sem X
    const mE = poseCartao('paulo', ...maoDe(CONCHA_P, -1)), mD = poseCartao('paulo', ...maoDe(CONCHA_P, 1)), Mc = mE.clone().lerp(mD, 0.5);
    [[-1, 0.0], [1, 0.0], [0, 0.07]].forEach(([dx, dy], i) => { const P0 = frente(dx < 0 ? mE : dx > 0 ? mD : Mc, 0.09).add(V3(0, dy + 0.04, 0)), m = PEDRAS[i]; m.visible = true; m.material = PEDRA_CLARA; m.scale.set(1.6, 1.25, 1.5);
      if (t < 54.84) { m.position.copy(P0); if (dx === 0) _repouso.add('pedra' + i); else segura('pedra' + i, P0.clone().add(V3(0, -0.04, 0)), 'paulo', dx < 0 ? -1 : 1); }
      else { const s = t - 54.84 - i * 0.04, y = Math.max(0.045, P0.y - 4.9 * Math.max(0, s) ** 2), pul = y <= 0.046 ? 0.06 * Math.abs(Math.sin(Math.max(0, s - 0.42) * 9)) * Math.exp(-Math.max(0, s - 0.42) * 6) : 0;
        m.position.set(P0.x + dx * 0.04 * Math.min(1, Math.max(0, s) * 2), y + pul, P0.z + 0.32 * Math.min(1, Math.max(0, s) * 2.2)); _voo.add('pedra' + i); } });
  } else if (t < 58.6) {
    // ——— 23 · "e passou a viver sustentado por um amor": a praça; uma coluna de luz quente desce de fora do quadro, entre Paulo e os gálatas;
    //      em "sustentado" (56,92) um fio de luz desce dela até as mãos em concha de Paulo e chega em "amor" (57,92); os gálatas sorriem ———
    _cena = '23 sustentado'; _foco = ['paulo', 'galA', 'galB', 'galC']; _alt = 0.25; _prot = 'paulo';
    dia();
    camMove(t, 56.08, 58.6, [PX + 0.55, 1.6, 8.3], [PX + 0.55, 1.6, 8.1], [PX + 0.55, 1.3, -0.2], [PX + 0.55, 1.3, -0.2], 42);
    const lz = ease(t, 56.3, 57.1); hemi.intensity *= 1 - 0.22 * lz; key.intensity *= 1 - 0.22 * lz;
    coluna('p', PX + 0.02, -1.9, 0, 0.95 * lz, 0.7);
    poe('paulo', PAU[0], PAU[1]);
    paulo(PAU[0], PAU[1], { e: t < 58.3 ? 'calmo' : 'alegre', blink: B(t, 3) || Math.abs(t - 58.3) < 0.07, look: 0.3, ...reta(SOLTO_P, CONCHA_P, ease(t, 56.4, 56.8)) });
    const Hm = frente(poseCartao('paulo', 300, 540), 0.05), O = V3(PX + 0.02, 2.9, -1.9);
    const ponta = fio('q', curva([[O.x, O.y, O.z], [PX - 0.05, 1.9, -0.6], [PX - 0.25, 1.25, 0.5], [Hm.x + 0.1, Hm.y + 0.02, Hm.z], [Hm.x, Hm.y, Hm.z]]), t, ease(t, 56.92, 57.85), 0.95, 9, 0.45, 0.11, 'luz → Paulo');
    if (t >= 57.0) _dar = { nome: 'a luz do amor para Paulo', obj: ponta, destino: Hm, palavra: 57.92, desde: 57.0, recebe: 'paulo' };
    glowPeito('paulo', 0.6 * ease(t, 57.9, 58.5), 1.0, 600);
    galatas(t, L, k => ({ look: -0.6, e: t > 58.3 ? 'alegre' : 'calmo', blink: B(t, k.charCodeAt(3)) || Math.abs(t - 58.3) < 0.07 }));
  } else {
    // ——— 24 · "que não dá pra 'merecer'.": o fecho no rosto (revisão v72 · 8): Paulo em plano médio (≥ 40%), sorrindo, a luz no peito e a coluna ao lado ———
    _cena = '24 merecer'; _foco = ['paulo']; _alt = 0.40;
    dia();
    hemi.intensity *= 0.78; key.intensity *= 0.78;
    camMove(t, 58.6, DUR, [PAU[0] + 0.1, 1.45, PAU[1] + 3.5], [PAU[0] + 0.1, 1.45, PAU[1] + 3.1], [PAU[0] + 0.1, 1.28, PAU[1]], [PAU[0] + 0.1, 1.28, PAU[1]], 40);
    coluna('p', PX + 0.02, -1.9, 0, 0.95, 0.7);
    poe('paulo', PAU[0], PAU[1]);
    paulo(PAU[0], PAU[1], { e: 'alegre', look: 0.1, ...CONCHA_P });
    glowPeito('paulo', 0.6, 1.0, 600);
    const Hm = frente(poseCartao('paulo', 300, 540), 0.05); glowT('q', Hm.x, Hm.y, Hm.z, 0.22, 0.8);
  }

  if (TESTE) testeQuebra(TESTE, t);
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra da AUDIT (node teste.mjs historias/071-galatas2 <teste> <a> <b>)
const BAL_TESTE = (() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(BAL_W, BAL_H), new THREE.MeshBasicMaterial({ color: '#ffffff' })); m.visible = false; scene.add(m); return m; })();
function testeQuebra(T, t) {
  const c = k => cards[k].m;
  if (T === 'cortado' && _cena.startsWith('07')) c('paulo').position.x += 0.9;
  if (T === 'bloqueado' && _cena.startsWith('16')) { const P = c('paulo').position; c('jesus').position.set(P.x, 0, P.z + 0.8); }
  if (T === 'citado' && _cena.startsWith('05')) _foco = ['certinho'];
  if (T === 'planoCurto' && _cena.startsWith('09') && t > 19.0 && t < 19.4) _cena = '09b curto';
  if (T === 'particula' && _cena.startsWith('13')) { const F = rostoCartao('paulo'); const m = glowT('q', F.x, F.y, F.z + 0.15, 0.12, 1); if (m) _parts.push(['teste', m]); }
  if (T === 'disco' && _cena.startsWith('23')) glowT('p', PAU[0] + 0.6, 1.6, -1.0, 0.6, 0.8);
  if (T === 'aureola' && _cena.startsWith('13')) { const g = glowPeito('paulo', 0.9, 2.6, 300); }
  if (T === 'glowFrente' && _cena.startsWith('13')) { const P = frente(poseCartao('paulo', 300, 600), 0.1), g = glowT('q', P.x, P.y, P.z, 0.5, 0.8); if (g) g.userData.dono = 'paulo'; }
  if (T === 'fala' && _cena.startsWith('07')) fala(t, 0, 1, 'falaCalmo', 'alegre');
  if (T === 'raiva' && _cena.startsWith('02')) _pose.paulo.e = 'corajoso';
  if (T === 'brilho' && _cena.startsWith('21')) { const k = ease(t, 52.0, 52.2); hemi.intensity *= 1 + 9 * k; key.intensity *= 1 + 6 * k; }
  if (T === 'ceuCinza' && _cena.startsWith('12')) { skyMat.uniforms.top.value.setRGB(0.3, 0.3, 0.31); skyMat.uniforms.hor.value.setRGB(0.42, 0.42, 0.43); }
  if (T === 'darNaoChega' && _cena.startsWith('17') && _dar) _dar.destino = _dar.destino.clone().add(V3(0, 0.6, 0));
  if (T === 'darSalta' && _cena.startsWith('17') && _dar && t >= 40.8) { const P = _dar.obj; if (P) P.position.add(V3(0.5, 0, 0)); }
  if (T === 'cotoveloVira' && _cena.startsWith('07') && t >= 14.4) { const P = _pose.paulo.arms, m = bracoPos(P, 1).mao, s0 = ramoDe(P, 1); Object.assign(P, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'pegaLonge' && _cena.startsWith('08') && t < 16.5) ROLO.position.add(V3(0.25, 0.1, 0)), _pega.forEach(g => g.P.add(V3(0.25, 0.1, 0)));
  if (T === 'roloSolto' && _cena.startsWith('08') && t < 16.5) _pega = [];
  if (T === 'pedraSolta' && _cena.startsWith('22')) _voo = new Set();
  if (T === 'balaoRosto' && _cena.startsWith('07')) { BAL_TESTE.visible = true; BAL_TESTE.position.copy(rostoCartao('paulo')).addScaledVector(praCam(rostoCartao('paulo')), 0.2); BAL_TESTE.quaternion.copy(cam.quaternion); BAL_TESTE.scale.setScalar(1); BAL_TESTE.userData.dono = 'paulo'; _bals.push(BAL_TESTE); }
  if (T === 'balaoFora' && _cena.startsWith('07')) { BAL_TESTE.visible = true; BAL_TESTE.position.copy(topoCartao('paulo')).addScaledVector(camR(), 2.0); BAL_TESTE.quaternion.copy(cam.quaternion); BAL_TESTE.scale.setScalar(1); BAL_TESTE.userData.dono = 'paulo'; _bals.push(BAL_TESTE); }
  if (T === 'luzBorda' && _cena.startsWith('23')) { const m0 = POOLS.p.find(m => m.visible); if (m0) { const P = m0.position.clone().project(cam), Q = V3(0.85, P.y, P.z).unproject(cam); POOLS.p.forEach(m => { if (m.visible) { m.position.x = Q.x; m.position.z = Q.z; } }); } }
  if (T === 'partidaCurta' && _cena.startsWith('10')) c('paulo').position.x = lerp(PL[0] - 0.3, PL[0] - 0.8, clamp((t - 20.55) / 2.2));
  if (T === 'partidaCam' && _cena.startsWith('10')) camAt([BX - 2.83 - 0.4 * (t - 20.4), 1.5, BZ + 7.8], [BX - 2.83 - 0.4 * (t - 20.4), 1.15, BZ], 44);
  if (T === 'cruzGente' && _cena.startsWith('12')) { c('paulo').position.set(CRUZ[0] + 2, 0, CRUZ[2] + 3); }
  if (T === 'cruzPerto' && _cena.startsWith('12')) camAt([CRUZ[0], 6, CRUZ[2] + 9], [CRUZ[0], 8, CRUZ[2]], 46);
  if (T === 'pequeno' && _cena.startsWith('16')) camAt([cam.position.x, cam.position.y, cam.position.z + 6], [_alvo.x, _alvo.y, _alvo.z], cam.fov);
  if (T === 'objCortado' && _cena.startsWith('03')) camAt([cam.position.x - 0.9, cam.position.y, cam.position.z], [_alvo.x - 0.9, _alvo.y, _alvo.z], cam.fov);
  if (T === 'piscaPalavra' && _cena.startsWith('23') && _pose.paulo) _pose.paulo.blink = true;
  if (T === 'cruzBorda' && _cena.startsWith('12')) { camAt(cam.position.toArray(), CRUZ, cam.fov); cam.rotateY(Math.atan(0.97 * Math.tan(cam.fov * Math.PI / 360) * W / H)); cam.updateMatrixWorld(); }
  if (T === 'canga' && _cena.startsWith('09')) { c('paulo').position.set(PF[0], 0, PF[1]); c('paulo').rotation.set(0, yawDe(c('paulo')), 0); c('paulo').updateMatrixWorld(); }
  if (T === 'bracosX' && _cena.startsWith('21') && _pose.paulo) Object.assign(_pose.paulo.arms, ikRamo(-1, 390, 540, -1), ikRamo(1, 210, 540, 1));
  if (T === 'objPequeno' && _cena.startsWith('03')) camAt([cam.position.x, cam.position.y, cam.position.z + 25], [_alvo.x, _alvo.y, _alvo.z], cam.fov);
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro();
  { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); }   // [regra 33]
  if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`);   // [regra 15]
  r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
