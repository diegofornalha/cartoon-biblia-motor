// ═════════ [125] posições, poses e efeitos ═════════
const SEED125 = { moises: 71, jetro: 73, arao: 79 };
Object.assign(SEED, SEED125);
// o deserto do começo: o rebanho (o centro FL1) e Moisés andando com ele
const FL1 = [HB - 16.2, 0.9], M01 = [HB - 17.7, 1.6];   // (Moisés à ESQUERDA do rebanho: o bolo inteiro à vista à direita dele)
// a tenda de Jetro: Jetro diante da porta, Moisés à direita (o lado do Horeb: a direção da ida, regra 104)
const J02 = [TENDA.x + 0.05, TENDA.z + 2.4], M02 = [TENDA.x + 1.45, TENDA.z + 2.75];
// o Horeb: onde Moisés VÊ a sarça (MV), onde PARA ("não chega mais": MP, as sandálias ficam aí) e onde fica depois de sair de cima delas (MB)
const MP = [HB - 0.8, 0.2];
// o passo para TRÁS sai na direção oposta à sarça (U_S: da sarça para MP): MB = onde ele fica depois de sair de cima das sandálias (0,9 m atrás), MR = o recuo do "se irrita"
const U_S = (() => { const dx = MP[0] - SARCA.x, dz = MP[1] - SARCA.z, l = Math.hypot(dx, dz); return [dx / l, dz / l]; })();
const MB = [MP[0] + 0.9 * U_S[0], MP[1] + 0.9 * U_S[1]], MR = [MB[0] + 0.35 * U_S[0], MB[1] + 0.35 * U_S[1]];
const MV = [MB[0] - 0.15, MB[1] + 0.1];   // onde ele VÊ a sarça e de onde chega mais perto (1,2 m até MP)
const SAND_P = V3(MP[0], 0, MP[1] + 0.06);   // o meio do par de sandálias no chão (sob os pés desenhados de quem está em MP)
// a visão do Egito (o povo cansado junto das pilhas de tijolo), da terra boa (o pasto de 115) e de Aarão
const POVO_EG = { pub2: [EG - 0.9, 0.3], viz2: [EG + 0.0, 0.95], mul1: [EG + 0.88, 0.4] };   // (TRÊS: quatro não cabem no quadro vertical a ≥ 25% de altura sem as cabeças se cobrirem)
const POVO_TB = { viz2: [-0.95, 0.45], am2: [0.0, 0.0], mul1: [0.9, 0.55] };   // (relativo a TB0: TRÊS do mesmo povo, já na terra boa)
const TB0 = [PX + 1.0, REB0.z + 4.6];
const AR_V = [HB - 60.5, 0.5], MO_V = [HB - 59.35, 0.75];
// as mãos de Moisés: o CAJADO sempre na ESQUERDA (CAJ de 115, longe do rosto: regra 132); a direita faz os gestos, do lado dela (regras 77/85), o cotovelo baixo (regras 3/4/197)
// [r3 · 1] CURVAR-SE diante do fogo (k 0..1): o corpo inclina para LONGE da sarça (−), o queixo no peito, a cabeça desce e tomba para o mesmo lado (recursos aprovados)
// [r4 · 1] a reverência de TEMOR: o queixo ao peito (queixo + aceno), o tronco inclinado 6° (≤ 12°) e a cabeça DESLOCADA para longe da sarça (nega), sem tombar de lado (cabeca 0)
const CURVA = k => ({ lean: -6 * k, queixo: k, aceno: 34 * k, nega: -18 * k });
const PEITO_M = { ...CAJ, ...ikBaixo(1, 330, 489) };                  // a mão direita DEITADA no meio do peito, ABAIXO da ponta da barba (v ≈ 452: regra 199), a ≥ 2/3 do cinto ao queixo (só em CLOSE: a W13b mede em px da tela)
const TU_M = { ...CAJ, ...ikBaixo(1, 455, 560), concha: 'd' };   /* [r2] a palma a ≥ 5% da sarça (S14) */        // a palma direita para CIMA, estendida para a sarça (à direita na tela: regras 58/75)
const PEDE_M = { ...CAJ, ...ikBaixo(1, 435, 572), concha: 'd' };      // pedindo: a palma para cima, perto do corpo, mais baixa
const MAO_LUZ = { ...CAJ, ...ikBaixo(1, 435, 540), concha: 'd' };     // a mão do SINAL: a palma para cima à frente do peito, do lado dela, longe da barba e do rosto
// COBRIR O ROSTO: o braço direito DA FRENTE (bracoFrente, o recurso aprovado de 066: comer/beber) sobe e a MANGA passa diante do rosto BAIXADO (queixo 1: o rosto desce
//   58 px), a mão na faixa da boca do desenho (u 260–340, v 380–420: a única que a W13b aceita, a do bracoFrente), o cotovelo ABAIXO do ombro (regra 3); os olhos
//   fechados. Nada de pano-domo (a crítica da 112) nem mão na testa (a W13b: mão no contorno da cabeça lê como coçar)
const COBRE_M = { ...CAJ, ...ikBaixo(1, 300, 398), bracoFrente: 'd' };
// o CAMINHO da mão direita até o peito: o cotovelo PARADO junto do corpo (E_D, o mesmo do braço solto e do braço no peito) e o antebraço GIRANDO para dentro e para cima
//   (a reta() levava a mão pelo quadril com o cotovelo aberto: a "mão no quadril" da regra 82)
const E_D = [420, 571];
const ikPerto = (sd, u, v, E) => { const r = [1, -1].map(q => ikRamo(sd, u, v, q)), d = r.map(x => { const c = bracoPos({ ...SOLTO_O, ...x }, sd).cot; return Math.hypot(c[0] - E[0], c[1] - E[1]); }); return d[0] <= d[1] ? r[0] : r[1]; };
function arcoPeito(k, T = [330, 489]) { k = clamp(k); const a0 = Math.atan2(119, 1); let a1 = Math.atan2(T[1] - E_D[1], T[0] - E_D[0]); if (a1 < a0) a1 += 2 * Math.PI;
  /* o setor da VIRILHA (a mão com u < 405 e v > 615: entre 95° e 160°) passa RÁPIDO, em 20% do giro (≤ 3 quadros: regras 82/96) */
  const r95 = 95 * Math.PI / 180, r160 = 160 * Math.PI / 180, a = k < 0.1 ? lerp(a0, r95, k / 0.1) : k < 0.3 ? lerp(r95, r160, (k - 0.1) / 0.2) : lerp(r160, a1, (k - 0.3) / 0.7);
  const L = lerp(119, Math.hypot(T[0] - E_D[0], T[1] - E_D[1]), k); return ikPerto(1, E_D[0] + L * Math.cos(a), E_D[1] + L * Math.sin(a), E_D); }
const peitoM = k => k <= 0 ? { ...CAJ } : { ...CAJ, ...arcoPeito(k) };
// cobrir: o mesmo giro até o peito (até k = 0,8) e daí, RÁPIDO, a mão sobe à frente do rosto (≤ 2 quadros na borda da barba: a W13b)
const cobreM = k => { if (k <= 0) return { ...CAJ }; if (k <= 0.8) return { ...CAJ, ...arcoPeito(k / 0.8), bracoFrente: 'd' };
  const q = (k - 0.8) / 0.2, E = bracoPos({ ...SOLTO_O, ...arcoPeito(1) }, 1).cot; return { ...CAJ, ...ikPerto(1, lerp(330, 300, q), lerp(489, 398, q), E), bracoFrente: 'd' }; };
// Jetro: a palma para cima estendida para Moisés (à direita); Aarão: a palma para cima para quem ouve (à direita, fora do quadro)
const TU_JD = { ...SOLTO_O, ...ikBaixo(1, 520, 560), concha: 'd' };
// a LUZ na MÃO (o sinal): o brilho do pool 'p' ATRÁS do cartão, em volta da mão (regra 13: nunca pintado no cartão; regra 194: a pele não muda de cor), alongado
//   (nunca disco: regra 28) — e os TRAÇOS de luz que vão do fogo até a mão (regra 50: a origem no MESMO quadro, as faíscas chegam antes da mudança)
let _luzMao = null, _luzCaj = null, _faiscas = [];
function luzMao(k, sd, o) { if (o <= 0.01) return; const H0 = maoW(k, sd), P = atras(H0, 0.06), s = cards[k].m.scale.x;
  const a = glowT('p', P.x, P.y, P.z, 0.34 * s, 0.85 * o, 0.56 * s), b = glowT('p', P.x, P.y + 0.02, P.z, 0.55 * s, 0.4 * o, 0.95 * s); for (const m of [a, b]) if (m) m.userData.luzDe = k; _luzMao = { k, sd, o, P: H0, ms: [a, b].filter(Boolean) }; }
// o CAJADO que BRILHA: peças alongadas ao longo do cajado desenhado (ATRÁS do cartão: sai pelas bordas da vara), do pé ao topo
function luzCajado(k, o) { if (o <= 0.01) return; const [A, Bt] = cajadoDoCartao(k), s = cards[k].m.scale.x, ms = [];
  for (let i = 0; i < 5; i++) { const P = atras(A.clone().lerp(Bt, 0.12 + 0.19 * i), 0.05), m = glowT('p', P.x, P.y, P.z, 0.2 * s, 0.7 * o, 0.42 * s); if (m) { m.userData.luzDe = k; ms.push(m); } }
  _luzCaj = { k, o, A, B: Bt, ms }; }
// os TRAÇOS de luz do fogo até o alvo D (mundo): pedaços alongados do pool 'p' andando por uma curva em DIAGONAL (regra 150: nunca na horizontal), cada um na sua fase
function faiscas(t, D, t0, dur, o = 1, n = 9) { const kf = clamp((t - t0) / dur); if (kf <= 0 || o <= 0.01) return; const A = V3(SARCA.x - 0.1, 1.15, SARCA.z + 0.1), M = A.clone().lerp(D, 0.5); M.y = Math.max(A.y, D.y) + 0.35;
  const cv = new THREE.QuadraticBezierCurve3(A, M, D), Rr = camR();
  for (let i = 0; i < n; i++) { const u0 = (i / n + 0.04 * rnd(i * 5.3) + t * 1.1) % 1,   /* (fases IGUALMENTE espaçadas: os traços correm em fluxo contínuo, sem buraco no fim) */ u = kf < 1 ? u0 * kf : 0.7 + 0.29 * u0, env = Math.sin(Math.PI * u) * Math.min(1, (1 - u) * 3);   /* (depois de chegar, os traços correm só o TERÇO final: sempre há luz chegando ao alvo) */ if (u > 0.99) continue; const P = cv.getPointAt(u).addScaledVector(Rr, (rnd(i * 11) - 0.5) * 0.36 * env).add(V3(0, (rnd(i * 13) - 0.5) * 0.24 * env, 0));   /* [r2] os traços espalhados em volta da curva (nunca em fila reta) */
    const m = glowT('p', P.x, P.y, P.z, 0.05, 0.95 * o, 0.16 + 0.08 * rnd(i * 17)); if (m) { _parts.push(['luz', m]); _faiscas.push(m); } }
  return cv; }
// a câmera dos DOIS (Moisés e a sarça no mesmo quadro vertical, separados em PROFUNDIDADE): a câmera fica a d m de Moisés, à altura y + dy; o yaw (em volta dele) é
//   PROCURADO para a sarça cair em xb (NDC, de −1 a 1) com Moisés em xm. O olhar aponta para a altura y
// [r2 · 3] a SARÇA é objeto-chave em todo plano em que aparece: se a moita passaria a < 7% da borda direita, o alvo xb dela RECUA até caber (medido na caixa da tela)
function camDois(Q, d, y = 1.0, fov = 38, dy = 0.3, xm = -0.42, xb = 0.42) { let r = camDois0(Q, d, y, fov, dy, xm, xb);
  for (let i = 0; i < 16; i++) { const m = margemSarca(r); if (m === null || m >= 0.07) break; xb -= 0.07 - m + 0.004; r = camDois0(Q, d, y, fov, dy, xm, xb); }
  return r; }
function margemSarca([p, l, f]) { const P0 = cam.position.clone(), Q0 = cam.quaternion.clone(), f0 = cam.fov, v0 = SARCA_G.visible; cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...l); cam.fov = f; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  SARCA_G.visible = true; const c = caixaTela([SARCA_G]); SARCA_G.visible = v0; cam.position.copy(P0); cam.quaternion.copy(Q0); cam.fov = f0; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  return c && !c.atras ? 1 - (c.x1 + 1) / 2 : null; }
function camDois0(Q, d, y = 1.0, fov = 38, dy = 0.3, xm = -0.42, xb = 0.42) { const tH = Math.tan(fov * Math.PI / 360) * W / H; let best = null;
  for (let yw = -85; yw <= 30; yw += 0.5) { const C = pos([Q[0], y, Q[1]], yw, d, dy), hm = Math.atan2(Q[0] - C[0], Q[1] - C[2]), hc = hm + Math.atan(xm * tH), hb = Math.atan2(SARCA.x - C[0], SARCA.z - C[2]);
    const nb = -Math.tan(hb - hc) / tH, e = Math.abs(nb - xb); if (!best || e < best.e) best = { e, C, hc }; }
  const { C, hc } = best; return [C, [C[0] + Math.sin(hc) * d, y, C[2] + Math.cos(hc) * d], fov]; }
// [125] estado das regras próprias (zerado a cada quadro no render)
let _sarcaVista = false, _chamados = null, _recua = null, _cobre = null, _aceita = null, _visaoEG = null, _maoPeitoD = null;   // (_maoPeitoD: a mão no peito é a DIREITA, a esquerda segura o cajado)
