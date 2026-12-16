// ═════════ [104] posições, poses e efeitos próprios ═════════
// CASA (x = −200): Jesus à direita, os três discípulos à esquerda (0,75 m entre os cartões: as cabeças com vão, as mãos longe)
const JI = [KX + 1.25, 0.5];
const LD = { d3: [KX - 1.45, 0.5], d2: [KX - 0.6, 0.5], d1: [KX + 0.25, 0.5] };
const LDC = { d3: [KX - 1.25, 0.5], d2: [KX - 0.5, 0.5], d1: [KX + 0.25, 0.5] };
const SEED = { jesus: 1, d1: 3, d2: 5, d3: 7, homem: 11, comprador: 13, dono: 2, negociante: 17, vendedor: 19, p1: 23, p2: 29, pai: 31, filho: 37, anjo1: 89, anjo2: 97 };
const MULT = [];   // (não há multidão nesta história: a regra Z14 herdada fica desligada)
const maoEmT = (k, fn, tt, sd = 1) => { const [u, v] = bracoPos(_angPad(fn(tt)), sd).mao; return poseCartao(k, u, v); };
function luaEm(nx, ny) { const d = V3(nx, ny, 0.5).unproject(cam).sub(cam.position).normalize(); LUA.position.copy(cam.position).addScaledVector(d, 130); LUA.quaternion.copy(cam.quaternion); LUA.visible = true; }
let _fogo = false, _passaros = [], _inimigo = false, _nao = null, _maoGesto = null, _sai = null, _mult = null;
let _jcAnt = null, _visAnt = null, _entra = null, _suor = null, _alq = null, _lampa = null, _brilhoPeito = [], _maoPeito = null, _cesto = null, _acende = [];
// o 'NÃO' (de 099/101): a palma à frente do PEITO (≥ 2/3 do cinto ao queixo), cotovelo baixo
const NAO_D = { ...SOLTO_O, ...ikBaixo(1, 334, 489), palmas: 'd', palmasK: 0.85 };
const PEITO_JB = { ...SOLTO_O, ...ikBaixo(-1, 238, 478) };   // Jesus: a palma deitada no peito logo ABAIXO da barba
// [101] os braços abertos à altura do PEITO (v 480: acima de 2/3 do cinto ao queixo — regra 197), palmas para cima
const ABRE_S = { ...ikBaixo(-1, 112, 480), ...ikBaixo(1, 488, 480), concha: true };
const abreS = k => ({ ...angMix(SOLTO_O, ABRE_S, k), ...(k > 0.5 ? { concha: true } : {}) });
// a família da expressão no corte (regra 81, de 100/101)
const FAMILIA = e => ({ angry: 'raiva', bravo: 'raiva', grita: 'raiva', firme: 'raiva', falaFirme: 'raiva', focus: 'raiva', falaFocus: 'raiva', corajoso: 'raiva', falaCorajoso: 'raiva',
  sad: 'triste', falaTriste: 'triste', medo: 'triste', falaMedo: 'triste', chora: 'triste', falaChora: 'triste', angustia: 'triste', falaAngustia: 'triste', tired: 'triste',
  alegre: 'alegre', falaAlegre: 'alegre', happy: 'alegre', serenoSorri: 'alegre', ternura: 'alegre', ri: 'alegre', choque: 'choque', falaChoque: 'choque', surprised: 'choque',
  perplexo: 'duvida', confuso: 'duvida', falaConfuso: 'duvida', sorrisoFalso: 'trama', disfarca: 'trama' })[e] || 'neutro';
let _meio = {};
// o brilho ATRÁS do cartão de quem sente o "valioso" (a cor do cartão nunca muda: regra 194; de 099)
const brilha = (k, kk) => { if (!cards[k].m.visible || kk <= 0.01) return; const sc = cards[k].m.scale.x;
  for (const [v, w, h, o] of [[500, 1.0, 1.0, 0.55], [540, 1.4, 1.2, 0.25]]) { const P = atras(poseCartao(k, 300, v), 0.12), m = glowT('b', P.x, P.y, P.z, w * sc, o * kk, h * sc); if (m) m.userData.dono = k; }   // um brilho CLARO e pequeno atrás do peito (o quente grande, embaixo, lia como fogo)
  if (kk > 0.25) _brilhoPeito.push(k); };
// a mão de k (lado sd) num ponto do cartão pelo ramo do cotovelo do gesto() (cotovelo junto do corpo: nunca "mão na cintura" — regras 4/48/82/197)
const maoA = (sd, u, v) => ikG(sd, u, v);
// um ponto do mundo À FRENTE de todos os cartões ks (no raio câmera → W0), para o adereço que passa de mão em mão (de 088)
const naFrente = (W0, ks) => { const d = Math.min(...ks.map(k => cam.position.distanceTo(cards[k].m.position))) - 0.1; return noRaio(W0, Math.min(d, cam.position.distanceTo(W0))); };
// a BOLSA pendurada pelo cordão no ponto W0 (na frente de ks)
const bolsaEm = (W0, ks, luzc) => { ancora(BOLSA, ...BOLSA_GRIP, naFrente(W0, ks), luzc, 'p0.90'); return BOLSA; };
// ENTREGA da bolsa de A (lado sa) para B (lado sb), de 088: as duas mãos sobem como pêndulo (cotovelo baixo) até o meio M, a bolsa troca de dono na palavra tP
//   e quem recebe baixa a mão com ela; devolve os braços de cada um
function entregaBolsa(t, A, sa, Bk, sb, M, t0, tP, luzc) {
  const kE = ease(t, t0, t0 + 0.55), kR = ease(t, t0 + 0.1, t0 + 0.5), uA = uvVis(A, M), uB = uvVis(Bk, M);
  const finA = { ...SOLTO_O, ...ikBaixo(sa, uA[0], uA[1]) }, finB = { ...SOLTO_O, ...ikBaixo(sb, uB[0], uB[1]) };
  const armsA = t < tP ? angMix(SOLTO_O, finA, kE) : angMix(finA, SOLTO_O, ease(t, tP + 0.02, tP + 0.3));   // quem dá recolhe a mão logo (as mãos dos dois nunca ficam juntas: regra 121)
  const armsB = t < tP ? angMix(SOLTO_O, finB, kR) : angMix(finB, SOLTO_O, ease(t, tP + 0.32, tP + 0.62));
  const nA = sa < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], nB = sb < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'];
  return { a: { [nA[0]]: armsA[nA[0]], [nA[1]]: armsA[nA[1]] }, b: { [nB[0]]: armsB[nB[0]], [nB[1]]: armsB[nB[1]], ...(t < tP && kR > 0.5 ? { concha: sb < 0 ? 'e' : 'd' } : {}) } }; }
function poeBolsa(t, A, sa, Bk, sb, M, t0, tP, luzc, ate = tP + 0.3) { const dono = t < tP ? A : Bk, sd = t < tP ? sa : sb, H = maoW(dono, sd);
  bolsaEm(H, [A, Bk], luzc); segura('bolsa', dono, sd, ptAdereco(BOLSA, ...BOLSA_GRIP), COR_BOLSA);
  const offB = BOLSA.m.position.clone().sub(ptAdereco(BOLSA, ...BOLSA_GRIP));
  if (t >= t0 && t < ate) _dar = { nome: 'bolsa', obj: BOLSA.m, destino: naFrente(M, [A, Bk]).add(offB), palavra: tP, desde: t0 + 0.05, dono, recebe: Bk };
  _obj = ['bolsa', [BOLSA.m]]; _objMin = 0.08; }
// a cesta pendurada pela ALÇA na mão (lado sd) de k (de 099: o feixe na mão): a alça na mão, o cesto na FRENTE do cartão
function cestoNaMao(C, k, sd, nome) { const H = maoW(k, sd), P = noRaio(H, cam.position.distanceTo(H) - 0.08); C.visible = true; C.position.set(P.x, P.y - C.userData.alca, P.z); C.rotation.set(0, yawDe(C), 0); C.updateMatrixWorld(true); segura(nome, k, sd, H, '#b07838'); return C; }
// o peixe na mão (lado sd) de k: segurado pelo meio do corpo, na FRENTE do cartão, deitado (a cabeça para fora)
function peixeNaMao(F, k, sd, ang = 0) { const H = maoW(k, sd), P = noRaio(H, cam.position.distanceTo(H) - 0.07); F.visible = true; F.position.copy(P); F.rotation.set(0, yawDe(F) + (sd > 0 ? 0 : Math.PI), ang); F.updateMatrixWorld(true); segura(F === PX_BOM ? 'peixe bom' : 'peixe ruim', k, sd, H, F === PX_BOM ? '#f08a2a' : '#7a7a62'); return P; }
// um objeto de mão (o vaso novo, o rolo velho) no punho de k: na FRENTE do cartão, com o ponto de pega (dy abaixo/acima da origem) na mão
function objNaMao(O, k, sd, dy = 0, nome = '', cor = '#e8743a') { const H = maoW(k, sd), P = noRaio(H, cam.position.distanceTo(H) - 0.08); O.visible = true; O.position.set(P.x, P.y + dy, P.z); O.rotation.set(0, yawDe(O), 0); O.updateMatrixWorld(true); segura(nome, k, sd, H, cor); return P; }
// um arco (de A até Bp, com altura extra h) no instante u (0..1)
const arco = (A, Bp, u, h) => { const P = A.clone().lerp(Bp, u); P.y += h * Math.sin(Math.PI * u); return P; };
let _tesouro = null, _perola = null, _peixes = [], _devolve = null, _fogoLonge = false, _bau = null, _cestos = [], _moedas = [];
const PARABOLA = ['homem', 'comprador', 'dono', 'negociante', 'vendedor', 'p1', 'p2', 'anjo1', 'anjo2', 'pai', 'filho'];
// posições da parábola
const HOMEM_Q = [CX - 0.15, 2.0];   // [rev] à FRENTE do baú (a frente do baú em z 2,8) e perto dele: inclinado, as mãos alcançam a tampa
const PR = { homem: [AX - 0.3, 0.5], comprador: [AX + 0.5, 0.5] };
const CQ = { homem: [CX - 0.45, 3.45], dono: [CX + 0.55, 3.45] };
const NG = { neg: [MERC - 0.55, 0.6], comp: [MERC + 0.3, 0.6] };
const NP = { neg: [MERC + 0.9, 0.6], vend: [MERC + 1.9, 0.6] };
const PQ = { p1: [PEDRA_M.x - 0.5, PEDRA_M.z - 0.45], p2: [PEDRA_M.x + 0.5, PEDRA_M.z - 0.45] };
const PAI_Q = [PX + 0.1, 0.25], FILHO_Q = [PX - 0.62, 0.32];
// [rev] as coisas do baú do pai: a posição vem do PONTO DA MÃO no cartão do pai (u, v): no repouso é o ponto onde a mão vai pegar; na mão é o ponto da mão; no pouso é
//   onde a mão solta — a coisa nunca salta (o tampo do baú fica em 0,62 m, logo à frente do cartão)
const N_REPOUSO = [404, 690], V_REPOUSO = [200, 690], N_POUSO = [386, 690], V_POUSO = [216, 690];   // o braço quase RETO (a mão no tampo, pegando a coisa por baixo)   // o pouso com os braços RETOS para baixo (nada de antebraços em X)
function poeCoisa(O, u, v, dy) { O.visible = true; O.position.set(PAI_Q[0] + (u - 300) * 0.002, (1000 - v) * 0.002 + dy, PAI_Q[1] + 0.08); O.rotation.set(0, O === VELHO ? yawDe(O) : 0, 0); O.updateMatrixWorld(true); }
// [rev] a mão no peito de Jesus: a palma ABERTA e DEITADA (concha), abaixo da barba (≥ 3% longe do contorno), o cotovelo baixo
const PEITO_JC = { ...SOLTO_O, ...ikBaixo(-1, TESTE === 'peitoAntigo' ? 240 : 298, TESTE === 'peitoAntigo' ? 489 : 508), ...(TESTE === 'peitoAntigo' ? { concha: 'e' } : {}) };   // [rev 2] a mão no peito APROVADA (o punho de PEITO_S da 105, no meio do peito, cotovelo junto do corpo), 12 px mais baixa: o cabelo comprido e a barba de Jesus descem até v 470 e o punho fica ≥ 3% abaixo deles   // a palma aberta e DEITADA no alto do peito, de lado (longe do contorno da barba ≥ 3%: W13; acima de 2/3 do cinto ao queixo: W12)
let _maosTampa = null, _arrasto = null, _borda5 = [], _coisas = [], _coisaAnt = {};
const AMB104 = {
  mercL: { top: '#c89a50', hor: '#f6e2b0', hs: '#fff0d0', hg: '#8a7450', hi: 1.25, kc: '#ffe0a8', ki: 1.0, luz: '#fff0d8', fog: '#ecd6a8', nuv: '#fff4e0' },
  marL: { top: '#c89a50', hor: '#f6e2b0', hs: '#fff0d0', hg: '#8a7450', hi: 1.22, kc: '#ffe0a8', ki: 1.0, luz: '#fff0d8', fog: '#ecd6a8', nuv: '#fff4e0' },
  marT: { top: '#4f74c4', hor: '#bcd2f2', hs: '#ffdcc0', hg: '#5a5a66', hi: 1.4, kc: '#ffb880', ki: 1.15, luz: '#f2e4dc', fog: '#8a98c0', nuv: '#c8c8e8' },
  campoC: { top: '#c89a50', hor: '#f6e2b0', hs: '#fff0d0', hg: '#9a8460', hi: 1.85, kc: '#ffe0a8', ki: 1.55, luz: '#fff0d8', fog: '#ecd6a8', nuv: '#fff4e0' },
  marP: { top: '#c89a50', hor: '#f6e2b0', hs: '#fff0d0', hg: '#8a7450', hi: 0.98, kc: '#ffe0a8', ki: 0.8, luz: '#f4e4c8', fog: '#ecd6a8', nuv: '#fff4e0' },   // [rev] a praia vista de lado (muita areia clara): a luz baixa para casar o brilho no corte
  casaP: { top: '#2a2040', hor: '#4a3a60', hs: '#ffe0b8', hg: '#5a3a2a', hi: 2.2, kc: '#ffc890', ki: 1.5, luz: '#fff0e0', fog: '#3a2a20', nuv: '#5a4a60' },
};
Object.assign(AMB, AMB104);
