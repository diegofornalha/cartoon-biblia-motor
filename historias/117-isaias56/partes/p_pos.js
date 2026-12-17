// ═════════ [110] posições, poses e efeitos (a rua de Tiro e Sidom em x = 1600 e o quarto em x = −900) ═════════
const CP = [HX + 0.45, -0.9];          // a CANANEIA ao lado da porta de casa (a porta à esquerda dela, nunca atrás da cabeça: regra 109)
const QM = [TX + 1.05, 1.05];                  // a mãe EM PÉ no quarto, ao lado do catre (nunca sentada: regra 196)
const J = [RX + 0.6, 0.05], K = [RX - 0.1, 0.5];   // JESUS parado na rua e a CANANEIA ajoelhada diante dele (à esquerda, um pouco à frente)
const D1 = [RX + 1.55, -0.45], D4 = [RX + 2.45, -0.5];   // os dois DISCÍPULOS atrás de Jesus, à direita
const FIL = [HX + 0.1, -0.75], MAE = [HX + 0.8, -0.85];   // no fim: a FILHA (de pé, curada) e a mãe na porta de casa
const ajo = a => ({ ajoelhado: a, solas: 'e' });   // [110 revisão] os dois pés atrás, à ESQUERDA da tela (ela olha para Jesus, à direita)   // [106 · regras 53/57] ajoelhada sempre com as SOLAS à mostra (o marcador)
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
// mãos postas BAIXAS (v 540): longe do cabelo comprido e do véu (regra 199 vale para o cabelo desenhado também)
const ORA_B = { ...ikBaixo(-1, 292, 650), ...ikBaixo(1, 308, 650), ora: true };   // [revisão v111 · regra 197] mãos JUNTAS e BAIXAS na frente: os braços descem em V dos ombros (cotovelos junto do corpo, antebraços em diagonal para dentro e para baixo), nunca uma faixa horizontal sobre a barriga (braço cruzado); longe do véu e da cabeça (regra 199) mesmo com a câmera alta
const FALA_JE = { ...SOLTO_O, ...ikBaixo(-1, 120, 562), concha: 'e' };
const FALA_JE9 = { ...SOLTO_O, ...ikBaixo(-1, 158, 572), concha: 'e' };   // [revisão v111 2 · C4] no 09 a palma do d1 mais junto do corpo (longe do braço de Jesus, ≥ 8%)
const FALA_JD = { ...SOLTO_O, ...ikBaixo(1, 480, 562), concha: 'd' };   // [revisão v111] a palma DIREITA para cima, para quem está à direita (os discípulos)   // a palma ESQUERDA para cima, perto do corpo, para quem está à esquerda (a cananeia)
const ALCANCA_E = { ...SOLTO_O, ...ikBaixo(1, 470, 548) };   // a mão direita estendida para a frente (vai atrás de Jesus, à direita), o cotovelo baixo
const ROGA_A = { ...ikBaixo(-1, 122, 580), ...ikBaixo(1, 478, 580), concha: true };   // o braço de cima RETO para baixo, o antebraço para fora, palma para cima (súplica)   // (abaixo do PERGUNTA_A: o cabelo comprido e o véu descem até o ombro: regra 199)
const ROGA = k => ({ ...reta(SOLTO_O, ROGA_A, k), ...(k > 0.5 ? { concha: true } : {}) });   // "tem compaixão": as mãos abertas, palmas para cima, à altura do peito (cada uma do seu lado: regra 85)
const SEED110 = { jesus: 1, cana: 23, filha: 29, d1: 13, d4: 19 };
Object.assign(SEED, SEED110);
// estado das regras próprias [110] (zerado a cada quadro no render)
let _clamor = null, _silencio = null, _despacha = null, _ajoelha = null, _metafora = false, _curada = null, _fe = null;
// [110 revisão 2] ORA_B ↔ ROGA_A sem cruzar os braços: o reta() reescolhe o ramo do cotovelo (ramoGesto) e, no ORA_B, punha o cotovelo para DENTRO (antebraços em X).
//   Aqui cada mão vai primeiro até o braço ESTICADO para baixo e para fora (onde os dois ramos coincidem) e só então sobe para a súplica, cada ramo o mesmo do ikBaixo.
const _ORG = { [-1]: [[292, 650], [214, 695], [122, 580], -1, 1], [1]: [[308, 650], [386, 695], [478, 580], 1, -1] };   // o ponto do meio: o braço esticado RETO para baixo (o cotovelo nunca sai para fora do ombro: regra 197)
const ORA_ROGA = k => { k = clamp(k); const o = {};
  for (const sd of [-1, 1]) { const [A, M, B, qA, qB] = _ORG[sd], f = k < 0.5 ? k / 0.5 : (k - 0.5) / 0.5, P = k < 0.5 ? A : M, Q = k < 0.5 ? M : B;
    Object.assign(o, ikRamo(sd, lerp(P[0], Q[0], f), lerp(P[1], Q[1], f), k < 0.5 ? qA : qB)); }
  return { ...o, ...(k < 0.12 ? { ora: true } : {}), ...(k > 0.6 ? { concha: true } : {}) }; };
// [110 revisão 2 · regra 197] JUNTAR as mãos (SOLTO_O → ORA_B) em linha reta, o cotovelo sempre do lado de FORA e abaixo (o mesmo ramo do ORA_B): o flexiona
//   dobrava primeiro só o antebraço e passava por "mãos na barriga com os cotovelos abertos"
const JUNTA = k => { k = clamp(k); const o = {};
  for (const sd of [-1, 1]) { const a = bracoPos(_angPad(SOLTO_O), sd).mao, b = sd < 0 ? [292, 650] : [308, 650];
    Object.assign(o, ikRamo(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k), sd)); }
  return { ...o, ...(k > 0.85 ? { ora: true } : {}) }; };
// ═════════ [115] posições, poses e efeitos (a rua em RX, a mesa em RM, o pasto da parábola em PX) ═════════
const JR = [RX + 0.6, 0.05];                                   // JESUS na rua
const PUB = { pub1: [RX - 0.2, 0.4], pub2: [RX - 1.0, 0.3], mul1: [RX - 1.8, 0.2] };   // os PUBLICANOS e a "gente julgada", diante dele (à esquerda)
let COCH = { far1: [RX + 3.3, -0.6], far2: [RX + 4.19, -0.98] }, C03 = [25, 5.9, 0.9];   // [revisão 1 · 9] o cochicho: os dois bem juntos
const FAR = { far1: [RX + 3.1, -0.55], far2: [RX + 3.95, -0.75], far3: [RX + 4.8, -0.6] };   // os FARISEUS e ESCRIBAS, de lado (à direita), olhando de longe
const RM = RX + 7.0;                                            // a MESA (outro trecho da rua)
const MESA_P = { jesus: [MESA_R.x, MESA_R.z - 0.75], pub1: [MESA_R.x - 0.82, MESA_R.z - 0.62], pub2: [MESA_R.x + 0.82, MESA_R.z - 0.62] };
// o PASTOR na parábola
const PR0 = [REB0.x + 0.9, REB0.z + 3.2];                      // no meio do pasto, diante do rebanho
const LED = V3(PEDRAS_C.x, 0, PEDRAS_C.z + 0.55), LED_H = 0.36;   // a LAJE baixa onde a ovelha perdida está (presa entre a pedra e o arbusto)
// [revisão 1 · 1–3] o pastor fica NA FRENTE da laje (a 0,47 m, na direção da câmera do 13): a ovelha está ATRÁS do cartão desde o começo e nunca atravessa o plano dele
const OV_RY = Math.atan2(-Math.sin(19 * Math.PI / 180), Math.cos(19 * Math.PI / 180));   // a ovelha de PERFIL para a câmera do 13 (yaw −19°), a cabeça para a direita
// [revisão 2 · 3] e um pouco à ESQUERDA dela na câmera do 13 (0,62 m): a ovelha fica AO LADO dele, à direita, à vista inteira (o PEGAR se lê: a mão encosta nela e ela sobe)
const PP = [LED.x - 0.47 * Math.sin(19 * Math.PI / 180) - 0.62 * Math.cos(19 * Math.PI / 180), LED.z + 0.47 * Math.cos(19 * Math.PI / 180) - 0.62 * Math.sin(19 * Math.PI / 180)];
const CASA_PP = [PX + 16.0, -0.47];         // diante da parede de casa (a porta mais à direita, fora do quadro)
const VIZ = { viz1: [PORTA_V[0] + 0.1, PORTA_V[1] + 0.9], viz2: [PORTA_V[0] + 0.95, PORTA_V[1] + 1.05], viz3: [PORTA_V[0] - 0.85, PORTA_V[1] + 1.2] };
const OV_S = 0.85;                                               // a escala da ovelha perdida em TODOS os planos (regra 157: o rebanho tem REB_S 0,62: 5%)
// [revisão 1 · 4] NOS OMBROS: o corpo ATRÁS do cartão, deslocado 40 para a direita, na altura dos ombros (v 470); a cabeça um pouco baixa e virada para a câmera
//   (o rosto legível, a ≥ 2% da cabeça do pastor); as pernas penduradas para BAIXO dos dois lados, fora do manto, com as mãos desenhadas POR CIMA
let OMB_Z = 0.42, OMB_V = 470, OMB_DU = 98, OMB_CAB = 0.5, OMB_VIRA = -0.6;
// a OVELHA NOS OMBROS de k: devolve os pontos onde as mãos seguram (o meio das pernas da frente F e de trás Tr)
function ovelhaOmbros(k, t) { const C = atras(poseCartao(k, 300 + OMB_DU, OMB_V), OMB_Z), Rr = camR(), ry = Math.atan2(-Rr.z, Rr.x);
  bicho(OVELHA_P, C.x, C.z, ry, t, { s: OV_S, y: C.y - 0.56 * OV_S, carrega: 1, cab: OMB_CAB, vira: OMB_VIRA, semPernas: true }); }
// as PATAS na frente do peito (uv do cartão): [o topo, atrás do ombro] → [a ponta]; o par da FRENTE sai do ombro direito e a mão ESQUERDA segura a ponta dele, o de TRÁS
//   sai do ombro esquerdo e a DIREITA o segura (cruzam em X no meio do peito, ≥ 100 px abaixo da barba); as mãos ficam do seu lado da linha do meio (regras 77/85)
const PATA_UV = { f: [[430, 494]], t: [[170, 494]] }, MAO_UV = { e: [284, 520], d: [316, 520] };   // [revisão 2 · 2] o topo de cada par (atrás do ombro) e as mãos no PEITO, v 515 (regra 133: 490–520)   // [revisão 1] as mãos JUNTAS na frente do peito, uma sobre a outra, segurando as patas cruzadas; os cotovelos baixos, junto do corpo (regras 82/197)
const MAOS_PATAS = { ...SOLTO_O, ...ikRamo(-1, ...MAO_UV.e, -1), ...ikRamo(1, ...MAO_UV.d, 1) };   // os cotovelos BAIXOS, junto do corpo (os mesmos ramos do 13)
// põe as patas e as mãos desenhadas por cima (DEPOIS do P_: o cartão já no lugar e com a luz do quadro). kp 0 = penduradas atrás do ombro, 1 = cruzadas na frente
// as MÃOS desenhadas por cima das patas: um disco da pele do cartão (×luz do quadro) com o contorno de tinta, no lugar exato da mão desenhada, logo à frente delas
function maosPorCima(k) { const c = cards[k], po = _pose[k];
  for (const [i, sd] of [[0, -1], [1, 1]]) { const [u, v] = bracoPos(po.arms, sd).mao, m = MAO3[i], e = 0.002 * c.m.scale.x; m.g.visible = true;
    m.g.position.copy(frente(poseCartao(k, u, v), 0.06)); m.g.renderOrder = 20; m.g.quaternion.copy(c.m.quaternion); m.tinta.scale.setScalar(23.5 * e); m.pele.scale.setScalar(14.5 * e);
    m.pele.material.color.set(ELENCO[k].pele).multiply(c.m.material.color); m.tinta.material.color.set(INK).multiply(c.m.material.color); m.g.updateMatrixWorld(true); } }
// [revisão 2 · 1] as patas na frente do peito (14–17), cada par na mão do seu lado (pataFinal); kp fica só por compatibilidade
function posPatas(k, kp = 1) { const po = _pose[k]; PATAS.visible = true;
  for (let i = 0; i < 4; i++) { const [uh, vh] = bracoPos(po.arms, i < 2 ? 1 : -1).mao; pataPoe(PATA[i], ...pataFinal(k, i, uh, vh)); }
  PATAS.updateMatrixWorld(true); po.patas = true; maosPorCima(k); _carrega = { k, patas: true }; }
// [revisão 2 · 1] no 13: as patas onde o pegaOvelha as pôs (penduradas = as pernas da ovelha; no kB, indo para as mãos); as mãos por cima só quando as patas vêm à frente
function posPatas13(k) { if (!_pernasP) return; const po = _pose[k]; PATAS.visible = true; _pernasP.P4.forEach(([A, B], i) => pataPoe(PATA[i], A, B)); PATAS.updateMatrixWorld(true);
  if (_kpPega > 0) { po.patas = true; maosPorCima(k); if (_kpPega >= 0.85) _carrega = { k, patas: true }; } }   // [revisão 2] O2 (as mãos nas patas desenhadas) quando elas chegam; antes vale P2 (na ovelha desenhada)
const SEED115 = { pastor: 7, far1: 11, far2: 17, far3: 5, pub1: 31, pub2: 37, mul1: 41, viz1: 43, viz2: 47, viz3: 53 };
Object.assign(SEED, SEED115);
// estado das regras próprias [115] (zerado a cada quadro no render)
let _parabola = false, _carrega = null, _semBronca = null, _cochicha = null, _semGraca = null, _arrepende = null, _festa = null, _ovProt = null, _pegaOv = null;
const CAJ = { ...SOLTO_O, ...ikFora(-1, 95, 640) };   // o pastor com o CAJADO na esquerda, longe do rosto (regra 132: de 092)
// [revisão 1 · 10] onde o cajado LARGADO fica no chão (o pé junto do pé esquerdo do pastor; deitado para trás e um pouco para a esquerda na câmera do 13)
const CAJ_PE = V3(PP[0] - 0.40 * Math.cos(26.5 * Math.PI / 180), 0.02, PP[1] + 0.40 * Math.sin(26.5 * Math.PI / 180)), CAJ_DIR = V3(-0.079, 0, -0.997).normalize(), CAJ_L = 1.37;
// o cajado desenhado no cartão k (o toon2 'p.cajado': de v 965 até 360 acima da mão esquerda) em pontas 3D [pé, topo]
function cajadoDoCartao(k) { const hl = bracoPos(_pose[k].arms, -1).mao; return [doCartao(k, hl[0] + 4, 965), doCartao(k, hl[0] - 4, hl[1] - 360)]; }
// LARGA o cajado: em t0 o desenhado some e o 3D aparece no MESMO lugar; cai (aceleração: ease-in) até o chão em t1 (pé e direção deslizam até CAJ_PE/CAJ_DIR)
function largaCajado(k, t, t0, t1) { if (t < t0) return; const [A0, B0] = cajadoDoCartao(k), f = clamp((t - t0) / (t1 - t0)), q = f * f, d0 = B0.clone().sub(A0).normalize();
  const A = A0.clone().lerp(CAJ_PE, q), d = d0.clone().lerp(CAJ_DIR, q).normalize(); cajado3(A, A.clone().addScaledVector(d, CAJ_L).setY(Math.max(0.02, A.y + d.y * CAJ_L))); }
const cajadoNoChao = () => cajado3(CAJ_PE, CAJ_PE.clone().addScaledVector(CAJ_DIR, CAJ_L));
// o cartão de k já no lugar DESTE quadro (antes do P_), para medir onde a ovelha fica e onde as mãos vão (nada do quadro anterior: regra 198)
function preCartao(k, x, z, pr = {}) { poe(k, x, z); _pose[k] = { aj: 0, sd: 0, lean: pr.lean || 0, bob: pr.bob || 0 }; }
// a ovelha nos OMBROS de k (em x, z, com a pose pr): devolve os braços com as mãos nas pernas dela
function ombros(k, x, z, pr, t) { preCartao(k, x, z, pr); ovelhaOmbros(k, t); _ovProt = 'ombros'; _kpPega = 1; return MAOS_PATAS; }
let _kpPega = 0;   // o quanto as patas já cruzaram na frente do peito NESTE quadro (posto por ombros/pegaOvelha, lido pelo posPatas do mesmo quadro)
// [revisão 1 · 1–3] PEGAR a ovelha (plano 13): ela está na laje ATRÁS do pastor, de perfil, com a anca saindo à esquerda do manto e o peito/cabeça à direita.
//   As mãos vão às duas PONTAS dela (29,80–29,95: a lã que aparece fora do manto, a mão desenhada por cima), ela SOBE atrás dele até os ombros (30,0–30,75), sem
//   nunca passar para a frente do cartão (nada sobre o rosto ou a barba), as pernas penduram (30,3–30,75) e as mãos levam as patas para a frente do peito (30,75–31,15)
const OV_LAJE = () => V3(LED.x, LED_H + 0.56 * OV_S, LED.z);
// [revisão 2 · 3] onde as mãos pegam a lã (locais): a DIREITA embaixo da barriga, do lado do peito (encosta em "pega", 30,00); a ESQUERDA na anca, quando ela chega ao ombro
const R_PT = V3(-0.05, 0.40, 0), A_PT = V3(-0.42, 0.46, 0);
// [revisão 2 · 1] as PERNAS da ovelha perdida no 13 são as PATAS desde o 1º quadro, cada uma no lugar EXATO da perna da ovelha() (o mesmo pivô e a mesma ponta): nenhuma troca
//   de forma ou cor; depois cada par gira, contínuo, até a mão do seu lado. PATA 0,1 = as da frente (pernas 2,3, ombro direito); 2,3 = as de trás (pernas 0,1, ombro esquerdo)
const PATA_DE = [2, 3, 0, 1], perna3 = i => { const p = OVELHA_P.pernas[PATA_DE[i]]; return [p.localToWorld(V3(0, 0, 0)), p.localToWorld(V3(0, -0.37, 0))]; };
// a pata i na frente do peito com a mão (uh, vh) do seu lado: o topo atrás do ombro, o casco passando 22 px da mão; o par lado a lado em PROFUNDIDADE (± 0,03 m: na tela
//   lê como UMA perna, como a ovelha de perfil; lado a lado na tela virava uma tábua)
function pataFinal(k, i, uh, vh) { const [ua, va] = PATA_UV[i < 2 ? 'f' : 't'][0], dz = i % 2 ? 0.03 : -0.03, pt = (u, v, d) => d >= 0 ? frente(poseCartao(k, u, v), d) : atras(poseCartao(k, u, v), -d);
  const du = uh - ua, dv = vh + 8 - va, L = Math.hypot(du, dv) || 1, x = 22 / L; return [pt(ua, va, -0.06 + dz), pt(uh + du * x, vh + 8 + dv * x, 0.035 + dz)]; }
let _pernasP = null;   // [[A, B] × 4] do quadro (posto pelo pegaOvelha, usado pelo posPatas13 DEPOIS do P_), e se as mãos já seguram as pernas
// [revisão 2 · 4] a mão num ARCO em volta do ombro (raio r0 → r1, ângulo a0 → a1): o braço fica ESTICADO (r ≥ 240) no meio do caminho, nunca dobrado com o cotovelo
//   para fora na altura do quadril; o ângulo só começa a girar depois que o braço estica (lag)
function arcoOmbro(sd, A, B, f, lag = 0) { const sx = OMBRO[sd], pa = [Math.hypot(A[0] - sx, A[1] - 455), Math.atan2(A[0] - sx, A[1] - 455)], pb = [Math.hypot(B[0] - sx, B[1] - 455), Math.atan2(B[0] - sx, B[1] - 455)];
  const g = lag > 0 ? (f < lag ? sm(f / lag) : 1) : 0, r = lag > 0 ? (f < lag ? lerp(pa[0], 241, g) : lerp(241, pb[0], (f - lag) / (1 - lag))) : lerp(pa[0], pb[0], f) + 5 * Math.sin(Math.PI * f);
  const a = lerp(pa[1], pb[1], lag > 0 ? sm(clamp((f - lag * 0.6) / (1 - lag * 0.6))) : f); return [sx + r * Math.sin(a), 455 + r * Math.cos(a)]; }
const T_OMB = 30.64, T_PEITO = 30.98;   // [r3 · 2] a mão direita solta a barriga quando ela já descansa nos ombros (≤ 3 cm: 30,63) e chega à pata do peito antes do kB passar da metade (31,0)
function pegaOvelha(k, x, z, pr, t) { preCartao(k, x, z, pr); const Rr = camR(), ryP = Math.atan2(-Rr.z, Rr.x);
  const C0 = OV_LAJE(), C3 = atras(poseCartao(k, 300 + OMB_DU, OMB_V), OMB_Z);
  // [revisão 2 · 1–4] a mão direita ESTICA até a barriga dela (ki) e ENCOSTA em "pega" (30,00), à vista; ela SOBE ao lado dele até os ombros (k1) com a mão embaixo da
  //   barriga (o cotovelo BAIXO); em 30,40 ela segue no embalo até os ombros e o braço pende por fora e sobe rente à barriga até o peito; a esquerda também (kL, a concha
  //   do motor, em tempos diferentes: as mãos nunca se encontram abaixo do cinto); as pernas penduram (kc) e, em "coloca", cada par vem PELO LADO, por cima do cinto, até a mão do seu lado (kB)
  const ki = clamp((t - 29.80) / 0.20), k1 = ease(t, 30.05, 30.72), kc = ease(t, 30.20, 30.62), kL = clamp((t - 30.42) / 0.28), kB = ease(t, 30.86, 31.15);
  const C = C0.clone().lerp(C3, k1); C.addScaledVector(atras(V3(0, 0, 0), 1), 0.08 * Math.sin(Math.PI * k1));   // um arco para TRÁS no meio da subida (longe do cartão)
  bicho(OVELHA_P, C.x, C.z, lerp(OV_RY, ryP, k1), t, { s: OV_S, y: k1 > 0 ? C.y - 0.56 * OV_S : LED_H, carrega: kc, cab: OMB_CAB * kc, vira: OMB_VIRA * kc, semPernas: true });
  OVELHA_P.G.updateMatrixWorld(true);
  const gB = OVELHA_P.G.localToWorld(R_PT.clone()), b = uvVis(k, gB), L0 = [0, 1, 2, 3].map(perna3);
  // as pernas: penduradas (as da ovelha, o mesmo objeto desde o 1º quadro) até o kB; no kB cada uma gira, contínua, até a mão do seu lado (pataFinal)
  const F = [0, 1, 2, 3].map(i => pataFinal(k, i, ...(i < 2 ? MAO_UV.d : MAO_UV.e))), P4 = L0.map(([A, B], i) => kB > 0 ? [A.clone().lerp(F[i][0], kB), B.clone().lerp(F[i][1], kB)] : [A, B]);
  // a DIREITA
  let R; const m1 = [421, 690];
  if (t < 30.0) { const h = arcoOmbro(1, m1, b, sm(ki)); R = ikRamo(1, h[0], h[1], ki < 0.5 ? 1 : -1); }
  // [r3 · 2] a mão direita FICA na barriga dela (b) até ela DESCANSAR nos ombros (T_OMB: o corpo a < 3 cm do lugar); só então vem, curta, pela frente do peito até a pata
  else if (t < T_OMB) R = ikRamo(1, b[0], b[1], -1);
  else if (t < T_OMB + 0.10) R = angCaminho({ ...SOLTO_O, ...ikRamo(1, b[0], b[1], -1) }, SOLTO_O, (t - T_OMB) / 0.10);   // ela já descansa: a mão solta e o braço pende por FORA
  else R = conchaDe(SOLTO_O, (t - T_OMB - 0.10) / (T_PEITO - T_OMB - 0.10), MAOS_PATAS);   // e sobe rente à barriga até o peito (a concha do motor; nunca passa pela barba)
  // a ESQUERDA: solta até 30,40; sobe rente à barriga até o peito (a concha do motor: o cotovelo colado ao corpo)
  const Lc = conchaDe(SOLTO_O, kL, MAOS_PATAS), arms = { ...SOLTO_O, armL: Lc.armL, bendL: Lc.bendL, armR: R.armR, bendR: R.bendR };
  const toca = t >= 30.0 - 1e-6 && t < T_OMB, naMao = t >= 30.04 && t < T_OMB;
  // [revisão 2 · a] a PEGADA medida no DESENHO da ovelha (a lã da barriga, gB), nunca na mão; depois de 30,40 valem P2 (as mãos na ovelha desenhada) e O2 (nas patas)
  _pega = { nome: 'ovelha', naMao, tocando: toca, mao: poseCartao(k, ...bracoPos(arms, 1).mao), grip: gB.clone(), obj: OVELHA_P.G, dono: k, lado: 1, animal: true };
  _ovProt = 'pega'; if (t >= 30.0 - 1e-6) _pegaOv = { k, esq: kB >= 0.5, dir: t < T_OMB || kB >= 0.5 }; _kpPega = kB; _pernasP = { P4 };
  return arms; }
// o PÃO na mão (de 047/066: um pão redondo pequeno desenhado na mão, por baixo dos dedos), à altura do peito, cada um do seu lado
const PAO_JR = { ...SOLTO_O, ...ikBaixo(1, 420, 560), paoMao: 'd' };
const PARAB_E = { ...SOLTO_O, ...ikBaixo(-1, 165, 568), concha: 'e' };   // [revisão 1 · 7] a palma ESQUERDA aberta (a direita segura o pão mordido)
const PAO_DR = { ...SOLTO_O, ...ikBaixo(-1, 180, 560), paoMao: 'e' };
const PAO_ER = { ...SOLTO_O, ...ikBaixo(1, 420, 560), paoMao: 'd' };
// os VIZINHOS na festa (17): em volta dele, à direita, sem cabeça sobre cabeça
const CASA_P16 = [PORTA_P[0] - 0.8, CASA_PP[1]];   // onde ele PARA diante de casa (o fim do 15a), a porta à DIREITA dele, longe da cabeça (regra 109)
const VIZ_F = { viz1: [PORTA_P[0] + 3.40, CASA_PP[1] + 0.3], viz2: [PORTA_P[0] + 2.60, CASA_PP[1] + 0.4] }, CASA_P17 = [PORTA_P[0] + 4.17, CASA_PP[1] + 1.9];   // [revisão 2] ele um pouco À FRENTE deles (maior: as mãos no peito longe da barba)   // [revisão 2] ele um pouco À FRENTE deles (maior: as mãos no peito longe da barba)   // [revisão 1] no 17: na parede, à direita da porta (as cabeças longe do batente e da quina); os vizinhos à esquerda dele
const VIZ_G = { viz1: [PORTA_P[0] - 3.275, -4.3], viz2: [PORTA_P[0] - 2.425, -4.35], viz3: [PORTA_P[0] - 1.575, -4.25] };   // [revisão 2 · 6] entre a porta deles e a do pastor (as duas fora do quadro)   // [revisão 1 · 5] no 15b: os TRÊS vizinhos na porta deles
const VIZ_15 = { viz1: [CASA_PP[0] + 0.75, CASA_PP[1] - 1.5], viz2: [CASA_PP[0] + 1.5, CASA_PP[1] - 1.6] };
// ═════════ [117] posições, poses e a LUZ do Senhor (a rua do povo em RX, a rua dos estrangeiros em EX, a banca do sábado na MESA_R, o pátio da casa de oração em OX,
//   a estrada do monte em MX2) ═════════
const SEED117 = { pv1: 7, pv2: 13, pv3: 19, anc1: 29, es1: 31, es2: 37, es3: 41, es4: 47 };
Object.assign(SEED, SEED117);
// o POVO na rua
const PV = { pv1: [RX - 1.25, 0.45], pv2: [RX + 0.35, 0.65], anc1: [RX + 1.2, 0.45], pv3: [RX + 1.6, 0.3] };   // o 03: pv1 à esquerda, o VÃO onde a luz desce, pv2 e o ancião à direita (profundidades desencontradas: regra 35)
const F03 = [RX - 0.8, -7.0];                     // onde o FEIXE pousa na rua: LONGE, atrás do VÃO entre pv1 e pv2 (nenhuma cabeça na frente dele: F1)
// os ESTRANGEIROS (outro trecho da rua, perto da oliveira): em bolo, duas fileiras desencontradas (regra 35)
const EX = RX + 7.5;
const ES = { es1: [EX - 0.25, 0.85], es2: [EX + 0.6, 0.38], es4: [EX + 1.42, 0.66], es3: [EX + 2.3, 0.6] };   // [rev. 1] nada de fila: profundidades desencontradas de verdade (0,38–0,85 m) e vãos desiguais
const ES06 = { es1: [EX - 1.2, 0.85], es2: [EX + 0.27, 0.4], es4: [EX + 1.13, 0.68] };   // o 06: es1 à esquerda, o VÃO da luz, es2 e es4 à direita
const ES10 = { es1: [EX - 0.64, 0.86], es2: [EX + 0.15, 0.42], es4: [EX + 0.99, 0.72], es3: [EX + 1.86, 0.45] };   // o 10: os quatro desencontrados em profundidade (0,42–0,95 m) e nos vãos [rev. 1]
const P07 = { es1: [EX - 0.5, 0.5], es2: [EX + 0.45, 0.62] };
const F06 = [EX - 0.88, -7.0];                     // o FEIXE que "puxa" os estrangeiros: LONGE, atrás do vão entre es1 e es2
// a BANCA do sábado (a mesa de 115 na rua): es3 de pé ATRÁS do tampo, o cesto no peito; o lugar do cesto no tampo (à direita dos pães, no vão)
const ES3B = [MESA_R.x - 0.42, MESA_R.z - 0.5];   // [117] atrás da metade ESQUERDA (livre) da banca, rente à borda de trás do tampo
// o PÁTIO da casa de oração: o povo e os estrangeiros dos DOIS lados da porta (o arco escuro no meio, longe das cabeças: A1)
const PO = { es2: [OX - 1.0, -0.95], pv2: [OX - 0.2, -1.5], anc1: [OX + 0.66, -1.2], es1: [OX + 1.52, -1.58] };   /* [rev. 1] desencontrados de verdade */   // a 0,8 m, profundidades desencontradas; o ancião ao lado de es1 (a acolhida)   // o pátio: os QUATRO (dois do povo, dois de fora), espaçados de 0,85–0,95 m, profundidades desencontradas
const PD = { es1: [PORTA_O[0] - 0.86, PORTA_O[1] + 6.47], es2: [PORTA_O[0] + 0.86, PORTA_O[1] + 6.62] };   // diante da PORTA (15): um de cada lado, o arco livre no meio
// no ALTAR: es1 à esquerda dele, es2 à direita (a oferta no meio, inteira)
const AL = { es1: [ALTAR.x - 0.88, ALTAR.z + 0.6], es2: [ALTAR.x + 1.0, ALTAR.z + 0.7] }, AL16 = [ALTAR.x - 0.9, ALTAR.z + 0.5];
// ——— a LUZ do Senhor (de 108-romanos8-35, aprovada: o FEIXE que desce de fora do quadro, feito de peças alongadas do pool 'p', mais largo que os ombros; a ponta
//     desce em kd; a POÇA só pousa quando ele chega). [117] feixeEm: o mesmo feixe num PONTO do chão (sem dono: a presença que FALA), ou atrás do cartão (feixeDesce) ———
let _feixe = null; const FEIXE_ALTO = 4.5, FEIXE_LARG = 1.5, FEIXE_O = 0.48;   // [117] mais leve que em 108 (0,72): aqui o feixe entra pelo CÉU claro do meio-dia e estourava no eixo (lum ≥ 245)
function feixeEm(P, o, kd, k = null) { if (o <= 0.01) return; const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), dz = (1 - kd) * FEIXE_ALTO, ms = [];
  // [117] o feixe SEM dono (pousado longe, no chão) sobe até FORA do alto do quadro (regra 103: vem de fora, nunca termina no ar como chama): mais peças iguais em cima
  let n = 4; if (!k) { let lo = P.y, hi = P.y + 60; for (let it = 0; it < 30; it++) { const md = (lo + hi) / 2; if (proj(P.x, md, P.z)[1] > 1) hi = md; else lo = md; } n = Math.max(4, Math.min(16, Math.ceil((lo + 0.4 - P.y - 0.45 - dz) / 0.85) + 1)); }
  for (let i = 0; i < n; i++) { const Q = P.clone().addScaledVector(U0, 0.45 + i * 0.85 + dz), m = glowT('p', Q.x, Q.y, Q.z, 1.05 * FEIXE_LARG, 0.28 * o, 3.2); if (m) { m.userData.feixe = 'largo'; ms.push(m); } }
  const M = P.clone().addScaledVector(U0, 1.9 + dz), m = glowT('p', M.x, M.y, M.z, 0.5 * FEIXE_LARG, 0.3 * o, 4.4); if (m) { m.userData.feixe = 'meio'; ms.push(m); }
  _feixe = { k, ms, P, U0, kd, ponta: P.y + (0.45 + dz) * U0.y - 1.0 }; }
// [rev. 1] a LUZ DO SENHOR que SE VÊ (regra 42: ≥ 40 de luminância sobre o fundo, medida em pixel na L1): o mesmo feixe, entrando pelo CÉU de fora do quadro e pousando
//   ATRÁS de alguma coisa alta, nunca atrás de uma cabeça: além da MURALHA da rua (o pé escondido pelo muro, z −34) ou no TELHADO da casa de oração (o pé dentro do santuário)
const luzMuro = (x, o = FEIXE_O, kd = 1) => feixeEm(V3(x, 4.75, -34), o, kd);
// x do pé do feixe além do muro (z −34) para cair em ndc na tela da câmera pos(al, yaw, d) do INÍCIO do plano (fica parado no mundo durante o plano)
const muroX = (al, yaw, d, fov, ndc) => { const cx = al[0] + Math.sin(yaw * Math.PI / 180) * d, cz = al[2] + Math.cos(yaw * Math.PI / 180) * d, s = (-34 - cz) / (al[2] - cz), D = Math.hypot(cx - al[0], cz - al[2]) * s;
  return cx + s * (al[0] - cx) + ndc * D * Math.tan(fov * Math.PI / 360) * (W / H); };
const luzCasa = (dx, o = FEIXE_O, kd = 1) => feixeEm(V3(OX + dx, CASA_O[3] + 0.94 + SANT_H, CASA_O[1] - 0.6), o, kd);
const feixeDesce = (k, o, kd) => feixeEm(atras(poseCartao(k, 300, 470), 0.12), o, kd, k);
// o feixe no chão em (x, z): o centro da peça mais baixa à altura do peito (1,06 m), a POÇA no chão quando ele chega (kp)
function feixeChao(x, z, o, kd, kp) { feixeEm(V3(x, 1.06, z), o, kd); POCA_H.position.set(x, 0.045, z + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp * o; }
// a LUZ DO ALTO, de fora do quadro (o Senhor que OLHA o povo): duas peças largas do pool 'p' com o centro ACIMA da borda de cima (nunca disco: regra 28)
function luzDoAlto(o, alt = 1.0) { if (o <= 0.01) return; const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), F = cam.getWorldDirection(V3(0, 0, 0)), d = 9, C = cam.position.clone().addScaledVector(F, d),
    hh = d * Math.tan(cam.fov * Math.PI / 360), A = C.clone().addScaledVector(U0, hh * (1 + 0.55 * alt));
  for (const [s, op, dx] of [[1.0, 0.30, 0], [0.62, 0.18, 0.35]]) { const R = V3(1, 0, 0).applyQuaternion(cam.quaternion), Q = A.clone().addScaledVector(R, dx * hh); glowT('p', Q.x, Q.y, Q.z, 2.6 * hh * s, op * o, 1.5 * hh * s); } }
// poses
const CESTO_ES3 = { ...ikRamo(-1, 236, 540, -1), ...ikRamo(1, 364, 540, 1), cesto: 'pao' };
// a palma PARA CIMA estendida para o altar (à direita de es2 / à esquerda de es4), à altura do peito, o cotovelo baixo (regras 58/75)
const OFERECE_D = { ...SOLTO_O, ...ikBaixo(1, 470, 562), concha: 'd' }, OFERECE_E = { ...SOLTO_O, ...ikBaixo(-1, 130, 562), concha: 'e' };
// a ACOLHIDA: a palma direita para cima, estendida para quem chega (à direita na tela)
const ACOLHE_D = { ...SOLTO_O, ...ikBaixo(1, 445, 562), concha: 'd' };   // [rev. 1] um pouco menos estendida: a palma longe da mão de es1 (regra 121, margem)
// estado das regras próprias [117] (zerado a cada quadro no render)
let _sabado = null, _luzFala = null, _oferta = null;

// a mão DEITADA no peito de quem tem BARBA: um pouco mais baixa (v 516) para ficar ≥ 3% longe da barba (regra 199)
const PEITO_B = { ...SOLTO_O, ...ikBaixo(-1, 298, 518) }, peitoB = k => gesto(PEITO_B, k);   // [117] a mão deitada no peito, ≥ 3% abaixo da barba (regra 199) e com o cotovelo junto do corpo (regra 197)
const PEITO_B3 = { ...SOLTO_O, ...ikBaixo(-1, 298, 542) }, peitoB3 = k => gesto(PEITO_B3, k);   // as barbas LONGAS (es3, es1, o ancião): a mão mais baixa
