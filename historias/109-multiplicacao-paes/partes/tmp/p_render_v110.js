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
    // ——— 03 · "só que do nada a galera descobre e vai seguindo a pé,": a TRILHA da margem; câmera FIXA; quatro do povo andam para a DIREITA (a mesma direção do barco:
    //      regra 104), o barco pequeno lá longe na água ———
    _cena = '03 a pe'; _foco = []; _alt = 0;
    amb('lago');
    const al = [XT + 0.2, 0.95, -3.0]; camAt(pos(al, 0, 20.0, 1.6), al, 34);
    BARCO.visible = true; BARCO.position.set(XT + 2.0 + 0.6 * (t - 9.0), BARCO_Y, SH - 30); BARCO.rotation.set(0, 0, 0);
    const AND = { f1: [-2.1, -3.0], f3: [-1.2, -2.7], f7: [-0.3, -3.1], f9: [0.6, -2.8] };
    _grupo = { nome: 'galera', ks: Object.keys(AND), n: 3, cabecas: true };
    const xa = tt => 0.6 * (tt - 9.0);
    for (const [i, k] of Object.keys(AND).entries()) P_(k, XT + AND[k][0] + xa(t), AND[k][1], { e: 'alegre', look: 0.5, cabeca: 4, ...passo(t, 6.0, i * 1.3) });
  } else if (t < 14.60) {
    // ——— 04 · "e quando ele desembarca e vê aquela multidão,": o barco encostado na praia; Jesus DESCE pela prancha até a areia (o pé sempre numa superfície) e, ao parar,
    //      VIRA a cabeça para a multidão em pé à direita (regra 131) ———
    _cena = '04 desembarca'; _foco = ['jesus']; _alt = 0.12;
    amb('lago'); multidao(true, 0);
    BARCO.visible = true; BARCO.position.set(J[0] - 0.4, BARCO_Y, SH - 1.15); BARCO.rotation.set(0, 0, 0);
    PRANCHA.visible = true; PRANCHA.position.set(J[0] + 0.05, (DECK_Y + 0.03) / 2, -5.85); PRANCHA.rotation.set(Math.atan2(DECK_Y, 1.3), 0, 0);
    // a prancha vai da borda do barco (z −6,5, na altura do convés) até a areia (z −5,2); Jesus anda em linha reta (≥ 0,5 m/s o tempo todo) e para antes de virar a cabeça
    const z0 = -5.75, z1 = J[1], zj = tt => lerp(z0, z1, clamp((tt - 12.25) / 1.3)), yj = z => clamp(DECK_Y * (-5.2 - z) / 1.3, 0, DECK_Y) + 0.02;
    const anda = t > 12.25 && t < 13.55, ko = ease(t, 13.6, 13.95);
    _olhar = { k: 'jesus', a: 13.55, b: 14.0, lado: 1 };
    _grupo = { nome: 'multidão', ks: FIGS, n: 4, cabecas: true };
    const al = [0.15, 0.6, -2.6]; camAt(pos(al, 0, 10.0, 8.6), al, 42);
    campo({ jesus: { e: 'serenoN', look: 0.65 * ko, cabeca: 6 * ko, ...(anda ? passo(t, 6.0) : {}) } }, ['jesus', ...FIGS], (k, tt) => k === 'jesus' ? [J[0], zj(tt), yj(zj(tt))] : POS[k], true);
  } else if (t < 16.00) {
    // ——— 05 · "ele fica com compaixão": Jesus de perto; o rosto passa do sério à TERNURA (a sobrancelha neutra primeiro: regra 72) e a palma se abre para o povo ———
    _cena = '05 compaixao'; _foco = ['jesus']; _alt = 0.40;
    amb('lagoC');
    closeA(J, 14.60, 16.0, 10, 7, 3.4, 3.2, 1.3, 34);
    campo({ jesus: { e: t < 15.1 ? 'serenoN' : 'ternura', look: 0.3, cabeca: 3, ...vai(FALA_P, ease(t, 15.2, 15.65) * (1 - ease(t, 15.68, 15.98))) } }, ['jesus']);
  } else if (t < 18.50) {
    // ——— 06 · "e já começa a curar quem tá doente ali.": o DOENTE (curvado, cansado: sem ferida nenhuma) diante de Jesus; em "curar" a palma de Jesus se estende para ele
    //      e uma luz SUAVE e quente cresce ATRÁS do doente (nunca no rosto: regras 13/194); ele se ENDIREITA (0,5 s), sorri e abre as mãos ———
    _cena = '06 cura'; _foco = ['jesus', 'doente']; _alt = 0.25;
    amb('lagoC');
    const al = [(J[0] + DOE[0]) / 2 - 0.1, 1.1, (J[1] + DOE[1]) / 2]; camMove(t, 16.0, 18.5, pos(al, -4, 9.2, 0.5), pos(al, -2, 9.0, 0.5), al, al, 38);
    const kt = ease(t, 16.75, 17.15) * (1 - ease(t, 18.0, 18.42)), ke = ease(t, 17.3, 17.8), ka = ease(t, 17.6, 17.95) * (1 - ease(t, 18.0, 18.42));
    campo({ jesus: { e: 'ternura', look: -0.55, cabeca: -5, ...vai(TU_JE, kt) },
      doente: { e: t < 17.55 ? 'tired' : t < 17.85 ? 'serenoN' : 'alegre', look: 0.5, cabeca: 4, lean: 11 * (1 - ke), queixo: 0.3 * (1 - ke), ergue: 0.25 * ke, ...(ka > 0 ? esp(ka) : {}) } }, ['jesus', 'doente'], null, true);
    _cura = { k: 'doente', o: ease(t, 16.95, 17.6) * (1 - 0.5 * ease(t, 18.0, 18.45)) };
  } else if (t < 20.45) {
    // ——— 07 · "aí cai a tarde e os discípulos chegam": câmera FIXA e alta; a luz ESQUENTA em rampa (o mesmo céu azul: regras 15/23); os quatro discípulos CHEGAM pelos dois
    //      lados até os lugares deles, atrás de Jesus; o povo em pé ———
    _cena = '07 tarde'; _foco = ['jesus']; _alt = 0.12;
    amb('lago', 'tarde', ease(t, 18.6, 19.9)); multidao(true, 0);
    const al = [0, 0.6, -2.8]; camAt(pos(al, 0, 10.5, 9.0), al, 42);
    // os quatro vêm do BARCO (da praia, atrás): andam para a câmera até os lugares deles (nenhuma borda: regras 6/156)
    const dz = tt => 1.1 * (1 - clamp((tt - 18.5) / 1.2));
    _grupo = { nome: 'discípulos', ks: DISC, n: 3, cabecas: true };
    campo({ jesus: { e: 'ternura', look: 0, cabeca: 0 }, doente: { e: 'alegre' } }, ['jesus', ...FIG_DOE], null, true);
    DISC.forEach((k, i) => P_(k, LD[k][0], LD[k][1] - dz(t), { e: 'medo', look: -0.4 * Math.sign(LD[k][0]), cabeca: -3 * Math.sign(LD[k][0]), ...(t < 19.7 ? passo(t, 6.2, i) : {}) }));
  } else if (t < 23.25) {
    // ——— 08 · '"isso aqui é deserto e já tá tarde,': Pedro e Tiago PREOCUPADOS (a boca de medo, nunca sorriso); Pedro fala com a palma para cima, para Jesus ———
    _cena = '08 deserto'; _foco = ['d1']; _alt = 0.40; _preocupa = true;
    amb('tardeC');
    const al = [(LD.d1[0] + LD.d2[0]) / 2, 1.2, (LD.d1[1] + LD.d2[1]) / 2]; camMove(t, 20.45, 23.25, pos(al, 14, 7.2, 0.15), pos(al, 12, 7.0, 0.15), al, al, 34);
    campo({ d1: { e: fM(21.28, 23.2), look: 0.5, cabeca: 4, ...vai(FALA_P, ease(t, 21.3, 21.75) * (1 - ease(t, 22.82, 23.2))) }, d2: { e: 'medo', look: 0.45, cabeca: 3 } }, ['d1', 'd2']);
    _falam.push('d1');
  } else if (t < 25.40) {
    // ——— 09 · 'manda o povo embora pra comprar comida".': de trás dos discípulos, o POVO em pé no campo; Pedro estende a palma para o lado de fora (as aldeias, longe) ———
    _cena = '09 embora'; _foco = ['d1']; _alt = 0.12; _preocupa = true;
    amb('tarde'); multidao(true, 0);
    // a câmera alta, do lado do povo: o povo em pé embaixo, Pedro e Jesus atrás dele (a fileira de trás sobe na tela: ninguém cobre ninguém)
    const al = [-0.6, 0.6, -3.0]; camMove(t, 23.25, 25.4, pos(al, -10, 9.6, 8.4), pos(al, -8, 9.45, 8.3), al, al, 40);
    _grupo = { nome: 'povo', ks: FIGS, n: 4, cabecas: true };
    campo({ d1: { e: fM(23.28, 25.36), look: 0.4, cabeca: 3, ...vai(VAI_D, ease(t, 23.35, 23.8)) }, d2: { e: 'medo', look: 0.3 } }, ['d1', 'd2', 'jesus', 'doente', ...FIGS], null, true);
    _falam.push('d1');
  } else if (t < 28.64) {
    // ——— 10 · 'e jesus, bem calmo: "não precisa ir embora não.': Jesus de perto, CALMO; o 'não' é a palma à frente do peito (abaixo da barba: regras 3/199), com uma batida
    //      em cada "não" ———
    _cena = '10 calmo'; _foco = ['jesus']; _alt = 0.40; _naoOk = 'jesus';
    amb('tardeC');
    closeA(J, 25.40, 28.64, -8, -5, 3.4, 3.15, 1.3, 34);
    const bat = [27.31, 28.16].reduce((s, a) => s + pulso(t, a, 0.4), 0), kn = ease(t, 27.0, 27.35);
    const nao = reta(SOLTO_O, { ...SOLTO_O, ...ikRamo(1, 395, 578 + 16 * bat, -1) }, kn);
    campo({ jesus: { e: fC(26.32, 28.62), look: -0.4, cabeca: -3, ...nao, ...(kn > 0.55 ? { palmas: 'd', palmasK: sm((kn - 0.55) / 0.45) } : {}) } }, ['jesus']);
    _falam.push('jesus');
  } else if (t < 30.36) {
    // ——— 11 · 'dá vocês mesmos de comer",': Jesus e Pedro; em "vocês" a palma PARA CIMA estendida para ele (regras 58/75); Pedro trava ('choque') ———
    _cena = '11 voces'; _foco = ['jesus', 'd1']; _alt = 0.25; _naoOk = 'jesus';
    amb('tarde');
    const al = [(J[0] + LD.d1[0]) / 2, 1.1, (J[1] + LD.d1[1]) / 2]; camMove(t, 28.64, 30.36, pos(al, -25, 8.6, 0.4), pos(al, -23, 8.45, 0.4), al, al, 38);
    campo({ jesus: { e: fC(28.68, 30.32), look: -0.55, cabeca: -5, ...umBraco(reta(SOLTO_O, TU_JE, ease(t, 28.75, 29.15)), reta(NAO_J2, SOLTO_O, ease(t, 28.7, 29.1)), 1) },   // (a direita sai do "não" do 10 e desce; a esquerda se estende)
      d1: { e: t < 29.45 ? 'serenoN' : 'choque', look: 0.5, cabeca: 4 } }, ['jesus', 'd1']);
    _falam.push('jesus');
  } else if (t < 34.84) {
    // ——— 12 · 'e eles: "pera… só tem cinco pães e dois peixes".': André de perto com o CESTO no peito (as duas mãos nas pegas: regra 133): cinco PÃES e dois PEIXES ASSADOS,
    //      cada um separado; cada pão dá um pulinho em "cinco pães" e cada peixe em "dois peixes" (a conta NA palavra: regras 134/179) ———
    _cena = '12 cinco'; _foco = ['d4']; _alt = 0.40; _preocupa = true;
    amb('tardeC');
    const al = [LD.d4[0], 1.15, LD.d4[1]]; camMove(t, 30.36, 34.84, pos(al, -6, 3.5, 0.1), pos(al, -4, 3.35, 0.1), al, al, 34);
    const hop = (tp, i) => tp === 'p' ? 0.04 / PXK * pulso(t, 32.5 + i * 0.13, 0.2) : 0.04 / PXK * pulso(t, 33.36 + i * 0.24, 0.22);
    P_('d4', ...LD.d4, { e: fQ(31.25, 34.8), look: 0.3, cabeca: 3, segura: true });
    const arms = cesto5Em('d4', cestoC('d4'), L, hop); P_('d4', ...LD.d4, { e: fQ(31.25, 34.8), look: 0.3, cabeca: 3, segura: true, ...arms }); cesto5Em('d4', cestoC('d4'), L, hop);
    _cesto = { k: 'd4' }; _falam.push('d4');
    if (t >= 32.5 && t < 34.0) { _conta = [{ nome: 'pães', n: 5, objs: PAES5.map(a => a.m) }, { nome: 'peixes', n: 2, objs: PEIXES2.map(a => a.m) }]; _contaPal = true; }
    _obj = ['cesto com os pães e os peixes', () => { const c = caixaTela([CESTO5.m, ...PAES5.map(a => a.m), ...PEIXES2.map(a => a.m)]); return c ? (c.y1 - c.y0) / 2 : 0; }]; _objMin = 0.10;
    _peixes = PEIXES2;
  } else if (t < 37.08) {
    // ——— 13 · 'ele só manda: "traz aqui pra mim",': câmera fixa; em "traz" a palma de Jesus CHAMA para si; André ANDA com o cesto no peito até o lado dele ———
    _cena = '13 traz'; _foco = ['jesus', 'd4']; _alt = 0.25;
    amb('tarde'); multidao(true, 0);
    const al = [0.8, 1.0, -4.1]; camAt(pos(al, 4, 8.4, 1.0), al, 38);
    const D0 = LD.d4, kd = clamp((t - 35.9) / 1.05), xd = [lerp(D0[0], D4P[0], kd), lerp(D0[1], D4P[1], kd)];
    const kc = ease(t, 35.85, 36.15) * (1 - ease(t, 36.55, 36.95));
    campo({ jesus: { e: fC(35.87, 37.04), look: 0.55, cabeca: 4, ...(kc > 0 ? { ...angMix(SOLTO_O, CHAMA_D(t), kc), ...(kc > 0.5 ? { concha: 'd' } : {}) } : {}) } }, ['jesus']);
    const pd = { e: t < 35.6 ? 'confuso' : 'alegre', look: -0.5, cabeca: -4, segura: true, ...(t > 35.9 && t < 36.95 ? passo(t, 6.2) : {}) };
    P_('d4', ...xd, pd); const arms = cesto5Em('d4', cestoC('d4'), L); P_('d4', ...xd, { ...pd, ...arms }); cesto5Em('d4', cestoC('d4'), L);
    _cesto = { k: 'd4' }; _falam.push('jesus');
  } else if (t < 39.00) {
    // ——— 14 · "faz todo mundo sentar na relva,": câmera ALTA em 3/4 (≥ 35°: regras 1/57); Jesus abre os braços e o povo SENTA no capim (cada um em 0,45 s, um depois do outro:
    //      regra 2), de pernas cruzadas (a roda da túnica e os joelhos: regras 53/92) e de TRÊS-QUARTOS para Jesus (regra 196); a multidão de trás também senta ———
    _cena = '14 senta'; _foco = []; _alt = 0;
    amb('tarde'); multidao(true, ease(t, 37.6, 38.6));
    const al = [0.0, 0.5, -1.4]; camAt(pos(al, 30, 8.2, 7.2), al, 44);
    _grupo = { nome: 'todo mundo', ks: FIGS, n: 6, cabecas: true };
    campo({ jesus: { e: 'calmo', look: 0.3, cabeca: 3 }, d1: { e: 'alegre', look: 0.3 }, d2: { e: 'serenoN', look: 0.3 }, d3: { e: 'alegre', look: -0.3 } },
      ['jesus', 'd3', ...FIG_DOE], null, true);   // (Pedro e Tiago, atrás de Jesus, ficam fora deste ângulo)
  } else if (t < 40.78) {
    // ——— 15 · "pega os pães e os peixes,": Jesus e André (câmera alta). André leva o cesto até o MEIO, segurando-o pela pega da direita; a mão direita de Jesus pega a pega
    //      da esquerda (as duas mãos no cesto na troca: regras 16/46/102) e o cesto PASSA para Jesus, que o traz para o peito com as duas mãos ———
    _cena = '15 pega'; _foco = ['jesus', 'd4']; _alt = 0.25;
    amb('tardeC'); multidao(true, 1);
    const al = [J[0] + 0.55, 1.0, J[1]]; camMove(t, 39.0, 40.78, pos(al, 4, 4.7, 3.9), pos(al, 2, 4.6, 3.85), al, al, 40);
    campo({}, ['d1', 'd2', 'd3', ...FIG_DOE]);
    const T0 = 39.5, kM = ease(t, 39.05, 39.45), kJ = ease(t, 39.65, 40.15);
    const pj = { e: 'calmo', look: 0.4, cabeca: 3, segura: true }, pd = { e: 'alegre', look: -0.45, cabeca: -4, segura: t < T0 + 0.15 };
    P_('jesus', ...J, pj); P_('d4', ...D4P, pd);
    const CD = cestoAt('d4', CESTO5, CESTO5_PEGA, MAO_BAIXO), CJ = cestoAt('jesus', CESTO5, CESTO5_PEGA, MAO_BAIXO), M = CD.clone().lerp(CJ, 0.6);
    const C = t < 39.5 ? CD.clone().lerp(M, kM) : M.clone().lerp(CJ, kJ);
    poeAdereco(CESTO5, C, L, 'c'); cestoItens(L);
    const pe = ptAdereco(CESTO5, ...CESTO5_PEGA[0]), pdir = ptAdereco(CESTO5, ...CESTO5_PEGA[1]);
    // a mão direita de Jesus: chega na pega da ESQUERDA (39,1–39,45) e, quando ele traz o cesto, escorrega pela BORDA até a pega da direita; a esquerda entra no fim (40,0–40,3)
    const s = kJ, gpJ = ptAdereco(CESTO5, lerp(CESTO5_PEGA[0][0], CESTO5_PEGA[1][0], s), CESTO5_PEGA[0][1]);
    const kr = ease(t, 39.1, 39.45), kl = ease(t, 39.95, 40.3);
    const jR = maoC('jesus', 1, gpJ), jL = maoC('jesus', -1, pe);
    let jArms = { ...SOLTO_O, ...(kr < 1 ? angMix(SOLTO_O, { ...SOLTO_O, ...jR }, kr) : jR) };
    if (kl > 0) jArms = umBraco(jArms, angMix(SOLTO_O, { ...SOLTO_O, ...jL }, kl), -1);
    // André: as duas mãos nas pegas; a direita SOLTA (39,05–39,35) e a esquerda ESCORREGA pela borda até a pega da direita enquanto ele leva o cesto ao meio; solta depois da troca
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
    // ——— 16 · "olha pro céu, abençoa,": Jesus com o cesto no peito ERGUE o rosto (regra 71: a cabeça sobe, as pupilas no centro) e, em "abençoa", a LUZ desce de fora do
    //      quadro ATRÁS dele, com a poça nos pés (Deus só como luz: regras 28/80/103/128); apaga antes do corte ———
    _cena = '16 abencoa'; _foco = ['jesus']; _alt = 0.25;
    amb('tarde'); multidao(true, 1);
    const al = [J[0] + 0.2, 1.05, J[1]]; camMove(t, 40.78, 43.1, pos(al, -10, 3.9, 3.5), pos(al, -8, 3.8, 3.45), al, al, 40);
    const ke = ease(t, 40.85, 41.3);
    campo({ d1: { e: 'serenoN', look: 0.4 }, d2: { e: 'serenoN', look: 0.4 }, d3: { e: 'serenoN', look: -0.4 }, d4: { e: 'alegre', look: -0.4, cabeca: -3 } }, ['d1', 'd2', 'd3', 'd4', ...FIG_DOE.filter(k => k !== 'f2')], (k, tt) => k === 'd4' ? D4P : POS[k]);   // (f2, logo à frente, sairia cortado pela borda de baixo)
    const pj = { e: t < 41.9 ? 'calmo' : 'alegre', ergue: 0.6 * ke, segura: true };
    P_('jesus', ...J, pj); const arms = cesto5Em('jesus', null, L, undefined, MAO_BAIXO); P_('jesus', ...J, { ...pj, ...arms }); cesto5Em('jesus', null, L, undefined, MAO_BAIXO);
    _luzJ = ease(t, 41.85, 42.35) * (1 - ease(t, 42.6, 43.05));
  } else if (t < 46.20) {
    // ——— 17 · "parte e entrega pros discípulos irem distribuindo.": de perto, o cesto no capim aos pés de Jesus; ele segura UM pão (o mesmo tamanho dos do cesto) e o PARTE:
    //      as metades começam encostadas e se afastam com o MIOLO claro para a câmera (regras 44/134), as migalhas caem; a metade da direita vai PELA MÃO até as mãos em concha
    //      de André (regras 32/46/47) ———
    _cena = '17 parte'; _foco = ['jesus', 'd4']; _alt = 0.25; _paoChave = true;
    amb('tardeC');
    const al = [J[0] + 0.58, 1.05, J[1]]; camMove(t, 43.1, 46.2, pos(al, -3, 6.2, 0.4), pos(al, -1, 6.05, 0.4), al, al, 38);
    const kb = ease(t, 43.2, 43.55), kd = ease(t, 43.75, 44.32);
    ancora(CESTO5, 150, 165, V3(J[0] + 0.5, 0.02, J[1] + 0.45), L, 'c'); cestoItens(L);
    const pj = { e: 'alegre', look: kd > 0 ? 0.5 : 0, cabeca: 4 * kd, segura: true };
    P_('jesus', ...J, pj); const RECEBE = { ...SOLTO_O, ...ikBaixo(-1, 66, 552), concha: 'e' }; P_('d4', ...D4P, { e: 'alegre', look: -0.5, cabeca: -4, ...vai(RECEBE, ease(t, 43.35, 43.75)) });
    const Cp = cestoC('jesus', 690), Rr = camR();
    const kz = ease(t, 45.3, 45.8), Dst = frente(maoW('d4', -1), 0.06), Pe = Cp.clone().addScaledVector(Rr, -0.1 - 0.07 * kb), Pd0 = Cp.clone().addScaledVector(Rr, 0.1 + 0.07 * kb), Pd = Pd0.clone().lerp(Dst, kd);
    let jArms = { ...SOLTO_O, ...maoNo('jesus', -1, Pe), ...ikRamo(1, ...uvVis('jesus', Pd), -1) }; if (t > 44.5) jArms = umBraco(jArms, angMix({ ...SOLTO_O, ...ikRamo(1, ...uvVis('jesus', Pd), -1) }, SOLTO_O, ease(t, 44.6, 45.1)), 1);
    P_('jesus', ...J, { ...pj, ...jArms });
    const f = V3(0, 0, 1).applyQuaternion(cam.quaternion);
    if (kb <= 0) { ancora(PAO_J, PAO_C[0], PAO_C[1], Cp.clone().addScaledVector(f, 0.03), L); segura('pão', 'jesus', -1, Pe, '#d89a4a'); segura('pão', 'jesus', 1, Pd, '#d89a4a'); }
    else { ancora(MEIA_J[0], 70, PAO_C[1], Pe.clone().addScaledVector(f, 0.03), L); ancora(MEIA_J[1], 242, PAO_C[1], Pd.clone().addScaledVector(f, 0.03), L);
      segura('metade', 'jesus', -1, Pe, '#d89a4a'); if (t < 44.32) segura('metade', 'jesus', 1, Pd, '#d89a4a');
      migalhas(t, 43.22, Cp.clone()); }
    if (t >= 44.32) { const pc = kz > 0 ? reta(RECEBE, { ...SOLTO_O, ...ikBaixo(-1, 200, 684) }, kz) : RECEBE; P_('d4', ...D4P, { e: 'alegre', look: -0.5, cabeca: -4, segura: true, ...pc }); }
    if (t >= 44.32) { const Dm = frente(maoW('d4', -1), 0.02); ancora(MEIA_J[1], 242, PAO_C[1], Dm.clone().addScaledVector(f, 0.03), L); segura('metade', 'd4', -1, Dm, '#d89a4a'); }
    if (t > 43.9 && t < 44.85) _toques.push(['d4', 'jesus']);   // a entrega: a mão de Jesus chega às mãos de André
    const dd = t < 44.32 ? 'jesus' : 'd4';
    _dar = { nome: 'metade do pão', obj: MEIA_J[1].m, dono: dd, destino: Dst, palavra: 44.32, desde: 43.75, recebe: 'd4', alt: () => { const c = caixaTela([MEIA_J[1].m]); return c ? c.y1 - c.y0 : 0; } };
    _grupo = t >= 44.2 && t <= 44.9 ? { nome: 'discípulos', ks: ['d4'], n: 1, cabecas: true } : null;
    if (t > 45.2) _dar = null;   // (entregue: André já segura a metade)
  } else if (t < 48.52) {
    // ——— 18 · "e o mais doido é que todo mundo come": câmera alta em 3/4; o povo SENTADO come (o pedaço na mão, no colo, sobe a cada mordida); Pedro passa entre as fileiras
    //      com o cesto no braço, distribuindo ———
    _cena = '18 come'; _foco = []; _alt = 0;
    amb('tarde'); multidao(true, 1);
    const al = [0.0, 0.5, -1.2]; camMove(t, 46.2, 48.52, pos(al, -12, 8.6, 7.6), pos(al, -10, 8.4, 7.5), al, al, 44);
    _grupo = { nome: 'todo mundo', ks: FIGS, n: 6, cabecas: true };
    const p = {}; FIG_DOE.forEach((k, i) => p[k] = come(k, i * 0.9));
    campo({ jesus: { e: 'alegre' }, d1: { e: 'alegre', look: 0.3, cestaE: 3, segura: true }, d2: { e: 'alegre', look: 0.3 }, d3: { e: 'alegre', look: -0.3 }, d4: { e: 'alegre', look: -0.3, segura: true, ...SOLTO_O, ...ikBaixo(-1, 200, 684) }, ...p }, ['jesus', 'd1', 'd2', 'd3', 'd4', ...FIG_DOE], (k, tt) => k === 'd4' ? D4P : POS[k], true);
    _comem = FIG_DOE.filter(k => cards[k].m.visible);
  } else if (t < 49.86) {
    // ——— 19 · "e fica satisfeito,": de perto e de cima, a velha e o menino sentados comem (o pedaço ENCOLHE a cada mordida) e sorriem, satisfeitos ———
    _cena = '19 satisfeito'; _foco = ['fb', 'fc']; _alt = 0.10;   // (o menino sentado é pequeno)
    amb('tardeC');   // (a multidão de trás fica atrás da câmera neste close)
    const al = [(LF.fb[0] + LF.fc[0]) / 2 + 0.12, 0.8, (LF.fb[1] + LF.fc[1]) / 2 - 0.2]; camMove(t, 48.52, 49.86, pos(al, -3, 4.0, 4.1), pos(al, -2, 3.9, 4.0), al, al, 40);   // (os sentados no meio do quadro, maiores)
    for (const [i, k] of ['fb', 'fc', 'f6'].entries()) P_(k, ...LF[k], fig(k, { e: 'alegre', segura: true, ...comeMao(t, i * 1.1) }));
    let n = 0; for (const k of ['fb', 'fc']) { const A = PEDACOS[n++]; naMao(A, k, 1, PAO_C[0], 150, L, 'pedaço', '#d89a4a'); A.m.position.addScaledVector(V3(0, 0, 1).applyQuaternion(cam.quaternion), 0.08); A.m.position.addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), 0.05); A.m.scale.setScalar(1.3 * (1 - 0.35 * clamp((t - 48.52) / 1.34))); }   // (à frente do colo desenhado)
    _comem = ['fb', 'fc', 'f6'];
  } else if (t < 53.28) {
    // ——— 20 · "e ainda juntam doze cestos cheios de sobra.": ao lado do campo, onze cestos CHEIOS no capim, em fileiras, e Pedro chega com o DÉCIMO SEGUNDO no peito;
    //      em "doze cestos" os doze à vista, separados (regras 134/179); os discípulos maravilhados ———
    _cena = '20 doze'; _foco = []; _alt = 0;
    amb('tarde'); multidao(true, 1);
    const al = [GX + 0.1, 0.55, GZ - 0.6]; camMove(t, 49.86, 53.28, pos(al, 4, 7.4, 4.8), pos(al, 2, 7.25, 4.7), al, al, 42);
    cestosChao(11, L);
    const D1 = [GX + 1.3, GZ - 1.5], kd = clamp((t - 49.9) / 0.9), xd = [D1[0], lerp(GZ - 2.4, D1[1], kd)];   // Pedro vem da praia (de trás) com o 12º
    grp({ d2: [GX - 1.25, GZ - 1.6], d3: [GX - 0.4, GZ - 1.75], d4: [GX + 0.45, GZ - 1.65] }, { d2: { e: 'choque', look: 0.4 }, d3: { e: 'choque', look: 0.3 }, d4: { e: 'choque', look: -0.2 } });
    const pd = { e: 'alegre', look: -0.4, cabeca: -4, segura: true, ...(kd > 0 && kd < 1 ? passo(t, 6.2) : {}) };
    P_('d1', ...xd, pd);
    const P12 = [[62, 62], [238, 62]], M12 = MAO_BAIXO;   // o 12º cesto BAIXO, os braços quase retos
    const C12 = () => { const Pa = poseCartao('d1', ...M12[0]), Pb = poseCartao('d1', ...M12[1]), up = V3(0, 1, 0).applyQuaternion(cam.quaternion); return frente(Pa.clone().lerp(Pb, 0.5), 0.05).addScaledVector(up, (P12[0][1] - 85) * 0.0016); };
    P_('d1', ...xd, { ...pd, ...SOLTO_O, ...ikG(-1, ...M12[0]), ...ikG(1, ...M12[1]) });
    poeAdereco(CESTOS12[11], C12(), L, 'c'); segura('cesto', 'd1', -1, poseCartao('d1', ...M12[0]), '#d8a860'); segura('cesto', 'd1', 1, poseCartao('d1', ...M12[1]), '#d8a860');
    _grupo = { nome: 'discípulos', ks: DISC, n: 3, cabecas: true };
    if (t >= 50.6 && t < 52.1) { _conta = [{ nome: 'cestos', n: 12, objs: CESTOS12.map(a => a.m) }]; _contaPal = true; }
  } else if (t < 56.84) {
    // ——— 21 · "tipo assim… são uns cinco mil homens comendo,": a câmera SOBE devagar por trás do povo: as rodas da multidão sentada na frente, o campo, Jesus, o lago ———
    _cena = '21 cinco mil'; _foco = []; _alt = 0;
    amb('tarde'); multidao(true, 1);
    const al = [0, 0.3, -1.2]; camMove(t, 53.28, 56.84, pos(al, 6, 11.4, 10.4), pos(al, 4, 12.0, 11.4), al, al, 44);
    _grupo = { nome: 'homens', ks: ['f1', 'f3', 'f7', 'f9', 'f6', 'doente'], n: 3, cabecas: true };
    const p = {}; FIG_DOE.forEach((k, i) => p[k] = come(k, i * 0.9));
    campo({ jesus: { e: 'alegre' }, ...Object.fromEntries(DISC.map(k => [k, { e: 'alegre' }])), ...p }, null, (k, tt) => k === 'd4' ? D4P : POS[k], true);
    _comem = FIG_DOE.filter(k => cards[k].m.visible);
  } else if (t < 58.74) {
    // ——— 22 · "fora mulheres e crianças,": mais perto e de lado, as MULHERES e as duas CRIANÇAS sentadas comem e sorriem ———
    _cena = '22 mulheres'; _foco = []; _alt = 0;
    amb('tarde'); multidao(true, 1);
    const al = [0.2, 0.4, 0.0]; camMove(t, 56.84, 58.74, pos(al, 14, 6.0, 6.4), pos(al, 12, 5.85, 6.3), al, al, 42);
    _grupo = { nome: 'mulheres e crianças', ks: ['f2', 'f4', 'f5', 'f8', 'fa', 'fb', 'fc'], n: 3, cabecas: true };
    const p = {}; FIG_DOE.forEach((k, i) => p[k] = come(k, i * 0.9));
    campo(p, FIGS, null, true);
    _comem = FIGS.filter(k => cards[k].m.visible);
  } else if (t < 60.84) {
    // ——— 23 · "e fica aquele silêncio interno de": Pedro e João, junto dos cestos, olham as sobras em SILÊNCIO, maravilhados (a boca fechada, sem sorriso aberto) ———
    _cena = '23 silencio'; _foco = ['d1', 'd3']; _alt = 0.25;
    amb('tardeC'); multidao(true, 1);
    cestosChao(12, L);
    const al = [GX + 0.1, 0.9, GZ - 1.3]; camMove(t, 58.74, 60.84, pos(al, -12, 5.6, 2.4), pos(al, -10, 5.45, 2.35), al, al, 40);
    grp({ d1: [GX + 0.75, GZ - 1.55], d3: [GX - 0.55, GZ - 1.75] }, { d1: { e: 'calmo', look: -0.3, cabeca: -3, queixo: 0.3 }, d3: { e: 'calmo', look: 0.3, cabeca: 3, queixo: 0.3 } });
  } else {
    // ——— 24 · '"como isso acabou de acontecer?".': o plano final: o campo ao entardecer, TODOS os que apareceram de perto (regra 156); Jesus no meio, sereno;
    //      a câmera se AFASTA devagar ———
    _cena = '24 final'; _foco = ['jesus']; _alt = 0.10;
    amb('tarde'); multidao(true, 1);
    const al = [0, 0.6, -2.0]; camMove(t, 60.84, DUR, pos(al, 2, 9.2, 8.2), pos(al, 0, 10.2, 9.0), al, al, 44);
    _grupo = { nome: 'todo mundo', ks: FIGS, n: 6, cabecas: true };
    const p = {}; FIG_DOE.forEach((k, i) => p[k] = come(k, i * 0.9));
    campo({ jesus: { e: 'alegre', look: 0.3, cabeca: 3 }, ...Object.fromEntries(DISC.map(k => [k, { e: ['d1', 'd3'].includes(k) ? 'calmo' : 'alegre' }])), ...p }, null, (k, tt) => k === 'd4' ? D4P : POS[k], true);
    _comem = FIG_DOE.filter(k => cards[k].m.visible);
  }
  if (TESTE) testeQuebra(TESTE, t);
  // [regra 198] todo efeito PRESO a um cartão vem DEPOIS do P_ (com a posição DESTE quadro): a coluna da bênção atrás de Jesus e a luz da cura atrás do doente
  if (_luzJ !== null && _luzJ > 0.001 && cards.jesus.m.visible) colunaJ('jesus', _luzJ);
  if (_cura && _cura.o > 0.001) luzCura(_cura.k, _cura.o);
  if (MOLDURA.visible) moldura(true);
  nuvensDoPlano();
  for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0);
  ceu.position.copy(cam.position);
  if (_semBrilho) for (const tp in POOLS) POOLS[tp].forEach(m => m.visible = false);
  R.render(scene, cam);
}
