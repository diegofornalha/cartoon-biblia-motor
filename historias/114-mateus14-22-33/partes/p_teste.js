// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/114-mateus14-22-33/partes/testes.sh): os gerais herdados de 110/107/106/105/103 (adaptados a estes
//   planos; os de 107 com o estado forçado num plano desta história: a regra continua viva mesmo sem fonte, moeda ou cesto) e os novos [111]
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { const c = cards[k].m; c.position.set(x, c.position.y, z); c.updateMatrixWorld(); };
  const Jp = _pose.jesus, Pp = _pose.pedro, D3p = _pose.d3, D4p = _pose.d4;
  const Jw = () => [cards.jesus.m.position.x, cards.jesus.m.position.z];
  // (gerais, herdados de 110/107/105/101/099/095) — '12' é o close de Jesus falando com a palma ESQUERDA para cima (o '11' de 110)
  if (T === 'cortado' && em('12')) { cards.jesus.m.position.x -= 1.4; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('08')) _foco = [];   // [v115] "veem jesus" (22,40–22,88): o 04 desta narração não cita ninguém
  if (T === 'antebracoX' && em('12') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('12') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('12') && Jp && t > 30.84) { const A = Jp.arms, m = bracoPos(A, -1).mao, s0 = ramoDe(A, -1); if (Math.round(t * 30) % 2) Object.assign(A, ikRamo(-1, m[0], m[1], -s0)); }   // o braço da palma
  if (T === 'piscaChave' && em('12') && Jp && Math.abs(t - 31.24) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('12')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('25')) { hemi.intensity *= 1 + 4 * ease(t, 58.6, 58.9); key.intensity *= 1 + 4 * ease(t, 58.6, 58.9); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('14')) { const P = cards.pedro.m.position; camAt([P.x, P.y + 0.55, P.z + 1.6], [P.x, P.y + 0.35, P.z - 1], 40, false); }
  if (T === 'palmaVertical' && em('12') && Jp) Jp.palmas = 'e';
  if (T === 'fatia' && em('06b') && cards.d4.m.visible) { _foco = _foco.filter(k => k !== 'd4'); _grupo = null; cards.d4.m.position.x -= 0.75; cards.d4.m.updateMatrixWorld(); }   // d4 fora do _foco, fatiado pela borda esquerda
  if (T === 'maosDadas' && em('06b')) { const a = _maos.pedro, b = _maos.d3; if (a && b) { b[1] = V3(a[0].x, a[0].y, a[0].z); b[1].x -= 0.03; } }
  if (T === 'maoCabeca' && em('24') && D3p) { const P = cards.jesus.m.position; mv('d3', P.x - 0.7, P.z); Object.assign(D3p.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('12') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('04b')) cards.d4.m.visible = false;
  if (T === 'ceuFaixa' && em('04')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('12') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('12')) _alt = 0;
  if (T === 'figRosto' && em('24') && cards.d4.m.visible) { _foco = _foco.filter(k => k !== 'd4'); _grupo = null; const P = cards.d3.m.position; mv('d4', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('12') && t < 30.34) { const al = [XN + 5.2, 1.0, ZN + 2.22]; camAt(pos(al, 0, 7.4, 0.4), al, 38); }   // a câmera do FIM do 11
  if (T === 'maoCai' && em('18') && Pp && t > 45.3) Object.assign(Pp.arms, ikRamo(-1, 150, 420, -1));   // a mão esquerda ERGUIDA no fim do 18 (no 19 ela está baixa)
  if (T === 'poseSalta' && em('19') && Pp && t < 45.9) Object.assign(Pp.arms, ikRamo(-1, 250, 520, -1), ikRamo(1, 350, 520, 1));
  if (T === 'surge' && em('06b') && t < 16.9 && cards.d4.m.visible) cards.d4.m.visible = false;
  if (T === 'citadoEscondido' && em('08')) { const F = rostoCartao('jesus'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('06b') && Pp && D3p) { const P = cards.pedro.m.position; mv('d3', P.x + 0.45, P.z - 0.15); Object.assign(D3p.arms, ikRamo(-1, 165, 560, -1)); }
  if (T === 'peitoBaixo' && em('12') && Jp && t > 30.94) { _maoPeito = { k: 'jesus', desde: 30.44 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('06b') && cards.d4.m.visible) { const F = frente(rostoCartao('d4'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('06b') && cards.d4.m.visible) cards.d4.m.material.opacity = 0.5;
  if (T === 'tinge' && em('26') && cards.jesus.m.visible) cards.jesus.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 61.0, 61.7)));
  if (T === 'tingeCorte' && em('05') && cards.pedro.m.visible) cards.pedro.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('12') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('06b') && cards.d4.m.visible) { const P = cards.d3.m.position; mv('d4', P.x - 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('06b') && cards.d4.m.visible) { const P = cards.d3.m.position; mv('d4', P.x + 0.05, P.z - 0.6); }
  if ((T === 'objCortado' || T === 'objBorda') && em('01')) { const c = CENARIO.find(c => c.tipo === 'pedra' && c.g.children[0] && Math.abs(c.g.children[0].position.x - (LX + 5.4)) < 0.2);   // uma PEDRA como OBJETO-CHAVE: cortada / junto da borda direita
    if (c) { const ch = c.g.children[0], q = V3(T === 'objCortado' ? 0.95 : 0.47, -0.55, 0.5).unproject(cam), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(6)); c.g.position.set(P.x - ch.position.x, P.y - ch.position.y, P.z - ch.position.z); c.fixo = true; c.g.visible = true; c.g.updateMatrixWorld(true); _obj = ['a pedra', [c.g]]; } }
  if (T === 'olhar' && em('07') && Pp && t > 22.05) { Pp.look = 0; Pp.cabeca = 0; }
  if (T === 'sentado' && em('04 ') && Jp) Jp.sd = 1;
  if (T === 'figuraLuz' && em('12') && Jp) Jp.luz = true;
  if (T === 'letra' && em('12') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('12') && Jp && t > 30.94) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado num plano desta história: a regra continua viva)
  if (T === 'gotaAntes' && em('12') && Jp && t > 30.94) { chuvaTraco(t, 'jesus', 31.14, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'darSalta' && em('12') && t > 30.94 && t < 31.24) { MOEDA_LEAD.position.copy(frente(maoW('jesus', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('jesus', -1), 0.06), palavra: 31.24, desde: 30.84, dono: null, recebe: 'jesus' }; }
  if (T === 'receberSemConcha' && em('12') && Jp && t > 30.94 && t < 31.44) { MOEDA_LEAD.position.copy(frente(maoW('jesus', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('jesus', -1), 0.06), palavra: 31.24, desde: 30.84, dono: null, recebe: 'jesus' }; Jp.concha = null; }
  if (T === 'luzAntes' && em('06')) contraluz('pedro', 1);
  if (T === 'bebeVinho' && em('06b') && Pp) { Pp.calice = 'd'; Pp.frente = 'd'; }
  if (T === 'rubor' && em('06b') && Pp) Pp.rubor = 1;
  if (T === 'caliceAlto' && em('06b') && Pp) { Pp.calice = 'd'; Object.assign(Pp.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('06b')) _fonte = true;
  if (T === 'jatoLonge' && em('06b') && Pp) { _fonte = true; _beber = { k: 'pedro', desde: 99 }; jatoAte(frente(maoW('pedro', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('06b') && Pp) { _fonte = true; _beber = { k: 'pedro', desde: 99 }; jatoAte(frente(maoW('pedro', 1), 0.05), t, false); Pp.concha = null; }
  if (T === 'bebeLonge' && em('06b') && Pp) { _beber = { k: 'pedro', desde: 0 }; POCA_MAO.visible = true; Pp.concha = 'd'; }
  if (T === 'bebeSeco' && em('06b') && Pp) { _beber = { k: 'pedro', desde: 0 }; POCA_MAO.visible = false; Pp.concha = 'd'; }
  if (T === 'bebeFecha' && em('06b') && Pp) { _beber = { k: 'pedro', desde: 0 }; POCA_MAO.visible = true; Pp.concha = null; }
  if (T === 'gotaRosto' && em('06b') && Pp) _gotasMao = [rostoCartao('pedro')];
  if (T === 'vendMoeda' && em('06b') && Pp && D3p) { _semPreco = { dono: 'pedro', vend: 'd3', desde: 0, ate: 99 }; Pp.moedas = 'd'; D3p.palmas = 'e'; D3p.moedas = 'e'; }
  if (T === 'moedaSome' && em('06b') && Pp && D3p) { _semPreco = { dono: 'pedro', vend: 'd3', desde: 0, ate: 99 }; Pp.moedas = null; D3p.palmas = 'e'; }
  if (T === 'semRecusa' && em('06b') && Pp && D3p) { _semPreco = { dono: 'pedro', vend: 'd3', desde: 0, ate: 99 }; Pp.moedas = 'd'; D3p.palmas = null; }
  if (T === 'naoQueixo' && em('06b') && D3p) { Object.assign(D3p.arms, ikBaixo(-1, 266, 489)); D3p.palmas = 'e'; D3p.palmasK = 0.85; _nao = { k: 'd3', sd: -1 }; }
  if (T === 'cestoCheio' && em('06b')) _cestoVazio = { k: 'd3' };
  if (T === 'cestoSorri' && em('06b') && Pp) { _cestoVazio = { k: 'pedro' }; Pp.e = 'alegre'; }
  if (T === 'ouveVira' && em('21') && Pp) { _ouve = { ks: ['pedro'], desde: 0, alvo: 'jesus' }; Pp.look = -0.5; }
  if (T === 'ouveReto' && em('21') && Pp) { _ouve = { ks: ['pedro'], desde: 0, alvo: 'jesus' }; Pp.ergue = 0; Pp.cabeca = 0; }
  if (T === 'almaSem' && em('26')) _alma = { k: 'jesus', desde: 0 };
  if (T === 'almaFrente' && em('26')) { _alma = { k: 'jesus', desde: 0 }; brilha('jesus', 1); GLOWS.forEach(m => { if (m.userData.dono === 'jesus' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && em('06b') && Pp) { _come = { k: 'pedro', palavra: t }; Pp.paoMao = 'd'; Object.assign(Pp.arms, ikRamo(1, 404, 560, 1)); }
  if (T === 'semMordida' && em('06b') && Pp) { _come = { k: 'pedro', palavra: t - 0.3 }; Pp.paoMao = 'd'; Pp.paoMordido = false; }
  if (T === 'moedaDupla' && em('06b')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('pedro', 1), 0.06)); pessoa('merc', XN + 3.5, ZN - 2.5, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('12') && t > 30.94) { const J = Jw(); chuvaTraco(t, 'jesus', 31.14, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(J[0] - 0.4, 1.0 + 0.05 * i, J[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('06b') && Pp) Object.assign(Pp.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('02')) { const x = XT1 - 0.4 * (1 - clamp((t - 3.90) / 1.4)), c = cards.jesus.m; c.position.set(x, montePe(x), ZT); c.updateMatrixWorld(); _partida = { jesus: proj(x, montePe(x) + 1.0, ZT)[0] }; }
  if (T === 'gotaDisco' && em('12') && t > 30.94) { const J = Jw(); orbe(V3(J[0] - 0.8, 2.0, J[1]), 1); }
  if (T === 'bocaAntiga' && em('06b') && Pp) { Object.assign(Pp.arms, ikRamo(1, 400, 440, -1)); Pp.frente = 'd'; Pp.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('06b') && t > 17.0) { _come = { k: 'pedro', palavra: 99 }; migalhas(t, 17.0, frente(poseCartao('pedro', 300, 425), 0.12)); }
  if (T === 'arestaTorre' && em('01')) { if (!CASAS_A.includes(_casaT)) CASAS_A.push(_casaT); }   // uma CASA (só as arestas: a regra R1 de 107) atrás da cabeça de Jesus
  if (T === 'paoQueixo' && em('06b') && Pp) { paoOferta('pedro', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'pedro', O: PAO.m }; }
  if (T === 'gola' && em('12') && Jp && t > 30.94) { _maoPeito = { k: 'jesus', desde: 30.44 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // (de 110) ajoelhar, sentar, a borda, o cabelo, a mão encostada, a regra 78
  if (T === 'semSolas' && em('25') && Pp) Pp.solas = false;
  if (T === 'ajoelhaBaixo' && em('25')) { const P = cards.pedro.m.position; camAt([P.x + 0.5, 1.4, P.z + 4.0], [P.x, 0.9, P.z], 38, false); }
  if (T === 'ajoelhaSalta' && em('25') && Pp && t > 58.45 && t < 58.75) Pp.aj = Math.round(t * 30) % 2 ? 1 : 0;
  if (T === 'sentadoFrente' && em('24') && Pp) Pp.sd = 1;
  if (T === 'bordaV10' && em('06b') && cards.d4.m.visible) { const q = V3(-0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d4.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d4', P.x + 0.32, cards.d4.m.position.z); }
  if (T === 'cabeloMao' && em('12') && Jp) { Object.assign(Jp.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); Jp.concha = true; }   // as mãos junto do cabelo comprido (regra 199)
  if (T === 'maoEncosta' && em('06b') && Pp && D3p) { const P = cards.pedro.m.position; mv('d3', P.x - 0.62, P.z); Object.assign(Pp.arms, ikRamo(-1, 60, 560, -1)); }
  if (T === 'jumpCut78' && em('06') && t < 14.05) { const al = [XN + 0.15, 1.0, ZN]; camAt(pos(al, 4, 11.6, 1.6), al, 40); }   // quase a câmera do fim do 05 (o mesmo ângulo: anda 10–15%)
  // [111] os casos novos
  if (T === 'grupoGeralVerbo' && em('04b') && _grupo) _grupo.geral = 'de longe';
  if (T === 'grupoSemAlt' && em('04b')) _alt = 0;
  if (T === 'grupoBaixo' && em('04b')) { const al = [LX + 2.0, 1.15, SH - 1.0]; camAt(pos(al, -14, 14, 1.0), al, 40); }
  if (T === 'contornoBarco' && em('08')) { const P = cards.jesus.m.position; BARCO.position.set(P.x + 0.4, 0.75, P.z - 3.0); BARCO.updateMatrixWorld(true); }   // a borda do barco na altura da cabeça, atrás dela
  if (T === 'contornoPedra' && em('01')) { const c = CENARIO.find(c => c.tipo === 'pedra' && c.g.children[0] && Math.abs(c.g.children[0].position.x - (LX - 4.8)) < 0.2); if (c) { const ch = c.g.children[0], P = cards.jesus.m.position; c.g.position.set(P.x + 0.3 - ch.position.x, 1.45, P.z - 1.5 - ch.position.z); c.g.updateMatrixWorld(true); } }
  if (T === 'pesFora' && em('08')) { const P = cards.jesus.m.position; camAt([P.x, 1.9, P.z + 3.2], [P.x, 2.3, P.z], 36, false); }
  if (T === 'foraSuperficie' && em('08')) { cards.jesus.m.position.y = 0.3; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'noLago' && em('06b')) { const c = cards.d3.m; c.position.set(XN - 0.2, 0, ZN + 1.6); c.updateMatrixWorld(); }
  if (T === 'olhosAgua' && em('18') && t > 45.2) { cards.pedro.m.position.y = -1.45; cards.pedro.m.updateMatrixWorld(); }
  if (T === 'afundaSalta' && em('18') && t > 44.6 && t < 44.9 && Math.round(t * 30) % 2) { cards.pedro.m.position.y = 0.01; cards.pedro.m.updateMatrixWorld(); }
  if (T === 'maosDadasPunho' && em('20') && Pp && _segPunho) Object.assign(Pp.arms, maoNoMundo('pedro', 1, maoW('jesus', -1), -1));   // a MÃO de Pedro na mão de Jesus (mãos dadas)
  if (T === 'puxaAtras' && em('20') && _segPunho) { const c = cards.jesus.m; c.position.z -= 1.2; c.updateMatrixWorld(); }
  if (T === 'fantasmaVisto' && em('09')) { pessoa('jesus', XN + 3.0, ZN + 3.0, { e: 'serenoN', ...SOLTO_O }, '#ffffff', 0.01); cards.jesus.m.material.transparent = true; cards.jesus.m.material.opacity = 0.5; }
  if (T === 'medoSorri' && em('09') && D4p) D4p.e = 'alegre';
  if (T === 'medoErgue' && em('06b') && Pp) Object.assign(Pp.arms, ikRamo(1, 470, 330, 1));
  if (T === 'ventoDepois' && em('24')) vento(t, XN, ZN, 1);
  if (T === 'ondaParada' && em('23') && _transf && t > 57.0) { ONDA_F.scale.y = 1.05; ONDA_F.updateMatrixWorld(true); _transf.P = _transf.P0.clone(); }
  if (T === 'jesusBravo' && em('21') && Jp) Jp.e = 'angry';
  if (T === 'luaDisco' && em('24')) LUA.visible = true;
  // [rev 1 · v112] as brechas da revisão 1 (cada uma PRECISA falhar)
  if (T === 'geralReage' && em('05') && t > 12.0 && D4p) D4p.e = 'medo';   // alguém reage no plano GERAL
  if (T === 'altVisivel' && em('20') && t < 49.2) { const A = cards.pedro.m.position, C = cam.position, N = V3(A.x + (C.x - A.x) * 1.5, C.y * 1.2, A.z + (C.z - A.z) * 1.5); camAt([N.x, N.y, N.z], [A.x + 0.4, 0.75, A.z + 0.3], 38, false); }   // Pedro a −0,70 m com ~20% à vista
  if (T === 'levantaPouco' && em('20') && t > 49.25) { const m = cards.pedro.m; m.position.y -= 0.42 * ease(t, 49.25, 49.95); m.updateMatrixWorld(); }   // sobe só ~13%
  if (T === 'punhoContorno' && em('20') && t > 49.15 && t < 49.6) _segPunho = null;   // a mão fica ENCOSTADA no braço sem segurar
  if (T === 'punhoBarra' && em('20') && _segPunho && Jp) Jp.arms = { ...Jp.arms, ...ikRamo(-1, -25, 458, 1) };   // o braço que segura em BARRA horizontal
  if (T === 'ventoNoCorpo' && em('19') && Pp) { const P = cards.pedro.m.position, m = VENTOS[0]; m.visible = true; m.position.set(P.x, P.y + 0.75 * cards.pedro.m.scale.y * 0 + 0.0 + 0.62, P.z + 0.6); m.updateMatrixWorld(); }   // um traço de vento na frente do tronco
  if (T === 'proaBorda' && em('15')) { const x0 = BARCO.position.x; let best = null;   // a proa vira uma FATIA na borda (como a barbatana do 15)
    for (let d = -9; d <= 9; d += 0.05) { BARCO.position.x = x0 + d; BARCO.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(BARCO); let a = 9, b = -9;
      for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) { const q = proj(x, y, z); a = Math.min(a, q[0]); b = Math.max(b, q[0]); }
      if (a < -1 && b > -0.92 && b < -0.86) { best = d; break; } }
    BARCO.position.x = x0 + (best ?? 0); BARCO.visible = true; BARCO.updateMatrixWorld(true); }
  if (T === 'maoQuadrilDentro' && em('20') && Pp) Pp.arms = { ...Pp.arms, ...ikBaixo(-1, 196, 640) };   // o braço esquerdo de Pedro com a mão no quadril
  // [rev 2 · v112] os testes no LIMITE (regra 140): cada um PRECISA falhar
  if (T === 'maoQuadril2' && em('20') && Pp && Math.round(t * 30) >= 1480 && Math.round(t * 30) <= 1481) Pp.arms = { ...Pp.arms, ...ikBaixo(-1, 196, 640) };   // a mão no quadril por só 2 quadros
  if (T === 'punhoContorno6' && em('20') && Math.round(t * 30) >= 1480 && Math.round(t * 30) <= 1485) _segPunho = null;   // encostada sem segurar por 6 quadros (o limite é 5)
  if (T === 'maosDadasPunho' && em('20') && _segPunho && Jp && t > 49.29 && t < 49.7) { const P = maoW('pedro', 1), C = cam.position, R = V3(1, 0, 0).applyQuaternion(cam.quaternion), d = C.distanceTo(P);
    const off = 0.08 * d * Math.tan(cam.fov * Math.PI / 360) * (W / H), A = P.clone().addScaledVector(R, off);   // a mão de Jesus a ~4% da largura (entre os centros) da mão de Pedro
    Object.assign(Jp.arms, maoNoMundo('jesus', -1, A, 1, Jp.lean || 0)); _maos.jesus = [-1, 1].map(sd => maoW('jesus', sd)); }
  if (T === 'levantaPouco13' && em('20') && t > 49.25) { const m = cards.pedro.m; m.position.y -= 0.16 * ease(t, 49.25, 49.95); m.updateMatrixWorld(); }   // [v115 rev 1: a subida medida é 18,9%] sobe ~13,5% (o mínimo é 15%)
  if (T === 'levantaSemBase' && em('20') && _levanta) _levanta = { ..._levanta, a: 49.0 };   // a base marcada antes do plano: nunca medida
  if (T === 'verboSemFoco' && em('04c')) { _foco = []; _alt = 0; _grupo = null; }   // o 04c da revisão 1: verbo sem foco nem altura
  if (T === 'geralRema' && em('05') && t > 12.0 && D4p && D4p.arms) Object.assign(D4p.arms, ikBaixo(1, 470, 540));   // d4 "rema" no plano geral (a mão anda)
  if (T === 'geralAjoelha' && em('05') && t > 12.0 && D4p) D4p.aj = 1;   // d4 se ajoelha no plano geral
  if (T === 'geralTitulo' && em('26')) _grupo = { nome: 'todos', ks: ['jesus', 'pedro'], n: 2, geral: 'de longe (teste)' };   // o geral cobrindo o momento-título
  if (T === 'proaBorda11' && em('15')) { const x0 = BARCO.position.x, V = V3(); let best = null;   // a proa com ~11% da largura à vista, medida pela SILHUETA
    const sil = () => { let a = 9, b = -9; BARCO.updateMatrixWorld(true); BARCO.traverse(m => { if (!m.isMesh || !m.geometry) return; const pa = m.geometry.attributes.position, st = Math.max(1, Math.floor(pa.count / 600));
      for (let i = 0; i < pa.count; i += st) { V.fromBufferAttribute(pa, i).applyMatrix4(m.matrixWorld); const q = proj(V.x, V.y, V.z); if (q[1] < -1 || q[1] > 1) continue; a = Math.min(a, q[0]); b = Math.max(b, q[0]); } }); return [a, b]; };
    BARCO.visible = true; for (let d = -9; d <= 9; d += 0.02) { BARCO.position.x = x0 + d; const [a, b] = sil(); if (a < -1 && (b + 1) / 2 > 0.105 && (b + 1) / 2 < 0.115) { best = d; break; } }
    BARCO.position.x = x0 + (best ?? 0); BARCO.updateMatrixWorld(true); }
  if (T === 'ouveDecl' && em('21')) _ouve = null;   // a declaração do ouvir apagada
  // [v115 rev 1] o T de garçom no LIMITE (regra 140: o cotovelo do PEND em v 474, 19 px abaixo do ombro) e o PÃO do 01b: cada um PRECISA falhar
  if (T === 'bracoT474' && em('20') && Pp) Object.assign(Pp.arms, { armR: 1.41, bendR: 0.15 - 1.41 });   // o PEND(1.41) do v115 reprovado (braço horizontal, antebraço caído)
  if (T === 'cestoSem' && em('01b') && cards.a1.m.visible) pessoa('a1', POVO.a1[0], POVO.a1[1], { e: 'alegre', ...BORDA }, '#ffffff');   // a1 sem o cesto (as mãos baixas)
  if (T === 'cestoPequeno' && em('01b')) { const al = [POVO.a1[0], 1.15, POVO.a1[1]]; camAt(pos(al, -12, 11.0, 0.1), al, 36, false); }   // de longe: o cesto com < 10%
  if (T === 'cestoBorda' && em('01b')) { const al = [POVO.a1[0] - 0.62, 1.15, POVO.a1[1]]; camAt(pos(al, -12, 4.0, 0.1), al, 36, false); }   // o cesto junto da borda direita
  // [v115] a BRECHA do revisor do v112 (R7): cada um PRECISA falhar
  if (T === 'gestoQuadril2' && em('21') && Jp && Math.round(t * 30) >= 1542 && Math.round(t * 30) <= 1543) { Object.assign(Jp.arms, ikBaixo(-1, 196, 640)); Jp.concha = 'e'; }   // na TRANSIÇÃO do gesto (concha marcada), o punho no quadril por 2 quadros
  if (T === 'gestoReto' && em('21') && Jp && t > 51.3 && t < 51.72) { const r = reta(SOLTO_O, FALA_JE, ease(t, 51.3, 51.72)); Object.assign(Jp.arms, { armL: r.armL, bendL: r.bendL }); Jp.concha = 'e'; }   // a transição RETA do v112 (com a concha marcada desde o início)
  if (T === 'maoBarriga' && em('12') && Jp) { const op = [1, -1].map(q => ikRamo(-1, 262, 585, q)).sort((a, b) => bracoPos({ ...SOLTO_O, ...a }, -1).cot[0] - bracoPos({ ...SOLTO_O, ...b }, -1).cot[0]); Object.assign(Jp.arms, op[0]); Jp.concha = 'e'; }   // a mão 48 px para DENTRO, na barriga, com o cotovelo para fora (e a concha marcada)
}
const _casaT = [LX - 0.4, SH + 1.5, 1.2, 3.2, 1.2];   // [arestaTorre] (x, z, largura, altura, fundo): a quina esquerda da frente perto da cabeça de Jesus no 01
