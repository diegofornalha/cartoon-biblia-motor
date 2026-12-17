// ═════════ [112] o HOREB (x = 2600: longe de todos os outros lugares; um chão nunca invade o outro) ═════════
// ——— a MONTANHA de rocha parda com a GRUTA: uma laje de rocha (extrudada, 7 m de fundo) com a BOCA em arco (3,4 m de largura, 4,1 m de altura: a borda fica LONGE da
//     cabeça de quem está na boca, regra 109); dentro, as paredes escuras e o fundo da gruta. À direita, a ENCOSTA (o morro de pedra onde as pedras rolam e o fogo pega),
//     o capim e a giesta da entrada (a brisa) e as montanhas ao longe. As bordas da boca (os dois lados e o arco) entram na AUDIT da aresta (B1) ———
const EX = 2600, EZ0 = -2.5, EFUNDO = 7.0;                 // a frente da laje em z = −2,5; o fundo da gruta em z = −9,5
const BOCA = { x: EX - 2.0, w: 3.4, hR: 2.4, r: 1.7 };     // a boca: retângulo até 2,4 m + arco de raio 1,7 (topo em 4,1 m)
const bocaPts = (n = 24) => { const p = [[BOCA.x - BOCA.w / 2, 0]]; for (let i = 0; i <= n; i++) { const a = Math.PI - Math.PI * i / n; p.push([BOCA.x + BOCA.r * Math.cos(a), BOCA.hR + BOCA.r * Math.sin(a)]); } p.push([BOCA.x + BOCA.w / 2, 0]); return p; };
const rochaTx = (cor, rep) => textura(cor, g => { for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(${rnd(i) > .5 ? '250,230,200' : '90,62,40'},${.07 + rnd(i * 3) * .1})`; g.beginPath(); g.ellipse(rnd(i * 7) * 512, rnd(i * 13) * 512, 6 + rnd(i) * 30, 4 + rnd(i + 1) * 12, rnd(i * 5) * 3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(80,52,32,.35)'; g.lineWidth = 4; for (let i = 0; i < 26; i++) { const x = rnd(i * 17) * 512, y = rnd(i * 19) * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 30, y + 10 * rnd(i), x + 50 + 40 * rnd(i * 3), y + 22 * (rnd(i * 2) - 0.5)); g.stroke(); } }, rep);
const ROCHA_M = toon('#ffffff', { map: rochaTx('#a88462', 1) }); ROCHA_M.map.repeat.set(0.16, 0.16);
const ROCHA_D = toon('#ffffff', { map: rochaTx('#94735a', 1) }); ROCHA_D.map.repeat.set(0.25, 0.25);   // os lados da laje (o túnel da gruta, mais escuro)
const GRUTA = new THREE.Group(); scene.add(GRUTA);
const PERFIL = [[-12, 0], [-10.5, 5.2], [-8, 6.6], [-5, 7.2], [-2, 7.6], [0.5, 7.3], [2.0, 6.4], [3.5, 4.9], [5.0, 3.4], [6.5, 1.9], [8.0, 0.7], [9, 0]];   // o alto da laje (dx, y): o OMBRO direito desce até o chão (a encosta das pedras e do fogo)
const perfil = dx => { for (let i = 1; i < PERFIL.length; i++) if (dx <= PERFIL[i][0]) { const [x0, y0] = PERFIL[i - 1], [x1, y1] = PERFIL[i]; return lerp(y0, y1, clamp((dx - x0) / (x1 - x0))); } return 0; };
{ const S = new THREE.Shape(), top = PERFIL;
  S.moveTo(EX - 12, -0.5); S.lineTo(EX + 9, -0.5); for (let i = top.length - 1; i >= 0; i--) S.lineTo(EX + top[i][0], top[i][1] + (i === 0 || i === top.length - 1 ? 0 : 0)); S.lineTo(EX - 12, -0.5);
  const hole = new THREE.Path(); const hp = bocaPts(); hole.moveTo(hp[0][0], -0.3); for (const [x, y] of hp.slice(1, -1)) hole.lineTo(x, y); hole.lineTo(hp[hp.length - 1][0], -0.3); hole.lineTo(hp[0][0], -0.3); S.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(S, { depth: EFUNDO, bevelEnabled: false, curveSegments: 6 }); geo.translate(0, 0, -EFUNDO);
  const m = new THREE.Mesh(geo, [ROCHA_M, ROCHA_D]); m.position.set(0, 0, EZ0); GRUTA.add(m);
  { const fm = toon('#ffffff', { map: rochaTx('#74563e', 1) }); fm.map.repeat.set(0.9, 0.9); add(GRUTA, new THREE.Mesh(box(BOCA.w + 0.4, 5.0, 0.3), fm), BOCA.x, 2.4, EZ0 - EFUNDO + 0.1, 0); }   // o FUNDO da gruta (escuro, COM a textura da rocha: regra 94)
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(BOCA.w, EFUNDO), toon('#ffffff', { map: rochaTx('#a08062', 2), polygonOffset: true, polygonOffsetFactor: -2 }));
  piso.rotation.x = -Math.PI / 2; piso.position.set(BOCA.x, 0.04, EZ0 - EFUNDO / 2); GRUTA.add(piso);
  // pedras soltas na base da laje (longe da boca: a borda da boca continua sendo a do arco)
  for (const [dx, r, i] of [[-13.2, 0.95, 2], [9.6, 0.8, 0], [11.4, 0.6, 2]]) add(GRUTA, new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedraMat[i]), EX + dx, r * 0.4, EZ0 + 0.3 + r * 0.3, 0.03).scale.set(1.3, 0.75, 1); }
// o CHÃO do Horeb (terra e pedra parda) e as montanhas ao longe (ocre, sem contorno: as emendas não viram degrau)
const MONTE_M = toon('#c49a6a'), MONTE_M2 = toon('#b08a62');
{ add(scene, new THREE.Mesh(box(120, 0.06, 120), toon('#ffffff', { map: terraTx('#c4a074', 14) })), EX, 0, -20, 0);
  for (let i = 0; i < 7; i++) add(scene, new THREE.Mesh(elipG(20 + rnd(i * 3) * 12, 10 + rnd(i * 5) * 9, 12), i % 2 ? MONTE_M : MONTE_M2), EX - 60 + i * 20, 0, -78 - rnd(i * 7) * 18, 0); }
// ——— a ENCOSTA = o ombro direito da laje (do alto, dx 1,5, até o chão, dx 11): as pedras rolam por ela para a DIREITA (para longe da boca) e o fogo pega na mata seca dela ———
//   encosta(s, dz): s ∈ [0, 1] ao longo do ombro; o ponto fica na quina da frente do alto da laje (z = EZ0 + dz)
const encosta = (s, dz = 0.25) => { const dx = lerp(1.5, 9.0, s); return V3(EX + dx, perfil(dx), EZ0 + dz); };
{ const cores = ['#a89048', '#c2a85e', '#8a7a3e', '#b89a50'];   // [revisão v113 · 4] a MATA SECA do ombro: tufos de capim seco (lâminas finas em leque), nada de elipse
  for (let i = 0; i < 16; i++) { const P = encosta(0.29 + 0.22 * rnd(i * 3.7), 0.15 + 0.55 * rnd(i * 2.3)), T = new THREE.Group(); T.position.set(P.x, P.y, P.z); scene.add(T);
    for (let j = 0; j < 7; j++) { const h = 0.35 + 0.3 * rnd(i * 7 + j), L = add(T, new THREE.Mesh(new THREE.ConeGeometry(0.035, h, 4), toon(cores[(i + j) % 4])), (j - 3) * 0.05, h / 2, 0.02 * (j % 2), 0.008); L.rotation.z = (j - 3) * 0.16; } } }
// ——— as PEDRAS que o vento arranca: 6 blocos 3D (com contorno) que rolam encosta abaixo e param no chão, longe da gruta (nunca vão para o lado de ninguém) ———
const PEDRAS_V = Array.from({ length: 6 }, (_, i) => { const m = add(scene, new THREE.Mesh(new THREE.DodecahedronGeometry(0.32 + 0.14 * rnd(i * 3), 0), pedraMat[i % 4]), 0, -9, 0, 0.03); m.visible = false; return m; });
const PED_V = [[0.18, 0.00, 0.25, 0.0], [0.30, 0.38, 1.10, -0.7], [0.22, 0.80, 0.55, 0.35], [0.34, 1.18, 1.35, -0.45], [0.16, 1.55, 0.40, 0.2], [0.27, 1.88, 0.95, -0.9]];   // [revisão v113 · 3] (s de saída, atraso em s, dz, altura extra): espaçadas no tempo, na fundura e na altura (nunca em fila); a 5ª e a 6ª rolam na palavra "pedra" (31,76)
let _pedras = [];   // AUDIT: as pedras rolando neste quadro
function pedrasRolam(t, t0, dur = 1.5) { _pedras = []; PEDRAS_V.forEach((m, i) => { const [s0, dt, dz, yo] = PED_V[i]; if (t < t0 + dt) { m.visible = false; return; } const q = clamp((t - t0 - dt) / dur), s = lerp(s0, 1.12, q * q * (1.6 - 0.6 * q));
  const P = s <= 1 ? encosta(s, dz) : encosta(1, dz).add(V3((s - 1) * 9.5, 0, 0)), bate = Math.abs(Math.sin(q * Math.PI * (3 + i % 3) + i)) * (0.25 + 0.12 * i) * (1 - q), r = m.geometry.parameters.radius;
  m.visible = true; m.position.set(P.x, Math.max(r, P.y + r + bate + yo * (1 - q)), P.z); m.rotation.set(i, i * 2, -q * 14); m.updateMatrixWorld(); _pedras.push({ m, q, i }); }); }
// ——— a POEIRA do vento (sprites próprios, COM teste de profundidade: nunca passam por cima de quem está na frente) ———
const poTx = fumTx;
const POEIRA = Array.from({ length: 40 }, () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: poTx, transparent: true, depthWrite: false, color: '#e6cfa8', opacity: 0 })); m.visible = false; scene.add(m); return m; });
let _pi = 0, _poeira = [];
function poeira(P, s, o, cor = '#e6cfa8') { const m = POEIRA[_pi++]; if (!m || o <= 0.01) return; m.visible = true; m.position.copy(P); m.quaternion.copy(cam.quaternion); m.scale.setScalar(s); m.material.opacity = Math.min(0.7, o); m.material.color.set(cor); _poeira.push(m); }
// o VENTO: nuvens de poeira que varrem a encosta da esquerda para a direita (fase própria de cada uma: nada de fila) e poeira que sobe onde cada pedra bate
function vento(t, t0, k = 1) { for (let i = 0; i < 16; i++) { const f = ((t - t0) * (0.5 + 0.25 * rnd(i * 3)) + rnd(i * 7)) % 1, s = -0.15 + 1.3 * f, h = 0.4 + 2.4 * rnd(i * 11);
    const P = encosta(clamp(s, 0, 1), 0.6 + 1.4 * rnd(i * 5)); P.x += (s - clamp(s, 0, 1)) * 9.5; P.y += h; poeira(P, 1.4 + 1.6 * rnd(i * 13), k * 0.5 * Math.sin(Math.PI * f)); }
  for (const { m, q } of _pedras) if (q > 0.05 && q < 0.98) poeira(m.position.clone().add(V3(-0.3, 0.1, 0.2)), 0.9, 0.4 * k * (1 - q)); }
// ——— o FOGO na mata seca da encosta: as LÍNGUAS de chama DESENHADAS de 063 (a gota laranja com contorno + o miolo amarelo e o claro), em várias alturas e tamanhos,
//     cada uma balançando na sua fase (nunca em fila, nunca cone 3D); SEM glow redondo (um disco claro no horizonte lê como sol: regra 28) ———
const chamaCv = (() => { const c = canvas(256, 384), g = c.getContext('2d'); g.lineJoin = 'round';
  const gota = (cx, by, w, h, cor, lw) => { g.beginPath(); g.moveTo(cx, by - h); g.bezierCurveTo(cx + w * 0.9, by - h * 0.55, cx + w, by - h * 0.12, cx, by); g.bezierCurveTo(cx - w, by - h * 0.12, cx - w * 0.9, by - h * 0.55, cx, by - h); g.closePath(); g.fillStyle = cor; g.fill(); if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); } };
  gota(128, 372, 118, 360, '#ff7a22', 12); gota(128, 366, 78, 250, '#ffb030', 0); gota(128, 360, 44, 150, '#fff0a0', 0);
  return c; })();
const chGeo = new THREE.PlaneGeometry(1, 1.5); chGeo.translate(0, 0.75, 0);
const FOGO_E = new THREE.Group(); scene.add(FOGO_E);
const CHAMAS_E = [];
{ const mat = new THREE.MeshBasicMaterial({ map: tex(chamaCv), transparent: true, alphaTest: 0.02, depthWrite: false, side: THREE.DoubleSide });
  const pts = [[0.31, 0.3, 1.0], [0.34, 0.75, 0.7], [0.36, 0.2, 1.25], [0.39, 0.6, 0.85], [0.41, 0.35, 1.1], [0.44, 0.7, 0.75], [0.46, 0.3, 0.95], [0.35, 1.05, 0.6], [0.42, 1.0, 0.55]];   // (s, dz, tamanho): línguas de alturas diferentes
  pts.forEach(([u, h, sz], i) => { const P = encosta(u, h); P.y += 0.15 * (i % 3); const G = new THREE.Mesh(chGeo, mat); G.position.copy(P); G.renderOrder = 6; FOGO_E.add(G); CHAMAS_E.push({ G, i, P, sz }); }); FOGO_E.visible = false; }
let _fogoE = null;   // AUDIT: o fogo neste quadro
function fogoEncosta(t, k) { FOGO_E.visible = k > 0.01; if (!FOGO_E.visible) return; _fogoE = { k };
  for (const c of CHAMAS_E) { const w = 1 + Math.sin(t * 4.2 + c.i * 1.9) * 0.1, s = c.sz * k * (0.9 + 0.1 * Math.sin(t * 7 + c.i * 2.3));
    c.G.position.copy(c.P); c.G.rotation.set(0, yawDe(c.G), 0); c.G.scale.set(s * (2 - w), s * w, 1); c.G.rotateZ(Math.sin(t * 2.6 + c.i) * 0.08); c.G.updateMatrixWorld(true); } }
// ——— o CAPIM e a GIESTA da entrada (a BRISA: balançam de leve; nunca param, nunca se agitam) ———
const CAPIM_G = new THREE.Group(); scene.add(CAPIM_G);
const GIESTA = new THREE.Group(); CAPIM_G.add(GIESTA);   // a GIESTA (o objeto do insert da brisa)
const FOLHAS = [];
{ const verdes = ['#8aa04a', '#a2b65a', '#76903e', '#b4c46a'];
  for (let i = 0; i < 70; i++) { const x = BOCA.x + 2.0 + rnd(i * 3) * 3.6, z = EZ0 + 0.6 + rnd(i * 5) * 2.6, h = 0.35 + 0.35 * rnd(i * 7);
    const G = new THREE.Group(); G.position.set(x, 0.02, z); CAPIM_G.add(G); add(G, new THREE.Mesh(new THREE.ConeGeometry(0.025, h, 4), toon(verdes[i % 4])), 0, h / 2, 0, 0.008); FOLHAS.push({ G, i, tipo: 'capim', h }); }
  // a GIESTA (arbusto de ramos finos com folhinhas), à direita da boca
  const GZ = GIESTA; GZ.position.set(BOCA.x + 3.3, 0, EZ0 + 1.4);
  for (let i = 0; i < 9; i++) { const R = new THREE.Group(), a = (i / 9 - 0.5) * 1.6; R.rotation.z = a * 0.6; R.rotation.x = 0.2 * (rnd(i) - 0.5); GZ.add(R); add(R, new THREE.Mesh(cil(0.015, 0.025, 1.3, 5), toon('#6a5a34')), 0, 0.65, 0, 0.008);
    for (let j = 0; j < 6; j++) { const L = add(R, new THREE.Mesh(elipG(0.06, 0.028, 0.035, 8, 6), toon(verdes[(i + j) % 4])), (j % 2 ? 0.06 : -0.06), 0.45 + j * 0.15, 0, 0.006); L.rotation.z = j % 2 ? -0.6 : 0.6; }
    FOLHAS.push({ G: R, i: 100 + i, tipo: 'ramo', a0: R.rotation.z }); } }
let _brisa = null;   // AUDIT: a amplitude da brisa neste quadro
function brisa(t, amp) { _brisa = { amp }; for (const f of FOLHAS) { const ph = rnd(f.i * 1.3) * 6.28, w = amp * (0.7 + 0.6 * rnd(f.i * 2.1)) * Math.sin(t * 2.2 + ph + f.G.position.x * 0.8);
    if (f.tipo === 'capim') f.G.rotation.set(0.25 * w, 0, -0.35 * w); else f.G.rotation.z = f.a0 - 0.22 * w; } }
// ——— a LUZ SUAVE na entrada (Deus só como LUZ: faixas alongadas do pool 'p' que descem de FORA do quadro, por cima e ATRÁS, até a soleira; nunca disco, nunca figura) ———
const SOLEIRA = V3(BOCA.x + 0.4, 0, EZ0 + 1.2);
function luzEntrada(o, P = SOLEIRA, sep = 0) { if (o <= 0.01) return; const R = camR(), lados = sep ? [-1, 1] : [0];   // sep > 0: DUAS faixas, uma de cada lado de quem está ali (nunca sobre a cabeça)
  for (const sd of lados) for (let i = 0; i < (sep ? 3 : 4); i++) { const Q = P.clone().addScaledVector(R, sd * sep + (sep ? 0.03 : 0.08) * (i - 1)); Q.y = 1.2 + i * 2.1 + (sep ? 1.0 : 0); glowT('p', Q.x, Q.y, Q.z, sep ? 0.5 : 1.35, (sep ? 0.36 : 0.3) * o, 4.6); }
  glowT('p', P.x, 0.06, P.z, 2.6, 0.22 * o, 0.7); }
// ——— o DESERTO da visão (x = 3000, no tom dourado da moldura): a estrada de Damasco, dunas e as montanhas ao longe ———
const DX = 3000;
{ add(scene, new THREE.Mesh(box(120, 0.06, 120), toon('#ffffff', { map: terraTx('#c8a874', 14) })), DX, 0, -20, 0);
  var DUNA_M = add(scene, new THREE.Mesh(elipG(4.0, 1.6, 1.6, 40, 20), toon('#ffffff', { map: terraTx('#9a7446', 3) })), DX - 0.2, 0, 0.4 - 4.2, 0.03);   // [revisão v113 · 7 · r2 3] a DUNA (mais escura que o chão, com contorno) onde a fileira de trás dos sete mil fica de pé (VD = [DX − 0,2, 0,4])
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(elipG(14 + rnd(i * 3 + 9) * 8, 4 + rnd(i * 5 + 9) * 3, 8), toon(i % 2 ? '#e2c48c' : '#d6b47a')), DX - 50 + i * 20, 0, -40 - rnd(i * 7) * 10, 0);
  for (let i = 0; i < 6; i++) add(scene, new THREE.Mesh(elipG(22 + rnd(i * 3) * 10, 12 + rnd(i * 5) * 6, 12), MONTE_M2), DX - 60 + i * 24, 0, -90 - rnd(i * 7) * 12, 0);
  palmeira(DX + 9.0, -6.0, 4.4); palmeira(DX - 11.0, -7.5, 4.0); }
// a borda DESENHADA da boca, no mundo (o arco e os dois lados, na face da laje): pontos para a AUDIT B1
const BOCA_W = (() => { const out = [], hp = bocaPts(32); for (let i = 0; i < hp.length - 1; i++) { const [x0, y0] = hp[i], [x1, y1] = hp[i + 1], n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 0.08));
  for (let j = 0; j < n; j++) out.push(V3(lerp(x0, x1, j / n), lerp(y0, y1, j / n), EZ0)); } return out; })();
// a BOCA entra na AUDIT da aresta (R1, regra 109): os dois lados verticais (até o começo do arco, 2,4 m) como uma porta larga na face da laje
CASAS_A.push([BOCA.x, EZ0, BOCA.w, BOCA.hR, 0.05]);
// (casos de teste arestaTorre/muroPonta: uma TORRE e a PONTA de um muro atrás da cabeça de Elias no caminho do Horeb; nunca existem fora do teste)
if (TORRES_HON) { const T = [EX - 10.2, -1.0, 2.6, 6.0, 2.6]; CASAS_A.push(T); add(scene, new THREE.Mesh(box(T[2], T[3], T[4]), toon('#c8a878')), T[0], T[3] / 2, T[1], 0.04); }
if (MURO_L === 64) { const M = [EX - 12.4, -1.0, 6.0, 3.0, 1.0]; CASAS_A.push(M); add(scene, new THREE.Mesh(box(M[2], M[3], M[4]), toon('#c8a878')), M[0], M[3] / 2, M[1], 0.04); }
