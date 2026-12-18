// ═════════ [139] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
//   AG o servo SEGURA a MANGA do colega (a mão ≤ 3% do ponto da manga desenhada, abaixo do ombro, longe do rosto) · AF NENHUMA mão do servo no pescoço/rosto do colega
//   (≥ 6% da largura, o vídeo inteiro) · CB a palma de COBRAR à altura do peito · AL o "manda prender" aponta LONGE (regra 173: cotovelo abaixo do ombro, ombro → mão ≤ 30°
//   da horizontal, a mão ≥ 5% da borda) · ES a ESCOLTA sem contato (regra 170: as mãos de um ≥ 8% do corpo do outro) e o colega anda ≥ 1/3 da largura · RO o ROLO só fecha
//   com a mão do rei (≤ 2,5%) · LV o servo LEVANTA (o topo da cabeça sobe ≥ 15% da altura do corpo na tela) · SA o servo SAI ≥ 1/3 da largura · K9 a MESA do rei inteira ou fora
//   · P5 a pele do servo e do colega na faixa dos outros · E9 Jesus e o rei nunca sorriem/riem nem ficam de olhos a meio · J9 Jesus nunca na moldura da parábola · [rev] OI a palma do "não" nunca ao lado do ombro · E9 também o servo (olhos abertos, sem sorriso)
const AGARRA_MAX = 0.03, PESCOCO_MIN = 0.06, COBRA_V = [490, 580], APONTA_ANG = 30, APONTA_BORDA = 0.05, ESCOLTA_MIN = 0.08, ROLO_MAO = 0.025, LEVANTA_MIN = 0.15, SAI_MIN = 1 / 3;
const _lv139 = {}, _sa139 = {}, _ng139 = {}, OI_FORA = 30, OI_V = 560, NG_AMP = 8, NG_V = 560;
// ES: a menor folga NA TELA entre uma mão de um e o OUTRO (as duas mãos dele e o corpo: o eixo do cartão de v 450 a 950 menos meia largura do manto, u ± 130)
function escGap139(a, b) { let best = { d: 9 };
  for (const [x, y] of [[a, b], [b, a]]) for (const sd of [-1, 1]) { const H = SPx(maoW(x, sd)), A = SPx(poseCartao(y, 300, 450)), B = SPx(poseCartao(y, 300, 950)), half = Math.abs(SPx(poseCartao(y, 430, 700))[0] - SPx(poseCartao(y, 300, 700))[0]);
    const vx = B[0] - A[0], vy = B[1] - A[1], k = clamp(((H[0] - A[0]) * vx + (H[1] - A[1]) * vy) / (vx * vx + vy * vy)), dc = Math.hypot(H[0] - A[0] - k * vx, H[1] - A[1] - k * vy);
    const dm = Math.min(...[-1, 1].map(so => { const M = SPx(maoW(y, so)); return Math.hypot(H[0] - M[0], H[1] - M[1]); })), d = Math.min(dc - half, dm) / W;
    if (d < best.d) best = { d, x, y }; }
  return best; }
const dTela139 = (A, Bp) => { const a = SPx(A), b = SPx(Bp); return Math.hypot(a[0] - b[0], a[1] - b[1]) / W; };
const E_PROIBE139 = /^(calmo|semi|serenoSorri|sorri|ri$|risada|happy|alegre|falaAlegre|ternura|sorrisoFalso)/;
function auditoria139(res, vis) {
  const visK = k => cards[k] && cards[k].m.visible;
  // (AG · pedido "no máximo segurando a manga/braço", regra 188 MEDIDA) a mão direita do servo no ponto da manga desenhada do colega; esse ponto abaixo do ombro (v ≥ 470)
  if (_agarra && visK(_agarra.de) && visK(_agarra.em)) { const { de, sd, em } = _agarra, M = mangaDe(em), d = dTela139(maoW(de, sd), M), b = bracoPos(_pose[em].arms, -1), vm = lerp(b.cot[1], b.mao[1], 0.4);
    res.agarra = +d.toFixed(4);
    if (d > AGARRA_MAX) res.caixas.push(`AGARRA: a mão de ${de} a ${(d * 100).toFixed(1)}% da manga de ${em} (> 3%: regra 188, contato medido)`);
    if (vm < 470) res.caixas.push(`AGARRA: o ponto segurado de ${em} acima do ombro (v ${vm.toFixed(0)} < 470: nunca no pescoço)`); }
  // (AF · pedido "NADA de esganar / mão no pescoço") em qualquer quadro com os dois, cada mão do servo longe do pescoço (v 410) e do rosto do colega
  if (visK('servo') && visK('colega') && _pose.servo && _pose.servo.arms) for (const sd of [-1, 1]) { const mw = maoW('servo', sd);
    for (const [nome, P] of [['o pescoço', poseCartao('colega', 300, 410)], ['o rosto', rostoCartao('colega')]]) { const d = dTela139(mw, P);
      if (d < PESCOCO_MIN) res.caixas.push(`MÃO NO ${nome === 'o rosto' ? 'ROSTO' : 'PESCOÇO'}: a mão ${sd < 0 ? 'esquerda' : 'direita'} do servo a ${(d * 100).toFixed(1)}% d${nome} do colega (< 6%)`); } }
  // (CB · pedido "palma exigindo") a palma de cobrar: concha na mão do lado, o punho à altura do PEITO (v 490..580 no cartão)
  if (_cobra && visK(_cobra.k)) { const po = _pose[_cobra.k], v = bracoPos(po.arms, _cobra.sd).mao[1];
    if (po.concha !== (_cobra.sd < 0 ? 'e' : 'd')) res.caixas.push(`COBRA: ${_cobra.k} sem a palma aberta para cima`);
    if (v < COBRA_V[0] || v > COBRA_V[1]) res.caixas.push(`COBRA: a palma de ${_cobra.k} fora da altura do peito (v ${v.toFixed(0)} fora de ${COBRA_V[0]}..${COBRA_V[1]})`); }
  // (AL · regra 173 + pedido "aponta com a palma") cotovelo abaixo do ombro, a linha ombro → mão a ≤ 30° da horizontal, a mão ≥ 5% da borda do quadro, a palma aberta
  if (_apontaLonge && visK(_apontaLonge.k)) { const { k, sd } = _apontaLonge, po = _pose[k], b = bracoPos(po.arms, sd), ang = Math.abs(Math.atan2(b.sh[1] - b.mao[1], Math.abs(b.mao[0] - b.sh[0]))) * 180 / Math.PI, q = SPx(maoW(k, sd));
    res.aponta = +ang.toFixed(1);
    if (b.cot[1] < b.sh[1]) res.caixas.push(`APONTA: o cotovelo de ${k} acima do ombro (regra 173)`);
    if (ang > APONTA_ANG) res.caixas.push(`APONTA: o braço de ${k} a ${ang.toFixed(0)}° da horizontal (> ${APONTA_ANG}°: regra 173)`);
    if (Math.min(q[0], W - q[0]) / W < APONTA_BORDA) res.caixas.push(`APONTA: a mão de ${k} a menos de 5% da borda`);
    if (po.concha !== (sd < 0 ? 'e' : 'd')) res.caixas.push(`APONTA: ${k} sem a palma aberta (nunca o dedo)`); }
  // (ES · regra 170 + pedido "guarda ao lado SEM tocá-lo") nenhuma mão de um a menos de 8% do peito do outro; no fim, o colega andou ≥ 1/3 da largura NA TELA
  if (_escolta) { const [a, b] = _escolta.ks;
    if (visK(a) && visK(b)) { const g = escGap139(a, b); res.escoltaGap = +g.d.toFixed(4);
      if (g.d < ESCOLTA_MIN) res.caixas.push(`ESCOLTA COM CONTATO: a mão de ${g.x} a ${(g.d * 100).toFixed(1)}% de ${g.y} (< 8%: regra 170)`); }
    const xa = SPx(cards[a].m.position)[0], x0 = SPx(V3(ESC0[a][0], cards[a].m.position.y, ESC0[a][1]))[0];   // o ponto de partida projetado (câmera fixa)
    if (_escolta.dx >= _escolta.d - 1e-6) { const g = Math.abs(xa - x0) / W; res.escolta = +g.toFixed(3);
      if (g < SAI_MIN) res.caixas.push(`ESCOLTA: o colega anda só ${(g * 100).toFixed(1)}% da largura (< 33%: regra 38)`); } }
  // (RO · regra 16) o rolo só fecha com a mão esquerda do rei nele
  if (_rolo139 && _rolo139.ativo) { const d = dTela139(maoW('rei', _rolo139.sd), _rolo139.P); res.rolo = +d.toFixed(4);
    if (d > ROLO_MAO) res.caixas.push(`ROLO fecha sem a mão do rei (${(d * 100).toFixed(1)}% > 2,5%: regra 16)`); }
  // (LV · pedido "servo se levanta aliviado") do 1º quadro de joelhos ao fim, o topo da cabeça sobe ≥ 15% da altura do corpo na tela (pés → topo de pé)
  if (_levanta139 && visK(_levanta139.k)) { const k = _levanta139.k, yT = SPx(topoCartao(k))[1];
    if (_t <= _levanta139.a + 1e-6 && _lv139[_cena] === undefined) _lv139[_cena] = yT;
    if (_t >= _levanta139.b && _lv139[_cena] !== undefined) { const alt = Math.abs(SPx(poseCartao(k, 300, 975))[1] - SPx(poseCartao(k, 300, 150))[1]) || 1, g = (_lv139[_cena] - yT) / alt; res.levanta = +g.toFixed(3);
      if (g < LEVANTA_MIN) res.caixas.push(`LEVANTA: a cabeça de ${k} sobe só ${(g * 100).toFixed(1)}% do corpo (< 15%)`); } }
  // (SA · regra 38 + pedido "sai sozinho") no fim da saída, o servo andou ≥ 1/3 da largura na tela ou saiu do quadro
  if (_sai139) { const x = SPx(cards[_sai139.k].m.position)[0]; if (_sai139.ka <= 1e-6) _sa139[_cena] = x;
    if (_sai139.ka >= 0.999 && _sa139[_cena] !== undefined) { const g = Math.abs(x - _sa139[_cena]) / W; res.sai = +g.toFixed(3);
      if (g < SAI_MIN && visK(_sai139.k)) res.caixas.push(`SAI: o servo anda só ${(g * 100).toFixed(1)}% da largura (< 33%)`); } }
  // (K9 · K5 de 133) a MESA do rei com o rolo: inteira no quadro ou fora (nunca fatiada pela borda)
  if (visivel(MESA_RG)) { const c = caixaTela([MESA_RG, PERG]); if (c && !c.atras) { const dentro = c.x1 > -1 && c.x0 < 1 && c.y1 > -1 && c.y0 < 1, inteira = c.x0 >= -1 && c.x1 <= 1 && c.y0 >= -1 && c.y1 <= 1;
    if (dentro && !inteira) res.caixas.push(`MESA FATIADA: a mesa do rei cortada pela borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)}): inteira ou fora`); } }
  // (P5 · "mau" nunca marcado pela pele) a pele do servo e do colega a ≤ 30 de luminância da média dos outros
  { const outros = ['jesus', 'pedro', 'rei', 's1', 's2', 'guarda'].map(k => lumHex(ELENCO[k].pele)), med = outros.reduce((a, b) => a + b, 0) / outros.length;
    for (const k of ['servo', 'colega']) { const d = lumHex(ELENCO[k].pele) - med; if (Math.abs(d) > PELE_FAIXA) res.caixas.push(`PELE de ${k} fora da faixa (${d.toFixed(1)}: > ${PELE_FAIXA})`); } }
  // (E9 · pedido "sem sorriso presunçoso", "sereno de olhos abertos", "rei sério") Jesus e o rei: nada da família alegre, nada de olhos a meio
  for (const k of ['jesus', 'rei']) { if (!visK(k)) continue; const e = (_pose[k] || {}).e || ''; if (E_PROIBE139.test(e) || FAMILIA(e) === 'alegre') res.caixas.push(`EXPRESSÃO de ${k} proibida ('${e}': sereno/sério, olhos abertos, sem sorriso)`); }
  // [rev · E9 com o SERVO] o servo perdoado de olhos fechados com sorriso lia PRESUNÇOSO (11): nada de olhos fechados (FECHA) nem sorriso; o alívio é de olhos abertos
  if (visK('servo')) { const e = (_pose.servo || {}).e || ''; if (FECHA.includes(e) || E_PROIBE139.test(e) || FAMILIA(e) === 'alegre') res.caixas.push(`EXPRESSÃO do servo proibida ('${e}': olhos abertos, sem sorriso presunçoso)`); }
  // (NG · [rev 2] regra 3: o "não" de Jesus) na janela declarada (_nao139 a..b) a CABEÇA balança — |nega| máx. ≥ 8 e ≥ 2 trocas de lado (cada lado com
  //   |nega| ≥ 2) — e NENHUMA mão sobe (o punho abaixo de v 560: mão erguida no "não" lê aceno/"oi"); conferido no 1º quadro depois de b
  if (_nao139 && visK(_nao139.k)) { const { k, a, b } = _nao139, po = _pose[k], z = _ng139[_cena] || (_ng139[_cena] = { m: 0, tr: 0, s: 0, ok: false });
    if (_t >= a && _t <= b) { const n = po.nega || 0; z.m = Math.max(z.m, Math.abs(n)); const sg = n >= 2 ? 1 : n <= -2 ? -1 : 0; if (sg && z.s && sg !== z.s) z.tr++; if (sg) z.s = sg; z.ok = true;
      for (const sd of [-1, 1]) { const v = bracoPos(po.arms, sd).mao[1]; if (v < NG_V) res.caixas.push(`NÃO com a mão ${sd < 0 ? 'esquerda' : 'direita'} de ${k} ERGUIDA (v ${v.toFixed(2)} < ${NG_V}: lê aceno/"oi")`); } }
    if (_t > b && z.ok && (z.m < NG_AMP || z.tr < 2)) res.caixas.push(`NÃO sem a negação de cabeça: ${k} (nega máx. ${z.m.toFixed(2)}, ${z.tr} trocas de lado: precisa ≥ ${NG_AMP} e ≥ 2)`); }
  // (OI · [rev] regra 3: o "não" é a palma à frente do PEITO) uma palma de pé (palmas, palmasK > 0,5) com o punho mais de 30 unidades PARA FORA da linha do ombro
  //   (u > 416 à direita, < 184 à esquerda) e acima de v 560 (do peito para cima) lê "oi"/tchau: a de 137 (u 499, v 515) reprovada no 04
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || !po.palmas || (po.palmasK ?? 1) <= 0.5) continue;
    for (const sd of [-1, 1]) { if (!(po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd'))) continue; const [u, v] = bracoPos(po.arms, sd).mao, fora = sd * (u - OMBRO[sd]);
      if (fora > OI_FORA && v < OI_V) res.caixas.push(`PALMA "OI": a palma de pé de ${k} ${fora.toFixed(1)} unidades para fora do ombro (u ${u.toFixed(1)}, v ${v.toFixed(0)}: > ${OI_FORA}, acima de v ${OI_V}): o "não" é à frente do peito (regra 3)`); } }
  // (J9 · regra 59/Z7) Jesus e Pedro nunca dentro da moldura da parábola
  if (MOLDURA && MOLDURA.visible) for (const k of ['jesus', 'pedro']) if (visK(k)) res.caixas.push(`${k} DENTRO da moldura da parábola`);
}
