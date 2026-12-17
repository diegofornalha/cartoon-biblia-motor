// ═════════ [116] posições, poses e efeitos ═════════
const M_NAZ = [HX + 0.45, -0.9];                 // Maria no pátio de casa em Nazaré (a rua de 110), à direita da porta (a porta fica longe da cabeça: regra 109)
const MP = [PX + 3.0, 1.0];                      // o caminho no monte (a travessia do 02a)
const I0 = [PX + 20.2, -3.6], M1 = [PX + 19.15, -3.45];   // o pátio da casa de Zacarias: Isabel à DIREITA, Maria à ESQUERDA (a porta da casa fica à esquerda, fora dos planos a dois)
const MP_FIM = [PX + 4.4, 1.4];                  // o caminho do monte no fim (a luz dourada da tarde)
const FG = [DX - 3.2, 0.6];                      // a travessia do deserto
// as mãos (cada uma do seu lado do meio: regras 77/85; o cotovelo baixo, junto do corpo: regras 4/197)
const OI_D = { ...SOLTO_O, ...ikBaixo(1, 520, 545), concha: 'd' };
const OI_E = { ...SOLTO_O, ...ikBaixo(-1, 80, 545), concha: 'e' };   // [r4] o espelho da OI_D: a palma ESQUERDA aberta para o lado (o humilde para o cesto, no 16); a direita SOLTA            // "oi": a palma DIREITA para cima, estendida para Isabel (regras 58/75)   [r3 · 1] a OI_B da r2 (a esquerda em 'L') saiu: a esquerda fica SOLTA, pendurada
const TU_I = { ...SOLTO_O, ...ikBaixo(-1, 80, 548), concha: 'e' };              // Isabel: a palma ESQUERDA para cima, estendida para Maria
const BARRIGA_D = { ...SOLTO_O, ...ikRamo(1, 316, 612, 1) };   // [revisão v117 r3 · 1] a mão DIREITA pousada EM CIMA da barriga, na frente (o antebraço deitado sobre ela, o cotovelo junto do corpo: 41 px fora do ombro, < 45 da 'mão no quadril'; v 612: acima da 'virilha' (v > 615)); a ESQUERDA é a SOLTO_O aprovada, pendurada ao longo do corpo
// [r3 · 1] da mão NA barriga para um gesto mais alto (oi, mãos abertas): passa pela SOLTO_O (o braço quase reto, onde os dois ramos do cotovelo se encontram), senão o
//   ramo do gesto aplicado à mão na barriga joga o cotovelo para cima e para dentro (o braço em 'Z')
// [r3 · 1] o braço DIREITO entre a mão solta e a mão NA barriga anda pelos ÂNGULOS (o cotovelo fica junto do corpo, ≤ 42 px fora do ombro: a mão desliza pela barriga,
//   nunca o cotovelo para fora da 'mão no quadril'); o esquerdo segue a reta de sempre
const barK = (A, B, k) => { const o = reta(A, B, k), a = _angPad(A), b = _angPad(B); k = clamp(k); o.armR = lerp(a.armR, b.armR, k); o.bendR = lerp(a.bendR, b.bendR, k); return o; };
const viaSolto = (A, B, k) => k < 0.5 ? barK(A, SOLTO_O, 2 * k) : reta(SOLTO_O, B, 2 * k - 1);
const MAOS_BARRIGA = { ...ikBaixo(-1, 182, 690), ...ikBaixo(1, 418, 690) };   // (o braço quase RETO: a mão pousa no lado de baixo da barriga, o cotovelo sob o ombro: nunca 'mão no quadril', regra 4)     // as duas mãos nos LADOS da barriga, cada uma do seu lado
const COLO = { ...ikBaixo(-1, 182, 690), ...ikBaixo(1, 418, 690) };            // o bebê no COLO: as mãos sob as pontas da manta, os braços quase retos (nunca cotovelo para fora nem antebraços em X: regras 4/197)
const MOEDAS_R = { ...SOLTO_O, ...ikBaixo(1, 470, 540) };                      // o rico com as moedas na palma direita, à frente
const VAZIAS = { ...ikBaixo(-1, 128, 540), ...ikBaixo(1, 472, 540), concha: true };   // as MÃOS VAZIAS: as duas palmas para cima, abertas
// a SAUDAÇÃO: a mão ESQUERDA de Isabel e a DIREITA de Maria se encontram no meio, à altura do peito (as cabeças longe: regra 195)
const SAUDA_M = { ...SOLTO_O, ...ikBaixo(1, 552, 560) }, SAUDA_I = { ...SOLTO_O, ...ikBaixo(-1, 50, 556) };
// as 12 ESTRELAS da coroa num ARCO acima da cabeça (centro no meio da cabeça, raio 245 px do cartão), da esquerda para a direita; acendem uma a uma a partir de t0
const COROA_C = [300, 262], COROA_R = 248;
function coroa(k, t, t0) { const n = COROA.length, s = cards[k].m.scale.x;
  COROA.forEach((A, i) => { const k1 = t0 ? ease(t, t0 + i * 0.038, t0 + i * 0.038 + 0.1) : 1; if (k1 <= 0.01) return; const a = Math.PI * (1.02 + 0.96 * i / (n - 1));
    const P = frente(poseCartao(k, COROA_C[0] + COROA_R * Math.cos(a), COROA_C[1] + COROA_R * Math.sin(a)), 0.03); poeAdereco(A, P, '#ffffff', 'e'); A.m.scale.setScalar(s * k1); A.m.updateMatrixWorld(); }); }
// as TRÊS LUAS do céu (os três meses), separadas, no alto, presas à câmera do plano
const LUAS_NDC = [[-0.52, 0.75], [0.02, 0.67], [0.5, 0.71]];   // [revisão v117 · 10] mais altas e DESALINHADAS, longe do topo do muro
function luas3() { LUAS3.forEach((A, i) => { const d = V3(LUAS_NDC[i][0], LUAS_NDC[i][1], 0.5).unproject(cam).sub(cam.position).normalize(); poeAdereco(A, cam.position.clone().addScaledVector(d, 60), '#ffffff', 'l'); }); }
// as estrelas da promessa a Abraão (as 7 de 087/091, presas ao céu da câmera), longe da cabeça dele (E1)
const ESTR_AB = [[-0.7, 0.84], [0.62, 0.8], [-0.3, 0.62], [0.74, 0.46], [-0.78, 0.38], [0.16, 0.9], [0.4, 0.62]];
const SEED116 = { maria: 59, isabel: 61, mulher: 67, rico: 71, pobre: 73, abraao: 79 };
Object.assign(SEED, SEED116);
// a pessoa k em x, z cabe INTEIRA na largura do quadro (os ±0,47 m que o audit.mjs mede, com 2% de folga)?
const dentroX = (k, x, z) => { const s = (cards[k] ? cards[k].m.scale.x : 1) * 0.47, a = proj(x - s, 1.0, z)[0], b = proj(x + s, 1.0, z)[0]; return Math.min(a, b) > -0.98 && Math.max(a, b) < 0.98; };
// a mão DEITADA no peito para quem usa véu/capuz (o PEITO_S de 115 ficava baixo e perto do queixo do capuz): mais alta e um pouco para o lado
const PEITO_C = { ...SOLTO_O, ...ikBaixo(-1, 280, 484) };
// a mão vai ao PEITO em linha reta, o cotovelo para BAIXO (ikBaixo em cada passo: nunca passa pela 'mão no quadril' com o cotovelo para fora)
const _PE0 = bracoPos(_angPad(SOLTO_O), -1).mao;
const PEITO_K = k => ({ ...SOLTO_O, ...ikBaixo(-1, lerp(_PE0[0], 298, clamp(k)), lerp(_PE0[1], 496, clamp(k))) });
// [revisão v117 · 2] a LUA debaixo dos pés: o TOPO dela encosta na SOLA (v 985 do cartão), 0,3% da altura abaixo, centrada (medida na tela, como a S5 confere)
// (a SUPERFÍCIE da lua sob os pés = o fundo do arco de dentro do crescente, no meio: y 115 de 200 da textura; as pontas sobem dos lados dos pés)
const luaTopo = B => B.y0 + 0.575 * (B.y1 - B.y0);
function luaNosPes(k, s = 1) { const pe = poseCartao(k, 300, 985); poeAdereco(LUA_PE, frente(pe, 0.04), '#ffffff', 'l'); LUA_PE.m.scale.setScalar(s); LUA_PE.m.updateMatrixWorld();
  for (let i = 0; i < 4; i++) { const B = bbTela(LUA_PE.m), P = SPx(pe), ppm = fPx() / cam.position.distanceTo(LUA_PE.m.position), ey = P[1] - luaTopo(B), ex = P[0] - B.cx;
    LUA_PE.m.position.addScaledVector(V3(0, 1, 0).applyQuaternion(cam.quaternion), -ey / ppm).addScaledVector(camR(), ex / ppm); LUA_PE.m.updateMatrixWorld(); } }
// [revisão v117 · 5] o DRAGÃO maior (~27% da altura), de perfil, LONGE da mulher, embaixo à direita, meio nas nuvens
const DRAG_P = [1.45, -2.2, -6], DRAG_S = 0.255;
//   (o cesto não fica mais nas mãos do humilde: a pegada com as duas mãos fazia a pose em "W")
const C16_D = 9.3, C16_DX = 1.165, C16_AL = -0.455;   // [r4] o 16: a distância da câmera e o cesto ao LADO do humilde (m, para fora)
const CESTO_CHAO = 1.92;   // [revisão v117 r2/r3] o cesto do 16 POUSADO no chão aos pés do humilde (0,63 × 0,46 m, ≥ 10% da altura)
