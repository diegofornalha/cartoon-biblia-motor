// ═════════ [139] posições, adereços e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho nem ambiente novo, regra 191) ═════════
Object.assign(SEED, { jesus: 37, pedro: 41, rei: 43, servo: 47, colega: 53, guarda: 59, s1: 61, s2: 67 });
// a PARÁBOLA (regra 59): quem vive nela só aparece DENTRO da moldura dourada; Jesus e Pedro, que contam e ouvem, sempre fora dela (Z7 herdada de 099)
PARABOLA.push('rei', 'servo', 'colega', 'guarda', 's1', 's2');
// o ambiente do SALÃO do palácio (de 122/101, aprovado: a luz quente de dentro, sem céu) — o mesmo valor do main.js da 122
Object.assign(AMB, { salao: { top: '#1a2050', hor: '#3a4878', hs: '#fff0d8', hg: '#6a5040', hi: 1.45, kc: '#ffe0b0', ki: 0.95, luz: '#fff6ea', fog: '#3a2a20', nuv: '#5a6488' } });
// ——— a ESTRADA (MX, a de 108/128/133/137): PEDRO à esquerda e JESUS à direita, lado a lado, à beira do caminho
const PD = [MX - 0.05, 0.55], JS = [MX + 0.85, 0.5];
// ——— o PALÁCIO (SL, p_lugares139): o REI (REI, diante do trono, a mesa à direita dele), o SERVO diante dele à esquerda, os dois SERVOS que contam (s1, s2)
const SV = [REI[0] - 1.25, REI[1] + 0.35];                    // o servo diante do rei (1,25 m: as cabeças com folga; a mesa fica do outro lado do rei)
const S1P = [REI[0] - 1.15, REI[1] + 0.35], S2P = [REI[0] - 1.95, REI[1] + 0.45];   // os dois servos que contam (19): 0,85 m entre eles (as cabeças com folga)
const SAI_X = [SV[0], SV[0] - 1.3];                            // 21: o servo sai SOZINHO pela esquerda (de perfil, câmera fixa, ≥ 1/3 da largura: regras 38/104)
// ——— a RUA (AX, a de 099/118/128/133/137): o SERVO encontra o COLEGA; o guarda e os dois servos que veem
const CL = [AX + 0.35, 0.5];                                   // o colega parado
const SR0 = [AX - 1.6, 0.58], SR = [AX - 0.45, 0.58];          // o servo chega da esquerda (11) e para diante do colega, 8 cm à frente (a geometria do toque de 133/137)
const ESC_D = 1.05;                                            // 18: quanto o colega e o guarda andam para a direita (≥ 1/3 da largura na tela: regra 170)
const ESC0 = { colega: [AX - 0.95, 0.5], guarda: [AX + 0.05, 0.42] };   // 18: o colega e o GUARDA ao lado dele (à direita, à frente, sem tocá-lo: ≥ 8% da largura)
const VE = { s1: [AX - 0.45, 0.6], s2: [AX + 0.4, 0.66] };     // 17: os dois servos que VEEM (0,85 m entre eles: as cabeças com folga)
// ——— os tempos das ações (conferidos em partes/tempos_139.json)
const CONTA_T = [7.0, 7.45], CONTA139_TS = [7.6, 8.05, 8.9, 9.25];   // a palma de Pedro sobe ("senhor" 6,76) e acena a cada conta ("quantas", "vezes", "até", "sete")
const NAO_T = [10.78, 11.42], SETE_T = [11.45, 11.85];           // o "não": a cabeça balança (10,78–11,42) com o rosto sério e a palma aberta de "setenta vezes sete" (11,81)
const ROLO_T = [15.9, 16.45];                                   // a mão do rei pousa no rolo ("acertando contas" 16,17)
const VENDE_T = [20.75, 21.3];                                  // a palma do rei vai ao servo ("ordena" 20,93)
const JOGA_T = [24.85, 25.35];                                  // o servo AJOELHA ("joga" 24,92 – "chão" 25,80)
const POSTA_T = [25.4, 26.25];                                  // as mãos postas ("chão")
const TERNO_T = 29.6;                                           // o rosto do rei se abranda ("compaixão" 29,84)
const LEVANTA_T = [30.6, 31.2];                                 // o servo se LEVANTA ("solta" 30,48)
const FECHA_T = [31.45, 31.85, 31.9, 32.5];                     // a mão do rei vai ao rolo, ele FECHA o rolo em "perdoa a dívida" (31,42–32,52)
const ANDA_T = [33.6, 35.3];                                    // o servo anda até o colega ("sai dali e encontra" 33,87–35,04)
const AGARRA_T = [36.75, 37.2];                                 // a mão na MANGA do colega ("agarra" 36,80)
const COBRA_T = [38.6, 39.05];                                  // a palma cobrando ("paga" 39,01)
const SOLTA_T = [39.55, 39.9];                                  // a mão solta a manga (antes do corte)
const POSTA2_T = [40.6, 41.1];                                  // o colega junta as mãos ("tem paciência" 41,11)
const VIRA_T = [42.5, 42.9];                                    // o servo vira o rosto ("não quer nem saber")
const PRENDE_T = [43.45, 43.95];                                // a palma aponta para longe ("manda prender" 43,61)
const ESCOLTA_T = [45.45, 46.42];                                // o colega e o guarda andam
const CONTA2_T = 47.0;                                          // os dois servos falam com o rei ("contar pro rei" 46,85)
const CHAMA_T = [48.0, 48.45];                                  // o rei chama ("chama" 48,25)
const FALA_REI = [49.28, 52.18];                                // "eu te perdoei tudo… e você não teve compaixão também?"
const SAI_T = [54.0, 56.3];                                     // o servo sai, sozinho ("entrega o servo")
const LUZ139_T = [57.4, 58.6];                                  // a luz suave atrás de Jesus e Pedro ("peso no ar" 57,35 – "perdão" 58,25)
// [139] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _agarra = null, _escolta = null, _apontaLonge = null, _rolo139 = null, _ajoelha = null, _levanta139 = null, _sai139 = null, _cobra = null, _nao139 = null;
const _ant139 = {};
// a palma de quem FALA (FALA_P/FALA_L: o braço baixo, a palma para cima, a mão longe da barba)
const FALA_PE = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };
// o "VOCÊ" do rei (regra 58): a mão ESQUERDA estendida para o servo (à esquerda na tela), palma para CIMA, à altura do peito, o cotovelo baixo
const VOCE_E = { ...SOLTO_O, ...ikBaixo(-1, 78, 548), concha: 'e' };
// a MANGA do colega: o ponto do antebraço DESENHADO (do lado do servo: o braço ESQUERDO do colega, u < 300) a 40% do cotovelo para a mão — no mundo
const mangaDe = k => { const b = bracoPos(_pose[k].arms, -1); return poseCartao(k, lerp(b.cot[0], b.mao[0], 0.4), lerp(b.cot[1], b.mao[1], 0.4)); };
// a palma que COBRA (o servo, mão ESQUERDA? não: a DIREITA, do lado do colega): estendida para ele, palma para CIMA, à altura do peito (regra 58)
const COBRA_D = { ...SOLTO_O, ...ikBaixo(1, 500, 545), concha: 'd' };
// "manda prender": a palma DIREITA aponta para LONGE, para a direita (para onde o colega vai), o antebraço na diagonal, longe da cabeça (regras 173/183)
const LONGE_D = { ...SOLTO_O, ...ikBaixo(1, 545, 505), concha: 'd' };
