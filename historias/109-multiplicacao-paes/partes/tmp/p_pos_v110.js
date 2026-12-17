// ——— [109 · regras 15/23/33/67/99/111/160] AMBIENTES com a luminância casada nos cortes: o DIA na beira do lago (céu azul → azul-claro) e o ENTARDECER (o MESMO azul,
//     um pouco mais fundo, e a luz baixa e QUENTE: grama dourada, nuvens pêssego, a água com reflexo creme — nunca azul → laranja no céu, que passa pelo cinza: regras 23/67).
//     agua/aguaE = a cor da água naquele tempo (regra 160: a mesma em todos os planos do mesmo tempo) ———
Object.assign(AMB, {
  lago: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.55, kc: '#fff0d4', ki: 1.35, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff', agua: '#4f86c4', aguaE: '#1e4a7c' },
  lagoC: { top: '#3f7fd0', hor: '#cfe2ec', hs: '#fff4e4', hg: '#6a7a50', hi: 1.75, kc: '#fff0d4', ki: 1.5, luz: '#fff6ea', fog: '#dce6e4', nuv: '#ffffff', agua: '#4f86c4', aguaE: '#1e4a7c' },
  tarde: { top: '#4570c4', hor: '#c2d6f0', hs: '#ffe2bc', hg: '#6a7048', hi: 1.5, kc: '#ffd8a8', ki: 1.32, luz: '#fbe8d0', fog: '#e0d6cc', nuv: '#ffd8b8', agua: '#4a86d8', aguaE: '#2a5aa0' },
  tardeC: { top: '#4570c4', hor: '#c2d6f0', hs: '#ffe2bc', hg: '#6a7048', hi: 1.7, kc: '#ffd8a8', ki: 1.47, luz: '#fbe8d0', fog: '#e0d6cc', nuv: '#ffd8b8', agua: '#4a86d8', aguaE: '#2a5aa0' },
});
// quem a frase cita entra no _foco (regras 6/52)
const CITA = [
  [0.08, 0.40, ['jesus']],    // "jesus tá tentando ficar na dele"
  [25.52, 26.24, ['jesus']],  // "e jesus, bem calmo"
];
let _fogo = false, _passaros = [], _inimigo = false, _nao = null, _maoGesto = null, _sai = null, _mult = null;
let _jcAnt = null, _visAnt = null, _entra = null, _suor = null, _alq = null, _lampa = null, _brilhoPeito = [], _maoPeito = null, _cesto = null, _acende = [];
// ═════════ [109] posições, poses e efeitos próprios ═════════
// o CAMPO (x = 0): Jesus de costas para o lago (a 2,6 m da água), os quatro discípulos atrás dele, perto da praia; a multidão em DOIS blocos (esquerda e direita), com um
//   corredor no meio, em fileiras que descem para a câmera (a câmera alta separa as cabeças na tela). Lugares FIXOS em todos os planos do campo (regras 26/105/113/156)
const J = [0, -3.4];
const LD = { d1: [-1.3, -4.7], d2: [-2.5, -5.4], d3: [2.6, -5.4], d4: [1.6, -4.9] };
// a multidão em QUATRO fileiras de três, desencontradas (1,2 m de lado, 1,6 m de fundo): a câmera alta põe cada fileira mais ALTA na tela e as mãos de quem está atrás
//   nunca caem na cabeça de quem está na frente (regras 188/193/195)
const LF = { f1: [-1.2, -1.7], f2: [0.0, -1.7], f7: [1.2, -1.7],
  f3: [-0.6, -0.1], f4: [0.6, -0.1], f9: [1.8, -0.1],
  f5: [-1.2, 1.5], f6: [0.0, 1.5], fa: [1.2, 1.5],
  fb: [-0.6, 3.1], fc: [0.6, 3.1], f8: [1.8, 3.1] };
const DOE = [-2.1, -2.9], DOE_S = [-2.45, -1.75];   // (de pé, na cura · sentado, a partir do 14)   // o doente, à frente e à esquerda de Jesus (depois de curado, senta ali mesmo)
const ESC0 = { f5: 0.72, fb: 0.72 };   // as duas crianças
const SEED = { jesus: 3, d1: 5, d2: 7, d3: 11, d4: 13, doente: 17, f1: 19, f2: 23, f3: 29, f4: 31, f5: 37, f6: 41, f7: 43, f8: 47, f9: 53, fa: 59, fb: 61, fc: 67 };
// quem olha para Jesus: o lado na tela (−1 olha para a esquerda); quem senta fica em TRÊS-QUARTOS virado para ele (regra 196 + pedido)
const LADO = k => (LF[k] || DOE)[0] < 0 ? 1 : -1;
// poses (de 106/102/087, já aprovadas)
const FALA_P = { ...SOLTO_O, ...ikBaixo(1, 425, 565), concha: 'd' };   // falar com a palma para cima, a mão perto do corpo (regra 75)
const FALA_PE = { ...SOLTO_O, ...ikBaixo(-1, 175, 565), concha: 'e' };
const TU_J = { ...SOLTO_O, ...ikBaixo(1, 495, 552), concha: 'd' };     // "vocês"/"cura": a palma PARA CIMA estendida (regras 58/75)
const TU_JE = { ...SOLTO_O, ...ikBaixo(-1, 105, 552), concha: 'e' };
const NAO_J2 = { ...SOLTO_O, ...ikRamo(1, 395, 578, -1) };             // o 'não' à frente do peito, abaixo da barba (regras 3/183/199)
const CHAMA_D = t => ({ ...SOLTO_O, ...ikRamo(1, 450 - 40 * Math.max(0, Math.sin(t * 7)), 548, -1), concha: 'd' });   // "traz aqui": a palma para cima chamando para si
const ABRE_S = { ...ikBaixo(-1, 140, 545), ...ikBaixo(1, 460, 545), concha: true };   // os braços abertos, palmas para cima, à altura do peito
const ABRE_B = { ...ikFora(-1, 150, 600), ...ikFora(1, 450, 600), concha: true };   // os braços abertos BAIXOS (planos abertos: as mãos longe da barba, regra 199)
const VAI_D = { ...SOLTO_O, ...ikBaixo(1, 520, 560), concha: 'd' };   // "manda embora": a palma para cima estendida para o lado (longe da cabeça: regra 183)
const ESP = { ...ikRamo(-1, 122, 500, 1), ...ikRamo(1, 478, 500, -1), concha: true };
const esp = k => ({ ...angMix(SOLTO_O, ESP, k), ...(k > 0.5 ? { concha: true } : {}) });
const ESP_M = { ...ikRamo(-1, 150, 500, 1), ...ikRamo(1, 450, 500, -1), concha: true };
const espM = k => ({ ...angMix(SOLTO_O, ESP_M, k), ...(k > 0.5 ? { concha: true } : {}) });
// SENTADO NA RELVA: p.chao em rampa (0 → 1 em 0,45 s, regra 2), as mãos no colo (o SOLTO cai sobre os joelhos); o rosto em 3/4 para Jesus
const senta = (k, kk) => ({ chao: kk, look: 0.55 * LADO(k), cabeca: 5 * LADO(k) });
// COMER: o pedaço na mão direita, BAIXO (no colo, v 600: longe da barba em qualquer plano, regras 199/V8), e sobe um pouco a cada mordida (v 560) com um aceno de cabeça
const comeMao = (t, ph, alto = 668, base = 692) => { const m = Math.max(0, Math.sin(t * 3.2 + ph)); return { ...SOLTO_O, ...ikBaixo(1, 335, base - (base - alto) * m), aceno: 5 * m }; };
// André ao lado de Jesus (depois de trazer o cesto) e o canto dos DOZE CESTOS (ao lado do campo, à direita)
const D4P = [J[0] + 0.95, J[1] + 0.1];
const GX = 4.6, GZ = -3.3;
function cestosChao(n, luz) { for (let i = 0; i < n; i++) { const r = Math.floor(i / 4), c = i % 4; ancora(CESTOS12[i], 150, 165, V3(GX - 0.95 + c * 0.63 + (r % 2) * 0.12, 0.02, GZ + 0.45 - r * 0.5), luz, 'c'); } }
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
// palavras de GRUPO (regras 113/173): no intervalo da palavra o plano precisa de um _grupo declarado
const GRUPO_PAL = [[10.00, 10.32, 'galera'], [13.92, 14.56, 'multidão'], [19.76, 20.08, 'discípulos'], [23.48, 23.60, 'povo'], [37.44, 37.84, 'todo mundo'], [44.32, 44.80, 'discípulos'],
  [47.64, 48.00, 'todo mundo'], [55.60, 56.00, 'homens'], [57.12, 58.72, 'mulheres e crianças']];
let _luzJ = null, _sentados = [], _comem = [], _cura = null, _contaPal = null, _preocupa = false, _peixes = [];
// [106 · regras 13/28/80/103/194] a COLUNA da bênção: a CIL_H, mais estreita (ainda mais larga que os ombros) e 0,6 m ATRÁS de Jesus, com a poça nos pés; posta DEPOIS do P_ (regra 198)
function colunaJ(k, o) { const P = cards[k].m.position, b = atras(V3(P.x, 0, P.z), 0.6); CIL_H.G.scale.set(0.65, 1, 0.65); CIL_H.G.position.set(b.x, 4.5, b.z); POCA_H.position.set(P.x, 0.045, P.z + 0.1); POCA_H.scale.set(0.9, 0.6, 1); luzSobre(CIL_H, POCA_H, o); _perdao = { C: CIL_H, quem: k, outro: null }; }
// [109 · pedido "luz suave", regras 13/28/194] a LUZ DA CURA: um brilho quente, ALONGADO (nunca disco) e ATRÁS do cartão de quem é curado (sai pelas bordas do corpo; o rosto não muda de cor)
function luzCura(k, o) { if (o <= 0.001 || !cards[k].m.visible) return; const sc = cards[k].m.scale.x;
  for (const [v, s, sy, oo] of [[560, 1.1, 2.0, 0.55], [700, 1.3, 1.6, 0.35]]) { const P = atras(poseCartao(k, 300, v), 0.18), m = glowT('q', P.x, P.y, P.z, s * sc, oo * o, sy * sc); if (m) m.userData.dono = k; } }
