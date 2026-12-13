// 017 · O batismo de Jesus — estilo Cartoon 3D. Sem texto, letras ou números. Deus só como LUZ; o Espírito = a pomba 2D (a mesma de 003).
// Mesmo João Batista (roupa de pelos de camelo) e mesmo rio Jordão (juncos, palmeiras, deserto) de 003; Jesus adulto como em 002/003.
// Sem pisca-pisca: o céu se abre (nuvens se afastam) e a luz cresce de forma contínua. Linha do tempo = narração (017_batismo-jesus.mp3).
// Um lugar só: o rio corre da esquerda para a direita; margem de areia na frente (z > 1,5), água (z de -16 a 1,5), margem do outro lado com juncos e palmeiras.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 52.72;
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
scene.fog = new THREE.Fog('#e8dcc4', 120, 420);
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
const glowMat = (cv, o = 0) => new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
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
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);

// ——— o rio Jordão no deserto ———
const MARGEM = 1.5;
const chaoTx = (cor, rep) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,210' : '150,100,60'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const aguaTx = textura('#3f8fc8', g => { for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(200,236,255,${.25 + rnd(i) * .3})`; g.beginPath(); g.ellipse(rnd(i * 3) * 512, rnd(i * 7) * 512, 30 + rnd(i) * 40, 3, 0, 0, 7); g.fill(); } }, 1); aguaTx.repeat.set(24, 4);
function palmeira(x, z, h) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon(i % 2 ? '#4f8a3a' : '#6aa04a')), x + 0.25 + Math.cos(a) * 0.8, h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function junco(x, z, s = 1) { for (let k = 0; k < 5; k++) { const c = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.04 * s, (0.9 + rnd(x * 7 + z * 3 + k) * 0.6) * s, 4), toon(k % 2 ? '#5a9a3e' : '#7ab04a')), x + (k - 2) * 0.09 * s, 0.45 * s, z + rnd(k + x) * 0.1, 0.01); c.rotation.z = (k - 2) * 0.12; } }
{
  // margem da frente (areia), a água, a outra margem
  const areia = new THREE.Mesh(new THREE.PlaneGeometry(260, 60), toon('#ffffff', { map: chaoTx('#dcbc88', 30) })); areia.rotation.x = -Math.PI / 2; add(scene, areia, 0, 0.012, MARGEM + 30, 0);
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(260, 17.5), toon('#ffffff', { map: aguaTx, emissive: new THREE.Color('#1c5a8a'), emissiveIntensity: 0.45 })); agua.rotation.x = -Math.PI / 2; add(scene, agua, 0, 0.02, MARGEM - 8.75, 0);
  const outra = new THREE.Mesh(new THREE.PlaneGeometry(400, 260), toon('#ffffff', { map: chaoTx('#d8b07a', 40) })); outra.rotation.x = -Math.PI / 2; add(scene, outra, 0, 0.015, -16 - 130, 0);
  // beira de terra molhada nas duas margens
  for (const z of [MARGEM, -16]) add(scene, new THREE.Mesh(new THREE.BoxGeometry(260, 0.08, 0.3), toon('#b08a5a')), 0, 0.03, z, 0);
  // juncos: muitos na outra margem; na margem da frente, só longe da ação
  for (let i = 0; i < 70; i++) junco(-30 + i * 0.85 + rnd(i) * 0.4, -16.3 - rnd(i * 2) * 0.6, 1.3);
  for (let i = 0; i < 16; i++) { const x = (i < 8 ? -12 + i * 0.9 : 6.5 + (i - 8) * 0.9) + rnd(i * 3) * 0.3; junco(x, MARGEM + 0.25 + rnd(i * 5) * 0.3, 0.9); }
  // palmeiras
  for (const [x, z, h] of [[-7, -18, 4.4], [-3.6, -20.5, 3.8], [4.2, -18.5, 4.6], [7.6, -21, 3.8], [11.5, -18.2, 4.2], [-11.5, -19.5, 4.6], [1.0, -23, 3.6], [-16, -18.5, 4.0], [16, -19.5, 4.4]]) palmeira(x, z, h);
  palmeira(-8.5, MARGEM + 3.2, 4.0); palmeira(10.5, MARGEM + 3.8, 4.2);
  // pedras na margem da frente
  for (const [x, z, s] of [[-5.2, 2.4, .35], [-6.4, 3.0, .5], [7.0, 2.2, .4], [8.2, 3.4, .6], [-3.6, 5.5, .3]]) add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), toon('#a9805a')), x, s * .45, z);
  // montanhas do deserto ao fundo (como em 003)
  for (const [x, z, s, h, c] of [[-40, -110, 30, 14, '#b98a62'], [-5, -130, 40, 20, '#a97a56'], [35, -115, 34, 16, '#c4925f'], [70, -120, 30, 12, '#b98a62'], [-80, -120, 30, 16, '#a97a56']]) add(scene, new THREE.Mesh(new THREE.ConeGeometry(s, h, 7), toon(c)), x, h / 2, z, 0.2);
}

// ——— as nuvens que se abrem (duas cortinas, uma para cada lado) ———
const NUVEM_Y = 11, NUVEM_Z = -18;
const NUVENS = [new THREE.Group(), new THREE.Group()]; NUVENS.forEach(g => scene.add(g));
{
  const branco = toon('#ffffff'), sombra = toon('#e6ecf6');
  NUVENS.forEach((G, s) => {
    const sg = s ? 1 : -1;
    for (let c = 0; c < 5; c++) {
      const cx = sg * (1.6 + c * 3.4), cy = NUVEM_Y + (c % 2) * 0.8 + rnd(c * 3 + s) * 0.6, cz = NUVEM_Z - rnd(c + s * 7) * 2;
      for (let k = 0; k < 6; k++) { const r = 1.3 + rnd(c * 11 + k + s * 5) * 0.9, m = add(G, new THREE.Mesh(esfera(r, 18, 12), k < 4 ? branco : sombra), cx + (k - 2.5) * 0.9, cy + (k % 3 === 1 ? 0.6 : 0) - (k > 3 ? 0.4 : 0), cz + (k % 2) * 0.6, 0.09); m.scale.y = 0.62; }
    }
  });
}
const GAP_GLOW = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 236, 180))); GAP_GLOW.renderOrder = -2; scene.add(GAP_GLOW);
// raio de luz: do vão no céu até a pessoa (quadrilátero com bordas suaves), desenhado antes dos personagens
const raioCv = (() => { const c = canvas(64, 256), g = c.getContext('2d'); for (let x = 0; x < 64; x++) { const u = Math.abs(x - 31.5) / 32, a = Math.pow(1 - u * u, 2); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, `rgba(255,246,214,${a})`); gr.addColorStop(1, `rgba(255,236,190,${a * 0.7})`); g.fillStyle = gr; g.fillRect(x, 0, 1, 256); } return c; })();
const RAIO = (() => {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 1, 1, 1, 0, 0, 1, 0]), 2));
  geo.setIndex([0, 2, 1, 1, 2, 3]);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex(raioCv), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  m.renderOrder = -1; m.frustumCulled = false; scene.add(m); return m;
})();
function raio(top, bot, k, o, wTop = 3.2, wBot = 1.25) {
  RAIO.visible = k > 0.001 && o > 0.001; if (!RAIO.visible) return;
  const b = top.clone().lerp(bot, k), wb = lerp(wTop, wBot, k), p = RAIO.geometry.attributes.position;
  p.setXYZ(0, top.x - wTop / 2, top.y, top.z); p.setXYZ(1, top.x + wTop / 2, top.y, top.z); p.setXYZ(2, b.x - wb / 2, b.y, b.z); p.setXYZ(3, b.x + wb / 2, b.y, b.z);
  p.needsUpdate = true; RAIO.material.opacity = o;
}
// raios suaves que se espalham do vão (a voz do céu): um leque virado para a câmera
const RAIOS = new THREE.Group(); scene.add(RAIOS);
{
  const c = canvas(64, 256), g = c.getContext('2d');
  for (let x = 0; x < 64; x++) { const u = Math.abs(x - 31.5) / 32, a = Math.pow(1 - u * u, 3); const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, `rgba(255,244,205,${a})`); gr.addColorStop(1, 'rgba(255,244,205,0)'); g.fillStyle = gr; g.fillRect(x, 0, 1, 256); }
  const map = tex(c);
  for (let i = 0; i < 9; i++) {
    const geo = new THREE.PlaneGeometry(1.4 + (i % 2) * 0.6, 20); geo.translate(0, -10, 0);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    m.rotation.z = (i - 4) * 0.27; m.renderOrder = -1; RAIOS.add(m);
  }
}
const GAP = new THREE.Vector3(0.2, NUVEM_Y - 0.4, NUVEM_Z - 1);

// ——— a pomba: desenho 2D no traço dos personagens (igual a 003) ———
const pombaCv = canvas(480, 360), pombaTx = tex(pombaCv), pg = pombaCv.getContext('2d');
const POMBA = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.6), new THREE.MeshBasicMaterial({ map: pombaTx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); POMBA.renderOrder = 5; scene.add(POMBA);
function desenhaPomba(bate) {
  const g = pg; g.clearRect(0, 0, 480, 360); g.lineJoin = 'round'; g.lineCap = 'round';
  const glow = g.createRadialGradient(240, 190, 30, 240, 190, 230); glow.addColorStop(0, 'rgba(255,248,210,.55)'); glow.addColorStop(1, 'rgba(255,248,210,0)'); g.fillStyle = glow; g.fillRect(0, 0, 480, 360);
  const asa = (s) => { g.beginPath(); g.moveTo(240, 190); const y = 190 - 150 * bate * s; g.quadraticCurveTo(240 - 20, y, 240 - 150, 190 - 120 * bate + 40 * (1 - bate)); g.quadraticCurveTo(160, 220, 240, 210); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); };
  g.beginPath(); g.moveTo(150, 205); g.lineTo(80, 180); g.lineTo(85, 240); g.closePath(); g.fillStyle = '#f2f2f2'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  asa(1);
  g.beginPath(); g.ellipse(230, 210, 100, 52, -0.1, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 11; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(330, 170, 42, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(366, 166); g.lineTo(402, 178); g.lineTo(366, 190); g.closePath(); g.fillStyle = '#f29a3a'; g.fill(); g.lineWidth = 8; g.stroke();
  g.beginPath(); g.arc(342, 162, 8, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
  g.globalAlpha = 0.9; asa(0.6); g.globalAlpha = 1;
  pombaTx.needsUpdate = true;
}
function pomba(x, y, z, s, bate) { POMBA.visible = true; POMBA.position.set(x, y, z); POMBA.scale.setScalar(s); POMBA.quaternion.copy(cam.quaternion); desenhaPomba(bate); }

// ——— anéis na água e gotas ———
const ANEIS = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 40), new THREE.MeshBasicMaterial({ color: '#e8f8ff', transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
const GOTAS = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: '#9ad8ff' })); scene.add(m); return m; });
// [instante, x, z]
const ANEL_EV = [[8.7, 0.3, 0.45], [9.15, 0.3, 0.45], [10.75, 0.3, 0.45], [11.3, 0.3, 0.45], [26.95, 0.45, 0.3], [28.05, 0.45, 0.3]];
function aneis(t) {
  let i = 0; for (const m of ANEIS) m.visible = false;
  for (const [t0, x, z] of ANEL_EV) { if (t < t0 || t > t0 + 1.3) continue; const m = ANEIS[i++ % ANEIS.length], k = (t - t0) / 1.3; m.visible = true; m.position.set(x, 0.035, z); m.scale.setScalar(0.7 + k * 2.4); m.material.opacity = 0.85 * (1 - k); }
}
const RESP = [[9.1, 0.3, 0.45], [11.25, 0.3, 0.45], [28.0, 0.45, 0.3]];
function respingo(t) {
  GOTAS.forEach(m => m.visible = false);
  const ev = RESP.find(([t0]) => t >= t0 && t < t0 + 0.6); if (!ev) return;
  const [t0, x, z] = ev, k = (t - t0) / 0.6;
  GOTAS.forEach((m, i) => { const a = i / 16 * Math.PI * 2, sd = Math.cos(a) >= 0 ? 1 : -1; m.visible = true; m.position.set(x + sd * (0.38 + Math.abs(Math.cos(a)) * 0.15 + k * 0.35), 0.25 + k * 0.55 - k * k * 0.9 + (i % 3) * 0.06, z + Math.sin(a) * 0.2 + 0.15); });
}

// ——— personagens ———
const ELENCO = {
  joao: { pele: '#c9946a', manto: '#8a6440', pelos: true, faixa: '#4a2c18', cabelo: '#2a1a10', estilo: 'longo', barba: '#2a1a10' },
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  povo1: { pele: '#d9a87e', manto: '#5e7fa8', faixa: '#b5603c', cabelo: '#3a2418', estilo: 'curto' },
  povo2: { pele: '#b98a62', manto: '#a85e5e', barra: '#e6d3b0', cabelo: '#1e1612', estilo: 'longo', cilios: true },
};
const HD = { joao: 2, jesus: 2, povo1: 1.5, povo2: 1.5 };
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
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const ERGUE = { armL: 2.5, bendL: 0.3, armR: 2.5, bendR: 0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const ABRE = { armL: 0.8, bendL: -0.35, armR: 0.8, bendR: -0.35 };   // braços abertos, baixos, palmas para a frente
const QUIETO = { armL: 0.45, bendL: -1.75, armR: 0.45, bendR: -1.75 }; // mãos juntas na frente da cintura
const PEITO_L = { armL: 0.35, bendL: -2.5 };   // mão esquerda no peito
const PEITO_R = { armR: 0.35, bendR: -2.5 };   // mão direita no peito

// figurantes com desenhos prontos (meia resolução)
const mkTx = (p, D) => { const cv = canvas(400, 500), g = cv.getContext('2d'); g.scale(0.5, 0.5); g.translate(100, 0); drawRobed(g, p, D); return tex(cv); };
const mkCard = () => { const geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return m; };
function figurante(m, x, z, map, luzc, y = 0, s = 1) { m.visible = true; m.position.set(x, y, z); m.scale.setScalar(s); m.material.map = map; m.material.needsUpdate = true; m.material.color.set(luzc); encara(m); }
const POVO_D = [
  { pele: '#c99a72', manto: '#4f7a46', barra: '#e6d3b0', cabelo: '#2a1d16', barba: '#2a1d16', estilo: 'curto', turbante: '#c8b088', turbante2: '#8a6a3a' },
  { pele: '#e2b48c', manto: '#c0703a', faixa: '#e6d3b0', cabelo: '#6b4a30', estilo: 'longo', capuz: '#8a4a7a', cilios: true },
  { pele: '#b98a62', manto: '#2a6a6a', barra: '#f2c230', cabelo: '#e8e4dc', barba: '#e8e4dc', estilo: 'curto' },
  { pele: '#d9a87e', manto: '#7a3a6a', barra: '#e6d3b0', cabelo: '#3a2418', estilo: 'curto' },
  { pele: '#e2b98f', manto: '#d8a83a', faixa: '#7a4a20', cabelo: '#4a2c1a', estilo: 'longo', cilios: true },
  ELENCO.povo1,
];
const POVO = POVO_D.map(D => ({
  fila: mkTx({ e: 'focus', look: -1, ...QUIETO }, D),
  olha: mkTx({ e: 'focus', look: 1, ...QUIETO }, D),
  surpr: mkTx({ e: 'surprised', look: 0, ...MAOS }, D),
  feliz: mkTx({ e: 'happy', look: 0, ...MAOS }, D),
  aj: mkTx({ e: 'sereno', look: 0, ajoelhado: true, aceno: 12, ...MAOS }, D),
  ajP: mkTx({ e: 'sereno', look: 0, ajoelhado: true, aceno: 12, ...MAOS }, D),   // de joelhos, mãos no peito
  ajF: mkTx({ e: 'sereno', look: 0, ajoelhado: true, aceno: 12, ...MAOS }, D),
}));
const POVO_M = POVO_D.map(() => mkCard());
// a fila na margem (antes de Jesus chegar): povo2 (cartão próprio) e os figurantes 0..4
const FILA_X = [2.35, 3.2, 4.05, 4.9], FILA_Z = 2.25;
// a multidão na margem, dos dois lados (depois do batismo)
const MULT = [[-1.2, 3.0], [-1.85, 2.4], [-2.45, 2.95], [1.2, 3.0], [1.85, 2.4], [2.45, 2.95]];

// ——— câmera ———
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1 || p0, l0, l1 || l0, fov]);
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a));
  cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k));
  cam.up.set(0, 1, 0);
  cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k), lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
const JX = -0.5, JZ = 0.45, AG = -0.42;   // João no rio; AG = quanto o corpo afunda (água pelas coxas)
const SX = 0.5, SZ = 0.3;                 // Jesus no rio, ao lado de João
// 1 · João no deserto, junto ao Jordão (chega nele até "João", 2,40)
P(0, 2.4, [2.0, 6.5, 19], [JX + 0.15, 1.35, 4.4], [1.6, 1.4, -6], [JX, 1.05, 0], 46);
P(2.4, 4.56, [JX + 0.15, 1.35, 4.4], [JX + 0.12, 1.3, 4.0], [JX, 1.05, 0], [JX, 1.05, 0], 46);
// 2 · "vibe intensa, chamando geral pra mudar de vida"
P(4.56, 8.0, [JX + 0.05, 1.2, 3.6], [JX + 0.05, 1.2, 3.3], [JX, 1.1, 0], null, 44);
// 3 · "mergulhando o povo no rio Jordão"
P(8.0, 9.6, [0.05, 1.35, 5.2], [0.05, 1.3, 4.95], [0.05, 0.8, 0], null, 44);
// 4 · "um por um": a fila na margem, um entra na água
P(9.6, 11.44, [0.85, 3.0, 12.4], [0.85, 2.9, 12.0], [0.85, 0.9, 0.5], null, 55);
// 5 · Jesus chega no meio da fila; "bem quieto"
P(11.44, 13.9, [4.55, 1.9, 8.6], [4.4, 1.85, 8.0], [4.5, 1.0, 1.5], [4.3, 1.0, 1.5], 52);
P(13.9, 15.2, [4.05, 1.5, 7.9], [4.05, 1.48, 7.5], [4.05, 1.1, 2.2], null, 44);
// 6 · "pede pra ser batizado também" (os dois no rio)
P(15.2, 17.0, [0.0, 1.3, 5.9], [0.0, 1.3, 5.65], [0.0, 0.9, 0], null, 42);
// 7 · "João fica travado"
P(17.0, 18.45, [JX - 0.12, 1.12, 3.0], [JX - 0.12, 1.12, 2.75], [JX - 0.05, 1.0, 0], null, 42);
// 8 · "não, para, era pra ser o contrário… juro"
P(18.45, 21.76, [-0.05, 1.3, 5.8], [-0.05, 1.3, 5.55], [-0.05, 0.9, 0], null, 42);
// 9 · "Jesus só insiste"
P(21.76, 23.12, [SX + 0.12, 1.12, 3.0], [SX + 0.12, 1.12, 2.8], [SX + 0.05, 1.0, 0], null, 42);
// 10 · "com aquela calma que desarma qualquer pessoa"
P(23.12, 25.76, [0.0, 1.3, 5.9], [0.0, 1.28, 5.6], [0.0, 0.9, 0], null, 42);
// 11 · "João vai e batiza"; "quando Jesus sai da água"
P(25.76, 29.1, [0.05, 1.1, 5.7], [0.05, 1.05, 5.4], [0.05, 0.7, 0], null, 44);
// 12 · "o céu literalmente se abre" (de baixo, olhando para cima)
P(29.1, 31.2, [0.35, 0.45, 4.4], [0.35, 0.5, 4.2], [0.1, 4.6, -10], [0.1, 5.2, -10], 58);
// 13 · "como se alguém tivesse rasgado uma cortina invisível ali em cima"
P(31.2, 34.8, [0.1, 3.0, 14.0], [0.1, 2.8, 13.2], [0.1, 4.6, -6], [0.1, 4.4, -6], 58);
// 14 · "e o mais doido?": o povo na margem, espantado
P(34.8, 36.08, [1.85, 1.35, 7.3], [1.85, 1.35, 7.0], [1.85, 1.15, 2.6], null, 44);
// 15 · "o Espírito desce como uma pomba, bem ali"
P(36.08, 39.07, [0.0, 0.85, 3.9], [0.0, 0.9, 3.7], [0.05, 2.0, -2], [0.05, 1.8, -2], 52);
// 16 · "na frente de todo mundo"
P(39.07, 40.72, [0.0, 2.3, 12.0], [0.0, 2.25, 11.5], [0.0, 1.5, 0], null, 58);
// 17 · "e uma voz do céu solta"
P(40.72, 42.59, [0.35, 0.45, 4.4], [0.35, 0.45, 4.6], [0.1, 5.0, -10], [0.1, 5.4, -10], 58);
// 18 · "este é meu filho amado"
P(42.59, 44.88, [SX + 0.15, 1.2, 2.7], [SX + 0.15, 1.2, 2.45], [SX + 0.1, 1.08, 0], null, 44);
// 19 · "eu fico pensando nisso": o povo de joelhos, Jesus no centro
P(44.88, 46.4, [JX - 0.22, 1.12, 3.0], [JX - 0.22, 1.12, 2.8], [JX - 0.15, 1.0, 0], null, 42);
// 20 · "dá um nó bom no peito": João com a mão no peito
P(46.4, 47.79, [2.0, 2.05, 6.9], [2.0, 2.0, 6.7], [1.75, 0.66, 2.0], null, 54);
// 21 · "momentos que parecem pequenos por fora": bem de longe
P(47.79, 50.72, [5.0, 13, 30], [4.4, 11.5, 27], [0.0, 0.6, -2], null, 40);
// 22 · "mas por dentro mudam tudo"
P(50.72, 54, [0.0, 1.25, 5.8], [0.0, 1.2, 5.3], [0.0, 1.0, 0], null, 42);

const AMB = {
  dia: { top: '#3f88dc', hor: '#cfe6f2', hs: '#fff4e6', hg: '#8a7a58', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },
  gloria: { top: '#4a86d8', hor: '#fff0cc', hs: '#fff0d4', hg: '#8a7a58', hi: 2.5, kc: '#ffe8c0', ki: 2.2, luz: '#fff4e2' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki;
  return a.luz;
}
const ambMix = (a, b, k) => { const o = {}; for (const c of Object.keys(a)) o[c] = typeof a[c] === 'number' ? lerp(a[c], b[c], k) : mixc(a[c], b[c], k); return o; };

// mergulho: [desce, fica embaixo até, sobe]; devolve 0..1 (1 = todo embaixo d'água)
const mergulho = (t, a, b) => ease(t, a, a + 0.32) * (1 - ease(t, b, b + 0.4));
const FUNDO = 1.9;   // quanto afunda a mais no mergulho (some inteiro)

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  for (const c of Object.values(cards)) c.m.visible = false;
  POVO_M.forEach(m => m.visible = false); POMBA.visible = false;
  aguaTx.offset.x = t * 0.03;

  // ——— o céu se abre ("se abre" 30,56; "rasgado" 32,16) e a luz desce ———
  const abre = 3.0 * ease(t, 29.6, 31.0) + 2.6 * ease(t, 32.0, 33.4);
  NUVENS[0].position.x = -abre; NUVENS[1].position.x = abre;
  const luzK = ease(t, 29.7, 31.0), calma0 = ease(t, 44.9, 46.2);
  GAP_GLOW.visible = luzK > 0.001; GAP_GLOW.position.copy(GAP).add(new THREE.Vector3(0, 0.4, -2.5)); GAP_GLOW.quaternion.copy(cam.quaternion);
  GAP_GLOW.scale.setScalar(5 + abre * 1.6); GAP_GLOW.material.opacity = 0.9 * luzK * (1 - 0.35 * calma0);
  const desce = ease(t, 30.5, 31.6);
  raio(GAP, new THREE.Vector3(SX, -0.1, SZ - 0.55), desce, 0.55 * desce * (1 + 0.15 * ease(t, 41.0, 42.0)));
  const calma = ease(t, 44.9, 46.2);
  const voz = ease(t, 40.9, 42.2) * (1 - 0.6 * calma);
  RAIOS.visible = voz > 0.001; RAIOS.position.copy(GAP).add(new THREE.Vector3(0, 0.5, 0)); RAIOS.quaternion.copy(cam.quaternion);
  RAIOS.children.forEach((m, i) => { m.rotation.z = (i - 4) * 0.27 + Math.sin(t * 0.35 + i) * 0.03; m.material.opacity = voz * (0.2 + 0.04 * Math.sin(t * 1.1 + i * 0.8)); });

  const A = ambMix(AMB.dia, AMB.gloria, luzK);
  let L = ambiente(A);
  const chave = (t >= 17.0 && t < 18.45) || (t >= 26.6 && t < 29.1) || (t >= 36.08 && t < 47.79) || t >= 50.72;
  const B = s => !chave && blinkAt(t, s);
  const LJ = mixc(L, '#fff6e0', luzK * 0.6);   // Jesus mais claro na luz

  // a fila / a multidão
  const fila = (t, dx = 0) => FILA_X.forEach((x, i) => figurante(POVO_M[i], x + dx, FILA_Z, POVO[i].fila, L));
  const multidao = (pose) => MULT.forEach(([x, z], i) => figurante(POVO_M[i], x, z, typeof pose === 'function' ? pose(i) : POVO[i][pose], L));

  // a pomba: desce pelo raio ("desce" 36,72; "pomba" 37,72) e pousa logo acima da cabeça de Jesus ("bem ali", 38,37)
  const POUSO = [SX + 0.02, 1.4, SZ - 0.02];
  if (t >= 36.3) {
    const d = ease(t, 36.3, 38.35);
    const x = lerp(SX - 0.6, POUSO[0], d), y = lerp(5.6, POUSO[1], d) + (d < 1 ? Math.sin(t * 5) * 0.05 : 0), z = lerp(-3.5, POUSO[2], d);
    const pousou = t >= 38.35;
    pomba(x, y, z, pousou ? 0.9 : 1.0, pousou ? 0.12 + 0.05 * Math.sin(t * 2) : 0.5 + 0.5 * Math.sin(t * 13));
  }

  if (t < 8.0) {
    // ——— 1–2 · João no Jordão, pregando; a fila na margem ———
    fila(t);
    pessoa('povo2', 1.5, FILA_Z, { e: 'focus', blink: B(4), look: -1, ...QUIETO }, L);
    let pj;
    if (t < 4.56) pj = { e: talk(t, 2.4, 4.4) ? 'talk' : 'focus', blink: B(1), look: 0.3, armL: 0.6, bendL: -0.5, armR: 1.1 + Math.sin(t * 2.2) * 0.15, bendR: -0.6 };
    else {
      const fala = talk(t, 4.56, 5.7) || talk(t, 5.92, 7.9);
      const geral = t >= 6.3 && t < 6.95, mudar = t >= 6.95;
      pj = { e: fala ? 'talk' : 'focus', blink: B(1), look: geral ? 1 : 0, rubor: 0.3,
        ...(geral ? { armL: 0.4, bendL: -0.4, armR: 1.75, bendR: 0.05 } : mudar ? { armL: 2.3 + Math.sin(t * 7) * 0.15, bendL: 0.3, armR: 2.3 - Math.sin(t * 7) * 0.15, bendR: 0.3 } : { armL: 1.6 + Math.sin(t * 6) * 0.25, bendL: -0.2, armR: 1.6 + Math.sin(t * 6 + 1) * 0.25, bendR: -0.2 }) };
    }
    pessoa('joao', JX, JZ, pj, L, AG);
  } else if (t < 9.6) {
    // ——— 3 · "mergulhando o povo": João segura as costas; a pessoa, de mãos juntas, desce e sobe ———
    const m = mergulho(t, 8.45, 9.0);
    // João põe a mão nas costas da pessoa e a inclina para trás até a água; ela desce de olhos fechados e sobe
    const volta = 1 - ease(t, 9.0, 9.4), desce = ease(t, 8.35, 8.8) * volta, inc = (12 * ease(t, 8.0, 8.35) + 14 * ease(t, 8.35, 8.8)) * volta;
    pessoa('joao', JX, JZ, { e: 'focus', blink: false, look: 1, lean: 6 * desce, armL: 0.5, bendL: -0.5, armR: 1.25 + 0.1 * desce, bendR: -0.2 - 0.2 * desce }, L, AG);
    pessoa('povo1', 0.15, JZ - 0.05, { e: t < 9.25 ? 'sereno' : 'happy', blink: false, look: -1, ...ORA, lean: inc, pingos: t > 9.0 ? t * 1.5 : undefined }, L, AG - m * 1.1);
  } else if (t < 11.44) {
    // ——— 4 · "um por um": quem foi batizado sai andando; o próximo entra; a fila anda ———
    const dx = -0.85 * ease(t, 9.7, 10.6);
    FILA_X.forEach((x, i) => figurante(POVO_M[i], x + (i < 3 ? dx : 0), FILA_Z, POVO[i].fila, L));
    const w1 = ease(t, 9.6, 11.2);
    pessoa('povo1', lerp(0.6, -1.7, w1), lerp(JZ, -0.6, w1), { e: 'happy', blink: B(3), look: -1, ...SOLTO, ...passo(t, 7), pingos: t * 1.5 }, L, AG);
    const z2 = lerp(FILA_Z, JZ, ease(t, 9.6, 10.35)), entra = AG * clamp((MARGEM + 0.1 - z2) / 1.0);
    const m = mergulho(t, 10.55, 11.0);
    pessoa('povo2', lerp(1.5, 0.3, ease(t, 9.6, 10.35)), z2, { e: m > 0.05 && t < 11.05 ? 'sereno' : 'focus', blink: false, look: -1, ...(t < 10.35 ? { ...QUIETO, ...passo(t, 7) } : ORA), lean: -14 * ease(t, 10.35, 10.55) }, L, entra - m * FUNDO);
    pessoa('joao', JX, JZ, { e: 'happy', blink: B(1), look: 1, armL: 0.5, bendL: -0.5, armR: t > 10.3 ? 1.15 - 0.5 * m : 0.4, bendR: t > 10.3 ? -0.6 : -0.4 }, L, AG);
  } else if (t < 15.2) {
    // ——— 5 · "do nada chega Jesus no meio da fila, bem quieto" ———
    // a fila abre um vão; o último (roxo) fica mais atrás, para Jesus passar sem se sobrepor a ele
    FILA_X.forEach((x, i) => figurante(POVO_M[i], i < 3 ? x - 0.85 : 5.65, FILA_Z, POVO[i].fila, L));
    const anda = t < 12.95, x = lerp(4.85, 4.15, ease(t, 11.44, 12.95)), z = lerp(3.0, FILA_Z + 0.05, ease(t, 12.3, 12.95));
    pessoa('jesus', x, z, { e: 'happy', blink: B(2), look: anda ? -0.6 : -0.3, ...(anda ? { ...SOLTO, ...passo(t, 7) } : QUIETO) }, L);
    pessoa('joao', JX, JZ, { e: 'focus', blink: B(1), look: 1, ...SOLTO }, L, AG);
  } else if (t < 25.76) {
    // ——— 6–10 · no rio, os dois: o pedido, a recusa humilde, a calma de Jesus ———
    let pj, ps;
    if (t < 17.0) {
      pj = { e: 'focus', blink: B(1), look: 1, ...SOLTO };
      ps = { e: talk(t, 15.36, 16.6) ? 'talk' : 'happy', blink: B(2), look: -1, ...PEITO_R, armL: 1.05, bendL: -0.45 };
    } else if (t < 18.45) {
      pj = { e: 'surprised', blink: false, look: 1, ...MAOS };
      ps = { e: 'happy', blink: false, look: -1, ...QUIETO };
    } else if (t < 21.76) {
      const nao = t < 19.4 ? Math.sin((t - 18.5) * 14) * 22 * (1 - ease(t, 19.1, 19.4)) : 0;
      const fala = talk(t, 18.55, 19.3) || talk(t, 19.44, 20.6) || talk(t, 20.9, 21.4);
      // gesto humilde: mãos no peito e balança a cabeça; cabeça baixa; "juro": bate a mão no próprio peito (eu é que preciso)
      const baixa = t >= 19.44 ? 16 * ease(t, 19.44, 19.8) : 0, juro = t >= 20.9;
      pj = { e: fala ? 'talk' : 'sad', blink: false, look: juro ? 0.6 : 0.3, nega: nao, aceno: baixa,
        ...(juro ? { armL: 0.8, bendL: -0.35, armR: 0.35 + 0.08 * Math.max(0, Math.sin((t - 20.9) * 10)), bendR: -2.5 } : { ...PEITO_L, ...PEITO_R }) };
      ps = { e: 'happy', blink: B(2), look: -1, ...QUIETO };
    } else if (t < 23.12) {
      pj = { e: 'sad', blink: B(1), look: 1, ...PEITO_L, armR: 0.3, bendR: -0.3 };
      const acena = t >= 22.3 && t < 23.0 ? Math.max(0, Math.sin((t - 22.3) * 9)) * 14 : 0;
      ps = { e: talk(t, 22.24, 22.95) ? 'talk' : 'happy', blink: false, look: -1, aceno: acena, armL: 1.0, bendL: -0.5, ...PEITO_R };
    } else {
      const desarma = t >= 24.16;
      const assente = t >= 24.6 && t < 25.5 ? Math.max(0, Math.sin((t - 24.6) * 9)) * 14 : 0;
      pj = desarma ? { e: 'happy', blink: B(1), look: 1, ...SOLTO, aceno: assente } : { e: 'sad', blink: B(1), look: 1, ...PEITO_L, armR: 0.3, bendR: -0.3 };
      ps = { e: t >= 23.6 && t < 24.2 ? 'sereno' : 'happy', blink: false, look: -1, ...ABRE };
    }
    pessoa('joao', JX, JZ, pj, L, AG);
    pessoa('jesus', SX, SZ, ps, L, AG);
  } else if (t < 29.1) {
    // ——— 11 · o batismo: João segura as costas de Jesus; mergulho breve; Jesus sai da água ———
    const m = mergulho(t, 26.62, 27.75);
    const saiu = t >= 28.1;
    pessoa('joao', JX, JZ, { e: t >= 26.4 && t < 28.1 ? 'sereno' : 'happy', blink: false, look: 1, armL: 0.5, bendL: -0.5, armR: t >= 26.1 ? 1.15 - 0.5 * m : 0.5, bendR: -0.6 }, L, AG);
    pessoa('jesus', SX, SZ, { e: t < 28.3 && t >= 26.2 ? 'sereno' : 'happy', blink: false, look: saiu ? 0 : -0.5, ...(saiu ? ABRE : ORA), lean: -12 * ease(t, 26.2, 26.6) * (1 - ease(t, 27.75, 28.2)), pingos: t > 27.9 ? t * 1.5 : undefined }, LJ, AG - m * FUNDO);
  } else {
    // ——— 12–22 · o céu aberto, a pomba, a voz; o povo; o fim ———
    const luzJ = ease(t, 30.6, 31.6);
    let ps = { e: 'happy', blink: false, look: 0, ...ABRE, brilho: 0.5 * luzJ, pingos: t < 31.2 ? t * 1.5 : undefined };
    let pj = { e: 'surprised', blink: B(1), look: 0.6, ...MAOS };
    if (t >= 42.59 && t < 44.88) ps = { e: 'happy', blink: false, look: 0, ...MAOS, brilho: 0.75 };
    if (t >= 44.88) { ps = { e: 'happy', blink: false, look: 0, ...ABRE, brilho: 0.6 + 0.3 * ease(t, 51.6, 52.4) }; pj = { e: 'happy', blink: B(1), look: 0.8, ...ORA }; }
    if (t >= 44.88 && t < 46.4) pj = { e: 'happy', blink: false, look: 0.8, ...(t >= 45.6 ? { ...PEITO_L, armR: 0.3, bendR: -0.3 } : ORA) };
    if (t >= 50.72) pj = { e: 'happy', blink: false, look: 0.8, ...PEITO_L, armR: 0.3, bendR: -0.3 };
    pessoa('jesus', SX, SZ, ps, LJ, AG);
    if (!(t >= 46.4 && t < 47.79)) pessoa('joao', JX, JZ, pj, L, AG);   // fora do plano do povo ajoelhado
    // o povo: espantado quando o céu abre; feliz com a pomba; de joelhos depois da voz
    // (só nos planos com a câmera atrás da multidão: nos planos baixos ela ficaria colada na lente)
    if (cam.position.z > 6.0) {
      if (t < 39.07) multidao('surpr');
      else if (t < 44.88) multidao(i => i % 2 ? POVO[i].feliz : POVO[i].surpr);
      else { const AJX = [-1.25, -1.8, -2.35, 1.25, 1.8, 2.35];   // de joelhos, o grupo fica mais junto
        MULT.forEach(([x, z], i) => figurante(POVO_M[i], AJX[i], z, i === 4 ? POVO[i].ajP : i % 2 ? POVO[i].ajF : POVO[i].aj, L)); }
    }
  }
  aneis(t); respingo(t);
  for (const c of Object.values(cards)) if (c.m.visible) encara(c.m);
  ceu.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
