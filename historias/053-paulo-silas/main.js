// 053 · A prisão e a libertação de Paulo e Silas (Atos 16:16-40) — estilo Cartoon 3D. Sem texto, letras ou números.
// Linha do tempo = narração (050_prisao-libertacao-paulo-silas.mp3, 95,28 s). Deus só como luz.
// Para todas as idades: os açoites NÃO aparecem (só curativos e rosto de dor). O carcereiro nunca aponta nada para si:
// ele se assusta, Paulo grita "estamos todos aqui" e ele LARGA a espada no chão. O terremoto é tremor e poeira, sem clarões.
// Base: 050-mulher-unge (helpers, AUDIT) e 037-prisao-pedro (cela, correntes, portão, guarda).
// Lugares: o rio (x = -300), a praça de Filipos (x = -200), a prisão por fora (x = -100), a prisão por dentro (x = 0),
// a casa do carcereiro (x = 200), a casa de Lídia (x = 400).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 95.3;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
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

// ——— caixas de objetos (para a AUDIT: nenhum cartão dentro de um objeto) ———
const CAIXAS = [];
function caixa(nome, m) { m.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(m); CAIXAS.push({ nome, b, m }); return m; }

// ——— céu ———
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
const LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.2, 32), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), -14, 24, -130, 0);
const LUA_HALO = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(190, 210, 255), 0)); scene.add(LUA_HALO);
const ESTRELAS = new THREE.Group(); scene.add(ESTRELAS);
for (let i = 0; i < 160; i++) add(ESTRELAS, new THREE.Mesh(new THREE.CircleGeometry(0.35 + rnd(i * 9) * 0.45, 8), new THREE.MeshBasicMaterial({ color: '#f4f0ff', fog: false })), -420 + rnd(i * 3) * 1100, 40 + rnd(i * 5) * 200, -330, 0);
const SOL = add(scene, new THREE.Mesh(new THREE.CircleGeometry(6, 32), new THREE.MeshBasicMaterial({ color: '#ffe2a0', fog: false })), -300, 8, -200, 0);
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
for (let i = 0; i < 20; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [-300, -200, 400, -100][i % 4];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 4 | 0) - 2) * 45 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const lajeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(70,55,40,.45)'; g.lineWidth = 5; for (let y = 0; y <= 512; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 128 % 2) * 64; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 128); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,220' : '120,100,80'},${.06 + rnd(i * 3) * .08})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 11) * 512, 6 + rnd(i) * 14, 4 + rnd(i + 2) * 8); } }, rep);
const paredeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(80,60,40,.35)'; g.lineWidth = 4; for (let y = 0; y <= 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 64 % 2) * 64; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } } }, rep);
const pedraTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(40,36,40,.45)'; g.lineWidth = 5; for (let y = 0; y <= 512; y += 96) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 96 % 2) * 80; x <= 512; x += 160) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 96); g.stroke(); } }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,230,230' : '60,60,70'},${.05 + rnd(i * 3) * .08})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 11) * 512, 8 + rnd(i) * 16, 5 + rnd(i + 2) * 9); } }, rep);
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor, y0 = 0) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
}
function palmeira(x, z, h) {
  const G = new THREE.Group(); scene.add(G);
  for (let i = 0; i < 6; i++) { const k = i / 6; add(G, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
  return G;
}
function arvore(x, z, s = 1) {
  add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, 0.8 * s, z, 0.025);
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon('#6a9a4a')), x + dx * s, dy * s, z, 0.03).scale.set(1.2, 0.8, 1);
}

// ——— brilhos e chamas ———
const GLOWS = Array.from({ length: 30 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 190, 110))); scene.add(m); return m; });
const GLOWS_B = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 236, 190))); scene.add(m); return m; });
let _gi = 0, _gb = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
function glowB(x, y, z, s, o) { const m = GLOWS_B[_gb++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
const CHAMAS = [];
function chama(x, y, z, s = 1) {
  const a = new THREE.Mesh(new THREE.ConeGeometry(0.2 * s, 0.6 * s, 10), new THREE.MeshBasicMaterial({ color: '#ff8a2a', fog: false })); a.position.set(x, y + 0.3 * s, z); scene.add(a);
  const b = new THREE.Mesh(new THREE.ConeGeometry(0.13 * s, 0.42 * s, 10), new THREE.MeshBasicMaterial({ color: '#ffc040', fog: false })); b.position.set(x, y + 0.21 * s, z + 0.03); scene.add(b);
  const o = { a, b, x, y, z, s }; CHAMAS.push(o); return o;
}
function chamasVivas(t) { for (const f of CHAMAS) { for (const [m, ph] of [[f.a, 0], [f.b, 1.3]]) { const ww = 1 + Math.sin(t * 5 + ph + f.x) * 0.06; m.scale.set(2 - ww, ww, 2 - ww); } } }
function tochaParede(x, y, z) {
  add(scene, new THREE.Mesh(box(0.12, 0.12, 0.12), toon('#4a3a2a')), x, y - 0.25, z, 0.015);
  add(scene, new THREE.Mesh(cil(0.05, 0.035, 0.55, 8), toon('#6a4a2a')), x, y - 0.1, z, 0.015);
  return chama(x, y + 0.12, z, 0.45);
}
const tochas = (L, o = 0.5) => { for (const f of L) glow(f.x, f.y + 0.28, f.z + 0.05, 0.75, o); };

// ——— grade de ferro ———
const ferroMat = toon('#5a5f6a'), ferroClaro = toon('#7a808c');
function grade(parent, w, h, passo = 0.24, r = 0.032) {
  const g = new THREE.Group(); parent.add(g);
  for (let x = -w / 2 + passo / 2; x < w / 2; x += passo) add(g, new THREE.Mesh(cil(r, r, h, 8), ferroMat), x, h / 2, 0, 0.012);
  for (const y of [0.12, h * 0.5, h - 0.1]) add(g, new THREE.Mesh(box(w, 0.09, 0.07), ferroClaro), 0, y, 0, 0.014);
  return g;
}

// ═════════ O RIO (x = -300): margem com árvores; o "lugar de oração" (mulheres de joelhos à beira d'água) ═════════
const RX = -300;
{
  add(scene, new THREE.Mesh(box(120, 0.06, 60), toon('#ffffff', { map: chaoTx('#c8b47a', 30) })), RX, 0, 0, 0);
  add(scene, new THREE.Mesh(box(120, 0.05, 30), toon('#4a90c8')), RX, 0.04, -22, 0);
  add(scene, new THREE.Mesh(box(120, 0.05, 1.2), toon('#8ab0c8')), RX, 0.05, -7.2, 0);
  add(scene, new THREE.Mesh(box(120, 0.05, 2.2), toon('#d2bc88')), RX, 0.035, 0.6, 0);   // a trilha
  for (let i = 0; i < 9; i++) arvore(RX - 16 + i * 4 + rnd(i) * 1.5, -5 - rnd(i * 3) * 1.5, 0.9 + rnd(i * 7) * 0.3);
  for (const x of [-9, 11]) palmeira(RX + x, -3.6, 4.2);
  for (let i = 0; i < 5; i++) { const m = add(scene, new THREE.Mesh(esfera(1, 20, 10), toon(['#8aa860', '#7a9850'][i % 2])), RX - 30 + i * 15, 0, -40, 0); m.scale.set(9, 3 + rnd(i), 2); }
}

// ═════════ A PRAÇA DE FILIPOS (x = -200): casas, a mesa dos donos, o tribunal dos magistrados, a porta da cidade ═════════
const PX = -200;
const PALMAS_PRACA = [];
const MESA_D = V3(PX - 3.2, 0, -1.6);          // a mesa dos donos (moedas)
const TRIB = V3(PX + 4.0, 0, -3.6);            // o tribunal (estrado)
const PORTAO = V3(PX - 12, 0, -3.0);           // a porta da cidade
let PILHA;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: lajeTx('#c8b490', 30) })), PX, 0, -20, 0);
  for (let i = 0; i < 16; i++) { const x = PX - 28 + i * 3.8; if (x > PORTAO.x - 3 && x < PORTAO.x + 3) continue; casa(x, -8.5 - rnd(i) * 0.8, 3.4, 2.8 + rnd(i * 5) * 1.6, 3, ['#efe4cc', '#e6dcc4', '#f2e8d4'][i % 3]); }
  for (const x of [-7, 9, 14]) PALMAS_PRACA.push(palmeira(PX + x, -6.2, 4.4));
  // a mesa dos donos, com toldo
  caixa('mesa dos donos', add(scene, new THREE.Mesh(box(1.5, 0.82, 0.7), toon('#8a5a34')), MESA_D.x, 0.41, MESA_D.z, 0.03));
  add(scene, new THREE.Mesh(box(1.6, 0.06, 0.8), toon('#a8703a')), MESA_D.x, 0.85, MESA_D.z, 0.02);
  for (const dx of [-0.85, 0.85]) add(scene, new THREE.Mesh(cil(0.04, 0.04, 2.1, 6), toon('#6a4a2a')), MESA_D.x + dx, 1.05, MESA_D.z - 0.45, 0.012);
  add(scene, new THREE.Mesh(box(2.0, 0.06, 1.2), toon('#3a7a5a')), MESA_D.x, 2.1, MESA_D.z - 0.2, 0.02);
  PILHA = new THREE.Group(); PILHA.position.set(MESA_D.x + 0.2, 0.88, MESA_D.z + 0.05); scene.add(PILHA);
  const ouro = toon('#f2c230', { emissive: new THREE.Color('#ffcf70'), emissiveIntensity: 0.2 });
  for (const [dx, dz, n] of [[0, 0, 9], [0.2, 0.06, 7], [-0.2, 0.05, 6], [0.1, -0.15, 8], [-0.1, -0.16, 5]]) for (let i = 0; i < n; i++) add(PILHA, new THREE.Mesh(cil(0.075, 0.075, 0.03, 16), ouro), dx + (rnd(i + dx * 9) - 0.5) * 0.015, 0.015 + i * 0.033, dz, 0.01);
  // o tribunal: estrado de pedra com degraus e duas colunas
  caixa('estrado', add(scene, new THREE.Mesh(box(4.2, 0.5, 2.4), toon('#ffffff', { map: lajeTx('#d8cbb0', 2) })), TRIB.x, 0.25, TRIB.z, 0.04));
  add(scene, new THREE.Mesh(box(2.0, 0.25, 0.5), toon('#d0c2a6')), TRIB.x, 0.125, TRIB.z + 1.45, 0.03);
  for (const dx of [-1.8, 1.8]) { add(scene, new THREE.Mesh(cil(0.2, 0.24, 3.4, 14), toon('#f2ead8')), TRIB.x + dx, 2.2, TRIB.z - 0.9, 0.03); add(scene, new THREE.Mesh(box(0.6, 0.2, 0.6), toon('#d8cbb0')), TRIB.x + dx, 3.95, TRIB.z - 0.9, 0.02); }
  add(scene, new THREE.Mesh(box(4.4, 0.35, 0.7), toon('#d8cbb0')), TRIB.x, 4.2, TRIB.z - 0.9, 0.03);
  add(scene, new THREE.Mesh(box(2.6, 2.6, 0.08), toon('#a82a32')), TRIB.x, 2.0, TRIB.z - 1.15, 0.02);   // o pano vermelho atrás dos magistrados
  // a porta da cidade: duas torres e o arco
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(2.2, 5.2, 2.2), toon('#ffffff', { map: pedraTx('#c8b898', 2) })), PORTAO.x + s * 2.4, 2.6, PORTAO.z, 0.05);
  add(scene, new THREE.Mesh(box(2.8, 1.2, 2.2), toon('#ffffff', { map: pedraTx('#c8b898', 1) })), PORTAO.x, 4.4, PORTAO.z, 0.05);
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(box(0.6, 0.45, 2.2), toon('#b8a888')), PORTAO.x - 3.3 + i * 1.1, 5.4, PORTAO.z, 0.03);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.8), new THREE.MeshBasicMaterial({ color: '#f6e2b8', fog: false })), PORTAO.x, 1.9, PORTAO.z - 1.2, 0);   // a estrada clara lá fora
}

// ═════════ A PRISÃO POR FORA (x = -100): muro de pedra, portão de ferro, tochas ═════════
const PF = -100;
let FOLHA_E, FOLHA_D; const TOCHAS_FORA = [];
{
  add(scene, new THREE.Mesh(box(120, 0.06, 80), toon('#ffffff', { map: chaoTx('#a89874', 30) })), PF, 0, -10, 0);
  const muro = '#9c9488';
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(7.8, 4.6, 0.7), toon('#ffffff', { map: pedraTx(muro, 2) })), PF + s * 5.1, 2.3, -4.35, 0.05);
  add(scene, new THREE.Mesh(box(2.4, 1.5, 0.7), toon('#ffffff', { map: pedraTx(muro, 1) })), PF, 3.85, -4.35, 0.05);
  add(scene, new THREE.Mesh(box(18.2, 0.35, 1.0), toon('#7a7468')), PF, 4.75, -4.35, 0.04);
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(box(0.9, 0.5, 1.0), toon('#7a7468')), PF - 8.5 + i * 2.12, 5.15, -4.35, 0.03);
  add(scene, new THREE.Mesh(box(14, 7, 5), toon('#ffffff', { map: pedraTx('#8a8478', 3) })), PF, 3.5, -16.5, 0.06);
  add(scene, new THREE.Mesh(box(18, 0.07, 9.5), toon('#ffffff', { map: lajeTx('#8c8478', 6) })), PF, 0.0, -9.4, 0);
  for (const s of [-1, 1]) {
    const piv = new THREE.Group(); piv.position.set(PF + s * 1.2, 0, -4.0); scene.add(piv);
    const f = grade(piv, 1.18, 3.0, 0.2, 0.035); f.position.x = -s * 0.59;
    if (s < 0) FOLHA_E = piv; else FOLHA_D = piv;
  }
  for (const s of [-1, 1]) TOCHAS_FORA.push(tochaParede(PF + s * 1.85, 2.6, -3.85));
  for (let i = 0; i < 8; i++) { const x = PF - 26 + i * 3.6; if (Math.abs(x - PF) < 10) continue; casa(x, -6.2, 3.2, 2.8 + rnd(i) * 1.2, 3, '#c8b490'); }
}

// ═════════ A PRISÃO POR DENTRO (x = 0): três celas lado a lado (C1 x=-3,2, C2 x=0 = Paulo e Silas, C3 x=3,2), corredor, o posto do carcereiro ═════════
const CELAS = [-3.2, 0, 3.2];
const PORTAS = [];   // as portas de barras (giram na dobradiça)
const GRADES = new THREE.Group(); scene.add(GRADES);   // grades da frente das celas: somem nos planos de dentro da cela (a câmera fica "além" delas)
const TOCHAS_DENTRO = [];
let TRONCO_TOP;
const ANEL = [V3(-1.05, 0.9, -3.0), V3(1.05, 0.9, -3.0)];   // argolas da parede (as correntes de Paulo e de Silas)
const PZ = -2.15, PSX = 0.45;   // Paulo em (-0,45, PZ), Silas em (+0,45, PZ)
const TZ = -1.72;               // o tronco (cepo) na frente dos pés
const POSTO = V3(6.1, 0, 1.35); // o banquinho do carcereiro
{
  add(scene, new THREE.Mesh(box(24, 0.06, 14), toon('#ffffff', { map: pedraTx('#7a7266', 6) })), 1.5, 0, 0, 0);
  add(scene, new THREE.Mesh(box(16, 4.0, 0.5), toon('#ffffff', { map: pedraTx('#8a8276', 4) })), 1.6, 2.0, -3.45, 0.04);
  for (const x of [-4.8, -1.6, 1.6, 4.8]) add(scene, new THREE.Mesh(box(0.4, 4.0, 3.4), toon('#ffffff', { map: pedraTx('#857d70', 2) })), x, 2.0, -1.7, 0.04);
  add(scene, new THREE.Mesh(box(0.5, 4.0, 8), toon('#ffffff', { map: pedraTx('#857d70', 3) })), -5.2, 2.0, 0.5, 0.04);
  add(scene, new THREE.Mesh(box(16, 0.3, 8), toon('#4a4038')), 1.6, 4.0, 0.5, 0);   // teto
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(box(0.25, 0.25, 8), toon('#5a4a38')), -4 + i * 2.2, 3.8, 0.5, 0.02);
  // as grades da frente de cada cela (z = 0) com a porta no meio
  for (const cx of CELAS) {
    for (const s of [-1, 1]) { const g = grade(GRADES, 0.9, 3.0, 0.22, 0.032); g.position.set(cx + s * 0.95, 0, 0); }
    add(GRADES, new THREE.Mesh(box(3.0, 0.22, 0.2), toon('#5a5650')), cx, 3.1, 0, 0.02);
    const piv = new THREE.Group(); piv.position.set(cx - 0.5, 0, 0); GRADES.add(piv);
    const pg = grade(piv, 1.0, 2.9, 0.2, 0.032); pg.position.x = 0.5;
    add(piv, new THREE.Mesh(box(0.14, 0.2, 0.12), toon('#3a3a40')), 0.92, 1.4, 0.06, 0.012);
    PORTAS.push(piv);
    for (let i = 0; i < 18; i++) add(scene, new THREE.Mesh(box(0.45 + rnd(i) * 0.3, 0.025, 0.05), toon(rnd(i * 3) > .5 ? '#c8a850' : '#b0903e')), cx - 1.2 + rnd(i * 7 + cx) * 2.4, 0.04, -3.0 + rnd(i * 11) * 0.5, 0).rotation.y = rnd(i * 5) * 3;
  }
  // argolas e o tronco (cepo de madeira com os furos) de Paulo e Silas
  for (const A of ANEL) { add(scene, new THREE.Mesh(box(0.12, 0.12, 0.08), toon('#3a3a40')), A.x, A.y, A.z - 0.05, 0.01); const r = add(scene, new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.018, 8, 16), toon('#8a909a')), A.x, A.y - 0.06, A.z, 0.008); }
  caixa('tronco', add(scene, new THREE.Mesh(box(1.9, 0.16, 0.24), toon('#7a5232')), 0, 0.08, TZ, 0.03));
  TRONCO_TOP = new THREE.Group(); TRONCO_TOP.position.set(0, 0.16, TZ); scene.add(TRONCO_TOP);
  add(TRONCO_TOP, new THREE.Mesh(box(1.9, 0.14, 0.24), toon('#8a5e3a')), 0, 0.07, 0, 0.03);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.14, 0.36, 0.3), toon('#5a3a22')), s * 1.02, 0.18, TZ, 0.02);
  // o corredor: tochas nos pilares, o posto do carcereiro, a escada da saída
  for (const x of [-1.6, 1.6, 4.8]) TOCHAS_DENTRO.push(tochaParede(x, 2.4, 0.3));
  add(scene, new THREE.Mesh(cil(0.22, 0.25, 0.45, 10), toon('#6a4a2a')), POSTO.x, 0.225, POSTO.z - 0.35, 0.02);
  add(scene, new THREE.Mesh(box(0.5, 4.0, 4.0), toon('#ffffff', { map: pedraTx('#857d70', 2) })), 8.6, 2.0, 1.0, 0.04);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(box(1.2, 0.2, 0.4), toon('#6a6258')), 7.6, 0.1 + i * 0.2, -1.6 - i * 0.35, 0.02);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.2), new THREE.MeshBasicMaterial({ color: '#1a2448' })), 7.6, 2.4, -3.18, 0);
  TOCHAS_DENTRO.push(tochaParede(6.9, 2.4, -3.15));
}
// os pés de Paulo e de Silas, saindo pelos furos do tronco (3D, na frente do cepo)
const PES = [];
for (const [x, pele] of [[-PSX, '#d9a87e'], [PSX, '#c99a72']]) for (const s of [-1, 1]) {
  const m = add(scene, new THREE.Mesh(esfera(0.06, 12, 10), toon(pele)), x + s * 0.09, 0.16, TZ + 0.13, 0.012); m.scale.set(0.75, 1.1, 0.55); PES.push(m); }

// ═════════ A CASA DO CARCEREIRO (x = 200): sala quente com mesa baixa; o pátio com o tanque de água ═════════
const CX = 200;
const TANQUE = V3(CX + 8, 0, -2.6);
const LAMPS = [];
{
  add(scene, new THREE.Mesh(box(30, 0.06, 16), toon('#ffffff', { map: lajeTx('#a8845a', 6) })), CX + 4, 0, -1, 0);
  add(scene, new THREE.Mesh(box(10, 4.0, 0.5), toon('#ffffff', { map: paredeTx('#d8b888', 3) })), CX, 2.0, -3.6, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.5, 4.0, 8), toon('#ffffff', { map: paredeTx('#d0b080', 3) })), CX + s * 5.0, 2.0, -0.4, 0.04);
  add(scene, new THREE.Mesh(box(10.5, 0.2, 8.5), toon('#6a4a30')), CX, 4.0, -0.4, 0);
  caixa('mesa', add(scene, new THREE.Mesh(box(2.2, 0.5, 0.8), toon('#8a5a34')), CX, 0.25, -1.4, 0.03));
  add(scene, new THREE.Mesh(box(2.3, 0.05, 0.9), toon('#f2ead8')), CX, 0.52, -1.4, 0.012);
  add(scene, new THREE.Mesh(box(2.4, 0.03, 1.6), toon('#a84a3a')), CX, 0.03, -2.2, 0);
  add(scene, new THREE.Mesh(box(2.2, 0.1, 0.35), toon('#8a5a32')), CX + 2.6, 2.0, -3.3, 0.02);
  for (const dx of [-0.6, 0, 0.6]) add(scene, new THREE.Mesh(esfera(0.17, 12, 10), toon(['#b8683a', '#c89058', '#a85a3a'][(dx * 10 + 6) % 3 | 0])), CX + 2.6 + dx, 2.22, -3.3, 0.015).scale.set(1, 1.3, 1);
  for (const dx of [-3.4, 3.4]) { add(scene, new THREE.Mesh(box(0.5, 0.06, 0.3), toon('#7a5030')), CX + dx, 2.3, -3.25, 0.01); chama(CX + dx, 2.36, -3.2, 0.22); LAMPS.push(V3(CX + dx, 2.5, -3.1)); }
  // o pátio (à direita, céu da noite): muro baixo, o tanque de pedra com água, lamparinas
  add(scene, new THREE.Mesh(box(10, 1.6, 0.4), toon('#ffffff', { map: pedraTx('#b8a888', 3) })), TANQUE.x, 0.8, -5.0, 0.04);
  caixa('tanque', add(scene, new THREE.Mesh(box(2.4, 0.55, 1.2), toon('#ffffff', { map: pedraTx('#a89878', 1) })), TANQUE.x, 0.275, TANQUE.z, 0.04));
  add(scene, new THREE.Mesh(box(2.1, 0.05, 0.9), toon('#5aa8d8', { emissive: new THREE.Color('#2a6a9a'), emissiveIntensity: 0.25 })), TANQUE.x, 0.52, TANQUE.z, 0);
  for (const dx of [-2.6, 2.6]) { add(scene, new THREE.Mesh(cil(0.06, 0.06, 1.6, 6), toon('#6a4a2a')), TANQUE.x + dx, 0.8, -4.6, 0.012); chama(TANQUE.x + dx, 1.62, -4.6, 0.3); LAMPS.push(V3(TANQUE.x + dx, 1.85, -4.5)); }
}
const BACIA = new THREE.Group(); scene.add(BACIA);
{ const pts = []; for (let i = 0; i <= 10; i++) { const k = i / 10; pts.push(new THREE.Vector2(0.1 + 0.2 * Math.sin(k * Math.PI / 2), k * 0.16)); }
  add(BACIA, new THREE.Mesh(new THREE.LatheGeometry(pts, 24), toon('#b8683a', { side: THREE.DoubleSide })), 0, 0, 0, 0);
  add(BACIA, new THREE.Mesh(new THREE.CircleGeometry(0.27, 24), toon('#6ab8e0')), 0, 0.12, 0, 0).rotation.x = -Math.PI / 2; }
const PRATO = new THREE.Group(); scene.add(PRATO);
{ add(PRATO, new THREE.Mesh(cil(0.2, 0.15, 0.04, 20), toon('#d8c8a8')), 0, 0.02, 0, 0.012);
  for (const [dx, dz] of [[-0.06, 0], [0.07, 0.03]]) add(PRATO, new THREE.Mesh(esfera(0.09, 14, 10), toon('#d89a4a')), dx, 0.07, dz, 0.012).scale.set(1, 0.55, 1);
  add(PRATO, new THREE.Mesh(esfera(0.05, 10, 8), toon('#7a3a8a')), 0.0, 0.08, -0.09, 0.01); }
const PANO = add(scene, new THREE.Mesh(box(0.16, 0.1, 0.03), toon('#f6f1e4')), 0, -5, 0, 0.01);

// ═════════ A CASA DE LÍDIA (x = 400, dia): pátio, fachada, panos de púrpura secando ═════════
const LX = 400;
{
  add(scene, new THREE.Mesh(box(60, 0.06, 40), toon('#ffffff', { map: lajeTx('#d8c49c', 10) })), LX, 0, -5, 0);
  add(scene, new THREE.Mesh(box(12, 4.2, 3), toon('#ffffff', { map: paredeTx('#efe0c0', 3) })), LX, 2.1, -6.0, 0.05);
  add(scene, new THREE.Mesh(box(12.4, 0.25, 3.4), toon('#9a6a3a')), LX, 4.3, -6.0, 0.03);
  add(scene, new THREE.Mesh(box(1.3, 2.3, 0.1), toon('#6a4a32')), LX - 3.2, 1.15, -4.45, 0.02);
  for (const dx of [-5.2, 4.8]) add(scene, new THREE.Mesh(cil(0.05, 0.05, 2.6, 6), toon('#6a4a2a')), LX + dx, 1.3, -3.6, 0.012);
  add(scene, new THREE.Mesh(cil(0.012, 0.012, 10, 4), toon('#4a3a2a')), LX - 0.2, 2.5, -3.6, 0).rotation.z = Math.PI / 2;
  for (let i = 0; i < 6; i++) { const m = add(scene, new THREE.Mesh(box(1.1, 1.3, 0.03), toon(['#7a2a8a', '#9a3a9a', '#6a2a7a'][i % 3])), LX - 4.4 + i * 1.6, 1.85, -3.6, 0.012); m.rotation.y = (rnd(i) - 0.5) * 0.2; }
  for (const x of [-8, 8]) palmeira(LX + x, -3.4, 4.2);
}

// ——— correntes (3D) ———
const ELO_GEO = new THREE.TorusGeometry(0.032, 0.011, 6, 12);
const eloMat = toon('#9aa0aa');
const CORRENTES = Array.from({ length: 2 }, () => Array.from({ length: 20 }, () => { const m = add(scene, new THREE.Mesh(ELO_GEO, eloMat), 0, -5, 0, 0.006); m.scale.set(1, 1.5, 1); return m; }));
const ARGOLAS = Array.from({ length: 2 }, () => add(scene, new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.02, 8, 16), eloMat), 0, -5, 0, 0.008));
const _tg = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
function corrente(i, A, B, comp = 1.6) {
  const d = A.distanceTo(B), sag = Math.max(0.05, (comp - d) * 0.55), M = A.clone().lerp(B, 0.5); M.y -= sag;
  const els = CORRENTES[i], n = els.length;
  for (let k = 0; k < n; k++) { const s = k / (n - 1), a = (1 - s) * (1 - s), b = 2 * s * (1 - s), c = s * s;
    const P = V3(A.x * a + M.x * b + B.x * c, A.y * a + M.y * b + B.y * c, A.z * a + M.z * b + B.z * c); P.y = Math.max(P.y, 0.04);
    const m = els[k]; m.visible = true; m.position.copy(P);
    _tg.set(2 * (1 - s) * (M.x - A.x) + 2 * s * (B.x - M.x), 2 * (1 - s) * (M.y - A.y) + 2 * s * (B.y - M.y), 2 * (1 - s) * (M.z - A.z) + 2 * s * (B.z - M.z)).normalize();
    _q.setFromUnitVectors(V3(0, 1, 0), _tg); _q2.setFromAxisAngle(V3(0, 1, 0), k % 2 ? Math.PI / 2 : 0); m.quaternion.copy(_q).multiply(_q2);
  }
}
function argola(i, P, rot = 0) { const m = ARGOLAS[i]; m.visible = true; m.position.copy(P); m.rotation.set(Math.PI / 2 - 0.2, rot, 0); }

// ——— a espada (3D, sempre na mão ESQUERDA do carcereiro, de ponta para o chão; nunca apontada para ele) ———
const ESPADA = new THREE.Group(); scene.add(ESPADA);
{ add(ESPADA, new THREE.Mesh(box(0.06, 0.56, 0.015), toon('#d8dce4')), 0, -0.36, 0, 0.012);
  add(ESPADA, new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.08, 4), toon('#d8dce4')), 0, -0.68, 0, 0.01).rotation.x = Math.PI;
  add(ESPADA, new THREE.Mesh(box(0.2, 0.035, 0.04), toon('#d8a83a')), 0, -0.07, 0, 0.012);
  add(ESPADA, new THREE.Mesh(cil(0.022, 0.022, 0.14, 8), toon('#7a4a2a')), 0, 0.01, 0, 0.01); }

// ——— o jarro do batismo (3D) e a água ———
const JARRO = new THREE.Group(); scene.add(JARRO);
{ const jp = []; for (let i = 0; i <= 14; i++) { const k = i / 14; jp.push(new THREE.Vector2(0.05 + 0.08 * Math.sin(k * Math.PI) * (k < 0.8 ? 1 : 0.5) + (k > 0.85 ? 0.015 : 0), k * 0.32 - 0.16)); }
  add(JARRO, new THREE.Mesh(new THREE.LatheGeometry(jp, 20), toon('#c87a48')), 0, 0, 0, 0);
  add(JARRO, new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 8, 20), toon('#9a5a32')), 0, 0.16, 0, 0).rotation.x = Math.PI / 2; }
const AGUA = new THREE.Mesh(cil(0.03, 0.045, 1, 10), new THREE.MeshBasicMaterial({ color: '#7ac8f4', transparent: true, opacity: 0.9, fog: false })); scene.add(AGUA);
const GOTAS = Array.from({ length: 10 }, () => { const m = new THREE.Mesh(esfera(0.022, 8, 6), new THREE.MeshBasicMaterial({ color: '#9ad8f8', fog: false })); scene.add(m); return m; });

// ——— poeira e pedrinhas do terremoto (cinza, opacas: nada de brilho) ———
const poCv = (() => { const c = canvas(64, 64), g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(176,160,136,.9)'); gr.addColorStop(1, 'rgba(176,160,136,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return c; })();
const POEIRA = Array.from({ length: 70 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(poCv), transparent: true, depthWrite: false, fog: false })); scene.add(m); return m; });
let _po = 0;
function po(P, s, o, cor = '#b0a088') { const m = POEIRA[_po++]; if (!m || o <= 0.01) return; m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; m.material.color.set(cor); }
const PEDRINHAS = Array.from({ length: 14 }, (_, i) => add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.035 + rnd(i) * 0.03, 0), toon('#8a8276')), 0, -5, 0, 0.008));

// ——— nuvenzinhas cinzentas (o "espírito de adivinhação": giram em volta da cabeça, acima do rosto) ———
const NUVENS = Array.from({ length: 6 }, () => { const g = new THREE.Group(); scene.add(g); const mat = toon('#6a6478');
  for (const [dx, dy, r] of [[0, 0, 0.1], [-0.09, -0.02, 0.07], [0.09, -0.025, 0.075], [0.03, 0.05, 0.07]]) add(g, new THREE.Mesh(esfera(r, 14, 10), mat), dx, dy, 0, 0.012).scale.set(1.2, 0.85, 0.7);
  return g; });
let _nv = 0;
function nuvem(P, s) { const g = NUVENS[_nv++]; if (!g || s <= 0.01) return; g.visible = true; g.position.copy(P); g.quaternion.copy(cam.quaternion); g.scale.setScalar(s); }

// ——— personagens ———
const GUARDA = { armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' };
const ELENCO = {
  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  silas: { pele: '#c99a72', manto: '#2e6a7a', barra: '#e8dcc0', faixa: '#6a4a2a', cabelo: '#5a3a22', estilo: 'curto', barba: '#5a3a22' },
  serva: { pele: '#d0a07a', manto: '#8a7a5a', faixa: '#5a4a32', cabelo: '#2a1d16', estilo: 'longo', capuz: '#a89878', cilios: true },
  dono1: { pele: '#e2b48c', manto: '#3a8a4a', barra: '#f2c230', faixa: '#f2c230', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', colar: '#f2c230', turbante: '#f2c230', turbante2: '#3a8a4a' },
  dono2: { pele: '#c08a60', manto: '#a8582a', barra: '#f2e6c8', faixa: '#5a2a2a', cabelo: '#5a3a22', estilo: 'careca', barba: '#5a3a22', colar: '#f2c230' },
  mag1: { pele: '#e2b98f', manto: '#f2ece0', barra: '#7a2a8a', faixa: '#7a2a8a', cabelo: '#8a8680', estilo: 'curto', capa: '#7a2a8a' },
  mag2: { pele: '#d9a87e', manto: '#f2ece0', barra: '#7a2a8a', faixa: '#7a2a8a', cabelo: '#2a1d16', estilo: 'curto', capa: '#7a2a8a' },
  carc: { pele: '#d0a07a', manto: '#8a3a2a', armadura: '#a88040', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  esposa: { pele: '#e2b48c', manto: '#5a8a9a', faixa: '#2a4a5a', cabelo: '#4a2a1a', estilo: 'longo', capuz: '#e8d8b8', cilios: true },
  filho1: { pele: '#d9a87e', manto: '#d8a040', faixa: '#7a4a2a', cabelo: '#2a1d16', estilo: 'curto' },
  filha2: { pele: '#e2b48c', manto: '#c86a8a', faixa: '#f2e6c8', cabelo: '#4a2a1a', estilo: 'longo', cilios: true },
  pr1: { pele: '#b98a62', manto: '#6a6458', faixa: '#3a342c', cabelo: '#1e1612', estilo: 'curto', barba: '#3a2e26' },
  pr2: { pele: '#e2b98f', manto: '#7a6a52', faixa: '#4a3a2a', cabelo: '#8a8680', estilo: 'careca', barba: '#a8a49c' },
  pr3: { pele: '#c99a72', manto: '#5a6a6a', faixa: '#2a3a3a', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  pr4: { pele: '#d0a07a', manto: '#6a5a4a', faixa: '#3a2e26', cabelo: '#2a1d16', estilo: 'curto' },
  g1: { pele: '#d9a87e', manto: '#a83a2a', ...GUARDA }, g2: { pele: '#c08a60', manto: '#a83a2a', ...GUARDA },
  lidia: { pele: '#d9a87e', manto: '#6a2a7a', barra: '#e8c060', faixa: '#e8c060', cabelo: '#2a1d16', estilo: 'longo', capuz: '#b88ad0', cilios: true },
  c1: { pele: '#c99a72', manto: '#6a8a4a', faixa: '#3a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  c2: { pele: '#e2b48c', manto: '#8a5a3a', faixa: '#f2e6c8', capuz: '#c98a6a', cilios: true, estilo: 'longo', cabelo: '#4a2a1a' },
  c3: { pele: '#b98a62', manto: '#4a7a9a', faixa: '#2a3a4a', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  m1: { pele: '#d9a87e', manto: '#7a5a8a', faixa: '#4a3a5a', capuz: '#c8c0b0', cilios: true, estilo: 'longo', cabelo: '#2a1d16' },
  m2: { pele: '#c99a72', manto: '#a8683a', faixa: '#5a3a1a', capuz: '#e2c8a0', cilios: true, estilo: 'longo', cabelo: '#2a1d16' },
  povo1: { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo2: { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  povo3: { pele: '#b98a62', manto: '#6a5a4a', faixa: '#3a2e26', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  povo4: { pele: '#e2b98f', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  povo5: { pele: '#d0a07a', manto: '#3a7a6a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#a85a5a', cilios: true },
  povo6: { pele: '#c99a72', manto: '#9a6a3a', faixa: '#4a3a2a', cabelo: '#4a2c1a', estilo: 'curto' },
  povo7: { pele: '#e2b48c', manto: '#7a7aa8', faixa: '#3a3a5a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo8: { pele: '#b98a62', manto: '#b8a060', barra: '#6a4a2a', cabelo: '#1e1612', estilo: 'longo', capuz: '#5a7aa8', cilios: true },
};
const HD = { paulo: 2.4, silas: 2.2, serva: 2.0, carc: 2.2, dono1: 1.7, dono2: 1.7, mag1: 1.6, mag2: 1.6, lidia: 1.6 };
const ESCALA = { serva: 0.96, filho1: 0.66, filha2: 0.6 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.25, c = canvas(800 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {}, _passos = [];
function pessoa(k, x, z, p, luzc, y = 0) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(ESCALA[k] || 1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, ch: p.chao ? 1 : 0, e: p.e };
  { const po = _pose[k], dy = 210 * po.aj + 150 * po.sd + 330 * po.ch; po.maos = [];   // [053 revisão] mãos de gesto (erguidas acima da cintura), para a AUDIT
    for (const sd of [-1, 1]) { const a = sd < 0 ? p.armL : p.armR, b = sd < 0 ? p.bendL : p.bendR; if (a === undefined || p.maoBoca || p.silencio || p.cruza) continue; const [u, v] = maoXY(sd, a, b); if (v < 620) po.maos.push(rotCard(u, v + dy, p.lean || 0)); } }
  if (p.walk !== undefined) _passos.push({ k, x, z });
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESCALA[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
// um ponto do cartão um pouco À FRENTE dele (na direção da câmera)
function naFrente(k, u, v, f = 0.05) { const P = doCartao(k, u, v), m = cards[k].m, a = yawDe(m); return P.add(V3(Math.sin(a) * f, 0, Math.cos(a) * f)); }
const passo = (t, f = 6.5, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v) {
  const sx = OMBRO[side], sy = 455, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const maoXY = (side, a, b) => { const sx = OMBRO[side], a1 = a * side, ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, a2 = a1 + b * side; return [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120]; };
const argolaUV = (side, a, b) => { const sx = OMBRO[side], a1 = a * side, ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, a2 = a1 + b * side, hx = ex + Math.sin(a2) * 120, hy = ey + Math.cos(a2) * 120, L = Math.hypot(hx - ex, hy - ey) || 1; return [hx - (hx - ex) / L * 34, hy - (hy - ey) / L * 34]; };
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; return o; };
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const FRENTE_ALTO = { ...ik(-1, 222, 480), ...ik(1, 378, 480) };   // [053 revisão] sentado no tronco: mãos à frente, acima da trave
const ABRE_ALTO = { ...ik(-1, 118, 470), ...ik(1, 482, 470), palmas: true };   // mãos livres, abertas para cima
const abreMaos = k => ({ ...ik(-1, lerp(222, 118, k), lerp(480, 470, k)), ...ik(1, lerp(378, 482, k), lerp(480, 470, k)), ...(k > 0.5 ? { palmas: true } : {}) });   // interpola os ALVOS (não os ângulos): a mão nunca desce atrás da trave
const ORA_ALTO = { ...ik(-1, 264, 470), ...ik(1, 336, 470) };   // [053 revisão] mãos postas na altura do peito: ficam ACIMA da trave do tronco
const COLO = { ...ik(-1, 232, 650), ...ik(1, 368, 650) };
const FRENTE = { ...ik(-1, 236, 590), ...ik(1, 364, 590) };
const PALMA_D = { ...ik(-1, 250, 640), ...ik(1, 390, 620), palmas: 'd' };
const PALMA_E = { ...ik(1, 350, 640), ...ik(-1, 210, 620), palmas: 'e' };
const PARA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 500, 540), palmas: 'd' };      // "pare!": a palma estendida para a direita da tela, à frente do peito
const PALMAS_S = { ...ik(-1, 190, 640), ...ik(1, 410, 640), palmas: true };
const PALMAS = { ...ik(-1, 130, 600), ...ik(1, 470, 600), palmas: true };
const ALTO = { ...ik(-1, 175, 430), ...ik(1, 425, 430), palmas: true };
const APONTA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 500, 520) };
const APONTA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 100, 520) };
const APONTA_CIMA = { armL: 0.3, bendL: -0.3, ...ik(1, 520, 120) };   // [053 revisão] braço quase reto, para fora e para o alto (não coça a cabeça)
const PEITO = { armL: 0.3, bendL: -0.3, ...ik(1, 322, 505) };
const PUXA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 520, 600) };                     // o braço esticado para trás/para a direita (puxando alguém)
const BRACO_CURATIVO = { armL: 0.3, bendL: -0.3, ...ik(1, 430, 560) };            // mostra o antebraço com a atadura
const pula = (t, a, f = 6, amp = 0.1, s = 0) => t > a ? Math.abs(Math.sin((t - a) * f + s)) * amp * ease(t, a, a + 0.2) : 0;
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const canto = (t, a, b, e1 = 'canta', e0 = 'cantaF') => (t >= a && t < b && Math.floor(t * 4) % 2 === 0) ? e1 : e0;   // cantar: 2 notas por segundo, olhos fixos
const rotCard = (u, v, leanDeg) => { const a = leanDeg * Math.PI / 180, x = u - 300, y = v - 975; return [300 + x * Math.cos(a) - y * Math.sin(a), 975 + x * Math.sin(a) + y * Math.cos(a)]; };
const respira = (t, s) => ({ bob: Math.sin(t * 1.6 + s) * 0.004 });

// ——— câmera (com o tremor do terremoto: suave, ≤ 2,6 oscilações por segundo, sem mudar o brilho) ———
let SHAKE = 0, _tt = 0;
function camAt(p, l, fov = 42) {
  const sx = SHAKE * (0.055 * Math.sin(_tt * 2 * Math.PI * 2.4) + 0.015 * Math.sin(_tt * 2 * Math.PI * 1.3 + 1)), sy = SHAKE * 0.04 * Math.sin(_tt * 2 * Math.PI * 2.1 + 2);
  cam.position.set(p[0] + sx, p[1] + sy, p[2]); cam.up.set(0, 1, 0); cam.lookAt(l[0] + sx * 0.6, l[1] + sy * 0.6, l[2]);
  if (SHAKE > 0) cam.rotateZ(SHAKE * 0.02 * Math.sin(_tt * 2 * Math.PI * 1.7 + 0.5));   // [053 revisão] tremor mais forte, ainda ≤ 2,4 Hz e sem mudar o brilho
  cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
// enquadra pela meia-largura: a câmera fica de frente (+z) a uma distância que mostra hw metros de cada lado do centro (cx, cz)
const distHW = (hw, fov) => hw / (Math.tan(fov * Math.PI / 360) * 0.5625);
function frente(t, a, b, cx0, cx1, cz, hw0, hw1, y0, y1, alvoY, fov = 40, dx = 0) {
  const k = sm((t - a) / (b - a)), cx = lerp(cx0, cx1, k), hw = lerp(hw0, hw1, k), d = distHW(hw, fov), y = lerp(y0, y1, k), dy = y - alvoY;
  const dh = Math.sqrt(Math.max(0.01, d * d - dy * dy));
  camAt([cx + dx, y, cz + dh], [cx, alvoY, cz], fov);
}
function lua(u, v, s = 1) {
  const d = V3(u, v, 0.5).unproject(cam).sub(cam.position).normalize(), p = cam.position.clone().addScaledVector(d, 170);
  LUA.visible = true; LUA.position.copy(p); LUA.quaternion.copy(cam.quaternion); LUA.scale.setScalar(s);
  LUA_HALO.visible = true; LUA_HALO.position.copy(cam.position.clone().addScaledVector(d, 172)); LUA_HALO.quaternion.copy(cam.quaternion); LUA_HALO.scale.setScalar(30 * s); LUA_HALO.material.opacity = 0.45;
}
const AMB = {
  dia: { top: '#4a8ad8', hor: '#f2e2c0', hs: '#fff4e0', hg: '#8a7050', hi: 2.1, kc: '#fff0d8', ki: 1.7, luz: '#ffffff', fog: '#f0e0c8' },
  tarde: { top: '#4a78c8', hor: '#ffcf96', hs: '#fff0dc', hg: '#8a6a48', hi: 2.1, kc: '#ffdca8', ki: 1.8, luz: '#fff6ea', fog: '#f4d6a8' },
  noite: { top: '#0b1640', hor: '#2e4278', hs: '#b4c4f4', hg: '#2c3450', hi: 2.0, kc: '#c8d6ff', ki: 1.2, luz: '#e6eaf8', fog: '#1c2a5a' },
  cela: { top: '#120e14', hor: '#1e1814', hs: '#c8b8d8', hg: '#3a2c24', hi: 1.75, kc: '#ffc890', ki: 0.85, luz: '#e8dcd8', fog: '#140e0c' },
  breu: { top: '#0c0a10', hor: '#141018', hs: '#8a90b8', hg: '#24202a', hi: 1.35, kc: '#c8a080', ki: 0.5, luz: '#b8b8d0', fog: '#0c0a10' },
  casa: { top: '#2a1e18', hor: '#4a3424', hs: '#ffe0b0', hg: '#6a4a30', hi: 2.2, kc: '#ffd8a0', ki: 1.1, luz: '#fff0dc', fog: '#3a2a20' },
  patio: { top: '#0e1a44', hor: '#3a4a7a', hs: '#ffe2c0', hg: '#4a3a40', hi: 2.1, kc: '#ffd0a0', ki: 1.0, luz: '#fff2e6', fog: '#1c2a5a' },
  alva: { top: '#3a5aa0', hor: '#f0c8a8', hs: '#ffe8dc', hg: '#6a5a5a', hi: 2.0, kc: '#ffd8b8', ki: 1.4, luz: '#fff4ee', fog: '#d8b8a8' },
  aurora: { top: '#5a7ac8', hor: '#ffc890', hs: '#fff0d8', hg: '#8a6a48', hi: 2.2, kc: '#ffd8a0', ki: 1.9, luz: '#fff6e8', fog: '#f8d0a0' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  return m(a.luz, b?.luz);
}

// ——— AUDIT (copiada de 050-mulher-unge, + passo parado, cartão dentro de objeto e rosto clareando) ———
let _cena = '', _foco = [], _alt = 0, _ora = false;
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const altura = (po) => 1.8 - 0.42 * po.aj - 0.3 * po.sd - 0.66 * (po.ch || 0);
function auditoria() {
  const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'reverente'];
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, fechados: Object.entries(cards).filter(([k, c]) => c.m.visible && FECHA.includes((_pose[k] || {}).e)).map(([k]) => k), passos: _passos.slice(), caixas: [] };
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position, po = _pose[k] || { aj: 0, sd: 0 };
    const topo = altura(po) * s + (ELENCO[k].capacete ? 0.12 : ELENCO[k].turbante ? 0.08 : 0), rosto = (altura(po) - 0.35) * s;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]));
    const yTopo = proj(P.x, P.y + topo, P.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(P.x, P.y + rosto, P.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    for (const [o, oc] of vis) { if (o === k) continue; const om = oc.m, d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), opo = _pose[o] || { aj: 0, sd: 0 }, oQ = om.position;
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oQ.x, oQ.y + altura(opo) * os, oQ.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]] });
  }
  // cartão dentro da caixa de um objeto (o centro e ±0,2 m do cartão, na altura do corpo)
  for (const [k, c] of vis) { const m = c.m, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a);
    for (const { nome, b, m: om } of CAIXAS) { if (!om.visible) continue; for (const sd of [-0.2, 0, 0.2]) { const p = V3(m.position.x + sd * ax, m.position.y + 0.3, m.position.z + sd * az); if (b.containsPoint(p)) { res.caixas.push(`${k} dentro de ${nome}`); break; } } } }
  // [053 revisão] mãos do gesto escondidas atrás de uma caixa (inclui a trave móvel do tronco)
  res.ocultas = []; res.particulas = [];
  const caixasAgora = CAIXAS.filter(c => c.m.visible).map(c => ({ nome: c.nome, b: c.b }));
  if (TRONCO_TOP.visible) caixasAgora.push({ nome: 'trave do tronco', b: new THREE.Box3().setFromObject(TRONCO_TOP) });
  const ray = new THREE.Ray(), hit = new THREE.Vector3();
  for (const k of _foco) { const c = cards[k]; if (!c.m.visible) continue;
    for (const [u, v] of (_pose[k]?.maos || [])) { const P = doCartao(k, u, v), d = cam.position.distanceTo(P); ray.set(cam.position, P.clone().sub(cam.position).normalize());
      for (const { nome, b } of caixasAgora) if (ray.intersectBox(b, hit) && cam.position.distanceTo(hit) < d - 0.03) { res.ocultas.push(`mão de ${k} escondida atrás de ${nome}`); break; } } }
  // [053 revisão] partícula (poeira, pedrinha, nuvenzinha, gota) dentro da caixa do rosto de um nomeado, na frente dele
  const parts = [...POEIRA, ...PEDRINHAS, ...NUVENS, ...GOTAS].filter(m => m.visible);
  for (const q of res.foco) { if (!q.F) continue; const m = cards[q.k].m, s = m.scale.x, po = _pose[q.k] || { aj: 0, sd: 0 }, rosto = (altura(po) - 0.35) * s;
    const a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position;
    const xl = proj(P.x - 0.25 * s * ax, P.y + rosto, P.z - 0.25 * s * az)[0], xr = proj(P.x + 0.25 * s * ax, P.y + rosto, P.z + 0.25 * s * az)[0];
    const yb = proj(P.x, P.y + rosto - 0.25 * s, P.z)[1], yt = proj(P.x, P.y + rosto + 0.25 * s, P.z)[1];
    for (const pm of parts) { const w = pm.getWorldPosition(new THREE.Vector3()); if (cam.position.distanceTo(w) > q.dist) continue; const [px, py] = proj(w.x, w.y, w.z);
      if (px > Math.min(xl, xr) && px < Math.max(xl, xr) && py > yb && py < yt) { res.particulas.push(`partícula no rosto de ${q.k}`); break; } } }
  return res;
}
// rosto do foco: brilho médio de um quadradinho no rosto com e sem os efeitos de luz (glows)
const _gl = R.getContext(), _px = new Uint8Array(24 * 24 * 4);
function lumRosto(F) { const x = Math.round((F[0] + 1) / 2 * W) - 12, y = Math.round((F[1] + 1) / 2 * H) - 12; if (x < 0 || y < 0 || x > W - 24 || y > H - 24) return null;
  _gl.readPixels(x, y, 24, 24, _gl.RGBA, _gl.UNSIGNED_BYTE, _px); let s = 0; for (let i = 0; i < _px.length; i += 4) s += 0.299 * _px[i] + 0.587 * _px[i + 1] + 0.114 * _px[i + 2]; return s / 576; }
function auditar(t) {
  render(t); const res = auditoria();
  const com = res.foco.map(q => q.F ? lumRosto(q.F) : null);
  const tinha = [...GLOWS, ...GLOWS_B].filter(m => m.visible); tinha.forEach(m => m.visible = false); R.render(scene, cam);
  res.foco.forEach((q, i) => { if (!q.F || com[i] == null) return; const sem = lumRosto(q.F); if (sem != null) q.clareia = (com[i] - sem) / Math.max(sem, 8); });
  tinha.forEach(m => m.visible = true);
  return res;
}

// ——— peças repetidas ———
// a cela: Paulo e Silas sentados no chão, os pés no tronco, algemas e correntes até a parede
const PAULO_CUR = { curativo: 1, curativoBraco: 'd' }, SILAS_CUR = { curativoRosto: 1, curativoBraco: 'e' };
function pontas() {   // pulso (algema) → argola da parede; Paulo usa a mão esquerda (lado da parede da esquerda), Silas a direita
  const pp = _pose.paulo, sp = _pose.silas;
  const pu = argolaUV(-1, PP.armL, PP.bendL), su = argolaUV(1, SP.armR, SP.bendR);
  const A0 = naFrente('paulo', pu[0], pu[1] + 330, 0.04), A1 = naFrente('silas', su[0], su[1] + 330, 0.04);
  return [A0, A1];
}
let PP = COLO, SP = COLO;
function celaDupla(t, L, P = {}, S = {}, preso = true) {
  PP = { ...COLO, ...P }; SP = { ...COLO, ...S };
  pessoa('paulo', -PSX, PZ, { e: 'angustia', blink: false, look: 0.2, chao: true, ...PAULO_CUR, ...(preso ? { algemas: '#8c939c' } : {}), ...PP }, L);
  pessoa('silas', PSX, PZ, { e: 'angustia', blink: false, look: -0.2, chao: true, ...SILAS_CUR, ...(preso ? { algemas: '#8c939c' } : {}), ...SP }, L);
}
function correntesPresas() { const [A0, A1] = pontas(); corrente(0, A0, ANEL[0].clone().setY(ANEL[0].y - 0.06)); corrente(1, A1, ANEL[1].clone().setY(ANEL[1].y - 0.06)); }
const CHAO_ALG = [V3(-0.72, 0.05, PZ + 0.32), V3(0.72, 0.05, PZ + 0.32)];
function correntesNoChao() { corrente(0, CHAO_ALG[0], ANEL[0].clone().setY(0.84), 1.9); corrente(1, CHAO_ALG[1], ANEL[1].clone().setY(0.84), 1.9); argola(0, CHAO_ALG[0], 0.3); argola(1, CHAO_ALG[1], -0.4); }
// os outros presos nas celas do lado
const PRESOS = [['pr1', -3.2, -2.0], ['pr2', -2.35, -2.2], ['pr3', 2.35, -2.2], ['pr4', 3.2, -2.0]];
function presosChao(t, L, f = () => ({})) { PRESOS.forEach(([k, x, z], i) => pessoa(k, x, z, { e: 'sleep', blink: true, look: 0, chao: true, ...COLO, aceno: 8, ...respira(t, i), ...f(k, i) }, L)); }
function poeira(t, k, cx, cz, hw = 2.0, zs = 1.6, z0 = 0.4) {   // poeira caindo do teto e pedrinhas; [053 revisão] nos planos da cela ficam ATRÁS dos rostos (z0/zs)
  if (k <= 0.01) return;
  for (let i = 0; i < 40; i++) { const per = 1.1 + rnd(i) * 0.7, f = ((t / per) + rnd(i + 3)) % 1, x = cx + (rnd(i * 7) - 0.5) * 2 * hw, z = cz + z0 + (rnd(i * 13) - 0.5) * zs;
    po(V3(x + Math.sin(t * 2 + i) * 0.05, 3.7 - f * 3.4, z), 0.12 + rnd(i * 5) * 0.14, 0.75 * k * Math.sin(f * Math.PI)); }
  PEDRINHAS.forEach((m, i) => { const per = 0.9 + rnd(i * 3) * 0.5, f = ((t / per) + rnd(i)) % 1; m.visible = true; m.position.set(cx + (rnd(i * 11) - 0.5) * 2 * hw, Math.max(0.04, 3.7 - 4.9 * (f * per) * (f * per) * 1.6), cz + z0 + (rnd(i * 17) - 0.5) * zs * 0.9); m.rotation.set(f * 6, i, f * 4); if (k < 0.3) m.visible = false; });
}
function espada(P, ang = 0, rx = 0) { ESPADA.visible = true; ESPADA.position.copy(P); ESPADA.rotation.set(rx, 0, ang); }
const maoMundo = (k, side, pose, dy = 0, f = 0.06) => { const [u, v] = maoXY(side, side < 0 ? pose.armL : pose.armR, side < 0 ? pose.bendL : pose.bendR); return naFrente(k, u, v + dy, f); };

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _tt = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  GLOWS.forEach(m => m.visible = false); GLOWS_B.forEach(m => m.visible = false); _gi = 0; _gb = 0;
  POEIRA.forEach(m => m.visible = false); _po = 0; PEDRINHAS.forEach(m => m.visible = false);
  NUVENS.forEach(g => g.visible = false); _nv = 0;
  CORRENTES.flat().forEach(m => m.visible = false); ARGOLAS.forEach(m => m.visible = false);
  ESPADA.visible = false; JARRO.visible = false; AGUA.visible = false; GOTAS.forEach(m => m.visible = false); BACIA.visible = false; PRATO.visible = false; PANO.visible = false;
  LUA.visible = false; LUA_HALO.visible = false; ESTRELAS.visible = false; SOL.visible = false;
  FOLHA_E.rotation.y = 0; FOLHA_D.rotation.y = 0; PORTAS.forEach(p => p.rotation.y = 0);
  TRONCO_TOP.position.set(0, 0.16, TZ); TRONCO_TOP.rotation.set(0, 0, 0); PES.forEach(m => m.visible = true); GRADES.visible = true;
  PILHA.scale.set(1, 1, 1); PILHA.visible = true; PALMAS_PRACA.forEach(g => g.visible = true);
  scene.fog.near = 30; scene.fog.far = 160;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _passos.length = 0;
  SHAKE = 0;
  chamasVivas(t);
  const B = s => blinkAt(t, s);
  let L;
  // tremor: começa em "terremoto" (47,84) e acaba antes do carcereiro acordar
  const tremor = ease(t, 47.7, 48.2) * (1 - ease(t, 52.1, 52.7));

  if (t < 3.4) {
    // ——— 01 · "Paulo e Silas tavam indo pro lugar de oração": a trilha à beira do rio; os dois andam da esquerda para a direita; à frente, mulheres de joelhos junto da água ———
    _cena = '01 rio'; _foco = ['paulo', 'silas']; _alt = 0.25; _ora = true;
    L = ambiente(AMB.dia); SOL.visible = false;
    const x0 = RX - 0.9, x = x0 + 0.75 * t;
    frente(t, 0, 3.4, RX - 0.2, RX + 0.35, 0.4, 2.0, 2.0, 1.5, 1.5, 1.05, 40);
    pessoa('silas', x - 0.8, 0.5, { e: 'alegre', blink: B(2), look: 0.7, ...SOLTO, ...passo(t, 6.5, 1.4) }, L);
    pessoa('paulo', x, 0.4, { e: 'alegre', blink: B(1), look: 0.6, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('m1', RX + 2.0, -4.2, { e: 'sereno', blink: true, ajoelhado: true, ...ORA }, L);
    pessoa('m2', RX + 2.8, -4.4, { e: 'sereno', blink: true, ajoelhado: true, ...ORA }, L);
  } else if (t < 7.5) {
    // ——— 02 · "do nada uma pessoa escravizada começou a seguir eles todo dia": na rua da praça, a moça (roupa gasta) aparece inteira atrás deles e passa a segui-los; a luz do dia corre (dias passando) ———
    _cena = '02 serva segue'; _foco = ['paulo', 'silas', 'serva']; _alt = 0.25;
    const dias = clamp((t - 5.6) / 1.9);
    L = ambiente(AMB.dia, AMB.tarde, Math.sin(dias * Math.PI));
    const x = PX - 0.3 + 0.85 * (t - 3.4);
    frente(t, 3.4, 7.5, PX - 0.2, PX + 2.25, 0.5, 1.85, 1.85, 1.5, 1.5, 1.05, 40);
    pessoa('paulo', x + 0.4, 0.5, { e: t > 6.1 ? 'confuso' : 'calmo', blink: false, look: t > 6.1 ? -0.8 : 0.6, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('silas', x - 0.4, 0.7, { e: t > 6.3 ? 'confuso' : 'calmo', blink: false, look: t > 6.3 ? -0.8 : 0.6, ...SOLTO, ...passo(t, 6.5, 1.4) }, L);
    const sx = PX - 1.3 + Math.max(0, t - 4.0) * 0.95;
    pessoa('serva', sx, 0.3, { e: t < 5.6 ? 'focus' : 'chama', blink: false, look: 0.8, ...(t < 5.6 ? SOLTO : APONTA_D), dedo: t >= 5.6, ...(t >= 4.0 ? passo(t, 7, 0.7) : {}) }, L);
  } else if (t < 10.3) {
    // ——— 03 · "gritando que eles eram servos do Deus altíssimo": de perto, a moça grita apontando para eles; em "altíssimo" aponta para o céu ———
    _cena = '03 serva grita'; _foco = ['serva']; _alt = 0.40;
    L = ambiente(AMB.dia);
    const xs = PX + 2.2;
    frente(t, 7.5, 10.3, xs + 0.15, xs + 0.15, 0.3, 0.95, 0.9, 1.35, 1.35, 1.05, 38);
    const cima = ease(t, 9.3, 9.6);
    pessoa('serva', xs, 0.3, { e: fala(t, 7.64, 10.2, 'chama', 'chamaF'), blink: false, look: 0.8, cima: 0.4 * cima, ...misturaPose(APONTA_D, APONTA_CIMA, cima), dedo: true }, L);
  } else if (t < 12.8) {
    // ——— 04 · "e que tavam mostrando o caminho da salvação": plano aberto da rua; ela segue gritando; o povo para e olha; Paulo, constrangido ———
    _cena = '04 caminho'; _foco = ['paulo', 'silas', 'serva']; _alt = 0.25;
    L = ambiente(AMB.dia);
    const x = PX + 3.0 + 0.8 * (t - 10.3);
    frente(t, 10.3, 12.8, PX + 3.15, PX + 4.15, 0.5, 1.85, 1.85, 1.6, 1.6, 1.05, 40);
    pessoa('paulo', x + 0.5, 0.5, { e: 'tired', blink: false, look: -0.6, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('silas', x - 0.3, 0.7, { e: 'confuso', blink: false, look: -0.7, ...SOLTO, ...passo(t, 6.5, 1.4) }, L);
    pessoa('serva', x - 1.25, 0.35, { e: fala(t, 10.4, 12.7, 'chama', 'chamaF'), blink: false, look: 0.8, ...PALMAS, ...passo(t, 6.5, 0.7) }, L);
    [['povo1', -0.6, -1.6], ['povo2', 0.2, -2.0], ['povo3', 0.9, -1.7], ['povo4', 1.4, -2.1]].forEach(([k, dx, z], i) => pessoa(k, PX + 3.6 + dx, z, { e: 'confuso', blink: B(i + 9), look: -0.6, ...SOLTO }, L));
  } else if (t < 14.6) {
    // ——— 05 · "só que era um espírito de adivinhação": de perto, nuvenzinhas cinzentas giram em volta da cabeça dela (acima do rosto); o olhar fica perdido ———
    _cena = '05 espirito'; _foco = ['serva']; _alt = 0.40;
    L = ambiente(AMB.dia, AMB.tarde, 0.35);
    const xs = PX + 2.2;
    frente(t, 12.8, 14.6, xs, xs, 0.3, 0.95, 0.92, 1.35, 1.35, 1.1, 38);
    pessoa('serva', xs, 0.3, { e: t > 13.4 ? 'tonto' : 'confuso', blink: false, look: 0, ...FRENTE }, L);
    const H0 = doCartao('serva', 300, 60), ap = ease(t, 13.3, 13.8);
    for (let i = 0; i < 5; i++) { const a = t * 1.6 + i * 2 * Math.PI / 5; nuvem(V3(H0.x + Math.cos(a) * 0.42, H0.y + 0.12 + Math.sin(a * 2) * 0.05, H0.z + Math.sin(a) * 0.2), 1.1 * ap); }
  } else if (t < 16.55) {
    // ——— 06 · "rendendo grana pros donos": a mesa dos donos — a moça "adivinha" para um freguês, que paga; a pilha de moedas cresce; os donos sorriem de lado ———
    _cena = '06 donos'; _foco = ['dono1', 'dono2', 'serva']; _alt = 0.25;
    PALMAS_PRACA.forEach(g => g.visible = false);   // [053 revisão] a copa de palmeira aparecia solta atrás do toldo
    L = ambiente(AMB.dia);
    frente(t, 14.6, 16.55, MESA_D.x, MESA_D.x, MESA_D.z + 0.4, 1.7, 1.6, 1.55, 1.55, 1.15, 40);
    PILHA.scale.set(1, lerp(0.45, 1, ease(t, 15.0, 16.2)), 1);
    pessoa('dono1', MESA_D.x - 0.45, MESA_D.z - 0.75, { e: 'sorrisoFalso', blink: false, look: 0.6, ...PALMA_D }, L);
    pessoa('dono2', MESA_D.x + 0.45, MESA_D.z - 0.8, { e: 'sorrisoFalso', blink: false, look: -0.6, ...COLO, bolsa: true }, L);
    pessoa('serva', MESA_D.x - 1.05, MESA_D.z + 0.9, { e: 'tonto', blink: false, look: 0.3, ...FRENTE }, L);
    pessoa('povo6', MESA_D.x + 1.1, MESA_D.z + 0.9, { e: 'surprised', blink: false, look: -0.6, ...APONTA_E, moedas: 'e' }, L);
    const H0 = doCartao('serva', 300, 60);
    for (let i = 0; i < 4; i++) { const a = t * 1.6 + i * 2 * Math.PI / 4; nuvem(V3(H0.x + Math.cos(a) * 0.38, H0.y + 0.12, H0.z + Math.sin(a) * 0.15), 0.9); }
  } else if (t < 18.45) {
    // ——— 07 · "Paulo aguentou por dias": Paulo de perto, cansado, a mão no peito, enquanto ela grita atrás; a luz do dia sobe e desce uma vez (dias) ———
    _cena = '07 aguentou'; _foco = ['paulo']; _alt = 0.40;
    const k = clamp((t - 16.55) / 1.9);
    L = ambiente(AMB.dia, AMB.tarde, 0.5 - 0.5 * Math.cos(k * 2 * Math.PI));
    const xp = PX + 6.0;
    frente(t, 16.55, 18.45, xp + 0.25, xp + 0.25, 0.5, 1.15, 1.1, 1.45, 1.45, 1.1, 36);
    pessoa('serva', xp + 1.0, -1.6, { e: fala(t, 16.6, 18.4, 'chama', 'chamaF'), blink: false, look: -0.6, ...PALMAS }, L);
    pessoa('paulo', xp, 0.5, { e: 'tired', blink: false, look: 0.2, ...misturaPose(SOLTO, PEITO, ease(t, 16.9, 17.3)) }, L);
  } else if (t < 21.65) {
    // ——— 08 · "até que virou e mandou o espírito sair em nome de Jesus": os dois; Paulo se vira para ela e aponta firme para as nuvenzinhas; em "sair" elas sobem e somem; em "Jesus" uma luz quente desce do alto, atrás dele ———
    _cena = '08 sair'; _foco = ['paulo', 'serva']; _alt = 0.25;
    L = ambiente(AMB.dia);
    const xc = PX + 6.6;
    frente(t, 18.45, 21.65, xc, xc, 0.2, 1.45, 1.4, 1.5, 1.5, 1.1, 38);
    const vira = ease(t, 18.5, 18.85), ap = ease(t, 19.1, 19.4);
    pessoa('paulo', xc - 0.6, 0.4, { e: t < 19.1 ? 'firme' : fala(t, 19.15, 21.2, 'chama', 'chamaF'), blink: false, look: lerp(-0.5, 0.9, vira), ...misturaPose(SOLTO, APONTA_D, ap), dedo: ap > 0.6 }, L);
    const livre = ease(t, 20.3, 21.4);
    pessoa('serva', xc + 0.65, 0.1, { e: t < 19.95 ? 'tonto' : 'surprised', blink: false, look: -0.6, ...FRENTE }, L);
    const H0 = doCartao('serva', 300, 60);
    for (let i = 0; i < 5; i++) { const a = t * 1.6 + i * 2 * Math.PI / 5, sai = clamp((t - 19.92 - i * 0.08) / 1.1);
      nuvem(V3(H0.x + Math.cos(a) * 0.4 * (1 + sai) + sai * 0.5, H0.y + 0.12 + sai * sai * 2.4, H0.z + Math.sin(a) * 0.2), 1.1 * (1 - sai)); }
    const P0 = doCartao('paulo', 300, 0);
    glowB(P0.x - 0.2, P0.y + 1.4, P0.z - 0.8, 3.4, 0.55 * ease(t, 20.3, 20.9) * (1 - 0.6 * ease(t, 21.2, 21.65)));
  } else if (t < 25.0) {
    // ——— 09 · "e juro, na hora a pessoa ficou livre": de perto, ela respira aliviada; em "livre" sorri e abre as mãos ———
    _cena = '09 livre'; _foco = ['serva']; _alt = 0.40;
    L = ambiente(AMB.dia);
    const xs = PX + 7.25;
    frente(t, 21.65, 25.0, xs, xs, 0.1, 0.95, 0.9, 1.35, 1.35, 1.1, 38);
    const abre = ease(t, 23.9, 24.35);
    pessoa('serva', xs, 0.1, { e: t < 23.0 ? 'surprised' : 'alegre', blink: B(5), look: t < 23 ? -0.3 : 0, cima: 0.3 * ease(t, 22.6, 23.2), ...misturaPose(FRENTE, PALMAS, abre) }, L);
  } else if (t < 27.75) {
    // ——— 10 · "aí os donos surtaram porque o lucro evaporou": os donos, furiosos; em "evaporou" a pilha de moedas murcha e some em fumacinhas ———
    _cena = '10 lucro'; _foco = ['dono1', 'dono2']; _alt = 0.25;
    L = ambiente(AMB.dia);
    frente(t, 25.0, 27.75, MESA_D.x, MESA_D.x, MESA_D.z - 0.3, 1.25, 1.2, 1.5, 1.5, 1.2, 38);
    const ev = ease(t, 26.9, 27.55);
    PILHA.scale.set(1, Math.max(0.001, 1 - ev), 1); PILHA.visible = ev < 0.99;
    for (let i = 0; i < 8; i++) { const f = clamp((t - 26.95 - i * 0.05) / 0.7); if (f > 0 && f < 1) po(V3(MESA_D.x + 0.1 + (rnd(i) - 0.5) * 0.2, 0.95 + f * 0.3, MESA_D.z + 0.35), 0.18 + f * 0.2, 0.7 * Math.sin(f * Math.PI), '#e8e2d8'); }
    const surta = ease(t, 25.6, 25.9);
    pessoa('dono1', MESA_D.x - 0.45, MESA_D.z - 0.75, { e: surta > 0.5 ? 'bravo' : 'sorrisoFalso', blink: false, look: 0.5, ...misturaPose({ ...ik(-1, 180, 470), ...ik(1, 420, 470) }, ALTO, surta), palmas: false }, L);
    pessoa('dono2', MESA_D.x + 0.45, MESA_D.z - 0.8, { e: t > 26.9 ? 'choque' : surta > 0.5 ? 'angry' : 'sorrisoFalso', blink: false, look: -0.6, ...misturaPose(COLO, PALMAS_S, ease(t, 26.9, 27.2)) }, L);
  } else if (t < 29.45) {
    // ——— 11 · "arrastaram os dois pra praça": câmera FIXA; os donos (inclinados para a frente) puxam Paulo e Silas (inclinados para trás, resistindo) pelo braço, em diagonal pela praça, a 1,1 m/s ———
    _cena = '11 arrastaram'; _foco = ['paulo', 'silas', 'dono1', 'dono2']; _alt = 0.25;
    L = ambiente(AMB.dia);
    const dt = t - 27.75, bx = PX + 0.21 + 0.08 * dt, bz = 0.28 + 1.07 * dt;
    frente(t, 27.75, 29.45, PX + 0.25, PX + 0.25, 0.85, 1.88, 1.88, 1.55, 1.55, 1.05, 42);
    const LD = 10, LP = -8;   // inclinação: donos para a frente (direita da tela), Paulo e Silas para trás
    const ordem = [['dono1', 1.05, -0.08], ['paulo', 0.30, 0.08], ['dono2', -0.45, -0.08], ['silas', -1.20, 0.08]];
    for (const [k, dx, dz] of ordem) poe(k, bx + dx, bz + dz);
    const puxa = (dono, alvo) => { const P = doCartao(alvo, ...rotCard(410, 540, LP)); const [u0, v0] = paraCartao(dono, P), [u, v] = rotCard(u0, v0, -LD); return { armR: 0.3, bendR: -0.3, ...ik(-1, Math.max(u, 60), v) }; };
    pessoa('paulo', bx + 0.30, bz + 0.08, { e: 'sad', blink: false, look: 0.6, lean: LP, ...SOLTO, ...passo(t, 9, 2) }, L);
    pessoa('silas', bx - 1.20, bz + 0.08, { e: 'medo', blink: false, look: 0.6, lean: LP, ...SOLTO, ...passo(t, 9, 3) }, L);
    pessoa('dono1', bx + 1.05, bz - 0.08, { e: 'bravo', blink: false, look: -0.8, lean: LD, ...puxa('dono1', 'paulo'), ...passo(t, 9) }, L);
    pessoa('dono2', bx - 0.45, bz - 0.08, { e: 'angry', blink: false, look: -0.8, lean: LD, ...puxa('dono2', 'silas'), ...passo(t, 9, 1) }, L);
  } else if (t < 30.85) {
    // ——— 12 · "inventaram acusação": diante do tribunal, os donos apontam o dedo para Paulo e Silas e falam bravos; os magistrados escutam ———
    _cena = '12 acusacao'; _foco = ['dono1', 'paulo', 'silas']; _alt = 0.25;
    L = ambiente(AMB.dia);
    frente(t, 29.45, 30.85, TRIB.x, TRIB.x, TRIB.z + 2.9, 1.95, 1.9, 1.7, 1.7, 1.35, 40);
    pessoa('mag1', TRIB.x - 0.6, TRIB.z - 0.2, { e: 'firme', blink: false, look: 0.2, ...COLO }, L, 0.5);
    pessoa('mag2', TRIB.x + 0.6, TRIB.z - 0.2, { e: 'firme', blink: false, look: -0.2, ...COLO }, L, 0.5);
    pessoa('dono1', TRIB.x - 1.3, TRIB.z + 3.1, { e: fala(t, 29.5, 30.8, 'bravo', 'angry'), blink: false, look: 0.8, ...APONTA_D, dedo: true }, L);
    pessoa('paulo', TRIB.x + 0.35, TRIB.z + 3.0, { e: 'sad', blink: false, look: -0.6, ...SOLTO }, L);
    pessoa('silas', TRIB.x + 1.15, TRIB.z + 2.85, { e: 'medo', blink: false, look: -0.6, ...SOLTO }, L);
  } else if (t < 32.3) {
    // ——— 13 · "a galera foi junto": a praça cheia, o povo bravo de punhos erguidos em volta de Paulo e Silas ———
    _cena = '13 galera'; _foco = ['paulo', 'silas']; _alt = 0.15;
    L = ambiente(AMB.dia);
    frente(t, 30.85, 32.3, TRIB.x, TRIB.x, TRIB.z + 3.0, 3.0, 2.9, 3.2, 3.1, 1.0, 44);
    pessoa('paulo', TRIB.x - 0.35, TRIB.z + 3.1, { e: 'medo', blink: false, look: 0.3, ...SOLTO }, L);
    pessoa('silas', TRIB.x + 0.45, TRIB.z + 3.1, { e: 'medo', blink: false, look: -0.3, ...SOLTO }, L);
    pessoa('mag1', TRIB.x - 0.6, TRIB.z - 0.2, { e: 'firme', blink: false, look: 0.2, ...COLO }, L, 0.5);
    pessoa('mag2', TRIB.x + 0.6, TRIB.z - 0.2, { e: 'firme', blink: false, look: -0.2, ...COLO }, L, 0.5);
    const G = [['dono1', -1.7, 2.6], ['dono2', 1.7, 2.6], ['povo1', -2.5, 1.7], ['povo2', 2.5, 1.8], ['povo3', -1.0, 1.6], ['povo4', 1.1, 1.5], ['povo5', -2.7, 3.6], ['povo6', 2.7, 3.7], ['povo7', -0.3, 1.55], ['povo8', 0.5, 1.5]];
    G.forEach(([k, dx, dz], i) => { const s = Math.sin((t - 30.9) * 7 + i) * 0.5 + 0.5, br = ease(t, 30.95 + i * 0.03, 31.3 + i * 0.03);
      pessoa(k, TRIB.x + dx, TRIB.z + dz, { e: i % 3 ? 'angry' : 'bravo', blink: false, look: dx < 0 ? 0.7 : -0.7, ...misturaPose(SOLTO, { ...ik(-1, 175, 430 - 30 * s), ...ik(1, 425, 430 - 30 * (1 - s)) }, br) }, L); });
  } else if (t < 34.25) {
    // ——— 14 · "e os magistrados mandaram açoitar": os magistrados no estrado dão a ordem, braço estendido (nada dos açoites aparece) ———
    _cena = '14 magistrados'; _foco = ['mag1', 'mag2']; _alt = 0.25;
    L = ambiente(AMB.dia);
    frente(t, 32.3, 34.25, TRIB.x, TRIB.x, TRIB.z - 0.2, 1.25, 1.2, 1.75, 1.75, 1.6, 38);
    const ord = ease(t, 33.1, 33.4);
    pessoa('mag1', TRIB.x - 0.6, TRIB.z - 0.2, { e: fala(t, 32.5, 34.2, 'falaFirme', 'firme'), blink: false, look: 0.3, ...misturaPose(COLO, APONTA_D, ord), dedo: ord > 0.6 }, L, 0.5);
    pessoa('mag2', TRIB.x + 0.6, TRIB.z - 0.2, { e: 'firme', blink: false, look: 0.5, ...COLO, cruza: true }, L, 0.5);
  } else if (t < 35.6) {
    // ——— 15 · "e jogar no fundo da prisão": dentro da prisão, Paulo e Silas (já com curativos, cara de dor, pulsos acorrentados) são levados pelo corredor até a cela; o guarda vem atrás ———
    _cena = '15 prisao'; _foco = ['paulo', 'silas']; _alt = 0.25;
    L = ambiente(AMB.cela);
    const x = 2.3 - 0.8 * (t - 34.25);
    camAt([2.3, 1.55, 7.6], [2.3, 1.0, 1.2], 46);
    tochas(TOCHAS_DENTRO, 0.45);
    PORTAS[1].rotation.y = -1.3;
    pessoa('paulo', x, 1.2, { e: 'angustia', blink: false, look: -0.3, ...PAULO_CUR, ...FRENTE, maosAtadas: 1, atadoCor: '#8c939c', ...passo(t, 6.5, 1) }, L);
    pessoa('silas', x + 0.95, 1.3, { e: 'angustia', blink: false, look: -0.3, ...SILAS_CUR, ...FRENTE, maosAtadas: 1, atadoCor: '#8c939c', ...passo(t, 6.5, 2) }, L);
  } else if (t < 37.75) {
    // ——— 16 · "com os pés presos no tronco": na cela, os dois sentados no chão; a trave de cima do tronco desce e trava os pés; a corrente vai do pulso à parede ———
    _cena = '16 tronco'; _foco = ['paulo', 'silas']; _alt = 0.25;
    L = ambiente(AMB.cela); GRADES.visible = false;
    frente(t, 35.6, 37.75, 0, 0, PZ, 1.05, 1.0, 1.75, 1.7, 0.5, 40);
    tochas([TOCHAS_DENTRO[0], TOCHAS_DENTRO[1]], 0.35);
    const fecha = ease(t, 36.1, 36.5);
    TRONCO_TOP.position.y = 0.16 + 0.2 * (1 - fecha); TRONCO_TOP.position.z = TZ + 0.12 * (1 - fecha);
    celaDupla(t, L, { aceno: 4 }, { aceno: 4 });
    correntesPresas();
  } else if (t < 40.05) {
    // ——— 17a · "e o mais doido? meia-noite": a prisão por fora, a lua alta no céu escuro; a câmera sobe pelo muro ———
    _cena = '17 meia-noite'; _foco = []; _alt = 0;
    L = ambiente(AMB.noite); ESTRELAS.visible = true;
    camMove(t, 37.75, 40.05, [PF + 0.6, 1.2, 7.8], [PF + 0.6, 1.6, 7.0], [PF, 2.6, -4.0], [PF, 3.6, -4.0], 42);
    lua(0.3, 0.62, 1.1);
    tochas(TOCHAS_FORA, 0.55);
  } else if (t < 41.5) {
    // ——— 17b · "todo mundo no breu": o corredor quase escuro; atrás das grades, todos dormem ———
    _cena = '17b breu'; _foco = []; _alt = 0;
    L = ambiente(AMB.breu);
    camMove(t, 40.05, 41.5, [0, 1.8, 7.6], [0, 1.75, 7.2], [0, 0.7, -1.6], [0, 0.7, -1.6], 56);
    tochas([TOCHAS_DENTRO[2]], 0.25);
    presosChao(t, L);
    celaDupla(t, L, { e: 'tired', ...ORA }, { e: 'tired', ...ORA });
    correntesPresas();
  } else if (t < 44.1) {
    // ——— 18 · "e Paulo e Silas tavam orando e cantando": dentro da cela, no tronco, mãos postas; em "cantando" a boca canta (olhos fixos, calmos) ———
    _cena = '18 cantando'; _foco = ['paulo', 'silas']; _alt = 0.25; _ora = true;
    L = ambiente(AMB.cela); GRADES.visible = false;
    frente(t, 41.5, 44.1, 0, 0, PZ, 1.05, 0.98, 1.0, 0.98, 0.42, 32);
    tochas([TOCHAS_DENTRO[0], TOCHAS_DENTRO[1]], 0.3);
    celaDupla(t, L, { e: canto(t, 43.4, 44.1, 'cantaSemi', 'cantaSemiF'), look: 0.1, cima: 0.5, ...ORA_ALTO }, { e: canto(t, 43.55, 44.1, 'cantaSemi', 'cantaSemiF'), look: -0.1, cima: 0.5, ...ORA_ALTO });
    correntesPresas();
  } else if (t < 45.65) {
    // ——— 19a · "como se o lugar não tivesse…": na cela do lado, dois presos acordam com o canto e escutam, espantados ———
    _cena = '19a presos ouvem'; _foco = ['pr3', 'pr4']; _alt = 0.25;
    L = ambiente(AMB.cela); GRADES.visible = false;
    frente(t, 44.1, 45.65, 2.78, 2.78, -2.1, 1.0, 1.0, 1.45, 1.45, 0.55, 40);
    presosChao(t, L, (k, i) => { const ac = t > 44.35 + (i - 2) * 0.3; return ac ? { e: 'surprised', blink: false, look: -0.9, cima: 0.1, aceno: 0 } : {}; });
  } else if (t < 47.2) {
    // ——— 19b · "…desabando por dentro": Paulo e Silas, machucados, cantam de rosto sereno, em 3/4 ———
    _cena = '19b cantam'; _foco = ['paulo', 'silas']; _alt = 0.25; _ora = true;
    L = ambiente(AMB.cela); GRADES.visible = false;
    frente(t, 45.65, 47.2, 0.05, 0.05, PZ, 1.05, 1.0, 0.95, 0.95, 0.42, 32, 0.9);
    tochas([TOCHAS_DENTRO[1]], 0.3);
    celaDupla(t, L, { e: canto(t, 45.65, 47.2, 'cantaSemi', 'cantaSemiF'), look: 0.1, cima: 0.5, ...ORA_ALTO }, { e: canto(t + 0.12, 45.65, 47.2, 'cantaSemi', 'cantaSemiF'), look: -0.1, cima: 0.5, ...ORA_ALTO });
    correntesPresas();
  } else if (t < 49.4) {
    // ——— 20 · "aí veio um terremoto tão absurdo": tudo treme (suave), cai poeira e pedrinha do teto; Paulo e Silas olham para cima ———
    _cena = '20 terremoto'; _foco = ['paulo', 'silas']; _alt = 0.25;
    L = ambiente(AMB.cela); SHAKE = tremor; GRADES.visible = false;
    frente(t, 47.2, 49.4, 0, 0, PZ, 1.1, 1.1, 1.6, 1.6, 0.6, 42);
    tochas([TOCHAS_DENTRO[0], TOCHAS_DENTRO[1]], 0.35);
    const susto = t > 47.95;
    celaDupla(t, L, { e: susto ? 'choque' : canto(t, 47.2, 47.9, 'cantaSemi', 'cantaSemiF'), look: 0.2, cima: 0.5, ...misturaPose(ORA_ALTO, FRENTE_ALTO, ease(t, 47.95, 48.25)) }, { e: susto ? 'choque' : canto(t + 0.12, 47.2, 47.9, 'cantaSemi', 'cantaSemiF'), look: -0.2, cima: 0.5, ...misturaPose(ORA_ALTO, FRENTE_ALTO, ease(t, 47.95, 48.25)) });
    correntesPresas();
    poeira(t, tremor, 0, PZ - 0.75, 1.3, 0.3, 0);
  } else if (t < 50.8) {
    // ——— 21 · "que abriu todas as portas": de lado, pelo corredor — as três portas de barras se abrem sozinhas com o tremor ———
    _cena = '21 portas'; _foco = []; _alt = 0;
    L = ambiente(AMB.cela); SHAKE = tremor;
    camAt([5.2, 1.7, 3.6], [-0.6, 1.2, -0.2], 50);
    tochas(TOCHAS_DENTRO, 0.35);
    PORTAS.forEach((p, i) => p.rotation.y = -1.35 * ease(t, 49.5 + (2 - i) * 0.18, 50.0 + (2 - i) * 0.18));
    celaDupla(t, L, { e: 'choque', ...FRENTE_ALTO }, { e: 'choque', ...FRENTE_ALTO });
    correntesPresas();
    presosChao(t, L, (k, i) => ({ e: 'medo', blink: false, look: 0.6, aceno: 0, ...FRENTE }));
    poeira(t, tremor, 2.0, 0.5, 3.0);
  } else if (t < 51.8) {
    // ——— 22a · (título) "e soltou todas as correntes": Paulo de perto — as algemas se abrem e caem com a corrente; a trave do tronco salta para a frente e cai no chão ———
    _cena = '22a correntes paulo'; _foco = ['paulo']; _alt = 0.40;
    L = ambiente(AMB.cela); SHAKE = tremor; GRADES.visible = false;
    frente(t, 50.8, 51.8, -PSX - 0.1, -PSX - 0.1, PZ, 0.72, 0.7, 1.15, 1.15, 0.55, 40);
    const solta = t >= 50.95, ab = ease(t, 50.95, 51.25);
    const pose = solta ? abreMaos(ab) : FRENTE_ALTO;
    troncoAbre(ease(t, 51.0, 51.45));
    PP = pose; poe('silas', 50, PZ);
    pessoa('paulo', -PSX, PZ, { e: solta ? 'surprised' : 'surprised', blink: false, look: 0, cima: 0.1, chao: true, ...PAULO_CUR, ...pose, ...(solta ? {} : { algemas: '#8c939c' }) }, L);
    const pu = argolaUV(-1, pose.armL, pose.bendL), A = naFrente('paulo', pu[0], pu[1] + 330, 0.04), ANc = ANEL[0].clone().setY(0.84);
    if (!solta) corrente(0, A, ANc);
    else { const tt = t - 50.95, T = Math.sqrt(2 * Math.max(0.01, A.y - 0.05) / 9.8), u = Math.min(1, tt / T), C = V3(lerp(A.x, CHAO_ALG[0].x, u), tt < T ? A.y - 4.9 * tt * tt : 0.05, lerp(A.z, CHAO_ALG[0].z, u)); corrente(0, C, ANc, 1.9); argola(0, C, tt * 3); }
    poeira(t, tremor * 0.6, -PSX, PZ - 0.75, 0.8, 0.3, 0);
  } else if (t < 52.75) {
    // ——— 22b · "…todas as correntes": Silas de perto — as algemas dele também se abrem e caem ———
    _cena = '22b correntes silas'; _foco = ['silas']; _alt = 0.40;
    L = ambiente(AMB.cela); SHAKE = tremor; GRADES.visible = false;
    frente(t, 51.8, 52.75, PSX + 0.1, PSX + 0.1, PZ, 0.72, 0.7, 1.15, 1.15, 0.55, 40);
    troncoAbre(1);
    const solta = t >= 51.85, ab = ease(t, 51.85, 52.15);
    const pose = solta ? abreMaos(ab) : FRENTE_ALTO;
    poe('paulo', -50, PZ);
    SP = pose;
    pessoa('silas', PSX, PZ, { e: solta && ab > 0.8 ? 'alegre' : 'surprised', blink: false, look: 0, cima: 0.1, chao: true, ...SILAS_CUR, ...SP, ...(solta ? {} : { algemas: '#8c939c' }) }, L);
    const su = argolaUV(1, SP.armR, SP.bendR), A = naFrente('silas', su[0], su[1] + 330, 0.04), ANc = ANEL[1].clone().setY(0.84);
    if (!solta) corrente(1, A, ANc);
    else { const tt = t - 51.85, T = Math.sqrt(2 * Math.max(0.01, A.y - 0.05) / 9.8), u = Math.min(1, tt / T), C = V3(lerp(A.x, CHAO_ALG[1].x, u), tt < T ? A.y - 4.9 * tt * tt : 0.05, lerp(A.z, CHAO_ALG[1].z, u)); corrente(1, C, ANc, 1.9); argola(1, C, -tt * 3); }
    poeira(t, tremor * 0.6, PSX, PZ - 0.75, 0.8, 0.3, 0);
  } else if (t < 54.0) {
    // ——— 23 · "o carcereiro acordou": no posto do corredor, ele cochilava sentado no banquinho; acorda assustado e se levanta (espada na mão esquerda, de ponta para o chão) ———
    _cena = '23 acordou'; _foco = ['carc']; _alt = 0.40;
    L = ambiente(AMB.cela);
    camAt([POSTO.x - 0.2, 1.35, POSTO.z + 3.2], [POSTO.x, 0.95, POSTO.z], 40);
    tochas([TOCHAS_DENTRO[3]], 0.4);
    const acorda = t > 53.3, lev = ease(t, 53.45, 53.95);
    const pose = { ...COLO };
    pessoa('carc', POSTO.x, POSTO.z, { e: acorda ? 'surprised' : 'sleep', blink: !acorda, look: -0.6, sentado: 1 - lev, ...pose, aceno: acorda ? 0 : 10 }, L);
    const M = maoMundo('carc', -1, pose, 150 * (1 - lev), 0.07); espada(M, 0.25);
  } else if (t < 55.3) {
    // ——— 24a · "achou que geral fugiu": o que ele vê — as portas das celas abertas e o escuro lá dentro ———
    _cena = '24a pov portas'; _foco = []; _alt = 0;
    L = ambiente(AMB.breu);
    camMove(t, 54.0, 55.3, [5.4, 1.6, 2.6], [5.2, 1.6, 2.5], [0, 1.1, -0.4], [-0.6, 1.1, -0.4], 46);
    tochas([TOCHAS_DENTRO[1], TOCHAS_DENTRO[2]], 0.25);
    PORTAS.forEach(p => p.rotation.y = -1.35);
  } else if (t < 56.55) {
    // ——— 24b · "e já ia…": ele em pânico, a mão na boca, a espada caída ao lado do corpo, de ponta para o chão (nada além do susto) ———
    _cena = '24b panico'; _foco = ['carc']; _alt = 0.40;
    L = ambiente(AMB.cela);
    frente(t, 55.3, 56.55, POSTO.x - 0.05, POSTO.x - 0.05, POSTO.z, 0.75, 0.75, 1.45, 1.45, 1.05, 40);
    tochas([TOCHAS_DENTRO[3]], 0.4);
    const pose = { armL: 0.3, bendL: -0.25, armR: 0.3, bendR: -0.3 };
    pessoa('carc', POSTO.x, POSTO.z, { e: 'medo', blink: false, look: -0.5, ...pose, maoBoca: ease(t, 55.4, 55.7) > 0.5 }, L);
    espada(maoMundo('carc', -1, pose, 0, 0.07), 0.1);
  } else if (t < 58.4) {
    // ——— 25a · "quando Paulo gritou que tava todo mundo ali": plano médio de Paulo no corredor, gritando, a palma à frente do peito ("pare!"); em "todo mundo" abre o outro braço para trás (os presos estão ali) ———
    _cena = '25a grita'; _foco = ['paulo']; _alt = 0.40;
    L = ambiente(AMB.cela);
    PORTAS.forEach(p => p.rotation.y = -1.35);
    frente(t, 56.55, 58.4, 1.0, 1.0, 1.3, 0.64, 0.6, 1.5, 1.5, 1.1, 40);
    tochas(TOCHAS_DENTRO, 0.35);
    const PARA = { armL: 0.3, bendL: -0.3, ...ik(1, 420, 560), palmas: 'd' };
    const todos = ease(t, 57.95, 58.3);
    pessoa('paulo', 1.0, 1.3, { e: fala(t, 56.9, 58.4, 'chama', 'chamaF'), blink: false, look: 0.8, lean: 4, ...PAULO_CUR, ...misturaPose(PARA, { ...ik(-1, 140, 600), ...ik(1, 420, 560), palmas: true }, todos) }, L);
  } else if (t < 59.35) {
    // ——— 25b · "…ali": close do carcereiro — a mão abre e a espada cai no chão (nunca apontada para ele) ———
    _cena = '25b larga espada'; _foco = ['carc']; _alt = 0.40;
    L = ambiente(AMB.cela);
    PORTAS.forEach(p => p.rotation.y = -1.35);
    frente(t, 58.4, 59.35, 2.5, 2.5, 1.55, 0.64, 0.62, 1.3, 1.3, 0.85, 40);
    tochas([TOCHAS_DENTRO[2]], 0.35);
    const xc = 2.55, cpose = { armL: 0.3, bendL: -0.25, armR: 0.3, bendR: -0.3 };
    const solta = ease(t, 58.55, 58.8);
    pessoa('carc', xc, 1.55, { e: t < 58.55 ? 'medo' : 'choque', blink: false, look: -0.8, ...misturaPose(cpose, { armL: 0.55, bendL: -0.25, armR: 0.3, bendR: -0.3, palmas: 'e' }, solta) }, L);
    const M = maoMundo('carc', -1, cpose, 0, 0.07), F = V3(2.25, 0.05, 1.75);
    if (t < 58.65) espada(M, 0.1);
    else { const tt = t - 58.65, T = Math.sqrt(2 * (M.y - 0.05) / 9.8), u = Math.min(1, tt / T), q = tt - T, y = tt < T ? M.y - 4.9 * tt * tt : 0.05 + (q < 0.14 ? Math.sin(q / 0.14 * Math.PI) * 0.04 : 0);
      espada(V3(lerp(M.x, F.x, u), y, lerp(M.z, F.z, u)), lerp(0.1, Math.PI / 2, u), 0); }
  } else if (t < 60.7) {
    // ——— 26 · "o carcereiro tremeu": de perto, tremendo, a espada no chão; ele cai de joelhos (descida de ~0,5 s) ———
    _cena = '26 tremeu'; _foco = ['carc']; _alt = 0.40;
    L = ambiente(AMB.cela);
    camAt([2.55, 1.3, 4.3], [2.55, 0.85, 1.55], 40);
    tochas([TOCHAS_DENTRO[2]], 0.35);
    const tr = (t < 60.2 ? 1 : 0.4) * 0.012 * Math.sin(t * 2 * Math.PI * 2.8), aj = ease(t, 60.0, 60.5);
    pessoa('carc', 2.55 + tr, 1.55, { e: 'medo', blink: false, look: -0.7, ajoelhado: aj, ...misturaPose({ armL: 0.5, bendL: -0.2, armR: 0.3, bendR: -0.3 }, ORA, aj) }, L);
    espada(V3(2.25, 0.05, 1.75), Math.PI / 2, 0);
  } else if (t < 62.85) {
    // ——— 27 · "perguntou o que fazia pra ser salvo": em 3/4, do lado de Paulo — o carcereiro de joelhos, palmas abertas, olhando para Paulo; Paulo lhe estende a mão ———
    _cena = '27 pergunta'; _foco = ['carc', 'paulo']; _alt = 0.25;
    L = ambiente(AMB.cela);
    frente(t, 60.7, 62.85, 2.0, 2.0, 1.35, 1.15, 1.12, 1.9, 1.85, 0.85, 40, -0.6);
    tochas(TOCHAS_DENTRO, 0.35);
    pessoa('carc', 2.55, 1.6, { e: fala(t, 60.72, 62.6, 'falaMedo', 'medo'), blink: false, look: -0.8, ajoelhado: true, ...PALMAS_S }, L);
    pessoa('paulo', 1.4, 1.1, { e: 'calmo', blink: false, look: 0.8, ...PAULO_CUR, ...misturaPose(SOLTO, PALMA_D, ease(t, 61.6, 62.0)) }, L);
    espada(V3(2.25, 0.05, 1.75), Math.PI / 2, 0);
  } else if (t < 64.0) {
    // ——— 28 · "levou eles pra casa": na rua de noite, o carcereiro vai na frente com a tocha; Paulo e Silas atrás (câmera parada) ———
    _cena = '28 leva'; _foco = ['carc', 'paulo', 'silas']; _alt = 0.25;
    L = ambiente(AMB.noite); ESTRELAS.visible = true;
    const x = PF + 4.0 + 0.85 * (t - 62.85);
    frente(t, 62.85, 64.0, PF + 4.79, PF + 4.79, 0.6, 1.95, 1.95, 1.55, 1.55, 1.05, 42);
    lua(-0.4, 0.7, 0.8);
    pessoa('carc', x + 1.2, 0.5, { e: 'calmo', blink: false, look: -0.5, ...SOLTO, lanterna: 1, ...passo(t, 7) }, L);
    pessoa('paulo', x + 0.3, 0.6, { e: 'calmo', blink: false, look: 0.6, ...PAULO_CUR, ...SOLTO, ...passo(t, 7, 1) }, L);
    pessoa('silas', x - 0.6, 0.7, { e: 'calmo', blink: false, look: 0.6, ...SILAS_CUR, ...SOLTO, ...passo(t, 7, 2) }, L);
  } else if (t < 65.3) {
    // ——— 29 · "lavou as feridas": na casa, o carcereiro, com um pano molhado da bacia, limpa com cuidado o braço de Paulo ———
    _cena = '29 lava'; _foco = ['paulo', 'carc']; _alt = 0.40;
    L = ambiente(AMB.casa);
    frente(t, 64.0, 65.3, CX - 0.1, CX - 0.1, -0.55, 0.95, 0.92, 1.45, 1.45, 1.05, 38);
    for (const P of LAMPS.slice(0, 2)) glow(P.x, P.y, P.z, 0.6, 0.45);
    const pp = BRACO_CURATIVO;
    pessoa('paulo', CX - 0.5, -0.6, { e: 'calmo', blink: false, look: 0.6, ...PAULO_CUR, ...pp }, L);
    poe('carc', CX + 0.32, -0.52); const alvo = maoMundo('paulo', 1, pp, 0, 0);
    const mv = Math.sin((t - 64.0) * 7) * 0.035; alvo.x += mv; const [u, v] = paraCartao('carc', alvo);
    pessoa('carc', CX + 0.32, -0.52, { e: 'sad', blink: false, look: -0.8, ...ik(-1, u - 10, v), armR: 0.3, bendR: -0.3 }, L);
    PANO.visible = true; PANO.position.copy(naFrente('carc', u - 10, v + 6, 0.07)); PANO.rotation.set(0, yawDe(cards.carc.m), 0.3);
    BACIA.visible = true; BACIA.position.set(CX + 0.0, 0, -0.1); BACIA.scale.setScalar(0.9);
  } else if (t < 66.4) {
    // ——— 30 · "serviu comida": o carcereiro põe o prato de pão na mesa na frente dos dois ———
    _cena = '30 comida'; _foco = ['paulo', 'silas', 'carc']; _alt = 0.25;
    L = ambiente(AMB.casa);
    frente(t, 65.3, 66.4, CX + 0.25, CX + 0.25, -1.1, 1.45, 1.45, 1.75, 1.75, 0.85, 40);
    for (const P of LAMPS.slice(0, 2)) glow(P.x, P.y, P.z, 0.6, 0.45);
    pessoa('paulo', CX - 0.55, -2.05, { e: 'alegre', blink: B(1), look: 0.6, sentado: true, ...PAULO_CUR, ...COLO }, L);
    pessoa('silas', CX + 0.15, -2.05, { e: 'alegre', blink: B(2), look: 0.6, sentado: true, ...SILAS_CUR, ...COLO }, L);
    const k = ease(t, 65.35, 65.9), pz = lerp(-0.75, -1.35, k), py = lerp(0.95, 0.55, k), px = lerp(CX + 0.95, CX + 0.2, k);
    poe('carc', CX + 1.0, -0.75);
    const [u, v] = paraCartao('carc', V3(px, py + 0.05, pz));
    const solta = t > 66.0;
    pessoa('carc', CX + 1.0, -0.75, { e: 'alegre', blink: false, look: -0.8, ...(solta ? misturaPose({ ...ik(-1, u - 30, v), ...ik(1, u + 30, v) }, SOLTO, ease(t, 66.0, 66.35)) : { ...ik(-1, u - 30, v), ...ik(1, u + 30, v) }) }, L);
    PRATO.visible = true; PRATO.position.set(px, py, pz);
  } else if (t < 68.4) {
    // ——— 31a · "e naquela mesma noite ele e a casa toda": no pátio, junto do tanque — o carcereiro, a esposa e os dois filhos de joelhos; Paulo já segura o jarro ———
    _cena = '31a familia'; _foco = ['carc', 'esposa', 'filho1', 'filha2', 'paulo']; _alt = 0.09;   // plano de situação; o batismo em si (31b) tem ≥25%
    L = ambiente(AMB.patio);
    frente(t, 66.4, 68.4, TANQUE.x + 0.12, TANQUE.x + 0.12, -0.8, 2.35, 2.35, 2.6, 2.5, 0.7, 44);
    for (const P of LAMPS.slice(2)) glow(P.x, P.y, P.z, 0.8, 0.55);
    familiaAjoelhada(t, L);
    const pose = { armL: 0.3, bendL: -0.3, ...ik(1, 400, 600) };
    pessoa('paulo', TANQUE.x - 1.55, -0.9, { e: 'calmo', blink: B(1), look: 0.7, ...PAULO_CUR, ...pose }, L);
    pessoa('silas', TANQUE.x + 1.9, -0.95, { e: 'alegre', blink: B(2), look: -0.7, ...SILAS_CUR, ...SOLTO }, L);
    JARRO.visible = true; JARRO.position.copy(maoMundo('paulo', 1, pose, 0, 0.08)); JARRO.position.y -= 0.12; JARRO.rotation.set(0, 0, 0);
  } else if (t < 70.55) {
    // ——— 31b · "foram batizados": mais perto — Paulo ergue o jarro ACIMA da cabeça do carcereiro (sem encostar no rosto) e derrama a água; ele sorri de olhos fechados ———
    _cena = '31b batismo'; _foco = ['carc', 'paulo']; _alt = 0.25;
    L = ambiente(AMB.patio);
    frente(t, 68.4, 70.55, TANQUE.x - 0.93, TANQUE.x - 0.93, -0.75, 1.0, 0.98, 1.55, 1.55, 1.0, 40);
    for (const P of LAMPS.slice(2)) glow(P.x, P.y, P.z, 0.8, 0.55);
    const cxk = TANQUE.x - 0.5, czk = -0.65;
    poe('carc', cxk, czk);
    pessoa('carc', cxk, czk, { e: t > 69.7 ? 'serenoSorri' : 'calmo', blink: false, look: -0.3, ajoelhado: true, ...ORA, aceno: 6 }, L);
    poe('paulo', TANQUE.x - 1.35, -0.9);
    const topo = doCartao('carc', 300, 70 + 210 + 6);   // o alto da cabeça dele
    const sobe = ease(t, 68.5, 69.2), incl = ease(t, 69.35, 69.65);
    const alvoJ = V3(topo.x - 0.05, topo.y + 0.38, topo.z + 0.02);
    const [u, v] = paraCartao('paulo', V3(lerp(cards.paulo.m.position.x + 0.2, alvoJ.x - 0.06, sobe), lerp(0.95, alvoJ.y - 0.1, sobe), alvoJ.z));
    const pose = { ...ik(-1, 250, 640), ...ik(1, u, v) };
    pessoa('paulo', TANQUE.x - 1.35, -0.9, { e: 'calmo', blink: false, look: 0.8, ...PAULO_CUR, ...pose }, L);
    const J = maoMundo('paulo', 1, pose, 0, 0.12); J.y += 0.06;
    JARRO.visible = true; JARRO.position.copy(J); JARRO.rotation.set(0, 0, -1.9 * incl);
    if (t > 69.6 && t < 70.45) { const boca = V3(J.x + 0.15 * incl, J.y + 0.08 * (1 - incl) - 0.02, J.z + 0.03), fim = V3(topo.x, topo.y - 0.02, topo.z + 0.05), L2 = boca.distanceTo(fim);
      AGUA.visible = true; AGUA.position.copy(boca).lerp(fim, 0.5); AGUA.scale.set(1, L2, 1); AGUA.quaternion.setFromUnitVectors(V3(0, 1, 0), boca.clone().sub(fim).normalize());
      GOTAS.forEach((m, i) => { const f = ((t * 2.2) + i / 10) % 1, sd = i % 2 ? 1 : -1; m.visible = true; m.position.set(fim.x + sd * (0.28 + f * 0.2), fim.y - f * 0.6 + Math.sin(f * Math.PI) * 0.1, fim.z + 0.06); }); }
  } else if (t < 73.85) {
    // ——— 32 · "e ficaram numa alegria que parecia impossível": dentro de casa, todos comemoram — pulos, braços erguidos, palmas ———
    _cena = '32 alegria'; _foco = ['paulo', 'silas', 'carc', 'esposa']; _alt = 0.25;
    L = ambiente(AMB.casa);
    frente(t, 70.55, 73.85, CX - 0.02, CX - 0.02, -0.2, 1.85, 1.8, 1.6, 1.6, 1.0, 44);
    for (const P of LAMPS.slice(0, 2)) glow(P.x, P.y, P.z, 0.6, 0.45);
    PRATO.visible = true; PRATO.position.set(CX + 0.2, 0.55, -1.35);
    const fes = ease(t, 70.6, 70.95);
    const G = [['paulo', -1.25, -0.4, ALTO, 0], ['esposa', -0.45, -0.3, PALMAS, 1], ['carc', 0.35, -0.3, ALTO, 2], ['silas', 1.2, -0.45, PALMAS, 3], ['filho1', -0.85, 0.45, ALTO, 4], ['filha2', 0.85, 0.45, ALTO, 5]];
    G.forEach(([k, dx, z, P, i]) => pessoa(k, CX + dx, z, { e: 'alegre', blink: false, look: dx < 0 ? 0.5 : -0.5, ...(k === 'paulo' ? PAULO_CUR : k === 'silas' ? SILAS_CUR : {}), ...misturaPose(SOLTO, P, fes) }, L, pula(t, 70.7 + i * 0.07, 7, k.startsWith('fil') ? 0.14 : 0.07, i)));
  } else if (t < 76.8) {
    // ——— 33 · "de manhã tentaram soltar os dois de fininho": de madrugada, na porta da prisão, um guarda abre o portão e faz "psiu" com o dedo nos lábios, chamando com a outra mão ———
    _cena = '33 fininho'; _foco = ['paulo', 'silas', 'g1']; _alt = 0.25;
    L = ambiente(AMB.alva);
    camAt([PF + 0.15, 1.5, 3.4], [PF + 0.15, 1.1, -3.6], 42);
    tochas(TOCHAS_FORA, 0.3);
    const ab = ease(t, 74.4, 75.1); FOLHA_E.rotation.y = -1.45 * ab; FOLHA_D.rotation.y = 1.45 * ab;
    pessoa('g1', PF - 0.6, -2.7, { e: 'focus', blink: false, look: 0.8, silencio: t > 75.6, ...(t > 75.6 ? { ...ik(-1, 110, 560) } : SOLTO) }, L);
    pessoa('paulo', PF + 0.1, -4.7, { e: 'firme', blink: false, look: 0.5, ...PAULO_CUR, ...SOLTO }, L);
    pessoa('silas', PF + 0.75, -4.85, { e: 'confuso', blink: false, look: 0.5, ...SILAS_CUR, ...SOLTO }, L);
  } else if (t < 80.05) {
    // ——— 34 · "mas Paulo soltou a bomba de que eram cidadãos romanos": Paulo, firme, a mão no peito; em "romanos" o guarda leva um susto ———
    _cena = '34 romanos'; _foco = ['paulo', 'g1']; _alt = 0.25;
    L = ambiente(AMB.alva, AMB.aurora, 0.4);
    frente(t, 76.8, 80.05, PF + 0.33, PF + 0.33, -2.7, 1.15, 1.12, 1.5, 1.5, 1.1, 38);
    FOLHA_E.rotation.y = -1.45; FOLHA_D.rotation.y = 1.45;
    const ch = ease(t, 77.2, 77.55);
    pessoa('paulo', PF - 0.1, -2.75, { e: fala(t, 77.04, 79.95, 'falaFirme', 'firme'), blink: false, look: 0.8, ...PAULO_CUR, ...misturaPose(SOLTO, PEITO, ch) }, L);
    pessoa('g1', PF + 0.75, -2.6, { e: t > 79.4 ? 'choque' : 'focus', blink: false, look: -0.8, ...SOLTO }, L);
  } else if (t < 82.3) {
    // ——— 35 · "e que bateram neles ilegalmente": Paulo aponta para os curativos de Silas; Silas mostra o braço enfaixado; o guarda baixa a cabeça ———
    _cena = '35 ilegal'; _foco = ['paulo', 'silas', 'g1']; _alt = 0.25;
    L = ambiente(AMB.alva, AMB.aurora, 0.5);
    frente(t, 80.05, 82.3, PF + 0.02, PF + 0.02, -2.8, 1.35, 1.3, 1.55, 1.55, 1.1, 42);
    FOLHA_E.rotation.y = -1.45; FOLHA_D.rotation.y = 1.45;
    const ap = ease(t, 80.3, 80.6);
    pessoa('silas', PF - 0.7, -3.0, { e: 'sad', blink: false, look: 0.5, ...SILAS_CUR, ...misturaPose(SOLTO, { armR: 0.3, bendR: -0.3, ...ik(-1, 170, 560) }, ap) }, L);
    pessoa('paulo', PF + 0.05, -2.75, { e: fala(t, 80.1, 82.2, 'falaFirme', 'firme'), blink: false, look: -0.8, ...PAULO_CUR, ...misturaPose(SOLTO, APONTA_E, ap), dedoE: ap > 0.6 }, L);
    pessoa('g1', PF + 0.75, -2.6, { e: 'sad', blink: false, look: -0.8, ...SOLTO, aceno: 10 * ease(t, 81.2, 81.6) }, L);
  } else if (t < 83.95) {
    // ——— 36 · "aí os chefes ficaram com medo": os magistrados, no tribunal, de olhos arregalados; um leva a mão à boca ———
    _cena = '36 chefes medo'; _foco = ['mag1', 'mag2']; _alt = 0.25;
    L = ambiente(AMB.aurora);
    frente(t, 82.3, 83.95, TRIB.x, TRIB.x, TRIB.z - 0.2, 1.25, 1.2, 1.75, 1.75, 1.6, 38);
    pessoa('mag1', TRIB.x - 0.6, TRIB.z - 0.2, { e: t > 83.4 ? 'medo' : 'surprised', blink: false, look: 0.3, ...SOLTO, maoBoca: t > 83.5 }, L, 0.5);
    pessoa('mag2', TRIB.x + 0.6, TRIB.z - 0.2, { e: 'medo', blink: false, look: -0.3, ...misturaPose(SOLTO, PALMAS_S, ease(t, 82.7, 83.0)) }, L, 0.5);
  } else if (t < 85.1) {
    // ——— 37 · "pediram desculpa": na porta da prisão, os dois magistrados se curvam diante de Paulo e Silas, mãos juntas ———
    _cena = '37 desculpa'; _foco = ['mag1', 'mag2', 'paulo', 'silas']; _alt = 0.25;
    L = ambiente(AMB.aurora);
    frente(t, 83.95, 85.1, PF + 0.07, PF + 0.07, -1.85, 1.8, 1.75, 1.6, 1.6, 1.05, 44);
    FOLHA_E.rotation.y = -1.45; FOLHA_D.rotation.y = 1.45;
    const cur = ease(t, 84.05, 84.4);
    pessoa('paulo', PF - 1.1, -1.9, { e: 'calmo', blink: false, look: 0.8, ...PAULO_CUR, ...SOLTO }, L);
    pessoa('silas', PF - 0.35, -2.0, { e: 'calmo', blink: false, look: 0.8, ...SILAS_CUR, ...SOLTO }, L);
    pessoa('mag1', PF + 0.5, -1.7, { e: 'sad', blink: false, look: -0.8, ...ORA, lean: -12 * cur, aceno: 22 * cur }, L);
    pessoa('mag2', PF + 1.25, -1.9, { e: 'sad', blink: false, look: -0.8, ...ORA, lean: -12 * cur, aceno: 22 * cur }, L);
  } else if (t < 86.65) {
    // ——— 38 · "e escoltaram pra fora": pela porta da cidade, os magistrados acompanham Paulo e Silas para fora (câmera parada) ———
    _cena = '38 escolta'; _foco = ['paulo', 'silas']; _alt = 0.25;
    L = ambiente(AMB.aurora);
    camAt([PORTAO.x + 0.7, 1.6, 7.2], [PORTAO.x + 0.6, 1.1, -1.0], 42);
    const z = 0.2 - 1.1 * (t - 85.1), x = PORTAO.x + 0.9 - 0.55 * (t - 85.1);
    pessoa('mag1', x + 0.95, z + 0.25, { e: 'sad', blink: false, look: -0.5, ...SOLTO, ...passo(t, 7, 2) }, L);
    pessoa('silas', x + 0.5, z + 0.1, { e: 'calmo', blink: false, look: -0.4, ...SILAS_CUR, ...SOLTO, ...passo(t, 7, 1) }, L);
    pessoa('paulo', x - 0.3, z, { e: 'calmo', blink: false, look: -0.4, ...PAULO_CUR, ...SOLTO, ...passo(t, 7) }, L);
  } else if (t < 90.3) {
    // ——— 39 · "e eles ainda passaram na casa de Lídia pra fortalecer quem tava lá": no pátio de Lídia (panos de púrpura), os irmãos recebem os dois; em "fortalecer" Paulo põe a mão no ombro de um irmão, todos sorriem ———
    _cena = '39 lidia'; _foco = ['paulo', 'silas', 'lidia']; _alt = 0.25;
    L = ambiente(AMB.dia);
    frente(t, 86.65, 90.3, LX, LX, -0.9, 1.8, 1.8, 1.6, 1.6, 1.1, 40);
    const ac = ease(t, 87.0, 87.4);
    pessoa('lidia', LX - 0.15, -1.25, { e: fala(t, 88.2, 89.0, 'falaFeliz', 'alegre'), blink: false, look: -0.5, ...misturaPose(SOLTO, PALMAS_S, ac) }, L);
    pessoa('c2', LX + 0.75, -1.5, { e: 'alegre', blink: B(4), look: -0.6, ...SOLTO }, L);
    pessoa('c3', LX - 1.3, -1.4, { e: 'alegre', blink: B(5), look: 0.5, ...SOLTO }, L);
    // Paulo e o irmão c1: a mão de Paulo no ombro dele (o cartão de Paulo fica 0,06 m À FRENTE)
    const toque = ease(t, 88.84, 89.2);
    poe('c1', LX + 1.3, -0.55); poe('paulo', LX + 0.62, -0.49);
    const ombro = paraCartao('paulo', doCartao('c1', 220, 470));
    pessoa('c1', LX + 1.3, -0.55, { e: t > 89.2 ? 'alegre' : 'calmo', blink: false, look: -0.7, ...SOLTO }, L);
    pessoa('paulo', LX + 0.62, -0.49, { e: fala(t, 88.84, 90.1, 'falaFeliz', 'alegre'), blink: false, look: 0.7, ...PAULO_CUR, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, ombro[0], ombro[1]) }, toque) }, L);
    pessoa('silas', LX - 0.85, -0.35, { e: 'alegre', blink: B(2), look: 0.3, ...SILAS_CUR, ...misturaPose(SOLTO, PALMAS_S, ac) }, L);
  } else {
    // ——— 40 · "depois de uma noite dessas, o coração nunca volta pro mesmo lugar": à beira do rio, ao nascer do sol, Paulo e Silas sorrindo; em "coração" Paulo põe a mão no peito ———
    _cena = '40 coracao'; _foco = ['paulo', 'silas']; _alt = 0.40;
    L = ambiente(AMB.aurora);
    SOL.visible = true; SOL.position.set(RX + 18, 9, -160);
    frente(t, 90.3, DUR, RX + 0.1, RX + 0.1, 0.4, 1.2, 1.12, 1.5, 1.45, 1.15, 38);
    const mao = ease(t, 92.85, 93.25);
    pessoa('silas', RX + 0.55, 0.5, { e: 'alegre', blink: B(2), look: -0.4, ...SILAS_CUR, ...SOLTO }, L);
    pessoa('paulo', RX - 0.35, 0.4, { e: t > 93.3 ? 'serenoSorri' : 'alegre', blink: false, look: 0.4, ...PAULO_CUR, ...misturaPose(SOLTO, PEITO, mao) }, L);
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}
function troncoAbre(k) { TRONCO_TOP.position.set(0, 0.16 + 0.05 * Math.sin(Math.PI * k) - 0.16 * k, TZ + 0.42 * Math.sqrt(k)); TRONCO_TOP.rotation.set(0.25 * k, 0, 0.06 * k); }
function familiaAjoelhada(t, L) {
  pessoa('carc', TANQUE.x - 0.5, -0.65, { e: 'calmo', blink: false, look: -0.3, ajoelhado: true, ...ORA, aceno: 4 }, L);
  pessoa('esposa', TANQUE.x + 0.3, -0.75, { e: 'calmo', blink: false, look: -0.3, ajoelhado: true, ...ORA, aceno: 4 }, L);
  pessoa('filho1', TANQUE.x + 0.95, -0.55, { e: 'alegre', blink: blinkAt(t, 7), look: -0.4, ajoelhado: true, ...ORA }, L);
  pessoa('filha2', TANQUE.x + 1.45, -0.6, { e: 'alegre', blink: blinkAt(t, 8), look: -0.4, ajoelhado: true, ...ORA }, L);
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => auditar(t);
window._cards = cards;
render(0);
window.READY = true;
