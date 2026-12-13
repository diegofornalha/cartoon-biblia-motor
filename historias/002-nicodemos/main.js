// João 3 · Nicodemos — v2 no estilo Cartoon 3D: personagens 2D (cabeça de feijão, contorno ameixa) num mundo 3D toon.
// A linha do tempo é a da narração (nicodemos.mp3): cada cena e cada evento está preso ao segundo da palavra dele.
// window.render(t) é função pura de t; window.DUR é a duração do áudio.
import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 54.64;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

// cenas da narração (s)
const CENAS = [[0, 8], [8, 18.4], [18.4, 28.6], [28.6, 36.6], [36.6, 41], [41, 49.8], [49.8, DUR]];
const cenaDe = t => { for (let i = CENAS.length - 1; i >= 0; i--) if (t >= CENAS[i][0]) return i + 1; return 1; };

// ——— renderer ———
const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(42, W / H, 0.05, 900); scene.add(cam);

const grad3 = (() => { const d = new Uint8Array([95, 95, 95, 255, 175, 175, 175, 255, 255, 255, 255, 255]); const t = new THREE.DataTexture(d, 3, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const toon = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: grad3, ...extra });
const inkMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
function contorno(m, th = 0.035) {
  m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox, s = new THREE.Vector3(); b.getSize(s);
  const o = new THREE.Mesh(m.geometry, inkMat); o.scale.set(1 + 2 * th / Math.max(s.x, .01), 1 + 2 * th / Math.max(s.y, .01), 1 + 2 * th / Math.max(s.z, .01)); m.add(o); return m;
}
const add = (parent, m, x, y, z, th) => { m.position.set(x, y, z); parent.add(m); if (th !== 0) contorno(m, th ?? 0.035); return m; };
const tex = cv => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// ——— céu ———
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, night: { value: 0 }, moon: { value: v3(-.32, .42, -1).normalize() }, sol: { value: 0 } },
  vertexShader: `varying vec3 vd; void main(){ vd = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor, moon; uniform float night, sol; varying vec3 vd;
    float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
    void main(){ float y = clamp(vd.y,0.,1.); vec3 c = mix(hor, top, pow(y, .55));
      if(night>0.){ vec3 q = floor(vd*380.); float s = step(.9962, h(q)) * smoothstep(.04,.3,vd.y); c += vec3(s)*night*.95;
        float md = dot(vd, moon); c = mix(c, vec3(1.,.97,.86), smoothstep(.9990,.9994,md)*night); c += vec3(.25,.28,.4)*smoothstep(.982,.9994,md)*night*.4; }
      if(sol>0.){ vec3 sd = normalize(vec3(.45,.06,-1.)); float d = dot(vd, sd); c = mix(c, vec3(1.,.9,.62), smoothstep(.9975,.998,d)*sol); c += vec3(1.,.6,.3)*smoothstep(.95,.998,d)*sol*.35; }
      gl_FragColor = vec4(c,1.); }`,
});
scene.add(new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat));

// ——— luzes ———
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key); scene.add(key.target);
const lampadas = [[-2.6, 1.15, -2.9], [2.6, 1.15, -2.9]].map(([x, y, z]) => { const l = new THREE.PointLight('#ffb860', 4, 7, 1.6); l.position.set(x, y, z); scene.add(l); return l; });
const luzLanterna = new THREE.PointLight('#ffc27a', 0, 5, 1.6); scene.add(luzLanterna);
const luzCone = new THREE.PointLight('#ffe2a8', 0, 9, 1.3); scene.add(luzCone);

// ——— cidade à noite ———
const cidade = new THREE.Group(); scene.add(cidade);
{
  const sc = canvas(1024, 1024), g = sc.getContext('2d');
  g.fillStyle = '#9c8a74'; g.fillRect(0, 0, 1024, 1024);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const v = rnd(x * 31 + y * 7); g.fillStyle = `hsl(32,${14 + v * 10}%,${52 + v * 12}%)`; g.beginPath(); g.roundRect(x * 64 + 3 + (y % 2) * 32, y * 64 + 3, 58, 58, 10); g.fill(); }
  const t = tex(sc); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(30, 30);
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), toon('#ffffff', { map: t })); chao.rotation.x = -Math.PI / 2; chao.position.z = -30; cidade.add(chao);
  // fachadas: casas de pedra clara, teto plano com parapeito, janelas em arco (algumas acesas)
  const fachada = (w, h, base, seed) => {
    const S = 110, cw = Math.round(w * S), ch = Math.round(h * S);
    const c = canvas(cw, ch), gg = c.getContext('2d'), e = canvas(cw, ch), ge = e.getContext('2d');
    ge.fillStyle = '#000'; ge.fillRect(0, 0, cw, ch); gg.fillStyle = base; gg.fillRect(0, 0, cw, ch);
    for (let i = 0; i < 40; i++) { gg.fillStyle = `rgba(${rnd(seed + i) > .5 ? '255,255,255' : '70,50,40'},${.04 + rnd(seed * 3 + i) * .05})`; gg.beginPath(); gg.ellipse(rnd(seed + i * 7) * cw, rnd(seed + i * 13) * ch, 30 + rnd(i) * 80, 20 + rnd(i + 1) * 50, 0, 0, 7); gg.fill(); }
    gg.fillStyle = '#0b0a0c'; gg.fillRect(0, 0, cw, 6);
    const cols = Math.max(1, Math.round(w / 2.2)), rows = Math.max(1, Math.round(h / 2.4));
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      const fx = (k + .5) / cols * cw, fy = ch - (r + .55) * ch / rows, ww = .62 * S, wh = .95 * S;
      const porta = r === 0 && k === Math.floor(cols / 2);
      const x = fx - ww / 2, y = porta ? ch - 1.75 * S : fy - wh / 2, hh = porta ? 1.75 * S : wh;
      gg.beginPath(); gg.moveTo(x, y + hh); gg.lineTo(x, y + ww / 2); gg.arc(fx, y + ww / 2, ww / 2, Math.PI, 0); gg.lineTo(x + ww, y + hh); gg.closePath();
      gg.fillStyle = porta ? '#5a3a28' : '#2a3150'; gg.fill(); gg.lineWidth = 6; gg.strokeStyle = '#0b0a0c'; gg.stroke();
      if (!porta && rnd(seed * 11 + r * 5 + k) > 0.35) { ge.fillStyle = '#ffbf66'; ge.beginPath(); ge.moveTo(x, y + hh); ge.lineTo(x, y + ww / 2); ge.arc(fx, y + ww / 2, ww / 2, Math.PI, 0); ge.lineTo(x + ww, y + hh); ge.closePath(); ge.fill(); }
    }
    return { map: tex(c), emissiveMap: tex(e) };
  };
  const cores = ['#d9c9a8', '#e6d6b4', '#cdb894', '#e0cfa8', '#c9b28a', '#ead9b8'];
  const casas = [];
  const casa = (x, z, w, h, d, i) => {
    const f = fachada(w, h, cores[i % cores.length], i + 3), side = toon(cores[i % cores.length]);
    const front = toon('#ffffff', { map: f.map, emissiveMap: f.emissiveMap, emissive: new THREE.Color('#ffffff'), emissiveIntensity: 1 });
    casas.push(front);
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, side, side, front, side]); add(cidade, b, x, h / 2, z, 0.05);
    add(cidade, new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, 0.3, d + 0.2), toon('#bfa98a')), x, h + 0.15, z, 0.04);
  };
  let i = 0;
  for (let x = -14; x < 14; i++) { const w = 3.4 + rnd(i * 3) * 2.2, h = 3.4 + rnd(i * 5) * 2.6; casa(x + w / 2, -8.5 - rnd(i) * 1.2, w, h, 4, i); x += w + 0.3; }
  for (let x = -20; x < 20; i++) { const w = 4 + rnd(i * 3) * 3, h = 5 + rnd(i * 5) * 4; casa(x + w / 2, -18 - rnd(i) * 3, w, h, 5, i); x += w + 0.8; }
  cidade.userData.casas = casas;
  // mureta do terraço, com vãos, e lamparinas
  const pedra = toon('#b7a58f');
  add(cidade, new THREE.Mesh(new THREE.BoxGeometry(6, 0.9, 0.35), pedra), -4.2, 0.45, -3.0);
  add(cidade, new THREE.Mesh(new THREE.BoxGeometry(6, 0.9, 0.35), pedra), 4.2, 0.45, -3.0);
  const chama = new THREE.MeshBasicMaterial({ color: '#ffd27a' });
  for (const x of [-2.6, 2.6]) { add(cidade, new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.14, 12), toon('#8a5a3a')), x, 0.97, -2.9); add(cidade, new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), chama), x, 1.09, -2.9, 0); }
  // oliveiras
  for (const [x, z, s] of [[-3.6, -1.6, 1.0], [3.9, -2.0, 1.1], [-6.5, -5.2, 1.3], [6.8, -5.6, 1.2]]) {
    add(cidade, new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s, 0.2 * s, 1.6 * s, 8), toon('#5a3e2e')), x, 0.8 * s, z);
    for (let k = 0; k < 4; k++) add(cidade, new THREE.Mesh(new THREE.IcosahedronGeometry(0.62 * s, 0), toon(['#5e7a4e', '#6f8a5a', '#53704a'][k % 3])), x + Math.cos(k * 1.7) * .45 * s, (1.8 + (k % 2) * .35) * s, z + Math.sin(k * 1.7) * .3 * s);
  }
  add(cidade, new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), toon('#8c7c6e')), 2.3, 0.14, 1.2);
  add(cidade, new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), toon('#8c7c6e')), -2.6, 0.11, 1.6);
}

// ——— deserto ———
const deserto = new THREE.Group(); scene.add(deserto);
let serpente;
{
  add(deserto, new THREE.Mesh(new THREE.PlaneGeometry(200, 200), toon('#d8ae74')), 0, 0, -40, 0).rotation.x = -Math.PI / 2;
  for (const [x, z, sx, sy, c] of [[-14, -30, 16, 4, '#d29e62'], [12, -34, 18, 5, '#c98f56'], [0, -55, 30, 9, '#bf8650'], [-30, -50, 20, 7, '#c4925f']]) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon(c)); d.scale.set(sx, sy, sx * .5); add(deserto, d, x, 0, z, 0);
  }
  for (const [x, z, r, c] of [[-5.5, -9, 1.4, '#e6d3b0'], [-2.4, -12, 1.2, '#b98a5c'], [4.6, -10, 1.6, '#e6d3b0'], [7.8, -14, 1.3, '#b98a5c'], [1.6, -16, 1.1, '#e6d3b0']]) {
    add(deserto, new THREE.Mesh(new THREE.ConeGeometry(r, r * 1.25, 6), toon(c)), x, r * 0.62, z, 0.05);
  }
  for (const [x, z, s] of [[-2.8, 1.0, .3], [2.6, 0.6, .25], [3.8, -3.6, .5], [-4.2, -4.0, .45]]) add(deserto, new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), toon('#a9805a')), x, s * .5, z);
  // haste com a serpente de bronze
  const madeira = toon('#6b4a30');
  add(deserto, new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 3.4, 10), madeira), 0.1, 1.7, -0.6);
  add(deserto, new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.09, 0.09), madeira), 0.1, 3.1, -0.6);
  serpente = new THREE.Group(); deserto.add(serpente); serpente.position.set(0.1, 0, -0.6);
  const pts = []; for (let i = 0; i <= 60; i++) { const k = i / 60, a = k * Math.PI * 6.4, r = 0.17 - 0.03 * k; pts.push(v3(Math.cos(a) * r, 2.0 + k * 1.35, Math.sin(a) * r)); }
  const bronze = toon('#d08a3a', { emissive: new THREE.Color('#5a2e08'), emissiveIntensity: 0.6 });
  add(serpente, new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.055, 10), bronze), 0, 0, 0, 0.02);
  const cab = new THREE.Mesh(new THREE.SphereGeometry(0.1, 14, 10), bronze); cab.scale.set(1.5, 0.9, 1); add(serpente, cab, 0.18, 3.42, 0.05, 0.02);
}

// ——— efeitos ———
const somar = (c, o = 0.3) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false });
const cone = new THREE.Group(); scene.add(cone);
const coneMat = somar('#ffdf9a', 0.0);
{ const cm = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.85, 9, 32, 1, true), coneMat); cm.position.set(0, 4.5, 0); cone.add(cm); }
const discoMat = somar('#ffe2a8', 0.0);
const disco = new THREE.Mesh(new THREE.CircleGeometry(1.0, 32), discoMat); disco.rotation.x = -Math.PI / 2; disco.position.y = 0.02; cone.add(disco);

const mundo = new THREE.Group(); scene.add(mundo);
{
  add(mundo, new THREE.Mesh(new THREE.SphereGeometry(0.32, 32, 16), toon('#3c7be0', { emissive: new THREE.Color('#1a3f8a'), emissiveIntensity: 0.9 })), 0, 0, 0, 0.02);
  const terra = toon('#6fcb6a', { emissive: new THREE.Color('#2c6a2a'), emissiveIntensity: 0.8 });
  for (let i = 0; i < 7; i++) { const a = rnd(i) * 6.28, b = (rnd(i + 9) - .5) * 2; const m = new THREE.Mesh(new THREE.SphereGeometry(0.12 + rnd(i + 3) * .05, 10, 8), terra); m.scale.set(1, .55, 1); m.position.set(.28 * Math.cos(a) * Math.cos(b), .28 * Math.sin(b), .28 * Math.sin(a) * Math.cos(b)); m.lookAt(0, 0, 0); mundo.add(m); }
  const halo = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 12), somar('#9fd0ff', 0.18)); mundo.add(halo);
}

const faiscas = Array.from({ length: 48 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), somar('#ffe08a', 1)); scene.add(m); return m; });
const BURSTS = [[11.08, [0.65, 1.7, 0.2], '#cfe8ff'], [26.16, [0.65, 2.3, 0.1], '#ffe08a'], [31.6, [0.1, 3.3, -0.6], '#ffd08a'], [33.2, [-0.95, 2.75, 0.1], '#fff0b0'],
  [38.8, [0, 1.75, 0.2], '#ffe08a'], [45.36, [0.1, 2.7, 0.0], '#ffe08a']];
function faiscasEm(t) {
  let b = null; for (const x of BURSTS) if (t >= x[0] && t < x[0] + 1.3) b = x;
  faiscas.forEach((m, i) => {
    if (!b) { m.visible = false; return; }
    const k = (t - b[0]) / 1.3, a = rnd(i * 3.1) * 6.28, up = rnd(i * 7.7) * 2 - .6, sp = 0.6 + rnd(i * 1.3) * 1.2;
    m.visible = true; m.material.color.set(b[2]); m.material.opacity = (1 - k) * (1 - k);
    m.position.set(b[1][0] + Math.cos(a) * sp * k, b[1][1] + up * sp * k * .8 - k * k * .6, b[1][2] + Math.sin(a) * sp * k * .6);
    const s = 1 + (1 - k); m.scale.setScalar(s);
  });
}

const folhas = Array.from({ length: 70 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.08), toon(['#7fa35e', '#a8c27a', '#c9b27a'][i % 3], { side: THREE.DoubleSide })); scene.add(m); return m; });
function ventoEm(t) {
  const t0 = 14.0, t1 = 18.4, raj = 17.44, on = ease(t, t0, t0 + 0.6) * (1 - ease(t, t1 - 0.3, t1 + 0.4));
  folhas.forEach((m, i) => {
    m.visible = on > 0.02; if (!m.visible) return;
    const v = 0.7 + rnd(i) * 0.6, forte = 1 + 2.2 * ease(t, raj - 0.3, raj + 0.2) * (1 - ease(t, raj + 0.8, raj + 1.6));
    const dist = (t - t0) * 2.6 * v * (1 + (forte - 1) * .7) + (forte - 1) * (t - raj > 0 ? (t - raj) : 0) * 2.5;
    const x = ((rnd(i * 5) * 12 - 6 + dist + 6) % 12 + 12) % 12 - 6;
    m.position.set(x, 0.2 + rnd(i * 2) * 3.0 + .25 * Math.sin(t * 3 + i), -3 + rnd(i * 9) * 6);
    m.rotation.set(t * 4 * v + i, t * 3 + i, t * 5 * v); m.scale.setScalar(on);
  });
}

const veu = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: '#fff4d8', transparent: true, opacity: 0, depthTest: false, depthWrite: false }));
veu.position.z = -0.3; veu.renderOrder = 999; cam.add(veu);
const clarao = t => Math.max(...[[26.16, .55], [45.36, .4]].map(([a, f]) => t >= a && t < a + 0.5 ? f * Math.pow(1 - (t - a) / 0.5, 2) : 0));

// ——— personagens ———
const ELENCO = {
  jesus: { pele: '#e2b98f', manto: '#f1e9d8', barra: '#b5603c', cabelo: '#3a2418', estilo: 'longo', barba: '#3a2418' },
  nico: { pele: '#ecc6a0', manto: '#3b2f6e', barra: '#d9a441', capuz: '#2e3f7f', barba: '#d4cfc6' },
  moises: { pele: '#d9ae85', manto: '#9c7a52', barra: '#5e4630', capuz: '#7a5a3c', barba: '#ece8e0' },
  povo: { pele: '#c99a72', manto: '#5e7fa8', barra: '#e6d3b0', faixa: '#b5603c', cabelo: '#2a1d16', estilo: 'curto' },
  outro: { pele: '#d8b08a', manto: '#3a3440', barra: '#55505e', capuz: '#2a2630' },
};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const c = canvas(600, 1000), tx = tex(c), geo = new THREE.PlaneGeometry(1.2, 2.0); geo.translate(0, 1.0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx };
}
function pessoa(k, x, z, p, luz, y = 0) {
  const c = cards[k]; c.m.visible = true; c.m.position.set(x, y, z);
  c.m.rotation.y = Math.atan2(cam.position.x - x, cam.position.z - z);
  c.m.material.color.set(luz); drawRobed(c.g, p, ELENCO[k]); c.tx.needsUpdate = true;
}
const andar = (t, a, b, x0, x1) => ({ x: lerp(x0, x1, ease(t, a, b)), walk: t > a && t < b ? (t - a) * 9 : 0, bob: t > a && t < b ? -Math.abs(Math.sin((t - a) * 9)) * 0.012 : 0 });
const tremer = (t, a, b) => t > a && t < b ? Math.sin(t * 60) * 2.5 : 0;

// ——— câmera: planos com corte seco, sempre andando um pouco ———
function plano(t, a, b, p0, p1, l0, l1, fov = 42) { const k = sm((t - a) / (b - a)); cam.position.set(lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k), lerp(p0[2], p1[2], k)); cam.lookAt(lerp(l0[0], l1[0], k), lerp(l0[1], l1[1], k), lerp(l0[2], l1[2], k)); cam.fov = fov; cam.updateProjectionMatrix(); }
const PL = [];
const P = (a, b, p0, p1, l0, l1, fov) => PL.push([a, b, p0, p1, l0, l1 || l0, fov]);
// 1 · a visita
P(0, 3.2, [0, 2.3, 10.5], [-0.3, 2.1, 9.2], [-0.8, 1.8, -2], null, 46);
P(3.2, 5.6, [0, 1.45, 7.6], [0, 1.4, 6.9], [0, 1.25, 0], null, 40);
P(5.6, 8, [-0.35, 1.5, 3.3], [-0.4, 1.48, 2.9], [-0.65, 1.35, 0], null, 40);
// 2 · nascer de novo / o vento
P(8, 9.6, [0.35, 1.5, 3.3], [0.4, 1.48, 2.9], [0.65, 1.35, 0], null, 40);
P(9.6, 11, [-0.35, 1.5, 3.1], [-0.38, 1.48, 2.8], [-0.65, 1.35, 0], null, 40);
P(11, 14, [0, 1.45, 7.6], [0, 1.4, 6.8], [0, 1.25, 0], null, 40);
P(14, 18.4, [0.8, 1.0, 9.5], [0.6, 1.0, 8.6], [0, 1.7, -1], null, 46);
// 3 · não entendeu / veio do céu
P(18.4, 21, [-0.35, 1.5, 3.1], [-0.38, 1.48, 2.8], [-0.65, 1.35, 0], null, 40);
P(21, 24.8, [0, 1.45, 7.6], [0, 1.4, 6.8], [0, 1.25, 0], null, 40);
P(24.8, 27.3, [0.3, 0.45, 5.2], [0.35, 0.5, 4.6], [0.65, 2.4, 0], null, 50);
P(27.3, 28.6, [-0.35, 1.5, 3.1], [-0.38, 1.48, 2.85], [-0.65, 1.35, 0], null, 40);
// 4 · a serpente no deserto
P(28.6, 30.3, [0, 2.3, 11], [0, 2.1, 9.8], [0, 1.8, -2], null, 46);
P(30.3, 33, [-0.5, 0.4, 5.2], [-0.45, 0.45, 4.6], [0.1, 2.5, -0.6], null, 50);
P(33, 36.6, [-0.65, 1.5, 3.4], [-0.68, 1.48, 3.0], [-0.95, 1.35, 0.4], null, 40);
// 5 · Deus amou o mundo
P(36.6, 38.4, [0, 1.5, 7.6], [0, 1.5, 6.9], [0, 1.35, 0], null, 40);
P(38.4, 41, [0.2, 0.6, 4.6], [0.2, 0.65, 4.1], [0, 1.85, 0.2], null, 48);
// 6 · a escolha: luz e trevas (planos que seguem quem anda ficam em render())
P(41, 43.1, [0, 2.0, 10], [0, 1.9, 9.2], [-0.3, 1.4, -0.5], null, 44);
// 7 · nascer de novo e andar na luz
P(49.8, 52.3, [-0.35, 1.5, 3.3], [-0.38, 1.48, 2.95], [-0.65, 1.35, 0], null, 40);
P(52.3, DUR, [0.6, 1.9, 10], [0.9, 1.8, 9.2], [0.7, 1.6, -1], null, 44);

// ——— ambientes ———
const AMB = {
  noite: { top: '#0b1236', hor: '#2a3c78', night: 1, sol: 0, hs: '#7a86c8', hg: '#3a2c3a', hi: 1.4, kc: '#b8c4ff', ki: 1.5, lamp: 5, casa: 1, luz: '#d4d8f4' },
  escuro: { top: '#04060e', hor: '#0e1430', night: .7, sol: 0, hs: '#3a4070', hg: '#1a1420', hi: 0.55, kc: '#8090d0', ki: 0.35, lamp: 0, casa: 0.35, luz: '#5a5e80' },
  deserto: { top: '#3a2f7a', hor: '#f2a65a', night: .15, sol: 1, hs: '#ffd9b0', hg: '#8a5a3a', hi: 2.2, kc: '#ffb070', ki: 2.2, lamp: 0, casa: 0, luz: '#ffe6c8' },
  manha: { top: '#4c63b0', hor: '#ffb27a', night: 0, sol: 1, hs: '#ffe8d0', hg: '#9a7a5a', hi: 2.1, kc: '#ffc890', ki: 2.0, lamp: 0, casa: 0.15, luz: '#fff0e0' },
};
function ambiente(a) {
  skyMat.uniforms.top.value.set(a.top); skyMat.uniforms.hor.value.set(a.hor); skyMat.uniforms.night.value = a.night; skyMat.uniforms.sol.value = a.sol;
  hemi.color.set(a.hs); hemi.groundColor.set(a.hg); hemi.intensity = a.hi; key.color.set(a.kc); key.intensity = a.ki;
  lampadas.forEach(l => l.intensity = a.lamp); cidade.userData.casas.forEach(m => m.emissiveIntensity = a.casa);
}
const mixc = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), clamp(k)).getHexString();

function render(t) {
  t = clamp(t, 0, DUR - 1e-3);
  const n = cenaDe(t);
  for (const c of Object.values(cards)) c.m.visible = false;
  const pl = PL.find(p => t >= p[0] && t < p[1]); if (pl) plano(t, ...pl);
  const amb = n === 4 ? AMB.deserto : n === 6 ? AMB.escuro : n === 7 ? AMB.manha : AMB.noite;
  ambiente(amb);
  cidade.visible = n !== 4; deserto.visible = n === 4;
  mundo.visible = false; cone.visible = false; coneMat.opacity = 0; discoMat.opacity = 0; luzCone.intensity = 0; luzLanterna.intensity = 0;
  const L = amb.luz, B = s => blinkAt(t, s);
  const acender = (x, z, t0, f = 1) => { const k = ease(t, t0, t0 + 0.35) * f; cone.visible = k > 0; cone.position.set(x, 0, z); coneMat.opacity = 0.22 * k; discoMat.opacity = 0.35 * k; luzCone.position.set(x, 2.2, z + 0.6); luzCone.intensity = 9 * k; return k; };

  if (n === 1) {
    const w = andar(t, 0.2, 2.8, -3.6, -0.65);
    const aceno = t > 3.0 && t < 3.9;
    pessoa('nico', w.x, 0, { e: talk(t, 4.0, 7.4) ? 'talk' : 'neutral', blink: B(1), look: t > 2.8 ? 1 : 0.6, walk: w.walk, bob: w.bob, lean: t > 4.1 && t < 7.2 ? 4 : 0, lanterna: 1, armR: aceno ? 2.7 : 0.2, bendR: aceno ? 0.4 + 0.3 * Math.sin(t * 18) : 0.12 }, L);
    pessoa('jesus', 0.65, 0, { e: t > 3.1 ? 'happy' : 'neutral', blink: B(2), look: t > 2.6 ? -1 : 0.2, bob: t > 7.0 && t < 7.6 ? -Math.abs(Math.sin((t - 7) * 10)) * .006 : 0 }, L);
    luzLanterna.intensity = 3; luzLanterna.position.set(w.x - 0.3, 0.7, 0.3);
  } else if (n === 2) {
    const sus = t > 9.7 && t < 12.6, olhaVento = t > 15.2;
    pessoa('nico', -0.65, 0, { e: sus ? 'surprised' : t > 17.6 ? 'happy' : t > 12.6 ? 'focus' : 'neutral', blink: B(1), look: olhaVento ? (t < 16.8 ? -1 : 1) : 1, lean: sus ? -6 + tremer(t, 9.7, 10.3) : t > 12.6 && t < 15.2 ? 5 : 0, lanterna: 1 }, L);
    const aponta = t > 15.6;
    pessoa('jesus', 0.65, 0, { e: talk(t, 8.2, 18.3) ? 'talk' : 'neutral', blink: B(2), look: aponta ? -1 : -0.8, armR: t > 9.4 && t < 11.6 ? 1.3 : 0.2, bendR: t > 9.4 && t < 11.6 ? 0.25 : 0.12, armL: aponta ? 2.2 : 0.2, bendL: aponta ? 0.05 : 0.12 }, L);
    luzLanterna.intensity = 3; luzLanterna.position.set(-0.95, 0.7, 0.3);
  } else if (n === 3) {
    const shrug = t > 19.9 && t < 21.0, nega = t > 19.0 && t < 19.9, susto = t > 26.4;
    pessoa('nico', -0.65, 0, { e: susto ? 'surprised' : t > 18.6 ? 'sad' : 'neutral', blink: B(1), look: nega ? Math.sin((t - 19) * 14) : 1, lean: susto ? -8 : 0, armL: shrug ? 1.0 : 0.2, bendL: shrug ? 1.3 : 0.12, armR: shrug ? 1.0 : 0.2, bendR: shrug ? 1.3 : 0.12, lanterna: 1 }, L);
    const k = acender(0.65, 0, 24.96);
    const aponta = t > 21.3 && t < 23.6, ergue = t > 25.2;
    pessoa('jesus', 0.65, 0, { e: talk(t, 21.0, 28.2) ? 'talk' : 'neutral', blink: B(2), look: -1, armL: aponta ? 1.45 : ergue ? 2.6 : 0.2, bendL: aponta ? 0.05 : ergue ? 0.3 : 0.12, armR: ergue ? 2.6 : 0.2, bendR: ergue ? 0.3 : 0.12, brilho: k }, mixc(L, '#fff6e0', k));
    luzLanterna.intensity = 3; luzLanterna.position.set(-0.95, 0.7, 0.3);
  } else if (n === 4) {
    serpente.position.y = -1.4 * (1 - ease(t, 30.6, 31.6));
    const cura = t > 33.2, pulo = t > 34.4 && t < 35.1 ? Math.sin((t - 34.4) / 0.7 * Math.PI) * 0.35 : 0;
    pessoa('povo', -0.95, 0.4, { e: cura ? 'happy' : 'sad', blink: B(3), look: t > 31.3 ? 1 : 0, lean: !cura ? -6 + tremer(t, 28.9, 31.0) : 0, armL: t > 35.0 ? 2.7 : 0.2, armR: t > 35.0 ? 2.7 : 0.2, bendL: t > 35 ? .3 : .12, bendR: t > 35 ? .3 : .12 }, L, pulo);
    const ergue = t > 30.8 && t < 33.4;
    pessoa('moises', 0.95, -0.2, { e: t > 33.6 ? 'happy' : 'focus', blink: B(4), look: t > 33.4 ? -1 : -0.4, cajado: 1, armR: ergue ? 2.6 : 0.25, bendR: ergue ? 0.3 : 0.12 }, L);
  } else if (n === 5) {
    mundo.visible = t > 36.8; const km = ease(t, 36.8, 37.7);
    mundo.position.set(0, lerp(0.6, 1.75, km), 0.2); mundo.scale.setScalar(Math.max(0.001, km)); mundo.rotation.y = t * 0.7;
    const k = acender(0, 0.2, 37.84, 0.8);
    pessoa('nico', -0.8, 0, { e: t > 38.8 ? 'happy' : t > 37.2 ? 'surprised' : 'neutral', blink: B(1), look: 1, lanterna: 1 }, mixc(L, '#fff0d0', k * .4));
    pessoa('jesus', 0.8, 0, { e: 'happy', blink: B(2), look: -1, armL: t > 36.9 ? 1.3 : 0.2, bendL: t > 36.9 ? 0.25 : 0.12 }, mixc(L, '#fff0d0', k * .4));
    luzLanterna.intensity = 3; luzLanterna.position.set(-1.1, 0.7, 0.3);
  } else if (n === 6) {
    const JX = 1.1, JZ = -0.3; acender(JX, JZ, 41 - 1);
    const w = andar(t, 43.1, 45.2, -1.9, 0.05);
    const nz = lerp(0.4, 0.2, ease(t, 43.1, 45.2));
    const perto = x => clamp(1 - Math.abs(x - JX) / 2.6);
    pessoa('nico', w.x, nz, { e: t > 45.36 ? 'happy' : 'neutral', blink: B(1), look: 1, walk: w.walk, bob: w.bob, lanterna: t < 45.3 ? 1 : 0.4, armR: t > 45.5 && t < 47.2 ? 2.6 : 0.2, armL: 0.2, bendR: t > 45.5 && t < 47.2 ? .3 : .12 }, mixc(L, '#fff2dc', perto(w.x) * 1.1));
    const wo = andar(t, 46.9, 49.3, -0.6, -3.0), oz = lerp(-1.5, -0.7, ease(t, 46.9, 49.3));
    pessoa('outro', wo.x, oz, { e: t > 46.3 ? 'angry' : 'neutral', blink: B(5), look: t > 46.3 && t < 46.9 ? Math.sin((t - 46.3) * 14) : t > 46.9 ? -1 : 1, walk: wo.walk, bob: wo.bob }, mixc('#3a3e5c', '#e8e0d0', perto(wo.x) * 0.9));
    pessoa('jesus', JX, JZ, { e: t > 42 ? 'happy' : 'neutral', blink: B(2), look: -1, armL: t > 43.2 && t < 45.4 ? 1.3 : 0.2, bendL: t > 43.2 && t < 45.4 ? .25 : .12, brilho: 1 }, '#fff6e6');
    luzLanterna.intensity = t < 45.3 ? 3 : 1; luzLanterna.position.set(w.x - 0.3, 0.7, nz + 0.3);
    if (t >= 43.1 && t < 46.2) plano(t, 43.1, 46.2, [w.x + 1.1, 1.5, 4.6], [w.x + 1.0, 1.5, 4.3], [w.x + 0.4, 1.3, 0], [w.x + 0.4, 1.3, 0], 40);
    if (t >= 46.2) plano(t, 46.2, 49.8, [wo.x + 1.3, 1.6, 5.0], [wo.x + 1.2, 1.55, 4.7], [wo.x + 0.2, 1.3, -1.5], [wo.x + 0.2, 1.3, -1.5], 40);
  } else {
    const vira = t > 52.6;
    const wn = andar(t, 53.2, DUR + 0.3, -0.65, 1.2), wj = andar(t, 53.1, DUR + 0.3, 0.65, 2.6);
    pessoa('nico', wn.x, 0, { e: 'happy', blink: B(1), look: vira ? 1 : 1, walk: wn.walk, bob: t > 50.8 && t < 51.6 ? -Math.abs(Math.sin((t - 50.8) * 8)) * .008 : wn.bob }, L);
    pessoa('jesus', wj.x, 0, { e: 'happy', blink: B(2), look: vira ? 1 : -1, walk: wj.walk, bob: wj.bob }, L);
  }
  // os cartões encaram a câmera do plano já posta
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.y = Math.atan2(cam.position.x - c.m.position.x, cam.position.z - c.m.position.z);
  faiscasEm(t); ventoEm(t);
  veu.material.opacity = clarao(t);
  R.render(scene, cam);
}

window.DUR = DUR;
window.render = render;
render(0);
window.READY = true;
