// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/127-jeremias20-fogo/partes/testes.sh): os gerais herdados de 122/115/110/107 ADAPTADOS aos planos
//   desta história (o close de Sobna do 02 → o close de Jeremias do 03; o par cort1/cort2 do 17 → o par cort1/pv1 do 07; pv1 do 19 → pv1 do 15; o grupo do 10 → o
//   povo do 06), alguns com o estado forçado (a regra continua viva mesmo sem fonte, moeda, clamor ou fé nesta história), e os novos [127] no fim, NO LIMITE (regra 140).
//   Saíram os casos das peças de 122 que não existem aqui (chave, manto, porta de duas folhas, estaca, faíscas, trono) junto com as regras delas
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const J = _pose.jeremias, C1 = _pose.cort1, Pv = _pose.pv1, P3 = _pose.pv3;
  // os casos NO LIMITE: altura visível exata, vão exato entre as cabeças
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const vaoPara = alvo => { for (let i = 0; i < 3; i++) { const v = vaoCabecas('cort1', 'pv1'), ppm = fPx() / cam.position.distanceTo(cards.pv1.m.position), P = cards.pv1.m.position.clone().addScaledVector(camR(), (alvo * W - v) / ppm); mv('pv1', P.x, P.z); } };
  // (gerais, herdados: o close de Jeremias é o 03; o par é cort1/pv1 do 07)
  if (T === 'cortado' && em('03')) { cards.jeremias.m.position.x -= 1.4; cards.jeremias.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('03') && J) Object.assign(J.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('03') && J) Object.assign(J.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('03') && J && t > 6.6) { J.arms = { ...(J.arms || SOLTO_O), ...ikBaixo(1, 470, 560) }; const P = J.arms, m = bracoPos(P, 1).mao, s0 = ramoDe(P, 1); if (Math.round(t * 30) % 2) Object.assign(P, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('03') && J && Math.abs(t - 6.2) < 0.05) J.blink = true;   // o piscar em cima de "ele solta" (6,19)
  if (T === 'fala' && em('03')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('06')) { hemi.intensity *= 1 + 4 * ease(t, 14.8, 15.1); key.intensity *= 1 + 4 * ease(t, 14.8, 15.1); }
  if (T === 'brilhoCorte' && em('07')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('12')) camAt([JD[0], 0.55, JD[1] + 1.6], [JD[0], 0.35, JD[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('03') && J) { J.palmas = 'e'; if (!_falam.includes('jeremias')) _falam.push('jeremias'); }
  if (T === 'fatia' && em('07') && cards.pv1.m.visible) { _foco = _foco.filter(k => k !== 'pv1'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.pv1.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('pv1', P.x, cards.pv1.m.position.z); }
  if (T === 'maosDadas' && em('07')) { const a = _maos.cort1, b = _maos.pv1; if (a && b) { a[0] = V3(a[0].x, 0.85, a[0].z); b[1] = V3(a[0].x - 0.03, 0.85, a[0].z); } }
  if (T === 'maoCabeca' && em('07') && C1) { const P = cards.pv1.m.position; mv('cort1', P.x - 0.7, P.z); Object.assign(C1.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('03') && J) Object.assign(J.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('06')) cards.pv3.m.visible = false;
  if (T === 'ceuFaixa' && em('06')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('03') && J) { Object.assign(J.arms, ikRamo(1, 340, 470, 1)); J.palmas = 'd'; J.palmasK = 1; }
  if (T === 'altZero' && em('03')) _alt = 0;
  if (T === 'figRosto' && em('07') && cards.pv1.m.visible) { _foco = _foco.filter(k => k !== 'pv1'); _grupo = null; const P = cards.cort1.m.position; mv('pv1', P.x + 0.05, P.z - 0.4); }
  // a câmera do FIM do 09 no começo do 10: o corte 09 → 10 vira jump cut
  const cam09 = () => { const al = [(JP[0] + POVO.pv1[0]) / 2 - 0.12, 1.0, 0.0]; camAt(pos(al, 12, 8.8, 1.6), al, 38); };
  if (T === 'jumpCut' && em('10') && t < 27.85) cam09();
  if (T === 'maoCai' && em('09') && J && t > 27.25) Object.assign(J.arms, ikRamo(-1, 160, 380, -1));   // a mão esquerda ERGUIDA no fim do 09 (no 10 ela está solta)
  if (T === 'poseSalta' && em('10') && J && t < 27.8) Object.assign(J.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));   // as mãos saltam para os lados nos 1ºs quadros do 10
  if (T === 'surge' && em('07') && t < 17.0 && cards.pv1.m.visible) cards.pv1.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('jeremias'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('07') && C1 && Pv) { const P = cards.cort1.m.position; mv('pv1', P.x + 0.5, P.z - 0.4); Object.assign(C1.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('cort1', ...bracoPos(C1.arms, 1).cot), m = uvVis('pv1', Cw); Object.assign(Pv.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && em('13') && J) { _maoPeito = { k: 'jeremias', desde: 37.6 }; Object.assign(J.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('07') && cards.pv1.m.visible) { const F = frente(rostoCartao('pv1'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('07') && cards.pv1.m.visible) cards.pv1.m.material.opacity = 0.5;
  if (T === 'tinge' && em('15') && cards.pv1.m.visible) cards.pv1.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 44.1, 44.8)));
  if (T === 'tingeCorte' && em('04') && cards.jeremias.m.visible) cards.jeremias.m.material.color.set('#7a6a70');   // Jeremias muda de cor no corte 03 → 04
  if (T === 'maoBarba' && em('03') && J) Object.assign(J.arms, ikRamo(1, 440, 360, ramoDe(J.arms, 1)));
  if (T === 'cabeca12' && em('07') && cards.pv1.m.visible) { const P = cards.cort1.m.position; mv('pv1', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('07') && cards.pv1.m.visible) { const P = cards.cort1.m.position; mv('pv1', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('05') && J) { J.look = 0; J.cabeca = 0; }
  if (T === 'sentado' && em('01') && J) J.sd = 1;
  if (T === 'figuraLuz' && em('03') && J) J.luz = true;
  if (T === 'letra' && em('03') && J) J.decreto = true;
  if (T === 'maoMeio' && em('03') && J && t > 6.6) Object.assign(J.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado no close de Jeremias do 03 ou no par do 07: a regra continua viva)
  if (T === 'gotaAntes' && em('03') && J && t > 6.5) { chuvaTraco(t, 'jeremias', 6.7, -1, 0.9, 6.9, 0.35, 12); J.concha = null; }
  if (T === 'darSalta' && em('03') && t > 6.5 && t < 6.8) { MOEDA_LEAD.position.copy(frente(maoW('jeremias', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('jeremias', -1), 0.06), palavra: 6.8, desde: 6.4, dono: null, recebe: 'jeremias' }; }
  if (T === 'receberSemConcha' && em('03') && J && t > 6.5 && t < 7.0) { MOEDA_LEAD.position.copy(frente(maoW('jeremias', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('jeremias', -1), 0.06), palavra: 6.8, desde: 6.4, dono: null, recebe: 'jeremias' }; J.concha = null; }
  if (T === 'luzAntes' && em('10')) contraluz('jeremias', 1);   // a luz do Senhor fora dos planos dela (02–04)
  if (T === 'luzCedo' && em('02') && t < 3.55) feixeDesce('jeremias', FEIXE_O, 1, 1.15);   // [127] a luz no 02 ANTES de "palavra" (3,60)
  if (T === 'bebeVinho' && em('07') && C1) { C1.calice = 'd'; C1.frente = 'd'; }
  if (T === 'rubor' && em('07') && C1) C1.rubor = 1;
  if (T === 'caliceAlto' && em('07') && C1) { C1.calice = 'd'; Object.assign(C1.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('07')) _fonte = true;
  if (T === 'jatoLonge' && em('07') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('07') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05), t, false); C1.concha = null; }
  if (T === 'bebeLonge' && em('07') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = true; C1.concha = 'd'; }
  if (T === 'bebeSeco' && em('07') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = false; C1.concha = 'd'; }
  if (T === 'gotaRosto' && em('07') && C1) _gotasMao = [rostoCartao('cort1')];
  if (T === 'vendMoeda' && em('07') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv1', desde: 0, ate: 99 }; C1.moedas = 'd'; Pv.palmas = 'e'; Pv.moedas = 'e'; }
  if (T === 'moedaSome' && em('07') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv1', desde: 0, ate: 99 }; C1.moedas = null; Pv.palmas = 'e'; }
  if (T === 'semRecusa' && em('07') && C1 && Pv) { _semPreco = { dono: 'cort1', vend: 'pv1', desde: 0, ate: 99 }; C1.moedas = 'd'; Pv.palmas = null; }
  if (T === 'naoQueixo' && em('07') && Pv) { Object.assign(Pv.arms, ikBaixo(-1, 266, 489)); Pv.palmas = 'e'; Pv.palmasK = 0.85; _nao = { k: 'pv1', sd: -1 }; }
  if (T === 'cestoCheio' && em('07')) _cestoVazio = { k: 'pv1' };
  if (T === 'cestoSorri' && em('07') && C1) { _cestoVazio = { k: 'cort1' }; C1.e = 'alegre'; }
  if (T === 'ouveVira' && em('16') && J) { _ouve = { ks: ['jeremias'], desde: 0, alvo: 'cort1' }; J.look = -0.5; }
  if (T === 'ouveReto' && em('16') && J) { _ouve = { ks: ['jeremias'], desde: 0, alvo: 'cort1' }; J.ergue = 0; J.cabeca = 0; }
  if (T === 'almaSem' && em('15')) _alma = { k: 'pv1', desde: 0 };
  if (T === 'almaFrente' && em('15')) { _alma = { k: 'pv1', desde: 0 }; brilha('pv1', 1); GLOWS.forEach(m => { if (m.userData.dono === 'pv1' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'moedaDupla' && em('07')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('cort1', 1), 0.06)); pessoa('merc', POVO.pv1[0] + 0.6, -0.9, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('03') && t > 6.5) { chuvaTraco(t, 'jeremias', 6.7, -1, 0.9, 6.9, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(JP[0] - 0.4, 1.0 + 0.05 * i, JP[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('07') && C1) Object.assign(C1.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('11')) { const x = JP[0] - 0.5 * clamp((t - 30.1) / 1.3); mv('jeremias', x, JP[1]); _partida = { jeremias: proj(x, 1.0, JP[1])[0] }; }
  if (T === 'gotaDisco' && em('03') && t > 6.5) orbe(V3(JP[0] - 0.8, 2.0, JP[1]), 1);
  if (T === 'bocaAntiga' && em('07') && C1) { Object.assign(C1.arms, ikRamo(1, 400, 440, -1)); C1.frente = 'd'; C1.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('07') && t > 17.0) { _come = { k: 'cort1', palavra: 99 }; migalhas(t, 17.0, frente(poseCartao('cort1', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && em('07') && C1) { paoOferta('cort1', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'cort1', O: PAO.m }; }
  if (T === 'gola' && em('13') && J) { _maoPeito = { k: 'jeremias', desde: 37.6 }; Object.assign(J.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, adaptados: quem ajoelha/senta é pv1 do 15)
  if (T === 'semSolas' && em('15') && Pv) { Pv.aj = 1; Pv.solas = false; camAt(pos([POVO.pv1[0], 0.6, POVO.pv1[1]], -8, 3.0, 2.6), [POVO.pv1[0], 0.6, POVO.pv1[1]], 34, false); }
  if (T === 'ajoelhaBaixo' && em('15') && Pv) { Pv.aj = 1; Pv.solas = true; }
  if (T === 'ajoelhaSalta' && em('15') && Pv && t > 44.1 && t < 44.6) { Pv.aj = Math.round(t * 30) % 2 ? 1 : 0; Pv.solas = true; _ajoelha = { k: 'pv1' }; }
  if (T === 'sentadoFrente' && em('15') && Pv) Pv.sd = 1;
  if (T === 'bordaV10' && em('07') && cards.pv1.m.visible) { const q = V3(0.92 * -1, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.cort1.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('cort1', P.x + 0.26, cards.cort1.m.position.z); }
  if (T === 'cabeloMao' && em('15') && Pv) Object.assign(Pv.arms, ikBaixo(-1, 150, 360), ikBaixo(1, 450, 360));   // as mãos junto do VÉU de pv1 (regra 199; como a esposa de 122)
  if (T === 'maoEncosta' && em('07') && C1 && Pv) { const P = cards.pv1.m.position; mv('cort1', P.x - 0.62, P.z); Object.assign(C1.arms, ikRamo(1, 660, 560, 1)); }
  if (T === 'clamorSorri' && em('08') && J && _clamor) J.e = 'alegre';   // o clamor REAL do 08 (depois de 21,75)
  // (C1 herdada, NO LIMITE) a mão do clamor em v 454 (o ombro é 455): o braço continua estendido para a cidade
  if (T === 'clamorErgue' && em('08') && J && _clamor) Object.assign(J.arms, ikBaixo(-1, -24, 454));
  if (T === 'silencioFala' && em('03') && J) { _silencio = { k: 'jeremias', a: 0, b: 99 }; J.e = 'falaCalmo'; }
  if (T === 'empurra' && em('07') && C1) { _despacha = { k: 'cort1', desde: 0, ate: 99 }; C1.palmas = 'e'; }
  if (T === 'feSemSorriso' && em('03') && J) { _fe = { k: 'jeremias', desde: 0 }; J.e = 'serenoN'; J.concha = 'e'; }
  if (T === 'jumpCut78' && em('10') && t < 27.66) cam09();   // a câmera do FIM do 09: o corte 09 → 10 vira jump cut (só no audit-faixa: regra 78)
  // (de 115, adaptados)
  if (T === 'altVisivel' && em('06') && cards.pv3.m.visible) altPara('pv3', 0.24);   // pv3 do grupo NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('06') && cards.pv3.m.visible) { _grupo = null; _foco = ['cort1', 'pv1']; altPara('pv3', 0.24); }   // quem RI e aponta com 24% (no limite)
  if (T === 'festaSemSorriso' && em('15') && Pv) { _festa = { ks: ['pv1', 'cort1'], desde: 0 }; Pv.e = 'sad'; }
  if (T === 'festaMaoAlta' && em('15') && C1) { _festa = { ks: ['pv1', 'cort1'], desde: 0 }; Pv.e = 'alegre'; C1.e = 'alegre'; Object.assign(C1.arms, ikBaixo(1, 470, 454)); }   // NO LIMITE: v 454 (o ombro é 455)
  if (T === 'cochichoEncosta' && em('07') && cards.pv1.m.visible) { _cochicha = { ks: ['cort1', 'pv1'], desde: 0 }; vaoPara(0.019); }   // NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('07') && cards.pv1.m.visible) { _cochicha = { ks: ['cort1', 'pv1'], desde: 0 }; vaoPara(0.053); }   // 5,3% (> 5%)
  if (T === 'virilha' && em('03') && J && t > 6.59 && t < 6.71) Object.assign(J.arms, ikRamo(1, 404, 616, 1));
  if (T === 'virilhaJuntas' && em('03') && J && t > 6.59 && t < 6.64) Object.assign(J.arms, ikRamo(-1, 250, 640, -1), ikRamo(1, 359, 640, 1));
  if (T === 'pupilaAlta' && em('03') && J) J.cima = 0.31;
  // (de 122, as regras que valem aqui: a luz do Senhor e o feixe do 04, o braço do peito, o T, a mão no peito)
  // (L1) a luz do Senhor com o ganho entre 38,5 e 40 (o limite é 40) enquanto ele fala com ela (o 04: "tu me convenceu")
  if (T === 'luzFraca' && em('04')) { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);
    const ps = POOLS.p.filter(m => m.visible), o0 = ps.map(m => m.material.opacity), poe = f => ps.forEach((m, i) => m.material.opacity = o0[i] * f); let a = 0, b = 1;
    for (let i = 0; i < 14; i++) { const f = (a + b) / 2; poe(f); const g = deltaLuz(); if (g >= 40) b = f; else if (g < 38.5) a = f; else break; } }
  // (L2) o feixe do 04 sem dono, empurrado até o vão com a cabeça de Jeremias ser 0,9% da largura (o limite é 1%)
  if (T === 'feixeCabeca' && em('04') && _feixe) { const k = 'jeremias', Rt = camR(); _feixe.k = null;   // como no 04 de 122: o feixe SEM dono (a L2 só vale para ele; o feixe de Jeremias é a luz sobre ele, de propósito)
    const vao = () => { const Fc = rostoCartao(k), qf = SPx(Fc), r = Math.abs(SPx(poseCartao(k, 476, 300))[0] - qf[0]); let rr = 0; for (const m of _feixe.ms) { const hh = 0.5 * m.scale.y, d = (Fc.y - m.position.y) / hh; if (Math.abs(d) < 1) rr = Math.max(rr, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); }
      const A = V3(_feixe.P.x, Fc.y, _feixe.P.z), qa = SPx(A), Rpx = Math.abs(SPx(A.clone().addScaledVector(Rt, rr))[0] - qa[0]); return { v: Math.abs(qa[0] - qf[0]) - Rpx - r, lado: Math.sign(qa[0] - qf[0]) || 1, ppm: fPx() / cam.position.distanceTo(A) }; };
    for (let i = 0; i < 5; i++) { const o = vao(), dx = -o.lado * (o.v - 0.009 * W) / o.ppm; _feixe.ms.forEach(m => { m.position.addScaledVector(Rt, dx); m.updateMatrixWorld(); }); _feixe.P = _feixe.P.clone().addScaledVector(Rt, dx); } }
  // (F1 de 122) no 04, pv1 posto na rua e empurrado para perto de Jeremias até o vão entre a coluna da luz dele e o contorno da cabeça de pv1 ser 0,9% (o limite é 1%)
  if (T === 'feixeOutro' && em('04') && _feixe) { pessoa('pv1', JP[0] + 1.6, JP[1] - 0.2, { e: 'serenoN', ...SOLTO_O }, L_TESTE()); const P0 = cards.pv1.m.position.clone(), R = camR(), s = -Math.sign(SPx(P0)[0] - SPx(_feixe.P)[0]) || -1; let a = 0, b = 2.0;
    for (let i = 0; i < 30; i++) { const m = (a + b) / 2; mv('pv1', P0.x + s * R.x * m, P0.z + s * R.z * m); if (vaoFeixe('pv1').vao > 0.009 * W) a = m; else b = m; } mv('pv1', P0.x + s * R.x * b, P0.z + s * R.z * b); }
  // (M2) no 13, a mão no peito de Jeremias a 0,66 da distância do cinto ao queixo (o limite é 2/3)
  if (T === 'peitoBaixo17' && em('13') && J) { const q = 430 + 58 * Math.min(1, J.queixo || 0) - 26 * (J.ergue || 0); Object.assign(J.arms, ikBaixo(-1, 298, 610 - 0.66 * (610 - q))); }
  // (B1) o braço direito de Jeremias no 03 com o cotovelo 31 px para DENTRO do ombro e a mão 41 px para FORA do cotovelo (os limites são 30 e 40)
  if (T === 'bracoPeito' && em('03') && J) { const a1 = Math.atan2(-31, Math.sqrt(120 * 120 - 31 * 31)), a2 = Math.atan2(41, -Math.sqrt(120 * 120 - 41 * 41)); J.arms.armR = a1; J.arms.bendR = a2 - a1; }
  // (T3) o braço esquerdo de Jeremias no 03 com o cotovelo em v 489 (o limite é 490), para fora, e o antebraço caído
  if (T === 'bracoTLargo' && em('03') && J) { const a1 = Math.acos(34 / 120); J.arms.armL = a1; J.arms.bendL = -a1; }
  // ——— [127] os casos NOVOS, NO LIMITE (regra 140) ———
  // (F1) o FOGO no peito do 12 com o ganho entre 38,5 e 40 (o limite é 40): a opacidade das peças quentes escolhida por bisseção
  if (T === 'fogoFraco' && em('12') && _fogo127 && _fogo127.kk > 0.25) { const ps = _fogo127.ms, o0 = ps.map(m => m.material.opacity), poe = f => ps.forEach((m, i) => m.material.opacity = o0[i] * f); let a = 0, b = 1;
    for (let i = 0; i < 16; i++) { const f = (a + b) / 2; poe(f); const g = deltaPool('q'); if (g >= 40) b = f; else if (g < 38.5) a = f; else break; } }
  // (F2) o FOGO do 13 subido até o topo visível ficar 0,2% da altura ACIMA do queixo desenhado (o limite é 0)
  if (T === 'fogoAlto' && em('13') && _fogo127) { const k = 'jeremias', po = _pose[k], up = V3(0, 1, 0).applyQuaternion(cam.quaternion), ms = _fogo127.ms, P0 = ms.map(m => m.position.clone());
    const Q = () => SPx(poseCartao(k, 300, 430 + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0)))[1], topo = () => Math.min(...ms.map(m => SPx(m.position.clone().addScaledVector(up, 0.5 * m.scale.y * 0.85))[1]));
    const poe = d => ms.forEach((m, i) => { m.position.copy(P0[i]).addScaledVector(up, d); m.updateMatrixWorld(); }); let a = 0, b = 1;
    for (let i = 0; i < 30; i++) { const m = (a + b) / 2; poe(m); if (Q() - topo() < 0.002 * H) a = m; else b = m; } poe(b); }
  // (F2) o FOGO do 13 trazido para a frente até 2,9 cm atrás do peito (o limite é 3 cm atrás)
  if (T === 'fogoFrente' && em('13') && _fogo127) { const fw = cam.getWorldDirection(V3(0, 0, 0)), alvo = poseCartao('jeremias', 300, 560).sub(cam.position).dot(fw) + 0.029;
    for (const m of _fogo127.ms) { const d = m.position.clone().sub(cam.position).dot(fw); m.position.addScaledVector(fw, alvo - d); m.updateMatrixWorld(); } }
  // (Z1) quem zomba com cara de raiva (cort1 no 09, depois de "escárnio")
  if (T === 'zombaRaiva' && em('09') && C1) C1.e = 'angry';
  // (Z1) o dedo de pv3 no 06 em v 479 (o limite é 480: à altura do peito)
  if (T === 'zombaAlto' && em('06') && P3 && P3.dedoE && t > 15.2) Object.assign(P3.arms, ikBaixo(-1, 120, 479));
  // (Z1) o cotovelo de pv3 em v 469 (o limite é 470), o antebraço caído: a mão continua na altura do peito
  if (T === 'zombaCotovelo' && em('06') && P3 && P3.dedoE && t > 15.2) { const a1 = Math.acos(14 / 120); P3.arms.armL = a1; P3.arms.bendL = -a1; }
  // (Z1) cort1 aponta para o lado OPOSTO de Jeremias no 09 (a mão direita, o dedo para a direita)
  if (T === 'zombaLado' && em('09') && C1 && t > 26.1) { Object.assign(C1.arms, SOLTO_O, ikBaixo(1, 480, 552)); C1.dedo = true; C1.dedoE = false; }
  // (Z1) no 09, cort1 empurrado para Jeremias até a mão dele ficar a 7,9% do contorno da cabeça de Jeremias (o limite é 8%)
  if (T === 'zombaPerto' && em('09') && C1 && t > 26.1) { const d = () => Math.min(...[-1, 1].map(sd => { const q = SPx(poseCartao('cort1', ...bracoPos(C1.arms, sd).mao)); return foraCabeca('jeremias', q[0], q[1]); }));
    const P0 = cards.cort1.m.position.clone(), R = camR(); let a = 0, b = 1.2; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; mv('cort1', P0.x - R.x * m, P0.z - R.z * m); if (d() > 0.079 * W) a = m; else b = m; } mv('cort1', P0.x - R.x * b, P0.z - R.z * b); }
  // (C1) o braço do clamor no 08 com 149° no cotovelo (o limite é 150°): a dobra escolhida por bisseção, o braço no mesmo ombro
  if (T === 'clamaDobrado' && em('08') && J && _clama127) { const a0 = J.arms.armL, b0 = J.arms.bendL, s = b0 >= 0 ? 1 : -1; let a = 0, b = 1;
    for (let i = 0; i < 30; i++) { const m = (a + b) / 2; J.arms.armL = a0 - s * m / 2; J.arms.bendL = b0 + s * m; if (angCotovelo(bracoPos(J.arms, -1)) > 149.5) a = m; else b = m; } J.arms.armL = a0 - s * b / 2; J.arms.bendL = b0 + s * b; }
  // (C1) a cidade (o alvo do clamor) deslocada para o desvio ficar em 31° (o limite é 30°): o braço é o mesmo, o alvo sobe por bisseção
  if (T === 'clamaDesvio' && em('08') && J && _clama127) { const b = bracoPos(J.arms, -1), S = SPx(poseCartao('jeremias', ...b.sh)), M = SPx(poseCartao('jeremias', ...b.mao)), a1 = Math.atan2(M[1] - S[1], M[0] - S[0]), A0 = _clama127.alvo.clone();
    const dv = y => { const A = SPx(V3(A0.x, y, A0.z)); return Math.abs(((a1 - Math.atan2(A[1] - S[1], A[0] - S[0])) * 180 / Math.PI + 540) % 360 - 180); }; let lo = A0.y, hi = A0.y + 60;
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (dv(m) < 30.5) lo = m; else hi = m; } _clama127.alvo = V3(A0.x, hi, A0.z); }
  // (C1) a mão do clamor em v 501 (o limite é 500: à altura do ombro)
  if (T === 'clamaBaixo' && em('08') && J && _clama127) Object.assign(J.arms, ikBaixo(-1, -24, 501.2));
  // (C1) o clamor sem a cara de alarme
  if (T === 'clamaCalmo' && em('08') && J && _clama127) J.e = 'sad';
  // (B1 · revisão 1) a mão direita SALTA 5,1% da largura num quadro (o limite é 5%): no 12, na saída da boca (bocaSai 33,62–34,07), a maoBoca do quadro é levada
  //   por bisseção até a mão ficar a 5,1% da largura da mão do quadro anterior (guardada pela AUDIT)
  if (T === 'bocaSalta' && em('12') && J && J.maoBoca && t >= 33.79 && t < 33.83) { const A = _maoTela127['jeremias|1|' + (Math.round(t * 30) - 1)];
    if (A) { const d = m => { J.maoBoca = m; J.arms.mb = m; const q = SPx(poseCartao('jeremias', ...bracoPos(J.arms, 1).mao)); return Math.hypot(q[0] - A.q[0], q[1] - A.q[1]) / W; };
      let a = Math.min(1, J.arms.mb || J.maoBoca), b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (d(m) < 0.051) a = m; else b = m; } d(b); } }
  // (B2 · revisão 1) BRAÇOS EM W no 13: sem a mão na boca, os dois antebraços erguidos com o desvio lateral a 0,59 da subida (o limite é 0,6)
  if (T === 'bracosW' && em('13') && J && t > 38.5) { const a2 = Math.PI - Math.atan(0.59); J.maoBoca = false; J.arms.mb = 0; Object.assign(J.arms, { armR: 0.3, bendR: a2 - 0.3, armL: 0.3, bendL: a2 - 0.3 }); }
  // (B2b · revisão 1) os PUNHOS ALTOS em W no 13 por 4 quadros (o limite é 3): sem a mão na boca, a direita erguida com o punho a 60,2 px da esquerda do peito (o limite é 60)
  if (T === 'punhosW' && em('13') && J && t > 38.49 && t < 38.62) { const a2 = Math.PI + Math.asin((386 + Math.sin(0.2) * 120 - 358.2) / 120); J.maoBoca = false; J.arms.mb = 0; Object.assign(J.arms, { armR: 0.2, bendR: a2 - 0.2 }); }
  // (E2 · revisão 1) o CONTRAPLANO do 06: cort1 olha com 0,29 para o lado de Jeremias (o limite é 0,3)
  if (T === 'contraOlha' && em('06') && C1) C1.look = -0.29;
  // (B1) a mão na boca declarada no 12 e não desenhada
  if (T === 'bocaFalsa' && em('12') && J && J.maoBoca) J.maoBoca = false;
  // (E1) quem escuta no 16 (cort1) ainda ri / ainda aponta / olha com 0,29 para Jeremias (o limite é 0,3)
  if (T === 'escutaRi' && em('16') && C1) C1.e = 'ri';
  if (T === 'escutaAponta' && em('16') && C1) { Object.assign(C1.arms, ikBaixo(-1, 120, 552)); C1.dedoE = true; }
  if (T === 'escutaOlha' && em('16') && C1) C1.look = -0.29;
}
// a luz da cena para um cartão posto pelo caso de teste (a mesma do quadro)
function L_TESTE() { return '#ffffff'; }
