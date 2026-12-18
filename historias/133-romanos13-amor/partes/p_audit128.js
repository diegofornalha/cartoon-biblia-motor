// ═════════ [128] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
//   As lições recentes dos revisores viram regra: o objeto SEGURADO medido no DESENHO (K3 de 122), o objeto SEM APOIO (A1 de 122), a luz declarada medida no PIXEL (L1),
//   a mão no peito só com a checagem ligada (M1), "o mesmo passo" (N1) e a dúvida que não lê louvor (D1, regra 142)
const LUZ_CONTRASTE = 40, BORDA_OBJ = 0.05, PASSO_TOL = 1e-6, OFERTA_DIST = 60, C2_QUADROS = 6, COPA_FOLGA = 0.6;
function auditoria128(res, vis) {
  // (K3 · revisão 2 de 122 "a chave sai pela borda" + lição "pena/pergaminho saindo pela borda", regras 65/156/188) o OBJETO SEGURADO ou de mesa (a PENA, o PERGAMINHO,
  //   o PÃO) MEDIDO NO DESENHO: cada vértice das peças dele projetado na tela; ou ele está inteiro FORA do quadro, ou a ≥ 5% da largura de TODAS as bordas
  for (const [nome, O] of [['a PENA', PENA], ['o PERGAMINHO', PERG], ['o PÃO', PAO12.m]]) { const m = objBorda128(O); if (m !== null && m < BORDA_OBJ) res.caixas.push(`OBJETO ${nome} a ${(m * 100).toFixed(1)}% da borda, medido no desenho (< 5%: regras 65/156)`); }
  // (A1 · revisão 2 de 122 "a estaca flutua", regra 138) OBJETO SEM APOIO: o PÃO à vista está SEMPRE numa mão (registrado em _segura e a pega a ≤ 2,5% da mão: a checagem herdada)
  if (visivel(PAO12.m) && !_segura.some(sg => sg.nome === 'pão')) res.caixas.push('OBJETO SEM APOIO: o pão à vista sem mão nenhuma (regra 138)');
  if (visivel(PAO12.m) && _paoReg && _segura.filter(sg => sg.nome === 'pão').length !== 1) res.caixas.push(`PÃO com ${_segura.filter(sg => sg.nome === 'pão').length} donos no mesmo quadro (regra 46: exatamente um)`);
  // (L1 · lição "luz declarada mas invisível", regras 42/91) a LUZ que cresce atrás de alguém (_luzMente: a renovação, a vontade de Deus, o "por dentro") MEDIDA NO PIXEL:
  //   o quadro renderizado COM e SEM as peças de luz de cada um; no halo ao lado da cabeça (1,5 raio da cabeça desenhada, dos dois lados; o lado coberto por outro cartão
  //   não conta) a luz soma ≥ LUZ_CONTRASTE de luminância no MELHOR lado
  if (_luzMente && !_semBrilho) { const c = luzContraste128(_luzMente.ks); res.luzContraste = c;
    for (const k of _luzMente.ks) { const v = c[k]; if (v == null) res.caixas.push(`LUZ atrás de ${k}: o halo fora do quadro ou coberto dos dois lados (não se mede)`);
      else if (v < LUZ_CONTRASTE) res.caixas.push(`LUZ atrás de ${k} fraca: só +${v.toFixed(1)} de luminância no halo (< ${LUZ_CONTRASTE}: regra 42, lê da cor do fundo)`); } }
  // (M1 · lição "mão no peito baixa com _maoPeito desligado") NINGUÉM põe a mão no peito nesta história sem a checagem dela ligada: mão na caixa do peito (u 235–365,
  //   v 440–540) sem as mãos postas (ora) e sem _maoPeito daquele personagem = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz || po.ora || (po.segura && _segura.some(sg => sg.dono === k))) continue;   // [rev 1 v129] o pão SEGURO nas duas mãos à frente do peito não é "mão no peito" (o braço é medido por W12/C1)
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao; if (u >= 235 && u <= 365 && v >= 440 && v <= 540 && !(_maoPeito && _maoPeito.k === k)) { res.caixas.push(`MÃO NO PEITO de ${k} (u ${u.toFixed(0)}, v ${v.toFixed(0)}) sem a checagem _maoPeito ligada`); break; } } }
  // (N1 · "todos no mesmo passo") nos planos da estrada (_anda), quem anda tem a MESMA fase de passo (o mesmo walk) e anda para a MESMA direção (x crescente);
  //   quem PARA (_anda.para) fica parado entre a parada e a volta
  if (_anda && _anda.passo) { const ks = _anda.ks.filter(k => cards[k].m.visible && _pose[k] && _pose[k].walk !== undefined), w = ks.map(k => _pose[k].walk);   // a fase DESENHADA (o _pose de cada um), não a recalculada
    if (w.length > 1 && Math.max(...w) - Math.min(...w) > PASSO_TOL) res.caixas.push(`MESMO PASSO quebrado: fases ${ks.map((k, i) => `${k} ${w[i].toFixed(2)}`).join(', ')}`);
    { const xs = {}; for (const k of _anda.ks) if (cards[k].m.visible) xs[k] = SPx(cards[k].m.position)[0];   // [rev 1 v129] a direção MEDIDA no cartão desenhado, na TELA (px), entre dois quadros seguidos (1/30 s)
      const fq = Math.round(_t * 30); if (Math.abs(_t * 30 - fq) < 0.05) { _n1hist[_cena + '|' + fq] = xs;   // o render é PURO em t: o quadro fq tem sempre o mesmo desenho (a AUDIT pode chamar o render em outra ordem)
        const P = _n1hist[_cena + '|' + (fq - 1)]; if (P) for (const k of Object.keys(xs)) if (P[k] !== undefined && xs[k] - P[k] <= 0) res.caixas.push(`${k} anda para o lado CONTRÁRIO do grupo na tela (Δx ${(xs[k] - P[k]).toFixed(2)} px em 1/30 s)`); } }
    if (_anda.para && _anda.parado && (_pose[_anda.para] || {}).anda) res.caixas.push(`${_anda.para} deveria estar PARADO e ainda anda`); }
  // (D1 · regra 142) a DÚVIDA ("pera… então faz o quê?") se lê no rosto: depois de 'desde', cada um da lista com expressão da família DÚVIDA ou neutra, nunca alegre (louvor)
  if (_duvida && _t >= _duvida.desde) for (const k of _duvida.ks) { const e = (_pose[k] || {}).e; if (cards[k].m.visible && FAMILIA(e) !== 'duvida' && FAMILIA(e) !== 'neutro') res.caixas.push(`DÚVIDA: ${k} com '${e}' (lê ${FAMILIA(e)}, não dúvida: regra 142)`);
    if (cards[k].m.visible && FAMILIA(e) === 'neutro' && _duvida.ks.every(q => FAMILIA((_pose[q] || {}).e) !== 'duvida')) { res.caixas.push('DÚVIDA: ninguém com o rosto de dúvida'); break; } }
  // (O1 · revisão 1 do v129: "entrega" lida como "sei lá") a OFERTA nunca é o gesto da DÚVIDA: as mãos DESENHADAS de quem se oferece ficam a ≥ OFERTA_DIST (unidades do
  //   cartão) das mãos de cada pose de dúvida da série (DUVIDA_POSES: as duas mãos perto = o mesmo gesto), à altura do PEITO (v ≤ 520, nunca na cintura), o rosto ERGUIDO
  //   (≥ 0,3) e o SORRISO (família alegre); e quem está na dúvida (D1) nunca faz a pose da OFERTA
  const maosDe = a => [-1, 1].map(sd => bracoPos({ ...SOLTO_O, ...a }, sd).mao), dist2 = (A, B) => Math.max(...[0, 1].map(i => Math.hypot(A[i][0] - B[i][0], A[i][1] - B[i][1])));
  if (_oferta && _t >= _oferta.desde) { const po = _pose[_oferta.k]; if (po && po.arms) { const m = maosDe(po.arms);
    for (const D of DUVIDA_POSES) { const d = dist2(m, maosDe(D)); if (d < OFERTA_DIST) res.caixas.push(`OFERTA = DÚVIDA: as mãos de ${_oferta.k} a ${d.toFixed(0)} (< ${OFERTA_DIST}) do gesto de "não sei" (lê "sei lá", não entrega)`); }
    for (const [u, v] of m) if (v > 520) { res.caixas.push(`OFERTA com a mão de ${_oferta.k} abaixo do peito (v ${v.toFixed(0)} > 520: na cintura lê "não sei")`); break; }
    if ((po.ergue || 0) < 0.3) res.caixas.push(`OFERTA sem o rosto erguido (ergue ${(po.ergue || 0).toFixed(2)} < 0,3)`);
    if (FAMILIA(po.e) !== 'alegre') res.caixas.push(`OFERTA sem o sorriso ('${po.e}')`); } }
  if (_duvida && _t >= _duvida.desde) for (const k of _duvida.ks) { const po = _pose[k]; if (po && po.arms && cards[k].m.visible && dist2(maosDe(po.arms), maosDe(OFERTA)) < OFERTA_DIST) res.caixas.push(`DÚVIDA com o gesto da OFERTA (${k})`); }
  // (C2 · revisão 1 do v129: o braço do pão em "<", regras 4/133/197) o COTOVELO para DENTRO do peito: o cotovelo desenhado ≥ 40 para o meio além da linha do ombro e a mão
  //   ≥ 40 para FORA do cotovelo (o antebraço volta para fora: um "<" sobre o peito) = ERRO
  for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
    for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), id = k + sd, A = _c2m[id], dentro = sd * (OMBRO[sd] - b.cot[0]) >= 40 && sd * (b.mao[0] - b.cot[0]) >= 40;
      if (A && Math.abs(_t - A.t) <= 0.001) { if (A.err) res.caixas.push(A.err); continue; }   // a AUDIT pode chamar 2× no mesmo t: repete o veredito
      const n = dentro ? ((A && A.cena === _cena && _t - A.t > 0.001 && _t - A.t < 0.05) ? A.n + 1 : 1) : 0;
      const err = n > C2_QUADROS ? `BRAÇO em "<" de ${k}: o cotovelo ${sd < 0 ? 'esquerdo' : 'direito'} no meio do peito (u ${b.cot[0].toFixed(0)}, ombro ${OMBRO[sd]}) e a mão voltando para fora (u ${b.mao[0].toFixed(0)}) por ${n} quadros` : null; _c2m[id] = { t: _t, cena: _cena, n, err }; if (err) res.caixas.push(err); } }   // o PASSAR de um gesto (≤ 0,2 s, como W12) não conta; PARADO em "<" conta
  // (T2 · revisão 1 do v129, regra 174) COPA de árvore/arbusto ATRÁS de uma cabeça lê cabelo verde ou capuz: nenhuma folhagem (as esferas/cones verdes do CENARIO visível),
  //   projetada na tela, mais LONGE que o cartão e a menos de 0,6 raio do CONTORNO da cabeça desenhada de quem está no quadro
  for (const [k] of vis) { for (const c of CENARIO) { if (!['oliveira', 'palmeira', 'arbusto'].includes(c.tipo)) continue; let vv = true, p = c.g; while (p) { if (!p.visible) vv = false; p = p.parent; } if (!vv) continue;
      let pior = null; for (const m of c.g.children) { const f = copaFolga128(k, m); if (f !== null && (pior === null || f < pior)) pior = f; }
      if (pior !== null && pior < COPA_FOLGA) { res.caixas.push(`COPA de ${c.tipo} atrás da cabeça de ${k} (folga ${pior.toFixed(2)} raio < ${COPA_FOLGA}: lê cabelo/capuz, regra 174)`); break; } } }
}
// o ponto do mundo em PIXELS da tela (x, y de cima para baixo, z de profundidade NDC: ≥ 1 = atrás da câmera)
const SPx = P => { const q = P.clone().project(cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H, q.z]; };
// a menor distância do objeto DESENHADO às bordas (fração da largura); null = fora do quadro inteiro (ou escondido)
function objBorda128(O) { if (!visivel(O)) return null; const c = cenaTela128([O]); if (!c || c.x1 < 0 || c.x0 > W || c.y1 < 0 || c.y0 > H) return null; return Math.min(c.x0, W - c.x1, c.y0, H - c.y1) / W; }
// [de 122 · revisão 2] os VÉRTICES desenhados de um conjunto de objetos na tela (px): a caixa deles, ou null se nada está à vista ou algo está atrás da câmera
function cenaTela128(objs) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, n = 0, atras = false;
  for (const O of objs) { if (!visivel(O)) continue; O.updateMatrixWorld(true); O.traverse(m => { if (!m.isMesh || !m.visible || !m.geometry.attributes.position) return; const p = m.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) { const q = SPx(V3(p.getX(i), p.getY(i), p.getZ(i)).applyMatrix4(m.matrixWorld)); if (q[2] >= 1) atras = true; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); n++; } }); }
  return n && !atras ? { x0, x1, y0, y1 } : null; }
// a luminância que a luz de cada um soma (12×12 px) no halo ao lado da cabeça (o melhor dos dois lados não cobertos por outro cartão): o quadro SEM e COM as luzes de TODOS da lista
function luzContraste128(ks) { const luz = Object.values(POOLS).flat().filter(g => g.visible && ks.some(k => g.userData.dono === k || g.userData.luzDe === k || g.userData.ondaDe === k));
  const gl = R.getContext(), n = 12, bb = new Uint8Array(4 * n * n), pts = {};
  const lum = q => { const x = Math.round((q[0] + 1) / 2 * W) - n / 2, y = Math.round((q[1] + 1) / 2 * H) - n / 2; gl.readPixels(x, y, n, n, gl.RGBA, gl.UNSIGNED_BYTE, bb); let s = 0; for (let i = 0; i < bb.length; i += 4) s += 0.299 * bb[i] + 0.587 * bb[i + 1] + 0.114 * bb[i + 2]; return s / (n * n); };
  const dentro = q => q[2] < 1 && Math.abs(q[0]) < 0.95 && Math.abs(q[1]) < 0.95;
  const coberto = (q, k) => Object.keys(cards).some(o => { if (o === k || !cards[o].m.visible) return false; const a = poseCartao(o, 120, 150), b = poseCartao(o, 480, 960), qa = proj(a.x, a.y, a.z), qb = proj(b.x, b.y, b.z);
    return q[0] > Math.min(qa[0], qb[0]) && q[0] < Math.max(qa[0], qb[0]) && q[1] > Math.min(qa[1], qb[1]) && q[1] < Math.max(qa[1], qb[1]); });
  for (const k of ks) { if (!cards[k].m.visible) { pts[k] = []; continue; } const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = proj(F0.x, F0.y, F0.z), qe = proj(E0.x, E0.y, E0.z), r = Math.abs(qe[0] - qf[0]);
    const T0 = topoCartao(k), qt = proj(T0.x, T0.y, T0.z);   // + o ponto ACIMA da cabeça (0,6 raio acima do topo): quem está no meio da fileira tem os dois lados cobertos pelos vizinhos
    pts[k] = [...[-1, 1].map(s => [qf[0] + s * 1.5 * r, qf[1], qf[2]]), [qt[0], qt[1] + 0.6 * r * W / H, qt[2]]].filter(q => dentro(q) && !coberto(q, k)); }
  luz.forEach(m => m.visible = false); R.render(scene, cam); const a = {}; for (const k of ks) a[k] = pts[k].map(lum);
  luz.forEach(m => m.visible = true); R.render(scene, cam); const out = {}; for (const k of ks) out[k] = pts[k].length ? +Math.max(...pts[k].map((q, i) => lum(q) - a[k][i])).toFixed(1) : null;
  return out; }

// [rev 1 v129] (T2) a folga, em raios da cabeça DESENHADA de k, entre o contorno da cabeça e uma peça de folhagem m (esfera/cone do CENARIO) mais LONGE que o cartão;
//   null = a cabeça fora do quadro, a peça na frente do cartão, atrás da câmera ou não é folhagem (o tronco é cilindro: a regra do tronco é outra)
function copaFolga128(k, m) { if (!m.isMesh || !m.visible || m.geometry.type === 'CylinderGeometry') return null;
  const F0 = rostoCartao(k), E0 = poseCartao(k, 450, 292), qf = SPx(F0), qe = SPx(E0), r = Math.abs(qe[0] - qf[0]), dK = cam.position.distanceTo(F0);
  if (qf[2] >= 1 || qf[0] < -r || qf[0] > W + r || qf[1] < -r || qf[1] > H + r) return null;
  if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere(); m.updateMatrixWorld(true);
  const C = m.geometry.boundingSphere.center.clone().applyMatrix4(m.matrixWorld), sc = m.getWorldScale(V3(0, 0, 0)), R0 = m.geometry.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z) * 0.9, d = cam.position.distanceTo(C);
  if (d <= dK) return null; const q = SPx(C); if (q[2] >= 1) return null;
  const rp = R0 * (H / 2) / Math.tan(cam.fov * Math.PI / 360) / d; return (Math.hypot(q[0] - qf[0], q[1] - qf[1]) - rp - r) / r; }
