// 080 · 1 Reis 19 — Elias e Eliseu (narração 077_reis-19-elias-e-eliseu.mp3, 64,80 s; a última palavra termina em 64,88) — estilo Cartoon 3D. Sem texto, letras ou números.
// A narração cobre: Elias que acabou de OUVIR Deus no Horebe ("unge Eliseu"), a chamada de Eliseu no campo (doze juntas, o manto), o pedido de se despedir,
// a resposta seca de Elias, os bois "sacrificados", o arado quebrado, a comida repartida, Eliseu que segue Elias, serve e aprende, a "porta" que se fecha e o
// "incêndio por dentro". Deus aparece SÓ como luz (coluna quente atrás de Elias, contínua, de fora do quadro até a poça nos pés: regras 28/61/98/103).
// "Sacrifica" SEM violência (regras 20/56): Eliseu TIRA A CANGA dos pescoços (a madeira percorre ≥ 15% da altura na frente do corpo) e os bois saem andando, soltos.
// "Quebra o arado": a rabiça (o cabo) parte em dois na mão dele, com o miolo claro e lascas (lição 051: mudança de silhueta), e vira lenha do fogo.
// "Fechar uma porta enorme atrás de si": Eliseu sai pela porta da casa dos pais e a fecha (porta de correr, a mão no puxador do começo ao fim), depois parte para a esquerda.
// Soluções reaproveitadas de 069-eliseu: o manto escuro com franja clara (capa CURTA nos ombros), a canga com os pinos para cima e as mãos à frente da viga, o toco visível
// para o "sentado" (câmera alta em 3/4) e a canga tirada como substituto do "matar". Base técnica: 069 (mundo, manto, canga, bois) + a auditoria geral da 077 + regras [080].
// Casos que PRECISAM falhar: testeQuebra() no fim (?teste=…).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';
const W = 1080, H = 1920, DUR = 65.60;   // áudio 64,80 s + 0,8 s de respiro (o render.sh corta em DUR)
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const TESTE = new URLSearchParams(location.search).get('teste') || '';   // casos que PRECISAM falhar na AUDIT (?teste=…), ver testeQuebra() no fim

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#f0dcc0', 90, 420);
const cam = new THREE.PerspectiveCamera(42, W / H, 0.2, 1500);   // near 0,2 (regra 49)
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
function elip(rx, ry, rz, ws = 18, hs = 12) { const g = new THREE.SphereGeometry(1, ws, hs); g.scale(rx, ry, rz); return g; }
// ——— céu (segue a câmera); usaMeio = três paradas (horizonte → meio → topo), para a rampa do fim nunca passar pelo cinza (regra 23) ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, mei: { value: new THREE.Color() }, usaMeio: { value: 0 } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, mei; uniform float usaMeio; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.), f = pow(y, .55); vec3 c = mix(hor, top, f);
      if (usaMeio > 0.5) c = f < 0.45 ? mix(hor, mei, f / 0.45) : mix(mei, top, (f - 0.45) / 0.55);
      gl_FragColor = vec4(c,1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 16), skyMat); ceu.renderOrder = -10; scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
const NUVENS = [];
for (let i = 0; i < 40; i++) {
  const g = new THREE.Group(); scene.add(g); NUVENS.push(g); const s = 10 + rnd(i * 5) * 8, base = [-150, 0, 0, 400][i % 4];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  const lado = i % 5 === 4 ? 1 : -1;
  g.position.set(base + ((i / 4 | 0) - 5) * 30 + rnd(i) * 14, 70 + rnd(i * 7) * 40, lado * (300 + rnd(i * 3) * 80));
}

// ——— cenário registrado (regras 68/109/120/126): pedras, árvores e o que tem tronco; cortado na borda sai do plano INTEIRO ———
const CENARIO = [];
const grupoCen = (tipo, troncos = [], fixo = false) => { const g = new THREE.Group(); scene.add(g); CENARIO.push({ g, tipo, troncos, fixo }); return g; };
const OBST = [];
const ARESTAS = [];   // [076 · regra 109] arestas verticais do cenário (x, z, y0, y1)

// ——— o chão do campo: capim verde; o campo ARADO; a trilha da fazenda (z ≈ 6) e a ESTRADA da partida (x ≈ -150) ———
const ESTRADA = [[-138, 0], [-146, 0], [-154, 0], [-160, -2], [-166, -8], [-170, -16], [-169, -26], [-174, -36], [-182, -46], [-186, -58], [-194, -70], [-200, -84]];
function distEstrada(x, z) { let d = 99; for (let i = 0; i < ESTRADA.length - 1; i++) { const [ax, az] = ESTRADA[i], [bx, bz] = ESTRADA[i + 1], vx = bx - ax, vz = bz - az, k = clamp(((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz));
  d = Math.min(d, Math.hypot(x - ax - vx * k, z - az - vz * k)); } return d; }
{
  const X0 = -230, X1 = 110, Z0 = -130, Z1 = 60, nx = 340, nz = 190;
  const geo = new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, nx, nz); geo.rotateX(-Math.PI / 2); geo.translate((X0 + X1) / 2, 0, (Z0 + Z1) / 2);
  const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color(), gr = new THREE.Color('#8cbc5a'), gr2 = new THREE.Color('#7aac4e'), ter = new THREE.Color('#c8a070');
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), n = rnd(Math.floor(x * 0.7) * 31 + Math.floor(z * 0.7) * 7);
    c.copy(gr).lerp(gr2, n * 0.8);
    const trilha = Math.abs(z - 6) < 1.3 && x > -60 && x < 90, de = distEstrada(x, z), patio = Math.hypot(x - 60, z - 8) < 13;
    if (trilha || patio) c.lerp(ter, patio ? 0.6 : 0.85); if (de < 2.0) c.lerp(ter, de < 1.2 ? 0.9 : 0.5);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  const tx = textura('#ffffff', g => { for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,250,230' : '60,80,30'},${.05 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 6, 1 + rnd(i + 1) * 3, rnd(i * 5) * 3, 0, 7); g.fill(); } }, 1);
  tx.repeat.set(120, 80);
  add(scene, new THREE.Mesh(geo, toon('#ffffff', { map: tx, vertexColors: true })), 0, 0, 0, 0);
}
const CAMPO = { x0: -46, x1: 80, z0: -50, z1: 1.6 };
{ const tx = textura('#a8784a', g => { for (let r = 0; r < 16; r++) { g.fillStyle = r % 2 ? '#8a5a34' : '#b88858'; g.fillRect(0, r * 32, 512, 14); } for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(60,40,20,${.08 + rnd(i) * .1})`; g.fillRect(rnd(i * 3) * 512, rnd(i * 7) * 512, 6, 3); } }, 1);
  tx.repeat.set((CAMPO.x1 - CAMPO.x0) / 6, (CAMPO.z1 - CAMPO.z0) / 6);
  const m = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(CAMPO.x1 - CAMPO.x0, CAMPO.z1 - CAMPO.z0), toon('#ffffff', { map: tx, polygonOffset: true, polygonOffsetFactor: -2 })), (CAMPO.x0 + CAMPO.x1) / 2, 0.012, (CAMPO.z0 + CAMPO.z1) / 2, 0);
  m.rotation.x = -Math.PI / 2; }
// morros no horizonte (azul saturado: o azul-acinzentado lia como faixa de céu cinza, regra 67) e colinas verdes
for (const [x, z, r, c] of [[-60, -150, 60, '#7a92c8'], [40, -160, 70, '#869ece'], [-130, -170, 60, '#94a8d2'], [-230, -150, 70, '#7a92c8'], [110, -130, 50, '#869ece'],
  [-40, 120, 55, '#7a92c8'], [-160, 110, 60, '#869ece'], [60, 110, 60, '#94a8d2'], [-280, -40, 60, '#7a92c8'], [-260, 60, 55, '#869ece']])
  add(scene, new THREE.Mesh(esfera(r, 20, 10), toon(c, { fog: false })), x, -r * 0.78, z, 0.0).scale.set(2.0, 1, 1);
for (const [x, z, r] of [[-30, -75, 16], [15, -80, 20], [-75, -70, 18], [-185, -110, 22], [-210, -95, 18], [-150, -100, 16], [35, -60, 14]]) add(scene, new THREE.Mesh(esfera(r, 20, 10), toon('#7aa45a')), x, -r * 0.62, z, 0.0).scale.set(1.8, 1, 1);
function arvore(x, z, s = 1) { const G = grupoCen('árvore', [[V3(x, 0, z), V3(x, 2.2 * s, z), 0.2 * s]]);
  const tr = add(G, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 2.2 * s, 8), toon('#7a5a3a')), x, 1.1 * s, z, 0.03);
  for (const [dx, dy, dz, r] of [[0, 2.5, 0, 1.0], [-0.6, 2.2, 0.2, 0.7], [0.6, 2.3, -0.1, 0.75]]) add(G, new THREE.Mesh(esfera(r * s, 12, 8), toon('#6a9a4a')), x + dx * s, dy * s, z + dz * s, 0.04);
  OBST.push({ m: tr, o: 'árvore' }); }
for (const [x, z, s] of [[-20, 12, 1.2], [-8, 13, 1], [44, 13, 1.1], [85, 12, 1.2], [88, -2, 1.0],
  [-176, -4, 1.2], [-160, -30, 1.1], [-180, -26, 1.0], [-190, -52, 1.2], [-176, -60, 1.0], [-132, -6, 1.0]]) arvore(x, z, s);
function pedra(x, z, r, i = 0, sy = 0.7, cor = null) { const G = grupoCen('pedra'); const m = add(G, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), toon(cor || ['#a8a090', '#9a9080', '#b4ac9c', '#8f8678'][Math.abs(i) % 4])), x, r * sy * 0.55, z, 0.03);
  m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }

// ——— a casa dos pais (x ≈ 72): alta, parede creme, telhado de barro e a PORTA ENORME de madeira (folha de dobradiça, ~1,8× a altura dele), que abre para FORA ———
const CASA = { x: 72, z: 2.0, w: 8, h: 4.4, d: 5 };
const ZW = CASA.z + CASA.d / 2;   // a face da frente (z 4,5)
const VAO = { x: 71.0, w: 1.5, h: 3.4 };   // o vão (centro x, largura, altura)
const PW = 1.5, HX = VAO.x + VAO.w / 2, HZ = ZW + 0.06;   // largura da folha e a DOBRADIÇA (borda direita do vão)
{ const g = new THREE.Group(); scene.add(g); g.position.set(CASA.x, 0, CASA.z);
  const m = add(g, new THREE.Mesh(box(CASA.w, CASA.h, CASA.d), toon('#dcb88a')), 0, CASA.h / 2, 0, 0.05); m.name = 'casa'; OBST.push({ m, o: 'casa' });
  add(g, new THREE.Mesh(box(CASA.w + 0.3, 0.28, CASA.d + 0.3), toon('#a8784a')), 0, CASA.h + 0.12, 0, 0.03);
  add(g, new THREE.Mesh(box(0.8, 0.7, 0.06), toon('#4a3020')), 2.6, 2.2, CASA.d / 2 + 0.03, 0);   // janela
  add(g, new THREE.Mesh(box(VAO.w + 0.5, 0.3, 0.12), toon('#7a4a24')), VAO.x - CASA.x, VAO.h + 0.15, CASA.d / 2 + 0.06, 0.02);   // a verga de madeira
  ARESTAS.push([CASA.x - CASA.w / 2, ZW, 0, CASA.h], [CASA.x + CASA.w / 2, ZW, 0, CASA.h]); }
const VAO_M = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(VAO.w, VAO.h), new THREE.MeshBasicMaterial({ color: '#241812', polygonOffset: true, polygonOffsetFactor: -4 })), VAO.x, VAO.h / 2, ZW + 0.004, 0);   // o vão: escuro (o dentro da casa)
const FOLHA = new THREE.Group(); scene.add(FOLHA); FOLHA.name = 'porta'; FOLHA.position.set(HX, 0, HZ);
{ const mad = toon('#9a6234'), mad2 = toon('#7a4a24');
  add(FOLHA, new THREE.Mesh(box(PW, VAO.h, 0.09), mad), -PW / 2, VAO.h / 2, 0, 0.03);
  for (const x of [-1.1, -0.75, -0.4]) add(FOLHA, new THREE.Mesh(box(0.04, VAO.h - 0.1, 0.02), mad2), x, VAO.h / 2, 0.055, 0);
  for (const y of [0.5, 1.7, 2.95]) add(FOLHA, new THREE.Mesh(box(PW - 0.1, 0.16, 0.03), mad2), -PW / 2, y, 0.06, 0.01);
  for (const y of [0.5, 2.95]) add(FOLHA, new THREE.Mesh(box(0.22, 0.1, 0.03), toon('#3a2a1a')), -0.1, y, 0.08, 0.006);   // as dobradiças de ferro
  add(FOLHA, new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.016, 6, 16), toon('#3a2a1a')), -PW + 0.11, 0.78, 0.09, 0); }   // a ARGOLA (puxador) perto da borda livre
const ARGOLA = V3(-PW + 0.11, 0.74, 0.1);
// a folha aberta φ rad (0 = fechada; > 0 = aberta para FORA, para o lado da câmera); devolve a argola no mundo
function poeFolha(phi) { FOLHA.visible = true; FOLHA.rotation.set(0, phi, 0); FOLHA.updateMatrixWorld(); return ARGOLA.clone().applyMatrix4(FOLHA.matrixWorld); }
const polarPorta = (r, b) => V3(HX - r * Math.cos(b), 0, HZ + r * Math.sin(b));   // ponto no chão a r m da dobradiça, no ângulo b (0 = ao longo da parede, para a esquerda)

const _nH = scene.children.length;   // (tudo o que é do Horebe só aparece nos planos de lá)
// ——— o HOREBE (x ≈ 400): chão de areia e pedra, o paredão com a BOCA DA CAVERNA (escura), o monte ao fundo ———
{ const X0 = 350, X1 = 500, Z0 = -130, Z1 = 60, geo = new THREE.PlaneGeometry(X1 - X0, Z1 - Z0, 150, 190); geo.rotateX(-Math.PI / 2); geo.translate((X0 + X1) / 2, 0.006, (Z0 + Z1) / 2);
  const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color(), a1 = new THREE.Color('#d8bc8a'), a2 = new THREE.Color('#c4a474'), tri = new THREE.Color('#b89466');
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), n = rnd(Math.floor(x * 0.8) * 17 + Math.floor(z * 0.8) * 5); c.copy(a1).lerp(a2, n * 0.9);
    if (Math.abs(z - (2.6 + 0.04 * (x - 420))) < 0.9 && x > 405 && x < 470) c.lerp(tri, 0.7);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const tx = textura('#ffffff', g => { for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '120,90,50'},${.06 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 2 + rnd(i) * 7, 1 + rnd(i + 1) * 3, rnd(i * 5) * 3, 0, 7); g.fill(); } }, 1);
  tx.repeat.set(70, 90);
  add(scene, new THREE.Mesh(geo, toon('#ffffff', { map: tx, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1 })), 0, 0, 0, 0); }
const HOR = { x: 400, z: -1.4 };   // onde Elias está, na boca da caverna
{ const rocha = toon('#b08a64'), rocha2 = toon('#9c7854');
  const G = grupoCen('paredão', [], true);
  for (const [dx, y, dz, r, sx, sy] of [[0, 2.6, -6.2, 4.6, 1.5, 1.05], [-5.6, 2.0, -5.4, 3.6, 1.2, 1.0], [5.8, 2.2, -5.6, 3.8, 1.2, 1.1], [-2.6, 5.6, -7.2, 3.6, 1.4, 0.9], [3.0, 5.8, -7.4, 3.4, 1.3, 0.9]]) {
    const m = add(G, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), dx % 2 ? rocha2 : rocha), HOR.x + dx, y, HOR.z + dz, 0.05); m.scale.set(sx, sy, 0.75); m.rotation.y = rnd(dx + 9) * 2; }
  // a boca da caverna: um arco escuro (forma desenhada), à frente do paredão
  const sh = new THREE.Shape(); sh.moveTo(-1.15, 0); sh.lineTo(-1.2, 1.6); sh.quadraticCurveTo(-1.1, 2.85, 0, 2.95); sh.quadraticCurveTo(1.1, 2.85, 1.2, 1.6); sh.lineTo(1.15, 0); sh.lineTo(-1.15, 0);
  const boca = add(G, new THREE.Mesh(new THREE.ShapeGeometry(sh, 16), new THREE.MeshBasicMaterial({ color: '#1e1410' })), HOR.x, 0.0, HOR.z - 1.55, 0); boca.name = 'boca';
  const borda = new THREE.Mesh(new THREE.ShapeGeometry(sh, 16), new THREE.MeshBasicMaterial({ color: '#7a6a58' })); borda.scale.set(1.12, 1.06, 1); borda.position.set(HOR.x, 0, HOR.z - 1.58); G.add(borda);
  for (const [dx, r, i] of [[-1.75, 0.95, 1], [1.85, 1.05, 2], [-2.6, 0.7, 3], [2.7, 0.75, 0]]) { const m = add(G, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), dx < 0 ? rocha : rocha2), HOR.x + dx, r * 0.5, HOR.z - 1.25, 0.03); m.scale.set(1.1, 0.9, 0.8); m.rotation.y = i; }
  // o monte (Horebe) ao fundo: maciço de pedra arredondado e irregular (cone liso parecia pirâmide)
  for (const [dx, dz, r, sy, cor, i] of [[-10, -110, 46, 0.95, '#a89276', 1], [-38, -118, 34, 0.7, '#b49e82', 2], [22, -104, 30, 0.75, '#b8a286', 3], [60, -125, 40, 0.6, '#c0aa8c', 4], [-75, -128, 42, 0.55, '#c4ae90', 5]]) {
    const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), toon(cor)), HOR.x + dx, r * sy * 0.35, HOR.z + dz, 0.0); m.scale.set(1.5, sy, 1); m.rotation.y = i; }
}
// a trilha do deserto (Elias sai andando) e as pedras soltas
for (const [x, z, r, i] of [[414, -2.2, 0.55, 1], [419.5, -3.0, 0.8, 2], [426, -2.6, 0.6, 3], [410, -4.4, 1.1, 0], [432, -4.0, 1.2, 1], [412, 8.5, 0.7, 2], [429, 9.0, 0.9, 3], [405, 6.5, 0.5, 1]]) pedra(x, z, r, i);
const HOREBE = scene.children.slice(_nH);

// ——— BOIS (de 069): corpo, pescoço, cabeça com chifres, quatro pernas grossas que giram com a distância andada ———
function criaBoi(cor, cor2) {
  const G = new THREE.Group(); scene.add(G); const mt = toon(cor), mt2 = toon(cor2), chifre = toon('#efe6cc'), casco = toon('#3a2a22');
  add(G, new THREE.Mesh(elip(0.88, 0.46, 0.42), mt), 0, 1.0, 0, 0.035);
  add(G, new THREE.Mesh(elip(0.34, 0.30, 0.30), mt), 0.72, 1.18, 0, 0.03);
  const cab = new THREE.Group(); cab.position.set(1.02, 1.08, 0); G.add(cab);
  add(cab, new THREE.Mesh(elip(0.26, 0.2, 0.19), mt), 0.06, 0, 0, 0.03);
  add(cab, new THREE.Mesh(elip(0.14, 0.13, 0.16), mt2), 0.27, -0.1, 0, 0.025);
  for (const s of [-1, 1]) {
    const ch = add(cab, new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.30, 8), chifre), 0.0, 0.2, s * 0.17, 0.012); ch.rotation.set(s * 0.9, 0, 0.25);
    const or = add(cab, new THREE.Mesh(elip(0.1, 0.045, 0.05), mt), -0.06, 0.08, s * 0.22, 0.012); or.rotation.y = s * 0.5;
    add(cab, new THREE.Mesh(esfera(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: INK })), 0.2, 0.06, s * 0.14, 0);
  }
  const pernas = [];
  for (const [px, pz] of [[0.58, 0.22], [0.58, -0.22], [-0.58, 0.22], [-0.58, -0.22]]) { const pg = new THREE.Group(); pg.position.set(px, 0.82, pz); G.add(pg);
    add(pg, new THREE.Mesh(cil(0.11, 0.09, 0.74, 10), mt), 0, -0.37, 0, 0.025); add(pg, new THREE.Mesh(cil(0.1, 0.11, 0.1, 10), casco), 0, -0.77, 0, 0.012); pernas.push(pg); }
  const rabo = add(G, new THREE.Mesh(cil(0.025, 0.025, 0.6, 6), mt), -0.9, 0.82, 0, 0.01); rabo.rotation.z = -0.2;
  add(G, new THREE.Mesh(elip(0.05, 0.09, 0.05), toon('#3a2a22')), -0.96, 0.5, 0, 0.01);
  G.userData = { pernas, cab }; return G;
}
const CANGA_L = 1.08;
function criaCanga() { const G = new THREE.Group(); scene.add(G); const mad = toon('#8a5a2e');
  add(G, new THREE.Mesh(box(0.16, 0.13, CANGA_L), mad), 0, 0, 0, 0.02);   // [069 rev] os pinos ficam PARA CIMA (para baixo pareciam pés de mesa: regra 62)
  for (const s of [-1, 1]) for (const d of [-0.12, 0.12]) add(G, new THREE.Mesh(box(0.04, 0.2, 0.04), toon('#6a4022')), 0, 0.15, s * 0.38 + d, 0.008);
  G.name = 'canga'; return G; }
// o ARADO: origem = a ponta da relha no chão; +x = para a frente. A rabiça (o cabo) da junta de Eliseu é QUEBRÁVEL: a metade de baixo fica no arado,
// a de cima (com a manopla) é o PEDAÇO (grupo próprio, com a origem na manopla, onde as mãos pegam)
// [080 rev] a rabiça da junta de Eliseu é mais baixa e tem a MANOPLA ao longo de x (no plano da imagem: o cabo vira haste, nunca um quadradinho no peito, regra 145):
// do pé (perto da relha) até o topo na altura do cinto; o ponto da quebra é o meio
const RAB_BOT = V3(0.0, 0.05, 0), RAB_TOP = V3(-0.5, 0.70, 0), RAB_C = RAB_BOT.clone().lerp(RAB_TOP, 0.5), RAB_DIR = RAB_TOP.clone().sub(RAB_BOT).normalize(), RAB_L = RAB_TOP.distanceTo(RAB_BOT), RAB_RZ = Math.atan2(-RAB_DIR.x, RAB_DIR.y);
const MAO_ARADO = RAB_TOP.clone(), BARRA_W = 0.19;   // as mãos pegam a manopla a ± 0,19 m do meio (logo abaixo dos ombros: cotovelos colados)
const LASCA_MAT = toon('#ecd09a');
function lascas(G, P, dir, n = 5, seed = 1) { for (let i = 0; i < n; i++) { const m = add(G, new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.08 + 0.03 * rnd(seed + i), 5), LASCA_MAT), P.x + (rnd(seed * 3 + i) - 0.5) * 0.05, P.y, P.z + (rnd(seed * 7 + i) - 0.5) * 0.05, 0.006);
  m.quaternion.setFromUnitVectors(V3(0, 1, 0), dir.clone().add(V3((rnd(i * 5 + seed) - 0.5) * 0.7, 0, (rnd(i * 9 + seed) - 0.5) * 0.7)).normalize()); m.position.addScaledVector(dir, 0.03); } }
function criaArado(quebravel = false) { const G = new THREE.Group(); scene.add(G); const mad = toon('#8a5a2e');
  const tim = add(G, new THREE.Mesh(box(1.95, 0.08, 0.08), mad), 0.835, 0.575, 0, 0.015); tim.rotation.z = 0.535;
  const rel = add(G, new THREE.Mesh(box(0.55, 0.07, 0.07), toon('#6a6a72')), 0.05, 0.08, 0, 0.012); rel.rotation.z = -0.25;
  if (!quebravel) { const rab = add(G, new THREE.Mesh(box(0.07, 1.0, 0.07), mad), -0.22, 0.48, 0, 0.012); rab.rotation.z = 0.45; add(G, new THREE.Mesh(box(0.07, 0.07, 0.34), mad), -0.43, 0.93, 0, 0.012); }
  else { const lo = add(G, new THREE.Mesh(box(0.07, RAB_L / 2, 0.07), mad), (RAB_BOT.x + RAB_C.x) / 2, (RAB_BOT.y + RAB_C.y) / 2, 0, 0.012); lo.rotation.z = RAB_RZ;
    G.userData.lascasBaixo = new THREE.Group(); G.add(G.userData.lascasBaixo); lascas(G.userData.lascasBaixo, RAB_C.clone().addScaledVector(RAB_DIR, -0.02), RAB_DIR, 5, 3); G.userData.lascasBaixo.visible = false; }
  G.name = 'arado'; return G; }
// o PEDAÇO de cima da rabiça (origem na manopla): meia rabiça + manopla + as lascas claras na ponta quebrada (miolo claro, regra 44)
const PEDACO = new THREE.Group(); scene.add(PEDACO); PEDACO.name = 'cabo do arado';
const PED_PONTA = RAB_C.clone().sub(MAO_ARADO);   // a ponta quebrada, no espaço do pedaço
{ const mad = toon('#8a5a2e'); const m = add(PEDACO, new THREE.Mesh(box(0.07, RAB_L / 2, 0.07), mad), (RAB_C.x - RAB_TOP.x) / 2, (RAB_C.y - RAB_TOP.y) / 2, 0, 0.012); m.rotation.z = RAB_RZ;
  PEDACO.userData.barra = add(PEDACO, new THREE.Mesh(box(2 * BARRA_W + 0.12, 0.07, 0.07), mad), 0, 0, 0, 0.012);   // a manopla ao longo de x (solta da junta, encolhe para um punho curto: nunca uma barra na frente do tronco, regra 70)
  PEDACO.userData.lascas = new THREE.Group(); PEDACO.add(PEDACO.userData.lascas); lascas(PEDACO.userData.lascas, PED_PONTA.clone().addScaledVector(RAB_DIR, 0.02), RAB_DIR.clone().negate(), 6, 7); PEDACO.userData.lascas.visible = false; }
// lascas que VOAM na quebra (partículas pequenas, longe do rosto)
const CAVACOS = Array.from({ length: 7 }, (_, i) => { const m = add(scene, new THREE.Mesh(box(0.035, 0.012, 0.02), LASCA_MAT), 0, 0, 0, 0.004); m.visible = false; m.name = 'lasca'; return m; });
const ESC_BOI = 0.75, X_BOI = 1.75, X_CANGA = 2.29, Y_CANGA = 1.07;
function poeBoi(b, x, z, ry, fase) { b.position.set(x, 0, z); b.rotation.set(0, ry, 0); b.scale.setScalar(ESC_BOI); b.visible = true;
  b.userData.pernas.forEach((pg, i) => { pg.rotation.z = 0.32 * Math.sin(fase + (i === 0 || i === 3 ? 0 : Math.PI)); }); b.userData.cab.rotation.z = -0.08 + 0.03 * Math.sin(fase * 2); }
const CORES_BOI = [['#9a6a42', '#e8d8c0'], ['#c8b498', '#f2e8d8'], ['#7a5236', '#e0c8a8'], ['#b08860', '#efe0c8']];
const JUNTAS = Array.from({ length: 12 }, (_, i) => ({ bois: [criaBoi(...CORES_BOI[i % 4]), criaBoi(...CORES_BOI[(i + 1) % 4])], canga: criaCanga(), arado: criaArado(i === 11) }));
const ZJ = n => -(11 - n) * 4.2;
// Eliseu ara a 0,9 m/s até 18,35 s e freia até parar em 18,95 (quando Elias chega); as outras juntas nunca param
const T_FREIA = 18.35, T_PARA = 18.95;
function xEliseuAra(t) { const t1 = Math.min(t, T_FREIA), x = -5.5 + 0.9 * t1; if (t <= T_FREIA) return x; const u = Math.min(t, T_PARA) - T_FREIA; return x + 0.9 * u - 0.75 * u * u; }
const X_PARA = xEliseuAra(T_PARA);   // onde Eliseu parou (≈ 11,29)
const xLavrador = (n, t) => n === 11 ? xEliseuAra(t) : -5.5 + 0.9 * t + (11 - n) * 1.7;
// PEDAÇO preso ao arado (antes da quebra): a origem na manopla, no espaço do arado
function pedacoNoArado(A) { A.updateMatrixWorld(); PEDACO.visible = true; const M = new THREE.Matrix4().makeTranslation(MAO_ARADO.x, MAO_ARADO.y, MAO_ARADO.z).premultiply(A.matrixWorld);
  M.decompose(PEDACO.position, PEDACO.quaternion, PEDACO.scale); PEDACO.updateMatrixWorld(); }
function poeJunta(n, xL, fase, semCanga = false, inclina = 0) { const J = JUNTAS[n], z = ZJ(n);
  poeBoi(J.bois[0], xL + X_BOI, z - 0.38, 0, fase); poeBoi(J.bois[1], xL + X_BOI, z + 0.38, 0, fase + 0.5);
  J.arado.visible = true; J.arado.position.set(xL + 0.62, 0, z); J.arado.rotation.set(0, 0, -inclina);
  J.canga.visible = !semCanga; J.canga.position.set(xL + X_CANGA, Y_CANGA, z); J.canga.rotation.set(0, 0, 0);
  if (n === 11) pedacoNoArado(J.arado); return J; }
const maoArado = (n, xL) => V3(xL + 0.62 + MAO_ARADO.x, MAO_ARADO.y, ZJ(n));
const SOLTOS = [];
JUNTAS.forEach(J => SOLTOS.push(...J.bois, J.canga, J.arado));
SOLTOS.push(PEDACO, ...CAVACOS);
const CANGA_F = criaCanga(); SOLTOS.push(CANGA_F);   // a canga que Eliseu tira dos bois

// ——— o FOGO da fazenda (x 51,5; z 9,2): roda de pedras, a lenha empilhada (baixa), o TRIPÉ com a panela de barro pendurada e a CARNE dentro ———
const FOGO = { x: 51.5, z: 9.2 };
const RODA = new THREE.Group(); RODA.position.set(FOGO.x, 0, FOGO.z); scene.add(RODA);
for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; add(RODA, new THREE.Mesh(elip(0.2, 0.15, 0.17, 10, 8), toon(['#a8a49c', '#98948c', '#b4b0a8'][i % 3])), Math.cos(a) * 0.62, 0.1, Math.sin(a) * 0.5, 0.015); }
const LENHA = new THREE.Group(); RODA.add(LENHA);
{ const mad = toon('#8a5a2e'), mad2 = toon('#7a4a22');
  for (let c = 0; c < 4; c++) for (const s of [-1, 1]) { const m = add(LENHA, new THREE.Mesh(box(0.95 - c * 0.07, 0.09, 0.09), c % 2 ? mad2 : mad), c % 2 ? 0 : s * 0.22, 0.08 + c * 0.095, c % 2 ? s * 0.2 : 0, 0.012); m.rotation.y = c % 2 ? 0 : Math.PI / 2; } }
const LENHA_TOPO = 0.47;
const TRIPE = new THREE.Group(); RODA.add(TRIPE);
const APICE = V3(0, 1.72, 0);
{ const mad = toon('#6a4428'); for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2 + 0.5, B0 = V3(Math.cos(a) * 0.72, 0, Math.sin(a) * 0.62), d = APICE.clone().sub(B0), L = d.length();
    const m = add(TRIPE, new THREE.Mesh(cil(0.03, 0.035, L + 0.12, 7), mad), (B0.x + APICE.x) / 2, (B0.y + APICE.y) / 2, (B0.z + APICE.z) / 2, 0.01); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); }
  add(TRIPE, new THREE.Mesh(cil(0.008, 0.008, 0.55, 5), toon('#3a2a1a')), 0, APICE.y - 0.3, 0, 0); }
const POTE = new THREE.Group(); RODA.add(POTE); POTE.name = 'panela'; POTE.position.set(0, 0.98, 0);
{ const pts = []; for (let i = 0; i <= 12; i++) { const a = i / 12; pts.push(new THREE.Vector2(0.06 + 0.3 * Math.sin(Math.PI * (0.15 + 0.7 * a)) + (a > 0.9 ? 0.03 : 0), a * 0.42)); }
  add(POTE, new THREE.Mesh(new THREE.LatheGeometry(pts, 20), toon('#a8583a', { side: THREE.DoubleSide })), 0, 0, 0, 0.02);
  const sopa = add(POTE, new THREE.Mesh(new THREE.CircleGeometry(0.2, 20), toon('#c8904a')), 0, 0.38, 0, 0); sopa.rotation.x = -Math.PI / 2;
  for (let i = 0; i < 5; i++) { const a = i * 1.3; add(POTE, new THREE.Mesh(elip(0.06, 0.035, 0.05, 10, 8), toon(['#7a3e22', '#8a4a2a', '#6a3a20'][i % 3])), Math.cos(a) * 0.1, 0.395, Math.sin(a) * 0.09, 0.008); }
  add(POTE, new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.012, 6, 24), toon('#3a2a1a')), 0, 0.42, 0, 0).rotation.x = Math.PI / 2; }
const CHAMAS = Array.from({ length: 9 }, (_, i) => { const m = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.6, 8), new THREE.MeshBasicMaterial({ color: ['#ff6a10', '#ffa020', '#ffd03a'][i % 3] })), 0, 0, 0, 0.012); m.visible = false; m.name = 'chama'; return m; });
SOLTOS.push(...CHAMAS);
const VAPOR = Array.from({ length: 8 }, () => { const m = add(scene, new THREE.Mesh(esfera(0.12, 10, 8), toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.3 })), 0, 0, 0, 0); m.visible = false; m.name = 'vapor'; return m; });
SOLTOS.push(...VAPOR);
// tigelas (de 069) e a PEDRA CHATA com as tigelas cheias, ao lado do fogo
const TIGELAS = Array.from({ length: 16 }, () => { const g = new THREE.Group(); scene.add(g);
  add(g, new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), toon('#b8683a', { side: THREE.DoubleSide })), 0, 0.09, 0, 0.012);
  g.userData.comida = add(g, new THREE.Mesh(new THREE.CircleGeometry(0.09, 14), toon('#c8904a')), 0, 0.075, 0, 0); g.userData.comida.rotation.x = -Math.PI / 2;
  g.visible = false; SOLTOS.push(g); return g; });
const MESA_P = { x: FOGO.x - 1.18, z: FOGO.z + 0.3, y: 0.6 };   // [080 rev 2] a pedra das tigelas À FRENTE e à direita de Eliseu, à vista (a pega acontece no plano)   // [080 rev] a pedra das tigelas AO LADO de Eliseu (à direita dele), nunca na frente do corpo   // a pedra chata À FRENTE de Eliseu (as mãos pegam a tigela sem cruzar o meio)
const PEDRA_M = (() => { const G = grupoCen('pedra das tigelas'); const m = add(G, new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.27, 0.6, 9), toon('#a8a090')), MESA_P.x, 0.3, MESA_P.z, 0.03); m.name = 'pedra'; OBST.push({ m, o: 'pedra das tigelas' }); return G; })();
const TIG_MESA = [V3(MESA_P.x - 0.06, MESA_P.y, MESA_P.z + 0.06), V3(MESA_P.x + 0.1, MESA_P.y, MESA_P.z - 0.1), V3(MESA_P.x - 0.1, MESA_P.y, MESA_P.z - 0.12)];
// o JARRO (servir: derramar água nas mãos de Elias), as gotas, e a PEDRA da beira da estrada onde ele está
const JARRO = new THREE.Group(); scene.add(JARRO); JARRO.name = 'jarro'; SOLTOS.push(JARRO);
{ const pts = []; for (let i = 0; i <= 12; i++) { const a = i / 12; pts.push(new THREE.Vector2(0.04 + 0.11 * Math.sin(Math.PI * (0.1 + 0.75 * a)) + (a > 0.85 ? 0.02 : 0), a * 0.32)); }
  add(JARRO, new THREE.Mesh(new THREE.LatheGeometry(pts, 16), toon('#c8683a', { side: THREE.DoubleSide })), 0, -0.16, 0, 0.012); }
const GOTAS_A = Array.from({ length: 10 }, () => { const m = add(scene, new THREE.Mesh(elip(0.022, 0.035, 0.022, 8, 6), toon('#5ab4f0', { emissive: new THREE.Color('#2a74b0'), emissiveIntensity: 0.3 })), 0, 0, 0, 0.006); m.visible = false; m.name = 'água'; return m; });
SOLTOS.push(...GOTAS_A);
// [080 rev · regras 98/146] o FIO d'água (cilindro fino, do bico à palma, na vertical) e as POCINHAS nas palmas
const FIO = (() => { const m = new THREE.Mesh(cil(0.014, 0.018, 1, 10), toon('#6ac0f4', { emissive: new THREE.Color('#2a74b0'), emissiveIntensity: 0.35 })); m.name = 'água'; m.visible = false; scene.add(m); return m; })();
const POCAS = [0, 1].map(() => { const m = new THREE.Mesh(elip(0.055, 0.014, 0.04, 14, 6), toon('#7ccaf6', { emissive: new THREE.Color('#2a74b0'), emissiveIntensity: 0.3 })); m.name = 'água'; m.visible = false; scene.add(m); return m; });
const PEDRA_J = { x: -151.95, z: -1.05, y: 0.8 };   // [080 rev] a pedra do jarro entre os dois, atrás: a mão ESQUERDA de Eliseu pega o jarro (nada cruza o meio)
{ const G = grupoCen('pedra do jarro'); const m = add(G, new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.42, 0.8, 8), toon('#a49c8c')), PEDRA_J.x, 0.4, PEDRA_J.z, 0.03); OBST.push({ m, o: 'pedra do jarro' }); }
// o TOCO (assento baixo ao lado do fogo: regras 89/92) — eixo ao longo de x local
const TORA = new THREE.Group(); scene.add(TORA); TORA.visible = false; { const m = add(TORA, new THREE.Mesh(cil(0.13, 0.13, 0.9, 14), toon('#8a5a32')), 0, 0, 0, 0.02); m.rotation.z = Math.PI / 2; m.name = 'tronco'; }

// ——— personagens (as roupas de 069) ———
const MANTO_COR = '#8a6038';   // a roupa de pelos de Elias
const MANTO_PANO = '#4a2c14', MANTO_FRANJA = '#e0c890';   // [069 rev] o MANTO lançado é escuro com franja clara (≥ 40 de luminância contra as duas túnicas: regra 55)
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
const _maos = {};
function pessoa(k, x, z, p, luzc, dy = 0) {
  const c = cards[k], y = dy; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(ESCALA[k] || 1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, sdv: p.sentadoDesce || 150, ch: 0, e: p.e, anda: p.walk !== undefined,
    lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0, look: p.look || 0, cabeca: p.cabeca || 0, obede: false, obedeEsc: 0,
    arms: { armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 },
    concha: p.concha || null, segura: !!p.segura, palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: false, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos(_pose[k].arms, sd).mao; return poseCartao(k, u, v); });
}
function poe(k, x, z, dy = 0) { const m = cards[k].m; m.position.set(x, dy, z); m.scale.setScalar(ESCALA[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function bracoPos(p, side, desc = 0) { const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
  const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120; return { sh: [sx, 455 + desc], cot: [ex, ey + desc], mao: [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120 + desc] }; }
const desceDe = po => 210 * (po.aj || 0) + (po.aj ? 0 : (po.sdv || 150) * (po.sd || 0));
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + desceDe(po) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
  return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
const rostoCartao = (k, du = 0, dv = 0) => poseCartao(k, 300 + du, 292 + dv);
const topoCartao = k => poseCartao(k, 300, 150);
const atras = (P, d = 0.08) => { const b = V3(0, 0, -1).applyQuaternion(cam.quaternion); b.y = 0; b.normalize(); return P.clone().add(b.multiplyScalar(d)); };
const frente = (P, d = 0.05) => atras(P, -d);
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * m.scale.y)]; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
const rotCard = (u, v, leanDeg) => { const a = leanDeg * Math.PI / 180, x = u - 300, y = v - 975; return [300 + x * Math.cos(a) - y * Math.sin(a), 975 + x * Math.sin(a) + y * Math.cos(a)]; };
const desRot = (u, v, leanDeg) => rotCard(u, v, -leanDeg);
function noDesenho(k, Wp, dy = 0, lean = 0) {
  const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), P = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, P), [u2, v2] = desRot(u, v, lean);
  return [u2, v2 - dy];
}
const camR = () => V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
const praCam = P => cam.position.clone().sub(P).setY(0).normalize();
const passo = (t, f = 6.5, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const SOLTO_O = SOLTO;
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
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
  const P = k > 0.5 ? B : A; for (const f of ['palmas', 'dedo', 'concha', 'palmaLado']) if (P[f]) o[f] = P[f]; return o; };
function ikBaixo(side, u, v) {
  const sx = OMBRO[side], sy = 455, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, ey = Math.cos(a1); if (!best || ey > best.ey) best = { ey, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
function ikFora(side, u, v) { const op = [1, -1].map(s => { const r = ikRamo(side, u, v, s), P = { ...SOLTO, ...r }, c = bracoPos(P, side).cot; return { r, sc: side * c[0] + (c[1] < 455 ? -999 : 0) }; }); return op.sort((a, b) => b.sc - a.sc)[0].r; }
// [077] GESTO a partir do braço SOLTO pelo caminho POR DENTRO (regras 4/82): o cotovelo fica colado e só o antebraço sobe; depois reta até o alvo, um ramo só
const sobeCubo = k => 1 - Math.pow(1 - clamp(k), 3);
const angDe = (sd, a1, f) => sd < 0 ? { armL: -a1, bendL: a1 - f } : { armR: a1, bendR: f - a1 };
function gesto(Bp, k) { k = clamp(k); const o = { ...SOLTO_O }, pb = _angPad(Bp);
  for (const sd of [-1, 1]) { const ba = bracoPos(SOLTO_O, sd), Bh = bracoPos(pb, sd).mao;
    if (Math.hypot(Bh[0] - ba.mao[0], Bh[1] - ba.mao[1]) < 2) continue;
    const E = ba.cot, a1 = Math.atan2(E[0] - OMBRO[sd], E[1] - 455), f0 = Math.atan2(ba.mao[0] - E[0], ba.mao[1] - E[1]), f1 = -sd * Math.acos(clamp((535 - E[1]) / 120, -1, 1));
    const P1 = { ...SOLTO_O, ...angDe(sd, a1, f1) }, H1 = bracoPos(P1, sd).mao, r1 = ramoDe(P1, sd), q1 = 0.42;
    if (k < q1) Object.assign(o, angDe(sd, a1, lerp(f0, f1, sobeCubo(k / q1))));
    else { const q = sm((k - q1) / (1 - q1)), M = [Bh[0], Math.min(Bh[1], H1[1])], q2 = clamp(q / 0.8), q3 = clamp((q - 0.8) / 0.2);
      Object.assign(o, q < 0.8 ? ikRamo(sd, lerp(H1[0], M[0], q2), lerp(H1[1], M[1], q2), r1) : ikRamo(sd, lerp(M[0], Bh[0], q3), lerp(M[1], Bh[1], q3), r1)); } }
  if (k > 0.5) for (const f of ['concha', 'palmas', 'palmaLado', 'dedo']) if (Bp[f]) o[f] = Bp[f];
  return o; }
// a mão de UM lado indo em linha reta de 'de' (padrão: a mão solta) até o ponto do mundo Wp, com UM ramo do cotovelo (regra 48)
function maoLerpB(k, side, Wp, kk, dy = 0, de = null, ramoFixo = null, lean = 0) { const [u, v] = noDesenho(k, Wp, dy, lean), [u0, v0] = de || bracoPos(SOLTO, side).mao, ramo = ramoFixo ?? ramoDe(ikBaixo(side, u, v), side);
  return ikRamo(side, lerp(u0, u, kk), lerp(v0, v, kk), ramo); }
// [080] a mão de UM lado vai do braço solto até o ponto do mundo Wp pelo caminho POR DENTRO do gesto() (regras 4/82); kk 0 … 1
function maoG(k, side, Wp, kk, lean = 0, ramo = null) { const [u, v] = noDesenho(k, Wp, 0, lean); return maoGuv(side, u, v, kk, ramo); }
function maoGuv(side, u, v, kk, ramo = null) { kk = clamp(kk); const ba = bracoPos(SOLTO, side), E = ba.cot, a1 = Math.atan2(E[0] - OMBRO[side], E[1] - 455), f0 = Math.atan2(ba.mao[0] - E[0], ba.mao[1] - E[1]), f1 = -side * Math.acos(clamp((535 - E[1]) / 120, -1, 1));
  const P1 = { ...SOLTO, ...angDe(side, a1, f1) }, H1 = bracoPos(P1, side).mao, q1 = 0.42;   // 1º o antebraço sobe rente ao corpo (regra 82); depois a mão vai em reta até o alvo com o cotovelo SEMPRE para baixo (nada de T: regra 132)
  const rB = ramo ?? ramoDe({ ...SOLTO, ...ikBaixo(side, u, v) }, side), r1 = ramoDe(P1, side);   // o ramo do cotovelo BAIXO no alvo; se o do antebraço erguido for outro, vai direto (um ramo só: regra 48)
  const G = r1 !== rB ? ikRamo(side, lerp(ba.mao[0], u, sm(kk)), lerp(ba.mao[1], v, sm(kk)), rB) : kk < q1 ? angDe(side, a1, lerp(f0, f1, sobeCubo(kk / q1))) : ikRamo(side, lerp(H1[0], u, sm((kk - q1) / (1 - q1))), lerp(H1[1], v, sm((kk - q1) / (1 - q1))), r1);
  return side < 0 ? { armL: G.armL, bendL: G.bendL } : { armR: G.armR, bendR: G.bendR }; }
function maoVis(k, side, Wp, dy = 0, lean = 0) { const [u, v] = noDesenho(k, Wp, dy, lean); return ik(side, u, v); }
function maoVisB(k, side, Wp, dy = 0, lean = 0) { const [u, v] = noDesenho(k, Wp, dy, lean); return ikBaixo(side, u, v); }
function cartaoMundo(k, u, v, lean = 0, aj = 0) { const a = lean * Math.PI / 180, du = u - 300, dv = v + 210 * aj - 975; return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
// poses
const SEGURA_DOBRADO = { ...ikBaixo(-1, 232, 548), ...ikBaixo(1, 368, 548) };   // [080] o manto dobrado à altura do peito, cotovelos para baixo (na cintura lia 'mão no quadril')          // o manto dobrado à frente do corpo
const SEGURA_ALTO = { ...ikBaixo(-1, 236, 512), ...ikBaixo(1, 364, 512) };             // o manto erguido à altura do peito (olha para ele)
const PEITO_M = { ...ikBaixo(-1, 292, 548), ...ik(1, 350, 640) };            // mão esquerda no peito, ABAIXO da faixa do manto
const TOCA_MANTO = { ...ikBaixo(-1, 250, 540), ...ik(1, 350, 640) };   // os dedos na ponta da gola (o gesto de sentir o manto; fora disso as mãos ficam longe da capa: regra 148)         // os dedos na borda de baixo do manto
const JOELHOS = { ...ikBaixo(-1, 206, 678), ...ikBaixo(1, 394, 678) };   // sentado: as mãos apoiadas ao lado das coxas, cotovelos colados (regras 4/77)   // sentado: as mãos no colo, cotovelos junto do corpo
const APONTA_TRAS = { armL: 0.3, bendL: -0.3, ...ikBaixo(1, 470, 538), dedo: true };   // [069 rev] "quem me criou": o indicador para trás (a casa), cotovelo baixo
const TU_D = { ...SOLTO_O, ...ikFora(1, 545, 588), concha: 'd' };            // [regras 58/75] a mão direita estendida, palma PARA CIMA
const PERGUNTA = { armL: 0.075, bendL: 2.0, armR: 0.075, bendR: 2.0, concha: true };   // [080 rev · regra 132] "o quê?": cotovelos BAIXOS colados ao corpo, antebraços abertos para fora, palmas para cima em v ≈ 520 (o dar de ombros)   // [080 rev · regra 132] "o quê?": as mãos em v 560, cada uma do seu lado, cotovelos baixos (nada de T)   // [regra 85] "o quê?": as duas palmas para cima, cada mão do seu lado
const CONCHA_M = { ...ikRamo(-1, 238, 545, -1), ...ikRamo(1, 362, 545, 1), concha: true };
const CONCHA_PAI = { ...SOLTO, ...ikBaixo(-1, 108, 548), concha: 'e' };   // [080 rev 2] o pai estende a mão ESQUERDA, palma para cima, para o lado de Eliseu   // [080 rev 2] o pai estende a concha para o lado de Eliseu (as mãos à esquerda dele)
const CONCHA_B = { ...ikBaixo(-1, 236, 550), ...ikBaixo(1, 364, 550), concha: true };   // [080 rev] receber a água: concha à altura do estômago, cotovelos BAIXOS (nunca na altura do ombro)
// [080 rev] a mão vai do braço solto até o alvo em linha reta com o cotovelo sempre para BAIXO (ikBaixo a cada quadro): nada de cotovelo subindo ao ombro
function baixoDe(Bp, k, fixo = true) { k = sm(clamp(k)); const o = { ...SOLTO }, pb = _angPad(Bp); for (const sd of [-1, 1]) { const a = bracoPos(SOLTO, sd).mao, b = bracoPos(pb, sd).mao; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 2) continue; Object.assign(o, fixo ? ikRamo(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k), ramoDe(pb, sd)) : ikBaixo(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k))); } if (k > 0.5) for (const f of ['concha', 'palmas', 'dedo']) if (Bp[f]) o[f] = Bp[f]; return o; }   // receber (água, tigela): mãos em concha juntas à frente
const PEITO_I = { ...SOLTO_O, ...ikRamo(-1, 262, 505, -1) };                  // a mão ESQUERDA no peito, alta (regras 4/82)
const corre = (t, f = 9, ph = 0) => { const s = Math.sin(t * f + ph); return { armL: 0.7 * s, bendL: 0.8, armR: -0.7 * s, bendR: 0.8 }; };   // [080] antebraços mais erguidos (as mãos não passam pelo quadril)
const R_TCHAU_E = ramoDe({ armR: 0.3, bendR: -0.3, ...ik(-1, 25, 330) }, -1);
const acenaE = (t, k = 1) => { const s = Math.sin(t * 9), [u0, v0] = bracoPos(SOLTO, -1).mao; return ikRamo(-1, lerp(u0, 22 + 10 * s, k), lerp(v0, 332 + 12 * s, k), R_TCHAU_E); };
// palavras-chave (regra 66: ninguém pisca a ±0,3 s delas; regra 122: inclui as que qualificam a expressão)
const KEYS = [1.96, 2.40, 3.68, 4.00, 5.12, 5.97, 7.76, 8.20, 9.24, 11.52, 13.04, 14.68, 15.92, 16.72, 19.40, 20.48, 20.96, 21.60, 22.28, 23.20, 24.72, 25.24, 26.40, 27.12, 27.56,
  28.92, 29.84, 31.28, 32.08, 32.72, 33.28, 34.24, 34.88, 35.72, 36.16, 37.64, 39.76, 41.20, 41.92, 42.84, 43.96, 44.32, 45.28, 45.76, 46.24, 47.00, 47.80, 48.56, 51.08, 51.76, 52.08,
  53.28, 53.76, 55.60, 56.08, 56.44, 59.52, 59.84, 61.00, 62.16, 63.16, 63.84, 64.24];
const pertoChave = t => KEYS.some(k => Math.abs(t - k) <= 0.32);
const B = (t, s) => blinkAt(t, s) && !pertoChave(t);
const troca = (t, T0, A, Bx) => ({ e: t < T0 ? A : Bx, blink: Math.abs(t - T0) < 0.07 && !pertoChave(t) });
const OLHOS_FALA = { falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'confuso', falaMedo: 'medo', falaTriste: 'sad', falaFocus: 'focus', falaCorajoso: 'corajoso', falaChoque: 'choque' };
let _falaErr = [];
const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) _falaErr.push(`fala(${A} ↔ ${B0})`); return (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B0; };

// ——— brilhos aditivos (q = fogo/peito) ———
const mkPool = (n, cor) => { const cv = brilhoCv(...cor); return Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(cv)); m.visible = false; scene.add(m); return m; }); };
const POOLS = { q: mkPool(30, [255, 170, 80]) };
const _gi = { q: 0 };
let _semBrilho = false, _parts = [];
function glowT(tipo, x, y, z, s, o, sy) { const m = POOLS[tipo][_gi[tipo]++]; if (!m || o <= 0.001) return null; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = Math.min(1, o); return m; }
const glow = (x, y, z, s, o, sy) => glowT('q', x, y, z, s, o, sy);
function glowPeito(k, o, s = 0.9, v = 560) { if (o <= 0.001) return; const P = atras(poseCartao(k, 300, v), 0.12), sc = cards[k].m.scale.x, m = glowT('q', P.x, P.y, P.z, s * sc, o, s * sc * 1.05); if (m) m.userData.dono = k; return m; }
// [080] o "incêndio por dentro": halo laranja de mistura NORMAL (o aditivo sobre o capim virava verde-amarelo), atrás do peito
const FOGO_IN = (() => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 8, 128, 128, 128); gr.addColorStop(0, 'rgba(255,150,40,0.95)'); gr.addColorStop(0.45, 'rgba(255,120,30,0.7)'); gr.addColorStop(1, 'rgba(255,110,20,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, fog: false })); m.visible = false; m.name = 'brilho do peito'; scene.add(m); return m; })();
function glowFogo(k, o, s = 1.1, v = 560) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, v), 0.12), sc = cards[k].m.scale.x, m = FOGO_IN; m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.scale.set(s * sc * (0.6 + 0.4 * o), s * sc * 1.05 * (0.6 + 0.4 * o), 1); m.material.opacity = o; m.userData.dono = k; }
const GLOWS = [...POOLS.q, FOGO_IN];
// ——— a COLUNA DE LUZ (Deus só como luz: cilindro 3D aditivo, de 077) e a poça nos pés ———
function mkCil(r, h, cor, corMiolo, kC = 0.6, kM = 0.38) {
  const mk = (rr, c) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: { cor: { value: new THREE.Color(c) }, op: { value: 0 }, h2: { value: h / 2 } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vY = position.y; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 cor; uniform float op; uniform float h2; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 2.0); float base = smoothstep(-h2, -h2 + 0.4, vY); gl_FragColor = vec4(cor*op*f*base, 1.); }` });
  const G = new THREE.Group(); scene.add(G); const m1 = mk(r, cor), m2 = mk(r * 0.38, corMiolo);
  G.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28, 1, true), m1)); G.add(new THREE.Mesh(new THREE.CylinderGeometry(r * 0.38, r * 0.38, h, 20, 1, true), m2));
  const C = { G, r, h, o: 0, set(o) { G.visible = o > 0.01; m1.uniforms.op.value = kC * o; m2.uniforms.op.value = kM * o; C.o = o; } };
  G.visible = false; return C; }
const mkPoca = () => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,226,120,1)'); gr.addColorStop(0.6, 'rgba(255,214,90,.75)'); gr.addColorStop(1, 'rgba(255,210,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.75, 40), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.rotation.x = -Math.PI / 2; m.scale.set(1.3, 0.85, 1); m.visible = false; scene.add(m); return m; };
function luzSobre(C, poca, o) { C.set(o); poca.visible = o > 0.01; poca.material.opacity = 0.75 * o; }
// a luz do Horebe: ATRÁS de Elias (centrada nele, entre ele e a boca escura da caverna), contínua até a poça nos pés
const CIL_H = mkCil(0.46, 9, '#ffd070', '#fff0c8', 0.34, 0.09); CIL_H.G.position.set(HOR.x, 4.5, HOR.z - 0.55);
const POCA_H = mkPoca(); POCA_H.position.set(HOR.x, 0.05, HOR.z - 0.15); POCA_H.scale.set(0.7, 0.55, 1); CIL_H.poca = POCA_H;
const CILS = [CIL_H];

// ——— figurantes (sprites de 069) ———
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
const S_ARADO = { ...ik(-1, 330, 545), ...ik(1, 400, 535) };
const S_TIGELA = { ...ik(-1, 240, 590), ...ik(1, 360, 590) };
const SPR_MAT = [];
const FR = { walk: 0, arado: 6, tigela: 12, feliz: 13, come: 14 };
SPR_D.forEach((D, v) => { const lk = (rnd(v * 9) - 0.5) * 0.8, lista = [];
  for (let f = 0; f < 6; f++) lista.push(sprCanvas({ e: 'calmo', look: lk, walk: f / 6 * Math.PI * 2, ...SOLTO }, D));
  for (let f = 0; f < 6; f++) lista.push(sprCanvas({ e: 'serenoN', look: 0.5, walk: f / 6 * Math.PI * 2, ...S_ARADO }, D));
  lista.push(sprCanvas({ e: 'alegre', look: lk, ...S_TIGELA }, D));
  lista.push(sprCanvas({ e: 'alegre', look: lk, ...SOLTO }, D));
  lista.push(sprCanvas({ e: 'happy', look: lk, ...S_TIGELA }, D));
  SPR_MAT.push(lista.map(c => new THREE.MeshBasicMaterial({ map: tex(c), alphaTest: 0.5, side: THREE.DoubleSide })));
});
const SPR_ALL_MATS = SPR_MAT.flat();
const sprGeo = new THREE.PlaneGeometry(1.6, 2.0); sprGeo.translate(0, 1.0, 0);
const SPR = Array.from({ length: 40 }, (_, i) => { const m = new THREE.Mesh(sprGeo, SPR_MAT[i % 10][0]); m.rotation.order = 'YXZ'; m.visible = false; scene.add(m);
  return { m, v: i % 10, ph: rnd(i * 4.1) * 6 }; });
let SPR_TILT = 0;
function sprPoe(s, x, z, fr, y = 0) { s.tig = null; s.m.visible = true; s.m.material = SPR_MAT[s.v][fr]; s.m.position.set(x, y, z); s.top = 1.8; }
function sprVira(s) { const P = s.m.position, dx = cam.position.x - P.x, dz = cam.position.z - P.z, dh = Math.hypot(dx, dz); s.m.rotation.set(-SPR_TILT * Math.atan2(cam.position.y - P.y, dh), Math.atan2(dx, dz), 0); }
const andaFr = (t, s, f = 6.5, base = FR.walk) => base + (Math.floor((t * f + s.ph) / (Math.PI * 2) * 6) % 6 + 6) % 6;
let _tg = 0;
function tigelaSpr(s, cheia = 1) { const T = TIGELAS[_tg++]; if (!T) return; const P = s.m.position, a = Math.atan2(cam.position.x - P.x, cam.position.z - P.z), f = V3(Math.sin(a), 0, Math.cos(a));
  T.visible = true; T.position.set(P.x, (1000 - 600) * 0.002 - 0.09, P.z).addScaledVector(f, 0.08); T.userData.comida.visible = cheia > 0; s.tig = T; }

// ——— o MANTO de Elias (de 069): pano desenhado num plano; a forma (60 pontos) muda DOBRADO → ABERTO → VESTIDO (capa curta nos ombros) ———
function reamostra(pts, N = 60) { const P = [...pts, pts[0]], L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const out = []; for (let j = 0; j < N; j++) { const s = j / N * L[L.length - 1]; let i = 1; while (L[i] < s) i++; const k = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); out.push([lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]); } return out; }
const cartaoM = uv => uv.map(([u, v]) => [(u - 300) * 0.002, -(v - 440) * 0.002]);
const F_DOBRA = reamostra([[-0.17, 0.07], [0, 0.08], [0.17, 0.07], [0.19, 0], [0.17, -0.07], [0, -0.08], [-0.17, -0.07], [-0.19, 0]]);
const F_ABERTO = reamostra([[-0.36, 0], [0, -0.02], [0.36, 0], [0.38, -0.25], [0.36, -0.55], [0.18, -0.5], [0, -0.57], [-0.18, -0.5], [-0.36, -0.55], [-0.38, -0.25]]);
const F_VESTE_LONGO = reamostra(cartaoM([[250, 428], [300, 433], [350, 428], [395, 436], [432, 452], [452, 520], [455, 700], [420, 712], [388, 700], [380, 540], [350, 490], [300, 522], [250, 490], [220, 540], [212, 700], [180, 712], [145, 700], [148, 520], [168, 452], [205, 436]]));
// [080 rev · regra 148] o manto vestido = CAPA: na frente só a gola sobre os ombros, com as duas pontas caindo sobre o peito (até v 548, longe das mãos);
// o corpo da capa fica ATRÁS do cartão (MANTO_C), aparecendo dos lados dos ombros até abaixo da cintura. Nada de meia-lua na frente (parecia um pão ou bandeja).
const F_VESTE_CURTO = reamostra(cartaoM([[250, 428], [300, 433], [350, 428], [395, 436], [435, 455], [456, 500], [446, 528], [405, 522], [355, 512], [300, 528], [245, 512], [195, 522], [154, 528], [144, 500], [165, 455], [205, 436]]));   // [080 rev 2] a CAPA CURTA aprovada na 069: escura, franja clara reta, só nos ombros (braços livres)
let F_VESTE = F_VESTE_CURTO;
const MANTO = (() => { const c = canvas(512, 512), t = tex(c), m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide }));
  m.name = 'manto'; m.visible = false; scene.add(m); return { m, c, g: c.getContext('2d'), t, forma: null }; })();
SOLTOS.push(MANTO.m);
// o corpo da capa, ATRÁS do cartão (só quando vestida): um trapézio dos ombros até abaixo da cintura, cai em ~0,35 s depois que o manto assenta
const MANTO_C = (() => { const c = canvas(512, 512), g = c.getContext('2d'), m = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, alphaTest: 0.05, side: THREE.DoubleSide }));
  const P = [[96, 30], [416, 30], [462, 200], [470, 500], [42, 500], [50, 200]];   // (o quadro 512 = 1,0 m: dos ombros, v 440, até v 940)
  g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fillStyle = MANTO_PANO; g.fill();
  g.save(); g.clip(); g.lineWidth = 18; g.strokeStyle = MANTO_FRANJA; g.stroke(); for (let i = 0; i < 60; i++) { const x = rnd(i * 2.3) * 512, y = rnd(i * 4.1) * 512; g.strokeStyle = i % 2 ? '#2e1a0a' : '#6a4426'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3, y + 14); g.stroke(); } g.restore();
  g.beginPath(); P.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  m.geometry.translate(0, -0.5, 0); m.name = 'capa'; m.visible = false; scene.add(m); return m; })();
SOLTOS.push(MANTO_C);
function formaManto(ab, ve, sx = 1) { const A = ve > 0 ? F_ABERTO : F_DOBRA, Bf = ve > 0 ? F_VESTE : F_ABERTO, k = ve > 0 ? ve : ab;
  return A.map((p, i) => [lerp(p[0], Bf[i][0], k) * (ve > 0 ? lerp(sx, 1, ve) : sx), lerp(p[1], Bf[i][1], k)]); }
let _mantoKey = '';
function desenhaManto(F) { const key = F.map(p => p[0].toFixed(3) + p[1].toFixed(3)).join(); MANTO.forma = F; if (key === _mantoKey) return; _mantoKey = key;
  const g = MANTO.g; g.clearRect(0, 0, 512, 512); const X = x => 256 + x * 320, Y = y => 256 - y * 320;
  g.beginPath(); F.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.closePath(); g.fillStyle = MANTO_PANO; g.fill();
  g.save(); g.clip(); g.lineWidth = 18; g.strokeStyle = MANTO_FRANJA; g.stroke();
  for (let i = 0; i < 70; i++) { const x = rnd(i * 3.1) * 512, y = rnd(i * 5.7) * 512; g.strokeStyle = i % 2 ? '#2e1a0a' : '#6a4426'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 5, y + 6, x + 2, y + 13); g.stroke(); } g.restore();
  g.beginPath(); F.forEach(([x, y], i) => i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.closePath(); g.lineWidth = 7; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke();
  MANTO.t.needsUpdate = true; }
function poeManto(A, F, ref = null, lean = 0) { desenhaManto(F); const m = MANTO.m; m.visible = true; m.position.copy(A);
  const yaw = ref ? cards[ref].m.rotation.y : Math.atan2(cam.position.x - A.x, cam.position.z - A.z); m.rotation.set(0, yaw, -lean * Math.PI / 180); m.updateMatrixWorld(); }
function mantoVestido(k, cai = 1) { const A = poseCartao(k, 300, 440), f = cam.position.clone().sub(A).setY(0).normalize(); poeManto(A.clone().addScaledVector(f, 0.03), F_VESTE, k, (_pose[k] || {}).lean || 0);
  if (false && cai > 0.02) { const s = cards[k].m.scale.x, m = MANTO_C; m.visible = true; m.position.copy(poseCartao(k, 300, 436)).addScaledVector(f, -0.04); m.rotation.set(0, cards[k].m.rotation.y, -((_pose[k] || {}).lean || 0) * Math.PI / 180); m.scale.set(0.98 * s, s * (0.25 + 0.75 * sm(cai)), 1); m.updateMatrixWorld(); } }
const I_PEGA = F_ABERTO.reduce((b, p, i) => Math.hypot(p[0] - 0.36, p[1]) < Math.hypot(F_ABERTO[b][0] - 0.36, F_ABERTO[b][1]) ? i : b, 0);
function ancoraNaMao(Lm, Rm, ab) { const F0 = formaManto(ab, 0, 1), p0 = F0[0], pR = F0[I_PEGA];
  const yaw = Math.atan2(cam.position.x - Lm.x, cam.position.z - Lm.z), Rv = V3(Math.cos(yaw), 0, -Math.sin(yaw)), hv = Rm.clone().sub(Lm), hx = hv.dot(Rv), hy = hv.y, hl = Math.hypot(hx, hy);
  const px = pR[0] - p0[0], py = pR[1] - p0[1], sx = Math.sqrt(Math.max(hl * hl - py * py, 0.0025)) / Math.max(0.05, px), th = Math.atan2(hy, hx) - Math.atan2(py, px * sx), c = Math.cos(th), sn = Math.sin(th);
  const F = F0.map(([x, y]) => { const X = (x - p0[0]) * sx, Y = y - p0[1]; return [X * c - Y * sn, X * sn + Y * c]; });
  const A = Lm.clone().addScaledVector(V3(Math.sin(yaw), 0, Math.cos(yaw)), 0.06);
  return { A, sx, F }; }
let _pegaManto = null;
function mantoNaMao(k, ab) { const [Lm, Rm] = _maos[k], { A, F } = ancoraNaMao(Lm, Rm, ab); poeManto(A, F, null, 0); _pegaManto = { dono: k, ab }; return A; }
function pegasManto() { const m = MANTO.m, F = MANTO.forma; return [F[0], F[I_PEGA]].map(([x, y]) => V3(x, y, 0).applyMatrix4(m.matrixWorld)); }
function altManto() { const F = MANTO.forma; if (!F || !MANTO.m.visible) return 0; const ys = F.map(p => p[1]); return raioNDC(MANTO.m.position, (Math.max(...ys) - Math.min(...ys)) / 2); }
const abreManto = (t, a, d = 0.40) => { const s = clamp((t - a) / d), h = 0.16 * Math.pow(0.57 / 0.16, s); return (h - 0.16) / 0.41; };   // altura cresce em progressão geométrica (≤ 11% por quadro)

// ——— câmera ———
let _alvo = V3(0, 0, 0), _camKey = '', _camSpec = null, _t = 0;
function camAt(p, l, fov = 42, spec = true) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); _camKey = [...p, ...l, fov].map(v => v.toFixed(3)).join(',');
  if (spec) _camSpec = { a: _t, b: _t + 1e-3, f: () => camAt(p, l, fov, false) }; }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov, spec = true) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k), false);
  if (spec) _camSpec = { a, b, f: tt => camMove(tt, a, b, p0, p1, l0, l1, fov, fov1, false) }; }
const pos = (alvo, yaw, d, dy) => [alvo[0] + Math.sin(yaw * Math.PI / 180) * d, alvo[1] + dy, alvo[2] + Math.cos(yaw * Math.PI / 180) * d];

// ——— ambientes (TABELA DE LUMINÂNCIA, regra 111: todos de dia com o mesmo nível; o Horebe um pouco mais baixo por causa da rocha; o fim esquenta devagar) ———
const AMB = {
  dia: { top: '#3a86d8', hor: '#cfe8f2', hs: '#ffffff', hg: '#7a8a5a', hi: 1.95, kc: '#fff4e0', ki: 1.7, luz: '#fffaf0', fog: '#e0e8e4', nuv: '#ffffff' },
  horebe: { top: '#3a86d8', hor: '#cfe8f2', hs: '#fff6e8', hg: '#8a7458', hi: 1.9, kc: '#fff0d8', ki: 1.6, luz: '#fff8ee', fog: '#ece0c8', nuv: '#ffffff' },
  meio: { top: '#3e82d4', hor: '#eef0dc', hs: '#fff8ea', hg: '#7a7a56', hi: 1.95, kc: '#ffeccc', ki: 1.7, luz: '#fff8ec', fog: '#e8e4d0', nuv: '#fff8ec' },   // a parada clara da rampa (lum ≥ 230: nunca cinza)
  deserto: { top: '#3a86d8', hor: '#cfe8f2', hs: '#f6ecdc', hg: '#7a6a50', hi: 1.45, kc: '#fff0d8', ki: 1.25, luz: '#fff6ea', fog: '#e8dcc4', nuv: '#ffffff' },   // a trilha do deserto: areia clara, luz mais baixa (o corte vem da caverna escura: regra 15)
  tarde: { top: '#4a7ccc', hor: '#f6dcae', hs: '#fff2e0', hg: '#7a6a50', hi: 1.95, kc: '#ffdcb0', ki: 1.7, luz: '#fff6ea', fog: '#f2d8b0', nuv: '#fff0dc' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor)); skyMat.uniforms.usaMeio.value = (a.mei && !b) ? 1 : 0; if (a.mei) skyMat.uniforms.mei.value.set(a.mei);
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  const L = m(a.luz, b?.luz); SPR_ALL_MATS.forEach(mt => mt.color.set(L)); return L;
}
// rampa de três paradas (dia → meio claro → tarde): regra 23
const quente = k => { ambiente(AMB.dia); key.color.set(mixc(AMB.dia.kc, '#ffd09a', k)); hemi.color.set(mixc(AMB.dia.hs, '#fff0dc', k)); const L = mixc(AMB.dia.luz, '#fff0de', k); SPR_ALL_MATS.forEach(mt => mt.color.set(L)); return L; };   // [080] o fim esquenta só a LUZ (o céu fica azul: a rampa azul → creme passava pelo cinza, regra 67)
const rampa = k => k < 0.5 ? ambiente(AMB.dia, AMB.meio, k * 2) : ambiente(AMB.meio, AMB.tarde, k * 2 - 1);

// quem a frase cita (presente na cena) entra no _foco (regra 52 / lição 052)
const CITA = [[0.80, 1.15, ['elias']], [9.56, 9.9, ['eliseu']], [13.04, 13.5, ['eliseu']], [19.12, 19.4, ['elias']], [28.56, 28.9, ['eliseu']], [33.92, 34.2, ['elias']], [40.72, 41.2, ['eliseu']], [52.08, 52.5, ['elias']]];
const GRUPO_PAL = [[47.83, 48.30, 'povo']];   // [regra 113] palavra de grupo: ≥ 8 pessoas à vista
const DIR = { chega: 1, parte: -1, volta: 1 };   // [regra 104] direção de tela: ir até Eliseu = para a direita; partir com Elias = para a esquerda; voltar para casa = para a direita
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _dar = null, _darAnt = null, _cotAnt = null, _quadAnt = null, _juntAnt = null, _juntas = {};
let _partida = null, _dirKey = null, _dirIni = {}, _falam = [], _inteiros = [], _margem = [], _segura = [], _percurso = null, _livre = null, _mantoVoo = null, _mantoVeste = null, _boisInteiros = [];
let _capAnt = null, _cabo = false, _tocaManto = false, _jato = null, _travessa = null;
let _pega = null, _pegaAnt = null, _pegou = {}, _porta = null, _quebra = null, _soltos = [], _assento = null, _levanta = null, _levIni = {}, _luzPts = [], _toques = [], MANTO_PANO_T = null, _brHist = [], _fora = true;
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function caixaTela(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return null; let x0 = 9, x1 = -9, y0 = 9, y1 = -9, atr = false;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z); if (p[2] > 1) atr = true; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  return { x0, x1, y0, y1, atras: atr }; }
function altObj(lista) { const c = caixaTela(lista); if (!c) return 0; return Math.max(0, Math.min(1, c.y1) - Math.max(-1, c.y0)) / 2; }
const cortado = obj => { const b = new THREE.Box3().setFromObject(obj); if (b.isEmpty()) return false; let den = 0, fo = 0;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
  return den > 0 && fo > 0; };
const raioNDC = (P, r) => r / Math.max(0.05, cam.position.distanceTo(P)) / Math.tan(cam.fov * Math.PI / 360);
const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora', 'reverente', 'falaChora'];
const RAIVA = ['focus', 'falaFocus', 'corajoso', 'falaCorajoso', 'firme', 'falaFirme', 'angry', 'bravo'];   // [regra 39] ninguém nesta história tem sobrancelha de raiva ("seco" ≠ bravo)
function atrasDeCartao(Pw, vis) { const Pp = proj(Pw.x, Pw.y, Pw.z), dP = cam.position.distanceTo(Pw);
  for (const [o, oc] of vis) { const om = oc.m; if (cam.position.distanceTo(om.position) > dP - 0.05) continue; const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = topoCartao(o);
    const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0], yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
    if (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt) return o; }
  return null; }
function cabecaTela(k) { const m = cards[k].m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), F = rostoCartao(k), c = proj(F.x, F.y, F.z), e = proj(F.x + 0.28 * s * ax, F.y + 0.27 * s, F.z + 0.28 * s * az);
  return { x: c[0], y: c[1], rx: Math.abs(e[0] - c[0]), ry: Math.abs(e[1] - c[1]) }; }
// a mesma lógica de "quem cabe inteiro no plano" (075): decidida com a câmera do 1º, do meio e do último quadro; quem ficaria fatiado sai do plano INTEIRO
const _visCache = {};
function noPlano(k, x, z) { const key = _cena + '|' + k; if (key in _visCache) return _visCache[key]; if (TESTE === 'fatia') return true;
  let ok = true; const spec = _camSpec;
  for (const tt of [spec.a, (spec.a + spec.b) / 2, spec.b - 1e-3]) { spec.f(tt); const Rr = camR(); let den = 0, fora = 0;
    for (const y of [0.6, 1.34]) for (const s of [-1, 1]) { const q = proj(x + Rr.x * 0.44 * s, y, z + Rr.z * 0.44 * s); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fora++; }
    if (den && fora) ok = false; }
  spec.f(_t); _visCache[key] = ok; return ok; }
const _nuvCache = {};
function nuvensDoPlano() { if (!_camSpec || TESTE === 'nuvemCortada') return; const key = _cena;
  if (!_nuvCache[key]) { const fora = new Set(), cen = new Set(), spr = new Set();
    for (let j = 0; j <= 8; j++) { const tt = lerp(_camSpec.a, _camSpec.b - 1e-3, j / 8); _camSpec.f(tt);
      NUVENS.forEach((n, i) => { if (cortado(n)) fora.add(i); });
      if (TESTE !== 'cenarioCortado') CENARIO.forEach((c, i) => { if (!c.fixo && cortado(c.g)) cen.add(i); });
      SPR.forEach((f, i) => { if (!f.m.visible) return; const Rr = camR(), P = f.m.position; let den = 0, fo = 0; for (const y of [0.2, 1.75]) for (const s2 of [-1, 1]) { const q = proj(P.x + Rr.x * 0.34 * s2, y, P.z + Rr.z * 0.34 * s2); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; } if (den && fo) spr.add(i); }); }   // (o CORPO do figurante, não o cartão de 1,6 m)
    _camSpec.f(_t); _nuvCache[key] = { fora, cen, spr }; }
  _nuvCache[key].fora.forEach(i => NUVENS[i].visible = false); _nuvCache[key].cen.forEach(i => CENARIO[i].g.visible = false); _nuvCache[key].spr.forEach(i => { SPR[i].m.visible = false; if (SPR[i].tig) SPR[i].tig.visible = false; }); }   // [075] figurante que ficaria fatiado sai do plano INTEIRO

function auditoria() {
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  const figs = SPR.filter(f => f.m.visible);
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, prot: _prot || _foco[0] || null,
    fechados: vis.filter(([k]) => FECHA.includes((_pose[k] || {}).e)).map(([k]) => k),
    passos: vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => ({ k, x: c.m.position.x, z: c.m.position.z })),
    cima: {}, caixas: [], particulas: [] };
  const C = res.caixas;
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position;
    const T = topoCartao(k), Fw = rostoCartao(k), topo = T.y - P.y;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]))
      .concat([75, 525].flatMap(u => [925, 150].map(v => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z)[0]; })));
    const yTopo = proj(T.x, T.y, T.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(Fw.x, Fw.y, Fw.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    const bloqueadores = [...vis.filter(([o]) => o !== k).map(([o, oc]) => [o, oc.m, topoCartao(o)]), ...figs.map((f, i) => [`figurante ${i}`, f.m, V3(f.m.position.x, f.m.position.y + 1.8, f.m.position.z)])];
    for (const [o, om, oT] of bloqueadores) { const d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position;
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    const fr = 0.24 * s;
    const cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * fr * ax, Fw.y + sy * fr, Fw.z + sx * fr * az)));
    const bx0 = Math.min(...cs.map(c => c[0])), bx1 = Math.max(...cs.map(c => c[0])), by0 = Math.min(...cs.map(c => c[1])), by1 = Math.max(...cs.map(c => c[1]));
    for (const [o, hs] of Object.entries(_maos)) { if (o === k || !cards[o].m.visible) continue;   // [regra 31] mão de outro no rosto
      for (const Hm of hs) { const q = proj(Hm.x, Hm.y, Hm.z); if (q[0] > bx0 && q[0] < bx1 && q[1] > by0 && q[1] < by1 && cam.position.distanceTo(Hm) < cam.position.distanceTo(Fw) - 0.05) C.push(`mão de ${o} no rosto de ${k}`); } }
    for (const [nome, o] of _parts) { if (!visivel(o)) continue; const Q = o.getWorldPosition(new THREE.Vector3()), dq = cam.position.distanceTo(Q);   // [regras 12/50] partícula no rosto ou acima da cabeça
      const lx = (Q.x - Fw.x) * ax + (Q.z - Fw.z) * az, ly = Q.y - Fw.y;
      if (dq < dF && Math.abs(lx) < fr && Math.abs(ly) < fr) res.particulas.push(`partícula (${nome}) no rosto de ${k}`);
      else if (Math.abs(lx) < fr && Q.y > T.y && Q.y < T.y + 0.5 && dq < dF + 0.5) res.particulas.push(`partícula (${nome}) acima da cabeça de ${k}`); }
    for (const g of GLOWS) { if (!g.visible || g.userData.dono !== k) continue; const hs = 0.7 * g.scale.y / 2, gy = proj(g.position.x, g.position.y + hs, g.position.z)[1];   // [055] glow = auréola
      const gx0 = proj(g.position.x - 0.7 * g.scale.x / 2 * ax, g.position.y, g.position.z - 0.7 * g.scale.x / 2 * az)[0], gx1 = proj(g.position.x + 0.7 * g.scale.x / 2 * ax, g.position.y, g.position.z + 0.7 * g.scale.x / 2 * az)[0];
      const hx0 = proj(T.x - fr * ax, T.y, T.z - fr * az)[0], hx1 = proj(T.x + fr * ax, T.y, T.z + fr * az)[0];
      if (gy > yTopo - 0.005 && Math.max(gx0, gx1) > Math.min(hx0, hx1) && Math.min(gx0, gx1) < Math.max(hx0, hx1)) C.push(`glow de ${k} passa do topo da cabeça (auréola)`); }
  }
  res.particulas = [...new Set(res.particulas)];
  // [045/048 · regra 17] cartão dentro de objeto sólido
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
    for (const o of OBST) { const om = o.m || o; if (!visivel(om)) continue; const b = new THREE.Box3().setFromObject(om, true);
      for (const u of [-0.2, 0, 0.2]) for (const h of [0.08, 0.5]) if (b.containsPoint(V3(P.x + u * sc * ax, P.y + h * sc, P.z + u * sc * az))) { res.dentro.push(`${k} dentro de ${o.o || om.name || 'objeto'}`); break; } } }
  res.dentro = [...new Set(res.dentro)];
  if (_obj) { res.objChave = { nome: _obj[0], alt: altObj(_obj[1]) }; if (_objMin && res.objChave.alt < _objMin) C.push(`OBJETO DO VERBO ${_obj[0]} com ${(res.objChave.alt * 100).toFixed(0)}% < ${(_objMin * 100).toFixed(0)}% da altura`); }
  // [regra 34] cabeça fora do canvas do cartão (lean)
  for (const [k] of vis) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180, desce = desceDe(po);
    for (const [u, v] of [[300, 140], [150, 160], [450, 160], [150, 430], [450, 430]]) { const du = u - 300, dv = v + desce - 975, uu = 300 + du * Math.cos(a) - dv * Math.sin(a);
      if (uu < -100 || uu > 700) { C.push(`${k}: cabeça fora do canvas do cartão (u ${uu.toFixed(0)})`); break; } } }
  // [regras 1/57] pose no chão sem câmera alta
  for (const [k] of vis) { const po = _pose[k] || {}, dy = cam.position.y - _alvo.y, angC = Math.atan2(dy, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
    if ((po.aj || 0) > 0.5 && angC < 35) C.push(`${k} AJOELHADO com câmera a ${angC.toFixed(0)}° (< 35°)`);
    if ((po.sd || 0) > 0.5 && dy < 1.2) C.push(`${k} SENTADO (${po.sd.toFixed(2)}) com câmera baixa: y − alvo.y = ${dy.toFixed(2)} < 1,2`); }
  for (const [a, b, nomes] of CITA) if (_t >= a && _t < b) for (const k of nomes) if (!_foco.includes(k)) C.push(`${k} é citado na frase (${a.toFixed(2)}–${b.toFixed(2)}) e está fora do _foco`);
  // [regra 23] céu cinza (uniforms)
  if (visivel(ceu)) for (const [nome, c] of [['alto', skyMat.uniforms.top.value], ['horizonte', skyMat.uniforms.hor.value]]) { const hx = c.getHex(), r = hx >> 16 & 255, g = hx >> 8 & 255, b = hx & 255, lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (Math.max(r, g, b) - Math.min(r, g, b) < 25 && lum < 230) C.push(`céu cinza no ${nome} (max−min ${(Math.max(r, g, b) - Math.min(r, g, b)).toFixed(0)}, lum ${lum.toFixed(0)})`); }
  for (const e of new Set(_falaErr)) C.push(`FALA com olhos diferentes: ${e}`);
  for (const [k] of vis) if (['falaFeliz', 'talk'].includes((_pose[k] || {}).e)) C.push(`${k} com '${_pose[k].e}' (fala alegre é falaAlegre)`);
  for (const [k] of vis) if (RAIVA.includes((_pose[k] || {}).e)) C.push(`${k} com '${_pose[k].e}' (sobrancelha de raiva/bronca, regra 39)`);
  // [066] cabeça abaixo de 60% da altura para TODOS do _foco
  for (const q of res.foco) if (!q.invisivel && q.yTopo < -0.2) C.push(`${q.k}: cabeça abaixo de 60% da altura`);
  // [regra 47] o objeto passado não SALTA (≤ 5% da largura e ≤ 15% de tamanho por quadro)
  if (_dar && _dar.obj && _t >= _dar.desde) { const P = _dar.obj.getWorldPosition(new THREE.Vector3()), q = proj(P.x, P.y, P.z), h = _dar.alt ? _dar.alt() : null, a = _darAnt;
    if (_t >= _dar.palavra && _dar.destino && P.distanceTo(_dar.destino) > 0.12) C.push(`dar: ${_dar.nome} não chegou ao destino na palavra (${P.distanceTo(_dar.destino).toFixed(2)} m)`);
    if (a && Math.abs(_t - a.t) <= 0.001) C.push(...a.err);
    else { const err = [];
      if (a && a.cena === _cena && a.nome === _dar.nome && _t - a.t > 0.001 && _t - a.t < 0.04) { const dx = Math.hypot(q[0] - a.x, (q[1] - a.y) * H / W) / 2;
        if (dx > 0.05) err.push(`dar: ${_dar.nome} SALTA ${(dx * 100).toFixed(0)}% da largura num quadro`);
        if (h && a.h && Math.abs(h / a.h - 1) > 0.15) err.push(`dar: ${_dar.nome} muda de tamanho ${(Math.abs(h / a.h - 1) * 100).toFixed(0)}% num quadro`); }
      C.push(...err); _darAnt = { t: _t, cena: _cena, nome: _dar.nome, x: q[0], y: q[1], h, err }; } }
  // [regra 48] cotovelo que troca de lado num quadro
  { const lados = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), ux = b.mao[0] - b.sh[0], uy = b.mao[1] - b.sh[1], L = Math.hypot(ux, uy), cr = (ux * (b.cot[1] - b.sh[1]) - uy * (b.cot[0] - b.sh[0])) / Math.max(L, 1);
        if (L > 40 && Math.abs(cr) > 30) lados[k + sd] = Math.sign(cr); } }
    const a = _cotAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) C.push(...a.err);
    else { const err = [];
      if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04) for (const [kk, v] of Object.entries(lados)) if (a.lados[kk] && a.lados[kk] !== v) err.push(`COTOVELO de ${kk} troca de lado num quadro`);
      C.push(...err); _cotAnt = { t: _t, cena: _cena, lados, err }; } }
  // [regras 28/41/98/103] COLUNA de luz: a ≥ 15% da borda onde aparece; base no chão com a poça; ponta de cima fora do quadro
  for (const Cl of CILS) { if (!Cl.G.visible || Cl.o < 0.05) continue; const P = Cl.G.position, y0 = P.y - Cl.h / 2, pts = [], rxC = Cl.r / cam.position.distanceTo(V3(P.x, cam.position.y, P.z)) / Math.tan(cam.fov * Math.PI / 360) / (W / H);
    for (let y = y0; y <= y0 + Cl.h; y += 0.25) { const q = proj(P.x, y, P.z); if (q[2] < 1 && Math.abs(q[1]) < 1 && Math.abs(q[0]) < 1 + rxC) pts.push(q); }
    if (pts.some(q => Math.abs(q[0]) > 0.70)) C.push(`COLUNA de luz a menos de 15% da borda`);
    if (y0 > 0.05) C.push(`COLUNA de luz não encosta no chão (base a ${y0.toFixed(2)} m)`);
    const tp = proj(P.x, P.y + Cl.h / 2, P.z); if (tp[2] < 1 && tp[1] < 1 && Math.abs(tp[0]) < 1) C.push('COLUNA de luz com a ponta de cima DENTRO do quadro (parece chama)');
    if (Cl.poca && !Cl.poca.visible) C.push('COLUNA de luz sem a poça no chão');
    for (const k of _foco) { if (!cards[k].m.visible) continue; const m = cards[k].m, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), y = m.position.y + 0.9;   // [regra 98] plano solo: o eixo dentro da meia-largura do cartão, ATRÁS dele
      const cx = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * ax, y, m.position.z + 0.45 * m.scale.x * az)[0] - cx), lx = proj(P.x, y, P.z)[0];
      if (Math.abs(lx - cx) > hw) C.push(`COLUNA de luz fora de ${k} (eixo a ${(Math.abs(lx - cx) / hw).toFixed(2)} meias-larguras)`);
      if (cam.position.distanceTo(V3(P.x, y, P.z)) < cam.position.distanceTo(m.position)) C.push(`COLUNA de luz NA FRENTE de ${k}`); } }
  // [regra 52] cabeça fora do topo com o tronco dentro (cartões e figurantes)
  { const dentro = q => q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1;
    for (const [k] of vis) { const T = topoCartao(k), Tr = poseCartao(k, 300, 620), qt = proj(T.x, T.y, T.z), qr = proj(Tr.x, Tr.y, Tr.z); if (dentro(qr) && qt[1] > 1) C.push(`CABEÇA de ${k} fora do topo (tronco dentro)`); }
    SPR.forEach((s2, i) => { if (!s2.m.visible) return; const P = s2.m.position, qt = proj(P.x, P.y + 1.73, P.z), qr = proj(P.x, P.y + 0.76, P.z); if (dentro(qr) && qt[1] > 1) C.push(`CABEÇA do figurante ${i} fora do topo (tronco dentro)`); }); }
  // [regras 54/67] o céu em faixas de 5% até o horizonte (a mesma conta do shader)
  if (visivel(ceu) && _fora) { const U = skyMat.uniforms, cA = new THREE.Color();
    for (let i = 0; i < 20; i++) { const yN = 1 - (i + 0.5) * 0.1, d = V3(0, yN, 0.5).unproject(cam).sub(cam.position).normalize(); if (d.y <= 0) break; const f = Math.pow(clamp(d.y), 0.55);
      if (U.usaMeio.value > 0.5) { if (f < 0.45) cA.copy(U.hor.value).lerp(U.mei.value, f / 0.45); else cA.copy(U.mei.value).lerp(U.top.value, (f - 0.45) / 0.55); } else cA.copy(U.hor.value).lerp(U.top.value, f);
      const x = cA.getHex(), rr = x >> 16 & 255, gg = x >> 8 & 255, bb = x & 255, mm = Math.max(rr, gg, bb) - Math.min(rr, gg, bb), lum = 0.299 * rr + 0.587 * gg + 0.114 * bb;
      if (mm < 25 && lum < 230) { C.push(`céu cinza na faixa ${i * 5}–${i * 5 + 5}% (max−min ${mm}, lum ${lum.toFixed(0)})`); break; } } }
  // [regra 77] antebraços em X / mão que passa da linha do meio
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.frente || po.ora) continue; const bl = bracoPos(po.arms, -1), br = bracoPos(po.arms, 1);
    const cruza = (p1, p2, p3, p4) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0; };
    const ergue = bl.mao[1] < 640 && br.mao[1] < 640;
    if (cruza(bl.cot, bl.mao, br.cot, br.mao)) C.push(`${k}: ANTEBRAÇOS EM X`);
    else if (ergue && (br.mao[0] < 295 || bl.mao[0] > 305)) C.push(`${k}: mão passa da linha do meio (antebraços em X)`);
    else if (ergue && br.mao[0] - bl.mao[0] < 110) _juntas[k] = br.mao[0] - bl.mao[0]; }
  // [regras 6/26/52] FATIA de cartão na borda de lado
  for (const [k] of vis) { let den = 0, fora = 0; for (const u of [80, 520]) for (const v of [330, 700]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[1]) > 1) continue; if (Math.abs(q[0]) <= 1) den++; else fora++; }
    if (den && fora) C.push(`${k}: FATIA na borda de lado do quadro`); }
  // [regras 4/82/96] MÃO NO QUADRIL com o cotovelo para fora (2 quadros seguidos)
  { const q = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if ((b.mao[1] > 585 && b.mao[1] < 700 && (b.cot[0] - b.sh[0]) * sd > 45 && (b.cot[0] - b.mao[0]) * sd > 25) || (b.mao[1] > 552 && b.mao[1] < 700 && (b.cot[0] - b.sh[0]) * sd > 60 && Math.abs(b.mao[0] - 300) < 200)) q[k + sd] = 1; } }
    const a = _quadAnt; if (a && Math.abs(_t - a.t) <= 0.001) C.push(...a.err);
    else { const n = {}, err = []; for (const kk of Object.keys(q)) { n[kk] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[kk] ? a.n[kk] : 0) + 1; if (n[kk] > 1) err.push(`MÃO NO QUADRIL com o cotovelo para fora: ${kk} (${n[kk]} quadros)`); }
      C.push(...err); _quadAnt = { t: _t, cena: _cena, n, err }; } }
  { const a = _juntAnt; if (a && Math.abs(_t - a.t) <= 0.001) C.push(...a.err);
    else { const n = {}, err = []; for (const [kk, g] of Object.entries(_juntas)) { n[kk] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[kk] ? a.n[kk] : 0) + 1; if (n[kk] > 6) err.push(`${kk}: mãos JUNTAS no meio por ${n[kk]} quadros`); }
      C.push(...err); _juntAnt = { t: _t, cena: _cena, n, err }; } }
  // [regra 68] nuvem cortada; cenário cortado; [regras 109/120] tronco atrás da cabeça; aresta sobre a cabeça
  if (visivel(ceu)) for (const n of NUVENS) { if (n.visible && cortado(n)) { C.push('NUVEM cortada na borda do quadro'); break; } }
  for (const c of CENARIO) if (!c.fixo && visivel(c.g) && cortado(c.g)) { C.push(`CENÁRIO cortado na borda (${c.tipo})`); break; }
  for (const c of CENARIO) { if (!visivel(c.g)) continue; for (const [A, Bt, r] of c.troncos) for (const [k, cc] of vis) {
      const s0 = cc.m.scale.x, T = topoCartao(k), Q = poseCartao(k, 300, 445), a = yawDe(cc.m), ax = Math.cos(a), az = -Math.sin(a), F = rostoCartao(k);
      const qF = proj(F.x, F.y, F.z); if (qF[2] >= 1 || Math.abs(qF[0]) > 1.05 || Math.abs(qF[1]) > 1.05) continue;
      const xl = proj(F.x - 0.27 * s0 * ax, F.y, F.z - 0.27 * s0 * az)[0], xr = proj(F.x + 0.27 * s0 * ax, F.y, F.z + 0.27 * s0 * az)[0], yt = proj(T.x, T.y, T.z)[1], yq = proj(Q.x, Q.y, Q.z)[1], dK = cam.position.distanceTo(cc.m.position);
      let bate = false; for (let i = 0; i <= 12 && !bate; i++) { const P = A.clone().lerp(Bt, i / 12); if (cam.position.distanceTo(P) < dK) continue; const q = proj(P.x, P.y, P.z); if (q[2] >= 1) continue;
        const rr = r / cam.position.distanceTo(P) / Math.tan(cam.fov * Math.PI / 360) / (W / H); if (q[0] + rr > Math.min(xl, xr) && q[0] - rr < Math.max(xl, xr) && q[1] < yt && q[1] > yq) bate = true; }
      if (bate) C.push(`TRONCO (${c.tipo}) atrás da cabeça de ${k}`); } }
  for (const [k] of vis) { const T = topoCartao(k), qt = proj(T.x, T.y, T.z), dT = cam.position.distanceTo(T); if (qt[2] >= 1 || Math.abs(qt[0]) > 1 || Math.abs(qt[1]) > 1) continue;
    for (const [x, z, y0, y1] of ARESTAS) { const a = proj(x, y0, z), b = proj(x, y1, z); if (a[2] >= 1 || b[2] >= 1 || cam.position.distanceTo(V3(x, T.y, z)) < dT) continue;
      if (qt[1] < Math.min(a[1], b[1]) || qt[1] > Math.max(a[1], b[1])) continue; const u = (qt[1] - a[1]) / ((b[1] - a[1]) || 1e-6), xe = lerp(a[0], b[0], u);
      if (Math.abs(xe - qt[0]) < 0.04) C.push(`ARESTA do cenário sobre a cabeça de ${k} (fio de marionete)`); } }
  // [regra 66] piscada perto da palavra-chave
  if (pertoChave(_t)) for (const k of _foco) if (cards[k].m.visible && (_pose[k] || {}).blink) C.push(`${k} PISCA perto da palavra-chave (${_t.toFixed(2)} s)`);
  // mão escondida atrás da cabeça
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (((u - 300) / 150) ** 2 + ((v - 275) / 140) ** 2 < 1 && po.frente !== (sd < 0 ? 'e' : 'd')) C.push(`${k}: mão ESCONDIDA atrás da cabeça`); } }
  // [regras 63/65] objetos-chave inteiros (e, em _margem, a ≥ 5% das bordas)
  for (const [nome, objs] of _inteiros) { const c = caixaTela(objs); if (c && (c.atras || c.x0 < -1 || c.x1 > 1 || c.y0 < -1 || c.y1 > 1)) C.push(`OBJETO-CHAVE ${nome} cortado pela borda`); }
  for (const [nome, objs] of _margem) { const c = caixaTela(objs); if (c && (c.atras || c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9)) C.push(`${nome} a menos de 5% da borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)})`); }
  // [regra 104] DIREÇÃO DE TELA por chave
  if (_dirKey && _partida) for (const [k, x] of Object.entries(_partida)) { const id = _cena + k; if (!(id in _dirIni)) _dirIni[id] = x; const dx = x - _dirIni[id];
    if (Math.abs(dx) > 0.08 && Math.sign(dx) !== DIR[_dirKey]) C.push(`DIREÇÃO DE TELA de ${k} invertida (${_dirKey})`); }
  // [regra 121] MÃOS DADAS: mãos de duas pessoas a < 8% da largura (fora de toque/entrega)
  if (!_toques.length && !_dar) { const ms = vis.map(([k]) => [k, (_maos[k] || [])]); for (let i = 0; i < ms.length; i++) for (let j = i + 1; j < ms.length; j++) for (const A of ms[i][1]) for (const Bm of ms[j][1]) {
    const a = proj(A.x, A.y, A.z), b = proj(Bm.x, Bm.y, Bm.z); if (Math.abs(a[0]) > 1 || Math.abs(b[0]) > 1) continue; const d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    if (d < 0.08 && (A.y > 0.75 || Bm.y > 0.75)) C.push(`MÃOS de ${ms[i][0]} e ${ms[j][0]} a ${(d * 100).toFixed(1)}% da largura (parecem de mãos dadas)`); } }
  // [regra 75] quem FALA gesticula com a palma para cima (palma vertical = ERRO)
  for (const k of _falam) { const po = _pose[k]; if (po && cards[k].m.visible && po.palmas) C.push(`${k} fala com a PALMA VERTICAL (regra 75)`); }
  // [regras 76/105] BOCA/QUEIXO de quem está no _foco coberto por outro cartão mais perto
  for (const k of _foco) { if (!cards[k].m.visible) continue; const dk = cam.position.distanceTo(cards[k].m.position);
    for (const dv of [70, 125]) { const Pm = rostoCartao(k, 0, dv), q = proj(Pm.x, Pm.y, Pm.z); let quem = null;
      for (const [o, oc] of vis) { if (o === k || cam.position.distanceTo(oc.m.position) > dk - 0.05) continue;
        const ch = cabecaTela(o); if (((q[0] - ch.x) / ch.rx) ** 2 + ((q[1] - ch.y) / ch.ry) ** 2 < 1) { quem = o; break; }
        const A = poseCartao(o, 165, 410), Bq = poseCartao(o, 435, 960), a = proj(A.x, A.y, A.z), b = proj(Bq.x, Bq.y, Bq.z);
        if (q[0] > Math.min(a[0], b[0]) && q[0] < Math.max(a[0], b[0]) && q[1] > Math.min(a[1], b[1]) && q[1] < Math.max(a[1], b[1])) { quem = o; break; } }
      if (quem) { C.push(`${dv < 100 ? 'BOCA' : 'QUEIXO'} de ${k} coberto por ${quem}`); break; } } }
  // [regra 112] plano com _foco e _alt = 0 (AUDIT desligada)
  if (_foco.length && !_alt) C.push(`plano ${_cena} com _foco e _alt = 0`);
  // [regra 113] palavra de grupo com menos de 8 pessoas à vista
  for (const [a, b, nome] of GRUPO_PAL) if (_t >= a && _t < b) { const n = vis.length + figs.filter(f => { const q = proj(f.m.position.x, 1.0, f.m.position.z); return q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1; }).length;
    if (n < 7) C.push(`"${nome}" com só ${n} pessoa(s) no quadro (regra 113)`); }
  extraAudit(res, vis);
  res.caixas = [...new Set(C)];
  { const f = cam.getWorldDirection(new THREE.Vector3()); f.y = 0; f.normalize(); res.horiz = proj(cam.position.x + f.x * 600, cam.position.y, cam.position.z + f.z * 600)[1]; }
  res.luzPts = []; for (const lp of _luzPts) { const q = proj(lp.P.x, lp.P.y, lp.P.z); res.luzPts.push({ k: lp.k, x: q[0], y: q[1] }); }
  return res;
}

// ——— [069] manto, canga, bois, toco + [080] porta, quebra, objetos soltos, assento, "levanta", pegar (cada uma com um caso em testeQuebra() que PRECISA falhar) ———
function extraAudit(res, vis) { const C = res.caixas;
  // [069 rev 2] a CANGA: pontas a ≥ 5% das bordas; segurada, as mãos À FRENTE da viga
  if (visivel(CANGA_F)) { CANGA_F.updateMatrixWorld(); const pts = [-1, 1].map(s2 => V3(0, 0, s2 * CANGA_L / 2).applyMatrix4(CANGA_F.matrixWorld));
    for (const P of pts) { const q = proj(P.x, P.y, P.z); if (q[2] < 1 && (Math.abs(q[0]) > 0.9 || Math.abs(q[1]) > 0.9)) C.push(`CANGA: ponta a menos de 5% da borda (x ${q[0].toFixed(2)}, y ${q[1].toFixed(2)})`); }
    for (const sg of _segura) { if (!sg.nome.startsWith('canga')) continue; const hs = _maos[sg.dono] || [], fw = V3(0, 0, -1).applyQuaternion(cam.quaternion), prof = P => P.clone().sub(cam.position).dot(fw), dC = prof(CANGA_F.position) - 0.09;
      for (const Hm of hs) if (prof(Hm) > dC - 0.01) { C.push(`CANGA: mão de ${sg.dono} atrás da viga`); break; } }
    if (_livre && cards[_livre.k].m.visible) for (const P of pts) { const [u, v] = noDesenho(_livre.k, P); if (u > 100 && u < 500 && v > 130 && v < 980) C.push(`CANGA: ponta dentro do corpo de ${_livre.k} na tela`); } }
  // [069 rev 2] o manto em VOO não passa pelo rosto de quem recebe
  if (_mantoVoo && visivel(MANTO.m) && MANTO.forma && cards.eliseu.m.visible) { MANTO.m.updateMatrixWorld(); let n = 0;
    for (const [x, y] of MANTO.forma) { const W2 = V3(x, y, 0).applyMatrix4(MANTO.m.matrixWorld), [u, v] = noDesenho('eliseu', W2); if (((u - 300) / 150) ** 2 + ((v - 275) / 140) ** 2 < 1) n++; }
    if (n) C.push(`MANTO em voo sobre o rosto de eliseu (${n} pontos)`); }
  // [regra 17] cartão DENTRO do toco
  if (TORA.visible) { TORA.updateMatrixWorld(); const inv = TORA.matrixWorld.clone().invert();
    for (const [k, c] of vis) { const P = c.m.position; for (const h of [0.08, 0.2, 0.35]) { const l = V3(P.x, P.y + h, P.z).applyMatrix4(inv); if (Math.abs(l.x) < 0.45 && Math.hypot(l.y, l.z) < 0.13) { C.push(`${k} DENTRO do tronco`); break; } } } }
  // [069 rev] MÃO SEM BRAÇO sob o manto vestido
  if (_mantoVeste && visivel(MANTO.m)) { const po = _pose[_mantoVeste], poly = F_VESTE.map(([x, y]) => [300 + x / 0.002, 440 - y / 0.002]);
    const den = (u, v) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > v) !== (yj > v) && u < (xj - xi) * (v - yi) / (yj - yi) + xi) c = !c; } return c; };
    if (po) for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), mid = [(b.cot[0] + b.mao[0]) / 2, (b.cot[1] + b.mao[1]) / 2];
      if (!den(...b.mao) && den(...b.cot) && den(...mid)) C.push(`MÃO SEM BRAÇO: o braço ${sd < 0 ? 'esquerdo' : 'direito'} de ${_mantoVeste} some sob o manto`); } }
  // [069 rev · regra 55] o MANTO se destaca das túnicas (≥ 40 de luminância)
  if (visivel(MANTO.m)) { const lum = h => { const x = new THREE.Color(h).getHex(); return 0.299 * (x >> 16 & 255) + 0.587 * (x >> 8 & 255) + 0.114 * (x & 255); }, m = lum(MANTO_PANO_T || MANTO_PANO);
    for (const k of ['elias', 'eliseu']) if (Math.abs(m - lum(ELENCO[k].manto)) < 40) C.push(`MANTO sem contraste com a túnica de ${k}`); }
  // [regra 16] objeto carregado: o ponto de pega no meio das mãos (≤ 2,5% da largura); o braço alcança o alvo
  for (const sg of _segura) { const hs = _maos[sg.dono]; if (!hs) continue; const M = sg.mao !== undefined ? hs[sg.mao].clone() : hs[0].clone().add(hs[1]).multiplyScalar(0.5), a = proj(sg.P.x, sg.P.y, sg.P.z), b = proj(M.x, M.y, M.z), dd = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    if (dd > 0.025) C.push(`MÃO: ${sg.nome} a ${(dd * 100).toFixed(1)}% da largura das mãos de ${sg.dono}`); }
  // [regras 29/56] o objeto do verbo PERCORRE ≥ 15% da altura da tela até o fim do plano
  if (_percurso && _percurso.fim) { const a = proj(_percurso.P0.x, _percurso.P0.y, _percurso.P0.z), b = proj(_percurso.P.x, _percurso.P.y, _percurso.P.z), d = Math.hypot((a[0] - b[0]) * W / H, a[1] - b[1]) / 2;
    if (d < 0.15) C.push(`PERCURSO: ${_percurso.nome} andou só ${(d * 100).toFixed(0)}% da altura (< 15%)`); }
  // [regra 16] o MANTO pela mão: as duas pegas a ≤ 2,5% da largura das mãos; sem mão, sem voo e sem ombro = solto no ar
  if (_pegaManto && visivel(MANTO.m)) { const d = _pegaManto.dono; if (!cards[d].m.visible) C.push(`MÃO: ${d} segura o manto mas está invisível`);
    else { const pg = pegasManto(), hs = _maos[d];
      for (let i = 0; i < 2; i++) { const a = proj(pg[i].x, pg[i].y, pg[i].z), b = proj(hs[i].x, hs[i].y, hs[i].z), dd = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
        if (dd > 0.025) C.push(`MÃO: a ponta ${i ? 'direita' : 'esquerda'} do manto a ${(dd * 100).toFixed(1)}% da mão de ${d}`); } } }
  if (visivel(MANTO.m) && !_pegaManto && !_mantoVoo && !_mantoVeste) C.push('MANTO solto: sem mão, sem voo e sem ombro');
  // [regra 40] o manto em voo: origem, trajeto e destino no quadro, nunca atrás de um cartão
  if (_mantoVoo && visivel(MANTO.m)) { const P = MANTO.m.position, q = proj(P.x, P.y, P.z); if (Math.abs(q[0]) > 0.95 || Math.abs(q[1]) > 0.95 || q[2] > 1) C.push('MANTO fora do quadro durante o voo');
    for (const k of _mantoVoo) if (!cards[k].m.visible) C.push(`MANTO voando sem ${k} no quadro`);
    const quem = atrasDeCartao(P, vis); if (quem) C.push(`MANTO voando atrás de ${quem}`); }
  // [regra 20] sem sangue: nenhuma malha visível vermelho-viva (R > 150 e R − max(G, B) > 90), fora as chamas
  scene.traverseVisible(o => { if (!o.isMesh || !o.material || !o.material.color || o.material.blending === THREE.AdditiveBlending || CHAMAS.includes(o) || o.parent && CHAMAS.includes(o.parent)) return;
    const c = o.material.color, r = c.r * 255, g = c.g * 255, b = c.b * 255; if (r > 150 && r - Math.max(g, b) > 90) C.push(`COR DE SANGUE em ${o.name || 'malha'}`); });
  // [lição 001] os bois marcados ficam INTEIROS no quadro
  for (const b of _boisInteiros) { if (!visivel(b)) continue; const c = caixaTela([b]); if (c && ((c.x0 < -1 && c.x1 > -1) || (c.x1 > 1 && c.x0 < 1) || (c.y0 < -1 && c.y1 > -1) || (c.y1 > 1 && c.y0 < 1))) C.push(`BOI cortado pela borda`); }
  // ——— [080] ———
  // (PT · regras 16/24) PORTA de dobradiça que se move: a mão de quem puxa na argola (≤ 2,5% da largura); NINGUÉM dentro do raio da folha (largura + 0,1 m)
  //   no setor que ela ainda vai varrer (de 0 até o ângulo atual + 0,15 rad), medido em três pontos de cada cartão; a folha é vista pela face (≤ 45°: regra 101)
  if (_porta) { if (_porta.movendo) { if (!_porta.mao) C.push('PORTA se move sem mão na argola'); else { const a = proj(_porta.mao.x, _porta.mao.y, _porta.mao.z), b = proj(_porta.argola.x, _porta.argola.y, _porta.argola.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
      if (d > 0.025) C.push(`PORTA: a mão a ${(d * 100).toFixed(1)}% da largura da argola`); }
      for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, ya = yawDe(c.m), ax = Math.cos(ya), az = -Math.sin(ya);
        for (const u of [-0.2, 0, 0.2]) { const px = P.x + u * sc * ax, pz = P.z + u * sc * az, dx = HX - px, dz = pz - HZ, r = Math.hypot(dx, dz), ang = Math.atan2(dz, dx);
          if (r < PW + 0.1 && ang > -0.05 && ang < _porta.phi + 0.15) { C.push(`${k} DENTRO do raio da folha da porta (r ${r.toFixed(2)}, ângulo ${(ang * 180 / Math.PI).toFixed(0)}°)`); break; } } } }
    const n = V3(0, 0, 1).applyQuaternion(FOLHA.getWorldQuaternion(new THREE.Quaternion())), v = cam.position.clone().sub(FOLHA.getWorldPosition(new THREE.Vector3())).normalize(), ang = Math.acos(Math.min(1, Math.abs(n.dot(v)))) * 180 / Math.PI;
    if (ang > 50) C.push(`PORTA vista pela ARESTA (${ang.toFixed(0)}°)`); }
  // (QB · lições 008/051) QUEBRA: depois do estalo, as duas pontas quebradas se separam na tela (≥ 3% da altura) e o pedaço vai nas mãos
  if (_quebra && _quebra.depois) { const A = V3(0, 0, 0).copy(PED_PONTA).applyMatrix4(PEDACO.matrixWorld), J = JUNTAS[11].arado; J.updateMatrixWorld(); const Bp = RAB_C.clone().applyMatrix4(J.matrixWorld);
    const a = proj(A.x, A.y, A.z), b = proj(Bp.x, Bp.y, Bp.z), d = Math.hypot((a[0] - b[0]) * W / H, a[1] - b[1]) / 2;
    if (d < 0.03) C.push(`QUEBRA sem separação na tela (${(d * 100).toFixed(1)}% da altura)`);
    if (!PEDACO.userData.lascas.visible) C.push('QUEBRA sem o miolo claro na ponta'); }
  // (SO · regra 16 / lição 035) objeto solto (canga, pedaço, tigela, jarro): visível SEMPRE com um estado — na mão (com _segura), em voo, ou apoiado (a base a ≤ 4 cm do apoio)
  for (const s of _soltos) { if (!visivel(s.obj)) continue;
    if (s.estado === 'mao' && !_segura.some(g => g.nome === s.nome)) C.push(`${s.nome} "na mão" sem a mão conferida`);
    if (s.estado === 'apoio') { const b = new THREE.Box3().setFromObject(s.obj, true); if (Math.abs(b.min.y - s.y) > 0.04) C.push(`${s.nome} parado no ar (base a ${(b.min.y - s.y).toFixed(2)} m do apoio)`); } }
  for (const o of [CANGA_F, JARRO]) if (visivel(o) && !_soltos.some(s => s.obj === o)) C.push(`${o.name} visível sem estado (mão, voo ou apoio)`);
  if (visivel(PEDACO) && _quebra && (_quebra.depois || _quebra.solto) && !_soltos.some(s => s.obj === PEDACO)) C.push('cabo do arado visível sem estado');
  // (AS · regras 89/92) o ASSENTO dentro do quadro e coberto ≤ 70% pelo cartão de quem senta
  if (_assento && TORA.visible) { const { k } = _assento, po = _pose[k] || {}; if (po.sd > 0.5) { TORA.updateMatrixWorld(); let n = 0, cob = 0;
    for (let i = 0; i <= 14; i++) { const P = V3(-0.45 + 0.9 * i / 14, 0.13, 0).applyMatrix4(TORA.matrixWorld), q = proj(P.x, P.y, P.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) { C.push('ASSENTO fora do quadro'); break; }
      n++; const [u, v] = noDesenho(k, P); if (u > 165 && u < 435 && v > 130 + desceDe(po) && v < 990) cob++; }
    if (n && cob / n > 0.7) C.push(`ASSENTO coberto ${(cob / n * 100).toFixed(0)}% pelo cartão de ${k} (> 70%)`); } }
  // (LV · regra 63) "levanta": o topo da cabeça sobe ≥ 15% da altura da TELA entre o começo (a) e o fim (b) do verbo
  if (_levanta && cards[_levanta.k].m.visible) { const T = topoCartao(_levanta.k), y = proj(T.x, T.y, T.z)[1], id = _cena;
    if (_t <= _levanta.a + 0.02 || !(id in _levIni)) _levIni[id] = y;
    if (_t >= _levanta.b && (y - _levIni[id]) / 2 < 0.15) C.push(`LEVANTA: a cabeça subiu só ${((y - _levIni[id]) / 2 * 100).toFixed(0)}% da tela (< 15%)`); }
  // (PG · regra 102) PEGAR no mesmo plano: o objeto só fica na mão se a pegada aconteceu NA TELA neste plano; encostando ou segurando, a mão a ≤ 2,5% do punho
  if (_pega) { const id = _cena + _pega.nome, a = _pegaAnt;
    if (!(a && Math.abs(_t - a.t) <= 0.001)) { if (a && a.id === id && _t - a.t < 0.04 && !a.naMao && _pega.naMao) _pegou[id] = true; _pegaAnt = { t: _t, id, naMao: _pega.naMao }; }
    if (_pega.naMao && !_pegou[id]) C.push(`PEGAR: ${_pega.nome} já na mão sem a pegada na tela`);
    if (_pega.naMao || _pega.tocando) { const q1 = proj(_pega.mao.x, _pega.mao.y, _pega.mao.z), q2 = proj(_pega.grip.x, _pega.grip.y, _pega.grip.z), d = Math.hypot(q1[0] - q2[0], (q1[1] - q2[1]) * H / W) / 2;
      if (d > 0.025) C.push(`PEGAR: a mão longe de ${_pega.nome} (${(d * 100).toFixed(1)}% da largura)`); } }
  // ——— [080 rev] regras 128/132/135/145–148 e 70 (cada uma com um caso em testeQuebra que PRECISA falhar) ———
  // (AN · regra 128) close (altura mínima ≥ 40%): coluna de luz visível com o eixo dentro da largura da cabeça = ANTENA (no close, só contraluz)
  if (_alt >= 0.40) for (const Cl of CILS) { if (!Cl.G.visible || Cl.o < 0.05) continue; for (const k of _foco) { if (!cards[k].m.visible) continue; const ch = cabecaTela(k), q = proj(Cl.G.position.x, rostoCartao(k).y, Cl.G.position.z);
    if (Math.abs(q[0] - ch.x) < ch.rx) C.push(`COLUNA de luz em close atrás da cabeça de ${k} (antena: regra 128)`); } }
  // (T · regra 132) OMBROS EM T: cotovelo na altura do ombro (v < 480) com a mão perto do ombro (|v − 455| < 70) e para fora do tronco
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue; for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd);
    if (b.cot[1] < 480 && Math.abs(b.mao[1] - 455) < 70 && (b.cot[0] - b.sh[0]) * sd > 40) C.push(`${k}: OMBRO EM T (cotovelo ${b.cot.map(Math.round)}, mão ${b.mao.map(Math.round)})`); } }
  // (CB · regra 145) o cabo do arado, quando Eliseu ara de perto, aparece como haste: ≥ 10% da altura na tela
  if (_cabo && visivel(JUNTAS[11].arado)) { const A = JUNTAS[11].arado; A.updateMatrixWorld(); const a = RAB_TOP.clone().applyMatrix4(A.matrixWorld), b = RAB_BOT.clone().applyMatrix4(A.matrixWorld), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z), L = Math.hypot((qa[0] - qb[0]) * W / H, qa[1] - qb[1]) / 2;
    if (L < 0.10) C.push(`CABO do arado com ${(L * 100).toFixed(0)}% da altura (< 10%: regra 145)`); }
  // (FI · regra 146) o fio d'água desce do gargalo à palma ≥ 70% na vertical (na tela)
  if (_jato) { const a = proj(_jato.A.x, _jato.A.y, _jato.A.z), b = proj(_jato.B.x, _jato.B.y, _jato.B.z), dx = (a[0] - b[0]) * W / H, dy = a[1] - b[1], f = Math.abs(dy) / Math.max(1e-6, Math.hypot(dx, dy));
    if (f < 0.7 || dy < 0) C.push(`FIO d'água ${(f * 100).toFixed(0)}% vertical (< 70%: regra 146)`); }
  // (VP · regra 147) vapor (ou fumaça) atrás de alguém alinhado com a CABEÇA na projeção (qualquer profundidade)
  for (const m of VAPOR) { if (!m.visible) continue; const q = proj(m.position.x, m.position.y, m.position.z); for (const [k] of vis) { const ch = cabecaTela(k); if (Math.abs(q[0] - ch.x) < ch.rx * 1.05 && q[1] > ch.y - ch.ry && q[1] < ch.y + ch.ry * 3) { C.push(`VAPOR alinhado com a cabeça de ${k} (regra 147)`); break; } } }
  // (CP · regra 148) com a capa vestida, as mãos ficam ≥ 3% da altura da tela abaixo da borda de baixo da gola (fora do gesto de tocar o manto)
  { const q = {}; if (_mantoVeste && !_tocaManto && cards[_mantoVeste].m.visible) { const k = _mantoVeste, po = _pose[k], A = poseCartao(k, 300, 500), Bq = poseCartao(k, 300, 600), pxv = Math.abs(proj(A.x, A.y, A.z)[1] - proj(Bq.x, Bq.y, Bq.z)[1]) / 100, d3 = 0.06 / Math.max(pxv, 1e-6);
      for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, borda = 524; if (u > 140 && u < 460 && Math.abs(v - borda) < d3) q[k + sd] = `v ${v.toFixed(0)}, borda ${borda}, folga ${d3.toFixed(0)}`; } }
    const a2 = _capAnt; if (a2 && Math.abs(_t - a2.t) <= 0.001) C.push(...a2.err);
    else { const n = {}, err = []; for (const kk of Object.keys(q)) { n[kk] = (a2 && a2.cena === _cena && _t - a2.t < 0.04 && a2.n[kk] ? a2.n[kk] : 0) + 1; if (n[kk] > 6) err.push(`MÃO de ${kk} PARADA na borda da capa por ${n[kk]} quadros (${q[kk]}: parece segurar um pão, regra 148)`); }
      C.push(...err); _capAnt = { t: _t, cena: _cena, n, err }; } }
  // (DD · regra 135) "dar" precisa de distância: origem e destino a ≥ 8% da largura na tela
  if (_dar && _dar.origem && _dar.destino) { const a = proj(_dar.origem.x, _dar.origem.y, _dar.origem.z), b = proj(_dar.destino.x, _dar.destino.y, _dar.destino.z); if (Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2 < 0.08) C.push(`DAR ${_dar.nome} com origem e destino a menos de 8% da largura (regra 135)`); }
  // (TV · regra 70) a viga carregada (canga) nunca passa sobre o tronco entre o queixo e o cinto (parece canga no pescoço / tronco de castigo)
  if (_travessa && visivel(_travessa.obj) && cards[_travessa.k].m.visible) { const o = _travessa.obj; o.updateMatrixWorld();
    for (let i = 0; i <= 8; i++) { const P = V3(0, 0, (i / 8 - 0.5) * CANGA_L).applyMatrix4(o.matrixWorld), [u, v] = noDesenho(_travessa.k, P); if (u > 165 && u < 435 && v > 330 && v < 590) { C.push(`TRAVESSA (canga) sobre o tronco de ${_travessa.k} (u ${u.toFixed(0)}, v ${v.toFixed(0)}: regra 70)`); break; } } }
  // (AG · regra 73) água do jarro: gota dentro da caixa do rosto de qualquer cartão
  for (const [k] of vis) { const c = cards[k], s = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a), Fw = rostoCartao(k), fr = 0.24 * s;
    for (const m of GOTAS_A) { if (!m.visible) continue; const lx = (m.position.x - Fw.x) * ax + (m.position.z - Fw.z) * az, ly = m.position.y - Fw.y; if (Math.abs(lx) < fr && Math.abs(ly) < fr) { C.push(`ÁGUA no rosto de ${k}`); break; } } }
}

const _buf = new Uint8Array(W * H * 4);
function lumRosto(fs) { const gl = R.getContext(), out = {};
  for (const q of fs) { if (q.invisivel || !q.F) continue; const px = Math.round((q.F[0] + 1) / 2 * W), py = Math.round((q.F[1] + 1) / 2 * H), h = Math.max(4, Math.round(q.rr * H / 2 * 0.5));
    if (px - h < 0 || px + h >= W || py - h < 0 || py + h >= H) continue;
    const b = new Uint8Array(4 * (2 * h) * (2 * h)); gl.readPixels(px - h, py - h, 2 * h, 2 * h, gl.RGBA, gl.UNSIGNED_BYTE, b);
    let sAc = 0; for (let i = 0; i < b.length; i += 4) sAc += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; out[q.k] = sAc / (b.length / 4); }
  return out; }
function lumPts(pts) { const gl = R.getContext(), out = []; for (const q of pts || []) { const px = Math.round((q.x + 1) / 2 * W), py = Math.round((q.y + 1) / 2 * H), h = 6;
  if (px - h < 0 || px + h >= W || py - h < 0 || py + h >= H) { out.push(null); continue; } const b = new Uint8Array(4 * 4 * h * h); gl.readPixels(px - h, py - h, 2 * h, 2 * h, gl.RGBA, gl.UNSIGNED_BYTE, b);
  let s = 0; for (let i = 0; i < b.length; i += 4) s += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; out.push(s / (b.length / 4)); } return out; }
function topoQuadro() { const gl = R.getContext(), n = 80, b = new Uint8Array(W * n * 4); gl.readPixels(0, H - n, W, n, gl.RGBA, gl.UNSIGNED_BYTE, b); const c = [0, 0, 0]; let m = 0;
  for (let i = 0; i < b.length; i += 4 * 13) { c[0] += b[i]; c[1] += b[i + 1]; c[2] += b[i + 2]; m++; } return c.map(v => v / m); }
function brilhoQuadro() { const gl = R.getContext(); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _buf); let s = 0, n = 0;
  for (let i = 0; i < _buf.length; i += 4 * 97) { s += 0.299 * _buf[i] + 0.587 * _buf[i + 1] + 0.114 * _buf[i + 2]; n++; } return s / n; }
// [076 · regra 94] CHÃO MORTO: abaixo do horizonte, a maior faixa contínua de linhas sem textura (max−min < 5) em fração da altura (usa o _buf do brilhoQuadro)
function chaoMorto(horiz) { let run = 0, best = 0; for (let r = 0; r < H; r += 6) { const ndc = r / H * 2 - 1; if (ndc > horiz) { run = 0; continue; }
    let mn = 999, mx = -1; for (let x = 0; x < W; x += 9) { const i = (r * W + x) * 4, l = 0.299 * _buf[i] + 0.587 * _buf[i + 1] + 0.114 * _buf[i + 2]; if (l < mn) mn = l; if (l > mx) mx = l; }
    if (mx - mn < 5) { run += 6; best = Math.max(best, run); } else run = 0; } return best / H; }

// ——— ajudas da história ———
function camLin(t, a, b, p0, p1, l0, l1, fov = 42) { const k = clamp((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov, false);
  _camSpec = { a, b, f: tt => camLin(tt, a, b, p0, p1, l0, l1, fov) }; }
function maosArado(k, P) { const a = noDesenho(k, P.clone().add(V3(-BARRA_W, 0, 0))), b = noDesenho(k, P.clone().add(V3(BARRA_W, 0, 0))), [l, r] = a[0] < b[0] ? [a, b] : [b, a]; return { ...ikBaixo(-1, clamp(l[0], 208, 222), Math.max(l[1], 682)), ...ikBaixo(1, clamp(r[0], 378, 392), Math.max(r[1], 682)) }; }   // (as mãos ficam sob os ombros: cotovelos colados, nunca no quadril)   // [080 rev] as mãos nas duas pontas da manopla, cotovelos colados   // [080] as duas mãos na manopla, cada uma do seu lado (Eliseu fica com a manopla À FRENTE do corpo: XG)
const XG = 0.62 + RAB_TOP.x;   // o cartão de quem ara fica na linha da manopla (xL + 0,19), não ao lado dela
// [080 rev 3 · regras 26/105] quem das outras juntas fica com o tronco atrás dos bois de Eliseu em ALGUM quadro do plano sai do plano INTEIRO (decidido projetando
//   todos os quadros do plano, com a câmera e as posições de cada quadro; nunca quadro a quadro)
const _lavCache = {};
function lavradoresEscondidos(comEliseu) { const key = _cena; if (_lavCache[key]) return _lavCache[key]; const fora = new Set(); const spec = _camSpec; if (!spec || !comEliseu) return (_lavCache[key] = fora);
  const PL = { '04': [9.0, 12.95], '05': [12.95, 15.75], '06': [15.75, 18.35], '07': [18.35, 20.35], '08': [20.35, 22.05], '09': [22.05, 24.25], '10': [24.25, 28.45], '11': [28.45, 29.8], '12': [29.8, 31.25], '15': [38.8, 41.85] }[_cena.slice(0, 2)] || [spec.a, spec.b];
  for (let tt = PL[0]; tt <= PL[1] - 1e-3; tt += 1 / 30) { spec.f(Math.min(Math.max(tt, spec.a), spec.b)); const xE = xEliseuAra(tt); poeJunta(11, xE, xE * 2.6); const c = caixaTela(JUNTAS[11].bois); if (!c) continue; const dB = cam.position.distanceTo(JUNTAS[11].bois[0].position);
    for (let n = 0; n < 11; n++) { const xL = xLavrador(n, tt), P = V3(xL, 0, ZJ(n) + 0.15), q = proj(P.x, 1.0, P.z), qh = proj(P.x, 1.75, P.z), qp = proj(P.x, 0.05, P.z);
      const naTela = Math.abs(q[0]) < 1.1 && q[2] < 1; if (!naTela) continue;
      if (cam.position.distanceTo(P) > dB && q[0] > c.x0 - 0.08 && q[0] < c.x1 + 0.08 && qh[1] > c.y0 && qp[1] < c.y1) fora.add(n); } }
  spec.f(_t); return (_lavCache[key] = fora); }
function juntas(t, comEliseu = true) {
  const fora = lavradoresEscondidos(comEliseu);
  for (let n = 0; n < 11; n++) { const xL = xLavrador(n, t); poeJunta(n, xL, xL * 2.6); const s = SPR[n]; if (!fora.has(n)) sprPoe(s, xL, ZJ(n) + 0.15, andaFr(t, s, 6.5, FR.arado)); }
  if (comEliseu) { const xL = xEliseuAra(t); poeJunta(11, xL, xL * 2.6); }
}
// a junta de Eliseu depois de solta: os bois saem andando (xb), o arado fica parado em X_PARA, o timão desce até o chão (inclina 0 → 0,57)
function juntaSolta(xb, inclina) { const J = JUNTAS[11], z = ZJ(11); poeBoi(J.bois[0], xb + X_BOI, z - 0.38, 0, xb * 2.6); poeBoi(J.bois[1], xb + X_BOI, z + 0.38, 0, xb * 2.6 + 0.5);
  J.canga.visible = false; J.arado.visible = true; J.arado.position.set(X_PARA + 0.62, 0, z); J.arado.rotation.set(0, 0, -inclina); J.arado.updateMatrixWorld(); }
function naEstrada(s) { let acc = 0; for (let i = 0; i < ESTRADA.length - 1; i++) { const [ax, az] = ESTRADA[i], [bx, bz] = ESTRADA[i + 1], L = Math.hypot(bx - ax, bz - az);
  if (acc + L >= s) { const k = (s - acc) / L; return [lerp(ax, bx, k), lerp(az, bz, k)]; } acc += L; } return ESTRADA[ESTRADA.length - 1]; }
const POVO = [[-3.2, -1.0], [-2.45, -1.3], [-1.7, -1.1], [-0.95, -1.35], [0.95, -1.35], [1.7, -1.15], [2.45, -1.35], [3.2, -1.05], [-4.0, -0.7], [4.0, -0.75], [0.0, -2.6]].map(([dx, dz]) => [FOGO.x + dx, FOGO.z + dz]);   // [080] duas fileiras atrás do fogo (≥ 8 à vista em 'povo': regra 113)
// [080 rev · regra 105] o povo do banquete numa fileira atrás do fogo; quem ficaria com a CABEÇA atrás da panela, do tripé ou de alguém do elenco sai do plano (nada de meia cabeça)
const POVO19B = [[-2.85, 0.95], [-3.15, 0.45], [0.88, 0.95], [1.38, 0.95], [1.76, 0.5]].map(([dx, dz]) => [FOGO.x + dx, FOGO.z + dz]);   // [080 rev] o povo do 19b: dos DOIS lados do grupo, inteiro (nada de meia cabeça atrás de ninguém)
const POVO19 = [[-2.65, -1.2], [-2.05, -1.9], [-1.55, -1.1], [-1.15, -1.95], [-0.85, -1.15], [-0.35, -1.9], [0.75, -1.3], [1.3, -1.9], [1.7, -1.2], [-3.1, -0.6], [0.25, -2.6]].map(([dx, dz]) => [FOGO.x + dx, FOGO.z + dz]);   // [080 rev] o povo do plano 19 (câmera de 3/4 pela direita)
function povoBanquete(t, comendo = true, evita = [], lista = POVO) { lista.forEach(([x, z], i) => { const s = SPR[12 + i]; const H0 = V3(x, 1.72, z), q = proj(H0.x, H0.y, H0.z), dH = cam.position.distanceTo(H0);
  let some = false; for (const o of evita) { const c = caixaTela([o]); if (c && q[0] > c.x0 - 0.06 && q[0] < c.x1 + 0.06 && q[1] > c.y0 - 0.06 && q[1] < c.y1 + 0.08) some = true; }
  for (const [k, c] of Object.entries(cards)) { if (!c.m.visible || cam.position.distanceTo(c.m.position) > dH) continue; const [u, v] = noDesenho(k, H0); if (u > 120 && u < 480 && v > 60 && v < 640) some = true; }
  if (some) return; sprPoe(s, x, z, comendo ? ((Math.floor(t * 1.2 + s.ph) % 3) ? FR.tigela : FR.come) : FR.feliz); if (comendo) tigelaSpr(s); }); }
function fogo(t, k, y0 = 0.3, raio = 0.32) { if (k <= 0.01) return; CHAMAS.forEach((m, i) => { const a = i / CHAMAS.length * Math.PI * 2 + 0.4, r = raio * (i % 3 === 0 ? 0.3 : 1), f = 0.65 + 0.35 * Math.abs(Math.sin(t * 8 + i * 1.9));
  m.visible = true; m.position.set(FOGO.x + Math.cos(a) * r, y0 + 0.3 * k * f * (i % 3 === 0 ? 1.4 : 1), FOGO.z + Math.sin(a) * r * 0.8); m.scale.set(k, Math.max(0.05, k * f * (i % 3 === 0 ? 1.4 : 1)), k); });
  const P = atras(V3(FOGO.x, y0 + 0.35 * k, FOGO.z), 0.3); glow(P.x, P.y, P.z, 1.6 * k, 0.6 * k); }
function vapor(t, base, o = 1) { if (o <= 0.02) return; VAPOR.forEach((m, i) => { const ph = ((t * 0.7 + i / VAPOR.length) % 1); m.visible = true; m.position.set(base.x + Math.sin(i * 2.3 + t) * 0.08, base.y + ph * 0.9, base.z + Math.cos(i * 1.7) * 0.06);
  m.scale.setScalar((0.4 + 0.9 * ph * (1 - ph) * 2.2) * o); _parts.push(['vapor', m]); }); }
const fw = () => V3(0, 0, -1).applyQuaternion(cam.quaternion), prof = P => P.clone().sub(cam.position).dot(fw());
const noRaio = (P, d) => cam.position.clone().add(P.clone().sub(cam.position).multiplyScalar(d / prof(P)));   // o ponto no raio da câmera que passa por P, à profundidade d
const S_OUT = { '-1': ramoDe({ ...SOLTO, ...ikFora(-1, 250, 540) }, -1), '1': ramoDe({ ...SOLTO, ...ikFora(1, 350, 540) }, 1) };
// as duas mãos de k na borda de um objeto (centro C, meia-largura w na horizontal da tela), indo do braço solto (kk 0) até lá (kk 1) em linha reta, ramo fixo
function maosNa(k, Cw, w, kk = 1) { const Rr = camR(), a = noDesenho(k, Cw.clone().addScaledVector(Rr, -w)), b = noDesenho(k, Cw.clone().addScaledVector(Rr, w)), s0 = bracoPos(SOLTO, -1).mao, s1 = bracoPos(SOLTO, 1).mao;
  return { ...ikRamo(-1, lerp(s0[0], a[0], kk), lerp(s0[1], a[1], kk), S_OUT['-1']), ...ikRamo(1, lerp(s1[0], b[0], kk), lerp(s1[1], b[1], kk), S_OUT['1']) }; }
const meioMaos = k => _maos[k][0].clone().add(_maos[k][1]).multiplyScalar(0.5);
const PEITO_ME = { ...SOLTO, ...ikBaixo(-1, 282, 452) };   // [080 rev] a mão esquerda no ALTO do peito, sobre a gola (longe da borda de baixo: regra 148)   // a mão esquerda no peito, abaixo da capa (v 548)
// o PEDAÇO do arado: preso (antes da quebra) → arrancado (estalo) → diante do peito, em pé, com a ponta quebrada para cima (mostra o miolo claro)
const _q0 = new THREE.Quaternion(), _q1 = new THREE.Quaternion(), _p0 = V3(0, 0, 0);
function pedacoPose(P, Q) { PEDACO.visible = true; PEDACO.position.copy(P); PEDACO.quaternion.copy(Q); PEDACO.scale.setScalar(1); PEDACO.updateMatrixWorld(); }
function quatEsq() { const Rr = camR(), ry = Math.atan2(-Rr.z, Rr.x); return new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 3.23, 'XYZ')); }   // o cabo na mão esquerda: a ponta quebrada para cima e para FORA, à esquerda (nunca sobre o rosto)
function quatPeito() { const Rr = camR(), ry = Math.atan2(-Rr.z, Rr.x); return new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 2.19, 'XYZ')); }   // o cabo no plano da tela: a ponta quebrada para cima e para fora (ao lado da cabeça, nunca sobre o rosto)
// a canga da cena 16: na pescoço dos bois → nas mãos → cai no chão ao lado dele
let CANGA_CHAO = null;

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k]; for (const k in _maos) delete _maos[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => { m.visible = false; m.userData.dono = null; }); _gi[tp] = 0; } FOGO_IN.visible = false;
  SOLTOS.forEach(o => o.visible = false); SPR.forEach(s => s.m.visible = false); TIGELAS.forEach(g => g.visible = false); _tg = 0;
  RODA.visible = false; LENHA.scale.y = 1; TORA.visible = false; TORA.scale.set(1, 1, 1); PEDACO.userData.barra.scale.x = 1; FIO.visible = false; POCAS.forEach(m => m.visible = false); poeFolha(0); _cabo = false; _tocaManto = false; _jato = null; _travessa = null; F_VESTE = F_VESTE_CURTO; PEDACO.userData.lascas.visible = false; JUNTAS[11].arado.userData.lascasBaixo.visible = false;
  CILS.forEach(Cl => Cl.set(0)); POCA_H.visible = false; poeFolha(0); SPR_TILT = 0;
  NUVENS.forEach(n => n.visible = true); CENARIO.forEach(c => c.g.visible = true); HOREBE.forEach(o => o.visible = t < 9.0);
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _partida = null; _dirKey = null; _falam = []; _inteiros = []; _margem = [];
  _segura = []; _percurso = null; _livre = null; _mantoVoo = null; _mantoVeste = null; _boisInteiros = []; _pegaManto = null; _pega = null; _porta = null; _quebra = null; _soltos = []; _assento = null; _levanta = null;
  _luzPts = []; _toques = []; _dar = null; _juntas = {}; _fora = true;
  let L = ambiente(AMB.dia);
  const ZE = -0.35, ZA = 0.23, XP = X_PARA + XG, XA = XP - 0.85;   // [080 rev] Eliseu ATRÁS do arado (o cabo fica entre ele e a câmera, à vista)   // XP = Eliseu parado na manopla
  const veste = () => { mantoVestido('eliseu'); _mantoVeste = 'eliseu'; };
  const xs = k => { const P = cards[k].m.position; return proj(P.x, P.y + 0.9, P.z)[0]; };
  const X13 = X_PARA - 6.6, XE13 = X13 + 0.57, XA13 = X13 - 0.58, Z13 = 4.0;   // o lugar da conversa na beira do campo

  if (t < 3.50) {
    // ——— 01 · "então, Elias tá lá depois de ouvir de Deus": na boca da caverna do Horebe; a LUZ quente atrás dele (Deus só como luz), contínua até a poça nos pés ———
    _cena = '01 ouvir'; _foco = ['elias']; _alt = 0.30;   // (plano aberto: a coluna mais larga que os ombros e a poça à vista, regra 128)
    L = ambiente(AMB.horebe); luzSobre(CIL_H, POCA_H, 0.9);
    const al = [HOR.x, 1.25, HOR.z];
    camMove(t, 0, 3.50, pos(al, 14, 7.6, 0.45), pos(al, 11, 6.9, 0.4), al, al, 40);
    pessoa('elias', HOR.x, HOR.z, { e: 'serenoN', blink: B(t, 1), look: 0, ergue: 0.3 * ease(t, 1.7, 2.2), ...SEGURA_DOBRADO }, L);
    mantoNaMao('elias', 0);
    _luzPts.push({ k: 'elias', P: V3(HOR.x, topoCartao('elias').y + 0.22, HOR.z - 0.55) });
  } else if (t < 5.90) {
    // ——— 02 · "'unge Eliseu pra ficar no teu lugar'": de perto, do outro lado; ele ergue o manto dobrado e olha para ele; em "lugar" assente ———
    _cena = '02 unge'; _foco = ['elias']; _alt = 0.40;
    L = ambiente(AMB.horebe);   // [080 rev · regra 128] no close, nada de coluna: CONTRALUZ quente atrás dos ombros
    const al = [HOR.x, 1.3, HOR.z];
    camMove(t, 3.50, 5.90, pos(al, -18, 3.6, 0.12), pos(al, -16, 3.3, 0.1), al, al, 34);
    const ac = t > 5.0 && t < 5.6 ? Math.sin((t - 5.0) / 0.6 * Math.PI * 2) : 0;
    pessoa('elias', HOR.x, HOR.z, { e: 'ternura', blink: B(t, 1), look: 0, aceno: 9 * ac, ...misturaPose(SEGURA_DOBRADO, SEGURA_ALTO, ease(t, 3.6, 4.0)) }, L);
    mantoNaMao('elias', 0);
    { const o = 0.8 - 0.35 * ease(t, 5.3, 5.9), P = atras(poseCartao('elias', 300, 500), 0.25), m = glowT('q', P.x, P.y, P.z, 1.9, o, 1.45); if (m) m.userData.dono = 'elias'; }
    _luzPts.push({ k: 'elias', P: poseCartao('elias', 95, 470) }, { k: 'elias', P: poseCartao('elias', 505, 470) });
  } else if (t < 9.00) {
    // ——— 03 · "e sai andando como quem tá com a cabeça pegando fogo": a trilha do deserto, câmera FIXA; Elias atravessa da esquerda para a direita, depressa, suando ———
    _cena = '03 sai andando'; _foco = ['elias']; _alt = 0.25; _dirKey = 'chega';
    L = ambiente(AMB.deserto);
    camAt([445, 1.45, 10.6], [445, 1.0, 2.6], 40);
    const x = 444.05 + 0.62 * (t - 5.90), z = 2.6 + 0.04 * (x - 445);
    pessoa('elias', x, z, { e: 'perplexo', blink: B(t, 1), look: 0.6, suorTesta: 1, lean: 4, ...SEGURA_DOBRADO, ...passo(t, 7.5) }, L);
    mantoNaMao('elias', 0);
    _partida = { elias: xs('elias') };
  } else if (t < 12.95) {
    // ——— 04 · "ele encontra Eliseu no campo, arando a terra com doze juntas de bois": do alto, as 12 juntas em escalão; Elias na beira do campo, olhando ———
    _cena = '04 doze juntas'; _foco = ['eliseu', 'elias']; _prot = 'eliseu'; _alt = 0.06; SPR_TILT = 0.3;
    camAt([-1.2, 3.4, 8.8], [7.9, 0.35, -6.5], 46);
    juntas(t);
    const xL = xEliseuAra(t);
    poe('eliseu', xL + XG, ZE); pessoa('eliseu', xL + XG, ZE, { e: 'serenoN', blink: B(t, 2), look: 0.6, ...maosArado('eliseu', maoArado(11, xL)), ...passo(t, 6.5) }, L);
    pessoa('elias', 1.3, 2.3, { e: 'serenoN', blink: B(t, 1), look: 0.7, ...SEGURA_DOBRADO }, L);
    mantoNaMao('elias', 0);
  } else if (t < 15.75) {
    // ——— 05 · "e Eliseu ainda por cima puxando a décima segunda": a câmera acompanha a junta dele, a última; as outras onze à frente, no campo ———
    _cena = '05 decima segunda'; _foco = ['eliseu']; _alt = 0.25;
    const x0 = xEliseuAra(12.95), x1 = xEliseuAra(15.75);
    camLin(t, 12.95, 15.75, [x0 - 1.3, 2.5, 7.6], [x1 - 1.3, 2.5, 7.6], [x0 + 2.1, 0.75, -3.0], [x1 + 2.1, 0.75, -3.0], 42);
    juntas(t);
    const xL = xEliseuAra(t);
    poe('eliseu', xL + XG, ZE); pessoa('eliseu', xL + XG, ZE, { e: 'serenoN', blink: B(t, 2), look: 0.6, ...maosArado('eliseu', maoArado(11, xL)), ...passo(t, 6.5) }, L);
  } else if (t < 18.35) {
    // ——— 06 · "suando e focado na vida comum": de perto, as gotas de suor na testa; os olhos firmes no trabalho (sem cara de raiva: regra 39) ———
    _cena = '06 suando'; _foco = ['eliseu']; _alt = 0.30; _cabo = true;
    const x0 = xEliseuAra(15.75), x1 = xEliseuAra(18.35);
    camLin(t, 15.75, 18.35, [x0 + 1.25, 1.6, 6.9], [x1 + 1.25, 1.6, 6.9], [x0 + 1.05, 1.05, -0.2], [x1 + 1.05, 1.05, -0.2], 40);   // [080 rev] o arado INTEIRO à vista: o cabo como haste diante dele, as mãos na manopla
    juntas(t);
    const xL = xEliseuAra(t);
    poe('eliseu', xL + XG, ZE); pessoa('eliseu', xL + XG, ZE, { e: 'serenoN', blink: B(t, 2), look: 0.55, suorTesta: 1, ...maosArado('eliseu', maoArado(11, xL)), ...passo(t, 6.5) }, L);
  } else if (t < 20.35) {
    // ——— 07 · "do nada, Elias chega perto": câmera FIXA; Eliseu freia os bois; Elias entra pela esquerda (já inteiro) e para ao lado dele ———
    _cena = '07 elias chega'; _foco = ['elias', 'eliseu']; _alt = 0.25;
    camAt([XP - 1.02, 1.6, 8.25], [XP - 1.02, 0.95, 0], 40);
    juntas(t);
    const xL = xEliseuAra(t), xa = lerp(XA - 1.05, XA, clamp((t - 18.35) / 1.4)), andaA = t < 19.72;
    poe('eliseu', xL + XG, ZE); pessoa('eliseu', xL + XG, ZE, { ...troca(t, 19.85, 'serenoN', 'perplexo'), look: lerp(0.6, -0.7, ease(t, 19.0, 19.3)), ...maosArado('eliseu', maoArado(11, xL)), ...(t < 18.6 ? passo(t, 6.5) : {}) }, L);
    pessoa('elias', xa, ZA, { e: 'serenoN', blink: B(t, 1), look: 0.6, ...SEGURA_DOBRADO, ...(andaA ? passo(t, 6.5) : {}) }, L);
    mantoNaMao('elias', 0);
  } else if (t < 22.05) {
    // ——— 08 · "e só joga o manto em cima dele": o manto abre nas mãos de Elias, ele gira e lança; o pano faz um arco curto e assenta nos ombros de Eliseu em "dele" ———
    _cena = '08 manto'; _foco = ['elias', 'eliseu']; _alt = 0.40; _prot = 'eliseu';
    camAt([XP - 0.9, 1.3, 5.3], [XP - 0.38, 1.0, 0], 40);
    juntas(t);
    poe('eliseu', XP, ZE); poe('elias', XA, ZA);
    const k1 = abreManto(t, 20.40), k2 = ease(t, 20.80, 21.00), k3 = ease(t, 21.10, 21.55);
    const rL = ramoDe(SEGURA_DOBRADO, -1), rR = ramoDe(SEGURA_DOBRADO, 1), ABERTO_E = { ...ikRamo(-1, 205, 530, rL), ...ikRamo(1, 452, 535, rR) }, LANCA = { ...ikRamo(-1, 292, 530, rL), ...ikRamo(1, 540, 540, rR) };
    const lean = 4 * k2 * (1 - ease(t, 21.25, 21.75));
    const pE = t < 20.80 ? misturaPose(SEGURA_DOBRADO, ABERTO_E, ease(t, 20.40, 20.80)) : t < 21.10 ? misturaPose(ABERTO_E, LANCA, k2) : gesto(LANCA, 1 - k3);
    pessoa('elias', XA, ZA, { e: 'serenoN', blink: false, look: 0.75, lean, ...pE }, L);
    poe('eliseu', XP, ZE); pessoa('eliseu', XP, ZE, { ...troca(t, 21.70, 'perplexo', 'choque'), look: -0.7, ...maosArado('eliseu', maoArado(11, X_PARA)) }, L);
    const destino = () => { const A = poseCartao('eliseu', 300, 440); return A.addScaledVector(cam.position.clone().sub(A).setY(0).normalize(), 0.03); };
    if (t < 21.00) mantoNaMao('elias', k1);
    else if (t < 21.50) {
      const leanR = 4, mR = [[292, 530], [540, 540]].map(([u, v]) => cartaoMundo('elias', u, v, leanR));
      const { A: A0, F: F0 } = ancoraNaMao(mR[0], mR[1], 1), s = sm((t - 21.00) / 0.50), A = A0.clone().lerp(destino(), s).add(V3(0, 0.05 * Math.sin(Math.PI * s), 0));
      poeManto(A, F0.map((p, i) => [lerp(p[0], F_VESTE[i][0], s), lerp(p[1], F_VESTE[i][1], s)]), null, 0); _mantoVoo = ['elias', 'eliseu'];
    } else veste();
    _dar = { nome: 'manto', obj: MANTO.m, destino: destino(), palavra: 21.55, desde: 20.45, alt: altManto };
  } else if (t < 24.25) {
    // ——— 09 · "sem discurso, sem explicação": os dois; Elias de boca fechada balança a cabeça uma vez e já vai embora, para a esquerda (câmera fixa) ———
    _cena = '09 sem discurso'; _foco = ['elias', 'eliseu']; _alt = 0.25; _prot = 'elias'; _dirKey = 'parte';
    camAt([XA - 0.15, 1.5, ZA + 7.8], [XA - 0.15, 1.0, 0], 40);
    juntas(t);
    const vai = Math.max(0, t - 23.25), xa = XA - 1.15 * vai;
    pessoa('elias', xa, ZA, { e: 'serenoN', blink: B(t, 1), look: t < 23.05 ? 0.6 : lerp(0.6, -0.7, ease(t, 23.05, 23.3)), nega: 7 * Math.sin((t - 22.3) / 0.55 * Math.PI * 2) * (t > 22.3 && t < 22.85 ? 1 : 0), ...SOLTO, ...(t > 23.25 ? passo(t, 7.5) : {}) }, L);
    poe('eliseu', XP, ZE); pessoa('eliseu', XP, ZE, { e: 'choque', blink: B(t, 2), look: -0.7, ...maosArado('eliseu', maoArado(11, X_PARA)) }, L);
    veste();
    if (t > 23.25) _partida = { elias: xs('elias') };
  } else if (t < 28.45) {
    // ——— 10 · "só aquele gesto que grita 'tua vida acabou de virar do avesso'": Eliseu de perto toca a borda do manto; em "grita" o choque; em "acabou" a câmera gira em volta dele ———
    _cena = '10 avesso'; _foco = ['eliseu']; _alt = 0.40;
    const al = [XP, 1.15, ZE];
    camMove(t, 26.25, 28.40, pos(al, 8, 3.7, 0.2), pos(al, 52, 3.5, 0.3), al, al, 36);
    juntas(t);
    poe('eliseu', XP, ZE); const P0 = maosArado('eliseu', maoArado(11, X_PARA)), toca = 0;   // [080 rev] as mãos FICAM no arado (nada de mão na capa: regra 148); ele só olha para o manto
    pessoa('eliseu', XP, ZE, { ...troca(t, 25.05, 'perplexo', 'choque'), look: t < 25.4 ? 0 : lerp(0, 0.2, ease(t, 25.4, 25.7)), cabeca: 5 * (1 - ease(t, 24.9, 25.2)), ...misturaPose(P0, { ...P0, armL: TOCA_MANTO.armL, bendL: TOCA_MANTO.bendL }, toca) }, L);
    veste(); NUVENS.forEach(n => n.visible = false);   // (a câmera gira: nenhuma nuvem entra fatiada na borda)
  } else if (t < 29.80) {
    // ——— 11 · "Eliseu larga tudo": de 3/4, as mãos soltam a rabiça do arado de vez; ele olha para onde Elias foi ———
    _cena = '11 larga'; _foco = ['eliseu']; _alt = 0.25;
    camAt([X_PARA + 3.95, 1.65, 6.9], [X_PARA + 1.4, 0.9, 0], 42);
    juntas(t); _boisInteiros = JUNTAS[11].bois;
    const solta = ease(t, 28.84, 29.04);
    poe('eliseu', XP, ZE); pessoa('eliseu', XP, ZE, { ...troca(t, 29.30, 'choque', 'alegre'), look: t < 29.2 ? 0.4 : lerp(0.4, -0.7, ease(t, 29.2, 29.5)), ...gesto(maosArado('eliseu', maoArado(11, X_PARA)), 1 - solta) }, L);
    veste();
  } else if (t < 31.25) {
    // ——— 12 · "corre atrás": câmera FIXA; ele arranca para a esquerda, braços em oposição, cruzando o quadro ———
    _cena = '12 corre'; _foco = ['eliseu']; _alt = 0.25; _dirKey = 'parte';
    camAt([XP - 1.12, 1.5, 8.75], [XP - 1.12, 1.0, 0], 40);
    juntas(t, true);
    const u = Math.max(0, t - 29.82), d = u < 0.3 ? 1.7 * u * u / 0.6 : 0.255 + 1.7 * (u - 0.3), x = XP - d, k = ease(t, 29.80, 29.95);
    pessoa('eliseu', x, ZE + 0.25, { e: 'alegre', blink: false, look: -0.8, lean: -9 * k, ...misturaPose(SOLTO, corre(t), k), ...(t > 29.92 ? passo(t, 9.5) : {}) }, L);
    veste();
    _partida = { eliseu: xs('eliseu') };
  } else if (t < 38.80) {
    // ——— 13 · "e fala: 'deixa eu só dar um beijo em quem me criou e eu vou', e Elias responde meio seco: 'vai e volta… eu só fiz o quê mesmo?'": UM movimento contínuo de câmera
    //      (de frente para 3/4, sem corte: regra 78); Eliseu aponta para a casa e põe a mão no peito (e a mantém até Elias responder); Elias: "vai" = palma para cima; "o quê?" = as palmas em v 560 ———
    _cena = '13 deixa eu'; _foco = ['elias', 'eliseu']; _alt = 0.30; _prot = t < 33.85 ? 'eliseu' : 'elias';
    { const al = [X13 - 0.05, 1.2, Z13]; camMove(t, 31.25, 38.80, [X13, 1.4, Z13 + 5.6], pos(al, -27, 5.3, 0.2), [X13, 1.05, Z13], al, 40, 38); }
    const aponta = ease(t, 32.35, 32.65) * (1 - ease(t, 32.95, 33.2)), peito = ease(t, 33.1, 33.4) * (1 - ease(t, 35.0, 35.25));
    const kv = ease(t, 35.35, 35.75) * (1 - ease(t, 36.5, 36.95)), kq = ease(t, 37.2, 37.55);
    const gE = kq > 0 ? { armL: lerp(0.3, PERGUNTA.armL, kq), bendL: lerp(-0.3, PERGUNTA.bendL, kq), armR: lerp(0.3, PERGUNTA.armR, kq), bendR: lerp(-0.3, PERGUNTA.bendR, kq), ...(kq > 0.5 ? { concha: true } : {}) } : gesto(TU_D, kv);   // (ângulos: o cotovelo fica colado do começo ao fim)
    pessoa('elias', XA13, Z13, { e: t < 35.6 ? 'serenoN' : fala(t, 35.7, 38.1, 'falaCalmo', 'calmo'), blink: B(t, 1), look: 0.65, cabeca: 6 * ease(t, 37.4, 37.8), ...(t < 35.0 ? SOLTO : gE) }, L);
    pessoa('eliseu', XE13, Z13 + 0.02, { e: t < 33.6 ? fala(t, 31.28, 33.6, 'falaAlegre', 'alegre') : t < 37.9 ? 'alegre' : 'perplexo', blink: B(t, 2), look: -0.7, ...(() => { const a = gesto(APONTA_TRAS, aponta), b = gesto(PEITO_ME, peito); return { ...a, armL: b.armL, bendL: b.bendL }; })() }, L);
    veste(); NUVENS.forEach(n => n.visible = false); if (t > 31.28 && t < 33.6) _falam.push('eliseu'); if (t > 35.7) _falam.push('elias');
  } else if (t < 41.85) {
    // ——— 15 · "e aí vem o mais doido: Eliseu volta": câmera FIXA na trilha; ele volta andando para a direita (para os bois e para casa) ———
    _cena = '15 volta'; _foco = ['eliseu']; _alt = 0.25; _dirKey = 'volta';
    const xm = X_PARA - 3.2; camAt([xm, 1.5, 6 + 9.0], [xm, 1.0, 6], 40);
    juntas(t, false);
    const x = lerp(xm - 1.3, xm + 1.3, clamp((t - 38.85) / 2.95)), anda = t > 38.85 && t < 41.8;
    pessoa('eliseu', x, 6, { e: 'alegre', blink: B(t, 2), look: 0.6, ...SOLTO, ...(anda ? passo(t, 6.5) : {}) }, L);
    veste(); _partida = { eliseu: xs('eliseu') };
  } else if (t < 43.40) {
    // ——— 16 · "pega os bois, sacrifica": SEM violência — de frente para os bois, Eliseu (ao lado do boi da esquerda) ergue a CANGA dos pescoços pela ponta, com a mão
    //      direita, e a larga no chão ao lado (a viga sempre À DIREITA dele, nunca sobre o tronco: regra 70); os bois ficam soltos, de cabeça livre ———
    _cena = '16 canga'; _foco = ['eliseu']; _alt = 0.25;
    camAt([X_PARA + 8.6, 1.3, 0.62], [X_PARA + 2.3, 0.95, 0.45], 42);
    for (let n = 0; n < 11; n++) { const xL = xLavrador(n, t); poeJunta(n, xL, xL * 2.6); const s = SPR[n]; sprPoe(s, xL, ZJ(n) + 0.15, andaFr(t, s, 6.5, FR.arado)); }
    juntaSolta(X_PARA, 0.57 * ease(t, 42.3, 42.65)); _boisInteiros = JUNTAS[11].bois;
    const xE = X_PARA + 2.75, zE = 1.05; poe('eliseu', xE, zE);
    const Rr = camR(), C0 = V3(X_PARA + X_CANGA, Y_CANGA, 0);
    const sobe = ease(t, 42.02, 42.3), desce = ease(t, 42.3, 42.9), q = clamp((t - 42.97) / 0.28);
    const Cup = C0.clone().add(V3(0, 0.03, 0)), Cl = V3(X_PARA + 2.62, 0.66, 0.25);   // ergue e traz para a frente dos bois, à direita dele
    let Cn = Cup.clone().lerp(Cl, desce); if (sobe < 1) Cn = C0.clone().lerp(Cup, sobe);
    const Cg = Cl.clone().setY(0.075).add(V3(0.22, 0, -0.28)); if (q > 0) { Cn = Cl.clone().lerp(Cg, q); Cn.y = lerp(Cl.y, Cg.y, q * q); }
    CANGA_F.visible = true; CANGA_F.position.copy(Cn); CANGA_F.rotation.set(0, 0, 0.25 * q); CANGA_F.updateMatrixWorld();
    const ponta = c => c.clone().add(V3(0, 0.02, 0.42)).addScaledVector(praCam(c), 0.12);   // a ponta de perto da viga (o lado dele), um pouco à frente dela
    const RCg = ramoDe({ ...SOLTO, ...ikBaixo(1, 430, 560) }, 1), pegaD = ease(t, 41.88, 42.02), larga = ease(t, 42.97, 43.3);
    const mD = q > 0 ? { ...SOLTO, ...maoG('eliseu', 1, ponta(Cl), 1 - larga, 0, RCg) } : { ...SOLTO, ...maoG('eliseu', 1, ponta(Cn), pegaD, 0, RCg) };
    pessoa('eliseu', xE, zE, { e: 'serenoN', blink: false, look: 0.55, ...mD }, L);
    if (t < 42.02) _soltos.push({ nome: 'canga', obj: CANGA_F, estado: 'jugo' });
    else if (q <= 0) { _segura.push({ nome: 'canga', dono: 'eliseu', P: ponta(Cn), mao: 1 }); _soltos.push({ nome: 'canga', obj: CANGA_F, estado: 'mao' }); }
    else if (q < 1) _soltos.push({ nome: 'canga', obj: CANGA_F, estado: 'voo' });
    else { _soltos.push({ nome: 'canga', obj: CANGA_F, estado: 'apoio', y: 0 }); _livre = { k: 'eliseu', obj: CANGA_F }; }
    _percurso = { nome: 'canga', P0: C0.clone(), P: Cn.clone(), fim: t >= 43.25 }; _travessa = { k: 'eliseu', obj: CANGA_F };
    veste();
  } else if (t < 45.15) {
    // ——— 17 · "quebra o arado": Eliseu, AO LADO do arado (o arado à esquerda dele), agarra a manopla com a mão esquerda e arranca: a rabiça PARTE em dois
    //      (lascas voam, o miolo claro aparece nas duas pontas); ele ergue o pedaço ao lado do corpo, a ponta quebrada para cima ———
    _cena = '17 quebra'; _foco = ['eliseu']; _alt = 0.25;
    juntaSolta(X_PARA + 9, 0.57); JUNTAS[11].bois.forEach(b => b.visible = false);
    const A = JUNTAS[11].arado; const G0 = MAO_ARADO.clone().applyMatrix4(A.matrixWorld);   // a manopla (inclinada) no mundo
    const al = [G0.x + 0.45, 0.95, 0.35];
    camAt(pos(al, -40, 5.4, 0.8), al, 40);
    const Rr = camR(), Pcam = praCam(G0);
    CANGA_F.visible = true; CANGA_F.position.copy(V3(al[0], 0.075, al[2]).addScaledVector(Rr, 0.25).addScaledVector(Pcam, -0.9)); CANGA_F.rotation.set(0, Math.atan2(Rr.x, Rr.z) + 0.3, 0.35); _soltos.push({ nome: 'canga', obj: CANGA_F, estado: 'apoio', y: 0 });
    const E0 = G0.clone().addScaledVector(Rr, 0.42).addScaledVector(Pcam, 0.32), xE = E0.x, zE = E0.z; poe('eliseu', xE, zE);
    pedacoNoArado(A); _q0.copy(PEDACO.quaternion); _p0.copy(PEDACO.position);
    const kS = ease(t, 43.92, 44.04), kP = ease(t, 44.15, 44.32);
    const Pp = _p0.clone().add(V3(0, 0.12, 0).addScaledVector(Rr, -0.1).multiplyScalar(kS)), Qp = _q0.clone().multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), -0.45 * kS));
    const Pc = cartaoMundo('eliseu', 212, 580), Pf = Pc.clone().addScaledVector(praCam(Pc), 0.06);
    _q1.copy(Qp).slerp(quatEsq(), kP); pedacoPose(Pp.clone().lerp(Pf, kP), _q1);
    const quebrou = t >= 43.98; PEDACO.userData.lascas.visible = quebrou; A.userData.lascasBaixo.visible = quebrou; PEDACO.userData.barra.scale.x = lerp(1, 0.32, kP);
    if (quebrou) _quebra = { depois: t > 44.08 };
    const RPE = ramoDe({ ...SOLTO, ...ikBaixo(-1, 212, 580) }, -1), vai = ease(t, 43.45, 43.75), lean = -3 * ease(t, 43.8, 43.95) * (1 - ease(t, 44.05, 44.3));
    poe('eliseu', xE, zE); pessoa('eliseu', xE, zE, { ...troca(t, 44.6, 'serenoN', 'alegre'), look: t < 44.2 ? -0.55 : lerp(-0.55, -0.2, ease(t, 44.2, 44.5)), lean, ...SOLTO, ...maoG('eliseu', -1, PEDACO.position, vai, lean, RPE) }, L);
    if (t > 43.75) { _segura.push({ nome: 'cabo do arado', dono: 'eliseu', P: PEDACO.position.clone(), mao: 0 }); if (quebrou) _soltos.push({ nome: 'cabo do arado', obj: PEDACO, estado: 'mao' }); }
    const PQ = RAB_C.clone().applyMatrix4(A.matrixWorld);
    CAVACOS.forEach((m, i) => { const a = t - 43.98 - i * 0.015; if (a < 0 || a > 0.5) return; const dir = V3(Math.cos(i * 2.1) * 0.9, 0.5 + 0.3 * rnd(i), Math.sin(i * 2.1) * 0.6).addScaledVector(Rr, -0.6);
      m.visible = true; m.position.copy(PQ).addScaledVector(dir, a * 1.4); m.position.y -= 4.9 * a * a; if (m.position.y < 0.01) m.position.y = 0.01; m.rotation.set(a * 14 + i, a * 9, i); _parts.push(['lasca', m]); });
    _obj = ['arado', [A, PEDACO]]; _objMin = 0.25; _inteiros = [['arado', [A]], ['cabo do arado', [PEDACO]]];   // (cada peça na sua caixa: a caixa 3D somada inventa cantos fora do quadro)
    veste();
  } else if (t < 46.95) {
    // ——— 18 · "e usa a madeira pra cozinhar a carne": no fogo da fazenda, ele deixa o pedaço do arado cair na lenha (à esquerda dele); as chamas sobem sob a panela da carne ———
    _cena = '18 madeira fogo'; _foco = ['eliseu']; _alt = 0.25; _obj = ['panela', [POTE]]; _objMin = 0.10;
    camAt([FOGO.x + 0.45, 1.95, FOGO.z + 5.6], [FOGO.x + 0.25, 0.95, FOGO.z + 0.3], 42);
    RODA.visible = true; PEDACO.userData.barra.scale.x = 0.32;   // [080 rev 2] sem o povo neste plano (ninguém meio escondido atrás dele)
    const xE = FOGO.x + 0.66, zE = FOGO.z + 0.62; poe('eliseu', xE, zE);
    const desce = ease(t, 45.22, 45.52), cai = clamp((t - 45.55) / 0.22);
    const Pc = cartaoMundo('eliseu', 212, 580), Pf = Pc.clone().addScaledVector(praCam(Pc), 0.06), Pm = V3(FOGO.x + 0.38, 0.74, FOGO.z + 0.3);
    const Pr = V3(FOGO.x + 0.05, LENHA_TOPO + 0.05, FOGO.z), Qd = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.5, Math.PI / 2 + 0.25, 'XYZ'));
    let P, Q;
    if (cai <= 0) { P = Pf.clone().lerp(Pm, desce); Q = quatEsq(); }
    else { P = Pm.clone().lerp(Pr, cai); P.y = lerp(Pm.y, Pr.y, cai * cai); Q = quatEsq().slerp(Qd, cai); }
    pedacoPose(P, Q); PEDACO.userData.lascas.visible = true;
    if (cai >= 1) { const b = new THREE.Box3().setFromObject(PEDACO, true); PEDACO.position.y += LENHA_TOPO - b.min.y; PEDACO.updateMatrixWorld(); }
    const RPE = ramoDe({ ...SOLTO, ...ikBaixo(-1, 212, 580) }, -1), solta = ease(t, 45.6, 45.74), segura = { ...SOLTO, ...maoG('eliseu', -1, cai > 0 ? Pm : PEDACO.position, 1, 0, RPE) };
    pessoa('eliseu', xE, zE, { e: 'alegre', blink: B(t, 2), look: -0.5, ...(cai > 0 ? { ...SOLTO, ...maoG('eliseu', -1, Pm, 1 - solta, 0, RPE) } : segura) }, L);
    if (cai <= 0) { _segura.push({ nome: 'cabo do arado', dono: 'eliseu', P: PEDACO.position.clone(), mao: 0 }); _soltos.push({ nome: 'cabo do arado', obj: PEDACO, estado: 'mao' }); }
    else _soltos.push({ nome: 'cabo do arado', obj: PEDACO, estado: cai < 1 ? 'voo' : 'apoio', y: LENHA_TOPO });
    _quebra = { depois: false, solto: true };
    fogo(t, lerp(0.25, 0.9, ease(t, 45.6, 46.1)), 0.3); vapor(t, V3(FOGO.x, 1.45, FOGO.z), ease(t, 45.9, 46.4));
    _margem = [['panela', [POTE]]];
    veste();
  } else if (t < 47.82) {
    // ——— 19 · "e distribui": de frente; Eliseu pega com a mão DIREITA uma tigela da pedra ao lado e a leva às mãos em concha do pai (o vapor fica à direita das cabeças) ———
    _cena = '19 distribui'; _foco = ['eliseu', 'pai']; _alt = 0.25; _prot = 'eliseu';
    camMove(t, 46.95, 47.82, [FOGO.x - 1.05, 1.4, FOGO.z + 7.3], [FOGO.x - 1.05, 1.4, FOGO.z + 7.1], [FOGO.x - 1.0, 1.7, FOGO.z + 0.8], [FOGO.x - 1.0, 1.7, FOGO.z + 0.8], 40);   // (a câmera um pouco à esquerda: o vapor da panela sobe à direita da cabeça do pai)
    RODA.visible = true; fogo(t, 0.85, 0.3); vapor(t, V3(FOGO.x, 1.45, FOGO.z));
    const xE = FOGO.x - 1.6, zE = FOGO.z + 0.75, xP = FOGO.x - 0.78, zP = FOGO.z + 1.15, xM = FOGO.x - 2.9, zM = FOGO.z + 1.1;   // [080 rev 2] cabeças afastadas
    poe('eliseu', xE, zE); poe('pai', xP, zP);
    const TG = TIGELAS.slice(13, 16); TG.forEach((g, i) => { g.visible = true; g.position.copy(TIG_MESA[i]).add(V3(0, -0.01, 0)); g.userData.comida.visible = true; });
    const T0 = TG[0], Rr = camR();
    const toca = ease(t, 46.98, 47.15), sobe = ease(t, 47.17, 47.32), vai = ease(t, 47.32, 47.62);
    const Pi = TIG_MESA[0].clone(), Pe = cartaoMundo('eliseu', 360, 555).addScaledVector(praCam(Pi), 0.28), Pp = cartaoMundo('pai', 108, 540).addScaledVector(praCam(Pi), 0.25);   // a tigela passa À FRENTE do braço do pai
    let Pt = Pi.clone().lerp(Pe, sobe).lerp(Pp, vai); if (sobe > 0 && sobe < 1) Pt.y += 0.05 * Math.sin(Math.PI * sobe);
    T0.position.copy(Pt); const borda = T0.position.clone().add(V3(0, 0.09, 0)).addScaledVector(Rr, 0.1);
    const mD = vai >= 1 ? { ...SOLTO, ...maoG('eliseu', 1, borda, 1 - ease(t, 47.64, 47.8)) } : { ...SOLTO, ...maoG('eliseu', 1, borda, sobe > 0 ? 1 : toca) };
    pessoa('eliseu', xE, zE, { e: 'alegre', blink: B(t, 2), look: 0.55, ...mD }, L);
    const conchaP = 1;   // (o pai já espera com as mãos em concha, estendidas para o lado de Eliseu)
    pessoa('pai', xP, zP, { e: 'alegre', blink: B(t, 4), look: -0.6, ...baixoDe(CONCHA_PAI, conchaP) }, L);   // (a tigela pousa nas mãos em concha e fica ali)
    if (noPlano('mae', xM, zM)) pessoa('mae', xM, zM, { e: 'alegre', blink: B(t, 5), look: 0.6, ...SOLTO }, L);
    _pega = { nome: 'tigela', obj: T0, dono: 'eliseu', naMao: sobe > 0 && vai < 1, tocando: toca > 0.98 && sobe <= 0, mao: _maos.eliseu[1], grip: borda };
    _dar = { nome: 'tigela', obj: T0, destino: Pp, palavra: 47.62, desde: 47.32, origem: Pe.clone() };
    if (sobe > 0 && vai < 1) _segura.push({ nome: 'tigela', dono: 'eliseu', P: borda.clone(), mao: 1 }); else if (vai >= 1) _segura.push({ nome: 'tigela', dono: 'pai', P: T0.position.clone().add(V3(0, 0.06, 0)), mao: 0 });
    _margem = [['pedra das tigelas', [PEDRA_M]]];
    veste();
  } else if (t < 49.60) {
    // ——— 19b · "pro povo, como uma despedida sem volta": de cima, o banquete em volta do fogo — o povo comendo nas tigelas; o pai com a tigela, a mãe com a mão no peito ———
    _cena = '19b povo'; _foco = ['eliseu', 'pai', 'mae']; _alt = 0.15; _prot = 'eliseu';
    camMove(t, 47.75, 49.60, [FOGO.x - 0.6, 1.6, FOGO.z + 12.4], [FOGO.x - 0.6, 1.6, FOGO.z + 12.0], [FOGO.x - 0.6, 2.1, FOGO.z + 0.8], [FOGO.x - 0.6, 2.1, FOGO.z + 0.8], 48);   // [080 rev] o povo dos DOIS lados do grupo, numa fileira só (ninguém escondido atrás de ninguém)   // [080 rev] de cima, o povo em ROda em volta do fogo (ninguém atrás do grupo)
    RODA.visible = true; fogo(t, 0.85, 0.3); vapor(t, V3(FOGO.x, 1.45, FOGO.z));
    const xE = FOGO.x - 1.6, zE = FOGO.z + 0.75, xP = FOGO.x - 0.5, zP = FOGO.z + 1.15, xM = FOGO.x - 2.3, zM = FOGO.z + 1.0;
    poe('eliseu', xE, zE); poe('pai', xP, zP); poe('mae', xM, zM);
    povoBanquete(t, true, [POTE, TRIPE], POVO19B);
    const TG = TIGELAS.slice(13, 16); TG.forEach((g, i) => { if (i === 0) return; g.visible = true; g.position.copy(TIG_MESA[i]).add(V3(0, -0.01, 0)); g.userData.comida.visible = true; });
    const T0 = TG[0]; T0.visible = true; T0.userData.comida.visible = true; T0.position.copy(cartaoMundo('pai', 108, 540).addScaledVector(praCam(cards.pai.m.position), 0.25));
    pessoa('eliseu', xE, zE, { e: t < 48.5 ? 'alegre' : 'ternura', blink: B(t, 2), look: t < 48.2 ? 0.55 : -0.6, ...SOLTO }, L);
    pessoa('pai', xP, zP, { e: 'alegre', blink: B(t, 4), look: -0.6, ...CONCHA_PAI }, L);   // (a mesma mão estendida com a tigela do plano anterior: regra 81)
    _segura.push({ nome: 'tigela', dono: 'pai', P: T0.position.clone().add(V3(0, 0.06, 0)), mao: 0 });
    const pm = ease(t, 48.4, 48.8);
    pessoa('mae', xM, zM, { e: t < 48.4 ? 'alegre' : 'sad', blink: B(t, 5), look: 0.6, ...gesto(PEITO_E_M, pm) }, L);
    veste();
  } else if (t < 51.75) {
    // ——— 20 · "depois ele levanta": de cima, em 3/4: do outro lado do fogo, Eliseu senta no toco, olhando as chamas; em "levanta" fica de pé ———
    _cena = '20 levanta'; _foco = ['eliseu']; _alt = 0.25;
    camAt([FOGO.x + 1.28, 2.05, FOGO.z + 6.6], [FOGO.x + 0.23, 0.78, FOGO.z + 0.5], 38);
    RODA.visible = true; fogo(t, 0.85, 0.3); vapor(t, V3(FOGO.x, 1.45, FOGO.z));
    const PE = V3(FOGO.x + 0.9, 0, FOGO.z + 0.85), Rt = camR(), atrasT = PE.clone().sub(cam.position).setY(0).normalize();
    TORA.visible = true; TORA.position.copy(PE).addScaledVector(atrasT, 0.24).setY(0.13); TORA.rotation.set(0, Math.atan2(-Rt.z, Rt.x), 0); TORA.scale.set(0.86, 1, 1); TORA.position.addScaledVector(Rt, -0.1);   // o toco sai um pouco para o lado: ≥ 30% dele à vista (regra 92)
    const sd = ease(t, 49.65, 50.10) * (1 - ease(t, 50.98, 51.45));
    pessoa('eliseu', PE.x, PE.z, { e: t < 50.95 ? 'ternura' : 'alegre', blink: B(t, 2), look: t < 51.4 ? -0.6 : lerp(-0.6, 0.4, ease(t, 51.4, 51.65)), sentado: sd, sentadoDesce: 320, ...misturaPose(SOLTO, JOELHOS, sd) }, L);
    for (const [k, x, z, p] of [['pai', FOGO.x - 0.3, FOGO.z + 1.15, { e: 'alegre', look: 0.6, ...SOLTO }], ['mae', FOGO.x - 1.75, FOGO.z + 1.1, { e: 'sad', look: 0.6, ...PEITO_E_M }]])
      if (noPlano(k, x, z)) pessoa(k, x, z, { blink: B(t, k.length), ...p }, L);
    _assento = { k: 'eliseu' }; _levanta = { k: 'eliseu', a: 50.98, b: 51.6 }; _margem = [['toco', [TORA]], ['fogo', [RODA]]];
    veste();
  } else if (t < 52.85) {
    // ——— 21 · "segue Elias": na estrada, câmera FIXA; os dois andam para a esquerda, Eliseu logo atrás, olhando o mestre ———
    _cena = '21 segue'; _foco = ['elias', 'eliseu']; _alt = 0.25; _dirKey = 'parte';
    camAt([-147.0, 1.45, 9.0], [-147.0, 1.0, 0], 40);
    const u = t - 51.75;
    pessoa('elias', -146.55 - 1.35 * u, -0.05, { e: 'serenoN', blink: B(t, 1), look: -0.6, ...SOLTO, ...passo(t, 8.5) }, L);
    pessoa('eliseu', -145.65 - 1.35 * u, 0.05, { e: 'alegre', blink: B(t, 2), look: -0.7, ...SOLTO, ...passo(t, 8.5, 1.6) }, L);
    veste(); _partida = { elias: xs('elias'), eliseu: xs('eliseu') };
  } else if (t < 54.40) {
    // ——— 22 · "e vira quem serve e aprende": Eliseu pega o jarro da pedra (mão esquerda), inclina-o ACIMA das palmas de Elias (o gargalo à vista) e um fio d'água DESCE
    //      na vertical até a palma, faz uma pocinha em cada mão e transborda (regras 73/98/146); depois Elias fala e Eliseu assente ———
    _cena = '22 serve'; _foco = ['elias', 'eliseu']; _alt = 0.30;
    camMove(t, 52.85, 54.40, [-151.95, 1.3, 5.2], [-151.95, 1.3, 5.0], [-151.95, 1.05, 0], [-151.95, 1.05, 0], 40);
    const xA = -152.42, xE = xA + 0.92, zE = 0.42;   // [080 rev 2] os dois bem afastados (cabeças a ≥ 25% da largura) poe('elias', xA, 0.05); poe('eliseu', xE, zE);
    const Rr = camR(), Jr = V3(PEDRA_J.x, PEDRA_J.y + 0.16, PEDRA_J.z);
    const conchaA = ease(t, 52.86, 52.92), solta = ease(t, 53.95, 54.3);
    pessoa('elias', xA, 0.05, { e: t < 53.8 ? 'calmo' : fala(t, 53.82, 54.35, 'falaCalmo', 'calmo'), blink: B(t, 1), look: 0.35, ...baixoDe(CONCHA_B, conchaA) }, L);
    if (t > 53.82) _falam.push('elias');
    const palmaD = poseCartao('elias', 364, 548).addScaledVector(praCam(Jr), 0.1), palmaE = poseCartao('elias', 236, 548).addScaledVector(praCam(Jr), 0.1);
    const toca = ease(t, 52.88, 53.08), traz = ease(t, 53.08, 53.32), tilt = ease(t, 53.34, 53.5) * (1 - ease(t, 53.82, 53.98));
    const Jf = palmaD.clone().add(V3(0.22, 0.15, 0)).addScaledVector(praCam(palmaD), 0.12);   // o jarro ao lado e acima da palma, abaixo da barba, à frente dos dois   // o jarro acima e à direita da palma direita de Elias
    const Ptela = Jr.clone().lerp(Jf, traz), dJ = lerp(prof(Jr), prof(Jf), traz), Jc = noRaio(Ptela, dJ);
    JARRO.visible = true; JARRO.position.copy(Jc); JARRO.rotation.set(0, Math.atan2(cam.position.x - Jc.x, cam.position.z - Jc.z), 1.35 * tilt); JARRO.updateMatrixWorld();
    const alca = V3(0, -0.13, 0).applyMatrix4(JARRO.matrixWorld);   // a mão segura o jarro por BAIXO (o gargalo fica livre e à vista, o cotovelo baixo)
    const ac = t > 54.0 && t < 54.38 ? Math.sin((t - 54.0) / 0.38 * Math.PI * 2) : 0;
    pessoa('eliseu', xE, zE, { e: 'alegre', blink: B(t, 2), look: -0.6, aceno: 8 * ac, ...SOLTO, ...maoG('eliseu', -1, alca, traz > 0 ? 1 : toca) }, L);
    // o fio: do gargalo (o bico, à vista) até a palma direita, quase vertical; as pocinhas nas duas palmas crescem; o que transborda pinga das bordas
    const bico = V3(0, 0.16, 0).applyMatrix4(JARRO.matrixWorld);
    const fioOn = tilt > 0.7;
    if (fioOn) { const d = palmaD.clone().sub(bico), L2 = d.length(); FIO.visible = true; FIO.position.copy(bico).addScaledVector(d, 0.5); FIO.scale.set(1, L2, 1); FIO.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); _jato = { A: bico.clone(), B: palmaD.clone() }; }
    const enche = ease(t, 53.45, 53.75);
    [palmaD, palmaE].forEach((P, i) => { const m = POCAS[i]; if (enche > 0.02 && conchaA > 0.9) { m.visible = true; m.position.copy(P).add(V3(0, 0.025, 0)); m.scale.setScalar(enche * (i ? 0.8 : 1)); } });
    if (enche > 0.5 && t < 54.1) GOTAS_A.slice(0, 6).forEach((m, i) => { const P0 = i % 2 ? palmaE : palmaD, ph = (t * 1.7 + i * 0.37) % 1, s2 = i % 2 ? -1 : 1; m.visible = true;   // o transbordo pinga das BORDAS das mãos, para fora e para a frente, longe do corpo, até o chão
      m.position.copy(P0).addScaledVector(Rr, s2 * (0.09 + 0.16 * ph)).addScaledVector(praCam(P0), 0.12 + 0.1 * ph).add(V3(0, -ph * ph * 0.88, 0)); });
    _pega = { nome: 'jarro', obj: JARRO, dono: 'eliseu', naMao: traz > 0, tocando: toca > 0.98, mao: _maos.eliseu[0], grip: alca };
    _soltos.push({ nome: 'jarro', obj: JARRO, estado: traz > 0 ? 'mao' : 'apoio', y: PEDRA_J.y }); if (traz > 0) _segura.push({ nome: 'jarro', dono: 'eliseu', P: alca.clone(), mao: 0 });
    veste();
  } else if (t < 57.95) {
    // ——— 23 · "como se tivesse acabado de fechar uma porta enorme atrás de si": câmera BAIXA; Eliseu, já do lado de fora, puxa pela argola a folha enorme da porta da casa
    //      dos pais, andando num arco FORA do raio dela (regra 24), e ela fecha inteira em "porta"; ele solta e olha para o caminho, a porta fechada atrás de si ———
    _cena = '23 porta'; _foco = ['eliseu']; _alt = 0.30;
    { const al = [HX - 1.0, 1.8, HZ + 0.55]; camAt(pos(al, 15, 6.5, -0.85), al, 40); }
    const PHI0 = 48 * Math.PI / 180, kp = ease(t, 54.95, 56.02), phi = PHI0 * (1 - kp), AG = poeFolha(phi);
    const bE = phi + 9 * Math.PI / 180, Pb = polarPorta(1.82, bE);   // [080 rev 2] ele fica do lado de FORA da folha (do lado da câmera), fora do raio: EMPURRA a folha pela argola, a mão sempre à vista
    poe('eliseu', Pb.x, Pb.z);
    const pega = ease(t, 54.5, 54.9), solta = ease(t, 56.1, 56.4);
    const anda = t > 55.05 && t < 55.62;
    pessoa('eliseu', Pb.x, Pb.z, { ...troca(t, 56.75, 'serenoN', 'alegre'), look: t < 56.5 ? 0.55 : lerp(0.55, -0.6, ease(t, 56.5, 56.8)), ...SOLTO, ...maoG('eliseu', 1, AG, pega * (1 - solta)), ...(anda ? passo(t, 6.5) : {}) }, L);
    _porta = { movendo: kp > 0 && kp < 1, mao: _maos.eliseu[1], argola: AG, phi };
    veste();
  } else if (t < 59.70) {
    // ——— 24 · "juro, tem escolhas que não fazem barulho nenhum": câmera FIXA na estrada; os dois atravessam da direita para a esquerda (a mesma direção de partir) ———
    _cena = '24 caminho'; _foco = ['elias', 'eliseu']; _alt = 0.25; _dirKey = 'parte';
    camAt([-141.0, 1.35, 8.6], [-141.0, 1.1, 0], 40);
    const u = t - 57.95;
    pessoa('elias', -140.6 - 0.85 * u, -0.05, { e: 'serenoN', blink: B(t, 1), look: -0.5, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('eliseu', -139.7 - 0.85 * u, 0.05, { e: 'serenoN', blink: B(t, 2), look: -0.6, ...SOLTO, ...passo(t, 6.5, 1.6) }, L);
    veste(); _partida = { elias: xs('elias'), eliseu: xs('eliseu') };
  } else if (t < 61.45) {
    // ——— 24b · "… por fora": outro ângulo (baixo, de 3/4), câmera FIXA; os dois seguem para a esquerda, quietos ———
    _cena = '24b por fora'; _foco = ['elias', 'eliseu']; _alt = 0.25; _dirKey = 'parte';
    { const al = [-149.2, 1.1, 0]; camAt(pos(al, -22, 7.8, -0.15), al, 40); }
    const u = t - 59.70;
    pessoa('elias', -148.8 - 0.85 * u, -0.05, { e: 'serenoN', blink: B(t, 1), look: -0.5, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('eliseu', -147.9 - 0.85 * u, 0.05, { e: 'serenoN', blink: B(t, 2), look: -0.6, ...SOLTO, ...passo(t, 6.5, 1.6) }, L);
    veste(); _partida = { elias: xs('elias'), eliseu: xs('eliseu') };
  } else {
    // ——— 25 · "mas por dentro parecem um incêndio que muda tudo": Eliseu de perto, a mão no peito; uma luz quente cresce ATRÁS do peito e o céu esquenta (tarde) ———
    _cena = '25 incendio'; _foco = ['eliseu']; _alt = 0.40;
    L = quente(ease(t, 61.6, 63.8));
    camMove(t, 61.45, 65.60, [-149.9, 1.3, 4.05], [-149.9, 1.3, 3.7], [-149.9, 1.15, 0], [-149.9, 1.15, 0], 40);
    const kp = ease(t, 61.85, 62.3);
    pessoa('eliseu', -150.0, 0, { ...troca(t, 63.45, 'serenoN', 'alegre'), look: 0, ergue: 0.2 * ease(t, 63.5, 64.2), ...gesto(PEITO_ME, kp) }, L);
    glowFogo('eliseu', ease(t, 62.9, 63.9), 1.15, 560);
    veste();
  }

  if (TESTE) testeQuebra(TESTE, t);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  for (const s of SPR) if (s.m.visible) sprVira(s);
  ceu.position.copy(cam.position);
  if (_semBrilho) { for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false); FOGO_IN.visible = false; CILS.forEach(Cl => Cl.G.visible = false); POCA_H.visible = false; }
  R.render(scene, cam);
}
const PEITO_D_M = { ...SOLTO, ...ikRamo(1, 330, 505, 1) };
const PEITO_E_M = { ...SOLTO, ...ikRamo(-1, 270, 505, -1) };   // a mãe: a mão esquerda no peito   // a mãe: a mão direita no peito

// casos que PRECISAM falhar, um por regra (sh scratchpad/080/testes.sh)
function testeQuebra(T, t) {
  const c = s => _cena.startsWith(s);
  if (T === 'cortado' && c('06')) { cards.eliseu.m.position.x += 2.3; cards.eliseu.m.updateMatrixWorld(); }
  if (T === 'citado' && c('07')) _foco = ['eliseu'];
  if (T === 'altZero' && c('04')) _alt = 0;
  if (T === 'piscaChave' && c('08') && _pose.eliseu && Math.abs(t - 21.6) < 0.05) _pose.eliseu.blink = true;
  if (T === 'quadril' && c('13') && _pose.eliseu) Object.assign(_pose.eliseu.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && c('13') && _pose.elias && t > 35.9) { const Pp = _pose.elias.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'antebracoX' && c('13') && _pose.elias) Object.assign(_pose.elias.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'fala' && c('13')) _falaErr.push('fala(falaAlegre ↔ calmo)');
  if (T === 'firme' && c('13') && _pose.elias && t > 34) _pose.elias.e = 'falaFirme';
  if (T === 'palmaVertical' && c('13') && _pose.elias && _falam.includes('elias')) _pose.elias.palmas = 'd';
  if (T === 'colunaSolta' && c('01')) CIL_H.G.position.y = 5.6;
  if (T === 'colunaSemPoca' && c('01')) POCA_H.visible = false;
  if (T === 'colunaFrente' && c('01')) CIL_H.G.position.z = HOR.z + 0.6;
  if (T === 'luzFraca' && c('01')) CIL_H.set(0.08);
  if (T === 'mantoLonge' && c('03') && _pegaManto) MANTO.m.position.x += 0.15;
  if (T === 'mantoSolto' && c('08') && t > 21.0 && t < 21.5) _mantoVoo = null;
  if (T === 'mantoSalta' && c('08') && t > 21.2 && t < 21.25) MANTO.m.position.y += 0.4;
  if (T === 'mantoAtras' && c('08') && _mantoVoo) MANTO.m.position.copy(cards.elias.m.position).add(V3(0, 1.2, -0.3));
  if (T === 'mantoMarrom' && _mantoVeste) MANTO_PANO_T = ELENCO.elias.manto;
  if (T === 'capaLonga' && c('13')) { F_VESTE = F_VESTE_LONGO; mantoVestido('eliseu'); if (_pose.eliseu) Object.assign(_pose.eliseu.arms, { armL: 0, bendL: 1.047 }); }   // capa comprida + mão saindo por baixo: o braço some sob o pano
  if (T === 'sangue' && c('16')) { const g = TIGELAS[0]; g.visible = true; g.position.set(X_PARA + 2, 0.1, 0.5); g.children[0].material = toon('#e01010'); }
  if (T === 'boiCortado' && c('11')) JUNTAS[11].bois.forEach(b => b.position.x += 1.6);
  if (T === 'cangaLonge' && c('16') && _segura.length) _segura[0].P.add(V3(0, 0.3, 0));
  if (T === 'cangaParada' && _percurso) _percurso.P = _percurso.P0.clone();
  if (T === 'cangaAr' && c('17')) CANGA_F.position.y += 0.3;
  if (T === 'tronco' && c('20')) cards.eliseu.m.position.copy(TORA.position).setY(0);
  if (T === 'assentoCoberto' && c('20')) { TORA.position.copy(cards.eliseu.m.position).addScaledVector(praCam(cards.eliseu.m.position), -0.05).setY(0.13); TORA.scale.set(0.4, 1, 1); }
  if (T === 'levantaPouco' && c('20') && t > 51.0) { const m = cards.eliseu.m; m.position.y -= 0.5; m.updateMatrixWorld(); }
  if (T === 'quebraParada' && c('17') && _quebra) { pedacoNoArado(JUNTAS[11].arado); }
  if (T === 'semMiolo' && c('17') && _quebra) PEDACO.userData.lascas.visible = false;
  if (T === 'pedacoSolto' && c('18')) _soltos = _soltos.filter(s => s.obj !== PEDACO);
  if (T === 'pedacoAr' && c('18') && t > 46.3) { PEDACO.position.y += 0.3; PEDACO.updateMatrixWorld(); }
  if (T === 'pegaCorte' && c('22') && _pega) _pega.naMao = true;
  if (T === 'maoLonge' && c('22') && _pega && _pega.naMao) _pega.mao = _pega.mao.clone().add(V3(0.3, 0, 0));
  if (T === 'aguaRosto' && c('22')) { const F = rostoCartao('elias'); GOTAS_A[0].visible = true; GOTAS_A[0].position.copy(F); }
  if (T === 'darSalta' && c('19') && _dar && t > 47.6 && t < 47.65) _dar.obj.position.y += 0.4;
  if (T === 'portaSemMao' && c('23') && _porta && _porta.movendo) _porta.mao = null;
  if (T === 'portaMaoLonge' && c('23') && _porta && _porta.movendo) _porta.mao = _porta.mao.clone().add(V3(0, 0.5, 0));
  if (T === 'portaGente' && c('23')) { pessoa('pai', HX - 0.9, HZ + 0.3, { e: 'serenoN', ...SOLTO }, '#ffffff'); }
  if (T === 'grupoVazio' && c('19')) SPR.forEach(s => s.m.visible = false);
  if (T === 'partidaCurta' && c('12')) { cards.eliseu.m.position.x = X_PARA - 0.3 * clamp((t - 29.82) / 1.4); cards.eliseu.m.updateMatrixWorld(); _partida = { eliseu: xs2('eliseu') }; }
  if (T === 'dirInvertida' && c('21')) { for (const k of ['elias', 'eliseu']) { cards[k].m.position.x += 2.4 * (t - 51.75); cards[k].m.updateMatrixWorld(); } _partida = { elias: xs2('elias'), eliseu: xs2('eliseu') }; }
  if (T === 'brilho' && c('15')) { hemi.intensity *= 1 + 4 * ease(t, 40.0, 40.3); key.intensity *= 1 + 4 * ease(t, 40.0, 40.3); }
  if (T === 'ceuFaixa' && c('15')) { skyMat.uniforms.usaMeio.value = 0; skyMat.uniforms.top.value.set('#8a8a8a'); skyMat.uniforms.hor.value.set('#a0a0a0'); }
  if (T === 'chaoMorto' && c('15')) { const m = window._chaoT || (window._chaoT = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ color: '#7a9a50' })), 0, 0.05, 0, 0)); m.rotation.x = -Math.PI / 2; m.visible = true; }
  if (T !== 'chaoMorto' && window._chaoT) window._chaoT.visible = false;
  if (T === 'troncoCabeca' && c('15') && cards.eliseu.m.visible) { if (!window._troncoT) { window._troncoT = { g: new THREE.Group(), tipo: 'tronco de teste', troncos: [[V3(), V3(), 0.2]] }; scene.add(window._troncoT.g); CENARIO.push(window._troncoT); }
    const F = rostoCartao('eliseu'), d = F.clone().sub(cam.position).setY(0).normalize().multiplyScalar(6), A = F.clone().add(d); window._troncoT.troncos[0][0].set(A.x, 0, A.z); window._troncoT.troncos[0][1].set(A.x, 2.6, A.z); }
  if (T === 'maosDadas' && c('13') && _maos.elias && _maos.eliseu) _maos.elias[1] = _maos.eliseu[0].clone().add(V3(-0.02, 0.16, 0));
  if (T === 'bocaCoberta' && c('13')) { const P = cards.eliseu.m.position.clone().addScaledVector(praCam(cards.eliseu.m.position), 0.8); pessoa('pai', P.x, P.z, { e: 'serenoN', ...SOLTO }, '#ffffff'); }
  if (T === 'fatia' && c('04')) { for (let i = 0; i < 40; i++) { const P = cards.elias.m.position; const q = proj(P.x - 0.44, 1.0, P.z)[0]; if (q < -1.05) break; P.x -= 0.1; } cards.elias.m.updateMatrixWorld(); }
  // [080 rev] regras novas
  if (T === 'antena' && c('02')) luzSobre(CIL_H, POCA_H, 0.8);
  if (T === 'ombroT' && c('13') && _pose.elias) Object.assign(_pose.elias.arms, { armR: 1.57, bendR: -3.14 });
  if (T === 'caboPonta' && c('06')) { JUNTAS[11].arado.scale.setScalar(0.3); JUNTAS[11].arado.updateMatrixWorld(); }
  if (T !== 'caboPonta') JUNTAS[11].arado.scale.setScalar(1);
  if (T === 'fioDeitado' && c('22') && _jato) _jato.B = _jato.A.clone().add(V3(-1.0, -0.1, 0));
  if (T === 'vaporCabeca' && c('19b') && cards.pai.m.visible) { const P = topoCartao('pai').add(V3(0, 0.2, -0.6)); VAPOR[0].visible = true; VAPOR[0].position.copy(P); }
  if (T === 'capaPao' && c('24b') && _pose.eliseu) Object.assign(_pose.eliseu.arms, ikBaixo(-1, 290, 552));
  if (T === 'darPerto' && c('19 ') && _dar) _dar.origem = _dar.destino.clone();
  if (T === 'travessa' && c('16')) { CANGA_F.position.copy(poseCartao('eliseu', 300, 470)).addScaledVector(praCam(CANGA_F.position), -0.1); const Rr = camR(); CANGA_F.rotation.set(0, Math.atan2(Rr.x, Rr.z), 0); CANGA_F.updateMatrixWorld(); }
  if (T === 'cabecaFora' && c('19b')) camAt([FOGO.x - 0.4, 1.0, FOGO.z + 3.4], [FOGO.x - 0.4, 0.3, FOGO.z], 40, false);
  if (T === 'objPequeno' && c('18')) { POTE.scale.setScalar(0.3); POTE.updateMatrixWorld(); }
  if (T !== 'objPequeno') POTE.scale.setScalar(1);
}
const xs2 = k => { const P = cards[k].m.position; return proj(P.x, P.y + 0.9, P.z)[0]; };

window.DUR = DUR;
window.render = render;
let _brAnt = null;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco), luz0 = lumPts(r0.luzPts); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco), luz1 = lumPts(r.luzPts);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro();
  { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230 && _fora) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); }   // [regra 33]
  if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`);   // [regra 15]
  { const h = _brHist; if (h.length && h[h.length - 1].t > t + 1e-6) h.length = 0; while (h.length && t - h[0].t > 0.5 + 1e-6) h.shift();   // [077 · regras 15/99] janela deslizante de 0,5 s atravessando o corte
    if (!h.length || h[h.length - 1].t < t - 1e-6) { for (const q of h) if (Math.abs(q.b - r.brilho) > 30) { r.caixas.push(`BRILHO salta ${q.b.toFixed(0)} → ${r.brilho.toFixed(0)} em ${(t - q.t).toFixed(2)} s${q.cena !== r.cena ? ' (corte ' + q.cena + ' → ' + r.cena + ')' : ''}`); break; }
      h.push({ t, b: r.brilho, cena: r.cena }); } }
  { const best = {}; (r.luzPts || []).forEach((q, i) => { const d = luz1[i] !== null && luz0[i] !== null && luz0[i] !== undefined ? luz1[i] - luz0[i] : null; if (d !== null) best[q.k] = Math.max(best[q.k] ?? -999, d); });   // [regra 91] luz atrás de quem a recebe ≥ +40
    for (const [k, d] of Object.entries(best)) if (d < 40) r.caixas.push(`LUZ fraca atrás de ${k}: +${d.toFixed(0)} de luminância (< 40)`); r.luz = Object.values(best).map(Math.round); }
  { const f = chaoMorto(r.horiz); r.chaoMorto = Math.round(f * 100); if (f > 0.35) r.caixas.push(`CHÃO MORTO: faixa sem textura em ${(f * 100).toFixed(0)}% da altura`); }   // [regra 94]
  r.camKey = _camKey; if (_partida) r.partida = _partida;
  r.foco.forEach(q => { delete q.F; delete q.rr; }); delete r.luzPts; return r; };
window.FAIXAS = t => { render(t); const gl = R.getContext(), out = []; gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, _buf);
  for (let f = 0; f < 20; f++) { const y0 = Math.round(H * (1 - (f + 1) / 20)), y1 = Math.round(H * (1 - f / 20)); let r = 0, g = 0, b = 0, n = 0, lo = 999, hi = -1;
    for (let y = y0; y < y1; y += 7) for (let x = 20; x < W - 20; x += 11) { const i = (y * W + x) * 4, L = 0.299 * _buf[i] + 0.587 * _buf[i + 1] + 0.114 * _buf[i + 2]; r += _buf[i]; g += _buf[i + 1]; b += _buf[i + 2]; n++; lo = Math.min(lo, L); hi = Math.max(hi, L); }
    r /= n; g /= n; b /= n; out.push({ f: f * 5, rgb: [r, g, b].map(Math.round), spread: Math.round(Math.max(r, g, b) - Math.min(r, g, b)), lum: Math.round(0.299 * r + 0.587 * g + 0.114 * b), tex: Math.round(hi - lo) }); }
  return out; };
window._cards = cards; window._ev = s => eval(s);
window._topo = k => { const T = topoCartao(k); return proj(T.x, T.y, T.z)[1]; };
render(0);
window.READY = true;
