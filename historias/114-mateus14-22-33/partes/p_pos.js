// ═════════ [111] posições, poses e efeitos (o lago em x = −2400) ═════════
Object.assign(SEED, { pedro: 11, jesus: 1, d3: 17, d4: 19 });
const angCam = () => Math.atan2(cam.position.y - _alvo.y, Math.hypot(cam.position.x - _alvo.x, cam.position.z - _alvo.z)) * 180 / Math.PI;
// a BEIRA (01/03): Jesus na areia, o povo atrás (fileira de trás nos vãos: regras 105/117), d3 com o cesto dos pães que sobraram
const JB = [LX - 1.0, SH + 4.6];
const POVO = { a1: [LX - 0.2, SH + 4.1], velho: [LX + 0.6, SH + 4.0], a2: [LX + 1.4, SH + 4.1] };
const D3B = [LX + 0.95, SH + 4.3];
// o MONTE (02): a trilha pela frente da crista (z = MTE.cz + 0,5) e o alto
const ZT = MTE.cz + 0.6, XT0 = XM - 1.55, XT1 = XM - 0.2, XO = MTE.cx - 0.2;
const montePe = x => montY(x, ZT) + 0.02;
// o BARCO: quem está no convés (dx ao longo do barco, dz através; o convés tem ± 0,7 m)
const NO_B0 = { d4: [-0.85, -0.05], d3: [0.0, -0.05], pedro: [0.85, 0.05] };   // Pedro do lado da PROA (+x): o mais perto de Jesus, que vem da direita
const NO_BARCO = { ...NO_B0 };   // (o render volta a NO_B0 a cada quadro: função de t, regra 198)
let _bc = { x: XN, z: ZN, hv: 0, pt: 0, rl: 0 };
// o barco num ponto, com o balanço do MAR (0 = parado, 1 = tempestade): arfagem, cabeceio e balanço lateral pequenos, função de t (regra 198)
function barcoEm(x, z, t, mar) { const hv = mar * 0.055 * Math.sin(t * 2.3), pt = mar * 0.03 * Math.sin(t * 1.7 + 0.6), rl = mar * 0.025 * Math.sin(t * 2.0 + 1.1);
  BARCO.visible = true; BARCO.position.set(x, BARCO_Y + hv, z); BARCO.rotation.set(rl, 0, pt); BARCO.updateMatrixWorld(true); _bc = { x, z, hv, pt, rl }; }
// a altura do convés sob o ponto (dx, dz) do barco
const deckY = (dx, dz = 0) => BARCO_Y + _bc.hv + (DECK + 0.03) * BOAT_S + dx * Math.sin(_bc.pt) - dz * Math.sin(_bc.rl);
const noBarco = k => [_bc.x + NO_BARCO[k][0], _bc.z + NO_BARCO[k][1], deckY(NO_BARCO[k][0], NO_BARCO[k][1])];
// as ONDAS em volta de (cx, cz): cada crista anda em −x e NASCE/SOME no meio do caminho (sem estalo); a altura = vento(t); nada a < 'livre' m dos pontos livres (os pés à vista)
function ondas(t, cx, cz, vento, livres = [], raio = 16, n = ONDAS.length) {
  ONDAS.forEach((G, i) => { G.visible = false; if (i >= n || vento <= 0.02) return; const span = 9, u = ((t * 0.55 + rnd(i * 3.7) * span) % span) / span;
    const x = cx + (rnd(i * 1.3) - 0.5) * 2 * raio + span * (0.5 - u), z = cz - 1.6 - rnd(i * 5.1) * raio * 0.9 + (i % 3 === 0 ? raio * 0.35 : 0);
    if (Math.abs(x - _bc.x) < 3.4 && Math.abs(z - _bc.z) < 1.6) return;
    for (const [px, pz, r] of livres) if (Math.hypot(x - px, z - pz) < r) return;
    const h = vento * (0.35 + 0.35 * rnd(i * 7.7)) * Math.sin(Math.PI * u), rx = 1.1 + rnd(i * 2.2) * 0.9;
    if (h < 0.02) return; G.visible = true; G.position.set(x, -0.02, z); G.scale.set(rx, h, 0.45 + 0.2 * rnd(i)); G.updateMatrixWorld(true); }); }
// o VENTO: traços que passam da direita para a esquerda (o vento contra), rente à água (y 0,1–0,35) e bem acima das cabeças (y ≥ 2,7)
function vento(t, cx, cz, k, atras = false) { VENTOS.forEach((m, i) => { m.visible = false; if (k <= 0.02) return; const span = 14, u = ((t * (5 + 2 * rnd(i)) + rnd(i * 9.1) * span) % span);
  const alto = atras || i % 2 === 0, y = alto ? 2.7 + rnd(i * 4.3) * 1.6 : 0.12 + rnd(i * 4.3) * 0.22, x = cx + span / 2 - u, z = atras ? cz - 1.5 - rnd(i * 6.1) * 5 : cz + 1.0 - rnd(i * 6.1) * 6;   /* atras (18–21): só no ALTO e ATRÁS de quem está na água (regra 13: nada passa na frente do corpo) */
  m.visible = true; m.position.set(x, y, z); m.scale.set(0.6 + rnd(i * 2.1), 1, 1); m.updateMatrixWorld(); }); VENTO_M.opacity = 0.55 * k; }
// os RESPINGOS na proa (x + 2,9 do barco): rajadas de 6 bolinhas em arco, a cada 1,1 s (função de t)
function respingos(t, k) { RESP.forEach((m, i) => { m.visible = false; if (k <= 0.02) return; const per = 1.1, f = ((t + (i % 3) * 0.37) % per) / per, a = rnd(i * 3.3) * 2 - 1;
  if (f > 0.7) return; const q = f / 0.7, px = _bc.x + 2.9 + 0.5 * q * (0.6 + 0.4 * rnd(i)), py = 0.55 + 1.1 * q - 1.9 * q * q, pz = _bc.z + 0.2 + a * 0.6 * q;
  if (py < 0.02 || q < 0.15) return; const e = k * (0.7 + 0.6 * rnd(i * 5)); m.visible = true; m.position.set(px, py, pz); m.scale.set(e, e * 1.8, e); m.updateMatrixWorld(); }); }
// [rev 1 · regras 8/29/88] o ESTOURO: a crista bate no casco em t0 e a água sobe em leque (30 gotas, 0,8 s), dentro do quadro (função pura de t)
function estouro(t, x, y0, z, t0) { JATO_A.forEach((m, i) => { m.visible = false; const q = (t - t0) / 0.8; if (q < 0 || q >= 1) return; const a = (rnd(i * 2.7) - 0.5) * 2.2, v = 0.7 + 0.6 * rnd(i * 4.1);
  const px = x + a * 0.35 * q, py = y0 + v * 2.6 * q - 2.4 * q * q, pz = z + (rnd(i * 8.3) - 0.3) * 0.5 * q; if (py < 0.02) return; const e = (1 - 0.5 * q) * (0.8 + 0.5 * rnd(i * 5.5)); m.visible = true; m.position.set(px, py, pz); m.scale.set(e, e * 1.6, e); m.updateMatrixWorld(); }); }
// os ANÉIS na água: cada passo sobre o mar (ou o afundar) faz um anel que cresce e some em 0,9 s (registrados por instante: função pura de t)
let _ai = 0;
function anel(x, z, t, t0, r1 = 0.55, o = 0.75) { const q = (t - t0) / 0.9; if (q < 0 || q >= 1) return; const m = ANEIS[_ai++]; if (!m) return;
  const r = 0.08 + r1 * Math.sqrt(q); m.visible = true; m.position.set(x, 0.012, z); m.scale.set(r, r, r); m.material.opacity = o * (1 - q); m.updateMatrixWorld(); }
function espuma(x, z, t, r = 0.34) { ESPUMA_C.visible = true; const w = 1 + 0.06 * Math.sin(t * 5.1); ESPUMA_C.position.set(x, 0.02, z); ESPUMA_C.scale.set(r * w, r * w, r * w); ESPUMA_C.updateMatrixWorld(); }   // [rev 1] a espuma na cintura (função pura de t)
// os passos de quem anda sobre a água: um anel em cada passo (o walk de toon2 dá 2 passos por ciclo de 2π)
function passosNaAgua(t, f, ph, xz, tA, tB) { for (let n = Math.ceil((tA * f + ph) / Math.PI); n * Math.PI <= Math.min(t, tB) * f + ph; n++) { const ts = (n * Math.PI - ph) / f; if (ts < tA || t - ts > 0.9) continue; const [x, z] = xz(ts); anel(x, z + 0.05, t, ts, 0.42, 0.7); } }
// poses
const ORA_J = { ...ikRamo(-1, 290, 560, -1), ...ikRamo(1, 310, 560, 1), ora: true };   // mãos postas BAIXAS (longe da barba e do cabelo comprido: regra 199)
const oraJ = k => ({ ...conchaDe(SOLTO_O, k, ORA_J), ...(k > 0.9 ? { ora: true } : {}) });
const FALA_JE = { ...SOLTO_O, ...ikBaixo(-1, 120, 566), concha: 'e' };   // a palma ESQUERDA para cima, perto do corpo (para quem está à esquerda)
// [v115 · regras 4/82/96, brecha do revisor do v112] o GESTO de fala: a mão NUNCA passa pelo quadril. Em vez da reta (que cortava a faixa do quadril com o cotovelo
//   dobrado e era "isentada" por marcar concha desde k > 0,001), a mão sai primeiro PARA FORA, rente à altura em que estava (braço quase reto: sem dobra), até ≥ 86 px
//   para fora do ombro, e só então sobe reta até o gesto. O mesmo ramo de cotovelo nas duas partes (o do gesto: regra 48). A concha só aparece na 2ª parte (já fora do quadril)
const GESTO_K = 0.45;
function gestoP(A, B, k) { k = clamp(k); const pa = _angPad(A), pb = _angPad(B), o = {};
  for (const sd of [-1, 1]) { const nA = sd < 0 ? 'armL' : 'armR', nB = sd < 0 ? 'bendL' : 'bendR', a = bracoPos(pa, sd).mao, b = bracoPos(pb, sd).mao;
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1) { o[nA] = pa[nA]; o[nB] = pa[nB]; continue; }
    const r = ramoDe(pb, sd), sx = OMBRO[sd], mu = sx + sd * Math.max(86, sd * (b[0] - sx)), mv = Math.max(a[1], b[1]) - 12;   // o ponto de passagem: fora do quadril
    const [u, v] = k < GESTO_K ? [lerp(a[0], mu, sm(k / GESTO_K)), lerp(a[1], mv, sm(k / GESTO_K))] : [lerp(mu, b[0], sm((k - GESTO_K) / (1 - GESTO_K))), lerp(mv, b[1], sm((k - GESTO_K) / (1 - GESTO_K)))];
    Object.assign(o, k <= 0 ? { [nA]: pa[nA], [nB]: pa[nB] } : k >= 1 ? { [nA]: pb[nA], [nB]: pb[nB] } : ikRamo(sd, u, v, r)); }
  const P = k >= GESTO_K ? B : A; for (const f of ['palmas', 'dedo', 'concha']) if (P[f]) o[f] = P[f]; return o; }
const FALA_JD = { ...SOLTO_O, ...ikBaixo(1, 480, 566), concha: 'd' };   // a palma DIREITA para cima (para quem está à direita)
const VAI_JD = { ...SOLTO_O, ...ikBaixo(1, 540, 556), concha: 'd' };    // "vão na frente": a mão direita estendida para o barco, palma para cima
const VEM_J = t => ({ ...SOLTO_O, ...ikBaixo(-1, 108 + 28 * Math.max(0, Math.sin(t * 7)), 572), concha: 'e' });   // "venha": a palma para cima balançando para si, baixa ([v115] sempre ≥ 78 px para fora do ombro: fora da faixa do quadril, sem a isenção da concha)
const BORDA = { ...ikBaixo(-1, 214, 690), ...ikBaixo(1, 386, 690) };   // as mãos baixas junto do corpo, segurando a borda do barco (abaixo da borda: não se vê o apoio)
const REMA = t => ({ ...ikBaixo(-1, 246, 672), ...ikBaixo(1, 360, 672), remo: -0.42 + 0.24 * Math.sin(t * 2.6) });
// Pedro afundando: as mãos baixas para os lados (equilíbrio), depois a direita ESTENDIDA para Jesus (à direita), o cotovelo abaixo do ombro (regra 3)
const EQUILIBRA = { ...ikBaixo(-1, 50, 525), ...ikBaixo(1, 550, 525) };   // [rev 1 · regras 4/82/107] EQUILÍBRIO: braços ABERTOS aos lados, mãos na altura do peito, cotovelos abaixo do ombro (nunca a mão no quadril)
const EQUILIBRA_B = { ...ikBaixo(-1, 160, 685), ...ikBaixo(1, 440, 685) };   // de pé na água, já firme: as mãos baixas e afastadas do corpo (nem quadril, nem barra)
const ESTENDE = { ...ikBaixo(-1, 110, 590), ...ikBaixo(1, 561, 295) };   // [rev 1 · regras 3/183] o braço direito RETO na diagonal para cima-direita, longe da cabeça (nada de aceno); o esquerdo aberto (equilíbrio)   // a mão estendida para a DIREITA, na altura do ombro e longe da cabeça (nada de tchau: regra 3)
// a mão de k (lado sd) num ponto do mundo, com o lean do cartão (noDesenho) e o cotovelo no ramo dado
// [v115] o braço de Pedro PENDENTE (o cotovelo para Jesus, o antebraço caído) e o fim, solto ao lado do corpo (do 111/v112, agora usados no 19 e no 20)
const PEND = (a, b = 0.15) => ({ ...ikBaixo(-1, 150, 522), armR: a, bendR: b - a }), PEND_FIM = { ...EQUILIBRA_B, armR: 0.25, bendR: 0 };
const CESTO_PEITO = { ...ikRamo(-1, 236, 672, -1), ...ikRamo(1, 364, 672, 1), cesto: 'pao' };   // [v115 rev 1] o cesto de sobras À FRENTE, braços quase retos: cotovelos junto do corpo (regras 197, R7)
// [v115 rev 1 · regras 132/176] o PEND (braço horizontal, antebraço caído) lia GARÇOM: Pedro ALCANÇA Jesus com o braço direito na DIAGONAL, o cotovelo ABAIXO do ombro
//   (v ≈ 540, 85 px abaixo), o antebraço subindo para ele e a mão ABERTA (palma para cima) na direção dele: continua o "salva-me" até a pegada
const ALCANCA_P = { ...ikBaixo(-1, 150, 522), ...ikBaixo(1, 528, 392) };
const maoNoMundo = (k, sd, Wp, ramo, lean = 0) => { const [u, v] = noDesenho(k, Wp, 0, lean); return ikRamo(sd, u, v, ramo); };
// [rev 2] a PEGADA no antebraço de Pedro: o ponto JUNTO do cotovelo (a mão fechada cobre o cotovelo e o começo do antebraço: o terço perto do cotovelo, longe da mão do desenho: regra 154), no mundo
const PEGA_F = -0.05, punho = k => { const b = bracoPos(_pose[k].arms, 1); return poseCartao(k, b.cot[0] + PEGA_F * (b.mao[0] - b.cot[0]), b.cot[1] + PEGA_F * (b.mao[1] - b.cot[1])); };
// ajoelhado (V1): sempre com as SOLAS à mostra, os dois pés atrás, de um lado
const ajo = (a, lado = 'e') => ({ ajoelhado: a, solas: lado });
const MAOS_B = { ...ikBaixo(-1, 266, 640), ...ikBaixo(1, 334, 640) };   // ajoelhado: as mãos juntas baixas à frente (nunca na barriga com o cotovelo para fora: regra 197)
const ORA_K = { ...ikRamo(-1, 292, 600, -1), ...ikRamo(1, 308, 600, 1), ora: true };
const oraK = k => ({ ...conchaDe(SOLTO_O, k, ORA_K), ...(k > 0.9 ? { ora: true } : {}) });   // ajoelhado: as mãos se juntam BAIXAS, animadas (regra 2)
// estado das regras próprias [111] (zerado a cada quadro no render)
let _cestoPao = null, _pegaPunho = null, _sobreAgua = [], _afunda = null, _segPunho = null, _ventoPara = null, _ajoelha = null, _medo = [], _fantasma = false, _ondaH = null, _pes = false, _passa = [];
