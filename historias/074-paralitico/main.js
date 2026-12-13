// 074 · A cura do paralítico de Cafarnaum (Marcos 2:1-12) — narração 071_cura-paralitico-cafarnaum.mp3 (65,92 s; a última palavra termina em 66,00) — estilo Cartoon 3D.
// Sem texto, letras ou números. Sem violência. Deus só como LUZ (a luz do perdão cai SOBRE o homem, vinda do buraco do teto, e fica no mesmo lugar em todos os planos da sala).
// Base: 066-corintios11/main.js (helpers ik/ikOut/reta/uvVis, auditoria()), + regras de 069 (céu em faixas de 5%, cabeça fora com tronco dentro, objeto pela mão),
// 070 (ângulo da câmera ≥ 35° para ajoelhado/deitado), 071 (objeto-chave cortado pela borda, piscada a ±0,3 s de palavra-chave), 072 (FATIA de quem não está no _foco).
// Dois lugares: a BEIRA DO LAGO em Cafarnaum (x = -200) e a CASA (x = 0, frente em z = +2,5, rua na frente; teto plano a 2,6 m com o buraco em HX).
// A MACA: grupo 3D (duas varas + lona creme). O homem deitado é o cartão 'homem' DEITADO sobre a lona: gira só em torno do eixo comprido da maca para encarar a câmera
// (de lado = cartão em pé; de cima = cartão deitado), com o travesseiro sempre para baixo. A maca anda SEMPRE pela mão: no chão, nas mãos de quem carrega (pontas das varas
// nas mãos, AUDIT ≤ 2,5% da largura) ou pendurada nas CORDAS, que passam pelas DUAS mãos de quem puxa ou solta (mão sobre mão: a mão que segura anda junto com a corda).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 66.72;   // áudio (65,92) + respiro de 0,8 s do render.sh
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#f0dcc0', 60, 260);
const cam = new THREE.PerspectiveCamera(42, W / H, 0.1, 900); scene.add(cam);   // near 0,1 (regra 49)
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
const textura = (cor, pinta, rep, rep2) => { const c = canvas(512, 512), g = c.getContext('2d'); g.fillStyle = cor; g.fillRect(0, 0, 512, 512); pinta(g); const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep2 ?? rep); return t; };
const brilhoCv = (r, g2, b) => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, `rgba(${r},${g2},${b},1)`); gr.addColorStop(1, `rgba(${r},${g2},${b},0)`); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; };
const glowMat = (cv, o = 0) => new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const esfera = (r, ws = 18, hs = 12) => new THREE.SphereGeometry(r, ws, hs);
const cil = (r0, r1, h, n = 12) => new THREE.CylinderGeometry(r0, r1, h, n);

// ——— céu (segue a câmera): dia claro de Cafarnaum. Horizonte azul-claro esverdeado, topo azul: nenhuma faixa cinza (regras 23/33/54/67) ———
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
for (let i = 0; i < 16; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5, base = [0, -200][i % 2];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 2 | 0) - 4) * 30 + rnd(i) * 10, 42 + rnd(i * 7) * 14, -130 - rnd(i * 3) * 40);
}
const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const barro = (cor = '#e2c89a', rep = 2) => textura(cor, g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, rep);
// o teto de terra batida com galhos (por cima): barro com riscos de palha
const tetoTx = textura('#b89a6a', g => { for (let i = 0; i < 420; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '240,220,170' : '110,80,50'},${.18 + rnd(i * 3) * .2})`; g.lineWidth = 2 + rnd(i) * 3; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512, a = (rnd(i * 5) - .5) * .6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 40, y + Math.sin(a) * 40); g.stroke(); } }, 2);
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function palmeira(x, z, h, y0 = 0) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor, y0 = 0) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
}

// ——— A CASA em Cafarnaum (x = 0): paredes de pedra caiada, porta na frente, teto plano (galhos + barro) a 2,6 m com o BURACO em HX ———
const RY = 2.6, RB = 2.38;                       // topo e fundo da laje do teto
const HX = -0.8, HZ = 0, HL = 0.95, HW = 0.45;   // o buraco: centro, meia-largura em x e em z
const DX = -2.35;                                // a porta (centro em x)
const FRENTE = new THREE.Group(); scene.add(FRENTE);   // a parede da frente (some no plano em corte, 08)
const TETO_G = new THREE.Group(); scene.add(TETO_G);
const TETO_F = new THREE.Group(); scene.add(TETO_F);
const TETO_X = new THREE.Mesh(new THREE.BoxGeometry(12, 0.22, 7), toon('#5a3e28')); TETO_X.position.set(0, RB + 0.11, 2.62 + 3.5); scene.add(TETO_X); TETO_X.visible = false;   // [074 rev] o forro que continua por cima da câmera no corte (só a parte de baixo aparece, no alto do quadro)   // a fatia da FRENTE do teto (z > 0,6) e as vigas de lá: some no corte
const TAMPAS = [];                                // as duas tampas do buraco (esteiras de galho e barro): giram pela aresta de trás
{
  const parede = barro('#e8dcc4', 2);
  add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: chaoTx('#d6bd84', 14) })), 0, 0, 8, 0);
  add(scene, new THREE.Mesh(box(6.8, 0.04, 4.8), toon('#ffffff', { map: chaoTx('#a88a60', 4) })), 0, 0.035, 0, 0);   // o chão de dentro (terra batida escura)
  add(scene, new THREE.Mesh(box(7.2, RB, 0.2), toon('#ffffff', { map: parede })), 0, RB / 2, -2.5, 0.03);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.2, RB, 5.2), toon('#ffffff', { map: parede })), s * 3.5, RB / 2, 0, 0.03);
  // a frente: dois panos de parede e a verga sobre a porta (1,1 m × 2,0 m)
  const wl = (DX - 0.55) - (-3.6), wr = 3.6 - (DX + 0.55);
  add(FRENTE, new THREE.Mesh(box(wl, RB, 0.2), toon('#ffffff', { map: parede })), -3.6 + wl / 2, RB / 2, 2.5, 0.03);
  add(FRENTE, new THREE.Mesh(box(wr, RB, 0.2), toon('#ffffff', { map: parede })), DX + 0.55 + wr / 2, RB / 2, 2.5, 0.03);
  add(FRENTE, new THREE.Mesh(box(1.1, RB - 2.0, 0.19), toon('#ffffff', { map: parede })), DX, 2.0 + (RB - 2.0) / 2, 2.5, 0);   // sem contorno (ficava uma linha solta na parede)
  add(FRENTE, new THREE.Mesh(box(1.3, 0.12, 0.3), toon('#8a6a44')), DX, 2.06, 2.52, 0.02);
  for (const s of [-1, 1]) add(FRENTE, new THREE.Mesh(box(0.1, 2.0, 0.26), toon('#8a6a44')), DX + s * 0.6, 1.0, 2.52, 0.02);
  for (const x of [0.6, 2.3]) add(FRENTE, new THREE.Mesh(box(0.55, 0.55, 0.06), toon('#5a3a22')), x, 1.55, 2.61, 0.02);   // janelinhas escuras
  // o teto: a laje em volta do buraco (4 peças), vigas por baixo (longe do buraco) e a borda de pedra
  const tm = toon('#ffffff', { map: tetoTx }), e = 0.12, T = RY - RB;
  const L0 = -3.62, L1 = 3.62, Z0 = -2.62, Z1 = 2.62, ZC = HZ + HW;   // [074 rev] a fatia da frente começa na beira do buraco: no corte, nada de laje entre a lente e o buraco   // ZC: daqui para a frente o teto é a "fatia da frente" (some no plano em corte)
  add(TETO_G, new THREE.Mesh(box(HX - HL - L0, T, ZC - Z0), tm), (L0 + HX - HL) / 2, RB + T / 2, (Z0 + ZC) / 2, 0.02);
  add(TETO_G, new THREE.Mesh(box(L1 - (HX + HL), T, ZC - Z0), tm), (HX + HL + L1) / 2, RB + T / 2, (Z0 + ZC) / 2, 0.02);
  add(TETO_G, new THREE.Mesh(box(2 * HL, T, (HZ - HW) - Z0), tm), HX, RB + T / 2 - 0.004, (Z0 + HZ - HW) / 2, 0.02);
  add(TETO_F, new THREE.Mesh(box(L1 - L0, T, Z1 - ZC), tm), 0, RB + T / 2 + 0.003, (ZC + Z1) / 2, 0.02);
  for (const [x, z, w, d] of [[HX - HL + 0.015, HZ, 0.03, 2 * HW], [HX + HL - 0.015, HZ, 0.03, 2 * HW], [HX, HZ - HW + 0.015, 2 * HL, 0.03]]) add(TETO_G, new THREE.Mesh(box(w, T + 0.01, d), new THREE.MeshBasicMaterial({ color: '#2e2018' })), x, RB + T / 2, z, 0);   // [074 rev] a borda de dentro do buraco, escura (lê como abertura)
  for (const z of [-2.0, -1.2]) add(TETO_G, new THREE.Mesh(box(7.0, 0.16, 0.18), toon('#6a4a30')), 0, RB - 0.08, z, 0.02);
  for (const z of [1.2, 2.0]) add(TETO_F, new THREE.Mesh(box(7.0, 0.16, 0.18), toon('#6a4a30')), 0, RB - 0.08, z, 0.02);
  // as tampas: cada uma cobre meio buraco (1,05 × 0,9); o pivô fica na aresta de TRÁS (z = HZ − HW), no topo do teto
  for (const s of [-1, 1]) { const piv = new THREE.Group(); piv.position.set(HX + s * HL / 2, RY - 0.01, HZ - HW); scene.add(piv);
    const m = add(piv, new THREE.Mesh(box(HL - 0.03, 0.09, 2 * HW - 0.02), toon('#ffffff', { map: tetoTx })), 0, -0.045, HW, 0.02);
    for (let i = 0; i < 4; i++) add(m, new THREE.Mesh(box(HL - 0.1, 0.03, 0.05), toon('#7a5a34')), 0, 0.05, -HW + 0.15 + i * 0.22, 0);   // galhos amarrados por cima
    const laco = add(piv, new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 8, 18), toon('#9a6a3a')), s * (HL / 2 - 0.12), 0.24, -2 * HW + 0.1, 0.012).scale.set(1, 1.4, 1);   // a alça: laço de corda em pé na quina de trás de fora
    piv.userData = { s, m, laco }; TAMPAS.push(piv); }
  // dentro: o banco comprido dos escribas (encostado na parede da direita), esteiras, nichos com lamparina, jarros
  add(scene, new THREE.Mesh(box(2.2, 0.52, 0.42), toon('#8a6a44')), 2.3, 0.26, -2.14, 0.03);
  add(scene, new THREE.Mesh(box(2.3, 0.06, 0.5), toon('#a8804e')), 2.3, 0.55, -2.14, 0.02);   // [rev2] o assento na altura do colo de quem senta
  for (const [x, z, c] of [[-2.4, -1.6, '#a84a3a']]) add(scene, new THREE.Mesh(box(1.4, 0.03, 0.9), toon(c)), x, 0.06, z, 0);
  for (const x of [-2.6, 1.6]) { add(scene, new THREE.Mesh(box(0.5, 0.12, 0.3), toon('#b89a70')), x, 1.65, -2.32, 0.02); add(scene, new THREE.Mesh(esfera(0.07, 10, 8), toon('#a8582a')), x, 1.75, -2.28, 0.012).scale.set(1.5, 0.6, 1); }
  for (const [x, z] of [[-3.05, -2.05], [-2.75, -2.15]]) add(scene, new THREE.Mesh(cil(0.16, 0.12, 0.5, 12), toon('#c0703a')), x, 0.25, z, 0.02);
  // a rua: casas vizinhas dos dois lados e do outro lado da rua, palmeiras, arbustos
  casa(-7.6, 0, 6, 3.0, 5, '#e6d4b0'); casa(7.4, 0, 6.5, 3.3, 5, '#ead8b4');
  casa(-6, 15, 7, 3.4, 5, '#e2c69a'); casa(3, 16, 8, 3.0, 5, '#e6cfa6'); casa(-13, 6, 5, 2.8, 6, '#e8d8b8'); casa(13, 6, 5, 3.0, 6, '#e2cca0');
  palmeira(5.2, 4.2, 4.8); palmeira(-5.3, 4.6, 5.2); palmeira(9.5, 11, 5.6); palmeira(-10.5, 11.5, 5.0);
  for (const [x, z] of [[4.4, 3.4], [-4.6, 3.6], [8.5, 9], [-9, 9]]) arbusto(x, z, 1.1);
  // morros atrás da cidade
  for (const [x, z, r, c] of [[-30, -60, 26, '#8aa86a'], [10, -70, 32, '#7a9a62'], [45, -60, 24, '#94b070']]) add(scene, new THREE.Mesh(esfera(r, 24, 12), toon(c)), x, -r * 0.55, z, 0).scale.set(1.4, 0.75, 1);
}
// o fundo escuro do buraco, visto de cima (a sala na sombra): só quando a câmera está acima do teto
const SOMBRA_BURACO = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(2 * HL, 2 * HW), new THREE.MeshBasicMaterial({ color: '#3a2a1e' })), HX, RB + 0.02, HZ, 0); SOMBRA_BURACO.rotation.x = -Math.PI / 2;
const BANCO_BOX = new THREE.Box3(V3(1.15, 0, -2.4), V3(3.45, 0.58, -1.9));
// a luz que entra pelo buraco (sol): coluna clara e poça no chão, SEMPRE no mesmo lugar (sobre a maca no chão) depois que o teto abre
const POCA = V3(HX, 0.06, HZ);

// ——— A BEIRA DO LAGO (x = -200): a água da Galileia, barcos, morros do outro lado, casas da cidade, o caminho de terra ———
const LX = -200;
{
  add(scene, new THREE.Mesh(box(200, 0.05, 120), toon('#4a8ab8')), LX, -0.05, -66, 0);
  for (let i = 0; i < 26; i++) add(scene, new THREE.Mesh(box(1.4 + rnd(i) * 2, 0.02, 0.06), toon('#cfe6f2')), LX - 14 + rnd(i * 3) * 30, 0.0, -9 - rnd(i * 7) * 30, 0);
  add(scene, new THREE.Mesh(box(80, 0.06, 7), toon('#ffffff', { map: chaoTx('#d8c08a', 10) })), LX, 0, -2.5, 0);
  add(scene, new THREE.Mesh(box(80, 0.06, 30), toon('#ffffff', { map: chaoTx('#cbb47c', 10) })), LX, 0.01, 16, 0);
  for (const [x, z, r, c] of [[-60, -110, 30, '#7a9a72'], [-10, -120, 36, '#86a47a'], [40, -112, 28, '#7a9670']]) add(scene, new THREE.Mesh(esfera(r, 24, 12), toon(c)), LX + x, -r * 0.6, z, 0).scale.set(1.6, 0.55, 1);
  // dois barcos de pesca na água
  for (const [x, z, s] of [[-3, -14, 1], [6, -24, 0.8]]) { const b = new THREE.Group(); scene.add(b); b.position.set(LX + x, 0.05, z); b.scale.setScalar(s);
    add(b, new THREE.Mesh(box(3.2, 0.5, 1.1), toon('#8a5a34')), 0, 0.2, 0, 0.03); add(b, new THREE.Mesh(cil(0.05, 0.05, 2.6, 8), toon('#6a4a30')), 0.2, 1.5, 0, 0.02);
    const v = add(b, new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.8), toon('#f2ead8', { side: THREE.DoubleSide })), 0.95, 1.6, 0, 0); }
  casa(LX - 9, 8, 5, 3.0, 4, '#e6d4b0'); casa(LX + 9, 9, 6, 3.2, 4, '#ead8b4'); casa(LX + 1, 13, 6, 3.4, 4, '#e2c69a');
  palmeira(LX - 5.5, 3.5, 5.0); palmeira(LX + 5.8, 4.2, 4.6);
  for (const [x, z] of [[-4, 2.8], [4.6, 3.2], [-7.5, 4]]) arbusto(LX + x, z, 1.0);
}

// ——— brilhos aditivos (pools): q = quente (sol do buraco, lamparinas), p = luz do perdão (só ela é "luz divina") ———
const mkPool = (n, cor) => { const cv = brilhoCv(...cor); return Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(cv)); m.visible = false; scene.add(m); return m; }); };
const POOLS = { q: mkPool(40, [255, 226, 160]), p: mkPool(24, [255, 196, 80]), f: mkPool(24, [255, 236, 150]) };   // [074 rev] p = luz do PERDÃO (ouro saturado, ≠ do sol pálido); f = faíscas
const _gi = { q: 0, p: 0, f: 0 };
let _parts = [];
function glowT(tipo, x, y, z, s, o, sy) { const m = POOLS[tipo][_gi[tipo]++]; if (!m || o <= 0.001) return null; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = Math.min(1, o); return m; }
// [regra 28/61] luz que desce = COLUNA alongada vinda de cima (de fora do quadro / do buraco) + poça achatada no chão, nunca um disco
function coluna(tipo, x, z, y0, o, larg = 0.8, alto = 9) {
  if (o <= 0.001) return;
  const n = 4, h = alto / n;
  for (let i = 0; i < n; i++) glowT(tipo, x, y0 + h * (i + 0.5), z, larg, 0.5 * o, h * 1.7);
  glowT(tipo, x, y0 + alto / 2, z, larg * 0.42, 0.55 * o, alto * 1.05);
  glowT(tipo, x, y0 + 0.03, z, larg * 1.9, 0.35 * o, larg * 0.42);
}
const pulso = (t, t0, d = 0.6) => t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0;

// ——— A MACA: lona creme listrada entre duas varas; origem = o centro da face de CIMA da lona; eixo comprido = x local (cabeça em −x) ———
const MB = 0.66, MW2 = 0.31, MV = 0.77, MVZ = 0.33;   // [074 rev] maca mais curta (o grupo de quatro cabe com ≥ 25% atravessando 1/3 do quadro)   // meia-lona (x), meia-largura (z), meia-vara (x), z das varas
const MACA = new THREE.Group(); scene.add(MACA);
{
  const lona = textura('#efe4c8', g => { g.fillStyle = 'rgba(160,90,50,.55)'; for (let i = 0; i < 6; i++) g.fillRect(0, 30 + i * 84, 512, 14); }, 1);
  add(MACA, new THREE.Mesh(box(2 * MB, 0.05, 2 * MW2), toon('#ffffff', { map: lona })), 0, -0.025, 0, 0.02);
  for (const s of [-1, 1]) { const v = add(MACA, new THREE.Mesh(cil(0.035, 0.035, 2 * MV, 10), toon('#7a5230')), 0, -0.02, s * MVZ, 0.015); v.rotation.z = Math.PI / 2; }
  for (const sx of [-1, 1]) add(MACA, new THREE.Mesh(box(0.06, 0.04, 2 * MVZ + 0.06), toon('#6a4428')), sx * (MB + 0.02), -0.03, 0, 0.012);   // travessas
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(MACA, new THREE.Mesh(box(0.06, 0.08, 0.06), toon('#6a4428')), sx * (MB - 0.05), -0.08, sz * MVZ, 0.01);   // pés curtos
}
const MACA_CHAO = 0.12;   // altura da lona com a maca pousada no chão (pés de 0,08)
const pontaVara = (sx, sz) => MACA.localToWorld(V3(sx * MV, -0.02, sz * MVZ));   // ponta da vara (onde a mão segura)
const canto = (sx, sz) => MACA.localToWorld(V3(sx * (MB - 0.02), 0.0, sz * (MW2 - 0.02)));
const NO = sx => MACA.localToWorld(V3(sx * 0.62, 0.62, 0));                         // o nó da forquilha de cada ponta (as duas cordinhas dos cantos sobem até ele)
function poeMaca(P, yaw = 0) { MACA.visible = true; MACA.position.copy(P); MACA.rotation.set(0, yaw, 0); MACA.updateMatrixWorld(true); }

// ——— as CORDAS: tubos refeitos a cada quadro (marrom com contorno escuro); polilinha que passa pelas mãos ———
const cordaMat = toon('#9a6a3a'), cordaInk = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
const CORDAS = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(new THREE.BufferGeometry(), cordaMat), o = new THREE.Mesh(new THREE.BufferGeometry(), cordaInk); m.add(o); m.visible = false; scene.add(m); return m; });
let _ci = 0;
function corda(pts, r = 0.016) { const m = CORDAS[_ci++]; if (!m) return; const c = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.05);
  m.geometry.dispose(); m.children[0].geometry.dispose(); m.geometry = new THREE.TubeGeometry(c, Math.max(8, pts.length * 10), r, 6, false); m.children[0].geometry = new THREE.TubeGeometry(c, Math.max(8, pts.length * 10), r + 0.009, 6, false); m.visible = true; }
// as duas forquilhas (canto → nó → canto) de cada ponta
function forquilhas() { for (const sx of [-1, 1]) { const N = NO(sx); corda([canto(sx, -1), N, canto(sx, 1)].map((p, i) => i === 1 ? p : p), 0.012); } }
const ROLO = [0, 1].map(() => { const g = new THREE.Group(); add(g, new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.035, 8, 20), cordaMat), 0, 0.04, 0, 0.012).rotation.x = Math.PI / 2; add(g, new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.035, 8, 20), cordaMat), 0, 0.1, 0, 0.012).rotation.x = Math.PI / 2; g.visible = false; scene.add(g); return g; });

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  homem: { pele: '#d9a87e', manto: '#6a86b0', faixa: '#3a4a6a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  a1: { pele: '#c99a72', manto: '#5a8a4a', faixa: '#3a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  a2: { pele: '#e2b48c', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#5a3a22', estilo: 'curto' },
  a3: { pele: '#b98a62', manto: '#7a5a9a', faixa: '#3a2a4a', cabelo: '#1e1612', estilo: 'curto', barba: '#3a2a20' },
  a4: { pele: '#d9a87e', manto: '#3a8a8a', faixa: '#1e4a4a', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  // os escribas: túnica escura com barra dourada, turbante claro, barba comprida (figurino de "mestre da lei")
  e1: { pele: '#d9a87e', manto: '#2e3a5e', barra: '#d8b040', faixa: '#d8b040', cabelo: '#8a8680', estilo: 'curto', barba: '#b8b4ac', turbante: '#ece4d0', turbante2: '#2e3a5e' },
  e2: { pele: '#c99a72', manto: '#5a2a3a', barra: '#d8b040', faixa: '#d8b040', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#ece4d0', turbante2: '#5a2a3a' },
  e3: { pele: '#e2b48c', manto: '#34503e', barra: '#d8b040', faixa: '#d8b040', cabelo: '#5a3a22', estilo: 'curto', barba: '#5a3a22', turbante: '#ece4d0', turbante2: '#34503e' },
  // o povo da frente (cartões cheios nos planos de reação)
  p1: { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  p2: { pele: '#b98a62', manto: '#a84a4a', faixa: '#f2e6c8', cabelo: '#1e1612', estilo: 'curto', barba: '#3a2a20' },
  p3: { pele: '#d0a07a', manto: '#3a7a6a', barra: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#a85a5a', cilios: true },
  p4: { pele: '#d9a87e', manto: '#9a8a5a', faixa: '#5a4a2a', cabelo: '#c8c4bc', estilo: 'careca', barba: '#d8d4cc', rugas: true },
};
const HD = { jesus: 2.5, homem: 2.5, a1: 1.6, a2: 1.6, a3: 1.6, a4: 1.6, e1: 1.8, e2: 1.8, e3: 1.8, p1: 1.6, p2: 1.6, p3: 1.6, p4: 1.6 };
const ESC = {};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1.25, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q, deitado: false };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
const _maos = {};
function poe(k, x, z, y = 0) { const m = cards[k].m; cards[k].deitado = false; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function desenha(k, p, luzc) { const c = cards[k]; c.m.visible = true; c.m.material.color.set(luzc);
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true; }
function pessoa(k, x, z, p, luzc, y = 0) {
  if (semPiscar(_t) && p.blink && _foco.includes(k)) p = { ...p, blink: false };   // [regra 66] ninguém do foco pisca a ±0,3 s de uma palavra-chave
  poe(k, x, z, y); desenha(k, p, luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.agacha ? 0 : (p.sentado === true ? 1 : +p.sentado || 0), sdv: p.sentadoDesce || 150, agacha: p.agacha ? +p.sentado || 0 : 0, ch: p.chao === true ? 1 : +p.chao || 0, e: p.e, blink: !!p.blink, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0,
    look: p.look || 0, cabeca: p.cabeca || 0, arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 }, sd).mao; return poseCartao(k, u, v); });
}
// ——— o homem DEITADO na maca: o cartão gira só em torno do eixo comprido da maca para encarar a câmera; o lado do travesseiro (u pequeno) fica para BAIXO.
//     Origem do cartão (os pés, v = 1000) na ponta dos pés da lona; a cabeça (v = 150) na ponta −x (onde fica o travesseiro). ———
function deitaHomem(p, luzc) {
  const c = cards.homem, m = c.m; c.deitado = true; desenha('homem', { semSombra: true, travesseiro: '#e8d8b0', cobertor: '#b8584a', ...SOLTO, ...p }, luzc);
  _pose.homem = { deitado: true, e: p.e, blink: !!p.blink, cima: p.cima || 0, look: p.look || 0 };
  const A = MACA.localToWorld(V3(-1, 0, 0)).sub(MACA.localToWorld(V3(0, 0, 0))).normalize();   // pés → cabeça
  const O = MACA.localToWorld(V3(0, 0, 0)), Cd = cam.position.clone().sub(O);
  let n = Cd.sub(A.clone().multiplyScalar(Cd.dot(A))).normalize(), x = A.clone().cross(n);
  if (x.y < 0) { n.negate(); x.negate(); }
  const B = new THREE.Matrix4().makeBasis(x, A, n); m.quaternion.setFromRotationMatrix(B); m.scale.setScalar(ESC_D);
  m.position.copy(O).addScaledVector(A, -0.66).add(V3(0, 0.3 * ESC_D * Math.abs(x.y) + 0.035, 0)).addScaledVector(n, 0.02); m.updateMatrixWorld(); _maos.homem = [];
}
const ESC_D = 0.83;   // o homem deitado um pouco menor (a maca fica mais curta: o grupo cabe no quadro com ≥ 25% da altura)
const noCartaoDeitado = (u, v) => cards.homem.m.localToWorld(V3((u - 300) * 0.002, (1000 - v) * 0.002, 0));
// posição do ombro, cotovelo e mão no cartão (a mesma geometria do toon2.js)
const OMBRO = { '-1': 214, '1': 386 };
function bracoPos(p, side, desc = 0) { const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
  const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120; return { sh: [sx, 455 + desc], cot: [ex, ey + desc], mao: [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120 + desc] }; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
// deslocamento do desenho pela pose: ajoelhado 210, sentado SDV (sentadoDesce), girado pelo lean (pivô no pé)
const desceDe = po => 210 * (po.aj || 0) + (po.aj ? 0 : 330 * (po.ch || 0) + (po.ch ? 0 : (po.sdv || 150) * ((po.sd || 0) + (po.agacha || 0))));
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + desceDe(po) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
  return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
const rostoCartao = (k, du = 0, dv = 0) => cards[k].deitado ? noCartaoDeitado(300 + du, 292 + dv) : poseCartao(k, 300 + du, 292 + dv);
const topoCartao = k => cards[k].deitado ? noCartaoDeitado(300, 150) : poseCartao(k, 300, 150);
const passo = (t, f = 6.5, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const _angPad = P => ({ armL: P.armL ?? 0.3, bendL: P.bendL ?? -0.3, armR: P.armR ?? 0.3, bendR: P.bendR ?? -0.3 });
function ikRamo(side, u, v, s) { const sx = OMBRO[side], dx = u - sx, dv = v - 455, d = Math.min(Math.hypot(dx, dv), 240), phi = Math.atan2(dx, dv), al = Math.acos(d / 240), a1 = phi + s * al, a2 = phi - s * al;
  return side < 0 ? { armL: a1 * side, bendL: (a2 - a1) * side } : { armR: a1 * side, bendR: (a2 - a1) * side }; }
// [066] cotovelo SEMPRE para fora (o mesmo lado em todos os quadros: regra 48)
const ikOut = (side, u, v) => { const r = [1, -1].map(q => ikRamo(side, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO, ...x }, side).cot[0] * side); return c[0] >= c[1] ? r[0] : r[1]; };
// [074 rev · regras 3/4/82] cotovelo para BAIXO (o ramo com o cotovelo mais baixo no desenho): a mão sobe na frente do peito sem o cotovelo subir
const ikB = (side, u, v) => { const r = [1, -1].map(q => ikRamo(side, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO, ...x }, side).cot[1]); return c[0] >= c[1] ? r[0] : r[1]; };
const ramoBaixo = (side, u, v) => { const r = [1, -1].map(q => bracoPos({ ...SOLTO, ...ikRamo(side, u, v, q) }, side).cot[1]); return r[0] >= r[1] ? 1 : -1; };
const retaB = (side, a, b, k) => ikRamo(side, lerp(a[0], b[0], clamp(k)), lerp(a[1], b[1], clamp(k)), ramoBaixo(side, b[0], b[1]));   // o RAMO do cotovelo fica fixo no caminho todo (sem troca de lado, regra 48)
const PENDE = { ...ikB(-1, 196, 688), ...ikB(1, 404, 688) };   // braços soltos, retos ao lado do corpo (sem cotovelo para fora)
// [regra 5] a mão anda em linha reta do alvo de A ao de B, cotovelo para fora o tempo todo
const reta = (A, B, k) => { k = clamp(k); const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR', a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao;
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; }
    Object.assign(o, ikOut(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k))); }
  const P = k > 0.5 ? B : A; for (const f of ['palmas', 'dedo', 'dedoE', 'concha']) if (P[f]) o[f] = P[f]; return o; };
// mão até onde o ponto do mundo APARECE para a câmera, no plano do cartão: [u, v] no espaço do DESENHO (sem o deslocamento da pose; sem lean)
//   po = a pose que o cartão VAI ter (ajoelhado, sentado/sentadoDesce, lean, bob): a conta inversa do poseCartao. O cartão já precisa estar posto (poe) e a câmera, pronta.
function uvVis(k, Wp, po = {}) { const m = cards[k].m, a0 = yawDe(m), n = V3(Math.sin(a0), 0, Math.cos(a0)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), Q = C.clone().add(d.multiplyScalar(tt)), [u1, v1] = paraCartao(k, Q);
  const a = (po.lean || 0) * Math.PI / 180, du1 = u1 - 300, dv1 = v1 - 975, du = du1 * Math.cos(a) + dv1 * Math.sin(a), dv = -du1 * Math.sin(a) + dv1 * Math.cos(a);
  const pq = { aj: po.ajoelhado === true ? 1 : +po.ajoelhado || 0, sd: po.sentado === true ? 1 : +po.sentado || 0, agacha: 0, sdv: po.sentadoDesce || 150, ch: po.chao === true ? 1 : +po.chao || 0 };
  return [300 + du, 975 + dv - desceDe(pq) - (po.bob || 0) * 1000]; }
const maoDe = (P, sd) => bracoPos(_angPad(P), sd).mao;
const alcance = (sd, u, v) => Math.hypot(u - OMBRO[sd], v - 455) <= 236;
// gestos de pé
const NAO_P = { armL: 0.3, bendL: -0.3, ...ikOut(1, 370, 520), palmas: 'd' };
const PALMA_D = { armL: 0.3, bendL: -0.3, ...ikOut(1, 505, 560), palmas: 'd' };           // "tu": a palma aberta estendida para quem está à direita na tela (regra 58: palma para cima)
const PALMA_E = { armR: 0.3, bendR: -0.3, ...ikOut(-1, 95, 560), palmas: 'e' };
const CONCHA_D = { armL: 0.3, bendL: -0.3, ...ikOut(1, 500, 560), concha: 'd' };          // [regra 58] "tu": mão estendida com a palma PARA CIMA (concha), na direção de quem é apontado
const CONCHA_E = { armR: 0.3, bendR: -0.3, ...ikOut(-1, 100, 560), concha: 'e' };
const ESPANTO_P = { ...ikOut(-1, 230, 590), ...ikOut(1, 370, 590), palmas: true };       // palmas abertas à frente do peito (espanto sem festa: regra 36)
const MARAVILHA_P = { ...ikOut(-1, 150, 560), ...ikOut(1, 450, 560), concha: true };   // [074 rev] palmas PARA CIMA, abertas para os lados (a palma vertical para a lente lia como "pare")
const CRUZA = { cruza: true };
const B = (t, s) => { const per = 2.2 + rnd(s) * 1.4; return ((t + rnd(s + 1) * per) % per) < 4 / 30; };
const OLHOS_FALA = { falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'duvida', maravilhaFala: 'maravilha', falaMedo: 'medo', falaTriste: 'sad', falaChoque: 'choque', falaSereno: 'semi' };
let _falaErr = [];
const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) _falaErr.push(`fala(${A} ↔ ${B0})`); return (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B0; };
const nega = (t, a, b, amp = 14) => t >= a && t < b ? Math.sin((t - a) * 15) * amp * Math.sin(Math.PI * clamp((t - a) / (b - a))) : 0;
// [regra 66] palavras-chave (verbo ou chegada): ninguém do _foco pisca a ±0,3 s delas
const KW = [1.44, 2.0, 4.08, 4.40, 6.68, 8.08, 10.72, 12.0, 13.28, 14.72, 16.24, 16.72, 17.28, 17.76, 18.68, 19.12, 20.0, 20.44, 22.92, 23.72, 25.36, 28.16, 29.32, 34.04, 34.36, 36.72, 38.72, 39.44, 41.2, 41.6, 43.04, 43.8, 44.24, 44.84, 47.6, 48.24, 48.56, 49.32, 49.52, 51.68, 54.32, 54.96, 56.88, 57.6, 59.16, 62.28, 62.68, 64.92, 65.12];
function semPiscar(t) { return KW.some(w => Math.abs(t - w) < 0.3); }

// ——— figurantes (sprites leves que viram para a câmera), de 069 ———
const SPR_D = [
  { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  { pele: '#b98a62', manto: '#6a5a4a', faixa: '#3a2e26', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  { pele: '#e2b98f', manto: '#c87a5a', faixa: '#5a3a1a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  { pele: '#d0a07a', manto: '#3a7a6a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#a85a5a', cilios: true },
  { pele: '#c99a72', manto: '#9a6a3a', faixa: '#4a3a2a', cabelo: '#4a2c1a', estilo: 'curto', turbante: '#e8dcc0', turbante2: '#9a6a3a' },
  { pele: '#e2b48c', manto: '#7a7aa8', faixa: '#3a3a5a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  { pele: '#b98a62', manto: '#b8a060', barra: '#6a4a2a', cabelo: '#1e1612', estilo: 'longo', capuz: '#5a7aa8', cilios: true },
  { pele: '#d9a87e', manto: '#a84a4a', faixa: '#f2e6c8', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  { pele: '#e8bf94', manto: '#5a8a4a', faixa: '#e0b84a', cabelo: '#5a3418', estilo: 'curto' },
];
const SW = 320, SHh = 400;
function sprCanvas(p, D) { const c = canvas(SW, SHh), g = c.getContext('2d'); g.scale(SW / 800, SHh / 1000); g.translate(100, 0); drawRobed(g, p, D); return c; }
const SPR_MAT = [];
// quadros: 0–5 andando (calmo); 6 calmo olhando para a esquerda; 7 calmo para a direita; 8 choque calado; 9 choque (boca em O) com as palmas; 10 falaChoque com as palmas; 11 pulo (olhar para cima)
const FR = { walk: 0, olhaE: 6, olhaD: 7, mudo: 8, choque: 9, fala: 10, pulo: 11 };
SPR_D.forEach((D, v) => { const lk = (rnd(v * 9) - 0.5) * 0.8, lista = [];
  for (let f = 0; f < 6; f++) lista.push(sprCanvas({ e: 'calmo', look: lk, walk: f / 6 * Math.PI * 2, ...SOLTO }, D));
  lista.push(sprCanvas({ e: 'calmo', look: -0.7, ...SOLTO }, D));
  lista.push(sprCanvas({ e: 'calmo', look: 0.7, ...SOLTO }, D));
  lista.push(sprCanvas({ e: 'choqueMudo', look: lk * 0.5, ...SOLTO }, D));
  lista.push(sprCanvas({ e: 'maravilha', look: lk * 0.5, queixo: -0.35, ...MARAVILHA_P }, D));
  lista.push(sprCanvas({ e: 'maravilhaFala', look: lk * 0.5, queixo: -0.35, ...MARAVILHA_P }, D));
  lista.push(sprCanvas({ e: 'calmo', look: 0, cima: 0.6, armL: 0.5, bendL: -0.2, armR: 0.5, bendR: -0.2 }, D));
  SPR_MAT.push(lista.map(c => new THREE.MeshBasicMaterial({ map: tex(c), alphaTest: 0.5, side: THREE.DoubleSide })));
});
const sprGeo = new THREE.PlaneGeometry(1.6, 2.0); sprGeo.translate(0, 1.0, 0);
const SPR = Array.from({ length: 40 }, (_, i) => { const m = new THREE.Mesh(sprGeo, SPR_MAT[i % 10][0]); m.visible = false; scene.add(m);
  return { m, v: i % 10, ph: rnd(i * 4.1) * 6 }; });
function sprPoe(s, x, z, fr, y = 0) { s.m.visible = true; s.m.material = SPR_MAT[s.v][fr]; s.m.position.set(x, y, z); }
function sprVira(s) { const P = s.m.position; s.m.rotation.set(0, Math.atan2(cam.position.x - P.x, cam.position.z - P.z), 0); }
const andaFr = (t, s, f = 6.5) => (Math.floor((t * f + s.ph) / (Math.PI * 2) * 6) % 6 + 6) % 6;
const FIG = SPR;

// ——— câmera e luz ———
let _alvo = V3(0, 0, 0);
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
// câmera que olha para o alvo de uma direção (azimute az em graus, 0 = de frente, +z; elevação el em graus) à distância d, com fov
function camOrb(alvo, az, el, d, fov) { const a = az * Math.PI / 180, e = el * Math.PI / 180; camAt([alvo[0] + d * Math.cos(e) * Math.sin(a), alvo[1] + d * Math.sin(e), alvo[2] + d * Math.cos(e) * Math.cos(a)], alvo, fov); }
function camOrbMove(t, a, b, A0, A1) { const k = sm((t - a) / (b - a)), m = (x, y) => Array.isArray(x) ? x.map((v, i) => lerp(v, y[i], k)) : lerp(x, y, k); camOrb(m(A0[0], A1[0]), m(A0[1], A1[1]), m(A0[2], A1[2]), m(A0[3], A1[3]), m(A0[4], A1[4])); }
const AMB = {
  dia: { top: '#3a82d6', hor: '#bfe2f0', hs: '#ffffff', hg: '#8a7a58', hi: 2.1, kc: '#fff4e0', ki: 1.8, luz: '#fffaf0', fog: '#dfe9e6', nuv: '#ffffff' },
  dentro: { top: '#3a82d6', hor: '#bfe2f0', hs: '#fff0dc', hg: '#6a5440', hi: 2.05, kc: '#ffe8c8', ki: 1.5, luz: '#fff4e6', fog: '#5a4a3a', nuv: '#ffffff' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki; scene.fog.color.set(a.fog);
  nuvMat.color.set(a.nuv); nuvMat.emissive.set(a.nuv); return a.luz;
}
const LUZ_SALA = new THREE.PointLight('#ffd8a0', 0, 9, 1.2); LUZ_SALA.position.set(0.5, 2.0, 0.8); scene.add(LUZ_SALA);

// ——— AUDIT: a auditoria() de 066 (cortado, bloqueado, altura, cabeça baixa, partícula, glow, cabeça fora do canvas, ajoelhado/sentado com câmera baixa, citado fora do foco,
//     luz divina em disco / sobre a cabeça / colada na borda, fala com olhos diferentes, sobrancelha de raiva, cotovelo que troca de lado) + 069 (céu em faixas de 5%, cabeça fora do
//     topo com o tronco dentro, objeto pela mão) + 070 (ângulo ≥ 35°) + 071 (objeto-chave cortado, piscada na palavra-chave) + 072 (FATIA) + as regras NOVAS da 074 (maca e cordas).
//     Cada regra nova tem um caso em testeQuebra() que PRECISA falhar (?teste=…). ———
const CITA = [
  [1.12, 2.72, ['jesus']],                                   // "Jesus voltou pra Cafarnaum"
  [10.53, 12.0, ['a1', 'a2']],                               // "chegam quatro pessoas": os dois da frente atravessam o quadro (o resto vem fora dele)
  [12.0, 13.84, ['a1', 'a2', 'a3', 'a4']],                   // "carregando um paralítico na maca"
  [22.56, 26.40, ['jesus']],                                 // "Jesus olha aquilo e manda: seus pecados tão perdoados"
  [27.12, 30.32, ['e1', 'e2']],                              // "uns escribas ali sentados ficam por dentro fervendo"
  [33.72, 34.88, ['jesus']],                                 // "Jesus saca o pensamento deles"
  [47.09, 49.92, ['homem']],                                 // "a pessoa levanta, pega a maca e sai andando"
];
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _t = 0, _titulo = false, _partida = null, _objBox = null, _objNome = '', _espanto = false;
let _macaSup = null, _cordaReg = [], _tampaReg = [], _macaAnt = null, _cotAnt = null, _tampaAnt = null, _cordaAnt = null;
const OBST = [{ o: 'banco', b: BANCO_BOX }, { o: 'parede do fundo', b: new THREE.Box3(V3(-3.6, 0, -2.6), V3(3.6, RB, -2.4)) },
  { o: 'parede da esquerda', b: new THREE.Box3(V3(-3.6, 0, -2.6), V3(-3.4, RB, 2.6)) }, { o: 'parede da direita', b: new THREE.Box3(V3(3.4, 0, -2.6), V3(3.6, RB, 2.6)) }];
const PAREDE_FRENTE = [new THREE.Box3(V3(-3.6, 0, 2.4), V3(DX - 0.55, RB, 2.6)), new THREE.Box3(V3(DX + 0.55, 0, 2.4), V3(3.6, RB, 2.6))];
const TETO_BOX = new THREE.Box3(V3(-3.62, RB, -2.62), V3(3.62, RY, 2.62)), BURACO = new THREE.Box3(V3(HX - HL, RB - 0.1, HZ - HW), V3(HX + HL, RY + 0.1, HZ + HW));
const GLOWS = [...POOLS.q];
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const projV = P => proj(P.x, P.y, P.z);
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora', 'reverente', 'falaChora'];
const RAIVA = ['focus', 'falaFocus', 'corajoso', 'falaCorajoso', 'firme', 'falaFirme', 'angry', 'bravo'];   // [regra 39] sobrancelha de raiva: ninguém nesta história
const SORRI = ['alegre', 'falaAlegre', 'happy', 'ri', 'serenoSorri'];
function caixaTela(lista, extra = []) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); for (const P of extra) b.expandByPoint(P); if (b.isEmpty()) return null;
  let x0 = 9, x1 = -9, y0 = 9, y1 = -9, atras = false;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z); if (p[2] > 1) atras = true; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  return { x0, x1, y0, y1, atras }; }
// o ponto (mundo) está escondido atrás de um cartão em pé ou de um figurante mais perto da câmera?
function atrasDeCartao(Pw, vis, ignora = []) { const Pp = projV(Pw), dP = cam.position.distanceTo(Pw);
  const lista = [...vis.filter(([o, oc]) => !ignora.includes(o) && !oc.deitado).map(([o, oc]) => [o, oc.m, topoCartao(o)]), ...FIG.filter(f => f.m.visible).map((f, i) => [`figurante ${i}`, f.m, null])];
  for (const [o, om, oT0] of lista) { if (cam.position.distanceTo(om.position) > dP - 0.05) continue; const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = oT0 || V3(oQ.x, oQ.y + 1.7 * os, oQ.z);
    const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0], yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
    if (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt) return o; }
  return null; }
const dTela = (A, Bp) => { const a = projV(A), b = projV(Bp); return Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2; };   // em fração da LARGURA
const lumHex = h => { const x = new THREE.Color(h).getHex(); return 0.299 * (x >> 16 & 255) + 0.587 * (x >> 8 & 255) + 0.114 * (x & 255); };
function auditoria() {
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  const figs = FIG.filter(f => f.m.visible);
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, prot: _prot || _foco[0] || null, titulo: _titulo || undefined,
    fechados: vis.filter(([k]) => FECHA.includes((_pose[k] || {}).e)).map(([k]) => k),
    passos: vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => ({ k, x: c.m.position.x, z: c.m.position.z })),
    cima: Object.fromEntries(_cima.map(k => [k, cards[k].m.visible ? (_pose[k] || {}).cima || 0 : -1])), caixas: [], particulas: [] };
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    if (c.deitado) continue;   // o homem deitado tem a conferência própria (DEITADO, abaixo)
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position;
    const T = topoCartao(k), Fw = rostoCartao(k), topo = T.y - P.y;
    // [074 rev] "inteiro" pelo DESENHO de verdade: o corpo (u 130–470, dos pés ao topo da cabeça) + cotovelos e mãos (com o raio da mão), já com a pose
    const ar = (_pose[k] || {}).arms || SOLTO, pts = [[130, 940], [470, 940], [130, 150], [470, 150]];
    for (const sd of [-1, 1]) { const b = bracoPos(ar, sd); pts.push([b.cot[0] - 20, b.cot[1]], [b.cot[0] + 20, b.cot[1]], [b.mao[0] - 26, b.mao[1]], [b.mao[0] + 26, b.mao[1]]); }
    const xs = pts.map(([u, v]) => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z)[0]; });
    const yTopo = proj(T.x, T.y, T.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(Fw.x, Fw.y, Fw.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    const bloqueadores = [...vis.filter(([o, oc]) => o !== k && !oc.deitado).map(([o, oc]) => [o, oc.m, topoCartao(o)]), ...figs.map((f, i) => [`figurante ${i}`, f.m, null])];
    for (const [o, om, oT0] of bloqueadores) { const d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = oT0 || V3(oQ.x, oQ.y + 1.7 * os, oQ.z);
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    // [074] a MACA (lona) entre a câmera e o rosto também bloqueia
    if (!bloq && visivel(MACA)) { const ray = new THREE.Ray(cam.position.clone(), Fw.clone().sub(cam.position).normalize()), bx = new THREE.Box3().setFromObject(MACA.children[0], true), hit = ray.intersectBox(bx, V3());
      if (hit && cam.position.distanceTo(hit) < cam.position.distanceTo(Fw) - 0.05) bloq = 'maca'; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    // mão de OUTRO personagem no rosto
    const fr = 0.24 * s, cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * fr * ax, Fw.y + sy * fr, Fw.z + sx * fr * az)));
    const bx0 = Math.min(...cs.map(c => c[0])), bx1 = Math.max(...cs.map(c => c[0])), by0 = Math.min(...cs.map(c => c[1])), by1 = Math.max(...cs.map(c => c[1]));
    for (const [o, hs] of Object.entries(_maos)) { if (o === k || !cards[o].m.visible) continue;
      for (const Hm of hs) { const q = projV(Hm); if (q[0] > bx0 && q[0] < bx1 && q[1] > by0 && q[1] < by1 && cam.position.distanceTo(Hm) < cam.position.distanceTo(Fw) - 0.05) res.caixas.push(`mão de ${o} no rosto de ${k}`); } }
    // [055] glow preso a esta pessoa não passa do topo da cabeça
    for (const g of GLOWS) { if (!g.visible || g.userData.dono !== k) continue; const gy = proj(g.position.x, g.position.y + 0.35 * g.scale.y, g.position.z)[1]; if (gy > yTopo - 0.005) res.caixas.push(`glow de ${k} passa do topo da cabeça (auréola)`); }
  }
  // [066] cabeça abaixo de 60% da altura para TODOS do foco (fora dos planos do alto)
  for (const q of res.foco) if (!q.invisivel && q.yTopo < -0.2 && !_alto) res.caixas.push(`${q.k}: cabeça abaixo de 60% da altura (${((1 - q.yTopo) / 2 * 100).toFixed(0)}% de cima)`);
  // cartão dentro de objeto (banco, paredes; a parede da frente só quando está à vista)
  res.dentro = [];
  for (const [k, c] of vis) { if (c.deitado) continue; const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
    for (const o of [...OBST, ...(visivel(FRENTE) ? PAREDE_FRENTE.map(b => ({ o: 'parede da frente', b })) : []), ...(P.y > 2 ? [{ o: 'teto', b: TETO_BOX }] : [])])
      for (const u of [-0.2, 0, 0.2]) for (const h of [0.08, 0.5]) { const Q = V3(P.x + u * sc * ax, P.y + h * sc, P.z + u * sc * az); if (o.b.containsPoint(Q) && !(o.o === 'teto' && BURACO.containsPoint(Q))) { res.dentro.push(`${k} dentro de ${o.o}`); break; } } }
  res.dentro = [...new Set(res.dentro)];
  // cabeça fatiada pela borda do canvas do cartão (lean)
  for (const [k, c] of vis) { if (c.deitado) continue; const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180, desce = desceDe(po);
    for (const [u, v] of [[300, 140], [150, 160], [450, 160], [150, 430], [450, 430]]) { const du = u - 300, dv = v + desce - 975, uu = 300 + du * Math.cos(a) - dv * Math.sin(a);
      if (uu < -100 || uu > 700) { res.caixas.push(`${k}: cabeça fora do canvas do cartão (u ${uu.toFixed(0)}, lean ${(po.lean || 0).toFixed(0)})`); break; } } }
  // [regra 1/57 · 070] AJOELHADO com câmera a < 35° de cima; SENTADO com câmera baixa (y − alvo.y < 1,2: não há mesa nesta história)
  { const dy = cam.position.y - _alvo.y, angC = Math.atan2(dy, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
    for (const [k, c] of vis) { const po = _pose[k] || {}; if (c.deitado) continue;
      if ((po.aj || 0) > 0.5 && angC < 35) res.caixas.push(`${k} AJOELHADO (${po.aj.toFixed(2)}) com câmera a ${angC.toFixed(0)}° de cima (< 35°)`);
      else if (((po.sd || 0) > 0.5 || (po.ch || 0) > 0.5) && angC < 35) res.caixas.push(`${k} SENTADO${po.ch > 0.5 ? ' NO CHÃO' : ''} com câmera a ${angC.toFixed(0)}° de cima (< 35°)`); } }
  // quem a frase cita entra no _foco
  for (const [a, b, nomes] of CITA) if (_t >= a && _t < b) for (const k of nomes) if (!_foco.includes(k)) res.caixas.push(`${k} é citado na frase (${a.toFixed(2)}–${b.toFixed(2)}) e está fora do _foco`);
  // [regras 23/33] céu cinza no alto e no horizonte; [regra 54 · 070] em faixas de 5% da altura visível até o horizonte
  if (visivel(ceu)) { for (const [nome, c] of [['alto', skyMat.uniforms.top.value], ['horizonte', skyMat.uniforms.hor.value]]) { const hx = c.getHex(), r = hx >> 16 & 255, g = hx >> 8 & 255, b = hx & 255, lum = 0.299 * r + 0.587 * g + 0.114 * b;
      if (Math.max(r, g, b) - Math.min(r, g, b) < 25 && lum < 230) res.caixas.push(`céu cinza no ${nome} (max−min ${(Math.max(r, g, b) - Math.min(r, g, b)).toFixed(0)}, lum ${lum.toFixed(0)})`); }
    const top = skyMat.uniforms.top.value, hor = skyMat.uniforms.hor.value, c = new THREE.Color();
    for (let f = 0.025; f < 1; f += 0.05) { const d = V3(0, 1 - 2 * f, 0.5).unproject(cam).sub(cam.position).normalize(); if (d.y <= 0) break;
      c.copy(hor).lerp(top, Math.pow(d.y, 0.55)); const hx = c.getHex(), rr = hx >> 16 & 255, gg = hx >> 8 & 255, bb = hx & 255, lum = 0.299 * rr + 0.587 * gg + 0.114 * bb;
      if (Math.max(rr, gg, bb) - Math.min(rr, gg, bb) < 25 && lum < 230) { res.caixas.push(`céu cinza na faixa de ${(f * 100).toFixed(0)}% (max−min ${Math.max(rr, gg, bb) - Math.min(rr, gg, bb)}, lum ${lum.toFixed(0)})`); break; } } }
  // [regras 28/13/41] luz divina (pool p): disco no quadro, sobre a cabeça de alguém do foco, colada na borda
  for (const m of POOLS.p) { if (!m.visible || m.material.opacity < 0.05) continue;
    const [gx, gy, gz] = proj(m.position.x, m.position.y, m.position.z), raz = Math.max(m.scale.x, m.scale.y) / Math.min(m.scale.x, m.scale.y);
    if (gz < 1 && Math.abs(gx) < 1 && Math.abs(gy) < 1 && raz < 1.6 && m.position.y > 0.3 && !atrasDeCartao(m.position, vis)) res.caixas.push('LUZ DIVINA EM DISCO no quadro');
    if (gz < 1 && Math.abs(gx) > 0.70 && Math.abs(gx) < 1.3) res.caixas.push(`LUZ DIVINA colada na borda (x ${gx.toFixed(2)}, regra 41)`);
    for (const k of _foco) { const c = cards[k]; if (!c.m.visible || c.deitado) continue; const T = topoCartao(k), Hp = proj(T.x, T.y + 0.08, T.z), dG = cam.position.distanceTo(m.position), f = 1 / Math.tan(cam.fov * Math.PI / 360) / Math.max(0.3, dG);
      const rx = 0.3 * m.scale.x * f / (W / H), ry = 0.3 * m.scale.y * f; if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1 && m.position.y > T.y - 0.2) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); } }
  // [regra 11] fala com olhos diferentes; [regra 30] 'talk'/'falaFeliz'; [regra 39] sobrancelha de raiva; [regra 36] sorriso no espanto
  for (const e of new Set(_falaErr)) res.caixas.push(`FALA com olhos diferentes: ${e}`);
  for (const [k] of vis) { const e = (_pose[k] || {}).e; if (['falaFeliz', 'talk'].includes(e)) res.caixas.push(`${k} com '${e}' (fala alegre é falaAlegre)`);
    if (RAIVA.includes(e)) res.caixas.push(`${k} com '${e}' (sobrancelha de raiva, regra 39)`);
    if (_espanto && SORRI.includes(e)) res.caixas.push(`ESPANTO: ${k} sorrindo ('${e}') no espanto (regra 36)`); }
  // [regra 66 · 071] piscada a ±0,3 s de uma palavra-chave em quem está no _foco
  if (semPiscar(_t)) for (const k of _foco) if (cards[k].m.visible && (_pose[k] || {}).blink) res.caixas.push(`${k} PISCA na palavra-chave`);
  // [regra 52 · 069/070] QUALQUER cartão em pé ou figurante com o topo da cabeça acima do quadro e o tronco dentro
  { const dentro = q => q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1;
    for (const [k, c] of vis) { if (c.deitado) continue; const T = topoCartao(k), Tr = poseCartao(k, 300, 620), qt = projV(T), qr = projV(Tr); if (dentro(qr) && qt[1] > 1) res.caixas.push(`CABEÇA de ${k} fora do topo (tronco dentro)`); }
    figs.forEach((s2, i) => { const P = s2.m.position, qt = proj(P.x, P.y + 1.73, P.z), qr = proj(P.x, P.y + 0.76, P.z); if (dentro(qr) && qt[1] > 1) res.caixas.push(`CABEÇA do figurante ${i} fora do topo (tronco dentro)`); }); }
  // [regras 6/26 · 072] FATIA: ninguém (cartão em pé fora do _foco, ou figurante) cortado pela borda de LADO (uma parte do corpo dentro, outra fora)
  { const fat = (nome, P, s, a, h) => { const ax = Math.cos(a), az = -Math.sin(a); const xs = [-1, 1].flatMap(sd => [0.2, h].map(y => proj(P.x + sd * 0.3 * s * ax, P.y + y, P.z + sd * 0.3 * s * az))).filter(q => q[2] < 1);
      if (!xs.length) return; const x0 = Math.min(...xs.map(q => q[0])), x1 = Math.max(...xs.map(q => q[0])), y0 = Math.min(...xs.map(q => q[1])), y1 = Math.max(...xs.map(q => q[1]));
      if (y1 < -1 || y0 > 1) return; if ((x0 < -1 && x1 > -1) || (x0 < 1 && x1 > 1)) res.caixas.push(`FATIA de ${nome} na borda (x ${x0.toFixed(2)}..${x1.toFixed(2)})`); };
    for (const [k, c] of vis) if (!c.deitado && !_foco.includes(k)) fat(k, c.m.position, c.m.scale.x, yawDe(c.m), 1.6);
    figs.forEach((f, i) => fat(`figurante ${i}`, f.m.position, 1, Math.atan2(cam.position.x - f.m.position.x, cam.position.z - f.m.position.z), 1.6)); }
  // [066 revisão 3 · regra 48] o cotovelo NÃO troca de lado entre dois quadros seguidos do mesmo plano
  { const lados = {}; for (const [k, c] of vis) { const po = _pose[k]; if (!po || !po.arms || c.deitado) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), ux = b.mao[0] - b.sh[0], uy = b.mao[1] - b.sh[1], L = Math.hypot(ux, uy), cr = (ux * (b.cot[1] - b.sh[1]) - uy * (b.cot[0] - b.sh[0])) / Math.max(L, 1);
        if (L > 40 && Math.abs(cr) > 30) lados[k + sd] = Math.sign(cr); } }
    const a = _cotAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = [];
      if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04) for (const [kk, v] of Object.entries(lados)) if (a.lados[kk] && a.lados[kk] !== v) err.push(`COTOVELO de ${kk.replace(/-1$/, ' (esquerdo)').replace(/1$/, ' (direito)')} troca de lado num quadro`);
      res.caixas.push(...err); _cotAnt = { t: _t, cena: _cena, lados, err }; } }
  // [regra 38 · 068] PARTIDA: x na tela de quem parte (o audit.mjs confere: ≥ 1/3 da largura e câmera fixa)
  if (_partida) { res.partida = Object.fromEntries(_partida.filter(k => cards[k].m.visible).map(k => { const P = cards[k].m.position; return [k, proj(P.x, P.y + 0.9, P.z)[0]]; }));
    res.camKey = cam.position.toArray().map(v => v.toFixed(3)).join(',') + '|' + _alvo.toArray().map(v => v.toFixed(3)).join(','); }
  res.elenco = _elenco;
  auditMaca(res, vis);
  res.caixas = [...new Set(res.caixas)];
  return res;
}
let _alto = false;   // plano do alto: a regra "cabeça abaixo de 60%" não vale (é o enquadramento de cima)
// ——— [074] regras novas da maca, das cordas e do teto (cada uma com caso em testeQuebra) ———
let _cordaPts = [];
const LONA_COR = '#efe4c8';
const PALAVRAS_GRUPO = [[50.4, 51.2, 'multidão'], [51.28, 51.6, 'geral'], [21.44, 22.48, 'todo mundo'], [56.36, 56.72, 'todo mundo']];   // [074 rev3] (início, fim, palavra) — da transcrição
const OCLUSOR = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.05), toon('#886644')); OCLUSOR.visible = false; scene.add(OCLUSOR);   // só nos testes da AUDIT (?teste=bracoSumido)
function auditMaca(res, vis) {
  const h = cards.homem;
  // (1) DEITADO legível (regras 1/53/57/64): câmera a ≥ 35° de cima OU de lado (eixo da maca a ≤ 30° do plano da imagem) e acima da lona (bordas da maca à vista)
  if (h.m.visible && h.deitado) {
    const O = MACA.localToWorld(V3(0, 0, 0)), A = MACA.localToWorld(V3(1, 0, 0)).sub(O).setY(0).normalize(), vd = O.clone().sub(cam.position), ang = Math.atan2(-vd.y, Math.hypot(vd.x, vd.z)) * 180 / Math.PI;
    const lado = Math.abs(A.dot(vd.clone().setY(0).normalize()));
    if (!(ang >= 35 || (lado <= 0.5 && cam.position.y >= O.y + 0.15))) res.caixas.push(`DEITADO sem câmera alta (${ang.toFixed(0)}°) nem de lado (|eixo·olhar| ${lado.toFixed(2)}, câmera ${(cam.position.y - O.y).toFixed(2)} m acima da lona)`);
    const Fw = noCartaoDeitado(300, 290), q = projV(Fw), quem = atrasDeCartao(Fw, vis, ['homem']);
    if (quem) res.caixas.push(`DEITADO: o rosto do homem escondido atrás de ${quem}`);
    if (q[2] > 1 || Math.abs(q[0]) > 0.95 || Math.abs(q[1]) > 0.95) res.caixas.push('DEITADO: o rosto do homem fora do quadro');
    res.deitadoAng = +ang.toFixed(1); res.deitadoLado = +lado.toFixed(2);
  }
  // (2) [regras 8/65 · 071] objeto-chave (a maca com o homem) INTEIRO: caixa projetada a ≥ 5% das bordas
  if (_objBox) { const extra = h.m.visible && h.deitado ? [[60, 140], [540, 140], [60, 1000], [540, 1000]].map(([u, v]) => noCartaoDeitado(u, v)) : [];
    const c = caixaTela(_objBox, extra); if (c && (c.atras || c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9)) res.caixas.push(`OBJETO-CHAVE (${_objNome}) cortado ou colado na borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)})`);
    if (c) res.objAlt = +((Math.min(1, c.y1) - Math.max(-1, c.y0)) / 2).toFixed(3); }
  // (3) [regra 16] a MACA nunca fica solta: no chão (ou no teto), nas mãos (pontas das varas a ≤ 2,5% da largura das mãos) ou nas cordas (a corda passa pela mão)
  if (visivel(MACA)) { const s = _macaSup;
    if (!s) res.caixas.push('MACA solta no ar (sem chão, sem mão, sem corda)');
    else if (s.tipo === 'chao') { const y = MACA.position.y; if (Math.abs(y - MACA_CHAO) > 0.012 && Math.abs(y - (RY + MACA_CHAO)) > 0.012) res.caixas.push(`MACA "no chão" a ${y.toFixed(2)} m (não encosta no chão nem no teto)`); }
    else if (s.tipo === 'maos') { if (s.pegas.length < (s.min || 2)) res.caixas.push(`MACA nas mãos com só ${s.pegas.length} pega(s)`);
      for (const [k, sx, sz, i] of s.pegas) { if (!cards[k].m.visible) { res.caixas.push(`MACA: ${k} segura mas está invisível`); continue; } const d = dTela(_maos[k][i], pontaVara(sx, sz));
        if (d > 0.025) res.caixas.push(`MACA: a ponta da vara a ${(d * 100).toFixed(1)}% da largura da mão de ${k} (regra 16)`); } }
    else if (s.tipo === 'cordas') { if (s.lista.length < 2) res.caixas.push('MACA pendurada em menos de duas cordas');
      for (const [k, i, P] of s.lista) { if (!cards[k].m.visible) { res.caixas.push(`CORDA: ${k} segura mas está invisível`); continue; } const d = dTela(_maos[k][i], P);
        if (d > 0.025) res.caixas.push(`CORDA longe da mão de ${k} (${(d * 100).toFixed(1)}% da largura): a maca não desce pela mão`); } }
    // (4) [regra 47] a maca não SALTA: entre dois quadros seguidos do mesmo plano, o centro anda ≤ 5% da largura e o tamanho muda ≤ 15%
    const C = MACA.localToWorld(V3(0, 0, 0)), q = projV(C), bx = caixaTela([MACA.children[0]]), al = bx ? Math.hypot(bx.x1 - bx.x0, bx.y1 - bx.y0) : 0, a = _macaAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = [];
      if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04) { const dx = Math.hypot(q[0] - a.x, (q[1] - a.y) * H / W) / 2;
        if (dx > 0.05) err.push(`MACA SALTA ${(dx * 100).toFixed(0)}% da largura num quadro`); if (a.al && Math.abs(al / a.al - 1) > 0.15) err.push(`MACA muda de tamanho ${(Math.abs(al / a.al - 1) * 100).toFixed(0)}% num quadro`); }
      res.caixas.push(...err); _macaAnt = { t: _t, cena: _cena, x: q[0], y: q[1], al, err }; } }
  // (5) [074] CORDA atravessando o teto (fora do buraco) = ERRO
  for (const pts of _cordaPts) { const c = new THREE.CatmullRomCurve3(pts); for (let i = 0; i <= 40; i++) { const P = c.getPointAt(i / 40); if (TETO_BOX.containsPoint(P) && !BURACO.containsPoint(P)) { res.caixas.push('CORDA atravessa a laje do teto (fora do buraco)'); i = 99; } } }
  // (6) [regras 16/24] TAMPA do buraco que se mexe: com a mão na aresta (≤ 2,5% da largura) ou em QUEDA livre depois de solta (termina deitada no teto);
  //     a tampa nunca cai em cima de ninguém (nenhuma cabeça a menos de 0,35 m da tampa)
  { const atual = TAMPAS.map(p => p.rotation.x), a = _tampaAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);   // o AUDIT chama a auditoria duas vezes no mesmo t: repete o resultado da primeira
    else { const err = [];
      if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04) TAMPAS.forEach((p, i) => { if (Math.abs(atual[i] - a.ang[i]) > 1e-4) { const r = _tampaReg[i];
        if (!r || (!r.mao && !r.queda)) err.push(`TAMPA ${i + 1} do teto se mexe sem mão (regra 16)`);
        else if (r.mao) { const d = dTela(r.mao, r.aresta); if (d > 0.025) err.push(`TAMPA ${i + 1}: a aresta a ${(d * 100).toFixed(1)}% da largura da mão`); } } });
      res.caixas.push(...err); _tampaAnt = { t: _t, cena: _cena, ang: atual, err }; }
    for (const p of TAMPAS) { const bx = new THREE.Box3().setFromObject(p.userData.m, true).expandByScalar(0.35);
      for (const [k, c] of vis) if (!c.deitado && bx.containsPoint(topoCartao(k)) && Math.abs(p.rotation.x) > 0.05) res.caixas.push(`TAMPA do teto em cima da cabeça de ${k}`); } }
  // (8) [074 · regra 16] mão sobre mão: entre dois quadros do mesmo plano em que a MESMA mão segura a corda, a maca anda o MESMO tanto que essa mão (≤ 2 cm de diferença)
  { const my = visivel(MACA) ? MACA.position.y : null, a = _cordaAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = [];
      if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04 && my !== null && a.my !== null) for (const r of _cordaReg) { const o = a.reg.find(q => q.k === r.k && q.gi === r.gi);
        if (o && Math.abs((my - a.my) - (r.y - o.y)) > 0.02) err.push(`CORDA: a maca anda ${((my - a.my) * 100).toFixed(1)} cm e a mão de ${r.k} que segura ${((r.y - o.y) * 100).toFixed(1)} cm (não desce pela mão)`); }
      res.caixas.push(...err); _cordaAnt = { t: _t, cena: _cena, my, reg: _cordaReg.map(r => ({ ...r })), err }; } }
  // (9) altura mínima de uma pessoa (momento-título ≥ 40%; Jesus ≥ 25% no plano em que os escribas ficam ao fundo)
  if (_altMin) { const q = res.foco.find(f => f.k === _altMin.k); if (q && !q.invisivel && q.alt < _altMin.min) res.caixas.push(`${_altMin.k} com ${(q.alt * 100).toFixed(0)}% da altura (< ${(_altMin.min * 100).toFixed(0)}%)`); }
  // (10) tampa: a mão que puxa a alça precisa alcançar (o ik não chega = a mão fica longe da alça)
  for (const r of _tampaReg) if (r && r.fora) res.caixas.push('TAMPA: a alça fora do alcance do braço');
  // (11) [074 rev] maca que DESCE (ou sobe) pelo teto: nenhum canto dela dentro da laje fora do buraco
  const cantosMaca = () => { const out = []; for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (const y of [-0.08, 0.02]) out.push(MACA.localToWorld(V3(sx * MV, y, sz * (MVZ + 0.04)))); return out; };
  if (_desce && visivel(MACA)) { const furo = cantosMaca().filter(P => TETO_BOX.containsPoint(P) && !(Math.abs(P.x - HX) < HL && Math.abs(P.z - HZ) < HW));
    if (furo.length) res.caixas.push(`MACA atravessa a laje do teto fora do buraco (${furo.length} cantos)`); }
  // (12) [074 rev] maca que desce por cima de um ROSTO na tela (cartão em pé ou figurante): parece cair na cabeça de alguém
  if (_desce && visivel(MACA)) { const qs = cantosMaca().map(projV), mx0 = Math.min(...qs.map(q => q[0])), mx1 = Math.max(...qs.map(q => q[0])), my0 = Math.min(...qs.map(q => q[1])), my1 = Math.max(...qs.map(q => q[1]));
    const rostos = [...vis.filter(([k, c]) => !c.deitado).map(([k, c]) => [k, rostoCartao(k), c.m]), ...FIG.filter(f => f.m.visible).map((f, i) => [`figurante ${i}`, f.m.position.clone().add(V3(0, 1.42, 0)), f.m])];
    for (const [k, Fw, m] of rostos) { const a = Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z), ax = Math.cos(a), az = -Math.sin(a);
      const cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * 0.24 * ax, Fw.y + sy * 0.24, Fw.z + sx * 0.24 * az)));
      const fx0 = Math.min(...cs.map(c => c[0])), fx1 = Math.max(...cs.map(c => c[0])), fy0 = Math.min(...cs.map(c => c[1])), fy1 = Math.max(...cs.map(c => c[1]));
      if (mx1 > fx0 && mx0 < fx1 && my1 > fy0 && my0 < fy1) res.caixas.push(`MACA desce por cima do rosto de ${k} (na tela)`); } }
  // (13) [074 rev] plano de DENTRO da casa: nenhum pedaço de céu fora do buraco (céu acima da parede do fundo = sala sem teto)
  if (_interior) { const rc = new THREE.Raycaster(); let ceuFora = 0;
    for (let i = 0; i < 7; i++) for (let j = 0; j < 12; j++) { rc.setFromCamera(new THREE.Vector2(-0.95 + i * 1.9 / 6, -0.95 + j * 1.9 / 11), cam);
      const hits = rc.intersectObjects(scene.children, true).filter(h => h.object !== ceu && visivel(h.object) && !(h.object.material && (h.object.material.blending === THREE.AdditiveBlending || h.object.material.transparent)));
      if (hits.length) continue; const d = rc.ray.direction, o = rc.ray.origin; if (d.y > 0) { const k = (RB - o.y) / d.y, X = o.x + d.x * k, Z = o.z + d.z * k; if (Math.abs(X - HX) < HL && Math.abs(Z - HZ) < HW) continue; } ceuFora++; }
    if (ceuFora) res.caixas.push(`CÉU num plano de dentro, fora do buraco (${ceuFora} de 84 pontos): a sala parece sem teto`); }
  // (14) [074 rev] o BURACO aberto ocupa ≥ 10% da altura do quadro no plano 08 (no fim dele)
  if (_objBuraco && _t > 18.2) { const pts = [-1, 1].flatMap(a => [-1, 1].map(b => proj(HX + a * HL, RY, HZ + b * HW))), y0 = Math.min(...pts.map(q => q[1])), y1 = Math.max(...pts.map(q => q[1])), x0 = Math.min(...pts.map(q => q[0])), x1 = Math.max(...pts.map(q => q[0]));
    res.buraco = +((y1 - y0) / 2).toFixed(3); if ((y1 - y0) / 2 < 0.10) res.caixas.push(`BURACO com ${((y1 - y0) / 2 * 100).toFixed(0)}% da altura (< 10%)`);
    if (x0 < -0.9 || x1 > 0.9 || y0 < -0.9 || y1 > 0.9) res.caixas.push('BURACO cortado pela borda'); }
  // (15) [074 rev2 · regra 62] a maca CARREGADA (o objeto nomeado "maca") mostra a face grande: a lona a ≤ 45° do plano da imagem
  if (_carrega && _objNome === 'maca' && visivel(MACA)) { const n = V3(0, 1, 0).applyQuaternion(MACA.quaternion).normalize(), v = MACA.position.clone().sub(cam.position).normalize(), c = Math.abs(n.dot(v));
    res.faceMaca = +(Math.acos(c) * 180 / Math.PI).toFixed(0); if (c < Math.cos(Math.PI / 4)) res.caixas.push(`MACA de lado: a lona a ${(Math.acos(c) * 180 / Math.PI).toFixed(0)}° do plano da imagem (> 45°)`); }
  // (16) [074 rev2 · regra 81] CORTE de mão vazia para objeto na mão: quem segura a maca no 1º quadro de um plano já segurava no último quadro do plano anterior
  { const agora = new Set(_macaSup && _macaSup.tipo === 'maos' && visivel(MACA) ? _macaSup.pegas.map(q => q[0]) : []), vistos = new Set(vis.map(([k]) => k)), a = _maoAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = []; if (a && a.cena !== _cena && _t - a.t > 0.001 && _t - a.t < 0.04) for (const k of agora) if (!a.held.has(k) && a.vistos.has(k)) err.push(`CORTE: ${k} aparece com a maca na mão, mas estava de mãos vazias no plano anterior`);
      res.caixas.push(...err); _maoAnt = { t: _t, cena: _cena, held: agora, vistos, err }; } }
  // (17) [074 rev2 · regras 55/70] MÃO SEM BRAÇO: um objeto 3D (a maca) na frente do braço de alguém — cotovelo e meio do antebraço escondidos e a mão à vista
  { const rc = new THREE.Raycaster(), alvos = [MACA, OCLUSOR].filter(o => visivel(o));
    const escondido = P => { const d = P.clone().sub(cam.position), L = d.length(); rc.set(cam.position, d.normalize()); rc.far = L - 0.02; return rc.intersectObjects(alvos, true).some(h => h.object.isMesh && h.object.material !== inkMat); };
    if (alvos.length) for (const [k, c] of vis) { const po = _pose[k]; if (!po || !po.arms || c.deitado) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), cot = poseCartao(k, ...b.cot), mao = poseCartao(k, ...b.mao), mid = poseCartao(k, (b.cot[0] + b.mao[0]) / 2, (b.cot[1] + b.mao[1]) / 2);
        if (!escondido(mao) && escondido(cot) && escondido(mid)) res.caixas.push(`MÃO SEM BRAÇO: o braço ${sd < 0 ? 'esquerdo' : 'direito'} de ${k} some atrás de um objeto 3D`); } } }
  // (18) [074 rev3 · regra 26] palavra de GRUPO (multidão, todo mundo, geral) num plano sem gente: ≥ 3 pessoas além do foco (cartões ou figurantes) à vista
  for (const [a, b, nome] of PALAVRAS_GRUPO) if (_t >= a && _t < b) { const n = vis.filter(([k]) => !_foco.includes(k)).length + FIG.filter(f => f.m.visible).length;
    if (n < 3) res.caixas.push(`GRUPO: "${nome}" com só ${n} pessoa(s) além do foco à vista`); }
  // (19) [074 rev3 · regra 76] CABEÇA sobre ROSTO: o PROTAGONISTA do plano, andando ou carregando, mais perto da lente, com a cabeça (caixa u 150–450, v 150–430) sobre o rosto
  //      de outro cartão ou figurante. (Só quem passa: a fila de trás de um grupo parado, aprovada nos planos de povo, fica fora desta regra.)
  { const caixaCabeca = k => { const q = [[150, 150], [450, 150], [150, 430], [450, 430]].map(([u, v]) => projV(poseCartao(k, u, v))); return [Math.min(...q.map(p => p[0])), Math.max(...q.map(p => p[0])), Math.min(...q.map(p => p[1])), Math.max(...q.map(p => p[1]))]; };
    const rostos = [...vis.filter(([k, c]) => !c.deitado).map(([k, c]) => [k, rostoCartao(k), c.m.position]), ...FIG.filter(f => f.m.visible).map((f, i) => [`figurante ${i}`, f.m.position.clone().add(V3(0, 1.42, 0)), f.m.position])];
    const prot = res.prot; for (const [a, ca] of vis) { if (ca.deitado || a !== prot || !((_pose[a] || {}).anda || _carrega)) continue; const [x0, x1, y0, y1] = caixaCabeca(a), dA = cam.position.distanceTo(ca.m.position);
      for (const [b, F, Pb] of rostos) { if (b === a || _foco.includes(b) || cam.position.distanceTo(Pb) < dA + 0.1) continue;   /* quem anda junto (o foco) não conta: é quem é ULTRAPASSADO */ const q = projV(F);
        if (q[0] > x0 && q[0] < x1 && q[1] > y0 && q[1] < y1) res.caixas.push(`CABEÇA de ${a} sobre o ROSTO de ${b}`); } } }
  // (7) [regra 55] a lona da maca se destaca das túnicas de quem a segura e de quem deita nela (≥ 40 de luminância)
  if (visivel(MACA)) for (const k of ['homem', 'a1', 'a2', 'a3', 'a4']) if (Math.abs(lumHex(LONA_COR) - lumHex(ELENCO[k].manto)) < 40) res.caixas.push(`MACA sem contraste com a túnica de ${k}`);
}

// ——— as TAMPAS do buraco (plano 07): cada uma gira pela aresta da FRENTE (z = HZ + HW) e cai de costas no teto, na frente do buraco.
//     a1 (esquerda) e a2 (direita) puxam a alça da quina de trás de fora; a mão acompanha até ~100° e solta; a queda vai a 180° (deitada no teto) ———
const TAMPA_T = { '-1': [17.30, 17.84, 18.04], '1': [17.46, 18.00, 18.20] };   // pega, solta (100°), deita (180°)
const ANG_SOLTA = 100 * Math.PI / 180;
function tampaAng(t, s) { const [a, b, c] = TAMPA_T[s]; if (t < a) return 0; if (t < b) return ANG_SOLTA * ease(t, a, b); if (t < c) return ANG_SOLTA + (Math.PI - ANG_SOLTA) * ((t - b) / (c - b)) ** 2; return Math.PI; }
function poeTampas(t) { for (const p of TAMPAS) { const s = p.userData.s; p.position.set(HX + s * HL / 2, RY - 0.01, HZ + HW); p.userData.m.position.set(0, -0.045, -HW); p.rotation.set(tampaAng(t, s), 0, 0); p.updateMatrixWorld(true); } }
// a alça (laço de corda) na quina de trás de fora da tampa: no mundo
const alca = s => { const p = TAMPAS.find(q => q.userData.s === s); return p.localToWorld(V3(s * (HL / 2 - 0.12), 0.4, -2 * HW + 0.1)); };

// ——— corda puxada / solta mão sobre mão (planos 06 e 08) ———
// pay = corda já passada pelas mãos (m); a mão que SEGURA anda junto com a corda; a outra volta para pegar mais adiante. Alvos no desenho: u 290/310, v de VH a VL.
const VH = 445, VL = 676, CURSO = (VL - VH) * 0.002;
function maoSobreMao(pay, sobe) { const n = Math.max(0, pay) / CURSO, i = Math.floor(n), f = n - i, seg = i % 2 === 0 ? -1 : 1;   // seg = a mão que segura agora (−1 esquerda, +1 direita)
  const vSeg = sobe ? VL - f * (VL - VH) : VH + f * (VL - VH), vLiv = sobe ? VH + f * (VL - VH) : VL - f * (VL - VH);
  const vE = seg < 0 ? vSeg : vLiv, vD = seg < 0 ? vLiv : vSeg; return { pose: { ...ikRamo(-1, 292, vE, RAMO_E), ...ikRamo(1, 308, vD, RAMO_D) }, seg }; }
const ramoFora = (side, u, v) => { const r = ikOut(side, u, v), k = side < 0 ? 'armL' : 'armR'; return Math.abs(ikRamo(side, u, v, 1)[k] - r[k]) < 1e-6 ? 1 : -1; };
const RAMO_E = ramoFora(-1, 292, 560), RAMO_D = ramoFora(1, 308, 560);   // o cotovelo fica do mesmo lado em todo o curso
// desenha a corda: nó da maca → (beira) → as duas mãos (de baixo para cima) → a ponta solta enrolada no chão do teto
function cordaPelasMaos(k, sx, beira, rolo, seg) { const N = NO(sx), [m0, m1] = _maos[k], baixo = m0.y < m1.y ? m0 : m1, alto = m0.y < m1.y ? m1 : m0;
  const pB = baixo.clone(), pA = alto.clone();
  if (TESTE === 'cordaSolta' && k === 'a1') pB.add(V3(0.35, -0.2, 0));   // [teste] a corda passa longe da mão
  const pts = [N, ...(beira ? [beira] : []), pB, pA, rolo.clone().add(V3(0, 0.12, 0))]; corda(pts, 0.017); _cordaPts.push([N, ...(beira ? [beira] : []), pB]);
  const R0 = ROLO[sx < 0 ? 0 : 1]; R0.visible = true; R0.position.copy(rolo);
  const gi = seg < 0 ? 0 : 1; _cordaReg.push({ k, gi, y: _maos[k][gi].y });
  return [[k, m0 === baixo ? 0 : 1, pB], [k, m0 === baixo ? 1 : 0, pA]]; }
const ELENCO_RUA = { jesus: 1 };
let _ponteiro = null;
// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.deitado = false; }
  for (const k in _pose) delete _pose[k]; for (const k in _maos) delete _maos[k]; for (const k in ESC) delete ESC[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => { m.visible = false; m.userData.dono = null; }); _gi[tp] = 0; }
  CORDAS.forEach(m => m.visible = false); _ci = 0; OCLUSOR.visible = false; ROLO.forEach(r => r.visible = false); MACA.visible = false; SPR.forEach(s => s.m.visible = false);
  FRENTE.visible = true; TETO_G.visible = true; TETO_F.visible = true; TETO_X.visible = false; TAMPAS.forEach(p => p.visible = true); LUZ_SALA.intensity = 0; scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _titulo = false; _partida = null; _objBox = null; _objNome = ''; _espanto = false; _alto = false;
  _macaSup = null; _cordaReg = []; _tampaReg = []; _cordaPts = []; _parts = []; _falaErr = []; _ponteiro = null; _altMin = null; _interior = false; _desce = false; _objBuraco = false; _carrega = false;
  poeTampas(t); TAMPAS.forEach(p => p.userData.laco.visible = t >= 16.9);   // as alças de corda só aparecem quando os amigos já estão no teto
  let L = ambiente(AMB.dia);
  const corte = () => { FRENTE.visible = false; TETO_X.visible = true; };   // [074 rev] a casa em CORTE só tira a PAREDE da frente: o teto inteiro fica (a câmera, abaixo do beiral, nunca vê céu)
  const corteTeto = () => { FRENTE.visible = false; TETO_F.visible = false; TAMPAS.forEach(p => p.visible = false); _interior = false; };   // a descida: tira também a fatia da frente do teto (o buraco abre para a lente)
  const dentro = () => { L = ambiente(AMB.dentro); LUZ_SALA.intensity = 1.5; scene.fog.near = 30; scene.fog.far = 80; _interior = true;
  };
  const sol = (o = 0.3) => coluna('q', HX, HZ - 0.45, 0, o * ease(t, 18.3, 18.8), 1.0, RB);   // [074 rev] o sol do buraco: só no plano da descida e no do teto aberto (no resto, não lava ninguém nem confunde com a luz do perdão)   // o sol que entra pelo buraco (atrás da maca), sempre no mesmo lugar

  if (t < 2.80) {
    // ——— 01 · "Tipo assim, Jesus voltou pra Cafarnaum": a beira do lago (barcos, morros, casas); câmera FIXA; Jesus atravessa de perfil da esquerda para a direita (2,0 m em 2,4 s) ———
    _cena = '01 voltou'; _foco = ['jesus']; _alt = 0.25;
    camAt([LX + 0.2, 1.45, 6.4], [LX + 0.2, 1.15, 0], 2 * Math.atan(3.1 / 6.4) * 180 / Math.PI);
    const kx = clamp(t / 2.45), x = lerp(LX - 0.85, LX + 1.15, kx), anda = t < 2.45;
    pessoa('jesus', x, 0.2, { e: 'calmo', blink: B(t, 1), look: 0.6, ...SOLTO, ...(anda ? passo(t) : {}) }, L);
    _partida = ['jesus'];
  } else if (t < 5.64) {
    // ——— 02 · "e a notícia de que ele tava em casa espalhou tão rápido": a casa vista da rua, de lado; Jesus chega à porta (para no vão em "casa", 4,08) e acena para dentro;
    //      em "espalhou" (4,40) gente vem correndo pela rua, do fundo (já dentro do quadro desde o início, pequenos, andando) ———
    _cena = '02 espalhou'; _foco = ['jesus']; _alt = 0.25;
    camAt([DX, 2.0, 2.62 + 7.4], [DX, 1.2, 2.9], 47);
    const kj = clamp((t - 2.8) / 1.15), xj = lerp(DX + 0.85, DX, kj), zj = lerp(3.2, 2.62, ease(t, 3.3, 4.0)), anda = t < 3.95;
    pessoa('jesus', xj, zj, { e: 'calmo', blink: B(t, 1), look: anda ? -0.5 : 0.3, ...(anda ? { ...SOLTO, ...passo(t) } : reta(SOLTO, PALMA_D, ease(t, 4.2, 4.55))) }, L);
    // [074 rev] a vizinhança: parada (inteira) à esquerda até "espalhou" (4,40); aí CORRE (2,4 m/s, passo rápido) até a porta
    [[DX - 1.2, 3.0, DX - 0.6, 3.15], [DX - 1.08, 3.75, DX - 0.55, 3.75]].forEach(([x0, z0, x1, z1], i) => {
      const s = SPR[i], dist = Math.hypot(x1 - x0, z1 - z0), anda2 = 1.9 * Math.max(0, t - 4.4 - i * 0.1), k = clamp(anda2 / dist), corre = k > 0 && k < 1;
      sprPoe(s, lerp(x0, x1, k), lerp(z0, z1, k), corre ? andaFr(t, s, 13) : FR.olhaE); });
  } else if (t < 9.28) {
    // ——— 03 · "que a porta virou um paredão de gente, não cabia mais ninguém": a porta de frente, entupida (12 pessoas em três fileiras); em "ninguém" (8,56) um que chegou
    //      atrasado pula para ver por cima e não consegue passar ———
    _cena = '03 paredao';
    camMove(t, 5.64, 9.28, [DX + 0.1, 1.9, 10.4], [DX + 0.1, 1.9, 9.9], [DX + 0.1, 1.25, 2.6], [DX + 0.1, 1.25, 2.6], 40);
    multidaoPorta(t, 0.5 + 0.5 * ease(t, 5.64, 7.3));
    // o atrasado (p2): chega pela direita andando, tenta passar e pula
    const xa = DX + 0.75, pulo = Math.max(0, Math.sin(Math.PI * clamp((t - 8.05) / 0.45))) + Math.max(0, Math.sin(Math.PI * clamp((t - 8.55) / 0.45)));
    pessoa('p2', xa, 4.35, { e: 'sad', blink: B(t, 22), look: -0.8, cima: pulo > 0.2 ? 0.5 : 0, ...SOLTO, }, L, 0.28 * pulo);
  } else if (t < 10.53) {
    // ——— 04 · "nem do lado de fora": corte para o alto: a casa inteira e a rua cheia de gente (18 pessoas) ———
    _cena = '04 lado de fora'; _alto = true;
    camAt([DX + 1.6, 6.2, 12.6], [DX + 1.4, 0.8, 2.4], 40);
    multidaoPorta(t, 1, true);
    pessoa('p2', DX + 0.75, 4.35, { e: 'sad', blink: B(t, 22), look: -0.8, ...SOLTO }, L);
  } else if (t < 12.00) {
    // ——— 05 · "aí chegam quatro pessoas carregando": câmera FIXA, de lado em 3/4 (28°: o eixo da maca quase no plano da imagem) e um pouco alta; os quatro levam a maca
    //      nos OMBROS (cada ponta de vara sobre um ombro, a mão fechada na vara) e atravessam o quadro da direita para a porta (1,6 m em 1,45 s) ———
    _cena = '05 chegam'; _foco = ['a1', 'a2']; _alt = 0.25; _alto = true; _partida = ['a1', 'a2'];
    // [074 rev2] câmera FIXA e mais perto: só os DOIS da frente atravessam o quadro (da direita para a esquerda), com a ponta da maca nos ombros e a cabeça do homem
    //      logo atrás deles; o resto do grupo vem fora do quadro, à direita
    const k = clamp((t - 10.55) / 1.3), M = V3(lerp(-0.1, -1.35, k), 0, 4.75);
    camOrb([-2.0, 1.3, 4.95], -12, 12, 5.8, 46);
    carregam(t, M, 0, t >= 10.55 && t < 11.85, L, 'abatido', { a1: { look: -0.7 }, a2: { look: -0.7 } }, ['a1', 'a2']);   // os de trás ficam fora do quadro, à direita (não são desenhados)
  } else if (t < 15.26) {
    // ——— 06 · "um paralítico na maca, mas não tinha como passar, então do nada": o grupo chega e PARA ao lado da porta entupida (a porta e o povo no MESMO quadro);
    //      a1 olha a multidão e balança a cabeça; em "então" (15,28) olha para o teto ———
    _cena = '06 nao passa'; _foco = ['a1', 'a2', 'a3', 'a4']; _alt = 0.25; _alto = true; _objNome = 'maca com o homem'; _objBox = [MACA];
    const M = V3(-1.65, 0, 4.75);   // o grupo já parou (a frente chegou no fim do 05)
    camOrb([DX + 0.62, 1.4, 4.6], -14, 18, 8.0, 45.5);   // [074 rev] o grupo pára NA FRENTE da porta entupida: a porta e o povo aparecem atrás deles, no mesmo quadro
    multidaoPorta(t, 1, false, true);
    carregam(t, M, 0, false, L, 'abatido', { a1: { look: -0.9, nega: nega(t, 14.15, 14.95, 12), cima: 0.8 * ease(t, 15.0, 15.25) }, a2: { look: -0.8 } });
  } else if (t < 17.10) {
    // ——— 07 · "sobem no telhado": a frente da casa (lado direito, longe da porta), câmera FIXA um pouco acima do teto; a1 e a2 no teto puxam as cordas mão sobre mão
    //      e levantam do agachado; a maca sobe colada à parede (1,45 → 2,72 m); a3 e a4 empurram as varas de baixo até onde o braço alcança e soltam ———
    _cena = '07 sobem'; _foco = ['a1', 'a2', 'a3', 'a4']; _alt = 0.25; _alto = true; _objNome = 'maca com o homem'; _objBox = [MACA];
    const XC = 1.45, ZM = 3.0;
    camAt([XC, 3.65, ZM + 7.2], [XC, 2.4, ZM - 0.2], 2 * Math.atan(2.7 / 7.3) * 180 / Math.PI);
    const k = ease(t, 15.32, 16.95), tot = (RY + 0.14) - (OMBRO_Y + 0.04), sd0 = 0.3, pay = tot * k, sdK = sd0 * (1 - k), maoPay = pay - (sd0 - sdK) * 300 * 0.002;
    poeMaca(V3(XC, OMBRO_Y + 0.04 + pay, ZM)); forquilhas();
    // no teto: agachados no começo (sentadoDesce 300), de pé no fim
    const lista = [], mm = maoSobreMao(maoPay, true);
    for (const [kk, sx] of [['a1', -1], ['a2', 1]]) { const x = XC + sx * 1.1, z = 2.28, po = { sentado: sdK, sentadoDesce: 300 };
      pessoa(kk, x, z, { e: 'calmo', blink: B(t, sx + 5), look: -sx * 0.5, ...po, ...mm.pose }, L, RY);
      lista.push(...cordaPelasMaos(kk, sx, V3(XC + sx * 0.62, RY + 0.03, 2.64), V3(x - sx * 0.45, RY, 1.9), mm.seg)); }
    _macaSup = { tipo: 'cordas', lista };
    // embaixo: a3 e a4 empurram as pontas das varas (perto da lente) até 15,62 e depois baixam os braços, olhando para cima
    for (const [kk, sx] of [['a3', -1], ['a4', 1]]) { const x = XC + sx * 0.96, z = ZM + 0.42; poe(kk, x, z);
      const P = pontaVara(sx, 1), [u, v] = uvVis(kk, poeMaca(V3(XC, OMBRO_Y + 0.04, ZM)) || pontaVara(sx, 1)), side = u > 300 ? 1 : -1, solta = ease(t, 15.55, 15.95);
      poeMaca(V3(XC, OMBRO_Y + 0.04 + pay, ZM));
      const fim = side > 0 ? [404, 688] : [196, 688], outro = side > 0 ? { armL: PENDE.armL, bendL: PENDE.bendL } : { armR: PENDE.armR, bendR: PENDE.bendR };   // [074 rev · regra 82] a mão desce RETA da vara até o lado do corpo, cotovelo baixo
      pessoa(kk, x, z, { e: 'calmo', blink: B(t, sx + 9), look: -sx * 0.4, cima: 1.0 * solta, ...outro, ...retaB(side, [u, v], fim, solta) }, L);
      if (solta < 0.01) _ponteiro = [kk, side]; }
    _cima = t > 16.0 ? ['a3', 'a4'] : [];
  } else if (t < 18.56) {
    // ——— 08 · "abrem um buraco": no teto, câmera ALTA (36°) e em 3/4; a1 e a2 nas pontas do buraco puxam a alça de cada tampa (galhos e barro): a tampa gira pela aresta
    //      da frente, a mão acompanha até passar do vertical e solta; a tampa cai deitada no teto, na frente do buraco. O buraco abre e mostra a sala lá embaixo ———
    _cena = '08 buraco'; _foco = ['a1', 'a2']; _alt = 0.25; _alto = true; _objNome = 'buraco'; _objBox = null;
    // [074 rev] câmera ALTA (52°) bem em cima do buraco; a1 e a2 ATRÁS do buraco (não tapam a abertura) puxam a corda da alça de cada tampa; a tampa gira pela aresta da
    //      frente, passa do vertical e cai deitada no teto, na frente; pela abertura aparece a sala, com Jesus e o povo lá embaixo
    camOrb([HX, RY + 0.35, HZ - 0.1], 0, 52, 5.5, 46);
    for (const [kk, sx] of [['a1', -1], ['a2', 1]]) { const x = HX + sx * 0.6, z = HZ - HW - 0.38; poe(kk, x, z, RY);
      const [a, b] = TAMPA_T[sx], Pm = alca(sx), side = sx < 0 ? 1 : -1, [u0, v0] = uvVis(kk, Pm, {}), sh = [OMBRO[side], 455];
      const dx = u0 - sh[0], dv = v0 - sh[1], dl = Math.hypot(dx, dv) || 1, puxa = ease(t, a, b), alc = lerp(220, 150, puxa), tgt = [sh[0] + dx / dl * alc, sh[1] + dv / dl * alc];
      const pend = side > 0 ? [404, 688] : [196, 688], outro = side > 0 ? { armL: PENDE.armL, bendL: PENDE.bendL } : { armR: PENDE.armR, bendR: PENDE.bendR };
      const kv = t < a - 0.12 ? ease(t, 17.1, a - 0.12) : t < b ? 1 : 1 - ease(t, b, b + 0.16);
      pessoa(kk, x, z, { e: 'calmo', blink: B(t, sx + 5), look: -sx * 0.4, ...outro, ...ikRamo(side, lerp(pend[0], tgt[0], kv), lerp(pend[1], tgt[1], kv), ramoBaixo(side, pend[0], pend[1] - 60)) }, L, RY);   // [rev2] volta em 0,16 s, cotovelo baixo (sem mão na cintura)
      const Hm = _maos[kk][side > 0 ? 1 : 0], pega = t >= a - 0.12 && t < b;
      if (t < b + 0.05) corda([Hm, Hm.clone().lerp(Pm, 0.5).add(V3(0, pega ? 0 : -0.06, 0)), Pm], 0.016);
      _tampaReg[sx < 0 ? 0 : 1] = { mao: pega && t >= a ? Hm : null, aresta: Hm, queda: t >= b }; }
    _objBuraco = true;
  } else if (t < 20.80) {
    // ——— 09 · "e descem a maca bem na frente de Jesus": a casa em CORTE (sem a parede da frente), câmera um pouco acima do teto; a1 e a2 nas pontas do buraco soltam as
    //      cordas mão sobre mão e se agacham; a maca desce pelo buraco até o chão, na frente de Jesus (pousa em 20,62); Jesus olha para cima e depois para a maca ———
    _cena = '09 descem'; _foco = ['jesus', 'a1', 'a2']; _alt = 0.25; _objNome = 'maca com o homem'; _objBox = [MACA];
    // [074 rev] a casa em corte SEM a fatia da frente do teto: o buraco abre para a lente (borda escura); câmera ~20° mais inclinada para baixo; a1 e a2 ATRÁS do buraco
    //      soltam as cordas mão sobre mão (a corda passa pela beira de trás do buraco); o povo fica DOS LADOS (nenhum rosto na faixa por onde a maca desce)
    dentro(); corteTeto(); sol(0.25);
    camAt([HX + 0.15, 4.9, 6.3], [HX + 0.15, 1.85, 0], 45);
    const k = clamp((t - 18.62) / (20.62 - 18.62)), kk2 = k < 0.08 ? (k / 0.08) ** 2 * 0.04 : k > 0.92 ? 1 - ((1 - k) / 0.08) ** 2 * 0.04 : 0.04 + (k - 0.08) / 0.84 * 0.92;
    const y0 = RY + 0.16, tot = y0 - MACA_CHAO, pay = tot * kk2, sdK = 0.3 * kk2, maoPay = pay - sdK * 300 * 0.002;
    poeMaca(V3(HX, y0 - pay, HZ)); forquilhas(); _desce = t < 20.62;
    const lista = [], mm = maoSobreMao(maoPay, false);
    for (const [kk, sx] of [['a1', -1], ['a2', 1]]) { const x = HX + sx * 0.6, z = HZ - HW - 0.38;
      pessoa(kk, x, z, { e: 'calmo', blink: B(t, sx + 5), look: -sx * 0.3, sentado: sdK, sentadoDesce: 300, ...mm.pose }, L, RY);
      lista.push(...cordaPelasMaos(kk, sx, V3(HX + sx * 0.62, RY + 0.03, HZ - HW + 0.02), V3(x + sx * 0.45, RY, z - 0.15), mm.seg)); }
    _macaSup = t < 20.62 ? { tipo: 'cordas', lista } : { tipo: 'chao' };
    if (t >= 20.62) { _cordaReg = []; }
    const olha = ease(t, 18.7, 19.0) * (1 - ease(t, 20.2, 20.5));
    pessoa('jesus', J_POS[0], 0.8, { e: 'calmo', blink: B(t, 2), look: -0.45, cima: 1.15 * olha, ...PENDE }, L);
    if (olha > 0.99) _cima = ['jesus'];
    povoSala(t, t > 20.3 ? 'mudo' : 'olha', null, true);
  } else L = render2(t, L, dentro, corte, sol) || L;
  deitadoNaMaca(t, L);
  return fim(t);
}

// ——— a multidão na porta (sprites): três fileiras entupindo a porta; 'largo' acrescenta quem ficou na rua; 'abre' (0..1) afasta do caminho quem está na frente da porta ———
const PORTA_POVO = [
  [DX - 0.42, 2.85], [DX + 0.05, 2.9], [DX + 0.5, 2.85],
  [DX - 0.85, 3.45], [DX - 0.28, 3.5], [DX + 0.38, 3.45], [DX + 1.0, 3.5],
  [DX - 1.25, 4.05], [DX - 0.6, 4.1], [DX + 0.08, 4.05], [DX + 0.7, 4.12],
];
const RUA_POVO = [[DX - 1.6, 4.9], [DX - 0.85, 5.0], [DX - 0.1, 4.95], [DX + 0.65, 5.05], [DX + 1.45, 4.85], [DX - 2.1, 5.7], [DX - 1.2, 5.8], [DX + 0.2, 5.75], [DX + 1.1, 5.9]];
function multidaoPorta(t, k = 1, largo = false, parado = false, abre = 0) {
  PORTA_POVO.forEach(([x, z], i) => { const s = SPR[10 + i], chega = 1;
    const x0 = x + (x < DX ? -1.6 : 1.6), xx = lerp(x0, x, sm(chega)), zz = z + (abre > 0 && i >= 3 && i <= 6 ? 0.9 * abre * (i % 2 ? 1 : -0.4) : 0), xa = xx + (abre > 0 ? (x < DX + 0.05 ? -0.55 : 0.55) * abre : 0);
    sprPoe(s, xa, zz, chega < 1 ? andaFr(t, s) : (x < DX ? FR.olhaD : FR.olhaE)); });
  if (largo) RUA_POVO.forEach(([x, z], i) => sprPoe(SPR[21 + i], x, z, x < DX ? FR.olhaD : FR.olhaE));
}
// ——— os quatro carregam a maca pelas PONTAS das varas (a1 frente-perto, a2 frente-longe, a3 trás-perto, a4 trás-longe); a mão de cada um vai até onde a ponta da vara
//     APARECE no plano do cartão (uvVis); a maca é rígida e anda junto com o grupo (a ponta fica a ≤ 2,5% da largura da mão: AUDIT) ———
// [074 rev] os quatro levam a maca nos OMBROS: a1/a2 na frente (−x, indo para a porta), a3/a4 atrás; os de lá (a2, a4) um pouco mais para fora no eixo,
//     para os quatro ficarem em x diferentes na tela (sem "totem"); a mão do lado da vara fecha na vara, junto do ombro; o outro braço solto, reto
const CARREGA = { a1: [-1, 1, -0.36, 0.05], a2: [-1, -1, -0.62, -0.05], a3: [1, 1, 0.22, 0.05], a4: [1, -1, 0.8, -0.05] };   // [sx, sz, dx além da ponta, dz para fora]
const OMBRO_Y = 1.12;   // a lona em cima, na altura dos ombros
function carregam(t, M, ang, andando, L, eHomem, extra = {}, so = null) {
  ESC.a1 = ESC.a3 = 1.1; ESC.a2 = ESC.a4 = 1.18;   // homens altos; os do lado de lá um pouco mais (a perspectiva os encolhia abaixo de 25%)   // os quatro carregadores são homens altos (7%): ≥ 25% atravessando o quadro
  poeMaca(V3(M.x, OMBRO_Y + 0.04, M.z), ang);
  const pegas = [];
  for (const [k, [sx, sz, dx, dz]] of Object.entries(CARREGA)) { if (so && !so.includes(k)) continue;
    const P0 = MACA.localToWorld(V3(sx * MV + dx, 0, sz * MVZ + dz)), po = andando ? passo(t, 6.5, sx * 1.6 + sz * 0.7) : {};
    poe(k, P0.x, P0.z); const Pv = pontaVara(sx, sz), [u, v] = uvVis(k, Pv, { ...po, y: 0 }), side = u > 300 ? 1 : -1;
    const outro = side > 0 ? { armL: PENDE.armL, bendL: PENDE.bendL } : { armR: PENDE.armR, bendR: PENDE.bendR }, ex = extra[k] || {};
    pessoa(k, P0.x, P0.z, { e: 'calmo', blink: B(t, sx * 3 + sz + 11), look: sx < 0 ? -0.6 : -0.3, ...po, ...outro, ...ikB(side, u, v), ...ex }, L);
    pegas.push([k, sx, sz, side > 0 ? 1 : 0]); }
  _macaSup = { tipo: 'maos', pegas };
}
// ——— o homem deitado (antes de 46,0 s, sempre que a maca está à vista) ———
function deitadoNaMaca(t, L) { if (!MACA.visible || t >= 46.0) return;
  let e = 'abatido', look = 0.4, cima = 0;
  if (t >= 15.26 && t < 18.56) e = 'medo';
  else if (t >= 18.56 && t < 20.62) { e = 'medo'; look = 0.3; }
  else if (t >= 20.62 && t < 25.5) { e = 'abatido'; look = 0.7; }
  else if (t >= 25.5) { e = 'alegre'; look = 0.7; }
  const bl = Math.abs(t - 25.5) < 0.07 || (B(t, 77) && !semPiscar(t));
  deitaHomem({ e, blink: bl, look, cima }, L);
}
// ——— o povo dentro da sala (sprites): fundo da sala e o canto da esquerda ———
const SALA_POVO = [[-2.1, -1.85], [-1.45, -1.9], [-0.8, -1.95], [-0.15, -1.85], [0.95, -1.55], [-2.95, -0.6], [-2.95, 0.3], [-2.6, -1.3]];
const SALA_LADOS = [[HX - 1.55, 0.75], [HX - 2.15, 0.2], [HX + 2.05, 0.75], [HX + 2.5, 0.05]];   // [074 rev] o povo dos LADOS da faixa por onde a maca desce
function povoSala(t, modo = 'olha', so = null, lados = false) { (lados ? SALA_LADOS : SALA_POVO).forEach(([x, z], i) => { if (so && !so.includes(i)) return; const s = SPR[i];
  const fr = modo === 'mudo' ? FR.mudo : modo === 'espanto' ? (Math.floor(t * 7.5 + i) % 3 !== 2 ? FR.fala : FR.choque) : (x < HX ? FR.olhaD : FR.olhaE); sprPoe(s, x, z, fr); }); }
// a luz do PERDÃO (regra 61): coluna dourada que desce do buraco ATRÁS da maca e a poça que encosta no homem; fica no mesmo lugar até ele sair
// [074 rev · regras 50/61/42] a luz do PERDÃO: faíscas douradas descem do buraco e CHEGAM ao peito do homem antes de "perdoados" (25,36); então a coluna dourada fica
//     sobre a maca (atrás do cartão dele) e a poça encosta no tronco; a sala escurece um pouco para o ouro se destacar (contraste ≥ 40). O sol do buraco fica APAGADO aqui.
function luzPerdao(t, soPoca = false) { if (t < 24.9 || t > 49.2 || !cards.homem.deitado) return 0; const o = t < 26.6 ? 0.95 * ease(t, 25.15, 25.6) : 0.6;
  const T = noCartaoDeitado(300, 600), n = V3(0, 0, 1).applyQuaternion(cards.homem.m.quaternion), atrasT = T.clone().addScaledVector(n, -0.12);
  if (!soPoca) coluna('p', atrasT.x, atrasT.z, T.y - 0.02, 0.95 * o, 0.3, RB - T.y + 0.04);   // [rev2] UMA coluna contínua do buraco até a poça, estreita (dentro da largura do corpo dele)   // [074 rev] coluna curta (até ~1,1 m): não passa no rosto de ninguém atrás; as faíscas mostram que ela vem do buraco
  glowT('p', atrasT.x, T.y, atrasT.z, 1.35, 0.6 * o, 0.7);
  if (t < 26.6) for (let i = 0; i < 9; i++) { const k = clamp((t - 24.9 - i * 0.04) / 0.45), y = lerp(RB - 0.1, T.y + 0.05, sm(k)), dx = Math.sin(i * 2.1 + t * 6) * 0.18 * (1 - k * 0.5);
    const m = glowT('f', T.x + dx, y + (k >= 1 ? Math.sin(t * 5 + i) * 0.08 : 0), T.z + 0.05, 0.09, 0.95 * (1 - ease(t, 26.0, 26.5))); if (m) _parts.push(['faísca', m]); }
  return o; }
const escurecePerdao = t => { const k = ease(t, 24.95, 25.55) * (t < 26.44 ? 1 - ease(t, 25.8, 26.44) : (t >= 40.8 && t < 43.0) ? 1 : 0); hemi.intensity *= 1 - 0.32 * k; key.intensity *= 1 - 0.32 * k; LUZ_SALA.intensity *= 1 - 0.32 * k; };

const J_POS = [HX + 1.2, -0.15];
const E_POS = { e1: [1.6, -1.78], e2: [2.3, -1.78] };   // [074 rev] dois escribas (o plano do alto a ≥ 35° cabe os dois com folga)
function escribas(t, L, f = () => ({})) { for (const [k, [x, z]] of Object.entries(E_POS)) if (f(k) !== null) pessoa(k, x, z, { e: 'desconfiado', blink: B(t, x * 7 + z * 13), look: -0.6, sentado: 1, joelhos: true, ...CRUZA, ...f(k) }, L); }

function render2(t, L0, dentro, corte, sol) {
  let L = L0;
  const maca = () => { poeMaca(V3(HX, MACA_CHAO, HZ), 0); _macaSup = { tipo: 'chao' }; };
  const deitado = () => deitadoNaMaca(t, L);
  const salaPovo = (modo, so = null) => { for (const [k, x, z, lk] of [['p3', HX - 1.15, -0.95, 0.4]]) if (!so || so.includes(k)) pessoa(k, x, z, { e: modo, blink: false, look: lk, ...PENDE }, L); povoSala(t, 'mudo', [0, 4]); };
  if (t < 22.50) {
    // ——— 10 · "na cara de todo mundo": de lado pela ESQUERDA, abaixo do beiral: a maca no chão, o povo em volta de olhos arregalados e boca fechada; Jesus à direita ———
    _cena = '10 na cara'; _foco = ['jesus', 'p3']; _alt = 0.25; _alto = true; _espanto = true; _objNome = 'maca com o homem'; _objBox = [MACA];
    corte(); dentro(); L = ambiente(AMB.dentro); LUZ_SALA.intensity = 1.5;
    camMove(t, 20.80, 22.50, [HX - 0.5, 1.95, 4.92], [HX - 0.49, 1.95, 4.85], [HX + 0.12, 0.8, -0.75], [HX + 0.12, 0.8, -0.75], 59);
    maca(); deitado();
    pessoa('jesus', ...J_POS, { e: 'calmo', blink: B(t, 2), look: -0.5, ...PENDE }, L);
    salaPovo('choqueMudo');
  } else if (t < 26.44) {
    // ——— 11 · "Jesus olha aquilo e manda: 'seus pecados tão perdoados'": ângulo NOVO, pela DIREITA e de baixo (o povo da sala segue no fundo, os mesmos de 10);
    //      Jesus estende a mão com a palma PARA CIMA (regra 58); faíscas douradas descem do buraco e chegam ao peito dele em "perdoados"; a poça dourada fica no tronco ———
    _cena = '11 perdoados'; _foco = ['jesus']; _alt = 0.25; _objNome = 'maca com o homem'; _objBox = [MACA];
    corte(); dentro(); L = ambiente(AMB.dentro); LUZ_SALA.intensity = 1.5;
    camMove(t, 22.50, 26.44, [HX + 1.05, 1.35, 4.3], [HX + 1.0, 1.35, 4.15], [HX + 0.25, 0.75, -0.25], [HX + 0.25, 0.75, -0.25], 60);
    maca(); deitado(); escurecePerdao(t); luzPerdao(t);
    pessoa('jesus', ...J_POS, { e: fala(t, 24.37, 26.40, 'falaCalmo', 'calmo'), blink: B(t, 2), look: -0.7, cabeca: -4 * ease(t, 22.6, 23.0), ...reta(PENDE, { ...CONCHA_E, armR: PENDE.armR, bendR: PENDE.bendR }, ease(t, 23.55, 23.95)) }, L);
    salaPovo('choqueMudo', ['p3']);   // p1 não cabe inteiro deste ângulo; ninguém fica no cone da luz nem na linha da mão de Jesus
  } else if (t < 30.40) {
    // ——— 12 · "e na hora uns escribas ali sentados ficam por dentro fervendo": DOIS escribas no banco, câmera a ≥ 35° (o banco e os joelhos à vista); braços cruzados,
    //      olhos apertados e boca RETA (desconfiança, sem sorriso nem raiva); em "fervendo" (29,32) trocam olhares de lado ———
    _cena = '12 escribas'; _foco = ['e1', 'e2']; _alt = 0.25;
    corte(); dentro(); L = ambiente(AMB.dentro);
    camMove(t, 26.44, 30.40, [1.95, 2.2, 0.45], [1.95, 2.2, 0.35], [1.95, 0.55, -1.75], [1.95, 0.55, -1.75], 64);
    const tr = ease(t, 29.2, 29.5);
    escribas(t, L, k => ({ look: k === 'e1' ? lerp(-0.6, 0.8, tr) : lerp(-0.6, -0.8, tr), ...(k === 'e2' ? troca(t, 29.32, 'desconfiado', 'duvida') : {}) }));
  } else if (t < 32.60) {
    // ——— 13 · "tipo 'quem esse cara acha que é?'": outro ângulo (pela esquerda, também do alto): e1 vira a cabeça para e2 e cochicha com a mão em concha AO LADO da boca ———
    _cena = '13 quem e'; _foco = ['e1', 'e2']; _alt = 0.25;
    corte(); dentro(); L = ambiente(AMB.dentro);
    camMove(t, 30.40, 32.60, [1.0, 2.2, 0.05], [1.02, 2.2, 0.03], [1.95, 0.6, -1.75], [1.95, 0.6, -1.75], 64);
    escribas(t, L, k => k === 'e1' ? { e: fala(t, 30.72, 32.55, 'falaConfuso', 'duvida'), look: 0.9, cruza: false, cochicha: true, armL: PENDE.armL, bendL: PENDE.bendL } : { e: 'duvida', look: -0.8 });
  } else if (t < 35.20) {
    // ——— 14 · "e o mais doido é que Jesus saca o pensamento deles": Jesus de perto; em "saca" (34,04) vira o olhar para o lado dos escribas ———
    _cena = '14 saca'; _foco = ['jesus']; _alt = 0.40;
    corte(); dentro(); L = ambiente(AMB.dentro);
    camMove(t, 32.60, 35.20, [J_POS[0] - 0.4, 1.45, J_POS[1] + 3.2], [J_POS[0] - 0.38, 1.45, J_POS[1] + 3.0], [J_POS[0], 1.1, J_POS[1]], [J_POS[0], 1.1, J_POS[1]], 40);
    const vira = ease(t, 33.9, 34.3);
    pessoa('jesus', ...J_POS, { e: 'calmo', blink: B(t, 2), look: lerp(-0.4, 0.9, vira), cabeca: 5 * vira, ...PENDE }, L);
  } else if (t < 36.60) {
    // ——— 14b · "sem ninguém falar nada": os dois escribas, do alto (≥ 35°), CONGELAM (olhos de susto, boca fechada) ———
    _cena = '14b calados'; _foco = ['e1', 'e2']; _alt = 0.25;
    corte(); dentro(); L = ambiente(AMB.dentro);
    camMove(t, 35.20, 36.60, [2.4, 2.2, 0.4], [2.4, 2.2, 0.3], [1.95, 0.55, -1.75], [1.95, 0.55, -1.75], 64);
    escribas(t, L, k => ({ look: -0.7, ...troca(t, 35.32, 'desconfiado', 'choqueMudo') }));
  } else if (t < 40.80) {
    // ——— 15 · "e solta: 'o que é mais fácil, perdoar ou mandar levantar?'": Jesus de perto; em "perdoar" (38,72) uma palma para cima, em "levantar" (39,44) a outra;
    //      no fim os braços descem (no corte para 16 ele já está de braços soltos) ———
    _cena = '15 mais facil'; _foco = ['jesus']; _alt = 0.40;
    corte(); dentro(); L = ambiente(AMB.dentro);
    camMove(t, 36.60, 40.80, [J_POS[0] - 0.9, 1.5, J_POS[1] + 3.3], [J_POS[0] - 0.85, 1.5, J_POS[1] + 3.05], [J_POS[0], 1.15, J_POS[1]], [J_POS[0], 1.15, J_POS[1]], 40);
    const kE = ease(t, 38.55, 38.9), kD = ease(t, 39.3, 39.65), baixa = ease(t, 40.25, 40.7);
    const E0 = [196, 688], E1 = [110, 565], D0 = [404, 688], D1 = [490, 545];
    const P = { ...retaB(-1, E0, E1, kE * (1 - baixa)), ...retaB(1, D0, D1, kD * (1 - baixa)), ...(kE > 0.5 && baixa < 0.5 ? { concha: kD > 0.5 ? true : 'e' } : {}) };
    pessoa('jesus', ...J_POS, { e: fala(t, 36.72, 40.76, 'falaCalmo', 'calmo'), blink: B(t, 2), look: 0.75, ...P }, L);
  } else if (t < 43.00) {
    // ——— 16 · "aí ele vira pro paralítico e fala:": ângulo NOVO (pela esquerda e baixo); Jesus vira o olhar dos escribas para o homem; a luz dourada continua sobre ele ———
    _cena = '16 vira'; _foco = ['jesus']; _alt = 0.25; _objNome = 'maca com o homem'; _objBox = [MACA];
    corte(); dentro(); L = ambiente(AMB.dentro); LUZ_SALA.intensity = 1.5;
    camMove(t, 40.80, 43.00, [HX - 1.1, 1.2, 3.7], [HX - 1.05, 1.2, 3.55], [HX + 0.3, 0.7, -0.25], [HX + 0.3, 0.7, -0.25], 60);
    maca(); deitado(); escurecePerdao(42); luzPerdao(t);
    const vira = ease(t, 41.15, 41.6);
    pessoa('jesus', ...J_POS, { e: fala(t, 42.28, 42.96, 'falaCalmo', 'calmo'), blink: B(t, 2), look: lerp(0.8, -0.7, vira), cabeca: lerp(4, -4, vira), ...PENDE }, L);
  } else if (t < 46.00) {
    // ——— 17 · "levanta, pega tua maca e vai pra casa": Jesus visto de baixo; "levanta": a palma para cima sobe NA FRENTE DO PEITO (cotovelo baixo); "pega tua maca": o dedo
    //      aponta para baixo; "vai pra casa": a palma para cima indica a porta ———
    _cena = '17 levanta ordem'; _foco = ['jesus']; _alt = 0.40;
    corte(); dentro(); L = ambiente(AMB.dentro);
    camAt([J_POS[0] - 0.75, 0.55, J_POS[1] + 2.5], [J_POS[0] - 0.05, 1.2, J_POS[1]], 46);
    const kS = ease(t, 43.0, 43.25) * (1 - ease(t, 43.62, 43.85)), sobe = ease(t, 43.05, 43.6), kA = ease(t, 43.8, 44.05) * (1 - ease(t, 44.62, 44.85)), kC = ease(t, 44.82, 45.1);
    const R0 = [404, 688], L0p = [196, 688];
    const dir = kS > 0 ? retaB(1, R0, [440, lerp(600, 540, sobe)], kS) : { armR: PENDE.armR, bendR: PENDE.bendR };
    const esq = kA > 0 ? retaB(-1, L0p, [130, 650], kA) : kC > 0 ? retaB(-1, L0p, [95, 590], kC) : { armL: PENDE.armL, bendL: PENDE.bendL };
    pessoa('jesus', ...J_POS, { e: fala(t, 43.04, 45.92, 'falaCalmo', 'calmo'), blink: B(t, 2), look: -0.55, ...dir, ...esq, ...(kS > 0.5 ? { concha: 'd' } : kA > 0.5 ? { dedoE: true } : kC > 0.5 ? { concha: 'e' } : {}) }, L);
  } else if (t < 49.20) {
    // ——— 18 · TÍTULO "e no mesmo instante a pessoa levanta, pega a maca": ele está SENTADO de pernas cruzadas na ponta da maca (a lona inteira à vista, câmera alta 38°,
    //      no eixo da maca), mãos juntas na frente do peito; em "levanta" (47,60) se levanta (a cabeça sobe ≥ 20% da tela); em "pega" (48,24) desce da lona, agacha,
    //      fecha as duas mãos nas pontas das varas e levanta essa ponta da maca ———
    _cena = '18 levanta'; _foco = ['homem']; _alt = t < 47.62 ? 0.30 : 0.25; _prot = 'homem'; _titulo = true; _objNome = 'maca'; _objBox = [MACA];
    // [074 rev2] câmera em 3/4 (~45° do eixo da maca), alta (36°): a lona inteira aparece ao lado dele. Sentado de pernas cruzadas na ponta da lona (mãos juntas no
    //      peito); em "levanta" (47,60) se levanta; sai da lona para o lado da vara de cá; em "pega" (48,24) agacha, fecha as mãos na vara e LEVANTA a maca até ficar
    //      em pé ao lado dele (ponta de cima acima da cabeça), como vai carregá-la na saída. O momento-título (de pé, 48,05–48,2) tem ≥ 40%.
    corte(); dentro(); L = ambiente(AMB.dentro); LUZ_SALA.intensity = 1.5;
    { const kc = ease(t, 47.72, 48.3), kd = ease(t, 47.45, 48.3);   // recua desde que ele começa a levantar; só abaixa o ângulo depois que ele saiu do chão   // sentado: câmera alta (35,5°); depois de ele levantar, a câmera desce e recua (cabe a maca em pé, com a ponta de cima)
      camOrb([HX + lerp(0.34, 0.45, kc), lerp(0.8, 1.0, kc), HZ + lerp(0.21, 0.12, kc)], 47, lerp(36, 16, kc), lerp(2.38, 3.4, kd) * (1 - 0.25 * kd * (1 - kc)), 56); }   // abaixo do forro (y ≤ 2,3)
    luzPerdao(t, true);
    const sobe = ease(t, 47.45, 48.0), passa = ease(t, 48.0, 48.3), agacha = ease(t, 48.3, 48.55) * (1 - ease(t, 48.62, 49.1)), lev = ease(t, 48.6, 49.12);
    const R = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), dir = -1;
    poeMaca(V3(HX, MACA_CHAO, HZ), 0);
    const Pg = MACA.localToWorld(V3(PEGA1, -0.02, MVZ));   // a pega no chão: a vara de cá, perto da ponta
    // sentado na ponta da lona; depois fica de pé no ponto em que o plano do cartão passa pela pega (a mão chega na vara sem "pular" de profundidade)
    const S0 = MACA.localToWorld(V3(MV - 0.28, 0, 0)), uG = 300 + 120, S1 = Pg.clone().addScaledVector(R, -(uG - 300) * 0.002);
    const C = S0.clone().lerp(S1, passa), Y = MACA_CHAO * (1 - passa), po = { chao: 1 - sobe, sentado: 0.92 * agacha, agacha: agacha > 0, sentadoDesce: 300, ...(passa > 0.02 && passa < 0.98 ? passo(t, 6.5) : {}) };
    poe('homem', C.x, C.z, Y);
    const JUNTAS = { ...ikB(-1, 270, 560), ...ikB(1, 330, 560) };
    if (t < 48.3) { pessoa('homem', C.x, C.z, { e: t < 46.35 ? 'surprised' : 'alegre', blink: B(t, 31), look: t < 48.0 ? 0.2 : -0.4, ...po, ...JUNTAS }, L, Y); _macaSup = { tipo: 'chao' }; }
    else {
      const [ug, vg] = uvVis('homem', Pg, { ...po, sentado: 0.92 }), kp = ease(t, 48.3, 48.55);
      // mão direita (a de trás, lado da maca): do peito até a pega no chão; depois sobe junto com o corpo até a pega de carregar (ao lado da coxa)
      const G1 = [300 - dir * 118, 478], alvo1 = t < 48.6 ? [lerp(330, ug, kp), lerp(560, vg, kp)] : [lerp(ug, G1[0], lev), lerp(vg, G1[1], lev)];
      const base = { e: 'alegre', blink: B(t, 31), look: -0.4, ...po, ...ikRamo(1, alvo1[0], alvo1[1], ramoBaixo(1, 330, 560)) };
      pessoa('homem', C.x, C.z, { ...base, ...ikRamo(-1, 270, 560, ramoBaixo(-1, 270, 560)) }, L, Y);
      if (t >= 48.6) {   // a maca gira do chão para EM PÉ ao lado dele, presa na mão de trás
        const { q, T } = quatMacaPe(dir, true), q0 = new THREE.Quaternion(), qq = q0.clone().slerp(q, lev);
        const H = _maos.homem[1].clone(); MACA.position.set(0, 0, 0); MACA.quaternion.copy(qq); MACA.updateMatrixWorld(true);
        const g = MACA.localToWorld(V3(PEGA1, -0.02, MVZ)); MACA.position.copy(H).sub(g).addScaledVector(T, -0.06 * lev); MACA.updateMatrixWorld(true);
        const g2l = V3(PEGA2, -0.02, MVZ), [u2, v2] = uvVis('homem', MACA.localToWorld(g2l), po), k2 = ease(t, 48.85, 49.1);   // a segunda mão fecha na vara quando a maca já está quase em pé
        pessoa('homem', C.x, C.z, { ...base, ...ikRamo(-1, lerp(270, u2, k2), lerp(560, v2, k2), ramoBaixo(-1, 270, 560)) }, L, Y);
        _macaSup = { tipo: 'maos', pegas: [['homem', PEGA1 / MV, 1, 1], ...(k2 > 0.99 ? [['homem', PEGA2 / MV, 1, 0]] : [])], min: 1 }; _carrega = lev > 0.99;
      } else _macaSup = { tipo: 'chao' };
    }
    if (t >= 47.95 && t <= 48.3) _altMin = { k: 'homem', min: 0.40 };   // o momento-título: de pé, logo depois de "levanta"
  } else if (t < 51.32) {
    // ——— 19 · "e sai andando no meio da multidão": a sala em corte, câmera FIXA; ele atravessa de perfil para a esquerda com a maca no OMBRO (as duas mãos fechadas na vara) ———
    _cena = '19 sai'; _foco = ['homem']; _alt = 0.25; _partida = ['homem']; _objNome = 'maca'; _objBox = [MACA];
    corte(); dentro(); L = ambiente(AMB.dentro);
    camAt([HX - 0.42, 1.45, 0.5 + 6.4], [HX - 0.42, 1.0, 0.5], 2 * Math.atan(3.3 / 6.4) * 180 / Math.PI);
    const k = clamp((t - 49.3) / 1.55), X = HX - 0.1 - 1.25 * k, anda = t >= 49.3 && t < 50.85;
    { const kl = ease(t, 50.7, 51.32); hemi.intensity *= 1 + 0.12 * kl; key.intensity *= 1 + 0.12 * kl; }   // [regra 15] a sala clareia um pouco antes do corte para a rua
    carregaPe(t, X, 0.5, anda, L, 'alegre', -0.9, -1);
    // [074 rev3] a MULTIDÃO da sala volta (Jesus e o povo dos planos 10/11/16): dos DOIS lados do caminho dele — adiante (perto da porta) e atrás (de onde ele saiu) —
    //      longe da faixa que a maca varre na tela (ninguém atrás dele na altura da maca); quando ele passa, cada um recua ≥ 0,45 m
    pessoa('jesus', ...J_POS, { e: 'calmo', blink: B(t, 2), look: -0.7, ...PENDE }, L);
    const recua = (x0, z0, dx, dz, a) => { const kk = ease(t, a, a + 0.4); return [x0 + dx * kk, z0 + dz * kk, kk > 0.02 && kk < 0.98]; };
    pessoa('p3', ...recua(-3.05, -0.55, -0.1, -0.5, 50.15).slice(0, 2), { e: 'choqueMudo', blink: false, look: 0.6, ...PENDE }, L);
    [[-3.12, -1.25, 0.0, -0.45, 50.3], [0.8, -1.35, 0.1, -0.45, 49.3], [-0.05, -1.55, 0.25, -0.4, 49.45]].forEach(([x0, z0, dx, dz, a], i) => { const [x, z, mexe] = recua(x0, z0, dx, dz, a), s = SPR[i];
      sprPoe(s, x, z, mexe ? andaFr(t, s, 9) : FR.mudo); });
  } else if (t < 52.52) {
    // ——— 19b · "geral abrindo caminho sem acreditar": na rua, ele segue para a esquerda; em "abrindo" (51,68) quem está no caminho se afasta e ele passa entre eles ———
    _cena = '19b caminho'; _foco = ['homem']; _alt = 0.25; _objNome = 'maca'; _objBox = [MACA];
    { const kb = clamp((t - 51.32) / 1.1); hemi.intensity *= lerp(0.74, 1, kb); key.intensity *= lerp(0.74, 1, kb); }   // [regra 15] rampa de brilho depois do corte (de dentro para a rua)
    // [074 rev3] na rua, já longe da porta, na frente da parede LISA da casa vizinha (a maca em pé nunca fica sobre o vão da porta); segue para a ESQUERDA.
    //      Em "abrindo" (51,68) os dois que estão no caminho se afastam ≥ 0,6 m antes de ele chegar — um para a frente, outro para trás — e ele passa ENTRE os dois
    camAt([-7.0, 1.7, 3.4 + 6.0], [-7.0, 1.15, 3.4],   // a palmeira da rua (x −5,3) fica fora do quadro
      2 * Math.atan(3.2 / 6.0) * 180 / Math.PI);
    const k = clamp((t - 51.32) / 1.0), X = -6.66 - 0.56 * k;
    carregaPe(t, X, 3.4, t < 52.32, L, 'alegre', -0.9, -1);
    [[-7.4, 3.4, -0.62, -0.55], [-7.55, 3.55, -0.62, 0.72], [-8.55, 2.75, 0, 0]].forEach(([x, z, dx, dz], i) => {   /* o terceiro, mais adiante, já de lado, só olha */ const s = SPR[10 + i], k2 = ease(t, 51.55 + i * 0.05, 51.95 + i * 0.05), mexe = k2 > 0.02 && k2 < 0.98;
      sprPoe(s, x + dx * k2, z + dz * k2, mexe ? andaFr(t, s, 9) : FR.mudo); });
  } else if (t < 56.20) {
    // ——— 20 · "ficou um silêncio de choque": o povo da rua, parado: olhos arregalados e boca FECHADA ———
    _cena = '20 silencio'; _foco = ['p1', 'p2', 'p3', 'p4']; _alt = 0.25; _espanto = true;
    camMove(t, 52.52, 56.20, [DX + 1.9, 1.6, 10.6], [DX + 1.9, 1.6, 10.2], [DX + 1.9, 1.15, 3.9], [DX + 1.9, 1.15, 3.9], 49);
    povoRua(t, L, 'choqueMudo');
  } else if (t < 60.80) {
    // ——— 21 · "e depois todo mundo explodiu em espanto: 'nunca vimos nada assim'": em "explodiu" (56,88) as palmas abrem PARA CIMA e para os lados, sobrancelhas ERGUIDAS,
    //      cabeça um pouco para cima, boca em "O" falando (maravilha: sem sorriso de festa e sem cara de medo) ———
    _cena = '21 espanto'; _foco = ['p1', 'p2', 'p3', 'p4']; _alt = 0.25; _espanto = true;
    camMove(t, 56.20, 60.80, [DX + 1.9, 1.5, 9.7], [DX + 1.9, 1.5, 9.4], [DX + 1.9, 1.15, 3.9], [DX + 1.9, 1.15, 3.9], 57);
    povoRua(t, L, 'espanto');
  } else if (t < 63.40) {
    // ——— 22 · "e eu fico pensando como um teto aberto": a sala vazia, olhando para cima: o buraco no teto, o céu e o sol que desce até o chão (sala mais clara: sem salto de brilho no corte) ———
    _cena = '22 teto aberto';
    dentro(); L = ambiente(AMB.dentro); sol(0.45); { const kc = ease(t, 62.6, 63.4); hemi.intensity *= 1.6 + 0.5 * kc; key.intensity *= 1.5 + 0.4 * kc; } LUZ_SALA.intensity = 3.0;
    camMove(t, 60.80, 63.40, [HX + 1.6, 0.9, 2.3], [HX + 1.5, 0.9, 2.1], [HX, 1.6, HZ - 0.2], [HX, 2.1, HZ - 0.1], 50);
  } else if (t < 64.45) {
    // ——— 23a · "virou o lugar exato": a casa vista do ALTO, de longe: o teto ABERTO (o buraco e as duas tampas viradas) e, na rua, ele indo para casa com a maca no ombro ———
    _cena = '23a teto de fora'; _alto = true;
    { const kb = ease(t, 63.4, 64.2); hemi.intensity *= lerp(0.72, 1, kb); key.intensity *= lerp(0.72, 1, kb); }   // [regra 15] rampa de brilho depois do corte
    camAt([0.4, 10.5, 15.0], [-0.4, 0.8, 2.0], 44);
    const k = clamp((t - 63.4) / 1.05), X = 1.2 - 0.9 * k;
    carregaPe(t, X, 4.3, true, L, 'alegre', -0.9, -1);
  } else {
    // ——— 23b · "onde a vida recomeçou": na rua, câmera FIXA; ele vai de perfil com a maca no ombro e, em "vida" (64,92), levanta a cabeça sorrindo, pupilas no meio ———
    _cena = '23b vida'; _foco = ['homem']; _alt = 0.25; _partida = ['homem']; _objNome = 'maca'; _objBox = [MACA];
    // [074 rev2] câmera FIXA; ele anda para a ESQUERDA (olhar e corpo para onde vai), a maca em pé ao lado; em "vida" (64,92) levanta a cabeça, pupilas no meio
    camAt([0.15, 2.0, 4.3 + 6.2], [0.15, 1.2, 4.3], 2 * Math.atan(2.9 / 6.25) * 180 / Math.PI);
    const k = clamp((t - 64.45) / 1.3), X = 0.3 - 1.2 * k, anda = t < 65.75;
    const ergue = ease(t, 64.8, 65.2);
    carregaPe(t, X, 4.3, anda, L, 'alegre', -0.9 * (1 - ergue), -1, { queixo: -0.7 * ergue, cima: 0.25 * ergue });
  }
  return L;
}
// ——— [074 rev] o homem curado leva a maca no OMBRO, ao longo do caminho (dir = +1 para a direita, −1 para a esquerda): a lona apoiada no ombro, as DUAS mãos fechadas
//     na vara de cá, perto do ombro; anda de perfil (olhar e corpo inclinados para onde vai) ———
// ——— [074 rev2] carregar a maca EM PÉ, ao lado e um pouco atrás (dir = sentido da caminhada na tela: −1 esquerda): as DUAS mãos fechadas na vara de cá
//     (uma perto da ponta de baixo, ao lado da coxa; a outra 0,26 m acima, cruzando o peito), a LONA VIRADA PARA A CÂMERA, a ponta de cima acima da cabeça.
//     A maca fica 6 cm atrás do plano do cartão: braços e mãos sempre por cima dela. ———
const INCL = 62 * Math.PI / 180, PEGA1 = MV - 0.58, PEGA2 = MV - 0.26;   // a mão de trás no alto (altura do ombro); a outra, cruzando o corpo, 0,32 m abaixo (perto do quadril)   // seguram a ponta +x (a mesma que ele pega do chão no título): a outra ponta fica para cima
function quatMacaPe(dir) { const R = V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize(), T = V3(0, 0, 1).applyQuaternion(cam.quaternion).setY(0).normalize();
  const up = R.clone().multiplyScalar(-dir * Math.cos(INCL)).add(V3(0, Math.sin(INCL), 0)).normalize(), long = up.clone().negate(), nrm = T.clone().sub(long.clone().multiplyScalar(T.dot(long))).normalize(), zA = long.clone().cross(nrm);   // o eixo +x local aponta para BAIXO (a ponta segura embaixo)
  const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(long, nrm, zA)); const sz = zA.dot(R) * dir > 0 ? 1 : -1; return { q, sz, T }; }
// coloca a maca para a pega 1 cair exatamente no ponto H (mundo); qOri = orientação
function macaNaPega(H, q, sz, T, atras = 0.06) { MACA.position.set(0, 0, 0); MACA.quaternion.copy(q); MACA.updateMatrixWorld(true); const g = MACA.localToWorld(V3(PEGA1, -0.02, sz * MVZ));
  MACA.position.copy(H).sub(g).addScaledVector(T, -atras); MACA.updateMatrixWorld(true); MACA.visible = true; }
function carregaPe(t, X, Z, anda, L, e, look, dir, extra = {}) {
  const po = anda ? { ...passo(t, 6.5), lean: 4 * dir } : { lean: 0 }, sd1 = -dir, sd2 = dir;   // a mão de trás (lado da maca) segura embaixo; a outra cruza o peito
  poe('homem', X, Z);
  const G1 = [300 - dir * 118, 478], R1 = ramoBaixo(sd1, G1[0], G1[1]);
  const base = { e, blink: B(t, 31), look, ...po, ...extra, ...ikRamo(sd1, G1[0], G1[1], R1) };
  pessoa('homem', X, Z, { ...base, ...(sd2 < 0 ? { armL: PENDE.armL, bendL: PENDE.bendL } : { armR: PENDE.armR, bendR: PENDE.bendR }) }, L);
  const { q, sz, T } = quatMacaPe(dir); macaNaPega(_maos.homem[sd1 < 0 ? 0 : 1].clone(), q, sz, T);
  const [u2, v2] = uvVis('homem', MACA.localToWorld(V3(PEGA2, -0.02, sz * MVZ)), po);
  pessoa('homem', X, Z, { ...base, ...ikRamo(sd2, u2, v2, ramoBaixo(sd2, u2, v2)) }, L);
  _macaSup = { tipo: 'maos', pegas: [['homem', PEGA1 / MV, sz, sd1 < 0 ? 0 : 1], ['homem', PEGA2 / MV, sz, sd2 < 0 ? 0 : 1]] }; _carrega = true;
}
// o povo da rua que viu (p1–p4 na frente, figurantes atrás)
function povoRua(t, L, modo) {
  const pos = { p1: [DX + 0.8, 4.0], p2: [DX + 1.55, 3.75], p3: [DX + 2.3, 4.05], p4: [DX + 3.0, 3.8] }, lk = { p1: 0.5, p2: 0.6, p3: 0.4, p4: 0.3 };
  for (const [k, [x, z]] of Object.entries(pos)) { const i = +k[1], sal = modo === 'espanto' ? 0.05 * Math.max(0, Math.sin(Math.PI * clamp((t - 56.88 - i * 0.06) / 0.35))) : 0;
    const ab = ease(t, 56.8 + i * 0.05, 57.15 + i * 0.05), P = modo === 'espanto' ? reta(PENDE, MARAVILHA_P, ab) : PENDE;
    const e = modo === 'espanto' ? (t < 56.5 ? 'choqueMudo' : t < 56.88 ? 'maravilha' : fala(t + i * 0.13, 56.88, 60.7, 'maravilhaFala', 'maravilha')) : 'choqueMudo';   // a troca de olhos em 56,5 acontece numa piscada
    pessoa(k, x, z, { e, blink: modo === 'espanto' && Math.abs(t - 56.5) < 0.07, look: modo === 'espanto' && t > 57.6 ? (i % 2 ? 0.6 : -0.6) : lk[k], queixo: modo === 'espanto' ? -0.35 * ab : 0, ...P }, L, sal); }
  [[DX + 0.75, 2.95], [DX + 1.5, 2.9], [DX + 2.25, 3.0], [DX + 3.0, 2.95]].forEach(([x, z], i) => sprPoe(SPR[30 + i], x, z, modo === 'espanto' && t > 56.88 ? (Math.floor(t * 7.5 + i) % 3 !== 2 ? FR.fala : FR.choque) : FR.mudo));
}
const troca = (t, T0, A, Bx) => ({ e: t < T0 ? A : Bx, blink: Math.abs(t - T0) < 0.07 });
let _altMin = null, _elenco = '', _interior = false, _desce = false, _objBuraco = false, _carrega = false, _maoAnt = null;
function fim(t) {
  if (TESTE) testeQuebra(TESTE, t);
  for (const c of Object.values(cards)) if (c.m.visible && !c.deitado) c.m.rotation.set(0, yawDe(c.m), 0);
  for (const s of SPR) if (s.m.visible) sprVira(s);
  { cam.updateMatrixWorld(); const viz = []; SPR.forEach((s2, i) => { if (!s2.m.visible) return; const P = s2.m.position, a = Math.atan2(cam.position.x - P.x, cam.position.z - P.z), ax = Math.cos(a), az = -Math.sin(a);
      const xs = [-1, 1].flatMap(sd => [0.2, 1.7].map(y => proj(P.x + sd * 0.32 * ax, P.y + y, P.z + sd * 0.32 * az))).filter(q => q[2] < 1);
      if (!xs.length || xs.some(q => Math.abs(q[0]) > 1)) s2.m.visible = false; else viz.push(i); }); _elenco = viz.join(','); }
  ceu.position.copy(cam.position); SOMBRA_BURACO.visible = false;   // [074 rev] pelo buraco se vê a SALA (não uma mancha escura)
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// ——— luminância (AUDIT: rosto clareado, brilho médio, topo do quadro) ———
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

// casos que PRECISAM falhar, um por regra nova (node motor/audit.mjs com ?teste=… via cópia no scratchpad)
function testeQuebra(T, t) {
  const c = k => cards[k].m;
  // — herdadas —
  if (T === 'cortado' && _cena.startsWith('15')) c('jesus').position.x += 1.2;
  if (T === 'bloqueado' && _cena.startsWith('11')) { const P = c('jesus').position; pessoa('p2', P.x, P.z + 0.9, { e: 'calmo', ...SOLTO }, '#ffffff'); }
  if (T === 'citado' && _cena.startsWith('12')) _foco = [];
  if (T === 'fala' && _cena.startsWith('15')) fala(t, 0, 1, 'falaCalmo', 'alegre');
  if (T === 'raiva' && _cena.startsWith('12')) _pose.e2.e = 'focus';
  if (T === 'ceuFaixa' && _cena.startsWith('01')) skyMat.uniforms.hor.value.setRGB(0.45, 0.45, 0.46);
  if (T === 'pisca' && _cena.startsWith('17') && t > 43.6 && t < 44.0) _pose.jesus.blink = true;
  if (T === 'cotoveloVira' && _cena.startsWith('15') && t >= 39.9) { const P = _pose.jesus.arms, m = bracoPos(P, 1).mao; const r = [1, -1].map(q => ikRamo(1, m[0], m[1], q)); Object.assign(P, Math.round(t * 30) % 2 ? r[0] : r[1]); }
  if (T === 'cabecaFora' && _cena.startsWith('20')) camAt([cam.position.x, cam.position.y - 0.3, cam.position.z], [_alvo.x, _alvo.y - 2.4, _alvo.z], cam.fov);   // as cabeças saem pelo topo
  if (T === 'fatia' && _cena.startsWith('19b')) { const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), hw = cam.position.distanceTo(_alvo) * Math.tan(cam.fov * Math.PI / 360) * W / H; pessoa('p4', _alvo.x + R.x * hw, _alvo.z + R.z * hw, { e: 'calmo', ...SOLTO }, '#ffffff'); }   // um cartão fora do foco cortado pela borda direita   // cartão fora do foco cortado pela borda
  if (T === 'luzBorda' && _cena.startsWith('11')) coluna('p', HX - 1.25, HZ - 0.5, 0, 0.8, 0.45, 2.5);
  // — novas da 074 —
  if (T === 'deitadoFrente' && _cena.startsWith('11')) camAt([HX - 2.6, 0.7, HZ + 0.4], [HX, 0.4, HZ], 40);            // câmera baixa e no eixo da maca: o deitado vira "em pé"
  if (T === 'macaSolta' && _cena.startsWith('09') && t > 19.5) _macaSup = null;                                          // maca pendurada sem corda registrada
  if (T === 'macaLonge' && _cena.startsWith('05')) MACA.position.add(V3(0, 0.25, 0));                                     // a vara longe das mãos de quem carrega
  if (T === 'macaSalta' && _cena.startsWith('09') && t >= 19.6) MACA.position.y -= 0.6;                                  // a maca pula 0,6 m num quadro
  if (T === 'macaSemMao' && _cena.startsWith('09') && t >= 19.4) MACA.position.y -= 1.0 * (t - 19.4);                  // a maca desce mais rápido que a mão que segura
  if (T === 'objCortado' && _cena.startsWith('16')) camAt([cam.position.x - 1.1, cam.position.y, cam.position.z], [_alvo.x - 1.1, _alvo.y, _alvo.z], cam.fov);
  if (T === 'tampaSemMao' && _cena.startsWith('08')) _tampaReg = [];                                                    // a tampa gira sem mão registrada
  if (T === 'cordaTeto' && _cena.startsWith('09')) _cordaPts.push([V3(HX - 1.5, RY + 0.5, 0), V3(HX - 1.5, 1.0, 0)]);     // corda atravessando a laje fora do buraco
  if (T === 'espantoRi' && _cena.startsWith('21')) _pose.p1.e = 'falaAlegre';
  if (T === 'tituloPequeno' && _cena.startsWith('18')) { cards.homem.m.scale.setScalar(0.45); cards.homem.m.updateMatrixWorld(); }   // o homem pequeno no título: < 40%
  // — novas da revisão 3 —
  if (T === 'semMultidao' && _cena.startsWith('19 ')) { SPR.forEach(f => f.m.visible = false); for (const k of ['jesus', 'p3']) cards[k].m.visible = false; }   // "multidão" sem ninguém
  if (T === 'cabecaRosto' && _cena.startsWith('19b')) { const s2 = SPR[12]; const P = cards.homem.m.position; sprPoe(s2, P.x - 0.05, P.z - 0.9, FR.mudo); sprVira(s2); }   // um figurante logo atrás dele: a cabeça dele cobre o rosto
  // — novas da revisão 2 —
  if (T === 'macaDeLado' && _cena.startsWith('19 ')) { MACA.rotateX(Math.PI / 2); MACA.updateMatrixWorld(true); }   // gira em torno do eixo comprido: a lona fica de lado (fina)   // a lona de lado (fina) na saída
  if (T === 'corteSemMao' && _cena.startsWith('18') && t > 48.95) _macaSup = { tipo: 'chao' };                        // fim do 18 sem a maca na mão → no 19 ela "aparece" na mão
  if (T === 'bracoSumido' && _cena.startsWith('19 ')) { const b = bracoPos(_pose.homem.arms, 1), E = poseCartao('homem', ...b.cot), M2 = poseCartao('homem', (b.cot[0] + b.mao[0]) / 2, (b.cot[1] + b.mao[1]) / 2), P = E.clone().lerp(M2, 0.5), d = cam.position.clone().sub(P).normalize();
    OCLUSOR.visible = true; OCLUSOR.position.copy(P).addScaledVector(d, 0.25); OCLUSOR.scale.set(0.36, 0.36, 1); OCLUSOR.lookAt(cam.position); OCLUSOR.updateMatrixWorld(); }   // uma tábua na frente do cotovelo e do antebraço; a mão fica de fora
  // — novas da revisão 074 —
  if (T === 'macaTeto' && _cena.startsWith('09') && t > 18.8 && t < 19.4) { MACA.position.x += 1.3; MACA.updateMatrixWorld(true); }   // a maca descendo FORA do buraco: atravessa a laje
  if (T === 'macaRosto' && _cena.startsWith('09')) { sprPoe(SPR[38], HX + 0.1, -1.4, FR.mudo); sprVira(SPR[38]); }                        // um rosto na faixa por onde a maca desce
  if (T === 'ceuDentro' && _cena.startsWith('10')) { TETO_X.visible = false; TETO_F.visible = false; TETO_G.visible = false; }             // sala sem teto: céu acima da parede do fundo
  if (T === 'buracoPequeno' && _cena.startsWith('08')) camOrb([HX, RY + 0.35, HZ - 0.1], 0, 52, 14, 46);                                // o buraco longe, pequeno no quadro
  if (T === 'rostoDeitado' && _cena.startsWith('10')) { const F = noCartaoDeitado(300, 290); sprPoe(SPR[39], F.x + (cam.position.x - F.x) * 0.25, 0, FR.mudo); SPR[39].m.position.z = F.z + (cam.position.z - F.z) * 0.25; SPR[39].m.position.y = Math.max(0, F.y - 1.2); }
}

function topoEhCeu() { const rc = new THREE.Raycaster(); let n = 0;
  for (const x of [-0.8, 0, 0.8]) { rc.setFromCamera(new THREE.Vector2(x, 0.97), cam); const hits = rc.intersectObjects(scene.children, true).filter(h => h.object !== ceu && h.object.visible && visivel(h.object) && !(h.object.material && h.object.material.blending === THREE.AdditiveBlending));
    if (!hits.length) n++; } return n > 0; }
window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro();
  { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230 && !_interior && topoEhCeu()) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); }
  if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`);
  r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
window._dbg = s => eval(s);   // depuração (diagnóstico da AUDIT)
const TESTE = new URLSearchParams(location.search).get('teste') || '';
render(0);
window.READY = true;
