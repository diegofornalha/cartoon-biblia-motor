// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/136-chamado-mateus/partes/testes.sh): os gerais herdados (107/105/103/110/124/128/129) levados
//   para ESTES planos e os novos [136]. Planos usados: 04 (Jesus de pé, de perto, 8,75–10,62: o "segue-me"), 12 (os dois fariseus de pé, 24,42–27,45: fa1 faz o
//   papel do Pedro de 129 e fa2 o do d3), 16 (fa1 de perto, 35,05–36,80), 18 (Jesus de perto, 38,25–42,25), 21 (o aberto final, 49,78–52,88) e os planos
//   próprios de cada regra. Onde a regra mede um estado que esta história não usa (a fonte, o cesto, a moldura, o recuo, a mão no braço, o "não"), o caso FORÇA o
//   estado num plano daqui: a regra continua viva. Os casos "no LIMITE" (regra 140) passam do limite por pouco (achados por bissecção na própria medida).
const PILHA_DZ = 0.40;   // (pilha186Limite: o quanto c1 vai para o fundo, m)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Jp = _pose.jesus, Mp = _pose.mateus, F1 = _pose.fa1, F2 = _pose.fa2;
  const pJ = () => cards.jesus.m.position, pF1 = () => cards.fa1.m.position;
  // ——— (gerais) Jesus de pé, de perto: o 04 ———
  if (T === 'cortado' && em('04')) { cards.jesus.m.position.x -= 1.4; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('04') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('04') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('18') && Jp && t > 38.60) Object.assign(Jp.arms, ikRamo(1, 420, 610, Math.round(t * 30) % 2 ? 1 : -1));   // (a mão parada em 420/610, o braço dobrado: o cotovelo troca de lado a cada quadro)
  if (T === 'piscaChave' && em('04') && Jp && Math.abs(t - 9.50) < 0.05) Jp.blink = true;   // na ação do "segue-me" (ACOES 9,50)
  if (T === 'fala' && em('04')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('21')) { hemi.intensity *= 1 + 4 * ease(t, 50.3, 50.6); key.intensity *= 1 + 4 * ease(t, 50.3, 50.6); }
  if (T === 'brilhoCorte' && em('07')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('17')) { const P = pJ(); camAt([P.x, 0.55, P.z + 1.6], [P.x, 0.35, P.z - 1], 40, false); }
  if (T === 'palmaVertical' && em('04') && Jp) Jp.palmas = 'e';
  if (T === 'bracoT' && em('04') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'ceuFaixa' && em('04')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('04') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('04')) _alt = 0;
  if (T === 'maoBarba' && em('04') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'figuraLuz' && em('04') && Jp) Jp.luz = true;
  if (T === 'letra' && em('04') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('04') && Jp && t > 9.10) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  if (T === 'serioSorri' && em('04') && Jp) Jp.e = 'alegre';   // (S2: o 04 é plano sério de Jesus)
  if (T === 'cabeloMao' && em('04') && Jp) { Object.assign(Jp.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); Jp.concha = true; }   // as mãos junto do CABELO comprido de Jesus (regra 199)
  if (T === 'tingeCorte' && em('04') && cards.jesus.m.visible) cards.jesus.m.material.color.set('#7a6a70');   // a cor do rosto de Jesus muda no corte 03 → 04
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('mateus'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 1.2); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }   // (1,2 m à frente: a BASE dele mais perto da câmera que o rosto de Mateus, e o rosto dentro do cartão dele)
  // ——— (gerais) os dois fariseus de pé: o 12 (fa1 = o Pedro de 129, fa2 = o d3) ———
  if (T === 'fatia' && em('12') && cards.fa2.m.visible) { _foco = _foco.filter(k => k !== 'fa2'); _grupo = null; cards.fa2.m.position.x += 0.75; cards.fa2.m.updateMatrixWorld(); }   // fa2 fora do _foco, fatiado pela borda direita
  if (T === 'maosDadas' && em('12')) { const a = _maos.fa1, b = _maos.fa2; if (a && b) { a[1] = a[1].clone(); a[1].y = 1.0; b[0] = V3(a[1].x + 0.03, 1.0, a[1].z); } }   // as duas mãos erguidas e juntas
  if (T === 'maoCabeca' && em('12') && F2) { const P = pF1(); mv('fa2', P.x + 0.7, P.z); Object.assign(F2.arms, ikRamo(-1, -10, 330, -1)); }
  if (T === 'figRosto' && em('12') && cards.fa2.m.visible) { _foco = _foco.filter(k => k !== 'fa2'); _grupo = null; const P = pF1(); mv('fa2', P.x + 0.05, P.z - 0.4); }
  if (T === 'bracoEnganchado' && em('12') && F2) { const P = pF1(); mv('fa2', P.x + 0.45, P.z - 0.15); Object.assign(F2.arms, ikRamo(-1, 165, 560, -1)); }
  if (T === 'rostoFig' && em('12') && cards.fa2.m.visible) { const F = frente(rostoCartao('fa2'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('12') && cards.fa2.m.visible) cards.fa2.m.material.opacity = 0.5;
  if (T === 'cabeca12' && em('12') && cards.fa2.m.visible) { const P = pF1(); mv('fa2', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('12') && cards.fa2.m.visible) { const P = pF1(); mv('fa2', P.x + 0.05, P.z - 0.6); }
  if (T === 'sentado' && em('12') && F1) F1.sd = 1;
  if (T === 'surge' && em('12') && t < 25.0 && cards.fa2.m.visible) cards.fa2.m.visible = false;   // [136 rev] fa2 SURGE no meio do 12 (Mateus fica fora do 12 no leque novo)
  if (T === 'bebeVinho' && em('12') && F1) { F1.calice = 'd'; F1.frente = 'd'; }
  if (T === 'rubor' && em('12') && F1) F1.rubor = 1;
  if (T === 'caliceAlto' && em('12') && F1) { F1.calice = 'd'; Object.assign(F1.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('12')) _fonte = true;
  if (T === 'jatoLonge' && em('12') && F1) { _fonte = true; _beber = { k: 'fa1', desde: 99 }; jatoAte(frente(maoW('fa1', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('12') && F1) { _fonte = true; _beber = { k: 'fa1', desde: 99 }; jatoAte(frente(maoW('fa1', 1), 0.05), t, false); F1.concha = null; }
  if (T === 'bebeLonge' && em('12') && F1) { _beber = { k: 'fa1', desde: 0 }; POCA_MAO.visible = true; F1.concha = 'd'; }
  if (T === 'bebeSeco' && em('12') && F1) { _beber = { k: 'fa1', desde: 0 }; POCA_MAO.visible = false; F1.concha = 'd'; }
  if (T === 'gotaRosto' && em('12') && F1) _gotasMao = [rostoCartao('fa1')];
  if (T === 'vendMoeda' && em('12') && F1 && F2) { _semPreco = { dono: 'fa1', vend: 'fa2', desde: 0, ate: 99 }; F1.moedas = 'd'; F2.palmas = 'e'; F2.moedas = 'e'; }
  if (T === 'moedaSome' && em('12') && F1 && F2) { _semPreco = { dono: 'fa1', vend: 'fa2', desde: 0, ate: 99 }; F1.moedas = null; F2.palmas = 'e'; }
  if (T === 'semRecusa' && em('12') && F1 && F2) { _semPreco = { dono: 'fa1', vend: 'fa2', desde: 0, ate: 99 }; F1.moedas = 'd'; F2.palmas = null; }
  if (T === 'naoQueixo' && em('12') && F2) { Object.assign(F2.arms, ikBaixo(-1, 266, 489)); F2.palmas = 'e'; F2.palmasK = 0.85; _nao = { k: 'fa2', sd: -1 }; }
  if (T === 'cestoCheio' && em('12')) _cestoVazio = { k: 'fa2' };
  if (T === 'cestoSorri' && em('12') && F1) { _cestoVazio = { k: 'fa1' }; F1.e = 'alegre'; }
  if (T === 'comeLonge' && em('12') && F1) { _come = { k: 'fa1', palavra: t }; F1.paoMao = 'd'; Object.assign(F1.arms, ikRamo(1, 404, 560, 1)); }
  if (T === 'semMordida' && em('12') && F1) { _come = { k: 'fa1', palavra: t - 0.3 }; F1.paoMao = 'd'; F1.paoMordido = false; }
  if (T === 'moedaDupla' && em('12')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('fa1', 1), 0.06)); const P = pF1(); pessoa('merc', P.x - 0.9, P.z + 0.4, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'barbaPerto' && em('12') && F1) Object.assign(F1.arms, ikBaixo(-1, 262, 478));
  if (T === 'bocaAntiga' && em('12') && F1) { Object.assign(F1.arms, ikRamo(1, 400, 440, -1)); F1.frente = 'd'; F1.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('12') && t > 25.0) { _come = { k: 'fa1', palavra: 99 }; migalhas(t, 25.0, frente(poseCartao('fa1', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && em('12') && F1) { paoOferta('fa1', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'fa1', O: PAO.m }; }
  if (T === 'maoEncosta' && em('12') && F1 && F2) { const P = pF1(); mv('fa2', P.x + 0.62, P.z); Object.assign(F1.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'bordaV10' && em('12') && cards.fa2.m.visible) { const q = V3(0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.fa2.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('fa2', P.x - 0.10, cards.fa2.m.position.z); }
  // [regra 156 no LIMITE] fa2 com o contorno DESENHADO a 4,7% da borda direita (limite 5%): bissecção na própria medida (o alfa do cartão projetado)
  const margemD = k => { const c = cards[k], q = c.q; let x1 = -1e9;
    for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let b = -1;
      for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) b = i; if (b < 0) continue;
      const P = doCartao(k, b / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] < 1) x1 = Math.max(x1, (r[0] + 1) / 2); }
    return 1 - x1; };
  if (T === 'borda04' && em('12') && cards.fa2.m.visible) { const m = cards.fa2.m, x0 = m.position.x, z0 = m.position.z, R0 = camR(); let lo = 0, hi = 1.5;
    for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; mv('fa2', x0 + R0.x * md, z0 + R0.z * md); if (margemD('fa2') > 0.047) lo = md; else hi = md; } mv('fa2', x0 + R0.x * hi, z0 + R0.z * hi); }
  if (T === 'arcoCabeca' && em('13')) { scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5) { m.position.x += MR_T.x + 1.7 - GX_H; m.position.z += 27.79; m.userData.arcoMov = true; } }); ARCOS_H[0][0] = MR_T.x + 1.7; ARCOS_H[0][1] = -29.24 + 27.79;   /* [136 rev 2] a casa ficou mais comprida: o vão escuro vai para logo à frente da parede, atrás da cabeça do fariseu */
    mv('jesus', HX + 4, -0.3); Jp.aj = 0; Jp.ajoelhado = 0; const al = [HX + 4, 1.0, -0.3]; camAt(pos(al, 1, 8.2, 0.35), al, 38); }   // o portão em HX + 4 e Jesus de pé na frente dele: o arco atrás de uma cabeça
  // ——— (gerais) o grupo do aberto final (21) e os cortes ———
  if (T === 'grupoPouco' && em('21')) cards.c1.m.visible = false;
  // [136 rev 3 · G10, regras 186/117] a PILHA do 17 reprovado: c1 no mesmo eixo de Jesus, a base logo acima da cabeça dele (no 21, c1 levado para trás de Jesus);
  //   o limite: a mesma pilha com c1 mais para o fundo, a base a ~2,5% da altura acima do topo da cabeça (< 3%: PRECISA acusar)
  if ((T === 'pilha186' || T === 'pilha186Limite') && em('21')) { const J = cards.jesus.m.position; cards.c1.m.position.x = J.x; if (T === 'pilha186Limite') cards.c1.m.position.z -= PILHA_DZ; cards.c1.m.updateMatrixWorld(); }
  if (T === 'tinge' && em('21') && cards.mateus.m.visible) cards.mateus.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 50.2, 50.9)));
  if (T === 'almaSem' && em('21')) _alma = { k: 'mateus', desde: 0 };
  if (T === 'almaFrente' && em('21')) { _alma = { k: 'mateus', desde: 0 }; brilha('mateus', 1); GLOWS.forEach(m => { if (m.userData.dono === 'mateus' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'sentadoFrente' && em('21') && Mp) Mp.sd = 1;
  // o corte 13 → 14 (Jesus nos dois): a câmera do FIM do 13 no começo do 14; a mão erguida no fim do 13 que cai no 14; a mão que salta 84 px (LIMITE 80)
  const cam13 = (dx = 0) => { const al = [MR_T.x + 0.64, 0.37, MR_T.z - 1.18], c = alto(al, -7.2, 5.11, 40), R0 = camR(); camAt([c[0] + R0.x * dx, c[1], c[2] + R0.z * dx], [al[0] + R0.x * dx, al[1], al[2] + R0.z * dx], 40, false); };
  if (T === 'jumpCut' && em('14') && t < 31.2) cam13();
  if (T === 'jumpCut78' && em('14') && t < 31.2) cam13(-0.245);   // [136 rev] (a câmera do fim do 13, 24,5 cm para a esquerda: com o 13 mais aberto (5,11 m), Jesus anda ~12% na tela, o ramo 10–15% da regra 78)
  if (T === 'maoCai' && em('13') && Jp && t > 30.4) Object.assign(Jp.arms, ikRamo(-1, 160, 470, -1));
  if (T === 'poseSalta' && em('14') && Jp && t < 31.0) { const m0 = bracoPos(Jp.arms, -1).mao, a0 = { ...Jp.arms }; let lo = 0, hi = 200;
    for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; Object.assign(Jp.arms, a0, ikBaixo(-1, m0[0] - md, m0[1])); const m = bracoPos(Jp.arms, -1).mao; if (Math.hypot(m[0] - m0[0], m[1] - m0[1]) < 84) lo = md; else hi = md; }
    Object.assign(Jp.arms, a0, ikBaixo(-1, m0[0] - hi, m0[1])); }   // [regra 81 no LIMITE] a mão esquerda de Jesus 84 px longe de onde estava no fim do 13 (limite 80)
  if (T === 'olhoCorte' && em('14') && Jp && t < 31.0) Jp.e = 'calmo';   // Jesus de pálpebra caída ('calmo', família "neutro" como o serenoN do 13) no começo do 14
  if (T === 'olhoSobrancelha' && em('03') && Mp && t < 6.55) Mp.e = 'sad';   // Mateus 'sad' no começo do 03 ('serenoN' no fim do 02: outro olho)
  if (T === 'olhar' && em('03') && Jp) { Jp.look = 0; Jp.cabeca = 0; }   // Jesus NÃO vira para Mateus em "olha" (o _olhar do 03)
  // ——— (de 107, com o estado forçado num plano desta história) ———
  if (T === 'gotaAntes' && em('18') && Jp && t > 39.0) { chuvaTraco(t, 'jesus', 39.19, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'gotasReta' && em('18') && t > 39.0) { chuvaTraco(t, 'jesus', 39.19, -1, 0.9, 4.4, 0.35, 12); const P = pJ(); _tracos.forEach((m, i) => { m.position.set(P.x - 0.4, 1.0 + 0.05 * i, P.z); m.updateMatrixWorld(); }); }
  if (T === 'gotaDisco' && em('18') && t > 39.0) { const P = pJ(); orbe(V3(P.x - 0.8, 2.0, P.z), 1); }
  if (T === 'luzAntes' && em('16')) contraluz('fa1', 1);
  if (T === 'luzCedo' && em('19') && t >= 44.50 && t < 44.60) contraluz('jesus', 0.5);   // [LIMITE] a luz do Pai 1–3 quadros ANTES de 44,6 (o lugar dela: o 19 depois de "vim chamar")
  if (T === 'luzDois' && em('19')) { const P = pJ(), R0 = camR(); mv('c2', P.x + R0.x * 0.45 - 0.3 * R0.z, P.z + R0.z * 0.45 + 0.3 * R0.x); cards.c2.m.visible = true; }   // (c2 de volta ao quadro, ao lado e um pouco atrás de Jesus)   // (L2) c2 dentro da coluna de luz de Jesus
  if (T === 'peitoBaixo' && em('18') && Jp && t > 38.9) { _maoPeito = { k: 'jesus', desde: 38.7 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'gola' && em('18') && Jp && t > 38.9) { _maoPeito = { k: 'jesus', desde: 38.7 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  if (T === 'jesusBravo' && em('18') && Jp) Jp.e = 'angry';
  const ladoJ = () => Math.sign(proj(pJ().x, 1.2, pJ().z)[0] - proj(cards.mateus.m.position.x, 1.2, cards.mateus.m.position.z)[0]);   // [136 rev] (no 13: o lado de Jesus na tela, visto de Mateus)
  if (T === 'ouveVira' && em('13') && Mp) { _ouve = { ks: ['mateus'], desde: 0, alvo: 'jesus' }; Mp.look = -0.5 * ladoJ(); }
  if (T === 'ouveReto' && em('13') && Mp) { _ouve = { ks: ['mateus'], desde: 0, alvo: 'jesus' }; Mp.look = 0.5 * ladoJ(); Mp.ergue = 0; Mp.cabeca = 0; }
  if (T === 'partidaCurta' && em('03')) { const x = COL.x + 1.9 + 0.5 * clamp((t - 6.62) / 1.35); pessoa('d4', x, -1.6, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); _partida = { d4: proj(x, 1.0, -1.6)[0] }; }
  // [110] o AJOELHAR (Jesus ajoelhado no 14; forçado de pé → de joelhos no 04, câmera baixa)
  if (T === 'semSolas' && em('14') && Jp) Jp.solas = false;
  if (T === 'ajoelhaBaixo' && em('04') && Jp) { Jp.aj = 1; Jp.solas = true; }
  if (T === 'ajoelhaSalta' && em('04') && Jp && t > 9.0 && t < 9.4) { _ajoelha = { k: 'jesus', a: 8.9, b: 9.5 }; Jp.aj = Math.round(t * 30) % 2 ? 1 : 0; Jp.solas = true; }
  // [124] a PEDRA atrás da cabeça (P1 no LIMITE): a rocha posta atrás de Jesus no 04, o topo dela subido até 2,5% abaixo do topo da cabeça (limite 3%)
  if (T === 'pedraCabeca' && em('04')) { const F0 = rostoCartao('jesus'), dir = F0.clone().sub(cam.position).setY(0).normalize(); PEDRA_G.visible = true; PEDRA_G.traverse(m => m.visible = true);
    PEDRA_G.position.set(F0.x + dir.x * 2.5 - PEDRA_M.position.x, 0, F0.z + dir.z * 2.5 - PEDRA_M.position.z); PEDRA_G.updateMatrixWorld(true);   // (a rocha PEDRA_M tem a posição do mundo dentro do grupo)
    const Tj = topoCartao('jesus'), qt = proj(Tj.x, Tj.y, Tj.z); let topo = -9, Vt = null; const m = PEDRA_M, g = m.geometry.attributes.position;
    const Fj = rostoCartao('jesus'), qf = proj(Fj.x, Fj.y, Fj.z), E = poseCartao('jesus', 476, 300), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
    for (let i = 0; i < g.count; i++) { const v = V3(g.getX(i), g.getY(i), g.getZ(i)).applyMatrix4(m.matrixWorld), q = proj(v.x, v.y, v.z); if (Math.abs(q[0] - qf[0]) < r && q[1] > topo) { topo = q[1]; Vt = v; } }
    if (Vt) { const alvoY = qt[1] - 0.05, d = cam.position.distanceTo(Vt), dy = (alvoY - topo) * d * Math.tan(cam.fov * Math.PI / 360); PEDRA_G.position.y += dy; PEDRA_G.updateMatrixWorld(true); } }
  // [125] o fariseu de perto (16)
  if (T === 'cotoveloDentro' && em('16') && F1 && t > 35.40) Object.assign(F1.arms, ikRamo(-1, 175, 687, 1));   // [C1 no LIMITE] o cotovelo 23 px para DENTRO (limite 20)
  if (T === 'medo' && em('16') && F1) F1.e = 'medo';
  // (fa1 em HX + 8: dali a muralha se vê livre; perto da casa de Mateus ela fica tapada)
  if (T === 'ameiaRente' && em('16')) {   // [M1 no LIMITE] câmera de nível no fariseu, de frente para a muralha; ela SOBE até a linha das ameias ficar a 2,5% ABAIXO do topo da cabeça
    mv('fa1', HX + 8, 0); const P = pF1(); closeAt([P.x, P.z], t, 0, 3.0, 1.2, 34, 0.05); const z = MURO_H[1] + MURO_H[4] / 2 + 0.15, x0 = MURO_H[0] - MURO_H[2] / 2, x1 = MURO_H[0] + MURO_H[2] / 2, y0 = cam.position.y;
    const gap = () => { cam.updateMatrixWorld(true); const T = topoCartao('fa1'), F = rostoCartao('fa1'), E = poseCartao('fa1', 476, 300), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
      let hi = -9; for (let x = x0; x <= x1; x += 0.2) { const q = proj(x, 4.75, z); if (Math.abs(q[0] - qf[0]) < r) hi = Math.max(hi, (q[1] - qt[1]) / 2); } return hi; };
    let a = 0, b = 3.0; for (let i = 0; i < 24; i++) { const md = (a + b) / 2; cam.position.y = y0 + md; if (gap() < -0.025) a = md; else b = md; } cam.position.y = y0 + a; cam.updateMatrixWorld(true); }
  // [109] as ARESTAS da muralha: a PONTA da muralha curta (MURO_L = 64 no ?teste=muroPonta) e a quina da TORRE (TORRES_HON no ?teste=arestaTorre), cada uma posta atrás da
  //   cabeça de fa1 (câmera de nível a 3 m, de frente para a muralha)
  if (T === 'muroPonta' && em('16')) { const X = MURO_H[0] + MURO_L / 2; mv('fa1', X, -2); closeAt([X, -2], t, 0, 9.0, 1.2, 34, 0.05); }   // (a 9 m: o topo da muralha acima da cabeça na tela)
  if (T === 'arestaTorre' && em('16')) { const X = TORRES_H[1][0] + TORRES_H[1][2] / 2; mv('fa1', X, -2); closeAt([X, -2], t, 0, 3.0, 1.2, 34, 0.05); }
  if (T === 'arestaPorta' && em('16')) { const Q = [PORTA_C.x + 0.62, PORTA_C.z + 1.3]; mv('fa1', ...Q); closeAt(Q, t, -8, 3.3, 1.2); }   // a quina da PORTA da casa atrás da cabeça
  // [128] C2, T2 e M2
  if (T === 'bracoMenor' && em('04') && t > 9.0 && Jp) Object.assign(Jp.arms, ikBaixo(1, 395, 540));
  if (T === 'bracoMenorLimite' && em('04') && t > 9.0 && Jp) { const ins = u => OMBRO[1] - bracoPos({ ...SOLTO_O, ...ikRamo(1, u, 525, -1) }, 1).cot[0];   // [C2 no LIMITE] o cotovelo 40,0 para dentro
    let lo = 400, hi = 520; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (ins(md) >= 40) lo = md; else hi = md; } Object.assign(Jp.arms, ikRamo(1, lo, 525, -1)); }
  const arb = () => (CENARIO.find(c => c.tipo === 'arbusto') || {}).g;
  const poeArb = (k, s) => { const G = arb(); if (!G) return; const ic = CENARIO.findIndex(c => c.tipo === 'arbusto'); CENARIO[ic].fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(ic); G.visible = true; G.children.forEach(m => m.visible = true); const F0 = rostoCartao(k), dir = F0.clone().sub(cam.position).normalize(), Rt = V3(1, 0, 0).applyQuaternion(cam.quaternion), m0 = G.children[0];
    G.position.set(0, 0, 0); G.updateMatrixWorld(true); const C0 = m0.geometry.boundingSphere ? m0.geometry.boundingSphere.center.clone().applyMatrix4(m0.matrixWorld) : m0.getWorldPosition(V3(0, 0, 0));
    const alvo = F0.clone().addScaledVector(dir, 4).addScaledVector(Rt, s); G.position.copy(alvo.sub(C0)); G.updateMatrixWorld(true); };
  const folgaArb = k => Math.min(...arb().children.map(m => copaFolga128(k, m)).filter(v => v !== null));
  if (T === 'copaCabeca' && em('04')) poeArb('jesus', 0);
  if (T === 'copaCabecaLimite' && em('04')) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; poeArb('jesus', md); if (folgaArb('jesus') < COPA_FOLGA - 0.01) lo = md; else hi = md; } poeArb('jesus', lo); }   // [T2 no LIMITE] folga 0,59
  if (T === 'maoPeito' && em('16') && F1) Object.assign(F1.arms, ikRamo(-1, 300, 500, -1));
  if (T === 'maoPeitoLimite' && em('16') && F1) Object.assign(F1.arms, ikRamo(-1, 237, 538, -1));   // [M2 no LIMITE] no canto da caixa do peito
  // [129] W1 (de costas), W2 (contramão), S1 (quem segue vai atrás) — no 07, o caminho
  if ((T === 'costas' || T === 'costasLimite') && em('07')) { const P = cards.mateus.m.position, R0 = camR(), a = proj(P.x, 1.0, P.z), b = proj(P.x + R0.x, 1.0, P.z + R0.z), pxm = Math.abs(b[0] - a[0]) / 2 * W;
    const extra = T === 'costas' ? 1.0 : 0.40 * 30 / pxm, u = Math.max(0, t - 15.55), dz0 = -0.55 - ONDE_COL('mateus', 15.55).p[1], al = [P.x + R0.x * extra * u, 1.0, P.z + dz0 + R0.z * extra * u]; camAt(pos(al, 35, 8.2, 0.5), al, 40, false); }
    // a câmera PRESA em Mateus (x e z) e ainda andando para a direita da tela: 1 m/s; e no LIMITE (Mateus recua 0,40 px por quadro na tela; limite 0,3)
  if (T === 'contraMao' && em('07') && t > 16.0) { const P = ONDE_COL('mateus', t).p; mv('mateus', P[0] - 2.4 * (t - 16.0), P[1]); }
  if (T === 'segueFrente' && em('07') && t > 16.2) { const P = pJ(); mv('mateus', P.x + 0.85, P.z); }
  // D1 (dar de ombros): as duas palmas para cima abaixo do peito (v 534, LIMITE 530) e uma só no quadril (v 604, LIMITE 600), por bissecção no alvo do ik
  const vMao = (sd, u, alvo) => { let lo = 400, hi = 700; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (bracoPos({ ...SOLTO_O, ...ikBaixo(sd, u, md) }, sd).mao[1] < alvo) lo = md; else hi = md; } return ikBaixo(sd, u, lo); };
  if (T === 'ombros' && em('04') && Jp && t < 9.45) { Object.assign(Jp.arms, vMao(-1, 110, 534), vMao(1, 490, 534)); Jp.concha = true; }
  if (T === 'ombros1' && em('04') && Jp && t < 9.45) { Object.assign(Jp.arms, vMao(1, 490, 604)); Jp.concha = 'd'; }
  // T1 (a imagem só na moldura) e B1 (a borda interna da moldura, no LIMITE)
  if (T === 'mercFora' && em('12')) { const P = pF1(); pessoa('merc', P.x - 0.9, P.z + 0.4, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); MOLDURA.visible = false; }
  if (T === 'molduraMistura' && em('13')) MOLDURA.visible = true;
  if (T === 'molduraBorda' && em('16')) { MOLDURA.visible = true; const m = cards.fa1.m, x0 = m.position.x, z0 = m.position.z, R0 = camR(); let lo = 0, hi = 1;
    const margemE = k => { const c = cards[k], q = c.q; let x0m = 1e9;
      for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1;
        for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { a = i; break; } if (a < 0) continue;
        const P = doCartao(k, a / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const x = (r[0] + 1) / 2, y = (1 - r[1]) / 2; if (y < 0.0445 || y > 1 - 0.0445) continue; x0m = Math.min(x0m, x); }
      return x0m - 0.0445; };
    for (let i = 0; i < 30; i++) { const md = (lo + hi) / 2; mv('fa1', x0 - R0.x * md, z0 - R0.z * md); if (margemE('fa1') > 0.047) lo = md; else hi = md; } mv('fa1', x0 - R0.x * hi, z0 - R0.z * hi); }
  // Q1 (as moedas largadas) — forçado no 12: fa1 larga as moedas em 25,10
  if (['moedaGrande', 'moedaParada', 'moedaAlegre', 'moedaSem'].includes(T) && em('12') && F1) { const t0 = 25.10; _moedas = { k: 'fa1', t0 }; if (t < t0) F1.moedas = T === 'moedaSem' ? null : 'd';
    if (T === 'moedaAlegre' && t < t0 + 0.4) F1.e = 'alegre';
    if (t >= t0) { const m0 = MOEDAS3[0], H0 = frente(maoW('fa1', 1), 0.06); m0.visible = true; m0.scale.setScalar(1); m0.position.set(H0.x, T === 'moedaParada' ? H0.y : H0.y - 2.0 * (t - t0) ** 2 - 0.3 * (t - t0), H0.z); m0.updateMatrixWorld();
      if (T === 'moedaGrande') { const C = m0.position, R0 = camR(), a = proj(C.x - R0.x * 0.032, C.y, C.z - R0.z * 0.032), b = proj(C.x + R0.x * 0.032, C.y, C.z + R0.z * 0.032);
        const s0 = poseCartao('fa1', 276, 520), s1 = poseCartao('fa1', 324, 520), qa = proj(s0.x, s0.y, s0.z), qb = proj(s1.x, s1.y, s1.z); m0.scale.setScalar(1.17 * Math.abs(qb[0] - qa[0]) / Math.abs(b[0] - a[0])); m0.updateMatrixWorld(); } } }   // [Q1 no LIMITE] 117% (limite ± 15%)
  // R1 (o recuo, forçado em Mateus no 06: d0 posto para ele estar só 0,48 m mais longe — LIMITE 0,5 — ou sem baixar a cabeça: queixo 0,28, LIMITE 0,3)
  if (T === 'recuaPouco' && em('06') && Mp && t > 14.9) { const P = cards.mateus.m.position, Jm = pJ(); _recua = { k: 'mateus', b: 15.0, d0: Math.hypot(P.x - Jm.x, P.z - Jm.z) - 0.48 }; Mp.queixo = 0.4; }
  if (T === 'recuaCabeca' && em('06') && Mp && t > 14.9) { const P = cards.mateus.m.position, Jm = pJ(); _recua = { k: 'mateus', b: 15.0, d0: Math.hypot(P.x - Jm.x, P.z - Jm.z) - 1.0 }; Mp.queixo = 0.28; }
  // A1 (a mão no braço, forçada no 12: fa1 pega o antebraço de fa2): 3,2% longe (LIMITE 3%), no ombro (v 495: LIMITE 500), o braço esticado
  if (['maoLonge', 'maoAlta', 'bracoEsticado'].includes(T) && em('12') && F1 && F2) { const P = pF1(); mv('fa2', P.x + 0.55, P.z); const b2 = bracoPos(F2.arms, -1), B = T === 'maoAlta' ? poseCartao('fa2', 405, 495) : poseCartao('fa2', b2.cot[0] + 4, b2.cot[1] + 30);
    Object.assign(F1.arms, maoNoB('fa1', 1, B)); _maoBraco = { quem: 'fa1', sd: 1, outro: 'fa2', P: B };
    if (T === 'maoLonge') { const o = proj(B.x, B.y, B.z); _maoBraco.P = V3(o[0] + 0.064, o[1], o[2]).unproject(cam); }
    if (T === 'bracoEsticado') F1.arms.bendR = Math.sign(F1.arms.bendR || 1) * 0.43; }
  // N1 (o "não", forçado no fariseu de perto): sem a palma; e a mão subida até v 452 (LIMITE 455: lê "psiu")
  if (T === 'naoSemPalma' && em('16') && F1 && t > 35.3) { _naoConta = { k: 'fa1', desde: 35.3, ate: 36.6 }; F1.palmas = null; }
  if (T === 'naoPsiu' && em('16') && F1 && t > 35.3) { _naoConta = { k: 'fa1', desde: 35.3, ate: 36.6 }; F1.palmas = 'd'; Object.assign(F1.arms, ikRamo(1, 330, 452, 1)); }

  // ═════════ [136] os casos novos ═════════
  // B1 MÃO SALTA: a mão esquerda de Jesus pula entre dois lugares; e no LIMITE (5,2% da largura num quadro, limite 5%: bissecção na própria medida)
  if (T === 'maoSalta' && em('04') && Jp && t > 9.20 && Math.round(t * 30) % 2) Object.assign(Jp.arms, ikBaixo(-1, 150, 560));
  if (T === 'maoSaltaLimite' && em('04') && Jp && t > 9.20 && Math.round(t * 30) % 2) { const m0 = bracoPos(Jp.arms, -1).mao, a0 = { ...Jp.arms }, q0 = SPx136(poseCartao('jesus', ...m0)); let lo = 0, hi = 200;
    for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; Object.assign(Jp.arms, a0, ikBaixo(-1, m0[0] - md, m0[1])); const q = SPx136(poseCartao('jesus', ...bracoPos(Jp.arms, -1).mao)); if (Math.hypot(q[0] - q0[0], q[1] - q0[1]) / W < 0.052) lo = md; else hi = md; }
    Object.assign(Jp.arms, a0, ikBaixo(-1, m0[0] - hi, m0[1])); }
  // B2 BRAÇOS EM W (os dois antebraços em pé) e B2b PUNHOS ALTOS EM W (as mãos no peito, cada uma do seu lado, 4 quadros seguidos: LIMITE 3)
  if (T === 'bracosW' && em('04') && Jp) Object.assign(Jp.arms, ikRamo(-1, 150, 430, 1), ikRamo(1, 450, 430, -1));   // (os dois cotovelos em v 550 e as mãos em v 430: os antebraços em pé)
  if ((T === 'punhosW' || (T === 'punhosWLimite' && t >= 9.10 - 1e-3 && t < 9.10 + 4 / 30 - 1e-3)) && em('04') && Jp) Object.assign(Jp.arms, ikRamo(-1, 250, 480, -1), ikRamo(1, 350, 480, 1));   // (as mãos em v 480, 100 px uma da outra, os cotovelos 84 px abaixo)
  // E2 CONTRAPLANO: o fariseu olha para o MESMO lado que Jesus olhava no 15; e no LIMITE (look 0,29 para o lado certo: limite 0,3)
  if (T === 'contraOlhar' && em('16') && F1) F1.look = -(F1.look || 0.5);
  if (T === 'contraLimite' && em('16') && F1) F1.look = Math.sign(F1.look || 1) * 0.29;
  // G1 LEVANTAR: de pé antes da hora; o aj aos saltos; e a cabeça que sobe só 14,5% (LIMITE 15%: a câmera sobe junto no quadro da medida, bissecção na medida)
  if (T === 'levantaCedo' && em('06') && Mp && t < 13.6) Mp.aj = 0;
  if (T === 'levantaSalta' && em('06') && Mp && t > 13.75 && t < 14.15) Mp.aj = Math.round(t * 30) % 2 ? 1 : 0;
  if (T === 'levantaPoucoLimite' && em('06') && t >= T_LEV[1] + 0.1 - 1e-3 && t < T_LEV[1] + 0.1 + 1 / 30) { const y0 = (_levH136[Math.round(T_LEV[0] * 30)] || {}).y, c0 = cam.position.clone(), tg = V3(0, 0, -1).applyQuaternion(cam.quaternion).add(c0);
    if (y0 !== undefined) { let lo = 0, hi = 3; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; cam.position.set(c0.x, c0.y + md, c0.z); cam.lookAt(tg.x, tg.y + md, tg.z); cam.updateMatrixWorld(true); if (y0 - SPx136(topoCartao('mateus'))[1] / H > 0.145) lo = md; else hi = md; }
      cam.position.set(c0.x, c0.y + hi, c0.z); cam.lookAt(tg.x, tg.y + hi, tg.z); cam.updateMatrixWorld(true); } }
  // G2 SENTANDO: m1 já de joelhos antes da hora; e o ajoelhar aos saltos
  if (T === 'sentaCedo' && em('11') && _pose.m1 && t < 23.0) _pose.m1.aj = 1;
  if (T === 'sentaSalta' && em('11') && _pose.m1 && t > 23.05 && t < 23.45) _pose.m1.aj = Math.round(t * 30) % 2 ? 1 : 0;
  // G3 as MOEDAS FICAM: uma moeda na mão depois de "larga"; uma moeda do posto caída do tampo
  if (T === 'moedaFica' && em('06') && t > 15.0) { MOEDA_MAO.visible = true; MOEDA_MAO.position.copy(frente(poseCartao('mateus', ...bracoPos(Mp.arms, -1).mao), 0.04)); }
  if (T === 'moedaCai' && em('06')) { MOEDAS_POSTO[0].position.y = COL_H - 0.05; MOEDAS_POSTO[0].updateMatrixWorld(); }
  // G4 a moeda LEVADA longe da mão: 3,2% da largura (LIMITE 3%), deslocada na tela de lado na própria profundidade
  if (T === 'moedaLongeLimite' && em('02') && MOEDA_MAO.visible) { const P = MOEDA_MAO.position, R0 = camR(), a = proj(P.x, P.y, P.z), b = proj(P.x + R0.x, P.y, P.z + R0.z), pxm = Math.abs(b[0] - a[0]) / 2 * W;
    const h = SPx136(poseCartao('mateus', ...bracoPos(Mp.arms, -1).mao)), q = SPx136(P), dx = (q[0] - h[0]) / W, dy = (q[1] - h[1]) / W, alvo = Math.sqrt(Math.max(0, 0.032 ** 2 - dy * dy));
    P.addScaledVector(R0, (alvo - dx) * W / pxm); MOEDA_MAO.updateMatrixWorld(); }   // (a distância TODA, na tela, a 3,2%: o x compensa o y)
  // G5 a PALMA PARA O ALVO no "segue-me": fechada; alta demais (v 467, LIMITE 470); com o cotovelo erguido (T); para o lado contrário do Mateus
  if (T === 'palmaFechada' && em('04') && Jp && t > 9.95) Jp.concha = null;
  if (T === 'palmaAltaLimite' && em('04') && Jp && t > 9.95) { let lo = 380, hi = 560; for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2; if (bracoPos({ ...Jp.arms, ...ikBaixo(-1, 105, md) }, -1).mao[1] < 467) lo = md; else hi = md; } Object.assign(Jp.arms, ikBaixo(-1, 105, hi)); }
  if (T === 'palmaT' && em('04') && Jp && t > 9.95) Object.assign(Jp.arms, ikRamo(-1, 80, 500, -1));   // (o cotovelo em v 386, acima do ombro: o T)
  if (T === 'palmaContra' && em('04') && Jp && t > 9.95) Object.assign(Jp.arms, ikBaixo(-1, 330, 540));
  // G6 o fariseu com cara de raiva; G7 Jesus 'calmo' (lê convencido); G8 sem a ternura e olhando só −0,29 (LIMITE −0,3)
  if (T === 'fariseuRaiva' && em('13') && F1) F1.e = 'angry';
  if (T === 'jesusConvencido' && em('15') && Jp) Jp.e = 'calmo';
  if (T === 'ternuraSem' && em('19') && Jp && t > 45.6) Jp.e = 'serenoN';
  if (T === 'ternuraLimite' && em('19') && Jp && t > 45.6) Jp.look = -0.29;
}
