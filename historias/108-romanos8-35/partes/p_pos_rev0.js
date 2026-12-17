// ═════════ [108] posições, poses e efeitos próprios ═════════
const SEED = { paulo: 1, fiel: 3, vizinha: 5, moco: 7, pobre: 11, anjo1: 89, anjo2: 97 };
const MULT = [];   // (não há multidão nesta história: a regra Z14 herdada fica desligada)
const PARABOLA = [];   // (não há parábola nem moldura nesta história)
const maoEmT = (k, fn, tt, sd = 1) => { const [u, v] = bracoPos(_angPad(fn(tt)), sd).mao; return poseCartao(k, u, v); };
function luaEm(nx, ny) { const d = V3(nx, ny, 0.5).unproject(cam).sub(cam.position).normalize(); LUA.position.copy(cam.position).addScaledVector(d, 130); LUA.quaternion.copy(cam.quaternion); LUA.visible = true; }
let _fogo = false, _passaros = [], _inimigo = false, _nao = null, _maoGesto = null, _sai = null, _mult = null;
let _jcAnt = null, _visAnt = null, _entra = null, _suor = null, _alq = null, _lampa = null, _brilhoPeito = [], _maoPeito = null, _cesto = null, _acende = [];
const NAO_D = { ...SOLTO_O, ...ikBaixo(1, 334, 489), palmas: 'd', palmasK: 0.85 };
const ABRE_S = { ...ikBaixo(-1, 112, 480), ...ikBaixo(1, 488, 480), concha: true };
const abreS = k => ({ ...angMix(SOLTO_O, ABRE_S, k), ...(k > 0.5 ? { concha: true } : {}) });
// a família da expressão no corte (regra 81, de 100/101/104)
const FAMILIA = e => ({ angry: 'raiva', bravo: 'raiva', grita: 'raiva', firme: 'raiva', falaFirme: 'raiva', focus: 'raiva', falaFocus: 'raiva', corajoso: 'raiva', falaCorajoso: 'raiva',
  sad: 'triste', falaTriste: 'triste', medo: 'triste', falaMedo: 'triste', chora: 'triste', falaChora: 'triste', angustia: 'triste', falaAngustia: 'triste', tired: 'triste', abatido: 'triste',
  alegre: 'alegre', falaAlegre: 'alegre', happy: 'alegre', serenoSorri: 'alegre', ternura: 'alegre', ri: 'alegre', choque: 'choque', falaChoque: 'choque', surprised: 'choque',
  perplexo: 'duvida', confuso: 'duvida', falaConfuso: 'duvida', sorrisoFalso: 'trama', disfarca: 'trama' })[e] || 'neutro';
let _meio = {};
// o brilho ATRÁS do peito (a cor do cartão nunca muda: regra 194; de 099/104)
const brilha = (k, kk) => { if (!cards[k].m.visible || kk <= 0.01) return; const sc = cards[k].m.scale.x;
  for (const [v, w, h, o] of [[500, 1.0, 1.0, 0.55], [540, 1.4, 1.2, 0.25]]) { const P = atras(poseCartao(k, 300, v), 0.12), m = glowT('b', P.x, P.y, P.z, w * sc, o * kk, h * sc); if (m) m.userData.dono = k; }
  if (kk > 0.25) _brilhoPeito.push(k); };
const maoA = (sd, u, v) => ikG(sd, u, v);
const naFrente = (W0, ks) => { const d = Math.min(...ks.map(k => cam.position.distanceTo(cards[k].m.position))) - 0.1; return noRaio(W0, Math.min(d, cam.position.distanceTo(W0))); };
const arco = (A, Bp, u, h) => { const P = A.clone().lerp(Bp, u); P.y += h * Math.sin(Math.PI * u); return P; };
// ——— posições ———
const FE = [MX + 0.0, 0.55];                 // o fiel na ESTRADA (monte)
const FM = [MW, 0.9];                        // diante da MURALHA (portão fechado em z ≈ −3,0)
const FP = [PH + 0.2, 0.62];                 // na BEIRADA do penhasco (a pedra em z −0,4…1,3; ele fica no meio dela)
const RG = { vizinha: [AX - 0.95, 0.5], fiel: [AX, 0.5], moco: [AX + 0.95, 0.5] };   // a galera na rua de Roma (0,95 m entre os cartões: as cabeças com vão)
const PB = [MX + 0.95, 0.55];                // o pobre, ao lado do fiel (fome e nudez no mesmo quadro)
// ——— poses ———
// a MÃO NO PEITO dos de barba (regras 4/183/199): a palma DEITADA no meio do peito, ABAIXO da ponta da barba (≥ 3% longe do contorno: W13), o cotovelo junto do corpo (W12)
const PEITO_F = { ...SOLTO_O, ...ikRamo(-1, 292, 514, -1) };
const peitoF = k => gesto(PEITO_F, k);
// "aperto" (angústia): a mão aperta de leve contra o peito
const peitoAperta = k => ({ ...SOLTO_O, ...ikRamo(-1, 292 + 6 * k, 514 + 4 * k, -1) });
const PEITO_B = { ...SOLTO_O, ...ikRamo(-1, 292, 534, -1) };   // a mesma mão no peito, mais baixa (cabeça baixa ou quadro pequeno: ≥ 3% da barba, regra 199)
// FALA com a palma para cima (close de Paulo)
const FALA_P = { ...SOLTO_O, ...ikBaixo(1, 480, 560), concha: 'd' };
// FRIO (o pobre): as duas mãos juntas na frente do peito, esfregando (mãos postas de propósito: ora), abaixo da barba
const FRIO = t => ({ ...ikRamo(-1, 288, 520 + 5 * Math.sin(t * 14), -1), ...ikRamo(1, 312, 520 - 5 * Math.sin(t * 14), 1), ora: true });
// a câmera pelo ÂNGULO (de 098): alvo al, yaw em graus, distância D (3D) e elevação ang em graus
const cAng = (al, yaw, D, ang) => [al[0] + Math.sin(yaw * Math.PI / 180) * D * Math.cos(ang * Math.PI / 180), al[1] + D * Math.sin(ang * Math.PI / 180), al[2] + Math.cos(yaw * Math.PI / 180) * D * Math.cos(ang * Math.PI / 180)];
// ——— as LUZES (Deus e Cristo só como luz): sempre ATRÁS do cartão (regra 13), nunca disco (regra 28), nunca tingindo o cartão (regra 194) ———
let _borda5 = [], _coisas = [], _coisaAnt = {};
let _fechaRolo = null, _levantaF = null, _penaAnt = null, _insAnt = {};
let _luzAtras = [], _ondas = [], _luzEmVolta = null, _vela = null, _murinho = null, _chuvaReg = [], _vencedor = null, _tigela = null, _escreve = null;
// o CONTRALUZ (de 098, na cor quente 'p'): duas peças atrás dos OMBROS, o alto abaixo do topo da cabeça — "a luz em volta dele"
function luzAtras(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, 470), 0.15), Q = atras(poseCartao(k, 300, 480), 0.15), s = cards[k].m.scale.x;
  const a = glowT('p', P.x, P.y, P.z, 0.98 * s, 0.5 * o, 1.6 * s), b = glowT('p', Q.x, Q.y, Q.z, 1.08 * s, 0.22 * o, 1.75 * s); for (const m of [a, b]) if (m) m.userData.luzDe = k; _luzAtras.push(k); }
// o PULSO REDONDO (de 098, aprovado): cresce de forma concêntrica ATRÁS DO PEITO de 0,6 a 1,2 m e se apaga, em 1,5 s; abaixo do topo da cabeça
function pulsos(k, t, t0s, o = 1) { const P0 = atras(poseCartao(k, 300, 540), 0.45), s = cards[k].m.scale.x;
  for (const t0 of t0s) { const a = t - t0; if (a < 0 || a > 1.5) continue; const f = a / 1.5, sz = (0.6 + 0.6 * Math.sqrt(f)) * s, op = o * Math.min(1, a / 0.15) * (1 - f * f);
    for (let i = 0; i < 2; i++) { const m = glowT('p', P0.x, P0.y, P0.z, sz, 0.8 * op, sz); if (m) { m.userData.ondaDe = k; _ondas.push(m); } } } }
// ——— ambientes (regra 111: o brilho casado nos cortes; céu azul → azul-claro, nunca cinza) ———
Object.assign(AMB, {
  roma: { top: '#3a86e0', hor: '#d8ecf6', hs: '#fff4e6', hg: '#7a6a50', hi: 1.35, kc: '#fff0d8', ki: 1.12, luz: '#fff8ee', fog: '#f0dcc0', nuv: '#ffffff' },
  romaN: { top: '#3f62a8', hor: '#a8c0e4', hs: '#e6e6f0', hg: '#5a5658', hi: 1.35, kc: '#e4e8f4', ki: 1.05, luz: '#eef0f6', fog: '#c8ccd8', nuv: '#e8ecf4' },
  estrada: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.35, kc: '#fff0d4', ki: 1.15, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff' },
  estradaN: { top: '#3f62a8', hor: '#a8c0e4', hs: '#eaeaf2', hg: '#5a6050', hi: 1.4, kc: '#e4e8f4', ki: 1.1, luz: '#eef0f6', fog: '#c8ccd8', nuv: '#e8ecf4' },
  paulo: { top: '#2a2040', hor: '#4a3a60', hs: '#ffe0b8', hg: '#5a3a2a', hi: 2.6, kc: '#ffc890', ki: 1.8, luz: '#fff0e0', fog: '#3a2a20', nuv: '#5a4a60' },
});
