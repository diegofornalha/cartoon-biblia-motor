// 014 · Daniel na cova dos leões — estilo Cartoon 3D. Sem texto, letras ou números. Deus só como luz; o anjo = silhueta de luz sem rosto.
// Sem violência: os leões só rugem no começo (sem dentes), depois deitam mansos como gatões. Os acusadores não têm destino mostrado.
// Sem pisca-pisca: o céu muda devagar, de forma contínua.
// Linha do tempo = narração (014_cova-leoes.mp3); cada evento cai no segundo da palavra dele.
// Lugares: palácio do rei Dario (x = 0), a rua e a casa de Daniel (x = 200), a cova por fora (x = 400),
// dentro da cova (x = 600), o quarto do rei à noite (x = -200).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 58.64;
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
{ const chao = new THREE.Mesh(new THREE.PlaneGeometry(1800, 1000), toon('#ffffff', { map: chaoTx })); chao.rotation.x = -Math.PI / 2; chao.position.x = 200; scene.add(chao); }
function palmeira(x, z, h) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
const lajota = (cor, linha, rep) => { const t = textura(cor, g => { g.strokeStyle = linha; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); } }, 1); t.repeat.set(rep, rep); return t; };

// ——— PALÁCIO DO REI DARIO: terraço com trono e a cidade lá embaixo (x = 0) ———
const PX = 0, TRX = PX + 1.2, TRZ = -2.8, ES = 0.4;
{
  add(scene, new THREE.Mesh(box(16, 0.06, 14), toon('#ffffff', { map: lajota('#e8dcc0', 'rgba(140,110,70,.4)', 4) })), PX, 0.03, 1, 0);
  const par = textura('#e2c89a', g => { g.fillStyle = '#2a5ab0'; g.fillRect(0, 180, 512, 140); g.fillStyle = '#e6b84a'; g.fillRect(0, 160, 512, 20); g.fillRect(0, 320, 512, 20); for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(42 + i * 86, 250, 18, 0, 7); g.fill(); } }, 1); par.repeat.set(4, 1);
  add(scene, new THREE.Mesh(box(16, 1.1, 0.5), toon('#ffffff', { map: par })), PX, 0.55, -5.2, 0.04);
  for (let i = 0; i < 16; i++) add(scene, new THREE.Mesh(box(0.5, 0.45, 0.5), toon('#e2c89a')), PX - 7.5 + i, 1.3, -5.2, 0.03);
  for (const s of [-1, 1]) for (const z of [-4.4, -1.0, 2.4]) {
    add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 5, 14), toon('#efe4c8')), PX + s * 4.4, 2.5, z, 0.04);
    add(scene, new THREE.Mesh(box(1.0, 0.4, 0.5), toon('#d8a83a')), PX + s * 4.4, 5.2, z, 0.03);   // capitel persa
  }
  add(scene, new THREE.Mesh(box(3.0, ES, 2.2), toon('#d8c49a')), TRX, ES / 2, TRZ - 0.3, 0.03);
  const ouro = toon('#f2c230'), ouroE = toon('#c9a441');
  add(scene, new THREE.Mesh(box(1.3, 0.36, 0.8), ouro), TRX, ES + 0.18, TRZ - 0.45, 0.03);
  add(scene, new THREE.Mesh(box(1.4, 2.1, 0.18), ouro), TRX, ES + 1.05, TRZ - 0.9, 0.03);
  add(scene, new THREE.Mesh(box(0.9, 1.1, 0.06), toon('#7a3a9a')), TRX, ES + 1.3, TRZ - 0.79, 0.02);
  for (const s of [-1, 1]) { add(scene, new THREE.Mesh(box(0.18, 0.34, 0.8), ouroE), TRX + s * 0.74, ES + 0.52, TRZ - 0.45, 0.02); add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), ouroE), TRX + s * 0.74, ES + 0.75, TRZ - 0.1, 0.02); }
  const casa = textura('#e0c08a', g => { g.fillStyle = 'rgba(120,80,40,.25)'; for (let i = 0; i < 6; i++) g.fillRect(60 + i * 70, 200, 30, 40); }, 1);
  for (let i = 0; i < 46; i++) { const x = PX - 34 + rnd(i) * 68, z = -16 - rnd(i * 3) * 22, w = 2 + rnd(i * 5) * 3, h = 1.5 + rnd(i * 7) * 3;
    add(scene, new THREE.Mesh(box(w, h, w), toon(['#e6cc98', '#dcb884', '#eed8a8', '#d4ac78'][i % 4], { map: casa })), x, h / 2 - 1.2, z, 0.04); }
  const muro = textura('#2a5ab0', g => { g.fillStyle = '#e6b84a'; g.fillRect(0, 40, 512, 18); g.fillRect(0, 440, 512, 18); for (let i = 0; i < 5; i++) { g.fillStyle = '#f2d890'; g.beginPath(); g.ellipse(50 + i * 104, 250, 34, 20, 0, 0, 7); g.fill(); g.fillRect(30 + i * 104, 262, 8, 30); g.fillRect(64 + i * 104, 262, 8, 30); } }, 1); muro.repeat.set(5, 1);
  add(scene, new THREE.Mesh(box(90, 7, 2), toon('#ffffff', { map: muro })), PX, 2.0, -42, 0.06);
  for (let i = 0; i < 45; i++) add(scene, new THREE.Mesh(box(1.0, 1.0, 2), toon('#2a5ab0')), PX - 44 + i * 2, 6.0, -42, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(4, 12, 4), toon('#2a5ab0', { map: muro })), PX + s * 5, 4.5, -41.5, 0.06);
  add(scene, new THREE.Mesh(box(4.4, 6, 0.5), toon('#3a2a1a')), PX, 1.5, -40.8, 0);
  for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(box(22 - i * 4, 4, 22 - i * 4), toon(['#d8b884', '#cfae78', '#d8b884', '#cfae78', '#e6c890'][i])), PX + 12, 2 + i * 4, -62, 0.08);
  for (const [x, z] of [[-14, -22], [-20, -30], [18, -24], [24, -33]]) palmeira(PX + x, z, 4.5);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(new THREE.SphereGeometry(1.4, 12, 8), toon('#5a9a3e')), PX - 16 + i * 1.6, 5.2, -24, 0.04).scale.y = 0.5;
  add(scene, new THREE.Mesh(box(11, 5, 5), toon('#e6cc98')), PX - 12, 2.5, -26, 0.05);
}

// ——— A RUA E A CASA DE DANIEL (x = 200): parede com janela grande e venezianas; o quarto lá dentro ———
const HX = 200, HZ = -2, JW = 2.2, J0 = 0.45, J1 = 2.6, HH = 4.2;
const VENE = [];
{
  add(scene, new THREE.Mesh(box(30, 0.06, 26), toon('#ffffff', { map: lajota('#d8c8a4', 'rgba(120,100,70,.4)', 5) })), HX, 0.03, 4, 0);
  const reboco = textura('#ead6ae', g => { for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(150,110,60,${.05 + rnd(i) * .08})`; g.beginPath(); g.ellipse(rnd(i * 3) * 512, rnd(i * 5) * 512, 8 + rnd(i) * 20, 5 + rnd(i * 2) * 10, 0, 0, 7); g.fill(); } }, 1);
  const pm = toon('#ffffff', { map: reboco });
  const lado = (8 - JW) / 2;
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(lado, HH, 0.4), pm), HX + s * (JW / 2 + lado / 2), HH / 2, HZ, 0.04);
  add(scene, new THREE.Mesh(box(JW + 0.02, J0, 0.4), pm), HX, J0 / 2, HZ, 0.03);
  add(scene, new THREE.Mesh(box(JW + 0.02, HH - J1, 0.4), pm), HX, J1 + (HH - J1) / 2, HZ, 0.03);
  add(scene, new THREE.Mesh(box(8.4, 0.3, 0.6), toon('#c9a46a')), HX, HH + 0.15, HZ, 0.04);   // beiral do telhado plano
  add(scene, new THREE.Mesh(box(JW + 0.3, 0.14, 0.6), toon('#8a5a30')), HX, J0 - 0.02, HZ + 0.1, 0.03);   // peitoril
  add(scene, new THREE.Mesh(box(JW + 0.3, 0.14, 0.5), toon('#8a5a30')), HX, J1 + 0.05, HZ + 0.05, 0.03);
  add(scene, new THREE.Mesh(box(1.1, 2.3, 0.1), toon('#7a4a28')), HX + 2.9, 1.15, HZ + 0.22, 0.03);   // a porta
  add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), toon('#e6b84a')), HX + 2.55, 1.15, HZ + 0.3, 0.01);
  for (const [s, f] of [[-1, 1], [1, -1]]) { // venezianas de madeira, com dobradiça na borda da janela
    const piv = new THREE.Group(); piv.position.set(HX + s * JW / 2, (J0 + J1) / 2, HZ + 0.24); scene.add(piv);
    const tv = textura('#5a8ab0', g => { g.strokeStyle = 'rgba(30,40,70,.55)'; g.lineWidth = 8; for (let i = 0; i < 10; i++) { g.beginPath(); g.moveTo(40, 40 + i * 46); g.lineTo(472, 40 + i * 46); g.stroke(); } }, 1);
    add(piv, new THREE.Mesh(box(JW / 2, J1 - J0, 0.08), toon('#ffffff', { map: tv })), -s * JW / 4, 0, 0, 0.025);
    VENE.push({ piv, s });
  }
  // o quarto de Daniel (lá dentro)
  const dentro = toon('#e8c890'), dentro2 = toon('#d8b07a');
  add(scene, new THREE.Mesh(box(7.4, HH, 0.2), dentro), HX, HH / 2, HZ - 3.6, 0);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.2, HH, 3.6), dentro2), HX + s * 3.7, HH / 2, HZ - 1.8, 0);
  add(scene, new THREE.Mesh(box(7.4, 0.04, 3.6), toon('#b8865a')), HX, 0.07, HZ - 1.8, 0);
  add(scene, new THREE.Mesh(box(2.4, 0.03, 1.4), toon('#b8323a')), HX, 0.1, HZ - 1.5, 0);   // tapete
  add(scene, new THREE.Mesh(box(1.6, 0.12, 0.4), toon('#8a5a30')), HX - 1.4, 2.0, HZ - 3.35, 0.02);   // prateleira com rolos
  for (let i = 0; i < 3; i++) { const r = add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.4, 10), toon('#f2e2b8')), HX - 1.9 + i * 0.3, 2.16, HZ - 3.3, 0.015); r.rotation.z = Math.PI / 2; }
  add(scene, new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.5, 12), toon('#b8623a')), HX + 1.5, 0.3, HZ - 3.2, 0.02);   // jarro
  // casas vizinhas da rua
  const cores = ['#e6cc98', '#dcb884', '#eed8a8', '#d4ac78'];
  for (const [x, w, h, z] of [[-7.6, 6, 3.6, -2.4], [7.8, 6, 4.8, -2.6], [-13, 5, 4.2, -2.2], [13.5, 5, 3.4, -2.2]]) add(scene, new THREE.Mesh(box(w, h, 3), toon(cores[(x > 0 ? 1 : 0) + (Math.abs(x) > 10 ? 2 : 0)])), HX + x, h / 2, z - 1.5, 0.05);
  for (const [x, z] of [[-6.2, -0.4], [5.2, -0.2]]) palmeira(HX + x, z, 4.6);
  // a mureta do outro lado da rua (onde os invejosos espiam)
  add(scene, new THREE.Mesh(box(3.4, 0.85, 0.45), toon('#d8c094', { map: reboco })), HX - 2.4, 0.43, 3.2, 0.04);
  add(scene, new THREE.Mesh(box(3.6, 0.12, 0.6), toon('#c9a46a')), HX - 2.4, 0.9, 3.2, 0.03);
  for (const [x, z, r] of [[5.6, 0.6, 0.5], [6.3, 0.9, 0.36]]) add(scene, new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.8, r * 2, 14), toon('#b8623a')), HX + x, r, z, 0.03);
  // céu da janela (sol/hora): só a cor do céu muda
}

// ——— A COVA POR FORA (x = 400): paredão de pedra com a boca escura e a pedra redonda ———
const CX = 400, CZ = -2.2, BW = 2.4, BH = 2.6, PR = 1.65;   // boca 2,4 x 2,6 m; pedra de raio 1,65 m
const PEDRA = new THREE.Group(); scene.add(PEDRA);
{
  const rocha = textura('#b89a70', g => { for (let i = 0; i < 260; i++) { g.fillStyle = rnd(i) > .5 ? 'rgba(120,90,60,.25)' : 'rgba(230,210,170,.25)'; g.beginPath(); g.ellipse(rnd(i * 3) * 512, rnd(i * 5) * 512, 10 + rnd(i) * 26, 6 + rnd(i * 2) * 12, rnd(i * 9) * 3, 0, 7); g.fill(); } }, 1);
  const rm = toon('#ffffff', { map: rocha }), rm2 = toon('#c8ac80', { map: rocha });
  const lado = 5;
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(lado, 4.6, 1.2), rm), CX + s * (BW / 2 + lado / 2), 2.3, CZ - 0.6, 0.05);
  add(scene, new THREE.Mesh(box(BW + 0.02, 4.6 - BH, 1.2), rm), CX, BH + (4.6 - BH) / 2, CZ - 0.6, 0.04);
  // rochas arredondadas por cima e dos lados (morro)
  for (const [x, y, z, r] of [[-4.2, 4.6, -1.6, 2.2], [-1.6, 5.0, -2.2, 2.0], [1.4, 5.1, -2.0, 2.3], [4.0, 4.4, -1.4, 2.0], [-6.4, 2.6, -1.0, 2.0], [6.6, 2.4, -1.2, 2.1], [0, 6.2, -4, 3.0], [-3, 6.4, -5, 3.0], [3.4, 6.0, -5, 3.0]])
    add(scene, new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), rm2), CX + x, y, CZ + z, 0.05).scale.set(1, 0.7, 0.7);
  // o túnel escuro (a boca)
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.2, BH, 3), toon('#4a3424')), CX + s * (BW / 2 + 0.1), BH / 2, CZ - 2.6, 0);
  add(scene, new THREE.Mesh(box(BW + 0.4, 0.2, 3), toon('#3a281c')), CX, BH + 0.1, CZ - 2.6, 0);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(BW + 0.4, BH + 0.4), new THREE.MeshBasicMaterial({ color: '#1e140e' })), CX, BH / 2, CZ - 4.0, 0);
  add(scene, new THREE.Mesh(box(BW + 0.4, 0.04, 3), toon('#7a5a3a')), CX, 0.06, CZ - 2.6, 0);
  // a pedra redonda (rola de lado para fechar a boca); a face tem sulcos para a rolagem se ver
  const pt = (() => { const c = canvas(256, 256), g = c.getContext('2d'); g.fillStyle = '#a89a88'; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(60,50,45,.6)'; g.lineWidth = 9;
    g.beginPath(); g.arc(128, 128, 96, 0, 7); g.stroke(); g.beginPath(); g.arc(128, 128, 40, 0, 7); g.stroke();
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; g.beginPath(); g.moveTo(128 + Math.cos(a) * 44, 128 + Math.sin(a) * 44); g.lineTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); g.stroke(); }
    return tex(c); })();
  const disco = new THREE.CylinderGeometry(PR, PR, 0.55, 40); disco.rotateX(Math.PI / 2);
  add(PEDRA, new THREE.Mesh(disco, [toon('#9a8c7a'), toon('#ffffff', { map: pt }), toon('#ffffff', { map: pt })]), 0, 0, 0, 0.05);
  // pátio de terra, arbustos e palmeiras
  for (const [x, z] of [[-8, 1], [8.5, 0.5], [-11, -1]]) palmeira(CX + x, CZ + z, 4.4);
  for (const [x, z] of [[-3.4, 0.4], [3.6, 0.6], [-5.5, 1.4], [5.8, 1.2]]) add(scene, new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), toon('#6a9a44')), CX + x, 0.3, CZ + z, 0.03).scale.y = 0.7;
  for (const [x, z, r] of [[-2.2, 1.2, 0.35], [2.6, 1.6, 0.3], [-1.6, 2.8, 0.22]]) add(scene, new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), toon('#a89478')), CX + x, r * 0.5, CZ + z, 0.02).scale.y = 0.6;
}
const PEDRA_FECHA = CX, PEDRA_ABRE = CX + BW / 2 + PR + 0.4;
function pedra(x) { PEDRA.position.set(x, PR, CZ + 0.3); PEDRA.rotation.set(0, 0, -(x - PEDRA_ABRE) / PR); }

// ——— DENTRO DA COVA (x = 600): salão de pedra, chão de areia e palha, a boca clara atrás da câmera ———
const DX = 600;
{
  const rocha = textura('#9a7a58', g => { for (let i = 0; i < 260; i++) { g.fillStyle = rnd(i) > .5 ? 'rgba(80,55,40,.3)' : 'rgba(200,170,130,.25)'; g.beginPath(); g.ellipse(rnd(i * 3) * 512, rnd(i * 5) * 512, 10 + rnd(i) * 26, 6 + rnd(i * 2) * 12, rnd(i * 9) * 3, 0, 7); g.fill(); } }, 1);
  const rm = toon('#ffffff', { map: rocha });
  for (let i = 0; i < 9; i++) { const a = -Math.PI * 0.98 + i * Math.PI * 0.96 / 8; const r = 6.4;
    add(scene, new THREE.Mesh(new THREE.SphereGeometry(2.6 + rnd(i) * 0.8, 16, 12), rm), DX + Math.cos(a) * r, 2.0 + rnd(i * 3), -1 + Math.sin(a) * r * 0.75, 0.05).scale.set(1, 1.5, 1); }
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(new THREE.SphereGeometry(3.2, 16, 12), rm), DX - 7 + i * 2.8, 6.4, -4.5, 0.05).scale.set(1, 0.8, 1);
  const areia = textura('#c8a06a', g => { for (let i = 0; i < 400; i++) { g.strokeStyle = rnd(i) > .5 ? 'rgba(230,200,120,.6)' : 'rgba(150,110,60,.35)'; g.lineWidth = 3; const x = rnd(i * 3) * 512, y = rnd(i * 5) * 512, a = rnd(i * 7) * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 18, y + Math.sin(a) * 18); g.stroke(); } }, 1); areia.repeat.set(3, 3);
  add(scene, new THREE.Mesh(box(18, 0.06, 16), toon('#ffffff', { map: areia })), DX, 0.04, 2, 0);
  add(scene, new THREE.Mesh(box(30, 0.3, 30), toon('#5a3e2a')), DX, 9.0, 2, 0);   // teto de pedra
}
// o feixe de luz que entra pela boca (só de dia)
// mancha de sol na parede do quarto de Daniel (o sol muda de lugar: manhã, meio-dia, tarde)
const solCv = (() => { const c = canvas(256, 256), g = c.getContext('2d'); g.filter = 'blur(10px)'; g.fillStyle = '#ffffff';
  g.beginPath(); g.moveTo(70, 40); g.lineTo(226, 40); g.lineTo(186, 216); g.lineTo(30, 216); g.closePath(); g.fill();   // a janela projetada, inclinada
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); g.moveTo(126, 40); g.lineTo(138, 40); g.lineTo(100, 216); g.lineTo(88, 216); g.closePath(); g.fill();   // a sombra do meio da veneziana
  return c; })();
const SOLJ = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(solCv), color: '#fff2c0', transparent: true, opacity: 0.5, depthWrite: false })); scene.add(SOLJ);
const FEIXE = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 220, 160))); scene.add(FEIXE);

// ——— O QUARTO DO REI À NOITE (x = -200) ———
const QX = -200;
{
  const parede = toon('#6a5a8a'), chaoQ = toon('#5a4a6a');
  const lado = (8 - 1.8) / 2;
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(lado, 5, 0.3), parede), QX + s * (0.9 + lado / 2), 2.5, -3, 0.04);
  add(scene, new THREE.Mesh(box(1.82, 1.6, 0.3), parede), QX, 0.8, -3, 0.03);
  add(scene, new THREE.Mesh(box(1.82, 1.4, 0.3), parede), QX, 4.3, -3, 0.03);
  const noite = (() => { const c = canvas(256, 256), g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#0e1a40'); gr.addColorStop(1, '#2a3a70'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 30; i++) { g.fillStyle = '#fff6d0'; g.beginPath(); g.arc(rnd(i) * 256, rnd(i * 3) * 256, 1.5 + rnd(i * 5) * 1.5, 0, 7); g.fill(); }
    g.fillStyle = '#fff2c0'; g.beginPath(); g.arc(170, 80, 34, 0, 7); g.fill(); g.fillStyle = '#16224c'; g.beginPath(); g.arc(186, 70, 30, 0, 7); g.fill(); return tex(c); })();
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.9, 2.0), new THREE.MeshBasicMaterial({ map: noite })), QX, 2.6, -3.2, 0);
  add(scene, new THREE.Mesh(box(8, 0.06, 8), chaoQ), QX, 0.05, 0, 0);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 5, 6), parede), QX + s * 4, 2.5, 0, 0);
  // a cama: estrado, colchão, travesseiro e coberta
  add(scene, new THREE.Mesh(box(2.6, 0.45, 1.6), toon('#8a5a30')), QX + 0.2, 0.25, -1.6, 0.03);
  add(scene, new THREE.Mesh(box(2.5, 0.25, 1.5), toon('#f2ead8')), QX + 0.2, 0.6, -1.6, 0.03);
  add(scene, new THREE.Mesh(box(0.7, 0.2, 1.2), toon('#e6dccc')), QX + 1.2, 0.8, -1.6, 0.02);
  add(scene, new THREE.Mesh(box(1.4, 0.12, 1.56), toon('#7a3a9a')), QX - 0.35, 0.76, -1.6, 0.02);
  add(scene, new THREE.Mesh(box(0.3, 1.6, 0.3), toon('#8a5a30')), QX - 1.05, 0.8, -2.35, 0.02);
  add(scene, new THREE.Mesh(box(0.3, 1.6, 0.3), toon('#8a5a30')), QX + 1.45, 0.8, -2.35, 0.02);
}

// ——— OS LEÕES: 3D toon simples (juba fofa, focinho claro, nariz, orelhas, rabo com tufo) ———
const PELO = toon('#e2a24e'), JUBA = toon('#a8562a'), CLARO = toon('#f6dcaa'), NARIZ = toon('#5a2a22'), BOCA_M = toon('#7a1e2a'), LINGUA = toon('#e8707a');
const OLHO = new THREE.MeshBasicMaterial({ color: INK }), BRANCO = new THREE.MeshBasicMaterial({ color: '#ffffff' });
function mkLeao(juba = JUBA) {
  const L = new THREE.Group(); scene.add(L);
  const corpo = new THREE.Group(); L.add(corpo);
  add(corpo, new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 14), PELO), 0, 0, 0, 0.03).scale.set(1.55, 0.8, 0.78);
  const pernas = [];
  for (const [x, z, f] of [[0.5, 0.22, 1], [0.5, -0.22, 1], [-0.52, 0.22, 0], [-0.52, -0.22, 0]]) {
    const pv = new THREE.Group(); pv.position.set(x, -0.08, z); corpo.add(pv);
    add(pv, new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.62, 10), PELO), 0, -0.31, 0, 0.025);
    add(pv, new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), PELO), 0.04, -0.62, 0, 0.02).scale.set(1.35, 0.7, 1.05);
    pernas.push({ pv, f });
  }
  const cab = new THREE.Group(); cab.position.set(0.72, 0.3, 0); corpo.add(cab);
  add(cab, new THREE.Mesh(new THREE.SphereGeometry(0.5, 18, 14), juba), -0.06, 0, 0, 0.035).scale.set(0.7, 1, 1);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; add(cab, new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), juba), -0.1, Math.sin(a) * 0.5, Math.cos(a) * 0.5, 0.025); }
  add(cab, new THREE.Mesh(new THREE.SphereGeometry(0.33, 18, 14), PELO), 0.2, 0.02, 0, 0.03);
  for (const s of [-1, 1]) { add(cab, new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), PELO), 0.14, 0.34, s * 0.22, 0.02).scale.set(0.6, 1, 1); add(cab, new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), NARIZ), 0.2, 0.34, s * 0.22, 0).scale.set(0.4, 1, 1); }
  const focinho = []; for (const s of [-1, 1]) focinho.push(add(cab, new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), CLARO), 0.44, -0.08, s * 0.085, 0.02));
  add(cab, new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), NARIZ), 0.56, 0.02, 0, 0.012).scale.set(0.9, 0.7, 1.3);
  const olhos = []; for (const s of [-1, 1]) { const o = add(cab, new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), OLHO), 0.45, 0.13, s * 0.14, 0); o.add(add(new THREE.Group(), new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 4), BRANCO), 0.04, 0.02, 0, 0)); olhos.push(o); }
  const sob = []; for (const s of [-1, 1]) { const b = add(cab, new THREE.Mesh(box(0.05, 0.03, 0.13), OLHO), 0.47, 0.21, s * 0.14, 0); sob.push({ b, s }); }
  const mand = new THREE.Group(); mand.position.set(0.36, -0.14, 0); cab.add(mand);
  add(mand, new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), CLARO), 0.1, -0.04, 0, 0.02).scale.set(1.25, 0.55, 1.0);
  const boca = add(cab, new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), BOCA_M), 0.4, -0.15, 0, 0);
  const lingua = add(boca, new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), LINGUA), 0.03, -0.3, 0, 0);
  const rabo = new THREE.Group(); rabo.position.set(-0.74, 0.08, 0); corpo.add(rabo);
  const curva = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.35, -0.15, 0), new THREE.Vector3(-0.6, 0.05, 0), new THREE.Vector3(-0.75, 0.35, 0)]);
  add(rabo, new THREE.Mesh(new THREE.TubeGeometry(curva, 16, 0.045, 8), PELO), 0, 0, 0, 0.02);
  add(rabo, new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), juba), -0.77, 0.4, 0, 0.02).scale.set(1, 1.3, 1);
  return { L, corpo, pernas, cab, olhos, sob, mand, boca, lingua, rabo };
}
// pose: x, z, ry (cabeça para +x local), deita 0..1, boca 0..1, olho (1 aberto, 0 fechado), walk (fase), yaw/pitch da cabeça, bravo (sobrancelhas)
function leao(o, t, q) {
  const { x, z, ry = 0, deita = 0, boca = 0, olho = 1, walk = null, yaw = 0, pitch = 0, bravo = 0, s = 1.15, cauda = 1 } = q;
  o.L.visible = true; o.L.position.set(x, 0, z); o.L.rotation.set(0, ry, 0); o.L.scale.setScalar(s);
  o.corpo.position.y = lerp(0.78, 0.42, deita) + (walk !== null ? Math.abs(Math.sin(walk)) * 0.02 : 0);
  o.pernas.forEach(({ pv, f }, i) => { const sw = walk !== null ? Math.sin(walk + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.4 : 0;
    pv.rotation.z = lerp(sw, f ? 1.45 : 1.3, deita); pv.scale.y = lerp(1, f ? 1 : 0.7, deita); });
  o.cab.position.set(lerp(0.72, 0.8, deita), lerp(0.3, 0.12, deita), 0);
  o.cab.rotation.set(0, yaw, pitch + boca * 0.3 - deita * 0.08);
  o.mand.rotation.z = -0.65 * boca; o.boca.scale.set(1, 0.15 + 1.0 * boca, 1); o.boca.visible = boca > 0.05;
  o.olhos.forEach(e => e.scale.set(1, lerp(0.18, 1, olho), 1));
  o.sob.forEach(({ b, s: sd }) => { b.visible = bravo > 0; b.rotation.x = sd * 0.5 * bravo; });
  o.rabo.rotation.set(Math.sin(t * 1.6 + x) * 0.35 * cauda, 0, lerp(0, -0.5, deita));
}
const LEOES = [mkLeao(), mkLeao(toon('#8a4a24')), mkLeao(toon('#b8682e'))];

// ——— o anjo: silhueta de luz de corpo inteiro, sem rosto (toon2 D.luz) ———
const AHALO = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 240, 190))); scene.add(AHALO);

// ——— personagens ———
const ELENCO = {
  daniel: { pele: '#c99a72', manto: '#2f5aa8', barra: '#f2c230', faixa: '#f2e6c8', cabelo: '#e8e4dc', estilo: 'curto', barba: '#e8e4dc' },
  rei: { pele: '#d9a47a', manto: '#6a3a9a', barra: '#f2c230', faixa: '#f2c230', coroa: '#f2c230', capa: '#b8323a', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  inv1: { pele: '#e2b98f', manto: '#4a7a3a', barra: '#c9a441', turbante: '#e6d3b0', turbante2: '#4a7a3a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  inv2: { pele: '#b98a62', manto: '#8a3a2a', barra: '#e6d3b0', turbante: '#c9a441', turbante2: '#8a3a2a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  inv3: { pele: '#d9a87e', manto: '#3a4a7a', barra: '#e6d3b0', turbante: '#b8a888', turbante2: '#3a4a7a', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  luz: { luz: true, pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
};
const HD = { daniel: 2, rei: 2 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q };
}
function pessoa(k, x, z, p, luzc, y = 0, s = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(s);
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function anjo(x, z, pp = {}, s = 1) {
  pessoa('luz', x, z, { look: 0, armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3, ...pp }, '#ffffff', 0, s);
  cards.luz.m.renderOrder = 3;
  AHALO.visible = true; AHALO.position.set(x, 1.15 * s, z - 0.1); AHALO.quaternion.copy(cam.quaternion); AHALO.scale.setScalar(2.6 * s); AHALO.material.opacity = 0.35;
}
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const ERGUE = { armL: 2.5, bendL: 0.3, armR: 2.5, bendR: 0.3 };
const CRUZA = { armL: 0.45, bendL: -2.55, armR: 0.45, bendR: -2.55 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const SEILA = { armL: 1.25, bendL: -0.9, armR: 1.25, bendR: -0.9 };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 1.9, bendL: -0.2, armR: 1.9, bendR: -0.2 };
const PEITO = { armL: 0.3, bendL: -0.3, armR: 0.6, bendR: -2.4 };

// figurantes com desenhos prontos (meia resolução)
const mkTx = (p, D) => { const cv = canvas(400, 500), g = cv.getContext('2d'); g.scale(0.5, 0.5); g.translate(100, 0); drawRobed(g, p, D); return tex(cv); };
const mkCard = () => { const geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return m; };
function figurante(m, x, z, map, luzc, y = 0, s = 1) { m.visible = true; m.position.set(x, y, z); m.scale.setScalar(s); m.material.map = map; m.material.needsUpdate = true; m.material.color.set(luzc); encara(m); }
const PELES = ['#d9a87e', '#c99a72', '#b98a62', '#e2b98f', '#a87850'];
const CAB = ['#2a1d16', '#3a2418', '#1e1612', '#6b4a30', '#4a3020'];
// soldados persas: túnica, couraça, capacete com penacho, lança
const SOLD = Array.from({ length: 2 }, (_, i) => {
  const D = { pele: PELES[(i + 2) % 5], manto: ['#2a4a8a', '#8a2a3a'][i], armadura: '#b08a4a', capacete: '#b8924e', penacho: ['#c0402a', '#2a5ab0'][i], cabelo: CAB[i], estilo: 'curto', barba: CAB[i + 1] };
  const LAN = { lanca: 0.05, armR: 0.35, bendR: -0.9 };
  return { firme: mkTx({ e: 'focus', look: 0, ...LAN }, D), triste: mkTx({ e: 'sad', look: 0.4, ...LAN }, D), anda: [0, 1, 2, 3].map(f => mkTx({ e: 'focus', look: i ? -0.5 : 0.5, walk: f * Math.PI / 2, ...LAN }, D)),
    empD: mkTx({ e: 'focus', look: -0.8, armL: 1.5, bendL: -0.5, armR: 1.5, bendR: -0.5, lean: -8 }, D), empE: mkTx({ e: 'focus', look: 0.8, armL: 1.5, bendL: -0.5, armR: 1.5, bendR: -0.5, lean: 8 }, D),
    espanto: mkTx({ e: 'surprised', look: 0, ...MAOS }, D), feliz: mkTx({ e: 'happy', look: 0, ...LAN }, D) };
});
const SOLD_M = [0, 1].map(() => mkCard());
const sold = (i, x, z, map, L) => figurante(SOLD_M[i], x, z, map, L);
// o arauto lendo a lei em voz alta (pergaminho só com traços)
const ARAUTO_D = { pele: '#e2b98f', manto: '#c0402a', barra: '#f2c230', turbante: '#f2c230', turbante2: '#c0402a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' };
const ARAUTO = [mkTx({ e: 'talk', look: 0.4, pergaminho: true, lacre: true, armR: 0.9, bendR: -1.6 }, ARAUTO_D), mkTx({ e: 'focus', look: 0.4, pergaminho: true, lacre: true, armR: 0.9, bendR: -1.6 }, ARAUTO_D)];
const ARAUTO_M = mkCard();
// gente na rua (para "sem esconder nada")
const RUA_D = [{ pele: '#c99a72', manto: '#a8885a', cabelo: '#2a1d16', estilo: 'curto', capuz: '#e6d3b0', cilios: true }, { pele: '#b98a62', manto: '#7a8a5a', barra: '#e6d3b0', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418' }];
const RUA = RUA_D.map((D, i) => [0, 1, 2, 3].map(f => mkTx({ e: 'neutral', look: i ? -0.6 : 0.6, walk: f * Math.PI / 2, jarro: i === 0 }, D)));
const RUA_M = [0, 1].map(() => mkCard());

// ——— câmera ———
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a));
  cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k));
  cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k), lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1 || p0, l0, l1 || l0, fov]);
// posições
const REI_TR = [TRX, TRZ + 0.02];                 // o rei sentado no trono
const DAN_TR = [TRX - 1.15, TRZ + 0.15];           // Daniel em pé ao lado do trono
const DAN_J = [HX, HZ - 1.3];                     // Daniel ajoelhado diante da janela (lá dentro)
const INV_TR = [[PX - 1.5, -1.0], [PX - 0.75, -0.8], [PX + 0.0, -1.0]];   // os invejosos diante do trono
// 1 · o palácio; Daniel ao lado do rei; leal
P(0, 2.48, [PX + 0.2, 3.4, 7.4], [TRX - 0.65, 1.6, TRZ + 6.6], [TRX - 0.4, 1.0, TRZ], [TRX - 0.65, 1.2, TRZ], 48);
P(2.48, 5.08, [TRX - 0.65, 1.55, TRZ + 5.9], [TRX - 0.65, 1.55, TRZ + 5.5], [TRX - 0.65, 1.2, TRZ], null, 42);
// 2 · a casa: entra, ajoelha, ora três vezes (o céu passa de manhã a tarde); "sem esconder nada": a câmera abre para a rua
P(5.08, 6.95, [HX, 1.3, HZ + 4.6], [HX, 1.3, HZ + 4.3], [HX, 1.15, HZ - 1], null, 46);
P(6.95, 8.0, [HX + 0.9, 1.4, HZ + 3.6], [HX + 0.85, 1.4, HZ + 3.45], [HX, 1.15, HZ - 1.3], null, 44);
P(8.0, 9.76, [HX - 0.7, 1.35, HZ + 3.8], [HX - 0.6, 2.3, HZ + 10.5], [HX, 1.15, HZ - 1.3], [HX - 0.4, 1.8, HZ - 1], 46);
// 3 · os invejosos cochichando no palácio (o rei e Daniel lá atrás); "inventou uma lei"
P(9.76, 13.6, [PX + 1.6, 1.55, 9.6], [PX + 1.6, 1.55, 9.2], [PX + 2.2, 1.2, -1.0], null, 56);
// 4 · apresentam a lei ao rei; o rei sela com o anel; "além do rei"
P(13.6, 16.3, [PX - 0.45, 1.7, 6.0], [PX - 0.45, 1.7, 5.7], [PX - 0.2, 1.1, -1.8], null, 54);
P(16.3, 19.28, [TRX, 1.5, TRZ + 3.0], [TRX, 1.5, TRZ + 2.8], [TRX, 1.25, TRZ], null, 42);
// 5 · a cova: por fora; por dentro os leões rugem
P(19.28, 21.2, [CX + 0.6, 2.2, 11.5], [CX + 0.3, 1.9, 8.5], [CX, 2.0, CZ], null, 50);
P(21.2, 24.04, [DX + 0.2, 1.4, 6.4], [DX + 0.2, 1.4, 6.0], [DX, 0.9, -0.6], null, 50);
// 6 · o arauto lê a lei; Daniel ouve; "mesmo assim": vai para a janela e abre as venezianas; ora
P(24.04, 26.48, [HX + 0.9, 1.6, 7.6], [HX + 0.9, 1.6, 7.2], [HX + 0.9, 1.25, 1.6], null, 42);
P(26.48, 29.4, [HX, 1.3, HZ + 4.6], [HX, 1.3, HZ + 4.2], [HX, 1.2, HZ - 1], null, 46);
// 7 · os invejosos espiam por cima da mureta e apontam para a janela
P(29.4, 30.72, [HX - 1.8, 1.3, 7.6], [HX - 1.75, 1.3, 7.3], [HX - 1.3, 1.1, HZ], null, 54);
P(30.72, 31.72, [HX, 1.3, HZ + 3.3], [HX, 1.3, HZ + 3.0], [HX, 1.15, HZ - 1.3], null, 44);
// 8 · o rei péssimo; tenta dar um jeito; não rola
P(31.72, 33.16, [TRX, 1.5, TRZ + 3.1], [TRX, 1.5, TRZ + 2.9], [TRX, 1.2, TRZ], null, 42);
P(33.16, 35.32, [PX + 0.4, 1.6, 5.8], [PX + 0.4, 1.6, 5.5], [PX + 0.4, 1.2, -1], null, 46);
// 9 · levado à cova e entra andando; lá dentro com os leões; a pedra fecha a boca
P(35.32, 37.88, [CX - 0.9, 1.7, 8.6], [CX - 0.8, 1.7, 8.2], [CX - 0.8, 1.3, CZ], null, 50);
P(37.88, 39.28, [DX - 0.3, 1.45, 6.2], [DX - 0.3, 1.45, 5.8], [DX - 0.3, 1.0, -0.4], null, 56);
P(39.28, 40.9, [CX + 0.4, 1.9, 10.0], [CX + 0.4, 1.9, 9.6], [CX + 0.4, 1.6, CZ], null, 52);
// 10 · a noite do rei; de madrugada abrem a pedra e o rei chama
P(40.9, 42.2, [QX - 0.2, 1.4, 3.4], [QX - 0.2, 1.4, 3.1], [QX - 0.2, 1.1, -1.4], null, 44);
P(42.2, 43.6, [CX + 0.6, 1.8, 9.4], [CX + 0.5, 1.8, 9.0], [CX + 0.4, 1.4, CZ], null, 52);
// 11 · lá dentro, de manhã: Daniel inteiro, calmo, contando; "Deus fechou a boca dos leões": o anjo de luz
P(43.6, 46.0, [DX, 1.45, 6.0], [DX, 1.45, 5.6], [DX, 1.05, -0.4], null, 48);
P(46.0, 48.21, [DX - 0.2, 1.3, 5.3], [DX - 0.2, 1.3, 5.1], [DX - 0.2, 1.0, -0.4], null, 53);
// 12 · ele sai andando da cova; o rei pula de alegria
P(48.21, 51.12, [CX - 0.4, 1.7, 7.4], [CX - 0.4, 1.7, 7.0], [CX - 0.2, 1.3, CZ], null, 48);
// 13 · o silêncio da cova: os leões dormindo; sair dali vivo; o final
P(51.12, 53.92, [DX, 1.6, 6.8], [DX, 1.35, 5.4], [DX, 0.7, -0.6], [DX, 0.65, -0.6], 48);
P(53.92, 55.6, [CX - 0.3, 1.55, 3.6], [CX - 0.3, 1.6, 3.9], [CX - 0.3, 1.35, 0.2], null, 44);
P(55.6, DUR, [CX - 0.2, 1.5, 4.9], [CX - 0.2, 1.55, 5.6], [CX - 0.2, 1.3, 0.2], [CX - 0.2, 1.4, 0.2], 44);

const AMB = {
  dia: { top: '#3a86e0', hor: '#f2e2c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },
  tarde: { top: '#5a6ab8', hor: '#f6b880', hs: '#ffe0c0', hg: '#7a5a48', hi: 2.2, kc: '#ffc890', ki: 2.0, luz: '#ffe6d0' },
  madru: { top: '#6a7ac0', hor: '#f8c8b0', hs: '#f0e0f0', hg: '#7a6a70', hi: 2.2, kc: '#ffd8c8', ki: 1.9, luz: '#f6e8ec' },
  noite: { top: '#1a2450', hor: '#3a4a80', hs: '#a8b0e0', hg: '#3a3450', hi: 2.0, kc: '#b8c0ff', ki: 1.3, luz: '#c8ccf0' },
  cova: { top: '#3a2818', hor: '#6a4a30', hs: '#ffe4c0', hg: '#6a4a30', hi: 2.0, kc: '#ffd8a8', ki: 1.6, luz: '#f2dcc0' },
  entardecer: { top: '#3a3a8a', hor: '#f08a60', hs: '#ffcfa8', hg: '#6a4a48', hi: 2.0, kc: '#ffa870', ki: 1.8, luz: '#ffdcc4' },
  covaN: { top: '#1a2030', hor: '#2a3040', hs: '#b8c0e8', hg: '#3a3040', hi: 1.8, kc: '#c8d0ff', ki: 1.2, luz: '#c0c4e4' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki;
  return a.luz;
}
// mistura de dois ambientes (o céu passando de manhã a tarde, sem pulos)
const ambMix = (a, b, k) => { const o = {}; for (const c of Object.keys(a)) o[c] = typeof a[c] === 'number' ? lerp(a[c], b[c], k) : mixc(a[c], b[c], k); return o; };
const MANHA = { top: '#6a9ae0', hor: '#f8d0c0', hs: '#ffe8f0', hg: '#8a7a88', hi: 2.1, kc: '#ffd8e0', ki: 1.7, luz: '#f6e6ee' };

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  ceu.position.copy(cam.position);
  const dentroCova = (t >= 21.2 && t < 24.04) || (t >= 37.88 && t < 39.28) || (t >= 43.6 && t < 48.21) || (t >= 51.12 && t < 53.92);
  let A = AMB.dia;
  if (t >= 5.08 && t < 9.76) A = t < 6.95 ? MANHA : t < 8.0 ? AMB.dia : ambMix(AMB.tarde, AMB.entardecer, ease(t, 8.0, 9.6));
  else if (t >= 35.32 && t < 37.88 || t >= 39.28 && t < 40.9) A = AMB.tarde;
  else if (t >= 37.88 && t < 39.28) A = AMB.cova;
  else if (t >= 40.9 && t < 42.2) A = AMB.noite;
  else if (t >= 42.2 && t < 43.6) A = AMB.madru;
  else if (t >= 46.0 && t < 48.21) A = AMB.covaN;
  else if (dentroCova) A = AMB.cova;
  else if (t >= 48.21) A = ambMix(AMB.madru, AMB.dia, ease(t, 48.21, 51.0));
  const L = ambiente(A);
  const chave = (t >= 2.48 && t < 5.08) || (t >= 29.4 && t < 31.72) || (t >= 43.6 && t < 48.21) || t >= 53.92;
  const B = s => !chave && blinkAt(t, s);
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.renderOrder = 0; }
  for (const a of [SOLD_M, RUA_M]) a.forEach(m => m.visible = false);
  ARAUTO_M.visible = false; AHALO.visible = false; SOLJ.visible = false; FEIXE.visible = false;
  LEOES.forEach(o => o.L.visible = false);
  VENE.forEach(({ piv, s }) => piv.rotation.y = s < 0 ? -1.9 : 1.9);
  pedra(PEDRA_ABRE);
  const vene = k => VENE.forEach(({ piv, s }) => piv.rotation.y = (s < 0 ? -1.9 : 1.9) * k);
  const feixe = (o) => { FEIXE.visible = true; FEIXE.position.set(DX - 0.6, 3.2, 3.5); FEIXE.quaternion.copy(cam.quaternion); FEIXE.scale.set(5, 7, 1); FEIXE.material.opacity = o; };
  const reiTrono = (p, cor = L) => pessoa('rei', REI_TR[0], REI_TR[1], { blink: B(1), look: 0, sentado: true, armL: 0.35, bendL: -0.6, armR: 0.35, bendR: -0.6, ...p }, cor, ES - 0.02);

  if (t < 2.48) {
    // ——— 1 · o palácio do rei Dario; o rei no trono e Daniel ao lado ———
    reiTrono({ e: 'happy', look: -0.5 });
    pessoa('daniel', DAN_TR[0], DAN_TR[1], { e: 'talk', blink: B(2), look: 0.6, pergaminho: true, armR: 0.9, bendR: -1.6 }, L, ES);
  } else if (t < 5.08) {
    // "Daniel": fala com o rei mostrando o rolo; "super leal": curva-se com a mão no peito; o rei sorri e assente
    const leal = t >= 3.92, ac = leal ? Math.sin(clamp((t - 4.1) * 5, 0, Math.PI * 2)) * 12 : 0;
    reiTrono({ e: leal ? 'happy' : 'focus', blink: false, look: -0.6, aceno: Math.max(0, ac), ...(leal ? { armR: 1.0, bendR: -0.4 } : {}) });
    pessoa('daniel', DAN_TR[0], DAN_TR[1], leal ? { e: 'sereno', blink: false, look: 0.5, lean: 12 * ease(t, 3.92, 4.3), aceno: 26 * ease(t, 3.92, 4.3), ...PEITO }
      : { e: talk(t, 2.6, 3.8) ? 'talk' : 'happy', blink: false, look: 0.6, pergaminho: true, armR: 0.9, bendR: -1.6 }, L, ES);
  } else if (t < 9.76) {
    // ——— 2 · a casa de Daniel: ele chega à janela aberta, ajoelha e ora; três reverências e o céu passa da manhã à tarde ———
    const ajo = t >= 6.24;
    const x = lerp(HX + 2.0, DAN_J[0], ease(t, 5.08, 6.2));
    const vezes = [6.32, 7.08, 8.08], ib = vezes.findIndex(v => t >= v && t < v + 0.6), b = ib >= 0 ? Math.sin((t - vezes[ib]) / 0.6 * Math.PI) : 0;
    pessoa('daniel', ajo ? DAN_J[0] : x, DAN_J[1], ajo ? { e: 'sereno', look: 0, sentado: true, lean: 16 * b, aceno: 28 * b, ...ORA } : { e: 'focus', blink: B(2), look: -0.5, ...SOLTO, ...passo(t, 7) }, L);
    { const [x, y, w, h, c, o] = t < 6.95 ? [HX - 0.8, 1.95, 1.4, 1.1, '#fff4d0', 0.55] : t < 8.0 ? [HX + 0.1, 1.05, 1.5, 0.8, '#fff6dc', 0.45] : [HX + 0.8, 1.95, 1.4, 1.1, '#ff9a40', 0.6 * (1 - ease(t, 8.6, 9.6) * 0.5)];
      SOLJ.visible = true; SOLJ.position.set(x, y, HZ - 3.48); SOLJ.rotation.set(0, 0, 0); SOLJ.scale.set(t < 8.0 ? w : -w, h, 1); SOLJ.material.color.set(c); SOLJ.material.opacity = o; }
    if (t >= 8.0) { // gente passando na rua, vendo
      const k = (t - 8.0);
      figurante(RUA_M[0], HX - 4.2 + k * 0.9, HZ + 3.6, RUA[0][Math.floor(t * 6) % 4], L);
      figurante(RUA_M[1], HX + 4.0 - k * 0.8, HZ + 4.4, RUA[1][Math.floor(t * 6 + 2) % 4], L);
    }
  } else if (t < 13.6) {
    // ——— 3 · os invejosos cochicham na frente; lá atrás o rei elogia Daniel; "inveja": cara amarrada; "inventou": um tem a ideia ———
    reiTrono({ e: 'happy', look: -0.6, armR: 1.0, bendR: -0.4 });
    pessoa('daniel', DAN_TR[0], DAN_TR[1], { e: 'happy', blink: B(2), look: 0.6, ...SOLTO }, L, ES);
    const inv = t >= 11.2, ideia = t >= 12.72;
    const pos = [[PX + 2.2, 2.6], [PX + 2.9, 2.85], [PX + 3.6, 2.6]];
    pessoa('inv1', pos[0][0], pos[0][1], ideia ? { e: 'happy', blink: false, look: 0.6, armL: 0.3, bendL: -0.3, armR: 2.6, bendR: -0.6 + Math.sin(t * 8) * 0.1 }
      : { e: inv ? 'angry' : talk(t, 9.8, 11.1) ? 'talk' : 'focus', blink: B(5), look: inv ? -0.8 : 0.7, ...(inv ? CRUZA : SOLTO) }, L);
    pessoa('inv2', pos[1][0], pos[1][1], { e: ideia ? 'surprised' : inv ? 'angry' : 'focus', blink: B(6), look: ideia ? -0.8 : -0.6, ...(inv && !ideia ? CRUZA : SOLTO) }, L);
    pessoa('inv3', pos[2][0], pos[2][1], { e: ideia ? 'happy' : inv ? 'angry' : talk(t, 10.2, 11.1) ? 'talk' : 'focus', blink: B(7), look: -0.8, ...(inv && !ideia ? CRUZA : SOLTO) }, L);
  } else if (t < 16.3) {
    // ——— 4 · "traiçoeira": os invejosos mostram o pergaminho ao rei e se curvam; o rei gosta; "ninguém podia pedir": o dedo dizendo não ———
    const curva = t >= 13.84 && t < 15.2, nao = t >= 15.76;
    reiTrono({ e: 'happy', look: 0, armR: curva ? 0.35 : 1.0, bendR: curva ? -0.6 : -0.4 });
    pessoa('inv1', INV_TR[1][0], INV_TR[1][1], { e: talk(t, 15.76, 16.3) ? 'talk' : 'happy', blink: false, look: 0.5, pergaminho: true, armR: 1.1, bendR: -1.4, ...(curva ? { lean: 10, aceno: 26 } : {}) }, L);
    pessoa('inv2', INV_TR[0][0], INV_TR[0][1], { e: 'happy', blink: B(6), look: 0.7, ...(curva ? { lean: 14, aceno: 30, ...ORA } : nao ? { armL: 0.3, bendL: -0.3, armR: 1.4, bendR: 1.4 + Math.sin(t * 12) * 0.25 } : SOLTO) }, L);
    pessoa('inv3', INV_TR[2][0], INV_TR[2][1], { e: 'happy', blink: B(7), look: 0.5, ...(curva ? { lean: -14, aceno: 30, ...ORA } : SOLTO) }, L);
  } else if (t < 19.28) {
    // o rei sela o decreto com o anel ("pedir"); "além do rei": mão no peito, todo orgulhoso
    const k = t < 16.64 ? 0 : t < 16.95 ? ease(t, 16.64, 16.95) : t < 17.3 ? 1 : 1 - ease(t, 17.3, 17.6);
    const orgulho = t >= 18.2;
    reiTrono(orgulho ? { e: 'ri', blink: false, look: 0, ...PEITO } : { e: 'focus', blink: false, look: 0, decreto: true, carimbo: k, selo: t >= 16.95 });
  } else if (t < 21.2) {
    // ——— 5 · a cova dos leões por fora: o paredão de pedra e a boca escura ———
  } else if (t < 24.04) {
    // dentro: os leões andam e "leões": o da frente ruge (sem dentes)
    const r = ease(t, 21.6, 21.85) * (1 - ease(t, 22.9, 23.3));
    leao(LEOES[0], t, { x: DX - 0.4, z: 0.6, ry: -1.0, boca: r, pitch: 0.15 * r, bravo: 1, olho: 0.9 });
    leao(LEOES[1], t, { x: DX - 1.6 + (t - 21.2) * 0.35, z: -1.4, ry: 0.15, walk: t * 5, bravo: 1, boca: 0.35 * r, yaw: -0.4 });
    leao(LEOES[2], t, { x: DX + 2.4 - (t - 21.2) * 0.3, z: -2.0, ry: Math.PI - 0.2, walk: t * 5 + 1, bravo: 1, yaw: 0.4 });
  } else if (t < 26.48) {
    // ——— 6 · o arauto lê a lei na rua; Daniel ouve calmo; "mesmo assim": assente e vira para casa ———
    figurante(ARAUTO_M, HX - 0.1, 1.6, ARAUTO[talk(t, 24.1, 25.9) ? 0 : 1], L);
    const ms = t >= 25.72;
    pessoa('daniel', HX + 1.4, 1.9, { e: ms ? 'sereno' : 'focus', blink: B(2), look: ms ? 0 : -0.6, aceno: ms ? 14 * Math.sin(clamp((t - 25.72) * 6, 0, Math.PI)) : 0, ...(ms ? ORA : SOLTO) }, L);
  } else if (t < 29.4) {
    // "continuou orando, janela aberta": Daniel abre as venezianas e se ajoelha diante da janela
    const ab = ease(t, 27.3, 27.9); vene(ab);
    const ajo = t >= 28.1;
    pessoa('daniel', DAN_J[0], DAN_J[1], ajo ? { e: 'sereno', look: 0, sentado: true, ...ORA }
      : { e: 'focus', blink: false, look: 0, ...(t >= 27.2 ? { armL: 1.3 + ab * 0.6, bendL: -0.4, armR: 1.3 + ab * 0.6, bendR: -0.4 } : SOLTO) }, L);
  } else if (t < 31.72) {
    // ——— 7 · os invejosos espiam por cima da mureta; "denunciaram": pulam, apontam para a janela onde Daniel ora ———
    pessoa('daniel', DAN_J[0], DAN_J[1], { e: 'sereno', look: 0, sentado: true, ...ORA }, L);
    const den = t >= 29.92, k = ease(t, 29.92, 30.2);
    const base = [[HX - 2.45, 2.6], [HX - 1.7, 2.75], [HX - 0.95, 2.6]];
    if (t < 30.72) ['inv1', 'inv2', 'inv3'].forEach((n, i) => pessoa(n, base[i][0], base[i][1], den ? { e: i === 1 ? 'angry' : 'happy', blink: false, look: 0.6, armL: 0.3, bendL: -0.3, armR: 1.75, bendR: 0.05, rubor: i === 1 ? 1 : 0 }
      : { e: 'focus', blink: false, look: 0.7, ...SOLTO }, L, lerp(-0.32, 0, k)));
  } else if (t < 33.16) {
    // ——— 8 · "o rei ficou péssimo": triste, mãos no rosto ———
    const pes = t >= 32.48;
    reiTrono({ e: 'sad', blink: false, look: 0, ...(pes ? MAOS : SOLTO), lagrima: pes ? ease(t, 32.6, 33.0) : 0 });
  } else if (t < 35.32) {
    // "tentou dar um jeito": o rei em pé, pede aos invejosos; "não rolou": eles mostram o lacre e balançam a cabeça; o rei desaba
    const nr = t >= 34.64, nao = t >= 33.75 && t < 34.95 ? Math.sin((t - 33.75) * 12) : 0, ag = Math.sin(t * 9);
    pessoa('rei', PX - 0.6, -0.5, nr ? { e: 'sad', blink: false, look: 0.5, lean: -4, pergaminho: true, lacre: true, armL: 0.3, bendL: -0.3, armR: 0.5, bendR: -0.9 }
      : { e: talk(t, 33.2, 34.6) ? 'talk' : 'confuso', blink: false, look: 0.6, pergaminho: true, lacre: true, armL: 1.5 + ag * 0.15, bendL: -0.5, armR: 1.0 + ag * 0.25, bendR: -1.5 }, L);
    pessoa('inv1', PX + 0.5, -0.8, { e: 'focus', blink: false, look: nao || -0.6, lean: nao * 3, ...CRUZA }, L);
    pessoa('inv2', PX + 1.4, -1.0, { e: 'focus', blink: false, look: nao || -0.6, lean: -nao * 3, ...CRUZA }, L);
  } else if (t < 37.88) {
    // ——— 9 · ao entardecer: o soldado leva Daniel até a boca; ele entra andando, calmo; o rei olha, triste ———
    const k = ease(t, 35.44, 37.6), anda = t >= 35.44 && t < 37.6;
    const z = lerp(CZ + 1.6, CZ - 2.6, k), escuro = ease(t, 36.5, 37.6);
    pessoa('daniel', CX - 0.1, z, { e: 'sereno', blink: false, look: 0, ...ORA, ...(anda ? passo(t, 6) : {}) }, mixc(L, '#2a1c14', escuro * 0.85));
    pessoa('rei', CX - 2.0, CZ + 2.6, { e: 'sad', blink: false, look: 0.7, ...MAOS }, L);
    sold(0, CX + 1.6, CZ + 1.6, SOLD[0].triste, L);
  } else if (t < 39.28) {
    // lá dentro: Daniel em pé, calmo; os leões chegam rosnando (só no começo)
    feixe(0.35);
    const k = ease(t, 37.9, 38.9);
    pessoa('daniel', DX - 0.3, 0.6, { e: 'sereno', blink: false, look: 0, ...ORA }, L);
    leao(LEOES[0], t, { x: DX + 2.6 - k * 0.6, z: -0.6, ry: Math.PI + 0.35, walk: k < 1 ? t * 5 : null, bravo: 1, boca: 0.3 + 0.2 * Math.sin(t * 3), pitch: -0.05 });
    leao(LEOES[1], t, { x: DX - 2.7 + k * 0.5, z: -1.0, ry: -0.45, walk: k < 1 ? t * 5 + 1 : null, bravo: 1, boca: 0.25 });
  } else if (t < 40.9) {
    // "sentença final": os soldados rolam a pedra e fecham a boca; o rei olha, triste
    const k = ease(t, 39.5, 40.5);
    pedra(lerp(PEDRA_ABRE, PEDRA_FECHA, k));
    sold(0, lerp(PEDRA_ABRE, PEDRA_FECHA, k) + PR + 0.35, CZ + 0.9, k < 1 ? SOLD[0].empD : SOLD[0].triste, L);
    sold(1, lerp(PEDRA_ABRE, PEDRA_FECHA, k) + PR - 0.4, CZ + 1.5, k < 1 ? SOLD[1].empD : SOLD[1].triste, L);
    pessoa('rei', CX - 1.9, CZ + 2.4, { e: 'sad', blink: false, look: 0.6, ...MAOS }, L);
  } else if (t < 42.2) {
    // ——— 10 · a noite: o rei sentado na cama, sem dormir, olhos abertos ———
    pessoa('rei', QX - 0.4, -1.0, { e: 'tired', blink: false, look: 0.3 * Math.sin(t * 1.5), sentado: true, ...MAOS }, L, 0.3);
  } else if (t < 43.6) {
    // de madrugada: o rei chega correndo; "abriram": os soldados rolam a pedra para o lado; o rei chama na boca
    const k = ease(t, 42.56, 43.4);
    pedra(lerp(PEDRA_FECHA, PEDRA_ABRE, k));
    const kr = ease(t, 42.2, 42.9);
    sold(0, lerp(PEDRA_FECHA, PEDRA_ABRE, k) + 0.3, CZ + 1.3, SOLD[0].empE, L);
    pessoa('rei', lerp(CX - 2.8, CX - 1.3, kr), CZ + 1.8, t < 42.9 ? { e: 'surprised', blink: false, look: 0.6, armL: 0.8, bendL: -1.2, armR: 0.8, bendR: -1.2, ...passo(t, 11) }
      : { e: 'talk', blink: false, look: 0.6, armL: 0.3, bendL: -0.3, armR: 1.7, bendR: -1.2 + Math.sin(t * 9) * 0.5 }, L);
  } else if (t < 46.0) {
    // ——— 11 · lá dentro, de manhã: Daniel inteiro e calmo, os leões deitados como gatões ———
    feixe(0.45);
    const in_ = t >= 43.96 && t < 44.84, cal = t >= 44.84 && t < 45.4, diz = t >= 45.4;
    pessoa('daniel', DX, 0.6, { e: diz ? (talk(t, 45.4, 46.0) ? 'talk' : 'happy') : cal ? 'sereno' : 'happy', blink: false, look: diz ? 0 : 0,
      ...(in_ ? SEILA : cal ? MAOS : diz ? { armL: 0.3, bendL: -0.3, armR: 1.4, bendR: -1.0 } : SOLTO) }, L);
    leao(LEOES[0], t, { x: DX + 1.75, z: -0.3, ry: Math.PI + 0.5, deita: 1, olho: 0.15, cauda: 0.4 });
    leao(LEOES[1], t, { x: DX - 1.8, z: -0.6, ry: -0.6, deita: 1, olho: 0.15, cauda: 0.4 });
    leao(LEOES[2], t, { x: DX + 0.3, z: -2.6, ry: 0.2, deita: 1, olho: 0.1, cauda: 0.3 });
  } else if (t < 48.21) {
    // "Deus fechou a boca dos leões": de noite, o anjo de luz toca o focinho do leão que rugia; a boca fecha; os leões deitam
    const fecha = ease(t, 46.4, 46.85), deita = ease(t, 46.9, 47.6);
    pessoa('daniel', DX - 1.1, -0.2, { e: 'sereno', blink: false, look: 0.5, sentado: true, ...ORA }, L);
    anjo(DX - 0.3, 0.2, { armR: 1.5 - 0.3 * deita, bendR: -0.2 });
    leao(LEOES[0], t, { x: DX - 0.3 + 0.62 + 1.15, z: -0.3, ry: Math.PI + 0.6, boca: 0.85 * (1 - fecha), bravo: 1 - fecha, deita, olho: lerp(1, 0.2, deita), pitch: 0.1 * (1 - fecha) });
    leao(LEOES[1], t, { x: DX + 2.6, z: -2.8, ry: Math.PI + 0.3, boca: 0.5 * (1 - fecha), bravo: 1 - fecha, deita: ease(t, 47.1, 47.8), olho: lerp(1, 0.2, ease(t, 47.1, 47.8)) });
  } else if (t < 51.12) {
    // ——— 12 · Daniel sai andando da cova, calmo; "a coisa mais normal do mundo": dá de ombros; o rei pula de alegria ———
    const k = ease(t, 48.25, 49.6), anda = t < 49.6, sai = t >= 49.2;
    const z = lerp(CZ - 2.6, CZ + 1.2, k), escuro = 1 - ease(t, 48.25, 49.0);
    pessoa('daniel', CX + 0.2, z, { e: sai ? 'happy' : 'sereno', blink: false, look: -0.3, ...(sai ? SEILA : SOLTO), ...(anda ? passo(t, 6) : {}) }, mixc(L, '#2a1c14', escuro * 0.85));
    const ale = t >= 49.9;
    pessoa('rei', CX - 1.5, CZ + 2.0, ale ? { e: 'ri', blink: false, look: 0.6, ...ERGUE, bob: -Math.abs(Math.sin((t - 49.9) * 7)) * 0.03 } : { e: 'surprised', blink: false, look: 0.6, ...MAOS }, L);
    sold(0, CX + 2.4, CZ + 1.4, t >= 49.4 ? SOLD[0].espanto : SOLD[0].firme, L);
  } else if (t < 53.92) {
    // ——— 13 · "o silêncio daquele lugar": a cova vazia, os leões dormindo enrolados, o rabo mexendo devagar ———
    feixe(0.4);
    leao(LEOES[0], t, { x: DX + 1.3, z: 0.2, ry: Math.PI + 0.8, deita: 1, olho: 0, cauda: 0.3 });
    leao(LEOES[1], t, { x: DX - 1.4, z: 0.0, ry: -0.9, deita: 1, olho: 0, cauda: 0.3 });
    leao(LEOES[2], t, { x: DX + 0.1, z: -2.2, ry: 0.15, deita: 1, olho: 0, cauda: 0.3 });
  } else if (t < 55.6) {
    // "sair dali vivo": Daniel ao sol, braços abertos, respirando fundo, feliz
    pessoa('daniel', CX - 0.3, 0.2, { e: t >= 54.84 ? 'happy' : 'sereno', blink: false, look: 0, ...(t >= 54.84 ? ABRE : SOLTO), bob: -0.01 * ease(t, 54.0, 54.8) }, L);
  } else {
    // ——— final: o rei abraça Daniel pelos ombros; Daniel com a mão no peito ("frio no peito"), os dois sorrindo ———
    pessoa('daniel', CX - 0.55, 0.0, { e: 'happy', blink: false, look: 0.3, ...(t >= 57.12 ? PEITO : SOLTO) }, L);
    pessoa('rei', CX + 0.12, 0.25, { e: 'happy', blink: false, look: -0.6, armL: 1.25, bendL: 0.35, armR: 0.3, bendR: -0.3 }, L);
  }
  for (const c of Object.values(cards)) if (c.m.visible) encara(c.m);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
