// ——— [134] regras próprias desta história (Mt 18,15-20), cada uma com o seu caso NO LIMITE em p_teste.js / testes.sh (regra 140) ———
//   B1/B2/B2b vêm de 127 (lições "mão salta", "braços em W", "punhos em W", medidas no DESENHO); O2, T3, K1, A2, L3, M3 e H2 são novas
const _maoTela134 = {}, _wAnt134 = {};   // por QUADRO (round(t·30)): a AUDIT roda o mesmo t mais de uma vez; compara com o quadro f − 1
// o ângulo (graus) no cotovelo DESENHADO: 180 = braço reto
const angCot134 = b => { const a = [b.sh[0] - b.cot[0], b.sh[1] - b.cot[1]], c = [b.mao[0] - b.cot[0], b.mao[1] - b.cot[1]]; return Math.acos(clamp((a[0] * c[0] + a[1] * c[1]) / (Math.hypot(...a) * Math.hypot(...c) || 1), -1, 1)) * 180 / Math.PI; };
// o GANHO de luminância do pool 'p' (o contraluz) no HALO ao lado da cabeça de k (1,5 raio da cabeça desenhada, para fora, dos DOIS lados: vale o MENOR), no quadro renderizado
//   SEM e COM as peças do pool (como o halo da L1 herdada, regra 188: mede o desenho)
function halo134(k) { const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qe = proj(E0.x, E0.y, E0.z), r = Math.abs(qe[0] - qf[0]) * (TESTE === 'luzDoisDentro' ? 0 : 1);
  const pts = [[qf[0] - 1.5 * r, qf[1], qf[2]], [qf[0] + 1.5 * r, qf[1], qf[2]]], luz = POOLS.p.filter(m => m.visible);
  luz.forEach(m => m.visible = false); R.render(scene, cam); const sem = pts.map(q => _dentroQ(q) ? _lumBox(q) : null);
  luz.forEach(m => m.visible = true); R.render(scene, cam); const g = pts.map((q, i) => sem[i] == null ? null : _lumBox(q) - sem[i]).filter(v => v != null);
  return g.length ? Math.min(...g) : null; }
const CIMA_REVIRA = 0.9, ERGUE_REVIRA = 0.5, MEIO_ALT = 0.40, LUZ_DOIS_MIN = 40, TESTEMUNHA_DIST = 1.4, AFASTA_DIST = 1.0, MEIO_PES = 0.04, OMBRO_COT_MAX = 165;
function auditoria134(res, vis) {
  const vk = vis.map(([k]) => k), f = Math.round(_t * 30);
  // (B1 · de 127, regra 2 · lição "mão saltando entre poses") nenhuma MÃO desenhada SALTA: de um quadro para o seguinte do MESMO plano, cada mão anda no máximo 5% da largura
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || !cards[k].m.visible) continue;
    for (const sd of [-1, 1]) { const q = SPx(poseCartao(k, ...bracoPos(po.arms, sd).mao)), id = k + '|' + sd, A = _maoTela134[id + '|' + (f - 1)]; _maoTela134[id + '|' + f] = { cena: _cena, q };
      if (A && A.cena === _cena) { const d = Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; if (d > 0.05) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%: regra 2)`); break; } } } }
  // (B2 · de 127, regras 2/36) BRAÇOS EM W: os DOIS antebraços erguidos quase na vertical (a mão ≥ 40 px acima do cotovelo e o desvio lateral < 0,6 da subida), no desenho
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    const ergue = sd => { const b = bracoPos(po.arms, sd), sobe = b.cot[1] - b.mao[1]; return sobe >= 40 && Math.abs(b.mao[0] - b.cot[0]) < 0.6 * sobe; };
    if (ergue(-1) && ergue(1)) res.caixas.push(`BRAÇOS EM W: ${k} com os dois antebraços erguidos (regras 2/36)`); }
  // (B2b · de 127) PUNHOS ALTOS EM W: as duas mãos acima de v 575, cada antebraço subindo (a mão ≥ 30 px acima do cotovelo) e as mãos a ≥ 60 px uma da outra, por > 3 quadros
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue; const A = _wAnt134[k + '|' + (f - 1)];
    const b = [-1, 1].map(sd => bracoPos(po.arms, sd)), w = b.every(x => x.mao[1] < 575 && x.cot[1] - x.mao[1] >= 30) && Math.abs(b[1].mao[0] - b[0].mao[0]) >= 60;
    const n = w ? ((A && A.cena === _cena ? A.n : 0) + 1) : 0; _wAnt134[k + '|' + f] = { cena: _cena, n };
    if (n > 3) res.caixas.push(`PUNHOS ALTOS EM W: ${k} com as duas mãos altas no peito, cada uma do seu lado, por ${n} quadros (> 3)`); }
  // (H2 · pedido "nada de raiva: o ofendido triste, não com raiva; a comunidade triste, não com desprezo") ninguém, em nenhum plano, com cara de raiva ou de trama
  for (const k of vk) { const fm = FAMILIA((_pose[k] || {}).e); if (fm === 'raiva' || fm === 'trama') { res.caixas.push(`${k} com cara de ${fm} ('${_pose[k].e}'): nesta história ninguém tem raiva nem desprezo`); break; } }
  // (O2 · pedido "aperto de mão / mão no ombro" · regras 154/188/197) a MÃO NO OMBRO de 06 (_maoOmbro), além da T1 herdada (≤ 3% da quina do ombro, o cotovelo abaixo
  //   do ombro): o braço de quem toca DOBRADO (o ângulo no cotovelo ≤ 165°: o braço reto e duro lê como empurrão/robô), a mão no ombro e não no pescoço nem no braço
  //   (v do alvo no desenho do outro entre 470 e 520) e quem toca na FRENTE de quem é tocado (a mão por cima do ombro, nunca por trás dele)
  if (_maoOmbro && cards[_maoOmbro.quem].m.visible && cards[_maoOmbro.outro].m.visible) { const { quem, sd, outro } = _maoOmbro, po = _pose[quem], b = bracoPos(po.arms, sd), ang = angCot134(b);
    if (ang > OMBRO_COT_MAX) res.caixas.push(`MÃO NO OMBRO com o braço RETO: ${quem} (${ang.toFixed(0)}° no cotovelo > ${OMBRO_COT_MAX}°: lê como empurrão)`);
    const alvo = OMBRO_ALVO(-sd)[1]; if (alvo < 470 || alvo > 520) res.caixas.push(`MÃO NO OMBRO fora do ombro de ${outro} (v ${alvo} fora de 470–520)`);
    if (cam.position.distanceTo(cards[quem].m.position) > cam.position.distanceTo(cards[outro].m.position) - 0.04) res.caixas.push(`MÃO NO OMBRO: ${quem} toca ${outro} por TRÁS (a mão sumiria atrás dele)`); }
  // (T3 · pedido "testemunhas sem ameaça, sem cerco: de lado, palmas abertas") as TESTEMUNHAS (_testemunhas) ficam do MESMO lado de a3 que o homem, na tela (nunca em volta
  //   dele), a ≥ 1,4 m dele (no chão), sem mão erguida (v < 455), sem dedo apontado e sem cara de raiva/trama (a H2)
  //   [revisão v135] com a3 FORA do quadro (o 08 novo), vale o LUGAR dele no mundo (alvoP): o lado na tela pela projeção desse ponto, a distância no chão
  if (_testemunhas && (_testemunhas.alvoP || cards[_testemunhas.alvo].m.visible)) { const { ks, alvo, lado, alvoP } = _testemunhas, Pa = alvoP ? V3(alvoP[0], 0, alvoP[1]) : cards[alvo].m.position,
      xa = alvoP ? SPx(V3(alvoP[0], 1.5, alvoP[1]))[0] : SPx(rostoCartao(alvo))[0], sl = cards[lado].m.visible ? Math.sign(SPx(rostoCartao(lado))[0] - xa) : 0;
    for (const k of ks) { if (!cards[k].m.visible) continue; const po = _pose[k] || {}, P = cards[k].m.position, x = SPx(rostoCartao(k))[0];
      if (sl && Math.sign(x - xa) !== sl) res.caixas.push(`TESTEMUNHA ${k} do outro lado de ${alvo} (cerco: regra do pedido)`);
      const d = Math.hypot(P.x - Pa.x, P.z - Pa.z); if (d < TESTEMUNHA_DIST) res.caixas.push(`TESTEMUNHA ${k} a ${d.toFixed(2)} m de ${alvo} (< ${TESTEMUNHA_DIST}: pressiona)`);
      if (po.dedo || po.dedoE) res.caixas.push(`TESTEMUNHA ${k} aponta o dedo (acusa)`);
      if (po.arms) for (const sd of [-1, 1]) if (bracoPos(po.arms, sd).mao[1] < 455) { res.caixas.push(`TESTEMUNHA ${k} com a mão ERGUIDA (v ${bracoPos(po.arms, sd).mao[1].toFixed(0)} < 455: ameaça)`); break; } } }
  // (K1 · pedido "a pessoa vai embora sozinha, de costas, ninguém expulsa/empurra; tom triste") quem SE AFASTA (_afasta): depois de 'desde', ninguém visível a < 1,0 m
  //   dele (no chão), ninguém mais andando (_anda só com ele), ele com cara TRISTE; e ninguém da comunidade (ks) visível com cara alegre (desprezo/alívio)
  if (_afasta && _t >= _afasta.desde && cards[_afasta.k].m.visible) { const { k, ks } = _afasta, P = cards[k].m.position;
    for (const o of vk) { if (o === k || !cards[o].m.visible) continue; const Q = cards[o].m.position, d = Math.hypot(P.x - Q.x, P.z - Q.z); if (d < AFASTA_DIST) { res.caixas.push(`AFASTA: ${o} a ${d.toFixed(2)} m de ${k} (< ${AFASTA_DIST}: lê como empurrão/expulsão)`); break; } }
    if (_anda && _anda.ks.some(o => o !== k)) res.caixas.push(`AFASTA: ${_anda.ks.filter(o => o !== k).join(', ')} anda junto (lê como expulsão)`);
    if (FAMILIA((_pose[k] || {}).e) !== 'triste') res.caixas.push(`AFASTA: ${k} sem a cara TRISTE ('${(_pose[k] || {}).e}')`);
    for (const o of ks) if (cards[o].m.visible && FAMILIA((_pose[o] || {}).e) === 'alegre') res.caixas.push(`AFASTA: ${o} sorri enquanto ${k} vai embora (desprezo)`); }
  // (A2 · pedido "ligar na terra / no céu: o gesto para baixo e para cima, cuidando do braço T/W") o APONTAR de Jesus (_aponta134), nos trechos PARADOS: para BAIXO o
  //   braço quase reto (≥ 160° no cotovelo), a mão bem abaixo do ombro (v ≥ 600) e para fora do corpo (≥ 100 px da linha do ombro), com o dedo; para CIMA a mão acima de
  //   v 380 (bem acima do ombro), para fora (≥ 520 px, longe da cabeleira: a W13b mede o contorno) e o dedo; o outro braço SOLTO (abaixo de v 600)
  if (_aponta134 && cards[_aponta134.k].m.visible) { const { k, baixo = [], cima = [] } = _aponta134, po = _pose[k], b = bracoPos(po.arms, 1), o = bracoPos(po.arms, -1), em = L => L.some(([a, c]) => _t >= a && _t < c);
    if (em(baixo)) { const ang = angCot134(b);
      if (!po.dedo) res.caixas.push(`APONTA PARA BAIXO sem o dedo: ${k}`);
      if (ang < 160) res.caixas.push(`APONTA PARA BAIXO com o braço dobrado: ${k} (${ang.toFixed(0)}° < 160°)`);
      if (b.mao[1] < 600) res.caixas.push(`APONTA PARA BAIXO com a mão alta: ${k} (v ${b.mao[1].toFixed(0)} < 600)`);
      if (b.mao[0] - b.sh[0] < 100) res.caixas.push(`APONTA PARA BAIXO com a mão colada ao corpo: ${k} (${(b.mao[0] - b.sh[0]).toFixed(0)} px < 100: lê como braço caído)`); }
    if (em(cima)) { if (!po.dedo) res.caixas.push(`APONTA PARA CIMA sem o dedo: ${k}`);
      if (b.mao[1] > 380) res.caixas.push(`APONTA PARA CIMA com a mão baixa: ${k} (v ${b.mao[1].toFixed(0)} > 380)`);
      if (b.mao[0] < 520) res.caixas.push(`APONTA PARA CIMA com a mão perto da cabeça: ${k} (u ${b.mao[0].toFixed(0)} < 520)`); }
    if ((em(baixo) || em(cima)) && o.mao[1] < 600) res.caixas.push(`APONTA: o outro braço de ${k} não está solto (v ${o.mao[1].toFixed(0)} < 600: W/T)`); }
  // (L3 · regras 42/188 + lição "luz declarada que não se vê") a luz suave atrás dos DOIS que pedem (_luzDois), depois que chega (o ≥ 0,99): o halo ao lado da cabeça de
  //   CADA um soma ≥ 40 de luminância (os dois lados da cabeça; vale o menor)
  if (_luzDois && _luzDois.o >= 0.99) { res.luzDois = {}; for (const k of _luzDois.ks) { if (!cards[k].m.visible) { res.caixas.push(`LUZ DOS DOIS: ${k} fora do quadro`); continue; }
    const g = halo134(k); res.luzDois[k] = g == null ? null : +g.toFixed(1); if (g == null) res.caixas.push(`LUZ DOS DOIS: o halo de ${k} fora do quadro (não se mede)`);
    else if (g < LUZ_DOIS_MIN) res.caixas.push(`LUZ DOS DOIS fraca em ${k}: só +${g.toFixed(1)} de luminância no halo (< ${LUZ_DOIS_MIN}: regra 42)`); } }
  // (M3 · pedido "Jesus no meio de uma roda de três, em arco, não fileira de foto") depois de 'desde' (_meioJ): Jesus visível, na tela ENTRE o mais à esquerda e o mais à
  //   direita dos outros (o rosto), e os PÉS de todos com alturas na tela espalhadas ≥ 4% da altura (o arco; a fileira tem os pés na mesma linha)
  if (_meioJ && _t >= _meioJ.desde) { const { k, ks } = _meioJ, vs = ks.filter(o => cards[o].m.visible);
    if (cards[k].m.visible) { const T = topoCartao(k), P = cards[k].m.position, aJ = (proj(T.x, T.y, T.z)[1] - proj(P.x, P.y, P.z)[1]) / 2;   // [revisão v135] o momento-título: Jesus grande (regras 7/64)
      if (aJ < MEIO_ALT) res.caixas.push(`NO MEIO: ${k} pequeno (${(aJ * 100).toFixed(1)}% < ${MEIO_ALT * 100}% da altura: o momento-título, regras 7/64)`); }
    if (!cards[k].m.visible) res.caixas.push(`NO MEIO: ${k} fora do quadro`);
    else if (vs.length >= 2) { const xs = vs.map(o => SPx(rostoCartao(o))[0]), x = SPx(rostoCartao(k))[0];
      if (!(x > Math.min(...xs) && x < Math.max(...xs))) res.caixas.push(`NO MEIO: ${k} não está entre os outros na tela`);
      const ys = [k, ...vs].map(o => SPx(cards[o].m.position)[1]), sp = (Math.max(...ys) - Math.min(...ys)) / H;
      if (sp < MEIO_PES) res.caixas.push(`NO MEIO: os pés em FILEIRA (espalhados ${(sp * 100).toFixed(1)}% < ${MEIO_PES * 100}% da altura: foto de grupo, não roda)`); } }
  // (E5 · revisão v135 r2, regra 71) OLHO REVIRADO: com cima ≥ 0,9 o toon2 desenha o branco do olho inteiro e a pupila COLADA no alto; sem a cabeça erguida
  //   (ergue < ERGUE_REVIRA) isso lê como "revirar os olhos" (desdém), nunca como olhar para o céu. Olhar para o alto = ergue (os traços sobem, pupilas no centro)
  for (const k of Object.keys(cards)) { if (!cards[k].m.visible) continue; const po = _pose[k]; if (!po) continue;
    if ((po.cima || 0) >= CIMA_REVIRA && (po.ergue || 0) < ERGUE_REVIRA) res.caixas.push(`OLHO REVIRADO: ${k} com a pupila colada no alto (cima ${(po.cima || 0).toFixed(2)} ≥ ${CIMA_REVIRA}) sem a cabeça erguida (ergue ${(po.ergue || 0).toFixed(2)} < ${ERGUE_REVIRA}: regra 71)`); }
  auditoria134luz(res);   // (E4: a borda da luz)
}

// (E4 · revisão v135, regra 140) a LUZ (o pool 'p': contraluz e poça) não pode acabar numa LINHA: ao lado dos pés de quem está sob a luz (_luzPai / _luzDois), em duas faixas
//   (uma de cada lado, de 1,8 a 3,2 raios da cabeça desenhada para fora; de 2 raios acima dos pés a 1 abaixo), o GANHO de luminância da luz (quadro COM − SEM as peças),
//   linha a linha, não pode SALTAR mais que BORDA_LUZ_MAX em 3 px (a luz que se apaga em fade varia < 1; o chão que corta a peça dá 12–30)
const BORDA_LUZ_MAX = 6;
function _faixaRows(x0, y0, w, h) { const gl = R.getContext(), bb = new Uint8Array(4 * w * h); gl.readPixels(x0, y0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, bb); const r = [];
  for (let y = 0; y < h; y++) { let s = 0; for (let x = 0; x < w; x++) { const i = 4 * (y * w + x); s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; } r.push(s / w); } return r; }
function bordaLuz134(k) { const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qe = proj(E0.x, E0.y, E0.z), P = cards[k].m.position, qp = proj(P.x, 0, P.z);
  const r = Math.abs(qe[0] - qf[0]) / 2 * W, cx = (qp[0] + 1) / 2 * W, cy = (qp[1] + 1) / 2 * H, h = Math.round(3 * r), y0 = Math.round(cy - r), w = Math.max(4, Math.round(1.4 * r));
  const fx = [Math.round(cx - 3.2 * r), Math.round(cx + 1.8 * r)].filter(x => x >= 0 && x + w <= W && y0 >= 0 && y0 + h <= H); if (!fx.length) return null;
  const luz = POOLS.p.filter(m => m.visible); if (!luz.length) return null;
  luz.forEach(m => m.visible = false); R.render(scene, cam); const sem = fx.map(x => _faixaRows(x, y0, w, h));
  luz.forEach(m => m.visible = true); R.render(scene, cam); const com = fx.map(x => _faixaRows(x, y0, w, h));
  let mx = 0, at = 0; com.forEach((c, j) => { const g = c.map((v, y) => v - sem[j][y]); for (let y = 0; y + 3 < g.length; y++) { const d = Math.abs(g[y + 3] - g[y]); if (d > mx) { mx = d; at = y0 + y; } } });
  return { mx, y: H - at }; }
function auditoria134luz(res) {
  const ks = []; if (_luzPai && _luzPai.o > 0.01 && cards[_luzPai.k].m.visible) ks.push(_luzPai.k); if (_luzDois && _luzDois.o > 0.01) for (const k of _luzDois.ks) if (cards[k].m.visible) ks.push(k);
  res.bordaLuz = {}; for (const k of ks) { const b = bordaLuz134(k); if (!b) continue; res.bordaLuz[k] = +b.mx.toFixed(1);
    if (b.mx > BORDA_LUZ_MAX) res.caixas.push(`BORDA DURA NA LUZ junto aos pés de ${k}: o ganho salta ${b.mx.toFixed(1)} em 3 px (y ${b.y.toFixed(0)}; > ${BORDA_LUZ_MAX}: a peça cortada pelo chão, regra 140)`); } }
