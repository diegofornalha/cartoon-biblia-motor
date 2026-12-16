// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/107-isaias55/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const I = _pose.isaias;
  // (gerais, herdados de 105/101/099/095)
  if (T === 'cortado' && em('15')) { cards.isaias.m.position.x -= 1.4; cards.isaias.m.updateMatrixWorld(); }
  if (T === 'citado' && em('04')) _foco = [];
  if (T === 'antebracoX' && em('08') && I) Object.assign(I.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('08') && I) Object.assign(I.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('08') && I && t > 17.2) { const Pp = I.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('15') && I && Math.abs(t - 35.5) < 0.05) I.blink = true;
  if (T === 'fala' && em('15')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('21')) { hemi.intensity *= 1 + 4 * ease(t, 50.0, 50.3); key.intensity *= 1 + 4 * ease(t, 50.0, 50.3); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('19')) camAt([IS[0] - 1.45, 0.6, IS[1] + 2.2], [IS[0] - 1.45, 0.45, IS[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('15') && I) I.palmas = 'd';
  if (T === 'fatia' && em('22') && cards.d3.m.visible) { _foco = _foco.filter(k => k !== 'd3'); cards.d3.m.position.x -= 0.6; cards.d3.m.updateMatrixWorld(); }   // [107] d3 fora do _foco e cortado pela borda esquerda
  if (T === 'maosDadas' && em('22')) { const a = _maos.a1, b = _maos.d3; if (a && b) { a[1] = V3(a[1].x, 1.0, a[1].z); b[0] = a[1].clone().add(V3(0.03, 0, 0)); } }
  if (T === 'maoCabeca' && em('22') && _pose.d3) { const P = cards.d3.m.position; mv('a1', P.x + 0.7, P.z); Object.assign(_pose.d3.arms, ikRamo(1, 610, 330, 1)); }   // [107] a1 trazida para perto e a mão de d3 na cabeça dela   // [107] a mão direita de d3 na cabeça de a1
  if (T === 'bracoT' && em('08') && I) Object.assign(I.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('21')) cards.d3.m.visible = false;   // [107] "vocês" com uma pessoa só
  if (T === 'ceuFaixa' && em('01')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('15') && I) { Object.assign(I.arms, ikRamo(1, 340, 470, 1)); I.palmas = 'd'; I.palmasK = 1; }
  if (T === 'altZero' && em('15')) _alt = 0;
  if (T === 'figRosto' && em('21') && cards.d3.m.visible) { _foco = _foco.filter(k => k !== 'd3'); const P = cards.a1.m.position; mv('d3', P.x + 0.05, P.z - 0.4); }   // [107 · regra 193] d3 como figurante, com o rosto atrás de a1
  if (T === 'jumpCut' && em('14')) closeAt([MC.x - 1.9, -1.0], t, 10, 4.15, 1.2, 34, 0.05);   // [revisão v108] a câmera do FIM do 13 (agora a 4,15 m)
  if (T === 'maoCai' && em('13') && _pose.d5 && t > 30.75) Object.assign(_pose.d5.arms, ikRamo(-1, 200, 500, -1));   // [107] a mão esquerda ERGUIDA no fim do 13 (no 14 ela está solta, embaixo)
  if (T === 'poseSalta' && em('14') && _pose.d5 && t < 31.0) Object.assign(_pose.d5.arms, ikRamo(-1, 80, 640, -1));
  if (T === 'surge' && em('21') && t < 50.0 && cards.d3.m.visible) cards.d3.m.visible = false;
  if (T === 'citadoEscondido' && em('04')) { const F = rostoCartao('isaias'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d1', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('22') && _pose.a1 && _pose.d3) { const P = cards.d3.m.position; mv('a1', P.x - 0.5, P.z - 0.15); Object.assign(_pose.a1.arms, ikRamo(1, 430, 560, 1)); }
  if (T === 'peitoBaixo' && em('18') && I && t > 43.5) Object.assign(I.arms, ikRamo(-1, 262, 520, -1));
  if (T === 'rostoFig' && em('21') && cards.d3.m.visible) { const F = frente(rostoCartao('d3'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('21') && cards.d3.m.visible) cards.d3.m.material.opacity = 0.5;
  if (T === 'tinge' && em('20') && cards.a1.m.visible) cards.a1.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 47.6, 48.3)));
  if (T === 'tingeCorte' && em('14') && cards.d5.m.visible) cards.d5.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('08') && I) Object.assign(I.arms, ikRamo(1, 440, 360, ramoDe(I.arms, 1)));
  if (T === 'cabeca12' && em('21') && cards.d3.m.visible) { const P = cards.a1.m.position; mv('d3', P.x - 0.34, P.z - 0.05); }   // [107 · regra 195] a cabeça de d3 encostada na de a1
  if (T === 'rostoTodos' && em('21') && cards.d3.m.visible) { const P = cards.a1.m.position; mv('d3', P.x + 0.05, P.z - 0.6); }
  if (T === 'objCortado' && em('10')) { TIG_LEITE.position.x -= 3.0; TIG_LEITE.updateMatrixWorld(true); }
  if (T === 'olhar' && em('10') && _pose.vend) { _pose.vend.look = 0; _pose.vend.cabeca = 0; }
  if (T === 'sentado' && em('04') && I) I.sd = 1;
  if (T === 'figuraLuz' && em('15') && I) I.luz = true;
  if (T === 'letra' && em('15') && I) I.decreto = true;
  if (T === 'maoMeio' && em('15') && I && t > 35.4) Object.assign(I.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  if (T === 'gotaAntes' && em('21') && _pose.a1 && t > 50.7) _pose.a1.concha = null;
  if (T === 'darSalta' && em('03') && t > 5.75 && t < 5.95 && Math.round(t * 30) % 2) { MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); }
  if (T === 'receberSemConcha' && em('03') && _pose.merc && t > 5.7) _pose.merc.concha = null;
  // [107] as regras próprias
  if (T === 'luzAntes' && em('06')) contraluz('d3', 1);
  if (T === 'bebeVinho' && em('10') && _pose.vend) _pose.vend.frente = 'd';
  if (T === 'rubor' && em('10') && _pose.vend) _pose.vend.rubor = 1;
  if (T === 'caliceAlto' && em('10') && _pose.vend && t > 21.5) Object.assign(_pose.vend.arms, ikRamo(1, 470, 380, 1));
  if (T === 'semJato' && em('06')) JATO.visible = false;
  if (T === 'jatoLonge' && em('07') && _jato && !_jato.naPia) _jato.P = _jato.P.clone().add(V3(0.3, 0, 0));
  if (T === 'jatoSemConcha' && em('07') && _pose.d3 && _jato && !_jato.naPia) _pose.d3.concha = null;
  if (T === 'bebeLonge' && em('07') && _pose.d3 && t > 15.7) Object.assign(_pose.d3.arms, ikRamo(1, 420, 560, 1));
  if (T === 'bebeSeco' && em('07') && t > 15.7) POCA_MAO.visible = false;
  if (T === 'gotaRosto' && em('07') && _gotasMao.length) { const F = rostoCartao('d3'); _gotasMao[0] = F.clone(); }
  if (T === 'vendMoeda' && em('09') && _pose.vend && t > 20.0) _pose.vend.moedas = 'e';
  if (T === 'moedaSome' && em('09') && _pose.homem && t > 20.0) _pose.homem.moedas = null;
  if (T === 'semRecusa' && em('09') && _pose.vend && t > 20.0) { _pose.vend.palmas = null; _nao = null; }
  if (T === 'naoQueixo' && em('09') && _pose.vend && _nao) { Object.assign(_pose.vend.arms, ikBaixo(-1, 266, 489)); _pose.vend.palmasK = 0.85; }
  if (T === 'cestoCheio' && em('13')) CESTO_E.key = 'c';
  if (T === 'cestoSorri' && em('13') && _pose.d5 && t > 29.5) _pose.d5.e = 'alegre';
  if (T === 'ouveVira' && em('19') && _pose.a1 && t > 45.0) _pose.a1.look = -0.5;
  if (T === 'ouveReto' && em('19') && _pose.a1 && t > 45.0) { _pose.a1.ergue = 0; _pose.a1.cabeca = 0; }
  if (T === 'almaSem' && em('20') && t > 48.3) { GLOWS.forEach(m => { if (m.userData.dono === 'a1') m.visible = false; }); }
  if (T === 'almaFrente' && em('20') && t > 48.3) { GLOWS.forEach(m => { if (m.userData.dono === 'a1' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && em('16') && _pose.d3 && Math.abs(t - 36.96) < 0.1) Object.assign(_pose.d3.arms, ikRamo(1, 404, 560, 1));
  if (T === 'moedaDupla' && em('03') && _pose.merc && t > 5.75 && t < 6.15) _pose.merc.moedas = 'e';
  if (T === 'gotasReta' && em('21')) _tracos.forEach((m, i) => { m.position.set(IS[0] - 2.2, 1.0 + 0.05 * i, IS[1]); m.updateMatrixWorld(); });   // [revisão v108] os traços em fila reta
  if (T === 'barbaPerto' && em('22') && _pose.d3) Object.assign(_pose.d3.arms, ikBaixo(-1, 262, 478));   // [regra 199] o punho logo abaixo da barba curta de d3 (a mão no peito 'antiga' que reprovou v105–v107)
  if (T === 'partidaCurta' && em('02')) { const x = HM[0] - 0.5 * (1 - clamp((t - 2.50) / 1.6)); mv('homem', x, HM[1]); _partida = { homem: proj(x, 1.0, HM[1])[0] }; }   // [regra 38] a corrida encurtada para 0,5 m
  // [revisão v108] os casos novos
  if (T === 'dbg' && _pose.d3) { const b = bracoPos(_pose.d3.arms, 1); window.__p = JSON.stringify({ cena: _cena, arms: _pose.d3.arms, mao: b.mao.map(Math.round), cot: b.cot.map(Math.round), q: _pose.d3.queixo, f: _pose.d3.frente }); }
  if (T === 'gotaDisco' && em('21') && t > 51.0) orbe(V3(IS[0] - 1.5, 2.0, IS[1]), 1);   // a gota redonda dourada com contorno (a "moeda")
  if (T === 'bocaAntiga' && em('16') && _pose.d3 && Math.abs(t - 36.96) < 0.15) { Object.assign(_pose.d3.arms, ikRamo(1, 400, 440, -1)); _pose.d3.frente = 'd'; }   // o BOCA_UV antigo: o pão no ombro, junto da barba
  if (T === 'bebeFecha' && em('07') && _pose.d3 && t > 15.7) _pose.d3.concha = null;   // a mão FECHADA com a água (o "copo")
  if (T === 'migalhaBoca' && em('16') && t > 36.96) migalhas(t, 36.96, frente(poseCartao('d3', 300, 425), 0.12));   // [2ª revisão v108] as migalhas antigas, da boca pelo peito
  if (T === 'semMordida' && em('16') && _pose.d3 && t > 37.1) _pose.d3.paoMordido = false;
  if (T === 'arestaTorre' && em('21')) camMove(t, 49.50, 52.70, pos([IS[0] - 1.05, 1.05, IS[1] - 0.2], 0, 7.9, 0.9), pos([IS[0] - 1.05, 1.05, IS[1] - 0.2], 0, 7.6, 0.85), [IS[0] - 1.05, 1.05, IS[1] - 0.2], [IS[0] - 1.05, 1.05, IS[1] - 0.2], 40);   // [2ª revisão v108] a câmera ANTIGA do 21: a quina da torre no topo da cabeça de d3
  if (T === 'cestoBorda' && em('14')) { CESTO_E.m.position.add(camR().multiplyScalar(0.3)); CESTO_E.m.updateMatrixWorld(); }   // o cesto empurrado para a borda direita
  if (T === 'paoQueixo' && em('17')) { PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); }   // o pão encostado no queixo
  if (T === 'gola' && em('18') && I && t > 43.5) Object.assign(I.arms, ikBaixo(-1, 285, 457));
}
