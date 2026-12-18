// ═════════ [138] posições, ambientes e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
// ——— a RUA de Roma (a de 099/118/123/128/133): a GALERA (vizinha, pobre, fiel) conversando em fileira atrás; o HOMEM SOZINHO à parte, à frente e à direita
// [rev 0] a galera é a VIZINHA e o FIEL (dois cabem com o homem a 1,5 m deles a ≥ 25% da altura; com três o homem saía pela borda)
const RG3 = { vizinha: [AX - 1.0, 0.3], fiel: [AX - 0.17, 0.3] };
const SOZ = [AX + 1.33, 0.3];                       // o homem sozinho, 1,5 m à direita do fiel: "à parte"
const FIEL_JUNTO = [AX + 0.45, 0.3];                // onde o fiel PARA ao lado dele (04): 0,88 m à esquerda dele (0,62 m em 1,15 s = 0,54 m/s)
// os dois voltam à galera (16): o fiel ao seu lugar e o homem logo à direita dele, na MESMA fileira
const SOZ_FIM = [AX + 0.61, 0.3];
// quem ANDA: do ponto A ao B entre t0 e t1 (o passo só enquanto anda; a velocidade média ≥ 0,5 m/s: regra 10)
const andaDe = (A, B, t0, t1, t) => { const k = clamp((t - t0) / (t1 - t0)); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k)]; };
const VEL = (A, B, t0, t1) => Math.hypot(B[0] - A[0], B[1] - A[1]) / (t1 - t0);
const FIEL_T = [9.6, 10.75];                        // 04 · o fiel vai até o homem sozinho (0,67 m em 1,15 s = 0,58 m/s; sai em "vive", chega em "ninguém")
const VOLTA_T138 = [41.5, 42.65];   // (0,67 e 0,72 m em 1,15 s: 0,58 e 0,63 m/s)                    // 16 · os dois voltam à galera ("porque não sobra espaço")
// ——— a ESTRADA (x = MX, a de 108/118/123/128/133) no fim de tarde DOURADO: a MÃE e a CRIANÇA, o ANCIÃO e o MOÇO, todos na mesma linha da estrada (z = ZE)
const MAE = [MX + 1.45, ZE], CRI0 = [MX + 0.25, ZE], CRI = [MX + 0.83, ZE], ANC = [MX + 2.3, ZE], MOC = [MX + 3.04, ZE];   // o moço a 0,74 m do ancião (regra 197)
const MOC_LONGE = [MX + 4.4, ZE];                   // 10 · o moço um pouco adiante (fora do quadro do 10)
const CRI_T = [14.75, 15.78];                        // 06 · a criança corre até a mãe (0,58 m em 1,03 s = 0,56 m/s)
// o céu DOURADO do fim da tarde: as cores do céu dourado APROVADO ('lembra': ouro → creme-dourado, a mesma família — regra 23; nunca vermelho-escuro) com a luz da 'tarde'
AMB.ouro = { ...AMB.tarde, top: AMB.lembra.top, hor: AMB.lembra.hor, nuv: AMB.lembra.nuv, fog: AMB.lembra.fog };
// ——— o CAMINHO do amanhecer (a mesma estrada, 30 m adiante: só o morro e a estrada atrás de Jesus) — do crepúsculo azul-escuro ao azul-claro da manhã (noiteM → crepus,
//   a mesma família azul: regra 23), a luz suave ATRÁS de Jesus
const JX = [MX + 12, ZE];   // (a aldeia de MX + 34 fica fora dos quadros do 13/14)
// [138] marcas próprias do quadro (voltam ao estado de base em TODO quadro: regra 198)
let _contra138 = null, _linha = null, _anda138 = null;
const _corte138 = {};
