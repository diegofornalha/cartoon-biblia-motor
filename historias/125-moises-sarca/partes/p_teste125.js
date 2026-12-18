if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 27.791) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [125] um buraco como o reprovado no v102: "cobre" (27,79) sem proteção

// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/125-moises-sarca/partes/testes.sh): os gerais herdados de 120/116/115/110/107 ADAPTADOS aos planos
//   desta história (o close = Moisés no 29 "não sei"; o par = Jetro (à esquerda) e Moisés (à direita) no 02; o outro close de Moisés = o 35; o objeto-chave = a sarça do 06),
//   alguns com o estado forçado (a regra continua viva mesmo sem fonte, moeda, clamor, festa, joelho ou cochicho nesta história), os do REBANHO (de 115, no 01 e no 19)
//   e os NOVOS [125] (a sarça que não se consome, o fogo, a luz na mão e no cajado, o sinal, o "se irrita", as sandálias, o cobrir o rosto, a voz, a visão do Egito e
//   ninguém dentro do fogo), cada um NO LIMITE da regra
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Jp = em('29') ? _pose.moises : null, D1p = em('02') ? _pose.jetro : null, D4p = em('02') ? _pose.moises : null;
  const M1 = [MB[0] - 0.9, MB[1]];   // o lugar de Moisés no close 29
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const desloca = (O, dxPx, dyPx) => { const d = cam.position.distanceTo(O.position), ppm = fPx() / d, U = V3(0, 1, 0).applyQuaternion(cam.quaternion), R = V3(1, 0, 0).applyQuaternion(cam.quaternion); O.position.addScaledVector(R, dxPx / ppm).addScaledVector(U, -dyPx / ppm); O.updateMatrixWorld(); };
  const chao = (nx, ny) => { const q = V3(nx, ny, 0.5).unproject(cam), d = q.sub(cam.position).normalize(), k = -cam.position.y / d.y; return cam.position.clone().addScaledVector(d, k); };
  // (gerais, herdados)
  if (T === 'cortado' && em('29')) { cards.moises.m.position.addScaledVector(camR(), -1.4); cards.moises.m.updateMatrixWorld(); }
  if (T === 'citado' && em('09')) _foco = [];
  if (T === 'antebracoX' && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && Jp && t > 59.0) Object.assign(Jp.arms, ikRamo(1, 430, 560, Math.round(t * 30) % 2 ? 1 : -1));
  if (T === 'piscaChave' && Jp && Math.abs(t - 59.15) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('29')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('35')) { hemi.intensity *= 1 + 4 * ease(t, 70.1, 70.4); key.intensity *= 1 + 4 * ease(t, 70.1, 70.4); }
  if (T === 'brilhoCorte' && em('29')) { hemi.intensity *= 0.12; key.intensity *= 0.12; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }   // (o corte 28 → 29)
  if (T === 'cabecaFora' && em('03')) camAt([M01[0], 0.55, M01[1] + 1.6], [M01[0], 0.35, M01[1] - 1], 40, false);
  if (T === 'palmaVertical' && Jp) { Jp.palmas = 'e'; if (!_falam.includes('moises')) _falam.push('moises'); }
  if (T === 'fatia' && em('02') && cards.moises.m.visible) { _foco = _foco.filter(k => k !== 'moises'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.moises.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('moises', P.x, P.z); }
  if (T === 'maosDadas' && em('02')) { const a = _maos.jetro, b = _maos.moises; if (a && b) { a[1] = V3(a[1].x, 0.85, a[1].z); b[0] = V3(a[1].x + 0.03, 0.85, a[1].z); } }
  if (T === 'maoCabeca' && D4p) { const P = cards.jetro.m.position, R = camR(); const Q = P.clone().addScaledVector(R, 0.75); mv('moises', Q.x, Q.z); Object.assign(D4p.arms, ikRamo(-1, -60, 380, -1)); }
  if (T === 'bracoT' && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('02')) { _grupo = { nome: 'os dois', ks: ['jetro', 'moises'], n: 2 }; cards.moises.m.visible = false; }
  if (T === 'ceuFaixa' && em('24')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('29')) _alt = 0;
  if (T === 'figRosto' && em('02') && cards.moises.m.visible) { _foco = _foco.filter(k => k !== 'moises'); _grupo = null; const P = cards.jetro.m.position, F = cam.position.clone().sub(P).setY(0).normalize(); mv('moises', P.x + 0.05 * camR().x - 0.4 * F.x, P.z + 0.05 * camR().z - 0.4 * F.z); }
  if (T === 'jumpCut' && em('10') && t < 18.3) { const [p, l, f] = camDois(MP, 6.8, 1.2, 34, 0.1, -0.43, 0.45); camAt(p, l, f); }   // a câmera do FIM do 09 no começo do 10
  if (T === 'maoCai' && em('02') && t > 3.6) Object.assign(_pose.moises.arms, ikRamo(1, 440, 380, 1));   // a mão direita ERGUIDA no fim do 02 (no 03 ela está solta)
  if (T === 'poseSalta' && em('29') && t < 57.7) Object.assign(_pose.moises.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));
  if (T === 'surge' && em('02') && t < 3.0 && cards.jetro.m.visible) cards.jetro.m.visible = false;
  if (T === 'citadoEscondido' && em('09')) { const F = rostoCartao('moises'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }   // (o citado do 09: "moisés!" 16,35)
  if (T === 'bracoEnganchado' && D1p && D4p) { const P = cards.jetro.m.position, R = camR(), F = cam.position.clone().sub(P).setY(0).normalize(); mv('moises', P.x + 0.5 * R.x - 0.4 * F.x, P.z + 0.5 * R.z - 0.4 * F.z); Object.assign(D1p.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('jetro', ...bracoPos(D1p.arms, 1).cot), m = uvVis('moises', Cw); Object.assign(D4p.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && Jp && t > 59.7) { _maoPeito = { k: 'moises', desde: 59.6 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  // (S13 · a mão no peito DIREITA, no 10: v 491 (2/3 do cinto ao queixo = 490); u 366 (o peito vai até 365))
  if (T === 'peitoDBaixo' && em('10') && t > 18.8) Object.assign(_pose.moises.arms, ikBaixo(1, 304, 491));
  if (T === 'peitoDFora' && em('10') && t > 18.8) Object.assign(_pose.moises.arms, ikBaixo(1, 366, 484));
  if (T === 'rostoFig' && em('02') && cards.jetro.m.visible) { const F = frente(rostoCartao('jetro'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('02') && cards.jetro.m.visible) cards.jetro.m.material.opacity = 0.5;
  if (T === 'tinge' && em('29') && cards.moises.m.visible) cards.moises.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 59.1, 59.8)));
  if (T === 'tingeCorte' && em('29') && cards.moises.m.visible) cards.moises.m.material.color.set('#7a6a70');   // Moisés muda de cor no corte 28 → 29
  if (T === 'maoBarba' && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('02') && cards.moises.m.visible) { const P = cards.jetro.m.position, R = camR(); mv('moises', P.x + 0.34 * R.x, P.z + 0.34 * R.z - 0.05); }
  if (T === 'rostoTodos' && em('02') && cards.moises.m.visible) { const P = cards.jetro.m.position, F = cam.position.clone().sub(P).setY(0).normalize(); mv('moises', P.x - 0.6 * F.x, P.z - 0.6 * F.z); }
  if (T === 'objCortado' && em('05')) { SARCA_G.position.addScaledVector(camR(), 2.4); SARCA_G.updateMatrixWorld(); }   // o objeto-chave do 06 (a sarça) empurrado para fora
  if (T === 'olhar' && em('04')) { _pose.moises.look = 0; _pose.moises.cabeca = 0; }
  if (T === 'sentado' && em('02')) _pose.jetro.sd = 1;
  if (T === 'figuraLuz' && Jp) Jp.luz = true;
  if (T === 'letra' && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && Jp && t > 59.1) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  if (T === 'gotaAntes' && Jp && t > 58.9) { chuvaTraco(t, 'moises', 59.1, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'darSalta' && em('29') && t > 58.9 && t < 59.2) { MOEDA_LEAD.position.copy(frente(maoW('moises', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('moises', -1), 0.06), palavra: 59.2, desde: 58.8, dono: null, recebe: 'moises' }; }
  if (T === 'receberSemConcha' && Jp && t > 58.9 && t < 59.4) { MOEDA_LEAD.position.copy(frente(maoW('moises', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('moises', -1), 0.06), palavra: 59.2, desde: 58.8, dono: null, recebe: 'moises' }; Jp.concha = null; }
  if (T === 'luzAntes' && em('02')) contraluz('moises', 1);
  if (T === 'bebeVinho' && D1p) { D1p.calice = 'd'; D1p.frente = 'd'; }
  if (T === 'rubor' && D1p) D1p.rubor = 1;
  if (T === 'caliceAlto' && D1p) { D1p.calice = 'd'; Object.assign(D1p.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('02')) _fonte = true;
  if (T === 'jatoLonge' && D1p) { _fonte = true; _beber = { k: 'jetro', desde: 99 }; jatoAte(frente(maoW('jetro', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && D1p) { _fonte = true; _beber = { k: 'jetro', desde: 99 }; jatoAte(frente(maoW('jetro', 1), 0.05), t, false); D1p.concha = null; }
  if (T === 'bebeLonge' && D1p) { _beber = { k: 'jetro', desde: 0 }; POCA_MAO.visible = true; D1p.concha = 'd'; }
  if (T === 'bebeSeco' && D1p) { _beber = { k: 'jetro', desde: 0 }; POCA_MAO.visible = false; D1p.concha = 'd'; }
  if (T === 'gotaRosto' && D1p) _gotasMao = [rostoCartao('jetro')];
  if (T === 'vendMoeda' && D1p && D4p) { _semPreco = { dono: 'jetro', vend: 'moises', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = 'e'; D4p.moedas = 'e'; }
  if (T === 'moedaSome' && D1p && D4p) { _semPreco = { dono: 'jetro', vend: 'moises', desde: 0, ate: 99 }; D1p.moedas = null; D4p.palmas = 'e'; }
  if (T === 'semRecusa' && D1p && D4p) { _semPreco = { dono: 'jetro', vend: 'moises', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = null; }
  if (T === 'naoQueixo' && D4p) { Object.assign(D4p.arms, ikBaixo(-1, 266, 489)); D4p.palmas = 'e'; D4p.palmasK = 0.85; _nao = { k: 'moises', sd: -1 }; }
  if (T === 'cestoCheio' && em('02')) _cestoVazio = { k: 'moises' };
  if (T === 'cestoSorri' && D1p) { _cestoVazio = { k: 'jetro' }; D1p.e = 'alegre'; }
  if (T === 'ouveVira' && D1p) { _ouve = { ks: ['jetro'], desde: 0, alvo: 'moises' }; D1p.look = -0.5; }
  if (T === 'ouveReto' && D1p) { _ouve = { ks: ['jetro'], desde: 0, alvo: 'moises' }; D1p.ergue = 0; D1p.cabeca = 0; }
  if (T === 'almaSem' && em('35')) _alma = { k: 'moises', desde: 0 };
  if (T === 'almaFrente' && em('35')) { _alma = { k: 'moises', desde: 0 }; brilha('moises', 1); GLOWS.forEach(m => { if (m.userData.dono === 'moises' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && Jp) { Jp.paoMordido = true; _come = { k: 'moises', palavra: t }; Object.assign(Jp.arms, ikRamo(1, 404, 560, 1)); Jp.paoMao = 'd'; }
  if (T === 'semMordida' && Jp) { _come = { k: 'moises', palavra: 59.0 }; Jp.paoMordido = false; Jp.paoMao = 'd'; }
  if (T === 'gotasReta' && Jp && t > 58.9) { chuvaTraco(t, 'moises', 59.1, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(M1[0] - 0.4, 1.0 + 0.05 * i, M1[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && D1p) Object.assign(D1p.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('04')) { const x = HB - 6.0 - 0.5 * (1 - clamp((t - 5.9) / 1.05)); mv('moises', x, 0.9); _partida = { moises: proj(x, 1.0, 0.9)[0] }; _entra = null; }   // a entrada encurtada: < 1/3 da largura
  if (T === 'gotaDisco' && Jp && t > 58.9) orbe(V3(M1[0] - 0.8, 2.0, M1[1]), 1);
  if (T === 'bocaAntiga' && D1p) { Object.assign(D1p.arms, ikRamo(1, 400, 440, -1)); D1p.frente = 'd'; D1p.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('02') && t > 3.4) { _come = { k: 'jetro', palavra: 99 }; migalhas(t, 3.4, frente(poseCartao('jetro', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && D1p) { paoOferta('jetro', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'jetro', O: PAO.m }; }
  if (T === 'gola' && Jp && t > 59.7) { _maoPeito = { k: 'moises', desde: 59.6 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, com o estado forçado: ninguém ajoelha nem senta nesta história)
  if (T === 'semSolas' && em('01')) { _pose.moises.aj = 1; _pose.moises.solas = false; _ajoelha = { k: 'moises' }; }
  if (T === 'ajoelhaBaixo' && em('29')) { _pose.moises.aj = 1; _pose.moises.solas = true; }
  if (T === 'ajoelhaSalta' && em('01') && t > 1.0 && t < 1.5) { _pose.moises.aj = Math.round(t * 30) % 2 ? 1 : 0; _pose.moises.solas = true; _ajoelha = { k: 'moises' }; }
  if (T === 'sentadoFrente' && em('29')) _pose.moises.sd = 1;
  if (T === 'bordaV10' && em('02') && cards.jetro.m.visible) { const q = V3(0.92 * -1, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.jetro.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)).addScaledVector(camR(), 0.26); mv('jetro', P.x, P.z); }
  if (T === 'cabeloMao' && em('35')) { Object.assign(_pose.moises.arms, ikBaixo(-1, 164, 432), ikBaixo(1, 436, 432)); _pose.moises.concha = true; }   // as mãos junto da BARBA de Moisés (regra 199)
  if (T === 'maoEncosta' && D1p && D4p) { const P = cards.moises.m.position, R = camR(); mv('jetro', P.x - 0.62 * R.x, P.z - 0.62 * R.z); Object.assign(D1p.arms, ikRamo(1, 660, 560, 1)); }
  if (T === 'arestaPorta' && em('35')) { const Q = [PORTA_C.x + 0.62, CP[1]]; mv('moises', ...Q); closeAt(Q, t, -8, 3.3, 1.2); _fora = true; }   // a quina da PORTA da casa de 115 (que continua no mundo) atrás da cabeça
  if (T === 'arestaTorre' && em('01')) { const Q = [HX - 0.2 + 1.3, -24.5]; mv('moises', ...Q); closeAt(Q, t, 0, 3.3, 1.0); _fora = true; }
  if (T === 'clamorSorri' && em('35')) { _clamor = { k: 'moises', desde: 0 }; _pose.moises.e = 'alegre'; }
  if (T === 'clamorErgue' && em('35')) { _clamor = { k: 'moises', desde: 0 }; Object.assign(_pose.moises.arms, ikRamo(1, 420, 300, 1)); }
  if (T === 'silencioFala' && Jp) { _silencio = { k: 'moises', a: 0, b: 99 }; Jp.e = 'falaCalmo'; }
  if (T === 'empurra' && D1p) { _despacha = { k: 'jetro', desde: 0, ate: 99 }; D1p.palmas = 'e'; }
  if (T === 'feSemSorriso' && Jp) { _fe = { k: 'moises', desde: 0 }; Jp.e = 'serenoN'; Jp.concha = 'e'; }
  if (T === 'jumpCut78' && em('28') && t < 55.75) { const [p, l, f] = camDois(MB, 5.8, 1.2, 36, 0.2, -0.42, 0.5); camAt(p, l, f); }   // a câmera do FIM do 27 no começo do 28: jump cut
  if (T === 'altVisivel' && em('02')) altPara('jetro', 0.24);   // NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('02')) { _grupo = null; _foco = ['jetro']; altPara('moises', 0.24); _pose.moises.e = t > 3.4 ? 'falaAlegre' : 'alegre'; }   // Moisés muda a boca com 24% (no limite)
  if (T === 'bronca' && em('35')) { _semBronca = { k: 'moises', desde: 0 }; _pose.moises.e = 'angry'; }
  if (T === 'festaSemSorriso' && em('02') && t > 3.4) { _festa = { ks: ['jetro', 'moises'], desde: 3.3 }; _pose.moises.e = 'sad'; }
  if (T === 'festaMaoAlta' && em('02') && t > 3.4) { _festa = { ks: ['jetro', 'moises'], desde: 3.3 }; Object.assign(_pose.moises.arms, ikBaixo(1, 470, 454)); }   // NO LIMITE: a mão em v 454 (o ombro é 455)
  if (T === 'semGracaSorri' && em('02')) { _semGraca = { ks: ['jetro', 'moises'], desde: 0 }; _pose.jetro.e = 'alegre'; }
  if (T === 'semGracaErgue' && em('02')) { _semGraca = { ks: ['jetro', 'moises'], desde: 0 }; _pose.moises.queixo = 0; }
  if (T === 'arrependeTriste' && em('35') && t > 70.3) { _arrepende = { k: 'moises', a: 70.0, b: 70.3 }; _pose.moises.e = 'sad'; }
  if (T === 'arrependeAntes' && em('35') && t < 70.0) { _arrepende = { k: 'moises', a: 70.0, b: 70.3 }; _pose.moises.queixo = 0; }
  const vaoPara2 = (a, b, alvo) => { for (let i = 0; i < 4; i++) { const v = vaoCabecas(a, b), ppm = fPx() / cam.position.distanceTo(cards[b].m.position), s = SPx(cards[b].m.position)[0] > SPx(cards[a].m.position)[0] ? 1 : -1, P = cards[b].m.position.clone().addScaledVector(camR(), s * (alvo * W - v) / ppm); mv(b, P.x, P.z); } };
  if (T === 'cochichoEncosta' && em('02')) { _cochicha = { ks: ['jetro', 'moises'], desde: 0 }; vaoPara2('jetro', 'moises', 0.019); }   // NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('02')) { _cochicha = { ks: ['jetro', 'moises'], desde: 0 }; vaoPara2('jetro', 'moises', 0.053); }   // 5,3% (> 5%)
  if (T === 'molduraFora' && em('29')) MOLDURA.visible = true;
  if (T === 'portaFatiada' && em('19')) { const [x, z] = PORTA_P; camAt([x, 1.2, z + 4.0], [x + 0.72, 1.0, z], 38); }   // a porta do curral de 115 (no pasto da visão) cruzando a borda esquerda
  if (T === 'virilha' && Jp && t > 58.89 && t < 59.01) Object.assign(Jp.arms, ikRamo(1, 404, 616, 1));   // 4 quadros (o limite é 3)
  if (T === 'virilhaJuntas' && Jp && t > 58.89 && t < 58.94) Object.assign(Jp.arms, ikRamo(-1, 250, 640, -1), ikRamo(1, 359, 640, 1));
  if (T === 'virilha02' && D4p && t > 3.39 && t < 3.51) Object.assign(D4p.arms, ikRamo(1, 404, 616, 1));   // no par (outro plano): 4 quadros
  if (T === 'pupilaAlta' && Jp) Jp.cima = 0.31;
  if (T === 'luzCeuAntes' && em('29')) { const B = atras(poseCartao('moises', 330, -560), 2.0); glowT('p', B.x, B.y, B.z, 5.5, 0.4, 3.0); }   // a luz do alto ANTES do instante do plano (LUZ_PLANOS: o 30 em 60,55)
  // (o REBANHO, de 115: no 01 o bolo de Jetro; no 19 o rebanho do pasto da visão, dentro da moldura)
  if (T === 'rebanhoReta' && em('01')) { const v = REBANHO.filter(a => a.G.visible).slice(0, 4), O = chao(-0.45, -0.55), R = camR(); v.forEach((a, i) => { const P = O.clone().addScaledVector(R, 0.42 * i); a.G.position.set(P.x, a.G.position.y, P.z); a.G.rotation.y = Math.atan2(-R.z, R.x); a.G.updateMatrixWorld(true); }); }
  if (T === 'rebanhoCurva' && em('01')) { const v = REBANHO.filter(a => a.G.visible).slice(0, 3), O = chao(0, -0.5), R = camR(), F = V3(-R.z, 0, R.x), ry0 = Math.atan2(-R.z, R.x); v.forEach((a, i) => { const th = -0.25 + 0.25 * i, P = O.clone().addScaledVector(R, 1.6 * Math.sin(th)).addScaledVector(F, 1.6 * (1 - Math.cos(th))); a.G.position.set(P.x, a.G.position.y, P.z); a.G.rotation.y = ry0 - th; a.G.updateMatrixWorld(true); }); }
  if (T === 'rebanhoColuna' && em('01')) { const v = REBANHO.filter(a => a.G.visible).slice(0, 4), R = camR(), F = V3(-R.z, 0, R.x), O = chao(-0.3, -0.35);
    for (let pass = 0; pass < 2; pass++) { const q = REBANHO.filter(a => a.G.visible).map(a => SPx(a.G.position)), nn = q.map((a, i) => Math.min(...q.filter((_, j) => j !== i).map(b => Math.hypot(a[0] - b[0], a[1] - b[1])))).sort((a, b) => a - b), tip = nn[Math.floor(nn.length / 2)];
      v.forEach((a, i) => { const P = O.clone().addScaledVector(F, -0.9 * i); a.G.position.set(P.x, a.G.position.y, P.z); a.G.rotation.y = i * Math.PI / 2; a.G.updateMatrixWorld(true); });
      const B = v[1].G, ppm = fPx() / cam.position.distanceTo(B.position); B.position.addScaledVector(R, 0.18 * tip / ppm); B.updateMatrixWorld(true); } }
  if (T === 'rebanhoLinha3' && em('01')) { const v = REBANHO.filter(a => a.G.visible).slice(0, 3), O = chao(-0.45, -0.55), R = camR(); [0, 0.42, 0.42 * 2.14].forEach((x, i) => { const P = O.clone().addScaledVector(R, x), a = v[i]; a.G.position.set(P.x, a.G.position.y, P.z); a.G.rotation.y = i * 2 * Math.PI / 3; a.G.updateMatrixWorld(true); }); }
  // (a MOLDURA: o limite de 5% conta da borda INTERNA medida no render, MOLD_IN = 0,0444) Aarão a 4,9% dela no 34; a pilha de tijolos como objeto-chave a 4,9% no 17
  const contX = k => { const c = cards[k], q = c.q; let x0 = 1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { const P = doCartao(k, i / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] < 1) x0 = Math.min(x0, (r[0] + 1) / 2); break; } } return x0; };
  const bordaPara = (k, alvo) => { for (let i = 0; i < 3; i++) { const ppm = fPx() / cam.position.distanceTo(cards[k].m.position), P = cards[k].m.position.clone().addScaledVector(camR(), (alvo - contX(k)) * W / ppm); mv(k, P.x, P.z); } };
  if (T === 'bordaMoldura' && em('34') && cards.arao.m.visible) bordaPara('arao', MOLD_IN() + 0.049);
  if (T === 'objChaveMoldura' && em('17')) { const O = PILHAS[2]; _obj = ['pilha', [O]]; for (let i = 0; i < 3; i++) { const c = caixaTela([O]); if (!c) break; const ppm = fPx() / cam.position.distanceTo(new THREE.Box3().setFromObject(O).getCenter(V3(0, 0, 0))); O.position.addScaledVector(camR(), -((c.x0 + 1) / 2 - (MOLD_IN() + 0.049)) * W / ppm); O.updateMatrixWorld(true); } }
  if (T === 'rebanhoMoldura' && em('19')) { REBANHO[8].G.visible = true; const a = REBANHO.find(a => a.G.visible);   /* [r3] o 19 ficou sem ovelhas: o caso mostra uma */ if (a) { const b = new THREE.Box3().setFromObject(a.G), q = proj(b.min.x, b.min.y, b.max.z), ppm = fPx() / cam.position.distanceTo(a.G.position), dx = ((q[0] + 1) / 2 - (MOLD_IN() + 0.049)) * W / ppm; a.G.position.addScaledVector(camR(), -dx); a.G.updateMatrixWorld(true); } }   // NO LIMITE: 4,9% da borda INTERNA (medida no render: MOLD_IN 0,0444)

  // ═════════ [125] os casos NOVOS, NO LIMITE ═════════
  // S1 · a sarça se consome: 6 de 7 tufos (um some); o tufo de baixo ACINZENTADO até g − max(r, b) = 11 no render (o limite é 12)
  if (T === 'tufoSome' && em('05')) SARCA_TUFOS[6].visible = false;
  if (T === 'tufoCinza' && em('05')) SARCA_TUFOS[0].material.color.set(TUFO_CINZA);
  // S2 · o fogo com contraste 39 (o limite é 40): as chamas e o brilho mais transparentes
  if (T === 'fogoFraco' && em('05')) { CHAMAS_S.forEach(c => { c.G.material.transparent = true; c.G.material.opacity = FOGO_FRACO; }); if (_fogoS) _fogoS.gs.forEach(m => { m.material.opacity *= FOGO_FRACO; }); }   // (as chamas E o brilho quente atrás delas)
  // S3 · uma chama a 1,9% do contorno desenhado da cabeça de Moisés (o limite é 2%): Moisés empurrado para o lado do fogo no close 09
  if (T === 'chamaCabeca' && em('09')) for (let i = 0; i < 6; i++) { const E = cabecaTela('moises'); if (!E) break; let dm = 1e9, lado = 1;
    for (const c of CHAMAS_S) { const T2 = chamaTela(c), cx = clamp(E.px[0], T2.x0, T2.x1), cy = clamp(E.px[1], T2.y0, T2.y1), d = foraCabeca('moises', cx, cy); if (d < dm) { dm = d; lado = cx > E.px[0] ? 1 : -1; } }
    const ppm = fPx() / cam.position.distanceTo(cards.moises.m.position); cards.moises.m.position.addScaledVector(camR(), lado * (dm - 0.019 * W) / ppm); cards.moises.m.updateMatrixWorld(); }
  // S4 · um brilho do fogo com altura 1,59× a largura (o limite é 1,6)
  if (T === 'fogoDisco' && em('05') && _fogoS) { const m = _fogoS.gs[0]; if (m) m.scale.y = 1.59 * m.scale.x; }
  // S5 · a luz na mão / o cajado com contraste 39 (o limite é 40)
  if (T === 'maoFraca' && em('30') && _luzMao) _luzMao.ms.forEach(m => { m.material.opacity *= MAO_FRACA; });
  if (T === 'cajFraco' && em('30') && _luzCaj) _luzCaj.ms.forEach(m => { m.material.opacity *= CAJ_FRACO; });
  // S6 · o sinal: a chama de cima 2 px FORA do quadro enquanto a luz da mão cresce; só 2 traços à vista; o traço mais perto a 6,1% do alvo (o limite é 6%)
  if (T === 'sinalSemOrigem' && em('30') && _luzMao && _luzMao.o > 0.01 && _luzMao.o < 0.9) for (let i = 0; i < 3; i++) { const T2 = chamaTela(CHAMAS_S[0]); desloca(CHAMAS_S[0].G, 0, -(T2.y0 + 2)); }
  if (T === 'sinalDois' && em('30') && _luzMao && _luzMao.o > 0.01 && _luzMao.o < 0.9) _faiscas.filter(m => m.visible && m.material.opacity > 0.05).slice(2).forEach(m => { m.visible = false; });
  if (T === 'sinalLonge' && em('30') && _luzMao && _luzMao.o > 0.01 && _luzMao.o < 0.9) for (let i = 0; i < 4; i++) { const D = SPx(_luzMao.P), vs = _faiscas.filter(m => m.visible && m.material.opacity > 0.05); if (!vs.length) break;
    const ds = vs.map(m => { const q = SPx(m.position); return Math.hypot(q[0] - D[0], q[1] - D[1]); }), dn = Math.min(...ds); vs.forEach(m => desloca(m, -(0.061 * W - dn), 0)); }
  // S7 · "se irrita": o fogo cresce 1,36× (o limite é 1,35); o recuo com cara de raiva; o recuo de só 24 cm (o limite é 25)
  if (T === 'cresceDemais' && em('33') && _fogoS && t > 66.7) _fogoS.cresce = 1.36;
  if (T === 'recuaRaiva' && em('33') && t >= 66.6) _pose.moises.e = 'angry';
  if (T === 'recuaCurto' && em('33')) { const Q = [MB[0] - 0.9, MB[1]], n = V3(Q[0] - SARCA.x, 0, Q[1] - SARCA.z).normalize(), q = clamp((t - 66.6) / 0.33); mv('moises', Q[0] + n.x * 0.24 * sm(q), Q[1] + n.z * 0.24 * sm(q)); }   // (a medida começa em _recua.a = 66,6)
  // S8 · Moisés calçado de novo no 14; as sandálias 1,1 mm fora do lugar (o limite é 1 mm)
  if (T === 'calcado' && em('14')) _pose.moises.desc = false;
  if (T === 'sandaliaMove' && em('14')) { SANDALIAS.position.x += 0.0011; SANDALIAS.updateMatrixWorld(true); }
  // S9 · cobrir o rosto com a mão em v 421 (o limite da frente do rosto é 420); o queixo 0,79 (o limite é 0,8)
  // S10 · no "moisés!" (16,35) o pulso do fogo a 0,49 (o limite é 0,5)
  if (T === 'chamadoFraco' && em('09') && _fogoS && Math.abs(t - 16.5) < 0.05) _fogoS.pulso = 0.49;
  // S11 · a visão do Egito: um rosto de raiva; uma mão em v 454 (o ombro é 455)
  if (T === 'visaoRaiva' && em('17')) _pose.pub2.e = 'angry';
  if (T === 'visaoMaoAlta' && em('17')) Object.assign(_pose.pub2.arms, ikBaixo(1, 470, 454));
  // S12 · Moisés a 0,89 m da sarça (o limite é 0,9)
  if (T === 'dentroFogo' && em('11')) mv('moises', SARCA.x + 0.89 * U_S[0], SARCA.z + 0.89 * U_S[1]);
  // ——— [r2] casos novos da revisão 1 (cada um PRECISA falhar) ———
  const corDe = k => cards[k].m.material.color.getHex();
  // S9 · o "cobre o rosto" REPROVADO (o punho na ponta da barba, os olhos fechados, nada coberto): medido no desenho, 70% do rosto à mostra
  if (T === 'maoQueixo' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'temor', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: -0.5, ...CURVA(1), ...cobreM(1) }, corDe('moises'));
  // [r3] S9 · curvar-se POUCO (o rosto baixa < 40 px no desenho) e curvar-se PARA a sarça (o rosto anda para o lado do fogo); S15 · o DISCO DA NUCA (rostoChao, o reprovado
  //   da rodada 2) e o disco no LIMITE (cabelo pintado no canvas até passar de 60% da elipse do rosto)
  if (T === 'curvaRasa' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'temor', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: -0.7, ...CURVA(CURVA_RASA) }, corDe('moises'));
  if (T === 'curvaSarca' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'temor', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: 0.7, ...CURVA(1), lean: 6, nega: 18 }, corDe('moises'));
  if (T === 'viraPouco' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'temor', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: -0.7, ...CURVA(1), lean: 0, nega: VIRA_NEGA }, corDe('moises'));
  // [r4 · 1] o temor que não se lê: a cabeça TOMBADA de lado 5° (> 4°), o tronco a 13° (> 12°), olhos de sono ('reverente') e a sarça logo FORA do quadro (o close antigo, no limite)
  if (T === 'cobreTomba' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'temor', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: -0.7, ...CURVA(1), cabeca: -5 }, corDe('moises'));
  if (T === 'cobreInclina' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'temor', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: -0.7, ...CURVA(1), lean: -13 }, corDe('moises'));
  if (T === 'cobreSono' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'reverente', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: -0.7, ...CURVA(1) }, corDe('moises'));
  if (T === 'cobreSemSarca' && em('15')) { const r = camDois0(MB, 8.6, 1.0, 38, 0.7, -0.35, SEM_SARCA_XB); cam.position.set(...r[0]); cam.up.set(0, 1, 0); cam.lookAt(...r[1]); cam.fov = r[2]; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
  if (T === 'nucaDisco' && em('15') && t > 28.2) pessoa('moises', ...MB, { e: 'serenoN', blink: false, ...CAJ, cajado: true, pesDescalcos: true, look: -0.6, cabeca: -9, aceno: 50, queixo: 1, rostoChao: true }, corDe('moises'));
  if (T === 'nucaLimite' && em('15') && t > 28.2) { const g = cards.moises.g, cv = g.canvas, [r, gg, b] = corRGB(ELENCO.moises.cabelo);   // (putImageData: sem o clip que o desenho deixa no contexto)
    for (let v = 195; v <= 405 && cabeloRosto('moises') <= NUCA_MAX; v += 3) { const img = g.getImageData(0, 0, cv.width, cv.height);
      for (let u = 185; u <= 415; u += 3) { if (((u - 300) / 115) ** 2 + ((v - 300) / 105) ** 2 > 1.05) continue; const [x, y] = rostoNoCanvas('moises', u, v);
        for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= cv.width || Y >= cv.height) continue; const i = (Y * cv.width + X) * 4; img.data[i] = r; img.data[i + 1] = gg; img.data[i + 2] = b; img.data[i + 3] = 255; } }
      g.putImageData(img, 0, 0); } }
  // S16 · um quad de luz com o chão a 89% da meia-altura (a borda reta de luz no chão reprovada; o limite é 90%)
  // [r4 · 2] S17: o brilho do fogo passa da aresta do paredão por pouco (a folga negativa: a elipse do brilho entra no céu) → "BRILHO NO CÉU" com a diferença logo acima de 25
  if (T === 'brilhoCeu') TETO_BRILHO = TETO_CEU;
  if (T === 'bordaDura' && em('23')) { const P = cards.moises.m.position; glowT('p', P.x, 0.03 + 0.89 * 1.5, P.z - 0.35, 1.9, 0.3, 3.0); }
  // S11b · a cara 'tired' reprovada (as pálpebras pesadas em V): medida no desenho
  if (T === 'sobrancelhaV' && em('17')) for (const [k, [x, z]] of Object.entries(POVO_EG)) pessoa(k, x, z, { e: 'tired', blink: false, look: 0, queixo: 0.55, ...SOLTO_O }, corDe(k));
  // S14 · a palma ENTRANDO na sarça (o 32 reprovado)
  if (T === 'maoNaSarca' && em('32')) Object.assign(_pose.moises.arms, ikBaixo(1, MAO_SARCA_U, 560));
  // S8b · o insert entrando DEPOIS da palavra "sandálias" (o corte antigo, 22,75)
  if (T === 'sandaliaTarde' && em('13') && t < 22.75) _obj = null;
  // I11/K1 · a sarça cortada pela borda direita no 09 (a câmera reprovada)
  if (T === 'sarcaCortada' && em('09')) { const [p, l, f] = camDois0(MP, 5.3, 1.3, 34, 0.0, -0.33, 0.62); camAt(p, l, f); }
  // K1 · o monte cortado nas duas bordas (a câmera reprovada do 24, do pé do monte)
  if (T === 'monteCortado' && em('24')) camAt([HB - 0.9, 1.25, -10.3], [HB, 5.9, -34], 44);
  // JC · um corte no MEIO do plano da sarça (o 05 → 06 reprovado: a mesma sarça, mesmo ângulo, quase do mesmo tamanho)
  if (T === 'jumpCutObj') { if (!CORTES.includes(9.2)) { CORTES.push(9.2); CORTES.sort((a, b) => a - b); } if (em('05') && t >= 9.2) _cena = '06 corte falso'; }
}
let TUFO_CINZA = '#6a8459', FOGO_FRACO = 0.184, MAO_FRACA = 0.19, CAJ_FRACO = 0.55, MAO_SARCA_U = 461, CURVA_RASA = 0.38, VIRA_NEGA = -11, SEM_SARCA_XB = 1.36, TETO_CEU = -0.022;   // (os valores NO LIMITE, medidos no render: partes/testes.sh)
