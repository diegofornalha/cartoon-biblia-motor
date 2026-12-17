// ——— [109] o cesto dos cinco pães e dois peixes: os 7 itens presos ao desenho do cesto (cada um é um adereço: a CONTA na tela); hop(tipo, i) = pulinho na palavra do número ———
// [v110 rev · regra 138] os dois pães de TRÁS e os peixes ficam ATRÁS do cesto (a borda cobre a parte de baixo: nada flutua); os três da frente, na frente da borda;
//   sem = o índice do pão que saiu do cesto (Jesus o tem na mão: a conta fecha em 5)
function cestoItens(luzc, hop = () => 0, sem = -1) { const f = V3(0, 0, 1).applyQuaternion(cam.quaternion);
  PAES5.forEach((A, i) => { if (i === sem) return; const [px, py] = LUGAR5[i], P = ptAdereco(CESTO5, px, py - hop('p', i)).addScaledVector(f, py < 20 ? -0.006 : 0.012); poeAdereco(A, P, luzc); });
  PEIXES2.forEach((A, i) => { const [px, py] = LUGAR2[i], P = ptAdereco(CESTO5, px, py - hop('f', i)).addScaledVector(f, -0.005); poeAdereco(A, P, luzc); }); }
// o centro do cesto à frente do peito de k, corrigido pela projeção: as pegas caem em v ≈ alvo no DESENHO (a câmera alta empurra o ponto da frente para baixo)
function cestoC(k, v = 552, d = 0.06) { let C = centroCesto(k, v, 0, d); const [, v1] = uvVis(k, C); return centroCesto(k, v - (v1 - v) - 10, 0, d); }
// [109 · regras 16/133] as MÃOS ficam em pontos FIXOS do desenho e o cesto é posto ENTRE elas (as pegas nas mãos)
const MAO_CESTO = [[230, 515], [370, 515]];   // [v110] as mãos na BORDA da frente, no peito (v ≤ 520): os cotovelos ficam ABAIXO do ombro (nada de braço em T)
const MAO_BAIXO = [[228, 688], [372, 688]];   // [v110] o cesto BAIXO, à frente das coxas (o fundo na altura da PEDRA à frente de Jesus), os braços quase retos (regra 133)
const mixMC = (A, B, k) => A.map((p, i) => [lerp(p[0], B[i][0], k), lerp(p[1], B[i][1], k)]);
function cestoAt(k, A = CESTO5, pega = CESTO5_PEGA, MC = MAO_CESTO) { const Pa = poseCartao(k, ...MC[0]), Pb = poseCartao(k, ...MC[1]), up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  return frente(Pa.clone().lerp(Pb, 0.5), 0.016).addScaledVector(up, (pega[0][1] - A.hpx / 2) * A.pxm); }   // [v110 rev] 3,5 cm à frente do cartão: os itens de TRÁS cabem entre o cartão e o cesto
function cesto5Em(k, C, luzc, hop, MC = MAO_CESTO, sem = -1) { poeAdereco(CESTO5, cestoAt(k, CESTO5, CESTO5_PEGA, MC), luzc, 'c'); cestoItens(luzc, hop, sem); const a = poseCartao(k, ...MC[0]), b = poseCartao(k, ...MC[1]);
  segura('cesto', k, -1, a, '#d8a860'); segura('cesto', k, 1, b, '#d8a860'); return { ...SOLTO_O, ...ikG(-1, ...MC[0]), ...ikG(1, ...MC[1]) }; }
// quando cada um SENTA (ajoelhado sobre os calcanhares: 0,5 s de rampa no plano 14, um depois do outro: regra 2)
const ORD_SENTA = [...FIGS].sort((a, b) => LF[b][1] - LF[a][1]);   // a fileira de TRÁS (perto da câmera do 14, que olha do lago) senta primeiro
const T_SENTA = k => 37.55 + Math.max(0, ORD_SENTA.indexOf(k)) * 0.075 + (k === 'doente' ? 0.4 : 0);
const sentK = (k, t) => ease(t, T_SENTA(k), T_SENTA(k) + 0.5);
// [v110 rev · regra 50] a CURA sai da mão de Jesus: faíscas suaves e quentes andam da palma dele até o peito do doente (16,85–17,7), postas DEPOIS do P_ (regra 198)
function faiscasCura(t) { if (!cards.jesus.m.visible || !cards.doente.m.visible) return; const A = maoW('jesus', 1), Bp = poseCartao('doente', 300, 560), up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  for (let i = 0; i < 7; i++) { const s = (t - 16.85 - i * 0.09) / 0.55; if (s <= 0 || s >= 1) continue; const P = A.clone().lerp(Bp, sm(s)).addScaledVector(up, 0.07 * Math.sin(Math.PI * s) * (i % 2 ? 1 : -1));
    const m = glowT('q', P.x, P.y, P.z, 0.07, 0.75 * Math.sin(Math.PI * s)); if (m) m.userData.dono = 'jesus'; } }
// ═════════ [v110 rev2 · 1 · regras 127/177] o INSERT 2D DESENHADO de "parte e entrega" (no traço e na paleta dos cartões; nada de zoom do cartão):
//   o peito de Jesus (o manto claro com a barra) e o lago desfocado atrás; as DUAS mãos dele seguram o pão e o PARTEM (as metades giram para fora com o MIOLO para a câmera,
//   sem migalhas); em "entrega" as mãos em concha de ANDRÉ (a manga azul dele) entram pela direita e a mão de Jesus POUSA a metade nelas NA palavra (regras 32/40/47) ———
const INS = (() => { const cv = canvas(1080, 1920), g = cv.getContext('2d'), t = tex(cv);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, depthTest: false, depthWrite: false, fog: false, toneMapped: false }));
  m.renderOrder = 999; m.visible = false; scene.add(m); return { m, g, t }; })();
function insertPoe() { const d = 0.5, hh = 2 * d * Math.tan(cam.fov * Math.PI / 360); INS.m.visible = true;
  INS.m.position.copy(cam.position).add(V3(0, 0, -d).applyQuaternion(cam.quaternion)); INS.m.quaternion.copy(cam.quaternion); INS.m.scale.set(hh * W / H * 1.01, hh * 1.01, 1); INS.m.updateMatrixWorld(); }
const PAO_W = 300, PAO_H = 150, T_TOQUE = 43.95;   // (o pão inteiro: 600 × 300 px = 15,6% da altura da tela)
let _ins2d = null, _verboAmb = null;
function paoMetade(g, lado, k, cx, cy, rot) {   // uma metade (lado −1 esquerda, +1 direita), girada rot em volta do pé da quebra; k = quanto do MIOLO aparece (0..1)
  g.save(); g.translate(cx, cy); g.rotate(rot);
  const borda = () => { g.beginPath(); if (lado < 0) { g.ellipse(0, 0, PAO_W, PAO_H, 0, Math.PI / 2, Math.PI * 1.5); } else { g.ellipse(0, 0, PAO_W, PAO_H, 0, -Math.PI / 2, Math.PI / 2); }
    for (let i = 0; i <= 8; i++) { const y = lado < 0 ? -PAO_H + i * PAO_H / 4 : PAO_H - i * PAO_H / 4; g.lineTo((i % 2 ? 14 : -6) * lado * -1, y); } g.closePath(); };
  borda(); g.fillStyle = '#d89a4a'; g.fill(); g.save(); borda(); g.clip();
  g.fillStyle = '#ecb868'; g.beginPath(); g.ellipse(-lado * 120, -70, 150, 52, -0.12 * lado, 0, 7); g.fill();
  g.strokeStyle = '#a86a2a'; g.lineWidth = 10; g.lineCap = 'round'; for (const x of [70, 170]) { g.beginPath(); g.moveTo(-lado * (x - 30), -110); g.quadraticCurveTo(-lado * x, -50, -lado * (x + 20), 20); g.stroke(); }
  if (k > 0.01) { g.beginPath(); g.ellipse(0, 4, 26 + 64 * k, PAO_H - 14, 0, 0, 7); g.fillStyle = '#f6e4b4'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#c89050'; g.stroke();   // o MIOLO claro, de frente
    g.fillStyle = '#e2c488'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse((rnd(i * 3 + (lado > 0 ? 7 : 0)) - 0.5) * 80 * k, (rnd(i * 5 + 1) - 0.5) * 220, 7, 5, 0, 0, 7); g.fill(); } }
  g.restore(); borda(); g.lineWidth = 10; g.strokeStyle = INK; g.lineJoin = 'round'; g.stroke(); g.restore(); }
function maoInsert(g, x, y, ox, oy, cor, pele, aberta, lado) {   // a manga vem de (ox, oy) (fora do quadro, embaixo) até o punho; a mão segura a borda de FORA da metade (dedos na frente)
  g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 170; g.beginPath(); g.moveTo(ox, oy); g.lineTo(x - lado * 70, y + 90); g.stroke(); g.strokeStyle = cor; g.lineWidth = 150; g.stroke();
  g.save(); g.translate(x, y); g.rotate(lado * (aberta ? 0.5 : 0.15));
  _ell(g, -lado * 20, 20, 62, 70, pele, 9);   // a palma/dorso
  for (let i = 0; i < 4; i++) { const fy = -34 + i * 30; g.beginPath(); g.roundRect(aberta ? -lado * 10 - (lado > 0 ? 0 : 0) : -lado * 4 - 30, fy, aberta ? 30 : 64, 26, 12); g.fillStyle = pele; g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); }
  _ell(g, -lado * 60, -30, 18, 34, pele, 7, lado * 0.5);   // o polegar por cima
  g.restore(); g.lineCap = 'butt'; }
function maosConcha(g, x, y, cor, pele) {   // as mãos em CONCHA de André, palmas para cima (regra 32: receber), a manga azul vindo da direita
  g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 180; g.beginPath(); g.moveTo(x + 620, y + 260); g.lineTo(x + 110, y + 40); g.stroke(); g.strokeStyle = cor; g.lineWidth = 160; g.stroke(); g.lineCap = 'butt';
  g.beginPath(); g.moveTo(x - 190, y - 30); g.quadraticCurveTo(x - 170, y + 120, x, y + 120); g.quadraticCurveTo(x + 170, y + 120, x + 190, y - 30); g.quadraticCurveTo(x, y + 30, x - 190, y - 30); g.closePath();
  g.fillStyle = pele; g.fill(); g.lineWidth = 9; g.strokeStyle = INK; g.stroke();
  g.strokeStyle = 'rgba(120,70,40,.55)'; g.lineWidth = 6; for (const dx of [-110, -50, 50, 110]) { g.beginPath(); g.moveTo(x + dx, y - 8 + Math.abs(dx) * 0.12); g.lineTo(x + dx * 1.08, y + 60); g.stroke(); }
  for (const s of [-1, 1]) _ell(g, x + s * 170, y - 40, 20, 34, pele, 7, s * 0.4); }
function insertPao(t) { const g = INS.g; g.setTransform(1, 0, 0, 1, 0, 0);
  const kb = TESTE === 'insertInteiro' ? 0 : ease(t, 43.16, 43.46), kA = TESTE === 'entregaSemDestino' ? 0 : ease(t, 43.48, 43.78);
  const tT = TESTE === 'entregaAtrasa' ? 44.4 : T_TOQUE, kg = ease(t, tT - 0.23, tT), kr = ease(t, tT + 0.03, tT + 0.25);
  // o fundo: o lago DESFOCADO (céu da tarde, a outra margem, a água, a areia e o capim)
  g.filter = 'blur(10px)';
  const gr = g.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, '#4570c4'); gr.addColorStop(0.3, '#8fb0e4'); gr.addColorStop(0.33, '#8a9a6e'); gr.addColorStop(0.36, '#4a86d8'); gr.addColorStop(0.5, '#3a72c4');
  gr.addColorStop(0.52, '#d8b880'); gr.addColorStop(0.56, '#8a8c48'); gr.addColorStop(1, '#6a7038'); g.fillStyle = gr; g.fillRect(-40, -40, 1160, 2000);
  for (const [x, y, r] of [[160, 220, 90], [880, 320, 120], [520, 120, 70]]) { g.fillStyle = 'rgba(255,232,210,.55)'; g.beginPath(); g.ellipse(x, y, r * 1.6, r * 0.6, 0, 0, 7); g.fill(); }
  // o peito de Jesus (o manto claro na sombra da tarde, a barra no meio), um pouco desfocado: as mãos e o pão ficam nítidos na frente
  g.filter = 'blur(3px)';
  g.beginPath(); g.moveTo(250, -20); g.lineTo(830, -20); g.quadraticCurveTo(930, 900, 990, 1960); g.lineTo(90, 1960); g.quadraticCurveTo(150, 900, 250, -20); g.closePath();
  g.fillStyle = '#d6cab0'; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = '#b5603c'; g.fillRect(515, -20, 50, 1980);
  g.strokeStyle = 'rgba(150,130,100,.5)'; g.lineWidth = 8; for (const x of [330, 760]) { g.beginPath(); g.moveTo(x, 200); g.quadraticCurveTo(x + (x < 540 ? -20 : 20), 900, x + (x < 540 ? -50 : 50), 1900); g.stroke(); }
  g.filter = 'none';
  // as metades: abrem para fora girando no pé da quebra (o miolo aparece); a da DIREITA vai às mãos de André
  const cy = 1000, dx = 150 * kb, rot = 0.32 * kb, kk = kb;
  const L0 = [540 - 6 - dx, cy], R0 = [540 + 6 + dx, cy];
  const RD = [800, 1215];   // onde a metade pousa (nas mãos em concha)
  const Rp = [lerp(R0[0], RD[0], kg), lerp(R0[1], RD[1], kg)], rR = lerp(rot, 0.1, kg);
  const aX = 800 + 560 * (1 - kA), aY = 1360;   // as mãos de André (de fora da tela até o lugar)
  if (kA > 0.001) maosConcha(g, aX, aY, '#5a6a9a', '#c99a72');
  paoMetade(g, -1, kk, ...L0, -rot); paoMetade(g, 1, kk, ...Rp, rR);
  // as mãos de Jesus: a esquerda (na tela) segura a borda de fora da metade da esquerda; a direita, a da direita, até o POUSO; depois abre e sai para cima
  const pele = '#e2b98f', manga = '#e6dcc6';
  const hl = [L0[0] - PAO_W * Math.cos(rot) + 30, L0[1] + 20 + PAO_W * Math.sin(rot) * 0.3];
  let hr = [Rp[0] + PAO_W * Math.cos(rR) - 30, Rp[1] + 20 + PAO_W * Math.sin(rR) * 0.3];
  const solta = kr > 0; if (solta) hr = [lerp(hr[0], 860, kr), lerp(hr[1], 980, kr)];
  if (TESTE === 'insertSolto' && t > 43.3) hr = [hr[0] + 120, hr[1] - 160];
  maoInsert(g, ...hl, 40, 1960, '#e6dcc6', pele, false, -1); maoInsert(g, ...hr, 1040, 1960, manga, pele, solta, 1);
  // o registro da AUDIT: quem tem mãos no quadro, a altura do pão em PIXELS do desenho, quando encosta, e a mão de quem dá até o pouso
  const gpR = [Rp[0] + PAO_W * Math.cos(rR) - 30, Rp[1] + 20 + PAO_W * Math.sin(rR) * 0.3];
  const hH = Math.max(PAO_H * 2, PAO_H * 2 * Math.cos(rot) + PAO_W * Math.sin(rot));
  _ins2d = { maos: ['jesus', ...(kA > 0.5 && aX < 1080 - 100 ? ['d4'] : [])], objH: TESTE === 'insertPequeno' ? 150 : hH, tToque: tT,
    contato: t < tT ? [['jesus', Math.hypot(hr[0] - gpR[0], hr[1] - gpR[1])]] : [] };
  INS.t.needsUpdate = true; }
function render(t) {
  t = clamp(t, 0, DUR - 1e-3); _t = t;
  for (const c of Object.values(cards)) { c.m.visible = false; c.m.material.color.set('#ffffff'); c.m.material.opacity = 1; }
  for (const k in _pose) delete _pose[k];
  for (const tp in POOLS) { POOLS[tp].forEach(m => m.visible = false); _gi[tp] = 0; }
  FUMOS.forEach(m => m.visible = false); _fi = 0;
  ORBES.forEach(m => m.visible = false); _oi = 0; ORB_LEAD.visible = false;
  GOTAS.forEach(m => m.visible = false); _go = 0; _gotasReg = [];
  LUA.visible = false; MOLDURA.visible = false; CANGA.visible = false;
  for (const A of [CESTO_E, CESTO_H, PAO, ...MEIA, PAOZ, CESTO5, ...PAES5, ...PEIXES2, PAO_J, ...MEIA_J, ...PEDACOS, PAO_DA, ...CESTOS12]) A.m.visible = false; MIGALHAS.forEach(m => m.visible = false); _migReg = [];
  ESTRELAS.forEach(m => m.visible = false); LAMPA.visible = false; ALQ.visible = false; CHAMA_L.visible = true; FEIXE_T.visible = false;
  BARCO.visible = false; PRANCHA.visible = false; multidao(false);
  scene.fog.near = 60; scene.fog.far = 260;
  _cena = ''; _foco = []; _alt = 0; _ora = false; _prot = null; _cima = []; _obj = null; _objMin = 0; _parts = []; _falaErr = []; _fome = [];
  _porta = null; _transf = null; _abraco = null; _carinho = []; _toques = []; _dar = null; _eira = null; _fios = []; _aponta = null; _partida = null; for (const k in ESC) delete ESC[k]; Object.assign(ESC, ESC0);
  for (const k in _maos) delete _maos[k]; GLOWS.forEach(m => m.userData.dono = null);
  NUVENS.forEach(n => n.visible = true); CENARIO.forEach(c => c.g.visible = true); CANGA.visible = false; _juntas = {}; _chegadas = []; _perdao = null; _fora = true; _inteiros = []; _lava = null; _jatoMaos = null;
  CILS.forEach(C => C.set(0)); CILS.forEach(C => { if (C.poca) C.poca.visible = false; });
  _pega = null; _faces = []; _dirKey = null; _falam = []; _naoOk = null; _serio = false;
  _insert = false; _ombro = null; _segura = []; _canga = null; _cangaChave = false; _briga = null; _paoChave = false; CANGA_CEN.fixo = false; _colunaAberta = true;
  _aberto = true; _grupo = null; _conta = []; _devora = null; _olhar = null; _precisaMoldura = false; _origemDar = null;
  _aguas = []; _rioCorre = null; _consolo = null;
  _pares = []; _po = []; _estrelas = [];
  _alq = null; _lampa = null; _brilhoPeito = []; _maoPeito = null; _cesto = null; _acende = []; _entra = null; _suor = null;
  _ins2d = null; _verboAmb = null; INS.m.visible = false;
  _sai = null; _luzJ = null; _sentados = []; _comem = []; _cura = null; _contaPal = null; _preocupa = false; _peixes = []; _come = []; _faisca = false;
  aguaEm(t);
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); const A = AMB[a], Bm = b ? AMB[b] : null; aguaMat.color.set(Bm ? mixc(A.agua, Bm.agua, k) : A.agua); aguaMat.emissive.set(Bm ? mixc(A.aguaE, Bm.aguaE, k) : A.aguaE); };
  const fA = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');
  const fQ = (a, b) => fala(t, a, b, 'falaConfuso', 'confuso');
  const fM = (a, b) => fala(t, a, b, 'falaMedo', 'medo');
  const closeA = (Q, a, b, yaw0, yaw1, d0, d1, y = 1.3, fov = 34, dy = 0.05) => { const al = [Q[0], y, Q[1]]; camMove(t, a, b, pos(al, yaw0, d0, dy), pos(al, yaw1, d1, dy), al, al, fov); };
  const grp = (LL, p = {}, base = {}, posFn = null, manter = false) => grupo(LL, { luz: L, base: { e: 'serenoN', look: 0, ...base }, p, posFn, manter });
  // o CAMPO: todos nos lugares fixos (quem ficaria fatiado sai do plano inteiro: regras 26/105/165); fig(k) = a pose do figurante NESTE instante (em pé / ajoelhando)
  const POS = { jesus: J, ...LD, doente: t >= 37.08 ? DOE_S : DOE, ...LF };
  const fig = (k, extra = {}) => { const s = sentK(k, t), o = { e: 'serenoN', look: 0.45 * LADO(k), cabeca: 4 * LADO(k) }; if (s > 0) { Object.assign(o, senta(k, s)); _sentados.push(k); } return { ...o, ...extra }; };
  const atrasCam = k => { const P = POS[k], fw = cam.getWorldDirection(new THREE.Vector3()); return (P[0] - cam.position.x) * fw.x + (P[1] - cam.position.z) * fw.z < 1.2; };   // atrás da câmera: fora do quadro
  const campo = (p = {}, quem = null, posFn = null, manter = false) => { const LL = {}; for (const k of (quem || Object.keys(POS))) if (!atrasCam(k)) LL[k] = POS[k];
    const pp = {}; for (const k of Object.keys(LL)) pp[k] = (k === 'jesus' || DISC.includes(k)) ? (p[k] || {}) : fig(k, p[k] || {}); return grp(LL, pp, {}, posFn, manter); };
  const FIG_DOE = ['doente', ...FIGS];
  // os planos PERTO e de cima: quem entra é escolhido à mão (a escolha automática do campo supõe gente em pé); a AUDIT confere corte e borda de cada um
  const poe = (p, ks, posFn = null) => { for (const k of ks) { const q = posFn ? posFn(k) : POS[k]; P_(k, q[0], q[1], (k === 'jesus' || DISC.includes(k)) ? (p[k] || {}) : fig(k, p[k] || {})); } };
  const maoC = (k, sd, Wp) => { const [u, v] = uvVis(k, Wp); return ikG(sd, u, Math.max(v, 680)); };   // (o cesto baixo: braços quase retos)
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p }, L, y);
  // quem COME (ajoelhado): a mordida na palavra w (o pão à boca) ou o pão na mão (já mordido depois da primeira)
  const comendo = (k, w, extra = {}) => ({ ...senta(k, 1), e: 'alegre', ...(w !== null && t > w - 0.45 && t < w + 0.75 ? morde(t, w) : comPao(w !== null && t >= w)), ...extra });

  if (t < 4.56) {
    // ——— 01 · "jesus tá tentando ficar na dele depois que fica sabendo da morte do joão batista,": Jesus SOZINHO na beira do lago (o barco amarrado atrás), triste,
    //      a cabeça baixa; nada da morte se mostra (só o luto no rosto) ———
    _cena = '01 luto'; _foco = ['jesus']; _alt = 0.40;
    amb('lagoC');
    BARCO.visible = true; BARCO.position.set(XB + 1.3, BARCO_Y, SH - 1.4); BARCO.rotation.set(0, 0, 0);
    const JB = [XB - 0.5, SH + 1.1];
    closeA(JB, 0, 4.56, 14, 10, 3.6, 3.25, 1.3, 34);
    P_('jesus', ...JB, { e: 'sad', look: -0.25, queixo: 0.45 * ease(t, 0.6, 1.3) * (1 - 0.6 * ease(t, 3.7, 4.3)) });
  } else if (t < 9.00) {
    // ——— 02 · "aí ele pega um barco e vai pra um lugar deserto, bem longe de cidade.": câmera FIXA na margem; o barco sai para a DIREITA (≥ 1/3 da largura: regra 38),
    //      Pedro rema; a cidade de muralha fica para trás, à esquerda, do outro lado da água ———
    _cena = '02 barco'; _foco = ['jesus']; _alt = 0.25; _dirKey = 'parte';
    amb('lago');
    const bx = XB - 0.9 + 1.55 * clamp((t - 4.56) / 4.44), bz = SH - 4.2;
    BARCO.visible = true; BARCO.position.set(bx, BARCO_Y + 0.02 * Math.sin(t * 2.1), bz); BARCO.rotation.set(0, 0, 0.012 * Math.sin(t * 1.7));
    const al = [XB - 0.1, 1.15, bz]; camAt(pos(al, 0, 11.0, 0.45), al, 34);
    P_('jesus', bx + 0.35, bz + 0.1, { e: 'sad', look: 0.5, cabeca: 4 }, DECK_Y);
    P_('d1', bx - 0.55, bz + 0.05, { e: 'serenoN', look: 0.4, remo: -0.35 + 0.25 * Math.sin(t * 2.6), ...ikBaixo(-1, 234, 684), ...ikBaixo(1, 366, 684) }, DECK_Y);
    const P = cards.jesus.m.position; _partida = { jesus: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 12.20) {
    // ——— 03 · "só que do nada a galera descobre e vai seguindo a pé,": a TRILHA da margem, câmera FIXA e PERTO; três do povo andam para a DIREITA (a mesma direção do barco:
    //      regra 104), de 0,5 m/s, e atravessam mais de 1/3 da largura; nada atrás das cabeças (o barco já foi) ———
    // [v110 rev · 2] os dois da frente ≥ 25% da altura, o terceiro atrás, mais alto na tela
    _cena = '03 a pe'; _foco = ['f1', 'f3']; _alt = 0.25; _dirKey = 'parte';
    amb('lago');
    // [v110 rev · 2] uma FAMÍLIA de mãos dadas (o menino no meio): os três cabem lado a lado com ≥ 25% da altura e atravessam ≥ 1/3 da largura
    const al = [XT - 0.1, 1.0, -3.3]; camAt(pos(al, 0, 7.9, 1.2), al, 40);
    const AND = { f1: [-0.53, -3.25], fb: [0.0, -3.36], f3: [0.53, -3.25] };
    _grupo = { nome: 'galera', ks: Object.keys(AND), n: 3, cabecas: true };
    const kk = clamp((t - 9.0) / 3.2), xa = -0.6 + 1.2 * kk, za = 0.3 - 1.2 * kk;   // na diagonal: para a direita e para o fundo (0,52 m/s)
    const MAOS = { f1: ikBaixo(1, 425, 690), f3: ikBaixo(-1, 175, 690), fb: { ...ikBaixo(-1, 126, 579), ...ikBaixo(1, 474, 579) } };
    for (const [i, k] of Object.keys(AND).entries()) P_(k, XT + AND[k][0] + xa, AND[k][1] + za, { e: 'alegre', look: 0.5, cabeca: 4, ...passo(t, 6.0, i * 0.4), ...MAOS[k] });
    _toques.push(['f1', 'fb'], ['f3', 'fb']);
    const P = cards.f1.m.position; _partida = { f1: proj(P.x, P.y + 0.9, P.z)[0] };
  } else if (t < 13.75) {
    // ——— 04a · "e quando ele desembarca e vê": de LADO (a prancha de perfil, a câmera em 3/4 baixo): Jesus desce a prancha do barco até a areia, andando para a DIREITA,
    //      e, ao pisar na areia, VIRA o rosto para a multidão (fora do quadro, à direita: regra 131) ———
    _cena = '04a desembarca'; _foco = ['jesus']; _alt = 0.25;
    amb('lago');
    BARCO.visible = true; BARCO.position.set(J[0] - 0.4, BARCO_Y, SH - 1.15); BARCO.rotation.set(0, 0, 0);
    PRANCHA.visible = true; PRANCHA.position.set(J[0], (DECK_Y + 0.03) / 2, -5.85); PRANCHA.rotation.set(Math.atan2(DECK_Y, 1.3), 0, 0);
    // a prancha vai da borda do barco (z −6,5, na altura do convés) até a areia (z −5,2); Jesus anda em linha reta (≥ 0,5 m/s) e para na areia antes de virar o rosto
    const zj = tt => lerp(-6.4, -4.75, clamp((tt - 12.22) / 1.23)), yj = z => clamp(DECK_Y * (-5.2 - z) / 1.3, 0, DECK_Y) + 0.02;
    const anda = t < 13.45, ko = ease(t, 13.45, 13.65);
    _olhar = { k: 'jesus', a: 13.45, b: 13.66, lado: 1 };
    const al = [J[0], 1.0, -5.5]; camAt(pos(al, -62, 7.0, 0.9), al, 37);
    P_('jesus', J[0], zj(t), { e: 'serenoN', look: 0.25 + 0.45 * ko, cabeca: 6 * ko, ...(anda ? passo(t, 6.0) : {}) }, yj(zj(t)));
  } else if (t < 14.60) {
    // ——— 04b · "aquela multidão,": o que ele vê: a multidão EM PÉ no campo, de cima, do lado do lago (plano de situação: o verbo já passou) ———
    _cena = '04b multidao'; _foco = []; _alt = 0;
    amb('lago');
    const al = [0, 0.5, -0.3]; camAt(pos(al, 180, 9.4, 7.4), al, 44);
    _grupo = { nome: 'multidão', ks: FIGS, n: 4, cabecas: true };
    campo({}, FIGS);
  } else if (t < 16.00) {
    // ——— 05 · "ele fica com compaixão": Jesus de perto; o rosto passa do sério à TERNURA (a sobrancelha neutra primeiro: regra 72) e a palma se abre para o povo ———
    _cena = '05 compaixao'; _foco = ['jesus']; _alt = 0.40;
    amb('lagoC');
    closeA(J, 14.60, 16.0, 10, 7, 3.4, 3.2, 1.3, 34);
    campo({ jesus: { e: t < 15.1 ? 'serenoN' : 'ternura', look: 0.3, cabeca: 3, ...vai(FALA_P, ease(t, 15.2, 15.65) * (1 - ease(t, 15.68, 15.98))) } }, ['jesus']);
  } else if (t < 18.50) {
    // ——— 06 · "e já começa a curar quem tá doente ali.": o DOENTE (curvado, cansado: sem ferida nenhuma) diante de Jesus; em "curar" a palma de Jesus se estende para ele,
    //      FAÍSCAS suaves saem da mão dele até o doente (regra 50) e uma luz SUAVE cresce ATRÁS do doente (nunca no rosto: regras 13/194); ele se ENDIREITA, sorri e abre as mãos ———
    _cena = '06 cura'; _foco = ['jesus', 'doente']; _alt = 0.25;
    amb('lagoC');
    const al = [(J[0] + DOE[0]) / 2 - 0.1, 1.1, (J[1] + DOE[1]) / 2]; camMove(t, 16.0, 18.5, pos(al, -4, 9.2, 0.5), pos(al, -2, 9.0, 0.5), al, al, 38);
    const kt = ease(t, 16.6, 16.95) * (1 - ease(t, 18.0, 18.42)), ke = ease(t, 17.3, 17.8), ka = ease(t, 17.6, 17.95) * (1 - ease(t, 18.0, 18.42));
    campo({ jesus: { e: 'ternura', look: -0.55, cabeca: -5, ...vai(TU_JE, kt) },
      doente: { e: t < 17.55 ? 'tired' : t < 17.85 ? 'serenoN' : 'alegre', look: 0.5, cabeca: 4, lean: 11 * (1 - ke), queixo: 0.3 * (1 - ke), ergue: 0.25 * ke, ...(ka > 0 ? esp(ka) : {}) } }, ['jesus', 'doente'], null, true);
    _cura = { k: 'doente', o: ease(t, 16.95, 17.6) * (1 - 0.5 * ease(t, 18.0, 18.45)) }; _faisca = true;
  } else if (t < 20.45) {
    // ——— 07 · "aí cai a tarde e os discípulos chegam": a luz ESQUENTA em rampa (o mesmo céu azul: regras 15/23); câmera FIXA; os quatro discípulos vêm da praia ANDANDO
    //      para a câmera, a água atrás deles (só eles no quadro: o sujeito do verbo ≥ 25%) ———
    _cena = '07 tarde'; _foco = ['d1', 'd2', 'd3']; _alt = 0.25;
    amb('lago', 'tarde', ease(t, 18.6, 19.9));
    const CH = { d1: [2.4, -5.2], d2: [3.25, -5.2], d3: [4.1, -5.2] }, dz = tt => -0.95 * (1 - clamp((tt - 18.5) / 1.8));
    const al = [3.25, 0.95, -5.0]; camAt(pos(al, 0, 7.4, 1.3), al, 40);
    _grupo = { nome: 'discípulos', ks: DISC, n: 3, cabecas: true };   // (André vem depois, com o cesto)
    ['d1', 'd2', 'd3'].forEach((k, i) => P_(k, CH[k][0], CH[k][1] + dz(t), { e: 'medo', look: k === 'd1' ? 0.3 : -0.3, cabeca: k === 'd1' ? 3 : -3, ...(t < 20.3 ? passo(t, 6.2, i) : {}) }));
  } else if (t < 23.25) {
    // ——— 08 · '"isso aqui é deserto e já tá tarde,': Pedro e Tiago PREOCUPADOS (a boca de medo, nunca sorriso); Pedro fala com a palma para cima, para Jesus ———
    _cena = '08 deserto'; _foco = ['d1']; _alt = 0.40; _preocupa = true;
    amb('tardeC');
    const al = [(LD.d1[0] + LD.d2[0]) / 2, 1.2, (LD.d1[1] + LD.d2[1]) / 2]; camMove(t, 20.45, 23.25, pos(al, 14, 7.2, 0.15), pos(al, 12, 7.0, 0.15), al, al, 34);
    campo({ d1: { e: fM(21.28, 23.2), look: 0.5, cabeca: 4, ...vai(FALA_P, ease(t, 21.3, 21.75) * (1 - ease(t, 22.82, 23.2))) }, d2: { e: 'medo', look: 0.45, cabeca: 3 } }, ['d1', 'd2']);
    _falam.push('d1');
  } else if (t < 25.40) {
    // ——— 09 · 'manda o povo embora pra comprar comida".': de trás dos discípulos (do lado do lago), Pedro GRANDE na frente estende a palma para o lado de fora;
    //      o POVO em pé lá atrás, no campo ———
    _cena = '09 embora'; _foco = ['d1']; _alt = 0.25; _preocupa = true;
    amb('tarde');
    const al = [-0.9, 1.0, -3.0]; camMove(t, 23.25, 25.4, pos(al, 176, 7.0, 3.8), pos(al, 178, 6.85, 3.75), al, al, 40);
    _grupo = { nome: 'povo', ks: FIGS, n: 2, cabecas: true };
    poe({ d1: { e: fM(23.28, 25.36), look: -0.4, cabeca: -3, ...vai(VAI_D, ease(t, 23.35, 23.8)) }, jesus: { e: 'alegre', look: 0.4, cabeca: 3 } }, ['d1', 'jesus', 'f1', 'f2']);
    _falam.push('d1');
  } else if (t < 28.64) {
    // ——— 10 · 'e jesus, bem calmo: "não precisa ir embora não.': Jesus de perto, SERENO (o rosto acolhedor: o 'calmo' lia como deboche); o 'não' é a palma à frente do peito
    //      (abaixo da barba: regras 3/199), com uma batida em cada "não" ———
    _cena = '10 calmo'; _foco = ['jesus']; _alt = 0.40; _naoOk = t >= 27.0 ? 'jesus' : null;
    amb('tardeC');
    closeA(J, 25.40, 28.64, -8, -5, 3.4, 3.15, 1.3, 34);
    const bat = [27.31, 28.16].reduce((s, a) => s + pulso(t, a, 0.4), 0), kn = ease(t, 27.0, 27.35);
    const nao = reta(SOLTO_O, { ...SOLTO_O, ...ikRamo(1, 395, 578 + 16 * bat, -1) }, kn);
    campo({ jesus: { e: fJ(t, 26.32, 28.62), look: -0.4, cabeca: -3, ...nao, ...(kn > 0.55 ? { palmas: 'd', palmasK: sm((kn - 0.55) / 0.45) } : {}) } }, ['jesus']);
    _falam.push('jesus');
  } else if (t < 30.36) {
    // ——— 11 · 'dá vocês mesmos de comer",': Jesus e Pedro; em "vocês" a palma PARA CIMA estendida para ele (regras 58/75); Pedro trava ('choque') ———
    _cena = '11 voces'; _foco = ['jesus', 'd1']; _alt = 0.25;
    amb('tarde');
    const al = [(J[0] + LD.d1[0]) / 2, 1.1, (J[1] + LD.d1[1]) / 2]; camMove(t, 28.64, 30.36, pos(al, -25, 8.6, 0.4), pos(al, -23, 8.45, 0.4), al, al, 38);
    campo({ jesus: { e: fJ(t, 28.68, 30.32), look: -0.55, cabeca: -5, ...umBraco(reta(SOLTO_O, TU_JE, ease(t, 28.75, 29.15)), reta(NAO_J2, SOLTO_O, ease(t, 28.7, 29.1)), 1) },   // (a direita sai do "não" do 10 e desce; a esquerda se estende)
      d1: { e: t < 29.45 ? 'serenoN' : 'choque', look: 0.5, cabeca: 4 } }, ['jesus', 'd1']);
    _falam.push('jesus');
  } else if (t < 34.84) {
    // ——— 12 · 'e eles: "pera… só tem cinco pães e dois peixes".': André de perto com o CESTO no peito (as duas mãos nas pegas: regra 133): cinco PÃES e dois PEIXES ASSADOS,
    //      cada um separado; cada pão dá um pulinho em "cinco pães" e cada peixe em "dois peixes" (a conta NA palavra: regras 134/179) ———
    _cena = '12 cinco'; _foco = ['d4']; _alt = 0.40; _preocupa = true;
    amb('tardeC');
    const al = [LD.d4[0], 1.15, LD.d4[1]]; camMove(t, 30.36, 34.84, pos(al, -6, 3.5, 0.1), pos(al, -4, 3.35, 0.1), al, al, 34);
    const hop = (tp, i) => tp === 'p' ? (LUGAR5[i][1] < 20 ? 0.03 : -0.025) / PXK * pulso(t, 32.5 + i * 0.13, 0.2) : 0.01 / PXK * pulso(t, 33.36 + i * 0.24, 0.22);
    P_('d4', ...LD.d4, { e: fQ(31.25, 34.8), look: 0.3, cabeca: 3, segura: true });
    const arms = cesto5Em('d4', cestoC('d4'), L, hop); P_('d4', ...LD.d4, { e: fQ(31.25, 34.8), look: 0.3, cabeca: 3, segura: true, ...arms }); cesto5Em('d4', cestoC('d4'), L, hop);
    _cesto = { k: 'd4' }; _falam.push('d4');
    if (t >= 32.5 && t < 34.0) { _conta = [{ nome: 'pães', n: 5, objs: PAES5.map(a => a.m) }, { nome: 'peixes', n: 2, objs: PEIXES2.map(a => a.m) }]; _contaPal = true; }
    _obj = ['cesto com os pães e os peixes', () => { const c = caixaTela([CESTO5.m, ...PAES5.map(a => a.m), ...PEIXES2.map(a => a.m)]); return c ? (c.y1 - c.y0) / 2 : 0; }]; _objMin = 0.10;
    _peixes = PEIXES2;
  } else if (t < 37.08) {
    // ——— 13 · 'ele só manda: "traz aqui pra mim",': câmera fixa; em "traz" a palma de Jesus CHAMA para si; André ANDA com o cesto no peito até o lado dele ———
    _cena = '13 traz'; _foco = ['jesus', 'd4']; _alt = 0.25;
    amb('tarde');
    const al = [0.8, 1.0, -4.1]; camAt(pos(al, 4, 8.4, 1.0), al, 38);
    const D0 = LD.d4, kd = clamp((t - 35.9) / 1.05), xd = [lerp(D0[0], D4P[0], kd), lerp(D0[1], D4P[1], kd)];
    const kc = ease(t, 35.85, 36.15) * (1 - ease(t, 36.55, 36.95));
    campo({ jesus: { e: fJ(t, 35.87, 37.04), look: 0.55, cabeca: 4, ...(kc > 0 ? { ...angMix(SOLTO_O, CHAMA_D(t), kc), ...(kc > 0.5 ? { concha: 'd' } : {}) } : {}) } }, ['jesus']);
    const pd = { e: t < 35.6 ? 'confuso' : 'alegre', look: -0.5, cabeca: -4, segura: true, ...(t > 35.9 && t < 36.95 ? passo(t, 6.2) : {}) };
    P_('d4', ...xd, pd); const arms = cesto5Em('d4', cestoC('d4'), L); P_('d4', ...xd, { ...pd, ...arms }); cesto5Em('d4', cestoC('d4'), L);
    _cesto = { k: 'd4' }; _falam.push('jesus');
  } else if (t < 39.00) {
    // ——— 14 · "faz todo mundo sentar na relva,": do lado do lago, ALTA (≥ 35°: regras 1/57): Jesus GRANDE na frente abre os braços BAIXOS, as palmas para baixo, com uma batida
    //      em "sentar", e o povo lá atrás SENTA sobre os calcanhares (cada um em 0,5 s, um depois do outro: regra 2), em três-quartos para ele ———
    _cena = '14 senta'; _foco = ['jesus']; _alt = 0.25;
    amb('tarde');
    const al = [0, 0.9, -2.3]; camAt(pos(al, 180, 4.6, 4.2), al, 40);
    _grupo = { nome: 'todo mundo', ks: FIGS, n: 4, cabecas: true };
    const kb = ease(t, 37.2, 37.6) * (1 - ease(t, 38.45, 38.9)), bat = 18 * pulso(t, 37.92, 0.45);
    const SENT = { ...SOLTO_O, ...ikBaixo(-1, 128, 650 + bat), ...ikBaixo(1, 472, 650 + bat) };   // (as palmas para baixo, os braços abertos e baixos, o cotovelo junto do corpo)
    poe({ jesus: { e: fJ(t, 37.12, 38.96), look: 0, cabeca: 0, queixo: 0.15 * kb, ...reta(SOLTO_O, SENT, kb) } }, ['jesus', 'f2', 'f7', 'fc', 'f5']);
    _falam.push('jesus');
  } else if (t < 40.78) {
    // ——— 15 · "pega os pães e os peixes,": Jesus e André (câmera alta). André leva o cesto até o MEIO, segurando-o pela pega da direita; a mão direita de Jesus pega a pega
    //      da esquerda (as duas mãos no cesto na troca: regras 16/46/102) e o cesto PASSA para Jesus, BAIXO, sobre a pedra à frente dele ———
    _cena = '15 pega'; _foco = ['jesus', 'd4']; _alt = 0.25;
    amb('tardeC');
    const al = [J[0] + 0.55, 1.0, J[1]]; camMove(t, 39.0, 40.78, pos(al, 4, 4.7, 3.9), pos(al, 2, 4.6, 3.85), al, al, 40);
    campo({}, ['d1', 'd2', ...FIG_DOE.filter(k => k !== 'f3')]);
    const T0 = 39.5, kM = ease(t, 39.05, 39.45), kJ = ease(t, 39.65, 40.15);
    const pj = { e: 'alegre', look: 0.4, cabeca: 3, segura: true }, pd = { e: 'alegre', look: -0.45, cabeca: -4, segura: t < T0 + 0.15 };
    P_('jesus', ...J, pj); P_('d4', ...D4P, pd);
    const CD = cestoAt('d4', CESTO5, CESTO5_PEGA, MAO_BAIXO), CJ = cestoAt('jesus', CESTO5, CESTO5_PEGA, MAO_BAIXO), M = CD.clone().lerp(CJ, 0.6).add(V3(0, 0.05, 0));   // (no meio da troca o cesto sobe um pouco: a pega ao alcance das duas mãos)
    const C = t < 39.5 ? CD.clone().lerp(M, kM) : M.clone().lerp(CJ, kJ);
    poeAdereco(CESTO5, C, L, 'c'); cestoItens(L);
    const pe = ptAdereco(CESTO5, ...CESTO5_PEGA[0]), pdir = ptAdereco(CESTO5, ...CESTO5_PEGA[1]);
    const s = kJ, gpJ = ptAdereco(CESTO5, lerp(CESTO5_PEGA[0][0], CESTO5_PEGA[1][0], s), CESTO5_PEGA[0][1]);
    const kr = ease(t, 39.1, 39.45), kl = ease(t, 39.95, 40.3);
    const jR = maoC('jesus', 1, gpJ), jL = maoC('jesus', -1, pe);
    let jArms = { ...SOLTO_O, ...(kr < 1 ? angMix(SOLTO_O, { ...SOLTO_O, ...jR }, kr) : jR) };
    if (kl > 0) jArms = umBraco(jArms, angMix(SOLTO_O, { ...SOLTO_O, ...jL }, kl), -1);
    const gpD = ptAdereco(CESTO5, lerp(CESTO5_PEGA[0][0], CESTO5_PEGA[1][0], kM), CESTO5_PEGA[0][1]);
    const dL = maoC('d4', -1, gpD), dR = maoC('d4', 1, pdir), krel = ease(t, 39.05, 39.35), klr = ease(t, T0 + 0.15, T0 + 0.5);
    let dArms = { ...SOLTO_O, ...dL, ...dR };
    if (krel > 0) dArms = umBraco(dArms, angMix({ ...SOLTO_O, ...dR }, SOLTO_O, krel), 1);
    if (klr > 0) dArms = umBraco(dArms, angMix({ ...SOLTO_O, ...dL }, SOLTO_O, klr), -1);
    P_('jesus', ...J, { ...pj, ...jArms }); P_('d4', ...D4P, { ...pd, ...dArms });
    poeAdereco(CESTO5, C, L, 'c'); cestoItens(L);
    if (kr >= 1) segura('cesto', 'jesus', 1, gpJ, '#d8a860'); if (kl >= 1) segura('cesto', 'jesus', -1, pe, '#d8a860');
    if (klr <= 0) segura('cesto', 'd4', -1, gpD, '#d8a860'); if (krel <= 0) segura('cesto', 'd4', 1, pdir, '#d8a860');
    const dono = t < T0 ? 'd4' : 'jesus';
    _dar = { nome: 'cesto', obj: CESTO5.m, dono, destino: CJ, palavra: 40.15, desde: 39.05 };
    _cesto = null;   // (baixo: a regra do peito não se aplica)
  } else if (t < 43.10) {
    // ——— 16 · "olha pro céu, abençoa,": Jesus de perto, a câmera BAIXA no corredor (a água e o céu atrás dele). Em "olha pro céu" ERGUE o rosto (regra 71: a cabeça sobe,
    //      as pupilas para cima); em "abençoa" ERGUE o cesto até o peito, e a LUZ desce de fora do quadro ATRÁS dele, contra a água e o céu (Deus só como luz: regras 28/80/103/128);
    //      a luz apaga e ele pousa o cesto de novo na pedra antes do corte ———
    _cena = '16 abencoa'; _foco = ['jesus']; _alt = 0.25;
    amb('tarde');
    const al = [J[0], 1.0, J[1]]; camMove(t, 40.78, 43.1, pos(al, 0, 4.9, 0.3), pos(al, 0, 4.75, 0.3), al, al, 34);
    const ke = ease(t, 40.82, 41.2) * (1 - ease(t, 42.7, 43.0)), kc = ease(t, 41.5, 41.9) * (1 - ease(t, 42.6, 43.0));
    const pj = { e: 'alegre', ergue: ke, cima: ke, segura: true }; if (ke >= 1) _cima = ['jesus'];
    // [v110 rev · 3] a BÊNÇÃO: a mão direita fica na pega do cesto (pousado na pedra); a esquerda sobe com o braço RETO (sem cotovelo para fora) até o alto, aberta para o céu
    const B0 = { ...SOLTO_O, ...cestoArms() }, B1 = { ...B0, ...ikG(-1, 40, 300) }, aB = angMix(B0, B1, kc);
    function cestoArms() { return { ...ikG(-1, ...MAO_BAIXO[0]), ...ikG(1, ...MAO_BAIXO[1]) }; }
    P_('jesus', ...J, { ...pj, ...SOLTO_O, ...aB, ...(kc > 0.5 ? { concha: 'e' } : {}) });
    poeAdereco(CESTO5, cestoAt('jesus', CESTO5, CESTO5_PEGA, MAO_BAIXO), L, 'c'); cestoItens(L);
    segura('cesto', 'jesus', 1, poseCartao('jesus', ...MAO_BAIXO[1]), '#d8a860'); if (kc <= 0.02) segura('cesto', 'jesus', -1, poseCartao('jesus', ...MAO_BAIXO[0]), '#d8a860');
    _luzJ = ease(t, 41.85, 42.3) * (1 - ease(t, 42.55, 43.0));
  } else if (t < 44.25) {
    // ——— 17a · "parte": INSERT das mãos à altura do peito. O cesto pousado na pedra; a mão direita TIRA um pão do cesto (ficam quatro: a conta fecha), as duas mãos
    //      o seguram à frente do peito e o PARTEM: as metades se afastam com o MIOLO claro para a câmera (regras 8/44/134), sem migalhas voando ———
    _cena = '17a parte'; _foco = []; _alt = 0; _insert = true; _paoChave = true;
    amb('tardeC');
    const al = [J[0], 0.78, J[1]]; camAt(pos(al, 6, 1.55, 0.06), al, 32);
    const pj = { e: 'alegre', look: 0, segura: true };
    P_('jesus', ...J, pj);
    const C = cestoAt('jesus', CESTO5, CESTO5_PEGA, MAO_BAIXO); poeAdereco(CESTO5, C, L, 'c');
    const kp = ease(t, 43.12, 43.32), kl = ease(t, 43.32, 43.45), ke = ease(t, 43.36, 43.49), kb = ease(t, 43.62, 43.92);
    const PA = ptAdereco(CESTO5, ...LUGAR5[3]), f = V3(0, 0, 1).applyQuaternion(cam.quaternion);
    const [ua, va] = uvVis('jesus', PA), PEITO = [300, 518];   // (o pão no peito, as mãos em v ≤ 520: quem segura, regra 197)
    // a direita: da pega ao pão (43,12–43,32), o pão sobe ao peito (43,32–43,55); a esquerda solta a pega e vem segurar o outro lado (43,34–43,56); partem (43,62–43,92)
    //   (cada trecho interpola os ÂNGULOS entre duas poses de cotovelo junto do corpo: nada de cotovelo para fora no caminho)
    const Q = (sd, u, v) => ({ ...SOLTO_O, ...ikG(sd, u, v) });
    const R0 = Q(1, ...MAO_BAIXO[1]), Rg = Q(1, ua + 10, va + 6), Rc = Q(1, PEITO[0] + 56, PEITO[1]), Rs = Q(1, PEITO[0] + 72, PEITO[1]);
    const L0 = Q(-1, ...MAO_BAIXO[0]), Lc = Q(-1, PEITO[0] - 56, PEITO[1]), Ls = Q(-1, PEITO[0] - 72, PEITO[1]);
    const aR = kb > 0 ? angMix(Rc, Rs, kb) : kl > 0 ? angMix(Rg, Rc, kl) : angMix(R0, Rg, kp), aL = kb > 0 ? angMix(Lc, Ls, kb) : angMix(L0, Lc, ke);
    P_('jesus', ...J, { ...pj, ...SOLTO_O, armL: aL.armL, bendL: aL.bendL, armR: aR.armR, bendR: aR.bendR });
    const Rm = bracoPos(_pose.jesus.arms, 1).mao, Lm = bracoPos(_pose.jesus.arms, -1).mao;
    const naMao = kl > 0;   // o pão saiu do cesto
    cestoItens(L, () => 0, naMao ? 3 : -1);
    if (kp <= 0.05) segura('cesto', 'jesus', 1, poseCartao('jesus', ...MAO_BAIXO[1]), '#d8a860');
    if (ke <= 0.05) segura('cesto', 'jesus', -1, poseCartao('jesus', ...MAO_BAIXO[0]), '#d8a860');
    const Wr = poseCartao('jesus', ...Rm), Wl = poseCartao('jesus', ...Lm), Wm = Wr.clone().lerp(Wl, 0.5);
    if (!naMao && kp > 0.95) segura('pão', 'jesus', 1, Wr, '#d89a4a');
    if (naMao && kb <= 0) { ancora(PAO_J, PAO_C[0], PAO_C[1], (ke > 0.5 ? Wm : Wr).clone().addScaledVector(f, 0.05), L); segura('pão', 'jesus', 1, Wr, '#d89a4a'); if (ke >= 1) segura('pão', 'jesus', -1, Wl, '#d89a4a'); }
    if (kb > 0) { ancora(MEIA_J[0], 70, PAO_C[1], Wl.clone().addScaledVector(f, 0.05), L); ancora(MEIA_J[1], 242, PAO_C[1], Wr.clone().addScaledVector(f, 0.05), L);
      segura('metade', 'jesus', -1, Wl, '#d89a4a'); segura('metade', 'jesus', 1, Wr, '#d89a4a'); }
    _obj = ['o pão partido', () => { const c = caixaTela(kb > 0 ? MEIA_J.map(a => a.m) : naMao ? [PAO_J.m] : [PAES5[3].m]); return c ? c.y1 - c.y0 : 0; }]; _objMin = 0.10;
  } else if (t < 46.20) {
    // ——— 17b · "e entrega pros discípulos irem distribuindo.": Jesus e André de perto (o cesto na pedra à frente de Jesus); a metade da direita vai PELA MÃO até as mãos
    //      em concha de André (regras 32/46/47), que a leva para distribuir ———
    _cena = '17b entrega'; _foco = ['jesus', 'd4']; _alt = 0.25;
    amb('tardeC');
    const al = [(J[0] + D4P[0]) / 2, 1.0, J[1] + 0.05]; camMove(t, 44.25, 46.2, pos(al, -3, 5.7, 0.3), pos(al, -2, 5.6, 0.3), al, al, 38);
    const kd = ease(t, 44.3, 44.75), kz = ease(t, 45.3, 45.8);
    const pj = { e: 'alegre', look: 0.5, cabeca: 4, segura: true };
    P_('jesus', ...J, pj); const RECEBE = { ...SOLTO_O, ...ikBaixo(-1, 66, 552), concha: 'e' };
    const pd = { e: 'alegre', look: -0.5, cabeca: -4 };
    P_('d4', ...D4P, { ...pd, ...vai(RECEBE, ease(t, 44.25, 44.5)) });
    const C = cestoAt('jesus', CESTO5, CESTO5_PEGA, MAO_BAIXO); poeAdereco(CESTO5, C, L, 'c'); cestoItens(L, () => 0, 3);
    const f = V3(0, 0, 1).applyQuaternion(cam.quaternion), Dst = frente(maoW('d4', -1), 0.04);
    const Lm = [252, 520], R0 = poseCartao('jesus', 420, 560), Pd = R0.clone().lerp(Dst, kd).add(V3(0, -0.08 * Math.sin(Math.PI * Math.min(kd, 1)), 0));   // (o caminho desce em arco: a mão passa longe do ombro)
    let jArms = { ...SOLTO_O, ...ikG(-1, ...Lm), ...ikRamo(1, ...uvVis('jesus', Pd), -1) };
    if (t > 44.85) jArms = umBraco(jArms, angMix({ ...SOLTO_O, ...ikRamo(1, ...uvVis('jesus', Pd), -1) }, SOLTO_O, ease(t, 44.85, 45.3)), 1);
    P_('jesus', ...J, { ...pj, ...jArms });
    const Wl = poseCartao('jesus', ...Lm); ancora(MEIA_J[0], 70, PAO_C[1], Wl.clone().addScaledVector(f, 0.05), L); segura('metade', 'jesus', -1, Wl, '#d89a4a');
    if (t < 44.75) { ancora(MEIA_J[1], 242, PAO_C[1], Pd.clone().addScaledVector(f, 0.05), L); segura('metade', 'jesus', 1, Pd, '#d89a4a'); }
    else { const pc = kz > 0 ? reta(RECEBE, { ...SOLTO_O, ...ikBaixo(-1, 200, 600) }, kz) : RECEBE; P_('d4', ...D4P, { ...pd, segura: true, ...pc });
      const Dm = frente(maoW('d4', -1), 0.02); ancora(MEIA_J[1], 242, PAO_C[1], Dm.clone().addScaledVector(f, 0.05), L); segura('metade', 'd4', -1, Dm, '#d89a4a'); }
    if (t > 44.4 && t < 45.2) _toques.push(['d4', 'jesus']);   // a entrega: a mão de Jesus chega às mãos de André
    _dar = t < 45.2 ? { nome: 'metade do pão', obj: MEIA_J[1].m, dono: t < 44.75 ? 'jesus' : 'd4', destino: Dst, palavra: 44.75, desde: 44.3, recebe: 'd4', alt: () => { const c = caixaTela([MEIA_J[1].m]); return c ? c.y1 - c.y0 : 0; } } : null;
    _grupo = t >= 44.3 && t <= 44.85 ? { nome: 'discípulos', ks: ['d4'], n: 1, cabecas: true } : null;
  } else if (t < 48.52) {
    // ——— 18 · "e o mais doido é que todo mundo come": de cima e de PERTO (≥ 35°), o bloco da direita ajoelhado na relva come: cada um leva o pão à BOCA e ele aparece
    //      MORDIDO (como no 107: sem migalhas); a mulher da frente morde em "come" ———
    _cena = '18 come'; _foco = ['f8']; _alt = 0.25;
    amb('tarde');
    const al = [1.2, 0.4, 0.9]; camMove(t, 46.2, 48.52, pos(al, 1, 3.6, 3.5), pos(al, 0, 3.55, 3.45), al, al, 40);
    _grupo = { nome: 'todo mundo', ks: FIGS, n: 2, cabecas: true };
    const W = { f8: 48.16, f5: 46.75 };   // (a mulher e o menino da frente, de perto: ninguém cobre ninguém)
    const p = {}; for (const k of Object.keys(W)) p[k] = comendo(k, W[k]);
    poe(p, Object.keys(W), k => ({ f5: [0.8, 0.9], f8: [1.6, 0.9] })[k]);
    _comem = Object.keys(W).filter(k => cards[k].m.visible); _come = [{ k: 'f8', palavra: 48.16 }];
  } else if (t < 49.86) {
    // ——— 19 · "e fica satisfeito,": de cima e de perto, a velha e o menino ajoelhados mordem o pão e SORRIEM, satisfeitos ———
    _cena = '19 satisfeito'; _foco = ['fc']; _alt = 0.25;
    amb('tardeC');
    const al = [(LF.fb[0] + LF.fc[0]) / 2, 0.4, LF.fb[1]]; camMove(t, 48.52, 49.86, pos(al, -1, 3.6, 3.5), pos(al, 0, 3.55, 3.45), al, al, 40);
    const W = { fb: 48.99, fc: 49.3 };
    const p = {}; for (const k of Object.keys(W)) p[k] = comendo(k, W[k]);
    poe(p, ['fb', 'fc'], k => ({ fb: [-1.6, 0.9], fc: [-0.8, 0.9] })[k]);
    _comem = ['fb', 'fc'].filter(k => cards[k].m.visible); _come = [{ k: 'fb', palavra: 48.99 }];
  } else if (t < 53.28) {
    // ——— 20 · "e ainda juntam doze cestos cheios de sobra.": ao lado do campo, onze cestos CHEIOS (o monte de pedaços por cima da borda) no capim, e Pedro chega com o
    //      DÉCIMO SEGUNDO; em "doze cestos" os doze à vista, separados (regras 134/179); os discípulos de PERTO atrás deles, maravilhados ———
    _cena = '20 doze'; _foco = ['d3', 'd4', 'd1']; _alt = 0.25;
    amb('tarde');
    const al = [GX, 0.7, GZ - 0.15]; camMove(t, 49.86, 53.28, pos(al, 2, 4.9, 3.8), pos(al, 0, 4.8, 3.75), al, al, 40);
    const D1 = [GX + 0.75, GZ - 1.6], kd = clamp((t - 49.9) / 0.9), xd = [D1[0], lerp(GZ - 2.4, D1[1], kd)];   // Pedro vem da praia (de trás) com o 12º
    poe({ d3: { e: 'choque', look: 0.3, cabeca: 3 }, d4: { e: 'choque', look: 0.2, cabeca: 2 } }, ['d3', 'd4'], k => ({ d3: [GX - 0.75, GZ - 1.6], d4: [GX, GZ - 1.6] })[k]);
    const pd = { e: 'alegre', look: -0.4, cabeca: -4, segura: true, ...(kd > 0 && kd < 1 ? passo(t, 6.2) : {}) };
    cestosChao(11, L);
    P_('d1', ...xd, pd);
    const P12 = [[62, 92], [238, 92]], M12 = MAO_BAIXO;   // o 12º cesto BAIXO, os braços quase retos
    const C12 = () => { const Pa = poseCartao('d1', ...M12[0]), Pb = poseCartao('d1', ...M12[1]), up = V3(0, 1, 0).applyQuaternion(cam.quaternion); return frente(Pa.clone().lerp(Pb, 0.5), 0.05).addScaledVector(up, (P12[0][1] - 100) * 0.0016); };
    P_('d1', ...xd, { ...pd, ...SOLTO_O, ...ikG(-1, ...M12[0]), ...ikG(1, ...M12[1]) });
    poeAdereco(CESTOS12[11], C12(), L, 'c'); segura('cesto', 'd1', -1, poseCartao('d1', ...M12[0]), '#d8a860'); segura('cesto', 'd1', 1, poseCartao('d1', ...M12[1]), '#d8a860');
    _grupo = { nome: 'discípulos', ks: DISC, n: 3, cabecas: true };
    if (t >= 50.6 && t < 52.1) { _conta = [{ nome: 'cestos', n: 12, objs: CESTOS12.map(a => a.m) }]; _contaPal = true; }
  } else if (t < 56.84) {
    // ——— 21 · "tipo assim… são uns cinco mil homens comendo,": do lado de Jesus, de cima e de perto, os HOMENS da primeira fileira ajoelhados comem (a mordida em "comendo"),
    //      as outras fileiras atrás deles também ———
    _cena = '21 cinco mil'; _foco = ['f7', 'f9']; _alt = 0.25;
    amb('tarde');
    const al = [1.2, 0.4, -1.9]; camMove(t, 53.28, 56.84, pos(al, 180, 3.6, 3.5), pos(al, 181, 3.7, 3.6), al, al, 40);
    _grupo = { nome: 'homens', ks: ['f1', 'f3', 'f7', 'f9', 'f6', 'doente'], n: 2, cabecas: true };
    const W = { f7: 56.12, f9: 54.9 };
    const p = {}; for (const k of Object.keys(W)) p[k] = comendo(k, W[k]);
    poe(p, Object.keys(W), k => ({ f7: [0.8, -1.9], f9: [1.6, -1.9] })[k]);
    _comem = Object.keys(W).filter(k => cards[k].m.visible); _come = [{ k: 'f7', palavra: 56.12 }];
  } else if (t < 58.74) {
    // ——— 22 · "fora mulheres e crianças,": de cima e de perto, as MULHERES e as CRIANÇAS ajoelhadas, cada uma com o pão, sorriem ———
    _cena = '22 mulheres'; _foco = ['fc']; _alt = 0.25;
    amb('tarde');
    const al = [-1.2, 0.4, 0.9]; camMove(t, 56.84, 58.74, pos(al, 10, 3.6, 3.3), pos(al, 12, 3.7, 3.4), al, al, 40);
    _grupo = { nome: 'mulheres e crianças', ks: ['f2', 'f4', 'f5', 'f8', 'fa', 'fb', 'fc'], n: 2, cabecas: true };
    const W = { fb: null, fc: null };
    const p = {}; for (const k of Object.keys(W)) p[k] = comendo(k, W[k] ?? 48.99);
    poe(p, Object.keys(W), k => ({ fb: [-1.6, 0.9], fc: [-0.8, 0.9] })[k]);
    _comem = Object.keys(W).filter(k => cards[k].m.visible);
  } else if (t < 60.84) {
    // ——— 23 · "e fica aquele silêncio interno de": Pedro e João, junto dos cestos, olham as sobras em SILÊNCIO, maravilhados (a boca fechada, sem sorriso aberto) ———
    _cena = '23 silencio'; _foco = ['d1', 'd3']; _alt = 0.25;
    amb('tardeC');
    const al = [GX + 0.1, 0.9, GZ - 0.9]; camMove(t, 58.74, 60.84, pos(al, -8, 5.7, 2.9), pos(al, -6, 5.55, 2.85), al, al, 40);
    cestosChao(12, L);
    poe({ d1: { e: 'serenoN', look: -0.3, cabeca: -3, queixo: 0.3 }, d3: { e: 'serenoN', look: 0.3, cabeca: 3, queixo: 0.3 } }, ['d1', 'd3'], k => ({ d1: [GX + 0.65, GZ - 1.55], d3: [GX - 0.5, GZ - 1.7] })[k]);
  } else {
    // ——— 24 · '"como isso acabou de acontecer?".': o plano final, de cima: Jesus no meio, sereno, o DOENTE curado ajoelhado com o pão (regra 156), os discípulos
    //      atrás; a câmera se AFASTA devagar; ninguém fatiado na borda de baixo ———
    _cena = '24 final'; _foco = ['jesus', 'doente']; _alt = 0.25;
    amb('tarde');
    const al = [-0.42, 0.6, -3.2]; camMove(t, 60.84, DUR, pos(al, 0, 3.6, 3.3), pos(al, 0, 3.75, 3.4), al, al, 42);
    poe({ jesus: { e: 'alegre', look: -0.3, cabeca: -3 }, d1: { e: 'serenoN' }, d3: { e: 'serenoN' }, doente: comendo('doente', null, { e: 'alegre' }) }, ['jesus', 'doente']);
    _comem = ['doente'].filter(k => cards[k].m.visible);
  }
  if (TESTE) testeQuebra(TESTE, t);
  // [regra 198] todo efeito PRESO a um cartão vem DEPOIS do P_ (com a posição DESTE quadro): a coluna da bênção atrás de Jesus, a luz da cura atrás do doente e as faíscas da mão
  if (_luzJ !== null && _luzJ > 0.001 && cards.jesus.m.visible) colunaJ('jesus', _luzJ);
  if (_cura && _cura.o > 0.001) luzCura(_cura.k, _cura.o);
  if (_faisca) faiscasCura(t);
  if (MOLDURA.visible) moldura(true);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}
