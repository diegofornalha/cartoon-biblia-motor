// ═════════ [136] posições, poses e efeitos. DOIS lugares: a COLETORIA na praça do mercado (x = 800) e a REFEIÇÃO no pátio da casa de Mateus (a rua de x = 1600) ═════════
// (os ajudantes de 129 — andar, passada, arco, a palma do "não", a palma da fala — ficam iguais: são as poses aprovadas)
const SEED136 = { jesus: 1, mateus: 23, pedro: 11, d3: 17, fa1: 29, fa2: 31, c1: 37, c2: 41, m1: 43, merc: 9 };
Object.assign(SEED, SEED136);
const FALA_JD = { ...SOLTO_O, ...ikBaixo(1, 485, 532), concha: 'd' };     // a palma DIREITA para cima, à altura do peito (de 129: a de 562 lia dar de ombros, D1)
const FALA_JE = { ...SOLTO_O, ...ikBaixo(-1, 115, 532), concha: 'e' };    // a mesma, ESPELHADA (a palma ESQUERDA para cima, para quem está à esquerda)
const dobra = (sd, v) => { const ey = 455 + Math.cos(0.3) * 120, dy = v - ey, dx = Math.sqrt(Math.max(0, 120 * 120 - dy * dy)), a2 = Math.atan2(-sd * dx, dy);
  return sd < 0 ? { armL: 0.3, bendL: -0.3 - a2 } : { armR: 0.3, bendR: a2 - 0.3 }; };
const arco = (A, B, k) => { k = clamp(k); const o = { ...(k > 0.5 ? B : A) }; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n], B[n], k); return o; };   // gira os ângulos (não a mão em reta)
const NAO_L = { ...SOLTO_O, ...dobra(1, 575) };
const naoL = k => ({ ...arco(SOLTO_O, NAO_L, k), ...(k > 0.55 ? { palmas: 'd', palmasK: sm((k - 0.55) / 0.45) } : {}) });
const MOEDAS_M = { ...SOLTO_O, ...ikRamo(1, 470, 548, -1), concha: 'd' };   // (a palma com as moedas do mercador de 107/129: só nos casos de teste da Q1)
const T_LARGA = 44.30;
const andaK = (t, ph, anda) => anda > 0.001 ? { walk: Math.asin(clamp(anda * Math.sin(t * 9 + ph), -1, 1)), bob: -Math.abs(Math.sin(t * 9 + ph)) * 0.012 * anda } : {};
function andou(t, t0, t1, v) { if (t <= t0) return 0; const T = Math.min(t, t1) - t0, D = t1 - t0, n = 48; let s = 0;
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n * T, up = 0.55 + (v - 0.55) * clamp(u / 0.3), dn = 0.55 + (v - 0.55) * clamp((D - u) / 0.4); s += Math.min(up, dn) * T / n; } return s; }
const andouK = (t, t0, t1) => t <= t0 || t >= t1 ? 0 : ease(t, t0, t0 + 0.25) * (1 - ease(t, t1 - 0.36, t1));
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
const vPara = (D, T) => { const a = andou(T, 0, T, 0.55), b = andou(T, 0, T, 1.55); return 0.55 + (D - a) / (b - a); };
function passa(t, t0, t1, A, B) { const D = Math.hypot(B[0] - A[0], B[1] - A[1]); if (D < 1e-6) return { p: A, k: 0 }; const s = andou(t, t0, t1, vPara(D, t1 - t0)) / D;
  return { p: [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s], k: andouK(t, t0, t1) }; }
// câmera ALTA (regras 1/57: quem está ajoelhado só com a câmera a ≥ 35°): a câmera a d m na horizontal e ang graus acima do alvo
// [136] a ALTURA (m) do ponto acima da cabeça que a escolha do plano (visiveisPlano) confere: 1,92 de pé; quem está ajoelhado (aj) desce 0,42 (posta por plano no render)
let _hTopo136 = () => 1.92;
const alto = (al, yaw, d, ang) => pos(al, yaw, d, d * Math.tan(ang * Math.PI / 180));
// estado das regras próprias (zerado a cada quadro no render)
let _naoConta = null, _luzPai = null, _serioJ = null, _metafora = false, _moedas = null, _anda = null, _maoBraco = null, _recua = null, _segue = null;
let _clamor = null, _silencio = null, _despacha = null, _ajoelha = null, _curada = null, _fe = null;
let _conta136 = null, _levanta136 = null, _aponta136 = null, _contra136 = null, _escuta136 = null, _senta136 = null, _ternura136 = null, _larga136 = null;

// ——— a COLETORIA (x = 800): Mateus AJOELHADO sobre os calcanhares à DIREITA da mesinha (MT0, de p_lugares136), a mão ESQUERDA (a do lado da mesa) nas moedas ———
// Jesus vem andando pela praça da DIREITA para a esquerda (câmera fixa) e PARA à direita de Mateus, um pouco à frente (JB): nunca passa na frente dele nem da mesa
//   (ninguém encoberto); depois do "segue-me" ele vira para o caminho de onde veio (+x) e anda; Mateus LEVANTA (o ajoelhar ao contrário, 0,45 s), dá dois passos
//   para longe da mesa (as moedas ficam nela) e vai atrás dele (à esquerda dele na tela, regra 104 e S1)
const JB = [COL.x + 1.50, -1.00], JA = [JB[0] - 0.60, JB[1] - 0.42];   // Jesus: onde está no 1º quadro do 03 (já andando, mais ao FUNDO) e onde para (atrás e à direita de Mateus);
//   a passada vem do fundo da praça na direção da câmera do 03 (na tela ele desce e cresce: nunca passa por cima de Mateus nem da mesa)
const JLONGE = [COL.x + 30, -6];   // (antes do 03 ele ainda não chegou: longe, fora de todo quadro)
const T_PASSA = [6.40, 7.40];   // a passada de Jesus ("passa", 6,96–7,44); "olha" (7,48): a cabeça vira para Mateus em 7,42–7,82
const T_LEV = [13.72, 14.17];   // "levanta" (13,72–14,27): o corpo sobe em 0,45 s (regra 2)
const MT1 = [MT0[0] + 0.40, MT0[1] + 0.30];   // "larga o posto": Mateus dá dois passos para a direita, para longe da mesinha (as moedas ficam nela)
const T_LARGA136 = [14.91, 15.50];
// "vai atrás": Jesus anda para a direita (+x) desde 15,30 e Mateus atrás dele desde 15,55 (o 07 de lado)
const JC = [JB[0] + 2.2, JB[1] + 0.05], MT2 = [MT1[0] + 2.0, MT1[1] - 0.15];
const T_JANDA = [15.45, 17.6], T_MANDA = [15.55, 17.6];   // (andam até depois do corte: nunca param no quadro)
function ONDE_COL(k, t) {
  if (k === 'jesus') { if (t < T_PASSA[0]) return { p: JLONGE, k: 0 }; if (t < T_PASSA[1]) return passa(t, T_PASSA[0], T_PASSA[1], JA, JB); if (t < T_JANDA[0]) return { p: JB, k: 0 };
    return passa(t, T_JANDA[0], T_JANDA[1], JB, JC); }
  if (k === 'mateus') { if (t < T_LARGA136[0]) return { p: MT0, k: 0 }; if (t < T_LARGA136[1]) return passa(t, T_LARGA136[0], T_LARGA136[1], MT0, MT1); if (t < T_MANDA[0]) return { p: MT1, k: 0 };
    return passa(t, T_MANDA[0], T_MANDA[1], MT1, MT2); }
  return { p: [0, -900], k: 0 }; }
const FASE136 = { jesus: 0, mateus: 1.1, pedro: 1.3, d3: 2.1, fa1: 0.4, fa2: 2.6, c1: 0.9, c2: 1.8, m1: 2.9 };
// a mão ESQUERDA de Mateus: PARADA, solta ao lado do corpo junto da mesinha (MAO_REPOUSO: o mesmo ponto do desenho em todo plano, nada salta no corte); no 02 ela vai à pilha, leva uma
//   moeda à boca do saco e volta (duas idas) e volta ao repouso antes do corte. O alvo no DESENHO é onde o ponto do tampo APARECE no plano do cartão (uvVis),
//   descontada a descida do ajoelhado (210 · aj)
const naMesa = (k, Wp, aj = 1) => { const [u, v] = uvVis(k, Wp); return [u, v - 210 * aj]; };
const MAO_REPOUSO = [178.5, 689.6];   // (a mão SOLTA ao lado do corpo, junto da mesinha: o braço quase reto; com a mão no tampo o cotovelo ia para dentro, o "<" de C1/C2, ou para fora, a MÃO NO QUADRIL)
const PILHA_W = V3(COL.x + 0.24, COL_H + 0.07, COL.z + 0.12), SACO_W = V3(SACO_P.x - 0.04, COL_H + 0.20, SACO_P.z);   // a pilha da ponta (a dele) e a BOCA do saco
const T_PEGA = [3.05, 3.45], T_SOLTA = [5.98, 6.38];   // repouso → pilha e pilha → repouso (0,4 s cada: B1)
const IDAS = [[3.45, 3.90, 4.35, 4.80], [4.85, 5.25, 5.62, 5.98]];   // [chega na pilha, sai da pilha, chega no saco, volta à pilha]
function maoConta(t) { let w = 0, leva = false;   // w: 0 = na pilha, 1 = na boca do saco
  for (const [a, b, c, d] of IDAS) { if (t >= b && t < c) { w = sm((t - b) / (c - b)); leva = true; } else if (t >= c && t < d) w = 1 - sm((t - c) / (d - c)); }
  const kr = ease(t, ...T_PEGA) * (1 - ease(t, ...T_SOLTA));   // 0 = repouso, 1 = na mesa (pilha/saco)
  return { W: PILHA_W.clone().lerp(SACO_W, w).add(V3(0, 0.10 * Math.sin(Math.PI * w), 0)), leva, w, kr }; }

// ——— a REFEIÇÃO (x = 1600, à tarde): a mesa baixa (MR_T, de p_lugares136) e todos AJOELHADOS sobre os calcanhares ATRÁS dela, de frente para a câmera (regra 9:
//     o tampo sempre entre a câmera e quem está sentado; ninguém de costas para a mesa, ninguém na frente dela), em LEQUE: JESUS logo atrás do tampo, no meio;
//     c1 e Mateus ~1,7 m atrás, um de cada lado (±0,62); m1 e c2 ~3,1 m atrás (m1 bem atrás de Jesus, c2 atrás à esquerda). Com a câmera alta quem está atrás
//     fica ACIMA das cabeças da frente, na tela (as mãos no colo longe das cabeças da frente: regra das mãos a ≥ 3%). [x, z] relativos ao centro da mesa ———
const RL = (dx, dz) => [MR_T.x + dx, MR_T.z + dz];
const LUG = { jesus: RL(0.0, -0.30), c1: RL(-0.62, -2.00), mateus: RL(0.62, -2.08), m1: RL(0.0, -3.42), c2: RL(-1.24, -3.42) };
// os três que CHEGAM ("começa a encostar"): c1 e c2 pela esquerda no 09, m1 pela direita no 10, cada um por trás de quem já está à mesa (regra 105); param de pé no lugar e em "sentando" (22,93) AJOELHAM (0,45 s cada). Antes do plano em que chegam ('desde') estão longe, fora de cena
const CHEGA136 = { c1: [RL(-1.00, -1.75), 19.05, 19.70, 19.00], c2: [RL(-1.72, -3.42), 19.45, 20.20, 19.00], m1: [RL(0.20, -2.98), 21.45, 22.05, 21.45] };   // [partida, t0, t1, desde]
const SENTA136 = { c1: [22.93, 23.38], m1: [23.03, 23.48], c2: [23.13, 23.58] };
// os FARISEUS: em pé na rua, ao FUNDO e à direita (de fora da refeição); em "e vão nos discípulos" (25,70) andam até o lado de Mateus;
//   depois da resposta (fora do quadro, durante o 19) voltam para o FUNDO, de pé junto à parede (FAR3: no plano de conjunto final, o 22)
const FAR = { fa1: RL(1.90, -3.60), fa2: RL(2.70, -3.40) }, FAR2 = { fa1: RL(1.70, -2.40), fa2: RL(2.50, -2.20) }, FAR3 = { fa1: RL(1.35, -3.50), fa2: RL(2.05, -3.00) };   // [136 rev 2] depois da resposta os fariseus VOLTAM para o fundo, de pé junto à parede (o plano de conjunto 22, regras 156/113)
const T_FAR = { fa1: [25.70, 26.70], fa2: [25.85, 26.85] }, T_FAR3 = { fa1: [42.60, 43.80], fa2: [42.75, 43.95] };   // (a volta: durante o 19, fora do quadro de Jesus de perto)
function ONDE_MESA(k, t) {
  if (CHEGA136[k]) { const [P0, a, b, desde] = CHEGA136[k], L = LUG[k]; if (t < desde) return { p: [P0[0], P0[1] + 40], k: 0 }; if (t < a) return { p: P0, k: 0 }; const Lp = PASSO136[k] ? [L[0] + PASSO136[k][0] * (1 - ajMesa(k, t)), L[1] + PASSO136[k][1] * (1 - ajMesa(k, t))] : L; if (t < b) return passa(t, a, b, P0, Lp); return { p: Lp, k: 0 }; }
  if (FAR[k]) { const [a3, b3] = T_FAR3[k]; if (t >= b3) return { p: FAR3[k], k: 0 }; if (t >= a3) return passa(t, a3, b3, FAR2[k], FAR3[k]); const [a, b] = T_FAR[k]; if (t < a) return { p: FAR[k], k: 0 }; if (t < b) return passa(t, a, b, FAR[k], FAR2[k]); return { p: FAR2[k], k: 0 }; }
  return { p: LUG[k], k: 0 }; }
// o ajoelhado de cada um na refeição (1 = ajoelhado; os que chegam: 0 até o "sentando")
// [136 rev] c1 para DE PÉ 0,25 m mais para a rua e, ao ajoelhar, dá esse passo para trás junto com a descida (de pé no lugar final, as mãos de m1 e c2, de pé
//   atrás dele, encostariam na cabeça dele, na tela)
const PASSO136 = { c1: [0, 0.25] };   // [dx, dz] de pé, em relação ao lugar
const ajMesa = (k, t) => SENTA136[k] ? ease(t, ...SENTA136[k]) : FAR[k] ? 0 : 1;
const andaMesa = (k, t) => andaK(t, FASE136[k] || 0, ONDE_MESA(k, t).k);
// o "SEGUE-ME": a palma ESQUERDA (a do lado de Mateus) PARA CIMA, estendida para ele à altura do peito, o cotovelo baixo (regras 58/75/176: nada de T)
const SEGUE_E = { ...SOLTO_O, ...ikBaixo(-1, 105, 540), concha: 'e' };
// o fariseu que COBRA: a palma ESQUERDA para cima, aberta para a MESA (o braço na diagonal, para baixo e para o lado: regra 173; cotovelo baixo, nada de T: regra 176)
const COBRA_E = { ...SOLTO_O, ...ikBaixo(-1, 120, 560), concha: 'e' };
