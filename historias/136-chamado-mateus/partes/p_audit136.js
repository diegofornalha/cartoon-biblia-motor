// ═════════ [136] AUDIT própria: as regras de 127 (aprovada) que valem aqui — B1 MÃO SALTA, B2 BRAÇOS EM W, B2b PUNHOS EM W, E2 CONTRAPLANO com o olhar casado — e as
//   regras novas desta história (G1 levantar, G2 ajoelhar dos que chegam, G3 moedas ficam, G4 moeda na mão, G5 palma para o alvo, G6 fariseus sem raiva, G7 Jesus sem
//   sorriso de canto, G8 ternura, G9 brilho que atravessa o chão). Cada regra com um caso em testeQuebra que PRECISA falhar (partes/testes.sh) e, onde há número, um caso no LIMITE (regra 140) ═════════
const _maoTela136 = {}, _wAnt136 = {}, _levH136 = {}, _sentaH136 = {};   // por QUADRO (round(t·30)): a AUDIT roda o mesmo t mais de uma vez (compara com o quadro f − 1)
let _olharContra136 = {};   // o último look de quem o contraplano responde, por plano ('14' → look de Jesus no 14)
const PILHA_VAO = 0.03, BRILHO_CHAO = 0.05, MAO_SALTA = 0.05, LEV_SOBE = 0.15, MOEDA_MAO_D = 0.03, PALMA_V = [470, 600];
const SPx136 = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; };
function auditoria136(res, vis) {
  const vk = vis.map(([k]) => k), f = Math.round(_t * 30), inteiro = Math.abs(_t * 30 - f) < 0.05;
  // (B1 · de 127, regra 2) nenhuma MÃO desenhada SALTA: de um quadro para o seguinte do MESMO plano, cada mão (o ponto desenhado: bracoPos) anda no máximo 5% da largura
  //   na TELA (medida no desenho, com o ajoelhado e o andar: poseCartao)
  if (inteiro) for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    for (const sd of [-1, 1]) { const q = SPx136(poseCartao(k, ...bracoPos(po.arms, sd).mao)), id = k + '|' + sd, A = _maoTela136[id + '|' + (f - 1)]; _maoTela136[id + '|' + f] = { cena: _cena, q };
      if (A && A.cena === _cena) { const d = Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; if (d > MAO_SALTA) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} SALTA ${(d * 100).toFixed(1)}% da largura num quadro (> 5%: regra 2)`); break; } } } }
  // (B2 · de 127, regras 2/36) BRAÇOS EM W: os DOIS antebraços erguidos quase na vertical (a mão ≥ 40 px acima do cotovelo e o desvio lateral < 0,6 da subida), no desenho
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue;
    const ergue = sd => { const b = bracoPos(po.arms, sd), sobe = b.cot[1] - b.mao[1]; return sobe >= 40 && Math.abs(b.mao[0] - b.cot[0]) < 0.6 * sobe; };
    if (ergue(-1) && ergue(1)) res.caixas.push(`BRAÇOS EM W: ${k} com os dois antebraços erguidos (regras 2/36)`); }
  // (B2b · de 127) PUNHOS ALTOS EM W: as duas mãos acima de v 575, cada antebraço subindo (a mão ≥ 30 px acima do cotovelo) e as mãos a ≥ 60 px uma da outra,
  //   por mais de 3 quadros seguidos (0,1 s) = ERRO
  if (inteiro) for (const k of vk) { const po = _pose[k]; if (!po || !po.arms) continue; const A = _wAnt136[k + '|' + (f - 1)];
    const b = [-1, 1].map(sd => bracoPos(po.arms, sd)), w = b.every(x => x.mao[1] < 575 && x.cot[1] - x.mao[1] >= 30) && Math.abs(b[1].mao[0] - b[0].mao[0]) >= 60;
    const n = w ? ((A && A.cena === _cena ? A.n : 0) + 1) : 0; _wAnt136[k + '|' + f] = { cena: _cena, n };
    if (n > 3) res.caixas.push(`PUNHOS ALTOS EM W: ${k} com as duas mãos altas no peito, cada uma do seu lado, por ${n} quadros (> 3)`); }
  // (E2 · de 127) o CONTRAPLANO com o olhar casado: no plano anterior (_contra136.plano) quem fala (de) olha para um lado (o último look dele lá, ≥ 0,3) e, no
  //   contraplano, quem responde com o olhar olha para o lado OPOSTO na tela (look ≥ 0,3 para lá)
  for (const k of vk) if (_pose[k]) _olharContra136[_cena.slice(0, 2) + '|' + k] = _pose[k].look || 0;
  if (_contra136) { const lk = _olharContra136[_contra136.plano + '|' + _contra136.de];
    if (lk === undefined || Math.abs(lk) < 0.3) res.caixas.push(`CONTRAPLANO: ${_contra136.de} não olha para um lado no plano ${_contra136.plano} (look ${lk === undefined ? '—' : lk.toFixed(2)})`);
    else for (const k of _contra136.ks) { const po = _pose[k]; if (!po || !cards[k].m.visible) continue; if ((po.look || 0) * -Math.sign(lk) < 0.3) { res.caixas.push(`CONTRAPLANO: ${k} não olha para o lado de ${_contra136.de} (look ${(po.look || 0).toFixed(2)})`); break; } } }
  // (G1 · "simplesmente levanta", regra 2) o LEVANTAR: antes de 'a' ajoelhado (aj ≥ 0,99), depois de 'b' de pé (aj ≤ 0,01); o aj muda no máximo 0,25 por quadro; e o
  //   TOPO da cabeça DESENHADA sobe ≥ 15% da altura do quadro entre 'a' e 'b' + 0,1 s (o levantar se LÊ na tela, não só no número)
  if (_levanta136 && cards[_levanta136.k].m.visible) { const { k, a, b } = _levanta136, aj = (_pose[k] || {}).aj || 0, y = SPx136(topoCartao(k))[1] / H;
    if (_t < a - 0.02 && aj < 0.99) res.caixas.push(`LEVANTA: ${k} já de pé antes de ${a}`);
    if (_t > b + 0.02 && aj > 0.01) res.caixas.push(`LEVANTA: ${k} ainda ajoelhado depois de ${b}`);
    if (inteiro) { const P = _levH136[f - 1]; if (P && P.cena === _cena && Math.abs(aj - P.aj) > 0.25) res.caixas.push(`LEVANTA de ${k} SALTA ${Math.abs(aj - P.aj).toFixed(2)} num quadro (regra 2)`);
      _levH136[f] = { cena: _cena, aj, y }; const y0 = _levH136[Math.round(a * 30)];
      if (_t >= b + 0.1 && _t < b + 0.1 + 1 / 30 && y0 && y0.cena === _cena && y0.y - y < LEV_SOBE) res.caixas.push(`LEVANTA: a cabeça de ${k} sobe só ${((y0.y - y) * 100).toFixed(1)}% da altura (< 15%: não se lê)`); } }
  // (G2 · "todo mundo sentando junto", regra 2 · a V1b para VÁRIOS) quem ajoelha: antes de 'a' de pé, depois de 'b' de joelhos (aj ≥ 0,99), o aj muda ≤ 0,25 por quadro
  if (_senta136) for (const { k, a, b } of _senta136) { if (!cards[k].m.visible) continue; const aj = (_pose[k] || {}).aj || 0;
    if (_t < a - 0.02 && aj > 0.01) res.caixas.push(`SENTANDO: ${k} já ajoelhado antes de ${a}`);
    if (_t > b + 0.05 && aj < 0.99) res.caixas.push(`SENTANDO: ${k} ainda não está de joelhos depois de ${b}`);
    if (inteiro) { const P = _sentaH136[k + '|' + (f - 1)]; if (P && P.cena === _cena && Math.abs(aj - P.aj) > 0.25) res.caixas.push(`SENTANDO: o ajoelhar de ${k} SALTA ${Math.abs(aj - P.aj).toFixed(2)} num quadro (regra 2)`); _sentaH136[k + '|' + f] = { cena: _cena, aj }; } }
  // (G3 · "larga o posto": as moedas FICAM na mesa) com a mesinha à vista: todas as moedas do posto visíveis e POUSADAS no tampo (y ≥ altura do tampo) e, depois de
  //   "larga" (T_LARGA136), nenhuma moeda na mão nem presa a Mateus
  if (visivel(COL_G)) { if (MOEDAS_POSTO.some(m => !m.visible || m.position.y < COL_H)) res.caixas.push('MOEDAS do posto fora do tampo (sumiram ou caíram)');
    if (_t >= T_LARGA136[0] && (MOEDA_MAO.visible || (_pose.mateus || {}).moedas)) res.caixas.push('MOEDA na mão de Mateus depois de "larga o posto" (as moedas ficam na mesa)'); }
  // (G4 · regras 12/138: nada flutua) a moeda LEVADA está na mão DESENHADA de Mateus: a ≤ 3% da largura do ponto da mão esquerda, na tela
  if (MOEDA_MAO.visible) { const m = _pose.mateus; if (!m || !cards.mateus.m.visible) res.caixas.push('MOEDA levada sem Mateus no quadro');
    else { const q = SPx136(MOEDA_MAO.position), h = SPx136(poseCartao('mateus', ...bracoPos(m.arms, -1).mao)), d = Math.hypot(q[0] - h[0], q[1] - h[1]) / W;
      if (d > MOEDA_MAO_D) res.caixas.push(`MOEDA levada a ${(d * 100).toFixed(1)}% da mão de Mateus (> 3%: flutua)`); } }
  // (G5 · "segue-me" e "cobrando", regras 58/75/173/176) a PALMA PARA O ALVO: depois de 'desde', a mão do lado sd de k está ABERTA para cima (concha), à altura do
  //   peito (v 470–600, no desenho), do lado do ALVO na tela (a mão fica, a partir do ombro, para o lado onde o alvo está) e com o cotovelo ABAIXO da mão-ombro (nada de T)
  if (_aponta136 && _t >= _aponta136.desde && cards[_aponta136.k].m.visible) { const { k, sd, alvo } = _aponta136, po = _pose[k] || {}, b = bracoPos(po.arms, sd);
    if (!(po.concha === true || po.concha === (sd < 0 ? 'e' : 'd'))) res.caixas.push(`PALMA de ${k} não está aberta para cima (concha) para o alvo`);
    if (b.mao[1] < PALMA_V[0] || b.mao[1] > PALMA_V[1]) res.caixas.push(`PALMA de ${k} fora da altura do peito (v ${b.mao[1].toFixed(0)} fora de ${PALMA_V.join('–')})`);
    if (b.cot[1] < Math.min(b.sh[1], b.mao[1]) + 10) res.caixas.push(`PALMA de ${k} com o cotovelo erguido (BRAÇO EM T: regra 176)`);
    const S = SPx136(poseCartao(k, ...b.sh)), M = SPx136(poseCartao(k, ...b.mao)), A = SPx136(alvo());
    if ((M[0] - S[0]) * (A[0] - S[0]) <= 0) res.caixas.push(`PALMA de ${k} virada para o lado CONTRÁRIO do alvo na tela`); }
  // (G6 · pedido "desaprovação/desconfiança, não raiva extrema") os FARISEUS nunca com cara de raiva, de trama nem de riso: a família da expressão
  for (const k of ['fa1', 'fa2']) if (vk.includes(k)) { const fm = FAMILIA((_pose[k] || {}).e); if (['raiva', 'trama', 'alegre'].includes(fm)) { res.caixas.push(`FARISEU ${k} com cara de ${fm} ('${_pose[k].e}': só desconfiança)`); break; } }
  // (G7 · lição "calmo com a boca curvada lê convencido") JESUS nunca com a pálpebra caída de calmo/semi nem com o disfarce: lê sorriso de canto
  if (vk.includes('jesus') && ['calmo', 'falaCalmo', 'semi', 'disfarca', 'sorrisoFalso'].includes((_pose.jesus || {}).e)) res.caixas.push(`JESUS com '${_pose.jesus.e}' (lê sorriso de canto / convencido)`);
  // (G8 · "olha com ternura") depois de _ternura136.desde, Jesus com o rosto de TERNURA e olhando para quem está à mesa (look ≤ −0,3: à esquerda na tela, onde estão)
  if (_ternura136 && _t >= _ternura136.desde && vk.includes(_ternura136.k)) { const po = _pose[_ternura136.k];
    if (po.e !== 'ternura') res.caixas.push(`TERNURA: ${_ternura136.k} com '${po.e}'`); if ((po.look || 0) > -0.3) res.caixas.push(`TERNURA: ${_ternura136.k} não olha para quem está à mesa (look ${(po.look || 0).toFixed(2)})`); }
  // (G9 · revisão v137, regras 140/13) nenhum BRILHO (peça plana virada para a câmera) ATRAVESSA O CHÃO: a peça enterrada é cortada pelo teste de profundidade do chão
  //   numa linha reta horizontal (a borda dura do 19). Toda peça visível (opacidade ≥ 0,02) com algum canto a menos de BRILHO_CHAO acima do chão e a peça na tela é erro
  for (const tp in POOLS) for (const m of POOLS[tp]) { if (!m.visible || m.material.opacity < 0.02) continue;
    const up = V3(0, 1, 0).applyQuaternion(m.quaternion), rt = V3(1, 0, 0).applyQuaternion(m.quaternion);
    const yb = m.position.y - Math.abs(up.y) * m.scale.y / 2 - Math.abs(rt.y) * m.scale.x / 2, q = proj(m.position.x, m.position.y, m.position.z);
    if (yb < BRILHO_CHAO && q[2] < 1 && Math.abs(q[0]) < 1.6 && Math.abs(q[1]) < 1.6) { res.caixas.push(`BRILHO '${tp}' atravessa o chão: a borda de baixo da peça a ${yb.toFixed(2)} m (< ${BRILHO_CHAO} m: o chão corta o brilho numa linha dura, regras 140/13)`); break; } }
  // (G10 · revisão v137 rodada 3, regras 186/117) PILHA: quem está mais LONGE não pode ter a base (joelhos/pés, no chão) logo ACIMA da cabeça de quem está mais perto,
  //   no mesmo eixo: lê como sentado em cima da cabeça. Base de B acima do centro da cabeça de A, o meio dela sobre a largura da cabeça e o vão até o topo da cabeça < PILHA_VAO da altura = erro
  { const Rr = camR(), px = q => [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H];
    for (const a of vk) { if ((_pose[a] || {}).luz) continue; const ca = cabecaTela(a); if (!ca || ca.q[2] >= 1) continue; const ta = ca.px[1] - ca.ay, x0 = ca.px[0] - ca.ax, x1 = ca.px[0] + ca.ax;
      const da = cam.position.distanceTo(cards[a].m.position);
      for (const b of vk) { if (b === a || (_pose[b] || {}).luz) continue; const P = cards[b].m.position; if (cam.position.distanceTo(P) <= da + 0.05) continue;
        const qa = proj(P.x - Rr.x * 0.28, 0, P.z - Rr.z * 0.28), qb = proj(P.x + Rr.x * 0.28, 0, P.z + Rr.z * 0.28); if (qa[2] >= 1 || qb[2] >= 1) continue;
        const pa = px(qa), pb = px(qb), yb = Math.max(pa[1], pb[1]), bx0 = Math.min(pa[0], pb[0]), bx1 = Math.max(pa[0], pb[0]);
        const bc = (bx0 + bx1) / 2; if (bc < x0 || bc > x1 || yb >= ca.px[1]) continue;   // (no MESMO EIXO: o meio da base de B sobre a largura da cabeça de A)
        const vao = (ta - yb) / H; if (vao < PILHA_VAO) res.caixas.push(`PILHA: ${b} com a base a ${(vao * 100).toFixed(1)}% da altura do topo da cabeça de ${a} (< ${PILHA_VAO * 100}%: lê sentado em cima da cabeça, regras 186/117)`); } } }
}
