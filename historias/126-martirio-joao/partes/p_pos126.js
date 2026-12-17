// ═════════ [126] posições, poses e efeitos ═════════
const SEED126 = { joao: 83, herodes: 89, herodias: 97, jovem: 101 };
Object.assign(SEED, SEED126);
// a RUA (o trecho de 115: RX): João no lugar de Jesus (JR), os três que ouvem diante dele (PUB, à esquerda), os dois SOLDADOS chegam pela DIREITA
const JO_R = JR, OUV = { am1: [RX - 0.6, 0.4], mul1: [RX - 1.5, 0.3], pub2: [RX - 2.0, 0.2] };   // (um pouco mais longe dele que os de 115: a palma de João não encosta em ninguém)
const SOLD_R = { s1: [RX + 1.4, 0.15], s2: [RX + 2.15, -0.2] };
// o SALÃO: Herodes à ESQUERDA do trono (o encosto de ouro ao lado dele, nunca atrás da cabeça: regras 70/109), Herodias ao lado dele (o 06) e junto da porta (a mãe: 21–22),
//   a jovem no meio (a dança, diante da mesa), os CONVIDADOS em pé ATRÁS da mesa (regra 9) e o soldado perto de Herodes
const HR = [PAL + 2.25, -1.45], HD_R = [PAL + 1.05, -1.75], HD_P = [PAL - 3.05, -1.1], DANCA = [PAL + 0.9, -0.7], JV_H = [PAL + 1.15, -0.95], JV_M = [PAL - 2.05, -0.95];
const CONV = { far1: [MESA_B.x - 0.88, MESA_B.z - 0.7], far2: [MESA_B.x - 0.02, MESA_B.z - 0.78], merc: [MESA_B.x + 0.84, MESA_B.z - 0.72] };
const SOLD_P = [PAL + 3.45, -0.55];
// a CELA: João diante da parede do fundo (a argola atrás, à esquerda dele), Herodes à direita (veio ouvi-lo), o soldado junto da grade (à direita)
const JC = [CEL - 0.55, -1.55], HC = [CEL + 0.75, -1.05], SC = [CEL + 1.85, -0.7];
// o pulso ESQUERDO de João (onde a argola da corrente fica): a mão esquerda solta, ao lado do corpo
const pulsoJ = () => { const P = maoW('joao', -1); return P.clone().add(V3(0, 0.045, 0)); };
// o CORREDOR: o soldado (31) e os discípulos (35) andam diante das grades, da ESQUERDA para a DIREITA (a direção da cela: regra 104)
const CRD_Z = -0.55;
// o TÚMULO: os dois discípulos de cabeça baixa, um de cada lado das flores (de 092)
const TU_D1 = [TUM - 0.95, -2.05], TU_D3 = [TUM + 1.0, -2.15];
// as mãos: o "TU" de Herodes (a palma direita para CIMA, estendida para quem está à direita na tela: regras 58/75) e o da esquerda; a MÃO NO PEITO do juramento (PEITO_S:
//   a esquerda DEITADA no meio do peito, ≥ 2/3 do cinto ao queixo, abaixo da barba: regras 82/183/199) e o braço ABERTO para o salão ("metade do meu reino")
const TU_HD = TU_B, TU_HE = TU_EB;
// o "PARE" de Herodes para o soldado (protege João): a palma da direita à frente do peito, virada para o soldado (o NAO_D de 100: cotovelo baixo, longe do queixo: regra 3)
const PARE_H = { ...SOLTO_O, ...ikFora(1, 470, 520), palmas: 'd' };   // [rodada 2] o "pare" de Herodes para o soldado ("deixa ele"): o braço direito estendido para o lado, a palma vertical em u 470 (fora da faixa da barba, |u − 300| ≥ 165)
const NAO_JE = { ...SOLTO_O, ...ikBaixo(-1, 305, 578), palmas: 'e', palmasK: 0.5 };   // [rodada 3] o punho DESCE para v 578: as pontas dos dedos desenhadas ficam ≥ 3% (≈ 32 px) abaixo do cabelo/barba (regras 199/188), o cotovelo junto do corpo   // [rodada 2] o "não" de João com a mão ESQUERDA (sem corrente): o punho à frente do peito (v 495–525), as pontas dos dedos abaixo da barba   // o "não" de João: a palma da direita à frente do peito, BAIXA (a barba dele é comprida: regras 3/199)
// a DANÇA recatada: os braços ABERTOS e baixos com as palmas para cima (o ABRE_A a 60%: cotovelos junto do corpo, nada acima do ombro), passinhos num círculo pequeno
const DANCA_P = angMix(SOLTO_O, ABRE_A, 0.4);
// a JOVEM que pede: as mãos juntas e baixas à frente (o ORA_B de 110: cotovelos junto do corpo, sem prato nenhum), os olhos baixos
const MAOS_J = SOLTO_O;   // (o ORA_B lia como mão na virilha: W12/regras 82/96; as mãos ficam soltas e VAZIAS ao lado do corpo)
// a MÃO NO PEITO do juramento: a ESQUERDA deitada no meio do peito, ABAIXO da barba (u 270, v 489: ≥ 2/3 do cinto ao queixo e longe da barba: regras 82/183/199)
const PEITO_H = { ...SOLTO_O, ...ikBaixo(-1, 270, 489) };
const PERG_J = { ...SOLTO_O, ...ikBaixo(1, 400, 540), concha: 'd' };   // a pergunta da jovem: a palma DIREITA para cima à frente da cintura (a esquerda solta: o cabelo comprido, regra 199)
const EXPL_J = { ...SOLTO_O, ...ikBaixo(1, 430, 545), concha: 'd' };   // a explicação firme de João: a palma direita para cima, junto do corpo (o close não corta o braço)   // a pergunta da jovem: as duas palmas para cima à frente da cintura, longe do cabelo comprido (regra 199)
const PROT_H = { ...SOLTO_O, ...ikBaixo(1, 448, 548), concha: 'd' };   // "deixa ele": a palma direita aberta para o lado do soldado, junto do corpo (a mão não alcança o soldado)
const HD_E = [PAL - 1.6, -0.45];   // Herodias no 14 (vê a filha entrar pela porta, à direita do caminho dela: as cabeças nunca se cruzam)
// [126] o que cada cartão recebeu neste quadro (p inteiro): a AUDIT confere os ADEREÇOS proibidos (arma, prato…) no pedido, não só no desenho
let _props = {};
const _pessoa0 = pessoa;
pessoa = function (k, x, z, p, luzc, y = 0) { _props[k] = p; return _pessoa0(k, x, z, p, luzc, y); };
// [126] estado das regras próprias (zerado a cada quadro no render)
let _danca = null, _juraP = null, _semPrato = true, _elipse = null, _fria = null, _confuso = null, _triste = null, _protege = null, _sepulta = null;
