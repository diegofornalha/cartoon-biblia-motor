// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/124-mateus16-chaves/partes/testes.sh): os gerais herdados de 107/106/105/103 e de [110]/[119], adaptados
//   a ESTES planos (alguns com o estado forçado: a regra continua viva mesmo sem fonte, moeda, cesto ou joelho nesta história) e os novos [124]. Os casos "no LIMITE"
//   (regra 140) passam do limite por pouco: luzFraca, chaveCabeca, chavePequena, chaveDeLado, giroSalta, pedraCabeca, pedraPequena, pedraBorda, naoPsiu, poseSalta, borda04.
//   (sem os casos da cananeia — clamor, silêncio, "manda embora", fé, cura, filha, migalhas da mesa, cachorrinho, moldura: as regras deles não estão nesta AUDIT)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Jp = _pose.jesus, Pp = _pose.pedro, D4p = _pose.d4;
  // (gerais, herdados de 107/105/101/099/095) — Jesus de perto com a palma: o 03 ("quem o povo diz", 7,05–8,23)
  if (T === 'cortado' && em('03')) { cards.jesus.m.position.x -= 1.4; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('03') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('03') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('03') && Jp && t > 7.38) { const Pa = Jp.arms, m = bracoPos(Pa, 1).mao, s0 = ramoDe(Pa, 1); if (Math.round(t * 30) % 2) Object.assign(Pa, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('03') && Jp && Math.abs(t - 7.40) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('03')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('22')) { hemi.intensity *= 1 + 4 * ease(t, 56.3, 56.6); key.intensity *= 1 + 4 * ease(t, 56.3, 56.6); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('13')) camAt([PE[0], 0.55, PE[1] + 1.6], [PE[0], 0.35, PE[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('03') && Jp) Jp.palmas = 'e';
  if (T === 'fatia' && em('08') && cards.d4.m.visible) { _foco = _foco.filter(k => k !== 'd4'); _grupo = null; cards.d4.m.position.x += 0.75; cards.d4.m.updateMatrixWorld(); }   // d4 fora do _foco, fatiado pela borda direita
  if (T === 'maosDadas' && em('08')) { const a = _maos.pedro, b = _maos.d4; if (a && b) { a[1] = a[1].clone(); a[1].y = 1.0; b[0] = V3(a[1].x + 0.03, 1.0, a[1].z); } }   // as duas mãos erguidas e juntas
  if (T === 'maoCabeca' && em('08') && D4p) { const P = cards.pedro.m.position; mv('d4', P.x + 0.7, P.z); Object.assign(D4p.arms, ikRamo(-1, -10, 330, -1)); }
  if (T === 'bracoT' && em('03') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('08')) cards.d4.m.visible = false;
  if (T === 'ceuFaixa' && em('04')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('03') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('03')) _alt = 0;
  if (T === 'figRosto' && em('08') && cards.d4.m.visible) { _foco = _foco.filter(k => k !== 'd4'); _grupo = null; const P = cards.pedro.m.position; mv('d4', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('13') && t < 29.95) { const al = [(J[0] + PE[0]) / 2, 1.05, (J[1] + PE[1]) / 2]; camAt(pos(al, 12, 5.4, 0.3), al, 38, false); }   // a câmera do FIM do 12 no começo do 13 (Pedro nos dois)
  if (T === 'maoCai' && em('13') && Pp && t > 32.6) Object.assign(Pp.arms, ikRamo(-1, 160, 470, -1));   // a mão esquerda de Pedro ERGUIDA no fim do 13 (no 14 ela está caída)
  if (T === 'poseSalta' && em('14') && Pp && t < 33.3) Object.assign(Pp.arms, ikBaixo(-1, 178, 606));   // [regra 81 no LIMITE] no corte 13 → 14 a mão esquerda de Pedro salta 84 px (limite 80)
  if (T === 'surge' && em('04') && t < 8.6 && cards.d4.m.visible) cards.d4.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('jesus'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('08') && D4p) { const P = cards.pedro.m.position; mv('d4', P.x + 0.45, P.z - 0.15); Object.assign(D4p.arms, ikRamo(-1, 165, 560, -1)); }
  if (T === 'peitoBaixo' && em('07') && Jp && t > 15.9) { _maoPeito = { k: 'jesus', desde: 15.7 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('08') && cards.d4.m.visible) { const F = frente(rostoCartao('d4'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('08') && cards.d4.m.visible) cards.d4.m.material.opacity = 0.5;
  if (T === 'tinge' && em('22') && cards.pedro.m.visible) cards.pedro.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 56.2, 56.9)));
  if (T === 'tingeCorte' && em('03') && cards.jesus.m.visible) cards.jesus.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('03') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('08') && cards.d4.m.visible) { const P = cards.pedro.m.position; mv('d4', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('08') && cards.d4.m.visible) { const P = cards.pedro.m.position; mv('d4', P.x + 0.05, P.z - 0.6); }
  if (T === 'objCortado' && em('15')) { PEDRA_G.position.x += 1.6; PEDRA_G.updateMatrixWorld(true); }   // a rocha cortada pela borda direita na palavra
  if (T === 'pedraBorda' && em('15')) { PEDRA_G.position.add(camR().multiplyScalar(0.05)); PEDRA_G.updateMatrixWorld(true); }   // [regra 8/182 no LIMITE] a rocha a ~4,5% da borda (limite 5%)
  if (T === 'olhar' && em('07') && Jp) { Jp.look = 0; Jp.cabeca = 0; }
  if (T === 'sentado' && em('04') && Pp) Pp.sd = 1;
  if (T === 'figuraLuz' && em('03') && Jp) Jp.luz = true;
  if (T === 'letra' && em('03') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('03') && Jp && t > 7.38) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado num plano desta história: a regra continua viva)
  if (T === 'gotaAntes' && em('20') && Jp && t > 50.0) { chuvaTraco(t, 'jesus', 50.19, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'darSalta' && em('17') && t > 42.1 && t < 42.45 && visivel(CHAVE)) { if (Math.round(t * 30) % 2) { CHAVE.position.x += 0.4; CHAVE.updateMatrixWorld(true); } }   // a CHAVE do _dar real salta 40 cm num quadro
  if (T === 'receberSemConcha' && em('17') && Pp && t > 42.2 && t < 42.6) Pp.concha = null;
  if (T === 'luzAntes' && em('09')) contraluz('pedro', 1);
  if (T === 'luzCedo' && em('13') && t >= 30.8 && t < 30.9) contraluz('pedro', 0.5);   // [LIMITE] a luz do Pai 1–3 quadros ANTES de "veio" (30,9)
  if (T === 'bebeVinho' && em('04') && Pp) { Pp.calice = 'd'; Pp.frente = 'd'; }
  if (T === 'rubor' && em('04') && Pp) Pp.rubor = 1;
  if (T === 'caliceAlto' && em('04') && Pp) { Pp.calice = 'd'; Object.assign(Pp.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('04')) _fonte = true;
  if (T === 'jatoLonge' && em('04') && Pp) { _fonte = true; _beber = { k: 'pedro', desde: 99 }; jatoAte(frente(maoW('pedro', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('04') && Pp) { _fonte = true; _beber = { k: 'pedro', desde: 99 }; jatoAte(frente(maoW('pedro', 1), 0.05), t, false); Pp.concha = null; }
  if (T === 'bebeLonge' && em('04') && Pp) { _beber = { k: 'pedro', desde: 0 }; POCA_MAO.visible = true; Pp.concha = 'd'; }
  if (T === 'bebeSeco' && em('04') && Pp) { _beber = { k: 'pedro', desde: 0 }; POCA_MAO.visible = false; Pp.concha = 'd'; }
  if (T === 'gotaRosto' && em('04') && Pp) _gotasMao = [rostoCartao('pedro')];
  if (T === 'vendMoeda' && em('04') && Pp && D4p) { _semPreco = { dono: 'pedro', vend: 'd4', desde: 0, ate: 99 }; Pp.moedas = 'd'; D4p.palmas = 'e'; D4p.moedas = 'e'; }
  if (T === 'moedaSome' && em('04') && Pp && D4p) { _semPreco = { dono: 'pedro', vend: 'd4', desde: 0, ate: 99 }; Pp.moedas = null; D4p.palmas = 'e'; }
  if (T === 'semRecusa' && em('04') && Pp && D4p) { _semPreco = { dono: 'pedro', vend: 'd4', desde: 0, ate: 99 }; Pp.moedas = 'd'; D4p.palmas = null; }
  if (T === 'naoQueixo' && em('04') && D4p) { Object.assign(D4p.arms, ikBaixo(-1, 266, 489)); D4p.palmas = 'e'; D4p.palmasK = 0.85; _nao = { k: 'd4', sd: -1 }; }
  if (T === 'cestoCheio' && em('04')) _cestoVazio = { k: 'd4' };
  if (T === 'cestoSorri' && em('04') && Pp) { _cestoVazio = { k: 'pedro' }; Pp.e = 'alegre'; }
  if (T === 'ouveVira' && em('12') && Pp) { _ouve = { ks: ['pedro'], desde: 0, alvo: 'jesus' }; Pp.look = 0.5; }
  if (T === 'ouveReto' && em('12') && Pp) { _ouve = { ks: ['pedro'], desde: 0, alvo: 'jesus' }; Pp.ergue = 0; Pp.cabeca = 0; }
  if (T === 'almaSem' && em('22')) _alma = { k: 'pedro', desde: 0 };
  if (T === 'almaFrente' && em('22')) { _alma = { k: 'pedro', desde: 0 }; brilha('pedro', 1); GLOWS.forEach(m => { if (m.userData.dono === 'pedro' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && em('04') && Pp) { _come = { k: 'pedro', palavra: t }; Pp.paoMao = 'd'; Object.assign(Pp.arms, ikRamo(1, 404, 560, 1)); }
  if (T === 'semMordida' && em('04') && Pp) { _come = { k: 'pedro', palavra: t - 0.3 }; Pp.paoMao = 'd'; Pp.paoMordido = false; }
  if (T === 'moedaDupla' && em('04')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('pedro', 1), 0.06)); pessoa('merc', RX + 3.5, -2.5, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('20') && t > 50.0) { chuvaTraco(t, 'jesus', 50.19, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(J[0] - 0.4, 1.0 + 0.05 * i, J[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('04') && Pp) Object.assign(Pp.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('04')) { const x = D4[0] + 0.5 * clamp((t - 8.42) / 1.35); mv('d4', x, D4[1]); _partida = { d4: proj(x, 1.0, D4[1])[0] }; }
  if (T === 'gotaDisco' && em('20') && t > 50.0) orbe(V3(J[0] - 0.8, 2.0, J[1]), 1);
  if (T === 'bocaAntiga' && em('04') && Pp) { Object.assign(Pp.arms, ikRamo(1, 400, 440, -1)); Pp.frente = 'd'; Pp.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('04') && t > 8.9) { _come = { k: 'pedro', palavra: 99 }; migalhas(t, 8.9, frente(poseCartao('pedro', 300, 425), 0.12)); }   // [107] as migalhas da boca de quem come
  if (T === 'arestaTorre' && em('01')) {}   // as TORRES da muralha voltam (TORRES_HON): a quina atrás da cabeça de quem passa
  if (T === 'paoQueixo' && em('04') && Pp) { paoOferta('pedro', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'pedro', O: PAO.m }; }
  if (T === 'gola' && em('07') && Jp && t > 15.9) { _maoPeito = { k: 'jesus', desde: 15.7 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // [110] (o ajoelhar, forçado em Pedro: ninguém se ajoelha nesta história, mas a regra continua viva)
  if (T === 'semSolas' && em('13') && Pp) { Pp.aj = 1; Pp.solas = false; }
  if (T === 'ajoelhaBaixo' && em('13') && Pp) { Pp.aj = 1; Pp.solas = true; }
  if (T === 'ajoelhaSalta' && em('13') && Pp && t > 30.0 && t < 30.4) { _ajoelha = { k: 'pedro', a: 29.9, b: 30.5 }; Pp.aj = Math.round(t * 30) % 2 ? 1 : 0; Pp.solas = true; }
  if (T === 'sentadoFrente' && em('21') && Pp) Pp.sd = 1;
  if (T === 'bordaV10' && em('04') && cards.d4.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d4.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d4', P.x - 0.32, cards.d4.m.position.z); }
  if (T === 'borda04' && em('04') && cards.d4.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d4.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d4', P.x - 0.37, cards.d4.m.position.z); }   // [regra 156 no LIMITE] d4 a ~4,6% da borda direita (limite 5%)
  if (T === 'cabeloMao' && em('03') && Jp) { Object.assign(Jp.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); Jp.concha = true; }   // as mãos junto do CABELO comprido de Jesus (regra 199)
  if (T === 'maoEncosta' && em('08') && Pp && D4p) { const P = cards.pedro.m.position; mv('d4', P.x + 0.62, P.z); Object.assign(Pp.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'arestaPorta' && em('09')) { const Q = [PORTA_C.x + 0.62, PE[1]]; mv('pedro', ...Q); closeAt(Q, t, -8, 3.3, 1.2); }   // a quina da PORTA atrás da cabeça (a câmera vai junto)
  if (T === 'jesusBravo' && em('16') && Jp) Jp.e = 'angry';
  if (T === 'jumpCut78' && em('09') && t < 20.9) { const al = [(J[0] + D4[0]) / 2 + 0.45, 1.0, (J[1] + D4[1]) / 2 + 0.1]; camAt(pos(al, -5, 8.8, 0.4), al, 38); }   // o MESMO ângulo do fim do 08, só 45 cm ao lado: Pedro anda ~12% (entre 10 e 15%: o ramo da regra 78)
  if (T === 'arcoCabeca' && em('08')) { scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5) { m.position.x += HX + 4 - GX_H; m.userData.arcoMov = true; } }); ARCOS_H[0][0] = HX + 4;
    const al = [RX + 1.5, 1.0, -0.3]; camAt(pos(al, 1, 8.2, 0.35), al, 38); }   // o portão de volta em HX + 4 (onde estava no v111 reprovado): o arco atrás de uma cabeça
  // [124] os casos novos
  if (T === 'luzDois' && em('13')) { const P = cards.pedro.m.position; mv('d3', P.x + 0.35, P.z - 0.5); }   // (L2) d3 dentro da coluna de luz de Pedro
  if (T === 'chaveSolta' && em('16')) { CHAVE.visible = true; CHAVE.position.copy(frente(rostoCartao('jesus'), 0.3)).add(V3(0.5, -0.6, 0)); CHAVE.scale.setScalar(1); CHAVE.updateMatrixWorld(true); }
  if (T === 'chaveSemSegura' && em('18') && Pp) Pp.segura = false;
  if (T === 'chaveSome' && em('19')) CHAVE.visible = false;
  if (T === 'chaveCabeca' && em('22') && visivel(CHAVE)) {   // [K3 no LIMITE] a ponta da chave a 2,5% do contorno da cabeça de Pedro (limite 3%)
    const F = rostoCartao('pedro'), Tp = topoCartao('pedro'), f = proj(F.x, F.y, F.z), tq = proj(Tp.x, Tp.y, Tp.z), fx = (f[0] + 1) / 2 * W, fy = (1 - f[1]) / 2 * H, rr = Math.hypot(fx - (tq[0] + 1) / 2 * W, fy - (1 - tq[1]) / 2 * H);
    const alvo = [fx + rr + 0.043 * W, fy], P0 = pontaChave(), d = cam.position.distanceTo(P0), nd = V3(alvo[0] / W * 2 - 1, 1 - alvo[1] / H * 2, 0.5).unproject(cam).sub(cam.position).normalize(), A = cam.position.clone().addScaledVector(nd, d);
    CHAVE.position.add(A.sub(P0)); CHAVE.updateMatrixWorld(true); }
  if (T === 'chaveDeLado' && em('19') && t > 47.3 && visivel(CHAVE)) { CHAVE.rotateY(50 * Math.PI / 180); CHAVE.updateMatrixWorld(true); }   // [K4 no LIMITE] a face a 50° (limite 45°)
  if (T === 'chavePequena' && em('17') && t >= 42.46 && visivel(CHAVE)) { CHAVE.scale.multiplyScalar(0.56); CHAVE.updateMatrixWorld(true); }   // [K5 no LIMITE] ~9% da altura na palavra (limite 10%)
  if (T === 'giroSalta' && em('18') && t > 43.95 && t < 44.6) { const g = Math.min(Math.PI, Math.max(0, Math.round(t * 30) - 1320) * 0.4); poeChave(pegaChave('pedro', -1), ANG_P_T, g, 1); }   // [G1 no LIMITE] 0,40 rad por quadro (limite 0,35)
  if (T === 'giroIncompleto' && em('18') && t > 44.5) poeChave(pegaChave('pedro', -1), ANG_P_T, Math.PI / 2, 1);
  if (T === 'pedraCabeca' && em('15')) {   // [P1 no LIMITE] o topo da rocha subido até 2,5% abaixo do topo da cabeça de Jesus (limite 3%)
    const Tj = topoCartao('jesus'), qt = proj(Tj.x, Tj.y, Tj.z); let topo = -9, Vt = null; PEDRA_G.updateMatrixWorld(true); const m = PEDRA_M, g = m.geometry.attributes.position;
    const Fj = rostoCartao('jesus'), qf = proj(Fj.x, Fj.y, Fj.z), E = poseCartao('jesus', 476, 300), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
    for (let i = 0; i < g.count; i++) { const v = V3(g.getX(i), g.getY(i), g.getZ(i)).applyMatrix4(m.matrixWorld), q = proj(v.x, v.y, v.z); if (Math.abs(q[0] - qf[0]) < r && q[1] > topo) { topo = q[1]; Vt = v; } }
    if (Vt) { const alvoY = qt[1] - 0.05, d = cam.position.distanceTo(Vt), dy = (alvoY - topo) * d * Math.tan(cam.fov * Math.PI / 360); PEDRA_G.position.y += dy; PEDRA_G.updateMatrixWorld(true); } }
  if (T === 'pedraCortada' && em('15')) { PEDRA_G.position.x -= 2.0; PEDRA_G.updateMatrixWorld(true); }
  if (T === 'pedraPequena' && em('15')) { PEDRA_M.scale.y *= 0.78; PEDRA_M.updateMatrixWorld(true); }   // [P2 no LIMITE] ~14% da altura (limite 15%)
  if (T === 'pedraSemMao' && em('15') && Jp) Object.assign(Jp.arms, SOLTO_O);
  if (T === 'naoSemPalma' && em('20') && Jp && t > 51.3) Jp.palmas = null;
  if (T === 'naoPsiu' && em('20') && Jp && t > 51.3) Object.assign(Jp.arms, ikRamo(1, 330, 452, 1));   // [N1 no LIMITE] a mão em v 452 (limite 455)
  // [revisão v125] os casos novos
  if (T === 'cotoveloDentro' && em('21') && Pp) Object.assign(Pp.arms, ikRamo(-1, 175, 687, 1));   // [C1 no LIMITE] o braço da chave com o cotovelo 23 px para DENTRO (limite 20)
  if (T === 'peitoBaixo22' && em('22') && Pp && t > 56.05) Object.assign(Pp.arms, ikBaixo(-1, 272, 495));   // [_maoPeito do 22 no LIMITE] a mão em v 495: 0,64 do cinto ao queixo (limite 2/3)
  if (T === 'ameiaRente' && em('22')) {   // [M1 no LIMITE] a câmera SOBE (mesma direção) até a linha das ameias (y 4,75) ficar a 2,5% da altura ABAIXO do topo da cabeça de Pedro (limite 3%)
    const z = MURO_H[1] + MURO_H[4] / 2 + 0.15, x0 = MURO_H[0] - MURO_H[2] / 2, x1 = MURO_H[0] + MURO_H[2] / 2, y0 = cam.position.y;
    const gap = () => { cam.updateMatrixWorld(true); const T = topoCartao('pedro'), F = rostoCartao('pedro'), E = poseCartao('pedro', 476, 300), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
      let hi = -9; for (let x = x0; x <= x1; x += 0.2) { const q = proj(x, 4.75, z); if (Math.abs(q[0] - qf[0]) < r) hi = Math.max(hi, (q[1] - qt[1]) / 2); } return hi; };
    let a = 0, b = 3.0; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; cam.position.y = y0 + m; if (gap() < -0.025) a = m; else b = m; } cam.position.y = y0 + a; cam.updateMatrixWorld(true); }
  if (T === 'serioSorri' && em('11') && Jp) Jp.e = 'alegre';
  if (T === 'medo' && em('04') && Pp) Pp.e = 'medo';
}
