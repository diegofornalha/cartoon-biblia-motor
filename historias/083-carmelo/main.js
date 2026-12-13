// 083 · 1 Reis 18 — O sacrifício de Elias no Monte Carmelo (narração 080_sacrificio-elias-monte-carmelo.mp3, 89,12 s) — estilo Cartoon 3D. Sem texto, letras ou números.
// Deus aparece SÓ como luz/fogo: a COLUNA de fogo que desce de fora do quadro até o altar (nunca disco: regra 28), consome tudo e NÃO encolhe nos planos de detalhe (regra 35).
// Conteúdo infantil (regra 20): os profetas de Baal NÃO se cortam (gritam, pulam, dançam e caem exaustos de joelhos; nada de sangue); a morte dos profetas NÃO aparece
//   ("prender" = descem o monte de cabeça baixa, acompanhados; "mortos" = Elias sozinho no alto, sério); o novilho NÃO é abatido: sobre o altar só a lenha e a OFERTA COBERTA por um pano.
// O altar de Elias tem 12 pedras numa parede de 4 × 3 vista de frente (cada pedra separada, contável: regra 134). Água pelo jarro em fio vertical (regras 98/146), a valeta enche.
// Mundo e soluções aproveitados da 063-elias-baal (mesma passagem, aprovada: regras 35/36); infraestrutura de cartões, gestos e a AUDITORIA copiadas da 080-reis19 (a aprovada
//   mais recente, regra 144) + bloco [083] em extraAudit (casos que PRECISAM falhar em testeQuebra(), rodados por scratchpad/083/testes.sh).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';
const W = 1080, H = 1920, DUR = 89.92;   // áudio 89,12 s + 0,8 s de respiro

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
  const g = new THREE.Group(); scene.add(g); NUVENS.push(g); const s = 10 + rnd(i * 5) * 8, base = [0, 200, 0, 0][i % 4];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  const lado = i % 5 === 4 ? 1 : -1;
  g.position.set(base + ((i / 4 | 0) - 5) * 30 + rnd(i) * 14, 70 + rnd(i * 7) * 40, lado * (300 + rnd(i * 3) * 80));
}

// ——— cenário registrado (regras 68/109/120/126): pedras, árvores e o que tem tronco; cortado na borda sai do plano INTEIRO ———
const CENARIO = [];
const grupoCen = (tipo, troncos = [], fixo = false) => { const g = new THREE.Group(); scene.add(g); CENARIO.push({ g, tipo, troncos, fixo }); return g; };
const OBST = [];
const ARESTAS = [];   // [076 · regra 109] arestas verticais do cenário (x, z, y0, y1)


// ——— o TOPO DO CARMELO (x = 0, de 063): platô plano de raio 14 no alto de um monte; em volta, a encosta desce até o vale (y = −22) e o mar ao fundo ———
const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '120,100,60'},${.1 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const COR_CHAO = '#b8a06c';
{ const prof = [[0, 0], [14, 0], [15.5, -0.4], [19, -2.6], [26, -7.5], [36, -13.5], [50, -19], [66, -22]].map(([r, y]) => new THREE.Vector2(r, y));
  add(scene, new THREE.Mesh(new THREE.LatheGeometry(prof, 64), toon('#ffffff', { map: chaoTx(COR_CHAO, 40), side: THREE.DoubleSide })), 0, 0, 0, 0);
  add(scene, new THREE.Mesh(new THREE.CircleGeometry(14.2, 64).rotateX(-Math.PI / 2), toon('#ffffff', { map: chaoTx(COR_CHAO, 14), polygonOffset: true, polygonOffsetFactor: -1 })), 0, 0.002, 0, 0);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(900, 700).rotateX(-Math.PI / 2), toon('#9aa866', { map: chaoTx('#9aa866', 120) })), 0, -22.05, -100, 0);
  add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1400, 400).rotateX(-Math.PI / 2), toon('#3a7ec4', { fog: false, polygonOffset: true, polygonOffsetFactor: -2 })), 0, -21.9, -380, 0);
  for (const [x, z, r, h, c] of [[-70, -150, 40, 14, '#8a9a6a'], [60, -170, 50, 18, '#94986c'], [130, -120, 30, 10, '#9a9468'], [-140, -110, 34, 11, '#8e9264'], [-90, 120, 40, 12, '#8a9a6a'], [100, 130, 46, 14, '#94986c']]) {
    const mm = add(scene, new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon(c)), x, -22, z, 0); mm.scale.y = h / r; }
}
function rocha(x, z, r, i = 0, sy = 0.7) { const G = grupoCen('pedra'); const m = add(G, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), toon(['#a49c8a', '#968e7c', '#b0a896', '#8e8472'][Math.abs(i) % 4])), x, r * sy * 0.55, z, 0.03);
  m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; OBST.push({ m, o: 'rocha' }); return m; }
function tufo(x, z, cor = '#a89448') { for (let k = 0; k < 4; k++) { const c = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.35, 4), toon(cor)), x + (k - 1.5) * 0.06, 0.15, z, 0.01); c.rotation.z = (k - 1.5) * 0.3; } }
function oliveira(x, z, s = 1, y0 = 0) { const G = grupoCen('oliveira', [[V3(x, y0, z), V3(x, y0 + 1.6 * s, z), 0.2 * s]]);
  const tr = add(G, new THREE.Mesh(cil(0.13 * s, 0.24 * s, 1.5 * s, 8), toon('#7a5a3a')), x, y0 + 0.75 * s, z, 0.025); tr.rotation.z = 0.12; OBST.push({ m: tr, o: 'oliveira' });
  for (const [dx, dy, r] of [[0, 1.9, 0.85], [-0.7, 1.65, 0.6], [0.72, 1.7, 0.65], [0.1, 2.4, 0.55]]) add(G, new THREE.Mesh(esfera(r * s, 14, 10), toon(['#7a8e5a', '#6e8250', '#849866'][Math.abs(Math.round(dx * 3)) % 3])), x + dx * s, y0 + dy * s, z, 0.03).scale.set(1.25, 0.75, 1); }
{ for (let i = 0; i < 12; i++) { const a = rnd(i * 4 + 1) * Math.PI * 2, r = 8.5 + rnd(i * 6 + 2) * 4.5; rocha(Math.cos(a) * r, Math.sin(a) * r, 0.3 + rnd(i) * 0.35, i); }
  for (let i = 0; i < 30; i++) { const a = rnd(i * 8 + 3) * Math.PI * 2, r = 5.5 + rnd(i * 9 + 4) * 7.5; tufo(Math.cos(a) * r, Math.sin(a) * r); }
  oliveira(-9.5, -7.5, 1.1); oliveira(10.5, -8.0, 1.0); oliveira(-12, 2.5, 0.9); oliveira(12.5, 1.5, 1.0); }

// ——— o VALE DO RIBEIRO DE QUISOM (x = 200, de 063): o Carmelo ao fundo, o ribeiro atravessa o vale ———
const QX = 200, QZ = -3.2;
{ add(scene, new THREE.Mesh(new THREE.PlaneGeometry(220, 220).rotateX(-Math.PI / 2), toon('#ffffff', { map: chaoTx('#a4ac6c', 60) })), QX, 0.0, -40, 0);
  add(scene, new THREE.Mesh(new THREE.LatheGeometry([[24, 0], [17, 3], [11, 7.5], [7, 11.5], [4, 14.6], [1.6, 16.2], [0, 16.5]].map(([r, y]) => new THREE.Vector2(r, y)), 48), toon('#ffffff', { map: chaoTx('#7f9258', 24) })), QX - 4, 0, -46, 0.1);
  add(scene, new THREE.Mesh(new THREE.LatheGeometry([[14, 0], [9, 3], [4, 5.5], [0, 6]].map(([r, y]) => new THREE.Vector2(r, y)), 32), toon('#ffffff', { map: chaoTx('#8a9a60', 16) })), QX + 20, 0, -40, 0.08);
  for (let i = 0; i < 40; i++) { const x = QX - 30 + i * 1.5, z = QZ + Math.sin(i * 0.35) * 0.6;
    const seg = add(scene, new THREE.Mesh(box(1.7, 0.04, 1.3), toon('#3e8ccc')), x, 0.02, z, 0); seg.rotation.y = -Math.cos(i * 0.35) * 0.2;
    if (i % 2 === 0) add(scene, new THREE.Mesh(box(0.22, 0.01, 0.05), new THREE.MeshBasicMaterial({ color: '#a8daf6' })), x + rnd(i) * 0.5, 0.05, z + (rnd(i * 3) - 0.5) * 0.5, 0);
    for (const s of [-1, 1]) add(scene, new THREE.Mesh(esfera(0.1 + rnd(i * 5 + s) * 0.08, 8, 6), toon(['#a49c8a', '#968e7c'][i % 2])), x + rnd(i * 7 + s) * 0.8, 0.04, z + s * (0.72 + rnd(i) * 0.08), 0.012).scale.y = 0.5; }
  for (const [x, z, s] of [[-7, -8, 1.0], [6, -9.5, 1.1], [-12, -11, 1.0], [12, -12, 0.9], [-9, 3.5, 0.9], [10, 3, 1.0]]) oliveira(QX + x, z, s);
}

// ——— o ALTAR DE ELIAS (x −1,2): DOZE pedras numa parede de 4 colunas × 3 fileiras vista de frente (cada pedra uma caixa separada, com fresta: contável, regra 134);
//     a VALETA em volta (anel escuro) e a água que sobe nela; a lenha e a OFERTA COBERTA (pano claro amarrado: nada de carne, nada de sangue) ———
const EAX = -1.2, EAZ = -0.4;
const PW_ = 0.40, PH_ = 0.29, PD_ = 0.78, TOPO = 0.95;
const SLOT = i => { const r = Math.floor(i / 4), c = i % 4; return V3(-0.645 + c * 0.43, 0.165 + r * 0.32, 0); };   // centro da pedra i (local do altar)
const ALTAR = new THREE.Group(); ALTAR.position.set(EAX, 0, EAZ); scene.add(ALTAR); ALTAR.name = 'altar de Elias';
const PEDRAS = [], PEDRA_COR = [];
for (let i = 0; i < 12; i++) { const cor = ['#a8a296', '#bab4a6', '#9c968a'][(i + Math.floor(i / 4)) % 3], mt = toon(cor); PEDRA_COR.push([mt, new THREE.Color(cor)]);
  const m = add(ALTAR, new THREE.Mesh(box(PW_, PH_, PD_), mt), 0, 0, 0, 0.022); m.name = 'pedra ' + i; PEDRAS.push(m); }
const VALETA = (() => { const m = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.2, 64).rotateX(-Math.PI / 2), toon('#5a4430', { polygonOffset: true, polygonOffsetFactor: -3 })); m.scale.set(1.55, 1, 1.05); add(ALTAR, m, 0, 0.012, 0, 0); return m; })();
const AGUA = (() => { const m = new THREE.Mesh(new THREE.RingGeometry(1.08, 1.12, 64).rotateX(-Math.PI / 2), toon('#3e9ae0', { emissive: new THREE.Color('#1e5a90'), emissiveIntensity: 0.25, polygonOffset: true, polygonOffsetFactor: -5 })); m.scale.set(1.55, 1, 1.05); add(ALTAR, m, 0, 0.02, 0, 0); m.name = 'água da valeta'; return m; })();
function setAgua(lvl) { AGUA.visible = lvl > 0.01; if (!AGUA.visible) return; const r0 = 1.1 - 0.095 * lvl, r1 = 1.1 + 0.095 * lvl; AGUA.geometry.dispose(); AGUA.geometry = new THREE.RingGeometry(r0, r1, 64).rotateX(-Math.PI / 2); }
// a lenha (grupo carregável: o feixe sobe pela mão) e a oferta coberta
function feixeLenha() { const G = new THREE.Group(); scene.add(G); G.name = 'lenha'; const L = [];
  for (let i = 0; i < 5; i++) { const m = add(G, new THREE.Mesh(cil(0.065, 0.065, 0.9, 8), toon(i % 2 ? '#8a5a30' : '#7a4a26')), -0.28 + i * 0.14, 0.07 + (i % 2) * 0.035, 0, 0.018); m.rotation.x = Math.PI / 2; L.push(m); }
  for (let i = 0; i < 2; i++) { const m = add(G, new THREE.Mesh(cil(0.06, 0.06, 0.8, 8), toon('#6a4022')), 0, 0.19, -0.16 + i * 0.32, 0.018); m.rotation.z = Math.PI / 2; L.push(m); }
  G.userData.toras = L; return G; }
const LENHA = feixeLenha();          // a lenha do altar de Elias (origem na base do feixe)
function oferta(cor = '#8a5a34') { const G = new THREE.Group(); scene.add(G); G.name = 'oferta coberta';   // [rev] um PANO cor de couro de novilho (o mesmo do bicho de 20,8 s) caído sobre um volume ALONGADO de corpo, com dobras; nada de carne, nada de abate
  const pano = toon(cor), dobra = toon(mixc(cor, '#2a1a10', 0.3));
  add(G, new THREE.Mesh(elip(0.42, 0.12, 0.2, 20, 12), pano), 0, 0.12, 0, 0.022);
  add(G, new THREE.Mesh(elip(0.16, 0.1, 0.17, 14, 10), pano), 0.3, 0.17, 0, 0.02);   // um lado mais alto (o volume do corpo sob o pano)
  for (const [dx, dz, r] of [[-0.26, 0.05, 0.09], [-0.02, -0.08, 0.07], [0.18, 0.08, 0.06], [0.32, -0.04, 0.05]]) { const p = add(G, new THREE.Mesh(elip(r, 0.02, r * 0.8, 10, 6), toon('#e8dcc0')), dx, 0.22 + (dx > 0.2 ? 0.04 : 0), dz, 0); p.rotation.x = 0.1; p.userData.mancha = true; }   // [rev] manchas claras de couro malhado (pele de novilho), nunca cortes de pão
  for (const sz of [-1, 1]) add(G, new THREE.Mesh(box(0.7, 0.08, 0.03), pano), -0.02, 0.04, sz * 0.21, 0.012);   // a barra do pano caída dos lados
  return G; }
const OFERTA = oferta();
// as pedras CAÍDAS do altar quebrado (o altar tem só a fileira de baixo e o meio da do meio; as outras seis estão tombadas no chão em volta)
// [rev] o altar QUEBRADO: só as fileiras de baixo e do meio em pé; as quatro do alto estão deitadas em dois MONTES de entulho atrás do altar (2 em cada),
//   de onde Elias e o homem as tiram na reconstrução (cena 22); os montes ficam à vista até a cena 23 e somem a partir da 24 (já vazios)
const MONTE_Y = 0.6;
const MONTES = [-1, 1].map(s => { const G = grupoCen('entulho'); const mt = toon('#8e8676');
  const m = add(G, new THREE.Mesh(box(1.05, MONTE_Y, 0.85), mt), EAX + s * 0.95, MONTE_Y / 2, EAZ - 0.82, 0.025); OBST.push({ m, o: 'entulho' });
  for (let k = 0; k < 5; k++) { const c = add(G, new THREE.Mesh(new THREE.DodecahedronGeometry(0.12 + 0.05 * rnd(k + s * 3), 0), toon(['#9a9282', '#7e7668'][k % 2])), EAX + s * (0.55 + 0.2 * k), 0.08, EAZ - 0.4 - 0.12 * (k % 2), 0.015); c.rotation.set(k, k * 2, 0); }   // cacos no chão
  return G; });
const NO_MONTE = { 8: [V3(EAX - 0.86, MONTE_Y + PH_ / 2, EAZ - 0.62), Math.PI / 2], 9: [V3(EAX - 0.98, MONTE_Y + PH_ / 2, EAZ - 1.0), Math.PI / 2 + 0.1],
  11: [V3(EAX + 0.7, MONTE_Y + PH_ / 2, EAZ - 0.62), Math.PI / 2], 10: [V3(EAX + 0.68, MONTE_Y + PH_ / 2, EAZ - 1.0), Math.PI / 2 - 0.1] };
const APOIO_Y = 0.6;
const APOIO_X = 1.0, APOIO_Z = -1.75;
const APOIOS = [-1, 1].map(s => { const G = grupoCen('pedra de apoio'); const m = add(G, new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, APOIO_Y, 9), toon('#9e9684')), EAX + s * APOIO_X, APOIO_Y / 2, EAZ + APOIO_Z, 0.025); OBST.push({ m, o: 'pedra de apoio' }); return G; });
// o degrau atrás do altar (onde o homem do jarro sobe para derramar)
// [rev 2] o ajudante fica AO LADO do altar, em pé num PENEDO redondo e escuro (nunca sobre o bloco do altar), à frente do canto esquerdo
const DEG_Y = 0.9, DEG = { x: EAX - 1.2, z: EAZ + 0.05 };   // [rev 3] pedra DO LUGAR: ao lado da ponta esquerda do altar, presente o vídeo todo
const DEGRAU = (() => { const G = grupoCen('penedo', [], true); const m = add(G, new THREE.Mesh(new THREE.DodecahedronGeometry(0.4, 1), toon('#6e665a')), DEG.x, DEG_Y / 2, DEG.z, 0.03); m.scale.set(0.72, DEG_Y / 0.8, 0.72); OBST.push({ m, o: 'penedo' }); return G; })();
const JARRO = new THREE.Group(); scene.add(JARRO); JARRO.name = 'jarro';
{ const pts = []; for (let i = 0; i <= 12; i++) { const a = i / 12; pts.push(new THREE.Vector2(0.045 + 0.12 * Math.sin(Math.PI * (0.1 + 0.75 * a)) + (a > 0.85 ? 0.02 : 0), a * 0.34)); }
  add(JARRO, new THREE.Mesh(new THREE.LatheGeometry(pts, 16), toon('#c8683a', { side: THREE.DoubleSide })), 0, -0.17, 0, 0.012);
  const ag = add(JARRO, new THREE.Mesh(new THREE.CircleGeometry(0.06, 14), toon('#4aa0e0')), 0, 0.15, 0, 0); ag.rotation.x = -Math.PI / 2; }
const FIO = (() => { const m = new THREE.Mesh(cil(0.016, 0.02, 1, 10), toon('#6ac0f4', { emissive: new THREE.Color('#2a74b0'), emissiveIntensity: 0.35 })); m.name = 'água'; m.visible = false; scene.add(m); return m; })();
// marca queimada e brasas (depois do fogo)
const QUEIMADO = (() => { const m = new THREE.Mesh(new THREE.CircleGeometry(1.0, 40).rotateX(-Math.PI / 2), toon('#3a302c', { polygonOffset: true, polygonOffsetFactor: -4 })); m.scale.set(1.15, 1, 0.75); add(ALTAR, m, 0, 0.014, 0, 0); return m; })();
const CINZA = (() => { const m = add(ALTAR, new THREE.Mesh(elip(0.85, 0.2, 0.45, 18, 10), toon('#5e5652')), 0, 0, 0, 0.025); m.name = 'cinza'; return m; })();
const BRASAS = Array.from({ length: 16 }, (_, i) => { const m = add(ALTAR, new THREE.Mesh(esfera(0.04 + rnd(i * 3) * 0.03, 8, 6), new THREE.MeshBasicMaterial({ color: i % 3 ? '#ff8a3a' : '#ffc060' })), (rnd(i * 7) - 0.5) * 1.5, 0.12, (rnd(i * 11) - 0.5) * 0.6, 0); m.userData.fogo = true; m.name = 'brasa'; return m; });

// ——— o ALTAR DE BAAL (bloco enfeitado, terracota: nada vermelho-vivo) com a lenha e a oferta coberta, frios ———
const BAX = 2.6, BAZ = -1.9;
const ALT_B = (() => { const g = new THREE.Group(); g.position.set(BAX, 0, BAZ); scene.add(g); g.name = 'altar de Baal';
  const bl = add(g, new THREE.Mesh(box(1.2, 0.62, 0.8), toon('#a05a46')), 0, 0.31, 0, 0.03); OBST.push({ m: bl, o: 'altar de Baal' });
  add(g, new THREE.Mesh(box(1.26, 0.1, 0.86), toon('#d8a830')), 0, 0.57, 0, 0.02);
  add(g, new THREE.Mesh(new THREE.CircleGeometry(0.12, 20), toon('#e8c040')), 0, 0.31, 0.405, 0.015);
  const le = feixeLenha(); scene.remove(le); le.position.set(0, 0.62, 0); g.add(le);
  const of = oferta('#5a3a24'); scene.remove(of); of.position.set(0, 0.86, 0); g.add(of);
  return g; })();
const TOPO_B = 0.62;

// ——— os dois NOVILHOS (vivos, inteiros; de 063) ———
function boi(x, z, rot, cor) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); g.name = 'novilho';
  add(g, new THREE.Mesh(esfera(0.42, 18, 12), toon(cor)), 0, 0.78, 0, 0.03).scale.set(1.55, 0.95, 0.9);
  const cab = add(g, new THREE.Mesh(esfera(0.23, 16, 12), toon(cor)), 0.72, 0.95, 0, 0.03); cab.scale.set(1.15, 1, 0.95);
  add(g, new THREE.Mesh(esfera(0.13, 12, 10), toon('#d8b8a0')), 0.92, 0.88, 0, 0.02).scale.set(0.9, 0.8, 1.1);
  for (const s of [-1, 1]) { const c = add(g, new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.24, 8), toon('#f2ead8')), 0.7, 1.16, s * 0.17, 0.015); c.rotation.x = s * 0.9; c.rotation.z = -0.3;
    add(g, new THREE.Mesh(esfera(0.05, 8, 6), toon(INK)), 0.86, 1.0, s * 0.12, 0); }
  for (const [dx, dz] of [[-0.4, -0.18], [-0.4, 0.18], [0.38, -0.18], [0.38, 0.18]]) add(g, new THREE.Mesh(cil(0.07, 0.06, 0.5, 8), toon(cor)), dx, 0.27, dz, 0.02);
  const r = add(g, new THREE.Mesh(cil(0.02, 0.02, 0.45, 6), toon(cor)), -0.72, 0.72, 0, 0.012); r.rotation.z = -0.5;
  return g; }
const BOIS = [boi(8.0, 3.4, Math.PI + 0.45, '#8a5a34'), boi(9.6, 3.8, Math.PI + 0.45, '#5a3a24')];   // num canto do platô (x 8–10), longe dos altares

// ——— efeitos: COLUNA de fogo (plano com degradê, de 063), LABAREDAS desenhadas com contorno, brasa, luz no chão, vapor, poeira, gotas, folha seca ———
const colunaCv = (() => { const c = canvas(256, 1024), g = c.getContext('2d');
  const lin = (c0, c1) => { const gr = g.createLinearGradient(0, 0, 256, 0); gr.addColorStop(0, c0); gr.addColorStop(0.5, c1); gr.addColorStop(1, c0); return gr; };
  g.fillStyle = lin('rgba(255,120,30,0)', 'rgba(255,150,40,.92)'); g.fillRect(0, 0, 256, 1024);
  g.fillStyle = lin('rgba(255,210,80,0)', 'rgba(255,226,120,1)'); g.fillRect(48, 0, 160, 1024);
  g.fillStyle = lin('rgba(255,246,210,0)', 'rgba(255,250,226,1)'); g.fillRect(92, 0, 72, 1024);
  const fade = g.createLinearGradient(0, 0, 0, 1024); fade.addColorStop(0, 'rgba(0,0,0,0)'); fade.addColorStop(0.94, 'rgba(0,0,0,0)'); fade.addColorStop(1, 'rgba(0,0,0,0.5)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = fade; g.fillRect(0, 0, 256, 1024);
  return c; })();
const colGeo = new THREE.PlaneGeometry(1, 1); colGeo.translate(0, 0.5, 0);
const COLUNA = new THREE.Mesh(colGeo, new THREE.MeshBasicMaterial({ map: tex(colunaCv), transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, fog: false })); COLUNA.renderOrder = 5; COLUNA.name = 'coluna de fogo'; scene.add(COLUNA);
COLUNA.userData.fogo = true;
const chamaCv = (() => { const c = canvas(256, 384), g = c.getContext('2d'); g.lineJoin = 'round';
  const gota = (cx, by, w, h, cor, lw) => { g.beginPath(); g.moveTo(cx, by - h); g.bezierCurveTo(cx + w * 0.9, by - h * 0.55, cx + w, by - h * 0.12, cx, by); g.bezierCurveTo(cx - w, by - h * 0.12, cx - w * 0.9, by - h * 0.55, cx, by - h); g.closePath(); g.fillStyle = cor; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
  gota(128, 372, 118, 360, '#ff7a22', 12); gota(128, 366, 78, 250, '#ffb030', 0); gota(128, 360, 44, 150, '#fff0a0', 0);
  return c; })();
const chGeo = new THREE.PlaneGeometry(1, 1.5); chGeo.translate(0, 0.75, 0);
const CHAMAS = Array.from({ length: 11 }, () => { const m = new THREE.Mesh(chGeo, new THREE.MeshBasicMaterial({ map: tex(chamaCv), transparent: true, alphaTest: 0.02, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.renderOrder = 7; m.name = 'labareda'; m.userData.fogo = true; scene.add(m); return m; });
const BRASA = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 160, 60))); BRASA.userData.fogo = true; scene.add(BRASA);
const LUZCHAO = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 200, 120))); LUZCHAO.rotation.x = -Math.PI / 2; LUZCHAO.userData.fogo = true; scene.add(LUZCHAO);
const vaporCv = (() => { const c = canvas(128, 128), g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 6, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(0.6, 'rgba(250,250,255,.6)'); gr.addColorStop(1, 'rgba(250,250,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return c; })();
const VAPOR = Array.from({ length: 18 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(vaporCv), transparent: true, opacity: 0, depthWrite: false })); m.name = 'vapor'; scene.add(m); return m; });
const POEIRA = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(esfera(0.06, 10, 8), toon('#b8aca0', { transparent: true, opacity: 0 })); m.name = 'poeira'; scene.add(m); return m; });
let _pi = 0;
function poeira(x, y, z, t0, t, s = 1, n = 4, cor = '#c8b898') { const f = clamp((t - t0) / 0.8); if (f <= 0 || f >= 1) return; for (let i = 0; i < n; i++) { const m = POEIRA[_pi++]; if (!m) return; const a = i / n * Math.PI * 2 + 0.3; m.visible = true; m.material.color.set(cor); m.position.set(x + Math.cos(a) * (0.1 + 0.4 * f) * s, y + 0.05 + 0.35 * f * s, z + Math.sin(a) * 0.12 * s); m.scale.setScalar((0.8 + 1.6 * f) * s); m.material.opacity = 0.8 * (1 - f); } }
const GOTAS = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(elip(0.022, 0.034, 0.022, 8, 6), new THREE.MeshBasicMaterial({ color: '#7ac8f4' })); m.name = 'gota'; scene.add(m); return m; });
const folhaCv = (() => { const c = canvas(128, 128), g = c.getContext('2d'); g.beginPath(); g.moveTo(64, 10); g.quadraticCurveTo(116, 60, 64, 118); g.quadraticCurveTo(12, 60, 64, 10); g.closePath(); g.fillStyle = '#c89040'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.moveTo(64, 20); g.lineTo(64, 110); g.lineWidth = 4; g.stroke(); return c; })();
const FOLHA_S = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.18), new THREE.MeshBasicMaterial({ map: tex(folhaCv), transparent: true, alphaTest: 0.05, side: THREE.DoubleSide })); FOLHA_S.name = 'folha'; scene.add(FOLHA_S);


// ——— personagens (Elias como em 063/080; Acabe, o chefe dos profetas e três do povo de 063). Cartão LARGO (canvas 1200: o lean não corta a cabeça, regra 34) ———
const ELENCO = {
  elias: { pele: '#d9a47a', manto: '#8a6038', pelos: true, faixa: '#4a2e1a', cabelo: '#d8d2c8', estilo: 'longo', barba: '#e6e2da' },
  acabe: { pele: '#e2b98f', manto: '#5a3a8a', barra: '#e8b830', faixa: '#e8b830', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', coroa: '#f2c230' },
  baal1: { pele: '#c99a72', manto: '#9a3a34', barra: '#e8b030', faixa: '#e8b030', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612', chapeu: '#b8502a' },
  povoA: { pele: '#b98a62', manto: '#9a5a4a', barra: '#e6d3b0', faixa: '#3a3040', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povoB: { pele: '#e2b98f', manto: '#8a6a9a', barra: '#f2e6c8', cabelo: '#3a2418', estilo: 'longo', capuz: '#e6d3b0', cilios: true },
  povoC: { pele: '#d9a87e', manto: '#7a8a4a', faixa: '#4a3a2a', cabelo: '#e8e4dc', estilo: 'curto', barba: '#e8e4dc' },
};
const HD = { elias: 2.2, acabe: 1.8, baal1: 1.8, povoA: 1.7, povoB: 1.7, povoC: 1.7 };
const ESCALA = {};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.25, c = canvas(1200 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(2.4, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}

const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
const _maos = {};
const _poseP = {};
function pessoa(k, x, z, p, luzc, dy = 0) {
  const c = cards[k], y = dy; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(ESCALA[k] || 1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc); _poseP[k] = p;
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, sdv: p.sentadoDesce || 150, ch: 0, e: p.e, anda: p.walk !== undefined,
    lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0, look: p.look || 0, cabeca: p.cabeca || 0, obede: false, obedeEsc: 0,
    arms: { armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 },
    concha: p.concha || null, segura: !!p.segura, palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: false, aceno: p.aceno || 0, nega: p.nega || 0, queixo: p.queixo || 0, ergue: p.ergue || 0, ora: !!p.ora };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 1200 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(300, 0);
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
    const P1 = { ...SOLTO_O, ...angDe(sd, a1, f1) }, H1 = bracoPos(P1, sd).mao, r1 = ramoDe(P1, sd), q1 = 0.16;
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
  const P1 = { ...SOLTO, ...angDe(side, a1, f1) }, H1 = bracoPos(P1, side).mao, q1 = 0.16;   // 1º o antebraço sobe rente ao corpo (regra 82); depois a mão vai em reta até o alvo com o cotovelo SEMPRE para baixo (nada de T: regra 132)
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

// palavras-chave e instantes de AÇÃO (regras 66/122/158: ninguém pisca a ±0,3 s delas)
const KEYS = [0.80, 1.76, 2.24, 2.44, 4.72, 5.16, 6.00, 8.92, 10.00, 10.48, 12.24, 15.36, 16.12, 17.44, 19.30, 19.80, 20.56, 20.80, 22.00, 22.32, 23.56, 24.08, 24.80, 25.44, 26.08,
  27.08, 27.92, 28.16, 29.60, 30.40, 31.76, 32.96, 33.60, 33.92, 34.48, 35.04, 35.84, 36.40, 37.84, 39.44, 39.68, 40.35, 40.96, 41.88, 42.72, 43.40, 45.36, 46.92, 47.72,
  49.44, 49.92, 50.30, 50.45, 51.00, 51.15, 51.30, 51.45, 52.20, 52.35, 50.32, 51.12, 51.76, 52.48, 52.88, 53.92, 54.30, 55.01, 55.20, 55.64, 55.80, 56.24, 56.50, 56.64, 56.96, 57.15, 57.80, 58.04, 59.92, 61.64, 62.04, 63.60,
  65.52, 65.76, 66.24, 66.96, 67.36, 68.40, 69.20, 69.88, 70.96, 71.28, 71.79, 73.04, 74.80, 75.28, 75.76, 76.00, 76.96, 77.52, 79.28, 79.88, 80.40, 81.36, 81.88,
  83.28, 84.56, 85.52, 86.48, 86.72, 87.36, 88.44];
const pertoChave = t => KEYS.some(k => Math.abs(t - k) <= 0.32);
const B = (t, s) => blinkAt(t, s) && !pertoChave(t);
const troca = (t, T0, A, Bx) => ({ e: t < T0 ? A : Bx, blink: false });   // troca sempre de olhos abertos (regras 72/108)
const OLHOS_FALA = { falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'confuso', falaMedo: 'medo', falaTriste: 'sad', falaFocus: 'focus', falaCorajoso: 'corajoso', falaChoque: 'choque', falaSerio: 'serenoN' };
let _falaErr = [];
const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) _falaErr.push(`fala(${A} ↔ ${B0})`); return (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B0; };

// ——— poses da história (todas com o cotovelo BAIXO; caminho por dentro com gesto()/maoGuv(): regras 3/4/82/132) ———
const NAO = { ...ikBaixo(-1, 236, 525), ...ikBaixo(1, 364, 525), palmas: true };          // "não": as palmas à frente do peito (regra 3)
const ORA = { ...ikRamo(-1, 280, 500, -1), ...ikRamo(1, 320, 500, 1), ora: true };      // mãos postas no peito
const PEITO_2 = { ...ikBaixo(-1, 238, 508), ...ikBaixo(1, 362, 508) };                  // as duas mãos no peito (maravilha), cada uma do seu lado (regras 77/85)
const PEITO_D = { ...SOLTO, ...ikBaixo(1, 334, 505) };                                   // a mão direita no peito ("eu"/"o meu")
const CEU_D = { ...SOLTO, ...ik(1, 600, 290), dedo: true };                              // [rev] o braço direito ESTICADO na diagonal para o alto, longe do contorno da cabeça (nunca 'oi' junto da orelha)
const LONGE_D = { ...SOLTO, ...ikBaixo(1, 598, 548), dedo: true };                       // aponta para o lado, um pouco para baixo (nunca em T: regra 132)
const DEDO_UP = { ...SOLTO, ...ikBaixo(1, 545, 405), dedo: true };   // [rev] o dedo longe da barba                       // o indicador erguido ao lado do rosto, cotovelo abaixo do ombro (regra 3)
const DORME_D = { ...SOLTO, ...ikBaixo(1, 432, 378) };
const CHAMA_R = ramoDe({ ...SOLTO, ...ikBaixo(1, 462, 508) }, 1);   // Acabe chamando: a palma para cima à frente da barriga, o cotovelo para dentro                                    // "dormindo": a palma junto à bochecha, de fora do contorno, cotovelo baixo
const MAIS_D = { ...SOLTO, ...ikFora(1, 500, 505), concha: 'd' };   // [rev] a palma para cima à altura do PEITO (nunca no cinto)                         // "mais": a palma PARA CIMA, estendida (regra 58)
const BRACOS_CEU = { ...ik(-1, 70, 235), ...ik(1, 530, 235) };                            // o profeta invoca: os dois braços erguidos, longe da cabeça
const R_PERG = [ramoDe(PERGUNTA, -1), ramoDe(PERGUNTA, 1)];
const BALANCA = s => ({ ...ikRamo(-1, 104, 517 + 24 * s, R_PERG[0]), ...ikRamo(1, 496, 517 - 24 * s, R_PERG[1]), concha: true });   // "em cima do muro": as palmas para cima, abertas para os lados (cotovelos junto ao corpo), uma sobe e a outra desce como uma balança
// o ramo do cotovelo PARA DENTRO e para baixo (carregar algo largo à frente do peito: nunca "mão na cintura", regras 4/133)
function ramoDentro(side, u, v) { const op = [1, -1].map(s => { const P = { ...SOLTO, ...ikRamo(side, u, v, s) }, c = bracoPos(P, side).cot; return { s, fora: side * (c[0] - OMBRO[side]), baixo: c[1] > 455 }; });
  const ok = op.filter(o => o.baixo); return (ok.length ? ok : op).sort((a, b) => a.fora - b.fora)[0].s; }   // "em cima do muro": as palmas para cima, balançando como uma balança
const transe = (t, i) => { const b = Math.sin((t - 35.8) * 2.4 + i * 0.9); return { armL: 2.05 + 0.2 * b, bendL: 0.5, armR: 2.05 - 0.2 * b, bendR: 0.5, lean: 9 * b }; };   // em transe: os braços continuam ACIMA do ombro, balançando devagar
const pulaGrita = (t, i, forca = 1) => { const s = Math.sin(t * 6.5 + i * 1.7); return { e: 'gritaChoque', look: 0, armL: 2.3 + 0.42 * forca * s, bendL: 0.35, armR: 2.3 - 0.42 * forca * s, bendR: 0.35 }; };   // os braços sempre ACIMA do ombro (nunca em T: regra 132)   // [regra 36] clamor: olhos de choque e boca em "O", nunca sorriso
const pulo = (t, i, h = 0.2) => h * Math.abs(Math.sin(t * 5.2 + i * 1.3));

// ——— figurantes (povo e profetas, de 063): um cartão por figurante; o desenho só é refeito quando a pose muda ———
const FIGQ = 0.5;
const FIG = Array.from({ length: 60 }, () => { const c = canvas(1200 * FIGQ, 1000 * FIGQ), tx = tex(c), geo = new THREE.PlaneGeometry(2.4, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); m.visible = false; scene.add(m); return { m, g: c.getContext('2d'), tx, key: '', id: '' }; });
const SPR = FIG;
let _fi = 0;
const r2 = o => JSON.stringify(o, (k, v) => typeof v === 'number' ? Math.round(v * 100) / 100 : v);
// id = nome fixo do figurante (para decidir a visibilidade POR PLANO); mov = função tt → [x, z] se ele anda no plano (regra 165)
function fig(D, p, x, z, luzc, y = 0, id = null, mov = null) { const f = FIG[_fi++]; if (!f) return null; f.m.visible = true; f.p = p; f.id = id || ('f' + _fi); f.mov = mov; f.m.position.set(x, y, z); f.m.scale.setScalar(1); f.m.material.color.set(luzc);
  const k = D.id + r2(p); if (k !== f.key) { f.key = k; f.g.setTransform(1, 0, 0, 1, 0, 0); f.g.clearRect(0, 0, 1200 * FIGQ, 1000 * FIGQ); f.g.scale(FIGQ, FIGQ); f.g.translate(300, 0); drawRobed(f.g, p, D); f.tx.needsUpdate = true; }
  return f; }
const PELES = ['#d9a87e', '#c99a72', '#b98a62', '#e2b98f', '#a87850'];
const CAB = ['#2a1d16', '#3a2418', '#1e1612', '#6b4a30', '#4a3020'];
const PROF_D = Array.from({ length: 8 }, (_, i) => ({ id: 'p' + i, pele: PELES[i % 5], manto: ['#9a3a34', '#8a2a4a', '#a8522e', '#8e3e3a'][i % 4], barra: '#e8b030', faixa: i % 2 ? '#e8b030' : '#5a2a2a', cabelo: CAB[i % 5], estilo: 'curto', barba: i % 3 !== 2 ? CAB[(i + 1) % 5] : null, chapeu: ['#b8502a', '#7a2a5a', '#c86a2a', '#a8463a'][(i + 1) % 4] }));
const ROUPAS = ['#5e7fa8', '#7a8a4a', '#8a6a9a', '#6a8a7a', '#a87a3a', '#4a7a6a', '#9a5a4a', '#5a6a9a'];
const POVO_D = Array.from({ length: 8 }, (_, i) => { const mulher = i % 3 === 0; return { id: 'v' + i, pele: PELES[(i + 2) % 5], manto: ROUPAS[i], barra: i % 2 ? '#e6d3b0' : null, cabelo: i === 4 ? '#e8e4dc' : CAB[(i + 1) % 5], estilo: mulher ? 'longo' : 'curto', barba: !mulher && i % 2 ? CAB[i % 5] : null, capuz: mulher ? ['#e6d3b0', '#c98a6a'][i % 2] : null, cilios: mulher }; });
// lugares fixos das multidões no topo (decididos por plano, nunca por quadro: regras 26/165)
const POVO_POS = Array.from({ length: 24 }, (_, i) => [-3.0 - (i % 6) * 0.82 - Math.floor(i / 6) * 0.35 + (rnd(i * 2) - 0.5) * 0.25, -2.4 - Math.floor(i / 6) * 1.0 - rnd(i * 4) * 0.3]);
const PROF_POS = Array.from({ length: 28 }, (_, i) => [1.6 + (i % 7) * 0.82 + Math.floor(i / 7) * 0.3 + (rnd(i * 5) - 0.5) * 0.2, -3.6 - Math.floor(i / 7) * 0.95 - rnd(i * 3) * 0.3]);
const povoFundo = (L, pick = () => ({ e: 'serenoN' }), n = 24, dz = 0, dx = 0) => POVO_POS.forEach(([x, z], i) => { if (i < n) fig(POVO_D[i % 8], { blink: false, look: x < 0 ? 0.5 : -0.5, ...pick(i) }, x + dx, z + dz, L, 0, 'pv' + i); });
const profFundo = (L, pick = () => ({ e: 'serenoN' }), n = 28, dz = 0, y = () => 0, dx = 0) => PROF_POS.forEach(([x, z], i) => { if (i < n) fig(PROF_D[i % 8], { blink: false, look: -0.4, ...pick(i) }, x + dx, z + dz, L, y(i), 'pf' + i); });
// [083 rev · regras 4/82/96] ERGUER POR FORA: 1º o antebraço gira para fora e para cima com o cotovelo parado junto do corpo (a mão nunca passa pela barriga
//   nem fica no quadril); depois braço e antebraço giram juntos (ângulos) até a pose final. Para os gestos que vão para fora/para o alto (céu, apontar, "mais", dedo)
function ergueFora(Bp, k) { k = clamp(k); const o = { ...SOLTO }, pa = _angPad(SOLTO), pb = _angPad(Bp), qA = 0.3;
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR'; if (Math.abs(pa[nA] - pb[nA]) + Math.abs(pa[nB] - pb[nB]) < 0.02) continue;
    const a1s = sd > 0 ? pa.armR : -pa.armL;                       // o ângulo absoluto do braço solto
    const a1t = sd > 0 ? pb.armR : -pb.armL, a2t = sd > 0 ? pb.armR + pb.bendR : -pb.armL - pb.bendL;   // ângulos absolutos da pose final
    let a1, a2;
    if (k < qA) { const th = 0.55 * Math.PI * (1 - Math.pow(1 - k / qA, 3)); a1 = a1s; a2 = sd * th; }   // o antebraço só vai até 126° (aberto para fora, longe do rosto)   // o antebraço gira por fora (ease-out: passa rápido pela cintura)
    else { const q = sm((k - qA) / (1 - qA)), a2u = sd * 0.55 * Math.PI; let d2 = a2t - a2u; while (d2 > Math.PI) d2 -= 2 * Math.PI; while (d2 < -Math.PI) d2 += 2 * Math.PI; a1 = lerp(a1s, a1t, q); a2 = a2u + d2 * Math.pow(q, 0.15); }   // o antebraço chega antes do braço: a mão sobe por FORA, nunca junto do ombro
    if (sd > 0) { o.armR = a1; o.bendR = a2 - a1; } else { o.armL = -a1; o.bendL = a1 - a2; } }
  if (k > 0.6) for (const f of ['concha', 'palmas', 'palmaLado', 'dedo', 'dedoE']) if (Bp[f]) o[f] = Bp[f];
  return o; }

// ——— brilhos aditivos (q = fogo/peito) ———
const mkPool = (n, cor) => { const cv = brilhoCv(...cor); return Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(cv)); m.visible = false; scene.add(m); return m; }); };
const POOLS = { q: mkPool(30, [255, 170, 80]) };
const _gi = { q: 0 };
let _semBrilho = false, _parts = [];
function glowT(tipo, x, y, z, s, o, sy) { const m = POOLS[tipo][_gi[tipo]++]; if (!m || o <= 0.001) return null; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = Math.min(1, o); return m; }
const glow = (x, y, z, s, o, sy) => glowT('q', x, y, z, s, o, sy);
function glowPeito(k, o, s = 0.9, v = 560) { if (o <= 0.001) return; const P = atras(poseCartao(k, 300, v), 0.12), sc = cards[k].m.scale.x, m = glowT('q', P.x, P.y, P.z, s * sc, o, s * sc * 1.05); if (m) m.userData.dono = k; return m; }

const GLOWS = [...POOLS.q];

// ——— câmera ———
let _alvo = V3(0, 0, 0), _camKey = '', _camSpec = null, _t = 0;
function camAt(p, l, fov = 42, spec = true) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); _camKey = [...p, ...l, fov].map(v => v.toFixed(3)).join(',');
  if (spec) _camSpec = { a: _t, b: _t + 1e-3, f: () => camAt(p, l, fov, false) }; }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov, spec = true) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k), false);
  if (spec) _camSpec = { a, b, f: tt => camMove(tt, a, b, p0, p1, l0, l1, fov, fov1, false) }; }
const pos = (alvo, yaw, d, dy) => [alvo[0] + Math.sin(yaw * Math.PI / 180) * d, alvo[1] + dy, alvo[2] + Math.cos(yaw * Math.PI / 180) * d];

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
      if (uu < -300 || uu > 900) { C.push(`${k}: cabeça fora do canvas do cartão (u ${uu.toFixed(0)})`); break; } } }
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
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if ((b.mao[1] > 585 && b.mao[1] < 700 && (b.cot[0] - b.sh[0]) * sd > 45 && (b.cot[0] - b.mao[0]) * sd > 25) || (b.mao[1] > 552 && b.mao[1] < 700 && (b.cot[0] - b.sh[0]) * sd > 60 && Math.abs(b.mao[0] - 300) < 200)
          || (b.mao[1] > 545 && b.mao[1] < 705 && Math.abs(b.mao[0] - 300) < 175 && (b.cot[0] - b.sh[0]) * sd > 30 && (b.cot[0] - b.mao[0]) * sd > 20)) q[k + sd] = 1; } }   // [083 rev] mais apertada: mão na barriga/quadril com o cotovelo aberto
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


// ——— [075/165] a visibilidade POR PLANO: nuvem, cenário e figurante que ficariam cortados pela borda em QUALQUER quadro do plano (projeção de TODOS os quadros, a 30 fps,
//     com a posição de cada quadro para quem anda: f.mov) saem do plano INTEIRO ———
const _nuvCache = {};
const CORTES = [0, 2.20, 4.65, 6.50, 9.60, 13.80, 18.70, 20.45, 21.55, 22.90, 24.40, 26.80, 31.30, 34.90, 35.80, 37.55, 38.65, 41.35, 44.40, 46.40, 48.60, 50.00, 52.40, 53.50, 55.40, 56.27, 58.70, 60.90, 62.90, 64.90, 67.40, 70.40, 73.90, 78.50, 80.90, 82.40, 84.20, DUR];
const planoDe = t => { for (let i = 0; i < CORTES.length - 1; i++) if (t < CORTES[i + 1]) return [CORTES[i], CORTES[i + 1]]; return [CORTES[CORTES.length - 2], DUR]; };
function nuvensDoPlano() { if (!_camSpec) return; const key = _cena, [pa, pb] = planoDe(_t);
  if (!_nuvCache[key]) { const fora = new Set(), cen = new Set(), spr = new Set(), figs = FIG.filter(f => f.m.visible).map(f => ({ id: f.id, P: f.m.position.clone(), mov: f.mov }));
    const n = Math.max(1, Math.ceil((pb - pa) * 30));
    for (let j = 0; j <= n; j++) { const tt = Math.min(pb - 1e-3, pa + j / 30); _camSpec.f(Math.min(Math.max(tt, _camSpec.a), _camSpec.b)); const Rr = camR();
      if (TESTE !== 'nuvemCortada') NUVENS.forEach((nv, i) => { if (!fora.has(i) && cortado(nv)) fora.add(i); });
      if (TESTE !== 'cenarioCortado') CENARIO.forEach((c, i) => { if (!c.fixo && !cen.has(i) && cortado(c.g)) cen.add(i); });
      if (TESTE !== 'figFatia') for (const f of figs) { if (spr.has(f.id)) continue; const [x, z] = f.mov ? f.mov(tt) : [f.P.x, f.P.z]; let den = 0, fo = 0;
        for (const y of [f.P.y + 0.25, f.P.y + 1.85]) for (const s2 of [-1, 1]) { const q = proj(x + Rr.x * 0.38 * s2, y, z + Rr.z * 0.38 * s2); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
        if (den && fo) spr.add(f.id); } }
    _camSpec.f(_t); _nuvCache[key] = { fora, cen, spr }; }
  const c = _nuvCache[key]; c.fora.forEach(i => NUVENS[i].visible = false); c.cen.forEach(i => CENARIO[i].g.visible = false); FIG.forEach(f => { if (f.m.visible && c.spr.has(f.id)) f.m.visible = false; }); }

// ——— [083] regras desta história (cada uma com um caso em testeQuebra() que PRECISA falhar) ———
let _doze = false, _fogoPlano = false, _figAj = false, _fogoAnt = null, _grupoAlvo = 0;
const SORRI = ['alegre', 'falaAlegre', 'happy', 'ri', 'talk', 'serenoSorri', 'maravilha', 'falaFeliz'];
function extraAudit(res, vis) { const C = res.caixas;
  // (SG · regra 20) sem sangue: nenhuma malha visível vermelho-viva (R > 150 e R − max(G, B) > 90), fora o fogo
  scene.traverseVisible(o => { if (!o.isMesh || !o.material || !o.material.color || o.material.blending === THREE.AdditiveBlending || o.userData.fogo) return;
    const c = o.material.color, r = c.r * 255, g = c.g * 255, b = c.b * 255; if (r > 150 && r - Math.max(g, b) > 90) C.push(`COR DE SANGUE em ${o.name || 'malha'}`); });
  // (RV · regra 39) ninguém, nem figurante, com sobrancelha de raiva
  for (const f of FIG) if (f.m.visible && f.p && RAIVA.includes(f.p.e)) C.push(`figurante ${f.id} com '${f.p.e}' (raiva: regra 39)`);
  // (FE · regra 36) braços erguidos (as duas mãos acima do ombro) com boca sorrindo = festa
  const ergueSorri = (p) => { if (!p || !SORRI.includes(p.e)) return false; const A = _angPad(p); return bracoPos(A, -1).mao[1] < 440 && bracoPos(A, 1).mao[1] < 440; };
  for (const [k] of vis) { const po = _pose[k]; if (po && po.arms && SORRI.includes(po.e) && bracoPos(po.arms, -1).mao[1] < 440 && bracoPos(po.arms, 1).mao[1] < 440) C.push(`${k}: braços erguidos com sorriso (parece festa: regra 36)`); }
  for (const f of FIG) if (f.m.visible && ergueSorri(f.p)) C.push(`figurante ${f.id}: braços erguidos com sorriso (regra 36)`);
  // (GR · regras 7/113) plano de GRUPO (o sujeito é "eles"): pelo menos _grupoAlvo figurantes inteiros à vista
  if (_grupoAlvo) { const n = FIG.filter(f => f.m.visible).length; if (n < _grupoAlvo) C.push(`GRUPO com só ${n} figurante(s) à vista (< ${_grupoAlvo})`); }
  // (PN · regra 68) o PENEDO do lugar: inteiro no quadro ou totalmente fora (nunca meia-lua na borda)
  if (visivel(DEGRAU) && cortado(DEGRAU)) C.push('PENEDO cortado na borda do quadro');
  // (FF · regras 6/26/165) figurante FATIADO pela borda de lado (o corpo, ±0,36 m)
  if (TESTE !== 'semFatiaFig') for (const f of FIG) { if (!f.m.visible) continue; const P = f.m.position, Rr = camR(); let den = 0, fo = 0;
    for (const y of [P.y + 0.25, P.y + 1.75]) for (const s2 of [-1, 1]) { const q = proj(P.x + Rr.x * 0.36 * s2, y, P.z + Rr.z * 0.36 * s2); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
    if (den && fo) { C.push(`figurante ${f.id} FATIADO pela borda`); break; } }
  // (AJ · regras 1/53/57) figurante de joelhos só com câmera alta (≥ 35°) e com as solas à mostra
  { const angC = Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
    for (const f of FIG) if (f.m.visible && f.p && (+f.p.ajoelhado || 0) > 0.5) { if (angC < 35) { C.push(`figurante ${f.id} AJOELHADO com câmera a ${angC.toFixed(0)}° (< 35°)`); break; } if (!f.p.solas) { C.push(`figurante ${f.id} ajoelhado sem as solas (regra 53)`); break; } }
    for (const [k] of vis) { const po = _pose[k] || {}; if ((po.aj || 0) > 0.5 && !(_poseP[k] || {}).solas) C.push(`${k} ajoelhado sem as solas (regra 53)`); } }
  // (FG · regras 28/41/42/103/13) a COLUNA de fogo: eixo a ≥ 15% da borda; ponta de cima FORA do quadro; base no altar; nunca na frente do rosto de um nomeado
  if (COLUNA.visible && COLUNA.material.opacity > 0.05) { const P = COLUNA.position, top = P.y + COLUNA.scale.y;
    for (let y = P.y; y < top; y += 0.5) { const q = proj(P.x, y, P.z); if (q[2] < 1 && Math.abs(q[1]) < 1 && Math.abs(q[0]) > 0.70) { C.push(`COLUNA de fogo a menos de 15% da borda (x ${q[0].toFixed(2)})`); break; } }
    const tp = proj(P.x, top, P.z); if (tp[2] < 1 && tp[1] < 1 && Math.abs(tp[0]) < 1) C.push('COLUNA de fogo com a ponta de cima DENTRO do quadro (parece chama, regra 103)');
    if (_fogoPlano && P.y > TOPO + 0.15 && COLUNA.material.opacity > 0.5 && _t > 65.95) C.push(`COLUNA de fogo não chega ao altar (base a ${P.y.toFixed(2)} m)`);
    for (const k of _foco) { if (!cards[k].m.visible) continue; const F = rostoCartao(k), dC = cam.position.distanceTo(V3(P.x, F.y, P.z)), hw = COLUNA.scale.x / 2, ca = yawDe(COLUNA), cx0 = proj(P.x - hw * Math.cos(ca), F.y, P.z + hw * Math.sin(ca))[0], cx1 = proj(P.x + hw * Math.cos(ca), F.y, P.z - hw * Math.sin(ca))[0], ch = cabecaTela(k);
      if (dC < cam.position.distanceTo(F) && F.y > P.y && Math.max(cx0, cx1) > ch.x - ch.rx && Math.min(cx0, cx1) < ch.x + ch.rx) C.push(`COLUNA de fogo NA FRENTE do rosto de ${k}`); } }
  // (FN · regra 35) o fogo do clímax NÃO ENCOLHE no corte: a altura das labaredas e a largura da coluna na tela, no 1º quadro de um plano de fogo, ≥ 90% do último quadro do plano de fogo anterior
  if (!_semBrilho) { let fogo = null; if (_fogoPlano && _fogoK > 0.5) { const c = caixaTela(CHAMAS.filter(m => m.visible)); const P = COLUNA.position, ca = yawDe(COLUNA), hw = COLUNA.scale.x / 2, yy = Math.max(P.y + 1.5, TOPO + 1.5);
      const lw = COLUNA.visible ? Math.abs(proj(P.x + hw * Math.cos(ca), yy, P.z - hw * Math.sin(ca))[0] - proj(P.x - hw * Math.cos(ca), yy, P.z + hw * Math.sin(ca))[0]) / 2 : 0;
      if (c) fogo = { alt: (Math.min(1, c.y1) - Math.max(-1, c.y0)) / 2, larg: lw }; }
    const a = _fogoAnt; if (fogo) { if (a && a.cena !== _cena && _t - a.t < 0.04 && _t > a.t) { if (fogo.alt < 0.9 * a.alt) C.push(`FOGO ENCOLHE no corte ${a.cena} → ${_cena}: labaredas ${(a.alt * 100).toFixed(0)}% → ${(fogo.alt * 100).toFixed(0)}% da altura (regra 35)`);
        if (fogo.larg > 0 && a.larg > 0 && fogo.larg < 0.9 * a.larg) C.push(`FOGO ENCOLHE no corte: coluna ${(a.larg * 100).toFixed(0)}% → ${(fogo.larg * 100).toFixed(0)}% da largura (regra 35)`); }
      if (!a || Math.abs(_t - a.t) > 0.001) _fogoAnt = { t: _t, cena: _cena, ...fogo }; }
    else if (!a || Math.abs(_t - a.t) > 0.001) _fogoAnt = { t: _t, cena: _cena, alt: 0, larg: 0 };
    // labaredas em FILA reta (regra 35): as bases das chamas visíveis não podem ficar todas na mesma altura da tela
    if (_fogoPlano) { const ys = CHAMAS.filter(m => m.visible).map(m => proj(m.position.x, m.position.y, m.position.z)[1]); if (ys.length >= 5 && Math.max(...ys) - Math.min(...ys) < 0.01) C.push('LABAREDAS em fila reta (regra 35)'); } }
  // (DZ · regra 134) as DOZE pedras contáveis: na palavra, cada face da frente com ≥ 3% da altura, dentro do quadro, sem sobreposição entre elas e sem cartão na frente
  if (_doze) { ALTAR.updateMatrixWorld(); const rets = PEDRAS.map(m => { m.updateMatrixWorld(); const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => proj(...V3(sx * PW_ / 2, sy * PH_ / 2, PD_ / 2).applyMatrix4(m.matrixWorld).toArray()));
      return { x0: Math.min(...pts.map(p => p[0])), x1: Math.max(...pts.map(p => p[0])), y0: Math.min(...pts.map(p => p[1])), y1: Math.max(...pts.map(p => p[1])), vis: visivel(m) && m.scale.x > 0.9 }; });
    rets.forEach((r, i) => { if (!r.vis) C.push(`DOZE PEDRAS: a pedra ${i} não aparece`); else { if ((r.y1 - r.y0) / 2 < 0.03) C.push(`DOZE PEDRAS: a pedra ${i} com ${((r.y1 - r.y0) / 2 * 100).toFixed(1)}% da altura (< 3%)`);
      if (r.x0 < -1 || r.x1 > 1 || r.y0 < -1 || r.y1 > 1) C.push(`DOZE PEDRAS: a pedra ${i} cortada pela borda`); } });
    for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) { const a = rets[i], b = rets[j]; if (Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) > 0.002 && Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0) > 0.002) C.push(`DOZE PEDRAS: as pedras ${i} e ${j} se sobrepõem na tela`); }
    for (const [k, c] of vis) { const dk = cam.position.distanceTo(c.m.position); rets.forEach((r, i) => { const Pm = V3(0, 0, PD_ / 2).applyMatrix4(PEDRAS[i].matrixWorld); if (cam.position.distanceTo(Pm) < dk) return; const [u, v] = noDesenho(k, Pm); if (u > 175 && u < 425 && v > 150 && v < 960) C.push(`DOZE PEDRAS: ${k} na frente da pedra ${i}`); }); } }
  // (JT · regras 73/98/146) o FIO do jarro desce ≥ 70% na vertical; o bico fica a ≥ 1 largura de cabeça do rosto de quem segura
  if (_jato) { const a = proj(_jato.A.x, _jato.A.y, _jato.A.z), b = proj(_jato.B.x, _jato.B.y, _jato.B.z), dx = (a[0] - b[0]) * W / H, dy = a[1] - b[1], f = Math.abs(dy) / Math.max(1e-6, Math.hypot(dx, dy));
    if (f < 0.7 || dy < 0) C.push(`FIO d'água ${(f * 100).toFixed(0)}% vertical (< 70%: regra 146)`);
    const ch = cabecaTela('povoA'), lw = 2 * ch.rx; if (Math.hypot(a[0] - ch.x, (a[1] - ch.y) * H / W) < lw) C.push('BICO do jarro a menos de uma largura de cabeça do rosto (regra 73)'); }
  // (SE · regra 16/102) objeto carregado: o ponto de pega no meio das mãos (≤ 2,5% da largura)
  for (const sg of _segura) { const hs = _maos[sg.dono]; if (!hs) continue; const M = sg.mao !== undefined ? hs[sg.mao].clone() : hs[0].clone().add(hs[1]).multiplyScalar(0.5), a = proj(sg.P.x, sg.P.y, sg.P.z), b = proj(M.x, M.y, M.z), dd = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    if (dd > 0.025) C.push(`MÃO: ${sg.nome} a ${(dd * 100).toFixed(1)}% da largura das mãos de ${sg.dono}`); }
  // (PG · regra 102) PEGAR no mesmo plano: o objeto só fica na mão se a pegada aconteceu NA TELA neste plano; encostando ou segurando, a mão a ≤ 2,5% da pega
  if (_pega) { const id = _cena + _pega.nome, a = _pegaAnt;
    if (!(a && Math.abs(_t - a.t) <= 0.001)) { if (a && a.id === id && _t - a.t < 0.04 && !a.naMao && _pega.naMao) _pegou[id] = true; _pegaAnt = { t: _t, id, naMao: _pega.naMao }; }
    if (_pega.naMao && !_pegou[id]) C.push(`PEGAR: ${_pega.nome} já na mão sem a pegada na tela`);
    if (_pega.naMao || _pega.tocando) { const q1 = proj(_pega.mao.x, _pega.mao.y, _pega.mao.z), q2 = proj(_pega.grip.x, _pega.grip.y, _pega.grip.z), d = Math.hypot(q1[0] - q2[0], (q1[1] - q2[1]) * H / W) / 2;
      if (d > 0.025) C.push(`PEGAR: a mão longe de ${_pega.nome} (${(d * 100).toFixed(1)}% da largura)`); } }
  // (SO · regra 16 / lição 035) objeto solto: visível SEMPRE com um estado — na mão (com _segura) ou apoiado (a base a ≤ 4 cm do apoio)
  for (const s of _soltos) { if (!visivel(s.obj)) continue;
    if (s.estado === 'mao' && !_segura.some(g => g.nome === s.nome)) C.push(`${s.nome} "na mão" sem a mão conferida`);
    if (s.estado === 'apoio') { const b = new THREE.Box3().setFromObject(s.obj, true); if (Math.abs(b.min.y - s.y) > 0.04) C.push(`${s.nome} parado no ar (base a ${(b.min.y - s.y).toFixed(2)} m do apoio)`); } }
  // (AG · regra 73) água ou gota dentro da caixa do rosto de qualquer cartão
  for (const [k] of vis) { const c = cards[k], s = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a), Fw = rostoCartao(k), fr = 0.24 * s;
    for (const m of [...GOTAS, ...VAPOR, FIO]) { if (!m.visible) continue; const lx = (m.position.x - Fw.x) * ax + (m.position.z - Fw.z) * az, ly = m.position.y - Fw.y; if (Math.abs(lx) < fr && Math.abs(ly) < fr && cam.position.distanceTo(m.position) < cam.position.distanceTo(Fw) + 0.3) { C.push(`${m.name} no rosto de ${k}`); break; } } }
  // (T · regra 132) OMBROS EM T: cotovelo na altura do ombro com a mão perto do ombro e para fora
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue; for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd);
    if (b.cot[1] < 480 && Math.abs(b.mao[1] - 455) < 70 && (b.cot[0] - b.sh[0]) * sd > 40 && Math.hypot(b.mao[0] - b.sh[0], b.mao[1] - b.sh[1]) < 170) C.push(`${k}: OMBRO EM T (cotovelo ${b.cot.map(Math.round)}, mão ${b.mao.map(Math.round)})`); } }
  // (VP · regra 147) vapor alinhado com a CABEÇA de alguém na projeção
  for (const m of VAPOR) { if (!m.visible || m.material.opacity < 0.1) continue; const q = proj(m.position.x, m.position.y, m.position.z); for (const [k] of vis) { const ch = cabecaTela(k); if (Math.abs(q[0] - ch.x) < ch.rx * 1.05 && q[1] > ch.y - ch.ry && q[1] < ch.y + ch.ry * 3) { C.push(`VAPOR alinhado com a cabeça de ${k} (regra 147)`); break; } } }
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


function camLin(t, a, b, p0, p1, l0, l1, fov = 42) { const k = clamp((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), fov, false);
  _camSpec = { a, b, f: tt => camLin(tt, a, b, p0, p1, l0, l1, fov) }; }

const fw = () => V3(0, 0, -1).applyQuaternion(cam.quaternion), prof = P => P.clone().sub(cam.position).dot(fw());
const noRaio = (P, d) => cam.position.clone().add(P.clone().sub(cam.position).multiplyScalar(d / prof(P)));   // o ponto no raio da câmera que passa por P, à profundidade d
const S_OUT = { '-1': ramoDe({ ...SOLTO, ...ikFora(-1, 250, 540) }, -1), '1': ramoDe({ ...SOLTO, ...ikFora(1, 350, 540) }, 1) };
// as duas mãos de k na borda de um objeto (centro C, meia-largura w na horizontal da tela), indo do braço solto (kk 0) até lá (kk 1) em linha reta, ramo fixo
function maosNa(k, Cw, w, kk = 1) { const Rr = camR(), a = noDesenho(k, Cw.clone().addScaledVector(Rr, -w)), b = noDesenho(k, Cw.clone().addScaledVector(Rr, w)), s0 = bracoPos(SOLTO, -1).mao, s1 = bracoPos(SOLTO, 1).mao;
  return { ...ikRamo(-1, lerp(s0[0], a[0], kk), lerp(s0[1], a[1], kk), S_OUT['-1']), ...ikRamo(1, lerp(s1[0], b[0], kk), lerp(s1[1], b[1], kk), S_OUT['1']) }; }
const meioMaos = k => _maos[k][0].clone().add(_maos[k][1]).multiplyScalar(0.5);


// ——— ambientes: TABELA DE LUMINÂNCIA (regra 111). Um lugar só (o topo do Carmelo, de dia) e o vale do Quisom; o céu é SEMPRE o mesmo azul
//     (a rampa azul → creme passa pelo cinza: regras 23/67); a hora muda só pela LUZ (quente(k): cedo 0,3 · tarde 0,5 · pôr do sol 0,8). Medidas no render: ver LEIA-ME/scratchpad ———
const AMB = { dia: { top: '#3a86d8', hor: '#cfe8f2', hs: '#ffffff', hg: '#7a7458', hi: 1.75, kc: '#fff4e0', ki: 1.55, luz: '#fffaf0', fog: '#ead8b4', nuv: '#ffffff' } };
function ambiente(a) { skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor); skyMat.uniforms.usaMeio.value = 0;
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki; scene.fog.color.set(a.fog); nuvMat.color.set(a.nuv); nuvMat.emissive.set(a.nuv); return a.luz; }
const quente = k => { ambiente(AMB.dia); key.color.set(mixc(AMB.dia.kc, '#ffc890', k)); hemi.color.set(mixc(AMB.dia.hs, '#ffecd4', k)); key.intensity = AMB.dia.ki * (1 - 0.06 * k); return mixc(AMB.dia.luz, '#ffe8cc', k); };

// quem a frase cita (presente na cena) entra no _foco (regra 52 / lição 052) e palavras de grupo (regra 113)
const CITA = [[0.80, 1.24, ['acabe']], [4.72, 5.16, ['elias']], [38.80, 39.20, ['elias']], [49.92, 50.32, ['elias']], [78.64, 79.04, ['elias']]];
const GRUPO_PAL = [[1.76, 2.08, 'geral'], [6.00, 6.32, 'povo'], [27.08, 27.40, 'povo'], [31.76, 33.40, 'profetas'], [63.20, 63.60, 'todo mundo'], [74.80, 75.08, 'povo'], [87.36, 88.00, 'multidão']];
const DIR = { chega: 1, vai: -1, desce: 1 };   // [regra 104] direção de tela
const CILS = [];

// ——— ajudas da história ———
const _poseAnt = {};
// as duas mãos de k nas laterais de um objeto em P (±w na horizontal da TELA), indo do braço solto (kk 0) até lá (kk 1) pelo caminho POR DENTRO (maoGuv: regras 4/82)
function maosEm(k, P, w, kk = 1) { const Rr = camR(), a = noDesenho(k, P.clone().addScaledVector(Rr, -w)), b = noDesenho(k, P.clone().addScaledVector(Rr, w)); return { ...maoGuv(-1, a[0], a[1], kk), ...maoGuv(1, b[0], b[1], kk) }; }
// trajeto de um objeto carregado: [t, ponto] em sequência (ease entre as chaves)
function trajeto(ch, t) { if (t <= ch[0][0]) return ch[0][1].clone(); for (let i = 0; i < ch.length - 1; i++) if (t < ch[i + 1][0]) return ch[i][1].clone().lerp(ch[i + 1][1], ease(t, ch[i][0], ch[i + 1][0])); return ch[ch.length - 1][1].clone(); }
// CARREGAR (regras 16/102): k pega o objeto obj no apoio (tPega), leva pelo trajeto e solta (tSolta); as mãos alcançam antes (0,35 s) e voltam depois (0,35 s)
const _ramoCarga = {};
function carrega(k, obj, nome, ch, tPega, tSolta, w, t, ex, L, gripDy = 0) {
  const P = trajeto(ch, t), grip = P.clone().add(V3(0, gripDy, 0)), kk = t < tPega ? ease(t, tPega - 0.3, tPega) : t < tSolta ? 1 : 1 - ease(t, tSolta, tSolta + 0.38);
  // o RAMO do cotovelo de cada mão fica FIXO durante a carga (o da pega, cotovelo para baixo): nunca troca de lado no meio (regra 48)
  const id = _cena + k + nome; if (!_ramoCarga[id]) { const G0 = trajeto(ch, tPega).add(V3(0, gripDy, 0)), Rr = camR(), a = noDesenho(k, G0.clone().addScaledVector(Rr, -w)), b = noDesenho(k, G0.clone().addScaledVector(Rr, w));
    _ramoCarga[id] = [ramoDentro(-1, a[0], a[1]), ramoDentro(1, b[0], b[1])]; }
  const [rE, rD] = _ramoCarga[id];
  const pose = kk > 0.001 ? (() => { const Rr = camR(), a = noDesenho(k, grip.clone().addScaledVector(Rr, -w)), b = noDesenho(k, grip.clone().addScaledVector(Rr, w)); return { ...maoGuv(-1, a[0], a[1], kk, rE), ...maoGuv(1, b[0], b[1], kk, rD) }; })() : { ...SOLTO };
  return { P, grip, pose, naMao: t >= tPega && t < tSolta, tocando: kk > 0.98, kk }; }
// labaredas num MONTE desencontrado sobre o altar (duas fileiras e alturas diferentes: nunca fila reta, regra 35); f = tamanho; y0 = base
const CH_POS = [[-0.62, 0.12, 0.9, 0.0], [-0.31, -0.14, 1.25, 0.1], [0.02, 0.1, 1.08, 0.0], [0.33, -0.1, 1.3, 0.13], [0.63, 0.06, 0.95, 0.04], [-0.44, 0.3, 0.55, 0.2], [0.2, 0.33, 0.78, 0.09], [0.47, 0.22, 0.66, 0.17], [-0.15, -0.26, 1.45, 0.0], [0.47, -0.3, 1.1, 0.06], [-0.68, -0.24, 1.0, 0.09]];   // x, z, tamanho, altura da base (desencontrada)
let _fogoK = 0;
function fogoAltar(t, f, y0 = TOPO, frenteK = 1) { if (f <= 0.01) return; _fogoK = f; CHAMAS.forEach((m, i) => { const [u, dz, s0, dy] = CH_POS[i], fk = (Math.abs(u) < 0.45 && dz > 0) ? Math.max(0.12, frenteK) : 1; m.visible = true; m.position.set(EAX + u, y0 - 0.06 + dy, EAZ + dz); m.rotation.set(0, yawDe(m), 0);
  const s = s0 * f * fk, w = 1 + Math.sin(t * 4.2 + i * 1.9) * 0.08; m.scale.set(s * (2 - w) * 0.8, s * w, 1); m.rotateZ(Math.sin(t * 2.6 + i) * 0.07); });
  BRASA.visible = true; BRASA.position.copy(atras(V3(EAX, y0 + 0.5, EAZ), 0.5)); BRASA.scale.setScalar(2.6 * Math.min(1.2, f)); BRASA.quaternion.copy(cam.quaternion); BRASA.material.opacity = 0.32 * Math.min(1, f); }
// a COLUNA de fogo: desce de FORA do quadro (base de 40 m até o topo do altar), contínua até a luz no chão (regras 28/103); op em rampa (sem clarão: regra 15)
function coluna(desce, op, larg = 1.05, base0 = TOPO) { const alto = 40, base = lerp(alto, base0, desce);
  COLUNA.visible = op > 0.01; COLUNA.position.set(EAX, base, EAZ); COLUNA.scale.set(larg, alto + 30 - base, 1); COLUNA.rotation.set(0, yawDe(COLUNA), 0); COLUNA.material.opacity = 0.95 * op;
  LUZCHAO.visible = op > 0.01; LUZCHAO.position.set(EAX, 0.03, EAZ); LUZCHAO.scale.set(3.6 * desce, 2.6 * desce, 1); LUZCHAO.material.opacity = 0.32 * op * desce; }
function vapor(t, t0, t1, f = 1, raio = 1.1) { VAPOR.forEach((m, i) => { const k = ((t - t0) * 0.8 + rnd(i)) % 1, a = (i / VAPOR.length) * Math.PI * 2; m.visible = true;
  m.position.set(EAX + Math.cos(a) * 1.55 * raio, 0.08 + k * 1.2, EAZ + Math.sin(a) * 1.05 * raio); m.scale.setScalar(0.4 + k * 0.7); m.quaternion.copy(cam.quaternion);
  m.material.opacity = f * 0.8 * Math.sin(Math.PI * k) * Math.min(1, (t - t0) * 4) * (1 - ease(t, t1 - 0.4, t1)); _parts.push(['vapor', m]); }); }
function folha(x0, x1, y, z, t0, t1, t) { const k = clamp((t - t0) / (t1 - t0)); if (k <= 0 || k >= 1) return; FOLHA_S.visible = true; FOLHA_S.position.set(lerp(x0, x1, k), y + 0.05 * Math.abs(Math.sin(k * 9)), z); FOLHA_S.quaternion.copy(cam.quaternion); FOLHA_S.rotateZ(-t * 4); }

// o estado do ALTAR de Elias no tempo (pedras, lenha, oferta, água, queima)
const POUR = [56.30, 56.95, 57.60];   // três derramadas iguais: sobe 0,2 s, jato 0,35 s, volta 0,2 s
const jato = (t, a) => clamp((t - a - 0.18) / 0.06) * (1 - clamp((t - a - 0.53) / 0.06));
const inclinaJ = (t, a) => ease(t, a, a + 0.2) * (1 - ease(t, a + 0.55, a + 0.75));
const despejado = t => POUR.reduce((s, a) => s + ease(t, a + 0.2, a + 0.55), 0);   // 0..3
const nivelAgua = t => t < 70.9 ? 0.22 * despejado(t) + 0.34 * ease(t, 58.0, 59.9) : 1 - ease(t, 70.9, 71.8);
const Q = { of: [67.12, 67.4], le: [68.3, 68.85], pe: [69.1, 69.75], po: [69.85, 70.4] };
const queima = t => Object.fromEntries(Object.entries(Q).map(([k, [a, b]]) => [k, ease(t, a, b)]));
function altarE(t) {
  ALTAR.visible = true; const q = queima(t), molha = Math.min(1, despejado(t) / 3), seco = ease(t, 71.8, 73.0);
  PEDRAS.forEach((m, i) => { const S = SLOT(i); m.visible = true; m.scale.setScalar(1); m.position.copy(S); m.rotation.set(0, 0, 0);
    if (t < 52.4 && NO_MONTE[i]) { const [P, ry] = NO_MONTE[i]; m.position.copy(P).sub(ALTAR.position); m.rotation.set(0, ry, 0); }   // no entulho até a reconstrução (a cena 22 as leva pela mão)
    if (q.pe > 0) { const k = clamp(q.pe * 1.35 - (i < 4 ? 0.35 : i < 8 ? 0.17 : 0)), sc = Math.max(0.01, 1 - k); m.visible = sc > 0.04; m.scale.setScalar(sc); m.position.y = S.y * (1 - 0.85 * k); } });
  PEDRA_COR.forEach(([mt, base], i) => { mt.color.copy(base); if (molha > 0) mt.color.lerp(_c1.set('#6a7a8e'), molha * 0.55 * (1 - seco)); if (q.pe > 0) mt.color.lerp(_c1.set('#4a4442'), q.pe); });
  VALETA.material.color.set(mixc('#5a4430', '#3e3a40', Math.min(1, nivelAgua(t)) * (1 - seco)));
  setAgua(t >= 55.9 ? nivelAgua(t) : 0);
  QUEIMADO.visible = t >= 69.4; QUEIMADO.scale.set(1.15 * ease(t, 69.4, 70.0), 1, 0.75 * ease(t, 69.4, 70.0));
  CINZA.visible = q.pe > 0.3; CINZA.scale.set(ease(q.pe, 0.3, 1), 0.3 + 0.7 * (1 - q.po), ease(q.pe, 0.3, 1));
  BRASAS.forEach((m, i) => { m.visible = t > 69.9 && t < 84.2; m.position.y = 0.08 + 0.05 * rnd(i); m.scale.setScalar(0.7 + 0.3 * Math.sin(t * 3 + i * 1.7)); });
  MONTES.forEach(G => G.visible = t < 53.5); APOIOS.forEach(G => G.visible = t < 55.4); DEGRAU.visible = true;
  // a lenha e a oferta: no apoio (50 – 53,6 / 54,55), no altar depois; queimam na palavra
  LENHA.visible = q.le < 1; OFERTA.visible = q.of < 1;
  if (t < 53.75) { LENHA.position.set(EAX - APOIO_X, APOIO_Y, EAZ + APOIO_Z); } else LENHA.position.set(EAX, TOPO, EAZ);
  if (t < 54.75) { OFERTA.position.set(EAX + APOIO_X, APOIO_Y, EAZ + APOIO_Z); } else OFERTA.position.set(EAX - 0.26, TOPO + 0.24, EAZ);
  LENHA.rotation.set(0, 0, 0); OFERTA.rotation.set(0, 0, 0);
  LENHA.userData.toras.forEach(m => { m.material.color.set(m.material.userData.c0 || (m.material.userData.c0 = '#' + m.material.color.getHexString())); if (q.le > 0) m.material.color.lerp(_c1.set('#2a1e1a'), q.le); });
  LENHA.scale.set(1 - 0.55 * q.le, 1 - 0.6 * q.le, 1 - 0.4 * q.le);
  { const k = ease(t, 66.85, 67.2), c = mixc('#8a5a34', '#3a302c', k), c2 = mixc('#e8dcc0', '#4a403a', k); OFERTA.children.forEach(m => m.material && m.material.color && m.material.color.set(m.userData.mancha ? c2 : c)); } OFERTA.scale.set(Math.max(0.05, 1 - 0.95 * q.of), Math.max(0.05, 1 - 0.95 * q.of), Math.max(0.05, 1 - 0.95 * q.of));   // [rev] escurece em "come" e vira cinza NA palavra "sacrifício"
  return { molha, q }; }
const altarBaal = () => { ALT_B.visible = true; };

// o povo prostrado (cena 31): ajoelha (contínuo, solas à mostra), curva-se (lean + aceno), as mãos vão ao chão; em "o Senhor é Deus" ergue o tronco com as mãos no peito
function prostra(t, sg = 1, atraso = 0) { const aj = ease(t, 74.75 + atraso, 75.3 + atraso), desce = ease(t, 75.2 + atraso, 75.75 + atraso), sobe = ease(t, 76.35 + atraso, 76.75 + atraso), curva = desce * (1 - sobe);
  return { e: sobe > 0.4 ? 'assombro' : curva > 0.4 ? 'reverente' : 'choque', blink: false, look: 0, ergue: 0.55 * sobe, ajoelhado: aj, solas: true, lean: 8 * sg * curva, aceno: 70 * curva, acenoCabelo: 70 * curva,
    maosChao: curva > 0.001 ? desce * (1 - sobe) : 0, maosChaoY: 772, ...(sobe > 0 ? gesto(PEITO_2, clamp((t - 76.35 - atraso) / 0.28)) : SOLTO) }; }

// o povo e os profetas ao fundo, nos lugares fixos (os profetas de joelhos, exaustos, depois da cena 20)
const profExaustos = (L, n = 28, dx = 0, dz = 0) => profFundo(L, i => ({ e: 'abatido', look: (rnd(i) - 0.5) * 0.6, ajoelhado: 1, solas: true, lean: (rnd(i * 3) - 0.5) * 8 }), n, dz, () => 0, dx);
const profEmPeCansados = (L, n = 28, dx = 0, dz = 0) => profFundo(L, i => ({ e: 'abatido', look: (rnd(i) - 0.5) * 0.6, bob: -0.012 }), n, dz, () => 0, dx);

// o homem na pedra alta (0,8 m) segura o JARRO 3D com as duas mãos e o inclina nas três derramadas; o FIO desce na vertical do bico até a oferta
function jarroNaMao(t, L) { const inc = POUR.reduce((s2, a) => Math.max(s2, inclinaJ(t, a)), 0), jt = POUR.reduce((s2, a) => Math.max(s2, jato(t, a)), 0);
  // [rev 2] o homem, num penedo AO LADO do altar, segura o jarro pelo gargalo com a mão DIREITA (o braço baixo, cotovelo para baixo; a outra mão solta):
  //   o jarro fica na profundidade da oferta e gira em volta da mão; o bico passa sobre o pano e o fio desce na vertical
  poe('povoA', DEG.x, DEG.z, DEG_Y);
  const H0 = poseCartao('povoA', 560, 505), G = noRaio(H0, prof(V3(H0.x, H0.y, EAZ + 0.05))), Rr = camR();   // no raio da câmera que passa pela mão, na profundidade da oferta
  JARRO.visible = true; JARRO.quaternion.setFromEuler(new THREE.Euler(0, Math.atan2(-Rr.z, Rr.x), 0)); JARRO.rotateZ(-1.9 * inc);
  const off = V3(0, 0.12, 0).applyQuaternion(JARRO.quaternion); JARRO.position.copy(G).sub(off); JARRO.updateMatrixWorld();
  const [u, v] = noDesenho('povoA', G);
  pessoa('povoA', DEG.x, DEG.z, { e: 'serenoN', blink: false, look: 0.5, ...SOLTO, ...ikBaixo(1, u, v) }, L, DEG_Y);
  _segura.push({ nome: 'jarro', dono: 'povoA', P: G.clone(), mao: 1 }); _soltos.push({ obj: JARRO, nome: 'jarro', estado: 'mao' });
  const bico = V3(0, 0.175, 0).applyMatrix4(JARRO.matrixWorld), dxo = (bico.x - OFERTA.position.x) / 0.42, IMPY = Math.abs(dxo) < 1 ? OFERTA.position.y + 0.12 + 0.12 * Math.sqrt(1 - dxo * dxo) : TOPO + 0.2;   // o fio termina NO pano da oferta
  if (jt > 0.02) { const h = bico.y - IMPY; FIO.visible = true; FIO.position.set(bico.x, IMPY + h / 2, bico.z); FIO.scale.set(jt, h, jt); FIO.rotation.set(0, 0, 0); _jato = { A: bico, B: V3(bico.x, IMPY, bico.z) }; }
  // o respingo: gotinhas que pulam POUCO e caem sobre o pano; depois a água ESCORRE em filetes pela face das pedras, de cima até a vala (colunas fixas abaixo do ponto do fio)
  GOTAS.forEach((m, i) => { if (i < 6) { if (jt > 0.2) { const ph = (t * 3.2 + i / 6) % 1, a = (i / 6 - 0.5) * 2.4; m.visible = true; m.position.set(bico.x + Math.sin(a) * 0.16 * ph, IMPY + 0.06 * Math.sin(Math.PI * ph), bico.z + Math.cos(a) * 0.08 * ph); } return; }
    if (despejado(t) > 0.05) { const col = (i - 6) % 4, k = (t * 1.1 + rnd(i * 7.3)) % 1; m.visible = true; m.position.set(bico.x - 0.12 + col * 0.09, TOPO * (1 - k), EAZ + PD_ / 2 + 0.03); } }); }

// [rev · regras 68/126] nos closes do encontro, nada do cenário de altar fica cortado na borda (altar, entulho, pedras de apoio, lenha e oferta)
function limpaBordas(tambemBaal) { ALTAR.visible = false; DEGRAU.visible = false; APOIOS.forEach(G => G.visible = false); MONTES.forEach(G => G.visible = false); LENHA.visible = false; OFERTA.visible = false; if (tambemBaal) ALT_B.visible = false; }


// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) c.m.visible = false;
  for (const k in _pose) delete _pose[k]; for (const k in _maos) delete _maos[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => { m.visible = false; m.userData.dono = null; }); _gi[tp] = 0; }
  FIG.forEach(f => { f.m.visible = false; f.mov = null; }); _fi = 0;
  CHAMAS.forEach(m => m.visible = false); VAPOR.forEach(m => m.visible = false); GOTAS.forEach(m => m.visible = false); POEIRA.forEach(m => m.visible = false); _pi = 0;
  COLUNA.visible = false; BRASA.visible = false; LUZCHAO.visible = false; FOLHA_S.visible = false; BOIS.forEach(b => b.visible = false); _fogoK = 0; JARRO.visible = false; FIO.visible = false;
  NUVENS.forEach(n => n.visible = true); CENARIO.forEach(c => c.g.visible = true);
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _partida = null; _dirKey = null; _falam = []; _inteiros = []; _margem = [];
  _segura = []; _percurso = null; _luzPts = []; _toques = []; _dar = null; _juntas = {}; _fora = true; _pega = null; _soltos = []; _jato = null; _doze = false; _fogoPlano = false; _figAj = false; _grupoAlvo = 0;
  _parts.push(...POEIRA.map(m => ['poeira', m]), ...GOTAS.map(m => ['gota', m]), ['folha', FOLHA_S]);
  altarE(t); altarBaal();
  let L = ambiente(AMB.dia);
  const xs = k => { const P = cards[k].m.position; return proj(P.x, P.y + 0.9, P.z)[0]; };

  if (t < 2.20) {
    // ——— 01 · "então, Acabe juntou geral": o rei no alto do monte chama com uma mão (palma acenando para si); o povo vem chegando dos dois lados (câmera fixa) ———
    _cena = '01 Acabe junta'; _foco = ['acabe']; _alt = 0.30;
    camAt([1.5, 1.5, 6.4], [1.45, 1.15, -2], 40);
    const ch = ease(t, 0.3, 0.65), w = 0.5 + 0.5 * Math.sin(Math.max(0, t - 0.65) * 7);
    const pA = ch < 1 ? baixoDe({ ...SOLTO, ...ikRamo(1, 462, 508, CHAMA_R), concha: 'd' }, ch) : { ...SOLTO, ...ikRamo(1, lerp(462, 425, w), lerp(508, 522, w), CHAMA_R), concha: 'd' };   // "venham": a palma PARA CIMA puxando para si, à frente do peito (nunca na cintura)
    pessoa('acabe', 1.45, 0.4, { e: 'chama', blink: B(t, 2), look: 0, ...pA }, L);
    for (let i = 0; i < 10; i++) { const s = i % 2 ? 1 : -1, z = -1.5 - Math.floor(i / 2) * 0.75, x0 = 1.45 + s * (1.05 + Math.floor(i / 2) * 0.18), x1 = 1.45 + s * (0.55 + Math.floor(i / 2) * 0.17);
      const mov = tt => [lerp(x0, x1, clamp((tt - i * 0.06) / 1.6)), z], [x, zz] = mov(t), anda = t - i * 0.06 < 1.6;
      fig(POVO_D[i % 8], { e: 'serenoN', blink: false, look: -s * 0.6, ...(anda ? passo(t, 7, i) : {}) }, x, zz, L, 0, 'chega' + i, mov); }
    for (let i = 0; i < 8; i++) fig(POVO_D[(i + 3) % 8], { e: 'serenoN', blink: false, look: (rnd(i) - 0.5) }, 1.45 + (i - 3.5) * 0.62, -5.6 - (i % 2) * 0.5, L, 0, 'fundo' + i);
  } else if (t < 4.65) {
    // ——— 02 · "no monte Carmelo, tipo um evento mesmo": de cima, o topo do monte (a encosta desce até o vale e o mar) com a multidão reunida ———
    _cena = '02 monte Carmelo';
    camMove(t, 2.20, 4.65, [6.4, 7.2, 15.5], [5.6, 6.3, 13.2], [-0.1, -1.0, -3.0], [-0.1, -0.5, -3.0], 44);
    povoFundo(L, i => ({ e: 'serenoN', look: (rnd(i) - 0.5) }), 24, 0.6, 1.0); profFundo(L, i => ({ e: 'serenoN', look: (rnd(i) - 0.5) }), 28, 1.2, () => 0, -0.6);
    pessoa('acabe', 1.45, 0.4, { e: 'serenoN', blink: B(t, 2), look: 0 }, L);
  } else if (t < 6.50) {
    // ——— 03 · "e Elias chega no meio do povo": câmera FIXA; Elias atravessa o quadro entre o povo e para no meio em "povo" ———
    _cena = '03 Elias chega'; _foco = ['elias']; _alt = 0.25; _dirKey = 'chega';
    camAt([0.9, 1.45, 7.6], [0.9, 1.0, 0], 40);
    const k = clamp((t - 4.75) / 1.2), x = lerp(0.0, 1.45, k), anda = t > 4.75 && t < 5.95;
    pessoa('elias', x, 0.6, { e: 'serenoN', blink: B(t, 1), look: anda ? 0.6 : lerp(0.6, 0, ease(t, 6.0, 6.35)), ...(anda ? passo(t, 7.5) : {}) }, L);
    _partida = { elias: xs('elias') };
    for (const [x0, z0, i] of [[-1.9, -0.9, 0], [-1.15, -1.7, 1], [-0.3, -2.2, 2], [0.6, -1.9, 3], [1.35, -1.2, 4], [1.95, -0.4, 5], [-2.3, -2.6, 6], [2.4, -2.5, 7], [0.1, -3.4, 0], [-1.2, -3.6, 3], [1.3, -3.5, 5]])
      fig(POVO_D[i], { e: 'serenoN', blink: false, look: clamp((x - x0 - 1.3) * 0.8, -1, 1) }, x0 + 1.3, z0, L, 0, 'roda' + x0);
  } else if (t < 9.60) {
    // ——— 04 · "e solta: 'até quando vocês vão ficar em cima do muro?'": Elias, perto, fala sério (sem raiva: regra 39); as palmas para cima balançam como uma balança ———
    _cena = '04 em cima do muro'; _foco = ['elias']; _alt = 0.40; _falam = ['elias'];
    camMove(t, 6.50, 9.60, [1.35, 1.5, 3.8], [1.35, 1.5, 3.45], [1.35, 1.25, 0], [1.35, 1.25, 0], 40);
    const ab = ease(t, 6.65, 7.1), fecha = ease(t, 9.1, 9.5), amp = ease(t, 7.75, 8.0) * (1 - ease(t, 8.95, 9.1)), s = amp * Math.sin((t - 7.75) * 8.5);
    const pose = fecha > 0 ? baixoDe(BALANCA(0), 1 - fecha) : ab < 1 ? baixoDe(BALANCA(0), ab) : BALANCA(s);
    limpaBordas(true);
    pessoa('elias', 1.35, 0.6, { e: fala(t, 7.2, 9.05, 'falaSerio', 'serenoN'), blink: false, look: 0, ...pose }, L);
  } else if (t < 13.80) {
    // ——— 05 · "se o Senhor é Deus, vai; se é Baal, vai também": em "Senhor" aponta para o céu (o rosto sobe); em "Baal" aponta para os profetas, à direita ———
    _cena = '05 Senhor ou Baal'; _foco = ['elias']; _alt = 0.30; _falam = ['elias'];
    camAt([1.95, 1.45, 6.4], [1.95, 1.15, 0], 44);
    const up = ease(t, 9.72, 10.05), dn = ease(t, 11.25, 11.6), la = ease(t, 11.85, 12.2), dn2 = ease(t, 13.15, 13.55);
    const pose = la > 0 ? ergueFora(LONGE_D, la * (1 - dn2)) : ergueFora(CEU_D, up * (1 - dn));
    limpaBordas(false);
    pessoa('elias', 1.35, 0.6, { e: fala(t, 9.76, 13.3, 'falaSerio', 'serenoN'), blink: false, look: la > 0.5 ? 0.8 : 0.2, ergue: 0.7 * up * (1 - dn), ...pose }, L);
    profFundo(L, () => ({ e: 'serenoN', look: -0.6 }), 21, 1.2, () => 0, 0.9);
  } else if (t < 18.70) {
    // ——— 06 · "e ficou um silêncio pesado, ninguém respondeu nada": três do povo; se olham sem graça e baixam os olhos; uma folha seca passa na frente ———
    _cena = '06 silêncio'; _foco = ['povoA', 'povoB', 'povoC']; _alt = 0.25;
    camMove(t, 13.80, 18.70, [-4.3, 1.45, 5.45], [-4.3, 1.45, 5.25], [-4.3, 1.05, -2], [-4.3, 1.05, -2], 40);
    const o1 = ease(t, 14.3, 14.7), o2 = ease(t, 15.9, 16.3), baixa = ease(t, 16.55, 16.95);
    pessoa('povoA', -5.05, -0.95, { ...troca(t, 16.6, 'perplexo', 'abatido'), look: lerp(0.6 * o1, -0.2, o2) * (1 - baixa), bob: -0.008 * baixa, ...gesto(PEITO_2, clamp((t - 14.9) / 0.28)) }, L);
    limpaBordas(false);
    pessoa('povoB', -4.3, -1.25, { ...troca(t, 16.7, 'perplexo', 'abatido'), look: lerp(-0.5 * o1, 0.5, o2) * (1 - baixa), bob: -0.01 * baixa }, L);
    pessoa('povoC', -3.55, -0.95, { ...troca(t, 16.65, 'perplexo', 'abatido'), look: lerp(-0.6 * o1, 0.3, o2) * (1 - baixa), bob: -0.008 * baixa }, L);
    povoFundo(L, i => ({ e: 'perplexo', look: (rnd(i) - 0.5) * 1.2 }), 18, -0.4, 0.6);
    folha(-5.9, -2.6, 0.1, -0.2, 14.0, 17.4, t);
  } else if (t < 20.45) {
    // ——— 07 · "ele manda a proposta na lata:": Elias de 3/4, sorriso confiante, ergue o indicador (a proposta) ———
    _cena = '07 proposta'; _foco = ['elias']; _alt = 0.40; _falam = ['elias'];
    camMove(t, 18.70, 20.45, [1.9, 1.5, 3.7], [1.8, 1.5, 3.45], [1.3, 1.27, 0], [1.3, 1.27, 0], 38);
    pessoa('elias', 1.35, 0.6, { e: fala(t, 18.8, 20.2, 'falaAlegre', 'alegre'), blink: false, look: -0.2, ...ergueFora(DEDO_UP, clamp((t - 18.85) / 0.4)) }, L);
    limpaBordas(true);
  } else if (t < 21.55) {
    // ——— 08 · "dois novilhos,": os dois novilhos vivos, lado a lado ———
    _cena = '08 dois novilhos'; BOIS.forEach(b => b.visible = true);
    camAt([8.85, 1.7, 13.0], [8.85, 0.7, 3.6], 44);
    BOIS.forEach((b, i) => { b.rotation.z = 0.02 * Math.sin(t * 3 + i); });
    _obj = ['novilhos', BOIS]; _objMin = 0.10; _inteiros.push(['novilhos', BOIS]);
  } else if (t < 22.90) {
    // ——— 09 · "ninguém acende fogo,": os dois altares (o de Baal montado e frio; o de Elias quebrado); Elias entre eles: as palmas à frente do peito ("não") e balança a cabeça ———
    _cena = '09 sem fogo';
    camMove(t, 21.55, 22.90, [0.1, 2.1, 10.2], [0.1, 2.1, 9.9], [0.1, 0.5, -1.0], [0.1, 0.5, -1.0], 56);
    folha(-0.6, 2.0, 0.08, 0.9, 21.6, 22.85, t);
    _obj = ['altares', [ALT_B, ...PEDRAS.slice(0, 4)]]; _objMin = 0.10; _inteiros.push(['altar de Baal', [ALT_B]], ['altar de Elias', PEDRAS.slice(0, 4)]);
  } else if (t < 24.40) {
    // ——— 10 · "cada lado chama seu deus": Elias estende a palma (para cima) para o chefe dos profetas; ele ergue os braços e clama (olhos de choque, boca em "O": regra 36) ———
    _cena = '10 cada lado'; _foco = ['elias', 'baal1']; _alt = 0.30;
    camMove(t, 22.90, 24.40, [2.15, 1.5, 7.3], [2.15, 1.5, 7.0], [2.15, 1.05, 0], [2.15, 1.05, 0], 40);
    const tu = ease(t, 22.95, 23.3), ch = ease(t, 23.3, 23.7);
    pessoa('elias', 1.3, 0.55, { e: 'serenoN', blink: B(t, 1), look: 0.7, ...ergueFora(MAIS_D, tu) }, L);
    pessoa('baal1', 2.95, 0.45, { e: ch > 0.4 ? 'gritaChoque' : 'serenoN', blink: false, look: -0.3, ergue: 0.6 * ch, ...baixoDe(BRACOS_CEU, ch) }, L);
    profFundo(L, () => ({ e: 'serenoN', look: -0.6 }), 14, 2.4, () => 0, 0.7);
  } else if (t < 26.80) {
    // ——— 11 · "e quem responder com fogo é o real": Elias de perto; em "fogo" aponta para o céu (o rosto sobe); em "real" baixa o braço e assente ———
    _cena = '11 com fogo'; _foco = ['elias']; _alt = 0.40; _falam = ['elias'];
    camMove(t, 24.40, 26.80, [1.05, 1.4, 4.1], [1.05, 1.4, 3.9], [1.4, 1.35, 0], [1.4, 1.38, 0], 40);
    const up = ease(t, 24.85, 25.25), dn = ease(t, 25.85, 26.2);
    pessoa('elias', 1.35, 0.6, { e: fala(t, 24.48, 26.4, 'falaSerio', 'serenoN'), blink: false, look: 0.1, ergue: 0.7 * up * (1 - dn), aceno: t > 26.1 && t < 26.6 ? 12 * Math.sin(Math.PI * (t - 26.1) / 0.5) : 0, ...ergueFora(CEU_D, up * (1 - dn)) }, L);
    limpaBordas(true);
  } else if (t < 31.30) {
    // ——— 12 · "e o povo, meio sem coragem, só fala 'tá, faz sentido'": os três do povo (e o povo atrás); dão de ombros, se olham; em "tá, faz sentido" assentem ———
    _cena = '12 faz sentido'; _foco = ['povoA', 'povoB', 'povoC']; _alt = 0.25; _falam = ['povoA'];
    camMove(t, 26.80, 31.30, [-3.6, 1.5, 5.7], [-3.75, 1.5, 5.3], [-4.3, 1.05, -2], [-4.3, 1.05, -2], 40);
    const om = ease(t, 27.85, 28.25) * (1 - ease(t, 28.9, 29.3)), nod = (a) => t > a && t < a + 0.55 ? 11 * Math.sin(Math.PI * (t - a) / 0.55) : 0;
    pessoa('povoA', -5.05, -0.95, { e: fala(t, 28.88, 30.7, 'falaMedo', 'medo'), blink: false, look: 0.3, aceno: nod(29.75) + nod(30.35), ...baixoDe(PERGUNTA, om) }, L);
    limpaBordas(false);
    pessoa('povoB', -4.3, -1.25, { e: 'perplexo', blink: B(t, 5), look: lerp(-0.5, 0.2, ease(t, 28.6, 29.0)), aceno: nod(30.45) }, L);
    pessoa('povoC', -3.55, -0.95, { e: 'perplexo', blink: B(t, 6), look: -0.5, aceno: nod(30.55) }, L);
    povoFundo(L, i => ({ e: 'perplexo', look: (rnd(i) - 0.5) * 1.2 }), 18, -0.4, 0.6);
  } else if (t < 34.90) {
    // ——— 13 · "aí os 450 profetas de Baal começam cedo": a multidão de profetas em volta do altar de Baal, de manhã cedo; em "começam" o chefe ergue os braços e todos clamam e pulam ———
    _cena = '13 profetas'; _foco = ['baal1']; _alt = 0.25;
    L = quente(0.3);
    camMove(t, 31.30, 34.90, [1.9, 2.6, 6.6], [2.6, 1.9, 4.7], [3.0, 0.9, -2.2], [3.0, 1.05, -1.8], 44);
    const ch = ease(t, 33.55, 33.95);
    pessoa('baal1', 2.6, -0.3, { e: ch > 0.3 ? 'gritaChoque' : 'serenoN', blink: false, look: 0, ergue: 0.5 * ch, ...baixoDe(BRACOS_CEU, ch) }, L);
    profFundo(L, i => (ch > 0 && i < 14 ? { ...pulaGrita(t, i, ch) } : { e: 'serenoN', look: (rnd(i) - 0.5) }), 28, 0.4, i => i < 14 ? pulo(t, i, 0.12 * ch) : 0, -0.4);
    for (const [x0, z0, i] of [[1.3, -1.0, 0], [4.6, -0.9, 1], [5.3, -2.0, 2], [1.0, -2.4, 3]]) fig(PROF_D[i + 4], { ...(ch > 0 ? pulaGrita(t, i + 3, ch) : { e: 'serenoN', look: 0.3 }), blink: false }, x0, z0, L, pulo(t, i + 3, 0.15 * ch), 'lado' + i);
  } else if (t < 35.80) {
    // ——— 14 · "gritam,": o chefe de perto, clamando de braços erguidos (olhos de choque e boca em "O", nunca sorriso: regra 36), os outros pulando atrás ———
    _cena = '14 gritam'; _foco = ['baal1']; _alt = 0.40;
    L = quente(0.3);
    camMove(t, 34.90, 35.80, [2.75, 1.55, 3.3], [2.75, 1.55, 3.15], [2.6, 1.45, -1], [2.6, 1.45, -1], 40);
    pessoa('baal1', 2.6, -0.3, { blink: false, ...pulaGrita(t, 0, 0.8), ergue: 0.5 }, L, pulo(t, 0, 0.06));
    profFundo(L, i => pulaGrita(t, i), 28, 0.4, i => pulo(t, i, 0.18), -0.4);
  } else if (t < 37.55) {
    // ——— 15 · "dançam, entram em transe,": câmera FIXA e alta; os profetas giram em roda em volta do altar, pulando; em "transe" a roda fica lenta e eles balançam, tontos ———
    _cena = '15 dançam e transe';
    L = quente(0.35);
    camAt([BAX, 3.1, BAZ + 6.3], [BAX, 0.95, BAZ - 0.5], 58);
    const tr = ease(t, 36.3, 36.75), fase = (Math.min(t, 36.55) - 35.8) * 0.75;
    const ang = i => i / 5 * Math.PI * 2 - 0.3 + fase, bal = i => Math.sin((t - 35.8) * 2.4 + i * 0.9);
    const poseD = (i) => { const pg = pulaGrita(t, i, 1 - tr); const sw = { armL: 0.85 + 0.2 * bal(i), bendL: 0.5, armR: 0.85 - 0.2 * bal(i), bendR: 0.5 };
      const tx = transe(t, i); return { e: tr > 0.5 ? 'tonto' : 'gritaChoque', look: 0, armL: lerp(pg.armL, tx.armL, tr), bendL: lerp(pg.bendL, tx.bendL, tr), armR: lerp(pg.armR, tx.armR, tr), bendR: lerp(pg.bendR, tx.bendR, tr), lean: tx.lean * tr }; };
    // [rev 2] os cinco dançam num ARCO atrás e dos lados do altar (0,8 m entre eles, nunca um atrás do outro): cada um gira num pequeno círculo, pula e sacode os braços
    const ARCO = [[-1.38, -0.2], [-0.7, -0.95], [0, -1.25], [0.7, -0.95], [1.38, -0.2]];
    for (let i = 0; i < 5; i++) { const mov = tt => { const g = (Math.min(tt, 36.55) - 35.8) * 4.2 + i * 1.3; return [BAX + ARCO[i][0] + 0.07 * Math.sin(g), BAZ + ARCO[i][1] + 0.12 * Math.cos(g)]; }, [x, z] = mov(t);
      fig(i === 2 ? { ...ELENCO.baal1, id: 'b1' } : PROF_D[(i + 1) % 8], { ...poseD(i), ...(t < 36.5 ? { walk: t * 8 + i } : {}), blink: false }, x, z, L, pulo(t, i, 0.16 * (1 - tr)), 'danca' + i, mov); }
    _obj = ['altar de Baal', [ALT_B]]; _grupoAlvo = 5;
  } else if (t < 38.65) {
    // ——— 16 · "e nada…": o altar de Baal de perto: a lenha fria e a oferta coberta; uma folha seca passa; ao fundo, os profetas erguem o rosto para o céu vazio ———
    _cena = '16 e nada'; L = quente(0.35);
    camMove(t, 37.55, 38.65, [BAX + 0.3, 1.55, BAZ + 3.9], [BAX + 0.3, 1.55, BAZ + 3.65], [BAX, 0.95, BAZ - 0.6], [BAX, 0.95, BAZ - 0.6], 44);
    profFundo(L, () => ({ e: 'perplexo', look: 0, ergue: 0.8 }), 28, 1.0, () => 0, -0.4);
    folha(BAX - 1.0, BAX + 1.0, 0.95, BAZ + 0.55, 37.6, 38.6, t);
    _obj = ['altar de Baal', [ALT_B]]; _objMin = 0.10; _inteiros.push(['altar de Baal', [ALT_B]]);
  } else if (t < 41.35) {
    // ——— 17 · "e Elias ainda tira onda: 'grita mais alto'": Elias de lado, sorriso de canto (sem cara de raiva: regra 39); em "grita mais alto" a palma, PARA CIMA, sobe duas vezes ———
    _cena = '17 grita mais'; _foco = ['elias']; _alt = 0.40; _falam = ['elias'];
    L = quente(0.4);
    camMove(t, 38.65, 41.35, [1.55, 1.45, 3.6], [1.55, 1.45, 3.4], [1.8, 1.3, 0], [1.8, 1.3, 0], 40);
    limpaBordas(true);
    const ab = ease(t, 39.9, 40.3), sobe = t > 40.3 ? Math.abs(Math.sin((t - 40.3) * 6.3)) * (1 - ease(t, 40.85, 41.1)) : 0;
    const pose = ab < 1 ? ergueFora(MAIS_D, ab) : { ...SOLTO, ...ikRamo(1, 500, 505 - 40 * sobe, ramoDe(MAIS_D, 1)), concha: 'd' };
    pessoa('elias', 1.85, 0.6, { e: t < 40.3 ? 'alegre' : fala(t, 40.33, 41.25, 'falaAlegre', 'alegre'), blink: B(t, 1), look: 0.7, ...pose }, L);
  } else if (t < 44.40) {
    // ——— 18 · "vai ver tá viajando, ocupado, dormindo": outro ângulo (3/4 pela esquerda): "viajando" = aponta para longe; "ocupado" = dá de ombros; "dormindo" = a bochecha na palma, olhos fechados ———
    _cena = '18 dormindo'; _foco = ['elias']; _alt = 0.40; _falam = ['elias'];
    L = quente(0.4);
    camMove(t, 41.35, 44.40, [0.7, 1.6, 4.0], [0.75, 1.6, 3.85], [2.05, 1.3, 0], [2.05, 1.3, 0], 40);
    limpaBordas(true);
    const MAIS0 = { ...SOLTO, ...ikRamo(1, 500, 505, ramoDe(MAIS_D, 1)), concha: 'd' };
    const k1 = ease(t, 41.4, 41.8), k2 = ease(t, 42.3, 42.65), k3 = ease(t, 43.0, 43.35), k4 = ease(t, 44.05, 44.38);
    const pose = k3 > 0 ? (() => { const m = misturaPose(PERGUNTA, DORME_D, k3), bE = baixoDe(PERGUNTA, 1 - k3); return { ...m, armL: bE.armL, bendL: bE.bendL }; })() : k2 > 0 ? (() => { const bE = baixoDe(PERGUNTA, k2), m = misturaPose(LONGE_D, PERGUNTA, k2); return { ...m, armL: bE.armL, bendL: bE.bendL }; })() : misturaPose(MAIS0, LONGE_D, k1);
    const dorme = k3;
    pessoa('elias', 1.85, 0.6, { e: dorme > 0.6 ? 'sleep' : fala(t, 41.4, 43.0, 'falaAlegre', 'alegre'), blink: false, look: k1 > 0.5 && k2 < 0.5 ? 0.8 : 0, lean: 8 * dorme, ...pose }, L);
  } else if (t < 46.40) {
    // ——— 19 · "e eles ficam tão desesperados": o chefe e dois profetas, pulando mais alto, clamando com o rosto de choque e o suor (SÓ desespero: ninguém se corta) ———
    _cena = '19 desesperados'; _foco = ['baal1']; _alt = 0.30;
    L = quente(0.5);
    camMove(t, 44.40, 46.40, [BAX, 1.6, BAZ + 5.7], [BAX, 1.6, BAZ + 5.3], [BAX, 1.15, BAZ], [BAX, 1.15, BAZ], 40);
    const f = 0.75 + 0.25 * ease(t, 44.6, 45.4);
    pessoa('baal1', BAX, BAZ + 1.4, { ...pulaGrita(t * 1.3, 0, f), suor: true, blink: false, look: 0, ergue: 0.6 }, L, pulo(t * 1.25, 0, 0.14 * f));
    fig(PROF_D[1], { ...pulaGrita(t * 1.3, 2, f), suor: true, blink: false }, BAX - 1.2, BAZ + 0.6, L, pulo(t * 1.25, 2, 0.18 * f), 'd1');
    fig(PROF_D[2], { ...pulaGrita(t * 1.3, 4, f), suor: true, blink: false }, BAX + 1.25, BAZ + 0.55, L, pulo(t * 1.25, 4, 0.18 * f), 'd2');
    profFundo(L, i => pulaGrita(t * 1.2, i, f), 28, 0.6, i => pulo(t * 1.2, i, 0.2 * f), -0.4);
  } else if (t < 48.60) {
    // ——— 20 · "que começam a se cortar até sangrar": NADA de cortes: de cima (câmera alta), exaustos, eles caem de joelhos em volta do altar frio (solas à mostra), de cabeça baixa ———
    _cena = '20 exaustos'; _figAj = true; _grupoAlvo = 6;
    L = quente(0.5);
    camMove(t, 46.40, 48.60, [BAX + 0.6, 4.6, BAZ + 5.0], [BAX + 0.55, 4.65, BAZ + 4.85], [BAX, 0.3, BAZ + 0.2], [BAX, 0.3, BAZ + 0.2], 64);
    const aj = ease(t, 47.0, 47.5);
    fig({ ...ELENCO.baal1, id: 'b1' }, { e: 'abatido', blink: false, look: 0, ajoelhado: aj, solas: true, suor: true, lean: 4 * aj, bob: -0.01 }, BAX + 0.15, BAZ + 1.1, L, 0, 'b1');
    [[BAX - 0.95, BAZ + 0.7, 1], [BAX + 1.0, BAZ + 0.72, 2], [BAX - 0.6, BAZ - 0.7, 3], [BAX + 0.65, BAZ - 0.7, 5], [BAX - 1.2, BAZ - 0.05, 6], [BAX + 1.25, BAZ + 0.0, 7]].forEach(([x0, z0, i], j) => { const a2 = ease(t, 47.05 + j * 0.06, 47.55 + j * 0.06);
      fig(PROF_D[i], { e: 'abatido', blink: false, look: (j % 2 ? -0.4 : 0.4), ajoelhado: a2, solas: true, bob: -0.01 }, x0, z0, L, 0, 'ex' + j); });
  } else if (t < 50.00) {
    // ——— 21 · "quando chega a vez dele,": câmera FIXA; Elias atravessa o quadro até o seu altar quebrado (as pedras caídas em volta) ———
    _cena = '21 a vez dele'; _foco = ['elias']; _alt = 0.25; _dirKey = 'chega';
    L = quente(0.5);
    // [rev 2] Elias passa POR TRÁS do altar (atrás dos montes de entulho) e para onde vai trabalhar; o homem do povo já espera do outro lado
    camAt([EAX - 0.685, 1.62, EAZ + 5.44], [EAX - 0.685, 1.0, EAZ - 0.6], 52.2);
    const k = clamp((t - 48.65) / 1.2), x = lerp(EAX - 2.05, EAX - 0.8, k), anda = t > 48.65 && t < 49.85;
    pessoa('elias', x, EAZ - 1.3, { e: 'serenoN', blink: B(t, 1), look: anda ? 0.6 : lerp(0.6, 0.3, ease(t, 49.85, 50)), ...(anda ? { walk: t * 7.5, bob: -Math.abs(Math.sin(t * 7.5)) * 0.004 } : {}) }, L);
    pessoa('povoA', EAX + 0.6, EAZ - 1.3, { e: 'serenoN', blink: false, look: -0.4 }, L);
    _partida = { elias: xs('elias') };
  } else if (t < 52.40) {
    // ——— 22 · "Elias reconstrói o altar todo quebrado": de frente; o altar começa com DUAS fileiras; Elias e um homem do povo, atrás dele, tiram as quatro pedras
    //          de cima dos montes de entulho (duas cada um) e as assentam PELA MÃO: a fileira de cima sobe na tela ———
    _cena = '22 reconstrói'; _foco = ['elias']; _alt = 0.25;
    L = quente(0.5);
    camAt([EAX - 0.15, 1.8, EAZ + 7.6], [EAX - 0.15, 0.85, EAZ - 0.2], 40);
    for (const [k, iA, iB, s, d0, v] of [['elias', 8, 9, -1, 0, 1], ['povoA', 11, 10, 1, 0.0, 0.62]]) {   // o homem é mais rápido: a pedra de dentro dele já está no lugar quando Elias chega à vizinha (as mãos nunca se encostam)
      const T0 = 50.35 + d0, volta = k === 'povoA' ? clamp((t - (T0 + 2.0 * v)) / 0.45) : 0, x0 = k === 'povoA' ? 0.6 : 0.8, xk = EAX + s * (lerp(x0, 0.45, clamp((t - (T0 + 1.2 * v)) / (0.5 * v))) + 0.4 * volta), cz = EAZ - 1.3, anda = (k === 'elias' && t > T0 + 1.2 * v && t < T0 + 1.7 * v) || (volta > 0 && volta < 1); poe(k, xk, cz);   // o homem, depois de assentar a dele, volta para o lado
      const [MA, rA] = NO_MONTE[iA], [MB, rB] = NO_MONTE[iB], SA = SLOT(iA).add(ALTAR.position), SB = SLOT(iB).add(ALTAR.position);
      const ch = [[T0, MA], [T0 + 0.25 * v, V3(MA.x, 0.95, MA.z)], [T0 + 0.55 * v, V3(SA.x, 0.95, EAZ - 0.05)], [T0 + 0.7 * v, SA], [T0 + 1.0 * v, MB], [T0 + 1.2 * v, V3(MB.x, 0.95, MB.z + 0.2)], [T0 + 1.7 * v, V3(SB.x, 0.95, EAZ - 0.05)], [T0 + 1.9 * v, SB]];
      const r = carrega(k, null, 'pedras', ch, T0, k === 'elias' ? 99 : T0 + 1.95 * v, 0.25, t, null, L, 0.1);   // as mãos vão de pedra em pedra e ficam na última (ajeitando) até o fim do plano
      const naA = t >= T0 && t < T0 + 0.7 * v, naB = t >= T0 + 1.0 * v && t < T0 + 1.9 * v;
      if (naA) { PEDRAS[iA].position.copy(r.P).sub(ALTAR.position); PEDRAS[iA].rotation.set(0, lerp(rA, 0, ease(t, T0, T0 + 0.55 * v)), 0); }
      if (naB) { PEDRAS[iB].position.copy(r.P).sub(ALTAR.position); PEDRAS[iB].rotation.set(0, lerp(rB, 0, ease(t, T0 + 1.0 * v, T0 + 1.7 * v)), 0); }
      if (t >= T0 + 0.7 * v) { PEDRAS[iA].position.copy(SLOT(iA)); PEDRAS[iA].rotation.set(0, 0, 0); }
      if (t >= T0 + 1.9 * v) { PEDRAS[iB].position.copy(SLOT(iB)); PEDRAS[iB].rotation.set(0, 0, 0); }
      pessoa(k, xk, cz, { e: 'serenoN', blink: k === 'elias' ? B(t, 1) : false, look: s * 0.4, ...r.pose, ...(anda ? passo(t, 8) : {}) }, L);
      if (naA || naB) _segura.push({ nome: 'pedra ' + (naA ? iA : iB), dono: k, P: r.grip });
      if (k === 'elias') { const B2 = t >= T0 + 0.85 * v; _pega = { nome: 'pedra ' + (B2 ? iB : iA), naMao: B2 ? naB : naA, tocando: r.tocando, mao: meioMaos(k), grip: r.grip }; }
      _soltos.push({ obj: PEDRAS[iA], nome: 'pedra ' + iA, estado: naA ? 'mao' : 'apoio', y: t < T0 ? MONTE_Y : SA.y - PH_ / 2 });
      _soltos.push({ obj: PEDRAS[iB], nome: 'pedra ' + iB, estado: naB ? 'mao' : 'apoio', y: t < T0 + 1.0 * v ? MONTE_Y : SB.y - PH_ / 2 }); }
    _obj = ['altar', PEDRAS]; _objMin = 0.10;
  } else if (t < 53.50) {
    // ——— 23 · "com doze pedras,": de frente e perto: as DOZE pedras, quatro em cada fileira, separadas e contáveis (regra 134) ———
    _cena = '23 doze pedras'; _doze = true;
    L = quente(0.5);
    camAt([EAX - 0.25, 1.15, EAZ + 3.9], [EAX - 0.25, 0.6, EAZ], 66);
    pessoa('elias', EAX - 0.45, EAZ - 1.3, { e: 'serenoN', blink: B(t, 1), look: 0.2 }, L);
    pessoa('povoA', EAX + 0.45, EAZ - 1.3, { e: 'serenoN', blink: false, look: -0.3 }, L);
    _obj = ['doze pedras', PEDRAS]; _objMin = 0.18; _inteiros.push(['doze pedras', PEDRAS]);
  } else if (t < 55.40) {
    // ——— 24 · "arruma a lenha, põe o novilho": de 3/4 e do alto; Elias tira o feixe de lenha da pedra de apoio, anda até o meio e o assenta no altar;
    //          o homem traz a OFERTA COBERTA (pano amarrado: nada de abate, nada de sangue) e a põe sobre a lenha ———
    _cena = '24 lenha e oferta'; _foco = ['elias']; _alt = 0.25;
    L = quente(0.5);
    camAt([EAX + 0.15, 2.7, EAZ + 6.4], [EAX - 0.25, 0.75, EAZ - 0.4], 44);
    { const k = 'elias', xA = EAX - 0.82, xB = EAX - 0.22, xk = t < 54.62 ? lerp(xA, xB, clamp((t - 53.95) / 0.45)) : lerp(xB, EAX - 0.62, clamp((t - 54.62) / 0.35)), z = EAZ - 1.2, anda = (t > 53.95 && t < 54.4) || (t > 54.62 && t < 54.97); poe(k, xk, z);
      const A0 = V3(EAX - APOIO_X, APOIO_Y, EAZ + APOIO_Z), A1 = V3(EAX - APOIO_X + 0.05, 0.85, EAZ + APOIO_Z + 0.1), A2 = V3(EAX - 0.15, TOPO + 0.02, EAZ - 0.3), A3 = V3(EAX, TOPO, EAZ);
      const r = carrega(k, LENHA, 'lenha', [[53.75, A0], [53.95, A1], [54.4, A2], [54.6, A3]], 53.75, 54.6, 0.3, t, null, L, 0.04);
      if (t < 54.6) LENHA.position.copy(r.P);
      pessoa(k, xk, z, { e: 'serenoN', blink: B(t, 1), look: 0.3, ...r.pose, ...(anda ? passo(t, 8) : {}) }, L);
      if (r.naMao) _segura.push({ nome: 'lenha', dono: k, P: r.grip });
      _pega = { nome: 'lenha', naMao: r.naMao, tocando: r.tocando, mao: meioMaos(k), grip: r.grip };
      _soltos.push({ obj: LENHA, nome: 'lenha', estado: r.naMao ? 'mao' : 'apoio', y: t < 53.75 ? APOIO_Y : TOPO }); }
    { const k = 'povoA', xA = EAX + 0.82, xB = EAX - 0.06, xk = lerp(xA, xB, clamp((t - 54.85) / 0.3)), z = EAZ - 1.2, anda = t > 54.85 && t < 55.15; poe(k, xk, z);
      const B0 = V3(EAX + APOIO_X, APOIO_Y, EAZ + APOIO_Z), B1 = V3(EAX + 0.8, 0.95, EAZ + APOIO_Z + 0.1), B2 = V3(EAX + 0.1, TOPO + 0.27, EAZ - 0.3), B3 = V3(EAX - 0.26, TOPO + 0.24, EAZ);
      const r = carrega(k, OFERTA, 'oferta', [[54.75, B0], [54.9, B1], [55.15, B2], [55.32, B3]], 54.75, 55.32, 0.3, t, null, L, 0.04);
      if (t < 55.32) OFERTA.position.copy(r.P);
      pessoa(k, xk, z, { e: 'serenoN', blink: false, look: -0.3, ...r.pose, ...(anda ? passo(t, 8) : {}) }, L);
      if (r.naMao) _segura.push({ nome: 'oferta', dono: k, P: r.grip });
      _soltos.push({ obj: OFERTA, nome: 'oferta', estado: r.naMao ? 'mao' : 'apoio', y: t < 54.75 ? APOIO_Y : t < 55.32 ? APOIO_Y : TOPO + 0.24 }); }
    _obj = ['altar', [...PEDRAS, LENHA]]; _objMin = 0.10;
  } else if (t < 56.27) {
    // ——— 25a · "e manda jogarem água": Elias, à frente do altar, estende a palma PARA CIMA na direção do homem em pé na pedra alta, que já segura o jarro ———
    _cena = '25a manda'; _foco = ['elias']; _alt = 0.25;
    L = quente(0.5);
    camAt([EAX + 0.05, 1.95, EAZ + 6.6], [EAX + 0.0, 1.3, EAZ - 0.3], 54);
    const ap = ease(t, 55.42, 55.75);
    pessoa('elias', EAX + 0.7, EAZ + 1.85, { e: 'serenoN', blink: B(t, 1), look: -0.6, ergue: 0.3 * ap, ...ergueFora({ ...SOLTO, ...ikFora(-1, 95, 505), concha: 'e' }, ap) }, L);
    jarroNaMao(t, L);
    _obj = ['altar', PEDRAS]; _objMin = 0.10;
  } else if (t < 58.70) {
    // ——— 25b · "três vezes, tipo assim, encharca tudo": de perto e do alto (atrás do fio, o altar e a lenha); o homem inclina o jarro TRÊS vezes e o FIO desce
    //          na vertical do bico até a oferta (regras 98/146); as pedras escurecem e a valeta enche um pouco a cada vez ———
    _cena = '25b três vezes'; L = quente(0.5);
    camMove(t, 56.27, 58.70, [EAX - 0.8, 2.3, EAZ + 3.9], [EAX - 0.8, 2.3, EAZ + 3.75], [EAX - 0.75, 1.35, EAZ + 0.2], [EAX - 0.75, 1.35, EAZ + 0.2], 54);
    jarroNaMao(t, L);
    _obj = ['jarro', [JARRO]]; _objMin = 0.06;
  } else if (t < 60.90) {
    // ——— 26 · "a valeta vira piscina": do alto, perto; o altar pinga e a água na valeta sobe até a borda em "piscina" ———
    _cena = '26 piscina'; L = quente(0.5);
    camMove(t, 58.70, 60.90, [EAX + 0.15, 3.6, EAZ + 4.6], [EAX + 0.1, 3.5, EAZ + 4.35], [EAX - 0.4, 0.2, EAZ + 0.2], [EAX - 0.4, 0.2, EAZ + 0.2], 50);
    GOTAS.forEach((m, i) => { const k = (t * 1.2 + rnd(i * 5.1)) % 1, a = -0.25 - (i / 13) * 2.6; m.visible = true; m.position.set(EAX + Math.cos(a) * 0.9, TOPO * (1 - k), EAZ - Math.sin(a) * 0.45); });
    _obj = ['valeta', [AGUA, VALETA]]; _objMin = 0.15;
  } else if (t < 62.90) {
    // ——— 27a · "ele só faz uma oração curtinha": Elias de perto, mãos postas no peito, olhos fechados ———
    _cena = '27a oração'; _foco = ['elias']; _alt = 0.40; _ora = t > 61.3;
    L = quente(0.5);
    camMove(t, 60.90, 62.90, [EAX - 1.2, 1.45, EAZ + 4.6], [EAX - 1.3, 1.42, EAZ + 4.4], [EAX - 1.1, 1.3, EAZ + 1.3], [EAX - 1.15, 1.3, EAZ + 1.3], 40);
    const o = clamp((t - 61.0) / 0.4);
    pessoa('elias', EAX - 1.15, EAZ + 1.3, { e: o > 0.6 ? 'sereno' : 'serenoN', blink: false, look: 0, ...gesto(ORA, o), ora: o > 0.5 }, L);
  } else if (t < 64.90) {
    // ——— 27b · "pedindo pra todo mundo entender o que tá acontecendo": de longe e do alto: Elias orando diante do altar; o povo à esquerda e os profetas à direita olhando ———
    _cena = '27b todo mundo'; _foco = ['elias']; _alt = 0.15; _ora = t < 64.3;
    L = quente(0.5);
    camMove(t, 62.90, 64.90, [EAX + 0.6, 3.5, EAZ + 10.6], [EAX + 0.6, 3.4, EAZ + 10.1], [EAX + 0.6, 0.8, EAZ - 1.2], [EAX + 0.6, 0.8, EAZ - 1.2], 50);
    const er = ease(t, 64.25, 64.6);
    pessoa('elias', EAX - 1.15, EAZ + 1.3, { e: er > 0.5 ? 'serenoN' : 'sereno', blink: false, look: 0, ergue: 0.8 * er, ...ORA }, L);
    povoFundo(L, i => ({ e: 'perplexo', look: 0.5 }), 24, 0.3, 1.4); profEmPeCansados(L, 28, -0.6, 0.6);
  } else if (t < 67.40) {
    // ——— 28 · "e cai fogo do Senhor que come o sacrifício" (MOMENTO-TÍTULO): câmera baixa; Elias na frente, o altar atrás; a COLUNA de fogo desce de FORA do quadro
    //          até o altar, as labaredas sobem e a oferta escurece e some em "come" ———
    _cena = '28 cai fogo'; _foco = ['elias']; _alt = 0.40; _fogoPlano = true;
    L = quente(0.5);
    camAt([EAX - 0.72, 1.0, EAZ + 5.4], [EAX - 0.52, 1.4, EAZ], 58);
    const desce = ease(t, 65.22, 65.6), op = ease(t, 65.1, 65.5), ch = ease(t, 65.6, 66.1);
    coluna(desce, op); fogoAltar(t, 0.85 * ch, TOPO, ease(t, 67.1, 67.45));   // as chamas da frente do meio só crescem quando a oferta vira cinza ("sacrifício")
    const sus = ease(t, 65.4, 65.75);
    pessoa('elias', EAX - 1.1, EAZ + 2.1, { e: sus > 0.5 ? 'surprised' : 'serenoN', blink: false, look: 0.5 * sus, ergue: lerp(0.8, 0.4, sus), ...misturaPose(ORA, PEITO_2, sus), ora: sus < 0.5 }, mixc(L, '#ffd0a0', 0.35 * op));
    if (desce > 0.97) for (const y of [TOPO + 2.4, TOPO + 4.0]) _luzPts.push({ k: 'fogo', P: V3(EAX, y, EAZ) });
  } else if (t < 70.40) {
    // ——— 29 · "a lenha, as pedras, o pó": o altar de perto; o fogo do MESMO tamanho ou maior (regra 35); cada coisa muda na sua palavra:
    //          a lenha vira brasa, as pedras desmancham e afundam, em "pó" sobe a poeira de cinza ———
    _cena = '29 lenha pedras pó'; _fogoPlano = true;
    L = quente(0.5);
    camMove(t, 67.40, 70.40, [EAX - 0.45, 1.8, EAZ + 4.9], [EAX - 0.45, 1.8, EAZ + 4.7], [EAX - 0.45, 1.0, EAZ], [EAX - 0.45, 1.0, EAZ], 52);
    const q = queima(t), y0 = lerp(TOPO, 0.25, q.pe);
    fogoAltar(t, 0.95, y0);
    poeira(EAX, 0.2, EAZ + 0.2, 69.85, t, 1.8, 8, '#8a8480');
    _obj = ['altar', [ALTAR]]; _objMin = 0.25;
  } else if (t < 73.90) {
    // ——— 30 · "e ainda seca a água toda, como se nem tivesse molhado": a valeta do alto; a água ferve, vira vapor e some; o fogo continua no meio; a terra seca ———
    _cena = '30 seca a água'; _fogoPlano = true;
    L = quente(0.5);
    camMove(t, 70.40, 73.90, [EAX + 0.3, 3.0, EAZ + 5.0], [EAX + 0.3, 2.95, EAZ + 4.8], [EAX - 0.2, 0.55, EAZ], [EAX - 0.2, 0.55, EAZ], 54);
    const apaga = ease(t, 73.0, 73.85);
    coluna(1, 1 - apaga, 1.05, 0.25); fogoAltar(t, 1.12 * (1 - apaga) + 0.0001, 0.25);
    if (apaga > 0.3) { BRASA.visible = true; BRASA.position.copy(atras(V3(EAX, 0.3, EAZ), 0.4)); BRASA.scale.setScalar(2.0); BRASA.quaternion.copy(cam.quaternion); BRASA.material.opacity = 0.3; }
    vapor(t, 70.6, 72.6, 1, 1.0);
    _obj = ['valeta', [AGUA, VALETA]]; _objMin = 0.15;
  } else if (t < 78.50) {
    // ——— 31 · "na hora o povo se joga no chão gritando 'o Senhor é Deus!'": câmera ALTA em 3/4 (≥ 35°); o povo ajoelha (solas à mostra) e se curva com as mãos no chão;
    //          em "o Senhor é Deus" ergue o tronco, as mãos no peito, rosto de espanto alegre (sem braços para o alto: regra 36) ———
    _cena = '31 o Senhor é Deus'; _foco = ['povoA', 'povoB']; _alt = 0.25; _figAj = true;
    L = quente(0.55);
    camMove(t, 73.90, 78.50, [-3.05, 3.4, 3.95], [-3.03, 3.36, 3.85], [-3.05, 0.3, 0.35], [-3.05, 0.3, 0.35], 50);
    pessoa('povoA', -3.32, 1.3, prostra(t, 1, 0), L);
    pessoa('povoB', -2.72, 1.05, prostra(t, -1, 0.05), L);
    fig({ ...ELENCO.povoC, id: 'pc' }, prostra(t, 1, 0.1), -2.25, 0.55, L, 0, 'pc');
    [[-3.8, 0.4, 1], [-3.15, 0.2, 2], [-2.5, 0.1, 4], [-3.55, -0.45, 6], [-2.9, -0.55, 7], [-2.3, -0.6, 5], [-3.75, -1.15, 0], [-3.1, -1.25, 3], [-2.5, -1.3, 1]].forEach(([x0, z0, i], j) => fig(POVO_D[i], prostra(t, j % 2 ? -1 : 1, 0.04 * j), x0, z0, L, 0, 'pr' + j));
  } else if (t < 80.90) {
    // ——— 32 · "e Elias manda prender os profetas de Baal": Elias aponta para eles; dois homens do povo vão até os profetas, que esperam de cabeça baixa (sem cordas, sem armas) ———
    _cena = '32 prender'; _foco = ['elias', 'baal1']; _alt = 0.25;
    L = quente(0.6);
    camAt([1.45, 1.6, 8.0], [1.45, 1.0, 0], 50);
    const ap = ease(t, 78.95, 79.3) * (1 - ease(t, 79.75, 80.1));
    pessoa('elias', 0.95, 0.9, { e: 'serenoN', blink: B(t, 1), look: 0.6, ...ergueFora(LONGE_D, ap) }, L);
    pessoa('baal1', 2.8, 0.7, { e: 'abatido', blink: false, look: -0.2, bob: -0.012 }, L);
    for (const [x0, z0, i] of [[2.45, -0.55, 1], [1.2, -0.85, 2], [2.95, -1.25, 3], [1.75, -1.55, 5]]) fig(PROF_D[i], { e: 'abatido', blink: false, look: -0.2 }, x0 + 1.3, z0, L, 0, 'pp' + i);
    const k = clamp((t - 79.95) / 0.9), anda = k > 0 && k < 1;
    poe('povoA', 0, 0); poe('povoC', 0, 0);
    pessoa('povoA', lerp(0.0, 1.55, k), lerp(0.2, -0.9, k), { e: 'serenoN', blink: false, look: 0.5, ...(anda ? passo(t, 7) : {}) }, L);
    pessoa('povoC', lerp(0.1, 2.05, k), lerp(0.0, -0.3, k), { e: 'serenoN', blink: false, look: 0.5, ...(anda ? passo(t, 8, 1) : {}) }, L);
  } else if (t < 82.40) {
    // ——— 33 · "leva pro ribeiro de Quisom": o vale; o ribeiro atravessa o quadro; a fila desce pela margem (câmera fixa) ———
    _cena = '33 ribeiro de Quisom'; L = quente(0.7);
    camAt([QX, 1.6, 2.2], [QX, 1.05, QZ - 1.5], 60);   // câmera FIXA, de perfil; o ribeiro na frente e o monte (com textura) atrás
    const W3 = [[PROF_D[1], 'abatido', 0], [POVO_D[1], 'serenoN', -0.95], [PROF_D[2], 'abatido', -1.9]];
    W3.forEach(([D, e, dx], i) => { const mov = tt => [QX + 0.15 + dx + 1.5 * clamp((tt - 80.95) / 1.4), QZ - 1.5], [x, z] = mov(t);
      const sw = Math.sin(t * 7.5 + i * 1.3); fig(D, { e, blink: false, look: 0.7, walk: t * 7.5 + i * 1.3, bob: -Math.abs(sw) * 0.03, lean: 4, armL: 0.3 + 0.32 * sw, bendL: -0.3, armR: 0.3 - 0.32 * sw, bendR: -0.3 }, x, z, L, 0.03 * Math.abs(Math.sin(t * 7.5 + i * 1.3 + 1.57)), 'fila' + i, mov); });   // [rev 2] passo animado: braços balançando em oposição, balanço do corpo e leve inclinação para a frente
    _grupoAlvo = 3;
  } else if (t < 84.20) {
    // ——— 34 · "e ali eles são mortos —": NADA da morte; Elias sozinho no alto do Carmelo, sério, olhando para longe; a luz já de tarde ———
    _cena = '34 Elias sozinho'; _foco = ['elias']; _alt = 0.40;
    L = quente(0.8);
    camMove(t, 82.40, 84.20, [EAX - 1.6, 1.38, EAZ + 4.3], [EAX - 1.6, 1.38, EAZ + 4.05], [EAX - 1.6, 1.3, EAZ + 1.2], [EAX - 1.6, 1.3, EAZ + 1.2], 40);
    pessoa('elias', EAX - 1.6, EAZ + 1.35, { e: 'abatido', blink: B(t, 1), look: lerp(0.5, 0.2, ease(t, 83.4, 84.0)) }, L);
  } else {
    // ——— 35 · "e eu fico pensando como um momento pode virar o coração de uma multidão num segundo": o povo, em paz, em volta da marca queimada do altar;
    //          Elias no meio; a câmera sobe e se afasta mostrando a multidão no alto do monte ———
    _cena = '35 multidão'; _foco = t < 86.4 ? ['elias'] : []; _alt = t < 86.4 ? 0.12 : 0;
    L = quente(0.8);
    camMove(t, 84.20, DUR, [EAX - 0.4, 1.9, EAZ + 6.4], [EAX + 1.6, 9.0, EAZ + 18.5], [EAX - 0.6, 1.0, EAZ], [EAX + 0.3, 0.0, EAZ - 2.4], 42, 46);
    pessoa('elias', EAX - 1.15, EAZ + 1.3, { e: 'calmo', blink: B(t, 1), look: 0.2 }, L);
    povoFundo(L, i => ({ e: 'calmo', look: 0.4, ...(i % 3 === 0 ? PEITO_D : {}) }), 24, 1.2, 1.8); profEmPeCansados(L, 20, -0.8, 1.0);
    for (const [x0, z0, i] of [[0.55, 2.0, 1], [1.3, 2.4, 2], [-2.7, 2.3, 4], [1.95, 1.8, 6], [-3.4, 1.7, 7]]) fig(POVO_D[i], { e: 'calmo', blink: false, look: -0.3 }, x0 + EAX, z0 + EAZ, L, 0, 'mf' + i);
  }

  nuvensDoPlano();
  if (TESTE) testeQuebra(TESTE, t);
  for (const c of Object.values(cards)) if (c.m.visible) { c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld(); }
  FIG.forEach(f => { if (f.m.visible) { f.m.rotation.set(0, yawDe(f.m), 0); f.m.updateMatrixWorld(); } });
  ceu.position.copy(cam.position);
  if (_semBrilho) { for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false); COLUNA.visible = false; CHAMAS.forEach(m => m.visible = false); BRASA.visible = false; LUZCHAO.visible = false; }
  R.render(scene, cam);
}


// casos que PRECISAM falhar, um por regra (sh scratchpad/083/testes.sh)
function testeQuebra(T, t) {
  const c = s => _cena.startsWith(s);
  // gerais (da auditoria copiada da 080)
  if (T === 'cortado' && c('11')) { cards.elias.m.position.x += 1.6; cards.elias.m.updateMatrixWorld(); }
  if (T === 'citado' && c('03')) _foco = [];
  if (T === 'altZero' && c('10')) _alt = 0;
  if (T === 'piscaChave' && c('11') && _pose.elias && Math.abs(t - 25.44) < 0.05) _pose.elias.blink = true;
  if (T === 'quadril' && c('04') && _pose.elias) Object.assign(_pose.elias.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && c('04') && _pose.elias && t > 7.2) { const Pp = _pose.elias.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'antebracoX' && c('04') && _pose.elias) Object.assign(_pose.elias.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'fala' && c('04')) _falaErr.push('fala(falaAlegre ↔ calmo)');
  if (T === 'firme' && c('04') && _pose.elias) _pose.elias.e = 'falaFirme';
  if (T === 'palmaVertical' && c('04') && _pose.elias) _pose.elias.palmas = 'd';
  if (T === 'ombroT' && c('05') && _pose.elias) Object.assign(_pose.elias.arms, { armR: 1.57, bendR: -3.14 });
  if (T === 'ceuFaixa' && c('05')) { skyMat.uniforms.top.value.set('#8a8a8a'); skyMat.uniforms.hor.value.set('#a0a0a0'); }
  if (T === 'brilho' && c('02')) { hemi.intensity *= 1 + 4 * ease(t, 3.2, 3.5); key.intensity *= 1 + 4 * ease(t, 3.2, 3.5); }
  if (T === 'chaoMorto' && c('26')) { const m = window._chaoT || (window._chaoT = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ color: '#7a6a50' })), 0, 0.05, 0, 0)); m.rotation.x = -Math.PI / 2; m.visible = true; }
  if (T !== 'chaoMorto' && window._chaoT) window._chaoT.visible = false;
  if (T === 'troncoCabeca' && c('11') && cards.elias.m.visible) { if (!window._troncoT) { window._troncoT = { g: new THREE.Group(), tipo: 'tronco de teste', troncos: [[V3(), V3(), 0.2]] }; scene.add(window._troncoT.g); CENARIO.push(window._troncoT); }
    const F = rostoCartao('elias'), d = F.clone().sub(cam.position).setY(0).normalize().multiplyScalar(6), A = F.clone().add(d); window._troncoT.troncos[0][0].set(A.x, 0, A.z); window._troncoT.troncos[0][1].set(A.x, 2.6, A.z); }
  if (T === 'maosDadas' && c('10') && _maos.elias && _maos.baal1) _maos.elias[1] = _maos.baal1[0].clone().add(V3(-0.02, 0.16, 0));
  if (T === 'bocaCoberta' && c('11')) { const P = cards.elias.m.position.clone().addScaledVector(praCam(cards.elias.m.position), 0.8); pessoa('povoB', P.x, P.z, { e: 'serenoN', ...SOLTO }, '#ffffff'); }
  if (T === 'fatia' && c('10')) { cards.elias.m.position.x -= 0.6; cards.elias.m.updateMatrixWorld(); }
  if (T === 'cabecaFora' && c('22')) camAt([EAX - 0.8, 0.9, EAZ + 1.0], [EAX - 0.8, 0.55, EAZ - 1.15], 40, false);
  if (T === 'grupoVazio' && c('12')) FIG.forEach(f => f.m.visible = false);
  if (T === 'partidaCurta' && c('03')) { cards.elias.m.position.x = -0.3 + 0.3 * clamp((t - 4.75) / 1.2); cards.elias.m.updateMatrixWorld(); _partida = { elias: xs2('elias') }; }
  if (T === 'dirInvertida' && c('21')) { cards.elias.m.position.x = EAX - 0.8 - 1.2 * clamp((t - 48.65) / 1.2); cards.elias.m.updateMatrixWorld(); _partida = { elias: xs2('elias') }; }
  if (T === 'luzFraca' && c('28')) { COLUNA.material.opacity *= 0.08; CHAMAS.forEach(m => m.visible = false); }
  if (T === 'bloqueado' && c('10')) { cards.baal1.m.position.copy(cards.elias.m.position).addScaledVector(praCam(cards.elias.m.position), 1.2); cards.baal1.m.updateMatrixWorld(); }
  if (T === 'quadrilDentro' && c('04') && _pose.elias) Object.assign(_pose.elias.arms, ikFora(1, 345, 600));
  if (T === 'penedoCortado' && c('23')) camAt([EAX - 0.1, 1.15, EAZ + 3.9], [EAX - 0.1, 0.6, EAZ], 58, false);
  // [083] regras desta história
  if (T === 'sangue' && c('24')) OFERTA.children[0].material.color.set('#e01010');
  if (T === 'figRaiva' && c('13')) { const f = FIG.find(f => f.m.visible); if (f) f.p = { ...f.p, e: 'angry' }; }
  if (T === 'festa' && c('14') && _pose.baal1) _pose.baal1.e = 'alegre';
  if (T === 'festaFig' && c('13')) { const f = FIG.find(f => f.m.visible); if (f) f.p = { ...f.p, e: 'happy', armL: 2.4, bendL: 0.2, armR: 2.4, bendR: 0.2 }; }
  if (T === 'figAjBaixo' && c('20')) camAt([BAX + 1.4, 1.3, BAZ + 5.6], [BAX, 0.9, BAZ + 0.4], 40, false);
  if (T === 'semSolas' && c('31') && t > 75.5) { const f = FIG.find(f => f.m.visible && f.p && f.p.ajoelhado > 0.5); if (f) f.p = { ...f.p, solas: false }; }
  if (T === 'colunaBorda' && c('28') && COLUNA.visible) { COLUNA.position.x += 2.2; }
  if (T === 'colunaPonta' && c('30')) COLUNA.scale.y = 1.2;
  if (T === 'colunaRosto' && c('28') && COLUNA.visible) { const F = rostoCartao('elias'); COLUNA.position.set(F.x, 0.5, F.z + 0.5); }
  if (T === 'colunaCurta' && c('30')) COLUNA.position.y = TOPO + 1.0;
  if (T === 'fogoEncolhe' && c('29') && t < 67.6) CHAMAS.forEach(m => m.scale.multiplyScalar(0.2));
  if (T === 'fogoFila' && c('29')) CHAMAS.forEach((m, i) => m.position.set(EAX - 0.6 + i * 0.12, TOPO, EAZ));
  if (T === 'dozeSobre' && c('23')) PEDRAS[1].position.copy(SLOT(0)).add(V3(0.1, 0.05, 0));
  if (T === 'dozePequena' && c('23')) camAt([EAX, 3, EAZ + 34], [EAX, 0.6, EAZ], 40, false);
  if (T === 'dozeFrente' && c('23')) pessoa('povoB', EAX - 0.2, EAZ + 0.9, { e: 'serenoN', ...SOLTO }, '#ffffff');
  if (T === 'dozeFalta' && c('23')) PEDRAS[5].visible = false;
  if (T === 'fioDeitado' && c('25') && _jato) _jato.B = _jato.A.clone().add(V3(-1.0, -0.1, 0));
  if (T === 'bicoRosto' && c('25') && _jato) _jato.A = rostoCartao('povoA').add(V3(0.1, -0.1, 0.05));
  if (T === 'pedraLonge' && c('22') && _segura.length) _segura[0].P = _segura[0].P.clone().add(V3(0.3, 0, 0));
  if (T === 'pegaCorte' && c('22') && _pega && t < 50.4) _pega.naMao = true;
  if (T === 'pedraAr' && c('22') && t < 50.4) { PEDRAS[8].position.y += 0.3; }
  if (T === 'semEstado' && c('22')) _segura = [];
  if (T === 'aguaRosto' && c('25')) { const F = rostoCartao('elias'); GOTAS[0].visible = true; GOTAS[0].position.copy(F); }
  if (T === 'vaporCabeca' && c('27a')) { const P = topoCartao('elias').add(V3(0, 0.2, -0.6)); VAPOR[0].visible = true; VAPOR[0].material.opacity = 0.8; VAPOR[0].position.copy(P); }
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
