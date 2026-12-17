// ——— [109] o cesto dos cinco pães e dois peixes: os 7 itens presos ao desenho do cesto (cada um é um adereço: a CONTA na tela); hop(tipo, i) = pulinho na palavra do número ———
function cestoItens(luzc, hop = () => 0) { const f = V3(0, 0, 1).applyQuaternion(cam.quaternion);
  PAES5.forEach((A, i) => { const [px, py] = LUGAR5[i], P = ptAdereco(CESTO5, px, py - hop('p', i)).addScaledVector(f, py < 0 ? 0.006 : 0.012); poeAdereco(A, P, luzc); });
  PEIXES2.forEach((A, i) => { const [px, py] = LUGAR2[i], P = ptAdereco(CESTO5, px, py - hop('f', i)).addScaledVector(f, 0.018); poeAdereco(A, P, luzc); }); }
// o cesto no peito de k (as duas mãos nas pegas, o centro em C); registra as mãos (regra 16) e devolve os braços
// o centro do cesto à frente do peito de k, corrigido pela projeção: as pegas caem em v ≈ alvo no DESENHO (a câmera alta empurra o ponto da frente para baixo)
function cestoC(k, v = 552, d = 0.06) { let C = centroCesto(k, v, 0, d); const [, v1] = uvVis(k, C); return centroCesto(k, v - (v1 - v) - 10, 0, d); }
// [109 · regras 16/133] as MÃOS ficam em pontos FIXOS do desenho (u 176/424, v 532: à frente do peito, os punhos 80 px abaixo dos ombros, sem cotovelo em T) e o cesto é
//   posto ENTRE elas (as pegas nas mãos); assim a câmera alta não empurra as mãos para cima nem para baixo
const MAO_CESTO = [[230, 515], [370, 515]];   // [v110] as mãos na BORDA da frente, no peito (v ≤ 520): os cotovelos ficam ABAIXO do ombro (nada de braço em T)
const MAO_BAIXO = [[228, 688], [372, 688]];   // [v110] o cesto BAIXO, à frente das coxas, os braços quase retos (cotovelos junto do corpo: regra 133) — nos planos abertos a mão no peito fica perto da barba (regra 199)
function cestoAt(k, A = CESTO5, pega = CESTO5_PEGA, MC = MAO_CESTO) { const Pa = poseCartao(k, ...MC[0]), Pb = poseCartao(k, ...MC[1]), up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  return frente(Pa.clone().lerp(Pb, 0.5), 0.01).addScaledVector(up, (pega[0][1] - A.hpx / 2) * A.pxm); }
function cesto5Em(k, C, luzc, hop, MC = MAO_CESTO) { poeAdereco(CESTO5, cestoAt(k, CESTO5, CESTO5_PEGA, MC), luzc, 'c'); cestoItens(luzc, hop); const a = poseCartao(k, ...MC[0]), b = poseCartao(k, ...MC[1]);
  segura('cesto', k, -1, a, '#d8a860'); segura('cesto', k, 1, b, '#d8a860'); return { ...SOLTO_O, ...ikG(-1, ...MC[0]), ...ikG(1, ...MC[1]) }; }
// o adereço A na mão (lado sd) de k: o ponto (px, py) do desenho fica no punho
function naMao(A, k, sd, px, py, luzc, nome, cor) { const P = maoW(k, sd), f = V3(0, 0, 1).applyQuaternion(cam.quaternion); ancora(A, px, py, P.clone().addScaledVector(f, 0.03), luzc); segura(nome, k, sd, P, cor); return A; }
// quando cada um SENTA (regra 2: 0,45 s de rampa dentro do plano 14, um depois do outro)
const ORD_SENTA = [...FIGS].sort((a, b) => LF[b][1] - LF[a][1]);   // a fileira da FRENTE senta primeiro (ninguém de pé cobre quem já sentou)
const T_SENTA = k => 37.55 + Math.max(0, ORD_SENTA.indexOf(k)) * 0.075 + (k === 'doente' ? 0.4 : 0);
const sentK = (k, t) => ease(t, T_SENTA(k), T_SENTA(k) + 0.45);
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
  _sai = null; _luzJ = null; _sentados = []; _comem = []; _cura = null; _contaPal = null; _preocupa = false; _peixes = [];
  aguaEm(t);
  let L;
  const amb = (a, b, k) => { L = ambiente(AMB[a], b ? AMB[b] : undefined, k); const A = AMB[a], Bm = b ? AMB[b] : null; aguaMat.color.set(Bm ? mixc(A.agua, Bm.agua, k) : A.agua); aguaMat.emissive.set(Bm ? mixc(A.aguaE, Bm.aguaE, k) : A.aguaE); };
  const fC = (a, b) => fala(t, a, b, 'falaCalmo', 'calmo');
  const fA = (a, b) => fala(t, a, b, 'falaAlegre', 'alegre');
  const fQ = (a, b) => fala(t, a, b, 'falaConfuso', 'confuso');
  const fM = (a, b) => fala(t, a, b, 'falaMedo', 'medo');
  const fX = (a, b) => fala(t, a, b, 'falaChoque', 'choque');
  const closeA = (Q, a, b, yaw0, yaw1, d0, d1, y = 1.3, fov = 34, dy = 0.05) => { const al = [Q[0], y, Q[1]]; camMove(t, a, b, pos(al, yaw0, d0, dy), pos(al, yaw1, d1, dy), al, al, fov); };
  const grp = (LL, p = {}, base = {}, posFn = null, manter = false) => grupo(LL, { luz: L, base: { e: 'serenoN', look: 0, ...base }, p, posFn, manter });
  // o CAMPO: todos nos lugares fixos (quem ficaria fatiado sai do plano inteiro: regras 26/105/165); fig(k) = a pose do figurante NESTE instante (em pé / sentando / comendo)
  const POS = { jesus: J, ...LD, doente: t >= 37.08 ? DOE_S : DOE, ...LF };
  const fig = (k, extra = {}) => { const s = sentK(k, t), o = { e: 'serenoN', look: 0.45 * LADO(k), cabeca: 4 * LADO(k) }; if (s > 0) { Object.assign(o, senta(k, s)); _sentados.push(k); } return { ...o, ...extra }; };
  const come = (k, ph) => ({ e: 'alegre', paoMao: 'd', segura: true, ...comeMao(t, ph) });
  const atrasCam = k => { const P = POS[k], fw = cam.getWorldDirection(new THREE.Vector3()); return (P[0] - cam.position.x) * fw.x + (P[1] - cam.position.z) * fw.z < 1.2; };   // atrás da câmera: fora do quadro
  const campo = (p = {}, quem = null, posFn = null, manter = false) => { const LL = {}; for (const k of (quem || Object.keys(POS))) if (!atrasCam(k)) LL[k] = POS[k];
    const pp = {}; for (const k of Object.keys(LL)) pp[k] = (k === 'jesus' || DISC.includes(k)) ? (p[k] || {}) : fig(k, p[k] || {}); return grp(LL, pp, {}, posFn, manter); };
  const FIG_DOE = ['doente', ...FIGS];
  const maoC = (k, sd, Wp) => { const [u, v] = uvVis(k, Wp); return ikG(sd, u, Math.max(v, 686)); };   // (o cesto baixo: braços quase retos)   // (pega do cesto: o peito, regra 133)
  const P_ = (k, x, z, p, y = 0) => pessoa(k, x, z, { e: 'serenoN', blink: B(t, SEED[k] || 3), look: 0, ...SOLTO_O, ...p }, L, y);

