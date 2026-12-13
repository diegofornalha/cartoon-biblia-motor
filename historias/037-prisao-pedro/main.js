// 037 · A prisão de Pedro (Atos 12) — estilo Cartoon 3D. Sem texto, letras ou números. Base: 035-pedro-nega (noite, guardas, portão, casarão).
// Para todas as idades: a morte de Tiago e o castigo dos guardas NÃO aparecem (só a ordem de Herodes e o medo no rosto dos guardas).
// O anjo é uma silhueta de luz (D.luz), sem rosto, do tamanho de um homem. A luz cresce em RAMPA (uma subida contínua, sem flash).
// Linha do tempo = narração (034_prisao-de-pedro.mp3, 95,20 s).
// Lugares (longe uns dos outros): a rua da cidade com a casa de Maria e o portão de ferro da prisão (x = -200), a cela (x = 0),
// o pátio/corredor da prisão (x = 60), a casa de Maria por dentro (x = 200), o palácio de Herodes (x = 400), a estrada de Cesareia (x = 600).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 95.20;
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
const QUENTES = [];   // materiais que NÃO levam o tom azul da noite (interiores quentes, dia)
const q = m => { QUENTES.push(m.material); return m; };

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
const LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.2, 32), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), -14, 24, -130, 0);
const LUA_HALO = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(190, 210, 255), 0)); scene.add(LUA_HALO);
const ESTRELAS = new THREE.Group(); scene.add(ESTRELAS);
for (let i = 0; i < 160; i++) add(ESTRELAS, new THREE.Mesh(new THREE.CircleGeometry(0.35 + rnd(i * 9) * 0.45, 8), new THREE.MeshBasicMaterial({ color: '#f4f0ff', fog: false })), -320 + rnd(i * 3) * 1100, 40 + rnd(i * 5) * 200, -330, 0);

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const lajeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(70,55,40,.45)'; g.lineWidth = 5; for (let y = 0; y <= 512; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 128 % 2) * 64; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 128); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,220' : '120,100,80'},${.06 + rnd(i * 3) * .08})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 11) * 512, 6 + rnd(i) * 14, 4 + rnd(i + 2) * 8); } }, rep);
const paredeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(80,60,40,.35)'; g.lineWidth = 4; for (let y = 0; y <= 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 64 % 2) * 64; x <= 512; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } } }, rep);
const pedraTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(40,36,40,.45)'; g.lineWidth = 5; for (let y = 0; y <= 512; y += 96) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); for (let x = (y / 96 % 2) * 80; x <= 512; x += 160) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 96); g.stroke(); } }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,230,230' : '60,60,70'},${.05 + rnd(i * 3) * .08})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 11) * 512, 8 + rnd(i) * 16, 5 + rnd(i + 2) * 9); } }, rep);

// ——— brilhos aditivos: quentes (tochas, lamparinas) e brancos (a luz do anjo) ———
const GLOWS = Array.from({ length: 18 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 180, 100))); scene.add(m); return m; });
const GLOWS_B = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 244, 210))); scene.add(m); return m; });
let _gi = 0, _gb = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
function glowB(x, y, z, s, o) { const m = GLOWS_B[_gb++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
const CHAMAS = [];
function chama(x, y, z, s = 1) {
  const a = new THREE.Mesh(new THREE.ConeGeometry(0.2 * s, 0.6 * s, 10), new THREE.MeshBasicMaterial({ color: '#ff8a2a', fog: false })); a.position.set(x, y + 0.3 * s, z); scene.add(a);
  const b = new THREE.Mesh(new THREE.ConeGeometry(0.13 * s, 0.42 * s, 10), new THREE.MeshBasicMaterial({ color: '#ffc040', fog: false })); b.position.set(x, y + 0.21 * s, z + 0.03); scene.add(b);
  const c = new THREE.Mesh(new THREE.ConeGeometry(0.07 * s, 0.24 * s, 8), new THREE.MeshBasicMaterial({ color: '#fff0a0', fog: false })); c.position.set(x, y + 0.12 * s, z + 0.06); scene.add(c);
  const o = { a, b, c, x, y, z, s }; CHAMAS.push(o); return o;
}
function chamasVivas(t) { for (const f of CHAMAS) { const w = 1 + Math.sin(t * 6.5 + f.x * 3 + f.z) * 0.08; for (const [m, ph] of [[f.a, 0], [f.b, 1.3], [f.c, 2.1]]) { const ww = 1 + Math.sin(t * 7 + ph + f.x) * 0.07; m.scale.set(2 - ww, w * ww, 2 - ww); } } }
function tochaParede(x, y, z, dx) {
  add(scene, new THREE.Mesh(box(0.12, 0.12, 0.12), toon('#4a3a2a')), x + dx * 0.12, y - 0.25, z, 0.015);
  add(scene, new THREE.Mesh(cil(0.05, 0.035, 0.55, 8), toon('#6a4a2a')), x, y - 0.1, z, 0.015);
  return chama(x, y + 0.12, z, 0.45);
}
const tochas = (L, o = 0.5) => { for (const f of L) glow(f.x, f.y + 0.28, f.z + 0.05, 0.75, o); };

// ——— grade de ferro (barras com contorno) ———
const ferroMat = toon('#5a5f6a'), ferroClaro = toon('#7a808c');
function grade(parent, w, h, passo = 0.24, r = 0.032) {
  const g = new THREE.Group(); parent.add(g);
  for (let x = -w / 2 + passo / 2; x < w / 2; x += passo) add(g, new THREE.Mesh(cil(r, r, h, 8), ferroMat), x, h / 2, 0, 0.012);
  for (const y of [0.12, h * 0.5, h - 0.1]) add(g, new THREE.Mesh(box(w, 0.09, 0.07), ferroClaro), 0, y, 0, 0.014);
  return g;
}

// ═════════ A RUA DA CIDADE À NOITE (x = -200): casas, a casa de Maria, a banca de pães, a prisão com o portão de ferro ═════════
const RUA = -200;
const PRISAO_X = -186;         // centro do portão de ferro da prisão (muro de frente para a rua, face em z = -4)
const MARIA_X = -222;          // porta da casa de Maria (face em z = -4)
const BANCA_X = -208;
const TOCHAS_RUA = [];
let FOLHA_E, FOLHA_D;          // as duas folhas do portão de ferro (giram nas dobradiças, abrem para a rua)
let PORTA_MARIA_FORA;          // a porta de madeira da casa de Maria vista da rua
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: chaoTx('#b49a72', 40) })), RUA, 0.0, -20, 0);
  // casas do fundo, menos onde ficam a prisão e a casa de Maria
  for (let i = 0; i < 18; i++) { const x = RUA - 44 + i * 3.6; if ((x > PRISAO_X - 9 && x < PRISAO_X + 9) || (x > MARIA_X - 3.5 && x < MARIA_X + 3.5)) continue;
    const h = 2.6 + rnd(i * 5) * 1.2, w = 3.3, c = ['#c8b490', '#bca880', '#d0bc98'][i % 3];
    add(scene, new THREE.Mesh(box(w, h, 3), toon('#ffffff', { map: paredeTx(c, 2) })), x, h / 2, -5.9 - rnd(i) * 0.6, 0.04);
    add(scene, new THREE.Mesh(box(w + 0.2, 0.18, 3.2), toon(['#8a6a48', '#7a5a3a'][i % 2])), x, h + 0.09, -5.9 - rnd(i) * 0.6, 0.03);
    add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.5), new THREE.MeshBasicMaterial({ color: '#2a2030' })), x - 0.6, 0.75, -4.38 - rnd(i) * 0.6, 0);
    if (i % 2) add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.55), new THREE.MeshBasicMaterial({ color: '#ffc870', fog: false })), x + 0.7, h - 0.9, -4.38 - rnd(i) * 0.6, 0);
  }
  // casas do outro lado da rua (atrás das câmeras, só aparecem quando se olha de dentro da prisão)
  for (let i = 0; i < 8; i++) { const x = PRISAO_X - 10 + i * 3.4, h = 2.8 + rnd(i * 3) * 1.0;
    add(scene, new THREE.Mesh(box(3.2, h, 3), toon('#ffffff', { map: paredeTx(['#c8b490', '#bca880'][i % 2], 2) })), x, h / 2, 13.5, 0.04);
    if (i % 2) add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.55), new THREE.MeshBasicMaterial({ color: '#ffc870', fog: false, side: THREE.DoubleSide })), x + 0.5, h - 0.9, 11.98, 0); }
  // ——— a prisão: muro alto de pedra, portão de ferro em arco, duas tochas; atrás, o pátio de dentro ———
  const muro = '#9c9488';
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(7.8, 4.6, 0.7), toon('#ffffff', { map: pedraTx(muro, 2) })), PRISAO_X + s * 5.1, 2.3, -4.35, 0.05);
  add(scene, new THREE.Mesh(box(2.4, 1.5, 0.7), toon('#ffffff', { map: pedraTx(muro, 1) })), PRISAO_X, 3.85, -4.35, 0.05);
  add(scene, new THREE.Mesh(box(18.2, 0.35, 1.0), toon('#7a7468')), PRISAO_X, 4.75, -4.35, 0.04);
  for (let i = 0; i < 9; i++) add(scene, new THREE.Mesh(box(0.9, 0.5, 1.0), toon('#7a7468')), PRISAO_X - 8.5 + i * 2.12, 5.15, -4.35, 0.03);   // ameias
  // o casarão da prisão atrás do muro
  add(scene, new THREE.Mesh(box(14, 7, 5), toon('#ffffff', { map: pedraTx('#8a8478', 3) })), PRISAO_X, 3.5, -16.5, 0.06);
  for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.7), new THREE.MeshBasicMaterial({ color: '#2a2a3a' })), PRISAO_X - 4 + i * 2, 5.2, -13.98, 0);
  // pátio de dentro (chão de pedra + muros laterais) para o plano visto de dentro
  add(scene, new THREE.Mesh(box(18, 0.07, 9.5), toon('#ffffff', { map: lajeTx('#8c8478', 6) })), PRISAO_X, 0.0, -9.4, 0);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.7, 4.6, 9.5), toon('#ffffff', { map: pedraTx(muro, 2) })), PRISAO_X + s * 9.0, 2.3, -9.4, 0.05);
  // as folhas do portão de ferro: dobradiças nas bordas da abertura (2,4 m), abrem para fora (para a rua, +z)
  for (const s of [-1, 1]) {
    const piv = new THREE.Group(); piv.position.set(PRISAO_X + s * 1.2, 0, -4.0); scene.add(piv);
    const f = grade(piv, 1.18, 3.0, 0.2, 0.035); f.position.x = -s * 0.59;
    add(f, new THREE.Mesh(box(0.08, 3.0, 0.08), ferroClaro), s * 0.57, 1.5, 0, 0.014);
    if (s < 0) FOLHA_E = piv; else FOLHA_D = piv;
  }
  for (const s of [-1, 1]) TOCHAS_RUA.push(tochaParede(PRISAO_X + s * 1.85, 2.6, -3.85, 0));
  // ——— a casa de Maria: fachada com porta de madeira e janela acesa ———
  add(scene, new THREE.Mesh(box(6.2, 3.6, 3.4), toon('#ffffff', { map: paredeTx('#d2bf9a', 2) })), MARIA_X + 0.8, 1.8, -5.7, 0.05);
  add(scene, new THREE.Mesh(box(6.6, 0.2, 3.8), toon('#7a5a3a')), MARIA_X + 0.8, 3.7, -5.7, 0.03);
  add(scene, new THREE.Mesh(box(1.5, 2.45, 0.12), toon('#6a4a32')), MARIA_X, 1.22, -3.97, 0.02);   // batente
  PORTA_MARIA_FORA = add(scene, new THREE.Mesh(box(1.2, 2.2, 0.1), toon('#9a6a3e')), MARIA_X, 1.1, -3.88, 0.02);
  for (const dx of [-0.3, 0, 0.3]) add(PORTA_MARIA_FORA, new THREE.Mesh(box(0.05, 2.1, 0.02), toon('#7a5030')), dx, 0, 0.06, 0);
  add(PORTA_MARIA_FORA, new THREE.Mesh(esfera(0.05, 10, 8), toon('#3a3030')), 0.42, 0.0, 0.08, 0.01);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.6), new THREE.MeshBasicMaterial({ color: '#ffc870', fog: false })), MARIA_X + 2.2, 2.2, -3.98, 0);
  TOCHAS_RUA.push(tochaParede(MARIA_X + 1.05, 2.55, -3.85, 0));
  // ——— a banca de pães sem fermento (pães redondos e chatos, cestos) ———
  add(scene, new THREE.Mesh(box(2.6, 0.12, 1.0), toon('#9a6a40')), BANCA_X, 0.86, -2.6, 0.03);
  add(scene, new THREE.Mesh(box(2.4, 0.8, 0.9), toon('#7a5030')), BANCA_X, 0.4, -2.6, 0.03);
  for (let i = 0; i < 9; i++) { const x = BANCA_X - 1.0 + (i % 5) * 0.48, z = -2.75 + (i / 5 | 0) * 0.35;
    for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(cil(0.19, 0.19, 0.03, 16), toon(k % 2 ? '#ead6a4' : '#dcc48c')), x, 0.95 + k * 0.035, z, 0.008); }
  for (const dx of [-1.6, 1.6]) { add(scene, new THREE.Mesh(cil(0.3, 0.24, 0.4, 12), toon('#b8925a')), BANCA_X + dx, 0.2, -2.3, 0.02);
    for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(cil(0.17, 0.17, 0.03, 14), toon('#ead6a4')), BANCA_X + dx + (k - 1) * 0.08, 0.43 + k * 0.03, -2.3, 0.008); }
  for (const dx of [-1.3, 1.3]) add(scene, new THREE.Mesh(cil(0.04, 0.04, 2.0, 6), toon('#6a4a2a')), BANCA_X + dx, 1.0, -3.0, 0.012);
  add(scene, new THREE.Mesh(box(2.9, 0.06, 1.3), toon('#b0583a')), BANCA_X, 2.0, -2.7, 0.02);   // toldo
}

// ═════════ A CELA (x = 0): parede de pedra, janelinha gradeada no alto, palha no chão; grade da frente com a porta ═════════
const CELA = 0;
let PORTA_CELA, GRADE_CELA;
const TOCHAS_CELA = [];
const JANELA = V3(-0.9, 2.95, -2.98);
{
  add(scene, new THREE.Mesh(box(14, 0.06, 12), toon('#ffffff', { map: pedraTx('#857f74', 5) })), CELA, 0.0, -1, 0);
  add(scene, new THREE.Mesh(box(8.5, 4.2, 0.5), toon('#ffffff', { map: pedraTx('#958d80', 3) })), CELA, 2.1, -3.25, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.5, 4.2, 7.5), toon('#ffffff', { map: pedraTx('#8d8578', 3) })), CELA + s * 4.0, 2.1, -0.5, 0.04);
  // janelinha gradeada (o céu da noite atrás)
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.62), new THREE.MeshBasicMaterial({ color: '#22346a', fog: false })), JANELA.x, JANELA.y, JANELA.z, 0);
  for (const dx of [-0.24, 0, 0.24]) add(scene, new THREE.Mesh(cil(0.03, 0.03, 0.66, 6), ferroMat), JANELA.x + dx, JANELA.y, JANELA.z + 0.03, 0.01);
  // palha no chão, junto da parede
  for (let i = 0; i < 26; i++) add(scene, new THREE.Mesh(box(0.5 + rnd(i) * 0.4, 0.025, 0.05), toon(rnd(i * 3) > .5 ? '#d8b860' : '#c09a48')), CELA - 2.2 + rnd(i * 7) * 4.4, 0.04, -2.95 + rnd(i * 11) * 0.5, 0).rotation.y = rnd(i * 5) * 3;
  // um banco de pedra e um jarro
  add(scene, new THREE.Mesh(esfera(0.26, 12, 10), toon('#a8683a')), CELA - 3.2, 0.3, -2.5, 0.02).scale.set(1, 1.25, 1);
  // a grade da frente (z = +2) com a porta de barras (dobradiça em x = -0,6), só nos planos de fora
  GRADE_CELA = new THREE.Group(); scene.add(GRADE_CELA);
  for (const [cx, w] of [[-2.3, 3.4], [2.3, 3.4]]) { const g = grade(GRADE_CELA, w, 3.4, 0.26, 0.035); g.position.set(CELA + cx, 0, 2.0); }
  add(GRADE_CELA, new THREE.Mesh(box(8.0, 0.3, 0.3), toon('#6a6458')), CELA, 3.55, 2.0, 0.03);
  PORTA_CELA = new THREE.Group(); PORTA_CELA.position.set(CELA - 0.6, 0, 2.0); GRADE_CELA.add(PORTA_CELA);
  const pg = grade(PORTA_CELA, 1.2, 3.3, 0.24, 0.035); pg.position.x = 0.6;
  add(PORTA_CELA, new THREE.Mesh(box(0.14, 0.2, 0.12), toon('#3a3a40')), 1.1, 1.5, 0.06, 0.012);   // fechadura
  TOCHAS_CELA.push(tochaParede(CELA - 3.72, 2.5, -1.4, -1));
}

// ═════════ O PÁTIO DA PRISÃO (x = 60): lajes, muro do fundo com portas, tochas; corredor dos guardas ═════════
const PATIO = 60;
const TOCHAS_PATIO = [];
{
  add(scene, new THREE.Mesh(box(40, 0.06, 24), toon('#ffffff', { map: lajeTx('#8c8478', 10) })), PATIO, 0.0, -2, 0);
  add(scene, new THREE.Mesh(box(40, 4.4, 0.6), toon('#ffffff', { map: pedraTx('#958d80', 8) })), PATIO, 2.2, -6.0, 0.05);
  for (let i = 0; i < 9; i++) { const x = PATIO - 16 + i * 4;
    add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.2), new THREE.MeshBasicMaterial({ color: '#2a2630' })), x, 1.1, -5.68, 0);
    add(scene, new THREE.Mesh(box(1.4, 0.2, 0.2), toon('#6a6458')), x, 2.3, -5.6, 0.02); }
  for (let i = 0; i < 8; i++) TOCHAS_PATIO.push(tochaParede(PATIO - 14 + i * 4, 2.6, -5.55, 0));
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.6, 4.4, 20), toon('#ffffff', { map: pedraTx('#8d8578', 6) })), PATIO + s * 20, 2.2, 3, 0.05);
}

// ═════════ A CASA DE MARIA POR DENTRO (x = 200): sala quente, lamparinas, porta no fundo à esquerda ═════════
const CASA = 200;
const PORTA_C = V3(CASA - 2.3, 0, -3.25);   // centro da porta (na parede do fundo)
let PORTA_DENTRO;
const LAMP = V3(CASA + 0.2, 0.42, -1.0);
{
  q(add(scene, new THREE.Mesh(box(16, 0.06, 14), toon('#ffffff', { map: lajeTx('#a8845a', 6) })), CASA, 0, -1, 0));
  // parede do fundo com o vão da porta
  q(add(scene, new THREE.Mesh(box(4.5, 4.0, 0.5), toon('#ffffff', { map: paredeTx('#d8b888', 2) })), PORTA_C.x - 0.6 - 2.25, 2.0, -3.5, 0.04));
  q(add(scene, new THREE.Mesh(box(8.0, 4.0, 0.5), toon('#ffffff', { map: paredeTx('#d8b888', 3) })), PORTA_C.x + 0.6 + 4.0, 2.0, -3.5, 0.04));
  q(add(scene, new THREE.Mesh(box(1.2, 1.7, 0.5), toon('#ffffff', { map: paredeTx('#d8b888', 1) })), PORTA_C.x, 3.15, -3.5, 0.04));
  // a noite lá fora, atrás da porta (chão e céu escuros)
  add(scene, new THREE.Mesh(box(4, 0.05, 3), toon('#4a5070')), PORTA_C.x, 0.0, -5.2, 0);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ color: '#141c3c' })), PORTA_C.x, 1.5, -6.4, 0);
  // a porta: dobradiça na borda esquerda do vão, abre para dentro (+z)
  PORTA_DENTRO = new THREE.Group(); PORTA_DENTRO.position.set(PORTA_C.x - 0.6, 0, -3.3); scene.add(PORTA_DENTRO);
  const pd = q(add(PORTA_DENTRO, new THREE.Mesh(box(1.2, 2.3, 0.1), toon('#9a6a3e')), 0.6, 1.15, 0, 0.02));
  for (const dx of [-0.3, 0, 0.3]) q(add(pd, new THREE.Mesh(box(0.05, 2.2, 0.02), toon('#7a5030')), dx, 0, 0.06, 0));
  q(add(pd, new THREE.Mesh(box(0.08, 0.3, 0.05), toon('#4a3a2a')), 0.45, 0.0, 0.08, 0.01));   // tranca
  // paredes dos lados, prateleira, jarros, tapete, a lamparina no meio (num banquinho)
  for (const s of [-1, 1]) q(add(scene, new THREE.Mesh(box(0.5, 4.0, 8), toon('#ffffff', { map: paredeTx('#d0b080', 3) })), CASA + s * 5.4, 2.0, -0.5, 0.04));
  q(add(scene, new THREE.Mesh(box(2.2, 0.1, 0.35), toon('#8a5a32')), CASA + 2.6, 2.1, -3.1, 0.02));
  for (const dx of [-0.6, 0, 0.6]) q(add(scene, new THREE.Mesh(esfera(0.17, 12, 10), toon(['#b8683a', '#c89058', '#a85a3a'][(dx * 10 + 6) % 3 | 0])), CASA + 2.6 + dx, 2.32, -3.1, 0.015)).scale.set(1, 1.3, 1);
  q(add(scene, new THREE.Mesh(box(5.2, 0.02, 3.2), toon('#a8503a')), CASA + 0.3, 0.035, -1.2, 0));
  q(add(scene, new THREE.Mesh(box(4.8, 0.022, 2.8), toon('#d8a050')), CASA + 0.3, 0.04, -1.2, 0));
  q(add(scene, new THREE.Mesh(cil(0.2, 0.24, 0.34, 10), toon('#8a5a32')), LAMP.x, 0.17, LAMP.z, 0.02));
  q(add(scene, new THREE.Mesh(esfera(0.11, 12, 8), toon('#b8683a')), LAMP.x, 0.38, LAMP.z, 0.015));
  for (const dx of [-3.6, 3.6]) { q(add(scene, new THREE.Mesh(box(0.5, 0.06, 0.3), toon('#7a5030')), CASA + dx, 2.3, -3.15, 0.01)); chama(CASA + dx, 2.36, -3.1, 0.22); q(add(scene, new THREE.Mesh(esfera(0.08, 10, 8), toon('#b8683a')), CASA + dx, 2.36, -3.1, 0.01)); }
}
chama(LAMP.x, 0.44, LAMP.z, 0.24);

// ═════════ O PALÁCIO DE HERODES (x = 400): salão com colunas douradas, cortinas vermelhas, trono no estrado ═════════
const PAL = 400;
{
  q(add(scene, new THREE.Mesh(box(20, 0.06, 16), toon('#ffffff', { map: lajeTx('#d8c49c', 6) })), PAL, 0, -1, 0));
  q(add(scene, new THREE.Mesh(box(14, 6, 0.5), toon('#ffffff', { map: paredeTx('#e2cfa6', 3) })), PAL, 3, -4.3, 0.05));
  for (const dx of [-2.6, 2.6, -5.2, 5.2]) { q(add(scene, new THREE.Mesh(cil(0.26, 0.3, 5.2, 14), toon('#e8c060')), PAL + dx, 2.6, -3.6, 0.03));
    q(add(scene, new THREE.Mesh(box(0.8, 0.25, 0.8), toon('#c89a40')), PAL + dx, 5.25, -3.6, 0.02)); }
  for (const dx of [-1.6, 1.6, -3.9, 3.9]) q(add(scene, new THREE.Mesh(box(1.4, 4.6, 0.1), toon('#a82a32')), PAL + dx, 3.1, -4.0, 0.02));
  // estrado e trono
  q(add(scene, new THREE.Mesh(box(3.4, 0.35, 2.6), toon('#c8a070')), PAL, 0.175, -2.3, 0.03));
  q(add(scene, new THREE.Mesh(box(3.6, 0.04, 2.8), toon('#a82a32')), PAL, 0.37, -2.3, 0));
  q(add(scene, new THREE.Mesh(box(1.2, 0.5, 0.8), toon('#a82a32')), PAL, 0.62, -2.45, 0.025));
  q(add(scene, new THREE.Mesh(box(1.4, 2.5, 0.2), toon('#e8c060')), PAL, 1.6, -2.95, 0.03));
  q(add(scene, new THREE.Mesh(box(1.1, 2.1, 0.06), toon('#a82a32')), PAL, 1.6, -2.82, 0.0));
  for (const s of [-1, 1]) q(add(scene, new THREE.Mesh(box(0.16, 0.55, 0.8), toon('#e8c060')), PAL + s * 0.66, 0.95, -2.45, 0.02));
}

// ═════════ A ESTRADA PARA CESAREIA (x = 600, dia): areia, o mar ao fundo, a cidade branca à beira-mar ═════════
const ESTR = 600;
{
  q(add(scene, new THREE.Mesh(box(120, 0.06, 80), toon('#ffffff', { map: chaoTx('#dcc28e', 30) })), ESTR, 0, -10, 0));
  q(add(scene, new THREE.Mesh(box(120, 0.05, 2.6), toon('#c8a874')), ESTR, 0.02, 0.2, 0));
  q(add(scene, new THREE.Mesh(box(300, 0.05, 200), toon('#3a8ac8')), ESTR, 0.03, -150, 0));
  for (let i = 0; i < 9; i++) { const x = ESTR + 6 + i * 2.6, h = 1.6 + rnd(i * 7) * 2.2; q(add(scene, new THREE.Mesh(box(2.2, h, 2.2), toon('#f2ece0')), x, h / 2, -42 - rnd(i) * 4, 0.04)); }
  for (let i = 0; i < 6; i++) q(add(scene, new THREE.Mesh(cil(0.25, 0.25, 3.2, 10), toon('#f6f2ea')), ESTR + 4 + i * 1.6, 1.6, -38, 0.03));
  for (const [x, z] of [[ESTR - 6, -6], [ESTR + 3, -8], [ESTR + 10, -5.5], [ESTR - 13, -7]]) {
    q(add(scene, new THREE.Mesh(cil(0.12, 0.18, 3.4, 8), toon('#8a6a3a')), x, 1.7, z, 0.02)).rotation.z = 0.1;
    for (let k = 0; k < 6; k++) { const f = q(add(scene, new THREE.Mesh(box(1.6, 0.06, 0.35), toon('#4a8a3a')), x + Math.cos(k) * 0.6, 3.3, z + Math.sin(k) * 0.3, 0.015)); f.rotation.set(0, k, -0.4); }
  }
}

// ——— correntes (3D): elos de ferro entre dois pontos, com barriga; deitam no chão quando frouxas ———
const ELO_GEO = new THREE.TorusGeometry(0.032, 0.011, 6, 12);
const eloMat = toon('#9aa0aa');
const CORRENTES = Array.from({ length: 2 }, () => Array.from({ length: 22 }, () => { const m = add(scene, new THREE.Mesh(ELO_GEO, eloMat), 0, -5, 0, 0.006); m.scale.set(1, 1.5, 1); return m; }));
const ARGOLAS = Array.from({ length: 2 }, () => add(scene, new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.02, 8, 16), eloMat), 0, -5, 0, 0.008));
const _tg = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
function corrente(i, A, B, comp = 1.8) {
  const d = A.distanceTo(B), sag = Math.max(0.05, (comp - d) * 0.55), M = A.clone().lerp(B, 0.5); M.y -= sag;
  const els = CORRENTES[i], n = els.length;
  let prev = null;
  for (let k = 0; k < n; k++) { const s = k / (n - 1), a = (1 - s) * (1 - s), b = 2 * s * (1 - s), c = s * s;
    const P = V3(A.x * a + M.x * b + B.x * c, A.y * a + M.y * b + B.y * c, A.z * a + M.z * b + B.z * c); P.y = Math.max(P.y, 0.04);
    const m = els[k]; m.visible = true; m.position.copy(P);
    _tg.set(2 * (1 - s) * (M.x - A.x) + 2 * s * (B.x - M.x), 2 * (1 - s) * (M.y - A.y) + 2 * s * (B.y - M.y), 2 * (1 - s) * (M.z - A.z) + 2 * s * (B.z - M.z)).normalize();
    _q.setFromUnitVectors(V3(0, 1, 0), _tg); _q2.setFromAxisAngle(V3(0, 1, 0), k % 2 ? Math.PI / 2 : 0); m.quaternion.copy(_q).multiply(_q2);
  }
}
function argola(i, P, rot = 0) { const m = ARGOLAS[i]; m.visible = true; m.position.copy(P); m.rotation.set(Math.PI / 2 - 0.2, rot, 0); }

// ——— as sandálias (3D, no chão da cela) ———
const SANDALIAS = [];
for (let i = 0; i < 2; i++) { const g = new THREE.Group(); g.scale.setScalar(1.5); scene.add(g);
  add(g, new THREE.Mesh(box(0.14, 0.035, 0.3), toon('#d8a860')), 0, 0.018, 0, 0.012);
  for (const z of [-0.07, 0.07]) add(g, new THREE.Mesh(box(0.16, 0.03, 0.035), toon('#6a3a1a')), 0, 0.05, z, 0.006);
  q(g.children[0]);
  SANDALIAS.push(g); }

// ——— personagens ———
const GUARDA = { armadura: '#c09040', capacete: '#c8a040', penacho: '#c0402a', cabelo: '#2a1d16', estilo: 'curto' };
const ELENCO = {
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  anjo: { luz: true },
  herodes: { pele: '#e2b48c', manto: '#6a2a7a', barra: '#e8c060', faixa: '#e8c060', capa: '#a8202a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', coroa: '#f2c230' },
  g1: { pele: '#d9a87e', manto: '#a83a2a', ...GUARDA }, g2: { pele: '#c99a72', manto: '#a83a2a', ...GUARDA }, g3: { pele: '#b98a62', manto: '#a83a2a', ...GUARDA },
  g4: { pele: '#e2b48c', manto: '#a83a2a', ...GUARDA }, g5: { pele: '#d0a07a', manto: '#a83a2a', ...GUARDA }, g6: { pele: '#c08a60', manto: '#a83a2a', ...GUARDA },
  // a igreja na casa de Maria (10 pessoas)
  maria: { pele: '#d9a87e', manto: '#7a5a8a', barra: '#e6d3b0', faixa: '#4a3a5a', capuz: '#c8c0b0', cilios: true },
  rode: { pele: '#e8bf96', manto: '#d88a5a', faixa: '#8a4a2a', capuz: '#f2e6c8', cilios: true },
  h1: { pele: '#c99a72', manto: '#3f7a6a', faixa: '#e6d3b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  c1: { pele: '#c99a72', manto: '#6a8a4a', faixa: '#3a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  c2: { pele: '#e2b48c', manto: '#8a5a3a', faixa: '#f2e6c8', capuz: '#c98a6a', cilios: true },
  c3: { pele: '#b98a62', manto: '#4a7a9a', faixa: '#2a3a4a', cabelo: '#1e1612', estilo: 'careca', barba: '#5a4a3a' },
  c4: { pele: '#d9a87e', manto: '#9a8a6a', faixa: '#5a4a32', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  c5: { pele: '#d0a07a', manto: '#6a4a7a', faixa: '#f2e6c8', capuz: '#8aa8c8', cilios: true },
  c6: { pele: '#e2b98f', manto: '#5a8a7a', faixa: '#2a4a3a', cabelo: '#8a5a2a', estilo: 'curto' },
  c7: { pele: '#c99a72', manto: '#a85a7a', faixa: '#5a2a3a', capuz: '#e2c8a0', cilios: true },
  // a corte de Herodes
  p1: { pele: '#e2b48c', manto: '#2a6a8a', barra: '#e8c060', faixa: '#e8c060', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  p2: { pele: '#d0a07a', manto: '#8a6a2a', barra: '#f2e6c8', faixa: '#5a2a2a', cabelo: '#5a3a22', estilo: 'careca', barba: '#5a3a22' },
  p3: { pele: '#c99a72', manto: '#7a2a4a', barra: '#e8c060', faixa: '#2a2a4a', capuz: '#e8c060', cilios: true },
  p4: { pele: '#e2b98f', manto: '#3a6a4a', barra: '#e8c060', faixa: '#e8c060', cabelo: '#1e1612', estilo: 'curto' },
  p5: { pele: '#b98a62', manto: '#6a5a9a', barra: '#f2e6c8', faixa: '#e8c060', cabelo: '#2a1d16', estilo: 'careca', barba: '#8a8680' },
  // gente da rua (festa dos pães)
  v1: { pele: '#d9a87e', manto: '#9a8a4a', faixa: '#5a4a22', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  v2: { pele: '#e2b48c', manto: '#5a6a9a', faixa: '#f2e6c8', capuz: '#d8c8a8', cilios: true },
  v3: { pele: '#c08a60', manto: '#8a5a5a', faixa: '#3a2a2a', cabelo: '#6a4a2a', estilo: 'careca', barba: '#6a4a2a' },
};
const PEDRO_CAPA = { ...ELENCO.pedro, capa: '#7a5232' };
const HD = { pedro: 2.2, anjo: 1.6, herodes: 1.8, rode: 1.8, maria: 1.6, h1: 1.6, g1: 1.5 };
const ESCALA = { rode: 0.9 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.3, c = canvas(800 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}
// cópias de um cartão (mesma textura e pose) para os pelotões de soldados
const CLONES = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(cards.g1.m.geometry, cards.g1.m.material); scene.add(m); return m; });
let _ci = 0;
function copia(k, x, z, y = 0) { const m = CLONES[_ci++]; if (!m) return; m.material = cards[k].m.material; m.visible = true; m.position.set(x, y, z); m.scale.setScalar(1); m.rotation.set(0, yawDe(m), 0); }
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
function pessoa(k, x, z, p, luzc, y = 0, op = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(ESCALA[k] || 1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(k === 'anjo' ? '#ffffff' : luzc); c.m.material.opacity = op; c.m.material.depthWrite = op > 0.98;
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, k === 'pedro' && p.comCapa ? PEDRO_CAPA : ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESCALA[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * m.scale.y)]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * m.scale.y, m.position.z - r * Math.sin(a)); }
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, sc = side * Math.sin(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// [037] ik com o cartão inclinado (p.lean em graus, gira em volta dos pés 300,975) e o corpo descido dv px (ajoelhado 210, chão 330)
function ikLean(side, u, v, leanDeg, dv = 0) { const a = -leanDeg * Math.PI / 180, x = u - 300, y = v - 975; return ik(side, 300 + x * Math.cos(a) - y * Math.sin(a), 975 + x * Math.sin(a) + y * Math.cos(a) - dv); }
const maoXY = (side, a, b) => { const sx = OMBRO[side], a1 = a * side, ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, a2 = a1 + b * side; return [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120]; };
// a argola da algema (mesma conta do toon2.js: 34 px antes da mão, no antebraço)
const argolaUV = (side, a, b) => { const sx = OMBRO[side], a1 = a * side, ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, a2 = a1 + b * side, hx = ex + Math.sin(a2) * 120, hy = ey + Math.cos(a2) * 120, L = Math.hypot(hx - ex, hy - ey) || 1; return [hx - (hx - ex) / L * 34, hy - (hy - ey) / L * 34]; };
const PEITO = { ...ik(1, 318, 560) };
const ROSTO = { ...ik(-1, 262, 300), ...ik(1, 338, 300) };                // mãos nos olhos (esfregando: "é sonho?")
const ATADO = { ...ik(-1, 282, 668), ...ik(1, 318, 668) };               // pulsos juntos na frente (acorrentados)
const COLO = { ...ik(-1, 232, 650), ...ik(1, 368, 650) };
const FRENTE = { ...ik(-1, 236, 590), ...ik(1, 364, 590) };              // mãos na frente, olhando os pulsos
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };       // mãos postas
const BARRIGA = { ...ik(-1, 262, 640), ...ik(1, 338, 640) };             // mãos na barriga ("nó no estômago")
const APONTA_D = { armR: 1.45, bendR: -0.08 };
const APONTA_E = { armL: 1.45, bendL: -0.08 };
const ALTO = { ...ik(-1, 175, 430), ...ik(1, 425, 430) };                // as duas mãos para cima, abertas (espanto, alegria)
const PALMAS = { ...ik(-1, 160, 560), ...ik(1, 440, 560) };              // dar de ombros, palmas para cima
const AFASTA = { ...ik(1, 455, 470) };                                   // mão de palma para fora ("ah, não")
const respira = (t, s) => ({ bob: Math.sin(t * 1.6 + s) * 0.004 });
// fala: os dois estados têm SEMPRE os mesmos olhos e sobrancelhas (falaFeliz↔alegre, falaConfuso↔confuso, falaCalmo↔calmo, bravo↔angry, falaMedo↔medo)
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const nega = (t, a, b, amp = 14) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
const bate = (t, a, b) => t >= a && t < b ? Math.max(0, Math.sin((t - a) * 2 * Math.PI * 2.6)) : 0;   // batidas na porta (~2,6 por segundo)

// ——— câmera ———
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }
function lua(u, v, s = 1) {
  const d = V3(u, v, 0.5).unproject(cam).sub(cam.position).normalize(), p = cam.position.clone().addScaledVector(d, 170);
  LUA.visible = true; LUA.position.copy(p); LUA.quaternion.copy(cam.quaternion); LUA.scale.setScalar(s);
  LUA_HALO.visible = true; LUA_HALO.position.copy(cam.position.clone().addScaledVector(d, 172)); LUA_HALO.quaternion.copy(cam.quaternion); LUA_HALO.scale.setScalar(30 * s); LUA_HALO.material.opacity = 0.45;
}
const AMB = {
  noite: { top: '#0b1640', hor: '#2e4278', hs: '#b4c4f4', hg: '#2c3450', hi: 2.0, kc: '#c8d6ff', ki: 1.3, luz: '#e6eaf8', fog: '#1c2a5a' },
  anjo: { top: '#2a2a50', hor: '#6a6278', hs: '#fff2d8', hg: '#6a5a50', hi: 2.6, kc: '#fff0d0', ki: 1.6, luz: '#fff8ec', fog: '#4a4460' },
  casa: { top: '#2a1e18', hor: '#4a3424', hs: '#ffe0b0', hg: '#6a4a30', hi: 2.2, kc: '#ffd8a0', ki: 1.1, luz: '#fff0dc', fog: '#3a2a20' },
  palacio: { top: '#5a8ad0', hor: '#d8e4f0', hs: '#fff4e0', hg: '#8a7050', hi: 2.0, kc: '#fff0d8', ki: 1.4, luz: '#ffffff', fog: '#e8dcc8' },
  manha: { top: '#6a9ad8', hor: '#f2d8b8', hs: '#ffeedd', hg: '#7a6a5a', hi: 2.0, kc: '#ffe8c8', ki: 1.5, luz: '#fff8f0', fog: '#d8c8b8' },
  alva: { top: '#2a3a70', hor: '#c8a8a8', hs: '#dcd4ec', hg: '#4a4658', hi: 2.0, kc: '#f0d8d0', ki: 1.3, luz: '#f4ecf0', fog: '#4a4a70' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  return m(a.luz, b?.luz);
}
// noite: chão, muros e casas puxados para o azul; os interiores quentes, o palácio e a estrada de dia ficam intactos
const kNoite = 0.55, AZUL = new THREE.Color('#7f94d0');
for (const m of QUENTES) m.userData.noite = true;
scene.traverse(o => { const m = o.material; if (o.isMesh && m && m.isMeshToonMaterial && !m.userData.noite) { m.userData.noite = true; m.color.lerp(_c1.copy(m.color).multiply(AZUL), kNoite); } });
const quente = (L, k) => mixc(L, '#ffc488', k);

// ——— peças fixas da cela: onde ficam Pedro e os dois soldados ———
const PZ = -2.2, SX = 1.4, SZ = -2.3;           // Pedro em (0, PZ); soldados em (±SX, SZ)
const PEDRO_SENTADO = (t, o = {}) => ({ e: 'sleep', blink: true, look: 0, chao: true, ...COLO, algemas: '#8c939c', aceno: 7 + Math.sin(t * 1.3) * 1.5, ...respira(t, 1), ...o });
const SOLD_DORME = (t, s) => ({ e: 'sleep', blink: true, look: 0, chao: true, ...COLO, algemas: '#8c939c', aceno: 9 + Math.sin(t * 1.1 + s) * 2, ...respira(t, s) });
// pontas das correntes: no pulso de Pedro (lado da tela de cada soldado) e no pulso do soldado (do lado de Pedro)
function pontasCorrente(pedroPose, dvPedro = 330) {
  const pe = argolaUV(-1, pedroPose.armL, pedroPose.bendL), pd = argolaUV(1, pedroPose.armR, pedroPose.bendR);
  const se = argolaUV(1, COLO.armR, COLO.bendR), sd = argolaUV(-1, COLO.armL, COLO.bendL);
  const f = 0.04;   // um pouco à frente dos cartões
  const A0 = doCartao('pedro', pe[0], pe[1] + dvPedro), A1 = doCartao('pedro', pd[0], pd[1] + dvPedro);
  const B0 = doCartao('g1', se[0], se[1] + 330), B1 = doCartao('g2', sd[0], sd[1] + 330);
  for (const P of [A0, A1, B0, B1]) P.z += f;
  return [[A0, B0], [A1, B1]];
}
// onde as algemas abertas param no chão (depois de caírem)
const CHAO_ALG = [V3(-0.32, 0.05, PZ + 0.35), V3(0.34, 0.05, PZ + 0.38)];
function celaSoldados(t, L) {
  pessoa('g1', -SX, SZ, SOLD_DORME(t, 1), L); pessoa('g2', SX, SZ, SOLD_DORME(t, 2), L);
}
function correntesNoChao() {   // depois que caíram: do pulso do soldado até a algema aberta no chão
  const se = argolaUV(1, COLO.armR, COLO.bendR), sd = argolaUV(-1, COLO.armL, COLO.bendL);
  const B0 = doCartao('g1', se[0], se[1] + 330), B1 = doCartao('g2', sd[0], sd[1] + 330); B0.z += 0.04; B1.z += 0.04;
  corrente(0, CHAO_ALG[0], B0, 2.2); corrente(1, CHAO_ALG[1], B1, 2.2); argola(0, CHAO_ALG[0], 0.3); argola(1, CHAO_ALG[1], -0.4);
}

// ——— a igreja orando (10 pessoas de joelhos em volta da lamparina) ———
const IGREJA = [ // [k, x, z, expressão de oração]
  ['c3', CASA - 1.0, -2.45, 'sereno'], ['maria', CASA - 0.2, -2.5, 'angustia'], ['c5', CASA + 0.6, -2.5, 'sereno'], ['c6', CASA + 1.4, -2.45, 'angustia'],
  ['c1', CASA - 1.35, -1.5, 'angustia'], ['h1', CASA + 1.75, -1.5, 'sereno'],
  ['rode', CASA - 1.05, -0.45, 'angustia'], ['c2', CASA - 0.3, -0.35, 'sereno'], ['c4', CASA + 0.75, -0.35, 'angustia'], ['c7', CASA + 1.5, -0.45, 'sereno'],
];
function igrejaOrando(t, L, o = {}) {
  IGREJA.forEach(([k, x, z, e], i) => { if (o.exc?.includes(k)) return;
    pessoa(k, x, z, { e, blink: e === 'sereno', look: (x < CASA + 0.2 ? 0.4 : -0.4), ajoelhado: true, ...ORA, aceno: e === 'sereno' ? 5 : 2, ...respira(t, i) }, quente(L, 0.15)); });
}
function lampada(o = 0.55) { glow(LAMP.x, 0.62, LAMP.z + 0.05, 0.9, o); glow(CASA - 3.6, 2.5, -3.0, 0.6, 0.45); glow(CASA + 3.6, 2.5, -3.0, 0.6, 0.45); }

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) c.m.visible = false;
  CLONES.forEach(m => m.visible = false); _ci = 0;
  GLOWS.forEach(m => m.visible = false); GLOWS_B.forEach(m => m.visible = false); _gi = 0; _gb = 0;
  CORRENTES.flat().forEach(m => m.visible = false); ARGOLAS.forEach(m => m.visible = false); SANDALIAS.forEach(s => s.visible = false);
  LUA.visible = false; LUA_HALO.visible = false; ESTRELAS.visible = true; GRADE_CELA.visible = false;
  FOLHA_E.rotation.y = 0; FOLHA_D.rotation.y = 0; PORTA_DENTRO.rotation.y = 0; PORTA_CELA.rotation.y = 0;
  scene.fog.near = 25; scene.fog.far = 140;
  chamasVivas(t);
  const B = s => blinkAt(t, s);
  let L;

  if (t < 3.30) {
    // ——— 1 · "Herodes tava numa vibe cruel": o rei no trono, de cara fechada; a câmera chega nele ———
    L = ambiente(AMB.palacio); ESTRELAS.visible = false;
    camMove(t, 0, 3.3, [PAL, 1.7, 4.2], [PAL, 1.5, 2.5], [PAL, 1.25, -2.0], [PAL, 1.2, -2.0], 42);
    pessoa('herodes', PAL, -1.95, { e: t < 1.9 ? 'sorrisoFalso' : 'angry', blink: false, look: t < 1.9 ? 0.8 : 0, sentado: true, ...COLO, rubor: 0 }, L, 0.35);
  } else if (t < 5.55) {
    // ——— 2 · "mandou matar Tiago na espada": Herodes aponta e dá a ordem; o soldado se curva e sai (nada da execução aparece) ———
    L = ambiente(AMB.palacio); ESTRELAS.visible = false;
    camAt([PAL + 0.62, 1.45, 4.4], [PAL + 0.62, 1.1, -1.2], 42);
    const ap = ease(t, 3.36, 3.7);
    pessoa('herodes', PAL, -1.95, { e: fala(t, 3.36, 4.85, 'bravo', 'angry'), blink: false, look: 1, sentado: true, ...COLO, armR: lerp(COLO.armR, 1.35, ap), bendR: lerp(COLO.bendR, -0.1, ap) }, L, 0.35);
    const cur = ease(t, 4.4, 4.75) * (1 - ease(t, 4.95, 5.15)), sai = ease(t, 5.05, 5.55);
    pessoa('g3', PAL + 1.25 + 0.9 * sai, -0.6, { e: 'focus', blink: false, look: -1, ...MAOS, aceno: 14 * cur, lean: -9 * cur, ...(sai > 0.01 ? passo(t, 7) : {}) }, L);
  } else if (t < 7.15) {
    // ——— 3 · "e, vendo que isso agradou geral": a corte em volta do trono acena que sim, com sorriso de lado; Herodes satisfeito ———
    L = ambiente(AMB.palacio); ESTRELAS.visible = false;
    camMove(t, 5.55, 7.15, [PAL, 2.1, 6.6], [PAL, 2.0, 6.1], [PAL, 1.1, -1.0], [PAL, 1.1, -1.0], 44);
    pessoa('herodes', PAL, -1.95, { e: 'sorrisoFalso', blink: false, look: 0.6, sentado: true, ...COLO }, L, 0.35);
    const sim = (s) => t > 5.75 ? Math.max(0, Math.sin((t - 5.75) * 7 + s)) * 8 : 0;
    const CORTE = [['g1', PAL - 1.0, -1.6], ['g2', PAL + 1.0, -1.6], ['p5', PAL - 0.95, -1.2], ['v3', PAL + 0.95, -1.2], ['p1', PAL - 1.05, -0.5], ['p2', PAL + 1.05, -0.5], ['p3', PAL - 0.75, 0.6], ['p4', PAL + 0.8, 0.6]];
    CORTE.forEach(([k, x, z], i) => pessoa(k, x, z, k[0] === 'g' ? { e: 'focus', blink: false, look: x < PAL ? 0.7 : -0.7, ...MAOS, aceno: sim(i) * 0.6 } : { e: i % 2 ? 'sorrisoFalso' : 'happy', blink: false, look: x < PAL ? 0.8 : -0.8, ...(i % 3 ? MAOS : SOLTO), aceno: sim(i) }, L));
  } else if (t < 9.0) {
    // ——— 4 · "foi lá e prendeu Pedro também": na rua, à noite, dois soldados param Pedro; um segura o ombro, o outro prende os pulsos com corrente ———
    L = ambiente(AMB.noite);
    const X = RUA - 13;
    camAt([X, 1.55, 6.4], [X, 1.2, 0.0], 42);
    lua(-0.5, 0.72, 0.8);
    const kp = ease(t, 7.15, 7.65), preso = ease(t, 7.95, 8.6);
    pessoa('pedro', lerp(X - 0.8, X - 0.1, kp), 0.3, { e: t < 7.6 ? 'neutral' : t < 7.9 ? 'surprised' : 'medo', blink: false, look: t < 7.6 ? 0.6 : 0.8, ...(t < 7.85 ? SOLTO : ATADO), ...(kp < 1 ? passo(t, 6) : {}), maosAtadas: preso > 0.02 ? preso : 0, atadoCor: '#8c939c' }, L);
    poe('g2', X + 0.85, 0.1);
    const ombro = paraCartao('g2', doCartao('pedro', 386, 470));
    pessoa('g2', X + 0.85, 0.1, { e: 'focus', blink: false, look: -1, ...(t >= 7.62 ? { ...ik(-1, ombro[0] + 10, ombro[1]), armR: 0.3, bendR: -0.3 } : SOLTO) }, L);
    poe('g3', X - 0.95, -0.35);
    const pulso = paraCartao('g3', doCartao('pedro', 300, 640)), gira = t >= 7.95 && t < 8.6 ? Math.sin((t - 7.95) * 16) * 12 : 0;
    pessoa('g3', X - 0.95, -0.35, { e: 'focus', blink: false, look: 1, ...(t >= 7.8 && t < 8.75 ? { ...ik(1, pulso[0] - 20, pulso[1] + gira), armL: 0.3, bendL: -0.3 } : SOLTO) }, L);
  } else if (t < 9.85) {
    // ——— 5a · "bem na época dos pães sem fermento": close na banca; o vendedor mostra um pão redondo e chato ———
    L = ambiente(AMB.noite);
    camMove(t, 9.0, 9.85, [BANCA_X + 0.3, 1.45, 0.6], [BANCA_X + 0.3, 1.42, 0.35], [BANCA_X + 0.3, 1.15, -2.2], [BANCA_X + 0.3, 1.15, -2.2], 42);
    tochas(TOCHAS_RUA, 0.5);
    pessoa('v1', BANCA_X + 0.3, -2.2, { e: 'happy', blink: false, look: 0, ...ik(-1, 250, 560), ...ik(1, 350, 560), pao: 'inteiro' }, quente(L, 0.1));
  } else if (t < 11.30) {
    // ——— 5b · a escolta leva Pedro pela rua, passando pela banca de pães redondos e chatos ———
    L = ambiente(AMB.noite);
    const k = (t - 9.85) / (11.3 - 9.85), px = lerp(BANCA_X - 1.2, BANCA_X + 1.7, k);
    camAt([px + 0.3, 1.8, 6.4], [px + 0.3, 1.2, -1.2], 42);
    lua(0.5, 0.74, 0.8);
    tochas(TOCHAS_RUA, 0.5);
    pessoa('v1', BANCA_X + 0.3, -2.2, { e: 'confuso', blink: false, look: 0.6, ...ik(-1, 250, 640), ...ik(1, 350, 640), pao: 'inteiro' }, quente(L, 0.1));
    pessoa('v2', BANCA_X - 1.8, -3.2, { e: 'sad', blink: B(3), look: -0.4, ...MAOS }, quente(L, 0.1));
    pessoa('g2', px + 0.85, 0.35, { e: 'focus', blink: false, look: 1, ...SOLTO, ...passo(t, 6.5, 0) }, L);
    pessoa('pedro', px, 0.55, { e: 'sad', blink: false, look: -0.3, ...ATADO, maosAtadas: 1, atadoCor: '#8c939c', ...passo(t, 6.5, 1), aceno: 6 }, L);
    pessoa('g3', px - 0.85, 0.35, { e: 'focus', blink: false, look: 1, ...SOLTO, ...passo(t, 6.5, 2) }, L);
  } else if (t < 12.75) {
    // ——— 6 · "pra expor depois da Páscoa": de dentro da prisão, a escolta entra pelo portão de ferro aberto ———
    L = ambiente(AMB.noite);
    camAt([PRISAO_X + 0.4, 1.7, -10.2], [PRISAO_X, 1.4, -3.0], 42);
    FOLHA_E.rotation.y = -1.45; FOLHA_D.rotation.y = 1.45;
    tochas(TOCHAS_RUA.slice(0, 2), 0.5);
    const k = ease(t, 11.3, 12.75), z = lerp(-1.6, -6.4, k);
    pessoa('g2', PRISAO_X + 0.55, z - 0.5, { e: 'focus', blink: false, look: 0.3, ...SOLTO, ...passo(t, 6.5, 0) }, L);
    pessoa('pedro', PRISAO_X - 0.05, z + 0.1, { e: 'sad', blink: false, look: 0.2, ...ATADO, maosAtadas: 1, atadoCor: '#8c939c', ...passo(t, 6.5, 1), aceno: 6 }, L);
    pessoa('g3', PRISAO_X - 0.65, z + 0.7, { e: 'focus', blink: false, look: 0.3, ...SOLTO, ...passo(t, 6.5, 2) }, L);
  } else if (t < 15.40) {
    // ——— 7 · "Pedro ficou trancado com segurança absurda": a porta de barras se fecha; dois guardas ficam de vigia ———
    L = ambiente(AMB.noite);
    camMove(t, 12.75, 15.4, [CELA, 1.55, 7.9], [CELA, 1.5, 7.5], [CELA, 1.0, 0.0], [CELA, 1.0, 0.0], 50);
    GRADE_CELA.visible = true;
    PORTA_CELA.rotation.y = -1.25 * (1 - ease(t, 13.3, 13.75));
    tochas([TOCHAS_CELA[0]], 0.45);
    pessoa('pedro', CELA, 0.7, { e: 'sad', blink: B(1), look: 0.3, chao: true, ...ATADO, maosAtadas: 1, atadoCor: '#8c939c', aceno: 5 }, L);
    const gx = CELA + 1.0;
    poe('g3', gx, 2.75);
    const tr = paraCartao('g3', V3(CELA + 0.5, 1.1, 2.05));
    pessoa('g3', gx, 2.75, { e: 'focus', blink: false, look: -0.6, ...(t < 13.95 ? { ...ik(-1, tr[0], tr[1]), armR: 0.3, bendR: -0.3 } : MAOS) }, L);
    pessoa('g4', CELA - 1.0, 2.75, { e: 'focus', blink: false, look: 0.5, ...MAOS }, L);
  } else if (t < 17.20) {
    // ——— 8 · "quatro turnos de soldados": no pátio da prisão, quatro pelotões de quatro soldados, em fileiras ———
    L = ambiente(AMB.noite);
    camMove(t, 15.4, 17.2, [PATIO, 3.9, 8.6], [PATIO, 3.6, 8.0], [PATIO, 0.9, -1.9], [PATIO, 0.95, -1.9], 44);
    tochas(TOCHAS_PATIO, 0.45);
    const R = ['g1', 'g2', 'g3', 'g4', 'g5', 'g6'];
    const P = { e: 'focus', blink: false, look: 0, ...MAOS };
    for (const k of R) pessoa(k, 0, -50, P, L);   // desenha a pose; as posições vêm das cópias abaixo
    let n = 0;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const x = PATIO - 1.2 + c * 0.8 + (r % 2) * 0.12, z = 0.6 - r * 1.25, k = R[(r * 4 + c) % 6];
      if (n < 6) { poe(k, x, z); cards[k].m.position.set(x, 0, z); } else copia(k, x, z); n++; }
    for (const k of R) cards[k].m.rotation.set(0, yawDe(cards[k].m), 0);
  } else if (t < 20.30) {
    // ——— 9 · "enquanto isso, a galera da igreja tava orando sem parar": na casa de Maria, dez pessoas de joelhos em volta da lamparina ———
    L = ambiente(AMB.casa); ESTRELAS.visible = false;
    camMove(t, 17.2, 20.3, [CASA + 0.2, 3.2, 5.4], [CASA + 0.2, 2.9, 4.7], [CASA + 0.2, 0.55, -1.4], [CASA + 0.2, 0.6, -1.4], 52);
    lampada();
    igrejaOrando(t, L);
  } else if (t < 24.20) {
    // ——— 10 · "naquela tensão que dá até nó no estômago... e o mais doido?": dois rostos aflitos; um homem da igreja (h1) leva a mão à barriga ———
    L = ambiente(AMB.casa); ESTRELAS.visible = false;
    const X = CASA + 2.3;
    camMove(t, 20.3, 24.2, [X, 1.35, 2.3], [X, 1.3, 1.95], [X, 0.95, -1.6], [X, 0.95, -1.6], 42);
    glow(CASA + 3.6, 2.5, -3.0, 0.6, 0.45);
    pessoa('maria', X - 0.42, -1.55, { e: 'angustia', blink: false, look: 0.2, ajoelhado: true, ...ORA, ...respira(t, 2) }, quente(L, 0.15));
    const no = ease(t, 21.5, 21.85);
    pessoa('h1', X + 0.42, -1.65, { e: 'angustia', blink: false, look: -0.3, ajoelhado: true, ...(no > 0 ? { armL: lerp(ORA.armL, BARRIGA.armL, no), bendL: lerp(ORA.bendL, BARRIGA.bendL, no), armR: lerp(ORA.armR, BARRIGA.armR, no), bendR: lerp(ORA.bendR, BARRIGA.bendR, no) } : ORA), lean: 4 * no, ...respira(t, 3) }, quente(L, 0.15));
  } else if (t < 26.50) {
    // ——— 11 · "na noite antes de apresentarem Pedro": a prisão por fora, à noite, a lua alta; a câmera sobe pelo muro ———
    L = ambiente(AMB.noite);
    camMove(t, 24.2, 26.5, [PRISAO_X + 0.6, 1.2, 7.8], [PRISAO_X + 0.6, 1.5, 7.0], [PRISAO_X, 2.6, -4.0], [PRISAO_X, 3.4, -4.0], 42);
    lua(0.35, 0.62, 1.1);
    tochas(TOCHAS_RUA.slice(0, 2), 0.55);
  } else if (t < 27.70) {
    // ——— 12 · "ele tava dormindo acorrentado": Pedro dorme sentado na palha, algemas nos pulsos, as correntes saindo para os lados ———
    L = ambiente(AMB.noite);
    camAt([CELA + 0.05, 1.05, 0.35], [CELA, 0.55, PZ], 42);
    celaSoldados(t, L);
    const P = PEDRO_SENTADO(t); pessoa('pedro', CELA, PZ, P, L);
    const [[A0, B0], [A1, B1]] = pontasCorrente(P); corrente(0, A0, B0); corrente(1, A1, B1);
  } else if (t < 29.40) {
    // ——— 13a · "entre dois soldados": plano geral, Pedro dormindo entre os dois soldados acorrentados ———
    L = ambiente(AMB.noite);
    camAt([CELA, 1.25, 4.6], [CELA, 0.8, -2.0], 50);
    tochas([TOCHAS_CELA[0]], 0.4);
    celaSoldados(t, L);
    const P = PEDRO_SENTADO(t); pessoa('pedro', CELA, PZ, P, L);
    const [[A0, B0], [A1, B1]] = pontasCorrente(P); corrente(0, A0, B0); corrente(1, A1, B1);
  } else if (t < 31.90) {
    // ——— 13b · "quando, do nada, uma luz estoura na cela": plano fechado em Pedro; a luz cresce em rampa (sem flash) e o anjo aparece nela ———
    const kl = ease(t, 30.24, 31.25);        // a luz sobe numa rampa só, de ~1 s
    L = ambiente(AMB.noite, AMB.anjo, kl);
    camAt([CELA + 0.32, 1.0, 0.9], [CELA + 0.32, 0.7, PZ], 50);
    tochas([TOCHAS_CELA[0]], 0.4 * (1 - kl));
    glowB(CELA + 0.65, 1.5, PZ - 0.7, 4.2 * (0.6 + 0.4 * kl), 0.75 * kl);
    poe('g1', -SX, SZ); poe('g2', SX, SZ);
    const P = PEDRO_SENTADO(t); pessoa('pedro', CELA, PZ, P, L);
    const [[A0, B0], [A1, B1]] = pontasCorrente(P); corrente(0, A0, B0); corrente(1, A1, B1);
    const ka = ease(t, 30.75, 31.75);
    if (ka > 0.01) pessoa('anjo', CELA + 0.62, -2.0, { ...SOLTO, ...respira(t, 4) }, '#ffffff', 0, ka);
  } else if (t < 33.60) {
    // ——— 14 · "e um anjo cutuca: 'levanta rápido'": o anjo, de joelhos ao lado, toca o lado de Pedro; Pedro acorda espantado; o anjo faz sinal para cima ———
    L = ambiente(AMB.anjo);
    camAt([CELA + 0.5, 1.05, 1.9], [CELA + 0.5, 0.62, PZ], 50);
    glowB(CELA + 1.0, 1.6, PZ - 0.3, 3.6, 0.7);
    poe('g2', SX, SZ);
    const acorda = t >= 32.62;
    const P = PEDRO_SENTADO(t, acorda ? { e: 'surprised', blink: false, look: 0.8, aceno: 0, cima: t > 33.1 ? 0.4 : 0 } : { aceno: 7 + (t > 32.36 && t < 32.62 ? Math.sin((t - 32.36) * 40) * 3 : 0) });
    const ergue = ease(t, 33.1, 33.6); P.lean = 6 * ergue;
    pessoa('pedro', CELA, PZ, P, L, 0.2 * ergue);
    const AX = CELA + 1.0, AL = -15;
    poe('anjo', AX, PZ);
    const lado0 = paraCartao('anjo', doCartao('pedro', 425, 470 + 330)), IKT = (du = 0) => ikLean(-1, lado0[0] + du, lado0[1], AL, 210);
    const toca = ease(t, 31.95, 32.35), sobe = ease(t, 33.04, 33.35);
    const cut = t > 32.36 && t < 32.62 ? Math.sin((t - 32.36) * 40) * 12 : 0;
    const braco = sobe > 0 ? { armL: lerp(IKT().armL, 2.6, sobe), bendL: lerp(IKT().bendL, -0.25, sobe) } : toca > 0 ? { armL: lerp(0.3, IKT(cut).armL, toca), bendL: lerp(-0.3, IKT(cut).bendL, toca) } : { armL: 0.3, bendL: -0.3 };
    pessoa('anjo', AX, PZ, { ajoelhado: true, lean: AL * (1 - sobe * 0.6), ...braco, armR: 0.3, bendR: -0.3 }, '#ffffff');
    const [[A0], [A1]] = pontasCorrente(P);
    const se = argolaUV(1, COLO.armR, COLO.bendR), sd = argolaUV(-1, COLO.armL, COLO.bendL);
    poe('g1', -SX, SZ); const B0 = doCartao('g1', se[0], se[1] + 330); B0.z += 0.04; const B1 = doCartao('g2', sd[0], sd[1] + 330); B1.z += 0.04;
    corrente(0, A0, B0); corrente(1, A1, B1);
  } else if (t < 36.60) {
    // ——— 15 · "e as correntes simplesmente caem": Pedro já de pé, olhando os pulsos; as algemas se abrem e caem no chão ———
    L = ambiente(AMB.anjo);
    camMove(t, 33.6, 36.6, [CELA + 0.48, 1.3, 2.6], [CELA + 0.45, 1.2, 2.1], [CELA + 0.48, 0.85, PZ], [CELA + 0.45, 0.8, PZ], 46);
    glowB(CELA + 1.15, 1.9, -2.4, 3.8, 0.7);
    pessoa('g1', -SX, SZ, SOLD_DORME(t, 1), L); poe('g2', SX, SZ);
    const cai = t >= 35.62;
    const P = { e: t < 34.3 ? 'surprised' : cai ? 'surprised' : 'medo', blink: false, look: t < 34.3 ? 0.8 : 0, ...FRENTE, ...(cai ? {} : { algemas: '#8c939c' }) };
    if (cai) { const ab = ease(t, 35.62, 35.9); P.armL = lerp(FRENTE.armL, 0.55, ab); P.bendL = lerp(FRENTE.bendL, -0.6, ab); P.armR = lerp(FRENTE.armR, 0.55, ab); P.bendR = lerp(FRENTE.bendR, -0.6, ab); }
    const kE = ease(t, 33.6, 34.05);   // termina de se levantar: a sola fica sempre no chão; o corpo cresce de 78% a 100% e a inclinação volta de 8° a 0
    P.lean = lerp(8, 0, kE);
    pessoa('pedro', CELA, PZ, P, L);
    cards.pedro.m.scale.y *= lerp(0.78, 1, kE);
    pessoa('anjo', CELA + 0.95, -1.55, { ...SOLTO, ...respira(t, 4) }, '#ffffff');
    const pe = argolaUV(-1, FRENTE.armL, FRENTE.bendL), pd = argolaUV(1, FRENTE.armR, FRENTE.bendR);
    const A0 = doCartao('pedro', ...pe), A1 = doCartao('pedro', ...pd); A0.z += 0.04; A1.z += 0.04;
    const se = argolaUV(1, COLO.armR, COLO.bendR), sd = argolaUV(-1, COLO.armL, COLO.bendL);
    const B0 = doCartao('g1', se[0], se[1] + 330), B1 = doCartao('g2', sd[0], sd[1] + 330); B0.z += 0.04; B1.z += 0.04;
    if (!cai) { corrente(0, A0, B0, 2.2); corrente(1, A1, B1, 2.2); }
    else { // queda com gravidade e um quique pequeno até o chão
      const tt = t - 35.62, fall = (A, F) => { const T = Math.sqrt(2 * (A.y - F.y) / 9.8), u = Math.min(1, tt / T), y = tt < T ? A.y - 4.9 * tt * tt : F.y + Math.max(0, Math.sin((tt - T) / 0.16 * Math.PI)) * 0.06 * (tt - T < 0.16 ? 1 : 0); return V3(lerp(A.x, F.x, u), y, lerp(A.z, F.z, u)); };
      const C0 = fall(A0, CHAO_ALG[0]), C1 = fall(A1, CHAO_ALG[1]);
      corrente(0, C0, B0, 2.2); corrente(1, C1, B1, 2.2); argola(0, C0, tt * 3); argola(1, C1, -tt * 3);
    }
  } else if (t < 38.25) {
    // ——— 16 · "o anjo manda calçar sandália": o anjo aponta para o chão; Pedro se inclina e enfia os pés nas sandálias ———
    L = ambiente(AMB.anjo);
    camAt([CELA + 0.35, 0.95, 0.9], [CELA + 0.35, 0.45, PZ], 50);
    glowB(CELA + 1.2, 1.9, -2.4, 3.6, 0.7);
    pessoa('g1', -SX, SZ, SOLD_DORME(t, 1), L); poe('g2', SX, SZ); correntesNoChao();
    const k = ease(t, 37.4, 37.95), dob = ease(t, 37.25, 37.5) * (1 - ease(t, 37.95, 38.2));
    pessoa('pedro', CELA, PZ, { e: 'focus', blink: false, look: 0.3, lean: 8 * dob, ...ik(-1, 250, 700), ...ik(1, 350, 700), aceno: 25 * dob }, L);
    for (const [i, s] of [[0, -1], [1, 1]]) { const g = SANDALIAS[i]; g.visible = true; g.position.set(CELA + s * 0.1 + lerp(s * 0.22, 0, k), 0.0, PZ + 0.06 + lerp(0.5, 0.0, k)); g.rotation.y = lerp(s * 0.4, 0, k); }
    poe('anjo', CELA + 0.95, -1.55);
    const chao = paraCartao('anjo', V3(CELA + 0.2, 0.25, PZ + 0.4)), ap = ease(t, 36.95, 37.3);
    pessoa('anjo', CELA + 0.95, -1.55, { ...SOLTO, armL: lerp(0.3, ik(-1, chao[0], chao[1]).armL, ap), bendL: lerp(-0.3, ik(-1, chao[0], chao[1]).bendL, ap) }, '#ffffff');
  } else if (t < 39.55) {
    // ——— 17 · "colocar a capa": Pedro ergue a capa acima da cabeça e a puxa sobre os ombros ———
    L = ambiente(AMB.anjo);
    camAt([CELA + 0.45, 1.3, 1.7], [CELA + 0.45, 1.05, PZ], 46);
    glowB(CELA + 1.2, 2.0, -2.5, 3.6, 0.6);
    const ck = ease(t, 38.4, 39.15), up = (1 - ck) * 200;
    const braco = ck < 0.85 ? { ...ik(-1, 205, 410 - up), ...ik(1, 395, 410 - up) } : { ...ik(-1, lerp(205, 282, (ck - 0.85) / 0.15), lerp(440, 470, (ck - 0.85) / 0.15)), ...ik(1, lerp(395, 318, (ck - 0.85) / 0.15), lerp(440, 470, (ck - 0.85) / 0.15)) };
    pessoa('pedro', CELA, PZ, { e: 'focus', blink: false, look: 0.4, comCapa: true, capaK: ck, ...braco }, L);
    for (const [i, s] of [[0, -1], [1, 1]]) { const g = SANDALIAS[i]; g.visible = true; g.position.set(CELA + s * 0.09, 0, PZ + 0.05); g.rotation.y = 0; }
    pessoa('anjo', CELA + 0.98, -1.6, { ...SOLTO, ...ik(-1, 120, 360) }, '#ffffff');
  } else if (t < 42.60) {
    // ——— 18 · "e vai guiando Pedro, passando por guarda, por guarda": no corredor, o anjo vai na frente e Pedro atrás; os guardas cochilam em pé ———
    L = ambiente(AMB.noite, AMB.anjo, 0.35);
    const XG = PATIO + 8, px = XG + 2.0 * (t - 41.2);
    camAt([px + 0.55, 1.5, 1.9], [px + 0.55, 1.15, -3.6], 42);
    tochas(TOCHAS_PATIO, 0.4);
    pessoa('g5', XG, -5.2, { e: 'sleep', blink: true, look: 0, ...MAOS, aceno: 10 + Math.sin(t * 1.2) * 2 }, L);
    pessoa('g6', XG + 1.45, -5.2, { e: 'sleep', blink: true, look: 0, ...MAOS, aceno: 9 + Math.sin(t * 1.4 + 1) * 2 }, L);
    pessoa('pedro', px, -3.55, { e: 'surprised', blink: false, look: 1, comCapa: true, ...SOLTO, ...passo(t, 10) }, L);
    glowB(px + 1.25, 1.2, -3.75, 3.4, 0.7);
    pessoa('anjo', px + 1.25, -3.55, { ...SOLTO, ...passo(t, 10, 1.5) }, '#ffffff');
  } else if (t < 45.60) {
    // ——— 19 · "até o portão de ferro abrir sozinho pra rua": da rua, o portão fechado; a luz vem por trás das barras; as folhas se abrem sozinhas e os dois saem ———
    L = ambiente(AMB.noite);
    camAt([PRISAO_X + 0.2, 1.7, 6.8], [PRISAO_X, 1.45, -3.0], 42);
    lua(-0.45, 0.78, 0.8);
    tochas(TOCHAS_RUA.slice(0, 2), 0.5);
    const ab = ease(t, 43.84, 44.55);
    FOLHA_E.rotation.y = -1.45 * ab; FOLHA_D.rotation.y = 1.45 * ab;
    const k = ease(t, 42.6, 45.5), z = lerp(-7.6, -1.3, k);
    glowB(PRISAO_X + 0.45, 1.3, z - 0.3, 3.6, 0.75);
    pessoa('anjo', PRISAO_X + 0.5, z, { ...SOLTO, ...passo(t, 7, 1.5) }, '#ffffff');
    pessoa('pedro', PRISAO_X - 0.45, z - 0.7, { e: 'surprised', blink: false, look: 0.5, comCapa: true, ...SOLTO, ...passo(t, 7) }, L);
  } else if (t < 47.90) {
    // ——— 20 · "e aí o anjo some como se nada": na rua, o anjo se apaga devagar (rampa); Pedro fica sozinho ———
    const ks = ease(t, 46.3, 47.1);
    L = ambiente(AMB.noite);
    camAt([PRISAO_X - 2.7, 1.5, 4.6], [PRISAO_X - 2.7, 1.15, -0.6], 42);
    lua(0.45, 0.78, 0.8);
    glowB(PRISAO_X - 2.15, 1.3, -1.25, 3.4, 0.7 * (1 - ks));
    if (ks < 0.99) pessoa('anjo', PRISAO_X - 2.2, -1.0, { ...SOLTO }, '#ffffff', 0, 1 - ks);
    pessoa('pedro', PRISAO_X - 3.2, -0.6, { e: 'surprised', blink: false, look: ks < 0.6 ? 1 : lerp(1, -0.6, ease(t, 47.2, 47.8)), comCapa: true, ...SOLTO }, L);
  } else if (t < 51.36) {
    // ——— 21 · "Pedro ainda meio 'isso é sonho?'… cai em si": close; esfrega os olhos, olha em volta, confuso; os olhos se arregalam ———
    L = ambiente(AMB.noite);
    camMove(t, 47.9, 51.36, [PRISAO_X - 3.2, 1.45, -0.6 + 2.6], [PRISAO_X - 3.2, 1.45, -0.6 + 2.3], [PRISAO_X - 3.2, 1.3, -0.6], [PRISAO_X - 3.2, 1.3, -0.6], 40);
    lua(-0.55, 0.8, 0.6);
    const esf = t >= 48.15 && t < 48.95, mx = esf ? Math.sin((t - 48.15) * 22) * 10 : 0;
    const P = { e: t < 50.56 ? 'confuso' : t < 51.0 ? 'surprised' : 'alegre', blink: false, comCapa: true,
      look: t < 49.0 ? 0 : t < 50.56 ? Math.sin((t - 49.0) * 3.2) * 0.9 : 0.4, ...(esf ? { ...ik(-1, 262 + mx, 300), ...ik(1, 338 - mx, 300), maosRosto: [[255 + mx, 292, -1, 1.15], [345 - mx, 292, 1, 1.15]] } : t < 50.56 ? { armL: 0.3, bendL: -0.3, ...ik(1, 400, 330) } : SOLTO), cima: t >= 50.56 && t < 51.0 ? 0.2 : 0 };
    pessoa('pedro', PRISAO_X - 3.2, -0.6, P, L);
  } else if (t < 52.90) {
    // ——— 22 · "e corre pra casa da Maria": Pedro corre pela rua escura, a capa balançando ———
    L = ambiente(AMB.noite);
    const kr = (t - 51.36) / 1.54, px = lerp(MARIA_X + 9.0, MARIA_X + 3.6, kr), cx = lerp(MARIA_X + 8.1, MARIA_X + 4.5, kr);   // a câmera anda mais devagar: Pedro atravessa o quadro
    camAt([cx, 1.6, 5.4], [cx, 1.15, -0.6], 42);
    lua(0.5, 0.75, 0.7);
    pessoa('pedro', px, 0.4, { e: 'focus', blink: false, look: -1, comCapa: true, armL: 0.6 + Math.sin(t * 13) * 0.5, bendL: -1.4, armR: 0.6 - Math.sin(t * 13) * 0.5, bendR: -1.4, ...passo(t, 13), lean: -12 }, L);
  } else if (t < 54.75) {
    // ——— 23 · "onde todo mundo tava orando": dentro da casa, a igreja continua de joelhos ———
    L = ambiente(AMB.casa); ESTRELAS.visible = false;
    camMove(t, 52.9, 54.75, [CASA + 0.2, 2.7, 4.4], [CASA + 0.2, 2.6, 4.0], [CASA + 0.2, 0.7, -1.4], [CASA + 0.2, 0.7, -1.4], 54);
    lampada();
    igrejaOrando(t, L, { exc: ['rode', 'c1', 'h1', 'c7'] });
  } else if (t < 55.80) {
    // ——— 24 · "e quando ele bate": na rua, Pedro bate na porta da casa de Maria ———
    L = ambiente(AMB.noite);
    camAt([MARIA_X - 0.55, 1.5, 0.4], [MARIA_X - 0.55, 1.25, -3.9], 42);
    tochas([TOCHAS_RUA[2]], 0.5);
    poe('pedro', MARIA_X - 0.85, -3.3);
    const porta = paraCartao('pedro', V3(MARIA_X - 0.3, 1.35, -3.82)), b = bate(t, 54.95, 55.75);
    pessoa('pedro', MARIA_X - 0.85, -3.3, { e: 'focus', blink: false, look: 1, comCapa: true, ...ik(1, porta[0] - 40 * b, porta[1]), armL: 0.3, bendL: -0.3 }, L);
  } else if (t < 57.20) {
    // ——— 25 · "Rode reconhece a voz": por dentro, a criada encosta a orelha na porta e os olhos se arregalam ———
    L = ambiente(AMB.casa); ESTRELAS.visible = false;
    camAt([PORTA_C.x - 0.4, 1.3, 0.0], [PORTA_C.x - 0.4, 1.05, -3.0], 42);
    glow(CASA - 3.6, 2.5, -3.0, 0.6, 0.45);
    pessoa('rode', PORTA_C.x - 0.78, -2.75, { e: t < 56.16 ? 'focus' : t < 56.75 ? 'surprised' : 'alegre', blink: false, look: 1, orelha: true, armL: 0.3, bendL: -0.3, lean: 4 }, quente(L, 0.1));
  } else if (t < 60.10) {
    // ——— 26 · "e de tão feliz esquece de abrir e sai gritando lá dentro": Rode pula de alegria e corre para dentro; a porta continua fechada ———
    L = ambiente(AMB.casa); ESTRELAS.visible = false;
    camAt([CASA - 0.8, 1.6, 3.4], [CASA - 0.8, 1.0, -1.2], 50);
    lampada();
    igrejaOrando(t, L, { exc: ['rode', 'c4', 'c5', 'c6', 'h1', 'c7'] });
    const corre = ease(t, 58.7, 60.0), pula = t < 58.7 ? Math.abs(Math.sin((t - 57.2) * 6)) * 0.12 : 0;
    const rx = lerp(CASA - 2.0, CASA - 1.4, corre), rz = lerp(-2.6, -0.6, corre);
    pessoa('rode', rx, rz, { e: fala(t, 59.12, 60.08, 'falaFeliz', 'alegre'), blink: false, look: corre > 0 ? 1 : 0.3, ...ALTO, ...(corre > 0 && corre < 1 ? passo(t, 12) : {}) }, quente(L, 0.1), pula);
  } else if (t < 62.90) {
    // ——— 27 · "ninguém acredita, chamam de doideira": Rode aponta a porta; Maria e os outros balançam a cabeça ———
    L = ambiente(AMB.casa); ESTRELAS.visible = false;
    camAt([CASA - 0.2, 1.45, 4.0], [CASA - 0.2, 1.05, -0.6], 50);
    glow(LAMP.x, 0.62, LAMP.z + 0.05, 0.9, 0.5);
    pessoa('rode', CASA - 0.6, -0.1, { e: fala(t, 60.2, 62.6, 'falaFeliz', 'alegre'), blink: false, look: -1, ...APONTA_E, armR: 0.3, bendR: -0.3, bob: Math.abs(Math.sin(t * 7)) * 0.01 }, quente(L, 0.1));
    pessoa('maria', CASA + 0.12, -0.8, { e: fala(t, 61.9, 62.8, 'falaConfuso', 'confuso'), blink: false, look: -1, nega: nega(t, 60.9, 61.9, 12), ...AFASTA, armL: 0.3, bendL: -0.3 }, quente(L, 0.1));
    pessoa('c4', CASA + 0.7, -1.5, { e: 'confuso', blink: false, look: -1, nega: nega(t, 61.2, 62.3, 10), ...MAOS }, quente(L, 0.1));
  } else if (t < 65.0) {
    // ——— 28 · "falam até 'deve ser o anjo dele'": um homem dá de ombros, palmas para cima; outra assente ———
    L = ambiente(AMB.casa); ESTRELAS.visible = false;
    camAt([CASA + 1.95, 1.5, 2.6], [CASA + 1.95, 1.12, -1.4], 42);
    glow(CASA + 3.6, 2.5, -3.0, 0.6, 0.45);
    const om = ease(t, 63.15, 63.5);
    pessoa('h1', CASA + 1.6, -1.3, { e: fala(t, 63.2, 64.95, 'falaConfuso', 'confuso'), blink: false, look: -0.6, ...(om > 0 ? { armL: lerp(0.3, PALMAS.armL, om), bendL: lerp(-0.3, PALMAS.bendL, om), armR: lerp(0.3, PALMAS.armR, om), bendR: lerp(-0.3, PALMAS.bendR, om) } : SOLTO), aceno: om * 4 }, quente(L, 0.1));
    pessoa('c5', CASA + 2.35, -1.8, { e: 'confuso', blink: B(5), look: -0.8, ...MAOS, aceno: t > 64.3 ? Math.max(0, Math.sin((t - 64.3) * 8)) * 6 : 0 }, quente(L, 0.1));
  } else if (t < 66.70) {
    // ——— 29 · "quando finalmente": lá fora, Pedro continua batendo, olhando a rua, aflito ———
    L = ambiente(AMB.noite);
    camAt([MARIA_X - 0.7, 1.5, 0.9], [MARIA_X - 0.55, 1.25, -3.9], 42);
    tochas([TOCHAS_RUA[2]], 0.5);
    poe('pedro', MARIA_X - 0.85, -3.3);
    const porta = paraCartao('pedro', V3(MARIA_X - 0.3, 1.35, -3.82)), b = bate(t, 65.05, 66.55);
    pessoa('pedro', MARIA_X - 0.85, -3.3, { e: 'medo', blink: false, look: t < 65.8 ? 1 : -1, comCapa: true, ...ik(1, porta[0] - 40 * b, porta[1]), armL: 0.3, bendL: -0.3 }, L);
  } else if (t < 68.25) {
    // ——— 30 · "abrem e veem Pedro ali": de dentro, a porta se abre e Pedro aparece na soleira; a igreja olha ———
    L = ambiente(AMB.casa); ESTRELAS.visible = false;
    camAt([CASA - 0.3, 1.75, 4.4], [CASA - 1.0, 1.15, -2.2], 44);
    glow(LAMP.x, 0.62, LAMP.z + 0.05, 0.9, 0.5);
    PORTA_DENTRO.rotation.y = -1.55 * ease(t, 66.72, 67.25);
    pessoa('pedro', PORTA_C.x, -4.05, { e: 'alegre', blink: false, look: 0.6, comCapa: true, ...SOLTO }, mixc(L, '#9aa8d8', 0.35));
    pessoa('maria', PORTA_C.x + 1.35, -2.2, { e: t < 67.3 ? 'confuso' : 'surprised', blink: false, look: -1, ...MAOS }, quente(L, 0.1));
    pessoa('rode', PORTA_C.x + 2.1, -1.2, { e: 'alegre', blink: false, look: -1, ...ALTO }, quente(L, 0.1));
    pessoa('h1', CASA + 0.15, -2.3, { e: t < 67.3 ? 'confuso' : 'surprised', blink: false, look: -1, ...SOLTO }, quente(L, 0.1));
  } else if (t < 69.80) {
    // ——— 31 · "é choque total": a igreja inteira de olhos arregalados, mãos para cima ———
    L = ambiente(AMB.casa); ESTRELAS.visible = false;
    camAt([CASA + 0.3, 1.8, 5.4], [CASA + 0.3, 1.05, -1.0], 50);
    lampada();
    const GR = [['c3', CASA - 0.5, -2.3], ['maria', CASA + 0.2, -2.45], ['c5', CASA + 0.85, -2.45], ['c6', CASA + 1.45, -2.3], ['h1', CASA - 0.35, -1.3], ['c1', CASA + 1.05, -1.3], ['rode', CASA - 0.55, -0.1], ['c2', CASA + 0.3, 0.05], ['c4', CASA + 1.0, -0.05]];
    GR.forEach(([k, x, z], i) => { const up = ease(t, 68.3 + (i % 4) * 0.05, 68.6 + (i % 4) * 0.05);
      pessoa(k, x, z, { e: 'surprised', blink: false, look: -0.6, armL: lerp(0.3, ALTO.armL, up), bendL: lerp(-0.3, ALTO.bendL, up), armR: lerp(0.3, ALTO.armR, up), bendR: lerp(-0.3, ALTO.bendR, up), lean: (i % 2 ? 1 : -1) * 3 * up }, quente(L, 0.1)); });
  } else if (t < 71.30) {
    // ——— 32 · "ele faz sinal pra ficar quieto": Pedro, já dentro, dedo nos lábios ———
    L = ambiente(AMB.casa); ESTRELAS.visible = false;
    camAt([PORTA_C.x + 0.3, 1.5, 0.3], [PORTA_C.x + 0.3, 1.3, -2.4], 40);
    glow(CASA - 3.6, 2.5, -3.0, 0.6, 0.45);
    pessoa('pedro', PORTA_C.x + 0.35, -2.4, { e: 'calmo', blink: false, look: 0.5, comCapa: true, ...(t >= 69.85 ? { silencio: true, armL: 0.3, bendL: -0.3 } : SOLTO) }, quente(L, 0.1));
  } else if (t < 74.30) {
    // ——— 33 · "conta tudo, pede pra avisar Tiago e o resto": Pedro conta, mostrando o alto; depois aponta para fora (a porta) ———
    L = ambiente(AMB.casa); ESTRELAS.visible = false;
    camAt([CASA - 0.55, 1.75, 4.2], [CASA - 0.55, 1.05, -1.4], 44);
    lampada();
    const ap = ease(t, 72.4, 72.75);
    const braco = t < 71.9 ? { armL: 0.3, bendL: -0.3, ...ik(1, 440, 340) } : { ...ik(1, 400, 520), armL: lerp(0.3, APONTA_E.armL, ap), bendL: lerp(-0.3, APONTA_E.bendL, ap) };
    pessoa('pedro', CASA - 1.1, -1.6, { e: fala(t, 71.36, 74.2, 'falaFeliz', 'alegre'), blink: false, look: t < 72.4 ? 0.7 : -0.6, comCapa: true, ...braco }, quente(L, 0.1));
    pessoa('maria', CASA - 0.35, -1.3, { e: 'alegre', blink: false, look: -1, ...MAOS }, quente(L, 0.1));
    pessoa('rode', CASA + 0.05, -0.6, { e: 'alegre', blink: false, look: -1, ...MAOS }, quente(L, 0.1));
    pessoa('h1', CASA + 0.15, -2.1, { e: 'surprised', blink: false, look: -1, ...SOLTO, aceno: t > 72.8 ? Math.max(0, Math.sin((t - 72.8) * 7)) * 6 : 0 }, quente(L, 0.1));
  } else if (t < 75.52) {
    // ——— 34 · "e some dali": Pedro sai pela porta para a noite; a igreja acena ———
    L = ambiente(AMB.casa); ESTRELAS.visible = false;
    camAt([CASA - 0.3, 1.75, 4.4], [CASA - 1.0, 1.15, -2.2], 44);
    PORTA_DENTRO.rotation.y = -1.55 * (1 - ease(t, 75.1, 75.5));
    const k = ease(t, 74.35, 75.1);
    if (t < 75.45) pessoa('pedro', lerp(PORTA_C.x + 0.6, PORTA_C.x, k), lerp(-2.4, -5.5, k), { e: 'calmo', blink: false, look: 0.6, comCapa: true, ...SOLTO, ...passo(t, 7) }, mixc(quente(L, 0.1), '#2a3050', k * 0.75));
    const ac = { ...ik(1, 440, 330), armL: 0.3, bendL: -0.3 }, aceno = Math.sin(t * 9) * 25;
    pessoa('maria', PORTA_C.x + 1.35, -2.2, { e: 'alegre', blink: false, look: -1, ...ik(1, 440 + aceno, 330), armL: 0.3, bendL: -0.3 }, quente(L, 0.1));
    pessoa('rode', PORTA_C.x + 2.1, -1.2, { e: 'alegre', blink: false, look: -1, ...ac }, quente(L, 0.1));
    pessoa('h1', CASA + 0.15, -2.3, { e: 'alegre', blink: false, look: -1, ...SOLTO }, quente(L, 0.1));
  } else if (t < 77.10) {
    // ——— 35 · "de manhã vira caos": o pátio da prisão de dia; os soldados correm de um lado para o outro, em pânico ———
    L = ambiente(AMB.manha); ESTRELAS.visible = false;
    camAt([PATIO, 3.2, 7.4], [PATIO, 0.9, -2.0], 44);
    const CO = [['g1', -1.4, 0.4, 1, 0], ['g2', 1.3, -0.4, -1, 1], ['g3', -0.5, -1.6, 1, 2], ['g4', 0.9, 0.9, -1, 3], ['g5', -1.2, -2.8, 1, 4], ['g6', 1.4, -2.2, -1, 5]];
    CO.forEach(([k, x0, z, dir, s]) => { const x = PATIO + x0 + dir * (t - 75.52) * 1.2;
      pessoa(k, x, z, { e: 'panico', blink: false, look: dir, ...ALTO, ...passo(t, 12, s), lean: -dir * 5 }, L); });
  } else if (t < 78.65) {
    // ——— 36 · "Herodes não acha Pedro": na cela de dia, só as correntes no chão; Herodes olha em volta, bravo ———
    L = ambiente(AMB.manha); ESTRELAS.visible = false;
    camAt([CELA + 0.1, 1.35, 3.0], [CELA + 0.1, 0.85, PZ], 46);
    glowB(JANELA.x, JANELA.y, JANELA.z + 0.1, 1.6, 0.5);
    pessoa('g1', -0.9, SZ, { e: 'medo', blink: false, look: 0.6, chao: true, ...COLO, algemas: '#8c939c' }, L);
    pessoa('g2', 0.9, SZ, { e: 'medo', blink: false, look: -0.6, chao: true, ...COLO, algemas: '#8c939c' }, L);
    correntesNoChao();
    pessoa('herodes', CELA + 0.15, PZ + 0.9, { e: 'angry', blink: false, look: Math.sin((t - 77.1) * 3) * 0.9, ...ik(-1, 175, 600), ...ik(1, 425, 600) }, L);
  } else if (t < 80.85) {
    // ——— 37 · "interroga os guardas e manda executar": Herodes grita com os guardas; eles se encolhem de medo (nada mais aparece) ———
    L = ambiente(AMB.manha); ESTRELAS.visible = false;
    camAt([PATIO + 0.45, 1.6, 5.0], [PATIO + 0.45, 1.1, -0.6], 44);
    const ap = ease(t, 78.7, 79.0);
    pessoa('herodes', PATIO - 0.2, 0.1, { e: fala(t, 78.69, 80.5, 'bravo', 'angry'), blink: false, look: 1, rubor: 0.6, armR: lerp(0.3, 1.4, ap), bendR: lerp(-0.3, -0.1, ap), armL: 0.3, bendL: -0.3 }, L);
    const encolhe = ease(t, 79.76, 80.2);
    [['g1', 0.65, -0.8], ['g2', 1.2, -1.5], ['g3', 1.05, 0.1]].forEach(([k, dx, z], i) => pessoa(k, PATIO + dx, z, { e: encolhe > 0.5 ? 'sad' : 'medo', blink: false, look: -1, ...MAOS, aceno: 10 * encolhe, lean: 3 * encolhe }, L));
  } else if (t < 85.60) {
    // ——— 38 · "depois sai da Judeia pra Cesareia como quem tenta fugir do próprio vexame": na estrada à beira-mar, Herodes anda depressa, cobrindo o rosto ———
    L = ambiente(AMB.manha); ESTRELAS.visible = false;
    const hx = ESTR - 3.5 + (t - 80.85) * 1.15;
    camMove(t, 80.85, 85.6, [hx - 0.6, 1.8, 6.4], [hx - 0.6, 1.6, 5.4], [hx - 0.6, 1.2, -2.0], [hx - 0.6, 1.2, -2.0], 42);
    const cobre = ease(t, 83.3, 83.8);
    pessoa('herodes', hx, 0.2, { e: cobre > 0.5 ? 'sad' : 'angry', blink: false, look: 1, rubor: 0.5 + 0.5 * cobre, ...passo(t, 7), ...(cobre > 0 ? { armR: 0.3, bendR: -0.3, ...ik(-1, lerp(214, 262, cobre), lerp(560, 300, cobre)), ...(cobre > 0.6 ? { maosRosto: [[292, 272, -1, 1.9]] } : {}) } : SOLTO) }, L);
    pessoa('p1', hx - 0.75, -0.6, { e: 'neutral', blink: B(2), look: 1, ...MAOS, ...passo(t, 7, 1) }, L);
    pessoa('p2', hx - 1.35, -1.0, { e: 'neutral', blink: B(3), look: 1, ...MAOS, ...passo(t, 7, 2) }, L);
  } else if (t < 89.30) {
    // ——— 39 · "no fim, fica aquela sensação estranha de que, quando tudo parece": a cela vazia ao amanhecer; as correntes abertas no chão ———
    L = ambiente(AMB.alva, AMB.manha, ease(t, 85.6, 89.3));
    glowB(CELA - 0.05, 0.12, PZ + 0.35, 1.6, 0.35 * ease(t, 85.8, 88.5));   // um raio de sol morno chega às correntes abertas
    camMove(t, 85.6, 89.3, [CELA + 0.3, 1.5, 3.4], [CELA + 0.1, 1.0, 1.4], [CELA, 0.4, PZ], [CELA, 0.3, PZ], 42);
    glowB(JANELA.x, JANELA.y, JANELA.z + 0.1, 1.8, 0.55);
    poe('g1', -SX, SZ); poe('g2', SX, SZ);
    const se = argolaUV(1, COLO.armR, COLO.bendR), sd = argolaUV(-1, COLO.armL, COLO.bendL);
    // só as correntes (os soldados já saíram): as pontas ficam soltas no chão, onde estavam os pulsos deles
    const B0 = V3(-SX + 0.25, 0.05, SZ + 0.3), B1 = V3(SX - 0.25, 0.05, SZ + 0.3);
    corrente(0, CHAO_ALG[0], B0, 1.6); corrente(1, CHAO_ALG[1], B1, 1.6); argola(0, CHAO_ALG[0], 0.3); argola(1, CHAO_ALG[1], -0.4);
  } else if (t < 92.30) {
    // ——— 40 · "trancado e acabado": o portão de ferro fechado, à noite, frio ———
    L = ambiente(AMB.noite);
    camMove(t, 89.3, 92.3, [PRISAO_X, 1.6, 6.6], [PRISAO_X, 1.6, 5.6], [PRISAO_X, 1.7, -4.0], [PRISAO_X, 1.7, -4.0], 42);
    lua(0.4, 0.75, 0.8);
    tochas(TOCHAS_RUA.slice(0, 2), 0.35);
  } else {
    // ——— 41 · "a vida ainda encontra uma porta que ninguém imaginava que ia abrir": a porta da casa de Maria se abre; Pedro entra e a igreja o rodeia, feliz ———
    L = ambiente(AMB.casa); ESTRELAS.visible = false;
    camMove(t, 92.3, 95.2, [CASA - 1.9, 1.55, 2.2], [CASA - 0.75, 1.65, 3.6], [CASA - 2.0, 1.2, -2.8], [CASA - 0.75, 1.1, -1.6], 52);
    lampada();
    PORTA_DENTRO.rotation.y = -1.55 * ease(t, 92.9, 93.6);
    const entra = ease(t, 93.6, 94.5);
    pessoa('pedro', lerp(PORTA_C.x, CASA - 0.75, entra), lerp(-4.05, -1.6, entra), { e: 'alegre', blink: false, look: 0.6, comCapa: true, ...SOLTO, ...(entra > 0 && entra < 1 ? passo(t, 7) : {}) }, mixc(quente(L, 0.1), '#9aa8d8', 0.35 * (1 - entra)));
    const GR = [['maria', CASA - 1.25, -3.1], ['rode', CASA - 0.1, -1.2], ['h1', CASA + 0.3, -2.5], ['c5', CASA - 0.35, -3.0]];   // ninguém entre a porta e o caminho de Pedro
    GR.forEach(([k, x, z], i) => { const up = ease(t, 93.55 + i * 0.07, 93.9 + i * 0.07);
      pessoa(k, x, z, { e: up > 0.3 ? 'alegre' : 'surprised', blink: false, look: x < CASA - 0.75 ? 1 : -1, armL: lerp(0.55, ALTO.armL, up), bendL: lerp(-2.75, ALTO.bendL, up), armR: lerp(0.55, ALTO.armR, up), bendR: lerp(-2.75, ALTO.bendR, up) }, quente(L, 0.1)); });
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
