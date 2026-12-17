// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/119-cananeia-mt15/partes/testes.sh): os gerais herdados de 107/106/105/103, os de 107 (adaptados
//   a estes planos, alguns com o estado forçado: a regra continua viva mesmo sem fonte, moeda ou cesto nesta história) e os novos [110]
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Jp = _pose.jesus, Cp = _pose.cana, D1p = _pose.d1, D4p = _pose.d4;
  // (gerais, herdados de 107/105/101/099/095)
  if (T === 'cortado' && em('11')) { cards.jesus.m.position.x -= 1.4; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('04')) _foco = [];
  if (T === 'antebracoX' && em('11') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('11') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('11') && Jp && t > 25.74) { const Pp = Jp.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }   // [revisão v111 2] o braço DIREITO (o da palma, dobrado)
  if (T === 'piscaChave' && em('11') && Jp && Math.abs(t - 26.00) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('11')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('22')) { hemi.intensity *= 1 + 4 * ease(t, 54.3, 54.6); key.intensity *= 1 + 4 * ease(t, 54.3, 54.6); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('13')) camAt([K[0], 0.55, K[1] + 1.6], [K[0], 0.35, K[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('11') && Jp) Jp.palmas = 'e';
  if (T === 'fatia' && em('09') && cards.d4.m.visible) { _foco = _foco.filter(k => k !== 'd4'); _grupo = null; cards.d4.m.position.x += 0.75; cards.d4.m.updateMatrixWorld(); }   // d4 fora do _foco, fatiado pela borda direita
  if (T === 'maosDadas' && em('09')) { const a = _maos.d1, b = _maos.d4; if (a && b) { b[1] = V3(a[0].x, a[0].y, a[0].z); b[1].x -= 0.03; } }
  if (T === 'maoCabeca' && em('09') && D1p) { const P = cards.jesus.m.position; mv('d1', P.x - 0.7, P.z); Object.assign(D1p.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('11') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('08')) cards.d4.m.visible = false;
  if (T === 'ceuFaixa' && em('04')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('11') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('11')) _alt = 0;
  if (T === 'figRosto' && em('09') && cards.d4.m.visible) { _foco = _foco.filter(k => k !== 'd4'); _grupo = null; const P = cards.d1.m.position; mv('d4', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('13') && t < 30.5) { const al = [(K[0] + J[0]) / 2 - 0.01, 0.68, (K[1] + J[1]) / 2]; camAt(pos(al, 23, 3.75, 3.45), al, 40, false); }   // [119] a câmera do FIM do 12 (o antigo 14 saiu: o corte de cana com cana agora é 12 → 13)
  if (T === 'maoCai' && em('12') && Cp && t > 29.9) { Object.assign(Cp.arms, ikRamo(-1, 160, 470, -1)); Cp.ora = false; }   // [119] a mão esquerda ERGUIDA no fim do 12 (no 13 ela está nas mãos postas)
  if (T === 'poseSalta' && em('13') && Cp && t < 30.4) { Object.assign(Cp.arms, ikRamo(-1, 200, 620, -1)); Cp.ora = false; Cp.concha = null; }   // [119 · regra 81 no LIMITE] o corte agora é 12 → 13 (mãos postas nos dois): a mão esquerda salta ~97 px (limite 80)
  if (T === 'surge' && em('09') && t < 20.47 && cards.d4.m.visible) cards.d4.m.visible = false;
  if (T === 'citadoEscondido' && em('04')) { const F = rostoCartao('jesus'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('09') && D1p && D4p) { const P = cards.d1.m.position; mv('d4', P.x + 0.45, P.z - 0.15); Object.assign(D4p.arms, ikRamo(-1, 165, 560, -1)); }   // [revisão v111 2] do lado DIREITO do d1 (o 09 novo): a mão esquerda do d4 no cotovelo dele
  if (T === 'peitoBaixo' && em('07') && Jp && t > 13.99) { _maoPeito = { k: 'jesus', desde: 13.34 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('09') && cards.d4.m.visible) { const F = frente(rostoCartao('d4'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('09') && cards.d4.m.visible) cards.d4.m.material.opacity = 0.5;
  if (T === 'tinge' && em('21') && cards.cana.m.visible) cards.cana.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 51.2, 51.9)));
  if (T === 'tingeCorte' && em('03') && cards.cana.m.visible) cards.cana.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('11') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('09') && cards.d4.m.visible) { const P = cards.d1.m.position; mv('d4', P.x - 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('09') && cards.d4.m.visible) { const P = cards.d1.m.position; mv('d4', P.x + 0.05, P.z - 0.6); }
  if (T === 'objCortado' && em('17')) { CAO.G.position.x += 0.55; CAO.G.updateMatrixWorld(true); }
  if (T === 'olhar' && em('18') && Jp) { Jp.look = 0; Jp.cabeca = 0; }
  if (T === 'sentado' && em('04') && Jp) Jp.sd = 1;
  if (T === 'figuraLuz' && em('11') && Jp) Jp.luz = true;
  if (T === 'letra' && em('11') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('11') && Jp && t > 25.91) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado num plano desta história: a regra continua viva)
  if (T === 'gotaAntes' && em('19') && Jp && t > 46.09) { chuvaTraco(t, 'jesus', 46.28, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'darSalta' && em('19') && t > 46.09 && t < 46.37) { MOEDA_LEAD.position.copy(frente(maoW('jesus', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('jesus', -1), 0.06), palavra: 46.37, desde: 46.00, dono: null, recebe: 'jesus' }; }
  if (T === 'receberSemConcha' && em('19') && Jp && t > 46.09 && t < 46.55) { MOEDA_LEAD.position.copy(frente(maoW('jesus', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('jesus', -1), 0.06), palavra: 46.37, desde: 46.00, dono: null, recebe: 'jesus' }; Jp.concha = null; }
  if (T === 'luzAntes' && em('06')) contraluz('cana', 1);
  if (T === 'bebeVinho' && em('09') && D1p) { D1p.calice = 'd'; D1p.frente = 'd'; }
  if (T === 'rubor' && em('09') && D1p) D1p.rubor = 1;
  if (T === 'caliceAlto' && em('09') && D1p) { D1p.calice = 'd'; Object.assign(D1p.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('09')) _fonte = true;
  if (T === 'jatoLonge' && em('09') && D1p) { _fonte = true; _beber = { k: 'd1', desde: 99 }; jatoAte(frente(maoW('d1', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('09') && D1p) { _fonte = true; _beber = { k: 'd1', desde: 99 }; jatoAte(frente(maoW('d1', 1), 0.05), t, false); D1p.concha = null; }
  if (T === 'bebeLonge' && em('09') && D1p) { _beber = { k: 'd1', desde: 0 }; POCA_MAO.visible = true; D1p.concha = 'd'; }
  if (T === 'bebeSeco' && em('09') && D1p) { _beber = { k: 'd1', desde: 0 }; POCA_MAO.visible = false; D1p.concha = 'd'; }
  if (T === 'bebeFecha' && em('09') && D1p) { _beber = { k: 'd1', desde: 0 }; POCA_MAO.visible = true; D1p.concha = null; }
  if (T === 'gotaRosto' && em('09') && D1p) _gotasMao = [rostoCartao('d1')];
  if (T === 'vendMoeda' && em('09') && D1p && D4p) { _semPreco = { dono: 'd1', vend: 'd4', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = 'e'; D4p.moedas = 'e'; }
  if (T === 'moedaSome' && em('09') && D1p && D4p) { _semPreco = { dono: 'd1', vend: 'd4', desde: 0, ate: 99 }; D1p.moedas = null; D4p.palmas = 'e'; }
  if (T === 'semRecusa' && em('09') && D1p && D4p) { _semPreco = { dono: 'd1', vend: 'd4', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = null; }
  if (T === 'naoQueixo' && em('09') && D4p) { Object.assign(D4p.arms, ikBaixo(-1, 266, 489)); D4p.palmas = 'e'; D4p.palmasK = 0.85; _nao = { k: 'd4', sd: -1 }; }
  if (T === 'cestoCheio' && em('09')) _cestoVazio = { k: 'd4' };
  if (T === 'cestoSorri' && em('09') && D1p) { _cestoVazio = { k: 'd1' }; D1p.e = 'alegre'; }
  if (T === 'ouveVira' && em('18') && Cp) { _ouve = { ks: ['cana'], desde: 0, alvo: 'jesus' }; Cp.look = -0.5; }
  if (T === 'ouveReto' && em('18') && Cp) { _ouve = { ks: ['cana'], desde: 0, alvo: 'jesus' }; Cp.ergue = 0; Cp.cabeca = 0; }
  if (T === 'almaSem' && em('21')) _alma = { k: 'cana', desde: 0 };
  if (T === 'almaFrente' && em('21')) { _alma = { k: 'cana', desde: 0 }; brilha('cana', 1); GLOWS.forEach(m => { if (m.userData.dono === 'cana' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && em('09') && D1p) { _come = { k: 'd1', palavra: t }; D1p.paoMao = 'd'; Object.assign(D1p.arms, ikRamo(1, 404, 560, 1)); }
  if (T === 'semMordida' && em('09') && D1p) { _come = { k: 'd1', palavra: t - 0.3 }; D1p.paoMao = 'd'; D1p.paoMordido = false; }
  if (T === 'moedaDupla' && em('09')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('d1', 1), 0.06)); pessoa('merc', RX + 3.5, -2.5, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('19') && t > 46.09) { chuvaTraco(t, 'jesus', 46.28, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(J[0] - 0.4, 1.0 + 0.05 * i, J[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('09') && D1p) Object.assign(D1p.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('05')) { const x = RX - 1.05 - 0.5 * (1 - clamp((t - 8.32) / 1.35)); mv('cana', x, 0.45); _partida = { cana: proj(x, 1.0, 0.45)[0] }; }
  if (T === 'gotaDisco' && em('19') && t > 46.09) orbe(V3(J[0] - 0.8, 2.0, J[1]), 1);
  if (T === 'bocaAntiga' && em('09') && D1p) { Object.assign(D1p.arms, ikRamo(1, 400, 440, -1)); D1p.frente = 'd'; D1p.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('09') && t > 20.15) { _come = { k: 'd1', palavra: 99 }; migalhas(t, 20.15, frente(poseCartao('d1', 300, 425), 0.12)); }   // [107] as migalhas da boca de quem come
  if (T === 'arestaTorre' && em('04')) {}   // as TORRES da muralha voltam (TORRES_HON): a quina atrás da cabeça de quem passa
  if (T === 'caoBorda' && em('17')) { CAO.G.position.add(camR().multiplyScalar(0.36)); CAO.G.updateMatrixWorld(true); }
  if (T === 'paoQueixo' && em('09') && D1p) { paoOferta('d1', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'd1', O: PAO.m }; }
  if (T === 'gola' && em('07') && Jp && t > 13.99) { _maoPeito = { k: 'jesus', desde: 13.34 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  if (T === 'filaReta' && em('20')) {}   // (as contas da cura em fila reta: o contasCura lê o TESTE)
  // [110] os casos novos
  if (T === 'semSolas' && em('13') && Cp) Cp.solas = false;
  if (T === 'ajoelhaBaixo' && em('13')) camAt([K[0] + 0.5, 1.6, K[1] + 3.0], [K[0], 0.75, K[1]], 34, false);
  if (T === 'ajoelhaSalta' && em('12') && Cp && t > 29.39 && t < 29.93) Cp.aj = Math.round(t * 30) % 2 ? 1 : 0;
  if (T === 'sentadoFrente' && em('21') && Cp) Cp.sd = 1;
  if (T === 'bordaV10' && em('09') && cards.d4.m.visible) { const q = V3(0.92 * -1, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d4.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d4', P.x + 0.32, cards.d4.m.position.z); }
  if (T === 'cabeloMao' && em('06') && Cp) { Object.assign(Cp.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); Cp.concha = true; }   // o PERGUNTA_A de Jesus nela: as mãos junto do VÉU/cabelo comprido (regra 199)
  if (T === 'maoEncosta' && em('09') && D1p && D4p) { const P = cards.d1.m.position; mv('d4', P.x - 0.62, P.z); Object.assign(D1p.arms, ikRamo(-1, 60, 560, -1)); }
  if (T === 'arestaPorta' && em('01')) { const Q = [PORTA_C.x + 0.62, CP[1]]; mv('cana', ...Q); closeAt(Q, t, -8, 3.3, 1.2); }   // a quina da PORTA atrás da cabeça (a câmera vai junto)
  if (T === 'semMoldura' && em('17')) MOLDURA.visible = false;
  if (T === 'caoFrente' && em('17')) { CAO.G.rotation.y = -Math.PI / 2; CAO.G.updateMatrixWorld(true); }
  if (T === 'clamorSorri' && em('06') && Cp) Cp.e = 'alegre';
  if (T === 'clamorErgue' && em('06') && Cp) Object.assign(Cp.arms, ikRamo(1, 420, 300, 1));
  if (T === 'silencioFala' && em('07') && Jp) Jp.e = 'falaCalmo';
  if (T === 'empurra' && em('09') && D1p && t > 20.47) D1p.palmas = 'e';
  if (T === 'jesusBravo' && em('15') && Jp) Jp.e = 'angry';
  if (T === 'feSemSorriso' && em('19') && Jp && t > 45.72) Jp.e = 'serenoN';
  if (T === 'curaSemSorriso' && em('20') && _cama && t > 50.15) _cama.p = { ..._cama.p, e: 'sad' };
  if (T === 'curaSemBrilho' && em('20') && t > 50.15) { POOLS.q.forEach(m => m.visible = false); _brilhoCama = false; }
  if (T === 'filhaAssusta' && em('02') && _cama) _cama.p = { ..._cama.p, e: 'tired' };
  if (T === 'luzForaCura' && em('21')) luzCura(1);
  if (T === 'migalhaNasce' && em('16') && t > 37.24) migalhas(t, 37.24, frente(poseCartao('cana', 300, 425), 0.12));   // migalhas que nascem na boca de alguém (sem mesa)
  if (T === 'migalhaRosto' && em('16') && t > 37.24) { const m = MIGALHAS[0], F = frente(rostoCartao('cana'), 0.1); m.visible = true; m.position.copy(F); m.userData.o = V3(MESA_Q.x, MESA_QH + 0.025, MESA_Q.z); m.userData.mesa = true; m.updateMatrixWorld(); }
  if (T === 'migalhaSobe' && em('17') && t > 40.22) { const m = MIGALHAS[0]; if (m.visible) { m.position.y = 0.4 + 0.2 * (Math.round(t * 30) % 2); m.updateMatrixWorld(); } }
  if (T === 'migalhaCao' && em('17') && _cao && t > 40.57 && t < 40.92) { const m = MIGALHAS[9]; m.visible = true; m.position.copy(_cao.boca).add(V3(0.015, 0.01, 0)); m.userData.o = V3(MESA_Q.x, MESA_QH + 0.025, MESA_Q.z + 0.33); m.userData.mesa = true; m.updateMatrixWorld(); }   // uma migalha no AR junto do focinho (lê como cuspir)
  if (T === 'migalhaComer' && em('17')) _come = { k: 'cana', palavra: 99 };   // [107] o plano de COMER (_come) com migalhas à vista
  // [revisão v111] os casos da 1ª revisão
  if (T === 'jumpCut78' && em('09') && t < 19.96) { const al = [RX + 2.0, 1.0, -0.4]; camAt(pos(al, 1, 6.5, 0.3), al, 38); }   // a câmera REPROVADA do 09 (o mesmo ângulo do 08: d1 anda 10–12%)
  if (T === 'borda04' && em('04') && t < 7.25) { const al = [RX - 0.68, 0.95, 0.05]; camAt(pos(al, 0, 8.4, 0.45), al, 35, false); mv('d1', RX - 0.75 + 0.88 * (t - 7.13) - 0.95, J[1] - 0.12); }   // [119 · regra 156 no LIMITE] a 1ª versão do 04 (o d1 a 4,6% da borda, limite 5%) PRECISA falhar
  if (T === 'arcoCabeca' && em('09')) { scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5) { m.position.x += HX + 4 - GX_H; m.userData.arcoMov = true; } }); ARCOS_H[0][0] = HX + 4;
    const al = [RX + 1.5, 1.0, -0.3]; camAt(pos(al, 1, 8.2, 0.35), al, 38); }   // o portão de volta em HX + 4 (onde estava no v111 reprovado) e a câmera de então: o arco atrás da cabeça de Jesus
}
