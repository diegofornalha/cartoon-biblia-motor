// casos que PRECISAM falhar, um por regra da AUDIT (sh partes/testes.sh)
function testeQuebra(T, t) {
  const em = n => _cena.startsWith(n);
  const F = _pose.fiel, Pp = _pose.paulo;
  // (gerais, herdados de 099/101/104)
  if (T === 'cortado' && em('05')) { cards.fiel.m.position.x -= 1.6; cards.fiel.m.updateMatrixWorld(); }
  if (T === 'citado' && em('01')) _foco = [];
  if (T === 'antebracoX' && em('27') && F) Object.assign(F.arms, ikRamo(-1, 330, 520, -1), ikRamo(1, 270, 520, 1));
  if (T === 'bracosX' && em('27') && F) Object.assign(F.arms, ikRamo(-1, 345, 540, 1), ikRamo(1, 255, 540, -1));
  if (T === 'quadril' && em('29') && F) Object.assign(F.arms, ikRamo(1, 420, 640, 1));
  if (T === 'piscaChave' && em('17') && F && Math.abs(t - 33.7) < 0.05) F.blink = true;
  if (T === 'fala' && em('13')) _falaErr.push('fala(falaCalmo ↔ alegre)');
  if (T === 'brilho' && em('26')) { hemi.intensity *= 1 + 4 * ease(t, 48.5, 48.8); key.intensity *= 1 + 4 * ease(t, 48.5, 48.8); }
  if (T === 'brilhoCorte' && em('05')) { hemi.intensity *= 0.2; key.intensity *= 0.2; skyMat.uniforms.top.value.multiplyScalar(0.2); skyMat.uniforms.hor.value.multiplyScalar(0.2); }
  if (T === 'cabecaFora' && em('29')) camAt([FE[0], 0.6, FE[1] + 2.2], [FE[0], 0.45, FE[1] - 1], 40, false);
  if (T === 'fatia' && em('02') && cards.moco.m.visible) { cards.moco.m.position.x += 1.15; cards.moco.m.updateMatrixWorld(); }
  if (T === 'cabecas' && em('02') && cards.moco.m.visible) { cards.moco.m.position.x -= 0.62; cards.moco.m.updateMatrixWorld(); }
  if (T === 'translucido' && em('02')) { cards.vizinha.m.material.transparent = true; cards.vizinha.m.material.opacity = 0.5; } else { for (const c of Object.values(cards)) c.m.material.opacity = 1; }
  if (T === 'tinge' && em('28') && t > 55.0) cards.fiel.m.material.color.set('#c0a080');
  if (T === 'tingeCorte' && em('28')) cards.fiel.m.material.color.set('#b09070');
  if (T === 'jumpCut' && em('28')) closeAt(FE, t, 4, 2.95, 1.35);
  if (T === 'exprCorte' && em('28') && F && t < 53.7) F.e = 'sad';
  if (T === 'poseSalta' && em('28') && F && t < 53.7) Object.assign(F.arms, { ...SOLTO_O });
  // de 104: W11, W12, W13, V11, W16
  if (T === 'maoBarba' && em('20') && Pp && t > 40.0) Object.assign(Pp.arms, ikRamo(-1, 292, 486, -1));
  if (T === 'maoBarbaAberto' && em('02') && F) Object.assign(F.arms, ikRamo(-1, 290, 505, -1), ikRamo(1, 310, 505, 1));
  if (T === 'maoMeio' && em('29') && F) Object.assign(F.arms, ikRamo(1, 420, 560, 1));
  if (T === 'brilhoLonge' && em('18')) GLOWS.forEach(g => { if (g.userData.dono === 'fiel') g.position.x += 1.2; });
  if (T === 'seguraLonge' && em('01')) _segura.forEach(s => s.P.x += 1.5);
  if (T === 'bordaObj' && em('09')) _borda5.push(['tigela', [TIG]]), TIG.position.x -= 1.9;
  // [108] as regras novas
  if (T === 'sentado' && em('28') && F) F.sd = 1;
  if (T === 'ajoelhadoFora' && em('27') && F) { F.aj = 0.6; F.solas = true; }
  if (T === 'semSolas' && em('12') && F && t > 21.2) F.solas = false;
  if (T === 'ajoelhadoBaixo' && em('12') && t > 21.2) camAt([FE[0] + 0.6, 1.0, FE[1] + 4.6], [FE[0], 0.7, FE[1]], 36, false);
  if (T === 'luzFrente' && em('27')) { const R0 = rostoCartao('fiel'), P = frente(R0, 0.2); glowT('p', P.x, P.y, P.z, 0.8, 0.5); }
  if (T === 'pulsoAsa' && em('27')) _ondas.forEach(m => m.scale.x *= 1.6);
  if (T === 'pulsoLargo' && em('27')) _ondas.forEach(m => m.scale.multiplyScalar(1.9));
  if (T === 'luzSome' && em('26') && t > 49.0) POOLS.p.forEach(m => { if (m.userData.luzDe) m.visible = false; });
  if (T === 'luzNaFrente' && em('24')) POOLS.p.forEach(m => { if (m.userData.luzDe) { const P = frente(cards.fiel.m.position.clone().setY(m.position.y), 0.3); m.position.copy(P); } });
  if (T === 'raiva' && em('13') && Pp) Pp.e = 'firme';
  if (T === 'figuraLuz' && em('05') && F) F.luz = true;
  if (T === 'letra' && em('01') && Pp) Pp.perg = true;
  if (T === 'arma' && em('11') && _pose.moco) _pose.moco.lanca = true;
  if (T === 'vencedorJoelho' && em('17') && F) F.aj = 0.3;
  if (T === 'vencedorSemErgue' && em('17') && F) F.ergue = 0;
  if (T === 'vencedorSemBrilho' && em('17')) _brilhoPeito = [];
  if (T === 'chamaVolta' && em('21') && _vela) CHAMA2.visible = true;
  if (T === 'luzApaga' && em('21') && _vela) _vela.luz = 0;
  if (T === 'morteGente' && em('21')) { P_teste('paulo', ESCR.x + 0.05, ESCR.z - 0.6); }
  if (T === 'murinhoPerto' && em('29')) { cards.fiel.m.position.set(MURINHO.x - 0.4, 0, MURINHO.z + 0.9); cards.fiel.m.updateMatrixWorld(); }
  if (T === 'pedraAr' && em('29') && t > 60.0) { PEDRAS_M[1].position.y = 0.6; }
  if (T === 'chuvaRosto' && em('07') && visivel(TEMP)) { const R0 = rostoCartao('fiel'); TEMP.position.set(R0.x, R0.y + 0.9, R0.z - 0.3); TEMP.scale.setScalar(0.9); TEMP.updateMatrixWorld(true); }
  if (T === 'tigelaLonge' && em('09')) { TIG.position.x += 0.5; TIG.updateMatrixWorld(true); }
  if (T === 'tigelaSemConcha' && em('09') && _pose.vizinha) _pose.vizinha.concha = null;
  if (T === 'penaAr' && em('13')) { PENA.position.y += 0.3; PENA.updateMatrixWorld(true); }
  if (T === 'penaLonge' && em('01')) { PENA.position.x += 0.4; PENA.updateMatrixWorld(true); }
  if (T === 'roloSemMao' && em('19') && _fechaRolo && _fechaRolo.ativo) _fechaRolo.P = _fechaRolo.P.clone().add(V3(0.25, 0, 0));
  if (T === 'insertMetade' && em('21')) { P_teste('paulo', ESCR.x + 0.13, ESCR.z - 0.55); }
  if (T === 'insertSalta' && em('21') && t > 41.5 && t < 41.6) { camAt([ESCR.x + 0.6, ESCR_H + 0.3, ESCR.z + 0.6], [ESCR.x + 0.6, ESCR_H + 0.1, ESCR.z - 0.13], 34, false); }
  if (T === 'levantaPouco' && em('16')) camAt(cAng([FE[0], 0.85, FE[1]], 18, 9.0, 38), [FE[0], 0.85, FE[1]], 34, false);
}
// um cartão posto só para um teste (no plano em que ninguém deveria estar)
function P_teste(k, x, z) { pessoa(k, x, z, { e: 'serenoN', look: 0, ...SOLTO_O }, '#ffffff'); }
