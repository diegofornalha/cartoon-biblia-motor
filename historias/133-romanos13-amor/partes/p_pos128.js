// ═════════ [128] posições, adereços e ajudantes próprios (só câmera, lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
// a GALERA de Roma com o POBRE (o de 108, juta remendada) à esquerda da vizinha: os quatro em fileira (as cabeças com vão)
const RG4 = { pobre: [AX - 1.2, 0.5], vizinha: [AX - 0.4, 0.5], fiel: [AX + 0.4, 0.5], moco: [AX + 1.2, 0.5] };   // 0,8 m (as cabeças com vão ≥ 1%) entre os cartões: os quatro cabem a ≥ 25% da altura (com 0,95 m só cabiam três)
// a PARTILHA do pão (09) num outro ponto da mesma rua, mais à esquerda (os dois a 0,9 m: as mãos se encontram no meio); depois os dois voltam à galera (16/17)
const PAR12 = { pobre: [AX + 1.15, 0.5], vizinha: [AX + 2.05, 0.5] };   // a partilha do pão (09) mais à DIREITA na mesma rua (o muro liso atrás: sem quina de casa sobre as cabeças, regra 109); 0,9 m entre os dois
const GALERA4 = ['pobre', 'vizinha', 'fiel', 'moco'];
// a ESTRADA (a de 108/118/123, o fim de tarde 'tarde' do feixe aprovado em TODOS os planos dela: regra 160, o mesmo lugar com a mesma luz)
const ZE = 0.55;                                   // a linha da estrada (z) onde todos andam
const ANDA_V = 0.58, ANDA_F = 6.5;                 // [regra 10] a velocidade do passo (≥ 0,5 m/s) e a frequência do passo (a MESMA fase para os três: "no mesmo passo")
const ANDA_T0 = 26.3, PARA_T = 28.17;              // começam andando no 1º quadro do 10; o fiel PARA em "entra" (28,17)
const DXA = 1.5;                                   // [rev 1 v129] o trecho da estrada dos planos 10/11 (longe do ARBUSTO de MX − 5,2: T2)
const ANDA_X0 = { fiel: MX + DXA - 2.8, povo2: MX + DXA - 1.2, moco: MX + DXA - 0.4 };   // onde cada um está em ANDA_T0: [rev 1 v129] o fiel 1,6 m ATRÁS dos outros (no 11, de outro ângulo e mais perto,
//   os dois que seguem já estão FORA do quadro desde o 1º quadro: nada de gente fatiada saindo pela borda)
const VOLTA_T = [28.85, 29.75], VOLTA_D = 1.35;     // o fiel VOLTA para a esquerda ("escolhe outro caminho"): 1,1 m em 0,9 s (≥ 1/3 da largura do 11)
// a posição x de quem anda no instante t (o fiel desacelera em 0,3 s ao parar e acelera ao voltar)
function xAnda(k, t) { const x0 = ANDA_X0[k], dt = Math.max(0, t - ANDA_T0);
  if (k !== 'fiel') return x0 + ANDA_V * dt;
  const tp = PARA_T - ANDA_T0, xp = x0 + ANDA_V * Math.min(dt, tp) + (dt > tp ? ANDA_V * 0.15 * clamp((dt - tp) / 0.3) * (2 - clamp((dt - tp) / 0.3)) : 0);   // desacelera em 0,3 s (anda mais 0,1 m)
  return xp - VOLTA_D * ease(t, VOLTA_T[0], VOLTA_T[1]); }
// onde os dois que seguiram PARAM (o 12: "pera… então faz o quê?"), mais adiante na estrada, de volta para o fiel
const PARADOS = { povo2: [MX + 2.2, ZE], moco: [MX + 3.15, ZE] };   // [rev 1 v129] 0,8 m para a esquerda: o ARBUSTO de MX + 6 não fica mais atrás da cabeça do moço (T2, regra 174)
// o PÃO partilhado (o pão redondo de 066/104, cascaPao, sem riscos): um adereço próprio, menor (0,29 × 0,18 m), passado de mão em mão como a BOLSA de 088/104
const PAO12 = mkAdereco(PAO_W, PAO_H, (g, e) => cascaPao(g, 0, false), PXP * 0.45);
const PAO12_GRIP = [156, 168];                     // a pega: a base do pão (ele pousa SOBRE a mão/a concha, nunca atravessado por ela)
const COR_PAO = '#d89a4a';
// a ENTREGA do pão de A (lado sa) para B (lado sb), a de entregaBolsa (088/104, aprovada): as duas mãos sobem com o cotovelo baixo até o meio M, o pão troca de dono na
//   palavra tP e quem recebe recolhe a mão com ele à frente do peito (o cotovelo junto do corpo: regra 133)
function entregaPao(t, A, sa, Bk, sb, M, t0, tP) {
  const kE = ease(t, t0, t0 + 0.55), kR = ease(t, t0 + 0.1, t0 + 0.5), uA = uvVis(A, M), uB = uvVis(Bk, M);
  const finA = { ...SOLTO_O, ...ikBaixo(sa, uA[0], uA[1]) }, finB = { ...SOLTO_O, ...ikBaixo(sb, uB[0], uB[1]) }, guardaB = GUARDA2();
  const armsA = t < tP ? angMix(SOLTO_O, finA, kE) : angMix(finA, SOLTO_O, ease(t, tP + 0.05, tP + 0.45));
  const armsB = t < tP ? angMix(SOLTO_O, finB, kR) : angMix(finB, guardaB, ease(t, tP + 0.25, tP + 0.75));
  const nA = sa < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], nB = sb < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'];
  return { a: { [nA[0]]: armsA[nA[0]], [nA[1]]: armsA[nA[1]] }, b: { [nB[0]]: armsB[nB[0]], [nB[1]]: armsB[nB[1]], ...(kR > 0.5 ? { concha: sb < 0 ? 'e' : 'd' } : {}) } }; }
// [rev 1 v129] depois de receber, o pão na mão DIREITA em concha AO LADO do corpo (u 468, v 525), o cotovelo PARA BAIXO e junto do corpo (29 para dentro do ombro,
//   abaixo dele; regra 133): o [395, 540] de antes punha o cotovelo no MEIO do peito (o braço em "<"). As duas mãos juntas no meio não dão: "mãos JUNTAS = antebraços
//   em X" (regra 77) e a mão esquerda encostava na barba (W13)
const PAO12_GUARDA = [468, 525];
const GUARDA2 = () => ({ ...SOLTO_O, ...ikRamo(1, ...PAO12_GUARDA, -1), concha: 'd' });
// o pão na mão do dono (na FRENTE dos dois cartões, no raio da câmera → mão: sem salto na troca de dono)
function poePao(t, A, sa, Bk, sb, tP, luzc) { const dono = t < tP ? A : Bk, sd = t < tP ? sa : sb, H = maoW(dono, sd);
  ancora(PAO12, ...PAO12_GRIP, naFrente(H, [A, Bk]), luzc); segura('pão', dono, sd, ptAdereco(PAO12, ...PAO12_GRIP), COR_PAO); return dono; }
// a altura do pão na tela (fração da altura do quadro) para a checagem de tamanho do _dar
const altPao = () => { const a = ptAdereco(PAO12, 156, 8), b = ptAdereco(PAO12, 156, 180), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.abs(qa[1] - qb[1]) / 2; };
// a LUZ que chega por dentro ("renovação da mente", "por dentro"): o CONTRALUZ de 098 (luzAtras) + o largo de 104 (contraluzDe), sempre ATRÁS do cartão (regra 13),
//   nunca tingindo o cartão (regra 194): o rosto "se acende" pela EXPRESSÃO; a luz se mede no pixel (L1: ≥ 40 ao lado da cabeça)
let _luzMente = null, _galera4 = false, _anda = null, _duvida = null, _paoReg = null;
const FEIXE_T1 = 13.95;                            // o feixe do 06 desce de 13,95 a 14,95 (chega em "vivo", 14,83–15,02)
const PAO_T0 = 23.55, PAO_TP = 24.30;             // as mãos sobem em "vida" (23,62) e o pão troca de dono em "entregue" (23,94–24,46)
const RUA_ESCURO = 0.6, LUZ_RUA = 1.7;   // + a força do contraluz largo de cada um no 16                           // o quanto a rua de Roma escurece nos planos 16/17 (o fim de tarde: a luz atrás de cada um soma ≥ 40, L1)

// [rev 1 v129] a OFERTA ("entrega vocês mesmos"): as duas mãos ABERTAS para cima, à frente e mais ALTAS que a cintura (v 480, à altura do peito), os cotovelos para baixo;
//   o rosto bem ERGUIDO e sereno com sorriso. NUNCA o gesto da DÚVIDA (CONCHA_B: palmas na cintura, cotovelos colados, cara neutra = "sei lá") — O1 confere no desenho
const OFERTA = { ...ikRamo(-1, 115, 470, 1), ...ikRamo(1, 485, 470, -1), concha: true };   // os cotovelos logo abaixo do ombro (nem "<" nem para fora: C2/W12), os antebraços SOBEM para fora
const DUVIDA_POSES = [CONCHA_B];                   // os gestos de "não sei / faz o quê?" desta série
let _oferta = null, _n1hist = {}, _c2m = {};
