// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/130-dez-leprosos/partes/testes.sh): os gerais herdados de 107/106/105/103 e de [110]/[119]/[124],
//   adaptados a ESTES planos (alguns com o estado forçado: a regra continua viva mesmo sem fonte, moeda, cesto ou pão nesta história) e os novos [130].
//   Os de Jesus de perto com a palma vão no 24 ("tua fé te salvou", 45,84–47,22); os de grupo no 25 (os quatro em pé, 47,22–49,44: o samaritano faz o papel do
//   Pedro de 124); o ajoelhar no 16. Os casos "no LIMITE" (regra 140) passam do limite por pouco: poseSalta, borda25, cotoveloDentro, ameiaRente, dezCabecas,
//   jesusPerto, curadoCabisbaixo, panoFlutua, panoLonge, panoBorda, louvorPerto, louvorSemErgue, levantaPouco, copaCabeca, luzFraca, c2Dentro.
//   (sem os casos da pedra, da chave e da cananeia: aqueles objetos e regras não estão nesta história nem nesta AUDIT)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  // [revisão v131] o 25 agora é só dos DOIS (os discípulos fora do quadro, como em 15–24): para os casos de grupo herdados, só no teste, d4 é POSTO atrás de Jesus e d3
  //   no meio deles, 2,5 m mais longe da câmera (visível, sem encostar em ninguém; d3 só no maosDadas); o grupo dos três só no grupoPouco
  if (T && em('25')) for (const [k, atras, lado] of [[T === 'maosDadas' ? 'd3' : 'd4', 2.5, 0]]) if (!cards[k].m.visible) {
    const A = cards.jesus.m.position, Bm = cards.sam.m.position, M = A.clone().add(Bm).multiplyScalar(0.5), R = camR(), F = V3(cam.position.x - M.x, 0, cam.position.z - M.z).normalize();
    pessoa(k, M.x + R.x * lado - F.x * atras, M.z + R.z * lado - F.z * atras, { e: 'serenoN', look: 0.5, blink: false, ...SOLTO_O }, cards.jesus.m.material.color.getStyle()); }
  const Jp = _pose.jesus, Sp = _pose.sam, D4p = _pose.d4, D3p = _pose.d3;
  const bis = (f, a, b, n = 22) => { for (let i = 0; i < n; i++) { const m = (a + b) / 2; if (f(m)) b = m; else a = m; } return b; };   // o menor x em [a, b] com f(x) verdadeiro
  if ((T === 'bordaV10' || T === 'borda25') && em('25') && !_foco.includes('d4')) _foco = [..._foco, 'd4'];   // (a borda vale para nomeado/grupo: d4 nomeado só no teste)
  if (T === 'grupoPouco' && em('25')) _grupo = { nome: 'teste (os três)', ks: ['sam', 'jesus', 'd4'], n: 3 };
  // (gerais, herdados de 107/105/101/099/095) — Jesus de perto com a palma: o 24
  if (T === 'cortado' && em('08')) { cards.jesus.m.position.x -= 1.4; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('24') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('24') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('24') && Jp && t > 46.0) { const Pa = Jp.arms, m = bracoPos(Pa, 1).mao, s0 = ramoDe(Pa, 1); if (Math.round(t * 30) % 2) Object.assign(Pa, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'piscaChave' && em('24') && Jp && Math.abs(t - 46.25) < 0.05) Jp.blink = true;   // em "salvou" (46,20)
  if (T === 'fala' && em('24')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('27')) { hemi.intensity *= 1 + 4 * ease(t, 52.3, 52.6); key.intensity *= 1 + 4 * ease(t, 52.3, 52.6); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('16')) camAt([K2[0], 0.55, K2[1] + 1.6], [K2[0], 0.35, K2[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('24') && Jp) Jp.palmas = 'e';
  if (T === 'fatia' && em('25') && cards.d4.m.visible) { _foco = _foco.filter(k => k !== 'd4'); _grupo = null; const q = V3(1.0, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d4.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d4', P.x, P.z); }   // d4 fora do _foco, fatiado pela borda direita
  if (T === 'maosDadas' && em('25')) { const a = _maos.sam, b = _maos.d3; if (a && b) { a[1] = a[1].clone(); a[1].y = 1.0; b[0] = V3(a[1].x + 0.03, 1.0, a[1].z); } }   // as duas mãos erguidas e juntas
  if (T === 'maoCabeca' && em('25') && D4p) { const P = cards.sam.m.position; mv('d4', P.x + 0.7, P.z); Object.assign(D4p.arms, ikRamo(-1, -10, 330, -1)); }
  if (T === 'bracoT' && em('24') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('25')) cards.d4.m.visible = false;
  if (T === 'ceuFaixa' && em('05')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('24') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('24')) _alt = 0;
  if (T === 'figRosto' && em('25') && cards.d4.m.visible) { _foco = _foco.filter(k => k !== 'd4'); _grupo = null; const P = cards.sam.m.position; mv('d4', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('16') && t < 32.4) { const al = [RX + 0.75 + K2[0] - K15[0], 0.75, 0.9 + K2[1] - K15[1]]; camAt(pos(al, 6, 3.85, 3.26), al, 38, false); }   // a câmera do FIM do 15 no começo do 16, só transladada de K15 para K2 (o mesmo ângulo e tamanho; o samaritano nos dois)
  if (T === 'maoCai' && em('18') && Jp && t > 36.9) Object.assign(Jp.arms, ikRamo(-1, 160, 470, -1));   // a mão esquerda de Jesus ERGUIDA no fim do 18 (no 19 ela está caída)
  if (T === 'poseSalta' && em('19') && Jp && t < 37.3) { const m = bracoPos({ ...SOLTO_O }, -1).mao; Object.assign(Jp.arms, ikBaixo(-1, m[0] + 84, m[1] - 2)); }   // [regra 81 no LIMITE] no corte 18 → 19 a mão esquerda salta ~84 (limite 80)
  if (T === 'surge' && em('04') && t < 8.6 && cards.lp1.m.visible) cards.lp1.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('jesus'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('25') && D4p) { const P = cards.sam.m.position, R = camR(), F = V3(cam.position.x - P.x, 0, cam.position.z - P.z).normalize(); mv('d4', P.x + R.x * 0.45 - F.x * 0.15, P.z + R.z * 0.45 - F.z * 0.15);   // [revisão v131] relativo à câmera do 25 novo
    Object.assign(D4p.arms, ikRamo(-1, 165, 560, -1)); }
  if (T === 'peitoBaixo' && em('24') && Jp && t > 46.2) { _maoPeito = { k: 'jesus', desde: 46.0 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('25') && cards.d4.m.visible) { const F = frente(rostoCartao('d4'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('25') && cards.d4.m.visible) cards.d4.m.material.opacity = 0.5;
  if (T === 'tinge' && em('27') && cards.sam.m.visible) cards.sam.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 52.2, 52.9)));
  if (T === 'tingeCorte' && em('03') && cards.jesus.m.visible) cards.jesus.m.material.color.set('#7a6a70');
  if (T === 'maoBarba' && em('24') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('25') && cards.d4.m.visible) { const P = cards.sam.m.position; mv('d4', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('25') && cards.d4.m.visible) { const P = cards.sam.m.position, dx = cam.position.x - P.x, dz = cam.position.z - P.z, n = Math.hypot(dx, dz); mv('d4', P.x + dx / n * 0.6, P.z + dz / n * 0.6); }   // o d4 a 0,6 m do samaritano NA DIREÇÃO da câmera: o rosto dele coberto
  if (T === 'objCortado' && em('11')) for (const P of _panos) if (P.u < 1) { P.G.position.add(camR().multiplyScalar(4.0)); P.G.updateMatrixWorld(true); }   // o pano que cai empurrado para fora da borda direita
  if (T === 'olhar' && em('08') && Jp) { Jp.look = 0; Jp.cabeca = 0; }
  if (T === 'sentado' && em('25') && Sp) Sp.sd = 1;
  if (T === 'figuraLuz' && em('24') && Jp) Jp.luz = true;
  if (T === 'letra' && em('24') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('24') && Jp && t > 46.0) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado num plano desta história: a regra continua viva)
  if (T === 'gotaAntes' && em('24') && Jp && t > 46.0) { chuvaTraco(t, 'jesus', 46.2, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'luzAntes' && em('09')) contraluz('jesus', 1);
  if (T === 'luzCedo' && em('13') && t < 26.20) contraluz('sam', 0.5);   // [LIMITE] a luz 1-2 quadros DEPOIS da janela (fim 26,14)
  if (T === 'bebeVinho' && em('25') && Sp) { Sp.calice = 'd'; Sp.frente = 'd'; }
  if (T === 'rubor' && em('25') && Sp) Sp.rubor = 1;
  if (T === 'caliceAlto' && em('25') && Sp) { Sp.calice = 'd'; Object.assign(Sp.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('25')) _fonte = true;
  if (T === 'jatoLonge' && em('25') && Sp) { _fonte = true; _beber = { k: 'sam', desde: 99 }; jatoAte(frente(maoW('sam', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('25') && Sp) { _fonte = true; _beber = { k: 'sam', desde: 99 }; jatoAte(frente(maoW('sam', 1), 0.05), t, false); Sp.concha = null; }
  if (T === 'bebeLonge' && em('25') && Sp) { _beber = { k: 'sam', desde: 0 }; POCA_MAO.visible = true; Sp.concha = 'd'; }
  if (T === 'bebeSeco' && em('25') && Sp) { _beber = { k: 'sam', desde: 0 }; POCA_MAO.visible = false; Sp.concha = 'd'; }
  if (T === 'gotaRosto' && em('25') && Sp) _gotasMao = [rostoCartao('sam')];
  if (T === 'vendMoeda' && em('25') && Sp && D4p) { _semPreco = { dono: 'sam', vend: 'd4', desde: 0, ate: 99 }; Sp.moedas = 'd'; D4p.palmas = 'e'; D4p.moedas = 'e'; }
  if (T === 'moedaSome' && em('25') && Sp && D4p) { _semPreco = { dono: 'sam', vend: 'd4', desde: 0, ate: 99 }; Sp.moedas = null; D4p.palmas = 'e'; }
  if (T === 'semRecusa' && em('25') && Sp && D4p) { _semPreco = { dono: 'sam', vend: 'd4', desde: 0, ate: 99 }; Sp.moedas = 'd'; D4p.palmas = null; }
  if (T === 'naoQueixo' && em('25') && D4p) { Object.assign(D4p.arms, ikBaixo(-1, 266, 489)); D4p.palmas = 'e'; D4p.palmasK = 0.85; _nao = { k: 'd4', sd: -1 }; }
  if (T === 'cestoCheio' && em('25')) _cestoVazio = { k: 'd4' };
  if (T === 'cestoSorri' && em('25') && Sp) { _cestoVazio = { k: 'sam' }; Sp.e = 'alegre'; }
  if (T === 'ouveVira' && em('25') && Sp) { _ouve = { ks: ['sam'], desde: 0, alvo: 'jesus' }; Sp.look = 0.5; }
  if (T === 'ouveReto' && em('25') && Sp) { _ouve = { ks: ['sam'], desde: 0, alvo: 'jesus' }; Sp.ergue = 0; Sp.cabeca = 0; }
  if (T === 'almaSem' && em('27')) _alma = { k: 'sam', desde: 0 };
  if (T === 'almaFrente' && em('27')) { _alma = { k: 'sam', desde: 0 }; brilha('sam', 1); GLOWS.forEach(m => { if (m.userData.dono === 'sam' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && em('25') && Sp) { _come = { k: 'sam', palavra: t }; Sp.paoMao = 'd'; Object.assign(Sp.arms, ikRamo(1, 404, 560, 1)); }
  if (T === 'semMordida' && em('25') && Sp) { _come = { k: 'sam', palavra: t - 0.3 }; Sp.paoMao = 'd'; Sp.paoMordido = false; }
  if (T === 'moedaDupla' && em('25')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('sam', 1), 0.06)); pessoa('merc', RX + 3.5, -2.5, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('24') && t > 46.0) { chuvaTraco(t, 'jesus', 46.2, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(J[0] - 0.4, 1.0 + 0.05 * i, J[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('25') && Sp) Object.assign(Sp.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('10')) { const x = LP0.lp9[0] + 0.5 * clamp((t - 19.53) / 1.87); mv('lp9', x, LP0.lp9[1]); _partida = { ..._partida, lp9: proj(x, 1.0, LP0.lp9[1])[0] }; }
  if (T === 'gotaDisco' && em('24') && t > 46.0) orbe(V3(J[0] - 0.8, 2.0, J[1]), 1);
  if (T === 'bocaAntiga' && em('25') && Sp) { Object.assign(Sp.arms, ikRamo(1, 400, 440, -1)); Sp.frente = 'd'; Sp.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('25') && t > 47.6) { _come = { k: 'sam', palavra: 99 }; migalhas(t, 47.6, frente(poseCartao('sam', 300, 425), 0.12)); }
  if ((T === 'arestaTorre' || T === 'muroPonta') && em('03')) {   // as TORRES da muralha voltam (TORRES_HON) / a muralha curta de 64 m (MURO_L): a câmera na reta quina → cabeça de Jesus (a quina atrás da cabeça)
    const E = T === 'arestaTorre' ? [TORRES_H[1][0] + TORRES_H[1][2] / 2, TORRES_H[1][1] + TORRES_H[1][4] / 2] : [MURO_H[0] + MURO_H[2] / 2, MURO_H[1] + MURO_H[4] / 2], F = rostoCartao('jesus'), dx = F.x - E[0], dz = F.z - E[1], n = Math.hypot(dx, dz);
    camAt([F.x + dx / n * 9, F.y + 0.6, F.z + dz / n * 9], [F.x, F.y, F.z], 40, false); }
  if (T === 'paoQueixo' && em('25') && Sp) { paoOferta('sam', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'sam', O: PAO.m }; }
  if (T === 'gola' && em('24') && Jp && t > 46.2) { _maoPeito = { k: 'jesus', desde: 46.0 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // [110] o ajoelhar (no 16, o samaritano de joelhos)
  if (T === 'semSolas' && em('16') && Sp) Sp.solas = false;
  if (T === 'ajoelhaBaixo' && em('16')) { const al = [K2[0], 0.6, K2[1]]; camAt(pos(al, 65, 4.0, 2.6), al, 36, false); }   // [V1 no LIMITE] a câmera a 33° (limite 35°)
  if (T === 'turbanteTopo' && em('16')) {   // [D2 no LIMITE · revisão v131 r2] a câmera (posição e alvo) sobe até o topo do TURBANTE ficar a ~0,8% da borda de cima (limite 1%); o topo do cartão (v 150) segue dentro
    const y0 = cam.position.y, L0 = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion).add(cam.position), set = dy => { cam.position.y = y0 - dy; cam.lookAt(L0.x, L0.y - dy, L0.z); cam.updateMatrixWorld(true); };
    const s = bis(dy => { set(dy); const f = topoDesenho130('sam'); return f !== null && f < 0.008; }, 0, 2); set(s); }
  if (T === 'ajoelhaSalta' && em('15') && Sp && t > 29.7 && t < 30.0) Sp.aj = Math.round(t * 30) % 2 ? 1 : 0;
  if (T === 'sentadoFrente' && em('27') && Sp) Sp.sd = 1;
  if (T === 'bordaV10' && em('25') && cards.d4.m.visible) { const q = V3(-0.92, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.d4.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('d4', P.x + 0.32 * camR().x, P.z + 0.32 * camR().z); }
  if (T === 'borda25' && em('25') && cards.d4.m.visible) {   // [regra 156 no LIMITE] d4 a ~4,7% da borda esquerda (limite 5%): a posição achada por bisseção no contorno DESENHADO
    const R0 = camR(), P0 = cards.d4.m.position.clone(), bordaE = () => { let x0 = 1e9; const c = cards.d4, q = c.q; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { const Pw = doCartao('d4', i / q - 100, v), r = proj(Pw.x, Pw.y, Pw.z); x0 = Math.min(x0, (r[0] + 1) / 2); break; } } return x0; };
    const s = bis(s => { mv('d4', P0.x - R0.x * s, P0.z - R0.z * s); return bordaE() < 0.047; }, 0, 4); mv('d4', P0.x - R0.x * s, P0.z - R0.z * s); }
  if (T === 'cabeloMao' && em('24') && Jp) { Object.assign(Jp.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); Jp.concha = true; }   // as mãos junto do CABELO comprido de Jesus (regra 199)
  if (T === 'maoEncosta' && em('25') && Sp && D4p) { const P = cards.sam.m.position; mv('d4', P.x + 0.62, P.z); Object.assign(Sp.arms, ikRamo(1, 540, 560, 1)); }
  if (T === 'jesusBravo' && em('18') && Jp) Jp.e = 'angry';
  if (T === 'jumpCut78' && em('09') && t < 18.6) { closeAt([J[0] + 0.15, J[1] + 0.02], t, -18, 3.15, 1.3, 34, -0.08); }   // [LIMITE] a câmera do FIM do 08 no 09, só 15 cm de lado (o mesmo ângulo: Jesus nos dois, ~14% de deslocamento < 15%)
  if (T === 'arcoCabeca' && em('08')) { scene.traverse(m => { if (m.isMesh && !m.userData.arcoMov && m.material && m.material.color && m.material.color.getHex() === 0x4a3020 && Math.abs(m.position.x - GX_H) < 1.5) { m.position.x += HX + 4 - GX_H; m.userData.arcoMov = true; } }); ARCOS_H[0][0] = HX + 4;
    const al = [RX + 1.5, 1.0, -0.3]; camAt(pos(al, 1, 8.2, 0.35), al, 38); }   // o portão de volta em HX + 4 (onde estava no v111 reprovado): o arco atrás de uma cabeça
  if (T === 'cotoveloDentro' && em('27') && Jp) Object.assign(Jp.arms, ikRamo(-1, 175, 687, 1));   // [C1 no LIMITE] o cotovelo ~23 px para DENTRO (limite 20)
  if (T === 'ameiaRente' && em('27')) {   // [M1 no LIMITE] a câmera DESCE (mesma direção) até a linha das ameias (y 4,75) ficar a 2,5% da altura ABAIXO do topo da cabeça de Jesus (limite 3%)
    const z = MURO_H[1] + MURO_H[4] / 2 + 0.15, x0 = MURO_H[0] - MURO_H[2] / 2, x1 = MURO_H[0] + MURO_H[2] / 2, y0 = cam.position.y;
    const gap = () => { cam.updateMatrixWorld(true); const T = topoCartao('jesus'), F = rostoCartao('jesus'), E = poseCartao('jesus', 476, 300), qt = proj(T.x, T.y, T.z), qf = proj(F.x, F.y, F.z), qe = proj(E.x, E.y, E.z), r = Math.abs(qe[0] - qf[0]) + 0.02;
      let hi = -9; for (let x = x0; x <= x1; x += 0.2) { const q = proj(x, 4.75, z); if (Math.abs(q[0] - qf[0]) < r) hi = Math.max(hi, (q[1] - qt[1]) / 2); } return hi; };
    let a = -1.6, b = 0; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; cam.position.y = y0 + m; if (gap() < -0.025) a = m; else b = m; } cam.position.y = y0 + a; cam.updateMatrixWorld(true); }
  if (T === 'keysBuraco') {}   // (a palavra "limpos" tirada da KEYS_I lá em cima: a piscada dela fica sem proteção)
  // ═══ [130] os casos novos ═══
  if (T === 'dezFalta' && em('04') && t > 8.6) cards.lp3.m.visible = false;   // (D1) só 9 à vista em "dez"
  if (T === 'dezCabecas' && em('04') && t > 8.6) {   // [D1 no LIMITE] o par de cabeças mais próximo na tela: uma anda até a outra até 0,97 × (rA + rB) (encostando por 3%)
    const ks = Object.keys(LP0).filter(k => k !== 'sam' && cards[k].m.visible), dd = (a, b) => { const A = cabecaT130(a), B = cabecaT130(b); return Math.hypot(A.x - B.x, A.y - B.y) / (A.r + B.r); };
    let par = null; for (const a of ks) for (const b of ks) if (a < b) { const v = dd(a, b); if (!par || v < par[2]) par = [a, b, v]; }
    if (par) { const [a, b] = par, PA = cards[a].m.position.clone(), P0 = cards[b].m.position.clone(), s = bis(s => { mv(b, P0.x + (PA.x - P0.x) * s, P0.z + (PA.z - P0.z) * s); return dd(a, b) < 0.97; }, 0, 1); mv(b, P0.x + (PA.x - P0.x) * s, P0.z + (PA.z - P0.z) * s); } }
  if (T === 'rostoDisco' && em('15') && t > 30.2) pessoa('sam', K15[0], K15[1], { e: 'alegre', look: -0.5, ajoelhado: 1, solas: 'd', ...ORA_B, ora: true, lean: -7, aceno: 90, queixo: 0.2, maosChao: 1, rostoChao: true }, cards.sam.m.material.color.getStyle());   // [revisão v131 r3 · regras 125/191/107] o prostrado de 'rostoChao' (o disco escuro e liso no lugar do rosto, sem traços) no meio do 15: a COR DO ROSTO (a bochecha real da pose) PRECISA acusar
  if (T === 'jesusPerto' && em('06')) { const P = cards.sam.m.position; pessoa('jesus', P.x - 4.9, P.z, { e: 'serenoN', ...SOLTO_O }, cards.sam.m.material.color.getStyle()); }   // [revisão v131] no 06 (o 07 não mostra mais os dez): Jesus posto a 4,9 m do samaritano   // [P2 no LIMITE] 4,9 m (limite 5)
  if (T === 'panoAntes' && em('11') && t < TC.lp2) delete ELENCO.lp2.capuz;   // (F1) lp2 sem o pano antes da luz
  if (T === 'panoDepois' && em('12') && t > TC.sam + 0.1) ELENCO.sam.capuz = PANO_COR.sam;   // (F1) ainda de pano depois da cura
  if (T === 'semTurbante' && em('12') && t > TC.sam + 0.1) delete ELENCO.sam.turbante;
  if (T === 'mancha' && em('05') && _pose.lp1) _pose.lp1.manchas = true;
  if (T === 'curadoTriste' && em('12') && t > TC.lp4 + 0.5 && _pose.lp4) _pose.lp4.e = 'sad';
  if (T === 'curadoCabisbaixo' && em('12') && t > TC.lp4 + 0.5 && _pose.lp4) _pose.lp4.queixo = 0.21;   // [F1 no LIMITE] queixo 0,21 (limite 0,2)
  if (T === 'panoFlutua' && em('12') && t > TC.sam + PANO_DUR) {   // [A1 no LIMITE · revisão v131] (o pano agora se desfaz na luz antes do chão: o caso FORÇA o pano do samaritano deitado, inteiro, com a base a 3,5 cm do chão; limite 3)
    const G = PANO.sam; G.visible = true; G.traverse(m => { if (!m.material) return; if (m.material === inkMat) m.visible = true; else m.material.opacity = 1; });
    G.position.set(xSam(TC.sam), 0.02, LP0.sam[1] - 0.16); G.rotation.set(-Math.PI / 2, 0.3, 0); G.scale.set(1.15, 0.8, 0.25); G.updateMatrixWorld(true);
    const y0 = new THREE.Box3().setFromObject(G).min.y; G.position.y += 0.035 - y0; G.updateMatrixWorld(true); _panos.push({ k: 'sam', G, u: 1, y: G.position.y }); }
  if (T === 'panoLonge' && em('11')) for (const P of _panos) if (P.u < 1 && cards[P.k].m.visible) { const a = cards[P.k].m.position; P.G.position.set(a.x + 0.62, P.G.position.y, a.z); P.G.updateMatrixWorld(true); }   // [A1 no LIMITE] 0,62 m (limite 0,6)
  if (T === 'panoBorda' && em('11')) for (const P of _panos) if (P.u < 1 && visivel(P.G)) { const P0 = P.G.position.clone(), R0 = camR();   // [K3 no LIMITE] o pano que cai a ~4,7% da borda direita (limite 5%)
    const s = bis(s => { P.G.position.set(P0.x + R0.x * s, P0.y, P0.z + R0.z * s); P.G.updateMatrixWorld(true); const m = objBorda128(P.G); return m === null || m < 0.047; }, 0, 6); P.G.position.set(P0.x + R0.x * s * 0.999, P0.y, P0.z + R0.z * s * 0.999); P.G.updateMatrixWorld(true); }
  if (T === 'luzFraca' && em('12')) POOLS.p.forEach(m => { if (m.visible && m.userData.luzDe) m.material.opacity *= TESTE_K; });   // [L1 no LIMITE] o feixe enfraquecido até ~38 de contraste (limite 40)
  if (T === 'luzForaJanela' && em('13')) contraluz('sam', 1);   // (ALIANCA) a luz de Deus fora da estrada/janela
  if (T === 'clamorSorri' && em('05') && _pose.lp1) _pose.lp1.e = 'alegre';
  if (T === 'louvorSuplica' && em('14') && Sp && t > 28.0) Object.assign(Sp.arms, ROGA_A);
  if (T === 'louvorPerto' && em('14') && Sp && t > 28.0) Object.assign(Sp.arms, ikBaixo(-1, 122 + 30, 580 - 50), ikBaixo(1, 478 - 30, 580 - 50));   // [O1 no LIMITE] as mãos a ~58 da súplica (limite 60)
  if (T === 'louvorSemErgue' && em('14') && Sp && t > 28.0) Sp.ergue = 0.29;   // [O1 no LIMITE] 0,29 (limite 0,3)
  if (T === 'n1Parado' && em('11') && cards.lp9.m.visible) mv('lp9', xLep('lp9', 21.40), LP0.lp9[1]);   // (N1) lp9 parado com a câmera andando: na tela ele vai para TRÁS
  if (T === 'cameraRapida' && em('12')) { const al = [(xLep('lp4', 23.15) + xSam(23.15)) / 2 - 0.52 + 1.2 * (t - 23.15), 1.15, 1.3]; camAt(pos(al, -40, 8.0, -0.45), al, 40, false); }   // (N1) a câmera mais rápida que eles (1,2 > 0,95 m/s)
  if (T === 'levantaPouco' && em('23') && t > 45.3 && Sp) {   // [V2 no LIMITE] o samaritano termina meio agachado: a cabeça sobe só ~14% (limite 15%)
    const fa = Math.round(44.78 * 30), y0 = _lvH[_cena + '|' + fa]; if (y0 !== undefined) { const p0 = { e: 'alegre', look: -0.5, ergue: 0.2, ...SOLTO_O, solas: 'd' };
      const a = bis(aj => { pessoa('sam', K2[0], K2[1], { ...p0, ajoelhado: 1 - aj }, cards.sam.m.material.color.getStyle()); return (y0 - cabecaT130('sam').topo) / H >= 0.14; }, 0, 1);
      pessoa('sam', K2[0], K2[1], { ...p0, ajoelhado: 1 - a }, cards.sam.m.material.color.getStyle()); } }
  if (T === 'copaCabeca' && em('05')) {   // [T2 no LIMITE] uma oliveira posta 8 m ATRÁS da cabeça do leproso mais à esquerda (na reta da câmera) e afastada para a esquerda até ~0,55 raio (limite 0,6)
    const k = Object.keys(LP0).filter(k => cards[k].m.visible).sort((a, b) => cabecaT130(a).x - cabecaT130(b).x)[0], c = CENARIO.find(c => c.tipo === 'oliveira');
    if (k && c) { c.fixo = true; if (_nuvCache[_cena]) _nuvCache[_cena].cen.delete(CENARIO.indexOf(c)); let p = c.g; while (p) { p.visible = true; p = p.parent; }   // (fixo: a regra 68 não a tira do plano)
      c.g.children.forEach(m => { m.visible = true; });
      const copa = c.g.children.filter(m => m.isMesh && m.geometry.type !== 'CylinderGeometry').sort((a, b) => (b.geometry.boundingSphere || (b.geometry.computeBoundingSphere(), b.geometry.boundingSphere)).radius - (a.geometry.boundingSphere || (a.geometry.computeBoundingSphere(), a.geometry.boundingSphere)).radius)[0];
      const F = rostoCartao(k), u = F.clone().sub(cam.position).normalize(), T0 = F.clone().addScaledVector(u, 8); c.g.updateMatrixWorld(true);
      const C0 = copa.geometry.boundingSphere.center.clone().applyMatrix4(copa.matrixWorld), G0 = c.g.position.clone().add(T0.sub(C0)), R0 = camR();
      const pior = () => { let p = null; for (const m of c.g.children) { const f = copaFolga128(k, m); if (f !== null && (p === null || f < p)) p = f; } return p === null ? 9 : p; };
      const s = bis(s => { c.g.position.set(G0.x + R0.x * s, G0.y, G0.z + R0.z * s); c.g.updateMatrixWorld(true); return pior() < 0.55; }, -12, 0); c.g.position.set(G0.x + R0.x * s, G0.y, G0.z + R0.z * s); c.g.updateMatrixWorld(true); } }
  // ═══ [revisão v131] os casos das checagens novas ═══
  if (T === 'escondido' && em('19')) { const k = Object.keys(cards).find(k => !cards[k].m.visible && k !== 'jesus');   // (S1) um cartão tirado pelo motor que estaria a 0,9 m de Jesus (meio dentro do quadro)
    if (k) _visTira[_cena] = { ks: [k], posFn: () => { const P = cards.jesus.m.position, R = camR(); return [P.x + R.x * 0.9, P.z + R.z * 0.9]; } }; }
  if (T === 'garcom' && em('21') && Jp && t > 41.0) Object.assign(Jp.arms, ikFora(1, 540, 610));   // (G1) o ERGUE_B antigo da v131 reprovada: o braço de cima quase na horizontal e o antebraço caído
  if (T === 'olharTela' && em('22') && Jp && t > 43.1) Jp.cabeca = -6;   // (O2) a cabeça gira para o lado errado: as pupilas da ternura vão para longe dele
  if (T === 'olhoCorte' && em('09') && Jp && t < 17.8) Jp.e = 'calmo';   // (regra 81) o 'calmo' (pálpebra caída) logo depois do corte 08 → 09 (olhos abertos no fim do 08)
  if (T === 'c2Dentro' && em('27') && Jp) Object.assign(Jp.arms, ikRamo(-1, 215, 560, 1));   // (C2) o "<": o cotovelo esquerdo no meio do peito e a mão voltando para fora
}
const TESTE_K = +(new URLSearchParams(location.search).get('k') || 0.80);
