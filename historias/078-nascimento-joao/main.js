// 078 · Nascimento de João Batista (Lucas 1:57–80) — narração 075_nascimento-joao-batista.mp3 (88,88 s) — estilo Cartoon 3D.
// Nada de parto: Isabel aparece grávida e, depois, com o bebê JÁ nascido, enrolado em panos, no colo (bebê ≥ 10% nos planos dele; nenhuma mão no rosto do bebê).
// A circuncisão NÃO é mostrada: só a cerimônia do nome no oitavo dia. "O nome será João": Isabel firme SEM raiva (olhos calmos, palma do "não").
// Zacarias mudo (boca fechada) pede uma tabuinha e ESCREVE no mesmo plano: rabiscos ondulados, sem letras (regra 20). A voz volta: falaAlegre com a LUZ atrás (Deus só como luz: regras 28/61/80/91).
// Espanto do povo (perplexo, sem sorriso: regra 36). João cresce no deserto: menino e depois moço passando pela mesma acácia, câmera fixa, da esquerda para a direita (regras 38/104).
// Lugares: o pátio da casa de Zacarias (x = 0), a aldeia nas montanhas (x = −200) e o deserto (x = 200).
// Base: 076-galatas3 (pessoa, ik/ikRamo/vaiPara/conchaDe, colunas 3D, auditoria completa) + regras novas [078] (bebê, tabuinha, mudo, espanto, grupo, direção, brilho em janela de 0,5 s).
// Casos que PRECISAM falhar: testeQuebra() no fim (?teste=…).


import * as THREE from './vendor/three.module.js';
import { drawRobed, INK, TAB_W, TAB_H, TAB_LIN, TAB_MAO, TAB_CINTO, tabuaGeo, tabuaGeoD } from './toon2.js';

const W = 1080, H = 1920, DUR = 89.68;   // áudio (88,88) + respiro de 0,8 s do render.sh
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



// ═════════ O PÁTIO DA CASA DE ZACARIAS (x = 0), na região montanhosa da Judeia: lajes, a casa (fachada contínua) atrás, o lado DIREITO aberto (mureta e morros: céu atrás de quem recebe a luz) ═════════
const PX = 0; let PRACA_CHAO = null;
const lajeTx = (cor, rep) => textura(cor, g => { g.strokeStyle = 'rgba(120,90,60,.45)'; g.lineWidth = 5; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); }
  for (let j = 0; j < 8; j++) { const y = j * 64; g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,245,215' : '130,100,60'},${.1 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 10, 2 + rnd(i + 1) * 5, 0, 0, 7); g.fill(); } }, rep);
const pedraTx = (rx, ry) => { const t = textura('#b8a27e', g => { g.fillStyle = 'rgba(80,60,40,.55)'; for (let r = 0; r < 4; r++) { g.fillRect(0, r * 128, 512, 8); for (let c = 0; c < 3; c++) g.fillRect(((c + (r % 2) * 0.5) * 171) % 512, r * 128, 8, 128); }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '230,215,180' : '110,90,60'},${.1 + rnd(i * 3) * .12})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 4 + rnd(i) * 12, 3 + rnd(i + 1) * 6, 0, 0, 7); g.fill(); } }, 1); t.repeat.set(rx, ry); return t; };
const fach = (x0, x1, z, h, d, cor, rep) => { const t = janelas.clone(); t.needsUpdate = true; t.wrapS = THREE.RepeatWrapping; t.repeat.set(rep, 1); CASAS_M.push(add(scene, new THREE.Mesh(box(x1 - x0, h, d), toon(cor, { map: t })), (x0 + x1) / 2, h / 2, z, 0.04));
  add(scene, new THREE.Mesh(box(x1 - x0 + 0.2, 0.2, d + 0.2), toon('#b8925a')), (x0 + x1) / 2, h + 0.1, z, 0.03); for (const sx of [x0, x1]) for (const sz of [-1, 1]) ARESTAS.push([sx, z + sz * d / 2, 0, h]); };
const morros = (cx, cz, n = 7) => { for (let i = 0; i < n; i++) add(scene, new THREE.Mesh(esfera(10 + rnd(i * 3 + cx) * 6, 20, 12), toon(['#9aa86a', '#8a9a62', '#a8b078'][i % 3])), cx - 36 + i * 12, -6.5, cz - rnd(i + cx) * 10, 0.04).scale.set(1.6, 0.55, 1); };
{
  PRACA_CHAO = add(scene, new THREE.Mesh(box(60, 0.06, 60), toon('#ffffff', { map: lajeTx('#d8c49a', 14) })), PX, 0, -10, 0);
  fach(PX - 18, PX + 12, -6.2, 4.0, 2.2, '#e4cca2', 12);   // [078 revisão] até x = 12: a ponta fica longe e baixa (nenhuma aresta sobre a cabeça no giro da câmera)      // a casa (uma fachada contínua: sem juntas verticais sobre as cabeças)
  fach(PX - 18, PX + 12, -11.0, 7.0, 2.5, '#d8c098', 11);
  // o lado DIREITO do pátio é aberto: só uma mureta baixa de pedra ao longo de x = 6 e os morros da Judeia ao longe
  add(scene, new THREE.Mesh(box(0.35, 0.8, 22), toon('#ffffff', { map: pedraTx(18, 0.8) })), PX + 7.5, 0.4, -4, 0.03);
  morros(PX + 30, -55); morros(PX - 10, -60);
  palmeira(PX - 8.5, -5.0, 5.2); oliveira(PX + 4.4, -4.0, 1.0);   // (a palmeira longe de trás das cabeças: as folhas iluminadas pela coluna pareciam coroa, regra 116) oliveira(PX + 11.5, -9.0, 1.2); palmeira(PX + 14.0, -14.0, 6.0);
  // jarros de barro junto à parede (dão escala; longe de quem está em cena)
  for (const [x, s] of [[-2.9, 1], [-2.5, 0.8], [2.2, 0.9]]) { const j = add(scene, new THREE.Mesh(esfera(0.28 * s, 16, 12), toon('#b86a3a')), PX + x, 0.26 * s, -4.85, 0.02); j.scale.set(1, 1.15, 1); add(scene, new THREE.Mesh(cil(0.09 * s, 0.13 * s, 0.14 * s, 12), toon('#a85a30')), PX + x, 0.6 * s, -4.85, 0.015); }
}

// ═════════ A ALDEIA NAS MONTANHAS (x = −200): casas soltas, encosta de capim, caminho de terra; vizinhos conversando em pares ═════════
const VX = -200;
{ add(scene, new THREE.Mesh(box(70, 0.06, 70), toon('#ffffff', { map: capim('#a8b066', 16) })), VX, 0, -12, 0);
  add(scene, new THREE.Mesh(box(4.2, 0.07, 70), toon('#ffffff', { map: chaoTx('#d8bf8a', 8) })), VX + 0.4, 0.004, -12, 0);   // o caminho de terra (1 cm acima do capim: regra 49)
  for (const [x, z, w, h, d, c] of [[-5.6, -7.5, 3.6, 2.8, 3.0, '#e4cca2'], [4.8, -8.5, 3.2, 3.0, 3.0, '#dcc49a'], [-9.5, -15, 4.0, 3.2, 3.2, '#d8c098'], [9.0, -17, 3.6, 3.4, 3.2, '#e8d2a8'], [0.6, -21, 4.4, 3.0, 3.2, '#dcc49a']]) casa(VX + x, z, w, h, d, c);
  morros(VX, -60); oliveira(VX - 2.6, -10.5, 1.0); oliveira(VX + 2.9, -12.5, 0.9); palmeira(VX + 7.2, -11.5, 5.4); palmeira(VX - 7.8, -11.0, 5.0);
}

// ═════════ O DESERTO (x = 200): areia com textura, dunas e pedras ao fundo; uma ACÁCIA de referência (o menino e o moço passam por ela: "cresce") ═════════
const DX = 200, ROCHAS = [], ACAC = [];
const areiaTx = textura('#e0c08a', g => { for (let i = 0; i < 1100; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '255,240,200' : '170,120,60'},${.1 + rnd(i * 3) * .14})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 3 + rnd(i) * 10, 1.5 + rnd(i + 1) * 3, 0.2, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(170,125,70,.35)'; g.lineWidth = 3; for (let j = 0; j < 14; j++) { g.beginPath(); for (let x = 0; x <= 512; x += 16) { const y = j * 37 + 6 * Math.sin(x * 0.03 + j); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }, 12);
{ add(scene, new THREE.Mesh(box(80, 0.06, 80), toon('#ffffff', { map: areiaTx })), DX, 0, -15, 0);
  for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(esfera(8 + rnd(i * 5) * 6, 22, 12), toon(['#e2b878', '#d8aa6a', '#e8c48a'][i % 3])), DX - 42 + i * 12, -5.2 - rnd(i) * 1.5, -30 - rnd(i * 3) * 14, 0.04).scale.set(1.8, 0.5, 1);
  for (let i = 0; i < 5; i++) add(scene, new THREE.Mesh(esfera(14 + rnd(i * 9) * 6, 20, 12), toon(['#b8865a', '#a87a52', '#c49468'][i % 3])), DX - 40 + i * 20, -7, -70 - rnd(i) * 10, 0.04).scale.set(1.5, 0.6, 1);   // morros de pedra ao longe
  ROCHAS.push(rocha(DX - 3.8, -3.2, 0.55, 1), rocha(DX + 4.2, -4.5, 0.7, 2), rocha(DX + 2.6, -9, 0.9, 3), rocha(DX - 6.5, -8, 1.0, 4), rocha(DX + 8, -6, 0.6, 5));
}
// a PEDRA de referência (≈ 0,9 m, mais baixa que a cabeça do menino: nenhuma aresta sobre a cabeça) no mesmo z de quem passa; a ACÁCIA fica longe, inteira no quadro
const REF = [DX + 0.2, -1.9], ACACIA = [DX + 1.5, -7.5];
const PEDRA_REF = rocha(REF[0], REF[1], 0.62, 7, 1.05);
{ const [x, z] = ACACIA; const n0 = scene.children.length; const t1 = add(scene, new THREE.Mesh(cil(0.07, 0.11, 1.6, 8), toon('#6a4a30')), x, 0.8, z, 0.02); t1.rotation.z = 0.12;
  const t2 = add(scene, new THREE.Mesh(cil(0.04, 0.06, 0.8, 8), toon('#6a4a30')), x + 0.28, 1.65, z, 0.015); t2.rotation.z = -0.6;
  for (const [dx, dy, r] of [[0, 2.05, 0.85], [-0.6, 1.95, 0.6], [0.65, 2.0, 0.65], [0.2, 2.2, 0.55]]) add(scene, new THREE.Mesh(esfera(r, 14, 10), toon('#7a8a3a')), x + dx, dy, z, 0.03).scale.set(1.3, 0.38, 1); ACAC.push(...scene.children.slice(n0)); }
const POEIRA = Array.from({ length: 24 }, (_, i) => { const m = new THREE.Mesh(box(0.05, 0.05, 0.05), new THREE.MeshBasicMaterial({ color: i % 2 ? '#e8d0a0' : '#c8a878' })); m.visible = false; scene.add(m); return m; });

// ═════════ a TABUINHA 3D (só enquanto passa da mão da tia para a palma de Zacarias; depois vira o desenho do cartão, com o MESMO tamanho: regra 43) ═════════
const TAB_TX = (() => { const c = canvas(352, 248), g = c.getContext('2d');
  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  rr(5, 5, 342, 238, 20); g.fillStyle = '#9a6030'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  rr(34, 34, 284, 180, 10); g.fillStyle = '#3e2a1c'; g.fill(); g.lineWidth = 8; g.strokeStyle = '#24160c'; g.stroke();
  g.lineCap = 'round'; g.lineWidth = 28; g.strokeStyle = INK; g.beginPath(); g.moveTo(352 - 140, 8); g.lineTo(352 - 28, 8); g.stroke(); g.lineWidth = 14; g.strokeStyle = '#e8d098'; g.stroke();   // o estilete preso na moldura
  return tex(c); })();
const TABUA = new THREE.Mesh(new THREE.PlaneGeometry(TAB_W * 0.002, TAB_H * 0.002), new THREE.MeshBasicMaterial({ map: TAB_TX, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide }));
TABUA.visible = false; scene.add(TABUA);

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

// ——— personagens: Isabel e Zacarias (idosos), parentes e vizinhos (roupas, tons de pele e idades diferentes), figurantes da aldeia, João menino e João moço ———
const ELENCO = {
  isabel: { pele: '#d9a87e', manto: '#8a4a6a', barra: '#e8c060', faixa: '#e8c060', cabelo: '#a8a49c', estilo: 'longo', capuz: '#efe4c8', cilios: true, rugas: true },
  zacarias: { pele: '#d9a47a', manto: '#ece4d0', barra: '#3a5aa0', faixa: '#3a5aa0', cabelo: '#c8c4bc', estilo: 'curto', barba: '#dcd8d0', rugas: true },   // túnica clara de sacerdote (a tabuinha de madeira contrasta: regra 55)
  tio: { pele: '#c99a72', manto: '#d8b070', barra: '#7a4a2a', faixa: '#7a4a2a', cabelo: '#4a3a2a', estilo: 'curto', barba: '#4a3a2a' },
  tia: { pele: '#b98a62', manto: '#3a8a7a', barra: '#f2d8a0', faixa: '#7a3a2a', cabelo: '#2a1a12', estilo: 'longo', capuz: '#c0604a', cilios: true },
  vizinho: { pele: '#a8724e', manto: '#4f7f3f', faixa: '#3a2a1a', cabelo: '#2a1d16', estilo: 'curto', barba: '#3a2a1a' },
  vizinha: { pele: '#efcca4', manto: '#c0604a', barra: '#f2d8a0', faixa: '#7a3a2a', cabelo: '#6a3a1a', estilo: 'longo', capuz: '#2a7a8a', cilios: true },
  velho: { pele: '#c99a72', manto: '#6a2a7a', barra: '#e8b830', faixa: '#e8b830', cabelo: '#9a968e', estilo: 'curto', barba: '#b0aca4', rugas: true },
  moca: { pele: '#d9a87e', manto: '#e07a3a', faixa: '#7a3a1a', cabelo: '#3a2418', estilo: 'longo', capuz: '#f2ecd8', cilios: true },
  f1: { pele: '#b98a62', manto: '#2e4a7a', faixa: '#f2ecd8', cabelo: '#2a1d16', estilo: 'curto', barba: '#2a1d16' },
  f2: { pele: '#e0b890', manto: '#a8487a', barra: '#f2d8a0', faixa: '#5a2a3a', cabelo: '#4a2a1a', estilo: 'longo', capuz: '#e8d8b0', cilios: true },
  f3: { pele: '#8a5a3a', manto: '#c89a3a', faixa: '#5a3a1a', cabelo: '#1a1210', estilo: 'curto', barba: '#1a1210' },
  f4: { pele: '#d0a07a', manto: '#5a8ab8', barra: '#e8e0c8', faixa: '#e8e0c8', cabelo: '#2a1a12', estilo: 'longo', capuz: '#8a3a3a', cilios: true },
  joaoMenino: { pele: '#c9915e', manto: '#a8865a', faixa: '#5a3a1a', cabelo: '#3a2418', estilo: 'curto', pelos: true },
  joao: { pele: '#c9915e', manto: '#a8865a', faixa: '#5a3a1a', cabelo: '#2a1a12', estilo: 'longo', barba: '#2a1a12', pelos: true },
};
const LARGO = {};
const HD = { isabel: 2.4, zacarias: 2.4, tio: 2.0, tia: 2.0, vizinho: 1.6, vizinha: 1.6, velho: 1.6, moca: 1.6, f1: 1.2, f2: 1.2, f3: 1.2, f4: 1.2, joaoMenino: 2.0, joao: 2.0 };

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
    look: p.look || 0, cabeca: p.cabeca || 0, obede: !!p.obede, obedeEsc: p.obedeEsc ?? (p.obede ? 0.6 : 0), arms: { armL: p.armL ?? 0.2, bendL: p.bendL ?? 0.12, armR: p.armR ?? 0.2, bendR: p.bendR ?? 0.12, faL: p.faL ?? 1, faR: p.faR ?? 1 } };   // [064] campos da AUDIT de carinho/bebê
  Object.assign(_pose[k], { veste: +p.veste || 0, avental: +p.avental || 0, concha: p.concha || null, segura: !!(p.pao || p.paoMao || p.calice || p.segura || p.carta || p.tabua), escreve: !!(p.escreve || (p.tabua && p.tabua.escreve)), obede: !!p.obede, palmas: p.palmas || null, dedo: !!p.dedo, blink: !!p.blink, frente: p.bracoFrente || null, luz: !!ELENCO[k].luz });   // [070] segura (ovelhinha), palmas e dedo (AUDIT de ameaça)   // [066] AUDIT de "receber"
  c.g.setTransform(1, 0, 0, 1, 0, 0); c.g.clearRect(0, 0, (600 + 2 * c.mx) * c.q, 1000 * c.q); c.g.scale(c.q, c.q); c.g.translate(c.mx, 0); drawRobed(c.g, p, ELENCO[k]); c.g.setTransform(1, 0, 0, 1, 0, 0); c.tx.needsUpdate = true;
  _maos[k] = [-1, 1].map(sd => { const [u, v] = bracoPos({ armL: p.armL ?? 0.3, bendL: p.bendL ?? -0.3, armR: p.armR ?? 0.3, bendR: p.bendR ?? -0.3, faL: p.faL, faR: p.faR }, sd).mao; return poseCartao(k, u, v); });   // [064] mãos no mundo (AUDIT: mão de outro no rosto)
}
// [064] posição do ombro, cotovelo e mão no cartão para um jogo de ângulos (a mesma geometria do toon2.js)
function bracoPos(p, side, desc = 0) { const sx = OMBRO[side], a1 = side > 0 ? p.armR : -p.armL, a2 = side > 0 ? a1 + p.bendR : a1 - p.bendL;
  const ex = sx + Math.sin(a1) * 120, ey = 455 + Math.cos(a1) * 120, fa = (side > 0 ? p.faR : p.faL) ?? 1; return { sh: [sx, 455 + desc], cot: [ex, ey + desc], mao: [ex + Math.sin(a2) * 120 * fa, ey + Math.cos(a2) * 120 * fa + desc] }; }   // [078] fa = antebraço encurtado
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
const OLHOS_FALA = { falaSerenoN: 'serenoN', falaChoque: 'choque', falaCalmo: 'calmo', falaAlegre: 'alegre', falaFirme: 'firme', falaConfuso: 'confuso', falaMedo: 'medo', falaTriste: 'sad', falaFocus: 'focus', falaCorajoso: 'corajoso' };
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
let _camArgs = null, _noMove = false;
function camAt(p, l, fov = 42) { if (!_noMove) _camArgs = { p0: p, p1: p, l0: l, l1: l, fov, fov1: fov }; cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); _alvo = V3(...l); cam.fov = fov; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); _camKey = [...p, ...l, fov].map(v => v.toFixed(3)).join(','); }
function camMove(t, a, b, p0, p1, l0, l1, fov = 42, fov1 = fov) { _camArgs = { p0, p1, l0, l1, fov, fov1 }; _noMove = true; const k = sm((t - a) / (b - a)); camAt(p0.map((v, i) => lerp(v, p1[i], k)), l0.map((v, i) => lerp(v, l1[i], k)), lerp(fov, fov1, k)); _noMove = false; }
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
const CIL_POOL = Array.from({ length: 6 }, () => mkCil(0.40, 12, '#ffcc60', '#fff4d0'));   // [078 revisão] coluna LARGA (0,8 m, mais larga que os ombros): aparece dos dois lados do corpo até a poça; a mesma em todos os planos
const CIL_G = mkCil(0.5, 14, '#ffcc60', '#fff4d0');   // a luz do Pai sobre o grupo (plano 02): larga, atrás do vão do meio
const POCAS = Array.from({ length: 7 }, () => mkPoca());
let CILS = [], _ci = 0;
// [076 · regras 28/41/61/80/91] a LUZ DESCE sobre k: coluna do lado de FORA (lado +1 = à direita na tela), 0,30 m do centro (dentro da meia-largura do cartão, fora da cabeça),
//   0,3 m ATRÁS do cartão; a frente vem de fora do quadro e chega ao OMBRO em tChega; a poça encosta nos pés. Devolve o quanto a veste já cresceu (0..1)
function luzDesce(k, lado, tChega, t, { o = 1, dur = 0.55, off = 0.0, ySolo = 0.03, chegaVeste = true, outro = null, alto = 3.4 } = {}) {
  const C = CIL_POOL[_ci], poca = POCAS[_ci]; _ci++;
  const m = cards[k].m, s = m.scale.x, P = atras(m.position.clone().addScaledVector(camR(), off * s * lado), 0.55);   // [078 revisão] 0,55 m atrás: a coluna larga (r 0,40) fica inteira ATRÁS do cartão
  const ombro = poseCartao(k, 300, 455).y, Y0 = ombro + alto;
  // [078 revisão · regra 28] a coluna LARGA não desce com uma frente redonda (lia como disco/sol): ela já vem de fora do quadro, inteira, e ACENDE em 0,6 s até a palavra
  const ac = sm(clamp((t - (tChega - 0.6)) / 0.6)), yf = ac > 0 ? ySolo - 0.3 : 99;
  C.G.position.set(P.x, ySolo + C.h / 2, P.z); C.set(o * ac); C.setCorte(yf); CILS.push(C);
  const pk = ac * o; poca.visible = pk > 0.01; poca.position.set(m.position.x, ySolo + 0.015, m.position.z - 0.15); poca.scale.set(1.25 * s, 0.85 * s, 1); poca.material.opacity = 0.7 * pk;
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
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.frente) continue; const bl = bracoPos(po.arms, -1), br = bracoPos(po.arms, 1); const segurando = po.segura || po.obede;   // [078] o bebê no colo: as duas mãos juntas em volta da manta   // [076] as duas mãos segurando a carta no meio do peito (cada uma do seu lado) não são 'X'
    const cruza = (p1, p2, p3, p4) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); return d(p1, p2, p3) * d(p1, p2, p4) < 0 && d(p3, p4, p1) * d(p3, p4, p2) < 0; };
    const ergue = bl.mao[1] < 640 && br.mao[1] < 640;
    if (cruza(bl.cot, bl.mao, br.cot, br.mao)) res.caixas.push(`${k}: ANTEBRAÇOS EM X`);
    else if (ergue && !po.escreve && (br.mao[0] < 295 || bl.mao[0] > 305)) res.caixas.push(`${k}: mão passa da linha do meio (antebraços em X)`);
    else if (ergue && !segurando && !po.escreve && br.mao[0] - bl.mao[0] < 110) res.caixas.push(`${k}: mãos JUNTAS no meio (${(br.mao[0] - bl.mao[0]).toFixed(0)} px < 110; antebraços em X)`); }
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
  res.luzPts = []; for (const b of _bencaos) if (b.C.o > 0.8 && b.C.corteY() < 0.5 && cards[b.quem].m.visible) for (const vv of [70, 30, -10]) { const Q = poseCartao(b.quem, 300, vv), q = proj(b.C.G.position.x, Q.y, b.C.G.position.z); res.luzPts.push({ k: b.quem, x: q[0], y: q[1] }); }   // [078] três alturas acima da cabeça (o capuz é mais alto): vale a MAIOR
  for (const g of _glowMed) for (const [i, P] of [].concat(g.P).entries()) { const q = proj(P.x, P.y, P.z); res.luzPts.push({ k: g.k, x: q[0], y: q[1], grupo: g.k }); }   // vários pontos: vale o MAIOR   // [076 revisão · regra 42] brilhos (família, por dentro): ≥ +40 sobre o fundo
  // (C · regra 94) a linha do horizonte (NDC) para a medida do CHÃO MORTO
  { const f = cam.getWorldDirection(new THREE.Vector3()); f.y = 0; f.normalize(); res.horiz = proj(cam.position.x + f.x * 600, cam.position.y, cam.position.z + f.z * 600)[1]; }
  // ——— [078] regras novas (cada uma com um caso em testeQuebra que PRECISA falhar: ?teste=…) ———
  // (BB · regras 8/31) BEBÊ no colo: a cabeça dentro do quadro e não coberta por outro cartão; ≥ _bebeMin da altura; nenhuma mão (de ninguém) sobre o rosto do bebê
  res.bebe = null;
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.obede) continue;
    const Hc = cabecaBebe(k), q = proj(Hc.x, Hc.y, Hc.z), A = poseCartao(k, 251, 494), Bq = poseCartao(k, 306, 592), qa = proj(A.x, A.y, A.z), qb = proj(Bq.x, Bq.y, Bq.z), alt = Math.abs(qa[1] - qb[1]) / 2;
    res.bebe = alt;
    if (q[2] >= 1 || Math.abs(q[0]) > 0.96 || Math.abs(q[1]) > 0.96) res.caixas.push(`BEBÊ sem a cabeça no quadro (colo de ${k})`);
    else { const quem = atrasDeCartao(Hc, vis.filter(([o]) => o !== k)); if (quem) res.caixas.push(`BEBÊ coberto por ${quem}`); }
    if (_bebeMin && alt < _bebeMin) res.caixas.push(`BEBÊ pequeno: ${(alt * 100).toFixed(1)}% < ${(_bebeMin * 100).toFixed(0)}% da altura`);
    const E = poseCartao(k, 251 + 50, 528), qe = proj(E.x, E.y, E.z), rpx = Math.hypot((qe[0] - q[0]) * W / 2, (qe[1] - q[1]) * H / 2);   // raio da cabeça (31) + mão (19) = 50 unidades
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (Math.hypot(u - 251, v - 528) < 50) res.caixas.push(`MÃO de ${k} sobre o rosto do bebê`); }
    for (const [o, hs] of Object.entries(_maos)) { if (o === k || !cards[o].m.visible) continue; for (const Hm of hs) { const qh = proj(Hm.x, Hm.y, Hm.z); if (Math.hypot((qh[0] - q[0]) * W / 2, (qh[1] - q[1]) * H / 2) < rpx) res.caixas.push(`MÃO de ${o} sobre o rosto do bebê`); } } }
  // (TB · regras 16/43/46/93/102) a TABUINHA: na mão de quem a tem (≤ 2,5% da largura); quem escreve escreve NO MESMO plano (a ponta do estilete segue o rabisco);
  //   aparece na mão de Zacarias sem a pegada na tela (corte) = ERRO; muda de tamanho > 15% ou salta > 5% num quadro = ERRO
  { let alt = 0, cx = null;
    if (_tab && !_tab.d2 && TABUA.visible) { const P = TABUA.position, d = _tab.dono, Rr = camR(), up = V3(0, 1, 0); let E;
      if (d === 'tio') { const [u, v] = bracoPos(_pose.tio.arms, -1).mao; E = frente(poseCartao('tio', u, v).addScaledVector(Rr, -TAB_W * 0.001), 0.03); }
      else { const [u, v] = bracoPos(_pose.zacarias.arms, 1).mao; E = frente(poseCartao('zacarias', u, v).addScaledVector(Rr, -0.076).addScaledVector(up, 0.14), 0.03); }
      const a = proj(P.x, P.y, P.z), b = proj(E.x, E.y, E.z), dd = Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2;
      if (dd > 0.025) res.caixas.push(`TABUINHA longe da mão de ${d} (${(dd * 100).toFixed(1)}% da largura)`);
      alt = altObj(TABUA); cx = a; }
    else if (_tab && _tab.d2 && _pose.zacarias) { const po = _pose.zacarias, [hx, hy] = bracoPos(po.arms, 1).mao, G = tabGeo(hx, hy); alt = tabAltura('zacarias'); const Cw = poseCartao('zacarias', G.cx, G.cy); cx = proj(Cw.x, Cw.y, Cw.z);
      if (_tab.escreve) { const [u, v] = bracoPos(po.arms, -1).mao, P0 = tabPonta(hx, hy, _tab.k); if (Math.hypot(u - (P0[0] - TAB_MAO[0]), v - (P0[1] + TAB_MAO[1])) > 12) res.caixas.push('ESCREVE: a mão esquerda longe da ponta do rabisco (regra 102)'); } }
    const tem = !!(_tab && _tab.dono === 'zacarias'), a = _tabAnt;
    if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const err = [];
      if (a && _t - a.t > 0.001 && _t - a.t < 0.04) {
        if (tem && !a.tem && a.cena !== _cena) err.push('TABUINHA na mão de Zacarias sem a pegada na tela (corte)');
        if (a.cena === _cena && alt && a.alt && Math.abs(alt / a.alt - 1) > 0.15) err.push(`TABUINHA muda de tamanho ${(Math.abs(alt / a.alt - 1) * 100).toFixed(0)}% num quadro`);
        if (a.cena === _cena && cx && a.cx && Math.hypot(cx[0] - a.cx[0], (cx[1] - a.cx[1]) * H / W) / 2 > 0.05) err.push('TABUINHA salta > 5% da largura num quadro'); }
      res.caixas.push(...err); _tabAnt = { t: _t, cena: _cena, tem, alt, cx, err }; } }
  // (OT · revisão 078, regras 3/4) braço em "T": cotovelo na altura do ombro (v ≤ 470) com a mão a menos de 80 px do ombro = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue; for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd); if (b.cot[1] <= 470 && Math.hypot(b.mao[0] - b.sh[0], b.mao[1] - b.sh[1]) < 80) res.caixas.push(`${k}: braço em "T" (cotovelo na altura do ombro, mão junto ao ombro)`); } }
  // (CA · regra 37) "você" para o bebê: a mão de Zacarias não encosta na mão/cotovelo de Isabel (≥ 5% da largura)
  if (_maoCasal && cards.zacarias.m.visible && cards.isabel.m.visible && _pose.zacarias && _pose.isabel) { const [u, v] = bracoPos(_pose.zacarias.arms, -1).mao, Z = poseCartao('zacarias', u, v), qz = proj(Z.x, Z.y, Z.z);
    for (const sd of [-1, 1]) { const b = bracoPos(_pose.isabel.arms, sd); for (const P of [b.mao, b.cot]) { const I = poseCartao('isabel', P[0], P[1]), qi = proj(I.x, I.y, I.z), d = Math.hypot(qz[0] - qi[0], (qz[1] - qi[1]) * H / W) / 2; if (d < 0.05) res.caixas.push(`MÃO de Zacarias a ${(d * 100).toFixed(1)}% da largura da mão/cotovelo de Isabel (casal de mãos dadas: regra 37)`); } } }
  // (NV · regra 68) nenhuma nuvem visível cortada pela borda (parte dentro, parte fora, ou a < 5% da borda)
  for (const n of NUVENS) if (visivel(n) && nuvemFora(n, [cam])) { res.caixas.push('NUVEM cortada pela borda do quadro'); break; }
  // (MU) Zacarias MUDO até "volta" (T_VOZ): boca fechada (nenhuma fala nem sorriso aberto)
  if (_t < T_VOZ - 0.15 && _pose.zacarias && cards.zacarias.m.visible && !MUDO_OK.includes(_pose.zacarias.e)) res.caixas.push(`ZACARIAS mudo com a boca aberta ('${_pose.zacarias.e}') antes de a voz voltar`);
  // (ES · regra 36) espanto, dúvida e "medo bom": ninguém sorri
  if (_espanto) for (const [k] of vis) if (!_espantoExc.includes(k) && SORRI.includes((_pose[k] || {}).e)) res.caixas.push(`${k} SORRI ('${_pose[k].e}') num momento de espanto (regra 36)`);
  // (RA · regra 39) ninguém com sobrancelha de raiva nesta história (Isabel firme SEM raiva)
  for (const [k] of vis) if (['firme', 'falaFirme', 'angry', 'bravo', 'chama'].includes((_pose[k] || {}).e)) res.caixas.push(`${k} com '${_pose[k].e}' (raiva/bronca: regra 39)`);
  // (GR · regra 113) palavra de grupo com menos de 4 pessoas à vista
  for (const [a, b, nome] of GRUPO_PAL) if (_t >= a && _t < b && vis.length < 4) res.caixas.push(`"${nome}" com só ${vis.length} pessoa(s) no quadro (regra 113)`);
  // (DI · regra 104) a direção de tela de quem parte se mantém (João vai sempre da esquerda para a direita)
  if (_dirK) { const k0 = _dir0[_cena]; if (k0 === undefined || _t < k0.t) _dir0[_cena] = { t: _t, x: _dirK.x }; else if (_dirK.x - k0.x < -0.03) res.caixas.push(`DIREÇÃO invertida: ${_dirK.k} anda para a esquerda (regra 104)`); }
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
// ——— ambientes · [078 · regra 111] TABELA DE LUMINÂNCIA (brilho médio do quadro, medido no render): pátio/aldeia ~150–165; cerimônia (manhã) ~150–160;
//     deserto de dia ~150–165; deserto à tarde ~135–150; pôr do sol ≥ 110 (rampa dentro do plano, ≤ 30 em 0,5 s). Medidas reais em scratchpad/078/tabela.txt ———
Object.assign(AMB, {
  patio: { top: '#3a86e0', hor: '#c4e0f8', hs: '#fff4e6', hg: '#7a6a50', hi: 1.8, kc: '#fff0d8', ki: 1.5, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  manha: { top: '#4a8ee0', hor: '#c8e4f6', hs: '#fff0d8', hg: '#7a6a50', hi: 1.8, kc: '#ffe8c8', ki: 1.5, luz: '#fff6e8', fog: '#f0dcc0', nuv: '#ffffff' },
  vila: { top: '#3a86e0', hor: '#c4e0f8', hs: '#fff4e6', hg: '#7a6a50', hi: 1.75, kc: '#fff0d8', ki: 1.45, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  deserto: { top: '#3a80d8', hor: '#bcdcf4', hs: '#fff4e0', hg: '#9a8058', hi: 1.45, kc: '#fff0d0', ki: 1.25, luz: '#fff6e8', fog: '#f0dcc0', nuv: '#ffffff' },
  desMeio: { top: '#4a74d8', hor: '#f4ecd0', hs: '#fff0d8', hg: '#907050', hi: 1.45, kc: '#ffe0b0', ki: 1.25, luz: '#fff4e4', fog: '#f0d4b0', nuv: '#ffe8c8' },   // parada creme entre o azul e o laranja (regra 23)
  ouro: { top: '#7468d0', hor: '#ffb860', hs: '#ffe0b0', hg: '#7a5a48', hi: 1.75, kc: '#ffbe78', ki: 1.4, luz: '#fff0dc', fog: '#e8b080', nuv: '#ffd0a0' },   // [078 revisão] o fim para no laranja-dourado (sem vinho)
  desTarde: { top: '#6a5ad0', hor: '#f8c080', hs: '#ffe0b8', hg: '#806048', hi: 1.7, kc: '#ffc890', ki: 1.4, luz: '#fff0e0', fog: '#e8b888', nuv: '#ffd8a8' },
  porDoSol: { top: '#4a3a8a', hor: '#ffa050', hs: '#ffc898', hg: '#6a4a48', hi: 1.55, kc: '#ff9a58', ki: 1.2, luz: '#ffe8d8', fog: '#d89060', nuv: '#ffb080' },
});
// [regra 66] palavras-chave: nenhuma piscada a ±0,3 s delas
const KEYS = [28.40, 1.52, 2.20, 5.84, 8.24, 9.40, 10.21, 13.72, 17.52, 18.76, 19.84, 21.10, 22.08, 24.08, 26.32, 27.87, 29.44, 31.36, 33.28, 33.72, 34.44, 35.52, 35.92, 38.16,
  40.32, 40.88, 41.92, 43.28, 44.40, 46.72, 49.36, 52.24, 53.04, 56.08, 58.88, 59.68, 62.24, 64.32, 65.52, 66.16, 67.84, 69.28, 70.92, 71.92, 72.56, 73.00, 74.00, 75.04, 75.92,
  76.48, 78.80, 79.12, 80.16, 80.80, 82.20, 83.80, 86.84, 88.16];
const pertoChave = t => KEYS.some(k => Math.abs(t - k) <= 0.32);
const TETO_VISTO = () => _fora;
// quem a frase cita entra no _foco (regra 52)
const CITA = [
  [2.20, 2.70, ['isabel']],         // "e Isabel"
  [17.52, 18.30, ['zacarias']],     // "como Zacarias"
  [19.36, 19.84, ['isabel']],       // "e Isabel cortou"
  [28.40, 29.04, ['zacarias']],     // "pro Zacarias"
  [33.12, 33.52, ['zacarias']],     // "ele pede"
  [61.00, 61.76, ['zacarias']],     // "aí Zacarias"
  [78.80, 79.08, ['joaoMenino']],   // "João cresce"
];
// [078 · regra 113] palavras de GRUPO (todo mundo, vizinhança, geral, povo, região toda): o plano precisa de ≥ 4 pessoas à vista
const GRUPO_PAL = [[3.24, 3.68, 'todo mundo'], [6.76, 7.40, 'vizinhança inteira'], [12.36, 12.56, 'todo mundo'], [14.64, 15.04, 'geral'], [23.12, 23.40, 'o povo'], [45.60, 45.84, 'todo mundo'], [50.96, 51.88, 'a região toda'], [66.72, 67.36, 'o povo']];
const T_VOZ = 40.88;   // [078] até "volta" Zacarias está MUDO: boca fechada
const MUDO_OK = ['serenoN', 'perplexo', 'calmo', 'sad', 'ternura', 'serenoSorri', 'sereno', 'reverente', 'neutral'];
const SORRI = ['alegre', 'falaAlegre', 'happy', 'ri', 'serenoSorri', 'ternura', 'corajoso'];
const VESTIDO = {};
const SEED = { isabel: 1, zacarias: 3, tio: 5, tia: 7, vizinho: 9, vizinha: 11, velho: 13, moca: 15, f1: 17, f2: 19, f3: 21, f4: 23, joaoMenino: 25, joao: 27 };
const vesteDe = () => 0;

// SOLTO → B com o ramo FIXO de B (cotovelo para baixo) e ease-out cúbico (regras 4/48/82); copia os sinais de B (palmas/concha) depois da metade
function vaiPara(A, Bp, k) { k = clamp(k); if (k <= 0) return { ...A }; if (k >= 1) return { ...Bp }; const kk = sobeCubo(k), o = {};
  for (const sd of [-1, 1]) { const a = bracoPos(_angPad(A), sd).mao, b = bracoPos(_angPad(Bp), sd).mao; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { Object.assign(o, sd < 0 ? { armL: _angPad(A).armL, bendL: _angPad(A).bendL } : { armR: _angPad(A).armR, bendR: _angPad(A).bendR }); continue; }
    Object.assign(o, ikRamo(sd, lerp(a[0], b[0], kk), lerp(a[1], b[1], kk), ramoDe(_angPad(Bp), sd))); }
  const P = kk > 0.5 ? Bp : A; for (const f of ['palmas', 'concha']) if (P[f]) o[f] = P[f]; return o; }

let _close = false, _glowMed = [], _brAnt = null, _vestes = {}, _bencaos = [], _pares = [], _orbe = null, _toqueMuro = null, _agua = null, _vesAnt = null, _quadAnt = null;
let _aponta = null, _partida = null, _inteiros = [], _fora = false, _tenazSo = false;
let _maoCasal = false, _espantoExc = [], _bebeMin = 0, _espanto = false, _tab = null, _tabAnt = null, _dirK = null, _dir0 = {};

// ——— [078] poses novas ———
const COLO = { ...ikFora(-1, 262, 578), ...ikFora(1, 338, 578) };              // o bebê no colo: os dois antebraços por cima da manta, mãos acima do quadril (v 578 < 585: regras 4/82)
const COLO_NAO = { ...COLO, ...ikFora(1, 376, 522), palmas: 'd' };               // [regra 3] "não": a palma direita à frente do peito, o braço esquerdo segura o bebê
const BARRIGA = { ...SOLTO_O, ...ikFora(1, 336, 574) };                          // a mão direita na barriga (acima do quadril)
const PEDE = { ...SOLTO_O, ...ikFora(1, 400, 572), concha: 'd' };              // Zacarias pede: a palma DIREITA para cima, à frente (onde a tabuinha vai pousar)
const LOUVA = { ...SOLTO_O, ...ikRamo(-1, 140, 462, -1), concha: 'e' };         // louvando: a palma esquerda para cima na altura do ombro, cotovelo abaixo (regras 3/58)
// louvor: a palma ESQUERDA sobe (na altura do ombro, cotovelo abaixo) e a mão direita vai ao peito (cada uma por dentro: regras 4/82)
const louvor = (t, t0) => { const a = vaiPara(SOLTO_O, LOUVA, lin(t, t0, 0.4)), b = peitoD(ease(t, t0 + 0.1, t0 + 0.5)); return { armL: a.armL, bendL: a.bendL, concha: a.concha, armR: b.armR, bendR: b.bendR }; };
// [078 revisão · regras 3/4/77] PALMAS PARA CIMA à frente do peito, JUNTO ao tronco: o cotovelo fica ao lado do corpo (abaixo do ombro) e o antebraço vem para a frente
//   (encurtado, fa 0,43), as mãos em (240, 548) e (360, 548). Serve para dar de ombros e para louvar (com o rosto erguido). Nada de braços em "T".
const ENC = { armL: 0.1635, bendL: -2.2435, faL: 0.434, armR: 0.1635, bendR: -2.2435, faR: 0.434 };
// a mão vai em LINHA RETA da posição solta até a frente do peito; o cotovelo desliza junto ao corpo; o antebraço encurta (vem para a frente). As mãos nunca chegam a < 120 px uma da outra
const _encPonta = (sd, k) => { const sx = OMBRO[sd], m0 = bracoPos(SOLTO_O, sd).mao, c0 = bracoPos(SOLTO_O, sd).cot, m1 = [300 + sd * 60, 548], c1 = [300 + sd * 105.5, 573.4];
  const m = [lerp(m0[0], m1[0], k), lerp(m0[1], m1[1], k)], c = [lerp(c0[0], c1[0], k), lerp(c0[1], c1[1], k)], d = Math.hypot(c[0] - sx, c[1] - 455), cc = [sx + (c[0] - sx) * 120 / d, 455 + (c[1] - 455) * 120 / d];
  const a1 = Math.atan2(cc[0] - sx, cc[1] - 455), a2 = Math.atan2(m[0] - cc[0], m[1] - cc[1]), fa = Math.hypot(m[0] - cc[0], m[1] - cc[1]) / 120;
  return sd < 0 ? { armL: -a1, bendL: a1 - a2, faL: fa } : { armR: a1, bendR: a2 - a1, faR: fa }; };
const encolhe = (k, lados = 'ambos') => { k = sm(clamp(k)); const o = {};
  if (lados !== 'd') Object.assign(o, _encPonta(-1, k));
  if (lados !== 'e') Object.assign(o, _encPonta(1, k));
  o.concha = k > 0.5 ? (lados === 'ambos' ? true : lados) : false; return o; };
const LOUVA2 = { ...ikRamo(-1, 140, 462, -1), ...ikRamo(1, 460, 462, 1), concha: true };   // louvor com as duas mãos: palmas para cima na altura do ombro, cotovelos abaixo (regra 3)
const FESTA = { ...ikFora(-1, 112, 572), ...ikFora(1, 488, 572), palmas: true };          // [078 revisão] festa: braços abertos ABAIXO dos ombros, palmas abertas (nada de "tchau")
const TU_CURTO_E = { ...SOLTO_O, ...ikFora(-1, 150, 548), concha: 'e' };                 // palma para cima na direção de quem está à esquerda, parando ANTES dele
const TU_BEBE = { ...SOLTO_O, ...ikFora(-1, 150, 548), concha: 'e' };                    // "você" para o bebê: palma para cima, longe da mão de Isabel e do rosto do bebê
const BOCA_D = { ...SOLTO_O, ...ikRamo(1, 342, 432, ramoDe({ ...SOLTO_O, ...ikFora(1, 342, 432) }, 1)) };   // o tio aponta a PRÓPRIA boca: a mão abaixo do queixo, ao lado, o dedo para cima (cotovelo abaixo do ombro)
const PALMAS_C = { ...ikRamo(-1, 205, 500, -1), ...ikRamo(1, 395, 500, 1), concha: true };   // dar de ombros / louvar: as duas palmas para cima À FRENTE do peito (v 500), cada mão do seu lado (regras 4/85)
const isa = (x = {}) => ({ ...COLO, obede: true, e: 'ternura', cabeca: -6, look: 0, ...x });   // Isabel com o bebê (olha para ele: regra 21)
const cabecaBebe = k => poseCartao(k, 251, 528);
// a tabuinha na palma DIREITA de Zacarias (no cartão): mesma geometria do toon2.js, espelhada (a palma a 50 unidades da borda DIREITA)
const tabGeo = (hx, hy) => tabuaGeoD(hx, hy);
const tabPonta = (hx, hy, k) => { const G = tabGeo(hx, hy), L = G.xb - G.xa, kk = Math.min(0.99999, Math.max(0, k)) * TAB_LIN, r = Math.floor(kk), s2 = (kk - r) * L; return [G.xa + s2, G.y0 + 34 + r * 28 + 7 * Math.sin(s2 * 0.21 + r * 1.7) * (0.65 + 0.35 * Math.sin(s2 * 0.06 + r))]; };

// o pátio: lugares fixos (regras 26/105/117); o grupo da festa (8) e da cerimônia (7)
const LUG = { isabel: [-0.42, 0.7], zacarias: [0.42, 0.7], vizinha: [-0.88, -0.45], tio: [0.88, -0.45], tia: [-0.45, -1.6], vizinho: [-1.3, -1.0], velho: [1.3, -1.0] };   // [078 revisão] ninguém atrás de Zacarias (x −0,1…1,0): a coluna de luz dele não cai sobre outra pessoa   // três fileiras desencontradas
const TIO_FRENTE = [1.1, 0.7], T_TIO = [27.05, 27.85];   // em "foram fazer sinais" o tio vem para o lado de Zacarias (e fica ali)
const lugar = (k, t) => k !== 'tio' ? LUG[k] : t < T_TIO[0] ? LUG.tio : t >= T_TIO[1] ? TIO_FRENTE : [lerp(LUG.tio[0], TIO_FRENTE[0], (t - T_TIO[0]) / (T_TIO[1] - T_TIO[0])), lerp(LUG.tio[1], TIO_FRENTE[1], (t - T_TIO[0]) / (T_TIO[1] - T_TIO[0]))];
const TODOS = ['vizinha', 'isabel', 'zacarias', 'tio', 'tia', 'vizinho', 'velho'];
const GRUPO_F = ['vizinha', 'isabel', 'zacarias', 'tio'];   // o _foco dos planos de grupo: a fileira de trás (vizinho, velho) são figurantes não citados — aparecem só se couberem inteiros (regra 26)
// [regras 26/105] quem não está no _foco só é desenhado se cabe INTEIRO (lados e cabeça) no 1º, no meio e no último quadro do plano; senão sai do plano inteiro
const _camT = new THREE.PerspectiveCamera(42, W / H, 0.05, 900);
function cabeNoPlano(x, z, s = 1) { const A = _camArgs; if (!A) return true;
  for (const k of [0, 0.5, 1]) { _camT.position.set(...A.p0.map((v, i) => lerp(v, A.p1[i], k))); _camT.up.set(0, 1, 0); _camT.lookAt(...A.l0.map((v, i) => lerp(v, A.l1[i], k))); _camT.fov = lerp(A.fov, A.fov1, k); _camT.updateProjectionMatrix(); _camT.updateMatrixWorld();
    const yaw = Math.atan2(_camT.position.x - x, _camT.position.z - z), ax = Math.cos(yaw), az = -Math.sin(yaw);
    for (const sd of [-1, 1]) for (const h of [0.4, 1.6]) { const v = V3(x + sd * 0.47 * s * ax, h * s, z + sd * 0.47 * s * az).project(_camT); if (v.z >= 1 || Math.abs(v.x) > 0.985) return false; }
    const top = V3(x, 1.78 * s, z).project(_camT); if (top.y > 0.985) return false;
    // [regra 105] o rosto não pode ficar meio escondido atrás de quem está no _foco (mais perto da câmera)
    const F = V3(x, 1.42 * s, z).project(_camT), dF = _camT.position.distanceTo(V3(x, 1.4, z));
    for (const o of _foco) { const P = lugarFoco(o); if (!P || _camT.position.distanceTo(V3(P[0], 1.4, P[1])) > dF - 0.1) continue; const yo = Math.atan2(_camT.position.x - P[0], _camT.position.z - P[1]), ox = Math.cos(yo), oz = -Math.sin(yo);
      const a = V3(P[0] - 0.36 * ox, 0, P[1] - 0.36 * oz).project(_camT), b = V3(P[0] + 0.36 * ox, 1.85, P[1] + 0.36 * oz).project(_camT);
      if (F.x > Math.min(a.x, b.x) - 0.08 && F.x < Math.max(a.x, b.x) + 0.08 && F.y < Math.max(a.y, b.y) + 0.04) return false; } }
  return true; }
let _lugarT = 0; const lugarFoco = k => LUG[k] ? lugar(k, _lugarT) : null;
// [078 revisão 2 · regra 68] NUVEM cortada pela borda sai do plano inteiro: decidido com a câmera do 1º, do meio e do último quadro (margem de 5% da largura)
const _bxN = new THREE.Box3();
function nuvemFora(n, cams) { _bxN.setFromObject(n, true); let algumFora = false, algumDentro = false;
  for (const c of cams) for (const x of [_bxN.min.x, _bxN.max.x]) for (const y of [_bxN.min.y, _bxN.max.y]) for (const z of [_bxN.min.z, _bxN.max.z]) { const v = V3(x, y, z).project(c); if (v.z >= 1) continue; if (Math.abs(v.x) > 0.9 || Math.abs(v.y) > 0.97) algumFora = true; else algumDentro = true; }
  return algumFora && algumDentro; }
function nuvensDoPlano() { const A = _camArgs; if (!A) return; const cams = [0, 0.5, 1].map(k => { const c = _camT.clone(); c.position.set(...A.p0.map((v, i) => lerp(v, A.p1[i], k))); c.up.set(0, 1, 0); c.lookAt(...A.l0.map((v, i) => lerp(v, A.l1[i], k))); c.fov = lerp(A.fov, A.fov1, k); c.updateProjectionMatrix(); c.updateMatrixWorld(); return c; });
  for (const n of NUVENS) if (n.visible && nuvemFora(n, cams)) n.visible = false; }
function patio(nomes, fn, P_, t) { _lugarT = t; for (const k of nomes) { const [x, z] = lugar(k, t); if (!_foco.includes(k) && !cabeNoPlano(x, z)) continue; poe(k, x, z); P_(k, x, z, fn(k) || {}); } }
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  POEIRA.forEach(m => m.visible = false); LUA.visible = false; TABUA.visible = false; ROCHAS.forEach(r => r.visible = true); ACAC.forEach(m => m.visible = true); PEDRA_REF.visible = true;
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; for (const k in ESC) delete ESC[k];
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  NUVENS.forEach(n => n.visible = true); _fora = false; _inteiros = []; _aberto = false;
  _vestes = {}; _bencaos = []; _pares = []; _glowMed = []; _close = false; _orbe = null; _toqueMuro = null; _agua = null;
  _bebeMin = 0; _espanto = false; _espantoExc = []; _maoCasal = false; _tab = null; _dirK = null;
  CILS = []; _ci = 0; CIL_POOL.forEach(C => { C.set(0); C.setCorte(-99); }); CIL_G.set(0); CIL_G.setCorte(-99); POCAS.forEach(p => p.visible = false);
  let L;
  ESC.joaoMenino = 0.8;
  const P_ = (k, x, z, p = {}, luzc = L, y = 0) => pessoa(k, x, z, { e: 'calmo', blink: B(t, SEED[k]), look: 0, ...SOLTO_O, tabuaCinto: k === 'tio' && t < T_PEGA, ...p }, luzc, y);
  const quente = (k) => mixc(L, '#ffd890', k);
  const carinhoBebe = () => { if (_pose.isabel && _pose.isabel.e === 'ternura') _carinho.push({ k: 'isabel', alvo: cabecaBebe('isabel'), bebe: true }); };

  // [078] todos os planos do pátio desenham o grupo inteiro com patio(): quem cabe inteiro aparece, quem ficaria fatiado sai do plano (regras 26/105/113)
  const isaP = x => k => k === 'isabel' ? isa(x) : null;
  const resto = (k, def) => ({ e: 'serenoN', look: { vizinha: 0.4, tia: 0.2, tio: -0.4, vizinho: 0.3, velho: -0.3, zacarias: -0.3 }[k] ?? 0, ...def });
  // [078 revisão] luz de Isabel = brilho quente ATRÁS do embrulho do bebê (nunca acima da cabeça dela); medido nos dois lados do corpo, na altura do bebê (regra 42)
  const luzBebe = (o) => { if (o <= 0.001) return; glowPeito('isabel', o, 1.25, 552); glowPeito('isabel', 0.8 * o, 0.8, 552); if (o > 0.95) _glowMed.push({ k: 'isabel (bebê)', P: [poseCartao('isabel', 118, 560), poseCartao('isabel', 482, 560)] }); };
  const semNuvens = () => NUVENS.forEach(n => n.visible = false);
  if (t < 2.70) {
    // ——— 01 · "tipo assim, chegou a hora e Isabel": no pátio, Isabel (idosa, grávida) com a mão SOBRE a barriga desde o 1º quadro, olhando para ela com ternura. Nada de parto ———
    _cena = '01 hora'; _foco = ['isabel']; _alt = 0.40; _fora = true;
    L = ambiente(AMB.patio); semNuvens();
    const al = [LUG.isabel[0], 1.0, LUG.isabel[1]];
    camMove(t, 0, 2.70, pos(al, 10, 4.6, 0.35), pos(al, 8, 4.25, 0.3), al, al, 36);
    P_('isabel', ...LUG.isabel, { e: 'ternura', cabeca: 0, barriga: true, ...flexiona(SOLTO_O, BARRIGA, 1) });
  } else if (t < 4.85) {
    // ——— 02 · "— que todo mundo achava que nunca ia conseguir —": na aldeia, a vizinha cochicha para a moça, que balança a cabeça, triste; outros pares conversam atrás ———
    _cena = '02 duvida'; _foco = ['vizinha', 'moca']; _alt = 0.25; _fora = true; _pares = [['vizinha', 'moca']];
    L = ambiente(AMB.vila);
    const al = [VX, 1.05, 0.2];
    camMove(t, 2.70, 4.85, pos(al, -4, 6.4, 1.5), pos(al, -3, 6.15, 1.45), al, al, 36);
    const ng = (t > 4.05 && t < 4.75) ? 12 * Math.sin((t - 4.05) * 2 * Math.PI * 2.2) * Math.sin(Math.PI * (t - 4.05) / 0.7) : 0;
    P_('vizinha', VX - 0.42, 0.8, { e: 'sad', look: 0.5, cochicha: t > 2.85 && t < 4.4 });
    P_('moca', VX + 0.42, 0.8, { e: 'sad', look: -0.45, nega: ng });
    P_('f1', VX - 1.0, -3.4, { e: 'sad', look: 0.4 }); P_('f2', VX - 0.35, -3.6, { e: 'serenoN', look: -0.4 });
    P_('f3', VX + 0.35, -3.8, { e: 'sad', look: 0.4, ...encolhe(lin(t, 3.0, 0.4)) }); P_('f4', VX + 0.7, -3.6, { e: 'serenoN', look: -0.4 });
  } else if (t < 6.60) {
    // ——— 03 · "teve um bebê,": TÍTULO (≥ 40%). Isabel com o bebê já nascido, enrolado em panos, no colo (bebê ≥ 10% da altura); ela olha para ele ———
    _cena = '03 bebe'; _foco = ['isabel']; _alt = 0.40; _fora = true; _close = true; _bebeMin = 0.10;
    L = ambiente(AMB.patio); semNuvens();
    const al = [LUG.isabel[0], 1.22, LUG.isabel[1]];
    camMove(t, 4.85, 6.60, pos(al, 8, 2.75, 0.12), pos(al, 6, 2.55, 0.1), al, al, 34);
    patio(TODOS, k => k === 'isabel' ? isa({ blink: false }) : resto(k, {}), P_, t);
    carinhoBebe();
  } else if (t < 19.10) {
    // ——— 04 · "e a vizinhança inteira ficou em festa … na frente de todo mundo. No oitavo dia, geral já veio no automático querendo batizar o nome como Zacarias, igual o pai,":
    //      [078 revisão · regra 78] UM plano só (antes 04 + 05, jump cut em 13,50): a câmera chega devagar; a festa (braços abertos ABAIXO dos ombros, fala alegre) se acalma DENTRO do plano
    //      (12,6–13,2), a luz passa para a manhã do oitavo dia, e na cerimônia do nome (sem circuncisão) o tio mostra o bebê e depois Zacarias, palma para cima ———
    _cena = '04 festa nome'; _foco = GRUPO_F.slice(); _alt = 0.25; _fora = true; _aberto = true;
    L = ambiente(AMB.patio, AMB.manha, ease(t, 12.9, 14.2)); semNuvens();
    const al = [0.0, 1.0, -0.2];
    camMove(t, 6.60, 19.10, pos(al, -6, 7.9, 3.4), pos(al, 2, 7.0, 2.9), al, al, 38);
    const ab = lin(t, 7.85, 0.36) * (1 - lin(t, 12.65, 0.5)), look = { tio: -0.5, tia: 0.3, vizinha: 0.5, vizinho: 0.4, velho: -0.4 };
    const g1 = lin(t, 16.2, 0.4) * (1 - lin(t, 18.75, 0.35)), aceno = (t > 18.2 && t < 18.9) ? 14 * Math.sin(Math.PI * (t - 18.2) / 0.35) ** 2 : 0;
    patio(TODOS, k => k === 'isabel' ? isa({ e: t < 9.0 || t > 13.6 ? 'ternura' : 'alegre', cabeca: t < 9.0 || t > 13.6 ? -6 : 0, look: t < 9.0 || t > 13.6 ? 0 : 0.2 })
      : k === 'zacarias' ? { e: t < 13.6 ? 'ternura' : 'serenoN', cabeca: t < 13.6 ? -6 : 0, look: t < 13.6 ? 0 : 0.3 }
      : k === 'tio' ? { e: t < 13.0 ? fala(t, 8.3, 12.4, 'falaAlegre', 'alegre') : fala(t, 16.3, 18.9, 'falaAlegre', 'alegre'), look: t < 15 ? look.tio : lerp(-0.2, -0.6, ease(t, 17.3, 17.6)), ...(t < 14 ? vaiPara(SOLTO_O, FESTA, ab) : vaiPara(SOLTO_O, TU_CURTO_E, g1)) }
      : { e: t < 13.0 ? fala(t, 8.0 + (SEED[k] % 5) * 0.15, 12.4, 'falaAlegre', 'alegre') : 'alegre', look: look[k], aceno: t > 14 ? aceno : 0, ...vaiPara(SOLTO_O, FESTA, ab) }, P_, t);
    carinhoBebe();
  } else if (t < 22.90) {
    // ——— 06 · "e Isabel cortou na hora: 'não, vai chamar João'.": Isabel firme SEM raiva: olhos ABERTOS, sobrancelha neutra, boca de fala neutra (regra 39); a palma direita à frente do peito ———
    _cena = '06 nao'; _foco = ['isabel']; _alt = 0.40; _fora = true; _close = true; _bebeMin = 0.10;
    L = ambiente(AMB.manha); semNuvens();
    const al = [LUG.isabel[0], 1.22, LUG.isabel[1]];
    camMove(t, 19.10, 22.90, pos(al, -14, 2.8, 0.1), pos(al, -12, 2.65, 0.1), al, al, 34);
    const nao = lin(t, 19.62, 0.32) * (1 - lin(t, 22.35, 0.4));
    const ng = (t > 21.05 && t < 21.6) ? 9 * Math.sin((t - 21.05) * 2 * Math.PI * 2.4) * Math.sin(Math.PI * (t - 21.05) / 0.55) : 0;
    const e = t < 19.45 ? 'ternura' : fala(t, 21.10, 22.42, 'falaSerenoN', 'serenoN');
    patio(TODOS, k => k === 'isabel' ? isa({ e, blink: false, cabeca: e === 'ternura' ? -6 : 0, look: e === 'ternura' ? 0 : 0.35, nega: ng, ...vaiPara(COLO, COLO_NAO, nao) }) : resto(k, {}), P_, t);
    carinhoBebe();
  } else if (t < 27.00) {
    // ——— 07 · "o povo ficou 'ué, mas não tem ninguém na família com esse nome',": os parentes se olham, sem entender (perplexo, sem sorriso: regra 36); o tio fala e dá de ombros
    //      (palmas para cima JUNTO ao peito, cabeça inclinada) ———
    _cena = '07 ue'; _foco = GRUPO_F.slice(); _alt = 0.25; _fora = true; _espanto = true; _aberto = true;
    L = ambiente(AMB.manha); semNuvens();
    const al = [0.0, 1.0, -0.2];
    camMove(t, 22.90, 27.00, pos(al, -2, 7.9, 3.7), pos(al, -1, 7.6, 3.6), al, al, 36);
    const sh = lin(t, 24.75, 0.4) * (1 - lin(t, 26.45, 0.4));
    patio(TODOS, k => k === 'tio' ? { e: fala(t, 24.08, 26.40, 'falaConfuso', 'confuso'), look: -0.5, cabeca: 6 * sm(sh), ...encolhe(sh) }
      : k === 'zacarias' ? { e: 'serenoN', look: 0.3 } : k === 'isabel' ? isa({ e: 'serenoN', cabeca: 0, look: 0.3 })
      : { e: 'perplexo', look: { tia: 0.5, vizinha: 0.5, vizinho: 0.3, velho: -0.5 }[k] }, P_, t);
  } else if (t < 32.95) {
    // ——— 08 · "aí foram fazer sinais pro Zacarias, que tava mudo fazia tempo, pra ver se ele 'consertava' isso.": o tio vem para o lado de Zacarias e faz sinais NA FRENTE DO PRÓPRIO PEITO,
    //      sem tocar nele: aponta a própria boca, depois estende a palma para Zacarias (parando antes dele) e dá de ombros. Zacarias, mudo, de boca fechada, escuta ———
    _cena = '08 sinais'; _foco = ['tio', 'zacarias']; _alt = 0.40; _fora = true; _pares = [['tio', 'zacarias']];
    L = ambiente(AMB.manha); semNuvens();
    const al = [(LUG.zacarias[0] + TIO_FRENTE[0]) / 2, 1.1, 0.7];
    camMove(t, 27.00, 32.95, pos(al, 10, 4.9, 0.4), pos(al, 9, 4.7, 0.4), al, al, 36);
    const bo = lin(t, 27.95, 0.4) * (1 - lin(t, 28.95, 0.35)), s1 = lin(t, 29.25, 0.4) * (1 - lin(t, 30.25, 0.35)), s2 = lin(t, 30.6, 0.4) * (1 - lin(t, 32.3, 0.4));
    const tio = s2 > 0 ? encolhe(s2) : s1 > 0 ? vaiPara(SOLTO_O, TU_CURTO_E, s1) : { ...flexiona(SOLTO_O, BOCA_D, bo), dedo: bo > 0.6 }, anda = t >= T_TIO[0] && t < T_TIO[1];
    patio(TODOS, k => k === 'tio' ? { e: fala(t, 30.7, 32.25, 'falaConfuso', 'confuso'), look: -0.5, cabeca: 6 * sm(s2), ...tio, ...(anda ? passo(t, 7) : {}) }
      : k === 'zacarias' ? { e: 'serenoN', look: 0.45, aceno: (t > 29.55 && t < 30.2) ? 10 * Math.sin(Math.PI * (t - 29.55) / 0.65) : 0 }
      : k === 'isabel' ? isa({ e: 'serenoN', cabeca: 0, look: 0.4 }) : resto(k, { e: 'perplexo' }), P_, t);
  } else if (t < 34.70) {
    // ——— 09a · "ele pede uma tabuinha e escreve,": [revisão · regra 78] outro ângulo (de 3/4, pelo lado de Zacarias). Zacarias PEDE; o tio tira a tabuinha da faixa e a põe na palma dele;
    //      a tabuinha passa de mão em mão no MESMO plano (regras 46/47/102) e vira o desenho do cartão com o mesmo tamanho (regra 43); a mão esquerda pega o estilete ———
    _cena = '09a pede'; _foco = ['zacarias', 'tio']; _alt = 0.40; _fora = true; _close = true; _pares = [['tio', 'zacarias']];
    L = ambiente(AMB.manha); semNuvens();
    const [ZX, ZZ] = LUG.zacarias, [TX, TZ] = TIO_FRENTE;
    const al = [(ZX + TX) / 2, 1.2, ZZ];
    camAt(pos(al, 1, 3.95, 0.6), al, 33);   // [revisão · regra 78] de frente (as duas mãos no mesmo plano: a tabuinha passa sem salto), mas ~50% mais perto que o plano 08
    for (const k of TODOS) { if (k === 'zacarias' || k === 'tio') continue; const [x, z] = lugar(k, t); if (cabeNoPlano(x, z)) { poe(k, x, z); P_(k, x, z, k === 'isabel' ? isa({ e: 'serenoN', cabeca: 0, look: 0.4 }) : resto(k, { e: 'perplexo' })); } }
    poe('zacarias', ZX, ZZ); poe('tio', TX, TZ); _pose.zacarias = { lean: 0, aj: 0, sd: 0, bob: 0 }; _pose.tio = { lean: 0, aj: 0, sd: 0, bob: 0 };
    tabuinhaPasse(t, ZX, ZZ, TX, TZ, P_);
  } else if (t < 42.60) {
    // ——— 09b+10 · "bem seco e definitivo: 'o nome dele é João', e na mesma hora a voz dele volta, a língua solta,": [revisão · regra 78] UM plano só (antes 09b + 10, jump cut em 38,55).
    //      Close da tabuinha (≥ 10%): rabiscos ondulados sem letras, traço firme, guarda o estilete, ergue a tabuinha em "João" (rosto sereno, boca reta); a câmera GIRA (38,2–40,1) até o céu
    //      ficar atrás dele; a LUZ larga desce de fora do quadro atrás dos ombros; a boca se abre (falaAlegre) e ele ergue o rosto ———
    _cena = '09b escreve voz'; _foco = ['zacarias']; _alt = 0.40; _fora = true; _close = true;
    L = ambiente(AMB.manha); semNuvens();
    const [ZX, ZZ] = LUG.zacarias, gk = sm(clamp((t - 38.2) / 1.9)), al = [ZX + 0.05 * (1 - gk), lerp(1.22, 1.3, gk), ZZ];
    camAt(pos(al, lerp(-11, -88, gk) + (t < 38.2 ? -1 + 0.3 * (t - 34.7) : 0), lerp(2.3, 2.5, gk), -0.5), al, lerp(34, 36, gk));   // câmera baixa desde o início: o topo do quadro fica sempre no céu (sem faixa cinza na transição)
    poe('zacarias', ZX, ZZ);
    luzDesce('zacarias', 1, 40.70, t, { chegaVeste: false });
    const e = t < 40.75 ? 'serenoN' : fala(t, 40.95, 42.55, 'falaAlegre', 'alegre');
    P_('zacarias', ZX, ZZ, { ...zacTabua(t), e, blink: t > 38.2 && t < 40.9 ? false : B(t, SEED.zacarias), look: t < 36.9 ? 0 : t < 38.4 ? lerp(0, -0.55, ease(t, 36.95, 37.3)) : lerp(-0.55, 0, ease(t, 38.4, 39.0)), cabeca: 0, ergue: 0.6 * ease(t, 41.3, 41.8) }, quente(0.2 * ease(t, 40.6, 41.0)));
    if (t < 38.6) { _obj = ['tabuinha', () => tabAltura('zacarias')]; _objMin = 0.10; }
  } else if (t < 45.40) {
    // ——— 11 · "e ele começa a falar sem parar, louvando,": de mais longe: a mão esquerda abre com a palma para cima JUNTO ao peito (louvor), o rosto erguido; a luz larga no mesmo lugar ———
    _cena = '11 louva'; _foco = ['zacarias']; _alt = 0.40; _fora = true;
    L = ambiente(AMB.manha); semNuvens();
    const [ZX, ZZ] = LUG.zacarias, al = [ZX, 1.0, ZZ];
    camMove(t, 42.60, 45.40, pos(al, -84, 4.6, -0.15), pos(al, -82, 4.4, -0.15), al, al, 36);
    poe('zacarias', ZX, ZZ);
    luzDesce('zacarias', 1, 40.70, t, { chegaVeste: false });
    P_('zacarias', ZX, ZZ, { ...zacTabua(t), e: fala(t, 42.68, 45.30, 'falaAlegre', 'alegre'), blink: false, look: 0, ergue: 0.6 });   // (deste lado os outros ficariam entre a câmera e ele)
    if (_pose.zacarias) cards.zacarias.m.material.color.set(quente(0.2));
  } else if (t < 50.70) {
    // ——— 12 · "e todo mundo fica com aquele medo bom …": o grupo todo, espantado com reverência (perplexo, sem sorriso: regra 36), mão no peito, recuando um pouco;
    //      Zacarias louva com a MESMA luz larga atrás dele (eixo dentro do cartão dele; ninguém atrás) ———
    _cena = '12 medo bom'; _foco = GRUPO_F.slice(); _alt = 0.25; _fora = true; _espanto = true; _espantoExc = ['zacarias']; _aberto = true;
    L = ambiente(AMB.manha); semNuvens();
    const al = [0.2, 1.0, -0.3];
    camMove(t, 45.40, 50.70, pos(al, 6, 7.3, 3.35), pos(al, 5, 7.2, 3.3), al, al, 40);
    poe('zacarias', ...LUG.zacarias);
    luzDesce('zacarias', 1, 40.70, t, { chegaVeste: false });
    const pk = ease(t, 46.2, 46.6), rc = ease(t, 46.4, 47.2);
    patio(TODOS, k => k === 'zacarias' ? { ...zacTabua(t), e: fala(t, 45.45, 47.0, 'falaAlegre', 'alegre'), blink: false, look: 0, ergue: 0.6 }
      : k === 'isabel' ? isa({ e: 'perplexo', cabeca: 0, look: 0.4 })
      : { e: 'perplexo', look: { tio: -0.5, tia: 0.4, vizinha: 0.5, vizinho: 0.3, velho: -0.4 }[k], lean: -3 * rc,
      ...(['tia', 'velho', 'vizinha'].includes(k) ? peito(pk) : ['tio', 'vizinho'].includes(k) ? peitoD(pk) : {}) }, P_, t);
    if (_pose.zacarias) cards.zacarias.m.material.color.set(quente(0.2));
  } else if (t < 54.60) {
    // ——— 13 · "a região toda começa a comentar e a pergunta vira uma só:": na aldeia, a vizinha cochicha para a moça; atrás, outros pares conversam; em "pergunta" as duas dão de ombros
    //      (palmas para cima JUNTO ao peito, cabeça inclinada, bem afastadas uma da outra) ———
    _cena = '13 comentar'; _foco = ['vizinha', 'moca']; _alt = 0.25; _fora = true; _pares = [['vizinha', 'moca']]; _espanto = true;
    L = ambiente(AMB.vila);
    const al = [VX, 1.05, 0.2];
    camMove(t, 50.70, 54.60, pos(al, 12, 6.4, 1.7), pos(al, 11, 6.15, 1.65), al, al, 36);
    const sh = lin(t, 52.75, 0.4);
    const ombro = 12 * Math.sin(Math.PI * clamp((t - 52.95) / 0.3));   // "pergunta": os ombros sobem ~0,3 s (a cabeça afunda um pouco entre eles)
    P_('vizinha', VX - 0.48, 0.8, { e: 'perplexo', look: 0.5, aceno: ombro, cochicha: t > 50.9 && t < 52.45, cabeca: -8 * sm(sh), ...(t >= 52.45 ? encolhe(sh) : {}) });
    P_('moca', VX + 0.48, 0.8, { e: 'perplexo', look: -0.45, aceno: ombro, cabeca: 8 * sm(sh), ...encolhe(sh) });
    P_('f1', VX - 1.0, -3.4, { e: 'perplexo', look: 0.4, cochicha: t > 51.2 }); P_('f2', VX - 0.35, -3.6, { e: 'perplexo', look: -0.4 });
    P_('f3', VX + 0.35, -3.8, { e: fala(t, 51.0, 54.0, 'falaConfuso', 'confuso'), look: 0.4, ...encolhe(lin(t, 51.2, 0.4)) }); P_('f4', VX + 0.7, -3.6, { e: 'perplexo', look: -0.4 });
  } else if (t < 60.60) {
    // ——— 14 · "'que tipo de pessoa esse bebê vai ser?', porque dava pra sentir que tinha algo segurando essa criança.": Isabel com o bebê (≥ 10%), céu atrás; em "segurando" uma luz
    //      quente acende ATRÁS do embrulho do bebê (nunca acima da cabeça dela) ———
    _cena = '14 segurando'; _foco = ['isabel']; _alt = 0.40; _fora = true; _close = true; _bebeMin = 0.10;
    L = ambiente(AMB.patio); semNuvens();
    const al = [LUG.isabel[0], 1.22, LUG.isabel[1]];
    camMove(t, 54.60, 60.60, pos(al, -90, 2.75, -0.18), pos(al, -88, 2.55, -0.18), al, al, 34);
    patio(['isabel'], k => isa({ blink: false }), P_, t);
    luzBebe(ease(t, 58.45, 59.0));
    carinhoBebe();
  } else if (t < 64.90) {
    // ——— 15 · "aí Zacarias, tomado por um impulso muito forte, solta um discurso": Zacarias com a MESMA luz larga atrás; em "impulso" as duas palmas sobem para cima JUNTO ao peito
    //      (cotovelos abaixo dos ombros) e ele ergue o rosto; em "solta um discurso" começa a falar ———
    _cena = '15 impulso'; _foco = ['zacarias']; _alt = 0.40; _fora = true;
    L = ambiente(AMB.patio); semNuvens();
    const [ZX, ZZ] = LUG.zacarias, al = [ZX, 1.05, ZZ];
    camMove(t, 60.60, 64.90, pos(al, -90, 4.3, -0.2), pos(al, -88, 4.0, -0.2), al, al, 36);
    poe('zacarias', ZX, ZZ);
    luzDesce('zacarias', 1, 61.95, t, { chegaVeste: false });
    P_('zacarias', ZX, ZZ, { e: t < 62.0 ? 'serenoN' : fala(t, 64.04, 64.85, 'falaAlegre', 'alegre'), blink: false, look: 0, ergue: 0.7 * ease(t, 62.05, 62.55), ...encolhe(lin(t, 62.1, 0.45)) }, quente(0.2 * ease(t, 61.8, 62.2)));
  } else if (t < 70.35) {
    // ——— 16 · "dizendo que Deus tava visitando o povo, cumprindo promessa antiga, trazendo salvação,": o pátio inteiro; Zacarias fala com as palmas para cima e a MESMA luz atrás dele;
    //      em "Deus" todos erguem o rosto para a luz; em "salvação" sorriem ———
    _cena = '16 visita'; _foco = GRUPO_F.slice(); _alt = 0.25; _fora = true; _aberto = true;
    L = ambiente(AMB.patio); semNuvens();
    const al = [0.18, 1.0, -0.3];
    camMove(t, 64.90, 70.35, pos(al, 1, 8.1, 3.4), pos(al, 0, 7.95, 3.35), al, al, 38);
    poe('zacarias', ...LUG.zacarias);
    luzDesce('zacarias', 1, 61.95, t, { chegaVeste: false });
    const er = ease(t, 65.6, 66.1) * (1 - ease(t, 68.2, 68.7)), sorri = t >= 68.95;
    patio(TODOS, k => k === 'isabel' ? isa({ e: sorri ? 'alegre' : 'serenoN', cabeca: 0, look: 0.3, ergue: er })
      : k === 'zacarias' ? { e: fala(t, 64.96, 70.3, 'falaAlegre', 'alegre'), look: 0, ergue: 0.7, ...encolhe(1), blink: false }
      : { e: sorri ? 'alegre' : 'perplexo', look: { tio: -0.5, tia: 0.4, vizinha: 0.5, vizinho: 0.3, velho: -0.4 }[k] * (1 - er), ergue: er }, P_, t);
    cards.zacarias.m.material.color.set(quente(0.2));
  } else if (t < 73.75) {
    // ——— 17 · "e vira pro bebê tipo 'você vai preparar o caminho,": Zacarias VIRA a cabeça e o olhar para o bebê (70,5) e se inclina para ele; "você" = palma para cima na direção do bebê,
    //      parando LONGE da mão de Isabel (≥ 5% da largura: nada de casal de mãos dadas, regra 37) e do rosto do bebê (regra 31); nenhuma piscada ———
    _cena = '17 voce'; _foco = ['isabel', 'zacarias']; _alt = 0.40; _fora = true; _close = true; _pares = [['isabel', 'zacarias']]; _maoCasal = true;
    L = ambiente(AMB.patio); semNuvens();
    const al = [(LUG.isabel[0] + LUG.zacarias[0]) / 2, 1.2, 0.7];
    camMove(t, 70.35, 73.75, pos(al, 4, 4.3, 0.15), pos(al, 3, 4.1, 0.15), al, al, 36);
    const vira = ease(t, 70.45, 70.95), tu = lin(t, 71.45, 0.4);
    patio(TODOS, k => k === 'isabel' ? isa({ e: 'ternura' })
      : k === 'zacarias' ? { e: fala(t, 71.90, 73.70, 'falaAlegre', 'alegre'), blink: false, look: lerp(0.1, -0.8, vira), cabeca: -14 * vira, lean: -5 * vira, ...vaiPara(SOLTO_O, TU_BEBE, tu) } : resto(k, { e: 'alegre' }), P_, t);
    carinhoBebe();
  } else if (t < 77.30) {
    // ——— 18 · "vai acordar quem tá na sombra, vai apontar paz'.": o bebê de perto (≥ 10%), céu atrás: em "acordar" ele abre os olhos; a luz quente acende ATRÁS do embrulho do bebê ———
    _cena = '18 acordar'; _foco = ['isabel']; _alt = 0.40; _fora = true; _close = true; _bebeMin = 0.10;
    L = ambiente(AMB.patio); semNuvens();
    const al = [LUG.isabel[0], 1.15, LUG.isabel[1]];
    camMove(t, 73.75, 77.30, pos(al, -90, 2.45, -0.15), pos(al, -88, 2.3, -0.15), al, al, 34);
    patio(['isabel'], k => isa({ blink: false, bebeAcordado: t >= 74.0 }), P_, t);
    luzBebe(ease(t, 74.45, 75.0));
    carinhoBebe();
  } else if (t < 79.10) {
    // ——— 19 · "e o mais doido é que João": no deserto, João MENINO caminha da esquerda para a direita (câmera fixa, ≥ 1/3 da largura), passando pela pedra de referência; o corte vem em "cresce" ———
    _cena = '19 menino'; _foco = ['joaoMenino']; _alt = 0.25; _fora = true;
    L = ambiente(AMB.deserto);
    const al = [REF[0], 0.95, -0.9];
    camAt(pos(al, 0, 7.0, 0.35), al, 36);
    const x = lerp(REF[0] - 0.9, REF[0] + 0.9, (t - 77.30) / 1.8), z = -0.9;
    P_('joaoMenino', x, z, { e: 'serenoN', look: 0.4, ...passo(t, 8.5) });
    _partida = { joaoMenino: proj(x, 0.6, z)[0] }; _dirK = { k: 'joao', x: proj(x, 0.6, z)[0] };
  } else if (t < 82.70) {
    // ——— 20 · "cresce, fica forte por dentro, e vai viver no deserto": João MOÇO (mesmo sentido, regra 104) passa pela mesma pedra (bem maior que ela agora); em "por dentro" uma luz quente
    //      acende ATRÁS do peito ———
    _cena = '20 moco'; _foco = ['joao']; _alt = 0.25; _fora = true;
    L = ambiente(AMB.deserto);
    const al = [REF[0], 1.0, -0.9];
    camAt(pos(al, -6, 8.2, 0.6), al, 38);
    const x = lerp(REF[0] - 1.05, REF[0] + 1.05, (t - 79.10) / 3.6), z = -0.9;
    P_('joao', x, z, { e: 'serenoN', look: 0.4, ...passo(t, 6.2) });
    const gk = ease(t, 80.45, 80.85); if (gk > 0) { glowPeito('joao', gk, 1.0, 560); if (gk > 0.95) _glowMed.push({ k: 'joao (por dentro)', P: [poseCartao('joao', 120, 600), poseCartao('joao', 480, 600)] }); }
    _partida = { joao: proj(x, 0.9, z)[0] }; _dirK = { k: 'joao', x: proj(x, 0.9, z)[0] };
  } else {
    // ——— 21 · "até o dia certo de aparecer — como se a vida inteira dele fosse uma espera carregada de sentido.": ao entardecer DOURADO (sem virar vinho), João parado com o cajado
    //      (mais alto que a cabeça, por fora do rosto) olha o horizonte e ergue o rosto; nada cortado nas bordas (sem pedras nem acácia neste plano); a câmera chega devagar ———
    _cena = '21 espera'; _foco = ['joao']; _alt = 0.40; _fora = true;
    L = ambiente(AMB.desTarde, AMB.ouro, ease(t, 83.2, 88.2));
    ROCHAS.forEach(r => r.visible = false); ACAC.forEach(m => m.visible = false); PEDRA_REF.visible = false;
    const al = [DX + 3.0, 1.15, 1.5];
    camMove(t, 82.70, DUR, pos(al, 20, 4.4, -0.15), pos(al, 14, 3.6, -0.2), al, al, 36);
    P_('joao', DX + 3.0, 1.5, { e: 'serenoN', look: lerp(0.45, 0.1, ease(t, 85.5, 86.5)), ergue: 0.5 * ease(t, 85.8, 86.6), cajado: true, cajadoTopo: 40, ...SOLTO_O, ...ikFora(-1, 70, 610) });
  }

  nuvensDoPlano();
  if (TESTE) testeQuebra(TESTE, t);
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) { for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false); for (const C of [...CIL_POOL, CIL_G]) C.G.visible = false; }
  R.render(scene, cam);
}
const ALEGRIA_C = { ...ikFora(-1, 128, 500), ...ikFora(1, 472, 500), palmas: true };   // festa: as duas palmas abertas para os lados, na altura do peito, cotovelos baixos (regra 3)

// ——— [078] a TABUINHA de Zacarias ———
//   linha do tempo (09a → 09b → 10 → 11): pede (33,05) · o tio a traz (33,50–34,00) · encosta na palma (34,00) · dona = Zacarias (34,05) · vira desenho (34,10) ·
//   a mão esquerda pega o estilete (34,15–34,40) · escreve (34,55–35,90) · traço firme (35,90–36,05) · guarda o estilete (36,10–36,50) · ergue a tabuinha (36,95–37,35)
const T_PEGA = 33.32, T_ENC = 34.00, T_DONO = 34.05, T_2D = 34.10, T_ESC0 = 34.55, T_ESC1 = 35.90;
const PALMA_Z = [400, 572];   // a palma direita de Zacarias (no cartão) sob a tabuinha
const escK = t => clamp((t - T_ESC0) / (T_ESC1 - T_ESC0));
function zacTabua(t) {   // a pose de Zacarias com a tabuinha desenhada (de T_2D em diante)
  const ergue = ease(t, 36.95, 37.35), hy = PALMA_Z[1] - 44 * ergue, pd = { ...SOLTO_O, ...ikFora(1, PALMA_Z[0], hy), concha: false };
  const G = tabGeo(PALMA_Z[0], PALMA_Z[1]), est = [G.x0 + 42, G.y0 + 6], mE = [est[0] - TAB_MAO[0] + 8, est[1] + TAB_MAO[1]];   // onde a mão esquerda pega o estilete (encostada nele)
  const k = escK(t), ponta = tabPonta(PALMA_Z[0], PALMA_Z[1], k), mW = [ponta[0] - TAB_MAO[0], ponta[1] + TAB_MAO[1]];
  const solto = bracoPos(_angPad(SOLTO_O), -1).mao;
  let alvo, estilete = 'tabua', escreve = false;
  if (t < 34.15) alvo = solto;
  else if (t < 34.40) { const q = sobeCubo((t - 34.15) / 0.25); alvo = [lerp(solto[0], mE[0], q), lerp(solto[1], mE[1], q)]; }
  else if (t < T_ESC0) { const q = (t - 34.40) / (T_ESC0 - 34.40), p0 = tabPonta(PALMA_Z[0], PALMA_Z[1], 0); alvo = [lerp(mE[0], p0[0] - TAB_MAO[0], q), lerp(mE[1], p0[1] + TAB_MAO[1], q)]; estilete = 'mao'; escreve = true; }
  else if (t < 36.05) { alvo = t < T_ESC1 ? mW : [mW[0], mW[1] - 10 * Math.sin(Math.PI * clamp((t - T_ESC1) / 0.15))]; estilete = 'mao'; escreve = true; }   // o traço firme do fim: a mão bate e volta
  else if (t < 36.45) { const q = sobeCubo((t - 36.05) / 0.40); alvo = [lerp(mW[0], mE[0], q), lerp(mW[1], mE[1], q)]; estilete = 'mao'; escreve = true; }
  else if (t < 36.85) { alvo = null; escreve = (t - 36.45) / 0.40 < 0.6; }
  else alvo = solto;
  if (TESTE === 'escreveLonge' && t > 35.0 && t < 35.8) alvo = [alvo[0] + 60, alvo[1] + 40];
  const ram = ramoDe({ ...SOLTO_O, ...ikFora(-1, mE[0], mE[1]) }, -1), mE0 = ikRamo(-1, mE[0], mE[1], ram);
  const me = alvo ? ikRamo(-1, alvo[0], alvo[1], ram) : (() => { const q = clamp((t - 36.45) / 0.40), k1 = sm(clamp(q / 0.55)), k2 = sm(q); return { armL: lerp(mE0.armL, 0.3, k1), bendL: lerp(mE0.bendL, -0.3, k2) }; })();   // desce por DENTRO: o cotovelo volta para junto do corpo antes de a mão passar pelo quadril (regras 4/82)
  const o = { ...pd, ...me, tabua: { k, estilete, escreve: escreve || estilete === 'mao', mao: 'd', ergue } };
  if (t >= 43.85) { const a = encolhe(lin(t, 43.85, 0.45), 'e'); Object.assign(o, { armL: a.armL, bendL: a.bendL, faL: a.faL, concha: a.concha }); }   // [11 · revisão] louvando: a palma esquerda para cima JUNTO ao peito (cotovelo ao lado do corpo)
  _tab = { dono: 'zacarias', d2: true, k, escreve: o.tabua.escreve && t >= T_ESC0 && t < T_ESC1, ponta, palmaY: hy };
  return o;
}
// 09a: Zacarias pede; o tio traz a tabuinha pela borda DIREITA e a encosta na palma direita de Zacarias; a dona troca com as duas mãos encostadas
function tabuinhaPasse(t, ZX, ZZ, TX, TZ, P_) {
  const pede = { ...flexiona(SOLTO_O, PEDE, ease(t, 33.0, 33.4)), concha: t > 33.25 ? 'd' : false };   // a palma sobe por DENTRO (cotovelo junto do corpo: regras 4/82)
  const mime = t > 33.30 && t < 33.85 ? 1 : 0, mk = lin(t, 33.10, 0.25) * (1 - lin(t, 33.80, 0.25));   // o dedo esquerdo "escreve" na palma direita
  const dedoAlvo = [352 + 12 * Math.sin((t - 33.3) * 22), 548 + 6 * Math.cos((t - 33.3) * 15)], solto = bracoPos(_angPad(SOLTO_O), -1).mao;
  const ram = ramoDe({ ...SOLTO_O, ...ikFora(-1, 372, 548) }, -1), dE = ikRamo(-1, lerp(solto[0], dedoAlvo[0], sobeCubo(mk)), lerp(solto[1], dedoAlvo[1], sobeCubo(mk)), ram);
  // a palma de Zacarias no mundo (onde a tabuinha vai pousar) e o ponto da borda direita (onde o tio segura) nesse instante final
  const Pz = poseCartao('zacarias', PALMA_Z[0], PALMA_Z[1]), up = V3(0, 1, 0), R = camR();
  const fimTio = Pz.clone().addScaledVector(R, 0.10).addScaledVector(up, 0.14);
  const [fu, fv] = uvVis('tio', fimTio), iniTio = [232, 566], cinto = TAB_CINTO;
  const ramT = ramoDe({ ...SOLTO_O, ...ikFora(-1, fu, fv) }, -1), ramC = 1;   // ramC: o cotovelo por DENTRO ao descer até a faixa (nada de "mão no quadril")
  let tioArm;
  if (t < T_PEGA) { const q = sobeCubo(lin(t, 33.02, 0.30)); tioArm = ikRamo(-1, lerp(solto[0], cinto[0], q), lerp(solto[1], cinto[1], q), ramC); }   // a mão desce até a borda da tabuinha da faixa
  else if (t < 33.68) { const q = sm((t - T_PEGA) / 0.36); tioArm = ikRamo(-1, lerp(cinto[0], iniTio[0], q), lerp(cinto[1], iniTio[1], q), ramC); }   // tira da faixa e ergue
  else if (t < 34.10) { const q = sm(clamp((t - 33.68) / 0.32)), w = [lerp(iniTio[0], fu, q), lerp(iniTio[1], fv, q)]; tioArm = ikRamo(-1, w[0], w[1], q < 0.5 ? ramC : ramT); }   // leva até a palma de Zacarias
  else { const q = sobeCubo(lin(t, 34.10, 0.40)); tioArm = ikRamo(-1, lerp(fu, solto[0], q), lerp(fv, solto[1], q), ramT); }
  P_('tio', TX, TZ, { e: 'serenoN', look: -0.5, ...SOLTO_O, ...tioArm, segura: t >= T_PEGA && t < T_DONO });
  if (t < T_2D) {
    P_('zacarias', ZX, ZZ, { e: 'serenoN', look: 0.4, ...pede, armL: dE.armL, bendL: dE.bendL, dedoE: mk > 0.5 && mime, segura: t >= T_DONO, escreve: mk > 0.01 });
    // a tabuinha 3D: na mão do tio (borda direita) até T_DONO; depois na palma de Zacarias
    const [hu, hv] = bracoPos(_angPad(_pose.tio.arms), -1).mao, Ht = poseCartao('tio', hu, hv);
    const C = t < T_DONO ? Ht.clone().addScaledVector(R, -TAB_W * 0.001) : poseCartao('zacarias', PALMA_Z[0], PALMA_Z[1]).addScaledVector(R, -0.076).addScaledVector(up, 0.14);
    if (t >= T_PEGA) { TABUA.visible = true; TABUA.position.copy(frente(C, 0.03)); TABUA.quaternion.copy(cam.quaternion);
    _tab = { dono: t < T_DONO ? 'tio' : 'zacarias', d2: false, grip: t < T_DONO ? Ht : Pz }; }
    _dar = { nome: 'tabuinha', obj: TABUA, destino: frente(poseCartao('zacarias', PALMA_Z[0], PALMA_Z[1]).addScaledVector(R, -0.076).addScaledVector(up, 0.14), 0.03), palavra: T_ENC, desde: T_PEGA, dono: t < T_DONO ? 'tio' : 'zacarias', recebe: 'zacarias', alt: () => altObj(TABUA) };
  } else P_('zacarias', ZX, ZZ, { e: 'serenoN', look: lerp(0.4, 0, ease(t, 34.2, 34.6)), ...zacTabua(t) });
  if (t >= T_PEGA) { _obj = ['tabuinha', () => _tab && _tab.d2 ? tabAltura('zacarias') : altObj(TABUA)]; _objMin = 0.10; }
}
// altura na tela da tabuinha desenhada (cantos do retângulo no cartão)
function tabAltura(k) { const po = _pose[k]; if (!po || !po.arms) return 0; const [hx, hy] = bracoPos(po.arms, 1).mao, G = tabGeo(hx, hy);
  const a = poseCartao(k, G.cx, G.y0), b = poseCartao(k, G.cx, G.y0 + G.h); return Math.abs(proj(a.x, a.y, a.z)[1] - proj(b.x, b.y, b.z)[1]) / 2; }

// casos que PRECISAM falhar, um por regra da AUDIT (node scratchpad/078/audit-teste.mjs historias/078-nascimento-joao <teste> <a> <b>)
function testeQuebra(T, t) {
  if (T === 'nuvemCortada' && _cena.startsWith('21')) { const n = NUVENS.find(n => n.visible); if (n) { const R = camR(), P = cam.position.clone().add(cam.getWorldDirection(V3(0, 0, 0)).multiplyScalar(120)); const hw = 120 * Math.tan(cam.fov * Math.PI / 360) * W / H; n.position.copy(P.addScaledVector(R, -hw)).setY(n.position.y); } }
  if (T === 'bebePequeno' && _cena.startsWith('03')) camAt([cam.position.x, cam.position.y + 0.4, cam.position.z + 3.5], [_alvo.x, _alvo.y, _alvo.z], cam.fov);
  if (T === 'bebeTapado' && _cena.startsWith('03')) { const H0 = cabecaBebe('isabel'), d = cam.position.clone().sub(H0).setY(0).normalize(), Q = H0.clone().addScaledVector(d, 0.7); poe('tio', Q.x, Q.z); pessoa('tio', Q.x, Q.z, { e: 'calmo', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bebeSemCabeca' && _cena.startsWith('03')) camAt([cam.position.x - 0.9, cam.position.y, cam.position.z], [_alvo.x - 0.9, _alvo.y, _alvo.z], cam.fov);
  if (T === 'maoBebe' && _cena.startsWith('17') && _pose.zacarias) { const H0 = cabecaBebe('isabel'); _maos.zacarias = [H0.clone()]; }
  if (T === 'tabuaLonge' && _cena.startsWith('09a') && TABUA.visible) TABUA.position.x += 0.2;
  if (T === 'tabuaCorte' && _cena.startsWith('09a')) { _tab = null; TABUA.visible = false; }
  if (T === 'tabuaSalta' && _cena.startsWith('09a') && TABUA.visible && t > 33.7) TABUA.scale.setScalar(1 + 0.5 * (Math.floor(t * 30) % 2)); else TABUA.scale.setScalar(1);
  if (T === 'zacFala' && _cena.startsWith('08') && _pose.zacarias) _pose.zacarias.e = 'falaAlegre';
  if (T === 'sorriEspanto' && _cena.startsWith('12') && _pose.tia) _pose.tia.e = 'alegre';
  if (T === 'isabelFirme' && _cena.startsWith('06') && _pose.isabel) _pose.isabel.e = 'firme';
  if (T === 'semGrupo' && _cena.startsWith('07')) { for (const k of ['tia', 'vizinha', 'velho', 'vizinho', 'isabel']) cards[k].m.visible = false; _foco = ['tio', 'zacarias']; }
  if (T === 'dirInvertida' && _cena.startsWith('20') && _dirK) _dirK.x = -_dirK.x;
  if (T === 'corteBrilho' && _cena.startsWith('13')) { hemi.intensity *= 0.3; key.intensity *= 0.3; skyMat.uniforms.top.value.multiplyScalar(0.3); skyMat.uniforms.hor.value.multiplyScalar(0.3); }
  if (T === 'altZero' && _cena.startsWith('04')) _alt = 0;
  if (T === 'carinhoLente' && _cena.startsWith('03') && _pose.isabel) { _pose.isabel.cabeca = 0; _pose.isabel.e = 'alegre'; }
  if (T === 'aresta' && _cena.startsWith('01')) { const P = topoCartao('isabel'), d = P.clone().sub(cam.position); d.y = 0; d.normalize(); const E = P.clone().addScaledVector(d, 2.5); if (!window._arT) { ARESTAS.push([E.x, E.z, 0, 6]); window._arT = ARESTAS.length; } else ARESTAS[window._arT - 1] = [E.x, E.z, 0, 6]; }
  if (T === 'boca' && _cena.startsWith('08')) { const Z = cards.zacarias.m.position; poe('vizinho', Z.x + 0.05, Z.z + 0.9); pessoa('vizinho', Z.x + 0.05, Z.z + 0.9, { e: 'calmo', ...SOLTO_O }, '#ffffff'); }
  if (T === 'chaoMorto' && _cena.startsWith('01')) { PRACA_CHAO.material.map = null; PRACA_CHAO.material.color.set('#d8c49a'); PRACA_CHAO.material.needsUpdate = true; camAt([cam.position.x, 3.6, cam.position.z + 2], [_alvo.x, 0.0, _alvo.z + 1.2], 38); }
  if (T === 'cortado' && _cena.startsWith('01')) cards.isabel.m.position.x -= 1.2;
  if (T === 'citado' && _cena.startsWith('01')) _foco = [];
  if (T === 'fatia' && _cena.startsWith('03')) { const Q = cards.isabel.m.position; poe('moca', Q.x + 0.7, Q.z - 0.3); pessoa('moca', Q.x + 0.7, Q.z - 0.3, { e: 'calmo', ...SOLTO_O }, '#ffffff'); }
  if (T === 'cabecaFora' && _cena.startsWith('04')) camAt([cam.position.x, cam.position.y, cam.position.z], [_alvo.x, _alvo.y - 3.4, _alvo.z], cam.fov);
  if (T === 'ceuFaixa' && _cena.startsWith('01')) { skyMat.uniforms.hor.value.setRGB(0.42, 0.42, 0.43); skyMat.uniforms.top.value.setRGB(0.40, 0.40, 0.41); }
  if (T === 'cotoveloVira' && _cena.startsWith('17') && t > 72.5 && _pose.zacarias) { const Pp = _pose.zacarias.arms, m = bracoPos(Pp, -1).mao, s0 = ramoDe(Pp, -1); Object.assign(Pp, ikRamo(-1, m[0], m[1], -s0)); }
  if (T === 'antebracoX' && _cena.startsWith('15') && _pose.zacarias && t > 63) Object.assign(_pose.zacarias.arms, ikRamo(-1, 340, 520, -1), ikRamo(1, 260, 520, 1), { faL: 1, faR: 1 });
  if (T === 'ombroT' && _cena.startsWith('15') && _pose.zacarias && t > 63) Object.assign(_pose.zacarias.arms, { armL: Math.PI / 2, bendL: -Math.PI, faL: 0.5 });
  if (T === 'maoCasal' && _cena.startsWith('17') && _pose.zacarias && t > 72) cards.zacarias.m.position.x = cards.isabel.m.position.x + 0.45;
  if (T === 'bebeLuzCabeca' && _cena.startsWith('14') && t > 59.2) { const T0 = topoCartao('isabel'); const m = glowT('p', T0.x, T0.y + 0.1, T0.z, 0.6, 0.9); }
  if (T === 'colunaBorda' && _cena.startsWith('09b') && CILS[0]) CILS[0].G.position.addScaledVector(camR(), 1.0);
  if (T === 'luzCabeca' && _cena.startsWith('09b') && CILS[0]) { const F = topoCartao('zacarias'), d = cam.position.clone().sub(F).setY(0).normalize(); CILS[0].G.position.x = F.x + d.x * 0.25; CILS[0].G.position.z = F.z + d.z * 0.25; }
  if (T === 'luzFraca' && _cena.startsWith('12')) { for (const C of CIL_POOL) if (C.o > 0.5) { const o = C.o; C.set(0.06); C.o = o; } }
  if (T === 'piscaChave' && _cena.startsWith('03') && Math.abs(t - 5.84) < 0.05 && _pose.isabel) _pose.isabel.blink = true;
  if (T === 'quadril' && _cena.startsWith('04') && _pose.vizinha) Object.assign(_pose.vizinha.arms, { faL: 1, faR: 1 }, ikFora(-1, 170, 640), ikFora(1, 430, 640));
  if (T === 'partidaCurta' && _cena.startsWith('19') && _partida) _partida.joaoMenino *= 0.2;
  if (T === 'glowFraco' && (_cena.startsWith('20') || _cena.startsWith('14'))) POOLS.q.forEach(m => { if (m.visible) m.material.opacity *= 0.12; });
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
  { const a = _brAnt; if (a && a.cena !== r.cena && t - a.t > 0 && t - a.t < 0.05 && Math.abs(r.brilho - a.b) > 30) r.caixas.push(`CORTE com salto de brilho ${a.b.toFixed(0)} → ${r.brilho.toFixed(0)} (> 30)`); _brAnt = { t, cena: r.cena, b: r.brilho }; }
  // [078 · regras 15/104] BRILHO em janela deslizante de 0,5 s, ATRAVESSANDO os cortes: |Δ| > 30 entre quaisquer dois quadros a ≤ 0,5 s = ERRO
  { if (!window._brH || t < window._brH.t) window._brH = { t, h: [] }; const hh = window._brH; hh.t = t; hh.h = hh.h.filter(q => t - q.t <= 0.5 + 1e-6 && t - q.t > 1e-6);
    const pior = hh.h.reduce((m, q) => Math.abs(r.brilho - q.b) > Math.abs(m.d) ? { d: r.brilho - q.b, q } : m, { d: 0, q: null });
    if (Math.abs(pior.d) > 30) r.caixas.push(`BRILHO varia ${Math.abs(pior.d).toFixed(0)} em ${(t - pior.q.t).toFixed(2)} s (${pior.q.cena} → ${r.cena}; > 30 em 0,5 s)`); hh.h.push({ t, b: r.brilho, cena: r.cena }); }   // [076 revisão · regra 15] brilho dos dois lados do corte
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
