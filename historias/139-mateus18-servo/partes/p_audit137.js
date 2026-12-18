// ═════════ [137] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar e um caso no LIMITE: regra 140) ═════════
//   Q1 QUIETO (de 132) · K7 a TRANCA anda só pela mão e termina nos dois suportes · L6 [rev 1] a luz da CASA baixa (o quadro escurece ≥ 12) · N2 [rev 1] a palma do "não" nunca no cinto · G2 [rev 1] nenhum glow com borda dura · A3 os amigos se AFASTAM ≥ 1/3 da
//   largura, de rostos virados um para longe do outro · C1 o COCHICHO perto do ouvido (sem encostar) · R1 NENHUMA raiva no vídeo · S1 o céu do pôr do sol MEDIDO no pixel
//   (quente, não cinza) · P4 a pele do homem e do caluniador na MESMA faixa dos outros
const TRANCA_MAO = 0.025, LUZ_CASA_MIN = 12, NAO_V_MAX = 540, GLOW_DURO = 12, AFASTA_MIN = 1 / 3, COCHICHO_MAX = 1.3, SOL_QUENTE = 40, PELE_FAIXA = 30;
const _tr137 = {}, _lc137 = {}, _nb137 = {};
const dTela137 = (A, Bp) => { const a = SPx(A), b = SPx(Bp); return Math.hypot(a[0] - b[0], a[1] - b[1]) / W; };
const lumHex = h => { const c = new THREE.Color(h); return 255 * (0.299 * c.r + 0.587 * c.g + 0.114 * c.b); };
function auditoria137(res, vis) {
  const f = Math.round(_t * 30);
  // (Q1 · de 132, pedido "silêncio") quem fica QUIETO: não fala, as mãos soltas (nenhuma acima de v 560), o rosto virado para longe (look ≥ 0,3, cabeça ≥ 3) e baixo (queixo ≥ 0,15)
  if (_quieto && cards[_quieto.k].m.visible) { const k = _quieto.k, po = _pose[k] || {}, L = _quieto.longe;
    if (_falam.includes(k) || /^fala/.test(po.e || '')) res.caixas.push(`QUIETO: ${k} fala`);
    if (po.arms && [-1, 1].some(sd => bracoPos(po.arms, sd).mao[1] < 560)) res.caixas.push(`QUIETO: ${k} com a mão erguida (os braços ficam soltos)`);
    if ((po.look || 0) * L < 0.3) res.caixas.push(`QUIETO: ${k} não desvia o olhar (look ${(po.look || 0).toFixed(2)})`);
    if ((po.cabeca || 0) * L < 3) res.caixas.push(`QUIETO: a cabeça de ${k} não vira para longe (cabeca ${(po.cabeca || 0).toFixed(1)})`);
    if ((po.queixo || 0) < 0.15) res.caixas.push(`QUIETO: ${k} sem baixar o rosto (queixo ${(po.queixo || 0).toFixed(2)} < 0,15)`); }
  // (K7 · regras 16/138 + pedido "tranca a boca como ferrolho") a TRANCA: sempre APOIADA no suporte da direita (a trave cobre o suporte); quando ela ANDA entre dois quadros
  //   do mesmo plano, a mão esquerda do sábio está na ponta dela (≤ 2,5% da largura, medido na tela); depois de "porta" (49,14) ela está TRANCADA (nos DOIS suportes)
  if (_tranca && visivel(TRANCA)) { const x = TRANCA.position.x, A = _tr137[f - 1], sup = [DX - TR_S, DX + TR_S];
    if (x - TR_L / 2 > sup[1] - 0.07 || x + TR_L / 2 < sup[1] + 0.07) res.caixas.push(`TRANCA SEM APOIO: a trave fora do suporte da direita (regra 138)`);
    if (A && A.cena === _cena && Math.abs(A.x - x) > 1e-4) { const sg = _segura.find(s => s.nome === 'tranca'), d = sg ? dTela137(maoW('sabio', -1), pontaTranca()) : 1;
      if (!sg || d > TRANCA_MAO) res.caixas.push(`TRANCA anda sem a mão do sábio (${(d * 100).toFixed(1)}% > 2,5%: regra 16)`); }
    if (_t >= 49.14 && !(x - TR_L / 2 <= sup[0] - 0.05 && x + TR_L / 2 >= sup[1] + 0.05)) res.caixas.push(`TRANCA não trancada em "porta" (a trave não cobre os dois suportes)`);
    _tr137[f] = { cena: _cena, x }; }
  // (L6 · [rev 1] "arruína casas" = a luz da CASA baixa, com o vizinho dentro: o glow da porta da rua lia túmulo e foi tirado) com a luz já no fim (k ≥ 0,999) o
  //   brilho médio do QUADRO, medido no pixel, caiu ≥ 12 do primeiro quadro do plano (k = 0): a luz baixando tem de se ver
  if (_luzCasa && !_semBrilho) { if (_luzCasa.k <= 0.001 && _lc137[_cena] === undefined) _lc137[_cena] = lumQuadro137();
    if (_luzCasa.k >= 0.999 && _lc137[_cena] !== undefined) { const d = _lc137[_cena] - lumQuadro137(); res.luzCasa = +d.toFixed(1);
      if (d < LUZ_CASA_MIN) res.caixas.push(`LUZ DA CASA não baixa: o quadro escureceu só ${d.toFixed(1)} (< ${LUZ_CASA_MIN})`); } }
  // (N2 · [rev 1] regras 3/197: a palma do "não" à frente do PEITO) uma PALMA aberta (palmas, palmasK > 0,5) com o punho abaixo de v 540 (o cinto) por mais de 6 quadros
  //   (0,2 s): o revisor achou a mão parada no cinto com o cotovelo para fora no 12 e no 13
  for (const [k] of vis) { const po = _pose[k]; let baixa = false;
    if (po && po.arms && po.palmas && (po.palmasK ?? 1) > 0.5) for (const sd of [-1, 1]) { if (!(po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd'))) continue; if (bracoPos(po.arms, sd).mao[1] > NAO_V_MAX) baixa = true; }
    // [139 rev · regra 140] UMA conta por QUADRO: a AUDIT roda mais de uma vez no mesmo t (o passo padrão chama 2×) e antes contava em dobro; o mesmo quadro não soma de novo,
    //   e um quadro que pula (não seguido) recomeça a conta
    const z = _nb137[k] || { f: -9, n: 0 }; const n = !baixa ? 0 : z.f === f ? z.n : z.f === f - 1 ? z.n + 1 : 1; _nb137[k] = { f, n };
    if (n > 6) res.caixas.push(`PALMA DO NÃO no CINTO: ${k} com a palma aberta e o punho abaixo de v ${NAO_V_MAX} por ${n} quadros (> 6: regras 3/197)`); }
  // (G2 · [rev 1] regra 140 em TODO glow, não só no chão: o revisor achou a borda de cima do glow da porta saltando 41 → 211 em 1 px) para cada peça de glow à vista, a
  //   luz que ELA soma (o quadro com e sem ela, sem os cartões) não pode saltar ≥ GLOW_DURO em 2 px numa linha (3 linhas vizinhas): o alfa tem de ir a 0 em todas as bordas
  //   do quad e nenhuma parede pode cortar a peça
  if (!_semBrilho) { const g = bordaGlow137(); if (g) { res.glowBorda = g.v; if (g.v >= GLOW_DURO) res.caixas.push(`GLOW COM BORDA DURA: a peça '${g.tipo}' salta ${g.v.toFixed(1)} de luminância em 2 px numa linha (≥ ${GLOW_DURO}: regra 140)`); } }
  // (A3 · regras 38/104 + pedido "dois amigos que se afastam") no fim do afastamento (_afasta com dx no máximo) a distância NA TELA entre os dois cresceu ≥ 1/3 da largura
  //   (câmera fixa: regra 149) e cada um olha PARA LONGE do outro (look com o sinal oposto ao lado do outro, |look| ≥ 0,3)
  if (_afasta) { const [a, b] = _afasta.ks, xa = SPx(cards[a].m.position)[0], xb = SPx(cards[b].m.position)[0];
    if (_afasta.dx >= AMIGOS_D - 1e-6) { const a0 = SPx(V3(...[AMIGOS0[a][0], 0, AMIGOS0[a][1]]))[0], b0 = SPx(V3(AMIGOS0[b][0], 0, AMIGOS0[b][1]))[0], g = (Math.abs(xa - xb) - Math.abs(a0 - b0)) / W; res.afasta = +g.toFixed(3);
      if (g < AFASTA_MIN) res.caixas.push(`AFASTAR: os amigos se afastam só ${(g * 100).toFixed(1)}% da largura (< 33%: regra 38)`); }
    if (_t > AFASTA_T[0] + 0.15) for (const [k, o] of [[a, b], [b, a]]) { const lado = Math.sign(SPx(cards[o].m.position)[0] - SPx(cards[k].m.position)[0]), lk = (_pose[k] || {}).look || 0;
      if (lk * lado > -0.3) res.caixas.push(`AFASTAR: ${k} não vira o rosto para longe de ${o} (look ${lk.toFixed(2)})`); } }
  // (C1 · pedido "cochicho ao ouvido") o caluniador olha PARA o vizinho e os dois rostos ficam, NA TELA, a no máximo 1,3 × a soma dos raios das duas cabeças desenhadas
  //   (as cabeças quase juntas: um cochicho; o vão ≥ 1% entre os contornos já é a regra 195 herdada)
  if (_cochicho && cards[_cochicho.de].m.visible && cards[_cochicho.para].m.visible) { const { de, para } = _cochicho, qa = SPx(rostoCartao(de)), qb = SPx(rostoCartao(para)), lk = (_pose[de] || {}).look || 0, raio = k => { const a = SPx(rostoCartao(k)), b = SPx(rostoCartao(k, 150, 0)); return Math.hypot(a[0] - b[0], a[1] - b[1]); };
    const d = Math.hypot(qa[0] - qb[0], qa[1] - qb[1]) / (raio(de) + raio(para)); res.cochicho = +d.toFixed(3);
    if (d > COCHICHO_MAX) res.caixas.push(`COCHICHO longe: os rostos a ${d.toFixed(2)} × a soma dos raios das cabeças (> ${COCHICHO_MAX})`);
    if (lk * Math.sign(qb[0] - qa[0]) < 0.3) res.caixas.push(`COCHICHO: ${de} não olha para ${para} (look ${lk.toFixed(2)})`); }
  // (R1 · pedido "rosto fechado SEM raiva", "aflitos, sem raiva extrema") nenhum rosto da família da RAIVA em todo o vídeo
  for (const [k] of vis) { const e = (_pose[k] || {}).e; if (e && FAMILIA(e) === 'raiva') res.caixas.push(`RAIVA no rosto de ${k} ('${e}': o pedido é rosto fechado/aflito, nunca raiva)`); }
  // (S1 · regras 23/33/136 + "lembrar do fim" = pôr do sol) no plano do pôr do sol (_sol), a faixa de céu ACIMA da cabeça (do topo até 5% acima dela), medida NO PIXEL:
  //   quente (R − B ≥ 40) e com cor (max − min ≥ 25) — o céu declarado tem de se ver
  if (_sol && !_semBrilho) { const m = ceuSol137(_sol.ks[0]); res.sol = m; if (!m) res.caixas.push('PÔR DO SOL: nenhum pixel de céu acima da cabeça (regra 136)');
    else { if (m.rb < SOL_QUENTE) res.caixas.push(`PÔR DO SOL sem cor quente: R − B ${m.rb} (< ${SOL_QUENTE})`); if (m.mm < 25) res.caixas.push(`PÔR DO SOL CINZA: max − min ${m.mm} (< 25: regra 23)`); } }
  // (K8 · K5 de 133 estendida: "adereço fatiado pela borda vira outra coisa") a PORTA com a TRANCA da casa do sábio fica INTEIRA no quadro ou FORA dele (folha, batente,
  //   suportes e trave juntos): a caixa na tela não atravessa nenhuma borda
  if (visivel(PORTA_C)) { const c = caixaTela([PORTA_C, TRANCA]); if (c && !c.atras) { const dentro = c.x1 > -1 && c.x0 < 1 && c.y1 > -1 && c.y0 < 1, inteira = c.x0 >= -1 && c.x1 <= 1 && c.y0 >= -1 && c.y1 <= 1;
    if (dentro && !inteira) res.caixas.push(`PORTA FATIADA: a porta com a tranca cortada pela borda (x ${c.x0.toFixed(2)}..${c.x1.toFixed(2)}, y ${c.y0.toFixed(2)}..${c.y1.toFixed(2)}): inteira ou fora`); } }
  // (P4 · pedido "nunca marque o personagem negativo pela cor da pele") a pele do HOMEM e do CALUNIADOR fica a ≤ 30 de luminância da MÉDIA da pele dos outros da história
  { const outros = ['sabio', 'vizinho'].map(k => lumHex(ELENCO[k].pele)), med = outros.reduce((a, b) => a + b, 0) / outros.length;
    for (const k of ['homem', 'falador']) { const d = lumHex(ELENCO[k].pele) - med; if (Math.abs(d) > PELE_FAIXA) res.caixas.push(`PELE de ${k} fora da faixa (${d.toFixed(1)} de luminância da média dos outros: > ${PELE_FAIXA})`); } }
}
// L6: o brilho médio do quadro (1 pixel a cada 8 × 8)
function lumQuadro137() { R.render(scene, cam); const gl = R.getContext(), b = new Uint8Array(4 * W * H); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, b); let s = 0, n = 0;
  for (let y = 0; y < H; y += 8) for (let x = 0; x < W; x += 8) { const i = 4 * (y * W + x); s += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; n++; } return s / n; }
// G2: para cada peça de glow à vista, a luz que ela soma na caixa dela na tela (com − sem ela, os cartões escondidos) e o maior salto em 2 px que se repete em 3 linhas vizinhas
function bordaGlow137() { const ps = Object.entries(POOLS).flatMap(([tp, l]) => l.filter(m => m.visible && m.material.opacity > 0.01).map(m => [tp, m])); if (!ps.length) return null;
  const cv = Object.values(cards).filter(c => c.m.visible); cv.forEach(c => c.m.visible = false); const gl = R.getContext(); let best = null;
  for (const [tp, m] of ps) { m.updateMatrixWorld(true); const q = [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].map(([a, b]) => SPx(m.localToWorld(V3(a, b, 0)))); if (q.some(p => p[2] >= 1)) continue;
    const x0 = Math.max(0, Math.floor(Math.min(...q.map(p => p[0]))) - 3), x1 = Math.min(W, Math.ceil(Math.max(...q.map(p => p[0]))) + 3), y0 = Math.max(0, Math.floor(Math.min(...q.map(p => p[1]))) - 3), y1 = Math.min(H, Math.ceil(Math.max(...q.map(p => p[1]))) + 3);
    const w = x1 - x0, h = y1 - y0; if (w < 6 || h < 6) continue; const A = new Uint8Array(4 * w * h), B = new Uint8Array(4 * w * h);
    R.render(scene, cam); gl.readPixels(x0, H - y1, w, h, gl.RGBA, gl.UNSIGNED_BYTE, A); m.visible = false; R.render(scene, cam); gl.readPixels(x0, H - y1, w, h, gl.RGBA, gl.UNSIGNED_BYTE, B); m.visible = true;
    const D = new Float32Array(w * h); for (let i = 0; i < w * h; i++) D[i] = 0.299 * (A[4 * i] - B[4 * i]) + 0.587 * (A[4 * i + 1] - B[4 * i + 1]) + 0.114 * (A[4 * i + 2] - B[4 * i + 2]);
    let v = 0; for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 2; x++) { const gx = r => Math.abs(D[r * w + x + 2] - D[r * w + x]); v = Math.max(v, Math.min(gx(y - 1), gx(y), gx(y + 1))); }
    for (let y = 1; y < h - 2; y++) for (let x = 1; x < w - 1; x++) { const gy = c => Math.abs(D[(y + 2) * w + c] - D[y * w + c]); v = Math.max(v, Math.min(gy(x - 1), gy(x), gy(x + 1))); }
    if (!best || v > best.v) best = { v: +v.toFixed(1), tipo: tp }; }
  cv.forEach(c => c.m.visible = true); R.render(scene, cam); return best; }
// S1: a média RGB do céu acima da cabeça (colunas a 10%–90% da largura, do topo até 5% acima do topo da cabeça), só os pixels sem gente na frente
function ceuSol137(k) { const qt = SPx(topoCartao(k)), y1 = Math.max(0, Math.min(H, qt[1] - 0.05 * H)); if (y1 < 20) return null;
  R.render(scene, cam); const gl = R.getContext(), px = new Uint8Array(4); let r = 0, g = 0, b = 0, n = 0;
  for (let y = 10; y < y1; y += 24) for (let x = W * 0.1; x < W * 0.9; x += 36) { gl.readPixels(Math.round(x), Math.round(H - y), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); r += px[0]; g += px[1]; b += px[2]; n++; }
  if (!n) return null; r /= n; g /= n; b /= n; return { rb: Math.round(r - b), mm: Math.round(Math.max(r, g, b) - Math.min(r, g, b)), lum: Math.round(0.299 * r + 0.587 * g + 0.114 * b) }; }
