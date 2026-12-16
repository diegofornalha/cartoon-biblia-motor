// ═════════ [111] AUDIT própria (cada regra com um caso em testeQuebra que PRECISA falhar: ?teste=…; lista em historias/114-mateus14-22-33/partes/testes.sh) ═════════
//   V1/V1b, V8b (W13p · regra 199), V9 e V10 vêm de 110 (iguais); GR (grupo com _alt, sem isenção 'geral' no plano do verbo), CO (o contorno INTEIRO dos objetos
//   atrás das cabeças, até a ponta da orelha) e os da história (sobre a água, afundar, o punho, o fantasma, o vento que para) são novos
// [revisão v104 · regra 199, de 103] os pixels (na tela) do cabelo, da barba, do véu e do turbante do cartão k: a cor EXATA da peça (± 10 por canal; o contorno de tinta fica de fora)
function pixelsCabelo(k) { const c = cards[k], D = ELENCO[k], q = c.q, cores = [D.cabelo, D.barba, D.capuz, D.turbante].filter(Boolean).map(h => { const x = new THREE.Color(h).getHex(); return [x >> 16 & 255, x >> 8 & 255, x & 255]; });
  if (!cores.length) return []; const u0 = 20, u1 = 580, v0 = 40, v1 = 700, x0 = Math.floor((u0 + 100) * q), y0 = Math.floor(v0 * q), w = Math.ceil((u1 - u0) * q), h = Math.ceil((v1 - v0) * q), img = c.g.getImageData(x0, y0, w, h).data, out = [];
  for (let v = v0; v < v1; v += 4) for (let u = u0; u < u1; u += 4) { const px = Math.min(w - 1, Math.round((u + 100) * q) - x0), py = Math.min(h - 1, Math.round(v * q) - y0), i = (py * w + px) * 4; if (img[i + 3] < 200) continue;
    if (!cores.some(([r, g, b]) => Math.abs(img[i] - r) <= 10 && Math.abs(img[i + 1] - g) <= 10 && Math.abs(img[i + 2] - b) <= 10)) continue;
    const P = doCartao(k, u, v), s = proj(P.x, P.y, P.z); if (s[2] < 1) out.push([(s[0] + 1) / 2 * W, (1 - s[1]) / 2 * H]); }
  return out; }
const _ajH = {}, _afH = {}, _geralE = {}, _geralP = {}, _levH = {}, _ppN = {}, _ppF = {}, _qdN = {}, _qdF = {};   // por QUADRO (round(t·30)): o aj de quem ajoelha e o y de quem afunda (a AUDIT roda auditoria() 2× no mesmo t: compara com o quadro f − 1)
// o plano de t (índice em CORTES) e se há instante de AÇÃO (o verbo) dentro dele
const planoDe = t => { let i = 0; while (i + 1 < CORTES.length && CORTES[i + 1] <= t) i++; return [CORTES[i], i + 1 < CORTES.length ? CORTES[i + 1] : DUR]; };
const planoVerbo = t => { const [a, b] = planoDe(t); return ACOES.some(x => x >= a && x < b); };
// [rev 2] o momento-TÍTULO ("verdadeiramente tu és… o Filho de Deus": de "verdadeiramente", 63,90, ao fim) e as declarações que cada plano PRECISA ter
const TITULO_T = 60.12;   // [v115] "verdadeiramente" (60,12)
const DECL_REQ = { '01b': ['_cestoPao'], '04c': ['_partida'], '20': ['_pegaPunho', '_levanta'], '21': ['_ouve'], '25': ['_ajoelha'], '25b': ['_ajoelha'], '26': ['_ajoelha'] };
// o casco convexo (pixels da tela) de todos os vértices dos meshes VISÍVEIS de um objeto; null se algum vértice está atrás da câmera
function cascoTela(G) { const pts = [], V = V3(); let atras = false; G.updateMatrixWorld(true);
  G.traverse(m => { if (atras || !m.isMesh || !visivel(m) || !m.geometry) return; const pa = m.geometry.attributes.position, st = Math.max(1, Math.floor(pa.count / 400));
    for (let i = 0; i < pa.count; i += st) { V.fromBufferAttribute(pa, i).applyMatrix4(m.matrixWorld); const q = proj(V.x, V.y, V.z); if (q[2] >= 1) { atras = true; return; } pts.push([(q[0] + 1) * W / 2, (1 - q[1]) * H / 2]); } });
  if (atras || pts.length < 3) return null;
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of [...pts].reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); }
const dSeg = (p, a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1], L2 = vx * vx + vy * vy || 1, k = Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / L2)); return Math.hypot(p[0] - a[0] - k * vx, p[1] - a[1] - k * vy); };
// a cabeça desenhada na tela: centro (rosto) e raio até a PONTA DA ORELHA (u 476) ou o topo do cabelo (v 135), o maior (regra 109 · revisão v111 de 110)
function cabecaR(k) { const F = rostoCartao(k), qF = proj(F.x, F.y, F.z); if (qF[2] >= 1) return null; const C = [(qF[0] + 1) * W / 2, (1 - qF[1]) * H / 2];
  const R = Math.max(...[poseCartao(k, 476, 300), poseCartao(k, 124, 300), poseCartao(k, 300, 135)].map(P => { const q = proj(P.x, P.y, P.z); return Math.hypot((q[0] + 1) * W / 2 - C[0], (1 - q[1]) * H / 2 - C[1]); }));
  return { C, R, dentro: Math.abs(qF[0]) <= 1.05 && Math.abs(qF[1]) <= 1.05 }; }
// quem está NO barco (o cartão dentro do retângulo do convés)
const dentroBarco = k => { if (!BARCO.visible) return false; const P = cards[k].m.position; return Math.abs(P.x - _bc.x) < 3.0 && Math.abs(P.z - _bc.z) < 0.8 && P.y > 0.1; };
function auditoria111(res, vis) {
  const vk = vis.map(([k]) => k);
  // (V1 · de 106/110, regras 1/53/57/196 + pedido) AJOELHADO só com a câmera a ≥ 35° E com o MARCADOR (as solas à mostra); SENTADO é proibido (de frente lê em pé)
  for (const k of vk) { const po = _pose[k] || {};
    if ((po.sd || 0) > 0.01) res.caixas.push(`${k} SENTADO (regra 196: de frente lê em pé)`);
    if ((po.aj || 0) > 0.5) { const a = angCam(); if (a < 35) res.caixas.push(`${k} AJOELHADO com a câmera a ${a.toFixed(0)}° (< 35°: regras 1/57)`); if (!po.solas) res.caixas.push(`${k} AJOELHADO sem o marcador (as solas à mostra: regra 53)`); } }
  //   (V1b · regra 2) o AJOELHAR é animado: aj muda no máximo 0,25 por quadro; depois de _ajoelha.b todos de joelhos
  if (_ajoelha) { const f = Math.round(_t * 30), cur = {};
    for (const k of _ajoelha.ks) { if (!cards[k].m.visible) continue; const aj = (_pose[k] || {}).aj || 0; cur[k] = aj;
      if (_t > _ajoelha.b + 0.05 && aj < 0.99) res.caixas.push(`AJOELHA: ${k} ainda não está de joelhos depois de ${_ajoelha.b}`);
      const P = _ajH[f - 1]; if (P && P.cena === _cena && P.aj[k] !== undefined && Math.abs(aj - P.aj[k]) > 0.25) res.caixas.push(`AJOELHA de ${k} SALTA ${Math.abs(aj - P.aj[k]).toFixed(2)} num quadro (regra 2)`); }
    _ajH[f] = { cena: _cena, aj: cur }; }
  // (V8b · regra 199 · W13p de 103) a MÃO a ≥ 3% da largura do cabelo/barba/véu DESENHADO (os pixels da cor exata da peça, lidos no canvas), em pixels da TELA, para TODOS os cartões
  for (const [k] of vis) { const po = _pose[k], D = ELENCO[k]; if (!po || !po.arms || po.luz || po.frente || !D) continue; const pts = pixelsCabelo(k); if (!pts.length) continue;
    const s0 = poseCartao(k, 300, 400), s1 = poseCartao(k, 300, 500), q0 = proj(s0.x, s0.y, s0.z), q1 = proj(s1.x, s1.y, s1.z), esc = Math.abs(q1[1] - q0[1]) / 2 * H / 100;
    for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, Hm = poseCartao(k, u, v), q = proj(Hm.x, Hm.y, Hm.z), hx = (q[0] + 1) / 2 * W, hy = (1 - q[1]) / 2 * H;
      const rH = po.palmas === true || po.palmas === (sd < 0 ? 'e' : 'd') ? 64 * (po.palmasK ?? 1) : (po.concha === true || po.concha === (sd < 0 ? 'e' : 'd')) ? 40 : 19;
      let dm = 1e9; for (const [x, y] of pts) { const dd = (x - hx) ** 2 + (y - hy) ** 2; if (dd < dm) dm = dd; }
      const d = Math.sqrt(dm) - (rH + 8) * esc; if (d < 0.03 * W) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(d / W * 100).toFixed(1)}% do cabelo/barba DESENHADO (< 3%: regra 199)`); break; } } }
  // (V9 · de 106, regras 154/185/195) MÃO ENCOSTADA EM OUTRO CARTÃO: qualquer ponto da mão DESENHADA a menos de 3% da largura do contorno DESENHADO de outro cartão (alfa do canvas)
  { const SP = (Pw) => { const q = proj(Pw.x, Pw.y, Pw.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; }, LIM = 0.03 * W;
    const mapa = o => { const s0 = SP(doCartao(o, 300, 500)), su = SP(doCartao(o, 400, 500)), sv = SP(doCartao(o, 300, 600)), a = [su[0] - s0[0], su[1] - s0[1]], b = [sv[0] - s0[0], sv[1] - s0[1]], det = a[0] * b[1] - a[1] * b[0];
      return { fwd: (u, v) => [s0[0] + a[0] * (u - 300) / 100 + b[0] * (v - 500) / 100, s0[1] + a[1] * (u - 300) / 100 + b[1] * (v - 500) / 100],
        inv: (x, y) => { const dx = x - s0[0], dy = y - s0[1]; return [300 + 100 * (dx * b[1] - dy * b[0]) / det, 500 + 100 * (a[0] * dy - a[1] * dx) / det]; }, pxu: Math.hypot(...a) / 100 }; };
    const dist = (o, M, x, y, R) => { const c = cards[o], q = c.q, [u, v] = M.inv(x, y), ru = R / M.pxu + 2, cx0 = Math.max(0, Math.floor((u - ru + 100) * q)), cy0 = Math.max(0, Math.floor((v - ru) * q)),
        cx1 = Math.min(800 * q, Math.ceil((u + ru + 100) * q)), cy1 = Math.min(1000 * q, Math.ceil((v + ru) * q)); if (cx1 <= cx0 || cy1 <= cy0) return R;
      const st = Math.max(1, Math.floor(q)), d = c.g.getImageData(cx0, cy0, cx1 - cx0, cy1 - cy0).data, wdt = cx1 - cx0; let dIn = R, dOut = R, dentro = false;
      { const iu = Math.floor((u + 100) * q) - cx0, iv = Math.floor(v * q) - cy0; if (iu >= 0 && iv >= 0 && iu < wdt && iv < cy1 - cy0) dentro = d[(iv * wdt + iu) * 4 + 3] > 40; }
      for (let j = 0; j < cy1 - cy0; j += st) for (let i = 0; i < wdt; i += st) { const op = d[(j * wdt + i) * 4 + 3] > 40, [px, py] = M.fwd((cx0 + i) / q - 100, (cy0 + j) / q), e = Math.hypot(px - x, py - y);
        if (op) dIn = Math.min(dIn, e); else dOut = Math.min(dOut, e); }
      return dentro ? -dOut : dIn; };
    for (const [k] of vis) { const po = _pose[k]; if (!po || !po.arms || po.luz) continue;
      for (const sd of [-1, 1]) { const [u, v] = bracoPos(po.arms, sd).mao, lado = sd < 0 ? 'e' : 'd', pal = po.palmas === true || po.palmas === lado, con = po.concha === true || po.concha === lado;
        const pts = pal ? [[0, 0], [-19, 0], [19, 0], [0, -64 * (po.palmasK ?? 1)], [-19, -32], [19, -32]] : con ? [[0, 0], [-48, -12], [48, -12], [0, 30], [0, -24], [-24, 14], [24, 14]] : [[0, 0], [-23, 0], [23, 0], [0, -23], [0, 23]];
        const S = pts.map(([du, dv]) => SP(poseCartao(k, u + du, v + dv))); if (S.some(s => s[2] >= 1) || S.every(s => s[0] < 0 || s[0] > W || s[1] < 0 || s[1] > H)) continue;
        const bx = [Math.min(...S.map(s => s[0])), Math.max(...S.map(s => s[0]))], by = [Math.min(...S.map(s => s[1])), Math.max(...S.map(s => s[1]))];
        for (const [o] of vis) { if (o === k || (_pose[o] || {}).luz || _toques.some(([a, b]) => (a === k && b === o) || (a === o && b === k))) continue;
          const M = mapa(o), cs = [[-100, 0], [700, 0], [-100, 1000], [700, 1000]].map(([cu, cv]) => M.fwd(cu, cv));
          if (bx[1] < Math.min(...cs.map(c => c[0])) - LIM || bx[0] > Math.max(...cs.map(c => c[0])) + LIM || by[1] < Math.min(...cs.map(c => c[1])) - LIM || by[0] > Math.max(...cs.map(c => c[1])) + LIM) continue;
          const ds = S.map(s => dist(o, M, s[0], s[1], LIM * 1.5)), frenteO = cam.position.distanceTo(cards[o].m.position) < cam.position.distanceTo(cards[k].m.position);
          if (frenteO && ds.every(x => x <= -LIM)) continue;
          const dmin = Math.min(...ds);
          if (dmin < LIM) { res.caixas.push(`MÃO ${sd < 0 ? 'esquerda' : 'direita'} de ${k} a ${(dmin / W * 100).toFixed(1)}% (${dmin.toFixed(0)} px) do contorno de ${o} (< 3%: encostando nele)`); break; } } } } }
  // (V10 · de 106, regras 6/156) MARGEM DA BORDA: o contorno DESENHADO (alfa do canvas, linhas a cada 20 px) de quem está no _foco ou no _grupo a ≥ 5% da largura
  //   das bordas de LADO, em todo quadro (uma fatia de 4% junto da borda lê como cortado). Fora do quadro inteiro (não desenhado na tela) não conta (isso é a regra 113)
  { const nom = new Set([..._foco, ...(_grupo ? _grupo.ks : [])]);
    for (const k of nom) { const c = cards[k]; if (!c || !c.m.visible) continue; const q = c.q; let x0 = 1e9, x1 = -1e9;
      for (let v = 100; v <= 1000; v += 20) { const row = c.g.getImageData(0, Math.min(1000 * q - 1, Math.floor(v * q)), 800 * q, 1).data; let a = -1, b = -1;
        for (let i = 0; i < 800 * q; i++) if (row[i * 4 + 3] > 40) { if (a < 0) a = i; b = i; } if (a < 0) continue;
        for (const ci of [a, b]) { const P = doCartao(k, ci / q - 100, v), r = proj(P.x, P.y, P.z); if (r[2] >= 1) continue; const x = (r[0] + 1) / 2, y = (1 - r[1]) / 2; if (y < 0 || y > 1) continue; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } }
      if (x1 < 0 || x0 > 1 || x0 > x1) continue;
      if (x0 < 0.05 || x1 > 0.95) res.caixas.push(`${k} a ${(Math.min(x0, 1 - x1) * 100).toFixed(1)}% (${(Math.min(x0, 1 - x1) * W).toFixed(0)} px) da borda ${x0 < 0.05 ? 'esquerda' : 'direita'} (< 5%: nomeado ou do grupo)`); } }
  // (GR · regras 7/51/64, de 093 + pedido) PLANO DE GRUPO: o _alt é OBRIGATÓRIO (> 0) e cada pessoa do _grupo à vista tem ≥ max(_alt, 25%) da altura do quadro.
  //   A isenção _grupo.geral ('de longe', 'fim') só vale em plano SEM verbo; no plano de um instante de AÇÃO (ACOES) ela é ERRO
  if (_grupo) { if (!(_alt > 0)) res.caixas.push(`GRUPO "${_grupo.nome}" sem _alt (regra 64: a altura mínima vale para todos do grupo)`);
    const geral = typeof _grupo.geral === 'string' && _grupo.geral.length > 2;
    if (geral && planoVerbo(_t)) res.caixas.push(`GRUPO "${_grupo.nome}" isento como 'geral' num plano de VERBO (regras 7/51: no verbo, todos com ≥ 25%)`);
    if (!geral) { const mn = Math.max(_alt || 0, 0.25);
      for (const k of _grupo.ks) { if (!cards[k].m.visible) continue; const P = cards[k].m.position, T = topoCartao(k), h = (proj(T.x, T.y, T.z)[1] - proj(P.x, P.y, P.z)[1]) / 2;
        if (h < mn - 1e-3) res.caixas.push(`GRUPO "${_grupo.nome}": ${k} com ${(h * 100).toFixed(0)}% < ${(mn * 100).toFixed(0)}% da altura (regras 7/51)`); } } }
  // (CO · regra 109, generaliza a tenda de 093) o CONTORNO INTEIRO de cada objeto de cenário (o barco, pedras, palmeiras, arbustos, a onda grande: o casco convexo dos
  //   vértices projetados) a menos de 2% da largura do contorno da cabeça (até a ponta da ORELHA) de quem está NA FRENTE dele = lê como capuz, chapéu ou fio.
  //   A cabeça inteira dentro da silhueta, longe das arestas, passa; quem está DENTRO do barco não conta para o barco
  if (_fora) { const objs = [['o barco', BARCO], ['a onda grande', ONDA_F], ...CENARIO.filter(c => c.tipo !== 'canga').map(c => [c.tipo, c.g])];
    for (const [nome, G] of objs) { if (!visivel(G)) continue; const bb = new THREE.Box3().setFromObject(G); if (bb.isEmpty()) continue; const cO = bb.getCenter(V3()), dO = cam.position.distanceTo(cO); if (dO > 40) continue;
      let hull = null;
      for (const [k, cc] of vis) { if ((_pose[k] || {}).luz || cam.position.distanceTo(cc.m.position) > dO || (G === BARCO && (dentroBarco(k) || _passa.includes(k)))) continue;   // quem PASSA por cima da borda encosta nela (é o verbo)
        const cb = cabecaR(k); if (!cb || !cb.dentro) continue; if (hull === null) { hull = cascoTela(G) || false; } if (!hull) break;
        let dm = 1e9; for (let i = 0; i < hull.length; i++) dm = Math.min(dm, dSeg(cb.C, hull[i], hull[(i + 1) % hull.length]));
        if (dm < cb.R + 0.02 * W) res.caixas.push(`CONTORNO de ${nome} encosta na cabeça de ${k} (vão ${Math.max(0, dm - cb.R).toFixed(0)} px < ${(0.02 * W).toFixed(0)}: regra 109)`); } } }
  // (A1 · pedido "andando sobre a água, mostrando os pés") quem está SOBRE A ÁGUA tem o cartão na superfície (y entre −0,03 e 0,06); no plano com _pes os PÉS estão no quadro;
  //   e ninguém está no lago (z < SH − 0,5) fora do barco sem estar declarado sobre a água ou afundando
  for (const k of _sobreAgua) { if (!cards[k].m.visible) continue; const P = cards[k].m.position;
    if (P.y < -0.03 || P.y > 0.06) res.caixas.push(`SOBRE A ÁGUA: ${k} fora da superfície (y ${P.y.toFixed(2)})`);
    if (_pes) { const q = proj(P.x, P.y, P.z); if (q[1] < -0.94 || Math.abs(q[0]) > 1) res.caixas.push(`SOBRE A ÁGUA: os PÉS de ${k} fora do quadro (pedido: mostrar os pés na superfície)`); } }
  for (const k of vk) { const P = cards[k].m.position; if (P.z > SH - 0.5 || dentroBarco(k) || _sobreAgua.includes(k) || (_afunda && _afunda.k === k) || _passa.includes(k)) continue;   // _passa: passando por cima da borda (0,65 s)
    if (P.y < 0.3) res.caixas.push(`${k} NO LAGO (x ${(P.x - LX).toFixed(1)}, z ${P.z.toFixed(1)}) sem estar no barco nem declarado sobre a água`); }
  // (A2 · regra 18 + pedido "afunda até a cintura") quem AFUNDA: os OLHOS sempre fora da água (o rosto ≥ 0,15 m acima), nunca abaixo da cintura (y ≥ −0,75)
  //   e animado (no máximo 0,08 m por quadro: regra 2)
  if (_afunda && cards[_afunda.k].m.visible) { const k = _afunda.k, P = cards[k].m.position, F = rostoCartao(k), f = Math.round(_t * 30);
    if (F.y < 0.15) res.caixas.push(`AFUNDA: os olhos de ${k} na água (rosto a ${F.y.toFixed(2)} m: regra 18)`);
    if (P.y < -0.75) res.caixas.push(`AFUNDA: ${k} abaixo da cintura (y ${P.y.toFixed(2)})`);
    const A = _afH[f - 1]; if (A && A.cena === _cena && Math.abs(P.y - A.y) > 0.08) res.caixas.push(`AFUNDA de ${k} SALTA ${Math.abs(P.y - A.y).toFixed(2)} m num quadro (regra 2)`);
    _afH[f] = { cena: _cena, y: P.y }; }
  // (A3 · pedido "segura pelo PUNHO, nada de mãos dadas confusas") a mão de quem segura está no PUNHO do outro (≤ 2% da largura) e LONGE da mão dele (≥ 3%): o punho, não a mão;
  //   e quem segura está MAIS PERTO da câmera (a mão por cima do braço, não atrás)
  //   (na TELA: os dois cartões estão em profundidades diferentes; a mão é posta no raio da câmera até o punho, como em todo toque)
  if (_segPunho && cards[_segPunho.quem].m.visible && cards[_segPunho.de].m.visible) { const { quem, sd, de } = _segPunho, SP = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H]; };
    const M = SP(maoW(quem, sd)), Pw = SP(punho(de)), dP = Math.hypot(M[0] - Pw[0], M[1] - Pw[1]) / W;
    if (dP > 0.02) res.caixas.push(`PUNHO: a mão de ${quem} a ${(dP * 100).toFixed(1)}% da largura do punho de ${de} (> 2%: não segura)`);
    if (cam.position.distanceTo(cards[quem].m.position) > cam.position.distanceTo(cards[de].m.position)) res.caixas.push(`PUNHO: ${quem} atrás de ${de} (a mão que segura fica escondida)`); }
  // (F1 · pedido "fantasma só no susto dos rostos") no plano do FANTASMA: nenhuma figura translúcida, de luz ou brilho; Jesus NÃO aparece (o "fantasma" é o susto);
  //   quem tem medo: olhos de choque/medo (nunca sorriso: regra 36) e nenhum braço erguido acima do ombro
  if (_fantasma) { for (const k of vk) { const c = cards[k].m; if (c.material.opacity < 0.99 || (_pose[k] || {}).luz) res.caixas.push(`FANTASMA desenhado: ${k} translúcido/de luz (pedido: só o susto)`); }
    if (cards.jesus.m.visible) res.caixas.push('FANTASMA: Jesus à vista no plano do susto (o fantasma é só o rosto deles)');
    if (GLOWS.some(m => m.visible) || ORBES.some(m => m.visible)) res.caixas.push('FANTASMA: brilho/orbe no plano do susto'); }
  for (const k of _medo) { if (!cards[k].m.visible) continue; const po = _pose[k] || {};
    if (FAMILIA(po.e) === 'alegre') res.caixas.push(`MEDO de ${k} com SORRISO ('${po.e}': regra 36)`);
    for (const sd of [-1, 1]) if (po.arms && bracoPos(po.arms, sd).mao[1] < 455) { res.caixas.push(`MEDO de ${k} com o braço ERGUIDO acima do ombro (regra 36 lê como festa)`); break; } }
  // (V2 · pedido "o vento para") depois de "para," (o fim do 23, 57,25) nenhuma onda, traço de vento ou respingo
  if (_t > 57.25 && (ONDAS.some(G => G.visible) || VENTOS.some(m => m.visible) || RESP.some(m => m.visible))) res.caixas.push('VENTO PARA: onda/vento/respingo à vista depois de "para"');
  // (J1 · tom) Jesus nunca bravo nem com desprezo ("homem de pouca fé" dito com calma); nunca LUA em disco nem figura de luz (Deus só como luz, e aqui nem isso)
  if (cards.jesus.m.visible && ['raiva', 'trama'].includes(FAMILIA((_pose.jesus || {}).e))) res.caixas.push(`JESUS com cara de ${FAMILIA(_pose.jesus.e)} ('${_pose.jesus.e}')`);
  if (LUA.visible) res.caixas.push('LUA em DISCO no céu da noite (pedido: sem disco)');
  // ═════════ [rev 1 · v112] ═════════
  const SPx = P => { const q = proj(P.x, P.y, P.z); return [(q[0] + 1) / 2 * W, (1 - q[1]) / 2 * H, q[2]]; }, fq = Math.round(_t * 30);
  // (R1 · regras 7/51/64/193) GERAL REAGE: num plano "geral" ninguém troca de expressão (a reação pede ≥ 25%; não depende de ACOES escrito à mão)
  if (_grupo && _grupo.geral) for (const k of _grupo.ks) { if (!cards[k].m.visible || !_pose[k]) continue; const id = _cena + '|' + k;
    if (!(id in _geralE)) _geralE[id] = _pose[k].e; else if (_geralE[id] !== _pose[k].e) res.caixas.push(`GERAL REAGE: ${k} troca de expressão ('${_geralE[id]}' → '${_pose[k].e}') no plano geral (reação = plano ≥ 25%)`);
    // [rev 2] e nem de POSE/AÇÃO (remar, ajoelhar, erguer o braço, andar): as mãos no cartão andam ≤ 40, o ajoelhar não muda
    const po = _pose[k], mh = po.arms ? [-1, 1].map(sd => bracoPos(po.arms, sd).mao) : null, aj = po.aj || 0;
    if (!(id in _geralP)) _geralP[id] = { mh, aj }; else { const g = _geralP[id], dm = mh && g.mh ? Math.max(...[0, 1].map(i => Math.hypot(mh[i][0] - g.mh[i][0], mh[i][1] - g.mh[i][1]))) : 0;
      if (dm > 40 || Math.abs(aj - g.aj) > 0.1 || po.walk) res.caixas.push(`GERAL AGE: ${k} muda de pose/ação no plano geral (${dm > 40 ? 'a mão anda ' + dm.toFixed(0) : Math.abs(aj - g.aj) > 0.1 ? 'ajoelha' : 'anda'}: ação = plano ≥ 25%, regras 7/51/64)`); } }
  // [rev 2 · regras 7/51/64] o plano GERAL nunca cobre o momento-TÍTULO ("verdadeiramente tu és… o Filho de Deus": de TITULO_T ao fim)
  if (_grupo && _grupo.geral && _t >= TITULO_T) res.caixas.push(`GERAL no momento-título (${TITULO_T.toFixed(2)} s em diante: o título pede ≥ 25%, regras 7/51/64)`);
  // [rev 2 · regras 7/38/51/112/173] VERBO SEM FOCO: plano com instante de AÇÃO (ACOES) e _foco vazio ou _alt = 0 = escapa de toda a AUDIT de tamanho
  if (planoVerbo(_t) && (!_foco.length || !(_alt > 0))) res.caixas.push(`VERBO SEM FOCO: o plano ${_cena} tem verbo (ACOES) e ${!_foco.length ? '_foco vazio' : '_alt = 0'} (declare _foco/_grupo/_alt)`);
  // [rev 2] DECLARAÇÃO obrigatória: os planos que dependem de uma regra própria declaram o estado dela (apagar a declaração = ERRO, não silêncio)
  { const req = DECL_REQ[_cena.split(' ')[0]] || [], tem = { _cestoPao: !!_cestoPao, _ouve: !!_ouve, _levanta: !!_levanta, _pegaPunho: !!_pegaPunho, _obj: !!_obj, _partida: !!_partida, _ajoelha: !!_ajoelha };
    for (const d of req) if (!tem[d]) res.caixas.push(`DECLARAÇÃO FALTANDO: o plano ${_cena} sem ${d}`); }
  // [v115 rev 1 · regras 8/27/182] PÃO NA TELA ("depois de multiplicar pão"): o CESTO com os pães DESENHADO no cartão de _cestoPao.k (lido no canvas: o trançado e o pão de cima),
  //   inteiro e a ≥ 5% das bordas em todo quadro do plano, e com ≥ 10% da altura do quadro na palavra (a..b). Casos: ?teste=cestoSem, cestoPequeno, cestoBorda
  if (_cestoPao) { const k = _cestoPao.k, c = cards[k], po = _pose[k];
    if (!c.m.visible || !po || !po.arms) res.caixas.push(`PÃO: ${k} (quem segura o cesto) fora do quadro`);
    else { const hl = bracoPos(po.arms, -1).mao, hr = bracoPos(po.arms, 1).mao, x = (hl[0] + hr[0]) / 2, y = (hl[1] + hr[1]) / 2 - 10, q = c.q;
      const cor = (u, v, hex) => { const d = c.g.getImageData(Math.round((u + 100) * q), Math.round(v * q), 1, 1).data, h = new THREE.Color(hex).getHex(); return Math.abs(d[0] - (h >> 16 & 255)) <= 30 && Math.abs(d[1] - (h >> 8 & 255)) <= 30 && Math.abs(d[2] - (h & 255)) <= 30 && d[3] > 200; };
      if (!cor(x, y + 27, '#b07838') || !cor(x + 2, y - 56, '#e0a858')) res.caixas.push(`PÃO: ${k} sem o CESTO com os pães desenhado nas mãos (no "pão" o pão precisa estar na tela)`);
      else { const S = [[x - 110, y - 82], [x + 110, y - 82], [x - 84, y + 70], [x + 84, y + 70]].map(([u, v]) => SPx(poseCartao(k, u, v)));
        const xs = S.map(s => s[0] / W), ys = S.map(s => s[1] / H), h = Math.max(...ys) - Math.min(...ys);
        if (S.some(s => s[2] >= 1) || Math.min(...xs) < 0.05 || Math.max(...xs) > 0.95 || Math.min(...ys) < 0.05 || Math.max(...ys) > 0.95) res.caixas.push(`PÃO: o CESTO de ${k} cortado ou a menos de 5% da borda (regras 8/156)`);
        if (_t >= _cestoPao.a && _t <= _cestoPao.b && h < 0.10) res.caixas.push(`PÃO: o CESTO de ${k} com ${(h * 100).toFixed(1)}% < 10% da altura na palavra (regras 8/27)`); } } }
  // (R2 · regras 7/64) ALTURA VISÍVEL: a altura de quem está no _foco (e no _grupo) medida só na parte que APARECE: fora d'água (o nível 0) e acima da borda do barco do lado da câmera
  if (_alt > 0) for (const k of new Set([..._foco, ...(_grupo ? _grupo.ks : [])])) { if (!cards[k].m.visible || (_pose[k] || {}).luz) continue; const P = cards[k].m.position, T = topoCartao(k), yt = SPx(T)[1];
    let yb = SPx(P)[1]; if (P.y < -0.02) yb = Math.min(yb, SPx(V3(P.x, 0, P.z))[1]);
    if (dentroBarco(k) && BARCO.visible) { const L = BARCO.worldToLocal(P.clone()), sCam = BARCO.worldToLocal(cam.position.clone()).z > 0 ? 1 : -1, G = BARCO.localToWorld(V3(L.x, DECK + 0.5, sCam * 1.1)), g = SPx(G); if (g[2] < 1) yb = Math.min(yb, g[1]); }
    const av = (yb - yt) / H, lim = Math.max(_alt, _grupo && !_grupo.geral && _grupo.ks.includes(k) ? 0.25 : 0) - 0.004;
    if (av < lim) res.caixas.push(`ALTURA VISÍVEL de ${k} ${(av * 100).toFixed(1)}% < ${(lim * 100 + 0.4).toFixed(0)}% (só a parte fora d'água/do casco conta: regras 7/64)`); }
  // (R3 · regra 63) _levanta: quem é levantado SOBE ≥ min da altura da tela entre a e b (o topo da cabeça, na tela)
  if (_levanta && _levanta.min && cards[_levanta.k].m.visible) { const yt = SPx(topoCartao(_levanta.k))[1], id = _cena + '|lev';
    if (_t >= _levanta.a - 1e-6 && _t < _levanta.a + 0.05 && !(id in _levH)) _levH[id] = yt;   /* a base só no 1º quadro de a (uma faixa que começa depois não mede) */
    if (_t >= _levanta.b - 1e-6 && !(id in _levH)) res.caixas.push(`LEVANTA: ${_levanta.k} não medido (a base em ${_levanta.a} s não foi vista no plano: regra 63)`);
    if (_t >= _levanta.b - 1e-6 && id in _levH) { const d = (_levH[id] - yt) / H; if (d < _levanta.min) res.caixas.push(`LEVANTA: ${_levanta.k} sobe só ${(d * 100).toFixed(1)}% da tela (< ${(_levanta.min * 100).toFixed(0)}%: regra 63)`); } }
  // (R4 · regras 154/197) PUNHO POR CONTORNO: na aproximação e na soltura a mão de quem segura NÃO fica encostada no braço/mão do outro sem pegar (≤ 5 quadros seguidos de
  //   "toca aqui"); e enquanto SEGURA, o braço que segura nunca vira BARRA (braço e antebraço os dois a < 25° da horizontal: lê empurrão)
  if (_pegaPunho && cards[_pegaPunho.quem].m.visible && cards[_pegaPunho.de].m.visible && _t >= _pegaPunho.a && _t <= _pegaPunho.b) { const { quem, sd, de } = _pegaPunho, id = _cena + '|pp';
    const M = SPx(maoW(quem, sd)), bd = bracoPos(_pose[de].arms, 1), pts = [bd.sh, bd.cot, bd.mao].map(([u, v]) => SPx(poseCartao(de, u, v)));
    const seg = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1, q = clamp(((M[0] - a[0]) * dx + (M[1] - a[1]) * dy) / L2); return Math.hypot(M[0] - a[0] - q * dx, M[1] - a[1] - q * dy); };
    const esp = Math.hypot(...[0, 1].map(i => SPx(poseCartao(de, 300, 500))[i] - SPx(poseCartao(de, 330, 500))[i])), dC = Math.min(seg(pts[0], pts[1]), seg(pts[1], pts[2])) - esp, pega = !!_segPunho;
    const rP = k => Math.hypot(...[0, 1].map(i => SPx(poseCartao(k, 300, 500))[i] - SPx(poseCartao(k, 323.5, 500))[i])), Md = SPx(maoW(de, 1)), gM = (Math.hypot(M[0] - Md[0], M[1] - Md[1]) - rP(quem) - rP(de)) / W;
    if (gM < 0.06) res.caixas.push(`MÃOS DADAS NO PUNHO: a mão de ${quem} a ${(gM * 100).toFixed(1)}% (entre os contornos) da mão de ${de} (< 6%: lê "pôs algo na mão"/mãos dadas, regras 154/107)`);
    if (pega) { const a = pts[1], b = pts[2], vx = b[0] - a[0], vy = b[1] - a[1], q = ((M[0] - a[0]) * vx + (M[1] - a[1]) * vy) / (vx * vx + vy * vy || 1);   /* segurando: a mão ENCOSTA no antebraço, no terço perto do cotovelo */
      if (dC > 0.03 * W || q > 0.34 || q < -0.15) res.caixas.push(`PUNHO: a mão de ${quem} não está no terço do antebraço perto do cotovelo de ${de} (posição ${(q * 100).toFixed(0)}% do cotovelo à mão, contorno a ${(dC / W * 100).toFixed(1)}%)`); }
    if (!pega && dC < 0.03 * W) { _ppN[id] = (_ppN[id] || 0) + (_ppF[id] === fq ? 0 : 1); _ppF[id] = fq; if (_ppN[id] > 5) res.caixas.push(`PUNHO: a mão de ${quem} ENCOSTADA no braço de ${de} sem segurar há ${_ppN[id]} quadros (lê "toca aqui"/"bate aqui")`); }
    else if (_ppF[id] !== fq) { _ppN[id] = 0; _ppF[id] = fq; }
    if (pega) { const b = bracoPos(_pose[quem].arms, sd), ang = (p, q) => Math.abs(Math.atan2(q[1] - p[1], Math.abs(q[0] - p[0]))) * 180 / Math.PI;
      if (ang(b.sh, b.cot) < 25 && ang(b.cot, b.mao) < 25) res.caixas.push(`PUNHO: o braço de ${quem} em BARRA horizontal (lê empurrão, regra 197)`); } }
  // (R5 · regra 13) VENTO/RESPINGO NO CORPO: nenhum traço de vento, respingo ou estouro passa NA FRENTE do tronco de quem está no _foco
  for (const k of _foco) { if (!cards[k].m.visible) continue; const dK = cam.position.distanceTo(cards[k].m.position), A = SPx(poseCartao(k, 170, 470)), B = SPx(poseCartao(k, 430, 760));
    const x0 = Math.min(A[0], B[0]), x1 = Math.max(A[0], B[0]), y0 = Math.min(A[1], B[1]), y1 = Math.max(A[1], B[1]); let hit = null;
    for (const m of [...VENTOS, ...RESP, ...JATO_A]) { if (!m.visible || cam.position.distanceTo(m.position) > dK - 0.05) continue; const L = m === VENTOS.find(v => v === m) ? 0.7 * m.scale.x : 0;
      for (const f of [-1, -0.5, 0, 0.5, 1]) { const p = SPx(V3(m.position.x + f * L, m.position.y, m.position.z)); if (p[2] < 1 && p[0] > x0 && p[0] < x1 && p[1] > y0 && p[1] < y1) { hit = m; break; } } if (hit) break; }
    if (hit) res.caixas.push(`VENTO NO CORPO: ${VENTOS.includes(hit) ? 'traço de vento' : 'respingo'} na frente do tronco de ${k} (regra 13)`); }
  // (R6 · regras 68/181/65) FATIA DE CENÁRIO: o barco (e cada peça do cenário) cortado na borda do lado com menos de 12% da largura à vista (lê lâmina/barbatana)
  //   [rev 2] medido pela SILHUETA (os vértices projetados dentro da altura do quadro), não pela caixa alinhada
  for (const [nome, G] of [['o barco', BARCO], ...CENARIO.map(c => [c.tipo, c.g])]) { if (!visivel(G)) continue; let x0 = 9e9, x1 = -9e9, ok = true; const V = V3(); G.updateMatrixWorld(true);
    G.traverse(m => { if (!ok || !m.isMesh || !visivel(m) || !m.geometry) return; const pa = m.geometry.attributes.position, st = Math.max(1, Math.floor(pa.count / 600));
      for (let i = 0; i < pa.count; i += st) { V.fromBufferAttribute(pa, i).applyMatrix4(m.matrixWorld); const q = proj(V.x, V.y, V.z); if (q[2] >= 1) { ok = false; return; } if (q[1] < -1 || q[1] > 1) continue; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); } });
    if (!ok || x0 > x1) continue; const vis = Math.min(x1, 1) - Math.max(x0, -1);
    if ((x0 < -1 || x1 > 1) && vis > 0 && vis < 0.24) res.caixas.push(`FATIA DE CENÁRIO: ${nome} cortado na borda com só ${(vis / 2 * 100).toFixed(1)}% da largura à vista (regra 68: inteiro ≥ 5% da borda ou fora; < 12% = lâmina)`); }
  // (R7 · regras 4/82/107) MÃO NO QUADRIL: o punho na altura do quadril, junto do corpo, com o cotovelo dobrado (> 55°) = "mão na cintura"/dar de ombros
  for (const k of vk) { const po = _pose[k]; if (!po || !po.arms || po.aj > 0.5 || po.luz || po.ora) continue;
    for (const sd of [-1, 1]) { if (_pegaPunho && k === _pegaPunho.quem && sd === _pegaPunho.sd && _t >= _pegaPunho.a && _t <= _pegaPunho.b) continue;   /* a mão que SEGURA o braço do outro (PUNHO cuida dela) */ const b = bracoPos(po.arms, sd), a1 = Math.atan2(b.cot[1] - b.sh[1], b.cot[0] - b.sh[0]), a2 = Math.atan2(b.mao[1] - b.cot[1], b.mao[0] - b.cot[0]);
      let dobra = Math.abs(a2 - a1) * 180 / Math.PI; if (dobra > 180) dobra = 360 - dobra;
      // [v115 · brecha do revisor do v112] SEM isenção de concha/palma: o gestoP marcava 'concha' desde k > 0,001 e isentava o braço inteiro na transição (o punho passava pelo
      //   quadril com a palma "para cima"). E a mão > 40 px para DENTRO não é mais isenta: na faixa do quadril/barriga, com o cotovelo dobrado e PARA FORA (> 45 px além do ombro,
      //   como na Q da base; o braço solto tem 36 e as mãos postas 42), é a "mão na barriga com o cotovelo para fora" (regras 4/197). Casos: ?teste=gestoQuadril2, gestoReto, maoBarriga
      const id = _cena + '|q|' + k + sd, lado = (b.mao[0] - b.sh[0]) * sd, cotFora = (b.cot[0] - b.sh[0]) * sd, faixa = b.mao[1] > 540 && b.mao[1] < 690 && dobra > 55;
      const quadril = faixa && lado > -40 && lado < 70, barriga = faixa && lado <= -40 && cotFora > 45;   /* > 45: o mesmo 'cotovelo para fora' da Q da base (as mãos postas da oração têm 42) */
      if (!quadril && !barriga) { if (_qdF[id] !== fq) { _qdN[id] = 0; _qdF[id] = fq; } continue; }
      if (_qdF[id] !== fq) { _qdN[id] = (_qdN[id] || 0) + 1; _qdF[id] = fq; }   /* [rev 2] 2 quadros seguidos (como a Q da base, regra 96) */
      if (_qdN[id] >= 2) { res.caixas.push(quadril ? `MÃO NO QUADRIL de ${k} (${sd < 0 ? 'esquerda' : 'direita'}: punho em u ${b.mao[0].toFixed(0)}, v ${b.mao[1].toFixed(0)}, cotovelo dobrado ${dobra.toFixed(0)}°)`
        : `MÃO NA BARRIGA de ${k} com o cotovelo para fora (${sd < 0 ? 'esquerda' : 'direita'}: punho em u ${b.mao[0].toFixed(0)}, v ${b.mao[1].toFixed(0)}, cotovelo ${cotFora.toFixed(0)} px para fora do ombro, dobrado ${dobra.toFixed(0)}°)`); break; } } }
}
