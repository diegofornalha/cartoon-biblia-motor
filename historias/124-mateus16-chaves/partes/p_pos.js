// ═════════ [124] posições, poses e efeitos (Cesareia de Filipe: a rua de 110/119 em x = 1600 e a PEDRA à direita, ao fundo) ═════════
// o GRUPO parado (vista de cima, câmera em +z): Jesus no meio e um pouco atrás; PEDRO à frente e à direita dele; d3 à frente e à esquerda; d4 atrás, à direita
//   (em arco, nunca em fileira: regras 35/184; as cabeças separadas na projeção: regra 195)
const J = [RX + 0.65, -0.3], PE = [RX + 1.7, 0.3], D3 = [RX - 0.3, 0.5], D4 = [RX + 2.65, -0.55];   // ~1,05 m entre os cartões: as cabeças desenhadas (largas) nunca se cobrem (regras 188/193)
// andando (planos 01–02) o grupo vai SOLTO, em profundidades diferentes (nada de fileira: regras 35/184): Jesus na frente; na parada (02) cada um vai para o seu lugar
const GRUPO = { jesus: J, pedro: PE, d3: D3, d4: D4 };
const SEED124 = { jesus: 1, pedro: 11, d3: 17, d4: 19 };
Object.assign(SEED, SEED124);
// ——— poses (todas de base aprovada: ikBaixo/ikFora/ikRamo com o cotovelo BAIXO; palma PARA CIMA nas falas: regras 58/75) ———
const FALA_JD = { ...SOLTO_O, ...ikBaixo(1, 480, 562), concha: 'd' };     // a palma DIREITA para cima, para quem está à direita (de 119)
const FALA_JE = { ...SOLTO_O, ...ikBaixo(-1, 120, 562), concha: 'e' };    // a palma ESQUERDA para cima, para quem está à esquerda (de 119)
const MOSTRA_D = { ...SOLTO_O, ...ikFora(1, 545, 560), concha: 'd' };     // "sobre esta pedra": o braço direito estendido para a PEDRA (à direita), palma para cima, à altura do peito
// a CHAVE na mão: Jesus a mostra na palma direita (FALA_JD) e Pedro a recebe e guarda na mão ESQUERDA
const RECEBE_PE = { ...SOLTO_O, ...ikBaixo(-1, 110, 610), concha: 'e' };   // a concha ESQUERDA estendida para Jesus (à esquerda), palma para cima (regra 32)
// [revisão v125 2/3] os braços que DOBRAM PELO COTOVELO: o braço de cima fica como o SOLTO (cotovelo baixo, colado ao lado do corpo: (178,570) / (421,570))
//   e só o antebraço sobe, girando no cotovelo (a mão traça um arco, nunca passa no quadril nem abre o cotovelo: regras 197/Q e o "<" do C1)
const dobra = (sd, v) => { const ey = 455 + Math.cos(0.3) * 120, dy = v - ey, dx = Math.sqrt(Math.max(0, 120 * 120 - dy * dy)), a2 = Math.atan2(-sd * dx, dy);
  return sd < 0 ? { armL: 0.3, bendL: -0.3 - a2 } : { armR: 0.3, bendR: a2 - 0.3 }; };
const PEITO_PE = { ...SOLTO_O, ...dobra(-1, 520) };   // a chave diante do PEITO (mão em v 520, à frente do corpo, abaixo da barba), o cotovelo baixo e colado
const GUARDA_PE = { ...SOLTO_O, ...dobra(-1, 488) };   // "guardado": a mão junto do peito, abaixo da barba (0,68 do cinto ao queixo: _maoPeito declarado no 22)
const arco = (A, B, k) => { k = clamp(k); const o = { ...(k > 0.5 ? B : A) }; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n], B[n], k); return o; };   // gira os ângulos (não a mão em reta)
// a pega da chave = a mão desenhada (o anel 5 cm à frente do cartão: regra 166) e a inclinação na TELA (a ponta para FORA, longe da cabeça: regra 132)
// o "NÃO" (20 e 21): a palma DIREITA erguida AO LADO do ombro (u 470, v 505), o cotovelo baixo e junto do corpo (nunca na cintura nem "no meio" com o cotovelo
//   aberto: regras 197/82; nunca na frente da barba: regra 183); o caminho é RETO (reta: regra 82)
const NAO_L = { ...SOLTO_O, ...dobra(1, 575) };   // o "não": o antebraço direito atravessa o corpo (mão em v 575, a palma de pé à frente, bem abaixo da barba)
const naoL = k => ({ ...arco(SOLTO_O, NAO_L, k), ...(k > 0.55 ? { palmas: 'd', palmasK: sm((k - 0.55) / 0.45) } : {}) });
const ANG_P_T = -(Math.PI - 0.45);   // a inclinação da chave na mão de Pedro (a ponta para baixo e para fora; também usada pelos casos de teste)
const pegaChave = (k, sd) => frente(maoW(k, sd), 0.05);
// estado das regras próprias [124] (zerado a cada quadro no render)
let _chave = null, _luzPai = null, _giro = null, _pedraChave = false, _naoConta = null, _serioJ = null, _pegaKey = null;
const CHAVE_PLANOS = [];   // (AUDIT K1) os planos em que a chave existe na mão de alguém
const T_CHAVE = 42.62;   // a chave passa da mão de Jesus para a de Pedro em "chaves" (42,46–42,86)
let _luzPalma = null;
// a palma de Jesus do plano 19 (FALA_JD) desce no começo do 20, por DENTRO (reta: o alvo da mão em linha reta, o mesmo ramo do cotovelo: regras 5/48/82)
const FALA_JD_DESCE = t => ({ ...reta(FALA_JD, SOLTO_O, ease(t, 49.6, 50.2)), ...(t < 49.9 ? { concha: 'd' } : {}) });
// o andar que PARA: a amplitude da passada morre com 'anda' (sin(walk) = anda·sin(fase): as pernas se juntam, nada de parar no meio do passo: regra 2)
const andaK = (t, ph, anda) => anda > 0.001 ? { walk: Math.asin(clamp(anda * Math.sin(t * 9 + ph), -1, 1)), bob: -Math.abs(Math.sin(t * 9 + ph)) * 0.012 * anda } : {};
// o quanto ainda falta andar (m, para +x: eles andam para −x): 0,933 m/s até 3,39 s, depois de 0,933 a 0,55 m/s em 0,81 s, e PARAM em 4,2 s (3,76 m no total)
const andou = tt => { const u = clamp(tt - 3.95, 0, 0.81), d = 0.933 * (Math.min(tt, 3.95) - 3.2) + 0.933 * u - (0.933 - 0.55) / (2 * 0.81) * u * u; return 1.3 - d; };   // 0,93 m/s até 3,95 s, freia até 0,55 m/s e PARA em 4,76 s (1,3 m depois do corte 01 → 02)
// a roda do caminho: profundidades DIFERENTES (nada de fileira: regras 35/149); some no 02 (só Jesus e Pedro entram no quadro)
const ANDA_Z = { jesus: -0.5, pedro: 0.45, d3: 0.65, d4: -0.2 };
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;   // (de 110: a AUDIT V1 do ajoelhado)
let _clamor = null, _silencio = null, _despacha = null, _ajoelha = null, _metafora = false, _curada = null, _fe = null;   // (estado de 110: zerado no render; só o _ajoelha ainda é auditado)
