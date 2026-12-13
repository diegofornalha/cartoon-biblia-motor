// 013 · A fornalha ardente — estilo Cartoon 3D. Sem texto, letras ou números. Deus (o quarto na fornalha) aparece só como LUZ.
// Sem sofrimento: os três entram no fogo e o fogo não os fere; os soldados só recuam do calor (ninguém morre em cena).
// Fogo sem pisca-pisca: as labaredas só balançam; o brilho sobe e desce devagar, uma vez.
// Linha do tempo = narração (013_fornalha-ardente.mp3); cada evento cai no segundo da palavra dele.
// Lugares: planície de Dura com a estátua (x = 0), terraço do palácio da Babilônia (x = 200), a fornalha por fora (x = 400),
// dentro da fornalha (x = 600).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 66.88;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), k).getHexString();

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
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
const encara = m => { m.rotation.set(0, Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z), 0); };
const textura = (cor, pinta, rep) => { const c = canvas(512, 512), g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 512, 512); pinta(g); const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t; };
const brilhoCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, `rgba(${r},${g2},${b},1)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };
const glowMat = (cv, o = 0) => new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false });
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

// ——— céu (segue a câmera) ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); gl_FragColor = vec4(mix(hor, top, pow(y, .55)),1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);

const chaoTx = textura('#d6bd84', g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 0.2);
{ const chao = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1000), toon('#ffffff', { map: chaoTx })); chao.rotation.x = -Math.PI / 2; scene.add(chao); }
function palmeira(x, z, h) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function morro(x, z, r, h, cor) { const m = add(scene, new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon(cor)), x, 0, z, 0); m.scale.y = h / r; return m; }
const tijolo = (cor, linha) => textura(cor, g => { g.strokeStyle = linha; g.lineWidth = 4; for (let r = 0; r < 16; r++) { g.beginPath(); g.moveTo(0, r * 32); g.lineTo(512, r * 32); g.stroke(); for (let c = 0; c < 8; c++) { const x = c * 64 + (r % 2) * 32; g.beginPath(); g.moveTo(x, r * 32); g.lineTo(x, r * 32 + 32); g.stroke(); } } }, 1);

// ——— PLANÍCIE DE DURA COM A ESTÁTUA DE OURO (x = 0) ———
const STZ = -12, PED = 1.6, ESC = 7;   // estátua: pedestal de 1,6 m e figura de 14 m (7 vezes uma pessoa)
{
  add(scene, new THREE.Mesh(box(5.4, PED, 3.2), toon('#e6d6b2')), 0, PED / 2, STZ, 0.05);
  add(scene, new THREE.Mesh(box(5.8, 0.3, 3.6), toon('#d8c49a')), 0, 0.15, STZ, 0.04);
  add(scene, new THREE.Mesh(box(5.5, 0.22, 3.3), toon('#c9a441')), 0, PED - 0.2, STZ, 0.03);
  for (const [x, z, r, h, c] of [[-40, -90, 40, 14, '#c8a874'], [30, -100, 50, 18, '#b89c6a'], [80, -80, 30, 10, '#c8ac78'], [-90, -70, 34, 12, '#bca070'],
    [-30, 90, 40, 12, '#c8a874'], [40, 100, 50, 16, '#b89c6a'], [-90, 80, 30, 10, '#bca070']]) morro(x, z, r, h, c);
  for (const [x, z, h] of [[-9, -9, 4.2], [-11, -4, 3.8], [9.5, -8, 4.4], [11.5, -3, 3.6], [-10, 6, 4.0], [10, 7, 4.2], [-6, 12, 3.8], [6, 13, 4.0]]) palmeira(x, z, h);
}
// ——— TERRAÇO DO PALÁCIO E A CIDADE DA BABILÔNIA (x = 200) ———
const PX = 200, TRX = PX + 1.2, TRZ = -2.8, ES = 0.4;
{
  const piso = textura('#e8dcc0', g => { g.strokeStyle = 'rgba(140,110,70,.4)'; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } }, 1); piso.repeat.set(4, 4);
  add(scene, new THREE.Mesh(box(16, 0.06, 14), toon('#ffffff', { map: piso })), PX, 0.03, 1, 0);
  // parapeito com faixa azul e dourada
  const par = textura('#e2c89a', g => { g.fillStyle = '#2a5ab0'; g.fillRect(0, 180, 512, 140); g.fillStyle = '#e6b84a'; g.fillRect(0, 160, 512, 20); g.fillRect(0, 320, 512, 20); for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(42 + i * 86, 250, 18, 0, 7); g.fill(); } }, 1); par.repeat.set(4, 1);
  add(scene, new THREE.Mesh(box(16, 1.1, 0.5), toon('#ffffff', { map: par })), PX, 0.55, -5.2, 0.04);
  for (let i = 0; i < 16; i++) add(scene, new THREE.Mesh(box(0.5, 0.45, 0.5), toon('#e2c89a')), PX - 7.5 + i, 1.3, -5.2, 0.03);
  for (const s of [-1, 1]) for (const z of [-4.4, -1.0]) {
    add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 5, 14), toon('#efe4c8')), PX + s * 4.4, 2.5, z, 0.04);
    add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.28, 0.4, 14), toon('#d8a83a')), PX + s * 4.4, 5.2, z, 0.03);
  }
  // estrado e trono de ouro
  add(scene, new THREE.Mesh(box(3.0, ES, 2.2), toon('#d8c49a')), TRX, ES / 2, TRZ - 0.3, 0.03);
  const ouro = toon('#f2c230'), ouroE = toon('#c9a441');
  add(scene, new THREE.Mesh(box(1.3, 0.36, 0.8), ouro), TRX, ES + 0.18, TRZ - 0.45, 0.03);
  add(scene, new THREE.Mesh(box(1.4, 2.1, 0.18), ouro), TRX, ES + 1.05, TRZ - 0.9, 0.03);
  add(scene, new THREE.Mesh(box(0.9, 1.1, 0.06), toon('#2a5ab0')), TRX, ES + 1.3, TRZ - 0.79, 0.02);
  for (const s of [-1, 1]) { add(scene, new THREE.Mesh(box(0.18, 0.34, 0.8), ouroE), TRX + s * 0.74, ES + 0.52, TRZ - 0.45, 0.02); add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), ouroE), TRX + s * 0.74, ES + 0.75, TRZ - 0.1, 0.02); }
  // a cidade lá embaixo: casas, a muralha azul com ameias, o portão e o zigurate
  const casa = textura('#e0c08a', g => { g.fillStyle = 'rgba(120,80,40,.25)'; for (let i = 0; i < 6; i++) g.fillRect(60 + i * 70, 200, 30, 40); }, 1);
  for (let i = 0; i < 46; i++) { const x = PX - 34 + rnd(i) * 68, z = -16 - rnd(i * 3) * 22, w = 2 + rnd(i * 5) * 3, h = 1.5 + rnd(i * 7) * 3;
    add(scene, new THREE.Mesh(box(w, h, w), toon(['#e6cc98', '#dcb884', '#eed8a8', '#d4ac78'][i % 4], { map: casa })), x, h / 2 - 1.2, z, 0.04); }
  const muro = textura('#2a5ab0', g => { g.fillStyle = '#e6b84a'; g.fillRect(0, 40, 512, 18); g.fillRect(0, 440, 512, 18); for (let i = 0; i < 5; i++) { g.fillStyle = '#f2d890'; g.beginPath(); g.ellipse(50 + i * 104, 250, 34, 20, 0, 0, 7); g.fill(); g.fillRect(30 + i * 104, 262, 8, 30); g.fillRect(64 + i * 104, 262, 8, 30); } }, 1); muro.repeat.set(5, 1);
  add(scene, new THREE.Mesh(box(90, 7, 2), toon('#ffffff', { map: muro })), PX, 2.0, -42, 0.06);
  for (let i = 0; i < 45; i++) add(scene, new THREE.Mesh(box(1.0, 1.0, 2), toon('#2a5ab0')), PX - 44 + i * 2, 6.0, -42, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(4, 12, 4), toon('#2a5ab0', { map: muro })), PX + s * 5, 4.5, -41.5, 0.06);
  add(scene, new THREE.Mesh(box(4.4, 6, 0.5), toon('#3a2a1a')), PX, 1.5, -40.8, 0);
  for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(box(22 - i * 4, 4, 22 - i * 4), toon(['#d8b884', '#cfae78', '#d8b884', '#cfae78', '#e6c890'][i])), PX + 12, 2 + i * 4, -62, 0.08);
  add(scene, new THREE.Mesh(box(3, 3, 3), toon('#2a5ab0')), PX + 12, 21.5, -62, 0.06);
  for (const [x, z] of [[-14, -22], [-20, -30], [18, -24], [24, -33]]) palmeira(PX + x, z, 4.5);
  // jardins nos terraços (verde caindo)
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(new THREE.SphereGeometry(1.4, 12, 8), toon('#5a9a3e')), PX - 16 + i * 1.6, 5.2, -24, 0.04).scale.y = 0.5;
  add(scene, new THREE.Mesh(box(11, 5, 5), toon('#e6cc98')), PX - 12, 2.5, -26, 0.05);
}
// ——— A FORNALHA (x = 400) ———
const FX = 400, FZ = -6, FW = 7.0, FH = 5.4, FD = 5.0, BW = 2.8, BH = 2.9, FRENTE = FZ + FD / 2;   // boca: 2,8 x 2,9 m
const BRASAS = new THREE.Group(); scene.add(BRASAS);
{
  const tj = tijolo('#b8623a', 'rgba(70,30,20,.55)'); tj.repeat.set(2, 2);
  const tjm = toon('#ffffff', { map: tj });
  const lado = (FW - BW) / 2;
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(lado, FH, 0.8), tjm), FX + s * (BW / 2 + lado / 2), FH / 2, FRENTE - 0.4, 0.05);
  add(scene, new THREE.Mesh(box(BW + 0.02, FH - BH, 0.8), tjm), FX, BH + (FH - BH) / 2, FRENTE - 0.4, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.8, FH, FD), tjm), FX + s * (FW / 2 - 0.4), FH / 2, FZ, 0.05);
  add(scene, new THREE.Mesh(box(FW, FH, 0.8), tjm), FX, FH / 2, FZ - FD / 2 + 0.4, 0.05);
  add(scene, new THREE.Mesh(box(FW + 0.4, 0.5, FD + 0.4), toon('#8a4a2a')), FX, FH + 0.25, FZ, 0.05);
  const domo = add(scene, new THREE.Mesh(new THREE.SphereGeometry(3.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), tjm), FX, FH + 0.5, FZ, 0.05); domo.scale.set(1, 0.55, 0.75);
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.85, 2.6, 16), tjm), FX, FH + 2.6, FZ - 0.4, 0.05);
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.3, 16), toon('#8a4a2a')), FX, FH + 3.9, FZ - 0.4, 0.04);
  // arco da boca (contorno escuro)
  add(scene, new THREE.Mesh(box(BW + 0.5, 0.35, 0.9), toon('#7a3a22')), FX, BH + 0.1, FRENTE - 0.4, 0.04);
  // interior: fundo e chão incandescentes
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(FW - 1.6, FH - 0.2), new THREE.MeshBasicMaterial({ color: '#ff9a3a' })), FX, FH / 2, FZ - FD / 2 + 0.81, 0);
  const brasaTx = textura('#ff7a2a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = rnd(i) > .5 ? '#ffd060' : '#c8401a'; g.beginPath(); g.ellipse(rnd(i * 3) * 512, rnd(i * 5) * 512, 10 + rnd(i) * 14, 6 + rnd(i * 2) * 8, 0, 0, 7); g.fill(); } }, 1);
  const ch = new THREE.Mesh(new THREE.PlaneGeometry(FW - 1.6, FD - 0.8), new THREE.MeshBasicMaterial({ map: brasaTx })); ch.rotation.x = -Math.PI / 2; add(BRASAS, ch, FX, 0.03, FZ + 0.4, 0);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(new THREE.PlaneGeometry(FD - 1.6, FH - 0.2), new THREE.MeshBasicMaterial({ color: '#ff8a32' })), FX + s * (FW / 2 - 0.81), FH / 2, FZ, 0).rotation.y = -s * Math.PI / 2;
  // pátio de pedra, lenha empilhada e muro do palácio ao fundo
  const pt = textura('#d8c8a4', g => { g.strokeStyle = 'rgba(120,100,70,.4)'; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } }, 1); pt.repeat.set(5, 5);
  add(scene, new THREE.Mesh(box(30, 0.06, 26), toon('#ffffff', { map: pt })), FX, 0.03, 0, 0);
  for (let i = 0; i < 9; i++) { const l = add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.6, 8), toon(i % 2 ? '#8a5a30' : '#7a4a28')), FX + 5.2 + (i % 3) * 0.3, 0.16 + Math.floor(i / 3) * 0.27, FRENTE + 0.6 + (i % 3) * 0.3, 0.02); l.rotation.x = Math.PI / 2; }
  const muro = textura('#e2c89a', g => { g.fillStyle = '#2a5ab0'; g.fillRect(0, 380, 512, 60); g.fillStyle = '#e6b84a'; g.fillRect(0, 370, 512, 10); }, 1); muro.repeat.set(4, 1);
  add(scene, new THREE.Mesh(box(40, 8, 0.8), toon('#ffffff', { map: muro })), FX, 4, -14, 0.05);
  for (const x of [-10, 10, -14, 14]) palmeira(FX + x, -11, 4.4);
}
// banco do rei (de onde ele olha a fornalha)
const RBX = FX - 3.6, RBZ = 1.6, BANCO = new THREE.Group(); scene.add(BANCO);
add(BANCO, new THREE.Mesh(box(1.2, 0.45, 0.7), toon('#f2c230')), RBX, 0.22, RBZ - 0.25, 0.03);
add(BANCO, new THREE.Mesh(box(1.2, 1.4, 0.14), toon('#f2c230')), RBX, 0.7, RBZ - 0.6, 0.03);
// ——— DENTRO DA FORNALHA (x = 600) ———
const DX = 600;
{
  const tj = tijolo('#e8783a', 'rgba(150,40,20,.55)'); tj.repeat.set(3, 2);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(16, 9), new THREE.MeshBasicMaterial({ map: tj })), DX, 4.5, -3.4, 0);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(new THREE.PlaneGeometry(14, 9), new THREE.MeshBasicMaterial({ map: tj })), DX + s * 5.5, 4.5, 2, 0).rotation.y = -s * Math.PI / 2;
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(16, 14), new THREE.MeshBasicMaterial({ color: '#c8501e' })), DX, 6.5, 2, 0).rotation.x = Math.PI / 2;
  const brasaTx = textura('#ff8a2a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = rnd(i) > .5 ? '#ffd060' : '#d8501a'; g.beginPath(); g.ellipse(rnd(i * 3) * 512, rnd(i * 5) * 512, 10 + rnd(i) * 14, 6 + rnd(i * 2) * 8, 0, 0, 7); g.fill(); } }, 1); brasaTx.repeat.set(3, 3);
  const ch = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), new THREE.MeshBasicMaterial({ map: brasaTx })); ch.rotation.x = -Math.PI / 2; add(scene, ch, DX, 0.02, 2, 0);
}

// ——— fogo: labaredas de desenho (contorno ameixa) que só balançam ———
const chamaCv = (() => { const c = canvas(256, 384), g = c.getContext('2d'); g.lineJoin = 'round';
  const gota = (cx, by, w, h, cor, lw) => { g.beginPath(); g.moveTo(cx, by - h); g.bezierCurveTo(cx + w * 0.9, by - h * 0.55, cx + w, by - h * 0.12, cx, by); g.bezierCurveTo(cx - w, by - h * 0.12, cx - w * 0.9, by - h * 0.55, cx, by - h); g.closePath(); g.fillStyle = cor; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
  gota(128, 372, 118, 360, '#ff7a22', 12); gota(128, 366, 78, 250, '#ffb030', 0); gota(128, 360, 44, 150, '#fff0a0', 0);
  return c; })();
const chamaTx = tex(chamaCv);
const chGeo = new THREE.PlaneGeometry(1, 1.5); chGeo.translate(0, 0.75, 0);
const mkChama = () => { const m = new THREE.Mesh(chGeo, new THREE.MeshBasicMaterial({ map: chamaTx, transparent: true, alphaTest: 0.02, depthWrite: false, side: THREE.DoubleSide })); scene.add(m); return m; };
const CHAMAS = Array.from({ length: 40 }, mkChama);
let nCh = 0;
function chama(t, x, y, z, s, i, ro = 0) { const m = CHAMAS[nCh++]; if (!m) return; m.visible = true; m.position.set(x, y, z); encara(m); m.renderOrder = ro;
  const w = 1 + Math.sin(t * 4.2 + i * 1.9) * 0.08; m.scale.set(s * (2 - w), s * w, 1); m.rotation.z = Math.sin(t * 2.6 + i) * 0.07; }
const GLOW = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 150, 50))); scene.add(m); return m; });
function brilho(i, x, y, z, s, o) { const m = GLOW[i]; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }
// fogo da fornalha por fora: f = 0..1 (tamanho); as chamas enchem a boca e saem pela chaminé
function fogoFornalha(t, f, fr = 1) {
  const n = 7;
  for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) / ((n - 1) / 2); chama(t, FX + u * 1.15, 0.0, FRENTE - 1.4 - Math.abs(u) * 0.3, (0.9 + 0.9 * f) * (1 - Math.abs(u) * 0.25), i); }
  for (let i = 0; i < 5; i++) { const u = (i - 2) / 2; chama(t, FX + u * 0.95, 0.0, FRENTE - 0.95, (0.45 + 1.1 * f) * fr * (1 - Math.abs(u) * 0.2), i + 10, 2); }
  if (f > 0.55) for (let i = 0; i < 3; i++) chama(t, FX + (i - 1) * 0.35, FH + 3.9, FZ - 0.4, (f - 0.55) * 2.0 * (i === 1 ? 1.0 : 0.7), i + 20);
  brilho(0, FX, 1.4, FRENTE - 2.2, 4.5 + 2.5 * f, 0.35 + 0.25 * f);
}
// fumaça cinza da chaminé (sobe devagar)
const fumCv = (() => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(120,110,110,.8)'); gr.addColorStop(0.6, 'rgba(140,130,130,.45)'); gr.addColorStop(1, 'rgba(150,140,140,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; })();
const FUMACA = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(fumCv), transparent: true, opacity: 0, depthWrite: false })); scene.add(m); return m; });
function fumaca(t, o = 1) { FUMACA.forEach((m, i) => { const k = (t * 0.22 + i / 8) % 1; m.visible = true; m.position.set(FX + Math.sin(k * 3 + i) * 0.5 + k * 1.5, FH + 4.4 + k * 6, FZ - 0.4); m.quaternion.copy(cam.quaternion); m.scale.setScalar(1.2 + k * 2.5); m.material.opacity = o * 0.7 * Math.sin(Math.PI * k); }); }

// ——— a luz (Deus só como luz) ———
const raiosCv = (() => { const c = canvas(512, 512), g = c.getContext('2d');
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; g.save(); g.translate(256, 256); g.rotate(a); const gr = g.createLinearGradient(0, 0, 250, 0); gr.addColorStop(0, 'rgba(255,236,170,.7)'); gr.addColorStop(1, 'rgba(255,236,170,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(250, -22); g.lineTo(250, 22); g.closePath(); g.fill(); g.restore(); }
  return c; })();
const LUZ = { halo: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 150))), nucleo: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 255, 235))), raios: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(raiosCv)) };
Object.values(LUZ).forEach(m => scene.add(m));
function luz(t, x, y, z, s, o) {
  for (const [k, f, a] of [['raios', 1.7, 0.4], ['halo', 1.2, 0.75], ['nucleo', 0.45, 1.0]]) {
    const m = LUZ[k]; m.visible = o > 0; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); if (k === 'raios') m.rotateZ(t * 0.12); m.scale.setScalar(s * f); m.material.opacity = o * a;
  }
}
// a quarta figura: só luz, em forma de pessoa, sem rosto
const quartoCv = (() => { const c = canvas(400, 500), g = c.getContext('2d');
  g.shadowColor = 'rgba(255,240,170,1)'; g.shadowBlur = 40;
  const gr = g.createLinearGradient(0, 60, 0, 480); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#fff2c0'); g.fillStyle = gr;
  g.beginPath(); g.ellipse(200, 140, 66, 70, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(140, 210); g.quadraticCurveTo(200, 196, 260, 210); g.lineTo(300, 470); g.quadraticCurveTo(200, 486, 100, 470); g.closePath(); g.fill();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(200 + s * 56, 220); g.quadraticCurveTo(200 + s * 120, 300, 200 + s * 112, 360); g.lineTo(200 + s * 86, 362); g.lineTo(200 + s * 60, 260); g.closePath(); g.fill(); }
  g.shadowBlur = 0; g.globalCompositeOperation = 'source-atop'; const g2 = g.createRadialGradient(200, 260, 20, 200, 260, 260); g2.addColorStop(0, 'rgba(255,255,255,0)'); g2.addColorStop(1, 'rgba(255,200,80,.55)'); g.fillStyle = g2; g.fillRect(0, 0, 400, 500);
  return c; })();
const qGeo = new THREE.PlaneGeometry(1.6, 2.0); qGeo.translate(0, 1.0, 0);
const QUARTO = new THREE.Mesh(qGeo, new THREE.MeshBasicMaterial({ map: tex(quartoCv), transparent: true, opacity: 0, depthWrite: false })); QUARTO.renderOrder = 3; scene.add(QUARTO);
const QHALO = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 240, 190))); scene.add(QHALO);
function quarto(x, z, o, s = 1, y = 0, pp = {}) { // a quarta figura: cartão de luz (toon2 D.luz), do tamanho dos três, sem rosto
  if (o <= 0) return;
  pessoa('luz', x, z, { look: 0, armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3, ...pp }, '#ffffff', y, s, o);
  cards.luz.m.renderOrder = 3;
  QHALO.visible = true; QHALO.position.set(x, y + 1.15 * s, z - 0.1); QHALO.quaternion.copy(cam.quaternion); QHALO.scale.setScalar(2.4 * s); QHALO.material.opacity = 0.3 * o;
}

// ——— personagens ———
const ELENCO = {
  rei: { pele: '#d9a47a', manto: '#b8323a', barra: '#f2c230', faixa: '#f2c230', coroa: '#f2c230', capa: '#6a2a7a', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  sad: { pele: '#c99a72', manto: '#2f6ac8', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto' },
  mes: { pele: '#d9a87e', manto: '#3a9a4a', faixa: '#f2c230', cabelo: '#4a2c1a', estilo: 'curto' },
  abd: { pele: '#b98a62', manto: '#8a3ab0', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto' },
  estatua: { pele: '#f2c230', manto: '#e6b02a', barra: '#ffd84a', faixa: '#c99a2a', coroa: '#ffd84a', cabelo: '#d8a020', estilo: 'curto', barba: '#d8a020' },
  luz: { luz: true, pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  conselheiro: { pele: '#e2b98f', manto: '#5e7fa8', barra: '#e6d3b0', turbante: '#e6d3b0', turbante2: '#c9a441', cabelo: '#e8e4dc', estilo: 'curto', barba: '#e8e4dc' },
};
const HD = { rei: 2, sad: 2, mes: 2, abd: 2, estatua: 2, conselheiro: 1, luz: 1 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
function pessoa(k, x, z, p, luzc, y = 0, s = 1, op = 1) {
  const c = cards[k]; c.m.visible = op > 0.01; c.m.position.set(x, y, z); c.m.scale.setScalar(s); c.m.material.opacity = op;
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const ERGUE = { armL: 2.5, bendL: 0.3, armR: 2.5, bendR: 0.3 };
const CRUZA = { armL: 0.45, bendL: -2.55, armR: 0.45, bendR: -2.55 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const SEILA = { armL: 1.25, bendL: -0.9, armR: 1.25, bendR: -0.9 };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const PRESO = { amarrado: 1, armL: 0.1, bendL: 0.05, armR: 0.1, bendR: 0.05 };

// figurantes com desenhos prontos (meia resolução)
const mkTx = (p, D) => { const cv = canvas(400, 500), g = cv.getContext('2d'); g.scale(0.5, 0.5); g.translate(100, 0); drawRobed(g, p, D); return tex(cv); };
const mkCard = () => { const geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return m; };
function figurante(m, x, z, map, luzc, y = 0, s = 1) { m.visible = true; m.position.set(x, y, z); m.scale.setScalar(s); m.material.map = map; m.material.needsUpdate = true; m.material.color.set(luzc); encara(m); }
const PELES = ['#d9a87e', '#c99a72', '#b98a62', '#e2b98f', '#a87850'];
const CAB = ['#2a1d16', '#3a2418', '#1e1612', '#6b4a30', '#4a3020'];
const ROUPA_POVO = ['#a8885a', '#8a6a4a', '#b89a6a', '#9a7a6a', '#7a6a5a', '#c0a070', '#a07a5a', '#8a7a62'];
// o povo na planície (roupas em tons de terra, para os três aparecerem)
const POVO = Array.from({ length: 12 }, (_, i) => {
  const mulher = i % 3 === 0;
  const D = { pele: PELES[i % 5], manto: ROUPA_POVO[i % 8], barra: i % 2 ? '#e6d3b0' : null, cabelo: CAB[i % 5], estilo: 'curto', barba: !mulher && i % 2 ? CAB[(i + 1) % 5] : null, capuz: mulher ? ['#e6d3b0', '#c98a6a', '#b8a888'][i % 3] : null, turbante: !mulher && i % 4 === 2 ? '#e6d3b0' : null, cilios: mulher };
  const lk = (rnd(i) - 0.5) * 1.2, ld = i % 2 ? 1 : -1;
  return { pe: mkTx({ e: 'neutral', look: lk }, D), curva: mkTx({ e: 'sereno', look: 0, sentado: true, lean: ld * 22, aceno: 55, ...ORA }, D) };
});
const POVO_POS = [];
for (const [z, gap] of [[-5.6, 2.0], [-4.2, 2.0], [-2.5, 1.85], [-1.0, 0], [0.4, 0], [1.8, 0]]) {
  for (let i = 0; i < 10; i++) { const x = -5.4 + i * 1.2 + (rnd(i * 3 + z) - 0.5) * 0.3; if (Math.abs(x) < gap) continue; POVO_POS.push([x, z + (rnd(i + z * 7) - 0.5) * 0.3]); }
}
const POVO_M = POVO_POS.map(() => mkCard());
const TRES0 = [[1.0, -2.5], [0, -2.5], [-1.0, -2.5]];   // os três no meio do povo
// músicos
const MUS_D = [{ pele: '#c99a72', manto: '#c0402a', barra: '#f2c230', turbante: '#f2c230', turbante2: '#c0402a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  { pele: '#e2b98f', manto: '#2a8a9a', barra: '#f2e6c8', turbante: '#f2e6c8', turbante2: '#2a8a9a', cabelo: '#3a2418', estilo: 'curto' }];
const MUS = [
  { para: mkTx({ e: 'neutral', look: 0.3, armR: 0.3, bendR: -0.3 }, MUS_D[0]), toca: [mkTx({ e: 'focus', look: 0, shofar: true, sopra: 1 }, MUS_D[0]), mkTx({ e: 'focus', look: 0, shofar: true, sopra: 0.75 }, MUS_D[0])] },
  { para: mkTx({ e: 'neutral', look: -0.3, lira: true, armL: 0.6, bendL: -1.4, armR: 0.3, bendR: -0.4 }, MUS_D[1]), toca: [mkTx({ e: 'happy', look: 0, lira: true, armL: 0.6, bendL: -1.4, armR: 0.65, bendR: -1.9 }, MUS_D[1]), mkTx({ e: 'happy', look: 0, lira: true, armL: 0.6, bendL: -1.4, armR: 0.45, bendR: -2.2 }, MUS_D[1])] },
];
const MUS_POS = [[-1.9, 3.6], [-0.9, 3.8]];
const MUS_M = MUS_POS.map(() => mkCard());
// soldados da Babilônia: couraça, capacete com penacho, lança
const SOLD = Array.from({ length: 4 }, (_, i) => {
  const D = { pele: PELES[(i + 2) % 5], manto: ['#2a4a8a', '#3a3a6a'][i % 2], armadura: '#b08a4a', capacete: '#b8924e', penacho: ['#2a5ab0', '#c0402a'][i % 2], cabelo: CAB[i % 5], estilo: 'curto', barba: CAB[(i + 1) % 5] };
  const LAN = { lanca: 0.05, armR: 0.35, bendR: -0.9 };
  return { firme: mkTx({ e: 'focus', look: 0, ...LAN }, D), anda: [0, 1, 2, 3].map(f => mkTx({ e: 'focus', look: 0.5, walk: f * Math.PI / 2, ...LAN }, D)),
    calor: mkTx({ e: 'surprised', look: 0, suor: true, lean: i % 2 ? 6 : -6, ...LAN, armL: 1.9, bendL: -2.0 }, D),
    empD: mkTx({ e: 'focus', look: 0.8, suor: true, armR: 1.2, bendR: -0.6, armL: -0.5, bendL: -0.6 }, D), empE: mkTx({ e: 'focus', look: -0.8, suor: true, armL: 1.2, bendL: -0.6, armR: -0.5, bendR: -0.6 }, D),
    recua: mkTx({ e: 'surprised', look: -0.6, suor: true, lean: -9, armL: 0.3, bendL: -0.3, armR: 1.75, bendR: -2.35 }, D),
    cansado: mkTx({ e: 'tired', look: 0.6, suor: true, armL: 0.3, bendL: -0.3, ...LAN }, D) };
});
const SOLD_M = [0, 1, 2, 3].map(() => mkCard());
const sold = (i, x, z, map, L, s = 1) => figurante(SOLD_M[i], x, z, map, L, 0, s);
// a corte do rei (para o final)
const CORTE_D = [{ pele: '#c99a72', manto: '#7a5a9a', barra: '#e6d3b0', turbante: '#c9a46a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  { pele: '#d9a87e', manto: '#4a7a6a', barra: '#d8a83a', cabelo: '#6b4a30', estilo: 'curto', barba: '#6b4a30' }];
const CORTE = CORTE_D.map((D, i) => ({ espanto: mkTx({ e: 'surprised', look: i ? -0.5 : 0.5, ...MAOS }, D), quieto: mkTx({ e: 'surprised', look: i ? -0.6 : 0.6, armL: 0.25, bendL: -0.2, armR: 0.25, bendR: -0.2 }, D),
  curva: mkTx({ e: 'sereno', look: 0, sentado: true, lean: i ? 14 : -14, ...ORA }, D) }));
const CORTE_M = [0, 1].map(() => mkCard());

// ——— câmera ———
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a));
  cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k));
  cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k), lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1, l0, l1 || l0, fov]);
// posições
const REI_T = [PX + 0.2, -1.6];                    // o rei em pé no terraço
const TRES_P = [[PX - 2.2, -0.6], [PX - 1.3, -0.6], [PX - 0.4, -0.6]];  // os três diante do trono
const BOCA = [[FX - 0.85, FRENTE + 1.3], [FX, FRENTE + 1.3], [FX + 0.85, FRENTE + 1.3]];   // diante da boca da fornalha
const DENTRO = z => [[FX - 0.85, z], [FX, z], [FX + 0.85, z]];
// 1 · a Babilônia; o rei; a estátua gigante; o decreto; a música
P(0, 2.64, [PX + 0.5, 9.5, 9], [PX + 0.3, 6.5, 5], [PX + 2, 2.5, -40], [PX + 2, 3.2, -40], 50);
P(2.64, 4.88, [REI_T[0] + 0.1, 1.5, REI_T[1] + 3.6], [REI_T[0] + 0.1, 1.5, REI_T[1] + 3.3], [REI_T[0], 1.3, REI_T[1]], null, 42);
P(4.88, 6.56, [2.0, 0.9, 8.5], [0.8, 1.3, 9.5], [-1.2, 3.0, STZ], [0, 8.2, STZ], 54);
P(6.56, 9.6, [4.2, 1.7, 7.8], [4.0, 1.8, 8.2], [0.6, 3.8, -6], [0.4, 4.2, -6], 52);
P(9.6, 11.28, [-0.6, 2.3, 8.8], [-0.5, 2.4, 8.4], [-0.6, 1.0, -2.5], null, 48);
// 2 · todo mundo curvado e os três em pé (visto do lado da estátua); "não, para, a gente não vai"
P(11.28, 14.08, [0.6, 3.6, -10.2], [0.2, 2.6, -8.0], [0, 0.9, -2.0], [0, 1.0, -2.3], 44);
P(14.08, 18.0, [0, 1.55, -9.0], [0, 1.55, -8.6], [0, 1.2, -2.5], null, 42);
// 3 · a fornalha (o que eles arriscam)
P(18.0, 20.44, [FX + 0.8, 2.2, 11], [FX + 0.4, 2.1, 9.5], [FX, 2.9, FZ], null, 50);
// 4 · diante do rei; a chance; a resposta
P(20.44, 22.88, [PX - 0.4, 2.0, 8.6], [PX - 0.4, 1.95, 8.2], [PX - 0.4, 1.2, -1.4], null, 50);
P(22.88, 25.64, [TRX, 1.5, TRZ + 3.4], [TRX, 1.5, TRZ + 3.1], [TRX, 1.4, TRZ], null, 42);
P(25.64, 28.12, [TRES_P[1][0], 1.5, 5.6], [TRES_P[1][0], 1.5, 5.3], [TRES_P[1][0], 1.15, -0.6], null, 40);
P(28.12, 31.12, [TRES_P[1][0], 1.55, 5.0], [TRES_P[1][0], 1.7, 5.3], [TRES_P[1][0], 1.35, -0.6], [TRES_P[1][0], 1.6, -0.6], 42);
// 5 · o rei surta; a fornalha no máximo; amarrados e levados
P(31.12, 33.04, [TRX + 0.1, 1.85, TRZ + 3.4], [TRX + 0.1, 1.85, TRZ + 3.1], [TRX, 1.6, TRZ + 0.35], null, 42);
P(33.04, 34.72, [FX + 0.6, 2.4, 9.5], [FX + 0.4, 2.6, 11.0], [FX, 3.2, FZ], [FX, 3.6, FZ], 52);
P(34.72, 36.53, [FX - 3.0, 1.6, 7.6], [FX - 2.2, 1.6, 7.6], [FX - 3.0, 1.15, 0.3], [FX - 2.2, 1.15, 0.3], 46);
// 6 · na boca da fornalha; empurrados para dentro; os soldados recuam
P(36.53, 39.56, [FX, 1.7, 4.6], [FX, 1.7, 4.2], [FX, 1.5, FRENTE], null, 44);
P(39.56, 42.72, [FX + 1.2, 1.7, 6.0], [FX + 1.3, 1.7, 6.4], [FX - 0.1, 1.3, FRENTE], [FX - 0.1, 1.3, FRENTE + 0.4], 48);
// 7 · o rei olha; "não eram três?"
P(42.72, 46.8, [RBX - 0.1, 1.3, RBZ + 3.2], [RBX - 0.1, 1.3, RBZ + 2.9], [RBX + 0.05, 1.05, RBZ], null, 42);
P(46.8, 48.13, [FX - 2.6, 1.7, 8.7], [FX - 2.6, 1.7, 8.3], [FX - 0.6, 1.6, -1], null, 48);
// 8 · dentro do fogo: soltos, andando, e um quarto, só de luz
P(48.13, 51.41, [DX + 0.05, 1.5, 8.6], [DX + 0.15, 1.45, 8.2], [DX + 0.05, 1.2, -0.4], [DX + 0.15, 1.2, -0.4], 48);
P(51.41, 52.64, [DX + 0.45, 1.5, 8.4], [DX + 0.45, 1.5, 8.1], [DX + 0.45, 1.25, 0], null, 48);
P(52.64, 54.67, [DX + 0.95, 1.45, 2.6], [DX + 0.95, 1.45, 2.35], [DX + 0.9, 1.35, 0], null, 42);
// 9 · saem; o silêncio; o rei se curva; o final
P(54.67, 58.24, [FX - 1.2, 1.8, 8.8], [FX - 1.2, 1.8, 8.4], [FX - 0.8, 1.3, -0.5], null, 50);
P(58.24, 61.96, [FX - 0.8, 2.4, 9.4], [FX - 0.8, 2.2, 8.6], [FX - 0.7, 1.0, 0], null, 50);
P(61.96, 65.28, [FX - 1.1, 1.8, 9.4], [FX - 1.0, 1.9, 9.7], [FX - 0.9, 1.6, 0], [FX - 0.8, 2.1, 0], 56);
P(65.28, DUR, [FX, 1.5, 5.6], [FX, 1.55, 6.4], [FX, 1.35, 0.6], [FX, 1.45, 0.6], 44);

const AMB = {
  dia: { top: '#3a86e0', hor: '#f2e2c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },
  fogo: { top: '#4a68b8', hor: '#ffd0a0', hs: '#ffe6cc', hg: '#8a6048', hi: 2.3, kc: '#ffd0a0', ki: 2.1, luz: '#ffeedd' },
  dentro: { top: '#c8501e', hor: '#ff9a3a', hs: '#ffd8b0', hg: '#c8601e', hi: 2.4, kc: '#ffc890', ki: 2.0, luz: '#fff2e4' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki;
  return a.luz;
}
// o fogo da fornalha por fora ao longo do tempo: médio, sobe no "esquentar…máximo", fica no máximo, baixa quando eles saem
const fogoF = t => t < 33.2 ? 0.35 : t < 55.5 ? lerp(0.35, 1, ease(t, 33.2, 34.4)) : lerp(1, 0.45, ease(t, 55.5, 58.0));

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  ceu.position.copy(cam.position);
  const lugar = t >= 48.13 && t < 54.67 ? 'dentro' : (t >= 18 && t < 20.44) || (t >= 33.04 && t < 48.13) || t >= 54.67 ? 'fogo' : 'dia';
  const L = ambiente(AMB[lugar]);
  const LQ = lugar === 'fogo' ? '#ffe8d4' : L;   // luz quente do fogo nos rostos
  const chave = (t >= 11.28 && t < 18.0) || (t >= 31.12 && t < 33.04) || (t >= 44.5 && t < 48.13) || t >= 58.24;
  const B = s => !chave && blinkAt(t, s);
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const a of [POVO_M, MUS_M, SOLD_M, CORTE_M, CHAMAS, GLOW, FUMACA]) a.forEach(m => m.visible = false);
  Object.values(LUZ).forEach(m => m.visible = false); QUARTO.visible = false; QHALO.visible = false; nCh = 0; BANCO.visible = t >= 42.72 && t < 46.8;
  const tres = (pos, pick, cor = L, extra = {}) => ['sad', 'mes', 'abd'].forEach((k, i) => { const r = pick(i, k); if (!r) return; const [x, z] = pos[i]; pessoa(k, x, z, { blink: B(11 + i), look: 0, ...r }, cor, r.y || 0, 1, r.op ?? 1); });
  const estatua = (cor) => pessoa('estatua', 0, STZ, { e: 'focus', blink: false, look: 0, armL: 0.25, bendL: -0.15, armR: 0.25, bendR: -0.15 }, cor, PED, ESC);
  const povo = (pick, cor = L) => POVO_POS.forEach(([x, z], i) => figurante(POVO_M[i], x, z, pick(POVO[i % 12], i, x, z), cor));
  const fornalhaViva = (fr = 1) => { fogoFornalha(t, fogoF(t), fr); fumaca(t, 0.6); };

  if (t < 2.64) {
    // ——— 1 · a Babilônia vista do terraço do palácio ———
  } else if (t < 4.88) {
    // "o rei Nabucodonosor": coroa, capa; "inventou de levantar": ergue os braços, todo animado
    const sobe = t >= 4.48, ideia = t >= 3.92 && !sobe;
    pessoa('rei', REI_T[0], REI_T[1], { e: sobe ? 'ri' : ideia ? 'happy' : 'focus', blink: B(1), look: 0, ...(sobe ? ERGUE : ideia ? { armL: 0.3, bendL: -0.3, armR: 1.6, bendR: -2.4 } : { armL: 0.6, bendL: -2.0, armR: 0.6, bendR: -2.0 }) }, L);
  } else if (t < 6.56) {
    // "estátua gigante": a figura de ouro sobre o pedestal; o rei pequeno ao lado (mesma profundidade)
    estatua(L);
    pessoa('rei', -3.7, STZ + 0.9, { e: 'happy', blink: B(1), look: 0.6, armL: 0.3, bendL: -0.3, armR: 2.2, bendR: 0.1 }, L);
  } else if (t < 9.6) {
    // "decretou": o rei fala para o povo; "ajoelhar": as mãos descem; "adorar": aponta a estátua
    estatua(L);
    povo((T, i, x, z) => t >= 8.24 + (1.8 - z) * 0.05 + Math.abs(x) * 0.015 ? T.curva : T.pe);
    tres(TRES0, () => ({ e: t >= 8.6 ? 'focus' : 'neutral', look: 0.4 }));
    const des = t >= 8.24 && t < 9.2, apo = t >= 9.2;
    pessoa('rei', 3.2, 4.2, { e: talk(t, 6.6, 9.6) ? 'talk' : 'focus', blink: B(1), look: -0.6,
      ...(apo ? { armL: 2.1, bendL: 0.1, armR: 0.3, bendR: -0.3 } : des ? { armL: 0.9 - Math.abs(Math.sin((t - 8.24) * 6)) * 0.35, bendL: -0.5, armR: 0.9 - Math.abs(Math.sin((t - 8.24) * 6)) * 0.35, bendR: -0.5 } : { armL: 0.3, bendL: -0.3, armR: 1.4, bendR: -0.9 }) }, L);
  } else if (t < 11.28) {
    // "música": os músicos tocam; "tocasse": o povo se curva, fileira por fileira (os três continuam em pé)
    estatua(L);
    const toca = t >= 9.92;
    MUS_POS.forEach(([x, z], i) => figurante(MUS_M[i], x, z, toca ? MUS[i].toca[Math.floor(t * 4) % 2] : MUS[i].para, L));
    povo(T => T.curva);
    tres(TRES0, () => ({ e: t >= 10.5 ? 'surprised' : 'neutral', look: 0 }));
  } else if (t < 14.08) {
    // ——— 2 · do lado da estátua: todos curvados; Sadraque, Mesaque e Abede-Nego em pé, cada um firma na sua palavra ———
    povo(T => T.curva);
    MUS_POS.forEach(([x, z], i) => figurante(MUS_M[i], x, z, MUS[i].toca[Math.floor(t * 4) % 2], L));
    const tw = [11.68, 12.64, 13.28];
    tres(TRES0, i => t >= tw[i] ? { e: 'focus', ...CRUZA, look: 0 } : { e: 'surprised', look: i === 0 ? 0.6 : -0.6, ...SOLTO });
  } else if (t < 18.0) {
    // "não": balançam a cabeça; "para": mão erguida (pare); "a gente não vai": braços cruzados, firmes
    povo(T => T.curva);
    const nao = t >= 15.52 && t < 16.16 ? Math.sin((t - 15.52) * 14) : 0, para = t >= 16.16 && t < 16.52, vai = t >= 16.52;
    tres(TRES0, i => ({ e: talk(t, 15.52, 17.5) ? 'talk' : 'focus', look: nao, lean: nao * 2,
      ...(vai ? CRUZA : para ? { armL: 0.3, bendL: -0.3, armR: 1.5, bendR: 1.3 } : nao ? SOLTO : CRUZA) }));
  } else if (t < 20.44) {
    // ——— 3 · a fornalha (o castigo): fogo médio, fumaça na chaminé ———
    fornalhaViva();
  } else if (t < 22.88) {
    // ——— 4 · levados ao rei: os soldados trazem os três até o trono ———
    const k = ease(t, 20.44, 21.6), anda = t < 21.55;
    pessoa('rei', TRX, TRZ - 0.25, { e: 'angry', blink: B(1), look: -0.8, sentado: true, armL: 0.35, bendL: -0.6, armR: 0.35, bendR: -0.6 }, L, ES - 0.02);
    tres(TRES_P.map(([x, z]) => [x - 0.4 + 0.4 * k, z]), i => ({ e: 'focus', look: 0.6, ...SOLTO, ...(anda ? passo(t, 7, i) : {}) }));
    sold(0, TRES_P[0][0] + 0.05 + 0.4 * k, -1.9, anda ? SOLD[0].anda[Math.floor(t * 6) % 4] : SOLD[0].firme, L);
    sold(1, TRX + 1.6, TRZ + 0.2, SOLD[1].firme, L);
  } else if (t < 25.64) {
    // "deu aquela chance": sentado, oferece com a mão aberta; "vai que vocês mudam de ideia": sobrancelha erguida, aponta a estátua lá longe
    const vai = t >= 23.76;
    pessoa('rei', TRX, TRZ - 0.25, { e: talk(t, 23.0, 25.3) ? 'talk' : vai ? 'confuso' : 'focus', blink: false, look: -0.5, sentado: true, armL: 0.35, bendL: -0.6,
      ...(vai ? { armR: 1.3, bendR: -1.0 + Math.sin(t * 5) * 0.15 } : { armR: 1.0, bendR: -0.7 }) }, L, ES - 0.02);
  } else if (t < 28.12) {
    // "falaram na lata": de frente para o rei; "não iam": balançam a cabeça juntos
    const nao = t >= 27.36 && t < 28.0 ? Math.sin((t - 27.36) * 14) : 0;
    tres(TRES_P, i => ({ e: talk(t, 26.0, 27.9) ? 'talk' : 'focus', look: nao || 0.5, ...CRUZA }));
  } else if (t < 31.12) {
    // "salvos": olham para cima e uma luz suave aparece atrás; "ou não": mãos no peito; "tanto fazia": sorriso calmo
    const sal = t >= 28.8, ou = t >= 29.44, tanto = t >= 29.84;
    tres(TRES_P, i => ({ e: tanto ? 'happy' : ou ? 'sereno' : sal ? 'disfarca' : 'focus', look: 0, blink: false, ...(ou ? ORA : SOLTO) }));
  } else if (t < 33.04) {
    // ——— 5 · "surtou": o rei em pé, grita, vermelho, punhos sacudindo; "mandou": aponta para a fornalha ———
    const surta = t >= 31.68, manda = t >= 32.8;
    pessoa('rei', TRX, TRZ + 0.35, { e: surta && talk(t, 32.5, 33.0) ? 'talk' : 'angry', blink: false, look: 0, rubor: 1.7 * ease(t, 31.5, 31.9),
      ...(surta ? { armL: 1.3 + Math.sin(t * 14) * 0.25, bendL: -1.6, armR: 1.65, bendR: 0.0 } : { armL: 0.6, bendL: -2.0, armR: 0.6, bendR: -2.0 }) }, L, ES);
  } else if (t < 34.72) {
    // "esquentar a fornalha no máximo": o fogo cresce de vez (sem piscar); os soldados recuam do calor
    fornalhaViva();
    const rec = ease(t, 34.1, 34.6);
    sold(0, FX - 2.6 - rec * 0.5, FRENTE + 1.6 + rec * 1.2, t >= 34.1 ? SOLD[0].calor : SOLD[0].firme, LQ);
    sold(1, FX + 2.6 + rec * 0.5, FRENTE + 1.6 + rec * 1.2, t >= 34.1 ? SOLD[1].calor : SOLD[1].firme, LQ);
  } else if (t < 36.53) {
    // "jogar os três lá dentro": amarrados, levados pelos soldados, calmos
    const k = (t - 34.72) / 1.81;
    tres([[FX - 4.4 + k * 1.1, 0.3], [FX - 3.5 + k * 1.1, 0.3], [FX - 2.6 + k * 1.1, 0.3]], i => ({ e: 'focus', look: 0.5, ...PRESO, ...passo(t, 6, i) }), LQ);
    sold(0, FX - 5.2 + k * 1.1, -0.5, SOLD[0].anda[Math.floor(t * 6) % 4], LQ);
    sold(1, FX - 2.0 + k * 1.1, -0.6, SOLD[1].anda[Math.floor(t * 6 + 2) % 4], LQ);
    fornalhaViva();
  } else if (t < 39.56) {
    // ——— 6 · na boca da fornalha: o fogo enorme atrás; os três calmos; os soldados suando, protegendo o rosto ———
    fornalhaViva();
    tres(BOCA, i => ({ e: t >= 37.88 ? 'sereno' : 'focus', look: 0, blink: false, ...PRESO }), LQ);
    sold(0, FX - 1.9, FRENTE + 2.0, t >= 37.88 ? SOLD[0].calor : SOLD[0].firme, LQ);
    sold(1, FX + 1.9, FRENTE + 2.0, t >= 37.88 ? SOLD[1].calor : SOLD[1].firme, LQ);
  } else if (t < 42.72) {
    // "empurraram": os soldados empurram; os três entram na boca e o fogo os envolve (sem ferir);
    // "morreram" não é mostrado: os soldados só recuam do calor, suando, e ficam longe
    fornalhaViva(0.45);
    const k = ease(t, 40.35, 42.6), entra = t >= 40.35;
    tres(BOCA.map(([x, z]) => [lerp(x, FX - 1.0 + (x - FX) * 0.6, k), lerp(z, FRENTE - 3.4, k)]), i => ({ e: 'sereno', look: 0, blink: false, ...PRESO, ...(entra ? passo(t, 6, i) : {}) }), LQ);
    const emp = t >= 39.9 && t < 40.9, rec = ease(t, 40.9, 41.9);
    const ps = (i, sd) => emp ? (sd < 0 ? SOLD[i].empD : SOLD[i].empE) : t >= 40.9 ? (t > 41.9 ? SOLD[i].cansado : SOLD[i].recua) : SOLD[i].calor;
    sold(0, FX - 1.6 + (emp ? ease(t, 39.9, 40.4) * 0.5 : 0) + rec * 0.15, FRENTE + 2.0 + rec * 0.6, ps(0, -1), LQ);
    sold(1, FX + 1.6 - (emp ? ease(t, 39.9, 40.4) * 0.5 : 0) - rec * 0.15, FRENTE + 2.0 + rec * 0.6, ps(1, 1), LQ);
  } else if (t < 46.8) {
    // ——— 7 · lá de fora, o rei sentado olha; "olha": vira para o fogo; "choque": olhos arregalados, mãos no rosto ———
    fornalhaViva();
    const olha = t >= 44.88, choque = t >= 45.84;
    pessoa('rei', RBX, RBZ - 0.2, { e: choque ? 'panico' : olha ? 'focus' : 'angry', blink: B(1), look: olha ? 0.8 : 0.2, sentado: true,
      ...(choque ? MAOS : { armL: 0.35, bendL: -0.6, armR: 0.35, bendR: -0.6 }) }, LQ, 0.05 + (choque ? 0.06 * ease(t, 45.84, 46.0) : 0));
  } else if (t < 48.13) {
    // "não eram três?": em pé, aponta para a boca da fornalha e pergunta ao conselheiro; lá dentro, quatro andando no fogo
    fornalhaViva(0.3);
    pessoa('rei', FX - 2.4, 2.0, { e: talk(t, 46.8, 47.9) ? 'talk' : 'surprised', blink: false, look: 0.6, armL: 0.3, bendL: -0.3, armR: 1.55, bendR: 0.0 }, LQ);
    figurante(CORTE_M[0], FX - 3.3, 1.4, CORTE[0].espanto, LQ);
    const w = Math.sin(t * 1.2) * 0.12;
    tres(DENTRO(FRENTE - 1.15).map(([x, z], i) => [FX - 1.0 + [0, 0.65, 1.95][i] + w, z]), i => ({ e: 'happy', look: 0, ...SOLTO, ...passo(t, 5, i) }), LQ);
    quarto(FX + 0.3 + w, FRENTE - 1.2, 1, 1, 0, passo(t, 5, 2));
  } else if (t < 54.67) {
    // ——— 8 · dentro do fogo: soltos, andando tranquilos; "quarta": a quarta figura, só de luz ———
    const back = [[-4.5, 0.6], [-3.2, 1.0], [-1.8, 0.8], [-0.4, 1.1], [1.0, 0.9], [2.4, 1.0], [3.8, 0.8], [5.0, 0.6]];
    back.forEach(([u, s], i) => chama(t, DX + u, 0, -2.6, s * 1.6, i));
    for (let i = 0; i < 6; i++) chama(t, DX - 4.0 + i * 1.6 + (i % 2) * 0.3, 0, -1.4, 0.7, i + 10);
    brilho(0, DX, 2.2, -2.8, 9, 0.35);
    if (t < 51.41) {
      const k = (t - 48.13) / 3.28, x0 = -0.75 + k * 0.5;
      for (let i = 0; i < 6; i++) chama(t, DX - 3.0 + i * 1.2, 0, 1.6, 0.28, i + 20, 2);
      tres([[DX - 0.9 + x0, 0], [DX + x0, 0.05], [DX + 0.9 + x0, 0]], i => ({ e: t >= 49.44 ? 'happy' : 'sereno', look: 0.3, ...SOLTO, ...passo(t, 5, i * 1.3) }), L);
      quarto(DX + 1.8 + x0, 0.05, ease(t, 48.72, 49.1), 1, 0, passo(t, 5, 4));
    } else if (t < 52.64) {
      // "inteiros": olham as mãos e as roupas, sem nada queimado, felizes
      tres([[DX - 0.95, 0], [DX, 0.1], [DX + 0.95, 0]], i => ({ e: t >= 51.92 ? 'happy' : 'surprised', look: 0, blink: false, ...MAOS }), L);
      quarto(DX + 1.85, 0.05, 1);
    } else {
      // "cheiro de queimado": Abede-Nego cheira a manga… nada! e sorri
      const che = t >= 53.12 && t < 53.9;
      tres([[DX - 0.95, 0], [DX, 0.1], [DX + 0.95, 0]], i => i === 2 ? { e: che ? 'sereno' : t >= 53.9 ? 'ri' : 'focus', look: 0, blink: false, ...(che ? { cheira: true, armL: 0.3, bendL: -0.3 } : t >= 53.9 ? SEILA : SOLTO) } : i === 1 ? { e: 'happy', look: 0.6, ...SOLTO } : null, L);
      quarto(DX + 1.95, -0.2, 1);
    }
  } else if (t < 58.24) {
    // ——— 9 · "no fim": o rei chama na boca da fornalha; "saem": os três saem andando, inteiros; o fogo baixa devagar ———
    fornalhaViva(lerp(0.3, 1, ease(t, 56.5, 57.5)));
    const k = ease(t, 55.52, 58.0), anda = t >= 55.52 && t < 57.95;
    pessoa('rei', FX - 1.75, FRENTE + 5.6, { e: t < 55.52 ? 'talk' : 'surprised', blink: false, look: 0.7, armL: 0.3, bendL: -0.3, ...(t < 55.52 ? { armR: 1.7, bendR: -1.2 + Math.sin(t * 9) * 0.5 } : MAOS) }, LQ);
    tres(DENTRO(0).map(([x], i) => [x, lerp(FRENTE - 1.15, 0.6, k)]), i => ({ e: 'happy', look: -0.4, ...SOLTO, ...(anda ? passo(t, 6, i) : {}) }), LQ);
    quarto(FX + 0.4, FRENTE - 1.4, 1 - ease(t, 56.4, 57.4));
  } else if (t < 61.96) {
    // ——— o silêncio: ninguém se mexe; o rei e o conselheiro de boca aberta diante dos três ———
    fornalhaViva();
    pessoa('rei', FX - 1.75, FRENTE + 5.6, { e: 'surprised', blink: false, look: 0.7, armL: 0.25, bendL: -0.2, armR: 0.25, bendR: -0.2 }, LQ);
    figurante(CORTE_M[0], FX - 2.7, FRENTE + 4.6, CORTE[0].quieto, LQ);
    sold(0, FX + 2.4, FRENTE + 2.5, SOLD[0].cansado, LQ);
    tres(DENTRO(0.6), i => ({ e: 'sereno', look: 0, ...SOLTO }), LQ);
  } else if (t < 65.28) {
    // "coisa maior": a luz aparece no alto; o rei olha e se curva de joelhos; o conselheiro e o soldado também
    fornalhaViva();
    luz(t, FX - 0.2, 4.2, FRENTE + 0.6, 3.6, ease(t, 62.2, 63.8) * 0.85);
    const cur = t >= 63.76;
    pessoa('rei', FX - 1.75, FRENTE + 5.6, { e: cur ? 'sereno' : 'disfarca', blink: false, look: 0, ...(cur ? { sentado: true, lean: 12 * ease(t, 63.76, 64.3), ...ORA } : SOLTO) }, LQ);
    figurante(CORTE_M[0], FX - 2.7, FRENTE + 4.6, t >= 64.0 ? CORTE[0].curva : CORTE[0].quieto, LQ);
    sold(0, FX + 2.4, FRENTE + 2.5, t >= 64.1 ? SOLD[0].cansado : SOLD[0].cansado, LQ);
    tres(DENTRO(0.6), i => ({ e: 'happy', look: 0, ...ORA }), LQ);
  } else {
    // ——— final: os três em plano médio, sorrindo, com a luz atrás ———
    fornalhaViva();
    luz(t, FX, 3.4, FRENTE - 0.8, 3.2, 0.8);
    tres(DENTRO(0.6).map(([x, z], i) => [FX + (i - 1) * 0.8, z]), i => ({ e: 'happy', look: (i - 1) * -0.5, blink: false, ...ORA, brilho: 0.25 }), LQ);
  }
  for (const c of Object.values(cards)) if (c.m.visible) encara(c.m);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
