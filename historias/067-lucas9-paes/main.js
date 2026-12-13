// 067 · A multiplicação dos pães, segundo Lucas 9:10-17 (narração 064_lucas-9-multiplicacao-dos-paes.mp3, 66,56 s) — estilo Cartoon 3D. Sem texto, letras ou números.
// Base: 051-paes-peixes (o campo à beira do lago, o platô, a multidão em rodas, a cestinha com 5 pães e 2 peixes contáveis, o pão que CRESCE de novo no cesto em close,
// o cesto que passa de mão em mão, os 12 cestos). A AUDIT é a auditoria() de 062-joao16 (copiada) + as regras novas da 067 (chão com câmera baixa, multiplicação na tela,
// conta dos 5 + 2, objeto erguido). toon2.js = o de 062 + p.chao contínuo, p.palmasBaixo e p.moedasSemBrilho do 051.
// Deus só como LUZ: uma coluna quente que desce de fora do quadro, atrás e ao lado de Jesus (nunca um disco, nunca sobre a cabeça). Sem clarão: toda luz sobe em rampa.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';
const W = 1080, H = 1920, DUR = 67.36;   // áudio 66,56 s + 0,8 s de respiro (o render.sh corta em DUR): a câmera do plano final anda até o fim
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
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, mei: { value: new THREE.Color() }, usaMeio: { value: 0 } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  // [retomada · regras 23/54/67] céu de 3 paradas (horizonte → meio → alto) da mesma família: azul e laranja direto dão CINZA no meio
  fragmentShader: `uniform vec3 top, hor, mei; uniform float usaMeio; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.), f = pow(y, .55);
      vec3 c = usaMeio > .5 ? (f < .45 ? mix(hor, mei, f / .45) : mix(mei, top, (f - .45) / .55)) : mix(hor, top, f); gl_FragColor = vec4(c,1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), skyMat); ceu.renderOrder = -10; scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
const NUVENS = [];
for (let i = 0; i < 26; i++) {
  const g = new THREE.Group(); scene.add(g); NUVENS.push(g); const s = 9 + rnd(i * 5) * 7, base = [-200, 0, 0][i % 3];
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
const AGUA_TX = textura('#ffffff', g => { for (let i = 0; i < 260; i++) { const y = rnd(i * 3.1) * 512, x = rnd(i * 7.7) * 512, w = 30 + rnd(i * 1.3) * 120, o = i % 5 === 0;
    g.fillStyle = o ? 'rgba(255,170,90,.55)' : 'rgba(225,235,255,.35)'; g.fillRect(x, y, w, 2 + rnd(i) * 3); } }, 1);   // [v68 rev2 · regras 94/136] riscos horizontais claros e reflexos laranja do sol
AGUA_TX.repeat.set(26, 70);
const aguaMat = toon('#4a7ab0', { emissive: new THREE.Color('#1a3a60'), emissiveIntensity: 0.35, map: AGUA_TX });
const AGUA = new THREE.Mesh(AG, aguaMat); scene.add(AGUA);
let AMP = 0.035, TT = 0;
const onda = (x, z) => -0.075 + AMP * (Math.sin(x * 0.42 + TT * 1.2) * 0.6 + Math.sin(z * 0.5 - TT * 0.9) * 0.5 + Math.sin((x + z) * 1.0 + TT * 1.6) * 0.18);
function agua(t, cor = '#5a8cc0', em = '#22466e') {
  AGUA.visible = true; TT = t; if (t >= 13.4) { cor = '#44679e'; em = '#1a2c56'; } aguaMat.color.set(cor); aguaMat.emissive.set(em);   // [v68 rev2] azul-ardósia igual do 06 em diante
  const ox = Math.round(cam.position.x), oz = Math.round(cam.position.z) - 100; AGUA.position.set(ox, 0, oz); AGUA_TX.offset.set((ox * 26 / 260) % 1, (-oz * 70 / 260) % 1);
  const p = AG.attributes.position.array; for (let i = 0; i < p.length; i += 3) p[i + 1] = onda(agBase[i] + ox, agBase[i + 2] + oz);
  AG.attributes.position.needsUpdate = true; AG.computeVertexNormals();
}
// a outra margem, longe (montes azulados), e os morros atrás do platô
for (const base of [-200, 0]) for (const [x, z, r, c] of [[-150, -260, 45, '#6488d4'], [-60, -290, 60, '#7294da'], [50, -270, 50, '#6488d4'], [150, -280, 55, '#7294da'], [250, -270, 45, '#6488d4']])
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
// [v68 · regras 68/109/120] no plano 09 a oliveira (6,2; 18,5) ficava atrás da cabeça de Pedro e cortada na borda, e a pedra (3,9; 14,6) cortada na outra: saem SÓ desse plano
const SAI_09 = scene.children.filter(m => m.isMesh && (Math.hypot(m.position.x - 6.2, m.position.z - 18.5) < 2.2 || Math.hypot(m.position.x - 3.9, m.position.z - 14.6) < 0.1));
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

// ——— brilhos aditivos (pools, de 062): q = quente (atrás do pão novo, do peito), p = luz de DEUS (coluna que desce de fora do quadro; regra 28 na AUDIT) ———
const mkPool = (n, cor) => { const cv = brilhoCv(...cor); return Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(cv)); m.visible = false; scene.add(m); return m; }); };
const POOLS = { q: mkPool(40, [255, 214, 140]), p: mkPool(14, [255, 204, 110]) };
const _gi = { q: 0, p: 0 };
let _semBrilho = false;
function glowT(tipo, x, y, z, s, o, sy) { const m = POOLS[tipo][_gi[tipo]++]; if (!m || o <= 0.001) return null; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = Math.min(1, o); return m; }
const glow = (x, y, z, s, o, sy) => glowT('q', x, y, z, s, o, sy);
// [regra 28] luz de Deus = COLUNA que desce de FORA do quadro: peças alongadas e uma poça achatada embaixo; nunca uma peça redonda no quadro
function coluna(tipo, x, z, y0, o, larg = 0.8, alto = 9) {
  if (o <= 0.001) return;
  const n = 4, h = alto / n;
  for (let i = 0; i < n; i++) glowT(tipo, x, y0 + h * (i + 0.5), z, larg, 0.5 * o, h * 1.7);
  glowT(tipo, x, y0 + alto / 2, z, larg * 0.42, 0.55 * o, alto * 1.05);
  glowT(tipo, x, y0 + 0.03, z, larg * 1.9, 0.35 * o, larg * 0.42);
}

// ——— PÃES, PEIXES E CESTAS (3D) ———
// [v68 · regra 137] pão = pão: achatado, casca dourado-castanha, três cortes claros no topo, SEM faixa de brilho (gradiente de 2 tons)
const grad2 = (() => { const d = new Uint8Array([150, 150, 150, 255, 225, 225, 225, 255]); const t = new THREE.DataTexture(d, 2, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const PAO_COR = '#c0803a', paoMat = toon(PAO_COR, { gradientMap: grad2 }), paoMat2 = toon('#a86a2e', { gradientMap: grad2 }), corteMat = new THREE.MeshBasicMaterial({ color: '#f2d9a2' }), miolo = toon('#f6e2b0'), INK_T = 0.006, PAO_SY = 0.6;
function pao3D(s = 1) { const g = new THREE.Group(); g.userData.pao = s; const m = add(g, new THREE.Mesh(esfera(0.05 * s, 18, 12), paoMat), 0, 0.03 * s, 0, INK_T * s); m.scale.set(1.3, PAO_SY, 1.0);
  for (const [x, w] of [[-0.03, 0.036], [0, 0.044], [0.03, 0.036]]) { const yt = 0.03 * s + 0.05 * s * PAO_SY * Math.sqrt(Math.max(0, 1 - (x / 0.065) ** 2)) - 0.0012 * s;
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.007 * s, 0.004 * s, w * s), corteMat); c.position.set(x * s, yt, 0); c.rotation.y = 0.45; g.add(c); }
  return g; }
// metade de pão: meia esfera com o miolo claro na face do corte (para "partir")
function meioPao(sd, s = 1) { const g = new THREE.Group(); g.userData.meio = s;
  const h = add(g, new THREE.Mesh(new THREE.SphereGeometry(0.05 * s, 16, 10, sd > 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI), new THREE.MeshToonMaterial({ color: PAO_COR, gradientMap: grad2, side: THREE.DoubleSide })), 0, 0, 0, 0); h.rotation.z = 0; h.scale.set(1.3, PAO_SY, 1.0);
  // [regra 44] a face do corte: miolo CLARO com a borda RASGADA (contorno irregular) e furinhos, mais uma casca fina escura em volta
  const sh = new THREE.Shape(); for (let i = 0; i <= 26; i++) { const an = i / 26 * Math.PI * 2, r = 0.049 * s * (i % 26 === 0 ? 1 : 0.86 + 0.14 * rnd(i * 7.7 + sd)); i ? sh.lineTo(Math.cos(an) * r, Math.sin(an) * r) : sh.moveTo(Math.cos(an) * r, Math.sin(an) * r); }
  const fg = new THREE.Group(); fg.rotation.y = sd > 0 ? -Math.PI / 2 : Math.PI / 2; fg.scale.set(1.0, PAO_SY, 1); g.add(fg);
  const casca = new THREE.Mesh(new THREE.CircleGeometry(0.05 * s, 26), new THREE.MeshBasicMaterial({ color: '#8a5424', side: THREE.DoubleSide })); casca.position.z = -0.0005; fg.add(casca);
  fg.add(new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: '#fbebc4', side: THREE.DoubleSide })));
  for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.CircleGeometry(0.004 * s * (1 + rnd(i * 3)), 8), new THREE.MeshBasicMaterial({ color: '#e4c48a', side: THREE.DoubleSide }));
    b.position.set((rnd(i * 5 + sd) - 0.5) * 0.055 * s, (rnd(i * 9 + sd) - 0.5) * 0.055 * s, sd > 0 ? 0.0006 : 0.0006); fg.add(b); }
  return g; }
function peixe3D(cor = '#9ab4c8', cauda = '#6a8aa4', s = 0.2) { const g = new THREE.Group(); const c = toon(cor);
  add(g, new THREE.Mesh(esfera(.22, 12, 8), c), 0, 0, 0, .02).scale.set(1.5, .8, .5);
  const r = new THREE.Mesh(new THREE.ConeGeometry(.16, .25, 4), toon(cauda)); r.rotation.z = Math.PI / 2; add(g, r, -.38, 0, 0, .015);
  add(g, new THREE.Mesh(esfera(.04, 8, 6), new THREE.MeshBasicMaterial({ color: '#241726' })), .2, .05, .1, 0);
  add(g, new THREE.Mesh(esfera(.04, 8, 6), new THREE.MeshBasicMaterial({ color: '#241726' })), .2, .05, -.1, 0);
  const w = new THREE.Group(); w.add(g); w.scale.setScalar(s); return w; }
const trama = textura('#d6ad66', g => { g.strokeStyle = 'rgba(110,70,30,.7)';   // [v68] palha mais clara: o pão dourado-castanho se destaca do cesto (≥ 30 de luminância)
 g.lineWidth = 10; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 40 + i * 85); g.lineTo(512, 40 + i * 85); g.stroke(); }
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
const CX = 1.6, CESTINHA = cesta3D(0.21, 0.16, 0.10, CX);   // [v68] maior: cinco pães de tamanho legível + dois peixes, separados
scene.add(CESTINHA); CESTINHA.name = 'cestinha';
CESTINHA.userData.forro.material = toon('#6e4620');   // [v68] fundo escuro: o pão dourado se destaca
const C5 = [], C2 = [];
// [051 revisão] os cinco pães separados (folga de 0,045 m entre eles): três atrás e dois no meio, mais altos; os dois peixes deitados na frente
const PAO_S = 1.45, PAO_GS = 1,   // [v68 rev2] o pão de Jesus tem o MESMO tamanho dos que ficam na cesta (escala 1 sempre)
   POS5 = [[-0.205, 0.08, -0.14], [0, 0.08, -0.14], [0.205, 0.08, -0.14], [-0.105, 0.085, 0.04], [0.105, 0.085, 0.04]];   // [v68 · regra 134] três atrás, dois no meio, sem encavalar
for (let i = 0; i < 5; i++) { const p = pao3D(PAO_S); p.position.set(POS5[i][0] / CX, POS5[i][1], POS5[i][2]); p.userData.y0 = POS5[i][1]; CESTINHA.add(p); C5.push(p); }
for (let i = 0; i < 2; i++) { const f = peixe3D(i ? '#8fb2cc' : '#7fa4c4', i ? '#4f7394' : '#46688c', 0.25); f.rotation.set(Math.PI / 2, 0, i ? Math.PI : 0); f.position.set((i ? 0.115 : -0.115) / CX, 0.118, 0.175); f.userData.y0 = 0.118; CESTINHA.add(f); C2.push(f); }
// (os filhos herdam o sx = 1,55 da cesta: a escala x deles é dividida por ele para não esticar; refeito a cada quadro no render)
// ——— o cesto grande (passado de mão em mão): um monte de pães que nunca acaba ———
function cestoCheio(n = 7, peixes = 2, ps = 1.15) {
  const c = cesta3D(0.22, 0.16, 0.24), P = [], F = [];
  const pos = ps > 1.2 ? [[0, 0.255, -0.08], [-0.075, 0.29, 0.075], [0.075, 0.29, 0.075], [-0.11, 0.22, -0.05], [0.11, 0.22, -0.05], [0, 0.21, 0.1], [0, 0.24, 0.0]]   // [v68] 1 e 2 = topo e frente (o pão novo cresce à vista)
    : [[0, 0.25, 0], [-0.09, 0.235, 0.07], [0.09, 0.235, 0.07], [-0.1, 0.23, -0.07], [0.1, 0.23, -0.07], [0, 0.235, 0.12], [0, 0.29, -0.02], [-0.04, 0.3, 0.05], [0.05, 0.3, 0.04]];
  for (let i = 0; i < n; i++) { const p = pao3D(ps); p.position.set(...pos[i]); p.rotation.y = rnd(i * 3) * 3; c.add(p); P.push(p); }
  for (let i = 0; i < peixes; i++) { const f = peixe3D('#a8bccc', '#7a90a4', 0.2); f.position.set(i ? 0.12 : -0.12, 0.27, i ? -0.02 : 0.03); f.rotation.set(0, i ? 2.6 : 0.5, i ? -0.5 : 0.5); c.add(f); F.push(f); }
  c.userData.P = P; c.userData.F = F; return c;
}
const CESTAO = cestoCheio(7, 2, 1.35); CESTAO.name = 'cesto'; scene.add(CESTAO);
// o cesto de recolher as sobras: começa vazio, os pedaços entram um a um
const CREC = cesta3D(0.22, 0.16, 0.24); scene.add(CREC); { const fo = CREC.userData.forro; fo.position.y = 0.02; fo.scale.setScalar(0.16 / (0.22 * 0.94)); fo.material = toon('#6e4620'); }   // [v68] o cesto de recolher começa fundo e escuro: dá para ver encher
const CREC_P = []; for (let i = 0; i < 9; i++) { const m = meioPao(i % 2 ? 1 : -1, 1.5); m.position.set((rnd(i) - 0.5) * 0.18, 0.05 + i * 0.045, (rnd(i * 5) - 0.5) * 0.14); m.rotation.set(rnd(i) * 0.6, rnd(i * 2) * 6, 0); CREC.add(m); CREC_P.push(m); }
// os doze cestos cheios (4 fileiras × 3), em pé na grama
const CESTOS12 = [], GRADE = [];
for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x = 8.25 + c * 0.66, z = -0.35 - r * 0.66;   // [v68] grade 3×4 reta (contável)
 GRADE.push([x, z]); const k = cestoCheio(9, 0); k.position.set(x, hgt(x, z), z); k.rotation.y = rnd(r * 3 + c) * 6; scene.add(k); CESTOS12.push(k); OBST.push(k); }   // [retomada · regra 65] 4 fileiras × 3: os doze cabem inteiros no vertical
// coisas soltas: pão e peixe na mão, as metades ao partir, o pedacinho de Filipe, os pedaços na grama, a coroa
const PAO_MAO = pao3D(1.1); PAO_MAO.name = 'pao'; scene.add(PAO_MAO);
const MEIO_E = meioPao(-1, 1.1), MEIO_D = meioPao(1, 1.1); scene.add(MEIO_E); scene.add(MEIO_D);
const PEIXE_MAO = peixe3D('#9ab0c4', '#6a8098', 0.21); scene.add(PEIXE_MAO);
const MIGALHA = add(scene, new THREE.Mesh(esfera(0.014, 8, 6), paoMat), 0, 0, 0, 0.004);
const SOBRAS = Array.from({ length: 3 }, (_, i) => { const m = meioPao(i % 2 ? 1 : -1, 1.6);   // [v68] pedaços legíveis na grama (o mesmo tamanho dos do cesto)
 scene.add(m); return m; });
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
  andre: { pele: '#d0a07a', manto: '#3d7f86', faixa: '#e8d8b0', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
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
const HD = { jesus: 2.5, filipe: 1.6, andre: 2.0, menino: 2.0, pedro: 2.2, p1: 1.6, p2: 1.6, p3: 1.6, doente: 2.0, joao: 1.6 };
const ESCALA = { menino: 0.68 };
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
  if (p.blink && semPiscar(_t)) p = { ...p, blink: false };   // [regra 66/71] nunca piscar a ±0,3 s de uma palavra-chave
  const c = cards[k], y = yAbs ?? hgt(x, z) + dy; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(ESCALA[k] || 1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, ch: p.chao === true ? 1 : +p.chao || 0, e: p.e, anda: p.walk !== undefined,
    lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0, look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0),
    palmas: p.palmas, nao: !!p.nao, concha: p.concha, segura: !!p.segura, blink: !!p.blink,   // [retomada 067] regras 58/75 (palma), 4/82 (cintura), 66 (piscada)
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
  const v1 = v + 210 * (po.aj || 0) + (po.aj ? 0 : 150 * (po.sd || 0) + 330 * (po.ch || 0)) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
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
  // [retomada · regras 4/82] o ramo com o cotovelo para fora e a mão voltando para dentro na faixa do quadril é "mão na cintura": vale −3
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, ex = sx + Math.sin(a1) * 120, mv = sy + Math.cos(a1) * 120 + Math.cos(a2) * 120, mu = ex + Math.sin(a2) * 120;
    const cint = mv > 560 && mv < 730 && side * (ex - sx) > 20 && side * (ex - mu) > 10;
    const sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1) + (cint ? -3 : 0); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// [regra 5 · de 062] interpola o ALVO da mão, nunca os ângulos
const _angPad = P => ({ armL: P.armL ?? 0.3, bendL: P.bendL ?? -0.3, armR: P.armR ?? 0.3, bendR: P.bendR ?? -0.3 });
function ikRamo(side, u, v, s) { const sx = OMBRO[side], dx = u - sx, dv = v - 455, d = Math.min(Math.hypot(dx, dv), 240), phi = Math.atan2(dx, dv), al = Math.acos(d / 240), a1 = phi + s * al, a2 = phi - s * al;
  return side < 0 ? { armL: a1 * side, bendL: (a2 - a1) * side } : { armR: a1 * side, bendR: (a2 - a1) * side }; }
function ramoDe(P, side) { const [u, v] = bracoPos(P, side).mao, nA = side < 0 ? 'armL' : 'armR', nB = side < 0 ? 'bendL' : 'bendR';
  return [1, -1].map(s => [s, ikRamo(side, u, v, s)]).sort((x, y) => (Math.abs(x[1][nA] - P[nA]) + Math.abs(x[1][nB] - P[nB])) - (Math.abs(y[1][nA] - P[nA]) + Math.abs(y[1][nB] - P[nB])))[0][0]; }
// [retomada · regra 48/29-IK] ramo com o cotovelo mais BAIXO no alvo dado (fixo durante o gesto: nunca troca de lado, nunca "^")
const ramoBaixo = (side, u, v) => [1, -1].sort((a, b) => bracoPos({ ...SOLTO, ...ikRamo(side, u, v, b) }, side).cot[1] - bracoPos({ ...SOLTO, ...ikRamo(side, u, v, a) }, side).cot[1])[0];
const ikB = (side, u, v, s) => ikRamo(side, u, v, s ?? ramoBaixo(side, u, v));
// [regras 48/82] a mão anda em linha reta de A até B com o cotovelo BAIXO e do mesmo lado o caminho todo (nunca "mão na cintura" no meio)
const retaB = (A, B, k, deA = false) => { k = clamp(k); const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR', a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao;
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; }
    Object.assign(o, ikB(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k), deA === 'fora' ? ramoFora(sd, b[0], b[1]) : deA === 'dentro' ? -ramoFora(sd, b[0], b[1]) : deA ? ramoDe(pa, sd) : ramoBaixo(sd, b[0], b[1]))); }
  const P = k > 0.5 ? B : A; for (const f of ['palmas', 'concha', 'nao', 'segura', 'dedo']) if (P[f]) o[f] = P[f]; return o; };
// ramo com o cotovelo para FORA (mãos à frente do corpo sem braços em X, regra 77)
const ramoFora = (side, u, v) => [1, -1].sort((a, b) => side * bracoPos({ ...SOLTO, ...ikRamo(side, u, v, b) }, side).cot[0] - side * bracoPos({ ...SOLTO, ...ikRamo(side, u, v, a) }, side).cot[0])[0];
const ikOut = (side, u, v) => ikRamo(side, u, v, ramoFora(side, u, v));
const misturaPose = (A, B, k) => { const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR';
    if (k <= 0) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; } if (k >= 1) { o[nA] = pb[nA]; o[nB] = pb[nB]; continue; }
    const a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao, ra = ramoDe(pa, sd), rb = ramoDe(pb, sd);
    let alvo, ramo;
    if (ra === rb || Math.hypot(b[0] - OMBRO[sd], b[1] - 455) > 225) { alvo = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; ramo = ra; }   // [regra 48] braço final quase reto: segue no ramo de A (o cotovelo não vira)
    else { const sx = OMBRO[sd], fa = Math.atan2(a[0] - sx, a[1] - 455), fb = Math.atan2(b[0] - sx, b[1] - 455), f = (fa + fb) / 2, Wp = [sx + 240 * Math.sin(f), 455 + 240 * Math.cos(f)];
      alvo = k < 0.5 ? [lerp(a[0], Wp[0], k * 2), lerp(a[1], Wp[1], k * 2)] : [lerp(Wp[0], b[0], k * 2 - 1), lerp(Wp[1], b[1], k * 2 - 1)]; ramo = k < 0.5 ? ra : rb; }
    Object.assign(o, ikRamo(sd, alvo[0], alvo[1], ramo)); }
  const P = k > 0.5 ? B : A; for (const f of ['palmas', 'palmasBaixo', 'dedo', 'concha', 'nao', 'segura']) if (P[f]) o[f] = P[f]; return o; };
const PEITO = { ...ik(-1, 250, 640), ...ik(1, 322, 505) };
const PALMA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 500, 560), palmas: 'd' };
const PALMA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 100, 560), palmas: 'e' };
const PALMAS = { ...ik(-1, 120, 600), ...ik(1, 480, 600), palmas: true };
const PALMAS_S = { ...ik(-1, 140, 520), ...ik(1, 460, 520), palmas: true };
const NAO = { armL: 0.3, bendL: -0.3, ...ik(1, 330, 540), palmas: 'd' };        // [038] "não": a palma à frente do peito, nunca acima do ombro
const SENTEM = { ...ik(-1, 110, 640), ...ik(1, 490, 640), palmas: true };          // "sentem": braços abertos, palmas para baixo e para fora
const VIVA = { armL: 2.5, bendL: -0.25, armR: 2.5, bendR: -0.25 };                 // braços erguidos (louvor, espanto alegre)
const JOELHOS = { ...ikOut(-1, 236, 600), ...ikOut(1, 364, 600) };                     // sentado no chão: as mãos pousadas nos joelhos
const BARRIGA = { ...ikOut(-1, 262, 650), ...ikOut(1, 338, 650) };                        // as duas mãos na barriga (satisfeito)
// [regra 11 · AUDIT] fala(t,a,b,A,B): A e B com os MESMOS olhos e sobrancelhas
const OLHOS_FALA = { falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'confuso', falaMedo: 'medo', falaTriste: 'sad', falaFocus: 'focus', falaCorajoso: 'corajoso' };
let _falaErr = [];
const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) _falaErr.push(`fala(${A} ↔ ${B0})`); return (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B0; };
const B = (t, s) => blinkAt(t, s);
function maoVis(k, side, Wp, dy = 0, lean = 0) { const [u, v] = noDesenho(k, Wp, dy, lean); return ik(side, u, v); }
// segurar um cesto (centro C no mundo, raio rx) com as duas mãos pela borda
function seguraCesto(k, C, rx, dy = 0, alt = 0) { const Rr = camR(), Ltop = C.clone().addScaledVector(Rr, -rx).add(V3(0, alt, 0)), Rtop = C.clone().addScaledVector(Rr, rx).add(V3(0, alt, 0));
  const S = (sd, P) => { const [u, v] = noDesenho(k, P, dy); return ikRamo(sd, u, v, sd); };   // [regra 48] ramo FIXO: o cotovelo nunca troca de lado com o cesto subindo
  return { ...S(-1, Ltop), ...S(1, Rtop), segura: true }; }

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
  for (let f = 0; f < 6; f++) lista.push(sprCanvas({ e: 'calmo', look: lk, walk: f / 6 * Math.PI * 2, ...SOLTO }, D));
  for (let f = 0; f < 6; f++) lista.push(sprCanvas({ e: 'calmo', look: lk, chao: f / 5, ...SOLTO }, D));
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
function sprPoe(s, x, z, fr, y = null) { s.m.visible = true; s.m.material = SPR_MAT[s.v][fr]; s.m.position.set(x, y ?? hgt(x, z), z); s.top = fr >= FR.sit && fr <= FR.sit + 5 ? 1.8 - 0.66 * (fr - FR.sit) / 5 : fr >= FR.sit + 6 && fr <= FR.come + 1 ? 1.14 : 1.8; }   // [067] topo do figurante (AUDIT de bloqueio)
// a orientação dos figurantes é feita no fim do render, já com a câmera do plano (antes, o 1º quadro de cada plano usava a câmera anterior e alguns ficavam de perfil)
function sprVira(s) { const P = s.m.position, dx = cam.position.x - P.x, dz = cam.position.z - P.z, dh = Math.hypot(dx, dz); s.m.rotation.set(-SPR_TILT * Math.atan2(cam.position.y - P.y, dh), Math.atan2(dx, dz), 0); }
// modo dos grupos: 'pe' (em pé), 'senta' (onda que senta a partir de t0), 'sit', 'feliz', 'come', 'choque', 'levanta' (onda que levanta a partir de t0, erguendo os braços)
// [retomada · regras 26/52] figurante que teria a cabeça cortada pela borda de cima em ALGUM instante do plano (1º ou último quadro) fica fora do plano inteiro
function limpaTopo(setCam, a, b, t) { const fora = new Set();
  for (const tt of [a, b - 0.001]) { setCam(tt); for (const s of [...GRUPOS, ...ANDAM]) { if (!s.m.visible) continue; const P = s.m.position, tp = s.top || 1.8, qt = proj(P.x, P.y + tp + 0.05, P.z), qr = proj(P.x, P.y + tp * 0.42, P.z);
    if (qr[2] < 1 && Math.abs(qr[0]) < 1.1 && qr[1] < 1.05 && qt[1] > 0.99) fora.add(s); } }
  fora.forEach(s => s.m.visible = false); setCam(t); }
// [v68 · regras 26/52/105] figurante FATIADO numa borda (lado, alto ou baixo) no 1º ou no último quadro do plano sai do plano INTEIRO
function limpaBordas(setCam, a, b, t, m = 0.3) { const fora = new Set();
  for (const tt of [0, 0.25, 0.5, 0.75, 1].map(f => lerp(a, b - 0.001, f))) { setCam(tt); const R = camR(); for (const s of [...GRUPOS, ...ANDAM]) { if (!s.m.visible || fora.has(s)) continue; const P = s.m.position, tp = s.top || 1.8;
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9, z = 0, zmin = 9; sprVira(s); s.m.updateMatrixWorld(); for (const [dx, dy] of [[-m, 0], [m, 0], [-m, tp], [m, tp]]) { const W = s.m.localToWorld(V3(dx, dy, 0)), q = proj(W.x, W.y, W.z);   // [v68 rev3] cantos REAIS do cartão (já inclinado para a câmera)
      x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); z = Math.max(z, q[2]); zmin = Math.min(zmin, q[2]); }
    if (zmin > 1) continue; if (z > 1) { fora.add(s); continue; }   // [v68 rev3] atravessa o plano da câmera = cortado if (x1 > -1 && x0 < 1 && y1 > -1 && y0 < 1 && !(x0 > -1 && x1 < 1 && y0 > -1 && y1 < 1)) { fora.add(s); continue; }
    if (x1 > -1 && x0 < 1 && y1 > -1 && y0 < 1 && sobTerreno(P, tp * 0.6) && !sobTerreno(P, tp)) fora.add(s); } }   // [v68 · regra 136] cabeça cortada reta pelo terreno
  fora.forEach(s => s.m.visible = false); setCam(t); }
function sobTerreno(P, y) { const C = cam.position; for (let k = 1; k < 24; k++) { const f = k / 24 * 0.97, X = C.x + (P.x - C.x) * f, Y = C.y + (P.y + y - C.y) * f, Z = C.z + (P.z - C.z) * f; if (Y < hgt(X, Z) - 0.01) return true; } return false; }
// [v68 rev3] plano com câmera em movimento: decide quem aparece pela projeção de TODOS os quadros (30 fps). Fica só quem, em cada quadro, está inteiro a ≥ 8% das bordas
//   ou inteiro fora do quadro; quem toca a faixa da borda em algum quadro sai do plano inteiro. O resultado depende só de (a, b): é guardado por plano.
const _foraPlano = new Map();
function limpaBordasDenso(chave, setCam, a, b, t, mg = 0.16, m = 0.3) {
  let fora = _foraPlano.get(chave);
  if (!fora) { fora = new Set(); const vis = [...GRUPOS, ...ANDAM].filter(s => s.m.visible);
    for (let tt = a; tt < b; tt += 1 / 30) { setCam(tt); const R = camR(); for (const s of vis) { if (fora.has(s)) continue; const P = s.m.position, tp = s.top || 1.8;
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9, z = 0, zmin = 9; sprVira(s); s.m.updateMatrixWorld(); for (const [dx, dy] of [[-m, 0], [m, 0], [-m, tp], [m, tp]]) { const W = s.m.localToWorld(V3(dx, dy, 0)), q = proj(W.x, W.y, W.z);   // [v68 rev3] cantos REAIS do cartão (já inclinado para a câmera)
      x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); z = Math.max(z, q[2]); zmin = Math.min(zmin, q[2]); }
      if (zmin > 1) continue; if (z > 1) { fora.add(s); continue; } const foraTotal = x1 < -1 || x0 > 1 || y1 < -1 || y0 > 1, dentro = x0 > -1 + mg && x1 < 1 - mg && y0 > -1 + mg && y1 < 1 - mg;
      if (!foraTotal && !dentro) fora.add(s); } }
    _foraPlano.set(chave, fora); }
  fora.forEach(s => s.m.visible = false); setCam(t); }
// [v68 rev3 · regra 68] nuvem cortada pela borda em QUALQUER quadro do plano sai do plano (decidido por plano, guardado)
const _nuvPlano = new Map();
function nuvensDoPlano(chave, setCam, a, b, t) { let fora = _nuvPlano.get(chave);
  if (!fora) { fora = new Set(); for (let tt = a; tt < b; tt += 1 / 30) { setCam(tt); for (const n of NUVENS) { if (fora.has(n)) continue; const bx = new THREE.Box3().setFromObject(n); let x0 = 9, x1 = -9, y0 = 9, y1 = -9, z = 9;
      for (const X of [bx.min.x, bx.max.x]) for (const Y of [bx.min.y, bx.max.y]) for (const Z of [bx.min.z, bx.max.z]) { const q = proj(X, Y, Z); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); z = Math.min(z, q[2]); }
      if (z > 1) continue; const foraTotal = x1 < -1 || x0 > 1 || y1 < -1 || y0 > 1, dentro = x0 > -0.98 && x1 < 0.98 && y0 > -0.98 && y1 < 0.98; if (!foraTotal && !dentro) fora.add(n); } } _nuvPlano.set(chave, fora); }
  fora.forEach(n => n.visible = false); setCam(t); }
// [v68] mão 3D de insert segurando a borda de um cesto: lado −1 (esquerda da tela) ou +1; dedos para dentro, manga para trás
function maoBorda(M, P, lado, yw) { M.visible = true; M.position.copy(P); M.rotation.set(0, yw + (lado < 0 ? Math.PI / 2 : -Math.PI / 2), lado < 0 ? 0 : Math.PI); }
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
let _alvo = V3(0, 0, 0);
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
function camLin(t, a, b, p0, p1, l0, l1, fov = 42) { const k = clamp((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov); }

const AMB = {
  meio: { top: '#4a86d8', mei: '#a8c8e0', hor: '#e8f4c8', hs: '#fff6e8', hg: '#728a50', hi: 2.2, kc: '#ffe6c8', ki: 1.9, luz: '#fff8ee', fog: '#ece6d0', nuv: '#fff4e8' },   // [regra 23] parada intermediária manhã → tarde (creme-esverdeado claro: nunca cinza)
  manha: { top: '#4a90e0', mei: '#8cc0ec', hor: '#d6eef8', hs: '#fff8ec', hg: '#6a8a50', hi: 2.2, kc: '#ffeed8', ki: 1.9, luz: '#fffaf2', fog: '#e8eee4', nuv: '#fff8f0' },
  dia: { top: '#3a86d8', hor: '#cfeaf2', hs: '#ffffff', hg: '#6a8a50', hi: 2.2, kc: '#fff4e0', ki: 1.9, luz: '#ffffff', fog: '#d8ecf0', nuv: '#ffffff' },
  tarde: { top: '#4a74c8', mei: '#c8a8d8', hor: '#fad29a', hs: '#fff2e0', hg: '#7a7a50', hi: 2.2, kc: '#ffdcb0', ki: 1.9, luz: '#fff6ea', fog: '#f2d2a8', nuv: '#fff0dc' },
  por: { top: '#4a4a8a', mei: '#d890a8', hor: '#f6a870', hs: '#fbe4d0', hg: '#6a5a50', hi: 2.1, kc: '#ffc090', ki: 1.6, luz: '#fdeee0', fog: '#d89878', nuv: '#f6b8a0', aguaK: 1.0 },
  crepusc: { top: '#2a3266', mei: '#a86a8a', hor: '#d88a70', hs: '#f0dcd4', hg: '#504650', hi: 1.95, kc: '#f0b090', ki: 1.3, luz: '#f6e6e0', fog: '#9a6a70', nuv: '#b08890', aguaK: 1.2 },
};
let AGUA_COR = ['#5a8cc0', '#22466e'];   // [051 revisão] a água tinge com o céu no pôr do sol
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  { const ma = a.mei || mixc(a.top, a.hor, 0.6), mb = b ? (b.mei || mixc(b.top, b.hor, 0.6)) : ma; skyMat.uniforms.mei.value.set(b ? mixc(ma, mb, k) : ma); skyMat.uniforms.usaMeio.value = (a.mei || (b && b.mei)) ? 1 : 0; }
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  AGUA_COR = [mixc('#3a84d8', m(a.hor, b?.hor), 0.15 * (a.aguaK ?? 0) + (b ? 0.15 * ((b.aguaK ?? 0) - (a.aguaK ?? 0)) * k : 0)), mixc('#1a4a90', m(a.top, b?.top), 0.25 * (a.aguaK ?? 0))];   // [retomada] água mais saturada: a faixa do lago não fica cinza (regra 67)
  const L = m(a.luz, b?.luz); SPR_ALL_MATS.forEach(mt => mt.color.set(L)); return L;
}
// ——— objetos novos da 067 ———
// mãos 3D com manga (closes dos cestos): a de Jesus e as de dois homens da roda (p1, p2). Os dedos ficam virados para a câmera.
function maoComManga(pele, mangaCor) { const G = new THREE.Group();
  add(G, new THREE.Mesh(esfera(0.05, 16, 12), toon(pele)), 0, 0, 0, 0.008).scale.set(1.3, 0.75, 1.1);
  for (let i = 0; i < 4; i++) add(G, new THREE.Mesh(cil(0.012, 0.012, 0.05, 8), toon(pele)), -0.045 + i * 0.03, -0.03, 0.045, 0.005).rotation.x = 0.5;
  add(G, new THREE.Mesh(esfera(0.018, 8, 6), toon(pele)), -0.07, -0.01, 0.0, 0.005).scale.set(1.5, 0.9, 0.9);
  const manga = add(G, new THREE.Mesh(cil(0.04, 0.046, 0.14, 12), toon(mangaCor)), 0.07, 0.06, -0.04, 0.008); manga.rotation.set(-0.4, 0, -1.0);
  scene.add(G); return G; }
const MAO_J = maoComManga('#e2b98f', '#f1e9d8'), MAO_A = maoComManga('#e2b48c', '#2f4f8a'), MAO_B = maoComManga('#e8c09a', '#8a2f4a');   // [v68 · regra 135] pele clara (≥ 25 do pão) e manga contrastante
const MAO_C = maoComManga('#d0a07a', '#3d7f86'), MAO_D = maoComManga('#d0a07a', '#3d7f86'), MAO_P1 = maoComManga('#d9a87e', '#5e7fa8'), MAO_P2 = maoComManga('#d9a87e', '#5e7fa8');   // André e Pedro nos inserts
MAO_J.name = 'mão de Jesus'; MAO_A.name = 'mão de p1'; MAO_B.name = 'mão de p2';
const PAO_MAO2 = pao3D(1.1); scene.add(PAO_MAO2);
// [retomada · regras 43/44] o pão grande do "parte" e as duas metades do MESMO tamanho (a troca inteiro → metades acontece no lugar, sem mudar a silhueta)
const PAO_G = pao3D(PAO_S); PAO_G.name = 'pão'; scene.add(PAO_G);
const MEIO_GE = meioPao(-1, PAO_S), MEIO_GD = meioPao(1, PAO_S); MEIO_GE.name = 'metade'; MEIO_GD.name = 'metade'; scene.add(MEIO_GE); scene.add(MEIO_GD);
// o cesto que começa vazio ("não tem") e enche até transbordar ("tem até demais"): 17 pães em camadas (8 + 5 + 3 + 1)
const CVAZIO = cesta3D(0.24, 0.17, 0.22); CVAZIO.name = 'cesto que enche'; scene.add(CVAZIO);
{ const fo = CVAZIO.userData.forro; fo.position.y = 0.02; fo.scale.setScalar(0.17 / (0.24 * 0.94)); fo.material = toon('#6e4620'); }   // [v68 · regra 107] VAZIO: o fundo lá embaixo e escuro, a trama por dentro à vista (o forro alto e claro lia como tigela de sopa)
const MONTE_P = [];
{ const cam8 = [[0.0, 0.0]]; for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; cam8.push([Math.cos(a) * 0.13, Math.sin(a) * 0.13]); }
  const lay = [[0.165, cam8], [0.235, Array.from({ length: 5 }, (_, i) => { const a = i / 5 * Math.PI * 2 + 0.3; return [Math.cos(a) * 0.085, Math.sin(a) * 0.085]; })],
    [0.295, Array.from({ length: 3 }, (_, i) => { const a = i / 3 * Math.PI * 2 + 0.9; return [Math.cos(a) * 0.045, Math.sin(a) * 0.045]; })], [0.345, [[0, 0]]]];
  let n = 0; for (const [y, pts] of lay) for (const [x, z] of pts) { const p = pao3D(1.2); p.position.set(x, y, z); p.rotation.y = rnd(n++ * 3.1) * 6; p.userData.y = y; CVAZIO.add(p); MONTE_P.push(p); } }
SOLTOS.push(MAO_J, MAO_A, MAO_B, MAO_C, MAO_D, MAO_P1, MAO_P2, PAO_MAO2, CVAZIO, PAO_G, MEIO_GE, MEIO_GD);

// ——— AUDIT: a auditoria() de 062-joao16 copiada (cortado, bloqueado por nomeado ou figurante, altura, cabeça baixa, clareia, brilho, céu cinza, topo do quadro cinza,
//     mão alheia no rosto, partícula, glow que vira auréola, cartão dentro de objeto, cabeça fora do canvas, ajoelhado/sentado com câmera baixa, citado fora do _foco,
//     porta, transformação, bebê, abraço, carinho, toque, "dar", eira, luz divina em disco ou sobre a cabeça, fala, fala alegre, sobrancelha de raiva).
//     Sai o que era da mesa da 062 (tampo ≤ 15%). Entram as regras da 067, cada uma com um caso em testeQuebra() que PRECISA falhar (?teste=…):
//     [regra 1] SENTADO NO CHÃO (ch > 0,5) com câmera baixa (y − alvo.y < 1,2);
//     [regra 27/48] MULTIPLICAÇÃO NA TELA: na janela em que o pão novo cresce, ele fica dentro do quadro, com tamanho legível (≥ 3% da altura), sem mão na frente, e o cesto ≥ 10%;
//     [lição 048] CONTA: os 5 pães e os 2 peixes inteiros no quadro e separados na tela (contáveis);
//     [regra 19] OBJETO ERGUIDO nunca passa do queixo de quem segura (nem sobre a cabeça, nem na frente do rosto). ———
const CITA = [
  [0.22, 3.68, ['jesus']],          // "a galera descobriu onde Jesus tava e foi atrás"
  [21.36, 23.90, ['jesus']],        // "aí Jesus, bem tranquilo, solta:"
  [36.64, 38.15, ['jesus']],        // "Jesus então manda todo mundo sentar" (em "sentar" o contraplano mostra o povo sentando, lição 048)
];
// [retomada 067 · regra 66] palavras-chave: ninguém pisca a ±0,3 s delas (o pessoa() tira a piscada; a AUDIT confere)
const KW = [1.12, 2.16, 5.71, 7.64, 8.96, 15.68, 16.80, 17.56, 20.28, 21.52, 25.12, 26.80, 27.48, 28.64, 30.32, 30.72, 31.36, 31.68, 34.32, 38.24, 39.12, 40.08, 42.12, 42.64,
  43.96, 44.64, 45.95, 47.64, 49.20, 50.28, 51.56, 52.56, 53.12, 53.52, 59.60, 60.56, 62.72, 63.84, 66.00,
  40.42, 40.85, 43.98, 45.32, 46.32, 46.75, 47.32, 47.89, 51.58, 52.33, 60.5];   // [v68 rev2] + instantes de AÇÃO: toque/pega, pouso, chegada (18, 20a, 20b, 21, 22, 24, 27)
function semPiscar(t) { return KW.some(w => Math.abs(t - w) < 0.3); }
let _darAnt = null, _cotAnt = null, _cintAnt = null, _objBox = null;   // estado entre quadros (AUDIT de salto, cotovelo, cintura) e o objeto-chave que precisa estar INTEIRO
function caixaTela(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return null; let x0 = 9, x1 = -9, y0 = 9, y1 = -9, atras = false;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z); if (p[2] > 1) atras = true; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  return { x0, x1, y0, y1, atras }; }
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _divide = null, _multPaes = []; let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null, _mult = null, _conta = null, _ergue = null, _parts = [];
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = [...GRUPOS, ...ANDAM];
const GLOWS = [...POOLS.q];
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
    // [v68 rev2] silhueta REAL da pose: cabeça, ombros, barra da túnica e os dois braços (cotovelo e mão); ponto fora do quadro na vertical (close) não conta na largura
    const po = _pose[k] || {}, pts = [[175, 150], [425, 150], [165, 300], [435, 300], [170, 470], [430, 470], [155, 925], [445, 925]];
    if (po.arms) for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); pts.push(b.cot, b.mao); }
    const xs = pts.map(([u, v]) => { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); return q[1] >= -1 && q[1] <= 1 ? q[0] : null; }).filter(x => x !== null);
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
  for (const [k] of vis) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180, desce = 210 * (po.aj || 0) + (po.aj ? 0 : 150 * (po.sd || 0) + 330 * (po.ch || 0));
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
      if (d < Math.max(pts[i][2], pts[j][2])) res.caixas.push(`CONTA: itens ${i + 1} e ${j + 1} encavalados na tela`); }
    // [v68 · regra 134] caixas na tela: sobreposição > 20% da menor = ERRO; cada item ≥ 3% da altura
    const cx = _conta.itens.map(o => visivel(o) ? caixaTela(o) : null);
    for (let i = 0; i < cx.length; i++) { const a = cx[i]; if (!a) continue; if ((a.y1 - a.y0) / 2 < 0.03) res.caixas.push(`CONTA: item ${i + 1} com ${((a.y1 - a.y0) * 50).toFixed(1)}% < 3% da altura`);
      for (let j = i + 1; j < cx.length; j++) { const b = cx[j]; if (!b) continue; const ix = Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)), iy = Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
        const ar = Math.min((a.x1 - a.x0) * (a.y1 - a.y0), (b.x1 - b.x0) * (b.y1 - b.y0)); if (ar > 0 && ix * iy / ar > 0.2) res.caixas.push(`CONTA: itens ${i + 1} e ${j + 1} sobrepostos ${(ix * iy / ar * 100).toFixed(0)}% (> 20%)`); } } }
  // [v68 rev2] o MESMO tipo de objeto com escala > 15% diferente de outro no mesmo quadro (fora da multiplicação) = ERRO: os outros servem de régua
  { const tam = []; scene.traverseVisible(o => { const u = o.userData; if (u && (u.pao || u.meio)) { if ((_mult && _mult.pao === o) || _multPaes.includes(o)) return; if (_transf && (_transf.objs || []).includes(o)) return; const P = o.getWorldPosition(V3()), q = proj(P.x, P.y, P.z); if (q[2] > 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) return;
      const ws = new THREE.Vector3(); o.getWorldScale(ws); if (Math.max(ws.y, ws.z) < 0.3) return; tam.push([u.pao ? 'pão' : 'metade', (u.pao || u.meio) * Math.max(ws.y, ws.z)]); } });
    for (const tipo of ['pão', 'metade']) { const v = tam.filter(x => x[0] === tipo).map(x => x[1]); if (v.length > 1 && Math.max(...v) / Math.min(...v) > 1.15) res.caixas.push(`ESCALA: ${tipo} com tamanhos ${Math.min(...v).toFixed(2)} e ${Math.max(...v).toFixed(2)} no mesmo quadro (> 15%)`); } }
  // [v68 · regra 134] objeto que se divide: no 1º quadro depois da troca as partes estão ENCOSTADAS (centros a ≤ 2% da largura)
  if (_divide && _t >= _divide.t0 && _t < _divide.t0 + 1 / 30 + 1e-3) { const [A, Bq] = _divide.partes.map(o => { const P = o.getWorldPosition(V3()); return proj(P.x, P.y, P.z); });
    const d = Math.hypot(A[0] - Bq[0], (A[1] - Bq[1]) * H / W) / 2; if (d > 0.02) res.caixas.push(`DIVIDE: partes a ${(d * 100).toFixed(1)}% da largura no 1º quadro (> 2%)`); }
  // [v68 · regra 135] "dar" precisa de distância: origem e destino a ≥ 8% da largura na tela
  if (_dar && _dar.origem) { const a = proj(_dar.origem.x, _dar.origem.y, _dar.origem.z), b = proj(_dar.destino.x, _dar.destino.y, _dar.destino.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    if (d < 0.08) res.caixas.push(`dar: ${_dar.nome} — origem e destino a ${(d * 100).toFixed(1)}% da largura (< 8%)`); }
  // [v68 · regra 136] figurante cortado RETO pelo terreno na altura do queixo: o queixo escondido pelo chão e o topo da cabeça à vista = cabeça flutuando
  for (const s of FIG) { if (!s.m.visible) continue; const P = s.m.position, tp = s.top || 1.8, Q = proj(P.x, P.y + tp * 0.6, P.z); if (Q[2] > 1 || Math.abs(Q[0]) > 1 || Math.abs(Q[1]) > 1) continue;
    const coberto = y => { const T = V3(P.x, P.y + y, P.z), C = cam.position; for (let k = 1; k < 24; k++) { const f = k / 24 * 0.97, X = C.x + (T.x - C.x) * f, Y = C.y + (T.y - C.y) * f, Z = C.z + (T.z - C.z) * f; if (Y < hgt(X, Z) - 0.01) return true; } return false; };
    if (coberto(tp * 0.6) && !coberto(tp)) { res.caixas.push(`TERRENO corta a cabeça de um figurante no queixo (cabeça flutuando)`); break; } }
  // [regra 19] OBJETO ERGUIDO: a caixa do objeto (na tela) não passa do queixo de quem segura dentro da faixa do rosto
  if (_ergue) { const { k, obj } = _ergue; if (cards[k].m.visible && visivel(obj)) { const b = new THREE.Box3().setFromObject(obj, true); let x0 = 9, x1 = -9, y1 = -9;
    for (const X of [b.min.x, b.max.x]) for (const Y of [b.min.y, b.max.y]) for (const Z of [b.min.z, b.max.z]) { const p = proj(X, Y, Z); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
    const m = cards[k].m, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), s = m.scale.x, T = topoCartao(k), Q = poseCartao(k, 300, 395);
    const hx0 = proj(T.x - 0.26 * s * ax, T.y, T.z - 0.26 * s * az)[0], hx1 = proj(T.x + 0.26 * s * ax, T.y, T.z + 0.26 * s * az)[0], hy = proj(Q.x, Q.y, Q.z)[1];
    if (x1 > Math.min(hx0, hx1) && x0 < Math.max(hx0, hx1) && y1 > hy) res.caixas.push(`OBJETO ERGUIDO (${obj.name}) passa do queixo de ${k}`); } }
  // ——— [retomada 067] regras 43–83 que mais reprovam agora (cada uma com um caso em testeQuebra() que PRECISA falhar) ———
  // [066 · regra 47] o objeto passado não SALTA: entre dois quadros seguidos (mesmo plano) desloca ≤ 5% da largura e muda de tamanho ≤ 15%
  if (_dar && _dar.obj && visivel(_dar.obj) && _t >= _dar.desde) { const P = _dar.obj.getWorldPosition(V3()), q = proj(P.x, P.y, P.z), h = altObj(_dar.obj), a = _darAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = [];
      if (a && a.cena === _cena && a.nome === _dar.nome && _t - a.t > 0.001 && _t - a.t < 0.04) { const dx = Math.hypot(q[0] - a.x, (q[1] - a.y) * H / W) / 2;
        if (dx > 0.05) err.push(`dar: ${_dar.nome} SALTA ${(dx * 100).toFixed(0)}% da largura num quadro`);
        if (h > 0 && a.h > 0 && Math.abs(h / a.h - 1) > 0.15) err.push(`dar: ${_dar.nome} muda de tamanho ${(Math.abs(h / a.h - 1) * 100).toFixed(0)}% num quadro`); }
      res.caixas.push(...err); _darAnt = { t: _t, cena: _cena, nome: _dar.nome, x: q[0], y: q[1], h, err }; } }
  // [066 · regra 32] RECEBER: perto da palavra (−0,35 a +0,1 s) quem recebe tem a mão em CONCHA (palma para cima)
  if (_dar && _dar.recebe && _t >= _dar.palavra - 0.35 && _t < _dar.palavra + 0.1) { const po = _pose[_dar.recebe] || {}; if (!po.concha && !po.segura) res.caixas.push(`RECEBER: ${_dar.recebe} sem a mão em concha na palavra`); }
  // [066 · regra 48] o cotovelo NÃO troca de lado do segmento ombro–mão entre dois quadros seguidos do mesmo plano
  { const lados = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), ux = b.mao[0] - b.sh[0], uy = b.mao[1] - b.sh[1], L = Math.hypot(ux, uy), cr = (ux * (b.cot[1] - b.sh[1]) - uy * (b.cot[0] - b.sh[0])) / Math.max(L, 1);
        if (L > 40 && Math.abs(cr) > 30) lados[k + sd] = Math.sign(cr); } }
    const a = _cotAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = [];
      if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04) for (const [kk, v] of Object.entries(lados)) if (a.lados[kk] && a.lados[kk] !== v) err.push(`COTOVELO de ${kk.replace(/-1$/, ' (esquerdo)').replace(/1$/, ' (direito)')} troca de lado num quadro`);
      res.caixas.push(...err); _cotAnt = { t: _t, cena: _cena, lados, err }; } }
  // [069 · regra 52] CABEÇA FORA DO TOPO com o tronco dentro do quadro: cartões e figurantes
  { const dentro = q => q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1;
    for (const [k] of vis) { const T = topoCartao(k), Tr = poseCartao(k, 300, 620), qt = proj(T.x, T.y, T.z), qr = proj(Tr.x, Tr.y, Tr.z); if (dentro(qr) && qt[1] > 1) res.caixas.push(`CABEÇA de ${k} fora do topo (tronco dentro)`); }
    figs.forEach(f => { const P = f.m.position, tp = f.top || 1.8, qt = proj(P.x, P.y + tp, P.z), qr = proj(P.x, P.y + tp * 0.42, P.z);
      if (dentro(qr) && qt[1] > 0.995) res.caixas.push(`CABEÇA de figurante fora do topo (tronco dentro)`); }); }
  // [071 · regra 65] objeto-chave INTEIRO: a caixa projetada de cada item de _objBox fica a ≥ 5% das bordas
  if (_objBox) for (const [nome, lista] of _objBox) { const c = caixaTela(lista); if (c && (c.atras || c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9)) res.caixas.push(`OBJETO-CHAVE ${nome} cortado ou colado na borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)})`); }
  // [071 · regra 66] piscada a ±0,3 s de uma palavra-chave (qualquer cartão visível)
  if (semPiscar(_t)) for (const [k] of vis) if ((_pose[k] || {}).blink) res.caixas.push(`${k} PISCA na palavra-chave`);
  // [071 · regra 77] BRAÇOS EM "X": os antebraços se cruzam no desenho
  { const cruza = (p1, p2, p3, p4) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0; };
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue; const e = bracoPos(po.arms, -1), d = bracoPos(po.arms, 1);
      if (cruza(e.cot, e.mao, d.cot, d.mao) || cruza(e.sh, e.cot, d.cot, d.mao) || cruza(e.cot, e.mao, d.sh, d.cot) || cruza(e.sh, e.cot, d.sh, d.cot)) res.caixas.push(`BRAÇOS EM X: os antebraços de ${k} se cruzam`); } }
  // [regras 58/75] gesto de fala com a palma VERTICAL virada para a câmera (lê "pare"/"oi"): só o "não" (regra 3) pode
  for (const [k] of vis) { const po = _pose[k] || {}; if (po.palmas && !po.nao) res.caixas.push(`${k} com a palma vertical para a câmera (regra 75: palma PARA CIMA)`); }
  // [regras 4/82] MÃO NA CINTURA: mão na faixa do quadril (v 570–720), para DENTRO do cotovelo, com o cotovelo para fora do ombro, por mais de ~0,1 s (em pé, sem segurar nada)
  { const agora = new Set(); for (const [k] of vis) { const po = _pose[k] || {}; if (!po.arms || po.segura || (po.ch || 0) > 0.3 || (po.aj || 0) > 0.3 || (po.sd || 0) > 0.3) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (b.mao[1] > 570 && b.mao[1] < 720 && sd * (b.cot[0] - b.sh[0]) > 25 && sd * (b.cot[0] - b.mao[0]) > 15) agora.add(k + sd); } }
    const a = _cintAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const dur = {}; for (const kk of agora) dur[kk] = (a && a.cena === _cena && a.dur[kk] !== undefined && _t - a.t < 0.04 ? a.dur[kk] + (_t - a.t) : 0);
      const err = Object.entries(dur).filter(([, d]) => d > 0.1).map(([kk]) => `MÃO NA CINTURA: ${kk.replace(/-1$/, ' (esquerda)').replace(/1$/, ' (direita)')} por mais de 0,1 s`);
      res.caixas.push(...err); _cintAnt = { t: _t, cena: _cena, dur, err }; } }
  res.caixas = [...new Set(res.caixas)];
  return res;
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

// ——— posições ———
const JS = [0, 13.2], PED = [0.9, 13.5], AND = [-0.95, 13.45], AND2 = [1.8, 13.3];
const HERO = { p1: [-0.5, -4.98], p2: [0, -4.95], p3: [0.52, -5.1] };
const JA = [2.2, -21.2];                  // à beira do lago, onde o povo chega
const CJ = [-1.95, 13.0], CD = [-1.25, 12.75];   // a cura, no platô
const JC = [-0.15, -2.4], MC = [0.26, -2.52];   // [v68] o menino um pouco ATRÁS de Jesus: o braço que dá o pão passa na frente dele      // Jesus e o menino ("o cuidado"), na clareira entre as rodas
const BASK = [0.0, -3.6];                 // o cesto na grama, no meio da roda
const VAZ = [-1.6, -2.0];                 // o cesto que enche
// a altura v do desenho → ponto no mundo à FRENTE do cartão (câmera em +z): independe da câmera do quadro anterior (cada quadro é uma função pura de t)
const frente = (k, x, z, v, fwd = 0.22, dy = 0) => V3(x, hgt(x, z) + dy + (1000 - v) * 0.002 * (ESCALA[k] || 1), z + fwd);
function poeCestinha(Cc, k) { CESTINHA.visible = true; CESTINHA.position.copy(Cc).add(V3(0, -0.045, 0)); CESTINHA.rotation.set(0, yawDe(cards[k].m), 0); CESTINHA.updateMatrixWorld(true); }
// parar de andar com as pernas juntas: a fase do passo chega a um múltiplo de π no instante ts
const passoAte = (t, ts, f = 6.5, n0 = 0) => { const ph = (Math.round(f * ts / Math.PI) + n0) * Math.PI - f * ts; return passo(t, f, ph); };
const SENTEM2 = { ...ik(-1, 110, 640), ...ik(1, 490, 640), palmasBaixo: true };   // "sentem": braços abertos, palmas PARA BAIXO (dorso da mão)
const ABRACO = { ...ik(-1, 40, 600), ...ik(1, 560, 600) };                       // "acolheu": braços bem abertos, à altura do peito
// [retomada · regras 58/75] gesto de fala: palma PARA CIMA (concha de uma mão), estendida para quem ouve; o cotovelo baixo, a outra mão solta ao lado
const PALMA_E2 = { armR: 0.3, bendR: -0.3, ...ik(-1, 110, 590), concha: 'e' };
const PALMA_D2 = { armL: 0.3, bendL: -0.3, ...ik(1, 490, 590), concha: 'd' };
const NAO2 = { armL: 0.3, bendL: -0.3, ...ikRamo(1, 350, 545, -ramoFora(1, 350, 545)), palmas: 'd', nao: true };   // [v68 · regra 3] mais à frente do peito (em 520 lia como aceno)   // a esquerda fica solta (nada no quadril)          // [regra 3] "não": a palma à frente do peito
const PEITO_P = { armL: 0.3, bendL: -0.3, ...ik(1, 330, 488) };   // [regra 82] a ≥ 2/3 do caminho do cinto ao queixo                // [regra 4] de pé: a mão direita no peito
const CONCHA = { ...ik(-1, 272, 452), ...ik(1, 328, 452) };
const CONCHA_P = { ...ik(-1, 262, 505), ...ik(1, 338, 505) };
// [v68 · regras 132/133] objeto carregado no PEITO, mãos dentro dos ombros, cotovelos ABAIXO do ombro (nunca em T, nunca na cintura)
const CESTO_V = 512;
const maoBaixo = (sd, u, v) => ikB(sd, u, v, ramoBaixo(sd, u, v));
const PEITO_C = { ...maoBaixo(-1, 274, 545), ...maoBaixo(1, 326, 545), segura: true };     // cesto no peito: as mãos por baixo do fundo
const PAO_V = 560, PAO_U = 15;                                                            // o pão no peito: as mãos POR BAIXO, perto do meio (cotovelos descem junto ao corpo)
const PAO_PEITO = { ...maoBaixo(-1, 300 - PAO_U, PAO_V), ...maoBaixo(1, 300 + PAO_U, PAO_V), segura: true };
const SL_PAO = ramoBaixo(-1, 300 - PAO_U, PAO_V), SR_PAO = ramoBaixo(1, 300 + PAO_U, PAO_V);   // [v68] concha à altura do peito (menino)                      // [regra 32] receber: as duas mãos juntas, à frente, para cima
const CAJADO = { ...ik(-1, 170, 650) };
// o pão novo cresce de 0 a 1,3 em 0,5 s e assenta em 1 (lição 048: crescimento visível, com luz atrás)
const regrow = (t, tg, base = 1) => t <= tg ? 0.001 : Math.max(0.001, base * (t < tg + 0.5 ? 1.3 * ease(t, tg, tg + 0.5) : 1.3 - 0.3 * ease(t, tg + 0.5, tg + 0.8)));

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => { m.visible = false; m.userData.dono = null; }); _gi[tp] = 0; }
  SOLTOS.forEach(o => o.visible = false); NUVENS.forEach(n => n.visible = true); AGUA.visible = false; SAI_09.forEach(m => m.visible = true);
  GRUPOS.forEach(s => s.m.visible = false); ANDAM.forEach(s => s.m.visible = false);
  C5.forEach((p, i) => { p.scale.set(1 / CX, 1, 1); p.position.set(POS5[i][0] / CX, p.userData.y0, POS5[i][2]); p.userData.esc = 1; p.visible = true; }); C2.forEach((f, i) => { f.scale.set(0.25 / CX, 0.25, 0.25); f.position.y = f.userData.y0; f.position.x = (i ? 0.115 : -0.115) / CX; f.position.z = 0.175; f.userData.esc = 0.25; });
  CESTAO.userData.P.forEach(p => { p.scale.setScalar(1); p.visible = true; }); CESTAO.userData.F.forEach(f => f.scale.setScalar(0.2));
  CREC_P.forEach(p => p.visible = false); MONTE_P.forEach(p => { p.visible = true; p.scale.setScalar(1); });
  CESTOS12.forEach((c, i) => c.position.y = hgt(GRADE[i][0], GRADE[i][1]));
  PAO_MAO.scale.setScalar(1.1);
  SPR_TILT = 0; scene.fog.near = 70; scene.fog.far = 320;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = [];
  _porta = null; _transf = null; _divide = null; _multPaes = []; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _mult = null; _conta = null; _ergue = null; _objBox = null; for (const k in _maos) delete _maos[k];
  let L = ambiente(AMB.manha);
  let _lago = false; const lago = () => { _lago = true; };
  const TARDE2 = () => { const r = ambiente(AMB.tarde, AMB.por, 0.55); return r; };   // [v68 · regra 136] o lago visto de cima reflete o pôr do sol (azul chapado lia como céu de meio-dia)

  if (t < 3.90) {
    // ——— 01 · "a galera descobriu onde Jesus tava e foi atrás": à beira do lago, Jesus anda (1 m/s) com Pedro e João; a multidão vem atrás, andando ———
    _cena = '01 seguem'; _foco = ['jesus']; _alt = 0.25;
    L = ambiente(AMB.manha); lago();
    const xj = -6.0 + 1.0 * t;
    camLin(t, 0, 3.90, [-0.6, 2.8, -15.95], [3.3, 2.8, -15.95], [-7.2, 0.9, -22.0], [-3.3, 0.9, -22.0], 42);
    pessoa('jesus', xj, -22.4, { e: 'alegre', blink: B(t, 1), look: -0.4, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('pedro', xj - 0.75, -23.3, { e: 'alegre', blink: B(t, 4), look: 0.5, ...SOLTO, ...passo(t, 6.5, 1.3) }, L);
    pessoa('joao', xj - 1.35, -21.6, { e: 'alegre', blink: B(t, 5), look: 0.5, ...SOLTO, ...passo(t, 6.5, 2.1) }, L);
    ANDAM.forEach(s => { const x = xj - 2.0 - s.a * 26, z = -24.8 + s.b * (4.5 + s.a * 8); if (x > xj - 3 && z > -22.0) return; sprPoe(s, x, z, andaFr(t, s)); });
  } else if (t < 6.75) {
    // ——— 02 · "e ele não fez cara feia não — acolheu geral": câmera fixa — dois homens chegam andando e Jesus, sorrindo, abre os braços em "acolheu" ———
    _cena = '02 acolheu'; _foco = ['jesus']; _alt = 0.25;
    L = ambiente(AMB.manha); lago();
    camAt([1.2, 1.6, -14.0], [1.2, 1.0, -21.2], 42);
    const ts = 5.45, k = clamp((t - 3.90) / (ts - 3.90));
    pessoa('jesus', JA[0], JA[1], { e: 'alegre', blink: B(t, 1), look: -0.7, ...misturaPose(SOLTO, ABRACO, ease(t, 5.45, 5.95)) }, L);
    pessoa('p1', lerp(0.15, 1.3, k), -21.0, { e: 'alegre', blink: B(t, 40), look: 0.8, ...SOLTO, ...(t < ts ? passoAte(t, ts) : {}) }, L);
    pessoa('p2', lerp(-0.35, 0.6, k), -22.3, { e: 'alegre', blink: B(t, 41), look: 0.8, ...SOLTO, ...(t < ts ? passoAte(t, ts, 6.5, 1) : {}) }, L);
    ANDAM.slice(0, 16).forEach((s, i) => sprPoe(s, -2.5 + i * 0.55 + rnd(i) * 0.3, -23.4 - (i % 3) * 0.55, FR.sit));
  } else if (t < 8.70) {
    // ——— 03 · "ficou falando sobre o reino de Deus": no platô, Jesus fala com a mão aberta; o povo em pé lá embaixo ———
    _cena = '03 reino'; _foco = ['jesus']; _alt = 0.40;
    L = ambiente(AMB.manha); lago(); grupos('pe');
    camMove(t, 6.75, 8.70, [0.3, 5.0, 17.6], [0.3, 5.0, 17.45], [0, 4.35, 13.2], [0, 4.35, 13.2], 40);
    pessoa('jesus', JS[0], JS[1], { e: fala(t, 6.82, 8.55, 'falaCalmo', 'calmo'), blink: B(t, 1), look: -0.3, ...misturaPose(SOLTO, PALMA_E2, ease(t, 7.0, 7.45)) }, L);
  } else if (t < 10.70) {
    // ——— 04 · "e ainda curando quem tava precisando": o homem curvado, de cajado; Jesus põe a mão no ombro dele; ele se endireita e ergue o braço, feliz ———
    _cena = '04 cura'; _foco = ['jesus', 'doente']; _alt = 0.25; _toques = [['jesus', 'doente']];
    L = ambiente(AMB.manha); lago(); grupos('pe');
    camMove(t, 8.70, 10.70, [-1.6, 5.25, 16.9], [-1.6, 5.25, 16.75], [-1.6, 4.4, 12.85], [-1.6, 4.4, 12.85], 44);
    const cura = ease(t, 9.3, 9.8), viva = ease(t, 9.85, 10.3);
    pessoa('doente', CD[0], CD[1], { e: cura > 0.5 ? 'alegre' : 'tired', blink: B(t, 9), look: -0.6, lean: -10 * (1 - cura), cajado: true,
      ...misturaPose({ ...CAJADO, armR: 0.3, bendR: -0.3 }, { ...CAJADO, armR: 2.5, bendR: -0.25 }, viva) }, L);
    poe('jesus', CJ[0], CJ[1]);
    const ida = ease(t, 8.75, 9.15) * (1 - ease(t, 9.6, 9.95)), H0 = naMao('jesus', 400, 690, 0, 0.05), OMB = poseCartao('doente', 226, 468);
    const Pm = H0.clone().lerp(OMB.clone().addScaledVector(praCam(OMB), 0.03), ida);
    pessoa('jesus', CJ[0], CJ[1], { e: 'alegre', blink: B(t, 1), look: 0.8, armL: 0.3, bendL: -0.3, ...maoVis('jesus', 1, Pm) }, L);
  } else if (t < 13.40) {
    // ——— 05 · "como se tempo e energia não fossem acabar nunca": do alto, Jesus no platô recebe uma fila sem fim de gente que vem andando; o dia passa (manhã → tarde) ———
    _cena = '05 sem fim'; _foco = ['jesus']; _alt = 0.10;
    L = ambiente(AMB.manha, AMB.meio, ease(t, 10.8, 13.3)); lago();   // [regra 23] a rampa fica na família azul → creme; a tarde entra no corte grupos('pe'); SPR_TILT = 0.3;
    camMove(t, 10.70, 13.40, [1.2, 7.2, 19.0], [1.2, 7.6, 19.4], [-2.0, 2.6, 5.0], [-2.0, 2.4, 4.6], 46);
    pessoa('jesus', JS[0], 12.6, { e: 'alegre', blink: B(t, 1), look: -0.6, ...PALMA_E2 }, L);
    ANDAM.slice(0, 30).forEach((s, i) => sprPoe(s, -24 + i * 1.25 + 1.1 * (t - 10.70), 4.0 + (i % 2) * 0.6, andaFr(t, s, 7)));
  } else if (t < 15.45) {
    // ——— 06 · "quando o dia já tava indo embora": do platô, o lago e o povo; o céu desce da tarde para o pôr do sol (em rampa) ———
    _cena = '06 entardece';
    L = ambiente(AMB.tarde, AMB.por, 0.55 * ease(t, 13.45, 15.4)); lago(); grupos('pe'); SPR_TILT = 0.2;
    limpaBordas(tt => camMove(tt, 13.40, 15.45, [1.5, 6.6, 12.3], [1.5, 6.75, 12.6], [-6, 0.4, -10], [-6, 0.6, -10], 46), 13.40, 15.45, t);   // [v68 · regra 105]
  } else if (t < 16.78) {
    // ——— 07 · "os doze chegaram": câmera fixa — Pedro, André e João vêm andando até Jesus, preocupados ———
    _cena = '07 doze'; _foco = ['jesus', 'pedro', 'andre']; _alt = 0.25;
    L = TARDE2(); lago(); grupos('pe');
    limpaBordas(tt => camAt([0.4, 4.6, 19.8], [0.4, 4.4, 13.3], 40), 15.45, 16.78, t);   // [v68 · regras 105/136]
    const k = clamp((t - 15.45) / 1.33);
    pessoa('jesus', 1.35, 13.2, { e: 'calmo', blink: B(t, 1), look: -0.7, ...SOLTO }, L);
    // [v68 rev2 · regras 6/105] Pedro e André chegam pela esquerda, lado a lado e na mesma profundidade (ninguém escondido atrás de ninguém, ninguém cortado na borda)
    pessoa('andre', lerp(-0.5, 0.18, k), 13.25, { e: 'confuso', blink: B(t, 6), look: 0.7, ...SOLTO, ...passo(t, 7, 1.3) }, L);
    pessoa('pedro', lerp(0.0, 0.68, k), 13.6, { e: 'confuso', blink: B(t, 4), look: 0.7, ...SOLTO, ...passo(t, 7) }, L);
  } else if (t < 19.75) {
    // ——— 08 · "manda esse povo embora pra arrumar comida e lugar pra dormir": Pedro, de perto, preocupado, aponta com a mão aberta para o povo ———
    _cena = '08 manda embora'; _foco = ['pedro']; _alt = 0.40;
    L = TARDE2(); lago(); grupos('pe');
    limpaBordas(tt => camMove(tt, 16.78, 19.75, [1.0, 5.0, 17.1], [1.0, 5.0, 16.95], [0.9, 4.45, 13.5], [0.9, 4.45, 13.5], 40), 16.78, 19.75, t);   // [v68 · regras 105/136]
    pessoa('pedro', PED[0], PED[1], { e: fala(t, 16.82, 19.6, 'falaMedo', 'medo'), blink: false, look: -0.4, ...misturaPose(SOLTO, PALMA_E2, ease(t, 17.1, 17.5)) }, L);
  } else if (t < 21.30) {
    // ——— 09 · "aqui é um deserto": Pedro abre a mão para o campo vazio, sem casa nenhuma, até os morros ———
    _cena = '09 deserto'; _foco = ['pedro']; _alt = 0.30;
    L = TARDE2(); SAI_09.forEach(m => m.visible = false);
    camMove(t, 19.75, 21.30, [-0.2, 5.15, 12.9], [-0.25, 5.15, 12.75], [6.0, 4.3, 17.0], [6.0, 4.3, 17.0], 42);
    pessoa('pedro', 2.2, 14.6, { e: fala(t, 19.8, 21.2, 'falaConfuso', 'confuso'), blink: false, look: 0.6, ...misturaPose(SOLTO, PALMA_D2, ease(t, 19.85, 20.25)) }, L);
  } else if (t < 23.95) {
    // ——— 10 · "aí Jesus, bem tranquilo, solta:": Jesus de perto, sereno, assente devagar ———
    _cena = '10 tranquilo'; _foco = ['jesus']; _alt = 0.40;
    L = TARDE2(); lago(); grupos('pe');
    limpaBordas(tt => camMove(tt, 21.30, 23.95, [-0.1, 4.95, 16.8], [-0.1, 4.95, 16.65], [0, 4.45, 13.2], [0, 4.45, 13.2], 38), 21.3, 23.95, t);   // [v68 · regras 105/136]
    const ac = t > 22.55 && t < 23.25 ? Math.sin((t - 22.55) / 0.7 * Math.PI) : 0;
    pessoa('jesus', JS[0], JS[1], { e: 'calmo', blink: B(t, 1), look: 0.3, aceno: 12 * ac, ...SOLTO }, L);
  } else if (t < 25.72) {
    // ——— 11 · "dá vocês mesmos de comer": Jesus fala com Pedro e abre a mão para ele ———
    _cena = '11 deem'; _foco = ['jesus', 'pedro']; _alt = 0.25;
    L = TARDE2(); lago(); grupos('pe');
    limpaBordas(tt => camMove(tt, 23.95, 25.72, [0.45, 4.85, 19.0], [0.45, 4.85, 18.85], [0.45, 4.3, 13.3], [0.45, 4.3, 13.3], 40), 23.95, 25.72, t);   // [v68 · regras 105/136]
    pessoa('jesus', JS[0], JS[1], { e: fala(t, 24.0, 25.6, 'falaCalmo', 'calmo'), blink: false, look: 0.8, ...misturaPose(SOLTO, PALMA_D2, ease(t, 24.05, 24.45)) }, L);
    pessoa('pedro', PED[0], PED[1], { e: 'confuso', blink: B(t, 4), look: -0.8, ...SOLTO }, L);
  } else if (t < 28.12) {
    // ——— 12 · "— e eu fico, não, para.": Pedro e André em choque; em "não", a palma à frente do peito; em "para", balançam a cabeça ———
    _cena = '12 nao para'; _foco = ['pedro', 'andre']; _alt = 0.25;
    L = TARDE2(); lago(); grupos('pe');
    limpaBordas(tt => camMove(tt, 25.72, 28.12, [1.35, 4.85, 19.0], [1.35, 4.85, 18.85], [1.35, 4.3, 13.4], [1.35, 4.3, 13.4], 40), 25.72, 28.12, t);   // [v68 · regras 105/136]
    // [v68 · regras 81/102] André já SEGURA a cestinha desde aqui (no 13 ela não aparece do nada); Pedro faz o "não" e volta ao braço solto antes do corte (o 13 começa com ele solto)
    const CcA = frente('andre', AND2[0], AND2[1], CESTO_V); poe('andre', AND2[0], AND2[1]);   // [v68 · regra 133] a cestinha no PEITO
    ['pedro', 'andre'].forEach((k, i) => { const [x, z] = k === 'pedro' ? PED : AND2, ng = t > 27.45 && t < 28.05 ? Math.sin((t - 27.45) * 16) * 9 * Math.sin((t - 27.45) / 0.6 * Math.PI) : 0;
      const k1 = ease(t, 26.6, 26.85), k2 = ease(t, 27.55, 27.95), br = k === 'andre' ? PEITO_C : (k2 > 0 ? retaB(NAO2, SOLTO, k2, true) : retaB(SOLTO, NAO2, k1, 'dentro'));
      pessoa(k, x, z, { e: t < 25.9 + i * 0.08 ? 'confuso' : 'choque', blink: false, look: i ? -0.3 : 0.3, nega: ng, ...br }, L); });
    poeCestinha(CcA, 'andre');
  } else if (t < 29.90) {
    // ——— 13 · "porque eles olham pro que tinham": André segura a cestinha NO PEITO; em "olham" os dois viram a cabeça e as pupilas para ela (regra 131) ———
    _cena = '13 olham'; _foco = ['pedro', 'andre']; _alt = 0.25;
    L = TARDE2(); lago(); grupos('pe');
    limpaBordas(tt => camMove(tt, 28.12, 29.90, [1.35, 4.85, 18.85], [1.35, 4.75, 18.15], [1.35, 4.3, 13.4], [1.35, 4.2, 13.4], 40), 28.12, 29.9, t);   // [v68 · regras 105/136]   // [v68 · regra 78] continua o movimento do 12
    const Cc = frente('andre', AND2[0], AND2[1], CESTO_V), ol = ease(t, 28.42, 28.82);
    pessoa('pedro', PED[0], PED[1], { e: 'sad', blink: B(t, 4), look: lerp(0.3, 0.8, ol), cima: -0.4 * ol, aceno: 7 * ol, ...SOLTO }, L);
    poe('andre', AND2[0], AND2[1]);
    pessoa('andre', AND2[0], AND2[1], { e: 'sad', blink: B(t, 6), look: lerp(-0.3, 0, ol), cima: -0.45 * ol, aceno: 8 * ol, ...PEITO_C }, L);
    poeCestinha(Cc, 'andre');
  } else if (t < 32.45) {
    // ——— 14 · "e era só cinco pães e dois peixes": INSERT da cestinha vista de cima (70°), nas mãos de André (mangas frias, ninguém meio cortado no quadro):
    //      cinco pães separados e dois peixes deitados na frente, acima da borda; cada pão dá um pulinho na sua vez (cinco), depois cada peixe (dois) ———
    _cena = '14 cinco e dois'; _obj = ['cestinha', [CESTINHA]]; _objMin = 0.10; _conta = { itens: [...C5, ...C2] }; _objBox = [['cestinha', [CESTINHA]]];
    L = TARDE2();
    poe('andre', AND2[0], AND2[1]); const Cc = frente('andre', AND2[0], AND2[1], CESTO_V); poeCestinha(Cc, 'andre');
    camMove(t, 29.90, 32.45, [Cc.x, Cc.y + 2.5, Cc.z + 0.91], [Cc.x, Cc.y + 2.42, Cc.z + 0.88], [Cc.x, Cc.y + 0.05, Cc.z], [Cc.x, Cc.y + 0.05, Cc.z], 38);
    { const yw = Math.atan2(cam.position.x - Cc.x, cam.position.z - Cc.z), Rr = camR();
      maoBorda(MAO_C, Cc.clone().addScaledVector(Rr, -0.35).add(V3(0, 0.035, 0)), -1, yw); maoBorda(MAO_D, Cc.clone().addScaledVector(Rr, 0.35).add(V3(0, 0.035, 0)), 1, yw); }
    C5.forEach((p, i) => { const a = t - (30.30 + i * 0.17), k = a > 0 && a < 0.18 ? Math.sin(a / 0.18 * Math.PI) : 0; p.position.x = POS5[i][0] / CX; if (i < 3) p.position.y = p.userData.y0 + 0.16 * k; else { p.position.y = p.userData.y0 + 0.06 * k; p.position.x += (i === 3 ? -1 : 1) * 0.06 * k / CX; p.position.z = POS5[i][2] + 0.012 * k; } });   // os de trás pulam para cima; os do meio para os lados (sem cobrir os de trás)   // [v68] pulinho ≥ 3% da altura na tela (a câmera está a 70°)
    C2.forEach((p, i) => { const a = t - (31.34 + i * 0.32), k = a > 0 && a < 0.24 ? Math.sin(a / 0.24 * Math.PI) : 0; p.position.y = p.userData.y0 + 0.04 * k; p.position.x = (i ? 0.115 : -0.115) / CX + (i ? 1 : -1) * 0.07 * k / CX; });   // o peixe pula para FORA (não cobre o pão do meio)
  } else if (t < 36.55) {
    // ——— 15 · "e ainda por cima tinha tipo cinco mil homens ali, fora o resto": do alto, a multidão em pé enche a planície; a câmera sobe e mostra cada vez mais ———
    _cena = '15 cinco mil';
    L = TARDE2(); lago(); grupos('pe'); SPR_TILT = 0.85;
    { const cf = tt => camMove(tt, 32.45, 36.55, [-12, 5.5, 6], [-12, 6.1, 6.3], [-12, 0, -15.8], [-12, 0, -16.6], 52); limpaBordasDenso('15', cf, 32.45, 36.55, t); nuvensDoPlano('15', cf, 32.45, 36.55, t); }   // [v68 rev3] mais baixo: o céu do pôr do sol e o horizonte no alto, o povo enche o quadro até embaixo; quem toca a borda em QUALQUER quadro sai do plano   // [v68 · regras 105/136] câmera mais baixa: o horizonte do pôr do sol entra no alto (o lago de cima lia como céu)
  } else if (t < 38.15) {
    // ——— 16 · "Jesus então manda todo mundo sentar": Jesus abre os braços com as palmas para baixo, falando; o povo em pé lá embaixo ———
    _cena = '16 manda sentar'; _foco = ['jesus']; _alt = 0.25;
    L = TARDE2(); lago(); grupos('pe');
    limpaBordas(tt => camMove(tt, 36.55, 38.15, [0.5, 5.5, 17.6], [0.5, 5.55, 17.75], [0, 3.6, 5], [0, 3.57, 4.7], 40), 36.55, 38.15, t);   // [v68 · regras 105/136]
    pessoa('jesus', JS[0], JS[1], { e: fala(t, 36.62, 38.1, 'falaCalmo', 'calmo'), blink: false, look: 0, ...misturaPose(SOLTO, SENTEM2, ease(t, 37.2, 37.65)) }, L);
  } else if (t < 40.05) {
    // ——— 17 · "sentar em grupos de cinquenta" (contraplano, de cima): a roda da frente senta (animado) e as rodas em volta sentam em onda ———
    _cena = '17 povo senta'; _foco = ['p1', 'p2', 'p3']; _alt = 0.22;
    L = TARDE2(); lago(); grupos('senta', t, 38.24, [0, -5]); SPR_TILT = 0.3;
    limpaTopo(tt => camMove(tt, 38.15, 40.05, [0, 2.9, -1.0], [0, 2.85, -1.15], [0, 0.75, -5.0], [0, 0.75, -5.0], 46), 38.15, 40.05, t);
    ['p1', 'p2', 'p3'].forEach((k, i) => { const [x, z] = HERO[k], ch = ease(t, 38.30 + i * 0.12, 38.78 + i * 0.12);
      pessoa(k, x, z, { e: 'alegre', blink: B(t, 40 + i), look: (i - 1) * 0.4, chao: ch, ...retaB(SOLTO, JOELHOS, ch, 'fora') }, L); });
  } else if (t < 41.55) {
    // ——— 18 · "pega o pouco que tinha": André mostra a cestinha no PEITO; Jesus estende a mão esquerda, ENCOSTA num pão e o ergue; as duas mãos o seguram no peito
    //      (regra 102: pegar começa e termina no mesmo plano). André sai de lado e a câmera chega perto (ninguém fica cortado ao meio no último quadro) ———
    L = TARDE2(); lago(); grupos('sit');
    const AX = -0.72, anda = false;   // [v68 rev2] André fica com a cesta (os pães dela são a régua do tamanho)
    poe('andre', AX, AND[1]); poe('jesus', JS[0], JS[1]);
    const Ca = frente('andre', AX, AND[1], CESTO_V), Pc = frente('jesus', JS[0], JS[1], PAO_V, 0.1);
    const camF = tt => { const zz = 0; camAt([lerp(-0.4, Pc.x + 0.04, zz), lerp(4.85, Pc.y + 0.5, zz), lerp(18.4, Pc.z + 2.6, zz)], [lerp(-0.4, Pc.x, zz), lerp(4.3, Pc.y + 0.45, zz), lerp(13.3, Pc.z, zz)], lerp(40, 38, zz)); };
    limpaBordas(camF, 40.05, 41.55, t);
    pessoa('andre', AX, AND[1], { e: 'alegre', blink: B(t, 6), look: 0.7, ...PEITO_C, ...(anda ? passo(t, 7) : {}) }, L);
    poeCestinha(Ca, 'andre');
    const pa = C5[2], Pw = pa.getWorldPosition(V3()), TOCA = 40.42, alc = ease(t, 40.1, TOCA), sobe = ease(t, TOCA + 0.03, 40.85), junta = ease(t, 40.55, 40.85);
    const gs = lerp(1, PAO_GS, sobe), Pd = Pc.clone().add(V3(0, -0.0435 * PAO_GS, 0)), Pl = t < TOCA ? Pw : Pw.clone().lerp(Pd, sobe), Rr = camR();   // [v68] o pão CRESCE nas mãos de Jesus enquanto sobe (sem troca de tamanho num quadro)
    if (t >= TOCA) { pa.visible = false; PAO_G.visible = true; PAO_G.position.copy(Pl); PAO_G.scale.setScalar(gs); PAO_G.rotation.set(0, yawDe(cards.jesus.m), 0); }
    const ctr = Pl.clone().add(V3(0, 0.0435 * gs, 0)), [uL, vL] = noDesenho('jesus', ctr.clone().addScaledVector(Rr, -0.036).add(V3(0, -0.012, 0))), [uR, vR] = noDesenho('jesus', ctr.clone().addScaledVector(Rr, 0.036).add(V3(0, -0.012, 0)));
    const sL = bracoPos(SOLTO, -1).mao, sR = bracoPos(SOLTO, 1).mao, kL = t < TOCA ? alc : 1;
    pessoa('jesus', JS[0], JS[1], { e: 'alegre', blink: B(t, 1), look: lerp(-0.5, 0, ease(t, 40.85, 41.25)), ...ikB(-1, lerp(sL[0], uL, kL), lerp(sL[1], vL, kL), SL_PAO), ...ikB(1, lerp(sR[0], uR, junta), lerp(sR[1], vR, junta), SR_PAO), segura: t >= TOCA }, L);
    _cena = '18 pega'; _foco = ['jesus', 'andre']; _alt = 0.25;   // [v68 rev2] plano a dois sem aproximação: o pão fica legível no close do 19 e do 20a
  } else if (t < 43.80) {
    // ——— 19 · "olha pro céu, agradece": Jesus segura o pão no PEITO (cotovelos abaixo do ombro) e olha para o alto; contraluz quente atrás dos ombros
    //      (close: regra 128, sem coluna); no fim a cabeça volta para o pão (o 20a começa com o mesmo rosto) ———
    _cena = '19 agradece'; _foco = ['jesus']; _alt = 0.40; _ergue = { k: 'jesus', obj: PAO_G }; if (t >= 41.95 && t < 43.1) _cima = ['jesus'];
    L = TARDE2(); lago(); grupos('sit');
    { const P0 = frente('jesus', JS[0], JS[1], PAO_V, 0.1); camMove(t, 41.55, 43.80, [P0.x + 0.2, P0.y + 0.15, P0.z + 2.2], [P0.x + 0.2, P0.y + 0.15, P0.z + 2.1], [P0.x, P0.y + 0.62, P0.z], [P0.x, P0.y + 0.64, P0.z], 42); }   // [v68 rev2] de baixo, mais perto: o pão legível
    poe('jesus', JS[0], JS[1]);
    const Pc = frente('jesus', JS[0], JS[1], PAO_V, 0.1), volta = 1 - ease(t, 43.1, 43.45);
    pessoa('jesus', JS[0], JS[1], { e: 'alegre', blink: false, look: 0, cima: 1.1 * ease(t, 41.6, 41.95) * volta, aceno: 6 * ease(t, 42.6, 43.0) * volta, ...PAO_PEITO }, L);
    PAO_G.visible = true; PAO_G.position.copy(Pc).add(V3(0, -0.0435 * PAO_GS, 0)); PAO_G.scale.setScalar(PAO_GS); PAO_G.rotation.set(0, yawDe(cards.jesus.m), 0);
    { const P = atras(poseCartao('jesus', 300, 505), 0.15), o = 0.75 * ease(t, 42.0, 42.9), Rr = camR(); for (const sd of [-1, 1]) { const Q = P.clone().addScaledVector(Rr, sd * 0.24); glowT('p', Q.x, Q.y, Q.z, 0.75, o, 1.4); } }
  } else if (t < 44.62) {
    // ——— 20a · "parte": Jesus de perto (cabeça inteira, o mesmo rosto do 19), o MESMO pão nas duas mãos no peito; em "parte" (43,98) as metades nascem ENCOSTADAS
    //      e se afastam em 0,35 s, girando até o miolo ficar para a câmera; antebraços abaixo do ombro (regras 43/44/132/134) ———
    _cena = '20a parte'; _foco = ['jesus']; _alt = 0.40; _obj = ['pão partido', [PAO_G, MEIO_GE, MEIO_GD]]; _objMin = 0.10; _objBox = [['pão partido', [PAO_G, MEIO_GE, MEIO_GD]]];
    L = TARDE2(); lago(); grupos('sit');
    const Pc = frente('jesus', JS[0], JS[1], PAO_V, 0.1);
    camMove(t, 43.80, 44.62, [Pc.x + 0.04, Pc.y + 0.44, Pc.z + 1.7], [Pc.x + 0.04, Pc.y + 0.44, Pc.z + 1.64], [Pc.x, Pc.y + 0.42, Pc.z], [Pc.x, Pc.y + 0.42, Pc.z], 38);
    poe('jesus', JS[0], JS[1]);
    const ab = ease(t, 43.98, 44.33), sep = 0.05 * ab, rot = 1.15 * ab, du = PAO_U + 20 * ab;   // as mãos acompanham as metades; cotovelos abaixo do ombro
    pessoa('jesus', JS[0], JS[1], { e: 'alegre', blink: false, look: 0, ...ikB(-1, 300 - du, PAO_V, SL_PAO), ...ikB(1, 300 + du, PAO_V, SR_PAO), segura: true }, L);
    const y0 = yawDe(cards.jesus.m), Rr = camR();
    if (t < 43.98) { PAO_G.visible = true; PAO_G.position.copy(Pc).add(V3(0, -0.0435 * PAO_GS, 0)); PAO_G.scale.setScalar(PAO_GS); PAO_G.rotation.set(0, y0, 0); }
    else for (const [M, sd] of [[MEIO_GE, -1], [MEIO_GD, 1]]) { M.visible = true; M.position.copy(Pc).addScaledVector(Rr, sd * sep); M.rotation.set(0.15 * ab, y0 + sd * rot, 0); }
    _divide = { partes: [MEIO_GE, MEIO_GD], t0: 43.98 };
  } else if (t < 45.95) {
    // ——— 20b · "e vai entregando pros discípulos": INSERT das mãos (ninguém meio cortado): a mão de Jesus (manga clara, palma para cima) traz a metade de fora do quadro
    //      e a pousa NO TOPO do cesto que Pedro segura (mangas azuis); o miolo fica para cima, à vista; trajeto linear sem salto (regras 45/47/97) ———
    _cena = '20b entrega'; _obj = ['metade do pão', [MEIO_GD]]; _objMin = 0.10; _objBox = [['metade do pão', [MEIO_GD]]];
    L = TARDE2();
    const Cb = V3(1.2, hgt(1.2, 13.6) + 0.95, 13.6), Lk = Cb.clone().add(V3(-0.02, 0.3, 0.02));
    camMove(t, 44.62, 45.95, [Lk.x, Lk.y + 0.98, Lk.z + 1.02], [Lk.x, Lk.y + 0.94, Lk.z + 0.98], [Lk.x, Lk.y, Lk.z], [Lk.x, Lk.y, Lk.z], 38);   // insert do TOPO do cesto (o pedaço ≥ 10%)
    CESTAO.visible = true; CESTAO.position.copy(Cb); CESTAO.rotation.set(0, 0.4, 0); CESTAO.updateMatrixWorld(true);
    const yw = Math.atan2(cam.position.x - Cb.x, cam.position.z - Cb.z), Rr = camR();
    const ORI = Cb.clone().addScaledVector(Rr, -0.05).add(V3(0, 0.6, 0.12)), DST = Cb.clone().add(V3(-0.01, 0.41, 0.13));   // pousa EM CIMA dos pães da frente (o miolo à vista)
    const ida = clamp((t - 44.64) / 0.66), volta = ease(t, 45.45, 45.9), solta = t >= 45.32;
    const Pm = solta ? DST : ORI.clone().lerp(DST, ida), Hm = Pm.clone().add(V3(0, -0.085, -0.06));   // a palma POR BAIXO do pedaço (o miolo fica livre)
    MAO_J.visible = true;
    if (!solta) { MAO_J.position.copy(Hm); MAO_J.rotation.set(0, yw, Math.PI); }
    else { const k1 = ease(t, 45.34, 45.55), k2 = ease(t, 45.5, 45.92), A = DST.clone().add(V3(0, -0.085, -0.06)), Bq = DST.clone().addScaledVector(Rr, -0.2).add(V3(0, -0.06, -0.16)), Cq = Bq.clone().addScaledVector(Rr, -0.5).add(V3(0, 0.05, 0));
      MAO_J.position.copy(A.lerp(Bq, k1).lerp(Cq, k2));   // [v68 rev2] desce, sai para o lado e para trás do pão; depois sai do quadro
      const qa = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yw, Math.PI)), qb = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yw + Math.PI, 0)); MAO_J.quaternion.slerpQuaternions(qa, qb, k1); }
    MEIO_GD.visible = true; MEIO_GD.position.copy(Pm); MEIO_GD.rotation.set(-0.55, yw + Math.PI / 2, 0);   // o miolo virado para a câmera o caminho todo
    _dar = { nome: 'a metade do pão para o cesto de Pedro', obj: MEIO_GD, destino: DST, origem: ORI, palavra: 45.32, desde: 44.62 };
  } else if (t < 47.05) {
    // ——— 21 · "distribuírem": de cima (rodas sentadas, regras 1/57), Pedro em pé oferece o cesto, baixo; a mulher sentada da roda estica a mão, tira um pão
    //      e o traz para perto do peito, na mão em CONCHA (regra 32). O pão sai do cesto (some de lá: um dono por quadro, regra 46) e anda com a mão dela ———
    _cena = '21 distribuem'; _foco = ['pedro', 'p2']; _alt = 0.25; _prot = 'pedro';
    L = TARDE2(); lago(); grupos('sit'); SPR_TILT = 0.3;
    const P2 = HERO.p2, PX = [P2[0] + 0.55, P2[1] - 0.5];   // [v68] Pedro ATRÁS dela: o cesto fica atrás do cartão e a mão dela passa NA FRENTE do cesto
    limpaTopo(tt => camMove(tt, 45.95, 47.05, [0.27, 2.95, -1.95], [0.27, 2.92, -2.05], [0.25, 0.8, -5.0], [0.25, 0.8, -5.0], 44), 45.95, 47.05, t);
    poe('pedro', ...PX); poe('p2', ...P2);
    _pose.p2 = { ch: 1 };   // o rosto/ombro real dela (sentada) para as contas antes do pessoa()
    const Ck = naMao('pedro', 245, 670, 0, 0.3);
    CESTAO.visible = true; CESTAO.position.copy(Ck).add(V3(0, -0.13, 0)); CESTAO.rotation.set(0, 0.2, 0); CESTAO.updateMatrixWorld(true);
    pessoa('pedro', ...PX, { e: 'alegre', blink: false, look: -0.7, ...seguraCesto('pedro', Ck, 0.2) }, L);
    const pa = CESTAO.userData.P[0], Pg = pa.getWorldPosition(V3()), [ug, vg] = noDesenho('p2', Pg, 330), FIM = [372, 455];
    const ida = ease(t, 45.98, 46.3), volta = ease(t, 46.36, 46.72), pegou = t >= 46.32;
    const h = pegou ? [lerp(ug, FIM[0], volta), lerp(vg, FIM[1], volta)] : [lerp(360, ug, ida), lerp(600, vg, ida)];
    pessoa('p2', ...P2, { e: 'alegre', blink: false, look: 0.7, cima: 0.2, chao: 1, ...ik(-1, 190, 640), ...ikB(1, h[0], h[1], ramoFora(1, 372, 455)), concha: pegou ? 'd' : undefined }, L);
    if (pegou) { pa.visible = false; PAO_MAO.visible = true; PAO_MAO.scale.setScalar(1.15); PAO_MAO.position.copy(naMao('p2', h[0], h[1] - 20, 330, 0.1)); }
    _dar = { nome: 'o pão para a roda', obj: pegou ? PAO_MAO : pa, destino: naMao('p2', FIM[0], FIM[1] - 20, 330, 0.1), palavra: 46.75, desde: 46.32, recebe: 'p2' };
    _objBox = [['cesto', [CESTAO]]];
  } else if (t < 48.52) {
    // ——— 22 · "e o mais doido?": o cesto na grama, de perto — duas mãos da roda tiram pão, um depois do outro, e cada vez um pão novo cresce no lugar ———
    _cena = '22 mais doido'; _obj = ['cesto', [CESTAO]]; _objMin = 0.10; _objBox = [['cesto', [CESTAO]]];
    L = TARDE2(); lago(); grupos('come');
    const Cb = V3(BASK[0], hgt(...BASK), BASK[1]);
    camMove(t, 47.05, 48.52, [Cb.x + 0.05, Cb.y + 1.55, Cb.z + 1.33], [Cb.x + 0.04, Cb.y + 1.52, Cb.z + 1.29], [Cb.x, Cb.y + 0.2, Cb.z], [Cb.x, Cb.y + 0.2, Cb.z], 36);   // [v68] mais perto: o pão novo chega a ≥ 10% (o cesto inteiro, a ≥ 5% das bordas)   // [v68 · regra 65] o cesto INTEIRO, a ≥ 5% das bordas
    CESTAO.visible = true; CESTAO.position.copy(Cb); CESTAO.rotation.set(0, 0.2, 0); CESTAO.updateMatrixWorld(true);
    [[MAO_A, PAO_MAO, 1, 47.08, 47.45, 0.0], [MAO_B, PAO_MAO2, 2, 47.65, 48.02, 0.5]].forEach(([M, Pm3, ip, ta, tg, rot]) => {
      const pa = CESTAO.userData.P[ip], P0 = pa.getWorldPosition(V3()), f = praCam(P0);
      const fora = P0.clone().add(V3(0.3, 0.32, rot ? -0.12 : 0.06)), pega = P0.clone().add(V3(0, 0.06, 0)).addScaledVector(f, 0.02);
      const Pm = t < ta + 0.24 ? fora.clone().lerp(pega, ease(t, ta, ta + 0.22)) : pega.clone().lerp(fora, ease(t, ta + 0.26, ta + 0.5));
      M.visible = t > ta && t < ta + 0.5; M.position.copy(Pm); M.rotation.set(0, Math.atan2(f.x, f.z) + rot, 0);
      if (t > ta + 0.24 && t < ta + 0.5) { Pm3.visible = true; Pm3.position.copy(Pm).add(V3(0, -0.06, 0)); Pm3.scale.setScalar(1.35 / 1.1); }
      if (t > ta + 0.24) { pa.scale.setScalar(regrow(t, tg, 1.1));   // [v68] o pão novo cresce no topo, na frente, até ≥ 10%
        const Bk = P0.clone().addScaledVector(f, -0.08).add(V3(0, 0.03, 0)); glow(Bk.x, Bk.y, Bk.z, 0.42, 0.75 * Math.sin(Math.PI * clamp((t - tg) / 0.8))); }
      pa.userData.s = 1.35 * 1.1;
      if (t >= tg && t < tg + 0.8) _multPaes.push(pa); if (t >= tg && t < tg + 0.5) _mult = { nome: `o pão novo do cesto (${ip})`, pao: pa, cesta: [CESTAO], maos: [MAO_A, MAO_B] }; });
  } else if (t < 51.22) {
    // ——— 23 · "todo mundo comeu até ficar satisfeito": a roda sentada (câmera alta) come o pão; em "satisfeito" as mãos vão à barriga ———
    _cena = '23 comeu'; _foco = ['p1', 'p2', 'p3']; _alt = 0.22;
    L = TARDE2(); lago(); grupos('come'); SPR_TILT = 0.3;
    limpaTopo(tt => camMove(tt, 48.52, 51.22, [0, 2.35, -1.12], [0, 2.35, -1.25], [0, 0.6, -5.05], [0, 0.6, -5.05], 50), 48.52, 51.22, t);
    CESTAO.visible = true; CESTAO.position.set(BASK[0], hgt(...BASK), BASK[1]); CESTAO.rotation.set(0, 0.2, 0);
    ['p1', 'p2', 'p3'].forEach((k, i) => { const [x, z] = HERO[k], bm = ease(t, 50.15 + i * 0.1, 50.6 + i * 0.1); let m = 0.5 + 0.5 * Math.sin((t - 48.52) * 4.2 + i * 2.2), e = 'alegre', mord = false;
      let morde = 0; if (k === 'p2') { morde = ease(t, 48.78, 49.12) * (1 - ease(t, 49.45, 49.85)); m = 0; e = t > 48.8 && t < 49.14 ? 'falaAlegre' : 'alegre'; mord = t >= 49.18; }   // [v68] ela MORDE na palavra "comeu" (49,20): a boca abre, o pão chega à boca, a boca fecha e o pão fica mordido
      const COME = { ...ik(-1, 250, 650), ...ikB(1, lerp(390, 340, m), lerp(580, 345, m), ramoBaixo(1, 340, 345)) };   // [regra 48] ramo fixo
      pessoa(k, x, z, { e, blink: B(t, 41 + i), look: (i - 1) * 0.4, chao: 1, lean: -4 * bm, ...retaB(COME, BARRIGA, bm, true), paoMao: bm < 0.5 && !(morde > 0) ? 'd' : undefined, paoMordido: mord, morde }, L); });
  } else if (t < 53.05) {
    // ——— 24 · "e ainda sobrou tanto que encheram…": Pedro passa com o cesto; o homem sentado pega dois pedaços da grama, um de cada vez, e põe no cesto, que fica cheio ———
    _cena = '24 sobrou'; _foco = ['pedro', 'p3']; _alt = 0.22;
    L = TARDE2(); lago(); grupos('feliz'); SPR_TILT = 0.2;
    limpaTopo(tt => camMove(tt, 51.22, 53.05, [1.18, 2.45, -0.1], [1.18, 2.45, -0.2], [1.0, 0.55, -4.95], [1.0, 0.55, -4.95], 40), 51.22, 53.05, t);
    const PX = [1.12, -4.85]; poe('pedro', ...PX); poe('p3', ...HERO.p3);   // [v68] Pedro mais perto: o braço de quem põe o pedaço dobra (não fica reto na horizontal)
    const Ck = naMao('pedro', 300, 680, 0, 0.3).add(V3(-0.12, -0.2, 0));
    CREC.visible = true; CREC.position.copy(Ck);
    pessoa('pedro', ...PX, { e: 'alegre', blink: false, look: -0.6, ...seguraCesto('pedro', Ck, 0.22, 0, 0.2) }, L);
    const D = Ck.clone().add(V3(0, 0.3, 0)), REP = { ...ikOut(-1, 262, 640), ...ikOut(1, 350, 640) };
    const viagens = [[V3(HERO.p3[0] - 0.05, hgt(...HERO.p3) + 0.07, HERO.p3[1] + 0.42), 51.25, SOBRAS[0]], [V3(HERO.p3[0] + 0.25, hgt(...HERO.p3) + 0.07, HERO.p3[1] + 0.38), 52.0, SOBRAS[2]]];
    let alvo = REP, dentro = 0;
    viagens.forEach(([G, a, S]) => { const desce = ease(t, a, a + 0.3), sobe = ease(t, a + 0.35, a + 0.65), volta = ease(t, a + 0.68, a + 0.85), P = G.clone().lerp(D, sobe);
      if (t > a && t < a + 0.85) { const [u, v] = noDesenho('p3', t < a + 0.33 ? G : P, 330), k = desce * (1 - volta); alvo = { ...ikOut(-1, 262, 640), ...ikB(1, lerp(350, u, k), lerp(640, v, k), ramoFora(1, 350, 640)) }; }   // [v68 · regra 48] ramo FIXO do cotovelo
      S.visible = t < a + 0.66; S.position.copy(t < a + 0.33 ? G : P); S.rotation.set(0.2, 1.2, 0.1); if (t >= a + 0.66) dentro++; });
    CREC_P.forEach((p, i) => p.visible = i < 3 + 2 * dentro);   // [v68] o volume SOBE no cesto a cada pedaço
    pessoa('p3', ...HERO.p3, { e: 'alegre', blink: false, look: 0.6, chao: 1, ...alvo }, L);
    poe('p1', ...HERO.p1); pessoa('p1', ...HERO.p1, { e: 'alegre', blink: B(t, 41), look: 0.5, chao: 1, ...BARRIGA }, L);
  } else if (t < 55.45) {
    // ——— 25 · "doze cestos com os pedaços": do ALTO (60°), os doze cestos numa grade 3×4 sem sobreposição, enchendo o quadro; cada um dá um pulinho na sua vez (doze) ———
    _cena = '25 doze cestos';
    L = TARDE2();
    const y0 = hgt(8.91, -1.34);
    camMove(t, 53.05, 55.45, [8.91, y0 + 4.95, 0.95], [8.91, y0 + 4.8, 0.88], [8.91, y0 + 0.12, -1.34], [8.91, y0 + 0.12, -1.34], 44);   // 65°: a grade enche o quadro sem sobrepor
    _objBox = CESTOS12.map((c, i) => [`cesto ${i + 1}`, [c]]); _conta = { itens: CESTOS12, caixa: true };
    CESTOS12.forEach((c, i) => { c.visible = true; const a = t - (53.12 + i * 0.1); c.position.y = hgt(GRADE[i][0], GRADE[i][1]) + (a > 0 && a < 0.22 ? Math.sin(a / 0.22 * Math.PI) * 0.1 : 0); });
  } else if (t < 58.80) {
    // ——— 26 · "no fim, fica aquela sensação quieta e forte": ao pôr do sol (em rampa) — os doze cestos na grama, o povo sentado, quieto ———
    _cena = '26 sensacao';
    L = ambiente(AMB.tarde, AMB.por, lerp(0.55, 1, ease(t, 55.5, 58.7))); lago(); grupos('sit'); SPR_TILT = 0.4;
    camMove(t, 55.45, 58.80, [9.1, 2.45, 5.8], [9.1, 2.55, 5.0], [9.1, 0.5, -1.7], [9.1, 0.5, -1.7], 44);   // [v68] corte para o plano aberto, de outro ângulo
    CESTOS12.forEach(c => c.visible = true); _objBox = CESTOS12.map((c, i) => [`cesto ${i + 1}`, [c]]);
    pessoa('pedro', 9.65, -3.75, { e: 'alegre', blink: B(t, 4), look: 0.2, ...SOLTO }, L); pessoa('andre', 8.45, -3.85, { e: 'alegre', blink: B(t, 6), look: 0.4, ...SOLTO }, L);   // os mesmos do plano 25, quietos
  } else if (t < 61.40) {
    // ——— 27 · "de que, quando o cuidado entra na cena": Jesus dá um pão ao menino; o pão vai da mão dele até as mãos em concha do menino, e chega em "cena" ———
    _cena = '27 cuidado'; _foco = ['jesus', 'menino']; _alt = 0.25;
    L = ambiente(AMB.por); lago(); grupos('sit'); SPR_TILT = 0.2;
    limpaBordas(tt => camMove(tt, 58.80, 61.40, [0.05, 1.75, 1.6], [0.05, 1.75, 1.45], [0.05, 1.0, -2.4], [0.05, 1.0, -2.4], 40), 58.80, 61.40, t);   // [v68 · regra 105]
    pessoa('menino', MC[0], MC[1], { e: 'alegre', blink: B(t, 7), look: -0.6, cima: 0.3, ...CONCHA_P, concha: true }, L);   // [v68 · regras 82/85/97] concha no PEITO desde o 1º quadro (o menino não aparece antes; a subida passava pelo quadril e a 452 o pão ia à boca)
    poe('jesus', JC[0], JC[1]);
    const H0 = naMao('jesus', 330, 560, 0, 0.1), Dm = poseCartao('menino', 300, 500).addScaledVector(praCam(poseCartao('menino', 300, 500)), 0.06);   // [v68 · regra 135] o pão sai do PEITO de Jesus (≥ 0,25 m da concha)   // [v68] a mão de Jesus já à frente, cotovelo baixo; o pão pousa na concha, longe da boca
    const vai = ease(t, 59.9, 60.5), volta = ease(t, 60.75, 61.15);
    const Pp = H0.clone().lerp(Dm, vai), Pmao = t < 60.6 ? Pp : Dm.clone().lerp(H0, volta);
    { const [u, v] = noDesenho('jesus', Pmao.clone().add(V3(0, -0.04, 0))), [u0, v0] = noDesenho('jesus', H0.clone().add(V3(0, -0.04, 0)));
      pessoa('jesus', JC[0], JC[1], { e: 'alegre', blink: B(t, 1), look: 0.6, armL: 0.3, bendL: -0.3, ...ikB(1, u, v, -ramoBaixo(1, u0, v0)) }, L); }   // [regra 48] ramo fixo
    PAO_MAO.visible = true; PAO_MAO.position.copy(t < 60.6 ? Pp : Dm); PAO_MAO.scale.setScalar(1.1);
    _dar = { nome: 'o pão', obj: PAO_MAO, destino: Dm, origem: H0, palavra: 60.56, desde: 58.8 };
  } else if (t < 64.65) {
    // ——— 28 · "o 'não tem' vira 'tem até demais'": um cesto vazio na grama, de perto; em "vira" os pães crescem um a um, com luz atrás, até transbordar em "demais" ———
    _cena = '28 vira'; _obj = ['cesto', [CVAZIO]]; _objMin = 0.10; _objBox = [['cesto que enche', [CVAZIO]]];
    L = ambiente(AMB.por); grupos('sit');
    const Cv = V3(VAZ[0], hgt(...VAZ), VAZ[1]);
    camMove(t, 61.40, 64.65, [Cv.x, Cv.y + 1.40, Cv.z + 1.62], [Cv.x, Cv.y + 1.48, Cv.z + 1.54], [Cv.x, Cv.y + 0.22, Cv.z], [Cv.x, Cv.y + 0.24, Cv.z], 38);   // [v68 · regra 65] o cesto INTEIRO
    CVAZIO.visible = true; CVAZIO.position.copy(Cv); CVAZIO.rotation.set(0, 0.3, 0);
    let topo = null;
    MONTE_P.forEach((p, i) => { const ti = 62.72 + i * 0.06, k = t < ti ? 0 : (t < ti + 0.3 ? 1.15 * ease(t, ti, ti + 0.3) : 1.15 - 0.15 * ease(t, ti + 0.3, ti + 0.45));
      p.visible = k > 0.01; p.scale.setScalar(Math.max(0.001, k)); if (p.visible) { const P = p.getWorldPosition(V3()).add(V3(0, 0.06 * k, 0)); if (!topo || P.y > topo.y) topo = P; } });
    CVAZIO.updateMatrixWorld(true);
    const f = praCam(Cv), Bk = Cv.clone().addScaledVector(f, -0.3).add(V3(0, 0.75, 0)); glow(Bk.x, Bk.y, Bk.z, 1.15,   // [v68] mais alto: o quadro do brilho não corta no chão (borda reta atrás do cesto)
       0.4 * ease(t, 62.6, 63.4) * (1 - 0.6 * ease(t, 64.0, 64.55)));   // [v68 · regra 15] pico menor e baixa antes do corte para o 29 (antes: 169 → 130, variação 39,5 em 0,5 s)
    const P0 = CVAZIO.userData.forro.getWorldPosition(V3());
    _transf = { nome: 'cesto que enche', objs: MONTE_P.filter(p => p.visible), P0, P: topo || P0, naPalavra: t >= 63.2, fim: t >= 64.3 };
  } else {
    // ——— 29 · "de um jeito que dá um nó no peito": Jesus, de perto, ao pôr do sol — a mão no peito; uma luz quente acende atrás do peito em "nó" ———
    _cena = '29 peito'; _foco = ['jesus']; _alt = 0.40;
    L = ambiente(AMB.por); lago(); grupos('sit'); SPR_TILT = 0.2;
    camMove(t, 64.65, DUR, [0.0, 1.8, 0.95], [0.0, 1.8, 0.75], [JC[0], 1.35, JC[1]], [JC[0], 1.35, JC[1]], 38);
    pessoa('jesus', JC[0], JC[1], { e: t < 65.6 ? 'alegre' : 'serenoSorri', blink: t < 65.6 ? B(t, 1) : false, look: 0, ...retaB(SOLTO, PEITO_P, ease(t, 64.8, 65.05)) }, L);
    glowPeito('jesus', 0.6 * ease(t, 65.3, 66.2), 0.95, 560);
  }

  if (TESTE) testeQuebra(TESTE, t);   // só nos testes da AUDIT (?teste=…): cada caso PRECISA falhar
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  for (const s of GRUPOS) if (s.m.visible) sprVira(s); for (const s of ANDAM) if (s.m.visible) sprVira(s);
  if (_lago) { AMP = 0.035; agua(t, AGUA_COR[0], AGUA_COR[1]); }
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}

// casos que PRECISAM falhar, um por regra (node audit-teste.mjs historias/067-lucas9-paes <teste> <a> <b>)
function testeQuebra(T, t) {
  const c = k => cards[k].m;
  // — regras herdadas —
  if (T === 'cortado' && _cena.startsWith('11')) c('pedro').position.x += 0.9;
  if (T === 'bloqueado' && _cena.startsWith('11')) { const P = c('jesus').position, d = cam.position.clone().sub(P).setY(0).normalize(); c('pedro').position.set(P.x + d.x * 1.0, P.y, P.z + d.z * 1.0); }
  if (T === 'citado' && _cena.startsWith('10')) _foco = [];
  if (T === 'planoCurto' && _cena.startsWith('10') && t > 22.5 && t < 22.9) _cena = '10b curto';
  if (T === 'brilho' && _cena.startsWith('10')) { const k = ease(t, 22.4, 22.6); hemi.intensity *= 1 + 9 * k; key.intensity *= 1 + 6 * k; }   // clarão em 0,2 s
  if (T === 'disco' && _cena.startsWith('19')) glowT('p', JS[0] - 0.9, 5.6, JS[1] - 1.5, 1.0, 0.8);
  if (T === 'aureola' && _cena.startsWith('19')) coluna('p', JS[0], JS[1] - 0.6, 3.5, 0.8, 0.9);
  if (T === 'fala' && _cena.startsWith('11')) fala(t, 0, 1, 'falaCalmo', 'alegre');
  if (T === 'focus' && _cena.startsWith('12')) _pose.pedro.e = 'focus';
  if (T === 'dar' && _cena.startsWith('27') && _dar) _dar.destino = _dar.destino.clone().add(V3(0, 0.5, 0));
  if (T === 'transfParado' && _cena.startsWith('28') && _transf) _transf.P = _transf.P0.clone();
  if (T === 'ajoelhado' && _cena.startsWith('11')) _pose.pedro.aj = 1;
  // — regras novas da 067 —
  if (T === 'chaoBaixo' && _cena.startsWith('23')) camAt([cam.position.x, 1.0, cam.position.z], [_alvo.x, 0.6, _alvo.z], cam.fov);   // y − alvo = 0,4: sentado no chão visto de frente
  if (T === 'multFora' && _cena.startsWith('22')) camAt([cam.position.x, cam.position.y, cam.position.z], [_alvo.x - 0.7, _alvo.y, _alvo.z], cam.fov);   // a câmera olha para o lado: o pão novo sai do quadro
  if (T === 'multLonge' && _cena.startsWith('22')) { const d = cam.position.clone().sub(_alvo).multiplyScalar(6); camAt([_alvo.x + d.x, _alvo.y + d.y, _alvo.z + d.z], [_alvo.x, _alvo.y, _alvo.z], cam.fov); }
  if (T === 'multMao' && _cena.startsWith('22') && _mult) { const P = _mult.pao.getWorldPosition(V3()); MAO_A.visible = true; MAO_A.position.copy(P).addScaledVector(praCam(P), 0.06); }
  if (T === 'contaJunta' && _cena.startsWith('14')) C5.forEach(p => p.position.x = C5[0].position.x);
  if (T === 'contaFora' && _cena.startsWith('14')) C2[1].position.x += 2.0;
  // — regras da retomada (43–83) —
  if (T === 'darSalta' && _cena.startsWith('27') && _dar && t > 60.0 && t < 60.3) PAO_MAO.position.x += (Math.round(t * 30) % 2) * 0.4;
  if (T === 'cotoveloVira' && _cena.startsWith('03') && _pose.jesus) { const k = Math.round(t * 30) % 2; pessoa('jesus', JS[0], JS[1], { e: 'calmo', ...ikRamo(-1, 150, 600, k ? 1 : -1) }, '#ffffff'); }
  if (T === 'cabecaFora' && _cena.startsWith('10')) camAt([cam.position.x, cam.position.y - 0.5, cam.position.z - 1.4], [_alvo.x, _alvo.y - 0.5, _alvo.z], cam.fov);
  if (T === 'figCabeca' && _cena.startsWith('17')) camAt([cam.position.x, cam.position.y, cam.position.z], [_alvo.x, _alvo.y - 0.45, _alvo.z], cam.fov);
  if (T === 'objCortado' && _cena.startsWith('22')) camAt([cam.position.x + 0.25, cam.position.y, cam.position.z], [_alvo.x + 0.25, _alvo.y, _alvo.z], cam.fov);
  if (T === 'piscaChave' && _cena.startsWith('10') && _pose.jesus) _pose.jesus.blink = true;   // o pessoa() já tira a piscada perto da palavra: o teste a injeta direto na pose
  if (T === 'bracosX' && _cena.startsWith('03') && _pose.jesus) pessoa('jesus', JS[0], JS[1], { e: 'calmo', look: 0.3, ...ikRamo(-1, 400, 600, 1), ...ikRamo(1, 200, 600, -1) }, '#ffffff');
  if (T === 'palmaVertical' && _cena.startsWith('08') && _pose.pedro) pessoa('pedro', PED[0], PED[1], { e: 'medo', ...PALMA_E }, '#ffffff');
  if (T === 'cintura' && _cena.startsWith('10') && _pose.jesus) pessoa('jesus', JS[0], JS[1], { e: 'calmo', ...ikRamo(-1, 250, 650, -1), ...ikRamo(1, 350, 650, 1) }, '#ffffff');
  if (T === 'ceuFaixa' && _cena.startsWith('10')) { skyMat.uniforms.top.value.set('#7a7a80'); skyMat.uniforms.mei.value.set('#82828a'); skyMat.uniforms.hor.value.set('#8a8a8e'); }
  if (T === 'receber' && _cena.startsWith('27') && _dar) _dar.recebe = 'jesus';
  // — regras da v68 (134–136) —
  if (T === 'escala' && _cena.startsWith('14')) C5[0].scale.set(1.5 / CX, 1.5, 1.5);
  if (T === 'contaSobre' && _cena.startsWith('14')) { C5[1].position.x = C5[0].position.x + 0.03 / CX; C5[1].position.z = C5[0].position.z; }
  if (T === 'divideLonge' && _cena.startsWith('20a') && t >= 43.98) { MEIO_GD.position.addScaledVector(camR(), 0.15); }
  if (T === 'darPerto' && _cena.startsWith('27') && _dar) _dar.origem = _dar.destino.clone().add(V3(0.01, 0, 0));
  if (T === 'terreno' && _cena.startsWith('17')) { const s = GRUPOS.find(s => { if (!s.m.visible) return false; const q = proj(s.m.position.x, s.m.position.y + 1, s.m.position.z); return q[2] < 1 && Math.abs(q[0]) < 0.85 && Math.abs(q[1]) < 0.85; }); if (s) s.m.position.y -= 1.0; }
  if (T === 'ergueCabeca' && _cena.startsWith('19')) { PAO_G.position.copy(topoCartao('jesus')).add(V3(0, 0.08, 0.05)); }
}
window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro();
  { const hz0 = V3(0, 0, -1).applyQuaternion(cam.quaternion).setY(0).normalize().multiplyScalar(800).add(cam.position).project(cam).y;   // só quando a faixa de cima é CÉU (acima do horizonte); multidão no topo dá média cinza falsa
    const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (hz0 < 0.9 && mm < 25 && lum < 230) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); }   // [regra 33]
  { // [069 · regras 54/67] o céu medido num render SÓ do céu (sem gente, nuvem ou morro na frente), em faixas de 5% da altura, de cima até o horizonte
    const vis0 = scene.children.map(c => c.visible); scene.children.forEach(c => c.visible = c === ceu); R.render(scene, cam); R.getContext().readPixels(0, 0, W, H, R.getContext().RGBA, R.getContext().UNSIGNED_BYTE, _buf);
    scene.children.forEach((c, i) => c.visible = vis0[i]); R.render(scene, cam);
    const hz = V3(0, 0, -1).applyQuaternion(cam.quaternion).setY(0).normalize().multiplyScalar(800).add(cam.position).project(cam).y;
    for (let i = 0; i < 20; i++) { const yTop = 1 - i * 0.1, yBot = yTop - 0.1; if (yBot < hz + 0.02) break;
      const r0 = Math.round((yBot + 1) / 2 * H), r1 = Math.round((yTop + 1) / 2 * H), px = [];
      for (let row = r0 + 3; row < r1 - 1; row += 9) for (let col = 4; col < W; col += 23) { const o = (row * W + col) * 4; px.push([_buf[o], _buf[o + 1], _buf[o + 2]]); }
      if (!px.length) continue; px.sort((a, b) => (0.299 * a[0] + 0.587 * a[1] + 0.114 * a[2]) - (0.299 * b[0] + 0.587 * b[1] + 0.114 * b[2]));
      const m = px[px.length >> 1], mm = Math.max(...m) - Math.min(...m), lum = 0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2];
      if (mm < 25 && lum < 230) r.caixas.push(`céu cinza na faixa ${i * 5}–${i * 5 + 5}% (max−min ${mm}, lum ${lum.toFixed(0)})`); } }
  if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`);   // [regra 15]
  r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards; window._dbg = () => ({ FIG, cam, proj, V3, poseCartao, noDesenho, poe, HERO, _pose, bracoPos });
render(0);
window.READY = true;
