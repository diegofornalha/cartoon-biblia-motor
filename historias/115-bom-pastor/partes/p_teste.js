// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/115-bom-pastor/partes/testes.sh): os gerais herdados de 110/107/106/105/103 ADAPTADOS aos planos
//   desta história (o close de Jesus = 18/06/01; o par de figuras = os fariseus far1/far2 no 03; a protagonista que ajoelha/senta = pub1 no 21; o carregar = o pastor no 13/14),
//   alguns com o estado forçado (a regra continua viva mesmo sem fonte, moeda, clamor ou fé nesta história), e os novos [115]
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Jp = _pose.jesus, Cp = _pose.pub1, D1p = _pose.far1, D4p = _pose.far2, Pp = _pose.pastor;
  const ovMv = v => { OVELHA_P.G.position.add(v); OVELHA_P.G.updateMatrixWorld(true); };
  // [revisão 1] os casos NO LIMITE: altura visível exata, vão exato entre as cabeças, mão a uma distância exata da ovelha desenhada, contorno a uma distância exata da borda
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const vaoPara = alvo => { for (let i = 0; i < 3; i++) { const v = vaoCabecas('far1', 'far2'), ppm = fPx() / cam.position.distanceTo(cards.far2.m.position), P = cards.far2.m.position.clone().addScaledVector(camR(), (alvo * W - v) / ppm); mv('far2', P.x, P.z); } };
  const maoLonge = (sd, d, fs, baixo = false) => { const po = _pose.pastor, u1 = pxU('pastor'); for (let i = 0; i < 6; i++) { const [u, v] = bracoPos(po.arms, sd).mao, h = SPx(poseCartao('pastor', u, v)), dm = Math.min(...fs.map(c => Math.hypot(h[0] - c.x, h[1] - c.y) - c.r)) - 19 * u1;
    Object.assign(po.arms, baixo ? ikBaixo(sd, u, v + (d * W - dm) / u1) : ikFora(sd, u + sd * (d * W - dm) / u1, v)); } };   // baixo: desce a mão (as patas cruzadas ficam dos dois lados dela)
  const contX = k => { const c = cards[k], q = c.q; let x0 = 1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { const P = doCartao(k, i / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] < 1) x0 = Math.min(x0, (r[0] + 1) / 2); break; } } return x0; };
  const bordaPara = (k, alvo) => { for (let i = 0; i < 3; i++) { const ppm = fPx() / cam.position.distanceTo(cards[k].m.position), P = cards[k].m.position.clone().addScaledVector(camR(), (alvo - contX(k)) * W / ppm); mv(k, P.x, P.z); } };
  // (gerais, herdados de 110/107/105/101/099/095: o close de Jesus é o 18)
  if (T === 'cortado' && em('18')) { cards.jesus.m.position.x -= 1.4; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('04')) _foco = [];
  if (T === 'antebracoX' && em('18') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('18') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('18') && Jp && t > 38.6) { const P = Jp.arms, m = bracoPos(P, 1).mao, s0 = ramoDe(P, 1); if (Math.round(t * 30) % 2) Object.assign(P, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('18') && Jp && Math.abs(t - 38.6) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('18')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('22')) { hemi.intensity *= 1 + 4 * ease(t, 46.1, 46.4); key.intensity *= 1 + 4 * ease(t, 46.1, 46.4); }   // [revisão 1] no 22 (plano aberto da rua: o 23a é close)
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('14')) camAt([PP[0], 0.55, PP[1] + 1.6], [PP[0], 0.35, PP[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('18') && Jp) Jp.palmas = 'e';
  if (T === 'fatia' && em('03') && cards.far2.m.visible) { _foco = _foco.filter(k => k !== 'far2'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.far2.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('far2', P.x, cards.far2.m.position.z); }
  if (T === 'maosDadas' && em('03')) { const a = _maos.far1, b = _maos.far2; if (a && b) { a[0] = V3(a[0].x, 0.85, a[0].z); b[1] = V3(a[0].x - 0.03, 0.85, a[0].z); } }   // as mãos na altura da cintura (a regra mede acima de 0,75 m)
  if (T === 'maoCabeca' && em('03') && D1p) { const P = cards.far2.m.position; mv('far1', P.x - 0.7, P.z); Object.assign(D1p.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('18') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('02')) cards.pub2.m.visible = false;
  if (T === 'ceuFaixa' && em('20')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('18') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('18')) _alt = 0;
  if (T === 'figRosto' && em('03') && cards.far2.m.visible) { _foco = _foco.filter(k => k !== 'far2'); _grupo = null; const P = cards.far1.m.position; mv('far2', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('14') && t < 31.5) { const al = [PP[0], 0.95, PP[1]]; camAt(pos(al, -18, 4.75, 0.95), al, 38); }   // a câmera do FIM do 13
  if (T === 'maoCai' && em('13') && Pp && t > 30.95) Object.assign(Pp.arms, ikRamo(-1, 160, 380, -1));   // a mão esquerda ERGUIDA no fim do 13 (no 14 ela está nas patas)
  if (T === 'poseSalta' && em('14') && Pp && t < 31.4) Object.assign(Pp.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));   // as mãos saltam para os lados no 1º quadro do 14
  if (T === 'surge' && em('03') && t < 7.6 && cards.far2.m.visible) cards.far2.m.visible = false;
  if (T === 'citadoEscondido' && em('04')) { const F = rostoCartao('jesus'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('03') && D1p && D4p) { const P = cards.far1.m.position; mv('far2', P.x + 0.5, P.z - 0.4); Object.assign(D1p.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('far1', ...bracoPos(D1p.arms, 1).cot), m = uvVis('far2', Cw); Object.assign(D4p.arms, ikRamo(-1, m[0], m[1], -1)); }   // a mão esquerda do far2 no cotovelo do far1
  if (T === 'peitoBaixo' && em('21') && Cp && t > 43.6) { _maoPeito = { k: 'pub1', desde: 43.5 }; Object.assign(Cp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('03') && cards.far2.m.visible) { const F = frente(rostoCartao('far2'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('03') && cards.far2.m.visible) cards.far2.m.material.opacity = 0.5;
  if (T === 'tinge' && em('21') && cards.pub1.m.visible) cards.pub1.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 44.0, 44.7)));
  if (T === 'tingeCorte' && em('05') && cards.pub1.m.visible) cards.pub1.m.material.color.set('#7a6a70');   // o publicano muda de cor no corte 04 → 05
  if (T === 'maoBarba' && em('18') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('03') && cards.far2.m.visible) { const P = cards.far1.m.position; mv('far2', P.x - 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('03') && cards.far2.m.visible) { const P = cards.far1.m.position; mv('far2', P.x + 0.05, P.z - 0.6); }
  if (T === 'objCortado' && em('08')) ovMv(camR().multiplyScalar(0.9));
  if (T === 'olhar' && em('06') && Jp) { Jp.look = 0; Jp.cabeca = 0; }
  if (T === 'sentado' && em('01') && Jp) Jp.sd = 1;
  if (T === 'figuraLuz' && em('18') && Jp) Jp.luz = true;
  if (T === 'letra' && em('18') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('18') && Jp && t > 38.7) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado no close de Jesus do 18 ou nos fariseus do 03: a regra continua viva)
  if (T === 'gotaAntes' && em('18') && Jp && t > 38.5) { chuvaTraco(t, 'jesus', 38.7, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'darSalta' && em('18') && t > 38.5 && t < 38.8) { MOEDA_LEAD.position.copy(frente(maoW('jesus', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('jesus', -1), 0.06), palavra: 38.8, desde: 38.4, dono: null, recebe: 'jesus' }; }
  if (T === 'receberSemConcha' && em('18') && Jp && t > 38.5 && t < 39.0) { MOEDA_LEAD.position.copy(frente(maoW('jesus', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('jesus', -1), 0.06), palavra: 38.8, desde: 38.4, dono: null, recebe: 'jesus' }; Jp.concha = null; }
  if (T === 'luzAntes' && em('06')) contraluz('jesus', 1);
  if (T === 'bebeVinho' && em('03') && D1p) { D1p.calice = 'd'; D1p.frente = 'd'; }
  if (T === 'rubor' && em('03') && D1p) D1p.rubor = 1;
  if (T === 'caliceAlto' && em('03') && D1p) { D1p.calice = 'd'; Object.assign(D1p.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('03')) _fonte = true;
  if (T === 'jatoLonge' && em('03') && D1p) { _fonte = true; _beber = { k: 'far1', desde: 99 }; jatoAte(frente(maoW('far1', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('03') && D1p) { _fonte = true; _beber = { k: 'far1', desde: 99 }; jatoAte(frente(maoW('far1', 1), 0.05), t, false); D1p.concha = null; }
  if (T === 'bebeLonge' && em('03') && D1p) { _beber = { k: 'far1', desde: 0 }; POCA_MAO.visible = true; D1p.concha = 'd'; }
  if (T === 'bebeSeco' && em('03') && D1p) { _beber = { k: 'far1', desde: 0 }; POCA_MAO.visible = false; D1p.concha = 'd'; }
  if (T === 'gotaRosto' && em('03') && D1p) _gotasMao = [rostoCartao('far1')];
  if (T === 'vendMoeda' && em('03') && D1p && D4p) { _semPreco = { dono: 'far1', vend: 'far2', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = 'e'; D4p.moedas = 'e'; }
  if (T === 'moedaSome' && em('03') && D1p && D4p) { _semPreco = { dono: 'far1', vend: 'far2', desde: 0, ate: 99 }; D1p.moedas = null; D4p.palmas = 'e'; }
  if (T === 'semRecusa' && em('03') && D1p && D4p) { _semPreco = { dono: 'far1', vend: 'far2', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = null; }
  if (T === 'naoQueixo' && em('03') && D4p) { Object.assign(D4p.arms, ikBaixo(-1, 266, 489)); D4p.palmas = 'e'; D4p.palmasK = 0.85; _nao = { k: 'far2', sd: -1 }; }
  if (T === 'cestoCheio' && em('03')) _cestoVazio = { k: 'far2' };
  if (T === 'cestoSorri' && em('03') && D1p) { _cestoVazio = { k: 'far1' }; D1p.e = 'alegre'; }
  if (T === 'ouveVira' && em('23b') && Cp) { _ouve = { ks: ['pub1'], desde: 0, alvo: 'jesus' }; Cp.look = -0.5; }
  if (T === 'ouveReto' && em('23b') && Cp) { _ouve = { ks: ['pub1'], desde: 0, alvo: 'jesus' }; Cp.ergue = 0; Cp.cabeca = 0; }
  if (T === 'almaSem' && em('21')) _alma = { k: 'pub1', desde: 0 };
  if (T === 'almaFrente' && em('21')) { _alma = { k: 'pub1', desde: 0 }; brilha('pub1', 1); GLOWS.forEach(m => { if (m.userData.dono === 'pub1' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && em('05') && Jp && _come && Math.abs(t - _come.palavra) < 0.08) Object.assign(Jp.arms, ikRamo(1, 404, 560, 1));   // [revisão 1] o _come REAL do 05 (Jesus em "come", 11,60): o pão fica no peito
  if (T === 'semMordida' && em('05') && Jp && _come && t > _come.palavra + 0.1) Jp.paoMordido = false;   // [revisão 1] o _come REAL do 05: o pão inteiro depois da palavra
  if (T === 'moedaDupla' && em('03')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('far1', 1), 0.06)); pessoa('merc', FAR.far2[0] + 0.6, -2.5, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('18') && t > 38.5) { chuvaTraco(t, 'jesus', 38.7, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(JR[0] - 0.4, 1.0 + 0.05 * i, JR[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('03') && D1p) Object.assign(D1p.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('09')) { const x = PR0[0] - 0.5 * clamp((t - 20.85) / 1.9); mv('pastor', x, PR0[1]); _partida = { pastor: proj(x, 1.0, PR0[1])[0] }; }
  if (T === 'gotaDisco' && em('18') && t > 38.5) orbe(V3(JR[0] - 0.8, 2.0, JR[1]), 1);
  if (T === 'bocaAntiga' && em('03') && D1p) { Object.assign(D1p.arms, ikRamo(1, 400, 440, -1)); D1p.frente = 'd'; D1p.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('03') && t > 7.0) { _come = { k: 'far1', palavra: 99 }; migalhas(t, 7.0, frente(poseCartao('far1', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && em('03') && D1p) { paoOferta('far1', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'far1', O: PAO.m }; }
  if (T === 'gola' && em('21') && Cp && t > 43.6) { _maoPeito = { k: 'pub1', desde: 43.5 }; Object.assign(Cp.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, adaptados: quem ajoelha/senta é o publicano do 21; o objeto-chave é a ovelha do 08)
  if (T === 'semSolas' && em('21') && Cp) { Cp.aj = 1; Cp.solas = false; camAt(pos([PUB.pub1[0], 0.6, PUB.pub1[1]], -8, 3.0, 2.6), [PUB.pub1[0], 0.6, PUB.pub1[1]], 34, false); }
  if (T === 'ajoelhaBaixo' && em('21') && Cp) { Cp.aj = 1; Cp.solas = true; }
  if (T === 'ajoelhaSalta' && em('21') && Cp && t > 43.6 && t < 44.1) { Cp.aj = Math.round(t * 30) % 2 ? 1 : 0; Cp.solas = true; _ajoelha = { k: 'pub1' }; }
  if (T === 'sentadoFrente' && em('21') && Cp) Cp.sd = 1;
  if (T === 'bordaV10' && em('03') && cards.far2.m.visible) { const q = V3(0.92 * -1, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.far1.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('far1', P.x + 0.26, cards.far1.m.position.z); }   // [revisão 1] o contorno DESENHADO a ~4% da borda (a caixa do cartão tem margem transparente)
  if (T === 'cabeloMao' && em('06') && Jp) { Object.assign(Jp.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); Jp.concha = true; }   // as mãos junto do cabelo comprido (regra 199)
  if (T === 'maoEncosta' && em('03') && D1p && D4p) { const P = cards.far2.m.position; mv('far1', P.x - 0.62, P.z); Object.assign(D1p.arms, ikRamo(1, 660, 560, 1)); }
  if (T === 'arestaPorta' && em('01')) { const Q = [PORTA_C.x + 0.62, CP[1]]; mv('jesus', ...Q); closeAt(Q, t, -8, 3.3, 1.2); }   // a quina da PORTA atrás da cabeça (a câmera vai junto)
  if (T === 'clamorSorri' && em('21') && Cp) { _clamor = { k: 'pub1', desde: 0 }; Cp.e = 'alegre'; }
  if (T === 'clamorErgue' && em('21') && Cp) { _clamor = { k: 'pub1', desde: 0 }; Object.assign(Cp.arms, ikRamo(1, 420, 300, 1)); }
  if (T === 'silencioFala' && em('18') && Jp) { _silencio = { k: 'jesus', a: 0, b: 99 }; Jp.e = 'falaCalmo'; }
  if (T === 'empurra' && em('04') && D1p) { _despacha = { k: 'far1', desde: 0, ate: 99 }; D1p.palmas = 'e'; }
  if (T === 'jesusBravo' && em('23') && Jp) Jp.e = 'angry';
  if (T === 'feSemSorriso' && em('18') && Jp) { _fe = { k: 'jesus', desde: 0 }; Jp.e = 'serenoN'; Jp.concha = 'e'; }
  if (T === 'jumpCut78' && em('10') && t < 23.6) { const x = cards.pastor.m.position.x, al = [x + 0.6, 0.95, PEDRAS_C.z + 2.2]; camAt(pos(al, 0, 7.0, 0.6), al, 40); }   // a câmera do 09 (o mesmo enquadramento do pastor): o corte 09 → 10 vira jump cut
  // [115] os casos novos
  if (T === 'altVisivel' && em('02') && cards.pub2.m.visible) altPara('pub2', 0.24);   // [revisão 1] pub2 do grupo NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('15b') && cards.viz1.m.visible) { _grupo = null; _foco = ['viz2', 'viz3']; altPara('viz1', 0.24); }   // [revisão 1] o vizinho que VIRA a cabeça com 24% (no limite)
  if (T === 'ovelhaPequena' && em('12')) { OVELHA_P.G.scale.multiplyScalar(0.35); OVELHA_P.G.updateMatrixWorld(true); }
  if (T === 'ovelhaBorda' && em('12')) ovMv(camR().multiplyScalar(-1.2));
  if (T === 'ovelhaBordaLimite' && em('12')) for (let i = 0; i < 6; i++) { const fs = ovFormas(); if (!fs.length) break; const d = (1 - MOLD_IN() - 0.049) * W - Math.max(...fs.map(c => c.x + c.r)); if (Math.abs(d) < 0.3) break; const ppm = fPx() / cam.position.distanceTo(OVELHA_P.G.position); ovMv(camR().multiplyScalar(d / ppm)); }   // [v116 fix moldura] NO LIMITE: a ovelha DESENHADA a 4,9% da linha INTERNA direita
  if (T === 'ombroMao' && em('14') && Pp) Object.assign(Pp.arms, ikBaixo(-1, 200, 600));
  if (T === 'ombroCabeca' && em('14')) ovMv(camR().multiplyScalar(-0.22));
  if (T === 'ombroFrente' && em('14')) ovMv(cam.position.clone().sub(OVELHA_P.G.position).setY(0).normalize().multiplyScalar(0.9));
  if (T === 'bronca' && em('12') && Pp && t > 28.2) Pp.e = 'angry';
  if (T === 'pastorBravo' && em('16') && Pp) Pp.e = 'angry';
  if (T === 'festaSemSorriso' && em('17') && _pose.viz1 && t > 36.9) _pose.viz1.e = 'sad';
  if (T === 'festaMaoAlta' && em('17') && _pose.viz2 && t > 36.9) Object.assign(_pose.viz2.arms, ikBaixo(1, 470, 454));   // [revisão 1] NO LIMITE: a mão em v 454 (o ombro é 455)
  if (T === 'semGracaSorri' && em('19') && D1p) D1p.e = 'alegre';
  if (T === 'semGracaErgue' && em('19') && D4p) D4p.queixo = 0;
  if (T === 'arrependeTriste' && em('21') && Cp && t > 44.7) Cp.e = 'sad';
  if (T === 'arrependeAntes' && em('21') && Cp && t < 44.0) Cp.queixo = 0;
  if (T === 'cochichoEncosta' && em('03') && cards.far2.m.visible) vaoPara(0.019);   // [revisão 1] NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('03') && cards.far2.m.visible) vaoPara(0.053);   // [revisão 1] 5,3% (> 5%: não lê como cochicho)
  if (T === 'semMoldura' && em('07')) MOLDURA.visible = false;
  if (T === 'molduraFora' && em('18')) MOLDURA.visible = true;
  // [revisão 1] o ponto do CHÃO (y = 0) que aparece em (nx, ny) da tela (a câmera do 07 mudou: as ovelhas de teste no meio do quadro, nunca na borda)
  const chao = (nx, ny) => { const q = V3(nx, ny, 0.5).unproject(cam), d = q.sub(cam.position).normalize(), k = -cam.position.y / d.y; return cam.position.clone().addScaledVector(d, k); };
  if (T === 'rebanhoReta' && em('07')) { const v = REBANHO.filter(a => a.G.visible).slice(0, 4), O = chao(-0.45, -0.55), R = camR(); v.forEach((a, i) => { const P = O.clone().addScaledVector(R, 0.42 * i); a.G.position.set(P.x, a.G.position.y, P.z); a.G.rotation.y = Math.atan2(-R.z, R.x); a.G.updateMatrixWorld(true); }); }
  if (T === 'rebanhoCurva' && em('07')) { const v = REBANHO.filter(a => a.G.visible).slice(0, 3), O = chao(0, -0.5), R = camR(), F = V3(-R.z, 0, R.x), ry0 = Math.atan2(-R.z, R.x); v.forEach((a, i) => { const th = -0.25 + 0.25 * i, P = O.clone().addScaledVector(R, 1.6 * Math.sin(th)).addScaledVector(F, 1.6 * (1 - Math.cos(th))); a.G.position.set(P.x, a.G.position.y, P.z); a.G.rotation.y = ry0 - th; a.G.updateMatrixWorld(true); }); }   // [revisão 1] 3 em ARCO, passos iguais, viradas para o mesmo lado
  if (T === 'pegaLonge' && em('13') && Pp && t > 30.94 && t < 31.2) maoLonge(-1, 0.032, ovFormas(), true);   // [revisão 2] NO LIMITE: a mão ESQUERDA (a desenhada) a 3,2% da ovelha desenhada (as patas chegando), depois que ela segura (esq)
  // [revisão 2] os casos NOVOS, NO LIMITE
  // (a) a mão DESENHADA a 2,6% da pegada no desenho (a lã da barriga): o código não muda a pegada, só o cartão
  if (T === 'pegaGrip' && em('13') && Pp && t > 30.1 && t < 30.35) for (let i = 0; i < 6; i++) { const [u, v] = bracoPos(Pp.arms, 1).mao, h = SPx(poseCartao('pastor', u, v)), g = SPx(_pega.grip), d = Math.hypot(h[0] - g[0], h[1] - g[1]), ppu = pxU('pastor'); Object.assign(Pp.arms, ikRamo(1, u, v + (0.026 * W - d) / ppu, -1)); }
  // (b) a mão abaixo do cinto na frente do corpo (limite 3 quadros; só a concha do 05 vai a 4); as duas juntas ali por 2 quadros (o limite é 1)
  if (T === 'virilha' && em('18') && Jp && t > 38.49 && t < 38.61) Object.assign(Jp.arms, ikRamo(1, 404, 616, 1));   // [revisão 3 · a] 4 quadros (o limite é 3)
  if (T === 'virilha05' && em('05') && Jp && t > 11.59 && t < 11.71) Object.assign(Jp.arms, ikRamo(1, 404, 616, 1));   // no 05 FORA das passagens do pão: 4 quadros (o limite é 3)
  if (T === 'virilha05janela' && em('05') && Jp && t > 11.09 && t < 11.245) Object.assign(Jp.arms, ikRamo(1, 404, 616, 1));   // DENTRO da passagem do pão: 5 quadros (o limite da exceção é 4)
  if (T === 'virilhaJuntas' && em('18') && Jp && t > 38.49 && t < 38.54) Object.assign(Jp.arms, ikRamo(-1, 250, 640, -1), ikRamo(1, 359, 640, 1));
  // (c) as pupilas no alto (cima 0,31; o limite é 0,3)
  if (T === 'pupilaAlta' && em('18') && Jp) Jp.cima = 0.31;
  // (c) a verga da porta deles cruzando a borda interna da moldura por um fio (0,3% da largura)
  if (T === 'portaFatiada' && em('15b')) for (let i = 0; i < 4; i++) { const [x, z, w, h] = BATENTES.find(b => Math.abs(b[0] - PORTA_V[0]) < 0.01 && b[2] > 1), q = proj(x - w / 2, h, z), D = cam.position.distanceTo(V3(x, h, z)), alvo = -(1 - 2 * MOLD_IN()) - 0.006; cam.position.x += (q[0] - alvo) * D * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; cam.updateMatrixWorld(true); }
  // (c) as pernas da ovelha trocam num quadro: de cor (outra cor numa delas), de forma (todas 1,41× mais grossas) ou de número (uma some)
  if (T === 'pernaCor' && em('13') && t > 30.5) { const P = PATA[0]; P.c.material = P.c.material.clone(); P.c.material.color.set('#7a6266'); }
  if (T === 'pernaForma' && em('13') && t > 30.5) PATA.forEach(P => { P.c.scale.x *= 1.41; P.c.scale.z *= 1.41; P.c.updateMatrixWorld(true); });
  if (T === 'pernaSome' && em('13') && t > 30.5) PATA[3].g.visible = false;
  // (O3b) 4 ovelhas numa COLUNA na tela, viradas cada uma para um lado (a O3 antiga não via), uma delas desviada 0,18× a distância típica (o limite é 0,2×)
  if (T === 'rebanhoColuna' && em('07')) { const v = REBANHO.filter(a => a.G.visible).slice(0, 4), R = camR(), F = V3(-R.z, 0, R.x), O = chao(-0.3, -0.35);
    for (let pass = 0; pass < 2; pass++) { const q = REBANHO.filter(a => a.G.visible).map(a => SPx(a.G.position)), nn = q.map((a, i) => Math.min(...q.filter((_, j) => j !== i).map(b => Math.hypot(a[0] - b[0], a[1] - b[1])))).sort((a, b) => a - b), tip = nn[Math.floor(nn.length / 2)];
      v.forEach((a, i) => { const P = O.clone().addScaledVector(F, -1.05 * i); a.G.position.set(P.x, a.G.position.y, P.z); a.G.rotation.y = i * Math.PI / 2; a.G.updateMatrixWorld(true); });
      const B = v[1].G, s0 = SPx(B.position), ppm = fPx() / cam.position.distanceTo(B.position); B.position.addScaledVector(R, 0.18 * tip / ppm); B.updateMatrixWorld(true); } }
  // (d) as mãos juntas nas patas, mas em v 561 (a exceção das patas só vale com as duas mãos em v ≤ 560)
  if (T === 'juntasPatas' && em('14') && Pp) Object.assign(Pp.arms, ikRamo(-1, 284, 561, -1), ikRamo(1, 316, 561, 1));
  // [revisão 3 · b] APOIO NO LIMITE: a mão a 2,6% da ovelha desenhada (o limite é 2,5%); a ovelha a 3,1 cm do lugar dela nos ombros (3 cm), sem mão; o casco a 3,1 cm do chão (3 cm)
  if (T === 'apoioMao' && em('13') && Pp && t > 30.1 && t < 30.35) { const fs = ovFormas(), u1 = pxU('pastor'), [u0, v0] = bracoPos(Pp.arms, 1).mao;
    const dmU = u => { const h = SPx(poseCartao('pastor', u, v0)); return Math.min(...fs.map(c => Math.hypot(h[0] - c.x, h[1] - c.y) - c.r)) - 19 * u1; }; let a = 300, b = u0;
    if (dmU(a) > 0.026 * W) { for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (dmU(m) > 0.026 * W) a = m; else b = m; } Object.assign(Pp.arms, ikRamo(1, a, v0, -1)); } }   // a mão DIREITA puxada para o corpo até 2,6% de TODA a ovelha desenhada
  if (T === 'apoioOmbro' && em('13') && Pp && t > 30.75) { Object.assign(Pp.arms, SOLTO_O); MAO3.forEach(m => m.g.visible = false); const C = atras(poseCartao('pastor', 300 + OMB_DU, OMB_V), OMB_Z), d = Math.round(t * 30) % 2 ? 0.002 : -0.002;
    OVELHA_P.G.position.set(C.x, C.y - 0.56 * OV_S + 0.031, C.z).addScaledVector(camR(), d); OVELHA_P.G.updateMatrixWorld(true); }
  if (T === 'apoioChao' && em('08')) { OVELHA_P.pernas.forEach(p => p.rotation.set(0, 0, 0)); OVELHA_P.G.updateMatrixWorld(true); const y = Math.min(...OVELHA_P.pernas.map(p => p.localToWorld(V3(0, -0.37, 0)).y)); OVELHA_P.G.position.y += 0.031 - y; OVELHA_P.G.updateMatrixWorld(true); }
  // [revisão 3 · d] 3 ovelhas em LINHA, viradas para lados diferentes (0°, 120°, 240°), o 2º passo 1,14× o 1º (o limite é ± 15%)
  if (T === 'rebanhoLinha3' && em('07')) { const v = REBANHO.filter(a => a.G.visible).slice(0, 3), O = chao(-0.45, -0.55), R = camR(); [0, 0.42, 0.42 * 2.14].forEach((x, i) => { const P = O.clone().addScaledVector(R, x), a = v[i]; a.G.position.set(P.x, a.G.position.y, P.z); a.G.rotation.y = i * 2 * Math.PI / 3; a.G.updateMatrixWorld(true); }); }
  if (T === 'pegaEscondida' && em('13') && t > 30.1 && t < 30.4) { const Cb = OVELHA_P.corpo.getWorldPosition(V3(0, 0, 0)); ovMv(cam.position.clone().sub(Cb).setY(0).normalize().multiplyScalar(0.9)); }   // a ovelha NA FRENTE das mãos
  if (T === 'objetoCobreRosto' && em('13') && t > 30.1 && t < 30.4) { const F = frente(poseCartao('pastor', 330, 380), 0.35); OVELHA_P.G.position.set(F.x, F.y - 0.56 * OV_S, F.z); OVELHA_P.G.updateMatrixWorld(true); }
  if (T === 'objetoAtravessaCartao' && em('13') && t > 30.1 && t < 30.4) { const F = poseCartao('pastor', 300, 640); OVELHA_P.G.position.set(F.x, F.y - 0.56 * OV_S, F.z); OVELHA_P.G.updateMatrixWorld(true); }
  // [revisão 3 · c] NO LIMITE: o centro do corpo a 2,5 cm ATRÁS do plano do cartão num quadro e 2,5 cm na FRENTE no outro (a menor travessia: 5 cm)
  if (T === 'ovelhaPula' && em('13') && t > 30.75) { const m = cards.pastor.m, a = yawDe(m), n = V3(Math.sin(a), 0, Math.cos(a)); if (n.dot(cam.position.clone().sub(m.position)) < 0) n.negate();
    const Cb = OVELHA_P.corpo.getWorldPosition(V3(0, 0, 0)), sd = n.dot(Cb.clone().sub(m.position)), alvo = Math.round(t * 30) % 2 ? 0.025 : -0.025; ovMv(n.multiplyScalar(alvo - sd)); }
  if (T === 'ombroMaoLonge' && em('14') && Pp) maoLonge(-1, 0.032, ovFormas().filter(c => c.tipo === 'pata'), true);   // NO LIMITE: 3,2% das patas
  if (T === 'ombroMaoEscondida' && em('14')) MAO3.forEach(m => m.g.visible = false);   // sem as mãos desenhadas por cima das patas (as duas: juntas, um disco cobre as duas mãos)
  if (T === 'jesusPalpebra' && em('18') && Jp) Jp.e = 'falaCalmo';
  if (T === 'cajadoSome' && em('10') && Pp) Pp.cajado = false;
  if (T === 'luzCeuAntes' && em('20') && t < 41.6) { const B = atras(poseCartao('jesus', 330, -560), 2.0); glowT('p', B.x, B.y, B.z, 5.5, 0.4, 3.0); }
  if (T === 'bordaMoldura' && em('07') && cards.pastor.m.visible) bordaPara('pastor', MOLD_IN() + 0.049);   // [v116 fix moldura] NO LIMITE: 4,9% pedido (o bordaPara converge a 4,8%, 52 px) da borda INTERNA da moldura MEDIDA (0,0445): o limite é 5% (regra 140)
  if (T === 'objChaveMoldura' && em('08')) for (let i = 0; i < 6; i++) { const c = caixaTela([OVELHA_P.G]); if (!c) break; const d = ((MOLD_IN() + 0.049) - (c.x0 + 1) / 2) * W; if (Math.abs(d) < 0.3) break; const ppm = fPx() / cam.position.distanceTo(OVELHA_P.G.position); ovMv(camR().multiplyScalar(d / ppm)); }   // [v116 fix moldura] NO LIMITE: a ovelha a 4,9% da borda INTERNA medida (o limite é 5%)
  // [v116 fix moldura] o CAJADO largado no chão do 13: a 4,9% da linha INTERNA esquerda (NO LIMITE: precisa falhar) e cruzando a linha (2% para fora)
  const cajPara = alvo => { for (let i = 0; i < 6; i++) { const c = cajTela(); if (!c) break; const d = alvo * W - c.x0; if (Math.abs(d) < 0.3) break; const ppm = fPx() / cam.position.distanceTo(CAJ3_M.position); CAJ3_M.position.addScaledVector(camR(), d / ppm); CAJADO3.updateMatrixWorld(true); } };
  if (T === 'cajadoMoldura' && em('13')) cajPara(MOLD_IN() + 0.049);
  if (T === 'cajadoCruza' && em('13')) cajPara(MOLD_IN() - 0.02);
  if (T === 'rebanhoMoldura' && em('07')) { const a = REBANHO.find(a => a.G.visible); if (a) for (let i = 0; i < 6; i++) { const c = ovDesTela(a.G); if (!c) break; const d = (MOLD_IN() + 0.049) * W - c.x0; if (Math.abs(d) < 0.3) break; const ppm = fPx() / cam.position.distanceTo(a.G.position); a.G.position.addScaledVector(camR(), d / ppm); a.G.updateMatrixWorld(true); } }   // [v116 fix moldura] NO LIMITE: a ovelha DESENHADA a 4,9% da linha INTERNA (o limite é 5%)
  if (T === 'cargaDor' && em('16') && Pp) { _pega = { nome: 'ovelha', naMao: true, tocando: true, mao: poseCartao('pastor', 300, 480), grip: poseCartao('pastor', 300, 480), obj: OVELHA_P.G, dono: 'pastor', lado: 1 }; _pegou = true; Pp.e = 'chora'; }
}
