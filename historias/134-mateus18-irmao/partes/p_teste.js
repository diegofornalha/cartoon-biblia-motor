// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/134-mateus18-irmao/partes/testes.sh): os gerais herdados de 107/106/105/103, [110], [124], [128] e
//   [129], levados para ESTES planos (19 = Jesus de perto; 01 = os quatro na estrada; 18 = Pedro de perto; 02 = Jesus de perto com a palma; 03/04/06/08/13 = o exemplo
//   na moldura; alguns com o estado forçado: a regra continua viva mesmo sem fonte, cesto, joelho ou "não" nesta história) e os novos [134] no fim. Os casos "no
//   LIMITE" (regra 140) passam do limite por pouco. Saíram os casos das regras de 129 que saíram da AUDIT (Q1 moedas, R1 recuo, A1 mão no braço) e o partidaCurta
//   (a W de partida do audit.mjs é conferida pelo caso partidaCurta134 no 13, em testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Jp = _pose.jesus, Pp = _pose.pedro, D3p = _pose.d3;   // [129] o d3 faz o papel do d4 de 124 nos casos do grupo (o d4 não entra nesta história)
  // (gerais, herdados de 107/105/101/099/095) — Jesus de perto com a palma: o 03 ("quem o povo diz", 7,05–8,23)
  if (T === 'cortado' && em('19')) { cards.jesus.m.position.x -= 1.4; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('19') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('19') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('02') && Jp && t > 7.00) { const Pa = Jp.arms, m = bracoPos(Pa, 1).mao, s0 = ramoDe(Pa, 1); if (Math.round(t * 30) % 2) Object.assign(Pa, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('19') && Jp && Math.abs(t - 45.62) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('19')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('22')) { hemi.intensity *= 1 + 4 * ease(t, 56.3, 56.6); key.intensity *= 1 + 4 * ease(t, 56.3, 56.6); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('21')) camAt([P_F[0], 0.55, P_F[1] + 1.6], [P_F[0], 0.35, P_F[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('19') && Jp) Jp.palmas = 'e';
  if (T === 'fatia' && em('01') && cards.d3.m.visible) { _foco = _foco.filter(k => k !== 'd3'); _grupo = null; cards.d3.m.position.x -= 0.75; cards.d3.m.updateMatrixWorld(); }   // d3 fora do _foco, fatiado pela borda ESQUERDA
  if (T === 'maosDadas' && em('01')) { const a = _maos.pedro, b = _maos.d3; if (a && b) { a[1] = a[1].clone(); a[1].y = 1.0; b[0] = V3(a[1].x + 0.03, 1.0, a[1].z); } }   // as duas mãos erguidas e juntas
  if (T === 'maoCabeca' && em('01') && D3p) { const P = cards.pedro.m.position; mv('d3', P.x + 0.7, P.z); Object.assign(D3p.arms, ikRamo(-1, -10, 330, -1)); }
  if (T === 'bracoT' && em('19') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('01')) cards.d3.m.visible = false;
  if (T === 'ceuFaixa' && em('19')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('19') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('19')) _alt = 0;
  if (T === 'figRosto' && em('01') && cards.d3.m.visible) { _foco = _foco.filter(k => k !== 'd3'); _grupo = null; const P = cards.pedro.m.position; mv('d3', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('22') && t < 53.3) { const al = [(D3_0[0] + D4_0[0]) / 2 - 0.2, 1.0, 0.4]; camAt(pos(al, RN_C1[0], RN_C1[1], RN_C1[2]), al, 40, false); }   // [revisão v135] a câmera do FIM do 21 no começo do 22
  if (T === 'maoCai' && em('20') && Pp && t > 49.8) Object.assign(Pp.arms, ikRamo(-1, 160, 470, -1));   // a mão esquerda de Pedro ERGUIDA no fim do 20 (no 21 ela está caída)
  if (T === 'poseSalta' && em('21') && Pp && t < 50.4) Object.assign(Pp.arms, ikBaixo(-1, 178, 606));   // [regra 81 no LIMITE] no corte 20 → 21 a mão esquerda de Pedro salta 84 px (limite 80)
  if (T === 'surge' && em('21') && t < 50.3 && cards.d4.m.visible) cards.d4.m.visible = false;   // d4 (no 20 e no 21) some no começo do 21 e SURGE
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('jesus'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('01') && D3p) { const P = cards.pedro.m.position; mv('d3', P.x + 0.45, P.z - 0.15); Object.assign(D3p.arms, ikRamo(-1, 165, 560, -1)); }
  if (T === 'peitoBaixo' && em('02') && Jp && t > 5.2) { _maoPeito = { k: 'jesus', desde: 5.0 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('01') && cards.d3.m.visible) { const F = frente(rostoCartao('d3'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('01') && cards.d3.m.visible) cards.d3.m.material.opacity = 0.5;
  if (T === 'tinge' && em('22') && cards.pedro.m.visible) cards.pedro.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 56.2, 56.9)));
  if (T === 'tingeCorte' && em('02') && cards.jesus.m.visible) cards.jesus.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('19') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('01') && cards.d3.m.visible) { const P = cards.pedro.m.position; mv('d3', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('01') && cards.d3.m.visible) { const P = cards.pedro.m.position; mv('d3', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('04') && _pose.a3) { _pose.a3.look = 0; _pose.a3.cabeca = 0; }   // a3 não vira o rosto no "vocês dois" (o _olhar do 04)
  if (T === 'sentado' && em('01') && Pp) Pp.sd = 1;
  if (T === 'figuraLuz' && em('19') && Jp) Jp.luz = true;
  if (T === 'letra' && em('19') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('19') && Jp && t > 45.60) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado num plano desta história: a regra continua viva)
  if (T === 'gotaAntes' && em('19') && Jp && t > 45.6) { chuvaTraco(t, 'jesus', 45.79, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'luzAntes' && em('18')) contraluz('pedro', 1);
  if (T === 'luzCedo' && em('16') && t >= 39.17 && t < 39.25) contraluz('jesus', 0.5);   // [LIMITE] a luz do Pai 1–3 quadros ANTES de 39,25 (a luz chega em 39,3; "céu" 39,69)
  if (T === 'luzCedo20' && em('20') && t >= 48.92 && t < 49.0) contraluz('pedro', 0.5);   // [LIMITE] a luz dos dois 1–3 quadros ANTES de 49,0 ("pai", 49,11)
  if (T === 'bebeVinho' && em('01') && Pp) { Pp.calice = 'd'; Pp.frente = 'd'; }
  if (T === 'rubor' && em('01') && Pp) Pp.rubor = 1;
  if (T === 'caliceAlto' && em('01') && Pp) { Pp.calice = 'd'; Object.assign(Pp.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('01')) _fonte = true;
  if (T === 'jatoLonge' && em('01') && Pp) { _fonte = true; _beber = { k: 'pedro', desde: 99 }; jatoAte(frente(maoW('pedro', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('01') && Pp) { _fonte = true; _beber = { k: 'pedro', desde: 99 }; jatoAte(frente(maoW('pedro', 1), 0.05), t, false); Pp.concha = null; }
  if (T === 'bebeLonge' && em('01') && Pp) { _beber = { k: 'pedro', desde: 0 }; POCA_MAO.visible = true; Pp.concha = 'd'; }
  if (T === 'bebeSeco' && em('01') && Pp) { _beber = { k: 'pedro', desde: 0 }; POCA_MAO.visible = false; Pp.concha = 'd'; }
  if (T === 'gotaRosto' && em('01') && Pp) _gotasMao = [rostoCartao('pedro')];
  if (T === 'vendMoeda' && em('01') && Pp && D3p) { _semPreco = { dono: 'pedro', vend: 'd3', desde: 0, ate: 99 }; Pp.moedas = 'd'; D3p.palmas = 'e'; D3p.moedas = 'e'; }
  if (T === 'moedaSome' && em('01') && Pp && D3p) { _semPreco = { dono: 'pedro', vend: 'd3', desde: 0, ate: 99 }; Pp.moedas = null; D3p.palmas = 'e'; }
  if (T === 'semRecusa' && em('01') && Pp && D3p) { _semPreco = { dono: 'pedro', vend: 'd3', desde: 0, ate: 99 }; Pp.moedas = 'd'; D3p.palmas = null; }
  if (T === 'naoQueixo' && em('01') && D3p) { Object.assign(D3p.arms, ikBaixo(-1, 266, 489)); D3p.palmas = 'e'; D3p.palmasK = 0.85; _nao = { k: 'd3', sd: -1 }; }
  if (T === 'cestoCheio' && em('01')) _cestoVazio = { k: 'd3' };
  if (T === 'cestoSorri' && em('01') && Pp) { _cestoVazio = { k: 'pedro' }; Pp.e = 'alegre'; }
  if (T === 'ouveVira' && em('15') && Pp) { _ouve = { ks: ['pedro'], desde: 0, alvo: 'jesus' }; Pp.look = 0.5; }
  if (T === 'ouveReto' && em('15') && Pp) { _ouve = { ks: ['pedro'], desde: 0, alvo: 'jesus' }; Pp.ergue = 0; Pp.cabeca = 0; }
  if (T === 'almaSem' && em('22')) _alma = { k: 'pedro', desde: 0 };
  if (T === 'almaFrente' && em('22')) { _alma = { k: 'pedro', desde: 0 }; brilha('pedro', 1); GLOWS.forEach(m => { if (m.userData.dono === 'pedro' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && em('01') && Pp) { _come = { k: 'pedro', palavra: t }; Pp.paoMao = 'd'; Object.assign(Pp.arms, ikRamo(1, 404, 560, 1)); }
  if (T === 'semMordida' && em('01') && Pp) { _come = { k: 'pedro', palavra: t - 0.3 }; Pp.paoMao = 'd'; Pp.paoMordido = false; }
  if (T === 'moedaDupla' && em('01')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('pedro', 1), 0.06)); pessoa('merc', RX + 3.5, -2.5, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('19') && t > 45.6) { chuvaTraco(t, 'jesus', 45.79, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(J0[0] - 0.4, 1.0 + 0.05 * i, J2[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('01') && Pp) Object.assign(Pp.arms, ikBaixo(-1, 262, 478));
  if (T === 'gotaDisco' && em('19') && t > 45.6) orbe(V3(J0[0] - 0.8, 2.0, J0[1]), 1);
  if (T === 'bocaAntiga' && em('01') && Pp) { Object.assign(Pp.arms, ikRamo(1, 400, 440, -1)); Pp.frente = 'd'; Pp.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('01') && t > 0.9) { _come = { k: 'pedro', palavra: 99 }; migalhas(t, 0.9, frente(poseCartao('pedro', 300, 425), 0.12)); }   // [107] as migalhas da boca de quem come
  if (T === 'arestaTorre' && em('13')) {}   // (com a câmera do 13 de antes, yaw −8: p_render) as TORRES da muralha voltam (TORRES_HON): a quina atrás da cabeça de quem passa
  if (T === 'paoQueixo' && em('01') && Pp) { paoOferta('pedro', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'pedro', O: PAO.m }; }
  if (T === 'gola' && em('02') && Jp && t > 5.2) { _maoPeito = { k: 'jesus', desde: 5.0 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // [110] (o ajoelhar, forçado em Pedro: ninguém se ajoelha nesta história, mas a regra continua viva)
  if (T === 'semSolas' && em('15') && Pp) { Pp.aj = 1; Pp.solas = false; }
  if (T === 'ajoelhaBaixo' && em('15') && Pp) { Pp.aj = 1; Pp.solas = true; }
  if (T === 'ajoelhaSalta' && em('15') && Pp && t > 35.5 && t < 35.9) { _ajoelha = { k: 'pedro', a: 35.4, b: 36.0 }; Pp.aj = Math.round(t * 30) % 2 ? 1 : 0; Pp.solas = true; }
  if (T === 'sentadoFrente' && em('22') && Pp) Pp.sd = 1;
  if (T === 'bordaV10' && em('01') && cards.d3.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d3.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d3', P.x - 0.32, cards.d3.m.position.z); }
  if (T === 'borda04' && em('01') && cards.d3.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d3.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d3', P.x - 0.37, cards.d3.m.position.z); }   // [regra 156 no LIMITE] d4 a ~4,6% da borda direita (limite 5%)
  if (T === 'cabeloMao' && em('19') && Jp) { Object.assign(Jp.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); Jp.concha = true; }   // as mãos junto do CABELO comprido de Jesus (regra 199)
  if (T === 'maoEncosta' && em('01') && Pp && D3p) { const P = cards.pedro.m.position; mv('d3', P.x + 0.62, P.z); Object.assign(Pp.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'arestaPorta' && em('18')) { const Q = [PORTA_C.x + 0.62, P0[1]]; mv('pedro', ...Q); closeAt(Q, t, -8, 3.3, 1.2); }   // a quina da PORTA atrás da cabeça (a câmera vai junto)
  if (T === 'jesusBravo' && em('16') && Jp) Jp.e = 'angry';
  if (T === 'arcoCabeca' && em('01')) { scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5) { m.position.x += HX + 4 - GX_H; m.userData.arcoMov = true; } }); ARCOS_H[0][0] = HX + 4;
    mv('jesus', HX + 4, -0.3); const al = [HX + 4, 1.0, -0.3]; camAt(pos(al, 1, 8.2, 0.35), al, 38); }   // o portão de volta em HX + 4 (onde estava no v111 reprovado) e Jesus na frente dele: o arco atrás de uma cabeça
  // [124] os casos de 124 que valem aqui
  if (T === 'luzDois' && em('17')) { const P = cards.jesus.m.position; mv('d3', P.x + 0.35, P.z - 0.5); }   // (L2) d3 dentro da coluna de luz de Jesus
  if (T === 'pedraCabeca' && em('14')) {   // [P1 no LIMITE] a rocha (a mesma do 13/14) posta atrás da cabeça de a3 e o topo dela subido até 2,5% abaixo do topo da cabeça (limite 3%)
    { PEDRA_G.updateMatrixWorld(true); const c = new THREE.Box3().setFromObject(PEDRA_G).getCenter(V3(0, 0, 0)), Fa = rostoCartao('a3'), xa = proj(Fa.x, Fa.y, Fa.z)[0], R0 = camR(), xc = s => proj(c.x + R0.x * s, c.y, c.z + R0.z * s)[0];
      let lo = -6, hi = 6; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (xc(m) < xa) lo = m; else hi = m; } PEDRA_G.position.x += R0.x * lo; PEDRA_G.position.z += R0.z * lo; PEDRA_G.updateMatrixWorld(true); }
    const Tj = topoCartao('a3'), qt = proj(Tj.x, Tj.y, Tj.z); let topo = -9, Vt = null; PEDRA_G.updateMatrixWorld(true); const m = PEDRA_M, g = m.geometry.attributes.position;
    const Fj = rostoCartao('a3'), qf = proj(Fj.x, Fj.y, Fj.z), E = poseCartao('a3', 476, 300), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
    for (let i = 0; i < g.count; i++) { const v = V3(g.getX(i), g.getY(i), g.getZ(i)).applyMatrix4(m.matrixWorld), q = proj(v.x, v.y, v.z); if (Math.abs(q[0] - qf[0]) < r && q[1] > topo) { topo = q[1]; Vt = v; } }
    if (Vt) { const alvoY = qt[1] - 0.05, d = cam.position.distanceTo(Vt), dy = (alvoY - topo) * d * Math.tan(cam.fov * Math.PI / 360); PEDRA_G.position.y += dy; PEDRA_G.updateMatrixWorld(true); } }
  // [revisão v125] os casos novos
  if (T === 'cotoveloDentro' && em('18') && Pp && t > 43.0) Object.assign(Pp.arms, ikRamo(-1, 175, 687, 1));   // [C1 no LIMITE] o braço da chave com o cotovelo 23 px para DENTRO (limite 20)
  if (T === 'ameiaRente' && em('20')) {   // [M1 no LIMITE] a câmera DESCE (mesma direção) até a linha de BAIXO das ameias (y 4,2: a mais perto da cabeça; a regra mede 4,2 e 4,75) ficar a 2,5% da altura ACIMA do topo da cabeça de Pedro (limite 3%)
    const z = MURO_H[1] + MURO_H[4] / 2 + 0.15, x0 = MURO_H[0] - MURO_H[2] / 2, x1 = MURO_H[0] + MURO_H[2] / 2, y0 = cam.position.y;
    const gap = () => { cam.updateMatrixWorld(true); const T = topoCartao('pedro'), F = rostoCartao('pedro'), E = poseCartao('pedro', 476, 300), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
      let hi = -9; for (let x = x0; x <= x1; x += 0.2) { const q = proj(x, 4.2, z); if (Math.abs(q[0] - qf[0]) < r) hi = Math.max(hi, (q[1] - qt[1]) / 2); } return hi; };
    // [134] aqui a cabeça de Pedro fica ABAIXO das ameias (~6%): a câmera DESCE (mesma direção) até a linha ficar 2,5% ACIMA do topo (limite 3%, a regra vale acima ou abaixo)
    let a = -3.0, b = 0; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; cam.position.y = y0 + m; if (gap() > 0.025) b = m; else a = m; } cam.position.y = y0 + b; cam.updateMatrixWorld(true); }
  if (T === 'serioSorri' && em('11') && Jp) Jp.e = 'alegre';
  if (T === 'medo' && em('18') && Pp) Pp.e = 'medo';

  // ——— [128] C2, T2 e M2, levados para estes planos ———
  if (T === 'bracoMenor' && em('19') && t > 45.5 && Jp) Object.assign(Jp.arms, ikBaixo(1, 395, 540));
  if (T === 'bracoMenorLimite' && em('19') && t > 45.5 && Jp) { const ins = u => OMBRO[1] - bracoPos({ ...SOLTO_O, ...ikRamo(1, u, 525, -1) }, 1).cot[0];   // [C2 no LIMITE] o cotovelo 40,0 para dentro
    let lo = 400, hi = 520; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) lo = md; else hi = md; } Object.assign(Jp.arms, ikRamo(1, lo, 525, -1)); }
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (k, s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao(k), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 4).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = k => Math.min(...arb().children.map(m => copaFolga128(k, m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('20')) poeArb('pedro', 0);
  if (T === 'copaCabecaLimite' && em('20')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb('pedro', md); if (folgaArb('pedro') < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb('pedro', lo); }   // [T2 no LIMITE] folga 0,59
  if (T === 'maoPeito' && em('18') && Pp) Object.assign(Pp.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('18') && Pp) Object.assign(Pp.arms, ikRamo(-1, 237, 538, -1));   // [M2 no LIMITE] no canto da caixa do peito
  // ——— [129] os casos novos ———
  // W1: a câmera do 04 acompanha o homem a 1,5 m/s (ele anda a ~0,9): ele anda DE COSTAS na tela; e no LIMITE, a 0,66 m/s: só na saída (0,55 m/s) ele fica para trás, ~0,6 px por quadro (limite 0,3)
  if ((T === 'costas' || T === 'costasLimite') && em('04')) { const v = T === 'costas' ? 1.5 : 0.66, f = tt => { const al = [(HA0[0] + A3A[0]) / 2 + 0.1 + v * Math.max(0, tt - ANDA_H[0]), 1.0, 0.45]; camAt(pos(al, -8, 9.4, 0.45), al, 38, false); }; f(t); }
  // W2: Pedro anda para a DIREITA (o contrário do caminho) no 21
  if (T === 'contraMao' && em('04') && t > 10.0) { const P = ONDEm('homem', t); mv('homem', P[0] - 2.4 * (t - 10.0), P[1]); }
  // S1: Pedro passa para a FRENTE de Jesus no 21 (à esquerda dele na tela)
  if (T === 'segueFrente' && em('01')) { _segue = { lider: 'jesus', ks: ['pedro'], desde: 0 }; const P = cards.jesus.m.position; mv('pedro', P.x - 0.85, P.z + 0.6); }   // (o _segue de 129, forçado: a regra continua viva)
  // D1: as duas palmas para cima abaixo do peito (as mãos em v 534, LIMITE 530) e uma só no quadril (v 604, LIMITE 600), achadas por bissecção no alvo do ik
  const vMao = (sd, u, alvo) => { let lo = 400, hi = 700; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (bracoPos({ ...SOLTO_O, ...ikBaixo(sd, u, md) }, sd).mao[1] < alvo) lo = md; else hi = md; } return ikBaixo(sd, u, lo); };
  if (T === 'ombros' && em('19') && Jp) { Object.assign(Jp.arms, vMao(-1, 110, 534), vMao(1, 490, 534)); Jp.concha = true; }
  if (T === 'ombros1' && em('19') && Jp) { Object.assign(Jp.arms, vMao(1, 490, 604)); Jp.concha = 'd'; }
  // T1: o mercador SEM a moldura; e a moldura com Pedro dentro
  if (T === 'exemploFora' && em('03')) MOLDURA.visible = false;
  if (T === 'molduraMistura' && em('03')) pessoa('pedro', HA0[0] + 0.9, HA0[1] - 0.3, { e: 'serenoN', ...SOLTO_O }, '#ffffff');
  // Q1: as moedas 3D 17% maiores na troca (LIMITE 15%); paradas no ar; o rosto alegre antes de largar; as moedas sumidas da palma antes de largar
  // B1: o mercador deslizado até a margem dele ficar a 4,7% da borda INTERNA da moldura (LIMITE 5%): bissecção na própria medida
  const margemM = k => { const c = cards[k], q = c.q; let x0 = 1e9, x1 = -1e9;
    for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
      for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
      for (const ci of [a, b]) { const P = doCartao(k, ci / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const x = (r[0] + 1) / 2, y = (1 - r[1]) / 2; if (y < 0.0445 || y > 1 - 0.0445) continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
    return x0 - 0.0445; };
  if (T === 'molduraBorda' && em('03')) { const m = cards.a3.m, x0 = m.position.x, z0 = m.position.z, R0 = camR(); let lo = 0, hi = 1;
    for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; mv('a3', x0 + R0.x * md, z0 + R0.z * md); if (margemM('a3') > 0.047) lo = md; else hi = md; } mv('a3', x0 + R0.x * hi, z0 + R0.z * hi); }
  // R1: Pedro recua só 0,48 m (LIMITE 0,5) e recua sem baixar a cabeça (queixo 0,28: LIMITE 0,3)
  // A1: a mão de Pedro 3,2% longe do braço (LIMITE 3%); a mão no ombro (v 495: LIMITE 500); o braço esticado (cotovelo ~155°: LIMITE 150°)
  // [129] o jump cut entre planos (regra 78, só no audit-faixa): no começo do 11, a câmera do FIM do 10 deslocada 25 cm de lado (~12% de deslocamento: o ramo 10–15% da regra 78)
  // [revisão v135] jumpCut78 NO LIMITE do ramo de ÂNGULO (Δ < 15°, deslocamento 10–15%): no corte 16 → 17 a câmera do FIM do 16, deslocada de LADO 0,29 m (Jesus anda ~14%)
  if (T === 'jumpCut78' && em('17') && t < 40.3) { const al = [J0[0] + 0.29, 0.98, J0[1]], c = pos([J0[0], 0.98, J0[1]], 10, 5.3, 0.6); camAt([c[0] + 0.29, c[1], c[2]], al, 38, false); }
  // [revisão v135] inclina78: o corte que só INCLINA a câmera (o fim do 16 com o alvo 0,64 m mais alto: Jesus desce ~17,5% na tela, o tamanho igual)
  if (T === 'inclina78' && em('17') && t < 40.3) { const al = [J0[0], 0.98, J0[1]]; camAt(pos(al, 10, 5.3, 0.6), [al[0], al[1] + 0.64, al[2]], 38, false); }
  // [revisão v135 r2] olhoRevira: no "pedirem" (20) Pedro com a pupila colada no alto (cima 0,9: o limiar do toon2) e a cabeça LOGO abaixo do mínimo (ergue 0,49)
  if (T === 'olhoRevira' && em('20') && t > 48.9 && Pp) { Pp.cima = CIMA_REVIRA; Pp.ergue = ERGUE_REVIRA - 0.01; }
  // [revisão v135] meioPequeno: no "eu tô no meio" (22) a câmera mais longe, até Jesus ficar logo abaixo de 40%
  if (T === 'meioPequeno' && em('22')) { const al = [JR[0], 1.05, JR[1] - 0.45]; camAt(pos(al, 0, RN_C2[1] * MEIO_TESTE, RN_C2[2] * MEIO_TESTE), al, RN_FOV, false); }
  // [129 revisão 2] o OLHO DESENHADO no corte: Jesus de pálpebra caída ('calmo', família "neutro" como o serenoN do 08) no começo do 09; e Pedro 'tired' no começo do 11
  //   (família "triste" como o 'sad' do 10: a regra 81 deixa passar, o olho desenhado — pálpebra pesada, sem a sobrancelha de tristeza — não)
  if (T === 'olhoCorte' && em('16') && Jp && t < 37.10) Jp.e = 'calmo';
  if (T === 'olhoSobrancelha' && em('18') && Pp && t < 42.82) Pp.e = 'tired';
  // [129 revisão 2] N1 (o "não"): Pedro SEM a palma durante "isso não vai acontecer"; e a mão de Jesus subida até v 452 (LIMITE 455: lê "psiu") em "pra trás de mim"
  if (T === 'naoSemPalma' && em('18') && Pp && t > 43.3) { _naoConta = { k: 'pedro', desde: 43.2, ate: 99 }; Pp.palmas = null; }   // (o N1 de 129, forçado)
  if (T === 'naoPsiu' && em('19') && Jp && t > 45.6) { _naoConta = { k: 'jesus', desde: 45.5, ate: 0 }; Object.assign(Jp.arms, ikRamo(1, 330, 452, 1)); }

  // ——— [134] os casos novos (um por regra de p_audit134.js; os "Limite" passam do limite por pouco) ———
  const bis = (f, lo, hi, n = 40) => { for (let i = 0; i < n; i++) { const m = (lo + hi) / 2; if (f(m)) lo = m; else hi = m; } return lo; };   // o maior x em [lo, hi] com f(x) verdadeiro
  // B1 MÃO SALTA: a mão direita de Jesus (19) pula para o peito num quadro; e no LIMITE, um pulo de 5,2% da largura (limite 5%)
  if ((T === 'maoSalta' || T === 'maoSaltaLimite') && em('19') && Jp && t > 45.61) { const A = { ...Jp.arms }, B = { ...SOLTO_O, ...ikBaixo(1, 470, 520) }, h0 = SPx(poseCartao('jesus', ...bracoPos(A, 1).mao));
    const d = s => Math.hypot(...SPx(poseCartao('jesus', ...bracoPos({ ...A, ...reta(A, B, s) }, 1).mao)).slice(0, 2).map((v, i) => v - h0[i])) / W;
    const s = T === 'maoSalta' ? 1 : bis(x => d(x) < 0.052, 0, 1); Object.assign(Jp.arms, reta(A, B, s)); }
  // B2 BRAÇOS EM W: os dois antebraços de Jesus (19) erguidos; no LIMITE, a mão 40–41 px acima do cotovelo (o primeiro v, de baixo para cima, em que a regra vale)
  const wOk = (P, sd) => { const b = bracoPos(P, sd), sobe = b.cot[1] - b.mao[1]; return sobe >= 40 && Math.abs(b.mao[0] - b.cot[0]) < 0.6 * sobe; };
  if ((T === 'bracosW' || T === 'bracosWLimite') && em('19') && Jp && t > 45.5) { let pose = null;
    for (let v = 600; v >= 300; v--) { const P = { ...Jp.arms, ...ikFora(-1, OMBRO[-1] - 110, v), ...ikFora(1, OMBRO[1] + 110, v) }; if (wOk(P, -1) && wOk(P, 1)) { pose = P; if (T === 'bracosWLimite') break; } }
    if (pose) Object.assign(Jp.arms, pose); }
  // B2b PUNHOS ALTOS EM W: as duas mãos acima de v 575 com o antebraço subindo; no LIMITE, a mão em v 574 (o primeiro v abaixo de 575 em que a regra vale)
  const pOk = P => { const b = [-1, 1].map(sd => bracoPos(P, sd)); return b.every(x => x.mao[1] < 575 && x.cot[1] - x.mao[1] >= 30) && Math.abs(b[1].mao[0] - b[0].mao[0]) >= 60; };
  if ((T === 'punhosW' || T === 'punhosWLimite') && em('19') && Jp && t > 45.5) { let pose = null;
    for (let v = 574; v >= 440; v--) { const P = { ...Jp.arms, ...ikFora(-1, OMBRO[-1] - 40, v), ...ikFora(1, OMBRO[1] + 40, v) }; if (pOk(P)) { pose = P; if (T === 'punhosWLimite') break; } }
    if (pose) Object.assign(Jp.arms, pose); }
  // H2: raiva e trama na comunidade (12)
  if (T === 'raiva' && em('12') && _pose.anc1) _pose.anc1.e = 'angry';
  if (T === 'trama' && em('12') && _pose.anc1) _pose.anc1.e = 'sorrisoFalso';
  // O2 MÃO NO OMBRO (06): o braço de a3 esticado até 166–167° no cotovelo (LIMITE 165°); a3 ATRÁS do homem; e a T1 herdada no LIMITE (a mão a 3,2% do ombro: limite 3%)
  if (T === 'ombroReto' && em('06') && _maoOmbro && _pose.a3) { const Pa = _pose.a3.arms, b0 = Pa.bendL; const f = bis(x => { Pa.bendL = b0 * x; return angCot134(bracoPos(Pa, -1)) > 166; }, 0, 1); Pa.bendL = b0 * f; }
  if (T === 'ombroTras' && em('06') && _maoOmbro) { const P = cards.a3.m.position; mv('a3', P.x, P.z - 1.0); }
  const dT1 = () => { const b = bracoPos(_pose.a3.arms, -1), Hm = poseCartao('a3', ...b.mao), a = proj(Hm.x, Hm.y, Hm.z); return Math.min(...OMBRO_DES.map(([u, v]) => { const Q = poseCartao('homem', u, v), o = proj(Q.x, Q.y, Q.z); return Math.hypot(a[0] - o[0], (a[1] - o[1]) * H / W) / 2; })); };
  if (T === 'ombroLonge' && em('06') && _maoOmbro) { const P0h = cards.homem.m.position.clone(), R0 = camR(); const f = bis(x => { mv('homem', P0h.x - R0.x * x, P0h.z - R0.z * x); return dT1() < 0.032; }, 0, 0.5); mv('homem', P0h.x - R0.x * f, P0h.z - R0.z * f); }
  // T3 TESTEMUNHAS (08): d5 do OUTRO lado de a3 (cerco); anc1 a 1,38 m de a3 (LIMITE 1,4); a mão de anc1 em v 452 (LIMITE 455); anc1 com o dedo
  if (T === 'testemunhaCerco' && em('08') && t > 21.0) mv('d5', A3B[0] + 0.9, A3B[1] + 0.3);
  if (T === 'testemunhaPerto' && em('08') && t > 21.0) { const A = { x: A3B[0], z: A3B[1] }, P = cards.anc1.m.position, dx = P.x - A.x, dz = P.z - A.z, n = Math.hypot(dx, dz); mv('anc1', A.x + dx / n * 1.38, A.z + dz / n * 1.38); }
  if (T === 'testemunhaMao' && em('08') && t > 21.0 && _pose.anc1) Object.assign(_pose.anc1.arms, ikBaixo(1, 470, 452));
  if (T === 'testemunhaDedo' && em('08') && t > 21.0 && _pose.anc1) _pose.anc1.dedo = true;
  // K1 AFASTA (13): alguém a 0,98 m de a3 (LIMITE 1,0); alguém andando junto; a3 alegre; alguém da comunidade sorrindo à vista
  if (T === 'afastaPerto' && em('13') && t > 31.5) { const A = cards.a3.m.position; pessoa('anc2', A.x - 0.98, A.z, { e: 'sad', ...SOLTO_O }, '#ffffff'); }
  if (T === 'afastaJunto' && em('13') && t > 31.5) _anda = { ks: ['a3', 'anc1'], dir: 1 };
  if (T === 'afastaAlegre' && em('13') && t > 31.5 && _pose.a3) _pose.a3.e = 'alegre';
  if (T === 'afastaRiso' && em('13') && t > 31.5) { const A = cards.a3.m.position; pessoa('anc2', A.x - 2.0, A.z - 0.5, { e: 'alegre', ...SOLTO_O }, '#ffffff'); }
  // A2 APONTA (16): para baixo com o cotovelo a 158° (LIMITE 160), a mão em v 598 (LIMITE 600), a mão 98 px fora do ombro (LIMITE 100), sem o dedo; para cima com a mão
  //   em v 382 (LIMITE 380) e em u 518 (LIMITE 520); o outro braço com a mão em v 598 (LIMITE 600)
  const reto = (th, L = 240) => ikRamo(1, OMBRO[1] + L * Math.sin(th), 455 + L * Math.cos(th), 1);
  if (T === 'apontaDobrado' && em('16') && Jp && t > 38.2 && t < 38.9) Object.assign(Jp.arms, reto(38 * Math.PI / 180, 240 * Math.sin(79 * Math.PI / 180)));
  if (T === 'apontaAlto' && em('16') && Jp && t > 38.2 && t < 38.9) Object.assign(Jp.arms, reto(Math.acos(143 / 240)));
  if (T === 'apontaColado' && em('16') && Jp && t > 38.2 && t < 38.9) Object.assign(Jp.arms, reto(Math.asin(98 / 240)));
  if (T === 'apontaSemDedo' && em('16') && Jp && t > 38.2 && t < 38.9) Jp.dedo = false;
  if (T === 'apontaCimaBaixo' && em('16') && Jp && t > 39.5) Object.assign(Jp.arms, ikFora(1, 565, 382));
  if (T === 'apontaCabeca' && em('16') && Jp && t > 39.5) Object.assign(Jp.arms, ikFora(1, 518, 305));
  if (T === 'apontaOutro' && em('16') && Jp && t > 38.2 && t < 38.9) Object.assign(Jp.arms, ikBaixo(-1, 190, 598));
  // M3 NO MEIO (21): Jesus fora do meio (à direita de Pedro); e a roda achatada até os pés espalhados 3,9% da altura (LIMITE 4%)
  if (T === 'meioFora' && em('22') && t > 53.0) { const P = cards.pedro.m.position, D = cards.d3.m.position; mv('d4', (P.x + D.x) / 2, D.z - 1.2); mv('jesus', P.x + 0.9, P.z); }   // (d4 sai do lugar para o FUNDO, entre d3 e Pedro: Jesus fica na PONTA da direita, sem tapar ninguém)
  if (T === 'meioFileira' && em('22') && t > 53.0) { const ks = ['jesus', 'd3', 'pedro', 'd4'], P0s = ks.map(k => cards[k].m.position.clone()), zm = P0s.reduce((a, P) => a + P.z, 0) / 4;
    const esp = () => { const ys = ks.map(k => SPx(cards[k].m.position)[1]); return (Math.max(...ys) - Math.min(...ys)) / H; };
    const f = bis(x => { ks.forEach((k, i) => mv(k, P0s[i].x, zm + (P0s[i].z - zm) * x)); return esp() < 0.039; }, 0, 1); ks.forEach((k, i) => mv(k, P0s[i].x, zm + (P0s[i].z - zm) * f)); }
  // W de PARTIDA (regra 38, do audit.mjs: r.partida): a3 anda só 72% do caminho no 13 [revisão v135: com o yaw −42 do 13 o caminho inteiro dá 45%, 72% dá ~32,6%] (o deslocamento na tela fica abaixo de 1/3 da largura: no LIMITE)
  if (T === 'partidaCurta134' && em('13') && cards.a3.m.visible) { const P = cards.a3.m.position, x = A3C[0] + (P.x - A3C[0]) * 0.72, z = A3C[1] + (P.z - A3C[1]) * 0.72; mv('a3', x, z); _partida = { a3: proj(x, 1.0, z)[0] }; }
}
