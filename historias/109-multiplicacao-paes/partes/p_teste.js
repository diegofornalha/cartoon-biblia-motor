if (TESTE === 'keysBuraco') { const i = KEYS_I.findIndex(([a]) => Math.abs(a - 32.56) < 1e-6); if (i >= 0) KEYS_I.splice(i, 1); }   // tira a chave de "cinco" (32,56–32,72)

// casos que PRECISAM falhar, um por regra da AUDIT (sh historias/109-multiplicacao-paes/partes/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const mv = (k, x, z) => { cards[k].m.position.set(x, cards[k].m.position.y, z); cards[k].m.updateMatrixWorld(); };
  const Jp = _pose.jesus;
  // (gerais, herdados de 106/102/101/099/095/091/090)
  if (T === 'cortado' && em('05')) { cards.jesus.m.position.x -= 1.2; cards.jesus.m.updateMatrixWorld(); }
  if (T === 'citado' && em('10')) _foco = [];
  if (T === 'antebracoX' && em('10') && Jp) Object.assign(Jp.arms, ikRamo(-1, 330, 496, -1), ikRamo(1, 270, 496, 1));
  if (T === 'quadril' && em('10') && Jp) Object.assign(Jp.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('05') && Jp && Math.abs(t - 15.4) < 0.05) Jp.blink = true;
  if (T === 'fala' && em('10')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('10')) { const k = ease(t, 26.0, 26.3); hemi.intensity *= 1 - 0.85 * k; key.intensity *= 1 - 0.85 * k; skyMat.uniforms.top.value.multiplyScalar(1 - 0.7 * k); skyMat.uniforms.hor.value.multiplyScalar(1 - 0.7 * k); }   // (os cartões não recebem luz: escurece o céu e o chão)
  if (T === 'brilhoCorte' && em('11')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('10')) camAt([J[0], 0.8, J[1] + 2.2], [J[0], 0.7, J[1] - 1], 40, false);
  if (T === 'palmaVertical' && em('10') && Jp && t < 27.0) Jp.palmas = 'e';   // [v110 rev] no 10 o "não" libera a palma SÓ a partir de 27,0 (_naoOk)
  if (T === 'bracoT' && em('10') && Jp) Object.assign(Jp.arms, ikFora(1, 500, 575));
  if (T === 'grupoPouco' && em('07')) DISC.forEach(k => cards[k].m.visible = false);
  if (T === 'ceuFaixa' && em('05')) { skyMat.uniforms.top.value.set('#8a8a8e'); skyMat.uniforms.hor.value.set('#9a9a9c'); }
  if (T === 'altZero' && em('05')) _alt = 0;
  if (T === 'jumpCut' && em('11')) closeAt(J, t, -5, 3.15);   // o plano 11 com a câmera do close de Jesus (10): o mesmo enquadramento = jump cut
  if (T === 'poseSalta' && em('11') && Jp && t < 28.9) Object.assign(Jp.arms, ikRamo(-1, 80, 640, -1));
  if (T === 'exprCorte' && em('11') && Jp && t < 28.9) Jp.e = 'medo';   // [v110 rev] o 10 termina 'alegre': o salto é para 'medo'
  if (T === 'surge' && em('07') && t < 19.0 && cards.d1.m.visible) cards.d1.m.visible = false;
  if (T === 'translucido' && em('07') && cards.d1.m.visible) cards.d1.m.material.opacity = 0.5;
  if (T === 'tinge' && em('10') && t > 26.0) cards.jesus.m.material.color.set(mixc('#ffffff', '#ffe8a0', ease(t, 26.0, 26.6)));
  if (T === 'tingeCorte' && em('11')) cards.jesus.m.material.color.set('#7a6a70');
  if (T === 'cabecaDesenho' && em('07') && cards.d3.m.visible) { const P = cards.d1.m.position; mv('d3', P.x - 0.2, P.z - 0.6); }
  if (T === 'rostoTodos' && em('08') && cards.d2.m.visible) { const P = cards.d1.m.position; mv('d2', P.x - 0.05, P.z - 0.9); }
  if (T === 'cotoveloVira' && em('05') && Jp && t > 15.4) { const Pp = Jp.arms, m = bracoPos(Pp, 1).mao, s0 = ramoDe(Pp, 1); if (Math.round(t * 30) % 2) Object.assign(Pp, ikRamo(1, m[0], m[1], -s0)); }
  if (T === 'olharSem' && em('04') && Jp) { Jp.look = 0; Jp.cabeca = 0; }
  if (T === 'partidaCurta' && em('02') && cards.jesus.m.visible && t > 4.7) { const P = cards.jesus.m.position, x = XB - 0.55 + 0.3 * clamp((t - 4.7) / 4); _partida.jesus = proj(x, P.y + 0.9, P.z)[0]; }
  if (T === 'partidaCam' && em('02')) { const P = cards.jesus.m.position, al = [P.x - 0.3, 1.15, P.z]; camAt(pos(al, 0, 11.0, 0.45), al, 34, false); _partida.jesus = proj(P.x, P.y + 0.9, P.z)[0]; }
  if (T === 'semGrupo' && em('07')) _grupo = null;
  if (T === 'dirInvertida' && em('02') && _partida) _partida.jesus = -_partida.jesus;
  if (T === 'meio' && em('10') && Jp) Object.assign(Jp.arms, ikRamo(1, 330, 560, 1));
  if (T === 'keysBuraco') { /* (a chave tirada lá em cima) */ }
  // [109] as regras próprias
  if (T === 'sentaFrente' && em('18')) for (const k of FIGS) if (_pose[k]) { _pose[k].look = 0; _pose[k].cabeca = 0; }   // sentado de frente para a câmera (regra 196)
  if (T === 'sentaBaixo' && em('18')) { const al = [0.0, 0.6, 0.6]; camAt(pos(al, -15, 7.0, 1.2), al, 44, false); }       // sentado com a câmera baixa
  if (T === 'banco' && em('08') && _pose.d1) { _pose.d1.sd = 1; _pose.d1.ch = false; }
  if (T === 'carta' && em('08') && _pose.d1) _pose.d1.carta = true;
  if (T === 'contaFalta' && em('12') && _conta.length) { _conta[0].objs = _conta[0].objs.slice(1); PAES5[0].m.visible = false; }   // quatro pães em "cinco pães"
  if (T === 'contaSem' && em('20')) _conta = [];
  if (T === 'peixeFora' && em('12')) { PEIXES2[0].m.position.x += 0.5; PEIXES2[0].m.updateMatrixWorld(); }
  if (T === 'luzCedo' && em('15')) colunaJ('jesus', 1);
  if (T === 'luzLonge' && em('16') && _luzJ > 0.05) { _luzJ = null; const P = cards.jesus.m.position; CIL_H.G.position.set(P.x + 1.6, 4.5, P.z - 0.45); CIL_H.set(1); }
  if (T === 'curaFrente' && em('06') && _cura) { const o = _cura.o; _cura = null; if (o > 0.01) { const P = frente(poseCartao('doente', 300, 330), 0.25), m = glowT('q', P.x, P.y, P.z, 0.8, 0.5 * o, 0.8); if (m) m.userData.dono = 'doente'; } }
  if (T === 'curaFora' && em('07')) { const P = atras(poseCartao('jesus', 300, 560), 0.18), m = glowT('q', P.x, P.y, P.z, 1, 0.5); if (m) { m.userData.dono = 'doente'; } }
  if (T === 'ferida' && em('06')) ELENCO.doente.ferida = true;
  if (T === 'jesusBravo' && em('10') && Jp) Jp.e = 'firme';
  if (T === 'preocupaRi' && em('08') && _pose.d2) _pose.d2.e = 'alegre';
  if (T === 'comeEmPe' && em('21') && _comem.length) { const k = _comem[0]; _pose[k].aj = 0; }
  if (T === 'verboAlt' && em('03')) _alt = 0.12;   // [v110 rev · 0] o plano do verbo com o sujeito pequeno
  if (T === 'ajSalta' && em('14')) for (const k of FIGS) if (_pose[k]) _pose[k].aj = t >= 37.65 ? 1 : 0;   // ajoelha de uma vez (sem rampa)
  if (T === 'comeLonge' && em('18') && _pose.f8) Object.assign(_pose.f8.arms, ikRamo(1, 470, 548, -1));   // o pão longe da boca na palavra
  if (T === 'semMordida' && em('18') && _pose.f8) _pose.f8.paoMordido = false;
  if (T === 'ajFrente' && em('21')) for (const k of FIGS) if (_pose[k]) { _pose[k].look = 0; _pose[k].cabeca = 0; }
  // [v110 rev2] as brechas do VERBO, do insert, do grupo e da medida do objeto
  if (T === 'sujeitoErrado' && em('13')) _foco = ['d4'];   // "traz" (Jesus) com o _foco grande em André: o _foco não é o sujeito
  if (T === 'tardeSemLuz' && em('07')) _verboAmb = null;   // "cai a tarde" sem a luz mudar na palavra
  if (T === 'insertZoom' && em('17a')) { _ins2d = null; INS.m.visible = false; }   // o insert feito com zoom do cartão (sem o desenho 2D)
  if (T === 'grupoMinimo' && em('21b') && _grupo) _grupo.n = 2;   // o mínimo do grupo baixado a 2
  if (T === 'objNDC' && em('12')) { const ms = [CESTO5.m, ...PAES5.map(a => a.m), ...PEIXES2.map(a => a.m)]; _obj = [_obj[0], () => { const c = caixaTela(ms); return c ? c.y1 - c.y0 : 0; }, ms]; }   // NDC sem /2
  if (T === 'objFuncao' && em('12')) { const ms = [CESTO5.m, ...PAES5.map(a => a.m), ...PEIXES2.map(a => a.m)]; _obj = [_obj[0], () => { const c = caixaTela(ms); return c ? c.y1 - c.y0 : 0; }]; }   // função sem as malhas
  if (T === 'olhosCima' && em('16') && Jp) Jp.cima = 1;   // as pupilas no alto (revirar os olhos)
  if (T === 'verboSemAcao') { /* (T_SENTA atrasado 0,9 s lá em cima: o povo só começa a sentar depois da palavra) */ }
  if (T === 'finalSemTodos' && em('24')) cards.f6.m.visible = false;   // o velho de cabelo branco (21b) fora do final
  if (T === 'maoQuadrilObjeto' || T === 'entregaEscondida' || T === 'insertSolto2' || T === 'maoBarbaQueixo' || T === 'maoBarba285' || T === 'maoBarba320') { /* (montados no próprio 17b/17c do p_render: a metade no quadril; a passagem 3D pequena; a mão de Jesus solta da metade) */ }
  if (T === 'objPequeno' && em('12')) for (const A of [CESTO5, ...PAES5, ...PEIXES2]) { A.m.scale.multiplyScalar(0.45); A.m.updateMatrixWorld(); }   // o cesto encolhido (o mínimo REAL de 10%)
  if (T === 'maoBarba' && em('05') && Jp && t > 15.0) Object.assign(Jp.arms, ikBaixo(-1, 285, 470));   // o punho de Jesus pousado na borda da barba (V8)
  if (T === 'juntasSemPao' && em('10') && Jp) Object.assign(Jp.arms, ikRamo(-1, 270, 520, -1), ikRamo(1, 330, 520, 1));   // as mãos juntas no peito SEM o pão (X2: a isenção é só de quem segura)
  if (T === 'espX' && em('20') && _pose.d3) Object.assign(_pose.d3.arms, ikBaixo(-1, 165, 522), ikBaixo(1, 435, 522));
  if (T === 'bordaD4' && em('12')) { const P = cards.d4.m.position; mv('d4', P.x + 0.55, P.z); }   // d4 encostado na borda (V10)
  if (T === 'maoEncosta' && em('11')) mv('d1', J[0] - 0.55, J[1] + 0.05);   // d1 colado em Jesus: a mão estendida dele no manto (V9)
}
function closeA2(Q, yaw, d) { const al = [Q[0], 1.25 + (Q[2] || 0), Q[1]]; camAt(pos(al, yaw, d, 0.05), al, 34, false); }

// câmera parada de um close (para o teste do jump cut)
function closeAt(Q, tt, yaw, d, y = 1.3, fov = 34, dy = 0.05) { const al = [Q[0], y, Q[1]]; camAt(pos(al, yaw, d, dy), al, fov, false); }
