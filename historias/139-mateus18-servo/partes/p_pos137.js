// ═════════ [137] posições, adereços e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho nem ambiente novo, regra 191) ═════════
Object.assign(SEED, { sabio: 19, homem: 23, vizinho: 29, falador: 31 });
// ——— a CASA do sábio (a casa da 133: a escrivaninha, o vasinho com o broto, o nicho da lamparina). O sábio fica no lugar de Paulo (PQ) junto da escrivaninha
const SQ = PQ;
// a PORTA com TRANCA de 038/057 (a mesma folha de tábuas, os dois suportes e a trave de madeira), na parede do fundo da casa, entre o nicho da lamparina e a escrivaninha.
//   O vão escuro da 133 (KX − 2,7, atrás do nicho) fica escondido: a casa tem UMA porta, a de folha fechada
const DX = KX - 1.6, DZ = -2.45, DW = 1.16, DH = 2.16;   // o centro do vão, a face da parede, a largura e a altura da folha
const TR_Y = 1.0, TR_Z = DZ + 0.12, TR_L = 1.55, TR_S = 0.66;   // a trave: altura (a mão do sábio no peito, v ≈ 500), profundidade, comprimento e os suportes a ±0,66 m
const VAO_133 = scene.children.filter(m => m.isMesh && m.material && m.material.isMeshBasicMaterial && Math.abs(m.position.x - (KX - 2.7)) < 0.01 && Math.abs(m.position.z + 2.43) < 0.01);
const PORTA_C = new THREE.Group(); scene.add(PORTA_C);
{ add(PORTA_C, new THREE.Mesh(box(DW, DH, 0.05), toon('#7a5030')), 0, DH / 2, 0, 0.03);
  for (const y of [0.45, 1.7]) add(PORTA_C, new THREE.Mesh(box(DW - 0.08, 0.1, 0.03), toon('#5a3a22')), 0, y, 0.035, 0);
  for (const x of [-0.29, 0, 0.29]) add(PORTA_C, new THREE.Mesh(box(0.02, DH - 0.1, 0.02), toon('#5a3a22')), x, DH / 2, 0.03, 0);
  for (const s of [-1, 1]) add(PORTA_C, new THREE.Mesh(box(0.12, DH + 0.1, 0.1), toon('#6a4a30')), s * (DW / 2 + 0.06), (DH + 0.1) / 2, 0.01, 0.02);   // o batente
  add(PORTA_C, new THREE.Mesh(box(DW + 0.24, 0.12, 0.1), toon('#6a4a30')), 0, DH + 0.06, 0.01, 0.02);
  for (const s of [-1, 1]) add(PORTA_C, new THREE.Mesh(box(0.14, 0.26, 0.18), toon('#4a3020')), s * TR_S, TR_Y, TR_Z - DZ, 0.02); }   // os suportes da tranca
PORTA_C.position.set(DX, 0, DZ + 0.03); PORTA_C.visible = false;
const TRANCA = add(scene, new THREE.Mesh(box(TR_L, 0.13, 0.11), toon('#d0a066')), DX, TR_Y, TR_Z, 0.03); TRANCA.visible = false;   // a trave (madeira CLARA: ≥ 40 de luminância da folha escura e do manto do sábio, regra 55)
const TR_X0 = DX + 0.30;                                   // a trave ABERTA: só o suporte da direita a segura (a ponta esquerda fora do suporte esquerdo)
const TR_X1 = DX + 0.05;                                  // a trave TRANCADA: cobre os dois suportes
const trancaX = k => lerp(TR_X0, TR_X1, clamp(k));             // 0 = aberta → 1 = trancada (no meio, nos dois suportes)
const pontaTranca = () => TRANCA.localToWorld(V3(TR_L / 2 - 0.05, 0, 0.06));   // onde a mão do sábio segura: a ponta DIREITA da trave, na face da frente
function portaCasa(k) { PORTA_C.visible = true; TRANCA.visible = true; VAO_133.forEach(m => m.visible = false); TRANCA.position.set(trancaX(k), TR_Y, TR_Z); TRANCA.updateMatrixWorld(true); PORTA_C.updateMatrixWorld(true); _tranca = { k }; }
const SP = [DX + 1.4, DZ + 0.4];                         // o sábio junto da porta (à direita dela na tela: a trave fica à esquerda do corpo, nunca atravessada no tronco — regra 70)
// ——— a RUA (a de 099/118/128/133, o muro liso atrás): o HOMEM e o VIZINHO em cada trecho
const HM = [AX - 0.45, 0.5], VZ_LONGE = [AX + 1.05, -0.4];  // 03/04/06/10: o homem na frente; o vizinho mais ao fundo, à direita (o "outro" do olhar de lado)
const BRIGA = { homem: [AX - 1.05, 0.45], sabio: [AX, 0.2], vizinho: [AX + 1.05, 0.45] };   // 11/12/13: os dois de longe (2,5 m), o sábio no meio, um pouco atrás
const COCHICHO = { vizinho: [AX - 2.3, 0.5], falador: [AX - 1.53, 0.45] };   // 14: o caluniador À DIREITA do vizinho, inclinado para o ouvido dele (as cabeças com vão)
const AMIGOS0 = { homem: [AX - 1.92, 0.5], vizinho: [AX - 1.08, 0.5] };   // 15: lado a lado diante do muro liso (os amigos); a porta da casa fica para o 16
const AMIGOS_D = 0.6;                                      // quanto cada um anda para o seu lado (≥ 1/3 da largura juntos: regra 38)
const AFASTA_T = [40.88, 41.8];                             // "separa amigos" (40,86–41,74): andam
const LUZ_PORTA_T = [41.95, 42.75];                         // "arruína casas" (41,88–42,74): a luz da CASA baixa (16)
const CEU_SOL = 0.3;   // [rev 1] o topo do céu do pôr do sol (08/09) 30% para a cor do horizonte: o bordô escuro do alto clareia
const CASA_16L = 1.25, CASA_16 = 0.78, VZ16 = [DX + 1.3, DZ + 0.55];          // [rev 1] a luz da casa do 16 começa a 125% e cai a 78% dela; o vizinho junto da porta
const PAZ = { homem: [AX - 0.6, 0.58], vizinho: [AX + 0.17, 0.5] };   // quem TOCA fica 8 cm à frente (como o fiel de 133)   // 19/20: a geometria aprovada da mão no OMBRO (0,74 m, 8 cm à frente: regras 188/197)
const ORA_P = PAZ.homem;
// ——— a ESTRADA (a de 108/128/133) no PÔR DO SOL ('porDoSol', ambiente já existente): o sábio na estrada, o céu do fim do dia atrás
const SS = [MX + 0.6, 0.55];
// ——— os tempos das ações (conferidos em partes/tempos_137.json)
const VASO_T = [1.0, 1.6];          // a mão vai ao vasinho ("vivendo", 0,79) e fica nele
const ORA_T = [14.55, 15.5];        // as mãos se juntam ("guarda", 14,90)
const DESVIA_T = 17.35;             // o olhar desvia em "perdão" (17,37)
const DEDO_T = [29.3, 29.65];       // o dedo aponta ("anotando", 29,64)
const CONTA_TS = [29.75, 30.2, 30.6];   // a conta nos dedos (a mão sobe e desce um pouco a cada falha)
const ABAIXA_T = [30.85, 31.3];     // e ABAIXA ("outros" 30,80)
const ABRE_T = [33.9, 34.35];       // o sábio abre as palmas entre os dois ("contenda", 34,30)
const TRANCA_T = [47.25, 47.7, 48.95];   // a mão vai à ponta da trave ("tranca", 47,17), corre a trave até "ferrolho/porta" (48,49–49,14)
const OMB137_T = [55.45, 56.1];     // a mão no ombro pousa em "perdoa" (55,48–55,88)
const LUZ137_T = [57.7, 58.7];      // a luz atrás do homem que ora cresce de "porque" até "ora" (58,20)
let _tranca = null, _quieto = null, _cochicho = null, _luzPorta = null, _luzCasa = null, _afasta = null, _ora137 = null, _sol = null;
const _ant137 = {};
const SOL_LUZ = 2.0, CASA_18 = 0.82;   // [rev a] o pôr do sol um pouco mais claro e o close da porta um pouco mais escuro: os cortes casa ↔ estrada ↔ rua sem salto > 30 (regra 15)
const SEPARA = { ...SOLTO_O, ...ikFora(-1, 140, 548), ...ikFora(1, 460, 548) };   // [rev b] o sábio entre os dois: as duas palmas abertas para os lados à altura da cintura alta (a ABRE_S de 087 lê W na AUDIT B2b de 127)
