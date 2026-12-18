// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/129-mateus16-cruz/partes/testes.sh): os gerais herdados de 107/106/105/103, [110], [124] e [128],
//   levados para ESTES planos (04 = Jesus de perto; 11 = os quatro; 07 = Pedro de perto; alguns com o estado forçado: a regra continua viva mesmo sem fonte, cesto
//   ou joelho nesta história) e os novos [129]. Os casos "no LIMITE" (regra 140) passam do limite por pouco (ver o fim do arquivo e o testes.sh).
//   (sem os casos da chave e do "não" de 124 — chave*, giro*, darSalta, receberSemConcha, naoSemPalma, naoPsiu: as regras deles não estão nesta AUDIT)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Jp = _pose.jesus, Pp = _pose.pedro, D3p = _pose.d3;   // [129] o d3 faz o papel do d4 de 124 nos casos do grupo (o d4 não entra nesta história)
  // (gerais, herdados de 107/105/101/099/095) — Jesus de perto com a palma: o 03 ("quem o povo diz", 7,05–8,23)
  if (T === 'cortado' && em('04')) { cards.jesus.m.position.x -= 1.4; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('04') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('04') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('12') && Jp && t > 31.30) { const Pa = Jp.arms, m = bracoPos(Pa, 1).mao, s0 = ramoDe(Pa, 1); if (Math.round(t * 30) % 2) Object.assign(Pa, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('04') && Jp && Math.abs(t - 9.12) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('04')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('21')) { hemi.intensity *= 1 + 4 * ease(t, 56.3, 56.6); key.intensity *= 1 + 4 * ease(t, 56.3, 56.6); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('13')) camAt([P3[0], 0.55, P3[1] + 1.6], [P3[0], 0.35, P3[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('04') && Jp) Jp.palmas = 'e';
  if (T === 'fatia' && em('11') && cards.d3.m.visible) { _foco = _foco.filter(k => k !== 'd3'); _grupo = null; cards.d3.m.position.x += 0.75; cards.d3.m.updateMatrixWorld(); }   // d4 fora do _foco, fatiado pela borda direita
  if (T === 'maosDadas' && em('11')) { const a = _maos.pedro, b = _maos.d3; if (a && b) { a[1] = a[1].clone(); a[1].y = 1.0; b[0] = V3(a[1].x + 0.03, 1.0, a[1].z); } }   // as duas mãos erguidas e juntas
  if (T === 'maoCabeca' && em('11') && D3p) { const P = cards.pedro.m.position; mv('d3', P.x + 0.7, P.z); Object.assign(D3p.arms, ikRamo(-1, -10, 330, -1)); }
  if (T === 'bracoT' && em('04') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('11')) cards.d3.m.visible = false;
  if (T === 'ceuFaixa' && em('04')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('04') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('04')) _alt = 0;
  if (T === 'figRosto' && em('11') && cards.d3.m.visible) { _foco = _foco.filter(k => k !== 'd3'); _grupo = null; const P = cards.pedro.m.position; mv('d3', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('11') && t < 28.2) { const al = [(J1[0] + P3[0]) / 2, 1.05, (J1[1] + P3[1]) / 2 + 0.1]; camAt(pos(al, 2, 5.85, 0.4), al, 38, false); }   // a câmera do FIM do 10 no começo do 11 (Jesus e Pedro nos dois)
  if (T === 'maoCai' && em('10') && Pp && t > 27.2) Object.assign(Pp.arms, ikRamo(-1, 160, 470, -1));   // a mão esquerda de Pedro ERGUIDA no fim do 10 (no 11 ela está caída)
  if (T === 'poseSalta' && em('11') && Pp && t < 28.0) Object.assign(Pp.arms, ikBaixo(-1, 178, 606));   // [regra 81 no LIMITE] no corte 10 → 11 a mão esquerda de Pedro salta 84 px (limite 80)
  if (T === 'surge' && em('11') && t < 28.0 && cards.d3.m.visible) cards.d3.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('jesus'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('11') && D3p) { const P = cards.pedro.m.position; mv('d3', P.x + 0.45, P.z - 0.15); Object.assign(D3p.arms, ikRamo(-1, 165, 560, -1)); }
  if (T === 'peitoBaixo' && em('12') && Jp && t > 31.9) { _maoPeito = { k: 'jesus', desde: 31.7 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('11') && cards.d3.m.visible) { const F = frente(rostoCartao('d3'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('11') && cards.d3.m.visible) cards.d3.m.material.opacity = 0.5;
  if (T === 'tinge' && em('21') && cards.pedro.m.visible) cards.pedro.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 56.2, 56.9)));
  if (T === 'tingeCorte' && em('03') && cards.jesus.m.visible) cards.jesus.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('04') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('11') && cards.d3.m.visible) { const P = cards.pedro.m.position; mv('d3', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('11') && cards.d3.m.visible) { const P = cards.pedro.m.position; mv('d3', P.x + 0.05, P.z - 0.6); }
  if (T === 'olhar' && em('08') && Jp) { Jp.look = 0; Jp.cabeca = 0; }
  if (T === 'sentado' && em('11') && Pp) Pp.sd = 1;
  if (T === 'figuraLuz' && em('04') && Jp) Jp.luz = true;
  if (T === 'letra' && em('04') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('04') && Jp && t > 9.10) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado num plano desta história: a regra continua viva)
  if (T === 'gotaAntes' && em('18') && Jp && t > 46.0) { chuvaTraco(t, 'jesus', 46.19, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'luzAntes' && em('07')) contraluz('pedro', 1);
  if (T === 'luzCedo' && em('19') && t >= 47.6 && t < 47.7) contraluz('jesus', 0.5);   // [LIMITE] a luz do Pai 1–3 quadros ANTES de 47,7 ("glória", 47,76)
  if (T === 'bebeVinho' && em('11') && Pp) { Pp.calice = 'd'; Pp.frente = 'd'; }
  if (T === 'rubor' && em('11') && Pp) Pp.rubor = 1;
  if (T === 'caliceAlto' && em('11') && Pp) { Pp.calice = 'd'; Object.assign(Pp.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('11')) _fonte = true;
  if (T === 'jatoLonge' && em('11') && Pp) { _fonte = true; _beber = { k: 'pedro', desde: 99 }; jatoAte(frente(maoW('pedro', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('11') && Pp) { _fonte = true; _beber = { k: 'pedro', desde: 99 }; jatoAte(frente(maoW('pedro', 1), 0.05), t, false); Pp.concha = null; }
  if (T === 'bebeLonge' && em('11') && Pp) { _beber = { k: 'pedro', desde: 0 }; POCA_MAO.visible = true; Pp.concha = 'd'; }
  if (T === 'bebeSeco' && em('11') && Pp) { _beber = { k: 'pedro', desde: 0 }; POCA_MAO.visible = false; Pp.concha = 'd'; }
  if (T === 'gotaRosto' && em('11') && Pp) _gotasMao = [rostoCartao('pedro')];
  if (T === 'vendMoeda' && em('11') && Pp && D3p) { _semPreco = { dono: 'pedro', vend: 'd3', desde: 0, ate: 99 }; Pp.moedas = 'd'; D3p.palmas = 'e'; D3p.moedas = 'e'; }
  if (T === 'moedaSome' && em('11') && Pp && D3p) { _semPreco = { dono: 'pedro', vend: 'd3', desde: 0, ate: 99 }; Pp.moedas = null; D3p.palmas = 'e'; }
  if (T === 'semRecusa' && em('11') && Pp && D3p) { _semPreco = { dono: 'pedro', vend: 'd3', desde: 0, ate: 99 }; Pp.moedas = 'd'; D3p.palmas = null; }
  if (T === 'naoQueixo' && em('11') && D3p) { Object.assign(D3p.arms, ikBaixo(-1, 266, 489)); D3p.palmas = 'e'; D3p.palmasK = 0.85; _nao = { k: 'd3', sd: -1 }; }
  if (T === 'cestoCheio' && em('11')) _cestoVazio = { k: 'd3' };
  if (T === 'cestoSorri' && em('11') && Pp) { _cestoVazio = { k: 'pedro' }; Pp.e = 'alegre'; }
  if (T === 'ouveVira' && em('15') && Pp) { _ouve = { ks: ['pedro'], desde: 0, alvo: 'jesus' }; Pp.look = 0.5; }
  if (T === 'ouveReto' && em('15') && Pp) { _ouve = { ks: ['pedro'], desde: 0, alvo: 'jesus' }; Pp.ergue = 0; Pp.cabeca = 0; }
  if (T === 'almaSem' && em('21')) _alma = { k: 'pedro', desde: 0 };
  if (T === 'almaFrente' && em('21')) { _alma = { k: 'pedro', desde: 0 }; brilha('pedro', 1); GLOWS.forEach(m => { if (m.userData.dono === 'pedro' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && em('11') && Pp) { _come = { k: 'pedro', palavra: t }; Pp.paoMao = 'd'; Object.assign(Pp.arms, ikRamo(1, 404, 560, 1)); }
  if (T === 'semMordida' && em('11') && Pp) { _come = { k: 'pedro', palavra: t - 0.3 }; Pp.paoMao = 'd'; Pp.paoMordido = false; }
  if (T === 'moedaDupla' && em('11')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('pedro', 1), 0.06)); pessoa('merc', RX + 3.5, -2.5, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('18') && t > 46.0) { chuvaTraco(t, 'jesus', 46.19, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(J2[0] - 0.4, 1.0 + 0.05 * i, J2[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('11') && Pp) Object.assign(Pp.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('02')) { const x = RX + 3.0 + 0.5 * clamp((t - 2.62) / 1.35); pessoa('d4', x, -0.5, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); _partida = { d4: proj(x, 1.0, -0.5)[0] }; }
  if (T === 'gotaDisco' && em('18') && t > 46.0) orbe(V3(J2[0] - 0.8, 2.0, J2[1]), 1);
  if (T === 'bocaAntiga' && em('11') && Pp) { Object.assign(Pp.arms, ikRamo(1, 400, 440, -1)); Pp.frente = 'd'; Pp.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('11') && t > 8.9) { _come = { k: 'pedro', palavra: 99 }; migalhas(t, 8.9, frente(poseCartao('pedro', 300, 425), 0.12)); }   // [107] as migalhas da boca de quem come
  if (T === 'arestaTorre' && em('01')) {}   // as TORRES da muralha voltam (TORRES_HON): a quina atrás da cabeça de quem passa
  if (T === 'paoQueixo' && em('11') && Pp) { paoOferta('pedro', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'pedro', O: PAO.m }; }
  if (T === 'gola' && em('12') && Jp && t > 31.9) { _maoPeito = { k: 'jesus', desde: 31.7 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // [110] (o ajoelhar, forçado em Pedro: ninguém se ajoelha nesta história, mas a regra continua viva)
  if (T === 'semSolas' && em('15') && Pp) { Pp.aj = 1; Pp.solas = false; }
  if (T === 'ajoelhaBaixo' && em('15') && Pp) { Pp.aj = 1; Pp.solas = true; }
  if (T === 'ajoelhaSalta' && em('15') && Pp && t > 40.0 && t < 40.4) { _ajoelha = { k: 'pedro', a: 39.9, b: 40.5 }; Pp.aj = Math.round(t * 30) % 2 ? 1 : 0; Pp.solas = true; }
  if (T === 'sentadoFrente' && em('21') && Pp) Pp.sd = 1;
  if (T === 'bordaV10' && em('11') && cards.d3.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d3.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d3', P.x - 0.32, cards.d3.m.position.z); }
  if (T === 'borda04' && em('11') && cards.d3.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d3.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d3', P.x - 0.37, cards.d3.m.position.z); }   // [regra 156 no LIMITE] d4 a ~4,6% da borda direita (limite 5%)
  if (T === 'cabeloMao' && em('04') && Jp) { Object.assign(Jp.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); Jp.concha = true; }   // as mãos junto do CABELO comprido de Jesus (regra 199)
  if (T === 'maoEncosta' && em('11') && Pp && D3p) { const P = cards.pedro.m.position; mv('d3', P.x + 0.62, P.z); Object.assign(Pp.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'arestaPorta' && em('07')) { const Q = [PORTA_C.x + 0.62, P2[1]]; mv('pedro', ...Q); closeAt(Q, t, -8, 3.3, 1.2); }   // a quina da PORTA atrás da cabeça (a câmera vai junto)
  if (T === 'jesusBravo' && em('16') && Jp) Jp.e = 'angry';
  if (T === 'arcoCabeca' && em('11')) { scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5) { m.position.x += HX + 4 - GX_H; m.userData.arcoMov = true; } }); ARCOS_H[0][0] = HX + 4;
    mv('jesus', HX + 4, -0.3); const al = [HX + 4, 1.0, -0.3]; camAt(pos(al, 1, 8.2, 0.35), al, 38); }   // o portão de volta em HX + 4 (onde estava no v111 reprovado) e Jesus na frente dele: o arco atrás de uma cabeça
  // [124] os casos de 124 que valem aqui
  if (T === 'luzDois' && em('19')) { const P = cards.jesus.m.position; mv('d3', P.x + 0.35, P.z - 0.5); }   // (L2) d3 dentro da coluna de luz de Jesus
  if (T === 'pedraCabeca' && em('04')) {   // [P1 no LIMITE] o topo da rocha subido até 2,5% abaixo do topo da cabeça de Jesus (limite 3%)
    const Tj = topoCartao('jesus'), qt = proj(Tj.x, Tj.y, Tj.z); let topo = -9, Vt = null; PEDRA_G.updateMatrixWorld(true); const m = PEDRA_M, g = m.geometry.attributes.position;
    const Fj = rostoCartao('jesus'), qf = proj(Fj.x, Fj.y, Fj.z), E = poseCartao('jesus', 476, 300), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
    for (let i = 0; i < g.count; i++) { const v = V3(g.getX(i), g.getY(i), g.getZ(i)).applyMatrix4(m.matrixWorld), q = proj(v.x, v.y, v.z); if (Math.abs(q[0] - qf[0]) < r && q[1] > topo) { topo = q[1]; Vt = v; } }
    if (Vt) { const alvoY = qt[1] - 0.05, d = cam.position.distanceTo(Vt), dy = (alvoY - topo) * d * Math.tan(cam.fov * Math.PI / 360); PEDRA_G.position.y += dy; PEDRA_G.updateMatrixWorld(true); } }
  // [revisão v125] os casos novos
  if (T === 'cotoveloDentro' && em('07') && Pp && t > 17.0) Object.assign(Pp.arms, ikRamo(-1, 175, 687, 1));   // [C1 no LIMITE] o braço da chave com o cotovelo 23 px para DENTRO (limite 20)
  if (T === 'ameiaRente' && em('20')) {   // [M1 no LIMITE] a câmera SOBE (mesma direção) até a linha das ameias (y 4,75) ficar a 2,5% da altura ABAIXO do topo da cabeça de Pedro (limite 3%)
    const z = MURO_H[1] + MURO_H[4] / 2 + 0.15, x0 = MURO_H[0] - MURO_H[2] / 2, x1 = MURO_H[0] + MURO_H[2] / 2, y0 = cam.position.y;
    const gap = () => { cam.updateMatrixWorld(true); const T = topoCartao('pedro'), F = rostoCartao('pedro'), E = poseCartao('pedro', 476, 300), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
      let hi = -9; for (let x = x0; x <= x1; x += 0.2) { const q = proj(x, 4.75, z); if (Math.abs(q[0] - qf[0]) < r) hi = Math.max(hi, (q[1] - qt[1]) / 2); } return hi; };
    let a = 0, b = 3.0; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; cam.position.y = y0 + m; if (gap() < -0.025) a = m; else b = m; } cam.position.y = y0 + a; cam.updateMatrixWorld(true); }
  if (T === 'serioSorri' && em('11') && Jp) Jp.e = 'alegre';
  if (T === 'medo' && em('07') && Pp) Pp.e = 'medo';

  // ——— [128] C2, T2 e M2, levados para estes planos ———
  if (T === 'bracoMenor' && em('04') && t > 9.0 && Jp) Object.assign(Jp.arms, ikBaixo(1, 395, 540));
  if (T === 'bracoMenorLimite' && em('04') && t > 9.0 && Jp) { const ins = u => OMBRO[1] - bracoPos({ ...SOLTO_O, ...ikRamo(1, u, 525, -1) }, 1).cot[0];   // [C2 no LIMITE] o cotovelo 40,0 para dentro
    let lo = 400, hi = 520; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) lo = md; else hi = md; } Object.assign(Jp.arms, ikRamo(1, lo, 525, -1)); }
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (k, s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao(k), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 4).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = k => Math.min(...arb().children.map(m => copaFolga128(k, m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('20')) poeArb('pedro', 0);
  if (T === 'copaCabecaLimite' && em('20')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb('pedro', md); if (folgaArb('pedro') < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb('pedro', lo); }   // [T2 no LIMITE] folga 0,59
  if (T === 'maoPeito' && em('07') && Pp) Object.assign(Pp.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('07') && Pp) Object.assign(Pp.arms, ikRamo(-1, 237, 538, -1));   // [M2 no LIMITE] no canto da caixa do peito
  // ——— [129] os casos novos ———
  // W1: a câmera do 01 a 0,92 m/s (eles a 0,85): andam DE COSTAS na tela; e no LIMITE (0,89 m/s: ~0,3 px por quadro para trás, o limite da W1)
  if ((T === 'costas' || T === 'costasLimite') && em('01')) { const v = T === 'costas' ? 0.92 : 0.89, f = tt => { const al = [RX + 4.75 - v * tt, 1.0, -0.1]; camAt(pos(al, 14, 8.6, 0.2), al, 42, false); }; f(t); }
  // W2: Pedro anda para a DIREITA (o contrário do caminho) no 21
  if (T === 'contraMao' && em('21') && t > 55.2) { const P = ONDEp('pedro', t); mv('pedro', P[0] + 2.4 * (t - 55.2), P[1]); }
  // S1: Pedro passa para a FRENTE de Jesus no 21 (à esquerda dele na tela)
  if (T === 'segueFrente' && em('21') && t > 55.6) { const P = cards.jesus.m.position; mv('pedro', P.x - 0.85, P.z); }
  // D1: as duas palmas para cima abaixo do peito (as mãos em v 534, LIMITE 530) e uma só no quadril (v 604, LIMITE 600), achadas por bissecção no alvo do ik
  const vMao = (sd, u, alvo) => { let lo = 400, hi = 700; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (bracoPos({ ...SOLTO_O, ...ikBaixo(sd, u, md) }, sd).mao[1] < alvo) lo = md; else hi = md; } return ikBaixo(sd, u, lo); };
  if (T === 'ombros' && em('04') && Jp) { Object.assign(Jp.arms, vMao(-1, 110, 534), vMao(1, 490, 534)); Jp.concha = true; }
  if (T === 'ombros1' && em('04') && Jp) { Object.assign(Jp.arms, vMao(1, 490, 604)); Jp.concha = 'd'; }
  // T1: o mercador SEM a moldura; e a moldura com Pedro dentro
  if (T === 'mercFora' && em('17')) MOLDURA.visible = false;
  if (T === 'molduraMistura' && em('17')) pessoa('pedro', MC9[0] + 0.9, MC9[1] - 0.3, { e: 'serenoN', ...SOLTO_O }, '#ffffff');
  // Q1: as moedas 3D 17% maiores na troca (LIMITE 15%); paradas no ar; o rosto alegre antes de largar; as moedas sumidas da palma antes de largar
  if (T === 'moedaGrande' && em('17')) MOEDAS3.forEach(m => { if (m.visible) { m.scale.multiplyScalar(1.17); m.updateMatrixWorld(); } });
    if (T === 'moedaAlegre' && em('17') && _pose.merc && t < 44.3) _pose.merc.e = 'alegre';
  if (T === 'moedaSem' && em('17') && _pose.merc && t < 44.3) _pose.merc.moedas = null;
  // B1: o mercador deslizado até a margem dele ficar a 4,7% da borda INTERNA da moldura (LIMITE 5%): bissecção na própria medida
  const margemM = k => { const c = cards[k], q = c.q; let x0 = 1e9, x1 = -1e9;
    for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
      for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
      for (const ci of [a, b]) { const P = doCartao(k, ci / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const x = (r[0] + 1) / 2, y = (1 - r[1]) / 2; if (y < 0.0445 || y > 1 - 0.0445) continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
    return x0 - 0.0445; };
  if (T === 'molduraBorda' && em('17')) { const m = cards.merc.m, x0 = m.position.x, z0 = m.position.z, R0 = camR(); let lo = 0, hi = 1;
    for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; mv('merc', x0 - R0.x * md, z0 - R0.z * md); if (margemM('merc') > 0.047) lo = md; else hi = md; } mv('merc', x0 - R0.x * hi, z0 - R0.z * hi); }
  // R1: Pedro recua só 0,48 m (LIMITE 0,5) e recua sem baixar a cabeça (queixo 0,28: LIMITE 0,3)
  if (T === 'recuaPouco' && em('10') && t > 24.6) { const d = Math.hypot(P2[0] - J1[0], P2[1] - J1[1]) + 0.48, ux = (P3[0] - J1[0]), uz = (P3[1] - J1[1]), n = Math.hypot(ux, uz); mv('pedro', J1[0] + ux / n * d, J1[1] + uz / n * d); }
  if (T === 'recuaCabeca' && em('10') && Pp && t > 24.6) Pp.queixo = 0.28;
  // A1: a mão de Pedro 3,2% longe do braço (LIMITE 3%); a mão no ombro (v 495: LIMITE 500); o braço esticado (cotovelo ~155°: LIMITE 150°)
  if (T === 'maoLonge' && em('06') && _maoBraco) { const o = proj(_maoBraco.P.x, _maoBraco.P.y, _maoBraco.P.z), Q = V3(o[0] + 0.064, o[1], o[2]).unproject(cam); _maoBraco.P = Q; }
  if (T === 'maoAlta' && em('06') && Pp && _maoBraco) { const B = poseCartao('jesus', 405, 495); Object.assign(Pp.arms, maoNoB('pedro', -1, B)); _maoBraco.P = B; }
  if (T === 'bracoEsticado' && em('06') && Pp && _maoBraco) { Pp.arms.bendL = Math.sign(Pp.arms.bendL || 1) * 0.43; }
  // [129] o jump cut entre planos (regra 78, só no audit-faixa): no começo do 11, a câmera do FIM do 10 deslocada 25 cm de lado (~12% de deslocamento: o ramo 10–15% da regra 78)
  if (T === 'jumpCut78' && em('11') && t < 28.6) { const al = [(J1[0] + P3[0]) / 2 + 0.25, 1.05, (J1[1] + P3[1]) / 2 + 0.1]; camAt(pos(al, 2, 5.85, 0.4), al, 38, false); }
  // [129 revisão 2] o OLHO DESENHADO no corte: Jesus de pálpebra caída ('calmo', família "neutro" como o serenoN do 08) no começo do 09; e Pedro 'tired' no começo do 11
  //   (família "triste" como o 'sad' do 10: a regra 81 deixa passar, o olho desenhado — pálpebra pesada, sem a sobrancelha de tristeza — não)
  if (T === 'olhoCorte' && em('09') && Jp && t < 21.95) Jp.e = 'calmo';
  if (T === 'olhoSobrancelha' && em('11') && Pp && t < 27.80) Pp.e = 'tired';
  // [129 revisão 2] N1 (o "não"): Pedro SEM a palma durante "isso não vai acontecer"; e a mão de Jesus subida até v 452 (LIMITE 455: lê "psiu") em "pra trás de mim"
  if (T === 'naoSemPalma' && em('07') && Pp && t > 18.3) Pp.palmas = null;
  if (T === 'naoPsiu' && em('09') && Jp && t > 22.3) Object.assign(Jp.arms, ikRamo(1, 330, 452, 1));
}
