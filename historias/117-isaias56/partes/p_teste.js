// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/117-isaias56/partes/testes.sh): os gerais herdados de 115/110/107/106/105/103 ADAPTADOS aos planos
//   desta história (o close = es1 no 12/13; o par de figuras = es1/es2 no 07; quem ajoelha/senta = pv2 no close 05; o objeto-chave = a OFERTA do 16), alguns com o estado
//   forçado (a regra continua viva mesmo sem fonte, moeda, clamor ou fé nesta história), e os novos [117] NO LIMITE (regra 140). Os casos das regras SÓ de 115 (ovelha,
//   rebanho, moldura, cajado, pastor, Jesus, fariseus, festa, cochicho) saíram: nesta história não há o que elas medem (a AUDIT delas fica, sem estado, sem efeito)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Jp = _pose.es1, Cp = _pose.pv2, D1p = _pose.es1, D4p = _pose.es2, Ap = _pose.anc1, P12 = [EX - 3.6, 0.9];
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const contX = k => { const c = cards[k], q = c.q; let x0 = 1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { const P = doCartao(k, i / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] < 1) x0 = Math.min(x0, (r[0] + 1) / 2); break; } } return x0; };
  // o FEIXE inteiro deslocado de d metros (para o lado da câmera: camR)
  const feixeMv = d => { if (!_feixe) return; const v = camR().multiplyScalar(d); _feixe.P = _feixe.P.clone().add(v); _feixe.ms.forEach(m => { m.position.add(v); m.updateMatrixWorld(); }); POCA_H.position.add(v); POCA_H.updateMatrixWorld(); };
  const raioEm = (yy) => { let r = 0; for (const m of _feixe.ms) { const hh = 0.5 * m.scale.y, d = (yy - m.position.y) / hh; if (Math.abs(d) < 1) r = Math.max(r, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); } return r; };
  const ppmEm = P => fPx() / cam.position.distanceTo(P);
  // (gerais: o close é es1 no 12 — 27,64–31,08, as mãos juntas baixas; o par é es1/es2 no 07 — 15,46–18,48)
  if (T === 'cortado' && em('12')) { cards.es1.m.position.addScaledVector(camR(), -1.4); cards.es1.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('12') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('12') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && em('12') && Jp && t > 29.1) { Object.assign(Jp.arms, ikRamo(1, 420, 560, 1)); const P = Jp.arms, m = bracoPos(P, 1).mao, s0 = ramoDe(P, 1); if (Math.round(t * 30) % 2) Object.assign(P, ikRamo(1, m[0], m[1], -s0)); }   // o braço DOBRADO (no 12 os braços estão soltos: com o braço reto o cotovelo não tem lado)
  if (T === 'piscaChave' && em('13') && Jp && Math.abs(t - 31.9) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('12')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('19')) { hemi.intensity *= 1 + 4 * ease(t, 46.1, 46.4); key.intensity *= 1 + 4 * ease(t, 46.1, 46.4); }
  if (T === 'brilhoCorte' && em('06')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('05')) camAt([PV.pv2[0], 0.55, PV.pv2[1] + 1.6], [PV.pv2[0], 0.35, PV.pv2[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('12') && Jp) { _falam.push('es1'); Jp.palmas = 'e'; }   // es1 FALANDO (forçado: no 12 ele cala) com a palma vertical
  if (T === 'fatia' && em('07') && cards.es2.m.visible) { _foco = _foco.filter(k => k !== 'es2'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.es2.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('es2', P.x, cards.es2.m.position.z); }
  if (T === 'maosDadas' && em('07')) { const a = _maos.es1, b = _maos.es2; if (a && b) { a[0] = V3(a[0].x, 0.85, a[0].z); b[1] = V3(a[0].x - 0.03, 0.85, a[0].z); } }
  if (T === 'maoCabeca' && em('07') && D1p) { const P = cards.es2.m.position; mv('es1', P.x - 0.7, P.z); Object.assign(D1p.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && em('12') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('03')) cards.pv2.m.visible = false;   // o 03 tem o _grupo de 3
  if (T === 'ceuFaixa' && em('20')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && em('12') && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('12')) _alt = 0;
  if (T === 'figRosto' && em('07') && cards.es2.m.visible) { _foco = _foco.filter(k => k !== 'es2'); _grupo = null; const P = cards.es1.m.position; mv('es2', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('13') && t < 31.5) closeAt(P12, t, 10, 4.3, 1.15, 34, -0.02);   // a câmera do FIM do 12 (o mesmo close de es1)
  if (T === 'maoCai' && em('12') && Jp && t > 30.95) Object.assign(Jp.arms, ikRamo(-1, 160, 380, -1));   // a mão esquerda ERGUIDA no fim do 12 (no 13 ela está baixa)
  if (T === 'poseSalta' && em('13') && Jp && t < 31.4) Object.assign(Jp.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));
  if (T === 'surge' && em('07') && t < 15.8 && cards.es2.m.visible) cards.es2.m.visible = false;
  if (T === 'citadoEscondido' && em('01')) { const F = rostoCartao('pv1'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && em('07') && D1p && D4p) { const P = cards.es1.m.position; mv('es2', P.x + 0.5, P.z - 0.4); Object.assign(D1p.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('es1', ...bracoPos(D1p.arms, 1).cot), m = uvVis('es2', Cw); Object.assign(D4p.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && em('04') && Ap && t > 8.6) { _maoPeito = { k: 'anc1', desde: 8.5 }; Object.assign(Ap.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('07') && cards.es2.m.visible) { const F = frente(rostoCartao('es2'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('07') && cards.es2.m.visible) cards.es2.m.material.opacity = 0.5;
  if (T === 'tinge' && em('05') && cards.pv2.m.visible) cards.pv2.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 10.6, 11.3)));
  if (T === 'tingeCorte' && em('13') && cards.es1.m.visible) cards.es1.m.material.color.set('#7a6a70');   // es1 muda de cor no corte 12 → 13
  if (T === 'maoBarba' && em('12') && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('07') && cards.es2.m.visible) { const P = cards.es1.m.position; mv('es2', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('07') && cards.es2.m.visible) { const P = cards.es1.m.position; mv('es2', P.x + 0.05, P.z - 0.6); }
  if (T === 'objCortado' && em('16')) { OFERTA.position.addScaledVector(camR(), 0.9); OFERTA.updateMatrixWorld(true); }
  if (T === 'olhar' && em('06') && Jp) { Jp.look = 0; Jp.cabeca = 0; }
  if (T === 'sentado' && em('01') && _pose.pv1) _pose.pv1.sd = 1;
  if (T === 'figuraLuz' && em('12') && Jp) Jp.luz = true;
  if (T === 'letra' && em('12') && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && em('12') && Jp && t > 29.1) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado no close de es1 do 12 ou no par do 07: a regra continua viva)
  if (T === 'gotaAntes' && em('12') && Jp && t > 29.0) { chuvaTraco(t, 'es1', 29.2, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'darSalta' && em('12') && t > 29.0 && t < 29.3) { MOEDA_LEAD.position.copy(frente(maoW('es1', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('es1', -1), 0.06), palavra: 29.3, desde: 28.9, dono: null, recebe: 'es1' }; }
  if (T === 'receberSemConcha' && em('12') && Jp && t > 29.0 && t < 29.5) { MOEDA_LEAD.position.copy(frente(maoW('es1', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('es1', -1), 0.06), palavra: 29.3, desde: 28.9, dono: null, recebe: 'es1' }; Jp.concha = null; }
  if (T === 'luzAntes' && em('12')) contraluz('es1', 1);   // o 12 (o suspense) é o plano SEM a luz do Senhor
  if (T === 'bebeVinho' && em('07') && D1p) { D1p.calice = 'd'; D1p.frente = 'd'; }
  if (T === 'rubor' && em('07') && D1p) D1p.rubor = 1;
  if (T === 'caliceAlto' && em('07') && D1p) { D1p.calice = 'd'; Object.assign(D1p.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('07')) _fonte = true;
  if (T === 'jatoLonge' && em('07') && D1p) { _fonte = true; _beber = { k: 'es1', desde: 99 }; jatoAte(frente(maoW('es1', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && em('07') && D1p) { _fonte = true; _beber = { k: 'es1', desde: 99 }; jatoAte(frente(maoW('es1', 1), 0.05), t, false); D1p.concha = null; }
  if (T === 'bebeLonge' && em('07') && D1p) { _beber = { k: 'es1', desde: 0 }; POCA_MAO.visible = true; D1p.concha = 'd'; }
  if (T === 'bebeSeco' && em('07') && D1p) { _beber = { k: 'es1', desde: 0 }; POCA_MAO.visible = false; D1p.concha = 'd'; }
  if (T === 'gotaRosto' && em('07') && D1p) _gotasMao = [rostoCartao('es1')];
  if (T === 'vendMoeda' && em('07') && D1p && D4p) { _semPreco = { dono: 'es1', vend: 'es2', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = 'e'; D4p.moedas = 'e'; }
  if (T === 'moedaSome' && em('07') && D1p && D4p) { _semPreco = { dono: 'es1', vend: 'es2', desde: 0, ate: 99 }; D1p.moedas = null; D4p.palmas = 'e'; }
  if (T === 'semRecusa' && em('07') && D1p && D4p) { _semPreco = { dono: 'es1', vend: 'es2', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = null; }
  if (T === 'naoQueixo' && em('07') && D4p) { Object.assign(D4p.arms, ikBaixo(-1, 266, 489)); D4p.palmas = 'e'; D4p.palmasK = 0.85; _nao = { k: 'es2', sd: -1 }; }
  if (T === 'cestoCheio' && em('07')) _cestoVazio = { k: 'es2' };
  if (T === 'cestoSorri' && em('07') && D1p) { _cestoVazio = { k: 'es1' }; D1p.e = 'alegre'; }
  if (T === 'ouveVira' && em('07') && D1p) { _ouve = { ks: ['es1'], desde: 0, alvo: 'es2' }; D1p.look = -0.5; D1p.cabeca = 0; }
  if (T === 'ouveReto' && em('07') && D1p) { _ouve = { ks: ['es1'], desde: 0, alvo: 'es2' }; D1p.ergue = 0; D1p.cabeca = 0; }
  if (T === 'almaSem' && em('05')) _alma = { k: 'pv2', desde: 0 };
  if (T === 'almaFrente' && em('05')) { _alma = { k: 'pv2', desde: 0 }; brilha('pv2', 1); GLOWS.forEach(m => { if (m.userData.dono === 'pv2' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'moedaDupla' && em('07')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('es1', 1), 0.06)); pessoa('merc', ES.es2[0] + 0.6, -2.5, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && em('12') && t > 29.0) { chuvaTraco(t, 'es1', 29.2, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(P12[0] - 0.4, 1.0 + 0.05 * i, P12[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && em('07') && D1p) Object.assign(D1p.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('14')) { const x = MX2 - 0.25 + 0.5 * clamp((t - 33.62) / 2.38); mv('es1', x, 0.55); _partida = { es1: proj(x, 1.0, 0.55)[0] }; }
  if (T === 'gotaDisco' && em('12') && t > 29.0) orbe(V3(P12[0] - 0.8, 2.0, P12[1]), 1);
  if (T === 'bocaAntiga' && em('07') && D1p) { Object.assign(D1p.arms, ikRamo(1, 400, 440, -1)); D1p.frente = 'd'; D1p.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('07') && t > 15.8) { _come = { k: 'es1', palavra: 99 }; migalhas(t, 15.8, frente(poseCartao('es1', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && em('07') && D1p) { paoOferta('es1', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'es1', O: PAO.m }; }
  if (T === 'gola' && em('04') && Ap && t > 8.6) { _maoPeito = { k: 'anc1', desde: 8.5 }; Object.assign(Ap.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, adaptados: quem ajoelha/senta é a mulher do close 05)
  if (T === 'semSolas' && em('05') && Cp) { Cp.aj = 1; Cp.solas = false; camAt(pos([PV.pv2[0], 0.6, PV.pv2[1]], -8, 3.0, 2.6), [PV.pv2[0], 0.6, PV.pv2[1]], 34, false); }
  if (T === 'ajoelhaBaixo' && em('05') && Cp) { Cp.aj = 1; Cp.solas = true; }
  if (T === 'ajoelhaSalta' && em('05') && Cp && t > 11.0 && t < 11.5) { Cp.aj = Math.round(t * 30) % 2 ? 1 : 0; Cp.solas = true; _ajoelha = { k: 'pv2' }; }
  if (T === 'sentadoFrente' && em('05') && Cp) Cp.sd = 1;
  if (T === 'bordaV10' && em('07') && cards.es1.m.visible) { const q = V3(0.92 * -1, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.es1.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('es1', P.x + 0.26, cards.es1.m.position.z); }
  if (T === 'maoEncosta' && em('07') && D1p && D4p) { const P = cards.es2.m.position; mv('es1', P.x - 0.62, P.z); Object.assign(D1p.arms, ikRamo(1, 660, 560, 1)); }
  if (T === 'arestaPorta' && em('01')) { const Q = [PORTA_C.x + 0.62, CP[1]]; mv('pv1', ...Q); closeAt(Q, t, -8, 3.3, 1.2); }   // a quina da PORTA (a casa de 115 ficou na cena) atrás da cabeça
  if (T === 'clamorSorri' && em('13') && Jp) { _clamor = { k: 'es1', desde: 0 }; Jp.e = 'alegre'; }
  if (T === 'clamorErgue' && em('13') && Jp) { _clamor = { k: 'es1', desde: 0 }; Object.assign(Jp.arms, ikRamo(1, 420, 300, 1)); }
  if (T === 'silencioFala' && em('12') && Jp) { _silencio = { k: 'es1', a: 0, b: 99 }; Jp.e = 'falaCalmo'; }
  if (T === 'empurra' && em('04') && _pose.pv1) { _despacha = { k: 'pv1', desde: 0, ate: 99 }; _pose.pv1.palmas = 'e'; }
  if (T === 'feSemSorriso' && em('12') && Jp) { _fe = { k: 'es1', desde: 0 }; Jp.e = 'serenoN'; Jp.concha = 'e'; }
  if (T === 'jumpCut78' && em('13') && t < 31.6) closeAt(P12, t, 10, 4.3, 1.15, 34, -0.02);   // a câmera do 12: o corte 12 → 13 vira jump cut
  // (de 115, gerais)
  if (T === 'altVisivel' && em('02') && cards.pv2.m.visible) altPara('pv2', 0.24);   // pv2 do grupo NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('06') && cards.es4.m.visible) { _grupo = null; _foco = ['es1', 'es2']; altPara('es4', 0.24); }   // es4 VIRA a cabeça com 24% (no limite)
  if (T === 'virilha' && em('12') && Jp && t > 28.99 && t < 29.11) Object.assign(Jp.arms, ikRamo(1, 404, 616, 1));   // 4 quadros (o limite é 3)
  if (T === 'virilhaJuntas' && em('12') && Jp && t > 28.99 && t < 29.04) Object.assign(Jp.arms, ikRamo(-1, 250, 640, -1), ikRamo(1, 359, 640, 1));
  if (T === 'pupilaAlta' && em('12') && Jp) Jp.cima = 0.31;
  if (T === 'portaFatiada' && em('15')) for (let i = 0; i < 4; i++) { const [x, z, w, h] = BATENTES.find(b => Math.abs(b[0] - PORTA_O[0]) < 0.01 && b[2] > 1), q = proj(x - w / 2, h, z), D = cam.position.distanceTo(V3(x, h, z)), alvo = -1 - 0.006; cam.position.x += (q[0] - alvo) * D * Math.tan(cam.fov * Math.PI / 360) * cam.aspect; cam.updateMatrixWorld(true); }   // a porta da casa cruzando a borda esquerda por um fio
  if (T === 'objetoCobreRosto' && em('16')) { const F = frente(poseCartao('es1', 330, 380), 0.35); OFERTA.position.add(F.clone().sub(new THREE.Box3().setFromObject(OFERTA).getCenter(V3(0, 0, 0)))); OFERTA.updateMatrixWorld(true); _objRosto = { k: 'es1', O: OFERTA }; }
  // [117] os casos NOVOS, NO LIMITE (regra 140)
  // (Q1) es4 com a pele de es2 e o manto a 39 de distância RGB (o limite é 40)
  if (T === 'estrangeiroIgual' && em('10')) { ELENCO.es4.pele = ELENCO.es2.pele; const c = ELENCO.es2.manto, r = Math.min(255, parseInt(c.slice(1, 3), 16) + 39); ELENCO.es4.manto = '#' + r.toString(16).padStart(2, '0') + c.slice(3); }
  // (L1) a luz do Senhor com opacidade 0,079 (o limite é 0,08) enquanto ele fala
  if (T === 'luzFraca' && em('10')) { nuvensDoPlano(); for (const c of Object.values(cards)) if (c.m.visible) c.m.rotation.set(0, yawDe(c.m), 0); ceu.position.copy(cam.position);
    const ps = POOLS.p.filter(m => m.visible), o0 = ps.map(m => m.material.opacity), poe = f => ps.forEach((m, i) => m.material.opacity = o0[i] * f); let a = 0, b = 1;   // o ganho da luz NO LIMITE: entre 38,5 e 40 (o limite é 40)
    for (let i = 0; i < 14; i++) { const f = (a + b) / 2; poe(f); const g = deltaLuz(); if (g >= 40) b = f; else if (g < 38.5) a = f; else break; } }
  // (F1) o feixe do 03 empurrado até o vão com a cabeça de pv1 ser 0,9% da largura (o limite é 1%)
  if (T === 'feixeCabeca' && em('03') && _feixe && t > 7.8) for (let i = 0; i < 4; i++) { const Fc = rostoCartao('pv1'), qf = SPx(Fc), r = Math.abs(SPx(poseCartao('pv1', 476, 300))[0] - qf[0]), A = V3(_feixe.P.x, Fc.y, _feixe.P.z), qa = SPx(A), Rpx = Math.abs(SPx(A.clone().addScaledVector(camR(), raioEm(Fc.y)))[0] - qa[0]);
    const vao = Math.abs(qa[0] - qf[0]) - Rpx - r; feixeMv(Math.sign(qf[0] - qa[0]) * (vao - 0.009 * W) / ppmEm(A)); }
  // (S1) a mão direita de es3 a 7,9% do ponto de apoio depois de "guarda" (o limite é 8%); a esquerda a 2,6% do apoio antes (o limite é 2,5%)
  // (S1) depois de "guarda" o ponto de apoio direito a 7,9% da largura logo ABAIXO da mão direita desenhada (o limite é 8%): a mão ainda "no trabalho"
  if (T === 'sabadoMao' && em('09') && _sabado && t > 21.6) { const Wm = poseCartao('es3', ...bracoPos(_pose.es3.arms, 1).mao), ppm = fPx() / cam.position.distanceTo(Wm); _sabado.PR = Wm.clone(); _sabado.PR.y -= 0.079 * W / ppm; }
  // (S1 · rev. 1) o cesto empurrado para a mão esquerda até o raio da câmera BATER nele antes da mão (passos de 5 mm: no limite); os braços desenhados a 39 px (o limite é 40)
  if (T === 'sabadoEscondida' && em('09') && _sabado && t < 21.15) { const Wm = poseCartao('es3', ...bracoPos(_pose.es3.arms, -1).mao); for (let i = 0; i < 300 && !raioBanca(Wm).esc; i++) { CESTO_H.m.position.addScaledVector(camR(), -0.005); CESTO_H.m.updateMatrixWorld(true); } }
  if (T === 'sabadoX' && em('09') && _sabado && t < 21.15) Object.assign(_pose.es3.arms, ikRamo(-1, 280.5, 600, -1), ikRamo(1, 319.5, 600, 1));   // os cotovelos para FORA: só as mãos a 39 px
  if (T === 'sabadoAntes' && em('09') && _sabado && t < 21.15) { const P = _sabado.PL.clone(), ppm = fPx() / cam.position.distanceTo(P); P.y += 0.026 * W / ppm; Object.assign(_pose.es3.arms, maoNo('es3', -1, P)); }
  // (A1) a coluna de luz empurrada para a oferta até o vão ser 0,9% da largura (o limite é 1%); o feixe ainda descendo um quadro antes de pousar
  if (T === 'ofertaCruza' && em('17') && _feixe && t > 41.6) for (let i = 0; i < 6; i++) { const bb = new THREE.Box3().setFromObject(OFERTA), C = bb.getCenter(V3(0, 0, 0)), A = V3(_feixe.P.x, C.y, _feixe.P.z), qa = SPx(A), Rpx = Math.abs(SPx(A.clone().addScaledVector(camR(), raioEm(C.y)))[0] - qa[0]), xs = [];
    for (const x of [bb.min.x, bb.max.x]) for (const y of [bb.min.y, bb.max.y]) for (const z of [bb.min.z, bb.max.z]) xs.push(SPx(V3(x, y, z))[0]);
    const vao = (qa[0] - Rpx) - Math.max(...xs); feixeMv(-(vao - 0.009 * W) / ppmEm(A)); }   // a coluna fica à DIREITA da oferta
  if (T === 'ofertaAntes' && em('17') && _oferta) _oferta.desde = 41.43;   // um quadro (41,433) antes de o feixe pousar (41,45)
  // (C1, de 108) a cor do feixe: cinza no material; borda estourada; borda amarela forte (somada ao fundo vira cinza/caramelo)
  const _largos = () => _feixe ? _feixe.ms.filter(m => m.userData.feixe === 'largo') : [];
  if (T === 'colunaCinza' && em('17') && _feixe) _feixe.ms.forEach(m => m.material.color.set('#b0b8ff'));
  if (T === 'colunaBranca' && em('17')) _largos().forEach(m => m.material.opacity = Math.min(1, m.material.opacity * 2.5));
  if (T === 'colunaNeutra' && em('17')) _largos().forEach(m => { m.material.color.set('#ff8000'); m.material.opacity = Math.min(1, m.material.opacity * 2.5); });
}
