// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/122-isaias22-chave/partes/testes.sh): os gerais herdados de 115/110/107/105/103 ADAPTADOS aos planos
//   desta história (o close de Jesus do 18 → o close de Sobna do 02; o par de fariseus do 03 → os cortesãos cort1/cort2 do 17; o publicano do 21 → pv1 do 19;
//   o pastor → Eliacim; o objeto-chave → a CHAVE do 09/11), alguns com o estado forçado (a regra continua viva mesmo sem fonte, moeda, clamor ou fé nesta história),
//   e os novos [122] no fim. Os casos da OVELHA/REBANHO/PARÁBOLA de 115 saíram junto com as regras deles (não há ovelha nesta história)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const So = _pose.sobna, C1 = _pose.cort1, C2 = _pose.cort2, Pv = _pose.pv1, El = _pose.eliacim;
  const chMv = v => { CHAVE_G.position.add(v); CHAVE_G.updateMatrixWorld(true); };
  // os casos NO LIMITE: altura visível exata, vão exato entre as cabeças, contorno a uma distância exata da borda
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const vaoPara = alvo => { for (let i = 0; i < 3; i++) { const v = vaoCabecas('cort1', 'cort2'), ppm = fPx() / cam.position.distanceTo(cards.cort2.m.position), P = cards.cort2.m.position.clone().addScaledVector(camR(), (alvo * W - v) / ppm); mv('cort2', P.x, P.z); } };
  // (gerais, herdados: o close de Sobna é o 02)
  if (T === 'cortado' && em('02')) { cards.sobna.m.position.x -= 1.4; cards.sobna.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('02') && So) Object.assign(So.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('02') && So) Object.assign(So.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('02') && So && t > 4.1) { So.arms = { ...(So.arms || SOLTO_O), ...ikBaixo(1, 470, 560) }; const P = So.arms,   /* [122] Sobna está de braços soltos: o caso dobra o braço (a dobra precisa existir para virar) */ m = bracoPos(P, 1).mao, s0 = ramoDe(P, 1); if (Math.round(t * 30) % 2) Object.assign(P, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('02') && So && Math.abs(t - 4.1) < 0.05) So.blink = true;
  if (T === 'fala' && em('02')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('10')) { hemi.intensity *= 1 + 4 * ease(t, 26.1, 26.4); key.intensity *= 1 + 4 * ease(t, 26.1, 26.4); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('09')) camAt([EM[0], 0.55, EM[1] + 1.6], [EM[0], 0.35, EM[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('02') && So) { So.palmas = 'e'; if (!_falam.includes('sobna')) _falam.push('sobna'); }   // [122] ninguém fala em cena: o caso põe Sobna falando
  if (T === 'fatia' && em('17') && cards.cort2.m.visible) { _foco = _foco.filter(k => k !== 'cort2'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.cort2.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('cort2', P.x, cards.cort2.m.position.z); }
  if (T === 'maosDadas' && em('17')) { const a = _maos.cort1, b = _maos.cort2; if (a && b) { a[0] = V3(a[0].x, 0.85, a[0].z); b[1] = V3(a[0].x - 0.03, 0.85, a[0].z); } }
  if (T === 'maoCabeca' && em('17') && C1) { const P = cards.cort2.m.position; mv('cort1', P.x - 0.7, P.z); Object.assign(C1.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('02') && So) Object.assign(So.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('10')) cards.pv2.m.visible = false;
  if (T === 'ceuFaixa' && em('10')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('02') && So) { Object.assign(So.arms, ikRamo(1, 340, 470, 1)); So.palmas = 'd'; So.palmasK = 1; }
  if (T === 'altZero' && em('02')) _alt = 0;
  if (T === 'figRosto' && em('17') && cards.cort2.m.visible) { _foco = _foco.filter(k => k !== 'cort2'); _grupo = null; const P = cards.cort1.m.position; mv('cort2', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('09') && t < 24.0) { const al = [(SO8[0] + EM[0]) / 2, 1.2, (SO8[1] + EM[1]) / 2]; camAt(pos(al, -18, 6.3, 0.3), al, 36); }   // a câmera do FIM do 08
  if (T === 'maoCai' && em('08') && El && t > 23.45) Object.assign(El.arms, ikRamo(-1, 160, 380, -1));   // a mão esquerda ERGUIDA no fim do 08 (no 09 ela está solta)
  if (T === 'poseSalta' && em('09') && El && t < 23.8) Object.assign(El.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));   // as mãos saltam para os lados no 1º quadro do 09
  if (T === 'surge' && em('17') && t < 46.2 && cards.cort2.m.visible) cards.cort2.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('sobna'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('17') && C1 && C2) { const P = cards.cort1.m.position; mv('cort2', P.x + 0.5, P.z - 0.4); Object.assign(C1.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('cort1', ...bracoPos(C1.arms, 1).cot), m = uvVis('cort2', Cw); Object.assign(C2.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && em('19') && Pv && t > 52.7) { _maoPeito = { k: 'pv1', desde: 52.6 }; Object.assign(Pv.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('17') && cards.cort2.m.visible) { const F = frente(rostoCartao('cort2'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('17') && cards.cort2.m.visible) cards.cort2.m.material.opacity = 0.5;
  if (T === 'tinge' && em('19') && cards.pv1.m.visible) cards.pv1.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 53.1, 53.8)));
  if (T === 'tingeCorte' && em('04') && cards.sobna.m.visible) cards.sobna.m.material.color.set('#7a6a70');   // Sobna muda de cor no corte 03 → 04
  if (T === 'maoBarba' && em('02') && So) Object.assign(So.arms, ikRamo(1, 440, 360, ramoDe(So.arms, 1)));
  if (T === 'cabeca12' && em('17') && cards.cort2.m.visible) { const P = cards.cort1.m.position; mv('cort2', P.x - 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('17') && cards.cort2.m.visible) { const P = cards.cort1.m.position; mv('cort2', P.x + 0.05, P.z - 0.6); }
  if (T === 'objCortado' && em('09') && t > 24.62) chMv(camR().multiplyScalar(0.9));
  if (T === 'olhar' && em('03') && So) { So.look = 0; So.cabeca = 0; }
  if (T === 'sentado' && em('01') && So) So.sd = 1;
  if (T === 'figuraLuz' && em('02') && So) So.luz = true;
  if (T === 'letra' && em('02') && So) So.decreto = true;
  if (T === 'maoMeio' && em('02') && So && t > 4.2) Object.assign(So.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado no close de Sobna do 02 ou nos cortesãos do 17: a regra continua viva)
  if (T === 'gotaAntes' && em('02') && So && t > 4.0) { chuvaTraco(t, 'sobna', 4.2, -1, 0.9, 4.4, 0.35, 12); So.concha = null; }
  if (T === 'darSalta' && em('02') && t > 4.0 && t < 4.3) { MOEDA_LEAD.position.copy(frente(maoW('sobna', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('sobna', -1), 0.06), palavra: 4.3, desde: 3.9, dono: null, recebe: 'sobna' }; }
  if (T === 'receberSemConcha' && em('02') && So && t > 4.0 && t < 4.5) { MOEDA_LEAD.position.copy(frente(maoW('sobna', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('sobna', -1), 0.06), palavra: 4.3, desde: 3.9, dono: null, recebe: 'sobna' }; So.concha = null; }
  if (T === 'luzAntes' && em('02')) contraluz('sobna', 1);
  if (T === 'bebeVinho' && em('17') && C1) { C1.calice = 'd'; C1.frente = 'd'; }
  if (T === 'rubor' && em('17') && C1) C1.rubor = 1;
  if (T === 'caliceAlto' && em('17') && C1) { C1.calice = 'd'; Object.assign(C1.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('17')) _fonte = true;
  if (T === 'jatoLonge' && em('17') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('17') && C1) { _fonte = true; _beber = { k: 'cort1', desde: 99 }; jatoAte(frente(maoW('cort1', 1), 0.05), t, false); C1.concha = null; }
  if (T === 'bebeLonge' && em('17') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = true; C1.concha = 'd'; }
  if (T === 'bebeSeco' && em('17') && C1) { _beber = { k: 'cort1', desde: 0 }; POCA_MAO.visible = false; C1.concha = 'd'; }
  if (T === 'gotaRosto' && em('17') && C1) _gotasMao = [rostoCartao('cort1')];
  if (T === 'vendMoeda' && em('17') && C1 && C2) { _semPreco = { dono: 'cort1', vend: 'cort2', desde: 0, ate: 99 }; C1.moedas = 'd'; C2.palmas = 'e'; C2.moedas = 'e'; }
  if (T === 'moedaSome' && em('17') && C1 && C2) { _semPreco = { dono: 'cort1', vend: 'cort2', desde: 0, ate: 99 }; C1.moedas = null; C2.palmas = 'e'; }
  if (T === 'semRecusa' && em('17') && C1 && C2) { _semPreco = { dono: 'cort1', vend: 'cort2', desde: 0, ate: 99 }; C1.moedas = 'd'; C2.palmas = null; }
  if (T === 'naoQueixo' && em('17') && C2) { Object.assign(C2.arms, ikBaixo(-1, 266, 489)); C2.palmas = 'e'; C2.palmasK = 0.85; _nao = { k: 'cort2', sd: -1 }; }
  if (T === 'cestoCheio' && em('17')) _cestoVazio = { k: 'cort2' };
  if (T === 'cestoSorri' && em('17') && C1) { _cestoVazio = { k: 'cort1' }; C1.e = 'alegre'; }
  if (T === 'ouveVira' && em('18') && So) { _ouve = { ks: ['sobna'], desde: 0, alvo: 'eliacim' }; So.look = -0.5; }
  if (T === 'ouveReto' && em('18') && So) { _ouve = { ks: ['sobna'], desde: 0, alvo: 'eliacim' }; So.ergue = 0; So.cabeca = 0; }
  if (T === 'almaSem' && em('19')) _alma = { k: 'pv1', desde: 0 };
  if (T === 'almaFrente' && em('19')) { _alma = { k: 'pv1', desde: 0 }; brilha('pv1', 1); GLOWS.forEach(m => { if (m.userData.dono === 'pv1' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'moedaDupla' && em('17')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('cort1', 1), 0.06)); pessoa('merc', CORT.cort2[0] + 0.6, -0.9, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('02') && t > 4.0) { chuvaTraco(t, 'sobna', 4.2, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(SO[0] - 0.4, 1.0 + 0.05 * i, SO[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('17') && C1) Object.assign(C1.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('18')) { const x = SF[0] - 0.5 * clamp((t - 49.35) / 1.6); mv('sobna', x, SF[1]); _partida = { sobna: proj(x, 1.0, SF[1])[0] }; }
  if (T === 'gotaDisco' && em('02') && t > 4.0) orbe(V3(SO[0] - 0.8, 2.0, SO[1]), 1);
  if (T === 'bocaAntiga' && em('17') && C1) { Object.assign(C1.arms, ikRamo(1, 400, 440, -1)); C1.frente = 'd'; C1.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('17') && t > 45.8) { _come = { k: 'cort1', palavra: 99 }; migalhas(t, 45.8, frente(poseCartao('cort1', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && em('17') && C1) { paoOferta('cort1', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'cort1', O: PAO.m }; }
  if (T === 'gola' && em('19') && Pv && t > 52.7) { _maoPeito = { k: 'pv1', desde: 52.6 }; Object.assign(Pv.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, adaptados: quem ajoelha/senta é pv1 do 19)
  if (T === 'semSolas' && em('19') && Pv) { Pv.aj = 1; Pv.solas = false; camAt(pos([POVO_S.pv1[0], 0.6, POVO_S.pv1[1]], -8, 3.0, 2.6), [POVO_S.pv1[0], 0.6, POVO_S.pv1[1]], 34, false); }
  if (T === 'ajoelhaBaixo' && em('19') && Pv) { Pv.aj = 1; Pv.solas = true; }
  if (T === 'ajoelhaSalta' && em('19') && Pv && t > 52.7 && t < 53.2) { Pv.aj = Math.round(t * 30) % 2 ? 1 : 0; Pv.solas = true; _ajoelha = { k: 'pv1' }; }
  if (T === 'sentadoFrente' && em('19') && Pv) Pv.sd = 1;
  if (T === 'bordaV10' && em('17') && cards.cort2.m.visible) { const q = V3(0.92 * -1, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.cort1.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('cort1', P.x + 0.26, cards.cort1.m.position.z); }
  if (T === 'cabeloMao' && em('16') && _pose.esposa) Object.assign(_pose.esposa.arms, ikBaixo(-1, 150, 360), ikBaixo(1, 450, 360));   // as mãos junto do capuz (regra 199)
  if (T === 'maoEncosta' && em('17') && C1 && C2) { const P = cards.cort2.m.position; mv('cort1', P.x - 0.62, P.z); Object.assign(C1.arms, ikRamo(1, 660, 560, 1)); }
  // a quina da PORTA (o montante da direita) exatamente atrás da cabeça de Eliacim no 12 (o cartão vai até ela na tela)
  if (T === 'arestaPorta' && em('12')) { const b = BATENTES122[1]; for (let i = 0; i < 3; i++) { const F = rostoCartao('eliacim'), qf = SPx(F), qm = SPx(V3(b[0], F.y, b[1])), ppm = fPx() / cam.position.distanceTo(F), P = cards.eliacim.m.position.clone().addScaledVector(camR(), (qm[0] - qf[0]) / ppm); mv('eliacim', P.x, P.z); } }
  if (T === 'clamorSorri' && em('19') && Pv) { _clamor = { k: 'pv1', desde: 0 }; Pv.e = 'alegre'; }
  if (T === 'clamorErgue' && em('19') && Pv) { _clamor = { k: 'pv1', desde: 0 }; Object.assign(Pv.arms, ikRamo(1, 420, 300, 1)); }
  if (T === 'silencioFala' && em('02') && So) { _silencio = { k: 'sobna', a: 0, b: 99 }; So.e = 'falaCalmo'; }
  if (T === 'empurra' && em('17') && C1) { _despacha = { k: 'cort1', desde: 0, ate: 99 }; C1.palmas = 'e'; }
  if (T === 'feSemSorriso' && em('02') && So) { _fe = { k: 'sobna', desde: 0 }; So.e = 'serenoN'; So.concha = 'e'; }
  if (T === 'jumpCut78' && em('09') && t < 23.66) { const al = [(SO8[0] + EM[0]) / 2, 1.2, (SO8[1] + EM[1]) / 2]; camAt(pos(al, -18, 6.3, 0.3), al, 36); }   // a câmera do FIM do 08: o corte 08 → 09 vira jump cut
  // (de 115, adaptados)
  if (T === 'altVisivel' && em('10') && cards.pv2.m.visible) altPara('pv2', 0.24);   // pv2 do grupo NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('19') && cards.cort2.m.visible) { _grupo = null; _foco = ['cort1', 'pv1']; altPara('cort2', 0.24); }   // quem VIRA a cabeça com 24% (no limite)
  if (T === 'cargaDor' && em('09') && El && t > 24.4) El.e = 'chora';   // a CHAVE na mão com cara de dor (o _pega real do 09)
  if (T === 'festaSemSorriso' && em('19') && Pv && t > 52.9) { _festa = { ks: ['pv1', 'cort2'], desde: 0 }; Pv.e = 'sad'; }
  if (T === 'festaMaoAlta' && em('19') && _pose.cort2 && t > 52.9) { _festa = { ks: ['pv1', 'cort2'], desde: 0 }; Object.assign(_pose.cort2.arms, ikBaixo(1, 470, 454)); }   // NO LIMITE: a mão em v 454 (o ombro é 455)
  if (T === 'cochichoEncosta' && em('17') && cards.cort2.m.visible) { _cochicha = { ks: ['cort1', 'cort2'], desde: 0 }; vaoPara(0.019); }   // NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('17') && cards.cort2.m.visible) { _cochicha = { ks: ['cort1', 'cort2'], desde: 0 }; vaoPara(0.053); }   // 5,3% (> 5%)
  // a mão DESENHADA a 2,6% da pegada no desenho (o colar da chave): o código não muda a pegada, só o braço do cartão
  if (T === 'pegaGrip' && em('09') && El && t > 24.3 && t < 24.6) for (let i = 0; i < 6; i++) { const [u, v] = bracoPos(El.arms, 1).mao, h = SPx(poseCartao('eliacim', u, v)), g = SPx(_pega.grip), d = Math.hypot(h[0] - g[0], h[1] - g[1]), ppu = pxU('eliacim'); Object.assign(El.arms, ikRamo(1, u, v + (0.026 * W - d) / ppu, -1)); }
  // a mão abaixo do cinto na frente do corpo (limite 3 quadros); as duas juntas ali por 2 quadros (o limite é 1)
  if (T === 'virilha' && em('02') && So && t > 3.99 && t < 4.11) Object.assign(So.arms, ikRamo(1, 404, 616, 1));
  if (T === 'virilhaJuntas' && em('02') && So && t > 3.99 && t < 4.04) Object.assign(So.arms, ikRamo(-1, 250, 640, -1), ikRamo(1, 359, 640, 1));
  if (T === 'pupilaAlta' && em('02') && So) So.cima = 0.31;
  // o montante esquerdo da porta cruzando a borda esquerda do quadro por um fio (0,6% da largura)
  if (T === 'portaFatiada' && em('12')) for (let i = 0; i < 4; i++) { const [x, z, w, h] = BATENTES122[0], q = proj(x - w / 2, h, z), D = cam.position.distanceTo(V3(x, h, z)), alvo = -1 - 0.006; cam.position.addScaledVector(camR(), (q[0] - alvo) * D * Math.tan(cam.fov * Math.PI / 360) * cam.aspect); cam.updateMatrixWorld(true); }
  // a CHAVE troca num quadro: de cor (a haste), de forma (1,41× maior) ou de número de peças (o palhetão some)
  if (T === 'chaveCor' && em('11') && t > 30.5) { const m = CHAVE_G.children.find(c => c.isMesh && c.geometry.type === 'CylinderGeometry'); m.material = m.material.clone(); m.material.color.set('#7a6266'); }
  if (T === 'chaveForma' && em('11') && t > 30.5) { CHAVE_G.scale.multiplyScalar(1.41); CHAVE_G.updateMatrixWorld(true); }
  if (T === 'chaveSome' && em('11') && t > 30.5) CHAVE_G.children.filter(c => c.isMesh && c.geometry.type === 'BoxGeometry')[0].visible = false;
  if (T === 'objChaveBorda' && em('09') && t > 24.62) { const c = caixaTela([CHAVE_G]); if (c) { const ppm = fPx() / cam.position.distanceTo(CHAVE_G.position); chMv(camR().multiplyScalar(-((c.x0 + 1) / 2 - 0.035) * W / ppm)); } }   // a chave a 3,5% da borda (< 5%)
  // [122] os casos NOVOS, NO LIMITE (regra 140)
  // (L1) a luz do Senhor com o ganho entre 38,5 e 40 (o limite é 40) enquanto ele fala (o 04: "vou te afastar")
  if (T === 'luzFraca' && em('04')) { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);
    const ps = POOLS.p.filter(m => m.visible), o0 = ps.map(m => m.material.opacity), poe = f => ps.forEach((m, i) => m.material.opacity = o0[i] * f); let a = 0, b = 1;
    for (let i = 0; i < 14; i++) { const f = (a + b) / 2; poe(f); const g = deltaLuz(); if (g >= 40) b = f; else if (g < 38.5) a = f; else break; } }
  // (L2) o feixe sem dono do 04 empurrado até o vão com a cabeça de Sobna ser 0,9% da largura (o limite é 1%)
  if (T === 'feixeCabeca' && em('04') && _feixe) { const k = 'sobna', Rt = camR();
    const vao = () => { const Fc = rostoCartao(k), qf = SPx(Fc), r = Math.abs(SPx(poseCartao(k, 476, 300))[0] - qf[0]); let rr = 0; for (const m of _feixe.ms) { const hh = 0.5 * m.scale.y, d = (Fc.y - m.position.y) / hh; if (Math.abs(d) < 1) rr = Math.max(rr, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); }
      const A = V3(_feixe.P.x, Fc.y, _feixe.P.z), qa = SPx(A), Rpx = Math.abs(SPx(A.clone().addScaledVector(Rt, rr))[0] - qa[0]); return { v: Math.abs(qa[0] - qf[0]) - Rpx - r, lado: Math.sign(qa[0] - qf[0]), ppm: fPx() / cam.position.distanceTo(A) }; };
    for (let i = 0; i < 5; i++) { const o = vao(), dx = -o.lado * (o.v - 0.009 * W) / o.ppm; _feixe.ms.forEach(m => { m.position.addScaledVector(Rt, dx); m.updateMatrixWorld(); }); _feixe.P = _feixe.P.clone().addScaledVector(Rt, dx); } }
  // (K1) a chave a 2,6% da mão desenhada de Eliacim (o limite é 2,5%) no close do 11
  if (T === 'chaveSolta' && em('11') && El) for (let i = 0; i < 5; i++) { const [u, v] = bracoPos(El.arms, 1).mao, h = SPx(poseCartao('eliacim', u, v)), g = SPx(CHAVE_G.position), d = Math.hypot(h[0] - g[0], h[1] - g[1]), ppm = fPx() / cam.position.distanceTo(CHAVE_G.position); chMv(camR().multiplyScalar((0.026 * W - d) / ppm)); }
  // (K2) a chave no ombro empurrada para a cabeça até o vão ser 1,4% da largura (o limite é 1,5%)
  if (T === 'chaveCabeca' && em('11') && t > 31.8) { const gap = () => Math.min(...chavePontos().map(c => { const q = SPx(c.P); return foraCabeca('eliacim', q[0], q[1]) - c.r * fPx() / cam.position.distanceTo(c.P); }));
    const P0 = CHAVE_G.position.clone(), R = camR(); let a = 0, b = 0.6; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; CHAVE_G.position.copy(P0).addScaledVector(R, -m); CHAVE_G.updateMatrixWorld(true); if (gap() > 0.014 * W) a = m; else b = m; } CHAVE_G.position.copy(P0).addScaledVector(R, -b); CHAVE_G.updateMatrixWorld(true); }
  // (P1 · revisão 1) a PONTA da chave a 3,1% da placa da fechadura enquanto a folha gira (o limite é 3%): a chave sai um fio da fechadura
  if (T === 'portaSozinha' && em('12') && _portaG && _portaG.movendo) { const d = () => { const a = SPx(FECHADURA), b = SPx(pontaChave()); return Math.hypot(a[0] - b[0], a[1] - b[1]) / W; };
    const P0 = CHAVE_G.position.clone(), R = camR(); let a = 0, b = 0.5; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; CHAVE_G.position.copy(P0).addScaledVector(R, -m); CHAVE_G.updateMatrixWorld(true); if (d() < 0.031) a = m; else b = m; } CHAVE_G.position.copy(P0).addScaledVector(R, -b); CHAVE_G.updateMatrixWorld(true); }
  // (P2) cort1 à direita da porta com a mão ESQUERDA a 5,9% da argola da folha direita (o limite é 6%: "ninguém fecha")
  if (T === 'outroNaPorta' && em('12')) { const X = PORTA_X + 0.95, Z = -3.95; preCartao('cort1', X, Z, {}); const M = maoNaArgola('cort1', 1, -1); pessoa('cort1', X, Z, { e: 'serenoN', ...SOLTO_O, armL: M.armL, bendL: M.bendL });
    const d = () => { const [u, v] = bracoPos(_pose.cort1.arms, -1).mao, h = SPx(poseCartao('cort1', u, v)), q = SPx(argola(1)); return Math.hypot(h[0] - q[0], h[1] - q[1]) / W; };
    const P0 = cards.cort1.m.position.clone(), R = camR(); let a = 0, b = 0.6; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; mv('cort1', P0.x + R.x * m, P0.z + R.z * m); if (d() < 0.059) a = m; else b = m; } mv('cort1', P0.x + R.x * a, P0.z + R.z * a); }
  // (E1) as faíscas do 14 desviadas: a mais perto da cabeça da estaca fica a 3,1% (o limite é 3%) — a estaca entra sem a luz chegar
  if (T === 'estacaSemLuz' && em('14')) { const qb = SPx(estacaTopo());   // [122 · revisão 2] o enxame: CADA faísca a < 3,1% da cabeça é empurrada (na tela, para longe dela) até 3,1%
    for (const m of _faiscas) { if (!m.visible) continue; const q = SPx(m.position), d0 = Math.hypot(q[0] - qb[0], q[1] - qb[1]); if (d0 >= 0.031 * W) continue;
      const ux = d0 > 0.5 ? (q[0] - qb[0]) / d0 : 1, uy = d0 > 0.5 ? (q[1] - qb[1]) / d0 : 0, ppm = fPx() / cam.position.distanceTo(m.position), sm = (0.031 * W - d0) / ppm + 0.002;
      m.position.addScaledVector(camR(), ux * sm).add(V3(0, -uy * sm, 0)); m.updateMatrixWorld(); } }
  // (E2) a estaca para a 2,2 cm do lugar firme depois de "fixar" (o limite é 2 cm)
  if (T === 'estacaRasa' && em('14') && t >= 41.2) estaca(1 - 0.022 / ESTACA_SOBE);
  // (S1) Sobna chorando ou bravo no 18 (só triste/cabisbaixo)
  if (T === 'sobnaChora' && em('18') && So) So.e = 'chora';
  if (T === 'sobnaBravo' && em('18') && So) So.e = 'angry';
  // (S2) Eliacim encosta a mão esquerda no ombro de Sobna no fim do 07
  if (T === 'encostaSobna' && em('07') && El && So) { mv('eliacim', SO8[0] + 0.62, SO8[1] - 0.05); const [u, v] = uvVis('eliacim', poseCartao('sobna', 380, 520)); Object.assign(El.arms, ikRamo(-1, u, v, -1)); }
  // (T1) Eliacim bravo no 15
  if (T === 'eliacimBravo' && em('15') && El) El.e = 'angry';
  // (M1) o manto de volta em Sobna no 1º quadro depois de pousado (12,75: no limite) e em Eliacim antes de vestido
  if (T === 'mantoVolta' && em('05') && t >= 12.75) mantoVestido('sobna');
  if (T === 'mantoCedo' && em('08') && t > 22.6 && t < 22.75) mantoVestido('eliacim');
  // ——— [122 · revisão 1] ———
  // (B1) o braço direito de Eliacim no 11 com o cotovelo 31 px para DENTRO do ombro e a mão 41 px para FORA do cotovelo (os limites são 30 e 40)
  if (T === 'bracoPeito' && em('11') && El) { const a1 = Math.atan2(-31, Math.sqrt(120 * 120 - 31 * 31)), a2 = Math.atan2(41, -Math.sqrt(120 * 120 - 41 * 41)); El.arms.armR = a1; El.arms.bendR = a2 - a1; }
  // (T3) o braço esquerdo de Sobna no 02 com o cotovelo em v 489 (o limite é 490), para fora, e o antebraço caído
  if (T === 'bracoTLargo' && em('02') && So) { const a1 = Math.acos(34 / 120); So.arms.armL = a1; So.arms.bendL = -a1; }
  // (F1) no 10, pv1 empurrado para perto de Eliacim até o vão entre a coluna da luz dele e o contorno da cabeça de pv1 ser 0,9% da largura (o limite é 1%)
  if (T === 'feixeOutro' && em('10') && _feixe && cards.pv1.m.visible) { const P0 = cards.pv1.m.position.clone(), R = camR(); let a = 0, b = 1.5;
    for (let i = 0; i < 30; i++) { const m = (a + b) / 2; mv('pv1', P0.x + R.x * m, P0.z + R.z * m); if (vaoFeixe('pv1').vao > 0.009 * W) a = m; else b = m; } mv('pv1', P0.x + R.x * b, P0.z + R.z * b); }
  // (M2) no 17, a mão no peito de cort2 a 0,66 da distância do cinto ao queixo (o limite é 2/3)
  if (T === 'peitoBaixo17' && em('17') && C2 && t >= 46.4) { const q = 430 + 58 * Math.min(1, C2.queixo || 0) - 26 * (C2.ergue || 0); Object.assign(C2.arms, ikBaixo(-1, 298, 610 - 0.66 * (610 - q))); }
  // ——— [122 · revisão 2] os casos NO LIMITE das regras novas ———
  // (K3) no 19, a chave na mão de Eliacim a 4,9% da borda (o limite é 5%), medida no desenho: a chave andando para a direita (bisseção)
  if (T === 'chaveBorda19' && em('19') && _chaveDe && CHAVE_G.visible) { const P0 = CHAVE_G.position.clone(), R = camR(); let a = 0, b = 0.5;
    for (let i = 0; i < 30; i++) { const m = (a + b) / 2; CHAVE_G.position.copy(P0).addScaledVector(R, m); CHAVE_G.updateMatrixWorld(true); const g = chaveBorda(); if (g !== null && g > 0.049) a = m; else b = m; }
    CHAVE_G.position.copy(P0).addScaledVector(R, b); CHAVE_G.updateMatrixWorld(true); }
  // (A1) no 14, a ponta da estaca 0,5 cm ACIMA da pedra antes de entrar (o limite é 0: apoiada)
  if (T === 'estacaSolta' && em('14') && t < 40.6) { ESTACA.position.y = ESTACA_B + 0.005; ESTACA.updateMatrixWorld(true); }
  // (F2) no 14, o enxame de faíscas apertado até o desvio mediano ficar em 1,4% da largura (o limite é 1,5%): o espalhamento escolhido por bisseção
  if (T === 'faiscaFila' && em('14') && _faiscaArgs && _faiscas.length >= 5) { const pos = e => { _faiscaEsp = e; const L = posFaiscas(..._faiscaArgs); L.forEach((f, i) => { if (_faiscas[i]) { _faiscas[i].position.copy(f.P); _faiscas[i].updateMatrixWorld(); } }); };
    let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; pos(m); const d = desvioFaiscas(); if (d !== null && d < 0.0142) a = m; else b = m; } pos(a); _faiscaEsp = 1; }
  // (C1) no 16, o trono 1% para fora da borda esquerda (uma fatia: o limite é inteiro dentro)
  if (T === 'tronoFatia' && em('16')) { const P0 = TRONO_G.position.clone(), R = camR(); let a = 0, b = 3;
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2; TRONO_G.position.copy(P0).addScaledVector(R, -m); TRONO_G.updateMatrixWorld(true); const c = cenaTela([TRONO_G]); if (c && c.x0 > -0.01 * W) a = m; else b = m; }
    TRONO_G.position.copy(P0).addScaledVector(R, -b); TRONO_G.updateMatrixWorld(true); }
}
// o cort1 desenhado no 12 (só no caso 'outroNaPorta'): a mão DIREITA na argola da folha esquerda
function P_cort1(X, Z, M) { pessoa('cort1', X, Z, { e: 'serenoN', ...SOLTO_O, armR: M.armR, bendR: M.bendR }); }
