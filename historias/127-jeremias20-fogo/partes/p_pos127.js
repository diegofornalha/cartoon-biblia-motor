// ═════════ [127] posições, poses e efeitos (a RUA de Jerusalém de 110/115/122: o trecho aberto em RX, e a FRENTE DA CASA de barro com a PORTA escura em PORTA_C) ═════════
// o trecho ABERTO da rua (01–04: Jeremias sozinho, a muralha longa ao fundo) e a frente da casa (05–15: o povo que zomba à direita da porta; a porta é a casa dele)
const B0 = RX + 1.0;                           // o trecho ABERTO da rua (a muralha longa ao fundo, sem quina de casa: a casa de barro fica à ESQUERDA, x < HX + 3,9)
const J1 = [B0 + 0.1, 0.3];                    // 01: Jeremias anda pela rua (de J1.x + 0,95 até J1.x − 0,80)
const JP = [B0 - 0.5, 0.3];                    // 02–09/14/15: onde ele para (o fim da caminhada do 01), com o POVO à direita
const POVO = { cort1: [B0 + 0.4, -0.2], pv1: [B0 + 1.4, 0.1], pv3: [B0 + 2.35, -0.25] };   // o POVO que zomba (desencontrado em profundidade: regra 35)
const JD = [HX + 1.2, -0.85];                  // 11–13: Jeremias diante da parede de barro da casa dele (a 2,7 m da porta e da quina: nenhuma aresta atrás da cabeça, regra 109;
                                               //   a parede clara mantém o brilho do quadro perto do da rua: a porta escura derrubava o brilho 145 → 76 no corte, regras 15/99)
const JF = [B0 - 0.5, 0.35];                  // 14/15: Jeremias volta e fala de novo, um passo mais perto do povo
const SEED127 = { jeremias: 3 };
Object.assign(SEED, SEED127);
// ——— poses [127] ———
// "tu": a mão ESQUERDA estendida, palma PARA CIMA, para o lado da luz (regras 58/75); o cotovelo baixo
const TU_J = { ...SOLTO_O, ...ikBaixo(-1, 100, 556), concha: 'e' };
// "chega": a palma DIREITA à frente do peito (o "não" da regra 3), o cotovelo junto do corpo
const CHEGA = { ...SOLTO_O, ...ikBaixo(1, 312, 518), palmas: 'd', palmasK: 0.5 };   // o "não" aprovado (o NAO_AM de 107, igual) (regra 3 · Z11): a palma DIREITA à frente do peito, o cotovelo junto do corpo, os dedos longe do queixo
// o CLAMOR para a cidade: o braço ESQUERDO estendido, quase reto, na linha do ombro para a cidade (regra 173: apontar para longe com o antebraço na diagonal, longe
//   da cabeça; nunca W, L, T ou "<"), a mão à altura do ombro (v 462: nunca acima dele, regra 36), o DEDO para a cidade (a palma vertical leria "pare"/"oi")
const CLAMA = { ...SOLTO_O, ...ikBaixo(-1, -24, 470), dedoE: true };   // a mão a 238 px do ombro (o braço tem 240): quase reto
// quem ZOMBA aponta para Jeremias com o dedo da mão do lado dele, à altura do PEITO (nunca acima do ombro, nunca perto do rosto de ninguém) e o cotovelo baixo
const ZOMBA_E = { ...SOLTO_O, ...ikBaixo(-1, 120, 552), dedoE: true };   // aponta para a ESQUERDA da tela (Jeremias à esquerda do povo)
// "sério isso?": as duas palmas abertas para cima, baixas, ao lado do quadril (o PERG2 de 122, aprovado)
const SERIO = PERG2;
// a mão DIREITA cobre a BOCA: o braço da frente (bracoFrente) por cima do rosto, a mão na faixa da boca (u 300–330, v 384–400: a dispensa do W13b é a mesma de comer/beber)
const BOCA = { ...SOLTO_O, maoBoca: true };
// [127 · revisão 1] a mão SOBE à boca e DESCE dela pela maoBoca ANIMADA (toon2: 0 < k < 1), não mais pelo braço do ik "alinhado" + troca num quadro (aquilo saltava
//   ~190 px num quadro e passava por um antebraço erguido ao lado do ombro e por um braço aberto na altura do cinto). O braço parte do braço SOLTO do ik (k = 0), sobe
//   PELA FRENTE do corpo com o cotovelo junto do tronco (o ponto do meio: cotovelo 432,580, mão 388,548) e chega ao desenho da [035] (k = 1)
//   sobe: k = x² (devagar no começo, chega à boca sem frear: a borda da barba é cruzada em ≤ 2 quadros, a dispensa da W13b para o braço da frente)
//   desce: k = (1 − x)² (sai da frente do rosto depressa, desacelera junto do corpo)
const bocaK = k => k >= 1 ? BOCA : k > 0 ? { ...SOLTO_O, maoBoca: k } : { ...SOLTO_O };
// [revisão 1] metade linear + metade suave: a velocidade máxima fica em 1,25× a média (o quadrado dava 2×: a mão SALTAVA > 5% no close)
const eBoca = (t, a, b) => { const s = clamp((t - a) / (b - a)); return 0.5 * s + 0.5 * sm(s); };
const bocaSobe = (t, a, b) => bocaK(eBoca(t, a, b));
const bocaSai = (t, a, b) => bocaK(1 - eBoca(t, a, b));
// no plano médio (11) a chegada acelera (k = s²): a mão passa rente à barba por no máximo 2 quadros (W13b) e o passo na tela fica < 5% (o cartão é menor)
// no close mais fechado (14) a saída em velocidade quase constante (giroK, abaixo): sai da barba em ≤ 2 quadros e passa a frente da virilha em ≤ 3
const bocaSaiR = (t, a, b) => bocaK(1 - giroK(t, a, b));
const bocaSobeQ = (t, a, b) => bocaK(clamp((t - a) / (b - a)) ** 2);
// as duas mãos: a ESQUERDA deitada alta no peito (PEITO_JR, regra 183) e a direita na boca (segura a palavra)
// a mão ESQUERDA deitada no peito, um pouco mais alta que o PEITO_B de 122 (v 482 em vez de 490): com o rosto erguido (ergue ≤ 0,3) ela fica ≥ 2/3 do cinto ao queixo (M2)
//   e abaixo da gola (v ≥ 470, V11)
const PEITO_JR = { ...SOLTO_O, ...ikBaixo(-1, 298, 482) }, peitoJR = k => gesto(PEITO_JR, k);
// [revisão 1] a esquerda sobe ao peito pelo caminho de gesto() (o cotovelo PARADO junto do flanco, o antebraço gira para dentro e para cima; depois a mão sobe reta
//   ao peito, no ramo do cotovelo fixo), mas com o giro em velocidade constante (giroK) em vez do sobeCubo: no close o sobeCubo andava 7% da largura num quadro
//   (> 5%) e, devagar, a mão ficava > 3 quadros na frente da virilha. kg = o giro (0–1), kr = a subida reta (0–1)
function giroPara(sd, alvo, P) {   // sd = o lado; alvo = a mão no fim (u, v); P = a pose final (com palmas etc.)
  const E = bracoPos(SOLTO_O, sd), f0 = Math.atan2(E.mao[0] - E.cot[0], E.mao[1] - E.cot[1]), a0 = Math.atan2(E.cot[0] - OMBRO[sd], E.cot[1] - 455);
  const a2 = sd * Math.asin(44 / 120), e2 = 455 + Math.cos(a2) * 120, f1 = -sd * Math.acos(clamp((535 - e2) / 120, -1, 1));   // o cotovelo abre só até 44 px para fora do ombro (o QUADRIL acusa ≥ 45)
  const P1 = { ...SOLTO_O, ...angDe(sd, a2, f1) }, H1 = bracoPos(P1, sd).mao, r1 = ramoDe(P1, sd);
  return (kg, kr) => { if (kr >= 1) return { ...P }; if (kg <= 0) return { ...SOLTO_O };
    if (kr <= 0) return { ...SOLTO_O, ...angDe(sd, lerp(a0, a2, kg), lerp(f0, f1, kg)) }; return { ...SOLTO_O, ...ikRamo(sd, lerp(H1[0], alvo[0], kr), lerp(H1[1], alvo[1], kr), r1), ...(kr > 0.5 && P.palmas ? { palmas: P.palmas } : {}) }; }; }
const peitoGiro = giroPara(-1, [298, 482], PEITO_JR);
// [revisão 1] o "chega" do 10 pelo mesmo caminho (a direita: giro 28,64–28,90, sobe reta (17 px) 28,91–29,04, antes de "chega" (29,19); fica até 29,64; desce reta 29,64–29,94 e desgira
//   29,94–30,11, já no 11 — a descida atravessa o corte, sem salto: o close do 10 andava 15% da largura num quadro com gesto() em 0,35 s). kr = o quanto a palma está no lugar
const chegaGiro = giroPara(1, [312, 518], CHEGA);
const chegaKr = t => t < 29.4 ? ease(t, 28.91, 29.04) : 1 - ease(t, 29.64, 29.94);
const chegaArms = t => t < 29.4 ? chegaGiro(giroK(t, 28.64, 28.9), chegaKr(t)) : chegaGiro(1 - giroK(t, 29.94, 30.11), chegaKr(t));
// o giro em velocidade CONSTANTE (só 15% de cada ponta acelera/freia): a mão atravessa a frente da virilha em ≤ 3 quadros sem passar de 5% da largura por quadro
const giroK = (t, a, b) => { const s = clamp((t - a) / (b - a)), e = 0.15, v = 1 / (1 - e); return s < e ? v * s * s / (2 * e) : s > 1 - e ? 1 - v * (1 - s) ** 2 / (2 * e) : v * (s - e / 2); };
const PEITO_BOCA = { ...PEITO_JR, maoBoca: true };
// fala de novo, sereno: a mão DIREITA estendida para o povo (à direita), palma PARA CIMA (regra 75)
const FALA_D = { ...SOLTO_O, ...ikBaixo(1, 470, 610), concha: 'd' };   // a palma à frente do quadril, sem chegar perto do contorno de quem escuta (W13)
// ——— o FOGO no coração: um brilho QUENTE e macio ATRÁS do peito (o pool 'q', atrás do cartão: regras 13/194; nenhuma chama, nada pintado no cartão) que CRESCE;
//     k 0..1 = o tamanho (o topo dele nunca passa do queixo: a AUDIT F3 mede), pulso = a respiração do brilho (só tamanho, ±4%) ———
let _fogo127 = null;
// as camadas medidas NO CARTÃO (u, v em px): [v do centro, meia-altura VISÍVEL, meia-largura, opacidade]; o degradê é linear até a borda, a AUDIT F2 considera o topo
//   visível a 85% do raio: a altura do sprite é 2·meia-altura/0,85, de modo que o topo visível fique em v − meia-altura (nunca acima de v 450: o queixo é v 430)
function fogoPeito(k, kk, pulso = 0) { if (!cards[k].m.visible || kk <= 0.01) return; const f = 1 + 0.04 * pulso, ms = [];
  const camadas = [[525, (40 + 30 * kk) * f, (90 + 80 * kk) * f, 1.0], [548, (55 + 35 * kk) * f, (140 + 110 * kk) * f, 0.75]];   // [revisão 1] o centro no PEITO (v 525), o topo visível ≤ v 446
  for (const [v, hv, hw, o] of camadas) { const C = poseCartao(k, 300, v), Ct = poseCartao(k, 300, v - hv), Cl = poseCartao(k, 300 - hw, v), P = atras(C, 0.14);
    const hW = 2 * C.distanceTo(Ct) / 0.85, wW = 2 * C.distanceTo(Cl) / 0.85;
    const m = glowT('q', P.x, P.y, P.z, wW, o * Math.min(1, 0.6 + 0.6 * kk), hW); if (m) { m.userData.dono = k; ms.push(m); } }
  if (kk > 0.25) _brilhoPeito.push(k); _fogo127 = { k, kk, ms }; }
// o braço DIREITO de P sobre a pose-base (a esquerda fica a da base: a mão no peito), com o braço da frente quando P o pede
const dirEm = (base, P) => ({ ...base, armR: P.armR, bendR: P.bendR, ...(P.maoBoca ? { maoBoca: P.maoBoca } : {}) });
// estado das regras próprias [127] (zerado a cada quadro no render)
let _contra127 = null, _clama127 = null, _zomba127 = null, _boca127 = null, _escuta127 = null, _luz127 = null;
