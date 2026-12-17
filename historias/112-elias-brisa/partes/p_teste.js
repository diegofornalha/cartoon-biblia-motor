// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/112-elias-brisa/partes/testes.sh): os gerais herdados de 107/106/105/103, os de 107 e de 110
//   (adaptados a estes planos, alguns com o estado forçado: a regra continua viva mesmo sem fonte, moeda, cesto, catre ou cachorrinho nesta história) e os novos [112].
//   Mapa dos planos da 110 → 112: o close falado de Jesus (11) → o close falado de Elias (07); o grupo d1/d4 (09) → os sete mil (29); a mãe ajoelhada → d1 forçado de joelhos
//   no 29; o insert da metáfora (17) → o insert da brisa (18, com o cachorrinho/as migalhas forçados); o catre da cura (20) → forçado no 20 (cobre)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Ep = _pose.elias, D1p = _pose.d1, D4p = _pose.d4, ELp = _pose.eliseu;
  // (gerais, herdados de 107/105/101/099/095)
  if (T === 'cortado' && em('07')) { cards.elias.m.position.x -= 1.4; cards.elias.m.updateMatrixWorld(); }
  if (T === 'citado' && em('06')) _foco = [];
  if (T === 'antebracoX' && em('07') && Ep) Object.assign(Ep.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('07') && Ep) Object.assign(Ep.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('07') && Ep && t > 15.2) { const Pp = Ep.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('07') && Ep && Math.abs(t - 15.3) < 0.05) Ep.blink = true;
  if (T === 'fala' && em('07')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('30')) { hemi.intensity *= 1 + 4 * ease(t, 66.1, 66.4); key.intensity *= 1 + 4 * ease(t, 66.1, 66.4); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('16')) camAt([ENTRADA_IN[0], 0.55, ENTRADA_IN[1] + 1.6], [ENTRADA_IN[0], 0.35, ENTRADA_IN[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('07') && Ep) Ep.palmas = 'e';
  if (T === 'fatia' && em('29') && cards.d4.m.visible) { _foco = _foco.filter(k => k !== 'd4'); _grupo = null; const q = V3(0.98, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d4.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d4', P.x, cards.d4.m.position.z); }   // d4 fora do _foco, fatiado pela borda direita
  if (T === 'maosDadas' && em('29')) { const a = _maos.d1, b = _maos.d4; if (a && b) { a[1].y = 0.85; b[0] = V3(a[1].x, 0.85, a[1].z); b[0].x += 0.03; } }   // a mão direita de d1 na esquerda de d4 (à altura da cintura)
  if (T === 'maoCabeca' && em('29') && D1p) { const P = cards.d5.m.position; mv('d1', P.x - 0.7, P.z); Object.assign(D1p.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('07') && Ep) Object.assign(Ep.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('29')) cards.d4.m.visible = false;
  if (T === 'ceuFaixa' && em('02')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('07') && Ep) { Object.assign(Ep.arms, ikRamo(1, 340, 470, 1)); Ep.palmas = 'd'; Ep.palmasK = 1; }
  if (T === 'altZero' && em('07')) _alt = 0;
  if (T === 'figRosto' && em('29') && cards.d4.m.visible) { _foco = ['d2']; _grupo = null; const P = cards.d2.m.position;   // [r2] d1 está na duna (fila de trás): a referência é d2, da fila da frente
    mv('d4', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('17') && t < 38.8) closeAt(ENTRADA_IN, t, -4, 3.15, 1.25, 34, -0.05);   // a câmera do FIM do 16
  if (T === 'maoCai' && em('16') && Ep && t > 38.1) { Object.assign(Ep.arms, ikRamo(-1, 160, 470, -1)); Ep.ora = false; }   // a mão esquerda ERGUIDA no fim do 16 (no 17 ela está nas mãos postas)
  if (T === 'poseSalta' && em('17') && Ep && t < 38.7) { Object.assign(Ep.arms, ikRamo(-1, 170, 560, -1), ikRamo(1, 430, 560, 1)); Ep.ora = false; Ep.concha = null; }
  if (T === 'surge' && em('29') && t < 62.2 && cards.d4.m.visible) cards.d4.m.visible = false;
  if (T === 'citadoEscondido' && em('06')) { const F = rostoCartao('elias'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('29') && D1p && D4p) { const P = cards.d2.m.position; mv('d4', P.x + 0.45, P.z - 0.15); Object.assign(D4p.arms, ikRamo(-1, 165, 560, -1)); }
  if (T === 'peitoBaixo' && em('08') && Ep && t > 18.0) { _maoPeito = { k: 'elias', desde: 17.5 }; Object.assign(Ep.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('29') && cards.d4.m.visible) { const F = frente(rostoCartao('d4'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('29') && cards.d4.m.visible) cards.d4.m.material.opacity = 0.5;
  if (T === 'tinge' && em('30') && cards.elias.m.visible) cards.elias.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 66.2, 66.9)));
  if (T === 'tingeCorte' && em('04') && cards.elias.m.visible) cards.elias.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('07') && Ep) Object.assign(Ep.arms, ikRamo(1, 440, 360, ramoDe(Ep.arms, 1)));
  if (T === 'cabeca12' && em('29') && cards.d4.m.visible) { const P = cards.d1.m.position; mv('d4', P.x - 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('29') && cards.d4.m.visible) { const P = cards.d2.m.position; mv('d4', P.x + 0.05, P.z - 0.6); }
  if (T === 'objCortado' && em('18')) { GIESTA.position.add(camR().multiplyScalar(1.6)); GIESTA.updateMatrixWorld(true); }
  if (T === 'olhar' && em('11') && Ep) { Ep.look = 0; Ep.cabeca = 0; }
  if (T === 'sentado' && em('02') && Ep) Ep.sd = 1;
  if (T === 'figuraLuz' && em('07') && Ep) Ep.luz = true;
  if (T === 'letra' && em('07') && Ep) Ep.decreto = true;
  if (T === 'maoMeio' && em('07') && Ep && t > 15.4) Object.assign(Ep.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado num plano desta história: a regra continua viva)
  if (T === 'gotaAntes' && em('07') && Ep && t > 15.0) { chuvaTraco(t, 'elias', 15.2, -1, 0.9, 4.4, 0.35, 12); Ep.concha = null; }
  if (T === 'darSalta' && em('07') && t > 15.0 && t < 15.3) { MOEDA_LEAD.position.copy(frente(maoW('elias', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('elias', -1), 0.06), palavra: 15.3, desde: 14.9, dono: null, recebe: 'elias' }; }
  if (T === 'receberSemConcha' && em('07') && Ep && t > 15.0 && t < 15.5) { MOEDA_LEAD.position.copy(frente(maoW('elias', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('elias', -1), 0.06), palavra: 15.3, desde: 14.9, dono: null, recebe: 'elias' }; Ep.concha = null; }
  if (T === 'luzAntes' && em('05')) contraluz('elias', 1);
  if (T === 'bebeVinho' && em('29') && D1p) { D1p.calice = 'd'; D1p.frente = 'd'; }
  if (T === 'rubor' && em('29') && D1p) D1p.rubor = 1;
  if (T === 'caliceAlto' && em('29') && D1p) { D1p.calice = 'd'; Object.assign(D1p.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('29')) _fonte = true;
  if (T === 'jatoLonge' && em('29') && D1p) { _fonte = true; _beber = { k: 'd1', desde: 99 }; jatoAte(frente(maoW('d1', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('29') && D1p) { _fonte = true; _beber = { k: 'd1', desde: 99 }; jatoAte(frente(maoW('d1', 1), 0.05), t, false); D1p.concha = null; }
  if (T === 'bebeLonge' && em('29') && D1p) { _beber = { k: 'd1', desde: 0 }; POCA_MAO.visible = true; D1p.concha = 'd'; }
  if (T === 'bebeSeco' && em('29') && D1p) { _beber = { k: 'd1', desde: 0 }; POCA_MAO.visible = false; D1p.concha = 'd'; }
  if (T === 'bebeFecha' && em('29') && D1p) { _beber = { k: 'd1', desde: 0 }; POCA_MAO.visible = true; D1p.concha = null; }
  if (T === 'gotaRosto' && em('29') && D1p) _gotasMao = [rostoCartao('d1')];
  if (T === 'vendMoeda' && em('29') && D1p && D4p) { _semPreco = { dono: 'd1', vend: 'd4', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = 'e'; D4p.moedas = 'e'; }
  if (T === 'moedaSome' && em('29') && D1p && D4p) { _semPreco = { dono: 'd1', vend: 'd4', desde: 0, ate: 99 }; D1p.moedas = null; D4p.palmas = 'e'; }
  if (T === 'semRecusa' && em('29') && D1p && D4p) { _semPreco = { dono: 'd1', vend: 'd4', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = null; }
  if (T === 'naoQueixo' && em('29') && D4p) { Object.assign(D4p.arms, ikBaixo(-1, 266, 489)); D4p.palmas = 'e'; D4p.palmasK = 0.85; _nao = { k: 'd4', sd: -1 }; }
  if (T === 'cestoCheio' && em('29')) _cestoVazio = { k: 'd4' };
  if (T === 'cestoSorri' && em('29') && D1p) { _cestoVazio = { k: 'd1' }; D1p.e = 'alegre'; }
  if (T === 'ouveVira' && em('28') && ELp) { _ouve = { ks: ['eliseu'], desde: 0, alvo: 'elias' }; ELp.look = 0.5; }
  if (T === 'ouveReto' && em('28') && ELp) { _ouve = { ks: ['eliseu'], desde: 0, alvo: 'elias' }; ELp.ergue = 0; ELp.cabeca = 0; }
  if (T === 'almaSem' && em('30')) _alma = { k: 'elias', desde: 0 };
  if (T === 'almaFrente' && em('30')) { _alma = { k: 'elias', desde: 0 }; brilha('elias', 1); GLOWS.forEach(m => { if (m.userData.dono === 'elias' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && em('29') && D1p) { _come = { k: 'd1', palavra: t }; D1p.paoMao = 'd'; Object.assign(D1p.arms, ikRamo(1, 404, 560, 1)); }
  if (T === 'semMordida' && em('29') && D1p) { _come = { k: 'd1', palavra: t - 0.3 }; D1p.paoMao = 'd'; D1p.paoMordido = false; }
  if (T === 'moedaDupla' && em('29')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('d1', 1), 0.06)); pessoa('merc', VD[0] + 3.5, VD[1] - 3.0, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('07') && t > 15.0) { chuvaTraco(t, 'elias', 15.2, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(GR[0] - 0.4, 1.0 + 0.05 * i, GR[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('29') && D1p) Object.assign(D1p.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('02')) { const x = EX - 8.75 - 0.5 * (1 - clamp((t - 1.62) / 1.9)); mv('elias', x, 3.0); _partida = { elias: proj(x, 1.0, 3.0)[0] }; }
  if (T === 'gotaDisco' && em('07') && t > 15.0) orbe(V3(GR[0] - 0.8, 2.0, GR[1]), 1);
  if (T === 'bocaAntiga' && em('29') && D1p) { Object.assign(D1p.arms, ikRamo(1, 400, 440, -1)); D1p.frente = 'd'; D1p.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('29') && t > 62.0) { _come = { k: 'd1', palavra: 99 }; migalhas(t, 62.0, frente(poseCartao('d1', 300, 425), 0.12)); }   // [107] as migalhas da boca de quem come
  if (T === 'arestaTorre' && em('01')) {}   // uma TORRE (TORRES_HON) atrás da cabeça de Elias no caminho do Horeb (p_horeb)
  if (T === 'caoBorda' && em('18')) { GIESTA.position.add(camR().multiplyScalar(0.5)); GIESTA.updateMatrixWorld(true); }
  if (T === 'paoQueixo' && em('29') && D1p) { paoOferta('d1', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'd1', O: PAO.m }; }
  if (T === 'gola' && em('08') && Ep && t > 18.0) { _maoPeito = { k: 'elias', desde: 17.5 }; Object.assign(Ep.arms, ikBaixo(-1, 285, 457)); }
  if (T === 'filaReta' && em('30')) { const D = frente(rostoCartao('elias', 0, 250), 0.05), A0 = altoNaTela(D, 0.12, 0.88); contasCura(new THREE.CatmullRomCurve3([A0, A0.clone().lerp(D, 0.5), D], false, 'centripetal'), t, 1, 1); }   // (as contas da cura em fila reta)
  // (de 110, com o estado forçado)
  if (T === 'semSolas' && em('29') && D1p) { D1p.aj = 1; D1p.solas = false; }
  if (T === 'ajoelhaBaixo' && em('29') && D1p) { D1p.aj = 1; D1p.solas = 'e'; }
  if (T === 'ajoelhaSalta' && em('29') && D1p && t > 62.0 && t < 62.5) { _ajoelha = { k: 'd1', a: 62.0, b: 62.5 }; D1p.aj = Math.round(t * 30) % 2 ? 1 : 0; D1p.solas = 'e'; }
  if (T === 'sentadoFrente' && em('30') && Ep) Ep.sd = 1;
  if (T === 'bordaV10' && em('29') && cards.d4.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d4.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d4', P.x - 0.32, cards.d4.m.position.z); }
  if (T === 'cabeloMao' && em('07') && Ep) { Object.assign(Ep.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); Ep.concha = true; }   // as mãos junto do cabelo comprido/barba (regra 199)
  if (T === 'maoEncosta' && em('29') && D1p && D4p) { const P = cards.d1.m.position; mv('d4', P.x - 0.62, P.z); Object.assign(D1p.arms, ikRamo(-1, 60, 560, -1)); }
  if (T === 'arestaPorta' && em('23')) { const Q = [BOCA.x - BOCA.w / 2 + 0.12, ENTRADA[1]]; mv('elias', ...Q); closeAt(Q, t, 10, 4.9, 1.05, 38, 0.3); }   // o LADO da boca atrás da cabeça (a câmera vai junto)
  if (T === 'semMoldura' && em('18')) { cachorrinho(t, 0); CAO.G.position.set(BOCA.x + 3.0, 0, EZ0 + 1.8); CAO.G.updateMatrixWorld(true); MOLDURA.visible = false; }
  if (T === 'caoFrente' && em('18')) { cachorrinho(t, 0); CAO.G.position.set(BOCA.x + 3.0, 0, EZ0 + 1.8); CAO.G.rotation.y = -Math.PI / 2; CAO.G.updateMatrixWorld(true); }
  if (T === 'clamorSorri' && em('07') && Ep) { _clamor = { k: 'elias', desde: 0 }; Ep.e = 'alegre'; }
  if (T === 'clamorErgue' && em('07') && Ep) { _clamor = { k: 'elias', desde: 0 }; Object.assign(Ep.arms, ikRamo(1, 420, 300, 1)); }
  if (T === 'silencioFala' && em('16') && Ep) { _silencio = { k: 'elias', a: 0, b: 99 }; Ep.e = 'falaCalmo'; }
  if (T === 'empurra' && em('29') && D1p && t > 62.0) { _despacha = { k: 'd1', desde: 0, ate: 99 }; D1p.palmas = 'e'; }
  if (T === 'jesusBravo' && em('29')) pessoa('jesus', VD[0] + 3.2, VD[1] - 3.0, { e: 'angry', ...SOLTO_O }, '#ffffff');
  if (T === 'feSemSorriso' && em('07') && Ep && t > 15.0) { _fe = { k: 'elias', desde: 0 }; Ep.e = 'serenoN'; }
  if (T === 'curaSemSorriso' && em('20')) { catre({ th: -1.47, p: { e: 'sad', blink: false, ...SOLTO_O } }, '#ffffff'); _curada = { desde: 0 }; _brilhoCama = true; }
  if (T === 'curaSemBrilho' && em('20')) { catre({ th: -1.47, p: { e: 'alegre', blink: false, ...SOLTO_O } }, '#ffffff'); _curada = { desde: 0 }; _brilhoCama = false; }
  if (T === 'filhaAssusta' && em('20')) catre({ th: -1.47, p: { e: 'tired', blink: false, ...SOLTO_O } }, '#ffffff');
  if (T === 'luzForaCura' && em('13')) luzEntrada(1, SOLEIRA);   // [112] a luz suave ANTES da brisa (no vento): LUZ DIVINA fora
  if (T === 'migalhaNasce' && em('19') && t > 44.0) migalhas(t, 44.0, frente(poseCartao('elias', 300, 425), 0.12));   // migalhas que nascem na boca de alguém (sem mesa)
  if (T === 'migalhaRosto' && em('19') && t > 44.0) { const m = MIGALHAS[0], F = frente(rostoCartao('elias'), 0.1); m.visible = true; m.position.copy(F); m.userData.o = V3(MESA_Q.x, MESA_QH + 0.025, MESA_Q.z); m.userData.mesa = true; m.updateMatrixWorld(); }
  if (T === 'migalhaSobe' && em('18')) { const m = MIGALHAS[0]; m.visible = true; m.position.set(BOCA.x + 3.0, 0.4 + 0.2 * (Math.round(t * 30) % 2), EZ0 + 1.8); m.userData.o = V3(MESA_Q.x, MESA_QH + 0.025, MESA_Q.z); m.userData.mesa = true; m.updateMatrixWorld(); }
  if (T === 'migalhaCao' && em('18')) { cachorrinho(t, 0); CAO.G.position.set(BOCA.x + 3.0, 0, EZ0 + 1.8); CAO.G.updateMatrixWorld(true); const b = CAO.H.localToWorld(V3(0.24, -0.09, 0)); _cao = { boca: b, come: 0 }; const m = MIGALHAS[9]; m.visible = true; m.position.copy(b).add(V3(0.015, 0.01, 0)); m.userData.o = V3(MESA_Q.x, MESA_QH + 0.025, MESA_Q.z + 0.33); m.userData.mesa = true; m.updateMatrixWorld(); }
  if (T === 'migalhaComer' && em('18')) { _come = { k: 'elias', palavra: 99 }; const m = MIGALHAS[1]; m.visible = true; m.position.set(BOCA.x + 3.2, 0.3, EZ0 + 1.6); m.updateMatrixWorld(); }
  // [revisão v111] os casos da 1ª revisão da 110
  if (T === 'jumpCut78' && em('06') && t < 11.3) { const al = [GR[0] + 0.15, 1.25, GR[1]]; camAt(pos(al, 7, 3.4, 0.05), al, 34); }   // uma câmera do 06 com o MESMO ângulo do fim do 05 (Elias anda 10–15%)
  if (T === 'arcoCabeca' && em('02')) { scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5 && Math.abs(m.position.z + 29.3) < 1.5) { m.position.x += EX - 9.0 - GX_H; m.position.z += 28.3; m.userData.arcoMov = true; } }); ARCOS_H[0][0] = EX - 9.0; ARCOS_H[0][1] = -1.0; }   // o vão escuro do portão atrás da cabeça de Elias
  // [112] os casos novos
  if (T === 'bocaCabeca' && em('23')) { const Q = [BOCA.x + BOCA.w / 2 - 0.1, EZ0 + 0.25]; mv('elias', ...Q); closeAt(Q, t, 0, 4.9, 1.05, 38, 0.3); }   // o LADO direito da boca atrás da cabeça
  if (T === 'pedraPerto' && em('14')) { pedrasRolam(t, 31.0); const { m } = _pedras[0]; m.position.set(ENTRADA_IN[0] + 1.2, 0.3, ENTRADA_IN[1] + 0.8); m.updateMatrixWorld(); }   // [revisão v113] o 13 é insert: a pedra solta perto de Elias no 14
  if (T === 'pedraParada' && em('13')) _pedras.forEach(({ m, i }) => { const P = encosta(PED_V[i][0] + 0.3, PED_V[i][2]); m.position.set(P.x, P.y + 0.3, P.z); m.updateMatrixWorld(); });
  if (T === 'fogoPerto' && em('14')) { fogoEncosta(t, 1); CHAMAS_E[0].G.position.set(ENTRADA_IN[0] + 2.0, 0, ENTRADA_IN[1] + 1.0); CHAMAS_E[0].G.updateMatrixWorld(true); }
  if (T === 'fogoCabeca' && em('14')) { fogoEncosta(t, 1); const C = rostoCartao('elias'), d = C.clone().sub(cam.position).normalize(), P = cam.position.clone().addScaledVector(d, cam.position.distanceTo(C) + 9); CHAMAS_E[0].G.position.set(P.x, P.y + 0.6, P.z); CHAMAS_E[0].G.updateMatrixWorld(true); }
  if (T === 'tremorForte' && em('14')) tremeCam(t, 0.3);
  if (T === 'cobreSalta' && em('20') && Ep) Ep.coberto = Math.round(t * 30) % 2 ? 1 : 0;
  if (T === 'cobreSemManto' && em('20') && Ep && t > 46.44) Ep.coberto = 0.3;
  if (T === 'cobreMao' && em('21') && _veu && _veu.pegas) _veu.pegas[0] = [_veu.pegas[0][0] + 140, _veu.pegas[0][1] + 90];   // [revisão v113] a ponta do manto longe da mão (regra 16)
  // [revisão v113] os casos da 1ª revisão da 112
  if (T === 'capuzSolto' && em('21') && MANTO_E.m.visible) { const { g, q } = MANTO_E; g.setTransform(q, 0, 0, q, 100 * q, 0); g.fillStyle = MANTO_PANO; g.beginPath(); g.ellipse(300, 70, 90, 16, 0, 0, Math.PI * 2); g.fill(); g.setTransform(1, 0, 0, 1, 0, 0); MANTO_E.t.needsUpdate = true; }   // a aba solta acima da cabeça
  if (T === 'orelhaFora' && em('21') && _veu) _veu.F = _veu.F.map(([u, v]) => [u, v + 240]);   // o pano abaixo das orelhas com o rosto "coberto"
  if ((T === 'altBaixoReage' || T === 'altBaixoGesto') && em('03') && Ep) { const al = [EX - 0.5, -0.45, EZ0], C = [EX - 1.5, 2.5, EZ0 + 28], f = 10.2 / 28; mv('elias', lerp(C[0], al[0], f) + 0.05, lerp(C[2], al[2], f)); if (T === 'altBaixoReage' && t > 4.5) Ep.e = 'choque'; }   // [r2 · regra 140] NO LIMITE: Elias a ~22%
  if (T === 'pedraNaPalavra' && em('13')) _pedras.forEach(({ m }) => { m.visible = false; });
  if (T === 'pedrasFila' && em('13')) PEDRAS_V.forEach((m, j) => { m.visible = true; m.position.set(EX + 3.2 + j * 0.9, 1.0, EZ0 + 0.6); m.updateMatrixWorld(); if (!_pedras.some(p => p.m === m)) _pedras.push({ m, q: 0.5, i: j }); });   // as seis pedras encostadas numa reta (lagarta)
  if (T === 'glowSol' && em('03')) glowT('q', BOCA.x + 0.6, 9.5, EZ0 - 6, 4.0, 0.8, 4.0);
  if (T === 'fundoMorto' && em('05')) { if (!window._tPlano) { const c = canvas(8, 256), g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#74563e'); gr.addColorStop(1, '#77593f'); g.fillStyle = gr; g.fillRect(0, 0, 8, 256);
      window._tPlano = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex(c) })); scene.add(window._tPlano); }   // [r2 · regra 140] NO LIMITE: parede lisa em 40% da altura com gradiente suave de 3 de luminância
    const P = window._tPlano, h = 2 * 0.8 * Math.tan(cam.fov * Math.PI / 360); P.visible = true; P.scale.set(h * W / H * 1.05, h * 0.40, 1); P.position.copy(cam.position).add(V3(0, -0.30 * h, -0.8).applyQuaternion(cam.quaternion)); P.quaternion.copy(cam.quaternion); P.updateMatrixWorld(); }
  // [revisão v113 r2] os casos da 2ª revisão, NO LIMITE (regra 140)
  if (T === 'sacoCabeca' && em('21') && _veu) { const F = _veu.F, larg = v => { const xs = []; for (let i = 0, j = F.length - 1; i < F.length; j = i++) { const [xi, yi] = F[i], [xj, yj] = F[j]; if ((yi > v) !== (yj > v)) xs.push(xi + (v - yi) * (xj - xi) / (yj - yi)); } return Math.max(...xs) - Math.min(...xs); };
    const f = 1.03 * larg(470) / larg(200); _veu.F = F.map(([u, v]) => v < 330 ? [300 + (u - 300) * f, v] : [u, v]); }   // o topo 3% mais largo que os ombros
  if (T === 'sacoBracos' && em('21') && _veu) _veu.F = _veu.F.map(([u, v]) => v > 480 ? [300 + (u - 300) * 2.0, v] : [u, v]);   // o pano de baixo cobre os antebraços (7+ quadros)
  if (T === 'capaSalta' && em('23') && _veu && t < 50.40) _veu.F0 = _veu.F0.map(([u, v]) => [u, v + 35]);   // a capa 35 px fora do lugar no 1º quadro depois do corte (> 30)
  if (T === 'apoioCor' && em('29')) { const gm = scene.children.find(m => m.isMesh && Math.abs(m.position.x - DX) < 0.1 && m.geometry.type === 'BoxGeometry'); if (gm) { DUNA_M.material = gm.material.clone(); DUNA_M.material.color.multiplyScalar(0.94); } }   // a duna 6% mais escura que o chão (< 15 de luminância)
  if (T === 'pesEscondidos' && em('29')) { const al = [VD[0] - 0.005, 1.2, VD[1] - 2.0]; camAt(pos(al, 0, 11.1, 0.75), al, 38); }   // a câmera 1,05 m mais baixa: os pés de trás na altura das cabeças da frente (pirâmide humana)
  if (T === 'altBaixoGesto' && em('03') && Ep && t > 4.55) { Ep.look = 0.3; Object.assign(Ep.arms, ikRamo(-1, bracoPos(Ep.arms, -1).mao[0] - 24, bracoPos(Ep.arms, -1).mao[1], 1)); }
  if (T === 'bordaMoldura' && em('26')) mv('elias', VD[0] - 1.12, VD[1]);   // 6–7% da borda da tela, mas < 5% da borda INTERNA da moldura
  if (T === 'soleiraLonge' && em('21') && t > 47.9) mv('elias', ...ENTRADA_IN);
  if (T === 'visaoSemMoldura' && em('27')) MOLDURA.visible = false;
  if (T === 'tingeDescobre' && em('22') && cards.elias.m.visible) cards.elias.m.material.color.set(mixc('#ffffff', '#9ac0ff', ease(t, 49.95, 50.25)));
  if (T === 'luzDisco' && em('30')) glowT('p', ENTRADA[0], 2.6, ENTRADA[1] - 0.4, 1.2, 0.5);
}
