// ═════════ [129] posições, poses e efeitos (a mesma rua de Cesareia de 124: x = 1600, a PEDRA atrás, a muralha longa ao fundo) ═════════
// o GRUPO, da ESQUERDA para a DIREITA na tela (câmera em +z): JESUS (à frente do caminho: eles andam para −x, para Jerusalém, como em 124), PEDRO e d3 (o d4 de 124 não entra: D4 só serve de referência)
//   (em arco, profundidades alternadas: nunca fileira, regras 35/184; ~1,05 m entre os cartões: as cabeças desenhadas nunca se cobrem, regras 188/193/195)
const J0 = [RX + 1.5, -0.2], P0 = [RX + 2.45, 0.35], D3 = [RX + 3.45, -0.35], D4 = [RX + 4.5, 0.15];
const GRUPO = { jesus: J0, pedro: P0, d3: D3 };   // [129] TRÊS no quadro (Jesus, Pedro e um discípulo): os grupos de quatro só cabiam abaixo de 25% da altura (regra 7)
const SEED129 = { jesus: 1, pedro: 11, d3: 17, d4: 19, merc: 9 };
Object.assign(SEED, SEED129);
// "puxa ele de canto" (06): Pedro chega junto de Jesus (P1, ~0,8 m de lado: as cabeças desenhadas nunca se cobrem e a mão ainda alcança o braço; o toque com o cotovelo dobrado, regra 197) e os dois dão uns passos PARA A FRENTE (z+, longe do grupo):
//   Pedro na frente, Jesus 0,2 s depois (quem puxa vai primeiro: nunca lê como empurrão)
const P1 = [RX + 2.30, 0.0], PULL = [0.2, 0.5];   // o deslocamento do "canto" (m)
const J1 = [J0[0] + PULL[0], J0[1] + PULL[1]], P2 = [P1[0] + PULL[0], P1[1] + PULL[1]];
// "pra trás de mim" (10): Pedro RECUA (para trás e para o lado dele, longe de Jesus), de cabeça baixa
const P3 = [RX + 2.58, -0.75];   // (1,37 m de Jesus: 0,53 m mais longe que em P2; 0,87 m à esquerda de d3: as cabeças nunca se cobrem)
// "me segue" (13) e a parada (14): Jesus anda para −x e para em J2; os três vêm atrás e param em P4/D3b/D4b (a mesma roda, mais à esquerda)
const ANDA_J = 1.2, ANDA_S = 1.0;   // quanto Jesus e os discípulos andam até a parada (m)
const J2 = [J1[0] - ANDA_J, J1[1] - 0.1], P4 = [P3[0] - ANDA_S, P3[1] + 0.5], D3b = [D3[0] - ANDA_S, D3[1] + 0.05], D4b = [D4[0] - ANDA_S, D4[1] - 0.05];
const GRUPO2 = { jesus: J2, pedro: P4, d3: D3b };
// o MERCADOR da imagem (16, dentro da moldura dourada: regra 59): na frente da casa de barro (o fundo liso e quente da lembrança), longe de todo o resto
const MC9 = [HX + 1.3, 0.1];
// ——— poses (todas de base aprovada: ikBaixo/ikFora/ikRamo com o cotovelo BAIXO; palma PARA CIMA nas falas: regras 58/75) ———
const FALA_JD = { ...SOLTO_O, ...ikBaixo(1, 480, 515), concha: 'd' };     // a palma DIREITA para cima, para quem está à direita (a de 119/124 SUBIDA para a altura do peito:
//   a de 562 punha a mão em v 626, no quadril, e lia DAR DE OMBROS — a D1 pegou)
const FALA_JE = { ...SOLTO_O, ...ikBaixo(-1, 120, 562), concha: 'e' };    // a palma ESQUERDA para cima, para quem está à esquerda (de 119/124)
// [124 revisão v125 2/3] os braços que DOBRAM PELO COTOVELO: o braço de cima fica como o SOLTO (cotovelo baixo, colado) e só o antebraço sobe (nada de "<": C1)
const dobra = (sd, v) => { const ey = 455 + Math.cos(0.3) * 120, dy = v - ey, dx = Math.sqrt(Math.max(0, 120 * 120 - dy * dy)), a2 = Math.atan2(-sd * dx, dy);
  return sd < 0 ? { armL: 0.3, bendL: -0.3 - a2 } : { armR: 0.3, bendR: a2 - 0.3 }; };
const arco = (A, B, k) => { k = clamp(k); const o = { ...(k > 0.5 ? B : A) }; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n], B[n], k); return o; };   // gira os ângulos (não a mão em reta)
// [129 revisão 2 · regra 3, o "não" APROVADO de 124 (NAO_L/naoL)] a PALMA do "não" à frente do peito: o antebraço direito atravessa o corpo (mão em v 575,
//   a palma de pé, bem abaixo da barba, o cotovelo baixo e junto do corpo); sobe por arco (os ângulos, regra 82) e a palma ABRE em rampa (nada de limiar)
const NAO_L = { ...SOLTO_O, ...dobra(1, 575) };
const naoL = k => ({ ...arco(SOLTO_O, NAO_L, k), ...(k > 0.55 ? { palmas: 'd', palmasK: sm((k - 0.55) / 0.45) } : {}) });
//   Jesus (cabelo LONGO dos lados do rosto): a mesma pose com a mão 7 px mais baixa (v 582, ainda fora da faixa do quadril v 585–700): a palma a ≥ 3% do cabelo no aberto do 10 (regra 199)
const NAO_LJ = { ...SOLTO_O, ...dobra(1, 582) };
const naoLJ = k => ({ ...arco(SOLTO_O, NAO_LJ, k), ...(k > 0.55 ? { palmas: 'd', palmasK: sm((k - 0.55) / 0.45) } : {}) });
// o "VEM" de Jesus ("se quiser vir comigo"): a palma ESQUERDA para cima chamando para si (CHAMA/vem de 087/105, o ramo fixo do cotovelo: regra 48)
// as MOEDAS na palma do mercador (MOEDAS_D de 107: a mão direita estendida à frente do peito, palma para cima) e a mão que DESCE vazia
const MOEDAS_M = { ...SOLTO_O, ...ikRamo(1, 470, 548, -1), concha: 'd' };
// o andar: a amplitude da passada nasce e morre com 'anda' (sin(walk) = anda·sin(fase): as pernas se juntam, nada de parar no meio do passo: regra 2)
const andaK = (t, ph, anda) => anda > 0.001 ? { walk: Math.asin(clamp(anda * Math.sin(t * 9 + ph), -1, 1)), bob: -Math.abs(Math.sin(t * 9 + ph)) * 0.012 * anda } : {};
// o quanto alguém andou (m) entre t0 e t1, com a velocidade v: começa a 0,55 m/s e chega a v em 0,3 s; nos últimos 0,4 s freia até 0,55 m/s e PARA em t1
//   (a passada é sempre ≥ 0,5 m/s enquanto as pernas se mexem: regra 053/10). andouK = a amplitude das pernas (0 parado, 1 andando)
function andou(t, t0, t1, v) { if (t <= t0) return 0; const T = Math.min(t, t1) - t0, D = t1 - t0, n = 48; let s = 0;
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n * T, up = 0.55 + (v - 0.55) * clamp(u / 0.3), dn = 0.55 + (v - 0.55) * clamp((D - u) / 0.4); s += Math.min(up, dn) * T / n; } return s; }
const andouK = (t, t0, t1) => t <= t0 || t >= t1 ? 0 : ease(t, t0, t0 + 0.25) * (1 - ease(t, t1 - 0.36, t1));
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;   // (de 110: a AUDIT V1 do ajoelhado)
// estado das regras próprias [129] (zerado a cada quadro no render)
let _naoConta = null, _luzPai = null, _serioJ = null, _metafora = false, _moedas = null, _anda = null, _maoBraco = null, _recua = null, _segue = null;
let _clamor = null, _silencio = null, _despacha = null, _ajoelha = null, _curada = null, _fe = null;   // (estado de 110: zerado no render; só o _ajoelha ainda é auditado)
// ——— as MOEDAS que o mercador LARGA (16): as 3 moedas 3D de 107 (ouro com contorno), na mesma forma e tamanho das desenhadas na palma (regra 43): no instante em que a
//     mão vira, o desenho some e as 3D nascem nos MESMOS lugares; caem pela gravidade, girando, e saem do quadro por baixo (regra 119: o destino do conteúdo à vista) ———
const T_LARGA = 44.30;   // "perder" (44,24–44,60): a mão vira e as moedas escorregam
// a velocidade de cruzeiro que leva o andou() a cobrir D metros em T segundos (andou é LINEAR em v: duas amostras bastam)
const vPara = (D, T) => { const a = andou(T, 0, T, 0.55), b = andou(T, 0, T, 1.55); return 0.55 + (D - a) / (b - a); };
// o caminho de A a B (mundo, [x, z]) entre t0 e t1 no perfil do andou() (sempre ≥ 0,5 m/s com as pernas mexendo): { p: [x, z], k: amplitude da passada }
function passa(t, t0, t1, A, B) { const D = Math.hypot(B[0] - A[0], B[1] - A[1]); if (D < 1e-6) return { p: A, k: 0 }; const s = andou(t, t0, t1, vPara(D, t1 - t0)) / D;
  return { p: [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s], k: andouK(t, t0, t1) }; }
// o "VEM" com a mão DIREITA (o CHAMA de 087 espelhado: a palma para cima, à altura do peito, balançando para si; o cotovelo baixo, o ramo fixo do ikBaixo)
const VEM_D = t => ({ ...SOLTO_O, ...ikBaixo(1, 505 - 22 * Math.max(0, Math.sin(t * 7)), 525), concha: 'd' });
const vemD = (t, k) => k >= 1 ? VEM_D(t) : { ...arco(SOLTO_O, { ...SOLTO_O, armR: VEM_D(t).armR, bendR: VEM_D(t).bendR }, k), ...(k > 0.85 ? { concha: 'd' } : {}) };   // (pelos ângulos: a reta da mão fazia o cotovelo passar por dentro, C1)

// ——— [129] ONDE cada um está a cada instante (UMA linha do tempo para todos os planos: ninguém pula de lugar entre um plano e outro) ———
//   a chegada (01/02): todos andam para −x a 0,85 m/s desde antes do vídeo e PARAM no seu lugar do GRUPO (t1 de cada um: paradas diferentes, nada de fileira)
const CHEGA = { jesus: [-1.0, 3.00, 0.85], pedro: [-1.0, 3.10, 0.85], d3: [-1.0, 3.20, 0.85] }, FASE = { jesus: 0, pedro: 1.3, d3: 2.1, d4: 0.7 };
//   o fim (21): a partir de IN cada um volta a ANDAR para −x a 0,6 m/s (Jesus primeiro, os três atrás, um a um)
const SAI_IN = { jesus: 54.35, pedro: 54.6, d3: 54.85 }, SAI_V = 0.6, SAI_FIM = 70;
const _parado = p => ({ p, k: 0 });
function ONDE(k, tt) {
  const G = { jesus: J0, pedro: P0, d3: D3, d4: D4 }[k], G2 = GRUPO2[k], [a, b, v] = CHEGA[k];
  if (tt < b) { const f = andou(b, a, b, v) - andou(tt, a, b, v); return { p: [G[0] + f, G[1]], k: andouK(tt, a, b) }; }
  if (tt >= SAI_IN[k]) { const d = andou(tt, SAI_IN[k], SAI_FIM, SAI_V); return { p: [G2[0] - d, G2[1]], k: ease(tt, SAI_IN[k], SAI_IN[k] + 0.25) }; }
  if (k === 'jesus') { if (tt < 14.62) return _parado(J0); if (tt < 15.60) return passa(tt, 14.62, 15.60, J0, J1); if (tt < 33.45) return _parado(J1);
    if (tt < 35.45) return passa(tt, 33.45, 35.45, J1, J2); return _parado(J2); }
  if (k === 'pedro') { if (tt < 13.62) return _parado(P0); if (tt < 14.18) return passa(tt, 13.62, 14.18, P0, P1); if (tt < 14.42) return _parado(P1);
    if (tt < 15.40) return passa(tt, 14.42, 15.40, P1, P2); if (tt < 23.70) return _parado(P2); if (tt < 24.55) return passa(tt, 23.70, 24.55, P2, P3);
    if (tt < 34.50) return _parado(P3); if (tt < 35.80) return passa(tt, 34.50, 35.80, P3, P4); return _parado(P4); }
  if (tt < 34.70) return _parado(D3); if (tt < 35.98) return passa(tt, 34.70, 35.98, D3, D3b); return _parado(D3b); }
const ONDEp = (k, tt) => ONDE(k, tt).p;
const ando = (k, t) => andaK(t, FASE[k], ONDE(k, t).k);
