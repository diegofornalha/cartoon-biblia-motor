// 016 · O nascimento de Jesus — estilo Cartoon 3D. Sem texto, letras ou números. Deus só como luz; anjos = silhuetas de luz sem rosto (toon2 D.luz).
// Para todas as idades: o bebê é enrolado em panos, modesto e terno. Nenhuma luz forte antes do anjo aparecer.
// Sem pisca-pisca: céu e luz mudam de forma contínua. Linha do tempo = narração (016_nascimento-jesus.mp3).
// Lugares: Nazaré por fora (x = -200), o quarto de Maria (x = -400), a estrada para Belém (x = 0),
// a rua de Belém à noite (x = 200), o estábulo (x = 400), o campo dos pastores (x = 600).
import * as THREE from './vendor/three.module.js';
import { drawRobed, bebe, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 63.84;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), k).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#a0c0e0', 300, 1000);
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
const somar = (c, o = 0.3) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const esfera = (r, ws = 18, hs = 12) => new THREE.SphereGeometry(r, ws, hs);
const cil = (r0, r1, h, n = 12) => new THREE.CylinderGeometry(r0, r1, h, n);

// ——— céu (segue a câmera) e estrelas ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; varying vec3 vd;
    void main(){ vec3 v = normalize(vd); float y = clamp(v.y,0.,1.); gl_FragColor = vec4(mix(hor, top, pow(y, .55)),1.); }`,
});
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); scene.add(ceu);
const ESTRELAS = (() => {
  const n = 520, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const a = rnd(i * 3.1) * Math.PI * 2, e = 0.06 + Math.pow(rnd(i * 7.7), 0.8) * 1.45, r = 500; pos[i * 3] = Math.cos(a) * Math.cos(e) * r; pos[i * 3 + 1] = Math.sin(e) * r; pos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * r; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ color: '#fff6dc', size: 3.2, sizeAttenuation: false, transparent: true, opacity: 0.9, depthWrite: false, fog: false }));
  scene.add(m); return m;
})();
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);

const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const gramaTx = (cor, rep = 10) => textura(cor, g => { for (let i = 0; i < 1400; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '200,230,150' : '40,70,30'},${.12 + rnd(i * 3) * .12})`; g.lineWidth = 3; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3, y - 12); g.stroke(); } }, rep);
function palmeira(x, z, h, y0 = 0) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function oliveira(x, z, s = 1, y0 = 0) {
  add(scene, new THREE.Mesh(cil(0.12 * s, 0.2 * s, 1.6 * s, 8), toon('#5a3e2e')), x, y0 + 0.8 * s, z, 0.02);
  for (let k = 0; k < 5; k++) add(scene, new THREE.Mesh(new THREE.IcosahedronGeometry(0.6 * s, 0), toon(['#5e7a4e', '#6f8a5a', '#53704a'][k % 3])), x + Math.cos(k * 1.7) * .45 * s, y0 + (1.8 + (k % 2) * .35) * s, z + Math.sin(k * 1.7) * .3 * s, 0.03);
}
const janelas = textura('#e0c08a', g => { g.fillStyle = 'rgba(90,60,30,.55)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
function casa(x, z, w, h, d, cor, porta = true) {
  add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, h + 0.1, z, 0.03);
  if (porta) add(scene, new THREE.Mesh(box(0.8, 1.5, 0.06), toon('#6a4228')), x + w * 0.2, 0.75, z + d / 2 + 0.02, 0.02);
}
// casas de noite: janelas amarelas que brilham (emissiveMap)
const janNoite = (() => {
  const c = canvas(256, 256), g = c.getContext('2d'), e = canvas(256, 256), ge = e.getContext('2d');
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256); ge.fillStyle = '#000'; ge.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2; i++) { g.fillStyle = '#ffcf70'; g.fillRect(50 + i * 110, 90, 44, 56); ge.fillStyle = '#ffb040'; ge.fillRect(50 + i * 110, 90, 44, 56); g.lineWidth = 6; g.strokeStyle = '#3a2a20'; g.strokeRect(50 + i * 110, 90, 44, 56); }
  return { map: tex(c), em: tex(e) };
})();
function casaNoite(x, z, w, h, d, cor, y0 = 0, emi = 1) {
  const front = toon(cor, { map: janNoite.map, emissive: new THREE.Color('#ffffff'), emissiveMap: janNoite.em, emissiveIntensity: emi }), side = toon(cor);
  add(scene, new THREE.Mesh(box(w, h, d), [side, side, side, side, front, side]), x, y0 + h / 2, z, 0.04);
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon(mixc(cor, '#6a4a30', 0.35))), x, y0 + h + 0.1, z, 0.03);
}
// Belém no alto do morro (de longe): casinhas brancas com janelas acesas
function belem(cx, cz, s = 1, y0 = 0) {
  add(scene, new THREE.Mesh(esfera(14 * s, 28, 14), toon('#7a7058')), cx, y0 - 8.5 * s, cz, 0.08).scale.set(1.6, 1, 1);
  for (let i = 0; i < 26; i++) { const a = rnd(i * 5.3) * Math.PI - Math.PI / 2, r = rnd(i * 3.7) * 11 * s, x = cx + Math.sin(a) * r * 1.4, z = cz + 4 * s - Math.abs(Math.cos(a)) * r * 0.5 - rnd(i) * 4 * s;
    const hy = y0 - 8.5 * s + Math.sqrt(Math.max(0, (14 * s) ** 2 - ((x - cx) / 1.6) ** 2 - (z - cz) ** 2)) - 0.4;
    const w = (1.6 + rnd(i * 9) * 1.4) * s, h = (1.4 + rnd(i * 11) * 1.6) * s; casaNoite(x, z, w, h, w, ['#e6dcc4', '#dccfb2', '#efe4cc'][i % 3], hy, 1.0); }
}

// ——— animais 3D toon: burro, boi, ovelha (de frente para +x) ———
function animal(tipo) {
  const G = new THREE.Group(); scene.add(G);
  const T = {
    burro: { rx: 0.62, ry: 0.32, rz: 0.29, legH: 0.6, legR: 0.075, cor: '#8e8a96', claro: '#e2dee6', escuro: '#4a4452' },
    boi: { rx: 0.82, ry: 0.44, rz: 0.4, legH: 0.55, legR: 0.11, cor: '#a8602e', claro: '#f2e4d0', escuro: '#5a3018' },
    ovelha: { rx: 0.42, ry: 0.3, rz: 0.3, legH: 0.3, legR: 0.055, cor: '#fbf8ee', claro: '#fbf8ee', escuro: '#3a3038' },
  }[tipo];
  const cor = toon(T.cor), claro = toon(T.claro), escuro = toon(T.escuro);
  const by = T.legH + T.ry * 0.75;
  const corpo = new THREE.Group(); corpo.position.y = by; G.add(corpo);
  if (tipo === 'ovelha') {
    add(corpo, new THREE.Mesh(esfera(1, 18, 12), cor), 0, 0, 0, 0.04).scale.set(T.rx, T.ry, T.rz);
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, b = (i % 3 - 1) * 0.6; add(corpo, new THREE.Mesh(esfera(0.15, 10, 8), cor), Math.cos(a) * T.rx * 0.85, Math.sin(b) * T.ry * 0.6 + 0.08, Math.sin(a) * T.rz * 0.85, 0.025); }
    for (let i = 0; i < 5; i++) add(corpo, new THREE.Mesh(esfera(0.16, 10, 8), cor), -0.3 + i * 0.15, T.ry * 0.8, (i % 2 - 0.5) * 0.15, 0.025);
  } else {
    add(corpo, new THREE.Mesh(esfera(1, 22, 14), cor), 0, 0, 0, 0.04).scale.set(T.rx, T.ry, T.rz);
    add(corpo, new THREE.Mesh(esfera(1, 18, 10), claro), 0, -T.ry * 0.35, 0, 0).scale.set(T.rx * 0.85, T.ry * 0.7, T.rz * 0.92);
    if (tipo === 'boi') add(corpo, new THREE.Mesh(esfera(0.3, 14, 10), cor), T.rx * 0.45, T.ry * 0.6, 0, 0.03).scale.set(1.2, 0.8, 1.1);   // corcova
    if (tipo === 'burro') { add(corpo, new THREE.Mesh(box(0.5, 0.06, 0.05), escuro), 0, T.ry * 0.98, 0, 0); // a cruz escura no lombo
      add(corpo, new THREE.Mesh(box(0.05, 0.06, 0.6), escuro), T.rx * 0.45, T.ry * 0.9, 0, 0); }
  }
  // pernas (pivô no alto)
  const pernas = [];
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const p = new THREE.Group(); p.position.set(sx * T.rx * 0.6, T.legH + 0.05, sz * T.rz * 0.55); G.add(p);
    add(p, new THREE.Mesh(cil(T.legR, T.legR * 0.9, T.legH, 10), tipo === 'ovelha' ? escuro : cor), 0, -T.legH / 2, 0, 0.025);
    add(p, new THREE.Mesh(cil(T.legR * 1.15, T.legR * 1.2, 0.08, 10), escuro), 0, -T.legH + 0.04, 0, 0.02);
    pernas.push({ p, fase: (sx > 0) === (sz > 0) ? 0 : Math.PI });
  }
  // rabo
  const rabo = new THREE.Group(); rabo.position.set(-T.rx * 0.95, by + T.ry * 0.3, 0); G.add(rabo);
  if (tipo === 'ovelha') add(rabo, new THREE.Mesh(esfera(0.1, 8, 6), cor), -0.05, -0.05, 0, 0.02);
  else { add(rabo, new THREE.Mesh(cil(0.025, 0.03, 0.55, 6), cor), 0, -0.28, 0, 0.015); add(rabo, new THREE.Mesh(esfera(0.07, 8, 6), escuro), 0, -0.56, 0, 0.015).scale.y = 1.6; rabo.rotation.z = -0.25; }
  // pescoço e cabeça (pivô na frente do corpo)
  const H = new THREE.Group(); H.position.set(T.rx * 0.78, by + T.ry * 0.35, 0); G.add(H);
  const olho = (x, y, z, r) => { add(H, new THREE.Mesh(esfera(r, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffffff' })), x, y, z, 0.012);
    add(H, new THREE.Mesh(esfera(r * 0.6, 10, 8), new THREE.MeshBasicMaterial({ color: INK })), x + r * 0.35, y, z + Math.sign(z) * r * 0.45, 0);
    add(H, new THREE.Mesh(esfera(r * 0.2, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })), x + r * 0.55, y + r * 0.25, z + Math.sign(z) * r * 0.7, 0); };
  if (tipo === 'burro') {
    const pes = add(H, new THREE.Mesh(cil(0.14, 0.18, 0.62, 10), cor), 0.12, 0.22, 0, 0.025); pes.rotation.z = -0.6;
    add(H, new THREE.Mesh(box(0.5, 0.1, 0.06), escuro), 0.1, 0.42, 0, 0).rotation.z = -0.6;   // crina
    add(H, new THREE.Mesh(esfera(1, 16, 12), cor), 0.38, 0.5, 0, 0.03).scale.set(0.3, 0.2, 0.18);
    add(H, new THREE.Mesh(esfera(1, 14, 10), claro), 0.62, 0.43, 0, 0.025).scale.set(0.16, 0.14, 0.15);
    add(H, new THREE.Mesh(esfera(0.025, 6, 4), new THREE.MeshBasicMaterial({ color: INK })), 0.76, 0.46, 0.06, 0);
    add(H, new THREE.Mesh(esfera(0.025, 6, 4), new THREE.MeshBasicMaterial({ color: INK })), 0.76, 0.46, -0.06, 0);
    for (const s of [-1, 1]) { const o = add(H, new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.42, 8), cor), 0.3, 0.84, s * 0.1, 0.02); o.rotation.set(s * 0.35, 0, 0.25); o.scale.z = 0.6;
      const oi = add(H, new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.3, 6), escuro), 0.315, 0.82, s * 0.12, 0); oi.rotation.set(s * 0.35, 0, 0.25); }
    for (const s of [-1, 1]) olho(0.42, 0.58, s * 0.14, 0.055);
  } else if (tipo === 'boi') {
    const pes = add(H, new THREE.Mesh(cil(0.22, 0.28, 0.4, 10), cor), 0.1, 0.08, 0, 0.025); pes.rotation.z = -0.9;
    add(H, new THREE.Mesh(esfera(1, 16, 12), cor), 0.36, 0.14, 0, 0.03).scale.set(0.3, 0.26, 0.26);
    add(H, new THREE.Mesh(esfera(1, 14, 10), claro), 0.6, 0.06, 0, 0.025).scale.set(0.17, 0.16, 0.22);
    add(H, new THREE.Mesh(esfera(1, 10, 8), toon('#e89a9a')), 0.75, 0.06, 0, 0.015).scale.set(0.04, 0.08, 0.14);
    for (const s of [-1, 1]) { const c = add(H, new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 6, 12, Math.PI * 0.8), toon('#f2e6c8')), 0.32, 0.38, s * 0.2, 0.015); c.rotation.set(Math.PI / 2, 0, s > 0 ? -0.3 : 0.3 + Math.PI * 0.2); c.rotation.x = Math.PI / 2 + s * 0.2;
      const o = add(H, new THREE.Mesh(esfera(1, 10, 8), cor), 0.3, 0.26, s * 0.33, 0.015); o.scale.set(0.06, 0.06, 0.13); }
    for (const s of [-1, 1]) olho(0.48, 0.24, s * 0.17, 0.06);
  } else {
    add(H, new THREE.Mesh(esfera(1, 14, 10), escuro), 0.12, 0.1, 0, 0.025).scale.set(0.2, 0.15, 0.14);
    add(H, new THREE.Mesh(esfera(0.13, 10, 8), cor), 0.02, 0.22, 0, 0.02);   // topete de lã
    for (const s of [-1, 1]) { const o = add(H, new THREE.Mesh(esfera(1, 8, 6), escuro), 0.04, 0.12, s * 0.17, 0.015); o.scale.set(0.05, 0.035, 0.1); o.rotation.x = s * 0.4; }
    for (const s of [-1, 1]) olho(0.2, 0.15, s * 0.085, 0.04);
  }
  return { G, H, pernas, rabo, corpo, tipo };
}
// pose do animal: walk = fase do passo (ou null), cab = cabeça baixa (0..1), ry = rumo
function bicho(a, x, z, ry, t, q = {}) {
  const { walk = null, cab = 0, y = 0, s = 1, rabo = 1, olhaX = 0 } = q;
  a.G.visible = true; a.G.position.set(x, y, z); a.G.rotation.set(0, ry, 0); a.G.scale.setScalar(s);
  a.pernas.forEach(({ p, fase }) => p.rotation.z = walk === null ? 0 : Math.sin(walk + fase) * 0.45);
  a.corpo.position.y = (a.tipo === 'ovelha' ? 0.3 + 0.3 * 0.75 : a.tipo === 'boi' ? 0.55 + 0.44 * 0.75 : 0.6 + 0.32 * 0.75) + (walk === null ? 0 : Math.abs(Math.sin(walk)) * 0.02);
  a.H.rotation.set(olhaX, 0, -0.75 * cab + (walk === null ? Math.sin(t * 1.3 + x) * 0.04 : Math.sin(walk * 2) * 0.05));
  a.rabo.rotation.x = Math.sin(t * 2.2 + x) * 0.3 * rabo;
}

// ——— luz de lampião/fogo (sprite aditivo) ———
const GLOWS = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 196, 110))); scene.add(m); return m; });
let _gi = 0;
function glow(x, y, z, s, o) { const m = GLOWS[_gi++]; if (!m) return; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = o; }

// ——— NAZARÉ por fora (x = -200), de dia ———
const NZ = -200;
const VASOS = [];
{
  add(scene, new THREE.Mesh(box(90, 0.06, 90), toon('#ffffff', { map: chaoTx('#d6c08a') })), NZ, 0.03, -10, 0);
  casa(NZ + 2.6, -3.0, 3.4, 2.6, 2.6, '#eedcb4'); casa(NZ - 3.2, -4.6, 3.0, 2.4, 3.0, '#e6cc98'); casa(NZ + 6.8, -6.0, 3.2, 3.0, 3, '#dcc090'); casa(NZ - 7.2, -3.4, 3, 2.6, 3, '#eed8a8'); casa(NZ + 0.2, -8.5, 3.6, 3.2, 3, '#e8d2a4');
  for (const [x, z] of [[4.8, -0.8], [-5.0, -1.6]]) palmeira(NZ + x, z, 4.4);
  for (const [x, z, s] of [[-2.4, -2.2, 0.9], [7.5, -2.5, 1.1], [-9, -7, 1.2]]) oliveira(NZ + x, z, s);
  for (const [x, z, r] of [[-14, -40, 12], [6, -46, 14], [24, -38, 11], [-30, -34, 10]]) add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#9ab060')), NZ + x, -r * 0.55, z, 0.06).scale.set(1.4, 1, 1);
  // vasos com plantas, junto da casa de Maria (ela rega)
  for (const [x, z] of [[3.05, -1.05], [3.55, -1.25]]) {
    add(scene, new THREE.Mesh(cil(0.2, 0.16, 0.42, 14), toon('#b8623a')), NZ + x, 0.21, z, 0.025);
    const pl = new THREE.Group(); pl.position.set(NZ + x, 0.42, z); scene.add(pl);
    for (let k = 0; k < 5; k++) add(pl, new THREE.Mesh(esfera(0.12, 10, 8), toon('#5aa848')), Math.cos(k * 1.3) * 0.1, 0.1 + (k % 2) * 0.1, Math.sin(k * 1.3) * 0.08, 0.015);
    for (let k = 0; k < 3; k++) add(pl, new THREE.Mesh(esfera(0.05, 8, 6), toon(['#f2c230', '#e85a8a', '#ffffff'][k])), Math.cos(k * 2.1) * 0.12, 0.28, Math.sin(k * 2.1) * 0.08 + 0.05, 0.01);
    VASOS.push(pl);
  }
}

// ——— O QUARTO DE MARIA (x = -400): paredes de barro, janela, esteira, mesinha, jarro ———
const QX = -400;
let JANELA, RAIO_J;
{
  const barro = textura('#c8a47a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);
  add(scene, new THREE.Mesh(box(10, 0.1, 10), toon('#ffffff', { map: chaoTx('#c8a878', 4) })), QX, -0.05, 0, 0);
  add(scene, new THREE.Mesh(box(10, 5, 0.3), toon('#ffffff', { map: barro })), QX, 2.5, -3.0, 0.03);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.3, 5, 10), toon('#ffffff', { map: barro })), QX + s * 3.6, 2.5, 1.5, 0.03);
  add(scene, new THREE.Mesh(box(10, 0.3, 10), toon('#a8865a')), QX, 4.2, 1.5, 0);
  for (let i = 0; i < 4; i++) add(scene, new THREE.Mesh(box(0.18, 0.18, 10), toon('#7a5232')), QX - 2.7 + i * 1.8, 4.0, 1.5, 0.02);
  // janela (céu claro lá fora), moldura de madeira
  JANELA = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.1), new THREE.MeshBasicMaterial({ color: '#bfe0ff', fog: false })), QX - 1.5, 2.55, -2.84, 0);
  for (const [w, h, x, y] of [[1.2, 0.12, 0, 0.6], [1.2, 0.12, 0, -0.6], [0.12, 1.3, -0.56, 0], [0.12, 1.3, 0.56, 0], [0.06, 1.1, 0, 0]]) add(scene, new THREE.Mesh(box(w, h, 0.1), toon('#7a5232')), QX - 1.5 + x, 2.55 + y, -2.8, 0.015);
  // raio de luz suave que entra pela janela (só em "vem de Deus")
  RAIO_J = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 5.2), somar('#fff2c8', 0)); RAIO_J.geometry.translate(0, -2.6, 0); RAIO_J.position.set(QX - 1.5, 3.0, -2.7); RAIO_J.rotation.set(-0.5, 0, 0.42); scene.add(RAIO_J);
  // esteira colorida, mesinha, jarros, prateleira com tigelas, cesto de lã
  const esteira = textura('#c0402a', g => { for (let i = 0; i < 8; i++) { g.fillStyle = ['#f2c230', '#2a6aa8', '#f2e6c8'][i % 3]; g.fillRect(0, 30 + i * 60, 512, 18); } }, 1);
  add(scene, new THREE.Mesh(box(2.6, 0.03, 1.6), toon('#ffffff', { map: esteira })), QX - 0.1, 0.015, 0.2, 0);
  add(scene, new THREE.Mesh(box(1.1, 0.08, 0.6), toon('#8a5a30')), QX + 2.2, 0.6, -2.2, 0.02);
  for (const x of [-0.45, 0.45]) add(scene, new THREE.Mesh(box(0.08, 0.6, 0.5), toon('#6a4022')), QX + 2.2 + x, 0.3, -2.2, 0.015);
  add(scene, new THREE.Mesh(esfera(0.22, 14, 10), toon('#c8683a')), QX + 2.0, 0.84, -2.2, 0.02).scale.y = 1.2;
  add(scene, new THREE.Mesh(cil(0.14, 0.12, 0.2, 12), toon('#d8a060')), QX + 2.45, 0.74, -2.2, 0.02);
  add(scene, new THREE.Mesh(box(1.6, 0.08, 0.35), toon('#8a5a30')), QX + 1.3, 2.2, -2.75, 0.02);
  for (let i = 0; i < 3; i++) add(scene, new THREE.Mesh(cil(0.15, 0.09, 0.14, 12), toon(['#c8683a', '#e0b070', '#a85030'][i])), QX + 0.8 + i * 0.5, 2.31, -2.72, 0.015);
  add(scene, new THREE.Mesh(esfera(0.5, 18, 10), toon('#c8a060')), QX - 2.6, 0.1, -1.8, 0.03).scale.set(1, 0.6, 1);
  for (let i = 0; i < 4; i++) add(scene, new THREE.Mesh(esfera(0.16, 10, 8), toon(['#f2e6c8', '#c0402a', '#5a86d0', '#f2c230'][i])), QX - 2.75 + i * 0.12, 0.42, -1.8 + (i % 2) * 0.1, 0.015);
}

// ——— A ESTRADA PARA BELÉM (x = 0), ao pôr do sol ———
const RX = 0;
{
  add(scene, new THREE.Mesh(box(260, 0.06, 120), toon('#ffffff', { map: gramaTx('#a8a060', 30) })), RX, 0.0, -20, 0);
  add(scene, new THREE.Mesh(box(260, 0.07, 2.2), toon('#ffffff', { map: chaoTx('#d2b07a', 30) })), RX, 0.01, 0, 0);
  for (let i = 0; i < 40; i++) { const x = RX - 30 + rnd(i * 3) * 90, z = rnd(i) > 0.5 ? 1.6 + rnd(i * 5) * 3 : -1.6 - rnd(i * 5) * 6; add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.12 + rnd(i * 7) * 0.2, 0), toon('#9a9080')), x, 0.08, z, 0.02); }
  for (let i = 0; i < 12; i++) oliveira(RX - 20 + i * 7 + rnd(i) * 3, -5 - rnd(i * 3) * 6, 0.9 + rnd(i * 4) * 0.4);
  for (const [x, z, r] of [[-30, -60, 16], [0, -70, 18], [40, -66, 14], [70, -60, 16]]) add(scene, new THREE.Mesh(esfera(r, 20, 12), toon('#8a8a5a')), RX + x, -r * 0.6, z, 0.06).scale.set(1.8, 1, 1);
  belem(RX + 26, -34, 0.9, 0);
}

// ——— A RUA DE BELÉM (x = 200), à noite: casas com portas que abrem; o estábulo no fim da rua ———
const BX = 200;
const PORTAS = [];
{
  add(scene, new THREE.Mesh(box(60, 0.06, 40), toon('#ffffff', { map: chaoTx('#a89878', 10) })), BX, 0.03, 0, 0);
  const cores = ['#e6d6b4', '#d9c9a8', '#efe0c0', '#d4c09c'];
  // fachadas: blocos entre as portas (a frente das casas em z = -1.5)
  const ZF = -1.5;
  const blocos = [[-7.45, 2.4], [-4.85, 0.6], [-1.7, 3.5], [2.4, 2.5], [4.3, 1.3]]; // [centro, largura]
  blocos.forEach(([x, w], i) => casaNoite(BX + x, ZF - 1.5, w, 3.2 + (i % 2) * 0.6, 3, cores[i % 4], 0, 0.9));
  for (const [x, w] of [[-5.7, 1.1], [-4.0, 1.1], [0.6, 1.1]]) { // vãos das portas: interior escuro e quente + verga
    add(scene, new THREE.Mesh(box(w, 3.2, 3), toon('#d9c9a8')), BX + x, 2.0 + 1.6, ZF - 1.5, 0.03);
    add(scene, new THREE.Mesh(new THREE.PlaneGeometry(w, 2.0), new THREE.MeshBasicMaterial({ color: '#4a2a18' })), BX + x, 1.0, ZF - 0.6, 0);
  }
  // as portas (as duas primeiras abrem): pivô na borda esquerda
  for (const x of [-5.7, -4.0, 0.6]) {
    const p = new THREE.Group(); p.position.set(BX + x - 0.55, 0, ZF + 0.03); scene.add(p);
    const tab = textura('#7a4a26', g => { g.strokeStyle = 'rgba(40,20,10,.6)'; g.lineWidth = 10; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); } g.lineWidth = 22; g.beginPath(); g.moveTo(0, 120); g.lineTo(512, 120); g.moveTo(0, 400); g.lineTo(512, 400); g.stroke(); }, 1);
    add(p, new THREE.Mesh(box(1.1, 2.0, 0.08), toon('#ffffff', { map: tab })), 0.55, 1.0, 0, 0.02);
    add(p, new THREE.Mesh(esfera(0.05, 8, 6), toon('#d8a83a')), 0.95, 1.0, 0.07, 0);
    PORTAS.push(p);
  }
  // luz quente que sai de dentro quando a porta abre
  // lamparinas nas paredes (pequenas)
  for (const x of [-7.0, -1.7, 2.4]) { add(scene, new THREE.Mesh(cil(0.08, 0.06, 0.12, 10), toon('#8a5a3a')), BX + x, 2.2, ZF + 0.08, 0.01); add(scene, new THREE.Mesh(esfera(0.05, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffd27a' })), BX + x, 2.3, ZF + 0.08, 0); }
  // o estábulo no fim da rua (pequeno, à direita): telhado de palha, luz quente dentro
  add(scene, new THREE.Mesh(box(2.6, 0.12, 2.2), toon('#c8a050')), BX + 6.6, 2.3, -3.0, 0.03).rotation.z = 0.12;
  for (const [x, z] of [[5.4, -2.0], [7.8, -2.0], [5.4, -4.0], [7.8, -4.0]]) add(scene, new THREE.Mesh(cil(0.08, 0.1, 2.3, 8), toon('#6a4628')), BX + x, 1.15, z, 0.02);
  add(scene, new THREE.Mesh(box(2.6, 1.9, 0.12), toon('#5a3a22')), BX + 6.6, 0.95, -4.05, 0.02);
  add(scene, new THREE.Mesh(box(1.2, 0.5, 0.8), toon('#e0b850')), BX + 6.2, 0.25, -3.4, 0.02);
  for (const [x, z, r] of [[-40, -40, 12], [30, -44, 14]]) add(scene, new THREE.Mesh(esfera(r, 18, 10), toon('#3a3a48')), BX + x, -r * 0.6, z, 0.06).scale.set(1.8, 1, 1);
}

// ——— O ESTÁBULO (x = 400): parede de pedra, postes de madeira, telhado de palha, feno, manjedoura, lampião ———
const EX = 400;
let LAMP_L, RUA_L, MANJ_Y = 0.78;
{
  add(scene, new THREE.Mesh(box(120, 0.06, 120), toon('#ffffff', { map: gramaTx('#4a5a3a', 30) })), EX, 0.0, -20, 0);
  add(scene, new THREE.Mesh(box(7.4, 0.07, 5.4), toon('#ffffff', { map: chaoTx('#b89858', 3) })), EX, 0.02, -0.6, 0);
  const pedra = textura('#9a8a76', g => { g.strokeStyle = 'rgba(60,45,35,.6)'; g.lineWidth = 6; for (let r = 0; r < 8; r++) for (let c = 0; c < 5; c++) { g.beginPath(); g.roundRect(c * 104 + (r % 2) * 52 - 20, r * 64 + 4, 96, 56, 18); g.stroke(); } }, 1); pedra.repeat.set(3, 2);
  add(scene, new THREE.Mesh(box(7.6, 3.6, 0.5), toon('#ffffff', { map: pedra })), EX, 1.8, -3.3, 0.04);
  for (const s of [-1, 1]) add(scene, new THREE.Mesh(box(0.4, 1.3, 4.4), toon('#ffffff', { map: pedra })), EX + s * 3.6, 0.65, -1.2, 0.03);
  // postes e vigas
  for (const [x, z] of [[-3.5, 1.0], [3.5, 1.0], [-3.5, -3.0], [3.5, -3.0]]) add(scene, new THREE.Mesh(cil(0.1, 0.12, 3.2, 8), toon('#6a4628')), EX + x, 1.6, z, 0.02);
  add(scene, new THREE.Mesh(box(7.4, 0.18, 0.18), toon('#5a3a22')), EX, 3.15, 1.0, 0.02);
  // telhado de palha inclinado
  const palha = textura('#c8a050', g => { for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '250,220,140' : '120,90,40'},.5)`; g.lineWidth = 4; const x = rnd(i * 7) * 512; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 10, 512); g.stroke(); } }, 1); palha.repeat.set(4, 1);
  const tel = add(scene, new THREE.Mesh(box(8.2, 0.2, 5.4), toon('#ffffff', { map: palha })), EX, 3.55, -1.0, 0.04); tel.rotation.x = 0.16;
  // fardos de feno, palha espalhada
  for (const [x, z, w] of [[-2.6, -2.4, 1.3], [2.7, -2.5, 1.1], [-2.9, -0.6, 0.9]]) add(scene, new THREE.Mesh(box(w, 0.55, 0.7), toon('#e0b850', { map: palha })), EX + x, 0.28, z, 0.03);
  for (let i = 0; i < 30; i++) add(scene, new THREE.Mesh(box(0.35, 0.02, 0.03), toon('#e8c060')), EX - 3 + rnd(i) * 6, 0.06, -2.5 + rnd(i * 3) * 3.6, 0).rotation.y = rnd(i * 5) * 3;
  // a manjedoura: cocho de madeira em pés cruzados, com feno
  const mad = toon('#8a5a30'), mad2 = toon('#6a4022');
  add(scene, new THREE.Mesh(box(1.1, 0.3, 0.5), mad), EX, 0.62, 0, 0.025);
  add(scene, new THREE.Mesh(box(1.0, 0.06, 0.4), toon('#e8c060', { map: palha })), EX, 0.79, 0, 0.015);
  for (let i = 0; i < 12; i++) { const f = add(scene, new THREE.Mesh(box(0.3, 0.02, 0.03), toon('#f0cc68')), EX - 0.45 + rnd(i) * 0.9, 0.81, -0.18 + rnd(i * 3) * 0.36, 0); f.rotation.set(0, rnd(i * 5) * 3, (rnd(i * 7) - .5) * 0.6); }
  for (const s of [-1, 1]) for (const r of [-1, 1]) { const p = add(scene, new THREE.Mesh(box(0.07, 0.72, 0.07), mad2), EX + s * 0.48, 0.34, r * 0.1, 0.012); p.rotation.x = r * 0.5; }
  // gamela e balde
  add(scene, new THREE.Mesh(cil(0.22, 0.18, 0.3, 12), toon('#7a5232')), EX + 2.4, 0.15, -0.2, 0.02);
  // lampião pendurado na viga (a luz do estábulo)
  add(scene, new THREE.Mesh(cil(0.01, 0.01, 0.5, 4), toon('#3a2a20')), EX + 1.25, 2.9, 1.0, 0);
  add(scene, new THREE.Mesh(box(0.2, 0.26, 0.2), new THREE.MeshBasicMaterial({ color: '#ffd27a' })), EX + 1.25, 2.55, 1.0, 0.015);
  RUA_L = new THREE.PointLight('#ffc890', 0, 7, 1.2); scene.add(RUA_L);
  LAMP_L = new THREE.PointLight('#ffb860', 0, 9, 1.4); LAMP_L.position.set(EX + 1.25, 2.4, 1.0); scene.add(LAMP_L);
  belem(EX - 10, -42, 1.0, 0);
  for (const [x, z, r] of [[-40, -50, 14], [26, -48, 12], [50, -40, 10]]) add(scene, new THREE.Mesh(esfera(r, 18, 10), toon('#3a4038')), EX + x, -r * 0.6, z, 0.06).scale.set(1.8, 1, 1);
  oliveira(EX - 5.5, -1.5, 1.2); oliveira(EX + 5.6, -2.5, 1.1);
}
// o bebê na manjedoura (cartão próprio) e a luz suave em volta dele
const BEBE = (() => {
  const c = canvas(600, 360), g = c.getContext('2d'), tx = tex(c), geo = new THREE.PlaneGeometry(0.6, 0.36);
  g.scale(2, 2); bebe(g, 150, 95, false);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return m;
})();
const BEBE_H = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 236, 180))); scene.add(BEBE_H);
function bebeManj(o = 1, halo = 0, L = '#ffffff') {
  BEBE.visible = true; BEBE.position.set(EX + 0.03, MANJ_Y + 0.12, 0.02); encara(BEBE); BEBE.material.color.set(L); BEBE.renderOrder = 2;
  if (halo > 0.01) { BEBE_H.visible = true; BEBE_H.position.set(EX, MANJ_Y + 0.15, -0.1); BEBE_H.quaternion.copy(cam.quaternion); BEBE_H.scale.setScalar(1.4); BEBE_H.material.opacity = 0.5 * halo; }
}
const BOI = animal('boi'), BURRO = animal('burro'), BURRO2 = animal('burro');
const OVELHAS = Array.from({ length: 9 }, () => animal('ovelha'));

// ——— O CAMPO DOS PASTORES (x = 600), à noite: morros, pedras, fogueirinha, ovelhas ———
const CX = 600;
const FOGO = [];
let FOGO_L;
{
  add(scene, new THREE.Mesh(box(160, 0.06, 140), toon('#ffffff', { map: gramaTx('#3e5a34', 30) })), CX, 0.0, -20, 0);
  for (const [x, z, r] of [[-22, -30, 12], [6, -38, 14], [30, -30, 11], [-40, -20, 10], [18, -18, 7]]) add(scene, new THREE.Mesh(esfera(r, 22, 12), toon('#34492e')), CX + x, -r * 0.62, z, 0.06).scale.set(1.6, 1, 1);
  for (const [x, z, r] of [[-2.4, -1.2, 0.5], [2.6, -2.0, 0.6], [-4.5, -4, 0.8], [4.2, 0.8, 0.35]]) add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), toon('#7a7468')), CX + x, r * 0.4, z, 0.03);
  // fogueira pequena: pedras em roda, lenha, chama
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.1, 0), toon('#6a6458')), CX + 0.5 + Math.cos(a) * 0.3, 0.06, 1.4 + Math.sin(a) * 0.3, 0.015); }
  for (const r of [0.5, -0.5]) add(scene, new THREE.Mesh(cil(0.04, 0.04, 0.5, 6), toon('#5a3a22')), CX + 0.5, 0.08, 1.4, 0.012).rotation.set(Math.PI / 2, r, 0);
  for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.12 - i * 0.03, 0.35 - i * 0.08, 8), new THREE.MeshBasicMaterial({ color: ['#ff8a2a', '#ffb040', '#ffe070'][i] })); f.position.set(CX + 0.5, 0.25 - i * 0.02, 1.4); scene.add(f); FOGO.push(f); }
  FOGO_L = new THREE.PointLight('#ff9a40', 0, 7, 1.5); FOGO_L.position.set(CX + 0.5, 0.6, 1.4); scene.add(FOGO_L);
  oliveira(CX - 6, -6, 1.3); oliveira(CX + 6.5, -7, 1.2);
  belem(CX + 18, -60, 1.0, 0);
}

// ——— personagens ———
const ELENCO = {
  maria: { pele: '#e2b48c', manto: '#5a86d0', barra: '#f2e6c8', faixa: '#f2e6c8', cabelo: '#4a2c1a', estilo: 'longo', capuz: '#2f5aa8', cilios: true },
  jose: { pele: '#c99a72', manto: '#8a5a34', barra: '#e6d3b0', faixa: '#e6c890', cabelo: '#3a2418', estilo: 'curto', barba: '#3a2418', turbante: '#e6d3b0', turbante2: '#b8925a' },
  luz: { luz: true, pele: '#ffffff', manto: '#ffffff', estilo: 'careca' },
  p1: { pele: '#c99a72', manto: '#7a6a4a', pelos: true, faixa: '#5a4a30', cabelo: '#e8e4dc', barba: '#e8e4dc', estilo: 'curto', capuz: '#a8865a', alforje: true },
  p2: { pele: '#b98a62', manto: '#4f7a46', barra: '#e6d3b0', cabelo: '#2a1d16', barba: '#2a1d16', estilo: 'curto', turbante: '#c8b088', turbante2: '#8a6a3a', alforje: true },
  p3: { pele: '#e2b98f', manto: '#c0703a', faixa: '#e6d3b0', cabelo: '#6b4a30', estilo: 'curto' },
};
const HD = { maria: 2, jose: 2, luz: 1, p1: 1.5, p2: 1.5, p3: 1.5 };
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const q = HD[k] || 1, c = canvas(800 * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q, roll: 0 };
}
function pessoa(k, x, z, p, luzc, y = 0, s = 1, op = 1) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z); c.m.scale.setScalar(s); c.m.material.opacity = op; c.m.material.alphaTest = op < 1 ? 0.002 : 0.02;
  c.m.material.color.set(luzc); c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, 800 * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(100, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
}
// o anjo: silhueta de luz de corpo inteiro, sem rosto, com halo atrás
const AHALO = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 240, 190))); scene.add(AHALO);
function anjo(x, z, pp = {}, s = 1, y = 0, op = 1) {
  pessoa('luz', x, z, { look: 0, armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3, ...pp }, '#ffffff', y, s, op);
  cards.luz.m.renderOrder = 3;
  AHALO.visible = true; AHALO.position.set(x, y + 1.15 * s, z - 0.1); AHALO.quaternion.copy(cam.quaternion); AHALO.scale.setScalar(2.8 * s); AHALO.material.opacity = 0.4 * op;
}
const passo = (t, f = 8, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const ORA = { armL: 0.75, bendL: -2.2, armR: 0.75, bendR: -2.2 };
const ERGUE = { armL: 2.5, bendL: 0.3, armR: 2.5, bendR: 0.3 };
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };
const SEILA = { armL: 1.25, bendL: -0.9, armR: 1.25, bendR: -0.9 };
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const COLO = { bebe: 'colo', armL: 0.6, bendL: -1.9, armR: 0.6, bendR: -1.9 };
const BARRIGA = { barriga: true, armL: 0.45, bendL: -1.6, armR: 0.45, bendR: -1.6 };
const RUN = { armL: 1.0, bendL: -1.4, armR: 1.0, bendR: -1.4 };

// figurantes com desenhos prontos (meia resolução)
const mkTx = (p, D) => { const cv = canvas(400, 500), g = cv.getContext('2d'); g.scale(0.5, 0.5); g.translate(100, 0); drawRobed(g, p, D); return tex(cv); };
const mkCard = () => { const geo = new THREE.PlaneGeometry(1.6, 2.0); geo.translate(0, 1.0, 0); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, alphaTest: 0.02, side: THREE.DoubleSide })); scene.add(m); return m; };
function figurante(m, x, z, map, luzc, y = 0, s = 1, op = 1) { m.visible = true; m.position.set(x, y, z); m.scale.setScalar(s); m.material.map = map; m.material.opacity = op; m.material.needsUpdate = true; m.material.color.set(luzc); encara(m); }
// donos das hospedarias: balançam a cabeça (não) e afastam com a mão
const DONOS_D = [
  { pele: '#d9a87e', manto: '#7a3a6a', barra: '#f2c230', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', turbante: '#f2e6c8', turbante2: '#7a3a6a' },
  { pele: '#b98a62', manto: '#2a6a6a', barra: '#e6d3b0', cabelo: '#3a2418', estilo: 'longo', capuz: '#d8a040', cilios: true },
];
const DONOS = DONOS_D.map(D => ({
  olha: mkTx({ e: 'focus', look: 0.3, ...SOLTO }, D),
  nao: [-22, 0, 22].map(n => mkTx({ e: 'sad', look: 0, nega: n, armL: 0.3, bendL: -0.3, armR: 1.1, bendR: -1.5 + n / 60 }, D)),
}));
const DONO_M = [mkCard(), mkCard()];
// coro de anjos (silhuetas de luz menores)
const CORO_TX = { abre: mkTx({ look: 0, armL: 1.5, bendL: -0.3, armR: 1.5, bendR: -0.3 }, ELENCO.luz), ergue: mkTx({ look: 0, ...ERGUE }, ELENCO.luz) };
const CORO_M = Array.from({ length: 6 }, () => mkCard());
const CORO_H = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(brilhoCv(255, 240, 190))); scene.add(m); return m; });

// ——— câmera ———
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1 || p0, l0, l1 || l0, fov]);
function plano(t, a, b, p0, p1, l0, l1, fov = 42) {
  const k = sm((t - a) / (b - a));
  cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k));
  cam.up.set(0, 1, 0);
  cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k), lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix();
}
function camAt(p, l, fov) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = fov; cam.updateProjectionMatrix(); }
// 1 · Nazaré
P(0, 1.68, [NZ + 2.2, 6.5, 17], [NZ + 0.1, 1.9, 6.0], [NZ - 0.5, 1.0, -3], [NZ - 0.2, 1.55, 0], 44);
P(1.68, 4.08, [NZ + 0.1, 1.9, 6.0], [NZ + 0.2, 1.85, 5.5], [NZ - 0.2, 1.55, 0], [NZ - 0.05, 1.5, 0], 44);
P(4.08, 5.28, [NZ, 1.75, 6.0], [NZ, 1.75, 5.7], [NZ, 1.35, 0], null, 42);
P(5.28, 8.72, [NZ + 2.85, 1.55, 3.6], [NZ + 2.75, 1.55, 3.1], [NZ + 2.85, 1.05, -1], [NZ + 2.7, 1.2, -1], 44);
// 2 · o quarto: o anjo Gabriel
P(8.72, 11.40, [QX, 1.7, 6.6], [QX, 1.65, 6.2], [QX, 1.35, 0], null, 42);
P(11.40, 14.40, [QX - 0.04, 1.65, 4.9], [QX - 0.04, 1.65, 4.6], [QX - 0.04, 1.4, 0], null, 42);
P(14.40, 16.16, [QX + 0.6, 1.6, 3.3], [QX + 0.6, 1.6, 3.1], [QX + 0.55, 1.45, 0], null, 42);
P(16.16, 20.56, [QX + 0.62, 1.7, 2.85], [QX + 0.6, 1.7, 2.7], [QX + 0.55, 1.55, 0], null, 42);
P(20.56, 23.60, [QX - 0.1, 1.5, 5.8], [QX - 0.1, 1.55, 5.5], [QX - 0.1, 1.6, 0], [QX - 0.1, 1.7, 0], 44);
P(23.60, 28.00, [QX + 0.6, 1.62, 3.3], [QX + 0.6, 1.62, 3.0], [QX + 0.55, 1.45, 0], null, 42);
// 3 · José ao lado dela; o tempo passa
P(28.00, 31.12, [NZ + 0.1, 1.75, 7.0], [NZ + 0.1, 1.75, 6.6], [NZ + 0.1, 1.3, 0], null, 44);
// 5 · a rua de Belém
// 6 · o estábulo
P(38.40, 40.48, [EX - 0.22, 1.4, 4.3], [EX - 0.2, 1.7, 6.8], [EX - 0.22, 1.05, 0], [EX - 0.2, 1.1, -0.6], 44);
P(40.48, 43.36, [EX - 0.52, 1.4, 4.3], [EX - 0.5, 1.35, 4.0], [EX - 0.52, 0.9, 0], [EX - 0.5, 0.9, 0], 48);
P(43.36, 46.24, [EX - 0.15, 1.6, 6.1], [EX - 0.15, 1.55, 5.8], [EX - 0.15, 1.1, -0.6], null, 46);
// 7 · o campo dos pastores
P(46.24, 47.60, [CX + 0.2, 1.7, 6.8], [CX + 0.1, 1.6, 6.4], [CX, 1.0, 0], null, 44);
P(47.60, 49.84, [CX, 0.9, 8.2], [CX, 0.8, 8.6], [CX, 2.6, -3], [CX, 3.1, -4], 52);
P(49.84, 51.32, [CX, 1.6, 4.9], [CX, 1.6, 4.6], [CX, 2.1, 0], null, 50);
// 8 · os pastores no estábulo; o fim
P(52.84, 54.16, [EX, 2.0, 5.5], [EX, 1.95, 5.2], [EX, 0.85, 0.2], null, 57);
P(54.16, 57.48, [EX, 1.8, 6.8], [EX + 0.6, 3.0, 11.5], [EX, 1.3, -1], [EX, 1.7, -2], 46);
P(57.48, 61.84, [EX - 0.02, 1.35, 4.4], [EX - 0.02, 1.35, 4.1], [EX - 0.02, 0.95, 0], null, 46);
P(61.84, 64.0, [EX - 0.12, 1.2, 1.8], [EX - 0.12, 1.12, 1.45], [EX - 0.12, 0.85, 0], null, 42);

const AMB = {
  dia: { top: '#3a86e0', hor: '#f2e2c0', hs: '#fff4e6', hg: '#8a7a58', hi: 2.4, kc: '#fff0d8', ki: 2.2, luz: '#fff6ea' },
  casa: { top: '#3a86e0', hor: '#f2e2c0', hs: '#f0dcc4', hg: '#6a4a38', hi: 1.45, kc: '#ffe0bc', ki: 1.0, luz: '#f2e2d2' },
  tarde: { top: '#5a6ab8', hor: '#f6b880', hs: '#ffe0c0', hg: '#7a5a48', hi: 2.2, kc: '#ffc890', ki: 2.0, luz: '#ffe6d0' },
  entardecer: { top: '#5a64b8', hor: '#f6a878', hs: '#ffcfa8', hg: '#6a4a48', hi: 2.1, kc: '#ffa870', ki: 1.8, luz: '#ffdcc4' },
  noite: { top: '#0b1236', hor: '#2a3c78', hs: '#8a96d0', hg: '#2a2438', hi: 1.6, kc: '#b8c4ff', ki: 1.0, luz: '#c8ccec' },
  estabulo: { top: '#0b1236', hor: '#2a3c78', hs: '#ffd8b0', hg: '#4a3428', hi: 1.7, kc: '#ffc890', ki: 0.9, luz: '#ffe4c8' },
  campo: { top: '#0a1030', hor: '#26386e', hs: '#8a96c8', hg: '#26302a', hi: 1.5, kc: '#a8b4e8', ki: 0.9, luz: '#d4cfe0' },
  gloria: { top: '#2a2a6a', hor: '#c8a070', hs: '#fff0d0', hg: '#5a5040', hi: 2.1, kc: '#ffe8b0', ki: 1.6, luz: '#fff0dc' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor);
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki;
  return a.luz;
}
const ambMix = (a, b, k) => { const o = {}; for (const c of Object.keys(a)) o[c] = typeof a[c] === 'number' ? lerp(a[c], b[c], k) : mixc(a[c], b[c], k); return o; };

// a viagem: posição do burrinho na estrada
const viagemX = t => RX - 3 + 0.85 * (t - 31.12);
// a rua: posição do burrinho (anda, para na porta 1, anda, para na porta 2, anda)
function ruaX(t) {
  const segs = [[35.0, BX - 6.2], [35.3, BX - 5.4], [36.15, BX - 5.4], [36.55, BX - 2.3], [37.3, BX - 2.3], [38.4, BX - 1.2]];
  for (let i = 0; i < segs.length - 1; i++) if (t < segs[i + 1][0]) return lerp(segs[i][1], segs[i + 1][1], clamp((t - segs[i][0]) / (segs[i + 1][0] - segs[i][0])));
  return segs[segs.length - 1][1];
}
// burrinho com Maria montada e José puxando pela corda; xb = centro do burro
const CORDA = new THREE.Mesh(cil(0.012, 0.012, 1, 5), toon('#c8a060')); scene.add(CORDA);
function corda(a, b) { const d = b.clone().sub(a); CORDA.visible = true; CORDA.position.copy(a).add(b).multiplyScalar(0.5); CORDA.scale.set(1, d.length(), 1); CORDA.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); }
function viajantes(t, xb, z, L, anda, pm = {}, pj = {}) {
  const w = anda ? t * 7 : null;
  bicho(BURRO, xb, z, 0, t, { walk: w, cab: 0.15 });
  const yb = anda ? Math.abs(Math.sin(t * 7)) * 0.02 : 0;
  pessoa('maria', xb - 0.08, z + 0.35, { e: 'happy', blink: blinkAt(t, 3), look: 0.5, sentado: true, ...BARRIGA, ...pm }, L, 0.62 + yb);
  const xj = xb + (pj.dx ?? 1.62);
  pessoa('jose', xj, z + 0.15, { e: 'happy', blink: blinkAt(t, 5), look: -0.6, armL: 1.25, bendL: -0.1, armR: 0.3, bendR: -0.3, ...(anda ? passo(t, 7, 1) : {}), ...pj }, L);
  // a corda: da mão esquerda de José ao focinho do burro
  const hx = 214 + Math.sin(-1.25) * 120 + Math.sin(-1.35) * 120, hy = 455 + Math.cos(1.25) * 120 + Math.cos(1.35) * 120;
  corda(V3(xj + (hx - 300) * 0.002, (1000 - hy) * 0.002, z + 0.16), V3(xb + 0.62 + 0.62 * 0.78 + 0.1, 1.05, z + 0.05));
}

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  // ——— reset ———
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.renderOrder = 0; }
  for (const m of [...DONO_M, ...CORO_M, ...CORO_H, ...GLOWS]) m.visible = false; _gi = 0;
  for (const a of [BOI, BURRO, BURRO2, ...OVELHAS]) a.G.visible = false;
  AHALO.visible = false; BEBE.visible = false; BEBE_H.visible = false; CORDA.visible = false; RAIO_J.material.opacity = 0;
  LAMP_L.intensity = 0; FOGO_L.intensity = 0; RUA_L.intensity = 0; ESTRELAS.visible = false;
  PORTAS.forEach(p => p.rotation.y = 0);
  scene.fog.color.set('#a0c0e0'); scene.fog.near = 300; scene.fog.far = 1000;

  // ——— ambiente ———
  let A = AMB.dia, noite = false;
  if (t >= 8.72 && t < 28.0) A = AMB.casa;
  else if (t >= 28.0 && t < 31.12) A = ambMix(AMB.dia, AMB.tarde, ease(t, 29.96, 31.0));
  else if (t >= 31.12 && t < 35.0) { A = AMB.entardecer; scene.fog.color.set('#f0b090'); scene.fog.near = 40; scene.fog.far = 160; }
  else if (t >= 35.0 && t < 38.4) { A = AMB.noite; noite = true; }
  else if (t >= 38.4 && t < 46.24 || t >= 52.84) { A = AMB.estabulo; noite = true; }
  else if (t >= 46.24 && t < 52.84) { A = ambMix(AMB.campo, AMB.gloria, ease(t, 47.6, 48.8) * (1 - 0.6 * ease(t, 51.32, 51.9))); noite = true; }
  if (noite) { ESTRELAS.visible = true; scene.fog.color.set('#1a2450'); scene.fog.near = 40; scene.fog.far = 150; }
  let L = ambiente(A);
  const chave = (t >= 9.9 && t < 11.4) || (t >= 25.2 && t < 28) || (t >= 47.6 && t < 54.16) || (t >= 38.4 && t < 43.36);
  const B = s => !chave && blinkAt(t, s);

  if (t < 4.08) {
    // ——— 1 · "Maria, uma jovem que mora lá em Nazaré": anda pela vila com o jarro na cabeça ———
    const x = lerp(NZ - 0.9, NZ - 0.05, ease(t, 0, 3.6));
    pessoa('maria', x, 0.3, { e: 'happy', blink: B(1), look: 0.4, jarro: true, armL: 0.25, bendL: -0.2, armR: 2.75, bendR: 0.25, ...passo(t, 6) }, L);
  } else if (t < 5.28) {
    // ——— "tá noiva de José": os dois juntos desde o corte, sorrindo; José acena ———
    pessoa('maria', NZ - 0.55, 0.3, { e: 'happy', blink: B(1), look: 0.8, jarro: true, armL: 0.25, bendL: -0.2, armR: 2.75, bendR: 0.25 }, L);
    const ac = t >= 4.6 ? Math.sin((t - 4.6) * 9) * 0.3 : 0;
    pessoa('jose', NZ + 0.6, 0.3, { e: talk(t, 4.7, 5.1) ? 'talk' : 'happy', blink: B(2), look: -0.8, armL: 0.3, bendL: -0.3, armR: 2.4 + ac, bendR: -0.4 }, L);
  } else if (t < 8.72) {
    // ——— "vivendo a vida dela normal": rega as plantas com o jarro; "mas nem tanto": para e olha, intrigada ———
    const para = t >= 7.2, ang = para ? lerp(1.7, 0.25, ease(t, 7.2, 7.6)) : lerp(0.25, 1.7, ease(t, 5.4, 5.9));
    const der = para ? 1 - ease(t, 7.2, 7.4) : ease(t, 5.8, 6.0);
    pessoa('maria', NZ + 2.6, -1.1, { e: para ? 'confuso' : 'happy', blink: para ? false : B(1), look: para ? -0.7 : 0.6, jarroAgua: ang, derrama: der, aguaY: 790, fase: t }, L);
    VASOS.forEach((v, i) => v.scale.setScalar(1 + 0.08 * ease(t, 6.2 + i * 0.4, 7.0 + i * 0.4)));
  } else if (t < 28.0) {
    // ——— 2 · o quarto de Maria; o anjo Gabriel (silhueta de luz) aparece do nada ———
    const AXa = QX - 0.62, MXa = QX + 0.55;
    const aop = ease(t, 9.92, 10.4) * (1 - ease(t, 27.2, 27.9));
    const fala = (talk(t, 11.97, 15.5) || talk(t, 20.56, 22.7)) ? Math.sin(t * 5) * 0.15 : 0;
    let pa = { armR: 1.4 + fala, bendR: -0.3 };
    if (t >= 20.56 && t < 22.24) pa = { armR: 1.4 + fala, bendR: -0.3, armL: 1.1 - fala, bendL: -0.4 };
    if (t >= 22.24) pa = { armR: 2.75, bendR: 0.15 };    // "vem de Deus": aponta para o alto
    if (aop > 0.01) anjo(AXa, -0.25, pa, 1.0, 0, aop);
    // raio suave pela janela: "vem de Deus" (cresce devagar)
    RAIO_J.material.opacity = 0.32 * ease(t, 22.24, 23.0) * (1 - ease(t, 27.0, 27.9));
    JANELA.material.color.set(mixc('#bfe0ff', '#fff6dc', ease(t, 22.24, 23.0)));
    const brilho = 0.5 * ease(t, 13.28, 14.0);
    let pm;
    if (t < 9.92) pm = { e: 'happy', blink: B(1), look: -0.2, ...SOLTO, bob: Math.sin(t * 3) * 0.004 };
    else if (t < 13.28) pm = { e: 'surprised', blink: false, look: -0.8, ...MAOS };
    else if (t < 15.12) pm = { e: 'surprised', blink: false, look: -0.5, ...BARRIGA, barriga: false, brilho };
    else if (t < 16.16) pm = { e: 'happy', blink: false, look: -0.4, ...BARRIGA, barriga: false, brilho };
    else if (t < 20.56) pm = { e: (talk(t, 17.31, 17.9) || talk(t, 18.08, 18.75) || talk(t, 19.17, 20.3)) ? 'talk' : 'confuso', blink: false, look: -0.6, ...SEILA, brilho };
    else if (t < 22.24) pm = { e: 'focus', blink: false, look: -0.8, ...SOLTO, brilho };
    else if (t < 23.6) pm = { e: 'surprised', blink: false, look: -0.3, ...SOLTO, brilho: brilho + 0.2 };
    else if (t < 25.4) pm = { e: 'confuso', blink: false, look: -0.4, ...MAOS, brilho: 0.6 };
    else if (t < 26.56) pm = { e: 'sereno', blink: true, look: 0, ...ORA, bob: -0.012 * Math.sin(clamp((t - 25.4) / 1.1) * Math.PI), brilho: 0.6 };
    else pm = { e: 'happy', blink: false, look: -0.3, ...ORA, aceno: 14 * Math.sin(clamp((t - 26.96) / 0.6) * Math.PI), brilho: 0.6 };
    pessoa('maria', MXa, 0, pm, L);
  } else if (t < 31.12) {
    // ——— 3 · "José decide ficar do lado dela": vem até ela e segura a mão; o dia vira tarde ———
    const xj = lerp(NZ + 1.4, NZ + 0.62, ease(t, 28.0, 29.2)), junto = t >= 29.3;
    pessoa('maria', NZ - 0.55, 0.3, { e: 'happy', blink: B(1), look: 0.8, ...(junto ? { armL: 0.3, bendL: -0.3, armR: 1.2, bendR: -0.2 } : SOLTO) }, L);
    pessoa('jose', xj, 0.3, { e: 'happy', blink: B(2), look: -0.8, ...(junto ? { armL: 1.2, bendL: -0.2, armR: 0.3, bendR: -0.3 } : { ...SOLTO, ...passo(t, 7) }) }, L);
  } else if (t < 35.0) {
    // ——— 4 · a viagem para Belém: Maria no burrinho, José puxando ———
    const xb = viagemX(t);
    if (t < 32.48) {
      camAt([xb + 0.7, 1.5, 7.0], [xb + 0.7, 1.25, 0], 46);
      viajantes(t, xb, 0, L, true);
    } else if (t < 33.6) {
      // "Belém": a cidadezinha no alto do morro, lá na frente; os dois pequenos na estrada
      camAt([xb - 4.0, 2.6, 8.5], [xb + 6.0, 2.4, -14], 48);
      viajantes(t, xb, 0, L, true);
    } else {
      // "o bebê tá pra nascer": Maria com as mãos na barriga, cansada e firme
      camAt([xb - 0.05, 1.65, 3.5], [xb - 0.08, 1.5, 0], 42);
      viajantes(t, xb, 0, L, true, { e: t < 34.3 ? 'tired' : 'happy', look: 0.2, blink: false });
    }
  } else if (t < 38.4) {
    // ——— 5 · Belém, à noite: as portas abrem, os donos balançam a cabeça, as portas fecham; "então": José aponta o estábulo ———
    L = '#ece2d8';
    if (t < 37.3) {
      // José bate nas portas (Maria espera no burrinho, fora do quadro)
      camAt([BX - 4.85 + 0.15 * ease(t, 35, 37.3), 1.75, 6.0], [BX - 4.85 + 0.15 * ease(t, 35, 37.3), 1.3, -1], 46);
      const xj = lerp(BX - 6.1, BX - 4.85, ease(t, 35.0, 35.35)), lookJ = t < 36.25 ? -0.9 : 0.9;
      pessoa('jose', xj, 0.45, { e: t < 35.35 ? 'focus' : t < 35.9 ? 'focus' : t < 36.3 ? 'sad' : t < 36.85 ? 'focus' : 'sad', blink: B(5), look: lookJ,
        ...(t < 35.35 ? passo(t, 7) : t < 36.25 ? { armL: 1.2, bendL: -1.0, armR: 0.3, bendR: -0.3 } : { armL: 0.3, bendL: -0.3, armR: 1.2, bendR: -1.0 }) }, L);
      [[35.3, 36.25], [36.3, 37.25]].forEach(([a, b], i) => {
        const ab = ease(t, a, a + 0.25) * (1 - ease(t, b - 0.25, b));
        PORTAS[i].rotation.y = -1.45 * ab;
        if (ab > 0.02) {
          const n = t >= a + 0.3 && t < b - 0.2 ? Math.floor(((t - a) * 9) % 4) : -1, fr = n < 0 ? DONOS[i].olha : DONOS[i].nao[[0, 1, 2, 1][n]];
          figurante(DONO_M[i], BX + [-5.7, -4.0][i], -1.75, fr, '#ffe0b8');
        }
      });
    } else {
      // "então": José aponta o estábulo com luz, no fim da rua; Maria cansada no burrinho
      camAt([BX + 4.55, 1.5, 6.8], [BX + 4.6, 1.3, -1.5], 50);
      RUA_L.intensity = 9; RUA_L.position.set(BX + 4.0, 2.4, 2.4); hemi.color.set('#c8b8b0');
      viajantes(t, BX + 3.55, 0.6, L, false, { e: t >= 37.72 ? 'happy' : 'sad', blink: B(3), look: 0.5 },
        t >= 37.72 ? { e: 'happy', look: 0.9, armR: 1.55, bendR: 0.05, dx: 1.6 } : { e: 'sad', look: -0.3, dx: 1.6 });
      glow(BX + 6.4, 1.0, -2.8, 2.2, 0.5);
    }
  } else if (t < 46.24 || t >= 52.84) {
    // ——— 6 · o estábulo: lampião aceso; boi, burro e ovelhas; a manjedoura ———
    LAMP_L.intensity = 6;
    glow(EX + 1.25, 2.55, 1.05, 1.4, 0.55);
    L = '#ffe6cc';
    const cheirar = ease(t, 44.6, 45.2) * (1 - ease(t, 45.9, 46.2));
    bicho(BOI, EX - 2.0, -1.7, -0.2, t, { cab: 0.25 + 0.55 * cheirar });
    bicho(BURRO, EX + 1.55, -1.15, Math.PI + 0.25, t, { cab: 0.3 + 0.5 * cheirar });
    for (const [i, x, z, ry] of [[0, -1.8, 0.9, -0.6], [1, 1.9, 0.9, Math.PI + 0.5], [2, -2.2, -2.2, 0.3], [3, 3.0, -0.3, Math.PI - 0.3]]) bicho(OVELHAS[i], EX + x, z, ry, t, { cab: 0.4 + 0.2 * Math.sin(t + i) });
    if (t < 40.48) {
      // "Jesus nasce": Maria sentada no feno com o bebê no colo; José ao lado; "lugar improvisado": a câmera se afasta
      pessoa('maria', EX - 0.7, 0.55, { e: 'happy', blink: false, look: 0.3, sentado: true, ...COLO }, L);
      pessoa('jose', EX + 0.25, 0.35, { e: 'happy', blink: false, look: -0.7, ...SOLTO }, L);
    } else if (t < 46.24) {
      // "manjedoura": Maria deita o bebê no feno, com carinho; "o salvador do mundo": brilho suave; "onde os animais comem"
      const deitou = t >= 41.05;
      const pm = deitou ? { e: 'happy', blink: false, look: 0.7, ajoelhado: true, armL: 0.6, bendL: -1.2, armR: 1.0, bendR: -0.8 }
        : { e: 'happy', blink: false, look: 0.7, ajoelhado: true, bebe: 'maos', armL: 1.3, bendL: -1.0, armR: 1.7, bendR: -0.9 };
      pessoa('maria', EX - 0.95, 0.3, pm, L);
      if (t >= 43.36) pessoa('jose', EX + 0.85, -0.45, { e: 'happy', blink: B(2), look: -0.6, ...MAOS }, L);
      if (deitou) bebeManj(1, ease(t, 42.64, 43.3), '#fff4e6');
    } else {
      // 52,84 · os pastores chegam e se ajoelham: "com os próprios olhos"
      bebeManj(1, 0.6, '#fff4e6');
      if (t < 54.16) {
        const viu = t >= 53.28;
        const curva = ease(t, 53.28, 53.7);
        pessoa('maria', EX - 0.85, 0.2, { e: 'happy', blink: false, look: 0.6, ajoelhado: true, ...ORA, aceno: 8 }, L);
        pessoa('jose', EX + 0.62, -0.65, { e: 'happy', blink: false, look: -0.5, ...MAOS }, L);
        pessoa('p1', EX + 0.82, 1.55, { e: viu ? 'happy' : 'surprised', blink: false, look: 0.8, ajoelhado: true, ...(viu ? ORA : MAOS), lean: 4 + 10 * curva, aceno: 22 * curva }, L);
        pessoa('p2', EX + 0.5, 0.7, { e: viu ? 'happy' : 'surprised', blink: false, look: -0.8, ajoelhado: true, ...(viu ? ORA : MAOS), lean: -4 - 10 * curva, aceno: 22 * curva }, L);
        pessoa('p3', EX - 0.3, 1.75, { e: viu ? 'happy' : 'surprised', blink: false, look: -0.6, ajoelhado: true, ...ORA, lean: -6 * curva, aceno: 16 * curva }, L, 0, 0.75);
      } else {
        // o fim: todos em volta, de longe; depois Maria e José "tentando entender"; e o bebê "num canto simples"
        const longe = t < 57.48;
        pessoa('maria', EX - (t >= 61.84 ? 1.1 : longe ? 0.62 : 0.48), 0.3, longe ? { e: 'happy', look: 0.6, ajoelhado: true, ...ORA } : { e: t < 60.75 && t >= 58.88 ? 'confuso' : 'happy', blink: B(1), look: t < 59.9 ? 0.9 : 0.4, ajoelhado: true, ...ORA }, L);
        pessoa('jose', EX + (t >= 61.84 ? 1.1 : 0.62), 0.05, longe ? { e: 'happy', look: -0.6, ...SOLTO } : { e: t < 60.75 ? 'confuso' : 'happy', blink: B(2), look: t < 59.9 ? -0.9 : -0.4, ...(t < 60.75 ? { armL: 0.3, bendL: -0.3, armR: 0.9, bendR: -2.3 } : MAOS) }, L);
        if (longe) {
          pessoa('p1', EX - 1.3, -0.9, { e: 'happy', look: 0.5, ajoelhado: true, ...ORA }, L);
          pessoa('p2', EX + 1.2, -1.0, { e: 'happy', look: -0.5, ajoelhado: true, ...ORA }, L);
          pessoa('p3', EX - 0.1, -1.2, { e: 'happy', look: 0, ajoelhado: true, ...MAOS }, L, 0, 0.85);
        }
        bebeManj(1, 0.5, '#fff4e6');
        if (t >= 61.84) { BOI.G.visible = false; BURRO.G.visible = false; }
      }
    }
  } else {
    // ——— 7 · o campo à noite: pastores com as ovelhas; os anjos aparecem; "ele nasceu"; correm para ver ———
    const fogo = 1 - 0.0 * t; FOGO_L.intensity = 3.5 * fogo;
    FOGO.forEach((f, i) => { f.visible = true; f.scale.set(1, 1 + 0.12 * Math.sin(t * 9 + i * 2), 1); });
    if (t < 51.32) {
      glow(CX + 0.5, 0.35, 1.45, 0.9, 0.45);
      const susto = t >= 47.75, nasceu = t >= 49.84;
      L = susto ? mixc('#e6dcd8', '#fff2dc', ease(t, 47.6, 48.6)) : '#e6dcd8';
      const pp = (lado, look) => nasceu ? { e: 'happy', blink: false, look: 0, ...ERGUE } : susto ? { e: 'surprised', blink: false, look: 0, ...MAOS } : { e: 'happy', blink: B(lado + 4), look, sentado: true, ...SOLTO };
      pessoa('p1', CX - 0.95, 0.15, { ...pp(1, 0.6), ...(susto ? {} : { cajado: 1 }) }, L);
      pessoa('p2', CX + 0.95, 0.15, pp(2, -0.6), L);
      pessoa('p3', CX - 0.1, -0.45, pp(3, 0), L, 0, 0.85);
      for (const [i, x, z, ry] of [[0, -2.4, 0.8, 0.3], [1, 2.3, 1.0, Math.PI - 0.3], [2, -1.6, -1.6, 0.6], [3, 1.9, -1.5, Math.PI + 0.4], [4, -3.4, -0.6, 0.1], [5, 3.4, -0.2, Math.PI]]) bicho(OVELHAS[i], CX + x, z, ry, t, { cab: susto ? 0 : 0.6 });
      // os anjos: um grande, perto, no céu; o coro em volta, aparecendo aos poucos
      if (t >= 47.6) {
        const o = ease(t, 47.6, 48.2);
        anjo(CX + 0.1, -3.6, nasceu ? ERGUE : { armL: 1.5, bendL: -0.3, armR: 1.5, bendR: -0.3 }, 1.45, 2.2, o);
        const CORO = [[-3.4, 4.6, -9], [3.3, 4.9, -9.5], [-1.8, 6.6, -11], [1.9, 6.9, -11.5], [-4.6, 7.6, -13], [4.4, 7.8, -13]];
        CORO.forEach(([x, y, z], i) => { const oi = ease(t, 47.9 + i * 0.18, 48.5 + i * 0.18); if (oi < 0.01) return;
          figurante(CORO_M[i], CX + x, z, nasceu ? CORO_TX.ergue : CORO_TX.abre, '#ffffff', y + Math.sin(t * 1.2 + i) * 0.06, 1.1, oi); CORO_M[i].renderOrder = 3;
          const h = CORO_H[i]; h.visible = true; h.position.set(CX + x, y + 1.25, z - 0.1); h.quaternion.copy(cam.quaternion); h.scale.setScalar(3.0); h.material.opacity = 0.35 * oi; });
      }
    } else {
      // "saem correndo pra ver": os três correm morro abaixo, com as ovelhas atrás; Belém lá na frente
      L = '#e6dcd8';
      const x0 = CX - 3.6 + (t - 51.32) * 3.0;
      camAt([CX - 0.6, 1.5, 6.6], [CX - 0.3, 1.2, 0], 48);
      pessoa('p1', x0 + 1.5, 0.2, { e: 'happy', blink: false, look: 1, cajado: 1, armL: 0.6, bendL: -0.6, armR: 1.4, bendR: -1.6, walk: t * 17, bob: -Math.abs(Math.sin(t * 17)) * 0.03, lean: 12 }, L);
      pessoa('p2', x0 + 0.5, -0.4, { e: 'happy', blink: false, look: 1, armL: 1.4, bendL: -1.6, armR: 1.4, bendR: -1.6, walk: t * 17 + 1.5, bob: -Math.abs(Math.sin(t * 17 + 1.5)) * 0.03, lean: 12 }, L);
      pessoa('p3', x0 + 2.4, -0.1, { e: 'happy', blink: false, look: 1, armL: 1.4, bendL: -1.6, armR: 1.4, bendR: -1.6, walk: t * 18 + 3, bob: -Math.abs(Math.sin(t * 18 + 3)) * 0.03, lean: 13 }, L, 0, 0.85);
      for (const [i, dx, z] of [[0, -0.6, 0.9], [1, -1.4, 0.4]]) bicho(OVELHAS[i], x0 + dx, z, 0, t, { walk: t * 18 + i });
    }
  }
  for (const c of Object.values(cards)) if (c.m.visible) encara(c.m);
  ceu.position.copy(cam.position); ESTRELAS.position.copy(cam.position);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
