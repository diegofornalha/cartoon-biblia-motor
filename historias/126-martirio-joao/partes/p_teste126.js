if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 12.041) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [126] um buraco como o reprovado no v102: "permitido" (12,04) sem proteção

// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/126-martirio-joao/partes/testes.sh): os gerais herdados de 125/120/116/115/110/107 ADAPTADOS aos planos
//   desta história (o close = Herodes no 26 "fica profundamente triste"; o par = a jovem (à esquerda) e Herodes (à direita) no 17; o outro close = o discípulo d1 no 36;
//   João de perto no 01; o objeto-chave = a corrente vazia do 31), alguns com o estado forçado (a regra continua viva mesmo sem fonte, moeda, clamor, festa, joelho ou
//   cochicho nesta história), e os NOVOS [126] (nada de arma/prato, a elipse, a corrente, a dança modesta, Herodias fria, a tristeza, o "protege", o túmulo fechado,
//   a luz da janela e as quinas internas), cada um NO LIMITE da regra
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Jp = em('26') ? _pose.herodes : null, D1p = em('17') ? _pose.jovem : null, D4p = em('17') ? _pose.herodes : null;
  const M1 = HR;   // o lugar de Herodes no close 26
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const desloca = (O, dxPx, dyPx) => { const d = cam.position.distanceTo(O.position), ppm = fPx() / d, U = V3(0, 1, 0).applyQuaternion(cam.quaternion), R = V3(1, 0, 0).applyQuaternion(cam.quaternion); O.position.addScaledVector(R, dxPx / ppm).addScaledVector(U, -dyPx / ppm); O.updateMatrixWorld(); };
  const chao = (nx, ny) => { const q = V3(nx, ny, 0.5).unproject(cam), d = q.sub(cam.position).normalize(), k = -cam.position.y / d.y; return cam.position.clone().addScaledVector(d, k); };
  // (gerais, herdados)
  if (T === 'cortado' && em('26')) { cards.herodes.m.position.addScaledVector(camR(), -1.4); cards.herodes.m.updateMatrixWorld(); }
  if (T === 'citado' && em('07')) _foco = [];
  if (T === 'antebracoX' && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && Jp && t > 48.5) Object.assign(Jp.arms, ikRamo(1, 430, 560, Math.round(t * 30) % 2 ? 1 : -1));
  if (T === 'piscaChave' && Jp && Math.abs(t - 48.65) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('26')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('36')) { hemi.intensity *= 1 + 4 * ease(t, 70.1, 70.4); key.intensity *= 1 + 4 * ease(t, 70.1, 70.4); }
  if (T === 'brilhoCorte' && em('26')) { hemi.intensity *= 0.12; key.intensity *= 0.12; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }   // (o corte 25 → 26)
  if (T === 'cabecaFora' && em('01')) camAt([JO_R[0], 0.55, JO_R[1] + 1.6], [JO_R[0], 0.35, JO_R[1] - 1], 40, false);
  if (T === 'palmaVertical' && Jp) { Jp.palmas = 'e'; if (!_falam.includes('herodes')) _falam.push('herodes'); }
  if (T === 'fatia' && em('17') && cards.herodes.m.visible) { _foco = _foco.filter(k => k !== 'herodes'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.herodes.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('herodes', P.x, P.z); }
  if (T === 'maosDadas' && em('17')) { const a = _maos.jovem, b = _maos.herodes; if (a && b) { a[1] = V3(a[1].x, 0.85, a[1].z); b[0] = V3(a[1].x + 0.03, 0.85, a[1].z); } }
  if (T === 'maoCabeca' && D4p) { const P = cards.jovem.m.position, R = camR(); const Q = P.clone().addScaledVector(R, 0.75); mv('herodes', Q.x, Q.z); Object.assign(D4p.arms, ikRamo(-1, -60, 380, -1)); }
  if (T === 'bracoT' && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('17')) { _grupo = { nome: 'os dois', ks: ['jovem', 'herodes'], n: 2 }; cards.herodes.m.visible = false; }
  if (T === 'ceuFaixa' && em('02')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('26')) _alt = 0;
  if (T === 'figRosto' && em('17') && cards.herodes.m.visible) { _foco = _foco.filter(k => k !== 'herodes'); _grupo = null; const P = cards.jovem.m.position, F = cam.position.clone().sub(P).setY(0).normalize(); mv('herodes', P.x + 0.05 * camR().x - 0.4 * F.x, P.z + 0.05 * camR().z - 0.4 * F.z); }
  if (T === 'jumpCut' && em('08') && t < 11.9) { const al = [(JC[0] + HC[0]) / 2, 0.95, (JC[1] + HC[1]) / 2]; camAt(pos(al, -8, 6.6, 0.35), al, 38); }   // a câmera do FIM do 07 no começo do 08: jump cut
  if (T === 'maoCai' && em('17') && t > 33.1) Object.assign(_pose.herodes.arms, ikRamo(1, 440, 380, 1));   // a mão direita ERGUIDA no fim do 17 (no 18 ela está solta)
  if (T === 'poseSalta' && em('18') && t < 33.6) Object.assign(_pose.herodes.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));   // as mãos saltam para os lados no 1º quadro do 18
  if (T === 'surge' && em('17') && t < 32.0 && cards.jovem.m.visible) cards.jovem.m.visible = false;
  if (T === 'citadoEscondido' && em('07')) { const F = rostoCartao('herodes'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }   // (o citado do 07: "joão encara herodes" 10,10)
  if (T === 'bracoEnganchado' && D1p && D4p) { const P = cards.jovem.m.position, R = camR(), F = cam.position.clone().sub(P).setY(0).normalize(); mv('herodes', P.x + 0.5 * R.x - 0.4 * F.x, P.z + 0.5 * R.z - 0.4 * F.z); Object.assign(D1p.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('jovem', ...bracoPos(D1p.arms, 1).cot), m = uvVis('herodes', Cw); Object.assign(D4p.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && em('18') && t > 34.1) Object.assign(_pose.herodes.arms, ikRamo(-1, 262, 520, -1));   // o juramento REAL do 18 (_maoPeito desde 34,0) com a mão baixa
  if (T === 'rostoFig' && em('17') && cards.jovem.m.visible) { const F = frente(rostoCartao('jovem'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('17') && cards.jovem.m.visible) cards.jovem.m.material.opacity = 0.5;
  if (T === 'tinge' && em('26') && cards.herodes.m.visible) cards.herodes.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 48.6, 49.3)));
  if (T === 'tingeCorte' && em('18') && cards.herodes.m.visible) cards.herodes.m.material.color.set('#7a6a70');   // Herodes muda de cor no corte 17 → 18
  if (T === 'maoBarba' && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('17') && cards.herodes.m.visible) { const P = cards.jovem.m.position, R = camR(); mv('herodes', P.x + 0.34 * R.x, P.z + 0.34 * R.z - 0.05); }
  if (T === 'rostoTodos' && em('17') && cards.herodes.m.visible) { const P = cards.jovem.m.position, F = cam.position.clone().sub(P).setY(0).normalize(); mv('herodes', P.x - 0.6 * F.x, P.z - 0.6 * F.z); }
  if (T === 'objCortado' && em('31')) ELOS.forEach(m => { m.position.addScaledVector(camR(), 2.4); m.updateMatrixWorld(); });   // o objeto-chave do 31 (a corrente vazia) empurrado para fora
  if (T === 'olhar' && em('03')) { _pose.joao.look = 0; _pose.joao.cabeca = 0; }
  if (T === 'sentado' && em('17')) _pose.jovem.sd = 1;
  if (T === 'figuraLuz' && Jp) Jp.luz = true;
  if (T === 'letra' && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && Jp && t > 48.6) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  if (T === 'gotaAntes' && Jp && t > 48.4) { chuvaTraco(t, 'herodes', 48.6, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'darSalta' && em('26') && t > 48.4 && t < 48.7) { MOEDA_LEAD.position.copy(frente(maoW('herodes', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('herodes', -1), 0.06), palavra: 48.7, desde: 48.3, dono: null, recebe: 'herodes' }; }
  if (T === 'receberSemConcha' && Jp && t > 48.4 && t < 48.9) { MOEDA_LEAD.position.copy(frente(maoW('herodes', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('herodes', -1), 0.06), palavra: 48.7, desde: 48.3, dono: null, recebe: 'herodes' }; Jp.concha = null; }
  if (T === 'luzAntes' && em('17')) contraluz('herodes', 1);
  if (T === 'bebeVinho' && D1p) { D1p.calice = 'd'; D1p.frente = 'd'; }
  if (T === 'rubor' && D1p) D1p.rubor = 1;
  if (T === 'caliceAlto' && D1p) { D1p.calice = 'd'; Object.assign(D1p.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('17')) _fonte = true;
  if (T === 'jatoLonge' && D1p) { _fonte = true; _beber = { k: 'jovem', desde: 99 }; jatoAte(frente(maoW('jovem', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && D1p) { _fonte = true; _beber = { k: 'jovem', desde: 99 }; jatoAte(frente(maoW('jovem', 1), 0.05), t, false); D1p.concha = null; }
  if (T === 'bebeLonge' && D1p) { _beber = { k: 'jovem', desde: 0 }; POCA_MAO.visible = true; D1p.concha = 'd'; }
  if (T === 'bebeSeco' && D1p) { _beber = { k: 'jovem', desde: 0 }; POCA_MAO.visible = false; D1p.concha = 'd'; }
  if (T === 'gotaRosto' && D1p) _gotasMao = [rostoCartao('jovem')];
  if (T === 'vendMoeda' && D1p && D4p) { _semPreco = { dono: 'jovem', vend: 'herodes', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = 'e'; D4p.moedas = 'e'; }
  if (T === 'moedaSome' && D1p && D4p) { _semPreco = { dono: 'jovem', vend: 'herodes', desde: 0, ate: 99 }; D1p.moedas = null; D4p.palmas = 'e'; }
  if (T === 'semRecusa' && D1p && D4p) { _semPreco = { dono: 'jovem', vend: 'herodes', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = null; }
  if (T === 'naoQueixo' && D4p) { Object.assign(D4p.arms, ikBaixo(-1, 266, 489)); D4p.palmas = 'e'; D4p.palmasK = 0.85; _nao = { k: 'herodes', sd: -1 }; }
  if (T === 'cestoCheio' && em('17')) _cestoVazio = { k: 'herodes' };
  if (T === 'cestoSorri' && D1p) { _cestoVazio = { k: 'jovem' }; D1p.e = 'alegre'; }
  if (T === 'ouveVira' && D1p) { _ouve = { ks: ['jovem'], desde: 0, alvo: 'herodes' }; D1p.look = -0.5; }
  if (T === 'ouveReto' && D1p) { _ouve = { ks: ['jovem'], desde: 0, alvo: 'herodes' }; D1p.ergue = 0; D1p.cabeca = 0; }
  if (T === 'almaSem' && em('36')) _alma = { k: 'd1', desde: 0 };
  if (T === 'almaFrente' && em('36')) { _alma = { k: 'd1', desde: 0 }; brilha('d1', 1); GLOWS.forEach(m => { if (m.userData.dono === 'd1' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && Jp) { Jp.paoMordido = true; _come = { k: 'herodes', palavra: t }; Object.assign(Jp.arms, ikRamo(1, 404, 560, 1)); Jp.paoMao = 'd'; }
  if (T === 'semMordida' && Jp) { _come = { k: 'herodes', palavra: 48.5 }; Jp.paoMordido = false; Jp.paoMao = 'd'; }
  if (T === 'gotasReta' && Jp && t > 48.4) { chuvaTraco(t, 'herodes', 48.6, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(M1[0] - 0.4, 1.0 + 0.05 * i, M1[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && D1p) Object.assign(D1p.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('20')) { const x = JV_H[0] - 0.4 - 0.5 * clamp((t - 37.2) / 0.9); mv('jovem', x, -0.95); _partida = { jovem: proj(x, 1.0, -0.95)[0] }; }   // a corrida encurtada: < 1/3 da largura
  if (T === 'gotaDisco' && Jp && t > 48.4) orbe(V3(M1[0] - 0.8, 2.0, M1[1]), 1);
  if (T === 'bocaAntiga' && D1p) { Object.assign(D1p.arms, ikRamo(1, 400, 440, -1)); D1p.frente = 'd'; D1p.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('17') && t > 32.4) { _come = { k: 'jovem', palavra: 99 }; migalhas(t, 32.4, frente(poseCartao('jovem', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && D1p) { paoOferta('jovem', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'jovem', O: PAO.m }; }
  if (T === 'gola' && em('18') && t > 34.1) Object.assign(_pose.herodes.arms, ikBaixo(-1, 285, 457));
  // (de 110, com o estado forçado: ninguém ajoelha nem senta nesta história; João no 01, Herodes no 26)
  if (T === 'semSolas' && em('01')) { _pose.joao.aj = 1; _pose.joao.solas = false; _ajoelha = { k: 'joao' }; }
  if (T === 'ajoelhaBaixo' && em('26')) { _pose.herodes.aj = 1; _pose.herodes.solas = true; }
  if (T === 'ajoelhaSalta' && em('01') && t > 1.0 && t < 1.5) { _pose.joao.aj = Math.round(t * 30) % 2 ? 1 : 0; _pose.joao.solas = true; _ajoelha = { k: 'joao' }; }
  if (T === 'sentadoFrente' && em('26')) _pose.herodes.sd = 1;
  if (T === 'bordaV10' && em('17') && cards.jovem.m.visible) { const q = V3(0.92 * -1, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.jovem.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)).addScaledVector(camR(), 0.26); mv('jovem', P.x, P.z); }
  if (T === 'cabeloMao' && em('36')) { Object.assign(_pose.d1.arms, ikBaixo(-1, 164, 432), ikBaixo(1, 436, 432)); _pose.d1.concha = true; }   // as mãos junto da BARBA do discípulo (regra 199)
  if (T === 'maoEncosta' && D1p && D4p) { const P = cards.herodes.m.position, R = camR(); mv('jovem', P.x - 0.62 * R.x, P.z - 0.62 * R.z); Object.assign(D1p.arms, ikRamo(1, 660, 560, 1)); }
  if (T === 'arestaPorta' && em('36')) { const Q = [PORTA_C.x + 0.62, CP[1]]; mv('d1', ...Q); closeAt(Q, t, -8, 3.3, 1.2); _fora = true; }   // a quina da PORTA da casa de 115 (que continua no mundo) atrás da cabeça
  if (T === 'arestaTorre' && em('01')) { const Q = [PORTA_C.x + 0.62, CP[1]]; mv('joao', ...Q); closeAt(Q, t, -8, 3.3, 1.2); _fora = true; }   // a mesma quina atrás da cabeça de João no 01 (o close de rua)
  if (T === 'clamorSorri' && em('36')) { _clamor = { k: 'd1', desde: 0 }; _pose.d1.e = 'alegre'; }
  if (T === 'clamorErgue' && em('36')) { _clamor = { k: 'd1', desde: 0 }; Object.assign(_pose.d1.arms, ikRamo(1, 420, 300, 1)); }
  if (T === 'silencioFala' && Jp) { _silencio = { k: 'herodes', a: 0, b: 99 }; Jp.e = 'falaCalmo'; }
  if (T === 'empurra' && D1p) { _despacha = { k: 'jovem', desde: 0, ate: 99 }; D1p.palmas = 'e'; }
  if (T === 'feSemSorriso' && Jp) { _fe = { k: 'herodes', desde: 0 }; Jp.e = 'serenoN'; Jp.concha = 'e'; }
  if (T === 'jumpCut78' && em('21') && t < 38.6) { const al = [PAL - 0.4, 1.0, -0.95]; camAt(pos(al, 0, 9.2, 0.4), al, 38); }   // a câmera do 20 (o mesmo enquadramento da jovem) no começo do 21: jump cut
  if (T === 'altVisivel' && em('17')) altPara('jovem', 0.24);   // NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('17')) { _grupo = null; _foco = ['jovem']; altPara('herodes', 0.24); _pose.herodes.e = t > 32.4 ? 'falaAlegre' : 'alegre'; }   // Herodes muda a boca com 24% (no limite)
  if (T === 'bronca' && em('36')) { _semBronca = { k: 'd1', desde: 0 }; _pose.d1.e = 'angry'; }
  if (T === 'festaSemSorriso' && em('17') && t > 32.4) { _festa = { ks: ['jovem', 'herodes'], desde: 32.3 }; _pose.herodes.e = 'sad'; }
  if (T === 'festaMaoAlta' && em('17') && t > 32.4) { _festa = { ks: ['jovem', 'herodes'], desde: 32.3 }; Object.assign(_pose.herodes.arms, ikBaixo(1, 470, 454)); }   // NO LIMITE: a mão em v 454 (o ombro é 455)
  if (T === 'semGracaSorri' && em('17')) { _semGraca = { ks: ['jovem', 'herodes'], desde: 0 }; _pose.jovem.e = 'alegre'; }
  if (T === 'semGracaErgue' && em('17')) { _semGraca = { ks: ['jovem', 'herodes'], desde: 0 }; _pose.herodes.queixo = 0; }
  if (T === 'arrependeTriste' && em('36') && t > 70.3) { _arrepende = { k: 'd1', a: 70.0, b: 70.3 }; _pose.d1.e = 'sad'; }
  if (T === 'arrependeAntes' && em('36') && t < 70.0) { _arrepende = { k: 'd1', a: 70.0, b: 70.3 }; _pose.d1.queixo = 0; }
  const vaoPara2 = (a, b, alvo) => { for (let i = 0; i < 4; i++) { const v = vaoCabecas(a, b), ppm = fPx() / cam.position.distanceTo(cards[b].m.position), s = SPx(cards[b].m.position)[0] > SPx(cards[a].m.position)[0] ? 1 : -1, P = cards[b].m.position.clone().addScaledVector(camR(), s * (alvo * W - v) / ppm); mv(b, P.x, P.z); } };
  if (T === 'cochichoEncosta' && em('17')) { _cochicha = { ks: ['jovem', 'herodes'], desde: 0 }; vaoPara2('jovem', 'herodes', 0.019); }   // NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('17')) { _cochicha = { ks: ['jovem', 'herodes'], desde: 0 }; vaoPara2('jovem', 'herodes', 0.053); }   // 5,3% (> 5%)
  if (T === 'molduraFora' && em('26')) MOLDURA.visible = true;
  if (T === 'portaFatiada' && em('35')) { const [x, z] = PORTA_P; camAt([x, 1.2, z + 4.0], [x + 0.72, 1.0, z], 38); }   // a porta do curral de 115 (que continua no mundo) cruzando a borda esquerda
  if (T === 'virilha' && Jp && t > 48.39 && t < 48.51) Object.assign(Jp.arms, ikRamo(1, 404, 616, 1));   // 4 quadros (o limite é 3)
  if (T === 'virilhaJuntas' && Jp && t > 48.39 && t < 48.44) Object.assign(Jp.arms, ikRamo(-1, 250, 640, -1), ikRamo(1, 359, 640, 1));
  if (T === 'virilha02' && D4p && t > 32.39 && t < 32.51) Object.assign(D4p.arms, ikRamo(1, 404, 616, 1));   // no par (outro plano): 4 quadros
  if (T === 'pupilaAlta' && Jp) Jp.cima = 0.31;
  if (T === 'luzCeuAntes' && em('26')) { const B = atras(poseCartao('herodes', 330, -560), 2.0); glowT('p', B.x, B.y, B.z, 5.5, 0.4, 3.0); }   // a luz do alto ANTES do instante do plano (nenhuma luz do alto nesta história)
  // (a MOLDURA: o limite de 5% conta da borda INTERNA medida no render, MOLD_IN = 0,0445; a moldura é LIGADA no teste) Herodes a 4,9% dela no 12; a corrente vazia (objeto-chave) a 4,9% no 31
  const contX = k => { const c = cards[k], q = c.q; let x0 = 1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { const P = doCartao(k, i / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] < 1) x0 = Math.min(x0, (r[0] + 1) / 2); break; } } return x0; };
  const bordaPara = (k, alvo) => { for (let i = 0; i < 3; i++) { const ppm = fPx() / cam.position.distanceTo(cards[k].m.position), P = cards[k].m.position.clone().addScaledVector(camR(), (alvo - contX(k)) * W / ppm); mv(k, P.x, P.z); } };
  if (T === 'bordaMoldura' && em('12') && cards.herodes.m.visible) { MOLDURA.visible = true; bordaPara('herodes', MOLD_IN() + 0.049); }
  if (T === 'objChaveMoldura' && em('31')) { MOLDURA.visible = true; for (let i = 0; i < 4; i++) { const c = caixaTela(ELOS); if (!c) break; const ppm = fPx() / cam.position.distanceTo(new THREE.Box3().setFromObject(ELOS[13]).getCenter(V3(0, 0, 0))), dx = -((c.x0 + 1) / 2 - (MOLD_IN() + 0.049)) * W / ppm; ELOS.forEach(m => { m.position.addScaledVector(camR(), dx); m.updateMatrixWorld(); }); } }
  // ═════════ [126] os casos NOVOS, NO LIMITE ═════════
  const prop = (k, n) => { _props[k] = { ...(_props[k] || {}), [n]: 'd' }; };
  if (T === 'espada' && em('29') && cards.s1.m.visible) prop('s1', 'espada');   // (P1) o soldado com uma espada
  if (T === 'pratoJovem' && em('32')) prop('jovem', 'prato');   // (P1) a jovem com o prato
  if (T === 'joaoDepois' && em('30') && t < 56.54) cards.joao.m.visible = true;   // (P2) NO LIMITE: o cartão de João ainda ligado no 1º quadro depois da ordem (56,50), mesmo fora do quadro (lá na cela)
  if (T === 'correnteOmbro' && em('07') && _corrente) { const m = ELOS.find(m => m.visible); if (m) { m.position.copy(frente(poseCartao('joao', 300, 466), 0.02)); m.updateMatrixWorld(); } }   // (P3) NO LIMITE: um elo 4 unidades ACIMA da linha dos ombros
  if (T === 'correnteSolta' && em('07') && _corrente) { const M = maoW('joao', 1), ppm = fPx() / cam.position.distanceTo(M); _corrente.B = M.clone().addScaledVector(camR(), 0.026 * W / ppm); }   // (P3) NO LIMITE: a argola a 2,6% da mão (> 2,5%)
  if (T === 'dancaMaoAlta' && em('15') && _pose.jovem) Object.assign(_pose.jovem.arms, ikBaixo(1, 470, 454));   // (P4) NO LIMITE: a mão em v 454 (o ombro é 455)
  if (T === 'dancaLean' && em('15') && _pose.jovem) _pose.jovem.lean = 4.1;   // (P4) NO LIMITE: 4,1° (> 4°)
  if (T === 'friaSorri' && em('22') && _pose.herodias) _pose.herodias.e = 'alegre';   // (P5) Herodias "seca" sorrindo
  if (T === 'tristeSorri' && em('26') && t > 50.9 && _pose.herodes) _pose.herodes.e = 'alegre';   // (P6) Herodes "profundamente triste" sorrindo
  if (T === 'tristeErgue' && em('26') && t > 50.9 && _pose.herodes) _pose.herodes.queixo = 0.19;   // (P6) NO LIMITE: queixo 0,19 (< 0,2)
  if (T === 'protegeSemPalma' && em('10') && t > 20.2 && _pose.herodes) Object.assign(_pose.herodes.arms, ikFora(1, 419, 520));   // (P7) NO LIMITE: a mão direita em u 419 (< 420), a palma ainda vertical
  if (T === 'protegeConcha' && em('10') && t > 20.2 && _pose.herodes) { delete _pose.herodes.palmas; _pose.herodes.concha = 'd'; }   // (P7) a palma para CIMA (o critério frouxo da rodada 1) não vale como "pare"
  if (T === 'protegeCurto' && em('10') && _protege) _protege.b = _protege.a + 0.49;   // (P7) NO LIMITE: o "pare" por 0,49 s (< 0,5 s)
  if (T === 'protegeAnda' && em('10') && t > 20.2 && _pose.s1) _pose.s1.walk = t * 6.5;   // (P7) o soldado continua andando (o passo)
  if (T === 'tumuloAberto' && em('35')) { _pedraR.position.copy(PEDRA_R).add(V3(0.021, 0, 0)); _pedraR.updateMatrixWorld(); }   // (P8) NO LIMITE: a pedra 2,1 cm fora do lugar (> 2 cm)
  if (T === 'tumuloSemFlores' && em('35')) FLORES.visible = false;   // (P8) o túmulo sem as flores
  if (T === 'luzFraca' && em('31') && LUZ_CHAO.visible) { LUZ_CHAO.material.opacity = LUZ_FRACA; FEIXE_JAN.visible = false; }   // (P9) NO LIMITE: a luz do chão com contraste 39 (< 40), medido: partes/testes.sh
  // [rodada 2] (P10) NO LIMITE: no 30 a quina direita da grade do corredor (a de CRD−4,2, mudada de lugar SÓ na lista ARESTAS_IN) a 1,9% do contorno da cabeça do soldado
  //   (o limite é 2%: r + 0,04 em NDC); fora do 30 a lista volta ao normal
  { const G = ARESTAS_IN.find(c => Math.abs(c[0] - (CRD - 4.2)) < 0.01 || c.teste); if (G) { if (!G.orig) G.orig = G.slice(); for (let i = 0; i < 6; i++) G[i] = G.orig[i];
    if (T === 'arestaInterna' && em('30') && cards.s1.m.visible) { G.teste = true; const F = rostoCartao('s1'), E = poseCartao('s1', 476, 300), T0 = topoCartao('s1'), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]), ez = G[1] + G[4] / 2;
      for (let i = 0; i < 3; i++) { const ex = G[0] + G[2] / 2, a = proj(ex, T0.y, ez)[0], b = proj(ex + 1, T0.y, ez)[0]; G[0] += (qf[0] - (r + 0.0395) - a) / (b - a); } } } }
  // [rodada 2] (P1b) NO LIMITE: no 32 (o "num prato") a comida da mesa à vista, só a FATIA de 0,5% da largura da peça mais à direita dentro da borda esquerda
  if (T === 'pratoCenario' && em('32')) { COMIDA.forEach(m => m.visible = true); for (let i = 0; i < 4; i++) { const c = caixaTela(COMIDA); if (!c) break; const P = new THREE.Box3(); COMIDA.forEach(m => P.expandByObject(m));
      const ppm = fPx() / cam.position.distanceTo(P.getCenter(V3(0, 0, 0))), dx = (-0.99 - c.x1) / 2 * W / ppm; COMIDA.forEach(m => { m.position.addScaledVector(camR(), dx); m.updateMatrixWorld(); }); } }
  // [rodada 3] (P11 · mesa) NO LIMITE: no 09 a mesa à vista (mudada SÓ na lista FATIAS) com a ponta esquerda entrando 14,9% da largura pela borda direita (< 15%)
  { const F = FATIAS.find(f => f[6] === 'mesa'); if (F) { if (!F.orig) F.orig = F.slice(); for (let i = 0; i < 8; i++) F[i] = F.orig[i];
    if (T === 'mesaTira' && em('09')) MESA_PECAS.forEach(m => m.visible = true);
    if (T === 'mesaTira' && em('09')) { const ae = () => { const ex = F[0] - F[2] / 2; let m = 9; for (const zz of [F[1] + F[4] / 2, F[1] - F[4] / 2]) for (const yy of [0, F[3]]) m = Math.min(m, proj(ex, yy, zz)[0]); return m; }, alvo = (1 - 2 * MOLD_IN()) * (1 - 2 * 0.149);
      for (let i = 0; i < 12; i++) { const a = ae(); F[0] += 0.02; const b = ae(); F[0] -= 0.02; if (Math.abs(b - a) < 1e-9) break; F[0] += 0.02 * (alvo - a) / (b - a); } } } }
  // [rodada 2] (P5) Herodias "seca" com o rosto TRISTE de vítima (o 'sad' da rodada 1)
  if (T === 'friaTriste' && em('22') && _pose.herodias) _pose.herodias.e = 'sad';
  // [rodada 2] (P11) NO LIMITE: a janela do corredor (a de CRD−0,45, mudada SÓ na lista FATIAS) com a borda direita 0,5% da largura PASSANDO da borda do quadro no 30;
  //   e a janela da cela com o topo 0,5% da altura acima da borda de cima no 07
  { for (const F of FATIAS) { if (F[6] === 'mesa') continue; if (!F.orig) F.orig = F.slice(); for (let i = 0; i < 7; i++) F[i] = F.orig[i]; }
    if (T === 'fatiaJanela' && em('30')) { const F = FATIAS.find(f => f[6] === 'janela do corredor' && Math.abs(f[0] - (CRD - 0.45)) < 0.01);
      for (let i = 0; i < 3; i++) { const ex = F[0] + F[2] / 2, ez = F[1] + F[4] / 2, a = proj(ex, F[3], ez)[0], b = proj(ex + 1, F[3], ez)[0]; F[0] += (1.01 - a) / (b - a); } }
    if (T === 'fatiaJanelaCela' && em('07')) { const F = FATIAS.find(f => f[6] === 'janela da cela');
      for (let i = 0; i < 3; i++) { const yt = F[3], ez = F[1] + F[4] / 2, a = Math.max(proj(F[0] - F[2] / 2, yt, ez)[1], proj(F[0] + F[2] / 2, yt, ez)[1]), b = Math.max(proj(F[0] - F[2] / 2, yt + 1, ez)[1], proj(F[0] + F[2] / 2, yt + 1, ez)[1]); const d = (1.01 - a) / (b - a); F[3] += d; F[5] += d; } } }
}
let LUZ_FRACA = 0.325;   // (NO LIMITE, medido no render com partes/audit-faixa.mjs no 31: 0,325 → contraste 39 (falha), 0,335 → 40 (passa); o real é 0,5 → ~60)
