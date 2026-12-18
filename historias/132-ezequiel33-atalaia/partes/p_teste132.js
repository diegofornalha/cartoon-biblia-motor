// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/132-ezequiel33-atalaia/partes/testes.sh): os gerais herdados de 127/122/115/110/107 ADAPTADOS aos
//   planos desta história (o close de Jeremias do 03 → o close de Ezequiel no alto da torre, 07; o par cort1/pv1 do 07 e o povo do 06 → o povo do 06; o 15/16 de
//   Jeremias com o povo → o 06 e o 15 com o ímpio; o plano da luz do 04 → o 02), alguns com o estado forçado (a regra continua viva mesmo sem fonte, moeda, clamor ou fé
//   nesta história), e os novos [132] NO LIMITE no fim (regra 140). Saíram os casos do fogo, da zombaria, do clamor de 127 e da escuta, junto com as regras deles
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, cards[k].m.position.y, z); cards[k].m.updateMatrixWorld(); };
  const J = _pose.ezequiel, C1 = _pose.cort1, Pv = _pose.pv1, P3 = _pose.pv3, I = _pose.impio;
  const JX = cards.ezequiel.m.position;
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const vaoPara = alvo => { for (let i = 0; i < 3; i++) { const v = vaoCabecas('cort1', 'pv1'), ppm = fPx() / cam.position.distanceTo(cards.pv1.m.position), P = cards.pv1.m.position.clone().addScaledVector(camR(), (alvo * W - v) / ppm); mv('pv1', P.x, P.z); } };
  // (gerais, herdados: o close de Ezequiel é o 07, no alto da torre; o povo é o 06)
  if (T === 'cortado' && em('07')) { cards.ezequiel.m.position.x -= 1.4; cards.ezequiel.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('07') && J) Object.assign(J.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('07') && J) Object.assign(J.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('07') && J && t > 12.7) { J.arms = { ...(J.arms || SOLTO_O), ...ikBaixo(1, 470, 560) }; const P = J.arms, m = bracoPos(P, 1).mao, s0 = ramoDe(P, 1); if (Math.round(t * 30) % 2) Object.assign(P, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('07') && J && Math.abs(t - 13.06) < 0.05) J.blink = true;   // o piscar em cima de "caso" (13,04)
  if (T === 'fala' && em('07')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('06')) { hemi.intensity *= 1 + 4 * ease(t, 10.6, 10.9); key.intensity *= 1 + 4 * ease(t, 10.6, 10.9); }
  if (T === 'brilhoCorte' && em('07')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('17')) camAt([EE2[0], 0.55, EE2[1] - 1.6], [EE2[0], 0.35, EE2[1] + 1], 40, false);
  if (T === 'palmaVertical' && em('07') && J) { J.palmas = 'e'; if (!_falam.includes('ezequiel')) _falam.push('ezequiel'); }
  if (T === 'fatia' && em('06') && cards.pv3.m.visible) { _foco = _foco.filter(k => k !== 'pv3'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.pv3.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('pv3', P.x, cards.pv3.m.position.z); }
  if (T === 'maosDadas' && em('06')) { const a = _maos.cort1, b = _maos.pv1; if (a && b) { a[0] = V3(a[0].x, 0.85, a[0].z); b[1] = V3(a[0].x - 0.03, 0.85, a[0].z); } }
  if (T === 'maoCabeca' && em('06') && C1) { const P = cards.pv1.m.position; mv('cort1', P.x - 0.7, P.z); Object.assign(C1.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('07') && J) Object.assign(J.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('06')) cards.pv3.m.visible = false;
  if (T === 'ceuFaixa' && em('06')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('07') && J) { Object.assign(J.arms, ikRamo(1, 340, 470, 1)); J.palmas = 'd'; J.palmasK = 1; }
  if (T === 'altZero' && em('07')) _alt = 0;
  if (T === 'figRosto' && em('06') && cards.pv1.m.visible) { _foco = _foco.filter(k => k !== 'pv1'); _grupo = null; const P = cards.cort1.m.position; mv('pv1', P.x + 0.05, P.z - 0.4); }
  // a câmera do FIM do 04 no começo do 05 (o mesmo ângulo e tamanho): o corte 04 → 05 vira jump cut
  const cam04 = () => { const al = [EZ_T[0], AT132, EZ_T[1]]; camAt(pos(al, -15, 4.6, 0.3), al, 36); };
  if (T === 'jumpCut' && em('05') && t < 9.5) cam04();
  if (T === 'maoCai' && em('04') && J && t > 8.95) Object.assign(J.arms, ikRamo(-1, 160, 380, -1));   // a mão esquerda ERGUIDA no fim do 04 (no 05 ela está solta)
  if (T === 'poseSalta' && em('05') && J && t < 9.4) Object.assign(J.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));   // as mãos saltam para os lados nos 1ºs quadros do 05
  if (T === 'surge' && em('06') && t < 10.9 && cards.pv1.m.visible) cards.pv1.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('ezequiel'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('06') && C1 && Pv) { const P = cards.cort1.m.position; mv('pv1', P.x + 0.5, P.z - 0.4); Object.assign(C1.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('cort1', ...bracoPos(C1.arms, 1).cot), m = uvVis('pv1', Cw); Object.assign(Pv.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && em('20') && J) { _maoPeito = { k: 'ezequiel', desde: 40.8 }; Object.assign(J.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('06') && cards.pv1.m.visible) { const F = frente(rostoCartao('pv1'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('06') && cards.pv1.m.visible) cards.pv1.m.material.opacity = 0.5;
  if (T === 'tinge' && em('06') && cards.pv1.m.visible) cards.pv1.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 10.5, 11.2)));
  if (T === 'tingeCorte' && em('05') && cards.ezequiel.m.visible) cards.ezequiel.m.material.color.set('#7a6a70');   // Ezequiel muda de cor no corte 04 → 05
  if (T === 'maoBarba' && em('07') && J) Object.assign(J.arms, ikRamo(1, 440, 360, ramoDe(J.arms, 1)));
  if (T === 'cabeca12' && em('06') && cards.pv1.m.visible) { const P = cards.cort1.m.position; mv('pv1', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('06') && cards.pv1.m.visible) { const P = cards.cort1.m.position; mv('pv1', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('04') && J) { J.look = 0; J.cabeca = 0; }
  if (T === 'sentado' && em('01') && J) J.sd = 1;
  if (T === 'figuraLuz' && em('07') && J) J.luz = true;
  if (T === 'letra' && em('07') && J) J.decreto = true;
  if (T === 'maoMeio' && em('07') && J && t > 12.7) Object.assign(J.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado no close de Ezequiel do 07 ou no povo do 06: a regra continua viva)
  if (T === 'gotaAntes' && em('07') && J && t > 12.6) { chuvaTraco(t, 'ezequiel', 12.8, -1, 0.9, 13.0, 0.35, 12); J.concha = null; }
  if (T === 'darSalta' && em('07') && t > 12.6 && t < 12.9) { MOEDA_LEAD.position.copy(frente(maoW('ezequiel', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('ezequiel', -1), 0.06), palavra: 12.9, desde: 12.5, dono: null, recebe: 'ezequiel' }; }
  if (T === 'receberSemConcha' && em('07') && J && t > 12.6 && t < 13.1) { MOEDA_LEAD.position.copy(frente(maoW('ezequiel', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('ezequiel', -1), 0.06), palavra: 12.9, desde: 12.5, dono: null, recebe: 'ezequiel' }; J.concha = null; }
  if (T === 'luzAntes' && em('07')) contraluz('ezequiel', 1);   // a luz do Senhor fora dos planos dela (02–05, 17, 21)
  if (T === 'luzCedo' && em('02') && t < 2.84) feixeDesce('ezequiel', FEIXE_O, 1, 1.15);   // [132] a luz no 02 ANTES de "palavra" (2,84)
  if (T === 'bebeVinho' && em('06') && C1) { C1.calice = 'd'; C1.frente = 'd'; }
  if (T === 'rubor' && em('06') && C1) C1.rubor = 1;
  if (T === 'caliceAlto' && em('06') && C1) { C1.calice = 'd'; Object.assign(C1.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('06')) _fonte = true;
  if (T === 'jatoLonge' && em('06') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('06') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05), t, false); C1.concha = null; }
  if (T === 'bebeLonge' && em('06') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = true; C1.concha = 'd'; }
  if (T === 'bebeSeco' && em('06') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = false; C1.concha = 'd'; }
  if (T === 'gotaRosto' && em('06') && C1) _gotasMao = [rostoCartao('cort1')];
  if (T === 'vendMoeda' && em('06') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv1', desde: 0, ate: 99 }; C1.moedas = 'd'; Pv.palmas = 'e'; Pv.moedas = 'e'; }
  if (T === 'moedaSome' && em('06') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv1', desde: 0, ate: 99 }; C1.moedas = null; Pv.palmas = 'e'; }
  if (T === 'semRecusa' && em('06') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv1', desde: 0, ate: 99 }; C1.moedas = 'd'; Pv.palmas = null; }
  if (T === 'naoQueixo' && em('06') && Pv) { Object.assign(Pv.arms, ikBaixo(-1, 266, 489)); Pv.palmas = 'e'; Pv.palmasK = 0.85; _nao = { k: 'pv1', sd: -1 }; }
  if (T === 'cestoCheio' && em('06')) _cestoVazio = { k: 'pv1' };
  if (T === 'cestoSorri' && em('06') && C1) { _cestoVazio = { k: 'cort1' }; C1.e = 'alegre'; }
  if (T === 'ouveVira' && em('15') && J) { _ouve = { ks: ['ezequiel'], desde: 0, alvo: 'impio' }; J.look = 0.5; }
  if (T === 'ouveReto' && em('15') && J) { _ouve = { ks: ['ezequiel'], desde: 0, alvo: 'impio' }; J.ergue = 0; J.cabeca = 0; }
  if (T === 'almaSem' && em('06')) _alma = { k: 'pv1', desde: 0 };
  if (T === 'almaFrente' && em('06')) { _alma = { k: 'pv1', desde: 0 }; brilha('pv1', 1); GLOWS.forEach(m => { if (m.userData.dono === 'pv1' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'moedaDupla' && em('06')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('cort1', 1), 0.06)); pessoa('merc', POVO.pv1[0] + 0.6, -0.9, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('07') && t > 12.6) { chuvaTraco(t, 'ezequiel', 12.8, -1, 0.9, 13.0, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(JX.x - 0.4, JX.y + 1.0 + 0.05 * i, JX.z); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('06') && C1) Object.assign(C1.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('14')) { const x = EE2[0] - 1.9 + 0.5 * clamp((t - 26.25) / 1.4); mv('ezequiel', x, EE2[1]); _partida = { ezequiel: proj(x, 1.0, EE2[1])[0] }; }
  if (T === 'gotaDisco' && em('07') && t > 12.6) orbe(V3(JX.x - 0.8, JX.y + 2.0, JX.z), 1);
  if (T === 'bocaAntiga' && em('06') && C1) { Object.assign(C1.arms, ikRamo(1, 400, 440, -1)); C1.frente = 'd'; C1.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('06') && t > 10.7) { _come = { k: 'cort1', palavra: 99 }; migalhas(t, 10.7, frente(poseCartao('cort1', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && em('06') && C1) { paoOferta('cort1', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'cort1', O: PAO.m }; }
  if (T === 'gola' && em('20') && J) { _maoPeito = { k: 'ezequiel', desde: 40.8 }; Object.assign(J.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, adaptados: quem ajoelha/senta é pv1 do 06)
  if (T === 'semSolas' && em('06') && Pv) { Pv.aj = 1; Pv.solas = false; camAt(pos([POVO.pv1[0], 0.6, POVO.pv1[1]], -8, 3.0, 2.6), [POVO.pv1[0], 0.6, POVO.pv1[1]], 34, false); }
  if (T === 'ajoelhaBaixo' && em('06') && Pv) { Pv.aj = 1; Pv.solas = true; }
  if (T === 'ajoelhaSalta' && em('06') && Pv && t > 10.7 && t < 11.2) { Pv.aj = Math.round(t * 30) % 2 ? 1 : 0; Pv.solas = true; _ajoelha = { k: 'pv1' }; }
  if (T === 'sentadoFrente' && em('06') && Pv) Pv.sd = 1;
  if (T === 'bordaV10' && em('06') && cards.pv3.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.pv3.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('pv3', P.x - 0.26, cards.pv3.m.position.z); }
  if (T === 'cabeloMao' && em('06') && Pv) Object.assign(Pv.arms, ikBaixo(-1, 150, 360), ikBaixo(1, 450, 360));   // as mãos junto do VÉU de pv1 (regra 199)
  if (T === 'maoEncosta' && em('06') && C1 && Pv) { const P = cards.pv1.m.position; mv('cort1', P.x - 0.62, P.z); Object.assign(C1.arms, ikRamo(1, 660, 560, 1)); }
  // (C1 herdada de 107: o CLAMOR, com o estado forçado no 19 — nesta história ninguém clama: a regra continua viva)
  if (T === 'clamorSorri' && em('19') && J) { _clamor = { k: 'ezequiel', desde: 0 }; J.e = 'alegre'; }
  if (T === 'clamorErgue' && em('19') && J) { _clamor = { k: 'ezequiel', desde: 0 }; J.e = 'falaChoque'; Object.assign(J.arms, ikBaixo(-1, -24, 454)); }   // NO LIMITE: v 454 (o ombro é 455)
  if (T === 'silencioFala' && em('07') && J) { _silencio = { k: 'ezequiel', a: 0, b: 99 }; J.e = 'falaCalmo'; }
  if (T === 'empurra' && em('06') && C1) { _despacha = { k: 'cort1', desde: 0, ate: 99 }; C1.palmas = 'e'; }
  if (T === 'feSemSorriso' && em('07') && J) { _fe = { k: 'ezequiel', desde: 0 }; J.e = 'serenoN'; J.concha = 'e'; }
  if (T === 'jumpCut78' && em('05') && t < 9.5) cam04();   // a câmera do FIM do 04: o corte 04 → 05 vira jump cut (só no audit-faixa: regra 78)
  // (de 115, adaptados)
  if (T === 'altVisivel' && em('06') && cards.pv3.m.visible) altPara('pv3', 0.24);   // pv3 do grupo NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('06') && cards.pv3.m.visible) { _grupo = null; _foco = ['cort1', 'pv1']; altPara('pv3', 0.24); P3.e = t > 10.9 ? 'ri' : 'serenoN'; }   // quem REAGE com 24% (no limite)
  if (T === 'festaSemSorriso' && em('06') && Pv) { _festa = { ks: ['pv1', 'cort1'], desde: 0 }; Pv.e = 'sad'; }
  if (T === 'festaMaoAlta' && em('06') && C1) { _festa = { ks: ['pv1', 'cort1'], desde: 0 }; Pv.e = 'alegre'; C1.e = 'alegre'; Object.assign(C1.arms, ikBaixo(1, 470, 454)); }   // NO LIMITE: v 454 (o ombro é 455)
  if (T === 'cochichoEncosta' && em('06') && cards.pv1.m.visible) { _cochicha = { ks: ['cort1', 'pv1'], desde: 0 }; vaoPara(0.019); }   // NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('06') && cards.pv1.m.visible) { _cochicha = { ks: ['cort1', 'pv1'], desde: 0 }; vaoPara(0.053); }   // 5,3% (> 5%)
  if (T === 'virilha' && em('07') && J && t > 12.69 && t < 12.81) Object.assign(J.arms, ikRamo(1, 404, 616, 1));
  if (T === 'virilhaJuntas' && em('07') && J && t > 12.69 && t < 12.74) Object.assign(J.arms, ikRamo(-1, 250, 640, -1), ikRamo(1, 359, 640, 1));
  if (T === 'pupilaAlta' && em('07') && J) J.cima = 0.31;
  // (de 122/127: a luz do Senhor, o feixe, o braço do peito, o T, a mão no peito — o plano da luz é o 02, na rua)
  if (T === 'luzFraca' && em('02') && t > 3.7) { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);
    const ps = POOLS.p.filter(m => m.visible), o0 = ps.map(m => m.material.opacity), poe = f => ps.forEach((m, i) => m.material.opacity = o0[i] * f); let a = 0, b = 1;
    for (let i = 0; i < 14; i++) { const f = (a + b) / 2; poe(f); const g = deltaLuz(); if (g >= 40) b = f; else if (g < 38.5) a = f; else break; } }
  if (T === 'feixeCabeca' && em('02') && _feixe) { const k = 'ezequiel', Rt = camR(); _feixe.k = null;
    const vao = () => { const Fc = rostoCartao(k), qf = SPx(Fc), r = Math.abs(SPx(poseCartao(k, 476, 300))[0] - qf[0]); let rr = 0; for (const m of _feixe.ms) { const hh = 0.5 * m.scale.y, d = (Fc.y - m.position.y) / hh; if (Math.abs(d) < 1) rr = Math.max(rr, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); }
      const A = V3(_feixe.P.x, Fc.y, _feixe.P.z), qa = SPx(A), Rpx = Math.abs(SPx(A.clone().addScaledVector(Rt, rr))[0] - qa[0]); return { v: Math.abs(qa[0] - qf[0]) - Rpx - r, lado: Math.sign(qa[0] - qf[0]) || 1, ppm: fPx() / cam.position.distanceTo(A) }; };
    for (let i = 0; i < 5; i++) { const o = vao(), dx = -o.lado * (o.v - 0.009 * W) / o.ppm; _feixe.ms.forEach(m => { m.position.addScaledVector(Rt, dx); m.updateMatrixWorld(); }); _feixe.P = _feixe.P.clone().addScaledVector(Rt, dx); } }
  if (T === 'feixeOutro' && em('02') && _feixe) { pessoa('pv1', EP2[0] + 1.6, EP2[1] - 0.2, { e: 'serenoN', ...SOLTO_O }, L_TESTE()); const P0 = cards.pv1.m.position.clone(), R = camR(), s = -Math.sign(SPx(P0)[0] - SPx(_feixe.P)[0]) || -1; let a = 0, b = 2.0;
    for (let i = 0; i < 30; i++) { const m = (a + b) / 2; mv('pv1', P0.x + s * R.x * m, P0.z + s * R.z * m); if (vaoFeixe('pv1').vao > 0.009 * W) a = m; else b = m; } mv('pv1', P0.x + s * R.x * b, P0.z + s * R.z * b); }
  if (T === 'peitoBaixo17' && em('20') && J) { _maoPeito = { k: 'ezequiel', desde: 40.8 }; const q = 430 + 58 * Math.min(1, J.queixo || 0) - 26 * (J.ergue || 0); Object.assign(J.arms, ikBaixo(-1, 298, 610 - 0.66 * (610 - q))); }
  if (T === 'bracoPeito' && em('07') && J) { const a1 = Math.atan2(-31, Math.sqrt(120 * 120 - 31 * 31)), a2 = Math.atan2(41, -Math.sqrt(120 * 120 - 41 * 41)); J.arms.armR = a1; J.arms.bendR = a2 - a1; }
  if (T === 'bracoTLargo' && em('07') && J) { const a1 = Math.acos(34 / 120); J.arms.armL = a1; J.arms.bendL = -a1; }
  // (B1/B2/B2b de 127, NO LIMITE, nos closes desta história)
  // [revisão v133] (B1) a MÃO que SALTA: no 11, quando a mão se abre em concha (20,45–20,9), o quadro de 20,60 leva a mão 5,1% da largura (o limite é 5%)
  if (T === 'maoSalta' && em('11') && J && t >= 20.59 && t < 20.63) { const A = _maoTela132['ezequiel|1|' + (Math.round(t * 30) - 1)];
    if (A) { const d = k => { Object.assign(J.arms, abreMaos(k)); const q = SPx(poseCartao('ezequiel', ...bracoPos(J.arms, 1).mao)); return Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; };
      let a = ease(t, 20.45, 20.9), b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (d(m) < 0.051) a = m; else b = m; } d(b); } }
  if (T === 'bracosW' && em('07') && J && t > 12.7) { const a2 = Math.PI - Math.atan(0.59); J.maoBoca = false; J.arms.mb = 0; Object.assign(J.arms, { armR: 0.3, bendR: a2 - 0.3, armL: 0.3, bendL: a2 - 0.3 }); }
  if (T === 'punhosW' && em('07') && J && t > 12.69 && t < 12.82) { const a2 = Math.PI + Math.asin((386 + Math.sin(0.2) * 120 - 358.2) / 120); J.maoBoca = false; J.arms.mb = 0; Object.assign(J.arms, { armR: 0.2, bendR: a2 - 0.2, armL: 0.2, bendL: a2 - 0.2 }); }   // as duas mãos altas no peito por 4 quadros (o limite é 3)
  // ——— [132] os casos NOVOS, NO LIMITE (regra 140) ———
  // [revisão v133] (Q1) QUIETO no 09 depois de "quieto" (17,85), NO LIMITE: ele fala / ergue a mão (v 559 < 560) / desvia o olhar só 0,29 / a cabeça gira só 2,9 / o queixo baixa só 0,14
  if (T === 'quietoFala' && em('09') && J && t > 17.86) J.e = 'falaTriste';
  if (T === 'quietoMao' && em('09') && J && t > 17.86) Object.assign(J.arms, ikBaixo(1, 420, 559));
  if (T === 'quietoOlha' && em('09') && J && t > 17.86) J.look = 0.29;
  if (T === 'quietoCabeca' && em('09') && J && t > 17.86) J.cabeca = 2.9;
  if (T === 'quietoQueixo' && em('09') && J && t > 17.86) J.queixo = 0.14;
  // (T1) no 04, o pé de Ezequiel 1,1 cm acima do patamar (o limite é 1 cm)
  if (T === 'torreFora' && em('04') && J) { const P = cards.ezequiel.m.position; cards.ezequiel.m.position.y = TORRE_Y + 0.011; cards.ezequiel.m.updateMatrixWorld(); }
  // (T1) no 04, Ezequiel descido para dentro da torre até as ameias da frente cobrirem 31% do tronco (o limite é 30%): a descida escolhida por bisseção
  if (T === 'torreTronco' && em('04') && J) { const m = cards.ezequiel.m, y0 = m.position.y; let a = 0, b = 1.5; for (let i = 0; i < 30; i++) { const d = (a + b) / 2; m.position.y = y0 - d; m.updateMatrixWorld(); if (troncoCoberto('ezequiel') < 0.31) a = d; else b = d; } m.position.y = y0 - b; m.updateMatrixWorld(); }
  // (A1) no 15, a palma do aviso sem a concha
  if (T === 'avisoPalma' && em('15') && J && t > 28.3) J.concha = null;
  // (A1) no 15, a mão do aviso em v 519 (o limite é 520): longe do peito, perto do ombro
  if (T === 'avisoAlto' && em('15') && J && t > 28.3) Object.assign(J.arms, ikBaixo(-1, 130, 519));
  // (A1) no 15, a mão do aviso a 3,9% da largura para o lado do ímpio, fora do rosto (o limite é 4%): o u da mão por bisseção
  if (T === 'avisoLado' && em('15') && J && t > 28.3) { const F = SPx(rostoCartao('ezequiel')), A = SPx(rostoCartao('impio')), dir = Math.sign(A[0] - F[0]); let a = 130, b = 300;
    const fx = u => { Object.assign(J.arms, ikBaixo(-1, u, 600)); return (SPx(poseCartao('ezequiel', ...bracoPos(J.arms, -1).mao))[0] - F[0]) * dir / W; };
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (fx(m) > 0.039) a = m; else b = m; } fx(b); }
  // (A1) no 15, o aviso sem fala
  if (T === 'avisoMudo' && em('15') && t > 28.3) _falam = _falam.filter(k => k !== 'ezequiel');
  // (A1) no 15, o ímpio empurrado para Ezequiel até a mão do aviso ficar a 7,9% do contorno da cabeça dele (o limite é 8%)
  if (T === 'avisoPerto' && em('15') && J && t > 28.3) { Object.assign(J.arms, ikBaixo(-1, 130, 522)); J.concha = 'e';   // [132] a mão no ALTO da faixa permitida (v 522 ≥ 520), a palma para cima
    const M = SPx(poseCartao('ezequiel', ...bracoPos(J.arms, -1).mao)), P0 = cards.impio.m.position.clone(), R = camR(), d = m => { mv('impio', P0.x + R.x * m, P0.z + R.z * m); return foraCabeca('impio', M[0], M[1]); };
    let a = 0, b = 0; for (let m = 0; m <= 1.6; m += 0.02) { if (d(m) < 0.079 * W) { b = m; break; } a = m; }   // varre até a 1ª posição a menos de 7,9% (a distância não é monótona: além da mão ela cresce de novo)
    for (let i = 0; i < 30 && b > 0; i++) { const m = (a + b) / 2; if (d(m) > 0.079 * W) a = m; else b = m; } d(b); }   // e acha a posição EXATA de 7,9% (no limite: o mínimo é 8%)
  // (V1) no 15, depois de "não largar", o ímpio olha 0,29 para longe de Ezequiel (o limite é 0,3) / a cabeça gira 2,9 (o limite é 3) / ele SORRI
  if (T === 'viraOlha' && em('15') && I && t > 30.75) I.look = -0.29;
  if (T === 'viraCabeca' && em('15') && I && t > 30.75) I.cabeca = -2.9;
  if (T === 'viraRi' && em('15') && I && t > 30.75) I.e = 'ri';
  // (M1) no 11, depois de 21,3: o rosto com queixo 0,29 (o limite é 0,3) / o olhar 0,29 para a mão (o limite é 0,3) / a mão sem a concha
  if (T === 'olhaQueixo' && em('11') && J && _olhaMaos132) J.queixo = 0.29;
  if (T === 'olhaLado' && em('11') && J && _olhaMaos132) J.look = 0.29;
  if (T === 'olhaSem' && em('11') && J && _olhaMaos132) J.concha = null;
  // (E3) no 07, Ezequiel olha 0,29 para a esquerda (o limite é 0,3): o 08 acusa
  if (T === 'olharCasado' && em('07') && J && t > 14.2) J.look = -0.29;
  // (C1) no 10, o céu do "caminho mau" com o topo 3 tons mais escuro (o limite é 2)
  if (T === 'ceuNuvem' && em('10')) { const c = skyMat.uniforms.top.value; c.setRGB(c.r - 3 / 255, c.g, c.b); }
}
// a luz da cena para um cartão posto pelo caso de teste (a mesma do quadro)
function L_TESTE() { return '#ffffff'; }
