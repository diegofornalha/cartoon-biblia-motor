// ═════════ [125] regras próprias desta história (pedido + regras 13/27/28/35/42/50/131/171/199), cada uma com um caso NO LIMITE em testeQuebra (partes/testes.sh) ═════════
const _a125 = { pix: {}, fogoPix: {}, cajPix: {}, recua: {}, ceuPix: {} };
// a luminância média 5 × 5 px em volta de (x, y) da tela (px, y de cima), lida no quadro já desenhado (de 120)
function lumPx(x, y) { const gl = R.getContext(), b = new Uint8Array(4 * 25), px = Math.round(clamp(x, 3, W - 4)), py = Math.round(clamp(H - y, 3, H - 4)); gl.readPixels(px - 2, py - 2, 5, 5, gl.RGBA, gl.UNSIGNED_BYTE, b);
  let s = 0; for (let i = 0; i < b.length; i += 4) s += 0.299 * b[i] + 0.587 * b[i + 1] + 0.114 * b[i + 2]; return s / 25; }
// a cor média 5 × 5 px em (x, y)
function rgbPx(x, y) { const gl = R.getContext(), b = new Uint8Array(4 * 25), px = Math.round(clamp(x, 3, W - 4)), py = Math.round(clamp(H - y, 3, H - 4)); gl.readPixels(px - 2, py - 2, 5, 5, gl.RGBA, gl.UNSIGNED_BYTE, b);
  const c = [0, 0, 0]; for (let i = 0; i < b.length; i += 4) { c[0] += b[i]; c[1] += b[i + 1]; c[2] += b[i + 2]; } return c.map(v => v / 25); }
// a chama i na TELA: o miolo (a 40% da altura, no meio: o amarelo claro do desenho), a caixa (px) e se está inteira no quadro
function chamaTela(c) { const G = c.G, s = G.scale, U = V3(0, 1, 0).applyQuaternion(G.quaternion), R0 = V3(1, 0, 0).applyQuaternion(G.quaternion);
  const base = G.position.clone(), h = 1.5 * s.y, w = s.x, pts = [base.clone().addScaledVector(R0, -w / 2), base.clone().addScaledVector(R0, w / 2), base.clone().addScaledVector(U, h).addScaledVector(R0, -w / 2), base.clone().addScaledVector(U, h).addScaledVector(R0, w / 2)].map(SPx);
  const miolo = SPx(base.clone().addScaledVector(U, 0.4 * h));   /* (a 40% da altura: o AMARELO do miolo; a 30% passa o traço escuro entre o laranja e o amarelo do desenho) */ const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return { miolo, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), dentro: pts.every(p => p[2] < 1 && p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H) }; }
// [r2] um ponto do ROSTO (coordenadas da cabeça no desenho) → o pixel do CANVAS do cartão, na pose real (a mesma ordem do toon2: inclinação da cabeça no pescoço,
//   queixo, aceno e a inclinação do corpo)
function rostoNoCanvas(k, u, v) { const po = _pose[k] || {}, c = cards[k], q = Math.min(1, po.queixo || 0), a = (po.cabeca || 0) * Math.PI / 180;
  let x = u - 300, y = v - 430; [x, y] = [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; y = y * (1 - 0.06 * q) + 430 + 58 * q + (po.aceno || 0); x += 300;
  const [U, V] = rotCard(x, y, po.lean || 0); return [Math.floor((U + 100) * c.q), Math.floor(V * c.q)]; }
const corRGB = h => { const x = new THREE.Color(h).getHex(); return [x >> 16 & 255, x >> 8 & 255, x & 255]; };
// a fração da elipse do ROSTO (centro u 300, v 300; semi-eixos 115 × 105: de sobrancelha a boca, sem as orelhas) que está PINTADA da cor da pele no cartão
function peleRosto(k) { const c = cards[k], [r, g, b] = corRGB(ELENCO[k].pele), img = c.g.getImageData(0, 0, c.cv ? c.cv.width : c.g.canvas.width, c.g.canvas.height), w = img.width; let n = 0, p = 0;
  for (let v = 200; v <= 400; v += 6) for (let u = 190; u <= 410; u += 6) { if (((u - 300) / 115) ** 2 + ((v - 300) / 105) ** 2 > 1) continue; const [x, y] = rostoNoCanvas(k, u, v); n++;
    if (x < 0 || y < 0 || x >= w || y >= img.height) continue; const i = (y * w + x) * 4; if (img.data[i + 3] > 200 && Math.abs(img.data[i] - r) <= 18 && Math.abs(img.data[i + 1] - g) <= 18 && Math.abs(img.data[i + 2] - b) <= 18) p++; }
  return n ? p / n : 0; }
// a inclinação das SOBRANCELHAS desenhadas: nos dois olhos (u 260 e 340, v do olho = 285 − 26·ergue), a tinta mais ALTA entre v−55 e v+2 na coluna de DENTRO (±24 do centro)
//   e na de FORA (±56); devolve o MENOR (dentro − fora) dos dois olhos (> 0: a ponta de dentro mais baixa = "V"), ou null se não há tinta nas duas colunas
function sobrancelhaV(k) { const c = cards[k], po = _pose[k] || {}; if (!c || !c.m.visible || po.rostoChao || po.semRosto) return null; const cv = c.g.canvas, img = c.g.getImageData(0, 0, cv.width, cv.height), w = img.width;
  const ey = 285 - 26 * (po.ergue || 0), tinta = (u, v) => { const [x, y] = rostoNoCanvas(k, u, v); if (x < 0 || y < 0 || x >= w || y >= img.height) return false; const i = (y * w + x) * 4; return img.data[i + 3] > 200 && img.data[i] + img.data[i + 1] + img.data[i + 2] < 200; };
  const topo = u => { for (let v = ey - 55; v <= ey + 2; v += 0.5) if (tinta(u, v)) return v; return null; };
  let pior = null; for (const sd of [-1, 1]) { const di = topo(300 + sd * 24), fo = topo(300 + sd * 56); if (di === null || fo === null) return null; const d = di - fo; pior = pior === null ? d : Math.min(pior, d); }
  return pior; }
// [r3] o CENTRO da pele do ROSTO no desenho (os pixels da cor da pele no canvas do cartão, na faixa da cabeça: u 120–480, v 60–520 do cartão; mãos e pés ficam fora)
function centroPele(k) { const c = cards[k], [r, g, b] = corRGB(ELENCO[k].pele), cv = c.g.canvas, img = c.g.getImageData(0, 0, cv.width, cv.height), w = img.width; let n = 0, su = 0, sv = 0;
  for (let v = 60; v <= 520; v += 4) for (let u = 120; u <= 480; u += 4) { const x = Math.floor((u + 100) * c.q), y = Math.floor(v * c.q); if (x >= w || y >= img.height) continue; const i = (y * w + x) * 4;
    if (img.data[i + 3] > 200 && Math.abs(img.data[i] - r) <= 18 && Math.abs(img.data[i + 1] - g) <= 18 && Math.abs(img.data[i + 2] - b) <= 18) { n++; su += u; sv += v; } }
  return n ? [su / n, sv / n, n] : null; }
// [r3 · regra 125] a fração da elipse do ROSTO (a mesma do peleRosto) pintada da cor do CABELO: o "disco da nuca" (cabeça sem rosto) é cabelo em quase tudo
function cabeloRosto(k) { const c = cards[k], D = ELENCO[k]; if (!D.cabelo) return 0; const [r, g, b] = corRGB(D.cabelo), cv = c.g.canvas, img = c.g.getImageData(0, 0, cv.width, cv.height), w = img.width; let n = 0, p = 0;
  for (let v = 200; v <= 400; v += 6) for (let u = 190; u <= 410; u += 6) { if (((u - 300) / 115) ** 2 + ((v - 300) / 105) ** 2 > 1) continue; const [x, y] = rostoNoCanvas(k, u, v); n++;
    if (x < 0 || y < 0 || x >= w || y >= img.height) continue; const i = (y * w + x) * 4; if (img.data[i + 3] > 200 && Math.abs(img.data[i] - r) <= 18 && Math.abs(img.data[i + 1] - g) <= 18 && Math.abs(img.data[i + 2] - b) <= 18) p++; }
  return n ? p / n : 0; }
let NUCA_MAX = 0.6, PELE_V0 = [300, 278.5], BAIXA_MIN = 40, VIRA_MIN = 12, TOMBA_MAX = 4, LEAN_MAX = 12;   // (PELE_V0: medido no desenho de Moisés de pé, olhando o fogo, em 27,5 s e 3,3 s)   // (S15) o máximo de cabelo na elipse do rosto; (S9) o centro da pele do rosto de pé (medido) e o mínimo que ele BAIXA e se VIRA
function auditoria125(res, vis) {
  const f = Math.round(_t * 30), em = n => _cena.startsWith(n), vk = vis.map(([k]) => k);
  const horeb = _sarcaVista || (cards.moises.m.visible && Math.abs(cards.moises.m.position.x - HB) < 20);
  // (S1 · pedido: a sarça NÃO se consome) com o fogo aceso, os 7 tufos de folhas da moita à vista, do tamanho de sempre, e o miolo de cada tufo de BAIXO (os 3 primeiros),
  //   no quadro, VERDE no render (g − max(r, b) ≥ 12): nada vira cinza, nada escurece, nada encolhe
  if (_fogoS && FOGO_S.visible) { const n = SARCA_TUFOS.filter(m => m.visible && Math.abs(m.scale.x - 1.15) < 1e-3 && Math.abs(m.scale.y - 0.92) < 1e-3).length;
    if (!SARCA_G.visible || n < 7) res.caixas.push(`SARÇA CONSUMIDA: ${SARCA_G.visible ? n : 0} de 7 tufos de folhas inteiros com o fogo aceso`);
    if (!_semBrilho) for (const m of SARCA_TUFOS.slice(0, 3)) { const q = SPx(m.getWorldPosition(V3(0, 0, 0))); if (q[2] >= 1 || q[0] < 6 || q[0] > W - 6 || q[1] < 6 || q[1] > H - 6) continue;
      const [r, g, b] = rgbPx(q[0], q[1]); if (g - Math.max(r, b) < 12) { res.caixas.push(`SARÇA CONSUMIDA: o tufo de baixo sem VERDE no render (rgb ${r.toFixed(0)},${g.toFixed(0)},${b.toFixed(0)}: g − max ${(g - Math.max(r, b)).toFixed(0)} < 12)`); break; } } }
  // (S2 · regras 42/50) o FOGO à vista tem CONTRASTE: ao longo do EIXO da chama de cima (25, 35, 50, 60 e 70% da altura), a luminância COM o fogo menos a do MESMO ponto
  //   SEM o fogo (o quadro _semBrilho, que esconde as chamas e os brilhos); a MEDIANA das 5 diferenças ≥ 40 (medida em PIXEL; a mediana porque um ponto pode cair num traço
  //   escuro do desenho da chama, o contorno do miolo, e a chama pequena de longe tem o miolo menor que a amostra de 5 × 5 px)
  if (_fogoS && _fogoS.k >= 0.95) { const T = chamaTela(CHAMAS_S[0]);
    if (T.dentro) { const G = CHAMAS_S[0].G, U = V3(0, 1, 0).applyQuaternion(G.quaternion), ps = [0.25, 0.35, 0.5, 0.6, 0.7].map(h => SPx(G.position.clone().addScaledVector(U, h * 1.5 * G.scale.y)));
      if (_semBrilho) _a125.fogoPix[f] = { x: ps[0][0], y: ps[0][1], l: ps.map(p => lumPx(p[0], p[1])) };
      else { const A = _a125.fogoPix[f]; if (A && Math.abs(A.x - ps[0][0]) < 2 && Math.abs(A.y - ps[0][1]) < 2) { const ds = ps.map((p, i) => lumPx(p[0], p[1]) - A.l[i]).sort((a, b) => a - b), d = ds[2];
        if (d < 40) res.caixas.push(`FOGO com CONTRASTE ${d.toFixed(0)} < 40 de luminância sobre o fundo (regra 42)`); } } } }
  // (S3 · regras 13/42/171) nenhuma CHAMA sobre o contorno DESENHADO de uma cabeça (a caixa da chama a ≥ 2% da largura da elipse da cabeça): chama atrás da cabeça = coroa
  if (_fogoS) for (const [k] of vis) { const E = cabecaTela(k); if (!E || E.q[2] >= 1 || E.px[0] < 0 || E.px[0] > W || E.px[1] < 0 || E.px[1] > H) continue;   // (a cabeça DESENHADA na tela: fora do quadro não há coroa)
    for (const c of CHAMAS_S) { const T = chamaTela(c), cx = clamp(E.px[0], T.x0, T.x1), cy = clamp(E.px[1], T.y0, T.y1), d = foraCabeca(k, cx, cy);
      if (d < 0.02 * W) { res.caixas.push(`CHAMA sobre a cabeça de ${k} (${(d / W * 100).toFixed(1)}% do contorno < 2%: regra 171)`); break; } } }
  // (S4 · regra 28) o brilho do fogo nunca é DISCO: toda peça do pool 'q' do fogo é alongada (altura ≥ 1,6× a largura)
  if (_fogoS) for (const m of _fogoS.gs) if (m.visible && m.scale.y < 1.6 * m.scale.x) { res.caixas.push(`brilho do FOGO em DISCO (altura ${(m.scale.y / m.scale.x).toFixed(2)}× a largura < 1,6: regra 28)`); break; }
  // (S5 · regras 42/13) a LUZ NA MÃO e o CAJADO que brilha: medidos em PIXEL acima da palma (fora da concha desenhada) e ao lado da vara, com − sem os brilhos ≥ 40
  if (_luzMao && _luzMao.o >= 0.9) { const H0 = SPx(_luzMao.P), x = H0[0], y = H0[1] - 2.2 * 26 * pxU('moises');   /* ACIMA da palma (a concha desenhada tem raio 26 e o antebraço segue na horizontal ao lado dela: ao lado, a amostra caía no braço) */
    if (_semBrilho) _a125.pix[f] = { x, y, l: lumPx(x, y) }; else { const A = _a125.pix[f]; if (A && Math.abs(A.x - x) < 2) { const d = lumPx(x, y) - A.l; if (d < 40) res.caixas.push(`LUZ NA MÃO com CONTRASTE ${d.toFixed(0)} < 40 (regra 42)`); } } }
  if (_luzCaj && _luzCaj.o >= 0.9) { const M = SPx(_luzCaj.A.clone().lerp(_luzCaj.B, 0.55)), x = M[0] - 22 * pxU('moises'), y = M[1];
    if (_semBrilho) _a125.cajPix[f] = { x, y, l: lumPx(x, y) }; else { const A = _a125.cajPix[f]; if (A && Math.abs(A.x - x) < 2) { const d = lumPx(x, y) - A.l; if (d < 40) res.caixas.push(`CAJADO que brilha com CONTRASTE ${d.toFixed(0)} < 40 (regra 42)`); } } }
  // (S6 · regra 50) o SINAL: enquanto a luz da mão ou do cajado CRESCE (0 < o < 0,9), a ORIGEM (o fogo, a chama de cima inteira no quadro) está à vista no MESMO quadro e há ≥ 3
  //   traços de luz à vista, um deles a ≤ 6% da largura do alvo (a mão ou o meio do cajado)
  for (const [L, nome, alvo] of [[_luzMao, 'MÃO', () => SPx(_luzMao.P)], [_luzCaj, 'CAJADO', () => SPx(_luzCaj.A.clone().lerp(_luzCaj.B, 0.7))]]) { if (!L || L.o <= 0.01 || L.o >= 0.9) continue;
    if (!(_fogoS && chamaTela(CHAMAS_S[0]).dentro)) res.caixas.push(`SINAL na ${nome} sem a ORIGEM (o fogo) no quadro (regra 50)`);
    const D = alvo(), vs = _faiscas.filter(m => m.visible && m.material.opacity > 0.05), perto = vs.some(m => { const q = SPx(m.position); return Math.hypot(q[0] - D[0], q[1] - D[1]) <= 0.06 * W; });
    if (vs.length < 3 || !perto) res.caixas.push(`SINAL na ${nome} sem os TRAÇOS de luz chegando (${vs.length} à vista${perto ? '' : ', nenhum a ≤ 6% do alvo'}: regra 50)`); }
  // (S7 · pedido "se irrita" sem nada agressivo) a chama cresce no máximo 1,35×; quem recua não tem cara de raiva nem de choque; e RECUA de fato (≥ 0,25 m mais longe da
  //   sarça no fim do plano do que no começo do recuo)
  if (_fogoS && _fogoS.cresce > 1.35) res.caixas.push(`FOGO cresce ${_fogoS.cresce.toFixed(2)}× (> 1,35: "se irrita" sem nada agressivo)`);
  if (_recua && cards[_recua.k].m.visible) { const po = _pose[_recua.k] || {}, P = cards[_recua.k].m.position, d = Math.hypot(P.x - SARCA.x, P.z - SARCA.z), key = _cena;
    if (RAIVA.includes(po.e) || po.e === 'choque' || po.e === 'falaChoque' || po.e === 'panico') { if (_t >= _recua.a) res.caixas.push(`RECUO de ${_recua.k} com cara de ${po.e} (nada de susto exagerado)`); }
    if (Math.abs(_t - _recua.a) < 1 / 60 + 1e-6) _a125.recua[key] = d;
    const fim = CORTES.find(c => c > _t + 1e-6); if (fim !== undefined && fim - _t <= 1 / 30 + 1e-6 && _a125.recua[key] !== undefined && d - _a125.recua[key] < 0.25) res.caixas.push(`RECUA só ${((d - _a125.recua[key]) * 100).toFixed(0)} cm (< 25 cm) da sarça`); }
  // (S8 · pedido + regra 169) "TIRA AS SANDÁLIAS": do insert 13 em diante (t ≥ 22,08), Moisés no Horeb está DESCALÇO e as sandálias 3D ficam no chão, no MESMO lugar (SAND_P), à vista
  //   sempre que o lugar delas cai no quadro (nada some, nada volta para os pés)
  if (_t >= 22.08 && horeb) { if (cards.moises.m.visible && !(_pose.moises || {}).desc) res.caixas.push('MOISÉS CALÇADO de novo depois de tirar as sandálias');
    const q = SPx(V3(SAND_P.x, 0.02, SAND_P.z)); const naTela = q[2] < 1 && q[0] > 0 && q[0] < W && q[1] > 0 && q[1] < H;
    if (naTela && !(SANDALIAS.visible && SANDALIAS.position.distanceTo(SAND_P) < 1e-3)) res.caixas.push('SANDÁLIAS sumiram (ou saíram do lugar) depois de tiradas'); }
  // (S9 · revisão r3 · 1 · regras 125/191/199) "COBRE O ROSTO" = CURVAR-SE, medido no DESENHO: 0,4 s depois de "cobre" e enquanto _cobre vale, o centro da pele do rosto no
  //   canvas do cartão DESCE ≥ BAIXA_MIN px do cartão (contra Moisés de pé) e anda ≥ VIRA_MIN px para o lado OPOSTO ao da sarça na tela; o rosto continua desenhado (a S15 barra o
  //   disco da nuca) e nenhuma mão a menos de 3% (da largura) do contorno da cabeça desenhada (regra 199, sem exceção de faixa)
  if (_cobre && cards[_cobre.k].m.visible && _t >= _cobre.palavra + 0.4) { const k = _cobre.k, c = centroPele(k), qs = proj(SARCA.x, 0.8, SARCA.z), qm = proj(cards[k].m.position.x, 1, cards[k].m.position.z), lado = Math.sign(qs[0] - qm[0]) || 1;
    if (!c) res.caixas.push(`COBRE O ROSTO: o rosto de ${k} sumiu do desenho`); else { const dv = c[1] - PELE_V0[1], vira = (c[0] - PELE_V0[0]) * -lado;
      if (dv < BAIXA_MIN) res.caixas.push(`COBRE O ROSTO: o rosto de ${k} baixa só ${dv.toFixed(0)} px no desenho (< ${BAIXA_MIN}: não se curva)`);
      if (vira < VIRA_MIN) res.caixas.push(`COBRE O ROSTO: o rosto de ${k} anda ${vira.toFixed(0)} px para longe da sarça no desenho (< ${VIRA_MIN}: não se vira)`); }
    // [r4 · 1 · regras 107/162] o TEMOR se lê: a cabeça NÃO tomba de lado (|cabeca| ≤ TOMBA_MAX°: o pescoço deitado no ombro lê como cochilo), o tronco inclina no máximo
    //   LEAN_MAX°, a expressão é da família do medo/aflição ('triste': temor, angústia, medo; nunca sereno, reverente ou sono) e a SARÇA acesa fica no quadro (a causa do temor)
    { const po = _pose[k] || {};
      if (Math.abs(po.cabeca || 0) > TOMBA_MAX) res.caixas.push(`COBRE O ROSTO: a cabeça de ${k} TOMBA de lado ${Math.abs(po.cabeca).toFixed(0)}° (> ${TOMBA_MAX}°: lê como cochilo, regra 162)`);
      if (Math.abs(po.lean || 0) > LEAN_MAX) res.caixas.push(`COBRE O ROSTO: o tronco de ${k} inclina ${Math.abs(po.lean).toFixed(0)}° (> ${LEAN_MAX}°)`);
      if (FAMILIA(po.e) !== 'triste') res.caixas.push(`COBRE O ROSTO sem TEMOR: ${k} com '${po.e}' (olhos de sono ou de paz: regras 107/162)`);
      const cs = SARCA_G.visible && FOGO_S.visible ? caixaTela([SARCA_G]) : null;
      if (!cs || cs.atras || cs.x1 < -1 || cs.x0 > 1 || cs.y1 < -1 || cs.y0 > 1) res.caixas.push(`COBRE O ROSTO sem a SARÇA acesa no quadro${cs ? ` (a caixa dela em x ${cs.x0.toFixed(3)}…${cs.x1.toFixed(3)})` : ''} (o temor sem a causa: regra 107)`); }
    const E = cabecaTela(k), po = _pose[k] || {}; if (E && po.arms) for (const sd of [-1, 1]) { const P = poseCartao(k, ...bracoPos(po.arms, sd).mao), q = proj(P.x, P.y, P.z), x = (q[0] + 1) / 2 * W, y = (1 - q[1]) / 2 * H, d = Math.hypot((x - E.px[0]) / E.ax, (y - E.px[1]) / E.ay);
      if ((d - 1) * Math.min(E.ax, E.ay) < 0.03 * W) res.caixas.push(`COBRE O ROSTO: a mão ${sd > 0 ? 'direita' : 'esquerda'} de ${k} a ${((d - 1) * Math.min(E.ax, E.ay) / W * 100).toFixed(1)}% da cabeça (< 3%: regra 199)`); } }
  // (S15 · revisão r3 · regra 125) o DISCO DA NUCA: em todo cartão à vista, o CABELO ocupa no máximo NUCA_MAX da elipse do rosto no desenho
  for (const k of vk) { if (!ELENCO[k] || !ELENCO[k].cabelo) continue; const f = cabeloRosto(k); if (f > NUCA_MAX) res.caixas.push(`DISCO DA NUCA: o cabelo cobre ${(f * 100).toFixed(0)}% do rosto de ${k} no desenho (> ${(NUCA_MAX * 100).toFixed(0)}%: cabeça sem rosto, regra 125)`); }
  // (S16 · revisão r3 · regra 140) nenhum BRILHO (quad de luz voltado para a câmera) CORTADO pelo CHÃO: o chão (y 0,03) passando por dentro de 90% da meia-altura do quad, à vista,
  //   faz a borda RETA de luz no chão
  for (const tp in POOLS) for (const m of POOLS[tp]) { if (!m.visible || m.material.opacity < 0.05) continue; const h = m.scale.y / 2, d = (m.position.y - 0.03) / h; if (d >= 0.9) continue;
    const q = proj(m.position.x, 0.03, m.position.z); if (q[2] >= 1 || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1) continue;
    res.caixas.push(`BRILHO CORTADO PELO CHÃO (borda reta): um quad '${tp}' com o chão a ${(d * 100).toFixed(0)}% da meia-altura (< 90%: regra 140)`); break; }
  // (S17 · revisão r4 · regra 28) o brilho do fogo nunca aparece no CÉU (o "sol nascendo atrás do paredão"): na faixa logo ACIMA da aresta do paredão (6 a 60 px acima), em
  //   colunas a cada 10 px ao longo da largura de cada quad do brilho, a luminância COM o brilho menos a do quadro SEM o brilho (_semBrilho) não passa de 25
  if (_fogoS && _fogoS.gs && _fogoS.gs.some(Boolean)) { const pts = arestaParede(), am = [];
    for (const m of _fogoS.gs) { if (!m) continue; const c = proj(m.position.x, m.position.y, m.position.z); if (c[2] >= 1) continue; const e = bordaBrilho(m).map(q => q[0]), x0 = Math.min(...e), x1 = Math.max(...e);
      for (let X = (x0 + 1) / 2 * W; X <= (x1 + 1) / 2 * W; X += 10) { if (X < 4 || X > W - 4) continue; const yA = arestaY(pts, X / W * 2 - 1); if (yA === null) continue; const Y = (1 - yA) / 2 * H;
        for (const dy of [6, 15, 30, 60]) if (Y - dy > 4) am.push([X, Y - dy]); } }
    if (_semBrilho) _a125.ceuPix[f] = am.map(([x, y]) => [x, y, lumPx(x, y)]);
    else { const A = _a125.ceuPix[f]; if (A && A.length) { let mx = -999, at = null; for (const [x, y, l] of A) { const d = lumPx(x, y) - l; if (d > mx) { mx = d; at = [x, y]; } }
      if (mx > 25) res.caixas.push(`BRILHO NO CÉU acima do paredão: +${mx.toFixed(0)} de luminância em (${at[0].toFixed(0)}, ${at[1].toFixed(0)}) (> 25: um sol nascendo atrás da rocha, regra 28)`); } } }
  // (S14 · revisão r2) a MÃO de Moisés nunca ENTRA na sarça: com a moita à vista, a mão (direita ou esquerda) na altura da moita fica a ≥ 5% da largura da caixa dela
  if (cards.moises.m.visible && SARCA_G.visible && _pose.moises && _pose.moises.arms) { const c = caixaTela([SARCA_G]);
    if (c && !c.atras) for (const sd of [-1, 1]) { const P = maoW('moises', sd), q = proj(P.x, P.y, P.z); if (q[1] < c.y0 || q[1] > c.y1) continue;
      const gap = (q[0] < c.x0 ? c.x0 - q[0] : q[0] > c.x1 ? q[0] - c.x1 : -1) / 2; if (gap < 0.05) res.caixas.push(`MÃO de moises a ${(gap * 100).toFixed(1)}% da sarça (< 5%: a palma entra no fogo)`); } }
  // (S8b · revisão r2 · 4) na palavra "sandálias" (22,17–22,69) as SANDÁLIAS estão no quadro como objeto-chave (o insert, ≥ 10% da altura pelo _objMin)
  if (_t >= 22.17 && _t < 22.69 && !(_obj && _obj[0] === 'sandálias')) res.caixas.push('a palavra "sandálias" sem as sandálias no quadro (o insert entra depois)');
  // (S13 · regras 4/82/183, a MÃO NO PEITO herdada espelhada para a DIREITA: a esquerda de Moisés segura o cajado) depois de 'desde': a mão direita NO peito (u 235–365,
  //   v 470–540: nunca na gola), a ≥ 2/3 do cinto ao queixo real, DEITADA (sem palma vertical)
  if (_maoPeitoD && _t >= _maoPeitoD.desde && cards[_maoPeitoD.k].m.visible) { const po = _pose[_maoPeitoD.k], [u, v] = bracoPos(po.arms, 1).mao, queixo = 430 + 58 * Math.min(1, po.queixo || 0) - 26 * (po.ergue || 0), fr = (610 - v) / (610 - queixo);
    if (u < 235 || u > 365 || v < 470 || v > 540) res.caixas.push(`MÃO NO PEITO (direita) de ${_maoPeitoD.k} fora do peito (u ${u.toFixed(0)}, v ${v.toFixed(0)})`);
    if (fr < 2 / 3) res.caixas.push(`MÃO NO PEITO (direita) de ${_maoPeitoD.k} baixa: ${fr.toFixed(2)} da distância do cinto ao queixo (< 2/3)`);
    if (po.palmas) res.caixas.push(`MÃO NO PEITO (direita) de ${_maoPeitoD.k} com a palma VERTICAL (regra 183)`); }
  // (S10 · pedido: a VOZ chama do meio do fogo) em cada palavra de _chamados.ts (±1 quadro) o fogo está aceso, a chama de cima INTEIRA no quadro, e PULSANDO (pulso ≥ 0,5)
  if (_chamados) for (const c of _chamados.ts) if (Math.abs(_t - c - 0.15) < 1 / 60 + 1e-6 && !(_fogoS && _fogoS.k >= 0.95 && _fogoS.pulso >= 0.5 && chamaTela(CHAMAS_S[0]).dentro)) res.caixas.push(`a VOZ em ${c.toFixed(2)} sem o fogo pulsando à vista`);
  // (S11 · pedido: o Egito sem violência nem sofrimento explícito) na VISÃO, ninguém de cara de raiva, choque, pânico ou choro; nenhuma mão acima do ombro
  // (S11b · revisão r2 · 2) as SOBRANCELHAS medidas no DESENHO: em cada olho, a tinta mais alta acima do olho na ponta de DENTRO e na de FORA; a de dentro MAIS BAIXA
  //   que a de fora (≥ 2 px do cartão nos dois olhos) é o "V" de raiva (a cara 'tired' reprovada tinha 3 px)
  if (_visaoEG) for (const k of vk) { const d = sobrancelhaV(k); if (d !== null && d >= 2) res.caixas.push(`VISÃO: ${k} com as sobrancelhas em V no desenho (a ponta de dentro ${d.toFixed(1)} px mais baixa: lê como raiva)`); }
  if (_visaoEG) for (const k of vk) { const po = _pose[k] || {}; if (RAIVA.includes(po.e) || ['choque', 'falaChoque', 'panico', 'chora', 'falaChora', 'grita'].includes(po.e)) res.caixas.push(`VISÃO: ${k} com cara de ${po.e} (sem sofrimento explícito)`);
    if (po.arms) for (const sd of [-1, 1]) if (bracoPos(po.arms, sd).mao[1] < 455) res.caixas.push(`VISÃO: a mão de ${k} acima do ombro`); }
  // (S12 · pedido: Deus nunca figura, a sarça é a única "presença") nenhum cartão a menos de 0,9 m da sarça no chão (ninguém dentro do fogo nem "saindo" dele)
  if (_sarcaVista) for (const [k, c] of vis) { const P = c.m.position; if (Math.hypot(P.x - SARCA.x, P.z - SARCA.z) < 0.9) res.caixas.push(`${k} DENTRO do fogo da sarça (< 0,9 m)`); }
}
