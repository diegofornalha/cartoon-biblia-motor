// ——— [122] regras próprias desta história (Isaías 22,19-23), cada uma com o seu caso NO LIMITE em p_teste.js (regra 140) ———
// o GANHO de luminância da luz do Senhor no quadro já desenhado (a ideia do 117): desenha de novo SEM as peças 'p', compara em blocos de 24 px e desenha de novo COM elas
//   (a AUDIT que vem depois lê o quadro normal). Devolve o maior ganho de um bloco (0–255)
function deltaLuz() { const vis = POOLS.p.filter(m => m.visible); if (!vis.length) return 0; const gl = R.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, B = 24;
  const ler = () => { const b = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, b); const nx = Math.floor(w / B), ny = Math.floor(h / B), o = new Float32Array(nx * ny);
    for (let by = 0; by < ny; by++) for (let bx = 0; bx < nx; bx++) { let sm = 0; for (let y = by * B; y < by * B + B; y += 4) for (let x = bx * B; x < bx * B + B; x += 4) { const i = 4 * (y * w + x); sm += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; } o[by * nx + bx] = sm / ((B / 4) * (B / 4)); } return o; };
  R.render(scene, cam); const com = ler(); vis.forEach(m => m.visible = false); R.render(scene, cam); const sem = ler(); vis.forEach(m => m.visible = true); R.render(scene, cam);
  let g = 0; for (let i = 0; i < com.length; i++) g = Math.max(g, com[i] - sem[i]); return g; }
// a CHAVE desenhada: pontos do eixo (o anel embaixo, a haste, o palhetão em cima) no mundo, com o raio de cada um
const chavePontos = () => { CHAVE_G.updateMatrixWorld(true); return [[0, 0.002, 0.03], [0, 0.07, 0.09], [0, 0.28, 0.025], [0, CHAVE_L * 0.55 + 0.18, 0.025], [0.06, CHAVE_L + 0.06, 0.06], [0, CHAVE_L + 0.13, 0.025]].map(([x, y, r]) => ({ P: CHAVE_G.localToWorld(V3(x, y, 0)), r })); };
const _estacaVista = {};
function auditoria122(res, vis) {
  const vk = vis.map(([k]) => k);
  // (L1 · pedido "o Senhor só como LUZ" + revisores "luz fraca/da cor do fundo" · regras 42/188: mede o PIXEL) enquanto o Senhor FALA (_luzFala) a presença dele SE VÊ:
  //   o quadro é desenhado de novo SEM as peças de luz do pool 'p' e, em blocos de 24 × 24 px, o maior ganho de luminância sobre o fundo (cortina, porta, muro) é ≥ 40
  if (_luzFala) { const g = deltaLuz(); res.luzDelta = Math.round(g);
    if (g < 40) res.caixas.push(`LUZ DO SENHOR que não se vê enquanto ele fala (ganho máximo ${g.toFixed(1)} de luminância sobre o fundo < 40, regra 42)`); }
  // (L2 · regras 28/198) o FEIXE sem dono (pousado no chão) nunca passa ATRÁS DA CABEÇA de ninguém: na tela, o vão entre a coluna (o raio real da peça mais larga, 0,8 do glow)
  //   e o contorno da cabeça desenhada ≥ 1% da largura (senão vira auréola). O feixe DE ALGUÉM (feixeDesce: atrás do cartão dele) é a luz SOBRE ele, de propósito
  if (_feixe && !_feixe.k && _feixe.ms.length) { const F = _feixe, Rt = camR();
    for (const k of vk) { const T = topoCartao(k), Fc = rostoCartao(k), qf = SPx(Fc), r = Math.abs(SPx(poseCartao(k, 476, 300))[0] - qf[0]);
      if (F.ponta > T.y + 0.3) continue;
      let rr = 0; for (const m of F.ms) { const hh = 0.5 * m.scale.y, d = (Fc.y - m.position.y) / hh; if (Math.abs(d) < 1) rr = Math.max(rr, 0.8 * 0.5 * m.scale.x * Math.sqrt(1 - d * d)); }
      if (rr <= 0.02) continue; const A = V3(F.P.x, Fc.y, F.P.z), qa = SPx(A), Rpx = Math.abs(SPx(A.clone().addScaledVector(Rt, rr))[0] - qa[0]);
      if (cam.position.distanceTo(A) < cam.position.distanceTo(Fc)) continue;
      const vao = Math.abs(qa[0] - qf[0]) - Rpx - r; if (vao < 0.01 * W) { res.caixas.push(`FEIXE atrás da cabeça de ${k} (vão ${(vao / W * 100).toFixed(1)}% < 1%: vira auréola)`); break; } } }
  // (K1 · regras 16/102/188) a CHAVE NA MÃO: enquanto alguém a segura (_chaveDe), a mão DIREITA DESENHADA dele (os braços do cartão neste quadro) a ≤ 2,5% da largura
  //   do ponto onde a chave é pega (o colar, CHAVE_G.position): mão longe = a chave flutua
  if (_chaveDe && CHAVE_G.visible && cards[_chaveDe].m.visible && _pose[_chaveDe] && _pose[_chaveDe].arms) { const k = _chaveDe, [u, v] = bracoPos(_pose[k].arms, 1).mao, h = SPx(poseCartao(k, u, v)), g = SPx(CHAVE_G.position), d = Math.hypot(h[0] - g[0], h[1] - g[1]) / W;
    if (d > 0.025) res.caixas.push(`CHAVE SOLTA: a mão desenhada de ${k} a ${(d * 100).toFixed(1)}% da pega da chave (> 2,5%: flutua)`); }
  // (K2 · regra 132) a CHAVE nunca encosta na CABEÇA de ninguém (rosto, orelha, barba, turbante): cada ponto do eixo dela a ≥ 1,5% da largura do contorno DESENHADO da
  //   cabeça (a elipse de foraCabeca), descontado o raio do ponto na tela
  if (CHAVE_G.visible) { const ps = chavePontos(); let pior = null;
    for (const k of vk) for (const c of ps) { const q = SPx(c.P), rp = c.r * fPx() / cam.position.distanceTo(c.P), d = foraCabeca(k, q[0], q[1]) - rp; if (!pior || d < pior.d) pior = { k, d }; }
    if (pior && pior.d < 0.015 * W) res.caixas.push(`CHAVE encostada na CABEÇA de ${pior.k} (${(pior.d / W * 100).toFixed(1)}% < 1,5% do contorno: regra 132)`); }
  // (P1 · pedido "o que ele abrir ninguém fecha" · regras 16/188 · revisão 1) a PORTA só se move com a CHAVE NA FECHADURA: enquanto a folha gira (_portaG.movendo), a chave
  //   está à vista e a PONTA dela a ≤ 3% da largura da placa da fechadura, medida na tela (a mão na chave é o K1)
  if (_portaG && _portaG.movendo) { const ok = CHAVE_G.visible && _chaveDe === _portaG.k, a = SPx(FECHADURA), b = ok ? SPx(pontaChave()) : [1e9, 1e9], d = Math.hypot(a[0] - b[0], a[1] - b[1]) / W;
    if (d > 0.03) res.caixas.push(`PORTA SE MOVE SEM A CHAVE NA FECHADURA: a ponta da chave a ${ok ? (d * 100).toFixed(1) + '%' : '∞'} da placa (> 3%)`); }
  // (P2 · pedido "ninguém fecha / ninguém abre") NINGUÉM mais encosta na porta: nenhuma mão desenhada de outro cartão à vista a < 6% da argola de qualquer folha
  if (_portaG) for (const k of vk) { if (k === _portaG.k || !_pose[k] || !_pose[k].arms) continue;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(_pose[k].arms, sd).mao, h = SPx(poseCartao(k, u, v)); for (const l of [-1, 1]) { const a = SPx(argola(l)), d = Math.hypot(h[0] - a[0], h[1] - a[1]) / W;
      if (d < 0.06) res.caixas.push(`OUTRO NA PORTA: a mão de ${k} a ${(d * 100).toFixed(1)}% da argola (< 6%: "ninguém fecha")`); } } }
  // (E1 · regra 50) a ESTACA só ENTRA depois que as FAÍSCAS da luz CHEGAM a ela no mesmo plano: a faísca desenhada mais perto da cabeça da estaca a ≤ 3% da largura
  //   em algum quadro ANTES do primeiro em que ela desce (medido na tela)
  if (_cena.startsWith('14')) { const id = _cena, S = _estacaVista[id] || (_estacaVista[id] = { chegou: false }), qb = SPx(estacaTopo());
    for (const m of _faiscas) if (m.visible) { const q = SPx(m.position); if (Math.hypot(q[0] - qb[0], q[1] - qb[1]) / W <= 0.03) S.chegou = true; }
    const sal = ESTACA.position.y - (ESTACA_B + ESTACA_FORA - ESTACA_L);   // quanto ela ainda está para fora do lugar (0 = cravada, ESTACA_SOBE = no começo)
    if (sal < ESTACA_SOBE - 0.01 && !S.chegou) res.caixas.push(`ESTACA ENTRA sem a luz chegar (nenhuma faísca a ≤ 3% da cabeça dela antes: regra 50)`);
  // (E2 · pedido "fixarei como estaca") a estaca de fato ENTRA: depois de 41,3 s ela está CRAVADA (no máximo 2 cm para fora do lugar), medida na peça desenhada
    if (_t >= 41.3 && sal > 0.02) res.caixas.push(`ESTACA NÃO ENTROU: ${(sal * 100).toFixed(1)} cm para fora depois de "fixar" (> 2 cm)`); }
  // (S1 · pedido "Sobna não é humilhado") Sobna sem choro, angústia, raiva, choque ou desprezo: triste e cabisbaixo, só isso
  if (cards.sobna.m.visible) { const e = (_pose.sobna || {}).e; if (['chora', 'falaChora', 'angustia', 'falaAngustia', 'medo', 'falaMedo'].includes(e) || ['raiva', 'choque', 'trama'].includes(FAMILIA(e))) res.caixas.push(`SOBNA HUMILHADO/EXALTADO: cara '${e}' (só triste/cabisbaixo)`); }
  // (S2 · pedido "sem agressão") ninguém ENCOSTA em Sobna: nenhuma mão desenhada de outro cartão sobre o desenho do cartão dele (alfa > 40 no ponto da mão)
  if (cards.sobna.m.visible) for (const k of vk) { if (k === 'sobna' || !_pose[k] || !_pose[k].arms) continue;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(_pose[k].arms, sd).mao, Pw = poseCartao(k, u, v); if (cam.position.distanceTo(Pw) > cam.position.distanceTo(cards.sobna.m.position) + 0.6) continue; const [us, vs] = uvVis('sobna', Pw), q = SPx(Pw), qs = SPx(poseCartao('sobna', us, vs));
      if (Math.hypot(q[0] - qs[0], q[1] - qs[1]) < 0.01 * W && alfaCartao('sobna', us, vs) > 40) { res.caixas.push(`MÃO de ${k} ENCOSTA em SOBNA (agressão/humilhação)`); break; } } }
  // (T1 · tom) Eliacim nunca bravo nem com desprezo
  if (cards.eliacim.m.visible && ['raiva', 'trama'].includes(FAMILIA((_pose.eliacim || {}).e))) res.caixas.push(`ELIACIM com cara de ${FAMILIA(_pose.eliacim.e)} ('${_pose.eliacim.e}')`);
  // (M1 · pedido "a túnica e a faixa do Sobna passam para Eliacim") o MANTO do cargo tem UM dono por vez: depois de pousado (12,75 s) Sobna nunca mais o veste;
  //   antes de 22,75 s Eliacim não o veste
  if (_mantoDe === 'sobna' && !_mantoMao && _t >= 12.75) res.caixas.push('MANTO de volta em SOBNA depois de entregue');
  if (_mantoDe === 'eliacim' && !_mantoMao && _t < 22.75) res.caixas.push('MANTO vestido em ELIACIM antes de ser vestido');
  // ——— [122 · revisão 1] ———
  // (B1 · revisão 1 "terceiro braço") BRAÇO QUE NASCE DO PEITO: o cotovelo desenhado > 30 px para DENTRO do próprio ombro e a mão > 40 px para FORA do cotovelo
  //   (o braço parece sair do meio do peito) por mais de 3 quadros = ERRO
  // (T3 · regra 188, revisão 1 "garçom") BRAÇO EM T LARGO: o cotovelo quase na altura do ombro (v < 490) e > 60 px para FORA dele, com a mão abaixo do cotovelo
  //   (antebraço caído), por mais de 3 quadros = ERRO (o T2 da base só pegava v < 470)
  { const q = {}; for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
      for (const sd of [-1, 1]) { if (sd > 0 && po.maoQueixo) continue; const b = bracoPos(po.arms, sd), dentro = -sd * (b.cot[0] - b.sh[0]), fora = sd * (b.mao[0] - b.cot[0]);
        if (dentro > 30 && fora > 40) q['B ' + k + sd] = `BRAÇO NASCE DO PEITO: ${k} ${sd < 0 ? 'esquerdo' : 'direito'} (cotovelo ${dentro.toFixed(0)} px para dentro do ombro, a mão ${fora.toFixed(0)} px para fora)`;
        if (b.cot[1] < 490 && sd * (b.cot[0] - b.sh[0]) > 60 && b.mao[1] > b.cot[1] + 15) q['T ' + k + sd] = `BRAÇO EM T (cotovelo v ${b.cot[1].toFixed(0)}, ${(sd * (b.cot[0] - b.sh[0])).toFixed(0)} px para fora do ombro, antebraço caído): ${k}${sd}`; } }
    const a = _bt122; if (a && Math.abs(_t - a.t) <= 0.001) res.caixas.push(...a.err);
    else { const n = {}, err = []; for (const kk of Object.keys(q)) { n[kk] = (a && a.cena === _cena && _t - a.t < 0.04 && a.n[kk] ? a.n[kk] : 0) + 1; if (n[kk] > 3) err.push(q[kk] + ` (${n[kk]} quadros)`); }
      res.caixas.push(...err); _bt122 = { t: _t, cena: _cena, n, err }; } }
  // (F1 · regra 80, revisão 1) a COLUNA de luz nunca fica SOBRE (nem atrás da cabeça de) quem NÃO é o dono dela: na tela, o vão horizontal entre a coluna (o raio real da peça
  //   mais larga, 0,8 do glow, na altura da cabeça) e o contorno da cabeça de qualquer outro cartão à vista ≥ 1% da largura. O feixe DE ALGUÉM fica centrado nele
  //   (o eixo dentro do contorno da cabeça do dono)
  if (_feixe && _feixe.ms.length) for (const k of vk) { const g = vaoFeixe(k);
    if (k === _feixe.k) { if (g.eixo > g.r) res.caixas.push(`FEIXE de ${k} fora dele (o eixo a ${((g.eixo - g.r) / W * 100).toFixed(1)}% além do contorno da cabeça)`); }
    else if (g.vao < 0.01 * W) res.caixas.push(`FEIXE sobre ${k}, que não é o dono dele (vão ${(g.vao / W * 100).toFixed(1)}% < 1%: regra 80)`); }
  // (M2 · regra 183, revisão 1) a MÃO NO PEITO de TODOS os que fazem o gesto (_peito122): a mão esquerda no peito (u 235–365, v 440–540), a ≥ 2/3 da distância do cinto
  //   (v 610) ao queixo real da pose, deitada (sem palma vertical) e nunca na gola (v ≥ 470)
  if (_peito122 && _t >= _peito122.desde) for (const k of _peito122.ks) { const po = _pose[k]; if (!po || !cards[k].m.visible) continue; const [u, v] = bracoPos(po.arms, -1).mao;
    const queixo = 430 + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0), fr = (610 - v) / (610 - queixo);
    if (u < 235 || u > 365 || v < 440 || v > 540) res.caixas.push(`MÃO NO PEITO de ${k} fora do peito (u ${u.toFixed(0)}, v ${v.toFixed(0)})`);
    if (fr < 2 / 3) res.caixas.push(`MÃO NO PEITO de ${k} baixa: ${fr.toFixed(2)} da distância do cinto ao queixo (< 2/3)`);
    if (v < 470) res.caixas.push(`MÃO NO PEITO de ${k} na GOLA (v ${v.toFixed(0)} < 470)`);
    if (po.palmas) res.caixas.push(`MÃO NO PEITO de ${k} com a palma VERTICAL (regra 183)`); }
  // ——— [122 · revisão 2] ———
  // (K3 · revisão 2 "a chave sai pela borda", regras 65/156/188) o OBJETO SEGURADO (a chave na mão de alguém, _chaveDe) MEDIDO NO DESENHO: cada vértice das peças
  //   dela projetado na tela; ou a chave está inteira FORA do quadro, ou a ≥ 5% da largura de TODAS as bordas (a caixa do cartão não conta: a chave passa dela)
  if (_chaveDe) { const m = chaveBorda(); if (m !== null && m < 0.05) res.caixas.push(`CHAVE NA MÃO de ${_chaveDe} a ${(m * 100).toFixed(1)}% da borda, medida no desenho (< 5%: regras 65/156)`); }
  // (A1 · revisão 2 "a estaca flutua", regra 138) OBJETO SEM APOIO: a ESTACA à vista tem a PONTA dentro da pedra (abaixo do topo do bloco); a ponta acima dele = no ar
  if (ESTACA.visible) { const alt = ESTACA.position.y - ESTACA_B; if (alt > 0) res.caixas.push(`OBJETO SEM APOIO: a ponta da estaca ${(alt * 100).toFixed(1)} cm acima da pedra (flutua: regra 138)`); }
  // (F2 · revisão 2 "fileira de faíscas", regras 35/107) as FAÍSCAS à vista (≥ 5) ESPALHADAS, nunca em FILA: cada uma comparada com a reta das duas vizinhas (na ordem
  //   em que saem); a mediana desse desvio na tela ≥ 1,5% da largura
  { const d = desvioFaiscas(); if (d !== null && d < 0.015) res.caixas.push(`FAÍSCAS EM FILA (desvio mediano ${(d * 100).toFixed(1)}% < 1,5% da largura: lê como colar/chaminé, regra 35)`); }
  // (C1 · revisão 2 "fatia do bloco / pedaço do trono", regras 68/181) o TRONO (com o estrado) e o BLOCO da estaca: ou inteiros dentro do quadro ou inteiros fora
  for (const [nome, objs] of [['o trono', [TRONO_G]], ['o bloco da estaca', [ESTACA_W, ESTACA]]]) { const c = cenaTela(objs); if (!c) continue;
    if (c.x1 > 0 && c.x0 < W && c.y1 > 0 && c.y0 < H && (c.x0 < 0 || c.x1 > W || c.y0 < 0 || c.y1 > H)) res.caixas.push(`CENÁRIO FATIADO pela borda: ${nome} (de ${(c.x0 / W * 100).toFixed(1)}% a ${(c.x1 / W * 100).toFixed(1)}% da largura: regra 68)`); }
}
// [122 · revisão 2] os VÉRTICES desenhados de um conjunto de objetos na tela (px): a caixa deles, ou null se nada está à vista ou algo está atrás da câmera
function cenaTela(objs) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, n = 0, atras = false;
  for (const O of objs) { if (!visivel(O)) continue; O.updateMatrixWorld(true); O.traverse(m => { if (!m.isMesh || !m.visible || !m.geometry.attributes.position) return; const p = m.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) { const q = SPx(V3(p.getX(i), p.getY(i), p.getZ(i)).applyMatrix4(m.matrixWorld)); if (q[2] >= 1) atras = true; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); n++; } }); }
  return n && !atras ? { x0, x1, y0, y1 } : null; }
// a menor distância da CHAVE desenhada às bordas (fração da largura); null = a chave fora do quadro inteira (ou escondida)
function chaveBorda() { if (!CHAVE_G.visible) return null; const c = cenaTela([CHAVE_G]); if (!c || c.x1 < 0 || c.x0 > W || c.y1 < 0 || c.y0 > H) return null; return Math.min(c.x0, W - c.x1, c.y0, H - c.y1) / W; }
// o desvio MEDIANO das faíscas à vista em relação à reta das vizinhas (fração da largura); null = menos de 5 à vista
function desvioFaiscas() { const q = _faiscas.filter(m => m.visible).map(m => SPx(m.position)); if (q.length < 5) return null; const ds = [];
  for (let i = 1; i < q.length - 1; i++) { const [a, b, p] = [q[i - 1], q[i + 1], q[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; ds.push(Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / L); }
  ds.sort((x, y) => x - y); return ds[Math.floor(ds.length / 2)] / W; }
let _bt122 = null;
// o vão (px) entre a coluna do _feixe e o contorno da cabeça de k, na altura do rosto dele; eixo = a distância do eixo ao centro do rosto, r = o meio-contorno da cabeça
function vaoFeixe(k) { const F = _feixe, Rt = camR(), Fc = rostoCartao(k), qf = SPx(Fc), r = Math.abs(SPx(poseCartao(k, 476, 300))[0] - qf[0]), A = V3(F.P.x, Fc.y, F.P.z), qa = SPx(A);
  let rr = 0; for (const m of F.ms) if (m.userData.feixe === 'largo') rr = Math.max(rr, 0.8 * 0.5 * m.scale.x);
  const Rpx = Math.abs(SPx(A.clone().addScaledVector(Rt, rr))[0] - qa[0]), eixo = Math.abs(qa[0] - qf[0]); return { vao: eixo - Rpx - r, eixo, r }; }
