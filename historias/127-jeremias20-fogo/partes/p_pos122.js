// ═════════ [122] posições, poses e efeitos (o salão do palácio em SL = −1400; a rua de Jerusalém de 110/115 em RX) ═════════
// o FUNDO do salão (x relativo a SL): a cortina C1 (−7,0) é o fundo da luz na cena da porta; a porta (−4,6); a cortina C2 (−1,2) é o fundo da luz que FALA com Sobna;
//   C3 (+3,5) atrás do trono; o pilar da ESTACA (+6,05); C4 (+7,8) é o fundo da luz que CHAMA Eliacim
const SO = [SL - 2.95, -2.2];                 // SOBNA ao lado da mesa (a mesa à direita dele)
const LUZ_S = V3(SL - 0.95, 1.06, -3.75);    // a LUZ do Senhor diante da cortina C2 (a presença que FALA): o mesmo lugar em todos os planos da cena (regra 61)
const EM = [SL - 2.95, -2.2];   // [122 · revisão 1] o MESMO lugar de Sobna, atrás da ponta esquerda da bancada   // [122] ELIACIM no MESMO lugar de Sobna, atrás da bancada (toma o lugar dele)                // ELIACIM diante da mesa (o manto à esquerda dele, a chave à direita)
const SO8 = [SL - 3.85, -2.9];              // Sobna afastado, à esquerda, cabisbaixo, enquanto Eliacim veste o manto
const EC = [SL + 7.35, -2.85], HC = [SL + 8.75, -2.45];   // ELIACIM e o pai HILQUIAS diante da cortina C4 (o chamado)
const EP = [FECHADURA.x - 0.85, -3.88];   // [122 · revisão 1] à ESQUERDA da porta, fora do giro da folha; a chave na fechadura do montante          // ELIACIM junto da porta (a folha da DIREITA abre para o pátio; a mão ESQUERDA na argola; a chave no ombro direito)
const CORT = { cort1: [SL + 0.2, -0.55], cort2: [SL + 0.95, -0.35] };   // os dois CORTESÃOS, no meio do salão (longe da mesa e da porta)
const EE = [ESTACA_P.x - 0.62, -3.15];   // [122 · revisão 1] junto da estaca (ela à direita dele, na altura do quadril)        // ELIACIM junto do pilar da estaca (ela à direita dele, acima da cabeça)
const FAM = { esposa: [TRONO.x + 1.15, -1.7], hilquias: [TRONO.x + 1.95, -2.05] };   // [122 · revisão 2] a esposa e o pai, à direita do trono
const T16 = { al: 0.92, z: -2.2, y0: 4, d0: 8.6, y1: 6, d1: 8.4 };   // Eliacim à direita (a chave no ombro para fora, longe da família)   // duas fileiras: o pai atrás, entre o filho e a nora   // [122 · revisão 1] o trono de perfil à esquerda, livre; Eliacim e a família à direita   // a FAMÍLIA junto do trono (ninguém senta)   // a FAMÍLIA à esquerda do trono, Eliacim à direita
const SF = [SL - 0.45, -1.1], EF = [SL + 0.8, -1.5];   // [122 · revisão 2] Eliacim 0,2 m mais para dentro   // o FIM: Sobna e Eliacim no meio do salão
const POVO_S = { cort1: [SL - 0.84, 0.3], pv1: [SL - 0.05, 0.16], cort2: [SL + 0.74, 0.3], eliacim: [SL + 1.53, 0.3] };   // [122 · revisão 2] mais juntos: a chave de Eliacim a ≥ 5% da borda   // [122 · revisão 1] Eliacim no quadro, à direita   // desencontrados em profundidade (regra 35)   // o POVO no salão (o fim)
const PJ = { pv1: [RX - 0.75, 0.45], pv2: [RX - 1.72, -0.05], pv3: [RX - 2.35, 0.55], pv4: [RX - 2.95, 0.3] }, EJ = [RX + 0.35, -0.35];   // desencontrados (regra 35)   // a RUA de Jerusalém
const SEED122 = { sobna: 5, eliacim: 9, hilquias: 15, esposa: 21, filho: 27, cort1: 33, cort2: 39, pv1: 45, pv2: 51, pv3: 57, pv4: 63 };
Object.assign(SEED, SEED122);
// ——— a LUZ do Senhor (de 108-romanos8-35, aprovada: o FEIXE que desce de FORA do quadro, peças alongadas do pool 'p' somadas — 4 largas de 1,05 × 3,2 e a do meio de 0,5 × 4,4 —,
//     mais largo que os ombros, a ponta desce em kd: 4,5 m → 0; a POÇA só pousa quando ele chega). [122] feixeEm: o mesmo feixe num PONTO (sem dono: a presença que FALA,
//     de onde vem a voz) com mais peças iguais em cima até FORA do alto do quadro (regra 103: nunca termina no ar); feixeDesce: atrás do cartão de quem a recebe ———
let _feixe = null; const FEIXE_ALTO = 4.5, FEIXE_LARG = 1.5, FEIXE_O = 1.5;   // [122] dentro do salão (sem céu) o feixe sobre a cortina roxa: 0,78 dá ganho ≥ 40 sem estourar
function feixeEm(P, o, kd, k = null, LG = FEIXE_LARG) { if (o <= 0.01) return; const U0 = V3(0, 1, 0).applyQuaternion(cam.quaternion), dz = (1 - kd) * FEIXE_ALTO, ms = [];
  let n = 4; { let lo = P.y, hi = P.y + 60; for (let it = 0; it < 30; it++) { const md = (lo + hi) / 2; if (proj(P.x, md, P.z)[1] > 1) hi = md; else lo = md; } n = Math.max(4, Math.min(16, Math.ceil((lo + 0.4 - P.y - 0.45 - dz) / 0.85) + 1)); }
  for (let i = 0; i < n; i++) { const Q = P.clone().addScaledVector(U0, 0.45 + i * 0.85 + dz), m = glowT('p', Q.x, Q.y, Q.z, 1.05 * LG, 0.28 * o, 3.2); if (m) { m.userData.feixe = 'largo'; ms.push(m); } }
  const M = P.clone().addScaledVector(U0, 1.9 + dz), m = glowT('p', M.x, M.y, M.z, 0.5 * LG, 0.3 * o, 4.4); if (m) { m.userData.feixe = 'meio'; ms.push(m); }
  _feixe = { k, ms, P, U0, kd, o, ponta: P.y + (0.45 + dz) * U0.y - 1.0 }; }
const feixeDesce = (k, o, kd, LG = FEIXE_LARG) => feixeEm(atras(poseCartao(k, 300, 470), 0.2), o, kd, k, LG);
// a presença no chão em (x, z) do salão: o centro da peça mais baixa à altura do peito (1,06 m) e a POÇA no chão quando ele chega (kp)
function feixeChao(P, o, kd, kp) { feixeEm(P, o, kd); POCA_H.position.set(P.x, 0.045, P.z + 0.1); POCA_H.scale.set(1.15, 0.75, 1); POCA_H.visible = kp > 0.01; POCA_H.material.opacity = 0.75 * kp * o; }
// a luz que FALA com Sobna (o mesmo lugar do 03 ao 09); kd = a descida (só no 03), kp = a poça
const luzS = (o = FEIXE_O, kd = 1, kp = 1) => feixeChao(LUZ_S, o, kd, kp);
// as FAÍSCAS da luz que crava a estaca (regra 50: a origem da luz e o alvo no MESMO quadro; as faíscas contrastantes chegam ao alvo ANTES da mudança): saem do feixe
//   (à direita, diante da cortina C4) em ARCO e chegam à cabeça da estaca em k = 1; espaçamento e tamanho irregulares (regra 35: nada de fila reta)
let _faiscas = [];
let _faiscaArgs = null;
function faiscas(A, Bp, k, o, t, h = 0.35, esp = 0) { _faiscas = []; _faiscaArgs = [A, Bp, k, h, esp]; if (o <= 0.01 || k <= 0.001) return; for (const f of posFaiscas(A, Bp, k, h, esp)) {
    const m = glowT('q', f.P.x, f.P.y, f.P.z, 0.09 * (0.7 + 0.6 * rnd(f.i * 9.1)), f.a * o * (0.85 + 0.15 * Math.sin(t * 20 + f.i))); if (m) { _parts.push(['faisca', m]); _faiscas.push(m); } } }
// as posições das faíscas (na ordem em que saem). esp = 0: o arco de antes (08). [122 · revisão 2] esp > 0 (14): um ENXAME espalhado (para os lados e para cima/baixo,
//   cada uma no seu ritmo), que se fecha sobre o alvo; cada faísca que CHEGA some ali em 0,15 do caminho (nenhuma fica parada em fila depois)
let _faiscaEsp = 1;
function posFaiscas(A, Bp, k, h = 0.35, esp = 0) { const n = 9, Rr = camR(), out = [];
  for (let i = 0; i < n; i++) { const u0 = esp ? 1.8 * k - 0.055 * i - 0.04 * rnd(i * 3.3) : 1.2 * k - 0.07 * i - 0.03 * rnd(i * 3.3); if (u0 <= 0 || (esp && u0 >= 1.15)) continue;
    const u = Math.min(u0, 1), P = A.clone().lerp(Bp, u), j = Math.sin(Math.PI * u); let a = 1;
    if (esp) { const js = 0.3 + 0.8 * Math.sqrt(j) + (u0 > 1 ? 0.1 : 0);   // o enxame fica largo até perto do alvo; as que já chegaram faíscam EM VOLTA da cabeça e somem
      P.y += h * j + esp * _faiscaEsp * 0.28 * js * (rnd(i * 5.1) - 0.5); P.addScaledVector(Rr, esp * _faiscaEsp * 0.36 * js * (rnd(i * 7.7) - 0.5)); if (u0 > 1) a = 1 - (u0 - 1) / 0.15; }
    else { P.y += h * j + 0.06 * j * (rnd(i * 5.1) - 0.5); P.addScaledVector(Rr, 0.05 * j * (rnd(i * 7.7) - 0.5)); }   // [122] a primeira CHEGA à cabeça da estaca (u = 1, sem desvio)
    out.push({ P, i, a }); } return out; }
// ——— poses [122] ———
// SOBNA convencido: as mãos SOLTAS (a capa do cargo cobre os ombros até v 528: nada de mão no peito por baixo dela), o queixo erguido
// as mãos na CAPA (tirar): cada mão na ponta de cima da capa, do seu lado, na altura do ombro, o cotovelo para BAIXO (regra 3: nunca perto da cabeça)
const CAPA_TIRA = { ...ikBaixo(-1, 168, 470), ...ikBaixo(1, 432, 470) };
// as mãos com o pano ABERTO na frente do corpo (cada uma do seu lado, à altura do peito, abaixo da capa: regras 4/85)
const PANO_AB = { ...ikBaixo(-1, 150, 560), ...ikBaixo(1, 450, 560) };
// o pano DOBRADO junto do peito (as mãos mais perto, cotovelos colados ao corpo: regra 133)
const PANO_DOB = { ...ikBaixo(-1, 242, 548), ...ikBaixo(1, 358, 548) };
// receber: as palmas para cima à frente do peito (regra 32), cada uma do seu lado (regra 85)
const RECEBE = { ...ikRamo(-1, 236, 545, -1), ...ikRamo(1, 364, 545, 1), concha: true };
// a CHAVE na mão direita, em pé à frente do peito (a pega no punho em v 560): o anel embaixo, os dentes em cima, à direita do rosto e abaixo do queixo
// [122 · regras 82/197, simuladas] o manto: as mãos na gola (gesto do motor), seguram à altura do peito e pousam na bancada alta; a pergunta com as palmas abertas ao lado do quadril; a mão no peito mais baixa (longe da barba)
const G_CAPA = { ...ikBaixo(-1, 168, 512), ...ikBaixo(1, 432, 512) }, H_PANO = { ...ikBaixo(-1, 180, 530), ...ikBaixo(1, 420, 530) }, T_MESA = { ...ikBaixo(-1, 214, 486), ...ikBaixo(1, 386, 486) };
const PERG = { ...ikBaixo(-1, 90, 600), ...ikBaixo(1, 510, 600), concha: true };
const PEITO_B = { ...SOLTO_O, ...ikBaixo(-1, 298, 490) }, peitoB = k => gesto(PEITO_B, k);   // [122 · revisão 1] a palma DEITADA alta no peito (≥ 2/3 do cinto ao queixo, regra 183)
const CHAVE_PEITO = { ...SOLTO_O, ...ikBaixo(1, 470, 480) };   // [122 · regras 82/96/55] o punho ao lado do peito, o antebraço vindo de dentro (fora da caixa da chave, que fica em pé)
// a mão esquerda estendida, palma PARA CIMA, para quem está à esquerda (regra 58: "você", o "pai" que acolhe)
const PALMA_EC = { ...ikBaixo(-1, 96, 560), concha: 'e' };
// a mão direita estendida, palma PARA CIMA, para quem está à direita
const PALMA_DC = { ...ikBaixo(1, 504, 560), concha: 'd' };
// a mão no peito DEITADA (regra 183), cotovelo junto do corpo (de 105: PEITO_S); cabeça um pouco baixa
// a mão esquerda na argola da folha (alvo vindo da projeção da argola no cartão, ramo fixo do cotovelo para FORA e para baixo: regra 48)
function maoNaArgola(k, lado, sdMao) { const A = argola(lado), [u, v] = uvVis(k, A); return { ...ikBaixo(sdMao, u, v), _alvo: A }; }   // [122 · regras 4/132] o cotovelo para BAIXO (nunca braço em T)
// ——— a CHAVE no ombro: a pega na mão direita (à frente do peito, mais alta que no CHAVE_PEITO) e a haste deitada SOBRE o ombro direito, indo para TRÁS e para fora
//     (o palhetão atrás do ombro, longe do rosto: regra 132; nada atravessa o pescoço: regra 70) ———
const CHAVE_OMBRO_MAO = CHAVE_PEITO;   // [122 · revisão 1] a MESMA pose do 09/10 (o braço sai do ombro, o cotovelo baixo): só a chave deita na diagonal sobre o ombro
function chaveMaoPose(k, kOmbro = 0, dU = 165, dV = 165) { const po = _pose[k], [u, v] = bracoPos(po.arms, 1).mao, Hm = poseCartao(k, u, v), A = frente(Hm, 0.06);
  // em pé: a haste para CIMA (um pouco para fora); no ombro: a direção do punho até o ponto do ombro (430, 432) e um pouco para trás
  const up = poseCartao(k, u + 105, v - 150).sub(poseCartao(k, u, v)).normalize(), dO = poseCartao(k, u + dU, v - dV).sub(Hm).normalize().addScaledVector(atras(V3(0, 0, 0), 1), 0.5).normalize();   // no ombro: na diagonal, para fora e para trás (longe do rosto e da orelha: regra 132)
  return { A, d: up.clone().lerp(dO, sm(kOmbro)).normalize() }; }
// [122 · revisão 2] dU/dV: a inclinação da chave no ombro (165/165 = a diagonal; 70/200 = mais em pé, para não passar da borda nos planos abertos do fim)
function chaveNaMao(k, kOmbro = 0, dU = 165, dV = 165) { const { A, d } = chaveMaoPose(k, kOmbro, dU, dV); poeChave(A, d); _chaveDe = k; return A; }
// a chave da MESA para a MÃO (ks 0 → 1): a pega e a direção andam juntas (nenhum salto, regra 47)
const CHAVE_PEGA_MESA = () => CHAVE_SUP.clone(), CHAVE_DIR_MESA = CHAVE_DIR_SUP;   // [122 · revisão 1] a chave em pé no suporte
function chaveTroca(k, ks, uG = null) { const M = chaveMaoPose(k, 0), q = sm(ks), off = uG ? CHAVE_PEGA_MESA().sub(frente(poseCartao(k, ...uG), 0.06)) : V3(0, 0, 0); poeChave(M.A.clone().addScaledVector(off, 1 - q), CHAVE_DIR_MESA.clone().lerp(M.d, q).normalize()); _chaveDe = k; }   // gira direto da mesa para a inclinação da mão (35° para fora: nem varre a borda nem chega ao rosto)
// as PEGAS do manto dobrado pousado na mesa (mundo): o ponto 0 e o I_PEGA do F_DOBRA, no plano que encara a câmera
function pegasMesa() { const A = MANTO_MESA(), yaw = Math.atan2(cam.position.x - A.x, cam.position.z - A.z), Rv = V3(Math.cos(yaw), 0, -Math.sin(yaw));
  return [F_MESA[0], F_MESA[I_PEGA]].map(([x, y]) => A.clone().addScaledVector(Rv, x).add(V3(0, y, 0))); }
// o manto dobrado entre as MÃOS de k (km = 0) e POUSADO na mesa (km = 1): a âncora e os 60 pontos andam juntos (as mãos encostadas nas pegas o tempo todo)
function mantoMesaTroca(k, km) { const [Lm, Rm] = _maos[k], M = ancoraNaMao(Lm, Rm, 0), At = MANTO_MESA(), A = M.A.clone().lerp(At, km);
  const yaw = Math.atan2(cam.position.x - A.x, cam.position.z - A.z), Rv = V3(Math.cos(yaw), 0, -Math.sin(yaw)), d1 = M.A.clone().sub(A), d2 = At.clone().sub(A);
  const F = M.F.map((p, i) => [lerp(p[0] + d1.dot(Rv), F_MESA[i][0] + d2.dot(Rv), km), lerp(p[1] + d1.y, F_MESA[i][1] + d2.y, km)]);
  poeManto(A, F, null, 0); _mantoDe = km < 1 ? k : null; _mantoMesa = km >= 1; if (km < 1) _mantoMao = { k, ab: 0 }; }
// a luz que FALA na RUA: o mesmo feixe, entrando pelo CÉU de fora do quadro e pousando ALÉM da muralha (o pé escondido pelo muro; nunca atrás de uma cabeça)
const luzMuro = (x, o = FEIXE_O, kd = 1) => feixeEm(V3(x, 4.75, -34), o, kd);
let _chaveDe = null, _chaveMesa = false;
// estado das regras próprias [122] (zerado a cada quadro no render)
let _luzFala = false, _luzPara = null, _tira = null, _veste = null, _pegaChave = null, _portaG = null, _estacaK = null, _cabisbaixo = null, _confia = null, _ombroK = null;
// ——— [122 · revisão 1] ———
// as mãos nas PONTAS do manto aberto à altura do ombro (o cotovelo baixo, junto do corpo) e as mãos pousadas na bancada (cada uma do seu lado do pano)
const CAPA_M = { ...ikBaixo(-1, 150, 480), ...ikBaixo(1, 450, 480) };
const mesaMaos = k => { const [a, b] = pegasMesa(); return { ...ikBaixo(-1, ...uvVis(k, a)), ...ikBaixo(1, ...uvVis(k, b)) }; };
// a chave NA FECHADURA: a pega na mão direita, a haste deitada para a direita até a placa (a ponta entra nela)
function chaveFechadura(k, q) { const M = chaveMaoPose(k, 1), d = FECHADURA.clone().sub(M.A).normalize(); poeChave(M.A, M.d.clone().lerp(d, sm(q)).normalize()); _chaveDe = k; }
const pontaChave = () => CHAVE_G.localToWorld(V3(0, CHAVE_L + 0.13, 0));
// a mão no peito AUDITADA em todos os que fazem o gesto (regra 183): [nomes] e desde quando
let _peito122 = null;
// a mão direita fechada SOB o queixo (o desenho maoQueixo do toon2: punho em (322, 472), o cotovelo para baixo, junto do corpo): os ângulos iguais para a AUDIT
const QUEIXO_C = ikRamo(1, 322, 472, 1);
// [122 · revisão 1] o braço GIRA entre duas poses (o ângulo do ombro e o do antebraço, cada um em linha reta): o cotovelo fica embaixo, junto do corpo, e o antebraço
//   passa POR FORA (nunca cruza o peito nem abre a asa: é o caminho de subir as mãos às pontas da capa e de descê-las até a bancada)
const angBraco = (P, sd) => { const p = { armL: P.armL ?? 0.3, bendL: P.bendL ?? -0.3, armR: P.armR ?? 0.3, bendR: P.bendR ?? -0.3 }; return sd < 0 ? [-p.armL, -p.armL - p.bendL] : [p.armR, p.armR + p.bendR]; };
function giro(X, Y, k) { k = clamp(k); const o = {}; for (const sd of [-1, 1]) { const a = angBraco(X, sd), b = angBraco(Y, sd), a1 = lerp(a[0], b[0], k), a2 = lerp(a[1], b[1], k); Object.assign(o, sd < 0 ? { armL: -a1, bendL: a1 - a2 } : { armR: a1, bendR: a2 - a1 }); } return o; }
// "como assim?": as duas palmas abertas para cima, BAIXAS, ao lado do quadril (o cotovelo junto do corpo: nada de T)
const PERG2 = { ...ikBaixo(-1, 110, 610), ...ikBaixo(1, 490, 610), concha: true };
