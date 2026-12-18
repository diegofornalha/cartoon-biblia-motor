// ═════════ [132] lugares, posições, poses e estado (Ezequiel 33,7-9: o ATALAIA) ═════════
// (regra 191: nenhum desenho novo) a RUA de Jerusalém de 110/115/122/127 (o trecho aberto em RX) e a TORRE DO ATALAIA: a CIDADE DE MURALHA de 085 (a mesma função
//   cidade(): muro com ameias, as DUAS TORRES com ameias em volta do topo, o portão em arco escuro e as casas por cima), posta num lugar longe de tudo (x = 2400) com o
//   chão de terra batida, a ESTRADA de terra (estrada(), de 091) ao longo da muralha, os morros, as oliveiras e os arbustos de sempre. Ezequiel fica NO TOPO da torre
//   da direita (o patamar de 2,6 × 2,6 m a 6,0 m do chão, entre as ameias: o pé no patamar, nunca dentro de pedra — a AUDIT do OBST confere, regra 17)
const TWX = 2400, TWZ = -6;
const TORRE = [TWX + 4.2, TWZ + 0.2], TORRE_Y = 6.0;          // o centro do patamar da torre da DIREITA e a altura dele
const EZ_T = [TORRE[0] + 0.475, TORRE[1] + 0.52];            // onde Ezequiel fica no alto da torre: NO VÃO entre as duas ameias da frente (x 0,275–0,675 do centro), 0,15 m atrás delas
const AT132 = TORRE_Y + 1.3;                               // a altura do alvo de câmera do rosto/peito de quem está lá em cima
const ESTR_Z = TWZ + 9.0;                                   // o eixo da ESTRADA (larga 2,6 m) diante da muralha
const _n0Torre = scene.children.length;
{ add(scene, new THREE.Mesh(box(110, 0.06, 110), toon('#ffffff', { map: terraTx('#d8bc88', 18) })), TWX, 0, TWZ + 10, 0);
  cidade(TWX, TWZ, 1.0, 60, false, true);   // SEM as casas por cima do muro (os telhados entravam fatiados nas bordas dos planos abertos: regra 68)
  estrada(TWX - 50, TWX + 50, ESTR_Z, 2.6);
  morros(TWX, -90, 6, 190); morros(TWX + 10, 75, 6, 190);   // (os morros também do lado de FORA: o fundo de quem está na estrada olhando para longe)
  oliveira(TWX - 16, TWZ + 15, 1.1); oliveira(TWX + 19, TWZ + 16, 1.05); arbusto(TWX - 9.5, TWZ + 4.0, 1.1); arbusto(TWX + 13.5, TWZ + 4.5, 1.0); }
// a torre e as ameias dela entram no OBST (regra 17: cartão dentro de objeto) e nas ARESTAS (regra 109); (esta cidade não tem as casas por cima do muro)
const TORRE_M = [], CASAS_MURO2 = [], TORRES2 = [-1, 1].map(sg => [TWX + sg * 4.2, TWZ + 0.2, 2.6, 6.0, 2.6]);
for (const m of scene.children.slice(_n0Torre)) { if (!m.isMesh || !m.geometry || !m.geometry.parameters) continue; const p = m.geometry.parameters, P = m.position;
  if (Math.abs(P.x - TORRE[0]) < 1.4 && Math.abs(P.z - TORRE[1]) < 1.4 && P.y > 2) TORRE_M.push(m); }
TORRE_M.forEach((m, i) => OBST.push({ m, o: i ? 'a ameia da torre' : 'a torre' }));
CASAS_A.push(...TORRES2, ...CASAS_MURO2, [TWX, TWZ + 0.72, 2.0, 2.3, 0.06]);
// ——— posições ———
const B0 = RX + 1.0;                                   // o trecho ABERTO da rua de Jerusalém (de 127)
const EP2 = [B0 - 0.35, 0.3];                            // 01/02/06: Ezequiel na rua
const POVO = { cort1: [B0 + 0.4, -0.2], pv1: [B0 + 1.4, 0.1], pv3: [B0 + 2.35, -0.25] };   // o POVO a quem ele fala (à DIREITA dele, desencontrado em profundidade)
const EE2 = [TWX + 9.5, ESTR_Z - 0.3];                  // 15/17/18: Ezequiel na ESTRADA, à direita do portão (desceu da torre)
const IMP_Z = ESTR_Z + 0.25;                            // o ímpio anda pelo meio da estrada
const SEED132 = { ezequiel: 4, impio: 7 };
Object.assign(SEED, SEED132);
// ——— poses [132] (todas de poses já aprovadas) ———
// "avisar"/"fala com alguém": a palma PARA CIMA estendida para quem ouve (regras 58/75); o cotovelo baixo. D = para a direita da tela, E = para a esquerda
const FALA_D = { ...SOLTO_O, ...ikBaixo(1, 470, 610), concha: 'd' };      // (de 127, aprovado)
const FALA_E = { ...SOLTO_O, ...ikBaixo(-1, 130, 610), concha: 'e' };
// "a conta cai na sua mão": as duas mãos em CONCHA, cada uma do seu lado (regra 85), à frente da barriga, baixas e longe da barba (regra 199): ele olha para elas
const MAOS_OLHA = { ...SOLTO_O, ...ikBaixo(1, 480, 590), concha: 'd' };   // [revisão v133] UMA mão, a direita, em concha À FRENTE do corpo (palma para cima, um pouco para o lado dela, o cotovelo BAIXO, longe da barba): "na sua mão", e ele olha para ela
// "como assim?": as duas palmas abertas para cima, baixas, ao lado do quadril (o PERG2 de 122/127, aprovado)
const SERIO = PERG2;
const abreMaos = k => { k = clamp(k); return { ...angCaminho(SOLTO_O, MAOS_OLHA, k), ...(k > 0.5 ? { concha: 'd' } : {}) }; };
// [revisão v133] SEM a mão na boca: o desenho dela caía no queixo e lia "coçar a barba". "Ficar quieto" é a boca fechada e o rosto que VIRA para longe da estrada
// estado das regras próprias [132] (zerado a cada quadro no render)
let _contra132 = null, _quieto132 = null, _aviso132 = null, _olhaMaos132 = null, _torre132 = null, _vira132 = null;
