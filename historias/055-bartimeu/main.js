// 055 · Bartimeu, o cego de Jericó (Marcos 10:46-52) — estilo Cartoon 3D. Sem texto, letras ou números. Linha do tempo = narração (052_cura-cego-bartimeu.mp3, 62,24 s).
// Base: 052-ascensao (infra, AUDIT/auditoria completas, glow atrás, ambiente), 045-zaqueu (a rua de Jericó, palmeiras, muralha, multidão)
// e 046-saulo (olhos de cego: 'abrindoCego' = olhos abertos de pupila cinza e desfocada) + 053-paulo-silas ('chama'/'chamaF': grito de olhos fixos).
// Deus só como luz (uma luz quente e mansa ATRÁS de Bartimeu na cura). Nada de flash: a pupila que enxerga cresce numa rampa (p.ve 0→1).
// Lugar único: a estrada que sai de Jericó ao longo de x (a porta da cidade em x = -16). Bartimeu sentado na beira, em (0, 1,9).
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';
const W = 1080, H = 1920, DUR = 62.5;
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
const cam = new THREE.PerspectiveCamera(42, W / H, 0.05, 1400); scene.add(cam);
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

// ——— céu (segue a câmera) e nuvens dos dois lados ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); gl_FragColor = vec4(mix(hor, top, pow(y, .55)),1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(1000, 32, 16), skyMat); ceu.renderOrder = -10; scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
for (let i = 0; i < 18; i++) {
  const g = new THREE.Group(); scene.add(g); const s = 6 + rnd(i * 5) * 5;
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  const lado = i % 3 ? -1 : 1;
  g.position.set(((i / 2 | 0) - 4.5) * 26 + rnd(i) * 10, 40 + rnd(i * 7) * 14, lado * (130 + rnd(i * 3) * 40));
}
const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const terraTx = () => { const t = textura('#e6d0a2', g => { for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,235,200' : '140,110,70'},${.1 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 10, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 1); t.repeat.set(30, 1); return t; };
const pedraTx = r => textura('#d8c8a8', g => { g.strokeStyle = 'rgba(120,95,70,.45)'; g.lineWidth = 5; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); for (let c = 0; c < 5; c++) { const x = c * 128 + (i % 2) * 64; g.beginPath(); g.moveTo(x, i * 64); g.lineTo(x, i * 64 + 64); g.stroke(); } } }, r);
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
const OBST = [];   // [lição 045] objetos sólidos do chão: {x, z, r, o}
function casa(x, z, w, h, d, cor) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03);
}
function palmeira(x, z, h) {
  OBST.push({ x, z, r: 0.25, o: 'palmeira' });
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888')];
function rocha(x, z, r, i = 0) { OBST.push({ x, z, r: r * 1.25, o: 'rocha' }); const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 3]), x, r * 0.35, z, 0.03); m.scale.set(1.25, 0.6, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function colinas(cx, zc, cores) { for (let i = 0; i < 8; i++) { const x = -90 + i * 26, r = 14 + rnd(i * 4 + cx) * 6; add(scene, new THREE.Mesh(esfera(r, 18, 10), toon(cores[i % 3])), cx + x, -r * 0.55, zc - rnd(i) * 10, 0.06).scale.set(1.5, 0.9, 1); } }

// ——— A ESTRADA DE JERICÓ: o chão, a estrada ao longo de x (centro z = -0,2, largura 3), a muralha com a porta em x = -16, palmeiras, casas e os montes ———
const BX = 0, BZ = 1.9;                     // onde Bartimeu está sentado (beira da estrada, do lado da câmera)
const RZ = -0.2;                            // centro da estrada
const GX = -16;                             // a muralha de Jericó (a porta) cruza a estrada aqui
{
  add(scene, new THREE.Mesh(box(260, 0.06, 200), toon('#ffffff', { map: chaoTx('#d2bc8c', 50) })), 0, 0, -20, 0);
  add(scene, new THREE.Mesh(box(120, 0.07, 3.0), toon('#ffffff', { map: terraTx() })), 0, 0.005, RZ, 0);
  // a muralha (perpendicular à estrada) com a porta em arco escuro e duas torres
  const muro = toon('#ffffff', { map: pedraTx(0.6) });
  add(scene, new THREE.Mesh(box(2.2, 5.0, 26), muro), GX - 1.1, 2.5, RZ - 15.5, 0.08);
  add(scene, new THREE.Mesh(box(2.2, 5.0, 26), muro), GX - 1.1, 2.5, RZ + 15.5, 0.08);
  add(scene, new THREE.Mesh(box(2.2, 1.6, 5.2), muro), GX - 1.1, 4.2, RZ, 0.08);
  for (const dz of [-3.6, 3.6]) add(scene, new THREE.Mesh(box(3.2, 7.0, 3.2), toon('#dcc498')), GX - 1.1, 3.5, RZ + dz, 0.08);
  for (const dz of [-3.6, 3.6]) for (const k of [-1, 0, 1]) add(scene, new THREE.Mesh(box(0.7, 0.6, 0.7), toon('#dcc498')), GX + 0.3, 7.3, RZ + dz + k * 1.1, 0.04);
  // dentro da cidade (atrás da muralha): casas que aparecem por cima e pela porta
  for (let i = 0; i < 14; i++) casa(GX - 6 - (i % 4) * 5 - rnd(i) * 2, RZ - 12 + (i / 4 | 0) * 6 + rnd(i * 3) * 2, 3.6, 3.4 + rnd(i * 5) * 2.4, 3.2, ['#efe4cc', '#e6dcc4', '#f2e8d4', '#e8d4b0'][i % 4]);
  // fora da cidade, do outro lado da estrada (fundo): casinhas, palmeiras (Jericó = cidade das palmeiras), arbustos
  for (const [x, z, w, h, c] of [[-11, -8.5, 4, 3.2, '#efe4cc'], [-6.2, -9.2, 4.2, 3.6, '#e6dcc4'], [5.5, -9.8, 4, 3.0, '#f2e8d4'], [10.2, -8.8, 4.4, 3.4, '#efe4cc'], [16, -10, 4, 3.8, '#e6dcc4']]) casa(x, z, w, h, w * 0.8, c);
  for (const [x, z] of [[-13, -4.2], [-9.6, -5.0], [-6.8, -4.4], [-3.4, -5.2], [-0.4, -4.6], [2.6, -5.4], [5.6, -4.4], [8.8, -5.0], [12.2, -4.5], [15.2, -5.2], [-12.6, 5.6], [4.6, 6.2], [9.6, 5.4]]) palmeira(x, z, 4.0 + rnd(x * 3) * 1.0);
  for (const x of [-11.5, -8, -5.4, -3.4, 1.2, 4.2, 7.2, 10.5]) arbusto(x, -3.4 - rnd(x) * 0.6, 0.6 + rnd(x * 2) * 0.3);
  // do lado da câmera: algumas pedras e arbustos longe de Bartimeu
  for (const [x, z, r, i] of [[-4.6, -2.6, 0.32, 1], [3.6, -2.5, 0.28, 2], [-7.4, -4.6, 0.3, 3], [7.4, -2.6, 0.34, 4]]) rocha(x, z, r, i);   // do outro lado da estrada (nada na frente da lente)
  for (const [x, z] of [[-7.2, 3.4], [-9.6, 3.0], [2.4, 3.6]]) arbusto(x, z, 0.6);
  colinas(0, -70, ['#c8a478', '#bc986c', '#d0ae80']);
}
// a tigela de esmola na frente de Bartimeu (barro), com duas moedinhas
const TIGELA = V3(BX + 0.32, 0, BZ + 0.5);
{
  const perfil = [[0.0, 0.0], [0.13, 0.0], [0.17, 0.04], [0.19, 0.1], [0.17, 0.1], [0.15, 0.05], [0.0, 0.04]].map(([x, y]) => new THREE.Vector2(x, y));
  add(scene, new THREE.Mesh(new THREE.LatheGeometry(perfil, 20), toon('#b8683a', { side: THREE.DoubleSide })), TIGELA.x, 0.02, TIGELA.z, 0.012);
  for (const [dx, dz] of [[-0.04, 0.01], [0.05, -0.02]]) add(scene, new THREE.Mesh(cil(0.035, 0.035, 0.012, 14), toon('#e8c050')), TIGELA.x + dx, 0.07, TIGELA.z + dz, 0.006);
  OBST.push({ x: TIGELA.x, z: TIGELA.z, r: 0.2, o: 'tigela' });
}

// ——— a CAPA de Bartimeu como pano 3D (quando ele joga): ondula e dobra no voo, começa abaixo do rosto, pousa amarrotada no chão e fica lá ———
const CAPA_COR = '#7a5634';
const capaCv = (() => { const c = canvas(256, 300), g = c.getContext('2d');
  // [rev 5] o MESMO pano da capa do cartão (toon2: degradê de CAPA_COR até 40% mais escuro, sem listras nem remendo) e o mesmo contorno
  const gr = g.createLinearGradient(0, 0, 0, 300); gr.addColorStop(0, CAPA_COR); gr.addColorStop(1, '#' + new THREE.Color(CAPA_COR).multiplyScalar(0.6).getHexString()); g.fillStyle = gr; g.fillRect(0, 0, 256, 300);
  g.strokeStyle = INK; g.lineWidth = 16; g.strokeRect(8, 8, 240, 284); return c; })();
const CAPA3 = (() => { const geo = new THREE.PlaneGeometry(0.8, 0.9, 12, 14), m = new THREE.Mesh(geo, toon('#ffffff', { map: tex(capaCv), side: THREE.DoubleSide }));
  m.userData.base = geo.attributes.position.array.slice(); scene.add(m); return m; })();
// k: 0 = sai da mão (amarrotada, em pé), 1 = no chão (estendida, deitada); P = centro; fase = tempo
function capa3(P, k, fase, yaw) {
  const m = CAPA3, pos = m.geometry.attributes.position, b = m.userData.base, voo = Math.sin(Math.PI * clamp(k));
  m.visible = true; m.position.copy(P); m.rotation.set(-Math.PI / 2 * sm(k), yaw, 0.5 * voo, 'YXZ');
  const sx = lerp(0.3, 1.0, sm(clamp(k * 1.3))), sy = lerp(0.5, 0.92, sm(k));
  for (let i = 0; i < pos.count; i++) { const x = b[3 * i], y = b[3 * i + 1];
    const chao = sm(clamp((k - 0.8) / 0.2));
    const onda = voo * 0.2 * Math.sin(x * 6 + fase * 13) + voo * 0.12 * Math.sin(y * 5 - fase * 9);   // ondula no voo
    const dobra = (1 - sm(k)) * 0.55 * Math.cos(x * 6.5) + (1 - sm(k)) * 0.28 * Math.sin(y * 7 + x * 2);   // embolada no começo (dobra maior, rev 5)
    // no chão: amarrotada — duas dobras largas, uma ponta virada e a borda ondulada (nunca uma tábua lisa)
    const rug = chao * (0.07 * Math.max(0, Math.sin(x * 5 + 0.8)) + 0.05 * Math.max(0, Math.cos(y * 4.5 - 0.4)) + 0.12 * sm(clamp((x + y - 0.55) / 0.35)));
    const bx = (0.05 + 0.04 * chao) * Math.sin(y * 7 + 1.3), by = (0.04 + 0.04 * chao) * Math.sin(x * 6 + 0.7);   // contorno irregular
    pos.setXYZ(i, (x + bx) * sx, (y + by) * sy, onda + dobra + rug); }
  pos.needsUpdate = true; m.geometry.computeVertexNormals();
}
// o voo da capa: de T_CAPA (sai da mão direita) até T_POUSA (no chão, ao lado dele, à direita da tela)
const T_CAPA = 36.98, T_POUSA = 37.62, T_SAI = T_CAPA - 0.15;   // [rev 5] em T_SAI a capa sai do cartão e o pano 3D aparece no MESMO quadro, embolado na mão (k = 0)
const CAPA_CHAO = V3(BX + 0.72, 0.03, BZ + 0.12);   // [rev] dentro do quadro do pulo
let CAPA_INI = V3(BX + 0.55, 0.85, BZ + 0.1);   // recalculado no plano em que ela é jogada (mão direita)
function capaNoChao(t) { if (t >= T_POUSA) capa3(CAPA_CHAO, 1, T_POUSA, 0.35); }   // fica no chão, onde caiu, em todos os planos dali

// ——— brilhos ———
const GLOWS = Array.from({ length: 30 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 214, 140))); m.renderOrder = 4; scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o, sy) { const m = GLOWS[_gi++]; if (!m || o <= 0.001) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = o; }
// glow ATRÁS de um ponto, no eixo da câmera (lição 045: nunca na frente do rosto, de qualquer ângulo)
function glowAtras(x, y, z, d, s, o, sy) { const v = V3(x - cam.position.x, 0, z - cam.position.z).normalize(); glow(x + v.x * d, y, z + v.z * d, s, o, sy); }
// poeira leve da multidão (bolinhas claras perto do chão, atrás das pessoas)
const POEIRA = Array.from({ length: 14 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(brilhoCv(236, 214, 170)), transparent: true, opacity: 0, depthWrite: false })); scene.add(m); return m; });
function poeira(t, x0, x1, z) { POEIRA.forEach((m, i) => { const u = (rnd(i) + t * 0.08) % 1; m.visible = true; m.position.set(lerp(x0, x1, rnd(i * 3)), 0.25 + 0.2 * rnd(i * 5) + 0.1 * Math.sin(t + i), z - 0.6 - rnd(i * 7) * 1.2); m.quaternion.copy(cam.quaternion); m.scale.setScalar(0.8 + 0.6 * rnd(i * 9)); m.material.opacity = 0.22 * Math.sin(Math.PI * u); }); }

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  pedro: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#3a4a6a', cabelo: '#8a8680', estilo: 'curto', barba: '#a8a49c' },
  joao: { pele: '#e2b98f', manto: '#a85e5e', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'curto' },
  // Bartimeu: mendigo cego — túnica de saco remendada, capa marrom gasta por cima (a que ele joga), cabelo e barba escuros despenteados
  bart: { pele: '#c99a72', manto: '#b4a07a', saco: true, faixa: '#6a5032', cabelo: '#2a1d16', estilo: 'curto', barba: '#3a2a20', capa: CAPA_COR, capaFrente: true },
  // os dois que mandam ele calar (e depois dizem "coragem")
  irr1: { pele: '#d9a87e', manto: '#4a6a8a', faixa: '#c8a060', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#e8dcc0', turbante2: '#4a6a8a' },
  irr2: { pele: '#e2b48c', manto: '#a8503a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#d8a040', cilios: true },
  povo1: { pele: '#c99a72', manto: '#8a9a3a', faixa: '#5a4a2a', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  povo2: { pele: '#e2b48c', manto: '#6a5a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#c8a060', cilios: true },
  povo3: { pele: '#b98a62', manto: '#3a8ad0', faixa: '#f2c230', cabelo: '#1e1612', estilo: 'curto', barba: '#5a4a3a' },
  povo4: { pele: '#e2b98f', manto: '#c87a3a', faixa: '#5a3a1a', cabelo: '#4a2c1a', estilo: 'curto', barba: '#4a2c1a' },
  povo5: { pele: '#d0a07a', manto: '#3a7a8a', barra: '#f2e6c8', cabelo: '#2a1d16', estilo: 'longo', capuz: '#8a5a8a', cilios: true },
  povo6: { pele: '#c99a72', manto: '#9a4a4a', faixa: '#3a2a20', cabelo: '#2a1d16', estilo: 'careca', barba: '#6a5a4a' },
  povo7: { pele: '#7a5038', manto: '#c8a878', faixa: '#c0402a', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  povo8: { pele: '#d0a07a', manto: '#5a8a5a', barra: '#f2e6c8', faixa: '#2a5a3a', cabelo: '#2a1d16', estilo: 'longo', capuz: '#e8b040', cilios: true },
  povo9: { pele: '#e2b98f', manto: '#c0603a', barra: '#f2e6c8', faixa: '#7a3a22', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#e8d8b0', cilios: true },
  povo10: { pele: '#c99a72', manto: '#8a5a8a', faixa: '#e6d3b0', cabelo: '#e8e4dc', estilo: 'curto', barba: '#e8e4dc', turbante: '#3a6ab0', turbante2: '#e8e4dc' },
  povo11: { pele: '#e8c09a', manto: '#7ab86a', barra: '#f2e6c8', cabelo: '#6b4a30', estilo: 'curto' },
  povo12: { pele: '#a87a52', manto: '#e8a030', barra: '#c0402a', cabelo: '#1e1612', estilo: 'longo', capuz: '#2a6ab0', cilios: true },
};
const HD = { jesus: 2.2, bart: 2.4, irr1: 1.6, irr2: 1.6, povo10: 1.5, pedro: 1.3, joao: 1.3 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const qq = HD[k] || 1.15, c = canvas(800 * qq, 1000 * qq), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q: qq };
}
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
let _t = 0;
function pessoa(k, x, z, p, luzc, y = 0, op = 1) {
  if (op <= 0.001) return;
  if (k === 'bart' && p.capa === undefined && _t >= T_SAI) p = { ...p, capa: false };   // a capa foi jogada: daqui em diante ele está sem ela (continuidade de figurino)
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(1); c.m.rotation.set(0, yawDe(c.m), 0); c.m.updateMatrixWorld();
  c.m.material.color.set(luzc); c.m.material.opacity = op; c.m.material.alphaTest = op < 1 ? 0.002 : 0.02;
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, ch: p.chao === true ? 1 : +p.chao || 0, e: p.e, blink: !!p.blink, anda: p.walk !== undefined, x, z, cima: p.cima || 0 };
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0);
  drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
// põe o cartão no lugar (sem desenhar) para converter pontos antes do desenho; o lean gira em volta do pé (300, 975) e o ajoelhado desce o corpo 210·aj (lição 039)
function poe(k, x, z, lean = 0, aj = 0, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
// [lição 051] ponto do CORPO (u, v no desenho em pé) levado para o mundo com a pose real: desce 330·chao / 210·ajoelhado / 150·sentado e gira com o lean (pivô no pé 300, 975)
function pontoPose(k, u, v, p = {}) { const ch = p.chao === true ? 1 : +p.chao || 0, aj = p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd = p.sentado === true ? 1 : +p.sentado || 0;
  v += aj > 0 ? 210 * aj : ch > 0 ? 330 * ch : 150 * sd; const r = (p.lean || 0) * Math.PI / 180, du = u - 300, dv = v - 975;
  return doCartao(k, 300 + du * Math.cos(r) - dv * Math.sin(r), 975 + du * Math.sin(r) + dv * Math.cos(r)); }
const rostoCartao = (k, p) => pontoPose(k, 300, 300, p);
function paraCartaoLean(k, Wp, lean = 0, aj = 0) { let [u, v] = paraCartao(k, Wp); const r = -lean * Math.PI / 180, du = u - 300, dv = v - 975;
  [u, v] = [300 + du * Math.cos(r) - dv * Math.sin(r), 975 + du * Math.sin(r) + dv * Math.cos(r)]; return [u, v - 210 * aj]; }
const passo = (t, f = 6.5, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 1.0, bendL: -0.3, armR: 1.0, bendR: -0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };          // mãos juntas à frente do peito (súplica)
const OMBRO = { '-1': 214, '1': 386 };
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }   // [032] cotovelo para fora, nunca acima do ombro
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
const misturaPose = (A, B, k) => { const o = {}; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), B[n] ?? (n.startsWith('arm') ? 0.3 : -0.3), k); const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; if (P.dedo) o.dedo = P.dedo; if (P.dedoE) o.dedoE = P.dedoE; return o; };
const PEITO = { armL: 0.3, bendL: -0.3, ...ik(1, 322, 505) };
const PALMA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 445, 715), palmas: 'd' };          // a palma aberta à frente do peito, para a direita da tela
const PALMA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 155, 715), palmas: 'e' };
const PARA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 425, 680), palmas: 'd' };          // "para": a palma em pé à frente do peito
const PARA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 175, 680), palmas: 'e' };
const PALMAS_S = { ...ik(-1, 170, 620), ...ik(1, 430, 620), palmas: true };          // as duas palmas abertas (pergunta)
const CHAMA = { ...ik(-1, 140, 540), ...ik(1, 460, 540), palmas: true };              // braços abertos, palmas para quem chega
const APONTA_D = { armL: 0.3, bendL: -0.3, ...ik(1, 520, 560), dedo: true };          // [rev 9] apontar para a direita da tela, braço quase na horizontal
const APONTA_E = { armR: 0.3, bendR: -0.3, ...ik(-1, 90, 470), dedoE: true };
const ALTO = { ...ik(-1, 150, 380), ...ik(1, 450, 380), palmas: true };               // braços erguidos de alegria (mãos acima do ombro, longe da cabeça)
// Bartimeu sentado: mão estendida pedindo (palma para cima, na altura do colo) e braços estendidos para a estrada (grito)
const PEDE = { armL: 0.3, bendL: -0.3, ...ik(1, 470, 600), palmas: 'd' };
const ORELHA = { armL: 0.3, bendL: -0.3, ...ik(1, 468, 318), palmas: 'd' };          // a mão em concha AO LADO da orelha (fora do rosto), cotovelo abaixo do ombro
const CELEBRA = { ...ik(-1, 75, 360), ...ik(1, 525, 360), palmas: true };             // alegria: braços abertos para cima e para fora, mãos longe da cabeça
const TATEIA = { ...ik(-1, 115, 530), ...ik(1, 485, 530), palmas: true };            // andando sem ver: braços abertos à frente, palmas tateando
const ALCANCA_E = { armR: 0.3, bendR: -0.3, armL: 1.5, bendL: -0.05 };   // [rev 2] mão deitada, sem a palma em pé (não lê como "pare")   // o braço todo estendido para a estrada (para a esquerda da tela)                        // a mão em concha AO LADO da orelha (fora do rosto), cotovelo abaixo do ombro
const GRITA = { ...ik(-1, 120, 520), ...ik(1, 480, 520), palmas: true };              // braços abertos para a frente, palmas para a estrada
const GRITA2 = { ...ik(-1, 110, 430), ...ik(1, 490, 430), palmas: true };             // mais alto: mãos na altura do ombro
const ALCANCA = { armL: 0.3, bendL: -0.3, armR: 1.5, bendR: -0.05, palmas: 'd' };    // o braço todo estendido para a estrada (a "única chance")
const CAPA_PEGA = { ...ik(-1, 262, 440), ...ik(1, 338, 440) };                      // as duas mãos no fecho da capa, embaixo do queixo
const CAPA_JOGA = { armL: 0.3, bendL: -0.3, armR: 1.75, bendR: -0.1 };              // o braço direito lança para o lado (abaixo do rosto)
// [rev 3] "psiu": o dedo à frente da própria boca (p.silencio do toon2), chegando por ik com o cotovelo abaixo do ombro
const PSIU = k => k >= 1 ? { armL: 0.3, bendL: -0.3, silencio: true } : misturaPose(SOLTO, { armL: 0.3, bendL: -0.3, ...ik(1, 326, 386) }, k);
const fala = (t, a, b, e1, e0) => (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? e1 : e0;
const B = (t, s) => blinkAt(t, s);
const CEGO = { e: 'abrindoCego', abre: 0.8, ve: 0, blink: false };

// ——— câmera ———
let _alvoY = 0;
function camAt(p, l, fov = 42) { _alvoY = l[1]; cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }

const AMB = {
  dia: { top: '#3a86e0', hor: '#f6e4c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.3, kc: '#fff0d8', ki: 2.0, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  quente: { top: '#3c7ed8', hor: '#fbe2b8', hs: '#fff2dc', hg: '#9a8460', hi: 2.35, kc: '#ffe2b4', ki: 2.05, luz: '#fff6e6', fog: '#f2d8b4', nuv: '#fff4e4' },
  tarde: { top: '#4a72c8', hor: '#ffd49a', hs: '#fff0d8', hg: '#8a6a48', hi: 2.3, kc: '#ffd8a0', ki: 2.0, luz: '#fff2e0', fog: '#f0d0a8', nuv: '#fff0dc' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}

// ——— a multidão: cada um com um lugar relativo ao centro do grupo (dx atrás/à frente, z na estrada), pose e expressão ———
const POVO = ['povo1', 'povo2', 'povo3', 'povo4', 'povo5', 'povo6', 'povo7', 'povo8', 'povo9', 'povo10', 'povo11', 'povo12'];
const LUGAR = { povo1: [-1.4, -1.1], povo2: [-2.0, 0.2], povo3: [-2.7, -0.9], povo4: [-3.3, 0.5], povo5: [-3.9, -1.3], povo6: [-4.5, -0.2], povo7: [-5.1, 0.7],
  povo8: [-5.6, -1.0], povo9: [0.9, -1.3], povo10: [1.6, -0.6], povo11: [-0.9, 0.9], povo12: [2.3, -1.4] };
// cx = x de Jesus; v = velocidade (m/s) — com passo só se v ≥ 0,6; f(k) = exceções
// [rev 11/12] quem ficaria cortado na borda do quadro (fatia) não é desenhado: ou cabe inteiro, ou fica fora
function fatia(x, z) { const a = Math.atan2(cam.position.x - x, cam.position.z - z), ax = Math.cos(a), az = -Math.sin(a);
  const xs = [-1, 1].flatMap(sd => [0.15, 1.85].map(h => proj(x + sd * 0.5 * ax, h, z + sd * 0.5 * az)));
  if (xs.some(p => p[2] > 1)) return false; const dentro = xs.filter(p => Math.abs(p[0]) < 1).length; return dentro > 0 && dentro < xs.length; }
// [rev 10] passo que morre suave: com fase (radianos) dada, anda com walk enquanto v ≥ 0,5; abaixo disso os pés seguem a mesma fase até parar juntos (pePos)
const passoFase = (fase, v) => v >= 0.5 ? { walk: fase, bob: -Math.abs(Math.sin(fase)) * 0.012 } : { pePos: Math.sin(fase), bob: -Math.abs(Math.sin(fase)) * 0.012 };
function multidao(t, L, cx, v, f = () => ({}), so = null, fase = null, cxs = null) {
  POVO.forEach((k, i) => { if (so && !so.includes(k)) return; const [dx, z] = LUGAR[k], o = f(k, i) || {}; if (o.skip) return;
    const ex = (i % 3 === 0) ? { ...misturaPose(SOLTO, ALTO, 0.5 + 0.5 * Math.sin(t * 3 + i)) } : (i % 3 === 1 ? SOLTO : { armL: 0.5, bendL: -0.6, armR: 0.5, bendR: -0.6 });
    const px = cx + dx + (o.dx || 0), pz = RZ + z + (o.dz || 0); if (fatia((cxs ? cxs[0] : cx) + dx + (o.dx || 0), pz)) return;   // [rev 11/12] decide pelo 1º quadro do plano: quem começaria fatiado na borda não entra; ninguém some no meio (sair andando pela borda é movimento)
    const pa = fase !== null ? passoFase(fase + (i % 2) * Math.PI, v) : (v >= 0.6 ? passo(t, 6.5, i * 1.3) : {});
    pessoa(k, px, pz, { e: i % 2 ? 'alegre' : 'surprised', blink: B(t, i + 30), look: z > 0 ? 0.3 : 0.6, ...ex, ...pa, ...o }, L); });
}

// ——— AUDIT (copiada de 052-ascensao, com todos os campos; [055] + a altura de quem está sentado no chão (p.chao, 0,66 m) e o elenco visível) ———
let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _titulo = false;
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
function auditoria() {
  const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora', 'cego'];
  const vis = Object.entries(cards).filter(([, c]) => c.m.visible);
  const res = { cena: _cena, foco: [], alt: _alt, ora: _ora, prot: _prot || _foco[0] || null, titulo: _titulo,
    fechados: vis.filter(([k]) => FECHA.includes((_pose[k] || {}).e)).map(([k]) => k),
    andando: Object.fromEntries(vis.filter(([k]) => (_pose[k] || {}).anda).map(([k, c]) => [k, c.m.position.x])),
    cima: Object.fromEntries(_cima.map(k => [k, cards[k].m.visible ? (_pose[k] || {}).cima || 0 : -1])),
    elenco: vis.map(([k]) => k).sort().join(',') };
  for (const k of _foco) {
    const c = cards[k]; if (!c.m.visible) { res.foco.push({ k, invisivel: true }); continue; }
    const m = c.m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), P = m.position, po = _pose[k] || { aj: 0, sd: 0, ch: 0 };
    const baixa = 0.42 * po.aj + 0.3 * po.sd + 0.66 * (po.ch || 0);
    const topo = (1.8 - baixa) * s, rosto = (1.45 - baixa) * s;
    const xs = [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]));
    const yTopo = proj(P.x, P.y + topo, P.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(P.x, P.y + rosto, P.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    for (const [o, oc] of vis) { if (o === k) continue; const om = oc.m, d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), opo = _pose[o] || { aj: 0, sd: 0, ch: 0 }, oQ = om.position;
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oQ.x, oQ.y + (1.8 - 0.42 * opo.aj - 0.3 * opo.sd - 0.66 * (opo.ch || 0)) * os, oQ.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
  }
  // [rev 1] ajoelhado > 0,5 com a câmera menos de 1,2 m acima do alvo = ERRO (de frente e baixo, ajoelhado lê "baixinho em pé")
  res.caixas = vis.filter(([k]) => (_pose[k] || {}).aj > 0.5 && cam.position.y - _alvoY < 1.2).map(([k]) => `${k} ajoelhado com câmera baixa (${(cam.position.y - _alvoY).toFixed(2)} m < 1,2)`);
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position; if (P.y > 0.3) continue; for (const o of OBST) if (Math.hypot(P.x - o.x, P.z - o.z) < o.r + 0.15) res.dentro.push(`${k} dentro de ${o.o}`); }
  return res;
}
let _semBrilho = false;
const _bq = new Uint8Array(4 * 1080 * 480);
function brilhoQuadro() { const gl = R.getContext(); let s = 0, n = 0;
  for (let j = 0; j < 4; j++) { gl.readPixels(0, j * 480, 1080, 480, gl.RGBA, gl.UNSIGNED_BYTE, _bq); for (let i = 0; i < _bq.length; i += 16) { s += 0.299 * _bq[i] + 0.587 * _bq[i + 1] + 0.114 * _bq[i + 2]; n++; } }
  return s / n; }
function lumRosto(fs) { const gl = R.getContext(), out = {};
  for (const q of fs) { if (q.invisivel || !q.F) continue; const px = Math.round((q.F[0] + 1) / 2 * W), py = Math.round((q.F[1] + 1) / 2 * H), h = Math.max(4, Math.round(q.rr * H / 2 * 0.5));
    if (px - h < 0 || px + h >= W || py - h < 0 || py + h >= H) continue;
    const b = new Uint8Array(4 * (2 * h) * (2 * h)); gl.readPixels(px - h, py - h, 2 * h, 2 * h, gl.RGBA, gl.UNSIGNED_BYTE, b);
    let sAc = 0; for (let i = 0; i < b.length; i += 4) sAc += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; out[q.k] = sAc / (b.length / 4); }
  return out; }

// ——— trajetos ———
// Jesus no plano 10 (anda e PARA): velocidade 0,9 m/s até 28,7 e freia até 29,3 (integral exata do smoothstep)
const intSm = u => { u = clamp(u); return u * u * u - u * u * u * u / 2; };
const XJ0 = -3.85;
const xJesusPara = t => { const a = 27.3, b = 28.7, d = 0.6; if (t <= b) return XJ0 + 0.9 * (Math.max(a, t) - a); const u = (t - b) / d; return XJ0 + 0.9 * (b - a) + 0.9 * d * (Math.min(u, 1) - intSm(u)); };
const vJesusPara = t => t < 28.7 ? 0.9 : 0.9 * (1 - sm((t - 28.7) / 0.6));
const JS = [xJesusPara(40), RZ + 0.6];
const _FJ = 6.5 / 0.9, _FJfim = _FJ * (JS[0] - XJ0), _FJoff = Math.ceil(_FJfim / Math.PI) * Math.PI - _FJfim;
const faseJesus = t => _FJ * (xJesusPara(t) - XJ0) + _FJoff;   // os pés param juntos (sin = 0) quando ele para     // onde Jesus parou
const BE = [-1.25, 0.8];   // [rev 12] o braço não passa mais por cima de Jesus                    // onde Bartimeu chega, diante de Jesus
const T_ANDA0 = 38.85, T_ANDA1 = 40.05;     // Bartimeu anda até Jesus

// ——— render ———
function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.renderOrder = 0; }
  for (const k in _pose) delete _pose[k];
  GLOWS.forEach(m => m.visible = false); _gi = 0; POEIRA.forEach(m => m.visible = false); CAPA3.visible = false;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _titulo = false;
  let L = ambiente(AMB.dia);
  const bart = (p, y = 0, x = BX, z = BZ) => pessoa('bart', x, z, { ...CEGO, look: 0, chao: 1, ...SOLTO, ...p }, L, y);

  _t = t;
  // os dois da beira da estrada (os que mandam calar e depois dizem "coragem"): sempre nos mesmos lugares (lição 042)
  const IRR1 = [BX - 0.75, BZ + 0.15], IRR2 = [BX + (t >= 33.2 && t < 36.2 ? 0.85 : 0.75), BZ + 0.15];   // [rev 3/8] lado a lado com ele (mesmo plano, um pouco à frente)
  const irr = (k, p) => { const [x, z] = k === 'irr1' ? IRR1 : IRR2; pessoa(k, x, z, { e: 'focus', blink: false, look: k === 'irr1' ? 0.5 : -0.8, ...SOLTO, ...p }, L); };

  if (t < 4.2) {
    // ——— 01 · "Jesus tava saindo de Jericó com uma multidão enorme": a porta da muralha; Jesus sai andando à frente de uma multidão (≥10), câmera fixa ———
    _cena = '01 saindo de Jerico'; _foco = ['jesus']; _alt = 0.18;   // plano geral (situa a porta e a multidão; lição 034)
    _prot = 'jesus';
    // a câmera acompanha o grupo a 55% da velocidade dele (o grupo anda no quadro, sem sair); todos já começam dentro e inteiros (lição 023)
    const x = -11.6 + 0.85 * t, cxc = -10.4 + 0.47 * t;
    camAt([cxc + 2.8, 1.85, 9.4], [cxc - 0.6, 1.25, -1.0], 46);
    pessoa('jesus', x, RZ + 0.45, { e: 'alegre', blink: B(t, 1), look: 0.4, ...SOLTO, ...passo(t, 6.5) }, L);
    // [rev 11] ~0,6 m de folga em volta de Jesus: o grupo vem atrás e dos lados, mais para o fundo da estrada
    const G01 = [['pedro', -1.3, -0.55], ['joao', 1.0, -0.9], ['povo1', -2.0, -1.4], ['povo2', -0.6, -1.9], ['povo3', 0.6, -2.1], ['povo4', -2.7, -0.4], ['povo5', 1.7, -1.7],
      ['povo6', -1.5, -2.6], ['povo8', 0.0, -3.0], ['povo9', -3.0, -2.2], ['povo11', 2.2, -2.7], ['povo12', -2.4, -3.3]];
    const X0 = -11.6, cam0 = -10.4;
    G01.forEach(([k, dx, dz], i) => { const z = RZ + dz;
      { const c = cam.position.clone(); camAt([cam0 + 2.8, 1.85, 9.4], [cam0 - 0.6, 1.25, -1.0], 46); const f0 = fatia(X0 + dx, z); camAt([c.x, c.y, c.z], [cxc - 0.6, 1.25, -1.0], 46); if (f0) return; }
      const ex = i % 3 === 0 ? misturaPose(SOLTO, ALTO, 0.5 + 0.5 * Math.sin(t * 3 + i)) : SOLTO;
      pessoa(k, x + dx, z, { e: i % 2 ? 'alegre' : 'surprised', blink: B(t, i + 30), look: 0.4, ...ex, ...passo(t, 6.5, i * 1.3) }, L); });
    poeira(t, x - 6, x, RZ);
  } else if (t < 6.65) {
    // ——— 02 · "quando tinha um cego mendigo na beira do caminho": Bartimeu sentado no chão na beira da estrada (câmera 3/4 alta), a capa, a tigela; em "mendigo" estende a mão pedindo ———
    _cena = '02 cego mendigo'; _foco = ['bart']; _alt = 0.25; _prot = 'bart';
    camMove(t, 4.2, 6.65, [BX + 1.45, 1.95, BZ + 3.9], [BX + 1.35, 1.9, BZ + 3.6], [BX + 0.15, 0.78, BZ - 0.3], [BX + 0.15, 0.78, BZ - 0.3], 40);
    const pede = ease(t, 5.12, 5.5);
    bart({ look: -0.3, ...misturaPose(SOLTO, PEDE, pede) });
    // gente passando atrás dele na estrada (para a direita), sem olhar para ele
    [['povo5', -2.6, -0.9], ['povo7', -3.8, -1.3]].forEach(([k, x0, z], i) => ![4.2, 6.65].some(u => fatia(BX + x0 + 1.0 * (u - 4.2), RZ + z)) && pessoa(k, BX + x0 + 1.0 * (t - 4.2), RZ + z, { e: 'neutral', blink: B(t, i + 5), look: 0.6, ...SOLTO, ...passo(t, 6.5, i) }, L));
  } else if (t < 10.05) {
    // ——— 03 · "Bartimeu, só ouvindo o caos sem ver nada": de perto (≥40%); a multidão passa atrás dele, agitada; em "ouvindo" a mão em concha ao lado da orelha; o olhar de cego procura sem achar ———
    _cena = '03 ouvindo'; _foco = ['bart']; _alt = 0.4; _prot = 'bart';
    camMove(t, 6.65, 10.05, [BX - 0.7, 1.65, BZ + 2.85], [BX - 0.65, 1.63, BZ + 2.7], [BX + 0.08, 0.82, BZ], [BX + 0.08, 0.82, BZ], 40);
    const ouve = ease(t, 7.85, 8.25) * (1 - ease(t, 9.55, 9.95));
    bart({ look: 0.7 * Math.sin((t - 6.6) * 1.3), ...misturaPose(SOLTO, ORELHA, ouve) });
    const cx = BX - 1.2 + 1.0 * (t - 6.65);
    multidao(t, L, cx, 1.0, (k) => ({ dz: -0.4, e: ['surprised', 'alegre', 'choque'][POVO.indexOf(k) % 3] }), ['povo1', 'povo2', 'povo3', 'povo4', 'povo5', 'povo6', 'povo9', 'povo11'], null, [6.65, 7.5, 8.4, 9.2, 10.05].map(u => BX - 1.2 + 1.0 * (u - 6.65)));
    poeira(t, cx - 5, cx + 2, RZ - 0.4);
  } else if (t < 13.1) {
    // ——— 04 · "daí alguém falou que era Jesus de Nazaré passando, e ele começou a": um homem de pé ao lado se inclina e conta, apontando a estrada; Bartimeu se vira para ele, os olhos de cego bem abertos ———
    _cena = '04 alguem falou'; _foco = ['bart', 'povo10']; _alt = 0.25; _prot = 'bart';
    camMove(t, 10.05, 13.1, [BX + 0.05, 1.85, BZ + 4.65], [BX + 0.04, 1.82, BZ + 4.6], [BX - 0.42, 1.02, BZ - 0.2], [BX - 0.42, 1.02, BZ - 0.2], 40);
    const aponta = ease(t, 11.0, 11.35), sabe = ease(t, 11.05, 11.5);
    pessoa('povo10', BX - 0.95, BZ - 0.35, { e: fala(t, 10.24, 12.5, 'falaFeliz', 'alegre'), blink: false, look: 0.7, lean: 7, ...misturaPose(SOLTO, APONTA_E, aponta) }, L);
    bart({ look: -0.75, abre: lerp(0.8, 1.0, sabe), cima: 0.2 * sabe });
  } else if (t < 14.45) {
    // ——— 05 · "gritar com tudo:": Bartimeu começa a gritar, os braços abertos para a estrada; olhos de cego FIXOS, só a boca anima ———
    _cena = '05 gritar'; _foco = ['bart']; _alt = 0.25; _prot = 'bart';
    camMove(t, 13.1, 14.45, [BX + 1.55, 1.8, BZ + 3.05], [BX + 1.45, 1.78, BZ + 2.85], [BX + 0.12, 0.8, BZ], [BX + 0.12, 0.8, BZ], 40);
    const abre = ease(t, 13.1, 13.4);
    bart({ e: fala(t, 13.16, 14.4, 'gritaCego', 'gritaCegoF'), suplica: true, abre: 1, look: -0.6, cima: 0.3, lean: -6 * abre, ...misturaPose(SOLTO, GRITA2, abre) });
  } else if (t < 17.2) {
    // ——— 06 · "'Filho de Davi, tem misericórdia de mim!'": de perto (≥40%), de outro ângulo; grita com os braços estendidos ———
    _cena = '06 misericordia'; _foco = ['bart']; _alt = 0.4; _prot = 'bart';
    camMove(t, 14.45, 17.2, [BX - 0.5, 1.5, BZ + 2.75], [BX - 0.45, 1.48, BZ + 2.6], [BX + 0.02, 0.86, BZ], [BX + 0.02, 0.86, BZ], 40);
    const sobe = ease(t, 15.5, 15.9);
    bart({ e: fala(t, 14.48, 17.1, 'gritaCego', 'gritaCegoF'), suplica: true, abre: 1, look: -0.4, cima: 0.3, lean: -6 - 2 * sobe, ...GRITA2 });
  } else if (t < 20.3) {
    // ——— 07 · "e a galera ao redor ficou irritada, mandando calar a boca": os dois ao lado dele se viram bravos; em "mandando calar" a palma de "pare" e a bronca ———
    _cena = '07 irritada'; _foco = ['bart', 'irr1', 'irr2']; _alt = 0.22;   // os três inteiros lado a lado: ele sentado fica com ~23% _prot = 'bart';
    camMove(t, 17.2, 20.3, [BX, 1.7, BZ + 6.6], [BX, 1.7, BZ + 6.5], [BX, 0.95, BZ], [BX, 0.95, BZ], 40);
    const irrita = t > 18.2, manda = ease(t, 18.85, 19.2);
    irr('irr1', { e: irrita ? 'angry' : 'focus', look: 0.6, lean: 5 * manda, ...PSIU(manda) });
    irr('irr2', { e: irrita ? fala(t, 19.0, 20.2, 'bravo', 'angry') : 'focus', look: -0.8, lean: -6 * manda, ...misturaPose(SOLTO, PARA_E, manda) });
    bart({ e: fala(t, 17.2, 20.3, 'gritaCego', 'gritaCegoF'), suplica: true, abre: 1, look: -0.2, cima: 0.3, lean: -6, ...GRITA2 });
  } else if (t < 23.3) {
    // ——— 08 · "não, para, quanto mais tentavam silenciar": do alto, pelo outro lado; os dois se inclinam sobre ele, balançando a cabeça, palma de "pare"; ele não para ———
    _cena = '08 silenciar'; _foco = ['bart', 'irr1', 'irr2']; _alt = 0.22; _prot = 'bart';
    camMove(t, 20.3, 23.3, [BX - 1.4, 2.5, BZ + 6.1], [BX - 1.38, 2.48, BZ + 6.05], [BX - 0.02, 0.85, BZ], [BX - 0.02, 0.85, BZ], 40);
    const nega1 = Math.sin((t - 20.3) * 11) * 10 * (1 - ease(t, 21.4, 21.6)), nega2 = Math.sin((t - 22.5) * 11) * 10 * ease(t, 22.5, 22.6) * (1 - ease(t, 23.1, 23.3));
    irr('irr1', { e: 'angry', look: 0.6, lean: 8, nega: nega1, ...PSIU(1) });
    irr('irr2', { e: fala(t, 22.0, 23.2, 'bravo', 'angry'), look: -0.8, lean: -9, nega: nega2, ...PARA_E });
    bart({ e: fala(t, 20.3, 23.3, 'gritaCego', 'gritaCegoF'), suplica: true, abre: 1, look: 0.3, cima: 0.3, lean: -6, ...GRITA2 });
  } else if (t < 25.5) {
    // ——— 09 · "mais ele aumentava o volume": de perto (≥40%); ele se inclina para a frente e ergue mais os braços; a câmera chega mais perto em "volume" ———
    _cena = '09 volume'; _foco = ['bart']; _alt = 0.4; _prot = 'bart';
    camMove(t, 23.3, 25.5, [BX + 0.85, 1.5, BZ + 3.0], [BX + 0.7, 1.45, BZ + 2.6], [BX + 0.02, 0.86, BZ], [BX + 0.02, 0.86, BZ], 40);
    const mais = ease(t, 23.7, 24.1);
    bart({ e: fala(t, 23.3, 25.5, 'gritaCego', 'gritaCegoF'), suplica: true, abre: 1, look: -0.3, cima: 0.45, lean: -6 - 5 * mais, ...GRITA2 });
  } else if (t < 27.3) {
    // ——— 10 · "como se fosse a única chance da vida": Bartimeu embaixo, à direita, estica o braço inteiro para a estrada; lá na estrada a multidão passa com Jesus ———
    _cena = '10 unica chance'; _foco = ['bart', 'jesus']; _alt = 0.18; _prot = 'bart';   // [rev 2] Jesus passando lá na estrada, no mesmo quadro
    camAt([BX + 3.5, 1.9, BZ + 4.0], [BX - 1.74, 0.95, 1.26], 46);   // de lado, ao longo da estrada: ele na frente, Jesus chegando atrás
    const estica = ease(t, 25.6, 26.0);
    bart({ e: fala(t, 25.5, 27.3, 'gritaCego', 'gritaCegoF'), suplica: true, abre: 1, look: -0.5, cima: 0.3, lean: -6 * estica, ...misturaPose(GRITA2, ALCANCA_E, estica) });
    const xj = XJ0 - 0.9 * (27.3 - t);
    pessoa('jesus', xj, RZ + 0.6, { e: 'calmo', blink: B(t, 1), look: 0.3, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('pedro', xj - 0.85, RZ - 0.35, { e: 'alegre', blink: B(t, 2), look: 0.4, ...SOLTO, ...passo(t, 6.5, 1) }, L);
    multidao(t, L, xj, 0.9, () => ({ dz: -0.5 }), ['povo1', 'povo2', 'povo3', 'povo9', 'povo12'], null, [25.5, 26.1, 26.7, 27.3].map(u => XJ0 - 0.9 * (27.3 - u)));
  } else if (t < 30.0) {
    // ——— 11 · "Jesus ouviu no meio do barulho, parou tudo": Jesus andando no meio do povo; em "ouviu" vira a cabeça; em "parou" freia e ergue a palma; todo mundo para ———
    _cena = '11 ouviu parou'; _foco = ['jesus']; _alt = 0.25; _prot = 'jesus';
    camAt([XJ0 + 0.75, 1.6, RZ + 7.6], [XJ0 + 0.75, 1.15, RZ], 42);
    const x = xJesusPara(t), v = vJesusPara(t), para = ease(t, 29.0, 29.4), ouve = ease(t, 27.7, 28.0);
    const fz = faseJesus(t);   // [rev 10] o passo diminui com a velocidade e os pés param juntos
    pessoa('jesus', x, RZ + 0.6, { e: ouve > 0.5 ? 'focus' : 'calmo', blink: false, look: lerp(0.3, 0.8, ouve), ...misturaPose(SOLTO, PARA_D, para), ...passoFase(fz, v) }, L);
    pessoa('pedro', x - 0.85, RZ - 0.35, { e: 'focus', blink: B(t, 2), look: 0.6, ...SOLTO, ...passoFase(fz + Math.PI, v) }, L);
    pessoa('joao', x + 0.95, RZ - 0.45, { e: 'focus', blink: B(t, 3), look: -0.5, ...SOLTO, ...passoFase(fz, v) }, L);
    multidao(t, L, x, v, (k) => ({ dz: -0.5, e: para > 0.5 ? 'surprised' : 'alegre' }), ['povo1', 'povo2', 'povo3', 'povo9', 'povo12'], fz, [27.3, 27.9, 28.5, 29.0, 29.5, 30].map(xJesusPara));
  } else if (t < 31.65) {
    // ——— 12 · "e falou pra chamarem ele": Jesus de perto (≥40%), fala e aponta na direção de Bartimeu ———
    _cena = '12 chamarem'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    camMove(t, 30.0, 31.65, [JS[0] + 0.3, 1.55, JS[1] + 3.5], [JS[0] + 0.28, 1.55, JS[1] + 3.35], [JS[0] + 0.12, 1.2, JS[1]], [JS[0] + 0.12, 1.2, JS[1]], 40);
    const chama = ease(t, 30.3, 30.65);
    pessoa('jesus', JS[0], JS[1], { e: fala(t, 30.0, 31.5, 'falaCalmo', 'calmo'), blink: false, look: 0.7, ...misturaPose(PARA_D, APONTA_D, chama) }, L);
  } else if (t < 33.2) {
    // ——— 13 · "e aí o clima mudou na hora": os dois que mandavam calar — em "mudou" a cara de bravo vira sorriso e eles se voltam para Bartimeu; a luz esquenta ———
    _cena = '13 clima mudou'; _foco = ['irr1', 'irr2']; _alt = 0.25; _prot = 'irr1';
    L = ambiente(AMB.dia, AMB.quente, ease(t, 31.9, 32.9));
    camMove(t, 31.65, 33.2, [BX + 0.5, 1.45, BZ + 6.5], [BX + 0.48, 1.45, BZ + 6.4], [BX, 1.15, BZ], [BX, 1.15, BZ], 40);
    const muda = t >= 32.0, vira = ease(t, 32.0, 32.35);
    irr('irr1', { e: muda ? 'alegre' : 'angry', look: lerp(-0.6, 0.6, vira), ...misturaPose(PARA_D, SOLTO, vira) });
    irr('irr2', { e: muda ? 'alegre' : 'angry', look: lerp(-0.5, -0.8, vira), ...misturaPose(PARA_E, SOLTO, vira) });
    bart({ e: fala(t, 31.65, 32.0, 'gritaCego', 'gritaCegoF'), suplica: t < 32.0, abre: 1, look: 0, cima: 0.3, ...misturaPose(GRITA2, SOLTO, ease(t, 32.0, 32.4)) });
  } else if (t < 36.2) {
    // ——— 14 · "'Coragem, levanta, ele te chama'": a mulher se abaixa e põe a mão no ombro dele; em "levanta" o homem ergue as palmas; em "chama" aponta para Jesus; Bartimeu ergue o rosto, esperançoso ———
    _cena = '14 coragem'; _foco = ['bart', 'irr1', 'irr2']; _alt = 0.22; _prot = 'bart';
    L = ambiente(AMB.quente);
    camMove(t, 33.2, 36.2, [BX + 1.0, 2.25, BZ + 5.95], [BX + 0.98, 2.24, BZ + 5.92], [BX + 0.05, 0.95, BZ], [BX + 0.05, 0.95, BZ], 42);
    const levanta = ease(t, 34.25, 34.6), aponta = ease(t, 35.3, 35.6), mao = ease(t, 33.3, 33.75), desce = ease(t, 33.2, 33.6);
    const pIrr1 = t < 35.3 ? misturaPose(SOLTO, PALMAS_S, levanta) : misturaPose(PALMAS_S, APONTA_E, aponta);
    irr('irr1', { e: fala(t, 34.3, 35.9, 'falaFeliz', 'alegre'), look: 0.5, ...pIrr1, ...(t < 35.3 && levanta > 0 ? { ...ik(-1, 160, lerp(620, 520, levanta)), ...ik(1, 440, lerp(620, 520, levanta)) } : {}) });
    bart({ look: lerp(0, 0.5, ease(t, 34.3, 34.8)), abre: 1, cima: 0.25 + 0.2 * ease(t, 35.3, 35.7), sorri: t > 34.5 });
    // a mão da mulher no ombro dele: o cartão dela fica À FRENTE do dele (lição 042, z + 0,1); o alvo é o ombro direito dele, convertido para o cartão dela
    poe('irr2', IRR2[0], IRR2[1], -14 * mao, 0.7 * desce);
    const Pomb = pontoPose('bart', 372, 478, { chao: 1 }), [u, v] = paraCartaoLean('irr2', Pomb, -14 * mao, 0.7 * desce);
    irr('irr2', { e: fala(t, 33.25, 34.25, 'falaFeliz', 'alegre'), look: -0.8, lean: -14 * mao, ajoelhado: 0.7 * desce, ...misturaPose(SOLTO, { armR: 0.3, bendR: -0.3, ...ik(-1, u, v) }, mao) });
  } else if (t < 38.75) {
    // ——— 15 · "Bartimeu largou o manto, deu um salto": câmera 3/4 alta; ele pega o fecho, joga a capa (que voa ondulando e cai no chão à direita); em "salto" levanta num pulo ———
    _cena = '15 manto salto'; _foco = ['bart']; _alt = 0.25; _prot = 'bart';
    L = ambiente(AMB.quente);
    camAt([BX + 1.0, 1.8, BZ + 3.75], [BX + 0.2, 1.05, BZ + 0.1], 40);   // [rev 4] (a da revisão, um pouco mais longe para caber o pulo inteiro)
    const pega = ease(t, 36.35, 36.65), joga = ease(t, 36.65, 36.98), solta = t >= T_SAI;
    // [rev 4] levanta até agachado (37,45–37,8), AGACHA 0,15 s (37,8–37,95), pula 0,45 m com lean -6 no ar e pousa em 38,4
    const T0 = 37.95, TP = 0.45, ar = clamp((t - T0) / TP);
    const chao = t < 37.8 ? lerp(1, 0.5, ease(t, 37.45, 37.8)) : t < T0 ? lerp(0.5, 0.62, ease(t, 37.8, T0)) : lerp(0.62, 0, ease(t, T0, T0 + 0.15));
    const pulo = t > T0 ? Math.sin(Math.PI * ar) * 0.45 : 0, leanAr = -6 * Math.sin(Math.PI * ar);
    let pose = t < 36.65 ? misturaPose(SOLTO, CAPA_PEGA, pega) : misturaPose(CAPA_PEGA, CAPA_JOGA, joga);
    if (t > 37.3) pose = misturaPose(CAPA_JOGA, CELEBRA, ease(t, 37.45, 38.1));
    bart({ abre: 1, look: 0.2, cima: 0.2, capa: solta ? false : CAPA_COR, chao, lean: leanAr, ...pose, sorri: true }, pulo);
    if (solta) {   // [rev 5] em T_SAI o pano 3D entra embolado no ombro direito (fora do rosto) no mesmo quadro em que a capa sai do cartão
      const P0 = pontoPose('bart', 470, 470, { chao: 1 }); P0.x += 0.25;
      if (t < T_CAPA) capa3(P0, 0, t, 0);
      else if (t < T_POUSA) { const k = (t - T_CAPA) / (T_POUSA - T_CAPA), P = P0.clone().lerp(CAPA_CHAO, k); P.y = lerp(P0.y, CAPA_CHAO.y, k * k) + 0.35 * Math.sin(Math.PI * k);
        capa3(P, k, t, 0.35 * k); }
      else capaNoChao(t);
    }
  } else if (t < 41.3) {
    // ——— 16 · "chegou perto, e Jesus perguntou bem direto:": câmera fixa; Bartimeu atravessa até Jesus, tateando com as mãos abertas; Jesus o recebe de palmas abertas ———
    _cena = '16 chegou perto'; _foco = ['bart', 'jesus']; _alt = 0.25; _prot = 'bart';
    L = ambiente(AMB.quente);
    camAt([-1.05, 1.7, 10.0], [-1.05, 0.95, 0.9], 40);
    const k = clamp((t - T_ANDA0) / (T_ANDA1 - T_ANDA0)), anda = t > T_ANDA0 && t < T_ANDA1;
    const bx = lerp(BX, BE[0], k), bz = lerp(BZ, BE[1], k);
    pessoa('bart', bx, bz, { ...CEGO, abre: 1, sorri: true, look: -0.6, cima: 0.15, ...misturaPose(CELEBRA, TATEIA, ease(t, 38.75, 39.0)), ...(anda ? passo(t, 8) : {}) }, L);
    const rec = ease(t, 39.6, 40.0);
    pessoa('jesus', JS[0], JS[1], { e: fala(t, 39.84, 41.2, 'falaCalmo', 'calmo'), blink: false, look: 0.6, ...misturaPose(SOLTO, PALMAS_S, rec) }, L);
    pessoa('pedro', JS[0] - 0.75, JS[1] - 1.0, { e: 'focus', blink: B(t, 2), look: 0.6, ...SOLTO }, L);
    pessoa('joao', JS[0] + 0.35, JS[1] - 1.45, { e: 'focus', blink: B(t, 3), look: 0.5, ...SOLTO }, L);
    capaNoChao(t);
  } else if (t < 43.45) {
    // ——— 17 · "'O que você quer que eu faça por você?'": Jesus de perto (≥40%), palmas abertas, falando manso ———
    _cena = '17 o que quer'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = ambiente(AMB.quente);
    camMove(t, 41.3, 43.45, [JS[0] - 0.2, 1.6, JS[1] + 3.3], [JS[0] - 0.18, 1.6, JS[1] + 3.15], [JS[0], 1.2, JS[1]], [JS[0], 1.2, JS[1]], 40);
    pessoa('jesus', JS[0], JS[1], { e: fala(t, 41.33, 43.0, 'falaCalmo', 'calmo'), blink: false, look: 0.6, ...PALMAS_S }, L);
  } else if (t < 46.2) {
    // ——— 18 · "e ele: 'Mestre, eu quero ver'": plano a dois: Bartimeu DE PÉ, inclinado para Jesus, pede de mãos juntas no peito; olhos de cego fixos, só a boca fala ———
    _cena = '18 quero ver'; _foco = ['bart', 'jesus']; _alt = 0.25; _prot = 'bart';
    L = ambiente(AMB.quente);
    const cx18 = (JS[0] + BE[0]) / 2 + 0.05;
    camMove(t, 43.45, 46.2, [cx18 + 0.45, 1.75, BE[1] + 4.95], [cx18 + 0.43, 1.74, BE[1] + 4.85], [cx18 + 0.04, 1.05, BE[1] - 0.2], [cx18 + 0.04, 1.05, BE[1] - 0.2], 40);
    pessoa('jesus', JS[0], JS[1], { e: 'calmo', blink: false, look: 0.7, ...PALMAS_S }, L);
    // [rev 1] DE PÉ (nada de ajoelhado de frente): inclinado 8° na direção de Jesus, as mãos juntas no peito
    const maos = ease(t, 43.6, 44.0), incl = ease(t, 43.5, 44.0);
    pessoa('bart', BE[0], BE[1], { e: fala(t, 44.13, 45.9, 'falaCego', 'abrindoCego'), suplica: true, abre: 1, ve: 0, blink: false, look: -0.5, cima: 0.35, lean: -8 * incl, ...misturaPose(TATEIA, MAOS, maos) }, L);
  } else if (t < 49.4) {
    // ——— 19 · "Jesus só disse: 'Vai, sua fé te salvou'": Jesus de perto (≥40%); em "vai" estende a palma para ele; em "salvou" sorri ———
    _cena = '19 sua fe'; _foco = ['jesus']; _alt = 0.4; _prot = 'jesus';
    L = ambiente(AMB.quente);
    camMove(t, 46.2, 49.4, [JS[0] + 0.45, 1.5, JS[1] + 3.2], [JS[0] + 0.42, 1.5, JS[1] + 3.0], [JS[0] + 0.05, 1.2, JS[1]], [JS[0] + 0.05, 1.2, JS[1]], 40);
    const vai = ease(t, 47.35, 47.7);
    pessoa('jesus', JS[0], JS[1], { e: t < 48.5 ? fala(t, 46.24, 48.5, 'falaCalmo', 'calmo') : fala(t, 48.5, 49.2, 'falaFeliz', 'alegre'), blink: false, look: 0.7, ...misturaPose(SOLTO, PALMA_D, vai) }, L);
  } else if (t < 52.65) {
    // ——— 20 · (TÍTULO) "na mesma hora ele voltou a enxergar": Bartimeu de pé, grande (≥40%); uma luz quente e mansa cresce ATRÁS dele; em "voltou a enxergar" a pupila cinza vira pupila que enxerga (rampa de 0,8 s, sem flash);
    //      depois agacha e dá um pulo de alegria, de braços abertos para o alto ———
    _cena = '20 ENXERGA (titulo)'; _foco = ['bart']; _alt = 0.4; _prot = 'bart'; _titulo = true;
    L = ambiente(AMB.quente);
    // [rev 1/7] de pé, as mãos no peito; a câmera chega de 3,2 m a 2,6 m com ease enquanto a visão volta; ve > 0,4 = olhos arregalados de olhar fixo,
    //   pupila PRETA com brilho; em 51,9 vira 'alegre'; depois AGACHA (51,95–52,1) e pula 0,4 m de braços abertos
    const dz = lerp(3.2, 2.6, ease(t, 50.9, 51.8));
    camAt([BE[0] + 0.25, 1.55, BE[1] + dz], [BE[0] + 0.03, 1.42, BE[1]], 40);
    const luz = ease(t, 49.9, 51.6), ve = ease(t, 50.95, 51.75), T1 = 52.1, ar = clamp((t - T1) / 0.45);
    const agacha = t < T1 ? 0.3 * ease(t, 51.95, T1) : 0.3 * (1 - ease(t, T1, T1 + 0.1)), pulo = t > T1 ? Math.sin(Math.PI * ar) * 0.45 : 0;
    const maos = misturaPose(MAOS, CELEBRA, ease(t, 51.95, 52.25)), incl = 1 - ease(t, 50.9, 51.5);
    const exp = t < 51.9 ? { e: 'abrindoCego', abre: 1, ve, look: lerp(-0.5, 0, ve) } : { e: 'alegre', look: 0 };
    pessoa('bart', BE[0], BE[1], { ...exp, blink: false, cima: lerp(0.35, 0.05, ve), lean: -8 * incl, ajoelhado: agacha, ...maos }, L, pulo);
    { const Pp = pontoPose('bart', 300, 600, { ajoelhado: agacha, lean: -8 * incl }); glowAtras(Pp.x, Pp.y + pulo, Pp.z, 0.6, 3.2, 0.42 * luz, 3.6); }   // [051] o peito real da pose (ajoelhado→de pé, com o pulo)
  } else if (t < 54.6) {
    // ——— 21 · "e já foi seguindo Jesus pelo caminho": câmera fixa na estrada; Jesus anda na frente e Bartimeu vai ATRÁS dele, olhando para ele, atravessando o quadro; a capa e a tigela ficaram no chão ———
    _cena = '21 seguindo'; _foco = ['jesus', 'bart']; _alt = 0.25; _prot = 'bart';
    L = ambiente(AMB.quente);
    const x0 = -1.6, v = 0.9, xb = x0 + v * (t - 52.65), xj = xb + 0.95;
    camAt([-0.27, 1.6, RZ + 0.75 + 8.9], [-0.27, 1.0, RZ + 0.4], 40);
    pessoa('jesus', xj, RZ + 0.35, { e: 'alegre', blink: B(t, 1), look: -0.5, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('bart', xb, RZ + 0.75, { e: 'alegre', blink: false, look: 0.6, ...misturaPose(SOLTO, ABRE, 0.3), ...passo(t, 6.5, 1.5) }, L);
    capaNoChao(t);
  } else if (t < 56.75) {
    // ——— 22 · "como quem acabou de ganhar o mundo de volta": Bartimeu andando, de perto, olhando tudo em volta; em "mundo" abre os braços ———
    _cena = '22 mundo de volta'; _foco = ['bart']; _alt = 0.4; _prot = 'bart';
    L = ambiente(AMB.quente, AMB.tarde, ease(t, 54.6, 56.7));
    const xb = 0.15 + 0.9 * (t - 54.6);
    camAt([xb + 0.2, 1.5, RZ + 0.75 + 3.0], [xb + 0.05, 1.15, RZ + 0.75], 40);
    const abre = ease(t, 55.1, 55.55);
    pessoa('bart', xb, RZ + 0.75, { e: 'alegre', blink: false, look: Math.sin((t - 54.6) * 2.2) * 0.8, cima: 0.3 * Math.max(0, Math.sin((t - 54.6) * 1.6)), ...misturaPose(SOLTO, ABRE, abre), ...passo(t, 6.5, 1.5) }, L);
  } else if (t < 59.0) {
    // ——— 23 · "no fim, fica aquela sensação": a estrada no fim da tarde; Jesus e Bartimeu andando lado a lado (a câmera acompanha), ele olha para Jesus, sorrindo ———
    _cena = '23 no fim'; _foco = ['jesus', 'bart']; _alt = 0.25; _prot = 'bart';
    L = ambiente(AMB.tarde);
    const xb = 2.2 + 0.85 * (t - 56.75);
    camAt([xb + 0.45, 1.5, RZ + 5.4], [xb + 0.45, 1.12, RZ + 0.35], 40);
    pessoa('jesus', xb + 0.9, RZ + 0.2, { e: 'alegre', blink: B(t, 1), look: -0.6, ...SOLTO, ...passo(t, 6.5) }, L);
    pessoa('bart', xb, RZ + 0.55, { e: 'alegre', blink: false, look: 0.7, ...SOLTO, ...passo(t, 6.5, 1.5) }, L);
  } else {
    // ——— 24 · "tem grito que ninguém consegue abafar quando é de verdade": Bartimeu de perto; em "grito" ergue os braços e solta um grito de alegria (olhos fixos, só a boca); depois sorri; luz quente de fim de tarde ATRÁS dele ———
    _cena = '24 grito'; _foco = ['bart']; _alt = 0.4; _prot = 'bart';
    L = ambiente(AMB.tarde);
    const P = [4.4, RZ + 0.55];
    camMove(t, 59.0, DUR, [P[0] - 0.3, 1.5, P[1] + 3.0], [P[0] - 0.3, 1.5, P[1] + 2.8], [P[0] - 0.05, 1.18, P[1]], [P[0] - 0.05, 1.18, P[1]], 40);
    const ergue = ease(t, 59.0, 59.35);
    pessoa('jesus', P[0] + 1.1, P[1] - 0.6, { e: 'alegre', blink: B(t, 1), look: -0.7, ...SOLTO }, L);
    pessoa('bart', P[0], P[1], { e: 'alegre', blink: false, look: 0.1, cima: 0.4 * ergue, ...misturaPose(SOLTO, CELEBRA, ergue) }, L);
    glowAtras(P[0], 1.3, P[1], 0.6, 3.0, 0.22 * ease(t, 59.2, 60.4), 3.4);
  }
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) GLOWS.forEach(m => m.visible = false);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco);
  r.brilho = brilhoQuadro(); r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.foco.forEach(q => { delete q.F; delete q.rr; }); return r; };
window._cards = cards;
render(0);
window.READY = true;
