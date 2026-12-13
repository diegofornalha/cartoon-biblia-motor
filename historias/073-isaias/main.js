// 073 · Isaías 6 — "A vocação de Isaías" (narração 070_vocacao-isaias.mp3, 74,72 s) — estilo Cartoon 3D.
// Sem texto, letras ou números. O Senhor no trono = SÓ LUZ (uma coluna que desce de fora do quadro sobre o trono vazio; regra 28: nunca disco, nenhuma figura humana);
// "a orla do manto enchia o templo" = um tecido de LUZ dourada que desce os degraus e se espalha pelo chão. Serafins = silhuetas de luz sem rosto com seis asas 3D (regra 20).
// "Ai de mim" = olhos de choque com a boca falaN. A brasa: o serafim a pega no altar com a TENAZ (pela mão, regra 16), leva sem salto (regra 47) e ela ENCOSTA no lábio por um
// instante (sem queimadura, sem dor: brilho suave e depois sorriso). "Eis-me aqui, envia-me" = a mão no peito e depois aberta para a luz, palma para cima, cotovelo baixo.
// Lugares: templo (x = 0), palácio de Uzias (x = −200), rua de Jerusalém (x = 200), a terra ao entardecer (x = 400).
// AUDIT = a auditoria() de 070-davi-arrependido (que já traz a de 066: salto do "dar" > 5%/quadro e cotovelo que troca de lado; e as de 069/070: cabeça fora do quadro com o tronco
// dentro, céu em faixas de 5%, ajoelhado com câmera < 35°) + regras novas da 073 (ver testeQuebra e o bloco [073] da auditoria()).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 75.52;   // áudio (74,72) + respiro de 0,8 s do render.sh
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


const nuvem = r => new THREE.IcosahedronGeometry(r, 1);
const capim = (cor = '#9aae5a', rep = 10) => textura(cor, g => { for (let i = 0; i < 1400; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '230,240,170' : '70,100,40'},${.12 + rnd(i * 3) * .15})`; g.lineWidth = 2; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i) - .5) * 6, y - 6 - rnd(i * 5) * 10); g.stroke(); } }, rep);

// ═════════ O TEMPLO (x = 0): piso de pedra vermelho-escura, paredes azul-petróleo com faixa dourada, colunas claras, teto alto de madeira;
//           ao fundo a ESCADARIA de 9 degraus até o TRONO altíssimo (3,6 m); à esquerda o ALTAR DO INCENSO com as brasas; na frente as PORTAS de bronze ═════════
const IS = [0.6, 0.0];                  // onde Isaías fica
const ALT = [-1.7, -2.4], ALT_Y = 1.0;  // o altar do incenso e a altura das brasas
const DEG_N = 9, DEG_H = 0.4, DEG_D = 0.55, DEG_Z0 = -5.6, TOPO_Y = DEG_N * DEG_H, Z_FUNDO = -14.8;
const TRONO = [0, -11.6];
const PORTA_Z = 7.6;
const PORTA = new THREE.Group(); scene.add(PORTA);   // os umbrais e as folhas das portas (tremem em "tremiam")
const FOLHAS = [];
const OBST = [];   // caixas sólidas perto de quem anda (AUDIT: cartão dentro de objeto)
const BRASAS = [], TRONO_M = [], TOCO = [];
const LAMPS = [], FLAMAS_T = [];
{
  const piso = textura('#7a4636', g => { g.strokeStyle = 'rgba(40,20,14,.45)'; g.lineWidth = 5; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke(); }
    for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '200,140,110' : '60,30,20'},${.06 + rnd(i * 3) * .08})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 13) * 512, 6 + rnd(i) * 18, 4 + rnd(i + 1) * 10); } }, 8);
  add(scene, new THREE.Mesh(box(16, 0.06, 30), toon('#ffffff', { map: piso })), 0, 0, -4, 0);
  const paredeT = textura('#2e4a5e', g => { for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '90,130,150' : '10,20,30'},${.06 + rnd(i * 3) * .07})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 12 + rnd(i) * 30, 8 + rnd(i + 1) * 16, 0, 0, 7); g.fill(); } }, 3);
  for (const s of [-1, 1]) { add(scene, new THREE.Mesh(box(0.4, 17, 30), toon('#ffffff', { map: paredeT })), s * 7.2, 8.5, -4, 0.04);
    add(scene, new THREE.Mesh(box(0.06, 0.32, 29.6), toon('#c89a3a')), s * 6.98, 5.6, -4, 0); add(scene, new THREE.Mesh(box(0.06, 0.2, 29.6), toon('#c89a3a')), s * 6.98, 1.1, -4, 0); }
  add(scene, new THREE.Mesh(box(14.8, 17, 0.4), toon('#ffffff', { map: paredeT })), 0, 8.5, Z_FUNDO - 0.2, 0.04);
  // a parede da frente com o vão da porta (3,4 × 5,2 m)
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(5.6, 17, 0.4), toon('#ffffff', { map: paredeT })), s * 4.5, 8.5, PORTA_Z + 0.35, 0.04);
  add(scene, new THREE.Mesh(box(3.4, 11.8, 0.4), toon('#ffffff', { map: paredeT })), 0, 11.1, PORTA_Z + 0.35, 0.04);
  add(scene, new THREE.Mesh(box(14.8, 0.3, 30), toon('#3a2418')), 0, 17.0, -4, 0);   // teto [073 revisão: mais alto, a coluna do trono vem de FORA do quadro, nunca do teto]
  for (let i = 0; i < 12; i++) add(scene, new THREE.Mesh(box(14.4, 0.3, 0.3), toon('#5a3a22')), 0, 16.75, -17 + i * 2.4, 0.02);
  // colunas claras com capitel dourado
  for (const s of [-1, 1]) for (const z of [5, 1, -3, -7, -11]) { add(scene, new THREE.Mesh(cil(0.42, 0.46, 16.4, 16), toon('#e8dcc0')), s * 4.7, 8.2, z, 0.04);
    add(scene, new THREE.Mesh(box(1.1, 0.3, 1.1), toon('#c89a3a')), s * 4.7, 16.45, z, 0.03); add(scene, new THREE.Mesh(box(1.1, 0.24, 1.1), toon('#d8c8a4')), s * 4.7, 0.12, z, 0.02); }
  // a escadaria: cada degrau é uma caixa do chão até o seu topo, até a parede do fundo (faces de cima em alturas diferentes e larguras diferentes: sem z-fighting)
  for (let i = 0; i < DEG_N; i++) { const h = (i + 1) * DEG_H, zf = DEG_Z0 - i * DEG_D, d = zf - Z_FUNDO, w = 7.0 - i * 0.25;
    add(scene, new THREE.Mesh(box(w, h, d), toon(i % 2 ? '#cdbf9f' : '#ddd1b4')), 0, h / 2, zf - d / 2, 0.03); }
  // o TRONO (vazio: o Senhor só como luz): assento, encosto alto e braços dourados, almofada vermelha
  const TY = TOPO_Y;
  TRONO_M.push(add(scene, new THREE.Mesh(box(1.7, 0.75, 1.2), toon('#d8a838')), TRONO[0], TY + 0.375, TRONO[1], 0.035));
  add(scene, new THREE.Mesh(box(1.4, 0.12, 1.0), toon('#2a3a7a')), TRONO[0], TY + 0.81, TRONO[1] + 0.05, 0.02);   // (almofada)
  TRONO_M.push(add(scene, new THREE.Mesh(box(1.9, 3.6, 0.3), toon('#d8a838')), TRONO[0], TY + 1.8, TRONO[1] - 0.72, 0.035));
  add(scene, new THREE.Mesh(box(1.3, 2.6, 0.06), toon('#2a3a7a')), TRONO[0], TY + 2.0, TRONO[1] - 0.55, 0);   // o encosto azul-escuro: a luz dourada se destaca (vermelho + luz lia como fogo)
  for (const s of [-1, 1]) { add(scene, new THREE.Mesh(box(0.22, 0.5, 1.2), toon('#c8962a')), TRONO[0] + s * 0.86, TY + 1.0, TRONO[1], 0.02); add(scene, new THREE.Mesh(esfera(0.16, 12, 8), toon('#f0c040')), TRONO[0] + s * 0.95, TY + 3.7, TRONO[1] - 0.72, 0.015); }
  // o ALTAR DO INCENSO: caixa dourada com chifres nos cantos e uma bacia de bronze com as BRASAS acesas
  const altar = add(scene, new THREE.Mesh(box(0.62, 0.9, 0.62), toon('#d8a838')), ALT[0], 0.45, ALT[1], 0.03); OBST.push({ m: altar, o: 'altar' });
  add(scene, new THREE.Mesh(box(0.76, 0.08, 0.76), toon('#c8902a')), ALT[0], 0.94, ALT[1], 0.02);
  for (const [sx, sz] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 8), toon('#e8b840')), ALT[0] + sx * 0.32, 1.04, ALT[1] + sz * 0.32, 0.01);
  add(scene, new THREE.Mesh(cil(0.24, 0.17, 0.1, 18), toon('#6a4a2a')), ALT[0], 1.0, ALT[1], 0.015);
  const brasaM = [new THREE.MeshBasicMaterial({ color: '#ff6a28' }), new THREE.MeshBasicMaterial({ color: '#e0401c' }), new THREE.MeshBasicMaterial({ color: '#ffa040' })];
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.05 + (i % 3) * 0.055; BRASAS.push(add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.045 + rnd(i) * 0.02, 0), brasaM[i % 3]), ALT[0] + Math.cos(a) * r, 1.06, ALT[1] + Math.sin(a) * r, 0.008)); }
  // candelabros de pé (chamas + luz quente)
  for (const [x, z] of [[-3.5, -4.6], [3.5, -4.6]]) { add(scene, new THREE.Mesh(cil(0.05, 0.09, 1.7, 10), toon('#b8862a')), x, 0.85, z, 0.015); add(scene, new THREE.Mesh(cil(0.24, 0.1, 0.16, 14), toon('#d8a838')), x, 1.76, z, 0.015);
    add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 8), new THREE.MeshBasicMaterial({ color: '#ffb030' })), x, 1.95, z, 0); FLAMAS_T.push([x, 2.0, z]);
    const l = new THREE.PointLight('#ffb860', 0, 9, 1.2); l.position.set(x, 2.2, z); scene.add(l); LAMPS.push(l); }
  // as PORTAS: dois umbrais, a verga e as duas folhas de bronze com tachas (tudo no grupo PORTA, que treme)
  PORTA.position.set(0, 0, PORTA_Z);
  for (const s of [-1, 1]) { add(PORTA, new THREE.Mesh(box(0.55, 5.6, 0.7), toon('#e2d4b4')), s * 1.98, 2.8, 0, 0.03);
    const f = add(PORTA, new THREE.Mesh(box(1.68, 5.0, 0.14), toon('#b8862a')), s * 0.85, 2.5, -0.05, 0.025); FOLHAS.push(f);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) add(f, new THREE.Mesh(esfera(0.05, 8, 6), toon('#f0c850')), (c - 0.5) * 0.8, -1.6 + r * 1.05, -0.09, 0); }
  add(PORTA, new THREE.Mesh(box(4.6, 0.6, 0.8), toon('#d8c8a4')), 0, 5.9, 0, 0.03);
  add(PORTA, new THREE.Mesh(box(4.8, 0.14, 0.9), toon('#c89a3a')), 0, 6.27, 0, 0.02);
}

// ═════════ O PALÁCIO DE UZIAS (x = −200), de noite: sala pequena e escura, o trono vazio do rei, a COROA numa almofada roxa sobre um banquinho, uma lamparina que se apaga ═════════
const PX0 = -200;
const COROA = new THREE.Group(); scene.add(COROA);
let LAMP_P = null, CHAMA_P = null;
{
  const piso = textura('#5a4a44', g => { g.strokeStyle = 'rgba(20,10,10,.4)'; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke(); } }, 4);
  add(scene, new THREE.Mesh(box(10, 0.06, 10), toon('#ffffff', { map: piso })), PX0, 0, -1, 0);
  add(scene, new THREE.Mesh(box(10, 6, 0.3), toon('#4a2a4a')), PX0, 3, -4.2, 0.03);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 6, 10), toon('#3e2440')), PX0 + s * 4.2, 3, -1, 0.03);
  add(scene, new THREE.Mesh(box(10, 0.3, 10), toon('#2a1818')), PX0, 5.5, -1, 0);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(1.1, 4.6, 0.1), toon('#6a2a6a')), PX0 + s * 2.2, 2.4, -4.0, 0.02);
  // o trono do rei, vazio
  add(scene, new THREE.Mesh(box(1.2, 0.55, 0.85), toon('#c89a3a')), PX0, 0.3, -3.2, 0.03);
  add(scene, new THREE.Mesh(box(1.0, 0.1, 0.7), toon('#7a2a6a')), PX0, 0.62, -3.15, 0.015);
  add(scene, new THREE.Mesh(box(1.25, 1.9, 0.16), toon('#c89a3a')), PX0, 1.3, -3.6, 0.03);
  // o banquinho com a almofada e a coroa
  add(scene, new THREE.Mesh(cil(0.26, 0.3, 0.62, 16), toon('#7a5a3a')), PX0, 0.31, -1.6, 0.02);
  add(scene, new THREE.Mesh(box(0.62, 0.14, 0.52), toon('#6a2a7a')), PX0, 0.69, -1.6, 0.025);
  for (const [dx, dz] of [[-0.3, -0.25], [0.3, -0.25], [-0.3, 0.25], [0.3, 0.25]]) add(scene, new THREE.Mesh(esfera(0.035, 8, 6), toon('#e8b830')), PX0 + dx, 0.66, -1.6 + dz, 0.008);
  add(COROA, new THREE.Mesh(cil(0.15, 0.15, 0.1, 24), toon('#f0c040')), 0, 0.05, 0, 0.012);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; add(COROA, new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.1, 6), toon('#f0c040')), Math.cos(a) * 0.15, 0.14, Math.sin(a) * 0.15, 0.008);
    add(COROA, new THREE.Mesh(esfera(0.022, 8, 6), toon(i % 2 ? '#c83a3a' : '#3a7ac8')), Math.cos(a) * 0.155, 0.05, Math.sin(a) * 0.155, 0.006); }
  COROA.position.set(PX0, 0.76, -1.6); COROA.rotation.x = 0.12;
  // a lamparina num pé, ao lado: a chama se apaga em "morreu"
  add(scene, new THREE.Mesh(cil(0.04, 0.07, 1.0, 10), toon('#8a6a3a')), PX0 + 0.75, 0.5, -1.85, 0.012);
  add(scene, new THREE.Mesh(cil(0.12, 0.07, 0.08, 14), toon('#c8902a')), PX0 + 0.75, 1.03, -1.85, 0.012);
  CHAMA_P = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.15, 8), new THREE.MeshBasicMaterial({ color: '#ffb030' })), PX0 + 0.75, 1.14, -1.85, 0);
  LAMP_P = new THREE.PointLight('#ffb860', 0, 6, 1.2); LAMP_P.position.set(PX0 + 0.75, 1.4, -1.7); scene.add(LAMP_P);
}

// ═════════ A RUA DE JERUSALÉM (x = 200), de dia: casas de barro dos dois lados, a gente de "lábios impuros" ═════════
const RX = 200;
{
  const laje = textura('#d8c49a', g => { g.strokeStyle = 'rgba(120,90,60,.35)'; g.lineWidth = 4; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke(); } }, 10);
  add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: laje })), RX, 0, -10, 0);
  // casas ao fundo, em fila contínua (de borda a borda, sem fatia: elas atravessam o quadro inteiro)
  for (let i = 0; i < 9; i++) { const h = 3.6 + rnd(i * 5) * 1.6; casa(RX - 10 + i * 2.6, -6.5 - rnd(i) * 0.6, 2.6, h, 2.2, ['#e6cfa6', '#e2c69a', '#d8b888', '#ecd8b0'][i % 4]); }
  for (let i = 0; i < 6; i++) casa(RX - 9 + i * 3.6, -12, 3.4, 6.5 + rnd(i * 3) * 2, 2.5, ['#d8c098', '#e0c8a0'][i % 2]);
  palmeira(RX - 4.2, -4.6, 5.2); palmeira(RX + 4.6, -4.8, 5.6);
}

// ═════════ A TERRA (x = 400), ao entardecer: o alto de um morro com um grande TEREBINTO na beira; atrás, o morro cai num barranco (a árvore derrubada some lá);
//           depois sobra o TOCO, e do toco brota a SEMENTINHA ═════════
const TX4 = 400, ARV = [TX4 + 0.4, -6.8];
const ARV_TOPO = new THREE.Group(); scene.add(ARV_TOPO);   // tronco de cima + copa (cai para trás em "devastado")
const BROTO = new THREE.Group(); scene.add(BROTO);
const CAPIM_M = toon('#ffffff');
{
  CAPIM_M.map = capim('#8aa84a', 14);
  add(scene, new THREE.Mesh(box(40, 3, 24), CAPIM_M), TX4, -1.5, ARV[1] + 12 - 0.7, 0);   // o morro: o topo em y = 0 até a beira (z = −7,5); atrás cai
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(esfera(10 + rnd(i * 3) * 6, 20, 12), toon(['#7a8a4a', '#6a7a44', '#8a9a5a'][i % 3])), TX4 - 36 + i * 12, -9, -40 - rnd(i) * 8, 0.04).scale.set(1.5, 0.55, 1);
  // o toco (fica sempre) com o anel claro do corte em cima (2 cm acima: sem z-fighting)
  TOCO.push(add(scene, new THREE.Mesh(cil(0.36, 0.48, 0.9, 16), toon('#7a5a3a')), ARV[0], 0.45, ARV[1], 0.03));
  add(scene, new THREE.Mesh(cil(0.33, 0.33, 0.04, 20), toon('#e8c890')), ARV[0], 0.91, ARV[1], 0);
  for (const r of [0.22, 0.12]) add(scene, new THREE.Mesh(new THREE.RingGeometry(r, r + 0.02, 24), new THREE.MeshBasicMaterial({ color: '#a8804e', side: THREE.DoubleSide })), ARV[0], 0.94, ARV[1], 0).rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(cil(0.07, 0.13, 0.36, 8), toon('#6a4a30')), ARV[0] + s * 0.42, 0.1, ARV[1] + 0.1, 0.02).rotation.z = s * 1.2;   // raízes (curtas: inteiras no close do toco)
  // o tronco de cima e a copa (pivô no topo do toco)
  ARV_TOPO.position.set(ARV[0], 0.9, ARV[1]);
  add(ARV_TOPO, new THREE.Mesh(cil(0.3, 0.36, 3.0, 14), toon('#7a5a3a')), 0, 1.5, 0, 0.03);
  for (const [dx, dy, dz, r] of [[0, 4.0, 0, 1.8], [-1.3, 3.4, 0.2, 1.25], [1.35, 3.5, -0.1, 1.3], [0.2, 5.0, 0.1, 1.2], [-0.6, 4.6, -0.5, 1.1]]) add(ARV_TOPO, new THREE.Mesh(esfera(r, 16, 12), toon('#5a8a3a')), dx, dy, dz, 0.04).scale.set(1.1, 0.85, 1);
  // a sementinha: caule e duas folhas (cresce em "sementinha")
  BROTO.position.set(ARV[0] - 0.05, 0.93, ARV[1] + 0.05);
  add(BROTO, new THREE.Mesh(cil(0.022, 0.03, 0.3, 8), toon('#5ab03a')), 0, 0.15, 0, 0.01);
  for (const s of [-1, 1]) { const f = add(BROTO, new THREE.Mesh(esfera(0.09, 12, 8), toon('#6ccc44')), s * 0.09, 0.3, 0, 0.01); f.scale.set(1.1, 0.45, 0.6); f.rotation.z = s * 0.5; }
}
// a brasa que o serafim pega (a mais perto da borda de fora da bacia) e quando
const T_PEGA = 35.86;
let B_PEGA = 0; { let best = 9; BRASAS.forEach((b, i) => { const d = Math.hypot(b.position.x - (ALT[0] - 0.12), b.position.z - ALT[1]); if (d < best) { best = d; B_PEGA = i; } }); }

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
// ——— personagens: Davi rei (manto roxo, coroa, barba ruiva), Natã (profeta, manto azul-acinzentado, cabelo grisalho longo),
// ——— personagens: Isaías (profeta jovem, manto azul, faixa marrom, sem barba: a boca fica à vista na brasa), os dois SERAFINS (silhuetas de luz sem rosto, com seis asas 3D),
//     e a gente da rua de Jerusalém (figurantes com cartão próprio) ———
const ELENCO = {
  isaias: { pele: '#d9a87e', manto: '#3a6a9a', barra: '#e6d3b0', faixa: '#8a5a2a', cabelo: '#3a2418', estilo: 'curto' },
  serafim: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  serafim2: { luz: true, luzHalo: false, luzContorno: '#b8862a', pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  povo1: { pele: '#c99a72', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo2: { pele: '#e2b48c', manto: '#5a8a5a', faixa: '#6a4a22', cabelo: '#5a3a22', estilo: 'curto', barba: '#5a3a22' },
  povo3: { pele: '#b98a62', manto: '#c8883a', faixa: '#6a3a22', cabelo: '#1e1612', estilo: 'longo', capuz: '#8a5a8a', cilios: true },
  povo4: { pele: '#d9a87e', manto: '#6a6aa8', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  povo5: { pele: '#c99a72', manto: '#8a6a4a', faixa: '#3a2a1a', cabelo: '#9a9690', estilo: 'curto', barba: '#b0aca4' },
};
const HD = { isaias: 2.4, serafim: 1.6, serafim2: 1.6, povo1: 1.2, povo2: 1.2, povo3: 1.2, povo4: 1.2, povo5: 1.2 };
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
  Object.assign(_pose[k], { concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz });   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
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
const troca = (t, T0, A, Bx) => ({ e: t < T0 ? A : Bx, blink: Math.abs(t - T0) < 0.07 });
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
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); _camKey = [...p, ...l, fov].map(v => v.toFixed(3)).join(','); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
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

// ——— AUDIT: a auditoria() de 064-rute copiada INTEIRA (cortado, bloqueado por nomeado ou figurante, altura, cabeça baixa, clareia, brilho, céu cinza, topo do quadro cinza,

// ═════════ [073] AS SEIS ASAS do serafim (3D, filhas do cartão: giram com ele). Coordenadas do cartão: x = (u − 300)·0,002, y = (1000 − v)·0,002, z > 0 = para a câmera.
//   par de CIMA (voando, atrás do cartão), par do ROSTO (k 0 = erguidas ao lado da cabeça → 1 = cruzadas cobrindo a cabeça) e par dos PÉS (k 0 = abertas → 1 = cruzadas sobre os pés),
//   as duas da frente 3 cm à frente do cartão. Asas opacas (creme com contorno dourado), nunca translúcidas. ═════════
const asaTx = (() => { const c = canvas(512, 256), g = c.getContext('2d');   // [073 revisão] asa de PENA: penas longas arredondadas em leque, sobrepostas, e uma fileira de penas curtas (coberteiras) por cima
  const raiz = [24, 120], pena = (a, L, w, cor) => { g.save(); g.translate(...raiz); g.rotate(a); g.beginPath(); g.moveTo(0, -w * 0.5); g.quadraticCurveTo(L * 0.55, -w * 1.05, L - w * 0.5, -w * 0.45);
    g.arc(L - w * 0.5, 0, w * 0.5, -Math.PI / 2, Math.PI / 2); g.quadraticCurveTo(L * 0.55, w * 1.05, 0, w * 0.5); g.closePath(); g.fillStyle = cor; g.fill(); g.lineWidth = 7; g.strokeStyle = '#c08a2a'; g.stroke();
    g.beginPath(); g.moveTo(L * 0.15, 0); g.lineTo(L - w * 0.7, 0); g.lineWidth = 3; g.strokeStyle = 'rgba(200,150,70,.6)'; g.stroke(); g.restore(); };
  for (let i = 0; i < 7; i++) pena(-0.36 + i * 0.12, 470 - i * 42, 44, i % 2 ? '#fff6e2' : '#fff0d0');          // penas de voo (da ponta para a raiz)
  for (let i = 0; i < 5; i++) pena(-0.3 + i * 0.13, 260 - i * 22, 52, '#fffaf0');                               // coberteiras curtas por cima
  g.beginPath(); g.ellipse(70, 112, 70, 44, -0.2, 0, 7); g.fillStyle = '#fffcf6'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#c08a2a'; g.stroke();   // o "ombro" da asa, macio
  return tex(c); })();
const asaMat = new THREE.MeshBasicMaterial({ map: asaTx, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, fog: false });
function mkAsa(L) { const geo = new THREE.PlaneGeometry(L, L / 2); geo.translate(L / 2 - L * 24 / 512, L / 2 * (8 / 256), 0); return new THREE.Mesh(geo, asaMat); }
const ASAS = {};
for (const k of ['serafim', 'serafim2']) {
  const A = []; const def = [['cima', 0.85, 0.14, 1.06, -0.03], ['rosto', 0.6, 0.16, 1.5, 0.035], ['pes', 0.62, 0.15, 0.5, 0.035]];
  for (const [nome, L, x, y, z] of def) for (const s of [1, -1]) { const pv = new THREE.Object3D(); pv.position.set(s * x, y, z); pv.scale.x = s; const m = mkAsa(L); pv.add(m); cards[k].m.add(pv); A.push({ nome, s, pv, m, L }); }
  ASAS[k] = A;
}
// ângulos (rad, a partir do eixo +x da asa direita): bate = fase da batida; kR, kP = 0..1 rosto e pés cobertos; aberta = quanto o par de cima abre (0 = erguidas, 1 = bem abertas)
function asas(k, t, { kR = 0, kP = 0, aberta = 0.5, fase = 0, vel = 7, amp = 10 } = {}) {
  const bate = Math.sin(t * vel + fase);
  for (const a of ASAS[k]) { let ang;
    if (a.nome === 'cima') ang = (lerp(48, 30, aberta) + amp * bate) * Math.PI / 180;   // [073 revisão] abertas para os LADOS (nunca em pé atrás da cabeça)
    else if (a.nome === 'rosto') ang = lerp(18, 206, sm(kR)) * Math.PI / 180;
    else ang = lerp(-30, -118, sm(kP)) * Math.PI / 180;
    a.pv.rotation.z = a.s > 0 ? ang : -ang; }
}
// pontas das asas no mundo (AUDIT: serafim INTEIRO com as asas; asa na frente do rosto de outro)
function pontasAsas(k) { const out = []; for (const a of ASAS[k]) { a.pv.updateMatrixWorld(true); for (const [x, y] of [[a.L * 0.93, -0.06 * a.L], [a.L * 0.75, 0.04 * a.L], [a.L * 0.5, 0.2 * a.L], [a.L * 0.5, -0.2 * a.L]]) out.push(a.pv.localToWorld(V3(x, y, 0))); } return out; }

// ═════════ a TENAZ (pinça de bronze) com a BRASA na ponta: a posição vem sempre da MÃO do serafim (regra 16); a brasa só sai do altar presa à pinça ═════════
const TENAZ = new THREE.Group(); scene.add(TENAZ);
const TENAZ_L = 0.5;
{ const mat = toon('#5a3a22');   // [073 revisão] duas hastes que se abrem e duas PONTAS curvas que prendem a brasa (não é bastão)
  const seg = (x0, z0, x1, z1, w = 0.016) => { const L = Math.hypot(x1 - x0, z1 - z0), m = add(TENAZ, new THREE.Mesh(box(w, w, L), mat), (x0 + x1) / 2, 0, (z0 + z1) / 2, 0.006); m.rotation.y = Math.atan2(x1 - x0, z1 - z0); };
  for (const s of [-1, 1]) { seg(s * 0.007, 0, s * 0.01, TENAZ_L - 0.13); seg(s * 0.01, TENAZ_L - 0.13, s * 0.058, TENAZ_L - 0.02, 0.015); seg(s * 0.058, TENAZ_L - 0.02, s * 0.06, TENAZ_L + 0.04, 0.014); seg(s * 0.06, TENAZ_L + 0.04, s * 0.026, TENAZ_L + 0.075, 0.013); }   // cabo único (hastes coladas) e as duas mandíbulas abertas em curva só na ponta
  add(TENAZ, new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.01, 6, 14), mat), 0, 0, 0, 0); add(TENAZ, new THREE.Mesh(cil(0.016, 0.016, 0.03, 10), mat), 0, 0, TENAZ_L - 0.13, 0).rotation.x = Math.PI / 2; }   // a articulação
const brasaTx = (() => { const c = canvas(128, 128), g = c.getContext('2d'); const gr = g.createRadialGradient(64, 64, 6, 64, 64, 70); gr.addColorStop(0, '#ffe080'); gr.addColorStop(0.5, '#ff7a24'); gr.addColorStop(1, '#c8341a'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = '#3a0c06'; g.lineWidth = 6; g.lineCap = 'round'; for (const [a, b] of [[[10, 30], [60, 58]], [[60, 58], [118, 40]], [[60, 58], [52, 120]], [[20, 96], [52, 84]], [[90, 100], [70, 70]]]) { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
  return tex(c); })();
const BRASA = add(TENAZ, new THREE.Mesh(new THREE.IcosahedronGeometry(0.042, 1), new THREE.MeshBasicMaterial({ map: brasaTx })), 0, 0, TENAZ_L + 0.03, 0.008);   // brasa viva: miolo claro, rachaduras escuras
let _tenaz = null;   // { dono, mao (mundo), ponta (mundo) } para a AUDIT
// põe a tenaz com o cabo na MÃO (Hm, mundo) apontando para P (mundo); com = brasa presa
const _bz = new THREE.Vector3(), _bx = new THREE.Vector3(), _by = new THREE.Vector3(), _bm = new THREE.Matrix4();
function tenazEm(dono, Hm, P, com = true) { TENAZ.visible = true; TENAZ.position.copy(Hm);
  _bz.copy(P).sub(Hm).normalize(); _bx.copy(_bz).cross(cam.getWorldDirection(new THREE.Vector3())).normalize(); _by.copy(_bz).cross(_bx).normalize();   // as duas pontas abertas de LADO para a câmera (sempre se veem as duas)
  TENAZ.quaternion.setFromRotationMatrix(_bm.makeBasis(_bx, _by, _bz)); TENAZ.updateMatrixWorld(true); BRASA.visible = com; BRASA.rotation.set(_t * 0.7, _t * 0.4, 0);
  const ponta = BRASA.getWorldPosition(new THREE.Vector3()); _tenaz = { dono, mao: Hm.clone(), ponta, com };
  if (com) { glowT('q', ...atras(ponta, 0.06).toArray(), 0.24, 0.6);
    for (let i = 0; i < 4; i++) { const f = ((_t * 1.6 + i / 4) % 1), Q = ponta.clone().add(V3(0.012 * Math.sin(_t * 9 + i * 2), 0.03 + 0.09 * f, 0)); glowT('q', ...frente(Q, 0.02).toArray(), 0.035 * (1 - f) + 0.01, 0.9 * (1 - f)); } }   // o fio de faísca (curto: nunca sobe ao rosto)
  return ponta; }   // (a brasa tem regra própria na AUDIT: faixa da boca e ≤ 0,6 s encostada)
// a mão do serafim no mundo, para o braço que segura a tenaz (o cabo fica 4 cm à frente da mão, para a pinça aparecer por cima dos dedos)
const maoW = (k, P) => { const [u, v] = bracoPos(_angPad(P), 1).mao; return frente(poseCartao(k, u, v), 0.04); };

// ═════════ as COLUNAS DE LUZ (cilindros 3D aditivos, de 070): a do TRONO (o Senhor só como luz), a do PERDÃO sobre Isaías e a do FIM ═════════
function mkCil(r, h, cor, corMiolo) {
  const mk = (rr, c) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: { cor: { value: new THREE.Color(c) }, op: { value: 0 }, h2: { value: h / 2 } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vY = position.y; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 cor; uniform float op; uniform float h2; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 2.0); float base = smoothstep(-h2, -h2 + 0.4, vY); gl_FragColor = vec4(cor*op*f*base, 1.); }` });
  const G = new THREE.Group(); scene.add(G); const m1 = mk(r, cor), m2 = mk(r * 0.38, corMiolo);
  G.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28, 1, true), m1)); G.add(new THREE.Mesh(new THREE.CylinderGeometry(r * 0.38, r * 0.38, h, 20, 1, true), m2));
  const C = { G, r, h, o: 0, set(o) { G.visible = o > 0.01; m1.uniforms.op.value = 0.6 * o; m2.uniforms.op.value = 0.38 * o; C.o = o; } };
  G.visible = false; return C; }
const CIL_T = mkCil(0.62, 13, '#ffd070', '#fff6dc'); CIL_T.G.position.set(TRONO[0], TOPO_Y + 0.8 + 6.5, TRONO[1] + 0.1);
const LUZ_I = [IS[0] + 0.4, IS[1] - 0.6];   // [073 revisão] ATRÁS de Isaías, um pouco à direita (do lado de fora do par): nunca no vão entre ele e o serafim   // [regra 61] a luz do perdão: atrás e ao lado de Isaías, MESMO lugar nos planos 18–21
const CIL_I = mkCil(0.22, 9, '#ffb83a', '#ffe6a0'); CIL_I.G.position.set(LUZ_I[0], 4.5, LUZ_I[1]);
const FIM = [2.3, 0.0], LUZ_F = [FIM[0] - 0.5, FIM[1] - 0.7];
const CIL_F = mkCil(0.26, 9, '#ffb83a', '#ffe6a0'); CIL_F.G.position.set(LUZ_F[0], 4.5, LUZ_F[1]);
const CILS = [CIL_T, CIL_I, CIL_F];
// a poça dourada no chão (encosta nos pés de quem recebe a luz)
const mkPoca = () => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,226,120,1)'); gr.addColorStop(0.6, 'rgba(255,214,90,.75)'); gr.addColorStop(1, 'rgba(255,210,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.75, 40), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.rotation.x = -Math.PI / 2; m.scale.set(1.3, 0.85, 1); m.visible = false; scene.add(m); return m; };
const POCA_I = mkPoca(); POCA_I.position.set(IS[0] + 0.18, 0.045, IS[1] - 0.15); POCA_I.scale.set(0.62, 0.5, 1);   // a poça só em volta dos pés dele (o serafim fica fora)
const POCA_F = mkPoca(); POCA_F.position.set(FIM[0] - 0.15, 0.045, FIM[1] - 0.25);
function luzSobre(C, poca, o) { C.set(o); poca.visible = o > 0.01; poca.material.opacity = 0.75 * o; }

// ═════════ a ORLA DO MANTO (luz em forma de tecido): uma faixa que desce do trono pelos degraus e se espalha pelo chão do templo, com dobras que andam;
//   prog 0..1 = até onde a frente já chegou (o tecido "enche tudo") ═════════
const MANTO = (() => {
  const P = [[TOPO_Y + 0.04, TRONO[1] + 0.6], [TOPO_Y + 0.04, DEG_Z0 - 8 * DEG_D + 0.035]];
  for (let i = DEG_N - 1; i >= 0; i--) { const zr = DEG_Z0 - i * DEG_D + 0.035, yb = i ? i * DEG_H + 0.04 : 0.05; P.push([yb, zr]); if (i) P.push([yb, DEG_Z0 - (i - 1) * DEG_D + 0.035]); }
  P.push([0.05, 6.0]);
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const LT = L[L.length - 1];
  const N = 320, C = 28, pos = [], aS = [], aU = [], idx = [];
  const at = d => { let i = 1; while (i < L.length - 1 && L[i] < d) i++; const k = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; };
  for (let j = 0; j <= N; j++) { const d = LT * j / N, [y, z] = at(d), w = z < DEG_Z0 ? lerp(2.4, 4.2, clamp((z - TRONO[1]) / (DEG_Z0 - TRONO[1]))) : lerp(4.2, 13.5, clamp((z - DEG_Z0) / 6.5));
    for (let i = 0; i <= C; i++) { const u = i / C * 2 - 1; pos.push(u * w / 2, y, z); aS.push(j / N); aU.push(u); } }
  for (let j = 0; j < N; j++) for (let i = 0; i < C; i++) { const a = j * (C + 1) + i, b = a + C + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('aS', new THREE.Float32BufferAttribute(aS, 1)); geo.setAttribute('aU', new THREE.Float32BufferAttribute(aU, 1)); geo.setIndex(idx);
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: { prog: { value: 0 }, tempo: { value: 0 }, op: { value: 1 } },
    vertexShader: `attribute float aS; attribute float aU; varying float vS; varying float vU; void main(){ vS = aS; vU = aU; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform float prog; uniform float tempo; uniform float op; varying float vS; varying float vU;
      void main(){ float fr = prog + 0.012*sin(vU*9.0 + tempo*3.0);
        float a = smoothstep(fr, fr - 0.02, vS);
        float dob = 0.55 + 0.45*sin(vU*16.0 + vS*70.0 - tempo*2.6);
        float borda = smoothstep(1.0, 0.7, abs(vU));
        float orla = smoothstep(fr - 0.05, fr - 0.01, vS) * a;
        vec3 c = mix(vec3(1.0,0.62,0.18), vec3(1.0,0.86,0.5), dob) * (0.45 + 0.4*dob) + vec3(1.0,0.8,0.4)*orla*0.9;
        gl_FragColor = vec4(c*a*borda*op*0.62, 1.0); }` });
  const m = new THREE.Mesh(geo, mat); m.visible = false; scene.add(m); m.userData = { mat, LT, at, P };
  return m; })();
// caixa invisível que acompanha a parte já coberta (AUDIT da transformação: tamanho e deslocamento da frente)
const MANTO_BOX = new THREE.Mesh(box(1, 1, 1), new THREE.MeshBasicMaterial({ visible: false })); scene.add(MANTO_BOX);
const MANTO_P0 = (() => { const a = MANTO.userData.at(0.06 * MANTO.userData.LT); return V3(0, a[0], a[1]); })();
function manto(prog, t, op = 1) { MANTO.visible = prog > 0.001; MANTO.userData.mat.uniforms.prog.value = prog; MANTO.userData.mat.uniforms.tempo.value = t; MANTO.userData.mat.uniforms.op.value = op;
  const [y, z] = MANTO.userData.at(MANTO.userData.LT * clamp(prog)), z0 = TRONO[1] + 0.6; MANTO_BOX.position.set(0, (TOPO_Y + y) / 2, (z0 + z) / 2); MANTO_BOX.scale.set(3, Math.max(0.05, TOPO_Y - y), Math.max(0.05, z - z0));
  return V3(0, y, z); }

// ═════════ FUMAÇA (sprites macias, creme quente, mistura normal) e POEIRA (da verga das portas). Entram em _parts: a AUDIT barra fumaça no rosto ═════════
const fumTx = (() => { const c = canvas(128, 128), g = c.getContext('2d'); for (let i = 0; i < 6; i++) { const x = 40 + rnd(i) * 48, y = 40 + rnd(i * 3) * 48, r = 26 + rnd(i * 5) * 22, gr = g.createRadialGradient(x, y, 2, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); } return tex(c); })();
const FUMOS = Array.from({ length: 46 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: fumTx, transparent: true, depthWrite: false, color: '#f2dcb8', opacity: 0 })); m.visible = false; scene.add(m); return m; });
let _fi = 0;
function fumo(x, y, z, s, o, cor = '#f2dcb8') { const m = FUMOS[_fi++]; if (!m || o <= 0.01) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = Math.min(0.85, o); m.material.color.set(cor); _parts.push(['fumaça', m]); }
const POEIRA = Array.from({ length: 26 }, (_, i) => { const m = new THREE.Mesh(box(0.05, 0.05, 0.05), new THREE.MeshBasicMaterial({ color: i % 2 ? '#d8c4a0' : '#b8a07a' })); m.visible = false; scene.add(m); return m; });

// ——— ambientes novos ———
Object.assign(AMB, {
  templo: { top: '#1a2050', hor: '#3a4878', hs: '#ffe4c4', hg: '#4a2e3a', hi: 1.7, kc: '#ffd2a0', ki: 1.0, luz: '#fff0e0', fog: '#2a2030', nuv: '#5a6488' },
  palacio: { top: '#141838', hor: '#2a3460', hs: '#c8c0e8', hg: '#3a2a3a', hi: 1.15, kc: '#ffc890', ki: 0.55, luz: '#e8e0f4', fog: '#1a1420', nuv: '#5a6488' },
  tarde: { top: '#3a5aa0', hor: '#f4b070', hs: '#ffd8b0', hg: '#5a4a40', hi: 1.7, kc: '#ffb070', ki: 1.4, luz: '#fff0e0', fog: '#d89a70', nuv: '#ffc898' },
});
// [regra 66] piscadas: nunca a ±0,3 s de uma palavra-chave (verbo, chegada de objeto, reação)
const KEYS = [2.24, 3.52, 4.80, 5.84, 6.48, 6.80, 7.36, 7.76, 10.60, 11.16, 13.12, 13.68, 14.40, 14.72, 15.79, 16.16, 16.72, 17.40, 18.04, 18.72, 19.28, 21.20, 22.52, 25.16, 26.11, 26.64,
  29.20, 29.52, 31.20, 34.08, 34.40, 35.68, 36.16, 36.56, 37.28, 38.32, 40.00, 41.12, 42.80, 44.40, 45.08, 45.56, 46.85, 47.80, 48.91, 49.84, 51.60, 53.80, 54.64, 55.36, 56.08,
  58.04, 58.32, 61.52, 64.08, 64.88, 66.24, 68.16, 68.80, 69.16, 69.92, 70.48, 71.84, 73.08, 73.28, 73.92];
const pertoChave = t => KEYS.some(k => Math.abs(t - k) <= 0.32);
//     mão alheia no rosto, partícula no rosto/acima da cabeça, glow que vira auréola, cartão dentro de objeto, cabeça fora do canvas, ajoelhado/sentado com câmera baixa,
//     citado fora do _foco, porta, transformação, BEBÊ no colo, ABRAÇO, CARINHO feminino, toque com quem toca atrás, "dar" sem o objeto chegar, eira)
//     + as regras da 062: [regra 9] tampo entre a câmera e quem está sentado e ≤ 15% de baixo (é o que libera "sentado" com câmera nivelada, lição 029);
//     [regra 28] luz divina em disco; [regra 13] luz divina sobre a cabeça; [regra 11] par de fala com olhos diferentes; [regra 30] fala alegre sem falaAlegre;
//     [regra 39 · nova] 'focus'/'corajoso' (sobrancelha de raiva) em quem escuta. Cada regra tem um caso em testeQuebra() que PRECISA falhar (?teste=…).
//     [066] + a mesa de Corinto no tampoNaFrente e no OBST, objeto-chave DESENHADO no cartão (_obj com função), FOME sem sorriso, RECEBER com a mão em concha, VINHO escuro. ———
const CITA = [
  [3.04, 4.40, ['isaias']],              // "eu, Isaías"
  [4.48, 5.30, ['isaias']],              // "tô no templo"
  [12.08, 15.70, ['serafim', 'serafim2']],   // "acima dele tinha serafim voando, seis asas cada"
  [15.70, 17.28, ['serafim2']],          // "cobrindo rosto e pés"
  [17.28, 20.00, ['serafim', 'serafim2']],   // "e gritando santo, santo, santo"
  [35.36, 37.00, ['serafim']],           // "aí um serafim vem"
  [37.00, 39.00, ['isaias']],            // "e encosta uma brasa viva na minha boca"
]
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = [];     // nenhum figurante nesta história (o bloco da AUDIT fica)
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
      if (T.y + 0.08 > y0 && Math.abs(Hp[0] - A[0]) < rx + 0.02 && cam.position.distanceTo(V3(P.x, T.y, P.z)) > cam.position.distanceTo(T) - 0.3) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); } }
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
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.frente) continue; const bl = bracoPos(po.arms, -1), br = bracoPos(po.arms, 1);
    const cruza = (p1, p2, p3, p4) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0; };
    const ergue = bl.mao[1] < 640 && br.mao[1] < 640;
    if (cruza(bl.cot, bl.mao, br.cot, br.mao)) res.caixas.push(`${k}: ANTEBRAÇOS EM X`);
    else if (ergue && (br.mao[0] < 295 || bl.mao[0] > 305)) res.caixas.push(`${k}: mão passa da linha do meio (antebraços em X)`);
    else if (ergue && br.mao[0] - bl.mao[0] < 110) res.caixas.push(`${k}: mãos JUNTAS no meio (${(br.mao[0] - bl.mao[0]).toFixed(0)} px < 110; antebraços em X)`); }
  // (G · regras 6/26/52) FATIA de cartão na borda de LADO: parte do corpo (u 150–450, ombro e joelho) dentro e parte fora do quadro = ERRO
  for (const [k] of vis) { let den = 0, fora = 0; for (const u of [150, 450]) for (const v of [330, 700]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[1]) > 1) continue; if (Math.abs(q[0]) <= 1) den++; else fora++; }
    if (den && fora) res.caixas.push(`${k}: FATIA na borda de lado do quadro`); }
  // (E · regra 6) o serafim nomeado fica INTEIRO com as seis asas: toda ponta de asa dentro do quadro
  for (const k of _foco) if (ASAS[k] && cards[k].m.visible) { const fora = pontasAsas(k).filter(P => { const q = proj(P.x, P.y, P.z); return q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1; }).length;
    if (fora) res.caixas.push(`${k}: ${fora} ponta(s) de asa fora do quadro`); }
  // (F) asa de serafim na FRENTE do rosto de outro (mais perto da câmera e dentro da caixa do rosto) = ERRO
  for (const s of ['serafim', 'serafim2']) if (cards[s].m.visible) for (const [k] of vis) { if (ASAS[k] || !_foco.includes(k)) continue; const Fw = rostoCartao(k), dF = cam.position.distanceTo(Fw), q0 = proj(Fw.x, Fw.y, Fw.z),
      e = proj(Fw.x + 0.22 * cards[k].m.scale.x, Fw.y + 0.22, Fw.z);
    for (const P of pontasAsas(s)) { const q = proj(P.x, P.y, P.z); if (cam.position.distanceTo(P) < dF && Math.abs(q[0] - q0[0]) < Math.abs(e[0] - q0[0]) && Math.abs(q[1] - q0[1]) < Math.abs(e[1] - q0[1])) { res.caixas.push(`asa de ${s} na frente do rosto de ${k}`); break; } } }
  // (A · regra 16) a TENAZ se move PELA MÃO: o cabo a ≤ 2,5% da largura da mão real do serafim (a do braço desenhado); brasa nunca solta
  if (_tenaz && TENAZ.visible && !_tenazSo) { const po = _pose[_tenaz.dono]; if (!po || !cards[_tenaz.dono].m.visible) res.caixas.push('TENAZ sem dono à vista');
    else { const [u, v] = bracoPos(po.arms, 1).mao, Hm = frente(poseCartao(_tenaz.dono, u, v), 0.04), T = TENAZ.position, a = proj(Hm.x, Hm.y, Hm.z), b = proj(T.x, T.y, T.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
      if (d > 0.025) res.caixas.push(`TENAZ longe da mão de ${_tenaz.dono} (${(d * 100).toFixed(1)}% da largura)`); } }
  if (BRASA.visible && !TENAZ.visible) res.caixas.push('BRASA solta, sem a tenaz');
  // (B · regras 12/31) a BRASA no rosto de Isaías: dentro da caixa do rosto ela só anda pela FAIXA DA BOCA (v 335–420 no cartão: abaixo do nariz e dos olhos, nunca na testa ou nos olhos),
  //   e fica ENCOSTADA no lábio (≤ 5 cm do ponto do lábio) por ≤ 0,6 s seguidos; a mão do serafim nunca entra no rosto (regra da mão alheia, acima)
  { let toca = false;
    if (_tenaz && TENAZ.visible && BRASA.visible && cards.isaias.m.visible && _pose.isaias) { const P = _tenaz.ponta, Fw = rostoCartao('isaias'), m = cards.isaias.m, a = yawDe(m), lx = (P.x - Fw.x) * Math.cos(a) - (P.z - Fw.z) * Math.sin(a), ly = P.y - Fw.y, fr = 0.3 * m.scale.x;
      const dCart = Math.abs((P.x - m.position.x) * Math.sin(a) + (P.z - m.position.z) * Math.cos(a));
      if (Math.abs(lx) < fr && Math.abs(ly) < fr && dCart < 0.15) { const [u, v] = paraCartao('isaias', P), po = _pose.isaias, al = (po.lean || 0) * Math.PI / 180;
        const du = u - 300, dv = v - 975, vv = 975 + du * Math.sin(-al) + dv * Math.cos(-al) - (po.bob || 0) * 1000;
        if (vv < 335 || vv > 420) res.caixas.push(`BRASA no rosto de Isaías FORA da faixa da boca (v ${vv.toFixed(0)})`); }
      if (_labio && P.distanceTo(_labio) < 0.05) toca = true; }
    const a = _brasaAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = [], n = toca ? (a && _t - a.t < 0.04 && _t > a.t ? a.n + 1 : 1) : 0; if (n / 30 > 0.6 + 1e-6) err.push(`BRASA encostada nos lábios por mais de 0,6 s (${(n / 30).toFixed(2)} s)`); res.caixas.push(...err); _brasaAnt = { t: _t, n, err }; } }
  // (C) a brasa PURIFICA, não fere: nos planos da brasa (_semDor) Isaías nunca tem cara de dor, choro ou susto
  if (_semDor && cards.isaias.m.visible && DOR.includes((_pose.isaias || {}).e)) res.caixas.push(`DOR: Isaías com '${_pose.isaias.e}' no toque da brasa (é purificação)`);
  // (D · regra 66) piscada a ±0,3 s de uma palavra-chave em quem está no _foco
  if (pertoChave(_t)) for (const k of _foco) if (cards[k].m.visible && (_pose[k] || {}).blink) res.caixas.push(`${k} PISCA perto da palavra-chave (${_t.toFixed(2)} s)`);
  // (H · 069 "mão sem braço", adaptada) mão dentro da cabeça SEM o braço desenhado por cima (bracoFrente/maoBoca): a mão some atrás do rosto = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (((u - 300) / 150) ** 2 + ((v - 275) / 140) ** 2 < 1 && po.frente !== (sd < 0 ? 'e' : 'd')) res.caixas.push(`${k}: mão ${sd < 0 ? 'esquerda' : 'direita'} ESCONDIDA atrás da cabeça (sem bracoFrente)`); } }
  // (I · regra 65) objeto-chave do plano INTEIRO no quadro (nenhum canto da caixa fora)
  for (const [nome, objs] of _inteiros) { const b = new THREE.Box3(); for (const o of objs) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) continue; let fora = 0;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora++; }
    if (fora) res.caixas.push(`OBJETO-CHAVE ${nome} cortado pela borda`); }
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
function arvoreCai(k) { const q = k * k, cai = ease(k, 0.5, 1); ARV_TOPO.rotation.set(0, 0, 1.33 * q); ARV_TOPO.position.set(ARV[0] - 0.55 * cai, 0.9 - 0.6 * cai, ARV[1] + 0.15 * cai); }
let _tenazSo = false, _perdao = null, _fora = false, _semDor = false, _labio = null, _inteiros = [], _brasaAnt = null;
const DOR = ['choque', 'medo', 'angustia', 'chora', 'falaChoque', 'falaMedo', 'falaAngustia', 'falaChora', 'grita', 'sad', 'falaTriste', 'panico'];


// ——— poses de Isaías ———
const devagarW = k => 0.5 + 4 * Math.pow(k - 0.5, 3);   // a mão passa DEVAGAR pelo braço esticado (troca de ramo sem salto do cotovelo)
const PEITO_I = { ...SOLTO_O, ...ikRamo(-1, 262, 505, -1) };                      // [073 revisão] a mão ESQUERDA no peito, alta (v 505, acima do cinto); entra por flexiona: o antebraço sobe à frente com o cotovelo junto ao corpo
const peito = k => flexiona(SOLTO_O, PEITO_I, k);                                   // SOLTO → mão no peito (e de volta com 1 − k)
const NAO_P = { ...SOLTO_O, ...ikFora(1, 372, 522), palmas: 'd' };                 // [regra 3] "não, para": a palma à frente do peito, nunca acima do ombro
const BOCA_P = { ...SOLTO_O, ...ikFora(1, 322, 376), bracoFrente: 'd' };           // a mão sobre a boca ("boca impura"): braço desenhado POR CIMA do rosto, cotovelo baixo
const LABIO_P = { ...SOLTO_O, ...ikFora(1, 322, 366), bracoFrente: 'd' };          // a ponta dos dedos no lábio ("boca marcada")
const ENVIA = { ...SOLTO_O, ...ikRamo(1, 478, 520, -1), concha: 'd' };   // [073 revisão] cotovelo JUNTO ao corpo (ramo de dentro), o antebraço estendido para fora                 // "pode me enviar": a mão aberta, palma para CIMA, estendida para a luz (cotovelo baixo)
const PERGUNTA = { ...ikRamo(-1, 228, 500, -1), ...ikRamo(1, 372, 500, 1), concha: true };   // [073 revisão 2 · regra 77] cada mão do SEU lado, a ~0,14 m do meio (só as pontas das conchas se encostam), cotovelos para baixo
const angMix = (A, B, k) => { k = clamp(k); const a = _angPad(A), b = _angPad(B); return { armL: lerp(a.armL, b.armL, k), bendL: lerp(a.bendL, b.bendL, k), armR: lerp(a.armR, b.armR, k), bendR: lerp(a.bendR, b.bendR, k) }; };   // ombro e cotovelo juntos: cada mão sobe pelo próprio lado (nunca passa da linha do meio)   // [073 revisão] concha À FRENTE DO PEITO (v 522), mãos juntas no meio, cotovelos para baixo // "até quando?": as duas mãos abertas, palmas para cima, à frente do peito
const TU_P = { ...SOLTO_O, ...ikFora(1, 528, 572), concha: 'd' };                  // [regra 58] falar com o povo: a mão estendida para eles, palma para CIMA
const DAMBOS = { ...ikFora(-1, 150, 560), ...ikFora(1, 450, 560), concha: true };   // "não sacar": dar de ombros, as duas palmas para cima
const BRIGA = { ...SOLTO_P, ...ikFora(1, 492, 548), palmas: 'd' };                 // discussão na rua (palma aberta, sem dedo em riste)
const COCHICHO = { ...SOLTO_P, cochicha: true };
const SER_PALMA_D = { ...SOLTO_P, ...ikFora(1, 478, 482), palmas: 'd' };           // serafim: a palma aberta para a luz do trono (à altura do ombro, cotovelo baixo)
const SER_PALMA_E = { ...SOLTO_P, ...ikFora(-1, 122, 482), palmas: 'e' };
// ——— a coreografia da tenaz (sempre a partir da mão; a ponta, onde fica a brasa, é calculada da mão real do braço desenhado) ———
// alvo da ponta → mão: iteração de ponto fixo (a tenaz tem comprimento fixo; a mão real sai do ik do cartão)
const S_TZ = -1;   // [073 revisão] o ramo do cotovelo do braço da tenaz: FIXO (regra 48) e JUNTO ao corpo (antebraço para fora; nunca cotovelo para fora com o punho no quadril)
function tenazPara(k, P, dir, ladoFora = true) {
  let hand = P.clone().addScaledVector(dir, -(TENAZ_L + 0.03)), arms = null, Hm = null;
  for (let it = 0; it < 4; it++) { const [u, v] = uvVis(k, hand); arms = ikRamo(1, u, v, S_TZ); Hm = maoW(k, arms); const ponta = Hm.clone().addScaledVector(P.clone().sub(Hm).normalize(), TENAZ_L + 0.03);
    hand.add(P.clone().sub(ponta)); }
  return arms; }
const LIP_V = () => TESTE === 'brasaOlho' ? 282 : 367;
const labio = () => frente(poseCartao('isaias', 274, LIP_V()), 0.035);   // o canto de baixo do lábio (a brasa encosta na borda da boca, não a tapa)

let _aponta = null, _partida = null;
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0; POEIRA.forEach(m => m.visible = false);
  LAMPS.forEach(l => l.intensity = 0); LAMP_P.intensity = 0; LUA.visible = false;
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  NUVENS.forEach(n => n.visible = true); _tenazSo = false; _perdao = null; _fora = false; _semDor = false; _inteiros = []; _tenaz = null; _labio = null; TENAZ.visible = false; BRASA.visible = false;
  CILS.forEach(C => C.set(0)); POCA_I.visible = false; POCA_F.visible = false; manto(0, t);
  PORTA.position.set(0, 0, PORTA_Z); PORTA.rotation.set(0, 0, 0); FOLHAS.forEach(f => f.rotation.set(0, 0, 0));
  ARV_TOPO.rotation.set(0, 0, 0); ARV_TOPO.position.set(ARV[0], 0.9, ARV[1]); ARV_TOPO.visible = true; BROTO.scale.setScalar(0.001); BROTO.visible = false; BROTO.rotation.set(0, 0, 0); CAPIM_M.color.set('#ffffff');
  BRASAS.forEach(b => b.visible = true); if (t >= T_PEGA) BRASAS[B_PEGA].visible = false;   // a brasa que o serafim pegou sai do altar (está na tenaz)
  let L;
  const templo = (luzT = 1) => { L = ambiente(AMB.templo); LAMPS.forEach(l => l.intensity = 1.5); for (const [x, y, z] of FLAMAS_T) glow(x, y, z, 0.5, 0.5); CIL_T.set(luzT); };
  const isa = (p, x = IS[0], z = IS[1], luzc = L) => pessoa('isaias', x, z, { e: 'calmo', blink: B(t, 3), look: 0, ...SOLTO_O, ...p }, luzc);
  const quente = k => mixc(L, '#ffd890', k);
  // o serafim: silhueta de luz (sem rosto) + seis asas + um halo quente ATRÁS do cartão
  const ser = (k, x, z, y, p, a, halo = 0.3) => { pessoa(k, x, z, { look: 0, ...SOLTO_P, ...p, semOrelhas: true }, '#ffffff', y); asas(k, t, a);
    const P = atras(poseCartao(k, 300, 560), 0.35); glowT('q', P.x, P.y, P.z, 2.3 * (ESC[k] || 1), halo); };
  const SER_A = [-0.82, -10.25, 5.25], SER_B = [0.82, -10.55, 4.95];   // (profundidades diferentes: as asas de dentro se cruzam sem z-fighting)
  const flutua = (y, ph) => y + 0.06 * Math.sin(t * 2.1 + ph);

  if (t < 3.0) {
    // ——— 01 · "tipo assim: no ano em que o rei Uzias morreu": o palácio de noite; o trono do rei VAZIO e a COROA numa almofada; a câmera se aproxima da coroa;
    //      em "morreu" (2,24) a lamparina ao lado se apaga devagar e solta um fio de fumaça (sem nenhuma morte mostrada) ———
    _cena = '01 uzias'; _foco = []; _alt = 0;
    L = ambiente(AMB.palacio);
    const apaga = ease(t, 2.24, 2.62);
    LAMP_P.intensity = 1.5 * (1 - 0.85 * apaga); CHAMA_P.visible = apaga < 0.98; CHAMA_P.scale.setScalar(Math.max(0.02, 1 - apaga));
    glow(CHAMA_P.position.x, CHAMA_P.position.y + 0.02, CHAMA_P.position.z - 0.05, 0.45, 0.6 * (1 - apaga));
    for (let i = 0; i < 6; i++) { const tt = t - 2.4 - i * 0.1; if (tt > 0) fumo(CHAMA_P.position.x + 0.03 * Math.sin(tt * 4 + i), 1.2 + tt * 0.42, CHAMA_P.position.z, 0.1 + tt * 0.12, 0.5 * (1 - clamp(tt / 1.2)), '#c8c0d8'); }
    camMove(t, 0, 3.0, [PX0 + 0.37, 1.35, 2.2], [PX0 + 0.37, 1.18, 1.4], [PX0 + 0.37, 0.98, -1.7], [PX0 + 0.37, 0.95, -1.7], 38, 38);
    _obj = ['coroa', [COROA]]; _objMin = 0.10; _inteiros = [['coroa', [COROA]]];
  } else if (t < 4.45) {
    // ——— 02 · "eu, Isaías,": Isaías se apresenta (≥ 40%), a mão no peito; o templo ainda na penumbra (o trono vazio, sem luz) ———
    _cena = '02 eu isaias'; _foco = ['isaias']; _alt = 0.40;
    templo(0);
    const al = [IS[0], 1.36, IS[1]];
    camMove(t, 3.0, 4.45, pos(al, -10, 3.3, 0.04), pos(al, -8, 3.05, 0.04), al, al, 34);
    isa({ e: 'alegre', look: 0, ...peito(ease(t, 3.1, 3.5)) });
  } else if (t < 6.30) {
    // ——— 03 · "tô no templo e de repente": o templo inteiro (colunas, o altar do incenso com as brasas acesas, a escadaria ao fundo); câmera FIXA; Isaías entra andando e para ———
    _cena = '03 templo'; _foco = ['isaias']; _alt = 0.25;
    templo(0);
    camAt([-0.25, 1.75, 6.5], [-0.25, 1.6, -2.0], 42);
    const k = clamp((t - 4.5) / 1.3), x = lerp(-0.85, IS[0], k), anda = t > 4.5 && t < 5.8;
    isa({ e: 'neutral', look: lerp(0.3, -0.2, ease(t, 5.6, 6.0)), ...(anda ? passo(t, 6.5) : {}) }, x, IS[1]);
    _inteiros = [['altar', [OBST[0].m]]];
  } else if (t < 7.70) {
    // ——— 04 · "eu vejo o Senhor": contraplano (as portas atrás dele): Isaías olha para o alto, em choque; a luz do trono acende e esquenta o rosto dele ———
    _cena = '04 vejo'; _foco = ['isaias']; _alt = 0.40; if (t > 6.46) _cima = ['isaias'];
    const lt = ease(t, 6.3, 7.2); templo(lt);
    const al = [IS[0], 1.38, IS[1]];
    camMove(t, 6.30, 7.70, pos(al, 192, 3.2, 0.02), pos(al, 192, 2.95, 0.02), al, al, 34);
    isa({ e: 'choque', blink: false, look: 0, cima: 1.12 * ease(t, 6.3, 6.45) }, IS[0], IS[1], quente(0.55 * lt));
  } else if (t < 9.0) {
    // ——— 05 · "num trono altíssimo,": o que ele vê — a escadaria até o alto e o trono, só LUZ (uma coluna que desce de fora do quadro sobre o trono; nenhuma figura) ———
    _cena = '05 trono'; _foco = []; _alt = 0;
    templo(1);
    camMove(t, 7.70, 9.0, [0.55, 1.6, 1.2], [0.45, 1.65, 0.8], [0.1, 2.4, -6.0], [0.0, 4.6, -11.0], 46, 46);
    _inteiros = [['trono', TRONO_M]];
  } else if (t < 12.0) {
    // ——— 06 · "e a roupa dele literalmente enchendo tudo.": a ORLA DO MANTO, tecido de luz dourada, desce os degraus e se espalha pelo chão até passar pelos pés de Isaías ———
    _cena = '06 manto enche'; _foco = ['isaias']; _alt = 0.25;
    templo(1);
    camMove(t, 9.0, 12.0, [3.0, 3.3, 6.1], [2.9, 3.2, 5.8], [0.55, 1.5, -2.66], [0.55, 1.45, -2.66], 44, 44);
    const x = clamp((t - 9.05) / 2.35), prog = TESTE === 'mantoParado' ? 0.05 + 0.01 * x : 1 - Math.pow(1 - x, 1.6);
    const F = manto(prog, t);
    isa({ e: 'choque', blink: false, look: lerp(-0.6, 0.2, ease(t, 10.2, 10.9)) }, IS[0], IS[1], quente(0.35));
    _transf = { nome: 'manto de luz', objs: [MANTO_BOX], P0: MANTO_P0, P: F, naPalavra: t >= 10.6 && t < 11.2, fim: t > 11.7 };
  } else if (t < 15.70) {
    // ——— 07 · "acima dele tinha serafim voando, seis asas cada,": dois SERAFINS (silhuetas de luz, sem rosto) pairando dos lados da luz do trono; as asas batem;
    //      em "seis asas" (14,40) as seis abrem bem (dá para contar) ———
    _cena = '07 serafins'; _foco = ['serafim', 'serafim2']; _alt = 0.25;
    templo(1); manto(1, t, 0.8);
    camMove(t, 12.0, 15.70, [0, 4.1, -3.5], [0, 4.15, -3.7], [0, 5.85, -10.4], [0, 5.85, -10.4], 48, 48);
    const ab = 0.2 + 0.4 * ease(t, 14.25, 14.65);
    ser('serafim', SER_A[0], SER_A[1], flutua(SER_A[2], 0), {}, { aberta: ab, fase: 0 });
    ser('serafim2', SER_B[0], SER_B[1], flutua(SER_B[2], 1.7), {}, { aberta: ab, fase: 1.3 });
  } else if (t < 17.28) {
    // ——— 08 · "cobrindo rosto e pés,": perto de um serafim; em "rosto" (16,16) duas asas se fecham sobre a cabeça; em "pés" (16,72) duas cobrem os pés ———
    _cena = '08 cobrindo'; _foco = ['serafim2']; _alt = 0.40;
    templo(1); manto(1, t, 0.8);
    const y0 = SER_B[2] + 1.05;
    if (TESTE === 'asaCortada') camAt([SER_B[0], y0, SER_B[1] + 2.6], [SER_B[0], y0, SER_B[1]], 38);
    else camMove(t, 15.70, 17.28, [SER_B[0] - 0.26, y0 + 0.1, SER_B[1] + 6.0], [SER_B[0] - 0.26, y0 + 0.1, SER_B[1] + 5.8], [SER_B[0] - 0.26, y0, SER_B[1]], [SER_B[0] - 0.26, y0, SER_B[1]], 38);
    ser('serafim2', SER_B[0], SER_B[1], flutua(SER_B[2], 1.7), {}, { aberta: 0.3, fase: 1.3, kR: ease(t, 15.98, 16.4), kP: ease(t, 16.52, 16.95) });
  } else if (t < 20.0) {
    // ——— 09 · "e gritando 'santo, santo, santo'": os dois, rosto e pés cobertos, as palmas abertas para a luz do trono; em cada "santo" a coluna pulsa
    //      e uma onda de luz sai do peito de cada um (pulsos ≥ 0,5 s: nunca pisca) ———
    _cena = '09 santo'; _foco = ['serafim', 'serafim2']; _alt = 0.25;
    const pul = [18.04, 18.72, 19.28].reduce((s, T0) => s + pulso(t, T0 - 0.05, 0.5), 0) * (TESTE === 'brilho' ? 12 : 1);
    templo(1 + 0.35 * pul); manto(1, t, 0.8);
    if (TESTE === 'brilho') { hemi.intensity *= 1 + 0.5 * pul; key.intensity *= 1 + 0.5 * pul; }
    camMove(t, 17.28, 20.0, [0, 4.1, -3.55], [0, 4.15, -3.75], [0, 5.85, -10.4], [0, 5.85, -10.4], 48, 48);
    ser('serafim', SER_A[0], SER_A[1], flutua(SER_A[2], 0), { ...SER_PALMA_D }, { aberta: 0.45, fase: 0, kR: 1, kP: 1 });
    ser('serafim2', SER_B[0], SER_B[1], flutua(SER_B[2], 1.7), { ...SER_PALMA_E }, { aberta: 0.45, fase: 1.3, kR: 1, kP: 1 });
    for (const T0 of [18.04, 18.72, 19.28]) { const k = clamp((t - T0 + 0.05) / 0.6); if (k <= 0 || k >= 1) continue;
      for (const [sk, sx] of [['serafim', 1], ['serafim2', -1]]) { const P = atras(poseCartao(sk, 300, 560), 0.1); glowT('q', P.x + sx * 0.25 * k, P.y, P.z, 0.5 + 1.0 * k, 0.5 * (1 - k), (0.5 + 1.0 * k) * 0.3); } }
  } else if (t < 21.80) {
    // ——— 10 · "de um jeito que as portas tremiam": contraplano, as PORTAS de bronze atrás de Isaías; em "tremiam" (21,20) umbrais e folhas tremem e cai poeira da verga ———
    _cena = '10 portas'; _foco = ['isaias']; _alt = 0.25;
    templo(1);
    camAt([0.38, 1.55, -4.6], [0.38, 2.3, PORTA_Z], 40);
    const env = ease(t, 20.75, 20.95) * (1 - ease(t, 21.55, 21.8));
    PORTA.position.x = 0.05 * env * Math.sin(t * 38); PORTA.rotation.z = 0.012 * env * Math.sin(t * 31 + 1); FOLHAS.forEach((f, i) => f.rotation.y = (i ? 1 : -1) * 0.05 * env * Math.sin(t * 45 + i));
    POEIRA.forEach((m, i) => { const ts = 20.85 + rnd(i * 7) * 0.7, dt = t - ts, y = 5.55 - 4.9 * dt * dt; if (dt > 0 && y > 0.06) { m.visible = true; m.position.set(-1.9 + 3.8 * rnd(i * 3), y, PORTA_Z - 0.5); m.rotation.set(dt * 5, dt * 3, 0); _parts.push(['poeira', m]); } });
    isa({ e: 'choque', blink: false, look: -0.4, cabeca: -3 * env }, IS[0], IS[1], quente(0.45));
    _inteiros = [['portas', FOLHAS]];
  } else if (t < 24.0) {
    // ——— 11 · "e o lugar virou fumaça pura.": a fumaça (creme quente, nunca cinza) sobe do chão em volta e atrás de Isaías e cobre o fundo; o rosto dele fica limpo ———
    _cena = '11 fumaca'; _foco = ['isaias']; _alt = 0.25;
    templo(1 - 0.35 * ease(t, 22.0, 23.4)); manto(1, t, 1 - 0.5 * ease(t, 22.0, 23.4));
    const al = [IS[0] - 0.1, 1.3, IS[1]];
    camMove(t, 21.80, 24.0, pos(al, 8, 5.0, 0.2), pos(al, 6, 4.6, 0.2), al, al, 40);
    isa({ e: 'choque', blink: false, look: lerp(-0.4, 0.4, ease(t, 22.4, 23.2)) }, IS[0], IS[1], quente(0.35));
    fumaca(t, 21.85, 1);
    if (TESTE === 'fumacaRosto') { const F = frente(rostoCartao('isaias'), 0.1); fumo(F.x, F.y, F.z, 0.4, 0.6); }
  } else if (t < 30.05) {
    // ——— 12 · "eu só pensei: 'não, para… eu tô perdido', porque me veio na hora que minha boca era impura": [073 revisão] UM plano só (sem jump cut em 27,70):
    //      close (≥ 40%), olhos de CHOQUE fixos e boca falaN; em "para" a palma à frente do peito; a mão DESCE de 27,0 a 27,4 (dentro do plano);
    //      depois a mão sobe e cobre a boca em "boca" (29,20), cotovelo baixo, braço por cima do rosto; a boca passa de "O" a medo sem trocar os olhos ———
    _cena = '12 ai de mim'; _foco = ['isaias']; _alt = 0.40;
    templo(0.65); manto(1, t, 0.5);
    const al = [IS[0], 1.38, IS[1]];
    camMove(t, 24.0, 30.05, pos(al, 23, 3.0, 0.04), pos(al, 19, 2.75, 0.04), al, al, 34);
    fumaca(t, 21.85, 0.5, true);
    const ne = pulso(t, 25.16, 0.7);
    const eA = TESTE === 'fala' ? fala(t, 25.16, 27.1, 'falaChoque', 'calmo') : fala(t, 25.16, 27.1, 'falaChoque', 'choque');
    const desce = k => { const W = [335, 570], A = [372, 522], Bx = [345, 675], P = k < 0.5 ? [lerp(A[0], W[0], k * 2), lerp(A[1], W[1], k * 2)] : [lerp(W[0], Bx[0], k * 2 - 1), lerp(W[1], Bx[1], k * 2 - 1)]; return { ...SOLTO_O, ...ikRamo(1, P[0], P[1], 1), palmas: k < 0.5 ? 'd' : null }; };   // [073 revisão 2 · regra 4] pela frente do corpo (meio, v 570) e depois para baixo, à frente da coxa; mesmo ramo do cotovelo do começo ao fim
    const BAIXA = desce(1);
    const braco = t < 27.0 ? reta(SOLTO_O, NAO_P, ease(t, 25.85, 26.1)) : t < 28.75 ? desce(ease(t, 27.0, 27.4)) : reta(BAIXA, BOCA_P, ease(t, 28.75, 29.12));
    isa({ e: t < 27.4 ? eA : 'medo', blink: false, look: t < 27.4 ? 0 : -0.2, nega: 9 * ne * Math.sin(t * 15), ...braco, bracoFrente: t > 28.5 ? 'd' : null }, IS[0], IS[1], quente(0.3));
    if (TESTE === 'maoAtras' && t > 28.9) _pose.isaias.frente = null;
  } else if (t < 32.20) {
    // ——— 14 · "e eu vivia no meio de gente igual,": a rua de Jerusalém: atrás dele, dois discutem (palmas abertas, rosto bravo) e dois cochicham; Isaías triste no meio ———
    _cena = '14 gente igual'; _foco = ['isaias']; _alt = 0.25; _fora = true;
    L = ambiente(AMB.dia);
    if (TESTE === 'cabecaFora') camAt([RX, 0.9, 3.4], [RX, 1.4, -1], 40);
    else camMove(t, 30.05, 32.20, [RX, 1.6, 6.5], [RX, 1.6, 6.1], [RX, 1.42, -1], [RX, 1.42, -1], 40);
    const br = Math.sin(t * 6) * 0.5 + 0.5;
    pessoa('povo1', RX - 0.75, -1.5, { e: fala(t, 30.1, 32.2, 'falaFirme', 'firme'), blink: false, look: -0.7, ...reta(SOLTO_P, { ...SOLTO_P, ...ikFora(-1, 108, 548), palmas: 'e' }, ease(t, 30.2, 30.5)) }, L);
    pessoa('povo2', RX - 1.3, -2.8, { e: 'bravo', blink: false, look: 0.7, ...BRIGA, lean: 3 * br }, L);
    pessoa('povo3', RX + 0.8, -1.7, { e: 'sorrisoFalso', blink: B(t, 41), look: 0.7, ...COCHICHO }, L);
    pessoa('povo4', RX + (TESTE === 'fatia' ? 1.95 : 1.3), -2.8, { e: 'sorrisoFalso', blink: B(t, 43), look: -0.7, ...SOLTO_P }, L);
    isa({ e: 'sad', blink: false, look: -0.2 }, RX, 0.2);
  } else if (t < 35.30) {
    // ——— 15 · "e mesmo assim eu tinha acabado de ver o rei.": de lado, a luz do trono ao fundo; em "ver" (34,08) ele olha para o alto, e em "rei" (34,40) abaixa a cabeça ———
    _cena = '15 ver o rei'; _foco = ['isaias']; _alt = 0.25; if (t > 34.0 && t < 34.42) _cima = ['isaias'];
    templo(1); manto(1, t, 0.8);
    camMove(t, 32.20, 35.30, [-1.4, 1.6, 6.6], [-1.35, 1.6, 6.3], [0.47, 2.0, -3.3], [0.47, 2.0, -3.3], 42, 42);
    const cimaK = ease(t, 33.88, 34.0) * (1 - ease(t, 34.42, 34.6)), q = ease(t, 34.42, 34.85);
    isa({ ...troca(t, 34.86, 'choque', 'reverente'), look: -0.8, cima: 1.12 * cimaK - 0.5 * q, queixo: 0.55 * q, lean: -4 * q }, IS[0], IS[1], quente(0.45));
  } else if (t < 37.0) {
    // ——— 16 · "aí um serafim vem": no altar do incenso, o serafim pega uma brasa com a TENAZ (pela mão), ergue e, em "vem" (36,16), voa na direção de Isaías ———
    _cena = '16 serafim vem'; _foco = ['serafim']; _alt = 0.25;
    templo(1); manto(1, t, 0.8);
    camAt([-1.25, 1.65, 5.4], [-1.75, 1.25, -2.0], 42);
    const voa = ease(t, 36.16, 36.55), voa2 = ease(t, 36.45, 37.0);
    const sx = lerp(ALT[0] - 0.75, -2.3, voa) + 1.1 * voa2, sz = lerp(ALT[1], -1.75, voa), sy = 0.35 + 0.08 * Math.sin(t * 2.1);
    poe('serafim', sx, sz, sy); pessoa('serafim', sx, sz, { ...SOLTO_P, segura: true }, '#ffffff', sy);   // pose provisória: o cartão no lugar, para o uvVis
    const bowl = V3(BRASAS[B_PEGA].position.x, ALT_Y + 0.06, BRASAS[B_PEGA].position.z);
    const dirDesce = V3(0.75, -0.66, 0).normalize(), dirFrente = V3(0.9, -0.3, 0.15).normalize();
    // a ponta: perto da bacia → desce na brasa (35,72–35,92) → sobe (35,92–36,2) → vai para a frente com o voo
    const acima = bowl.clone().add(V3(-0.05, 0.22, 0)), sobe = bowl.clone().add(V3(-0.12, 0.3, 0.05));
    let P = t < 35.72 ? acima.clone() : t < 35.92 ? acima.clone().lerp(bowl, ease(t, 35.72, 35.92)) : bowl.clone().lerp(sobe, ease(t, 35.92, 36.2));
    const H0 = poseCartao('serafim', 300, 640);   // ombro-baixo do serafim (referência do voo)
    const dir = dirDesce.clone().lerp(dirFrente, voa).normalize();
    if (t > 36.16) { const Pf = poseCartao('serafim', 300, 455).add(V3(0.42, -0.08, 0.12)).addScaledVector(dirFrente, TENAZ_L * 0.82); P = sobe.clone().lerp(Pf, voa); P.x += 0; }
    const arms = tenazPara('serafim', P, dir);
    ser('serafim', sx, sz, sy, { ...arms, segura: true }, { aberta: -0.3, amp: 6, fase: 0, kR: 1, kP: 1, vel: 9 });
    if (TESTE === 'cotoveloVira' && t >= 36.5) { const Pp = _pose.serafim.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
    const Hm = maoW('serafim', _pose.serafim.arms); tenazEm('serafim', Hm, Hm.clone().add(P.clone().sub(Hm).normalize()), t >= T_PEGA);
    if (t >= T_PEGA) _dar = { nome: 'brasa', obj: BRASA, destino: V3(0, -99, 0), palavra: 99, desde: T_PEGA, dono: 'serafim', alt: () => altObj(BRASA) };
    _inteiros = [['altar', [OBST[0].m]]];
  } else if (t < 39.0) {
    const insert = t >= 38.0;
    // ——— 17a · "e encosta uma brasa viva": os dois (o serafim à esquerda, Isaías à direita); a tenaz, na mão do serafim, leva a brasa em direção à boca dele ———
    // ——— 17b · "na minha boca": INSERT do rosto (a brasa ≥ 10% com a pinça): a brasa ENCOSTA no lábio por um instante (38,25–38,62) e sai; nada de dor:
    //      olhos abertos e calmos; depois um sorriso (purificação) ———
    _cena = insert ? '17b brasa boca' : '17a brasa vem'; _foco = ['isaias']; _alt = insert ? 0.40 : 0.25; _semDor = true;
    if (!insert) _foco = ['serafim', 'isaias'];
    templo(1); manto(1, t, 0.8);
    if (!insert) camMove(t, 37.0, 38.0, pos([0.15, 1.25, -0.1], 11, 7.0, 0.05), pos([0.15, 1.25, -0.1], 11, 6.85, 0.05), [0.15, 1.25, -0.1], [0.15, 1.25, -0.1], 38);   // (a câmera fica DENTRO do templo: as folhas da porta estão em z ≈ 7,5)
    else camMove(t, 38.0, 39.0, pos([IS[0], 1.3, IS[1]], -16, 2.95, 0.02), pos([IS[0], 1.3, IS[1]], -16, 2.85, 0.02), [IS[0], 1.3, IS[1]], [IS[0], 1.3, IS[1]], 34);
    const SB = [-0.36, -0.15], sy = 0.12 + 0.05 * Math.sin(t * 2.1);
    const sx = SB[0] + (TESTE === 'asaRosto' ? 0.9 : 0), sz = SB[1] + (TESTE === 'asaRosto' ? 0.6 : 0);
    isa({ ...troca(t, 38.75, 'serenoN', 'alegre'),   // [073 revisão] sereno e neutro (boca reta) no toque; o sorriso só depois de 38,75
      blink: TESTE === 'piscaChave' && Math.abs(t - 38.32) < 0.05 ? true : false, look: -0.35 }, IS[0], IS[1], quente(0.4));
    if (TESTE === 'dor') _pose.isaias.e = 'angustia';
    if (TESTE === 'piscaChave' && Math.abs(t - 38.32) < 0.05) _pose.isaias.blink = true;
    poe('serafim', sx, sz, sy); pessoa('serafim', sx, sz, { ...SOLTO_P, segura: true }, '#ffffff', sy);
    const LIP = labio(); _labio = LIP;
    const R0 = LIP.clone().add(V3(-0.36, -0.03, -0.05));          // onde a ponta começa (à frente do peito dele, baixa)
    const ida = ease(t, 37.15, 38.28), volta = ease(t, 38.5, 38.85) * (TESTE === 'brasaLonga' ? 0 : 1);
    const P = R0.clone().lerp(LIP, ida).lerp(LIP.clone().add(V3(-0.32, -0.02, -0.05)), volta);
    const dir = V3(0.85, 0.42, 0.12).normalize();
    const arms = tenazPara('serafim', P, dir);
    ser('serafim', sx, sz, sy, { ...arms, segura: true }, { aberta: -0.3, amp: 6, fase: 0, kR: 1, kP: 1, vel: 8 }, insert ? 0.0 : 0.22);
    const Hm = maoW('serafim', _pose.serafim.arms); tenazEm('serafim', Hm, Hm.clone().add(P.clone().sub(Hm).normalize()), true);
    if (TESTE === 'tenazSolta') TENAZ.position.y += 0.25;
    if (TESTE === 'darSalta' && t >= 37.5 && !insert) { TENAZ.position.x += 0.3; TENAZ.updateMatrixWorld(true); }
    // o brilho suave da purificação nos lábios (atrás da brasa, pequeno, ≥ 0,5 s)
    const pur = pulso(t, 38.25, 0.6); if (pur > 0.01) { const G = atras(LIP, 0.03); glowT('q', G.x, G.y, G.z, 0.22, 0.45 * pur); }
    if (t < 38.65) _dar = { nome: 'brasa', obj: BRASA, destino: LIP, palavra: 38.32, desde: T_PEGA, dono: 'serafim', alt: () => altObj(BRASA) };
    if (insert) { _obj = ['brasa e pinça', [TENAZ]]; _objMin = 0.10; _inteiros = [['brasa', [BRASA]]]; cards.serafim.m.visible = false; _tenazSo = true; }   // [073 revisão 2 · regra 76] no INSERT só a tenaz entra pela borda (sem fatia de asa ou auréola do serafim, que está fora do quadro)
    else _inteiros = [['altar', [OBST[0].m]]];
  } else if (t < 41.85) {
    // ——— 18 · "e fala que minha culpa foi tirada, que eu tava limpo,": a tenaz volta para o lado do serafim; a LUZ DO PERDÃO desce de fora do quadro atrás de Isaías
    //      e a poça dourada encosta nos pés dele (regra 61); ele sorri, aliviado ———
    _cena = '18 limpo'; _foco = ['serafim', 'isaias']; _alt = 0.25; _semDor = true;
    templo(1); manto(1, t, 0.8);
    camMove(t, 39.0, 41.85, pos([0.15, 1.25, -0.1], -4, 7.0, 0.05), pos([0.15, 1.25, -0.1], -4, 6.8, 0.05), [0.15, 1.25, -0.1], [0.15, 1.25, -0.1], 38);
    const lz = ease(t, 39.6, 40.9); luzSobre(CIL_I, POCA_I, lz);
    if (TESTE === 'luzCabeca') CIL_I.G.position.set(IS[0], 4.5, IS[1] - 0.25);
    if (TESTE === 'luzVao') { CIL_I.G.position.set(0.12, 4.5, -0.6); POCA_I.position.set(0.12, 0.045, -0.25); }   // a coluna no VÃO entre o serafim e Isaías
    _perdao = { quem: 'isaias', C: CIL_I, outro: 'serafim' };
    isa({ e: 'alegre', blink: B(t, 3), look: -0.3, cima: 0 }, IS[0], IS[1], quente(0.4 + 0.3 * lz));
    const SB = [-0.36, -0.15], sy = 0.12 + 0.05 * Math.sin(t * 2.1);
    poe('serafim', SB[0], SB[1], sy); pessoa('serafim', SB[0], SB[1], { ...SOLTO_P, segura: true }, '#ffffff', sy);
    // [073 revisão] a tenaz sai da boca (39,0–39,3) e depois a MÃO DESCE RETA até ao lado da coxa (39,3–39,9), com o cotovelo junto ao corpo; a tenaz fica VERTICAL à frente da coxa
    const LIP = labio(), P0 = LIP.clone().add(V3(-0.32, -0.02, -0.05)), dir0 = V3(0.85, 0.42, 0.12).normalize();
    let arms, dirT;
    if (t < 39.3) { arms = tenazPara('serafim', P0, dir0); dirT = dir0; }
    else { const a0 = tenazPara('serafim', P0, dir0), h0 = bracoPos(_angPad(a0), 1).mao, k = ease(t, 39.3, 39.9), u = lerp(h0[0], 418, k), v = lerp(h0[1], 672, k);
      arms = ikRamo(1, u, v, S_TZ); dirT = dir0.clone().lerp(V3(0.02, -1, 0.04), k).normalize(); }
    ser('serafim', SB[0], SB[1], sy, { ...arms, segura: true }, { aberta: -0.3, amp: 6, fase: 0, kR: 1, kP: 1, vel: 7 }, 0.22);
    const Hm = maoW('serafim', _pose.serafim.arms); tenazEm('serafim', Hm, Hm.clone().add(dirT), true);
  } else if (t < 43.60) {
    // ——— 19 · "e eu fiquei sem chão.": close (≥ 40%), maravilhado, a mão no peito; a luz do perdão no MESMO lugar, atrás e ao lado ———
    _cena = '19 sem chao'; _perdao = { quem: 'isaias', C: CIL_I }; _foco = ['isaias']; _alt = 0.40;
    templo(1); manto(1, t, 0.7); luzSobre(CIL_I, POCA_I, 1);
    if (TESTE === 'colunaBorda') CIL_I.G.position.set(IS[0] + 0.62, 4.5, IS[1] - 0.6);
    const al = [IS[0] + 0.08, 1.36, IS[1]];
    camMove(t, 41.85, 43.60, pos(al, 10, 3.4, 0.04), pos(al, 9, 3.25, 0.04), al, al, 34);
    isa({ e: 'surprised', blink: B(t, 3), look: 0, lean: 1.5 * Math.sin(t * 2.2), ...peito(ease(t, 41.9, 42.35)) }, IS[0], IS[1], quente(0.7));
  } else if (t < 46.30) {
    // ——— 20 · "do nada eu ouço: 'quem eu vou mandar?'": câmera baixa; Isaías olha para o alto; a coluna de luz pulsa devagar nas palavras da pergunta ———
    _cena = '20 quem mandar'; _perdao = { quem: 'isaias', C: CIL_I }; _foco = ['isaias']; _alt = 0.25; if (t > 43.78) _cima = ['isaias'];
    const pz = [45.08, 45.36, 45.56].reduce((s, T0) => s + 0.6 * pulso(t, T0 - 0.1, 0.55), 0);
    templo(1); manto(1, t, 0.7); luzSobre(CIL_I, POCA_I, 1 + 0.3 * pz);
    camMove(t, 43.60, 46.30, [1.05, 0.75, 3.9], [1.0, 0.75, 3.65], [0.5, 1.55, -0.6], [0.5, 1.55, -0.6], 42, 42);
    isa({ e: 'surprised', blink: false, look: 0.2, cima: TESTE === 'cimaFraco' ? 0.6 : 1.12 * ease(t, 43.62, 43.78), ...PEITO_I }, IS[0], IS[1], quente(0.7));
  } else if (t < 50.84) {
    // ——— 21 · "e eu, tremendo mas inteiro, solto: 'tô aqui, pode me enviar'.": TÍTULO (≥ 40%). Treme um pouco em "tremendo", firma em "inteiro";
    //      em "tô aqui" a mão no peito; em "enviar" a mão se abre para a luz, palma para cima, cotovelo baixo ———
    _cena = '21 envia-me'; _perdao = { quem: 'isaias', C: CIL_I }; _foco = ['isaias']; _alt = 0.40;
    templo(1); manto(1, t, 0.7); luzSobre(CIL_I, POCA_I, 1);
    const al = [IS[0] + 0.06, 1.3, IS[1]];
    camMove(t, 46.30, 50.84, pos(al, 9, 3.45, 0.05), pos(al, 7, 3.2, 0.05), al, al, 36);
    const tr = ease(t, 46.75, 46.95) * (1 - ease(t, 47.45, 47.7)), jx = 0.009 * tr * Math.sin(t * 47);
    const pe = peito(ease(t, 48.5, 48.9)), dir = { ...flexiona(SOLTO_O, ENVIA, ease(t, 49.3, 49.82)), concha: t > 49.6 ? 'd' : null }, maos = { ...dir, armL: pe.armL, bendL: pe.bendL };   // a esquerda no peito em "tô aqui"; a direita se abre para a luz em "enviar" (o antebraço sobe à frente, cotovelo junto ao corpo)   // ramos diferentes: a mão passa pelo braço esticado (sem o cotovelo virar num quadro)
    isa({ e: t < 47.38 ? 'medo' : fala(t, 48.91, 50.35, 'falaAlegre', 'alegre'), blink: Math.abs(t - 47.38) < 0.07, look: 0.15, ...maos }, IS[0] + jx, IS[1], quente(0.7));
  } else if (t < 52.50) {
    // ——— 22 · "só que a missão era pesada:": contraplano, o rosto iluminado pela luz do trono; ele fica sério e abaixa um pouco a cabeça ———
    _cena = '22 pesada'; _foco = ['isaias']; _alt = 0.40;
    templo(0.85); manto(1, t, 0.6);
    const al = [IS[0], 1.38, IS[1]];
    camMove(t, 50.84, 52.50, pos(al, 190, 3.0, 0.03), pos(al, 190, 2.85, 0.03), al, al, 34);
    isa({ e: 'sad', blink: false, look: 0, queixo: 0.3 * ease(t, 51.3, 51.8), ...(() => { const d = flexiona(SOLTO_O, ENVIA, 1 - ease(t, 50.9, 51.35)), pe = peito(1 - ease(t, 51.0, 51.45)); return { ...d, armL: pe.armL, bendL: pe.bendL }; })() }, IS[0], IS[1], quente(0.5));
  } else if (t < 56.90) {
    // ——— 23 · "falar com um povo que ia ouvir e não sacar, ver e não perceber,": na rua, Isaías fala com a mão estendida (palma para cima);
    //      em "não sacar" o povo dá de ombros, confuso; em "não perceber" eles olham e viram o rosto ———
    _cena = '23 povo'; _foco = ['isaias']; _alt = 0.25; _fora = true;
    L = ambiente(AMB.dia);
    camAt([RX + 0.4, 1.6, 7.0], [RX + 0.4, 1.38, -0.6], 40);
    isa({ e: fala(t, 52.56, 56.1, 'falaTriste', 'sad'), blink: false, look: 0.6, ...reta(SOLTO_O, TU_P, ease(t, 52.6, 52.95)) }, RX - 0.55, 0.1);
    const conf = ease(t, 54.35, 54.65), vira = ease(t, 55.84, 56.15), olha = ease(t, 55.3, 55.5);
    [['povo1', RX + 0.55, -0.5], ['povo2', RX + 1.5, -0.6], ['povo4', RX + 1.0, -1.9], ['povo5', RX + 1.85, -2.0]].forEach(([k, x, z], i) =>
      pessoa(k, x, z, { ...troca(t, 54.22, 'calmo', 'perplexo'), look: lerp(lerp(-0.3, -0.7, olha), 0.7, vira), cabeca: 22 * vira, ...reta(SOLTO_P, DAMBOS, conf * (1 - 0.6 * ease(t, 56.3, 56.8))) }, L));
  } else if (t < 59.20) {
    // ——— 24 · "e quando eu perguntei 'até quando?'": contraplano baixo; Isaías olha para o alto, as mãos abertas (palmas para cima), boca de tristeza ———
    _cena = '24 ate quando'; _foco = ['isaias']; _alt = 0.40;   // [073 revisão · regra 71] olhar para cima = o rosto se ERGUE (p.ergue), pupilas no centro
    templo(0.9); manto(1, t, 0.6);
    camMove(t, 56.90, 59.20, [IS[0] - 0.25, 1.0, -2.85], [IS[0] - 0.25, 1.0, -2.65], [IS[0], 1.55, 0], [IS[0], 1.55, 0], 38, 38);
    isa({ e: fala(t, 58.04, 58.95, 'falaTriste', 'sad'), blink: false, look: 0, ergue: ease(t, 56.95, 57.3), ...angMix(SOLTO_O, PERGUNTA, ease(t, 57.15, 57.6)), concha: t > 57.4 }, IS[0], IS[1], quente(0.5));
  } else if (t < 62.85) {
    // ——— 25 · "veio a resposta: até tudo ficar devastado…": a terra ao entardecer; o grande terebinto; em "devastado" (61,52) a árvore tomba para trás do morro
    //      e o capim seca (marrom); câmera FIXA ———
    _cena = '25 devastado'; _foco = []; _alt = 0; _fora = true;
    L = ambiente(AMB.tarde); scene.fog.near = 30; scene.fog.far = 140;
    if (TESTE === 'ceuFaixa') skyMat.uniforms.hor.value.setRGB(0.42, 0.42, 0.43);
    camAt([ARV[0] - 1.6, 2.7, 17.2], [ARV[0] - 1.6, 2.6, ARV[1]], 42);
    const k = TESTE === 'arvoreParada' ? 0 : clamp((t - 61.35) / 0.85);
    for (const n of NUVENS) { const b = new THREE.Box3().setFromObject(n); let den = 0, fora = 0; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) { const q = proj(x, y, b.max.z); if (Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fora++; } if (den && fora) n.visible = false; }   // [regra 68] nuvem cortada na borda sai do plano (câmera fixa: decidido igual em todo o plano)
    arvoreCai(k);   // [073 revisão] tomba de LADO (para a esquerda, ~76°) e fica CAÍDA e visível no chão ao lado do toco
    CAPIM_M.color.set(mixc('#ffffff', '#d8a878', ease(t, 60.9, 62.6)));
    const C = ARV_TOPO.localToWorld(V3(0, 4.0, 0));
    _transf = { nome: 'árvore', objs: [ARV_TOPO], P0: V3(ARV[0], 4.9, ARV[1]), P: C, naPalavra: t >= 61.52 && t < 61.7, fim: t > 62.4 };
  } else if (t < 67.40) {
    // ——— 26 · "mas ainda ia sobrar um toco, uma sementinha teimosa de esperança.": o TOCO de perto; em "sementinha" (64,88) um broto verde cresce dele,
    //      com uma luz quente atrás; em "esperança" sobem faíscas douradas ———
    _cena = '26 toco broto'; _foco = []; _alt = 0; _fora = true;
    L = ambiente(AMB.tarde); scene.fog.near = 30; scene.fog.far = 140;
    arvoreCai(1); ARV_TOPO.visible = false; CAPIM_M.color.set('#d8a878');   // [073 revisão 2 · regra 68] no close só o toco (o tronco caído viraria um bloco cortado na borda)
    camMove(t, 62.85, 67.40, [ARV[0] + 0.3, 1.55, ARV[1] + 3.9], [ARV[0] + 0.2, 1.5, ARV[1] + 3.75], [ARV[0], 0.62, ARV[1]], [ARV[0], 0.68, ARV[1]], 38, 38);
    const g = ease(t, 64.95, 65.75); BROTO.visible = g > 0.01; BROTO.scale.setScalar(Math.max(0.001, g)); BROTO.rotation.z = 0.1 * Math.sin(t * 2.6) * g;
    const Gp = atras(V3(ARV[0], 1.08, ARV[1]), 0.35); glowT('q', Gp.x, Gp.y, Gp.z, 0.9, 0.5 * g);
    for (let i = 0; i < 7; i++) { const tt = t - 66.1 - i * 0.12; if (tt > 0) { const P = V3(ARV[0] + Math.sin(i * 2.3) * 0.25, 1.0 + tt * 0.35, ARV[1] + Math.cos(i * 1.7) * 0.15); glowT('q', P.x, P.y, P.z, 0.07, 0.8 * (1 - clamp(tt / 1.2))); } }
    _obj = t > 64.0 ? (t > 65.6 ? ['sementinha', [BROTO]] : ['toco', TOCO]) : null; _objMin = 0.10; _inteiros = [['toco', TOCO], ...(g > 0.01 ? [['sementinha', [BROTO]]] : [])];
  } else if (t < 68.75) {
    // ——— 27 · "no fim, eu saí dali": no templo, câmera FIXA; Isaías vai embora para a direita e cruza mais de 1/3 do quadro ———
    _cena = '27 saiu'; _foco = ['isaias']; _alt = 0.25;
    templo(0.8); manto(1, t, 0.5);
    camAt([1.45, 1.5, 7.0], [1.45, 1.22, 0], 40);
    const k = clamp((t - 67.45) / 1.25), x = lerp(IS[0], FIM[0], k), anda = t > 67.45 && t < 68.7;
    isa({ e: 'neutral', blink: false, look: 0.6, ...(anda ? passo(t, 6.5) : {}) }, x, IS[1]);
    const Pd = cards.isaias.m.position; _partida = { isaias: proj(TESTE === 'partidaCurta' ? lerp(IS[0], IS[0] + 0.5, k) : Pd.x, Pd.y + 0.9, Pd.z)[0] };
  } else if (t < 71.50) {
    // ——— 28 · "com a boca marcada e o coração meio assustado,": close; a ponta dos dedos toca o lábio (sem dor), depois a mão vai ao peito e o olhar fica um pouco assustado ———
    _cena = '28 boca marcada'; _foco = ['isaias']; _alt = 0.40;
    templo(0.8); manto(1, t, 0.5);
    const al = [FIM[0], 1.38, FIM[1]];
    camMove(t, 68.75, 71.50, pos(al, -10, 3.0, 0.04), pos(al, -8, 2.85, 0.04), al, al, 34);
    const pe = peito(ease(t, 69.55, 69.95)), d = t < 69.5 ? reta(SOLTO_O, LABIO_P, ease(t, 68.76, 69.05)) : reta(LABIO_P, SOLTO_O, ease(t, 69.55, 69.9)), m = { ...d, armL: pe.armL, bendL: pe.bendL };
    isa({ ...troca(t, 69.54, 'neutral', 'medo'), look: 0, ...m, bracoFrente: 'd' }, FIM[0], FIM[1]);
  } else {
    // ——— 29 · "mas com a sensação de que tinha algo maior me segurando.": uma luz quente desce atrás dele (a poça encosta nos pés); a mão no peito; ele sorri
    //      e em "segurando" se apoia de leve para trás, olhando para o alto ———
    _cena = '29 segurando'; _foco = ['isaias']; _alt = 0.40;
    templo(0.8); manto(1, t, 0.5);
    const lz = ease(t, 71.6, 72.9); luzSobre(CIL_F, POCA_F, lz);
    const al = [FIM[0] + 0.05, 1.32, FIM[1]];
    camMove(t, 71.50, DUR, pos(al, 8, 3.1, 0.05), pos(al, 8, 3.75, 0.08), al, al, 36);
    const sg = ease(t, 73.7, 74.2);
    isa({ ...troca(t, 72.22, 'medo', 'alegre'), look: 0.1, cima: 0.5 * sg, lean: -3 * sg, ...PEITO_I }, FIM[0], FIM[1], quente(0.3 + 0.4 * lz));
  }

  if (TESTE) testeQuebra(TESTE, t);
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}
// a fumaça do plano 11 (e o que sobra dela nos planos 12–13): nasce do chão em volta e atrás de Isaías e sobe; na frente dele só abaixo da cintura
function fumaca(t, t0, o = 1, resto = false) {
  for (let i = 0; i < 44; i++) { const tb = t0 + (i % 22) * 0.07, dt = Math.max(0, t - tb); if (t < tb && !resto) continue;
    const atrasDele = i % 4 !== 0; if (!atrasDele && resto) continue;   // nos closes (12–13) só a fumaça de TRÁS: nada entre a câmera e ele
    const lado = rnd(i * 3) < 0.5 ? -1 : 1, x = atrasDele ? IS[0] + (rnd(i * 3) - 0.5) * 8 : IS[0] + lado * (1.0 + rnd(i * 13) * 1.4), z = atrasDele ? IS[1] - 1.4 - rnd(i * 5) * 6 : IS[1] + 0.4 + rnd(i * 7) * 1.2;
    const yMax = atrasDele ? 4.5 : 0.35, y = Math.min(yMax, 0.2 + rnd(i * 11) * (atrasDele ? 3.2 : 0.15) + dt * 0.35);
    const s = atrasDele ? 2.2 + rnd(i) * 1.2 + dt * 0.25 : 0.7 + rnd(i) * 0.3, op = (resto ? 1 : clamp(dt / 0.8)) * 0.5 * o;
    fumo(x + 0.25 * Math.sin(t * 0.7 + i), y, z, s, op); }
}

// casos que PRECISAM falhar, um por regra da AUDIT (node scratchpad/073/audit-teste.mjs historias/073-isaias <teste> <a> <b>)
function testeQuebra(T, t) {
  if (T === 'coroaCortada' && _cena.startsWith('01')) camAt([cam.position.x + 0.5, cam.position.y, cam.position.z - 0.4], [_alvo.x + 0.45, _alvo.y, _alvo.z], cam.fov);
  if (T === 'cortado' && _cena.startsWith('03')) cards.isaias.m.position.x -= 1.6;
  if (T === 'citado' && _cena.startsWith('07')) _foco = ['serafim'];
  if (T === 'antebracoX' && _cena.startsWith('24') && _pose.isaias && t > 57.6) Object.assign(_pose.isaias.arms, ikRamo(-1, 274, 496, -1), ikRamo(1, 326, 496, 1));   // a concha antiga (mãos juntas no meio)
  if (T === 'asaRosto2' && _cena.startsWith('17a')) { const m = cards.serafim.m; m.position.z += 0.4; m.updateMatrixWorld(true); asas('serafim', t, { aberta: 1.8, kR: 1, kP: 1, vel: 0 }); }   // só a ASA na frente do rosto (o corpo não)
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro();
  { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230 && TETO_VISTO()) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); }   // [regra 33]
  if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`);   // [regra 15]
  r.camKey = _camKey; if (_partida) r.partida = _partida;
  r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards; window._ev = s => eval(s);   // (depuração)
render(0);
window.READY = true;
