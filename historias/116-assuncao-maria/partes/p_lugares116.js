// ═════════ [116] LUGARES NOVOS E ADEREÇOS (todos longe dos lugares herdados: um chão nunca invade o outro) ═════════
// Nazaré = a rua de 110 (a casa de barro em HX, o pátio ao lado da porta); as MONTANHAS e a CASA DE ZACARIAS = o monte de 087 e a casa do pastor de 115 (x = PX);
// o MAGNIFICAT (moldura dourada) em GX = 2400; ABRAÃO numa colina ao entardecer em GX + 40; o SINAL NO CÉU em VX = 3200 (no ar, sem chão); o DESERTO em DX = 3800.
const GX = 2400, ABX = GX + 40, VX = 3200, VY = 30, DX = 3800;
// ——— o chão do Magnificat e da colina de Abraão (capim dourado), morros ao fundo ———
{ add(scene, new THREE.Mesh(box(150, 0.06, 150), toon('#ffffff', { map: capim('#b2aa60', 42) })), GX + 20, 0, -30, 0);
  morros(GX + 20, -85, 6, 170);
  add(scene, new THREE.Mesh(elipG(5.5, 1.1, 4.0, 28, 16), toon('#ffffff', { map: capim('#a8a05a', 4) })), ABX, -0.55, -0.6, 0);   // a colina de Abraão (o topo 0,55 m acima)
}
// ——— o DESERTO: areia, dunas suaves ao fundo, pedras, a palmeira do oásis, a TENDA, a fonte e a esteira com pão e água (o "lugar preparado") ———
const areiaTx = terraTx('#e2c48a', 40);
const OASIS = V3(DX + 0.6, 0, -1.6);   // o centro do lugar preparado (a esteira)
{ add(scene, new THREE.Mesh(box(150, 0.06, 150), toon('#ffffff', { map: areiaTx })), DX, 0, -30, 0);
  for (const [dx, dz, rx, ry] of [[-14, -40, 22, 5], [12, -48, 26, 6.5], [38, -55, 24, 6], [-40, -52, 28, 7]]) add(scene, new THREE.Mesh(elipG(rx, ry, 9, 28, 14), toon('#ffffff', { map: terraTx('#dcb87a', 3) })), DX + dx, 0, dz, 0);
  rocha(DX - 7.5, -5.5, 0.8, 1, 0.7); rocha(DX + 8.5, -6.5, 0.9, 3, 0.7); rocha(DX - 3.0, -9.0, 0.6, 2, 0.75);
  palmeira(OASIS.x + 2.4, OASIS.z - 1.9, 3.6); palmeira(OASIS.x - 3.2, OASIS.z - 2.6, 3.2);
  // a TENDA de pano listrado (pirâmide de 4 lados) com a entrada escura virada para a câmera
  const pano = textura('#e8d4b0', g => { g.fillStyle = 'rgba(170,80,50,.55)'; for (let i = 0; i < 6; i++) g.fillRect(i * 90, 0, 32, 512); }, 1);
  const tenda = add(scene, new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.9, 4, 1), toon('#ffffff', { map: pano })), OASIS.x + 1.4, 0.95, OASIS.z - 1.6, 0.03); tenda.rotation.y = Math.PI / 4;
  const porta = new THREE.Shape(); porta.moveTo(-0.32, 0); porta.lineTo(0.32, 0); porta.lineTo(0, 1.05); porta.closePath();
  add(scene, new THREE.Mesh(new THREE.ShapeGeometry(porta), new THREE.MeshBasicMaterial({ color: '#4a2e22' })), OASIS.x + 1.4, 0.02, OASIS.z - 0.52, 0);
  // a FONTE (água azul com a borda clara) e a esteira
  const ag = new THREE.Mesh(new THREE.CircleGeometry(0.55, 28), toon('#5aa8d0', { polygonOffset: true, polygonOffsetFactor: -3 })); ag.rotation.x = -Math.PI / 2; ag.position.set(OASIS.x - 1.6, 0.045, OASIS.z - 0.6); ag.scale.set(1.3, 1, 1); scene.add(ag);
  const bd = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.66, 28), toon('#c8b088', { polygonOffset: true, polygonOffsetFactor: -2 })); bd.rotation.x = -Math.PI / 2; bd.position.set(OASIS.x - 1.6, 0.044, OASIS.z - 0.6); bd.scale.set(1.3, 1, 1); scene.add(bd);
  add(scene, new THREE.Mesh(box(1.1, 0.02, 0.7), toon('#b8543a')), OASIS.x, 0.04, OASIS.z, 0.01);   // a esteira
  // o PÃO (achatado, dourado-castanho, com cortes: regra 137) num cesto baixo e o JARRO de água
  const cb = add(scene, new THREE.Mesh(cil(0.2, 0.15, 0.13, 16), toon('#a8743e')), OASIS.x - 0.22, 0.115, OASIS.z + 0.05, 0.012);
  for (const [dx, dz, ry] of [[-0.07, 0.02, 0.3], [0.08, -0.03, -0.5]]) { const p = new THREE.Group(); scene.add(p); p.position.set(OASIS.x - 0.22 + dx, 0.2, OASIS.z + 0.05 + dz); p.rotation.y = ry;
    add(p, new THREE.Mesh(elipG(0.11, 0.045, 0.08, 16, 10), toon('#c8843a')), 0, 0, 0, 0.008); for (const s of [-1, 1]) add(p, new THREE.Mesh(box(0.018, 0.01, 0.09), toon('#f0d090')), s * 0.04, 0.04, 0, 0); }
  add(scene, new THREE.Mesh(cil(0.07, 0.11, 0.34, 14), toon('#c06a3a')), OASIS.x + 0.3, 0.21, OASIS.z - 0.05, 0.012);
  add(scene, new THREE.Mesh(cil(0.045, 0.06, 0.08, 12), toon('#c06a3a')), OASIS.x + 0.3, 0.42, OASIS.z - 0.05, 0.01); }
// ——— os PEDESTAIS de pedra do Magnificat ("derruba poderosos, levanta humildes"): blocos que descem e sobem (o topo é o chão de quem está em cima) ———
const PED_X = { rico: GX + 0.52, pobre: GX - 0.52 }, PED_Z = 0.0, PED_ALTO = 1.0;
const PEDESTAL = Object.fromEntries(['rico', 'pobre'].map(k => { const m = add(scene, new THREE.Mesh(box(0.62, 1, 0.5), toon('#b8a07a')), PED_X[k], 0.5, PED_Z - 0.12, 0.025); m.visible = false; return [k, m]; }));
function pedestal(k, h) { const m = PEDESTAL[k]; m.visible = h > 0.02; m.scale.y = Math.max(0.02, h); m.position.y = Math.max(0.02, h) / 2; m.updateMatrixWorld(); return Math.max(0, h); }
// ——— o PÃO que DESCE no cesto do pobre e as MOEDAS que escorregam das mãos do rico ———
const SOMBRA_CE = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20), SOMBRA_C); SOMBRA_CE.rotation.x = -Math.PI / 2; SOMBRA_CE.visible = false; scene.add(SOMBRA_CE);   // [r3 · 3] a sombra de contato do cesto pousado (o SOMBRA_C das bancas)
const PAES_C = Array.from({ length: 3 }, () => { const G = new THREE.Group(); scene.add(G); add(G, new THREE.Mesh(elipG(0.075, 0.032, 0.055, 14, 8), toon('#c8843a')), 0, 0, 0, 0.007);
  for (const s of [-1, 1]) add(G, new THREE.Mesh(box(0.012, 0.008, 0.06), toon('#f0d090')), s * 0.03, 0.03, 0, 0); G.visible = false; return G; });
// ——— o SINAL NO CÉU (VX, a VY m de altura, sem chão): as NUVENS da visão, a LUA crescente, as 12 ESTRELAS da coroa, a aura de SOL e o DRAGÃO ———
const nuvVisao = toon('#ffffff', { emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.15, fog: false });
const NUV_V = [];
function nuvemV(x, y, z, s, grupo = null) { const g = new THREE.Group(); (grupo || scene).add(g); NUV_V.push(g);
  for (const [dx, dy, k] of [[0, 0, 1], [-0.85, -0.12, 0.72], [0.9, -0.14, 0.78], [0.3, 0.32, 0.7], [-0.4, 0.25, 0.6]]) add(g, new THREE.Mesh(esfera(s * 0.5 * k, 14, 10), nuvVisao), dx * s * 0.6, dy * s * 0.6, 0, 0.0).scale.set(1.35, 0.72, 0.8);
  g.position.set(x, y, z); return g; }
// o banco de nuvens abaixo da mulher (de onde o sinal "aparece") e o de baixo à direita (onde o dragão fica e some)
for (const [dx, dy, dz, s] of [[-2.6, -1.6, -1.5, 2.6], [0.4, -2.0, -2.2, 3.0], [3.4, -1.7, -1.6, 2.4], [-5.2, -2.4, -4, 3.2], [6.0, -2.6, -4.5, 3.4]]) nuvemV(VX + dx, VY + dy, dz, s);
const NUV_PISO = NUV_V.slice(0, 5), NUV_PISO_Y = NUV_PISO.map(g => g.position.y);   // [revisão v117 · 5] no 21 o banco da frente desce (o dragão à vista entre ele e a mulher)
const NUV_DRAGAO = new THREE.Group(); scene.add(NUV_DRAGAO);   // as nuvens NA FRENTE do dragão (cobrem o corpo; no fim cobrem tudo)
for (const [dx, dy, dz, s] of [[2.0, -6.4, -14, 4.6], [6.6, -6.9, -14.5, 5.2], [11.0, -6.5, -15, 4.8], [-2.2, -7.2, -15, 4.4]]) nuvemV(VX + dx, VY + dy, dz, s, NUV_DRAGAO);
// o FUNDO estrelado da visão: pontinhos fixos numa placa distante (textura; nenhuma estrela perto de cabeça nenhuma: E1)
const FUNDO_V = (() => { const cv = canvas(1024, 1024), g = cv.getContext('2d');
  for (let i = 0; i < 170; i++) { const x = rnd(i * 7.7) * 1024, y = rnd(i * 3.1) * 1024, r = 1.2 + rnd(i * 1.3) * 2.2; g.fillStyle = `rgba(255,248,226,${0.45 + 0.5 * rnd(i * 9.1)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), new THREE.MeshBasicMaterial({ map: tex(cv), transparent: true, depthWrite: false, fog: false })); m.renderOrder = -5; m.visible = false; scene.add(m); return m; })();
// a LUA crescente deitada como um barco, as pontas para CIMA (sob os pés), clara e com contorno
const LUA_PE = mkAdereco(520, 200, g => { g.save(); g.beginPath(); g.ellipse(260, 40, 240, 150, 0, 0.08 * Math.PI, 0.92 * Math.PI); g.ellipse(260, 10, 205, 105, 0, 0.88 * Math.PI, 0.12 * Math.PI, true); g.closePath();
  g.fillStyle = '#fff1c4'; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.restore(); }, 0.0021);
// as ESTRELAS da coroa: 5 pontas douradas, com contorno (cada uma separada: regras 134/179)
const ESTRELA_C = () => mkAdereco(120, 120, g => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 22 : 52; g.lineTo(60 + r * Math.cos(a), 62 + r * Math.sin(a)); } g.closePath();
  g.fillStyle = '#ffd84a'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.beginPath(); g.arc(52, 52, 7, 0, 7); g.fillStyle = '#fff6c8'; g.fill(); }, 0.001);
const COROA = Array.from({ length: 12 }, ESTRELA_C);
// as TRÊS LUAS do céu dos "três meses" (crescentes em pé, claras, separadas)
const LUAS3 = Array.from({ length: 3 }, () => mkAdereco(200, 260, g => { g.beginPath(); g.arc(110, 130, 110, 0.5 * Math.PI, 1.5 * Math.PI); g.arc(150, 130, 92, 1.42 * Math.PI, 0.58 * Math.PI, true); g.closePath();
  g.fillStyle = '#fff6dc'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }, 0.02));
// o DRAGÃO VERMELHO: uma figura DISTANTE e calma (regras 20/107/185 + pedido): corpo de serpente enrolado nas nuvens, pescoço em S, cabeça de perfil com dois chifrinhos
//   redondos, BOCA FECHADA (um traço, sem dentes), olho calmo meio fechado, sem garras, sem asas, sem fogo; o tom é avermelhado e "lavado" pela distância
function desenhaDragao(g) { const c1 = '#c8463e', c2 = '#962e32', bar = '#eaa070';
  g.lineJoin = 'round'; g.lineCap = 'round';
  // a cauda enrolada à direita
  g.beginPath(); g.moveTo(1180, 760); g.bezierCurveTo(1330, 700, 1360, 560, 1250, 520); g.bezierCurveTo(1170, 495, 1150, 590, 1215, 600); g.lineWidth = 70; g.strokeStyle = INK; g.stroke(); g.lineWidth = 54; g.strokeStyle = c1; g.stroke();
  // o corpo (dobras) e o pescoço em S que sobe à esquerda
  g.beginPath(); g.moveTo(1200, 900); g.bezierCurveTo(1150, 700, 900, 720, 820, 820); g.bezierCurveTo(740, 920, 560, 900, 520, 760); g.bezierCurveTo(480, 620, 600, 520, 560, 400);
  g.bezierCurveTo(530, 310, 430, 270, 360, 300); g.lineWidth = 196; g.strokeStyle = INK; g.stroke(); g.lineWidth = 178; g.strokeStyle = c1; g.stroke();
  // a barriga clara (faixa) ao longo do corpo
  g.beginPath(); g.moveTo(1165, 905); g.bezierCurveTo(1120, 760, 910, 770, 840, 860); g.bezierCurveTo(760, 960, 520, 930, 470, 770); g.bezierCurveTo(440, 660, 540, 560, 505, 430);
  g.lineWidth = 46; g.strokeStyle = bar; g.stroke();
  for (let i = 0; i < 9; i++) { const k = i / 8, x = 480 + 40 * Math.sin(k * 3) + k * 10, y = 860 - k * 420; g.beginPath(); g.moveTo(x - 22, y); g.lineTo(x + 22, y + 6); g.lineWidth = 6; g.strokeStyle = '#c07850'; g.stroke(); }
  // as costas com BOSSAS redondas (nada pontudo)
  for (const [x, y] of [[1090, 720], [960, 722], [700, 905], [610, 880], [620, 590], [640, 470]]) { g.beginPath(); g.arc(x, y, 30, 0, 7); g.fillStyle = c2; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); }
  // a CABEÇA de perfil (focinho para a ESQUERDA), arredondada
  g.beginPath(); g.ellipse(300, 300, 150, 98, -0.08, 0, 7); g.fillStyle = c1; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.ellipse(190, 330, 88, 60, -0.1, 0, 7); g.fillStyle = c1; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();   // o focinho
  g.beginPath(); g.ellipse(250, 300, 120, 80, -0.08, 0, 7); g.fillStyle = c1; g.fill();   // (cobre a junção)
  // a BOCA FECHADA: um traço calmo, sem dentes
  g.beginPath(); g.moveTo(120, 352); g.quadraticCurveTo(200, 372, 280, 350); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(140, 312, 9, 0, 7); g.fillStyle = INK; g.fill();   // a narina
  // o OLHO calmo, meio fechado (pálpebra reta por cima)
  g.beginPath(); g.ellipse(330, 268, 30, 22, 0, 0, 7); g.fillStyle = '#fff4dc'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(322, 274, 11, 0, 7); g.fillStyle = INK; g.fill();
  g.beginPath(); g.ellipse(330, 260, 33, 18, 0, Math.PI, 0); g.fillStyle = c2; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  // dois CHIFRINHOS redondos para trás
  for (const [x, y, a] of [[370, 215, -0.5], [420, 232, -0.3]]) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.ellipse(0, -34, 16, 40, 0.35, 0, 7); g.fillStyle = '#f2d6a0'; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.restore(); }
}
const DRAGAO = mkAdereco(1400, 1000, desenhaDragao, 0.0105);
DRAGAO.m.material.fog = false;
// a AURA DE SOL da mulher ("vestida do sol"): brilhos quentes ATRÁS do cartão (regra 13), um halo largo e RAIOS longos sem contorno (regra 116) saindo de trás do corpo
const RAIOS_N = 14;
function auraSol(k, o, kr = 1) { if (o <= 0.01) return; const c = cards[k].m, s = c.scale.x, P = atras(poseCartao(k, 300, 560), 0.25);
  for (const [w, h, a] of [[3.2, 3.6, 0.55], [2.1, 2.6, 0.5]]) { const m = glowT('q', P.x, P.y, P.z, w * s * (0.6 + 0.4 * o), a * o, h * s * (0.6 + 0.4 * o)); if (m) m.userData.aura = k; }
  for (let i = 0; i < RAIOS_N; i++) { const ang = i / RAIOS_N * Math.PI * 2 + 0.11, L = (1.5 + 0.35 * (i % 2)) * s * kr, R = 0.55 * s, Q = P.clone().add(V3(0, 0, 0)), Ux = camR(), Uy = V3(0, 1, 0).applyQuaternion(cam.quaternion);
    Q.addScaledVector(Ux, Math.cos(ang) * (R + L / 2)).addScaledVector(Uy, Math.sin(ang) * (R + L / 2));
    const m = glowT('q', Q.x, Q.y, Q.z, 0.16 * s, 0.42 * o * kr, L); if (m) { m.rotateZ(ang - Math.PI / 2); m.userData.aura = k; } } }
// o BEBÊ enrolado (o desenho do toon2, aprovado em 019/078): o MESMO desenho que o 'colo' do cartão (o centro da manta em (300, 600) do cartão), como adereço solto
//   que SOBE na luz (o desenho no cartão some no MESMO quadro em que o adereço aparece no mesmo lugar e tamanho: regra 43)
const BEBE_A = mkAdereco(280, 180, g => bebe(g, 145, 95, true), 0.002);
const BEBE_UV = [295, 595];   // o centro do adereço = o do bebê desenhado no colo (o 'colo' do toon2: em (300, 600))
// o FEIXE que desce de fora do quadro até um PONTO (o feixe de 105/110/108, aprovado: as MESMAS peças alongadas do pool 'p'; só o ponto de chegada muda)
let _feixeP = null;
function feixeEm(P, o, kd, larg = FEIXE_LARG) { if (o <= 0.01) return; const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), dz = (1 - kd) * FEIXE_ALTO, ms = [];
  for (let i = 0; i < 4; i++) { const Q = P.clone().addScaledVector(U0, 0.45 + i * 0.85 + dz), m = glowT('p', Q.x, Q.y, Q.z, 1.05 * larg, 0.28 * o, 3.2); if (m) { m.userData.feixe = 'largo'; ms.push(m); } }
  const M = P.clone().addScaledVector(U0, 1.9 + dz), m = glowT('p', M.x, M.y, M.z, 0.5 * larg, 0.3 * o, 4.4); if (m) { m.userData.feixe = 'meio'; ms.push(m); }
  _feixeP = { ms, P, U0, kd, ponta: P.y + (0.45 + dz) * U0.y - 1.0 }; }
// [108] o FEIXE sobre um cartão (feixeDesce de 108-romanos8-35, aprovado na 6ª rodada: copiado sem mudar)
let _feixe = null; const FEIXE_ALTO = 4.5, FEIXE_LARG = 1.5, FEIXE_O = 0.72;
function feixeDesce(k, o, kd) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 470), 0.12), U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), dz = (1 - kd) * FEIXE_ALTO, ms = [];
  for (let i = 0; i < 4; i++) { const Q = P.clone().addScaledVector(U0, 0.45 + i * 0.85 + dz), m = glowT('p', Q.x, Q.y, Q.z, 1.05 * FEIXE_LARG, 0.28 * o, 3.2); if (m) { m.userData.feixe = 'largo'; ms.push(m); } }
  const M = P.clone().addScaledVector(U0, 1.9 + dz), m = glowT('p', M.x, M.y, M.z, 0.5 * FEIXE_LARG, 0.3 * o, 4.4); if (m) { m.userData.feixe = 'meio'; ms.push(m); }
  _feixe = { k, ms, P, U0, kd, ponta: P.y + (0.45 + dz) * U0.y - 1.0 }; }
// [108] o halo ATRÁS do peito de quem recebe a luz (luzAtras de 108)
function luzAtras(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 470), 0.15), Q = atras(poseCartao(k, 300, 480), 0.15), s = cards[k].m.scale.x;
  const a = glowT('p', P.x, P.y, P.z, 0.98 * s, 0.5 * o, 1.6 * s), b = glowT('p', Q.x, Q.y, Q.z, 1.08 * s, 0.22 * o, 1.75 * s); for (const m of [a, b]) if (m) m.userData.luzDe = k; }
// as FAGULHAS de alegria ATRÁS da barriga (o bebê que salta): pontinhos quentes que saem pelas bordas do corpo, nunca por cima dele (regras 13/198)
function fagulhas(k, t, t0, o = 1) { const a = t - t0; if (a < 0 || a > 1.1) return; const P0 = atras(poseCartao(k, 300, 650), 0.1), s = cards[k].m.scale.x, Ux = camR(), Uy = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  for (let i = 0; i < 9; i++) { const ang = (i / 9) * Math.PI * 2 + 0.3, r = (0.12 + 0.5 * Math.sqrt(a / 1.1)) * s, f = 1 - a / 1.1, Q = P0.clone().addScaledVector(Ux, Math.cos(ang) * r * 1.25).addScaledVector(Uy, Math.sin(ang) * r);
    const m = glowT('q', Q.x, Q.y, Q.z, 0.16 * s, 0.85 * o * f * Math.min(1, a / 0.12)); if (m) m.userData.fagulha = k; } }
// [116] estado das regras próprias (zerado a cada quadro no render)
let _faiscas = [], _barriga = {}, _semSombra = {}, _donos = [], _sinal = null, _dragao = null, _bebeSobe = null, _saudacao = null, _ped = null, _enche = null, _vazias = null, _ouveI = null, _visao = false, _luzDeus = false;
