// ═════════ [125] LUGARES NOVOS (longe dos herdados: um chão nunca invade o outro) ═════════
// o DESERTO ao pé do HOREB (x = HB): areia parda, o MONTE de rocha ao fundo (o Horeb), um paredão baixo de rocha ESCURA atrás da sarça (o fundo escuro do fogo:
//   regras 42/91) e a SARÇA (a moita verde) à direita do caminho; a TENDA de Jetro mais à esquerda (x = HB − 30); o EGITO da visão (x = EG): areia, pilhas de tijolo de
//   barro e as pirâmides ao longe (nada de capataz nem chicote); a TERRA BOA da visão é o pasto verde de 115 (PX)
const HB = 2600, EG = 3400;
// a textura de ROCHA de 112-elias-brisa (copiada sem mudar o desenho)
const rochaTx = (cor, rep) => textura(cor, g => { for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,230,200' : '90,62,40'},${.07 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 6 + rnd(i) * 30, 4 + rnd(i + 1) * 12, rnd(i * 5) * 3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(80,52,32,.35)'; g.lineWidth = 4; for (let i = 0; i < 26; i++) { const x = rnd(i * 17) * 512, y = rnd(i * 19) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 30, y + 10 * rnd(i), x + 50 + 40 * rnd(i * 3), y + 22 * (rnd(i * 2) - 0.5)); g.stroke(); } }, rep);
const SARCA = V3(HB + 1.6, 0, -1.9);
// [r4 · 2 · regra 28] o perfil do PAREDÃO (a face da frente em z = PAREDE_Z): a aresta de cima é o horizonte atrás da sarça; o brilho do fogo fica ABAIXO dela
const PAREDE_Z = -5.2, PAREDE_PERFIL = [[-26, 0], [-24, 1.2], [-18, 1.7], [-12, 2.2], [-6, 2.5], [-1, 2.7], [3, 2.6], [7, 2.3], [12, 2.0], [18, 1.6], [24, 1.0], [28, 0]];
let TETO_BRILHO = 0.015;   // a folga (fração da altura do quadro) entre a borda do brilho do fogo e a aresta do paredão na tela
// a aresta de cima do paredão NA TELA (proj: x, y de −1 a 1), ordenada por x
function arestaParede() { const pts = []; for (let i = 0; i < PAREDE_PERFIL.length - 1; i++) { const [a, ya] = PAREDE_PERFIL[i], [b, yb] = PAREDE_PERFIL[i + 1];
    for (let k = 0; k < 8; k++) { const u = k / 8, q = proj(HB + a + (b - a) * u, ya + (yb - ya) * u, PAREDE_Z); if (q[2] < 1) pts.push([q[0], q[1]]); } }
  return pts.sort((p, q) => p[0] - q[0]); }
function arestaY(pts, x) { if (!pts.length || x < pts[0][0] || x > pts[pts.length - 1][0]) return null; for (let i = 1; i < pts.length; i++) if (pts[i][0] >= x) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return x1 - x0 < 1e-9 ? y0 : y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return null; }
// a borda (elipse) de um quad de brilho voltado para a câmera, na tela: os pontos da metade de CIMA
function bordaBrilho(m, sy = m.scale.y, base = null) { const up = V3(0, 1, 0).applyQuaternion(cam.quaternion), rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), C = base ? base.clone().addScaledVector(up, sy / 2) : m.position.clone();
  return [15, 40, 65, 90, 115, 140, 165].map(a => { const r = a * Math.PI / 180, P = C.clone().addScaledVector(up, Math.sin(r) * sy / 2).addScaledVector(rt, Math.cos(r) * m.scale.x / 2); return proj(P.x, P.y, P.z); }); }
// [r4 · 2] o brilho do fogo NUNCA passa da aresta do paredão (não vira um sol nascendo atrás da rocha): com a câmera já posta, cada quad do brilho encolhe na ALTURA
//   (a base fica onde está: o chão continua fora dele, regra 140) até a metade de cima da elipse ficar TETO_BRILHO abaixo da aresta na tela
function brilhoSobParede() { if (!_fogoS || !_fogoS.gs) return; const pts = arestaParede(); if (!pts.length) return; const up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  for (const m of _fogoS.gs) { if (!m) continue; const base = m.position.clone().addScaledVector(up, -m.scale.y / 2); let sy = m.scale.y;
    const sx0 = m.scale.x, sy0 = sy;   // (encolhe a LARGURA junto: a peça continua alongada, nunca disco, regra 28)
    for (let it = 0; it < 200; it++) { m.scale.x = sx0 * sy / sy0; if (bordaBrilho(m, sy, base).every(q => { const yA = arestaY(pts, q[0]); return yA === null || q[2] >= 1 || q[1] <= yA - 2 * TETO_BRILHO; })) break; sy *= 0.985; }
    m.scale.x = sx0 * sy / sy0; m.scale.y = sy; m.position.copy(base).addScaledVector(up, sy / 2); } }
let HOREB_M = null, PICO_M = null;   // [r3] pico deslocado e ombro à direita (não lê como pirâmide) · [r2 · 5] o Horeb largo (todos os planos) e o Horeb inteiro de longe (só no 24)   // o pé da sarça (o centro da moita no chão)
// o perfil de um MORRO de rocha extrudado (pontos [dx, y]), com a textura no tamanho do mundo (UV da Shape = metros)
function morroRocha(x0, z0, perfil, fundo, cor, rep, parent = scene) { const S = new THREE.Shape(); S.moveTo(x0 + perfil[0][0], -0.5); for (const [dx, y] of perfil) S.lineTo(x0 + dx, y); S.lineTo(x0 + perfil[perfil.length - 1][0], -0.5); S.lineTo(x0 + perfil[0][0], -0.5);
  const geo = new THREE.ExtrudeGeometry(S, { depth: fundo, bevelEnabled: false, curveSegments: 4 }); geo.translate(0, 0, -fundo); const mat = toon('#ffffff', { map: rochaTx(cor, 1) }); mat.map.repeat.set(rep, rep);
  const m = new THREE.Mesh(geo, mat); m.position.set(0, 0, z0); parent.add(m); return m; }
{ add(scene, new THREE.Mesh(box(170, 0.06, 170), toon('#ffffff', { map: terraTx('#c8a676', 22) })), HB - 20, 0, -20, 0);
  // o HOREB: o monte de rocha parda ao fundo, NUNCA acima de 10,2 m (o topo do quadro dos planos do Horeb fica no CÉU: rocha e céu misturados na faixa de cima
  //   leem como céu cinza, regra 33) e os montes ocre ao longe (sem contorno: as emendas não viram degrau)
  HOREB_M = morroRocha(HB, -34, [[-70, 0], [-55, 2.5], [-40, 3.6], [-28, 4.6], [-18, 5.6], [-11, 7.2], [-5, 8.9], [0, 10.2], [3, 9.7], [7, 8.6], [12, 7.1], [20, 5.4], [30, 4.4], [42, 3.4], [56, 2.2], [70, 0]], 14, '#b07a48', 0.08);
  // [r2 · 5] o MESMO Horeb visto INTEIRO de longe (só no plano 24): a silhueta com o pico e as duas encostas no quadro, a mesma rocha e a mesma cor; nos outros planos
  //   fica escondido (o topo do quadro deles continua céu, regra 33)
  PICO_M = morroRocha(HB, -34, [[-17, 0], [-15, 1.2], [-13.2, 2.9], [-11.8, 3.6], [-10.4, 5.4], [-9, 6.9], [-7.6, 8.6], [-6.5, 10.4], [-5.4, 11.8], [-4.3, 13.1], [-3.2, 13.3], [-2.2, 12.3], [-1, 11.4], [0.4, 9.9], [1.8, 9.5], [3.4, 9.3], [5, 8.9], [6.4, 7.6], [8, 6.9], [9.8, 5.4], [11.6, 4.4], [13.4, 3.0], [15.2, 1.4], [17, 0]], 14, '#b07a48', 0.08); PICO_M.visible = false;
  const MM = toon('#c49a6a'), MM2 = toon('#b08a62');
  for (let i = 0; i < 8; i++) add(scene, new THREE.Mesh(elipG(20 + rnd(i * 3) * 12, 9 + rnd(i * 5) * 8, 12), i % 2 ? MM : MM2), HB - 90 + i * 22, 0, -82 - rnd(i * 7) * 16, 0);
  // o PAREDÃO baixo de rocha ESCURA atrás da sarça (o fundo escuro do fogo, com textura: regra 94), longo (as pontas fora de todo quadro: regra 68)
  morroRocha(HB, PAREDE_Z, PAREDE_PERFIL, 3.0, '#6e5442', 0.3);
  // pedras soltas e moitas secas do deserto (no CENARIO: saem do plano se ficarem cortadas, regra 68)
  for (const [dx, dz, r, i] of [[-5.5, -3.6, 0.55, 1], [4.6, -3.9, 0.7, 2], [-9.5, -2.8, 0.45, 3], [7.8, -2.6, 0.5, 0], [-14.0, -3.2, 0.6, 2], [-19.5, -2.4, 0.5, 1]]) rocha(HB + dx, dz, r, i, 0.7);
  palmeira(HB - 33.5, -5.5, 4.2); palmeira(HB - 26.0, -6.2, 3.8); }
// ——— a SARÇA: uma moita VERDE e cheia (tufos de folhas com contorno, folhinhas claras por cima, os galhos no pé). Ela NUNCA se consome: os tufos ficam inteiros, verdes e
//     do mesmo tamanho em todos os quadros, com ou sem fogo (a AUDIT confere a cor e a área verde no render) ———
const SARCA_G = new THREE.Group(); scene.add(SARCA_G); SARCA_G.position.copy(SARCA); SARCA_G.scale.setScalar(0.8);   // (0,8: a moita inteira cabe no quadro vertical ao lado de Moisés)
const SARCA_TUFOS = [];
{ const verdes = ['#4f962c', '#62a338', '#71ac42', '#4a8c2a'];   // (verdes saturados: o miolo do tufo de baixo fica VERDE no render mesmo na sombra)
  for (const [dx, dy, dz, r, i] of [[0, 0.42, 0, 0.42, 0], [-0.42, 0.34, 0.06, 0.34, 1], [0.44, 0.36, -0.02, 0.36, 2], [-0.12, 0.78, -0.06, 0.33, 3], [0.24, 0.74, 0.1, 0.3, 1], [-0.5, 0.62, -0.1, 0.26, 2], [0.56, 0.64, 0.02, 0.25, 0]]) {
    const m = add(SARCA_G, new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), toon(verdes[i])), dx, dy, dz, 0.02); m.scale.set(1.15, 0.92, 1); SARCA_TUFOS.push(m); }
  for (let i = 0; i < 40; i++) { const a = rnd(i * 3.1) * Math.PI * 2, h = 0.25 + 0.75 * rnd(i * 5.7), rr = 0.35 + 0.3 * Math.sin(Math.PI * h);
    const L = add(SARCA_G, new THREE.Mesh(elipG(0.07, 0.03, 0.045, 8, 6), toon(['#8ab84e', '#a2c862', '#7aac44'][i % 3])), Math.cos(a) * rr * 1.25, h, Math.sin(a) * rr * 0.6 + 0.12, 0.006); L.rotation.set(rnd(i) * 2, rnd(i * 2) * 3, rnd(i * 4) * 2); }
  for (let i = 0; i < 5; i++) { const R = add(SARCA_G, new THREE.Mesh(cil(0.02, 0.035, 0.5, 6), toon('#6a4a2a')), (i - 2) * 0.12, 0.18, 0.18, 0.008); R.rotation.z = (i - 2) * 0.25; } }
// ——— o FOGO: as LÍNGUAS de chama DESENHADAS de 112 (a gota laranja com contorno + o miolo amarelo e o claro: copiado sem mudar), em várias alturas e tamanhos, cada
//     uma balançando na sua fase (nunca em fila: regra 35; nunca cone 3D), presas no ALTO e nas bordas da moita (as folhas de baixo e do meio ficam à vista) ———
const chamaCv = (() => { const c = canvas(256, 384), g = c.getContext('2d'); g.lineJoin = 'round';
  const gota = (cx, by, w, h, cor, lw) => { g.beginPath(); g.moveTo(cx, by - h); g.bezierCurveTo(cx + w * 0.9, by - h * 0.55, cx + w, by - h * 0.12, cx, by); g.bezierCurveTo(cx - w, by - h * 0.12, cx - w * 0.9, by - h * 0.55, cx, by - h); g.closePath(); g.fillStyle = cor; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
  gota(128, 372, 118, 360, '#ff7a22', 12); gota(128, 366, 78, 250, '#ffb030', 0); gota(128, 360, 44, 150, '#fff0a0', 0);
  return c; })();
const chGeo = new THREE.PlaneGeometry(1, 1.5); chGeo.translate(0, 0.75, 0);
const FOGO_S = new THREE.Group(); scene.add(FOGO_S); FOGO_S.visible = false;
const CHAMAS_S = [];
{ const mat = new THREE.MeshBasicMaterial({ map: tex(chamaCv), transparent: true, alphaTest: 0.02, depthWrite: false, side: THREE.DoubleSide, fog: false });
  // (dx, dy, dz, tamanho): a de cima maior; as dos lados mais baixas e menores, com alturas e fundos diferentes
  const pts = [[-0.08, 0.98, 0.02, 0.62], [0.22, 0.92, 0.12, 0.46], [-0.36, 0.84, -0.04, 0.44], [0.48, 0.78, 0.04, 0.36], [-0.58, 0.68, 0.0, 0.3], [0.06, 1.02, -0.12, 0.4], [-0.22, 0.96, 0.16, 0.32], [0.38, 0.9, -0.1, 0.3]];
  pts.forEach(([dx, dy, dz, sz], i) => { const G = new THREE.Mesh(chGeo, mat); G.renderOrder = 6; FOGO_S.add(G); CHAMAS_S.push({ G, i, P: V3(SARCA.x + 0.8 * dx, 0.8 * dy, SARCA.z + 0.8 * dz), sz: 0.85 * sz }); }); }
let _fogoS = null;   // AUDIT: o fogo da sarça neste quadro (k = aceso, cresce = a chama maior no "se irrita", pulso = a voz)
// fogoSarca(t, k, cresce, pulso): k 0..1 = o fogo pegando; cresce ≥ 1 = a chama maior (o "se irrita": nunca mais que 1,35); pulso 0..1 = a fala (a chama sobe e o brilho cresce)
function fogoSarca(t, k, cresce = 1, pulso = 0) { FOGO_S.visible = k > 0.01; if (!FOGO_S.visible) { _fogoS = null; return; } const f = k * cresce * (1 + 0.22 * pulso); _fogoS = { k, cresce, pulso, f };
  for (const c of CHAMAS_S) { const w = 1 + Math.sin(t * 4.2 + c.i * 1.9) * 0.1, s = c.sz * f * (0.9 + 0.1 * Math.sin(t * 7 + c.i * 2.3));
    c.G.position.copy(c.P); c.G.position.y *= 0.9 + 0.1 * Math.min(1, cresce); c.G.rotation.set(0, yawDe(c.G), 0); c.G.scale.set(s * (2 - w), s * w, 1); c.G.rotateZ(Math.sin(t * 2.6 + c.i) * 0.08); c.G.updateMatrixWorld(true); }
  // o brilho QUENTE atrás da moita (pool 'q', peças ALONGADAS: nunca disco, regra 28), maior na fala
  const B = atras(V3(SARCA.x, 0.75, SARCA.z), 0.4); B.y = Math.max(B.y, 0.03 + 1.1 * f + 0.02);   /* [r3 · 2 · regra 140] o quad de luz nunca é cortado pelo chão (a borda reta de luz no chão) */ _fogoS.gs = [glowT('q', B.x, B.y, B.z, 1.28 * f, 0.42 * k * (0.8 + 0.4 * pulso), 2.2 * f), glowT('q', B.x, B.y + 0.2, B.z, 0.64 * f, 0.5 * k * (0.7 + 0.5 * pulso), 1.28 * f)].filter(Boolean); }
// a VOZ: a chama PULSA em cada fala (gaussiana de ~0,35 s em volta de cada instante)
const pulsoF = (t, ts) => ts.reduce((a, c) => Math.max(a, Math.exp(-(((t - c - 0.15) / 0.32) ** 2))), 0);
// ——— a TENDA de Jetro (pano escuro de pelo de cabra com listras, a porta escura) e a do vizinho ao lado; as quinas entram na AUDIT da aresta (CASAS_A, regra 109) ———
const TENDA = V3(HB - 30, 0, -3.2);
{ const pano = textura('#5a4030', g => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#6e5038' : '#4a3424'; g.fillRect(0, i * 64, 512, 40); } for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '200,170,130' : '30,20,10'},${.05 + rnd(i * 3) * .08})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 11) * 512, 3 + rnd(i) * 12, 2); } }, 1);
  const T = new THREE.Group(); scene.add(T);
  add(T, new THREE.Mesh(box(4.4, 2.1, 2.6), toon('#ffffff', { map: pano })), TENDA.x, 1.05, TENDA.z, 0.03);
  const teto = add(T, new THREE.Mesh(box(4.7, 0.1, 3.0), toon('#ffffff', { map: pano })), TENDA.x, 2.2, TENDA.z, 0.02); teto.rotation.x = 0.1;
  add(T, new THREE.Mesh(box(1.1, 1.7, 0.04), new THREE.MeshBasicMaterial({ color: '#241810' })), TENDA.x - 1.2, 0.85, TENDA.z + 1.32, 0);   // a porta (o vão escuro)
  CASAS_A.push([TENDA.x, TENDA.z, 4.4, 2.1, 2.6], [TENDA.x - 1.2, TENDA.z + 1.32, 1.1, 1.7, 0.04]); }
// ——— o EGITO da visão (x = EG): areia mais clara, as PILHAS de tijolos de barro (blocos pequenos com junta), as pirâmides ao longe e duas palmeiras ———
const tijoloTx = textura('#a8643a', g => { g.strokeStyle = 'rgba(70,36,18,.6)'; g.lineWidth = 6; for (let j = 0; j <= 4; j++) { g.beginPath(); g.moveTo(0, j * 128); g.lineTo(512, j * 128); g.stroke(); for (let i = 0; i < 2; i++) { const x = (i * 256 + (j % 2) * 128) % 512; g.beginPath(); g.moveTo(x, j * 128); g.lineTo(x, j * 128 + 128); g.stroke(); } }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '220,160,110' : '90,50,25'},${.08 + rnd(i * 3) * .1})`; g.fillRect(rnd(i * 7) * 512, rnd(i * 11) * 512, 4 + rnd(i) * 10, 3); } }, 1);
const PILHAS = [];
{ add(scene, new THREE.Mesh(box(120, 0.06, 120), toon('#ffffff', { map: terraTx('#d4b07a', 16) })), EG, 0, -20, 0);
  const PM = toon('#e2c48c'), PM2 = toon('#d2b07a');
  for (const [dx, dz, r, h, m] of [[-26, -70, 16, 20, PM], [4, -84, 22, 28, PM2], [30, -66, 12, 15, PM]]) { const p = add(scene, new THREE.Mesh(new THREE.ConeGeometry(r, h, 4), m), EG + dx, h / 2, dz, 0.15); p.rotation.y = Math.PI / 4; }
  for (const [dx, dz, nx, ny] of [[-2.2, -1.6, 4, 3], [2.4, -2.1, 3, 4], [0.2, -3.4, 5, 2]]) { const G = grupoCen('pilha'); PILHAS.push(G);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx - (j % 2); i++) add(G, new THREE.Mesh(box(0.34, 0.14, 0.18), toon('#ffffff', { map: tijoloTx })), EG + dx + (i - (nx - 1) / 2) * 0.36 + (j % 2) * 0.18, 0.07 + j * 0.145, dz, 0.008); }
  palmeira(EG - 9.0, -6.0, 4.0); palmeira(EG + 8.5, -7.0, 4.4); }
// ——— as SANDÁLIAS 3D (sola de couro escura e as tiras claras), do tamanho dos pés desenhados do cartão (os pés de couro do toon2: 68 × 34 px no desenho = 0,14 × 0,07 m) ———
const SANDALIAS = new THREE.Group(); scene.add(SANDALIAS); SANDALIAS.visible = false;
const SAND_PE = [];
{ const sola = toon('#ecc98e'), tira = toon('#5a3018');   // [125] SOLA clara em forma de PÉ (calcanhar estreito, frente larga) com contorno escuro e as tiras escuras em V do dedão (sandália de couro, não "H" nem grão)
  const tiraG = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), m = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.012, L), tira); m.rotation.y = Math.atan2(x1 - x0, z1 - z0); return [m, (x0 + x1) / 2, (z0 + z1) / 2]; };
  for (const s of [-1, 1]) { const G = new THREE.Group(); SANDALIAS.add(G); SAND_PE.push(G);
    add(G, new THREE.Mesh(elipG(0.042, 0.014, 0.06, 20, 6), sola), 0, 0.012, -0.055, 0.009);
    add(G, new THREE.Mesh(elipG(0.054, 0.014, 0.075, 20, 6), sola), 0.006 * s, 0.012, 0.03, 0.009);
    for (const [x1, z1] of [[-0.05, -0.005], [0.05, -0.005]]) { const [m, x, z] = tiraG(0.008 * s, 0.085, x1, z1); add(G, m, x, 0.03, z, 0.005); }
    { const [m, x, z] = tiraG(-0.045, -0.07, 0.045, -0.07); add(G, m, x, 0.028, z, 0.005); } } }
// as sandálias no chão em P (o meio do par), o par afastado 0,18 m, giradas yaw rad
function sandaliasEm(P, yaw = 0) { SANDALIAS.visible = true; SANDALIAS.position.copy(P); SANDALIAS.rotation.set(0, yaw, 0); SAND_PE[0].position.set(-0.09, 0.03, 0.02); SAND_PE[1].position.set(0.09, 0.03, -0.02); SAND_PE[1].rotation.y = 0.12; SANDALIAS.updateMatrixWorld(true); }
// ——— o REBANHO de Jetro no deserto: 9 ovelhas do REBANHO herdado (as mesmas de 115) em BOLO irregular (nunca em fila: regra 35), em volta de um centro C ———
const FL_POS = [[0, 0, 0.6, 1], [0.95, 0.35, 2.4, 1], [-0.85, 0.55, 4.1, 0], [0.35, 1.25, 1.2, 1], [-0.3, -0.8, 5.3, 1], [1.6, -0.45, 3.3, 0], [-1.55, -0.2, 0.2, 1], [0.7, -1.15, 4.6, 1], [-1.15, 1.35, 2.0, 0]];
const _flCache = {};
function rebanhoH(t, C, n = 9, cabErg = 0, anda = 0) { FL_POS.slice(0, n).forEach(([dx, dz, ry, pasta], i) => { const a = REBANHO[i], x = C[0] + dx + anda * Math.cos(ry) * 0.0, z = C[1] + dz;
    bicho(a, x, z, ry, t, { s: REB_S, cab: pasta ? 1 - cabErg : 0.15 * (1 - cabErg) }); });
  const key = _cena; if (!_flCache[key] && _camSpec) { const fora = new Set(); for (const tt of [_camSpec.a, (_camSpec.a + _camSpec.b) / 2, _camSpec.b - 1e-3]) { _camSpec.f(tt); FL_POS.slice(0, n).forEach((_, i) => { if (cortado(REBANHO[i].G) || rebPerto(REBANHO[i].G)) fora.add(i); }); } _camSpec.f(t); _flCache[key] = fora; }
  if (TESTE !== 'rebanhoCortado' && _flCache[key]) _flCache[key].forEach(i => REBANHO[i].G.visible = false); }
