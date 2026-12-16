// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const J = _pose.jesus;
  // (gerais, herdados de 099/101)
  if (T === 'cortado' && em('05')) { cards.homem.m.position.x -= 1.6; cards.homem.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('32') && J) Object.assign(J.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('32') && J) Object.assign(J.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('03') && J && t > 7.0) { const Pp = J.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('03') && J && Math.abs(t - 7.4) < 0.05) J.blink = true;
  if (T === 'fala' && em('10')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('21')) { hemi.intensity *= 1 + 4 * ease(t, 40.5, 40.8); key.intensity *= 1 + 4 * ease(t, 40.5, 40.8); }
  if (T === 'brilhoCorte' && em('04')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('32')) camAt([JI[0], 0.6, JI[1] + 2.2], [JI[0], 0.45, JI[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('10') && J) J.palmas = 'd';
  if (T === 'fatia' && em('01') && cards.d3.m.visible) { cards.d3.m.position.x -= 0.8; cards.d3.m.updateMatrixWorld(); }
  if (T === 'maosDadas' && em('02')) { const a = _maos.d2, b = _maos.d1; if (a && b) { a[1] = V3(a[1].x, 1.0, a[1].z); b[0] = a[1].clone().add(V3(0.03, 0, 0)); } }
  if (T === 'maoCabeca' && em('02') && _pose.d2) Object.assign(_pose.d2.arms, ikRamo(1, 600, 330, 1));
  if (T === 'bracoT' && em('32') && J) Object.assign(J.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('01')) cards.d3.m.visible = false;
  if (T === 'ceuFaixa' && em('05')) { skyMat.uniforms.top.value.set('#8a8a8e'); skyMat.uniforms.hor.value.set('#9a9a9c'); }
  if (T === 'altZero' && em('05')) _alt = 0;
  if (T === 'figRosto' && em('01') && cards.d1.m.visible) { const P = cards.jesus.m.position; mv('d1', P.x + 0.05, P.z - 0.35); }
  if (T === 'jumpCut' && em('25')) closeAt(JI, 48.54, -8, 2.95, 1.3, 34, 0.05);
  if (T === 'poseSalta' && em('26') && J && t < 51.1) Object.assign(J.arms, ikRamo(-1, 80, 640, -1));
  if (T === 'surge' && em('01') && t < 1.5 && cards.d2.m.visible) cards.d2.m.visible = false;
  if (T === 'citadoEscondido' && em('03')) { const F = rostoCartao('jesus'), C = cam.position, d = F.clone().sub(C).normalize(), Q = C.clone().addScaledVector(d, C.distanceTo(F) - 0.8); pessoa('d1', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'rostoFig' && em('02') && cards.d3.m.visible) { const F = frente(rostoCartao('d3'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'brilhoFrente' && em('31') && t > 67.2) { for (const g of GLOWS) if (g.visible && g.userData.dono === 'd1') g.position.copy(frente(poseCartao('d1', 300, 560), 0.2)); }
  if (T === 'translucido' && em('02') && cards.d2.m.visible) cards.d2.m.material.opacity = 0.5;
  if (T === 'tinge' && em('31') && t > 66.8 && cards.d1.m.visible) cards.d1.m.material.color.set(mixc('#ffffff', '#ffe8a0', ease(t, 66.8, 67.4)));
  if (T === 'tingeCorte' && em('26') && cards.jesus.m.visible) cards.jesus.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('32') && J && t > 70.8) Object.assign(J.arms, ikRamo(1, 440, 360, ramoDe(J.arms, 1)));
  if (T === 'cabecas' && em('01') && cards.d2.m.visible) { const P = cards.d1.m.position; mv('d2', P.x - 0.22, P.z - 0.9); }
  if (T === 'rostoTodos' && em('08')) { const P = cards.homem.m.position; mv('comprador', P.x + 0.05, P.z - 0.6); }
  if (T === 'darSalta' && em('08') && t > 16.3 && t < 16.6 && Math.round(t * 30) % 2) { BOLSA.m.position.x += 0.3; BOLSA.m.updateMatrixWorld(); }
  if (T === 'darNaoChega' && em('09') && _dar) _dar.destino = _dar.destino.clone().add(V3(0, 0.5, 0));
  if (T === 'semConcha' && em('15') && _pose.negociante && t > 30.3) _pose.negociante.concha = null;
  // [099] herdadas: fogo longe e pequeno, anjo sem orelhas, parábola só na moldura
  if (T === 'fogoPerto' && em('23')) { pessoa('p1', FOGO.position.x - 3, FOGO.position.z + 2, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'fogoGrande' && em('23')) { FOGO.scale.setScalar(9); FOGO.updateMatrixWorld(true); }
  if (T === 'anjoOrelha' && em('22') && _pose.anjo1) _pose.anjo1.semOrelhas = false;
  if (T === 'semMoldura' && em('09')) MOLDURA.visible = false;
  if (T === 'jesusMoldura' && em('03')) MOLDURA.visible = true;
  // [104] as regras próprias
  if (T === 'sentado' && em('29') && _pose.pai) _pose.pai.sd = 1;
  if (T === 'luzDivina' && em('02')) glowT('p', KX, 2.0, -1.0, 1.0, 0.6, 3.0);
  if (T === 'figuraLuz' && em('29') && _pose.pai) _pose.pai.luz = true;
  if (T === 'discMoldura' && em('27')) MOLDURA.visible = true;
  if (T === 'objForaMoldura' && em('12')) MOLDURA.visible = false;
  if (T === 'raiva' && em('11') && _pose.negociante) _pose.negociante.e = 'angry';
  if (T === 'letra' && em('30') && _pose.pai) _pose.pai.decreto = true;
  if (T === 'sangue' && em('18')) { const F = PULO.find(f => f.visible); if (F) F.children[0].material.color.set('#8a1010'); }
  if (T === 'ruimNoCesto' && em('20')) CESTO_B.userData.peixes[0].userData.ruim = true;
  if (T === 'ruimNaAreia' && em('20') && _devolve) _devolve.W0 = V3(PEDRA_M.x + 2.3, 0, 0.5);
  if (T === 'ruimFica' && em('20') && t > 39.4) PX_RUIM.visible = true;
  if (T === 'fogoGente' && em('23')) pessoa('p2', FOGO.position.x - 25, FOGO.position.z + 1, { e: 'serenoN', ...SOLTO_O }, '#ffffff');
  if (T === 'tesouroPequeno' && em('04')) { TESOURO.scale.setScalar(0.15); TESOURO.updateMatrixWorld(true); }
  if (T === 'perolaPequena' && em('12')) { PEROLA.scale.setScalar(0.3); PEROLA.updateMatrixWorld(true); }
  if (T === 'tesouroCortado' && em('04')) { TESOURO.position.x += 1.2; TESOURO.updateMatrixWorld(true); }
  if (T === 'perolaSolta' && em('15') && t > 30.7) { PEROLA.position.y += 0.4; PEROLA.updateMatrixWorld(true); }
  if (T === 'bolsaLonge' && em('08')) { const s = _segura.find(q => q.nome === 'bolsa'); if (s) s.P = s.P.clone().add(V3(3, 0, 0)); }
  if (T === 'luzAtrasada' && em('31')) { for (const g of GLOWS) if (g.visible && g.userData.dono === 'd2') g.position.x += 3; }
  if (T === 'maoMeio' && em('29') && _pose.pai && t > 55.5) Object.assign(_pose.pai.arms, ikFora(-1, 160, 560), ikFora(1, 440, 560));
  if (T === 'exprCorte' && em('25') && J && t < 48.75) J.e = 'alegre';
  if (T === 'exprCorte2' && em('02') && _pose.d1 && t < 3.6) _pose.d1.e = 'sad';
  // [revisão v105] as regras novas (W13–W18)
  if (T === 'palmaBarba' && em('32') && J && t > 69.7) { Object.assign(J.arms, ikRamo(-1, 262, 470, 1)); }
  if (T === 'coisaSalta' && em('30') && t > 60.4 && t < 60.5) { VELHO.position.x += 0.3; VELHO.updateMatrixWorld(true); }
  if (T === 'coisaForaMao' && em('30') && t > 60.9 && t < 61.2) { NOVO.position.y += 0.3; NOVO.updateMatrixWorld(true); }
  if (T === 'tampaSemMao' && em('06') && _maosTampa && _maosTampa.E) _maosTampa.E = { ..._maosTampa.E, maos: _maosTampa.E.maos.map(([x, y]) => [x, y - 200]) };
  if (T === 'peitoAntigo') { /* a pose antiga (a palma em concha logo abaixo da barba) é posta em PEITO_JC e na fala do plano 32 */ }
  if (T === 'arrastoParado' && em('19') && _arrasto) _arrasto.pos = () => V3(MAR, 0.1, -2.0);
  if (T === 'cestoBorda' && em('22')) { CESTO_B.position.x += 1.2; CESTO_B.updateMatrixWorld(true); }
  if (T === 'pescadorBorda' && em('19') && cards.p2.m.visible) { cards.p2.m.position.z += 0.5; cards.p2.m.updateMatrixWorld(); }
}
