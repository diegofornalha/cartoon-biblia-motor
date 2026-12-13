// 076 · Gálatas 3 — "Filhos de Deus pela fé" (narração 073_galatas-3-filhos-de-deus.mp3, 52,56 s) — estilo Cartoon 3D.
// Sem texto, letras ou números (a carta é um rolo EM BRANCO). Deus só como LUZ (colunas que descem de fora do quadro; nunca disco: regra 28).
// "Revestir-se de Cristo" = um MANTO DE LUZ curto que nasce nos ombros quando a luz CHEGA (a frente da coluna desce e passa pelo ombro: regras 16/32/47).
// Pessoas diferentes (judeu e grego, servo e livre, homem e mulher: roupas, tons de pele e idades diferentes) recebem o MESMO manto; o avental do servo enrola e sai.
// "Um só, uma família" = o grupo com uma criança no meio, de mãos dadas. "Herdeiro da promessa" = a criança recebe uma gota de luz nas mãos em concha (sem tocar o rosto).
// Abraão aparece só como LEMBRANÇA, em tom dourado (regra 59), sob as estrelas que se multiplicam. "Mais frágil do que parecia" = um muro que se desfaz em areia num toque.
// Lugares: a praça da Galácia (x = 0; o muro frágil em x = 20), o terraço de Paulo (x = −200), o rio (x = 200) e o monte de Abraão (x = 400).
// Base: 073-isaias (pessoa, ik/ikRamo/vaiPara, colunas 3D, auditoria completa) + regras da 075 (mão no quadril, partícula no rosto de qualquer um) + regras novas da 076
// (veste só com a luz, continuidade do manto, salto da veste, gota de luz nas mãos, mão no muro, cabeças dos pares, imersão, luz atrás de quem recebe, chão morto).
// Casos que PRECISAM falhar: testeQuebra() no fim (?teste=…).

import * as THREE from './vendor/three.module.js';
import { drawRobed, INK } from './toon2.js';

const W = 1080, H = 1920, DUR = 53.36;   // áudio (52,56) + respiro de 0,8 s do render.sh
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const blinkAt = (t, seed) => { const per = 2.2 + rnd(seed) * 1.4; return ((t + rnd(seed + 1) * per) % per) < 4 / 30; };
const talk = (t, a, b) => t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2;
const _c1 = new THREE.Color(), _c2 = new THREE.Color();
const mixc = (a, b, k) => '#' + _c1.set(a).lerp(_c2.set(b), clamp(k)).getHexString();
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const R = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#f0dcc0', 60, 260);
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
const ceu = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); ceu.renderOrder = -10; scene.add(ceu);
const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1); scene.add(hemi);
const key = new THREE.DirectionalLight('#ffffff', 1); key.position.set(-5, 9, 9); scene.add(key);
const nuvMat = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25, fog: false });
const NUVENS = [];
for (let i = 0; i < 20; i++) {
  const g = new THREE.Group(); scene.add(g); NUVENS.push(g); const s = 6 + rnd(i * 5) * 5, base = [0, -200, 200, 400][i % 4];
  for (const [dx, dy, k] of [[0, 0, 1], [-0.8, -0.1, .7], [.85, -.12, .75], [.3, .3, .7]]) add(g, new THREE.Mesh(esfera(s * .5 * k, 14, 10), nuvMat), dx * s * .6, dy * s * .6, 0, 0.0).scale.set(1.3, .7, .8);
  g.position.set(base + ((i / 4 | 0) - 2) * 45 + rnd(i) * 10, 40 + rnd(i * 7) * 14, -120 - rnd(i * 3) * 40);
}
// a lua (só aparece nas noites; acesa desde o início do plano)
const LUA = add(scene, new THREE.Mesh(new THREE.CircleGeometry(4.2, 32), new THREE.MeshBasicMaterial({ color: '#fff4d0', fog: false })), -14, 24, -130, 0);
const chaoTx = (cor = '#d6bd84', rep = 8) => textura(cor, g => { for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,240,200' : '150,120,70'},${.08 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, rep);
const pedraMat = [toon('#b89c7a'), toon('#a88c6c'), toon('#c4a888'), toon('#9c8468')];
function rocha(x, z, r, i = 0, sy = 0.7, y0 = 0) { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[Math.abs(i) % 4]), x, y0 + r * sy * 0.55, z, 0.03); m.scale.set(1.25, sy, 1); m.rotation.y = rnd(i * 3.3) * 3; return m; }
function arbusto(x, z, s = 1) { for (let k = 0; k < 3; k++) add(scene, new THREE.Mesh(esfera(0.28 * s, 10, 8), toon(['#6a8a3a', '#5a7a34', '#7a9a4a'][k])), x + (k - 1) * 0.22 * s, 0.2 * s + (k % 2) * 0.08, z + (k % 2) * 0.1, 0.02); }
function palmeira(x, z, h, y0 = 0) {
  for (let i = 0; i < 6; i++) { const k = i / 6; add(scene, new THREE.Mesh(cil(0.16, 0.2, h / 6 + 0.02, 8), toon(i % 2 ? '#8a6a44' : '#7a5a3a')), x + Math.sin(k * 1.2) * 0.25, y0 + h * k + h / 12, z, 0.02); }
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, f = add(scene, new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.0, 4), toon('#4f8a3a')), x + 0.25 + Math.cos(a) * 0.8, y0 + h + 0.1, z + Math.sin(a) * 0.8, 0.03); f.rotation.set(Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25); f.scale.z = 0.3; }
}
function oliveira(x, z, s = 1) {
  add(scene, new THREE.Mesh(cil(0.14 * s, 0.22 * s, 1.6 * s, 8), toon('#7a5a3a')), x, 0.8 * s, z, 0.025).rotation.z = 0.12;
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.7, 1.7, 0.65], [0.7, 1.75, 0.7], [0.1, 2.5, 0.6]]) add(scene, new THREE.Mesh(esfera(r * s, 14, 10), toon('#7a9a5a')), x + dx * s, dy * s, z, 0.03).scale.set(1.2, 0.8, 1);
}
const janelas = textura('#e8d8b0', g => { g.fillStyle = 'rgba(90,60,30,.6)'; for (let i = 0; i < 3; i++) g.fillRect(80 + i * 140, 200, 50, 70); }, 1);
const ARESTAS = [], CASAS_M = [];   // [076 revisão] arestas verticais do cenário (x, z, y0, y1): AUDIT de 'fio de marionete' sobre a cabeça
function casa(x, z, w, h, d, cor, y0 = 0) {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) ARESTAS.push([x + sx * w / 2, z + sz * d / 2, y0, y0 + h]);
  CASAS_M.push(add(scene, new THREE.Mesh(box(w, h, d), toon(cor, { map: janelas })), x, y0 + h / 2, z, 0.04));
  add(scene, new THREE.Mesh(box(w + 0.2, 0.2, d + 0.2), toon('#b8925a')), x, y0 + h + 0.1, z, 0.03);
}
const barro = textura('#e2c89a', g => { for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,220' : '160,120,80'},${.06 + rnd(i * 3) * .08})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 10 + rnd(i) * 30, 6 + rnd(i + 1) * 14, 0, 0, 7); g.fill(); } }, 2);


const nuvem = r => new THREE.IcosahedronGeometry(r, 1);
const capim = (cor = '#9aae5a', rep = 10) => textura(cor, g => { for (let i = 0; i < 1400; i++) { g.strokeStyle = `rgba(${rnd(i) > .5 ? '230,240,170' : '70,100,40'},${.12 + rnd(i * 3) * .15})`; g.lineWidth = 2; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd(i) - .5) * 6, y - 6 - rnd(i * 5) * 10); g.stroke(); } }, rep);


// ═════════ A PRAÇA DA GALÁCIA (x = 0): chão de lajes, casas de barro ao fundo, palmeira e oliveira ═════════
const PX = 0; let PRACA_CHAO = null;
const lajeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(120,90,60,.45)'; g.lineWidth = 5; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); }
  for (let j = 0; j < 8; j++) { const y = j * 64; g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,215' : '130,100,60'},${.1 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 10, 2 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }, rep);
{
  PRACA_CHAO = add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: lajeTx('#d8c49a', 14) })), PX, 0, -10, 0);
  // [076 revisão] a fileira de casas vira uma FACHADA contínua (sem as juntas verticais que caíam sobre as cabeças como fios de marionete): uma faixa baixa na frente e outra alta atrás
  const fach = (x0, x1, z, h, d, cor, rep) => { const t = janelas.clone(); t.needsUpdate = true; t.wrapS = THREE.RepeatWrapping; t.repeat.set(rep, 1); CASAS_M.push(add(scene, new THREE.Mesh(box(x1 - x0, h, d), toon(cor, { map: t })), (x0 + x1) / 2, h / 2, z, 0.04));
    add(scene, new THREE.Mesh(box(x1 - x0 + 0.2, 0.2, d + 0.2), toon('#b8925a')), (x0 + x1) / 2, h + 0.1, z, 0.03); for (const sx of [x0, x1]) for (const sz of [-1, 1]) ARESTAS.push([sx, z + sz * d / 2, 0, h]); };
  fach(PX - 16, PX + 34, -8.2, 4.0, 2.2, '#e4cca2', 19);
  fach(PX - 16, PX + 34, -13.5, 7.2, 2.5, '#d8c098', 14);
  palmeira(PX - 5.2, -5.8, 5.2); oliveira(PX + 9.5, -5.6, 1.0); palmeira(PX + 12.5, -6.4, 5.8); oliveira(PX - 8.8, -5.4, 0.9);
}
// os MUROS das divisões (plano 05): um comprido no meio (ao longo de z) e dois pares de través; afundam no chão em "perdem a força".
//   Alturas diferentes (1,10 e 1,06 m): nenhuma face de cima no mesmo plano (regra 49)
const MUROS = new THREE.Group(); scene.add(MUROS);
const pedraTx = (rx, ry) => { const t = textura('#b8a27e', g => { g.fillStyle = 'rgba(80,60,40,.55)'; for (let r = 0; r < 4; r++) { g.fillRect(0, r * 128, 512, 8); for (let c = 0; c < 3; c++) g.fillRect(((c + (r % 2) * 0.5) * 171) % 512, r * 128, 8, 128); }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,215,180' : '110,90,60'},${.1 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 12, 3 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); } }, 1); t.repeat.set(rx, ry); return t; };
const MURO_Z = [0.6, -1.8, -3.9];   // as três fileiras (cada fileira um par separado pelo muro do meio)
{ const mk = (w, h, d, x, z) => { const m = add(MUROS, new THREE.Mesh(box(w, h, d), toon('#ffffff', { map: pedraTx(Math.max(w, d) / 1.1, h / 1.1) })), x, h / 2, z, 0.03); return m; };
  mk(0.3, 1.1, 6.4, PX, -1.55);
  for (const z of [-0.6, -2.85]) for (const s of [-1, 1]) mk(2.3, 1.06, 0.3, PX + s * 1.3, z); }

// o MURO FRÁGIL (plano 10): parece de pedra, mas os tijolos se desfazem em areia no toque. Ao longo de z, entre os dois; cada tijolo cai e vira um montinho
const MF = [PX + 20, 0.0];   // na outra ponta da praça (longe dos muros do plano 05)
const TIJ = [];
const tijMat = [toon('#c4a47a', {}), toon('#b8986e', {}), toon('#ccae84', {})];
{ const nz = 6, ny = 4, L = 0.36, Hh = 0.21;   // [076 revisão] na altura do peito (0,84 m)
  for (let j = 0; j < ny; j++) for (let i = 0; i < nz; i++) { const z = MF[1] + 1.0 - (i + (j % 2) * 0.5) * L, y = Hh / 2 + j * (Hh + 0.004);
    if (z < MF[1] - 1.2) continue;
    const m = add(scene, new THREE.Mesh(box(0.28, Hh, L - 0.015), tijMat[(i + j) % 3]), MF[0], y, z, 0.012); m.userData = { y0: y, z0: z, i, j }; TIJ.push(m); } }
const AREIA = TIJ.map((b, n) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), toon(n % 2 ? '#f4e2b8' : '#ecd6a4')); m.position.set(b.position.x + (rnd(n) - 0.5) * 0.4, 0.0, b.userData.z0 + (rnd(n * 3) - 0.5) * 0.16); m.scale.set(0.001, 0.001, 0.001); m.visible = false; scene.add(m); contorno(m, 0.01); m.userData.k = 0.12 + rnd(n * 5) * 0.12; m.userData.sx = 0.8 + rnd(n * 7) * 0.8; m.userData.sz = 0.7 + rnd(n * 9) * 0.7; m.rotation.y = rnd(n * 11) * 3; return m; });   // [076 revisão] montinhos 3D de areia clara, com contorno

// ═════════ O TERRAÇO DE PAULO (x = −200): lajes, mureta de pedra, morros ao longe; uma mesinha com o tinteiro (sem nenhuma escrita) ═════════
const BX = -200;
{ add(scene, new THREE.Mesh(box(24, 0.06, 24), toon('#ffffff', { map: lajeTx('#ccb48c', 10) })), BX, 0, -3, 0);
  add(scene, new THREE.Mesh(box(12, 0.85, 0.3), toon('#ffffff', { map: pedraTx(10, 0.8) })), BX, 0.425, -2.2, 0.03);
  add(scene, new THREE.Mesh(box(12.1, 0.08, 0.42), toon('#d8c8a4')), BX, 0.89, -2.2, 0.02);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(esfera(9 + rnd(i * 3) * 5, 20, 12), toon(['#8aa06a', '#7a9a6a', '#9aaa7a'][i % 3])), BX - 30 + i * 12, -6, -45 - rnd(i) * 8, 0.04).scale.set(1.6, 0.5, 1);
  palmeira(BX + 3.8, -4.8, 5.0); oliveira(BX - 4.2, -5.0, 0.9);
  // (sem mesa: ela ficava cortada na borda dos closes de Paulo)
}

// ═════════ O RIO (x = 200): água na altura da cintura, margens de areia e capim, juncos e palmeiras na outra margem ═════════
const RX = 200, AGUA_Y = 0.0, FUNDO_Y = -0.7;
const aguaTx = textura('#4a9ac8', g => { for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(${rnd(i) > .4 ? '210,240,255' : '30,90,140'},${.25 + rnd(i * 3) * .3})`; g.lineWidth = 3 + rnd(i) * 3; const x = rnd(i * 7) * 512, y = rnd(i * 13) * 512, L = 20 + rnd(i * 5) * 50; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y - 6, x + L, y); g.stroke(); } }, 6);
const AGUA = add(scene, new THREE.Mesh(new THREE.PlaneGeometry(40, 9), new THREE.MeshToonMaterial({ color: '#ffffff', map: aguaTx, gradientMap: grad3 })), RX, AGUA_Y, -0.2, 0); AGUA.rotation.x = -Math.PI / 2;
{ add(scene, new THREE.Mesh(box(40, 0.1, 9.4), toon('#8a7a5a')), RX, FUNDO_Y - 0.05, -0.2, 0);
  const margem = textura('#c8b078', g => { for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '240,225,180' : '120,95,55'},${.12 + rnd(i * 3) * .14})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 4, 0, 0, 7); g.fill(); } }, 10);
  add(scene, new THREE.Mesh(box(40, 1.2, 12), toon('#ffffff', { map: margem })), RX, -0.48, 4.25 + 6, 0);     // margem de cá (topo y 0,12, a partir de z 4,25)
  add(scene, new THREE.Mesh(box(40, 1.2, 14), toon('#ffffff', { map: capim('#8aa84a', 12) })), RX, -0.48, -4.65 - 7, 0);   // a outra margem (topo y 0,12, até z −4,65)
  for (let i = 0; i < 26; i++) { const x = RX - 12 + i * 0.95 + rnd(i) * 0.4; if (x > RX - 1.4 && x < RX + 2.2) continue   // [revisão 2] nenhum junco atrás da cabeça do grego nos planos 04/04b (a luz aditiva os fazia parecer uma coroa)
   ; for (let k = 0; k < 3; k++) { const m = add(scene, new THREE.Mesh(cil(0.025, 0.035, 1.1 + rnd(i * 3 + k) * 0.6, 6), toon('#5a8a3a')), x + k * 0.12, 0.6, -4.9 - rnd(i + k) * 0.4, 0.008); m.rotation.z = (rnd(i * 5 + k) - 0.5) * 0.3; } }
  palmeira(RX - 11.5, -7.5, 5.6); palmeira(RX + 13.8, -8.2, 6.0); oliveira(RX + 16.5, -7.0, 1.1); oliveira(RX - 15.0, -7.2, 1.0);   // [076 revisão] longe dos closes (nada cortado na borda)
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(esfera(9 + rnd(i * 3) * 5, 20, 12), toon(['#8aa06a', '#7a9a6a', '#9aaa7a'][i % 3])), RX - 30 + i * 12, -6, -45 - rnd(i) * 8, 0.04).scale.set(1.6, 0.5, 1);
}
// espuma: anel claro na linha d'água em volta de quem está no rio (contato com a água)
const ESPUMAS = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.3, 28), new THREE.MeshBasicMaterial({ color: '#eaf6ff', side: THREE.DoubleSide, transparent: true, opacity: 0.85, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m; });
let _ei = 0;
function espuma(x, z, t, s = 1) { const m = ESPUMAS[_ei++]; if (!m) return; m.visible = true; m.position.set(x, AGUA_Y + 0.012, z); const k = 1 + 0.06 * Math.sin(t * 3 + x); m.scale.set(1.25 * s * k, 0.55 * s * k, 1); }
const GOTAS = Array.from({ length: 30 }, (_, i) => { const m = new THREE.Mesh(esfera(0.028, 8, 6), new THREE.MeshBasicMaterial({ color: i % 2 ? '#dff2ff' : '#a8d8f8' })); m.visible = false; scene.add(m); return m; });

// ═════════ O MONTE DE ABRAÃO (x = 400), de noite e em tom de LEMBRANÇA (dourado): capim escuro, a tenda, o céu cheio de estrelas ═════════
const AX = 400;
const ESTRELAS = [];
const estrelaTx = (() => { const c = canvas(64, 64), g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 1, 32, 32, 30); gr.addColorStop(0, 'rgba(255,248,215,1)'); gr.addColorStop(0.25, 'rgba(255,236,170,.9)'); gr.addColorStop(1, 'rgba(255,220,140,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  g.fillStyle = '#fffbe8'; g.beginPath(); g.moveTo(32, 4); g.lineTo(36, 28); g.lineTo(60, 32); g.lineTo(36, 36); g.lineTo(32, 60); g.lineTo(28, 36); g.lineTo(4, 32); g.lineTo(28, 28); g.closePath(); g.fill(); return tex(c); })();
const CAPIM_N = toon('#ffffff');
{ CAPIM_N.map = capim('#8a9a58', 14);
  add(scene, new THREE.Mesh(box(60, 0.06, 60), CAPIM_N), AX, 0, -10, 0);
  for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(esfera(12 + rnd(i * 3) * 6, 20, 12), toon(['#4a5a3a', '#55653f', '#4f5f44'][i % 3])), AX - 30 + i * 15, -8, -50 - rnd(i) * 8, 0.04).scale.set(1.5, 0.55, 1);
  // a tenda de pelo de cabra (listras), à esquerda atrás
  const tenda = textura('#6a4a34', g => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#5a3c2a' : '#7a5a40'; g.fillRect(i * 64, 0, 64, 512); } }, 1);
  // [076 revisão] TENDA DE PANO (não pirâmide): telhado de duas águas listrado (prisma deitado), a ABA da frente aberta para o lado, estacas e cordas
  { const TX = AX + 0.45, TZ = -5.6, Lt = 1.6, Hr = 1.15, Wb = 0.95, G = new THREE.Group(); G.position.set(TX, 0, TZ); G.rotation.y = -0.45; scene.add(G);
    const ang = Math.atan2(Hr, Wb), Lp = Math.hypot(Hr, Wb);
    for (const s2 of [-1, 1]) { const p = add(G, new THREE.Mesh(box(Lt, 0.05, Lp), toon('#ffffff', { map: tenda })), 0, Hr / 2, s2 * Wb / 2, 0.02); p.rotation.x = s2 * (Math.PI / 2 - ang); }   // as duas águas do pano (cumeeira ao longo de x)
    const tri = (a, b, c, cor) => { const m = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([a, b, c]), toon(cor, { side: THREE.DoubleSide })); m.geometry.computeVertexNormals(); G.add(m); return m; };
    tri(V3(Lt / 2 + 0.01, Hr - 0.05, 0), V3(Lt / 2 + 0.01, 0.01, -Wb + 0.08), V3(Lt / 2 + 0.01, 0.01, Wb - 0.08), '#2a1a12');   // a entrada escura
    const aba = tri(V3(Lt / 2 + 0.02, Hr, 0), V3(Lt / 2 + 0.02, 0.01, Wb), V3(Lt / 2 + 0.75, 0.01, Wb + 0.45), '#9a7250'); contorno(aba, 0.015);   // a ABA aberta para o lado
    for (const [x, z] of [[-Lt / 2, Wb + 0.35], [Lt / 2, Wb + 0.35], [-Lt / 2, -Wb - 0.35], [Lt / 2, -Wb - 0.35]]) { add(G, new THREE.Mesh(cil(0.025, 0.02, 0.3, 6), toon('#7a5a3a')), x, 0.13, z, 0.008);
      const A = V3(x, 0.24, z), Bp = V3(x * 0.95, Hr * 0.5, Math.sign(z) * Wb * 0.5), d = Bp.clone().sub(A), c = add(G, new THREE.Mesh(cil(0.008, 0.008, d.length(), 4), toon('#e8d8b0')), (A.x + Bp.x) / 2, (A.y + Bp.y) / 2, (A.z + Bp.z) / 2, 0);
      c.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); } }   // estacas e cordas
  for (let i = 0; i < 170; i++) { const az = (rnd(i * 3.1) - 0.5) * 1.9, el = 0.12 + rnd(i * 7.7) * 1.05, r = 70, m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: estrelaTx, transparent: true, depthWrite: false, fog: false }));
    m.position.set(AX + Math.sin(az) * Math.cos(el) * r, Math.sin(el) * r, -Math.cos(az) * Math.cos(el) * r); m.userData = { s: 0.9 + rnd(i * 5) * 1.3, nova: i >= 70, ord: rnd(i * 11) }; m.visible = false; scene.add(m); ESTRELAS.push(m); } }
// [076 revisão · regra 59] VINHETA dourada da LEMBRANÇA: um quadro preso à câmera, transparente no meio, dourado-escuro nas bordas
const VINHETA = (() => { const c = canvas(256, 456), g = c.getContext('2d'), gr = g.createRadialGradient(128, 228, 90, 128, 228, 260); gr.addColorStop(0, 'rgba(120,70,20,0)'); gr.addColorStop(0.6, 'rgba(150,95,30,.18)'); gr.addColorStop(1, 'rgba(120,70,20,.45)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 456);
  g.strokeStyle = 'rgba(240,190,90,.75)'; g.lineWidth = 6; g.strokeRect(10, 10, 236, 436);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 999; m.visible = false; cam.add(m); return m; })();
function vinheta(on) { VINHETA.visible = on; if (!on) return; const d = 0.2, h = 2 * d * Math.tan(cam.fov * Math.PI / 360); VINHETA.position.set(0, 0, -d); VINHETA.scale.set(h * W / H, h, 1); }
// o ORBE da promessa (plano 09c): gota de luz dourada com contorno, que desce da coluna e pousa nas mãos em concha
// [076 revisão] a GOTA DA PROMESSA: estrela-gota de luz (branco-dourada) com brilho irradiado, SEM contorno escuro (o disco com contorno lia como moeda)
const gotaTx = (() => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 140, 4, 128, 140, 120); gr.addColorStop(0, 'rgba(255,250,220,1)'); gr.addColorStop(0.25, 'rgba(255,226,130,.85)'); gr.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.save(); g.translate(128, 140); for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(-5, 0); g.lineTo(0, i % 2 ? -78 : -110); g.lineTo(5, 0); g.closePath(); g.fillStyle = 'rgba(255,240,180,.85)'; g.fill(); } g.restore();   // raios
  g.beginPath(); g.moveTo(128, 72); g.bezierCurveTo(150, 112, 166, 132, 166, 150); g.arc(128, 150, 38, 0, Math.PI); g.bezierCurveTo(90, 132, 106, 112, 128, 72); g.closePath();   // a gota
  const g2 = g.createLinearGradient(0, 72, 0, 190); g2.addColorStop(0, '#ffffff'); g2.addColorStop(1, '#ffd24a'); g.fillStyle = g2; g.fill(); g.lineWidth = 5; g.strokeStyle = '#f0a820'; g.stroke(); return tex(c); })();
const ORBE = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), new THREE.MeshBasicMaterial({ map: gotaTx, transparent: true, depthWrite: false, fog: false })); ORBE.renderOrder = 5; ORBE.position.set(0, -50, 0); scene.add(ORBE);
const POEIRA = Array.from({ length: 40 }, (_, i) => { const m = new THREE.Mesh(box(0.07, 0.07, 0.07), new THREE.MeshBasicMaterial({ color: i % 2 ? '#d8c4a0' : '#b8a07a' })); m.visible = false; scene.add(m); return m; });

// ——— brilhos aditivos (pools): q = quente (lamparinas, peito, contas douradas), b = branco (contas do fio, peito do Espírito),
//     p = luz do PAI (coluna dourada), e = luz do ESPÍRITO (coluna branco-azulada). Só p e e são "luz divina" (regra 28 na AUDIT). ———
const mkPool = (n, cor) => { const cv = brilhoCv(...cor); return Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glowMat(cv)); m.visible = false; scene.add(m); return m; }); };
const POOLS = { q: mkPool(70, [255, 214, 140]), b: mkPool(70, [236, 244, 255]), p: mkPool(14, [255, 236, 170]), e: mkPool(14, [214, 232, 255]) };
const _gi = { q: 0, b: 0, p: 0, e: 0 };
let _parts = [];
function glowT(tipo, x, y, z, s, o, sy) { const m = POOLS[tipo][_gi[tipo]++]; if (!m || o <= 0.001) return null; m.visible = true; m.position.set(x, y, z); m.quaternion.copy(cam.quaternion); m.scale.set(s, sy ?? s, 1); m.material.opacity = Math.min(1, o); return m; }
const glow = (x, y, z, s, o, sy) => glowT('q', x, y, z, s, o, sy);
// [regra 28] luz divina = COLUNA que desce de FORA do quadro: peças alongadas (sy ≥ 3·s) e uma poça achatada embaixo; nunca uma peça redonda no quadro
function coluna(tipo, x, z, y0, o, larg = 0.8, alto = 9) {
  if (o <= 0.001) return;
  const n = 4, h = alto / n;
  for (let i = 0; i < n; i++) glowT(tipo, x, y0 + h * (i + 0.5), z, larg, 0.5 * o, h * 1.7);
  glowT(tipo, x, y0 + alto / 2, z, larg * 0.42, 0.55 * o, alto * 1.05);            // o miolo, fino e comprido
  glowT(tipo, x, y0 + 0.03, z, larg * 1.9, 0.35 * o, larg * 0.42);                 // a poça no chão (achatada)
}
// o fio de luz (a "mensagem"): contas pequenas andando sempre pela curva; k = até onde o fio já chegou (0..1). Entram em _parts (AUDIT de partícula no rosto)
// [revisão v63] nome ≠ null: o fio é uma TRANSFERÊNCIA da metáfora (Pai → Jesus → Espírito → eles) e entra na AUDIT (contas à vista ≥ 60% e destino no quadro)
let _fios = [];
function fio(tipo, curva, t, k, o = 1, n = 14, vel = 0.5, s = 0.13, nome = null) {
  if (o <= 0.001 || k <= 0.001) return;
  const reg = nome ? { nome, contas: [], destino: curva.getPointAt(1) } : null; if (reg) _fios.push(reg);
  const pos = []; for (let i = 0; i < n; i++) pos.push((i / n + t * vel) % 1); if (k < 1) pos.push(k);
  let ponta = null;
  for (const u of pos) { if (u > k) continue; const P = curva.getPointAt(u), m = glowT(tipo, P.x, P.y, P.z, s * (u === k ? 1.35 : 1), o * (0.75 + 0.25 * Math.sin(u * 40 + t * 5))); if (m) { _parts.push(['fio', m]); if (reg) reg.contas.push(m); if (u === k) ponta = m; } }
  if (k >= 1) { const P = curva.getPointAt(1); ponta = glowT(tipo, P.x, P.y, P.z, s * 1.35, o * 0.9); if (ponta) { _parts.push(['fio', ponta]); if (reg) reg.contas.push(ponta); } }   // [regra 32] a conta da frente fica no destino depois que chega
  return ponta;
}
const curva = pts => new THREE.CatmullRomCurve3(pts.map(p => V3(...p)), false, 'centripetal');
const pulso = (t, t0, d = 0.6) => t > t0 && t < t0 + d ? Math.sin(Math.PI * (t - t0) / d) : 0;   // pulso suave na palavra (≥0,5 s: nunca pisca)

// ——— personagens: Paulo (cores da série), os gálatas de origens diferentes (tons de pele, roupas, idades), uma criança e Abraão (lembrança) ———
const ELENCO = {
  paulo: { pele: '#d9a87e', manto: '#7a2236', barra: '#e8b830', faixa: '#1e1a22', cabelo: '#1e1612', estilo: 'curto', barba: '#1e1612' },
  judeu: { pele: '#d9a87e', manto: '#2e4a7a', faixa: '#f2ecd8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16', capuz: '#f2ecd8' },          // o manto de oração claro na cabeça
  grego: { pele: '#efcca4', manto: '#3a8ab8', barra: '#e8e0c8', faixa: '#e8e0c8', cabelo: '#b8823a', estilo: 'curto' },                          // pele clara, sem barba, túnica azul-céu
  escravo: { pele: '#6e4430', manto: '#8a7a5a', faixa: '#5a4a30', cabelo: '#1a1210', estilo: 'curto' },                                           // pele escura, túnica crua, avental de servo
  livre: { pele: '#c99a72', manto: '#6a2a7a', barra: '#e8b830', faixa: '#e8b830', cabelo: '#9a968e', estilo: 'curto', barba: '#b0aca4', rugas: true },   // mais velho, manto roxo com barra dourada
  homem: { pele: '#b98a62', manto: '#4f7f3f', faixa: '#3a2a1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#3a2a1a' },
  mulher: { pele: '#a8724e', manto: '#c0604a', barra: '#f2d8a0', faixa: '#7a3a2a', cabelo: '#2a1a12', estilo: 'longo', capuz: '#2a7a8a', cilios: true },
  crianca: { pele: '#d9a87e', manto: '#e07a3a', faixa: '#7a3a1a', cabelo: '#3a2418', estilo: 'curto' },
  abraao: { pele: '#d9a47a', manto: '#5e7fa8', barra: '#e8c060', faixa: '#c87a3a', cabelo: '#b8b4ac', estilo: 'longo', barba: '#c8c4bc', rugas: true },
};
const LARGO = { grego: true, paulo: true };
const HD = { paulo: 2.4, grego: 2.4, judeu: 2.0, escravo: 2.0, livre: 1.8, homem: 1.8, mulher: 2.0, crianca: 2.4, abraao: 2.0 };

const ESC = {};
const cards = {};
for (const k of Object.keys(ELENCO)) {
  const mx = LARGO[k] ? 300 : 100, q = HD[k] || 1.25, c = canvas((600 + 2 * mx) * q, 1000 * q), tx = tex(c), geo = new THREE.PlaneGeometry((600 + 2 * mx) * 0.002, 2.0); geo.translate(0, 1.0, 0);   // [076 revisão] LARGO: canvas mais largo (o grego se inclina 28° no batismo sem cortar a cabeça, regra 34)
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide }));
  scene.add(m); cards[k] = { m, g: c.getContext('2d'), tx, q, mx };
}
// pessoa, rosto real da pose e brilho no peito: de 058-visao-jope (lição 051)
const yawDe = m => Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z);
const _pose = {};
const _maos = {};   // [064] onde estão as mãos de cada um (mundo), para a AUDIT
function poe(k, x, z, y = 0) { const m = cards[k].m; m.position.set(x, y, z); m.scale.setScalar(ESC[k] || 1); m.rotation.set(0, yawDe(m), 0); m.updateMatrixWorld(); }
function pessoa(k, x, z, p, luzc, y = 0) {
  if (p.pao && p.paoFrente === undefined) p = { ...p, paoFrente: true };   // [066] o pão na frente da barba
  const c = cards[k]; poe(k, x, z, y); c.m.visible = true; c.m.material.color.set(luzc);
  _pose[k] = { aj: p.ajoelhado === true ? 1 : +p.ajoelhado || 0, sd: p.sentado === true ? 1 : +p.sentado || 0, e: p.e, anda: p.walk !== undefined, lean: p.lean || 0, bob: p.bob || 0, cima: p.cima || 0,
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12 } };   // [064] campos da AUDIT de carinho/bebê
  Object.assign(_pose[k], { veste: +p.veste || 0, avental: +p.avental || 0, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura || p.carta), palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz });   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, (600 + 2 * c.mx) * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(c.mx, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3 }, sd).mao; return poseCartao(k, u, v); });   // [064] mãos no mundo (AUDIT: mão de outro no rosto)
}
// [064] posição do ombro, cotovelo e mão no cartão para um jogo de ângulos (a mesma geometria do toon2.js)
function bracoPos(p, side, desc = 0) { const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
  const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120; return { sh: [sx, 455 + desc], cot: [ex, ey + desc], mao: [ex + Math.sin(a2) * 120, ey + Math.cos(a2) * 120 + desc] }; }
function doCartao(k, u, v) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, r = (u - 300) * 0.002 * s; return V3(m.position.x + r * Math.cos(a), m.position.y + (1000 - v) * 0.002 * s, m.position.z - r * Math.sin(a)); }
function paraCartao(k, Wp) { const m = cards[k].m, a = yawDe(m), s = m.scale.x, dx = Wp.x - m.position.x, dz = Wp.z - m.position.z; return [300 + (dx * Math.cos(a) - dz * Math.sin(a)) / (0.002 * s), 1000 - (Wp.y - m.position.y) / (0.002 * s)]; }
function poseCartao(k, u, v) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180;
  const v1 = v + 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0) + (po.bob || 0) * 1000, du = u - 300, dv = v1 - 975;
  return doCartao(k, 300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a)); }
const rostoCartao = (k, du = 0, dv = 0) => poseCartao(k, 300 + du, 292 + dv);
const topoCartao = k => poseCartao(k, 300, 150);
// ponto ATRÁS do cartão (afastado da câmera): onde o fio entra no peito ou na mão sem passar na frente do corpo
const frente = (P, d = 0.05) => atras(P, -d);   // [revisão v63] destino das contas: À FRENTE do cartão, nunca atrás
const atras = (P, d = 0.08) => { const b = V3(0, 0, -1).applyQuaternion(cam.quaternion); b.y = 0; b.normalize(); return P.clone().add(b.multiplyScalar(d)); };
// luz ATRÁS do peito (lições 045/046): sai pelas bordas do corpo, nunca por cima do rosto. tipo 'q' = quente, 'b' = branca (o Espírito)
function glowPeito(k, o, s = 0.9, v = 560, tipo = 'q') { if (o <= 0.001) return; const P = atras(poseCartao(k, 300, v), 0.12), sc = cards[k].m.scale.x, m = glowT(tipo, P.x, P.y, P.z, s * sc, o, s * sc * 1.05); if (m) m.userData.dono = k; return m; }   // [055/064] dono do glow: AUDIT de auréola
const passo = (t, f = 6.5, ph = 0) => ({ walk: t * f + ph, bob: -Math.abs(Math.sin(t * f + ph)) * 0.012 });
const SOLTO = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const OMBRO = { '-1': 214, '1': 386 };
// ik de 049: cotovelo dobrando para fora, mas nunca acima do ombro (lição 029)
function ik(side, u, v, dy = 0) {
  const sx = OMBRO[side], sy = 455 + dy, dx = u - sx, dv = v - sy, d = Math.min(Math.hypot(dx, dv), 238), phi = Math.atan2(dx, dv), al = Math.acos(d / 240);
  let best = null; for (const s of [1, -1]) { const a1 = phi + s * al, a2 = phi - s * al, fora = side * (Math.sin(a1) - Math.sin(phi)) > 0, sc = (fora ? 1 : 0) + (Math.cos(a1) < -0.1 ? -2 : 0) + 0.1 * Math.cos(a1); if (!best || sc > best.sc) best = { sc, a1, a2 }; }
  return side < 0 ? { armL: best.a1 * side, bendL: (best.a2 - best.a1) * side } : { armR: best.a1 * side, bendR: (best.a2 - best.a1) * side };
}
// [regra 5 · 062 refeito] interpola o ALVO da mão (o punho no cartão), nunca os ângulos: a mão anda em linha reta de A até B e o ik resolve o braço a cada quadro.
// Palmas/dedo do destino só aparecem depois da metade do caminho.
const _angPad = P => ({ armL: P.armL ?? 0.3, bendL: P.bendL ?? -0.3, armR: P.armR ?? 0.3, bendR: P.bendR ?? -0.3 });
// ik com o RAMO escolhido (s = +1 / −1): o mesmo cálculo do ik(), sem a escolha automática do cotovelo
function ikRamo(side, u, v, s) { const sx = OMBRO[side], dx = u - sx, dv = v - 455, d = Math.min(Math.hypot(dx, dv), 240), phi = Math.atan2(dx, dv), al = Math.acos(d / 240), a1 = phi + s * al, a2 = phi - s * al;
  return side < 0 ? { armL: a1 * side, bendL: (a2 - a1) * side } : { armR: a1 * side, bendR: (a2 - a1) * side }; }
// de que ramo é uma pose parada (a solução mais próxima dos ângulos dela)
function ramoDe(P, side) { const [u, v] = bracoPos(P, side).mao, nA = side < 0 ? 'armL' : 'armR', nB = side < 0 ? 'bendL' : 'bendR';
  return [1, -1].map(s => [s, ikRamo(side, u, v, s)]).sort((x, y) => (Math.abs(x[1][nA] - P[nA]) + Math.abs(x[1][nB] - P[nB])) - (Math.abs(y[1][nA] - P[nA]) + Math.abs(y[1][nB] - P[nB])))[0][0]; }
// Mesmo ramo nas duas pontas: a mão anda em linha reta de A até B. Ramos diferentes (cotovelo para fora na mesa, para dentro na palma aberta):
// a mão passa por W, o ponto de braço ESTICADO entre as duas direções, onde os dois ramos coincidem, e o braço não dá salto.
const misturaPose = (A, B, k) => { const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR';
    if (k <= 0) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; } if (k >= 1) { o[nA] = pb[nA]; o[nB] = pb[nB]; continue; }
    const a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao, ra = ramoDe(pa, sd), rb = ramoDe(pb, sd);
    let alvo, ramo;
    if (ra === rb) { alvo = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; ramo = ra; }
    else { const sx = OMBRO[sd], fa = Math.atan2(a[0] - sx, a[1] - 455), fb = Math.atan2(b[0] - sx, b[1] - 455), f = (fa + fb) / 2, Wp = [sx + 240 * Math.sin(f), 455 + 240 * Math.cos(f)];
      alvo = k < 0.5 ? [lerp(a[0], Wp[0], k * 2), lerp(a[1], Wp[1], k * 2)] : [lerp(Wp[0], b[0], k * 2 - 1), lerp(Wp[1], b[1], k * 2 - 1)]; ramo = k < 0.5 ? ra : rb; }
    Object.assign(o, ikRamo(sd, alvo[0], alvo[1], ramo)); }
  const P = k > 0.5 ? B : A; if (P.palmas) o.palmas = P.palmas; if (P.dedo) o.dedo = P.dedo; if (P.concha) o.concha = P.concha; return o; };
const MESA_M = { ...ik(-1, 250, 640), ...ik(1, 350, 640) };                     // mãos pousadas no tampo
const PEITO = { ...ik(-1, 250, 640), ...ik(1, 372, 505) };                      // [regra 4] sentado: a mão direita no peito (v ≈ 505), ao lado da barba
// [062 · regra 4] mão no MEIO do peito para os discípulos (sem barba longa): o alvo fica a ~0,1 m do ombro para dentro, e o cotovelo cai PARA FORA e para baixo.
// Em 49,0 s o PEITO antigo (372, 505), colado no ombro, dobrava o braço para o lado e o cotovelo de João entrava em Pedro. A mão sai do lado de FORA do par:
// Pedro (à direita na tela) usa a direita e João (à esquerda) usa a esquerda.
const PEITO_D = { ...ik(-1, 250, 640), ...ikRamo(1, 330, 505, 1) };            // cotovelo em (430, 567)
const PEITO_E = { ...ikRamo(-1, 280, 505, -1), ...ik(1, 350, 640) };           // cotovelo em (179, 570)
// [revisão v63 · 5] Jesus: a mão no peito ABAIXO da barba (v 585), palma à vista; o PEITO antigo (372, 505) sumia sob a barba
const PEITO_J = { ...ik(-1, 250, 640), ...ik(1, 360, 585), palmas: 'd' };
// [revisão v63 · 2/3, regra 32] RECEBER: as duas mãos juntas em concha, palmas PARA CIMA, acima do tampo (toon2 p.concha)
const CONCHA = { ...ik(-1, 262, 545), ...ik(1, 338, 545), concha: true };
const PEITO_P = { armL: 0.3, bendL: -0.3, ...ik(1, 330, 505) };                 // de pé: a mão direita no peito
const PALMA_D = { ...ik(-1, 250, 640), ...ik(1, 500, 560), palmas: 'd' };       // a mão direita aberta para quem está à direita na tela
const PALMA_E = { ...ik(1, 350, 640), ...ik(-1, 100, 560), palmas: 'e' };       // a mão esquerda aberta para a esquerda
const PALMA_ALTA = { ...ik(-1, 250, 640), ...ik(1, 470, 525), palmas: 'd' };    // a mão direita aberta, um pouco mais alta (recebe a luz), longe da cabeça
const PALMAS_S = { ...ik(-1, 140, 520), ...ik(1, 460, 520), palmas: true };     // sentado: as duas mãos abertas acima do tampo
const PALMAS_L = { ...ik(-1, 100, 545), ...ik(1, 500, 545), palmas: true };     // "tanta coisa": as duas mãos bem abertas
const NAO = { ...ik(-1, 250, 640), ...ik(1, 370, 520), palmas: 'd' };           // [regra 3] "não": a palma à frente do peito, nunca acima do ombro
const APONTA_D = { ...ik(-1, 250, 640), ...ik(1, 500, 520), dedo: true };   // [revisão v63 · 8] braço mais esticado para Jesus   // curto: o dedo fica à vista, antes do cartão de quem está na frente       // o dedo da mão direita apontando para a direita da tela
const ESPANTO_P = { ...ik(-1, 230, 590), ...ik(1, 370, 590), palmas: true };   // [revisão v63 · 13] mais baixo e junto ao corpo    // de pé: palmas abertas à frente do peito (maravilha)
const B = (t, s) => blinkAt(t, s) && !pertoChave(t);   // [073 · regra 66] nunca pisca a ±0,3 s de uma palavra-chave
// [revisão v63 · 12] troca de expressão SINCRONIZADA com uma piscada: olhos fechados por ±0,07 s em volta de T0 (a troca acontece com o olho fechado)
const troca = (t, T0, A, Bx) => ({ e: t < T0 ? A : Bx, blink: false });   // [076 revisão · regra 66] a troca de expressão NÃO força piscada (antes passava por cima do pertoChave)
// [regra 11 · AUDIT] fala(t,a,b,A,B): A e B com os MESMOS olhos e sobrancelhas; a lista diz os olhos de cada fala* — par errado vira ERRO na AUDIT
const OLHOS_FALA = { falaChoque: 'choque', falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'confuso', falaMedo: 'medo', falaTriste: 'sad', falaFocus: 'focus', falaCorajoso: 'corajoso' };
let _falaErr = [];
const fala = (t, a, b, A, B0) => { if (OLHOS_FALA[A] !== B0) _falaErr.push(`fala(${A} ↔ ${B0})`); return (t >= a && t < b && Math.floor(t * 7.5) % 3 !== 2) ? A : B0; };

// ——— ambientes ———
const AMB = {
  sala: { top: '#1a2050', hor: '#3a4878', hs: '#ffe4c0', hg: '#6a4a3a', hi: 2.0, kc: '#ffc890', ki: 1.3, luz: '#fff2e2', fog: '#3a2a20', nuv: '#5a6488' },
  salaFria: { top: '#1a2050', hor: '#3a4878', hs: '#c4d0f2', hg: '#3a3a5a', hi: 1.75, kc: '#a8b8f0', ki: 1.0, luz: '#eaeef8', fog: '#2a2a40', nuv: '#5a6488' },
  memoria: { top: '#d8a860', hor: '#fbecc4', hs: '#fff0d0', hg: '#9a8458', hi: 2.1, kc: '#ffe0a8', ki: 1.8, luz: '#fff2dc', fog: '#f4dcaa', nuv: '#fff4e0' },
  pasto: { top: '#4a8ee0', hor: '#d4ecf8', hs: '#fff6e6', hg: '#8a7a58', hi: 2.1, kc: '#fff0d8', ki: 1.8, luz: '#fff8ee', fog: '#f0e4c8', nuv: '#ffffff' },
  dia: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#8a7a58', hi: 2.2, kc: '#fff0d8', ki: 1.9, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  crepusculo: { top: '#3a3a80', hor: '#f09050', hs: '#ffc8a0', hg: '#5a4050', hi: 1.6, kc: '#ff9a60', ki: 1.3, luz: '#ffe0d0', fog: '#c08070', nuv: '#f0a080' },
  porDoSol: { top: '#4a3a7a', hor: '#ff9848', hs: '#ffb880', hg: '#5a3a40', hi: 1.5, kc: '#ff8a48', ki: 1.2, luz: '#ffe0d0', fog: '#d08058', nuv: '#ffa070' },
};
function ambiente(a, b, k = 0) {
  const m = (x, y) => b ? mixc(x, y, k) : x;
  skyMat.uniforms.top.value.set(m(a.top, b?.top)); skyMat.uniforms.hor.value.set(m(a.hor, b?.hor));
  hemi.color.set(m(a.hs, b?.hs)); hemi.groundColor.set(m(a.hg, b?.hg)); hemi.intensity = b ? lerp(a.hi, b.hi, k) : a.hi;
  key.color.set(m(a.kc, b?.kc)); key.intensity = b ? lerp(a.ki, b.ki, k) : a.ki; scene.fog.color.set(m(a.fog, b?.fog));
  nuvMat.color.set(m(a.nuv, b?.nuv)); nuvMat.emissive.set(m(a.nuv, b?.nuv));
  return m(a.luz, b?.luz);
}
// ——— câmera ———
let _alvo = V3(0, 0, 0), _camKey = '';
function camAt(p, l, fov = 42) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); _camKey = [...p, ...l, fov].map(v => v.toFixed(3)).join(','); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); }
// câmera a partir do alvo: yaw em graus (0 = de frente, + = da direita), distância horizontal d, altura da câmera acima do alvo dy
const pos = (alvo, yaw, d, dy) => [alvo[0] + Math.sin(yaw * Math.PI / 180) * d, alvo[1] + dy, alvo[2] + Math.cos(yaw * Math.PI / 180) * d];
const camR = () => V3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
// ——— mãos e objetos (de 066) ———
function uvVis(k, Wp, sd = 0) { const m = cards[k].m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)), C = cam.position, d = Wp.clone().sub(C);
  const tt = n.dot(m.position.clone().sub(C)) / n.dot(d), Q = C.clone().add(d.multiplyScalar(tt)), [u, v] = paraCartao(k, Q); return [u, v - 150 * sd]; }
// [076] o ponto do canvas (antes da inclinação) que cai sobre Wp: desfaz o lean (pivô no pé) e o bob da pose já gravada em _pose[k]
function uvPose(k, Wp) { const [u, v] = uvVis(k, Wp), po = _pose[k] || {}, a = -(po.lean || 0) * Math.PI / 180, du = u - 300, dv = v - 975;
  return [300 + du * Math.cos(a) - dv * Math.sin(a), 975 + du * Math.sin(a) + dv * Math.cos(a) - 210 * (po.aj || 0) - (po.bob || 0) * 1000]; }
const ikOut = (side, u, v) => { const r = [1, -1].map(q => ikRamo(side, u, v, q)), c = r.map(x => bracoPos({ ...SOLTO, ...x }, side).cot[0] * side); return c[0] >= c[1] ? r[0] : r[1]; };
// [070] a mão anda em linha reta de A até B com o RAMO do cotovelo FIXO (o do gesto: a pose com a mão mais alta), do primeiro ao último quadro: o cotovelo nunca troca de lado (regra 48)
const ramoGesto = (A, B, sd) => { const a = bracoPos(_angPad(A), sd).mao, b = bracoPos(_angPad(B), sd).mao; return ramoDe(_angPad(a[1] < b[1] ? A : B), sd); };
const reta = (A, B, k) => { k = clamp(k); const o = {}, pa = _angPad(A), pb = _angPad(B);
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR', a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao;
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; }
    Object.assign(o, ikRamo(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k), ramoGesto(A, B, sd))); }
  const P = k > 0.5 ? B : A; for (const f of ['palmas', 'dedo', 'concha']) if (P[f]) o[f] = P[f]; return o; };
function ikFora(side, u, v) { const op = [1, -1].map(s => { const r = ikRamo(side, u, v, s), P = { ...SOLTO, ...r }, c = bracoPos(P, side).cot; return { r, sc: side * c[0] + (c[1] < 455 ? -999 : 0) }; }); return op.sort((a, b) => b.sc - a.sc)[0].r; }
const SOLTO_P = { armL: 0.3, bendL: -0.3, armR: 0.3, bendR: -0.3 };
const SOLTO_O = SOLTO_P;   // as mãos caídas, já resolvidas pelo ikOut (o mesmo ramo dos gestos: o cotovelo nunca troca de lado)
// poses de pé
const TU_N = { ...SOLTO_O, ...ikFora(1, 545, 588), concha: 'd' };   // [070 revisão · regra 3] "tu és esse homem": o braço estendido para Davi, à altura do peito, palma para CIMA, a ponta dos dedos para ele
const PALMA_N = { ...SOLTO_O, ...ikFora(1, 482, 548), palmas: 'd' };        // [regra 3 · "tu és esse homem"] a palma aberta para Davi, à altura do peito, cotovelo baixo; nunca o dedo
const ABRE_N = { ...ikFora(-1, 245, 548), ...ikFora(1, 355, 548), concha: true };   // [070 revisão 3] as duas mãos abertas À FRENTE do peito, palmas para cima   // "lembra tudo": as duas mãos abertas à frente do peito
const CONCHA_N = { ...SOLTO_O, ...ikFora(1, 470, 575), concha: 'd' };       // "foi perdoado": a mão em concha, palma para cima, estendida para Davi
const MAOS = { armL: 0.55, bendL: -2.75, armR: 0.55, bendR: -2.75 };       // mãos postas (de 040-samuel)
const ABRE_D = { ...ikFora(-1, 100, 525), ...ikFora(1, 500, 525), palmas: true };  // "tudo": Davi abre os braços
const EXPLICA_D = { ...SOLTO_O, ...ikFora(1, 430, 610), palmas: 'd' };      // "nem tenta se justificar": a mão começa a subir e desiste
const LANCA_S = { armL: 0.3, bendL: -0.3, ...ikFora(1, 485, 600) };   // a mão fora do corpo: a lança em pé fica à vista, ao lado da cabeça          // Saul com a lança em pé na mão direita
const corre = (t, f = 9) => { const s = Math.sin(t * f); return { armL: 0.25 + 0.8 * s, bendL: -1.1, armR: 0.25 - 0.8 * s, bendR: -1.1, walk: t * f, bob: -Math.abs(Math.sin(t * f)) * 0.02, lean: 10 }; };
// o centro do peito de k, puxado para a frente do cartão (onde a ovelhinha fica no colo)
const peitoW = (k, v = 530, d = 0.26) => frente(poseCartao(k, 300, v), d);
const OVE_S = 0.6, OVE_C = 0.6 * OVE_S;   // escala da ovelhinha e a altura do centro do corpo acima dos pés
function ovelhinhaEm(C, t, ry = -0.75, s = OVE_S) { bicho(OVELHINHA, C.x, C.z, ry, t, { s, y: C.y - 0.6 * s, pernas: 0.6 }); }
// as duas mãos de k nos lados da ovelhinha (centro C, no mundo): o alvo é onde o lado da ovelha APARECE no plano do cartão
const S_OUT = { '-1': ramoDe({ ...SOLTO_P, ...ikFora(-1, 250, 540) }, -1), '1': ramoDe({ ...SOLTO_P, ...ikFora(1, 350, 540) }, 1) };
function maosEm(k, C, w = 0.15) { const Rr = camR(), a = uvVis(k, C.clone().addScaledVector(Rr, -w)), b = uvVis(k, C.clone().addScaledVector(Rr, w)); return { ...ikRamo(-1, a[0], a[1] + 20, S_OUT['-1']), ...ikRamo(1, b[0], b[1] + 20, S_OUT['1']) }; }
const maosDe = P => [bracoPos(_angPad(P), -1).mao, bracoPos(_angPad(P), 1).mao];
const mixMaos = (A, B, k) => { const [a0, a1] = maosDe(A), [b0, b1] = maosDe(B); return { ...ikRamo(-1, lerp(a0[0], b0[0], k), lerp(a0[1], b0[1], k), S_OUT['-1']), ...ikRamo(1, lerp(a1[0], b1[0], k), lerp(a1[1], b1[1], k), S_OUT['1']) }; };
// [070 revisão 3] juntar as mãos no peito a partir do braço solto: o cotovelo fica junto do corpo e só o antebraço sobe (interpola o ângulo do cotovelo; o ombro quase não gira),
//   em vez de levar a mão em reta pela cintura (que abria o cotovelo e lia "mão na cintura"). O dobrar fica sempre do mesmo lado (bend negativo do começo ao fim): regra 48.
const flexiona = (A, B, k) => { k = clamp(k); const a = _angPad(A), b = _angPad(B), k1 = clamp(k / 0.7), k2 = clamp((k - 0.7) / 0.3);   // 1º só o antebraço sobe (cotovelo parado junto do corpo), depois o ombro acomoda
  return { armL: lerp(a.armL, b.armL, k2), bendL: lerp(a.bendL, b.bendL, k1), armR: lerp(a.armR, b.armR, k2), bendR: lerp(a.bendR, b.bendR, k1) }; };


// ═════════ as COLUNAS DE LUZ (cilindros 3D aditivos, de 070/073) + [076] a FRENTE que desce: "a luz CHEGA e veste" (regras 16/32/47) ═════════
//   corte = altura (local) da frente: abaixo dela a coluna ainda não chegou. A ponta é uma luz quente mais forte (o objeto que viaja), sempre ATRÁS do cartão.
function mkCil(r, h, cor, corMiolo) {
  const mk = (rr, c) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: { cor: { value: new THREE.Color(c) }, op: { value: 0 }, h2: { value: h / 2 }, corte: { value: -99 } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vV = normalize(-mv.xyz); vY = position.y; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 cor; uniform float op; uniform float h2; uniform float corte; varying vec3 vN; varying vec3 vV; varying float vY; void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 2.0); float base = smoothstep(-h2, -h2 + 0.4, vY) * smoothstep(corte, corte + 0.22, vY); gl_FragColor = vec4(cor*op*f*base, 1.); }` });
  const G = new THREE.Group(); scene.add(G); const m1 = mk(r, cor), m2 = mk(r * 0.38, corMiolo);
  G.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28, 1, true), m1)); G.add(new THREE.Mesh(new THREE.CylinderGeometry(r * 0.38, r * 0.38, h, 20, 1, true), m2));
  const C = { G, r, h, o: 0, cy: -99, set(o) { G.visible = o > 0.01; m1.uniforms.op.value = 0.85 * o; m2.uniforms.op.value = 0.5 * o; C.o = o; },
    setCorte(yW) { C.cy = yW; m1.uniforms.corte.value = m2.uniforms.corte.value = yW - G.position.y; }, corteY() { return C.cy; } };
  G.visible = false; return C; }
const mkPoca = () => { const c = canvas(256, 256), g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 10, 128, 128, 128); gr.addColorStop(0, 'rgba(255,226,120,1)'); gr.addColorStop(0.6, 'rgba(255,214,90,.75)'); gr.addColorStop(1, 'rgba(255,210,80,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.75, 40), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m; };
const CIL_POOL = Array.from({ length: 6 }, () => mkCil(0.11, 12, '#ffb030', '#ffe8a0'));
const CIL_G = mkCil(0.5, 14, '#ffcc60', '#fff4d0');   // a luz do Pai sobre o grupo (plano 02): larga, atrás do vão do meio
const POCAS = Array.from({ length: 7 }, () => mkPoca());
let CILS = [], _ci = 0;
// [076 · regras 28/41/61/80/91] a LUZ DESCE sobre k: coluna do lado de FORA (lado +1 = à direita na tela), 0,30 m do centro (dentro da meia-largura do cartão, fora da cabeça),
//   0,3 m ATRÁS do cartão; a frente vem de fora do quadro e chega ao OMBRO em tChega; a poça encosta nos pés. Devolve o quanto a veste já cresceu (0..1)
function luzDesce(k, lado, tChega, t, { o = 1, dur = 0.55, off = 0.0, ySolo = 0.03, chegaVeste = true, outro = null, alto = 3.4 } = {}) {
  const C = CIL_POOL[_ci], poca = POCAS[_ci]; _ci++;
  const m = cards[k].m, s = m.scale.x, P = atras(m.position.clone().addScaledVector(camR(), off * s * lado), 0.3);
  const ombro = poseCartao(k, 300, 455).y, Y0 = ombro + alto;
  const yf = t < tChega ? lerp(Y0, ombro, sm((t - (tChega - dur)) / dur)) : lerp(ombro, ySolo - 0.3, clamp((t - tChega) / 0.3));
  C.G.position.set(P.x, ySolo + C.h / 2, P.z); C.set(o * (t > tChega - dur - 0.05 ? 1 : 0)); C.setCorte(yf); CILS.push(C);
  const pk = clamp((ySolo + 0.4 - yf) / 0.4) * o; poca.visible = pk > 0.01; poca.position.set(m.position.x + 0.12 * lado, ySolo + 0.015, m.position.z - 0.1); poca.scale.set(0.7 * s, 0.55 * s, 1); poca.material.opacity = 0.7 * pk;
  if (chegaVeste) _vestes[k] = C; _bencaos.push({ quem: k, C, outro });
  return sm(clamp((t - tChega + 0.02) / 0.35)); }


let _cena = '', _foco = [], _alt = 0, _ora = false, _prot = null, _cima = [], _obj = null, _objMin = 0, _t = 0, _porta = null, _transf = null;
let _abraco = null, _carinho = [], _toques = [], _dar = null, _eira = null;
const PW = 1.4, PHI_MAX = 1.2, HINGE = V3(0, 0, -50);
const FIG = [];     // nenhum figurante nesta história (o bloco da AUDIT fica)
const MH = 0.56; let _aberto = false;   // (ninguém senta nesta história)
const OBST = []; const _ray = new THREE.Raycaster();   // [076] nenhum objeto sólido perto de quem anda (os muros afundam; os tijolos caem)
const GLOWS = [...POOLS.q, ...POOLS.b];   // [055] glows que podem ter dono (glowPeito marca userData.dono)
const _v = new THREE.Vector3();
function proj(x, y, z) { _v.set(x, y, z).project(cam); return [_v.x, _v.y, _v.z]; }
const visivel = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
function altObj(lista) { const b = new THREE.Box3(); for (const o of [].concat(lista)) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) return 0; let y0 = 9, y1 = -9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const p = proj(x, y, z)[1]; y0 = Math.min(y0, p); y1 = Math.max(y1, p); } return Math.max(0, Math.min(1, y1) - Math.max(-1, y0)) / 2; }
const FECHA = ['sereno', 'serenoSorri', 'happy', 'sleep', 'chora', 'reverente', 'falaChora'];
const CARINHO_PROIBIDO = ['sopra', 'calmo', 'falaCalmo', 'corajoso', 'falaCorajoso', 'sorrisoFalso', 'disfarca', 'confuso', 'falaConfuso', 'semi', 'falaSereno'];
const SOBRANCELHA_RAIVA = ['focus', 'falaFocus', 'corajoso', 'falaCorajoso'];   // [regra 39]
// o ponto (no mundo) está escondido atrás de algum cartão visível mais perto da câmera?
function atrasDeCartao(Pw, vis) { const Pp = proj(Pw.x, Pw.y, Pw.z), dP = cam.position.distanceTo(Pw);
  for (const [o, oc] of vis) { const om = oc.m; if (cam.position.distanceTo(om.position) > dP - 0.05) continue; const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = topoCartao(o);
    const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0], yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
    if (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt) return o; }
  return null; }
// [regra 9] o raio câmera → colo (x, 0,3, z) de quem está sentado corta a mesa antes de chegar nele?
function tampoNaFrente() { return false; }   // não há mesa nesta história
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
    const xs = _close ? [150, 450].flatMap(u => [150, 430].map(v => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z)[0]; }))   // [076 revisão] close de peito: a CABEÇA inteira (com as orelhas) é o que precisa caber
      : [-1, 1].flatMap(sd => [0.15, topo].map(h => proj(P.x + sd * 0.45 * s * ax, P.y + h, P.z + sd * 0.45 * s * az)[0]))
      .concat([75, 525].flatMap(u => [925, 150].map(v => { const Q = poseCartao(k, u, v); return proj(Q.x, Q.y, Q.z)[0]; })));
    const yTopo = proj(T.x, T.y, T.z)[1], yPe = proj(P.x, P.y, P.z)[1];
    const F = proj(Fw.x, Fw.y, Fw.z), dF = cam.position.distanceTo(P);
    let bloq = null;
    const bloqueadores = [...vis.filter(([o]) => o !== k).map(([o, oc]) => [o, oc.m, topoCartao(o)]), ...figs.map((f, i) => [`figurante ${i}`, f.m, null])];
    for (const [o, om, oT0] of bloqueadores) { const d = cam.position.distanceTo(om.position); if (d > dF - 0.15) continue;
      const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = oT0 || V3(oQ.x, oQ.y + 1.7 * os, oQ.z);
      const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0];
      const yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
      if (F[0] > Math.min(l, r) && F[0] < Math.max(l, r) && F[1] > yb && F[1] < yt) bloq = o; }
    res.foco.push({ k, xmin: Math.min(...xs), xmax: Math.max(...xs), yTopo, alt: (yTopo - yPe) / 2, bloq, dist: dF, F: [F[0], F[1]], rr: 0.25 * s / Math.max(0.3, dF) / Math.tan(cam.fov * Math.PI / 360) });
    const fr = 0.24 * s;
    const cs = [-1, 1].flatMap(sx => [-1, 1].map(sy => proj(Fw.x + sx * fr * ax, Fw.y + sy * fr, Fw.z + sx * fr * az)));
    const bx0 = Math.min(...cs.map(c => c[0])), bx1 = Math.max(...cs.map(c => c[0])), by0 = Math.min(...cs.map(c => c[1])), by1 = Math.max(...cs.map(c => c[1]));
    // [revisão 061] mão de OUTRO personagem dentro da caixa do rosto (na tela) = ERRO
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
    // [062 · regra 9] tampo de quem está sentado ocupa ≤ 15% de baixo (fora dos planos do alto)
    const po = _pose[k] || {};
    if (po.sd > 0.5 && !_aberto) { const fr15 = (proj(P.x, MH, P.z)[1] + 1) / 2; if (fr15 > 0.15) res.caixas.push(`MESA de ${k} ocupa ${(fr15 * 100).toFixed(0)}% de baixo (> 15%)`); }
  }
  res.particulas = [...new Set(res.particulas)];
  res.dentro = [];
  for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
    for (const o of OBST) {
      if (o.m) { if (!visivel(o.m)) continue; const b = new THREE.Box3().setFromObject(o.m, true);
        for (const u of [-0.2, 0, 0.2]) for (const h of [0.08, 0.5]) if (b.containsPoint(V3(P.x + u * sc * ax, P.y + h * sc, P.z + u * sc * az))) { res.dentro.push(`${k} dentro de ${o.o}`); break; } }
      else if (P.y < 0.3 && Math.hypot(P.x - o.x, P.z - o.z) < o.r + 0.15) res.dentro.push(`${k} dentro de ${o.o}`); } }
  res.dentro = [...new Set(res.dentro)];
  if (_obj) { res.objChave = { nome: _obj[0], alt: typeof _obj[1] === 'function' ? _obj[1]() : altObj(_obj[1]) };   // [066] função = objeto DESENHADO no cartão (pão, cálice)
  if (_objMin && res.objChave.alt < _objMin) res.caixas.push(`OBJETO DO VERBO ${_obj[0]} com ${(res.objChave.alt * 100).toFixed(0)}% < ${(_objMin * 100).toFixed(0)}% da altura`); }
  // [revisão 064 em 063-elias-baal, copiada] cabeça fatiada pela borda do canvas: topo da cabeça e cantos da caixa do rosto, girados pelo lean (pivô no pé), com u fora de [−100, 700] = ERRO
  for (const [k] of vis) { const po = _pose[k] || {}, a = (po.lean || 0) * Math.PI / 180, desce = 210 * (po.aj || 0) + 150 * (po.aj ? 0 : po.sd || 0);
    for (const [u, v] of [[300, 140], [150, 160], [450, 160], [150, 430], [450, 430]]) { const du = u - 300, dv = v + desce - 975, uu = 300 + du * Math.cos(a) - dv * Math.sin(a);
      if (uu < -cards[k].mx || uu > 600 + cards[k].mx) { res.caixas.push(`${k}: cabeça fora do canvas do cartão (u ${uu.toFixed(0)}, lean ${((_pose[k] || {}).lean || 0).toFixed(0)})`); break; } } }
  // [052 + 062] pose no chão sem ângulo de cima (regra 1): AJOELHADO > 0,5 com câmera y − alvo.y < 1,2 = ERRO.
  //   SENTADO > 0,5 com câmera baixa só vale à mesa, com o tampo ENTRE a câmera e ele (regra 9, lição 029); sem tampo = ERRO. Do alto (y − alvo ≥ 1,2) vale sempre.
  for (const [k, c] of vis) { const po = _pose[k] || {}, dy = cam.position.y - _alvo.y;
    const angC = Math.atan2(dy, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;   // [070 revisão · regra 1] ANGULO da câmera, não a diferença de altura
    if ((po.aj || 0) > 0.5 && angC < 35) res.caixas.push(`${k} AJOELHADO (${po.aj.toFixed(2)}) com câmera a ${angC.toFixed(0)}° de cima (< 35°)`);
    else if ((po.sd || 0) > 0.5 && dy < 1.2 && !tampoNaFrente(c.m.position)) res.caixas.push(`${k} SENTADO com câmera baixa e SEM o tampo entre a câmera e ele`); }
  // [052] quem a frase cita entra no _foco
  for (const [a, b, nomes] of CITA) if (_t >= a && _t < b) for (const k of nomes) if (!_foco.includes(k)) res.caixas.push(`${k} é citado na frase (${a.toFixed(2)}–${b.toFixed(2)}) e está fora do _foco`);
  // [regra 23] céu cinza: max−min RGB < 25 com luminância < 230
  if (visivel(ceu)) for (const [nome, c] of [['alto', skyMat.uniforms.top.value], ['horizonte', skyMat.uniforms.hor.value]]) { const hx = c.getHex(), r = hx >> 16 & 255, g = hx >> 8 & 255, b = hx & 255,   // [062] getHex = sRGB (o uniform guarda linear: '#101a40' media lum 3)
    lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (Math.max(r, g, b) - Math.min(r, g, b) < 25 && lum < 230) res.caixas.push(`céu cinza no ${nome} (max−min ${(Math.max(r, g, b) - Math.min(r, g, b)).toFixed(0)}, lum ${lum.toFixed(0)})`); }
  // [regra 24] folha de porta (não há porta que abre nesta história; o bloco fica para o teste)
  if (_porta) { const { phi, movendo, mao, folha } = _porta;
    for (const [k, c] of vis) { const P = c.m.position, sc = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a);
      for (const u of [-0.2, 0, 0.2]) { const px = P.x + u * sc * ax, pz = P.z + u * sc * az, dx = px - HINGE.x, dz = pz - HINGE.z, d = Math.hypot(dx, dz), ang = Math.atan2(-dz, -dx);
        if (d < PW + 0.1 && ang > phi - 0.02 && ang < PHI_MAX + 0.15) { res.caixas.push(`${k} no caminho da folha da porta (d ${d.toFixed(2)}, ângulo ${ang.toFixed(2)})`); break; } } }
    if (movendo) { if (!mao) res.caixas.push('porta se move sem mão na folha'); else { const A = proj(mao.x, mao.y, mao.z), Bp = proj(folha.x, folha.y, folha.z), dd = Math.hypot(A[0] - Bp[0], (A[1] - Bp[1]) * H / W);
      if (dd > 0.06) res.caixas.push(`porta se move com a mão longe da folha (${dd.toFixed(3)})`); } } }
  // [regra 29] o que se transforma (não há nesta história; o bloco fica para o teste)
  if (_transf) { const { nome, objs, P0, P, naPalavra, fim } = _transf, al = altObj(objs);
    if (naPalavra && al < 0.15) res.caixas.push(`TRANSFORMADO ${nome} com ${(al * 100).toFixed(0)}% < 15% do quadro`);
    if (fim) { const a = proj(P0.x, P0.y, P0.z), b = proj(P.x, P.y, P.z), d = Math.hypot((a[0] - b[0]) * W / H, a[1] - b[1]) / 2;
      if (d < 0.15) res.caixas.push(`TRANSFORMADO ${nome} se moveu só ${(d * 100).toFixed(0)}% da altura (< 15%)`); } }
  // ——— [064] bebê, abraço, carinho, toque, dar, eira ———
  // (1) bebê no colo: escala ≤ 0,6 e os dois antebraços em volta da manta (mãos na faixa da manta, v 520–650, u 190–410)
  for (const [k] of vis) { const po = _pose[k] || {}; if (!po.obede) continue;
    if (po.obedeEsc > 0.6 + 1e-6) res.caixas.push(`bebê no colo de ${k} com escala ${po.obedeEsc.toFixed(2)} > 0,6`);
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (u < 190 || u > 410 || v < 520 || v > 650) res.caixas.push(`bebê no colo de ${k} sem o braço ${sd < 0 ? 'esquerdo' : 'direito'} em volta (mão em ${u.toFixed(0)},${v.toFixed(0)})`); } }
  // (2) abraço: rosto com rosto (≤ 0,6 m), quem toca À FRENTE (≥ 0,04 m) e uma mão de quem toca nas COSTAS do outro
  if (_abraco) { const { quem, outro } = _abraco; if (cards[quem].m.visible && cards[outro].m.visible) {
    const Fa = rostoCartao(quem), Fb = rostoCartao(outro), dRosto = Fa.distanceTo(Fb);
    if (dRosto > 0.6) res.caixas.push(`abraço sem rosto com rosto (${dRosto.toFixed(2)} m entre os rostos de ${quem} e ${outro})`);
    const dq = cam.position.distanceTo(cards[quem].m.position), dO = cam.position.distanceTo(cards[outro].m.position);
    if (dq > dO - 0.04) res.caixas.push(`abraço: ${quem} (quem toca) não está à frente de ${outro} (${(dO - dq).toFixed(3)} m < 0,04)`);
    const om = cards[outro].m, oa = yawDe(om), ombroY = poseCartao(outro, 300, 455).y;
    const nasCostas = (_maos[quem] || []).some(Hm => { const lu = (Hm.x - om.position.x) * Math.cos(oa) - (Hm.z - om.position.z) * Math.sin(oa); return Math.abs(lu) <= 0.36 && Hm.y <= ombroY + 0.05 && Hm.y >= ombroY - 0.55; });
    if (!nasCostas) res.caixas.push(`abraço: nenhuma mão de ${quem} nas costas de ${outro}`); } }
  // (3) carinho de personagem feminina: expressão proibida ou rosto virado para LONGE do objeto do gesto
  for (const { k, alvo: A, bebe } of _carinho) { if (!cards[k].m.visible) continue; const po = _pose[k] || {};
    if (bebe) { const F = rostoCartao(k), pf = proj(F.x, F.y, F.z), pa = proj(A.x, A.y, A.z), s = Math.abs(pa[0] - pf[0]) > 0.005 ? Math.sign(pa[0] - pf[0]) : -1;
      if (Math.abs(po.look) > 0.1 || po.cabeca * s < 5) res.caixas.push(`bebê: o rosto de ${k} não aponta para o bebê (look ${po.look.toFixed(2)}, cabeça ${po.cabeca.toFixed(1)})`); }
    if (CARINHO_PROIBIDO.includes(po.e)) res.caixas.push(`carinho: ${k} com a expressão proibida '${po.e}' (lição 047)`);
    const F = rostoCartao(k), pf = proj(F.x, F.y, F.z), pa = proj(A.x, A.y, A.z), dx = pa[0] - pf[0];
    if (Math.abs(dx) > 0.03) { const s = Math.sign(dx); if (po.look * s < -0.05 || po.cabeca * s < -0.5) res.caixas.push(`carinho: o rosto de ${k} vira para longe do objeto do gesto (look ${po.look.toFixed(2)}, cabeça ${po.cabeca.toFixed(1)})`);
      else if (Math.abs(po.look) < 0.05 && Math.abs(po.cabeca) < 0.5 && !FECHA.includes(po.e) && po.e !== 'ternura') res.caixas.push(`carinho: ${k} olha para a lente, não para o objeto do gesto`); } }
  // (4) toque: quem toca fica ≥ 0,04 m À FRENTE de quem é tocado (lição 042)
  for (const [quem, outro] of _toques) if (cards[quem].m.visible && cards[outro].m.visible) { const d = cam.position.distanceTo(cards[outro].m.position) - cam.position.distanceTo(cards[quem].m.position);
    if (d < 0.04) res.caixas.push(`toque: ${quem} toca ${outro} mas está ${d < 0 ? 'ATRÁS' : 'colado'} (${d.toFixed(3)} m < 0,04)`); }
  // (5) "dar"/"entregar" (regra 32): o objeto (a conta de luz da frente) precisa estar visível e chegar ao destino (≤ 0,12 m) até a palavra
  if (_dar) { const { nome, obj, destino, palavra } = _dar, P = obj && obj.getWorldPosition(new THREE.Vector3());
    if (!obj || !visivel(obj)) { if (_t >= _dar.desde) res.caixas.push(`dar: ${nome} invisível`); }
    else if (_t >= palavra && P.distanceTo(destino) > 0.12) res.caixas.push(`dar: ${nome} não chegou ao destino na palavra (${P.distanceTo(destino).toFixed(2)} m)`); }
  // (6) cena íntima (regra 37): as cabeças a menos de 25% da largura do quadro uma da outra (ou a menos de 0,8 m) = ERRO (não há nesta história; o bloco fica para o teste)
  if (_eira) { const [a, b] = _eira; if (cards[a].m.visible && cards[b].m.visible) { const Fa = rostoCartao(a), Fb = rostoCartao(b), pa = proj(Fa.x, Fa.y, Fa.z), pb = proj(Fb.x, Fb.y, Fb.z);
    const dTela = Math.hypot((pa[0] - pb[0]) * W / 2, (pa[1] - pb[1]) * H / 2) / W, dM = Fa.distanceTo(Fb);
    if (dTela < 0.25) res.caixas.push(`eira: cabeças de ${a} e ${b} a ${(dTela * 100).toFixed(0)}% da largura (< 25%)`);
    if (dM < 0.8) res.caixas.push(`eira: cabeças de ${a} e ${b} a ${dM.toFixed(2)} m (< 0,8)`); } }
  // ——— [062] regras da luz divina, da fala e das sobrancelhas ———
  // [regra 28] luz divina (Pai = p, Espírito = e) com o centro dentro do quadro, redonda (razão < 1,6) e à vista = DISCO
  // [regra 13] luz divina cobrindo o ponto logo acima do topo da cabeça de quem está no _foco = luz sobre a cabeça
  for (const tp of ['p', 'e']) for (const m of POOLS[tp]) {
    if (!m.visible || m.material.opacity < 0.05) continue;
    const [gx, gy, gz] = proj(m.position.x, m.position.y, m.position.z), raz = Math.max(m.scale.x, m.scale.y) / Math.min(m.scale.x, m.scale.y);
    if (gz < 1 && Math.abs(gx) < 1 && Math.abs(gy) < 1 && raz < 1.6 && !atrasDeCartao(m.position, vis)) res.caixas.push(`LUZ DIVINA EM DISCO (${tp === 'p' ? 'Pai' : 'Espírito'}) no quadro`);
    const dG = cam.position.distanceTo(m.position), f = 1 / Math.tan(cam.fov * Math.PI / 360) / Math.max(0.3, dG);
    const rx = 0.3 * m.scale.x * f / (W / H), ry = 0.3 * m.scale.y * f;
    for (const k of _foco) { if (!cards[k].m.visible) continue; const T = topoCartao(k), Hp = proj(T.x, T.y + 0.08, T.z);
      if (((Hp[0] - gx) / rx) ** 2 + ((Hp[1] - gy) / ry) ** 2 < 1) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); }
  }
  // [revisão v63 · NOVA] TRANSFERÊNCIA (fio da metáfora): < 60% das contas à vista (dentro do quadro e não escondidas atrás de um cartão, pela profundidade na direção da câmera)
  //   ou o DESTINO fora do quadro = ERRO
  { const fw = cam.getWorldDirection(new THREE.Vector3()), prof = P => P.clone().sub(cam.position).dot(fw);
    const escondida = Pw => { const Pp = proj(Pw.x, Pw.y, Pw.z), dP = prof(Pw);
      for (const [o, oc] of vis) { const om = oc.m; if (prof(om.position) > dP - 0.02) continue; const os = om.scale.x, oa = yawDe(om), oax = Math.cos(oa), oaz = -Math.sin(oa), oQ = om.position, oT = topoCartao(o);
        const l = proj(oQ.x - 0.3 * os * oax, oQ.y, oQ.z - 0.3 * os * oaz)[0], r = proj(oQ.x + 0.3 * os * oax, oQ.y, oQ.z + 0.3 * os * oaz)[0], yb = proj(oQ.x, oQ.y, oQ.z)[1], yt = proj(oT.x, oT.y, oT.z)[1];
        if (Pp[0] > Math.min(l, r) && Pp[0] < Math.max(l, r) && Pp[1] > yb && Pp[1] < yt) return true; }
      return false; };
    res.fios = [];
    for (const f of _fios) { if (!f.contas.length) continue;
      const ok = f.contas.filter(m => { const q = proj(m.position.x, m.position.y, m.position.z); return q[2] < 1 && Math.abs(q[0]) < 1 && Math.abs(q[1]) < 1 && !escondida(m.position); }).length, fr = ok / f.contas.length;
      const D = proj(f.destino.x, f.destino.y, f.destino.z), dentro = D[2] < 1 && Math.abs(D[0]) < 0.98 && Math.abs(D[1]) < 0.98;
      res.fios.push(`${f.nome} ${(fr * 100).toFixed(0)}%${dentro ? '' : ' destino FORA'}`);
      if (fr < 0.6) res.caixas.push(`TRANSFERÊNCIA ${f.nome}: só ${ok}/${f.contas.length} contas à vista (< 60%)`);
      if (!dentro) res.caixas.push(`TRANSFERÊNCIA ${f.nome}: destino fora do quadro`); } }
  // [regra 11] fala(t,a,b,A,B) com A e B de olhos diferentes
  for (const e of new Set(_falaErr)) res.caixas.push(`FALA com olhos diferentes: ${e}`);
  // [regra 30] fala alegre só com falaAlegre: 'falaFeliz' e 'talk' (boca em "o") = ERRO
  for (const [k] of vis) if (['falaFeliz', 'talk'].includes((_pose[k] || {}).e)) res.caixas.push(`${k} com '${_pose[k].e}' (fala alegre é falaAlegre)`);
  // [regra 39 · nova] sobrancelha de raiva ('focus', 'corajoso') em alguém desta história (todos escutam, se espantam ou se alegram) = ERRO
  for (const [k] of vis) if (SOBRANCELHA_RAIVA.includes((_pose[k] || {}).e)) res.caixas.push(`${k} com '${_pose[k].e}' (sobrancelha de raiva, regra 39)`);
  // ——— [066] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar) ———
  // [066 revisão · lição 047] cabeça abaixo de 60% da altura para TODOS do _foco (o audit.mjs só confere o protagonista), fora dos planos do alto
  if (!_aberto) for (const q of res.foco) if (!q.invisivel && q.yTopo < -0.2) res.caixas.push(`${q.k}: cabeça abaixo de 60% da altura (${((1 - q.yTopo) / 2 * 100).toFixed(0)}% de cima)`);
  // [066 revisão] objeto passado de mão em mão: em TODO quadro de 'desde' até a palavra ele tem UM dono que o segura (desenhado na mão) e não fica escondido atrás de outro cartão
  if (_dar && _dar.dono && !_tenazSo && _t >= _dar.desde && _t <= _dar.palavra + 0.2) { const d = _dar.dono, po = _pose[d] || {};
    if (!cards[d].m.visible || !po.segura) res.caixas.push(`dar: ${_dar.nome} sem dono neste quadro (${d} não segura)`);
    else { const quem = atrasDeCartao(_dar.obj.getWorldPosition(new THREE.Vector3()), vis.filter(([o]) => o !== d)); if (quem) res.caixas.push(`dar: ${_dar.nome} escondido atrás de ${quem}`); } }
  // [066 · fome leve] quem está com fome (tigela vazia nas mãos: _fome) não sorri: a fome se lê pela tigela vazia e pela cara triste
  for (const k of _fome) if (cards[k].m.visible && ['alegre', 'happy', 'falaAlegre', 'serenoSorri', 'ri', 'ternura'].includes((_pose[k] || {}).e)) res.caixas.push(`FOME: ${k} com a tigela vazia e cara de alegria ('${_pose[k].e}')`);
  // [066 · regra 32] "receber": perto da palavra (−0,35 a +0,1 s), quem recebe tem a mão em CONCHA (palma para cima) ou já segura o objeto
  if (_dar && _dar.recebe && _t >= _dar.palavra - 0.35 && _t < _dar.palavra + 0.1) { const po = _pose[_dar.recebe] || {}; if (!po.concha && !po.segura) res.caixas.push(`RECEBER: ${_dar.recebe} sem a mão em concha na palavra`); }
  // [066 revisão 2 · regra 32] o objeto passado não SALTA: entre dois quadros seguidos (1/30 s, mesmo plano) desloca ≤ 5% da largura e muda de altura ≤ 15%
  if (_dar && _dar.obj && _t >= _dar.desde) { const P = _dar.obj.getWorldPosition(new THREE.Vector3()), q = proj(P.x, P.y, P.z), h = _dar.alt ? _dar.alt() : null;
    const a = _darAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);   // o AUDIT chama a auditoria duas vezes no mesmo t: repete o resultado da primeira
    else { const err = [];
      if (a && a.cena === _cena && a.nome === _dar.nome && _t - a.t > 0.001 && _t - a.t < 0.04) { const dx = Math.hypot(q[0] - a.x, (q[1] - a.y) * H / W) / 2;
        if (dx > 0.05) err.push(`dar: ${_dar.nome} SALTA ${(dx * 100).toFixed(0)}% da largura num quadro`);
        if (h && a.h && Math.abs(h / a.h - 1) > 0.15) err.push(`dar: ${_dar.nome} muda de tamanho ${(Math.abs(h / a.h - 1) * 100).toFixed(0)}% num quadro`); }
      res.caixas.push(...err); _darAnt = { t: _t, cena: _cena, nome: _dar.nome, x: q[0], y: q[1], h, err }; } }
  // [066 revisão 3] o cotovelo NÃO troca de lado do segmento ombro–mão entre dois quadros seguidos do mesmo plano (o braço "vira" em "<")
  { const lados = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), ux = b.mao[0] - b.sh[0], uy = b.mao[1] - b.sh[1], L = Math.hypot(ux, uy), cr = (ux * (b.cot[1] - b.sh[1]) - uy * (b.cot[0] - b.sh[0])) / Math.max(L, 1);
        if (L > 40 && Math.abs(cr) > 30) lados[k + sd] = Math.sign(cr); } }
    const a = _cotAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = [];
      if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04) for (const [kk, v] of Object.entries(lados)) if (a.lados[kk] && a.lados[kk] !== v) err.push(`COTOVELO de ${kk.replace(/-1$/, ' (esquerdo)').replace(/1$/, ' (direito)')} troca de lado num quadro`);
      res.caixas.push(...err); _cotAnt = { t: _t, cena: _cena, lados, err }; } }
  // ——— [070] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar) ———
  // [070 · regra 3] "tu és esse homem" sem ameaça: depois de 'desde', quem aponta tem a PALMA aberta (nunca o dedo), o cotovelo ABAIXO do ombro (v ≥ 470),
  //   a mão à altura do peito (v 480–640) e do lado de quem é apontado, na tela
  if (_aponta && _t >= _aponta.desde && cards[_aponta.k].m.visible && _pose[_aponta.k]) { const { k, alvo, side } = _aponta, po = _pose[k], b = bracoPos(po.arms, side);
    if (po.dedo) res.caixas.push(`AMEAÇA: ${k} aponta com o DEDO em riste (use a palma aberta)`);
    if (!po.palmas && !po.concha) res.caixas.push(`AMEAÇA: ${k} aponta sem a palma aberta`);
    if (b.cot[1] < 470) res.caixas.push(`AMEAÇA: cotovelo de ${k} na altura do ombro ou acima (v ${b.cot[1].toFixed(0)} < 470)`);
    if (b.mao[1] < 480 || b.mao[1] > 640) res.caixas.push(`AMEAÇA: a mão de ${k} fora da altura do peito (v ${b.mao[1].toFixed(0)})`);
    const Hm = poseCartao(k, b.mao[0], b.mao[1]), F = rostoCartao(k), A = rostoCartao(alvo), ph = proj(Hm.x, Hm.y, Hm.z)[0], pf = proj(F.x, F.y, F.z)[0], pa = proj(A.x, A.y, A.z)[0];
    if (Math.sign(ph - pf) !== Math.sign(pa - pf)) res.caixas.push(`${k} aponta para o lado oposto de ${alvo}`); }
  // [068 → 070 · regra 41] coluna de luz divina (peças alongadas do pool 'p', as que estão dentro do quadro na vertical) a ≥ 15% da largura da borda: |x| ≤ 0,70 em NDC
  for (const m of POOLS.p) { if (!m.visible || m.material.opacity < 0.05 || m.scale.y < 2.5 * m.scale.x) continue; const q = proj(m.position.x, m.position.y, m.position.z);
    if (q[2] < 1 && Math.abs(q[1]) < 1 && Math.abs(q[0]) > 0.70) { res.caixas.push(`COLUNA de luz a menos de 15% da borda (x ${q[0].toFixed(2)})`); break; } }
  // [070 revisão 2] a COLUNA 3D (cilindro) da luz do perdão: o eixo, onde aparece no quadro, fica a ≥ 15% da borda (|x| ≤ 0,70) e longe do ponto logo acima da cabeça de quem está no _foco
  // [073] as COLUNAS 3D (trono, perdão, fim): o eixo, onde aparece no quadro, fica a ≥ 15% da borda (|x| ≤ 0,70) e longe do ponto logo acima da cabeça de quem está no _foco
  for (const C of CILS) { if (!C.G.visible || C.o < 0.05) continue; const P = C.G.position, y0 = P.y - C.h / 2, pts = []; const rxC = C.r / cam.position.distanceTo(V3(P.x, cam.position.y, P.z)) / Math.tan(cam.fov * Math.PI / 360) / (W / H);
    for (let y = y0; y <= y0 + C.h; y += 0.25) { const q = proj(P.x, y, P.z); if (q[2] < 1 && Math.abs(q[1]) < 1 && Math.abs(q[0]) < 1 + rxC) pts.push(q); }   // [073] só onde a coluna APARECE (o eixo a menos de um raio fora da borda)
    if (pts.some(q => Math.abs(q[0]) > 0.70)) res.caixas.push(`COLUNA de luz a menos de 15% da borda (x ${Math.max(...pts.map(q => Math.abs(q[0]))).toFixed(2)})`);
    const dC = cam.position.distanceTo(V3(P.x, 1, P.z)), rx = C.r / dC / Math.tan(cam.fov * Math.PI / 360) / (W / H);
    for (const k of _foco) { if (!cards[k].m.visible) continue; const T = topoCartao(k), Hp = proj(T.x, T.y + 0.08, T.z), A = proj(P.x, T.y + 0.08, P.z);
      if (T.y + 0.08 > y0 && Math.abs(Hp[0] - A[0]) < rx + 0.02 && cam.position.distanceTo(V3(P.x, T.y, P.z)) < cam.position.distanceTo(T) + 0.15) res.caixas.push(`LUZ DIVINA sobre a cabeça de ${k}`); } }   // [076 revisão] a coluna ATRÁS do cartão (≥ 0,15 m) é permitida: só erra se estiver na frente ou colada à cabeça
  // [070 revisão 3 · regra 52] QUALQUER cartão visível com o topo da cabeça acima do quadro e o tronco dentro = corpo sem cabeça
  for (const [k] of vis) { const T = topoCartao(k), C = poseCartao(k, 300, 620), qt = proj(T.x, T.y, T.z), qc = proj(C.x, C.y, C.z);
    if (qt[2] < 1 && qt[1] > 1.0 && Math.abs(qc[0]) < 1 && Math.abs(qc[1]) < 1) res.caixas.push(`${k}: cabeça fora do quadro (em cima) com o tronco dentro`); }
  // [070 revisão 3 · regra 54] o CÉU em toda a altura visível: a cada 5% da altura, da borda de cima até o horizonte, a cor do céu (a mesma conta do shader, na direção do raio
  //   que passa pelo centro da faixa) tem max−min ≥ 25 quando a luminância é < 230
  if (visivel(ceu) && _fora) { const top = skyMat.uniforms.top.value, hor = skyMat.uniforms.hor.value, c = new THREE.Color();
    for (let f = 0.025; f < 1; f += 0.05) { const d = V3(0, 1 - 2 * f, 0.5).unproject(cam).sub(cam.position).normalize(); if (d.y <= 0) break;
      c.copy(hor).lerp(top, Math.pow(d.y, 0.55)); const hx = c.getHex(), rr = hx >> 16 & 255, gg = hx >> 8 & 255, bb = hx & 255, lum = 0.299 * rr + 0.587 * gg + 0.114 * bb;
      if (Math.max(rr, gg, bb) - Math.min(rr, gg, bb) < 25 && lum < 230) { res.caixas.push(`céu cinza na faixa de ${(f * 100).toFixed(0)}% (max−min ${Math.max(rr, gg, bb) - Math.min(rr, gg, bb)}, lum ${lum.toFixed(0)})`); break; } } }
  // ——— [073] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (P · regra 61, revisão 073) a LUZ DA BÊNÇÃO cai SOBRE quem recebe: o eixo da coluna, na tela, fica dentro da meia-largura do cartão dele (0,45 m na profundidade dele);
  //   coluna no VÃO entre quem recebe e o outro (o serafim) = ERRO
  for (const _perdao of _bencaos) if (_perdao.C.G.visible && _perdao.C.o > 0.05 && cards[_perdao.quem].m.visible) { const { quem, C, outro } = _perdao, m = cards[quem].m, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), y = m.position.y + 0.9;
    const cx = proj(m.position.x, y, m.position.z)[0], hw = Math.abs(proj(m.position.x + 0.45 * m.scale.x * ax, y, m.position.z + 0.45 * m.scale.x * az)[0] - cx), lx = proj(C.G.position.x, y, C.G.position.z)[0];
    if (Math.abs(lx - cx) > hw) res.caixas.push(`LUZ DA BÊNÇÃO fora de ${quem} (eixo a ${(Math.abs(lx - cx) / hw).toFixed(2)} meias-larguras)`);
    if (outro && cards[outro].m.visible) { const ox = proj(cards[outro].m.position.x, y, cards[outro].m.position.z)[0]; if ((lx - cx) * (ox - cx) > 0 && Math.abs(lx - cx) < Math.abs(ox - cx) && Math.abs(lx - cx) > 0.5 * hw) res.caixas.push(`LUZ DA BÊNÇÃO no VÃO entre ${quem} e ${outro}`); } }
  // (X · regra 77, revisão 073) ANTEBRAÇOS EM X: os dois antebraços se cruzam, uma mão passa da linha do meio para o outro lado, ou as duas mãos erguidas ficam juntas no meio
  //   (< 110 px entre as mãos, à frente do tronco) = ERRO. Não vale para a silhueta de luz nem para mão na boca (bracoFrente)
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.frente) continue; const bl = bracoPos(po.arms, -1), br = bracoPos(po.arms, 1); const segurando = po.segura;   // [076] as duas mãos segurando a carta no meio do peito (cada uma do seu lado) não são 'X'
    const cruza = (p1, p2, p3, p4) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0; };
    const ergue = bl.mao[1] < 640 && br.mao[1] < 640;
    if (cruza(bl.cot, bl.mao, br.cot, br.mao)) res.caixas.push(`${k}: ANTEBRAÇOS EM X`);
    else if (ergue && (br.mao[0] < 295 || bl.mao[0] > 305)) res.caixas.push(`${k}: mão passa da linha do meio (antebraços em X)`);
    else if (ergue && !segurando && br.mao[0] - bl.mao[0] < 110) res.caixas.push(`${k}: mãos JUNTAS no meio (${(br.mao[0] - bl.mao[0]).toFixed(0)} px < 110; antebraços em X)`); }
  // (G · regras 6/26/52) FATIA de cartão na borda de LADO: parte do corpo (u 150–450, ombro e joelho) dentro e parte fora do quadro = ERRO
  for (const [k] of vis) { let den = 0, fora = 0; for (const u of [150, 450]) for (const v of [330, 700]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] >= 1 || Math.abs(q[1]) > 1) continue; if (Math.abs(q[0]) <= 1) den++; else fora++; }
    if (den && fora) res.caixas.push(`${k}: FATIA na borda de lado do quadro`); }
  // (D · regra 66) piscada a ±0,3 s de uma palavra-chave em quem está no _foco
  if (pertoChave(_t)) for (const k of _foco) if (cards[k].m.visible && (_pose[k] || {}).blink) res.caixas.push(`${k} PISCA perto da palavra-chave (${_t.toFixed(2)} s)`);
  // (H · 069 "mão sem braço", adaptada) mão dentro da cabeça SEM o braço desenhado por cima (bracoFrente/maoBoca): a mão some atrás do rosto = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (((u - 300) / 150) ** 2 + ((v - 275) / 140) ** 2 < 1 && po.frente !== (sd < 0 ? 'e' : 'd')) res.caixas.push(`${k}: mão ${sd < 0 ? 'esquerda' : 'direita'} ESCONDIDA atrás da cabeça (sem bracoFrente)`); } }
  // (I · regra 65) objeto-chave do plano INTEIRO no quadro (nenhum canto da caixa fora)
  for (const [nome, objs] of _inteiros) { const b = new THREE.Box3(); for (const o of objs) if (visivel(o)) b.expandByObject(o, true); if (b.isEmpty()) continue; let fora = 0;
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = proj(x, y, z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) fora++; }
    if (fora) res.caixas.push(`OBJETO-CHAVE ${nome} cortado pela borda`); }
  // ——— [075] regras copiadas (cada uma com um caso em testeQuebra que PRECISA falhar) ———
  // (Q · regras 4/82) MÃO NO QUADRIL com o cotovelo para FORA: mão na altura do quadril (v 585–700), cotovelo ≥ 45 px para fora do ombro e para fora da mão, > 3 quadros = ERRO
  { const q = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
      for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (b.mao[1] > 585 && b.mao[1] < 700 && (b.cot[0] - b.sh[0]) * sd > 45 && (b.cot[0] - b.mao[0]) * sd > 25) q[k + sd] = 1; } }
    const a = _quadAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const n = {}, err = []; for (const kk of Object.keys(q)) { n[kk] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[kk] ? a.n[kk] : 0) + 1; if (n[kk] > 3) err.push(`MÃO NO QUADRIL com o cotovelo para fora: ${kk} (${n[kk]} quadros)`); }
      res.caixas.push(...err); _quadAnt = { t: _t, cena: _cena, n, err }; } }
  // (O · regras 12/31) GOTA, ORBE ou PARTÍCULA dentro da caixa do rosto de QUALQUER cartão visível (não só do _foco), mais perto da câmera que o rosto = ERRO
  for (const [k] of vis) { if (_foco.includes(k) || (_pose[k] || {}).luz) continue; const c = cards[k], s = c.m.scale.x, a = yawDe(c.m), ax = Math.cos(a), az = -Math.sin(a), Fw = rostoCartao(k), dF = cam.position.distanceTo(Fw), fr = 0.24 * s;
    for (const [nome, o] of _parts) { if (!visivel(o)) continue; const Q = o.getWorldPosition(new THREE.Vector3()); const lx = (Q.x - Fw.x) * ax + (Q.z - Fw.z) * az, ly = Q.y - Fw.y;
      if (cam.position.distanceTo(Q) < dF && Math.abs(lx) < fr && Math.abs(ly) < fr) { res.caixas.push(`partícula (${nome}) no rosto de ${k}`); break; } } }
  // ——— [076] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (V · regras 16/32/47) REVESTIR: o manto de luz só cresce com a luz CHEGANDO: enquanto p.veste está entre 0,01 e 0,99, a coluna dele está acesa e a frente já passou do ombro
  for (const [k] of vis) { const po = _pose[k]; if (!po || !(po.veste > 0.01 && po.veste < 0.99)) continue; const C = _vestes[k], ombro = poseCartao(k, 300, 455).y;
    if (!C || !C.G.visible || C.o < 0.3) res.caixas.push(`VESTE de ${k} cresce sem a luz (coluna) sobre ele`);
    else if (C.corteY() > ombro + 0.05) res.caixas.push(`VESTE de ${k} cresce antes de a luz chegar ao ombro (frente ${C.corteY().toFixed(2)} m > ombro ${ombro.toFixed(2)})`); }
  // (W · lições 015/081) CONTINUIDADE do figurino: quem já foi revestido continua com o manto em todos os planos seguintes; ninguém aparece com ele antes da hora;
  //   o avental do servo só existe ANTES de ele ser revestido
  for (const [k] of vis) { const po = _pose[k], T = VESTIDO[k]; if (!po || T === undefined) continue;
    if (_t > T + 0.45 && (po.veste || 0) < 0.99) res.caixas.push(`CONTINUIDADE: ${k} sem o manto de luz depois de revestido (${T.toFixed(2)} s)`);
    if (_t < T - 0.6 && (po.veste || 0) > 0.01) res.caixas.push(`CONTINUIDADE: ${k} já com o manto antes de ${T.toFixed(2)} s`);
    if (k === 'escravo' && _t > T + 0.45 && (po.avental || 0) > 0.01) res.caixas.push('CONTINUIDADE: o avental voltou depois do manto'); }
  // (J · regra 47) a veste e o avental NÃO SALTAM: variação ≤ 0,25 por quadro dentro do mesmo plano
  { const cur = {}; for (const [k] of vis) { const po = _pose[k]; if (po) cur[k] = [po.veste || 0, po.avental || 0]; }
    const a = _vesAnt; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = []; if (a && a.cena === _cena && _t - a.t > 0.001 && _t - a.t < 0.04) for (const [k, v] of Object.entries(cur)) { const o = a.cur[k]; if (!o) continue;
        if (Math.abs(v[0] - o[0]) > 0.25) err.push(`VESTE de ${k} SALTA ${Math.abs(v[0] - o[0]).toFixed(2)} num quadro`); if (Math.abs(v[1] - o[1]) > 0.25) err.push(`AVENTAL de ${k} SALTA ${Math.abs(v[1] - o[1]).toFixed(2)} num quadro`); }
      res.caixas.push(...err); _vesAnt = { t: _t, cena: _cena, cur, err }; } }
  // (K · regras 32/85/93) a GOTA DE LUZ da promessa: depois da palavra fica NAS MÃOS em concha (≤ 2,5% da largura do ponto entre as duas mãos), com as mãos em concha
  if (_orbe) { const { k, palavra } = _orbe, po = _pose[k], P = ORBE.getWorldPosition(new THREE.Vector3());
    if (!ORBE.visible) res.caixas.push('GOTA DE LUZ invisível');
    else if (_t >= palavra && po) { const a = bracoPos(po.arms, -1).mao, b = bracoPos(po.arms, 1).mao, M = frente(poseCartao(k, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 16), 0.06), q1 = proj(P.x, P.y, P.z), q2 = proj(M.x, M.y, M.z), d = Math.hypot(q1[0] - q2[0], (q1[1] - q2[1]) * H / W) / 2;
      if (d > 0.025) res.caixas.push(`GOTA DE LUZ longe das mãos de ${k} (${(d * 100).toFixed(1)}% da largura)`);
      if (!po.concha) res.caixas.push(`RECEBER: ${k} sem as mãos em concha com a gota de luz`); } }
  // (T · regras 16/93) o MURO FRÁGIL: no toque, a palma de quem encosta a ≤ 2,5% da largura do ponto de contato
  if (_toqueMuro) { const { k, side, P } = _toqueMuro, po = _pose[k]; const [u, v] = bracoPos(po.arms, side).mao, Hm = poseCartao(k, u, v), a = proj(Hm.x, Hm.y, Hm.z), b = proj(P.x, P.y, P.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
    if (d > 0.025) res.caixas.push(`MÃO de ${k} longe do muro no toque (${(d * 100).toFixed(1)}% da largura)`); }
  // (Z · regras 37/95) PARES: as cabeças nunca se sobrepõem na projeção (nem a < 25% da largura uma da outra); quem está de olhos fechados não se inclina para o outro
  for (const [a, b] of _pares) { if (!cards[a].m.visible || !cards[b].m.visible) continue; const ca = cabecaTela(a), cb = cabecaTela(b);
    if (Math.abs(ca.x - cb.x) < ca.rx + cb.rx && Math.abs(ca.y - cb.y) < ca.ry + cb.ry) res.caixas.push(`CABEÇAS de ${a} e ${b} se sobrepõem na tela`);
    else if (Math.abs(ca.x - cb.x) / 2 < 0.25) res.caixas.push(`CABEÇAS de ${a} e ${b} a ${(Math.abs(ca.x - cb.x) / 2 * 100).toFixed(0)}% da largura (< 25%)`);
    for (const [p, o] of [[a, b], [b, a]]) { const po = _pose[p] || {}; if (!FECHA.includes(po.e)) continue; const lado = Math.sign(cabecaTela(o).x - cabecaTela(p).x); if ((po.lean || 0) * lado > 2) res.caixas.push(`${p} de olhos fechados se inclina para ${o}`); } }
  // (Y · regra 18) IMERSÃO: os olhos de quem é batizado ficam ≥ 8 cm acima da água em todo quadro, e a mão de quem batiza fica nas COSTAS dele (≤ 0,12 m)
  if (_agua && cards[_agua.k].m.visible) { const { k, y, quem, side, P, desde } = _agua, O = poseCartao(k, 300, 285);
    if (O.y < y + 0.08) res.caixas.push(`IMERSÃO: olhos de ${k} a ${((O.y - y) * 100).toFixed(0)} cm da água (< 8)`);
    if (quem && _t >= desde && _pose[quem]) { const [u, v] = bracoPos(_pose[quem].arms, side).mao, Hm = poseCartao(quem, u, v), a = proj(Hm.x, Hm.y, Hm.z), b = proj(P.x, P.y, P.z), d = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
      const fw = cam.getWorldDirection(new THREE.Vector3()), atrasDele = cards[quem].m.position.clone().sub(cam.position).dot(fw) > cards[k].m.position.clone().sub(cam.position).dot(fw) + 0.1,   // profundidade na direção da câmera
      dentroCorpo = (() => { const A = poseCartao(k, 165, 405), Bq = poseCartao(k, 435, 960), qa = proj(A.x, A.y, A.z), qb = proj(Bq.x, Bq.y, Bq.z); return a[0] > Math.min(qa[0], qb[0]) && a[0] < Math.max(qa[0], qb[0]); })();
      if (d > 0.025 && !(atrasDele && (dentroCorpo ? d < 0.08 : d < 0.05))) res.caixas.push(`IMERSÃO: a mão de ${quem} fora das costas de ${k} (${(d * 100).toFixed(1)}% da largura, na tela)`);   // [076 revisão] quem segura POR TRÁS: a mão pode ficar escondida atrás do corpo dele (até 8%)
      for (const vv of [400, 440]) { const Nk = poseCartao(k, 300, vv), n = proj(Nk.x, Nk.y, Nk.z), dn = Math.hypot(a[0] - n[0], (a[1] - n[1]) * H / W) / 2; if (dn < 0.06) { res.caixas.push(`IMERSÃO: a mão de ${quem} no QUEIXO/PESCOÇO de ${k} (${(dn * 100).toFixed(1)}% da largura)`); break; } } } }   // [076 revisão] mão longe do queixo e do pescoço
  // (Y2 · regras 2/18, verbo) o batismo ACONTECE: no intervalo do fundo (_agua.fundo) a descida está completa (≥ 0,8)
  if (_agua && _agua.fundo && _t >= _agua.fundo[0] && _t <= _agua.fundo[1] && _agua.desce < 0.8) res.caixas.push(`BATISMO sem a descida na água (${_agua.desce.toFixed(2)})`);
  // ——— [076 · revisão 1] regras novas da revisão ———
  // (A0) plano com gente no _foco e sem altura mínima declarada = AUDIT desligada = ERRO
  if (_foco.length && !_alt) res.caixas.push(`plano ${_cena} com _foco e _alt = 0 (a altura mínima não é conferida)`);
  // (E · fio de marionete) aresta vertical do cenário, ATRÁS da pessoa, passando a < 2% da largura do topo da cabeça = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || po.luz) continue; const T = topoCartao(k), qt = proj(T.x, T.y, T.z), dT = cam.position.distanceTo(T); if (qt[2] >= 1 || Math.abs(qt[0]) > 1 || Math.abs(qt[1]) > 1) continue;
    for (const [x, z, y0, y1] of ARESTAS) { const a = proj(x, y0, z), b = proj(x, y1, z); if (a[2] >= 1 || b[2] >= 1 || cam.position.distanceTo(V3(x, T.y, z)) < dT) continue;
      if (qt[1] < Math.min(a[1], b[1]) || qt[1] > Math.max(a[1], b[1])) continue; const u = (qt[1] - a[1]) / ((b[1] - a[1]) || 1e-6), xe = lerp(a[0], b[0], u);
      if (Math.abs(xe - qt[0]) >= 0.04) continue;
      const Pe = V3(x, lerp(y0, y1, u), z), dir = Pe.clone().sub(cam.position), de = dir.length(); _ray.set(cam.position, dir.normalize()); _ray.far = de - 0.08;   // a aresta precisa estar À VISTA (não escondida atrás de outra casa)
      if (_ray.intersectObjects(CASAS_M, false).length) continue;
      res.caixas.push(`ARESTA do cenário sobre a cabeça de ${k} (fio de marionete)`); break; } }
  // (F · regra 76) BOCA ou QUEIXO de quem está no _foco cobertos por outro cartão mais perto da câmera (cabeça ou corpo dele, na tela) = ERRO
  for (const k of _foco) { if (!cards[k].m.visible) continue; const dk = cam.position.distanceTo(cards[k].m.position);
    for (const dv of [70, 125]) { const Pm = rostoCartao(k, 0, dv), q = proj(Pm.x, Pm.y, Pm.z); let quem = null;
      for (const [o, oc] of vis) { if (o === k || (_pose[o] || {}).luz || cam.position.distanceTo(oc.m.position) > dk - 0.05) continue;
        const ch = cabecaTela(o); if (((q[0] - ch.x) / ch.rx) ** 2 + ((q[1] - ch.y) / ch.ry) ** 2 < 1) { quem = o; break; }
        const A = poseCartao(o, 165, 410), Bq = poseCartao(o, 435, 960), a = proj(A.x, A.y, A.z), b = proj(Bq.x, Bq.y, Bq.z);
        if (q[0] > Math.min(a[0], b[0]) && q[0] < Math.max(a[0], b[0]) && q[1] > Math.min(a[1], b[1]) && q[1] < Math.max(a[1], b[1])) { quem = o; break; } }
      if (quem) { res.caixas.push(`${dv < 100 ? 'BOCA' : 'QUEIXO'} de ${k} coberto por ${quem}`); break; } } }
  // (R · regra 91) pontos para medir a luz ATRÁS de quem recebe (a medida em pixels fica no window.AUDIT): no eixo da coluna, na altura do queixo, ao lado da cabeça
  res.luzPts = []; for (const b of _bencaos) if (b.C.o > 0.8 && b.C.corteY() < 0.5 && cards[b.quem].m.visible) { const Q = poseCartao(b.quem, 300, 70), q = proj(b.C.G.position.x, Q.y, b.C.G.position.z); res.luzPts.push({ k: b.quem, x: q[0], y: q[1] }); }
  for (const g of _glowMed) for (const [i, P] of [].concat(g.P).entries()) { const q = proj(P.x, P.y, P.z); res.luzPts.push({ k: g.k, x: q[0], y: q[1], grupo: g.k }); }   // vários pontos: vale o MAIOR   // [076 revisão · regra 42] brilhos (família, por dentro): ≥ +40 sobre o fundo
  // (C · regra 94) a linha do horizonte (NDC) para a medida do CHÃO MORTO
  { const f = cam.getWorldDirection(new THREE.Vector3()); f.y = 0; f.normalize(); res.horiz = proj(cam.position.x + f.x * 600, cam.position.y, cam.position.z + f.z * 600)[1]; }
  res.caixas = [...new Set(res.caixas)];
  return res;
}

// a cabeça de k na tela (centro e meias-larguras em NDC)
function cabecaTela(k) { const m = cards[k].m, s = m.scale.x, a = yawDe(m), ax = Math.cos(a), az = -Math.sin(a), F = rostoCartao(k), c = proj(F.x, F.y, F.z), e = proj(F.x + 0.28 * s * ax, F.y + 0.27 * s, F.z + 0.28 * s * az);
  return { x: c[0], y: c[1], rx: Math.abs(e[0] - c[0]), ry: Math.abs(e[1] - c[1]) }; }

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

const TESTE = new URLSearchParams(location.search).get('teste') || '';   // casos que PRECISAM falhar na AUDIT (?teste=…), ver testeQuebra() no fim
let _fome = [];
let _darAnt = null, _cotAnt = null;   // [066 revisão 3] lado do cotovelo de cada braço no quadro anterior   // [066 revisão 2] o objeto passado no quadro anterior (AUDIT de salto)

// ——— poses (de 073/075) ———
const devagarW = k => 0.5 + 4 * Math.pow(k - 0.5, 3);
const PEITO_I = { ...SOLTO_O, ...ikRamo(-1, 272, 458, -1) };   // [076 revisão] mais alta: ≥ 2/3 do cinto ao queixo                      // a mão ESQUERDA no peito, alta (v 505, sobre o manto de luz); entra por flexiona (regras 4/82)
const peito = k => flexiona(SOLTO_O, PEITO_I, k);
const PEITO_DR = { ...SOLTO_O, ...ikRamo(1, 328, 458, 1) };                         // a mão DIREITA no peito (espelho)
const peitoD = k => flexiona(SOLTO_O, PEITO_DR, k);
const CONCHA_J = { ...ikRamo(-1, 254, 500, -1), ...ikRamo(1, 346, 500, 1), concha: true };   // [revisão 2] as duas conchas lado a lado (cada uma do seu lado do meio)
const PERGUNTA = { ...ikRamo(-1, 228, 500, -1), ...ikRamo(1, 372, 500, 1), concha: true };   // [regra 85] concha: cada mão do SEU lado da linha do meio, palmas para cima
const angMix = (A, B, k) => { k = clamp(k); const a = _angPad(A), b = _angPad(B); return { armL: lerp(a.armL, b.armL, k), bendL: lerp(a.bendL, b.bendL, k), armR: lerp(a.armR, b.armR, k), bendR: lerp(a.bendR, b.bendR, k) }; };
const conchaRamo = { '-1': -1, '1': 1 };
const sobeCubo = k => 1 - Math.pow(1 - clamp(k), 3);
// [075 · regras 4/77/82/85] mão de A até a concha em linha reta, com o ramo FIXO da concha (cotovelo para baixo); k = tempo LINEAR, o ease-out fica aqui dentro
function conchaDe(A, k, Bc = PERGUNTA) { k = clamp(k); if (TESTE === 'quadril') return { ...angMix(A, Bc, sm(k)), concha: k > 0.5 }; if (k <= 0) return { ...A }; if (k >= 1) return { ...Bc };
  const kk = sobeCubo(k), o = { concha: kk > 0.5 }; for (const sd of [-1, 1]) { const a = bracoPos(_angPad(A), sd).mao, b = bracoPos(_angPad(Bc), sd).mao;
    Object.assign(o, ikRamo(sd, lerp(a[0], b[0], kk), lerp(a[1], b[1], kk), conchaRamo[sd])); } return o; }
const lin = (t, a, d = 0.36) => clamp((t - a) / d);
const TU_D = { ...SOLTO_O, ...ikFora(1, 492, 560), concha: 'd' };                 // [regras 58/75] fala para quem está à DIREITA: palma para cima, à altura do peito
const TU_E = { ...SOLTO_O, ...ikFora(-1, 80, 560), concha: 'e' };                 // ... para quem está à ESQUERDA
const ALEGRIA = { ...ikFora(-1, 112, 535), ...ikFora(1, 488, 535), palmas: true }; // "muito doido": as duas palmas abertas, à altura do peito, cotovelos baixos
const DAMBOS = { ...ikRamo(-1, 178, 556, -1), ...ikRamo(1, 422, 556, 1), concha: true }; // "isso não define": as duas palmas para cima, cada mão do seu lado, cotovelos para baixo
const BENCAO_E = { ...SOLTO_O, ...ikRamo(-1, 132, 452, -1), concha: 'e' };   // [revisão 2] na altura do OMBRO, cotovelo abaixo (regra 4)   // bênção: palma para cima, à altura do peito, cotovelo abaixo do ombro
const MAOS_PEITO = { ...ikRamo(-1, 238, 498, -1), ...ikRamo(1, 362, 498, 1) };   // [076 revisão] as duas mãos no peito (batismo), cada uma do seu lado
const ALEG = { ...ikRamo(-1, 218, 506, -1), ...ikRamo(1, 382, 506, 1), concha: true };   // [076 revisão] "muito doido": palmas para CIMA, braços para a frente e para baixo (jogando água)   // [regra 58] bênção com a palma PARA CIMA (a palma vertical lia como "oi")            // Paulo: a palma esquerda aberta (bênção), cotovelo baixo
// a CARTA nas duas mãos: aberta (cabos afastados) → fechada (cabos encostados), sempre cada mão do seu lado (regra 77)
const cartaPose = (ab, v = 490, du = 0) => { const w = lerp(18, 64, ab); return { ...ikRamo(-1, 300 - w + du, v, -1), ...ikRamo(1, 300 + w + du, v, 1) }; };   // [076 revisão] ab 0 = rolo fechado no meio do peito (cotovelos junto ao tronco); ab 1 = aberta para ler

// ——— ambientes ———
Object.assign(AMB, {
  // [076 revisão · regra 15] tabela de luminância por ambiente (média do quadro): terraço e praça 150–160, rio ~150, lembrança de Abraão = crepúsculo DOURADO ≥ 110
  lembranca: { top: '#7a70cc', hor: '#fcd08a', hs: '#fff4dc', hg: '#a8886a', hi: 4.1, kc: '#ffe0b0', ki: 2.5, luz: '#ffe6bc', fog: '#c89060', nuv: '#e0a080' },
  terraco: { top: '#5a9cea', hor: '#e8f4fa', hs: '#fff8f0', hg: '#b09a78', hi: 3.3, kc: '#fff4e0', ki: 2.7, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  praca: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#7a6a50', hi: 1.8, kc: '#fff0d8', ki: 1.5, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  tarde: { top: '#3a5aa0', hor: '#f4b070', hs: '#ffd8b0', hg: '#5a4a40', hi: 1.7, kc: '#ffb070', ki: 1.4, luz: '#fff0e0', fog: '#d89a70', nuv: '#ffc898' },
  anoitecer: { top: '#283a7a', hor: '#e8945a', hs: '#ffd0a8', hg: '#4a3a40', hi: 1.6, kc: '#ffa868', ki: 1.2, luz: '#fff0e0', fog: '#a87060', nuv: '#f0a080' },
});
// [regra 66] palavras-chave: nenhuma piscada a ±0,3 s delas
const KEYS = [0.92, 1.40, 4.48, 6.32, 6.64, 8.40, 10.35, 11.60, 12.75, 13.60, 15.36, 16.08, 16.80, 18.12, 20.56, 22.24, 22.84, 23.60, 24.20, 24.80, 25.36, 26.12, 26.48, 28.32,
  29.68, 30.84, 31.64, 32.64, 34.00, 34.96, 36.37, 37.44, 39.16, 39.68, 41.56, 42.16, 42.88, 43.44, 46.76, 48.48, 49.16, 50.36, 51.04, 52.12];
const pertoChave = t => KEYS.some(k => Math.abs(t - k) <= 0.32);
const TETO_VISTO = () => _fora;
// quem a frase cita entra no _foco (regra 52)
const CITA = [
  [0.08, 2.88, ['paulo']],        // "Paulo manda uma carta"
  [7.67, 8.30, ['paulo']],        // "e ele fala do batismo"
  [29.44, 31.52, ['paulo']],      // "ele insiste"
  [35.92, 37.10, ['paulo']],      // "e aí ele puxa a história"
  [38.67, 39.70, ['paulo']],      // "se você pertence" (Paulo diz)
  [42.16, 42.72, ['abraao']],     // "Abraão"
];
// [076 · continuidade] quando cada um termina de ser REVESTIDO (o manto de luz fica dali em diante); a criança já aparece revestida
const VESTIDO = { grego: 13.15, judeu: 24.15, escravo: 25.35, livre: 25.97, homem: 26.63, mulher: 27.03, crianca: -1 };
const SEED = { paulo: 1, judeu: 3, grego: 5, escravo: 7, livre: 9, homem: 11, mulher: 13, crianca: 15, abraao: 17 };
const vesteDe = (k, t) => VESTIDO[k] === undefined ? 0 : t >= VESTIDO[k] ? 1 : 0;
// SOLTO → B com o ramo FIXO de B (cotovelo para baixo) e ease-out cúbico (regras 4/48/82); copia os sinais de B (palmas/concha) depois da metade
function vaiPara(A, Bp, k) { k = clamp(k); if (k <= 0) return { ...A }; if (k >= 1) return { ...Bp }; const kk = sobeCubo(k), o = {};
  for (const sd of [-1, 1]) { const a = bracoPos(_angPad(A), sd).mao, b = bracoPos(_angPad(Bp), sd).mao; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { Object.assign(o, sd < 0 ? { armL: _angPad(A).armL, bendL: _angPad(A).bendL } : { armR: _angPad(A).armR, bendR: _angPad(A).bendR }); continue; }
    Object.assign(o, ikRamo(sd, lerp(a[0], b[0], kk), lerp(a[1], b[1], kk), ramoDe(_angPad(Bp), sd))); }
  const P = kk > 0.5 ? Bp : A; for (const f of ['palmas', 'concha']) if (P[f]) o[f] = P[f]; return o; }
let _close = false, _glowMed = [], _brAnt = null, _vestes = {}, _bencaos = [], _pares = [], _orbe = null, _toqueMuro = null, _agua = null, _vesAnt = null, _quadAnt = null;
let _aponta = null, _partida = null, _inteiros = [], _fora = false, _tenazSo = false;

function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  POEIRA.forEach(m => m.visible = false); GOTAS.forEach(m => m.visible = false); ESPUMAS.forEach(m => m.visible = false); _ei = 0; LUA.visible = false;
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  NUVENS.forEach(n => n.visible = true); _fora = false; _inteiros = []; _aberto = false;
  _vestes = {}; _bencaos = []; _pares = []; _glowMed = []; vinheta(false); _close = false; _orbe = null; _toqueMuro = null; _agua = null;
  CILS = []; _ci = 0; CIL_POOL.forEach(C => { C.set(0); C.setCorte(-99); }); CIL_G.set(0); CIL_G.setCorte(-99); POCAS.forEach(p => p.visible = false);
  MUROS.position.set(0, 0, 0); MUROS.visible = false;   // os muros só existem no plano 05 (antes da palavra eles dividem; depois afundaram)
  TIJ.forEach(b => { b.visible = true; b.position.set(b.position.x, b.userData.y0, b.userData.z0); b.rotation.set(0, 0, 0); b.scale.set(1, 1, 1); }); AREIA.forEach(a => { a.visible = false; a.scale.set(0.001, 0.001, 0.001); });
  ESTRELAS.forEach(s => s.visible = false); ORBE.visible = false; ORBE.position.set(0, -50, 0);
  aguaTx.offset.set(t * 0.02, t * 0.035);
  let L;
  ESC.crianca = 0.72;
  const P_ = (k, x, z, p = {}, luzc = L, y = 0) => pessoa(k, x, z, { e: 'calmo', blink: B(t, SEED[k]), look: 0, ...SOLTO_O, veste: vesteDe(k, t), avental: k === 'escravo' ? 1 - vesteDe(k, t) : 0, ...p }, luzc, y);
  const quente = (k) => mixc(L, '#ffd890', k);

  if (t < 2.90) {
    // ——— 01 · "Paulo manda uma carta pros gálatas, tipo assim:": no terraço, Paulo segura a CARTA aberta (em branco) nas duas mãos; em "gálatas" ele a ergue um pouco, para mandar ———
    _cena = '01 paulo carta'; _foco = ['paulo']; _alt = 0.40; _fora = true;
    L = ambiente(AMB.terraco);
    const al = [BX, 1.28, 0];
    camMove(t, 0, 2.90, pos(al, -12, 3.3, 0.06), pos(al, -9, 3.05, 0.06), al, al, 34);
    const ergue = ease(t, 1.40, 1.95);
    P_('paulo', BX, 0, { e: 'alegre', look: lerp(-0.2, 0.35, ergue), ...{ ...ikRamo(-1, 236, lerp(560, 538, ergue), -1), ...ikRamo(1, 364, lerp(560, 538, ergue), 1) }, carta: 'rolo' });   // [revisão 2] o rolo FECHADO na horizontal, oferecido para a frente
  } else if (t < 7.62) {
    // ——— 02 · "vocês tão lembrando que pela fé em Jesus geral vira filho de Deus, né?": a carta chegou; o grego a lê para os outros (todos de origens diferentes);
    //      em "filho de Deus" a luz do Pai desce de fora do quadro, atrás do grupo (no vão do meio), e todos erguem o rosto, alegres ———
    _cena = '02 galatas'; _foco = ['grego', 'mulher', 'judeu', 'homem']; _alt = 0.25; _fora = true;
    L = ambiente(AMB.praca);
    camMove(t, 2.90, 7.62, pos([0, 1.15, 0], 0, 8.4, 2.4), pos([0, 1.15, 0], 0, 8.1, 2.3), [0, 1.15, 0], [0, 1.15, 0], 38);   // [revisão · regra 76] mais alta: as cabeças de trás aparecem acima das da frente
    const lz = ease(t, 5.75, 6.32), yf = lerp(9, 0.0, sm(clamp((t - 5.75) / 0.85)));
    CIL_G.G.position.set(0, 7, -1.9); CIL_G.set(lz > 0 ? 1 : 0); CIL_G.setCorte(yf); CILS.push(CIL_G);
    if (lz > 0 && yf > 0.1) glowT('q', 0, yf + 0.05, -1.9, 0.7, 0.85, 0.7);
    { const pc = POCAS[6]; pc.visible = yf < 0.4; pc.position.set(0, 0.016, -0.7); pc.scale.set(2.0, 1.5, 1); pc.material.opacity = 0.55 * clamp((0.4 - yf) / 0.4); }
    const er = ease(t, 6.25, 6.62), tr = troca(t, 5.85, 'calmo', 'alegre');
    P_('grego', 0.43, 0.35, { ...tr, look: lerp(0, 0.1, er), ergue: er, ...cartaPose(1, 500), carta: true });
    P_('mulher', -0.43, 0.35, { ...troca(t, 5.85, 'calmo', 'alegre'), look: lerp(0.55, 0, er), ergue: er });
    P_('judeu', -1.16, -0.6, { ...troca(t, 5.85, 'calmo', 'alegre'), look: lerp(0.65, 0, er), ergue: er });
    P_('homem', 1.16, -0.6, { ...troca(t, 5.85, 'calmo', 'alegre'), look: lerp(-0.65, 0, er), ergue: er });
  } else if (t < 11.04) {
    // ——— 03 · "e ele fala do batismo como um negócio muito doido,": no rio, Paulo batiza o grego: a mão de Paulo nas COSTAS dele, ele se inclina para trás na água
    //      (os olhos SEMPRE acima da água, regra 18) e sobe; em "muito doido" abre as mãos, alegre, com respingos ———
    _cena = '03 batismo'; _foco = ['paulo', 'grego']; _alt = 0.25; _fora = true;
    L = ambiente(AMB.dia);
    // [076 revisão 2] o grego se inclina 25° para TRÁS, AFASTANDO-SE de Paulo (para a direita), o rosto para cima, e desce até a água chegar ao queixo;
    //   Paulo, na frente e ao lado, acompanha inclinando-se 15° e segura as COSTAS dele (mão à vista, abaixo do ombro); a outra mão de Paulo em bênção,
    //   palma para cima na altura do ombro, cotovelo abaixo. As cabeças ficam a ≥ 25% da largura (regra 95)
    const al = [RX + 0.16, 0.5, 0.05];
    camMove(t, 7.62, 11.04, pos(al, -6, 6.45, 0.5), pos(al, -5, 6.35, 0.5), al, al, 38);
    const imm = TESTE === 'semMergulho' ? 0 : ease(t, 8.45, 8.95) * (1 - ease(t, 9.25, 9.7)), gy = FUNDO_Y - 0.38 * imm, PXb = RX - 0.42, GXb = RX + 0.26, PZ = 0.18, GZ = 0.0, PY = FUNDO_Y, PL = 22 * imm;
    poe('grego', GXb, GZ, gy); _pose.grego = { lean: 25 * imm, aj: 0, sd: 0, bob: 0 };
    const costas = TESTE === 'pescoco' ? poseCartao('grego', 300, 420) : poseCartao('grego', 205, 432);   // [regra 18] as costas, logo abaixo do ombro do lado de Paulo (giram com a inclinação)
    poe('paulo', PXb, PZ, PY); _pose.paulo = { lean: PL, aj: 0, sd: 0, bob: 0 };
    const [cu, cv] = uvPose('paulo', costas), mao = ikRamo(1, cu, cv, -1);
    const pa = misturaPose(SOLTO_O, { ...SOLTO_O, ...mao }, devagarW(ease(t, 7.7, 8.2))), be = vaiPara(SOLTO_O, BENCAO_E, lin(t, 7.8, 0.22));
    P_('paulo', PXb, PZ, { e: t < 9.9 ? 'calmo' : 'alegre', look: 0.45, lean: PL, ...pa, ...(t > 8.2 ? mao : {}), armL: be.armL, bendL: be.bendL, concha: t > 7.9 ? 'e' : null }, L, PY);
    const nopeito = vaiPara(SOLTO_O, MAOS_PEITO, lin(t, 8.1, 0.3)), alegra = vaiPara(MAOS_PEITO, ALEG, lin(t, 9.75, 0.3));
    P_('grego', GXb, GZ, { e: t < 8.5 ? 'calmo' : t < 9.45 ? 'serenoN' : 'alegre', blink: false, look: 0, lean: 25 * imm, ergue: 1.2 * imm, ...(t < 9.75 ? nopeito : alegra) }, L, gy);
    _toques.push(['paulo', 'grego']); _pares = [['paulo', 'grego']];
    _agua = { k: 'grego', y: AGUA_Y, quem: 'paulo', side: 1, P: costas, desde: 8.2, desce: imm, fundo: [8.95, 9.25] };
    espuma(PXb, PZ, t); espuma(GXb + 0.35 * imm, GZ, t, 1 + 0.5 * imm);
    for (let i = 0; i < GOTAS.length; i++) { const t0 = 9.4 + rnd(i) * 0.25, dt = t - t0; if (dt <= 0 || dt > 0.9) continue; const s = i % 3 ? 1 : -1, x = GXb + s * (s > 0 ? 0.42 + rnd(i * 3) * 0.3 : 0.3 + rnd(i * 3) * 0.1), vy = s > 0 ? 2.0 + rnd(i * 7) * 1.4 : 1.0 + rnd(i * 7) * 0.5, y = AGUA_Y + vy * dt - 4.9 * dt * dt;
      if (y < AGUA_Y) continue; const m = GOTAS[i]; m.visible = true; m.position.set(x + s * dt * (s > 0 ? 0.4 : 0.1), y, s > 0 ? GZ + 0.05 + rnd(i * 5) * 0.2 : GZ - 0.15); _parts.push(['gota', m]); }   // do lado de Paulo os respingos ficam baixos e atrás (longe do rosto dele)
  } else if (t < 14.40) {
    // ——— 04 · "porque quem entra nessa se 'reveste' de Cristo,": TÍTULO (≥ 40%). Ainda no rio, a luz DESCE de fora do quadro atrás dele e, quando chega aos ombros,
    //      o MANTO DE LUZ nasce nos ombros e desce até o peito (sem salto: regras 16/32/47); ele olha, surpreso, e sorri ———
    _cena = '04 reveste'; _foco = ['grego']; _alt = 0.40; _fora = true;
    L = ambiente(AMB.dia);
    const al = [RX + 0.42, 0.62, 0];
    camMove(t, 11.04, 14.40, pos(al, 16, 3.0, 0.95), pos(al, 14, 2.85, 0.9), [al[0], 0.75, al[2]], [al[0], 0.75, al[2]], 36);
    poe('grego', RX + 0.42, 0, FUNDO_Y);
    const ve = luzDesce('grego', 1, 12.80, t, { ySolo: AGUA_Y + 0.02 });
    P_('grego', RX + 0.42, 0, { ...(t < 12.2 ? troca(t, 12.2, 'alegre', 'surprised') : troca(t, 13.18, 'surprised', 'alegre')), ...vaiPara(SOLTO_O, ALEG, 1 - Math.pow(lin(t, 11.2, 0.3), 3)),   /* a mão desce e passa RÁPIDO pela faixa do quadril (regras 4/82) */ look: 0.1, veste: TESTE === 'vesteSemLuz' ? ease(t, 12.0, 12.4) : ve }, quente(0.25 * ve), FUNDO_Y);
    espuma(RX + 0.42, 0, t);
  } else if (t < 17.64) {
    // ——— 04b · "como se fosse uma nova identidade colada na pele.": outro ângulo, mais perto; a mão esquerda vai ao peito, SOBRE o manto (colado); a luz continua no MESMO lugar ———
    _cena = '04b colada'; _foco = ['grego']; _alt = 0.40; _fora = true; _close = true;
    L = ambiente(AMB.dia);
    const al = [RX + 0.42, 0.66, 0];
    camMove(t, 14.40, 17.64, pos(al, -12, 1.95, 0.45), pos(al, -10, 1.85, 0.42), [al[0], 0.66, al[2]], [al[0], 0.66, al[2]], 36);   // [076 revisão · regra 78] close de peito, ≥ 1,4× o plano 04
    poe('grego', RX + 0.42, 0, FUNDO_Y);
    luzDesce('grego', 1, 12.80, t, { ySolo: AGUA_Y + 0.02 });
    const pe = peito(ease(t, 15.0, 15.45));
    P_('grego', RX + 0.42, 0, { e: 'alegre', look: 0, ...pe, veste: 1 }, quente(0.25), FUNDO_Y);
    espuma(RX + 0.42, 0, t);
  } else if (t < 23.56) {
    // ——— 05 · "e o mais chocante é que, a partir daí, aquelas divisões que mandavam em tudo perdem a força:": a praça dividida por MUROS (cada par separado);
    //      em "perdem a força" os muros tremem, racham e AFUNDAM no chão, com poeira; todos se espantam ———
    const perto = t < 22.0;   // [076 revisão] "divisões que mandavam": perto de um par (o servo e o rico, o muro entre eles); o plano geral só em 22,0
    _cena = perto ? '05a muro par' : '05b muros'; _foco = perto ? ['escravo', 'livre'] : []; _alt = perto ? 0.25 : 0; _fora = true; MUROS.visible = true; if (perto) _pares = [['escravo', 'livre']];
    L = ambiente(AMB.praca);
    if (perto) camMove(t, 17.64, 22.0, [0.7, 2.4, 9.95], [0.65, 2.3, 9.8], [0.1, 1.05, 0.4], [0.1, 1.05, 0.4], 38);
    else camMove(t, 22.0, 23.56, [0.5, 5.8, 8.0], [0.5, 5.65, 7.75], [0.15, 0.45, -1.7], [0.15, 0.45, -1.7], 44);   // (x deslocado: nenhuma aresta de prédio sobre as cabeças)
    const treme = ease(t, 22.2, 22.3) * (1 - ease(t, 22.9, 23.1)), afunda = TESTE === 'murosParados' ? 0 : ease(t, 22.42, 23.3);
    MUROS.position.set(0.025 * treme * Math.sin(t * 40), -1.6 * afunda, 0);
    POEIRA.forEach((m, i) => { const t0 = 22.45 + rnd(i * 7) * 0.5, dt = t - t0; if (dt <= 0 || dt > 1.0) return; const zz = -4.5 + rnd(i * 3) * 5.8, onMid = i % 3 !== 0;
      m.visible = true; m.position.set(onMid ? (rnd(i) - 0.5) * 0.5 : (rnd(i * 5) - 0.5) * 4.6, 0.05 + dt * (0.6 + rnd(i) * 0.5), onMid ? zz : (i % 2 ? -0.6 : -2.85)); m.rotation.set(dt * 4, dt * 3, 0); m.scale.setScalar(1 - dt * 0.6); });
    const sp = ease(t, 22.3, 22.5), tr = T0 => troca(t, 21.70, 'sad', 'surprised');
    [['escravo', -1.1, 0, 0.6], ['livre', 1.1, 0, -0.6], ['judeu', -1.1, 1, 0.6], ['grego', 1.1, 1, -0.6], ['homem', -1.1, 2, 0.6], ['mulher', 1.1, 2, -0.6]].filter(([, , r]) => !perto || r === 0).forEach(([k, x, r, lk]) =>   // [revisão 2] no 05a só o par da frente (as fileiras de trás davam meios rostos empilhados)
      P_(k, x, MURO_Z[r], { ...tr(), look: lk, }));
    const topo = V3(0, 1.1 + MUROS.position.y, -1.55);
    _transf = { nome: 'muros', objs: [MUROS], P0: V3(0, 1.1, -1.55), P: topo, naPalavra: t >= 22.6 && t < 23.2, fim: t > 23.4 };
  } else if (t < 24.72) {
    // ——— 06a · "judeu e grego,": a luz desce sobre o judeu e ele recebe o MESMO manto que o grego já tem; em "grego" o grego mostra com a palma para cima ———
    _cena = '06a judeu grego'; _foco = ['judeu', 'grego']; _alt = 0.25; _fora = true; _pares = [['judeu', 'grego']];
    L = ambiente(AMB.praca);
    const al = [-3.0, 1.15, 0];
    camMove(t, 23.56, 24.72, pos(al, -8, 6.9, 0.35), pos(al, -7, 6.75, 0.35), al, al, 38);
    poe('judeu', -3.55, 0); poe('grego', -2.45, 0);
    const ve = luzDesce('judeu', -1, 23.80, t, { outro: 'grego' });
    P_('judeu', -3.55, 0, { e: 'alegre', look: 0.1, veste: ve });
    P_('grego', -2.45, 0, { e: 'alegre', look: -0.5, ...vaiPara(SOLTO_O, TU_E, lin(t, 23.95, 0.4)) });
  } else if (t < 26.08) {
    // ——— 06b · "escravo e livre,": o avental do servo ENROLA para cima enquanto o manto desce sobre ele; depois o mesmo manto sobre o homem livre (rico) ———
    _cena = '06b escravo livre'; _foco = ['escravo', 'livre']; _alt = 0.25; _fora = true; _pares = [['escravo', 'livre']];
    L = ambiente(AMB.praca);
    const al = [3.0, 1.15, 0];
    camMove(t, 24.72, 26.08, pos(al, 30, 8.0, 0.9), pos(al, 28, 7.8, 0.9), al, al, 38);   // [revisão · regra 78] outro lado e outra distância que o 06a/06c
    poe('escravo', 2.45, 0); poe('livre', 3.55, 0);
    const v1 = luzDesce('escravo', -1, 25.00, t, { outro: 'livre' }), v2 = luzDesce('livre', 1, 25.62, t, { outro: 'escravo' });
    P_('escravo', 2.45, 0, { e: 'alegre', look: 0.2, veste: v1, avental: 1 - (TESTE === 'vesteSalta' ? (t > 25.1 ? 1 : 0) : sm(clamp((t - 25.0) / 0.38))) });
    P_('livre', 3.55, 0, { e: 'alegre', look: -0.3, veste: v2 });
  } else if (t < 27.40) {
    // ——— 06c · "homem e mulher…": a luz desce sobre o homem e depois sobre a mulher: o MESMO manto nos dois (cabeças bem afastadas, regras 37/95) ———
    _cena = '06c homem mulher'; _foco = ['homem', 'mulher']; _alt = 0.25; _fora = true; _pares = [['homem', 'mulher']];
    L = ambiente(AMB.praca);
    const al = [0, 1.15, 3.0];
    camMove(t, 26.08, 27.40, pos(al, -20, 6.6, 1.1), pos(al, -19, 6.45, 1.05), al, al, 38);
    const dx = TESTE === 'cabecas' ? 0.2 : 0.55;
    poe('homem', -dx, 3.0); poe('mulher', dx, 3.0);
    const v1 = luzDesce('homem', -1, 26.28, t, { outro: 'mulher' }), v2 = luzDesce('mulher', 1, 26.68, t, { outro: 'homem' });
    P_('homem', -dx, 3.0, { ...troca(t, 26.92, 'surprised', 'alegre'), look: 0.2, veste: v1 });
    P_('mulher', dx, 3.0, { ...troca(t, 27.10, 'surprised', 'alegre'), look: -0.2, veste: v2 });
  } else if (t < 29.40) {
    // ——— 06d · "já não é isso que define ninguém.": os seis juntos, todos com o mesmo manto, câmera alta (as fileiras não se tapam); em "define" o servo e o rico
    //      dão de ombros, palmas para cima ———
    _cena = '06d ninguem'; _foco = ['judeu', 'homem', 'mulher', 'livre', 'escravo', 'grego']; _alt = 0.25; _fora = true; _aberto = true;
    L = ambiente(AMB.praca);
    const al = [0, 1.0, 0];
    camMove(t, 27.40, 29.40, pos(al, -12, 5.75, 4.5), pos(al, -11, 5.65, 4.45), [-0.08, 1.15, 0], [-0.08, 1.15, 0], 38);
    const sh = lin(t, 28.05, 0.36);   // as palmas sobem rápido (a mão passa pelo quadril em < 0,1 s) e ficam até o corte
    const dd = conchaDe(SOLTO_O, sh);   // [revisão] palmas para CIMA à frente do peito (v 500), cotovelos para baixo, pela fila da FRENTE
    GRUPO(t, false, { escravo: { look: 0.4, ...dd }, grego: { look: -0.4, ...dd } }, P_);
  } else if (t < 31.60) {
    // ——— 07a · "ele insiste: em Cristo,": Paulo no terraço, fala com a mão estendida, palma para cima (regra 75) ———
    _cena = '07a paulo insiste'; _foco = ['paulo']; _alt = 0.40; _fora = true;
    L = ambiente(AMB.terraco);
    const al = [BX, 1.3, 0];
    camMove(t, 29.40, 31.60, pos(al, 14, 3.1, 0.05), pos(al, 12, 2.9, 0.05), al, al, 34);
    P_('paulo', BX, 0, { e: fala(t, 29.44, 31.52, 'falaCalmo', 'calmo'), look: 0.35, ...vaiPara(SOLTO_O, TU_D, lin(t, 29.5, 0.4)) });
  } else if (t < 35.80) {
    // ——— 07b · "todo mundo vira um só, tipo uma mesma família no mesmo corpo.": o grupo com uma criança no meio; em "um só" as mãos se dão (o servo e o grego com a criança);
    //      em "família" uma luz quente acende ATRÁS de todos; em "corpo" todos sorriem ———
    _cena = '07b familia'; _foco = ['judeu', 'homem', 'mulher', 'livre', 'escravo', 'grego']; _alt = 0.25; _fora = true; _aberto = true;   // [revisão] (a criança, escala 0,72, não é citada: fica fora da conta de altura; a FATIA vale para ela)
    L = ambiente(AMB.praca);
    const al = [0, 0.95, 0.1];
    camMove(t, 31.60, 35.80, pos(al, 14, 5.95, 4.5), pos(al, 13, 5.85, 4.45), [0.08, 1.1, 0.1], [0.08, 1.1, 0.1], 38);
    GRUPO(t, true, {}, P_);
    // [076 revisão · regra 42] (o brilho quente atrás do grupo saiu: sobre o chão claro ele somava só +20; em "família" todos se voltam para a criança no meio)
  } else if (t < 37.10) {
    // ——— 08a · "e aí ele puxa a história lá de trás e diz:": Paulo, de outro ângulo, olha para trás e abre a mão para o lado, palma para cima ———
    _cena = '08a paulo puxa'; _foco = ['paulo']; _alt = 0.40; _fora = true;
    L = ambiente(AMB.terraco);
    const al = [BX, 1.3, 0];
    camMove(t, 35.80, 37.10, pos(al, -18, 3.0, 0.05), pos(al, -16, 2.85, 0.05), al, al, 34);
    P_('paulo', BX, 0, { e: 'calmo', look: lerp(0.2, -0.7, ease(t, 36.2, 36.6)), ...vaiPara(SOLTO_O, TU_E, lin(t, 36.25, 0.4)) });
  } else if (t < 38.66) {
    // ——— 08b · (lembrança, em dourado) Abraão, de noite, diante da tenda, ergue o rosto para o céu cheio de estrelas (a promessa) ———
    _cena = '08b abraao'; _foco = ['abraao']; _alt = 0.25; _fora = true;
    L = ambiente(AMB.lembranca); NUVENS.forEach(n => n.visible = false);
    camMove(t, 37.10, 38.66, [AX + 0.15, 0.9, 3.0], [AX + 0.15, 0.9, 2.8], [AX - 0.1, 1.75, -3], [AX - 0.1, 1.75, -3], 42); vinheta(true);
    estrelas(t, 0);
    P_('abraao', AX, 0, { e: 'calmo', look: 0, ergue: 1.5 * ease(t, 37.3, 37.75), cajado: true, ...SOLTO_O }, '#fff0d8');   // [revisão] ergue o rosto de verdade (os traços sobem 39 px)
  } else if (t < 39.72) {
    // ——— 09a0 · [revisão · regra 59] "se você pertence a Cristo,": VOLTA a quem conta: Paulo, fora da lembrança, estende a mão com a palma para cima ("você") ———
    _cena = '09a0 paulo voce'; _foco = ['paulo']; _alt = 0.40; _fora = true;
    L = ambiente(AMB.terraco);
    const al = [BX, 1.3, 0];
    camMove(t, 38.66, 39.72, pos(al, -6, 3.1, 0.05), pos(al, -5, 2.95, 0.05), al, al, 34);
    P_('paulo', BX, 0, { e: fala(t, 38.70, 39.70, 'falaCalmo', 'calmo'), look: 0.25, ...vaiPara(SOLTO_O, TU_D, lin(t, 38.75, 0.35)) });
  } else if (t < 41.50) {
    // ——— 09a · "então você também": o grego (de volta ao presente) põe a mão no peito, sobre o manto; em "também" ergue o rosto ———
    _cena = '09a pertence'; _foco = ['grego']; _alt = 0.40; _fora = true;
    L = ambiente(AMB.praca);
    const al = [1.8, 1.36, 2.6];
    camMove(t, 39.72, 41.50, pos(al, 8, 3.0, 0.05), pos(al, 7, 2.85, 0.05), al, al, 34);
    P_('grego', 1.8, 2.6, { e: 'alegre', look: 0, ergue: ease(t, 40.7, 41.1), ...peito(ease(t, 39.78, 40.18)) });
  } else if (t < 42.86) {
    // ——— 09b · "é descendência de Abraão,": (lembrança) as estrelas se MULTIPLICAM no céu de Abraão; ele abre a mão para elas ———
    _cena = '09b estrelas'; _foco = ['abraao']; _alt = 0.25; _fora = true;
    L = ambiente(AMB.lembranca); NUVENS.forEach(n => n.visible = false);
    camMove(t, 41.50, 42.86, [AX - 0.6, 0.85, 3.6], [AX - 0.55, 0.85, 3.45], [AX + 0.1, 2.0, -3], [AX + 0.1, 2.0, -3], 42); vinheta(true);
    estrelas(t, ease(t, 41.55, 42.45));
    P_('abraao', AX, 0, { e: 'alegre', look: 0, ergue: 1.5, cajado: true, ...vaiPara(SOLTO_O, { ...SOLTO_O, ...ikFora(1, 505, 570), concha: 'd' }, lin(t, 41.6, 0.4)) }, '#fff0d8');
  } else if (t < 44.52) {
    // ——— 09c · "herdeiro da promessa.": TÍTULO (≥ 40%). Ao anoitecer, a luz do Pai desce atrás da criança e traz uma GOTA DE LUZ que pousa nas mãos dela, em concha
    //      (sem tocar o rosto: regra 31; chega na palavra: regra 32) ———
    _cena = '09c herdeiro'; _foco = ['crianca']; _alt = 0.40; _fora = true;
    L = ambiente(AMB.anoitecer);
    const al = [-1.6, 0.86, 2.4];
    camMove(t, 42.86, 44.52, pos(al, 6, 2.7, -0.05), pos(al, 5, 2.58, -0.05), al, al, 34);
    poe('crianca', -1.6, 2.4);
    luzDesce('crianca', 1, 43.40, t, { chegaVeste: false, dur: 0.6, alto: 0.9 });
    const cj = { ...conchaDe(SOLTO_O, lin(t, 42.92, 0.36), CONCHA_J), segura: t > 43.1 };   // [revisão 2] conchas juntas (a gota cai DENTRO das palmas)
    P_('crianca', -1.6, 2.4, { ...troca(t, 44.06, 'surprised', 'alegre'), look: 0, ...cj }, quente(0.3 * ease(t, 43.0, 43.6)));
    // [076 revisão] a gota: desce pela FRENTE e por FORA da silhueta (0,42 m ao lado, 0,2 m à frente do cartão), até abaixo das mãos, e entra reto até a concha;
    //   velocidade constante ≤ 1 m/s (regra 47: ≤ 5% da largura por quadro); nunca cruza a borda do ombro nem passa pelo rosto
    const po = _pose.crianca, [a, b] = [bracoPos(po.arms, -1).mao, bracoPos(po.arms, 1).mao];
    const M = frente(poseCartao('crianca', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 16), 0.06), ombro = poseCartao('crianca', 300, 455).y;
    const fora = frente(cards.crianca.m.position.clone().addScaledVector(camR(), 0.28), 0.2), yTop = ombro + 0.36, yBaixo = M.y - 0.12;
    let Pq; if (t < 43.47) { const k = clamp((t - 42.6) / 0.87); Pq = V3(fora.x, lerp(yTop, yBaixo, k), fora.z); }
    else { const k = clamp((t - 43.47) / 0.45); Pq = V3(fora.x, yBaixo, fora.z).lerp(M, k); }
    if (TESTE === 'orbeLonge' && t > 44.0) Pq = M.clone().add(V3(0.25, 0, 0));
    ORBE.visible = true; ORBE.position.copy(Pq); ORBE.quaternion.copy(cam.quaternion); _parts.push(['orbe', ORBE]);
    _orbe = { k: 'crianca', palavra: 43.97 }; _dar = { nome: 'orbe', obj: ORBE, destino: M, palavra: 43.97, desde: 42.86, recebe: 'crianca', alt: () => altObj(ORBE) };
    _obj = ['gota de luz', [ORBE]]; _objMin = 0; _inteiros = [['gota de luz', [ORBE]]];
  } else {
    // ——— 10 · "no fim, fica aquela sensação de que o que separava as pessoas era mais frágil do que parecia, e que pertencer muda tudo por dentro.":
    //      [076 revisão · regra 78] UM plano só (antes 10 + 11, jump cut em 50,04). Ao entardecer, o judeu e o grego dos dois lados de um MURO na altura do peito
    //      (câmera mais alta: os dois inteiros acima dele); o grego encosta a palma e, em "frágil", os tijolos se desfazem em montinhos de areia; os dois se espantam e sorriem;
    //      a câmera passa, num movimento contínuo, para o plano a dois de frente; em "por dentro" a luz quente acende ATRÁS do peito de cada um ———
    _cena = '10 muro fragil'; _foco = ['judeu', 'grego']; _alt = 0.25; _fora = true; _pares = [['judeu', 'grego']];
    L = ambiente(AMB.tarde);
    const al = [MF[0] - 0.06, 1.0, 0.05], al2 = [MF[0] - 0.06, 1.1, 0.05], c1 = pos(al, 30, 6.0, 1.0), c2 = pos(al, 26, 5.7, 0.95);
    if (t < 49.9) camMove(t, 44.52, 49.9, c1, c2, al, al, 38); else camMove(t, 49.9, DUR, c2, pos(al2, 3, 6.9, 0.3), al, al2, 38, 35);
    const JX = MF[0] - 0.72, GX = MF[0] + 0.6;
    poe('judeu', JX, -0.1); poe('grego', GX, 0.15);
    const C = V3(MF[0] + 0.155, 0.70, 0.22), [cu, cv] = uvVis('grego', C);
    const encosta = TESTE === 'muroLonge' ? 0 : lin(t, 47.75, 0.45), solta = lin(t, 48.9, 0.4);
    const toque = { ...SOLTO_O, ...ikRamo(-1, cu, cv, ramoDe({ ...SOLTO_O, ...ikFora(-1, cu, cv) }, -1)), palmas: 'e' };
    const pk = ease(t, 50.25, 50.7), gk = ease(t, 51.9, 52.5);
    const gb = t >= 50.2 ? peitoD(pk) : solta > 0 ? vaiPara(SOLTO_O, toque, 1 - solta) : vaiPara(SOLTO_O, toque, encosta);   // a volta pelo MESMO ramo do cotovelo (regra 48); depois a mão direita ao peito
    P_('grego', GX, 0.15, { ...troca(t, 49.62, t < 48.55 ? 'calmo' : 'surprised', 'alegre'), look: lerp(-0.5, -0.3, pk), ...gb });
    P_('judeu', JX, -0.1, { ...troca(t, 49.62, t < 48.55 ? 'sad' : 'surprised', 'alegre'), look: lerp(0.5, 0.3, pk), ...peito(pk) });
    if (t > 48.0 && t < 48.62) _toqueMuro = { k: 'grego', side: -1, P: C };
    muroFragil(t, 48.48, C);
    const alto = TIJ.reduce((m, b) => b.visible && b.position.y > m.y ? b.position : m, V3(0, -1, 0));
    if (t < 49.9) _transf = { nome: 'muro frágil', objs: TIJ, P0: V3(MF[0], 0.84, 0), P: alto.y > 0 ? alto.clone() : V3(MF[0], 0, 0), naPalavra: t >= 48.5 && t < 48.9, fim: t > 49.7 };
    if (gk > 0) { for (const k of ['judeu', 'grego']) { glowPeito(k, (TESTE === 'glowFraco' ? 0.12 : 1.0) * gk, 1.05, 560); if (gk > 0.95) _glowMed.push({ k: k + ' (por dentro)', P: poseCartao(k, k === 'judeu' ? 108 : 492, 600) }); } }   // [revisão · regra 42] ≥ +40 sobre o fundo
  }

  if (TESTE) testeQuebra(TESTE, t);
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) { for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false); for (const C of [...CIL_POOL, CIL_G]) C.G.visible = false; }
  R.render(scene, cam);
}
// o grupo (planos 06d e 07b): duas fileiras; com câmera alta as cabeças de trás aparecem entre e acima das da frente. com = a criança no meio, de mãos dadas
function GRUPO(t, com, extra, P_) {
  const pos0 = { judeu: [-0.9, -0.55], homem: [-0.3, -0.55], mulher: [0.3, -0.55], livre: [0.9, -0.55], escravo: [-0.62, 0.45], grego: [0.62, 0.45], crianca: [0, 0.62] };
  const ks = com ? Object.keys(pos0) : Object.keys(pos0).filter(k => k !== 'crianca');
  for (const k of ks) poe(k, ...pos0[k]);
  const p = {};
  if (com) { const jk = lin(t, 32.15, 0.45);   // "um só": as mãos se dão (o ponto de encontro fica entre os dois, à frente)
    const ML = V3(-0.34, 0.6, 0.56), MR = V3(0.34, 0.6, 0.56);
    const alvo = (k, side, M) => { const [u, v] = uvVis(k, M); return { ...SOLTO_O, ...ikRamo(side, u, v, side) }; };
    const E = alvo('escravo', 1, ML), G = alvo('grego', -1, MR), C = { ...alvo('crianca', -1, ML), ...(() => { const q = alvo('crianca', 1, MR); return { armR: q.armR, bendR: q.bendR }; })() };
    p.escravo = vaiPara(SOLTO_O, E, jk); p.grego = vaiPara(SOLTO_O, G, jk); p.crianca = vaiPara(SOLTO_O, C, jk); }
  const sorri = com ? ease(t, 34.5, 34.9) : 1;
  const look = { judeu: 0.3, homem: 0.2, mulher: -0.2, livre: -0.3, escravo: 0.35, grego: -0.35, crianca: 0 };
  const vf = com ? ease(t, 33.6, 34.0) : 0, paraCrianca = { judeu: 0.55, homem: 0.6, mulher: -0.6, livre: -0.55, escravo: 0.65, grego: -0.65, crianca: 0 };
  for (const k of ks) P_(k, ...pos0[k], { e: com && t < 33.4 ? 'calmo' : 'alegre', blink: B(t, SEED[k]), look: lerp(look[k], paraCrianca[k], vf), ...(p[k] || {}), ...(extra[k] || {}) });
}
// estrelas do céu de Abraão: as primeiras sempre; as "novas" (descendência) nascem por ESCALA, uma a uma (k 0..1)
function estrelas(t, k) { for (const s of ESTRELAS) { const u = s.userData; let e = 1; if (u.nova) e = sm(clamp((k - u.ord * 0.75) / 0.25)); if (e <= 0.01) continue;
  s.visible = true; s.quaternion.copy(cam.quaternion); const tw = 1 + 0.15 * Math.sin(t * 3 + u.ord * 20); s.scale.setScalar(u.s * e * tw); } }
// o muro frágil se desfaz: cada tijolo começa a cair quando a "onda" do toque chega nele (de C para fora), cai reto e vira um montinho de areia
function muroFragil(t, t0, C) {
  TIJ.forEach((b, n) => { const u = b.userData, d = Math.hypot(u.y0 - C.y, u.z0 - C.z), ts = t0 + d * 0.42, dt = t - ts; if (dt <= 0) return;
    const y = u.y0 - 4.9 * dt * dt, chao = 0.08;
    if (y > chao) { b.position.y = y; b.rotation.set(dt * 2.2 * (n % 2 ? 1 : -1), 0, dt * 1.5); }
    else { const tc = Math.sqrt((u.y0 - chao) / 4.9), q = clamp((dt - tc) / 0.25); b.position.y = chao; b.scale.set(1 - q, Math.max(0.05, 1 - q), 1 - q); b.visible = q < 0.98; const a = AREIA[n]; a.visible = true; const z = Math.max(0.001, q); a.scale.set(z * a.userData.sx, z * a.userData.k, z * a.userData.sz); }
    if (dt < 0.6) { const m = POEIRA[n % POEIRA.length]; m.visible = true; m.position.set(b.position.x + 0.15 * Math.sin(n), b.position.y + dt * 0.4, u.z0); m.scale.setScalar(0.7 * (1 - dt)); } });
}


// casos que PRECISAM falhar, um por regra da AUDIT (node scratchpad/076/audit-teste.mjs historias/076-galatas3 <teste> <a> <b>)
function testeQuebra(T, t) {
  if (T === 'altZero' && _cena.startsWith('07b')) _alt = 0;
  if (T === 'corteBrilho' && _cena.startsWith('09b')) { hemi.intensity *= 0.25; key.intensity *= 0.25; skyMat.uniforms.top.value.multiplyScalar(0.3); skyMat.uniforms.hor.value.multiplyScalar(0.3); }
  if (T === 'aresta' && _cena.startsWith('06a')) { const P = topoCartao('judeu'), d = P.clone().sub(cam.position); d.y = 0; d.normalize(); const E = P.clone().addScaledVector(d, 2.5); ARESTAS.length = ARESTAS.length - (window._arestaT || 0); ARESTAS.push([E.x, E.z, 0, 6]); window._arestaT = 1; }   // uma aresta logo atrás da cabeça, na linha da câmera
  if (T === 'boca' && _cena.startsWith('02')) { poe('homem', 0.5, -0.6); pessoa('homem', 0.5, -0.6, { e: 'calmo', ...SOLTO_O }, '#ffffff'); poe('mulher', -0.15, 0.9); pessoa('mulher', -0.15, 0.9, { e: 'calmo', ...SOLTO_O }, '#ffffff'); }
  if (T === 'chaoMorto' && _cena.startsWith('02')) { PRACA_CHAO.material.map = null; PRACA_CHAO.material.color.set('#d8c49a'); PRACA_CHAO.material.needsUpdate = true; camAt([0, 3.6, 5.6], [0, 0.0, 2.2], 38); }
  if (T === 'cortado' && _cena.startsWith('01')) cards.paulo.m.position.x -= 1.2;
  if (T === 'citado' && _cena.startsWith('01')) _foco = [];
  if (T === 'fatia' && _cena.startsWith('04 ')) { poe('paulo', RX - 0.05, 0.14, FUNDO_Y); pessoa('paulo', RX - 0.05, 0.14, { e: 'calmo', ...SOLTO_O }, '#ffffff', FUNDO_Y); }
  if (T === 'cabecaFora' && _cena.startsWith('06d')) camAt([cam.position.x, 0.6, cam.position.z - 3.5], [_alvo.x, 1.6, _alvo.z], cam.fov);
  if (T === 'ceuFaixa' && _cena.startsWith('02')) { skyMat.uniforms.hor.value.setRGB(0.42, 0.42, 0.43); skyMat.uniforms.top.value.setRGB(0.40, 0.40, 0.41); }
  if (T === 'cotoveloVira' && _cena.startsWith('07a') && t > 30.5 && _pose.paulo) { const Pp = _pose.paulo.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'antebracoX' && _cena.startsWith('09c') && _pose.crianca && t > 43.4) Object.assign(_pose.crianca.arms, ikRamo(-1, 330, 500, -1), ikRamo(1, 270, 500, 1));
  if (T === 'darSalta' && _cena.startsWith('09c') && t > 43.3) { ORBE.position.x += 0.4 * Math.sin(t * 40); }
  if (T === 'colunaBorda' && _cena.startsWith('04 ')) { const C = _vestes.grego; C.G.position.x += 0.55; }
  if (T === 'luzCabeca' && _cena.startsWith('04 ')) { const C = _vestes.grego, F = topoCartao('grego'); C.G.position.x = F.x; C.G.position.z = F.z + 0.2; }   // a coluna NA FRENTE da cabeça (atrás é permitido)
  if (T === 'luzVao' && _cena.startsWith('06c')) { const C = _vestes.homem, A = cards.homem.m.position, Bq = cards.mulher.m.position; C.G.position.x = lerp(A.x, Bq.x, 0.42); }
  if (T === 'piscaChave' && _cena.startsWith('04 ') && Math.abs(t - 12.75) < 0.05) _pose.grego.blink = true;
  if (T === 'olhosAgua' && _cena.startsWith('03')) cards.grego.m.position.y -= 0.6;
  if (T === 'maoCostas' && _cena.startsWith('03') && _agua) _agua.P = _agua.P.clone().add(V3(0.3, 0, 0));
  if (T === 'vesteCedo' && _cena.startsWith('02') && _pose.judeu) _pose.judeu.veste = 1;
}

window.DUR = DUR;
window.render = render;
// [076 · regra 91] luminância média de um quadradinho em volta de cada ponto (NDC)
function lumPts(pts) { const gl = R.getContext(), out = []; for (const q of pts || []) { const px = Math.round((q.x + 1) / 2 * W), py = Math.round((q.y + 1) / 2 * H), h = 6;
  if (px - h < 0 || px + h >= W || py - h < 0 || py + h >= H) { out.push(null); continue; } const b = new Uint8Array(4 * 4 * h * h); gl.readPixels(px - h, py - h, 2 * h, 2 * h, gl.RGBA, gl.UNSIGNED_BYTE, b);
  let s = 0; for (let i = 0; i < b.length; i += 4) s += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; out.push(s / (b.length / 4)); } return out; }
// [076 · regra 94] CHÃO MORTO: abaixo do horizonte, a maior faixa contínua de linhas sem textura (max−min da luminância na linha < 5) em fração da altura
function chaoMorto(horiz) { let run = 0, best = 0; for (let r = 0; r < H; r += 6) { const ndc = r / H * 2 - 1; if (ndc > horiz) { run = 0; continue; }
    let mn = 999, mx = -1; for (let x = 0; x < W; x += 9) { const i = (r * W + x) * 4, l = 0.299 * _buf[i] + 0.587 * _buf[i + 1] + 0.114 * _buf[i + 2]; if (l < mn) mn = l; if (l > mx) mx = l; }
    if (mx - mn < 5) { run += 6; best = Math.max(best, run); } else run = 0; } return best / H; }
window.AUDIT = t => { _semBrilho = true; render(t); const r0 = auditoria(), base = lumRosto(r0.foco), luz0 = lumPts(r0.luzPts); _semBrilho = false; render(t); const r = auditoria(), com = lumRosto(r.foco), luz1 = lumPts(r.luzPts);
  r.clareia = Object.fromEntries(Object.keys(com).filter(k => base[k] > 0).map(k => [k, com[k] / base[k] - 1])); r.brilho = brilhoQuadro();
  { const c = topoQuadro(), mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; r.topo = c.map(v => Math.round(v)); if (mm < 25 && lum < 230 && TETO_VISTO()) r.caixas.push(`topo do quadro cinza (max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)})`); }   // [regra 33]
  if (r.brilho > 215) r.caixas.push(`brilho médio ${r.brilho.toFixed(0)} > 215`);   // [regra 15]
  { const a = _brAnt; if (a && a.cena !== r.cena && t - a.t > 0 && t - a.t < 0.05 && Math.abs(r.brilho - a.b) > 30) r.caixas.push(`CORTE com salto de brilho ${a.b.toFixed(0)} → ${r.brilho.toFixed(0)} (> 30)`); _brAnt = { t, cena: r.cena, b: r.brilho }; }   // [076 revisão · regra 15] brilho dos dois lados do corte
  // [regra 91] a luz atrás de quem recebe precisa somar ≥ 40 de luminância ao fundo (medido com e sem a luz, no mesmo ponto)
  { const best = {}; (r.luzPts || []).forEach((q, i) => { const d = luz1[i] !== null && luz0[i] !== null && luz0[i] !== undefined ? luz1[i] - luz0[i] : null; if (d !== null) best[q.k] = Math.max(best[q.k] ?? -999, d); });
    for (const [k, d] of Object.entries(best)) if (d < 40) r.caixas.push(`LUZ fraca atrás de ${k}: +${d.toFixed(0)} de luminância (< 40)`); r.luz = Object.values(best).map(Math.round); }
  // [regra 94] chão sem textura em > 35% da altura
  { const f = chaoMorto(r.horiz); r.chaoMorto = Math.round(f * 100); if (f > 0.35) r.caixas.push(`CHÃO MORTO: faixa sem textura em ${(f * 100).toFixed(0)}% da altura`); }
  r.camKey = _camKey; if (_partida) r.partida = _partida;
  r.foco.forEach(q => { delete q.F; delete q.rr; }); delete r.luzPts; return r; };
window._cards = cards; window._ev = s => eval(s);   // (depuração)
render(0);
window.READY = true;
