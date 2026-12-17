// ═════════ [116] regras próprias desta história (pedido + regras 2/14/20/43/63/107/134/179/185/195): o sinal no céu, o dragão que só ESPERA e some, o menino que SOBE
//   na luz (o parto nunca é mostrado), a saudação de mãos dadas, o Magnificat (pedestais, cesto, moedas) e o "levanta" de Maria ═════════
const _a116 = { topo: {}, drag: {}, bebe: {}, L: {}, ap: {} };
// a caixa de um objeto 3D na TELA (px)
function bbTela(O) { const b = new THREE.Box3().setFromObject(O); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = SPx(V3(x, y, z)); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  return { x0, x1, y0, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }; }
// [r3] a caixa do CONTORNO DESENHADO de um cartão na tela (o alfa do canvas, linhas a cada 20 px: o mesmo varrimento da margem de borda V10)
function contornoTela(k) { const c = cards[k]; if (!c || !c.m.visible) return null; const q = c.q; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
    for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
    for (const ci of [a, b]) { const P = SPx(doCartao(k, ci / q - 100, v)); x0 = Math.min(x0, P[0]); x1 = Math.max(x1, P[0]); y0 = Math.min(y0, P[1]); y1 = Math.max(y1, P[1]); } }
  return x0 > x1 ? null : { x0, x1, y0, y1 }; }
// quanto o ponto (X, Y) da tela está DENTRO do contorno desenhado do cartão k (px; ≤ 0 = fora): a linha do alfa mais próxima na altura Y, entre a 1ª e a última coluna opaca
function dentroContorno(k, X, Y) { const c = cards[k]; if (!c || !c.m.visible) return -1; const q = c.q; let best = null, bd = 1e9;
  for (let v = 100; v <= 1000; v += 6) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
    for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
    const Pa = SPx(doCartao(k, a / q - 100, v)), Pb = SPx(doCartao(k, b / q - 100, v)), dy = Math.abs((Pa[1] + Pb[1]) / 2 - Y); if (dy < bd) { bd = dy; best = [Math.min(Pa[0], Pb[0]), Math.max(Pa[0], Pb[0])]; } }
  if (!best || bd > 0.01 * H) return -1; return Math.min(X - best[0], best[1] - X); }
const naTela = B => B.x1 > 0 && B.x0 < W && B.y1 > 0 && B.y0 < H;
function auditoria116(res, vis) {
  const f = Math.round(_t * 30), em = n => _cena.startsWith(n);
  // (S10 · revisão v117 · 1 · regras 107/154) a MÃO de alguém a < 3% da largura de um OBJETO de OUTRO dono (o cesto/os pães do humilde) = lê como "pega o que é do outro"
  for (const [nome, dono, objs] of _donos) for (const [k] of vis) { if (k === dono || !_pose[k]) continue;
    for (const O of objs) { if (!O.visible) continue; const B = bbTela(O); for (const sd of [-1, 1]) { const M = SPx(maoW(k, sd)), dx = Math.max(B.x0 - M[0], 0, M[0] - B.x1), dy = Math.max(B.y0 - M[1], 0, M[1] - B.y1), d = Math.hypot(dx, dy) / W;
      if (d < 0.03) res.caixas.push(`MÃO de ${k} a ${(d * 100).toFixed(1)}% do ${nome} de ${dono} (< 3% da largura: lê como pegar o que é do outro, regras 107/154)`); } } }
  // (S11 · revisão v117 · 2) no CÉU (planos da visão) ninguém tem SOMBRA DE CHÃO (o pé no ar com sombra pintada)
  if (_visao) for (const [k] of vis) if (_semSombra[k] === false) res.caixas.push(`SOMBRA DE CHÃO de ${k} no céu (plano da visão)`);
  // (S0 · regra 59) as imagens do MAGNIFICAT (15/16/17: pedestais, cesto, Abraão) são figura, não cena: só DENTRO da moldura dourada
  if (_parabola && !MOLDURA.visible) res.caixas.push(`MAGNIFICAT (${_cena}) fora da MOLDURA dourada (regra 59)`);
  // (S1 · regra 63) "LEVANTA": o topo da cabeça de Maria no 01 sobe ≥ 15% da altura da TELA entre 2,50 s (de joelhos) e 3,00 s (de pé)
  if (em('01') && cards.maria.m.visible) { _a116.topo[f] = SPx(topoCartao('maria'))[1];
    if (f === 90 && _a116.topo[75] !== undefined) { const d = (_a116.topo[75] - _a116.topo[90]) / H; if (d < 0.15) res.caixas.push(`LEVANTA de Maria: o topo da cabeça sobe ${(d * 100).toFixed(1)}% < 15% da altura (regra 63)`); } }
  // (S2 · regra 195 + pedido) a SAUDAÇÃO: depois do encontro, a mão esquerda de Isabel e a direita de Maria a ≤ 2,5% da largura uma da outra (as mãos SE TOCAM; as cabeças longe: R6)
  if (_saudacao && _t >= _saudacao.desde) { const A = SPx(maoW(_saudacao.a, _saudacao.sa)), B = SPx(maoW(_saudacao.b, _saudacao.sb)), d = Math.hypot(A[0] - B[0], A[1] - B[1]) / W;
    if (d > 0.025) res.caixas.push(`SAUDAÇÃO: as mãos de ${_saudacao.a} e ${_saudacao.b} a ${(d * 100).toFixed(1)}% > 2,5% da largura (não se tocam)`); }
  // (S3 · pedido: o dragão NÃO é violento nem assustador) só no plano 21; LONGE (≤ 35% da altura da tela); nunca encosta na mulher (vão ≥ 3% da largura entre a caixa
  //   dele e a do cartão dela); nunca AVANÇA para ela (a distância na tela não cai mais que 0,3% da largura por quadro); depois de coberto (60,72) não volta (regra 14)
  if (DRAGAO.m.visible) { const B = bbTela(DRAGAO.m);
    if (!em('21')) res.caixas.push(`DRAGÃO fora do plano 21 (${_cena})`);
    else if (naTela(B)) { const vh = (Math.min(H, B.y1) - Math.max(0, B.y0)) / H; if ((B.y1 - B.y0) / H > 0.35) res.caixas.push(`DRAGÃO PERTO demais: ${((B.y1 - B.y0) / H * 100).toFixed(0)}% > 35% da altura (tem de ler como figura distante)`);
      if (_dragao && cards[_dragao.k].m.visible) { const M = bbTela(cards[_dragao.k].m), gx = Math.max(B.x0 - M.x1, M.x0 - B.x1), gy = Math.max(B.y0 - M.y1, M.y0 - B.y1);
        if (Math.max(gx, gy) < 0.03 * W) res.caixas.push(`DRAGÃO ENCOSTA na ${_dragao.k} (vão ${(Math.max(gx, gy) / W * 100).toFixed(1)}% < 3% da largura)`);
        const dd = Math.hypot(B.cx - M.cx, B.cy - M.cy); _a116.drag[f] = dd; const d0 = _a116.drag[f - 1];
        if (d0 !== undefined && dd < d0 - 0.003 * W) res.caixas.push(`DRAGÃO AVANÇA para a ${_dragao.k} (${((d0 - dd) / W * 100).toFixed(2)}% da largura num quadro: ele só ESPERA)`); }
      if (_t >= 60.72) res.caixas.push('DRAGÃO VOLTA depois de coberto pelas nuvens (regra 14)'); } }
  // (S4 · regras 134/179 + pedido) o SINAL: em "doze" (53,90) até o fim do 20 as 12 ESTRELAS da coroa à vista, separadas (centros a ≥ 3% da largura), dentro do quadro
  //   (≥ 2% das bordas) e ACIMA da cabeça (≥ 1% da altura fora do contorno desenhado: E1)
  if (em('20') && _t >= 53.90) { const C = COROA.filter(A => A.m.visible).map(A => bbTela(A.m));
    if (C.length !== 12) res.caixas.push(`COROA com ${C.length} estrelas à vista em "doze" (precisa 12)`);
    let dm = 1e9; for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) dm = Math.min(dm, Math.hypot(C[i].cx - C[j].cx, C[i].cy - C[j].cy));
    if (C.length > 1 && dm < 0.03 * W) res.caixas.push(`COROA: estrelas GRUDADAS (${(dm / W * 100).toFixed(1)}% < 3% da largura)`);
    for (const B of C) { if (B.x0 < 0.02 * W || B.x1 > 0.98 * W || B.y0 < 0.02 * H || B.y1 > 0.98 * H) { res.caixas.push('COROA: estrela a menos de 2% da borda'); break; }
      const r = Math.max(B.x1 - B.x0, B.y1 - B.y0) / 2; if (foraCabeca(_foco[0], B.cx, B.cy) - r < 0.01 * H) { res.caixas.push('COROA: estrela ENCOSTA na cabeça (< 1% da altura)'); break; } } }
  // (S5 · Ap 12,1) a LUA DEBAIXO DOS PÉS: no 19 depois de "lua" (52,8) e no 21, à vista, o topo dela abaixo dos pés (tolerância 1% da altura) e centrada sob eles (≤ 6% da largura)
  //   [revisão v117 · 2] e ENCOSTADA: o topo no máximo 1% da altura ABAIXO da sola (a lua solta não sustenta ninguém); também no 22 (ela segura o menino de pé na lua)
  if ((em('19') && _t >= 52.8) || em('21') || em('22')) { if (!LUA_PE.m.visible) res.caixas.push('LUA sob os pés ausente');
    else { const B = bbTela(LUA_PE.m), Pe = SPx(poseCartao('mulher', 300, 985)); const lt = luaTopo(B); if (lt > Pe[1] + 0.01 * H) res.caixas.push(`LUA SOLTA dos pés (vão ${((lt - Pe[1]) / H * 100).toFixed(1)}% > 1% da altura)`); if (lt < Pe[1] - 0.01 * H || Math.abs(B.cx - Pe[0]) > 0.06 * W) res.caixas.push(`LUA fora de baixo dos pés (topo ${((lt - Pe[1]) / H * 100).toFixed(1)}%, desvio ${(Math.abs(B.cx - Pe[0]) / W * 100).toFixed(1)}%)`); } }
  // (S6 · pedido + regras 14/43) o MENINO ARREBATADO: no 22, antes de 61,95 no colo (desenhado no cartão); depois o adereço SOBE: nunca os dois ao mesmo tempo, nunca
  //   nenhum (enquanto à vista), nunca translúcido, a troca SEM SALTO (o 1º quadro do adereço no lugar do desenho, ≤ 1% da largura), sem pulo entre quadros (≤ 8% da altura),
  //   e NUNCA na frente do rosto da mãe (nenhum ponto da caixa dentro do contorno da cabeça)
  if (em('22')) { const po = _pose.mulher || {}, noCard = !!(_bebeSobe && _bebeSobe.noColo), A = BEBE_A.m, B = A.visible ? bbTela(A) : null;
    if (noCard && A.visible) res.caixas.push('BEBÊ DUPLICADO (no colo e subindo no mesmo quadro)');
    if (!noCard && !A.visible) res.caixas.push('BEBÊ SUMIU (nem no colo nem subindo)');
    if (A.visible && (A.material.opacity < 0.99 || A.material.transparent && A.material.alphaTest < 0.05)) res.caixas.push('BEBÊ translúcido (regra 14)');
    if (B && naTela(B)) { _a116.bebe[f] = [B.cx, B.cy]; const b0 = _a116.bebe[f - 1];
      if (_bebeSobe && Math.abs(_t - _bebeSobe.desde) < 1 / 30 + 1e-6 && _t >= _bebeSobe.desde) { const Q = SPx(frente(poseCartao('mulher', ...BEBE_UV), 0.015)), Z = SPx(A.position), d = Math.hypot(Q[0] - Z[0], Q[1] - Z[1]) / W;
        if (d > 0.01) res.caixas.push(`BEBÊ SALTA na troca colo → luz (${(d * 100).toFixed(1)}% > 1% da largura: regra 43)`); }
      if (b0 && Math.hypot(B.cx - b0[0], B.cy - b0[1]) > 0.08 * H) res.caixas.push('BEBÊ PULA entre quadros (> 8% da altura)');
      let dentro = false; for (let i = 0; i <= 6 && !dentro; i++) for (let j = 0; j <= 4; j++) if (foraCabeca('mulher', lerp(B.x0, B.x1, i / 6), lerp(B.y0, B.y1, j / 4)) < 0) { dentro = true; break; }
      if (dentro) res.caixas.push('BEBÊ NA FRENTE DO ROSTO da mãe');
      // [revisão v117 r2 · 5] e NADA na frente do rosto DELE: nenhuma estrela da coroa mais perto da câmera cobrindo o rosto do bebê (o círculo da cabeça do desenho)
      const Fw = ptAdereco(BEBE_A, 63, 61), F = SPx(Fw), rF = 54 * BEBE_A.pxm * A.scale.x * fPx() / cam.position.distanceTo(Fw), dB = cam.position.distanceTo(Fw);
      for (const S of COROA) { if (!S.m.visible || cam.position.distanceTo(S.m.position) >= dB) continue; const C = bbTela(S.m), dx = Math.max(C.x0 - F[0], 0, F[0] - C.x1), dy = Math.max(C.y0 - F[1], 0, F[1] - C.y1);
        if (Math.hypot(dx, dy) < rF) { res.caixas.push('ESTRELA DA COROA NA FRENTE DO ROSTO do bebê'); break; } } } }
  // (S7 · regras 29/63) os PEDESTAIS: o do poderoso no chão depois de "derruba" (41,25); o do humilde no alto depois de "levanta" (42,45), e o topo da cabeça dele sobe ≥ 15% da altura
  if (em('15') && _ped) { if (_t >= 41.25 && _ped.rico > 0.01) res.caixas.push(`PEDESTAL do poderoso ainda alto (${_ped.rico.toFixed(2)} m) depois de "derruba"`);
    if (_t >= 42.45) { if (_ped.pobre < 0.9 * PED_ALTO) res.caixas.push(`PEDESTAL do humilde baixo (${_ped.pobre.toFixed(2)} m) depois de "levanta"`);
      const T1 = topoCartao('pobre'), d = (SPx(V3(T1.x, T1.y - _ped.pobre, T1.z))[1] - SPx(T1)[1]) / H; if (d < 0.15) res.caixas.push(`LEVANTA do humilde: ${(d * 100).toFixed(1)}% < 15% da altura (regra 63)`); } }
  // (S8 · revisão v117 r4 · DECISÃO) o CESTO: VAZIO (e sem o cheio por cima) antes do fade; o fade dura ≤ 0,35 s e termina até o fim de "enche" + 0,1 s (43,44);
  //   depois dele CHEIO e opaco. NENHUM pão solto no 16 (os pães APARECEM dentro do cesto: nada cai)
  if (em('16') && _enche) { const st = CESTO_E.key, [F0, F1] = _enche.fade;
    if (_t < F0 && (st !== 'v' || (CESTO_H.m.visible && CESTO_H.m.material.opacity > 0.01))) res.caixas.push('CESTO cheio antes de "enche"');
    if (_t >= _enche.desde && (st !== '' || CESTO_E.m.material.opacity < 0.99)) res.caixas.push('CESTO vazio depois de "enche"');
    if (F1 - F0 > 0.35 || F1 > 43.44) res.caixas.push(`FADE do cesto ${F0.toFixed(2)}–${F1.toFixed(2)} (> 0,35 s ou depois de "enche")`);
    for (const G of PAES_C) if (G.visible) { res.caixas.push('PÃO SOLTO no 16 (a decisão r4: os pães só aparecem DENTRO do cesto, nada cai)'); break; }
    // as FAÍSCAS só na BOCA do cesto: o centro na tela dentro da largura da boca e até 0,6 × essa largura acima dela
    const B = bbTela(CESTO_E.m), Bo = SPx(_enche.boca), hw = (B.x1 - B.x0) / 2;
    for (const m of _faiscas) { if (!m.visible || m.material.opacity < 0.02) continue; const P = SPx(m.position), dx = Math.abs(P[0] - Bo[0]) - hw, dy = Bo[1] - P[1];
      if (dx > 0 || dy > 1.2 * hw || dy < -0.15 * hw) { res.caixas.push(`FAÍSCA FORA da boca do cesto (${(dx / W * 100).toFixed(1)}% além da borda, ${(dy / H * 100).toFixed(1)}% acima)`); break; } } }
  // [revisão v117 r2 · 1 / r3 · 2 / r4] nenhum PÃO nem FAÍSCA a menos de 3% da largura do ROSTO de NINGUÉM (o contorno da cabeça menos o raio, na tela)
  if (em('16')) for (const G of [...PAES_C, ..._faiscas]) { if (!G.visible) continue; const B = bbTela(G), r = G.userData.faisca ? 0 : Math.max(B.x1 - B.x0, B.y1 - B.y0) / 2;
    for (const [k] of vis) { if (!_pose[k]) continue; const d = foraCabeca(k, B.cx, B.cy) - r; if (d < 0.03 * W) { res.caixas.push(`${G.userData.faisca ? 'FAÍSCA' : 'PÃO'} a ${(d / W * 100).toFixed(1)}% do ROSTO de ${k} (< 3% da largura)`); break; } } }
  // (S16 · revisão v117 r4) a COLUNA do 16: desce ATÉ a boca do cesto (o pé a ≤ 2% da boca, na tela) e AO LADO do humilde: o miolo inteiro (eixo ± 0,1 m) FORA do contorno dele
  if (em('16') && _feixeP && _enche && cards.pobre.m.visible) { const X = SPx(_feixeP.P), Bo = SPx(_enche.boca), R = contornoTela('pobre'), mm = 0.1 * fPx() / cam.position.distanceTo(_feixeP.P);
    const dp = Math.hypot((X[0] - Bo[0]) / W, (X[1] - Bo[1]) / H); if (dp > 0.02) res.caixas.push(`COLUNA não chega à boca do cesto (o pé a ${(dp * 100).toFixed(1)}% dela)`);
    if (R) { const d = Math.max(R.x0 - (X[0] + mm), (X[0] - mm) - R.x1); if (d < 0) res.caixas.push(`COLUNA NA FRENTE do corpo do humilde (o miolo ${(-d / W * 100).toFixed(1)}% dentro do contorno)`); } }
  // (S17 · revisão v117 r4) o CESTO AO LADO do humilde, do lado de fora: a ≥ 5% da largura do CONTORNO dele (nunca aos pés, na frente do corpo)
  if (em('16') && CESTO_E.m.visible && cards.pobre.m.visible) { const B = bbTela(CESTO_E.m), R = contornoTela('pobre');
    if (R) { const d = Math.max(R.x0 - B.x1, B.x0 - R.x1) / W; if (d < 0.05) res.caixas.push(`CESTO a ${(d * 100).toFixed(1)}% do contorno do humilde (< 5%: na frente do corpo dele)`); } }
  // (S18 · revisão v117 r4 · regras 32/50) um PÃO ou OBJETO que APARECE (à vista neste quadro e não no anterior, no mesmo plano) com o CENTRO dentro do contorno
  //   DESENHADO de um cartão (a linha do alfa na altura do centro) = ERRO: lê como "sai de dentro do corpo"
  { const objs = [...PAES_C, CESTO_E.m, CESTO_H.m, PAO.m, ...MEIA.map(A => A.m), PAOZ.m, SACO14.m], cur = objs.map(o => !!o.visible && (o.material ? o.material.opacity > 0.01 : true));
    if (!_a116.ap[f]) _a116.ap[f] = { cena: _cena, cur }; const A = _a116.ap[f - 1];
    if (A && A.cena === _cena) objs.forEach((o, i) => { if (!cur[i] || A.cur[i]) return; const B = bbTela(o);
      for (const [k] of vis) { const dd = dentroContorno(k, B.cx, B.cy); if (dd > 0) { res.caixas.push(`OBJETO APARECE DENTRO do contorno de ${k} (o centro ${(dd / W * 100).toFixed(1)}% para dentro: regras 32/50)`); break; } } }); }
  // (S12 · revisão v117 r2 · 2 · regra 81) a pose em "W" (dar de ombros): os DOIS cotovelos > 40 px de cartão PARA DENTRO dos ombros e os dois antebraços abrindo
  //   > 60 px para FORA (as mãos de lado na cintura); as palmas abertas de VAZIAS/PERGUNTA (cotovelo colado, ~30 px) não são W
  for (const [k] of vis) { const A = (_pose[k] || {}).arms; if (!A) continue; const m = [-1, 1].map(sd => { const b = bracoPos(A, sd); return [-sd * (b.cot[0] - b.sh[0]), sd * (b.mao[0] - b.cot[0])]; });
    if (m.every(([i, o]) => i > 40 && o > 60)) res.caixas.push(`POSE EM W de ${k} (cotovelos ${m.map(x => x[0].toFixed(0)).join('/')} px para dentro, antebraços abertos: dar de ombros)`); }
  // (S13 · revisão v117 r3 · 2 · regra 80) a COLUNA DE LUZ nunca desce no VÃO entre duas pessoas do _foco (o eixo na tela entre a borda de uma cabeça e a da outra:
  //   não se sabe quem recebe); ela desce SOBRE alguém (o eixo dentro da largura da cabeça dele) ou fora dos dois
  if (_feixeP && _foco.length >= 2) { const X = SPx(_feixeP.P)[0], hs = _foco.filter(k => cards[k] && cards[k].m.visible).map(k => { const E = cabecaTela(k); return E ? [k, E.px[0] - E.ax, E.px[0] + E.ax] : null; }).filter(Boolean).sort((a, b) => a[1] - b[1]);
    for (let i = 0; i + 1 < hs.length; i++) if (X > hs[i][2] && X < hs[i + 1][1]) { res.caixas.push(`COLUNA DE LUZ no VÃO entre ${hs[i][0]} e ${hs[i + 1][0]} (${((X - hs[i][2]) / W * 100).toFixed(1)}% da cabeça de ${hs[i][0]}: regra 80)`); break; } }
  // (S14 · revisão v117 r3 · 2 · regras 80/61) o CESTO do humilde a ≥ 8% da largura do CONTORNO do rico (aos pés do rico lê como dele)
  if (em('16') && CESTO_E.m.visible && cards.rico.m.visible) { const B = bbTela(CESTO_E.m), R = contornoTela('rico');
    if (R) { const d = Math.max(R.x0 - B.x1, B.x0 - R.x1, R.y0 - B.y1, B.y0 - R.y1) / W; if (d < 0.08) res.caixas.push(`CESTO a ${(d * 100).toFixed(1)}% do contorno do rico (< 8% da largura: lê como do rico)`); } }
  // (S15 · revisão v117 r3 · 1 · regras 107/173/176/151) o BRAÇO EM "L": o antebraço DEITADO (|Δv| < 0,4·Δu) para FORA, a mão > 60 px de cartão além do ombro, abaixo do peito
  //   (v > 555) e SEM a palma aberta para cima (concha) nem tocando alguém, por mais de 3 quadros seguidos = lê como apontar para baixo/braço de robô
  { for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue; for (const sd of [-1, 1]) { const b = bracoPos(po.arms, sd), du = (b.mao[0] - b.cot[0]) * sd, dv = b.mao[1] - b.cot[1];
      const L = du > 0 && Math.abs(dv) < 0.4 * du && (b.mao[0] - b.sh[0]) * sd > 60 && b.mao[1] > 555 && !(po.concha === true || po.concha === (sd > 0 ? 'd' : 'e')) && !_toques.some(p => p.includes(k));
      const id = k + sd, o = _a116.L[id] || {}; if (o.f === f) { if (o.n > 3) res.caixas.push(`BRAÇO EM L de ${k} (${sd < 0 ? 'esquerdo' : 'direito'}) por ${o.n} quadros`); continue; }   /* a auditoria roda 2× no mesmo quadro: não recontar */
      const n = L ? ((o.f === f - 1 ? o.n : 0) + 1) : 0; _a116.L[id] = { f, n };
      if (n > 3) res.caixas.push(`BRAÇO EM L de ${k} (${sd < 0 ? 'esquerdo' : 'direito'}: antebraço deitado para fora, a mão ${((b.mao[0] - b.sh[0]) * sd).toFixed(0)} px além do ombro, sem palma aberta) por ${n} quadros`); } } }
  // (S9 · regra 119) as MÃOS VAZIAS: depois de 44,9 nenhuma moeda à vista no quadro, nenhuma desenhada na mão, e as palmas abertas (concha)
  if (em('16') && _vazias && _t >= _vazias.desde) { const po = _pose[_vazias.k] || {};
    if (MOEDAS3.some(m => visivel(m) && naTela(bbTela(m)))) res.caixas.push('MOEDAS ainda no quadro depois de "mãos vazias"');
    if (po.moedas) res.caixas.push('MOEDAS desenhadas na mão depois de "mãos vazias"');
    if (!po.concha) res.caixas.push('MÃOS VAZIAS sem as palmas abertas'); }
}
