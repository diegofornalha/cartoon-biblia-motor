// 069 · A chamada de Eliseu, 1 Reis 19:19-21 (narração 066_chamada-de-eliseu.mp3, 60,80 s) — estilo Cartoon 3D. Sem texto, letras ou números.
// Base: a infraestrutura de 068-torre-babel (cartões, ik, misturaPose, fala, auditoria). Mundo novo: o campo arado de Abel-Meolá (x ≈ 0) com as DOZE juntas de bois
// em escalão (Eliseu com a 12ª, a mais perto da câmera), a casa dos pais (x ≈ 18), o fogo do arado e a estrada (x ≈ -150).
// O MANTO de Elias é um objeto 3D (pano desenhado num plano que encara a câmera) cuja posição sai SEMPRE das mãos de quem o segura (regra 16): dobrado nas mãos de Elias,
// aberto, lançado num arco CONTÍNUO (regras 32/40/47) e assentado nos ombros de Eliseu, onde fica até o fim (preso ao cartão dele).
// "Mata os bois": NADA de violência — Eliseu tira a canga (a madeira) dos bois, a madeira do arado vira fogo e a comida é repartida. Nenhum boi ferido aparece.
// A despedida dos pais é um abraço sem mão no rosto de ninguém (regra 31). "Seguiu Elias" é uma partida LATERAL com câmera fixa (regra 38). Deus não aparece (só seria luz).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';
const W = 1080, H = 1920, DUR = 61.60;   // áudio 60,80 s + 0,8 s de respiro (o render.sh corta em DUR)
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
scene.fog = new THREE.Fog('#f0dcc0', 90, 420);
const cam = new THREE.PerspectiveCamera(42, W / H, 0.2, 1500);   // [rev v69] near 0,2: menos z-fighting scene.add(cam);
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
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, mei: { value: new THREE.Color() }, usaMeio: { value: 0 } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, mei; uniform float usaMeio; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.), f = pow(y, .55); vec3 c = mix(hor, top, f);
      if (usaMeio > 0.5) c = f < 0.45 ? mix(hor, mei, f / 0.45) : mix(mei, top, (f - 0.45) / 0.55);   // [069 rev] aurora: horizonte → meio dourado → topo azul-claro (nunca o cinza do meio)
      gl_FragColor = vec4(c,1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), skyMat); ceu.renderOrder = -10; scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
for (let i = 0; i < 30; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 10 + rnd(i * 5) * 8, base = [-150, 0, 0][i % 3];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  const lado = i % 4 === 3 ? 1 : -1;
  g.position.set(base + ((i / 3 | 0) - 5) * 38 + rnd(i) * 14, 70 + rnd(i * 7) * 40, lado * (300 + rnd(i * 3) * 80));
}

// ——— o chão: capim verde; o campo ARADO (sulcos marrons ao longo de x) em x ∈ [-46, 13], z ∈ [-50, 1.6]; a trilha da fazenda (z ≈ 6) e a ESTRADA da partida (x ≈ -150) ———
const hgt = () => 0;
const ESTRADA = [[-138, 0], [-146, 0], [-154, 0], [-160, -2], [-166, -8], [-170, -16], [-169, -26], [-174, -36], [-182, -46], [-186, -58], [-194, -70], [-200, -84]];
function distEstrada(x, z) { let d = 99; for (let i = 0; i < ESTRADA.length - 1; i++) { const [ax, az] = ESTRADA[i], [bx, bz] = ESTRADA[i + 1], vx = bx - ax, vz = bz - az, k = clamp(((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz));
  d = Math.min(d, Math.hypot(x - ax - vx * k, z - az - vz * k)); } return d; }
{
  const X0 = -230, X1 = 90, Z0 = -130, Z1 = 60, nx = 320, nz = 190;
  const geo = new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, nx, nz); geo.rotateX(-Math.PI / 2); geo.translate((X0 + X1) / 2, 0, (Z0 + Z1) / 2);
  const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color(), gr = new THREE.Color('#8cbc5a'), gr2 = new THREE.Color('#7aac4e'), ter = new THREE.Color('#c8a070');
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), n = rnd(Math.floor(x * 0.7) * 31 + Math.floor(z * 0.7) * 7);
    c.copy(gr).lerp(gr2, n * 0.8);
    const trilha = Math.abs(z - 6) < 1.3 && x > -60 && x < 70, de = distEstrada(x, z);
    if (trilha) c.lerp(ter, 0.85); if (de < 2.0) c.lerp(ter, de < 1.2 ? 0.9 : 0.5);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  const tx = textura('#ffffff', g => { for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,250,230' : '60,80,30'},${.05 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 6, 1 + rnd(i + 1) * 3, rnd(i * 5) * 3, 0, 7); g.fill(); } }, 1);
  tx.repeat.set(120, 80);
  add(scene, new THREE.Mesh(geo, toon('#ffffff', { map: tx, vertexColors: true })), 0, 0, 0, 0);
}
// o campo arado: sulcos (faixas escuras ao longo de x)
const CAMPO = { x0: -46, x1: 42, z0: -50, z1: 1.6 };
{ const tx = textura('#a8784a', g => { for (let r = 0; r < 16; r++) { g.fillStyle = r % 2 ? '#8a5a34' : '#b88858'; g.fillRect(0, r * 32, 512, 14); } for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(60,40,20,${.08 + rnd(i) * .1})`; g.fillRect(rnd(i * 3) * 512, rnd(i * 7) * 512, 6, 3); } }, 1);
  tx.repeat.set((CAMPO.x1 - CAMPO.x0) / 6, (CAMPO.z1 - CAMPO.z0) / 6);
  const m = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(CAMPO.x1 - CAMPO.x0, CAMPO.z1 - CAMPO.z0), toon('#ffffff', { map: tx })), (CAMPO.x0 + CAMPO.x1) / 2, 0.012, (CAMPO.z0 + CAMPO.z1) / 2, 0);
  m.rotation.x = -Math.PI / 2; }
// morros no horizonte (verdes perto, azulados longe) e árvores
for (const [x, z, r, c] of [[-60, -150, 60, '#8a98b0'], [40, -160, 70, '#97a4ba'], [-130, -170, 60, '#a4aec0'], [-230, -150, 70, '#8a98b0'], [100, -120, 50, '#97a4ba'],
  [-40, 120, 55, '#8a98b0'], [-160, 110, 60, '#97a4ba'], [60, 110, 60, '#a4aec0'], [-280, -40, 60, '#8a98b0'], [-260, 60, 55, '#97a4ba']])
  add(scene, new THREE.Mesh(esfera(r, 20, 10), toon(c, { fog: false })), x, -r * 0.78, z, 0.0).scale.set(2.0, 1, 1);
for (const [x, z, r] of [[-30, -75, 16], [15, -80, 20], [-75, -70, 18], [-185, -110, 22], [-210, -95, 18], [-150, -100, 16], [35, -40, 14]]) add(scene, new THREE.Mesh(esfera(r, 20, 10), toon('#7aa45a')), x, -r * 0.62, z, 0.0).scale.set(1.8, 1, 1);
const OBST = [];
function arvore(x, z, s = 1) { const tr = add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 2.2 * s, 8), toon('#7a5a3a')), x, 1.1 * s, z, 0.03);
  for (const [dx, dy, dz, r] of [[0, 2.5, 0, 1.0], [-0.6, 2.2, 0.2, 0.7], [0.6, 2.3, -0.1, 0.75]]) add(scene, new THREE.Mesh(esfera(r * s, 12, 8), toon('#6a9a4a')), x + dx * s, dy * s, z + dz * s, 0.04);
  OBST.push({ m: tr, o: 'árvore' }); }
for (const [x, z, s] of [[-20, 12, 1.2], [-8, 13, 1], [60, 1, 1.3], [62, 12, 1], [44, 12, 1.1], [-50, 10, 1.1], [-38, -56, 1.2], [5, -56, 1.1], [-140, 6, 1.1], [-158, 8, 1.3], [-152, -9, 1.0], [-176, -4, 1.2], [-160, -30, 1.1], [-180, -26, 1.0], [-190, -52, 1.2], [-176, -60, 1.0], [-132, -6, 1.0]]) arvore(x, z, s);
// a casa dos pais (barro, porta escura) e um murinho de pedra
const CASA = { x: 55.5, z: 2.5 };
{ const g = new THREE.Group(); g.position.set(CASA.x, 0, CASA.z); scene.add(g);
  const m = add(g, new THREE.Mesh(box(5, 3, 4), toon('#dcb88a')), 0, 1.5, 0, 0.05); m.name = 'casa'; OBST.push(m);
  add(g, new THREE.Mesh(box(5.3, 0.25, 4.3), toon('#a8784a')), 0, 3.1, 0, 0.03);
  add(g, new THREE.Mesh(box(1.0, 1.8, 0.06), toon('#4a3020')), -0.8, 0.9, 2.03, 0);
  add(g, new THREE.Mesh(box(0.7, 0.6, 0.06), toon('#4a3020')), 1.3, 1.8, 2.03, 0); }

// ——— BOIS: corpo, pescoço, cabeça com chifres, quatro pernas grossas (giram no quadril com a distância andada: nunca "andam no lugar") ———
function elip(rx, ry, rz, ws = 18, hs = 12) { const g = new THREE.SphereGeometry(1, ws, hs); g.scale(rx, ry, rz); return g; }
function criaBoi(cor, cor2) {
  const G = new THREE.Group(); scene.add(G); const mt = toon(cor), mt2 = toon(cor2), chifre = toon('#efe6cc'), casco = toon('#3a2a22');
  add(G, new THREE.Mesh(elip(0.88, 0.46, 0.42), mt), 0, 1.0, 0, 0.035);                         // corpo
  add(G, new THREE.Mesh(elip(0.34, 0.30, 0.30), mt), 0.72, 1.18, 0, 0.03);                        // cernelha / pescoço
  const cab = new THREE.Group(); cab.position.set(1.02, 1.08, 0); G.add(cab);
  add(cab, new THREE.Mesh(elip(0.26, 0.2, 0.19), mt), 0.06, 0, 0, 0.03);                          // cabeça
  add(cab, new THREE.Mesh(elip(0.14, 0.13, 0.16), mt2), 0.27, -0.1, 0, 0.025);                    // focinho claro
  for (const s of [-1, 1]) {
    const ch = add(cab, new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.30, 8), chifre), 0.0, 0.2, s * 0.17, 0.012); ch.rotation.set(s * 0.9, 0, 0.25);   // chifres para cima e para fora
    const or = add(cab, new THREE.Mesh(elip(0.1, 0.045, 0.05), mt), -0.06, 0.08, s * 0.22, 0.012); or.rotation.y = s * 0.5;
    add(cab, new THREE.Mesh(esfera(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.2, 0.06, s * 0.14, 0);   // olhos
  }
  const pernas = [];
  for (const [px, pz] of [[0.58, 0.22], [0.58, -0.22], [-0.58, 0.22], [-0.58, -0.22]]) { const pg = new THREE.Group(); pg.position.set(px, 0.82, pz); G.add(pg);
    add(pg, new THREE.Mesh(cil(0.11, 0.09, 0.74, 10), mt), 0, -0.37, 0, 0.025); add(pg, new THREE.Mesh(cil(0.1, 0.11, 0.1, 10), casco), 0, -0.77, 0, 0.012); pernas.push(pg); }
  const rabo = add(G, new THREE.Mesh(cil(0.025, 0.025, 0.6, 6), mt), -0.9, 0.82, 0, 0.01); rabo.rotation.z = -0.2;
  add(G, new THREE.Mesh(elip(0.05, 0.09, 0.05), toon('#3a2a22')), -0.96, 0.5, 0, 0.01);
  G.userData = { pernas, cab }; return G;
}
// uma JUNTA: dois bois lado a lado (z ± 0,52), a CANGA de madeira sobre os pescoços, o timão até o ARADO e a rabiça (cabo) do arado onde o lavrador segura
const CANGA_L = 1.08;
function criaCanga() { const G = new THREE.Group(); scene.add(G); const mad = toon('#8a5a2e');
  add(G, new THREE.Mesh(box(0.16, 0.13, CANGA_L), mad), 0, 0, 0, 0.02);   // [069 rev] 1,08 m; os pinos ficam PARA CIMA (para baixo eles pareciam pés de mesa)
  for (const s of [-1, 1]) for (const d of [-0.12, 0.12]) add(G, new THREE.Mesh(box(0.04, 0.2, 0.04), toon('#6a4022')), 0, 0.15, s * 0.38 + d, 0.008);
  G.name = 'canga'; return G; }
function criaArado() { const G = new THREE.Group(); scene.add(G); const mad = toon('#8a5a2e');
  // origem = a ponta da relha no chão; +x = para a frente (para os bois)
  const tim = add(G, new THREE.Mesh(box(1.95, 0.08, 0.08), mad), 0.835, 0.575, 0, 0.015); tim.rotation.z = 0.535;      // timão subindo até a canga
  const rel = add(G, new THREE.Mesh(box(0.55, 0.07, 0.07), toon('#6a6a72')), 0.05, 0.08, 0, 0.012); rel.rotation.z = -0.25;   // relha (ferro) no sulco
  const rab = add(G, new THREE.Mesh(box(0.07, 1.0, 0.07), mad), -0.22, 0.48, 0, 0.012); rab.rotation.z = 0.45;      // rabiça inclinada para trás
  add(G, new THREE.Mesh(box(0.07, 0.07, 0.34), mad), -0.43, 0.93, 0, 0.012);                                         // a manopla em cima
  G.name = 'arado'; return G; }
const MAO_ARADO = V3(-0.43, 0.93, 0);
const ESC_BOI = 0.75, X_BOI = 1.75, X_CANGA = 2.29, Y_CANGA = 1.07;   // [069 rev] bois a 0,75: a canga fica na altura do OMBRO de Eliseu (nunca atrás da cabeça)   // bois a 0,85 (1,25 m na cernelha): a canga fica na altura do peito de quem a tira   // ponto (no arado) onde ficam as mãos do lavrador
function poeBoi(b, x, z, ry, fase) { b.position.set(x, 0, z); b.rotation.set(0, ry, 0); b.scale.setScalar(ESC_BOI); b.visible = true;
  b.userData.pernas.forEach((pg, i) => { pg.rotation.z = 0.32 * Math.sin(fase + (i === 0 || i === 3 ? 0 : Math.PI)); }); b.userData.cab.rotation.z = -0.08 + 0.03 * Math.sin(fase * 2); }
const CORES_BOI = [['#9a6a42', '#e8d8c0'], ['#c8b498', '#f2e8d8'], ['#7a5236', '#e0c8a8'], ['#b08860', '#efe0c8']];
const JUNTAS = Array.from({ length: 12 }, (_, i) => ({ bois: [criaBoi(...CORES_BOI[i % 4]), criaBoi(...CORES_BOI[(i + 1) % 4])], canga: criaCanga(), arado: criaArado() }));
// junta n (0 = a 1ª, lá na frente; 11 = a 12ª, a de Eliseu): o lavrador fica em xL, na linha z; os bois a +1,9 m (centro) e a canga a +2,6 m
const ZJ = n => -(11 - n) * 4.2;
// Eliseu: anda 0,9 m/s até 10,6 s, freia até parar em 11,2 s (quando vê Elias); as outras juntas nunca param
function xEliseuAra(t) { const t1 = Math.min(t, 10.6), x = -5.5 + 0.9 * t1; if (t <= 10.6) return x; const u = Math.min(t, 11.2) - 10.6; return x + 0.9 * u - 0.75 * u * u; }
const X_PARA = xEliseuAra(11.2);   // onde Eliseu parou (≈ 4,31)
const xLavrador = (n, t) => n === 11 ? xEliseuAra(t) : -5.5 + 0.9 * t + (11 - n) * 1.7;
function poeJunta(n, xL, fase, semCanga = false) { const J = JUNTAS[n], z = ZJ(n);
  poeBoi(J.bois[0], xL + X_BOI, z - 0.38, 0, fase); poeBoi(J.bois[1], xL + X_BOI, z + 0.38, 0, fase + 0.5);
  J.arado.visible = true; J.arado.position.set(xL + 0.62, 0, z); J.arado.rotation.set(0, 0, 0);
  J.canga.visible = !semCanga; J.canga.position.set(xL + X_CANGA, Y_CANGA, z); J.canga.rotation.set(0, 0, 0); return J; }
const maoArado = (n, xL) => V3(xL + 0.62 + MAO_ARADO.x, MAO_ARADO.y, ZJ(n));
const SOLTOS = [];
JUNTAS.forEach(J => SOLTOS.push(...J.bois, J.canga, J.arado));

// ——— o FOGO do arado (x ≈ 15,5; z ≈ 9): roda de pedras, a madeira (o arado desmontado + a canga), as chamas saturadas COM contorno (regra 46), a panela ———
const FOGO = { x: 51.5, z: 9.2 };
const RODA = new THREE.Group(); RODA.position.set(FOGO.x, 0, FOGO.z); scene.add(RODA);
for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; add(RODA, new THREE.Mesh(elip(0.2, 0.15, 0.17, 10, 8), toon(['#a8a49c', '#98948c', '#b4b0a8'][i % 3])), Math.cos(a) * 0.62, 0.1, Math.sin(a) * 0.5, 0.015); }
const LENHA = new THREE.Group(); RODA.add(LENHA);
{ const mad = toon('#8a5a2e'), mad2 = toon('#7a4a22');   // [069 rev] a fogueira empilhada com a madeira do arado (até ~0,46 m): a canga é pousada por cima por alguém EM PÉ
  for (let c = 0; c < 7; c++) for (const s of [-1, 1]) { const m = add(LENHA, new THREE.Mesh(box(0.95 - c * 0.07, 0.09, 0.09), c % 2 ? mad2 : mad), c % 2 ? 0 : s * 0.22, 0.1 + c * 0.1, c % 2 ? s * 0.2 : 0, 0.012); m.rotation.y = c % 2 ? 0 : Math.PI / 2; }
  const rab = add(LENHA, new THREE.Mesh(box(0.07, 0.8, 0.07), mad), 0.05, 0.62, 0.05, 0.012); rab.rotation.z = 0.9; }   // a rabiça do arado, atravessada no topo
const TORA = new THREE.Group(); scene.add(TORA); TORA.visible = false; { const m = add(TORA, new THREE.Mesh(cil(0.13, 0.13, 0.9, 14), toon('#8a5a32')), 0, 0, 0, 0.02); m.rotation.z = Math.PI / 2; m.name = 'tronco'; }   // [069 rev] o assento ao lado do fogo (eixo ao longo de x local)   // [069 rev] o assento ao lado do fogo
const CANGA_F = criaCanga(); SOLTOS.push(CANGA_F);   // a canga que Eliseu tira e leva para o fogo
const CHAMAS = Array.from({ length: 9 }, (_, i) => { const m = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.6, 8), new THREE.MeshBasicMaterial({ color: ['#ff6a10', '#ffa020', '#ffd03a'][i % 3] })), 0, 0, 0, 0.012); m.visible = false; m.name = 'chama'; return m; });
SOLTOS.push(...CHAMAS);
const POTE = new THREE.Group(); scene.add(POTE); POTE.name = 'panela'; SOLTOS.push(POTE);
{ const pts = []; for (let i = 0; i <= 12; i++) { const a = i / 12; pts.push(new THREE.Vector2(0.06 + 0.3 * Math.sin(Math.PI * (0.15 + 0.7 * a)) + (a > 0.9 ? 0.03 : 0), a * 0.42)); }
  add(POTE, new THREE.Mesh(new THREE.LatheGeometry(pts, 20), toon('#a8583a', { side: THREE.DoubleSide })), 0, 0, 0, 0.02);
  const sopa = add(POTE, new THREE.Mesh(new THREE.CircleGeometry(0.2, 20), toon('#d8a050')), 0, 0.38, 0, 0); sopa.rotation.x = -Math.PI / 2; }
const CONCHA = new THREE.Group(); scene.add(CONCHA); CONCHA.name = 'concha'; SOLTOS.push(CONCHA);   // a colher grande de pau (origem = o cabo, onde a mão segura; +x local = a ponta)
{ const c = add(CONCHA, new THREE.Mesh(cil(0.018, 0.018, 0.75, 8), toon('#7a4a22')), 0.375, 0, 0, 0.008); c.rotation.z = Math.PI / 2;
  add(CONCHA, new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon('#7a4a22', { side: THREE.DoubleSide })), 0.78, 0.0, 0, 0.01);
  CONCHA.userData.comida = add(CONCHA, new THREE.Mesh(elip(0.055, 0.03, 0.055), toon('#d8a050')), 0.78, -0.005, 0, 0.006); }
const VAPOR = Array.from({ length: 8 }, () => { const m = add(scene, new THREE.Mesh(esfera(0.12, 10, 8), toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.3 })), 0, 0, 0, 0); m.visible = false; return m; });
SOLTOS.push(...VAPOR);
const TIGELAS = Array.from({ length: 14 }, () => { const g = new THREE.Group(); scene.add(g);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon('#b8683a', { side: THREE.DoubleSide })), 0, 0.09, 0, 0.012);
  g.userData.comida = add(g, new THREE.Mesh(new THREE.CircleGeometry(0.09, 14), toon('#d8a050')), 0, 0.075, 0, 0); g.userData.comida.rotation.x = -Math.PI / 2;
  g.visible = false; SOLTOS.push(g); return g; });
// o JARRO (servir: derramar água nas mãos de Elias) e as gotas
const JARRO = new THREE.Group(); scene.add(JARRO); JARRO.name = 'jarro'; SOLTOS.push(JARRO);
{ const pts = []; for (let i = 0; i <= 12; i++) { const a = i / 12; pts.push(new THREE.Vector2(0.04 + 0.11 * Math.sin(Math.PI * (0.1 + 0.75 * a)) + (a > 0.85 ? 0.02 : 0), a * 0.32)); }
  add(JARRO, new THREE.Mesh(new THREE.LatheGeometry(pts, 16), toon('#c8683a', { side: THREE.DoubleSide })), 0, -0.16, 0, 0.012); }
const GOTAS = Array.from({ length: 10 }, () => { const m = add(scene, new THREE.Mesh(elip(0.022, 0.035, 0.022, 8, 6), toon('#5ab4f0', { emissive: new THREE.Color('#2a74b0'), emissiveIntensity: 0.3 })), 0, 0, 0, 0.006); m.visible = false; return m; });
SOLTOS.push(...GOTAS);

// ——— personagens ———
const MANTO_COR = '#8a6038';   // a roupa de pelos de Elias (014 / 063)
// [069 rev] o MANTO (o pano lançado) é bem mais escuro, com franja clara: luminância 50 contra 104 (túnica de Elias) e 115 (túnica de Eliseu)
const MANTO_PANO = '#4a2c14', MANTO_FRANJA = '#e0c890';
const ELENCO = {
  elias: { pele: '#d9a47a', manto: MANTO_COR, pelos: true, faixa: '#4a2e1a', cabelo: '#d8d2c8', estilo: 'longo', barba: '#e6e2da' },
  eliseu: { pele: '#e2b48c', manto: '#4f8a5a', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto' },
  pai: { pele: '#d0a07a', manto: '#3f74b0', faixa: '#e8d8b0', cabelo: '#c8c0b4', estilo: 'curto', barba: '#d8d2c8' },
  mae: { pele: '#e2b48c', manto: '#a8452e', barra: '#f2e6c8', cabelo: '#5a3a22', estilo: 'longo', capuz: '#e8d8b8', cilios: true },
};
const HD = { elias: 2.4, eliseu: 2.4, pai: 2.0, mae: 2.0 };
const ESCALA = {};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.25, c = canvas(800 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
const _maos = {};   // [064→067] onde estão as mãos de cada um (mundo), para a AUDIT (mão de outro no rosto)
// pessoa: em pé sobre o terreno (y = hgt + dy). _pose guarda o que a AUDIT de 062 usa, + ch (sentado no chão, 0..1, do 051)
function pessoa(k, x, z, p, luzc, dy = 0, yAbs = null) {
  const c = cards[k], y = yAbs ?? hgt(x, z) + dy; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(ESCALA[k] || 1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, sdv: p.sentadoDesce || 150, ch: p.chao === true ? 1 : +p.chao || 0, e: p.e, anda: p.walk !== undefined,
    lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0, look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0),
    arms: { armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 } };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos(_pose[k].arms, sd).mao; return poseCartao(k, u, v); });
}
function poe(k, x, z, dy = 0) { const m = cards[k].m; m.position.set(x, hgt(x, z) + dy, z); m.scale.setScalar(ESCALA[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
// [064] ombro, cotovelo e mão no cartão para um jogo de ângulos (a mesma geometria do toon2.js)
function bracoPos(p, side, desc = 0) { const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
  const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120; return { sh: [sx, 455 + desc], cot: [ex, ey + desc], mao: [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120 + desc] }; }
// ponto (u, v) do desenho no mundo, já com o que a pose faz com o corpo: ajoelhado (210), sentado (150), sentado no chão (330·ch), bob e lean (pivô no pé)
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + 210 * (po.aj || 0) + (po.aj ? 0 : (po.sdv || 150) * (po.sd || 0) + 330 * (po.ch || 0)) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
  return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
const rostoCartao = (k, du = 0, dv = 0) => poseCartao(k, 300 + du, 292 + dv);
const topoCartao = k => poseCartao(k, 300, 150);
const atras = (P, d = 0.08) => { const b = V3(0, 0, -1).applyQuaternion(cam.quaternion); b.y = 0; b.normalize(); return P.clone().add(b.multiplyScalar(d)); };
// luz ATRÁS do peito (lições 045/046): sai pelas bordas do corpo, nunca por cima do rosto
function glowPeito(k, o, s = 0.9, v = 560) { if (o <= 0.001) return; const P = atras(poseCartao(k, 300, v), 0.12), sc = cards[k].m.scale.x, m = glowT('q', P.x, P.y, P.z, s * sc, o, s * sc * 1.05); if (m) m.userData.dono = k; return m; }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * m.scale.y)]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
const rotCard = (u, v, leanDeg) => { const a = leanDeg * Math.PI / 180, x = u - 300, y = v - 975; return [300 + x * Math.cos(a) - y * Math.sin(a), 975 + x * Math.sin(a) + y * Math.cos(a)]; };
const desRot = (u, v, leanDeg) => rotCard(u, v, -leanDeg);
function noDesenho(k, Wp, dy = 0, lean = 0) {
  const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), P = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, P), [u2, v2] = desRot(u, v, lean);
  return [u2, v2 - dy];
}
// ponto do desenho (coordenadas do corpo, com o deslocamento dy) → mundo, um pouco à frente do cartão (na direção da câmera)
function naMao(k, u, v, dy = 0, fwd = 0.06) { const P = doCartao(k, u, v + dy), f = cam.position.clone().sub(P).setY(0).normalize(); return P.addScaledVector(f, fwd); }
const camR = () => V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
const praCam = P => cam.position.clone().sub(P).setY(0).normalize();
const passo = (t, f = 6.5, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// [regra 5 · de 062] interpola o ALVO da mão, nunca os ângulos
const _angPad = P => ({ armL: P.armL ?? 0.3, bendL: P.bendL ?? -0.3, armR: P.armR ?? 0.3, bendR: P.bendR ?? -0.3 });
function ikRamo(side, u, v, s) { const sx = OMBRO[side], dx = u - sx, dv = v - 455, d = Math.min(Math.hypot(dx, dv), 240), phi = Math.atan2(dx, dv), al = Math.acos(d / 240), a1 = phi + s * al, a2 = phi - s * al;
  return side < 0 ? { armL: a1 * side, bendL: (a2 - a1) * side } : { armR: a1 * side, bendR: (a2 - a1) * side }; }
function ramoDe(P, side) { const [u, v] = bracoPos(P, side).mao, nA = side < 0 ? 'armL' : 'armR', nB = side < 0 ? 'bendL' : 'bendR';
  return [1, -1].map(s => [s, ikRamo(side, u, v, s)]).sort((x, y) => (Math.abs(x[1][nA] - P[nA]) + Math.abs(x[1][nB] - P[nB])) - (Math.abs(y[1][nA] - P[nA]) + Math.abs(y[1][nB] - P[nB])))[0][0]; }
const misturaPose = (A, B, k) => { const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR';
    if (k <= 0) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; } if (k >= 1) { o[nA] = pb[nA]; o[nB] = pb[nB]; continue; }
    const a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao, ra = ramoDe(pa, sd), rb = ramoDe(pb, sd);
    let alvo, ramo;
    if (ra === rb) { alvo = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; ramo = ra; }
    else { const sx = OMBRO[sd], fa = Math.atan2(a[0] - sx, a[1] - 455), fb = Math.atan2(b[0] - sx, b[1] - 455), f = (fa + fb) / 2, Wp = [sx + 240 * Math.sin(f), 455 + 240 * Math.cos(f)];
      alvo = k < 0.5 ? [lerp(a[0], Wp[0], k * 2), lerp(a[1], Wp[1], k * 2)] : [lerp(Wp[0], b[0], k * 2 - 1), lerp(Wp[1], b[1], k * 2 - 1)]; ramo = k < 0.5 ? ra : rb; }
    Object.assign(o, ikRamo(sd, alvo[0], alvo[1], ramo)); }
  const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; if (P.palmasBaixo) o.palmasBaixo = P.palmasBaixo; if (P.dedo) o.dedo = P.dedo; return o; };
const PEITO = { ...ik(-1, 250, 640), ...ik(1, 322, 505) };
const PALMA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 500, 560), palmas: 'd' };
const PALMA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 100, 560), palmas: 'e' };
const PALMAS = { ...ik(-1, 120, 600), ...ik(1, 480, 600), palmas: true };
const PALMAS_S = { ...ik(-1, 140, 520), ...ik(1, 460, 520), palmas: true };
const NAO = { armL: 0.3, bendL: -0.3, ...ik(1, 330, 540), palmas: 'd' };        // [038] "não": a palma à frente do peito, nunca acima do ombro
const SENTEM = { ...ik(-1, 110, 640), ...ik(1, 490, 640), palmas: true };          // "sentem": braços abertos, palmas para baixo e para fora
const VIVA = { armL: 2.5, bendL: -0.25, armR: 2.5, bendR: -0.25 };                 // braços erguidos (louvor, espanto alegre)
const JOELHOS = { ...ik(-1, 236, 600), ...ik(1, 364, 600) };                     // sentado no chão: as mãos pousadas nos joelhos
const BARRIGA = { ...ik(-1, 262, 650), ...ik(1, 338, 650) };                        // as duas mãos na barriga (satisfeito)
// [regra 11 · AUDIT] fala(t,a,b,A,B): A e B com os MESMOS olhos e sobrancelhas
const OLHOS_FALA = { falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'confuso', falaMedo: 'medo', falaTriste: 'sad', falaFocus: 'focus', falaCorajoso: 'corajoso' };
let _falaErr = [];
const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) _falaErr.push(`fala(${A} ↔ ${B0})`); return (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B0; };
const B = (t, s) => blinkAt(t, s);
function maoVis(k, side, Wp, dy = 0, lean = 0) { const [u, v] = noDesenho(k, Wp, dy, lean); return ik(side, u, v); }
// segurar um cesto (centro C no mundo, raio rx) com as duas mãos pela borda
function seguraCesto(k, C, rx, dy = 0, alt = 0) { const Rr = camR(), Ltop = C.clone().addScaledVector(Rr, -rx).add(V3(0, alt, 0)), Rtop = C.clone().addScaledVector(Rr, rx).add(V3(0, alt, 0));
  return { ...maoVis(k, -1, Ltop, dy), ...maoVis(k, 1, Rtop, dy) }; }


// [revisão 061] ik com o cotovelo ABAIXO (das duas soluções, a de cotovelo mais baixo)
function ikBaixo(side, u, v) {
  const sx = OMBRO[side], sy = 455, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, ey = Math.cos(a1); if (!best || ey > best.ey) best = { ey, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const SHRUG = { ...ik(-1, 130, 560), ...ik(1, 470, 560) };
const PALMA_E2 = { ...ik(1, 350, 640), ...ik(-1, 100, 560), palmas: 'e' };
const PALMA_D2 = { ...ik(-1, 250, 640), ...ik(1, 500, 560), palmas: 'd' };
const PEITO_D = { ...ik(-1, 250, 640), ...ikRamo(1, 330, 505, 1) };     // a mão direita no meio do peito, cotovelo para fora e para baixo
const PEITO_E = { ...ikRamo(-1, 270, 505, -1), ...ik(1, 350, 640) };
const CONCHA_M = { ...ikBaixo(-1, 262, 600), ...ikBaixo(1, 338, 600), palmas: true };
// correr: braços em oposição (±0,8), cotovelos dobrados (lição 036); o lean fica ≤ 10 (regra 34)
const corre = (t, f = 9, ph = 0) => { const s = Math.sin(t * f + ph); return { armL: 0.25 + 0.8 * s, bendL: -1.1, armR: 0.25 - 0.8 * s, bendR: -1.1 }; };
// [069 rev] tchau com a MÃO a ≥ 120 px para fora do contorno da cabeça (a cabeça vai de u 150 a 450): alvo em u ≤ 30 (ou ≥ 570), v 320–345, um ramo só
const R_TCHAU_E = ramoDe({ armR: 0.3, bendR: -0.3, ...ik(-1, 25, 330) }, -1), R_TCHAU_D = ramoDe({ armL: 0.3, bendL: -0.3, ...ik(1, 575, 330) }, 1);
const acenaE = (t, k = 1) => { const s = Math.sin(t * 9), [u0, v0] = bracoPos(SOLTO, -1).mao; return ikRamo(-1, lerp(u0, 22 + 10 * s, k), lerp(v0, 332 + 12 * s, k), R_TCHAU_E); };
const acena = (t, k = 1) => { const s = Math.sin(t * 9), [u0, v0] = bracoPos(SOLTO, 1).mao; return ikRamo(1, lerp(u0, 578 - 10 * s, k), lerp(v0, 332 + 12 * s, k), R_TCHAU_D); };   // tchau (só na despedida)

// abraço [064 revisão v65]: quem (à frente, z + 0,1) e outro; o braço próximo de cada um passa POR TRÁS do outro (p.semBraco) e só a MÃO aparece do lado de lá,
// nas COSTAS (escápula v ≈ 450) e na cintura (v ≈ 560): nunca no rosto (regra 31)
function abraco(quem, outro, xO, z, sdQ, k, pQ, pO, L, sep = 0.5) {
  const xQ = xO + sdQ * sep, DQ = ELENCO[quem], DO = ELENCO[outro];
  poe(quem, xQ, z + 0.1); poe(outro, xO, z);
  const ladoQ = sdQ < 0 ? 'd' : 'e', ladoO = sdQ < 0 ? 'e' : 'd', fechado = k >= 0.6;
  const vaiQ = sdQ < 0 ? ikBaixo(1, 300 - sdQ * 190, 520) : ikBaixo(-1, 300 - sdQ * 190, 520);
  const vaiO = sdQ < 0 ? ikBaixo(-1, 300 + sdQ * 190, 560) : ikBaixo(1, 300 + sdQ * 190, 560);
  const livreQ = sdQ < 0 ? ikBaixo(-1, 250, 640) : ikBaixo(1, 350, 640);
  const escap = [300 - sdQ * 105, 450], cint = [300 + sdQ * 100, 560];
  const maoNoOutro = { de: [escap[0] - sdQ * 34, escap[1] - 18], ate: escap, manga: DQ.manto, pele: DQ.pele };
  const maoNoQuem = { de: [cint[0] + sdQ * 34, cint[1] + 6], ate: cint, manga: DO.manto, pele: DO.pele };
  pessoa(quem, xQ, z + 0.1, { ...pQ, ...misturaPose(SOLTO, { ...vaiQ, ...livreQ }, Math.min(1, k / 0.6)), ...(fechado ? { semBraco: ladoQ } : {}), maosOutro: fechado ? [maoNoQuem] : undefined, cabeca: -sdQ * 7 * k, look: -sdQ * 0.5 }, L);
  pessoa(outro, xO, z, { ...pO, ...misturaPose(SOLTO, vaiO, Math.min(1, k / 0.6)), ...(fechado ? { semBraco: ladoO } : {}), maosOutro: fechado ? [maoNoOutro] : undefined, cabeca: sdQ * 7 * k, look: sdQ * 0.5 }, L);
  if (fechado) { _maos[quem] = [doCartao(outro, ...escap), _maos[quem][sdQ < 0 ? 0 : 1]]; _maos[outro] = [doCartao(quem, ...cint), _maos[outro][sdQ < 0 ? 1 : 0]]; }
  if (k > 0.85) { _abraco = { quem, outro }; _toques.push([quem, outro]); }
}

// ——— brilhos aditivos (q = fogo) ———
const mkPool = (n, cor) => { const cv = brilhoCv(...cor); return Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(cv)); m.visible = false; scene.add(m); return m; }); };
const POOLS = { q: mkPool(30, [255, 170, 80]), p: mkPool(4, [255, 214, 130]) };
const _gi = { q: 0, p: 0 };
let _semBrilho = false;
function glowT(tipo, x, y, z, s, o, sy) { const m = POOLS[tipo][_gi[tipo]++]; if (!m || o <= 0.001) return null; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = Math.min(1, o); return m; }
const glow = (x, y, z, s, o, sy) => glowT('q', x, y, z, s, o, sy);

// ——— figurantes (sprites leves que viram para a câmera) ———
const SPR_D = [
  { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  { pele: '#b98a62', manto: '#6a5a4a', faixa: '#3a2e26', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  { pele: '#e2b98f', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  { pele: '#d0a07a', manto: '#3a7a6a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#a85a5a', cilios: true },
  { pele: '#c99a72', manto: '#9a6a3a', faixa: '#4a3a2a', cabelo: '#4a2c1a', estilo: 'curto', turbante: '#e8dcc0', turbante2: '#9a6a3a' },
  { pele: '#e2b48c', manto: '#7a7aa8', faixa: '#3a3a5a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  { pele: '#b98a62', manto: '#b8a060', barra: '#6a4a2a', cabelo: '#1e1612', estilo: 'longo', capuz: '#5a7aa8', cilios: true },
  { pele: '#d9a87e', manto: '#a84a4a', faixa: '#f2e6c8', cabelo: '#6a4a2a', estilo: 'curto', barba: '#6a4a2a' },
  { pele: '#e8bf94', manto: '#5a8a4a', faixa: '#e0b84a', cabelo: '#5a3418', estilo: 'curto' },
];
const SW = 320, SHh = 400;
function sprCanvas(p, D) { const c = canvas(SW, SHh), g = c.getContext('2d'); g.scale(SW / 800, SHh / 1000); g.translate(100, 0); drawRobed(g, p, D); return c; }
const OMB0 = { '-1': 214, '1': 386 };
function ik0(side, u, v) { const sx = OMB0[side], sy = 455, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side }; }
const S_SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const S_ARADO = { ...ik0(-1, 330, 545), ...ik0(1, 400, 535) };
const S_TIGELA = { ...ik0(-1, 240, 590), ...ik0(1, 360, 590) };
const SPR_MAT = [];
const FR = { walk: 0, arado: 6, tigela: 12, feliz: 13, come: 14, tchau: 15 };
SPR_D.forEach((D, v) => { const lk = (rnd(v * 9) - 0.5) * 0.8, lista = [];
  for (let f = 0; f < 6; f++) lista.push(sprCanvas({ e: 'calmo', look: lk, walk: f / 6 * Math.PI * 2, ...S_SOLTO }, D));
  for (let f = 0; f < 6; f++) lista.push(sprCanvas({ e: 'firme', look: 0.5, walk: f / 6 * Math.PI * 2, ...S_ARADO }, D));
  lista.push(sprCanvas({ e: 'alegre', look: lk, ...S_TIGELA }, D));
  lista.push(sprCanvas({ e: 'alegre', look: lk, ...S_SOLTO }, D));
  lista.push(sprCanvas({ e: 'happy', look: lk, ...S_TIGELA }, D));
  lista.push(sprCanvas({ e: 'alegre', look: lk, armL: 0.3, bendL: -0.3, armR: 2.4, bendR: 0.4 }, D));
  SPR_MAT.push(lista.map(c => new THREE.MeshBasicMaterial({ map: tex(c), alphaTest: 0.5, side: THREE.DoubleSide })));
});
const SPR_ALL_MATS = SPR_MAT.flat();
const sprGeo = new THREE.PlaneGeometry(1.6, 2.0); sprGeo.translate(0, 1.0, 0);
const SPR = Array.from({ length: 40 }, (_, i) => { const m = new THREE.Mesh(sprGeo, SPR_MAT[i % 10][0]); m.rotation.order = 'YXZ'; m.visible = false; scene.add(m);
  return { m, v: i % 10, a: rnd(i * 1.7), b: rnd(i * 2.9), c: rnd(i * 5.3), ph: rnd(i * 4.1) * 6 }; });
let SPR_TILT = 0;
function sprPoe(s, x, z, fr, y = 0) { s.m.visible = true; s.m.material = SPR_MAT[s.v][fr]; s.m.position.set(x, y, z); s.top = 1.8; }
function sprVira(s) { const P = s.m.position, dx = cam.position.x - P.x, dz = cam.position.z - P.z, dh = Math.hypot(dx, dz); s.m.rotation.set(-SPR_TILT * Math.atan2(cam.position.y - P.y, dh), Math.atan2(dx, dz), 0); }
const andaFr = (t, s, f = 6.5, base = FR.walk) => base + (Math.floor((t * f + s.ph) / (Math.PI * 2) * 6) % 6 + 6) % 6;
// tigela na mão de um figurante (no ponto das mãos do quadro S_TIGELA: u 300, v 590 do sprite)
let _tg = 0;
function tigelaSpr(s, cheia = 1) { const T = TIGELAS[_tg++]; if (!T) return; const P = s.m.position, a = Math.atan2(cam.position.x - P.x, cam.position.z - P.z), f = V3(Math.sin(a), 0, Math.cos(a));
  T.visible = true; T.position.set(P.x, (1000 - 600) * 0.002 - 0.09, P.z).addScaledVector(f, 0.08); T.userData.comida.visible = cheia > 0; }

// ——— o MANTO de Elias: um pano desenhado num plano que encara a câmera; a FORMA (polígono de 60 pontos) muda entre DOBRADO → ABERTO → VESTIDO (nos ombros) ———
// Regra 16: enquanto está na mão, a âncora é o MEIO das duas mãos de quem segura e as pontas (pegas) caem exatamente nas mãos. No voo, a âncora segue um arco contínuo.
function reamostra(pts, N = 60) { const P = [...pts, pts[0]], L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const out = []; for (let j = 0; j < N; j++) { const s = j / N * L[L.length - 1]; let i = 1; while (L[i] < s) i++; const k = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); out.push([lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]); } return out; }
const cartaoM = uv => uv.map(([u, v]) => [(u - 300) * 0.002, -(v - 440) * 0.002]);
const F_DOBRA = reamostra([[-0.17, 0.07], [0, 0.08], [0.17, 0.07], [0.19, 0], [0.17, -0.07], [0, -0.08], [-0.17, -0.07], [-0.19, 0]]);   // pegas em ±0,17 (y 0)
const F_ABERTO = reamostra([[-0.36, 0], [0, -0.02], [0.36, 0], [0.38, -0.25], [0.36, -0.55], [0.18, -0.5], [0, -0.57], [-0.18, -0.5], [-0.36, -0.55], [-0.38, -0.25]]);   // pegas nas pontas de cima (±0,36)
// [069 rev] CAPA CURTA: cobre só os ombros (até v ≈ 528); os braços saem por baixo e ficam à vista em todos os gestos
const F_VESTE_LONGO = reamostra(cartaoM([[250, 428], [300, 433], [350, 428], [395, 436], [432, 452], [452, 520], [455, 700], [420, 712], [388, 700], [380, 540], [350, 490], [300, 522], [250, 490], [220, 540], [212, 700], [180, 712], [145, 700], [148, 520], [168, 452], [205, 436]]));
const F_VESTE_CURTO = reamostra(cartaoM([[250, 428], [300, 433], [350, 428], [395, 436], [435, 455], [456, 500], [446, 528], [405, 522], [355, 512], [300, 528], [245, 512], [195, 522], [154, 528], [144, 500], [165, 455], [205, 436]]));
let F_VESTE = F_VESTE_CURTO;
const MANTO = (() => { const c = canvas(512, 512), t = tex(c), m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide }));
  m.name = 'manto'; m.visible = false; scene.add(m); return { m, c, g: c.getContext('2d'), t, forma: null }; })();
SOLTOS.push(MANTO.m);
function formaManto(ab, ve, sx = 1) { const A = ve > 0 ? F_ABERTO : F_DOBRA, Bf = ve > 0 ? F_VESTE : F_ABERTO, k = ve > 0 ? ve : ab;
  return A.map((p, i) => [lerp(p[0], Bf[i][0], k) * (ve > 0 ? lerp(sx, 1, ve) : sx), lerp(p[1], Bf[i][1], k)]); }
function desenhaManto(F) { const g = MANTO.g; g.clearRect(0, 0, 512, 512); const X = x => 256 + x * 320, Y = y => 256 - y * 320;
  g.beginPath(); F.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.closePath(); g.fillStyle = MANTO_PANO; g.fill();
  g.save(); g.clip(); g.lineWidth = 18; g.strokeStyle = MANTO_FRANJA; g.stroke();   // [069 rev] a franja clara por dentro da borda: o pano se destaca das duas túnicas
  for (let i = 0; i < 70; i++) { const x = rnd(i * 3.1) * 512, y = rnd(i * 5.7) * 512; g.strokeStyle = i % 2 ? '#2e1a0a' : '#6a4426'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 5, y + 6, x + 2, y + 13); g.stroke(); } g.restore();
  g.beginPath(); F.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.closePath(); g.lineWidth = 7; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke();
  MANTO.t.needsUpdate = true; MANTO.forma = F; }
// põe o manto: âncora A (mundo), forma F, virado como o cartão de referência (ou para a câmera), girado pelo lean
function poeManto(A, F, ref = null, lean = 0) { desenhaManto(F); const m = MANTO.m; m.visible = true; m.position.copy(A);
  const yaw = ref ? cards[ref].m.rotation.y : Math.atan2(cam.position.x - A.x, cam.position.z - A.z); m.rotation.set(0, yaw, -lean * Math.PI / 180); m.updateMatrixWorld(); }
// o manto VESTIDO em k: âncora no ponto (300, 440) do desenho, já com a pose (ajoelhado, lean, bob), 3 cm à frente do cartão
function mantoVestido(k) { const A = poseCartao(k, 300, 440), f = cam.position.clone().sub(A).setY(0).normalize(); poeManto(A.addScaledVector(f, 0.03), F_VESTE, k, (_pose[k] || {}).lean || 0); }
// o manto NA MÃO de k (ab: 0 dobrado → 1 aberto): âncora = meio das duas mãos (mundo, já com lean/bob), a largura da forma = a distância entre as mãos
const I_PEGA = F_ABERTO.reduce((b, p, i) => Math.hypot(p[0] - 0.36, p[1]) < Math.hypot(F_ABERTO[b][0] - 0.36, F_ABERTO[b][1]) ? i : b, 0);   // a ponta direita de cima
// o manto NA MÃO de k (ab: 0 dobrado → 1 aberto): as DUAS pegas do polígono (ponto 0 e ponto I_PEGA) caem exatamente nas duas mãos (mundo, já com lean/bob);
// a largura da forma = a distância entre as mãos
function ancoraNaMao(Lm, Rm, ab) { const F0 = formaManto(ab, 0, 1), p0 = F0[0], pR = F0[I_PEGA];
  // o plano do manto encara a câmera a partir da mão esquerda: base R (horizontal do plano) e U (vertical)
  const yaw = Math.atan2(cam.position.x - Lm.x, cam.position.z - Lm.z), R = V3(Math.cos(yaw), 0, -Math.sin(yaw)), hv = Rm.clone().sub(Lm), hx = hv.dot(R), hy = hv.y, hl = Math.hypot(hx, hy);
  // escala só na largura (sx) para a distância entre as pegas ser a das mãos; depois gira o pano para a linha das pegas seguir a linha das mãos: as DUAS pegas caem nas mãos
  const px = pR[0] - p0[0], py = pR[1] - p0[1], sx = Math.sqrt(Math.max(hl * hl - py * py, 0.0025)) / Math.max(0.05, px), th = Math.atan2(hy, hx) - Math.atan2(py, px * sx), c = Math.cos(th), sn = Math.sin(th);
  const F = F0.map(([x, y]) => { const X = (x - p0[0]) * sx, Y = y - p0[1]; return [X * c - Y * sn, X * sn + Y * c]; });
  const A = Lm.clone().addScaledVector(V3(Math.sin(yaw), 0, Math.cos(yaw)), 0.06);
  return { A, sx, F }; }
function mantoNaMao(k, ab) { const [Lm, Rm] = _maos[k], { A, sx, F } = ancoraNaMao(Lm, Rm, ab);
  poeManto(A, F, null, 0);
  _pega = { nome: 'manto', dono: k, ab, sx }; return A; }
// as pegas do manto no mundo (para a AUDIT): os pontos 0 e I_PEGA da forma desenhada, levados ao mundo pelo próprio plano do manto
function pegasManto() { const m = MANTO.m, F = MANTO.forma; return [F[0], F[I_PEGA]].map(([x, y]) => V3(x, y, 0).applyMatrix4(m.matrixWorld)); }
function altManto() { const F = MANTO.forma; if (!F || !MANTO.m.visible) return 0; const ys = F.map(p => p[1]); return raioNDC(MANTO.m.position, (Math.max(...ys) - Math.min(...ys)) / 2); }
// ——— câmera ———
let _alvo = V3(0, 0, 0);
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }

const AMB = {
  dia: { top: '#3a86d8', hor: '#cfe8f2', hs: '#ffffff', hg: '#7a8a5a', hi: 1.95, kc: '#fff4e0', ki: 1.7, luz: '#fffaf0', fog: '#e0e8e4', nuv: '#ffffff' },
  tarde: { top: '#4a7ccc', hor: '#f6dcae', hs: '#fff2e0', hg: '#7a6a50', hi: 1.95, kc: '#ffdcb0', ki: 1.7, luz: '#fff6ea', fog: '#f2d8b0', nuv: '#fff0dc' },
  aurora: { top: '#8fb4e0', mei: '#f6dca0', hor: '#f4c27a', hs: '#fff0d8', hg: '#7a6a50', hi: 2.0, kc: '#ffd8a0', ki: 1.75, luz: '#fff4e4', fog: '#f4d4a8', nuv: '#fff0d8' },
};
const CITA = [];   // (os nomeados de cada frase ficam no _foco de cada plano)
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null, _mult = null, _conta = null, _ergue = null, _parts = [], _partida = null, _pega = null, _bals = [];
let _darAnt = null, _cotAnt = null;
const BAL_W = 0.62, BAL_H = 0.48;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = SPR;
const GLOWS = [...POOLS.q];
let _mantoVoo = null, _mantoVeste = null, _boisInteiros = [];
let _segura = [], _percurso = null, MANTO_PANO_T = null, _livre = null;
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor)); skyMat.uniforms.usaMeio.value = a.mei ? 1 : 0; if (a.mei) skyMat.uniforms.mei.value.set(a.mei);
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  const L = m(a.luz, b?.luz); SPR_ALL_MATS.forEach(mt => mt.color.set(L)); return L;
}
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function altObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z)[1]; y0 = Math.min(y0, p); y1 = Math.max(y1, p); } return Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2; }
const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora', 'reverente', 'falaChora'];
const CARINHO_PROIBIDO = ['sopra', 'calmo', 'falaCalmo', 'corajoso', 'falaCorajoso', 'sorrisoFalso', 'disfarca', 'confuso', 'falaConfuso', 'semi', 'falaSereno'];
const SOBRANCELHA_RAIVA = ['focus', 'falaFocus', 'corajoso', 'falaCorajoso'];   // [regra 39]
function atrasDeCartao(Pw, vis) { const Pp = proj(Pw.x, Pw.y, Pw.z), dP = cam.position.distanceTo(Pw);
  for (const [o, oc] of vis) { const om = oc.m; if (cam.position.distanceTo(om.position) > dP - 0.05) continue; const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = topoCartao(o);
    const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0], yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
    if (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt) return o; }
  return null; }
const raioNDC = (P, r) => r / Math.max(0.05, cam.position.distanceTo(P)) / Math.tan(cam.fov * Math.PI / 360);   // raio r (m) em P → fração da meia-altura do quadro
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
    const bloqueadores = [...vis.filter(([o]) => o !== k).map(([o, oc]) => [o, oc.m, topoCartao(o)]), ...figs.map((f, i) => [`figurante ${i}`, f.m, V3(f.m.position.x, f.m.position.y + (f.top || 1.8), f.m.position.z)])];
    for (const [o, om, oT] of bloqueadores) { const d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position;
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    const fr = 0.24 * s;
    const cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * fr * ax, Fw.y + sy * fr, Fw.z + sx * fr * az)));
    const bx0 = Math.min(...cs.map(c => c[0])), bx1 = Math.max(...cs.map(c => c[0])), by0 = Math.min(...cs.map(c => c[1])), by1 = Math.max(...cs.map(c => c[1]));
    // [revisão 061 · regra 31] mão de OUTRO personagem dentro da caixa do rosto (na tela) = ERRO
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
  }
  res.particulas = [...new Set(res.particulas)];
  // [045/048] cartão dentro de um objeto sólido (tronco, pedra, cesto no chão)
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
    for (const o of OBST) { const om = o.m || o; if (!visivel(om)) continue; const b = new THREE.Box3().setFromObject(om, true);
      for (const u of [-0.2, 0, 0.2]) for (const h of [0.08, 0.5]) if (b.containsPoint(V3(P.x + u * sc * ax, P.y + h * sc, P.z + u * sc * az))) { res.dentro.push(`${k} dentro de ${o.o || om.name || 'objeto'}`); break; } } }
  res.dentro = [...new Set(res.dentro)];
  if (_obj) { res.objChave = { nome: _obj[0], alt: altObj(_obj[1]) }; if (_objMin && res.objChave.alt < _objMin) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} com ${(res.objChave.alt * 100).toFixed(0)}% < ${(_objMin * 100).toFixed(0)}% da altura`); }
  // [regra 34] cabeça fatiada pela borda do canvas (lean)
  for (const [k] of vis) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180, desce = 210 * (po.aj || 0) + (po.aj ? 0 : (po.sdv || 150) * (po.sd || 0) + 330 * (po.ch || 0));
    for (const [u, v] of [[300, 140], [150, 160], [450, 160], [150, 430], [450, 430]]) { const du = u - 300, dv = v + desce - 975, uu = 300 + du * Math.cos(a) - dv * Math.sin(a);
      if (uu < -100 || uu > 700) { res.caixas.push(`${k}: cabeça fora do canvas do cartão (u ${uu.toFixed(0)}, lean ${(po.lean || 0).toFixed(0)})`); break; } } }
  // [regra 1] pose no chão sem ângulo de cima: AJOELHADO, SENTADO ou [067] SENTADO NO CHÃO (ch) > 0,5 com câmera y − alvo.y < 1,2 = ERRO
  for (const [k] of vis) { const po = _pose[k] || {}, dy = cam.position.y - _alvo.y;
    if ((po.aj || 0) > 0.5 && dy < 1.2) res.caixas.push(`${k} AJOELHADO (${po.aj.toFixed(2)}) com câmera baixa: y − alvo.y = ${dy.toFixed(2)} < 1,2`);
    if ((po.ch || 0) > 0.5 && dy < 1.2) res.caixas.push(`${k} SENTADO NO CHÃO (${po.ch.toFixed(2)}) com câmera baixa: y − alvo.y = ${dy.toFixed(2)} < 1,2`);
    if ((po.sd || 0) > 0.5 && dy < 1.2) res.caixas.push(`${k} SENTADO (${po.sd.toFixed(2)}) com câmera baixa: y − alvo.y = ${dy.toFixed(2)} < 1,2`); }
  // [052] quem a frase cita entra no _foco
  for (const [a, b, nomes] of CITA) if (_t >= a && _t < b) for (const k of nomes) if (!_foco.includes(k)) res.caixas.push(`${k} é citado na frase (${a.toFixed(2)}–${b.toFixed(2)}) e está fora do _foco`);
  // [regra 23] céu cinza: max−min RGB < 25 com luminância < 230
  if (visivel(ceu)) for (const [nome, c] of [['alto', skyMat.uniforms.top.value], ['horizonte', skyMat.uniforms.hor.value]]) { const hx = c.getHex(), r = hx >> 16 & 255, g = hx >> 8 & 255, b = hx & 255,
    lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (Math.max(r, g, b) - Math.min(r, g, b) < 25 && lum < 230) res.caixas.push(`céu cinza no ${nome} (max−min ${(Math.max(r, g, b) - Math.min(r, g, b)).toFixed(0)}, lum ${lum.toFixed(0)})`); }
  // [regra 24] folha de porta (não há porta nesta história; o bloco fica)
  if (_porta) { const { phi, movendo, mao, folha } = _porta;
    for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
      for (const u of [-0.2, 0, 0.2]) { const px = P.x + u * sc * ax, pz = P.z + u * sc * az, dx = px - HINGE.x, dz = pz - HINGE.z, d = Math.hypot(dx, dz), ang = Math.atan2(-dz, -dx);
        if (d < PW + 0.1 && ang > phi - 0.02 && ang < PHI_MAX + 0.15) { res.caixas.push(`${k} no caminho da folha da porta (d ${d.toFixed(2)}, ângulo ${ang.toFixed(2)})`); break; } } }
    if (movendo) { if (!mao) res.caixas.push('porta se move sem mão na folha'); else { const A = proj(mao.x, mao.y, mao.z), Bp = proj(folha.x, folha.y, folha.z), dd = Math.hypot(A[0] - Bp[0], (A[1] - Bp[1]) * H / W);
      if (dd > 0.06) res.caixas.push(`porta se move com a mão longe da folha (${dd.toFixed(3)})`); } } }
  // [regra 29] o que se transforma (o cesto que enche): ≥ 15% do quadro na palavra e se move ≥ 15% da altura
  if (_transf) { const { nome, objs, P0, P, naPalavra, fim } = _transf, al = altObj(objs);
    if (naPalavra && al < 0.15) res.caixas.push(`TRANSFORMADO ${nome} com ${(al * 100).toFixed(0)}% < 15% do quadro`);
    if (fim) { const a = proj(P0.x, P0.y, P0.z), b = proj(P.x, P.y, P.z), d = Math.hypot((a[0] - b[0]) * W / H, a[1] - b[1]) / 2;
      if (d < 0.15) res.caixas.push(`TRANSFORMADO ${nome} se moveu só ${(d * 100).toFixed(0)}% da altura (< 15%)`); } }
  // ——— [064] bebê, abraço, carinho, toque, dar, eira ———
  for (const [k] of vis) { const po = _pose[k] || {}; if (!po.obede) continue;
    if (po.obedeEsc > 0.6 + 1e-6) res.caixas.push(`bebê no colo de ${k} com escala ${po.obedeEsc.toFixed(2)} > 0,6`);
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (u < 190 || u > 410 || v < 520 || v > 650) res.caixas.push(`bebê no colo de ${k} sem o braço ${sd < 0 ? 'esquerdo' : 'direito'} em volta (mão em ${u.toFixed(0)},${v.toFixed(0)})`); } }
  if (_abraco) { const { quem, outro } = _abraco; if (cards[quem].m.visible && cards[outro].m.visible) {
    const Fa = rostoCartao(quem), Fb = rostoCartao(outro), dRosto = Fa.distanceTo(Fb);
    if (dRosto > 0.6) res.caixas.push(`abraço sem rosto com rosto (${dRosto.toFixed(2)} m entre os rostos de ${quem} e ${outro})`);
    const dq = cam.position.distanceTo(cards[quem].m.position), dO = cam.position.distanceTo(cards[outro].m.position);
    if (dq > dO - 0.04) res.caixas.push(`abraço: ${quem} (quem toca) não está à frente de ${outro} (${(dO - dq).toFixed(3)} m < 0,04)`);
    const om = cards[outro].m, oa = yawDe(om), ombroY = poseCartao(outro, 300, 455).y;
    const nasCostas = (_maos[quem] || []).some(Hm => { const lu = (Hm.x - om.position.x) * Math.cos(oa) - (Hm.z - om.position.z) * Math.sin(oa); return Math.abs(lu) <= 0.36 && Hm.y <= ombroY + 0.05 && Hm.y >= ombroY - 0.55; });
    if (!nasCostas) res.caixas.push(`abraço: nenhuma mão de ${quem} nas costas de ${outro}`); } }
  for (const { k, alvo: A } of _carinho) { if (!cards[k].m.visible) continue; const po = _pose[k] || {};
    if (CARINHO_PROIBIDO.includes(po.e)) res.caixas.push(`carinho: ${k} com a expressão proibida '${po.e}' (lição 047)`);
    const F = rostoCartao(k), pf = proj(F.x, F.y, F.z), pa = proj(A.x, A.y, A.z), dx = pa[0] - pf[0];
    if (Math.abs(dx) > 0.03) { const s = Math.sign(dx); if (po.look * s < -0.05 || po.cabeca * s < -0.5) res.caixas.push(`carinho: o rosto de ${k} vira para longe do objeto do gesto (look ${po.look.toFixed(2)}, cabeça ${po.cabeca.toFixed(1)})`);
      else if (Math.abs(po.look) < 0.05 && Math.abs(po.cabeca) < 0.5 && !FECHA.includes(po.e) && po.e !== 'ternura') res.caixas.push(`carinho: ${k} olha para a lente, não para o objeto do gesto`); } }
  for (const [quem, outro] of _toques) if (cards[quem].m.visible && cards[outro].m.visible) { const d = cam.position.distanceTo(cards[outro].m.position) - cam.position.distanceTo(cards[quem].m.position);
    if (d < 0.04) res.caixas.push(`toque: ${quem} toca ${outro} mas está ${d < 0 ? 'ATRÁS' : 'colado'} (${d.toFixed(3)} m < 0,04)`); }
  if (_dar) { const { nome, obj, destino, palavra } = _dar, P = obj && obj.getWorldPosition(new THREE.Vector3());
    if (!obj || !visivel(obj)) { if (_t >= _dar.desde) res.caixas.push(`dar: ${nome} invisível`); }
    else if (_t >= palavra && P.distanceTo(destino) > 0.12) res.caixas.push(`dar: ${nome} não chegou ao destino na palavra (${P.distanceTo(destino).toFixed(2)} m)`); }
  if (_eira) { const [a, b] = _eira; if (cards[a].m.visible && cards[b].m.visible) { const Fa = rostoCartao(a), Fb = rostoCartao(b), pa = proj(Fa.x, Fa.y, Fa.z), pb = proj(Fb.x, Fb.y, Fb.z);
    const dTela = Math.hypot((pa[0] - pb[0]) * W / 2, (pa[1] - pb[1]) * H / 2) / W, dM = Fa.distanceTo(Fb);
    if (dTela < 0.25) res.caixas.push(`eira: cabeças de ${a} e ${b} a ${(dTela * 100).toFixed(0)}% da largura (< 25%)`);
    if (dM < 0.8) res.caixas.push(`eira: cabeças de ${a} e ${b} a ${dM.toFixed(2)} m (< 0,8)`); } }
  // ——— [062] luz divina, fala, sobrancelhas ———
  for (const m of POOLS.p) {
    if (!m.visible || m.material.opacity < 0.05) continue;
    const [gx, gy, gz] = proj(m.position.x, m.position.y, m.position.z), raz = Math.max(m.scale.x, m.scale.y) / Math.min(m.scale.x, m.scale.y);
    if (gz < 1 && Math.abs(gx) < 1 && Math.abs(gy) < 1 && raz < 1.6 && !atrasDeCartao(m.position, vis)) res.caixas.push('LUZ DIVINA EM DISCO no quadro');
    const dG = cam.position.distanceTo(m.position), f = 1 / Math.tan(cam.fov * Math.PI / 360) / Math.max(0.3, dG);
    const rx = 0.3 * m.scale.x * f / (W / H), ry = 0.3 * m.scale.y * f;
    for (const k of _foco) { if (!cards[k].m.visible) continue; const T = topoCartao(k), Hp = proj(T.x, T.y + 0.08, T.z);
      if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }
  }
  for (const e of new Set(_falaErr)) res.caixas.push(`FALA com olhos diferentes: ${e}`);
  for (const [k] of vis) if (['falaFeliz', 'talk'].includes((_pose[k] || {}).e)) res.caixas.push(`${k} com '${_pose[k].e}' (fala alegre é falaAlegre)`);
  for (const [k] of vis) if (SOBRANCELHA_RAIVA.includes((_pose[k] || {}).e)) res.caixas.push(`${k} com '${_pose[k].e}' (sobrancelha de raiva, regra 39)`);
  // ——— [067] regras novas ———
  // [regra 27 · lição 048] MULTIPLICAÇÃO NA TELA: o pão que cresce de novo (janela _mult.ativo) fica dentro do quadro, legível, sem mão na frente, e o cesto ≥ 10%
  if (_mult) { const { nome, pao, cesta, maos = [] } = _mult, P = pao.getWorldPosition(V3()), q = proj(P.x, P.y, P.z), hp = raioNDC(P, 0.05 * (pao.userData.s || 1));
    if (!visivel(pao)) res.caixas.push(`MULTIPLICAÇÃO: ${nome} invisível`);
    else if (q[2] > 1 || Math.abs(q[0]) > 0.9 || Math.abs(q[1]) > 0.9) res.caixas.push(`MULTIPLICAÇÃO fora da tela: ${nome} em (${q[0].toFixed(2)}, ${q[1].toFixed(2)})`);
    if (hp < 0.03) res.caixas.push(`MULTIPLICAÇÃO longe demais: ${nome} com ${(hp * 100).toFixed(1)}% da altura (< 3%)`);
    const ac = altObj(cesta); if (ac < 0.10) res.caixas.push(`MULTIPLICAÇÃO: cesto com ${(ac * 100).toFixed(0)}% < 10% da altura`);
    for (const M of maos) { if (!visivel(M)) continue; const Q = M.getWorldPosition(V3()), qq = proj(Q.x, Q.y, Q.z), rh = raioNDC(Q, 0.065);
      if (cam.position.distanceTo(Q) < cam.position.distanceTo(P) - 0.01 && Math.hypot((qq[0] - q[0]) * W / H, qq[1] - q[1]) < rh) res.caixas.push(`MULTIPLICAÇÃO: ${M.name} na frente de ${nome}`); } }
  // [lição 048] CONTA: os 5 pães e os 2 peixes inteiros no quadro e separados na tela
  if (_conta) { const pts = _conta.itens.map(o => { const P = o.getWorldPosition(V3()); return [o, proj(P.x, P.y, P.z), raioNDC(P, 0.03)]; });
    pts.forEach(([o, q], i) => { if (!visivel(o) || o.scale.y < 0.5 * (o.userData.esc || 1)) res.caixas.push(`CONTA: item ${i + 1} escondido`); else if (Math.abs(q[0]) > 0.92 || Math.abs(q[1]) > 0.92 || q[2] > 1) res.caixas.push(`CONTA: item ${i + 1} fora do quadro`); });
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { const d = Math.hypot((pts[i][1][0] - pts[j][1][0]) * W / H, pts[i][1][1] - pts[j][1][1]);
      if (d < Math.max(pts[i][2], pts[j][2])) res.caixas.push(`CONTA: itens ${i + 1} e ${j + 1} encavalados na tela`); } }
  // [regra 19] OBJETO ERGUIDO: a caixa do objeto (na tela) não passa do queixo de quem segura dentro da faixa do rosto
  if (_ergue) { const { k, obj } = _ergue; if (cards[k].m.visible && visivel(obj)) { const b = new THREE.Box3().setFromObject(obj, true); let x0 = 9, x1 = -9, y1 = -9;
    for (const X of [b.min.x, b.max.x]) for (const Y of [b.min.y, b.max.y]) for (const Z of [b.min.z, b.max.z]) { const p = proj(X, Y, Z); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
    const m = cards[k].m, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), s = m.scale.x, T = topoCartao(k), Q = poseCartao(k, 300, 395);
    const hx0 = proj(T.x - 0.26 * s * ax, T.y, T.z - 0.26 * s * az)[0], hx1 = proj(T.x + 0.26 * s * ax, T.y, T.z + 0.26 * s * az)[0], hy = proj(Q.x, Q.y, Q.z)[1];
    if (x1 > Math.min(hx0, hx1) && x0 < Math.max(hx0, hx1) && y1 > hy) res.caixas.push(`OBJETO ERGUIDO (${obj.name}) passa do queixo de ${k}`); } }
  // ——— [068] regras novas (cada uma com um caso em testeQuebra() que PRECISA falhar) ———
  // [regra 20/12] BALÃO de fala: dentro do quadro e sem cobrir o rosto de nenhum cartão visível (caixa do balão na tela × caixa do rosto)
  for (const bm of _bals) { if (!bm.visible) continue; const hw = BAL_W / 2 * bm.scale.x, hh = BAL_H / 2 * bm.scale.y, Rr = camR();
    const cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => { const Q = bm.position.clone().addScaledVector(Rr, sx * hw).add(V3(0, sy * hh, 0)); return proj(Q.x, Q.y, Q.z); }));
    const x0 = Math.min(...cs.map(c => c[0])), x1 = Math.max(...cs.map(c => c[0])), y0 = Math.min(...cs.map(c => c[1])), y1 = Math.max(...cs.map(c => c[1]));
    if (x0 < -1 || x1 > 1 || y1 > 1 || y0 < -1) res.caixas.push(`BALÃO de ${bm.userData.dono} sai do quadro (x ${x0.toFixed(2)}..${x1.toFixed(2)}, y até ${y1.toFixed(2)})`);
    for (const [k, c] of vis) { const m = c.m, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), Fw = rostoCartao(k), fr = 0.24 * m.scale.x;
      const fs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * fr * ax, Fw.y + sy * fr, Fw.z + sx * fr * az)));
      const fx0 = Math.min(...fs.map(c => c[0])), fx1 = Math.max(...fs.map(c => c[0])), fy0 = Math.min(...fs.map(c => c[1])), fy1 = Math.max(...fs.map(c => c[1]));
      if (x1 > fx0 && x0 < fx1 && y1 > fy0 && y0 < fy1) res.caixas.push(`BALÃO de ${bm.userData.dono} cobre o rosto de ${k}`); } }
  // [regra 41] coluna de luz divina a ≥ 15% da largura da borda (|x| ≤ 0,70 em NDC, medido no centro da coluna, no z DELA)
  for (const m of POOLS.p) { if (!m.visible || m.material.opacity < 0.05) continue; const q = proj(m.position.x, m.position.y, m.position.z);
    if (q[2] < 1 && Math.abs(q[0]) > 0.70 && Math.abs(q[0]) < 1.3) res.caixas.push(`LUZ DIVINA colada na borda (x ${q[0].toFixed(2)}, regra 41)`); }
  // [regra 38] PARTIDA: x na tela de quem parte (o audit.mjs confere por plano: deslocamento ≥ 1/3 da largura e câmera fixa)
  if (_partida) { res.partida = Object.fromEntries(_partida.filter(k => cards[k].m.visible).map(k => { const P = cards[k].m.position; return [k, proj(P.x, P.y + 0.9, P.z)[0]]; }));
    res.camKey = cam.position.toArray().map(v => v.toFixed(3)).join(',') + '|' + _alvo.toArray().map(v => v.toFixed(3)).join(','); }
  extraAudit(res, vis);
  res.caixas = [...new Set(res.caixas)];
  return res;
}

// ——— [069] regras novas (cada uma com um caso em testeQuebra() que PRECISA falhar) ———
function extraAudit(res, vis) {
  // [069 rev 2] a CANGA: as duas pontas a ≥ 5% das bordas; enquanto é segurada, as mãos ficam À FRENTE da viga; pousada (_livre), a ponta mais próxima a ≥ 0,1 m do corpo de quem a soltou
  if (visivel(CANGA_F)) { CANGA_F.updateMatrixWorld(); const pts = [-1, 1].map(s2 => V3(0, 0, s2 * CANGA_L / 2).applyMatrix4(CANGA_F.matrixWorld));
    for (const P of pts) { const q = proj(P.x, P.y, P.z); if (q[2] < 1 && (Math.abs(q[0]) > 0.9 || Math.abs(q[1]) > 0.9)) res.caixas.push(`CANGA: ponta a menos de 5% da borda (x ${q[0].toFixed(2)}, y ${q[1].toFixed(2)})`); }
    for (const sg of _segura) { if (!sg.nome.startsWith('canga')) continue; const hs = _maos[sg.dono] || [], fw = V3(0, 0, -1).applyQuaternion(cam.quaternion), prof = P => P.clone().sub(cam.position).dot(fw), dC = prof(CANGA_F.position) - 0.09;   // profundidade da FACE da frente da viga (meia espessura 0,08) ao longo da mira
      for (const Hm of hs) if (prof(Hm) > dC - 0.01) { res.caixas.push(`CANGA: mão de ${sg.dono} atrás da viga`); break; } }
    if (_livre && cards[_livre.k].m.visible) for (const P of pts) { const [u, v] = noDesenho(_livre.k, P); if (u > 100 && u < 500 && v > 130 && v < 980) res.caixas.push(`CANGA: ponta dentro do corpo de ${_livre.k} na tela (u ${u.toFixed(0)}, v ${v.toFixed(0)}, P ${P.x.toFixed(2)},${P.y.toFixed(2)},${P.z.toFixed(2)}, card x ${cards[_livre.k].m.position.x.toFixed(2)}: precisa ficar ≥ 50 fora de 150–450)`); } }
  // [069 rev 2] o manto em VOO não passa pelo rosto de quem recebe (nenhum ponto do pano dentro da elipse da cabeça, no desenho de Eliseu)
  if (_mantoVoo && visivel(MANTO.m) && MANTO.forma && cards.eliseu.m.visible) { MANTO.m.updateMatrixWorld(); let n = 0;
    for (const [x, y] of MANTO.forma) { const W2 = V3(x, y, 0).applyMatrix4(MANTO.m.matrixWorld), [u, v] = noDesenho('eliseu', W2); if (((u - 300) / 150) ** 2 + ((v - 275) / 140) ** 2 < 1) n++; }
    if (n) res.caixas.push(`MANTO em voo sobre o rosto de eliseu (${n} pontos)`); }
  // [069 rev · regra 17] cartão DENTRO do tronco (teste exato no espaço do tronco: |x| < 0,5 e raio < 0,2)
  if (TORA.visible) { TORA.updateMatrixWorld(); const inv = TORA.matrixWorld.clone().invert();
    for (const [k, c] of vis) { const P = c.m.position; for (const h of [0.08, 0.2, 0.35]) { const l = V3(P.x, P.y + h, P.z).applyMatrix4(inv); if (Math.abs(l.x) < 0.45 && Math.hypot(l.y, l.z) < 0.13) { res.caixas.push(`${k} DENTRO do tronco`); break; } } } }
  // [069 rev · regra 6] CABEÇA FORA DO TOPO: qualquer cartão ou figurante visível com o tronco dentro do quadro e o topo da cabeça acima da borda de cima = ERRO
  { const dentro = q => q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1;
    for (const [k] of vis) { const T = topoCartao(k), Tr = poseCartao(k, 300, 620), qt = proj(T.x, T.y, T.z), qr = proj(Tr.x, Tr.y, Tr.z); if (dentro(qr) && qt[1] > 1) res.caixas.push(`CABEÇA de ${k} fora do topo (tronco dentro)`); }
    SPR.forEach((s2, i) => { if (!s2.m.visible) return; const P = s2.m.position, qt = proj(P.x, P.y + 1.73, P.z), qr = proj(P.x, P.y + 0.76, P.z); if (dentro(qr) && qt[1] > 1) res.caixas.push(`CABEÇA do figurante ${i} fora do topo (tronco dentro)`); }); }
  // [069 rev] MÃO SEM BRAÇO: em quem veste o manto, a mão fora do pano com o cotovelo E o meio do antebraço escondidos sob o pano = ERRO
  if (_mantoVeste && visivel(MANTO.m)) { const po = _pose[_mantoVeste], poly = F_VESTE.map(([x, y]) => [300 + x / 0.002, 440 - y / 0.002]);
    const den = (u, v) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > v) !== (yj > v) && u < (xj - xi) * (v - yi) / (yj - yi) + xi) c = !c; } return c; };
    if (po) for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), mid = [(b.cot[0] + b.mao[0]) / 2, (b.cot[1] + b.mao[1]) / 2];
      if (!den(...b.mao) && den(...b.cot) && den(...mid)) res.caixas.push(`MÃO SEM BRAÇO: o braço ${sd < 0 ? 'esquerdo' : 'direito'} de ${_mantoVeste} some sob o manto`); } }
  // [069 rev] o MANTO se destaca das túnicas: ≥ 40 de luminância de diferença da túnica de Elias e da de Eliseu
  if (visivel(MANTO.m)) { const lum = h => { const c = new THREE.Color(h), x = c.getHex(); return 0.299 * (x >> 16 & 255) + 0.587 * (x >> 8 & 255) + 0.114 * (x & 255); }, m = lum(MANTO_PANO_T || MANTO_PANO);
    for (const k of ['elias', 'eliseu']) if (Math.abs(m - lum(ELENCO[k].manto)) < 40) res.caixas.push(`MANTO sem contraste com a túnica de ${k} (${Math.abs(m - lum(ELENCO[k].manto)).toFixed(0)} < 40)`); }
  // [069 rev · regra 16] objeto carregado (canga): o centro fica no meio das duas mãos de quem segura (≤ 2,5% da largura na tela)
  for (const sg of _segura) { const hs = _maos[sg.dono]; if (!hs) continue; const M = sg.mao !== undefined ? hs[sg.mao].clone() : hs[0].clone().add(hs[1]).multiplyScalar(0.5), a = proj(sg.P.x, sg.P.y, sg.P.z), b = proj(M.x, M.y, M.z), dd = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    if (dd > 0.025) res.caixas.push(`MÃO: ${sg.nome} a ${(dd * 100).toFixed(1)}% da largura do meio das mãos de ${sg.dono}`);
    if (sg.alvo && sg.P.distanceTo(sg.alvo) > 0.06) res.caixas.push(`MÃO: ${sg.nome} não alcança o alvo (${sg.P.distanceTo(sg.alvo).toFixed(2)} m): o braço não chega`); }
  // [069 rev · regra 29] o objeto do verbo PERCORRE ≥ 15% da altura da tela até o fim do plano
  if (_percurso && _percurso.fim) { const a = proj(_percurso.P0.x, _percurso.P0.y, _percurso.P0.z), b = proj(_percurso.P.x, _percurso.P.y, _percurso.P.z), d = Math.hypot((a[0] - b[0]) * W / H, a[1] - b[1]) / 2;
    if (d < 0.15) res.caixas.push(`PERCURSO: ${_percurso.nome} andou só ${(d * 100).toFixed(0)}% da altura (< 15%)`); }
  // [regra 16 · 069] OBJETO PELA MÃO: enquanto alguém segura o manto (_pega), cada pega do pano fica na tela a ≤ 2,5% da largura da mão correspondente
  if (_pega && visivel(MANTO.m)) { const d = _pega.dono; if (!cards[d].m.visible) res.caixas.push(`MÃO: ${d} segura o manto mas está invisível`);
    else { const pg = pegasManto(), hs = _maos[d];
      for (let i = 0; i < 2; i++) { const a = proj(pg[i].x, pg[i].y, pg[i].z), b = proj(hs[i].x, hs[i].y, hs[i].z), dd = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
        if (dd > 0.025) res.caixas.push(`MÃO: a ponta ${i ? 'direita' : 'esquerda'} do manto a ${(dd * 100).toFixed(1)}% da largura da mão de ${d} (regra 16)`); } } }
  // [regra 16 · 069] o manto visível SEM dono e SEM voo registrado e sem estar vestido = objeto solto no ar
  if (visivel(MANTO.m) && !_pega && !_mantoVoo && !_mantoVeste) res.caixas.push('MANTO solto: sem mão, sem voo e sem ombro');
  // [066 revisão 2 · regra 47] o objeto passado não SALTA: entre dois quadros seguidos (1/30 s, mesmo plano) desloca ≤ 5% da largura e muda de altura ≤ 15%
  if (_dar && _dar.obj && _t >= _dar.desde) { const P = _dar.obj.getWorldPosition(new THREE.Vector3()), q = proj(P.x, P.y, P.z), h = _dar.alt ? _dar.alt() : null;
    const a = _darAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);   // o AUDIT chama a auditoria duas vezes no mesmo t: repete o resultado da primeira
    else { const err = [];
      if (a && a.cena === _cena && a.nome === _dar.nome && _t - a.t > 0.001 && _t - a.t < 0.04) { const dx = Math.hypot(q[0] - a.x, (q[1] - a.y) * H / W) / 2;
        if (dx > 0.05) err.push(`dar: ${_dar.nome} SALTA ${(dx * 100).toFixed(0)}% da largura num quadro`);
        if (h && a.h && Math.abs(h / a.h - 1) > 0.15) err.push(`dar: ${_dar.nome} muda de tamanho ${(Math.abs(h / a.h - 1) * 100).toFixed(0)}% num quadro`); }
      res.caixas.push(...err); _darAnt = { t: _t, cena: _cena, nome: _dar.nome, x: q[0], y: q[1], h, err }; } }
  // [regra 40] transferência: origem (quem dá), trajeto e destino no MESMO quadro: o manto e os dois cartões dentro da tela durante o voo
  if (_mantoVoo && visivel(MANTO.m)) { const P = MANTO.m.position, q = proj(P.x, P.y, P.z); if (Math.abs(q[0]) > 0.95 || Math.abs(q[1]) > 0.95 || q[2] > 1) res.caixas.push('MANTO fora do quadro durante o voo (regra 40)');
    for (const k of _mantoVoo) if (!cards[k].m.visible) res.caixas.push(`MANTO voando sem ${k} no quadro (regra 40)`);
    const quem = atrasDeCartao(P, vis); if (quem) res.caixas.push(`MANTO voando atrás de ${quem} (regra 40)`); }
  // [066 revisão 3] o cotovelo NÃO troca de lado do segmento ombro–mão entre dois quadros seguidos do mesmo plano (o braço "vira" em "<")
  { const lados = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), ux = b.mao[0] - b.sh[0], uy = b.mao[1] - b.sh[1], L = Math.hypot(ux, uy), cr = (ux * (b.cot[1] - b.sh[1]) - uy * (b.cot[0] - b.sh[0])) / Math.max(L, 1);
        if (L > 40 && Math.abs(cr) > 30) lados[k + sd] = Math.sign(cr); } }
    const a = _cotAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = [];
      if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04) for (const [kk, v] of Object.entries(lados)) if (a.lados[kk] && a.lados[kk] !== v) err.push(`COTOVELO de ${kk.replace(/-1$/, ' (esquerdo)').replace(/1$/, ' (direito)')} troca de lado num quadro`);
      res.caixas.push(...err); _cotAnt = { t: _t, cena: _cena, lados, err }; } }
  // [regra 20 · 069] sem sangue: nenhuma malha VISÍVEL de cor vermelho-viva perto dos bois (R > 150 e R − max(G, B) > 90)
  if (JUNTAS.some(J => J.bois.some(b => visivel(b)))) scene.traverseVisible(o => { if (!o.isMesh || !o.material || !o.material.color || o.name === 'chama' || o.parent?.name === 'chama') return;
    const c = o.material.color, r = c.r * 255, g = c.g * 255, b = c.b * 255; if (r > 150 && r - Math.max(g, b) > 90 && !CHAMAS.includes(o)) res.caixas.push(`COR DE SANGUE em ${o.name || 'malha'} com os bois na cena`); });
  // [lição 001] bicho no plano: os bois marcados em _boisInteiros ficam INTEIROS no quadro (caixa projetada dentro da tela)
  for (const b of _boisInteiros) { if (!visivel(b)) continue; const bx = new THREE.Box3().setFromObject(b, true); let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
    for (const X of [bx.min.x, bx.max.x]) for (const Y of [bx.min.y, bx.max.y]) for (const Z of [bx.min.z, bx.max.z]) { const p = proj(X, Y, Z); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    if ((x0 < -1 && x1 > -1) || (x1 > 1 && x0 < 1) || (y0 < -1 && y1 > -1) || (y1 > 1 && y0 < 1)) res.caixas.push(`BOI cortado pela borda (x ${x0.toFixed(2)}..${x1.toFixed(2)}, y ${y0.toFixed(2)}..${y1.toFixed(2)})`); }
}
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

// ——— poses e ajudas da história ———
const SEGURA_DOBRADO = { ...ik(-1, 222, 585), ...ik(1, 378, 585) };          // Elias com o manto dobrado à frente do corpo
const PEITO_M = { ...ikBaixo(-1, 292, 548), ...ik(1, 350, 640) };              // mão esquerda no peito, ABAIXO da faixa do manto (que cobre até v ≈ 520)
const TOCA_MANTO = { ...ikBaixo(-1, 282, 532), ...ik(1, 350, 640) };           // os dedos na borda de baixo do manto
const RAMO_VEM = ramoDe({ armL: 0.3, bendL: -0.3, ...ik(1, 470, 560) }, 1);
const chamaVem = t => { const s = 0.5 + 0.5 * Math.sin(t * 10); return { armL: 0.3, bendL: -0.3, ...ikRamo(1, lerp(470, 410, s), lerp(560, 525, s), RAMO_VEM), palmas: 'd' }; };   // um ramo só: o cotovelo não vira
const RAMO_JOELHO = [ramoDe(ikBaixo(-1, 230, 640), -1), ramoDe(ikBaixo(1, 370, 640), 1)];
// a mão vai do ponto 'de' do desenho (padrão: a mão solta) até o ponto do mundo Wp, em k, sempre com o cotovelo para BAIXO (nunca troca de lado)
function maoLerpB(k, side, Wp, kk, dy = 0, de = null, ramoFixo = null) { const [u, v] = noDesenho(k, Wp, dy), [u0, v0] = de || bracoPos(SOLTO, side).mao, ramo = ramoFixo ?? ramoDe(ikBaixo(side, u, v), side);   // UM ramo (o de cotovelo baixo no destino) para todo o trajeto
  return ikRamo(side, lerp(u0, u, kk), lerp(v0, v, kk), ramo); }
// mão no ponto do mundo com o cotovelo para BAIXO (sem trocar de lado)
function maoVisB(k, side, Wp, dy = 0, lean = 0) { const [u, v] = noDesenho(k, Wp, dy, lean); return ikBaixo(side, u, v); }
// abrir o manto: a altura do pano cresce em progressão geométrica (≤ 11% por quadro), 12,70–13,10
const abre = t => { const s = clamp((t - 12.70) / 0.40), h = 0.16 * Math.pow(0.57 / 0.16, s); return (h - 0.16) / 0.41; };   // "vem": a palma chamando para si, na altura do peito
// mãos no arado: o ponto da manopla (mundo) ± 7 cm na horizontal da tela
function maosArado(k, P) { const Rr = camR(); return { ...maoVis(k, -1, P.clone().addScaledVector(Rr, -0.07)), ...maoVis(k, 1, P.clone().addScaledVector(Rr, 0.07)) }; }
// lavradores (figurantes) e juntas: todas andam a 0,9 m/s; até 'ate' a junta de Eliseu (11) é tratada à parte
function juntas(t, comEliseu = true) {
  for (let n = 0; n < 11; n++) { const xL = xLavrador(n, t); poeJunta(n, xL, xL * 2.6); const s = SPR[n]; sprPoe(s, xL, ZJ(n) + 0.15, andaFr(t, s, 6.5, FR.arado)); }
  if (comEliseu) { const xL = xEliseuAra(t); poeJunta(11, xL, xL * 2.6); }
}
// ponto do desenho → mundo para um cartão já posto (sem depender da pose do quadro): aplica o lean (pivô no pé) e o ajoelhado
function cartaoMundo(k, u, v, lean = 0, aj = 0) { const a = lean * Math.PI / 180, du = u - 300, dv = v + 210 * aj - 975; return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
// a estrada: ponto a s metros do começo
function naEstrada(s) { let acc = 0; for (let i = 0; i < ESTRADA.length - 1; i++) { const [ax, az] = ESTRADA[i], [bx, bz] = ESTRADA[i + 1], L = Math.hypot(bx - ax, bz - az);
  if (acc + L >= s) { const k = (s - acc) / L; return [lerp(ax, bx, k), lerp(az, bz, k)]; } acc += L; } return ESTRADA[ESTRADA.length - 1]; }
// o povo do banquete (os mesmos lugares em todos os planos do fogo: regra 26)
const POVO = Array.from({ length: 11 }, (_, i) => { const a = -2.5 + i / 10 * 2.0; return [FOGO.x + Math.cos(a) * 4.2 + (i % 2) * 0.2, FOGO.z + Math.sin(a) * 3.2 - 0.6 - (i % 3) * 0.25]; });
function povoBanquete(t, comendo = true) { POVO.forEach(([x, z], i) => { const s = SPR[12 + i]; sprPoe(s, x, z, comendo ? ((Math.floor(t * 1.2 + s.ph) % 3) ? FR.tigela : FR.come) : FR.feliz); if (comendo) tigelaSpr(s); }); }
// o fogo: chamas (cones saturados com contorno) em roda, não em fila (regra 35); k = tamanho 0..1
function fogo(t, k, y0 = 0.12, raio = 0.32) { if (k <= 0.01) return; CHAMAS.forEach((m, i) => { const a = i / CHAMAS.length * Math.PI * 2 + 0.4, r = raio * (i % 3 === 0 ? 0.3 : 1), f = 0.65 + 0.35 * Math.abs(Math.sin(t * 8 + i * 1.9));
  m.visible = true; m.position.set(FOGO.x + Math.cos(a) * r, y0 + 0.3 * k * f * (i % 3 === 0 ? 1.4 : 1), FOGO.z + Math.sin(a) * r * 0.8); m.scale.set(k, Math.max(0.05, k * f * (i % 3 === 0 ? 1.4 : 1)), k); });
  const P = atras(V3(FOGO.x, y0 + 0.35 * k, FOGO.z), 0.3); glow(P.x, P.y, P.z, 1.6 * k, 0.6 * k); }
// a canga sobre a roda de pedras (depois que Eliseu a pousa)
const CANGA_POUSO = () => V3(FOGO.x - 0.05, 0.84, FOGO.z + 0.05);   // o MEIO DAS MÃOS no pouso; a canga fica 0,17 m à direita disso   // [069 rev] em cima da fogueira empilhada (topo ≈ 0,76 m): alcançável por alguém EM PÉ e inclinado   // [069 rev] em cima da pilha de lenha (topo ≈ 0,46 m)
function vapor(t, base) { VAPOR.forEach((m, i) => { const ph = ((t * 0.7 + i / VAPOR.length) % 1); m.visible = true; m.position.set(base.x + Math.sin(i * 2.3 + t) * 0.08, base.y + ph * 0.9, base.z + Math.cos(i * 1.7) * 0.06);
  m.scale.setScalar(0.4 + 0.9 * ph * (1 - ph) * 2.2); }); }

// [069 rev] "quem me criou": o indicador aponta para trás (a casa), a mão na altura do peito e o cotovelo BAIXO, o braço todo à vista sob a capa curta
const APONTA_TRAS = { armL: 0.3, bendL: -0.3, ...ikBaixo(1, 465, 560), dedo: true };
const RAMO_CANGA = [ramoDe(ikBaixo(-1, 230, 560), -1), ramoDe(ikBaixo(1, 370, 560), 1)];
// mão com lean: o alvo no mundo vai para o desenho já desfazendo o lean; o caminho começa em 'de' (padrão: a mão solta); um ramo só
function maoLerpB2(k, side, Wp, kk, lean, de, ramo) { const [u, v] = noDesenho(k, Wp, 0, lean), [u0, v0] = de || bracoPos(SOLTO, side).mao; return ikRamo(side, lerp(u0, u, kk), lerp(v0, v, kk), ramo); }
function pose16(t) { const inc = ease(t, 40.05, 40.6) * (1 - ease(t, 41.05, 41.45)), lean = 8 * inc, poe1 = ease(t, 40.15, 40.95), solta = ease(t, 41.0, 41.3);
  const Cm = cartaoMundo('eliseu', 300, 600, 0, 0).lerp(CANGA_POUSO(), poe1), Rr = camR(), mE = Cm.clone().addScaledVector(Rr, -0.15), mD = Cm.clone().addScaledVector(Rr, 0.15);
  return { lean, Cm, braco: { ...maoLerpB2('eliseu', -1, mE, 1 - solta, lean, [235, 640], RAMO_JOELHO[0]), ...maoLerpB2('eliseu', 1, mD, 1 - solta, lean, [365, 640], RAMO_JOELHO[1]) } }; }
function cangaMao(tq) { const P = pose16(tq), ms = [-1, 1].map(sd => { const [u, v] = bracoPos(_angPad(P.braco), sd).mao; return cartaoMundo('eliseu', u, v, P.lean); }); return ms[0].add(ms[1]).multiplyScalar(0.5); }
const RAMO_COLHER = ramoDe(ikBaixo(1, 450, 520), 1);
// a colher grande é RÍGIDA: a mão (origem) fica 0,78 m atrás da ponta, para cima e para a esquerda da tela; devolve onde a mão deve ficar
function colher(Tip) { const d = camR().multiplyScalar(-0.86).add(V3(0, 0.51, 0)).normalize(), Hm = Tip.clone().addScaledVector(d, 0.78);
  CONCHA.visible = true; CONCHA.scale.setScalar(1); CONCHA.position.copy(Hm); CONCHA.quaternion.setFromUnitVectors(V3(1, 0, 0), d.clone().negate()); return Hm; }

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => { m.visible = false; m.userData.dono = null; }); _gi[tp] = 0; }
  SOLTOS.forEach(o => o.visible = false); SPR.forEach(s => s.m.visible = false); TIGELAS.forEach(g => g.visible = false); _tg = 0;
  RODA.visible = false; LENHA.visible = true; LENHA.scale.y = 1; TORA.visible = false; F_VESTE = F_VESTE_CURTO; _segura = []; _percurso = null; _livre = null;
  SPR_TILT = 0;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _partida = null; _pega = null; _mantoVoo = null; _mantoVeste = null; _boisInteiros = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _mult = null; _conta = null; _ergue = null; for (const k in _maos) delete _maos[k];
  let L = ambiente(AMB.dia);
  const ZE = 0.15, ZA = 0.23, XA = X_PARA - 0.85;   // [069 rev] Elias 0,85 m à esquerda: a cabeça dele não tapa o rosto de Eliseu   // Eliseu atrás do arado (z 0,15); Elias um pouco à frente (z 0,23) e 0,62 m à esquerda quando chega
  const veste = () => { mantoVestido('eliseu'); _mantoVeste = 'eliseu'; };

  if (t < 3.05) {
    // ——— 01 · "Elias tá andando": câmera FIXA na trilha; Elias atravessa o quadro (0,8 m/s) com o manto DOBRADO nas mãos ———
    _cena = '01 elias anda'; _foco = ['elias']; _alt = 0.25;
    camAt([-11.78, 1.5, 14.5], [-11.78, 1.0, 6], 40);
    juntas(t);
    const x = -13.0 + 0.8 * t;
    pessoa('elias', x, 6, { e: 'calmo', blink: B(t, 1), look: 0.6, ...SEGURA_DOBRADO, ...passo(t, 6.5) }, L);
    mantoNaMao('elias', 0);
  } else if (t < 6.75) {
    // ——— 02 · "encontra Eliseu no campo, arando com doze juntas de bois": do alto, as 12 juntas em escalão; Eliseu com a última (a mais perto) ———
    _cena = '02 doze juntas'; _foco = ['eliseu', 'elias']; _prot = 'eliseu'; SPR_TILT = 0.3;
    camAt([-7.2, 3.3, 8.6], [2.05, 0.35, -6.5], 46);
    juntas(t);
    const xL = xEliseuAra(t); poe('eliseu', xL, ZE);
    pessoa('eliseu', xL, ZE, { e: 'firme', blink: B(t, 2), look: 0.6, ...maosArado('eliseu', maoArado(11, xL)), ...passo(t, 6.5) }, L);
    // [069 rev] Elias na beira do campo, em "encontra" (3,12), olhando para Eliseu, o manto dobrado nas mãos
    pessoa('elias', -4.6, 3.0, { e: 'calmo', blink: B(t, 1), look: 0.7, ...SEGURA_DOBRADO }, L);
    mantoNaMao('elias', 0);
  } else if (t < 10.70) {
    // ——— 03 · "Eliseu lá na décima segunda, suando e focado": de perto, ele segura a rabiça do arado atrás dos dois bois; suor na testa ———
    _cena = '03 suando'; _foco = ['eliseu']; _alt = 0.25;
    const xc = xEliseuAra(6.75) + 0.9 * (t - 6.75);   // a câmera acompanha a junta (não é travessia: o verbo é suar e arar)
    camAt([xc + 3.1, 1.7, 8.95], [xc + 1.35, 0.95, 0], 40);
    juntas(t);
    const xL = xEliseuAra(t); poe('eliseu', xL, ZE);
    pessoa('eliseu', xL, ZE, { e: 'firme', blink: B(t, 2), look: 0.6, suorTesta: 1, ...maosArado('eliseu', maoArado(11, xL)), ...passo(t, 6.5) }, L);
    _boisInteiros = JUNTAS[11].bois;
  } else if (t < 12.70) {
    // ——— 04 · "sem falar nada, Elias só chega": câmera FIXA; Eliseu freia os bois; Elias entra pela esquerda (já inteiro) e para ao lado dele ———
    _cena = '04 elias chega'; _foco = ['elias', 'eliseu']; _alt = 0.25;
    camAt([X_PARA - 1.08, 1.6, 8.25], [X_PARA - 1.08, 0.95, 0], 40);   // [069 rev] a junta fica INTEIRA fora do quadro (nada de boi fatiado na borda)   // [069 rev] a junta fica TODA fora do quadro (nada de boi fatiado na borda)
    juntas(t);
    const xL = xEliseuAra(t), anda = t < 10.85, xa = lerp(XA - 1.05, XA, clamp((t - 10.7) / 1.66)), andaA = t < 12.36;
    poe('eliseu', xL, ZE);
    const solta = ease(t, 11.75, 12.15); _boisInteiros = JUNTAS[11].bois;
    pessoa('eliseu', xL, ZE, { e: t < 11.6 ? 'firme' : 'calmo', blink: B(t, 2), look: lerp(0.6, -0.7, ease(t, 11.4, 11.7)), ...misturaPose(maosArado('eliseu', maoArado(11, xL)), SOLTO, solta), ...(anda ? passo(t, 6.5) : {}) }, L);
    pessoa('elias', xa, ZA, { e: 'calmo', blink: B(t, 1), look: 0.6, ...SEGURA_DOBRADO, ...(andaA ? passo(t, 6.5) : {}) }, L);
    mantoNaMao('elias', 0);
  } else if (t < 14.60) {
    // ——— 05 · "e joga o manto por cima dele": o manto abre nas mãos de Elias, ele gira o corpo e lança; o pano faz um arco curto e assenta nos ombros de Eliseu em "dele" ———
    _cena = '05 manto'; _foco = ['elias', 'eliseu']; _alt = 0.40; _prot = 'eliseu';
    camAt([X_PARA - 0.95, 1.3, 5.3], [X_PARA - 0.43, 1.0, 0], 40);
    juntas(t);
    poe('eliseu', X_PARA, ZE); poe('elias', XA, ZA);
    // as mãos de Elias (alvos no desenho): dobrado → aberto e erguido → girado para Eliseu (solta em 13,30) → de volta ao lado do corpo
    const k1 = abre(t), k2 = ease(t, 13.10, 13.30), k3 = ease(t, 13.40, 13.85);
    const rL = ramoDe(SEGURA_DOBRADO, -1), rR = ramoDe(SEGURA_DOBRADO, 1), ABERTO_E = { ...ikRamo(-1, 205, 480, rL), ...ikRamo(1, 455, 470, rR) }, LANCA = { ...ikRamo(-1, 345, 480, rL), ...ikRamo(1, 560, 465, rR) };
    const lean = 4 * k2 * (1 - ease(t, 13.55, 14.05));
    const pE = t < 13.10 ? misturaPose(SEGURA_DOBRADO, ABERTO_E, ease(t, 12.70, 13.10)) : t < 13.40 ? misturaPose(ABERTO_E, LANCA, k2) : misturaPose(LANCA, SOLTO, k3);
    pessoa('elias', XA, ZA, { e: 'calmo', blink: false, look: 0.75, lean, ...pE }, L);
    const eE = t < 13.85 ? 'calmo' : 'choque';
    pessoa('eliseu', X_PARA, ZE, { e: eE, blink: false, look: -0.7, ...SOLTO }, L);
    const destino = () => { const A = poseCartao('eliseu', 300, 440); return A.addScaledVector(cam.position.clone().sub(A).setY(0).normalize(), 0.03); };
    if (t < 13.30) mantoNaMao('elias', k1);
    else if (t < 13.80) {
      // o voo: da âncora no instante da soltura (meio das mãos em 13,30, com o lean daquele instante) até os ombros, num arco contínuo; a forma passa de aberta a vestida
      const leanR = 4 * ease(13.30, 13.10, 13.30), mR = [[345, 480], [560, 465]].map(([u, v]) => cartaoMundo('elias', u, v, leanR));
      const { A: A0, F: F0 } = ancoraNaMao(mR[0], mR[1], 1), s = sm((t - 13.30) / 0.50), A = A0.clone().lerp(destino(), s).add(V3(0, 0.05 * Math.sin(Math.PI * s), 0));   // [069 rev 2] o voo é LATERAL, na altura dos ombros (nunca passa pela boca ou pelo queixo)
      const sv = s; poeManto(A, F0.map((p, i) => [lerp(p[0], F_VESTE[i][0], sv), lerp(p[1], F_VESTE[i][1], sv)]), null, 0); _mantoVoo = ['elias', 'eliseu'];
    } else veste();
    _dar = { nome: 'manto', obj: MANTO.m, destino: destino(), palavra: 13.80, desde: 12.75, alt: altManto };
  } else if (t < 16.10) {
    // ——— 06 · "e juro, aquilo era tipo um...": Eliseu de perto, o manto nos ombros; ele olha para o pano e toca a borda; depois olha para Elias ———
    _cena = '06 olha o manto'; _foco = ['eliseu']; _alt = 0.40;
    camMove(t, 14.60, 16.10, [X_PARA + 0.12, 1.3, 4.1], [X_PARA + 0.12, 1.3, 3.9], [X_PARA + 0.12, 1.12, 0], [X_PARA + 0.12, 1.12, 0], 40);
    juntas(t);
    const toca = ease(t, 14.75, 15.15) * (1 - ease(t, 15.65, 16.0));
    pessoa('eliseu', X_PARA, ZE, { e: t < 15.55 ? 'ternura' : 'calmo', blink: false, look: t < 15.55 ? 0 : lerp(0, -0.75, ease(t, 15.55, 15.8)), cabeca: 5 * (1 - ease(t, 15.5, 15.8)), ...misturaPose(SOLTO, TOCA_MANTO, toca) }, L);
    veste();
  } else if (t < 19.10) {
    // ——— 07 · "'vem comigo', que não precisava de legenda": Elias chama com a palma (sem falar) e vai embora PARA A ESQUERDA, de lado, câmera fixa ———
    _cena = '07 vem comigo'; _foco = ['elias', 'eliseu']; _alt = 0.25; _partida = ['elias'];
    camAt([3.2, 1.45, 8.1], [3.2, 1.0, 0], 40);
    juntas(t);
    const cham = ease(t, 16.2, 16.45) * (1 - ease(t, 17.15, 17.4)), vai = clamp((t - 17.45) / 1.55), xa = XA - 1.39 * vai;
    pessoa('elias', xa, ZA, { e: 'calmo', blink: B(t, 1), look: t < 17.3 ? 0.7 : -0.7, ...misturaPose(SOLTO, chamaVem(t), cham), ...(t > 17.45 && t < 19.0 ? passo(t, 6.5) : {}) }, L);
    pessoa('eliseu', X_PARA, ZE, { e: 'calmo', blink: B(t, 2), look: -0.7, ...SOLTO }, L);
    veste();
  } else if (t < 21.50) {
    // ——— 08 · "Eliseu entende na hora, larga os bois": de 3/4, as mãos voltam à rabiça; em "entende" ele assente e sorri; em "larga" solta o arado ———
    _cena = '08 entende larga'; _foco = ['eliseu']; _alt = 0.25;
    camAt([X_PARA + 4.35, 1.7, 7.75], [X_PARA + 1.4, 0.9, 0], 42);
    juntas(t); _boisInteiros = JUNTAS[11].bois;
    poe('eliseu', X_PARA, ZE);
    const ac = t > 19.25 && t < 19.85 ? Math.sin((t - 19.25) / 0.6 * Math.PI * 2) : 0, solta = ease(t, 20.62, 20.95);
    pessoa('eliseu', X_PARA, ZE, { e: t < 19.5 ? 'calmo' : 'alegre', blink: false, look: t < 20.9 ? 0.5 : lerp(0.5, -0.7, ease(t, 20.9, 21.2)), aceno: 9 * ac, ...misturaPose(maosArado('eliseu', maoArado(11, X_PARA)), SOLTO, solta) }, L);
    veste();
  } else if (t < 22.95) {
    // ——— 09 · "e sai correndo atrás": câmera FIXA; ele arranca para a esquerda, braços em oposição, cruzando o quadro ———
    _cena = '09 correndo'; _foco = ['eliseu']; _alt = 0.25; _partida = ['eliseu'];
    camAt([3.12, 1.5, 9.1], [3.12, 1.0, 0], 40);
    juntas(t, true);
    const u = Math.max(0, t - 21.52), d = u < 0.3 ? 1.8 * u * u / 0.6 : 0.27 + 1.8 * (u - 0.3), x = X_PARA - d, k = ease(t, 21.5, 21.8);
    pessoa('eliseu', x, ZE, { e: 'alegre', blink: false, look: -0.8, lean: -9 * k, ...misturaPose(SOLTO, corre(t), k), ...(t > 21.62 ? passo(t, 9.5) : {}) }, L);
    veste();
  } else if (t < 26.10) {
    // ——— 10 · "deixa eu só dar um beijo em quem me criou e aí eu te sigo": os dois na beira do campo; Eliseu aponta para trás (a casa) e põe a mão no peito ———
    _cena = '10 deixa eu'; _foco = ['elias', 'eliseu']; _alt = 0.30;
    camMove(t, 22.95, 26.10, [-0.6, 1.4, 9.6], [-0.6, 1.4, 9.35], [-0.6, 1.05, 4], [-0.6, 1.05, 4], 40);
    const aponta = ease(t, 23.85, 24.15) * (1 - ease(t, 24.7, 25.0)), peito = ease(t, 24.85, 25.15);
    pessoa('elias', -1.18, 4, { e: 'calmo', blink: B(t, 1), look: 0.7, ...SOLTO }, L);
    pessoa('eliseu', -0.03, 4.02, { e: fala(t, 22.99, 25.3, 'falaAlegre', 'alegre'), blink: B(t, 2), look: -0.7, ...misturaPose(misturaPose(SOLTO, APONTA_TRAS, aponta), PEITO_M, peito) }, L);
    veste();
  } else if (t < 30.80) {
    // ——— 11 · "Elias responde meio seco: 'vai e volta… o que eu te fiz?'": Elias de perto; "vai" = a palma para o lado da casa; "o que eu te fiz?" = as mãos abertas ———
    _cena = '11 vai e volta'; _foco = ['elias']; _alt = 0.40;
    camMove(t, 26.10, 30.80, [-1.3, 1.35, 8.35], [-1.3, 1.35, 8.1], [-1.3, 1.12, 4], [-1.3, 1.12, 4], 40);
    const vai = ease(t, 28.45, 28.75) * (1 - ease(t, 29.3, 29.55)), abre = ease(t, 29.5, 29.8);
    const eA = t < 27.7 ? 'calmo' : fala(t, 28.48, 30.05, 'falaFirme', 'firme');
    pessoa('elias', -1.18, 4, { e: eA, blink: t < 27.6 ? B(t, 1) : false, look: 0.6, ...misturaPose(misturaPose(SOLTO, PALMA_D2, vai), SHRUG, abre) }, L);
    pessoa('eliseu', -0.03, 4.02, { e: 'calmo', blink: B(t, 2), look: -0.7, ...SOLTO }, L); veste();
  } else if (t < 34.05) {
    // ——— 12 · "não era pressão, era escolha": Eliseu de perto olha o manto e toca a borda; em "escolha" ergue a cabeça, assente, mão no peito ———
    _cena = '12 escolha'; _foco = ['eliseu']; _alt = 0.40;
    camMove(t, 30.80, 34.05, [0.12, 1.35, 8.15], [0.12, 1.35, 7.95], [0.12, 1.12, 4], [0.12, 1.12, 4], 40);
    pessoa('elias', -1.18, 4, { e: 'calmo', blink: B(t, 1), look: 0.6, ...SOLTO }, L);
    const toca = ease(t, 31.0, 31.4) * (1 - ease(t, 32.55, 32.9)), peito = ease(t, 33.0, 33.35), ac = t > 33.1 && t < 33.7 ? Math.sin((t - 33.1) / 0.6 * Math.PI * 2) : 0;
    pessoa('eliseu', -0.03, 4.02, { e: t < 32.7 ? 'ternura' : 'alegre', blink: false, look: t < 32.7 ? 0 : -0.5, cabeca: 5 * (1 - ease(t, 32.6, 32.9)), aceno: 8 * ac, ...misturaPose(misturaPose(SOLTO, TOCA_MANTO, toca), PEITO_M, peito) }, L);
    veste();
  } else if (t < 37.00) {
    // ——— 13 · "aí vem o mais doido: Eliseu volta": câmera FIXA na trilha; ele volta andando para a direita, para casa ———
    _cena = '13 volta'; _foco = ['eliseu']; _alt = 0.25;
    camAt([46.0, 1.5, 14.5], [46.0, 1.0, 6], 40);
    const x = lerp(44.8, 47.05, clamp((t - 34.15) / 2.75)), anda = t > 34.15 && t < 36.9;
    pessoa('eliseu', x, 6, { e: 'alegre', blink: B(t, 2), look: 0.6, ...SOLTO, ...(anda ? passo(t, 6.5) : {}) }, L);
    veste();
  } else if (t < 38.45) {
    // ——— 14 · "mas não pra desistir": em casa, Eliseu abraça a mãe; o pai do lado, sorrindo ———
    _cena = '14 abraco'; _foco = ['eliseu', 'mae', 'pai']; _alt = 0.30;
    camMove(t, 37.0, 38.45, [54.0, 1.4, 12.3], [54.0, 1.4, 12.1], [54.0, 1.05, 5.6], [54.0, 1.05, 5.6], 40);
    const k = ease(t, 37.05, 37.65);
    abraco('eliseu', 'mae', 53.75, 5.6, -1, k, { e: 'serenoSorri', blink: false }, { e: 'serenoSorri', blink: false }, L);
    pessoa('pai', 54.75, 5.55, { e: 'alegre', blink: B(t, 4), look: -0.6, ...SOLTO }, L);
    _carinho.push({ k: 'mae', alvo: rostoCartao('eliseu') });
    veste();
  } else if (t < 39.65) {
    // ——— 15 · "mata os bois": SEM violência — de frente para os bois, Eliseu desliza a canga (a madeira) para fora dos pescoços e fica com ela nas mãos ———
    _cena = '15 canga'; _foco = ['eliseu']; _alt = 0.25;
    // [069 rev] câmera 3/4 de lado; Eliseu AO LADO da junta; a canga sobe dos pescoços e vem para a FRENTE do peito dele, nas duas mãos; os bois, soltos, saem andando
    camAt([X_PARA + 3.9, 1.6, 5.6], [X_PARA + 1.7, 0.95, -0.4], 40);
    const xL = X_PARA, anda = Math.max(0, t - 38.88), xb = xL + 1.2 * anda;   // [069 rev 2] soltos assim que a canga sobe: saem andando a 1,2 m/s
    poeJunta(11, xb, xb * 2.6); JUNTAS[11].arado.visible = false; JUNTAS[11].canga.visible = false; if (t < 38.9) _boisInteiros = JUNTAS[11].bois;
    const xE = xL + 1.85, zE = 1.05; poe('eliseu', xE, zE);
    const sobe = ease(t, 38.62, 38.85), sai = ease(t, 38.85, 39.35);
    const C0 = V3(xL + X_CANGA, Y_CANGA, 0), Cc = cartaoMundo('eliseu', 300, 565), Cf = Cc.clone().addScaledVector(praCam(Cc), -0.13);   // no fim: ATRÁS do plano do cartão (as mãos ficam na frente da viga)
    const C = C0.clone().add(V3(0, 0.15 * sobe, 0)).lerp(Cf, sai).add(V3(0, 0.12 * Math.sin(Math.PI * sai), 0));
    const Rr = camR(), ryF = Math.atan2(Rr.x, Rr.z), ry = lerp(0, ryF > Math.PI / 2 ? ryF - Math.PI : ryF < -Math.PI / 2 ? ryF + Math.PI : ryF, sai);
    CANGA_F.visible = true; CANGA_F.position.copy(C); CANGA_F.rotation.set(0, ry, 0); CANGA_F.updateMatrixWorld();
    const eixo = V3(0, 0, 1).applyAxisAngle(V3(0, 1, 0), ry), lado = Math.sign(eixo.dot(Rr)) || 1;
    const g1 = lerp(0.3, 0.2, sai), g2 = lerp(0.48, -0.2, sai);
    const mA = C.clone().addScaledVector(eixo, -lado * g1).add(V3(0, 0.03, 0)), mB = C.clone().addScaledVector(eixo, -lado * g2).add(V3(0, 0.03, 0));
    const [pE, pD] = proj(mA.x, mA.y, mA.z)[0] < proj(mB.x, mB.y, mB.z)[0] ? [mA, mB] : [mB, mA];
    const pega = ease(t, 38.47, 38.62), pegaE = ease(t, 38.95, 39.2);
    pessoa('eliseu', xE, zE, { e: 'calmo', blink: false, look: 0.6, ...maoLerpB('eliseu', -1, pE, pegaE, 0, null, RAMO_CANGA[0]), ...maoLerpB('eliseu', 1, pD, pega, 0, null, RAMO_CANGA[1]) }, L);
    if (t > 38.62 && t < 38.95) _segura.push({ nome: 'canga (ponta)', dono: 'eliseu', P: pD.clone(), mao: 1 });
    if (t > 39.2) _segura.push({ nome: 'canga', dono: 'eliseu', P: pE.clone().add(pD).multiplyScalar(0.5) });
    _percurso = { nome: 'canga', P0: C0.clone(), P: C.clone(), fim: t >= 39.5 };
    veste();
  } else if (t < 41.80) {
    // ——— 16 · "usa a madeira do arado pra fazer fogo": Eliseu se ajoelha e pousa a canga sobre a madeira do arado na roda de pedras; em "fogo" as chamas sobem ———
    _cena = '16 fogo'; _foco = ['eliseu']; _alt = 0.25;
    // [069 rev 2] EM PÉ e inclinado (lean 8): a canga (1,08 m, ATRÁS das mãos) desce até a fogueira; ele solta, dá dois passos para trás e as chamas sobem em "fogo"
    camAt([FOGO.x + 0.05, 2.05, FOGO.z + 6.9], [FOGO.x - 0.4, 0.85, FOGO.z + 0.3], 42);
    RODA.visible = true; povoBanquete(t, false);
    const xE = FOGO.x - 0.55 - 0.55 * clamp((t - 41.15) / 0.5), zE = FOGO.z + 0.62, recua = t > 41.15 && t < 41.65; poe('eliseu', xE, zE);
    const P16 = pose16(t), lean = P16.lean;
    pessoa('eliseu', xE, zE, { e: 'alegre', blink: false, look: 0.5, lean, ...P16.braco, ...(recua ? passo(t, 6.5) : {}) }, L);
    const Rr = camR(), ryC = Math.atan2(Rr.x, Rr.z);
    // a canga: o meio das mãos + 0,17 m para a direita (as mãos pegam a metade esquerda), 6 cm atrás do cartão; solta, ela já está na pilha
    // a canga fica no RAIO da câmera que passa pelo meio das mãos (na tela ela está nas mãos), mas em profundidade vai do plano do cartão (+6 cm atrás) até a fogueira
    const fw = V3(0, 0, -1).applyQuaternion(cam.quaternion), prof = P => P.clone().sub(cam.position).dot(fw), noRaio = (P, d) => cam.position.clone().add(P.clone().sub(cam.position).multiplyScalar(d / prof(P)));
    const dPilha = prof(V3(FOGO.x, 0.84, FOGO.z + 0.05)), dMao = M => prof(M) + 0.13, poe1 = ease(t, 40.15, 40.95);
    const naMaoC = (M, k) => noRaio(M.clone().addScaledVector(Rr, 0.33), lerp(dMao(M), Math.max(dMao(M), dPilha), k));
    const Mrel = cangaMao(40.99), Rel = naMaoC(Mrel, 1), poso = Rel.clone().setY(0.84);
    let Cg; if (t < 41.0) Cg = naMaoC(_maos.eliseu[0].clone().add(_maos.eliseu[1]).multiplyScalar(0.5), poe1);
    else Cg = Rel.clone().lerp(poso, ease(t, 41.0, 41.12));
    CANGA_F.visible = true; CANGA_F.position.copy(Cg); CANGA_F.rotation.set(0, ryC, 0);
    if (t < 41.0) _segura.push({ nome: 'canga', dono: 'eliseu', P: noRaio(Cg.clone().addScaledVector(Rr, -0.33 * prof(Cg) / prof(_maos.eliseu[0].clone().add(_maos.eliseu[1]).multiplyScalar(0.5))), prof(Cg)) });   // as mãos pegam a METADE ESQUERDA (perto da ponta)
    if (t >= 41.7) _livre = { k: 'eliseu', obj: CANGA_F };
    fogo(t, ease(t, 41.0, 41.5), 0.62);
    veste();
  } else if (t < 43.20) {
    // ——— 17 · "cozinha tudo": a panela de barro sobre o fogo, o vapor subindo; Eliseu mexe com a colher grande ———
    _cena = '17 cozinha'; _foco = ['eliseu']; _alt = 0.25; _obj = ['panela', [POTE]]; _objMin = 0.10;
    LENHA.scale.y = 0.55; const CANGA_BAIXA = V3(FOGO.x - 0.05, 0.47, FOGO.z + 0.05);   // a fogueira já baixou: a madeira do arado queimando embaixo da panela
    camAt([FOGO.x - 0.15, 1.6, FOGO.z + 4.4], [FOGO.x - 0.6, 0.9, FOGO.z], 40);
    RODA.visible = true; LENHA.visible = true;
    CANGA_F.visible = true; CANGA_F.position.copy(CANGA_BAIXA); CANGA_F.rotation.set(0, 0.4, 0);
    fogo(t, 0.8, 0.3);
    POTE.visible = true; POTE.position.set(FOGO.x, 0.5, FOGO.z); POTE.scale.setScalar(1);
    vapor(t, V3(FOGO.x, 1.0, FOGO.z));
    const Rr = camR(), xE = FOGO.x - 0.95; poe('eliseu', xE, FOGO.z + 0.25);
    const circ = V3(Math.cos(t * 5) * 0.06, 0, Math.sin(t * 5) * 0.05), Tip = V3(FOGO.x, 0.85, FOGO.z).add(circ), Hm = colher(Tip); CONCHA.userData.comida.visible = false;
    pessoa('eliseu', xE, FOGO.z + 0.25, { e: 'alegre', blink: B(t, 2), look: 0.6, ...ikBaixo(-1, 240, 640), ...maoVis('eliseu', 1, Hm) }, L);
    veste();
  } else if (t < 45.30) {
    // ——— 18 · "e faz um banquete pra geral": o povo com as tigelas; Eliseu serve o pai com a colher (a comida passa da colher para a tigela, um dono por vez) ———
    _cena = '18 banquete'; _foco = ['eliseu', 'pai']; _alt = 0.25;
    LENHA.scale.y = 0.55; const CANGA_BAIXA = V3(FOGO.x - 0.05, 0.47, FOGO.z + 0.05);   // a fogueira já baixou: a madeira do arado queimando embaixo da panela
    camMove(t, 43.2, 45.3, [FOGO.x - 0.05, 1.65, FOGO.z + 6.9], [FOGO.x - 0.05, 1.65, FOGO.z + 6.6], [FOGO.x - 0.05, 0.95, FOGO.z], [FOGO.x - 0.05, 0.95, FOGO.z], 42);
    RODA.visible = true; CANGA_F.visible = true; CANGA_F.position.copy(CANGA_BAIXA); CANGA_F.rotation.set(0, 0.4, 0);
    fogo(t, 0.7, 0.3); POTE.visible = true; POTE.position.set(FOGO.x, 0.5, FOGO.z); vapor(t, V3(FOGO.x, 1.0, FOGO.z));
    povoBanquete(t, true);
    const xE = FOGO.x - 0.75, zE = FOGO.z + 0.55, xP = FOGO.x + 0.6, zP = FOGO.z + 0.6;
    poe('eliseu', xE, zE); poe('pai', xP, zP);
    // a tigela do pai: nas duas mãos dele, à frente do peito, um pouco para o lado da panela
    const Tg = TIGELAS[13]; const TgP = cartaoMundo('pai', 255, 600); Tg.visible = true; Tg.position.copy(TgP).add(V3(0, -0.09, 0)).addScaledVector(praCam(TgP), 0.08);
    const Rr = camR();
    pessoa('pai', xP, zP, { e: 'alegre', blink: B(t, 4), look: -0.6, ...maoVis('pai', -1, TgP.clone().addScaledVector(Rr, -0.12)), ...maoVis('pai', 1, TgP.clone().addScaledVector(Rr, 0.12)) }, L);
    // a colher: da panela (pegando a comida) até a tigela do pai e de volta
    const vai = ease(t, 43.45, 43.95), volta = ease(t, 44.45, 44.85), despeja = t >= 44.1;
    const naPanela = V3(FOGO.x - 0.05, 0.86, FOGO.z), sobreTig = Tg.position.clone().add(V3(0, 0.16, 0));
    const Tip = naPanela.clone().lerp(sobreTig, vai * (1 - volta)).add(V3(0, 0.12 * Math.sin(Math.PI * vai * (1 - volta)), 0)), Hm = colher(Tip);
    CONCHA.userData.comida.visible = t > 43.6 && !despeja; Tg.userData.comida.visible = despeja;
    pessoa('eliseu', xE, zE, { e: 'alegre', blink: B(t, 2), look: 0.6, ...ikBaixo(-1, 240, 640), ...maoLerpB('eliseu', 1, Hm, 1, 0, null, RAMO_COLHER) }, L);
    veste();
  } else if (t < 49.15) {
    // ——— 19 · "'acabou minha vida antiga'… depois disso, levanta": de cima, em 3/4: Eliseu se ajoelha diante do fogo da canga, sorri; em "levanta" fica de pé ———
    _cena = '19 levanta'; _foco = ['eliseu']; _alt = 0.25;   // (em pé ele tem 49% da altura; sentado no toco a altura medida cai, de propósito)
    // [069 rev 2] Eliseu sentado num TOCO BAIXO (assento ~0,26 m) ao lado da fogueira, câmera alta em 3/4, fov 36; em "levanta" o corpo sobe 0,64 m
    LENHA.scale.y = 0.55; const CANGA_BAIXA = V3(FOGO.x - 0.05, 0.47, FOGO.z + 0.05);
    camAt([FOGO.x - 1.3, 2.0, FOGO.z + 6.6], [FOGO.x - 0.42, 0.78, FOGO.z + 0.6], 36);
    RODA.visible = true; CANGA_F.visible = true; CANGA_F.position.copy(CANGA_BAIXA); { const d = CANGA_BAIXA.clone().sub(cam.position); CANGA_F.rotation.set(0, Math.atan2(d.x, d.z), 0); }   // de ponta para a câmera: curta na tela
    fogo(t, 0.85, 0.3);
    const PE = V3(FOGO.x - 0.95, 0, FOGO.z + 1.0), Rt = camR(), atrasT = PE.clone().sub(cam.position).setY(0).normalize();
    TORA.visible = true; TORA.position.copy(PE).addScaledVector(atrasT, 0.24).setY(0.13); TORA.rotation.set(0, Math.atan2(-Rt.z, Rt.x), 0);
    const sd = ease(t, 45.35, 45.85) * (1 - ease(t, 48.40, 48.95));
    pessoa('eliseu', PE.x, PE.z, { e: fala(t, 45.36, 46.35, 'falaAlegre', 'alegre'), blink: B(t, 2), look: t < 48.9 ? 0.6 : lerp(0.6, -0.6, ease(t, 48.9, 49.1)), sentado: sd, sentadoDesce: 320, ...misturaPose(SOLTO, JOELHOS, sd) }, L);
    veste();
  } else if (t < 50.35) {
    // ——— 20 · "vai atrás de Elias": na estrada, Elias espera olhando para trás; Eliseu chega andando depressa pela direita ———
    _cena = '20 vai atras'; _foco = ['elias', 'eliseu']; _alt = 0.25;
    camAt([-146.0, 1.5, 7.8], [-146.0, 1.0, 0], 40);
    const x = lerp(-144.9, -146.2, clamp((t - 49.15) / 1.2));
    pessoa('elias', -147.0, -0.05, { e: 'calmo', blink: B(t, 1), look: 0.7, ...SOLTO }, L);
    pessoa('eliseu', x, 0.05, { e: 'alegre', blink: B(t, 2), look: -0.7, ...SOLTO, ...passo(t, 7.5) }, L);
    veste();
  } else if (t < 51.75) {
    // ——— 21 · "e passa a andar junto": câmera FIXA; os dois seguem para a esquerda, Eliseu logo atrás, olhando para o mestre ———
    _cena = '21 andam juntos'; _foco = ['elias', 'eliseu']; _alt = 0.25; _partida = ['elias', 'eliseu'];
    camAt([-147.2, 1.35, 7.5], [-147.2, 1.05, 0], 40);
    const u = t - 50.35;
    pessoa('elias', -147.0 - 0.82 * u, -0.05, { e: 'calmo', blink: B(t, 1), look: -0.6, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('eliseu', -146.2 - 0.82 * u, 0.05, { e: 'alegre', blink: B(t, 2), look: -0.7, ...SOLTO, ...passo(t, 6.5, 1.6) }, L);
    veste();
  } else if (t < 53.40) {
    // ——— 22 · "servindo e aprendendo": Eliseu derrama água do jarro nas mãos de Elias; depois Elias ensina e Eliseu assente ———
    _cena = '22 servindo'; _foco = ['elias', 'eliseu']; _alt = 0.30;
    camMove(t, 51.75, 53.40, [-152.6, 1.35, 5.8], [-152.6, 1.35, 5.6], [-152.6, 1.0, 0], [-152.6, 1.0, 0], 40);
    const xA = -153.0, xE = -152.25; poe('elias', xA, 0.05); poe('eliseu', xE, -0.02);
    const Rr = camR(), tilt = ease(t, 51.85, 52.1) * (1 - ease(t, 52.35, 52.55)), Jc = cartaoMundo('eliseu', 185, 560).addScaledVector(praCam(cartaoMundo('eliseu', 185, 560)), 0.08);
    JARRO.visible = true; JARRO.position.copy(Jc); JARRO.rotation.set(0, Math.atan2(cam.position.x - Jc.x, cam.position.z - Jc.z), 1.25 * tilt);
    const bico = Jc.clone().add(V3(-Math.sin(1.25 * tilt) * 0.17, Math.cos(1.25 * tilt) * 0.17, 0));
    const Cc = cartaoMundo('elias', 430, 615).addScaledVector(praCam(cartaoMundo('elias', 430, 615)), 0.06);
    if (tilt > 0.6) GOTAS.forEach((m, i) => { const ph = (t * 3 + i / GOTAS.length) % 1; m.visible = true; m.position.copy(bico.clone().lerp(Cc, ph)).add(V3(0, -0.05 * Math.sin(Math.PI * ph), 0)); });
    const recebe = { ...maoVis('elias', -1, Cc.clone().addScaledVector(Rr, -0.06)), ...maoVis('elias', 1, Cc.clone().addScaledVector(Rr, 0.06)) };
    const ensina = ease(t, 52.45, 52.75);
    pessoa('elias', xA, 0.05, { e: t < 52.4 ? 'calmo' : fala(t, 52.42, 53.35, 'falaCalmo', 'calmo'), blink: B(t, 1), look: 0.6, ...misturaPose(misturaPose(SOLTO, recebe, ease(t, 51.75, 51.85)), PALMA_D2, ensina) }, L);
    const ac = t > 52.8 && t < 53.35 ? Math.sin((t - 52.8) / 0.55 * Math.PI * 2) : 0;
    pessoa('eliseu', xE, -0.02, { e: 'alegre', blink: B(t, 2), look: -0.6, aceno: 8 * ac, ...maoVis('eliseu', -1, Jc.clone().addScaledVector(Rr, -0.1)), ...maoVis('eliseu', 1, Jc.clone().addScaledVector(Rr, 0.1).add(V3(0, 0.08, 0))) }, L);
    veste();
  } else if (t < 55.90) {
    // ——— 23 · "sem nem saber direito o tamanho do caminho": do alto, a estrada que serpenteia entre os morros; os dois pequenos, andando ———
    _cena = '23 caminho'; _foco = ['elias', 'eliseu']; SPR_TILT = 0.4;
    camAt([-147.5, 6.5, 10.5], [-155, 0.3, -2], 46);
    const s0 = 14 + 0.85 * (t - 53.4), [xa, za] = naEstrada(s0 + 0.9), [xe, ze] = naEstrada(s0);
    pessoa('elias', xa, za, { e: 'calmo', blink: B(t, 1), look: -0.5, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('eliseu', xe, ze, { e: 'alegre', blink: B(t, 2), look: -0.5, ...SOLTO, ...passo(t, 6.5, 1.6) }, L);
    veste();
  } else if (t < 57.55) {
    // ——— 24 · "e fica aquele nó no peito": Eliseu de perto na estrada, mão no peito, olha para trás (para casa) ———
    _cena = '24 no no peito'; _foco = ['eliseu']; _alt = 0.40;
    camMove(t, 55.9, 57.55, [-149.9, 1.3, 4.05], [-149.9, 1.3, 3.85], [-149.9, 1.12, 0], [-149.9, 1.12, 0], 40);
    const peito = ease(t, 56.0, 56.35);
    pessoa('eliseu', -150.0, 0, { e: 'sad', blink: B(t, 2), look: lerp(-0.2, 0.75, ease(t, 56.3, 56.7)), ...misturaPose(SOLTO, PEITO_M, peito) }, L);
    veste();
  } else if (t < 59.10) {
    // ——— 25 · "porque tem despedida": na trilha da fazenda, Eliseu acena; o pai e a mãe acenam de volta, perto da casa ———
    _cena = '25 despedida'; _foco = ['eliseu', 'pai', 'mae']; _alt = 0.25;
    camAt([48.25, 1.45, 13.6], [48.25, 1.0, 6], 40);
    const a = ease(t, 57.65, 57.95);
    pessoa('eliseu', 47.2, 6.0, { e: 'sad', blink: B(t, 2), look: 0.7, ...acena(t, a) }, L);
    pessoa('pai', 48.8, 5.9, { e: 'alegre', blink: B(t, 4), look: -0.7, ...acenaE(t + 0.3, ease(t, 57.85, 58.15)) }, L);
    pessoa('mae', 49.35, 5.85, { e: 'sad', blink: B(t, 5), look: -0.7, ...SOLTO, ...PEITO_D }, L);
    veste();
  } else {
    // ——— 26 · "que é também um jeito de renascer": amanhecer dourado; os dois seguem pela estrada para a esquerda, Eliseu sorrindo, com o manto ———
    _cena = '26 renascer'; _foco = ['elias', 'eliseu']; _alt = 0.25; _partida = ['elias', 'eliseu'];
    L = ambiente(AMB.aurora);
    camAt([-146.6, 1.45, 9.2], [-146.6, 1.05, 0], 40);
    const u = t - 59.1;
    pessoa('elias', -146.0 - 0.72 * u, -0.05, { e: 'calmo', blink: B(t, 1), look: -0.6, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('eliseu', -145.4 - 0.72 * u, 0.05, { e: 'alegre', blink: B(t, 2), look: -0.6, ...SOLTO, ...passo(t, 6.5, 1.6) }, L);
    veste();
  }

  if (TESTE) testeQuebra(TESTE, t);   // só nos testes da AUDIT (?teste=…): cada caso PRECISA falhar
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  for (const s of SPR) if (s.m.visible) sprVira(s);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra (node scratchpad/069/audit-teste.mjs historias/069-eliseu <teste> <a> <b>)
function testeQuebra(T, t) {
  if (T === 'mantoLonge' && _cena.startsWith('01') && _pega) { MANTO.m.position.x += 0.15; }                  // manto fora da mão (regra 16)
  if (T === 'mantoSolto' && _cena.startsWith('05') && t > 13.3 && t < 13.8) { _mantoVoo = null; }            // voo sem registro = objeto solto
  if (T === 'mantoSalta' && _cena.startsWith('05') && t > 13.5 && t < 13.55) { MANTO.m.position.y += 0.4; }   // salto num quadro (regra 47)
  if (T === 'mantoNaoChega' && _cena.startsWith('05') && t > 13.8) { MANTO.m.position.x -= 0.3; }               // não chega na palavra (regra 32)
  if (T === 'mantoAtras' && _cena.startsWith('05') && _mantoVoo) { MANTO.m.position.copy(cards.elias.m.position).add(V3(0, 1.2, -0.3)); }   // voo escondido atrás de Elias (regra 40)
  if (T === 'sangue' && _cena.startsWith('15')) { const g = TIGELAS[0]; g.visible = true; g.position.set(X_PARA + 2, 0.1, 0.5); g.children[0].material.color.set('#e01010'); }
  if (T === 'boiCortado' && _cena.startsWith('15')) JUNTAS[11].bois.forEach(b => b.position.z += 1.2);
  if (T === 'cotovelo' && _cena.startsWith('10') && Math.round(t * 30) % 2 && _pose.eliseu) { const a = _pose.eliseu.arms; _pose.eliseu.arms = { ...a, armR: a.armR + a.bendR, bendR: -a.bendR }; }   // o cotovelo espelhado em quadros alternados
  if (T === 'cabecaCortada' && _cena.startsWith('18')) camAt([FOGO.x, 1.2, FOGO.z + 3.0], [FOGO.x, 0.1, FOGO.z - 1], 30);   // o povo com a cabeça fora do topo
  if (T === 'capaLonga' && _cena.startsWith('10')) { F_VESTE = F_VESTE_LONGO; mantoVestido('eliseu'); }                              // capa comprida: mão sem braço
  if (T === 'auroraCinza' && _cena.startsWith('26')) { skyMat.uniforms.usaMeio.value = 0; skyMat.uniforms.top.value.set('#4a9ae8'); skyMat.uniforms.hor.value.set('#fff0c8'); }
  if (T === 'mantoMarrom' && _mantoVeste) { MANTO_PANO_T = ELENCO.elias.manto; }
  if (T === 'cangaLonge' && _cena.startsWith('16') && _segura.length) _segura[0].P.add(V3(0, 0.3, 0));
  if (T === 'cangaParada' && _percurso) _percurso.P = _percurso.P0.clone();
  if (T === 'tronco' && _cena.startsWith('19')) { cards.eliseu.m.position.copy(TORA.position).setY(0); }   // o cartão dentro do tronco
  if (T === 'mantoRosto' && _mantoVoo) MANTO.m.position.y += 0.45;
  if (T === 'cangaBorda' && _cena.startsWith('16')) CANGA_F.position.addScaledVector(camR(), -1.2);
  if (T === 'cangaFrente' && _cena.startsWith('16') && t < 41.0) CANGA_F.position.addScaledVector(praCam(CANGA_F.position), 0.4);
  if (T === 'cangaCorpo' && _cena.startsWith('16') && _livre) cards.eliseu.m.position.x += 0.6;
  if (T === 'partidaCurta' && _cena.startsWith('07')) { cards.elias.m.position.x = X_PARA - 0.62 - 0.4 * clamp((t - 17.45) / 1.55); }
  if (T === 'abracoLonge' && _cena.startsWith('14')) { cards.eliseu.m.position.x -= 0.5; }
}
window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro();
  { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); }   // [regra 33]
  { const hz = V3(0, 0, -1).applyQuaternion(cam.quaternion).setY(0).normalize().multiplyScalar(900).add(cam.position).project(cam).y;   // [069 rev · regras 23/33] o céu INTEIRO, em faixas de 5%, até o horizonte
    const U = skyMat.uniforms, cA = new THREE.Color(), cB = new THREE.Color(), out = [];
    for (let i = 0; i < 20; i++) { const yN = 1 - (i + 0.5) * 0.1; if (yN < hz) break; const d = V3(0, yN, 0.5).unproject(cam).sub(cam.position).normalize(), f = Math.pow(clamp(d.y), 0.55);
      if (U.usaMeio.value > 0.5) { if (f < 0.45) cA.copy(U.hor.value).lerp(U.mei.value, f / 0.45); else cA.copy(U.mei.value).lerp(U.top.value, (f - 0.45) / 0.55); } else cA.copy(U.hor.value).lerp(U.top.value, f);
      const x = cA.getHex(), rr = x >> 16 & 255, gg = x >> 8 & 255, bb = x & 255, mm = Math.max(rr, gg, bb) - Math.min(rr, gg, bb), lum = 0.299 * rr + 0.587 * gg + 0.114 * bb;
      if (mm < 25 && lum < 230) r.caixas.push(`céu cinza na faixa ${i * 5}–${i * 5 + 5}% (max−min ${mm}, lum ${lum.toFixed(0)})`); } }
  if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`);   // [regra 15]
  r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
window._topo = k => { const T = topoCartao(k); return proj(T.x, T.y, T.z)[1]; };   // (medição da subida da cabeça)
render(0);
window.READY = true;
