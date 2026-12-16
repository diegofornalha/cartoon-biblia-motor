// ═════════ [104] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…) ═════════
const SANGUE = hx => { const r = hx >> 16 & 255, g = hx >> 8 & 255, b = hx & 255; return r > 120 && g < 70 && b < 70; };
function auditoria104(res, vis) {
  const vk = vis.map(([k]) => k);
  // (V1 · regra 196) SENTADO DE FRENTE LÊ EM PÉ: nenhum cartão sentado ou ajoelhado nesta história
  for (const k of vk) { const po = _pose[k] || {}; if ((po.sd || 0) > 0.01 || (po.aj || 0) > 0.01) res.caixas.push(`${k} SENTADO/AJOELHADO de frente (regra 196: lê em pé)`); }
  // (V2 · regras 20/28) Deus só como LUZ e aqui nem aparece: nenhuma luz divina (pool 'p'/'e', colunas 3D); figura de luz só os dois ANJOS
  for (const tp of ['p', 'e']) if (POOLS[tp].some(m => m.visible && m.material.opacity > 0.02)) { res.caixas.push('LUZ DIVINA na tela (Deus não aparece nesta história)'); break; }
  for (const C of CILS) if (C.G.visible && C.o > 0.02) res.caixas.push('COLUNA de luz na tela');
  for (const k of vk) if ((_pose[k] || {}).luz && !['anjo1', 'anjo2'].includes(k)) res.caixas.push(`FIGURA DE LUZ ${k}: só os anjos são de luz`);
  // (V3 · regra 59) os DISCÍPULOS e Jesus (quem conta e quem ouve) nunca dentro da moldura; o tesouro, a pérola, a rede e o baú só dentro dela
  if (MOLDURA.visible) for (const k of ['d1', 'd2', 'd3']) if (vk.includes(k)) res.caixas.push(`DISCÍPULO ${k} dentro da moldura da parábola`);
  if (!MOLDURA.visible && [TESOURO, PEROLA, REDE_MAR, REDE_CHEIA, CESTO_B, CESTO_R, NOVO, VELHO, BOLSA.m].some(visivel)) res.caixas.push('OBJETO DA PARÁBOLA fora da moldura (regra 59)');
  // (V4 · conteúdo) sem raiva em ninguém
  for (const k of vk) if (RAIVA.includes((_pose[k] || {}).e)) res.caixas.push(`${k} com cara de raiva ('${_pose[k].e}')`);
  // (V5 · regra 20) NENHUMA LETRA: rolo de traços (p.decreto/p.pergaminho) proibido — o rolo velho é 3D e em branco
  for (const k of vk) { const po = _pose[k] || {}; if (po.decreto || po.perg) res.caixas.push(`${k} com rolo de TRAÇOS (lê como escrita)`); }
  // (V6 · pedido) PEIXE SEM SANGUE: nenhuma peça vermelho-escura em peixe nenhum à vista
  for (const F of [...PULO, PX_BOM, PX_RUIM, REDE_CHEIA, CESTO_B, CESTO_R]) { if (!visivel(F)) continue; let mau = false;
    F.traverse(o => { if (o.isMesh && o.material && o.material.color && o.material !== inkMat && SANGUE(o.material.color.getHex())) mau = true; }); if (mau) { res.caixas.push('PEIXE com cor de SANGUE'); break; } }
  // (V7 · pedido) os RUINS voltam ao MAR: o ponto onde o peixe ruim cai fica na água (z < −2,05), e ele some ao mergulhar; o cesto dos BONS não tem peixe ruim
  if (_devolve) { if (_devolve.W0.z > -2.05) res.caixas.push(`PEIXE RUIM cai na areia (z ${_devolve.W0.z.toFixed(2)}), não no mar`);
    if (_devolve.chegou && visivel(_devolve.F)) res.caixas.push('PEIXE RUIM continua à vista depois de cair no mar'); }
  if (visivel(CESTO_B) && CESTO_B.userData.peixes.some(f => f.visible && f.userData.ruim)) res.caixas.push('PEIXE RUIM no cesto dos bons');
  // (V8 · pedido + regra 20) FOGO só LONGE, PEQUENO e SEM NINGUÉM: com a fogueira à vista, nenhum cartão no quadro
  if (visivel(FOGO) && vk.length) res.caixas.push(`FOGO com gente no quadro (${vk.join(', ')})`);
  // (V9 · regras 8/27 + pedido) TESOURO e PÉROLA legíveis: nos planos da palavra (04, 05, 12), ≥ 10% da altura (o _objMin confere) e inteiros no quadro
  for (const [nome, O, ok] of [['tesouro', TESOURO, _tesouro], ['pérola', PEROLA, _perola]]) { if (!ok || !visivel(O)) continue; const c = caixaTela([O]);
    if (c && (c.x0 < -1 || c.x1 > 1 || c.y0 < -1 || c.y1 > 1)) res.caixas.push(`${nome.toUpperCase()} cortado pela borda`); }
  // (V10 · regras 16/32) a PÉROLA nunca solta no ar: na almofada, na mão do vendedor, em voo (o _dar) ou na mão do negociante
  if (visivel(PEROLA) && _cena.startsWith('15')) { const dV = PEROLA.position.distanceTo(frente(maoW('vendedor', 1), 0.06).add(V3(0, 0.05, 0))), dN = PEROLA.position.distanceTo(frente(maoW('negociante', 1), 0.06).add(V3(0, 0.05, 0)));
    if (dV > 0.04 && dN > 0.04 && !(_dar && _dar.nome === 'pérola' && _t < _dar.palavra)) res.caixas.push(`PÉROLA solta no ar (${(Math.min(dV, dN) * 100).toFixed(0)} cm da mão)`); }
  // (V11 · regra 16) o que a mão segura (bolsa, cesto, peixe, vaso, rolo, corda) fica PRESO à mão de quem segura neste quadro: o ponto de pega a ≤ 0,7 m (no chão) do cartão dele
  for (const s of _segura) { const P = cards[s.dono] && cards[s.dono].m.position; if (!P || !cards[s.dono].m.visible) { res.caixas.push(`${s.nome} seguro por ${s.dono}, que não está no quadro`); continue; }
    if (Math.hypot(s.P.x - P.x, s.P.z - P.z) > 0.7) res.caixas.push(`${s.nome} longe de ${s.dono} (posto com a posição de outro quadro)`); }
  // (W11 · de 101, revisão v102, generalizada) TODO brilho preso a um cartão (o dono do glow) fica a ≤ 0,8 m (no chão) desse cartão NESTE quadro: posto antes do pessoa(),
  //   ele ficaria no lugar do quadro anterior e sumiria no 1º quadro de cada plano e de cada fatia do render (regra 198)
  for (const g of GLOWS) { if (!g.visible || !g.userData.dono || g.material.opacity <= 0.02) continue; const c = cards[g.userData.dono]; if (!c || !c.m.visible) { res.caixas.push(`BRILHO de ${g.userData.dono} sem o cartão no quadro`); continue; }
    if (Math.hypot(g.position.x - c.m.position.x, g.position.z - c.m.position.z) > 0.8) { res.caixas.push(`BRILHO de ${g.userData.dono} longe dele (posto com a posição de outro quadro)`); break; } }
  // (W12 · de 101, regra 197) MÃO no MEIO do caminho (entre o cinto, v 610, e 2/3 até o queixo, v 490) com o COTOVELO PARA FORA (≥ 45 px além da mão) por mais de 0,2 s (6 quadros) = ERRO;
  //   mãos postas de propósito (ora) e figuras de luz ficam fora
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.ora || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), id = k + sd, A = _meio[id], dentro = b.mao[1] > 490 && b.mao[1] < 610 && sd * (b.cot[0] - b.mao[0]) >= 45 && sd * (b.cot[0] - OMBRO[sd]) >= 40;   /* [de 105 revisão · v106] "para FORA" = além da linha do ombro; o cotovelo JUNTO do corpo (a mão no peito aprovada) não conta */
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }
      const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0, err = n > 6 ? `MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} no meio (v ${b.mao[1].toFixed(0)}, abaixo de 2/3 do cinto ao queixo) com o cotovelo para fora por ${n} quadros (regra 197)` : null;
      if (err) res.caixas.push(err); _meio[id] = { t: _t, cena: _cena, n, err }; } }
  // (W13 · revisão v105, regras 3/132/183) MÃO a menos de 3% da largura do contorno DESENHADO da própria cabeça (com a barba): lê como coçar a barba ou "oi"
  //   (a R2 herdada só via mão ACIMA do ombro; a B3 só via palma aberta: a mão no peito logo abaixo da barba escapava das duas)
  //   [revisão 2] medida entre a PONTA DE CIMA da mão desenhada (punho: 19 px; concha: 26 px; palma aberta: 64 px × palmasK) e o contorno desenhado da cabeça com o cabelo
  //   comprido e a barba (o bloco escuro desce até v 470 em toda a largura quando o cabelo é comprido; só a barba: v 452), em pixels da TELA
  for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || po.frente || !D) continue;
    const top = D.turbante ? 58 : D.capuz ? 94 : D.estilo === 'longo' ? 128 : 129, bot = D.estilo === 'longo' ? 470 : D.capuz ? 440 : D.barba ? 452 : 420, ax = D.capuz ? 196 : D.estilo === 'longo' ? 184 : 178, dv = (po.aceno || 0) + 58 * Math.min(1, po.queixo || 0), cv = (top + bot) / 2 + dv, ay = (bot - top) / 2;
    const s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;   // pixels da tela por pixel do cartão
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, rTop = po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd') ? 64 * (po.palmasK ?? 1) : (po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')) ? 26 : 19;
      const rn = Math.hypot((u - 300 - (po.nega || 0)) / ax, (v - rTop - cv) / ay), d = (rn - 1) * Math.min(ax, ay) * esc;
      if (d < 0.03 * W) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d / W * 100).toFixed(1)}% do contorno da própria cabeça/barba (< 3%)`); break; } } }
  // (W14 · revisão v105) a coisa que passa de mão (vaso, pergaminho) NUNCA SALTA: entre dois quadros seguidos do mesmo plano ela anda ≤ 3% da largura na tela
  for (const [O] of _coisas) { if (!visivel(O)) continue; const P = O.getWorldPosition(V3(0, 0, 0)), q = proj(P.x, P.y, P.z), id = O.uuid, A = _coisaAnt[id];
    if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }
    const dx = A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.04 ? Math.hypot(q[0] - A.x, (q[1] - A.y) * H / W) / 2 : 0, err = dx > 0.03 ? `COISA SALTA ${(dx * 100).toFixed(1)}% da largura num quadro (${O === NOVO ? 'vaso' : 'pergaminho'})` : null;
    if (err) res.caixas.push(err); _coisaAnt[id] = { t: _t, cena: _cena, x: q[0], y: q[1], err }; }
  // (W15 · revisão v105) a coisa SEGURA está NA mão desenhada (≤ 2,5% da largura); no repouso e no pouso, a mão que pega/solta está nela no instante da troca
  for (const [O, uv, sd] of _coisas) { if (!visivel(O) || !cards.pai.m.visible) continue; const Hm = poseCartao('pai', ...bracoPos(_pose.pai.arms, sd).mao), P = O.getWorldPosition(V3(0, 0, 0)).add(V3(0, O === VELHO ? -0.1 : 0, -0.08)), a = proj(Hm.x, Hm.y, Hm.z), b = proj(P.x, P.y, P.z);
    const segurando = _segura.some(g => g.dono === 'pai' && g.sd === sd); if (segurando && Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2 > 0.025) res.caixas.push(`COISA fora da mão de pai (${O === NOVO ? 'vaso' : 'pergaminho'})`); }
  // (W16 · revisão v105, regra 156) objetos carregados nos planos marcados (_borda5) a ≥ 5% das bordas
  for (const [nome, objs] of _borda5) { const c = caixaTela(objs); if (c && (c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9)) res.caixas.push(`${nome} a menos de 5% da borda`); }
  // (W17 · revisão v105, regras 29/102) ARRASTAR acontece: com a câmera FIXA, o objeto arrastado anda ≥ 15% da largura na tela entre o início e o fim do plano
  if (_arrasto) { const a = _arrasto.pos(_arrasto.t0), b = _arrasto.pos(_arrasto.t1), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z), d = Math.abs(qb[0] - qa[0]) / 2;
    if (d < 0.15) res.caixas.push(`ARRASTO da ${_arrasto.nome}: ${(d * 100).toFixed(0)}% da largura (< 15%)`);
    for (const k of ['p1', 'p2']) { if (!cards[k].m.visible) continue; for (const u of [80, 520]) { const Q = poseCartao(k, u, 560), q = proj(Q.x, Q.y, Q.z); if (Math.abs(q[0]) > 0.9) { res.caixas.push(`${k} a menos de 5% da borda`); break; } } } }
  // (W18 · revisão v105, regra 16) a TAMPA do baú desce PELA MÃO: enquanto ela se move, as duas mãos estão na borda (≤ 3% da largura); o monte cresce com as mãos por cima
  if (_maosTampa && _maosTampa.insert) { const E = _maosTampa.E;
    // [rev 3 · regras 2/5/156] no INSERT a mão nunca SALTA (> 5% da largura de um quadro para o seguinte, comparando o estado puro do quadro anterior) nem fica a menos de 5% da borda
    const E0 = estadoEsconde(_maosTampa.a - 1 / 30);
    E.maos.forEach(([hx, hy], i) => { const [px, py] = E0.maos[i], d = Math.hypot(hx - px, hy - py) / INS_W; if (_maosTampa.a > 1 / 30 && d > 0.05) res.caixas.push(`MÃO ${i ? 'direita' : 'esquerda'} SALTA ${(d * 100).toFixed(0)}% da largura num quadro (insert)`);
      if (hx - 34 < 0.05 * INS_W || hx + 34 > 0.95 * INS_W || hy + 34 > 0.95 * INS_H) res.caixas.push(`MÃO ${i ? 'direita' : 'esquerda'} a menos de 5% da borda (insert)`); });   // [rev 2] no INSERT: enquanto a tampa se move, as mãos ficam NA borda dela (≤ 50 px do desenho); depois, em cima da terra
    if (E.naTampa) for (const [i, [hx, hy]] of E.maos.entries()) { const b = E.borda[i], bx = b[0] + (i ? -44 : 44); if (Math.hypot(hx - bx, hy - b[1]) > 50) res.caixas.push(`MÃO ${i ? 'direita' : 'esquerda'} longe da tampa (insert)`); }
    if (_maosTampa.a >= 0.86) for (const [hx, hy] of E.maos) if (Math.abs(hy - (650 - Math.max(64, E.ry) + 6)) > 60) res.caixas.push('MÃO longe da terra (insert)'); }
  else if (_maosTampa && cards[_maosTampa.k].m.visible) { const k = _maosTampa.k; for (const [i, sd] of [[0, -1], [1, 1]]) { const Hm = poseCartao(k, ...bracoPos(_pose[k].arms, sd).mao), Wp = _maosTampa.alvos[i], a = proj(Hm.x, Hm.y, Hm.z), b = proj(Wp.x, Wp.y, Wp.z);
    if (Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2 > 0.03) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} longe da ${_maosTampa.tampa ? 'tampa' : 'terra'}`); break; } } }
}
