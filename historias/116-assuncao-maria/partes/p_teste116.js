if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 32.231) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [116] um buraco como o reprovado no v102: "minha" (32,23) sem proteção

// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/116-assuncao-maria/partes/testes.sh): os gerais herdados de 115/110/107/106/105/103 ADAPTADOS aos planos
//   desta história (o close = Maria no 12; o par = Maria e Isabel no 07 (Maria no papel do antigo far1, à esquerda; Isabel no do far2, à direita); quem ajoelha = Maria no 01;
//   o objeto-chave = o dragão do 21 e o cesto do 16), alguns com o estado forçado (a regra continua viva mesmo sem fonte, moeda, clamor, festa ou cochicho nesta história),
//   e os NOVOS [116] (dragão, sinal no céu, menino que sobe, saudação, pedestais, cesto, moedas, "levanta"), cada um NO LIMITE da regra
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Jp = em('12') ? _pose.maria : null, D1p = em('07') ? _pose.maria : null, D4p = em('07') ? _pose.isabel : null, Cp = _pose.maria;
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const vaoPara = alvo => { for (let i = 0; i < 3; i++) { const v = vaoCabecas('maria', 'isabel'), ppm = fPx() / cam.position.distanceTo(cards.isabel.m.position), P = cards.isabel.m.position.clone().addScaledVector(camR(), (alvo * W - v) / ppm); mv('isabel', P.x, P.z); } };
  const contX = k => { const c = cards[k], q = c.q; let x0 = 1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { const P = doCartao(k, i / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] < 1) x0 = Math.min(x0, (r[0] + 1) / 2); break; } } return x0; };
  const bordaPara = (k, alvo) => { for (let i = 0; i < 3; i++) { const ppm = fPx() / cam.position.distanceTo(cards[k].m.position), P = cards[k].m.position.clone().addScaledVector(camR(), (alvo - contX(k)) * W / ppm); mv(k, P.x, P.z); } };
  const desloca = (O, dxPx, dyPx) => { const d = cam.position.distanceTo(O.position), ppm = fPx() / d, U = V3(0, 1, 0).applyQuaternion(cam.quaternion), R = V3(1, 0, 0).applyQuaternion(cam.quaternion); O.position.addScaledVector(R, dxPx / ppm).addScaledVector(U, -dyPx / ppm); O.updateMatrixWorld(); };
  // (gerais, herdados: o close de Maria é o 12)
  if (T === 'cortado' && em('12')) { cards.maria.m.position.x -= 1.4; cards.maria.m.updateMatrixWorld(); }
  if (T === 'citado' && em('04')) _foco = [];
  if (T === 'antebracoX' && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && Jp && t > 31.5) Object.assign(Jp.arms, ikRamo(1, 430, 560, Math.round(t * 30) % 2 ? 1 : -1));   // (o braço DOBRADO: com o braço quase reto do 12 o cotovelo não tem lado)
  if (T === 'piscaChave' && Jp && Math.abs(t - 31.65) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('12')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('14')) { hemi.intensity *= 1 + 4 * ease(t, 38.1, 38.4); key.intensity *= 1 + 4 * ease(t, 38.1, 38.4); }
  if (T === 'brilhoCorte' && em('08')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('05')) camAt([I0[0], 0.55, I0[1] + 1.6], [I0[0], 0.35, I0[1] - 1], 40, false);
  if (T === 'palmaVertical' && Jp) { Jp.palmas = 'e'; if (!_falam.includes('maria')) _falam.push('maria'); }   // (a regra vale para quem FALA: Maria fala no 12)
  if (T === 'fatia' && em('07') && cards.isabel.m.visible) { _foco = _foco.filter(k => k !== 'isabel'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.isabel.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('isabel', P.x, cards.isabel.m.position.z); }
  if (T === 'maosDadas' && em('07')) { const a = _maos.maria, b = _maos.isabel; if (a && b) { a[1] = V3(a[1].x, 0.85, a[1].z); b[0] = V3(a[1].x + 0.03, 0.85, a[1].z); } }   // (fora da SAUDAÇÃO do 11: lá as mãos dadas são a ação)
  if (T === 'maoCabeca' && D1p) { const P = cards.isabel.m.position; mv('maria', P.x - 0.7, P.z); Object.assign(D1p.arms, ikRamo(1, 610, 330, 1)); }
  if (T === 'bracoT' && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('07')) { _grupo = { nome: 'as duas', ks: ['maria', 'isabel'], n: 2 }; cards.isabel.m.visible = false; }
  if (T === 'ceuFaixa' && em('02a')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('12')) _alt = 0;
  if (T === 'figRosto' && em('07') && cards.isabel.m.visible) { _foco = _foco.filter(k => k !== 'isabel'); _grupo = null; const P = cards.maria.m.position; mv('isabel', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('13') && t < 34.6) closeAt(M1, t, -8, 2.88, 1.3, 34, -0.04);   // a câmera do FIM do 12 no começo do 13
  if (T === 'maoCai' && em('11') && t > 30.55) Object.assign(_pose.maria.arms, ikRamo(-1, 160, 380, -1));   // a mão esquerda ERGUIDA no fim do 11 (no 12 ela está solta)
  if (T === 'poseSalta' && em('12') && t < 30.9) Object.assign(_pose.maria.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));
  if (T === 'surge' && em('07') && t < 16.0 && cards.isabel.m.visible) cards.isabel.m.visible = false;
  if (T === 'citadoEscondido' && em('04')) { const F = rostoCartao('isabel'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }
  if (T === 'bracoEnganchado' && D1p && D4p) { const P = cards.maria.m.position; mv('isabel', P.x + 0.5, P.z - 0.4); Object.assign(D1p.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('maria', ...bracoPos(D1p.arms, 1).cot), m = uvVis('isabel', Cw); Object.assign(D4p.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && Jp && t > 33.0) { _maoPeito = { k: 'maria', desde: 32.9 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('07') && cards.isabel.m.visible) { const F = frente(rostoCartao('isabel'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('07') && cards.isabel.m.visible) cards.isabel.m.material.opacity = 0.5;
  if (T === 'tinge' && em('12') && cards.maria.m.visible) cards.maria.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 31.9, 32.6)));
  if (T === 'tingeCorte' && em('08') && cards.maria.m.visible) cards.maria.m.material.color.set('#7a6a70');   // Maria muda de cor no corte 07 → 08
  if (T === 'maoBarba' && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('07') && cards.isabel.m.visible) { const P = cards.maria.m.position; mv('isabel', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('07') && cards.isabel.m.visible) { const P = cards.maria.m.position; mv('isabel', P.x - 0.05, P.z - 0.6); }
  if (T === 'objCortado' && em('21') && DRAGAO.m.visible) { DRAGAO.m.position.addScaledVector(camR(), 2.2); DRAGAO.m.updateMatrixWorld(); }
  if (T === 'olhar' && em('04')) { _pose.isabel.look = 0; _pose.isabel.cabeca = 0; }
  if (T === 'sentado' && em('02b')) _pose.isabel.sd = 1;
  if (T === 'figuraLuz' && Jp) Jp.luz = true;
  if (T === 'letra' && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && Jp && t > 31.6) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado no close de Maria do 12 ou nas duas do 07: a regra continua viva)
  if (T === 'gotaAntes' && Jp && t > 31.4) { chuvaTraco(t, 'maria', 31.6, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'darSalta' && em('12') && t > 31.4 && t < 31.7) { MOEDA_LEAD.position.copy(frente(maoW('maria', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('maria', -1), 0.06), palavra: 31.7, desde: 31.3, dono: null, recebe: 'maria' }; }
  if (T === 'receberSemConcha' && Jp && t > 31.4 && t < 31.9) { MOEDA_LEAD.position.copy(frente(maoW('maria', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('maria', -1), 0.06), palavra: 31.7, desde: 31.3, dono: null, recebe: 'maria' }; Jp.concha = null; }
  if (T === 'luzAntes' && em('07')) contraluz('isabel', 1);
  if (T === 'bebeVinho' && D1p) { D1p.calice = 'd'; D1p.frente = 'd'; }
  if (T === 'rubor' && D1p) D1p.rubor = 1;
  if (T === 'caliceAlto' && D1p) { D1p.calice = 'd'; Object.assign(D1p.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('07')) _fonte = true;
  if (T === 'jatoLonge' && D1p) { _fonte = true; _beber = { k: 'maria', desde: 99 }; jatoAte(frente(maoW('maria', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && D1p) { _fonte = true; _beber = { k: 'maria', desde: 99 }; jatoAte(frente(maoW('maria', 1), 0.05), t, false); D1p.concha = null; }
  if (T === 'bebeLonge' && D1p) { _beber = { k: 'maria', desde: 0 }; POCA_MAO.visible = true; D1p.concha = 'd'; }
  if (T === 'bebeSeco' && D1p) { _beber = { k: 'maria', desde: 0 }; POCA_MAO.visible = false; D1p.concha = 'd'; }
  if (T === 'gotaRosto' && D1p) _gotasMao = [rostoCartao('maria')];
  if (T === 'vendMoeda' && D1p && D4p) { _semPreco = { dono: 'maria', vend: 'isabel', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = 'e'; D4p.moedas = 'e'; }
  if (T === 'moedaSome' && D1p && D4p) { _semPreco = { dono: 'maria', vend: 'isabel', desde: 0, ate: 99 }; D1p.moedas = null; D4p.palmas = 'e'; }
  if (T === 'semRecusa' && D1p && D4p) { _semPreco = { dono: 'maria', vend: 'isabel', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = null; }
  if (T === 'naoQueixo' && D4p) { Object.assign(D4p.arms, ikBaixo(-1, 266, 489)); D4p.palmas = 'e'; D4p.palmasK = 0.85; _nao = { k: 'isabel', sd: -1 }; }
  if (T === 'cestoCheio' && em('07')) _cestoVazio = { k: 'isabel' };
  if (T === 'cestoSorri' && D1p) { _cestoVazio = { k: 'maria' }; D1p.e = 'alegre'; }
  if (T === 'ouveVira' && D1p) { _ouve = { ks: ['maria'], desde: 0, alvo: 'isabel' }; D1p.look = -0.5; }
  if (T === 'ouveReto' && D1p) { _ouve = { ks: ['maria'], desde: 0, alvo: 'isabel' }; D1p.ergue = 0; D1p.cabeca = 0; }
  if (T === 'almaSem' && em('13')) _alma = { k: 'maria', desde: 0 };
  if (T === 'almaFrente' && em('13')) { _alma = { k: 'maria', desde: 0 }; brilha('maria', 1); GLOWS.forEach(m => { if (m.userData.dono === 'maria' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && Jp) { Jp.paoMordido = true; _come = { k: 'maria', palavra: t }; Object.assign(Jp.arms, ikRamo(1, 404, 560, 1)); Jp.paoMao = 'd'; }   // [116] o _come FORÇADO (aqui ninguém come): o pão no peito na palavra
  if (T === 'semMordida' && Jp) { _come = { k: 'maria', palavra: 31.4 }; Jp.paoMordido = false; Jp.paoMao = 'd'; }
  if (T === 'moedaDupla' && em('07')) { MOEDAS3[0].visible = true; MOEDAS3[0].position.copy(frente(maoW('maria', 1), 0.06)); pessoa('merc', M1[0] + 0.5, M1[1] - 1.2, { e: 'serenoN', ...SOLTO_O, moedas: 'e' }, '#ffffff'); }
  if (T === 'gotasReta' && Jp && t > 31.4) { chuvaTraco(t, 'maria', 31.6, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(M1[0] - 0.4, 1.0 + 0.05 * i, M1[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && D1p) Object.assign(D1p.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('26')) { const x = M1[0] - 0.5 * clamp((t - 70.45) / 1.55); mv('maria', x, M1[1]); _partida = { maria: proj(x, 1.0, M1[1])[0] }; _foco = ['maria', 'isabel']; }
  if (T === 'gotaDisco' && Jp && t > 31.4) orbe(V3(M1[0] - 0.8, 2.0, M1[1]), 1);
  if (T === 'bocaAntiga' && D1p) { Object.assign(D1p.arms, ikRamo(1, 400, 440, -1)); D1p.frente = 'd'; D1p.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('07') && t > 16.4) { _come = { k: 'maria', palavra: 99 }; migalhas(t, 16.4, frente(poseCartao('maria', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && D1p) { paoOferta('maria', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'maria', O: PAO.m }; }
  if (T === 'gola' && Jp && t > 33.0) { _maoPeito = { k: 'maria', desde: 32.9 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, adaptados: quem ajoelha é Maria no 01; o sentado é Maria no 08)
  if (T === 'semSolas' && em('01')) _pose.maria.solas = false;
  if (T === 'ajoelhaBaixo' && em('08')) { _pose.maria.aj = 1; _pose.maria.solas = true; }
  if (T === 'ajoelhaSalta' && em('01') && t > 1.0 && t < 1.5) { _pose.maria.aj = Math.round(t * 30) % 2 ? 1 : 0; _pose.maria.solas = true; _ajoelha = { k: 'maria' }; }
  if (T === 'sentadoFrente' && em('08')) _pose.maria.sd = 1;
  if (T === 'bordaV10' && em('07') && cards.isabel.m.visible) { const q = V3(0.92 * -1, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.maria.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('maria', P.x + 0.26, cards.maria.m.position.z); }
  if (T === 'cabeloMao' && Jp) { Object.assign(Jp.arms, ikBaixo(-1, 120, 470), ikBaixo(1, 480, 470)); Jp.concha = true; }   // as mãos junto do véu/cabelo comprido (regra 199)
  if (T === 'maoEncosta' && D1p && D4p) { const P = cards.isabel.m.position; mv('maria', P.x - 0.62, P.z); Object.assign(D1p.arms, ikRamo(1, 660, 560, 1)); }
  if (T === 'arestaPorta' && em('12')) { const Q = [PORTA_C.x + 0.62, CP[1]]; mv('maria', ...Q); closeAt(Q, t, -8, 3.3, 1.2); }   // a quina da PORTA (a da casa de 115, que continua no mundo) atrás da cabeça
  if (T === 'arestaTorre' && em('01')) { const Q = [HX - 0.2 + 1.3, -0.9]; mv('maria', ...Q); closeAt(Q, t, 0, 3.3, 1.0); }   // a quina da TORRE (só volta com ?teste=arestaTorre, TORRES_HON) bem atrás da cabeça de Maria
  if (T === 'clamorSorri' && em('13')) { _clamor = { k: 'maria', desde: 0 }; _pose.maria.e = 'alegre'; }
  if (T === 'clamorErgue' && em('13')) { _clamor = { k: 'maria', desde: 0 }; Object.assign(_pose.maria.arms, ikRamo(1, 420, 300, 1)); }
  if (T === 'silencioFala' && Jp) { _silencio = { k: 'maria', a: 0, b: 99 }; Jp.e = 'falaCalmo'; }
  if (T === 'empurra' && D1p) { _despacha = { k: 'maria', desde: 0, ate: 99 }; D1p.palmas = 'e'; }
  if (T === 'jesusBravo' && em('07')) pessoa('jesus', M1[0] + 0.5, M1[1] - 1.2, { e: 'angry', ...SOLTO_O }, '#ffffff');   // (a regra é do cartão de Jesus: ele é DESENHADO só no teste)
  if (T === 'jesusPalpebra' && em('07')) pessoa('jesus', M1[0] + 0.5, M1[1] - 1.2, { e: 'falaCalmo', ...SOLTO_O }, '#ffffff');
  if (T === 'pastorBravo' && em('07')) pessoa('pastor', M1[0] + 0.5, M1[1] - 1.2, { e: 'angry', ...SOLTO_O }, '#ffffff');
  if (T === 'feSemSorriso' && Jp) { _fe = { k: 'maria', desde: 0 }; Jp.e = 'serenoN'; Jp.concha = 'e'; }
  if (T === 'jumpCut78' && em('10') && t < 23.6) { const al = [(M1[0] + I0[0]) / 2 + 0.1, 1.05, (M1[1] + I0[1]) / 2]; camAt(pos(al, 1, 6.1, 0.3), al, 36); }   // a câmera do FIM do 09 no começo do 10 (Isabel nos dois): jump cut
  if (T === 'altVisivel' && em('07')) altPara('maria', 0.24);   // NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('25')) { _grupo = null; _foco = ['isabel']; altPara('maria', 0.24); }   // Maria FALA (muda a boca/expressão) com 24% (no limite)
  if (T === 'bronca' && em('13')) { _semBronca = { k: 'maria', desde: 0 }; _pose.maria.e = 'angry'; }
  if (T === 'festaSemSorriso' && em('25') && t > 68.6) { _festa = { ks: ['maria', 'isabel'], desde: 68.5 }; _pose.isabel.e = 'sad'; }
  if (T === 'festaMaoAlta' && em('25') && t > 68.6) { _festa = { ks: ['maria', 'isabel'], desde: 68.5 }; Object.assign(_pose.isabel.arms, ikBaixo(1, 470, 454)); }   // NO LIMITE: a mão em v 454 (o ombro é 455)
  if (T === 'semGracaSorri' && em('07')) { _semGraca = { ks: ['maria', 'isabel'], desde: 0 }; _pose.maria.e = 'alegre'; }
  if (T === 'semGracaErgue' && em('07')) { _semGraca = { ks: ['maria', 'isabel'], desde: 0 }; _pose.isabel.queixo = 0; }
  if (T === 'arrependeTriste' && em('13') && t > 35.3) { _arrepende = { k: 'maria', a: 35.0, b: 35.3 }; _pose.maria.e = 'sad'; }
  if (T === 'arrependeAntes' && em('13') && t < 35.0) { _arrepende = { k: 'maria', a: 35.0, b: 35.3 }; _pose.maria.queixo = 0; }
  if (T === 'cochichoEncosta' && em('07') && cards.isabel.m.visible) { _cochicha = { ks: ['maria', 'isabel'], desde: 0 }; vaoPara(0.019); }   // NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('07') && cards.isabel.m.visible) { _cochicha = { ks: ['maria', 'isabel'], desde: 0 }; vaoPara(0.053); }   // 5,3% (> 5%)
  if (T === 'semMoldura' && em('15')) MOLDURA.visible = false;
  if (T === 'molduraFora' && em('12')) MOLDURA.visible = true;
  if (T === 'bordaMoldura' && em('17') && cards.abraao.m.visible) bordaPara('abraao', MOLD_IN() + 0.049);   // [r5] 4,9% da borda INTERNA da moldura MEDIDA (0,0445): o limite é 5% (regra 140)
  if (T === 'objChaveMoldura' && em('16')) for (let i = 0; i < 6; i++) { const c = caixaTela([CESTO_E.m]); if (!c) break; const d = (1 - (MOLD_IN() + 0.049) - (c.x1 + 1) / 2) * W; if (Math.abs(d) < 0.3) break; const ppm = fPx() / cam.position.distanceTo(CESTO_E.m.position); CESTO_E.m.position.addScaledVector(camR(), d / ppm); CESTO_E.m.updateMatrixWorld(); }   // [r5] o cesto a 4,9% da borda INTERNA medida (o limite é 5%)
  if (T === 'portaFatiada' && em('13')) closeAt(M1, t, 14, 3.6, 1.05, 36, 0.05);   // a câmera antiga do 13 (reprovada aqui): o batente da porta cortado pela borda
  if (T === 'virilha' && Jp && t > 31.39 && t < 31.51) Object.assign(Jp.arms, ikRamo(1, 380, 694, 1));   /* [r3] grávida: abaixo da barriga (v > 690) */   // 4 quadros (o limite é 3)
  if (T === 'virilhaJuntas' && Jp && t > 31.39 && t < 31.44) Object.assign(Jp.arms, ikRamo(-1, 250, 692, -1), ikRamo(1, 350, 692, 1));
  if (T === 'virilha09' && em('09') && t > 21.59 && t < 21.71) Object.assign(_pose.maria.arms, ikRamo(1, 380, 694, 1));   // no par (outro plano): 4 quadros
  if (T === 'pupilaAlta' && Jp) Jp.cima = 0.31;
  if (T === 'luzCeuAntes' && em('22') && t < 61.3) { const B = atras(poseCartao('mulher', 330, -560), 2.0); glowT('p', B.x, B.y, B.z, 5.5, 0.4, 3.0); }   // a luz do Pai ANTES do instante do plano (LUZ_PLANOS)

  // ═════════ [116] os casos NOVOS, NO LIMITE ═════════
  // S1 · o "levanta" de Maria só 14,5% da tela (o limite é 15%): de joelhos ela fica mais alta (a diferença encolhe)
  if (T === 'levantaCurto' && em('01') && t > 2.9 && _a116.topo[75] !== undefined) for (let i = 0; i < 3; i++) { const d = _a116.topo[75] - SPx(topoCartao('maria'))[1], ppm = fPx() / cam.position.distanceTo(topoCartao('maria')); cards.maria.m.position.y -= (d - 0.145 * H) / ppm; cards.maria.m.updateMatrixWorld(); }
  // S2 · as mãos da saudação a 2,6% da largura (o limite é 2,5%)
  if (T === 'saudaLonge' && em('11') && t > 28.1) { for (let i = 0; i < 6; i++) { const A = SPx(maoW('isabel', -1)), B = SPx(maoW('maria', 1)), d = Math.hypot(A[0] - B[0], A[1] - B[1]), ppm = fPx() / cam.position.distanceTo(cards.maria.m.position), P = cards.maria.m.position.clone().addScaledVector(camR(), -(0.026 * W - d) / ppm); mv('maria', P.x, P.z); } }
  // S3 · o dragão: 35,5% da altura (o limite é 35%); a 2,9% da largura da mulher (o limite é 3%); avançando 0,35% por quadro (o limite é 0,3%); de volta depois de coberto; fora do 21
  if (T === 'dragaoPerto' && em('21') && DRAGAO.m.visible) { for (let i = 0; i < 3; i++) { const B = bbTela(DRAGAO.m); DRAGAO.m.scale.multiplyScalar(0.355 * H / (B.y1 - B.y0)); DRAGAO.m.updateMatrixWorld(); } }
  if (T === 'dragaoEncosta' && em('21') && DRAGAO.m.visible) for (let i = 0; i < 8; i++) { const B = bbTela(DRAGAO.m), M = bbTela(cards.mulher.m), gx = Math.max(B.x0 - M.x1, M.x0 - B.x1), gy = Math.max(B.y0 - M.y1, M.y0 - B.y1), e = Math.max(gx, gy) - 0.029 * W;
    if (Math.abs(e) < 0.5) break; if (gx >= gy) desloca(DRAGAO.m, B.cx > M.cx ? -e : e, 0); else desloca(DRAGAO.m, 0, B.cy > M.cy ? -e : e); }   // o vão a 2,9% (< 3%)
  if (T === 'dragaoAvanca' && em('21') && DRAGAO.m.visible && t > 57.0) { const g = globalThis, fq = Math.round(t * 30); if (g._tqF !== fq) { g._tqP = g._tqD; g._tqF = fq; } for (let i = 0; i < 4 && g._tqP !== undefined; i++) { const B = bbTela(DRAGAO.m), M = bbTela(cards.mulher.m), d = Math.hypot(B.cx - M.cx, B.cy - M.cy), e = d - (g._tqP - 0.0035 * W); desloca(DRAGAO.m, (M.cx - B.cx) / d * e, (M.cy - B.cy) / d * e); }
    const B = bbTela(DRAGAO.m), M = bbTela(cards.mulher.m); g._tqD = Math.hypot(B.cx - M.cx, B.cy - M.cy); }   // cada quadro 0,35% da largura mais perto (> 0,3%)
  if (T === 'dragaoVolta' && em('21') && t >= 60.72) { poeAdereco(DRAGAO, V3(VX + 0.85 + 0.42 * 4.86, VY - 0.25, -14), '#d8c8d8', 'd'); DRAGAO.m.scale.setScalar(0.28); DRAGAO.m.updateMatrixWorld(); }
  if (T === 'dragaoFora' && em('22')) { poeAdereco(DRAGAO, V3(VX + 2.5, VY - 0.5, -14), '#d8c8d8', 'd'); DRAGAO.m.scale.setScalar(0.28); DRAGAO.m.updateMatrixWorld(); }
  // S4 · a coroa: 11 estrelas em "doze"; duas a 2,9% da largura (o limite é 3%); uma a 0,9% da altura da cabeça (o limite é 1%)
  if (T === 'coroa11' && em('20') && t >= 53.9) COROA[5].m.visible = false;
  if (T === 'coroaGrudada' && em('20') && t >= 53.9) { const a = bbTela(COROA[5].m), b = bbTela(COROA[6].m), d = Math.hypot(a.cx - b.cx, a.cy - b.cy), k = 1 - 0.029 * W / d; desloca(COROA[6].m, (a.cx - b.cx) * k, (a.cy - b.cy) * k); }
  if (T === 'coroaCabeca' && em('20') && t >= 53.9) { const A = COROA[0].m; for (let i = 0; i < 6; i++) { const B = bbTela(A), r = Math.max(B.x1 - B.x0, B.y1 - B.y0) / 2, E = cabecaTela('mulher'), g = foraCabeca('mulher', B.cx, B.cy) - r - 0.009 * H, dx = E.px[0] - B.cx, dy = E.px[1] - B.cy, L = Math.hypot(dx, dy); desloca(A, dx / L * g, dy / L * g); } }
  // S5 · a lua 6,5% da largura de lado (o limite é 6%) / 1,5% da altura ACIMA dos pés (o limite é 1%)
  if (T === 'luaLado' && em('21')) { const B = bbTela(LUA_PE.m), Pe = SPx(poseCartao('mulher', 300, 985)); desloca(LUA_PE.m, Pe[0] + 0.065 * W - B.cx, 0); }
  if (T === 'luaAlta' && em('21')) for (let i = 0; i < 3; i++) { const B = bbTela(LUA_PE.m), Pe = SPx(poseCartao('mulher', 300, 985)); desloca(LUA_PE.m, 0, (Pe[1] - 0.015 * H) - luaTopo(B)); }
  if (T === 'luaSolta' && (em('19') || em('21') || em('22'))) for (let i = 0; i < 3; i++) { const B = bbTela(LUA_PE.m), Pe = SPx(poseCartao('mulher', 300, 985)); desloca(LUA_PE.m, 0, (Pe[1] + 0.0105 * H) - luaTopo(B)); }   // [revisão v117 · 2 / r2 · 7] a lua 1,05% ABAIXO da sola (o limite é 1%)
  if (T === 'sombraCeu' && em('19')) _semSombra.mulher = false;   // [revisão v117 · 2] a sombra de chão pintada no céu
  if (T === 'maoCesto' && em('16') && CESTO_E.m.visible) for (let i = 0; i < 6; i++) {   // [revisão v117 · 1 / r2] o cesto (no chão) levado até 2,9% da mão do rico (o limite é 3%)
    const B = bbTela(CESTO_E.m), M = [-1, 1].map(sd => SPx(maoW('rico', sd))).map(M => { const dx = Math.max(B.x0 - M[0], 0, M[0] - B.x1), dy = Math.max(B.y0 - M[1], 0, M[1] - B.y1); return { dx: M[0] < B.x0 ? dx : -dx, dy: M[1] < B.y0 ? dy : -dy, d: Math.hypot(dx, dy) }; }).sort((a, b) => a.d - b.d)[0];
    if (M.d < 1 || Math.abs(M.d - 0.029 * W) < 0.5) break; const f = (M.d - 0.029 * W) / M.d; desloca(CESTO_E.m, -M.dx * f, -M.dy * f); }
  // S6 · o menino: duplicado (desenhado no colo E subindo); translúcido; salta 1,1% da largura na troca (o limite é 1%); pula 8,5% da altura entre quadros; na frente do rosto
  if (T === 'bebeDuplo' && em('22') && t > 62.0 && t < 62.4) { const P = cards.mulher.m.position; pessoa('mulher', P.x, P.z, { e: 'alegre', ...SOLTO_O, ...COLO, bebe: 'colo', bebeAcordado: true }, '#ffffff', P.y); _bebeSobe.noColo = true; }
  if (T === 'bebeTransl' && em('22') && BEBE_A.m.visible) BEBE_A.m.material.opacity = 0.6;
  if (T === 'bebeSalta' && em('22') && BEBE_A.m.visible && _bebeSobe && Math.abs(t - _bebeSobe.desde) < 1 / 30 + 1e-6 && t >= _bebeSobe.desde) for (let i = 0; i < 4; i++) { const Q = SPx(frente(poseCartao('mulher', ...BEBE_UV), 0.015)), Z = SPx(BEBE_A.m.position), d = Math.hypot(Q[0] - Z[0], Q[1] - Z[1]), ux = d > 1 ? (Z[0] - Q[0]) / d : 1, uy = d > 1 ? (Z[1] - Q[1]) / d : 0, e = 0.011 * W - d; desloca(BEBE_A.m, ux * e, uy * e); }   // a troca com 1,1% de salto
  if (T === 'bebePula' && em('22') && BEBE_A.m.visible && Math.round(t * 30) === 1868) desloca(BEBE_A.m, 0, -0.085 * H);
  if (T === 'bebeRosto' && em('22') && BEBE_A.m.visible && t < 62.4) { const F = rostoCartao('mulher'); BEBE_A.m.position.copy(frente(F, 0.05)); BEBE_A.m.updateMatrixWorld(); }
  if (T === 'estrelaBebe' && em('22') && BEBE_A.m.visible && t > 62.4) { const S = COROA[11].m; S.visible = true; S.position.copy(frente(ptAdereco(BEBE_A, 63, 61), 0.04)); S.updateMatrixWorld(); }   // [revisão v117 r2 · 5] uma estrela da coroa NA FRENTE do rosto do bebê
  if (T === 'bebeSome' && em('22') && t > 62.0 && t < 62.3) BEBE_A.m.visible = false;
  // S7 · o pedestal do poderoso ainda a 2 cm depois de "derruba"; o do humilde a 0,89 do alto (o limite é 0,9)
  if (T === 'pedRico' && em('15') && t >= 41.25 && _ped) { _ped.rico = 0.02; }
  if (T === 'pedPobre' && em('15') && t >= 42.45 && _ped) { _ped.pobre = 0.89 * PED_ALTO; }
  // S8 · o cesto vazio depois de "enche"; o pão que cai a 4,5% da largura da boca (o limite é 4%)
  if (T === 'cestoVazio' && em('16') && t >= 43.45) poeAdereco(CESTO_E, CESTO_E.m.position.clone(), '#ffffff', 'v', 0);
  // [revisão v117 r2 · 1] o pão a 1,9% da largura do rosto do RICO (o limite é 2%, para todos os rostos); o pão 0,3% da largura além da meia-largura da coluna
  // [revisão v117 r4 · DECISÃO] o 16 sem queda: as FAÍSCAS na boca do cesto, a coluna até a boca e ao lado dele, o cesto ao lado, o fade, nenhum pão solto, nada aparece dentro do corpo
  if (T === 'faiscaRosto' && em('16')) { const G = _faiscas.find(G => G.visible && G.material.opacity > 0.05); if (G) for (let i = 0; i < 10; i++) { const B = bbTela(G), E = cabecaTela('pobre'), g = foraCabeca('pobre', B.cx, B.cy) - 0.029 * W, dx = E.px[0] - B.cx, dy = E.px[1] - B.cy, L = Math.hypot(dx, dy); if (Math.abs(g) < 0.5) break; desloca(G, dx / L * g, dy / L * g); } }   // a faísca a 2,9% do rosto (o limite é 3%)
  if (T === 'faiscaFora' && em('16') && _enche) { const G = _faiscas.find(G => G.visible && G.material.opacity > 0.05); if (G) for (let i = 0; i < 6; i++) { const B = bbTela(CESTO_E.m), Bo = SPx(_enche.boca), P = SPx(G.position), d = Bo[0] + (B.x1 - B.x0) / 2 + 0.003 * W - P[0]; if (Math.abs(d) < 0.3) break; desloca(G, d, 0); } }   // 0,3% além da borda da boca
  if (T === 'colunaFrente' && em('16') && _feixeP) { const R = contornoTela('pobre'); for (let i = 0; i < 6; i++) { const X = SPx(_feixeP.P)[0], ppm = fPx() / cam.position.distanceTo(_feixeP.P), mm = 0.1 * ppm, d = R.x0 - mm + 0.005 * W - X; if (Math.abs(d) < 0.3) break; _feixeP.P = _feixeP.P.clone().addScaledVector(camR(), d / ppm); } }   // o miolo 0,5% dentro do contorno dele
  if (T === 'colunaAlta' && em('16') && _feixeP) { const ppm = fPx() / cam.position.distanceTo(_feixeP.P); _feixeP.P = _feixeP.P.clone().addScaledVector(_feixeP.U0, 0.021 * H / ppm); }   // o pé 2,1% acima da boca (o limite é 2%)
  if (T === 'cestoPobre' && em('16') && CESTO_E.m.visible) for (let i = 0; i < 6; i++) { const B = bbTela(CESTO_E.m), R = contornoTela('pobre'), d = R.x0 - B.x1; if (Math.abs(d - 0.049 * W) < 0.5) break; desloca(CESTO_E.m, d - 0.049 * W, 0); }   // o cesto a 4,9% dele (o limite é 5%)
  if (T === 'cestoFade' && em('16') && _enche) _enche.fade = [_enche.fade[0], _enche.fade[0] + 0.36];   // o fade 0,36 s (o limite é 0,35)
  if (T === 'cestoAntes' && em('16') && _enche && t < _enche.fade[0]) { poeAdereco(CESTO_H, frente(CESTO_E.m.position, 0.01), '#ffffff', '', 0); CESTO_H.m.material.opacity = 0.02; }   // o cheio por cima com 2% antes do fade
  if (T === 'paoSolto' && em('16') && _enche && t > 43.6) { const G = PAES_C[0]; G.visible = true; G.position.copy(_enche.boca); G.scale.setScalar(1); G.updateMatrixWorld(); }   // um pão sobre a boca
  if (T === 'aparece1' && em('16') && t > 43.6) { const c = cards.pobre, q = c.q, v = 700, row = c.g.getImageData(0, Math.floor(v * q), 800 * q, 1).data; let a = -1; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { a = i; break; }
    const u0 = a / q - 100, P0 = SPx(doCartao('pobre', u0, v)), P1 = SPx(doCartao('pobre', u0 + 10, v)), du = 0.01 * W / ((P1[0] - P0[0]) / 10), G = PAES_C[0]; G.visible = true; G.scale.setScalar(1); G.position.copy(doCartao('pobre', u0 + du, v)); G.updateMatrixWorld(); }   // um pão aparece com o centro 1% para dentro do contorno dele (na altura da túnica)
  // [revisão v117 r3 · 2] a coluna 0,5% da largura DENTRO do vão (além da borda da cabeça do humilde); o cesto a 7,9% do contorno do rico (o limite é 8%); o cesto 4 cm acima do chão
  if (T === 'colunaVao' && em('16') && _feixeP) { const E = cabecaTela('pobre'); for (let i = 0; i < 6; i++) { const X = SPx(_feixeP.P)[0], ppm = fPx() / cam.position.distanceTo(_feixeP.P), d = E.px[0] + E.ax + 0.005 * W - X; if (Math.abs(d) < 0.3) break; _feixeP.P = _feixeP.P.clone().addScaledVector(camR(), d / ppm); } }
  if (T === 'cestoRico' && em('16') && CESTO_E.m.visible) for (let i = 0; i < 6; i++) { const B = bbTela(CESTO_E.m), R = contornoTela('rico'), d = R.x0 - B.x1; if (Math.abs(d - 0.079 * W) < 0.5) break; desloca(CESTO_E.m, d - 0.079 * W, 0); }
  if (T === 'cestoChao4' && em('16') && CESTO_E.m.visible) { CESTO_E.m.position.y += 0.04; CESTO_E.m.updateMatrixWorld(); }
  // [revisão v117 r3 · 1] o braço esquerdo de Maria em "L" no limite: o antebraço deitado para fora, a mão 61 px além do ombro (o limite é 60), à altura da barriga (v 560)
  if (T === 'virilhaBarriga' && em('13') && _pose.maria) Object.assign(_pose.maria.arms, ikRamo(1, 352, 692, 1));   // [r3 · 1] (alcançável: 239,7 px do ombro) a mão na barriga 2 px ABAIXO da linha de v 690 (a exceção da barriga acaba ali): virilha
  if (T === 'bracoL' && em('13') && _pose.maria) { const a = Math.asin(59 / 120); Object.assign(_pose.maria.arms, { armL: -a, bendL: a + Math.PI / 2 }); }
  // S12 · a pose em "W" no limite: os dois cotovelos 41 px para dentro dos ombros (o limite é 40), os antebraços abertos para fora (o humilde no fim do 15)
  if (T === 'poseW' && em('15') && t >= 42.6 && _pose.pobre) { const a = Math.asin(41 / 120); Object.assign(_pose.pobre.arms, { armL: -a, bendL: 1 + a, armR: -a, bendR: 1 + a }); }
  // S9 · uma moeda que sobra no quadro depois de "mãos vazias"; as palmas fechadas
  if (T === 'moedaFica' && em('16') && t >= 44.9) { const m = MOEDAS3[0]; m.visible = true; m.position.copy(frente(maoW('rico', 1), 0.06)); m.position.y = 0.035; m.updateMatrixWorld(); }
  if (T === 'vaziasFechadas' && em('16') && t >= 44.9) _pose.rico.concha = null;
}
