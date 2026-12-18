// ═════════ [108] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; partes/testes.sh) ═════════
//   de 104 (aprovada, a mais completa): V11 (o que a mão segura fica preso a quem segura NESTE quadro), W11 (brilho preso ao cartão neste quadro), W12 (mão no meio com o
//   cotovelo para fora, regra 197), W13 (mão a ≥ 3% do contorno DESENHADO da própria cabeça/barba, regra 199), W16 (objeto a ≥ 5% das bordas) e a família da expressão
//   no corte (em jumpCut); de 106: BRAÇOS EM X (na regra X geral); de 098: a luz nunca na frente de um rosto e o PULSO redondo
let _bordAnt = {}, _scen = null, _levIni = null;
function auditoria108(res, vis) {
  const vk = vis.map(([k]) => k);
  const fw = cam.getWorldDirection(new THREE.Vector3());
  const naFrenteDe = (P, k) => { const m = cards[k].m, a = yawDe(m); return (P.x - m.position.x) * Math.sin(a) + (P.z - m.position.z) * Math.cos(a); };
  const fpx = d => 1 / Math.tan(cam.fov * Math.PI / 360) / Math.max(0.3, d);
  // (A1 · regra 196) SENTADO DE FRENTE LÊ EM PÉ: ninguém senta; AJOELHADO só o fiel nos planos 12 e 16 (câmera alta ≥ 35°: regra geral 1/57)
  for (const k of vk) { const po = _pose[k] || {}; if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO (regra 196: lê em pé)`);
    if ((po.aj || 0) > 0.01 && !(_ajoelha && _ajoelha.k === k)) res.caixas.push(`${k} AJOELHADO fora de hora (na 139 só o servo, só nos planos do pedido: _ajoelha)`);   // [139] o servo que se joga no chão (09/11a); a câmera ≥ 35° e as solas continuam conferidas   // [118] a exceção do fiel nos planos 12/16 da 108 saiu
    if ((po.aj || 0) > 0.4 && !po.solas) res.caixas.push(`${k} AJOELHADO sem as solas à vista (regra 53)`); }
  // (A2 · regras 13/28, de 098 E1) a LUZ de Deus/Cristo (glows 'p'/'e') NUNCA na frente de um rosto: onde o brilho cobre o rosto de alguém na tela, fica ATRÁS do cartão
  for (const tp of ['e', 'p']) for (const m of POOLS[tp]) { if (!m.visible || m.material.opacity < 0.03) continue; const g = proj(m.position.x, m.position.y, m.position.z); if (g[2] >= 1) continue;
    const f = fpx(cam.position.distanceTo(m.position)), rx = 0.4 * m.scale.x * f / (W / H), ry = 0.4 * m.scale.y * f;
    for (const [k] of vis) { const F = rostoCartao(k), q = proj(F.x, F.y, F.z); if (((q[0] - g[0]) / rx) ** 2 + ((q[1] - g[1]) / ry) ** 2 >= 1) continue;
      if (naFrenteDe(m.position, k) > -0.03) { res.caixas.push(`LUZ NA FRENTE do rosto de ${k} (precisa ficar atrás do cartão: regra 13)`); break; } } }
  // (A3 · regras 28/79/116, de 098 E2) o PULSO: REDONDO (≤ 1,3), o miolo não mais largo que os ombros, ATRÁS do cartão e abaixo do topo da cabeça
  for (const m of _ondas) { if (!m.visible || m.material.opacity < 0.03) continue; const k = m.userData.ondaDe; if (!k || !cards[k].m.visible) continue;
    const raz = Math.max(m.scale.x, m.scale.y) / Math.min(m.scale.x, m.scale.y); if (raz > 1.3) res.caixas.push(`PULSO alongado (proporção ${raz.toFixed(2)} > 1,3: lê como asas)`);
    if (0.5 * m.scale.x > 0.6 * cards[k].m.scale.x + 1e-6) res.caixas.push(`PULSO mais largo que os ombros de ${k}`);
    if (naFrenteDe(m.position, k) > -0.03) res.caixas.push(`PULSO NA FRENTE de ${k}`);
    const T = topoCartao(k); if (m.position.y + 0.4 * m.scale.y > T.y - 0.1) res.caixas.push(`PULSO passa do topo da cabeça de ${k} (coroa: regra 116)`); }
  // (A4 · "nada poderá separar") nos planos da 2ª lista, a LUZ fica EM VOLTA do fiel em TODO quadro: o contraluz dele visível (opacidade ≥ 0,15) e atrás do cartão
  if (_luzEmVolta) { const k = _luzEmVolta.k; const gs = POOLS.p.filter(m => m.visible && m.userData.luzDe === k && m.material.opacity >= 0.1);
    if (!cards[k].m.visible) res.caixas.push(`LUZ EM VOLTA: ${k} fora do quadro`); else if (!gs.length) res.caixas.push(`LUZ EM VOLTA de ${k} sumiu ("nada poderá separar")`);
    else for (const g of gs) if (naFrenteDe(g.position, k) > -0.03) { res.caixas.push(`LUZ EM VOLTA de ${k} NA FRENTE do cartão`); break; }
    else if (Math.hypot(g.position.x - cards[k].m.position.x, g.position.z - cards[k].m.position.z) > 0.6) { res.caixas.push(`LUZ EM VOLTA longe de ${k} (posta com a posição de outro quadro)`); break; } }
  // (A5 · conteúdo) sem raiva em ninguém; Deus e Cristo só como luz (figura de luz só os dois anjos); nenhuma LETRA (rolo de traços proibido); nada de ARMA ou ameaça
  for (const k of vk) { const po = _pose[k] || {};
    if (RAIVA.includes(po.e)) res.caixas.push(`${k} com cara de raiva ('${po.e}')`);
    if (po.luz && !['anjo1', 'anjo2'].includes(k)) res.caixas.push(`FIGURA DE LUZ ${k}: Deus e Cristo só como luz`);
    if (po.decreto || po.perg) res.caixas.push(`${k} com rolo de TRAÇOS (lê como escrita)`);
    if (po.dedo || po.lanca || po.cajado) res.caixas.push(`${k} com algo apontado/na mão (dedo, lança, cajado): "espada" e "perseguição" sem arma nem ameaça`); }
  // (A6 · "mais que vencedores") de pé (nada de joelho), o ROSTO ERGUIDO (≥ 0,25) e o BRILHO atrás do peito
  if (_vencedor && _t >= _vencedor.desde) { const po = _pose[_vencedor.k] || {};
    if ((po.aj || 0) > 0.01 || (po.sd || 0) > 0.01) res.caixas.push('VENCEDOR não está de pé');
    if ((po.ergue || 0) < 0.25) res.caixas.push(`VENCEDOR sem o rosto erguido (ergue ${(po.ergue || 0).toFixed(2)} < 0,25)`);
    if (po.e !== 'alegre') res.caixas.push(`VENCEDOR sem o sorriso ('${po.e}')`); }   // [rev 5] sem brilho no 17 (a luz não chega antes da coluna): a vitória lê no rosto erguido e no sorriso
  // [rev 5/6] (A18c) HALO ANTES DA FONTE: enquanto a PONTA do feixe que desce ainda está ACIMA do topo da cabeça de quem ele vai cobrir, nenhum brilho/luz atrás dele (opacidade > 0)
  if (_feixe) { const k = _feixe.k, top = topoCartao(k).y;
    if (_feixe.ponta > top + 0.02) { const gs = Object.values(POOLS).flat().filter(g => g.visible && !g.userData.feixe && (g.userData.dono === k || g.userData.luzDe === k) && g.material.opacity > 0);
      if (gs.length) res.caixas.push(`HALO em ${k} ANTES da coluna de luz chegar (ponta ${(_feixe.ponta - top).toFixed(2)} m acima da cabeça, ${gs.length} brilho(s), opacidade ${Math.max(...gs.map(g => g.material.opacity)).toFixed(3)}): a luz não pousa antes da fonte`); } }
  // (A7 · "morte" sem corpo) no insert da lamparina NINGUÉM no quadro; depois que a chama se apaga, a LUZ CONTINUA (≥ 0,3) e a chama não volta
  if (_vela) { if (vk.length) res.caixas.push(`MORTE: gente no quadro da lamparina (${vk.join(', ')})`);
    if (_vela.kc >= 0.999 && CHAMA2.visible) res.caixas.push('MORTE: a chama volta depois de apagar');
    if (_vela.kc >= 0.999 && _vela.luz < 0.3) res.caixas.push('MORTE: a luz NÃO continua depois da chama (precisa continuar)'); }
  // (A8 · regras 17/112 + conteúdo) o MURINHO só desaba com NINGUÉM a menos de 1,5 m dele; as pedras param NO CHÃO (nada parado no ar) e caem para LONGE do fiel
  if (_murinho) { const caiu = PEDRAS_M.some(p => p.position.distanceTo(p.userData.P0) > 0.01);
    if (caiu) for (const k of vk) { const P = cards[k].m.position, d = Math.max(0, Math.abs(P.x - MURINHO.x) - 1.1) + 0 * P.z, dz = Math.max(0, Math.abs(P.z - MURINHO.z) - 0.23), dd = Math.hypot(d, dz);
      if (dd < 1.5) res.caixas.push(`MURINHO desaba com ${k} a ${dd.toFixed(2)} m (< 1,5)`); }
    PEDRAS_M.forEach((p, i) => { const a = _t - _murinho.t0 - i * 0.11, tq = Math.sqrt((p.userData.P0.y - 0.13) / 4.9); if (a > tq + 0.02 && p.position.y > 0.14) res.caixas.push(`PEDRA ${i} parada no ar (${p.position.y.toFixed(2)} m)`);
      for (const k of vk) if (p.position.distanceTo(cards[k].m.position) < 1.2) res.caixas.push(`PEDRA ${i} cai perto de ${k}`); }); }
  // (A9 · regras 13/50) a TEMPESTADE e a CHUVA nunca sobre um rosto nem sobre uma cabeça: a nuvem e a ponta de cada pingo ficam fora do círculo da cabeça (raio 0,32 m) na tela
  if (visivel(TEMP)) for (const [k] of vis) { const F = rostoCartao(k, 0, -40), q = proj(F.x, F.y, F.z), E = rostoCartao(k, 160, -40), qe = proj(E.x, E.y, E.z), r = Math.hypot((qe[0] - q[0]) * W, (qe[1] - q[1]) * H) / 2 * 1.1;
    let hit = null; for (const m of [...TEMP.children]) { if (!m.visible) continue; const P = m.getWorldPosition(V3(0, 0, 0)); const pts = m.geometry.type === 'CylinderGeometry' ? [-0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75].map(y => m.localToWorld(V3(0, y, 0))) : [P];   // [rev 1] o pingo INTEIRO (da ponta de cima à de baixo)
      for (const Pt of pts) { const a = proj(Pt.x, Pt.y, Pt.z); if (a[2] >= 1) continue; let rr = 0; if (m.geometry.type !== 'CylinderGeometry') { const b = Pt.clone().add(V3(0, m.geometry.parameters.radius * m.scale.y * TEMP.scale.y, 0)), qb = proj(b.x, b.y, b.z); rr = Math.abs(qb[1] - a[1]) * H / 2; }
        if (Math.hypot((a[0] - q[0]) * W / 2, (a[1] - q[1]) * H / 2) < r + rr) { hit = m.geometry.type === 'CylinderGeometry' ? 'CHUVA' : 'NUVEM'; break; } } if (hit) break; }
    if (hit) res.caixas.push(`${hit} da tempestade sobre a cabeça de ${k}`); }
  // (A10 · regras 16/93) a TIGELA VAZIA fica NA mão em concha (≤ 2,5% da largura) e vazia; a PENA na mão (escrevendo) ou deitada no tampo, nunca no ar; a mão no ROLO enquanto fecha
  const dTela = (A, Bp) => { const a = proj(A.x, A.y, A.z), b = proj(Bp.x, Bp.y, Bp.z); return Math.hypot(a[0] - b[0], (a[1] - b[1]) * H / W) / 2; };
  if (_tigela && visivel(TIG)) { const po = _pose[_tigela.k]; if (!po || !(po.concha === true || po.concha === 'e')) res.caixas.push('TIGELA sem a mão em concha');
    const Hm = maoW(_tigela.k, -1), P = TIG.getWorldPosition(V3(0, 0, 0)); if (dTela(Hm, P) > 0.025) res.caixas.push(`TIGELA fora da mão (${(dTela(Hm, P) * 100).toFixed(1)}%)`); }
  if (visivel(PENA)) { const P = _escreve ? PENA.localToWorld(V3(0, 0.06, 0)) : PENA.getWorldPosition(V3(0, 0, 0)); if (_escreve) { if (dTela(maoW('paulo', 1), P) > 0.04) res.caixas.push(`PENA fora da mão de paulo (${(dTela(maoW('paulo', 1), P) * 100).toFixed(1)}%)`); }
    else if (Math.abs(P.y - ESCR_H - 0.012) > 0.02) res.caixas.push(`PENA solta no ar (${P.y.toFixed(2)} m)`); }
  if (_fechaRolo && _fechaRolo.ativo && cards.paulo.m.visible) { const d = dTela(maoW('paulo', 1), _fechaRolo.P); if (d > 0.025) res.caixas.push(`ROLO anda sem a mão de paulo (${(d * 100).toFixed(1)}% > 2,5%: regra 16)`); }
  // (A11 · regras 76/127/177, a checagem de INSERT de 104 adaptada) no INSERT: nenhuma pessoa pela metade (ou inteira ou fora), os objetos do insert a ≥ 5% das bordas e sem SALTO
  //   (> 5% da largura de um quadro para o seguinte)
  if (_insert) { for (const [k] of vis) { let den = 0, fo = 0; for (const u of [80, 300, 520]) for (const v of [150, 455, 960]) { const Q = poseCartao(k, u, v), q = proj(Q.x, Q.y, Q.z); if (q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1) den++; else fo++; }
      if (den && fo) res.caixas.push(`INSERT com ${k} pela metade (regra 76)`); }
    if (_obj) { const c = caixaTela(_obj[1]); if (c && (c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9)) res.caixas.push(`${_obj[0]} a menos de 5% da borda (insert)`);
      if (c) { const cx = (c.x0 + c.x1) / 2, cy = (c.y0 + c.y1) / 2, A = _insAnt;
        if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); }
        else { const d = A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05 ? Math.hypot(cx - A.x, (cy - A.y) * H / W) / 2 : 0, err = d > 0.05 ? `OBJETO do insert SALTA ${(d * 100).toFixed(0)}% da largura num quadro` : null; if (err) res.caixas.push(err); _insAnt = { t: _t, cena: _cena, x: cx, y: cy, err }; } } } }
  // (A12 · regra 63) LEVANTAR: o topo da cabeça sobe ≥ 15% da altura da TELA entre o início (de joelhos) e o fim do plano 16
  if (_levantaF && cards.fiel.m.visible) { const T = topoCartao('fiel'), qy = proj(T.x, T.y, T.z)[1];
    if (!_levIni || _levIni.cena !== _cena || _t < _levIni.t - 1e-6) _levIni = { cena: _cena, t: _t, y: qy, real: _t <= _levantaF.a0 + 0.05 };   // [rev 1] a 1ª medida NA TELA (de joelhos)
    if (_t >= _levantaF.b - 0.05) { let d, como;
      if (_levIni.real) { d = (qy - _levIni.y) / 2; como = 'medida na tela'; }
      else { const po = _pose.fiel, s0 = { ...po }; const topo = aj => { _pose.fiel = { ...s0, aj, ergue: 0, queixo: 0 }; const T2 = topoCartao('fiel'), q = proj(T2.x, T2.y, T2.z); _pose.fiel = po; return q[1]; }; d = (topo(0) - topo(1)) / 2; como = 'pela pose'; }
      if (d < 0.15) res.caixas.push(`LEVANTA: a cabeça sobe só ${(d * 100).toFixed(1)}% da tela (< 15%, ${como})`); } }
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
  // (W16 · revisão v105, regra 156) objetos carregados nos planos marcados (_borda5) a ≥ 5% das bordas
  for (const [nome, objs] of _borda5) { const c = caixaTela(objs); if (c && (c.x0 < -0.9 || c.x1 > 0.9 || c.y0 < -0.9 || c.y1 > 0.9)) res.caixas.push(`${nome} a menos de 5% da borda`); }
  // ═════════ [rev 1] checagens novas (cada uma com caso em testeQuebra) ═════════
  // (A13 · regras 109/120/174 · revisão 2) as ARESTAS de QUALQUER bloco do cenário (não só CASAS_A), em TODO plano (dentro de casa também), verticais E horizontais (linhas sobre a
  //   cabeça), contra a parte de CIMA da cabeça: as 12 arestas REAIS de cada caixa (vértices pela matrixWorld: bloco girado vale), amostradas em 24 pontos; um ponto conta se está
  //   ATRÁS do cartão, dentro do quadro, a menos de 4% da largura do contorno da cabeça (ou por trás dela) e APARECE (o raio da câmera até ELE não bate antes em peça opaca: cada
  //   ponto testado, não só um). E o VÃO ESCURO (porta/arco) que pega só um pedaço da cabeça (coque/capuz)
  const prof = P => P.clone().sub(cam.position).dot(fw);
  if (!_scen) { _scen = []; scene.traverse(o => { if (!o.isMesh || o.material === inkMat || !o.geometry) return; let p = o; while (p) { if (Object.values(cards).some(c => c.m === p) || p === TEMP || p === PERG || p === LAMPA2 || p === BROTO2 || p === TIG || p === PENA || p === RAIO || p === ceu || p === CIL_H.G) return; p = p.parent; }
    const tp = o.geometry.type; if (tp !== 'BoxGeometry' && tp !== 'CircleGeometry') return; o.geometry.computeBoundingBox(); const sz = o.geometry.boundingBox.getSize(V3(0, 0, 0)).multiply(o.getWorldScale(V3(0, 0, 0)));
    const escuro = o.material.isMeshBasicMaterial && !o.material.map && !o.material.transparent && (0.299 * o.material.color.r + 0.587 * o.material.color.g + 0.114 * o.material.color.b) < 0.3;
    if (escuro || (tp === 'BoxGeometry' && Math.max(sz.x, sz.y, sz.z) >= 0.8)) _scen.push({ m: o, escuro }); }); }
  { const px = q => [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H], M = 0.04 * W;
    const _rc = new THREE.Raycaster(), oculto = P => { const d = P.clone().sub(cam.position), L = d.length(); _rc.set(cam.position, d.normalize()); _rc.near = 0; _rc.far = Math.max(0, L - 0.05);
      return _rc.intersectObjects(scene.children, true).some(h => { let p = h.object; if (!h.object.isMesh || h.object.material.transparent || h.object.material === inkMat || h.object.material.side === THREE.BackSide) return false;
        while (p) { if (!p.visible || Object.values(cards).some(c => c.m === p) || p === TEMP || p === ceu || p === CIL_H.G) return false; p = p.parent; } return true; }); };
    const ARE = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    for (const [k] of vis) { if (cards[k].m.material.opacity < 0.5) continue; const T = topoCartao(k), F = rostoCartao(k), E = poseCartao(k, 450, 292), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z);
      if (qt[2] >= 1 || Math.abs(qf[0]) > 1.05) continue; const pf = px(qf), r = Math.abs(qe[0] - qf[0]) * W / 2, ry = Math.abs(px(qt)[1] - pf[1]), dCard = prof(F);
      let achou = null;
      for (const { m, escuro } of _scen) { if (!visivel(m)) continue; const b = new THREE.Box3().setFromObject(m, true); if (b.isEmpty()) continue;
        const cx = (b.min.x + b.max.x) / 2, cz = (b.min.z + b.max.z) / 2; if (cam.position.distanceTo(b.getCenter(V3(0, 0, 0))) > 160 + b.getSize(V3(0, 0, 0)).length() / 2) continue;
        if (escuro) { if (prof(V3(cx, (b.min.y + b.max.y) / 2, cz)) <= dCard) continue; const c = caixaTela([m]); if (!c || c.atras) continue;
          const a0 = px([c.x0, c.y1, 0]), a1 = px([c.x1, c.y0, 0]), hx0 = pf[0] - r, hx1 = pf[0] + r, hy0 = pf[1] - ry, hy1 = pf[1] + ry;
          const ox = Math.max(0, Math.min(hx1, a1[0]) - Math.max(hx0, a0[0])), oy = Math.max(0, Math.min(hy1, a1[1]) - Math.max(hy0, a0[1])), f = ox * oy / ((hx1 - hx0) * (hy1 - hy0));
          const gap = Math.max(a0[0] - hx1, hx0 - a1[0], a0[1] - hy1, hy0 - a1[1]);
          if ((f > 0.02 && f < 0.97) || (f <= 0.02 && gap < 0.01 * W)) { achou = `VÃO ESCURO do cenário encosta na cabeça de ${k} (${(f * 100).toFixed(0)}% da cabeça: lê coque/capuz)`; break; } }
        if (m.geometry.type !== 'BoxGeometry') continue;
        const bb = m.geometry.boundingBox, Vx = [0, 1, 2, 3, 4, 5, 6, 7].map(i => m.localToWorld(V3(i & 4 ? bb.max.x : bb.min.x, i & 2 ? bb.max.y : bb.min.y, i & 1 ? bb.max.z : bb.min.z)));
        for (const [ia, ib] of ARE) { const A = Vx[ia], Bv = Vx[ib]; const qa = proj(A.x, A.y, A.z), qb = proj(Bv.x, Bv.y, Bv.z);
          if (qa[2] < 1 && qb[2] < 1) { const pa = px(qa), pb = px(qb); if (Math.hypot(pb[0] - pa[0], pb[1] - pa[1]) < 0.03 * H) continue; }   // arestas curtas (ameias, pedrinhas) não contam
          for (let s = 0; s <= 24; s++) { const P = A.clone().lerp(Bv, s / 24), q = proj(P.x, P.y, P.z); if (q[2] >= 1) continue; const p = px(q); if (p[0] < 0 || p[0] > W || p[1] < 0 || p[1] > H) continue;
            if (p[1] > pf[1] + 0.3 * ry) continue;   // só a parte de CIMA da cabeça (testa, topo, orelhas)
            const dn = Math.hypot((p[0] - pf[0]) / r, (p[1] - pf[1]) / ry); if ((dn - 1) * Math.min(r, ry) >= M) continue;
            if (prof(P) <= dCard + 0.05 || oculto(P)) continue;
            const dx = Math.abs((qb[0] - qa[0]) * W), dy = Math.abs((qb[1] - qa[1]) * H), tipo = dy > dx ? 'vertical' : 'horizontal';
            achou = `ARESTA de cenário ${tipo} (bloco em x ${cx.toFixed(1)}, z ${cz.toFixed(1)}, ${(b.max.y - b.min.y).toFixed(1)} m de altura) a ${(Math.max(0, dn - 1) * Math.min(r, ry) / W * 100).toFixed(1)}% da cabeça de ${k} (< 4%: regra 109)`; break; }
          if (achou) break; }
        if (achou) break; }
      if (achou) res.caixas.push(achou); } }
  // (A14 · regras 8/76) o PERGAMINHO inteiro ou fora do quadro (cortado pela borda lê rolo de massa); no plano 19, ≥ 10% da altura (_obj)
  if (visivel(PERG)) { const c = caixaTela([PERG]); if (c && !c.atras) { const dentro = c.x0 >= -1 && c.x1 <= 1 && c.y0 >= -1 && c.y1 <= 1, fora = c.x1 < -1 || c.x0 > 1 || c.y1 < -1 || c.y0 > 1;
    if (!dentro && !fora) res.caixas.push(`PERGAMINHO cortado pela borda (x ${c.x0.toFixed(2)}…${c.x1.toFixed(2)}): inteiro ou fora`); } }
  // (A15 · regra 16) a TIGELA fica NA FRENTE da mão e do braço (mais perto da câmera que o cartão), com a boca clara à vista (vazia: nada de caldo escuro)
  if (_tigela && visivel(TIG)) { const dT = prof(TIG.getWorldPosition(V3(0, 0, 0))), dC = prof(maoW(_tigela.k, -1));
    if (dT > dC - 0.03) res.caixas.push(`TIGELA atrás do braço de ${_tigela.k} (o braço desenhado aparece por dentro dela)`);
    if (!TIG.userData.boca || !TIG.userData.boca.visible) res.caixas.push('TIGELA sem a boca clara (lê caldo/buraco)'); }
  // (A16 · regras 20/79/186, de 092) os ANJOS com as DUAS asas de pena à vista e as pontas das asas dentro do quadro
  for (const k of ANJOS) { if (!cards[k].m.visible) continue; if (ASAS[k].some(a => !visivel(a.m))) { res.caixas.push(`ANJO ${k} sem as asas (lê fantasma: regra 79)`); continue; }
    if (_foco.includes(k)) { const fora = pontasAsas(k).filter(P => { const q = proj(P.x, P.y, P.z); return q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1; }).length; if (fora) res.caixas.push(`ANJO ${k}: ${fora} ponta(s) de asa fora do quadro`); } }
  // (A17 · "morte": a luz que continua NÃO é a lamparina) depois que a chama se apaga, a luz vem de CIMA, de fora do quadro (o topo do raio fora da tela) e longe da chama; nenhum
  //   brilho redondo da lamparina sem chama
  if (_vela && _vela.kc >= 0.999) { if (!RAIO.visible) res.caixas.push('MORTE: sem a luz de cima depois da chama');
    else { const qT = proj(...raioTopo().toArray()), dL = RAIO.position.distanceTo(chamaW2()); if (qT[2] < 1 && qT[1] < 1) res.caixas.push('LUZ DIVINA nasce DENTRO do quadro (precisa vir de fora, de cima)');
      if (dL < 0.12) res.caixas.push(`LUZ DIVINA com a mesma origem da lamparina (${dL.toFixed(2)} m)`); }
    const F = chamaW2(); if (POOLS.q.some(g => g.visible && g.material.opacity > 0.05 && g.position.distanceTo(F) < 0.15)) res.caixas.push('LUZ DA LAMPARINA (redonda) continua sem a chama'); }
  // (A18 · regra 170: a cor lê) a COLUNA de luz em CREME-DOURADO: medida NA TELA acima da cabeça, no eixo da coluna (max−min ≥ 25 com lum < 230; senão lê fumaça/holofote)
  //   [rev 1] e a COR DO MATERIAL de cada camada: sobre o céu azul uma coluna cinza vira azulada na tela (passa na medida de pixel), então a cor própria também precisa de max−min ≥ 25
  if (CIL_H.G.visible && CIL_H.o > 0.05) for (const mm0 of CIL_H.G.children) { const u = mm0.material.uniforms && mm0.material.uniforms.cor; if (!u) continue; const hx = u.value.getHex(), c = [hx >> 16 & 255, hx >> 8 & 255, hx & 255],   // [rev 2] em sRGB (getHex), não nos valores lineares
      mm = Math.max(...c) - Math.min(...c);
    if (mm < 25 || c[0] < c[2]) { res.caixas.push(`COLUNA de luz sem cor no material (RGB ${c.map(v => v.toFixed(0)).join(',')}, max−min ${mm.toFixed(0)} < 25 ou fria): lê fumaça/holofote`); break; } }
  // [rev 3] SEM o portão C.chega: a cor vale também DURANTE A DESCIDA — mede na parte já visível (0,8 m acima da ponta que desce); só a poça espera a chegada
  if (CIL_H.G.visible && CIL_H.o > 0.6 && !_semBrilho) { const P = CIL_H.G.position, T = _perdao ? topoCartao(_perdao.quem) : null, ud = CIL_H.G.children[0].material.uniforms.desce, ponta = ud && ud.value > -50 ? P.y + ud.value + 0.8 : -1e9,
      y = Math.max(T ? Math.min(T.y + 0.7, P.y + 4) : P.y, ponta), q = proj(P.x, y, P.z); res.colunaY = [+y.toFixed(2), +ponta.toFixed(2), +CIL_H.o.toFixed(2)];
    if (y < P.y + 4.4 && q[2] < 1 && Math.abs(q[0]) < 0.95 && Math.abs(q[1]) < 0.95) { const gl = R.getContext(), x0 = Math.round((q[0] + 1) / 2 * W) - 6, y0 = Math.round((q[1] + 1) / 2 * H) - 6, b = new Uint8Array(4 * 144); gl.readPixels(x0, y0, 12, 12, gl.RGBA, gl.UNSIGNED_BYTE, b);
      const c = [0, 0, 0]; for (let i = 0; i < b.length; i += 4) { c[0] += b[i]; c[1] += b[i + 1]; c[2] += b[i + 2]; } c.forEach((v, i) => c[i] = v / 144); const mm = Math.max(...c) - Math.min(...c), lum = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2];
      res.colunaCor = c.map(v => Math.round(v)); if (mm < 25 || lum >= 230) res.caixas.push(`COLUNA de luz sem cor (RGB ${c.map(v => v.toFixed(0)).join(',')}, max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)}): lê fumaça/holofote`);
      // [rev 2] FORA DO EIXO: luz nunca ESCURECE o fundo (lado marrom) nem vira CINZA (max−min < 25 com lum < 230 [rev 3]; era 200): amostras a 0,35 / 0,6 / 0,85 do raio, dos dois lados, contra o fundo a 1,5 raio
      const Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), qr = proj(...V3(P.x, y, P.z).addScaledVector(Rt, CIL_H.r).toArray()), Rpx = Math.abs(qr[0] - q[0]) * W / 2;
      const amostra = (x, yy) => { if (x < 4 || x > W - 5) return null; const bb = new Uint8Array(4 * 64); gl.readPixels(Math.round(x) - 4, yy - 4, 8, 8, gl.RGBA, gl.UNSIGNED_BYTE, bb); const cc = [0, 0, 0]; for (let i = 0; i < bb.length; i += 4) { cc[0] += bb[i]; cc[1] += bb[i + 1]; cc[2] += bb[i + 2]; } return cc.map(v => v / 64); };
      const lumC = cc => 0.299 * cc[0] + 0.587 * cc[1] + 0.114 * cc[2], xc = (q[0] + 1) / 2 * W, yc = y0 + 6;
      for (const sd of [-1, 1]) { const fundo = amostra(xc + sd * 1.5 * Rpx, yc); if (!fundo) continue; let ruim = null;
        for (const kk of [0.35, 0.6, 0.85]) { const cc = amostra(xc + sd * kk * Rpx, yc); if (!cc) continue; const m2 = Math.max(...cc) - Math.min(...cc), l2 = lumC(cc);
          // [rev 3] CINZA até lum 230 (a regra: max−min < 25 com lum < 230); MARROM também pelo MATIZ: quente e saturado (R−G ≥ 25, R−B ≥ 50) bem mais escuro que o núcleo (< 0,8 da lum do eixo),
          //   [rev 4: R ≥ G e R−B ≥ 15 — pega também o marrom-acinzentado 112,93,85 de uma orla de lama] fora da paleta creme-dourada — pega caramelo sobre fundo CLARO, que não escurece o fundo (ex.: 173,121,83 sobre céu lum 100); fundo já quente (tijolo, terra) fica só com o ramo "escurece"
          const quente = cc[0] >= cc[1] && cc[0] - cc[2] >= 15 && l2 < 0.8 * lum && fundo[0] - fundo[2] < 30, escurece = l2 < lumC(fundo) - 4;
          // [rev 4] e nunca MAIS CLARA que o eixo (lum da borda > lum do eixo + 6) nem ESTOURADA (lum ≥ 250 com max−min < 25): a amostra 8×8 a 0,35/0,6/0,85 do raio = uma faixa de ≥ 8 px
          //   (~9% do raio na tela) — um tubo de neon branco em volta do ouro não é luz
          const clara = l2 > lum + 6 || (l2 >= 250 && m2 < 25);
          if (escurece || quente || clara || (m2 < 25 && l2 < 230)) { ruim = `COLUNA de luz com a borda ${escurece ? 'MARROM (escurece o fundo)' : quente ? 'MARROM/CARAMELO (quente e escura fora da paleta da coluna)' : m2 < 25 && l2 < 230 ? 'CINZA' : 'MAIS CLARA que o eixo / ESTOURADA (tubo de neon)'} fora do eixo (a ${kk} do raio: RGB ${cc.map(v => v.toFixed(0)).join(',')}, lum ${l2.toFixed(0)} × fundo ${lumC(fundo).toFixed(0)}, núcleo ${lum.toFixed(0)})`; break; } }
        if (ruim) { res.caixas.push(ruim); break; } } } }
  // [rev 6/7] (A18f · regras 170/128) o FEIXE que desce (as peças 'p' de 105/110), conferido EM TODO QUADRO, também na descida:
  //   · a cor de cada peça (a cor do pool × material.color) com max−min ≥ 25 e quente (R ≥ B)
  //   · NO EIXO, na altura y = máx(topo da cabeça + 0,7; ponta + 0,8): max−min ≥ 25 e lum < 245 (não estoura). [rev 7] Na DESCIDA, assim que o degradê da peça mais baixa
  //     (até 0,6 m abaixo da "ponta") entra no quadro, mede na faixa mais alta À VISTA (a altura do mundo que cai a 95% do alto da tela): eixo E bordas, desde o 1º quadro
  //   · FORA DO EIXO a 0,35 / 0,6 / 0,85 do RAIO REAL do feixe naquela altura (a maior meia-largura das elipses das peças ali, a 80% do degradê), contra o fundo a 1,6 raio,
  //     em DUAS linhas: (1) a do eixo (céu) e (2) [rev 7] a dos OMBROS (topo da cabeça − 0,5 m: o morro/chão atrás), quando o feixe já chegou ali. Nunca escurece, nem CINZA
  //     (max−min < 25 com lum < 230), nem mais clara que o eixo / estourada, nem MARROM/CARAMELO. [rev 7] O marrom/caramelo agora é medido pela LUZ SOMADA (Δ = amostra − fundo,
  //     a luz do feixe é aditiva): com sinal (ΔR ≥ 4) e sem canal estourado, a cor somada precisa ser a da paleta do feixe (ΔG/ΔR ≥ 0,75 — o feixe limpo dá ~0,85–0,92);
  //     laranja/caramelo (ΔG/ΔR < 0,75) = ERRO, em QUALQUER fundo (o ramo antigo, por lum e R−B, ficava cego sobre o morro e sobre luz somada)
  if (_feixe && _feixe.ms.length && !_semBrilho) { const F = _feixe, base = [255, 236, 170];
    for (const m of F.ms) { const hx = m.material.color.getHex(), e = [base[0] * (hx >> 16 & 255) / 255, base[1] * (hx >> 8 & 255) / 255, base[2] * (hx & 255) / 255], mm = Math.max(...e) - Math.min(...e);
      if (mm < 25 || e[0] < e[2]) { res.caixas.push(`COLUNA de luz sem cor no material (RGB ${e.map(v => v.toFixed(0)).join(',')}, max−min ${mm.toFixed(0)} < 25 ou fria): lê fumaça/holofote`); break; } }
    if (F.kd >= 0.999 && !POCA_H.visible && _t > 36.2) res.caixas.push('COLUNA de luz sem a POÇA no chão depois de chegar');
    const T = topoCartao(F.k); let y = Math.max(T.y + 0.7, F.ponta + 0.8);
    { let lo = 0, hi = 30; for (let it = 0; it < 30; it++) { const md = (lo + hi) / 2; if (proj(F.P.x, md, F.P.z)[1] > 0.95) hi = md; else lo = md; } if (y > lo && F.ponta - 0.6 <= lo) y = lo; }
    const raio = yy => { let r = 0; for (const m of F.ms) { const hh = 0.5 * m.scale.y, d = (yy - m.position.y) / hh; if (Math.abs(d) < 1) r = Math.max(r, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); } return r; };
    const gl = R.getContext(), lumC = cc => 0.299 * cc[0] + 0.587 * cc[1] + 0.114 * cc[2], Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const amostra = (x, yy, n = 8) => { if (x < n || x > W - n - 1 || yy < n || yy > H - n - 1) return null; const bb = new Uint8Array(4 * n * n); gl.readPixels(Math.round(x) - n / 2, Math.round(yy) - n / 2, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); const cc = [0, 0, 0]; for (let i = 0; i < bb.length; i += 4) { cc[0] += bb[i]; cc[1] += bb[i + 1]; cc[2] += bb[i + 2]; } return cc.map(v => v / (n * n)); };
    const tela = yy => { const A = V3(F.P.x, yy, F.P.z), q = proj(A.x, A.y, A.z), R0 = raio(yy); if (R0 <= 0.05 || q[2] >= 1 || Math.abs(q[0]) > 0.95 || Math.abs(q[1]) > 0.97) return null;
      const qr = proj(...A.clone().addScaledVector(Rt, R0).toArray()); return { xc: (q[0] + 1) / 2 * W, yc: (q[1] + 1) / 2 * H, Rpx: Math.abs(qr[0] - q[0]) * W / 2, R0 }; };
    const bordas = (L, lum, nome) => { for (const sd of [-1, 1]) { const fundo = amostra(L.xc + sd * 1.6 * L.Rpx, L.yc); if (!fundo) continue;
        for (const kk of [0.35, 0.6, 0.85]) { const cc = amostra(L.xc + sd * kk * L.Rpx, L.yc); if (!cc) continue; const m2 = Math.max(...cc) - Math.min(...cc), l2 = lumC(cc), D = [0, 1, 2].map(i => cc[i] - fundo[i]);
          (res.feixeAm = res.feixeAm || []).push([nome, sd * kk, ...cc.map(v => Math.round(v)), 'Δ', ...D.map(v => Math.round(v))]);
          const escurece = l2 < lumC(fundo) - 4, cinza = m2 < 25 && l2 < 230, clara = lum != null && (l2 > lum + 6 || (l2 >= 250 && m2 < 25)),
            quente = D[0] >= 4 && cc[0] < 250 && cc[1] < 250 && D[1] / D[0] < 0.75;
          if (escurece || cinza || clara || quente) return `COLUNA de luz com a borda ${escurece ? 'MARROM (escurece o fundo)' : cinza ? 'CINZA' : clara ? 'MAIS CLARA que o eixo / ESTOURADA (tubo de neon)' : `MARROM/CARAMELO (a luz somada é laranja, fora da paleta do feixe: ΔG/ΔR ${(D[1] / D[0]).toFixed(2)} < 0,75)`} fora do eixo, linha ${nome} (a ${kk} do raio de ${L.Rpx.toFixed(0)} px: RGB ${cc.map(v => v.toFixed(0)).join(',')}, lum ${l2.toFixed(0)} × fundo ${fundo.map(v => v.toFixed(0)).join(',')}${lum != null ? `, núcleo ${lum.toFixed(0)}` : ''})`; } }
      return null; };
    const L1 = tela(y); res.feixeY = [+y.toFixed(2), +F.ponta.toFixed(2), L1 ? +L1.R0.toFixed(2) : 0];
    if (L1) { const c = amostra(L1.xc, L1.yc, 12); if (c) { const mm = Math.max(...c) - Math.min(...c), lum = lumC(c); res.colunaCor = c.map(v => Math.round(v)); res.colunaLum = Math.round(lum); res.feixeRpx = Math.round(L1.Rpx);
        if (mm < 25 || lum >= 245) res.caixas.push(`COLUNA de luz sem cor no eixo (RGB ${c.map(v => v.toFixed(0)).join(',')}, max−min ${mm.toFixed(0)}, lum ${lum.toFixed(0)}): lê fumaça/holofote`);
        const r1 = bordas(L1, lum, 'do eixo'); if (r1) res.caixas.push(r1);
        const y2 = T.y - 0.5, L2 = F.ponta < y2 - 0.3 ? tela(y2) : null; if (L2) { const r2 = bordas(L2, null, 'dos ombros'); if (r2) res.caixas.push(r2); } } }
  }

}
// ═════════ [118] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar, e um caso no LIMITE: regra 140) ═════════
const BROTO_VERDE = 40, BROTO_SECO_MAX = 0, RAIO_FOLGA = 0.02, RAIO_CONTRASTE = 40;   // RAIO_FOLGA: 2% da altura do quadro; RAIO_CONTRASTE: a terra sob o raio ≥ 40 de luminância acima dela sem o raio (regra 42)   // G − R da haste (0–255): verde ≥ 40; seco ≤ 0 (a haste de origem dá +66, a seca −32)
function auditoria118(res, vis) {
  const vk = vis.map(([k]) => k), fw = cam.getWorldDirection(new THREE.Vector3()), prof = P => P.clone().sub(cam.position).dot(fw);
  const naFrenteDe = (P, k) => { const m = cards[k].m, a = yawDe(m); return (P.x - m.position.x) * Math.sin(a) + (P.z - m.position.z) * Math.cos(a); };
  // (B1 · "misericórdia de todo mundo", regras 61/91) nos planos marcados (_luzTodos), CADA pessoa da lista está no quadro com o SEU contraluz (opacidade ≥ 0,1), atrás do
  //   cartão e junto dele (≤ 0,6 m): a luz para todos não pode deixar ninguém de fora
  if (_luzTodos) for (const k of _luzTodos) { if (!cards[k].m.visible) { res.caixas.push(`LUZ PARA TODOS: ${k} fora do quadro`); continue; }
    const gs = POOLS.p.filter(m => m.visible && m.userData.luzDe === k && m.material.opacity >= 0.1);
    if (!gs.length) { res.caixas.push(`LUZ PARA TODOS: ${k} sem a luz atrás (opacidade < 0,1)`); continue; }
    for (const g of gs) { if (naFrenteDe(g.position, k) > -0.03) { res.caixas.push(`LUZ PARA TODOS: a luz de ${k} NA FRENTE do cartão`); break; }
      if (Math.hypot(g.position.x - cards[k].m.position.x, g.position.z - cards[k].m.position.z) > 0.6) { res.caixas.push(`LUZ PARA TODOS: a luz de ${k} longe dele`); break; } } }
  // (B2 · regra 32: "receber") quem recebe o feixe, depois que ele chega, tem as mãos em CONCHA (as duas palmas para cima) e o feixe está sobre ELE
  if (_recebe) { const po = _pose[_recebe.k] || {};
    if (po.concha !== true) res.caixas.push(`RECEBER: ${_recebe.k} sem as mãos em concha (concha ${JSON.stringify(po.concha ?? null)})`);
    if (!_feixe || _feixe.k !== _recebe.k || _feixe.kd < 0.999) res.caixas.push(`RECEBER: o feixe não chegou a ${_recebe.k}`); }
  // (B3 · regra 80) a luz para UMA pessoa: nenhum OUTRO cartão no cone do feixe (o corpo do outro, ±0,25 m do eixo do cartão, cruzando a meia-largura do feixe na tela)
  if (_feixe && _feixe.ms.length) { const F = _feixe, hw = Math.max(...F.ms.map(m => 0.5 * 0.8 * m.scale.x)), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion);
    const qa = proj(F.P.x, F.P.y, F.P.z), qb = proj(...F.P.clone().addScaledVector(Rt, hw).toArray()), cx = qa[0], rx = Math.abs(qb[0] - qa[0]);
    for (const k of vk) { if (k === F.k) continue; const c = cards[k].m, s = c.scale.x, A = poseCartao(k, 300, 500), qA = proj(A.x, A.y, A.z), qE = proj(...A.clone().addScaledVector(Rt, 0.25 * s).toArray()), r = Math.abs(qE[0] - qA[0]);
      if (qA[2] < 1 && Math.abs(qA[0] - cx) < rx + r) { res.caixas.push(`LUZ PARA UMA PESSOA: ${k} dentro do cone do feixe de ${F.k} (regra 80)`); break; } } }
  // (B4 · [123]) o BROTO do vasinho fica VERDE em TODO quadro em que aparece (nesta história ele não muda: seco num plano e verde no outro seria um "milagre" sem texto)
  if (visivel(BROTO2)) { const c = BROTO2.children[0].material.color, gr = (c.g - c.r) * 255;
    if (gr < BROTO_VERDE) res.caixas.push(`BROTO ainda seco (G−R ${gr.toFixed(0)} < ${BROTO_VERDE}): nesta história ele fica sempre verde`); }
  // (B6 · regra 50, achada na revisão 1: "o feixe cai na parede e não chega ao vaso") num plano marcado (_raioAlvo), a partir de _raioAlvo.desde a parte PLENA do RAIO
  //   (a altura RAIO_PLENO do pé dele, onde o degradê passa de 50%) fica DENTRO da caixa do objeto do insert na tela (com folga de RAIO_FOLGA da altura do quadro em cima e dos
  //   lados): a luz POUSA no objeto, não acaba no ar nem na parede atrás
  if (_raioAlvo && _t >= _raioAlvo.desde - 1e-6 && _t <= (_raioAlvo.ate ?? 1e9) && _obj) { const c = caixaTela(_obj[1]);
    if (!RAIO.visible || RAIO.material.opacity < 0.1) res.caixas.push(`LUZ NO OBJETO: o raio sumiu antes de pousar em ${_obj[0]} (regra 50)`);
    else if (c) { const Lb = RAIO.localToWorld(V3(0, RAIO_PLENO, 0)), q = proj(Lb.x, Lb.y, Lb.z), f = RAIO_FOLGA * 2;
      res.raioPleno = [+q[0].toFixed(3), +q[1].toFixed(3), +c.y1.toFixed(3)];
      if (q[1] > c.y1 + f || q[0] < c.x0 - f || q[0] > c.x1 + f) res.caixas.push(`LUZ NO OBJETO: a ponta plena do raio a ${(Math.max(q[1] - c.y1, c.x0 - q[0], q[0] - c.x1) / 2 * 100).toFixed(1)}% fora de ${_obj[0]} (> ${(RAIO_FOLGA * 100).toFixed(0)}%: a luz não pousa nele, regra 50)`); } }
  // (B6b · regras 42/188, revisão 2: "o pouso do raio na terra sobe só +31") MEDIDO NO PIXEL: a terra do vaso (o centro do broto na tela, 12×12 px) com o raio e sem ele
  //   (o mesmo quadro renderizado duas vezes): a luz que pousa soma ≥ RAIO_CONTRASTE de luminância
  if (_raioAlvo && !_semBrilho && _t >= _raioAlvo.desde - 1e-6 && _t <= (_raioAlvo.ate ?? 1e9) && RAIO.visible) { const c = raioContraste(); res.raioContraste = c == null ? null : +c.toFixed(1);
    if (c != null && c < RAIO_CONTRASTE) res.caixas.push(`LUZ NO OBJETO: a terra sob o raio só +${c.toFixed(0)} de luminância (< ${RAIO_CONTRASTE}: o pouso não se lê, regra 42)`); }
  // (B5, a fileira de 4+, saiu na revisão: nenhum plano da 118 tem grupo de 4 ou mais — o 22 ficou com três; o grupo de 3 segue as regras herdadas de cabeças/vãos)
}

// a luminância que o RAIO soma na terra do vaso (o centro do broto na tela, 12×12 px): o quadro renderizado SEM e COM o raio
function raioContraste() { const P = BROTO2.getWorldPosition(V3(0, 0, 0)), q = proj(P.x, P.y + 0.005, P.z); if (q[2] >= 1 || Math.abs(q[0]) > 0.95 || Math.abs(q[1]) > 0.95) return null;
  const gl = R.getContext(), n = 12, x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2, bb = new Uint8Array(4 * n * n);
  const lum = () => { gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const v = RAIO.visible; RAIO.visible = false; R.render(scene, cam); const a = lum(); RAIO.visible = v; R.render(scene, cam); return lum() - a; }

// ═════════ [123] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
const FEIXE_CONTRASTE = 40;   // a luz de Deus soma ≥ 40 de luminância no pixel (regra 42)
function auditoria123(res, vis) {
  // (B7 · regras 42/188 + lição dos revisores: "luz de Deus fraca ou da cor do fundo é reprovada") MEDIDO NO PIXEL, depois que o feixe CHEGA: (1) no EIXO do feixe acima da
  //   cabeça (topo + 0,35 m: a parede da casa atrás) e (2) no HALO ao lado da cabeça (1,5 raio da cabeça desenhada para o lado sem a escrivaninha), o quadro renderizado COM e
  //   SEM a luz de Deus (as peças do feixe, o halo, o brilho do peito e a poça): a luz soma ≥ FEIXE_CONTRASTE de luminância nos dois pontos
  if (_feixe && _feixe.kd >= 0.999 && !_semBrilho) { const c = feixeContraste(); res.feixeContraste = c;
    for (const nome of ['eixo', 'halo']) { const v = c[nome]; if (v == null) res.caixas.push(`LUZ DE DEUS: o ponto do ${nome} fora do quadro (não se mede)`);
      else if (v < FEIXE_CONTRASTE) res.caixas.push(`LUZ DE DEUS fraca no ${nome}: só +${v.toFixed(1)} de luminância (< ${FEIXE_CONTRASTE}: regra 42, lê da cor do fundo)`); } }
  // (B9 · revisão 1 do v124, regras 128/103/188) a POÇA de luz no chão MEDIDA NO PIXEL (não a declaração POCA_H.visible): a partir de _feixe.tPoca (a hora em que a poça
  //   já pousou: a mesma da checagem herdada da poça), um ponto do chão
  //   0,35 m À FRENTE dos pés (para o lado da câmera: fora do cartão), o quadro SEM e COM a poça: ela soma ≥ POCA_CONTRASTE de luminância sobre o tapete
  if (_feixe && _feixe.kd >= 0.999 && _feixe.tPoca != null && _t >= _feixe.tPoca && !_semBrilho) { const v = pocaContraste(); res.pocaContraste = v;
    if (v == null) res.caixas.push('POÇA de luz: o ponto na frente dos pés fora do quadro (não se mede)');
    else if (v < POCA_CONTRASTE) res.caixas.push(`POÇA de luz fraca/ausente na frente dos pés: só +${v.toFixed(1)} de luminância (< ${POCA_CONTRASTE}: regras 128/188)`); }
  // (B8 · lição dos revisores) a LAMPARINA (fogo) nunca no quadro: confunde com a luz de Deus
  if (visivel(LAMPA2) || visivel(CHAMA2)) res.caixas.push('LAMPARINA no quadro (fogo confunde com a luz de Deus)');
}
const POCA_CONTRASTE = 40;
// o ponto do chão 0,35 m à frente dos pés do cartão (na direção da câmera, no plano do chão) e a luminância (12×12 px) que a POÇA soma ali
function pocaPonto() { const P = cards[_feixe.k].m.position, d = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize().multiplyScalar(0.35); return V3(P.x + d.x, POCA_Y, P.z + d.z); }
function pocaContraste() { const G = pocaPonto(), q = proj(G.x, G.y, G.z); if (!(q[2] < 1 && Math.abs(q[0]) < 0.95 && Math.abs(q[1]) < 0.95)) return null;
  const gl = R.getContext(), n = 12, bb = new Uint8Array(4 * n * n), x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2;
  const lum = () => { gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const v = POCA_H.visible; POCA_H.visible = false; R.render(scene, cam); const a = lum(); POCA_H.visible = v; R.render(scene, cam); return +(lum() - a).toFixed(1); }
// a luminância que a luz de Deus soma (12×12 px) no eixo do feixe acima da cabeça e no halo ao lado dela: o quadro SEM e COM a luz
function feixeContraste() { const k = _feixe.k, T = topoCartao(k), F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qe = proj(E0.x, E0.y, E0.z), r = Math.abs(qe[0] - qf[0]);
  const qa = proj(_feixe.P.x, T.y + 0.35, _feixe.P.z), pts = { eixo: qa, halo: [qf[0] - 1.5 * r, qf[1], qf[2]] };
  const luz = [..._feixe.ms, ...Object.values(POOLS).flat().filter(g => g.visible && (g.userData.dono === k || g.userData.luzDe === k)), POCA_H].filter(m => m.visible);
  const gl = R.getContext(), n = 12, bb = new Uint8Array(4 * n * n), out = {};
  const lum = q => { const x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2; gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const dentro = q => q[2] < 1 && Math.abs(q[0]) < 0.95 && Math.abs(q[1]) < 0.95;
  luz.forEach(m => m.visible = false); R.render(scene, cam); const a = {}; for (const [nm, q] of Object.entries(pts)) a[nm] = dentro(q) ? lum(q) : null;
  luz.forEach(m => m.visible = true); R.render(scene, cam); for (const [nm, q] of Object.entries(pts)) out[nm] = a[nm] == null ? null : +(lum(q) - a[nm]).toFixed(1);
  return out; }
