// ═════════ [109] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…) ═════════
const RAIVA = ['angry', 'bravo', 'grita', 'focus', 'falaFocus', 'corajoso', 'falaCorajoso', 'firme', 'falaFirme', 'panico'];
const FERIDA = ['ferida', 'sangue', 'curativo', 'atadura', 'chaga', 'muleta'];   // ('faixa' é o cinto de todos)
function auditoria109(res, vis) {
  const vk = vis.map(([k]) => k);
  // (V1 · regras 1/53/57/196 + pedido) SENTADO no capim só com a câmera a ≥ 35° E de TRÊS-QUARTOS (o rosto virado: |look| ≥ 0,3 e |cabeça| ≥ 3); sentado em banco é proibido;
  //   AJOELHADO só com a câmera a ≥ 35° E com as solas à mostra
  for (const k of vk) { const po = _pose[k] || {};
    if ((po.sd || 0) > 0.01) { const a = angCam();
      if (!po.ch) res.caixas.push(`${k} SENTADO em banco (regra 196)`);
      else { if (a < 35) res.caixas.push(`${k} SENTADO no capim com a câmera a ${a.toFixed(0)}° (< 35°: regras 1/57/196)`);
        if (Math.abs(po.look || 0) < 0.3 || Math.abs(po.cabeca || 0) < 3) res.caixas.push(`${k} SENTADO de FRENTE para a câmera (regra 196: perfil ou três-quartos)`); } }
    if ((po.aj || 0) > 0.5) { const a = angCam(); if (a < 35) res.caixas.push(`${k} AJOELHADO com a câmera a ${a.toFixed(0)}° (< 35°: regras 1/57)`); if (!po.solas) res.caixas.push(`${k} AJOELHADO sem o marcador (as solas à mostra: regra 53)`); } }
  // (V2 · regra 20) NENHUMA LETRA: carta, rolo ou pergaminho na mão de ninguém
  for (const k of vk) { const po = _pose[k] || {}; if (po.carta || po.rolo) res.caixas.push(`${k} com carta/rolo (letra proibida)`); }
  // (V3 · regras 134/179 + pedido) a CONTA na palavra: "cinco pães e dois peixes" (32,56–33,6) e "doze cestos" (50,72–51,2) com _conta ligada e o número certo
  for (const [a, b, nome, n] of [[32.56, 33.6, 'pães', 5], [33.36, 33.6, 'peixes', 2], [50.72, 51.2, 'cestos', 12]]) if (_t >= a && _t <= b) {
    const c = _conta.find(c => c.nome === nome); if (!c) res.caixas.push(`CONTA "${nome}" sem _conta na palavra`); else if (c.n !== n || c.objs.length !== n) res.caixas.push(`CONTA "${nome}" com ${c.objs.length} (precisa de ${n})`); }
  // (V3b · pedido) os PEIXES só ASSADOS e DENTRO do cesto (nenhum peixe vivo, solto ou sendo morto): cada peixe visível dentro da caixa do cesto na tela
  for (const A of PEIXES2) if (visivel(A.m)) { const c = caixaTela([CESTO5.m]), p = caixaTela([A.m]);
    if (!c || !CESTO5.m.visible) res.caixas.push('PEIXE sem o cesto (só assado, no cesto)');
    else if (p && (p.x0 < c.x0 - 0.02 || p.x1 > c.x1 + 0.02 || p.y0 < c.y0 - 0.06 || p.y1 > c.y1 + 0.02)) res.caixas.push('PEIXE fora do cesto'); }
  // (V4 · regras 20/28/198) Deus só como LUZ e só em "abençoa" (41,84–43,10); acesa, PRESA ao cartão de Jesus NESTE quadro (≤ 0,8 m no chão)
  const luzOn = ['p', 'e'].some(tp => POOLS[tp].some(m => m.visible && m.material.opacity > 0.02)) || CILS.some(C => C.G.visible && C.o > 0.02);
  if (luzOn && (_t < 41.84 || _t > 43.10)) res.caixas.push('LUZ DIVINA fora de "abençoa"');
  if (luzOn) { if (!cards.jesus.m.visible) res.caixas.push('LUZ DIVINA sem Jesus no quadro');
    else { const P = cards.jesus.m.position, longe = Q => Math.hypot(Q.x - P.x, Q.z - P.z) > 0.8;
      if (CILS.some(C => C.G.visible && C.o > 0.02 && longe(C.G.position))) res.caixas.push('COLUNA de luz longe de Jesus (posta com a posição de outro quadro: regra 198)');
      if (POOLS.p.some(m => m.visible && m.material.opacity > 0.02 && longe(m.position))) res.caixas.push('CONTRALUZ longe de Jesus (regra 198)'); } }
  // (V5 · pedido "cura sem ferida" + regras 13/194/198) o brilho da CURA só no plano 06, preso ao doente (≤ 0,4 m), ATRÁS do cartão dele (nunca no rosto);
  //   o doente sem ferida, sangue, faixa nem muleta; a cor do cartão nunca muda (a COR DO ROSTO já é a regra 194)
  const cura = POOLS.q.filter(m => m.visible && m.material.opacity > 0.02 && m.userData.dono === 'doente');
  if (cura.length && !_cena.startsWith('06')) res.caixas.push('LUZ DA CURA fora do plano da cura');
  for (const m of cura) { const P = cards.doente.m.position; if (Math.hypot(m.position.x - P.x, m.position.z - P.z) > 0.4) res.caixas.push('LUZ DA CURA longe do doente (regra 198)');
    else { const fw = cam.getWorldDirection(new THREE.Vector3()), C0 = poseCartao('doente', 300, 600); if (m.position.clone().sub(cam.position).dot(fw) < C0.clone().sub(cam.position).dot(fw) + 0.05) { res.caixas.push('LUZ DA CURA na FRENTE do doente (no rosto: regras 13/194)'); break; } } }
  if (vk.includes('doente')) { const D = ELENCO.doente, po = _pose.doente || {}; if (FERIDA.some(f => D[f] || po[f])) res.caixas.push('DOENTE com ferida/sangue/atadura (cura só por gesto e luz)'); }
  // (V7 · tom) Jesus nunca com cara de raiva; os discípulos PREOCUPADOS nunca sorriem (8, 9 e 12)
  for (const k of vk) { const e = (_pose[k] || {}).e; if (k === 'jesus' && RAIVA.includes(e)) res.caixas.push(`JESUS com cara de raiva ('${e}')`);
    if (_preocupa && DISC.includes(k) && FAMILIA(e) === 'alegre') res.caixas.push(`${k} sorri preocupado ('${e}')`); }
  // (V11 · pedido "todo mundo come") quem COME está sentado no capim (chão inteiro) e com o pão na mão
  for (const k of _comem) { const po = _pose[k] || {}; if (!cards[k].m.visible) continue;
    if (!po.ch || (po.sd || 0) < 2.1) res.caixas.push(`${k} come sem estar sentado`);
    if (!po.segura && !_segura.some(s => s.dono === k)) res.caixas.push(`${k} come sem pão na mão`); }
