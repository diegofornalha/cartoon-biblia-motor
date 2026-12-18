// ═════════ [130] posições, poses e efeitos (a rua de 110/119/124 em x = 1600: Jesus para em RX; os DEZ, longe, à direita; a luz passa por eles na estrada) ═════════
// JESUS para na rua (nunca chega perto deles: AUDIT P2 mede a distância); os dois discípulos atrás dele, à ESQUERDA (do lado de onde vieram)
const J = [RX + 0.6, 0.25], D3 = [RX - 1.1, 1.4], D4 = [RX - 1.4, -0.1];   // [revisão v131 · regras 113/26] os discípulos mais junto de Jesus: cabem no quadro com ele (nada de sumir)
const GRUPO = { jesus: J, d3: D3, d4: D4 };
// o SAMARITANO de joelhos aos pés de Jesus: à DIREITA dele (chega da direita), um pouco à frente; as solas à mostra atrás da barra, à DIREITA da tela (regras 53/57)
const K = [J[0] + 1.0, J[1] + 0.1];   // [revisão v131] AOS PÉS de Jesus (1,0 m, ao lado: ele se prostra curvado para Jesus)
const K15 = [J[0] + 0.3, J[1] + 1.6];   // [revisão v131 r2 · regra 74] no 15 ele se prostra DIANTE de Jesus (1 m à frente, para a câmera alta): a cabeça junto aos pés dele na tela
const K2 = [J[0] + 1.35, J[1] + 0.1];   // [revisão v131 · regras 63/113] do 16 em diante (depois de se prostrar AOS PÉS, no 15, ele se ergue um pouco atrás): 1,35 m de Jesus, para o levantar de perto caber sem Jesus fatiado (Jesus fora do quadro no 23)
const ajoS = a => ({ ajoelhado: a, solas: 'd' });
// os DEZ parados LONGE (7 a 18 m à direita de Jesus), espalhados em zigue-zague em profundidade (a posição achada por busca para o plano do "dez": cabeças e mãos separadas); cada plano de perto
//   enquadra um grupinho INTEIRO (ninguém fatiado na borda: regra 41/visiveisPlano), e o plano alto do "dez" mostra os quatro. Dentro do grupinho, passos e desvios
//   DESIGUAIS em duas faixas de profundidade (nada de fileira reta, regra 35). O SAMARITANO é o ÚLTIMO (o mais perto de Jesus): quando volta, não cruza ninguém.
const LP0 = { lp9: [RX + 18.15, -0.54], lp2: [RX + 17.30, 0.49], lp8: [RX + 14.85, -1.51],
  lp5: [RX + 14.32, 0.76], lp7: [RX + 13.15, -1.52], lp3: [RX + 12.67, 0.31],
  lp6: [RX + 11.17, -0.53], lp1: [RX + 10.56, 0.45], lp4: [RX + 8.85, 1.30], sam: [RX + 6.90, 0.55] };
const SEED130 = { jesus: 1, d3: 17, d4: 19, sam: 23, lp1: 29, lp2: 31, lp3: 37, lp4: 41, lp5: 43, lp6: 47, lp7: 53, lp8: 59, lp9: 61 };
Object.assign(SEED, SEED130);
// ——— a CAMINHADA dos dez ("eles vão"): todos partem em TW, no mesmo sentido (+x, da esquerda para a direita na tela: N1), a 0,95 m/s (≥ 0,5: regra 10) ———
const TW = 19.60, V_LEP = 0.95;
// [revisão v131 · regras 113/26/38] os da FRENTE (lp9, lp2) partem primeiro, em TW + 0,5; os outros em TW + 1,9 (vão atrás deles): no plano fixo da partida (10)
//   ninguém de trás entra pela borda nem é escondido pelo motor
const TWk = k => (k === 'lp9' || k === 'lp2') ? TW + 0.46 : TW + 1.9;   // (os da frente viram em 19,6–20,0 e partem em 20,1: a partida cabe no plano fixo com ≥ 25%)
const xLep = (k, t) => LP0[k][0] + V_LEP * Math.max(0, t - TWk(k));
// a LUZ que passa por eles (regra 41: nada de coluna que corre pela tela e sai na borda): em cada um, um FEIXE suave desce do céu atrás da cabeça, com o contraluz
//   e a poça de luz nos pés; ela passa da FRENTE da fila (lp9, 21,85: "acontece… o impossível") para TRÁS (o samaritano, 24,89: "limpos"), a 4,1 m/s ao longo da fila.
//   TC[k] é o instante em que ela passa por k: o pano cai NESSE quadro e o rosto se ergue.
const TC = Object.fromEntries(LEP.map(k => [k, 21.85 + (LP0.lp9[0] - LP0[k][0]) / 3.70]));
const luzK = (k, t) => ease(t, TC[k] - 0.85, TC[k] - 0.05) * (1 - ease(t, TC[k] + 0.5, TC[k] + 1.35));   // o feixe em k: acende e apaga em ~0,4–0,55 s (regra 15)
const curado = (k, t) => t >= TC[k];
// o rosto de cada um: antes da luz, a cabeça BAIXA e triste (o pano); na luz, em 0,45 s, a cabeça SOBE e o rosto se abre em alegria (sem tocar no corpo: só pano e postura)
const kCura = (k, t) => ease(t, TC[k] - 0.05, TC[k] + 0.4);
const rostoLep = (k, t) => { const c = kCura(k, t); return { e: c < 0.5 ? 'sad' : 'alegre', queixo: 0.32 * (1 - c), ergue: 0.25 * c }; };
// o SAMARITANO: anda com o grupo até PERCEBER (26,2–26,5 freia, ≥ 0,5 m/s até parar), fica parado, e VOLTA da direita para a esquerda a 1,25 m/s a partir de 27,25
const SAM_PARA = 26.50, SAM_VOLTA = 27.25, V_VOLTA = 1.25;
const xSam = t => { if (t < 26.2) return xLep('sam', t); const x1 = xLep('sam', 26.2), u = clamp(t - 26.2, 0, 0.3), xs = x1 + 0.95 * u - (0.95 - 0.55) / (2 * 0.3) * u * u;
  return t < SAM_VOLTA ? xs : xs - V_VOLTA * (t - SAM_VOLTA); };
// a ANDADA (de 124): a amplitude da passada morre com 'anda' (as pernas se juntam: nada de parar no meio do passo, regra 2)
const andaK = (t, ph, anda) => anda > 0.001 ? { walk: Math.asin(clamp(anda * Math.sin(t * 9 + ph), -1, 1)), bob: -Math.abs(Math.sin(t * 9 + ph)) * 0.012 * anda } : {};
// o andar de JESUS e dos discípulos (01–03): chegam pela ESQUERDA (o mesmo sentido do resto: +x) e PARAM em J (de 124: 0,93 m/s, freia até 0,55 m/s e para)
const andouJ = tt => { const T1 = 6.40, u = clamp(tt - T1, 0, 0.55), d = 0.93 * Math.min(tt, T1) + 0.93 * u - (0.93 - 0.55) / (2 * 0.55) * u * u; return d - (0.93 * T1 + 0.93 * 0.55 - (0.93 - 0.55) / 2 * 0.55); };   // ≤ 0 (m), 0 = parado em J em 6,95 s
const ANDA_Z = { jesus: 0, d3: -0.1, d4: 0.15 };
// ——— poses (todas de base aprovada: ikBaixo/ikFora/ikRamo com o cotovelo BAIXO; palma PARA CIMA nas falas: regras 58/75) ———
const FALA_JD = { ...SOLTO_O, ...ikBaixo(1, 480, 562), concha: 'd' };     // a palma DIREITA para cima, para quem está à direita (de 119/124)
const FALA_JE = { ...SOLTO_O, ...ikBaixo(-1, 120, 562), concha: 'e' };    // a palma ESQUERDA para cima, para quem está à esquerda (de 119/124)
const MOSTRA_D = { ...SOLTO_O, ...ikFora(1, 545, 560), concha: 'd' };     // [124] "vão": o braço direito estendido para a ESTRADA (à direita), palma para cima, à altura do peito
const ALCANCA_E = { ...SOLTO_O, ...ikBaixo(-1, 130, 548) };               // [119, espelhado] o CLAMOR: a mão esquerda estendida para Jesus (à esquerda), o cotovelo baixo
const ROGA_A = { ...ikBaixo(-1, 122, 580), ...ikBaixo(1, 478, 580), concha: true };   // [119] "tem compaixão": as duas mãos abertas, palmas para cima, cada uma do seu lado (regra 85)
const ROGA = k => ({ ...reta(SOLTO_O, ROGA_A, k), ...(k > 0.5 ? { concha: true } : {}) });
const ORA_B = { ...ikBaixo(-1, 292, 650), ...ikBaixo(1, 308, 650), ora: true };       // [119] as mãos postas BAIXAS (o "obrigado" de joelhos)
const JUNTA = k => { k = clamp(k); const o = {};   // [119] juntar as mãos em linha reta, o cotovelo sempre do lado de FORA e abaixo (regra 197)
  for (const sd of [-1, 1]) { const a = bracoPos(_angPad(SOLTO_O), sd).mao, b = sd < 0 ? [292, 650] : [308, 650]; Object.assign(o, ikRamo(sd, lerp(a[0], b[0], k), lerp(a[1], b[1], k), sd)); }
  return { ...o, ...(k > 0.85 ? { ora: true } : {}) }; };
// [128 · rev 1 v129] o LOUVOR (a OFERTA aprovada): as duas mãos ABERTAS para cima, à frente e à altura do PEITO (v 470), os cotovelos logo abaixo do ombro (nem "<" nem
//   para fora: C2/W12), os antebraços SOBEM para fora; com o rosto ERGUIDO e o sorriso aberto (O1: nunca o gesto do "sei lá")
const LOUVOR = { ...ikRamo(-1, 115, 470, 1), ...ikRamo(1, 485, 470, -1), concha: true };
const DUVIDA_POSES = [ROGA_A];   // (O1) o gesto de mãos baixas abertas (súplica) nunca é o do louvor: as mãos do louvor ficam a ≥ 60 dele
// "PERCEBE": a mão DIREITA sobe diante do peito, aberta (palma para cima), e o olhar DESCE para ela (o cotovelo baixo e para fora; a outra mão solta):
//   uma mão só, nunca as duas abertas dos lados (o "sei lá")
const OLHA_MAOS = MOSTRA_D;   // (a palma direita aberta, estendida para o lado: a pose aprovada de 124; ele olha para ela)   // (olha a palma DIREITA aberta diante de si, baixa: UMA mão, nada do "sei lá" das duas; o cotovelo baixo)
const LOUVOR_S = { ...ikRamo(-1, 108, 505, 1), ...ikRamo(1, 492, 505, -1), concha: true };   // o louvor de 128 um pouco mais baixo (as mãos longe do turbante)
// [124] os braços que DOBRAM PELO COTOVELO (o antebraço sobe girando no cotovelo; o braço de cima fica como o SOLTO)
const dobra = (sd, v) => { const ey = 455 + Math.cos(0.3) * 120, dy = v - ey, dx = Math.sqrt(Math.max(0, 120 * 120 - dy * dy)), a2 = Math.atan2(-sd * dx, dy);
  return sd < 0 ? { armL: 0.3, bendL: -0.3 - a2 } : { armR: 0.3, bendR: a2 - 0.3 }; };
const arco = (A, B, k) => { k = clamp(k); const o = { ...(k > 0.5 ? B : A) }; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n], B[n], k); return o; };   // gira os ângulos (não a mão em reta)
// "LEVANTA": a palma ESQUERDA de Jesus (o samaritano está à direita dele na tela? não: à DIREITA de Jesus no mundo = à direita na tela) — a palma DIREITA, para cima,
//   SOBE do joelho até o peito (o gesto de erguer), sem passar da linha do ombro (regra 3)
const ERGUE_B = { ...SOLTO_O, ...ikRamo(1, 536, 603, -1), concha: 'd' }, ERGUE_A = { ...SOLTO_O, ...ikRamo(1, 529, 521, -1), concha: 'd' };   // [revisão v131 · garçom] o COTOVELO BAIXO e colado (420, 570: 17° do ombro); só o antebraço gira, a palma para cima sobe da cintura ao peito
// estado das regras próprias [130] (zerado a cada quadro no render)
let _luzCura = null, _panos = [], _louvor = null, _conta10 = null, _longe = null, _levantaS = null, _anda130 = null, _estrada = null, _semPerto = false;
const _n1hist = {}, _lvH = {};
const CAM22 = { al: [RX + 1.4, 0.7, 0.4], yaw: 36, d: 5.0, dy: 4.0, fov: 34 };   // [revisão v131] o samaritano (a 1,35 m) ABAIXO e à direita de Jesus na tela: as pupilas da ternura apontam para ele (O2)   // [revisão v131] o 22: de frente e do alto (36°), Jesus em pé à esquerda e ele de joelhos à direita, mais baixo na tela
const _visTira = {};   // [revisão v131] por plano: quem visiveisPlano tirou (e a posição dele), para a AUDIT S1
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;   // (de 110: a AUDIT V1 do ajoelhado)
let _clamor = null, _silencio = null, _despacha = null, _ajoelha = null, _metafora = false, _curada = null, _fe = null;   // (estado de 110: zerado no render; só o _ajoelha ainda é auditado)
// o PANO de k neste quadro: na cabeça (o capuz do cartão) antes de tc; caindo atrás das costas por PANO_DUR; depois, no chão atrás dos pés (onde k estava em tc)
function panoNaCabeca(k, t) { const D = ELENCO[k]; if (!curado(k, t)) { D.capuz = PANO_COR[k]; if (k === 'sam') { delete D.turbante; delete D.turbante2; } }
  else { delete D.capuz; if (k === 'sam') { D.turbante = TURB_SAM[0]; D.turbante2 = TURB_SAM[1]; } } }

// [130 · C1/C2] a passagem de uma pose para outra pelo CAMINHO DA MÃO (a mão anda em linha reta e o braço é resolvido por ikBaixo a cada quadro: o cotovelo
//   fica sempre baixo e do lado de fora — o "reta" das juntas fazia o "<" por 7–10 quadros no meio da passagem). Nas pontas, as poses exatas.
const maoDe = (A, sd) => bracoPos({ ...SOLTO_O, ...A }, sd).mao;
const retaIK = (A, B, k) => { k = sm(clamp(k)); const pa = _angPad(A), pb = _angPad(B), o = {};   // (as JUNTAS em linha reta: o cotovelo anda contínuo de um lado só — o reta() força um ramo e fazia o "<")
  for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(pa[n], pb[n], k);
  const P = k > 0.5 ? B : A; for (const f of ['palmas', 'dedo', 'concha']) if (P[f]) o[f] = P[f]; return o; };
