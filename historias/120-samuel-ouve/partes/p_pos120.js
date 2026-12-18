// ═════════ [120] posições, poses e efeitos ═════════
const SEED120 = { samuel: 59, samuelJ: 61, eli: 67 };
Object.assign(SEED, SEED120);
// o templo de TARDE (01/03): Samuel ao lado de Eli, perto da lâmpada (a arca ao fundo, à direita deles)
const SA_T = [TPX - 1.05, -1.15], EL_T = [TPX - 0.15, -1.35];
// o quarto de Eli: Samuel EM PÉ ao lado do catre (o lugar da mãe em 110: na frente, à direita; nunca sentado: regra 196)
const QS = [TX + 1.05, 1.05];
// a manhã (a entrada): Eli vem de dentro (à direita); o menino junto da porta
const EL_M = [EN + 0.6, 1.15];
// [120 · regra 68] depois de abrir, o menino dá uns passos para DENTRO, longe da folha (que não pode ficar fatiada pela borda nos closes): QM2
const QM2 = [EN - 0.55, 1.35];
// a rua (dia): o JOVEM Samuel e o povo em volta, num arco FROUXO (profundidades e vãos diferentes: nada de fileira, regra 35), de frente para ele
const SJ = [RX + 0.6, 0.05];
// [revisão 1] o povo num ARCO em volta e ATRÁS dele (as pontas mais perto da câmera, o meio mais longe: nada de fileira, regra 35), todos virados para ele
const POVO = { anc1: [SJ[0] - 0.85, SJ[1] - 0.55], am1: [SJ[0] + 0.85, SJ[1] - 0.5] };
const POVO2 = { viz1: [SJ[0] - 1.05, SJ[1] - 3.4], viz2: [SJ[0] + 0.0, SJ[1] - 3.65], viz3: [SJ[0] + 1.05, SJ[1] - 3.5] };   // (o 33 da revisão 1; o da revisão 2 usa o ARCO33)
// [120 · revisão 2] o 33: o POVO em ARCO em volta do jovem Samuel (ângulo a partir de trás dele, raio em m); o anc2 do 34 está no arco (regra 113), no MESMO lugar (A34)
const ARCO33 = { anc2: [-90, 1.25], am1: [90, 1.25], viz3: [-40, 2.6], viz2: [40, 2.6] };   // os dois de PERTO dos lados (o anc2 no lugar dele no 34); dois mais atrás, por fora, fechando o arco
const arco33 = (th, R) => [SJ[0] + R * Math.sin(th * Math.PI / 180), SJ[1] - R * Math.cos(th * Math.PI / 180)];
const A34 = [RX - 0.65, 0.0];   // o ancião que escuta no 34 (a câmera fica no lugar da primeira fila)
// as mãos (cada uma do seu lado do meio: regras 77/85; o cotovelo baixo, junto do corpo: regras 4/197)
const TU_DS = { ...SOLTO_O, ...ikBaixo(1, 520, 560), concha: 'd' };     // a palma DIREITA para cima, estendida para quem está à direita na tela (regras 58/75)
const TU_ES = { ...SOLTO_O, ...ikBaixo(-1, 80, 560), concha: 'e' };     // a palma ESQUERDA para cima, para quem está à esquerda
const NAO_ELI = { ...SOLTO_O, ...ikBaixo(1, 410, 585), palmas: 'd' };    // "não": a palma à frente do peito, BAIXA (longe da barba de Eli: regras 3/199)
const PEITO_ELI = { ...SOLTO_O, ...ikBaixo(-1, 298, 505) };               // Eli: a mão deitada no MEIO do peito (v 505, ≥ 2/3 do cinto ao queixo: regra 82), abaixo da ponta da barba (v ≈ 452: regra 199), pelo caminho de dentro
const PEITO_K = (A, k) => reta(A, PEITO_S, k);                         // a mão vai ao peito em linha reta, o cotovelo para baixo (regras 82/183)
// o catre 2D de 084/105/110 com QUEM está deitado (k) e ONDE (o ponto do chão): o desenho, o estrado e a coberta são os mesmos
function catreDe(k, Pchao, th, p, vazio = false) { CAMA_P.copy(Pchao); catre({ th, k, vazio, p: { blink: false, look: 0, ...SOLTO_O, ...p } }, _luzAtual); }
let _luzAtual = '#ffffff';
// o ponto (u, v) do desenho de quem está no catre, no mundo (para mirar a câmera e a luz)
const ptCatre = (u, v) => ptAdereco(CAMA2D, ...camaPx(u, v, _cama ? _cama.th : 0));
// SENTAR no catre: o tronco gira do deitado (−1,47) ao sentado (0), em 0,45 s (regra 2); recostado = −0,75
const TH_D = -1.47, TH_R = -0.75;
// a câmera do catre (de 110: do alto, ≥ 33°, o catre de frente) — al = o centro do catre levantado; yaw, distância e altura acima do alvo
const camCatre = (P, yaw, d, dy, fov = 40, ox = 0, oy = 0.88, oz = 0.05) => { const al = [P.x + ox, oy, P.z + oz]; return [pos(al, yaw, d, dy), al, fov]; };
// a voz: o ponto de pouso sobre a ARCA e o ponto AO LADO do catre de Samuel (à esquerda dele, do lado da cabeceira: a coluna nunca passa sobre a cabeça)
const VOZ_ARCA = V3(ARCA.x, 0.92, ARCA.z), VOZ_PERTO = V3(CAMA_S.x + 0.8, 0.045, CAMA_S.z - 1.0);
// a coluna que pulsa em cada chamado (o nome dito: ~0,6 s mais forte), sempre ALONGADA
const pulsoV = (t, ts) => ts.reduce((a, c) => Math.max(a, Math.exp(-(((t - c - 0.25) / 0.35) ** 2))), 0);
// a pessoa k em x, z cabe INTEIRA na largura do quadro (os ±0,47 m que o audit.mjs mede, com 2% de folga)?
const dentroX = (k, x, z) => { const s = (cards[k] ? cards[k].m.scale.x : 1) * 0.47, a = proj(x - s, 1.0, z)[0], b = proj(x + s, 1.0, z)[0]; return Math.min(a, b) > -0.98 && Math.max(a, b) < 0.98; };
// a mão de k na ARGOLA da folha (o caminho da mão: do braço solto até a argola em linha reta, o cotovelo para baixo: regras 16/82/164)
function maoArgola(k, side, Wp, kk, solta = false) { const [u, v] = noDesenho(k, Wp), [u0, v0] = bracoPos(SOLTO_O, side).mao; if (solta) return gesto({ ...SOLTO_O, ...ikBaixo(side, u, v) }, kk); return { ...SOLTO_O, ...ikBaixo(side, lerp(u0, u, kk), lerp(v0, v, kk)) }; }   // a MÃO anda em linha reta no desenho, o cotovelo sempre baixo

let PHI_M = 1.2;   // [revisão 1] o quanto a folha da entrada fica aberta depois do 24 (rad)
