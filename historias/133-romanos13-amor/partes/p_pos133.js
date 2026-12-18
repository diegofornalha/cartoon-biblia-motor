// ═════════ [133] posições, adereços e ajudantes próprios (só lugares, adereços e poses JÁ aprovados: nenhum recurso novo de desenho, regra 191) ═════════
// [129 r2 → 133] quem FALA usa o rosto sério aprovado (olhos abertos do serenoN + boca falaN): o mesmo olho no plano parado e na fala, nada de pálpebra caindo no corte
OLHOS_FALA.falaN = 'serenoN';
OLHOS_FALA.falaPerplexo = 'perplexo';   // [133 rev 1] o ancião pergunta perplexo (toon2: FALA.falaPerplexo)
// ——— a RUA de Roma (a de 099/118/123/128): os quatro da galera (RG4 de 128) e os PARES de cada gesto, cada um num trecho da rua (o muro liso atrás)
const PAR_B = { fiel: [AX + 0.3, 0.5], moco: [AX + 1.1, 0.5] };       // 04 · o moço (à direita) DEVOLVE a bolsa ao fiel (à esquerda)
const PAR_P = { vizinha: [AX - 1.25, 0.5], pobre: [AX - 0.35, 0.5] }; // 05 · a vizinha (à esquerda) REPARTE o pão com o pobre (à direita): o espelho da partilha de 128
const PAR_A = { vizinha: [AX + 0.55, 0.5], moco: [AX + 1.45, 0.5] };  // 12 · o moço (à direita) OFERECE a tigela de água à vizinha (à esquerda)
// ——— a ESTRADA (a de 108/118/123/128, o fim de tarde 'tarde'): as TÁBUAS DA LEI numa pedra à beira do caminho e o ANCIÃO (povo1) ao lado delas
// [133 rev 1 · o revisor: em pé numa pedra-pedestal, no gramado, com o brilho no horizonte, as tábuas liam LÁPIDES de túmulo (regras 61/107/167)] agora:
//   · as tábuas ficam APOIADAS (inclinadas 20°) numa ROCHA IRREGULAR (a rocha() do motor: dodecaedro com a cor de pedra aprovada, pedraMat) na BEIRA da estrada;
//   · a câmera do 07/08 olha AO LONGO da estrada e DE CIMA (o fundo é o chão da estrada, sem morro nem céu: nada de horizonte);
//   · a luz vem de CIMA, de fora do quadro (a coluna de luz que DESCE de 108/127, as peças alongadas do feixeDesce): nenhum núcleo atrás delas, nenhuma oval
const TABP = [MX - 0.85, -0.35];                  // a ROCHA das tábuas na beira de trás da estrada (a estrada vai de z −0,65 a 1,75)
const TAB_YAW = -70 * Math.PI / 180;               // para onde as tábuas olham (o lado das câmeras do 07 e do 08: ao longo da estrada)
const TAB_DIR = V3(Math.sin(TAB_YAW), 0, Math.cos(TAB_YAW)), TAB_DIR_R = V3(Math.cos(TAB_YAW), 0, -Math.sin(TAB_YAW));   // a frente e a DIREITA (na tela) das câmeras do 07/08
const P1E = [TABP[0] + TAB_DIR_R.x * 0.8 + TAB_DIR.x * 1.0, TABP[1] + TAB_DIR_R.z * 0.8 + TAB_DIR.z * 1.0];   // o ancião, 1 m À FRENTE da rocha (a luz atrás das tábuas fica atrás dele: L2) e 0,8 m à DIREITA da rocha (na tela), no meio da estrada
// a ACOLHIDA (10), mais adiante na estrada (longe das tábuas): o fiel ao lado do ancião, 0,76 m e 0,08 m À FRENTE (a geometria aprovada da mão no ombro de 091: regras 188/197)
const P1A = [MX + 1.9, 0.55], FLA = [MX + 2.64, 0.63];   // 0,74 m (regra 197: a 0,80 m o braço no ombro vira uma barra horizontal; o vão das cabeças fica ≥ 1%)
// as TÁBUAS DA LEI de 113-romanos9 (aprovadas): duas pedras de topo redondo, LISAS — nenhuma letra, risco ou número (regra 20); a cor clara de pedra (o cinza lia lápide)
const TAB_E = 0.08, TAB_GIRO = 30 * Math.PI / 180;   // [rev 2] a ESPESSURA de pedra (8 cm) e o giro que a mostra de lado na câmera (de frente, o arco duplo fino lia lápide/portinha)
const TABUAS = new THREE.Group(); scene.add(TABUAS); TABUAS.visible = false;
{ const s = new THREE.Shape(); s.moveTo(-0.13, 0); s.lineTo(0.13, 0); s.lineTo(0.13, 0.3); s.absarc(0, 0.3, 0.13, 0, Math.PI, false); s.lineTo(-0.13, 0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: TAB_E, bevelEnabled: false, curveSegments: 16 });
  for (const sg of [-1, 1]) { const m = add(TABUAS, new THREE.Mesh(geo, toon('#f0e8d2')), sg * 0.129, 0, -TAB_E / 2, 0.008); } }   // [rev 1] lado a lado, sem a fresta em V · [rev 2] GROSSAS (8 cm) e CLARAS
const TAB_H = 0.43, TAB_INCL = 22 * Math.PI / 180, ROCHA_R = 0.30, CHAO_Y = 0.042;
// a ROCHA irregular (a mesma de rocha(): DodecahedronGeometry, achatada, a cor de pedra aprovada); fora da lista do cenário (só aparece no 07/08)
const PEDRA_T = new THREE.Mesh(new THREE.DodecahedronGeometry(ROCHA_R, 0), pedraMat[3]); scene.add(PEDRA_T); PEDRA_T.visible = false; contorno(PEDRA_T, 0.018);   // [rev 3] contorno 1,2 → 1,8 cm: fecha o vão junto da mão do ancião no 08   // [rev 2] a pedra mais ESCURA das aprovadas (tábuas claras sobre rocha escura: ≥ 40 de diferença, T4)
PEDRA_T.scale.set(1.7, 1.1, 1.2); PEDRA_T.position.set(TABP[0], CHAO_Y + ROCHA_R * 1.1 * 0.45, TABP[1]); PEDRA_T.rotation.set(0, TAB_YAW + 0.25, 0); PEDRA_T.updateMatrixWorld(true);   // uma ROCHA grande (1,2 × 0,65 m), maior que as tábuas: lê "encostadas na pedra"
// a ROCHA por dentro: os planos das faces do dodecaedro (no espaço dela); dentroRocha(P) ≤ 0 = o ponto está DENTRO dela (> 0: a distância até a face mais saliente)
const ROCHA_PLANOS = (() => { const p = PEDRA_T.geometry.attributes.position, out = []; for (let i = 0; i < p.count; i += 3) { const a = V3(0, 0, 0).fromBufferAttribute(p, i), b = V3(0, 0, 0).fromBufferAttribute(p, i + 1), c = V3(0, 0, 0).fromBufferAttribute(p, i + 2);
  let n = b.clone().sub(a).cross(c.clone().sub(a)).normalize(), d = n.dot(a); if (d < 0) { n.negate(); d = -d; } out.push([n, d]); } return out; })();
const dentroRocha = Pw => { const q = PEDRA_T.worldToLocal(Pw.clone()); return Math.max(...ROCHA_PLANOS.map(([n, d]) => n.dot(q) - d)); };
// o mesmo para o CONTORNO preto da rocha (a casca de tinta: a mesma geometria na escala do contorno) — a face da frente das tábuas fica FORA dele (nenhum traço preto na face)
const dentroContorno = Pw => { const sc = PEDRA_T.children[0].scale, q = PEDRA_T.worldToLocal(Pw.clone()).divide(sc); return Math.max(...ROCHA_PLANOS.map(([n, d]) => n.dot(q) - d)); };
// os pontos das FACES de cada tábua (grade dentro do contorno de topo redondo): a da FRENTE (z +TAB_E/2, para a câmera) e a de TRÁS (z −TAB_E/2, para a rocha)
const faceTabuas = z => TABUAS.children.filter(c => c.isMesh).flatMap(m => { const o = []; for (let i = 0; i <= 8; i++) for (let j = 0; j <= 14; j++) { const x = -0.125 + 0.25 * i / 8, y = TAB_H * j / 14;
  if (y > 0.3 && x * x + (y - 0.3) ** 2 > 0.125 ** 2) continue; o.push(m.localToWorld(V3(x, y, z + TAB_E / 2))); } return o; });   // (a malha está deslocada −TAB_E/2: z local 0 = o meio)
const poeTabuas = D => { TABUAS.position.set(TABP[0] + TAB_DIR.x * D, CHAO_Y + 0.006, TABP[1] + TAB_DIR.z * D); TABUAS.rotation.set(-TAB_INCL, TAB_YAW + TAB_GIRO, 0, 'YXZ'); TABUAS.updateMatrixWorld(true); };
// a distância da base: a MENOR em que a face da FRENTE fica fora do contorno preto da rocha (2 mm) — bissecção na própria geometria; a face de TRÁS então entra na rocha (encosta: a AUDIT confere)
const TAB_BASE = (() => { let lo = 0.1, hi = 0.9; for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; poeTabuas(md); if (Math.min(...faceTabuas(TAB_E / 2).map(dentroContorno)) > 0.002) hi = md; else lo = md; } return hi; })();
// as tábuas: a base no CHÃO, TAB_BASE à frente do centro da rocha, inclinadas 22° para trás até as COSTAS encostarem nela; a face lisa para o lado das câmeras (regra 101)
// [rev 2 · o revisor: a coluna de luz era somada POR CIMA da rocha (o contorno dela ia de lum 25 a 137: a rocha "se dissolvia")] a rocha e as tábuas são desenhadas DEPOIS
//   da luz (a mesma matéria, opaca, só na fila dos transparentes com ordem maior): onde elas estão, a luz fica ATRÁS. TESTE 'luzFrenteRocha' desfaz isso e precisa falhar (T4)
const FRENTE_LUZ = 6;
const frenteDaLuz = (o, sim = true) => o.traverse(m => { if (!m.isMesh) return; if (!m.userData.mat0) { m.userData.mat0 = m.material; m.userData.mat1 = m.material.clone(); Object.assign(m.userData.mat1, { transparent: true, opacity: 1, depthWrite: true }); }
  m.material = sim ? m.userData.mat1 : m.userData.mat0; m.renderOrder = sim ? FRENTE_LUZ : 0; });
frenteDaLuz(PEDRA_T); frenteDaLuz(TABUAS);
function tabuasNaPedra() { TABUAS.visible = true; PEDRA_T.visible = true; poeTabuas(TAB_BASE); _tabuas = { o: 0 }; }
// o TOPO das tábuas (o meio do arco de cima de cada uma), no mundo
const topoTabuas = () => TABUAS.children.filter(c => c.isMesh).map(m => m.localToWorld(V3(0, TAB_H, TAB_E / 2)));
// a LUZ que DESCE sobre as tábuas (a coluna de 108/127: as peças alongadas do feixeDesce, o mesmo glow 'p'); começa logo acima do topo delas e SAI por cima do quadro
//   (nenhum núcleo: as peças são longas, sy 3,2, e iguais); o = 0..1
//   cada peça fica mais LONGE da câmera que as tábuas e que quem está em foco: no MESMO raio da câmera do ponto acima das tábuas (o lugar na tela não muda), só mais fundo
function luzTabuas(o) { if (o <= 0.01) return; const T0 = topoTabuas(), C = T0[0].clone().add(T0[1]).multiplyScalar(0.5), fw = cam.getWorldDirection(V3(0, 0, 0));
  const dep = P => P.clone().sub(cam.position).dot(fw), ref = Math.max(dep(C), ..._foco.filter(k => cards[k].m.visible).map(k => dep(cards[k].m.position))) + 0.12;
  for (let i = 0; i < 4; i++) { const Q = C.clone().add(V3(0, 0.45 + i * 0.85, 0)), dir = Q.clone().sub(cam.position).normalize(), P = cam.position.clone().addScaledVector(dir, Math.max(ref, dep(Q) + 0.1) / dir.dot(fw));
    const m = glowT('p', P.x, P.y, P.z, 0.95 * dep(P) / dep(Q), 0.36 * o, 3.2); if (!m) continue; m.userData.tabuas = true;
    // [rev 3 · o revisor: a peça de baixo ATRAVESSAVA o chão e o glow terminava numa LINHA reta e dura na estrada (regra 140)] a borda de baixo de cada peça fica ACIMA do chão
    //   (a 6 cm dele): o quad inteiro no ar, o alfa dele vai a zero na própria borda e não há corte no chão. TESTE 'glowChao' desfaz isto (GLOW_NO_CHAO) e precisa falhar (L5)
    if (!globalThis.GLOW_NO_CHAO) { m.updateMatrixWorld(true); const lo = Math.min(...[[-0.5, -0.5], [0.5, -0.5]].map(([a, b]) => m.localToWorld(V3(a, b, 0)).y)); if (lo < GLOW_CHAO_Y) { m.position.y += GLOW_CHAO_Y - lo; m.updateMatrixWorld(true); } } }
  _tabuas.o = o; }
const GLOW_CHAO_Y = CHAO_Y + 0.06;
// [rev 3] a auditoria nova (L5) achou o mesmo corte no 13: a peça de baixo do contraluz de Paulo atravessava o piso (degrau 8,5 no fim do plano). Aqui o TOPO da peça fica
//   onde estava e só a borda de BAIXO sobe até 6 cm do piso (a altura do quad encurta e o centro sobe a metade). Só nas peças 'luzDe' do plano que chama
function glowSemChao(G = 0.06) { const U = V3(0, 1, 0).applyQuaternion(cam.quaternion);
  for (const m of POOLS.p) { if (!m.visible || !m.userData.luzDe) continue; m.updateMatrixWorld(true); const lo = m.localToWorld(V3(0, -0.5, 0)).y, hi = m.localToWorld(V3(0, 0.5, 0)).y;
    if (lo >= G || hi <= G) continue; const sy = m.scale.y * (hi - G) / (hi - lo); m.position.addScaledVector(U, (m.scale.y - sy) / 2); m.scale.y = sy; m.updateMatrixWorld(true); } }
// as CÂMERAS do 07 (o insert das tábuas) e do 08 (o ancião ao lado delas): de cima, ao longo da estrada (TAB_YAW): o fundo é o chão da estrada
const AL7 = () => { const T0 = topoTabuas(), C = T0[0].clone().add(T0[1]).multiplyScalar(0.5); return [C.x - TAB_DIR.x * 0.05, 0.3, C.z - TAB_DIR.z * 0.05]; };
const AL8 = [(TABP[0] + P1E[0]) / 2 + TAB_DIR_R.x * 0.06, 0.85, (TABP[1] + P1E[1]) / 2 + TAB_DIR_R.z * 0.06];   // [rev 2] centrado (a rocha girada ficou mais larga na tela)
const YAW8 = TAB_YAW * 180 / Math.PI;
const CAM8_0 = () => cAng(AL8, YAW8 - 3, 5.9, 26), CAM8_1 = () => cAng(AL8, YAW8 + 1, 5.65, 25);
// a BOLSA de pano (o saquinho de 104/100: toon2.desenhaSaco, fechada) com TRÊS MOEDAS grandes por cima da boca (discos dourados lisos: nenhuma letra) — [133 rev 1] a bolsa
//   pequena e as moedas de 20 px liam alho/cebola com antenas: agora a bolsa tem ≥ 10% da altura do quadro e cada moeda ≥ 3% da largura (K6, medido no quadro)
const MOEDAS = [[146, 46], [155, 33], [147, 20]],   // [rev 2] uma PILHA de moedas (as três em triângulo liam florzinha)
      MOEDA_RX = 26, MOEDA_RY = 13, BOLSA_ESC = 0.0015;
const BOLSA = mkAdereco(300, 270, g => { desenhaSaco(g, 150, 22, 1, 0.45, 'apoiado');
  for (const [x, y] of MOEDAS) { g.beginPath(); g.ellipse(x, y, MOEDA_RX, MOEDA_RY, 0, 0, 7); g.fillStyle = '#f2c230'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); } }, BOLSA_ESC);
const BOLSA_GRIP = [150, 250], COR_BOLSA = '#c8a46c';
// a TIGELA de barro de 104 (TIG) com ÁGUA: a mesma tigela; a boca, em vez do barro claro do "vazio", é a água AZUL (regra 93: o líquido à vista)
const AGUA_CV = (() => { const cv = canvas(256, 256), g = cv.getContext('2d'), gr = g.createRadialGradient(150, 110, 10, 128, 128, 128); gr.addColorStop(0, '#bfe6f6'); gr.addColorStop(0.6, '#5aa8d8'); gr.addColorStop(1, '#2a6a9c');
  g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); return cv; })();
const COR_TIG = '#e2aa6a', COR_TIG0 = '#c0743a';   // [133] o barro CLARO (a tigela de #c0743a tinha só 25 de luminância da roupa verde do moço: regra 55)
const BOCA_AGUA = new THREE.MeshBasicMaterial({ map: tex(AGUA_CV), fog: false }), BOCA_VAZIA = TIG.userData.boca.material;
// a ENTREGA de A (lado sa) para B (lado sb) — a entregaPao de 128 (aprovada) com a GUARDA do lado de quem recebe (o espelho da GUARDA2 quando ele recebe com a esquerda)
const GUARDA_E = () => ({ ...SOLTO_O, ...ikRamo(-1, 600 - PAO12_GUARDA[0], PAO12_GUARDA[1], 1), concha: 'e' });
const guardaDe = sd => sd > 0 ? GUARDA2() : GUARDA_E();
function entrega133(t, A, sa, Bk, sb, M, t0, tP) {
  const kE = ease(t, t0, t0 + 0.55), kR = ease(t, t0, t0 + 0.35), uA = uvVis(A, M), uB = uvVis(Bk, M);
  const finA = { ...SOLTO_O, ...ikBaixo(sa, uA[0], uA[1]) }, finB = { ...SOLTO_O, ...ikBaixo(sb, uB[0], uB[1]) }, guardaB = guardaDe(sb);
  const armsA = t < tP ? angMix(SOLTO_O, finA, kE) : angMix(finA, SOLTO_O, ease(t, tP + 0.05, tP + 0.45));
  const armsB = t < tP ? angMix(SOLTO_O, finB, kR) : angMix(finB, guardaB, ease(t, tP + 0.25, tP + 0.7));
  const nA = sa < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'], nB = sb < 0 ? ['armL', 'bendL'] : ['armR', 'bendR'];
  // a palma de quem recebe só abre (concha) com a mão JÁ acima do quadril (v < 590): no caminho ela passa pelo quadril e a palma para cima ali lê "dar de ombros" (D2 de 129)
  const vB = bracoPos({ ...SOLTO_O, ...armsB }, sb).mao[1];
  return { a: { [nA[0]]: armsA[nA[0]], [nA[1]]: armsA[nA[1]] }, b: { [nB[0]]: armsB[nB[0]], [nB[1]]: armsB[nB[1]], ...(kR > 0.5 && vB < 590 ? { concha: sb < 0 ? 'e' : 'd' } : {}) } }; }
// o adereço 2D na palma do dono (na FRENTE dos dois cartões, no raio da câmera → mão: sem salto na troca de dono)
function poeObj(A, GRIP, nome, cor, t, Ak, sa, Bk, sb, tP, luzc) { const dono = t < tP ? Ak : Bk, sd = t < tP ? sa : sb, Hm = maoW(dono, sd);
  ancora(A, ...GRIP, naFrente(Hm, [Ak, Bk]), luzc); segura(nome, dono, sd, ptAdereco(A, ...GRIP), cor); return dono; }
// a TIGELA (3D) na palma do dono: a de tigelaNaMao (o fundo na palma, a boca inclinada para a câmera: a água à vista)
function poeTig(t, Ak, sa, Bk, sb, tP) { const dono = t < tP ? Ak : Bk, sd = t < tP ? sa : sb, Hm = maoW(dono, sd), P = naFrente(Hm, [Ak, Bk]);
  TIG.visible = true; TIG.userData.boca.material = BOCA_AGUA; TIG.children[0].material.color.set(COR_TIG); TIG.position.set(P.x, P.y + 0.02, P.z); TIG.rotation.set(0, yawDe(TIG), 0); TIG.rotateX(0.62); TIG.scale.setScalar(0.62); TIG.updateMatrixWorld(true);
  segura('tigela', dono, sd, Hm, COR_TIG); _agua = { dono, sd }; return dono; }
const altObj133 = A => () => { const a = ptAdereco(A, A.wpx / 2, 4), b = ptAdereco(A, A.wpx / 2, A.hpx - 4), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z); return Math.abs(qa[1] - qb[1]) / 2; };
const altTig = () => { const b = new THREE.Box3().setFromObject(TIG), qa = proj(b.min.x, b.min.y, b.min.z), qb = proj(b.max.x, b.max.y, b.max.z); return Math.abs(qa[1] - qb[1]) / 2; };
// ——— os tempos das ações (conferidos em partes/tempos_133.json)
const BOL_T0 = 7.75, BOL_TP = 8.50;               // a bolsa: as mãos sobem em "devendo" (7,99) e ela troca de dono em "nada" (8,48–8,76)
const PAO_T0b = 9.36, PAO_TPb = 10.02;             // o pão: troca de dono em "amor" (9,91–10,21)
const AGU_T0 = 29.55, AGU_TP = 30.30;             // a tigela: troca de dono em "mal" (30,27–30,51)
const TAB_T0 = 14.0, TAB_T1 = 15.0;               // a luz das tábuas cresce de "pronto" (13,96) até "lei" (15,02) — [rev 1] em 1 s (em 0,65 s o brilho do quadro subia 31 em 0,5 s)
const OMB_T0 = 24.30, OMB_T1 = 24.92;             // a mão no ombro pousa em "ama" (24,89)
const LUZP_T0 = 33.55, LUZP_T1 = 34.5;            // a luz atrás de Paulo cresce em "cair a ficha" (33,88–34,51)
// a palma do "não" APROVADA (NAO_L/naoL de 124/129: regra 3 — o antebraço dobra pelo cotovelo, a palma de pé à frente do peito, bem abaixo da barba; sobe por arco)
const dobra133 = (sd, v) => { const ey = 455 + Math.cos(0.3) * 120, dy = v - ey, dx = Math.sqrt(Math.max(0, 120 * 120 - dy * dy)), a2 = Math.atan2(-sd * dx, dy);
  return sd < 0 ? { armL: 0.3, bendL: -0.3 - a2 } : { armR: 0.3, bendR: a2 - 0.3 }; };
const arcoA = (A, Bp, k) => { k = clamp(k); const o = { ...(k > 0.5 ? Bp : A) }; for (const n of ['armL', 'bendL', 'armR', 'bendR']) o[n] = lerp(A[n], Bp[n], k); return o; };
const NAO_L = { ...SOLTO_O, ...dobra133(1, 575) };
const naoL = k => ({ ...arcoA(SOLTO_O, NAO_L, k), ...(k > 0.55 ? { palmas: 'd', palmasK: sm((k - 0.55) / 0.45) } : {}) });
// [133] marcas próprias do quadro (voltam ao estado de base em todo quadro: regra 198)
const CASA_ESCURO = 0.35;   // o quanto a casa de Paulo escurece no 13/15 (a luz atrás dele soma ≥ 40: L1)
let _tabChave = null, _tabuas = null, _agua = null, _contra133 = null, _olhar08 = null, _bolsaReg = null;
const _maoTela133 = {}, _wAnt133 = {};
// [133 rev 1 · o revisor: no 06 (e no 15) um jarro da prateleira saía FATIADO pela borda de cima e lia "cone de trânsito" (regras 68/107)] a PRATELEIRA com os jarros (da casa de
//   086/091) fica FORA desta história inteira (nunca aparece: nada de entra-e-sai entre os planos da mesma casa); o NICHO da lamparina fica e entra na checagem K5
//   (peça de cenário pequena: inteira no quadro ou fora dele, nunca fatiada pela borda)
const PRATELEIRA = scene.children.filter(m => m.isMesh && Math.abs(m.position.z + 2.31) < 0.03 && m.position.y > 2.3 && m.position.y < 2.75 && m.position.x > KX + 0.5 && m.position.x < KX + 2.7);
PRATELEIRA.forEach(m => m.visible = false);
const NICHO = scene.children.filter(m => m.isMesh && Math.abs(m.position.x - LAMP.x) < 0.01 && m.position.z < -2.3 && m.position.z > -2.4 && Math.abs(m.position.y - LAMP.y) < 0.25);
// [rev 2 · o revisor: no 15 o VASINHO saía cortado pela borda direita] os adereços da ESCRIVANINHA também: o vaso (com o broto), o tinteiro e o pergaminho
const VASO_M = scene.children.filter(m => m.isMesh && Math.abs(m.position.x - (ESCR.x + 0.27)) < 0.005 && Math.abs(m.position.z - (ESCR.z - 0.1)) < 0.005);
const TINT_M = scene.children.filter(m => m.isMesh && Math.abs(m.position.x - TINT.x) < 0.005 && Math.abs(m.position.z - TINT.z) < 0.005 && Math.abs(m.position.y - (ESCR_H + 0.025)) < 0.005);
const PECAS_K5 = () => [['o nicho', NICHO], ['o vaso', [...VASO_M, BROTO2]], ['o tinteiro', TINT_M], ['o pergaminho', [PERG]], ...PRATELEIRA.filter(m => m.visible).map((m, i) => [`a prateleira/jarro ${i}`, [m]])];
