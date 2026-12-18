if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 33.581) < 0.01); if (i >= 0) KEYS_I.splice(i, 1); }   // [120] um buraco como o reprovado no v102: "teu" (33,58) sem proteção

// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/120-samuel-ouve/partes/testes.sh): os gerais herdados de 116/115/110/107/106/105/103 ADAPTADOS aos planos
//   desta história (o close = o menino no 28; o par = o menino e Eli no 27 (o menino à esquerda, Eli à direita); Eli de perto = 29/30; o objeto-chave = a lâmpada do 06),
//   alguns com o estado forçado (a regra continua viva mesmo sem fonte, moeda, clamor, festa, joelho ou cochicho nesta história), e os NOVOS [120] (a voz, o juízo, o
//   sentar no catre, a porta, o "cresce", o chamado), cada um NO LIMITE da regra
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, 0, z); cards[k].m.updateMatrixWorld(); };
  const Jp = em('28') ? _pose.samuel : null, D1p = em('27') ? _pose.samuel : null, D4p = em('27') ? _pose.eli : null, Cp = _pose.samuel;
  const M1 = QM2;   // o lugar do menino no 25–31 (o papel de Maria em 116)
  const altV = k => (Math.min(H, SPx(cards[k].m.position)[1]) - Math.max(0, SPx(topoCartao(k))[1])) / H;
  const altPara = (k, a) => { for (let i = 0; i < 4; i++) { const P = cards[k].m.position, f = altV(k) / a, C = cam.position; mv(k, C.x + (P.x - C.x) * f, C.z + (P.z - C.z) * f); } };
  const vaoPara = alvo => { for (let i = 0; i < 3; i++) { const v = vaoCabecas('samuel', 'eli'), ppm = fPx() / cam.position.distanceTo(cards.eli.m.position), P = cards.eli.m.position.clone().addScaledVector(camR(), (alvo * W - v) / ppm); mv('eli', P.x, P.z); } };
  const contX = k => { const c = cards[k], q = c.q; let x0 = 1e9; for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { const P = doCartao(k, i / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] < 1) x0 = Math.min(x0, (r[0] + 1) / 2); break; } } return x0; };
  const bordaPara = (k, alvo) => { for (let i = 0; i < 3; i++) { const ppm = fPx() / cam.position.distanceTo(cards[k].m.position), P = cards[k].m.position.clone().addScaledVector(camR(), (alvo - contX(k)) * W / ppm); mv(k, P.x, P.z); } };
  const desloca = (O, dxPx, dyPx) => { const d = cam.position.distanceTo(O.position), ppm = fPx() / d, U = V3(0, 1, 0).applyQuaternion(cam.quaternion), R = V3(1, 0, 0).applyQuaternion(cam.quaternion); O.position.addScaledVector(R, dxPx / ppm).addScaledVector(U, -dyPx / ppm); O.updateMatrixWorld(); };
  // (gerais, herdados: o close de Maria é o 12)
  if (T === 'cortado' && em('28')) { cards.samuel.m.position.x -= 1.4; cards.samuel.m.updateMatrixWorld(); }
  if (T === 'citado' && em('12')) _foco = [];
  if (T === 'antebracoX' && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'cotoveloVira' && Jp && t > 62.1) Object.assign(Jp.arms, ikRamo(1, 430, 560, Math.round(t * 30) % 2 ? 1 : -1));   // (o braço DOBRADO: com o braço quase reto do 12 o cotovelo não tem lado)
  if (T === 'piscaChave' && Jp && Math.abs(t - 62.25) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('28')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('29')) { hemi.intensity *= 1 + 4 * ease(t, 64.1, 64.4); key.intensity *= 1 + 4 * ease(t, 64.1, 64.4); }
  if (T === 'brilhoCorte' && em('28')) { hemi.intensity *= 0.15; key.intensity *= 0.15; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }   // (o corte 27 → 28)
  if (T === 'cabecaFora' && em('03')) camAt([EL_T[0], 0.55, EL_T[1] + 1.6], [EL_T[0], 0.35, EL_T[1] - 1], 40, false);
  if (T === 'palmaVertical' && Jp) { Jp.palmas = 'e'; if (!_falam.includes('samuel')) _falam.push('samuel'); }   // (a regra vale para quem FALA: Maria fala no 12)
  if (T === 'fatia' && em('27') && cards.eli.m.visible) { _foco = _foco.filter(k => k !== 'eli'); _grupo = null; const q = V3(0.97, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.eli.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('eli', P.x, cards.eli.m.position.z); }
  if (T === 'maosDadas' && em('27')) { const a = _maos.samuel, b = _maos.eli; if (a && b) { a[1] = V3(a[1].x, 0.85, a[1].z); b[0] = V3(a[1].x + 0.03, 0.85, a[1].z); } }   // (fora da SAUDAÇÃO do 11: lá as mãos dadas são a ação)
  if (T === 'maoCabeca' && D4p) { const P = cards.samuel.m.position; mv('eli', P.x + 0.75, P.z); Object.assign(D4p.arms, ikRamo(-1, -60, 380, -1)); }   // (o menino é baixo: a mão de ELI pousa na cabeça dele)
  if (T === 'bracoT' && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('27')) { _grupo = { nome: 'as duas', ks: ['samuel', 'eli'], n: 2 }; cards.eli.m.visible = false; }
  if (T === 'ceuFaixa' && em('32')) { skyMat.uniforms.top.value.set('#4a4a4e'); skyMat.uniforms.hor.value.set('#5a5a5c'); }
  if (T === 'palmaBarba' && Jp) { Object.assign(Jp.arms, ikRamo(1, 340, 470, 1)); Jp.palmas = 'd'; Jp.palmasK = 1; }
  if (T === 'altZero' && em('28')) _alt = 0;
  if (T === 'figRosto' && em('27') && cards.eli.m.visible) { _foco = _foco.filter(k => k !== 'eli'); _grupo = null; const P = cards.samuel.m.position; mv('eli', P.x + 0.05, P.z - 0.4); }
  if (T === 'jumpCut' && em('30') && t < 66.1) closeAt(EL_M, t, -29, 2.95, 1.3, 34, -0.04);   // a câmera do FIM do 29 (Eli de perto) no começo do 30
  if (T === 'maoCai' && em('27') && t > 60.9) Object.assign(_pose.samuel.arms, ikRamo(-1, 160, 380, -1));   // a mão esquerda ERGUIDA no fim do 27 (no 28 ela está solta)
  if (T === 'poseSalta' && em('28') && t < 61.5) Object.assign(_pose.samuel.arms, ikRamo(-1, 40, 500, -1), ikRamo(1, 560, 500, 1));
  if (T === 'surge' && em('27') && t < 59.0 && cards.eli.m.visible) cards.eli.m.visible = false;
  if (T === 'citadoEscondido' && em('26')) { const F = rostoCartao('samuel'), Cc = cam.position, d = F.clone().sub(Cc).normalize(), Q = Cc.clone().addScaledVector(d, Cc.distanceTo(F) - 0.9); pessoa('d5', Q.x, Q.z, { e: 'serenoN', ...SOLTO_O }, '#ffffff'); }   // (o citado do 26: "samuel!" 57,70–58,12; câmera baixa)
  if (T === 'bracoEnganchado' && D1p && D4p) { const P = cards.samuel.m.position; mv('eli', P.x + 0.5, P.z - 0.4); Object.assign(D1p.arms, ikRamo(1, 440, 500, 1)); const Cw = poseCartao('samuel', ...bracoPos(D1p.arms, 1).cot), m = uvVis('eli', Cw); Object.assign(D4p.arms, ikRamo(-1, m[0], m[1], -1)); }
  if (T === 'peitoBaixo' && Jp && t > 62.8) { _maoPeito = { k: 'samuel', desde: 62.7 }; Object.assign(Jp.arms, ikRamo(-1, 262, 520, -1)); }
  if (T === 'rostoFig' && em('27') && cards.eli.m.visible) { const F = frente(rostoCartao('eli'), 0.15); glowT('q', F.x, F.y, F.z, 0.5, 1.0); }
  if (T === 'translucido' && em('27') && cards.eli.m.visible) cards.eli.m.material.opacity = 0.5;
  if (T === 'tinge' && em('28') && cards.samuel.m.visible) cards.samuel.m.material.color.set(mixc('#ffffff', '#ffe08a', ease(t, 62.5, 63.2)));
  if (T === 'tingeCorte' && em('28') && cards.samuel.m.visible) cards.samuel.m.material.color.set('#7a6a70');   // o menino muda de cor no corte 27 → 28
  if (T === 'maoBarba' && Jp) Object.assign(Jp.arms, ikRamo(1, 440, 360, ramoDe(Jp.arms, 1)));
  if (T === 'cabeca12' && em('27') && cards.eli.m.visible) { const P = cards.samuel.m.position; mv('eli', P.x + 0.34, P.z - 0.05); }
  if (T === 'rostoTodos' && em('27') && cards.eli.m.visible) { const P = cards.samuel.m.position; mv('eli', P.x - 0.05, P.z - 0.6); }
  if (T === 'objCortado' && em('06')) { LAMP_G.position.addScaledVector(camR(), 2.2); LAMP_G.updateMatrixWorld(); }   // o objeto-chave do 06 (a lâmpada) empurrado para fora
  if (T === 'olhar' && em('26')) { _pose.samuel.look = 0; _pose.samuel.cabeca = 0; }
  if (T === 'sentado' && em('26')) _pose.eli.sd = 1;
  if (T === 'figuraLuz' && Jp) Jp.luz = true;
  if (T === 'letra' && Jp) Jp.decreto = true;
  if (T === 'maoMeio' && Jp && t > 62.2) Object.assign(Jp.arms, ikRamo(-1, 228, 534, -1), ikRamo(1, 372, 534, 1));
  // (de 107, com o estado forçado no close de Maria do 12 ou nas duas do 07: a regra continua viva)
  if (T === 'gotaAntes' && Jp && t > 62) { chuvaTraco(t, 'samuel', 62.2, -1, 0.9, 4.4, 0.35, 12); Jp.concha = null; }
  if (T === 'darSalta' && em('28') && t > 62 && t < 62.3) { MOEDA_LEAD.position.copy(frente(maoW('samuel', -1), 0.06)); if (Math.round(t * 30) % 2) MOEDA_LEAD.position.x += 0.4; MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('samuel', -1), 0.06), palavra: 62.3, desde: 61.9, dono: null, recebe: 'samuel' }; }
  if (T === 'receberSemConcha' && Jp && t > 62 && t < 62.5) { MOEDA_LEAD.position.copy(frente(maoW('samuel', -1), 0.06)); MOEDA_LEAD.updateMatrixWorld(); _dar = { nome: 'moedas', obj: MOEDA_LEAD, destino: frente(maoW('samuel', -1), 0.06), palavra: 62.3, desde: 61.9, dono: null, recebe: 'samuel' }; Jp.concha = null; }
  if (T === 'luzAntes' && em('27')) contraluz('eli', 1);
  if (T === 'bebeVinho' && D1p) { D1p.calice = 'd'; D1p.frente = 'd'; }
  if (T === 'rubor' && D1p) D1p.rubor = 1;
  if (T === 'caliceAlto' && D1p) { D1p.calice = 'd'; Object.assign(D1p.arms, ikRamo(1, 470, 380, 1)); }
  if (T === 'semJato' && em('27')) _fonte = true;
  if (T === 'jatoLonge' && D1p) { _fonte = true; _beber = { k: 'samuel', desde: 99 }; jatoAte(frente(maoW('samuel', 1), 0.05).add(V3(0.3, 0, 0)), t, false); }
  if (T === 'jatoSemConcha' && D1p) { _fonte = true; _beber = { k: 'samuel', desde: 99 }; jatoAte(frente(maoW('samuel', 1), 0.05), t, false); D1p.concha = null; }
  if (T === 'bebeLonge' && D1p) { _beber = { k: 'samuel', desde: 0 }; POCA_MAO.visible = true; D1p.concha = 'd'; }
  if (T === 'bebeSeco' && D1p) { _beber = { k: 'samuel', desde: 0 }; POCA_MAO.visible = false; D1p.concha = 'd'; }
  if (T === 'gotaRosto' && D1p) _gotasMao = [rostoCartao('samuel')];
  if (T === 'vendMoeda' && D1p && D4p) { _semPreco = { dono: 'samuel', vend: 'eli', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = 'e'; D4p.moedas = 'e'; }
  if (T === 'moedaSome' && D1p && D4p) { _semPreco = { dono: 'samuel', vend: 'eli', desde: 0, ate: 99 }; D1p.moedas = null; D4p.palmas = 'e'; }
  if (T === 'semRecusa' && D1p && D4p) { _semPreco = { dono: 'samuel', vend: 'eli', desde: 0, ate: 99 }; D1p.moedas = 'd'; D4p.palmas = null; }
  if (T === 'naoQueixo' && D4p) { Object.assign(D4p.arms, ikBaixo(-1, 266, 489)); D4p.palmas = 'e'; D4p.palmasK = 0.85; _nao = { k: 'eli', sd: -1 }; }
  if (T === 'cestoCheio' && em('27')) _cestoVazio = { k: 'eli' };
  if (T === 'cestoSorri' && D1p) { _cestoVazio = { k: 'samuel' }; D1p.e = 'alegre'; }
  if (T === 'ouveVira' && D1p) { _ouve = { ks: ['samuel'], desde: 0, alvo: 'eli' }; D1p.look = -0.5; }
  if (T === 'ouveReto' && D1p) { _ouve = { ks: ['samuel'], desde: 0, alvo: 'eli' }; D1p.ergue = 0; D1p.cabeca = 0; }
  if (T === 'almaSem' && em('29')) _alma = { k: 'eli', desde: 0 };
  if (T === 'almaFrente' && em('29')) { _alma = { k: 'eli', desde: 0 }; brilha('eli', 1); GLOWS.forEach(m => { if (m.userData.dono === 'eli' && m.visible) m.position.copy(frente(m.position, 0.4)); }); }
  if (T === 'comeLonge' && Jp) { Jp.paoMordido = true; _come = { k: 'samuel', palavra: t }; Object.assign(Jp.arms, ikRamo(1, 404, 560, 1)); Jp.paoMao = 'd'; }   // [116] o _come FORÇADO (aqui ninguém come): o pão no peito na palavra
  if (T === 'semMordida' && Jp) { _come = { k: 'samuel', palavra: 62 }; Jp.paoMordido = false; Jp.paoMao = 'd'; }
  if (T === 'gotasReta' && Jp && t > 62) { chuvaTraco(t, 'samuel', 62.2, -1, 0.9, 4.4, 0.35, 12); _tracos.forEach((m, i) => { m.position.set(M1[0] - 0.4, 1.0 + 0.05 * i, M1[1]); m.updateMatrixWorld(); }); }
  if (T === 'barbaPerto' && D1p) Object.assign(D1p.arms, ikBaixo(-1, 262, 478));
  if (T === 'partidaCurta' && em('09')) { const x = QS[0] - 0.5 * (1 - clamp((t - 17.6) / 1.15)); mv('samuel', x, QS[1]); _partida = { samuel: proj(x, 1.0, QS[1])[0] }; _entra = null; }   // a corrida encurtada: < 1/3 da largura
  if (T === 'gotaDisco' && Jp && t > 62) orbe(V3(M1[0] - 0.8, 2.0, M1[1]), 1);
  if (T === 'bocaAntiga' && D1p) { Object.assign(D1p.arms, ikRamo(1, 400, 440, -1)); D1p.frente = 'd'; D1p.paoMao = 'd'; }
  if (T === 'migalhaBoca' && em('27') && t > 59.4) { _come = { k: 'samuel', palavra: 99 }; migalhas(t, 59.4, frente(poseCartao('samuel', 300, 425), 0.12)); }
  if (T === 'paoQueixo' && D1p) { paoOferta('samuel', '#ffffff'); PAO.m.position.y += 0.3; PAO.m.position.add(camR().multiplyScalar(-0.15)); PAO.m.updateMatrixWorld(); _objRosto = { k: 'samuel', O: PAO.m }; }
  if (T === 'gola' && Jp && t > 62.8) { _maoPeito = { k: 'samuel', desde: 62.7 }; Object.assign(Jp.arms, ikBaixo(-1, 285, 457)); }
  // (de 110, adaptados: quem ajoelha é Maria no 01; o sentado é Maria no 08)
  if (T === 'semSolas' && em('01')) { _pose.samuel.aj = 1; _pose.samuel.solas = false; _ajoelha = { k: 'samuel' }; }   // (ninguém ajoelha nesta história: o estado forçado)
  if (T === 'ajoelhaBaixo' && em('25')) { _pose.samuel.aj = 1; _pose.samuel.solas = true; }
  if (T === 'ajoelhaSalta' && em('01') && t > 1.0 && t < 1.5) { _pose.samuel.aj = Math.round(t * 30) % 2 ? 1 : 0; _pose.samuel.solas = true; _ajoelha = { k: 'samuel' }; }
  if (T === 'sentadoFrente' && em('25')) _pose.samuel.sd = 1;
  if (T === 'bordaV10' && em('27') && cards.eli.m.visible) { const q = V3(0.92 * -1, 0, 0.5).unproject(cam), d = cam.position.distanceTo(cards.samuel.m.position), P = cam.position.clone().add(q.sub(cam.position).normalize().multiplyScalar(d)); mv('samuel', P.x + (window.__bv ?? 0.257), cards.samuel.m.position.z); }
  if (T === 'cabeloMao' && em('29')) { Object.assign(_pose.eli.arms, ikBaixo(-1, 164, 432), ikBaixo(1, 436, 432)); _pose.eli.concha = true; }   // as mãos junto da BARBA comprida de Eli (regra 199)
  if (T === 'maoEncosta' && D1p && D4p) { const P = cards.eli.m.position; mv('samuel', P.x - 0.62, P.z); Object.assign(D1p.arms, ikRamo(1, 660, 560, 1)); }
  if (T === 'arestaPorta' && em('29')) { const Q = [PORTA_C.x + 0.62, CP[1]]; mv('eli', ...Q); closeAt(Q, t, -8, 3.3, 1.2); _fora = true; }   // a quina da PORTA (a da casa de 115, que continua no mundo) atrás da cabeça
  if (T === 'arestaTorre' && em('01')) { const Q = [HX - 0.2 + 1.3, -24.5]; mv('eli', ...Q); closeAt(Q, t, 0, 3.3, 1.0); _fora = true; }   // a quina da TORRE (só volta com ?teste=arestaTorre, TORRES_HON) bem atrás da cabeça de Eli (adulto: a cabeça do menino fica abaixo da quina)
  if (T === 'clamorSorri' && em('29')) { _clamor = { k: 'eli', desde: 0 }; _pose.eli.e = 'alegre'; }
  if (T === 'clamorErgue' && em('29')) { _clamor = { k: 'eli', desde: 0 }; Object.assign(_pose.eli.arms, ikRamo(1, 420, 300, 1)); }
  if (T === 'silencioFala' && Jp) { _silencio = { k: 'samuel', a: 0, b: 99 }; Jp.e = 'falaCalmo'; }
  if (T === 'empurra' && D1p) { _despacha = { k: 'samuel', desde: 0, ate: 99 }; D1p.palmas = 'e'; }
  if (T === 'feSemSorriso' && Jp) { _fe = { k: 'samuel', desde: 0 }; Jp.e = 'serenoN'; Jp.concha = 'e'; }
  if (T === 'jumpCut78' && em('27') && t < 58.95) { const al = [(M1[0] + EL_M[0]) / 2 - 0.1, 0.95, (M1[1] + EL_M[1]) / 2]; camAt(pos(al, -7, 6.8, 0.3), al, 38); }   // a câmera do FIM do 26 no começo do 27 (os dois nos dois): jump cut
  if (T === 'altVisivel' && em('27')) altPara('samuel', 0.24);   // NO LIMITE: 24% de altura visível (< 25%)
  if (T === 'pequenoReage' && em('27')) { _grupo = null; _foco = ['samuel']; altPara('eli', 0.24); }   // Eli FALA (muda a boca) com 24% (no limite)
  if (T === 'bronca' && em('29')) { _semBronca = { k: 'eli', desde: 0 }; _pose.eli.e = 'angry'; }
  if (T === 'festaSemSorriso' && em('27') && t > 59.4) { _festa = { ks: ['samuel', 'eli'], desde: 59.3 }; _pose.eli.e = 'sad'; }
  if (T === 'festaMaoAlta' && em('27') && t > 59.4) { _festa = { ks: ['samuel', 'eli'], desde: 59.3 }; Object.assign(_pose.eli.arms, ikBaixo(1, 470, 454)); }   // NO LIMITE: a mão em v 454 (o ombro é 455)
  if (T === 'semGracaSorri' && em('27')) { _semGraca = { ks: ['samuel', 'eli'], desde: 0 }; _pose.samuel.e = 'alegre'; }
  if (T === 'semGracaErgue' && em('27')) { _semGraca = { ks: ['samuel', 'eli'], desde: 0 }; _pose.eli.queixo = 0; }
  if (T === 'arrependeTriste' && em('29') && t > 64.3) { _arrepende = { k: 'eli', a: 64.0, b: 64.3 }; _pose.eli.e = 'sad'; }
  if (T === 'arrependeAntes' && em('29') && t < 64.0) { _arrepende = { k: 'eli', a: 64.0, b: 64.3 }; _pose.eli.queixo = 0; }
  // (o cochicho entre dois ADULTOS: o jovem Samuel e o ancião do 34 (anc2); menino e Eli têm as cabeças em alturas muito diferentes)
  const vaoPara2 = (a, b, alvo) => { for (let i = 0; i < 4; i++) { const v = vaoCabecas(a, b), ppm = fPx() / cam.position.distanceTo(cards[b].m.position), s = SPx(cards[b].m.position)[0] > SPx(cards[a].m.position)[0] ? 1 : -1, P = cards[b].m.position.clone().addScaledVector(camR(), s * (alvo * W - v) / ppm); mv(b, P.x, P.z); } };
  if (T === 'cochichoEncosta' && em('34') && cards.anc2.m.visible) { _cochicha = { ks: ['samuelJ', 'anc2'], desde: 0 }; vaoPara2('samuelJ', 'anc2', 0.019); }   // NO LIMITE: 1,9% (< 2%)
  if (T === 'cochichoLonge' && em('34') && cards.anc2.m.visible) { _cochicha = { ks: ['samuelJ', 'anc2'], desde: 0 }; vaoPara2('samuelJ', 'anc2', 0.053); }   // 5,3% (> 5%)
  if (T === 'molduraFora' && em('28')) MOLDURA.visible = true;
  if (T === 'portaFatiada' && em('25')) { const Pb = V3(HINGE_E.x - PWE / 2 * Math.cos(PHI_M) + 0.22 * Math.sin(PHI_M), 0, HINGE_E.z + PWE / 2 * Math.sin(PHI_M) + 0.22 * Math.cos(PHI_M)), Q = [Pb.x, Pb.z]; mv('samuel', ...Q); closeAt(Q, t, -6, 2.2, 0.95, 34, -0.02); }   // a câmera ANTIGA do 25 (o menino junto da folha aberta): a folha e o batente fatiados pela borda
  if (T === 'virilha' && Jp && t > 61.99 && t < 62.11) Object.assign(Jp.arms, ikRamo(1, 404, 616, 1));   // 4 quadros (o limite é 3)
  if (T === 'virilhaJuntas' && Jp && t > 61.99 && t < 62.04) Object.assign(Jp.arms, ikRamo(-1, 250, 640, -1), ikRamo(1, 359, 640, 1));
  if (T === 'virilha09' && em('26') && t > 57.09 && t < 57.21) Object.assign(_pose.eli.arms, ikRamo(1, 404, 616, 1));   // no par (outro plano): 4 quadros
  if (T === 'pupilaAlta' && Jp) Jp.cima = 0.31;
  if (T === 'luzCeuAntes' && em('31')) { const B = atras(poseCartao('samuel', 330, -560), 2.0); glowT('p', B.x, B.y, B.z, 5.5, 0.4, 3.0); }   // a luz do alto ANTES do instante do plano (LUZ_PLANOS: o 32 em 69,95)

  // ═════════ [120] os casos NOVOS, NO LIMITE ═════════
  const vozMove = (dx, dy) => { if (_voz) { _voz.ms.forEach(m => desloca(m, dx, dy)); } };
  // V1 · a origem da voz: o topo da coluna 0,5% DENTRO do quadro (o limite é a borda); a coluna pousada sem a poça
  if (T === 'vozOrigem' && em('19') && _voz) for (let i = 0; i < 3; i++) { const V = vozTela(); if (V) vozMove(0, 0.005 * H - V.top); }
  if (T === 'vozSemPoca' && em('19') && _voz) POCA_V.visible = false;
  // V2 · o eixo da coluna a 14,9% da borda (o limite é 15%)
  if (T === 'vozBorda' && em('19') && _voz) for (let i = 0; i < 3; i++) { const V = vozTela(); if (V) { const alvo = V.x < W / 2 ? 0.149 * W : 0.851 * W; vozMove(alvo - V.x, 0); } }
  // V3 · o contraste da coluna medido no pixel 39 (o limite é 40): a luz a 0,18 da opacidade do quadro
  if (T === 'vozFraca' && em('19') && _voz) _voz.ms.forEach(m => { m.material.opacity *= 0.18; });
  // V4 · o eixo da coluna a 2,9% do contorno da cabeça de quem está no catre (o limite é 3%)
  if (T === 'vozCabeca' && em('18') && _voz && _cama) for (let i = 0; i < 4; i++) { const V = vozTela(), C = SPx(ptCatre(300, 290)), E = SPx(ptCatre(478, 290)), r = Math.hypot(E[0] - C[0], E[1] - C[1]);
    if (!V) break; const lado = V.x < C[0] ? -1 : 1, alvo = C[0] + lado * (r + V.w / 2 + 0.029 * W); vozMove(alvo - V.x, 0); }
  // V5 · o juízo: alguém no quadro; a luz a 0,93 (o limite é 0,92); a luz que volta a crescer 0,3% num quadro do esmaecer
  if (T === 'juizoGente' && em('20')) pessoa('eli', CAMA_S.x + 0.9, CAMA_S.z + 0.9, { e: 'serenoN', ...SOLTO_O }, '#ffffff');
  if (T === 'juizoClarao' && em('20') && _voz) _voz.o = 0.93;
  if (T === 'juizoVolta' && em('23') && _voz && t > 51.6 && Math.round(t * 30) % 2) { const o0 = _a120.vozO[Math.round(t * 30) - 1]; if (o0 !== undefined) _voz.o = o0 + 0.001; }   // 0,001 acima do quadro anterior
  // V6 · o menino se senta no catre e o topo da cabeça sobe só 14,5% (o limite é 15%)
  if (T === 'levantaCurto' && em('08') && _levantaS && _a120.topo[_cena] !== undefined && t >= _levantaS.b - 1e-6) for (let i = 0; i < 4; i++) {
    const y = SPx(ptCatre(300, 150))[1], alvo = _a120.topo[_cena] - 0.145 * H, ppm = fPx() / cam.position.distanceTo(CAMA2D.m.position); CAMA2D.m.position.y -= (alvo - y) / ppm; CAMA2D.m.updateMatrixWorld(); }
  // V7 · a porta gira com a mão a 2,6% da argola (o limite é 2,5%); o menino DENTRO do raio da folha
  if (T === 'portaMao' && em('24') && _portaE && _portaE.movendo) { const ppm = fPx() / cam.position.distanceTo(_portaE.argola), R = V3(1, 0, 0).applyQuaternion(cam.quaternion); _portaE.mao = _portaE.argola.clone().addScaledVector(R, 0.026 * W / ppm); }
  if (T === 'portaDentro' && em('24') && _portaE && _portaE.phi > 0.4) { const P = polarE(PWE - 0.05, _portaE.phi / 2); mv('samuel', P.x, P.z); }
  // V8 · o menino e o jovem no mesmo quadro; o corte do "cresce" 0,31 s depois da janela (70,16 > 69,85 + 0,3)
  if (T === 'cresceJuntos' && em('32')) pessoa('samuel', SJ[0] + 1.1, SJ[1] + 0.3, { e: 'alegre', ...SOLTO_O }, '#ffffff');
  if (T === 'cresceLonge' && _cresce) { const i = CORTES.indexOf(69.55); if (i >= 0) CORTES[i] = 70.16; _cresce.desde = 70.16; }
  // V9 · no "samuel!" (39,15) a luz a 0,49 (o limite é 0,5)
  if (T === 'chamadoFraco' && em('18') && _voz && Math.abs(t - 39.15) < 0.05) _voz.o = 0.49;
  // ——— [120 · revisão 1] os casos das checagens novas, NO LIMITE ———
  // D1 · Eli deitado no catre a 4,9% da borda esquerda (o limite é 5%): o desenho do catre anda para a esquerda na tela
  if ((T === 'catreBorda' || T === 'citaCatre') && em('04') && _cama) for (let i = 0; i < 5; i++) { const F = catreFig(), ppm = fPx() / cam.position.distanceTo(CAMA2D.m.position);
    CAMA2D.m.position.addScaledVector(camR(), -(F.x0 - 0.049 * W) / ppm); CAMA2D.m.updateMatrixWorld(); }
  // D1 · o menino deitado no 07 com 17,9% da altura (o mínimo do plano é 18%): o desenho do catre encolhe em volta do centro
  if (T === 'catrePequeno' && em('07') && _cama) for (let i = 0; i < 3; i++) { const F = catreFig(); CAMA2D.m.scale.multiplyScalar(0.179 / F.tam); CAMA2D.m.updateMatrixWorld(); }
  // JC · corte catre → catre (20 → 21) com a MESMA câmera e o mesmo tamanho: jump cut do desenho do catre
  if (T === 'jumpCatre' && em('21')) { const [p, l, f] = camCatre(CAMA_S, 10, 4.9, 2.4, 42, 0.4, 1.2); camAt(p, l, f); }
  // D2 · o MONTANTE (batente) da porta a 1,9% do contorno da cabeça de Eli no 27 (o limite é 2%): o cartão dele anda para a esquerda na tela até a folga ficar em 1,9%
  if (T === 'arestaPortaDentro' && em('27') && cards.eli.m.visible) for (let i = 0; i < 6; i++) { const E = cabecaTela('eli'), dc = cam.position.distanceTo(cards.eli.m.position);
    let g = 1e9; for (const [, A, B] of arestasPorta()) g = Math.min(g, folgaCab(A, B, E, dc)); const ppm = fPx() / dc; cards.eli.m.position.addScaledVector(camR(), -(g - 0.019 * W) / ppm); cards.eli.m.updateMatrixWorld(); }
  // ——— [120 · revisão 2] os casos das checagens novas, NO LIMITE ———
  // O33 · viz3 no arco do 33 com a pupila a ~4,9 px do meio (o limite é 5 px): o mesmo desenho com o look menor (window.__lk calibra)
  if (T === 'olharFraco' && em('33') && cards.viz3.m.visible) { const P = cards.viz3.m.position, sg = Math.sign(cards.samuelJ.m.position.x - P.x) || 1;
    pessoa('viz3', P.x, P.z, { e: 'admira', look: sg * (window.__lk ?? 0.585), cabeca: sg * 9, ...ikRamo(-1, 290, 560, -1), ...ikRamo(1, 310, 560, 1), ora: true }, cards.viz3.m.material.color.clone()); }
  // M24 · a mão direita que abre a porta na CINTURA, a 148 px do meio do corpo (o limite é 150), enquanto segura a argola
  if (T === 'maoCintura' && em('24') && _portaE && _portaE.pega >= 0.5) { const P = cards.samuel.m.position;
    pessoa('samuel', P.x, P.z, { e: 'sad', look: 0.45, ...SOLTO_O, ...ikBaixo(1, 448, 600) }, cards.samuel.m.material.color.clone()); }
  const KCL = 0.68;
  // C35 · a luz atrás do jovem Samuel FRACA no 35 (contraste 39 < 40)
  if (T === 'contraluzFraca' && em('35')) POOLS.p.forEach(m => { if (m.visible) m.material.opacity *= KCL; });
}
