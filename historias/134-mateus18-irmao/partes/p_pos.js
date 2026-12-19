// ═════════ [134] posições, poses e efeitos. Dois lugares do MESMO mundo de 129 (regra 191: nenhum cenário novo):
//   · a CENA REAL (Jesus e os discípulos): a rua de Cesareia de 124/129 (a muralha longa ao fundo), mas MAIS À DIREITA (RX + 4,6 … 8,4): a pedra de 129 fica fora dos
//     quadros (a encenação de 129 — o grupo diante da pedra — não se repete)
//   · o EXEMPLO que Jesus dá (dentro da MOLDURA dourada, regra 59): a frente da casa de barro (HX), no dourado da lembrança (lembraQ, como o mercador de 129) ═════════
// ——— a CENA REAL: da ESQUERDA para a DIREITA na tela (câmera em +z): d3, JESUS, PEDRO e d4 (em arco, profundidades alternadas: nunca fileira, regras 35/184;
//     ≥ 1,05 m entre os cartões vizinhos: as cabeças desenhadas nunca se cobrem, regras 188/193/195) ———
const GX = RX + 11.0;   // o centro do grupo: 11 m à direita do trecho de 129 (a oliveira de HX + 14 fica fora dos quadros; a pedra também)
const D3_0 = [GX - 1.0, 0.35], J0 = [GX, -0.30], P0 = [GX + 1.0, 0.35], D4_0 = [GX + 1.85, -0.30];   // (1,0 m de Jesus: os dois vizinhos ficam FORA do cone da luz, regra 80)
const GRUPO = { d3: D3_0, jesus: J0, pedro: P0, d4: D4_0 };
// "reunidos no meu nome" (21): os três FECHAM a roda em volta de Jesus: d3 e Pedro dão um passo para dentro, para a frente dele, e d4 vem para trás, à direita; Jesus
//   fica NO MEIO, um pouco atrás dos dois da frente (o arco: os pés em profundidades diferentes, nunca fileira de foto; ninguém atrás de ninguém: com a câmera alta, a mão de
//   quem está atrás cairia na cabeça de quem está na frente)
// [revisão v135] "eu tô no meio": JESUS vem para a FRENTE e para no MEIO (JR); d3 (parado) e Pedro (um passo para dentro) ficam ATRÁS dele, um de cada lado: o arco
//   aberto para a câmera com Jesus no centro (com ele a ≥ 40% da altura, três lado a lado não cabem no 9:16; atrás, os dois ficam menores e mais perto do meio)
const JR = [GX, 2.60], D3_F = D3_0, P_F = P0, D4_F = D4_0;
const SEED134 = { jesus: 1, pedro: 11, d3: 17, d4: 19, homem: 5, a3: 61, anc1: 10, d5: 21, anc2: 12, a1: 53, vend: 7 };
Object.assign(SEED, SEED134);
// (nomes de 129 que a auditoria herdada ainda cita: o R1 do recuo e o T1 da moldura; sem uso nesta história)
const J1 = J0, J2 = J0, P1 = P0, P2 = P0, P3 = P0, P4 = P0, D3 = D3_0, D3b = D3_0, D4 = D4_0, D4b = D4_0, MC9 = [HX + 1.3, 0.1];
// ——— o EXEMPLO (dentro da moldura), na frente da casa de barro (a frente dela em z = −1,5; a porta em HX − 2,3) ———
//   A (04–07): o HOMEM (o ofendido) longe, triste; a3 (o irmão que errou) mais à direita; o homem VAI até ele (05) e para a ~0,8 m (o toque no ombro cabe com o cotovelo
//   dobrado, regra 197)
const HA0 = [HX + 0.2, 0.10], HA1 = [HX + 1.25, 0.05], A3A = [HX + 2.05, 0.55];   // (entre a porta, HX − 2,95…−1,65, e a quina da casa, HX + 3,9)
//   B (09–12): "pega mais uma ou duas pessoas": o homem volta com as DUAS testemunhas (anc1 e d5), os três do MESMO lado (à esquerda de a3: nada de cerco)
const A3B = [A3A[0] + 0.3, 0.10], HB1 = [HA1[0] + 0.25, 0.50], T1B = [HX + 0.62, 0.0], T2B = [HX - 0.18, 0.45], ENTRA = [0.30, 0.25];   // (o exemplo B, 0,3 m à direita do A: a porta longe de d5)   // (chegam andando na diagonal, de trás para a frente)
//   C (12–14): a COMUNIDADE (quatro, lado a lado em ZIGUE-ZAGUE: as cabeças em profundidades diferentes, nunca fileira de foto) diante da casa, olhando para a3,
//   que está FORA do quadro, à direita, já além da quina da casa (anc2, o da ponta, o CHAMA com a palma para cima); em "considera" (13) a3 SE AFASTA sozinho, para
//   a direita e para a frente, para o descampado (ninguém o empurra nem o toca; a comunidade fica fora do quadro dele)
const CC = [HX + 0.8, -0.05];   // (a porta acaba em HX − 1,65 e a quina em HX + 3,9: nenhuma aresta atrás das cabeças)
// [revisão v135] a comunidade MAIOR (cinco, regra 113: a escalada 1 → 3 → igreja se vê), em ARCO aberto voltado para a3 (duas profundidades alternadas: as cabeças de trás
//   entre as da frente, nunca fileira), a3 DENTRO do quadro, à direita e mais perto da câmera
const COMUN = { anc1: [CC[0] - 1.0, CC[1] + 0.55], d5: [CC[0], CC[1] + 0.75], homem: [CC[0] + 1.0, CC[1] + 0.95],
  anc2: [CC[0] - 0.62, CC[1] - 1.1], vend: [CC[0] + 0.5, CC[1] - 1.05] };   // (cinco: os três NOMEADOS na frente, o homem na ponta, mais perto de a3; dois atrás, nos VÃOS)   // (seis: os três NOMEADOS na frente, o homem na ponta, mais perto de a3; três atrás, nos VÃOS)
const COMUN_F = ['anc1', 'd5', 'homem'];   // (a fileira da frente, no _foco; a de trás é figuração)   // (cinco: três na frente, a ponta da direita mais perto de a3; dois atrás, ENTRE eles)   // (cinco: as pontas vêm para a frente, o arco abre para a3)
const A3C = [CC[0] + 2.35, CC[1] + 0.95], A3D = [A3C[0] + 1.25, A3C[1] + 0.95];   // a3, à direita da comunidade, e onde ele para, sozinho, depois de se afastar (1,57 m)
const T_SAI = [31.12, 33.05];   // "considera como gentio e publicano": ele anda de 31,12 a 33,05 (1,57 m: ~0,9 m/s no meio)
// ——— poses (todas de base aprovada: ikBaixo/ikFora/ikRamo com o cotovelo BAIXO; palma PARA CIMA nas falas: regras 58/75) ———
const FALA_JD = { ...SOLTO_O, ...ikBaixo(1, 480, 515), concha: 'd' };     // a palma DIREITA para cima, para quem está à direita (de 129: à altura do peito, D1)
const FALA_H = { ...SOLTO_O, ...ikBaixo(1, 428, 528), concha: 'd' };      // [134] a do HOMEM, mais curta (a3 está a 0,85 m: a mão nunca encosta nele)
const FALA_JE = { ...SOLTO_O, ...ikBaixo(-1, 120, 515), concha: 'e' };    // a palma ESQUERDA para cima, para quem está à esquerda (a de 129 espelhada, também no peito)
const dobra = (sd, v) => { const ey = 455 + Math.cos(0.3) * 120, dy = v - ey, dx = Math.sqrt(Math.max(0, 120 * 120 - dy * dy)), a2 = Math.atan2(-sd * dx, dy);
  return sd < 0 ? { armL: 0.3, bendL: -0.3 - a2 } : { armR: 0.3, bendR: a2 - 0.3 }; };
const arco = (A, B, k) => { k = clamp(k); const o = { ...(k > 0.5 ? B : A) }; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n], B[n], k); return o; };   // gira os ângulos (não a mão em reta)
// [134] LIGAR / DESLIGAR: o braço DIREITO de Jesus aponta para BAIXO ("na terra": o braço RETO, 38° para fora da vertical, o dedo no rumo do braço, a mão em
//   (534, 644): longe do quadril (|u − 300| ≥ 200 e o cotovelo na reta ombro→mão: nada de "mão na cintura", Q), abaixo do cinto (W12), sem dobra (C1); com 17° lia como
//   braço caído, revisão no olho) e para o CÉU (APONTA_CEU de 107: o braço na diagonal, para fora, longe da cabeça, regras 173/183; nada de braço em T nem W: o outro
//   braço fica solto). A passagem gira os ÂNGULOS (arco, como o "vem" de 129: a mão nunca entra por dentro do corpo) em 0,45 s
const AP_TH = 38 * Math.PI / 180, AP_CHAO = { ...SOLTO_O, ...ikRamo(1, 386 + 240 * Math.sin(AP_TH), 455 + 240 * Math.cos(AP_TH), 1), dedo: true };
const AP_CEU = { ...SOLTO_O, ...ikFora(1, 565, 305), dedo: true };   // (o APONTA_CEU de 107 com a mão 20 px mais longe da cabeça: a cabeleira de Jesus é larga, regra 183)
//   o estado do braço a cada instante: lista de [t0, t1, de, para] (a passagem dura t1 − t0); antes do 1º, SOLTO
//   SOLTO ↔ CHÃO (o braço que desce para "terra"): o braço RETO varre o ângulo (do solto aos 38°), sem dobrar: nunca passa pela "mão no quadril" (Q: o cotovelo para fora
//   do ombro E da mão), que o arco dos ângulos atravessava (auditoria, 37,87)
const apTh = P => { const m = bracoPos(P, 1).mao; return Math.atan2(m[0] - 386, m[1] - 455); }, AP_TH_SOLTO = apTh(SOLTO_O);
const apReto = th => ({ ...SOLTO_O, ...ikRamo(1, 386 + 240 * Math.sin(th), 455 + 240 * Math.cos(th), 1) });   // (240: o braço RETO, o cotovelo na reta ombro→mão)
function apontaJ(t, passos) { let P = SOLTO_O; for (const [a, b, A, Bp] of passos) { if (t < a) break; const k = ease(t, a, b);
  if (k >= 1) { P = Bp; continue; } const dedo = k > 0.15 && (A.dedo || Bp.dedo);
  if ((A === SOLTO_O || A === AP_CHAO) && (Bp === SOLTO_O || Bp === AP_CHAO)) P = { ...apReto(lerp(A === SOLTO_O ? AP_TH_SOLTO : AP_TH, Bp === SOLTO_O ? AP_TH_SOLTO : AP_TH, k)), dedo };
  else if ((A === AP_CEU || A === AP_CHAO) && (Bp === AP_CEU || Bp === AP_CHAO)) P = { ...reta(A, Bp, k), dedo };   // CÉU ↔ CHÃO: a mão por RETA, rente ao lado do corpo (o arco a jogava para fora, no braço de Pedro: C4)
  else P = { ...arco(A, Bp, k), dedo }; } return P; }
// o andar: a amplitude da passada nasce e morre com 'anda' (sin(walk) = anda·sin(fase): as pernas se juntam, nada de parar no meio do passo: regra 2)
const andaK = (t, ph, anda) => anda > 0.001 ? { walk: Math.asin(clamp(anda * Math.sin(t * 9 + ph), -1, 1)), bob: -Math.abs(Math.sin(t * 9 + ph)) * 0.012 * anda } : {};
// o quanto alguém andou (m) entre t0 e t1, com a velocidade v: começa a 0,55 m/s e chega a v em 0,3 s; nos últimos 0,4 s freia até 0,55 m/s e PARA em t1 (≥ 0,5 m/s com as pernas mexendo)
function andou(t, t0, t1, v) { if (t <= t0) return 0; const T = Math.min(t, t1) - t0, D = t1 - t0, n = 48; let s = 0;
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n * T, up = 0.55 + (v - 0.55) * clamp(u / 0.3), dn = 0.55 + (v - 0.55) * clamp((D - u) / 0.4); s += Math.min(up, dn) * T / n; } return s; }
const andouK = (t, t0, t1) => t <= t0 || t >= t1 ? 0 : ease(t, t0, t0 + 0.25) * (1 - ease(t, t1 - 0.36, t1));
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;   // (de 110: a AUDIT V1 do ajoelhado)
const vPara = (D, T) => { const a = andou(T, 0, T, 0.55), b = andou(T, 0, T, 1.55); return 0.55 + (D - a) / (b - a); };
function passa(t, t0, t1, A, B) { const D = Math.hypot(B[0] - A[0], B[1] - A[1]); if (D < 1e-6) return { p: A, k: 0 }; const s = andou(t, t0, t1, vPara(D, t1 - t0)) / D;
  return { p: [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s], k: andouK(t, t0, t1) }; }
// estado das regras próprias (zerado a cada quadro no render): [129] + [134]
let _naoConta = null, _luzPai = null, _serioJ = null, _metafora = false, _moedas = null, _anda = null, _maoBraco = null, _recua = null, _segue = null;
let _clamor = null, _silencio = null, _despacha = null, _ajoelha = null, _curada = null, _fe = null;   // (estado de 110: zerado no render; só o _ajoelha ainda é auditado)
let _maoOmbro = null, _testemunhas = null, _afasta = null, _luzDois = null, _aponta134 = null, _meioJ = null;
const T_LARGA = 99, MOEDAS_M = SOLTO_O;   // (as moedas de 129 não existem aqui)
// ——— ONDE cada um está a cada instante (UMA linha do tempo por lugar: ninguém pula de lugar dentro de uma sequência) ———
const FASE = { jesus: 0, pedro: 1.3, d3: 2.1, d4: 0.7, homem: 0.4, a3: 1.7, anc1: 2.6, d5: 0.9, anc2: 1.1, a1: 2.9, vend: 0.2 };
const _parado = p => ({ p, k: 0 });
//   a cena REAL: todos parados até "reunidos" (24): d3, Pedro e d4 vão para o arco em volta de Jesus (50,35–51,45; d4 dá a volta por trás de Pedro)
const REUNE = { d4: [99, 99], d3: [99, 99], pedro: [99, 99], jesus: [50.30, 52.80] };   // [revisão v135] Jesus 2,9 m em 2,5 s, para a frente, entre d3 e Pedro   // (passos curtos: d4 0,65 m em 0,9 s; d3 0,22 m e Pedro 0,21 m em 0,38 s: ≥ 0,55 m/s)
function ONDE(k, tt) {
  const A = { d3: D3_0, pedro: P0, d4: D4_0, jesus: J0 }[k], B = { d3: D3_F, pedro: P_F, d4: D4_F, jesus: JR }[k];
  if (!A) return _parado([0, -900]);
  const [r0, r1] = REUNE[k]; if (tt < r0) return _parado(A); if (tt >= r1) return _parado(B);
  return passa(tt, r0, r1, A, B); }
const ONDEp = (k, tt) => ONDE(k, tt).p;
const ando = (k, t) => andaK(t, FASE[k], ONDE(k, t).k);
//   o EXEMPLO, por sequência: A (04–07: 7,35–16,48), B (09–12: 17,62–25,94), C (14–16: 27,96–35,00)
const ANDA_H = [9.62, 10.80];   // "vai lá" (9,40): o homem anda até a3 (1,13 m em 1,18 s)
function ONDE_M(k, tt) {
  if (tt < 17.0) { if (k === 'homem') return tt < ANDA_H[0] ? _parado(HA0) : passa(tt, ANDA_H[0], ANDA_H[1], HA0, HA1); if (k === 'a3') return _parado(A3A); }
  else if (tt < 26.5) { const e = (P, t0, t1) => passa(tt, t0, t1, [P[0] - ENTRA[0], P[1] - ENTRA[1]], P);
    if (k === 'a3') return _parado(A3B); if (tt < 18.66) { if (k === 'homem') return _parado(HB1); }
    else { if (k === 'homem') return _parado(HB1); if (k === 'anc1') return passa(tt, T8_A[0], T8_A[1], T1S, T1B); if (k === 'd5') return passa(tt, T8_D[0], T8_D[1], T2S, T2B); } }   // [revisão v135] as duas vêm quando o homem CHAMA
  else { if (COMUN[k]) return _parado(COMUN[k]); if (k === 'a3') return tt < T_SAI[0] ? _parado(A3C) : passa(tt, T_SAI[0], T_SAI[1], A3C, A3D); }
  return _parado([0, -900]); }
const ONDEm = (k, tt) => ONDE_M(k, tt).p;
const andoM = (k, t) => andaK(t, FASE[k], ONDE_M(k, t).k);
// ——— a MÃO NO OMBRO (06), medida no DESENHO (regras 154/188/197): o alvo fica a 17 px da QUINA do ombro desenhado (OMBRO_DES de 085: [222|378, 478], a checagem
//     T1 herdada mede a mão contra ela, ≤ 3% da largura), um pouco abaixo (v 494: no ombro, nunca no pescoço); a mão chega por RETA no ramo baixo do cotovelo
//     (maoNoB de 124/129: o cotovelo dobrado, nunca esticado) ———
const OMBRO_ALVO = sd => [sd < 0 ? 214 : 386, 484];   // o ombro do lado sd (−1 esquerdo, +1 direito) do desenho
// o "VEM" com a mão DIREITA (o CHAMA de 087 espelhado, de 129: a palma para cima, à altura do peito, balançando para si; o cotovelo baixo, o ramo fixo do ikBaixo)
const VEM_D = t => ({ ...SOLTO_O, ...ikBaixo(1, 505 - 22 * Math.max(0, Math.sin(t * 7)), 525), concha: 'd' });
const vemD = (t, k) => k >= 1 ? VEM_D(t) : { ...arco(SOLTO_O, { ...SOLTO_O, armR: VEM_D(t).armR, bendR: VEM_D(t).bendR }, k), ...(k > 0.85 ? { concha: 'd' } : {}) };

const LUZ2_LIM = 0.70;   // [134] o fator do caso luzDoisLimite (testes.sh): o halo da L3 fica logo abaixo de 40
const LUZ2_V = 540, LUZ2_H = 2.0;   // [134] o centro (v) e a altura (×escala) do contraluz dos DOIS (20): acima do chão
// [134 · revisão v135] o CONTRALUZ ALTO (para a luz do Pai, 16/17, e a dos dois, 20): o brilho da base subido para o peito (v LUZ2_V) e mais curto (LUZ2_H): apaga-se
//   antes do chão (a peça da base, centrada na cintura e alta 3,0·s, passava do chão e o chão a cortava numa linha nos pés: E4, regra 140)
function contraluzAlto(k, o) { if (o <= 0.01) return; const P = atras(poseCartao(k, 300, LUZ2_V), 0.35), sc = cards[k].m.scale.x;
  glowT('p', P.x, P.y, P.z, 1.9 * sc, 0.32 * o, LUZ2_H * sc); glowT('p', P.x, P.y + 0.1, P.z, 2.6 * sc, 0.18 * o, (LUZ2_H + 0.4) * sc); }
const POCA_Y = 0.18, BORDA_TESTE = 0.42;   // (a poça de 0,35 de altura com a base no chão; o fator do caso bordaLuz: o contraluz da base)
const RN_C0 = [0, 9.8, 2.4], RN_C1 = [0, 10.4, 2.3], RN_C2 = [0, 3.8, 1.25], RN_C3 = [0, 3.7, 1.2], RN_FOV = 54;   // [revisão v135] 21 (aberto, 3/4 alto) e 22 (Jesus ≥ 40%): yaw, distância, altura   // [revisão v135] o 21 contínuo: o alvo e a câmera (yaw, distância, altura) no início, em 'meio' e no fim
const ARESTA_YAW = -8;   // [revisão v135 r2] o yaw da câmera do 13 SÓ no caso arestaTorre (a câmera de antes, onde as torres caem atrás da cabeça)
const ERGUE_PEDE = 1.3;   // [revisão v135 r2] quanto o rosto sobe no "pedirem" (20): os traços 34 px acima (1,0 = 26 px); as pupilas ficam no centro
const ORA_B = { ...ikRamo(-1, 288, 550, -1), ...ikRamo(1, 312, 550, 1), ora: true };   // [revisão v135] as mãos postas do 20, mais baixas que a ORA (v 505 encostava na barba de Pedro): no peito, acima do cinto (610)
// [revisão v135] o 08: as duas TESTEMUNHAS começam PARADAS, à esquerda, longe do homem (T1S/T2S); em "pega" (19,04) ele as CHAMA (a mão esquerda, o "vem"
//   espelhado de 129) e elas vêm até o lado dele (T1B/T2B), do MESMO lado de a3 (à direita), sem cerco
const T1S = [HX + 0.15, -0.05], T2S = [HX - 0.60, 0.30], T8_A = [19.50, 20.40], T8_D = [19.60, 20.45];
const VEM_E = t => ({ ...SOLTO_O, ...ikBaixo(-1, 95 + 22 * Math.max(0, Math.sin(t * 7)), 525), concha: 'e' });
const vemE = (t, k) => k >= 1 ? VEM_E(t) : { ...arco(SOLTO_O, { ...SOLTO_O, armL: VEM_E(t).armL, bendL: VEM_E(t).bendL }, k), ...(k > 0.85 ? { concha: 'e' } : {}) };
const C8 = { a0: [HX + 0.45, 1.0, 0.25], a1: [HX + 0.68, 1.0, 0.25], p0: [1, 8.85, 0.5], p1: [0, 8.7, 0.5] };   // a câmera do 08: do grupo que se forma (frontal) para 3/4 com a3
const C03 = [28, 7.2], C06 = 6.1, C05 = 8.1;   // [revisão v135] o 03 (yaw, distância) e o 06 (distância)
const C12 = { a: [CC[0] - 0.01, CC[1] + 0.1], p0: [2, 7.3, 5.5], p1: [2, 7.25, 5.45] }, C12B = [12, 6.9];   // [revisão v135] a câmera do 12: 3/4 pela direita (a3 mais perto, o arco ao fundo)
const C13 = -42;   // [revisão v135] o yaw do 13 (com −8, a quina da casa caía atrás da cabeça de a3, que agora sai de mais perto dela)
const MEIO_TESTE = 1.08;   // [revisão v135] o fator da distância no caso meioPequeno (Jesus logo abaixo de 40%)
