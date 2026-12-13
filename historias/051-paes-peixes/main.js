// 051 · A multiplicação dos pães e peixes (João 6:1-15) — estilo Cartoon 3D. Sem texto, letras ou números. Linha do tempo = narração (048_multiplicacao-paes-peixes.mp3, 87,84 s).
// Base: 050-mulher-unge (AUDIT, ik, pessoa), 047-diaconos (cestas de pão, multidão), 044-pedro-pastor (peixe, água, barco), 043-bom-pastor (campo, AMB).
// Deus só como luz (brilho quente no céu, em rampa, sem flash). A multiplicação acontece NA TELA: o pão tirado da cesta volta a crescer nela, e a cesta passa de mão em mão.
// Lugares: o lago com o barco (x = -200) e o campo de grama à beira do lago (x = 0): a planície (z < 2), a encosta (z 2..12), o platô onde Jesus senta (z > 12)
// e o pico alto (62, 34) para onde ele se retira sozinho.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';
const W = 1080, H = 1920, DUR = 88.67;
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
scene.fog = new THREE.Fog('#f0dcc0', 70, 320);
const cam = new THREE.PerspectiveCamera(42, W / H, 0.05, 1200); scene.add(cam);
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
const ceu = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), skyMat); ceu.renderOrder = -10; scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
for (let i = 0; i < 26; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 9 + rnd(i * 5) * 7, base = [-200, 0, 0][i % 3];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  const lado = i % 2 ? -1 : 1;   // nuvens dos dois lados (lago ao sul, morros ao norte)
  g.position.set(base + ((i / 3 | 0) - 4) * 40 + rnd(i) * 14, 55 + rnd(i * 7) * 25, lado * (230 + rnd(i * 3) * 60));
}

// ——— o terreno: planície (y 0), encosta (z 2..12), platô (3,5 m), o pico (62, 34) e a praia que desce para o lago (z < -25) ———
const HT = 3.5, PICO = [62, 34];
function hgt(x, z) {
  let h = HT * sm((z - 2) / 10);
  const d = Math.hypot(x - PICO[0], z - PICO[1]); if (d < 18) h += 9 * Math.pow(1 - (d / 18) ** 2, 1.5);
  if (z < -25) h -= 0.45 * sm((-25 - z) / 2);
  return h;
}
{
  const X0 = -75, X1 = 115, Z0 = -32, Z1 = 70, nx = 190, nz = 102;
  const geo = new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, nx, nz); geo.rotateX(-Math.PI / 2); geo.translate((X0 + X1) / 2, 0, (Z0 + Z1) / 2);
  const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color(), gr = new THREE.Color('#8cc05a'), gr2 = new THREE.Color('#7ab04e'), areia = new THREE.Color('#e6d2a2'), molh = new THREE.Color('#c8b488');
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, hgt(x, z));
    c.copy(gr).lerp(gr2, rnd(Math.floor(x * 0.7) * 31 + Math.floor(z * 0.7) * 7) * 0.8);
    if (z < -23.5) c.lerp(areia, sm((-23.5 - z) / 1.2)); if (z < -25.6) c.lerp(molh, sm((-25.6 - z) / 0.6));
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  const tx = textura('#ffffff', g => { for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,255,235' : '60,90,30'},${.06 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 6, 1 + rnd(i + 1) * 3, rnd(i * 5) * 3, 0, 7); g.fill(); } }, 1);
  tx.repeat.set(70, 40);
  add(scene, new THREE.Mesh(geo, toon('#ffffff', { map: tx, vertexColors: true })), 0, 0, 0, 0);
}
// ——— a água (segue a câmera) ———
const AG = new THREE.PlaneGeometry(260, 260, 100, 100); AG.rotateX(-Math.PI / 2);
const agBase = Float32Array.from(AG.attributes.position.array);
const aguaMat = toon('#4a7ab0', { emissive: new THREE.Color('#1a3a60'), emissiveIntensity: 0.35 });
const AGUA = new THREE.Mesh(AG, aguaMat); scene.add(AGUA);
let AMP = 0.035, TT = 0;
const onda = (x, z) => -0.075 + AMP * (Math.sin(x * 0.42 + TT * 1.2) * 0.6 + Math.sin(z * 0.5 - TT * 0.9) * 0.5 + Math.sin((x + z) * 1.0 + TT * 1.6) * 0.18);
function agua(t, cor = '#5a8cc0', em = '#22466e') {
  AGUA.visible = true; TT = t; aguaMat.color.set(cor); aguaMat.emissive.set(em);
  const ox = Math.round(cam.position.x), oz = Math.round(cam.position.z) - 100; AGUA.position.set(ox, 0, oz);
  const p = AG.attributes.position.array; for (let i = 0; i < p.length; i += 3) p[i + 1] = onda(agBase[i] + ox, agBase[i + 2] + oz);
  AG.attributes.position.needsUpdate = true; AG.computeVertexNormals();
}
// a outra margem, longe (montes azulados), e os morros atrás do platô
for (const base of [-200, 0]) for (const [x, z, r, c] of [[-150, -260, 45, '#8a98b0'], [-60, -290, 60, '#97a4ba'], [50, -270, 50, '#8a98b0'], [150, -280, 55, '#97a4ba'], [250, -270, 45, '#8a98b0']])
  add(scene, new THREE.Mesh(esfera(r, 20, 10), toon(c, { fog: false })), base + x, -r * 0.72, z, 0.0).scale.set(1.8, 1, 1);
for (const [x, z, r, c] of [[-80, 150, 50, '#7a9a6a'], [10, 170, 60, '#86a476'], [110, 150, 55, '#7a9a6a'], [180, 120, 45, '#86a476']])
  add(scene, new THREE.Mesh(esfera(r, 20, 10), toon(c, { fog: false })), x, -r * 0.6, z, 0.0).scale.set(1.8, 1, 1);
// árvores e pedras (longe dos caminhos das câmeras)
const OBST = [];   // [051] objetos sólidos do cenário: a AUDIT acusa cartão dentro deles
function oliveira(x, z, s = 1) { const y = hgt(x, z);
  OBST.push(add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, y + 0.8 * s, z, 0.025)); OBST[OBST.length - 1].rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon('#6a9a4a')), x + dx * s, y + dy * s, z, 0.03).scale.set(1.2, 0.8, 1); }
const pedraMat = [toon('#b8a88a'), toon('#a8987a'), toon('#c4b498'), toon('#9c8c74')];
function rocha(x, z, r, i = 0, sy = 0.7, sx = 1.25) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, hgt(x, z) + r * sy * 0.55, z, 0.03); m.scale.set(sx, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; OBST.push(m); return m; }
for (const [x, z, s] of [[-6.5, 16.5, 1.1], [6.2, 18.5, 1.2], [-11, 14.5, 1], [11, 15.5, 1.1], [-17, 18, 1.2], [17, 21, 1], [-3, 24, 1.1], [4, 26, 1], [54, 26, 1], [70, 40, 1.1], [57, 42, 1], [52, -12, 1.1], [-40, -14, 1]]) oliveira(x, z, s);
for (const [x, z, r] of [[-4.2, 12.4, 0.35], [3.9, 14.6, 0.4], [-5.6, 18.8, 0.3], [5, 11.5, 0.3], [64.5, 32.5, 0.45], [59.6, 35.4, 0.35], [43, -22.5, 0.4], [48.5, -20.5, 0.3]]) rocha(x, z, r, Math.round(x * 3), 0.6);
// as pedras grandes ao pé da encosta (Jesus some atrás delas, a caminho do monte)
const PEDRAO = [rocha(20.1, -0.7, 1.15, 7, 1.0, 1.15), rocha(21.4, -0.2, 0.9, 3, 1.0, 1.1), rocha(19.3, -0.1, 0.55, 2, 0.8, 1.1)];

// ——— o barco (o casco da 044) ———
const BARCO = new THREE.Group(); BARCO.scale.setScalar(0.62); scene.add(BARCO);
const DECK = 0.5;
{
  const sh = new THREE.Shape(); sh.moveTo(-3.5, DECK); sh.lineTo(-4.3, 1.45); sh.quadraticCurveTo(-3.9, -0.4, -2.5, -0.5); sh.lineTo(2.3, -0.5); sh.quadraticCurveTo(3.9, -0.4, 4.5, 1.55); sh.lineTo(3.6, DECK); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 2.1, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2, curveSegments: 16 }); geo.translate(0, 0, -1.05);
  const tabua = textura('#8a5a32', g => { g.strokeStyle = 'rgba(50,25,10,.5)'; g.lineWidth = 6; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, i * 128 + 5); g.lineTo(512, i * 128 + 5); g.stroke(); } }, 1);
  add(BARCO, new THREE.Mesh(geo, [toon('#ffffff', { map: tabua }), toon('#6a4022')]), 0, 0, 0, 0.05);
  add(BARCO, new THREE.Mesh(box(7.6, 0.1, 0.06), toon('#2f6a8a')), 0, 0.15, 1.1, 0.02);
  add(BARCO, new THREE.Mesh(box(7.0, 0.06, 2.0), toon('#b8844e')), 0.05, DECK, 0, 0.02);
  for (const s of [-1, 1]) add(BARCO, new THREE.Mesh(box(7.2, 0.5, 0.1), toon('#7a4a28')), 0.05, DECK + 0.25, s * 1.05, 0.025);
  add(BARCO, new THREE.Mesh(cil(0.08, 0.11, 4.6, 10), toon('#6a4428')), -0.9, DECK + 2.3, -0.6, 0.025);
  const verga = add(BARCO, new THREE.Mesh(cil(0.06, 0.06, 3.4, 8), toon('#6a4428')), -0.9, DECK + 4.1, -0.5, 0.02); verga.rotation.z = Math.PI / 2;
  add(BARCO, new THREE.Mesh(cil(0.17, 0.17, 3.1, 10), toon('#efe4c8')), -0.9, DECK + 3.9, -0.5, 0.03).rotation.z = Math.PI / 2;
}
const DECK_Y = () => BARCO.position.y + (DECK + 0.03) * 0.62;

// ——— brilhos ———
const GLOWS = Array.from({ length: 40 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }

// ——— PÃES, PEIXES E CESTAS (3D) ———
const paoMat = toon('#d89a4a'), paoMat2 = toon('#c8883a'), miolo = toon('#f6e2b0'), INK_T = 0.006;
function pao3D(s = 1) { const g = new THREE.Group(); const m = add(g, new THREE.Mesh(esfera(0.05 * s, 16, 10), paoMat), 0, 0.03 * s, 0, INK_T * s); m.scale.set(1.3, 0.72, 1.0);
  add(g, new THREE.Mesh(esfera(0.016 * s, 8, 6), toon('#f2c890')), -0.018 * s, 0.058 * s, 0.012 * s, 0).scale.set(1.6, 0.5, 1); return g; }
// metade de pão: meia esfera com o miolo claro na face do corte (para "partir")
function meioPao(sd, s = 1) { const g = new THREE.Group();
  const h = add(g, new THREE.Mesh(new THREE.SphereGeometry(0.05 * s, 16, 10, sd > 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI), new THREE.MeshToonMaterial({ color: '#d89a4a', gradientMap: grad3, side: THREE.DoubleSide })), 0, 0, 0, 0); h.rotation.z = 0; h.scale.set(1.3, 0.72, 1.0);
  const f = add(g, new THREE.Mesh(new THREE.CircleGeometry(0.049 * s, 18), miolo), 0, 0, 0, 0); f.rotation.y = sd > 0 ? -Math.PI / 2 : Math.PI / 2; f.scale.set(1.0, 0.72, 1); f.material.side = THREE.DoubleSide;
  return g; }
function peixe3D(cor = '#9ab4c8', cauda = '#6a8aa4', s = 0.2) { const g = new THREE.Group(); const c = toon(cor);
  add(g, new THREE.Mesh(esfera(.22, 12, 8), c), 0, 0, 0, .02).scale.set(1.5, .8, .5);
  const r = new THREE.Mesh(new THREE.ConeGeometry(.16, .25, 4), toon(cauda)); r.rotation.z = Math.PI / 2; add(g, r, -.38, 0, 0, .015);
  add(g, new THREE.Mesh(esfera(.04, 8, 6), new THREE.MeshBasicMaterial({ color: '#241726' })), .2, .05, .1, 0);
  add(g, new THREE.Mesh(esfera(.04, 8, 6), new THREE.MeshBasicMaterial({ color: '#241726' })), .2, .05, -.1, 0);
  const w = new THREE.Group(); w.add(g); w.scale.setScalar(s); return w; }
const trama = textura('#b07838', g => { g.strokeStyle = 'rgba(90,50,20,.75)'; g.lineWidth = 10; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 40 + i * 85); g.lineTo(512, 40 + i * 85); g.stroke(); }
  g.strokeStyle = 'rgba(230,180,110,.5)'; g.lineWidth = 6; for (let i = 0; i < 16; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 10, 512); g.stroke(); } }, 1);
trama.repeat.set(4, 1);
function cesta3D(rTop, rBot, h, sx = 1) {   // cesto aberto (lathe), o fundo e a borda escura; sx alonga em oval
  const g = new THREE.Group(), pts = []; for (let i = 0; i <= 8; i++) { const k = i / 8; pts.push(new THREE.Vector2(rBot + (rTop - rBot) * Math.sin(k * Math.PI / 2), k * h)); }
  const corpo = add(g, new THREE.Mesh(new THREE.LatheGeometry(pts, 28), toon('#ffffff', { map: trama, side: THREE.DoubleSide })), 0, 0, 0, 0.012);
  add(g, new THREE.Mesh(new THREE.CircleGeometry(rBot, 24), toon('#8a5a2a')), 0, 0.005, 0, 0).rotation.x = -Math.PI / 2;
  const borda = add(g, new THREE.Mesh(new THREE.TorusGeometry(rTop, 0.016, 8, 32), toon('#7a4a20')), 0, h, 0, 0.006); borda.rotation.x = Math.PI / 2;
  // o forro (palha) por dentro, um pouco abaixo da borda: não se vê o fundo vazio
  const forro = add(g, new THREE.Mesh(new THREE.CircleGeometry(rTop * 0.94, 24), toon('#c89858')), 0, h * 0.72, 0, 0); forro.rotation.x = -Math.PI / 2;
  g.scale.set(sx, 1, 1); g.userData = { h, rTop, sx, forro }; return g;
}
// ——— a cestinha do menino: cinco pães (fila de trás, mais alta) e dois peixes (na frente, deitados) ———
const CX = 1.6, CESTINHA = cesta3D(0.17, 0.13, 0.09, CX); scene.add(CESTINHA); CESTINHA.name = 'cestinha';
const C5 = [], C2 = [];
// [051 revisão] os cinco pães separados (folga de 0,045 m entre eles): três atrás e dois no meio, mais altos; os dois peixes deitados na frente
const POS5 = [[-0.155, 0.074, -0.075], [0, 0.074, -0.075], [0.155, 0.074, -0.075], [-0.0775, 0.092, 0.0], [0.0775, 0.092, 0.0]];
for (let i = 0; i < 5; i++) { const p = pao3D(0.85); p.position.set(POS5[i][0] / CX, POS5[i][1], POS5[i][2]); p.userData.y0 = POS5[i][1]; CESTINHA.add(p); C5.push(p); }
for (let i = 0; i < 2; i++) { const f = peixe3D(i ? '#a8bccc' : '#9ab0c4', i ? '#7a90a4' : '#6a8098', 0.21); f.rotation.set(Math.PI / 2, 0, i ? Math.PI : 0); f.position.set((i ? 0.098 : -0.098) / CX, 0.088, 0.085); f.userData.y0 = 0.088; CESTINHA.add(f); C2.push(f); }
// (os filhos herdam o sx = 1,55 da cesta: a escala x deles é dividida por ele para não esticar; refeito a cada quadro no render)
// ——— o cesto grande (passado de mão em mão): um monte de pães que nunca acaba ———
function cestoCheio(n = 7, peixes = 2) {
  const c = cesta3D(0.22, 0.16, 0.24), P = [], F = [];
  const pos = [[0, 0.25, 0], [-0.09, 0.235, 0.07], [0.09, 0.235, 0.07], [-0.1, 0.23, -0.07], [0.1, 0.23, -0.07], [0, 0.235, 0.12], [0, 0.29, -0.02], [-0.04, 0.3, 0.05], [0.05, 0.3, 0.04]];
  for (let i = 0; i < n; i++) { const p = pao3D(1.15); p.position.set(...pos[i]); p.rotation.y = rnd(i * 3) * 3; c.add(p); P.push(p); }
  for (let i = 0; i < peixes; i++) { const f = peixe3D('#a8bccc', '#7a90a4', 0.2); f.position.set(i ? 0.12 : -0.12, 0.27, i ? -0.02 : 0.03); f.rotation.set(0, i ? 2.6 : 0.5, i ? -0.5 : 0.5); c.add(f); F.push(f); }
  c.userData.P = P; c.userData.F = F; return c;
}
const CESTAO = cestoCheio(); CESTAO.name = 'cesto'; scene.add(CESTAO);
// o cesto de recolher as sobras: começa vazio, os pedaços entram um a um
const CREC = cesta3D(0.22, 0.16, 0.24); scene.add(CREC);
const CREC_P = []; for (let i = 0; i < 6; i++) { const m = meioPao(i % 2 ? 1 : -1, 1.1); m.position.set((rnd(i) - 0.5) * 0.2, 0.18, (rnd(i * 5) - 0.5) * 0.16); m.rotation.set(rnd(i) * 0.6, rnd(i * 2) * 6, 0); CREC.add(m); CREC_P.push(m); }
// os doze cestos cheios (3 fileiras × 4), em pé na grama
const CESTOS12 = [], GRADE = [];
for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = 7.7 + c * 0.9, z = -0.35 - r * 0.9; GRADE.push([x, z]); const k = cestoCheio(9, 0); k.position.set(x, hgt(x, z), z); k.rotation.y = rnd(r * 4 + c) * 6; scene.add(k); CESTOS12.push(k); OBST.push(k); }
// coisas soltas: pão e peixe na mão, as metades ao partir, o pedacinho de Filipe, os pedaços na grama, a coroa
const PAO_MAO = pao3D(1.1); PAO_MAO.name = 'pao'; scene.add(PAO_MAO);
const MEIO_E = meioPao(-1, 1.1), MEIO_D = meioPao(1, 1.1); scene.add(MEIO_E); scene.add(MEIO_D);
const PEIXE_MAO = peixe3D('#9ab0c4', '#6a8098', 0.21); scene.add(PEIXE_MAO);
const MIGALHA = add(scene, new THREE.Mesh(esfera(0.014, 8, 6), paoMat), 0, 0, 0, 0.004);
const SOBRAS = Array.from({ length: 3 }, (_, i) => { const m = meioPao(i % 2 ? 1 : -1, 1.1); scene.add(m); return m; });
const MAO3D = new THREE.Group(); scene.add(MAO3D);   // [051 revisão] a mão de quem tira o pão, no close do cesto
{ add(MAO3D, new THREE.Mesh(esfera(0.05, 16, 12), toon('#b98a62')), 0, 0, 0, 0.008).scale.set(1.3, 0.75, 1.1);        // a palma, por cima do pão
  for (let i = 0; i < 4; i++) add(MAO3D, new THREE.Mesh(cil(0.012, 0.012, 0.05, 8), toon('#b98a62')), -0.045 + i * 0.03, -0.03, 0.045, 0.005).rotation.x = 0.5;   // os dedos segurando
  add(MAO3D, new THREE.Mesh(esfera(0.018, 8, 6), toon('#b98a62')), -0.07, -0.01, 0.0, 0.005).scale.set(1.5, 0.9, 0.9);   // o polegar
  const manga = add(MAO3D, new THREE.Mesh(cil(0.04, 0.046, 0.14, 12), toon('#c87a3a')), 0.07, 0.06, -0.04, 0.008); manga.rotation.set(-0.4, 0, -1.0); }
const COROA = new THREE.Group(); scene.add(COROA);
{ const ouro = toon('#f2c230', { emissive: new THREE.Color('#ffcf70'), emissiveIntensity: 0.25 });
  add(COROA, new THREE.Mesh(cil(0.12, 0.11, 0.08, 24, 1), ouro), 0, 0, 0, 0.008);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; add(COROA, new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.07, 6), ouro), Math.cos(a) * 0.115, 0.07, Math.sin(a) * 0.115, 0.005); }
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + 0.4; add(COROA, new THREE.Mesh(esfera(0.016, 8, 6), toon(i % 2 ? '#c83a3a' : '#3a7ac8')), Math.cos(a) * 0.121, 0.0, Math.sin(a) * 0.121, 0.004); } }
const SOLTOS = [MAO3D, CESTINHA, CESTAO, CREC, PAO_MAO, MEIO_E, MEIO_D, PEIXE_MAO, MIGALHA, COROA, BARCO, ...SOBRAS];

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  filipe: { pele: '#e2b48c', manto: '#4a7ab0', faixa: '#e8d8b0', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  andre: { pele: '#d0a07a', manto: '#b8843a', faixa: '#5a3a1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  joao: { pele: '#e2b48c', manto: '#a8503a', barra: '#e6d3b0', cabelo: '#3a2418', estilo: 'longo' },
  tiago: { pele: '#d0a07a', manto: '#6a4a7a', faixa: '#f2e6c8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  menino: { pele: '#e8bf94', manto: '#e0a030', faixa: '#7a4a1a', cabelo: '#5a3418', estilo: 'curto' },
  doente: { pele: '#d8b088', manto: '#9a8a70', faixa: '#5a4a32', cabelo: '#4a3a2a', estilo: 'curto', barba: '#6a5a4a' },
  p1: { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  p2: { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  p3: { pele: '#b98a62', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  p4: { pele: '#e2b98f', manto: '#3a7a6a', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  p5: { pele: '#d0a07a', manto: '#a85a5a', faixa: '#3a2a1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
};
const HD = { jesus: 2.5, filipe: 2.0, andre: 2.0, menino: 2.0, pedro: 1.6, p2: 1.6, p3: 1.6, doente: 1.6 };
const ESCALA = { menino: 0.68 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.25, c = canvas(800 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
// pessoa: em pé sobre o terreno (y = hgt + dy) ou, com yAbs, numa altura fixa (no barco)
function pessoa(k, x, z, p, luzc, dy = 0, yAbs = null) {
  const c = cards[k], y = yAbs ?? hgt(x, z) + dy; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(ESCALA[k] || 1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, ch: p.chao === true ? 1 : +p.chao || 0, e: p.e, walk: p.walk !== undefined, x, z };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function poe(k, x, z, dy = 0) { const m = cards[k].m; m.position.set(x, hgt(x, z) + dy, z); m.scale.setScalar(ESCALA[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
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
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; return o; };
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
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const B = (t, s) => blinkAt(t, s);
function maoVis(k, side, Wp, dy = 0, lean = 0) { const [u, v] = noDesenho(k, Wp, dy, lean); return ik(side, u, v); }
// segurar um cesto (centro C no mundo, raio rx) com as duas mãos pela borda
function seguraCesto(k, C, rx, dy = 0, alt = 0) { const Rr = camR(), Ltop = C.clone().addScaledVector(Rr, -rx).add(V3(0, alt, 0)), Rtop = C.clone().addScaledVector(Rr, rx).add(V3(0, alt, 0));
  return { ...maoVis(k, -1, Ltop, dy), ...maoVis(k, 1, Rtop, dy) }; }

// ——— A MULTIDÃO (figurantes pré-desenhados: cartões leves que viram para a câmera) ———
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
const SPR_MAT = [];   // [variante][quadro]
const FR = { walk: 0, sit: 6, feliz: 12, come: 13, choque: 14, viva: 15 };
SPR_D.forEach((D, v) => { const lk = (rnd(v * 9) - 0.5) * 0.8, lista = [];
  for (let f = 0; f < 6; f++) lista.push(sprCanvas({ e: 'focus', look: lk, walk: f / 6 * Math.PI * 2, ...SOLTO }, D));
  for (let f = 0; f < 6; f++) lista.push(sprCanvas({ e: 'focus', look: lk, chao: f / 5, ...SOLTO }, D));
  lista.push(sprCanvas({ e: 'alegre', look: lk, chao: 1, ...BARRIGA }, D));
  lista.push(sprCanvas({ e: 'alegre', look: lk, chao: 1, ...ik(-1, 250, 650), ...ik(1, 330, 380), paoMao: 'd' }, D));
  lista.push(sprCanvas({ e: 'choque', look: lk, chao: 1, ...JOELHOS }, D));
  lista.push(sprCanvas({ e: 'surprised', look: lk, ...VIVA }, D));
  SPR_MAT.push(lista.map(c => new THREE.MeshBasicMaterial({ map: tex(c), alphaTest: 0.5, side: THREE.DoubleSide })));
});
const SPR_ALL_MATS = SPR_MAT.flat();
const sprGeo = new THREE.PlaneGeometry(1.6, 2.0); sprGeo.translate(0, 1.0, 0);
function novoSpr(v) { const m = new THREE.Mesh(sprGeo, SPR_MAT[v][FR.sit]); m.rotation.order = 'YXZ'; m.visible = false; scene.add(m); return m; }
// os grupos sentados na grama (anéis de 8), com clareiras para o grupo de perto (0,-5), os cestos (x > 5) e o caminho de Jesus
const GRUPOS = [];
const livre = (x, z) => (Math.abs(x) < 3.7 && z > -8.8 && z < -0.5) || (x > 4.6 && z > -5.2) || (x > 4.6 && z > -9 && x < 22 && z < -4 && false);
for (let r = 0; r < 7; r++) for (let c = 0; c < 15; c++) {
  const cx = -30 + c * 4.3 + (rnd(r * 15 + c) - 0.5) * 1.2 + (r % 2) * 1.6, cz = [6.4, 2.0, -2.5, -7.0, -11.5, -16.0, -20.5][r] + (rnd(r * 31 + c) - 0.5) * 1.0;
  if (livre(cx, cz) || (r <= 1 && cx > 3.5) || (r <= 1 && Math.abs(cx) < 6)) continue;
  const n = 8, rad = 1.05 + rnd(c + r * 3) * 0.2;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + rnd(r + c) * 2, x = cx + Math.cos(a) * rad, z = cz + Math.sin(a) * rad * 0.9;
    if (livre(x, z)) continue; const v = Math.floor(rnd(r * 97 + c * 13 + i * 7) * 10); GRUPOS.push({ m: novoSpr(v), v, x, z, sd: rnd(i * 3 + c * 7 + r) }); }
}
// os que vêm andando (beira do lago e chegada)
const ANDAM = Array.from({ length: 110 }, (_, i) => ({ m: novoSpr(i % 10), v: Math.floor(rnd(i * 5.3) * 10), a: rnd(i * 1.7), b: rnd(i * 2.9), ph: rnd(i * 4.1) * 6 }));
let SPR_TILT = 0;
function sprPoe(s, x, z, fr, y = null) { s.m.visible = true; s.m.material = SPR_MAT[s.v][fr]; s.m.position.set(x, y ?? hgt(x, z), z); }
// a orientação dos figurantes é feita no fim do render, já com a câmera do plano (antes, o 1º quadro de cada plano usava a câmera anterior e alguns ficavam de perfil)
function sprVira(s) { const P = s.m.position, dx = cam.position.x - P.x, dz = cam.position.z - P.z, dh = Math.hypot(dx, dz); s.m.rotation.set(-SPR_TILT * Math.atan2(cam.position.y - P.y, dh), Math.atan2(dx, dz), 0); }
// modo dos grupos: 'pe' (em pé), 'senta' (onda que senta a partir de t0), 'sit', 'feliz', 'come', 'choque', 'levanta' (onda que levanta a partir de t0, erguendo os braços)
function grupos(modo, t = 0, t0 = 0, centro = [0, 10]) {
  for (const s of GRUPOS) {
    let fr = FR.sit + 5;
    if (modo === 'pe') fr = FR.sit;
    else if (modo === 'senta') { const d = Math.hypot(s.x - centro[0], s.z - centro[1]), k = clamp((t - t0 - d * 0.004 - s.sd * 0.2) / 0.4); fr = FR.sit + Math.round(k * 5); }
    else if (modo === 'levanta') { const k = clamp((t - t0 - s.sd * 0.5) / 0.45); fr = k >= 1 ? FR.viva : FR.sit + Math.round((1 - k) * 5); }
    else if (modo === 'feliz') fr = s.sd < 0.6 ? FR.feliz : FR.sit + 5;
    else if (modo === 'come') fr = s.sd < 0.7 ? FR.come : FR.sit + 5;
    else if (modo === 'choque') fr = s.sd < 0.75 ? FR.choque : FR.sit + 5;
    sprPoe(s, s.x, s.z, fr);
  }
}
const andaFr = (t, s, f = 6.5) => FR.walk + (Math.floor((t * f + s.ph) / (Math.PI * 2) * 6) % 6 + 6) % 6;

// ——— câmera ———
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
function camLin(t, a, b, p0, p1, l0, l1, fov = 42) { const k = clamp((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }

const AMB = {
  manha: { top: '#4a90e0', hor: '#e8f2e8', hs: '#fff8ec', hg: '#6a8a50', hi: 2.2, kc: '#ffeed8', ki: 1.9, luz: '#fffaf2', fog: '#e8eee4', nuv: '#fff8f0' },
  dia: { top: '#3a86d8', hor: '#cfeaf2', hs: '#ffffff', hg: '#6a8a50', hi: 2.2, kc: '#fff4e0', ki: 1.9, luz: '#ffffff', fog: '#d8ecf0', nuv: '#ffffff' },
  tarde: { top: '#4a74c8', hor: '#fad29a', hs: '#fff2e0', hg: '#7a7a50', hi: 2.2, kc: '#ffdcb0', ki: 1.9, luz: '#fff6ea', fog: '#f2d2a8', nuv: '#fff0dc' },
  por: { top: '#4a4a8a', hor: '#f6a870', hs: '#fbe4d0', hg: '#6a5a50', hi: 2.1, kc: '#ffc090', ki: 1.6, luz: '#fdeee0', fog: '#d89878', nuv: '#f6b8a0', aguaK: 1.0 },
  crepusc: { top: '#2a3266', hor: '#d88a70', hs: '#f0dcd4', hg: '#504650', hi: 1.95, kc: '#f0b090', ki: 1.3, luz: '#f6e6e0', fog: '#9a6a70', nuv: '#b08890', aguaK: 1.2 },
};
let AGUA_COR = ['#5a8cc0', '#22466e'];   // [051 revisão] a água tinge com o céu no pôr do sol
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  AGUA_COR = [mixc('#5a8cc0', m(a.hor, b?.hor), 0.3 * (a.aguaK ?? 0) + (b ? 0.3 * ((b.aguaK ?? 0) - (a.aguaK ?? 0)) * k : 0)), mixc('#22466e', m(a.top, b?.top), 0.4 * (a.aguaK ?? 0))];
  const L = m(a.luz, b?.luz); SPR_ALL_MATS.forEach(mt => mt.color.set(L)); return L;
}

// ——— conferência (AUDIT, copiada de 050-mulher-unge): pessoas nomeadas no plano (_foco), inteiras, sem bloqueio, altura mínima (_alt), olhos fechados;
// [051] + sentado no chão (ch) no cálculo do topo e do rosto, e + PASSO LENTO: quem está com o passo ativo precisa andar |Δx/Δt| ≥ 0,5 m/s ———
let _cena = '', _foco = [], _alt = 0, _ora = false, _obj = null;
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
let _audAnt = null;
function auditoria(t) {
  const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep'];
  const res = { t, cena: _cena, foco: [], alt: _alt, ora: _ora, fechados: Object.entries(cards).filter(([k, c]) => c.m.visible && FECHA.includes((_pose[k] || {}).e)).map(([k]) => k), passoLento: [] };
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  const H0 = (po) => 1.8 - 0.42 * po.aj - 0.3 * po.sd - 0.66 * (po.ch || 0), F0 = (po) => 1.45 - 0.42 * po.aj - 0.3 * po.sd - 0.66 * (po.ch || 0);
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position, po = _pose[k] || { aj: 0, sd: 0, ch: 0 };
    const topo = H0(po) * s + (ELENCO[k].turbante ? 0.08 : 0), rosto = F0(po) * s;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]));
    const yTopo = proj(P.x, P.y + topo, P.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(P.x, P.y + rosto, P.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    for (const [o, oc] of vis) { if (o === k) continue; const om = oc.m, d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), opo = _pose[o] || { aj: 0, sd: 0, ch: 0 }, oQ = om.position;
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oQ.x, oQ.y + H0(opo) * os, oQ.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF });
  }
  // [046→051] passo ativo com deslocamento real: compara com o quadro anterior (mesma cena, 1/30 s antes)
  const agora = {}; for (const [k, c] of vis) { const po = _pose[k]; if (po && po.walk) agora[k] = c.m.position.x; }
  if (_audAnt && _audAnt.cena === _cena && t - _audAnt.t > 0 && t - _audAnt.t < 0.06)
    for (const k of Object.keys(agora)) if (k in _audAnt.x) { const vx = Math.abs(agora[k] - _audAnt.x[k]) / (t - _audAnt.t); if (vx < 0.5) res.passoLento.push({ k, vx: +vx.toFixed(2) }); }
  _audAnt = { t, cena: _cena, x: agora }; res.andando = agora;   // motor/audit.mjs compara r.andando entre quadros
  // [045→051] cartão dentro da caixa de um objeto sólido (pedra, árvore, cesto no chão): o pé do cartão (x, z) não pode cair dentro da caixa
  res.dentro = []; const bx = new THREE.Box3();
  for (const o of OBST) { if (!o.visible || (o.parent && !o.parent.visible)) continue; bx.setFromObject(o, true);
    for (const [k, c] of vis) { const P = c.m.position; if (P.x > bx.min.x + 0.02 && P.x < bx.max.x - 0.02 && P.z > bx.min.z + 0.02 && P.z < bx.max.z - 0.02 && P.y < bx.max.y) res.dentro.push(k); } }
  // [051 revisão] o objeto-chave do momento-título (cesta, pão): altura na tela (fração do quadro); a AUDIT exige ≥ 10%
  if (_obj) { _obj.updateMatrixWorld(true); bx.setFromObject(_obj, true); let y0 = 9, y1 = -9;
    for (const X of [bx.min.x, bx.max.x]) for (const Y of [bx.min.y, bx.max.y]) for (const Z of [bx.min.z, bx.max.z]) { const y = proj(X, Y, Z)[1]; y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    res.objChave = { nome: _obj.name || 'objeto', alt: +((Math.min(1, y1) - Math.max(-1, y0)) / 2).toFixed(3) }; }
  return res;
}

// ——— posições fixas ———
const JS = [0, 13.2];                // onde Jesus senta no platô
const FIL = [0.9, 13.0], PED = [0.78, 13.5], BOY = [-0.55, 13.5], AND = [-1.15, 13.65];
const HERO = { p1: [-0.58, -4.98], p2: [0, -4.95], p3: [0.6, -5.1] };
const CUR = [45, -21];               // onde ele cura o doente
const JR = [17.7, 0.6];              // Jesus ao pé da encosta (o povo quer fazê-lo rei)
const PZ = PICO;                     // o topo do pico
// a cestinha nas mãos do menino (centro no mundo) — mãos à altura v do desenho
function cestinhaNoMenino(v = 560, fwd = 0.2, dy = 0) { const P = naMao('menino', 300, v, dy, fwd); return P; }
// tira e devolve pão/peixe da cestinha: escala do pão i (que volta a crescer do fundo) — o pão NUNCA acaba
function cresce(obj, t, t0, dur = 0.4, base = 1) { const k = t < t0 ? 1 : ease(t, t0, t0 + dur); obj.scale.setScalar(base * Math.max(0.001, k)); }

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) c.m.visible = false;
  GLOWS.forEach(m => m.visible = false); _gi = 0;
  SOLTOS.forEach(o => o.visible = false); AGUA.visible = false;
  GRUPOS.forEach(s => s.m.visible = false); ANDAM.forEach(s => s.m.visible = false);
  C5.forEach(p => { p.scale.set(1 / CX, 1, 1); p.position.y = p.userData.y0; }); C2.forEach(f => { f.scale.set(0.21 / CX, 0.21, 0.21); f.position.y = f.userData.y0; });
  CESTAO.userData.P.forEach(p => p.scale.setScalar(1)); CESTAO.userData.F.forEach(f => f.scale.setScalar(0.2));
  CREC_P.forEach(p => p.visible = false);
  PEDRAO.forEach(o => o.visible = true);
  SPR_TILT = 0; scene.fog.near = 70; scene.fog.far = 320;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _obj = null;
  let L = ambiente(AMB.manha);
  let _lago = false; const lago = () => { _lago = true; };

  if (t < 3.66) {
    // ——— 01 · "Jesus atravessa pro outro lado do mar da Galileia": o barco cruza o lago da esquerda para a direita (câmera fixa); Jesus em pé na proa ———
    _cena = '01 barco'; _foco = ['jesus']; _alt = 0.25;
    L = ambiente(AMB.manha);
    camAt([-200.0, 1.75, 9.0], [-200.0, 1.45, 0], 40); lago();
    const bx = lerp(-201.0, -199.0, clamp(t / 3.66)), by = -0.1 + 0.035 * Math.sin(t * 2.2);
    BARCO.visible = true; BARCO.position.set(bx - 0.7, by, 0); BARCO.rotation.set(0, 0, 0.02 * Math.sin(t * 1.7));
    const yD = DECK_Y();
    pessoa('pedro', bx - 2.05, -0.15, { e: 'focus', blink: B(t, 4), look: 0.6, ...ik(-1, 200, 640), ...ik(1, 250, 700) }, L, 0, yD);
    pessoa('joao', bx - 1.3, 0.25, { e: 'alegre', blink: B(t, 5), look: 0.7, ...SOLTO }, L, 0, yD);
    pessoa('jesus', bx, 0.1, { e: 'calmo', blink: B(t, 1), look: 0.8, ...misturaPose(SOLTO, PALMA_D, ease(t, 1.3, 1.9)) }, L, 0, yD);
  } else if (t < 7.90) {
    // ——— 02 · "e vem uma multidão colada nele, geral seguindo": na beira do lago — Jesus anda (1 m/s), os discípulos ao lado e a multidão atrás, todos andando; a câmera segue mais devagar ———
    _cena = '02 multidao'; _foco = ['jesus']; _alt = 0.25;
    L = ambiente(AMB.manha);
    const xj = -6.0 + 1.0 * (t - 3.66);
    camLin(t, 3.66, 7.90, [-0.6, 2.9, -15.2], [3.4, 2.9, -15.2], [-7.2, 0.9, -22.0], [-3.2, 0.9, -22.0], 42); lago();
    pessoa('jesus', xj, -22.4, { e: 'alegre', blink: B(t, 1), look: -0.4, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('pedro', xj - 0.75, -23.3, { e: 'alegre', blink: B(t, 4), look: 0.5, ...SOLTO, ...passo(t, 6.5, 1.3) }, L);
    pessoa('joao', xj - 1.35, -21.6, { e: 'alegre', blink: B(t, 5), look: 0.5, ...SOLTO, ...passo(t, 6.5, 2.1) }, L);
    ANDAM.forEach((s, i) => { const x = xj - 2.0 - s.a * 26, z = -24.8 + s.b * (4.5 + s.a * 8); if (x > xj - 3 && z > -22.0) return; sprPoe(s, x, z, andaFr(t, s)); });
  } else if (t < 10.38) {
    // ——— 03 · "porque tinha visto ele curando gente doente": o doente, de joelhos e cansado; Jesus põe a mão na cabeça dele (luz quente atrás); ele se levanta curado, de braços erguidos ———
    _cena = '03 cura'; _foco = ['jesus', 'doente']; _alt = 0.25;
    L = ambiente(AMB.manha);
    camAt([CUR[0] + 0.15, 2.45, CUR[1] + 4.6], [CUR[0] + 0.15, 0.85, CUR[1]], 40); lago();
    const toca = ease(t, 8.35, 8.8), cura = ease(t, 9.15, 9.75), viva = ease(t, 9.75, 10.15);
    poe('doente', CUR[0] + 0.35, CUR[1] - 0.05);
    const cab = doCartao('doente', 300, 125 + 210 * (1 - cura));
    poe('jesus', CUR[0] - 0.25, CUR[1] + 0.1);
    const ida = toca * (1 - ease(t, 8.95, 9.2)), H0 = naMao('jesus', 430, 690, 0, 0.05), TOPO = cab.clone().add(V3(-0.28, 0.6, 0));
    const Pm = H0.clone().multiplyScalar((1 - ida) ** 2).add(TOPO.clone().multiplyScalar(2 * ida * (1 - ida))).add(cab.clone().multiplyScalar(ida * ida));
    pessoa('jesus', CUR[0] - 0.25, CUR[1] + 0.1, { e: 'calmo', blink: false, look: 0.8, armL: 0.3, bendL: -0.3, ...(ida > 0.02 ? maoVis('jesus', 1, Pm) : { armR: 0.3, bendR: -0.3 }) }, L);
    pessoa('doente', CUR[0] + 0.35, CUR[1] - 0.05, { e: cura > 0.3 ? 'alegre' : 'tired', blink: false, look: -0.5, ajoelhado: 1 - cura, suorTesta: 1 - cura, ...misturaPose({ ...ik(-1, 262, 600), ...ik(1, 338, 600) }, VIVA, viva) }, L);
    const gk = ease(t, 8.7, 9.3) * (1 - ease(t, 9.9, 10.38) * 0.6), G = doCartao('jesus', 300, 300);
    glow(G.x + 0.3, G.y + 0.9, G.z - 0.6, 3.2, 0.35 * gk);
  } else if (t < 11.72) {
    // ——— 04 · "ele sobe um monte": na encosta — Jesus e dois discípulos sobem em diagonal (câmera fixa, eles atravessam o quadro) ———
    _cena = '04 sobe'; _foco = ['jesus']; _alt = 0.25;
    L = ambiente(AMB.manha);
    const k = clamp((t - 10.38) / 1.34), xj = -20.7 + 1.34 * k, zj = 6.0 + 1.07 * k;
    camAt([-20.25, 1.3, 0.0], [-20.1, 2.05, 6.5], 40);
    pessoa('joao', xj - 0.45, zj + 0.95, { e: 'focus', blink: B(t, 5), look: 0.6, ...SOLTO, ...passo(t, 6.5, 2.1) }, L);
    pessoa('pedro', xj - 0.85, zj - 0.3, { e: 'focus', blink: B(t, 4), look: 0.6, ...SOLTO, ...passo(t, 6.5, 1.3) }, L);
    pessoa('jesus', xj, zj, { e: 'calmo', blink: B(t, 1), look: 0.5, ...SOLTO, ...passo(t, 6.5), lean: 4 }, L);
  } else if (t < 13.10) {
    // ——— 05 · "senta com quem tava junto": no platô, de cima — Jesus senta no chão (descida contínua) e Filipe senta ao lado ———
    _cena = '05 senta'; _foco = ['jesus', 'filipe']; _alt = 0.25;
    L = ambiente(AMB.manha);
    camMove(t, 11.72, 13.10, [0.45, 5.6, 9.0], [0.45, 5.5, 9.2], [0.45, 4.2, 13.1], [0.45, 4.2, 13.1], 48);
    const sj = ease(t, 11.78, 12.3), sf = ease(t, 12.05, 12.6);
    pessoa('jesus', JS[0], JS[1], { e: 'calmo', blink: B(t, 1), look: 0.3, chao: sj, ...misturaPose(SOLTO, JOELHOS, sj) }, L);
    pessoa('filipe', FIL[0], FIL[1], { e: 'alegre', blink: B(t, 2), look: -0.6, chao: sf, ...misturaPose(SOLTO, JOELHOS, sf) }, L);
  } else if (t < 14.45) {
    // ——— 06 · "e, quando olha": de perto, sentado — Jesus ergue os olhos e olha para longe (para a planície) ———
    _cena = '06 olha'; _foco = ['jesus']; _alt = 0.40;
    L = ambiente(AMB.manha);
    camMove(t, 13.10, 14.45, [0.1, 4.75, 15.9], [0.1, 4.75, 15.75], [0.0, 4.35, 13.2], [0.0, 4.35, 13.2], 38);
    pessoa('jesus', JS[0], JS[1], { e: 'focus', blink: false, look: lerp(0.2, -0.9, ease(t, 13.7, 14.05)), cima: 0.1, chao: 1, ...JOELHOS }, L);
  } else if (t < 15.55) {
    // ——— 07 · "e vê aquela galera chegando": o que ele vê — do alto do platô, a multidão chega andando pela beira do lago e sobe a planície ———
    _cena = '07 galera';
    L = ambiente(AMB.manha);
    camAt([1.5, 6.6, 12.3], [-6, 0.4, -10], 46); lago();
    ANDAM.forEach((s, i) => { const x = -38 + s.a * 34 + 1.25 * (t - 14.45), z = -23.5 + s.b * 18; sprPoe(s, x, z, andaFr(t, s, 7)); });
  } else if (t < 17.40) {
    // ——— 08 · "solta pro Filipe:": os dois sentados, de trás — a multidão em pé lá embaixo; Jesus se vira para Filipe e começa a falar ———
    _cena = '08 filipe'; _foco = ['jesus', 'filipe']; _alt = 0.25;
    L = ambiente(AMB.manha); lago(); grupos('pe');
    camMove(t, 15.55, 17.40, [0.45, 5.2, 18.0], [0.45, 5.15, 17.85], [0.45, 4.1, 13.0], [0.45, 4.1, 13.0], 40);
    pessoa('jesus', JS[0], JS[1], { e: fala(t, 16.75, 17.4, 'falaCalmo', 'calmo'), blink: B(t, 1), look: lerp(-0.6, 0.85, ease(t, 15.65, 16.0)), chao: 1, ...JOELHOS }, L);
    pessoa('filipe', FIL[0], FIL[1], { e: 'focus', blink: B(t, 2), look: -0.85, chao: 1, ...JOELHOS }, L);
  } else if (t < 19.95) {
    // ——— 09 · "de onde vai sair pão pra todo mundo comer?": Jesus, mais perto, pergunta; em "pão" abre a mão para a multidão lá embaixo ———
    _cena = '09 pergunta'; _foco = ['jesus']; _alt = 0.40;
    L = ambiente(AMB.manha); lago(); grupos('pe');
    camMove(t, 17.40, 19.95, [0.0, 4.85, 16.3], [0.0, 4.85, 16.2], [0.0, 4.25, 13.2], [-0.1, 4.25, 13.2], 38);
    pessoa('jesus', JS[0], JS[1], { e: fala(t, 17.4, 19.85, 'falaCalmo', 'calmo'), blink: false, look: t < 18.1 ? 0.8 : -0.7, chao: 1, ...misturaPose(SOLTO, { armR: 0.3, bendR: -0.3, ...ik(-1, 100, 520) }, ease(t, 18.1, 18.5)), palmasBaixo: ease(t, 18.1, 18.5) > 0.5 ? 'e' : undefined }, L);
  } else if (t < 21.90) {
    // ——— 10 · "mas era teste": Filipe, de perto — olha a multidão, depois as próprias mãos vazias, confuso ———
    _cena = '10 teste'; _foco = ['filipe']; _alt = 0.40;
    L = ambiente(AMB.manha); lago(); grupos('pe');
    camMove(t, 19.95, 21.90, [0.9, 4.8, 16.05], [0.9, 4.8, 16.0], [0.9, 4.2, 13.0], [1.0, 4.2, 13.0], 38);
    const m = ease(t, 20.5, 20.9);
    pessoa('filipe', FIL[0], FIL[1], { e: 'confuso', blink: B(t, 2), look: lerp(-0.7, 0.2, m), chao: 1, ...misturaPose(SOLTO, { ...ik(-1, 230, 600), ...ik(1, 370, 600), palmas: true }, m) }, L);
  } else if (t < 23.90) {
    // ——— 11 · "porque ele já sabia exatamente o que ia fazer": Jesus, de perto, sorri calmo e assente; uma luz quente cresce devagar no céu atrás dele ———
    _cena = '11 sabia'; _foco = ['jesus']; _alt = 0.40;
    L = ambiente(AMB.manha); lago(); grupos('pe');
    camMove(t, 21.90, 23.90, [-0.2, 4.5, 15.95], [-0.2, 4.5, 15.8], [0.0, 4.45, 13.2], [0.0, 4.45, 13.2], 38);
    const ac = Math.max(0, Math.sin((t - 22.0) * Math.PI / 0.5)) * (t > 22.0 && t < 22.5 ? 1 : 0);
    pessoa('jesus', JS[0], JS[1], { e: 'calmo', blink: false, look: 0.6, aceno: 14 * ac, chao: 1, ...JOELHOS }, L);
    glow(JS[0] - 0.6, 7.6, JS[1] - 4, 6, 0.32 * ease(t, 22.3, 23.3));
  } else if (t < 26.15) {
    // ——— 12 · "Filipe entra em desespero prático": Filipe se levanta de um pulo, olhos arregalados, suando, as mãos abertas diante da multidão ———
    _cena = '12 desespero'; _foco = ['filipe']; _alt = 0.40;
    L = ambiente(AMB.manha); lago(); grupos('pe');
    camMove(t, 23.90, 26.15, [0.95, 4.9, 16.6], [0.95, 4.9, 16.45], [0.92, 4.35, 13.0], [0.95, 4.35, 13.0], 40);
    const lev = ease(t, 24.1, 24.65), ab = ease(t, 24.65, 25.0);
    pessoa('filipe', FIL[0], FIL[1], { e: 'medo', blink: false, look: -0.3, chao: 1 - lev, suorTesta: ease(t, 24.6, 25.0), ...misturaPose(SOLTO, PALMAS, ab) }, L);
  } else if (t < 28.15) {
    // ——— 13 · "nem duzentos denários resolve": Filipe mostra as moedas na palma e balança a cabeça (não dá) ———
    _cena = '13 denarios'; _foco = ['filipe']; _alt = 0.40;
    L = ambiente(AMB.manha); lago(); grupos('pe');
    camMove(t, 26.15, 28.15, [0.75, 5.1, 16.3], [0.75, 5.1, 16.15], [0.9, 4.65, 13.0], [0.9, 4.65, 13.0], 38);
    const mo = ease(t, 26.2, 26.6), ng = t > 27.7 ? Math.sin((t - 27.7) * 14) * 12 * (1 - ease(t, 28.0, 28.15)) : 0;
    pessoa('filipe', FIL[0], FIL[1], { e: fala(t, 26.2, 28.1, 'falaMedo', 'medo'), blink: false, look: 0.1, suorTesta: 1, nega: ng, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, 390, 560) }, mo), moedas: mo > 0.5 ? 'd' : undefined, moedasK: 1.5, moedasSemBrilho: true }, L);
    { const G = naMao('filipe', 455, 500, 0, -0.08); glow(G.x, G.y, G.z, 0.55, 0.45 * ease(t, 26.5, 26.9)); }
  } else if (t < 30.30) {
    // ——— 14 · "cada um ia pegar só um pedacinho": Filipe tira um pedacinho mínimo de um pão e o mostra, desanimado; o vizinho olha ———
    _cena = '14 pedacinho'; _foco = ['filipe']; _alt = 0.40;
    L = ambiente(AMB.manha); lago(); grupos('pe');
    camMove(t, 28.15, 30.30, [1.1, 5.0, 17.0], [1.1, 5.0, 16.85], [1.1, 4.55, 13.0], [1.15, 4.55, 13.0], 38);
    const pin = ease(t, 28.4, 28.8), ergue = ease(t, 29.2, 29.6);
    const mD = [lerp(318, 400, ergue), lerp(580, 470, ergue)];
    pessoa('filipe', FIL[0], FIL[1], { e: fala(t, 28.2, 30.2, 'falaTriste', 'sad'), blink: false, look: 0.6, suorTesta: 1, ...ik(-1, 270, 600), ...ik(1, mD[0], mD[1]), paoMao: 'e' }, L);
    pessoa('tiago', FIL[0] + 0.62, FIL[1] - 0.45, { e: 'sad', blink: false, look: -0.6, ...SOLTO }, L);
    if (pin > 0.6) { MIGALHA.visible = true; MIGALHA.position.copy(naMao('filipe', mD[0], mD[1] - 14, 0, 0.08)); }
  } else if (t < 32.25) {
    // ——— 15 · "e o André aparece": André entra andando com o menino (câmera fixa, os dois atravessam o quadro) ———
    _cena = '15 andre'; _foco = ['andre', 'menino']; _alt = 0.25;
    L = ambiente(AMB.manha); lago(); grupos('pe');
    camAt([-2.45, 5.0, 20.3], [-2.45, 4.25, 13.6], 40);
    const k = clamp((t - 30.30) / 1.3), xa = lerp(-3.2, -2.15, k);
    const an = k < 1 ? passo(t, 6.5) : {};
    pessoa('andre', xa, 13.9, { e: 'alegre', blink: B(t, 6), look: 0.8, ...SOLTO, ...an }, L);
    pessoa('menino', xa + 0.45, 14.45, { e: 'alegre', blink: B(t, 7), look: 0.8, ...seguraCesto('menino', cestinhaNoMenino(600, 0.2), 0.2), ...(k < 1 ? passo(t, 7.5, 1) : {}) }, L);
    CESTINHA.visible = true; CESTINHA.position.copy(cestinhaNoMenino(600, 0.2)).add(V3(0, -0.045, 0)); CESTINHA.rotation.set(0, yawDe(cards.menino.m), 0);
  } else if (t < 35.30) {
    // ——— 16 · "com a informação mais humilde do mundo: tem uma pessoa aqui": André, tímido, apresenta o menino com a mão aberta; o menino ergue a cestinha ———
    _cena = '16 menino'; _foco = ['andre', 'menino']; _alt = 0.25;
    L = ambiente(AMB.manha); lago(); grupos('pe');
    camMove(t, 32.25, 35.30, [-0.95, 4.55, 18.0], [-0.95, 4.5, 17.85], [-0.95, 4.15, 13.6], [-0.85, 4.15, 13.6], 40);
    const ap = ease(t, 34.2, 34.6), er = ease(t, 34.35, 34.8);
    pessoa('andre', AND[0], AND[1], { e: fala(t, 32.3, 35.2, 'falaFeliz', 'alegre'), blink: false, look: 0.7, aceno: 6, ...misturaPose(SOLTO, PALMA_D, ap) }, L);
    poe('menino', BOY[0], BOY[1]);
    const Cc = cestinhaNoMenino(lerp(600, 520, er), 0.2);
    pessoa('menino', BOY[0], BOY[1], { e: 'alegre', blink: B(t, 7), look: -0.4, ...seguraCesto('menino', Cc, 0.2) }, L);
    CESTINHA.visible = true; CESTINHA.position.copy(Cc).add(V3(0, -0.045, 0)); CESTINHA.rotation.set(0, yawDe(cards.menino.m), 0);
  } else if (t < 38.15) {
    // ——— 17 · "cinco pães de cevada e dois peixinhos": a cestinha bem de perto, nas mãos do menino — cada pão dá um pulinho na sua vez (cinco), depois cada peixe (dois) ———
    _cena = '17 cinco e dois';
    L = ambiente(AMB.manha); lago(); grupos('pe');
    poe('menino', BOY[0], BOY[1]);
    const Cc = cestinhaNoMenino(520, 0.2);
    const alvo = Cc.clone().add(V3(0, 0.12, 0)), f = praCam(Cc);
    camMove(t, 35.30, 38.15, [alvo.x + f.x * 0.95, alvo.y + 0.62, alvo.z + f.z * 0.95], [alvo.x + f.x * 0.88, alvo.y + 0.58, alvo.z + f.z * 0.88], [alvo.x, alvo.y + 0.02, alvo.z], [alvo.x, alvo.y + 0.02, alvo.z], 40);
    pessoa('menino', BOY[0], BOY[1], { e: 'alegre', blink: false, look: 0, cima: -0.2, ...seguraCesto('menino', Cc, 0.2) }, L);
    CESTINHA.visible = true; CESTINHA.position.copy(Cc).add(V3(0, -0.045, 0)); CESTINHA.rotation.set(0, yawDe(cards.menino.m), 0);
    C5.forEach((p, i) => { const a = t - (35.40 + i * 0.24); p.position.y = p.userData.y0 + (a > 0 && a < 0.22 ? Math.sin(a / 0.22 * Math.PI) * 0.06 : 0); });
    C2.forEach((p, i) => { const a = t - (36.88 + i * 0.26); p.position.y = p.userData.y0 + (a > 0 && a < 0.24 ? Math.sin(a / 0.24 * Math.PI) * 0.06 : 0); });
  } else if (t < 39.62) {
    // ——— 18 · "só que, né, 'isso é nada'": André e Filipe dão de ombros, palmas para cima, olhando a cestinha; Jesus sentado, sereno ———
    _cena = '18 nada'; _foco = ['andre', 'filipe']; _alt = 0.25;
    L = ambiente(AMB.manha); lago(); grupos('pe');
    camMove(t, 38.15, 39.62, [-0.15, 5.2, 21.7], [-0.15, 5.15, 21.5], [-0.15, 4.2, 13.3], [-0.1, 4.2, 13.3], 40);
    const dd = ease(t, 38.3, 38.7);
    pessoa('jesus', JS[0], JS[1], { e: 'calmo', blink: false, look: -0.5, chao: 1, ...JOELHOS }, L);
    pessoa('andre', AND[0], AND[1], { e: 'confuso', blink: false, look: 0.6, ...misturaPose(SOLTO, { ...ik(-1, 180, 560), ...ik(1, 420, 560), palmas: true }, dd) }, L);
    pessoa('filipe', FIL[0], FIL[1], { e: 'confuso', blink: false, look: -0.8, ...misturaPose(SOLTO, { ...ik(-1, 180, 560), ...ik(1, 420, 560), palmas: true }, dd) }, L);
    poe('menino', BOY[0], BOY[1]); const Cc = cestinhaNoMenino(580, 0.2);
    pessoa('menino', BOY[0], BOY[1], { e: 'calmo', blink: B(t, 7), look: 0.3, ...seguraCesto('menino', Cc, 0.2) }, L);
    CESTINHA.visible = true; CESTINHA.position.copy(Cc).add(V3(0, -0.045, 0)); CESTINHA.rotation.set(0, yawDe(cards.menino.m), 0);
  } else if (t < 41.50) {
    // ——— 19 · "pra tanta gente": bem do alto, atrás do grupo — a multidão enorme, em pé, cobre a planície até o lago ———
    _cena = '19 tanta gente';
    L = ambiente(AMB.manha); lago(); grupos('pe'); SPR_TILT = 0.4;
    camMove(t, 39.62, 41.50, [-2.0, 10.5, 22.5], [-2.0, 12.0, 23.5], [-1.0, 0, -7], [-1.0, 0, -8], 48);
    for (const [k, x, z, ch] of [['jesus', JS[0], JS[1], 1], ['filipe', FIL[0], FIL[1], 0], ['andre', AND[0], AND[1], 0], ['pedro', 2.2, 12.6, 1], ['joao', 3.0, 13.0, 1]]) pessoa(k, x, z, { e: 'calmo', blink: false, look: 0, chao: ch, ...(ch ? JOELHOS : SOLTO) }, L);
    poe('menino', BOY[0], BOY[1]); const Cc = cestinhaNoMenino(580, 0.2);
    pessoa('menino', BOY[0], BOY[1], { e: 'calmo', blink: false, look: 0, ...seguraCesto('menino', Cc, 0.2) }, L);
    CESTINHA.visible = true; CESTINHA.position.copy(Cc).add(V3(0, -0.045, 0)); CESTINHA.rotation.set(0, yawDe(cards.menino.m), 0);
  } else if (t < 43.65) {
    // ——— 20 · "Jesus manda todo mundo sentar na grama": Jesus se levanta e abre os braços, palmas para baixo; em "sentar" a multidão senta em onda, lá embaixo ———
    L = ambiente(AMB.manha); lago(); grupos('senta', t, 42.84, [0, 2]);
    if (t < 42.80) {
      _cena = '20 sentar'; _foco = ['jesus']; _alt = 0.25;
      camMove(t, 41.50, 42.80, [0.5, 5.5, 17.6], [0.5, 5.55, 17.75], [0, 3.6, 5], [0, 3.57, 4.7], 40);
      const lev = ease(t, 41.55, 42.1), ge = ease(t, 42.25, 42.7);
      pessoa('jesus', JS[0], JS[1], { e: fala(t, 42.3, 42.8, 'falaCalmo', 'calmo'), blink: false, look: 0, chao: 1 - lev, ...misturaPose(SOLTO, SENTEM, ge) }, L);
    } else {
      // ——— 20b · "sentar na grama" (contraplano): da beira oeste do campo, a ~5 m dos primeiros — as rodas sentam em onda ———
      _cena = '20b povo senta';
      camAt([-35.2, 1.5, -7.0], [-28, 0.7, -7.0], 40);
    }
  } else if (t < 46.50) {
    // ——— 21 · "e eram quase cinco mil só de homens": de cima — os grupos sentados na grama, em rodas, enchem a planície; a câmera sobe e mostra cada vez mais ———
    _cena = '21 cinco mil';
    L = ambiente(AMB.manha, AMB.tarde, 0.2); lago(); grupos('sit'); SPR_TILT = 0.85;
    camMove(t, 43.65, 46.50, [-1, 12, 6.5], [-1, 26, 11], [-1, 0, -14], [-1, 0, -14], 52);
  } else if (t < 47.70) {
    // ——— 22 · "e aí ele pega o pão": Jesus, em pé, tira um pão da cestinha que o menino ergue — e um pão novo cresce no lugar ———
    _cena = '22 pega'; _foco = t < 47.2 ? ['jesus', 'menino'] : []; _alt = 0.40;
    L = ambiente(AMB.manha, AMB.tarde, 0.2); lago(); grupos('sit');
    camAt([-0.2, 4.85, 17.35], [-0.2, 4.35, 13.3], 40);
    poe('menino', BOY[0], BOY[1]); const Cc = cestinhaNoMenino(470, 0.22);
    { const z = ease(t, 47.2, 47.7); if (z > 0) { const f = praCam(Cc), Cp = [Cc.x + f.x * 1.05, Cc.y + 0.58, Cc.z + f.z * 1.05];
        camAt([lerp(-0.2, Cp[0], z), lerp(4.85, Cp[1], z), lerp(17.35, Cp[2], z)], [lerp(-0.2, Cc.x, z), lerp(4.35, Cc.y + 0.03, z), lerp(13.3, Cc.z, z)], lerp(40, 34, z)); }
      if (t >= 47.35) _obj = CESTINHA; }
    CESTINHA.visible = true; CESTINHA.position.copy(Cc).add(V3(0, -0.045, 0)); CESTINHA.rotation.set(0, yawDe(cards.menino.m), 0); CESTINHA.updateMatrixWorld(true);
    const P0 = C5[4].getWorldPosition(V3(0, 0, 0)), chega = ease(t, 46.55, 47.0), sobe = ease(t, 47.25, 47.6);
    poe('jesus', JS[0], JS[1]);
    const Pm = P0.clone().lerp(naMao('jesus', 270, 560, 0, 0.12), sobe);
    const alvo = misturaPose(SOLTO, maoVis('jesus', -1, Pm), chega);
    pessoa('jesus', JS[0], JS[1], { e: 'calmo', blink: false, look: -0.6, ...alvo }, L);
    pessoa('menino', BOY[0], BOY[1], { e: 'alegre', blink: false, look: 0.6, cima: 0.2, ...seguraCesto('menino', Cc, 0.2) }, L);
    if (t > 47.05) { PAO_MAO.visible = true; PAO_MAO.position.copy(Pm).add(V3(0, -0.02, 0)); PAO_MAO.scale.setScalar(1.1); cresce(C5[4], t, 47.25, 0.45, 1); C5[4].scale.x /= CX;
      const g = ease(t, 47.25, 47.45) * (1 - 0.4 * ease(t, 47.55, 47.7)), Pn = C5[4].getWorldPosition(V3(0, 0, 0)).addScaledVector(praCam(Cc), -0.06).add(V3(0, 0.02, 0)); glow(Pn.x, Pn.y, Pn.z, 0.3, 0.7 * g); }
  } else if (t < 48.95) {
    // ——— 23 · "agradece": Jesus ergue o pão com as duas mãos e olha para o céu; uma luz quente se abre no céu, atrás dele ———
    _cena = '23 agradece'; _foco = ['jesus']; _alt = 0.40;
    L = ambiente(AMB.manha, AMB.tarde, 0.2);
    camMove(t, 47.70, 48.95, [0.35, 3.95, 16.6], [0.35, 3.95, 16.45], [0.0, 5.0, 13.2], [0.0, 5.05, 13.2], 42);
    const er = ease(t, 47.75, 48.2), v = lerp(600, 500, er);
    pessoa('jesus', JS[0], JS[1], { e: 'serenoSorri', blink: false, look: 0, cima: 0.4 * ease(t, 47.8, 48.1), ...ik(-1, 262, v), ...ik(1, 338, v) }, L);
    PAO_MAO.visible = true; PAO_MAO.position.copy(naMao('jesus', 300, v - 30, 0, 0.1)); PAO_MAO.scale.setScalar(1.25);
    glow(JS[0] - 0.4, 9.2, JS[1] - 5, 9, 0.45 * ease(t, 47.95, 48.6));
  } else if (t < 50.30) {
    // ——— 24 · "e começa a distribuir": de perto — as mãos de Jesus partem o pão em dois, aos poucos, e põem as metades no cesto que Pedro segura ———
    _cena = '24 parte'; _foco = ['jesus', 'pedro']; _alt = 0.25; _obj = CESTAO;
    L = ambiente(AMB.manha, AMB.tarde, 0.25); lago(); grupos('sit');
    camMove(t, 48.95, 50.30, [0.45, 4.65, 16.9], [0.45, 4.65, 16.85], [0.45, 4.4, 13.3], [0.45, 4.4, 13.3], 50);
    poe('pedro', PED[0], PED[1]); poe('jesus', JS[0], JS[1]);
    const Ck = naMao('pedro', 300, 600, 0, 0.3).add(V3(-0.08, -0.13, 0));
    CESTAO.visible = true; CESTAO.position.copy(Ck); CESTAO.rotation.set(0, 0.4, 0);
    pessoa('pedro', PED[0], PED[1], { e: 'alegre', blink: false, look: -0.7, ...seguraCesto('pedro', Ck, 0.22, 0, 0.2) }, L);
    const pa = ease(t, 49.0, 49.55), leva = ease(t, 49.65, 50.05);
    const dx = lerp(22, 80, pa), vy = 590;
    const dentro = Ck.clone().add(V3(0, 0.3, 0)), [ud, vd] = noDesenho('jesus', dentro);
    const mD = [lerp(300 + dx, ud, leva), lerp(vy, vd, leva)];
    pessoa('jesus', JS[0], JS[1], { e: 'calmo', blink: false, look: 0.3, ...ik(-1, 300 - dx, vy), ...ik(1, mD[0], mD[1]) }, L);
    MEIO_E.visible = MEIO_D.visible = true;
    MEIO_E.position.copy(naMao('jesus', 300 - dx + 6, vy - 26, 0, 0.12)); MEIO_E.rotation.set(0, yawDe(cards.jesus.m) - 0.5 * pa, 0.35 * pa);
    if (t < 50.1) { MEIO_D.position.copy(naMao('jesus', mD[0] - 6, mD[1] - 26, 0, 0.12)); MEIO_D.rotation.set(0, yawDe(cards.jesus.m) + 0.5 * pa, -0.35 * pa); }
    else { MEIO_D.position.copy(Ck).add(V3(0.02, 0.31, 0.02)); MEIO_D.rotation.set(0.4, 0.3, -0.2); }
  } else if (t < 51.62) {
    // ——— 25 · "faz o mesmo com os peixes": Jesus tira um peixe da cestinha do menino e o põe no cesto de Pedro; um peixe novo cresce na cestinha ———
    _cena = '25 peixes'; _foco = ['jesus', 'menino', 'pedro']; _alt = 0.25; _obj = CESTAO;
    L = ambiente(AMB.manha, AMB.tarde, 0.25); lago(); grupos('sit');
    camMove(t, 50.30, 51.62, [0.15, 5.0, 19.4], [0.15, 5.0, 19.25], [0.15, 4.4, 13.3], [0.1, 4.4, 13.3], 40);
    poe('menino', BOY[0], BOY[1]); poe('pedro', PED[0], PED[1]); poe('jesus', JS[0], JS[1]);
    const Cc = cestinhaNoMenino(470, 0.22);
    CESTINHA.visible = true; CESTINHA.position.copy(Cc).add(V3(0, -0.045, 0)); CESTINHA.rotation.set(0, yawDe(cards.menino.m), 0); CESTINHA.updateMatrixWorld(true);
    const Ck = naMao('pedro', 300, 600, 0, 0.3).add(V3(-0.08, -0.13, 0));
    CESTAO.visible = true; CESTAO.position.copy(Ck); CESTAO.rotation.set(0, 0.4, 0);
    const F0 = C2[0].getWorldPosition(V3(0, 0, 0)), D1 = Ck.clone().add(V3(0, 0.34, 0)), MEIO = naMao('jesus', 300, 520, 0, 0.16);
    const a = ease(t, 50.35, 50.7), b = ease(t, 50.85, 51.15), c = ease(t, 51.15, 51.45);
    const P = b < 1 ? F0.clone().lerp(MEIO, b) : MEIO.clone().lerp(D1, c);
    const alvoE = maoVis('jesus', -1, t < 50.8 ? F0 : P);
    pessoa('jesus', JS[0], JS[1], { e: 'alegre', blink: false, look: t < 51.0 ? -0.6 : 0.6, ...misturaPose(SOLTO, alvoE, a), armR: 0.3, bendR: -0.3 }, L);
    pessoa('menino', BOY[0], BOY[1], { e: 'alegre', blink: false, look: 0.6, cima: 0.2, ...seguraCesto('menino', Cc, 0.2) }, L);
    pessoa('pedro', PED[0], PED[1], { e: 'alegre', blink: false, look: -0.7, ...seguraCesto('pedro', Ck, 0.22, 0, 0.2) }, L);
    if (t > 50.75) { PEIXE_MAO.visible = true; PEIXE_MAO.position.copy(P); PEIXE_MAO.rotation.set(0, yawDe(cards.jesus.m), 0.2); cresce(C2[0], t, 50.95, 0.45, 0.21); C2[0].scale.x /= CX; if (t > 51.45) PEIXE_MAO.rotation.set(Math.PI / 2, 0, 0.6); }
  } else if (t < 53.62) {
    // ——— 26 · "e não acaba": a roda sentada — p1 tira um pão do cesto e passa o cesto para p2 (mão em mão); em close, p2 tira outro pão e um pão novo SOBE no cesto ———
    L = ambiente(AMB.tarde); lago(); grupos('sit'); SPR_TILT = 0.3;
    const hand = k => { const [x, z] = HERO[k]; poe(k, x, z); return naMao(k, 300, 520, 330, 0.25).add(V3(0, -0.06, 0)); };
    const close = t >= 52.45;
    if (!close) camAt([-0.29, 1.6, -0.86], [-0.29, 0.65, -5.0], 36);
    else { _cena = '26b cesto'; }
    const Hp = { p1: hand('p1'), p2: hand('p2') };
    const Ck = t < 51.95 ? Hp.p1 : t < 52.2 ? Hp.p1.clone().lerp(Hp.p2, ease(t, 51.95, 52.2)) : Hp.p2;
    if (close) { const f = V3(-0.3, 0, -1.05).sub(V3(Hp.p2.x, 0, Hp.p2.z)).normalize(); camAt([Ck.x + f.x * 0.95, Ck.y + 0.62, Ck.z + f.z * 0.95], [Ck.x, Ck.y + 0.2, Ck.z], 34); }
    else { _cena = '26 nao acaba'; _foco = ['p1', 'p2']; _alt = 0.40; }
    _obj = CESTAO;
    CESTAO.visible = true; CESTAO.position.copy(Ck); CESTAO.rotation.set(0, 0.2, 0); CESTAO.updateMatrixWorld(true);
    // quem tira (ta = início da mão no cesto), qual pão sai (i) e quando o novo começa a crescer (tg)
    const seq = [['p1', 51.64, 0, 51.86], ['p2', 52.52, 1, 52.78]];
    seq.forEach(([k, ta, ip, tg], i) => { const [x, z] = HERO[k];
      const tem = k === 'p1' ? t < 52.2 : t > 51.93;
      const pa = CESTAO.userData.P[ip], P0 = pa.getWorldPosition(V3(0, 0, 0));
      const entra = ease(t, ta, ta + 0.14), sai = ease(t, tg - 0.06, tg + 0.2), ja = t > tg - 0.06;
      // o pão novo: cresce de 0 a 1,3 em 0,5 s e assenta em 1
      if (t > tg) { const g = ease(t, tg, tg + 0.5); pa.scale.setScalar(Math.max(0.001, g < 1 ? 1.3 * g : 1.3 - 0.3 * ease(t, tg + 0.5, tg + 0.8)));
        if (k === 'p2') { const B = P0.clone().addScaledVector(praCam(P0), -0.07).add(V3(0, 0.03, 0)); glow(B.x, B.y, B.z, 0.38, 0.75 * Math.sin(Math.PI * clamp((t - tg) / 0.8))); } }
      let pose = SOLTO;
      if (tem) { const sg = seguraCesto(k, Ck, 0.22, 330, 0.2); const Pmao = P0.clone().lerp(naMao(k, 380, 560, 330, 0.14), sai);
        pose = (entra > 0 && t < tg + 0.3) ? { ...sg, ...maoVis(k, 1, entra < 1 ? Pmao.clone().lerp(P0, entra) : Pmao, 330) } : sg;
        if (ja && t < tg + 0.3) { PAO_MAO.visible = true; PAO_MAO.position.copy(Pmao); PAO_MAO.scale.setScalar(1.15); }
        if (close && k === 'p2' && t > ta && t < 53.62) {   // no close a mão do cartão fica atrás do cesto: a mão 3D aparece descendo, pega o pão e sobe com ele
          const f = praCam(P0), cima = P0.clone().add(V3(0, 0.2, 0)).addScaledVector(f, 0.06), sobe = ease(t, tg - 0.04, tg + 0.4);
          const Pm3 = t < tg - 0.04 ? cima.clone().lerp(P0.clone().add(V3(0, 0.06, 0)).addScaledVector(f, 0.02), ease(t, ta, ta + 0.2)) : P0.clone().add(V3(0, 0.06, 0)).addScaledVector(f, 0.02).lerp(cima, sobe);
          MAO3D.visible = true; MAO3D.position.copy(Pm3); MAO3D.rotation.set(0, Math.atan2(f.x, f.z), 0);
          if (t > tg - 0.04) { PAO_MAO.visible = true; PAO_MAO.position.copy(Pm3).add(V3(0, -0.06, 0)); PAO_MAO.scale.setScalar(1.15); } } }
      if (!tem) pose = { ...ik(-1, 262, 620), ...ik(1, 338, 600) };
      const comPao = (ja && !tem) || (tem && t > tg + 0.3);
      pessoa(k, x, z, { e: 'alegre', blink: B(t, 40 + i), look: tem ? 0.2 : 0.6, chao: 1, ...pose, ...(t > tg + 0.3 && tem ? { ...ik(1, 380, 560) } : {}), paoMao: comPao ? 'd' : undefined }, L);
    });
  } else if (t < 55.18) {
    // ——— 27 · "todo mundo come quanto quer": de perto — os dois comem o pão, levando à boca, felizes; atrás todos comem ———
    _cena = '27 come'; _foco = ['p2', 'p3']; _alt = 0.25;
    L = ambiente(AMB.tarde); lago(); grupos('come'); SPR_TILT = 0.2;
    camMove(t, 53.62, 55.18, [0.32, 1.75, -0.6], [0.32, 1.72, -0.75], [0.32, 0.65, -5.05], [0.4, 0.65, -5.05], 40);
    for (const [k, i] of [['p2', 0], ['p3', 1]]) { const [x, z] = HERO[k]; const m = 0.5 + 0.5 * Math.sin((t - 53.62) * 4.2 + i * 2.2);
      pessoa(k, x, z, { e: 'alegre', blink: B(t, 41 + i), look: i ? -0.4 : 0.4, chao: 1, ...ik(-1, 250, 650), ...ik(1, lerp(380, 335, m), lerp(560, 300, m)), paoMao: 'd' }, L); }
  } else if (t < 56.85) {
    // ——— 28 · "quando geral já tá satisfeito": a roda sentada, mãos na barriga, sorrindo; os grupos em volta também ———
    _cena = '28 satisfeito'; _foco = ['p1', 'p2', 'p3']; _alt = 0.25;
    L = ambiente(AMB.tarde); lago(); grupos('feliz'); SPR_TILT = 0.3;
    camMove(t, 55.18, 56.85, [0, 2.35, -1.12], [0, 2.35, -1.12], [0, 0.6, -5.05], [0, 0.6, -5.05], 50);
    ['p1', 'p2', 'p3'].forEach((k, i) => { const [x, z] = HERO[k]; const bm = ease(t, 55.3 + i * 0.12, 55.7 + i * 0.12);
      pessoa(k, x, z, { e: 'alegre', blink: B(t, 41 + i), look: (i - 1) * 0.5, chao: 1, lean: -4 * bm, ...misturaPose({ ...ik(-1, 250, 650), ...ik(1, 350, 650) }, BARRIGA, bm) }, L); });
  } else if (t < 58.55) {
    // ——— 29 · "ele ainda fala 'recolhe as sobras'": no platô — Jesus fala com Pedro, que segura um cesto vazio, e aponta a grama com a mão aberta ———
    _cena = '29 recolhe'; _foco = ['jesus', 'pedro']; _alt = 0.25;
    L = ambiente(AMB.tarde); lago(); grupos('feliz');
    camMove(t, 56.85, 58.55, [0.4, 5.05, 18.0], [0.4, 5.0, 17.85], [0.4, 4.3, 13.3], [0.4, 4.3, 13.3], 40);
    poe('pedro', PED[0], PED[1]); const Ck = naMao('pedro', 300, 640, 0, 0.28).add(V3(0, -0.13, 0));
    CREC.visible = true; CREC.position.copy(Ck);
    pessoa('pedro', PED[0], PED[1], { e: 'focus', blink: false, look: -0.7, ...seguraCesto('pedro', Ck, 0.22, 0, 0.2) }, L);
    pessoa('jesus', JS[0], JS[1], { e: fala(t, 56.9, 58.5, 'falaCalmo', 'calmo'), blink: false, look: 0.8, ...misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, 470, 680), palmas: 'd' }, ease(t, 57.0, 57.4)) }, L);
  } else if (t < 60.45) {
    // ——— 30 · "pra nada se perder": na roda — Pedro passa com o cesto; o homem sentado pega o pedaço da grama e põe no cesto ———
    _cena = '30 sobras'; _foco = ['pedro', 'p3']; _alt = 0.25;
    L = ambiente(AMB.tarde); lago(); grupos('feliz'); SPR_TILT = 0.2;
    camMove(t, 58.55, 60.45, [1.3, 2.45, -0.1], [1.3, 2.45, -0.1], [1.12, 0.55, -4.95], [1.12, 0.55, -4.95], 40);
    const PX = [1.45, -4.7]; poe('pedro', ...PX); poe('p3', ...HERO.p3);
    const Ck = naMao('pedro', 300, 680, 0, 0.3).add(V3(-0.12, -0.2, 0));
    CREC.visible = true; CREC.position.copy(Ck); const nivel = t > 59.75 ? 2 : 1; CREC_P.forEach((p, i) => p.visible = i < nivel);
    pessoa('pedro', ...PX, { e: 'alegre', blink: false, look: -0.6, ...seguraCesto('pedro', Ck, 0.22, 0, 0.2) }, L);
    const G = V3(HERO.p3[0] - 0.05, hgt(...HERO.p3) + 0.03, HERO.p3[1] + 0.42), D = Ck.clone().add(V3(0, 0.3, 0));
    const desce = ease(t, 58.65, 59.05), pega = ease(t, 59.15, 59.6);
    const P = G.clone().lerp(D, pega);
    const alvo = misturaPose({ ...ik(-1, 262, 640), ...ik(1, 350, 640) }, { ...ik(-1, 262, 640), ...maoVis('p3', 1, t < 59.1 ? G : P, 330) }, desce * (1 - ease(t, 59.75, 60.1)));
    pessoa('p3', ...HERO.p3, { e: 'alegre', blink: false, look: 0.6, chao: 1, ...alvo }, L);
    SOBRAS[0].visible = t < 59.72; SOBRAS[0].position.copy(t < 59.12 ? G : P); SOBRAS[0].rotation.set(0.2, 1.2, 0.1);
    SOBRAS[1].visible = true; SOBRAS[1].position.set(HERO.p1[0] + 0.3, hgt(...HERO.p1) + 0.03, HERO.p1[1] + 0.45); SOBRAS[1].rotation.set(0, 2, 0.15);
    poe('p1', ...HERO.p1); pessoa('p1', ...HERO.p1, { e: 'alegre', blink: B(t, 41), look: 0.5, chao: 1, ...BARRIGA }, L);
  } else if (t < 61.40) {
    // ——— 31 · "e juntam doze cestos": Pedro se ajoelha e pousa o último cesto ao lado dos outros, na grama ———
    _cena = '31 juntam'; _foco = ['pedro']; _alt = 0.25;
    L = ambiente(AMB.tarde); grupos('feliz'); SPR_TILT = 0.3;
    camMove(t, 60.45, 61.40, [10.9, 2.35, 3.4], [10.9, 2.3, 3.25], [10.25, 0.5, -0.8], [10.25, 0.5, -0.8], 42);
    CESTOS12.forEach(c => c.visible = true);
    const aj = ease(t, 60.5, 61.0), G0 = V3(...[GRADE[3][0], hgt(GRADE[3][0], GRADE[3][1]), GRADE[3][1]]);
    const PX = [GRADE[3][0] + 0.25, GRADE[3][1] - 0.55]; poe('pedro', ...PX);
    const Ck = G0.clone().add(V3(0, lerp(0.55, 0, aj), 0)); CESTOS12[3].position.copy(Ck);
    const solta = ease(t, 61.05, 61.3);
    pessoa('pedro', ...PX, { e: 'alegre', blink: false, look: -0.3, ajoelhado: aj, ...misturaPose(seguraCesto('pedro', Ck, 0.22, 210 * aj, 0.22), { ...ik(-1, 262, 640), ...ik(1, 338, 640) }, solta) }, L);
  } else if (t < 63.40) {
    // ——— 32 · "doze cestos cheios": do alto — os doze cestos cheios em três fileiras de quatro; Pedro e João ao lado ———
    _cena = '32 doze'; _foco = ['pedro']; _alt = 0.12;
    L = ambiente(AMB.tarde); grupos('feliz'); SPR_TILT = 0.4;
    camMove(t, 61.40, 63.40, [9.3, 4.3, 5.7], [9.3, 4.45, 5.9], [9.3, 0.25, -1.3], [9.3, 0.25, -1.3], 46);
    CESTOS12.forEach(c => c.visible = true);
    pessoa('pedro', 9.7, -3.05, { e: 'alegre', blink: B(t, 4), look: 0.2, ajoelhado: 1, ...SOLTO }, L);
  } else if (t < 64.90) {
    // ——— 33 · "do que sobrou daqueles cinco pães": o menino, na frente dos doze cestos, ergue a sua cestinha — ainda com os cinco pães e os dois peixes ———
    _cena = '33 cinco paes'; _foco = ['menino']; _alt = 0.40;
    L = ambiente(AMB.tarde); grupos('feliz');
    camMove(t, 63.40, 64.90, [8.18, 1.25, 3.05], [8.18, 1.25, 3.05], [8.25, 0.72, -0.8], [8.25, 0.72, -0.8], 40);
    CESTOS12.forEach(c => c.visible = true);
    const MB = [8.25, 0.65]; poe('menino', ...MB);
    const er = ease(t, 63.5, 63.95), Cc = cestinhaNoMenino(lerp(600, 470, er), 0.22);
    pessoa('menino', ...MB, { e: 'alegre', blink: false, look: 0, cima: 0.1, ...seguraCesto('menino', Cc, 0.2) }, L);
    CESTINHA.visible = true; CESTINHA.position.copy(Cc).add(V3(0, -0.045, 0)); CESTINHA.rotation.set(0, yawDe(cards.menino.m), 0);
  } else if (t < 66.90) {
    // ——— 34 · "a multidão fica em choque": a roda sentada, boquiaberta; em volta, todos de boca aberta ———
    _cena = '34 choque'; _foco = ['p1', 'p2', 'p3']; _alt = 0.25;
    L = ambiente(AMB.tarde); lago(); grupos('choque'); SPR_TILT = 0.3;
    camMove(t, 64.90, 66.90, [0, 2.35, -1.05], [0, 2.3, -1.12], [0, 0.6, -5.05], [0, 0.6, -5.05], 50);
    ['p1', 'p2', 'p3'].forEach((k, i) => { const [x, z] = HERO[k];
      pessoa(k, x, z, { e: t > 65.75 + i * 0.06 ? 'choque' : 'alegre', blink: false, look: 0.2 * (i - 1), chao: 1, ...misturaPose({ ...ik(-1, 250, 650), ...ik(1, 350, 650) }, { ...ik(-1, 262, 470), ...ik(1, 338, 470) }, ease(t, 65.8 + i * 0.06, 66.1 + i * 0.06)) }, L); });
  } else if (t < 68.80) {
    // ——— 35 · "dizendo 'é o profeta mesmo'": eles se levantam e erguem os braços, falando todos juntos; em volta, o povo se levanta também ———
    _cena = '35 profeta'; _foco = ['p1', 'p2', 'p3']; _alt = 0.25;
    L = ambiente(AMB.tarde); lago(); grupos('levanta', t, 66.95); SPR_TILT = 0.3;
    camMove(t, 66.90, 68.80, [0, 2.0, -0.95], [0, 2.0, -0.95], [0, 0.9, -5.05], [0, 0.9, -5.05], 52);
    ['p1', 'p2', 'p3'].forEach((k, i) => { const [x, z] = HERO[k], lev = ease(t, 66.95 + i * 0.1, 67.5 + i * 0.1), br = ease(t, 67.35 + i * 0.1, 67.75 + i * 0.1);
      pessoa(k, x, z, { e: fala(t, 66.96, 68.7, 'falaSurpreso', 'surprised'), blink: false, look: 0.3 * (i - 1), chao: 1 - lev, ...misturaPose({ ...ik(-1, 262, 470), ...ik(1, 338, 470) }, VIVA, br) }, L); });
  } else if (t < 70.45) {
    // ——— 36 · "só que Jesus percebe": Jesus, de perto, ao pé da encosta — olha para o lado, sério ———
    _cena = '36 percebe'; _foco = ['jesus']; _alt = 0.40;
    L = ambiente(AMB.tarde);
    camMove(t, 68.80, 70.45, [17.25, 1.65, -2.6], [17.25, 1.65, -2.45], [17.7, 1.4, JR[1]], [17.7, 1.4, JR[1]], 38);
    pessoa('jesus', ...JR, { e: 'firme', blink: false, look: lerp(0.1, -0.9, ease(t, 69.45, 69.8)), ...SOLTO }, L);
  } else if (t < 72.40) {
    // ——— 37 · "querendo pegar ele à força pra fazer rei": três homens vêm andando até ele, braços estendidos; o de trás ergue uma coroa; Jesus faz "não" com a palma ———
    _cena = '37 rei'; _foco = ['jesus']; _alt = 0.25;
    L = ambiente(AMB.tarde);
    camAt([16.42, 1.6, -6.3], [16.42, 1.0, 1.0], 50);
    const k = clamp((t - 70.45) / 1.7);
    // (a câmera olha para +z: na tela, +x fica à ESQUERDA — Jesus está à esquerda dos homens; "na direção de Jesus" = u menor no desenho)
    // os três já começam inteiros no quadro; p5 (a coroa) vem na frente, sem ninguém entre a coroa e a câmera, e para a ~1 m de Jesus
    const H = [['p5', 15.3, 0.0], ['p4', 15.7, 1.0], ['p1', 15.0, 1.8]];
    H.forEach(([kk, x0, z], i) => { const x = x0 + 1.3 * k, est = ease(t, 70.7 + i * 0.1, 71.1 + i * 0.1), kc = ease(t, 71.6, 72.05);
      // a coroa à frente do peito, apontando para Jesus (u menor = lado de Jesus nesta câmera); a mão esquerda segura a coroa no mesmo alvo; nada acima de v 330
      const pose = kk === 'p5' ? misturaPose(SOLTO, { ...ik(-1, lerp(200, 120, kc), lerp(560, 430, kc)), ...ik(1, 330, 560) }, ease(t, 70.5, 70.8)) : misturaPose(SOLTO, { ...ik(-1, 120, 500), ...ik(1, 220, 520) }, est);
      pessoa(kk, x, z, { e: 'surprised', blink: false, look: -0.8, ...pose, ...(k < 1 ? passo(t, 7.5, i * 1.7) : {}) }, L);
      if (kk === 'p5') { const tp = naMao('p5', lerp(200, 120, kc), lerp(560, 430, kc), 0, 0.08); COROA.visible = true; COROA.position.copy(tp); COROA.rotation.set(0.25, 0, 0.35); COROA.scale.setScalar(2.0); } });
    pessoa('jesus', ...JR, { e: 'sad', blink: false, look: -0.8, ...misturaPose(SOLTO, NAO, ease(t, 71.2, 71.6)) }, L);
  } else if (t < 74.05) {
    // ——— 38 · "e some pro monte sozinho": câmera fixa — Jesus vai embora andando e some atrás das pedras grandes, a caminho do monte ———
    _cena = '38 some'; _foco = t < 73.2 ? ['jesus'] : []; _alt = 0.25;
    L = ambiente(AMB.tarde, AMB.por, 0.3);
    camAt([18.9, 1.55, -7.0], [19.2, 1.2, 0.6], 42);
    const x = 18.1 + 1.3 * (t - 72.40);
    if (x < 19.9) pessoa('jesus', x, JR[1], { e: 'sad', blink: false, look: 0.7, ...SOLTO, ...passo(t, 6.5) }, L);
  } else if (t < 77.95) {
    // ——— 39 · "como quem diz: vocês não entenderam o peso disso tudo": sozinho no alto do pico, ao entardecer — ele olha a planície lá embaixo, triste e sereno ———
    _cena = '39 sozinho'; _foco = ['jesus']; _alt = 0.40;
    L = ambiente(AMB.crepusc); lago(); grupos('pe');
    const u = V3(PZ[0], 0, PZ[1]).normalize();
    const C0 = [PZ[0] + u.x * 3.4, hgt(...PZ) + 1.75, PZ[1] + u.z * 3.4], C1 = [PZ[0] + u.x * 3.1, hgt(...PZ) + 1.75, PZ[1] + u.z * 3.1];
    camMove(t, 74.05, 77.95, C0, C1, [PZ[0], hgt(...PZ) + 1.15, PZ[1]], [PZ[0], hgt(...PZ) + 1.2, PZ[1]], 40);
    const ac = ease(t, 76.4, 76.9);
    pessoa('jesus', PZ[0], PZ[1], { e: 'sad', blink: B(t, 1), look: lerp(-0.4, 0.2, ease(t, 75.0, 75.6)), aceno: 10 * ac, ...SOLTO }, L);
  } else if (t < 80.10) {
    // ——— 40 · "no fim, fica aquela sensação estranha de abundância": ao pôr do sol — os doze cestos cheios na grama; o povo sentado, quieto ———
    _cena = '40 abundancia';
    L = ambiente(AMB.por); lago(); grupos('sit'); SPR_TILT = 0.4;
    camMove(t, 77.95, 80.10, [9.05, 4.4, 5.2], [9.05, 4.2, 4.6], [9.05, 0.3, -1.25], [9.05, 0.3, -1.25], 46);
    CESTOS12.forEach(c => c.visible = true);
  } else if (t < 82.30) {
    // ——— 41 · "e silêncio": o menino, sentado ao lado dos cestos com a cestinha no colo, olha tudo em silêncio ———
    _cena = '41 silencio'; _foco = ['menino']; _alt = 0.25;
    L = ambiente(AMB.por); grupos('sit'); SPR_TILT = 0.2;
    camMove(t, 80.10, 82.30, [6.84, 1.5, 2.5], [6.84, 1.49, 2.5], [6.86, 0.45, -1.3], [6.95, 0.45, -1.3], 40);
    CESTOS12.forEach(c => c.visible = true);
    const MB = [6.85, -1.25]; poe('menino', ...MB);
    const Cc = naMao('menino', 300, 560, 330, 0.22).add(V3(0, -0.06, 0));
    pessoa('menino', ...MB, { e: 'calmo', blink: B(t, 7), look: lerp(0.3, 0.8, ease(t, 80.6, 81.2)), chao: 1, ...seguraCesto('menino', Cc, 0.2, 330) }, L);
    CESTINHA.visible = true; CESTINHA.position.copy(Cc).add(V3(0, -0.045, 0)); CESTINHA.rotation.set(0, yawDe(cards.menino.m), 0);
  } else if (t < 84.90) {
    // ——— 42 · "como se o milagre tivesse sido gigante": a câmera sobe bem alto — a planície cheia de gente, os cestos, o lago dourado ———
    _cena = '42 gigante';
    L = ambiente(AMB.por); lago(); grupos('sit'); SPR_TILT = 0.8;
    camMove(t, 82.30, 84.90, [8.5, 6, 7], [6, 26, 18], [6, 0, -3], [2, 0, -12], 46, 54);
    CESTOS12.forEach(c => c.visible = true);
  } else {
    // ——— 43 · "mas o coração do assunto fosse bem mais fundo": no alto do pico, Jesus de joelhos ora; uma luz quente desce do céu atrás dele; em "coração" um brilho suave no peito ———
    _cena = '43 coracao'; _foco = ['jesus']; _alt = 0.40; _ora = true;
    L = ambiente(AMB.crepusc); lago();
    const u = V3(PZ[0], 0, PZ[1]).normalize(), y0 = hgt(...PZ);
    const a = 0.6, d3 = V3(u.x * Math.cos(a) - u.z * Math.sin(a), 0, u.x * Math.sin(a) + u.z * Math.cos(a));   // 3/4: 34° fora do eixo
    camMove(t, 84.90, DUR, [PZ[0] + d3.x * 2.7, y0 + 1.3, PZ[1] + d3.z * 2.7], [PZ[0] + d3.x * 2.5, y0 + 1.3, PZ[1] + d3.z * 2.5], [PZ[0], y0 + 1.0, PZ[1]], [PZ[0], y0 + 1.0, PZ[1]], 40);
    pessoa('jesus', PZ[0], PZ[1], { e: 'serenoSorri', blink: false, look: 0, cima: 0.15, ajoelhado: 1, armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 }, L);
    glow(PZ[0] - d3.x * 0.6, y0 + 1.3, PZ[1] - d3.z * 0.6, 3, 1.0 * ease(t, 84.95, 85.8));
    const P = doCartao('jesus', 300, 560 + 210); glow(P.x + d3.x * 0.08, P.y, P.z + d3.z * 0.08, 0.45, 0.5 * ease(t, 85.05, 85.7));
  }

  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  for (const s of GRUPOS) if (s.m.visible) sprVira(s); for (const s of ANDAM) if (s.m.visible) sprVira(s);
  if (_lago) { AMP = 0.035; agua(t, AGUA_COR[0], AGUA_COR[1]); }
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
const _gl = R.getContext(), _px = new Uint8Array(16 * 16 * 4);
function lumRosto(F) { const x = Math.round((F[0] + 1) / 2 * W) - 8, y = Math.round((F[1] + 1) / 2 * H) - 8; if (x < 0 || y < 0 || x > W - 16 || y > H - 16) return null;
  _gl.readPixels(x, y, 16, 16, _gl.RGBA, _gl.UNSIGNED_BYTE, _px); let s = 0; for (let i = 0; i < _px.length; i += 4) s += 0.299 * _px[i] + 0.587 * _px[i + 1] + 0.114 * _px[i + 2]; return s / 256; }
window.AUDIT = t => {
  render(t); const res = auditoria(t);
  // [045→051] rosto do foco clareando: luz do rosto com e sem os brilhos (glow); > 25% a mais = erro
  const rostos = res.foco.filter(q => !q.invisivel).map(q => { const m = cards[q.k].m, po = _pose[q.k] || {}, h = (1.45 - 0.42 * (po.aj || 0) - 0.3 * (po.sd || 0) - 0.66 * (po.ch || 0)) * m.scale.x; return { q, F: proj(m.position.x, m.position.y + h, m.position.z) }; });
  const com = rostos.map(r => lumRosto(r.F));
  if (GLOWS.some(g => g.visible)) { const vis = GLOWS.map(g => g.visible); GLOWS.forEach(g => g.visible = false); R.render(scene, cam);
    res.clareia = {}; rostos.forEach((r, i) => { const sem = lumRosto(r.F); if (com[i] != null && sem != null) res.clareia[r.q.k] = +(com[i] / Math.max(1, sem) - 1).toFixed(3); });
    GLOWS.forEach((g, i) => g.visible = vis[i]); R.render(scene, cam); }
  return res; };
window._cards = cards;
render(0);
window.READY = true;
